#!/usr/bin/env python3
"""Erzeugt die deutsche Stimme mit Google Cloud Text-to-Speech.

Benutzung:
  python3 studio/tts.py --story studio/stories/001-zahl-ueber-dem-kopf.json --out work/001.mp3 \
      [--voice de-DE-Neural2-B] [--rate 1.1]
  python3 studio/tts.py --list-voices

Braucht die Umgebungsvariable GOOGLE_API_KEY (ersatzweise GOOGLE_TTS_KEY): einen
Google-API-Schlüssel, der die „Cloud Text-to-Speech API“ benutzen darf. Er wird
im Header x-goog-api-key gesendet und nie ausgegeben.
Texte über 4500 Bytes werden an Satzgrenzen geteilt; die MP3-Teile werden
aneinandergehängt.
"""
from __future__ import annotations

import argparse
import base64
import http.client
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

BASE = "https://texttospeech.googleapis.com/v1"
DEFAULT_VOICE = "de-DE-Neural2-B"
MAX_BYTES = 4500  # Google erlaubt 5000 Bytes Text pro Anfrage
KEY_VARS = ("GOOGLE_API_KEY", "GOOGLE_TTS_KEY")

# Tipps zu Googles Fehlergründen (error.details[].reason)
HINTS = {
    "API_KEY_INVALID": "Der Schlüssel in {var} ist ungültig. Kopiere ihn neu aus der "
                       "Google Cloud Console (APIs & Dienste → Anmeldedaten).",
    "SERVICE_DISABLED": "Die „Cloud Text-to-Speech API“ ist im Google-Cloud-Projekt nicht aktiviert: "
                        "Console → APIs & Dienste → Bibliothek → „Cloud Text-to-Speech API“ → "
                        "Aktivieren, dann ein paar Minuten warten.",
    "API_KEY_SERVICE_BLOCKED": "Der Schlüssel darf diese API nicht benutzen. Nimm unter Anmeldedaten → "
                               "Schlüssel → API-Einschränkungen die „Cloud Text-to-Speech API“ auf.",
    "API_KEY_HTTP_REFERRER_BLOCKED": "Der Schlüssel ist auf Websites beschränkt. Stelle unter "
                                     "Anmeldedaten → Schlüssel → Anwendungseinschränkungen „Keine“ ein.",
    "API_KEY_IP_ADDRESS_BLOCKED": "Der Schlüssel ist auf IP-Adressen beschränkt. Stelle unter "
                                  "Anmeldedaten → Schlüssel → Anwendungseinschränkungen „Keine“ ein.",
    "BILLING_DISABLED": "Für das Google-Cloud-Projekt ist keine Abrechnung aktiviert. Text-to-Speech "
                        "braucht ein Rechnungskonto (das monatliche Gratiskontingent gilt trotzdem).",
    "RATE_LIMIT_EXCEEDED": "Zu viele Anfragen – warte kurz und versuche es erneut.",
    "RESOURCE_EXHAUSTED": "Kontingent aufgebraucht – versuche es später erneut.",
}


class Parser(argparse.ArgumentParser):
    def error(self, message: str) -> None:
        self.print_usage(sys.stderr)
        print(f"Fehler: {message}", file=sys.stderr)
        sys.exit(2)


def fail(msg: str) -> None:
    print(f"Fehler: {msg}", file=sys.stderr)
    sys.exit(1)


def key_var() -> str:
    """Name der Umgebungsvariable, aus der der Schlüssel kommt."""
    return next((n for n in KEY_VARS if os.environ.get(n, "").strip()), KEY_VARS[0])


def api_key() -> str:
    value = os.environ.get(key_var(), "").strip()
    if value:
        return value
    fail("Die Umgebungsvariable GOOGLE_API_KEY ist nicht gesetzt (ersatzweise GOOGLE_TTS_KEY).\n"
         "Trage deinen Google-API-Schlüssel in den Einstellungen der Cloud-Umgebung als "
         "GOOGLE_API_KEY ein (der Schlüssel muss die „Cloud Text-to-Speech API“ benutzen dürfen) "
         "und starte das Skript neu.")
    return ""


