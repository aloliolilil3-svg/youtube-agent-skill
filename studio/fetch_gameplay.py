#!/usr/bin/env python3
"""Lädt die Videos eines GitHub-Releases herunter: Gameplay („gameplay“) oder Studio-Aufnahmen („szenen“).

Benutzung:
  python3 studio/fetch_gameplay.py [--dest gameplay] [--repo aloliolilil3-svg/youtube-agent-skill]
  python3 studio/fetch_gameplay.py --tag szenen --dest aufnahmen

- Fragt das Release mit dem Tag --tag (Standard „gameplay“) über die GitHub-API ab. Das
  Repository ist öffentlich, eine Anmeldung ist nicht nötig. Ist GITHUB_TOKEN
  gesetzt, wird er für die API-Abfrage benutzt (höheres Abfrage-Limit).
- Lädt jede Videodatei (.mp4 .mov .mkv .webm) des Releases nach --dest (Standard:
  gameplay/ für „gameplay“, aufnahmen/ für „szenen“).
  Dateien, die dort schon mit derselben Größe liegen, werden übersprungen.
- Abgebrochene Downloads werden beim nächsten Start fortgesetzt.
- Release „szenen“: Studio-Aufnahmen NNN.mp4 (NNN = Nummer der Geschichte). Fehlt es, ist das
  normal (noch keine Aufnahme) – ruhige Meldung, Exit-Code 2.

Exit-Codes: 0 = alles da, 1 = Fehler (Netzwerk, GitHub, Speicherplatz),
2 = Release fehlt, 3 = Release enthält keine Videodatei.
"""
from __future__ import annotations

import argparse
import glob
import hashlib
import http.client
import json
import os
import re
import shutil
import sys
import time
import urllib.error
import urllib.request
from email.message import Message
from pathlib import Path

API = "https://api.github.com"
TAG = "gameplay"            # Standard-Release: eigenes Gameplay
SCENE_TAG = "szenen"        # Release mit den Studio-Aufnahmen
DEFAULT_DEST = {TAG: "gameplay", SCENE_TAG: "aufnahmen"}
DEFAULT_REPO = "aloliolilil3-svg/youtube-agent-skill"
VIDEO_EXT = (".mp4", ".mov", ".mkv", ".webm")
CHUNK = 1 << 20  # 1 MiB pro Lesevorgang
TRIES = 4  # Versuche pro Datei
UA = "studio-fetch-gameplay/1.0"

EXIT_ERROR, EXIT_NO_RELEASE, EXIT_NO_VIDEOS = 1, 2, 3


class Fatal(Exception):
    """Fehler, bei dem ein neuer Versuch nichts bringt."""


class Retry(Exception):
    """Vorübergehender Fehler – ein neuer Versuch lohnt sich."""


class Parser(argparse.ArgumentParser):
    def error(self, message: str) -> None:  # Exit-Code 2 ist für „Release fehlt“ reserviert
        self.print_usage(sys.stderr)
        print(f"Fehler: {message}", file=sys.stderr)
        sys.exit(EXIT_ERROR)


def mb(n: float) -> str:
    return f"{n / 1048576:.1f} MB"


def api_get(path: str) -> tuple[int, object, Message]:
    """GET auf die GitHub-API. Gibt (HTTP-Status, JSON oder None, Header) zurück."""
    token = os.environ.get("GITHUB_TOKEN", "").strip()
    for use_token in ((True, False) if token else (False,)):
        req = urllib.request.Request(API + path, headers={
            "Accept": "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
            "User-Agent": UA,
        })
        if use_token:
            # nur an die API, bei Weiterleitungen wird er nicht mitgeschickt
            req.add_unredirected_header("Authorization", f"Bearer {token}")
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.status, json.load(r), r.headers
        except urllib.error.HTTPError as e:
            if e.code == 401 and use_token:
                print("Hinweis: GitHub lehnt GITHUB_TOKEN ab – frage ohne Anmeldung.", file=sys.stderr)
                continue
            try:
                data = json.loads(e.read() or b"null")
            except ValueError:
                data = None
            return e.code, data, e.headers
        except ValueError:
            raise Fatal("Die GitHub-API hat keine gültige Antwort (JSON) geschickt.") from None
        except (urllib.error.URLError, OSError, http.client.HTTPException) as e:
            raise Fatal(f"Keine Verbindung zur GitHub-API ({getattr(e, 'reason', e)}).") from None
    raise Fatal("GitHub-API nicht erreichbar.")


