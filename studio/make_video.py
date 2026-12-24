#!/usr/bin/env python3
"""Macht aus einem Animationsfilm, Gameplay oder einer Studio-Aufnahme + Stimme + Story ein YouTube-Short
(1080x1920).

Benutzung:
  python3 studio/make_video.py --story studio/stories/008-moebel-haustier.json --voice work/008.mp3 \
      --zeiten work/008-zeiten.json --film work/008-film.mp4 --out work/008.mp4 [--captions wort|mitte|unten]
  python3 studio/make_video.py --story studio/stories/001-zahl-ueber-dem-kopf.json \
      --voice work/001.mp3 --gameplay gameplay/ --out work/001.mp4 [--music musik.mp3] [--seed 1]
  python3 studio/make_video.py --story studio/stories/006-lift-stecken.json \
      --voice work/006.mp3 --scene aufnahmen/006.mp4 --out work/006.mp4

- Animationsfilm (--film): ein fertig gerenderter Film (node studio/anim/render.cjs …, stumm). Keine
  Klappen-Erkennung; auf 1080x1920 skaliert/zugeschnitten nur, wenn er eine andere Größe hat. Ist er
  kürzer als Stimme + Nachlauf, bleibt das letzte Bild stehen, ist er länger, wird das Ende
  abgeschnitten (über 2 s Unterschied: Zeile „PROBLEM:“). Kein Hook-Text im Bild (FORMAT.md,
  Abschnitt 4: kein Titeltext). Untertitel standardmäßig „wort“.
- Untertitel „wort“ (--captions wort, braucht --zeiten von tts.py): genau ein Wort, wie
  FORMAT.md, Abschnitt 6: Schrift Lilita One (studio/fonts/, OFL), Großbuchstaben 64 px hoch,
  Wortmitte bei 58 % der Bildhöhe, weiß mit 4 px schwarzem Rand und weichem Schatten 5 px nach
  unten, ohne Satzzeichen und ohne Animation, längere Wörter werden schmaler. Jedes Wort beginnt
  zur gemessenen Zeit, wenn die Zeiten-Datei „woerter“ hat (python3 studio/wortzeiten.py, für die
  englische Stimme), sonst an seiner Stelle im Satz (anteilig nach der Position im Satztext) –
  beides wie die Wort-Anker der Engine –, bleibt in Pausen stehen und verschwindet, wenn die
  Erzählung endet.

- Gameplay (--gameplay): eine Datei oder ein Ordner mit .mp4/.mov/.mkv/.webm (holen mit
  python3 studio/fetch_gameplay.py). Ein zufälliger Abschnitt wird gewählt,
  auf 9:16 zugeschnitten und stumm geschaltet.
- Studio-Aufnahme (--scene): Bildschirmaufnahme einer Szene aus Roblox Studio mit
  „Klappen“ (ganzes Studio-Bild magenta, RGB 255/0/255). Das Programm findet die
  Startklappe (Szene beginnt, wenn sie verschwindet), die Endklappe (Szene endet) und das
  Studio-Bild in der Aufnahme, schneidet die 9:16-Mitte heraus und passt das Tempo an die
  Stimme an (Faktor 0,75–1,33; fehlt danach Zeit, bleibt das letzte Bild stehen, ist es zu
  lang, wird das Ende abgeschnitten). Ton der Aufnahme wird nie verwendet.
- Untertitel „mitte“/„unten“: groß, 2-3 Wörter auf einmal, verteilt über die Stimme; bei Gameplay
  mittig, bei Studio-Aufnahmen unten (--captions ändert das; „wort“ geht mit --zeiten auch hier).
- Hook-Text: oben, in den ersten 3 Sekunden (nur Gameplay und Studio-Aufnahme).
- --zeiten DATEI: die Satzzeiten von tts.py --zeiten; sie müssen zur Stimme passen (dauer =
  Länge der Stimme, sonst Abbruch).
- Eigener Ton (nur --film): --ton DREHBUCH legt unsere eigenen Geräusche passend zu den Bildern unter die
  Stimme (Ton-Plan von node studio/anim/toene.cjs mit --zeiten, samt Korrektur-Datei <Drehbuch>.toene.json;
  Klänge von studio/ton/geraeusche.py, Mischung studio/ton/mischen.py). --ton-plan DATEI nimmt einen fertigen
  Ton-Plan. --geraeusche an|aus und --musik aus|an|STIMMUNG überschreiben die Vorgabe aus config.json
  („ton“: {"geraeusche": "an", "musik": "aus"} = Variante X1, Wunsch des Besitzers). --musik an nimmt die
  Stimmung aus der Geschichte („musik“) oder dem Drehbuch. Die Stimme bleibt unverändert und gut verständlich:
  Geräusche weichen Wörtern aus, Teppiche/Musik gehen unter der Stimme zurück. Neben dem Video steht dann
  VIDEO.ton.json (Variante X0/X1/X2, ob eigene Musik drin ist) – das liest uebergabe.py. Ohne diese Angaben
  bleibt alles wie bisher (nur die Stimme). Braucht numpy, für --ton auch node.
- Ist die Stimme länger als max_seconds aus studio/config.json (Standard 59),
  gibt es eine Warnung; gekürzt wird nicht.
- --nachlauf SEK (Standard 0.6, 0–5): so lange läuft das Bild nach der Stimme weiter – z. B. 2 für ein
  ruhiges Schlussbild mit Abblende (FORMAT.md §5). Muss zum Rendern passen (render.cjs --nachlauf SEK);
  der Ton-Plan (--ton) bekommt denselben Wert. Das Video wird dabei nie länger als max_seconds (der
  Nachlauf wird dann kürzer, die Stimme nie).
- --teilkarte TEXT (nur mit Ein-Wort-Untertiteln, z. B. --teilkarte "PART 2 COMING SOON…"): Schlusskarte für
  Zweiteiler – die letzten 2,5 s werden schwarz (weich eingeblendet, 0,3 s) mit großer weißer Schrift in der
  Bildmitte (Lilita One, Großbuchstaben 80 px, höchstens 3 ausgewogene Zeilen); Untertitel gibt es dort keine.
  Die Karte darf die Erzählung nie verdecken: --nachlauf so wählen, dass sie erst nach dem letzten Wort beginnt
  (sonst Abbruch mit dem nötigen Wert). Ohne --teilkarte bleibt alles genau wie bisher.

Exit-Codes: 0 = fertig, 1 = Fehler, 2 = Studio-Aufnahme unbrauchbar (Szene kürzer als 3 s).
"""
from __future__ import annotations

import argparse
import hashlib
import itertools
import json
import math
import random
import re
import shutil
import struct
import subprocess
import sys
import tempfile
import unicodedata
from dataclasses import dataclass, field
from pathlib import Path

FONT = "Inter ExtraBold"
FONTS_DIR = Path(__file__).resolve().with_name("fonts")
WORD_FONT_FILE = FONTS_DIR / "LilitaOne-Regular.ttf"  # SIL Open Font License, siehe studio/fonts/OFL.txt
W, H = 1080, 1920
VIDEO_EXT = {".mp4", ".mov", ".mkv", ".webm"}
TAIL = 0.6  # Sekunden Bild nach dem letzten Wort (Standard; --nachlauf ändert es)
TAIL_MAX = 5.0  # längster erlaubter Nachlauf (--nachlauf)
DEFAULT_MAX_SECONDS = 59.0
CONFIG = Path(__file__).resolve().with_name("config.json")
# Breiten der Großbuchstaben von Inter ExtraBold (Geviert); alle anderen ≈ 0.70
GLYPH = {"I": .29, "1": .44, "-": .47, "M": .95, "W": 1.06, "…": 1.06, **dict.fromkeys(".,:;!'()", .37)}
MAX_TEXT_W = W - 100  # so breit darf ein Wort werden, das nicht umbrochen werden kann

# Position von Untertiteln und Hook (ASS, PlayResY = 1920)
CAP_BOTTOM_MARGIN = 400   # „unten“: Unterkante bei 79 % der Höhe, zweizeilig bis ca. 69 % hinauf
HOOK_MARGIN = {"gameplay": 260, "scene": 150}  # Abstand des Hooks von oben (Szene: in den oberen 15 %)

# Ein-Wort-Untertitel (FORMAT.md, Abschnitt 6; gemessen am Beispielvideo)
WORD_CAP_PX = 64          # Höhe der Großbuchstaben in Pixeln (bei 1920)
WORD_CENTER_Y = 0.584     # Mitte der Großbuchstaben bei 58,4 % der Bildhöhe („58 %“)
WORD_CENTER_MIN, WORD_CENTER_MAX = 0.5, 0.78  # erlaubt für das Story-Feld „untertitel_hoehe“ (darunter: YouTube-Knöpfe)
WORD_MAX_W = 0.86 * W     # breitere Wörter werden schmaler (bis 18 Buchstaben passen in voller Größe)
WORD_OUTLINE = 4          # schwarzer Rand (px)
WORD_SHADOW_Y = 5         # weicher Schatten so weit nach unten (px), halb durchsichtig
WORD_SHADOW_BLUR = 3
SATZ_RE = re.compile(r"(?<=[.!?:])\s+")  # Satzgrenzen wie tts.py, queue.py und die Engine
TIMINGS_TOLERANCE = 0.1   # so weit darf „dauer“ der Satzzeiten von der Länge der Stimme abweichen (s)

# Schlusskarte für Zweiteiler (--teilkarte, dazu am 23.12.2026 für Film 081 „Part 1/2“)
KARTE_DAUER = 2.5         # die letzten Sekunden des Videos
KARTE_CAP_PX = 80         # Höhe der Großbuchstaben (Lilita One ≈ 130 px Schriftgröße)
KARTE_MAX_W = 0.84 * W    # breiteste Zeile
KARTE_EIN = (300, 450)    # Einblenden in ms: schwarze Fläche, Schrift
KARTE_MAX_ZEICHEN = 40
FILM_FPS = (23.5, 60.5)   # Bildraten, die ein Film behalten darf; sonst wird auf 30 fps umgerechnet

