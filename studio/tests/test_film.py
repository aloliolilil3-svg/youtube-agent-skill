#!/usr/bin/env python3
"""Offline-Test für studio/make_video.py mit Animationsfilm (--film) und Ein-Wort-Untertiteln – braucht ffmpeg.

Aufruf (im Repository-Ordner):  python3 studio/tests/test_film.py

Baut künstliche „Filme“ mit ffmpeg (lavfi): mittelgraue Fläche 1080x1920 (helle Pixel sind dann nur die
weiße Untertitel-Füllung), dazu Varianten mit roter Schlussszene (Standbild), zu lang, kleiner/quer
(skalieren/zuschneiden) und mit anderer Bildrate. Die Stimme ist ein Ton mit bekannten Einsätzen, die
Satzzeiten (--zeiten) sind von Hand gesetzt. Geprüft werden Länge, Größe, Codecs, Ton-Synchronität,
Standbild/Schnitt, Fehlermeldungen und – an echten Bildern des fertigen Videos – wann welches Wort zu
sehen ist, wo es steht, wie groß es ist und dass die Schrift aus studio/fonts/ benutzt wird.
Temp-Dateien liegen im System-Temp-Ordner (Umgebungsvariable TMPDIR) und werden danach gelöscht.
"""
import contextlib
import io
import json
import os
import shutil
import struct
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

STUDIO = Path(__file__).resolve().parents[1]
MAKE_VIDEO = STUDIO / "make_video.py"
GRAY = "0x808080"
TEXT = "Ja Riesenkühlschrank. Hund! HALLO."
STORY = {"title": "Test-Film", "hook": "Hook im Bild", "text": TEXT, "description": "Test",
         "hashtags": ["#animation", "#test", "#film"]}
# Satzzeiten: Sprache 0,5–4,6 s, Pausen dazwischen; „dauer“ = Länge der Stimme (5,0 s)
TIMINGS = {"saetze": [{"nr": 1, "text": "Ja Riesenkühlschrank.", "start": 0.5, "ende": 2.5},
                      {"nr": 2, "text": "Hund!", "start": 2.9, "ende": 3.5},
                      {"nr": 3, "text": "HALLO.", "start": 3.9, "ende": 4.6}],
           "dauer": 5.0}
VOICE_S = 5.0
TOTAL = VOICE_S + 0.6  # Stimme + Nachlauf

sys.dont_write_bytecode = True
sys.path.insert(0, str(STUDIO))
try:
    import make_video
finally:
    sys.path.remove(str(STUDIO))

TMP: Path
CACHE: dict = {}


def setUpModule():
    global TMP
    if not (shutil.which("ffmpeg") and shutil.which("ffprobe")):
        raise unittest.SkipTest("ffmpeg/ffprobe fehlen (apt-get install -y ffmpeg)")
    TMP = Path(tempfile.mkdtemp(prefix="studio-film-test-"))
    write(TMP / "900-test-film.json", STORY)
    write(TMP / "900-zeiten.json", TIMINGS)


def tearDownModule():
    if os.environ.get("STUDIO_TEST_KEEP"):
        print(f"\nTest-Dateien bleiben liegen: {TMP}", file=sys.stderr)
    else:
        shutil.rmtree(TMP, ignore_errors=True)


def write(path, data):
    path.write_text(data if isinstance(data, str) else json.dumps(data, ensure_ascii=False), encoding="utf-8")
    return path


def ffmpeg(*args):
    r = subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, args)], capture_output=True, text=True)
    if r.returncode:
        raise RuntimeError(r.stderr)


def film(name, seconds=TOTAL, size=(1080, 1920), fps=30, red_tail=0.0):
    """Künstlicher Film: graue Fläche, optional mit roter Schlussszene (red_tail Sekunden)."""
    if name in CACHE:
        return CACHE[name]
    path = TMP / name
    w, h = size
    if red_tail:
        ffmpeg("-f", "lavfi", "-i", f"color=c={GRAY}:s={w}x{h}:r={fps}:d={seconds - red_tail}",
               "-f", "lavfi", "-i", f"color=c=red:s={w}x{h}:r={fps}:d={red_tail}",
               "-filter_complex", "[0:v][1:v]concat=n=2:v=1:a=0,format=yuv420p[v]", "-map", "[v]",
               "-c:v", "libx264", "-preset", "ultrafast", path)
    else:
        ffmpeg("-f", "lavfi", "-i", f"color=c={GRAY}:s={w}x{h}:r={fps}:d={seconds}",
               "-c:v", "libx264", "-preset", "ultrafast", "-pix_fmt", "yuv420p", path)
    CACHE[name] = path
    return path