def rate_limited(status: int, headers: Message) -> str | None:
    if status == 429 or (status == 403 and headers.get("X-RateLimit-Remaining") == "0"):
        reset = headers.get("X-RateLimit-Reset", "")
        when = (time.strftime("ab %H:%M Uhr (UTC)", time.gmtime(int(reset)))
                if reset.isdigit() else "in einer Stunde")
        return ("Das Abfrage-Limit der GitHub-API ist erreicht (ohne Anmeldung 60 Abfragen pro "
                f"Stunde). Versuche es {when} wieder oder setze die Umgebungsvariable GITHUB_TOKEN.")
    return None


def rerun(tag: str) -> str:
    return "python3 studio/fetch_gameplay.py" + ("" if tag == TAG else f" --tag {tag}")


def release_missing(repo: str, tag: str = TAG) -> str:
    if tag == SCENE_TAG:
        return f"""Noch keine Szenen-Aufnahmen: Das Release „{tag}“ gibt es in {repo} noch nicht.
Das ist in Ordnung – Geschichten ohne Aufnahme bekommen wie bisher Gameplay.
Eine Aufnahme kommt dazu, sobald du sie als NNN.mp4 (NNN = Nummer der Geschichte) im
Release „{tag}“ veröffentlichst: https://github.com/{repo}/releases/new?tag={tag}&title={tag}
(Anleitung: studio/szenen/ANLEITUNG.md)"""
    return f"""Das Release „{tag}“ gibt es im Repository {repo} noch nicht.

So legst du es einmalig an (im Browser):
  1. Öffne https://github.com/{repo}/releases/new?tag={tag}&title={tag}
  2. Als Tag „{tag}“ eintragen bzw. „Create new tag: {tag} on publish“ wählen.
  3. Deine eigenen Gameplay-Aufnahmen (.mp4, .mov, .mkv oder .webm, je bis 2 GB)
     in das Feld „Attach binaries by dropping them here or selecting them“ ziehen
     und warten, bis alle Uploads fertig sind.
  4. Auf „Publish release“ klicken („Save draft“ reicht nicht – Entwürfe sind
     für dieses Skript unsichtbar).
Danach dieses Skript erneut starten:
  {rerun(tag)}"""


def no_videos(repo: str, tag: str = TAG) -> str:
    if tag == SCENE_TAG:
        return f"""Noch keine Szenen-Aufnahmen: Das Release „{tag}“ in {repo} enthält noch keine
Videodatei ({' '.join(VIDEO_EXT)}). Das ist in Ordnung – Geschichten ohne Aufnahme bekommen
wie bisher Gameplay. Aufnahmen hinzufügen: https://github.com/{repo}/releases/edit/{tag}
→ Video (Name z. B. 006.mp4) hineinziehen → „Update release“."""
    return f"""Das Release „{tag}“ in {repo} enthält noch keine Videodatei ({' '.join(VIDEO_EXT)}).

So fügst du Videos hinzu:
  1. Öffne https://github.com/{repo}/releases/edit/{tag}
  2. Gameplay-Videos in das Feld „Attach binaries …“ ziehen, Uploads abwarten.
  3. Auf „Update release“ klicken.
Danach dieses Skript erneut starten:
  {rerun(tag)}"""


