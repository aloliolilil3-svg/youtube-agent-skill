#!/usr/bin/env python3
"""Offline-Test für studio/uebergabe.py (Übergabe ohne Google) und wie queue.py, upload.py und stats.py mit
übergebenen Geschichten umgehen.

Aufruf (im Repository-Ordner):  python3 studio/tests/test_uebergabe.py

Die Skripte laufen als Kopie in einem Temp-Ordner (eigene published.json, Geschichten, config.json) – die echten
Dateien im Repository bleiben unberührt. Videos baut ffmpeg (lavfi); ohne ffmpeg werden diese Tests übersprungen.
"""
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from datetime import datetime, timezone
from pathlib import Path

STUDIO = Path(__file__).resolve().parents[1]
SCRIPTS = ("uebergabe.py", "upload.py", "yt_auth.py", "queue.py", "stats.py")
HAVE_FFMPEG = bool(shutil.which("ffmpeg") and shutil.which("ffprobe"))
STORY = {"title": "Mein Haustier ist ein Kühlschrank 🧊", "hook": "Kühlschrank!",
         "text": "Mein Haustier ist ein Kühlschrank. Er brummt.",
         "description": "Welches Möbelstück wäre DEIN Haustier? 👇",
         "hashtags": ["#animation", "#geschichte", "#lustig"]}
OLD_STORY = {"title": "In dieser Stadt leuchtest du rot", "hook": "Rot", "text": "Ein Satz.",
             "description": "Würdest du hier überleben?", "hashtags": ["#roblox", "#robloxstory", "#indieserstadt"],
             "alt": True}
CONFIG = {"privacy": "private", "category_id": "1", "made_for_kids": False, "queue_min": 3, "modus": "animation"}
DISCLOSURE = "Animation und Erzählstimme sind computergeneriert. Die Geschichten sind eigene Ideen dieses Kanals."