def voice(kind="wav"):
    """5 s Stimme: Stille, ab 1,0 s ein Ton (für die Synchron-Prüfung)."""
    path = TMP / f"stimme.{kind}"
    if not path.exists():
        wav = TMP / "stimme.wav"
        if not wav.exists():
            ffmpeg("-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono:d=1", "-f", "lavfi", "-i",
                   f"sine=f=440:sample_rate=24000:d={VOICE_S - 1}", "-filter_complex",
                   "[0:a][1:a]concat=n=2:v=0:a=1[a]", "-map", "[a]", "-ac", "1", wav)
        if kind == "mp3":
            ffmpeg("-i", wav, "-c:a", "libmp3lame", "-b:a", "128k", path)
    return path


def probe(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries",
                        "stream=codec_type,codec_name,width,height,pix_fmt,r_frame_rate:format=duration",
                        "-of", "json", str(path)], capture_output=True, text=True, check=True)
    data = json.loads(r.stdout)
    return {s["codec_type"]: s for s in data["streams"]}, float(data["format"]["duration"])


def frame(path, t, crop=None):
    """Ein Bild des fertigen Videos bei t Sekunden als RGB (Breite, Höhe, Pixel); crop=(y, Höhe) schneidet zu."""
    vf = f"crop=1080:{crop[1]}:0:{crop[0]}" if crop else "null"
    r = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.3f}", "-i", str(path), "-frames:v", "1", "-vf", vf,
                        "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True)
    h = crop[1] if crop else 1920
    return 1080, h, r.stdout


def white_box(rgb, w, h):
    """(links, oben, rechts, unten) aller fast weißen Pixel (Untertitel-Füllung) oder None."""
    xs, ys = [], []
    for y in range(h):
        line = rgb[y * w * 3:(y + 1) * w * 3]
        hits = [x for x in range(0, w) if line[3 * x] > 200 and line[3 * x + 1] > 200 and line[3 * x + 2] > 200]
        if len(hits) >= 2:
            ys.append(y)
            xs += hits
    return (min(xs), min(ys), max(xs), max(ys)) if ys else None


