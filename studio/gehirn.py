#!/usr/bin/env python3
"""Arbeitsgehirn pflegen und durchsuchen (Ordner gehirn/ im Repository).

Aufruf:
  python3 studio/gehirn.py entscheidung "Text"   neue Zeile in gehirn/entscheidungen.md (mit Datum)
  python3 studio/gehirn.py gelernt "Text"        neue Zeile in gehirn/gelernt.md (mit Datum)
  python3 studio/gehirn.py verlauf "Text"        neue Zeile in gehirn/verlauf.md (mit Datum und Uhrzeit UTC)
  python3 studio/gehirn.py suchen WORT [WORT …]  alle Dateien im Gehirn durchsuchen (ohne Groß/klein)
  python3 studio/gehirn.py zeigen [DATEI]        gehirn/stand.md oder eine andere Gehirn-Datei anzeigen
  python3 studio/gehirn.py varianten [NEU …]     zuletzt benutzte Varianten (aus verlauf.md); mit NEU-Kürzeln
                                                 (z. B. G2 H-B E1) prüfen, ob sie die Abwechslungs-Regeln einhalten

Das Repository ist öffentlich: Texte, die wie ein Schlüssel, Token oder eine E-Mail-Adresse aussehen,
werden abgelehnt (Exit-Code 1). Exit-Codes: 0 = ok, 1 = abgelehnt/Fehler, 2 = falscher Aufruf.
"""
from __future__ import annotations

import argparse
import datetime as dt
import re
import sys
from pathlib import Path

GEHIRN = Path(__file__).resolve().parent.parent / "gehirn"
DATEIEN = {"entscheidung": "entscheidungen.md", "gelernt": "gelernt.md", "verlauf": "verlauf.md"}
GEHEIM = re.compile(
    r"AIza[0-9A-Za-z_-]{30,}"           # Google-API-Schlüssel
    r"|GOCSPX-[0-9A-Za-z_-]{10,}"       # OAuth-Client-Secret
    r"|ya29\.[0-9A-Za-z_-]{20,}"        # Access-Token
    r"|1//0[0-9A-Za-z_-]{20,}"          # Refresh-Token
    r"|ghp_[0-9A-Za-z]{20,}|github_pat_[0-9A-Za-z_]{20,}"  # GitHub-Tokens
    r"|sk-[0-9A-Za-z_-]{20,}"           # andere API-Schlüssel
    r"|[\w.+-]+@[\w-]+\.[\w.-]+"        # E-Mail-Adressen
)


class Parser(argparse.ArgumentParser):
    def error(self, message: str) -> None:
        self.print_usage(sys.stderr)
        print(f"Fehler: {message}", file=sys.stderr)
        sys.exit(2)


def pruefen(text: str) -> str:
    """Bereinigt den Text (eine Zeile) und lehnt Geheimnisse ab."""
    zeile = " ".join(text.split())
    if not zeile:
        raise ValueError("Leerer Text – nichts eingetragen.")
    if GEHEIM.search(zeile):
        raise ValueError("Der Text sieht aus wie ein Schlüssel, Token oder eine E-Mail-Adresse. "
                         "Das Repository ist öffentlich – nichts eingetragen.")
    return zeile


def eintragen(art: str, text: str, ordner: Path = GEHIRN, jetzt: dt.datetime | None = None) -> Path:
    zeile = pruefen(text)
    jetzt = jetzt or dt.datetime.now(dt.timezone.utc)
    stempel = jetzt.strftime("%Y-%m-%d %H:%M UTC") if art == "verlauf" else jetzt.strftime("%Y-%m-%d")
    pfad = ordner / DATEIEN[art]
    if not pfad.is_file():
        raise ValueError(f"{pfad} fehlt – ist das der richtige Repository-Ordner?")
    alt = pfad.read_text(encoding="utf-8")
    neu = alt if alt.endswith("\n") else alt + "\n"
    neu += f"- {stempel}: {zeile}\n"
    teil = pfad.with_suffix(".md.teil")
    teil.write_text(neu, encoding="utf-8")
    teil.replace(pfad)
    return pfad


def suchen(woerter: list[str], ordner: Path = GEHIRN) -> list[str]:
    muster = [w.lower() for w in woerter if w.strip()]
    treffer = []
    for pfad in sorted(ordner.glob("*.md")):
        for nr, zeile in enumerate(pfad.read_text(encoding="utf-8").splitlines(), 1):
            if all(m in zeile.lower() for m in muster):
                treffer.append(f"{pfad.name}:{nr}: {zeile.strip()}")
    return treffer


