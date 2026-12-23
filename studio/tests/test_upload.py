#!/usr/bin/env python3
"""Offline-Test für studio/upload.py (dazu stats.py und yt_auth.py) – ohne echtes Google.

Aufruf (im Repository-Ordner):  python3 studio/tests/test_upload.py

Ein lokaler http.server auf 127.0.0.1 spielt Google: Token-Endpunkt, fortsetzbarer Upload
und Kanal-API. Die Skripte bekommen über YT_TOKEN_URL / YT_API_BASE / YT_UPLOAD_BASE dessen
Adresse. Sie laufen als Kopie in einem Temp-Ordner, damit studio/published.json und
studio/reports/ unverändert bleiben. Hauptfall: kompletter Upload einer 9-MiB-Datei mit einer
308-Antwort (nur ein Teil angekommen) und einem 503-Fehler, der wiederholt wird.
"""
import contextlib
import hashlib
import http.server
import io
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import threading
import unittest
import urllib.parse
from unittest import mock
from datetime import datetime, timedelta, timezone
from pathlib import Path

STUDIO = Path(__file__).resolve().parents[1]
SCRIPTS = ("yt_auth.py", "upload.py", "stats.py")
MIB = 1024 * 1024
CLIENT_ID = "test-client.apps.googleusercontent.com"
CLIENT_SECRET = "test-client-secret-123"
REFRESH_TOKEN = "test-refresh-token-456"
ACCESS_TOKEN = "test-access-token-789"
SCOPES = "https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly"

CONFIG = {
    "region": "DE", "language": "de", "days": 7, "max_per_query": 25,
    "queries": ["roblox story deutsch"],
    "privacy": "private", "category_id": "20", "made_for_kids": False,
    "queue_min": 3, "max_seconds": 59,
}
STORY = {
    "title": "In dieser Stadt testet man Uploads 😳",
    "hook": "Test-Hook",
    "text": "Ein kurzer Testtext.",
    "description": "Was würdest du tun? 👇\nSchreib es in die Kommentare.",
    "hashtags": ["#roblox", "robloxstory", "#indieserstadt", "#Roblox"],
}


def iso(dt):
    return dt.replace(microsecond=0).isoformat().replace("+00:00", "Z")


NOW = datetime.now(timezone.utc)
CHANNEL = {
    "id": "UCtest",
    "snippet": {"title": "Test-Kanal"},
    "contentDetails": {"relatedPlaylists": {"uploads": "UUtest"}},
    "statistics": {"viewCount": "20000", "subscriberCount": "321", "hiddenSubscriberCount": False,
                   "videoCount": "3"},
}


def video_item(vid, title, days_ago, views, likes, comments, privacy="public"):
    return {
        "id": vid,
        "snippet": {"title": title, "publishedAt": iso(NOW - timedelta(days=days_ago))},
        "status": {"privacyStatus": privacy},
        "contentDetails": {"duration": "PT58S"},
        "statistics": {"viewCount": str(views), "likeCount": str(likes), "commentCount": str(comments)},
    }


VIDEOS = {
    "vidA": video_item("vidA", "Die Zahl über dem Kopf 😳", 10, 12345, 678, 90),
    "vidB": video_item("vidB", "Lügen leuchten rot", 2, 500, 20, 5),
    "vidC": video_item("vidC", "Ganz neu", 0.5, 40, 2, 0, privacy="private"),
}


class FakeGoogle:
    """Zustand des falschen Google-Servers; jeder Test setzt ihn mit reset() zurück."""

    def __init__(self):
        self.lock = threading.Lock()
        self.reset()

    def reset(self):
        self.log = []                  # (Methode, Pfad, Status)
        self.served = {}               # Status → Anzahl
        self.token_error = False       # Token-Endpunkt antwortet invalid_grant
        self.token_status = 0          # Token-Endpunkt antwortet immer mit diesem Status (z. B. 503)
        self.scope = SCOPES
        self.partial_first_chunk = False  # 1. Teil: nur 5 MiB annehmen → 308
        self.fail_after_partial = False   # danach nächsten Daten-PUT mit 503 beantworten
        self.fail_next_put = False
        self.drop_next_put = False     # Daten speichern, aber Verbindung ohne Antwort schließen
        self.unauthorized_next_put = False  # nächstes PUT mit 401 ablehnen
        self.always_503 = False        # jedes PUT (auch Statusabfragen) mit 503 beantworten
        self.stall_puts = 0            # so viele Daten-PUTs verwerfen: 308 ohne Fortschritt
        self.stalled = 0
        self.token_requests = 0
        self.lock_private = False      # „unaudited“: Video immer privat
        self.sessions = {}
        self.chunks = []               # (start, end) jedes Daten-PUT
        self.status_queries = 0
        self.init_headers = {}
        self.metadata = None
        self.video_requests = []
        self.video_counter = 0


FAKE = FakeGoogle()
SERVER = None
BASE = ""


def make_video_resource(meta):
    FAKE.video_counter += 1
    status = dict(meta.get("status") or {})
    if FAKE.lock_private:
        status["privacyStatus"] = "private"
        status.pop("publishAt", None)
    status.update({"uploadStatus": "uploaded", "license": "youtube", "embeddable": True})
    snippet = dict(meta.get("snippet") or {}, publishedAt=iso(datetime.now(timezone.utc)), channelId="UCtest")
    return {"kind": "youtube#video", "etag": "etag", "id": f"TestVid{FAKE.video_counter:04d}",
            "snippet": snippet, "status": status}


