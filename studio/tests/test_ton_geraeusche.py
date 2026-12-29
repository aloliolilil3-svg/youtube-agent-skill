#!/usr/bin/env python3
"""Test für studio/ton/geraeusche.py (eigene Geräusche, selbst berechnet – nichts aufgenommen, nichts geladen).

Aufruf (im Repository-Ordner):  python3 studio/tests/test_ton_geraeusche.py

Prüft: die Namen genau wie vereinbart, gleiche Eingabe = bitgleiches Ergebnis (auch in einem neuen Prozess
mit anderem Hash-Zufall), Form (n, 2) float32 mit 48000 Hz, Länge 0,08–2,5 s, Spitze -3 dBFS (±0,1 dB),
keine NaN, Anfang und Ende bei 0, kein Gleichanteil, Teppiche genau so lang wie bestellt (sanft ein- und
ausgeblendet oder nahtlos schleifbar), Varianten klingen anders, kinderfreundlicher Klang (kein Dröhnen
im Tiefbass, Bumm-Geräusche kurz, nichts Spitzes über 10 kHz, gezupfte Saiten ohne Knacks), die Spieluhr
erfindet eigene Melodien nach festen Regeln, Fehlermeldungen, die Lautheit, die Kommandozeile (--liste,
--alle, --name, --bild) und die Rechenzeit. Ohne Netz, ohne Schlüssel.
"""
import hashlib
import itertools
import json
import os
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
SKRIPT = STUDIO / "ton" / "geraeusche.py"
sys.dont_write_bytecode = True  # kein __pycache__ in studio/ton
sys.path.insert(0, str(SKRIPT.parent))
try:
    import geraeusche as g
finally:
    sys.path.remove(str(SKRIPT.parent))

# Vereinbarte Namen (gelten für alle Teile: Zuordnung, Engine, Mischer) – genau diese, in dieser Reihenfolge;
# „papier“ kam am 20.12.2026 dazu (Geschenk packt sich aus, Film 011), „ticken“ und „uhrschlag“ am selben Tag
# (die Zauberuhr, Film 012), „gackern“, „scheppern“ und „trippeln“ auch (Riesenhuhn, Hundenapf, Comic-Rennen, Film 013),
# „schnauben“ am 23.12.2026 (der Wolkenstier, Film 081), „kratzen“, „schnurren“ und „bellen“ am selben Tag (Film 076),
# „knusper“ ebenso (Film 085: der Biss in die Gurke)
EINZEL = ("wusch", "wusch_lang", "pling", "muenze", "glitzer", "schimmer", "magie", "blitz_zing", "puff", "plopp",
          "blasen", "platsch", "tropfen", "klirr", "kaelte", "rauch", "wind", "noten", "feuerwerk", "regenbogen",
          "boing", "fallen", "plumps", "knall", "donner", "aufladen", "schockwelle", "strahl", "stein", "schweben",
          "tuer", "tada", "hui", "wackeln", "herz", "zisch", "papier", "ticken", "uhrschlag", "gackern", "scheppern",
          "trippeln", "schnauben", "kratzen", "schnurren", "bellen", "knusper",
          "bonk", "bumm", "fehler", "gong", "affe", "bruellen",   # Sagen-Serien 093/094, 23.12.2026
          "kichern",   # Serien 093, 094 und 104, 24.12.2026
          "pfiff", "pfiff_echo", "pfiff_leise", "pfiff_welle", "pfiff_luft", "herzschlag", "knarren", "licht_aus", "tiefdroehn",   # Film 095, 23.12.2026
          "gebruell", "gebruell_lang", "gebruell_kurz", "monster_knurren", "monster_lachen", "monster_jaulen", "klinge", "riss", "muenzregen", "muenze_dreht", "kasse", "klingeln",
          "silbon", "silbon_fern", "silbon_nah", "knurren", "winseln", "knochen", "riegel", "koerner", "absatz", "schrecken", "klopfen", "hauch", "weinen", "schere", "fluestern", "stuhl_rueckt", "hexenhaus", "eisenzaehne", "altern", "nasse_schritte", "weinen_nah", "kobold", "krallen", "banshee", "kamm", "riesenkatze", "riesenschnurren", "stricknadeln")   # Legenden der Welt, 24.12.2026
#   # Film 096, 23.12.2026
TEPPICHE = ("regen_teppich", "wind_teppich", "weltraum_teppich", "schnee_teppich", "grusel_teppich", "grillen_teppich", "indien_teppich", "karibik_teppich", "brasilien_teppich", "italien_teppich", "china_teppich", "frankreich_teppich", "aegypten_teppich", "polen_teppich", "ungarn_teppich", "deutschland_teppich", "rumaenien_teppich", "albanien_teppich", "galicien_teppich", "tuerkei_teppich", "norwegen_teppich", "schottland_teppich", "korea_teppich", "vietnam_teppich")
RATE = 48000
SPITZE = 10 ** (-3 / 20)


def db(x):
    return 20 * np.log10(float(np.max(np.abs(x))))


