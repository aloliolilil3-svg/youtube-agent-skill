#!/usr/bin/env python3
"""Offline-Test für den eigenen Ton im fertigen Video: studio/ton/mischen.py (Geräusch- und Bett-Spur, Pegel,
Wort-Schutz, Teppiche, Musik) und studio/make_video.py mit --ton, --ton-plan, --geraeusche, --musik (Mischung mit
Ducking, Begrenzer, Ton-Angaben VIDEO.ton.json) – und dass ohne diese Angaben alles genau wie vorher bleibt.

Aufruf (im Repository-Ordner):  python3 studio/tests/test_ton_mischen.py

Braucht numpy und ffmpeg (sonst übersprungen); der Teil mit --ton DREHBUCH braucht node und studio/anim/node_modules.
Filme und Stimmen baut ffmpeg (lavfi): graue Fläche, „Stimme“ = Stille bis 1,0 s, dann ein Ton bis 5,0 s. Alles läuft
in einem Temp-Ordner; die echten Dateien im Repository bleiben unberührt.
"""
import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
import wave
from pathlib import Path

STUDIO = Path(__file__).resolve().parents[1]
MAKE_VIDEO = STUDIO / "make_video.py"
DEMO = STUDIO / "drehbuecher" / "000-demo.json"
RATE = 48000
HAVE_FFMPEG = bool(shutil.which("ffmpeg") and shutil.which("ffprobe"))
HAVE_NODE = bool(shutil.which("node")) and (STUDIO / "anim" / "node_modules" / "three").is_dir()
try:
    import numpy as np
except ImportError:  # ohne numpy kein eigener Ton – die Tests dazu fallen weg
    np = None

sys.dont_write_bytecode = True
if np is not None:
    sys.path.insert(0, str(STUDIO / "ton"))
    try:
        import mischen
        import geraeusche
    finally:
        sys.path.remove(str(STUDIO / "ton"))

STORY = {"title": "Ton-Test", "hook": "Ton", "text": "Ja Riesenkühlschrank. Hund! HALLO.", "description": "Test",
         "hashtags": ["#animation", "#test", "#ton"]}
TIMINGS = {"saetze": [{"nr": 1, "text": "Ja Riesenkühlschrank.", "start": 1.0, "ende": 2.6},
                      {"nr": 2, "text": "Hund!", "start": 3.0, "ende": 3.6},
                      {"nr": 3, "text": "HALLO.", "start": 4.0, "ende": 4.9}], "dauer": 5.0}
TOTAL = 5.6
# So sah der ffmpeg-Befehl vor dem eigenen Ton aus (make_video.py vom 19.12.2026) – ohne --ton/--musik muss er
# genau so bleiben. <FILM>, <STIMME>, <OUT> = absolute Pfade.
ALTER_BEFEHL = ["-y", "-v", "error", "-i", "<FILM>", "-i", "<STIMME>", "-filter_complex",
                "[0:v]ass=caps.ass:fontsdir=fonts[v];"
                "[1:a]aresample=48000,pan=stereo|c0=c0|c1=c0,apad=whole_dur=5.600[a]",
                "-map", "[v]", "-map", "[a]", "-t", "5.600", "-c:v", "libx264", "-preset", "medium", "-crf", "20",
                "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", "-f", "mp4", "<OUT>"]
FFMPEG_SPION = """#!{python}
import json, os, sys
if "-filter_complex" in sys.argv:
    with open(os.environ["FFMPEG_LOG"], "a", encoding="utf-8") as f:
        f.write(json.dumps(sys.argv[1:], ensure_ascii=False) + "\\n")
os.execv({ffmpeg!r}, ["ffmpeg"] + sys.argv[1:])
"""


def write(path, data):
    path.write_text(data if isinstance(data, str) else json.dumps(data, ensure_ascii=False), encoding="utf-8")
    return path


def ffmpeg(*args):
    r = subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, args)], capture_output=True, text=True)
    if r.returncode:
        raise RuntimeError(r.stderr)


def decode(path, kanaele=2):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-map", "0:a", "-ac", str(kanaele), "-ar", "48000",
                        "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, dtype="<f4").astype(float).reshape(-1, kanaele)


def band_energie(x, a, b, unten, oben):
    """Mittlere Energie des Mono-Mixes zwischen a und b Sekunden, nur unten–oben Hz (FFT)."""
    m = x.mean(axis=1)[round(a * RATE):round(b * RATE)]
    f = np.fft.rfftfreq(len(m), 1 / RATE)
    p = np.abs(np.fft.rfft(m)) ** 2
    return float(p[(f >= unten) & (f < oben)].sum()) / len(m)


def db(x):
    return 10 * np.log10(max(x, 1e-30))


def ebur128(path):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-map", "0:a", "-af",
                        "ebur128=peak=true:framelog=quiet", "-f", "null", "-"], capture_output=True, text=True)
    teil = r.stderr.split("Summary:")[-1]
    lufs = float(teil.split("I:")[1].split("LUFS")[0])
    spitze = float(teil.split("True peak:")[1].split("Peak:")[1].split("dBFS")[0])
    return lufs, spitze


def roh(name, staerke=0.5, stimme_lufs=None, variante=0):
    """Das Geräusch aus geraeusche.py mit genau der Verstärkung, die der Mischer ihm gibt (ohne Wort-Schutz)."""
    x = geraeusche.erzeuge(name, variante).astype(float)
    db_ = mischen.pegel_fuer(name, staerke, geraeusche.lautheit(x), float(np.abs(x).max()),
                             mischen.STIMME_LUFS if stimme_lufs is None else stimme_lufs)
    return x * 10 ** (db_ / 20)


def plan(cues=(), teppiche=(), musik="froehlich", dauer=TOTAL):
    return {"version": 1, "dauer": dauer, "cues": [{"t": t, "geraeusch": g, "staerke": s, "quelle": f"test:{g}"}
                                                    for t, g, s in cues],
            "teppiche": [{"von": a, "bis": b, "geraeusch": g, "staerke": s, "quelle": "test"}
                         for a, b, g, s in teppiche],
            "musik_vorschlag": musik}


