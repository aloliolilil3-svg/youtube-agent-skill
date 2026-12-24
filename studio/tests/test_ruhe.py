#!/usr/bin/env python3
"""Tests für studio/ruhe.py (Vorprüfung: Sätze ohne Bewegung)."""
import contextlib
import io
import json
import os
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
import ruhe  # noqa: E402

ZEITEN = {"dauer": 6.0, "saetze": [
    {"nr": 1, "start": 0.0, "ende": 2.8, "text": "I run home.", "woerter": [{"wort": "I", "start": 0.0}, {"wort": "run", "start": 0.4}, {"wort": "home.", "start": 1.0}]},
    {"nr": 2, "start": 3.0, "ende": 6.0, "text": "Nobody is there.", "woerter": [{"wort": "Nobody", "start": 3.0}, {"wort": "is", "start": 3.6}, {"wort": "there.", "start": 4.0}]}]}


def buch(kamera=None, aktion=None):
    return {"szenen": [
        {"id": "a", "von": 0, "aktionen": [{"wer": "x", "was": "rennen", "von": "S01~run", "dauer": 2.4}], "effekte": [], "einstellungen": [{"kamera": {"bewegung": "leicht_ran"}}]},
        {"id": "b", "von": "S02-0.1", "aktionen": [aktion] if aktion else [], "effekte": [], "einstellungen": [{"kamera": kamera or {"bewegung": "leicht_ran"}}]}]}


class Ruhe(unittest.TestCase):
    def test_anker(self):
        q = ZEITEN["saetze"]
        self.assertAlmostEqual(ruhe.anker(q, "S02"), 3.0)
        self.assertAlmostEqual(ruhe.anker(q, "S01.ende+0.2"), 3.0)
        self.assertAlmostEqual(ruhe.anker(q, "S01~home-0.5"), 0.5)
        self.assertAlmostEqual(ruhe.anker(q, 1.5), 1.5)
        for falsch in ("S99", "quatsch"):
            with self.assertRaises(ValueError):
                ruhe.anker(q, falsch)

    def test_stiller_satz_wird_gefunden(self):
        self.assertEqual([s["nr"] for s in ruhe.pruefe(buch(), ZEITEN)], [2])

    def test_erstarren_zaehlt_nicht(self):
        a = {"wer": "x", "was": "erstarren", "von": "S02", "dauer": 3}
        self.assertEqual([s["nr"] for s in ruhe.pruefe(buch(aktion=a), ZEITEN)], [2])

    def test_kamerafahrt_oder_aktion_hilft(self):
        self.assertEqual(ruhe.pruefe(buch(kamera={"pos_ende": [0, 1, 4]}), ZEITEN), [])
        self.assertEqual(ruhe.pruefe(buch(aktion={"wer": "x", "was": "gehen", "von": "S02", "dauer": 3}), ZEITEN), [])

    def test_ausdruck_ohne_was(self):
        self.assertEqual([s["nr"] for s in ruhe.pruefe(buch(aktion={"wer": "x", "ausdruck": "baff", "von": "S02"}), ZEITEN)], [2])

    def test_aufruf(self):
        with tempfile.TemporaryDirectory() as o:
            d, z = os.path.join(o, "d.json"), os.path.join(o, "z.json")
            json.dump(buch(), open(d, "w"))
            json.dump(ZEITEN, open(z, "w"))
            aus = io.StringIO()
            with contextlib.redirect_stdout(aus), contextlib.redirect_stderr(io.StringIO()):
                self.assertEqual(ruhe.main(["--drehbuch", d, "--zeiten", z]), 1)
                self.assertEqual(ruhe.main(["--drehbuch", d + "x", "--zeiten", z]), 2)
            self.assertIn("2 Sätze, 1 verdächtig", aus.getvalue())


if __name__ == "__main__":
    unittest.main()