class Handler(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, fmt, *args):  # leise
        pass

    # -------------------------------------------------- Hilfen
    def reply(self, code, payload=None, headers=None, reason=None):
        body = b"" if payload is None else json.dumps(payload).encode("utf-8")
        self.send_response(code, reason)
        for key, value in (headers or {}).items():
            self.send_header(key, value)
        if payload is not None:
            self.send_header("Content-Type", "application/json; charset=UTF-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
        with FAKE.lock:
            FAKE.log.append((self.command, self.path, code))
            FAKE.served[code] = FAKE.served.get(code, 0) + 1

    def error(self, code, message, reason="badRequest"):
        self.reply(code, {"error": {"code": code, "message": message, "errors": [{"reason": reason}]}})

    def read_body(self):
        length = int(self.headers.get("Content-Length") or 0)
        return self.rfile.read(length) if length else b""

    def authorized(self):
        if self.headers.get("Authorization") == f"Bearer {ACCESS_TOKEN}":
            return True
        self.error(401, "Invalid Credentials", "authError")
        return False

    # -------------------------------------------------- Routen
    def do_POST(self):
        body = self.read_body()
        url = urllib.parse.urlsplit(self.path)
        if url.path == "/token":
            return self.token(body)
        if url.path == "/upload/youtube/v3/videos":
            return self.start_upload(url, body)
        self.error(404, "not found", "notFound")

    def do_PUT(self):
        body = self.read_body()
        url = urllib.parse.urlsplit(self.path)
        sid = urllib.parse.parse_qs(url.query).get("upload_id", [""])[0]
        session = FAKE.sessions.get(sid)
        if url.path != "/upload/youtube/v3/videos" or session is None:
            return self.error(404, "upload session not found", "notFound")
        if not self.authorized():
            return
        if FAKE.always_503:
            return self.error(503, "Backend Error", "backendError")
        if FAKE.unauthorized_next_put:
            FAKE.unauthorized_next_put = False
            return self.error(401, "Invalid Credentials", "authError")
        total, data = session["total"], session["data"]
        content_range = self.headers.get("Content-Range", "")
        if content_range == f"bytes */{total}":
            FAKE.status_queries += 1
            return self.progress_or_done(session)
        match = re.fullmatch(r"bytes (\d+)-(\d+)/(\d+)", content_range)
        if not match:
            return self.error(400, f"bad Content-Range {content_range!r}")
        start, end, size = map(int, match.groups())
        if size != total or len(body) != end - start + 1 or start != len(data):
            return self.error(400, f"unexpected range {content_range} (server has {len(data)} bytes)")
        if end != total - 1 and (end - start + 1) % (256 * 1024):
            return self.error(400, "chunk size must be a multiple of 256 KiB")
        if self.headers.get("Content-Type") != session["type"]:
            return self.error(400, "wrong Content-Type")
        if FAKE.stall_puts:  # Teil verwerfen, unveränderten Stand melden (308 ohne Fortschritt)
            FAKE.stall_puts -= 1
            FAKE.stalled += 1
            if FAKE.stalled > 40:  # Sicherung: Test bricht ab statt endlos zu laufen
                return self.error(400, "too many stalled chunks")
            return self.progress_or_done(session)
        FAKE.chunks.append((start, end))
        if FAKE.fail_next_put:
            FAKE.fail_next_put = False
            return self.error(503, "Backend Error", "backendError")
        if FAKE.partial_first_chunk and start == 0 and len(body) > 5 * MIB:
            FAKE.partial_first_chunk = False
            FAKE.fail_next_put = FAKE.fail_after_partial
            data += body[:5 * MIB]
            return self.reply(308, None, {"Range": f"bytes=0-{len(data) - 1}"}, "Resume Incomplete")
        data += body
        if FAKE.drop_next_put:  # Daten sind angekommen, die Antwort geht verloren
            FAKE.drop_next_put = False
            self.close_connection = True
            with FAKE.lock:
                FAKE.log.append((self.command, self.path, "abgebrochen"))
            return
        self.progress_or_done(session)

    def do_GET(self):
        url = urllib.parse.urlsplit(self.path)
        query = {k: v[0] for k, v in urllib.parse.parse_qs(url.query).items()}
        if not self.authorized():
            return
        if url.path == "/youtube/v3/channels" and query.get("mine") == "true":
            return self.reply(200, {"items": [CHANNEL]})
        if url.path == "/youtube/v3/playlistItems" and query.get("playlistId") == "UUtest":
            if query.get("pageToken") == "p2":
                return self.reply(200, {"items": [{"contentDetails": {"videoId": "vidC"}}]})
            return self.reply(200, {"items": [{"contentDetails": {"videoId": "vidA"}},
                                              {"contentDetails": {"videoId": "vidB"}}],
                                    "nextPageToken": "p2"})
        if url.path == "/youtube/v3/videos" and "id" in query:
            ids = query["id"].split(",")
            FAKE.video_requests.append(ids)
            return self.reply(200, {"items": [VIDEOS[i] for i in ids if i in VIDEOS]})
        self.error(404, "not found", "notFound")

    # -------------------------------------------------- Endpunkte
    def token(self, body):
        FAKE.token_requests += 1
        if FAKE.token_status:
            return self.reply(FAKE.token_status, {"error": "internal_failure", "error_description": "Backend Error"})
        form ={k: v[0] for k, v in urllib.parse.parse_qs(body.decode("utf-8")).items()}
        if (form.get("grant_type") != "refresh_token" or form.get("client_id") != CLIENT_ID
                or form.get("client_secret") != CLIENT_SECRET):
            return self.reply(401, {"error": "invalid_client", "error_description": "The OAuth client was not found."})
        if FAKE.token_error or form.get("refresh_token") != REFRESH_TOKEN:
            return self.reply(400, {"error": "invalid_grant", "error_description": "Token has been expired or revoked."})
        self.reply(200, {"access_token": ACCESS_TOKEN, "expires_in": 3599, "scope": FAKE.scope,
                         "token_type": "Bearer"})

    def start_upload(self, url, body):
        if not self.authorized():
            return
        query = urllib.parse.parse_qs(url.query)
        if query.get("uploadType") != ["resumable"] or query.get("part") != ["snippet,status"]:
            return self.error(400, "expected uploadType=resumable&part=snippet,status")
        total = int(self.headers.get("X-Upload-Content-Length") or 0)
        meta = json.loads(body.decode("utf-8"))
        with FAKE.lock:
            FAKE.metadata = meta
            FAKE.init_headers = {"type": self.headers.get("X-Upload-Content-Type"), "length": total,
                                 "content_type": self.headers.get("Content-Type")}
            sid = f"s{len(FAKE.sessions) + 1}"
            FAKE.sessions[sid] = {"total": total, "data": bytearray(), "meta": meta,
                                  "type": self.headers.get("X-Upload-Content-Type")}
        host, port = self.server.server_address[:2]
        location = f"http://{host}:{port}/upload/youtube/v3/videos?uploadType=resumable&upload_id={sid}"
        self.reply(200, None, {"Location": location})

    def progress_or_done(self, session):
        data, total = session["data"], session["total"]
        if len(data) < total:
            headers = {"Range": f"bytes=0-{len(data) - 1}"} if data else {}
            return self.reply(308, None, headers, "Resume Incomplete")
        if "result" not in session:
            session["result"] = make_video_resource(session["meta"])
        self.reply(201, session["result"])


def setUpModule():
    global SERVER, BASE
    SERVER = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    SERVER.daemon_threads = True
    threading.Thread(target=SERVER.serve_forever, daemon=True).start()
    BASE = f"http://127.0.0.1:{SERVER.server_address[1]}"


def tearDownModule():
    SERVER.shutdown()
    SERVER.server_close()


def write_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


def import_studio():
    """upload.py und yt_auth.py im Testprozess laden (für Tests mit übersprungenen Wartezeiten)."""
    sys.dont_write_bytecode = True
    sys.path.insert(0, str(STUDIO))
    try:
        import upload
        import yt_auth
    finally:
        sys.path.remove(str(STUDIO))
    return upload, yt_auth


class StudioTest(unittest.TestCase):
    def setUp(self):
        FAKE.reset()
        self.tmp = Path(tempfile.mkdtemp(prefix="studio-test-"))
        self.studio = self.tmp / "studio"
        (self.studio / "stories").mkdir(parents=True)
        for name in SCRIPTS:
            shutil.copy2(STUDIO / name, self.studio / name)
        write_json(self.studio / "config.json", CONFIG)
        self.story = self.studio / "stories" / "900-test.json"
        write_json(self.story, STORY)
        self.published = self.studio / "published.json"

    def tearDown(self):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def env(self, **changes):
        env = {k: v for k, v in os.environ.items() if not k.startswith("YT_")}
        local = "127.0.0.1,localhost"
        env.update({
            "YT_CLIENT_ID": CLIENT_ID, "YT_CLIENT_SECRET": CLIENT_SECRET, "YT_REFRESH_TOKEN": REFRESH_TOKEN,
            "YT_TOKEN_URL": BASE + "/token",
            "YT_API_BASE": BASE + "/youtube/v3",
            "YT_UPLOAD_BASE": BASE + "/upload/youtube/v3",
            "NO_PROXY": ",".join(filter(None, [local, os.environ.get("NO_PROXY")])),
            "no_proxy": ",".join(filter(None, [local, os.environ.get("no_proxy")])),
            "PYTHONIOENCODING": "utf-8",
            "PYTHONDONTWRITEBYTECODE": "1",
        })
        for key, value in changes.items():
            if value is None:
                env.pop(key, None)
            else:
                env[key] = value
        return env

    def run_script(self, name, *args, env=None):
        return subprocess.run([sys.executable, str(self.studio / name), *map(str, args)],
                              cwd=self.tmp, env=env or self.env(), capture_output=True,
                              text=True, encoding="utf-8", timeout=120)

    def make_video(self, size, name="test.mp4"):
        path = self.tmp / "work" / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(os.urandom(size))
        return path

    def assert_no_secrets(self, proc):
        out = proc.stdout + proc.stderr
        for secret in (ACCESS_TOKEN, REFRESH_TOKEN, CLIENT_SECRET):
            self.assertNotIn(secret, out)

    # -------------------------------------------------- upload.py
    def test_upload_end_to_end_with_308_and_503(self):
        size = 9 * MIB + 123
        video = self.make_video(size)
        FAKE.partial_first_chunk = True
        FAKE.fail_after_partial = True
        proc = self.run_script("upload.py", "--video", video, "--story", self.story)
        self.assertEqual(proc.returncode, 0, proc.stdout + proc.stderr)
        self.assertIn("Video-ID: TestVid0001", proc.stdout)
        self.assertIn("https://youtube.com/shorts/TestVid0001", proc.stdout)
        self.assert_no_secrets(proc)

        # Protokoll: 8-MiB-Teil → 308 (nur 5 MiB angekommen) → Rest → 503 → Statusabfrage → Rest → 201
        self.assertEqual(FAKE.chunks, [(0, 8 * MIB - 1), (5 * MIB, size - 1), (5 * MIB, size - 1)])
        self.assertEqual(FAKE.served.get(503), 1)
        self.assertEqual(FAKE.served.get(308), 2)  # Teil-Bestätigung + Antwort auf die Statusabfrage
        self.assertEqual(FAKE.status_queries, 1)
        self.assertEqual(FAKE.served.get(201), 1)
        self.assertIn("Wiederholung 1/5", proc.stderr)
        received = bytes(FAKE.sessions["s1"]["data"])
        self.assertEqual(hashlib.sha256(received).hexdigest(), hashlib.sha256(video.read_bytes()).hexdigest())
        self.assertEqual(FAKE.init_headers["length"], size)
        self.assertEqual(FAKE.init_headers["type"], "video/mp4")
        self.assertTrue(FAKE.init_headers["content_type"].startswith("application/json"))

        snippet, status = FAKE.metadata["snippet"], FAKE.metadata["status"]
        self.assertEqual(snippet["title"], STORY["title"])
        self.assertEqual(snippet["description"], STORY["description"] + "\n\n#roblox #robloxstory #indieserstadt")
        self.assertEqual(snippet["tags"], ["roblox", "robloxstory", "indieserstadt"])
        self.assertEqual(snippet["categoryId"], "20")
        self.assertEqual(snippet["defaultLanguage"], "de")
        self.assertEqual(status, {"privacyStatus": "private", "selfDeclaredMadeForKids": False})

        log = json.loads(self.published.read_text(encoding="utf-8"))
        self.assertEqual(len(log), 1)
        entry = log[0]
        self.assertEqual(set(entry), {"story", "video_id", "title", "uploaded_at", "privacy"})
        self.assertEqual(entry["story"], "studio/stories/900-test.json")
        self.assertEqual(entry["video_id"], "TestVid0001")
        self.assertEqual(entry["title"], STORY["title"])
        self.assertEqual(entry["privacy"], "private")
        self.assertTrue(entry["uploaded_at"].endswith("Z"))
        uploaded = datetime.fromisoformat(entry["uploaded_at"].replace("Z", "+00:00"))
        self.assertLess(abs((datetime.now(timezone.utc) - uploaded).total_seconds()), 300)

        # Dieselbe Story noch einmal → verweigert (ohne --force), kein neuer Upload
        again = self.run_script("upload.py", "--video", video, "--story", self.story)
        self.assertEqual(again.returncode, 2, again.stderr)
        self.assertIn("--force", again.stderr)
        self.assertEqual(len(FAKE.sessions), 1)

    def test_other_privacy_than_requested_prints_neutral_warning(self):
        # Laut API-Beschreibung (Stand 12/2026) sperrt YouTube Uploads ungeprüfter Projekte nicht mehr auf
        # „privat“ – meldet YouTube trotzdem etwas anderes, gibt es nur einen neutralen Hinweis.
        FAKE.lock_private = True
        video = self.make_video(300 * 1024)
        proc = self.run_script("upload.py", "--video", video, "--story", self.story, "--privacy", "public")
        self.assertEqual(proc.returncode, 0, proc.stdout + proc.stderr)
        self.assertEqual(FAKE.metadata["status"]["privacyStatus"], "public")
        self.assertEqual(FAKE.chunks, [(0, 300 * 1024 - 1)])  # kleine Datei: ein einziger Teil
        self.assertIn("WARNUNG: Gewünscht war „public“, YouTube meldet aber „private“", proc.stderr)
        self.assertIn("YouTube Studio", proc.stderr)
        self.assertNotIn("Audit", proc.stderr)
        self.assertNotIn("unaudited", proc.stderr)
        self.assertNotIn("SETUP.md", proc.stderr)
        entry = json.loads(self.published.read_text(encoding="utf-8"))[0]
        self.assertEqual(entry["privacy"], "private")
        help_text = self.run_script("upload.py", "--help").stdout
        self.assertNotIn("Audit", help_text)
        self.assertIn("GOOGLE-VERBINDEN.md", help_text)

    def test_privacy_comes_from_config(self):
        for privacy in ("private", "unlisted", "public"):
            write_json(self.studio / "config.json", dict(CONFIG, privacy=privacy))
            proc = self.run_script("upload.py", "--video", "x.mp4", "--story", self.story, "--dry-run")
            self.assertEqual(proc.returncode, 0, proc.stderr)
            self.assertEqual(json.loads(proc.stdout)["status"]["privacyStatus"], privacy)

    def test_animation_mode_texts(self):
        write_json(self.studio / "config.json", dict(CONFIG, modus="animation", category_id="1"))
        proc = self.run_script("upload.py", "--video", "x.mp4", "--story", self.story, "--dry-run")
        self.assertEqual(proc.returncode, 0, proc.stderr)
        snippet = json.loads(proc.stdout)["snippet"]
        self.assertEqual(snippet["categoryId"], "1")
        self.assertEqual(snippet["description"],
                         STORY["description"] + "\nAnimation und Erzählstimme sind computergeneriert. Die Geschichten "
                         "sind eigene Ideen dieses Kanals.\n\n#indieserstadt")
        self.assertEqual(snippet["tags"], ["indieserstadt"])  # #roblox und #robloxstory fallen weg
        self.assertIn("#roblox #robloxstory weggelassen", proc.stderr)
        story = dict(STORY, description="Schon drin: computergeneriert.", hashtags=["#animation"])
        write_json(self.story, story)
        snippet = json.loads(self.run_script("upload.py", "--video", "x.mp4", "--story", self.story,
                                             "--dry-run").stdout)["snippet"]
        self.assertEqual(snippet["description"], "Schon drin: computergeneriert.\n\n#animation")

    def test_animation_mode_english_story(self):
        """Englische Geschichten bekommen die englische Zeile – nie die deutsche dazu."""
        write_json(self.studio / "config.json", dict(CONFIG, modus="animation", category_id="1"))
        en = "Animation and narration are computer-generated. All stories are original ideas of this channel."
        for desc, erwartet in (
                ("Would you stop time?\n" + en, "Would you stop time?\n" + en),
                ("Would you stop time?", "Would you stop time?\n" + en),
                ("", en)):
            write_json(self.story, dict(STORY, sprache="en", description=desc, hashtags=["#story"]))
            proc = self.run_script("upload.py", "--video", "x.mp4", "--story", self.story, "--dry-run")
            self.assertEqual(proc.returncode, 0, proc.stderr)
            snippet = json.loads(proc.stdout)["snippet"]
            self.assertEqual(snippet["description"], erwartet + "\n\n#story")
            self.assertNotIn("computergeneriert", snippet["description"])
            self.assertEqual("Animation and narration" in proc.stderr, desc != erwartet)
            self.assertEqual((snippet["defaultLanguage"], snippet["defaultAudioLanguage"]), ("en", "en"))

    # -------------------------------------------------- --abgleich
    def abgleich_setup(self):
        stories = self.studio / "stories"
        write_json(stories / "900-test.json", dict(STORY, title="Die Zahl über dem Kopf 😳"))
        write_json(stories / "901-luegen.json", dict(STORY, title="Lügen leuchten rot"))
        write_json(stories / "902-neu.json", dict(STORY, title="Gibt es noch nicht"))
        write_json(self.published, [{"story": "studio/stories/900-test.json", "title": "Die Zahl über dem Kopf 😳",
                                     "uploaded_at": iso(NOW - timedelta(days=9)), "video_id": None,
                                     "uebergeben": True}])

    def test_abgleich_fills_in_handed_over_and_missing(self):
        self.abgleich_setup()
        proc = self.run_script("upload.py", "--abgleich")
        self.assertEqual(proc.returncode, 0, proc.stdout + proc.stderr)
        self.assertIn("VIDEO-ID ERGÄNZT – übergeben und selbst hochgeladen: studio/stories/900-test.json → "
                      "https://youtube.com/shorts/vidA", proc.stdout)
        self.assertIn("NACHGETRAGEN – schon auf dem Kanal: studio/stories/901-luegen.json → "
                      "https://youtube.com/shorts/vidB", proc.stdout)
        self.assertIn("Abgleich: 2 letzte Uploads des Kanals geprüft, 1 Geschichte(n) nachgetragen, "
                      "1 Video-ID(s) übergebener Videos ergänzt.", proc.stdout)
        handed, added = json.loads(self.published.read_text(encoding="utf-8"))
        self.assertEqual((handed["video_id"], handed["privacy"], handed["uebergeben"]), ("vidA", "public", True))
        self.assertEqual(added["story"], "studio/stories/901-luegen.json")
        self.assertEqual((added["video_id"], added["title"], added["privacy"]),
                         ("vidB", "Lügen leuchten rot", "public"))
        self.assertEqual(added["uploaded_at"], VIDEOS["vidB"]["snippet"]["publishedAt"])
        gets = [path.split("?")[0] for method, path, _ in FAKE.log if method == "GET"]
        # 3 Quota-Einheiten: Kanal, Uploads-Liste, Videos
        self.assertEqual(gets, ["/youtube/v3/channels", "/youtube/v3/playlistItems", "/youtube/v3/videos"])
        self.assert_no_secrets(proc)
        # zweiter Lauf: nichts Neues, nichts doppelt
        again = self.run_script("upload.py", "--abgleich")
        self.assertIn("0 Geschichte(n) nachgetragen, 0 Video-ID(s)", again.stdout)
        self.assertEqual(len(json.loads(self.published.read_text(encoding="utf-8"))), 2)
        # jetzt hat die übergebene Geschichte Zahlen in stats.py
        stats = self.run_script("stats.py")
        self.assertEqual(stats.returncode, 0, stats.stderr)
        report = json.loads(next((self.studio / "reports").glob("stats-*.json")).read_text(encoding="utf-8"))
        rows = {r["video_id"]: r for r in report["videos"]}
        self.assertEqual(rows["vidA"]["story"], "studio/stories/900-test.json")
        self.assertEqual(report["uebergeben_ohne_video_id"], [])

    def test_abgleich_without_work_uses_no_network(self):
        write_json(self.published, [{"story": "studio/stories/900-test.json", "video_id": "vidA", "title": "x",
                                     "uploaded_at": iso(NOW)}])
        proc = self.run_script("upload.py", "--abgleich")
        self.assertEqual(proc.returncode, 0, proc.stderr)
        self.assertIn("nichts zu prüfen", proc.stdout)
        self.assertEqual(FAKE.log, [])

    def test_abgleich_arguments(self):
        proc = self.run_script("upload.py", "--abgleich", "--video", "x.mp4")
        self.assertEqual(proc.returncode, 2)
        self.assertIn("--abgleich geht nicht zusammen mit --video", proc.stderr)
        proc = self.run_script("upload.py", "--abgleich", "--dry-run", env=self.env(YT_REFRESH_TOKEN=None))
        self.assertEqual(proc.returncode, 0, proc.stderr)
        self.assertIn("Würde die letzten 50 Uploads", proc.stdout)
        self.assertIn("YT_REFRESH_TOKEN", proc.stderr)
        self.assertEqual(FAKE.log, [])

    def test_stats_skips_handed_over_with_note(self):
        write_json(self.published, [
            {"story": "studio/stories/900-test.json", "video_id": "vidA", "title": "Die Zahl",
             "uploaded_at": iso(NOW - timedelta(days=10)), "privacy": "public"},
            {"story": "studio/stories/903-uebergeben.json", "title": "Übergeben", "uploaded_at": iso(NOW),
             "video_id": None, "uebergeben": True}])
        proc = self.run_script("stats.py")
        self.assertEqual(proc.returncode, 0, proc.stdout + proc.stderr)
        self.assertIn("1 übergebene Geschichte(n) ohne Video-ID übersprungen („Übergeben“)", proc.stdout)
        report = json.loads(next((self.studio / "reports").glob("stats-*.json")).read_text(encoding="utf-8"))
        self.assertEqual(report["uebergeben_ohne_video_id"][0]["story"], "studio/stories/903-uebergeben.json")
        self.assertEqual(FAKE.video_requests, [["vidA", "vidB", "vidC"]])  # nie eine Anfrage mit leerer ID
        self.assertNotIn("SETUP.md", proc.stdout)

    def test_upload_resumes_after_lost_response(self):
        # Der erste Teil kommt an, aber die Verbindung bricht vor der Antwort ab:
        # upload.py muss den Stand abfragen und bei 8 MiB weitermachen (nicht von vorn).
        size = 9 * MIB + 123
        video = self.make_video(size)
        FAKE.drop_next_put = True
        proc = self.run_script("upload.py", "--video", video, "--story", self.story)
        self.assertEqual(proc.returncode, 0, proc.stdout + proc.stderr)
        self.assertEqual(FAKE.chunks, [(0, 8 * MIB - 1), (8 * MIB, size - 1)])
        self.assertEqual(FAKE.status_queries, 1)
        self.assertIn("Verbindungsfehler", proc.stderr)
        received = bytes(FAKE.sessions["s1"]["data"])
        self.assertEqual(hashlib.sha256(received).hexdigest(), hashlib.sha256(video.read_bytes()).hexdigest())

    def test_upload_refreshes_token_after_401(self):
        FAKE.unauthorized_next_put = True
        video = self.make_video(1024)
        proc = self.run_script("upload.py", "--video", video, "--story", self.story)
        self.assertEqual(proc.returncode, 0, proc.stdout + proc.stderr)
        self.assertEqual(FAKE.served.get(401), 1)
        self.assertEqual(FAKE.token_requests, 2)  # erster Token + Erneuerung nach 401
        self.assertIn("Video-ID: TestVid0001", proc.stdout)

    def test_gives_up_after_five_retries(self):
        # Im selben Prozess, damit die Wartezeiten (1+2+4+8+16 s) übersprungen werden können.
        FAKE.always_503 = True
        upload, yt_auth = import_studio()
        env = {k: v for k, v in self.env().items() if k.startswith("YT_") or k.lower() == "no_proxy"}
        video = self.make_video(1024)
        sleeps, stderr = [], io.StringIO()
        with mock.patch.dict(os.environ, env), mock.patch("time.sleep", sleeps.append), \
                contextlib.redirect_stderr(stderr):
            yt_auth._cache.update(token=None, expires=0.0, scopes=set())
            session = upload.start_session({"snippet": {"title": "x"}, "status": {"privacyStatus": "private"}},
                                           1024, "video/mp4")
            with self.assertRaises(yt_auth.YtError) as ctx:
                upload.upload_chunks(session, video, 1024, "video/mp4")
        self.assertIn("5 Wiederholungen", str(ctx.exception))
        self.assertIn("Wiederholung 5/5", stderr.getvalue())
        self.assertEqual(FAKE.served.get(503), 6)  # erster Versuch + 5 Wiederholungen
        self.assertEqual(len(sleeps), 5)
        for i, wait in enumerate(sleeps):  # exponentiell: 1, 2, 4, 8, 16 s (+ Zufall < 1 s)
            self.assertTrue(2 ** i <= wait < 2 ** i + 1, sleeps)

    def test_chunk_without_progress_counts_as_retry(self):
        # 308 ohne Fortschritt auf einen Datenteil darf nicht endlos sofort neu gesendet werden:
        # einmal → warten, Stand abfragen, weiter; dauerhaft → nach 5 Wiederholungen aufgeben.
        upload, yt_auth = import_studio()
        env = {k: v for k, v in self.env().items() if k.startswith("YT_") or k.lower() == "no_proxy"}
        size = 9 * MIB + 123
        video = self.make_video(size)
        meta = {"snippet": {"title": "x"}, "status": {"privacyStatus": "private"}}
        sleeps, stderr = [], io.StringIO()
        with mock.patch.dict(os.environ, env), mock.patch("time.sleep", sleeps.append), \
                contextlib.redirect_stderr(stderr):
            yt_auth._cache.update(token=None, expires=0.0, scopes=set())
            FAKE.stall_puts = 1
            session = upload.start_session(meta, size, "video/mp4")
            result = upload.upload_chunks(session, video, size, "video/mp4")
            self.assertEqual(result["id"], "TestVid0001")
            self.assertEqual((FAKE.stalled, len(sleeps)), (1, 1))
            self.assertEqual(FAKE.chunks, [(0, 8 * MIB - 1), (8 * MIB, size - 1)])

            FAKE.stall_puts = 99
            session = upload.start_session(meta, size, "video/mp4")
            with self.assertRaises(yt_auth.YtError) as ctx:
                upload.upload_chunks(session, video, size, "video/mp4")
        self.assertIn("ohne Fortschritt", str(ctx.exception))
        self.assertIn("5 Wiederholungen", str(ctx.exception))
        self.assertEqual(FAKE.stalled, 1 + 6)  # 1 oben + erster Versuch und 5 Wiederholungen
        self.assertEqual(len(sleeps), 1 + 5)

    def test_dry_run_prints_metadata_without_network(self):
        story = dict(STORY, title="Ein wirklich sehr langer Titel für den Test " * 4 + "😳")
        write_json(self.story, story)
        env = self.env(YT_CLIENT_ID=None, YT_CLIENT_SECRET=None, YT_REFRESH_TOKEN=None)
        proc = self.run_script("upload.py", "--video", self.tmp / "fehlt.mp4", "--story", self.story,
                               "--dry-run", env=env)
        self.assertEqual(proc.returncode, 0, proc.stderr)
        meta = json.loads(proc.stdout)
        title = meta["snippet"]["title"]
        self.assertLessEqual(len(title.encode("utf-16-le")) // 2, 100)
        self.assertTrue(title.endswith("…"))
        self.assertEqual(meta["snippet"]["tags"], ["roblox", "robloxstory", "indieserstadt"])
        self.assertEqual(meta["status"]["privacyStatus"], "private")
        self.assertIs(meta["status"]["selfDeclaredMadeForKids"], False)
        self.assertIn("Testlauf", proc.stderr)
        self.assertIn("YT_REFRESH_TOKEN", proc.stderr)  # Hinweis: fehlt noch für den echten Upload
        self.assertEqual(FAKE.log, [])
        self.assertFalse(self.published.exists())

    def test_publish_at_rules(self):
        future = (datetime.now(timezone.utc) + timedelta(days=2)).replace(microsecond=0)
        local = future.astimezone(timezone(timedelta(hours=1))).isoformat()  # …+01:00
        common = ("upload.py", "--video", "x.mp4", "--story", self.story, "--dry-run")
        ok = self.run_script(*common, "--publish-at", local)
        self.assertEqual(ok.returncode, 0, ok.stderr)
        status = json.loads(ok.stdout)["status"]
        self.assertEqual(status["publishAt"], future.strftime("%Y-%m-%dT%H:%M:%SZ"))
        self.assertEqual(status["privacyStatus"], "private")

        public = self.run_script(*common, "--privacy", "public", "--publish-at", local)
        self.assertEqual(public.returncode, 2)
        self.assertIn("--publish-at", public.stderr)
        naive = self.run_script(*common, "--publish-at", "2030-01-01T18:00:00")
        self.assertEqual(naive.returncode, 2)
        self.assertIn("Zeitzone", naive.stderr)
        past = self.run_script(*common, "--publish-at", "2020-01-01T00:00:00Z")
        self.assertEqual(past.returncode, 2)
        self.assertIn("Zukunft", past.stderr)
        self.assertEqual(FAKE.log, [])

    def test_missing_env_var_is_named(self):
        video = self.make_video(1024)
        proc = self.run_script("upload.py", "--video", video, "--story", self.story,
                               env=self.env(YT_REFRESH_TOKEN=None))
        self.assertEqual(proc.returncode, 2, proc.stderr)
        self.assertIn("YT_REFRESH_TOKEN", proc.stderr)
        self.assertNotIn("YT_CLIENT_ID,", proc.stderr)  # nur die fehlende Variable wird genannt
        self.assertEqual(FAKE.log, [])

    def test_revoked_refresh_token_explains_testing_mode(self):
        FAKE.token_error = True
        video = self.make_video(1024)
        proc = self.run_script("upload.py", "--video", video, "--story", self.story)
        self.assertEqual(proc.returncode, 3, proc.stderr)
        self.assertIn("invalid_grant", proc.stderr)
        self.assertIn("7 Tagen", proc.stderr)
        self.assertIn("Testing", proc.stderr)
        self.assertFalse(any(path.startswith("/upload") for _, path, _ in FAKE.log))
        self.assert_no_secrets(proc)

    def test_token_server_outage_is_not_auth_error(self):
        # Dauerhafte 5xx vom Token-Endpunkt sind eine Störung bei Google (Exit 1), kein
        # abgelehnter Zugang (Exit 3) – sonst bekäme der Nutzer eine falsche Aufgabe.
        FAKE.token_status = 503
        _, yt_auth = import_studio()
        env = {k: v for k, v in self.env().items() if k.startswith("YT_") or k.lower() == "no_proxy"}
        with mock.patch.dict(os.environ, env), mock.patch("time.sleep", lambda s: None), \
                contextlib.redirect_stderr(io.StringIO()):
            yt_auth._cache.update(token=None, expires=0.0, scopes=set())
            with self.assertRaises(yt_auth.YtError) as ctx:
                yt_auth.get_access_token()
        self.assertNotIsInstance(ctx.exception, yt_auth.AuthError)
        self.assertEqual(ctx.exception.exit_code, 1)
        self.assertIn("HTTP 503", str(ctx.exception))
        self.assertEqual(FAKE.token_requests, 6)  # erster Versuch + 5 Wiederholungen

    def test_missing_upload_scope_is_reported(self):
        FAKE.scope = "https://www.googleapis.com/auth/youtube.readonly"
        video = self.make_video(1024)
        proc = self.run_script("upload.py", "--video", video, "--story", self.story)
        self.assertEqual(proc.returncode, 3, proc.stderr)
        self.assertIn("youtube.upload", proc.stderr)
        self.assertFalse(any(path.startswith("/upload") for _, path, _ in FAKE.log))

    def test_endpoint_override_only_for_localhost(self):
        video = self.make_video(1024)
        proc = self.run_script("upload.py", "--video", video, "--story", self.story,
                               env=self.env(YT_TOKEN_URL="https://example.com/token"))
        self.assertEqual(proc.returncode, 2, proc.stderr)
        self.assertIn("YT_TOKEN_URL", proc.stderr)
        self.assertEqual(FAKE.log, [])

    # -------------------------------------------------- stats.py / yt_auth.py
    def test_stats_report_and_table(self):
        write_json(self.published, [
            {"story": "studio/stories/900-test.json", "video_id": "vidA", "title": "Die Zahl",
             "uploaded_at": iso(NOW - timedelta(days=10)), "privacy": "public"},
            {"story": "studio/stories/901-weg.json", "video_id": "vidGone", "title": "Gelöscht",
             "uploaded_at": iso(NOW - timedelta(days=5)), "privacy": "private"},
        ])
        proc = self.run_script("stats.py")
        self.assertEqual(proc.returncode, 0, proc.stdout + proc.stderr)
        reports = sorted((self.studio / "reports").glob("stats-*.json"))
        self.assertEqual(len(reports), 1)
        self.assertRegex(reports[0].name, r"^stats-\d{4}-\d{2}-\d{2}\.json$")
        report = json.loads(reports[0].read_text(encoding="utf-8"))
        rows = {r["video_id"]: r for r in report["videos"]}
        self.assertEqual(set(rows), {"vidA", "vidB", "vidC"})
        self.assertEqual(rows["vidA"]["story"], "studio/stories/900-test.json")
        self.assertIsNone(rows["vidB"]["story"])
        self.assertEqual(rows["vidA"]["views"], 12345)
        self.assertAlmostEqual(rows["vidA"]["age_days"], 10, delta=0.1)
        self.assertAlmostEqual(rows["vidA"]["views_per_day"], 1234.5, delta=0.2)
        self.assertEqual(rows["vidC"]["views_per_day"], 40.0)  # jünger als 1 Tag → durch 1 geteilt
        self.assertEqual(report["totals"]["views"], 12345 + 500 + 40)
        self.assertEqual(report["totals"]["likes"], 700)
        self.assertEqual(report["channel"]["subscribers"], 321)
        self.assertEqual([e["video_id"] for e in report["published_not_found"]], ["vidGone"])
        self.assertEqual(report["quota_units"], 4)  # channels + 2× playlistItems + videos
        self.assertEqual(FAKE.video_requests, [["vidA", "vidB", "vidC", "vidGone"]])
        self.assertIn("Aufrufe/Tag", proc.stdout)
        self.assertIn("12.345", proc.stdout)
        self.assertIn("1.234,5", proc.stdout)
        self.assertIn("Test-Kanal", proc.stdout)
        self.assertIn("vidGone", proc.stdout)
        # Standard-Sortierung „neu“: vidC (0,5 Tage) vor vidB vor vidA
        self.assertEqual([r["video_id"] for r in report["videos"]], ["vidC", "vidB", "vidA"])
        self.assert_no_secrets(proc)

    def test_stats_dry_run_uses_no_network(self):
        write_json(self.published, [{"story": "studio/stories/900-test.json", "video_id": "vidA",
                                     "title": "Die Zahl", "uploaded_at": iso(NOW), "privacy": "private"}])
        proc = self.run_script("stats.py", "--dry-run", env=self.env(YT_REFRESH_TOKEN=None))
        self.assertEqual(proc.returncode, 0, proc.stderr)
        self.assertIn("Testlauf", proc.stdout)
        self.assertIn("YT_REFRESH_TOKEN: FEHLT", proc.stdout)
        self.assertIn("Die Zahl", proc.stdout)
        self.assertEqual(FAKE.log, [])
        self.assertFalse((self.studio / "reports").exists())

    def test_auth_check_names_channel(self):
        proc = self.run_script("yt_auth.py")
        self.assertEqual(proc.returncode, 0, proc.stderr)
        self.assertIn("Test-Kanal", proc.stdout)
        self.assertIn("Zugang OK", proc.stdout)
        self.assert_no_secrets(proc)

    def test_help_is_german(self):
        for name in SCRIPTS:
            proc = self.run_script(name, "--help")
            self.assertEqual(proc.returncode, 0, proc.stderr)
            self.assertIn("Aufruf:", proc.stdout)
            self.assertIn("Optionen", proc.stdout)
        bad = self.run_script("upload.py", "--story", self.story)
        self.assertEqual(bad.returncode, 2)
        self.assertIn("Diese Angaben fehlen: --video", bad.stderr)


if __name__ == "__main__":
    unittest.main(verbosity=2)
