#!/usr/bin/env python3
"""Warteschlange der Geschichten: was ist bereit, was wartet auf eine Studio-Aufnahme, was kommt als Nächstes.

Benutzung (im Hauptordner des Repositorys):
  python3 studio/queue.py                 Übersicht für den Tageslauf (studio/DAILY.md)
  python3 studio/queue.py --json          dasselbe als JSON
  python3 studio/queue.py --timings studio/stories/006-lift-stecken.json
                                          geschätzte Zeit jedes Satzes (für Szenen-Pläne)

Quellen:
- studio/stories/NNN-*.json – die Geschichten. "studio": true = für eine Studio-Aufnahme
  reserviert: Sie wird nie mit Gameplay hochgeladen, sondern wartet auf ihre Aufnahme.
- studio/published.json – schon hochgeladene Geschichten.
- aufnahmen/ – Studio-Aufnahmen (python3 studio/fetch_gameplay.py --tag szenen --dest aufnahmen).
  Eine Datei gehört zu Geschichte NNN, wenn ihr Name mit NNN beginnt und danach keine Ziffer
  folgt, z. B. 006.mp4 oder „006 Aufnahme.mp4“ (Endungen .mp4 .mov .mkv .webm).
- studio/config.json – queue_min (so viele nutzbare Geschichten sollen warten).

Status: „bereit“ (wird mit Gameplay hochgeladen), „reserviert – wartet auf Aufnahme“,
„Aufnahme vorhanden“ (wird aus der Studio-Aufnahme geschnitten).
Nächste Geschichte: die kleinste Nummer mit Aufnahme, sonst die kleinste nicht reservierte.
Exit-Codes: 0 = ok, 1 = Fehler (z. B. published.json beschädigt, Geschichte nicht gefunden).
"""
from __future__ import annotations

if __name__ == "queue":  # pragma: no cover
    # Dieser Dateiname verdeckt das Python-Standardmodul „queue“, solange studio/ vorne im
    # Suchpfad steht (z. B. bei python3 studio/upload.py). Wird die Datei so versehentlich als
    # „queue“ importiert, lädt sie stattdessen das echte Standardmodul.
    import importlib.machinery as _machinery
    import importlib.util as _util
    import os as _os
    import sys as _sys

    _here = _os.path.dirname(_os.path.abspath(__file__))
    _spec = _machinery.PathFinder.find_spec(
        "queue", [p for p in _sys.path if _os.path.abspath(p or _os.curdir) != _here])
    if _spec is None or _spec.loader is None:
        raise ImportError("Python-Standardmodul „queue“ nicht gefunden")
    _real = _util.module_from_spec(_spec)
    _sys.modules["queue"] = _real
    _spec.loader.exec_module(_real)

import argparse
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

STUDIO = Path(__file__).resolve().parent
ROOT = STUDIO.parent
STORIES = STUDIO / "stories"
PUBLISHED = STUDIO / "published.json"
CONFIG = STUDIO / "config.json"
RECORDINGS = ROOT / "aufnahmen"
VIDEO_EXT = (".mp4", ".mov", ".mkv", ".webm")
DEFAULT_QUEUE_MIN = 3
WPS = 2.6    # gesprochene Wörter pro Sekunde (Schätzung für die Computerstimme)
TAIL = 0.6   # so lange läuft das Bild nach dem letzten Wort weiter (make_video.py)

STATUS_TEXT = {
    "bereit": "bereit",
    "reserviert": "reserviert – wartet auf Aufnahme",
    "aufnahme": "Aufnahme vorhanden",
    "fehler": "FEHLER",
}
ARGPARSE_DE = {
    "usage: ": "Aufruf: ",
    "options": "Optionen",
    "optional arguments": "Optionen",
    "show this help message and exit": "Diese Hilfe anzeigen und beenden",
    "%(prog)s: error: %(message)s\n": "%(prog)s: Fehler: %(message)s\n",
    "unrecognized arguments: %s": "Unbekannte Argumente: %s",
    "argument %(argument_name)s: %(message)s": "Argument %(argument_name)s: %(message)s",
    "expected at least one argument": "erwartet mindestens einen Wert",
}


class QueueError(Exception):
    """Fehler, bei dem der Tageslauf abbrechen soll."""