def fingerabdruck(x):
    return hashlib.sha256(np.ascontiguousarray(x).tobytes()).hexdigest()


def spektrum(x):
    """Leistung je Frequenz (Hz) des Mono-Mixes."""
    m = np.asarray(x, dtype=float).mean(axis=1) if np.ndim(x) == 2 else np.asarray(x, dtype=float)
    return np.fft.rfftfreq(len(m), 1 / RATE), np.abs(np.fft.rfft(m)) ** 2


def nur_band(x, unten=0.0, oben=RATE / 2):
    """Mono-Mix, nur die Frequenzen von unten bis oben (Hz) – ideal gefiltert per FFT."""
    m = np.asarray(x, dtype=float).mean(axis=1) if np.ndim(x) == 2 else np.asarray(x, dtype=float)
    nfft = 1 << int(np.ceil(np.log2(len(m) + RATE)))
    f = np.fft.rfftfreq(nfft, 1 / RATE)
    return np.fft.irfft(np.fft.rfft(m, nfft) * ((f >= unten) & (f < oben)), nfft)[:len(m)]


def alle_varianten(varianten=(0, 1, 2)):
    """Jedes Geräusch in mehreren Varianten (Teppiche 6 s) als Liste (name, variante, signal)."""
    return [(name, v, g.erzeuge_teppich(name, 6.0, v) if name in TEPPICHE else g.erzeuge(name, v))
            for name in EINZEL + TEPPICHE for v in varianten]


class NamenTest(unittest.TestCase):
    def test_namen_wie_vereinbart(self):
        self.assertEqual(list(g.NAMEN), list(EINZEL + TEPPICHE))
        self.assertEqual(g.EINZEL, EINZEL)
        self.assertEqual(g.TEPPICHE, TEPPICHE)
        for name, beschreibung in g.NAMEN.items():
            self.assertRegex(name, r"^[a-z_]+$")
            self.assertIsInstance(beschreibung, str)
            self.assertGreater(len(beschreibung), 5, name)
        self.assertEqual(g.RATE, RATE)
        self.assertTrue(g.MUSIKALISCH <= set(EINZEL))

    def test_fehler(self):
        with self.assertRaisesRegex(ValueError, "Unbekanntes Geräusch"):
            g.erzeuge("jingle")
        with self.assertRaisesRegex(ValueError, "erzeuge_teppich"):
            g.erzeuge("regen_teppich")
        with self.assertRaisesRegex(ValueError, "Einzelgeräusch"):
            g.erzeuge_teppich("pling", 2.0)
        for dauer in (0, -1, float("nan"), float("inf"), 0.05, 601):
            with self.subTest(dauer=dauer), self.assertRaisesRegex(ValueError, "Teppich-Dauer"):
                g.erzeuge_teppich("regen_teppich", dauer)
        with self.assertRaises(TypeError):
            g.erzeuge("pling", 1.5)
        self.assertEqual(g.treffpunkt("wind_teppich"), 0.0)


class EinzelTest(unittest.TestCase):
    def test_form_spitze_raender(self):
        for name in EINZEL:
            with self.subTest(name=name):
                x = g.erzeuge(name)
                self.assertEqual(x.dtype, np.float32)
                self.assertEqual(x.ndim, 2)
                self.assertEqual(x.shape[1], 2)
                self.assertTrue(0.08 <= len(x) / RATE <= g.LANGE.get(name, 2.5), len(x) / RATE)
                self.assertTrue(np.isfinite(x).all())
                self.assertAlmostEqual(db(x), -3.0, delta=0.1)
                self.assertLess(np.abs(x[0]).max(), 1e-4)        # beginnt bei 0
                self.assertLess(np.abs(x[-1]).max(), 1e-4)       # endet bei 0
                self.assertLess(np.abs(np.diff(x[:6], axis=0)).max(), 0.05)   # weicher Einsatz, kein Knacks
                self.assertLess(np.abs(np.diff(x[-6:], axis=0)).max(), 0.05)
                self.assertLess(np.abs(x.mean(axis=0)).max(), 0.005)          # kein Gleichanteil
                self.assertTrue(0.0 <= g.treffpunkt(name) <= len(x) / RATE)
                self.assertTrue(-40.0 < g.lautheit(x) < 0.0)

    def test_varianten_unterscheiden_sich(self):
        for name in EINZEL:
            with self.subTest(name=name):
                a, b, c = (g.erzeuge(name, v) for v in (0, 1, 2))
                self.assertFalse(len(a) == len(b) and np.array_equal(a, b))
                self.assertFalse(len(b) == len(c) and np.array_equal(b, c))
                for v, x in ((1, b), (2, c)):
                    self.assertAlmostEqual(db(x), -3.0, delta=0.1)
                    self.assertTrue(0.08 <= len(x) / RATE <= g.LANGE.get(name, 2.5))
                    self.assertLess(np.abs(x[[0, -1]]).max(), 1e-4)
        # negative und sehr große Varianten gehen auch
        self.assertEqual(g.erzeuge("pling", -3).shape[1], 2)
        self.assertEqual(g.erzeuge("pling", 10 ** 12).shape[1], 2)

    def test_ergebnis_ist_eine_kopie(self):
        x = g.erzeuge("plopp")
        x[:] = 0
        self.assertAlmostEqual(db(g.erzeuge("plopp")), -3.0, delta=0.1)


