#!/usr/bin/env python3
"""Übergabe ohne Google: trägt ein fertiges Video als „übergeben“ in studio/published.json ein und zeigt dem
Besitzer Titel, Beschreibung + Hashtags und die Schritte zum Hochladen in der YouTube-App.

Benutzung (im Hauptordner des Repositorys):
  python3 studio/uebergabe.py --story studio/stories/008-moebel-haustier.json --video work/008.mp4
  python3 studio/uebergabe.py --story … --video … --datum 2026-12-20         Tag der Übergabe (12:00 Uhr)
  python3 studio/uebergabe.py --story … --video … --datum 2026-12-20T18:30   mit Uhrzeit (deutsche Zeit)
  python3 studio/uebergabe.py --story … --nur-text                           nur den Text zeigen, nichts eintragen
  python3 studio/uebergabe.py --story … --video … --zettel work/008-hochladen.md
                                                                             dazu ein Zettel zum Kopieren (Datei)

Eintrag in studio/published.json:
  {"story": "studio/stories/NNN-….json", "title": "…", "uploaded_at": "JJJJ-MM-TTTHH:MM:SSZ" (UTC),
   "video_id": null, "uebergeben": true}
Danach gilt die Geschichte als veröffentlicht: queue.py nimmt sie nicht mehr, upload.py lädt sie nie hoch
(außer mit --force), die 20-Stunden-Regel zählt ab "uploaded_at". stats.py überspringt sie mit einem Hinweis,
bis python3 studio/upload.py --abgleich (nach dem Google-Verbinden) die Video-ID vom Kanal nachträgt.
Titel und Beschreibung sind genau die, die upload.py hochladen würde (FORMAT.md, Abschnitt 10). Eine Geschichte
wird nur einmal eingetragen – ein neues Video derselben Geschichte einfach noch einmal schicken.
„Für Kinder“ entscheidet nur der Besitzer; die Anleitung fragt danach, ohne etwas vorzugeben.
Eigener Ton: Liegt neben dem Video VIDEO.ton.json von make_video.py (--ton/--musik) und gehört sie zu genau diesem
Video (Größe + Prüfsumme), sagt Schritt 2 bei eigener Musik „keinen Sound hinzufügen“; sonst bleibt der Hinweis auf
leise Musik aus der YouTube-Bibliothek.
Zettel (--zettel DATEI): kurze Datei, die mit dem Video verschickt wird – Titel, Beschreibung + Hashtags, Vorschaubild
(studio/marke/thumbnail-brief.png), der Musik-Tipp der Geschichte ("musik_tipp") und bei Teilen ("teil") die
Reihenfolge.

Exit-Codes: 0 = eingetragen (bzw. Text gezeigt), 1 = published.json nicht schreibbar,
            2 = Eingabe falsch (Datei fehlt, schon eingetragen, falsche Nummer …).
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import shutil
import subprocess
import sys
from datetime import date, datetime, time, timezone
from pathlib import Path

import upload
import yt_auth
from yt_auth import ConfigError, YtError

LOCAL_TZ = "Europe/Berlin"
SHORTS_MAX_S = 180  # länger kann ein Short nicht sein


def zone():
    try:
        from zoneinfo import ZoneInfo
        return ZoneInfo(LOCAL_TZ)
    except Exception:  # noqa: BLE001 – ohne Zeitzonendaten: UTC
        return timezone.utc


def parse_datum(value: str | None, now: datetime) -> datetime:
    """--datum: JJJJ-MM-TT (12:00 Uhr deutscher Zeit) oder ISO-Zeitpunkt (ohne Zone = deutsche Zeit) → UTC."""
    if not value:
        return now.astimezone(timezone.utc)
    text = value.strip()
    try:
        if re.fullmatch(r"\d{4}-\d{2}-\d{2}", text):
            when = datetime.combine(date.fromisoformat(text), time(12, 0), tzinfo=zone())
        else:
            when = datetime.fromisoformat(text[:-1] + "+00:00" if text[-1:] in ("Z", "z") else text)
            if when.tzinfo is None:
                when = when.replace(tzinfo=zone())
    except ValueError:
        raise ConfigError(f"--datum: {value!r} ist kein gültiges Datum. Beispiele: 2026-12-20 oder "
                          "2026-12-20T18:30") from None
    return when.astimezone(timezone.utc)


def iso(when: datetime) -> str:
    return when.astimezone(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


def numbers_match(video: Path, story: Path) -> bool:
    a, b = re.match(r"\d{3}(?!\d)", video.name), re.match(r"\d{3}(?!\d)", story.name)
    return not (a and b) or a.group() == b.group()


def video_facts(path: Path) -> tuple[str, list[str]]:
    """Kurzbeschreibung des Videos und Hinweise (Format, Länge). ConfigError, wenn es nicht lesbar ist."""
    size = f"{path.stat().st_size / (1024 * 1024):.1f} MB".replace(".", ",")
    if not shutil.which("ffprobe"):
        return size, []
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                        "stream=width,height:format=duration", "-of", "json", str(path)],
                       capture_output=True, text=True)
    try:
        data = json.loads(r.stdout or "{}")
        stream = (data.get("streams") or [{}])[0]
        width, height = int(stream["width"]), int(stream["height"])
        seconds = float(data["format"]["duration"])
    except (ValueError, KeyError, TypeError, IndexError):
        raise ConfigError(f"{path} ist keine lesbare Videodatei.") from None
    notes = []
    if width >= height:
        notes.append(f"Das Video ist {width}x{height} (quer) – ein Short muss hochkant sein (1080x1920).")
    if seconds > SHORTS_MAX_S:
        notes.append(f"Das Video ist {seconds:.0f} s lang – Shorts dürfen höchstens {SHORTS_MAX_S} s lang sein.")
    return f"{seconds:.1f} s · {width}x{height} · {size}".replace(".", ","), notes


def ton_angaben(video: Path) -> tuple[dict | None, str | None]:
    """VIDEO.ton.json von make_video.py: welcher eigene Ton im Video steckt. Zählt nur, wenn sie zu genau diesem
    Video gehört (Größe und Prüfsumme) – sonst (None, Hinweis)."""
    pfad = video.with_name(video.name + ".ton.json")
    if not pfad.is_file():
        return None, None
    try:
        data = json.loads(pfad.read_text(encoding="utf-8"))
        groesse, soll = int(data["groesse"]), str(data["sha256"])
    except (OSError, ValueError, KeyError, TypeError):
        return None, f"{pfad.name} ist nicht lesbar – der Text geht von einem Video ohne eigene Musik aus."
    passt = groesse == video.stat().st_size
    if passt:
        h = hashlib.sha256()
        with video.open("rb") as f:
            for block in iter(lambda: f.read(1 << 20), b""):
                h.update(block)
        passt = h.hexdigest() == soll
    if not passt:
        return None, (f"{pfad.name} gehört zu einer anderen Fassung des Videos – der Text geht von einem Video ohne "
                      "eigene Musik aus.")
    return data, None


def owner_text(texts: dict, eigene_musik: bool = False) -> str:
    """Der Zettel für den Besitzer: Schritte in der YouTube-App, Titel und Beschreibung zum Kopieren. Mit eigener
    Musik im Video (make_video.py, Variante X2) heißt Schritt 2: keinen Sound hinzufügen."""
    question = "?" in texts["description"].split("\n\n#")[0]
    kids = ("4. „Zielgruppe“: Ist das Video speziell für Kinder gemacht? Wähle ehrlich „Ja, ist speziell für "
            "Kinder“ oder „Nein“ – das entscheidest nur du. Sag Claude einmal, wie du dich entschieden hast, "
            "dann machen es die automatischen Uploads später genauso.")
    if question:
        kids += " Bei „Ja“ sind Kommentare aus – dann die Frage aus der Beschreibung weglassen."
    oeffnen = ("2. Öffne die YouTube-App → unten auf „+“ → „Short“ → unten links das Video aus deiner Galerie wählen → "
               "„Weiter“. ")
    if eigene_musik:
        schritt2 = oeffnen + "Das Video hat schon eigene Musik und Geräusche – keinen Sound hinzufügen → „Weiter“."
    else:
        schritt2 = (oeffnen + "Musik nur aus der YouTube-Bibliothek: oben auf „Sound hinzufügen“, einen passenden "
                    "Titel wählen und unter „Lautstärke“ leise stellen, damit die Stimme gut hörbar bleibt – nie Musik "
                    "von anderswo (Urheberrecht) → „Weiter“.")
    lines = [
        "So kommt das Video auf deinen Kanal (YouTube-App, etwa 2 Minuten):",
        "1. Speichere das Video aus dem Chat auf deinem Handy.",
        schritt2,
        "3. Kopiere den TITEL von unten ins Titelfeld (bei Shorts manchmal „Bildunterschrift“). Gibt es ein Feld "
        "„Beschreibung“, kommt der Block BESCHREIBUNG + HASHTAGS dorthin – sonst nach dem Hochladen in der App "
        "„YouTube Studio“ beim Video unter „Beschreibung“.",
        kids,
        "5. Fragt die App nach „veränderten oder synthetischen Inhalten“ (KI): „Nein“ – das gilt nur für "
        "echt aussehende Videos; dass alles computergemacht ist, steht schon in der Beschreibung.",
        "6. „Sichtbarkeit“: „Öffentlich“, damit alle es sehen – oder erst „Privat“, um es selbst anzuschauen. "
        "Dann „Short hochladen“.",
        "7. Vorschaubild (das Brief-Bild mit der Krone, liegt beim Video dabei): App „YouTube Studio“ öffnen → dein "
        "Short antippen → Stift („Bearbeiten“) → beim Vorschaubild „Ändern“ → das Brief-Bild aus der Galerie wählen → "
        "„Speichern“. Fehlt der Knopf: einmal auf youtube.com/verify mit deiner Handynummer bestätigen und morgen "
        "noch einmal schauen.",
        "(Die Knöpfe können in der App etwas anders heißen.)",
        "",
        "TITEL (kopieren):",
        texts["title"],
        "",
        "BESCHREIBUNG + HASHTAGS (alles zusammen kopieren):",
        texts["description"],
    ]
    return "\n".join(lines)


def zettel_text(story: dict, texts: dict, eigene_musik: bool = False) -> str:
    """Inhalt der Datei für --zettel: das Wichtigste zum Kopieren, ohne die lange Anleitung."""
    lines = [f"# {texts['title']} – zum Hochladen (kopieren)", "", "TITEL:", texts["title"], "",
             "BESCHREIBUNG + HASHTAGS:", texts["description"], "",
             "VORSCHAUBILD: Nach dem Hochladen App „YouTube Studio“ → dein Short → Stift („Bearbeiten“) → beim "
             "Vorschaubild „Ändern“ → das Brief-Bild (thumbnail-brief.png) wählen → „Speichern“. Fehlt der Knopf: "
             "einmal youtube.com/verify mit der Handynummer bestätigen."]
    tipp = " ".join(str(story.get("musik_tipp") or "").split())
    if eigene_musik:
        lines.append("MUSIK: Das Video hat schon eigene Musik – keinen Sound hinzufügen.")
    else:
        lines.append("MUSIK-TIPP: In der YouTube-App „Sound hinzufügen“ → "
                     + (tipp or "etwas Ruhiges aus der YouTube-Bibliothek, leise unter der Stimme."))
    teil = story.get("teil")
    if isinstance(teil, dict) and isinstance(teil.get("nr"), int) and isinstance(teil.get("von"), int):
        if teil["nr"] == 1:
            lines.append(f"REIHENFOLGE: Das ist Teil 1 von {teil['von']} – zuerst hochladen, Teil 2 am nächsten Tag.")
        else:
            lines.append(f"REIHENFOLGE: Das ist Teil {teil['nr']} von {teil['von']} – einen Tag nach "
                         f"Teil {teil['nr'] - 1} hochladen.")
    return "\n".join(lines) + "\n"


def schreibe_zettel(pfad: Path, story: dict, texts: dict, eigene_musik: bool) -> None:
    try:
        pfad.parent.mkdir(parents=True, exist_ok=True)
        pfad.write_text(zettel_text(story, texts, eigene_musik), encoding="utf-8")
    except OSError as exc:
        yt_auth.log(f"Hinweis: Zettel {pfad} lässt sich nicht schreiben ({exc}) – der Text steht unten.")
        return
    print(f"Zettel zum Kopieren: {pfad}")


def run(args) -> int:
    cfg = upload.load_config()
    story = upload.load_story(args.story)
    texts = upload.story_texts(story, cfg)
    story_ref = upload.rel(args.story)
    if args.nur_text:
        for note in texts["notes"]:
            yt_auth.log(f"Hinweis: {note}")
        ton = None
        if args.video is not None and args.video.is_file():
            ton, hinweis = ton_angaben(args.video)
            if hinweis:
                yt_auth.log(f"Hinweis: {hinweis}")
        eigene_musik = bool(ton and ton.get("eigene_musik"))
        if args.zettel:
            schreibe_zettel(args.zettel, story, texts, eigene_musik)
        print(owner_text(texts, eigene_musik=eigene_musik))
        return 0

    video = args.video
    if not video.is_file():
        raise ConfigError(f"Videodatei nicht gefunden: {video}")
    if video.stat().st_size == 0:
        raise ConfigError(f"Die Videodatei ist leer: {video}")
    if not numbers_match(video, args.story):
        raise ConfigError(f"Das Video {video.name} gehört zu einer anderen Geschichte als {args.story.name} "
                          "(die Nummern vorne im Namen unterscheiden sich).")
    facts, notes = video_facts(video)
    ton, ton_hinweis = ton_angaben(video)
    published = upload.load_published()
    name = upload._story_name(story_ref)
    earlier = [e for e in published if isinstance(e, dict) and upload._story_name(e.get("story")) == name]
    if earlier:
        raise ConfigError(f"{story_ref} steht schon in {upload.rel(upload.PUBLISHED_PATH)} "
                          f"({upload.describe_entry(earlier[-1])}) – nicht noch einmal eintragen. Ein neues Video "
                          "derselben Geschichte einfach noch einmal schicken; den Text zeigt: "
                          f"python3 studio/uebergabe.py --story {story_ref} --nur-text")
    when = parse_datum(args.datum, datetime.now(timezone.utc))
    entry = {"story": story_ref, "title": texts["title"], "uploaded_at": iso(when), "video_id": None,
             "uebergeben": True}
    published.append(entry)
    try:
        upload.write_json_atomic(upload.PUBLISHED_PATH, published)
    except OSError as exc:
        yt_auth.log(f"FEHLER: {upload.rel(upload.PUBLISHED_PATH)} lässt sich nicht schreiben ({exc}). Bitte diesen "
                    f"Eintrag von Hand ergänzen:\n{json.dumps(entry, ensure_ascii=False)}")
        return yt_auth.EXIT_ERROR
    local = when.astimezone(zone()).strftime("%d.%m.%Y, %H:%M Uhr")
    print(f"Eingetragen in {upload.rel(upload.PUBLISHED_PATH)}: {story_ref} als „übergeben“ am {local} "
          f"(ohne Video-ID). Video: {video} ({facts})")
    for note in texts["notes"]:
        print(f"Hinweis: {note}")
    if ton:
        musik = f"eigene Musik „{ton['musik']}“" if ton.get("eigene_musik") else "keine Musik"
        print(f"Ton: {ton.get('variante', '?')} – {ton.get('geraeusche', 0)} eigene Geräusche, {musik}")
    if ton_hinweis:
        print(f"Hinweis: {ton_hinweis}")
    for note in notes:
        print(f"WARNUNG: {note}")
    eigene_musik = bool(ton and ton.get("eigene_musik"))
    if args.zettel:
        schreibe_zettel(args.zettel, story, texts, eigene_musik)
    print()
    print(owner_text(texts, eigene_musik=eigene_musik))
    return 0


def main(argv=None) -> int:
    yt_auth.german_argparse()
    ap = argparse.ArgumentParser(
        description="Übergibt ein fertiges Video an den Besitzer (ohne Google): Eintrag in studio/published.json "
                    "und Text zum Hochladen in der YouTube-App.",
        epilog="Exit-Codes: 0 = eingetragen, 1 = published.json nicht schreibbar, 2 = Eingabe falsch "
               "(Datei fehlt, schon eingetragen …).")
    ap.add_argument("--story", required=True, type=Path, help="Story-JSON, z. B. studio/stories/008-….json")
    ap.add_argument("--video", type=Path, help="fertiges Video, z. B. work/008.mp4")
    ap.add_argument("--datum", metavar="ZEIT",
                    help="Zeitpunkt der Übergabe: JJJJ-MM-TT (12:00 Uhr) oder JJJJ-MM-TTTHH:MM (deutsche Zeit); "
                         "Standard: jetzt")
    ap.add_argument("--nur-text", action="store_true",
                    help="nur Titel, Beschreibung und Schritte zeigen – nichts eintragen, kein Video nötig "
                         "(mit --video: Schritt 2 passend zum Ton des Videos)")
    ap.add_argument("--zettel", type=Path, metavar="DATEI",
                    help="schreibt dazu einen kurzen Zettel zum Kopieren (Titel, Beschreibung, Vorschaubild, "
                         "Musik-Tipp), der mit dem Video verschickt wird")
    args = ap.parse_args(argv)
    if not args.nur_text and args.video is None:
        ap.error("Diese Angaben fehlen: --video (oder --nur-text)")
    try:
        return run(args)
    except YtError as err:
        return yt_auth.fail(err)


if __name__ == "__main__":
    sys.exit(main())