def google_error(e: urllib.error.HTTPError) -> str:
    raw = e.read().decode("utf-8", "replace")
    try:
        err = json.loads(raw).get("error", {})
    except (ValueError, AttributeError):
        err = {}
    if not isinstance(err, dict):
        err = {"message": str(err)}
    status = err.get("status", "")
    lines = [f"Google Text-to-Speech lehnt die Anfrage ab (HTTP {e.code}{', ' + status if status else ''})."]
    message = err.get("message") or raw.strip()[:500]
    if message:
        lines.append(f"Meldung von Google: {message}")
    reasons = [d.get("reason") for d in err.get("details") or [] if isinstance(d, dict)]
    if any(reasons):  # z. B. BILLING_DISABLED – so steht es in der Fehlertabelle von DAILY.md
        lines.append("Grund: " + ", ".join(str(r) for r in reasons if r))
    if "SERVICE_DISABLED" not in reasons and "has not been used in project" in message:
        reasons.append("SERVICE_DISABLED")
    if e.code == 429:
        reasons.append("RESOURCE_EXHAUSTED")
    for reason in dict.fromkeys(r for r in reasons if r in HINTS):
        lines.append(f"Tipp: {HINTS[reason].format(var=key_var())}")
    if e.code == 400 and "voice" in message.lower():
        lines.append("Tipp: Prüfe --voice. Alle deutschen Stimmen: python3 studio/tts.py --list-voices")
    return "\n".join(lines)


RETRY_WAITS = (5, 15)  # Sekunden vor dem 2. und 3. Versuch bei vorübergehenden Störungen


def call(path: str, body: dict | None = None) -> dict:
    data = json.dumps(body).encode("utf-8") if body is not None else None
    key = api_key()
    for attempt in range(len(RETRY_WAITS) + 1):
        req = urllib.request.Request(BASE + path, data=data, headers={
            "Content-Type": "application/json; charset=utf-8",
            "x-goog-api-key": key,
        })
        last_try = attempt == len(RETRY_WAITS)
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if (e.code == 429 or e.code >= 500) and not last_try:
                e.close()
                print(f"Google Text-to-Speech antwortet vorübergehend mit HTTP {e.code} – "
                      f"neuer Versuch in {RETRY_WAITS[attempt]} s …", file=sys.stderr)
                time.sleep(RETRY_WAITS[attempt])
                continue
            fail(google_error(e))
        except ValueError:
            fail("Google Text-to-Speech hat keine gültige Antwort (JSON) geschickt.")
        except (OSError, http.client.HTTPException) as e:  # URLError, Timeout, Verbindungsabbruch
            if not last_try:
                print(f"Verbindung zu texttospeech.googleapis.com gestört ({getattr(e, 'reason', e)}) – "
                      f"neuer Versuch in {RETRY_WAITS[attempt]} s …", file=sys.stderr)
                time.sleep(RETRY_WAITS[attempt])
                continue
            fail(f"Keine Verbindung zu texttospeech.googleapis.com ({getattr(e, 'reason', e)}).")
    return {}


def list_voices() -> None:
    voices = call("/voices?languageCode=de-DE").get("voices", [])
    voices = sorted((v for v in voices if "de-DE" in v.get("languageCodes", [])), key=lambda v: v["name"])
    gender = {"MALE": "männlich", "FEMALE": "weiblich", "NEUTRAL": "neutral"}
    print(f"{len(voices)} deutsche Stimmen (Standard: {DEFAULT_VOICE}):")
    for v in voices:
        g = gender.get(v.get("ssmlGender", ""), v.get("ssmlGender", "?"))
        mark = "  <- Standard" if v["name"] == DEFAULT_VOICE else ""
        print(f"  {v['name']:<34} {g:<9} {v.get('naturalSampleRateHertz', '?')} Hz{mark}")


def split_text(text: str, limit: int = MAX_BYTES) -> list[str]:
    """Teilt Text in Stücke ≤ limit Bytes (UTF-8), möglichst an Satzgrenzen."""
    text = " ".join(text.split())
    if len(text.encode("utf-8")) <= limit:
        return [text]
    pieces: list[str] = []
    for sentence in re.split(r"(?<=[.!?…])\s+", text):
        if len(sentence.encode("utf-8")) <= limit:
            pieces.append(sentence)
            continue
        for word in sentence.split(" "):  # überlanger Satz: an Wortgrenzen
            while len(word.encode("utf-8")) > limit:  # überlanges „Wort“: hart teilen
                cut = len(word.encode("utf-8")[:limit].decode("utf-8", "ignore"))
                pieces.append(word[:cut])
                word = word[cut:]
            pieces.append(word)
    chunks, cur = [], ""
    for piece in pieces:
        cand = f"{cur} {piece}" if cur else piece
        if len(cand.encode("utf-8")) <= limit:
            cur = cand
        else:
            chunks.append(cur)
            cur = piece
    if cur:
        chunks.append(cur)
    return chunks


_KBPS = {1: (0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320),  # MPEG-1 Layer III
         2: (0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160)}  # MPEG-2/2.5 Layer III
_HZ = {3: (44100, 48000, 32000), 2: (22050, 24000, 16000), 0: (11025, 12000, 8000)}


