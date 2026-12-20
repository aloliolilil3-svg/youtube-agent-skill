#!/usr/bin/env python3
"""Offline-Test für studio/ton/musik.py (eigene Hintergrundmusik, kein fremder Ton).

Aufruf (im Repository-Ordner):  python3 studio/tests/test_ton_musik.py

Prüft alle 7 Stimmungen: genaue Länge, gleiche Musik bei gleichem Seed (auch in einem neuen Prozess mit anderem
PYTHONHASHSEED), andere Melodie bei anderem Seed, Melodietöne in der Tonleiter, auf starken Zeiten (1 und 3)
Akkordtöne, Phrasen mit Schlusston (Ganzschluss auf dem Grundton), wiederholtes Motiv, meist Schritte statt
Sprünge, keine Anfänge bekannter Lieder (in jeder Tonart), festes Tempo im Raster, Aufbau (Vorspiel kurz, leiser
und dünner), keine Lautheitssprünge und keine Löcher, Spitzen höchstens -3 dBFS, etwa -20 LUFS, kein NaN, leises
Ende, wenig Energie im Sprachbereich 1–4 kHz, mäßige Stereobreite und die Rechenzeit (60 s Musik in unter 20 s
Rechenzeit). Mit ffmpeg wird die Lautheit zusätzlich mit ebur128 gemessen (sonst übersprungen). Die Befehlszeile
läuft echt; WAV und Prüfbild landen in einem Temp-Ordner.
"""
import hashlib
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import unittest
import wave
from pathlib import Path

import numpy as np

STUDIO = Path(__file__).resolve().parents[1]
TON = STUDIO / "ton"
SKRIPT = TON / "musik.py"
sys.dont_write_bytecode = True  # kein __pycache__ in studio/ton
sys.path.insert(0, str(TON))
try:
    import musik
finally:
    sys.path.remove(str(TON))

HAVE_FFMPEG = bool(shutil.which("ffmpeg"))
RATE = 48000
GRENZE = 10 ** (-3 / 20)  # -3 dBFS
SEEDS = ("008-moebel-haustier", "009-schwerkraft-dienstag", "a", "rryum-test-42")
DAUERN = (11.0, 23.4, 37.9, 58.2)


def kurz_dauer(stimmung):
    """Kurze, aber vollständige Stücke für die Klangtests (langsame Stimmungen etwas länger)."""
    return 16.0 if musik.STIMMUNGEN[stimmung]["tempo"][0] < 90 else 12.5


