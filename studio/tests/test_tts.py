#!/usr/bin/env python3
"""Offline-Test für studio/tts.py: Auswahl der Stimme, Sprechtext, Google und Piper.

Aufruf (im Repository-Ordner):  python3 studio/tests/test_tts.py

Ohne Netz und ohne echte Schlüssel: Google spielt ein nachgebautes urlopen, Piper eine
nachgebaute Python-Umgebung (subprocess wird ersetzt); die Stimmen-Downloads kommen von einem
lokalen http.server, eine Netzwerk-Sperre spielt ein lokaler Proxy, der CONNECT mit 403
ablehnt. ffmpeg läuft echt, wenn es installiert ist (sonst werden diese Tests übersprungen).
Der Ende-zu-Ende-Test mit echtem Piper läuft nur, wenn Stimme und Umgebung schon in
~/.cache/rryum/ liegen (python3 studio/tts.py --vorbereiten), sonst wird er übersprungen.
Englisch (studio/ENGLISCH.md): Einstellung "stimme_en", Sprechtext (Zahlen als Wörter, 911), Satzgrenzen und
Prüfungen, Auswahl in main(), Python-Umgebungen, Downloads, Chatterbox/Kokoro mit nachgebauten Hilfsskripten
(echtes ffmpeg), Abgleich der Spracherkennung, Untertitel von make_video.py mit englischem Text, Sitzungsstart.
Der Test mit echtem Chatterbox läuft nur nach python3 studio/tts.py --vorbereiten --sprache en.
"""
import array
import base64
import contextlib
import hashlib
import http.server
import io
import json
import math
import os
import re
import shutil
import struct
import subprocess
import sys
import tempfile
import threading
import unittest
import urllib.error
import wave
from pathlib import Path
from unittest import mock

STUDIO = Path(__file__).resolve().parents[1]
REAL_RUN = subprocess.run
HAVE_FFMPEG = bool(shutil.which("ffmpeg") and shutil.which("ffprobe"))
KEY = "test-schluessel-geheim-4711"
PROXY_VARS = ("http_proxy", "https_proxy", "all_proxy", "no_proxy",
              "HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "NO_PROXY")


def import_tts():
    sys.dont_write_bytecode = True  # kein __pycache__ im Repository
    sys.path.insert(0, str(STUDIO))
    try:
        import tts
    finally:
        sys.path.remove(str(STUDIO))
    return tts


tts = import_tts()


def run_main(argv, env=None, setting="kostenlos", pause=0.4):
    """tts.main() mit argv; gibt (Exit-Code, stdout, stderr) zurück. setting/pause = „stimme“/„satzpause“
    aus config.json."""
    out, err = io.StringIO(), io.StringIO()
    env = {} if env is None else env
    base = {k: v for k, v in os.environ.items() if k not in tts.KEY_VARS}
    code = 0
    with mock.patch.dict(os.environ, {**base, **env}, clear=True), \
            mock.patch.object(tts, "voice_setting", return_value=setting), \
            mock.patch.object(tts, "pause_setting", return_value=pause), \
            mock.patch.object(sys, "argv", ["tts.py", *argv]), \
            contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
        try:
            tts.main()
        except SystemExit as e:
            code = e.code if isinstance(e.code, int) else 1
    return code, out.getvalue(), err.getvalue()


def write_story(folder: Path, text: str) -> Path:
    path = folder / "001-test.json"
    path.write_text(json.dumps({"title": "Titel 😳", "hook": "Hook 112", "text": text},
                               ensure_ascii=False), encoding="utf-8")
    return path


def speech_pcm(seconds: float, rate: int = 22050, lead: float = 0.0, trail: float = 0.0) -> bytes:
    """Sprachähnliches Testsignal (Ton mit Silben-Hüllkurve und Pausen), Spitze bei 0 dBFS wie Piper, mit
    lead/trail Sekunden völliger Stille davor und danach. Hörbar ist es genau von lead bis lead + seconds:
    der erste und der letzte Abtastwert dieses Bereichs sind laut (harte Kante)."""
    n = int(round(seconds * rate))
    frames = []
    for i in range(n):
        t = i / rate
        env = 0.35 + 0.65 * max(0.0, math.sin(2 * math.pi * 3 * t)) ** 2 if (t % 1.0) < 0.8 else 0.0
        frames.append(env * (0.6 * math.sin(2 * math.pi * 180 * t + 1.3) + 0.4 * math.sin(2 * math.pi * 720 * t + 0.7)))
    if n:
        frames[0] = frames[-1] = 0.5  # sicher über der Hörbarkeitsschwelle
    peak = max((abs(f) for f in frames), default=0.0) or 1.0
    body = b"".join(struct.pack("<h", int(f / peak * 32767)) for f in frames)
    return bytes(2 * int(round(lead * rate))) + body + bytes(2 * int(round(trail * rate)))


def fake_wav(path: Path, seconds: float = 3.0, rate: int = 22050, lead: float = 0.0, trail: float = 0.0) -> None:
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(rate)
        w.writeframes(speech_pcm(seconds, rate, lead, trail))


def decode(path: Path, rate: int = 44100) -> list:
    """Dekodiertes Audio (mono, 16 Bit) als Liste von Abtastwerten – wie ffmpeg es abspielt."""
    raw = REAL_RUN(["ffmpeg", "-v", "error", "-i", str(path), "-f", "s16le", "-ac", "1", "-ar", str(rate), "-"],
                   capture_output=True).stdout
    return list(struct.unpack(f"<{len(raw) // 2}h", raw))


def onset(samples: list, t: float, rate: int = 44100, window: float = 0.25, db: float = -30.0):
    """Erster Abtastwert über (Spitze + db) im Fenster t ± window, in Sekunden (None = keiner)."""
    peak = max(abs(v) for v in samples) or 1
    limit = peak * 10 ** (db / 20)
    lo, hi = max(0, int((t - window) * rate)), min(len(samples), int((t + window) * rate))
    return next((i / rate for i in range(lo, hi) if abs(samples[i]) >= limit), None)


def ffprobe_length(path: Path) -> float:
    """Länge wie make_video.audio_length: Kopf-Angabe oder Ende des letzten Pakets, was größer ist."""
    d = float(REAL_RUN(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
                       capture_output=True, text=True).stdout)
    r = REAL_RUN(["ffprobe", "-v", "error", "-select_streams", "a:0", "-show_entries", "packet=pts_time,duration_time",
                  "-of", "csv=p=0", str(path)], capture_output=True, text=True)
    for line in r.stdout.split():
        try:
            pts, dur = line.split(",")[:2]
            d = max(d, float(pts) + float(dur))
        except ValueError:
            continue
    return d


def measure(path: Path) -> dict:
    """Länge (ffprobe) und integrierte Lautheit (ffmpeg ebur128)."""
    probe = REAL_RUN(["ffprobe", "-v", "error", "-show_entries",
                      "format=duration,bit_rate:stream=codec_name,sample_rate,channels",
                      "-of", "json", str(path)], capture_output=True, text=True)
    info = json.loads(probe.stdout)
    r = REAL_RUN(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-af", "ebur128=peak=true",
                  "-f", "null", "-"], capture_output=True, text=True)
    return {"seconds": float(info["format"]["duration"]),
            "codec": info["streams"][0]["codec_name"],
            "rate": int(info["streams"][0]["sample_rate"]),
            "channels": int(info["streams"][0]["channels"]),
            "kbps": int(info["format"].get("bit_rate", 0)) // 1000,
            "lufs": float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r.stderr)[-1])}


# ---------------------------------------------------------------- Auswahl und Sprechtext
class EngineTest(unittest.TestCase):
    def test_auto_without_key_is_piper(self):
        self.assertEqual(tts.choose_engine("auto", {}), "piper")

    def test_auto_with_blank_key_is_piper(self):
        self.assertEqual(tts.choose_engine("auto", {"GOOGLE_API_KEY": "  ", "GOOGLE_TTS_KEY": ""}), "piper")

    def test_auto_with_key_and_google_setting_is_google(self):
        self.assertEqual(tts.choose_engine("auto", {"GOOGLE_API_KEY": KEY}, "google"), "google")
        self.assertEqual(tts.choose_engine("auto", {"GOOGLE_TTS_KEY": KEY}, "google"), "google")

    def test_auto_with_key_but_free_setting_stays_piper(self):
        # Ein Schlüssel nur für die YouTube-Trends darf die Stimme nicht auf Google umschalten.
        self.assertEqual(tts.choose_engine("auto", {"GOOGLE_API_KEY": KEY}, "kostenlos"), "piper")
        self.assertEqual(tts.choose_engine("auto", {"GOOGLE_API_KEY": KEY}), "piper")  # config.json: kostenlos

    def test_google_setting_without_key_is_piper(self):
        self.assertEqual(tts.choose_engine("auto", {}, "google"), "piper")

    def test_voice_setting_from_config(self):
        with tempfile.TemporaryDirectory() as tmp:
            cfg = Path(tmp) / "config.json"
            for content, wanted in (('{"stimme": "google"}', "google"), ('{"stimme": "kostenlos"}', "kostenlos"),
                                    ('{"stimme": "quatsch"}', "kostenlos"), ('{}', "kostenlos"),
                                    ('kaputt', "kostenlos"), ('[1, 2]', "kostenlos")):
                with self.subTest(content=content):
                    cfg.write_text(content, encoding="utf-8")
                    self.assertEqual(tts.voice_setting(cfg), wanted)
            self.assertEqual(tts.voice_setting(Path(tmp) / "fehlt.json"), "kostenlos")

    def test_repo_config_uses_free_voice(self):
        self.assertEqual(tts.voice_setting(), "kostenlos")

    def test_pause_setting_from_config(self):
        with tempfile.TemporaryDirectory() as tmp:
            cfg = Path(tmp) / "config.json"
            for content, wanted in (('{"satzpause": 0.35}', 0.35), ('{"satzpause": 0}', 0.0), ('{"satzpause": 1}', 1.0),
                                    ('{}', 0.4), ('{"satzpause": "0.4"}', 0.4), ('{"satzpause": true}', 0.4),
                                    ('{"satzpause": -1}', 0.4), ('{"satzpause": 9}', 0.4), ('kaputt', 0.4),
                                    ('[0.3]', 0.4)):
                with self.subTest(content=content):
                    cfg.write_text(content, encoding="utf-8")
                    self.assertEqual(tts.pause_setting(cfg), wanted)
            self.assertEqual(tts.pause_setting(Path(tmp) / "fehlt.json"), tts.DEFAULT_PAUSE)

    def test_repo_config_pause_as_in_format_md(self):
        # FORMAT.md, Abschnitt 7: Satzpausen 0,35–0,45 s (Beispiel 0,40 s)
        self.assertGreaterEqual(tts.pause_setting(), 0.35)
        self.assertLessEqual(tts.pause_setting(), 0.45)

    def test_explicit_engine_wins(self):
        self.assertEqual(tts.choose_engine("piper", {"GOOGLE_API_KEY": KEY}), "piper")
        self.assertEqual(tts.choose_engine("google", {}), "google")

    def test_default_reads_os_environ(self):
        with mock.patch.dict(os.environ, {"GOOGLE_API_KEY": "", "GOOGLE_TTS_KEY": ""}):
            self.assertEqual(tts.choose_engine(), "piper")
        with mock.patch.dict(os.environ, {"GOOGLE_API_KEY": KEY}), \
                mock.patch.object(tts, "voice_setting", return_value="google"):
            self.assertEqual(tts.choose_engine(), "google")


class SpeechTextTest(unittest.TestCase):
    def check(self, cases):
        for given, wanted in cases:
            with self.subTest(given=given):
                self.assertEqual(tts.speech_text(given), wanted)

    def test_emergency_numbers_as_digits(self):
        self.check([
            ("Ruf die 112 an.", "Ruf die eins eins zwei an."),
            ("Wähl 110!", "Wähl eins eins null!"),
            ("112", "eins eins zwei"),
            ("Notruf: 112, sofort.", "Notruf: eins eins zwei, sofort."),
            ("die 110 oder die 112", "die eins eins null oder die eins eins zwei"),
            ("(112)", "(eins eins zwei)"),
            ("Ruf die 116 117 an.", "Ruf die eins eins sechs eins eins sieben an."),
            ("Ruf die 116117 an.", "Ruf die eins eins sechs eins eins sieben an."),
        ])

    def test_only_whole_numbers_and_no_quantities(self):
        self.check([(t, t) for t in (
            "2112", "1120", "1.112 Leute", "112,5", "112.000", "112er", "Max hatte 47.",
            "Er fuhr 110 km/h.", "Das kostet 112 Euro.", "110 Prozent", "110 %", "110 m hoch", "116 Leute",
        )])

    def test_strips_emojis_keeps_everything_else(self):
        self.check([
            ("Hallo 😳 Welt", "Hallo Welt"),
            ("Was jetzt? 😳", "Was jetzt?"),
            ("Flagge 🇩🇪!", "Flagge!"),
            ("Läufer 🏃\u200d♀️ rennt", "Läufer rennt"),
            ("Herz ❤️, Haken ✓, Stern ⭐.", "Herz, Haken, Stern."),
            ("1️⃣ Ruhig bleiben", "1 Ruhig bleiben"),
            ("Ruf die 112 🚨 an", "Ruf die eins eins zwei an"),
            ("„Zitat“ – Pfeil → bleibt … © 2024", "„Zitat“ – Pfeil → bleibt … © 2024"),
            ("Zeile\nzwei  Leer", "Zeile zwei Leer"),
            ("😳😳", ""),
        ])

    def test_real_stories(self):
        for path in sorted((STUDIO / "stories").glob("*.json")):
            text = json.loads(path.read_text(encoding="utf-8")).get("text")
            if not isinstance(text, str):
                continue
            spoken = tts.speech_text(text)
            with self.subTest(story=path.name):
                self.assertTrue(spoken)
                self.assertIsNone(re.search("[\U0001F000-\U0001FAFF\u2600-\u27BF\ufe0f]", spoken))
                self.assertEqual(tts.speech_text(spoken), spoken)  # zweimal anwenden ändert nichts
        lift = STUDIO / "stories" / "006-lift-stecken.json"
        if lift.is_file():
            spoken = tts.speech_text(json.loads(lift.read_text(encoding="utf-8"))["text"])
            self.assertIn("ruf die eins eins zwei an", spoken)
            self.assertNotIn("112", spoken)


class SentenceTest(unittest.TestCase):
    def test_split_like_queue_py(self):
        self.assertEqual(tts.split_sentences("  Eins.  Zwei?\nDrei!  Er sagte: Vier "),
                         ["Eins.", "Zwei?", "Drei!", "Er sagte:", "Vier"])
        self.assertEqual(tts.split_sentences("Kein Ende"), ["Kein Ende"])
        self.assertEqual(tts.split_sentences("Ein 1.5 m Brett. Ja."), ["Ein 1.5 m Brett.", "Ja."])
        self.assertEqual(tts.split_sentences(""), [])
        self.assertEqual(tts.split_sentences(None), [])

    def test_same_split_as_queue_py_for_all_stories(self):
        for path in sorted((STUDIO / "stories").glob("*.json")):
            text = json.loads(path.read_text(encoding="utf-8")).get("text")
            if not isinstance(text, str):
                continue
            queue_split = [" ".join(x.split()) for x in re.split(r"(?<=[.!?:])\s+", text.strip()) if x]
            with self.subTest(story=path.name):
                self.assertEqual(tts.split_sentences(text), queue_split)

    def test_speech_text_per_sentence(self):
        pairs = tts.voice_sentences("Ruf die 112 an.😳 Dann warte. 😳")
        # „an.😳 Dann“: kein Leerzeichen nach dem Punkt → wie queue.py EIN Satz; gesprochen ohne Emoji
        self.assertEqual(pairs, [("Ruf die 112 an.😳 Dann warte.", "Ruf die eins eins zwei an. Dann warte."),
                                 ("😳", "")])

    def test_aussprache_only_for_the_voice(self):
        laut = {"Jack": "Dschäck"}
        self.assertEqual(tts.aussprechen("Jack sieht Jacks Jacke. Jacky, JACK und Jack-Jack.", laut),
                         "Dschäck sieht Dschäcks Jacke. Jacky, JACK und Jack-Jack.")
        self.assertEqual(tts.voice_sentences("Jack lacht. Ruf die 112 an.", laut),
                         [("Jack lacht.", "Dschäck lacht."), ("Ruf die 112 an.", "Ruf die eins eins zwei an.")])
        self.assertEqual(tts.voice_sentences("Jack lacht."), [("Jack lacht.", "Jack lacht.")])  # ohne Feld: wie immer
        self.assertEqual(tts.aussprechen("Ann und Anna.", {"Ann": "Änn", "Anna": "Ana"}), "Änn und Ana.")

    def test_aussprache_lesen(self):
        self.assertEqual(tts.aussprache_lesen({"text": "x"}), {})
        self.assertEqual(tts.aussprache_lesen(None), {})
        self.assertEqual(tts.aussprache_lesen({"aussprache": {"Jack": "  Dschäck "}}), {"Jack": "Dschäck"})
        for bad in ("Jack", [], {}, {"Jack 2": "Dschäck"}, {"Jack": ""}, {"Jack": 3}, {"Jack": "Dsch4ck"},
                    {f"Name{chr(97 + i)}": "x" for i in range(tts.MAX_AUSSPRACHE + 1)}):
            with self.subTest(bad=bad), self.assertRaises(ValueError) as ctx:
                tts.aussprache_lesen({"aussprache": bad})
            self.assertIn("aussprache", str(ctx.exception))