def rel(path: Path) -> str:
    """Pfad relativ zum Repository, mit / (so wie in published.json)."""
    resolved = Path(path).resolve()
    try:
        return resolved.relative_to(ROOT).as_posix()
    except ValueError:
        return str(path)


def read_json(path: Path, what: str):
    try:
        return json.loads(path.read_text(encoding="utf-8") or "null")
    except (OSError, ValueError) as e:
        raise QueueError(f"{rel(path)} ist kein gültiges JSON ({e}) – {what}") from None


def load_published(path: Path = PUBLISHED) -> list:
    if not path.exists():
        return []
    data = read_json(path, "bitte reparieren, sonst droht ein doppelter Upload.")
    if data is None:
        return []
    if not isinstance(data, list):
        raise QueueError(f"{rel(path)} muss eine JSON-Liste sein – bitte reparieren.")
    return [p for p in data if isinstance(p, dict)]


def load_queue_min(path: Path, warnings: list[str]) -> int:
    if not path.exists():
        return DEFAULT_QUEUE_MIN
    try:
        value = json.loads(path.read_text(encoding="utf-8")).get("queue_min", DEFAULT_QUEUE_MIN)
        value = int(value)
        if value < 0:
            raise ValueError("negativ")
        return value
    except (OSError, ValueError, TypeError, AttributeError) as e:
        warnings.append(f"queue_min in {rel(path)} nicht lesbar ({e}) – nehme {DEFAULT_QUEUE_MIN}.")
        return DEFAULT_QUEUE_MIN


def parse_time(value) -> datetime | None:
    try:
        t = datetime.fromisoformat(str(value).replace("Z", "+00:00"))
    except ValueError:
        return None
    return t if t.tzinfo else t.replace(tzinfo=timezone.utc)


def story_files(folder: Path = STORIES) -> list[tuple[str, Path]]:
    """Alle Geschichten als (Nummer, Pfad), sortiert."""
    if not folder.is_dir():
        return []
    found = []
    for p in folder.iterdir():
        m = re.fullmatch(r"(\d{3})-.+\.json", p.name)
        if m and p.is_file():
            found.append((m.group(1), p))
    return sorted(found, key=lambda x: (x[0], x[1].name))


def find_recordings(folder: Path) -> dict[str, list[Path]]:
    """Studio-Aufnahmen nach Geschichten-Nummer."""
    out: dict[str, list[Path]] = {}
    if not folder.is_dir():
        return out
    for p in sorted(folder.iterdir(), key=lambda x: x.name):
        m = re.match(r"\d{3}(?!\d)", p.name)
        if m and p.is_file() and not p.name.startswith(".") and p.suffix.lower() in VIDEO_EXT:
            out.setdefault(m.group(), []).append(p)
    return out


