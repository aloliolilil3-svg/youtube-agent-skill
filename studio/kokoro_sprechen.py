#!/usr/bin/env python3
"""Hilfsskript für tts.py: englische Stimme mit Kokoro-82M (ONNX, Apache-2.0) – nicht direkt aufrufen.

Die Alternative zu Chatterbox (studio/ENGLISCH.md): schnell (etwa 0,3–0,6-mal so lange wie das Audio) und immer
gleich, aber mit wenig Gefühl. tts.py startet es mit dem Python der eigenen Umgebung ~/.cache/rryum/kokoro-venv
(kokoro-onnx, misaki, spaCy) und mit -I:
  PY -I studio/kokoro_sprechen.py --check
  PY -I studio/kokoro_sprechen.py --saetze --modell kokoro-v1.0.onnx --stimmen voices-v1.0.bin --stimme af_heart
        [--tempo 1.0] [--threads 2] --ordner OUT          (JSON-Liste der Sätze über stdin, UTF-8)
      → OUT/satz-001.wav … (16 Bit, mono, 24 kHz, Rohausgabe des Modells – tts.py kürzt die Stille)
Ausgabe: eine Zeile JSON auf stdout. Exit 0 = ok, 1 = Fehler (Meldung auf stderr).
Aussprache: misaki (G2P, amerikanisch bei a…-Stimmen, britisch bei b…-Stimmen), unbekannte Wörter über espeak-ng.
"""
import argparse
import json
import os
import sys
import time
import wave


def main() -> int:
    ap = argparse.ArgumentParser(description="Hilfsskript für tts.py (Kokoro, englisch).")
    ap.add_argument("--check", action="store_true", help="nur prüfen, ob alles lädt (Versionen als JSON)")
    ap.add_argument("--saetze", action="store_true", help="Sätze über stdin, je Satz eine WAV in --ordner")
    ap.add_argument("--modell", help="kokoro-v1.0.onnx")
    ap.add_argument("--stimmen", help="voices-v1.0.bin")
    ap.add_argument("--stimme", default="af_heart")
    ap.add_argument("--tempo", type=float, default=1.0)
    ap.add_argument("--threads", type=int, default=2)
    ap.add_argument("--ordner", help="Ziel-Ordner für --saetze")
    a = ap.parse_args()
    try:
        import numpy as np
        import onnxruntime as rt
        from kokoro_onnx import Kokoro
        from misaki import en, espeak
    except Exception as e:  # noqa: BLE001 – jede Ursache melden
        print(f"Kokoro-Umgebung lässt sich nicht laden: {type(e).__name__}: {e}", file=sys.stderr)
        return 1
    if a.check:
        from importlib import metadata
        found = {}
        for dist in ("kokoro-onnx", "misaki", "onnxruntime", "numpy", "spacy", "en_core_web_sm"):
            try:
                found[dist] = metadata.version(dist)
            except metadata.PackageNotFoundError:
                found[dist] = None
        print(json.dumps(found))
        return 0
    if not (a.saetze and a.modell and a.stimmen and a.ordner):
        print("--saetze braucht --modell, --stimmen und --ordner.", file=sys.stderr)
        return 1
    try:
        sentences = json.loads(sys.stdin.buffer.read().decode("utf-8"))
    except ValueError as e:
        print(f"Die Sätze (stdin) sind kein gültiges JSON: {e}", file=sys.stderr)
        return 1
    if not isinstance(sentences, list) or not all(isinstance(t, str) for t in sentences):
        print("Die Sätze (stdin) müssen eine JSON-Liste von Texten sein.", file=sys.stderr)
        return 1
    t0 = time.time()
    done = []
    try:
        so = rt.SessionOptions()
        so.intra_op_num_threads = a.threads
        so.inter_op_num_threads = 1
        kokoro = Kokoro.from_session(rt.InferenceSession(a.modell, so, providers=["CPUExecutionProvider"]),
                                     a.stimmen)
        if a.stimme not in kokoro.voices:
            print(f"Die Stimme {a.stimme} gibt es in {os.path.basename(a.stimmen)} nicht.", file=sys.stderr)
            return 1
        british = a.stimme.startswith("b")
        g2p = en.G2P(trf=False, british=british, fallback=espeak.EspeakFallback(british=british))
        lang = "en-gb" if british else "en-us"
        voice = kokoro.voices[a.stimme]
        for i, sentence in enumerate(sentences, 1):
            phonemes, _ = g2p(sentence)
            # wie im Stimmen-Vergleich gemessen: Rohausgabe, keine eingefügten Pausen (die setzt tts.py)
            audio, sr = kokoro.create(phonemes, voice, a.tempo, lang, is_phonemes=True, trim=False,
                                      sentence_pause=0, clause_pause=0)
            pcm = (np.clip(audio, -1.0, 1.0) * 32767.0).round().astype("<i2")
            name = f"satz-{i:03d}.wav"
            with wave.open(os.path.join(a.ordner, name), "wb") as w:
                w.setnchannels(1)
                w.setsampwidth(2)
                w.setframerate(sr)
                w.writeframes(pcm.tobytes())
            done.append({"datei": name, "samples": len(pcm), "lautschrift": phonemes})
    except Exception as e:  # noqa: BLE001
        print(f"Kokoro-Fehler: {type(e).__name__}: {e}", file=sys.stderr)
        return 1
    print(json.dumps({"saetze": done, "abtastrate": 24000, "sekunden": round(time.time() - t0, 1)},
                     ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