class MusikTest(unittest.TestCase):
    _klang = {}

    @classmethod
    def klang(cls, stimmung, dauer=None, seed="test"):
        dauer = dauer or kurz_dauer(stimmung)
        key = (stimmung, dauer, seed)
        if key not in cls._klang:
            cls._klang[key] = musik.erzeuge_musik(stimmung, dauer, seed)
        return cls._klang[key]

    # ------------------------------------------------------------ Klang
    def test_alle_stimmungen_klang(self):
        self.assertEqual(set(musik.NAMEN), {"froehlich", "gemuetlich", "spannend", "geheimnisvoll", "weltraum",
                                            "festlich", "kampf"})
        for stimmung in musik.NAMEN:
            with self.subTest(stimmung=stimmung):
                dauer = kurz_dauer(stimmung)
                y = self.klang(stimmung)
                self.assertEqual(y.shape, (round(dauer * RATE), 2))
                self.assertEqual(y.dtype, np.float32)
                self.assertTrue(np.isfinite(y).all(), "NaN oder unendlich im Klang")
                self.assertLessEqual(float(np.abs(y).max()), GRENZE)
                self.assertLessEqual(musik.echte_spitze(y), -3.0)          # auch zwischen den Abtastwerten
                self.assertAlmostEqual(musik.lautheit(y), -20.0, delta=0.5)
                # leiser Anfang ohne Knacken, leises Ende (Schlussakkord ausgeblendet)
                self.assertLess(float(np.abs(y[:24]).max()), 0.01)
                self.assertLess(float(np.abs(y[-480:]).max()), 1e-3)
                self.assertLess(float(np.abs(y[-1]).max()), 1e-4)
                rms = lambda a: float(np.sqrt(np.mean(a.astype(np.float64) ** 2)) + 1e-12)  # noqa: E731
                koerper = rms(y[RATE * 2:-RATE * 3])
                self.assertLess(20 * math.log10(rms(y[-int(0.25 * RATE):]) / koerper), -18)
                self.assertGreater(rms(y[-int(2.2 * RATE):-int(1.6 * RATE)]) / koerper, 0.25)  # Akkord klingt noch
                # Sprachbereich 1–4 kHz bleibt frei, mäßige Stereobreite
                mitte, seite = y.mean(axis=1), (y[:, 0] - y[:, 1]) / 2
                spek = np.abs(np.fft.rfft(mitte)) ** 2
                f = np.fft.rfftfreq(len(mitte), 1 / RATE)
                self.assertLess(spek[(f >= 1000) & (f < 4000)].sum() / spek.sum(), 0.05)
                self.assertLess(float((seite ** 2).sum() / (mitte ** 2).sum()), 0.4)

    def test_genaue_laenge(self):
        for i, dauer in enumerate((0.1, 0.5, 2.0, 3.3, 7.77, 19.99, 33.333)):
            stimmung = musik.NAMEN[i % len(musik.NAMEN)]
            with self.subTest(stimmung=stimmung, dauer=dauer):
                y = musik.erzeuge_musik(stimmung, dauer, "laenge")
                self.assertEqual(len(y), round(dauer * RATE))
                self.assertTrue(np.isfinite(y).all())
                self.assertLessEqual(float(np.abs(y).max()), GRENZE)
        for stimmung in musik.NAMEN:  # Plan: Takte + Ausklang ergeben genau die Dauer
            for dauer in (0.1, 0.3, 1.0, 4.0, 9.5) + DAUERN + (120.0,):
                p = musik.plan(stimmung, dauer, "laenge")
                ende = p.takte[-1].start + p.takte[-1].laenge
                self.assertAlmostEqual(ende, dauer, places=6)
                self.assertGreaterEqual(p.ausklang, min(dauer, 1.0) if dauer < 3 else 1.55)
                self.assertTrue(all(n.zeit < dauer for n in p.noten))

    def test_gleich_bei_gleichem_seed(self):
        a = musik.erzeuge_musik("festlich", 9.0, "008-moebel-haustier")
        b = musik.erzeuge_musik("festlich", 9.0, "008-moebel-haustier")
        self.assertTrue(np.array_equal(a, b))
        self.assertEqual(musik.noten("kampf", 20, "x"), musik.noten("kampf", 20, "x"))
        self.assertEqual(musik.noten("kampf", 20, 8), musik.noten("kampf", 20, "8"))  # Zahl = gleicher Text
        # neuer Prozess mit anderem PYTHONHASHSEED: genau dieselben Bytes (kein hash(), keine Uhrzeit)
        code = ("import sys, hashlib; sys.path.insert(0, sys.argv[1]); import musik; "
                "print(hashlib.sha256(musik.erzeuge_musik('festlich', 9.0, '008-moebel-haustier').tobytes())"
                ".hexdigest())")
        env = dict(os.environ, PYTHONHASHSEED="12345", PYTHONDONTWRITEBYTECODE="1")
        r = subprocess.run([sys.executable, "-B", "-c", code, str(TON)], capture_output=True, text=True, env=env,
                           timeout=300)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertEqual(r.stdout.strip(), hashlib.sha256(a.tobytes()).hexdigest())

    def test_anderer_seed_andere_melodie(self):
        for stimmung in musik.NAMEN:
            melodien = []
            for seed in SEEDS:
                p = musik.plan(stimmung, 30.0, seed)
                melodien.append(tuple((t, s, d, ton) for t, s, d, ton in p.melodie))
            with self.subTest(stimmung=stimmung):
                self.assertEqual(len(set(melodien)), len(SEEDS), "zwei Seeds mit gleicher Melodie")
                # nicht nur verschoben: die Intervallfolgen unterscheiden sich auch
                intervalle = {tuple(b[3] - a[3] for a, b in zip(m, m[1:])) for m in melodien}
                self.assertEqual(len(intervalle), len(SEEDS))
        a = self.klang("gemuetlich", 10.0, "eins")
        b = self.klang("gemuetlich", 10.0, "zwei")
        self.assertFalse(np.array_equal(a, b))

    # ------------------------------------------------------------ Musikregeln
    def plaene(self):
        for stimmung in musik.NAMEN:
            for seed in SEEDS:
                for dauer in DAUERN:
                    yield musik.plan(stimmung, dauer, seed)

    def test_tonleiter(self):
        for p in self.plaene():
            leiter = set(p.tonleiter)
            self.assertEqual(len(leiter), 7)
            for n in p.noten:
                if n.rolle != "schlagzeug":
                    self.assertIn(n.ton % 12, leiter, f"{p.stimmung}/{p.seed}: {n} nicht in {p.tonart}")
            for _t, _s, _d, ton in p.melodie:
                self.assertIn(ton % 12, leiter)

    def test_starke_zeiten_akkordtoene(self):
        gesamt = treffer = 0
        for p in self.plaene():
            for t, s, _d, ton in p.melodie:
                if s % 8 == 0:  # Zählzeit 1 und 3
                    gesamt += 1
                    treffer += ton % 12 in p.akkord_toene(p.akkord_bei(t, s))
            for _t, _s, _d, ton in p.melodie:  # Melodie im mittleren Bereich
                self.assertTrue(57 <= ton <= 86, (p.stimmung, ton))
        self.assertGreater(gesamt, 500)
        self.assertGreaterEqual(treffer / gesamt, 0.98)

    def test_phrasen_schluss_und_motiv(self):
        for p in self.plaene():
            mel = p.melodie
            # Schluss: letzter Melodieton = Grundton, im Schlusstakt, klingt bis zum Ende
            letzter = mel[-1]
            self.assertEqual(letzter[0], len(p.takte) - 1)
            self.assertEqual(letzter[3] % 12, p.grundton)
            schluss = [n for n in p.noten if n.rolle == "melodie" and n.zeit >= p.takte[-1].start - 1e-9]
            self.assertAlmostEqual(schluss[-1].zeit + schluss[-1].laenge, p.dauer, delta=0.06)
            flaeche = {n.ton % 12 for n in p.noten if n.rolle == "flaeche" and n.zeit >= p.takte[-1].start - 1e-9}
            self.assertEqual(flaeche, set(p.akkord_toene(0)))  # Schlussakkord = Tonika
            # jede Phrase endet im 4. Takt mit einem langen Akkordton; Ganzschluss (I) auf dem Grundton
            phrasen = {}
            mit_ab = {t.phrase for t in p.takte if t.teil in ("A", "B")}  # (die Kurzform hat keine Phrasen)
            for t in p.takte:
                if t.teil in ("A", "B", "schluss") and t.phrase in mit_ab:
                    phrasen.setdefault(t.phrase, []).append(t.nr)
            for nr, takte in phrasen.items():
                if len(takte) == 5:  # mit Schlussanhang: der Schlusstakt gehört zum Anhang
                    takte = takte[:4]
                    phrasen[nr] = takte
                self.assertEqual(len(takte), 4, (p.stimmung, p.seed, p.dauer))
                kad = [n for n in mel if n[0] == takte[3] and n[1] == 0]
                self.assertEqual(len(kad), 1, (p.stimmung, p.seed, nr))
                t, s, d, ton = kad[0]
                stufe = p.akkord_bei(t, s)
                self.assertIn(ton % 12, p.akkord_toene(stufe))
                self.assertTrue(d >= 8 or p.takte[t].teil == "schluss", (p.stimmung, d))
                if stufe == 0:
                    self.assertEqual(ton % 12, p.grundton)
            # Motiv: Nachsatz beginnt mit demselben Rhythmus wie der Vordersatz (Perioden A und B)
            reihe = sorted(phrasen)
            for a, b in zip(reihe, reihe[1:]):
                ta, tb = phrasen[a], phrasen[b]
                if p.takte[ta[0]].teil == p.takte[tb[0]].teil and a % 2 == 0:
                    ra = [(n[0] - ta[0], n[1], n[2]) for n in mel if n[0] in ta[:2]]
                    rb = [(n[0] - tb[0], n[1], n[2]) for n in mel if n[0] in tb[:2]]
                    self.assertEqual(ra, rb, (p.stimmung, p.seed, a, b))

    def test_schritte_statt_spruenge(self):
        schritte = gross = gesamt = tritonus = 0
        for p in self.plaene():
            mel = [m for m in p.melodie]
            for a, b in zip(mel, mel[1:]):
                if b[0] - a[0] > 1:
                    continue  # über eine Pause/Phrasengrenze hinweg
                iv = abs(b[3] - a[3])
                gesamt += 1
                schritte += iv <= 2
                gross += iv > 7
                tritonus += iv == 6
        self.assertGreater(gesamt, 3000)
        self.assertGreater(schritte / gesamt, 0.55)      # vor allem Schritte (Halb-/Ganzton) …
        self.assertLess(gross / gesamt, 0.03)            # … selten Sprünge über eine Quinte
        self.assertLess(tritonus / gesamt, 0.01)

    def test_keine_bekannten_lieder(self):
        """Kein Stück einer Melodie darf wie der Anfang eines bekannten Lieds klingen (in jeder Tonart)."""
        self.assertGreaterEqual(len(musik.BEKANNTE_LIEDER), 20)
        self.assertEqual(musik.bekanntes_lied([67, 69, 67, 65, 64, 65, 67]), "London Bridge")
        for name, text in musik.BEKANNTE_LIEDER.items():  # die Prüfung erkennt jedes Lied, auch versetzt/eingebettet
            toene = musik._liedtoene(text)
            self.assertGreaterEqual(len(toene), musik.SPERR_FENSTER, name)
            for k in (-7, -2, 0, 3, 5):
                with self.subTest(lied=name, versetzt=k):
                    self.assertIsNotNone(musik.bekanntes_lied([55, 57] + [x + k for x in toene] + [62]))
                    self.assertIsNotNone(musik.bekanntes_lied([x + k for x in toene[:musik.SPERR_ANFANG]]))
        self.assertIsNone(musik.bekanntes_lied([60, 62, 64, 62, 67, 65, 69, 67, 64, 65]))  # eine eigene Linie
        self.assertIsNone(musik.bekanntes_lied([60, 62, 64]))
        # Figuren zählen nur als Ganzes: Griegs „Morgenstimmung“ (G E D C D E G) in jeder Tonart – ihr Anfang allein
        # (G E D C D E, eine ganz normale Pentatonik-Wendung) nicht
        self.assertIn("Morgenstimmung", musik.BEKANNTE_FIGUREN)
        for k in (-7, 0, 2, 5):
            self.assertEqual(musik.bekanntes_lied([60 + k, 67 + k, 64 + k, 62 + k, 60 + k, 62 + k, 64 + k, 67 + k]),
                             "Morgenstimmung")
        self.assertIsNone(musik.bekanntes_lied([67, 64, 62, 60, 62, 64]))
        # Pläne, die vor dem 20.12.2026 genau diese Figur enthielten (Prüfung des Mischers), erfinden jetzt neu
        for stimmung, dauer, seed in (("festlich", 40.0, "review-18"), ("weltraum", 40.0, "review-26"),
                                      ("geheimnisvoll", 40.0, "review-4")):
            p = musik.plan(stimmung, dauer, seed)
            self.assertIsNone(musik.bekanntes_lied([m[3] for m in p.melodie]), (stimmung, seed))
        for stimmung in musik.NAMEN:
            for k in range(30):
                p = musik.plan(stimmung, (17.0, 31.0, 46.0)[k % 3], f"lied-{k}")
                with self.subTest(stimmung=stimmung, seed=k):
                    self.assertIsNone(musik.bekanntes_lied([m[3] for m in p.melodie]))

    def test_keine_tonketten(self):
        """Eigene Melodien: nie dreimal derselbe Ton hintereinander – so beginnen viele bekannte Kinder- und
        Weihnachtslieder (z. B. „Jingle Bells“, „O Tannenbaum“), die wir nicht nachmachen."""
        for stimmung in musik.NAMEN:
            for k in range(25):
                p = musik.plan(stimmung, (11.0, 29.0, 47.0, 64.0)[k % 4], f"kette-{k}")
                toene = [m[3] for m in p.melodie]
                for a, b, c in zip(toene, toene[1:], toene[2:]):
                    self.assertFalse(a == b == c, (stimmung, k, toene))

    def test_tempo_raster_und_aufbau(self):
        for p in self.plaene():
            st = musik.STIMMUNGEN[p.stimmung]
            lo, hi = st["tempo"]
            self.assertTrue(lo * 0.95 <= p.tempo <= hi * 1.05, (p.stimmung, p.tempo))
            takt_s = 16 * p.schritt
            for t in p.takte[:-1]:
                self.assertAlmostEqual(t.laenge, takt_s, places=9)
            swing = st["swing"]
            for n in p.noten:
                if n.rolle == "glanz" or n.zeit >= p.takte[-1].start - 0.01:
                    continue
                takt = min(int(n.zeit / takt_s + 1e-9), len(p.takte) - 1)
                rel = n.zeit - p.takte[takt].start
                gerade = round(rel / p.schritt) * p.schritt
                schlag = math.floor(rel / (4 * p.schritt) + 0.1)
                geswingt = (schlag + swing) * 4 * p.schritt
                self.assertLess(min(abs(rel - gerade), abs(rel - geswingt)), 0.009, (p.stimmung, n))
            # Aufbau: Vorspiel dünner als das Ende, Ausbau-Stufen steigen nie
            stufen = [t.ausbau for t in p.takte if t.teil in ("A", "B")]
            self.assertEqual(stufen, sorted(stufen))
            vorspiel = [t for t in p.takte if t.teil == "intro"]
            # Vorspiel höchstens 2 Takte – 3 nur, wenn es trotzdem kurz bleibt (unter der Stimme nicht ewig warten)
            self.assertTrue(len(vorspiel) <= 2 or 3 * takt_s <= musik.LANGES_VORSPIEL, (p.stimmung, p.dauer))
            if vorspiel and len(p.takte) >= 8:
                ende_v = vorspiel[-1].start + vorspiel[-1].laenge
                start_e = p.takte[-5].start
                vorn = {(n.rolle, n.instrument) for n in p.noten if n.zeit < ende_v - 0.01}
                hinten = {(n.rolle, n.instrument) for n in p.noten if start_e <= n.zeit < p.takte[-1].start}
                self.assertLess(len(vorn), len(hinten), (p.stimmung, vorn, hinten))
            for t, s, _d, _ton in p.melodie:  # im Vorspiel höchstens der Auftakt am Ende
                if p.takte[t].teil == "intro":
                    self.assertTrue(t == vorspiel[-1].nr and s >= 12, (p.stimmung, t, s))

    def test_keine_lautheitsspruenge(self):
        for stimmung in musik.NAMEN:
            with self.subTest(stimmung=stimmung):
                y = self.klang(stimmung, 30.0, "008-moebel-haustier")
                p = musik.plan(stimmung, 30.0, "008-moebel-haustier")
                kurz = musik.kurzzeit_lautheit(y, 3.0, 0.5)[:-6]  # 3-s-Fenster alle 0,5 s, ohne die Ausblende
                self.assertLess(float(np.abs(np.diff(kurz)).max()), 2.0)          # nirgends ein Sprung
                vorspiel = max([t.start + t.laenge for t in p.takte if t.teil == "intro"] or [0.0])
                koerper = kurz[int(math.ceil(vorspiel / 0.5)):]                   # Fenster ab Ende des Vorspiels
                erlaubt = 8.0 if stimmung == "spannend" else 6.0                  # spannend baut sich auf
                self.assertLess(float(koerper.max() - koerper.min()), erlaubt)
                self.assertLess(float(np.median(koerper) - kurz[0]), 5.0)         # Vorspiel nur etwas leiser
                self.assertLessEqual(musik.echte_spitze(y), -3.0)
                self.assertAlmostEqual(musik.lautheit(y), -20.0, delta=0.3)

    def test_keine_loecher(self):
        """Kein plötzliches Loch: der Pegel (20-ms-Fenster) fällt nie mehr als 15 dB unter seine Umgebung (±0,5 s)."""
        w = int(0.02 * RATE)
        for stimmung in musik.NAMEN:
            with self.subTest(stimmung=stimmung):
                y = self.klang(stimmung, 30.0, "008-moebel-haustier").astype(np.float64).mean(axis=1)
                nb = len(y) // w
                pegel = 10 * np.log10((y[:nb * w].reshape(nb, w) ** 2).mean(axis=1) + 1e-12)
                umgebung = np.median(np.lib.stride_tricks.sliding_window_view(np.pad(pegel, 25, mode="edge"), 51),
                                     axis=1)
                abstand = (pegel - umgebung)[25:-int(2.0 / 0.02)]  # ohne den Anfang und die Ausblende
                self.assertGreater(float(abstand.min()), -15.0, f"Loch bei {np.argmin(abstand) * 0.02 + 0.5:.2f} s")

    @unittest.skipUnless(HAVE_FFMPEG, "ffmpeg fehlt")
    def test_lautheit_mit_ffmpeg(self):
        tmp = Path(tempfile.mkdtemp(prefix="ton-musik-"))
        try:
            for stimmung in ("froehlich", "weltraum", "kampf"):
                with self.subTest(stimmung=stimmung):
                    datei = tmp / f"{stimmung}.wav"
                    musik.schreibe_wav(datei, self.klang(stimmung, 30.0, "008-moebel-haustier"))
                    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(datei), "-af",
                                        "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True,
                                       timeout=120)
                    zusammen = r.stderr.split("Summary:")[-1]
                    integ = float(re.search(r"I:\s+(-?[\d.]+) LUFS", zusammen).group(1))
                    spitze = float(re.search(r"Peak:\s+(-?[\d.]+|-inf) dBFS", zusammen).group(1))
                    self.assertAlmostEqual(integ, -20.0, delta=0.5)
                    self.assertLessEqual(spitze, -3.0)
        finally:
            shutil.rmtree(tmp, ignore_errors=True)

    def test_rechenzeit(self):
        start = time.process_time()
        y = musik.erzeuge_musik("kampf", 60.0, "rechenzeit")
        cpu = time.process_time() - start
        self.assertEqual(len(y), 60 * RATE)
        self.assertLess(cpu, 20.0, f"60 s Musik brauchten {cpu:.1f} s Rechenzeit")
        print(f"\n  (60 s Musik „kampf“: {cpu:.1f} s Rechenzeit)", file=sys.stderr)

    def test_falsche_eingaben(self):
        for stimmung, dauer in (("rock", 10), ("", 10), ("froehlich", 0), ("froehlich", -1),
                                ("froehlich", float("nan")), ("froehlich", 301), ("froehlich", "10")):
            with self.subTest(stimmung=stimmung, dauer=dauer):
                with self.assertRaises(ValueError):
                    musik.erzeuge_musik(stimmung, dauer, "x")

    # ------------------------------------------------------------ Befehlszeile
    def run_cli(self, *args):
        env = dict(os.environ, PYTHONDONTWRITEBYTECODE="1", PYTHONIOENCODING="utf-8")
        return subprocess.run([sys.executable, "-B", str(SKRIPT), *map(str, args)], capture_output=True, text=True,
                              encoding="utf-8", env=env, timeout=300)

    def test_befehlszeile(self):
        r = self.run_cli("--liste")
        self.assertEqual(r.returncode, 0, r.stderr)
        for name in musik.NAMEN:
            self.assertIn(name, r.stdout)
        tmp = Path(tempfile.mkdtemp(prefix="ton-musik-cli-"))
        try:
            wav, png = tmp / "unter" / "m.wav", tmp / "m.png"
            r = self.run_cli("--stimmung", "froehlich", "--dauer", "6.5", "--seed", "008-moebel-haustier",
                             "--out", wav, "--bild", png)
            self.assertEqual(r.returncode, 0, r.stderr)
            self.assertIn("Fertig:", r.stdout)
            self.assertIn("LUFS", r.stdout)
            with wave.open(str(wav)) as w:
                self.assertEqual((w.getnchannels(), w.getframerate(), w.getsampwidth(), w.getnframes()),
                                 (2, RATE, 2, round(6.5 * RATE)))
                daten = np.frombuffer(w.readframes(w.getnframes()), "<i2").reshape(-1, 2) / 32768.0
            ref = musik.erzeuge_musik("froehlich", 6.5, "008-moebel-haustier")
            self.assertLess(float(np.abs(daten - ref).max()), 2 / 32768)  # WAV = Programm-Ergebnis
            from PIL import Image
            with Image.open(png) as bild:
                self.assertEqual(bild.format, "PNG")
                self.assertGreater(bild.size[0], 1000)
                self.assertGreater(bild.size[1], 800)
            # nur das Bild geht auch
            r = self.run_cli("--stimmung", "weltraum", "--dauer", "5", "--bild", tmp / "w.png")
            self.assertEqual(r.returncode, 0, r.stderr)
            self.assertTrue((tmp / "w.png").is_file())
            self.assertFalse((tmp / "w.wav").exists())
        finally:
            shutil.rmtree(tmp, ignore_errors=True)
        for args, text in ((("--stimmung", "rock", "--dauer", "5", "--out", "x.wav"), "unbekannte Stimmung"),
                           (("--stimmung", "froehlich", "--dauer", "0", "--out", "x.wav"), "--dauer"),
                           (("--stimmung", "froehlich", "--dauer", "5", "--out", "x.mp3"), ".wav"),
                           (("--stimmung", "froehlich", "--dauer", "5"), "--out"),
                           ((), "--stimmung")):
            with self.subTest(args=args):
                r = self.run_cli(*args)
                self.assertEqual(r.returncode, 2, r.stdout + r.stderr)
                self.assertIn("Fehler:", r.stderr)
                self.assertIn(text, r.stderr)


if __name__ == "__main__":
    unittest.main(verbosity=2)