def build_state(recordings_dir: Path = RECORDINGS, now: datetime | None = None) -> dict:
    warnings: list[str] = []
    published = load_published()
    done = {str(p.get("story") or "").replace("\\", "/").rsplit("/", 1)[-1] for p in published}
    queue_min = load_queue_min(CONFIG, warnings)
    stories = story_files()
    recordings = find_recordings(recordings_dir)

    numbers = [n for n, _ in stories]
    for n in sorted({n for n in numbers if numbers.count(n) > 1}):
        warnings.append(f"Mehrere Geschichten mit der Nummer {n} – bitte umbenennen.")

    queue = []
    for number, path in stories:
        if path.name in done:
            continue
        entry = {"nummer": number, "story": rel(path), "titel": "", "reserviert": False, "aufnahme": None}
        try:
            story = json.loads(path.read_text(encoding="utf-8"))
            if not isinstance(story, dict):
                raise TypeError("kein JSON-Objekt")
        except (OSError, ValueError, TypeError) as e:
            entry.update(status="fehler", fehler=f"kein gültiges JSON ({e})")
            warnings.append(f"{rel(path)} ist kein gültiges JSON – wird übersprungen.")
            queue.append(entry)
            continue
        entry["titel"] = str(story.get("title") or "")
        flag = story.get("studio", False)
        if not isinstance(flag, bool):
            warnings.append(f"{rel(path)}: \"studio\" muss true oder false sein – gilt als reserviert.")
        entry["reserviert"] = flag is not False
        files = recordings.get(number) or []
        if len(files) > 1:
            warnings.append(f"Mehrere Aufnahmen für {number}: {', '.join(p.name for p in files)} – "
                            f"nehme {files[-1].name}.")
        if files:
            entry["aufnahme"] = rel(files[-1])
            entry["status"] = "aufnahme"
        else:
            entry["status"] = "reserviert" if entry["reserviert"] else "bereit"
        queue.append(entry)

    usable = [e for e in queue if e["status"] in ("bereit", "aufnahme")]
    with_recording = [e for e in queue if e["status"] == "aufnahme"]
    nxt = (with_recording or [e for e in queue if e["status"] == "bereit"] or [None])[0]

    queued = {e["nummer"] for e in queue}
    unused = []
    for number, files in sorted(recordings.items()):
        if number not in queued:
            why = "schon hochgeladen" if number in numbers else "keine Geschichte mit dieser Nummer"
            unused += [{"aufnahme": rel(p), "grund": why} for p in files]

    last = None
    dated = [(parse_time(p.get("uploaded_at")), p) for p in published]
    dated = [(t, p) for t, p in dated if t]
    if len(dated) < len(published):
        warnings.append("Einträge in published.json ohne lesbare Zeit (uploaded_at) werden beim letzten Upload "
                        "nicht berücksichtigt.")
    if dated:
        t, p = max(dated, key=lambda x: x[0])
        hours = ((now or datetime.now(timezone.utc)) - t).total_seconds() / 3600
        last = {"titel": str(p.get("title") or ""), "story": p.get("story"), "uploaded_at": p.get("uploaded_at"),
                "vor_stunden": round(hours, 1)}

    return {
        "queue_min": queue_min,
        "unveroeffentlicht": queue,
        "nutzbar": len(usable),
        "naechste": None if nxt is None else {k: nxt[k] for k in ("nummer", "story", "titel", "aufnahme")},
        "naechste_freie_nummer": f"{int(numbers[-1]) + 1:03d}" if numbers else "001",
        "letzter_upload": last,
        "neue_geschichten_noetig": max(0, queue_min - len(usable)),
        "wartend": [e["nummer"] for e in queue if e["status"] == "reserviert"],
        "aufnahmen_ungenutzt": unused,
        "warnungen": warnings,
    }


def print_state(state: dict) -> None:
    queue = state["unveroeffentlicht"]
    print(f"Unveröffentlicht: {len(queue)} | davon nutzbar: {state['nutzbar']} | queue_min: {state['queue_min']}")
    width = max([len(STATUS_TEXT[e["status"]]) for e in queue] + [0])
    for e in queue:
        line = f"  {e['nummer']}  {STATUS_TEXT[e['status']]:<{width}}  {e['story']}"
        if e.get("aufnahme"):
            line += f"  ← {e['aufnahme']}"
        if e.get("fehler"):
            line += f"  ({e['fehler']})"
        print(line)
    nxt = state["naechste"]
    if nxt:
        print(f"Nächste Geschichte: {nxt['story']}")
        print(f"Aufnahme dafür: {nxt['aufnahme'] or 'keine (Video mit Gameplay)'}")
    else:
        print("Nächste Geschichte: keine (keine nutzbare unveröffentlichte Geschichte)")
    print(f"Nächste freie Nummer: {state['naechste_freie_nummer']}")
    last = state["letzter_upload"]
    if last:
        print(f"Letzter Upload vor {last['vor_stunden']:.1f} h: {last['titel']}")
    else:
        print("Noch kein Upload.")
    print(f"Neue Geschichten nötig: {state['neue_geschichten_noetig']}")
    print(f"Reserviert, warten auf Aufnahme: {', '.join(state['wartend']) or 'keine'}")
    for item in state["aufnahmen_ungenutzt"]:
        print(f"Hinweis: Aufnahme {item['aufnahme']} wird nicht benutzt ({item['grund']}).")
    for w in state["warnungen"]:
        print(f"WARNUNG: {w}")


# ---------------------------------------------------------------- Satz-Zeiten
def sentence_timings(story: dict) -> dict:
    """Geschätzte Zeiten der Sätze (Sekunden nach Szenen-Beginn = nach der Startklappe)."""
    text = str(story.get("text") or "").strip()
    sentences = [s for s in re.split(r"(?<=[.!?:])\s+", text) if s]
    words = len(text.split())
    total = words / WPS
    weights = [len(s) + 6 + 2 * s.count(",") for s in sentences]
    scale = total / sum(weights) if weights else 0.0
    out, t = [], 0.15
    for i, (s, w) in enumerate(zip(sentences, weights), 1):
        d = w * scale
        out.append({"nr": f"S{i:02d}", "von": t, "bis": t + d, "text": s})
        t += d
    return {"woerter": words, "sprechzeit": total, "szene": total + TAIL, "saetze": out}