def mean_rgb(rgb):
    n = len(rgb) // 3
    return tuple(sum(rgb[i::3]) // n for i in range(3))


BAND = (980, 280)  # Bildzone der Untertitel (y ab, Höhe) – Wortmitte bei 1121 px


class FilmTest(unittest.TestCase):
    maxDiff = None

    def render(self, *extra, story=None, voice_kind="wav", zeiten=True):
        out = TMP / f"out-{len(list(TMP.glob('out-*')))}.mp4"
        args = [sys.executable, str(MAKE_VIDEO), "--story", str(story or TMP / "900-test-film.json"),
                "--voice", str(voice(voice_kind)), "--out", str(out)]
        if zeiten:
            args += ["--zeiten", str(TMP / "900-zeiten.json") if zeiten is True else str(zeiten)]
        r = subprocess.run(args + [str(x) for x in extra], capture_output=True, text=True)
        return r, out

    def assertClose(self, value, expected, tol, what):
        self.assertLessEqual(abs(value - expected), tol, f"{what}: {value} statt {expected} (±{tol})")

    def assertShort(self, out, length):
        streams, dur = probe(out)
        self.assertEqual((streams["video"]["width"], streams["video"]["height"]), (1080, 1920))
        self.assertEqual(streams["video"]["codec_name"], "h264")
        self.assertEqual(streams["video"]["pix_fmt"], "yuv420p")
        self.assertEqual(streams["audio"]["codec_name"], "aac")
        self.assertClose(dur, length, 0.1, "Videolänge")
        return streams

    def caption(self, out, t):
        w, h, rgb = frame(out, t, BAND)
        return white_box(rgb, w, h)

    # ------------------------------------------------------------ fertiges Video
    def test_word_captions_timing_and_layout(self):
        r, out = self.render("--film", film("900-film.mp4"))
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("Film: ", r.stdout)
        self.assertIn("Untertitel: ein Wort (4 Wörter)", r.stdout)
        self.assertNotIn("Klappe", r.stdout)  # keine Klappen-Erkennung beim Film
        self.assertNotIn("PROBLEM", r.stdout)
        self.assertNotIn("WARNUNG", r.stderr)
        self.assertShort(out, TOTAL)
        # Wörter: „Ja“ 0,50 s · „Riesenkühlschrank“ 0,79 s · „Hund“ 2,90 s · „HALLO“ 3,90 s · aus ab 4,60 s
        self.assertIsNone(self.caption(out, 0.25), "vor dem ersten Wort kein Untertitel")
        ja, riesen = self.caption(out, 0.62), self.caption(out, 1.5)
        pause, hund = self.caption(out, 2.7), self.caption(out, 3.2)
        self.assertIsNotNone(ja)
        self.assertLess(ja[2] - ja[0], 150, "„Ja“ ist schmal")
        self.assertGreater(riesen[2] - riesen[0], 650, "„Riesenkühlschrank“ ist breit")
        self.assertLessEqual(riesen[2] - riesen[0], int(0.86 * 1080) + 4, "Wort zu breit")
        self.assertEqual(pause, riesen, "in der Satzpause bleibt das letzte Wort stehen")
        self.assertTrue(150 < hund[2] - hund[0] < 400, hund)
        self.assertIsNone(self.caption(out, 4.9), "nach der Erzählung kein Untertitel mehr")
        self.assertIsNone(self.caption(out, 5.5), "im Nachlauf kein Untertitel")
        # „HALLO“: Großbuchstaben 64 px hoch, Mitte bei 58,4 % der Höhe, waagrecht mittig
        x0, y0, x1, y1 = self.caption(out, 4.2)
        top, bottom = BAND[0] + y0, BAND[0] + y1
        self.assertClose(bottom - top + 1, 64, 4, "Höhe der Großbuchstaben")
        self.assertClose((top + bottom) / 2, 0.584 * 1920, 4, "Wortmitte")
        self.assertClose((x0 + x1) / 2, 540, 4, "waagrechte Mitte")
        # schwarzer Rand und weicher Schatten darunter: dunkler als der graue Film, aber nicht nur schwarz
        w, h, rgb = frame(out, 4.2, (bottom + 1, 12))
        column = [rgb[(y * w + 540) * 3] for y in range(h)]
        self.assertLess(min(column[:4]), 40, f"kein schwarzer Rand unter dem Wort: {column}")
        self.assertTrue(any(40 < v < 110 for v in column[4:]), f"kein weicher Schatten: {column}")
        # kein Hook-Text oben (FORMAT.md: kein Titeltext im ersten Bild)
        w, h, top_rgb = frame(out, 0.6, (0, 500))
        self.assertIsNone(white_box(top_rgb, w, h))
        self.assertFalse(any(top_rgb[i] > 200 and top_rgb[i + 1] > 150 and top_rgb[i + 2] < 90
                             for i in range(0, len(top_rgb), 3)), "gelber Hook-Text im Bild")

    def test_audio_stays_in_sync_with_mp3_voice(self):
        # MP3 hat 1105 Abtastwerte Codec-Vorlauf (ffprobe-Länge ≈ 5,03 s); der Ton muss trotzdem bei 1,00 s einsetzen
        mp3 = voice("mp3")
        length = make_video.audio_length(mp3)
        zeiten = write(TMP / "900-zeiten-mp3.json", dict(TIMINGS, dauer=round(length, 3)))
        r, out = self.render("--film", film("900-film-lang.mp4", seconds=length + 0.6), voice_kind="mp3",
                             zeiten=zeiten)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertShort(out, length + 0.6)
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(out), "-map", "0:a", "-ac", "1", "-ar", "48000",
                              "-f", "s16le", "-"], capture_output=True, check=True).stdout
        samples = struct.unpack(f"<{len(raw) // 2}h", raw)
        start = next(i for i, v in enumerate(samples) if abs(v) > 3000) / 48000
        self.assertClose(start, 1.0, 0.012, "Einsatz der Stimme")

    def test_short_film_freezes_last_frame(self):
        path = film("900-film-kurz.mp4", seconds=3.0, red_tail=0.5)
        r, out = self.render("--film", path)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("Letztes Bild steht 2.60 s", r.stdout)
        self.assertIn("PROBLEM: Film passt nicht zur Stimme", r.stdout)
        self.assertIn("WARNUNG", r.stderr)
        self.assertShort(out, TOTAL)
        for t in (2.8, 4.0, 5.5):  # rote Schlussszene steht bis zum Ende
            r_, g, b = mean_rgb(frame(out, t, (0, 200))[2])
            self.assertTrue(r_ > 180 and g < 60 and b < 60, f"bei {t} s kein Standbild der Schlussszene")
        self.assertTrue(all(c < 160 for c in mean_rgb(frame(out, 1.0, (0, 200))[2])[1:]) and
                        abs(mean_rgb(frame(out, 1.0, (0, 200))[2])[0] - 128) < 15, "Anfang nicht grau")

    def test_small_difference_is_no_problem(self):
        r, out = self.render("--film", film("900-film-knapp.mp4", seconds=TOTAL - 0.1))
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("Letztes Bild steht 0.10 s", r.stdout)
        self.assertNotIn("PROBLEM", r.stdout)
        self.assertShort(out, TOTAL)

    def test_long_film_is_cut(self):
        r, out = self.render("--film", film("900-film-zu-lang.mp4", seconds=10.0))
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("Ende des Films abgeschnitten: 4.40 s", r.stdout)
        self.assertIn("PROBLEM", r.stdout)
        self.assertShort(out, TOTAL)

    def test_longer_tail_for_the_last_shot(self):
        # --nachlauf 2 (dazu am 20.12.2026, Film 012): Schlussbild + Abblende nach der Stimme (FORMAT.md §5) –
        # der Film (render.cjs --nachlauf 2) läuft 2 s über die Stimme hinaus und wird nicht abgeschnitten
        path = film("900-film-nachlauf.mp4", seconds=VOICE_S + 2.0, red_tail=1.2)
        r, out = self.render("--film", path, "--nachlauf", "2")
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertNotIn("PROBLEM", r.stdout)
        self.assertNotIn("abgeschnitten", r.stdout)
        self.assertShort(out, VOICE_S + 2.0)
        r_, g, b = mean_rgb(frame(out, VOICE_S + 1.5, (0, 200))[2])
        self.assertTrue(r_ > 180 and g < 60 and b < 60, "das Schlussbild nach der Stimme fehlt")
        # nie länger als max_seconds: dann wird der Nachlauf kürzer, die Stimme nie
        cfg = write(TMP / "config-kurz.json", {"max_seconds": VOICE_S + 1.0})
        r, out = self.render("--film", path, "--nachlauf", "2", "--config", cfg)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertShort(out, VOICE_S + 1.0)
        for falsch in ("-1", "9", "nan"):
            with self.subTest(nachlauf=falsch):
                r, _ = self.render("--film", path, "--nachlauf", falsch)
                self.assertEqual(r.returncode, 1, r.stderr)
                self.assertIn("--nachlauf", r.stderr)

    # ------------------------------------------------------------ Schlusskarte für Zweiteiler (--teilkarte)
    def test_teilkarte_in_den_letzten_sekunden(self):
        # dazu am 23.12.2026 für Film 081 („Part 1/2“): die letzten 2,5 s schwarz mit großer weißer Schrift in der
        # Mitte, weich eingeblendet; davor bleibt das Bild, wie es war, und die Erzählung (bis 4,6 s) bleibt frei
        laenge = VOICE_S + 3.0
        path = film("900-film-karte.mp4", seconds=laenge)
        r, out = self.render("--film", path, "--nachlauf", "3", "--teilkarte", "PART 2 COMING SOON…")
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("Schlusskarte „PART 2 COMING SOON…“ ab 5.5 s", r.stdout)
        self.assertShort(out, laenge)
        start = laenge - make_video.KARTE_DAUER
        grau = mean_rgb(frame(out, start - 0.3, (0, 200))[2])
        self.assertTrue(all(abs(c - 128) < 12 for c in grau), f"vor der Karte nicht der Film: {grau}")
        self.assertIsNotNone(self.caption(out, 4.2), "die Untertitel der Erzählung bleiben")
        halb = mean_rgb(frame(out, start + 0.1, (0, 200))[2])
        self.assertTrue(25 < halb[0] < 115, f"nicht weich eingeblendet: {halb}")
        oben = mean_rgb(frame(out, start + 1.2, (0, 300))[2])
        self.assertTrue(all(c < 10 for c in oben), f"nicht schwarz: {oben}")
        w, h, rgb = frame(out, start + 1.2, (700, 520))
        x0, y0, x1, y1 = white_box(rgb, w, h)
        self.assertClose((x0 + x1) / 2, 540, 12, "Schrift waagrecht mittig")
        self.assertClose(700 + (y0 + y1) / 2, 960, 45, "Schrift senkrecht mittig")
        self.assertTrue(700 < x1 - x0 < 920, f"Breite {x1 - x0}: „COMING SOON…“ groß, aber im Bild")
        self.assertTrue(180 < y1 - y0 < 320, f"Höhe {y1 - y0}: zwei Zeilen, Großbuchstaben 80 px")

    def test_teilkarte_nie_ueber_der_erzaehlung(self):
        path = film("900-film.mp4")
        for args, meldung in ((["--teilkarte", "PART 2 COMING SOON…"], "--nachlauf 2.1"),  # Standard-Nachlauf 0,6 s
                              (["--teilkarte", "   "], "braucht einen Text"),
                              (["--teilkarte", "X" * 41], "höchstens 40 Zeichen"),
                              (["--teilkarte", "PART 2", "--captions", "mitte"], "nur mit Ein-Wort-Untertiteln")):
            with self.subTest(args=args):
                r, out = self.render("--film", path, *args)
                self.assertEqual(r.returncode, 1, r.stderr)
                self.assertIn(meldung, r.stderr)
                self.assertFalse(out.exists())
        cfg = write(TMP / "config-karte.json", {"max_seconds": VOICE_S + 1.0})   # Nachlauf höchstens 1 s
        r, out = self.render("--film", path, "--nachlauf", "3", "--teilkarte", "PART 2", "--config", cfg)
        self.assertEqual(r.returncode, 1, r.stderr)
        self.assertIn("max_seconds", r.stderr)

    def test_other_sizes_are_scaled_and_cropped(self):
        for name, size in (("900-klein.mp4", (720, 1280)), ("900-quer.mp4", (1920, 1080))):
            with self.subTest(size=size):
                r, out = self.render("--film", film(name, size=size))
                self.assertEqual(r.returncode, 0, r.stderr)
                self.assertIn(f"skaliert und zugeschnitten (Film hat {size[0]}x{size[1]})", r.stdout)
                self.assertShort(out, TOTAL)
                self.assertIsNotNone(self.caption(out, 1.5))

    def test_frame_rate(self):
        r, out = self.render("--film", film("900-24fps.mp4", fps=24))
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertEqual(self.assertShort(out, TOTAL)["video"]["r_frame_rate"], "24/1")  # bleibt
        r, out = self.render("--film", film("900-15fps.mp4", fps=15))
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertEqual(self.assertShort(out, TOTAL)["video"]["r_frame_rate"], "30/1")  # umgerechnet

    def test_old_captions_without_hook(self):
        r, out = self.render("--film", film("900-film.mp4"), "--captions", "mitte", zeiten=False)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertShort(out, TOTAL)
        w, h, rgb = frame(out, 0.8, (0, 500))
        self.assertFalse(any(rgb[i] > 200 and rgb[i + 1] > 150 and rgb[i + 2] < 90 for i in range(0, len(rgb), 3)),
                         "Hook-Text beim Film")
        w, h, rgb = frame(out, 1.0, (700, 520))
        self.assertIsNotNone(white_box(rgb, w, h), "keine Untertitel in der Bildmitte")

    def test_word_captions_with_gameplay_keep_hook(self):
        r, out = self.render("--gameplay", film("900-gameplay.mp4", seconds=12), "--captions", "wort", "--seed", "1")
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertShort(out, TOTAL)
        w, h, rgb = frame(out, 0.8, (0, 500))
        self.assertTrue(any(rgb[i] > 200 and rgb[i + 1] > 150 and rgb[i + 2] < 90 for i in range(0, len(rgb), 3)),
                        "Hook-Text fehlt bei Gameplay")
        self.assertIsNotNone(self.caption(out, 1.5))

    def test_story_text_mismatch_only_warns(self):
        other = write(TMP / "900-anders.json", dict(STORY, text="Ein ganz anderer Text. Mit zwei Sätzen."))
        r, out = self.render("--film", film("900-film.mp4"), story=other)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("passen nicht zum Text der Geschichte", r.stderr)
        self.assertIsNotNone(self.caption(out, 1.5))  # Untertitel folgen der Stimme (Satzzeiten)

    # ------------------------------------------------------------ Fehler
    def assertFails(self, wanted, *extra, **kwargs):
        r, out = self.render(*extra, **kwargs)
        self.assertEqual(r.returncode, 1, r.stdout + r.stderr)
        self.assertIn(wanted, r.stderr)
        self.assertNotIn("Traceback", r.stderr)
        self.assertFalse(out.exists())
        return r

    def test_errors(self):
        good = film("900-film.mp4")
        broken = write(TMP / "900-kaputt.mp4", "kein Video")
        self.assertFails("nicht gefunden", "--film", TMP / "900-fehlt.mp4")
        self.assertFails("nicht gefunden", "--film", TMP)
        self.assertFails("kein lesbares Video", "--film", broken)
        self.assertFails("genau eins von --film", "--film", good, "--gameplay", good)
        self.assertFails("--zeiten", "--film", good, zeiten=False)
        self.assertFails("anderen Geschichte", "--film", shutil.copy(good, TMP / "007-film.mp4"))
        cases = [
            (dict(TIMINGS, dauer=7.0), "passen nicht zu dieser Stimme"),
            ({"saetze": [], "dauer": 5.0}, "„saetze“ fehlt"),
            ({"saetze": [{"nr": 1, "text": "x", "start": 2.0, "ende": 1.0}], "dauer": 5.0}, "liegt vor „start“"),
            ({"saetze": [{"nr": 2, "text": "x", "start": 0.5, "ende": 1.0}], "dauer": 5.0}, "„nr“ ist 2"),
            ({"saetze": [{"nr": 1, "start": 0.5, "ende": 1.0}], "dauer": 5.0}, "„text“ fehlt"),
            ({"saetze": [{"nr": 1, "text": "x", "start": 0.5, "ende": 9.0}], "dauer": 5.0}, "nach „dauer“"),
            ({"saetze": [{"nr": 1, "text": "x", "start": True, "ende": 1.0}], "dauer": 5.0}, "fehlen"),
            ([1, 2], "JSON-Objekt"),
        ]
        for i, (data, wanted) in enumerate(cases):
            with self.subTest(wanted=wanted):
                self.assertFails(wanted, "--film", good, zeiten=write(TMP / f"900-z{i}.json", data))
        self.assertFails("kein gültiges JSON", "--film", good, zeiten=write(TMP / "900-zkaputt.json", "{x"))
        self.assertFails("nicht gefunden", "--film", good, zeiten=TMP / "900-zfehlt.json")
        self.assertFails("anderen Geschichte", "--film", good,
                         zeiten=shutil.copy(TMP / "900-zeiten.json", TMP / "901-zeiten.json"))


