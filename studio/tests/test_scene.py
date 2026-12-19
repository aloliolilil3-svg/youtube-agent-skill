#!/usr/bin/env python3
"""Offline-Test für studio/make_video.py mit Studio-Aufnahmen (--scene) – braucht ffmpeg.

Aufruf (im Repository-Ordner):  python3 studio/tests/test_scene.py

Baut künstliche „Studio-Aufnahmen“ mit ffmpeg (lavfi): ein graues Studio-Fenster
(1920x1080), darin das Studio-Bild bei x=220..1700, y=130..1010 mit 1 s Bearbeitungs-Ansicht,
1,6 s Startklappe (magenta), 20 s Testbild als Szene, 1,6 s Endklappe und 1 s schwarzem
„FERTIG“-Bild – komprimiert mit x264 und mit Ton (der nie im Video landen darf). Dazu Fälle
ohne Endklappe (auch mit dunklem Szenenanfang), ganz ohne Klappe, Vollbild-Aufnahme, zwei
Durchläufe in einer Aufnahme, zu kurze Szene, Tempo-Begrenzung in beide Richtungen und
Hochkant-Gameplay (1080x2400). Temp-Dateien liegen im System-Temp-Ordner
(Umgebungsvariable TMPDIR) und werden danach gelöscht.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

STUDIO = Path(__file__).resolve().parents[1]
MAKE_VIDEO = STUDIO / "make_video.py"
UI, EDIT, MAGENTA = "0x2e2e2e", "0x4a4a4a", "0xFF00FF"
VIEWPORT = (220, 130, 1480, 880)  # x, y, Breite, Höhe des Studio-Bilds im Fenster
STORY = {
    "title": "Test-Szene 😳",
    "hook": "Mein Test war NULL",
    "text": "In dieser Stadt testet man Videos. Jeder Test bekommt eine Zahl. Meine Zahl war null, "
            "aber dann habe ich weitergemacht. Am Ende stand da dreiundzwanzig.",
    "description": "Test",
    "hashtags": ["#roblox", "#test", "#szene"],
    "studio": True,
}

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
    TMP = Path(tempfile.mkdtemp(prefix="studio-scene-test-"))
    (TMP / "900-test-szene.json").write_text(json.dumps(STORY, ensure_ascii=False), encoding="utf-8")


def tearDownModule():
    if os.environ.get("STUDIO_TEST_KEEP"):
        print(f"\nTest-Dateien bleiben liegen: {TMP}", file=sys.stderr)
    else:
        shutil.rmtree(TMP, ignore_errors=True)


def ffmpeg(*args):
    r = subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, args)], capture_output=True, text=True)
    if r.returncode:
        raise RuntimeError(r.stderr)


def recording(name, segments, size=(1920, 1080), viewport=VIEWPORT):
    """Künstliche Bildschirmaufnahme: segments = [(Art, Sekunden)] im Studio-Bild.

    Arten: edit (Bearbeitungs-Ansicht), klappe (magenta), szene (Testbild), dunkel (dunkelblau),
    schwarz (Bild „FERTIG“), nacht (dunkles Testbild im 9:16-Streifen, links und rechts schwarze Balken
    wie beim Baukasten).
    """
    if name in CACHE:
        return CACHE[name]
    path = TMP / name
    total = sum(sec for _, sec in segments)
    vx, vy, vw, vh = viewport
    sources = {"edit": f"color=c={EDIT}:", "klappe": f"color=c={MAGENTA}:", "szene": "testsrc2=",
               "dunkel": "color=c=0x102040:", "schwarz": "color=c=black:"}
    args = ["-f", "lavfi", "-i", f"color=c={UI}:s={size[0]}x{size[1]}:r=30:d={total}"]
    for kind, sec in segments:
        if kind == "nacht":
            sw = vh * 9 // 16 // 2 * 2
            src = (f"testsrc2=s={sw}x{vh}:r=30:d={sec},lutrgb=r=val*0.17:g=val*0.17:b=val*0.17,"
                   f"pad={vw}:{vh}:(ow-iw)/2:0:black")
        else:
            src = f"{sources[kind]}s={vw}x{vh}:r=30:d={sec}"
        args += ["-f", "lavfi", "-i", src]
    args += ["-f", "lavfi", "-i", f"sine=f=880:d={total}"]
    n = len(segments)
    concat = "".join(f"[{i + 1}:v]" for i in range(n)) + f"concat=n={n}:v=1:a=0[vp]"
    graph = (f"{concat};[0:v]drawbox=x=0:y=0:w={size[0]}:h=100:c=0x3d3d3d:t=fill[ui];"
             f"[ui][vp]overlay=x={vx}:y={vy}:shortest=1,format=yuv420p[v]")
    ffmpeg(*args, "-filter_complex", graph, "-map", "[v]", "-map", f"{n + 1}:a",
           "-c:v", "libx264", "-preset", "veryfast", "-crf", "26", "-c:a", "aac", "-t", total, path)
    CACHE[name] = path
    return path


def window_recording():
    return recording("fenster.mp4", [("edit", 1), ("klappe", 1.6), ("szene", 20), ("klappe", 1.6),
                                     ("schwarz", 1)])


def voice(seconds):
    path = TMP / f"stimme-{seconds}.wav"
    if not path.exists():
        ffmpeg("-f", "lavfi", "-i", f"sine=f=220:d={seconds}", "-ac", "1", "-ar", "24000", path)
    return path


def probe(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries",
                        "stream=codec_type,codec_name,width,height:format=duration", "-of", "json", str(path)],
                       capture_output=True, text=True, check=True)
    data = json.loads(r.stdout)
    streams = {s["codec_type"]: s for s in data["streams"]}
    return streams, float(data["format"]["duration"])


def frames(path, fps=5, size=(108, 192)):
    """Alle Bilder (fps pro Sekunde) als kleine RGB-Rohbilder."""
    w, h = size
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-vf", f"fps={fps},scale={w}:{h}",
                        "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True)
    n = w * h * 3
    return [r.stdout[i:i + n] for i in range(0, len(r.stdout) - n + 1, n)]


def magenta_share(rgb):
    return make_video.magenta_mask(rgb).count(1) / (len(rgb) // 3)


def rows_with(rgb, w, test):
    """Zeilen (0..h-1), in denen mindestens 3 Pixel die Bedingung erfüllen."""
    rows = []
    for y in range(len(rgb) // (3 * w)):
        line = rgb[y * w * 3:(y + 1) * w * 3]
        if sum(test(line[i], line[i + 1], line[i + 2]) for i in range(0, len(line), 3)) >= 3:
            rows.append(y)
    return rows


class SceneTest(unittest.TestCase):
    maxDiff = None

    def render(self, *extra, voice_s=21.0, story=None):
        out = TMP / f"out-{len(list(TMP.glob('out-*')))}.mp4"
        story = story or TMP / "900-test-szene.json"
        r = subprocess.run([sys.executable, str(MAKE_VIDEO), "--story", str(story), "--voice", str(voice(voice_s)),
                            "--out", str(out), *map(str, extra)], capture_output=True, text=True)
        return r, out

    def assertClose(self, value, expected, tol, what):
        self.assertLessEqual(abs(value - expected), tol, f"{what}: {value} statt {expected} (±{tol})")

    def assertRect(self, rect, expected, tol=10):
        x, y, w, h = rect
        ex, ey, ew, eh = expected
        for got, want, what in ((x, ex, "links"), (y, ey, "oben"), (x + w, ex + ew, "rechts"),
                                (y + h, ey + eh, "unten")):
            self.assertClose(got, want, tol, f"Bildausschnitt {what}")

    def assertShort(self, out, length):
        streams, dur = probe(out)
        self.assertEqual((streams["video"]["width"], streams["video"]["height"]), (1080, 1920))
        self.assertEqual(streams["video"]["codec_name"], "h264")
        self.assertEqual(streams["audio"]["codec_name"], "aac")
        self.assertClose(dur, length, 0.1, "Videolänge")

    # ------------------------------------------------------------ Erkennung
    def test_window_recording_detection(self):
        scene = make_video.detect_scene(window_recording())
        self.assertEqual((scene.width, scene.height), (1920, 1080))
        self.assertClose(scene.start, 2.6, 0.15, "Szenen-Anfang")
        self.assertClose(scene.end, 22.6, 0.15, "Szenen-Ende")
        self.assertClose(scene.start_klappe[0], 1.0, 0.15, "Startklappe")
        self.assertClose(scene.end_klappe[0], 22.6, 0.15, "Endklappe")
        self.assertRect(scene.rect, VIEWPORT)
        self.assertEqual(scene.problems, [])

    def test_full_frame_recording(self):
        # Szene mit magentafarbenem Balken im Testbild – darf nicht als Klappe gelten
        path = recording("vollbild.mp4", [("klappe", 1.6), ("szene", 10), ("klappe", 1.6), ("schwarz", 1)],
                         viewport=(0, 0, 1920, 1080))
        scene = make_video.detect_scene(path)
        self.assertRect(scene.rect, (0, 0, 1920, 1080))
        self.assertClose(scene.start, 1.6, 0.15, "Szenen-Anfang")
        self.assertClose(scene.end, 11.6, 0.15, "Szenen-Ende")
        self.assertEqual(scene.problems, [])

    def test_no_end_klappe(self):
        path = recording("ohne-ende.mp4", [("edit", 1), ("klappe", 1.6), ("szene", 10)])
        scene = make_video.detect_scene(path)
        self.assertClose(scene.start, 2.6, 0.15, "Szenen-Anfang")
        self.assertClose(scene.end, 12.6, 0.05, "Szenen-Ende (Dateiende)")
        self.assertIsNone(scene.end_klappe)
        self.assertRect(scene.rect, VIEWPORT)
        self.assertEqual(scene.problems, [])
        self.assertTrue(any("Endklappe" in n for n in scene.notes), scene.notes)

    def test_missing_start_klappe(self):
        # Aufnahme zu spät gestartet: nur Szene, Endklappe und „FERTIG“
        path = recording("ohne-start.mp4", [("szene", 8), ("klappe", 1.6), ("schwarz", 1.5)])
        scene = make_video.detect_scene(path)
        self.assertIsNone(scene.start_klappe)
        self.assertClose(scene.end, 8.0, 0.15, "Szenen-Ende")
        self.assertEqual(scene.start, 0.0)
        self.assertTrue(any("Startklappe" in p for p in scene.problems), scene.problems)

    def test_dark_scene_start_without_end_klappe(self):
        # Szene mit Balken und dunklem Anfang, Aufnahme vor der Endklappe gestoppt: die einzige Klappe ist die
        # Startklappe – der dunkle Anfang darf nicht für das schwarze „FERTIG“-Bild gehalten werden
        path = recording("nacht-ohne-ende.mp4", [("edit", 4), ("klappe", 1.6), ("nacht", 8)])
        scene = make_video.detect_scene(path)
        self.assertIsNotNone(scene.start_klappe)
        self.assertClose(scene.start, 5.6, 0.15, "Szenen-Anfang")
        self.assertClose(scene.end, 13.6, 0.05, "Szenen-Ende (Dateiende)")
        self.assertEqual(scene.problems, [])

    def test_aborted_take_then_full_take(self):
        # Play abgebrochen und neu gestartet, alles in einer Aufnahme: es zählt der vollständige Durchlauf
        path = recording("zwei-anlaeufe.mp4", [("edit", 2), ("klappe", 1.6), ("szene", 6), ("edit", 3),
                                                ("klappe", 1.6), ("szene", 10), ("klappe", 1.6), ("schwarz", 1.5)])
        scene = make_video.detect_scene(path)
        self.assertClose(scene.start, 14.2, 0.15, "Szenen-Anfang")
        self.assertClose(scene.end, 24.2, 0.15, "Szenen-Ende")
        self.assertEqual(scene.problems, [])
        # ohne „FERTIG“ nach einer Endklappe ist unklar, welcher Teil die Szene ist → PROBLEM
        path = recording("zwei-anlaeufe-offen.mp4", [("edit", 2), ("klappe", 1.6), ("szene", 6), ("edit", 3),
                                                      ("klappe", 1.6), ("szene", 10), ("klappe", 1)])
        self.assertTrue(any("Durchlauf" in p for p in make_video.detect_scene(path).problems))

    def test_rotated_phone_recording(self):
        # Hochkant gefilmtes Handy-Video: Drehung steckt nur in den Metadaten
        src = recording("ohne-ende.mp4", [("edit", 1), ("klappe", 1.6), ("szene", 10)])
        path = TMP / "gedreht.mp4"
        try:
            ffmpeg("-display_rotation", "90", "-i", src, "-c", "copy", path)
        except RuntimeError:
            self.skipTest("dieses ffmpeg kennt -display_rotation nicht (erst ab Version 6)")
        scene = make_video.detect_scene(path)
        self.assertEqual((scene.width, scene.height), (1080, 1920))
        self.assertClose(scene.start, 2.6, 0.15, "Szenen-Anfang")
        _, _, w, h = scene.rect
        self.assertClose(w, VIEWPORT[3], 20, "Breite (gedreht)")
        self.assertClose(h, VIEWPORT[2], 20, "Höhe (gedreht)")

    # ------------------------------------------------------------ fertiges Video
    def test_window_recording_render(self):
        rec = window_recording()
        r, out = self.render("--scene", rec, voice_s=21.0)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("Startklappe: 1.0–2.6 s", r.stdout)
        self.assertIn("Endklappe:   22.6–24.2 s", r.stdout)
        self.assertIn("Bildausschnitt:", r.stdout)
        self.assertIn("Streckfaktor: 1.09", r.stdout)
        self.assertNotIn("PROBLEM", r.stdout)
        self.assertNotIn("WARNUNG", r.stderr)
        self.assertShort(out, 21.6)
        shots = frames(out)
        self.assertGreater(len(shots), 100)
        # nie eine Klappe im Video (das Testbild selbst hat nur wenig Magenta in der Mitte)
        self.assertLess(max(magenta_share(f) for f in shots), 0.05)
        # kein graues Studio-Fenster: der Rand des Bilds zeigt das Testbild (bunt)
        first = shots[0]
        corner = first[:3 * 20]
        self.assertFalse(all(abs(corner[i] - 0x2e) < 12 for i in range(len(corner))), "Studio-Fenster im Bild")

    def test_no_klappe_warns_and_uses_everything(self):
        path = recording("ohne-klappe.mp4", [("szene", 9)], viewport=(0, 0, 1920, 1080))
        scene = make_video.detect_scene(path)
        self.assertEqual((scene.start, scene.rect), (0.0, None))
        self.assertClose(scene.end, 9.0, 0.05, "Ende")
        r, out = self.render("--scene", path, voice_s=8.4)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("WARNUNG: Keine Klappe", r.stderr)
        self.assertIn("Startklappe: NICHT GEFUNDEN", r.stdout)
        self.assertIn("PROBLEM", r.stdout)
        self.assertShort(out, 9.0)

    def test_stretch_limited_slower(self):
        # 5 s Szene, 10 s Video: Faktor 2 nötig, begrenzt auf 1,33 – Rest bleibt stehen
        path = recording("kurz.mp4", [("klappe", 1.6), ("szene", 5), ("klappe", 1.6), ("schwarz", 1)])
        r, out = self.render("--scene", path, voice_s=9.4)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("Streckfaktor: 1.33 (1 = Originaltempo, größer = langsamer) – begrenzt, nötig wäre 2.0", r.stdout)
        self.assertIn("Letztes Bild steht", r.stdout)
        self.assertIn("begrenzt auf 1.33", r.stderr)
        self.assertShort(out, 10.0)
        # das stehende Ende ist ein echtes Szenenbild, keine Klappe
        self.assertLess(magenta_share(frames(out)[-1]), 0.05)

    def test_stretch_limited_faster(self):
        # 20 s Szene, 10 s Video: Faktor 0,5 nötig, begrenzt auf 0,75 – Ende wird abgeschnitten
        r, out = self.render("--scene", window_recording(), voice_s=9.4)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("Streckfaktor: 0.75", r.stdout)
        self.assertIn("nötig wäre 0.50", r.stdout)
        self.assertIn("abgeschnitten", r.stdout)
        self.assertIn("begrenzt auf 0.75", r.stderr)
        self.assertIn("PROBLEM: Szene passt nicht zur Stimme", r.stdout)
        self.assertShort(out, 10.0)

    def test_too_short_scene_exit_2(self):
        path = recording("zu-kurz.mp4", [("klappe", 1.6), ("szene", 2), ("klappe", 1.6), ("schwarz", 1)])
        r, out = self.render("--scene", path, voice_s=9.4)
        self.assertEqual(r.returncode, 2, r.stderr)
        self.assertIn("unbrauchbar", r.stderr)
        self.assertFalse(out.exists())

    def test_caption_and_hook_position(self):
        # dunkle Szene: helle Pixel sind nur Untertitel (weiß) und Hook (gelb)
        path = recording("dunkel.mp4", [("klappe", 1.6), ("dunkel", 7), ("klappe", 1.6), ("schwarz", 1)])
        r, out = self.render("--scene", path, voice_s=6.4)
        self.assertEqual(r.returncode, 0, r.stderr)
        w, h = 270, 480
        shots = frames(out, fps=5, size=(w, h))
        white = [rows_with(f, w, lambda r_, g, b: r_ > 200 and g > 200 and b > 200) for f in shots[5:]]
        caption_rows = sorted({y for rows in white for y in rows})
        self.assertTrue(caption_rows, "keine Untertitel gefunden")
        self.assertGreaterEqual(caption_rows[0] / h, 0.66, "Untertitel zu weit oben")
        self.assertLessEqual(caption_rows[-1] / h, 0.98, "Untertitel zu weit unten")
        hook = rows_with(shots[3], w, lambda r_, g, b: r_ > 200 and g > 150 and b < 90)
        self.assertTrue(hook, "kein Hook in Sekunde 0,6")
        self.assertLessEqual(hook[-1] / h, 0.18, "Hook ragt zu weit ins Bild")
        # --captions mitte: wieder in der Bildmitte wie bei Gameplay
        r, out = self.render("--scene", path, "--captions", "mitte", voice_s=6.4)
        self.assertEqual(r.returncode, 0, r.stderr)
        rows = sorted({y for f in frames(out, fps=5, size=(w, h))[5:]
                       for y in rows_with(f, w, lambda r_, g, b: r_ > 200 and g > 200 and b > 200)})
        self.assertGreater(rows[0] / h, 0.35)
        self.assertLess(rows[-1] / h, 0.65)

    def test_portrait_gameplay(self):
        # Handy-Aufnahme 1080x2400 (schmaler als 9:16) im Gameplay-Modus
        gp = TMP / "hochkant.mp4"
        ffmpeg("-f", "lavfi", "-i", "testsrc2=s=1080x2400:r=30:d=12", "-c:v", "libx264", "-preset", "veryfast",
               "-pix_fmt", "yuv420p", gp)
        r, out = self.render("--gameplay", gp, "--seed", "1", voice_s=6.4)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("Gameplay: hochkant.mp4", r.stdout)
        self.assertShort(out, 7.0)

    # ------------------------------------------------------------ Kommandozeile
    def test_needs_exactly_one_source(self):
        r, _ = self.render(voice_s=6.4)
        self.assertEqual(r.returncode, 1)
        self.assertIn("--gameplay", r.stderr)
        r, _ = self.render("--gameplay", TMP, "--scene", TMP / "x.mp4", voice_s=6.4)
        self.assertEqual(r.returncode, 1)
        self.assertIn("Fehler:", r.stderr)

    def test_recording_must_match_story_number(self):
        rec = TMP / "007.mp4"
        if not rec.exists():
            shutil.copy(window_recording(), rec)
        r, out = self.render("--scene", rec, voice_s=6.4)
        self.assertEqual(r.returncode, 1)
        self.assertIn("anderen Geschichte", r.stderr)
        self.assertFalse(out.exists())

    def test_klappe_box_rejects_narrow_bar(self):
        w, h = 192, 108
        bar = bytearray(b"\x20" * (w * h * 3))
        for y in range(h):
            for x in range(128, 160):  # magentafarbener Balken, 1/6 der Breite, volle Höhe
                bar[(y * w + x) * 3:(y * w + x) * 3 + 3] = b"\xff\x00\xff"
        self.assertIsNone(make_video.klappe_box(bytes(bar), w, h, 10, 10))
        full = b"\xfe\x02\xfb" * (w * h)
        self.assertEqual(make_video.klappe_box(full, w, h, 10, 10), (0, 0, w - 1, h - 1))


if __name__ == "__main__":
    unittest.main(verbosity=2)