class AssembleTest(unittest.TestCase):
    RATE = 22050

    def test_speech_bounds(self):
        pcm = speech_pcm(1.0, self.RATE, lead=0.2, trail=0.3)
        self.assertEqual(tts.speech_bounds(pcm), (round(0.2 * self.RATE), round(1.2 * self.RATE)))
        self.assertIsNone(tts.speech_bounds(bytes(2000)))
        self.assertIsNone(tts.speech_bounds(b""))
        # leises Rauschen (−70 dB) vor dem Satz zählt nicht als Sprache
        noise = struct.pack("<h", 10) * 2205
        self.assertEqual(tts.speech_bounds(noise + speech_pcm(0.5, self.RATE))[0], 2205)

    def test_gaps_are_exactly_the_pause(self):
        r = self.RATE
        chunks = [speech_pcm(1.0, r, 0.22, 0.20), speech_pcm(0.5, r, 0.18, 0.25), speech_pcm(2.0, r, 0.0, 0.0)]
        audio, spans = tts.assemble(chunks, r, 0.4)
        lead, gap = round(tts.LEAD * r), round(0.4 * r)
        self.assertEqual(spans[0], (lead, lead + r))                 # erster Laut nach 0,03 s
        self.assertEqual(spans[1][0] - spans[0][1], gap)              # Pause = genau 0,4 s
        self.assertEqual(spans[1][1] - spans[1][0], round(0.5 * r))
        self.assertEqual(spans[2][0] - spans[1][1], gap)
        self.assertEqual(len(audio) // 2, spans[2][1] + 0)            # 3. Satz ohne Stille danach: nichts angehängt
        for a, b in spans:  # die Zeiten zeigen auf echten Ton
            self.assertEqual(tts.speech_bounds(audio[2 * a:2 * b]), (0, b - a))
        between = audio[2 * spans[0][1]:2 * spans[1][0]]
        self.assertLess(max(abs(v) for v in struct.unpack(f"<{len(between) // 2}h", between)), 400)

    def test_silent_and_missing_sentences_get_zero_length(self):
        r = self.RATE
        audio, spans = tts.assemble([None, speech_pcm(1.0, r, 0.1, 0.1), bytes(4410), None,
                                     speech_pcm(0.5, r, 0.1, 0.1)], r, 0.4)
        self.assertEqual(spans[0], (0, 0))
        self.assertEqual(spans[2], (spans[1][1], spans[1][1]))
        self.assertEqual(spans[3], (spans[1][1], spans[1][1]))
        self.assertEqual(spans[4][0] - spans[1][1], round(0.4 * r))  # stumme Sätze bringen keine Extra-Pause
        self.assertEqual(tts.assemble([None, bytes(100)], r, 0.4), (b"", [(0, 0), (0, 0)]))

    def test_short_pause_never_cuts_margins(self):
        r = self.RATE
        _, spans = tts.assemble([speech_pcm(0.5, r, 0.2, 0.2), speech_pcm(0.5, r, 0.2, 0.2)], r, 0.0)
        self.assertEqual(spans[1][0] - spans[0][1], round(tts.LEAD * r) + round(tts.TRAIL * r))

    def test_cut_edges_are_faded(self):
        r = self.RATE
        loud = struct.pack("<h", 20000) * r  # 1 s Dauerton ohne Stille: nichts abgeschnitten, nichts geblendet
        audio, _ = tts.assemble([loud], r, 0.4)
        self.assertEqual(audio, loud)
        quiet = struct.pack("<h", 100) * 2000  # unter der Schwelle, wird beim Abschneiden weich ausgeblendet
        audio, spans = tts.assemble([quiet + loud + quiet], r, 0.4)
        first = struct.unpack("<h", audio[:2])[0]
        self.assertLess(abs(first), 100)

    # Feld "pausen" der Geschichte (dazu am 23.12.2026 für Film 081: 1 s Halt nach Satz 15, bevor die Enthüllung kommt)
    def test_pausen_lengthen_the_silence_after_one_sentence(self):
        r = self.RATE
        chunks = [speech_pcm(0.5, r, 0.2, 0.2), speech_pcm(0.5, r, 0.1, 0.3), speech_pcm(0.4, r, 0.2, 0.1),
                  speech_pcm(0.3, r, 0.0, 0.0)]
        ohne, vorher = tts.assemble(chunks, r, 0.4)
        audio, spans = tts.assemble(chunks, r, 0.4, {2: 1.0})
        self.assertEqual(spans[1][0] - spans[0][1], round(0.4 * r))      # sonst überall die Satzpause
        self.assertEqual(spans[2][0] - spans[1][1], round(1.0 * r))      # nach Satz 2 genau 1,0 s Stille
        self.assertEqual(spans[3][0] - spans[2][1], round(0.4 * r))
        self.assertEqual(spans[:2], vorher[:2])
        self.assertEqual([b - a for a, b in spans], [b - a for a, b in vorher])
        self.assertEqual(spans[2][0] - vorher[2][0], round(0.6 * r))     # alles danach rückt 0,6 s nach hinten
        self.assertEqual(len(audio) - len(ohne), 2 * round(0.6 * r))
        between = audio[2 * spans[1][1]:2 * spans[2][0]]
        self.assertLess(max(abs(v) for v in struct.unpack(f"<{len(between) // 2}h", between)), 400)
        # kürzer als die Satzpause geht auch – nie weniger als die Ränder LEAD + TRAIL
        _, kurz = tts.assemble(chunks, r, 0.4, {1: 0.0})
        self.assertEqual(kurz[1][0] - kurz[0][1], round(tts.LEAD * r) + round(tts.TRAIL * r))

    def test_without_pausen_everything_stays_the_same(self):
        r = self.RATE
        chunks = [speech_pcm(0.5, r, 0.2, 0.2), None, speech_pcm(0.4, r, 0.1, 0.1), bytes(400), speech_pcm(0.3, r)]
        alt = tts.assemble(chunks, r, 0.4)
        self.assertEqual(tts.assemble(chunks, r, 0.4, None), alt)
        self.assertEqual(tts.assemble(chunks, r, 0.4, {}), alt)

    def test_pause_after_a_silent_sentence_comes_before_the_next_spoken_one(self):
        r = self.RATE
        chunks = [speech_pcm(0.5, r, 0.1, 0.1), None, speech_pcm(0.4, r, 0.1, 0.1)]
        _, spans = tts.assemble(chunks, r, 0.4, {2: 1.2})
        self.assertEqual(spans[1], (spans[0][1], spans[0][1]))
        self.assertEqual(spans[2][0] - spans[0][1], round(1.2 * r))


class PausenLesenTest(unittest.TestCase):
    """Feld "pausen" der Geschichte: {"15": 1.0} = nach Satz 15 eine Sekunde Stille statt der Satzpause."""

    def test_forms(self):
        self.assertEqual(tts.pausen_lesen({"text": "Eins. Zwei."}, 2), {})        # ohne Feld: alles wie bisher
        self.assertEqual(tts.pausen_lesen(None, 3), {})
        self.assertEqual(tts.pausen_lesen({"pausen": {"15": 1.0}}, 25), {15: 1.0})
        self.assertEqual(tts.pausen_lesen({"pausen": {"S03": 0.8, " 1": 2}}, 4), {1: 2.0, 3: 0.8})
        self.assertEqual(tts.pausen_text({15: 1.0}, 0.4), "Extra-Pause nach Satz 15: 1.00 s (sonst 0.40 s)")

    def test_errors_are_german(self):
        for wert, meldung in (([15, 1.0], "muss so aussehen"), ({}, "muss so aussehen"), ("15", "muss so aussehen"),
                              ({"0": 1}, "erlaubt sind 1 bis 3"), ({"4": 1}, "nach dem letzten Satz"),
                              ({"x": 1}, "hat 4 Sätze"), ({"2": -0.1}, "0 bis 3 Sekunden"), ({"2": 3.5}, "0 bis 3 Sekunden"),
                              ({"2": "1"}, "0 bis 3 Sekunden"), ({"2": True}, "0 bis 3 Sekunden"),
                              ({"2": float("nan")}, "0 bis 3 Sekunden"), ({"2": 1, "S2": 1.5}, "doppelt")):
            with self.subTest(wert=wert), self.assertRaisesRegex(ValueError, meldung):
                tts.pausen_lesen({"pausen": wert}, 4)


# ---------------------------------------------------------------- Google
def google_response(audio: bytes):
    return io.BytesIO(json.dumps({"audioContent": base64.b64encode(audio).decode()}).encode())


def http_error(code: int, body: dict):
    return urllib.error.HTTPError(tts.BASE + "/text:synthesize", code, "Fehler", {},
                                  io.BytesIO(json.dumps(body).encode()))


class GoogleTest(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix="tts-google-"))
        self.addCleanup(shutil.rmtree, self.tmp, True)
        self.requests = []

    def urlopen(self, replies):
        replies = list(replies)

        def fake(req, timeout=None):
            self.requests.append(req)
            reply = replies.pop(0)
            if isinstance(reply, BaseException):
                raise reply
            return reply
        return mock.patch.object(tts.urllib.request, "urlopen", side_effect=fake)

    def test_retry_then_success(self):
        audio = b"\xff\xfb\x90\x00" + bytes(range(256)) * 4
        with mock.patch.dict(os.environ, {"GOOGLE_API_KEY": KEY}), mock.patch.object(tts.time, "sleep") as sleep, \
                self.urlopen([http_error(503, {"error": {"code": 503}}), google_response(audio)]), \
                contextlib.redirect_stderr(io.StringIO()) as err:
            got = tts.synthesize("Hallo Welt.", tts.DEFAULT_VOICE, 1.1)
        self.assertEqual(got, audio)
        self.assertEqual(len(self.requests), 2)
        sleep.assert_called_once_with(tts.RETRY_WAITS[0])
        self.assertIn("HTTP 503", err.getvalue())
        req = self.requests[-1]
        self.assertEqual(req.get_header("X-goog-api-key"), KEY)
        body = json.loads(req.data)
        self.assertEqual(body["input"]["text"], "Hallo Welt.")
        self.assertEqual(body["voice"], {"languageCode": "de-DE", "name": tts.DEFAULT_VOICE})
        self.assertEqual(body["audioConfig"], {"audioEncoding": "MP3", "speakingRate": 1.1})

    def test_main_google_writes_exact_bytes_and_normalised_text(self):
        audio = b"ID3-test-mp3-" + bytes(range(256)) * 8
        story = write_story(self.tmp, "Wenn du feststeckst 😳, ruf die 112 an.")
        out = self.tmp / "work" / "001.mp3"
        with self.urlopen([google_response(audio)]):
            code, stdout, stderr = run_main(["--story", str(story), "--out", str(out)], {"GOOGLE_API_KEY": KEY},
                                            setting="google")
        self.assertEqual(code, 0, stderr)
        self.assertEqual(out.read_bytes(), audio)  # unverändert, Byte für Byte
        self.assertIn("Stimme: Google de-DE-Neural2-B", stdout)
        self.assertIn(f"Stimme gespeichert: {out}", stdout)
        self.assertEqual(json.loads(self.requests[0].data)["input"]["text"],
                         "Wenn du feststeckst, ruf die eins eins zwei an.")
        self.assertNotIn(KEY, stdout + stderr)

    def test_key_alone_does_not_switch_to_google(self):
        story = write_story(self.tmp, "Hallo.")
        def fake_voice(sentences, out, **kwargs):
            Path(out).write_bytes(b"ID3")
            return {"saetze": [{"nr": 1, "text": "Hallo.", "start": 0.03, "ende": 0.9}], "dauer": 1.0}
        with self.urlopen([]), mock.patch.object(tts, "make_voice", side_effect=fake_voice) as voice:
            code, stdout, stderr = run_main(["--story", str(story), "--out", str(self.tmp / "x.mp3")],
                                            {"GOOGLE_API_KEY": KEY})
        self.assertEqual(code, 0, stderr)
        voice.assert_called_once()
        self.assertEqual(voice.call_args.kwargs["engine"], "piper")
        self.assertEqual(self.requests, [])
        self.assertIn("Stimme: kostenlos", stdout)

    def test_pause_without_zeiten_is_ignored_by_google_with_note(self):
        audio = b"ID3-test-mp3-" + bytes(range(256))
        story = write_story(self.tmp, "Hallo. Welt.")
        out = self.tmp / "x.mp3"
        with self.urlopen([google_response(audio)]):
            code, _, stderr = run_main(["--story", str(story), "--out", str(out), "--pause", "0.3"],
                                       {"GOOGLE_API_KEY": KEY}, setting="google")
        self.assertEqual(code, 0, stderr)
        self.assertEqual(out.read_bytes(), audio)  # ohne --zeiten: Googles MP3 unverändert wie bisher
        self.assertEqual(len(self.requests), 1)
        self.assertIn("--pause gilt bei Google nur zusammen mit --zeiten", stderr)

    def test_google_error_never_prints_key(self):
        story = write_story(self.tmp, "Hallo.")
        err = http_error(400, {"error": {"code": 400, "message": "API key not valid.", "status": "INVALID_ARGUMENT",
                                         "details": [{"reason": "API_KEY_INVALID"}]}})
        with self.urlopen([err]):
            code, stdout, stderr = run_main(["--story", str(story), "--out", str(self.tmp / "x.mp3")],
                                            {"GOOGLE_TTS_KEY": KEY}, setting="google")
        self.assertEqual(code, 1)
        self.assertIn("API_KEY_INVALID", stderr)
        self.assertIn("GOOGLE_TTS_KEY ist ungültig", stderr)
        self.assertNotIn(KEY, stdout + stderr)

    def test_engine_google_without_key_fails_early(self):
        story = write_story(self.tmp, "Hallo.")
        with self.urlopen([]):
            code, _, stderr = run_main(["--engine", "google", "--story", str(story), "--out", str(self.tmp / "x.mp3")])
        self.assertEqual(code, 1)
        self.assertIn("GOOGLE_API_KEY ist nicht gesetzt", stderr)
        self.assertEqual(self.requests, [])