class KinderfreundlichTest(unittest.TestCase):
    """Weich, warm, nichts Schrilles: Messungen, die die Fehler alter Fassungen gefunden hätten."""

    @classmethod
    def setUpClass(cls):
        cls.alle = alle_varianten()   # einmal rechnen, in mehreren Tests prüfen

    def test_kein_droehnen_im_tiefbass(self):
        # unter 60 Hz hört man am Handy nichts – dort darf kaum Energie liegen (alte Schockwelle: 70 %)
        for name, v, x in self.alle:
            with self.subTest(name=name, variante=v):
                f, p = spektrum(x)
                self.assertLess(p[(f > 20) & (f < 60)].sum() / p[f > 20].sum(), 0.2)

    def test_bumm_geraeusche_sind_kurz(self):
        # Bumm-Geräusche weich und begrenzt: der Tiefbass (< 150 Hz) ist nach 0,7 s mindestens 40 dB leiser
        for name in ("knall", "plumps", "schockwelle", "blitz_zing", "platsch"):
            for v in (0, 1, 2):
                with self.subTest(name=name, variante=v):
                    x = g.erzeuge(name, v)
                    tief = nur_band(x, 0.0, 150.0)
                    rest = np.abs(tief[int(0.7 * RATE):])
                    if len(rest):
                        self.assertLess(20 * np.log10(rest.max() / np.abs(x).max() + 1e-12), -40.0)

    def test_nichts_spitzes_ueber_10_khz(self):
        # kaum Energie über 10 kHz und keine spitzen Knackser dort (alte Harfe und altes Eis: -18 dB)
        for name, v, x in self.alle:
            with self.subTest(name=name, variante=v):
                f, p = spektrum(x)
                self.assertLess(p[f > 10000].sum() / p[f > 20].sum(), 0.01)
                hoch = nur_band(x, 10000.0)
                self.assertLess(20 * np.log10(np.abs(hoch).max() / np.abs(x).max() + 1e-12), -20.0)

    def test_gezupfte_saite_ohne_knacks(self):
        # Karplus-Strong: die Schleife muss beim ersten Umlauf nahtlos weiterlaufen (alter Fehler: bis -10 dB)
        for midi in (48, 55, 60, 64, 67, 72, 76, 79, 84):
            for samen in range(3):
                with self.subTest(midi=midi, samen=samen):
                    s = g._zupfen(np.random.default_rng(samen), g._hz(midi), 1.0, t60=1.5, hell=0.45)
                    hoch = nur_band(s, 10000.0)[:int(0.03 * RATE)]
                    self.assertLess(20 * np.log10(np.abs(hoch).max() / np.abs(s).max()), -18.0)

    def test_spieluhr_erfindet_eigene_melodien(self):
        # Regeln gegen bekannte Lieder: nur C-Dur-Pentatonik C5–C7, keine Tonwiederholung, kein Hin-und-Her
        # (A-B-A), keine großen Sprünge, mindestens 4 verschiedene Töne, Schluss auf C; Varianten verschieden
        melodien = set()
        for v in range(60):
            with self.subTest(variante=v):
                m = g._melodie(g._kontext("noten", v).rng)
                self.assertEqual(len(m), 6)
                self.assertTrue(all(72 <= t <= 96 and t % 12 in (0, 2, 4, 7, 9) for t in m), m)
                self.assertTrue(all(a != b for a, b in itertools.pairwise(m)), m)
                self.assertTrue(all(a != c for a, c in zip(m, m[2:])), m)
                self.assertTrue(all(abs(b - a) <= 8 for a, b in itertools.pairwise(m)), m)  # ≤ 3 Leitertöne
                self.assertGreaterEqual(len(set(m)), 4)
                self.assertEqual(m[-1] % 12, 0)
                melodien.add(tuple(m))
        self.assertGreater(len(melodien), 40)