class Progress:
    """Fortschrittsanzeige: im Terminal eine Zeile, in Logs alle 10 %."""

    def __init__(self, total: int, done: int) -> None:
        self.total, self.done, self.start = total, done, done
        self.tty = sys.stdout.isatty()
        self.t0 = self.shown = time.monotonic()
        self.step = -1

    def add(self, n: int) -> None:
        self.done += n
        pct = min(100, self.done * 100 // self.total) if self.total else 100
        if self.tty:
            now = time.monotonic()
            if now - self.shown >= 0.25 or self.done >= self.total:
                self.shown = now
                rate = (self.done - self.start) / max(now - self.t0, 1e-3)
                sys.stdout.write(f"\r    {pct:3d} %  {mb(self.done)} von {mb(self.total)}  ({mb(rate)}/s)   ")
                sys.stdout.flush()
        elif pct // 10 > self.step:
            self.step = pct // 10
            print(f"    {pct:3d} %  {mb(self.done)} von {mb(self.total)}", flush=True)

    def end(self) -> None:
        if self.tty:
            sys.stdout.write("\n")
            sys.stdout.flush()


def fetch(url: str, part: Path, size: int) -> None:
    """Lädt url nach part; ein vorhandener Teil wird per Range fortgesetzt."""
    have = part.stat().st_size if part.exists() else 0
    if have > size:
        part.unlink()
        have = 0
    if have and have == size:
        return
    req = urllib.request.Request(url, headers={"User-Agent": UA})  # ohne Token: öffentlich
    if have:
        req.add_header("Range", f"bytes={have}-")
    try:
        resp = urllib.request.urlopen(req, timeout=60)
    except urllib.error.HTTPError as e:
        if e.code == 416:
            part.unlink(missing_ok=True)
            raise Retry("Teil-Download passt nicht mehr, beginne von vorn") from None
        if e.code in (408, 429) or e.code >= 500:
            raise Retry(f"HTTP {e.code}") from None
        raise Fatal(f"GitHub antwortet beim Download mit HTTP {e.code}.") from None
    except (urllib.error.URLError, OSError, http.client.HTTPException) as e:
        raise Retry(str(getattr(e, "reason", e)) or type(e).__name__) from None
    with resp:
        if have and resp.status != 206:
            have = 0  # Server kann nicht fortsetzen: von vorn
        progress = Progress(size, have)
        try:
            with open(part, "ab" if have else "wb") as f:
                while True:
                    try:
                        buf = resp.read(CHUNK)
                    except (OSError, http.client.HTTPException) as e:
                        raise Retry(str(e) or type(e).__name__) from None
                    if not buf:
                        break
                    f.write(buf)
                    progress.add(len(buf))
        finally:
            progress.end()


def check_digest(path: Path, digest: str | None) -> None:
    """Vergleicht die SHA-256-Prüfsumme, falls GitHub eine liefert."""
    if not digest or not digest.startswith("sha256:"):
        return
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for buf in iter(lambda: f.read(CHUNK), b""):
            h.update(buf)
    if h.hexdigest() != digest.split(":", 1)[1].lower():
        path.unlink()
        raise Retry("Prüfsumme (SHA-256) stimmt nicht, lade neu")


def download(asset: dict, target: Path, size: int) -> None:
    part = target.with_name(f".{target.name}.{asset.get('id', 0)}.part")
    for old in target.parent.glob(f".{glob.escape(target.name)}.*.part"):
        if old != part:  # Rest einer älteren Version derselben Datei
            old.unlink()
    print(f"  lade {target.name} ({mb(size)}) …", flush=True)
    for attempt in range(1, TRIES + 1):
        try:
            fetch(asset["browser_download_url"], part, size)
            got = part.stat().st_size
            if got != size:
                raise Retry(f"nur {mb(got)} von {mb(size)} angekommen")
            check_digest(part, asset.get("digest"))
            os.replace(part, target)
            return
        except Retry as e:
            if attempt == TRIES:
                raise Fatal(f"Download von {target.name} nach {TRIES} Versuchen abgebrochen ({e}). "
                            "Starte das Skript später erneut – es macht dort weiter.") from None
            wait = 5 * attempt
            print(f"  Unterbrochen ({e}) – Versuch {attempt + 1} von {TRIES} in {wait} s …",
                  file=sys.stderr, flush=True)
            time.sleep(wait)


def safe_name(name: str) -> str | None:
    clean = Path(name.replace("\\", "/")).name
    return clean if clean == name and clean not in ("", ".", "..") and not clean.startswith(".") else None


def main() -> int:
    ap = Parser(
        description="Lädt die Videos eines GitHub-Releases herunter: eigenes Gameplay (Release "
                    "„gameplay“) oder Studio-Aufnahmen (Release „szenen“).",
        epilog="Exit-Codes: 0 = alles da, 1 = Fehler, 2 = Release fehlt (bei „szenen“ normal: noch keine "
               "Aufnahme), 3 = Release enthält keine Videodatei. GITHUB_TOKEN ist optional.")
    ap.add_argument("--tag", default=TAG,
                    help=f"Tag des Releases (Standard: {TAG}; Studio-Aufnahmen: {SCENE_TAG})")
    ap.add_argument("--dest", type=Path,
                    help="Zielordner für die Videos (Standard: gameplay, bei --tag szenen: aufnahmen)")
    ap.add_argument("--repo", default=DEFAULT_REPO,
                    help=f"GitHub-Repository als besitzer/name (Standard: {DEFAULT_REPO})")
    a = ap.parse_args()
    repo = a.repo.strip().strip("/")
    if not re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+", repo):
        ap.error(f"--repo muss die Form besitzer/name haben, z. B. {DEFAULT_REPO}")
    tag = a.tag.strip()
    if not re.fullmatch(r"[A-Za-z0-9_.-]+", tag):
        ap.error("--tag darf nur Buchstaben, Ziffern, Punkt, Binde- und Unterstrich enthalten, z. B. szenen")
    calm = tag == SCENE_TAG  # fehlende Szenen-Aufnahmen sind normal, kein Fehler
    out = sys.stdout if calm else sys.stderr

    status, rel, headers = api_get(f"/repos/{repo}/releases/tags/{tag}")
    if msg := rate_limited(status, headers):
        raise Fatal(msg)
    if status == 404:
        if api_get(f"/repos/{repo}")[0] == 404:
            raise Fatal(f"Das Repository {repo} gibt es auf GitHub nicht (Tippfehler oder privat?). "
                        "Prüfe --repo.")
        print(release_missing(repo, tag), file=out)
        return EXIT_NO_RELEASE
    if status != 200 or not isinstance(rel, dict):
        detail = rel.get("message", "") if isinstance(rel, dict) else ""
        raise Fatal(f"Die GitHub-API antwortet mit HTTP {status}{': ' + detail if detail else ''}.")

    assets, other = [], []
    for asset in rel.get("assets") or []:
        name = str(asset.get("name", ""))
        if not name.lower().endswith(VIDEO_EXT):
            other.append(name)
        elif asset.get("state", "uploaded") != "uploaded":
            print(f"  {name}: wird noch hochgeladen – übersprungen, später erneut starten.", file=sys.stderr)
        elif safe_name(name) is None:
            print(f"  {name!r}: ungültiger Dateiname – übersprungen.", file=sys.stderr)
        else:
            assets.append(asset)
    if other:
        print(f"Keine Videodatei, übersprungen: {', '.join(other)}")
    if not assets:
        print(no_videos(repo, tag), file=out)
        return EXIT_NO_VIDEOS

    dest: Path = a.dest or Path(DEFAULT_DEST.get(tag, tag))
    dest.mkdir(parents=True, exist_ok=True)
    print(f"Release „{tag}“ in {repo}: {len(assets)} Video(s) → {dest.resolve()}")
    todo = []
    for asset in assets:
        target, size = dest / asset["name"], int(asset.get("size") or 0)
        if target.is_file() and target.stat().st_size == size:
            print(f"  vorhanden: {target.name} ({mb(size)}) – übersprungen")
        else:
            if target.exists():
                print(f"  {target.name}: Größe weicht ab ({mb(target.stat().st_size)} statt "
                      f"{mb(size)}) – lade neu")
            todo.append((asset, target, size))

    need = sum(size for _, _, size in todo)
    free = shutil.disk_usage(dest).free
    if need > free:
        raise Fatal(f"Zu wenig Speicherplatz: {mb(need)} nötig, aber nur {mb(free)} frei in {dest.resolve()}.")
    for asset, target, size in todo:
        download(asset, target, size)
    print(f"Fertig: {len(todo)} neu geladen, {len(assets) - len(todo)} schon vorhanden. "
          f"Ordner: {dest.resolve()}")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Fatal as e:
        print(f"Fehler: {e}", file=sys.stderr)
        sys.exit(EXIT_ERROR)
    except OSError as e:
        print(f"Fehler: {e}", file=sys.stderr)
        sys.exit(EXIT_ERROR)
    except KeyboardInterrupt:
        print("\nAbgebrochen. Beim nächsten Start geht der Download dort weiter.", file=sys.stderr)
        sys.exit(130)