KERN = ("G", "H", "A", "E", "F")  # Bereiche, in denen abgewechselt werden muss (gehirn/varianten.md)
KUERZEL = re.compile(r"\b(?:G\d+|H-[A-Z]|A\d+|E\d+|F-[A-Za-zÄÖÜäöüß]+|O-[\w-]+|L-\w+|K\d+|V\d+|T\d+|B\d+)\b")


def bereich(kuerzel: str) -> str:
    return kuerzel[0]


def letzte_varianten(ordner: Path = GEHIRN, anzahl: int = 5) -> list[list[str]]:
    """Die Varianten-Kürzel der letzten Videos (neueste zuletzt) aus verlauf.md."""
    pfad = ordner / DATEIEN["verlauf"]
    zeilen = [z for z in pfad.read_text(encoding="utf-8").splitlines() if "Varianten:" in z] if pfad.is_file() else []
    return [KUERZEL.findall(z.split("Varianten:", 1)[1]) for z in zeilen][-anzahl:]


def regeln_pruefen(neu: list[str], frueher: list[list[str]]) -> list[str]:
    """Abwechslungs-Regeln aus gehirn/varianten.md; gibt Verstöße zurück (leer = ok)."""
    probleme = []
    neu_kern = {bereich(k): k for k in neu if bereich(k) in KERN}
    if frueher:
        letztes = {bereich(k): k for k in frueher[-1] if bereich(k) in KERN}
        anders = [b for b in KERN if neu_kern.get(b) != letztes.get(b)]
        if len(anders) < 2:
            probleme.append("Gegenüber dem letzten Video sind weniger als 2 der Bereiche G, H, A, E, F anders.")
    trio = tuple(neu_kern.get(b) for b in "GHE")
    if all(trio):
        for alt in frueher[-5:]:
            alt_kern = {bereich(k): k for k in alt if bereich(k) in KERN}
            if tuple(alt_kern.get(b) for b in "GHE") == trio:
                probleme.append(f"Die Kombination {' '.join(trio)} gab es schon in den letzten 5 Videos.")
                break
    return probleme


def main(argv: list[str] | None = None) -> int:
    ap = Parser(prog="python3 studio/gehirn.py", description="Arbeitsgehirn pflegen und durchsuchen.")
    sub = ap.add_subparsers(dest="befehl", required=True)
    for art in DATEIEN:
        p = sub.add_parser(art, help=f"Zeile in gehirn/{DATEIEN[art]} eintragen")
        p.add_argument("text", nargs="+")
    p = sub.add_parser("suchen", help="im Gehirn suchen")
    p.add_argument("woerter", nargs="+")
    p = sub.add_parser("zeigen", help="stand.md oder eine andere Datei anzeigen")
    p.add_argument("datei", nargs="?", default="stand.md")
    p = sub.add_parser("varianten", help="zuletzt benutzte Varianten zeigen und neue Wahl prüfen")
    p.add_argument("neu", nargs="*")
    a = ap.parse_args(argv)
    try:
        if a.befehl in DATEIEN:
            pfad = eintragen(a.befehl, " ".join(a.text))
            print(f"Eingetragen in {pfad.relative_to(pfad.parent.parent)}.")
        elif a.befehl == "varianten":
            frueher = letzte_varianten()
            print("Zuletzt benutzt (älteste zuerst):" if frueher else "Noch keine Varianten im Verlauf.")
            for nr, liste in enumerate(frueher, 1):
                print(f"  {nr}. {' '.join(liste)}")
            if a.neu:
                probleme = regeln_pruefen(a.neu, frueher)
                if probleme:
                    print("Nicht abwechslungsreich genug:\n  " + "\n  ".join(probleme))
                    return 1
                print("Neue Wahl ist abwechslungsreich genug.")
        elif a.befehl == "suchen":
            treffer = suchen(a.woerter)
            print("\n".join(treffer) if treffer else "Nichts gefunden.")
        else:
            name = a.datei if a.datei.endswith(".md") else a.datei + ".md"
            pfad = GEHIRN / Path(name).name
            if not pfad.is_file():
                raise ValueError(f"gehirn/{pfad.name} gibt es nicht. Vorhanden: "
                                 + ", ".join(p.name for p in sorted(GEHIRN.glob('*.md'))))
            print(pfad.read_text(encoding="utf-8"), end="")
    except ValueError as e:
        print(f"Fehler: {e}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
