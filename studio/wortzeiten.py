#!/usr/bin/env python3
"""Echte Wortzeiten für Untertitel und Wort-Anker (englische Stimme).

  python3 studio/wortzeiten.py --stimme …/filme/NNN/en/stimme.mp3 --zeiten …/filme/NNN/en/zeiten.json

Misst mit der Spracherkennung (faster-whisper small.en – dieselbe wie die Prüfung in tts.py), wann jedes Wort der
Erzählung beginnt, und schreibt es als „woerter“ in jeden Satz der Zeiten-Datei:
  {"nr": 1, "text": "In this town, …", "start": 0.03, "ende": 4.051,
   "woerter": [{"wort": "In", "start": 0.03}, {"wort": "this", "start": 0.14}, …]}   (ein Eintrag je Wort)
Sätze, Satzzeiten und „dauer“ bleiben unverändert; nur „woerter“ (und „woerter_quelle“) kommt dazu.

Warum: Ohne „woerter“ schätzen make_video.py (Ein-Wort-Untertitel) und die Engine (Anker „S03~wort“, auch für
die Geräusche) den Wortanfang anteilig nach der Position im Satztext. Bei Piper (gleichmäßiges Tempo) passt das.
Die englische Chatterbox-Stimme erzählt mit Gefühl – langsamer Anfang, Pause nach dem Komma, gedehntes
Schlusswort –, dort lagen die geschätzten Untertitel bis 0,6 s hinter dem gesprochenen Wort (013 englisch: im
Mittel 0,21 s, 16 von 73 Wörtern mehr als 0,35 s). Mit „woerter“ nehmen beide die gemessenen Zeiten.

So wird gemessen (je Satz): Ausschnitt [start − 0,15 s, ende + 0,15 s] mit Wortzeiten erkennen (der Satztext ist
die Vorgabe); erkannte Wörter dem Text zuordnen (gleiche Schreibweise ohne Satzzeichen, Groß/Klein egal); das erste
Wort beginnt am Satzanfang (den kennt tts.py genau); an Sprechpausen (mindestens 80 ms leiser als −48 dBFS)
beginnt das nächste Wort genau am Ende der Pause – die Erkennung setzt es oft an den Anfang der Pause oder bis
0,15 s zu spät (gemessen an 013 englisch: „I“ 0,19 s zu früh, „everything“ 0,12 s zu spät); nicht erkannte Wörter
(z. B. „–“) werden anteilig zwischen ihre Nachbarn gesetzt; alles bleibt im Satz und in der Reihenfolge. Sonst
liegen die erkannten Wortanfänge meist innerhalb von ±0,1 s (Stichproben gegen die Lautstärke-Hülle). Werden insgesamt weniger als 60 % der Wörter erkannt (falsche Stimme, falsche Zeiten, keine englische
Aufnahme), schreibt das Skript nichts.

Nach jeder neuen Stimme wieder ausführen – tts.py schreibt die Zeiten-Datei neu (dann ohne „woerter“).
Läuft mit dem Python der englischen Stimme (~/.cache/rryum/chatterbox-venv, dort steckt faster-whisper); das
Skript startet sich selbst darin. Vorher einmal: python3 studio/tts.py --vorbereiten --sprache en
Exit 0 = geschrieben, 1 = Fehler (Meldung auf Deutsch).
"""
from __future__ import annotations

import argparse
import difflib
import json
import os
import re
import subprocess
import sys
from pathlib import Path

PAD = 0.15          # s Ton vor und nach dem Satz für die Erkennung
STILLE_DB = -48.0   # dBFS (RMS über 20 ms): leiser = Sprechpause
STILLE_MIN = 0.08   # s: so lange still, damit ein Wortanfang ans Ende der Pause rückt
VORSCHAU = 5        # × 10 ms: so kurz vor einer Pause gilt ein Wortanfang als „in der Pause“
RUECKSCHAU = 0.15   # s: so kurz nach einer Pause erkannt, beginnt das Wort am Ende der Pause
MIN_ERKANNT = 0.6   # Anteil erkannter Wörter, darunter wird nichts geschrieben
RATE = 16000
HOP = 0.01          # s je Wert der Lautstärke-Hülle
QUELLE = "studio/wortzeiten.py (faster-whisper small.en)"


def fail(msg: str) -> None:
    print(f"FEHLER: {msg}", file=sys.stderr)
    sys.exit(1)


def norm(wort: str) -> str:
    return re.sub(r"[^0-9a-zäöüß]", "", wort.lower().replace("’", "'"))


def tokens(text: str) -> list[tuple[int, str]]:
    """(Zeichenposition, Wort) – dieselbe Trennung wie make_video.py und die Engine (\\S+)."""
    return [(m.start(), m.group()) for m in re.finditer(r"\S+", text)]


