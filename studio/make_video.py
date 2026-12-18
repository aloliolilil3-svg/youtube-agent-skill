#!/usr/bin/env python3
"""Macht aus Gameplay + Stimme + Story ein fertiges YouTube-Short (1080x1920).

Benutzung:
  python3 studio/make_video.py --story studio/stories/001-zahl-ueber-dem-kopf.json \
      --voice work/001.mp3 --gameplay gameplay/ --out work/001.mp4 [--music musik.mp3] [--seed 1]

- Gameplay: eine Datei oder ein Ordner mit .mp4/.mov/.mkv/.webm (holen mit
  python3 studio/fetch_gameplay.py). Ein zufälliger Abschnitt wird gewählt,
  auf 9:16 zugeschnitten und stumm geschaltet.
- Untertitel: groß, mittig, 2-3 Wörter auf einmal, verteilt über die Stimme.
- Hook-Text: oben, in den ersten 3 Sekunden.
- Ist die Stimme länger als max_seconds aus studio/config.json (Standard 59),
  gibt es eine Warnung; gekürzt wird nicht.
"""
from __future__ import annotations

import argparse
import json
import random
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

FONT = "Inter ExtraBold"
W, H = 1080, 1920
VIDEO_EXT = {".mp4", ".mov", ".mkv", ".webm"}
TAIL = 0.6  # Sekunden Gameplay nach dem letzten Wort
DEFAULT_MAX_SECONDS = 59.0
CONFIG = Path(__file__).resolve().with_name("config.json")
# Breiten der Großbuchstaben von Inter ExtraBold (Geviert); alle anderen ≈ 0.70
GLYPH = {"I": .29, "1": .44, "-": .47, "M": .95, "W": 1.06, "…": 1.06, **dict.fromkeys(".,:;!'()", .37)}
MAX_TEXT_W = W - 100  # so breit darf ein Wort werden, das nicht umbrochen werden kann


def fail(msg: str) -> None:
    print(f"Fehler: {msg}", file=sys.stderr)
    sys.exit(1)


def warn(msg: str) -> None:
    print(f"WARNUNG: {msg}", file=sys.stderr)


def duration(path: Path) -> float:
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        capture_output=True, text=True)
    try:
        d = float(r.stdout.strip())
    except ValueError:
        err = r.stderr.strip().splitlines()
        raise ValueError(err[-1] if err else "keine Länge lesbar") from None
    if d <= 0:
        raise ValueError("Länge ist 0")
    return d


def audio_length(path: Path) -> float:
    """Länge der Tonspur, nie zu kurz: Maximum aus Kopf-Angabe und Ende des letzten Pakets.

    Bei aneinandergehängten MP3s (tts.py bei langen Texten) kann die Kopf-Angabe zu
    kurz sein; dann würde die Stimme am Ende abgeschnitten.
    """
    d = duration(path)
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "a:0", "-show_entries", "packet=pts_time,duration_time",
         "-of", "csv=p=0", str(path)], capture_output=True, text=True)
    for line in r.stdout.split():
        try:
            pts, dur = line.split(",")[:2]
            d = max(d, float(pts) + float(dur))
        except ValueError:
            continue
    return d


def audio_channels(path: Path) -> int:
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "a:0", "-show_entries", "stream=channels",
         "-of", "csv=p=0", str(path)], capture_output=True, text=True)
    try:
        return int(r.stdout.split()[0])
    except (ValueError, IndexError):
        return 0


def to_stereo(channels: int) -> str:
    # Mono verdoppeln statt mit -3 dB hochmischen (sonst wird die Stimme leiser)
    return "pan=stereo|c0=c0|c1=c0" if channels == 1 else "aformat=channel_layouts=stereo"


def ts(t: float) -> str:
    cs = int(round(t * 100))
    return f"{cs // 360000}:{cs // 6000 % 60:02d}:{cs // 100 % 60:02d}.{cs % 100:02d}"


def esc(text: str) -> str:
    return text.replace("\\", "\\\\").replace("{", "(").replace("}", ")")


def chunks(text: str, max_words: int = 3, max_chars: int = 18) -> list[str]:
    out, cur = [], []
    for word in text.split():
        cand = " ".join(cur + [word])
        if cur and (len(cur) >= max_words or len(cand) > max_chars):
            out.append(" ".join(cur))
            cur = []
        cur.append(word)
        if re.search(r"[.!?:…]$", word):
            out.append(" ".join(cur))
            cur = []
    if cur:
        out.append(" ".join(cur))
    return out