# Studio-Aufnahmen: Klappen-Erkennung (Klappe = ganzes Studio-Bild RGB 255/0/255)
SCAN_RATE = 10            # Analysebilder pro Sekunde
SCAN_WIDTH = 192          # Breite der Analysebilder in Pixeln
KLAPPE_SHARE = 0.10       # mindestens so viel vom Bild muss magenta sein
KLAPPE_DENSITY = 0.85     # so dicht muss die Magenta-Fläche in ihrem Rechteck sein
KLAPPE_ASPECT = (0.5, 4.0)  # Seitenverhältnis (Breite/Höhe) des Studio-Bilds
KLAPPE_MIN_RUN = 3        # Analysebilder (0,3 s); kürzere Magenta-Blitze mitten im Video zählen nicht
VIEWPORT_MARGIN = 4       # Pixel, die am Rand des Studio-Bilds weggeschnitten werden
MIN_SCENE = 3.0           # kürzere Szenen sind unbrauchbar (Exit-Code 2)
STRETCH = (0.75, 1.33)    # erlaubter Tempo-Faktor (Länge danach / Länge vorher)
BIG_GAP = 2.0             # mehr eingefroren oder abgeschnitten (s) gilt als Problem
EXIT_UNUSABLE = 2

# Eigener Ton (--ton, --ton-plan, --geraeusche, --musik): Vorgabe aus config.json „ton“ – Variante X1
TON_DIR = Path(__file__).resolve().with_name("ton")
TOENE = Path(__file__).resolve().parent / "anim" / "toene.cjs"
STIMMUNGEN = ("froehlich", "gemuetlich", "spannend", "geheimnisvoll", "weltraum", "festlich", "kampf")
TON_STANDARD = {"geraeusche": "an", "musik": "aus"}

HI = bytes(v > 180 for v in range(256))   # Rot und Blau einer Magenta-Fläche
LO = bytes(v < 90 for v in range(256))    # Grün einer Magenta-Fläche


class Parser(argparse.ArgumentParser):
    def format_usage(self) -> str:
        return super().format_usage().replace("usage:", "Aufruf:", 1)

    def format_help(self) -> str:
        text = super().format_help().replace("usage:", "Aufruf:", 1)
        text = text.replace("\noptions:\n", "\nOptionen:\n").replace("\noptional arguments:\n", "\nOptionen:\n")
        return text.replace("show this help message and exit", "diese Hilfe anzeigen und beenden")

    def error(self, message: str) -> None:  # Exit-Code 2 heißt hier „Aufnahme unbrauchbar“
        if "--gameplay" in message and ("--scene" in message or "--film" in message):
            message = ("genau eins von --film (Animationsfilm), --gameplay (Gameplay) oder --scene "
                       "(Studio-Aufnahme) angeben.")
        elif message.startswith("the following arguments are required: "):
            message = "diese Angaben fehlen: " + message.split(": ", 1)[1]
        self.print_usage(sys.stderr)
        print(f"Fehler: {message}", file=sys.stderr)
        sys.exit(1)


def fail(msg: str, code: int = 1) -> None:
    print(f"Fehler: {msg}", file=sys.stderr)
    sys.exit(code)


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


def build_ass(story: dict, voice: float, captions: str = "mitte", hook_margin: int = HOOK_MARGIN["gameplay"],
              hook: bool = True) -> str:
    """Untertitel-Datei (ASS). captions: „mitte“ (Bildmitte) oder „unten“ (unteres Drittel). hook=False:
    ohne Hook-Text (Animationsfilm)."""
    parts = chunks(story["text"])
    # Gewicht: Zeichen + Pause nach Satzzeichen
    weights = [len(p) + (6 if re.search(r"[.!?…]$", p) else 2 if p.endswith(",") else 0) for p in parts]
    scale = max(voice - 0.3, 0.1) / sum(weights)
    align, margin = (2, CAP_BOTTOM_MARGIN) if captions == "unten" else (5, 0)
    lines = [
        "[Script Info]", "ScriptType: v4.00+", f"PlayResX: {W}", f"PlayResY: {H}", "",
        "[V4+ Styles]",
        "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, "
        "Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, "
        "Alignment, MarginL, MarginR, MarginV, Encoding",
        f"Style: Cap,{FONT},96,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,7,3,{align},60,60,"
        + f"{margin},1",
        f"Style: Hook,{FONT},78,&H0000E5FF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,6,3,8,60,60,"
        + f"{hook_margin},1",
        "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
    ]
    if hook and story.get("hook"):
        lines.append(hook_line(story["hook"], voice))
    t = 0.15
    for part, wgt in zip(parts, weights):
        d = wgt * scale
        text = part.upper()
        s = fit(text, 96) * 100
        pop = f"{{\\fscx{s * .8:.0f}\\fscy{s * .8:.0f}\\t(0,90,\\fscx{s:.0f}\\fscy{s:.0f})}}"
        lines.append(f"Dialogue: 0,{ts(t)},{ts(t + d)},Cap,,0,0,0,,{pop}{esc(text)}")
        t += d
    return "\n".join(lines) + "\n"


def hook_line(text, voice: float) -> str:
    """Hook-Text oben in den ersten 3 Sekunden (Stil „Hook“)."""
    hook = " ".join(str(text).split()).upper()  # Zeilenumbruch würde die ASS-Zeile zerbrechen
    s = fit(hook, 78) * 100
    size = f"\\fscx{s:.0f}\\fscy{s:.0f}" if s < 100 else ""
    return f"Dialogue: 1,{ts(0)},{ts(min(3.0, voice))},Hook,,0,0,0,,{{\\fad(150,200){size}}}{esc(hook)}"


# ---------------------------------------------------------------- Ein-Wort-Untertitel
@dataclass
class FontInfo:
    """Maße einer TrueType-Schrift (Einheiten des Schriftrasters)."""
    family: str
    units: int              # unitsPerEm
    ascent: int             # usWinAscent  – libass rechnet Schriftgröße = Ober- + Unterlänge (Windows-Maße)
    descent: int            # usWinDescent
    cap: int                # Höhe der Großbuchstaben (sCapHeight)
    advances: dict          # Zeichen → Breite
    default: int            # Breite unbekannter Zeichen