def strip_mp3_headers(mp3: bytes) -> bytes:
    """Entfernt ID3-Tags und einen Xing/Info/VBRI-Kopfframe.

    Beim Aneinanderhängen würde der Kopf des ersten Teils sonst eine zu kurze
    Gesamtlänge melden (ffprobe sähe nur den ersten Teil). Die Audio-Frames
    selbst lassen sich problemlos verketten.
    """
    if mp3[:3] == b"ID3" and len(mp3) >= 10:
        size = (mp3[6] & 0x7F) << 21 | (mp3[7] & 0x7F) << 14 | (mp3[8] & 0x7F) << 7 | (mp3[9] & 0x7F)
        mp3 = mp3[10 + size + (10 if mp3[5] & 0x10 else 0):]
    if len(mp3) >= 128 and mp3[-128:-125] == b"TAG":
        mp3 = mp3[:-128]
    p = next((i for i in range(min(len(mp3) - 4, 4096))
              if mp3[i] == 0xFF and mp3[i + 1] & 0xE0 == 0xE0), -1)
    if p < 0:
        return mp3
    h = mp3[p:p + 4]
    ver, layer, bri, sri = (h[1] >> 3) & 3, (h[1] >> 1) & 3, h[2] >> 4, (h[2] >> 2) & 3
    if ver == 1 or layer != 1 or bri in (0, 15) or sri == 3:
        return mp3[p:]
    length = (144 if ver == 3 else 72) * _KBPS[1 if ver == 3 else 2][bri] * 1000 // _HZ[ver][sri]
    length += (h[2] >> 1) & 1
    mono = h[3] >> 6 == 3
    side = (17 if mono else 32) if ver == 3 else (9 if mono else 17)
    crc = 0 if h[1] & 1 else 2
    if mp3[p + 4 + crc + side:p + 8 + crc + side] in (b"Xing", b"Info") or mp3[p + 36:p + 40] == b"VBRI":
        return mp3[p + length:]
    return mp3[p:]


def synthesize(text: str, voice: str, rate: float) -> bytes:
    parts = split_text(text)
    lang = "-".join(voice.split("-")[:2])
    audio = []
    for i, part in enumerate(parts, 1):
        if len(parts) > 1:
            print(f"Teil {i} von {len(parts)} ({len(part.encode('utf-8'))} Bytes) …", flush=True)
        res = call("/text:synthesize", {
            "input": {"text": part},
            "voice": {"languageCode": lang, "name": voice},
            "audioConfig": {"audioEncoding": "MP3", "speakingRate": rate},
        })
        audio.append(base64.b64decode(res.get("audioContent", "")))
    if len(audio) == 1:
        return audio[0]
    return b"".join(strip_mp3_headers(a) for a in audio)


def main() -> None:
    ap = Parser(description="Erzeugt die deutsche Stimme (MP3) mit Google Cloud Text-to-Speech.",
                epilog="Braucht GOOGLE_API_KEY (ersatzweise GOOGLE_TTS_KEY).")
    ap.add_argument("--story", type=Path, help="Story-JSON mit dem Sprechtext im Feld „text“")
    ap.add_argument("--out", type=Path, help="Ziel-Datei, z. B. work/001.mp3")
    ap.add_argument("--voice", default=DEFAULT_VOICE, help=f"Stimme (Standard: {DEFAULT_VOICE})")
    ap.add_argument("--rate", type=float, default=1.1, help="Sprechtempo 0.25–4.0 (Standard: 1.1)")
    ap.add_argument("--list-voices", action="store_true", help="deutsche Stimmen anzeigen und beenden")
    a = ap.parse_args()

    if a.list_voices:
        list_voices()
        return
    if a.story is None or a.out is None:
        ap.error("--story und --out sind nötig (oder --list-voices).")
    if not 0.25 <= a.rate <= 4.0:
        ap.error("--rate muss zwischen 0.25 und 4.0 liegen.")
    api_key()  # früh prüfen, bevor irgendetwas anderes passiert
    try:
        story = json.loads(a.story.read_text(encoding="utf-8"))
    except FileNotFoundError:
        fail(f"Story {a.story} nicht gefunden.")
    except ValueError as e:
        fail(f"Story {a.story} ist kein gültiges JSON ({e}).")
    text = story.get("text", "").strip() if isinstance(story, dict) else ""
    if not text:
        fail(f"Story {a.story} hat keinen Sprechtext im Feld „text“.")

    audio = synthesize(text, a.voice, a.rate)
    if not audio:
        fail("Google hat keine Audiodaten geliefert.")
    a.out.parent.mkdir(parents=True, exist_ok=True)
    a.out.write_bytes(audio)
    print(f"Stimme gespeichert: {a.out} ({len(audio) // 1024} KB, Stimme {a.voice}, Tempo {a.rate})")


if __name__ == "__main__":
    main()
