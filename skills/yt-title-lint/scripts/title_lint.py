#!/usr/bin/env python3
"""Schneller Titel-Check: Länge, Großbuchstaben, Emojis, Satzzeichen."""
import re
import sys


def check(title: str) -> list[str]:
    notes = []
    n = len(title)
    notes.append(f"Länge: {n} Zeichen " + ("OK" if n <= 60 else "ZU LANG (>60, wird abgeschnitten)"))
    caps = [w for w in re.findall(r"\b[^\W\d_]{2,}\b", title) if w.isupper()]
    if len(caps) > 1:
        notes.append(f"Zu viele GROSS-Wörter: {', '.join(caps)}")
    emojis = re.findall(r"[\U0001F300-\U0001FAFF\u2600-\u27BF]", title)
    if len(emojis) > 1:
        notes.append(f"Zu viele Emojis: {len(emojis)}")
    if re.search(r"[!?]{2,}", title):
        notes.append("Mehrfache !/? vermeiden")
    if "#" in title:
        notes.append("Keine Hashtags im Titel")
    if not re.search(r"\d", title):
        notes.append("Tipp: Eine konkrete Zahl macht Titel oft stärker")
    return notes


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit('Benutzung: title_lint.py "Titel" ["Titel 2" ...]')
    for t in sys.argv[1:]:
        print(f"\n{t}")
        for line in check(t):
            print(f"  - {line}")
