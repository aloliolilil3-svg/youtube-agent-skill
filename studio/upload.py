#!/usr/bin/env python3
"""Lädt ein fertiges Video als YouTube-Short hoch (YouTube Data API v3, fortsetzbarer Upload).

Benutzung:
  python3 studio/upload.py --video work/001.mp4 --story studio/stories/001-zahl-ueber-dem-kopf.json
  python3 studio/upload.py --video work/001.mp4 --story ... --privacy unlisted
  python3 studio/upload.py --video work/001.mp4 --story ... --publish-at 2026-12-24T18:00:00+01:00
  python3 studio/upload.py --video work/001.mp4 --story ... --dry-run

- Titel (max. 100 Zeichen), Beschreibung + Hashtags und Tags kommen aus der Story-Datei,
  Kategorie, „Für Kinder“ und Standard-Sichtbarkeit aus studio/config.json.
- Upload in Teilen à 8 MiB. Abbrüche und Serverfehler (5xx) werden bis zu 5-mal mit wachsender
  Wartezeit wiederholt; der Upload macht dort weiter, wo YouTube stehen geblieben ist.
- Danach: Video-ID und Link ausgeben, Eintrag in studio/published.json anhängen.
"""
from __future__ import annotations

import argparse
import json
import mimetypes
import os
import re
import sys
import tempfile
import time
import urllib.parse
from datetime import datetime, timezone
from pathlib import Path

import yt_auth
from yt_auth import ApiError, ConfigError, YtError, log

STUDIO = Path(__file__).resolve().parent
ROOT = STUDIO.parent
CONFIG_PATH = STUDIO / "config.json"
PUBLISHED_PATH = STUDIO / "published.json"

CHUNK_SIZE = 8 * 1024 * 1024  # Vielfaches von 256 KiB, wie Google es verlangt
TITLE_MAX = 100               # Zeichen
DESCRIPTION_MAX = 5000        # Bytes (UTF-8)
TAGS_MAX = 500                # Zeichen inkl. Kommas
PRIVACY_CHOICES = ("private", "unlisted", "public")
PRIVACY_DE = {"private": "privat", "unlisted": "nicht gelistet", "public": "öffentlich"}
DEFAULT_CONFIG = {"privacy": "private", "category_id": "20", "made_for_kids": False}

EPILOG = """\
Sichtbarkeit: Standard ist "privacy" aus studio/config.json (sonst private).
--publish-at plant die Veröffentlichung (nur mit private), z. B. 2026-12-24T18:00:00+01:00.

Achtung: Bei Google-Cloud-Projekten ohne YouTube-Audit sperrt YouTube API-Uploads auf
„privat“ – das Skript warnt dann und erklärt, was zu tun ist (studio/SETUP.md, Abschnitt I).

Benötigt YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN (studio/SETUP.md, Abschnitte E–H;
Zugang prüfen: python3 studio/yt_auth.py).
Exit-Codes: 0 = ok, 1 = Netzwerk-/API-Fehler, 2 = Eingabe/Konfiguration (fehlende Variable,
            Story schon hochgeladen …), 3 = Anmeldung abgelehnt (z. B. invalid_grant)."""

LOCK_WARNING = """\
WARNUNG: Gewünscht war „{wanted}“, YouTube hat das Video aber als „{actual}“ gespeichert.
Grund: Dein Google-Cloud-Projekt ist von YouTube noch nicht geprüft („unaudited“). Für solche
Projekte (angelegt nach dem 28.07.2020) sperrt YouTube über die API hochgeladene Videos auf
„privat“ – ein gesperrtes Video lässt sich nicht selbst auf öffentlich stellen.
So geht es weiter (studio/SETUP.md, Abschnitt I):
  1. Audit beantragen: https://support.google.com/youtube/contact/yt_api_form
     Nach der Freigabe klappen öffentliche Uploads mit diesem Skript.
  2. Bis dahin: das gesperrte Video in YouTube Studio am PC herunterladen (⋮ → Herunterladen),
     selbst über die YouTube-App neu hochladen und das gesperrte löschen – oder den Autopilot
     bis zum Audit pausieren."""


