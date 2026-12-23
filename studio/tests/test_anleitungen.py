#!/usr/bin/env python3
"""Passen die Anleitungen noch zu den Programmen? (python3 studio/tests/test_anleitungen.py)

Der tägliche Lauf arbeitet studio/DAILY.md ab, ohne dass jemand zuschaut. Darum prüft dieser Test für jede
Anleitung: Jedes genannte Programm gibt es, jede genannte Option (--…) kennt das Programm wirklich, jede genannte
Datei im Repository ist da, und die Python-Blöcke im Runbook sind gültiges Python. Braucht kein Netz, wenige Sekunden.
"""
from __future__ import annotations

import ast
import re
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
ANLEITUNGEN = ["studio/DAILY.md", "studio/ENGLISCH.md", "CLAUDE.md", "README.md", "studio/README.md", "studio/SETUP.md",
               "studio/FORMAT.md"]

# Befehl = Programm + Rest der Zeile (Fortsetzung mit \ am Zeilenende gehört dazu)
BEFEHL = re.compile(r"(?:python3|node|bash)\s+(?:-[A-Za-z]\s+)*((?:studio|\.claude)/[\w./-]+\.(?:py|cjs|mjs|sh))([^\n`|]*)")
OPTION = re.compile(r"(?<![\w-])(--[a-z][a-z0-9-]*)")
# Dateien, die erst ein Lauf anlegt, und Platzhalter
PLATZHALTER = re.compile(r"NNN|SLUG|DATUM|\*|…|<|\[|\$|NAME|ORDNER|JJJJ|XXX")
ENTSTEHT = {"studio/reihenfolge.json", "studio/published.json"}


def text(pfad: str) -> str:
    return (ROOT / pfad).read_text(encoding="utf-8")


def befehle(inhalt: str):
    """(Zeile, Programm, [Optionen]) für jeden Befehl der Anleitung."""
    glatt = re.sub(r"\\\n\s*", " ", inhalt)
    for m in BEFEHL.finditer(glatt):
        zeile = glatt.count("\n", 0, m.start()) + 1
        rest = re.split(r"\s(?:&&|;|>|2>&1)", m.group(2))[0]
        yield zeile, m.group(1), OPTION.findall(rest)


def bekannte_optionen(programm: str) -> set[str]:
    """Alle Optionen, die im Quelltext des Programms vorkommen (argparse, case '--x', sys.argv …)."""
    return set(re.findall(r"[\"'](--[a-z][a-z0-9-]*)[\"'=]", text(programm))) | {"--help"}


class Anleitungen(unittest.TestCase):
    def test_programme_und_optionen_gibt_es(self):
        fehler, anzahl = [], 0
        for a in ANLEITUNGEN:
            for zeile, programm, optionen in befehle(text(a)):
                anzahl += 1
                if not (ROOT / programm).is_file():
                    fehler.append(f"{a}:{zeile}: {programm} gibt es nicht")
                    continue
                if programm.endswith(".sh"):
                    continue
                kennt = bekannte_optionen(programm)
                fehler += [f"{a}:{zeile}: {programm} kennt {o} nicht" for o in optionen if o not in kennt]
        self.assertGreater(anzahl, 30, "zu wenige Befehle gefunden – stimmt das Muster noch?")
        self.assertEqual(fehler, [], "\n".join(fehler))

    def test_genannte_dateien_gibt_es(self):
        fehler = []
        for a in ANLEITUNGEN:
            for m in re.finditer(r"`((?:studio|gehirn|\.claude)/[\w./-]+\.(?:md|json|py|cjs|sh|png|zip))`", text(a)):
                pfad = m.group(1)
                if PLATZHALTER.search(pfad) or pfad in ENTSTEHT or (ROOT / pfad).exists():
                    continue
                zeile = text(a).count("\n", 0, m.start()) + 1
                fehler.append(f"{a}:{zeile}: {pfad} gibt es nicht")
        self.assertEqual(fehler, [], "\n".join(fehler))

    def test_python_bloecke_sind_gueltig(self):
        fehler, anzahl = [], 0
        inhalt = text("studio/DAILY.md")
        for m in re.finditer(r"<<'EOF'\n(.*?)\n[ \t]*EOF\b", inhalt, re.S):
            anfang = inhalt.rfind("\n", 0, m.start()) + 1
            if "python3" not in inhalt[anfang:m.start()]:
                continue
            anzahl += 1
            einzug = len(m.group(1)) - len(m.group(1).lstrip(" "))
            block = "\n".join(z[einzug:] if z[:einzug].strip() == "" else z for z in m.group(1).split("\n"))
            try:
                ast.parse(block)
            except SyntaxError as e:
                fehler.append(f"DAILY.md:{inhalt.count(chr(10), 0, m.start()) + 1 + (e.lineno or 0)}: {e.msg}")
        self.assertGreater(anzahl, 4, "zu wenige Python-Blöcke gefunden – stimmt das Muster noch?")
        self.assertEqual(fehler, [], "\n".join(fehler))

    def test_programm_tabelle_ist_vollstaendig(self):
        """Jedes Programm in studio/ steht in der Übersicht (studio/README.md), jeder Test in der Test-Liste."""
        inhalt = text("studio/README.md")
        programme = sorted(p.name for p in (ROOT / "studio").iterdir() if p.suffix in (".py", ".sh"))
        fehlt = [n for n in programme if f"`{n}`" not in inhalt]
        fehlt += [p.name for p in sorted((ROOT / "studio" / "tests").glob("test_*.py")) if p.name not in inhalt]
        self.assertGreater(len(programme), 10)
        self.assertEqual(fehlt, [], "fehlt in studio/README.md: " + ", ".join(fehlt))

    def test_schritte_stehen_in_der_richtigen_reihenfolge(self):
        nummern = [int(n) for n in re.findall(r"(?m)^## Schritt (\d+)\b", text("studio/DAILY.md"))]
        self.assertEqual(nummern, list(range(0, 10)))

    def test_englisch_ist_der_standard(self):
        inhalt = text("studio/DAILY.md")
        self.assertIn("--vorbereiten --sprache en", inhalt)
        self.assertIn("studio/wortzeiten.py", inhalt)
        self.assertIn("Plot-Twist", inhalt)
        self.assertIn("thumbnail-brief.png", inhalt)


if __name__ == "__main__":
    sys.exit(unittest.main())