class UhrTest(unittest.TestCase):
    """„ticken“ und „uhrschlag“ (dazu am 20.12.2026 für Film 012, die Zauberuhr)."""

    @staticmethod
    def schlaege(x, schwelle=0.3, verschmelzen=0.1):
        """Zeitpunkte (s), an denen die Hüllkurve (5 ms) über schwelle × Spitze steigt – je Schlag einer. Ein Schlag
        ist ein kleines Bündel aus Klicks und Klang (Hemmung, Gehäuse); was innerhalb von „verschmelzen“ Sekunden nach
        einem Anstieg noch einmal über die Schwelle geht, hört man als denselben Schlag."""
        h = np.abs(np.asarray(x, dtype=float)).max(axis=1)
        b = int(0.005 * RATE)
        h = np.convolve(h, np.ones(b) / b, mode="same")
        oben = h > schwelle * h.max()
        out = []
        for t in (i / RATE for i in np.flatnonzero(oben[1:] & ~oben[:-1]) + 1):
            if not out or t - out[-1] > verschmelzen:
                out.append(t)
        return out

    def test_ticken_kurz_und_klar(self):
        # jeder Schlag ist nach 40 ms leise (unter 15 % der Spitze): ein klares „tick“ statt eines Dröhnens –
        # so bleibt der Takt auch unter der Stimme hörbar und verschwimmt nicht
        for v in range(8):
            with self.subTest(variante=v):
                x = g.erzeuge("ticken", v)
                h = np.abs(np.asarray(x, dtype=float)).max(axis=1)
                b = int(0.005 * RATE)
                h = np.convolve(h, np.ones(b) / b, mode="same")
                for t0 in self.schlaege(x):
                    i = int((t0 + 0.04) * RATE)
                    self.assertLess(h[i:i + int(0.4 * RATE)].max(), 0.15 * h.max(), f"Schlag bei {t0:.3f} s")

    def test_ticken_zwei_schlaege_genau_im_takt(self):
        # genau Tick und Tack, eine halbe Sekunde auseinander – in jeder Variante, damit Geräusche im Abstand von
        # 1 s einen gleichmäßigen Takt ergeben; der Treffpunkt liegt auf dem Tick, das Tack ist tiefer
        for v in range(8):
            with self.subTest(variante=v):
                x = g.erzeuge("ticken", v)
                s = self.schlaege(x)
                self.assertEqual(len(s), 2, s)
                self.assertAlmostEqual(s[1] - s[0], g.TICK_ABSTAND, delta=0.004)
                self.assertAlmostEqual(s[0], g.treffpunkt("ticken", v), delta=0.006)
                self.assertLess(len(x) / RATE, 0.8)   # kurz: endet vor dem nächsten Takt-Geräusch
                schwerpunkt = []
                for t0 in s:
                    f, p = spektrum(x[int(t0 * RATE):int((t0 + 0.05) * RATE)])
                    schwerpunkt.append(float((f * p).sum() / p.sum()))
                self.assertLess(schwerpunkt[1], schwerpunkt[0])

    def test_uhrschlag_gestimmt_und_warm(self):
        # Grundton G4 (392 Hz), Varianten höchstens ±6 Cent daneben (plus FFT-Raster); weich angeschlagen,
        # langer Nachklang, nichts unter 100 Hz (kein Gong-Dröhnen)
        for v in range(4):
            with self.subTest(variante=v):
                x = g.erzeuge("uhrschlag", v)
                f, p = spektrum(x[:RATE])
                band = (f > 300) & (f < 500)
                spitze = float(f[band][np.argmax(p[band])])
                self.assertLess(abs(1200 * np.log2(spitze / 392.0)), 12.0)
                self.assertLess(p[(f > 20) & (f < 100)].sum() / p[f > 20].sum(), 0.01)
                h = np.abs(np.asarray(x, dtype=float)).max(axis=1)
                self.assertGreater(h[int(1.0 * RATE):int(1.1 * RATE)].max(), 0.05 * h.max())   # klingt nach
        self.assertIn("uhrschlag", g.MUSIKALISCH)
        self.assertNotIn("ticken", g.MUSIKALISCH)