# ---------------------------------------------------------------- Piper: Auswahl in main()
class PiperMainTest(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix="tts-main-"))
        self.addCleanup(shutil.rmtree, self.tmp, True)

    def fake_voice(self, sentences, out, **kwargs):
        Path(out).parent.mkdir(parents=True, exist_ok=True)
        Path(out).write_bytes(b"mp3")
        self.seen = (sentences, out, kwargs)
        return {"saetze": [{"nr": i, "text": t, "start": 1.0 * i, "ende": 1.0 * i + 0.5}
                           for i, (t, _) in enumerate(sentences, 1)], "dauer": 3.2}

    def test_auto_without_key_uses_piper(self):
        story = write_story(self.tmp, "Ruf die 112 an 😳.")
        out = self.tmp / "001.mp3"
        with mock.patch.object(tts, "make_voice", side_effect=self.fake_voice), \
                mock.patch.object(tts.urllib.request, "urlopen", side_effect=AssertionError("kein Google")):
            code, stdout, stderr = run_main(["--story", str(story), "--out", str(out), "--rate", "1.2"],
                                            {"GOOGLE_API_KEY": " "}, pause=0.35)
        self.assertEqual(code, 0, stderr)
        self.assertEqual(self.seen, ([("Ruf die 112 an 😳.", "Ruf die eins eins zwei an.")], out,
                                     {"engine": "piper", "rate": 1.2, "voice": tts.DEFAULT_VOICE, "pause": 0.35}))
        self.assertIn("Stimme: kostenlos (Piper, thorsten-medium)", stdout)
        self.assertIn("3.2 s", stdout)
        self.assertIn("Satzpause 0.35 s", stdout)
        self.assertEqual(sorted(p.name for p in self.tmp.iterdir()), ["001-test.json", "001.mp3"])  # kein JSON

    def test_zeiten_written_with_story_sentences(self):
        story = write_story(self.tmp, "Ruf die 112 an. Dann warte 😳. Gut!")
        out, zeiten = self.tmp / "work" / "001.mp3", self.tmp / "work" / "001-zeiten.json"
        with mock.patch.object(tts, "make_voice", side_effect=self.fake_voice):
            code, stdout, stderr = run_main(["--story", str(story), "--out", str(out), "--zeiten", str(zeiten),
                                             "--pause", "0.45"])
        self.assertEqual(code, 0, stderr)
        sentences, _, kwargs = self.seen
        self.assertEqual(sentences, [("Ruf die 112 an.", "Ruf die eins eins zwei an."),
                                     ("Dann warte 😳.", "Dann warte."), ("Gut!", "Gut!")])
        self.assertEqual(kwargs["pause"], 0.45)
        data = json.loads(zeiten.read_text(encoding="utf-8"))
        self.assertEqual(set(data), {"saetze", "dauer"})
        self.assertEqual([x["text"] for x in data["saetze"]], ["Ruf die 112 an.", "Dann warte 😳.", "Gut!"])
        self.assertEqual(data["dauer"], 3.2)
        self.assertIn(f"Satzzeiten gespeichert: {zeiten} (3 Sätze", stdout)
        self.assertEqual(sorted(p.name for p in zeiten.parent.iterdir()), ["001-zeiten.json", "001.mp3"])

    def test_aussprache_from_story_changes_only_the_voice(self):
        story = self.tmp / "012-test.json"
        story.write_text(json.dumps({"title": "T", "hook": "H", "text": "Jack lacht. Er trägt Jacks Jacke.",
                                     "aussprache": {"Jack": "Dschäck", "Emma": "Ämma"}}, ensure_ascii=False),
                         encoding="utf-8")
        out, zeiten = self.tmp / "012.mp3", self.tmp / "012-zeiten.json"
        with mock.patch.object(tts, "make_voice", side_effect=self.fake_voice):
            code, stdout, stderr = run_main(["--story", str(story), "--out", str(out), "--zeiten", str(zeiten)])
        self.assertEqual(code, 0, stderr)
        self.assertEqual(self.seen[0], [("Jack lacht.", "Dschäck lacht."),
                                        ("Er trägt Jacks Jacke.", "Er trägt Dschäcks Jacke.")])
        data = json.loads(zeiten.read_text(encoding="utf-8"))
        self.assertEqual([x["text"] for x in data["saetze"]], ["Jack lacht.", "Er trägt Jacks Jacke."])  # Untertitel
        self.assertIn("Aussprache nur für die Stimme: Jack → Dschäck, Emma → Ämma", stdout)
        self.assertIn("„Emma“ aus „aussprache“ kommt im Text nicht vor", stderr)

    def test_bad_aussprache_is_german_error(self):
        story = self.tmp / "012-test.json"
        story.write_text(json.dumps({"text": "Jack lacht.", "aussprache": ["Jack", "Dschäck"]}), encoding="utf-8")
        with mock.patch.object(tts, "make_voice", side_effect=AssertionError("nicht sprechen")):
            code, _, stderr = run_main(["--story", str(story), "--out", str(self.tmp / "x.mp3")])
        self.assertEqual(code, 1)
        self.assertIn("Das Feld „aussprache“ muss so aussehen", stderr)

    def test_pausen_from_story_reach_the_voice(self):
        story = self.tmp / "081-test.json"
        story.write_text(json.dumps({"text": "Eins. Zwei. Drei.", "pausen": {"2": 1.0}}), encoding="utf-8")
        with mock.patch.object(tts, "make_voice", side_effect=self.fake_voice):
            code, stdout, stderr = run_main(["--story", str(story), "--out", str(self.tmp / "081.mp3")])
        self.assertEqual(code, 0, stderr)
        self.assertEqual(self.seen[2], {"engine": "piper", "rate": 1.1, "voice": tts.DEFAULT_VOICE, "pause": 0.4,
                                        "pausen": {2: 1.0}})
        self.assertIn("Extra-Pause nach Satz 2: 1.00 s (sonst 0.40 s)", stdout)
        # ohne das Feld: genau der Aufruf wie bisher (kein „pausen“ dabei)
        story.write_text(json.dumps({"text": "Eins. Zwei. Drei."}), encoding="utf-8")
        with mock.patch.object(tts, "make_voice", side_effect=self.fake_voice):
            code, stdout, stderr = run_main(["--story", str(story), "--out", str(self.tmp / "081.mp3")])
        self.assertEqual(code, 0, stderr)
        self.assertEqual(self.seen[2], {"engine": "piper", "rate": 1.1, "voice": tts.DEFAULT_VOICE, "pause": 0.4})
        self.assertNotIn("Extra-Pause", stdout)

    def test_bad_pausen_is_german_error(self):
        story = self.tmp / "081-test.json"
        story.write_text(json.dumps({"text": "Eins. Zwei.", "pausen": {"2": 1.0}}), encoding="utf-8")
        with mock.patch.object(tts, "make_voice", side_effect=AssertionError("nicht sprechen")):
            code, _, stderr = run_main(["--story", str(story), "--out", str(self.tmp / "x.mp3")])
        self.assertEqual(code, 1)
        self.assertIn("„pausen“: Satz \"2\" geht nicht", stderr)
        self.assertIn("nach dem letzten Satz gibt es keine Pause", stderr)

    def test_bad_pause_and_same_file(self):
        story = write_story(self.tmp, "Hallo.")
        with mock.patch.object(tts, "make_voice", side_effect=AssertionError("nicht sprechen")):
            for args, wanted in ((["--pause", "-0.1"], "--pause muss zwischen 0 und 2"),
                                 (["--pause", "5"], "--pause muss zwischen 0 und 2"),
                                 (["--pause", "nan"], "--pause muss zwischen 0 und 2"),
                                 (["--zeiten", str(self.tmp / "x.mp3")], "verschiedene Dateien")):
                with self.subTest(args=args):
                    code, _, stderr = run_main(["--story", str(story), "--out", str(self.tmp / "x.mp3"), *args])
                    self.assertEqual(code, 2)
                    self.assertIn(wanted, stderr)

    def test_piper_error_is_german_exit_1(self):
        story = write_story(self.tmp, "Hallo.")
        with mock.patch.object(tts, "make_voice", side_effect=tts.PiperError("Die Verbindung zu x ist gesperrt.")):
            code, _, stderr = run_main(["--engine", "piper", "--story", str(story), "--out", str(self.tmp / "x.mp3")],
                                       {"GOOGLE_API_KEY": KEY})
        self.assertEqual(code, 1)
        self.assertIn("Fehler: Die Verbindung zu x ist gesperrt.", stderr)

    def test_vorbereiten(self):
        with mock.patch.object(tts, "piper_to_file", return_value=1.9) as synth:
            code, stdout, stderr = run_main(["--vorbereiten"])
        self.assertEqual(code, 0, stderr)
        self.assertIn("Stimme: kostenlos (Piper, thorsten-medium)", stdout)
        self.assertIn("Bereit: Piper 1.9.2", stdout)
        self.assertEqual(synth.call_args.args[2].suffix, ".mp3")
        with mock.patch.object(tts, "piper_to_file", side_effect=tts.PiperError("kaputt")):
            code, _, stderr = run_main(["--vorbereiten", "--engine", "piper"], {"GOOGLE_API_KEY": KEY})
        self.assertEqual(code, 1)
        self.assertIn("Fehler: kaputt", stderr)

    def test_vorbereiten_google(self):
        with mock.patch.object(tts, "piper_to_file", side_effect=AssertionError("kein Piper")):
            code, stdout, _ = run_main(["--vorbereiten"], {"GOOGLE_API_KEY": KEY}, setting="google")
            self.assertEqual(code, 0)
            self.assertIn("nichts vorzubereiten", stdout)
            self.assertNotIn(KEY, stdout)
            code, _, stderr = run_main(["--vorbereiten", "--engine", "google"])
        self.assertEqual(code, 1)
        self.assertIn("GOOGLE_API_KEY ist nicht gesetzt", stderr)

    def test_list_voices_without_key(self):
        code, stdout, _ = run_main(["--list-voices"])
        self.assertEqual(code, 0)
        self.assertIn("de_DE-thorsten-medium", stdout)

    def test_story_without_text_string_is_german_error(self):
        story = self.tmp / "001-null.json"
        story.write_text('{"title": "x", "text": null}', encoding="utf-8")
        for env in ({}, {"GOOGLE_API_KEY": KEY}):  # beide Stimmen
            with self.subTest(env=sorted(env)), \
                    mock.patch.object(tts, "make_voice", side_effect=AssertionError("nicht sprechen")), \
                    mock.patch.object(tts.urllib.request, "urlopen", side_effect=AssertionError("kein Google")):
                code, _, stderr = run_main(["--story", str(story), "--out", str(self.tmp / "x.mp3")], env)
            self.assertEqual(code, 1)
            self.assertIn("hat keinen Sprechtext", stderr)
            self.assertNotIn("Traceback", stderr)


class RunTest(unittest.TestCase):
    def test_stdin_is_closed_without_text(self):
        """ffmpeg & Co. dürfen die Eingabe des Aufrufers nicht mitlesen (Schleifen mit „while read“)."""
        code = "import sys; print(repr(sys.stdin.read()))"
        try:
            os.fstat(0)
        except OSError:
            self.skipTest("stdin des Testprozesses ist geschlossen")
        read_end, write_end = os.pipe()
        os.write(write_end, b"naechste Zeile des Aufrufers\n")
        os.close(write_end)
        saved = os.dup(0)
        os.dup2(read_end, 0)  # Eingabe des Testprozesses = Pipe mit Daten
        try:
            without = tts._run([sys.executable, "-c", code], timeout=60).stdout.strip()
            with_text = tts._run([sys.executable, "-c", code], timeout=60, stdin="Hallo").stdout.strip()
            rest = os.read(0, 100)
        finally:
            os.dup2(saved, 0)
            os.close(saved)
            os.close(read_end)
        self.assertEqual(without, "''")
        self.assertEqual(with_text, "'Hallo'")
        self.assertEqual(rest, b"naechste Zeile des Aufrufers\n")  # nichts weggelesen


