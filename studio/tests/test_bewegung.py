#!/usr/bin/env python3
"""Test für studio/bewegung.py: kleine selbst gemachte Filme (ffmpeg) – bewegt, stillstehend, mit Schnitt.

  python3 -B studio/tests/test_bewegung.py
"""
import contextlib
import io
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

STUDIO = Path(__file__).resolve().parents[1]
sys.dont_write_bytecode = True
sys.path.insert(0, str(STUDIO))
try:
    import bewegung as bw
finally:
    sys.path.remove(str(STUDIO))

SAETZE = [{'nr': 1, 'text': 'Eins.', 'start': 0.0, 'ende': 1.9}, {'nr': 2, 'text': 'Zwei.', 'start': 2.0, 'ende': 3.9}]


def film(ziel: Path, *quellen: str) -> Path:
    """Hängt ffmpeg-Testbilder (je 2 s) hintereinander."""
    ein = [x for q in quellen for x in ('-f', 'lavfi', '-t', '2', '-i', q)]
    kette = ''.join(f'[{i}:v]' for i in range(len(quellen))) + f'concat=n={len(quellen)}:v=1[v]'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *ein, '-filter_complex', kette, '-map', '[v]', '-pix_fmt', 'yuv420p', str(ziel)], check=True)
    return ziel


BEWEGT = 'testsrc2=size=108x192:rate=30'
STILL = 'color=c=gray:size=108x192:rate=30'


class Bewertung(unittest.TestCase):
    def test_ruhe_und_schnitte_werden_getrennt_gezaehlt(self):
        werte = [0.0] + [2.0] * 14 + [50.0] + [2.0] * 14 + [0.0] * 30
        eins, zwei = bw.bewerte(werte, SAETZE)
        self.assertEqual(eins['schnitte'], 1)
        self.assertAlmostEqual(eins['bewegung'], 2.0, places=2)   # der Schnitt zählt nicht als Bewegung
        self.assertEqual(zwei['bewegung'], 0.0)
        self.assertGreater(zwei['ruhe'], 1.0)

    def test_sturm_ist_bewegung_und_kein_schnitt(self):
        eins, _ = bw.bewerte([0.0] + [14.0, 15.0] * 15 + [2.0] * 30, SAETZE)
        self.assertEqual(eins['schnitte'], 0)
        self.assertGreater(eins['bewegung'], 9.0)

    def test_sehr_kurzer_satz_stuerzt_nicht_ab(self):
        s = [{'nr': 1, 'text': 'Oh.', 'start': 0.0, 'ende': 0.01}]
        self.assertEqual(len(bw.bewerte([0.0], s)), 1)


class GanzerFilm(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.o = Path(self.tmp.name)
        self.z = self.o / 'zeiten.json'
        self.z.write_text(json.dumps({'saetze': SAETZE}), encoding='utf-8')

    def tearDown(self):
        self.tmp.cleanup()

    def lauf(self, *quellen):
        f, aus = film(self.o / 'f.mp4', *quellen), io.StringIO()
        with contextlib.redirect_stdout(aus):
            code = bw.main(['--film', str(f), '--zeiten', str(self.z)])
        return code, aus.getvalue()

    def test_bewegter_film_ist_gut(self):
        code, text = self.lauf(BEWEGT, BEWEGT)
        self.assertEqual(code, 0, text)
        self.assertIn('0 zu ruhig', text)

    def test_stiller_zweiter_satz_wird_gemeldet(self):
        code, text = self.lauf(BEWEGT, STILL)
        self.assertEqual(code, 1)
        self.assertIn('ZU RUHIG Satz  2', text)
        self.assertNotIn('Satz  1', text)

    def test_stiller_anfang_wird_gemeldet(self):
        code, text = self.lauf(STILL, BEWEGT)
        self.assertEqual(code, 1)
        self.assertIn('ZU SCHWACH', text)

    def test_fehlende_datei(self):
        with contextlib.redirect_stderr(io.StringIO()) as err:
            self.assertEqual(bw.main(['--film', str(self.o / 'fehlt.mp4'), '--zeiten', str(self.z)]), 2)
        self.assertIn('gibt es nicht', err.getvalue())


if __name__ == '__main__':
    unittest.main(verbosity=2)