def read_font(path: Path = WORD_FONT_FILE) -> FontInfo:
    """Liest Name, Höhen und Zeichenbreiten aus einer TrueType-Datei (nur Standardbibliothek)."""
    data = path.read_bytes()

    def u16(o):
        return struct.unpack_from(">H", data, o)[0]

    def i16(o):
        return struct.unpack_from(">h", data, o)[0]
    tables = {data[12 + 16 * i:16 + 16 * i].decode("latin-1"): struct.unpack_from(">I", data, 20 + 16 * i)[0]
              for i in range(u16(4))}
    head, hhea, os2, hmtx, cmap, name = (tables[t] for t in ("head", "hhea", "OS/2", "hmtx", "cmap", "name"))
    widths = [u16(hmtx + 4 * i) for i in range(u16(hhea + 34))]
    glyphs: dict[str, int] = {}
    for i in range(u16(cmap + 2)):
        platform, encoding, offset = struct.unpack_from(">HHI", data, cmap + 4 + 8 * i)
        sub = cmap + offset
        if (platform, encoding) not in ((3, 1), (0, 3)) or u16(sub) != 4:
            continue
        seg2 = u16(sub + 6)
        ends, starts = sub + 14, sub + 16 + seg2
        deltas, ranges = starts + seg2, starts + 2 * seg2
        for k in range(seg2 // 2):
            start, end, delta, rng = u16(starts + 2 * k), u16(ends + 2 * k), i16(deltas + 2 * k), u16(ranges + 2 * k)
            for c in range(start, min(end, 0xFFFE) + 1):
                g = (c + delta) & 0xFFFF if rng == 0 else u16(ranges + 2 * k + rng + 2 * (c - start))
                if rng and g:
                    g = (g + delta) & 0xFFFF
                if g:
                    glyphs.setdefault(chr(c), g)
        break
    family = ""
    count, strings = u16(name + 2), name + u16(name + 4)
    found = {}
    for i in range(count):
        platform, encoding, _, name_id, length, offset = struct.unpack_from(">6H", data, name + 6 + 12 * i)
        if platform == 3 and name_id in (1, 16):
            found[name_id] = data[strings + offset:strings + offset + length].decode("utf-16-be", "replace")
    family = found.get(16) or found.get(1) or path.stem
    return FontInfo(family, u16(head + 18), u16(os2 + 74), u16(os2 + 76), i16(os2 + 88),
                    {c: widths[min(g, len(widths) - 1)] for c, g in glyphs.items()},
                    round(sum(widths) / len(widths)) if widths else 500)


EMOJI_PARTS = re.compile("[\ufe00-\ufe0f\u20e3\u200d\U000e0000-\U000e01ef]")  # Varianten, Tasten-Rahmen, ZWJ


def caption_word(token: str) -> str:
    """Ein Wort für die Untertitel: ohne Satzzeichen am Rand, ohne Emojis; Apostroph/Bindestrich im Wort bleiben.
    Der gerade Apostroph wird zum typografischen (don't → don’t), damit ein englisches Video nicht beide mischt."""
    token = EMOJI_PARTS.sub("", token)
    kept = "".join(c for c in token if unicodedata.category(c)[0] in "LNMP" and c not in "\\{}")
    start = next((i for i, c in enumerate(kept) if unicodedata.category(c)[0] in "LN"), len(kept))
    end = next((i for i in range(len(kept) - 1, -1, -1) if unicodedata.category(kept[i])[0] in "LNM"), -1)
    return kept[start:end + 1].replace("'", "\u2019")


def measured_word_starts(sentence: dict) -> list[float] | None:
    """Gemessene Wortanfänge eines Satzes („woerter“ von studio/wortzeiten.py: ein {"wort", "start"} je Wort des
    Satztexts, im Satz, in Reihenfolge) – None, wenn sie fehlen oder nicht passen (dann gilt die Schätzung)."""
    items = sentence.get("woerter")
    words = re.findall(r"\S+", str(sentence.get("text") or ""))
    if not isinstance(items, list) or len(items) != len(words):
        return None
    starts = []
    for item, word in zip(items, words):
        t = item.get("start") if isinstance(item, dict) else None
        if (not isinstance(t, (int, float)) or isinstance(t, bool) or not math.isfinite(t)
                or item.get("wort") != word):
            return None
        starts.append(float(t))
    a, b = sentence.get("start"), sentence.get("ende")
    if not all(a - 0.001 <= t <= b + 0.001 for t in starts) or any(y < x - 0.001 for x, y in zip(starts, starts[1:])):
        return None
    return starts


def caption_words(timings: dict) -> list[tuple[float, float, str]]:
    """(von, bis, Wort) für jedes Wort. Ein Wort beginnt zur gemessenen Zeit („woerter“ in der Zeiten-Datei, von
    studio/wortzeiten.py), sonst anteilig nach seiner Position im Satztext – beides wie die Wort-Anker
    „S03~wort“ der Engine –, nie nach dem Satzende, und bleibt stehen, bis das nächste Wort beginnt – auch über
    Satzpausen. Das letzte verschwindet, wenn die Erzählung endet."""
    starts = []
    for sentence in timings["saetze"]:
        text, a, b = sentence["text"], sentence["start"], sentence["ende"]
        measured = measured_word_starts(sentence)
        for k, m in enumerate(re.finditer(r"\S+", text)):
            word = caption_word(m.group())
            if word:
                starts.append((measured[k] if measured else a + (b - a) * m.start() / len(text), word))
    end = max((x["ende"] for x in timings["saetze"]), default=0.0)
    out = []
    for i, (t, word) in enumerate(starts):
        until = starts[i + 1][0] if i + 1 < len(starts) else end
        out.append((t, max(t, until), word))
    return out


def word_style(font: FontInfo) -> tuple[float, float, float]:
    """(Schriftgröße für libass, Pixel pro Schrift-Einheit, Versatz der Wortmitte gegenüber \\an5)."""
    size = WORD_CAP_PX * (font.ascent + font.descent) / font.cap
    unit = size / (font.ascent + font.descent)
    # libass setzt bei \an5 die Mitte von Ober- bis Unterlänge auf \pos; gewünscht ist die Mitte der Großbuchstaben
    shift = (font.ascent - font.descent) * unit / 2 - font.cap * unit / 2
    return size, unit, shift


def build_word_ass(timings: dict, font: FontInfo | None = None, hook: str | None = None, voice: float = 0.0,
                   hook_margin: int = HOOK_MARGIN["gameplay"], hoehe: float = WORD_CENTER_Y) -> str:
    """Untertitel-Datei (ASS) mit genau einem Wort auf einmal (FORMAT.md, Abschnitt 6); hoehe = Wortmitte (0–1)."""
    font = font or read_font()
    size, unit, shift = word_style(font)
    x, y = W // 2, hoehe * H
    lines = [
        "[Script Info]", "ScriptType: v4.00+", f"PlayResX: {W}", f"PlayResY: {H}", "ScaledBorderAndShadow: yes",
        "WrapStyle: 2", "",
        "[V4+ Styles]",
        "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, "
        "Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, "
        "Alignment, MarginL, MarginR, MarginV, Encoding",
        f"Style: Wort,{font.family},{size:.1f},&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,"
        f"{WORD_OUTLINE},0,5,0,0,0,1",
        f"Style: Schatten,{font.family},{size:.1f},&H80000000,&H80000000,&H80000000,&H00000000,0,0,0,0,100,100,0,0,1,"
        f"{WORD_OUTLINE},0,5,0,0,0,1",
        f"Style: Hook,{FONT},78,&H0000E5FF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,6,3,8,60,60,"
        f"{hook_margin},1",
        "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
    ]
    if hook:
        lines.append(hook_line(hook, voice))
    for start, end, word in caption_words(timings):
        a, b = ts(start), ts(end)
        if a == b:
            continue  # kürzer als ein Hundertstel: wäre nie zu sehen
        width = sum(font.advances.get(c, font.default) for c in word) * unit
        k = min(1.0, WORD_MAX_W / width) if width else 1.0
        scale = f"\\fscx{k * 100:.1f}\\fscy{k * 100:.1f}" if k < 1 else ""
        yy = y - k * shift
        lines.append(f"Dialogue: 0,{a},{b},Schatten,,0,0,0,,{{\\pos({x},{yy + WORD_SHADOW_Y:.1f})"
                     f"\\blur{WORD_SHADOW_BLUR}{scale}}}{esc(word)}")
        lines.append(f"Dialogue: 1,{a},{b},Wort,,0,0,0,,{{\\pos({x},{yy:.1f}){scale}}}{esc(word)}")
    return "\n".join(lines) + "\n"


def karte_zeilen(text: str, breite, max_w: float = KARTE_MAX_W) -> tuple[list[str], float]:
    """Schrift der Schlusskarte auf höchstens 3 Zeilen: so wenige Zeilen wie möglich; von den Teilungen, die passen,
    lieber eine, bei der die obere Zeile nicht breiter als die untere ist („PART 2 / COMING SOON…“), und davon die
    ausgewogenste (schmalste breiteste Zeile). Passt nicht einmal das, wird alles kleiner. (Zeilen, Faktor ≤ 1)."""
    worte = text.split()
    best = None
    for n in range(1, min(3, len(worte)) + 1):
        for schnitte in itertools.combinations(range(1, len(worte)), n - 1):
            grenzen = (0, *schnitte, len(worte))
            zeilen = [" ".join(worte[a:b]) for a, b in zip(grenzen, grenzen[1:])]
            breiten = [breite(z) for z in zeilen]
            w = max(breiten)
            rang = (w > max_w, breiten[0] > breiten[-1] + 1e-6, w)
            if best is None or rang < best[2]:
                best = (zeilen, w, rang)
        if best[1] <= max_w:
            break
    return best[0], min(1.0, max_w / best[1]) if best[1] else 1.0


def karte_ass(text: str, start: float, ende: float, font: FontInfo) -> str:
    """ASS-Ereignisse der Schlusskarte (an eine Datei von build_word_ass anhängen): schwarze Vollbild-Fläche und
    weiße Schrift in der Mitte, beide weich eingeblendet, über allem anderen (Ebenen 5 und 6)."""
    size = KARTE_CAP_PX * (font.ascent + font.descent) / font.cap
    unit = size / (font.ascent + font.descent)
    zeilen, k = karte_zeilen(text.upper(), lambda z: sum(font.advances.get(c, font.default) for c in z) * unit)
    shift = (font.ascent - font.descent) * unit / 2 - font.cap * unit / 2
    scale = f"\\fscx{k * 100:.1f}\\fscy{k * 100:.1f}" if k < 1 else ""
    a, b = ts(start), ts(ende)
    flaeche = (f"Dialogue: 5,{a},{b},Wort,,0,0,0,,{{\\an7\\pos(0,0)\\bord0\\shad0\\blur0\\1c&H000000&\\1a&H00&"
               f"\\fad({KARTE_EIN[0]},0)\\p1}}m 0 0 l {W} 0 {W} {H} 0 {H}{{\\p0}}")
    schrift = (f"Dialogue: 6,{a},{b},Wort,,0,0,0,,{{\\an5\\pos({W // 2},{H / 2 - k * shift:.1f})\\fs{size:.1f}"
               f"\\bord0\\shad0\\1c&HFFFFFF&\\fad({KARTE_EIN[1]},0){scale}}}" + "\\N".join(esc(z) for z in zeilen))
    return flaeche + "\n" + schrift + "\n"


def timings_problems(data) -> list[str]:
    """Prüft eine Zeiten-Datei {"saetze": [{"nr", "text", "start", "ende"}], "dauer"} (wie die Engine)."""
    if not isinstance(data, dict):
        return ['Die Zeiten-Datei muss ein JSON-Objekt {"saetze": […], "dauer": …} sein.']
    problems = []

    def number(v):
        return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)
    sentences, total = data.get("saetze"), data.get("dauer")
    if not isinstance(sentences, list) or not sentences:
        problems.append("„saetze“ fehlt oder ist leer.")
        sentences = []
    if not number(total) or total <= 0:
        problems.append("„dauer“ (Sekunden, > 0) fehlt.")
        total = None
    before = 0.0
    for i, item in enumerate(sentences, 1):
        where = f"Satz {i}"
        if not isinstance(item, dict):
            problems.append(f"{where}: muss ein Objekt sein.")
            continue
        if not isinstance(item.get("text"), str):
            problems.append(f"{where}: „text“ fehlt.")
        a, b = item.get("start"), item.get("ende")
        if not (number(a) and number(b)):
            problems.append(f"{where}: „start“ und „ende“ (Sekunden) fehlen.")
            continue
        if a < 0 or b < a:
            problems.append(f"{where}: „ende“ ({b}) liegt vor „start“ ({a}).")
        if a < before - 0.001:
            problems.append(f"{where}: beginnt vor dem Ende des vorigen Satzes.")
        if "nr" in item and item["nr"] != i:
            problems.append(f"{where}: „nr“ ist {item['nr']}, erwartet {i}.")
        if total is not None and b > total + 0.05:
            problems.append(f"{where}: endet ({b} s) nach „dauer“ ({total} s).")
        if "woerter" in item and isinstance(item.get("text"), str) and measured_word_starts(item) is None:
            problems.append(f"{where}: „woerter“ passt nicht zum Satz (je Wort des Texts ein {{\"wort\", \"start\"}}, "
                            "im Satz, in Reihenfolge) – python3 studio/wortzeiten.py neu ausführen.")
        before = b
    return problems


def load_timings(path: Path, voice: float, story: dict) -> dict:
    """Satzzeiten lesen und prüfen; sie müssen zu dieser Stimme passen (gleiche Länge)."""
    hint = ("Stimme und Satzzeiten immer zusammen erzeugen:\n"
            "  python3 studio/tts.py --story STORY --out STIMME.mp3 --zeiten ZEITEN.json")
    if not path.is_file():
        fail(f"Satzzeiten {path} nicht gefunden.\n{hint}")
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError) as e:
        fail(f"Satzzeiten {path} sind kein gültiges JSON ({e}).")
    problems = timings_problems(data)
    if problems:
        fail(f"Satzzeiten {path} sind fehlerhaft:\n  - " + "\n  - ".join(problems))
    if abs(data["dauer"] - voice) > TIMINGS_TOLERANCE:
        fail(f"Die Satzzeiten {path} passen nicht zu dieser Stimme: „dauer“ {data['dauer']:.2f} s, die Stimme ist "
             f"{voice:.2f} s lang. Piper spricht jedes Mal etwas anders – Zeiten aus einem anderen Lauf ergeben "
             f"verrutschte Untertitel.\n{hint}")
    told = [" ".join(x.split()) for x in SATZ_RE.split(str(story.get("text") or "").strip()) if x.strip()]
    have = [" ".join(x["text"].split()) for x in data["saetze"]]
    if told != have:
        i = next((k for k, (x, y) in enumerate(zip(told, have)) if x != y), min(len(told), len(have)))
        warn(f"Die Satzzeiten passen nicht zum Text der Geschichte (ab Satz {i + 1}; Geschichte {len(told)} Sätze, "
             f"Zeiten {len(have)}) – wurde die Geschichte nach der Stimme geändert? Dann Stimme und Satzzeiten neu "
             "erzeugen. Die Untertitel folgen der Stimme.")
    return data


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


