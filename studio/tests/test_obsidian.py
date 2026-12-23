#!/usr/bin/env python3
"""Tests für studio/obsidian.py (Arbeitsgehirn als Obsidian-Ordner).

Aufruf: python3 studio/tests/test_obsidian.py
"""
import json
import re
import subprocess
import sys
import tempfile
import unittest
import zipfile
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "studio"))
import gehirn  # noqa: E402
import obsidian  # noqa: E402


class ObsidianTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        cls.ordner = Path(cls.tmp.name) / "Rryum-Gehirn"
        cls.zahlen = obsidian.bauen(REPO, cls.ordner)
        cls.karte = json.loads((cls.ordner / "Gedankenkarte.canvas").read_text(encoding="utf-8"))

    @classmethod
    def tearDownClass(cls):
        cls.tmp.cleanup()

    def test_ordner_ist_vollstaendig(self):
        for name in ("START HIER.md", "Gehirn/stand.md", "Gehirn/varianten.md", "Regeln/Regelbuch.md",
                     "Regeln/Ideen.md", "Figuren/Jack.md", ".obsidian/workspace.json", ".obsidian/graph.json"):
            self.assertTrue((self.ordner / name).is_file(), name)
        self.assertGreaterEqual(self.zahlen["Videos"], 8)
        for p in (self.ordner / ".obsidian").glob("*.json"):
            json.loads(p.read_text(encoding="utf-8"))

    def test_alle_links_haben_ein_ziel(self):
        for p in list(self.ordner.rglob("*.md")) + [self.ordner / "Gedankenkarte.canvas"]:
            text = p.read_text(encoding="utf-8")
            if p.suffix == ".canvas":
                text = "\n".join(k.get("text", "") for k in self.karte["nodes"])
            text = re.sub(r"```.*?```", "", text, flags=re.S)
            for ziel in re.findall(r"\[\[([^\]|\\]+)", text):
                datei = self.ordner / (ziel if ziel.endswith(".canvas") else ziel + ".md")
                self.assertTrue(datei.is_file(), f"{p.name}: Link [[{ziel}]] führt ins Leere")

    def test_karte_ist_gueltig_und_ohne_ueberlappung(self):
        knoten, kanten = self.karte["nodes"], self.karte["edges"]
        ids = [k["id"] for k in knoten + kanten]
        self.assertEqual(len(ids), len(set(ids)), "doppelte Kennung")
        for i in ids:
            self.assertRegex(i, r"^[0-9a-f]{16}$")
        bekannt = {k["id"] for k in knoten}
        for k in kanten:
            self.assertIn(k["fromNode"], bekannt)
            self.assertIn(k["toNode"], bekannt)
        texte = [k for k in knoten if k["type"] == "text"]
        self.assertEqual(len(kanten), len(texte) - 1, "jede Karte außer der Mitte hängt an genau einer Linie")
        for k in knoten:
            if k["type"] == "file":
                self.assertTrue((self.ordner / k["file"]).is_file(), k["file"])
        for i, a in enumerate(knoten):
            for b in knoten[i + 1:]:
                getrennt = (a["x"] + a["width"] <= b["x"] or b["x"] + b["width"] <= a["x"]
                            or a["y"] + a["height"] <= b["y"] or b["y"] + b["height"] <= a["y"])
                self.assertTrue(getrennt, f"überlappen: {a.get('text', a['type'])[:40]!r} und {b.get('text', b['type'])[:40]!r}")

    def test_karte_zeigt_alle_aeste(self):
        texte = "\n".join(k.get("text", "") for k in self.karte["nodes"])
        for ast in ("Ziel", "Inhalte", "Produktion", "Veröffentlichung", "Lernen", "Betrieb", "Besitzer", "Videos",
                    "Serien und Figuren"):
            self.assertIn(f"## {ast}", texte)
        self.assertIn("Jack Can Stop Time", texte)
        self.assertNotIn("`", texte)

    def test_nichts_geheimes(self):
        for p in self.ordner.rglob("*"):
            if p.is_file() and p.suffix != ".png":
                self.assertIsNone(gehirn.GEHEIM.search(p.read_text(encoding="utf-8")), p.name)

    def test_dateinamen(self):
        self.assertEqual(obsidian.dateiname("I Lift Buses (Part 1/2)"), "I Lift Buses (Part 1 of 2)")
        self.assertEqual(obsidian.dateiname("Mein Haustier 🧊 (Teil 2/2)"), "Mein Haustier (Teil 2 von 2)")
        self.assertEqual(obsidian.dateiname("Was? Wo: „hier“ #1"), "Was Wo hier 1")
        for p in self.ordner.rglob("*.md"):
            self.assertNotRegex(p.name, r'[\\:*?"<>|#^\[\]]')

    def test_immer_gleiches_ergebnis_und_paket(self):
        zweiter = Path(self.tmp.name) / "zweiter"
        obsidian.bauen(REPO, zweiter)
        for p in self.ordner.rglob("*"):
            if p.is_file():
                self.assertEqual(p.read_bytes(), (zweiter / p.relative_to(self.ordner)).read_bytes(), p.name)
        paket = Path(self.tmp.name) / "paket.zip"
        obsidian.packen(self.ordner, paket)
        with zipfile.ZipFile(paket) as z:
            self.assertIsNone(z.testzip())
            self.assertIn("Rryum-Gehirn/Gedankenkarte.canvas", z.namelist())
            self.assertIn("Rryum-Gehirn/.obsidian/workspace.json", z.namelist())

    def test_fremder_ordner_bleibt_unberuehrt(self):
        fremd = Path(self.tmp.name) / "fremd"
        fremd.mkdir()
        (fremd / "wichtig.md").write_text("meins", encoding="utf-8")
        with self.assertRaises(ValueError):
            obsidian.bauen(REPO, fremd)
        self.assertEqual((fremd / "wichtig.md").read_text(encoding="utf-8"), "meins")
        r = subprocess.run([sys.executable, "-B", str(REPO / "studio" / "obsidian.py"), "--ziel", str(fremd),
                            "--zip", str(Path(self.tmp.name) / "x.zip")], capture_output=True, text=True)
        self.assertEqual(r.returncode, 1)
        self.assertIn("nicht von diesem Werkzeug", r.stderr)


if __name__ == "__main__":
    unittest.main(verbosity=2)