# ---------------------------------------------------------------- Piper: Downloads
class Files(http.server.BaseHTTPRequestHandler):
    """/<modus>/<datei>: good, short (bricht ab), flaky (1. Mal kurz), wrong-hash, wrong-size, moved, cdn, gone."""
    content = b""
    hits: dict = {}

    def log_message(self, *args):
        pass

    def do_GET(self):
        mode = self.path.strip("/").split("/")[0]
        Files.hits[mode] = Files.hits.get(mode, 0) + 1
        body = Files.content
        if mode == "moved":
            return self.redirect("/good/" + self.path.split("/", 2)[2])
        if mode == "cdn":
            return self.redirect("https://cdn.gesperrt.invalid/datei")
        if mode == "gone":
            self.send_response(404)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        if mode == "wrong-hash":
            body = bytes(b ^ 1 for b in body)
        if mode == "wrong-size":
            body = body[:-10]
        self.send_response(200)
        self.send_header("Content-Length", str(len(Files.content) if mode in ("short", "flaky") else len(body)))
        self.end_headers()
        if mode == "short" or (mode == "flaky" and Files.hits[mode] == 1):
            self.wfile.write(body[:len(body) // 2])
            self.close_connection = True
            return
        self.wfile.write(body)

    def redirect(self, location):
        self.send_response(302)
        self.send_header("Location", location)
        self.send_header("Content-Length", "0")
        self.end_headers()


class BlockingProxy(http.server.BaseHTTPRequestHandler):
    """Spielt die Netzwerk-Sperre: jeder CONNECT wird mit 403 abgelehnt."""
    hosts: list = []

    def log_message(self, *args):
        pass

    def do_CONNECT(self):
        BlockingProxy.hosts.append(self.path)
        self.send_response(403, "Forbidden")
        self.send_header("Content-Length", "0")
        self.end_headers()
        self.close_connection = True


def serve(handler):
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    server.daemon_threads = True
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server


class DownloadTest(unittest.TestCase):
    NAME = "stimme.onnx"

    @classmethod
    def setUpClass(cls):
        cls.files = serve(Files)
        cls.proxy = serve(BlockingProxy)
        cls.base = f"http://127.0.0.1:{cls.files.server_address[1]}"

    @classmethod
    def tearDownClass(cls):
        for server in (cls.files, cls.proxy):
            server.shutdown()
            server.server_close()

    def setUp(self):
        Files.content = os.urandom(300_000)
        Files.hits = {}
        BlockingProxy.hosts = []
        self.tmp = Path(tempfile.mkdtemp(prefix="tts-dl-"))
        self.addCleanup(shutil.rmtree, self.tmp, True)
        files = {self.NAME: (len(Files.content), hashlib.sha256(Files.content).hexdigest())}
        env = {k: v for k, v in os.environ.items() if k not in PROXY_VARS}
        for patcher in (mock.patch.object(tts, "PIPER_FILES", files),
                        mock.patch.dict(os.environ, {**env, "HOME": str(self.tmp)}, clear=True),
                        mock.patch.object(tts.time, "sleep")):
            self.mocked = patcher.start()
            self.addCleanup(patcher.stop)
        self.sleep = self.mocked
        self.out, self.err = io.StringIO(), io.StringIO()
        for redirect in (contextlib.redirect_stdout(self.out), contextlib.redirect_stderr(self.err)):
            redirect.__enter__()
            self.addCleanup(redirect.__exit__, None, None, None)

    def fetch(self, mode):
        with mock.patch.object(tts, "PIPER_URL", f"{self.base}/{mode}/"):
            return tts.fetch(self.NAME, tts.cache_dir())

    def leftovers(self):
        return sorted(p.name for p in tts.cache_dir().glob("*"))

    def test_cache_is_in_home(self):
        self.assertEqual(tts.cache_dir(), self.tmp / ".cache" / "rryum")

    def test_good_file(self):
        path = self.fetch("good")
        self.assertEqual(path, self.tmp / ".cache" / "rryum" / self.NAME)
        self.assertEqual(path.read_bytes(), Files.content)
        self.assertEqual(self.leftovers(), [self.NAME])
        self.fetch("good")  # schon da und geprüft: kein zweiter Download
        self.assertEqual(Files.hits, {"good": 1})

    def test_redirect_is_followed(self):
        self.assertEqual(self.fetch("moved").read_bytes(), Files.content)
        self.assertEqual(Files.hits, {"moved": 1, "good": 1})

    def assert_fails(self, mode, words):
        with self.assertRaises(tts.PiperError) as ctx:
            self.fetch(mode)
        msg = str(ctx.exception)
        for word in words:
            self.assertIn(word, msg)
        self.assertEqual(self.leftovers(), [])  # keine halben oder falschen Dateien
        return msg

    def test_wrong_size(self):
        self.assert_fails("wrong-size", ["nach 3 Versuchen", "statt", "youtube-agent-skill"])
        self.assertEqual(Files.hits["wrong-size"], 3)
        self.assertEqual([c.args[0] for c in self.sleep.call_args_list], list(tts.RETRY_WAITS))

    def test_wrong_hash(self):
        self.assert_fails("wrong-hash", ["Prüfsumme", "beschädigt"])
        self.assertEqual(Files.hits["wrong-hash"], 3)

    def test_partial_download(self):
        self.assert_fails("short", ["unvollständig"])

    def test_partial_then_good(self):
        self.assertEqual(self.fetch("flaky").read_bytes(), Files.content)
        self.assertEqual(Files.hits["flaky"], 2)
        self.sleep.assert_called_once_with(tts.RETRY_WAITS[0])
        self.assertEqual(self.leftovers(), [self.NAME])

    def test_corrupt_file_in_cache_is_replaced(self):
        folder = tts.cache_dir()
        folder.mkdir(parents=True)
        (folder / self.NAME).write_bytes(b"kaputt")
        self.assertEqual(self.fetch("good").read_bytes(), Files.content)
        self.assertIn("beschädigt", self.out.getvalue())

    def test_old_part_files_are_removed_even_if_cached(self):
        self.fetch("good")
        folder = tts.cache_dir()
        old, fresh = folder / f"{self.NAME}.111.part", folder / f"{self.NAME}.222.part"
        old.write_bytes(b"Rest eines abgebrochenen Laufs")
        fresh.write_bytes(b"laeuft vielleicht noch")
        os.utime(old, (old.stat().st_atime - 3600, old.stat().st_mtime - 3600))
        self.fetch("good")
        self.assertEqual(Files.hits, {"good": 1})  # kein neuer Download
        self.assertEqual(self.leftovers(), sorted([self.NAME, fresh.name]))

    def test_not_found_is_not_retried(self):
        self.assert_fails("gone", ["HTTP 404"])
        self.assertEqual(Files.hits["gone"], 1)

    def test_blocked_host_is_named(self):
        proxy = f"http://127.0.0.1:{self.proxy.server_address[1]}"
        with mock.patch.dict(os.environ, {"https_proxy": proxy, "HTTPS_PROXY": proxy}), \
                mock.patch.object(tts, "PIPER_URL", "https://huggingface.invalid/stimmen/"), \
                self.assertRaises(tts.PiperError) as ctx:
            tts.fetch(self.NAME, tts.cache_dir())
        msg = str(ctx.exception)
        self.assertIn("huggingface.invalid", msg)
        self.assertIn("gesperrt", msg)
        self.assertIn("„youtube-agent-skill“", msg)
        self.assertEqual(BlockingProxy.hosts, ["huggingface.invalid:443"])
        self.sleep.assert_not_called()  # Sperre: kein sinnloses Wiederholen

    def test_blocked_redirect_target_is_named(self):
        proxy = f"http://127.0.0.1:{self.proxy.server_address[1]}"
        with mock.patch.dict(os.environ, {"https_proxy": proxy, "HTTPS_PROXY": proxy}):
            msg = self.assert_fails("cdn", ["cdn.gesperrt.invalid", "youtube-agent-skill"])
        self.assertNotIn("127.0.0.1", msg.split("(")[0])


# ---------------------------------------------------------------- Piper: Python-Umgebung
class FakeSystem:
    """Ersetzt subprocess.run: venv anlegen, pip install und den Check des Hilfsskripts."""

    def __init__(self, versions=("1.9.2",), venv_rc=0, pip_rc=0, pip_output=""):
        self.versions = list(versions)
        self.venv_rc, self.pip_rc, self.pip_output = venv_rc, pip_rc, pip_output
        self.calls = []

    def __call__(self, cmd, **kwargs):
        cmd = [str(c) for c in cmd]
        self.calls.append(cmd)
        if cmd[1:3] == ["-m", "venv"]:
            if self.venv_rc == 0:
                python = tts.venv_python(Path(cmd[3]))
                python.parent.mkdir(parents=True, exist_ok=True)
                python.write_text("# Platzhalter")
            return subprocess.CompletedProcess(cmd, self.venv_rc, "", "Error: ensurepip is not available")
        if cmd[1:4] == ["-m", "pip", "install"]:
            return subprocess.CompletedProcess(cmd, self.pip_rc, "", self.pip_output)
        if cmd[-1] == "--check":
            version = self.versions.pop(0) if len(self.versions) > 1 else self.versions[0]
            if version is None:
                return subprocess.CompletedProcess(cmd, 1, "", "ImportError: libonnxruntime fehlt")
            if version == "startet nicht":  # z. B. bin/python ist keine ausführbare Datei mehr
                raise PermissionError(13, "Permission denied", cmd[0])
            return subprocess.CompletedProcess(cmd, 0, json.dumps({"piper_tts": version}) + "\n", "")
        raise AssertionError(f"unerwarteter Aufruf: {cmd}")

    def kinds(self):
        out = []
        for c in self.calls:
            out.append("venv" if c[1:3] == ["-m", "venv"] else "pip" if "pip" in c else "check")
        return out


class VenvTest(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix="tts-venv-"))
        self.addCleanup(shutil.rmtree, self.tmp, True)
        patcher = mock.patch.dict(os.environ, {"HOME": str(self.tmp)})
        patcher.start()
        self.addCleanup(patcher.stop)
        self.venv = self.tmp / ".cache" / "rryum" / "piper-venv"

    def ensure(self, system):
        with mock.patch.object(tts.subprocess, "run", side_effect=system), \
                contextlib.redirect_stdout(io.StringIO()) as out:
            try:
                return tts.ensure_venv(), out.getvalue()
            finally:
                self.output = out.getvalue()

    def make_venv(self, marker=True):
        python = tts.venv_python(self.venv)
        python.parent.mkdir(parents=True)
        python.write_text("# alt")
        if marker:
            (self.venv / tts.VENV_MARKER).write_text("piper-tts==1.9.2\n")

    def test_fresh_install(self):
        system = FakeSystem()
        python, out = self.ensure(system)
        self.assertEqual(python, tts.venv_python(self.venv))
        self.assertEqual(system.kinds(), ["venv", "pip", "check"])
        venv_cmd, pip_cmd, check_cmd = system.calls
        self.assertEqual(venv_cmd, [sys.executable, "-m", "venv", str(self.venv)])
        self.assertEqual(pip_cmd[0], str(python))  # nie ins System-Python installieren
        self.assertIn("piper-tts==1.9.2", pip_cmd)
        self.assertEqual(check_cmd[:3], [str(python), "-I", str(tts.HELPER)])
        self.assertEqual((self.venv / tts.VENV_MARKER).read_text(), "piper-tts==1.9.2\n")
        self.assertIn("einmalig", out)

    def test_healthy_venv_is_reused(self):
        self.make_venv()
        system = FakeSystem()
        self.ensure(system)
        self.assertEqual(system.kinds(), ["check"])

    def test_half_venv_is_rebuilt(self):
        self.make_venv(marker=False)
        (self.venv / "rest.txt").write_text("vom abgebrochenen Lauf")
        system = FakeSystem()
        self.ensure(system)
        self.assertEqual(system.kinds(), ["venv", "pip", "check"])
        self.assertFalse((self.venv / "rest.txt").exists())
        self.assertIn("neu gebaut", self.output)

    def test_broken_venv_is_rebuilt_once(self):
        self.make_venv()
        system = FakeSystem(versions=[None, "1.9.2"])
        self.ensure(system)
        self.assertEqual(system.kinds(), ["check", "venv", "pip", "check"])

    def test_python_that_does_not_start_is_rebuilt(self):
        self.make_venv()
        system = FakeSystem(versions=["startet nicht", "1.9.2"])
        self.ensure(system)
        self.assertEqual(system.kinds(), ["check", "venv", "pip", "check"])
        self.assertIn("lässt sich nicht starten", self.output)
        self.assertIn("neu gebaut", self.output)

    def test_wrong_version_is_rebuilt(self):
        self.make_venv()
        system = FakeSystem(versions=["1.2.0", "1.9.2"])
        self.ensure(system)
        self.assertEqual(system.kinds(), ["check", "venv", "pip", "check"])

    def test_still_broken_after_rebuild(self):
        self.make_venv()
        system = FakeSystem(versions=[None])
        with self.assertRaises(tts.PiperError) as ctx:
            self.ensure(system)
        self.assertIn("auch nach dem Neubau", str(ctx.exception))
        self.assertEqual(system.kinds(), ["check", "venv", "pip", "check"])  # genau einmal neu gebaut

    def test_venv_module_missing(self):
        with self.assertRaises(tts.PiperError) as ctx:
            self.ensure(FakeSystem(venv_rc=1))
        self.assertIn("python3-venv", str(ctx.exception))
        self.assertFalse(self.venv.exists())

    def test_pip_blocked_names_hosts(self):
        output = ("WARNING: Retrying ... ProxyError('Cannot connect to proxy.', "
                  "OSError('Tunnel connection failed: 403 Forbidden')): /simple/piper-tts/\n"
                  "ERROR: Could not fetch URL https://pypi.org/simple/piper-tts/\n"
                  "Looking in indexes: https://nutzer:geheim@pypi.org/simple\n")
        with self.assertRaises(tts.PiperError) as ctx:
            self.ensure(FakeSystem(pip_rc=1, pip_output=output))
        msg = str(ctx.exception)
        self.assertIn("pypi.org", msg)
        self.assertIn("„youtube-agent-skill“", msg)
        self.assertNotIn("geheim", msg)

    def test_pip_other_error_shows_tail_without_secrets(self):
        output = "Collecting piper-tts==1.9.2\n  from https://nutzer:geheim@example.invalid/simple\nERROR: kaputt\n"
        with self.assertRaises(tts.PiperError) as ctx:
            self.ensure(FakeSystem(pip_rc=1, pip_output=output))
        msg = str(ctx.exception)
        self.assertIn("ERROR: kaputt", msg)
        self.assertIn("https://***@example.invalid", msg)
        self.assertNotIn("geheim", msg)


# ---------------------------------------------------------------- Piper: Sprechen + Lautheit
@unittest.skipUnless(HAVE_FFMPEG, "ffmpeg/ffprobe fehlen")
class PiperSynthTest(unittest.TestCase):
    """Echtes ffmpeg, nachgebautes Hilfsskript: je Satz eine WAV mit bekannter Stille davor und danach."""
    LEAD_S, TRAIL_S = 0.21, 0.19  # so viel Stille liefert der falsche Piper um jeden Satz (echter: ~0,15–0,25 s)

    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix="tts-synth-"))
        self.addCleanup(shutil.rmtree, self.tmp, True)
        self.python = self.tmp / "venv" / "bin" / "python"
        self.model = self.tmp / "stimme.onnx"
        self.helper_calls = []
        for patcher in (mock.patch.object(tts, "ensure_venv", return_value=self.python),
                        mock.patch.object(tts, "ensure_voice", return_value=self.model),
                        mock.patch.object(tts.subprocess, "run", side_effect=self.fake_run)):
            patcher.start()
            self.addCleanup(patcher.stop)

    @staticmethod
    def seconds_for(sentence: str) -> float:
        return 0.3 + 0.05 * len(sentence)  # hörbare Länge eines Satzes beim falschen Piper

    def fake_run(self, cmd, **kwargs):
        cmd = [str(c) for c in cmd]
        if cmd[0] != str(self.python):
            return REAL_RUN(cmd, **kwargs)  # ffmpeg/ffprobe laufen echt
        sentences = json.loads(kwargs.get("input") or "null")
        self.helper_calls.append((cmd, sentences))
        if any("Fehler" in x for x in sentences):
            return subprocess.CompletedProcess(cmd, 1, "", "Piper-Fehler: RuntimeError: kaputt")
        folder = Path(cmd[cmd.index("--ordner") + 1])
        done = []
        for i, sentence in enumerate(sentences, 1):
            fake_wav(folder / f"satz-{i:03d}.wav", self.seconds_for(sentence), 22050, self.LEAD_S, self.TRAIL_S)
            done.append({"datei": f"satz-{i:03d}.wav", "samples": 0})
        return subprocess.CompletedProcess(cmd, 0, json.dumps({"saetze": done, "abtastrate": 22050}) + "\n", "")

    def test_mp3_loudness_and_format(self):
        out = self.tmp / "work" / "001.mp3"
        seconds = tts.piper_to_file("Hallo Welt. Zweiter Satz.", 1.1, out, pause=0.4)
        (cmd, sentences), = self.helper_calls
        self.assertEqual(cmd[:3], [str(self.python), "-I", str(tts.HELPER)])
        self.assertEqual(cmd[cmd.index("--model") + 1], str(self.model))
        self.assertIn("--saetze", cmd)
        self.assertEqual(cmd[cmd.index("--length-scale") + 1], "0.9091")  # 1 / 1.1
        self.assertEqual(cmd[cmd.index("--sentence-silence") + 1], "0.0")
        self.assertEqual(sentences, ["Hallo Welt.", "Zweiter Satz."])  # ein Aufruf, Satz für Satz
        m = measure(out)
        self.assertEqual((m["codec"], m["rate"], m["channels"]), ("mp3", 44100, 1))
        self.assertAlmostEqual(m["kbps"], 128, delta=3)
        speech = sum(self.seconds_for(x) for x in sentences)
        self.assertAlmostEqual(seconds, ffprobe_length(out), places=3)
        # 0,03 s davor + Sprache + 0,4 s Pause + 0,05 s danach (+ MP3-Rand < 0,06 s)
        self.assertGreater(seconds, tts.LEAD + speech + 0.4 + tts.TRAIL - 0.01)
        self.assertLess(seconds, tts.LEAD + speech + 0.4 + tts.TRAIL + 0.08)
        self.assertAlmostEqual(m["lufs"], -16.0, delta=1.0)
        self.assertEqual(sorted(p.name for p in out.parent.iterdir()), ["001.mp3"])  # keine Reste

    def test_timings_match_the_mp3(self):
        out = self.tmp / "work" / "005.mp3"
        pairs = [("Bei uns wachsen Mützen.", "Bei uns wachsen Mützen."), ("😳", ""),
                 ("Ruf die 112 an!", "Ruf die eins eins zwei an!"), ("Ende.", "Ende.")]
        timings = tts.make_voice(pairs, out, engine="piper", rate=1.0, pause=0.35)
        (cmd, sentences), = self.helper_calls
        self.assertEqual(sentences, ["Bei uns wachsen Mützen.", "Ruf die eins eins zwei an!", "Ende."])  # stumm: weg
        self.assertEqual(cmd[cmd.index("--length-scale") + 1], "1.0000")
        rows = timings["saetze"]
        self.assertEqual([r["nr"] for r in rows], [1, 2, 3, 4])
        self.assertEqual([r["text"] for r in rows], [t for t, _ in pairs])  # Text wie in der Geschichte
        self.assertEqual(set(rows[0]), {"nr", "text", "start", "ende"})
        self.assertAlmostEqual(rows[0]["start"], tts.LEAD, delta=0.001)
        self.assertEqual((rows[1]["start"], rows[1]["ende"]), (rows[0]["ende"], rows[0]["ende"]))  # stummer Satz
        self.assertAlmostEqual(rows[2]["start"] - rows[0]["ende"], 0.35, delta=0.001)
        self.assertAlmostEqual(rows[3]["start"] - rows[2]["ende"], 0.35, delta=0.001)
        for row, said in zip((rows[0], rows[2], rows[3]), sentences):
            self.assertAlmostEqual(row["ende"] - row["start"], self.seconds_for(said), delta=0.001)
        self.assertEqual(timings["dauer"], round(ffprobe_length(out), 3))  # = Länge, wie make_video.py misst
        self.assertLessEqual(rows[-1]["ende"] + tts.TRAIL, timings["dauer"])
        # im dekodierten MP3 beginnt jeder Satz genau dort, wo die Zeiten es sagen (Lautheit, 44,1 kHz, MP3)
        samples = decode(out)
        for row in (rows[0], rows[2], rows[3]):
            found = onset(samples, row["start"])
            self.assertIsNotNone(found)
            self.assertAlmostEqual(found, row["start"], delta=0.005)
            gap = samples[int((row["start"] - 0.3) * 44100):int((row["start"] - 0.03) * 44100)]
            if row is not rows[0]:
                self.assertLess(max(abs(v) for v in gap), 300, "Pause vor dem Satz ist nicht still")

    def test_pausen_shift_the_timings_in_the_mp3(self):
        # Feld "pausen" (Film 081): nach Satz 1 genau 1,0 s Stille – die Satzzeiten danach rücken mit, und im
        # dekodierten MP3 beginnt Satz 2 genau dort, wo die Zeiten es sagen
        out = self.tmp / "work" / "081.mp3"
        pairs = [("Eins zwei drei.", "Eins zwei drei."), ("Vier fünf.", "Vier fünf."), ("Sechs.", "Sechs.")]
        timings = tts.make_voice(pairs, out, engine="piper", rate=1.0, pause=0.4, pausen={1: 1.0})
        rows = timings["saetze"]
        self.assertAlmostEqual(rows[1]["start"] - rows[0]["ende"], 1.0, delta=0.001)
        self.assertAlmostEqual(rows[2]["start"] - rows[1]["ende"], 0.4, delta=0.001)
        self.assertEqual(timings["dauer"], round(ffprobe_length(out), 3))
        samples = decode(out)
        found = onset(samples, rows[1]["start"])
        self.assertIsNotNone(found)
        self.assertAlmostEqual(found, rows[1]["start"], delta=0.005)
        stille = samples[int((rows[0]["ende"] + 0.08) * 44100):int((rows[1]["start"] - 0.03) * 44100)]
        self.assertGreater(len(stille), 0.8 * 44100)
        self.assertLess(max(abs(v) for v in stille), 300, "die lange Pause ist nicht still")

    def test_wav_output(self):
        out = self.tmp / "001.wav"
        seconds = tts.piper_to_file("Hallo.", 0.8, out, pause=0.4)
        self.assertEqual(out.read_bytes()[:4], b"RIFF")
        m = measure(out)
        self.assertEqual((m["codec"], m["rate"], m["channels"]), ("pcm_s16le", 44100, 1))
        self.assertAlmostEqual(m["lufs"], -16.0, delta=1.0)
        self.assertAlmostEqual(seconds, tts.LEAD + self.seconds_for("Hallo.") + tts.TRAIL, delta=0.002)
        cmd = self.helper_calls[0][0]
        self.assertEqual(cmd[cmd.index("--length-scale") + 1], "1.2500")

    def test_pause_from_config_when_not_given(self):
        with mock.patch.object(tts, "pause_setting", return_value=0.25):
            timings = tts.make_voice([("A eins.", "A eins."), ("B zwei.", "B zwei.")], self.tmp / "x.mp3")
        a, b = timings["saetze"]
        self.assertAlmostEqual(b["start"] - a["ende"], 0.25, delta=0.001)

    def test_main_with_zeiten_end_to_end(self):
        story = write_story(self.tmp, "Eins zwei drei. Vier fünf! Sechs.")
        out, zeiten = self.tmp / "w" / "001.mp3", self.tmp / "w" / "001-zeiten.json"
        code, stdout, stderr = run_main(["--story", str(story), "--out", str(out), "--zeiten", str(zeiten)],
                                        pause=0.4)
        self.assertEqual(code, 0, stderr)
        data = json.loads(zeiten.read_text(encoding="utf-8"))
        self.assertEqual([x["text"] for x in data["saetze"]], ["Eins zwei drei.", "Vier fünf!", "Sechs."])
        self.assertEqual(data["dauer"], round(ffprobe_length(out), 3))
        self.assertIn("Satzzeiten gespeichert", stdout)

    def test_helper_error(self):
        out = self.tmp / "001.mp3"
        with self.assertRaises(tts.PiperError) as ctx:
            tts.piper_to_file("Fehler bitte.", 1.1, out)
        self.assertIn("RuntimeError: kaputt", str(ctx.exception))
        self.assertFalse(out.exists())

    def test_only_emojis_is_an_error(self):
        with self.assertRaises(tts.PiperError) as ctx:
            tts.make_voice([("😳", "")], self.tmp / "x.mp3")
        self.assertIn("keinen Sprechtext", str(ctx.exception))
        self.assertEqual(self.helper_calls, [])