@unittest.skipIf(np is None, "numpy fehlt (python3 -m pip install numpy)")
class MischerTest(unittest.TestCase):
    """studio/ton/mischen.py allein – ohne ffmpeg."""

    def stimme(self, dauer=6.0, von=2.0, bis=4.0, db_pegel=-18.0):
        """Künstliche „Stimme“: Rauschen im Sprachband (500–2500 Hz) zwischen von und bis."""
        rng = np.random.default_rng(7)
        n = round(dauer * RATE)
        x = rng.standard_normal(n)
        f = np.fft.rfftfreq(n, 1 / RATE)
        x = np.fft.irfft(np.fft.rfft(x) * ((f > 500) & (f < 2500)), n)
        x *= 10 ** (db_pegel / 20) / np.sqrt(np.mean(x ** 2))
        x[:round(von * RATE)] = 0
        x[round(bis * RATE):] = 0
        return np.stack([x, x], axis=1)

    def test_plan_wird_geprueft(self):
        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp)
            for inhalt, meldung in (("{kaputt", "kein gültiges JSON"), (json.dumps({"cues": []}), "Version"),
                                    (json.dumps(plan([(1.0, "trompete", 0.5)])), "kein eigenes Geräusch"),
                                    (json.dumps(plan([(-1, "pling", 0.5)])), "Zahl ≥ 0"),
                                    (json.dumps(plan([(1.0, "pling", 2)])), "staerke"),
                                    (json.dumps(plan(teppiche=[(3, 1, "regen_teppich", 0.4)])), "von < bis"),
                                    (json.dumps(plan(teppiche=[(1, 3, "regen", 0.4)])), "kein eigener Teppich")):
                with self.subTest(meldung=meldung):
                    with self.assertRaises(mischen.PlanFehler) as fehler:
                        mischen.lade_plan(write(p / "plan.json", inhalt))
                    self.assertIn(meldung, str(fehler.exception))
            with self.assertRaises(mischen.PlanFehler) as fehler:
                mischen.lade_plan(p / "fehlt.json")
            self.assertIn("nicht gefunden", str(fehler.exception))

    def test_geraeusch_liegt_genau_an_seiner_zeit(self):
        """Sample-genau, mit seinem Pegel und in der richtigen Stereo-Seite: der Wusch zieht von links nach rechts,
        die Spur ab 1,0 s ist genau das Geräusch aus geraeusche.py mal Verstärkung – Kanal für Kanal."""
        sp = mischen.baue_spuren(plan([(1.0, "wusch", 0.5)]), 3.0)
        self.assertEqual(sp.geraeusche.shape, (3 * RATE, 2))
        self.assertEqual(sp.geraeusche.dtype, np.float32)
        x = roh("wusch")
        erstes = int(np.flatnonzero(np.abs(x).max(axis=1))[0])
        self.assertEqual(int(np.flatnonzero(np.abs(sp.geraeusche).max(axis=1))[0]), RATE + erstes, "genau bei 1,0 s")
        self.assertGreater(np.abs(x[:, 0] - x[:, 1]).max(), 1e-3, "der Wusch ist stereo (sonst prüft das nichts)")
        stueck = sp.geraeusche[RATE:RATE + len(x)].astype(float)
        for k, seite in enumerate(("links", "rechts")):
            self.assertTrue(np.allclose(stueck[:, k], x[:, k], rtol=1e-6, atol=1e-7), f"Kanal {seite} weicht ab")
        self.assertFalse(np.allclose(stueck[1:, 0], x[:-1, 0], rtol=1e-6, atol=1e-7), "1 Sample später fiele auf")
        self.assertFalse(sp.geraeusche[RATE + len(x):].any(), "danach still")
        self.assertFalse(sp.bett.any(), "ohne Teppich und Musik bleibt das Bett leer")
        self.assertEqual([(c["t"], c["geraeusch"], c["variante"]) for c in sp.liste], [(1.0, "wusch", 0)])

    def test_ende_wird_weich_ausgeblendet(self):
        """Ein langes Geräusch kurz vor Schluss: bis 0,4 s vor dem Ende unverändert, dann weich leiser (Kosinus),
        die letzten 0,1 s ganz still. Fängt ein Geräusch erst in dieser Blende an, fällt es weg (auch aus der Liste)."""
        dauer, t = 4.0, 3.0
        sp = mischen.baue_spuren(plan([(t, "tada", 0.5)]), dauer)
        x = roh("tada")
        n, i = round(dauer * RATE), round(t * RATE)
        blende, still = n - round(0.4 * RATE), n - round(0.1 * RATE)
        g = sp.geraeusche.astype(float)
        self.assertTrue(np.allclose(g[i:blende], x[:blende - i], rtol=1e-6, atol=1e-7), "vor der Blende unverändert")
        self.assertFalse(g[still:].any(), "die letzten 0,1 s sind still")
        teil, ohne = g[blende:still], x[blende - i:still - i]
        self.assertLess(float((teil ** 2).sum()), 0.6 * float((ohne ** 2).sum()), "in der Blende leiser")
        w = np.abs(teil).max(axis=1) / np.maximum(np.abs(ohne).max(axis=1), 1e-12)
        self.assertGreater(w[:100].mean(), 0.95)
        self.assertLess(w[-100:].mean(), 0.05)
        # fängt erst in der Blende an: weg, auch nicht gezählt
        sp = mischen.baue_spuren(plan([(1.0, "pling", 0.5), (dauer - 0.3, "knall", 0.8)]), dauer)
        self.assertEqual([c["geraeusch"] for c in sp.liste], ["pling"])
        self.assertFalse(sp.geraeusche[round((dauer - 0.3) * RATE):].any())

    def test_pegel_folgt_der_stimme_und_der_staerke(self):
        def lufs(stimme_lufs, name="tada", staerke=0.5):
            sp = mischen.baue_spuren(plan([(0.5, name, staerke)]), 4.0, stimme_lufs)
            return geraeusche.lautheit(sp.geraeusche)
        # Abstand zur Stimme: normales Geräusch ABSTAND, Akzent (tada) näher dran, leise Fläche (schimmer) weiter weg
        self.assertAlmostEqual(lufs(-20.0) - lufs(-26.0), 6.0, delta=0.3)
        self.assertAlmostEqual(lufs(-20.0, "pling"), -20.0 + mischen.ABSTAND, delta=0.6)
        self.assertGreater(lufs(-20.0, "tada") - lufs(-20.0, "pling"), 1.0)
        self.assertLess(lufs(-20.0, "schimmer") - lufs(-20.0, "pling"), -1.5)
        self.assertGreater(lufs(-20.0, staerke=0.85) - lufs(-20.0, staerke=0.35), 4.5)
        # Spitze begrenzt: -6 dBFS bei staerke 0,5, mit der staerke höher, nie über -3 dBFS – auch bei lauter Stimme.
        # Stärkere Schläge bleiben trotz der Grenze hörbar stärker (sonst wäre jeder Knall gleich laut).
        def spitze(staerke, name="knall", stimme_lufs=-13.2):
            sp = mischen.baue_spuren(plan([(0.5, name, staerke)]), 2.0, stimme_lufs)
            return float(20 * np.log10(np.abs(sp.geraeusche).max()))
        self.assertLessEqual(spitze(0.5, stimme_lufs=-6.0), mischen.MAX_SPITZE_DB + 0.01)
        self.assertLessEqual(spitze(1.0, stimme_lufs=-6.0), mischen.HART_SPITZE_DB + 0.01)
        self.assertGreater(spitze(0.83) - spitze(0.63), 1.4, "Knall 0.83 lauter als 0.63")
        self.assertGreater(spitze(0.63) - spitze(0.4), 2.0)

    def test_wort_schutz_macht_platz_fuer_die_stimme(self):
        """Wo die Stimme spricht (2–4 s), bleibt das Geräusch im Sprachband deutlich unter ihr (im Mittel über eine
        halbe Sekunde SCHUTZ_DB, in jedem 50-ms-Stück SCHUTZ_FENSTER_DB); davor (in der Pause) und außerhalb des
        Sprachbands bleibt es, wie es war. Ohne Wort-Schutz wäre es dort viel näher an der Stimme."""
        stimme = self.stimme()
        p = plan([(1.3, "noten", 0.8), (2.9, "glitzer", 0.8), (3.3, "plopp", 1.0)])
        frei = mischen.baue_spuren(p, 6.0, -15.0)
        geschuetzt = mischen.baue_spuren(p, 6.0, -15.0, stimme=stimme)
        self.assertGreater(max(c["wortschutz_db"] for c in geschuetzt.liste), 3.0)
        ohne = []
        for a in np.arange(2.0, 3.55, 0.25):   # halbe Sekunden: wie beim Sprachverständlichkeits-Index
            v = band_energie(stimme, a, a + 0.5, 300, 4000)
            g = band_energie(geschuetzt.geraeusche, a, a + 0.5, 300, 4000)
            self.assertGreater(db(v) - db(g), mischen.SCHUTZ_DB - 2.0, f"bei {a:.2f} s")
            ohne.append(db(v) - db(band_energie(frei.geraeusche, a, a + 0.5, 300, 4000)))
        self.assertLess(min(ohne), mischen.SCHUTZ_DB - 8.0, "ohne Wort-Schutz wäre es viel näher dran")
        for a in np.arange(2.1, 3.9, 0.05):   # jedes 50-ms-Stück: auch ein kurzer Schlag nie bis an die Stimme
            v = band_energie(stimme, a, a + 0.05, 300, 4000)
            g = band_energie(geschuetzt.geraeusche, a, a + 0.05, 300, 4000)
            self.assertGreater(db(v) - db(g), mischen.SCHUTZ_FENSTER_DB - 1.5, f"bei {a:.2f} s")
        hoer = {c["geraeusch"]: c["hoerbar_lu"] for c in geschuetzt.liste}
        self.assertLess(hoer["glitzer"], {c["geraeusch"]: c["hoerbar_lu"] for c in frei.liste}["glitzer"] - 3)
        self.assertAlmostEqual(db(band_energie(geschuetzt.geraeusche, 1.3, 1.8, 300, 4000)),
                               db(band_energie(frei.geraeusche, 1.3, 1.8, 300, 4000)), delta=0.5,
                               msg="in der Pause davor bleibt das Geräusch so laut")
        self.assertAlmostEqual(db(band_energie(geschuetzt.geraeusche, 2.2, 3.8, 6000, 12000)),
                               db(band_energie(frei.geraeusche, 2.2, 3.8, 6000, 12000)), delta=1.0,
                               msg="über dem Sprachband (Glanz) bleibt es")

    def test_teppich_wiederholungen_und_gleichheit(self):
        p = plan([(0.5, "pling", 0.5), (2.5, "pling", 0.5)], [(1.0, 4.0, "regen_teppich", 0.4)])
        a = mischen.baue_spuren(p, 5.0, -14.0)
        b = mischen.baue_spuren(p, 5.0, -14.0)
        self.assertTrue(np.array_equal(a.geraeusche, b.geraeusche) and np.array_equal(a.bett, b.bett), "bitgleich")
        self.assertEqual([c["variante"] for c in a.liste], [0, 1], "Wiederholungen klingen etwas anders")
        self.assertFalse(a.bett[:RATE].any() or a.bett[4 * RATE + 1:].any(), "Teppich nur von 1,0 bis 4,0 s")
        self.assertAlmostEqual(geraeusche.lautheit(a.bett[RATE:4 * RATE], integriert=True),
                               -14.0 + mischen.TEPPICH_ABSTAND, delta=1.0)
        self.assertEqual(len(a.teppiche), 1)

    def test_musik_nur_wenn_gewuenscht(self):
        p = plan()
        self.assertFalse(mischen.baue_spuren(p, 8.0, -14.0).bett.any())
        sp = mischen.baue_spuren(p, 8.0, -14.0, musik="festlich", seed="900-test", geraeusche_an=False)
        self.assertEqual(sp.musik, "festlich")
        self.assertAlmostEqual(geraeusche.lautheit(sp.bett, integriert=True), -14.0 + mischen.MUSIK_ABSTAND, delta=1.0)
        self.assertFalse(sp.geraeusche.any())

    def test_wortanfang_nach_kurzer_pause(self):
        """Ein Wort nach nur 60 ms Pause ist auch ein Wortanfang: ein Geräusch, das genau dort einsetzt, bleibt in
        den ersten Lauten mindestens ANSATZ_DB unter der Stimme (sonst verdeckt sein Anschlag den Konsonanten)."""
        stimme = self.stimme(dauer=4.0, von=1.0, bis=3.0)
        stimme[round(2.0 * RATE):round(2.06 * RATE)] = 0.0   # kurze Pause zwischen zwei Wörtern …
        stimme[round(2.06 * RATE):round(2.18 * RATE)] *= 10 ** (-15 / 20)   # … dann leise erste Laute
        sp = mischen.baue_spuren(plan([(2.06, "plopp", 1.0)], dauer=4.0), 4.0, -15.0, stimme=stimme)
        v = band_energie(stimme, 2.01, 2.18, 300, 4000)
        g = band_energie(sp.geraeusche, 2.01, 2.18, 300, 4000)
        self.assertGreater(db(v) - db(g), mischen.ANSATZ_DB - 2.0)

    def test_musik_weicht_der_stimme_aus(self):
        """X2: Auch die Musik bekommt den Wort-Schutz – wo die Stimme spricht, bleibt sie im Sprachband im Mittel
        SCHUTZ_DB unter ihr (Glocken und Schellen von „festlich“ liegen genau dort); in der Pause klingt sie voll."""
        stimme = self.stimme(dauer=8.0, von=2.0, bis=6.0, db_pegel=-24.0)
        p = plan()
        frei = mischen.baue_spuren(p, 8.0, -20.0, musik="festlich", seed="900-test", geraeusche_an=False)
        sp = mischen.baue_spuren(p, 8.0, -20.0, stimme=stimme, musik="festlich", seed="900-test", geraeusche_an=False)
        for a in np.arange(2.25, 5.3, 0.5):
            v = band_energie(stimme, a, a + 0.5, 300, 4000)
            self.assertGreater(db(v) - db(band_energie(sp.bett, a, a + 0.5, 300, 4000)), mischen.SCHUTZ_DB - 2.0,
                               f"bei {a:.2f} s")
        self.assertAlmostEqual(db(band_energie(sp.bett, 0.5, 1.5, 300, 4000)),
                               db(band_energie(frei.bett, 0.5, 1.5, 300, 4000)), delta=0.5, msg="Pause: voll")

    def test_filter_und_wav(self):
        f = mischen.filter_ton("[1:a]aresample=48000", "2:a", "3:a", (1.0, 1.5))
        self.assertEqual(f.count("sidechaincompress="), 1, "nur das Bett geht unter der Stimme zurück")
        self.assertIn("[sp1][sc1]sidechaincompress=" + mischen.DUCK_BETT, f)
        self.assertIn("[st][sp0][du1]amix=inputs=3:duration=first:dropout_transition=0:normalize=0", f)
        self.assertIn("alimiter=limit=0.841", f)
        self.assertIn("level=false", f)
        self.assertIn("[3:a]volume=1.500000,", f)
        self.assertTrue(f.endswith("[a]"))
        f = mischen.filter_ton("[1:a]aresample=48000", "2:a", None)
        self.assertEqual(f.count("sidechaincompress="), 0, "Geräusche: Wort-Schutz statt Ducking")
        self.assertIn("[1:a]aresample=48000[st];", f)
        self.assertIn("[st][sp0]amix=inputs=2", f)
        f = mischen.filter_ton("[1:a]aresample=48000", None, "3:a")
        self.assertIn("asplit=2[st][sc0]", f)
        self.assertIn("[st][du0]amix=inputs=2", f)
        with tempfile.TemporaryDirectory() as tmp:
            x = np.zeros((4800, 2))
            x[100] = [0.5, -0.25]
            self.assertEqual(mischen.schreibe_wav24(Path(tmp, "a.wav"), x), 1.0)
            with wave.open(str(Path(tmp, "a.wav"))) as w:
                self.assertEqual((w.getnchannels(), w.getsampwidth(), w.getframerate(), w.getnframes()),
                                 (2, 3, 48000, 4800))
            x[200] = [1.6, 0.0]   # zu laut für WAV → leiser geschrieben, Faktor für ffmpeg
            self.assertAlmostEqual(mischen.schreibe_wav24(Path(tmp, "b.wav"), x), 1.6 / 0.98, places=6)


