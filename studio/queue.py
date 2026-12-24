#!/usr/bin/env python3
"""Warteschlange der Geschichten: was ist bereit, was wartet auf eine Studio-Aufnahme, was kommt als Nächstes.

Benutzung (im Hauptordner des Repositorys):
  python3 studio/queue.py                 Übersicht für den Tageslauf (studio/DAILY.md)
  python3 studio/queue.py --json          dasselbe als JSON
  python3 studio/queue.py --timings studio/stories/006-lift-stecken.json
                                          geschätzte Zeit jedes Satzes (für Drehbücher und Szenen-Pläne)

Quellen:
- studio/stories/en/NNN-*.json – die englischen Geschichten (Standard seit 23.12.2026, ENGLISCH.md). Gibt es
  eine deutsche Geschichte mit gleichem Namen, zählt nur die englische.
- studio/stories/NNN-*.json – ältere deutsche Geschichten. "studio": true = für eine Studio-Aufnahme
  reserviert: Sie wird nie ohne ihre Aufnahme gemacht, sondern wartet darauf. "alt": true = alte
  Geschichte aus der Gameplay-Zeit: kommt ganz zuletzt und zählt nicht für queue_min. "pause": true =
  vom Besitzer angehalten (z. B. Anime mit Credits): wird nie automatisch gemacht.
- studio/reihenfolge.json – Liste der Geschichten, die der Besitzer zuerst will, z. B.
  ["008-moebel-haustier", "009-schwerkraft-dienstag"] (Dateiname ohne .json oder Nummer).
- studio/published.json – schon veröffentlichte Geschichten, auch die dem Besitzer übergebenen
  ("uebergeben": true, noch ohne Video-ID – studio/uebergabe.py).
- studio/drehbuecher/NNN-*.json bzw. en/NNN-*.json – Drehbücher für die Animation (Spalte „Drehbuch“).
- aufnahmen/ – Studio-Aufnahmen (python3 studio/fetch_gameplay.py --tag szenen --dest aufnahmen).
  Eine Datei gehört zu Geschichte NNN, wenn ihr Name mit NNN beginnt und danach keine Ziffer
  folgt, z. B. 006.mp4 oder „006 Aufnahme.mp4“ (Endungen .mp4 .mov .mkv .webm).
- studio/config.json – queue_min (so viele neue, nutzbare Geschichten sollen warten), satzpause
  (für --timings) und modus ("animation" oder "gameplay").

Status: „bereit“, „reserviert – wartet auf Aufnahme“, „Aufnahme vorhanden“.
Reihenfolge: (1) wie in studio/reihenfolge.json, (2) übrige Geschichten ohne "alt", (3) "alt"-Geschichten;
in (2) und (3) zuerst die mit Studio-Aufnahme, dann die übrigen nach Nummer, reservierte ohne Aufnahme
zuletzt. Nächste Geschichte: die erste nutzbare (nicht reserviert ohne Aufnahme). „Neue Geschichten nötig“
zählt nur nutzbare Geschichten ohne "alt". Teile einer Serie teilen sich eine Nummer (013-…-1, 013-…-2).
Nummern: Geschichten zu einer Idee tragen die Nummer der Idee (z. B. 081); „Nächste freie Nummer“ für alles
andere ab 101, damit sie nie mit Ideen-Nummern zusammenstößt.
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
ORDER = STUDIO / "reihenfolge.json"
SCREENPLAYS = STUDIO / "drehbuecher"
ENGLISCH = "en"      # Unterordner für englische Geschichten und Drehbücher
FREIE_AB = 101       # neue Nummern ohne Idee, sobald Ideen-Nummern benutzt werden (Ideen: 1–99)
RECORDINGS = ROOT / "aufnahmen"
VIDEO_EXT = (".mp4", ".mov", ".mkv", ".webm")
DEFAULT_QUEUE_MIN = 3
# Satz-Zeiten (--timings), gemessen mit der kostenlosen Stimme, wie tts.py sie erzeugt (Piper thorsten-medium,
# Tempo 1.1, Sätze einzeln, 19.12.2026, Geschichten 001–009, 158 Sätze): ein Satz dauert 0,07 s + 0,0415 s
# pro Zeichen + 0,13 s pro Komma (Abweichung je Satz ≈ ±0,18 s). Das sind im Mittel 3,8 Wörter pro Sekunde
# reine Sprache und mit 0,4 s Satzpause ≈ 3,2 Wörter pro Sekunde Stimme (FORMAT.md: ≈ 3,1).
SENTENCE_SECONDS, CHAR_SECONDS, COMMA_SECONDS = 0.07, 0.0415, 0.13
# Englisch (Chatterbox, ENGLISCH.md §2.6, gemessen: 162 Wörter in 27 Sätzen = 59,5 s; 83 in 10 = 29 s)
EN_WORDS_PER_SECOND = 3.3
DEFAULT_PAUSE = 0.4  # Satzpause, wenn config.json keine "satzpause" hat (wie tts.py)
LEAD = 0.03          # Stille vor dem ersten Wort (tts.py)
END_PAD = 0.09       # Stille nach dem letzten Wort + MP3-Rand (tts.py)
TAIL = 0.6           # so lange läuft das Bild nach dem letzten Wort weiter (make_video.py)

STATUS_TEXT = {
    "bereit": "bereit",
    "reserviert": "reserviert – wartet auf Aufnahme",
    "aufnahme": "Aufnahme vorhanden",
    "pause": "Pause – Wunsch des Besitzers",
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


def config_value(path: Path, key: str, default):
    """Ein Wert aus config.json (fehlt die Datei oder ist sie kaputt: default)."""
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return default
    return data.get(key, default) if isinstance(data, dict) else default


def load_pause(path: Path = CONFIG) -> float:
    """„satzpause“ aus config.json (wie tts.py): Sekunden zwischen zwei Sätzen."""
    value = config_value(path, "satzpause", DEFAULT_PAUSE)
    if isinstance(value, bool) or not isinstance(value, (int, float)) or not 0 <= value <= 2:
        return DEFAULT_PAUSE
    return float(value)


def load_order(path: Path, warnings: list[str]) -> list[str]:
    """studio/reihenfolge.json: Liste der Geschichten, die zuerst drankommen (fehlt sie: leer)."""
    if not path.exists():
        return []
    try:
        data = json.loads(path.read_text(encoding="utf-8") or "[]")
    except (OSError, ValueError) as e:
        warnings.append(f"{rel(path)} ist kein gültiges JSON ({e}) – Reihenfolge nur nach Nummern.")
        return []
    if not isinstance(data, list) or not all(isinstance(x, (str, int)) and not isinstance(x, bool) for x in data):
        warnings.append(f"{rel(path)} muss eine Liste wie [\"008-moebel-haustier\", …] sein – Reihenfolge nur "
                        "nach Nummern.")
        return []
    return [str(x).strip() for x in data if str(x).strip()]


def order_positions(order: list[str], stories: list[tuple[str, Path]], warnings: list[str]) -> dict[str, int]:
    """Dateiname der Geschichte → Platz in reihenfolge.json (0, 1, …). Einträge: „008-name“, „008-name.json“ oder
    die Nummer („8“, „008“)."""
    by_stem = {p.stem: p.name for _, p in stories}
    by_number: dict[str, list[str]] = {}
    for number, p in stories:
        by_number.setdefault(number, []).append(p.name)
    places: dict[str, int] = {}
    for entry in order:
        stem = entry.replace("\\", "/").rsplit("/", 1)[-1].removesuffix(".json")
        if stem in by_stem:
            name = by_stem[stem]
        elif re.fullmatch(r"\d{1,3}", stem) and len(by_number.get(f"{int(stem):03d}", [])) == 1:
            name = by_number[f"{int(stem):03d}"][0]
        else:
            warnings.append(f"„{entry}“ aus {rel(ORDER)} passt zu keiner Geschichte in {rel(STORIES)}.")
            continue
        places.setdefault(name, len(places))
    return places


def find_screenplay(number: str, story: Path, folder: Path = SCREENPLAYS) -> Path | None:
    """Drehbuch zur Geschichte: englische Geschichten → studio/drehbuecher/en/ (gleicher Name), deutsche →
    studio/drehbuecher/ (gleicher Name bevorzugt, sonst gleiche Nummer – nie ein anderer Teil einer Serie)."""
    if story.parent.name == ENGLISCH:
        same = folder / ENGLISCH / story.name
        return same if same.is_file() else None
    if not folder.is_dir():
        return None
    same = folder / story.name
    if same.is_file():
        return same
    hits = sorted(p for p in folder.glob(f"{number}-*.json")
                  if p.is_file() and not p.name.endswith(".toene.json"))
    return hits[0] if hits and not teil_basis(story.name) else None


def teil_basis(name: str) -> str | None:
    """„013-gemalt-lebendig-2.json“ → „013-gemalt-lebendig“ (Teil einer Serie), sonst None."""
    m = re.fullmatch(r"(\d{3}-.+)-\d{1,2}\.json", name)
    return m.group(1) if m else None


def parse_time(value) -> datetime | None:
    try:
        t = datetime.fromisoformat(str(value).replace("Z", "+00:00"))
    except ValueError:
        return None
    return t if t.tzinfo else t.replace(tzinfo=timezone.utc)


def story_files(folder: Path = STORIES) -> list[tuple[str, Path]]:
    """Alle Geschichten als (Nummer, Pfad), sortiert – englische (studio/stories/en/) verdrängen deutsche mit
    gleichem Dateinamen."""
    found: dict[str, tuple[str, Path]] = {}
    for ordner in (folder, folder / ENGLISCH):
        if not ordner.is_dir():
            continue
        for p in ordner.iterdir():
            m = re.fullmatch(r"(\d{3})-.+\.json", p.name)
            if m and p.is_file():
                found[p.name] = (m.group(1), p)
    return sorted(found.values(), key=lambda x: (x[0], x[1].name))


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


def naechste_freie_nummer(numbers: list[str]) -> str:
    """Höchste Nummer + 1 – aber ab 101, sobald eine Geschichte eine Ideen-Nummer (41–99) trägt."""
    hoch = max((int(n) for n in numbers), default=0)
    return f"{hoch + 1:03d}" if hoch <= 40 or hoch >= FREIE_AB else f"{FREIE_AB:03d}"


def build_state(recordings_dir: Path = RECORDINGS, now: datetime | None = None) -> dict:
    warnings: list[str] = []
    published = load_published()
    done = {str(p.get("story") or "").replace("\\", "/").rsplit("/", 1)[-1] for p in published}
    queue_min = load_queue_min(CONFIG, warnings)
    mode = config_value(CONFIG, "modus", "gameplay")
    stories = story_files()
    recordings = find_recordings(recordings_dir)
    order = load_order(ORDER, warnings)
    wishes = order_positions(order, stories, warnings)

    numbers = [n for n, _ in stories]
    for n in sorted({n for n in numbers if numbers.count(n) > 1}):
        if len({teil_basis(p.name) or p.name for k, p in stories if k == n}) > 1:  # Teile einer Serie sind ok
            warnings.append(f"Mehrere Geschichten mit der Nummer {n} – bitte umbenennen.")

    queue = []
    for number, path in stories:
        if path.name in done:
            continue
        screenplay = find_screenplay(number, path)
        entry = {"nummer": number, "story": rel(path), "titel": "", "reserviert": False, "aufnahme": None,
                 "alt": False, "pause": False, "drehbuch": rel(screenplay) if screenplay else None,
                 "wunsch": wishes[path.name] + 1 if path.name in wishes else None}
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
        old = story.get("alt", False)
        if not isinstance(old, bool):
            warnings.append(f"{rel(path)}: \"alt\" muss true oder false sein – gilt als alt.")
        entry["alt"] = old is not False
        halt = story.get("pause", False)
        if not isinstance(halt, bool):
            warnings.append(f"{rel(path)}: \"pause\" muss true oder false sein – gilt als pausiert.")
        entry["pause"] = halt is not False
        files = recordings.get(number) or []
        if len(files) > 1:
            warnings.append(f"Mehrere Aufnahmen für {number}: {', '.join(p.name for p in files)} – "
                            f"nehme {files[-1].name}.")
        if files:
            entry["aufnahme"] = rel(files[-1])
        if entry["pause"]:
            entry["status"] = "pause"
        elif files:
            entry["status"] = "aufnahme"
        else:
            entry["status"] = "reserviert" if entry["reserviert"] else "bereit"
        queue.append(entry)

    def rank(e):
        if e["status"] == "fehler":
            return (3, 0, e["nummer"], e["story"])
        if e["wunsch"] is not None:
            return (0, e["wunsch"], "", "")
        waiting = {"aufnahme": 0, "bereit": 1}.get(e["status"], 2)  # mit Aufnahme zuerst, wartende zuletzt
        return (2 if e["alt"] else 1, waiting, e["nummer"], e["story"])
    queue.sort(key=rank)
    for i, e in enumerate(queue, 1):
        e["rang"] = i

    usable = [e for e in queue if e["status"] in ("bereit", "aufnahme")]
    fresh = [e for e in usable if not e["alt"]]
    nxt = usable[0] if usable else None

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
                "vor_stunden": round(hours, 1), "video_id": p.get("video_id"),
                "uebergeben": p.get("uebergeben") is True}

    return {
        "queue_min": queue_min,
        "modus": mode if mode in ("animation", "gameplay") else "gameplay",
        "unveroeffentlicht": queue,
        "nutzbar": len(usable),
        "nutzbar_ohne_alt": len(fresh),
        "naechste": None if nxt is None else {k: nxt[k] for k in ("nummer", "story", "titel", "aufnahme", "drehbuch")},
        "naechste_freie_nummer": naechste_freie_nummer(numbers),
        "letzter_upload": last,
        "uebergeben_ohne_video_id": [str(p.get("story") or "") for p in published
                                     if p.get("uebergeben") is True and not p.get("video_id")],
        "neue_geschichten_noetig": max(0, queue_min - len(fresh)),
        "wartend": [e["nummer"] for e in sorted(queue, key=lambda x: x["nummer"]) if e["status"] == "reserviert"],
        "reihenfolge": order,
        "aufnahmen_ungenutzt": unused,
        "warnungen": warnings,
    }


def print_state(state: dict) -> None:
    queue = state["unveroeffentlicht"]
    animation = state.get("modus") == "animation"
    print(f"Unveröffentlicht: {len(queue)} | davon nutzbar: {state['nutzbar']} "
          f"(ohne „alt“: {state['nutzbar_ohne_alt']}) | queue_min: {state['queue_min']}")
    if queue:
        print("Reihenfolge (zuerst studio/reihenfolge.json, dann neue, „alt“ zuletzt):")
    width = max([len(STATUS_TEXT[e["status"]]) for e in queue] + [0])
    for e in queue:
        line = f"  {e['nummer']}  {STATUS_TEXT[e['status']]:<{width}}  {e['story']}"
        if e.get("aufnahme"):
            line += f"  ← {e['aufnahme']}"
        if e.get("fehler"):
            line += f"  ({e['fehler']})"
        line += f"  · Drehbuch: {'ja' if e.get('drehbuch') else 'fehlt'}"
        if e.get("wunsch"):
            line += f" · Wunsch {e['wunsch']}"
        if e.get("alt"):
            line += " · alt"
        print(line)
    nxt = state["naechste"]
    if nxt:
        print(f"Nächste Geschichte: {nxt['story']}")
        without = "keine (Video als Animation)" if animation else "keine (Video mit Gameplay)"
        print(f"Aufnahme dafür: {nxt['aufnahme'] or without}")
        print(f"Drehbuch dafür: {nxt['drehbuch'] or 'fehlt – zuerst schreiben (studio/anim/DREHBUCH.md)'}")
    else:
        print("Nächste Geschichte: keine (keine nutzbare unveröffentlichte Geschichte)")
    print(f"Nächste freie Nummer: {state['naechste_freie_nummer']}")
    last = state["letzter_upload"]
    if last:
        handed = " (dem Besitzer übergeben, noch ohne Video-ID)" if last["uebergeben"] and not last["video_id"] else ""
        print(f"Letzter Upload vor {last['vor_stunden']:.1f} h: {last['titel']}{handed}")
    else:
        print("Noch kein Upload.")
    print(f"Neue Geschichten nötig: {state['neue_geschichten_noetig']}")
    print(f"Reserviert, warten auf Aufnahme: {', '.join(state['wartend']) or 'keine'}")
    for item in state["aufnahmen_ungenutzt"]:
        print(f"Hinweis: Aufnahme {item['aufnahme']} wird nicht benutzt ({item['grund']}).")
    for w in state["warnungen"]:
        print(f"WARNUNG: {w}")


# ---------------------------------------------------------------- Satz-Zeiten
def sentence_timings(story: dict, pause: float | None = None) -> dict:
    """Geschätzte Zeiten der Sätze in Sekunden ab Beginn der Stimme (Szenen: nach der Startklappe) – so, wie
    tts.py sie mit der kostenlosen Stimme erzeugt: erstes Wort nach 0,03 s, je Satz 0,07 s + 0,0415 s pro
    Zeichen + 0,13 s pro Komma, dazwischen die Satzpause aus config.json. Die echten Zeiten: tts.py --zeiten."""
    pause = load_pause() if pause is None else pause
    text = str(story.get("text") or "").strip()
    englisch = str(story.get("sprache") or "").strip().lower().startswith("en")
    sentences = [" ".join(s.split()) for s in re.split(r"(?<=[.!?:])\s+", text) if s]
    words = len(text.split())
    out, t = [], LEAD
    for i, s in enumerate(sentences, 1):
        if englisch:
            d = len(s.split()) / EN_WORDS_PER_SECOND
        else:
            d = SENTENCE_SECONDS + len(s) * CHAR_SECONDS + s.count(",") * COMMA_SECONDS
        out.append({"nr": f"S{i:02d}", "von": t, "bis": t + d, "text": s})
        t += d + pause
    total = (out[-1]["bis"] if out else 0.0) + END_PAD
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
        description="Zeigt die Warteschlange der Geschichten in ihrer Reihenfolge (studio/reihenfolge.json, dann "
                    "neue, „alt“ zuletzt): Status (bereit / reserviert – wartet auf Aufnahme / Aufnahme "
                    "vorhanden), ob es ein Drehbuch gibt, die nächste Geschichte, die nächste freie Nummer, "
                    "den letzten Upload (auch übergebene) und wie viele neue Geschichten nötig sind.",
        epilog="Exit-Codes: 0 = ok, 1 = Fehler (z. B. published.json beschädigt).")
    ap.add_argument("--json", action="store_true", help="Ausgabe als JSON (für Skripte)")
    ap.add_argument("--timings", nargs="+", metavar="STORY",
                    help="geschätzte Satz-Zeiten (Sekunden ab Beginn der Stimme, bei Szenen nach der Startklappe; "
                         "wie die kostenlose Stimme mit der Satzpause aus config.json) für eine oder mehrere "
                         "Geschichten: Pfad oder Nummer, „alle“ = alle Geschichten. Echte Zeiten: tts.py --zeiten")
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