@unittest.skipUnless(HAVE_FFMPEG, "ffmpeg/ffprobe fehlen")
class GoogleTimingsTest(unittest.TestCase):
    """--zeiten mit Google: eine Anfrage pro Satz, echte MP3-Antworten (von ffmpeg gebaut)."""

    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix="tts-gzeiten-"))
        self.addCleanup(shutil.rmtree, self.tmp, True)
        self.requests = []

    def mp3(self, seconds):
        wav, mp3 = self.tmp / f"g{seconds}.wav", self.tmp / f"g{seconds}.mp3"
        fake_wav(wav, seconds, 24000, 0.12, 0.15)
        REAL_RUN(["ffmpeg", "-v", "error", "-y", "-i", str(wav), "-c:a", "libmp3lame", "-b:a", "64k", str(mp3)],
                 check=True)
        return mp3.read_bytes()

    def test_one_request_per_sentence(self):
        replies = [self.mp3(0.8), self.mp3(1.3), self.mp3(0.6)]

        def fake(req, timeout=None):
            self.requests.append(json.loads(req.data)["input"]["text"])
            return google_response(replies[len(self.requests) - 1])
        story = write_story(self.tmp, "Ruf die 112 an. Zweiter Satz 😳. Dritter!")
        out, zeiten = self.tmp / "001.mp3", self.tmp / "001-zeiten.json"
        with mock.patch.object(tts.urllib.request, "urlopen", side_effect=fake):
            code, stdout, stderr = run_main(["--story", str(story), "--out", str(out), "--zeiten", str(zeiten),
                                             "--pause", "0.4"], {"GOOGLE_API_KEY": KEY}, setting="google")
        self.assertEqual(code, 0, stderr)
        self.assertEqual(self.requests, ["Ruf die eins eins zwei an.", "Zweiter Satz.", "Dritter!"])
        self.assertIn("eine Anfrage pro Satz", stdout)
        self.assertNotIn(KEY, stdout + stderr)
        data = json.loads(zeiten.read_text(encoding="utf-8"))
        rows = data["saetze"]
        self.assertEqual([r["text"] for r in rows], ["Ruf die 112 an.", "Zweiter Satz 😳.", "Dritter!"])
        for (a, b), want in zip(zip(rows, rows[1:]), (0.4, 0.4)):
            self.assertAlmostEqual(b["start"] - a["ende"], want, delta=0.003)
        for row, seconds in zip(rows, (0.8, 1.3, 0.6)):
            self.assertAlmostEqual(row["ende"] - row["start"], seconds, delta=0.02)  # MP3 schneidet minimal
        self.assertEqual(data["dauer"], round(ffprobe_length(out), 3))
        samples = decode(out)
        for row in rows:
            self.assertAlmostEqual(onset(samples, row["start"]), row["start"], delta=0.01)


# ---------------------------------------------------------------- echter Piper (wenn eingerichtet)
def piper_ready() -> bool:
    cache = tts.cache_dir()
    return (HAVE_FFMPEG and (cache / "piper-venv" / tts.VENV_MARKER).is_file()
            and all((cache / name).is_file() for name in tts.PIPER_FILES))


@unittest.skipUnless(piper_ready(), "kostenlose Stimme nicht eingerichtet (python3 studio/tts.py --vorbereiten)")
class RealPiperTest(unittest.TestCase):
    def test_end_to_end_mp3(self):
        tmp = Path(tempfile.mkdtemp(prefix="tts-echt-"))
        self.addCleanup(shutil.rmtree, tmp, True)
        story = write_story(tmp, "Wenn du im Aufzug feststeckst, bleib ruhig. Drück den Notruf-Knopf "
                                 "oder ruf die 112 an 😳. Warte dann, bis Hilfe kommt.")
        out = tmp / "work" / "001.mp3"
        env = {k: v for k, v in os.environ.items() if k not in tts.KEY_VARS}
        env["PYTHONDONTWRITEBYTECODE"] = "1"
        r = REAL_RUN([sys.executable, "-B", str(STUDIO / "tts.py"), "--story", str(story), "--out", str(out)],
                     capture_output=True, text=True, env=env, timeout=600)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("Stimme: kostenlos (Piper, thorsten-medium)", r.stdout)
        m = measure(out)
        self.assertEqual((m["codec"], m["rate"], m["channels"]), ("mp3", 44100, 1))
        self.assertGreater(m["seconds"], 3.0)
        self.assertAlmostEqual(m["lufs"], -16.0, delta=1.0)

    def test_zeiten_match_real_voice(self):
        """Echter Piper: Satzzeiten und MP3 passen zusammen (erste Laute, Pausen, Länge)."""
        tmp = Path(tempfile.mkdtemp(prefix="tts-echt-zeiten-"))
        self.addCleanup(shutil.rmtree, tmp, True)
        story = write_story(tmp, "Bei uns wachsen Mützen auf Bäumen. Jori pflückt eine. Sie passt! "
                                 "Oma sagt: Das ist normal.")
        out, zeiten = tmp / "work" / "001.mp3", tmp / "work" / "001-zeiten.json"
        env = {k: v for k, v in os.environ.items() if k not in tts.KEY_VARS}
        env["PYTHONDONTWRITEBYTECODE"] = "1"
        r = REAL_RUN([sys.executable, "-B", str(STUDIO / "tts.py"), "--story", str(story), "--out", str(out),
                      "--zeiten", str(zeiten), "--pause", "0.4"],
                     capture_output=True, text=True, env=env, timeout=600)
        self.assertEqual(r.returncode, 0, r.stderr)
        data = json.loads(zeiten.read_text(encoding="utf-8"))
        rows = data["saetze"]
        self.assertEqual([x["text"] for x in rows], ["Bei uns wachsen Mützen auf Bäumen.", "Jori pflückt eine.",
                                                     "Sie passt!", "Oma sagt:", "Das ist normal."])
        self.assertEqual([x["nr"] for x in rows], [1, 2, 3, 4, 5])
        self.assertAlmostEqual(rows[0]["start"], tts.LEAD, delta=0.002)  # erstes Wort sofort
        for a, b in zip(rows, rows[1:]):
            self.assertAlmostEqual(b["start"] - a["ende"], 0.4, delta=0.002)
            self.assertGreater(a["ende"] - a["start"], 0.3)
        self.assertEqual(data["dauer"], round(ffprobe_length(out), 3))
        self.assertLess(data["dauer"] - rows[-1]["ende"], 0.15)
        samples = decode(out)
        for row in rows:  # erster hörbarer Laut im fertigen MP3 = start (± 25 ms)
            found = onset(samples, row["start"], db=-40)
            self.assertIsNotNone(found, row)
            self.assertAlmostEqual(found, row["start"], delta=0.025)

    def test_112_is_spoken_as_digits(self):
        python = tts.venv_python(tts.cache_dir() / "piper-venv")
        model = tts.cache_dir() / f"{tts.PIPER_VOICE}.onnx"

        def phonemes(text):
            r = REAL_RUN([str(python), "-I", str(tts.HELPER), "--model", str(model), "--phonemize"],
                         input=text, capture_output=True, text=True, encoding="utf-8", timeout=300)
            self.assertEqual(r.returncode, 0, r.stderr)
            return " ".join(json.loads(r.stdout))
        raw = phonemes("Ruf die 112 an.")
        spoken = phonemes(tts.speech_text("Ruf die 112 an."))
        self.assertIn("hˈʊndɜt", raw)  # ohne Anpassung: „hundertzwölf“
        self.assertNotIn("hˈʊndɜt", spoken)
        self.assertNotIn("tsvˈœlf", spoken)
        self.assertIn("aɪns aɪns tsvˈaɪ", spoken)



# ================================================================ Englisch (studio/ENGLISCH.md)
def import_studio(name):
    sys.dont_write_bytecode = True
    sys.path.insert(0, str(STUDIO))
    try:
        return __import__(name)
    finally:
        sys.path.remove(str(STUDIO))


cbh = import_studio("chatterbox_sprechen")  # reine Hilfsfunktionen (numpy & Co. werden erst beim Sprechen geladen)
make_video = import_studio("make_video")
EN_STORIES = sorted((STUDIO / "stories" / "en").glob("*.json"))


def write_en_story(folder: Path, text: str, name: str = "012-test.json", **extra) -> Path:
    path = folder / name
    path.write_text(json.dumps({"title": "Title", "hook": "Hook", "sprache": "en", "text": text, **extra},
                               ensure_ascii=False), encoding="utf-8")
    return path


def run_main_en(argv, einstellung=None, pause=0.4):
    """tts.main() mit "stimme_en" aus config.json = einstellung (Standard: Chatterbox wie im Repository)."""
    with mock.patch.object(tts, "stimme_en_setting",
                           return_value=tts.en_setting_from(einstellung if einstellung is not None else
                                                            {"satzpause": 0.4})):
        return run_main(argv, pause=pause)


class EnglishSettingTest(unittest.TestCase):
    def test_defaults(self):
        s = tts.en_setting_from(None)
        self.assertEqual({k: s[k] for k in tts.EN_STANDARD}, tts.EN_STANDARD)
        self.assertEqual(s["hinweise"], [])
        self.assertEqual((s["engine"], s["voice"], s["exaggeration"], s["cfg"], s["temperature"], s["pruefen"]),
                         ("chatterbox", "standard", 0.6, 0.4, 0.8, 6))

    def test_repo_config_is_the_measured_choice(self):
        s = tts.stimme_en_setting()
        self.assertEqual(s["hinweise"], [])
        self.assertEqual((s["engine"], s["voice"], s["exaggeration"], s["cfg"], s["temperature"], s["pruefen"],
                          s["satzpause"], s["threads"]), ("chatterbox", "standard", 0.6, 0.4, 0.8, 6, 0.4, 4))

    def test_kokoro_alternatives(self):
        santa = tts.en_setting_from({"engine": "kokoro", "voice": "am_santa", "speed": 1.2})
        self.assertEqual((santa["engine"], santa["voice"], santa["speed"], santa["hinweise"]),
                         ("kokoro", "am_santa", 1.2, []))
        heart = tts.en_setting_from({"engine": "kokoro"})
        self.assertEqual((heart["voice"], heart["speed"]), ("af_heart", 1.0))

    def test_bad_values_fall_back_with_german_hints(self):
        s = tts.en_setting_from({"engine": "google", "voice": "meine_stimme", "speed": "schnell", "pruefen": 2.5,
                                 "satzpause": 5, "threads": 0, "farbe": "rot"})
        self.assertEqual((s["engine"], s["voice"], s["speed"], s["pruefen"], s["satzpause"], s["threads"]),
                         ("chatterbox", "standard", 1.0, 6, None, 4))
        text = "\n".join(s["hinweise"])
        for wanted in ("chatterbox oder kokoro", "geklonten", "„stimme_en.speed“", "„stimme_en.pruefen“",
                       "„stimme_en.satzpause“", "„stimme_en.threads“", "farbe"):
            self.assertIn(wanted, text)
        sky = tts.en_setting_from({"engine": "kokoro", "voice": "af_sky"})
        self.assertEqual(sky["voice"], "af_heart")
        self.assertIn("Lizenzrisiko", sky["hinweise"][0])
        self.assertIn("muss ein Objekt", tts.en_setting_from(["kokoro"])["hinweise"][0])

    def test_reads_config_file(self):
        with tempfile.TemporaryDirectory() as tmp:
            cfg = Path(tmp) / "config.json"
            cfg.write_text(json.dumps({"stimme_en": {"engine": "kokoro", "voice": "bm_lewis", "satzpause": 0.35}}))
            s = tts.stimme_en_setting(cfg)
            self.assertEqual((s["engine"], s["voice"], s["satzpause"]), ("kokoro", "bm_lewis", 0.35))
            cfg.write_text("{kaputt")
            self.assertEqual(tts.stimme_en_setting(cfg)["engine"], "chatterbox")