class Film013Test(unittest.TestCase):
    """„gackern“, „scheppern“ und „trippeln“ (dazu am 20.12.2026 für Film 013: Riesenhuhn, Hundenapf, Comic-Rennen)."""

    @staticmethod
    def einsaetze(x, schwelle=0.25, ruhe=0.03):
        """Zeitpunkte (s), an denen die Hüllkurve (3 ms) über schwelle × Spitze steigt, nachdem sie mindestens
        ruhe Sekunden darunter lag – je Silbe, Aufschlag oder Schritt einer."""
        h = np.abs(np.asarray(x, dtype=float)).max(axis=1)
        b = int(0.003 * RATE)
        h = np.convolve(h, np.ones(b) / b, mode="same")
        oben = h > schwelle * h.max()
        zeiten, zuletzt = [], -1.0
        for i in np.flatnonzero(oben):
            t = i / RATE
            if t - zuletzt > ruhe and (not zeiten or not oben[max(0, i - int(ruhe * RATE)):i].any()):
                zeiten.append(t)
            zuletzt = t
        return zeiten

    def test_gackern_silben_wie_ein_huhn(self):
        # vier Silben „Bok – bok – ba-GAAK“: das GAAK zuletzt, am längsten und am lautesten; Klang im Bereich einer
        # Stimme (Schwerpunkt 500–2500 Hz), Grundton nicht unter 300 Hz (kein Brummen), kein Kreischen über 6 kHz
        for v in range(4):
            with self.subTest(variante=v):
                x = g.erzeuge("gackern", v)
                s = self.einsaetze(x, 0.2, 0.05)
                self.assertGreaterEqual(len(s), 3, s)
                self.assertLessEqual(len(s), 5, s)
                h = np.abs(np.asarray(x, dtype=float)).max(axis=1)
                self.assertGreater(h[int(s[-1] * RATE):].max(), 0.95 * h.max())   # das GAAK ist am lautesten
                f, p = spektrum(x)
                schwerpunkt = float((f * p).sum() / p.sum())
                self.assertTrue(500 < schwerpunkt < 2500, schwerpunkt)
                self.assertLess(p[(f > 20) & (f < 300)].sum() / p[f > 20].sum(), 0.05)
                self.assertLess(p[f > 6000].sum() / p[f > 20].sum(), 0.01)
                self.assertAlmostEqual(g.treffpunkt("gackern", v), s[0], delta=0.02)

    def test_scheppern_klong_dann_immer_schneller(self):
        # der erste Aufschlag ist am lautesten und kommt gleich am Anfang (Treffpunkt 0); danach springt der Napf noch
        # mehrmals auf – im Klirren über 4 kHz mindestens vier weitere Stöße, die immer dichter kommen; die Eigentöne
        # klingen metallisch nach, aber nichts Schrilles über 6 kHz
        for v in range(4):
            with self.subTest(variante=v):
                x = g.erzeuge("scheppern", v)
                h = np.abs(np.asarray(x, dtype=float)).max(axis=1)
                self.assertGreater(h[:int(0.02 * RATE)].max(), 0.95 * h.max())
                klirr = np.abs(nur_band(x, 4000.0))
                klirr = np.convolve(klirr, np.ones(96) / 96, mode="same")
                oben = klirr > 0.15 * klirr.max()
                stoesse = []
                for i in np.flatnonzero(oben[1:] & ~oben[:-1]) + 1:
                    if 0.1 < i / RATE < 0.8 and (not stoesse or i / RATE - stoesse[-1] > 0.008):
                        stoesse.append(i / RATE)
                self.assertGreaterEqual(len(stoesse), 4, stoesse)
                abstaende = np.diff(stoesse)
                halb = len(abstaende) // 2
                self.assertLess(abstaende[halb:].mean(), abstaende[:halb].mean())
                self.assertGreater(h[int(0.8 * RATE):int(0.9 * RATE)].max(), 0.02 * h.max())   # klingt nach
                f, p = spektrum(x)
                self.assertLess(p[f > 6000].sum() / p[f > 20].sum(), 0.01)
                self.assertEqual(g.treffpunkt("scheppern", v), 0.0)

    def test_trippeln_gleichmaessige_schnelle_schritte(self):
        # elf Schritte, 8–13 pro Sekunde, fast gleichmäßig; erst lauter, dann leiser
        for v in range(4):
            with self.subTest(variante=v):
                x = g.erzeuge("trippeln", v)
                s = self.einsaetze(x, 0.2, 0.03)
                self.assertEqual(len(s), 11, s)
                tempo = (len(s) - 1) / (s[-1] - s[0])
                self.assertTrue(8.0 <= tempo <= 13.0, tempo)
                self.assertLess(np.std(np.diff(s[3:])), 0.01)
                h = np.abs(np.asarray(x, dtype=float)).max(axis=1)
                mitte = h[int(s[4] * RATE):int(s[7] * RATE)].max()
                self.assertGreater(mitte, h[int(s[-1] * RATE):].max())
                self.assertLess(s[0], 0.01)


class Film081Test(unittest.TestCase):
    """„schnauben“ (dazu am 23.12.2026 für Film 081: der Wolkenstier schnaubt)."""

    def test_schnauben_zwei_tiefe_weiche_luftstoesse(self):
        # zwei Luftstöße „pfff – PFFFH“: der erste gleich am Anfang (dort liegt der Treffpunkt), der zweite 0,2–0,45 s
        # später und kräftiger, dazwischen eine deutliche Lücke; tiefer, weicher Klang (Schwerpunkt unter 1,1 kHz,
        # mindestens 40 % unter 400 Hz), trotzdem auf dem Handy hörbar (mindestens 8 % zwischen 1 und 4 kHz), nichts
        # Spitzes über 6 kHz; nach 1 s fast vorbei
        for v in range(4):
            with self.subTest(variante=v):
                x = g.erzeuge("schnauben", v)
                h = np.abs(np.asarray(x, dtype=float)).max(axis=1)
                b = int(0.02 * RATE)
                h = np.convolve(h, np.ones(b) / b, mode="same")
                grenze = int(0.2 * RATE)
                s1 = int(np.argmax(h[:grenze]))
                s2 = grenze + int(np.argmax(h[grenze:]))
                self.assertLess(s1 / RATE, 0.08)
                self.assertTrue(0.2 <= (s2 - s1) / RATE <= 0.45, (s2 - s1) / RATE)
                self.assertLess(h[s1], 0.9 * h[s2], "der zweite Stoß ist kräftiger")
                self.assertLess(h[s1:s2].min(), 0.4 * h[s1], "Lücke zwischen den Stößen")
                self.assertAlmostEqual(g.treffpunkt("schnauben", v), s1 / RATE, delta=0.06)
                f, p = spektrum(x)
                gesamt = p[f > 20].sum()
                self.assertLess(float((f * p).sum() / p.sum()), 1100.0)
                self.assertGreater(p[(f > 20) & (f < 400)].sum() / gesamt, 0.4)
                self.assertGreater(p[(f >= 1000) & (f < 4000)].sum() / gesamt, 0.08)
                self.assertLess(p[f > 6000].sum() / gesamt, 0.01)
                self.assertLess(h[int(1.0 * RATE):].max(initial=0.0), 0.15 * h.max())
        self.assertNotIn("schnauben", g.MUSIKALISCH)