# ---------------------------------------------------------------- Dateien
def rel(path) -> str:
    """Pfad relativ zum Repository (für Meldungen und published.json)."""
    resolved = Path(path).resolve()
    try:
        return resolved.relative_to(ROOT).as_posix()
    except ValueError:
        return str(resolved)


def load_config(path: Path = CONFIG_PATH) -> dict:
    cfg = dict(DEFAULT_CONFIG)
    if path.exists():
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, ValueError) as exc:
            raise ConfigError(f"{rel(path)} ist kein gültiges JSON: {exc}") from None
        if not isinstance(data, dict):
            raise ConfigError(f"{rel(path)} muss ein JSON-Objekt sein.")
        cfg.update(data)
    return cfg


def load_story(path: Path) -> dict:
    try:
        story = json.loads(path.read_text(encoding="utf-8"))
    except FileNotFoundError:
        raise ConfigError(f"Story-Datei nicht gefunden: {path}") from None
    except (OSError, ValueError) as exc:
        raise ConfigError(f"Story-Datei {path} ist kein gültiges JSON: {exc}") from None
    if not isinstance(story, dict) or not str(story.get("title") or "").strip():
        raise ConfigError(f"Story-Datei {path} hat keinen Titel (\"title\").")
    return story


def load_published(path: Path = PUBLISHED_PATH) -> list:
    """studio/published.json lesen (fehlt die Datei: leere Liste)."""
    if not path.exists():
        return []
    try:
        data = json.loads(path.read_text(encoding="utf-8") or "[]")
    except (OSError, ValueError) as exc:
        raise ConfigError(f"{rel(path)} ist beschädigt ({exc}). Bitte reparieren, bevor weiter "
                          "hochgeladen wird – sonst geht die Liste der Uploads verloren.") from None
    if not isinstance(data, list):
        raise ConfigError(f"{rel(path)} muss eine JSON-Liste sein.")
    return data


def write_json_atomic(path: Path, data) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp = tempfile.mkstemp(dir=path.parent, prefix=f".{path.name}.", suffix=".tmp")
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as fh:
            json.dump(data, fh, ensure_ascii=False, indent=2)
            fh.write("\n")
        os.replace(tmp, path)
    except BaseException:
        Path(tmp).unlink(missing_ok=True)
        raise


def append_published(entry: dict, path: Path = PUBLISHED_PATH) -> None:
    data = load_published(path)
    data.append(entry)
    write_json_atomic(path, data)


def _story_name(path) -> str:
    return str(path or "").replace("\\", "/").rsplit("/", 1)[-1]


def find_upload(published: list, story_ref: str) -> dict | None:
    """Letzter Eintrag zu dieser Story (Vergleich über den Dateinamen, wie in DAILY.md)."""
    name = _story_name(story_ref)
    hits = [e for e in published
            if isinstance(e, dict) and e.get("video_id") and _story_name(e.get("story")) == name]
    return hits[-1] if hits else None


# ---------------------------------------------------------------- Metadaten
def clean_text(text: str) -> str:
    """YouTube verbietet < und > in Titel und Beschreibung."""
    return text.replace("<", "‹").replace(">", "›")


def yt_len(text: str) -> int:
    """Länge in UTF-16-Einheiten: Emoji zählen doppelt (vorsichtiger als YouTube selbst)."""
    return len(text.encode("utf-16-le")) // 2


def make_title(raw) -> str:
    title = " ".join(clean_text(str(raw)).split())
    if yt_len(title) <= TITLE_MAX:
        return title
    cut, used = "", 0
    for ch in title:  # Platz für „…“ lassen
        used += yt_len(ch)
        if used > TITLE_MAX - 1:
            break
        cut += ch
    space = cut.rfind(" ")
    if space >= TITLE_MAX // 2:
        cut = cut[:space]
    return cut.rstrip(" ,;:-–—") + "…"