def timings_text(path: Path, story: dict) -> str:
    tm = sentence_timings(story)
    lines = [(f"=== {rel(path)} | {tm['woerter']} Wörter | Sprechzeit ca. {tm['sprechzeit']:.1f} s | "
              f"Szene (nach der Klappe) ca. {tm['szene']:.1f} s"),
             f"Titel: {story.get('title', '')} | Hook (oben, 0–3 s): {story.get('hook', '')}"]
    lines += [f"  {s['nr']} {s['von']:5.1f}–{s['bis']:5.1f} s | {s['text']}" for s in tm["saetze"]]
    return "\n".join(lines) + "\n\n"


def resolve_stories(refs: list[str]) -> list[Path]:
    """Geschichten aus Pfaden oder Nummern („6“, „006“); „alle“ = alle Geschichten."""
    out = []
    for ref in refs:
        if ref.strip().lower() == "alle":
            out += [p for _, p in story_files()]
        elif re.fullmatch(r"\d{1,3}", ref.strip()):
            number = f"{int(ref):03d}"
            hits = [p for n, p in story_files() if n == number]
            if not hits:
                raise QueueError(f"Keine Geschichte mit der Nummer {number} in {rel(STORIES)}.")
            out += hits
        else:
            path = Path(ref)
            if not path.is_file():
                raise QueueError(f"Geschichte {ref} nicht gefunden.")
            out.append(path)
    return out


def print_timings(refs: list[str], as_json: bool) -> None:
    items = []
    for path in resolve_stories(refs):
        story = read_json(path, "bitte korrigieren.")
        if not isinstance(story, dict) or not str(story.get("text") or "").strip():
            raise QueueError(f"{rel(path)} hat keinen Sprechtext im Feld „text“.")
        if as_json:
            tm = sentence_timings(story)
            tm.update(story=rel(path), sprechzeit=round(tm["sprechzeit"], 2), szene=round(tm["szene"], 2),
                      saetze=[{**s, "von": round(s["von"], 2), "bis": round(s["bis"], 2)} for s in tm["saetze"]])
            items.append(tm)
        else:
            sys.stdout.write(timings_text(path, story))
    if as_json:
        print(json.dumps(items, ensure_ascii=False, indent=2))


def german_argparse() -> None:
    original = argparse._

    def translate(text):
        return ARGPARSE_DE.get(text) or original(text)

    argparse._ = translate


def main(argv: list[str] | None = None) -> int:
    german_argparse()
    ap = argparse.ArgumentParser(
        prog="queue.py",
        description="Zeigt die Warteschlange der Geschichten: Status (bereit / reserviert – wartet auf "
                    "Aufnahme / Aufnahme vorhanden), die nächste Geschichte, die nächste freie Nummer, "
                    "den letzten Upload und wie viele neue Geschichten nötig sind.",
        epilog="Exit-Codes: 0 = ok, 1 = Fehler (z. B. published.json beschädigt).")
    ap.add_argument("--json", action="store_true", help="Ausgabe als JSON (für Skripte)")
    ap.add_argument("--timings", nargs="+", metavar="STORY",
                    help="geschätzte Satz-Zeiten (Sekunden nach der Startklappe) für eine oder mehrere "
                         "Geschichten: Pfad oder Nummer, „alle“ = alle Geschichten")
    ap.add_argument("--aufnahmen", type=Path, default=RECORDINGS,
                    help="Ordner mit den Studio-Aufnahmen (Standard: aufnahmen/ im Repository)")
    a = ap.parse_args(argv)
    try:
        if a.timings:
            print_timings(a.timings, a.json)
            return 0
        state = build_state(a.aufnahmen)
    except QueueError as e:
        print(f"Fehler: {e}", file=sys.stderr)
        return 1
    if a.json:
        print(json.dumps(state, ensure_ascii=False, indent=2))
    else:
        print_state(state)
    return 0


if __name__ == "__main__":
    sys.exit(main())