def fit(text: str, size: int) -> float:
    """Faktor ≤ 1, damit auch das längste Wort (nicht umbrechbar) ins Bild passt."""
    em = size / 1.211  # libass: Schriftgröße = Ober- + Unterlänge von Inter
    widest = max((sum(GLYPH.get(c, .70) for c in w) for w in text.split()), default=0.0)
    return min(1.0, MAX_TEXT_W / (widest * em)) if widest else 1.0


def build_ass(story: dict, voice: float) -> str:
    parts = chunks(story["text"])
    # Gewicht: Zeichen + Pause nach Satzzeichen
    weights = [len(p) + (6 if re.search(r"[.!?…]$", p) else 2 if p.endswith(",") else 0) for p in parts]
    scale = max(voice - 0.3, 0.1) / sum(weights)
    lines = [
        "[Script Info]", "ScriptType: v4.00+", f"PlayResX: {W}", f"PlayResY: {H}", "",
        "[V4+ Styles]",
        "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, "
        "Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, "
        "Alignment, MarginL, MarginR, MarginV, Encoding",
        f"Style: Cap,{FONT},96,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,7,3,5,60,60,0,1",
        f"Style: Hook,{FONT},78,&H0000E5FF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,6,3,8,60,60,260,1",
        "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
    ]
    if story.get("hook"):
        hook = " ".join(str(story["hook"]).split()).upper()  # Zeilenumbruch würde die ASS-Zeile zerbrechen
        s = fit(hook, 78) * 100
        size = f"\\fscx{s:.0f}\\fscy{s:.0f}" if s < 100 else ""
        lines.append(f"Dialogue: 1,{ts(0)},{ts(min(3.0, voice))},Hook,,0,0,0,,{{\\fad(150,200){size}}}{esc(hook)}")
    t = 0.15
    for part, wgt in zip(parts, weights):
        d = wgt * scale
        text = part.upper()
        s = fit(text, 96) * 100
        pop = f"{{\\fscx{s * .8:.0f}\\fscy{s * .8:.0f}\\t(0,90,\\fscx{s:.0f}\\fscy{s:.0f})}}"
        lines.append(f"Dialogue: 0,{ts(t)},{ts(t + d)},Cap,,0,0,0,,{pop}{esc(text)}")
        t += d
    return "\n".join(lines) + "\n"


def load_story(path: Path) -> dict:
    try:
        story = json.loads(path.read_text(encoding="utf-8"))
    except FileNotFoundError:
        fail(f"Story {path} nicht gefunden.")
    except ValueError as e:
        fail(f"Story {path} ist kein gültiges JSON ({e}).")
    if not isinstance(story, dict) or not str(story.get("text", "")).strip():
        fail(f"Story {path} hat keinen Sprechtext im Feld „text“.")
    return story


def max_seconds(config: Path) -> float:
    try:
        value = float(json.loads(config.read_text(encoding="utf-8")).get("max_seconds", DEFAULT_MAX_SECONDS))
    except FileNotFoundError:
        return DEFAULT_MAX_SECONDS
    except (ValueError, TypeError, AttributeError) as e:
        warn(f"{config} ist nicht lesbar ({e}) – nehme max_seconds = {DEFAULT_MAX_SECONDS:g}.")
        return DEFAULT_MAX_SECONDS
    if value <= 0:
        warn(f"max_seconds in {config} muss größer als 0 sein – nehme {DEFAULT_MAX_SECONDS:g}.")
        return DEFAULT_MAX_SECONDS
    return value


def find_gameplay(src: Path) -> list[Path]:
    hint = ("Lade zuerst die Gameplay-Videos aus dem GitHub-Release „gameplay“:\n"
            "  python3 studio/fetch_gameplay.py --dest gameplay")
    if not src.exists():
        fail(f"Gameplay-Ordner {src} gibt es nicht.\n{hint}")
    if src.is_file():
        return [src]
    files = sorted(p for p in src.iterdir()
                   if p.is_file() and not p.name.startswith(".") and p.suffix.lower() in VIDEO_EXT)
    if not files:
        fail(f"Kein Gameplay gefunden: {src} enthält keine Videodatei (.mp4 .mov .mkv .webm).\n{hint}")
    return files


def pick_gameplay(files: list[Path], need: float, rng: random.Random) -> tuple[Path, float]:
    usable = []
    for f in files:
        try:
            usable.append((f, duration(f)))
        except ValueError as e:
            warn(f"{f.name} wird übersprungen (nicht lesbar: {e}).")
    if not usable:
        fail("Keine der Gameplay-Dateien ist lesbar. Lade sie neu: python3 studio/fetch_gameplay.py")
    long_enough = [(f, d) for f, d in usable if d > need + 1] or usable
    f, d = rng.choice(long_enough)
    start = rng.uniform(0, max(0.0, d - need - 1))
    return f, start