def truncate_bytes(text: str, limit: int) -> str:
    data = text.encode("utf-8")
    if len(data) <= limit:
        return text
    return data[:max(limit - 3, 0)].decode("utf-8", "ignore").rstrip() + "…"


def normalize_hashtags(raw) -> list[str]:
    if isinstance(raw, str):
        raw = raw.split()
    out, seen = [], set()
    for item in raw or []:
        word = re.sub(r"[\s<>#,]+", "", str(item))
        if word and word.lower() not in seen:
            seen.add(word.lower())
            out.append("#" + word)
    return out


def make_description(description, hashtags: list[str]) -> str:
    text = clean_text(str(description or "")).strip()
    line = " ".join(hashtags)
    if not line or not text:
        return truncate_bytes(text or line, DESCRIPTION_MAX)
    room = DESCRIPTION_MAX - len(("\n\n" + line).encode("utf-8"))
    return truncate_bytes(text, max(room, 0)) + "\n\n" + line


def make_tags(hashtags: list[str]) -> list[str]:
    tags, used = [], 0
    for tag in (h.lstrip("#") for h in hashtags):
        cost = len(tag) + (2 if " " in tag else 0) + (1 if tags else 0)
        if used + cost > TAGS_MAX:
            break
        tags.append(tag)
        used += cost
    return tags


def to_bool(value) -> bool:
    if isinstance(value, str):
        return value.strip().lower() in ("1", "true", "ja", "yes", "y")
    return bool(value)


def build_metadata(story: dict, cfg: dict, privacy: str, publish_at: str | None = None) -> dict:
    category = str(cfg.get("category_id") or "20").strip()
    if not category.isdigit():
        raise ConfigError(f'"category_id" in studio/config.json muss eine Zahl sein (z. B. "20" = Gaming), '
                          f"nicht {category!r}.")
    hashtags = normalize_hashtags(story.get("hashtags"))
    snippet = {
        "title": make_title(story.get("title", "")),
        "description": make_description(story.get("description"), hashtags),
    }
    tags = make_tags(hashtags)
    if tags:
        snippet["tags"] = tags
    snippet.update({"categoryId": category, "defaultLanguage": "de", "defaultAudioLanguage": "de"})
    status = {"privacyStatus": privacy, "selfDeclaredMadeForKids": to_bool(cfg.get("made_for_kids", False))}
    if publish_at:
        status["publishAt"] = publish_at
    return {"snippet": snippet, "status": status}


def parse_publish_at(value: str) -> str:
    text = value.strip()
    if text[-1:] in ("Z", "z"):
        text = text[:-1] + "+00:00"
    try:
        when = datetime.fromisoformat(text)
    except ValueError:
        raise ConfigError(f"--publish-at: {value!r} ist kein gültiger Zeitpunkt. "
                          "Beispiel: 2026-12-24T18:00:00+01:00") from None
    if when.tzinfo is None:
        raise ConfigError("--publish-at braucht eine Zeitzone, z. B. 2026-12-24T18:00:00+01:00 (Winterzeit), "
                          "…+02:00 (Sommerzeit) oder …Z für UTC.")
    when = when.astimezone(timezone.utc)
    if when <= datetime.now(timezone.utc):
        raise ConfigError(f"--publish-at muss in der Zukunft liegen ({value}).")
    return when.strftime("%Y-%m-%dT%H:%M:%SZ")


def resolve_privacy(args, cfg: dict) -> tuple[str, str | None]:
    privacy = args.privacy or str(cfg.get("privacy") or "private").strip().lower()
    if privacy not in PRIVACY_CHOICES:
        raise ConfigError(f'"privacy" in studio/config.json ist ungültig: {privacy!r} '
                          "(erlaubt: private, unlisted, public).")
    publish_at = None
    if args.publish_at:
        if privacy != "private":
            raise ConfigError(f"--publish-at geht nur mit Sichtbarkeit „private“ (aktuell: „{privacy}“). "
                              "YouTube stellt das private Video dann zum Zeitpunkt auf öffentlich. "
                              "Nutze --privacy private.")
        publish_at = parse_publish_at(args.publish_at)
    return privacy, publish_at