class EnglishSpeechTextTest(unittest.TestCase):
    def check(self, cases):
        for given, wanted in cases:
            with self.subTest(given=given):
                self.assertEqual(tts.speech_text_en(given), wanted)

    def test_number_words(self):
        for n, wanted in ((0, "zero"), (7, "seven"), (21, "twenty-one"), (60, "sixty"), (115, "one hundred fifteen"),
                          (2500, "two thousand five hundred"), (1_000_000, "one million"),
                          (3_000_021, "three million twenty-one")):
            self.assertEqual(tts.en_number(n), wanted)
        for n, wanted in ((1, "first"), (2, "second"), (3, "third"), (12, "twelfth"), (22, "twenty-second"),
                          (40, "fortieth"), (101, "one hundred first")):
            self.assertEqual(tts.en_ordinal(n), wanted)
        for n, wanted in ((1984, "nineteen eighty-four"), (1905, "nineteen oh five"), (1900, "nineteen hundred"),
                          (2000, "two thousand"), (2005, "two thousand five"), (2026, "twenty twenty-six")):
            self.assertEqual(tts.en_year(n), wanted)

    def test_numbers_are_spoken_as_words(self):
        self.check((
            ("Everything comes alive for exactly 60 seconds!", "Everything comes alive for exactly sixty seconds!"),
            ("He came 3rd, she came 21st.", "He came third, she came twenty-first."),
            ("It costs $5.50, or $1.", "It costs five dollars and fifty cents, or one dollar."),
            ("Only 50% of 1,000 kids came.", "Only fifty percent of one thousand kids came."),
            ("It was 30°C at 7:30 pm.", "It was thirty degrees Celsius at seven thirty P M."),
            ("At 10:00 the bell rang, at 10:05 again.", "At ten o'clock the bell rang, at ten oh five again."),
            ("Open from 10–11 or 3-4.", "Open from ten to eleven or three to four."),
            ("In 1984 and in 2026.", "In nineteen eighty-four and in twenty twenty-six."),
            ("Back in the 80s.", "Back in the eighties."),
            ("Pi is 3.14, and 7 × 8 is 56.", "Pi is three point one four, and seven times eight is fifty-six."),
            ("He is #1 at 3x speed.", "He is number one at three times speed."),
            ("2½ cakes and ½ a pie.", "two and a half cakes and half a pie."),
            ("It is 5 € or 2,50 €.", "It is five euros or two euros and fifty cents."),
        ))

    def test_emergency_numbers_as_digits(self):
        self.check((
            ("Call 911 now!", "Call nine one one now!"),
            ("She dialed 112 twice.", "She dialed one one two twice."),
            ("Call the 999 people.", "Call the nine nine nine people."),
            ("There were 112 balloons.", "There were one hundred twelve balloons."),
        ))

    def test_abbreviations_symbols_and_caps(self):
        self.check((
            ("Mr Funkel and Mrs Kreide wave, Dr Bolzen too.",
             "Mister Funkel and Missus Kreide wave, Doctor Bolzen too."),
            ("OK, ok!", "okay, okay!"),
            ("Rock & roll, etc.", "Rock and roll, et cetera"),
            ("STOP! The TV is ON.", "Stop! The TV is On."),
            ("Wait — what? Yes – no - maybe.", "Wait, what? Yes, no, maybe."),
            ("„Run!“ yells Jori 😳.", '"Run!" yells Jori.'),
            ("Cubey’s bone… gone.", "Cubey's bone… gone."),
        ))

    def test_real_english_stories(self):
        self.assertTrue(EN_STORIES, "keine englischen Geschichten in studio/stories/en/")
        for path in EN_STORIES:
            text = json.loads(path.read_text(encoding="utf-8"))["text"]
            with self.subTest(story=path.name):
                for sentence, spoken in tts.voice_sentences_en(text):
                    self.assertTrue(spoken)
                    self.assertNotRegex(spoken, r"\d")
                    self.assertEqual(spoken.count(" ") >= sentence.count(" ") - 1, True)


class EnglishSentenceTest(unittest.TestCase):
    def test_same_split_as_engine_and_captions(self):
        text = 'Mister Funkel waves. "Run!" yells Jori. Wait… what? Yes! Here: a pea.'
        self.assertEqual([s for s, _ in tts.voice_sentences_en(text)],
                         ["Mister Funkel waves.", '"Run!" yells Jori.', "Wait… what?", "Yes!", "Here:", "a pea."])
        self.assertEqual([s for s, _ in tts.voice_sentences_en(text)],
                         [" ".join(x.split()) for x in make_video.SATZ_RE.split(text) if x.strip()])

    def test_aussprache_in_english(self):
        sentences = tts.voice_sentences_en("Jori laughs. Jori's dog is called Cubey. Jorinda stays.",
                                           {"Jori": "Yoree", "Cubey": "Cube-ee"})
        self.assertEqual(sentences, [("Jori laughs.", "Yoree laughs."),
                                     ("Jori's dog is called Cubey.", "Yoree's dog is called Cube-ee."),
                                     ("Jorinda stays.", "Jorinda stays.")])

    def test_problems_that_would_split_a_sentence(self):
        text = ("Mr. Funkel waves. Then Dr. Kreide comes. No. 5 is here. It was 9 a.m. today. "
                "She came, etc. and left. And then... nothing.")
        problems = "\n".join(tts.englisch_probleme(text))
        for wanted in ("„Mr.“", "„Mister“", "„Dr.“", "„Doctor“", "„No.“", "„a.m.“", "„etc.“", "„...“"):
            self.assertIn(wanted, problems)
        fine = "No. Not today. It was fun, etc. Then we left. Wait... What? It is 3.5 meters. Plan B. Then home."
        self.assertEqual(tts.englisch_probleme(fine), [])
        for path in EN_STORIES:
            with self.subTest(story=path.name):
                self.assertEqual(tts.englisch_probleme(json.loads(path.read_text(encoding="utf-8"))["text"]), [])

    def test_original_sentence_count(self):
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            (tmp / "de.json").write_text(json.dumps({"text": "Eins. Zwei! Drei?"}), encoding="utf-8")
            story = {"original": str(tmp / "de.json")}
            self.assertEqual(tts.original_satzzahl(story, tmp / "en.json"), (3, tmp / "de.json"))
            self.assertEqual(tts.original_satzzahl({"original": "de.json"}, tmp / "en" / "x.json"), None)
            self.assertIsNone(tts.original_satzzahl({}, tmp / "x.json"))
        for path in EN_STORIES:  # die echten Übersetzungen haben so viele Sätze wie ihr Original
            story = json.loads(path.read_text(encoding="utf-8"))
            if "original" not in story:
                continue  # gleich auf Englisch geschrieben (081, 013 Teil 2/3) – es gibt kein Original zum Vergleichen
            with self.subTest(story=path.name):
                count, original = tts.original_satzzahl(story, path)
                self.assertEqual(count, len(tts.split_sentences(story["text"])), original)

    def test_asr_names(self):
        names = tts.asr_namen(["Grandma Bolzen waves at Hummy.", "The dog runs.", "Then Pia smiles."],
                              {"Jori": "Yoree"})
        for wanted in ("Bolzen", "Hummy", "Pia", "Yoree", "Cubey", "Eckhausen"):
            self.assertIn(wanted, names)
        self.assertNotIn("Grandma", names)  # nur am Satzanfang: ein normales Wort, wird genau verglichen
        self.assertNotIn("The", names)
        self.assertNotIn("Then", names)


class EnglishMainTest(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix="tts-en-"))
        self.addCleanup(shutil.rmtree, self.tmp, True)
        self.seen = None

    def fake_voice(self, sentences, out, **kwargs):
        Path(out).parent.mkdir(parents=True, exist_ok=True)
        Path(out).write_bytes(b"mp3")
        self.seen = (sentences, out, kwargs)
        return {"saetze": [{"nr": i, "text": t, "start": 1.0 * i, "ende": 1.0 * i + 0.5}
                           for i, (t, _) in enumerate(sentences, 1)], "dauer": 4.2}

    def main(self, argv, einstellung=None, pause=0.4):
        with mock.patch.object(tts, "make_voice", side_effect=self.fake_voice):
            return run_main_en(argv, einstellung, pause)

    def test_story_field_switches_to_english_chatterbox(self):
        story = write_en_story(self.tmp, "Jori is 8 years old. Call 911! Grandma Bolzen waves 😳.")
        out, zeiten = self.tmp / "work" / "en-012.mp3", self.tmp / "work" / "en-012-zeiten.json"
        code, stdout, stderr = self.main(["--story", str(story), "--out", str(out), "--zeiten", str(zeiten)])
        self.assertEqual(code, 0, stderr)
        sentences, _, kwargs = self.seen
        self.assertEqual(sentences, [("Jori is 8 years old.", "Jori is eight years old."),
                                     ("Call 911!", "Call nine one one!"),
                                     ("Grandma Bolzen waves 😳.", "Grandma Bolzen waves.")])
        self.assertEqual((kwargs["engine"], kwargs["voice"], kwargs["rate"], kwargs["pause"]),
                         ("chatterbox", "standard", 1.0, 0.4))
        self.assertEqual((kwargs["einstellung"]["exaggeration"], kwargs["einstellung"]["cfg"]), (0.6, 0.4))
        self.assertIn("Bolzen", kwargs["namen"])
        data = json.loads(zeiten.read_text(encoding="utf-8"))  # genau das Format der deutschen Stimme
        self.assertEqual(set(data), {"saetze", "dauer"})
        self.assertEqual([set(x) for x in data["saetze"]], [{"nr", "text", "start", "ende"}] * 3)
        self.assertEqual([x["text"] for x in data["saetze"]], [s for s, _ in sentences])  # Untertitel = Story
        self.assertIn("Stimme: englisch – Chatterbox, Standardstimme", stdout)
        self.assertIn("Satzzeiten gespeichert", stdout)

    def test_cli_sprache_without_story_field(self):
        story = write_story(self.tmp, "Hello there. Bye!")
        code, _, stderr = self.main(["--story", str(story), "--out", str(self.tmp / "x.mp3"), "--sprache", "en"])
        self.assertEqual(code, 0, stderr)
        self.assertEqual(self.seen[2]["engine"], "chatterbox")

    def test_german_story_stays_german(self):
        story = write_story(self.tmp, "Ruf die 112 an.")
        code, stdout, stderr = self.main(["--story", str(story), "--out", str(self.tmp / "x.mp3")])
        self.assertEqual(code, 0, stderr)
        self.assertEqual(self.seen[2], {"engine": "piper", "rate": 1.1, "voice": tts.DEFAULT_VOICE, "pause": 0.4})
        self.assertEqual(self.seen[0], [("Ruf die 112 an.", "Ruf die eins eins zwei an.")])
        story = write_en_story(self.tmp, "Hallo Welt.", name="013-de.json")
        code, _, stderr = self.main(["--story", str(story), "--out", str(self.tmp / "y.mp3"), "--sprache", "de"])
        self.assertEqual(code, 0, stderr)
        self.assertEqual(self.seen[2]["engine"], "piper")
        self.assertIn("gesprochen wird wie verlangt (--sprache de)", stderr)

    def test_pausen_in_english_story(self):
        # Film 081: 1 s Halt nach dem Höhepunkt-Satz – geht an die Stimme und zählt in der Längen-Schätzung mit
        story = write_en_story(self.tmp, "We grabbed its horns. It pushed. Then I remembered.", name="081-test.json",
                               pausen={"2": 1.0})
        code, stdout, stderr = self.main(["--story", str(story), "--out", str(self.tmp / "en-081.mp3")])
        self.assertEqual(code, 0, stderr)
        self.assertEqual(self.seen[2]["pausen"], {2: 1.0})
        self.assertIn("Extra-Pause nach Satz 2: 1.00 s (sonst 0.40 s)", stdout)
        ohne, _, _ = tts.en_dauer_schaetzung("A b. C d. E f.", 0.4)
        mit, _, _ = tts.en_dauer_schaetzung("A b. C d. E f.", 0.4, {2: 1.0})
        self.assertAlmostEqual(mit - ohne, 0.6)
        story = write_en_story(self.tmp, "One. Two.", name="081-kaputt.json", pausen={"2": 1.0})
        code, _, stderr = self.main(["--story", str(story), "--out", str(self.tmp / "x.mp3")])
        self.assertEqual(code, 1)
        self.assertIn("„pausen“", stderr)

    def test_kokoro_from_command_line_and_config(self):
        story = write_en_story(self.tmp, "Hello there.")
        code, stdout, stderr = self.main(["--story", str(story), "--out", str(self.tmp / "x.mp3"),
                                          "--engine", "kokoro", "--voice", "am_santa", "--rate", "1.2"])
        self.assertEqual(code, 0, stderr)
        self.assertEqual((self.seen[2]["engine"], self.seen[2]["voice"], self.seen[2]["rate"]),
                         ("kokoro", "am_santa", 1.2))
        self.assertIn("Kokoro am_santa, Tempo 1.2", stdout)
        code, _, stderr = self.main(["--story", str(story), "--out", str(self.tmp / "y.mp3")],
                                    einstellung={"engine": "kokoro", "voice": "af_heart", "satzpause": 0.35})
        self.assertEqual(code, 0, stderr)
        self.assertEqual((self.seen[2]["engine"], self.seen[2]["voice"], self.seen[2]["rate"], self.seen[2]["pause"]),
                         ("kokoro", "af_heart", 1.0, 0.35))

    def test_chatterbox_ignores_rate_and_keeps_its_voice(self):
        story = write_en_story(self.tmp, "Hello there.")
        code, _, stderr = self.main(["--story", str(story), "--out", str(self.tmp / "x.mp3"), "--rate", "1.3"])
        self.assertEqual(code, 0, stderr)
        self.assertEqual(self.seen[2]["rate"], 1.0)
        self.assertIn("--rate gilt bei Chatterbox nicht", stderr)
        for args, wanted in ((["--voice", "meine_aufnahme"], "keine fremden oder geklonten Stimmen"),
                             (["--engine", "kokoro", "--voice", "af_sky"], "Lizenzrisiko"),
                             (["--engine", "kokoro", "--voice", "de_thorsten"], "gibt es nicht"),
                             (["--engine", "piper"], "spricht nur Deutsch")):
            with self.subTest(args=args):
                self.seen = None
                code, _, stderr = self.main(["--story", str(story), "--out", str(self.tmp / "z.mp3"), *args])
                self.assertEqual(code, 1)
                self.assertIn(wanted, stderr)
                self.assertIsNone(self.seen)

    def test_language_conflicts(self):
        german = write_story(self.tmp, "Hallo.")
        code, _, stderr = self.main(["--story", str(german), "--out", str(self.tmp / "x.mp3"), "--sprache", "de",
                                     "--engine", "chatterbox"])
        self.assertEqual(code, 2)
        self.assertIn("spricht nur Englisch", stderr)
        code, _, stderr = self.main(["--story", str(german), "--out", str(self.tmp / "x.mp3"), "--engine", "kokoro",
                                     "--sprache", "en"])
        self.assertEqual(code, 0, stderr)  # ausdrücklich englisch: geht
        german_story = write_en_story(self.tmp, "Hallo.", name="013-de.json", sprache="de")
        code, _, stderr = self.main(["--story", str(german_story), "--out", str(self.tmp / "x.mp3"),
                                     "--engine", "chatterbox"])
        self.assertEqual(code, 1)  # die Geschichte sagt ausdrücklich deutsch
        self.assertIn("spricht nur Englisch – die Geschichte 013-de.json ist deutsch", stderr)
        bad = write_en_story(self.tmp, "Bonjour.", name="014-fr.json", sprache="fr")
        code, _, stderr = self.main(["--story", str(bad), "--out", str(self.tmp / "x.mp3")])
        self.assertEqual(code, 1)
        self.assertIn("„sprache“ muss", stderr)

    def test_text_that_would_split_wrong_is_an_error(self):
        story = write_en_story(self.tmp, "Mr. Funkel waves. Cubey barks.")
        code, _, stderr = self.main(["--story", str(story), "--out", str(self.tmp / "x.mp3")])
        self.assertEqual(code, 1)
        self.assertIn("„Mr.“ würde den Satz teilen", stderr)
        self.assertIsNone(self.seen)

    def test_translation_needs_the_same_number_of_sentences(self):
        (self.tmp / "012-de.json").write_text(json.dumps({"text": "Eins. Zwei. Drei."}), encoding="utf-8")
        story = write_en_story(self.tmp, "One. Two and three.", original=str(self.tmp / "012-de.json"))
        code, _, stderr = self.main(["--story", str(story), "--out", str(self.tmp / "x.mp3")])
        self.assertEqual(code, 1)
        self.assertIn("hat 2 Sätze, das Original 012-de.json hat 3", stderr)
        self.assertIsNone(self.seen)
        story = write_en_story(self.tmp, "One. Two. Three.", original=str(self.tmp / "012-de.json"))
        code, _, stderr = self.main(["--story", str(story), "--out", str(self.tmp / "x.mp3")])
        self.assertEqual(code, 0, stderr)
        story = write_en_story(self.tmp, "One.", original="studio/stories/gibt-es-nicht.json")
        code, _, stderr = self.main(["--story", str(story), "--out", str(self.tmp / "x.mp3")])
        self.assertEqual(code, 0, stderr)
        self.assertIn("nicht lesbar – die Satzzahl ist nicht geprüft", stderr)

    def test_real_english_stories_pass_all_checks(self):
        for path in EN_STORIES:
            with self.subTest(story=path.name):
                code, _, stderr = self.main(["--story", str(path), "--out", str(self.tmp / "x.mp3")])
                self.assertEqual(code, 0, stderr)
                self.assertEqual(len(self.seen[0]), len(tts.split_sentences(json.loads(
                    path.read_text(encoding="utf-8"))["text"])))

    def test_aussprache_and_word_budget(self):
        text = "Jori laughs. " + " ".join(["Jori runs fast."] * 60)
        story = write_en_story(self.tmp, text, aussprache={"Jori": "Yoree", "Emma": "Emmah"})
        code, stdout, stderr = self.main(["--story", str(story), "--out", str(self.tmp / "x.mp3")])
        self.assertEqual(code, 0, stderr)
        self.assertEqual(self.seen[0][0], ("Jori laughs.", "Yoree laughs."))
        self.assertIn("Aussprache nur für die Stimme: Jori → Yoree", stdout)
        self.assertIn("„Emma“ aus „aussprache“ kommt im Text nicht vor", stderr)
        self.assertIn("geschätzt ≈ 79 s Sprache (182 Wörter, 61 Sätze) – länger als 58.4 s", stderr)
        with mock.patch.object(tts, "max_seconds_setting", return_value=4.0):  # fertige Stimme zu lang
            code, _, stderr = self.main(["--story", str(story), "--out", str(self.tmp / "y.mp3")])
        self.assertEqual(code, 0, stderr)
        self.assertIn("Die Stimme ist 4.2 s lang – mit 0.6 s Nachlauf länger als max_seconds (4 s)", stderr)
        self.assertAlmostEqual(tts.en_dauer_schaetzung("One two three. Four five six.", 0.4)[0], 6 / 3.3 + 0.4)
        self.assertIn("Yoree", self.seen[2]["namen"])

    def test_vorbereiten_and_list_voices(self):
        with mock.patch.object(tts, "prepare_en") as prep, mock.patch.object(tts, "prepare") as prep_de:
            code, _, stderr = run_main_en(["--vorbereiten", "--sprache", "en"])
            self.assertEqual(code, 0, stderr)
            engine, voice, speed, einstellung = prep.call_args.args
            self.assertEqual((engine, voice, speed, einstellung["exaggeration"]), ("chatterbox", "standard", 1.0, 0.6))
            code, _, _ = run_main_en(["--vorbereiten", "--engine", "kokoro", "--voice", "am_santa", "--rate", "1.2"])
            self.assertEqual(code, 0)
            self.assertEqual(prep.call_args.args[:3], ("kokoro", "am_santa", 1.2))
            prep_de.assert_not_called()
            code, _, _ = run_main_en(["--vorbereiten"])  # ohne --sprache: wie bisher die deutsche Stimme
            self.assertEqual(code, 0)
            prep_de.assert_called_once()
        code, stdout, _ = run_main_en(["--list-voices", "--sprache", "en"])
        self.assertEqual(code, 0)
        for wanted in ("chatterbox", "standard", "am_santa", "af_heart", "bm_lewis"):
            self.assertIn(wanted, stdout)
        self.assertNotIn("af_sky", stdout)