class Film076Test(unittest.TestCase):
    """„kratzen“, „schnurren“ und „bellen“ (dazu am 23.12.2026: der Mond am Schornstein, Film 076; Hunde)."""

    @staticmethod
    def huelle(x, fenster=0.02):
        b = int(fenster * RATE)
        return np.convolve(np.abs(np.asarray(x, dtype=float)).max(axis=1), np.ones(b) / b, mode="same")

    @staticmethod
    def anteil(x, unten, oben):
        f, p = spektrum(x)
        return float(p[(f >= unten) & (f < oben)].sum() / p[f > 20].sum())

    def test_kratzen_drei_striche_ohne_kreischen(self):
        # drei Bürstenstriche mit deutlichen Lücken, gut auf dem Handy hörbar (über die Hälfte zwischen 500 und
        # 4000 Hz), nichts Schrilles darüber, kein Rumpeln darunter
        for v in range(4):
            with self.subTest(variante=v):
                x = g.erzeuge("kratzen", v)
                h = self.huelle(x, 0.03)
                an = h > 0.28 * h.max()
                starts = np.flatnonzero(np.diff(an.astype(int)) == 1) / RATE
                gruppen = [s for i, s in enumerate(starts) if i == 0 or s - starts[i - 1] > 0.12]
                self.assertEqual(len(gruppen), 3, starts)
                self.assertTrue(all(0.18 <= d <= 0.3 for d in np.diff(gruppen)), gruppen)
                self.assertGreater(self.anteil(x, 500, 4000), 0.5)
                self.assertLess(self.anteil(x, 5000, RATE / 2), 0.02)
                self.assertLess(self.anteil(x, 20, 100), 0.03)
                self.assertTrue(0.6 <= len(x) / RATE <= 0.95, len(x) / RATE)

    def test_schnurren_tief_weich_im_schnellen_takt(self):
        # zwei Atemzüge (kurze Pause dazwischen), 20–32 Tupfer pro Sekunde, tief und weich – aber mit genug Klang über
        # 150 Hz, damit ein Handy-Lautsprecher es zeigt
        for v in range(4):
            with self.subTest(variante=v):
                x = g.erzeuge("schnurren", v)
                h = self.huelle(x, 0.004)
                h = h - np.convolve(h, np.ones(9600) / 9600, mode="same")
                mitte = h[int(1.2 * RATE):int(1.7 * RATE)] * np.hanning(int(1.7 * RATE) - int(1.2 * RATE))
                f = np.fft.rfftfreq(len(mitte) * 8, 1 / RATE)
                s = np.abs(np.fft.rfft(mitte, len(mitte) * 8))
                takt = f[(f > 10) & (f < 60)][np.argmax(s[(f > 10) & (f < 60)])]
                self.assertTrue(20 <= takt <= 32, takt)
                breit = self.huelle(x, 0.08)
                self.assertLess(breit[int(0.6 * RATE):int(1.15 * RATE)].min(), 0.25 * breit.max(), "Pause zwischen Ein und Aus")
                self.assertGreater(self.anteil(x, 150, 1000), 0.35)
                self.assertLess(self.anteil(x, 1200, RATE / 2), 0.02)
                self.assertTrue(1.6 <= len(x) / RATE <= 2.4)

    def test_bellen_zwei_freundliche_wuffs(self):
        # „Wuff – wuff!“: zwei kurze Beller, der zweite kräftiger; Stimme eines kleinen Hundes (Grundton 280–650 Hz),
        # nichts Bedrohliches (kaum etwas unter 100 Hz) und nichts Schrilles
        for v in range(4):
            with self.subTest(variante=v):
                x = g.erzeuge("bellen", v)
                h = self.huelle(x)
                erster, zweiter = h[:int(0.2 * RATE)].max(), h[int(0.22 * RATE):].max()
                self.assertGreater(zweiter, erster)
                self.assertLess(h[int(0.16 * RATE):int(0.24 * RATE)].min(), 0.35 * erster)
                self.assertGreater(self.anteil(x, 250, 3000), 0.7)
                self.assertLess(self.anteil(x, 20, 100), 0.06)
                self.assertLess(self.anteil(x, 5000, RATE / 2), 0.02)
                self.assertTrue(0.5 <= len(x) / RATE <= 0.8)

    def test_knusper_ein_knack_dann_kauen(self):
        # Film 085: der Biss kommt sofort (Treffpunkt ganz vorn), danach Knackser, die verklingen; nach 0,3 s einmal Kauen,
        # leiser als der Biss; hell und saftig (vor allem 500–4000 Hz), nicht spitz, kein Rumpeln
        for v in range(4):
            with self.subTest(variante=v):
                x = g.erzeuge("knusper", v)
                h = self.huelle(x, 0.01)
                self.assertLess(g.treffpunkt("knusper", v), 0.01)
                biss, pause, kauen = h[:int(0.08 * RATE)].max(), h[int(0.22 * RATE):int(0.26 * RATE)].max(), h[int(0.28 * RATE):].max()
                self.assertLess(pause, 0.25 * biss)
                self.assertGreater(kauen, 2 * pause)
                self.assertLess(kauen, 0.75 * biss)
                self.assertGreater(self.anteil(x, 500, 4000), 0.75)
                self.assertLess(self.anteil(x, 6000, RATE / 2), 0.03)
                self.assertLess(self.anteil(x, 20, 150), 0.02)
                self.assertTrue(0.45 <= len(x) / RATE <= 0.65, len(x) / RATE)