def guess_mime(path: Path) -> str:
    mime = mimetypes.guess_type(path.name)[0] or ""
    return mime if mime.startswith("video/") else "video/*"


def fmt_mb(size: int) -> str:
    return f"{size / (1024 * 1024):.1f}".replace(".", ",")


# ---------------------------------------------------------------- Upload
def start_session(meta: dict, total: int, mime: str) -> str:
    """Schritt 1: Upload-Sitzung anlegen (Metadaten senden), liefert die Sitzungs-Adresse."""
    url = f"{yt_auth.upload_base()}/videos?uploadType=resumable&part=snippet,status"
    headers = {
        "Content-Type": "application/json; charset=UTF-8",
        "X-Upload-Content-Type": mime,
        "X-Upload-Content-Length": str(total),
    }
    body = json.dumps(meta, ensure_ascii=False).encode("utf-8")
    status, resp_headers, resp = yt_auth.send("POST", url, headers, body, action="Upload starten")
    if status not in (200, 201):
        raise yt_auth.api_error(status, resp, "Upload starten")
    location = resp_headers.get("Location")
    if not location:
        raise ApiError("Upload starten: YouTube hat keine Upload-Adresse (Location) geschickt.", status)
    return urllib.parse.urljoin(url, location)


def next_offset(range_header) -> int:
    """Aus „Range: bytes=0-N“ das nächste zu sendende Byte (N+1); ohne Header: 0."""
    match = re.search(r"(\d+)\s*-\s*(\d+)", range_header or "")
    return int(match.group(2)) + 1 if match else 0


def _may_send_token(url: str) -> bool:
    host = (urllib.parse.urlsplit(url).hostname or "").lower()
    base = (urllib.parse.urlsplit(yt_auth.upload_base()).hostname or "").lower()
    return host == base or host.endswith(".googleapis.com")


def _parse_video(body: bytes) -> dict:
    try:
        video = json.loads(body.decode("utf-8"))
    except (ValueError, UnicodeDecodeError):
        video = None
    if not isinstance(video, dict) or not video.get("id"):
        raise ApiError("Upload abgeschlossen, aber die Antwort enthält keine Video-ID. "
                       "Bitte in YouTube Studio nachsehen, bevor du erneut hochlädst.")
    return video


