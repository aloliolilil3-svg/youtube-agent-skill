#!/usr/bin/env python3
"""Tests für studio/serien.py – Aufruf: python3 studio/tests/test_serien.py"""
import contextlib
import copy
import io
import json
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import serien  # noqa: E402

AUSSEHEN = {"alter": "kind", "haare": "stoppeln", "haarfarbe": "#e3c16f", "oberteil": "rot", "extras": []}
FIGUREN = {"max": {"name": "Max", "serie": "s1", "rolle": "stark", "aussehen": AUSSEHEN,
                   "varianten": {"max_lehm": "aus Lehm"}}}
SERIEN = {"s1": {"titel": "Test", "sprache": "en", "regel": "Regel",
                 "folgen": [{"nr": 1, "geschichte": "studio/stories/en/001-test.json", "status": "fertig"}]}}


class SerienTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.repo = Path(self.tmp.name)
        self.ordner = self.repo / "studio" / "serien"
        self.ordner.mkdir(parents=True)
        (self.repo / "studio/stories/en").mkdir(parents=True)
        (self.repo / "studio/stories/en/001-test.json").write_text("{}", encoding="utf-8")
        (self.repo / "studio/drehbuecher/en").mkdir(parents=True)
        self.schreibe(FIGUREN, SERIEN)

    def tearDown(self):
        self.tmp.cleanup()

    def schreibe(self, figuren, reihen):
        (self.ordner / "figuren.json").write_text(json.dumps({"figuren": figuren}), encoding="utf-8")
        (self.ordner / "serien.json").write_text(json.dumps({"serien": reihen}), encoding="utf-8")

    def drehbuch(self, figuren):
        (self.repo / "studio/drehbuecher/en/001-test.json").write_text(json.dumps({"figuren": figuren}), encoding="utf-8")

    def lauf(self, *args):
        aus, err = io.StringIO(), io.StringIO()
        with contextlib.redirect_stdout(aus), contextlib.redirect_stderr(err):
            code = serien.main(["--ordner", str(self.ordner), "--repo", str(self.repo), *args])
        return code, aus.getvalue(), err.getvalue()

    def test_gleich_und_variante(self):
        self.drehbuch({"max": dict(AUSSEHEN, name="Max"), "max_nass": dict(AUSSEHEN, extras=["muetze"]),
                       "max_lehm": {"haarfarbe": "#9a6a45"}, "omar": {"haare": "locken"}})
        code, aus, _ = self.lauf("pruefen", "--strikt")
        self.assertEqual(code, 0, aus)
        self.assertIn("alles stimmig", aus)

    def test_abweichung(self):
        self.drehbuch({"max": dict(AUSSEHEN, haarfarbe="schwarz")})
        code, aus, _ = self.lauf("pruefen")
        self.assertEqual(code, 0)
        self.assertIn("ABWEICHUNG", aus)
        self.assertIn("haarfarbe", aus)
        self.assertEqual(self.lauf("pruefen", "--strikt")[0], 1)

    def test_gleicher_name_andere_person(self):
        figuren = copy.deepcopy(FIGUREN)
        figuren["max"]["drehbuecher"] = ["999-anders.json"]
        self.schreibe(figuren, SERIEN)
        self.drehbuch({"max": dict(AUSSEHEN, haarfarbe="schwarz")})
        self.assertEqual(self.lauf("pruefen", "--strikt")[0], 0)

    def test_struktur_fehler(self):
        figuren = copy.deepcopy(FIGUREN)
        figuren["max"]["serie"] = "gibtsnicht"
        reihen = copy.deepcopy(SERIEN)
        reihen["s1"]["folgen"][0]["geschichte"] = "studio/stories/en/fehlt.json"
        self.schreibe(figuren, reihen)
        code, aus, _ = self.lauf("pruefen")
        self.assertEqual(code, 1)
        self.assertIn("gibtsnicht", aus)
        self.assertIn("fehlt.json", aus)

    def test_figur_ausgabe_ist_drehbuch_block(self):
        code, aus, _ = self.lauf("figur", "max")
        self.assertEqual(code, 0)
        block = json.loads(aus[aus.index("{"):])
        self.assertEqual(block, {"max": AUSSEHEN})
        code, _, err = self.lauf("figur", "niemand")
        self.assertEqual(code, 2)
        self.assertIn("Vorhanden: max", err)

    def test_kaputtes_json(self):
        (self.ordner / "figuren.json").write_text("{", encoding="utf-8")
        code, _, err = self.lauf("liste")
        self.assertEqual(code, 2)
        self.assertIn("kein gültiges JSON", err)

    def test_echte_datenbank(self):
        """Die echten Dateien sind stimmig aufgebaut (Aussehen-Abweichungen prüft --strikt nach jedem Film)."""
        figuren, reihen = serien.lade(serien.REPO / "studio" / "serien")
        self.assertEqual(serien.struktur_pruefen(figuren, reihen, serien.REPO), [])


if __name__ == "__main__":
    unittest.main()