@unittest.skipUnless(HAVE_FFMPEG and np is not None, "ffmpeg oder numpy fehlen")
class MakeVideoTonTest(unittest.TestCase):
    maxDiff = None

    @classmethod
    def setUpClass(cls):
        cls.tmp = Path(tempfile.mkdtemp(prefix="ton-video-test-"))
        t = cls.tmp
        write(t / "900-ton-test.json", STORY)
        write(t / "900-zeiten.json", TIMINGS)
        ffmpeg("-f", "lavfi", "-i", f"color=c=0x808080:s=1080x1920:r=30:d={TOTAL}", "-c:v", "libx264", "-preset",
               "ultrafast", "-pix_fmt", "yuv420p", t / "900-film.mp4")
        # Ton bei 440 Hz, steil tiefpass-gefiltert (24 Bit): über 2 kHz ist die „Stimme“ still – so lässt sich
        # Musik dort daneben messen
        ffmpeg("-f", "lavfi", "-i", "anullsrc=r=48000:cl=mono:d=1", "-f", "lavfi", "-i",
               "aevalsrc=0.125*sin(2*PI*440*t):s=48000:d=4", "-filter_complex",
               "[0:a][1:a]concat=n=2:v=0:a=1,lowpass=f=700,lowpass=f=700,lowpass=f=700,lowpass=f=700[a]",
               "-map", "[a]", "-ac", "1", "-c:a", "pcm_s24le", t / "stimme.wav")
        spion = t / "bin" / "ffmpeg"
        spion.parent.mkdir()
        spion.write_text(FFMPEG_SPION.format(python=sys.executable, ffmpeg=shutil.which("ffmpeg")), encoding="utf-8")
        spion.chmod(0o755)
        write(t / "config.json", {"max_seconds": 59})
        cls.alt = cls.render(cls, "alt")   # ohne eigenen Ton – Vergleich für alle anderen

    @classmethod
    def tearDownClass(cls):
        if os.environ.get("STUDIO_TEST_KEEP"):
            print(f"\nTest-Dateien bleiben liegen: {cls.tmp}", file=sys.stderr)
        else:
            shutil.rmtree(cls.tmp, ignore_errors=True)

    def render(self, name, *extra, env=None, config=None):
        t = self.tmp
        out = t / f"{name}.mp4"
        log = t / f"{name}.ffmpeg.json"
        log.unlink(missing_ok=True)
        umgebung = dict(os.environ, FFMPEG_LOG=str(log), PATH=f"{t / 'bin'}{os.pathsep}{os.environ.get('PATH', '')}",
                        PYTHONDONTWRITEBYTECODE="1")
        umgebung.update(env or {})
        args = [sys.executable, "-B", str(MAKE_VIDEO), "--story", str(t / "900-ton-test.json"), "--voice",
                str(t / "stimme.wav"), "--zeiten", str(t / "900-zeiten.json"), "--film", str(t / "900-film.mp4"),
                "--out", str(out), "--config", str(config or t / "config.json"), *map(str, extra)]
        r = subprocess.run(args, capture_output=True, text=True, env=umgebung, timeout=300)
        befehle = [json.loads(z) for z in log.read_text(encoding="utf-8").splitlines()] if log.is_file() else []
        return r, out, befehle

    def befehl_normiert(self, befehl, out):
        ersetzen = {str(self.tmp / "900-film.mp4"): "<FILM>", str(self.tmp / "stimme.wav"): "<STIMME>",
                    str(out): "<OUT>"}
        return [ersetzen.get(x, x) for x in befehl]

    def ton_datei(self, out):
        return json.loads(out.with_name(out.name + ".ton.json").read_text(encoding="utf-8"))

    def test_ohne_ton_alles_wie_vorher(self):
        r, out, befehle = self.alt
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertEqual(len(befehle), 1)
        self.assertEqual(self.befehl_normiert(befehle[0], out), ALTER_BEFEHL)
        self.assertFalse(out.with_name(out.name + ".ton.json").exists(), "ohne --ton keine Ton-Angaben")
        self.assertNotIn("Ton:", r.stdout)
        self.assertRegex(r.stdout, r"Fertig: .*alt\.mp4 \(5\.6 s\) – Film: 900-film\.mp4, "
                                   r"Untertitel: ein Wort \(4 Wörter\)\n$")

    def test_x0_ausdruecklich_gleicher_befehl(self):
        p = write(self.tmp / "plan-x0.json", plan([(0.3, "pling", 0.5)]))
        r, out, befehle = self.render("x0", "--ton-plan", p, "--geraeusche", "aus", "--musik", "aus")
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertEqual(self.befehl_normiert(befehle[0], out), ALTER_BEFEHL)
        self.assertEqual(out.read_bytes(), self.alt[1].read_bytes(), "X0 = bitgleich mit dem Video ohne eigenen Ton")
        info = self.ton_datei(out)
        self.assertEqual((info["variante"], info["eigene_musik"], info["geraeusche"]), ("X0", False, 0))

    def test_x1_eigene_geraeusche(self):
        # Pling in der Pause vor der Stimme, Knall mitten in der „Stimme“, Regen-Teppich 1,5–4,5 s
        p = write(self.tmp / "plan-x1.json", plan([(0.2, "pling", 0.6), (2.0, "knall", 0.8)],
                                                  [(1.5, 4.5, "regen_teppich", 0.4)]))
        r, out, befehle = self.render("x1", "--ton-plan", p)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("Ton: X1 (2 eigene Geräusche, 1 Teppich(e), keine Musik)", r.stdout)
        self.assertIn(f"Ton-Angaben: {out}.ton.json", r.stdout)
        f = befehle[0][befehle[0].index("-filter_complex") + 1]
        self.assertIn("sidechaincompress", f)
        self.assertIn("[1:a]aresample=48000,pan=stereo|c0=c0|c1=c0,apad=whole_dur=5.600", f, "Stimme unverändert")
        info = self.ton_datei(out)
        self.assertEqual((info["variante"], info["geraeusche"], info["teppiche"], info["musik"], info["eigene_musik"]),
                         ("X1", 2, 1, None, False))
        self.assertEqual(info["sha256"], hashlib.sha256(out.read_bytes()).hexdigest())
        self.assertEqual(info["groesse"], out.stat().st_size)
        self.assertEqual([c["geraeusch"] for c in info["liste"]], ["pling", "knall"])
        # gleiche Länge wie ohne Ton, Bild unverändert
        neu, alt = decode(out), decode(self.alt[1])
        self.assertEqual(len(neu), len(alt))
        bild = [subprocess.run(["ffmpeg", "-v", "error", "-i", str(x), "-map", "0:v", "-c", "copy", "-f", "md5", "-"],
                               capture_output=True, text=True).stdout for x in (out, self.alt[1])]
        self.assertEqual(bild[0], bild[1], "das Bild bleibt bitgleich")
        # das Pling ist in der Pause gut zu hören, die Stimme bleibt vorn
        self.assertGreater(db(band_energie(neu, 0.2, 0.8, 1000, 8000)),
                           db(band_energie(alt, 0.2, 0.8, 1000, 8000)) + 30)
        ton = band_energie(neu, 2.0, 2.5, 430, 450)
        rest = band_energie(neu, 2.0, 2.5, 300, 4000) - ton
        self.assertGreater(db(ton) - db(rest), 8.0, "unter dem Knall bleibt die Stimme mindestens 8 dB vorn")
        self.assertAlmostEqual(db(ton), db(band_energie(alt, 2.0, 2.5, 430, 450)), delta=1.0, msg="Stimme gleich laut")
        lufs, spitze = ebur128(out)
        self.assertLessEqual(spitze, -1.0, "True Peak höchstens -1 dBTP")

    def test_x2_musik_geht_unter_der_stimme_zurueck(self):
        p = write(self.tmp / "plan-x2.json", plan(musik="aus"))   # Drehbuch sagt aus – --musik gewinnt
        r, out, _ = self.render("x2", "--ton-plan", p, "--musik", "festlich", "--geraeusche", "aus")
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("Ton: X2 (ohne Geräusche, eigene Musik „festlich“)", r.stdout)
        info = self.ton_datei(out)
        self.assertEqual((info["variante"], info["musik"], info["eigene_musik"], info["musik_quelle"]),
                         ("X2", "festlich", True, "--musik"))
        # Musik allein (so wie sie in die Mischung geht) gegen das fertige Video: in der Pause gleich laut,
        # während die Stimme klingt leiser (Ducking) – gemessen über 2 kHz, wo die Test-Stimme nichts hat
        mono = decode(self.tmp / "stimme.wav", 1)[:, 0]
        n = round(TOTAL * RATE)
        mono = np.concatenate([mono[:n], np.zeros(n - min(n, len(mono)))])
        stimme = np.stack([mono, mono], axis=1)   # wie im Video: Mono auf beide Kanäle
        sp = mischen.baue_spuren(plan(), TOTAL, geraeusche.lautheit(stimme, integriert=True), stimme=stimme,
                                 geraeusche_an=False, musik="festlich", seed="900-ton-test")
        neu = decode(out)
        pause = db(band_energie(neu, 0.3, 0.9, 2000, 8000)) - db(band_energie(sp.bett, 0.3, 0.9, 2000, 8000))
        spricht = db(band_energie(neu, 2.5, 4.5, 2000, 8000)) - db(band_energie(sp.bett, 2.5, 4.5, 2000, 8000))
        self.assertLess(abs(pause), 1.5, f"in der Pause kein Ducking ({pause:.1f} dB)")
        self.assertLess(spricht, pause - 1.5, f"unter der Stimme leiser ({spricht:.1f} dB)")

    def test_vorgabe_aus_config_und_geschichte(self):
        p = write(self.tmp / "plan-cfg.json", plan([(0.2, "pling", 0.5)], musik="kampf"))
        cfg = write(self.tmp / "config-x2.json", {"max_seconds": 59, "ton": {"geraeusche": "an", "musik": "an"}})
        r, out, _ = self.render("cfg", "--ton-plan", p, config=cfg)
        self.assertEqual(r.returncode, 0, r.stderr)
        info = self.ton_datei(out)
        self.assertEqual((info["variante"], info["musik"], info["musik_quelle"]), ("X2", "kampf", "Drehbuch"))
        # Standard ohne „ton“ in config.json: X1 (Geräusche an, Musik aus) – Wunsch des Besitzers
        r, out, _ = self.render("std", "--ton-plan", p)
        self.assertEqual(self.ton_datei(out)["variante"], "X1")
        # Stimmung aus der Geschichte („musik“) geht vor dem Vorschlag des Drehbuchs
        story = write(self.tmp / "900-ton-musik.json", dict(STORY, musik="weltraum"))
        r, out, _ = self.render("story", "--ton-plan", p, "--musik", "an", "--story", story)
        self.assertEqual(r.returncode, 0, r.stderr)
        info = self.ton_datei(out)
        self.assertEqual((info["musik"], info["musik_quelle"]), ("weltraum", "Geschichte"))

    def test_config_ton_tippfehler_gibt_warnung(self):
        """Unbekannte Werte im „ton“-Teil von config.json werden nicht still übergangen: WARNUNG und Standard."""
        p = write(self.tmp / "plan-tipp.json", plan([(0.2, "pling", 0.5)], musik="kampf"))
        for ton, meldung in (({"geraeusche": "an", "musik": "fröhlich"}, "„musik“: 'fröhlich' ist unbekannt"),
                             ({"geraeusche": "ja"}, "„geraeusche“: 'ja' ist unbekannt"),
                             ({"musik": "aus", "lautstaerke": 3}, "unbekannten Schlüssel „lautstaerke“"),
                             ("an", "„ton“ muss ein Objekt sein")):
            with self.subTest(ton=ton):
                cfg = write(self.tmp / "config-tipp.json", {"max_seconds": 59, "ton": ton})
                r, out, _ = self.render("tipp", "--ton-plan", p, config=cfg)
                self.assertEqual(r.returncode, 0, r.stderr)
                self.assertIn("WARNUNG: config-tipp.json:", r.stderr)
                self.assertIn(meldung, r.stderr)
                self.assertEqual(self.ton_datei(out)["variante"], "X1", "Standard: Geräusche an, keine Musik")

    def test_kuerzeres_video_als_der_film(self):
        """max_seconds kürzt den Nachlauf: Der Ton-Plan passt weiter zum Film (keine falsche WARNUNG), und ein
        Geräusch, das erst in der Schluss-Blende des kürzeren Videos anfinge, fällt weg und wird nicht gezählt."""
        p = write(self.tmp / "plan-kurz.json", plan([(0.2, "pling", 0.5), (5.0, "knall", 0.8)]))
        cfg = write(self.tmp / "config-kurz.json", {"max_seconds": 5.3, "ton": {"geraeusche": "an", "musik": "aus"}})
        r, out, _ = self.render("kurz", "--ton-plan", p, config=cfg)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertNotIn("Ton-Plan ist", r.stderr)
        self.assertIn("Video 5.30 s", r.stdout)
        info = self.ton_datei(out)
        self.assertEqual([c["geraeusch"] for c in info["liste"]], ["pling"])
        self.assertEqual(info["geraeusche"], 1)
        self.assertEqual(set(info["liste"][0]), {"t", "geraeusch", "variante", "pegel_db", "wortschutz_db",
                                                 "hoerbar_lu", "quelle"})
        # ein Plan für einen anderen Film: WARNUNG
        p = write(self.tmp / "plan-falsch.json", plan([(0.2, "pling", 0.5)], dauer=9.0))
        r, _, _ = self.render("falsch", "--ton-plan", p)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("WARNUNG: Der Ton-Plan ist 9.00 s lang, der Film 5.60 s", r.stderr)

    def test_fehler_sind_klar_und_ohne_video(self):
        p = write(self.tmp / "plan-f.json", plan([(0.2, "pling", 0.5)]))
        faelle = (
            (("--geraeusche", "an"), "fehlt das Drehbuch: --ton DREHBUCH"),
            (("--musik", "disco"), "--musik disco: erlaubt sind aus, an oder eine Stimmung"),
            (("--ton-plan", self.tmp / "fehlt.json"), "Ton-Plan"),
            (("--ton-plan", p, "--music", self.tmp / "stimme.wav"), "--music (fremde Musikdatei) geht nicht zusammen"),
        )
        for extra, meldung in faelle:
            with self.subTest(extra=extra):
                r, out, befehle = self.render("fehler", *extra)
                self.assertEqual(r.returncode, 1, r.stdout)
                self.assertIn(meldung, r.stderr)
                self.assertNotIn("Traceback", r.stderr)
                self.assertFalse(out.exists())
                self.assertEqual(befehle, [])
        # --ton braucht die Satzzeiten (wie beim Rendern)
        t = self.tmp
        r = subprocess.run([sys.executable, "-B", str(MAKE_VIDEO), "--story", str(t / "900-ton-test.json"), "--voice",
                            str(t / "stimme.wav"), "--film", str(t / "900-film.mp4"), "--captions", "mitte", "--out",
                            str(t / "ohne-zeiten.mp4"), "--ton", str(DEMO)], capture_output=True, text=True)
        self.assertEqual(r.returncode, 1)
        self.assertIn("--ton braucht die Satzzeiten", r.stderr)
        # nur mit --film
        r = subprocess.run([sys.executable, "-B", str(MAKE_VIDEO), "--story", str(t / "900-ton-test.json"), "--voice",
                            str(t / "stimme.wav"), "--gameplay", str(t / "900-film.mp4"), "--out",
                            str(t / "gp.mp4"), "--musik", "froehlich"], capture_output=True, text=True)
        self.assertEqual(r.returncode, 1)
        self.assertIn("geht nur mit --film", r.stderr)

    def test_ohne_numpy_klare_meldung(self):
        sperre = self.tmp / "ohne-numpy"
        sperre.mkdir(exist_ok=True)
        write(sperre / "numpy.py", "raise ImportError('numpy ist in diesem Test gesperrt')\n")
        p = write(self.tmp / "plan-n.json", plan([(0.2, "pling", 0.5)]))
        r, out, befehle = self.render("ohne-numpy", "--ton-plan", p, env={"PYTHONPATH": str(sperre)})
        self.assertEqual(r.returncode, 1)
        self.assertIn("fehlt numpy", r.stderr)
        self.assertIn("ohne diese Angaben wiederholen", r.stderr)
        self.assertIn("--geraeusche aus --musik aus", r.stderr)
        self.assertFalse(out.exists(), "nie ein Video ohne den gewünschten Ton (oder ohne Stimme)")
        # ohne eigenen Ton läuft alles wie immer – numpy wird dann gar nicht gebraucht
        r, out, _ = self.render("ohne-numpy-alt", env={"PYTHONPATH": str(sperre)})
        self.assertEqual(r.returncode, 0, r.stderr)
        # ausdrücklich X0 (der Rückfall, wenn numpy fehlt) braucht weder numpy noch node – auch mit --ton
        leer = self.tmp / "ohne-numpy-node"
        leer.mkdir(exist_ok=True)
        for prog in ("ffmpeg", "ffprobe"):
            if not (leer / prog).exists():
                (leer / prog).symlink_to(shutil.which(prog))
        r, out, _ = self.render("x0-ohne-numpy", "--ton", DEMO, "--geraeusche", "aus", "--musik", "aus",
                                env={"PYTHONPATH": str(sperre), "PATH": f"{self.tmp / 'bin'}{os.pathsep}{leer}"})
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertEqual(out.read_bytes(), self.alt[1].read_bytes(), "X0 = nur die Stimme, wie ohne eigenen Ton")
        self.assertEqual(self.ton_datei(out)["variante"], "X0")

    def test_ohne_node_klare_meldung(self):
        leer = self.tmp / "ohne-node"
        leer.mkdir(exist_ok=True)
        for prog in ("ffmpeg", "ffprobe"):
            if not (leer / prog).exists():
                (leer / prog).symlink_to(shutil.which(prog))
        r = subprocess.run([sys.executable, "-B", str(MAKE_VIDEO), "--story", str(self.tmp / "900-ton-test.json"),
                            "--voice", str(self.tmp / "stimme.wav"), "--zeiten", str(self.tmp / "900-zeiten.json"),
                            "--film", str(self.tmp / "900-film.mp4"), "--out", str(self.tmp / "ohne-node.mp4"),
                            "--ton", str(DEMO)], capture_output=True, text=True,
                           env=dict(os.environ, PATH=str(leer), PYTHONDONTWRITEBYTECODE="1"))
        self.assertEqual(r.returncode, 1, r.stdout)
        self.assertIn("Für --ton fehlt node", r.stderr)
        self.assertIn("npm ci", r.stderr)
        self.assertNotIn("SETUP.md", r.stderr)
        self.assertFalse((self.tmp / "ohne-node.mp4").exists())

    @unittest.skipUnless(shutil.which("node"), "node fehlt")
    def test_ohne_npm_pakete_klare_meldung(self):
        """node da, aber studio/anim/node_modules fehlt (npm ci nicht gelaufen): deutsche Meldung statt eines
        englischen „Interner Fehler“ – in einer Kopie von make_video.py mit leerem anim-Ordner."""
        kopie = self.tmp / "ohne-npm" / "studio"
        if not kopie.exists():
            (kopie / "anim").mkdir(parents=True)
            shutil.copy2(MAKE_VIDEO, kopie / "make_video.py")
            shutil.copytree(STUDIO / "ton", kopie / "ton", ignore=shutil.ignore_patterns("__pycache__"))
            shutil.copytree(STUDIO / "fonts", kopie / "fonts")
            (kopie / "anim" / "toene.cjs").write_text("throw new Error('darf nicht laufen')\n", encoding="utf-8")
        r = subprocess.run([sys.executable, "-B", str(kopie / "make_video.py"), "--story",
                            str(self.tmp / "900-ton-test.json"), "--voice", str(self.tmp / "stimme.wav"), "--zeiten",
                            str(self.tmp / "900-zeiten.json"), "--film", str(self.tmp / "900-film.mp4"), "--out",
                            str(self.tmp / "ohne-npm.mp4"), "--ton", str(DEMO), "--config",
                            str(self.tmp / "config.json")],
                           capture_output=True, text=True, env=dict(os.environ, PYTHONDONTWRITEBYTECODE="1"))
        self.assertEqual(r.returncode, 1, r.stdout)
        self.assertIn("cd studio/anim && npm ci", r.stderr)
        self.assertNotIn("Interner Fehler", r.stderr)
        self.assertFalse((self.tmp / "ohne-npm.mp4").exists())

    @unittest.skipUnless(HAVE_NODE and DEMO.is_file(), "node oder studio/anim/node_modules fehlen")
    def test_ton_mit_drehbuch(self):
        """--ton DREHBUCH: toene.cjs macht den Ton-Plan mit denselben Satzzeiten (hier das Demo-Drehbuch)."""
        saetze = ["Opas Kuchen kann fliegen.", "Mia traut ihren Augen nicht.",
                  "Dann niest Opa, und der Kuchen saust zum Fenster hinaus!", "Draußen landet er genau vor Mias Füßen.",
                  "Und Opa?", "Der backt schon den nächsten."]
        z, t = [], 0.03
        for i, s in enumerate(saetze):
            z.append({"nr": i + 1, "text": s, "start": round(t, 3), "ende": round(t + 0.06 * len(s), 3)})
            t += 0.06 * len(s) + 0.4
        dauer = round(z[-1]["ende"] + 0.1, 3)
        zeiten = write(self.tmp / "000-zeiten.json", {"saetze": z, "dauer": dauer})
        story = write(self.tmp / "000-demo.json", dict(STORY, text=" ".join(saetze)))
        stimme = self.tmp / "000-stimme.wav"
        film = self.tmp / "000-film.mp4"
        ffmpeg("-f", "lavfi", "-i", f"anullsrc=r=48000:cl=mono:d={dauer}", "-c:a", "pcm_s16le", stimme)
        ffmpeg("-f", "lavfi", "-i", f"color=c=0x808080:s=1080x1920:r=30:d={dauer + 0.6:.3f}", "-c:v", "libx264",
               "-preset", "ultrafast", "-pix_fmt", "yuv420p", film)
        out = self.tmp / "000-demo.mp4"
        r = subprocess.run([sys.executable, "-B", str(MAKE_VIDEO), "--story", str(story), "--voice", str(stimme),
                            "--zeiten", str(zeiten), "--film", str(film), "--out", str(out), "--ton", str(DEMO)],
                           capture_output=True, text=True, env=dict(os.environ, PYTHONDONTWRITEBYTECODE="1"),
                           timeout=300)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertNotIn("neuer als der Film", r.stderr)
        info = self.ton_datei(out)
        self.assertEqual(info["variante"], "X1")
        self.assertGreaterEqual(info["geraeusche"], 3)
        self.assertEqual(info["drehbuch"], str(DEMO))
        self.assertTrue(all(0 <= c["t"] < dauer + 0.6 for c in info["liste"]))
        self.assertTrue(any(c["quelle"].startswith("effekt:") for c in info["liste"]), info["liste"])
        # Drehbuch nach dem Rendern geändert (neuer als der Film): WARNUNG – die Geräusche passen sonst nicht mehr
        neu = self.tmp / "000-demo-neu.json"
        shutil.copy2(DEMO, neu)
        os.utime(neu, (film.stat().st_mtime + 60, film.stat().st_mtime + 60))
        r = subprocess.run([sys.executable, "-B", str(MAKE_VIDEO), "--story", str(story), "--voice", str(stimme),
                            "--zeiten", str(zeiten), "--film", str(film), "--out", str(self.tmp / "000-neu.mp4"),
                            "--ton", str(neu)], capture_output=True, text=True,
                           env=dict(os.environ, PYTHONDONTWRITEBYTECODE="1"), timeout=300)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("ist neuer als der Film", r.stderr)


if __name__ == "__main__":
    unittest.main(verbosity=2)