class ChatterboxHelperTest(unittest.TestCase):
    """Reine Funktionen des Hilfsskripts (laufen ohne die Chatterbox-Umgebung)."""

    def test_asr_comparison(self):
        names = ["Jori", "Cubey", "Bolzen", "Eckhausen", "Eckbert"]
        for soll, ist, fehler, anfang in (
                ("This watch can stop time.", "This watch can stop time.", 0, True),
                ("For exactly sixty seconds!", "For exactly 60 seconds.", 0, True),
                ("Jack has a gray streak.", "Jack has a grey streak.", 0, True),
                ("Your dog is here.", "You're dog is hear.", 0, True),
                ("That is all right.", "That is alright.", 0, True),
                ("Grandma Bolzen lives in Eckhausen.", "Grandma Bolsen lives in Eck Hausen.", 0, True),
                ("Jori and Cubey run.", "Jory and Cubby run.", 0, True),
                ("Eckbert talks.", "Egbert talks.", 0, True),
                ("Jori and Cubey run.", "Uh, Jori and Cubey run.", 1, False),  # zusätzliche Silbe vorn
                ("Jori and Cubey run.", "George and Cubey run.", 1, False),
                ("The door was open.", "The door was opened.", 1, True),
                ("Jack runs home.", "Jack runs home, home, home.", 2, True)):
            with self.subTest(ist=ist):
                got = cbh.vergleich(soll, ist, names)
                self.assertEqual((got["fehler"], got["anfang_ok"]), (fehler, anfang))

    def test_retry_schedule_as_measured(self):
        self.assertEqual(cbh.runde_einstellung(0, 3, 0.8), (1003, 0.8, "vokal"))
        self.assertEqual(cbh.runde_einstellung(1, 3, 0.8), (1103, 0.8, "immer"))
        self.assertEqual(cbh.runde_einstellung(2, 3, 0.8), (1203, 0.8, "vokal"))
        self.assertEqual(cbh.runde_einstellung(3, 3, 0.8), (1303, 0.6, "immer"))
        self.assertEqual(cbh.vorlauf_fuer("Every kid draws.", 3), 3)
        self.assertEqual(cbh.vorlauf_fuer("Jack runs.", 3), 0)
        self.assertEqual(cbh.vorlauf_fuer("Jack runs.", 3, "immer"), 3)
        self.assertEqual(cbh.punc_norm("wait… what"), "Wait,  what.")
        good = {"fehler": 0, "anfang_ok": True, "ende": "eos"}
        self.assertTrue(cbh.ist_gut(good))
        self.assertLess(cbh.bewertung(good), cbh.bewertung({**good, "ende": "max_tokens"}))
        self.assertLess(cbh.bewertung({**good, "fehler": 1}), cbh.bewertung({**good, "fehler": 2}))
        self.assertEqual(cbh.GAIN, 0.5)  # −6 dB Kopfraum

    def test_request_format(self):
        self.assertEqual(cbh.lies_auftrag(b'{"saetze": ["Hi."], "namen": ["Jori"]}'), (["Hi."], ["Jori"]))
        self.assertEqual(cbh.lies_auftrag('["Hi.", "Bye."]'.encode()), (["Hi.", "Bye."], []))
        for bad in (b'{"saetze": []}', b'{"saetze": ["", "x"]}', b'{"saetze": ["x"], "namen": "Jori"}'):
            with self.assertRaises(ValueError):
                cbh.lies_auftrag(bad)


class EnglishVenvTest(unittest.TestCase):
    """Python-Umgebungen der englischen Stimme: vorhandene ergänzen, kaputte neu bauen."""

    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix="tts-en-venv-"))
        self.addCleanup(shutil.rmtree, self.tmp, True)
        patcher = mock.patch.dict(os.environ, {"HOME": str(self.tmp)})
        patcher.start()
        self.addCleanup(patcher.stop)
        self.venv = self.tmp / ".cache" / "rryum" / "chatterbox-venv"
        self.calls, self.versions, self.pip_rc = [], [], 0

    def system(self, cmd, **kwargs):
        cmd = [str(c) for c in cmd]
        self.calls.append(cmd)
        if cmd[1:3] == ["-m", "venv"]:
            python = tts.venv_python(Path(cmd[3]))
            python.parent.mkdir(parents=True, exist_ok=True)
            python.write_text("# Platzhalter")
            return subprocess.CompletedProcess(cmd, 0, "", "")
        if cmd[1:4] == ["-m", "pip", "install"]:
            return subprocess.CompletedProcess(cmd, self.pip_rc, "", "ERROR: No matching distribution found")
        if cmd[-1] == "--check":
            wanted = dict(tts.EN_VENVS["chatterbox"]["versionen"])
            change = self.versions.pop(0) if self.versions else {}
            return subprocess.CompletedProcess(cmd, 0, json.dumps({**wanted, **change}) + "\n", "")
        raise AssertionError(f"unerwarteter Aufruf: {cmd}")

    def kinds(self):
        return ["venv" if c[1:3] == ["-m", "venv"] else "pip" if "pip" in c else "check" for c in self.calls]

    def ensure(self):
        with mock.patch.object(tts.subprocess, "run", side_effect=self.system), \
                contextlib.redirect_stdout(io.StringIO()) as out:
            try:
                return tts.ensure_en_venv("chatterbox")
            finally:
                self.output = out.getvalue()

    def old_venv(self, marker=False):
        python = tts.venv_python(self.venv)
        python.parent.mkdir(parents=True)
        python.write_text("# alt")
        (self.venv / "vorhanden.txt").write_text("schon installiert")
        if marker:
            (self.venv / "rryum-chatterbox.txt").write_text("\n".join(tts.en_requirements("chatterbox")) + "\n")

    def test_existing_venv_without_marker_is_completed_not_rebuilt(self):
        self.old_venv()
        self.assertEqual(self.ensure(), tts.venv_python(self.venv))
        self.assertEqual(self.kinds(), ["pip", "check"])
        self.assertTrue((self.venv / "vorhanden.txt").exists())  # nichts gelöscht
        pip = self.calls[0]
        self.assertEqual(pip[0], str(tts.venv_python(self.venv)))
        for wanted in ("faster-whisper==1.2.1", "onnxruntime==1.32.0", "--only-binary=:all:"):
            self.assertIn(wanted, pip)
        self.assertIn("Ergänze", self.output)

    def test_healthy_venv_is_reused(self):
        self.old_venv(marker=True)
        self.ensure()
        self.assertEqual(self.kinds(), ["check"])

    def test_wrong_version_is_rebuilt(self):
        self.old_venv(marker=True)
        self.versions = [{"onnxruntime": "1.20.0"}]
        self.ensure()
        self.assertEqual(self.kinds(), ["check", "venv", "pip", "check"])
        self.assertFalse((self.venv / "vorhanden.txt").exists())
        self.assertIn("onnxruntime 1.20.0 statt 1.32.0", self.output)

    def test_fresh_install_and_pip_error(self):
        self.ensure()
        self.assertEqual(self.kinds(), ["venv", "pip", "check"])
        self.assertTrue((self.venv / "rryum-chatterbox.txt").is_file())
        shutil.rmtree(self.venv)
        self.calls, self.pip_rc = [], 1
        with self.assertRaises(tts.PiperError) as ctx:
            self.ensure()
        self.assertIn("die Pakete für Chatterbox gibt es für dieses System nicht", str(ctx.exception))

    def test_kokoro_requirements_pin_the_spacy_model(self):
        reqs = tts.en_requirements("kokoro")
        self.assertIn("kokoro-onnx==0.6.1", reqs)
        model = next(r for r in reqs if r.startswith("en_core_web_sm @ "))
        self.assertIn("github.com/explosion/spacy-models/releases/download/", model)
        self.assertIn("#sha256=", model)

    def test_kokoro_installs_misaki_without_its_python_limit(self):
        venv = self.tmp / ".cache" / "rryum" / "kokoro-venv"
        tts.venv_python(venv).parent.mkdir(parents=True)
        with mock.patch.object(tts.subprocess, "run", side_effect=self.system):
            tts.en_pip_install(venv, "kokoro")
        first, second = self.calls
        self.assertNotIn("misaki==0.9.4", first)
        self.assertIn("spacy==3.8.21", first)
        self.assertNotIn("--ignore-requires-python", first)  # alles andere mit der normalen Versions-Prüfung
        self.assertEqual(second[-3:], ["--no-deps", "--ignore-requires-python", "misaki==0.9.4"])
        self.assertIn("misaki==0.9.4", (venv / "rryum-kokoro.txt").read_text())


class EnglishDownloadTest(unittest.TestCase):
    """fetch_en (Größe + SHA-256, Prüfdatei) und das 8-Bit-Sprachmodell – mit dem lokalen Testserver."""

    @classmethod
    def setUpClass(cls):
        cls.files = serve(Files)
        cls.base = f"http://127.0.0.1:{cls.files.server_address[1]}"

    @classmethod
    def tearDownClass(cls):
        cls.files.shutdown()
        cls.files.server_close()

    def setUp(self):
        Files.content = os.urandom(120_000)
        Files.hits = {}
        self.tmp = Path(tempfile.mkdtemp(prefix="tts-en-dl-"))
        self.addCleanup(shutil.rmtree, self.tmp, True)
        self.size, self.sha = len(Files.content), hashlib.sha256(Files.content).hexdigest()
        env = {k: v for k, v in os.environ.items() if k not in PROXY_VARS}
        for patcher in (mock.patch.dict(os.environ, {**env, "HOME": str(self.tmp)}, clear=True),
                        mock.patch.object(tts.time, "sleep"),
                        contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO())):
            patcher.__enter__()
            self.addCleanup(patcher.__exit__, None, None, None)

    def test_download_sidecar_and_thorough_check(self):
        dest = self.tmp / "modelle" / "onnx" / "datei.onnx_data"
        tts.fetch_en(f"{self.base}/good/datei", dest, self.size, self.sha)
        self.assertEqual(dest.read_bytes(), Files.content)
        self.assertEqual((dest.parent / "datei.onnx_data.sha256").read_text().strip(), self.sha)
        with mock.patch.object(tts, "_sha256_file", side_effect=AssertionError("nicht neu rechnen")):
            tts.fetch_en(f"{self.base}/good/datei", dest, self.size, self.sha)  # schnell über die Prüfdatei
        self.assertEqual(Files.hits, {"good": 1})
        dest.write_bytes(bytes(b ^ 1 for b in Files.content))  # gleiche Größe, anderer Inhalt
        tts.fetch_en(f"{self.base}/good/datei", dest, self.size, self.sha)
        self.assertEqual(Files.hits, {"good": 1})  # ohne gründliche Prüfung nicht bemerkt …
        tts.fetch_en(f"{self.base}/good/datei", dest, self.size, self.sha, gruendlich=True)
        self.assertEqual(Files.hits, {"good": 2})  # … mit gründlicher Prüfung neu geladen
        self.assertEqual(dest.read_bytes(), Files.content)

    def test_existing_file_without_sidecar_is_reused(self):
        dest = self.tmp / "datei.bin"
        dest.write_bytes(Files.content)
        tts.fetch_en(f"{self.base}/good/datei", dest, self.size, self.sha)
        self.assertEqual(Files.hits, {})
        self.assertTrue((self.tmp / "datei.bin.sha256").is_file())

    def test_broken_download_names_host(self):
        with self.assertRaises(tts.PiperError) as ctx:
            tts.fetch_en(f"{self.base}/wrong-hash/datei", self.tmp / "x.bin", self.size, self.sha)
        self.assertIn("nach 3 Versuchen nicht laden", str(ctx.exception))
        self.assertIn("127.0.0.1", str(ctx.exception))
        self.assertEqual(sorted(p.name for p in self.tmp.iterdir() if p.name.startswith("x.bin")), [])

    def test_q8_reused_or_built(self):
        modelle = self.tmp / "modelle"
        (modelle / "onnx").mkdir(parents=True)
        q8 = {"language_model_q8.onnx": b"modell", "language_model_q8.onnx_data": b"gewichte" * 100}
        pinned = {name: (len(data), hashlib.sha256(data).hexdigest()) for name, data in q8.items()}
        built = []

        def quantize(cmd, **kwargs):
            cmd = [str(c) for c in cmd]
            self.assertIn("--quantisieren", cmd)
            built.append(cmd)
            for name, data in q8.items():
                (modelle / "onnx" / name).write_bytes(data)
            return subprocess.CompletedProcess(cmd, 0, '{"sekunden": 1}\n', "")
        with mock.patch.object(tts, "CB_Q8_FILES", pinned), mock.patch.object(tts, "fetch_en") as fetch, \
                mock.patch.object(tts.subprocess, "run", side_effect=quantize):
            tts.ensure_q8(Path("/venv/bin/python"), modelle)  # fehlt → fp32 laden + bauen
            self.assertEqual(len(built), 1)
            self.assertEqual(sorted(c.args[1].name for c in fetch.call_args_list),
                             ["language_model.onnx", "language_model.onnx_data"])
            tts.ensure_q8(Path("/venv/bin/python"), modelle)  # fertig → nichts tun
            tts.ensure_q8(Path("/venv/bin/python"), modelle, gruendlich=True)
            self.assertEqual(len(built), 1)
            (modelle / "onnx" / "language_model_q8.ok").unlink()  # vorhandene Dateien (gemessener Stand)
            tts.ensure_q8(Path("/venv/bin/python"), modelle)
            self.assertEqual(len(built), 1)
            self.assertTrue((modelle / "onnx" / "language_model_q8.ok").is_file())