class WordCaptionTest(unittest.TestCase):
    """Ohne Rendern: Wörter, Zeiten, ASS-Datei, Schrift."""

    def test_caption_word(self):
        for given, wanted in (("„Ja!“", "Ja"), ("Mützen-", "Mützen"), ("(112)", "112"), ("…", ""), ("–", ""),
                              ("Hallo❤️", "Hallo"), ("😳", ""), ("geht’s", "geht’s"), ("Notruf-Knopf,", "Notruf-Knopf"),
                              ("1️⃣", "1"), ("Bäumen.", "Bäumen"), ("{ass}", "ass"), ("Oma:", "Oma")):
            with self.subTest(given=given):
                self.assertEqual(make_video.caption_word(given), wanted)

    def test_word_times(self):
        words = make_video.caption_words(TIMINGS)
        self.assertEqual([w for _, _, w in words], ["Ja", "Riesenkühlschrank", "Hund", "HALLO"])
        (a0, b0, _), (a1, b1, _), (a2, b2, _), (a3, b3, _) = words
        self.assertAlmostEqual(a0, 0.5)
        self.assertAlmostEqual(a1, 0.5 + 2.0 * 3 / 21)  # anteilig nach Position im Satz (wie „S01~wort“)
        self.assertAlmostEqual(b0, a1)
        self.assertAlmostEqual(b1, 2.9)  # bleibt in der Pause stehen bis zum nächsten Wort
        self.assertAlmostEqual((a2, a3, b3), (2.9, 3.9, 4.6))  # letztes Wort endet mit der Erzählung
        for start, _, _ in words:
            sentence = next(s for s in TIMINGS["saetze"] if s["start"] <= start + 1e-9 <= s["ende"] + 1e-9)
            self.assertLessEqual(start, sentence["ende"])
        silent = {"saetze": [{"nr": 1, "text": "Eins.", "start": 0.1, "ende": 0.5},
                             {"nr": 2, "text": "😳", "start": 0.5, "ende": 0.5},
                             {"nr": 3, "text": "Drei zwei.", "start": 0.9, "ende": 1.5}], "dauer": 1.6}
        self.assertEqual([w for _, _, w in make_video.caption_words(silent)], ["Eins", "Drei", "zwei"])

    def test_measured_word_times(self):
        """„woerter“ (studio/wortzeiten.py): Untertitel zur gemessenen Zeit – wie die Wort-Anker der Engine."""
        sentence = {"nr": 1, "text": "In this town, – everything comes alive!", "start": 0.03, "ende": 3.0,
                    "woerter": [{"wort": "In", "start": 0.03}, {"wort": "this", "start": 0.14},
                                {"wort": "town,", "start": 0.3}, {"wort": "–", "start": 0.6},
                                {"wort": "everything", "start": 0.82}, {"wort": "comes", "start": 1.58},
                                {"wort": "alive!", "start": 1.84}]}
        timings = {"saetze": [sentence], "dauer": 3.1}
        self.assertEqual(make_video.timings_problems(timings), [])
        words = make_video.caption_words(timings)
        self.assertEqual([w for _, _, w in words], ["In", "this", "town", "everything", "comes", "alive"])  # „–“ fehlt
        self.assertEqual([a for a, _, _ in words], [0.03, 0.14, 0.3, 0.82, 1.58, 1.84])
        self.assertEqual(words[2][1], 0.82)  # „town“ bleibt bis zum nächsten Wort, über den Strich hinweg
        self.assertEqual(words[-1][1], 3.0)
        estimated = make_video.caption_words({"saetze": [{k: v for k, v in sentence.items() if k != "woerter"}],
                                              "dauer": 3.1})
        self.assertGreater(estimated[4][0] - 1.58, 0.2)  # ohne „woerter“: Schätzung nach Position im Satz
        for broken in (sentence["woerter"][1:],                                                 # ein Wort fehlt
                       [dict(w, start=0.5) if w["wort"] == "comes" else w for w in sentence["woerter"]],  # Reihenfolge
                       [dict(w, start=3.4) if w["wort"] == "alive!" else w for w in sentence["woerter"]],  # nach Satzende
                       [dict(w, wort="goes") if w["wort"] == "comes" else w for w in sentence["woerter"]],  # anderes Wort
                       [dict(w, start=True) if w["wort"] == "In" else w for w in sentence["woerter"]], "quatsch"):
            with self.subTest(broken=str(broken)[:60]):
                bad = {"saetze": [dict(sentence, woerter=broken)], "dauer": 3.1}
                self.assertIsNone(make_video.measured_word_starts(bad["saetze"][0]))
                self.assertIn("„woerter“ passt nicht zum Satz", " ".join(make_video.timings_problems(bad)))
                self.assertEqual(make_video.caption_words(bad), estimated)

    def test_teilkarte_ass(self):
        # ohne --teilkarte keine Karte in der Untertitel-Datei; mit: schwarze Fläche (Ebene 5) und Schrift (Ebene 6),
        # weich eingeblendet, „PART 2“ über „COMING SOON…“ (obere Zeile nicht breiter als die untere)
        font = make_video.read_font()
        self.assertNotIn("\\p1", make_video.build_word_ass(TIMINGS, font))
        flaeche, schrift = make_video.karte_ass("PART 2 COMING SOON…", 5.5, 8.5, font).splitlines()
        self.assertTrue(flaeche.startswith("Dialogue: 5,0:00:05.50,0:00:08.50,Wort,"), flaeche)
        self.assertIn("\\fad(300,0)\\p1}m 0 0 l 1080 0 1080 1920 0 1920{\\p0}", flaeche)
        self.assertTrue(schrift.startswith("Dialogue: 6,0:00:05.50,0:00:08.50,Wort,"), schrift)
        self.assertTrue(schrift.endswith("}PART 2\\NCOMING SOON…"), schrift)
        breite = lambda z: 50.0 * len(z)
        self.assertEqual(make_video.karte_zeilen("TO BE CONTINUED…", breite, 600), (["TO BE", "CONTINUED…"], 1.0))
        self.assertEqual(make_video.karte_zeilen("PART 2", breite, 600), (["PART 2"], 1.0))
        zeilen, k = make_video.karte_zeilen("SUPERCALIFRAGILISTIC", breite, 600)
        self.assertEqual((zeilen, k), (["SUPERCALIFRAGILISTIC"], 0.6))   # zu breit: kleiner statt abgeschnitten

    def test_ass_file(self):
        font = make_video.read_font()
        long_word = {"saetze": [{"nr": 1, "text": "Geburtstagsüberraschungsparty kurz", "start": 0.0, "ende": 2.0}],
                     "dauer": 2.1}
        ass = make_video.build_word_ass(long_word, font)
        events = [x for x in ass.splitlines() if x.startswith("Dialogue:")]
        self.assertEqual(len(events), 4)  # je Wort Schatten + Wort
        self.assertIn("Style: Wort,Lilita One,", ass)
        self.assertIn("ScaledBorderAndShadow: yes", ass)
        self.assertIn("\\fscx", events[1])  # langes Wort wird schmaler
        self.assertNotIn("\\fscx", events[3])
        self.assertIn("\\blur", events[0])
        self.assertNotIn("Hook", "\n".join(events))
        self.assertIn("Hook", make_video.build_word_ass(TIMINGS, font, hook="Mein Hook", voice=5.0))

    def test_untertitel_hoehe(self):
        font = make_video.read_font()

        def y(ass):
            zeile = [x for x in ass.splitlines() if x.startswith("Dialogue: 1,")][0]
            return float(zeile.split("\\pos(")[1].split(")")[0].split(",")[1])
        normal = y(make_video.build_word_ass(TIMINGS, font))
        tief = y(make_video.build_word_ass(TIMINGS, font, hoehe=0.74))
        self.assertAlmostEqual(tief - normal, (0.74 - make_video.WORD_CENTER_Y) * make_video.H, delta=0.2)
        self.assertEqual(make_video.untertitel_hoehe({}), make_video.WORD_CENTER_Y)
        self.assertEqual(make_video.untertitel_hoehe({"untertitel_hoehe": 0.74}), 0.74)
        for falsch in (0.9, 0.2, "unten", True, None):
            with self.subTest(falsch=falsch), self.assertRaises(SystemExit), contextlib.redirect_stderr(io.StringIO()):
                make_video.untertitel_hoehe({"untertitel_hoehe": falsch})

    def test_font_file(self):
        font = make_video.read_font()
        self.assertEqual(font.family, "Lilita One")
        self.assertEqual((font.units, font.cap), (1000, 704))
        for c in "AÄÖÜäöüßéèçñ„“‚‘’-…0123456789!?":
            self.assertIn(c, font.advances, f"Zeichen {c!r} fehlt in der Schrift")
        self.assertTrue((make_video.FONTS_DIR / "OFL.txt").is_file(), "Lizenz der Schrift fehlt")
        self.assertIn("SIL OPEN FONT LICENSE", (make_video.FONTS_DIR / "OFL.txt").read_text(encoding="utf-8"))
        size, unit, _ = make_video.word_style(font)
        self.assertAlmostEqual(font.cap * unit, 64.0)  # Großbuchstaben 64 px

    @unittest.skipUnless(shutil.which("ffmpeg"), "ffmpeg fehlt")
    def test_libass_uses_the_committed_font(self):
        with tempfile.TemporaryDirectory() as tmp:
            (Path(tmp) / "fonts").mkdir()
            shutil.copy(make_video.WORD_FONT_FILE, Path(tmp) / "fonts")
            write(Path(tmp) / "caps.ass", make_video.build_word_ass(TIMINGS))
            r = subprocess.run(["ffmpeg", "-v", "debug", "-f", "lavfi", "-i", "color=c=gray:s=1080x1920:r=30:d=1",
                                "-vf", "ass=caps.ass:fontsdir=fonts", "-ss", "0.6", "-frames:v", "1", "-f", "null",
                                "-"], cwd=tmp, capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stderr[-2000:])
        self.assertIn("Loading font file 'fonts/LilitaOne-Regular.ttf'", r.stderr)
        # libass wählt die geladene Datei (nur der Schriftname, kein Pfad einer System-Schrift)
        chosen = [x.split("->", 1)[1].strip() for x in r.stderr.splitlines() if "fontselect: (Lilita One" in x]
        self.assertTrue(chosen, "libass hat keine Schrift für die Untertitel gewählt")
        self.assertTrue(all(x.startswith("LilitaOne,") for x in chosen), chosen)

    def test_timings_problems(self):
        self.assertEqual(make_video.timings_problems(TIMINGS), [])
        self.assertTrue(make_video.timings_problems({"saetze": [{"text": "x", "start": 0, "ende": 1}]}))
        self.assertTrue(make_video.timings_problems({"saetze": [{"text": "x", "start": 1, "ende": 2},
                                                                 {"text": "y", "start": 0.5, "ende": 3}],
                                                     "dauer": 3}))
        self.assertEqual(make_video.timings_problems({"saetze": [{"text": "x", "start": 0, "ende": 0}], "dauer": 1}),
                         [])  # stummer Satz (Länge 0) ist erlaubt


if __name__ == "__main__":
    unittest.main(verbosity=2)
