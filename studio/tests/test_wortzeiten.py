#!/usr/bin/env python3
"""Test für studio/wortzeiten.py ohne Spracherkennung: Zuordnung erkannter Wörter zum Satztext, Sprechpausen,
Lücken, Reihenfolge – und dass das Ergebnis genau das Format hat, das make_video.py und die Engine lesen.

  python3 -B studio/tests/test_wortzeiten.py
"""
import sys
import unittest
from pathlib import Path

STUDIO = Path(__file__).resolve().parents[1]
sys.dont_write_bytecode = True
sys.path.insert(0, str(STUDIO))
try:
    import make_video
    import wortzeiten as wz
finally:
    sys.path.remove(str(STUDIO))

LAUT, STILL = -20.0, -70.0


def huelle(dauer: float, pausen=()) -> list[float]:
    """Lautstärke-Hülle (alle 10 ms): überall Sprache, in den Pausen [von, bis) Stille."""
    db = [LAUT] * int(round(dauer / wz.HOP))
    for a, b in pausen:
        for k in range(int(round(a / wz.HOP)), int(round(b / wz.HOP))):
            db[k] = STILL
    return db


SATZ = {"nr": 1, "text": "Honestly, I didn't really care.", "start": 1.0, "ende": 3.0}


class WortzeitenTest(unittest.TestCase):
    def test_erkannte_woerter_werden_zugeordnet(self):
        erkannt = [("Honestly,", 0.9), ("I", 1.8), ("didn't", 2.0), ("really", 2.3), ("care.", 2.6)]
        starts, treffer = wz.woerter_im_satz(SATZ, erkannt, huelle(4.0))
        self.assertEqual(starts, [1.0, 1.8, 2.0, 2.3, 2.6])  # erstes Wort = Satzanfang (tts.py kennt ihn genau)
        self.assertEqual(treffer, 5)

    def test_wort_am_anfang_der_pause_rueckt_ans_ende(self):
        # „Honestly, I“: die Erkennung setzt „I“ an den Anfang der Pause (1,48 s), gesprochen wird ab 1,75 s
        db = huelle(4.0, [(1.50, 1.75)])
        erkannt = [("Honestly", 1.0), ("I", 1.48), ("didn't", 1.9), ("really", 2.3), ("care", 2.6)]
        starts, _ = wz.woerter_im_satz(SATZ, erkannt, db)
        self.assertAlmostEqual(starts[1], 1.75)

    def test_wort_kurz_nach_der_pause_beginnt_am_ende(self):
        # nach der Pause erkannt, aber 0,12 s zu spät
        db = huelle(4.0, [(1.50, 1.75)])
        erkannt = [("Honestly", 1.0), ("I", 1.87), ("didn't", 2.0), ("really", 2.3), ("care", 2.6)]
        starts, _ = wz.woerter_im_satz(SATZ, erkannt, db)
        self.assertAlmostEqual(starts[1], 1.75)
        # weiter weg (0,3 s nach der Pause) bleibt die Erkennung
        erkannt[1] = ("I", 2.05)
        erkannt[2] = ("didn't", 2.15)
        starts, _ = wz.woerter_im_satz(SATZ, erkannt, db)
        self.assertAlmostEqual(starts[1], 2.05)

    def test_kurze_stille_ist_keine_pause(self):
        # Verschlusslaut (k, t, p): 50 ms still – das Wort bleibt, wo es erkannt wurde
        db = huelle(4.0, [(1.80, 1.85)])
        erkannt = [("Honestly", 1.0), ("I", 1.8), ("didn't", 1.9), ("really", 2.3), ("care", 2.6)]
        starts, _ = wz.woerter_im_satz(SATZ, erkannt, db)
        self.assertAlmostEqual(starts[1], 1.8)
        self.assertAlmostEqual(starts[2], 1.9)

    def test_pause_vor_dem_vorigen_wort_zaehlt_nicht(self):
        # Die Pause liegt vor „I“ – „didn't“ (direkt danach) darf nicht an ihr Ende springen
        db = huelle(4.0, [(1.50, 1.75)])
        erkannt = [("Honestly", 1.0), ("I", 1.76), ("didn't", 1.86), ("really", 2.3), ("care", 2.6)]
        starts, _ = wz.woerter_im_satz(SATZ, erkannt, db)
        self.assertAlmostEqual(starts[1], 1.75)  # „I“ beginnt am Ende der Pause
        self.assertAlmostEqual(starts[2], 1.86)  # „didn't“ bleibt: zwischen Pause und ihm liegt „I“

    def test_drei_woerter_auf_einem_fleck_werden_verteilt(self):
        # Messung misslungen: alle Wörter am Satzanfang – dann nach Länge verteilen, jedes Wort bleibt sichtbar
        erkannt = [("Honestly", 1.0), ("I", 1.0), ("didn't", 1.0), ("really", 1.0), ("care", 1.0)]
        starts, _ = wz.woerter_im_satz(SATZ, erkannt, huelle(4.0))
        self.assertEqual(starts[0], 1.0)
        self.assertTrue(all(b - a > 0.1 for a, b in zip(starts, starts[1:])), starts)

    def test_fehlende_woerter_anteilig_zwischen_nachbarn(self):
        satz = {"nr": 2, "text": "Some kids – others drew unicorns.", "start": 4.0, "ende": 6.0}
        erkannt = [("Some", 4.0), ("kids", 4.2), ("others", 4.8), ("drew", 5.2), ("unicorns", 5.5)]
        starts, treffer = wz.woerter_im_satz(satz, erkannt, huelle(7.0))
        self.assertEqual(treffer, 5)  # „–“ zählt nicht
        self.assertTrue(4.2 < starts[2] < 4.8)
        # „drew“ nicht erkannt: zwischen „others“ und „unicorns“
        starts, treffer = wz.woerter_im_satz(satz, [w for w in erkannt if w[0] != "drew"], huelle(7.0))
        self.assertEqual(treffer, 4)
        self.assertTrue(4.8 < starts[4] < 5.5)
        # nichts erkannt außer dem Anfang: Schätzung nach Zeichenposition bis zum Satzende
        starts, treffer = wz.woerter_im_satz(satz, [], huelle(7.0))
        self.assertEqual(treffer, 0)
        self.assertEqual(starts, [round(t, 3) for t in wz.schaetzung(satz)])

    def test_reihenfolge_und_satzgrenzen(self):
        erkannt = [("Honestly", 0.2), ("I", 2.4), ("didn't", 1.9), ("really", 3.6), ("care", 3.9)]
        starts, _ = wz.woerter_im_satz(SATZ, erkannt, huelle(4.5))
        self.assertEqual(starts, sorted(starts))
        self.assertTrue(all(SATZ["start"] <= t <= SATZ["ende"] for t in starts))

    def test_ergebnis_passt_zu_make_video_und_engine(self):
        erkannt = [("Honestly,", 0.9), ("I", 1.8), ("didn't", 2.0), ("really", 2.3), ("care.", 2.6)]
        starts, _ = wz.woerter_im_satz(SATZ, erkannt, huelle(4.0))
        satz = dict(SATZ, woerter=[{"wort": w, "start": t} for (_, w), t in zip(wz.tokens(SATZ["text"]), starts)])
        self.assertEqual(make_video.measured_word_starts(satz), starts)
        self.assertEqual(make_video.timings_problems({"saetze": [satz], "dauer": 3.5}), [])
        self.assertEqual([a for a, _, _ in make_video.caption_words({"saetze": [satz], "dauer": 3.5})], starts)


if __name__ == "__main__":
    unittest.main()