def huelle_db(audio) -> list[float]:
    """Lautstärke in dBFS alle 10 ms (RMS über 20 ms)."""
    import numpy as np
    hop, fenster = int(HOP * RATE), int(2 * HOP * RATE)
    n = max(0, (len(audio) - fenster) // hop + 1)
    if n == 0:
        return []
    idx = np.arange(fenster)[None, :] + hop * np.arange(n)[:, None]
    rms = np.sqrt(np.mean(audio[idx].astype(np.float64) ** 2, axis=1) + 1e-12)
    return list(20 * np.log10(rms))


def pausen_ende(t: float, db: list[float], grenze: float) -> float:
    """Liegt t in einer Sprechpause (≥ STILLE_MIN) oder beginnt eine höchstens VORSCHAU später (die Erkennung setzt
    das Wort gern ans Ende des vorigen, z. B. „Honestly, I“: „I“ bei 15,54 s, gesprochen ab 15,73 s), dann das
    Ende dieser Pause (höchstens grenze), sonst t. Ein echtes Wort ist länger als VORSCHAU, darum trifft es nie
    die Pause hinter dem eigenen Wort; Verschlusslaute (k, t, p) sind kürzer still als STILLE_MIN."""
    i = int(round(t / HOP))
    if not db or i < 0 or i >= len(db):
        return t
    j = next((k for k in range(i, min(len(db), i + VORSCHAU + 1)) if db[k] < STILLE_DB), None)
    if j is None:
        return t
    a = j
    while a > 0 and db[a - 1] < STILLE_DB:
        a -= 1
    e = j
    while e < len(db) and db[e] < STILLE_DB:
        e += 1
    if (e - a) * HOP < STILLE_MIN:
        return t
    return min(max(t, e * HOP), grenze)


def pause_davor(t: float, db: list[float], frueher: float) -> float:
    """Endet höchstens RUECKSCHAU vor t eine Sprechpause (≥ STILLE_MIN), die nach dem vorigen Wort (Beginn
    frueher) liegt, dann beginnt das Wort an ihrem Ende – die Erkennung setzt Wörter nach einer Pause oft etwas
    zu spät („out, everything“: erkannt 12,78 s, gesprochen ab 12,65 s). Sonst t."""
    i = min(int(round(t / HOP)), len(db) - 1)
    lo = max(0, int(round((t - RUECKSCHAU) / HOP)))
    j = next((k for k in range(i, lo - 1, -1) if db[k] < STILLE_DB), None) if db else None
    if j is None:
        return t
    a = j
    while a > 0 and db[a - 1] < STILLE_DB:
        a -= 1
    if (j + 1 - a) * HOP < STILLE_MIN or a * HOP <= frueher:
        return t
    return min(t, (j + 1) * HOP)


def woerter_im_satz(satz: dict, erkannt: list[tuple[str, float]], db: list[float]) -> tuple[list[float], int]:
    """Wortanfänge (absolut, s) je Wort des Satztexts und die Zahl der erkannten Wörter."""
    toks = tokens(satz["text"])
    a, b = float(satz["start"]), float(satz["ende"])
    n = len(toks)
    if n == 0:
        return [], 0
    zeit: list[float | None] = [None] * n
    sm = difflib.SequenceMatcher(a=[norm(w) for _, w in toks], b=[norm(w) for w, _ in erkannt], autojunk=False)
    treffer = 0
    for blk in sm.get_matching_blocks():
        for k in range(blk.size):
            if norm(toks[blk.a + k][1]):
                zeit[blk.a + k] = erkannt[blk.b + k][1]
                treffer += 1
    zeit[0] = a
    for i in range(1, n):
        if zeit[i] is not None:
            zeit[i] = pausen_ende(min(max(zeit[i], a), b), db, b)
            vorher = zeit[i - 1]
            if vorher is not None:
                zeit[i] = pause_davor(zeit[i], db, vorher)
    # nicht erkannte Wörter anteilig nach Zeichenposition zwischen den Nachbarn
    laenge = len(satz["text"])
    bekannt = [i for i in range(n) if zeit[i] is not None]
    for i in range(n):
        if zeit[i] is not None:
            continue
        links = max(k for k in bekannt if k < i)
        rechts = next((k for k in bekannt if k > i), None)
        p_l, t_l = toks[links][0], zeit[links]
        p_r, t_r = (toks[rechts][0], zeit[rechts]) if rechts is not None else (laenge, b)
        zeit[i] = t_l + (t_r - t_l) * (toks[i][0] - p_l) / max(1, p_r - p_l)
    out, vorher = [], a
    for t in zeit:
        t = min(max(t, vorher), b)
        out.append(round(t, 3))
        vorher = t
    # drei oder mehr Wörter auf einem Fleck: Messung misslungen (30.12.: „Wir packen das Seil“ war unsichtbar) → nach Länge verteilen
    if any(out[i + 2] - out[i] < 0.03 for i in range(n - 2)):
        return [round(t, 3) for t in schaetzung(satz)], treffer
    return out, treffer


def messen(stimme: Path, zeiten: dict, modell: str) -> tuple[list[list[float]], int, int]:
    import numpy as np
    from faster_whisper import WhisperModel
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(stimme), "-ac", "1", "-ar", str(RATE), "-f", "f32le", "-"],
                         stdin=subprocess.DEVNULL, capture_output=True, check=True).stdout
    audio = np.frombuffer(pcm, dtype="<f4").copy()
    db = huelle_db(audio)
    ohr = WhisperModel(modell, device="cpu", compute_type="int8", cpu_threads=min(4, os.cpu_count() or 1))
    alle, treffer, gesamt = [], 0, 0
    for satz in zeiten["saetze"]:
        t0 = max(0.0, float(satz["start"]) - PAD)
        t1 = float(satz["ende"]) + PAD
        stueck = audio[int(t0 * RATE):int(t1 * RATE)]
        segs, _ = ohr.transcribe(stueck, language=os.environ.get("RRYUM_ASR_SPRACHE", "en"), beam_size=5, word_timestamps=True, temperature=0.0,
                                 condition_on_previous_text=False, vad_filter=False, initial_prompt=satz["text"])
        erkannt = [(w.word.strip(), t0 + float(w.start)) for s in segs for w in (s.words or [])]
        starts, k = woerter_im_satz(satz, erkannt, db)
        alle.append(starts)
        treffer += k
        gesamt += sum(1 for _, w in tokens(satz["text"]) if norm(w))
    return alle, treffer, gesamt


