#!/usr/bin/env python3
"""Tests für studio/gehirn.py – Aufruf: python3 studio/tests/test_gehirn.py"""
import contextlib
import datetime as dt
import io
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import gehirn  # noqa: E402


class GehirnTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.ordner = Path(self.tmp.name)
        for name in gehirn.DATEIEN.values():
            (self.ordner / name).write_text(f"# {name}\n", encoding="utf-8")
        (self.ordner / "stand.md").write_text("# Stand\n- Film 008 in Arbeit\n", encoding="utf-8")

    def tearDown(self):
        self.tmp.cleanup()

    def test_eintragen_mit_datum(self):
        t = dt.datetime(2026, 12, 19, 19, 5, tzinfo=dt.timezone.utc)
        gehirn.eintragen("entscheidung", "Stimme  thorsten-medium\n– CC0", self.ordner, t)
        gehirn.eintragen("verlauf", "Video 008 übergeben", self.ordner, t)
        self.assertTrue((self.ordner / "entscheidungen.md").read_text(encoding="utf-8")
                        .endswith("- 2026-12-19: Stimme thorsten-medium – CC0\n"))
        self.assertTrue((self.ordner / "verlauf.md").read_text(encoding="utf-8")
                        .endswith("- 2026-12-19 19:05 UTC: Video 008 übergeben\n"))

    def test_datei_ohne_zeilenende(self):
        (self.ordner / "gelernt.md").write_text("# Gelernt", encoding="utf-8")
        gehirn.eintragen("gelernt", "Toaster vermeiden", self.ordner)
        self.assertEqual((self.ordner / "gelernt.md").read_text(encoding="utf-8").count("\n"), 2)

    def test_geheimnisse_abgelehnt(self):
        for text in ("AIza" + "x" * 35, "GOCSPX-" + "a" * 20, "ya29." + "b" * 30, "1//0" + "c" * 30,
                     "ghp_" + "d" * 30, "schreib an jemand@example.org", "   "):
            with self.subTest(text=text[:12]):
                with self.assertRaises(ValueError):
                    gehirn.eintragen("gelernt", text, self.ordner)
        self.assertEqual((self.ordner / "gelernt.md").read_text(encoding="utf-8"), "# gelernt.md\n")

    def test_fehlende_datei(self):
        (self.ordner / "verlauf.md").unlink()
        with self.assertRaises(ValueError):
            gehirn.eintragen("verlauf", "x", self.ordner)

    def test_suchen(self):
        gehirn.eintragen("gelernt", "Piper spricht Toaster falsch", self.ordner)
        self.assertEqual(len(gehirn.suchen(["toaster"], self.ordner)), 1)
        self.assertEqual(gehirn.suchen(["toaster", "piper"], self.ordner)[0].split(":")[0], "gelernt.md")
        self.assertEqual(gehirn.suchen(["gibtsnicht"], self.ordner), [])

    def test_cli(self):
        out, err = io.StringIO(), io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
            self.assertEqual(gehirn.main(["zeigen"]), 0)
            self.assertEqual(gehirn.main(["zeigen", "gibtsnicht"]), 1)
            with self.assertRaises(SystemExit) as e:
                gehirn.main([])
        self.assertEqual(e.exception.code, 2)
        self.assertIn("# Stand", out.getvalue())
        self.assertIn("gibt es nicht", err.getvalue())

    def test_varianten_regeln(self):
        gehirn.eintragen("verlauf", "Video 008 – Varianten: G2 H-G A2 E6 F-Ich O-kueche L-tag K2 V1 T5 B2", self.ordner)
        gehirn.eintragen("verlauf", "Video 009 – Varianten: G1 H-H A2 E2 F-Ich O-schule L-tag K3 V1 T2 B2", self.ordner)
        frueher = gehirn.letzte_varianten(self.ordner)
        self.assertEqual(frueher[-1][:4], ["G1", "H-H", "A2", "E2"])
        self.assertEqual(gehirn.regeln_pruefen(["G4", "H-D", "A1", "E1", "F-Pia"], frueher), [])
        self.assertTrue(gehirn.regeln_pruefen(["G1", "H-H", "A2", "E1", "F-Ich"], frueher))  # nur E anders
        self.assertTrue(any("Kombination" in p for p in
                            gehirn.regeln_pruefen(["G2", "H-G", "A5", "E6", "F-Pia"], frueher)))
        self.assertEqual(gehirn.regeln_pruefen(["G2", "H-A"], []), [])

    def test_echtes_gehirn_vollstaendig(self):
        ordner = gehirn.GEHIRN
        for name in ("README.md", "KARTE.md", "varianten.md", "stand.md", *gehirn.DATEIEN.values(), "anleitungen.md"):
            self.assertTrue((ordner / name).is_file(), name)
        for pfad in ordner.glob("*.md"):
            self.assertIsNone(gehirn.GEHEIM.search(pfad.read_text(encoding="utf-8")), pfad.name)


if __name__ == "__main__":
    unittest.main(verbosity=1)
