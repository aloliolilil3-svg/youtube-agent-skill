#!/usr/bin/env python3
"""Prüft YouTube-Kapitel: Start 0:00, >= 3 Kapitel, >= 10 s Abstand, aufsteigend.

Benutzung: check_chapters.py datei.txt   oder   ... | check_chapters.py
Optional: --dauer 12:34  (Videolänge, prüft auch das letzte Kapitel)
"""
import re
import sys

LINE = re.compile(r"^\s*((?:\d+:)?\d{1,2}:\d{2})\s+(.+)$")


def secs(ts: str) -> int:
    total = 0
    for part in ts.split(":"):
        total = total * 60 + int(part)
    return total


def main() -> int:
    args = sys.argv[1:]
    dauer = None
    if "--dauer" in args:
        i = args.index("--dauer")
        dauer = secs(args[i + 1])
        del args[i:i + 2]
    text = open(args[0], encoding="utf-8").read() if args else sys.stdin.read()
    chapters = [(secs(m.group(1)), m.group(1), m.group(2)) for m in map(LINE.match, text.splitlines()) if m]
    errors = []
    if not chapters:
        errors.append("Keine Zeitstempel gefunden (Format: 0:00 Titel)")
    else:
        if chapters[0][0] != 0:
            errors.append(f"Erstes Kapitel muss bei 0:00 starten (ist {chapters[0][1]})")
        if len(chapters) < 3:
            errors.append(f"Mindestens 3 Kapitel nötig (sind {len(chapters)})")
        for (a, ta, _), (b, tb, _) in zip(chapters, chapters[1:]):
            if b <= a:
                errors.append(f"Nicht aufsteigend: {ta} -> {tb}")
            elif b - a < 10:
                errors.append(f"Kapitel ab {ta} ist kürzer als 10 s")
        if dauer is not None and dauer - chapters[-1][0] < 10:
            errors.append(f"Letztes Kapitel ({chapters[-1][1]}) ist kürzer als 10 s")
    for s, ts, title in chapters:
        print(f"{ts:>8}  {title}")
    if errors:
        print("\nFEHLER:")
        for e in errors:
            print(f"  - {e}")
        return 1
    print(f"\nOK: {len(chapters)} Kapitel, YouTube-konform.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