def upload_chunks(session_url: str, video: Path, total: int, mime: str) -> dict:
    """Schritt 2: Datei in 8-MiB-Teilen senden (PUT mit Content-Range).

    308 = Teil angekommen (Range-Header sagt, bis wohin) → ab dort weiter.
    5xx/Verbindungsfehler/308 ohne Fortschritt → warten (exponentiell), Stand abfragen
    (bytes */Gesamt), fortsetzen. Höchstens MAX_RETRIES Wiederholungen ohne Fortschritt."""
    send_token = _may_send_token(session_url)
    offset = confirmed = attempt = 0
    refreshed = query = False
    with video.open("rb") as fh:
        while True:
            headers = {"Content-Type": mime}
            if send_token:
                headers["Authorization"] = "Bearer " + yt_auth.get_access_token()
            is_query = query or offset >= total
            if is_query:
                headers["Content-Range"] = f"bytes */{total}"
                data = b""
            else:
                fh.seek(offset)
                data = fh.read(min(CHUNK_SIZE, total - offset))
                if not data:
                    raise YtError(f"Die Videodatei {video} wurde während des Uploads verändert (kürzer geworden).")
                headers["Content-Range"] = f"bytes {offset}-{offset + len(data) - 1}/{total}"
            try:
                status, resp_headers, body = yt_auth.http_request("PUT", session_url, headers, data, timeout=300)
                problem = f"HTTP {status}"
            except yt_auth.NETWORK_ERRORS as exc:
                status, resp_headers, body, problem = 0, {}, b"", f"Verbindungsfehler ({exc})"

            if status in (200, 201):
                log(f"Hochgeladen: {fmt_mb(total)} von {fmt_mb(total)} MB (100 %)")
                return _parse_video(body)
            if status == 308:
                offset = next_offset(resp_headers.get("Range"))
                query = False
                progress = offset > confirmed
                if progress:
                    confirmed, attempt, refreshed = offset, 0, False
                    log(f"Hochgeladen: {fmt_mb(confirmed)} von {fmt_mb(total)} MB ({confirmed * 100 // total} %)")
                # Weiter ab offset nach Fortschritt oder nach einer Statusabfrage (deren Fehlversuch
                # ist schon gezählt). Ein Datenteil ohne Fortschritt zählt als Fehlversuch –
                # sonst würde derselbe Teil endlos neu gesendet.
                if offset < total and (progress or is_query):
                    continue
                problem = ("alle Daten gesendet, aber noch keine Bestätigung" if offset >= total
                           else "Teil nicht angenommen (HTTP 308 ohne Fortschritt)")
            elif status == 401 and send_token and not refreshed:
                refreshed = True
                yt_auth.get_access_token(force_refresh=True)
                continue
            elif status in (404, 410):
                raise ApiError(f"Die Upload-Sitzung ist abgelaufen (HTTP {status}). Bitte den Upload neu starten.",
                               status)
            elif status and status not in yt_auth.RETRY_STATUS:
                raise yt_auth.api_error(status, body, "Video-Upload")

            attempt += 1
            if attempt > yt_auth.MAX_RETRIES:
                raise YtError(f"Video-Upload abgebrochen: {problem}, auch nach {yt_auth.MAX_RETRIES} "
                              "Wiederholungen. Bitte später erneut versuchen.")
            wait = yt_auth.backoff(attempt)
            log(f"Video-Upload: {problem} – Stand wird in {wait:.0f} s abgefragt "
                f"(Wiederholung {attempt}/{yt_auth.MAX_RETRIES}) …")
            time.sleep(wait)
            query = True


def warn_about_result(status: dict, wanted: str, publish_at: str | None) -> str:
    actual = status.get("privacyStatus") or wanted
    if actual != wanted:
        if actual == "private":
            log(LOCK_WARNING.format(wanted=wanted, actual=actual))
        else:
            log(f"WARNUNG: Gewünscht war „{wanted}“, YouTube meldet aber „{actual}“.")
    elif publish_at and not status.get("publishAt"):
        log("WARNUNG: YouTube hat den Veröffentlichungszeitpunkt (--publish-at) nicht übernommen – "
            "bei nicht geprüften API-Projekten bleibt das Video privat (studio/SETUP.md, Abschnitt I).")
    upload_status = status.get("uploadStatus")
    if upload_status in ("rejected", "failed", "deleted"):
        reason = status.get("rejectionReason") or status.get("failureReason") or "ohne Angabe"
        log(f"WARNUNG: YouTube meldet uploadStatus „{upload_status}“ (Grund: {reason}).")
    return actual


