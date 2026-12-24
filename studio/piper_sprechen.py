#!/usr/bin/env python3
"""Hilfsskript für tts.py: spricht Text mit Piper. Nicht direkt aufrufen.

tts.py startet es mit dem Python der eigenen Umgebung ~/.cache/rryum/piper-venv (dort steckt
piper-tts) und mit -I, damit nichts aus studio/ versehentlich mitgeladen wird:
  PY -I studio/piper_sprechen.py --check
  PY -I studio/piper_sprechen.py --model STIMME.onnx --out roh.wav [--length-scale 0.91]
                                 [--sentence-silence 0.15]          (Text über stdin, UTF-8)
  PY -I studio/piper_sprechen.py --model STIMME.onnx --phonemize    (Text über stdin, UTF-8)
  PY -I studio/piper_sprechen.py --model STIMME.onnx --saetze --ordner DIR [--length-scale 0.91]
                                 [--sentence-silence 0.0]  (JSON-Liste der Sätze über stdin, UTF-8)
      → je Satz eine WAV DIR/satz-001.wav, satz-002.wav … (Stimme einmal geladen, jeder Satz einzeln
        gesprochen – so misst tts.py die Satzzeiten). --sentence-silence gilt hier nur, wenn Piper einen
        dieser Sätze selbst noch einmal teilt.
Ausgabe: eine Zeile JSON auf stdout. Exit 0 = ok, 1 = Fehler (Meldung auf stderr).
"""
import argparse
import json
import os
import platform
import sys
import warnings
import wave


def load_piper():
    warnings.filterwarnings("ignore", category=DeprecationWarning)
    try:
        import piper_tts as piper  # piper-tts ab 1.9
    except ImportError:
        import piper  # ältere Versionen heißen nur „piper“
    return piper


def main() -> int:
    ap = argparse.ArgumentParser(description="Hilfsskript für tts.py (Piper).")
    ap.add_argument("--check", action="store_true", help="nur prüfen, ob piper-tts lädt (Versionen als JSON)")
    ap.add_argument("--model", help="Stimme (.onnx, die .onnx.json liegt daneben)")
    ap.add_argument("--out", help="Ziel-WAV")
    ap.add_argument("--phonemize", action="store_true", help="nur Lautschrift je Satz ausgeben")
    ap.add_argument("--saetze", action="store_true",
                    help="Sätze als JSON-Liste über stdin, je Satz eine WAV in --ordner")
    ap.add_argument("--ordner", help="Ziel-Ordner für --saetze")
    ap.add_argument("--length-scale", type=float, default=1.0, help="< 1 = schneller")
    ap.add_argument("--sentence-silence", type=float, default=0.15, help="Pause zwischen Sätzen (s)")
    a = ap.parse_args()
    try:
        piper = load_piper()
    except Exception as e:  # noqa: BLE001 – jede Ursache melden (fehlende Bibliothek, kaputte Installation …)
        print(f"piper-tts lässt sich nicht laden: {type(e).__name__}: {e}", file=sys.stderr)
        return 1
    if a.check:
        from importlib import metadata

        def version(dist: str) -> str:
            try:
                return metadata.version(dist)
            except metadata.PackageNotFoundError:
                return "?"
        print(json.dumps({"piper_tts": version("piper-tts"), "onnxruntime": version("onnxruntime"),
                          "python": platform.python_version()}))
        return 0
    if a.saetze:
        return speak_sentences(piper, a)
    if not a.model or not (a.out or a.phonemize):
        print("--model und --out (oder --phonemize) sind nötig.", file=sys.stderr)
        return 1
    text = sys.stdin.buffer.read().decode("utf-8")
    try:
        voice = piper.PiperVoice.load(a.model)
        if a.phonemize:  # Lautschrift lesbar (ohne \u-Escapes), immer als UTF-8 – unabhängig von der Locale
            line = json.dumps(["".join(s) for s in voice.phonemize(text)], ensure_ascii=False) + "\n"
            sys.stdout.buffer.write(line.encode("utf-8"))
            sys.stdout.flush()
            return 0
        cfg = piper.SynthesisConfig(length_scale=a.length_scale, sentence_silence=a.sentence_silence)
        with wave.open(a.out, "wb") as w:
            voice.synthesize_wav(text, w, syn_config=cfg)
        with wave.open(a.out, "rb") as w:
            frames, rate = w.getnframes(), w.getframerate()
    except Exception as e:  # noqa: BLE001
        print(f"Piper-Fehler: {type(e).__name__}: {e}", file=sys.stderr)
        return 1
    print(json.dumps({"sekunden": round(frames / rate, 3) if rate else 0.0, "abtastrate": rate}))
    return 0


def speak_sentences(piper, a) -> int:
    """--saetze: jeden Satz einzeln sprechen, je Satz eine WAV (Stimme nur einmal laden)."""
    if not a.model or not a.ordner:
        print("--model und --ordner sind für --saetze nötig.", file=sys.stderr)
        return 1
    try:
        sentences = json.loads(sys.stdin.buffer.read().decode("utf-8"))
    except ValueError as e:
        print(f"Die Sätze (stdin) sind kein gültiges JSON: {e}", file=sys.stderr)
        return 1
    if not isinstance(sentences, list) or not all(isinstance(t, str) for t in sentences):
        print("Die Sätze (stdin) müssen eine JSON-Liste von Texten sein.", file=sys.stderr)
        return 1
    done, rate = [], 0
    try:
        voice = piper.PiperVoice.load(a.model)
        cfg = piper.SynthesisConfig(length_scale=a.length_scale, sentence_silence=a.sentence_silence)
        for i, sentence in enumerate(sentences, 1):
            name = f"satz-{i:03d}.wav"
            path = os.path.join(a.ordner, name)
            with wave.open(path, "wb") as w:
                voice.synthesize_wav(sentence, w, syn_config=cfg)
            with wave.open(path, "rb") as w:
                done.append({"datei": name, "samples": w.getnframes()})
                rate = w.getframerate()
    except Exception as e:  # noqa: BLE001
        print(f"Piper-Fehler: {type(e).__name__}: {e}", file=sys.stderr)
        return 1
    print(json.dumps({"saetze": done, "abtastrate": rate}))
    return 0


if __name__ == "__main__":
    sys.exit(main())