def main() -> None:
    ap = argparse.ArgumentParser(description="Rendert ein YouTube-Short (1080x1920) aus Story, Stimme und Gameplay.")
    ap.add_argument("--story", required=True, type=Path, help="Story-JSON (studio/stories/NNN-*.json)")
    ap.add_argument("--voice", required=True, type=Path, help="Stimme als Audiodatei (von tts.py)")
    ap.add_argument("--gameplay", required=True, type=Path, help="Gameplay-Datei oder -Ordner, z. B. gameplay/")
    ap.add_argument("--out", required=True, type=Path, help="Ziel-Datei (.mp4)")
    ap.add_argument("--music", type=Path, help="optionale Hintergrundmusik (leise, läuft in Schleife)")
    ap.add_argument("--seed", type=int, help="Zufallszahl für die Gameplay-Auswahl (gleich = gleiches Video)")
    ap.add_argument("--config", type=Path, default=CONFIG,
                    help="config.json mit max_seconds (Standard: studio/config.json)")
    a = ap.parse_args()

    for tool in ("ffmpeg", "ffprobe"):
        if not shutil.which(tool):
            fail(f"{tool} ist nicht installiert (z. B. apt-get install -y ffmpeg).")
    story = load_story(a.story)
    if not a.voice.is_file():
        fail(f"Stimme {a.voice} nicht gefunden. Erzeuge sie mit:\n"
             f"  python3 studio/tts.py --story {a.story} --out {a.voice}")
    if a.music and not a.music.is_file():
        fail(f"Musik {a.music} nicht gefunden.")
    try:
        voice = audio_length(a.voice)
    except ValueError as e:
        fail(f"Stimme {a.voice} ist keine lesbare Audiodatei ({e}).")
    voice_ch = audio_channels(a.voice)
    if not voice_ch:
        fail(f"Stimme {a.voice} enthält keine Tonspur.")
    music_ch = audio_channels(a.music) if a.music else 0
    if a.music and not music_ch:
        fail(f"Musik {a.music} enthält keine Tonspur.")
    files = find_gameplay(a.gameplay)

    limit = max_seconds(a.config)
    too_long = voice > limit
    tail = TAIL if too_long else min(TAIL, limit - voice)  # Nachlauf passt sich an, Stimme nie
    total = voice + tail
    if too_long:
        warn(f"Die Stimme ist {voice:.1f} s lang, mehr als max_seconds = {limit:g} s "
             f"(config.json). Das Video wird trotzdem vollständig ({total:.1f} s) gerendert – "
             "nichts wird abgeschnitten. Für ein kürzeres Short: Text der Geschichte kürzen "
             "oder schneller sprechen lassen (tts.py --rate 1.2).")

    rng = random.Random(a.seed)
    gp, start = pick_gameplay(files, total, rng)
    out = a.out.resolve()
    out.parent.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory() as tmp:
        # ffmpeg läuft im Temp-Ordner: der Untertitel-Pfad im Filter braucht so kein Escaping
        Path(tmp, "caps.ass").write_text(build_ass(story, voice), encoding="utf-8")
        cmd = ["ffmpeg", "-y", "-v", "error", "-stream_loop", "-1", "-ss", f"{start:.2f}",
               "-i", str(gp.resolve()), "-i", str(a.voice.resolve())]
        if sys.stderr.isatty():
            cmd.insert(1, "-stats")
        vf = (f"[0:v]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1,fps=30,"
              f"ass=caps.ass:fontsdir=/usr/share/fonts[v]")
        voice_chain = f"[1:a]aresample=48000,{to_stereo(voice_ch)},apad=whole_dur={total:.3f}"
        if a.music:
            cmd += ["-stream_loop", "-1", "-i", str(a.music.resolve())]
            af = (f"{voice_chain}[vo];[2:a]aresample=48000,{to_stereo(music_ch)},volume=0.12[m];"
                  "[vo][m]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[a]")
        else:
            af = f"{voice_chain}[a]"
        cmd += ["-filter_complex", f"{vf};{af}", "-map", "[v]", "-map", "[a]", "-t", f"{total:.2f}",
                "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
                "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", "-f", "mp4", str(out)]
        r = subprocess.run(cmd, cwd=tmp)
        if r.returncode != 0:
            if out.is_file():
                out.unlink()  # keine halbe oder ältere Datei unter diesem Namen liegen lassen
            fail(f"ffmpeg ist fehlgeschlagen (Exit-Code {r.returncode}), siehe Meldung oben. "
                 f"{a.out} wurde nicht erstellt.")
    note = f"  ACHTUNG: länger als {limit:g} s" if too_long else ""
    print(f"Fertig: {a.out} ({total:.1f} s) – Gameplay: {gp.name} ab {start:.0f}s{note}")


if __name__ == "__main__":
    main()
