#!/usr/bin/env python3
"""Erzeugt die Stimme mit Google Cloud Text-to-Speech (Deutsch).

Benutzung: python3 tts.py --story stories/001.json --out voice.mp3 [--voice de-DE-Neural2-B]
Der API-Schlüssel wird vom Netzwerk-Proxy der Sitzung eingesetzt
(gespeichert für texttospeech.googleapis.com, Header x-goog-api-key).
"""
import argparse
import base64
import json
import os
import urllib.request
from pathlib import Path

URL = "https://texttospeech.googleapis.com/v1/text:synthesize"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--story", required=True, type=Path)
    ap.add_argument("--out", required=True, type=Path)
    ap.add_argument("--voice", default="de-DE-Neural2-B")
    ap.add_argument("--rate", type=float, default=1.1)
    a = ap.parse_args()
    text = json.loads(a.story.read_text(encoding="utf-8"))["text"]
    body = json.dumps({
        "input": {"text": text},
        "voice": {"languageCode": "de-DE", "name": a.voice},
        "audioConfig": {"audioEncoding": "MP3", "speakingRate": a.rate},
    }).encode()
    req = urllib.request.Request(URL, data=body, headers={
        "Content-Type": "application/json",
        # Platzhalter: der Proxy ersetzt ihn durch den gespeicherten Schlüssel
        "x-goog-api-key": os.environ.get("GOOGLE_TTS_KEY", "placeholder"),
    })
    with urllib.request.urlopen(req, timeout=60) as r:
        audio = base64.b64decode(json.load(r)["audioContent"])
    a.out.parent.mkdir(parents=True, exist_ok=True)
    a.out.write_bytes(audio)
    print(f"Stimme gespeichert: {a.out}")


if __name__ == "__main__":
    main()