def untertitel_hoehe(story: dict) -> float:
    """Höhe der Wort-Untertitel (0–1) aus dem Story-Feld „untertitel_hoehe“; ohne Feld der Normalwert."""
    wert = story.get("untertitel_hoehe", WORD_CENTER_Y)
    if isinstance(wert, bool) or not isinstance(wert, (int, float)) or not WORD_CENTER_MIN <= wert <= WORD_CENTER_MAX:
        fail(f"„untertitel_hoehe“ in der Story muss eine Zahl von {WORD_CENTER_MIN} bis {WORD_CENTER_MAX} sein, nicht {wert!r}.")
    return float(wert)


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


# ---------------------------------------------------------------- Studio-Aufnahmen
@dataclass
class Scene:
    """Was in einer Studio-Aufnahme gefunden wurde. Zeiten in Sekunden ab Dateianfang."""
    width: int                  # Bildgröße der Aufnahme (nach Drehung)
    height: int
    fps: float
    duration: float
    start: float                # erstes Bild der Szene
    end: float                  # Szene endet vor diesem Zeitpunkt
    rect: tuple[int, int, int, int] | None = None  # Studio-Bild x, y, Breite, Höhe; None = ganzes Bild
    start_klappe: tuple[float, float] | None = None
    end_klappe: tuple[float, float] | None = None
    problems: list[str] = field(default_factory=list)  # Klappe/Ausschnitt unsicher → Video prüfen
    notes: list[str] = field(default_factory=list)

    @property
    def length(self) -> float:
        return self.end - self.start


def _rate(value) -> float:
    try:
        num, _, den = str(value or "").partition("/")
        return float(num) / float(den or 1)
    except (ValueError, ZeroDivisionError):
        return 0.0


def probe_video(path: Path) -> dict:
    """Breite, Höhe (so wie das Bild angezeigt wird), Bildrate und Länge."""
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
         "stream=width,height,avg_frame_rate,r_frame_rate,duration:stream_side_data=rotation:"
         + "stream_tags=rotate:format=duration", "-of", "json", str(path)],
        capture_output=True, text=True)
    try:
        data = json.loads(r.stdout or "{}")
    except ValueError:
        data = {}
    streams = data.get("streams") or []
    if not streams:
        err = r.stderr.strip().splitlines()
        raise ValueError(err[-1] if err else "keine Videospur")
    s = streams[0]
    width, height = int(s.get("width") or 0), int(s.get("height") or 0)
    if width <= 0 or height <= 0:
        raise ValueError("Bildgröße nicht lesbar")
    rot = 0.0
    for side in s.get("side_data_list") or []:
        if "rotation" in side:
            rot = float(side["rotation"] or 0)
    if not rot:
        rot = float((s.get("tags") or {}).get("rotate") or 0)
    if round(rot) % 180:  # Handy-Videos: ffmpeg dreht das Bild beim Dekodieren
        width, height = height, width
    try:
        dur = float(s.get("duration") or 0) or float((data.get("format") or {}).get("duration") or 0)
    except ValueError:
        dur = 0.0
    if dur <= 0:
        raise ValueError("keine Länge lesbar")
    fps = _rate(s.get("avg_frame_rate")) or _rate(s.get("r_frame_rate"))
    return {"width": width, "height": height, "fps": fps, "duration": dur}


def magenta_mask(rgb: bytes) -> bytes:
    """Ein Byte pro Pixel: 1 = magenta (R > 180, G < 90, B > 180), sonst 0."""
    r, g, b = rgb[0::3].translate(HI), rgb[1::3].translate(LO), rgb[2::3].translate(HI)
    bits = int.from_bytes(r, "little") & int.from_bytes(g, "little") & int.from_bytes(b, "little")
    return bits.to_bytes(len(r), "little")


def magenta_box(mask: bytes, w: int, h: int) -> tuple[int, int, int, int, float] | None:
    """Rechteck der Magenta-Fläche (x0, y0, x1, y1 inklusive) und wie dicht sie es füllt.

    Robust gegen Rauschen und Kompression: zählt nur Zeilen und Spalten, die zu mindestens
    der Hälfte magenta sind.
    """
    rows = [mask[y * w:(y + 1) * w].count(1) for y in range(h)]
    top = max(rows, default=0)
    if not top:
        return None
    full = [y for y, n in enumerate(rows) if n >= top / 2]
    y0, y1 = full[0], full[-1]
    block = mask[y0 * w:(y1 + 1) * w]
    rh = y1 - y0 + 1
    cols = [x for x in range(w) if block[x::w].count(1) >= rh / 2]
    if not cols:
        return None
    x0, x1 = cols[0], cols[-1]
    inside = sum(block[y * w + x0:y * w + x1 + 1].count(1) for y in range(rh))
    return x0, y0, x1, y1, inside / ((x1 - x0 + 1) * rh)


def klappe_box(rgb: bytes, w: int, h: int, sx: float = 1.0, sy: float = 1.0):
    """Rechteck der Klappe in diesem Bild oder None. sx/sy: Pixelgröße (für das Seitenverhältnis)."""
    mask = magenta_mask(rgb)
    if mask.count(1) < KLAPPE_SHARE * w * h:
        return None
    box = magenta_box(mask, w, h)
    if not box:
        return None
    x0, y0, x1, y1, density = box
    bw, bh = x1 - x0 + 1, y1 - y0 + 1
    aspect = (bw * sx) / (bh * sy)
    if density < KLAPPE_DENSITY or bw * bh < KLAPPE_SHARE * w * h or not KLAPPE_ASPECT[0] <= aspect <= KLAPPE_ASPECT[1]:
        return None
    return x0, y0, x1, y1


def _ffmpeg_frames(cmd: list[str], size: int):
    """Startet ffmpeg und liefert die Rohbilder (je size Bytes) aus der Pipe."""
    with tempfile.TemporaryFile() as err:
        proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=err)
        count = 0
        try:
            while True:
                buf = proc.stdout.read(size)
                if len(buf) < size:
                    break
                count += 1
                yield buf
        finally:
            proc.stdout.close()
            code = proc.wait()
        if code != 0 and not count:
            err.seek(0)
            lines = err.read().decode("utf-8", "replace").strip().splitlines()
            raise ValueError(lines[-1] if lines else f"ffmpeg Exit-Code {code}")