@unittest.skipUnless(HAVE_FFMPEG, "ffmpeg/ffprobe fehlen")
class UebergabeTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.videos = Path(tempfile.mkdtemp(prefix="uebergabe-videos-"))
        for name, size in (("008.mp4", "1080x1920"), ("008-quer.mp4", "1920x1080")):
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", f"color=c=gray:s={size}:r=30:d=2",
                            "-c:v", "libx264", "-preset", "ultrafast", "-pix_fmt", "yuv420p", str(cls.videos / name)],
                           check=True)

    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(cls.videos, ignore_errors=True)

    def setUp(self):
        self.root = Path(tempfile.mkdtemp(prefix="uebergabe-test-"))
        self.studio = self.root / "studio"
        (self.studio / "stories").mkdir(parents=True)
        for name in SCRIPTS:
            shutil.copy2(STUDIO / name, self.studio / name)
        self.write("studio/config.json", CONFIG)
        self.write("studio/published.json", [])
        self.write("studio/stories/008-moebel-haustier.json", STORY)
        self.write("studio/stories/002-luegen-leuchten.json", OLD_STORY)
        self.write("studio/stories/009-schwerkraft-dienstag.json", dict(STORY, title="Schwerkraft fällt aus"))
        (self.root / "work").mkdir()
        shutil.copy(self.videos / "008.mp4", self.root / "work" / "008.mp4")
        self.published = self.studio / "published.json"

    def tearDown(self):
        shutil.rmtree(self.root, ignore_errors=True)

    def write(self, rel, data):
        path = self.root / rel
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(data if isinstance(data, str) else json.dumps(data, ensure_ascii=False), encoding="utf-8")
        return path

    def run_script(self, name, *args):
        env = {k: v for k, v in os.environ.items() if not k.startswith("YT_") and k != "GOOGLE_API_KEY"}
        env.update(PYTHONDONTWRITEBYTECODE="1", PYTHONIOENCODING="utf-8", TZ="UTC")
        return subprocess.run([sys.executable, "-B", str(self.studio / name), *map(str, args)], cwd=self.root,
                              env=env, capture_output=True, text=True, encoding="utf-8", timeout=120)

    def handover(self, *extra, story="studio/stories/008-moebel-haustier.json", video="work/008.mp4"):
        args = ["--story", story] + (["--video", video] if video else []) + list(extra)
        return self.run_script("uebergabe.py", *args)

    def entries(self):
        return json.loads(self.published.read_text(encoding="utf-8"))

    # ------------------------------------------------------------ Eintrag
    def test_entry_and_text_for_the_owner(self):
        before = datetime.now(timezone.utc)
        r = self.handover()
        self.assertEqual(r.returncode, 0, r.stderr)
        (entry,) = self.entries()
        self.assertEqual(set(entry), {"story", "title", "uploaded_at", "video_id", "uebergeben"})
        self.assertEqual(entry["story"], "studio/stories/008-moebel-haustier.json")
        self.assertEqual(entry["title"], STORY["title"])
        self.assertIsNone(entry["video_id"])
        self.assertIs(entry["uebergeben"], True)
        self.assertTrue(entry["uploaded_at"].endswith("Z"))
        when = datetime.fromisoformat(entry["uploaded_at"].replace("Z", "+00:00"))
        self.assertLess(abs((when - before).total_seconds()), 120)
        out = r.stdout
        self.assertIn("als „übergeben“", out)
        self.assertIn("1080x1920", out)
        steps = re.findall(r"^(\d)\. ", out, re.M)
        self.assertEqual(steps, ["1", "2", "3", "4", "5", "6", "7"])  # einfache Schritte, 7 = Vorschaubild
        for words in ("YouTube-App", "„Short“", "YouTube-Bibliothek", "„Zielgruppe“", "speziell für Kinder",
                      "das entscheidest nur du", "„Öffentlich“", "„Privat“", "„Nein“", "Kommentare aus"):
            self.assertIn(words, out)
        # Titel und Beschreibung + Hashtags als je ein Block zum Kopieren (genau wie upload.py)
        title_block = out.split("TITEL (kopieren):\n", 1)[1].split("\n\n", 1)[0]
        self.assertEqual(title_block, STORY["title"])
        description = out.split("BESCHREIBUNG + HASHTAGS (alles zusammen kopieren):\n", 1)[1].rstrip("\n")
        self.assertEqual(description, f"{STORY['description']}\n{DISCLOSURE}\n\n#animation #geschichte #lustig")
        self.assertIn("Hinweis: Zeile „Animation und Erzählstimme sind computergeneriert", out)
        meta = json.loads(self.run_script("upload.py", "--video", "work/008.mp4", "--story",
                                          "studio/stories/009-schwerkraft-dienstag.json", "--dry-run").stdout)
        self.assertEqual(meta["snippet"]["description"], description)  # dieselbe Beschreibung wie beim Upload
        self.assertEqual(meta["snippet"]["categoryId"], "1")

    def test_duplicate_is_refused(self):
        self.assertEqual(self.handover().returncode, 0)
        before = self.published.read_text(encoding="utf-8")
        r = self.handover()
        self.assertEqual(r.returncode, 2)
        self.assertIn("steht schon in studio/published.json", r.stderr)
        self.assertIn("--nur-text", r.stderr)
        self.assertEqual(self.published.read_text(encoding="utf-8"), before)
        # auch eine schon hochgeladene Geschichte wird nicht zusätzlich als übergeben eingetragen
        self.write("studio/published.json", [{"story": "studio/stories/008-moebel-haustier.json", "video_id": "v8",
                                              "title": "x", "uploaded_at": "2026-12-01T10:00:00Z"}])
        r = self.handover()
        self.assertEqual(r.returncode, 2)
        self.assertIn("Video-ID v8", r.stderr)

    def test_datum(self):
        for value, wanted in (("2026-12-20", "2026-12-20T11:00:00Z"),        # 12:00 deutsche Winterzeit
                              ("2026-07-01", "2026-07-01T10:00:00Z"),        # Sommerzeit
                              ("2026-12-20T18:30", "2026-12-20T17:30:00Z"),
                              ("2026-12-20T18:30:00+01:00", "2026-12-20T17:30:00Z"),
                              ("2026-12-20T09:00:00Z", "2026-12-20T09:00:00Z")):
            with self.subTest(value=value):
                self.write("studio/published.json", [])
                r = self.handover("--datum", value)
                self.assertEqual(r.returncode, 0, r.stderr)
                self.assertEqual(self.entries()[0]["uploaded_at"], wanted)
        self.write("studio/published.json", [])
        r = self.handover("--datum", "morgen")
        self.assertEqual(r.returncode, 2)
        self.assertIn("kein gültiges Datum", r.stderr)
        self.assertEqual(self.entries(), [])

    def test_input_errors(self):
        (self.root / "work" / "leer.mp4").write_bytes(b"")
        (self.root / "work" / "008-kaputt.mp4").write_bytes(b"kein video")
        shutil.copy(self.videos / "008.mp4", self.root / "work" / "007.mp4")
        for video, wanted in (("work/fehlt.mp4", "nicht gefunden"), ("work/leer.mp4", "leer"),
                              ("work/008-kaputt.mp4", "keine lesbare Videodatei"),
                              ("work/007.mp4", "anderen Geschichte")):
            with self.subTest(video=video):
                r = self.handover(video=video)
                self.assertEqual(r.returncode, 2, r.stdout + r.stderr)
                self.assertIn(wanted, r.stderr)
                self.assertNotIn("Traceback", r.stderr)
        r = self.handover(story="studio/stories/999-gibts-nicht.json")
        self.assertEqual(r.returncode, 2)
        self.assertIn("nicht gefunden", r.stderr)
        r = self.handover(video=None)
        self.assertEqual(r.returncode, 2)
        self.assertIn("Diese Angaben fehlen: --video", r.stderr)
        self.assertEqual(self.entries(), [])

    def test_landscape_video_warns(self):
        shutil.copy(self.videos / "008-quer.mp4", self.root / "work" / "008-quer.mp4")
        r = self.handover(video="work/008-quer.mp4")
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("WARNUNG: Das Video ist 1920x1080 (quer)", r.stdout)

    # ------------------------------------------------------------ eigener Ton (VIDEO.ton.json von make_video.py)
    def ton_datei(self, video="work/008.mp4", **werte):
        pfad = self.root / video
        daten = {"version": 1, "video": pfad.name, "variante": "X1", "geraeusche": 12, "teppiche": 0, "musik": None,
                 "eigene_musik": False, "groesse": pfad.stat().st_size,
                 "sha256": hashlib.sha256(pfad.read_bytes()).hexdigest(), **werte}
        return self.write(video + ".ton.json", daten)

    def schritt2(self, out):
        return re.search(r"^2\. .*$", out, re.M).group(0)

    def test_own_music_means_no_extra_sound(self):
        self.ton_datei(variante="X2", musik="festlich", eigene_musik=True)
        r = self.handover()
        self.assertEqual(r.returncode, 0, r.stderr)
        schritt = self.schritt2(r.stdout)
        self.assertIn("Das Video hat schon eigene Musik und Geräusche – keinen Sound hinzufügen", schritt)
        self.assertNotIn("Sound hinzufügen“", schritt)       # kein Knopf-Hinweis „Sound hinzufügen“
        self.assertNotIn("YouTube-Bibliothek", r.stdout)
        self.assertIn("Ton: X2 – 12 eigene Geräusche, eigene Musik „festlich“", r.stdout)
        self.assertEqual(re.findall(r"^(\d)\. ", r.stdout, re.M), ["1", "2", "3", "4", "5", "6", "7"])
        # --nur-text mit --video zeigt denselben Schritt
        r = self.handover("--nur-text")
        self.assertIn("keinen Sound hinzufügen", self.schritt2(r.stdout))

    def test_effects_only_keeps_the_library_hint(self):
        for werte in ({}, {"variante": "X0", "geraeusche": 0}):
            with self.subTest(werte=werte):
                self.write("studio/published.json", [])
                self.ton_datei(**werte)
                r = self.handover()
                self.assertEqual(r.returncode, 0, r.stderr)
                schritt = self.schritt2(r.stdout)
                self.assertIn("Musik nur aus der YouTube-Bibliothek: oben auf „Sound hinzufügen“", schritt)
                self.assertNotIn("eigene Musik und Geräusche", r.stdout)

    def test_sound_file_of_another_video_is_ignored(self):
        ton = self.ton_datei(variante="X2", musik="kampf", eigene_musik=True)
        daten = json.loads(ton.read_text(encoding="utf-8"))
        daten["sha256"] = "0" * 64        # gleich groß, aber ein anderes Video
        ton.write_text(json.dumps(daten), encoding="utf-8")
        r = self.handover()
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("YouTube-Bibliothek", self.schritt2(r.stdout))
        self.assertIn("gehört zu einer anderen Fassung des Videos", r.stdout)
        self.write("studio/published.json", [])
        ton.write_text("{kaputt", encoding="utf-8")
        r = self.handover()
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("ist nicht lesbar", r.stdout)
        self.assertIn("YouTube-Bibliothek", self.schritt2(r.stdout))

    def test_text_only(self):
        r = self.handover("--nur-text", story="studio/stories/002-luegen-leuchten.json", video=None)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("TITEL (kopieren):\nIn dieser Stadt leuchtest du rot", r.stdout)
        self.assertIn("#indieserstadt", r.stdout)
        self.assertNotIn("#roblox", r.stdout)  # fremde Marke fällt in der Animation weg (FORMAT.md, Abschnitt 10)
        self.assertIn("#roblox #robloxstory weggelassen", r.stderr)
        self.assertEqual(self.entries(), [])

    def test_note_to_copy(self):
        teil1 = dict(STORY, title="Giants (Part 1/2)", sprache="en", musik_tipp="Leises\n  Klavier.", teil={"nr": 1, "von": 2})
        self.write("studio/stories/010-giants-1.json", teil1)
        self.write("studio/stories/010-giants-2.json", dict(teil1, title="Giants (Part 2/2)", teil={"nr": 2, "von": 2}))
        zettel = self.root / "work" / "neu" / "010-1.md"
        r = self.handover("--nur-text", "--zettel", zettel, story="studio/stories/010-giants-1.json", video=None)
        self.assertEqual(r.returncode, 0, r.stderr)
        text = zettel.read_text(encoding="utf-8")
        self.assertIn("TITEL:\nGiants (Part 1/2)\n", text)
        # derselbe Text wie in der Anleitung, die er in der Nachricht bekommt
        beschreibung = r.stdout.split("BESCHREIBUNG + HASHTAGS (alles zusammen kopieren):\n", 1)[1].rstrip("\n")
        self.assertIn(f"BESCHREIBUNG + HASHTAGS:\n{beschreibung}\n\nVORSCHAUBILD: ", text)
        self.assertIn("thumbnail-brief.png", text)
        self.assertIn("MUSIK-TIPP: In der YouTube-App „Sound hinzufügen“ → Leises Klavier.\n", text)
        self.assertIn("Teil 1 von 2 – zuerst hochladen", text)
        self.assertEqual(self.entries(), [])          # --nur-text trägt weiterhin nichts ein
        r = self.handover("--nur-text", "--zettel", zettel, story="studio/stories/010-giants-2.json", video=None)
        self.assertIn("einen Tag nach Teil 1", zettel.read_text(encoding="utf-8"))
        # mit Eintrag und Video: eigene Musik im Video → kein Sound dazu; ohne „teil“ keine Reihenfolge
        video = self.root / "work" / "008.mp4"
        self.write("work/008.mp4.ton.json", {"variante": "X2", "geraeusche": 3, "musik": "warm", "eigene_musik": True,
                                             "groesse": video.stat().st_size,
                                             "sha256": hashlib.sha256(video.read_bytes()).hexdigest()})
        r = self.handover("--zettel", "work/008.md")
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("Zettel zum Kopieren: work/008.md", r.stdout)
        text = (self.root / "work" / "008.md").read_text(encoding="utf-8")
        self.assertIn("schon eigene Musik – keinen Sound hinzufügen", text)
        self.assertNotIn("REIHENFOLGE", text)
        self.assertEqual(len(self.entries()), 1)

    def test_gameplay_mode_keeps_texts(self):
        self.write("studio/config.json", dict(CONFIG, modus="gameplay"))
        r = self.handover("--nur-text", story="studio/stories/002-luegen-leuchten.json", video=None)
        self.assertIn("#roblox #robloxstory #indieserstadt", r.stdout)
        self.assertNotIn("computergeneriert", r.stdout)

    # ------------------------------------------------------------ Zusammenspiel mit den anderen Skripten
    def test_other_scripts_treat_it_as_published(self):
        self.assertEqual(self.handover().returncode, 0)
        state = json.loads(self.run_script("queue.py", "--json").stdout)
        self.assertNotIn("008", [e["nummer"] for e in state["unveroeffentlicht"]])
        self.assertTrue(state["letzter_upload"]["uebergeben"])
        self.assertLess(state["letzter_upload"]["vor_stunden"], 0.1)  # 20-Stunden-Regel greift
        # upload.py lädt eine übergebene Geschichte nie hoch (ohne --force) – noch bevor es Google fragt
        r = self.run_script("upload.py", "--video", "work/008.mp4", "--story",
                            "studio/stories/008-moebel-haustier.json")
        self.assertEqual(r.returncode, 2, r.stderr)
        self.assertIn("dem Besitzer schon zum Selbst-Hochladen übergeben", r.stderr)
        r = self.run_script("upload.py", "--video", "work/008.mp4", "--story",
                            "studio/stories/008-moebel-haustier.json", "--dry-run")
        self.assertIn("ist schon veröffentlicht (dem Besitzer übergeben am", r.stderr)
        # stats.py überspringt sie mit Hinweis
        r = self.run_script("stats.py", "--dry-run")
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("1 übergebene Geschichte(n) ohne Video-ID übersprungen („Mein Haustier ist ein Kühlschrank 🧊“)",
                      r.stdout)
        self.assertIn("Bekannte Uploads laut studio/published.json: 0", r.stdout)
        r = self.run_script("upload.py", "--abgleich", "--dry-run")
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("übergeben, ohne Video-ID: studio/stories/008-moebel-haustier.json", r.stdout)


if __name__ == "__main__":
    unittest.main(verbosity=2)