def schaetzung(satz: dict) -> list[float]:
    a, b, text = float(satz["start"]), float(satz["ende"]), satz["text"]
    return [a + (b - a) * p / max(1, len(text)) for p, _ in tokens(text)]


def innen(args: argparse.Namespace) -> None:
    pfad = Path(args.zeiten)
    zeiten = json.loads(pfad.read_text(encoding="utf-8"))
    if not isinstance(zeiten, dict) or not isinstance(zeiten.get("saetze"), list) or not zeiten["saetze"]:
        fail(f"{pfad}: keine Satzzeiten („saetze“).")
    for i, s in enumerate(zeiten["saetze"], 1):
        if not (isinstance(s, dict) and isinstance(s.get("text"), str) and isinstance(s.get("start"), (int, float))
                and isinstance(s.get("ende"), (int, float))):
            fail(f"{pfad}: Satz {i} braucht „text“, „start“ und „ende“.")
    alle, treffer, gesamt = messen(Path(args.stimme), zeiten, args.modell)
    if gesamt and treffer / gesamt < MIN_ERKANNT:
        fail(f"Nur {treffer} von {gesamt} Wörtern erkannt – passen Stimme und Zeiten zusammen, und ist es die "
             "englische Stimme? Nichts geschrieben.")
    verzug = []
    for satz, starts in zip(zeiten["saetze"], alle):
        satz["woerter"] = [{"wort": w, "start": t} for (_, w), t in zip(tokens(satz["text"]), starts)]
        verzug += [g - t for g, t in list(zip(schaetzung(satz), starts))[1:]]
    zeiten["woerter_quelle"] = QUELLE
    tmp = pfad.with_name(pfad.name + ".tmp")
    tmp.write_text(json.dumps(zeiten, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    os.replace(tmp, pfad)
    if verzug:
        mittel = sum(verzug) / len(verzug)
        gross = sum(1 for v in verzug if abs(v) > 0.25)
        print(f"Wortzeiten geschrieben: {pfad} – {treffer} von {gesamt} Wörtern erkannt. Die alte Schätzung lag im "
              f"Mittel {mittel:+.2f} s daneben (größte Abweichung {max(verzug, key=abs):+.2f} s, {gross} Wörter über "
              "0,25 s); Untertitel und Wort-Anker nehmen jetzt die gemessenen Zeiten.")
    else:
        print(f"Wortzeiten geschrieben: {pfad}")


def main() -> None:
    p = argparse.ArgumentParser(description="Echte Wortanfänge (Spracherkennung) als „woerter“ in die Zeiten-Datei "
                                            "schreiben – für Untertitel und Wort-Anker der englischen Stimme.")
    p.add_argument("--stimme", required=True, help="Stimme (stimme.mp3 von tts.py)")
    p.add_argument("--zeiten", required=True, help="Zeiten-Datei derselben Stimme (wird ergänzt)")
    p.add_argument("--innen", action="store_true", help=argparse.SUPPRESS)
    p.add_argument("--modell", help=argparse.SUPPRESS)
    args = p.parse_args()
    for name in ("stimme", "zeiten"):
        if not Path(getattr(args, name)).is_file():
            fail(f"--{name} {getattr(args, name)} nicht gefunden.")
    if args.innen:
        innen(args)
        return
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import tts  # nur Pfade: Cache-Ordner, venv, Modell-Version
    venv = tts.cache_dir() / tts.EN_VENVS["chatterbox"]["ordner"]
    py = tts.venv_python(venv)
    modell = tts.cache_dir() / "whisper-small.en" / tts.WHISPER_REV
    if not py.is_file() or not (modell / "model.bin").is_file():
        fail("Die Spracherkennung ist nicht eingerichtet. Einmal: python3 studio/tts.py --vorbereiten --sprache en")
    r = subprocess.run([str(py), "-I", str(Path(__file__).resolve()), "--innen", "--stimme", str(Path(args.stimme).resolve()),
                        "--zeiten", str(Path(args.zeiten).resolve()), "--modell", str(modell)])
    sys.exit(r.returncode)


if __name__ == "__main__":
    main()