class TeppichTest(unittest.TestCase):
    def test_laenge_blende_spitze(self):
        for name in TEPPICHE:
            for dauer in (0.1, 0.37, 3.0, 12.25):
                with self.subTest(name=name, dauer=dauer):
                    x = g.erzeuge_teppich(name, dauer)
                    self.assertEqual(x.shape, (round(dauer * RATE), 2))
                    self.assertEqual(x.dtype, np.float32)
                    self.assertTrue(np.isfinite(x).all())
                    self.assertAlmostEqual(db(x), -3.0, delta=0.1)
                    self.assertLess(np.abs(x[[0, -1]]).max(), 1e-4)
                    self.assertLess(np.abs(x.mean(axis=0)).max(), 0.005)
                    if dauer >= 3:  # sanft eingeblendet: die ersten 20 ms viel leiser als die Mitte
                        anfang = np.sqrt(np.mean(x[:960].astype(float) ** 2))
                        mitte = np.sqrt(np.mean(x[len(x) // 3:2 * len(x) // 3].astype(float) ** 2))
                        self.assertLess(anfang, 0.1 * mitte)

    def test_nahtlos_schleifbar(self):
        for name in TEPPICHE:
            with self.subTest(name=name):
                x = g.erzeuge_teppich(name, 5.0, nahtlos=True).astype(float)
                self.assertEqual(len(x), 5 * RATE)
                self.assertAlmostEqual(db(x), -3.0, delta=0.1)
                sprung = np.abs(x[0] - x[-1]).max()               # Ende → Anfang wie jeder andere Schritt
                typisch = np.quantile(np.abs(np.diff(x, axis=0)), 0.999)
                self.assertLessEqual(sprung, typisch)
                anfang = np.sqrt(np.mean(x[:9600] ** 2))           # keine Blende
                self.assertGreater(anfang, 0.3 * np.sqrt(np.mean(x ** 2)))

    def test_lange_teppiche_wiederholen_ein_stueck(self):
        x = g.erzeuge_teppich("regen_teppich", 61.5, nahtlos=True)  # 2 × 30,75 s – geht genau auf
        n = round(61.5 * RATE)
        self.assertEqual(len(x), n)
        self.assertTrue(np.array_equal(x[:n // 2], x[n // 2:]))
        y = g.erzeuge_teppich("regen_teppich", 61.5)
        self.assertLess(np.abs(y[[0, -1]]).max(), 1e-4)
        for dauer in (61.5, 2880029 / RATE):  # 2880029 ist eine Primzahl: kein Stück geht auf → Ende wird überblendet
            with self.subTest(dauer=dauer):
                x = g.erzeuge_teppich("wind_teppich", dauer, nahtlos=True).astype(float)
                self.assertEqual(len(x), round(dauer * RATE))
                sprung = np.abs(x[0] - x[-1]).max()
                self.assertLessEqual(sprung, np.quantile(np.abs(np.diff(x, axis=0)), 0.999))

    def test_varianten_und_gleichheit(self):
        for name in TEPPICHE:
            with self.subTest(name=name):
                a = g.erzeuge_teppich(name, 2.0)
                self.assertTrue(np.array_equal(a, g.erzeuge_teppich(name, 2.0)))
                self.assertFalse(np.array_equal(a, g.erzeuge_teppich(name, 2.0, 1)))


class DeterminismusTest(unittest.TestCase):
    def test_bitgleich_im_selben_prozess(self):
        g._einzel.cache_clear()
        erst = {name: g.erzeuge(name, 3) for name in EINZEL}
        g._einzel.cache_clear()
        for name in EINZEL:
            with self.subTest(name=name):
                self.assertTrue(np.array_equal(erst[name], g.erzeuge(name, 3)))

    def test_bitgleich_in_neuem_prozess(self):
        hier = {name: fingerabdruck(g.erzeuge(name)) for name in EINZEL}
        hier.update({name: fingerabdruck(g.erzeuge_teppich(name, 2.5, 2)) for name in TEPPICHE})
        code = ("import sys, json, hashlib, numpy as np; sys.path.insert(0, sys.argv[1]); import geraeusche as g\n"
                "f = lambda x: hashlib.sha256(np.ascontiguousarray(x).tobytes()).hexdigest()\n"
                "d = {n: f(g.erzeuge(n)) for n in g.EINZEL}\n"
                "d.update({n: f(g.erzeuge_teppich(n, 2.5, 2)) for n in g.TEPPICHE})\n"
                "print(json.dumps(d))")
        env = dict(os.environ, PYTHONHASHSEED="12345", PYTHONDONTWRITEBYTECODE="1")
        r = subprocess.run([sys.executable, "-c", code, str(SKRIPT.parent)], capture_output=True, text=True,
                           env=env, timeout=300, check=False)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertEqual(json.loads(r.stdout), hier)


class LautheitTest(unittest.TestCase):
    def test_sinus_1khz(self):
        t = np.arange(3 * RATE) / RATE
        sinus = 0.1 * np.sin(2 * np.pi * 1000 * t)   # -20 dBFS in beiden Kanälen ≙ -20 LUFS
        x = np.stack([sinus, sinus], axis=1)
        self.assertAlmostEqual(g.lautheit(x), -20.0, delta=0.1)
        self.assertAlmostEqual(g.lautheit(x, integriert=True), -20.0, delta=0.1)
        self.assertEqual(g.lautheit(np.zeros((RATE, 2)), integriert=True), -70.0)


class KommandozeileTest(unittest.TestCase):
    def setUp(self):
        self.ordner = Path(tempfile.mkdtemp(prefix="ton-test-"))

    def tearDown(self):
        shutil.rmtree(self.ordner, ignore_errors=True)

    def starte(self, *args):
        env = dict(os.environ, PYTHONDONTWRITEBYTECODE="1", PYTHONIOENCODING="utf-8")
        return subprocess.run([sys.executable, "-B", str(SKRIPT), *map(str, args)], capture_output=True, text=True,
                              encoding="utf-8", env=env, timeout=300, check=False)

    def test_liste(self):
        r = self.starte("--liste")
        self.assertEqual(r.returncode, 0, r.stderr)
        for name in EINZEL + TEPPICHE:
            self.assertRegex(r.stdout, rf"(?m)^  {name} ")

    def test_alle_als_wav(self):
        r = self.starte("--alle", self.ordner / "wav", "--dauer", "2")
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn(f"fertig: {len(EINZEL + TEPPICHE)} Dateien", r.stdout)
        dateien = sorted(p.name for p in (self.ordner / "wav").glob("*.wav"))
        self.assertEqual(dateien, sorted(f"{n}.wav" for n in EINZEL + TEPPICHE))
        for name in EINZEL + TEPPICHE:
            with self.subTest(name=name), wave.open(str(self.ordner / "wav" / f"{name}.wav"), "rb") as w:
                self.assertEqual((w.getnchannels(), w.getsampwidth(), w.getframerate()), (2, 2, RATE))
                erwartet = 2 * RATE if name in TEPPICHE else len(g.erzeuge(name))
                self.assertEqual(w.getnframes(), erwartet)
                daten = np.frombuffer(w.readframes(w.getnframes()), dtype="<i2")
                self.assertLessEqual(abs(int(np.abs(daten.astype(int)).max()) - round(SPITZE * 32767)), 1)

    def test_name_und_fehler(self):
        r = self.starte("--name", "tada", "--variante", "2", "--out", self.ordner / "tada.wav")
        self.assertEqual(r.returncode, 0, r.stderr)
        with wave.open(str(self.ordner / "tada.wav"), "rb") as w:
            self.assertEqual(w.getnframes(), len(g.erzeuge("tada", 2)))
        r = self.starte("--name", "jingle", "--out", self.ordner / "x.wav")
        self.assertEqual(r.returncode, 1)
        self.assertIn("unbekanntes Geräusch", r.stderr)
        r = self.starte("--name", "pling")
        self.assertEqual(r.returncode, 1)
        self.assertIn("--out", r.stderr)
        r = self.starte()
        self.assertEqual(r.returncode, 1)
        self.assertIn("genau eins von", r.stderr)

    def test_bild(self):
        from PIL import Image
        r = self.starte("--bild", self.ordner / "blatt.png")
        self.assertEqual(r.returncode, 0, r.stderr)
        with Image.open(self.ordner / "blatt.png") as bild:
            self.assertGreater(bild.width, 1000)
            self.assertGreater(bild.height, 1000)


class RechenzeitTest(unittest.TestCase):
    def test_alles_in_unter_20_sekunden(self):
        g._einzel.cache_clear()
        beginn = time.process_time()   # Rechenzeit dieses Prozesses – parallel laufende Filme stören nicht
        for name in EINZEL:
            g.erzeuge(name)
        for name in TEPPICHE:
            g.erzeuge_teppich(name, 10.0)
        dauer = time.process_time() - beginn
        print(f"\n  Rechenzeit für alle {len(EINZEL)} Geräusche + {len(TEPPICHE)} Teppiche à 10 s: {dauer:.1f} s",
              file=sys.stderr)
        self.assertLess(dauer, 20.0)


if __name__ == "__main__":
    unittest.main(verbosity=2)