# ---------------------------------------------------------------- CLI
def parse_args(argv=None):
    ap = argparse.ArgumentParser(
        description="Lädt ein fertiges Video als YouTube-Short hoch (Titel, Beschreibung, Hashtags aus der Story).",
        epilog=EPILOG, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--video", required=True, type=Path, help="Videodatei, z. B. work/001.mp4")
    ap.add_argument("--story", required=True, type=Path, help="Story-JSON, z. B. studio/stories/001-….json")
    ap.add_argument("--privacy", choices=PRIVACY_CHOICES,
                    help='Sichtbarkeit (Standard: "privacy" aus studio/config.json, sonst private)')
    ap.add_argument("--publish-at", metavar="ISO-ZEIT",
                    help="geplante Veröffentlichung mit Zeitzone, z. B. 2026-12-24T18:00:00+01:00 (nur mit private)")
    ap.add_argument("--force", action="store_true",
                    help="auch hochladen, wenn diese Story laut published.json schon hochgeladen wurde")
    ap.add_argument("--dry-run", action="store_true",
                    help="nur die Metadaten als JSON ausgeben – kein Netzwerk, keine Dateien")
    return ap.parse_args(argv)


def describe_dry_run(video: Path, story_ref: str) -> None:
    log("Testlauf (--dry-run): Es wurde nichts hochgeladen und nichts gespeichert.")
    if video.is_file():
        size = video.stat().st_size
        parts = max(1, -(-size // CHUNK_SIZE))
        log(f"Video: {video} ({fmt_mb(size)} MB, {guess_mime(video)}, {parts} Teil(e) à max. 8 MiB)")
    else:
        log(f"Hinweis: Die Videodatei {video} gibt es (noch) nicht – ein echter Upload würde abbrechen.")
    try:
        earlier = find_upload(load_published(), story_ref)
    except YtError as exc:
        log(f"Hinweis: {exc}")
    else:
        if earlier:
            log(f"Hinweis: {story_ref} wurde schon hochgeladen (Video-ID {earlier['video_id']}) – "
                "ein echter Upload bräuchte --force.")
    missing = yt_auth.missing_env()
    if missing:
        log("Für den echten Upload fehlen noch: " + ", ".join(missing))


def run(args) -> int:
    cfg = load_config()
    story = load_story(args.story)
    privacy, publish_at = resolve_privacy(args, cfg)
    meta = build_metadata(story, cfg, privacy, publish_at)
    story_ref = rel(args.story)
    video = args.video

    if args.dry_run:
        print(json.dumps(meta, ensure_ascii=False, indent=2))
        describe_dry_run(video, story_ref)
        return 0

    if not video.is_file():
        raise ConfigError(f"Videodatei nicht gefunden: {video}")
    total = video.stat().st_size
    if total == 0:
        raise ConfigError(f"Die Videodatei ist leer: {video}")
    published = load_published()
    if not PUBLISHED_PATH.exists():
        write_json_atomic(PUBLISHED_PATH, [])
    earlier = find_upload(published, story_ref)
    if earlier and not args.force:
        raise ConfigError(f"{story_ref} wurde schon hochgeladen (Video-ID {earlier['video_id']}, "
                          f"{earlier.get('uploaded_at', '?')}). Doppelte Uploads vermeiden – "
                          "mit --force trotzdem hochladen.")

    yt_auth.get_access_token(require=[yt_auth.SCOPE_UPLOAD])
    mime = guess_mime(video)
    log(f"Lade hoch: {video} ({fmt_mb(total)} MB) – „{meta['snippet']['title']}“ ({privacy}) …")
    session_url = start_session(meta, total, mime)
    result = upload_chunks(session_url, video, total, mime)

    video_id = result["id"]
    status = result.get("status") if isinstance(result.get("status"), dict) else {}
    print("Fertig! Video hochgeladen.")
    print(f"Video-ID: {video_id}")
    print(f"Link: https://youtube.com/shorts/{video_id}")
    actual = warn_about_result(status, privacy, publish_at)
    planned = f" – wird öffentlich am {status['publishAt']} (UTC)" if status.get("publishAt") else ""
    print(f"Sichtbarkeit: {actual} ({PRIVACY_DE.get(actual, actual)}){planned}")

    entry = {
        "story": story_ref,
        "video_id": video_id,
        "title": meta["snippet"]["title"],
        "uploaded_at": datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        "privacy": actual,
    }
    try:
        append_published(entry)
    except (OSError, YtError) as exc:
        log(f"WARNUNG: {rel(PUBLISHED_PATH)} konnte nicht geschrieben werden ({exc}). "
            f"Bitte diesen Eintrag von Hand ergänzen:\n{json.dumps(entry, ensure_ascii=False)}")
        return yt_auth.EXIT_ERROR
    print(f"Eingetragen in {rel(PUBLISHED_PATH)}")
    return 0


def main(argv=None) -> int:
    yt_auth.german_argparse()
    args = parse_args(argv)
    try:
        return run(args)
    except YtError as err:
        return yt_auth.fail(err)
    except KeyboardInterrupt:
        log("Abgebrochen.")
        return 130


if __name__ == "__main__":
    sys.exit(main())