def scan_klappen(path: Path, info: dict) -> list[bool]:
    """Für jedes Analysebild (10 pro Sekunde, Bild i zeigt den Stand bei i/10 s): Klappe ja/nein."""
    aw = SCAN_WIDTH
    ah = max(2, round(aw * info["height"] / info["width"] / 2) * 2)
    sx, sy = info["width"] / aw, info["height"] / ah
    cmd = ["ffmpeg", "-v", "error", "-nostdin", "-i", str(path), "-map", "0:v:0",
           "-vf", f"fps={SCAN_RATE}:start_time=0:round=up,scale={aw}:{ah}:flags=area,format=rgb24",
           "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]
    return [klappe_box(buf, aw, ah, sx, sy) is not None for buf in _ffmpeg_frames(cmd, aw * ah * 3)]


def klappe_runs(flags: list[bool]) -> list[tuple[int, int]]:
    """Zusammenhängende Klappen-Stücke als (erstes, letztes) Analysebild."""
    runs: list[tuple[int, int]] = []
    start = None
    for i, k in enumerate(flags + [False]):
        if k and start is None:
            start = i
        elif not k and start is not None:
            if runs and start - runs[-1][1] <= 3:  # Lücke ≤ 0,2 s (Kompressionsfehler) überbrücken
                runs[-1] = (runs[-1][0], i - 1)
            else:
                runs.append((start, i - 1))
            start = None
    last = len(flags) - 1
    # Kurze Stücke mitten im Video sind keine Klappe; am Anfang/Ende kann die Aufnahme sie abschneiden
    return [(a, b) for a, b in runs if b - a + 1 >= KLAPPE_MIN_RUN or a == 0 or b == last]


def decode_frame(path: Path, t: float) -> tuple[int, int, bytes]:
    """Ein Bild in voller Größe bei t Sekunden als RGB (Breite, Höhe, Pixel)."""
    r = subprocess.run(["ffmpeg", "-v", "error", "-nostdin", "-ss", f"{max(t, 0):.3f}", "-i", str(path),
                        "-map", "0:v:0", "-frames:v", "1", "-f", "image2pipe", "-c:v", "ppm",
                        "-pix_fmt", "rgb24", "-"], capture_output=True)
    m = re.match(rb"P6\s+(\d+)\s+(\d+)\s+(\d+)\s", r.stdout)
    if not m:
        err = r.stderr.decode("utf-8", "replace").strip().splitlines()
        raise ValueError(err[-1] if err else "kein Bild dekodiert")
    w, h = int(m[1]), int(m[2])
    data = r.stdout[m.end():m.end() + w * h * 3]
    if len(data) < w * h * 3:
        raise ValueError("Bild unvollständig")
    return w, h, data


def viewport_rect(path: Path, times: list[float]) -> tuple[int, int, int, int, int, int] | None:
    """Studio-Bild in voller Auflösung aus einem Klappen-Bild: (x, y, Breite, Höhe, Bildbreite, Bildhöhe)."""
    for t in times:
        try:
            fw, fh, rgb = decode_frame(path, t)
        except ValueError:
            continue
        box = klappe_box(rgb, fw, fh)
        if not box:
            continue
        x0, y0, x1, y1 = box
        # etwas nach innen (Kanten sind durch die Kompression unscharf), gerade Werte für yuv420p
        x0, y0 = x0 + VIEWPORT_MARGIN, y0 + VIEWPORT_MARGIN
        x0, y0 = x0 + x0 % 2, y0 + y0 % 2
        rw = (x1 - VIEWPORT_MARGIN - x0 + 1) // 2 * 2
        rh = (y1 - VIEWPORT_MARGIN - y0 + 1) // 2 * 2
        if rw >= 16 and rh >= 16:
            return x0, y0, rw, rh, fw, fh
    return None


def center_strip(rect: tuple[int, int, int, int] | None, width: int, height: int) -> tuple[int, int, int, int]:
    """Mittiger 9:16-Streifen des Studio-Bilds (x, y, Breite, Höhe) – nur dort ist während der Szene Bild,
    links und rechts liegen schwarze Balken."""
    x, y, rw, rh = rect or (0, 0, width, height)
    sw = max(2, min(rw, rh * 9 // 16) // 2 * 2)
    return x + (rw - sw) // 2, y, sw, rh


def mostly_dark(path: Path, start: float, length: float, rect: tuple[int, int, int, int] | None) -> bool:
    """True, wenn rect (meist der 9:16-Streifen) in diesem Abschnitt fast nur schwarz ist (Bild „FERTIG“).

    Nur den Streifen messen: Die schwarzen Balken der Szene allein machen schon ~70 % des Studio-Bilds aus –
    sonst sähe ein etwas dunkler Szenenanfang wie das schwarze „FERTIG“-Bild aus.
    """
    crop = f"crop={rect[2]}:{rect[3]}:{rect[0]}:{rect[1]}," if rect else ""
    cmd = ["ffmpeg", "-v", "error", "-nostdin", "-ss", f"{start:.3f}", "-t", f"{length:.3f}", "-i", str(path),
           "-map", "0:v:0", "-vf", f"fps=5,{crop}scale=64:36,format=gray", "-f", "rawvideo", "-pix_fmt", "gray", "-"]
    dark = total = 0
    try:
        for buf in _ffmpeg_frames(cmd, 64 * 36):
            total += len(buf)
            dark += len(buf) - len(buf.translate(None, bytes(range(32))))
    except ValueError:
        return False
    return bool(total) and dark / total >= 0.92


def detect_scene(path: Path) -> Scene:
    """Findet Klappen, Szenen-Anfang und -Ende und das Studio-Bild in der Aufnahme."""
    info = probe_video(path)
    flags = scan_klappen(path, info)
    if not flags:
        raise ValueError("keine Bilder dekodiert")
    dur = info["duration"]
    step = 1 / SCAN_RATE
    scene = Scene(info["width"], info["height"], info["fps"], dur, 0.0, dur)
    runs = klappe_runs(flags)
    if not runs:
        scene.problems.append("Keine Klappe (Magenta-Bild) gefunden – ganze Aufnahme und ganzes Bild verwendet.")
        return scene

    first = runs[0]
    mid = (first[0] + first[1]) / 2 * step
    found = viewport_rect(path, [mid, first[0] * step + (first[1] - first[0]) * step / 3,
                                 first[0] * step + (first[1] - first[0]) * step * 2 / 3])
    if found:
        x, y, rw, rh, fw, fh = found
        scene.width, scene.height = fw, fh
        scene.rect = (x, y, rw, rh)
    else:
        scene.problems.append("Studio-Bild in der Klappe nicht erkannt – ganzes Bild verwendet.")

    def klappe(run):
        return round(run[0] * step, 3), round(min((run[1] + 1) * step, dur), 3)

    strip = center_strip(scene.rect, scene.width, scene.height)

    def fertig_after(run) -> bool:
        """Folgt auf diese Klappe das schwarze Bild „FERTIG“ (also war es eine Endklappe)?"""
        t = round((run[1] + 1) * step, 3)
        return mostly_dark(path, t, min(1.5, max(dur - t, 0.2)), strip)

    if len(runs) >= 2:
        i = 0
        if len(runs) > 2:
            # Mehrere Durchläufe in einer Aufnahme (z. B. Play abgebrochen und neu gestartet): es zählt der
            # erste vollständige – seine Endklappe ist vom schwarzen Bild „FERTIG“ gefolgt.
            i = next((j for j in range(len(runs) - 1) if fertig_after(runs[j + 1])), None)
            if i is None:
                i = 0
                scene.problems.append(f"{len(runs)} Klappen, aber kein vollständiger Durchlauf mit Endklappe und "
                                      "„FERTIG“ – unklar, welcher Teil die Szene ist. Bitte nur einen Durchlauf "
                                      "aufnehmen (Aufnahme starten, Play, nach „FERTIG“ stoppen).")
            elif i > 0:
                scene.notes.append(f"Mehrere Durchläufe in der Aufnahme – benutzt wird der erste vollständige "
                                   f"(Startklappe bei {runs[i][0] * step:.1f} s).")
            if len(runs) > i + 2:
                scene.notes.append(f"{len(runs) - i - 2} weitere Klappe(n) danach ignoriert.")
        opening, closing = runs[i], runs[i + 1]
        scene.start_klappe, scene.end_klappe = klappe(opening), klappe(closing)
        scene.start, scene.end = round((opening[1] + 1) * step, 3), round((closing[0] - 1) * step, 3)
        return scene

    # Nur eine Klappe: Startklappe (Endklappe fehlt) oder Endklappe (Startklappe fehlt)?
    before = first[0] * step
    after_start = round((first[1] + 1) * step, 3)
    is_end = before >= MIN_SCENE and (first[1] == len(flags) - 1 or fertig_after(first))
    if is_end:
        scene.end_klappe = klappe(first)
        scene.start, scene.end = 0.0, round((first[0] - 1) * step, 3)
        scene.problems.append("Keine Startklappe gefunden (Aufnahme zu spät gestartet?) – Szene ab Dateianfang, "
                              "Anfang und Timing unsicher.")
    else:
        scene.start_klappe = klappe(first)
        scene.start, scene.end = after_start, dur
        scene.notes.append("Keine Endklappe gefunden – Szene läuft bis zum Ende der Datei.")
    return scene


def describe_film(path: Path, info: dict, voice: float, total: float, rest: float) -> list[str]:
    fps = f", {info['fps']:.0f} fps" if info["fps"] else ""
    out = [f"Film: {path} ({info['width']}x{info['height']}{fps}, {info['duration']:.2f} s) → Video {total:.2f} s "
           f"(Stimme {voice:.2f} s + {total - voice:.2f} s)"]
    if (info["width"], info["height"]) != (W, H):
        out.append(f"  Bild: auf {W}x{H} skaliert und zugeschnitten (Film hat {info['width']}x{info['height']})")
    if rest > 0.05:
        out.append(f"  Letztes Bild steht {rest:.2f} s (Film kürzer als Stimme + Nachlauf).")
    elif rest < -0.05:
        out.append(f"  Ende des Films abgeschnitten: {-rest:.2f} s (Film länger als Stimme + Nachlauf).")
    if abs(rest) > BIG_GAP:
        what = "steht still" if rest > 0 else "fehlt am Ende"
        out.append(f"  PROBLEM: Film passt nicht zur Stimme – {abs(rest):.1f} s {what}. Wurde er mit den "
                   "Satzzeiten dieser Stimme gerendert (render.cjs --zeiten)?")
    return out


def scene_numbers_match(scene_file: Path, story_file: Path) -> bool:
    a = re.match(r"\d{3}(?!\d)", scene_file.name)
    b = re.match(r"\d{3}(?!\d)", story_file.name)
    return not (a and b) or a.group() == b.group()


def plan_stretch(length: float, target: float) -> tuple[float, float, float]:
    """(Faktor, gewünschter Faktor, Rest): Rest > 0 = so lange letztes Bild stehen lassen, < 0 = abschneiden."""
    wanted = target / length
    factor = min(max(wanted, STRETCH[0]), STRETCH[1])
    return factor, wanted, target - length * factor


def describe_scene(path: Path, scene: Scene, voice: float, total: float, factor: float,
                   wanted: float, rest: float) -> list[str]:
    fps = f", {scene.fps:.0f} fps" if scene.fps else ""
    out = [f"Szenen-Aufnahme: {path} ({scene.width}x{scene.height}{fps}, {scene.duration:.1f} s)"]
    if scene.start_klappe:
        out.append(f"  Startklappe: {scene.start_klappe[0]:.1f}–{scene.start_klappe[1]:.1f} s")
    else:
        out.append("  Startklappe: NICHT GEFUNDEN")
    if scene.end_klappe:
        out.append(f"  Endklappe:   {scene.end_klappe[0]:.1f}–{scene.end_klappe[1]:.1f} s")
    else:
        out.append("  Endklappe:   keine (Szene bis Dateiende)")
    if scene.rect:
        x, y, rw, rh = scene.rect
        out.append(f"  Bildausschnitt: {rw}x{rh} bei x={x}, y={y} (Studio-Bild; davon die 9:16-Mitte)")
    else:
        out.append(f"  Bildausschnitt: ganzes Bild {scene.width}x{scene.height}")
    out.append(f"  Szene: {scene.start:.1f}–{scene.end:.1f} s ({scene.length:.1f} s) → Video {total:.1f} s "
               f"(Stimme {voice:.1f} s + {total - voice:.1f} s)")
    line = f"  Streckfaktor: {factor:.2f} (1 = Originaltempo, größer = langsamer)"
    if abs(factor - wanted) > 1e-6:
        line += f" – begrenzt, nötig wäre {wanted:.2f}"
    out.append(line)
    if rest > 0.05:
        out.append(f"  Letztes Bild steht {rest:.1f} s (Szene zu kurz für die Stimme).")
    elif rest < -0.05:
        out.append(f"  Ende der Szene abgeschnitten: {-rest:.1f} s (Szene zu lang für die Stimme).")
    for note in scene.notes:
        out.append(f"  Hinweis: {note}")
    for problem in scene.problems:
        out.append(f"  PROBLEM: {problem}")
    if abs(rest) > BIG_GAP:
        what = "steht still" if rest > 0 else "fehlt am Ende"
        out.append(f"  PROBLEM: Szene passt nicht zur Stimme – {abs(rest):.1f} s {what}.")
    return out


def ton_vorgabe(config: Path) -> dict:
    """Vorgabe für den eigenen Ton aus config.json („ton“), sonst TON_STANDARD (X1: Geräusche an, Musik aus).
    Unbekannte Schlüssel oder Werte: WARNUNG und der Standard für diesen Teil."""
    try:
        ton = json.loads(config.read_text(encoding="utf-8")).get("ton", {})
    except (OSError, ValueError, AttributeError):
        ton = {}
    out = dict(TON_STANDARD)
    if not isinstance(ton, dict):
        warn(f"{config.name}: „ton“ muss ein Objekt sein, z. B. {{\"geraeusche\": \"an\", \"musik\": \"aus\"}} – "
             f"nehme {json.dumps(TON_STANDARD)}.")
        return out
    erlaubt = {"geraeusche": ("an", "aus"), "musik": ("aus", "an", *STIMMUNGEN)}
    for k, v in ton.items():
        if k not in erlaubt:
            if k not in ("hinweis", "notiz"):
                warn(f"{config.name}: „ton“ hat den unbekannten Schlüssel „{k}“ (erlaubt: geraeusche, musik) – "
                     "wird nicht beachtet.")
        elif v in erlaubt[k]:
            out[k] = v
        else:
            warn(f"{config.name}: „ton“: „{k}“: {v!r} ist unbekannt – erlaubt: {', '.join(erlaubt[k])} – "
                 f"nehme „{out[k]}“.")
    return out


def musik_stimmung(wahl: str, story: dict, plan: dict | None) -> tuple[str | None, str]:
    """Stimmung der eigenen Musik (None = aus) und woher sie kommt."""
    if wahl == "aus":
        return None, "aus"
    if wahl in STIMMUNGEN:
        return wahl, "--musik"
    eigen = story.get("musik")
    if eigen is not None:
        if eigen == "aus":
            return None, "Geschichte („musik“: „aus“)"
        if eigen not in STIMMUNGEN:
            fail(f"Die Geschichte hat „musik“: {eigen!r} – erlaubt sind {', '.join(STIMMUNGEN)} oder „aus“.")
        return eigen, "Geschichte"
    vorschlag = (plan or {}).get("musik_vorschlag")
    if vorschlag == "aus":
        return None, "Drehbuch („musik“: „aus“)"
    if vorschlag in STIMMUNGEN:
        return vorschlag, "Drehbuch"
    return "froehlich", "Standard"


def lies_stimme(path: Path, channels: int, total: float):
    """Die Stimme so, wie sie im Video liegt (48 kHz, Stereo, ab 0 s, genau total lang) als numpy-Array."""
    import numpy as np
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-af", f"aresample=48000,{to_stereo(channels)}",
                        "-f", "f32le", "-acodec", "pcm_f32le", "-"], capture_output=True)
    if r.returncode != 0:
        fehler = r.stderr.decode(errors="replace").strip()
        fail(f"Die Stimme {path} ließ sich für den eigenen Ton nicht lesen ({fehler}).")
    x = np.frombuffer(r.stdout, dtype="<f4").reshape(-1, 2).astype(float)
    n = round(total * 48000)
    return np.vstack([x[:n], np.zeros((max(0, n - len(x)), 2))])


def ton_plan_erstellen(drehbuch: Path, zeiten: Path, fps: float, ziel: Path, nachlauf: float = TAIL) -> None:
    """Ton-Plan mit node studio/anim/toene.cjs (gleiche Satzzeiten und gleicher Nachlauf wie beim Rendern)."""
    ohne = "– oder dieses Video ohne eigene Geräusche schneiden: den Befehl ohne --ton wiederholen."
    if not shutil.which("node"):
        fail("Für --ton fehlt node (das Programm, das auch die Animation rendert). Einrichten: node 18 oder neuer, "
             f"dann cd studio/anim && npm ci (studio/anim/DREHBUCH.md, Abschnitt 14) {ohne}")
    if not TOENE.is_file():
        fail(f"{TOENE} fehlt – ohne Ton-Plan keine eigenen Geräusche.")
    if not (TOENE.parent / "node_modules" / "three").is_dir():
        fail("Für --ton fehlen die Pakete der Animation (studio/anim/node_modules): cd studio/anim && npm ci "
             f"(studio/anim/DREHBUCH.md, Abschnitt 14) {ohne}")
    cmd = ["node", str(TOENE), "--drehbuch", str(drehbuch), "--zeiten", str(zeiten), "--nachlauf", f"{nachlauf:g}",
           "--fps", str(max(1, min(60, round(fps)))), "--out", str(ziel)]
    r = subprocess.run(cmd, capture_output=True, text=True)
    for line in r.stdout.splitlines():
        if line.startswith("Hinweis:"):
            print(line, file=sys.stderr)
    if r.returncode != 0 or not ziel.is_file():
        meldung = (r.stderr.strip() or r.stdout.strip() or f"Exit-Code {r.returncode}").splitlines()
        fail("Der Ton-Plan (node studio/anim/toene.cjs) ist fehlgeschlagen:\n  " + "\n  ".join(meldung[-6:]))


def ton_mischer():
    """studio/ton/mischen.py laden – braucht numpy; sonst eine klare Meldung."""
    try:
        import numpy  # noqa: F401
    except ImportError:
        fail("Für den eigenen Ton (--ton, --ton-plan, --geraeusche, --musik) fehlt numpy: "
             "python3 -m pip install numpy. Ohne eigenen Ton (nur die Stimme): den Befehl ohne diese Angaben "
             "wiederholen (oder mit --geraeusche aus --musik aus).")
    sys.path.insert(0, str(TON_DIR))
    try:
        import mischen
    except ImportError as e:
        fail(f"studio/ton/mischen.py ist nicht ladbar ({e}).")
    return mischen


def datei_sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for block in iter(lambda: f.read(1 << 20), b""):
            h.update(block)
    return h.hexdigest()


def schreibe_ton_info(out: Path, info: dict) -> Path:
    """VIDEO.ton.json neben das Video: welcher eigene Ton drin ist (für uebergabe.py), mit Prüfsumme des Videos."""
    ziel = out.with_name(out.name + ".ton.json")
    info = {"version": 1, "video": out.name, **info, "groesse": out.stat().st_size, "sha256": datei_sha256(out)}
    zeilen = []
    for k, v in info.items():   # Listen: ein Eintrag pro Zeile – gut lesbar, kurz
        if isinstance(v, list):
            innen = ",\n".join("  " + json.dumps(x, ensure_ascii=False) for x in v)
            zeilen.append(f"{json.dumps(k)}: [\n{innen}\n ]" if v else f"{json.dumps(k)}: []")
        else:
            zeilen.append(f"{json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}")
    tmp = ziel.with_name(ziel.name + ".teil")
    tmp.write_text("{\n " + ",\n ".join(zeilen) + "\n}\n", encoding="utf-8")
    tmp.replace(ziel)
    return ziel


def eigener_ton_mischen(a, story: dict, tmp: str, voice_ch: int, total: float, fps: float, geraeusche_an: bool,
                        musik_wahl: str, voice_chain: str, film_dauer: float) -> tuple[dict, list[Path], str]:
    """Ton-Plan holen, Geräusch- und Bett-Spur bauen (numpy) und den ffmpeg-Filter für die Mischung liefern.
    Zurück: Angaben für VIDEO.ton.json, die zusätzlichen Eingänge (WAV) und der Audio-Filter (endet mit [a]).
    film_dauer: Länge des gerenderten Films (dazu muss der Ton-Plan passen – das Video kann kürzer sein)."""
    plan, plan_name = None, None
    quelle = a.ton or a.ton_plan
    info = {"variante": "X0", "geraeusche": 0, "teppiche": 0, "musik": None, "eigene_musik": False,
            "drehbuch" if a.ton is not None else "ton_plan": str(quelle) if quelle else None}
    if not geraeusche_an and (musik_wahl == "aus" or (musik_wahl == "an" and story.get("musik") == "aus")):
        info["beschreibung"] = "nur die Stimme"   # X0: weder numpy noch node nötig (Rückfall, wenn sie fehlen)
        return info, [], f"{voice_chain}[a]"
    mischen = ton_mischer()
    if a.ton is not None:
        ziel = Path(tmp, "ton-plan.json")
        ton_plan_erstellen(a.ton.resolve(), a.zeiten.resolve(), fps, ziel, a.nachlauf)
        plan_name = str(a.ton)
        if a.ton.stat().st_mtime > a.film.stat().st_mtime + 1:
            warn(f"Das Drehbuch {a.ton.name} ist neuer als der Film {a.film.name} – wurde es nach dem Rendern noch "
                 "geändert? Dann passen die Geräusche nicht mehr genau zu den Bildern: erst neu rendern.")
    elif a.ton_plan is not None:
        ziel, plan_name = a.ton_plan, str(a.ton_plan)
    if plan_name is not None:
        try:
            plan = mischen.lade_plan(ziel)
        except mischen.PlanFehler as e:
            fail(str(e))
        if abs(float(plan["dauer"]) - film_dauer) > 0.25:
            warn(f"Der Ton-Plan ist {plan['dauer']:.2f} s lang, der Film {film_dauer:.2f} s – passt der Plan zu diesem "
                 "Film (dasselbe Drehbuch und dieselben Satzzeiten wie beim Rendern)?")
    stimmung, musik_quelle = musik_stimmung(musik_wahl, story, plan)
    if not geraeusche_an and stimmung is None:
        info["beschreibung"] = "nur die Stimme"
        return info, [], f"{voice_chain}[a]"
    stimme = lies_stimme(a.voice, voice_ch, total)
    stimme_lufs = mischen.geraeusche.lautheit(stimme, integriert=True)
    try:
        leer = {"version": 1, "dauer": total, "cues": [], "teppiche": []}
        sp = mischen.baue_spuren(plan or leer, total, stimme_lufs, stimme=stimme, geraeusche_an=geraeusche_an,
                                 musik=stimmung, seed=a.story.stem)
    except (mischen.PlanFehler, ValueError) as e:
        fail(f"Der eigene Ton ließ sich nicht bauen: {e}")
    eingaenge, faktoren, namen = [], [1.0, 1.0], [None, None]
    for k, (name, spur) in enumerate((("geraeusche", sp.geraeusche), ("bett", sp.bett))):
        if spur.any():
            datei = Path(tmp, f"{name}.wav")
            faktoren[k] = mischen.schreibe_wav24(datei, spur)
            namen[k] = f"{2 + len(eingaenge)}:a"
            eingaenge.append(datei)
    info.update(geraeusche=len(sp.liste), teppiche=len(sp.teppiche), musik=stimmung,
                eigene_musik=stimmung is not None, stimme_lufs=round(stimme_lufs, 1))
    if stimmung:
        info["musik_quelle"] = musik_quelle
    info["variante"] = "X2" if stimmung else "X1" if eingaenge else "X0"
    teile = [f"{len(sp.liste)} eigene Geräusche" if geraeusche_an else "ohne Geräusche"]
    if sp.teppiche:
        teile.append(f"{len(sp.teppiche)} Teppich(e)")
    teile.append(f"eigene Musik „{stimmung}“" if stimmung else "keine Musik")
    info["beschreibung"] = ", ".join(teile)
    info["liste"] = [{k: c[k] for k in ("t", "geraeusch", "variante", "pegel_db", "wortschutz_db", "hoerbar_lu",
                                        "quelle")} for c in sp.liste]
    for c in sp.liste:   # Wort-Schutz hat das Geräusch fast ganz unter die Stimme gedrückt
        if c["hoerbar_lu"] < mischen.KAUM_HOERBAR_LU:
            print(f"Hinweis: Geräusch „{c['geraeusch']}“ bei {c['t']:.2f} s ({c['quelle']}) ist unter der Stimme kaum "
                  f"hörbar ({c['hoerbar_lu']:+.0f} LU). Wenn es wichtig ist: in der Korrektur-Datei "
                  "(DREHBUCH.toene.json) in eine Sprechpause legen.", file=sys.stderr)
    if sp.teppiche:
        info["teppich_liste"] = sp.teppiche
    if not eingaenge:
        return info, [], f"{voice_chain}[a]"
    return info, eingaenge, mischen.filter_ton(voice_chain, namen[0], namen[1], tuple(faktoren))


def main() -> None:
    ap = Parser(description="Rendert ein YouTube-Short (1080x1920) aus Story, Stimme und einem Animationsfilm, "
                            "Gameplay oder einer Studio-Aufnahme.",
                epilog="Exit-Codes: 0 = fertig, 1 = Fehler, 2 = Studio-Aufnahme unbrauchbar "
                       "(Szene kürzer als 3 s).")
    ap.add_argument("--story", required=True, type=Path, help="Story-JSON (studio/stories/NNN-*.json)")
    ap.add_argument("--voice", required=True, type=Path, help="Stimme als Audiodatei (von tts.py)")
    src = ap.add_mutually_exclusive_group(required=True)
    src.add_argument("--film", type=Path, metavar="DATEI",
                     help="fertiger Animationsfilm, z. B. work/008-film.mp4 (von studio/anim/render.cjs)")
    src.add_argument("--gameplay", type=Path, help="Gameplay-Datei oder -Ordner, z. B. gameplay/")
    src.add_argument("--scene", type=Path, metavar="DATEI",
                     help="Studio-Aufnahme mit Klappen, z. B. aufnahmen/006.mp4 (statt --gameplay)")
    ap.add_argument("--zeiten", type=Path, metavar="DATEI",
                    help="Satzzeiten der Stimme (tts.py --zeiten), nötig für --captions wort")
    ap.add_argument("--out", required=True, type=Path, help="Ziel-Datei (.mp4)")
    ap.add_argument("--music", type=Path, help="optionale Hintergrundmusik (leise, läuft in Schleife)")
    ap.add_argument("--seed", type=int, help="Zufallszahl für die Gameplay-Auswahl (gleich = gleiches Video)")
    ap.add_argument("--captions", choices=("wort", "mitte", "unten"),
                    help="Untertitel: wort = ein Wort auf einmal (Standard bei --film, braucht --zeiten), "
                         "mitte/unten = 2–3 Wörter (Standard: mitte bei Gameplay, unten bei --scene)")
    ap.add_argument("--config", type=Path, default=CONFIG,
                    help="config.json mit max_seconds und „ton“ (Standard: studio/config.json)")
    ap.add_argument("--nachlauf", type=float, default=TAIL, metavar="SEK",
                    help=f"so lange läuft das Bild nach der Stimme weiter (Standard {TAIL:g} s, 0–{TAIL_MAX:g}); "
                         "wie beim Rendern (render.cjs --nachlauf), z. B. 2 für Schlussbild + Abblende")
    ap.add_argument("--teilkarte", metavar="TEXT",
                    help=f"Schlusskarte für Zweiteiler, z. B. \"PART 2 COMING SOON…\": die letzten {KARTE_DAUER:g} s "
                         "schwarz mit großer weißer Schrift (nur mit Ein-Wort-Untertiteln; --nachlauf so groß, dass "
                         "die Karte erst nach dem letzten Wort beginnt). Ohne: wie bisher.")
    ton = ap.add_argument_group("eigener Ton (nur mit --film; ohne diese Angaben: nur die Stimme wie bisher)")
    ton_quelle = ton.add_mutually_exclusive_group()
    ton_quelle.add_argument("--ton", type=Path, metavar="DREHBUCH",
                            help="eigene Geräusche passend zu diesem Drehbuch (dasselbe wie beim Rendern; Ton-Plan von "
                                 "node studio/anim/toene.cjs, mit Korrektur-Datei DREHBUCH.toene.json)")
    ton_quelle.add_argument("--ton-plan", type=Path, metavar="DATEI",
                            help="statt --ton: fertiger Ton-Plan von node studio/anim/toene.cjs --out DATEI")
    ton.add_argument("--geraeusche", choices=("an", "aus"),
                     help="eigene Geräusche an/aus (Standard: config.json „ton“, sonst an)")
    ton.add_argument("--musik", metavar="STIMMUNG",
                     help="eigene Musik: aus, an (Stimmung aus Geschichte/Drehbuch) oder " + ", ".join(STIMMUNGEN)
                          + " (Standard: config.json „ton“, sonst aus)")
    a = ap.parse_args()
    if not (math.isfinite(a.nachlauf) and 0 <= a.nachlauf <= TAIL_MAX):
        fail(f"--nachlauf {a.nachlauf:g}: erlaubt sind 0 bis {TAIL_MAX:g} Sekunden (Standard {TAIL:g}).")

    for tool in ("ffmpeg", "ffprobe"):
        if not shutil.which(tool):
            fail(f"{tool} ist nicht installiert (z. B. apt-get install -y ffmpeg).")
    story = load_story(a.story)
    if not a.voice.is_file():
        fail(f"Stimme {a.voice} nicht gefunden. Erzeuge sie mit:\n"
             f"  python3 studio/tts.py --story {a.story} --out {a.voice}")
    if a.music and not a.music.is_file():
        fail(f"Musik {a.music} nicht gefunden.")
    eigener_ton = any(x is not None for x in (a.ton, a.ton_plan, a.geraeusche, a.musik))
    if eigener_ton:
        if not a.film:
            fail("Eigener Ton (--ton, --ton-plan, --geraeusche, --musik) geht nur mit --film (Animationsfilm).")
        if a.music:
            fail("--music (fremde Musikdatei) geht nicht zusammen mit dem eigenen Ton (--ton, --musik …).")
        if a.musik is not None and a.musik not in ("an", "aus", *STIMMUNGEN):
            fail(f"--musik {a.musik}: erlaubt sind aus, an oder eine Stimmung ({', '.join(STIMMUNGEN)}).")
        vorgabe = ton_vorgabe(a.config)
        plan_quelle = a.ton or a.ton_plan
        geraeusche_an = (a.geraeusche or (vorgabe["geraeusche"] if plan_quelle else "aus")) == "an"
        musik_wahl = a.musik or vorgabe["musik"]
        if geraeusche_an and not plan_quelle:
            fail("Für eigene Geräusche fehlt das Drehbuch: --ton DREHBUCH (oder --ton-plan DATEI von toene.cjs).")
        if a.ton is not None:
            if not a.ton.is_file():
                fail(f"Drehbuch {a.ton} nicht gefunden (--ton braucht dasselbe Drehbuch wie beim Rendern).")
            if a.zeiten is None:
                fail("--ton braucht die Satzzeiten der Stimme (--zeiten DATEI) – dieselben wie beim Rendern.")
        if a.ton_plan is not None and not a.ton_plan.is_file():
            fail(f"Ton-Plan {a.ton_plan} nicht gefunden (erstellen mit node studio/anim/toene.cjs … --out DATEI).")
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
    if a.film:
        if not a.film.is_file():
            fail(f"Film {a.film} nicht gefunden (nur eine Datei, kein Ordner). Rendern mit:\n"
                 "  node studio/anim/render.cjs --drehbuch DREHBUCH.json --zeiten ZEITEN.json --out FILM.mp4")
        if not scene_numbers_match(a.film, a.story):
            fail(f"Der Film {a.film.name} gehört zu einer anderen Geschichte als {a.story.name} "
                 "(die Nummern vorne im Namen unterscheiden sich).")
        if a.seed is not None:
            print("Hinweis: --seed gilt nur für Gameplay und wird bei --film ignoriert.", file=sys.stderr)
    elif a.scene:
        if not a.scene.is_file():
            fail(f"Studio-Aufnahme {a.scene} nicht gefunden (Ordner sind hier nicht erlaubt, nur eine Datei).\n"
                 "Lade die Aufnahmen mit: python3 studio/fetch_gameplay.py --tag szenen --dest aufnahmen")
        if not scene_numbers_match(a.scene, a.story):
            fail(f"Die Aufnahme {a.scene.name} gehört zu einer anderen Geschichte als {a.story.name} "
                 "(die Nummern vorne im Namen unterscheiden sich).")
        if a.seed is not None:
            print("Hinweis: --seed gilt nur für Gameplay und wird bei --scene ignoriert.", file=sys.stderr)
    else:
        files = find_gameplay(a.gameplay)
    captions = a.captions or ("wort" if a.film else "unten" if a.scene else "mitte")
    if captions == "wort" and a.zeiten is None:
        fail("Für Ein-Wort-Untertitel (--captions wort, Standard bei --film) fehlen die Satzzeiten der Stimme: "
             "--zeiten DATEI (von python3 studio/tts.py … --zeiten DATEI) – oder --captions mitte/unten.")
    if a.zeiten is not None and not scene_numbers_match(a.zeiten, a.story):
        fail(f"Die Satzzeiten {a.zeiten.name} gehören zu einer anderen Geschichte als {a.story.name} "
             "(die Nummern vorne im Namen unterscheiden sich).")
    if captions == "wort" and not WORD_FONT_FILE.is_file():
        fail(f"Die Schrift für die Untertitel fehlt: {WORD_FONT_FILE} (gehört zum Repository).")
    timings = load_timings(a.zeiten, voice, story) if a.zeiten is not None else None
    karte = None if a.teilkarte is None else " ".join(a.teilkarte.split())
    if karte is not None:
        if not karte:
            fail('--teilkarte braucht einen Text, z. B. --teilkarte "PART 2 COMING SOON…".')
        if len(karte) > KARTE_MAX_ZEICHEN:
            fail(f"--teilkarte: höchstens {KARTE_MAX_ZEICHEN} Zeichen (sind {len(karte)}) – die Schrift soll groß bleiben.")
        if captions != "wort":
            fail("--teilkarte geht nur mit Ein-Wort-Untertiteln (Standard bei --film, braucht --zeiten) – die Schrift "
                 "dafür liegt in studio/fonts/.")

    limit = max_seconds(a.config)
    too_long = voice > limit
    tail = a.nachlauf if too_long else min(a.nachlauf, limit - voice)  # Nachlauf passt sich an, Stimme nie
    total = voice + tail
    if too_long:
        warn(f"Die Stimme ist {voice:.1f} s lang, mehr als max_seconds = {limit:g} s "
             f"(config.json). Das Video wird trotzdem vollständig ({total:.1f} s) gerendert – "
             "nichts wird abgeschnitten. Für ein kürzeres Short: Text der Geschichte kürzen "
             "oder schneller sprechen lassen (tts.py --rate 1.2).")

    karte_start = None
    if karte is not None:
        karte_start = total - KARTE_DAUER
        sprache_ende = max((x["ende"] for x in timings["saetze"]), default=voice)
        if karte_start < sprache_ende - 0.01:
            noetig = math.ceil((sprache_ende + KARTE_DAUER - voice) * 10 - 1e-6) / 10
            grund = (f" Das geht hier nicht: max_seconds ({limit:g} s, config.json) erlaubt nur {max(0.0, limit - voice):.1f} s "
                     "Nachlauf – den Text kürzen." if noetig > limit - voice + 1e-9 else "")
            fail(f"Die Schlusskarte (--teilkarte, die letzten {KARTE_DAUER:g} s) würde die Erzählung verdecken: gesprochen "
                 f"wird bis {sprache_ende:.2f} s, die Karte begänne bei {karte_start:.2f} s. Mehr Nachlauf: --nachlauf "
                 f"{noetig:.1f} (beim Rendern ebenso: render.cjs --nachlauf {noetig:.1f}).{grund}")

    out = a.out.resolve()
    out.parent.mkdir(parents=True, exist_ok=True)
    cover = f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1"
    # Ein-Wort-Untertitel: Schrift aus dem Repository (studio/fonts/), sonst die System-Schriften
    ass_filter = f"ass=caps.ass:fontsdir={'fonts' if captions == 'wort' else '/usr/share/fonts'}"
    duration_arg = f"{total:.2f}"
    if a.film:
        try:
            info = probe_video(a.film)
        except ValueError as e:
            fail(f"Film {a.film} ist kein lesbares Video ({e}).")
        rest = total - info["duration"]
        print("\n".join(describe_film(a.film, info, voice, total, rest)))
        if abs(rest) > BIG_GAP:
            what = (f"das letzte Bild steht {rest:.1f} s" if rest > 0
                    else f"die letzten {-rest:.1f} s des Films fallen weg")
            warn(f"Film ({info['duration']:.1f} s) und Stimme ({total:.1f} s mit Nachlauf) passen nicht zusammen – "
                 f"{what}.")
        chain = [cover] if (info["width"], info["height"]) != (W, H) else []
        if not FILM_FPS[0] <= info["fps"] <= FILM_FPS[1]:
            chain.append("fps=30")
        if rest > 0:
            chain.append(f"tpad=stop_mode=clone:stop_duration={rest + 0.2:.3f}")
        chain.append(ass_filter)
        cmd = ["ffmpeg", "-y", "-v", "error", "-i", str(a.film.resolve()), "-i", str(a.voice.resolve())]
        vf = f"[0:v]{','.join(chain)}[v]"
        duration_arg = f"{total:.3f}"
        source_note = f"Film: {a.film.name}"
        if rest > 0.05:
            source_note += f", letztes Bild {rest:.1f} s länger"
        elif rest < -0.05:
            source_note += f", Ende {-rest:.1f} s gekürzt"
    elif a.scene:
        try:
            scene = detect_scene(a.scene)
        except ValueError as e:
            fail(f"Studio-Aufnahme {a.scene} ist kein lesbares Video ({e}).")
        if scene.length < MIN_SCENE:
            fail(f"Die Studio-Aufnahme {a.scene} ist unbrauchbar: Zwischen den Klappen liegen nur "
                 f"{max(scene.length, 0):.1f} s Szene (mindestens {MIN_SCENE:g} s nötig). Bitte die Szene "
                 "neu aufnehmen: Aufnahme starten, dann Play drücken, erst nach „FERTIG“ stoppen.",
                 EXIT_UNUSABLE)
        factor, wanted, rest = plan_stretch(scene.length, total)
        summary = describe_scene(a.scene, scene, voice, total, factor, wanted, rest)
        print("\n".join(summary))
        for problem in scene.problems:
            warn(problem)
        if abs(factor - wanted) > 1e-6:
            what = (f"das letzte Bild bleibt {rest:.1f} s stehen" if rest > 0
                    else f"die letzten {-rest:.1f} s der Szene werden abgeschnitten")
            warn(f"Szene ({scene.length:.1f} s) und Stimme ({total:.1f} s mit Nachlauf) passen nicht "
                 f"zusammen: Tempo-Faktor {wanted:.2f} nötig, begrenzt auf {factor:.2f} – {what}.")
        cmd = ["ffmpeg", "-y", "-v", "error"]
        if scene.start > 0:
            cmd += ["-ss", f"{scene.start:.3f}"]
        cmd += ["-i", str(a.scene.resolve()), "-i", str(a.voice.resolve())]
        chain = []
        if scene.end < scene.duration:
            chain.append(f"trim=end={scene.length:.3f}")  # genau bis vor die Endklappe
        chain.append("setpts=PTS-STARTPTS")
        if scene.rect:
            x, y, rw, rh = scene.rect
            chain.append(f"crop={rw}:{rh}:{x}:{y}")
        chain += [cover, f"setpts={factor:.5f}*PTS", "fps=30"]
        if rest > 0:
            chain.append(f"tpad=stop_mode=clone:stop_duration={rest + 0.2:.3f}")
        vf = f"[0:v]{','.join(chain)},{ass_filter}[v]"
        source_note = f"Szene: {a.scene.name}, Streckfaktor {factor:.2f}"
    else:
        rng = random.Random(a.seed)
        gp, start = pick_gameplay(files, total, rng)
        cmd = ["ffmpeg", "-y", "-v", "error", "-stream_loop", "-1", "-ss", f"{start:.2f}",
               "-i", str(gp.resolve()), "-i", str(a.voice.resolve())]
        vf = f"[0:v]{cover},fps=30,{ass_filter}[v]"
        source_note = f"Gameplay: {gp.name} ab {start:.0f}s"

    hook_margin = HOOK_MARGIN["scene" if a.scene else "gameplay"]
    with tempfile.TemporaryDirectory() as tmp:
        # ffmpeg läuft im Temp-Ordner: der Untertitel-Pfad im Filter braucht so kein Escaping
        if captions == "wort":
            fonts = Path(tmp, "fonts")
            fonts.mkdir()
            shutil.copy2(WORD_FONT_FILE, fonts / WORD_FONT_FILE.name)
            try:
                font = read_font(WORD_FONT_FILE)
            except (OSError, KeyError, IndexError, struct.error, ZeroDivisionError) as e:
                fail(f"Die Schrift {WORD_FONT_FILE} ist nicht lesbar ({type(e).__name__}).")
            ass = build_word_ass(timings, font, hook=None if a.film else story.get("hook"), voice=voice,
                                 hook_margin=hook_margin, hoehe=untertitel_hoehe(story))
            source_note += f", Untertitel: ein Wort ({len(caption_words(timings))} Wörter)"
            if karte is not None:
                ass += karte_ass(karte, karte_start, total + 0.5, font)
                source_note += f", Schlusskarte „{karte}“ ab {karte_start:.1f} s"
        else:
            ass = build_ass(story, voice, captions, hook_margin, hook=not a.film)
        Path(tmp, "caps.ass").write_text(ass, encoding="utf-8")
        if sys.stderr.isatty():
            cmd.insert(1, "-stats")
        voice_chain = f"[1:a]aresample=48000,{to_stereo(voice_ch)},apad=whole_dur={total:.3f}"
        ton_info = None
        ton_eingaenge = []
        if eigener_ton:
            ton_info, ton_eingaenge, af = eigener_ton_mischen(a, story, tmp, voice_ch, total, info["fps"],
                                                             geraeusche_an, musik_wahl, voice_chain, info["duration"])
            for spur in ton_eingaenge:
                cmd += ["-i", str(spur)]
            source_note += f", Ton: {ton_info['variante']} ({ton_info['beschreibung']})"
        elif a.music:
            cmd += ["-stream_loop", "-1", "-i", str(a.music.resolve())]
            af = (f"{voice_chain}[vo];[2:a]aresample=48000,{to_stereo(music_ch)},volume=0.12[m];"
                  "[vo][m]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[a]")
        else:
            af = f"{voice_chain}[a]"
        # Mit Geräusch-/Musikspuren 192 kbit/s: Der AAC-Coder von ffmpeg schoss bei 160k über die Endstufe (Begrenzer
        # −1,5 dB) hinaus – 012 englisch: vor AAC −1,5 dBTP, nach AAC +1,5 dBTP (Schockwelle plus Stimme); mit 192k
        # −1,4 dBTP. Nur Stimme (auch X0) bleibt genau der frühere Befehl (test_ton_mischen prüft das).
        audio_br = "192k" if ton_eingaenge else "160k"
        cmd += ["-filter_complex", f"{vf};{af}", "-map", "[v]", "-map", "[a]", "-t", duration_arg,
                "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
                "-c:a", "aac", "-b:a", audio_br, "-movflags", "+faststart", "-f", "mp4", str(out)]
        r = subprocess.run(cmd, cwd=tmp)
        if r.returncode != 0:
            if out.is_file():
                out.unlink()  # keine halbe oder ältere Datei unter diesem Namen liegen lassen
            fail(f"ffmpeg ist fehlgeschlagen (Exit-Code {r.returncode}), siehe Meldung oben. "
                 f"{a.out} wurde nicht erstellt.")
        if ton_info is not None:
            ton_info.pop("beschreibung", None)
            ton_datei = schreibe_ton_info(out, ton_info)
    note = f"  ACHTUNG: länger als {limit:g} s" if too_long else ""
    print(f"Fertig: {a.out} ({total:.1f} s) – {source_note}{note}")
    if ton_info is not None:
        print(f"Ton-Angaben: {ton_datei}")


if __name__ == "__main__":
    main()
