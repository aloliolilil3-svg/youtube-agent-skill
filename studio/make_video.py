#!/usr/bin/env python3
"""Macht aus Gameplay + Stimme + Story ein fertiges YouTube-Short (1080x1920).

Benutzung:
  python3 make_video.py --story stories/001.json --voice voice.mp3 \
      --gameplay gameplay/ --out out/001.mp4 [--music musik.mp3] [--seed 1]

- Gameplay: eine Datei oder ein Ordner mit .mp4/.mov/.mkv. Ein zufälliger
  Abschnitt wird gewählt, auf 9:16 zugeschnitten und stumm geschaltet.
- Untertitel: groß, mittig, 2-3 Wörter auf einmal, verteilt über die Stimme.
- Hook-Text: oben, in den ersten 3 Sekunden.
"""
import argparse
import json
import random
import re
import subprocess
import sys
import tempfile
from pathlib import Path

FONT = "Inter ExtraBold"
W, H = 1080, 1920


def duration(path: Path) -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        capture_output=True, text=True, check=True).stdout.strip()
    return float(out)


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
        if re.search(r"[.!?:]$", word):
            out.append(" ".join(cur))
            cur = []
    if cur:
        out.append(" ".join(cur))
    return out


def build_ass(story: dict, total: float) -> str:
    parts = chunks(story["text"])
    # Gewicht: Zeichen + Pause nach Satzzeichen
    weights = [len(p) + (6 if re.search(r"[.!?]$", p) else 2 if p.endswith(",") else 0) for p in parts]
    scale = (total - 0.3) / sum(weights)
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
        lines.append(f"Dialogue: 1,{ts(0)},{ts(min(3.0, total))},Hook,,0,0,0,,{{\\fad(150,200)}}{esc(story['hook'].upper())}")
    t = 0.15
    for part, wgt in zip(parts, weights):
        d = wgt * scale
        pop = "{\\fscx80\\fscy80\\t(0,90,\\fscx100\\fscy100)}"
        lines.append(f"Dialogue: 0,{ts(t)},{ts(t + d)},Cap,,0,0,0,,{pop}{esc(part.upper())}")
        t += d
    return "\n".join(lines) + "\n"


def pick_gameplay(src: Path, need: float, rng: random.Random) -> tuple[Path, float]:
    files = [src] if src.is_file() else sorted(
        p for p in src.iterdir() if p.suffix.lower() in {".mp4", ".mov", ".mkv", ".webm"})
    if not files:
        sys.exit(f"Kein Gameplay gefunden in {src}")
    long_enough = [(f, duration(f)) for f in files]
    long_enough = [(f, d) for f, d in long_enough if d > need + 1] or long_enough
    f, d = rng.choice(long_enough)
    start = rng.uniform(0, max(0.0, d - need - 1))
    return f, start


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--story", required=True, type=Path)
    ap.add_argument("--voice", required=True, type=Path)
    ap.add_argument("--gameplay", required=True, type=Path)
    ap.add_argument("--out", required=True, type=Path)
    ap.add_argument("--music", type=Path)
    ap.add_argument("--seed", type=int)
    a = ap.parse_args()

    story = json.loads(a.story.read_text(encoding="utf-8"))
    total = duration(a.voice) + 0.6
    rng = random.Random(a.seed)
    gp, start = pick_gameplay(a.gameplay, total, rng)
    a.out.parent.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory() as tmp:
        ass = Path(tmp) / "caps.ass"
        ass.write_text(build_ass(story, total - 0.6), encoding="utf-8")
        cmd = ["ffmpeg", "-y", "-v", "error", "-stream_loop", "-1", "-ss", f"{start:.2f}", "-i", str(gp),
               "-i", str(a.voice)]
        vf = (f"[0:v]scale=-2:{H},crop={W}:{H},setsar=1,fps=30,"
              f"ass={ass}:fontsdir=/usr/share/fonts[v]")
        if a.music:
            cmd += ["-stream_loop", "-1", "-i", str(a.music)]
            af = "[2:a]volume=0.12[m];[1:a][m]amix=inputs=2:duration=first:dropout_transition=0[a]"
        else:
            af = "[1:a]anull[a]"
        cmd += ["-filter_complex", f"{vf};{af}", "-map", "[v]", "-map", "[a]", "-t", f"{total:.2f}",
                "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
                "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", str(a.out)]
        subprocess.run(cmd, check=True)
    print(f"Fertig: {a.out} ({total:.1f} s) – Gameplay: {gp.name} ab {start:.0f}s")


if __name__ == "__main__":
    main()