class FakeEnglishHelper:
    """Spielt chatterbox_sprechen.py / kokoro_sprechen.py: je Satz eine 24-kHz-WAV mit Stille davor und danach."""
    LEAD, TRAIL = 0.16, 0.2

    def __init__(self, loud_peaks=False, fehler=None):
        self.calls, self.loud_peaks, self.fehler = [], loud_peaks, fehler or {}

    @staticmethod
    def seconds(sentence: str) -> float:
        return 0.4 + 0.04 * len(sentence)

    def __call__(self, cmd, timeout=None, stdin=None, **kwargs):
        cmd = [str(c) for c in cmd]
        request = json.loads(stdin or kwargs.get("input") or "null")
        sentences = request["saetze"] if isinstance(request, dict) else request
        self.calls.append((cmd, request))
        folder = Path(cmd[cmd.index("--ordner") + 1])
        done = []
        for i, sentence in enumerate(sentences, 1):
            pcm = bytearray(speech_pcm(self.seconds(sentence), 24000, self.LEAD, self.TRAIL))
            if self.loud_peaks:  # leise Stimme mit einzelnen sehr hohen Spitzen (wie Kokoro am_santa)
                values = array.array("h")
                values.frombytes(bytes(pcm))
                for k in range(len(values)):
                    values[k] = int(values[k] * 0.12)
                for k in range(int(self.LEAD * 24000) + 500, len(values) - int(self.TRAIL * 24000), 9600):
                    values[k] = 32000
                pcm = bytearray(values.tobytes())
            with wave.open(str(folder / f"satz-{i:03d}.wav"), "wb") as w:
                w.setnchannels(1)
                w.setsampwidth(2)
                w.setframerate(24000)
                w.writeframes(bytes(pcm))
            item = {"datei": f"satz-{i:03d}.wav", "samples": 0}
            if "--asr" in cmd:
                bad = self.fehler.get(i, 0)
                item.update({"versuche": 7 if bad else (2 if i == 2 else 1), "fehler": bad, "anfang_ok": True,
                             "ende": "eos", "gehoert": "something else" if bad else sentence, "woerter": 3})
            done.append(item)
        report = {"saetze": done, "abtastrate": 24000, "zeit": {"gesamt_s": 9.0, "sprache_s": 3.0, "faktor": 3.0}}
        return subprocess.CompletedProcess(cmd, 0, json.dumps(report) + "\n", "geladen\n")



@unittest.skipUnless(HAVE_FFMPEG, "ffmpeg/ffprobe fehlen")
class EnglishSynthTest(unittest.TestCase):
    """Echtes ffmpeg, nachgebaute Hilfsskripte: Satzpause, Satzzeiten, Lautheit, Prüfbericht, Limiter."""

    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix="tts-en-synth-"))
        self.addCleanup(shutil.rmtree, self.tmp, True)
        parts = {"python": self.tmp / "cb" / "python", "modelle": self.tmp / "modelle",
                 "decoder": self.tmp / "turbo.onnx", "asr": self.tmp / "whisper"}
        for patcher in (mock.patch.object(tts, "ensure_chatterbox", return_value=parts),
                        mock.patch.object(tts, "ensure_kokoro", return_value={
                            "python": self.tmp / "kk" / "python", "modell": self.tmp / "k.onnx",
                            "stimmen": self.tmp / "v.bin"}),
                        mock.patch.object(tts, "mark_en_ready")):
            patcher.start()
            self.addCleanup(patcher.stop)

    def speak(self, engine, helper, sentences=("Jori laughs.", "Call nine one one!", "Bye."), **kwargs):
        out = self.tmp / "work" / "en.mp3"
        pairs = [(s, s) for s in sentences]
        target = "_run_live" if engine == "chatterbox" else "_run"
        real = tts._run

        def route(cmd, timeout=None, stdin=None):
            if str(cmd[0]).startswith(str(self.tmp)):
                return helper(cmd, timeout=timeout, stdin=stdin)
            return real(cmd, timeout, stdin)
        with mock.patch.object(tts, target, side_effect=route), \
                contextlib.redirect_stdout(io.StringIO()) as so, contextlib.redirect_stderr(io.StringIO()) as se:
            timings = tts.make_voice(pairs, out, engine=engine, pause=0.4, namen=["Jori"], **kwargs)
        return out, timings, so.getvalue(), se.getvalue()

    def test_akzent_vorlage(self):
        modelle = self.tmp / "modelle"
        modelle.mkdir()
        for name in ("tokenizer.json", "default_voice.wav", "default_voice.wav.sha256"):
            (modelle / name).write_text("normal")
        vorlage = self.tmp / "indien.wav"
        vorlage.write_text("akzent")
        helper, gesehen = FakeEnglishHelper(), {}

        def merken(cmd, timeout=None, stdin=None):
            ordner = Path(cmd[cmd.index("--modelle") + 1])
            gesehen.update({f.name: f.read_text() for f in ordner.iterdir()})
            return helper(cmd, timeout=timeout, stdin=stdin)
        with mock.patch.dict(os.environ, {"RRYUM_VORLAGE": str(vorlage)}):
            self.speak("chatterbox", merken, einstellung=tts.en_setting_from({}))
        self.assertEqual(gesehen, {"tokenizer.json": "normal", "default_voice.wav": "akzent"})
        self.assertEqual((modelle / "default_voice.wav").read_text(), "normal")  # das Modell bleibt, wie es ist
        with mock.patch.dict(os.environ, {"RRYUM_VORLAGE": str(self.tmp / "fehlt.wav")}), \
                self.assertRaisesRegex(tts.PiperError, "Akzent-Vorlage"):
            self.speak("chatterbox", helper, einstellung=tts.en_setting_from({}))

    def test_chatterbox_sentence_by_sentence(self):
        helper = FakeEnglishHelper(fehler={3: 2})
        out, timings, stdout, stderr = self.speak("chatterbox", helper, einstellung=tts.en_setting_from({}))
        cmd, request = helper.calls[0]
        self.assertEqual(request, {"saetze": ["Jori laughs.", "Call nine one one!", "Bye."], "namen": ["Jori"]})
        for flag, value in (("--exaggeration", "0.6"), ("--cfg", "0.4"), ("--temperature", "0.8"),
                            ("--pruefen", "6"), ("--threads", "4"), ("--asr", str(self.tmp / "whisper"))):
            self.assertEqual(cmd[cmd.index(flag) + 1], value)
        self.assertEqual(cmd[1:3], ["-I", str(tts.CB_HELPER)])
        rows = timings["saetze"]
        self.assertEqual([r["text"] for r in rows], ["Jori laughs.", "Call nine one one!", "Bye."])
        for a, b in zip(rows, rows[1:]):
            self.assertAlmostEqual(b["start"] - a["ende"], 0.4, delta=0.003)
        for row, sentence in zip(rows, ("Jori laughs.", "Call nine one one!", "Bye.")):
            self.assertAlmostEqual(row["ende"] - row["start"], FakeEnglishHelper.seconds(sentence), delta=0.02)
        m = measure(out)
        self.assertEqual((m["codec"], m["rate"], m["channels"]), ("mp3", 44100, 1))
        self.assertAlmostEqual(m["lufs"], -16.0, delta=0.6)
        self.assertEqual(timings["dauer"], round(ffprobe_length(out), 3))
        self.assertIn("Prüfung (Spracherkennung): 1 von 3 Sätzen beim 1. Versuch richtig", stdout)
        self.assertIn("Satz 2 (2 Versuche)", stdout)
        self.assertIn("Satz 3 klingt evtl. nicht ganz sauber", stderr)
        self.assertIn("gehört: „something else“", stderr)

    def test_kokoro_with_loud_peaks_gets_limited(self):
        helper = FakeEnglishHelper(loud_peaks=True)
        out, timings, _, _ = self.speak("kokoro", helper, voice="am_santa", rate=1.2,
                                        einstellung=tts.en_setting_from({"engine": "kokoro"}))
        cmd, request = helper.calls[0]
        self.assertEqual(request, ["Jori laughs.", "Call nine one one!", "Bye."])
        self.assertEqual((cmd[cmd.index("--stimme") + 1], cmd[cmd.index("--tempo") + 1]), ("am_santa", "1.2"))
        m = measure(out)
        self.assertAlmostEqual(m["lufs"], -16.0, delta=0.5)  # ohne Limiter blieb so eine Stimme bei ≈ −17 und leiser
        peak = tts.loudness(out)["tp"]
        self.assertLessEqual(peak, -1.0)
        rows = timings["saetze"]
        for a, b in zip(rows, rows[1:]):
            self.assertAlmostEqual(b["start"] - a["ende"], 0.4, delta=0.003)
        samples = decode(out)
        for row in rows:  # der Limiter verschiebt nichts (latency=1)
            self.assertAlmostEqual(onset(samples, row["start"], db=-40), row["start"], delta=0.012)

    def test_helper_errors(self):
        def broken(cmd, timeout=None, stdin=None):
            return subprocess.CompletedProcess(cmd, 1, "", "Chatterbox-Fehler: RuntimeError: kaputt\n")

        def too_few(cmd, timeout=None, stdin=None):
            r = FakeEnglishHelper()(cmd, timeout=timeout, stdin=stdin)
            data = json.loads(r.stdout)
            data["saetze"] = data["saetze"][:1]
            return subprocess.CompletedProcess(cmd, 0, json.dumps(data), "")
        for helper, wanted in ((broken, "RuntimeError: kaputt"), (too_few, "1 statt 3 Sätze")):
            with self.subTest(wanted=wanted), self.assertRaises(tts.PiperError) as ctx:
                self.speak("chatterbox", helper)
            self.assertIn(wanted, str(ctx.exception))


class RunLiveTest(unittest.TestCase):
    def test_progress_is_shown_and_output_captured(self):
        code = ("import sys; data = sys.stdin.read(); print('Fortschritt 1', file=sys.stderr, flush=True); "
                "print('Fortschritt 2', file=sys.stderr); print('{\"ok\": ' + str(len(data)) + '}')")
        with contextlib.redirect_stdout(io.StringIO()) as out:
            r = tts._run_live([sys.executable, "-c", code], timeout=60, stdin="hallo")
        self.assertEqual((r.returncode, r.stdout.strip()), (0, '{"ok": 5}'))
        self.assertEqual(out.getvalue(), "  Fortschritt 1\n  Fortschritt 2\n")
        self.assertIn("Fortschritt 2", r.stderr)
        with self.assertRaises(tts.PiperError) as ctx, contextlib.redirect_stdout(io.StringIO()):
            tts._run_live([sys.executable, "-c", "import time; time.sleep(30)"], timeout=1)
        self.assertIn("nicht geantwortet", str(ctx.exception))


class EnglishCaptionTest(unittest.TestCase):
    """make_video.py mit englischem Text: Apostrophe, Anführungszeichen, Schrift Lilita One."""

    def test_caption_words(self):
        for given, wanted in (('"Run!"', "Run"), ("“Hello,”", "Hello"), ("don't", "don’t"), ("Jack's", "Jack’s"),
                              ("Cubey’s", "Cubey’s"), ("kids’", "kids"), ("'cause", "cause"), ("60", "60"),
                              ("twenty-one", "twenty-one"), ("…gone", "gone"), ("café", "café"), ("(Pia)", "Pia")):
            with self.subTest(given=given):
                self.assertEqual(make_video.caption_word(given), wanted)
        timings = {"saetze": [{"nr": 1, "text": "“Run!” yells Jori.", "start": 0.0, "ende": 1.0},
                              {"nr": 2, "text": "I don't care, it's Cubey's bone.", "start": 1.4, "ende": 3.4}],
                   "dauer": 3.6}
        words = [w for _, _, w in make_video.caption_words(timings)]
        self.assertEqual(words, ["Run", "yells", "Jori", "I", "don’t", "care", "it’s", "Cubey’s", "bone"])
        ass = make_video.build_word_ass(timings)
        self.assertIn("Style: Wort,Lilita One,", ass)
        self.assertNotIn('"', "\n".join(x for x in ass.splitlines() if x.startswith("Dialogue:")))

    def test_font_has_all_english_characters(self):
        font = make_video.read_font()
        for c in "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'’‘“”\"-–—…!?.,:;&%$€£°éèêáàíóúñç":
            self.assertIn(c, font.advances, f"Zeichen {c!r} fehlt in Lilita One")

    def test_english_timings_load_in_make_video(self):
        story = {"text": "Jori laughs. Call 911!"}
        data = {"saetze": [{"nr": 1, "text": "Jori laughs.", "start": 0.03, "ende": 0.9},
                           {"nr": 2, "text": "Call 911!", "start": 1.3, "ende": 2.0}], "dauer": 2.1}
        self.assertEqual(make_video.timings_problems(data), [])
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "z.json"
            tts.write_timings(path, data)
            with contextlib.redirect_stderr(io.StringIO()) as err:
                make_video.load_timings(path, 2.1, story)
            self.assertEqual(err.getvalue(), "")  # Sätze passen zum Story-Text: keine Warnung


class SessionStartHookTest(unittest.TestCase):
    """.claude/hooks/session-start.sh: englische Stimme in Cloud-Sitzungen im Hintergrund einrichten, nie blockieren."""
    HOOK = STUDIO.parent / ".claude" / "hooks" / "session-start.sh"

    def run_hook(self, ready: bool):
        tmp = Path(tempfile.mkdtemp(prefix="tts-hook-"))
        self.addCleanup(shutil.rmtree, tmp, True)
        project, home, fake = tmp / "projekt", tmp / "home", tmp / "bin"
        (project / "studio").mkdir(parents=True)
        for name in ("tts.py", "chatterbox_sprechen.py"):
            (project / "studio" / name).write_text("# Platzhalter")
        cache = home / ".cache" / "rryum"
        (cache / "piper-venv").mkdir(parents=True)
        (cache / "piper-venv" / "rryum-piper.txt").write_text("piper-tts==1.9.2\n")
        (cache / "de_DE-thorsten-medium.onnx").write_text("x")
        if ready:
            (cache / "englisch-bereit.txt").write_text("chatterbox\n")
        fake.mkdir()
        log = tmp / "aufrufe.txt"
        (fake / "python3").write_text(f'#!/bin/sh\necho "$*" >> "{log}"\nexit 0\n')
        (fake / "python3").chmod(0o755)
        env = {**os.environ, "HOME": str(home), "PATH": f"{fake}:{os.environ.get('PATH', '')}",
               "CLAUDE_CODE_REMOTE": "true", "CLAUDE_PROJECT_DIR": str(project)}
        r = REAL_RUN(["bash", str(self.HOOK)], env=env, capture_output=True, text=True, timeout=120, cwd=project)
        for _ in range(50):  # der Hintergrund-Lauf schreibt kurz danach
            if not ready and log.is_file() and "--sprache en" in log.read_text():
                break
            threading.Event().wait(0.1)
        return r, (log.read_text() if log.is_file() else "")

    @unittest.skipUnless(shutil.which("bash"), "bash fehlt")
    def test_starts_english_setup_in_background_only_if_missing(self):
        r, calls = self.run_hook(ready=False)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("studio/tts.py --vorbereiten --sprache en", calls)
        self.assertIn("englische Stimme wird im Hintergrund eingerichtet", r.stdout)
        r, calls = self.run_hook(ready=True)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertNotIn("--sprache en", calls)
        self.assertNotIn("englische Stimme", r.stdout)


# ---------------------------------------------------------------- echte englische Stimme (wenn eingerichtet)
def chatterbox_ready() -> bool:
    cache = tts.cache_dir()
    return (HAVE_FFMPEG and (cache / tts.EN_BEREIT).is_file()
            and (cache / "chatterbox-venv" / "rryum-chatterbox.txt").is_file())


@unittest.skipUnless(chatterbox_ready(), "englische Stimme nicht eingerichtet (python3 studio/tts.py --vorbereiten "
                                         "--sprache en)")
class RealChatterboxTest(unittest.TestCase):
    def test_end_to_end_story(self):
        tmp = Path(tempfile.mkdtemp(prefix="tts-en-echt-"))
        self.addCleanup(shutil.rmtree, tmp, True)
        story = write_en_story(tmp, "Grandma Bolzen built a robot! It can count to 3.")
        out, zeiten = tmp / "work" / "en.mp3", tmp / "work" / "en-zeiten.json"
        code, stdout, stderr = run_main(["--story", str(story), "--out", str(out), "--zeiten", str(zeiten)])
        self.assertEqual(code, 0, stderr)
        self.assertIn("Prüfung (Spracherkennung):", stdout)
        data = json.loads(zeiten.read_text(encoding="utf-8"))
        self.assertEqual([x["text"] for x in data["saetze"]], ["Grandma Bolzen built a robot!", "It can count to 3."])
        self.assertAlmostEqual(data["saetze"][1]["start"] - data["saetze"][0]["ende"], 0.4, delta=0.003)
        self.assertEqual(data["dauer"], round(ffprobe_length(out), 3))
        m = measure(out)
        self.assertAlmostEqual(m["lufs"], -16.0, delta=0.6)
        self.assertEqual(make_video.timings_problems(data), [])


if __name__ == "__main__":
    unittest.main(verbosity=2)
