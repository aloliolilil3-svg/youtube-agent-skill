#!/usr/bin/env python3
"""Erzeugt die deutsche Stimme: kostenlos mit Piper oder mit Google Cloud Text-to-Speech.

Benutzung:
  python3 studio/tts.py --story studio/stories/001-zahl-ueber-dem-kopf.json --out work/001.mp3 \
      [--zeiten work/001-zeiten.json] [--pause 0.4] [--engine auto|google|piper] \
      [--voice de-DE-Neural2-B] [--rate 1.1]
  python3 studio/tts.py --vorbereiten     kostenlose Stimme einrichten + Testsatz (Exit 0 = bereit)
  python3 studio/tts.py --list-voices

Satz für Satz: Der Text wird an denselben Stellen in Sätze geteilt wie in studio/queue.py und der
Animations-Engine (re.split(r"(?<=[.!?:])\\s+", text)). Jeder Satz wird einzeln gesprochen, Stille am
Anfang und Ende jedes Satzes wird auf 0,03 s bzw. 0,05 s gekürzt, und zwischen zwei Sätzen steht genau
die Satzpause (--pause, Standard "satzpause" aus studio/config.json, sonst 0.4 s; gemeint ist die
hörbare Stille vom letzten Laut eines Satzes bis zum ersten Laut des nächsten).
--zeiten DATEI speichert dazu die echten Satzzeiten, gemessen am fertigen Audio:
  {"saetze": [{"nr": 1, "text": "…", "start": 0.03, "ende": 2.41}, …], "dauer": 38.2}
  start/ende = erster/letzter hörbarer Laut des Satzes (Sekunden), dauer = Länge der Audiodatei, so
  wie make_video.py sie misst. Zeiten und Datei stammen immer aus demselben Lauf (Piper spricht jedes
  Mal ein wenig anders) – deshalb beides zusammen erzeugen.

--engine auto (Standard): die kostenlose Stimme. Google nur, wenn in studio/config.json
"stimme": "google" steht UND GOOGLE_API_KEY (ersatzweise GOOGLE_TTS_KEY) gesetzt ist – ein
Schlüssel allein (z. B. nur für YouTube) schaltet die Stimme nicht um.

google – Google Cloud Text-to-Speech, Stimme de-DE-Neural2-B. Der Schlüssel muss die „Cloud
  Text-to-Speech API“ benutzen dürfen; er wird im Header x-goog-api-key gesendet und nie
  ausgegeben. Ohne --zeiten wie bisher: Texte über 4500 Bytes werden an Satzgrenzen geteilt, die
  MP3-Teile aneinandergehängt, die Pausen setzt Google selbst (--pause gilt dann nicht). Mit
  --zeiten: eine Anfrage pro Satz, danach Satzpause und Lautheit wie bei Piper (braucht ffmpeg).
piper – kostenlos, ohne Schlüssel, läuft offline: Piper (piper-tts 1.9.2) mit der Stimme
  de_DE-thorsten-medium. Beim ersten Mal (oder vorab mit --vorbereiten) kommen piper-tts in
  eine eigene Python-Umgebung (~/.cache/rryum/piper-venv, von PyPI) und die Stimme (63 MB
  von huggingface.co, Größe und SHA-256 geprüft) nach ~/.cache/rryum/ – nie ins Repository
  (zusammen ca. 260 MB). Eine kaputte Umgebung oder Datei wird erkannt und neu geholt.
  --rate R wird zu length_scale 1/R. Die Lautheit wird auf etwa -16 LUFS gebracht (ffmpeg
  loudnorm, so laut wie die Google-Stimme); Ausgabe MP3, bei --out *.wav WAV. Braucht ffmpeg.

Nur fürs Sprechen (die Untertitel kommen weiter aus dem Story-Text): Notrufnummern werden als
Ziffern gesprochen („112“ → „eins eins zwei“, „110“ → „eins eins null“; nicht bei Mengen wie
„110 km/h“), Emojis werden entfernt. Spricht die Stimme einen Namen falsch, kann die Geschichte
das Feld "aussprache" haben, z. B. {"Jack": "Dschäck"} (Wort wie im Text → Schreibweise für die
Stimme; ganzes Wort, auch mit Genitiv-s: „Jacks“ → „Dschäcks“, „Jacke“ bleibt). Untertitel und
Satzzeiten behalten das Wort aus dem Text.

Lizenzen: Piper (GPL-3.0) wird nur installiert und ausgeführt, nicht mit diesem Repository
verteilt. Stimme thorsten-medium: Datensatz CC0 und Basismodell (rdh) CC0 laut Model-Card –
bewusst nicht thorsten-high, das auf einem nicht frei lizenzierten englischen Modell aufbaut.
"""
from __future__ import annotations

import argparse
import array
import base64
import hashlib
import http.client
import json
import math
import os
import platform
import re
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request
import wave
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

# Kostenlose Stimme (Piper) – alles mit fester Version, damit jeder Lauf gleich klingt.
ENGINES = ("auto", "google", "piper")
PIPER_VERSION = "1.9.2"  # PyPI-Paket piper-tts (GPL-3.0, wird nur installiert und ausgeführt)
PIPER_VOICE = "de_DE-thorsten-medium"  # Datensatz und Basismodell CC0 (Model-Card)
PIPER_LABEL = "thorsten-medium"
PIPER_URL = ("https://huggingface.co/rhasspy/piper-voices/resolve/"
             "f91ed70ea42ea6cd64ed84e69e1d005dade0b9d7/de/de_DE/thorsten/medium/")  # fester Stand
PIPER_FILES = {  # Datei: (Bytes, SHA-256)
    PIPER_VOICE + ".onnx.json": (6455, "e5bb7410dcbbcc0be6f4544f6bc66612b315ab5cb3099ec44bb46d860bc7cca9"),
    PIPER_VOICE + ".onnx": (63221984, "fd270eb3d1ebf91d763f8a0f949b1b1bebdfefaea18c3aaf8577dd34536e064f"),
}
MAX_AUSSPRACHE = 20   # Einträge im Feld "aussprache" einer Geschichte (Namen, die die Stimme falsch spricht)
DEFAULT_PAUSE = 0.4   # Satzpause ohne "satzpause" in config.json (FORMAT.md: 0,35–0,45 s, Beispiel 0,40 s)
MAX_PAUSE = 2.0       # größere Satzpausen sind sicher ein Tippfehler
INNER_SILENCE = 0.0   # teilt Piper einen unserer Sätze selbst (z. B. „„Ja!“ sagt sie.“): natürliche Ränder ≈ 0,4 s
SPEECH_DB = -45.0     # hörbar = lauter als die lauteste Stelle des Satzes minus 45 dB
LEAD, TRAIL = 0.03, 0.05  # so viel Stille bleibt vor dem ersten bzw. nach dem letzten hörbaren Laut eines Satzes
FADE = 0.004          # weiche Kante (Sekunden), wo die Stille eines Satzes abgeschnitten wurde – kein Knacken
GOOGLE_HZ = 24000     # Abtastrate, auf die Googles MP3-Sätze für --zeiten dekodiert werden
SATZ_RE = re.compile(r"(?<=[.!?:])\s+")  # Satzgrenzen wie studio/queue.py und die Animations-Engine
LOUDNORM = "loudnorm=I=-16:TP=-1.5:LRA=11"  # Ziel-Lautheit, etwa wie die Google-Stimme
ENV_NAME = "youtube-agent-skill"  # Cloud-Umgebung, in deren Einstellungen Hosts erlaubt werden
HELPER = Path(__file__).resolve().with_name("piper_sprechen.py")  # läuft im piper-venv
VENV_MARKER = "rryum-piper.txt"  # liegt im venv, sobald die Installation fertig ist


class Parser(argparse.ArgumentParser):
    def format_usage(self) -> str:
        return super().format_usage().replace("usage:", "Aufruf:", 1)

    def format_help(self) -> str:
        text = super().format_help().replace("usage:", "Aufruf:", 1)
        return text.replace("\noptions:\n", "\nOptionen:\n").replace("\noptional arguments:\n", "\nOptionen:\n")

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


# ---------------------------------------------------------------- Auswahl und Sprechtext
CONFIG = Path(__file__).resolve().with_name("config.json")


def voice_setting(path: Path | None = None) -> str:
    """„stimme“ aus studio/config.json: "kostenlos" (Standard) oder "google"."""
    try:
        value = json.loads(Path(path or CONFIG).read_text(encoding="utf-8")).get("stimme", "kostenlos")
    except (OSError, ValueError, AttributeError):
        return "kostenlos"
    return value if value in ("kostenlos", "google") else "kostenlos"


def pause_setting(path: Path | None = None) -> float:
    """„satzpause“ aus studio/config.json: hörbare Stille zwischen zwei Sätzen in Sekunden (sonst 0.4)."""
    try:
        value = json.loads(Path(path or CONFIG).read_text(encoding="utf-8")).get("satzpause", DEFAULT_PAUSE)
    except (OSError, ValueError, AttributeError):
        return DEFAULT_PAUSE
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        return DEFAULT_PAUSE
    return float(value) if math.isfinite(value) and 0 <= value <= MAX_PAUSE else DEFAULT_PAUSE


def choose_engine(engine: str = "auto", environ: dict | None = None, setting: str | None = None) -> str:
    """auto → „google“ nur bei "stimme": "google" in config.json UND gesetztem Schlüssel, sonst „piper“.

    Ein GOOGLE_API_KEY allein (z. B. nur für die YouTube-Trends angelegt) schaltet NICHT auf Google um –
    sonst würde ein Schlüssel ohne Text-to-Speech-Freigabe die Stimme kaputt machen.
    """
    if engine != "auto":
        return engine
    env = os.environ if environ is None else environ
    wants_google = (setting or voice_setting()) == "google"
    return "google" if wants_google and any(env.get(n, "").strip() for n in KEY_VARS) else "piper"


_DIGIT_WORDS = dict(zip("0123456789", ("null", "eins", "zwei", "drei", "vier",
                                        "fünf", "sechs", "sieben", "acht", "neun")))
# Notrufnummern 110, 112 und die 116er-Nummern (116 117, 116 116, 116 111 …) als ganze Zahl.
# Folgt ein großgeschriebenes Wort oder eine Einheit („112 Euro“, „110 km/h“), ist es eine Menge.
_EMERGENCY = re.compile(
    r"(?<![\w.,])(11[02]|116 ?\d{3})(?!\w|[.,]\d)"
    r"(?!\s*(?:[A-ZÄÖÜ%€$°]|(?:km/h|kmh|km|kg|cm|mm|mg|ml|min|mph|mal|m|g|l|h|s)\b))")
_KEYCAP = re.compile("([0-9])\ufe0f?\u20e3")  # Tasten-Emoji 1️⃣ → 1
_EMOJI = re.compile(  # samt Leerraum davor; folgt ein Satzzeichen, verschwindet beides
    "\\s*(?:[#*]\ufe0f?\u20e3"  # Tasten-Emoji #️⃣ *️⃣
    "|[^\\s\\w]\ufe0f"  # Zeichen in Emoji-Darstellung, z. B. ↔️ ©️
    "|[\U0001F000-\U0001FAFF\U000E0020-\U000E007F\u2600-\u27BF\u2B00-\u2BFF"
    "\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE"
    "\u2934\u2935\u3030\u303D\u3297\u3299\u200D\u20E3\ufe0e\ufe0f])+")


def speech_text(text: str) -> str:
    """Text nur fürs Sprechen anpassen (beide Stimmen); die Untertitel bleiben unberührt.

    Notrufnummern als Ziffernfolge („112“ → „eins eins zwei“, sonst „hundertzwölf“),
    Emojis weg (Piper würde „😳“ als „errötetes Gesicht …“ vorlesen), Leerraum vereinheitlicht.
    """
    text = _KEYCAP.sub(r"\1", text)
    text = _EMERGENCY.sub(lambda m: " ".join(_DIGIT_WORDS[c] for c in m.group(1) if c.isdigit()), text)
    text = _EMOJI.sub(lambda m: "" if re.match(r"[.,!?;:…]|$", m.string[m.end():]) else " ", text)
    return " ".join(text.split())


_AUSSPRACHE_WORT = re.compile(r"[^\W\d_]+(?:-[^\W\d_]+)*")  # ein Wort aus Buchstaben (auch mit Bindestrich)
AUSSPRACHE_BEISPIEL = '"aussprache": {"Jack": "Dschäck"}'


def aussprache_lesen(story: object) -> dict[str, str]:
    """Feld "aussprache" der Geschichte, z. B. {"Jack": "Dschäck"}: Wort wie im Text → Schreibweise nur für die
    Stimme. Fehlt das Feld: {}. Falsche Form: ValueError mit deutscher Meldung."""
    wert = story.get("aussprache") if isinstance(story, dict) else None
    if wert is None:
        return {}
    if not isinstance(wert, dict) or not 1 <= len(wert) <= MAX_AUSSPRACHE:
        raise ValueError(f"Das Feld „aussprache“ muss so aussehen: {AUSSPRACHE_BEISPIEL} "
                         f"(1–{MAX_AUSSPRACHE} Wörter).")
    ergebnis = {}
    for wort, laut in wert.items():
        laut = " ".join(laut.split()) if isinstance(laut, str) else ""
        if not _AUSSPRACHE_WORT.fullmatch(wort) or not laut or len(laut) > 60 or re.search(r"\d", laut):
            raise ValueError(f"„aussprache“: {json.dumps({wort: wert[wort]}, ensure_ascii=False)} geht nicht – "
                             "links ein Wort aus dem Text, rechts die Schreibweise für die Stimme (nur Buchstaben, "
                             f"z. B. {AUSSPRACHE_BEISPIEL}).")
        ergebnis[wort] = laut
    return ergebnis


def aussprechen(text: str, aussprache: dict[str, str] | None) -> str:
    """Wörter aus "aussprache" nur fürs Sprechen ersetzen: ganzes Wort, groß/klein wie geschrieben, auch mit
    Genitiv-s („Jacks“ → „Dschäcks“); „Jacke“ oder „Jacky“ bleiben, wie sie sind."""
    for wort in sorted(aussprache or {}, key=len, reverse=True):
        laut = aussprache[wort]
        text = re.sub(rf"(?<![\w-]){re.escape(wort)}(?=s?(?![\w-]))", lambda _m, laut=laut: laut, text)
    return text


# ---------------------------------------------------------------- kostenlose Stimme (Piper)
class PiperError(Exception):
    """Fehler der kostenlosen Stimme; der Text ist die deutsche Meldung (ohne Geheimnisse)."""


class _Transient(Exception):
    """Vorübergehende Störung beim Laden – ein neuer Versuch lohnt sich."""

    def __init__(self, message: str, host: str = "") -> None:
        super().__init__(message)
        self.host = host


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):  # noqa: D102
        return None  # Weiterleitungen folgt _open selbst, damit es den Host kennt


def cache_dir() -> Path:
    """Ablage außerhalb des Repositorys: ~/.cache/rryum/ (Stimme + piper-venv)."""
    return Path.home() / ".cache" / "rryum"


def venv_python(venv: Path) -> Path:
    return venv / ("Scripts/python.exe" if os.name == "nt" else "bin/python")


def blocked(hosts: list[str], detail: str) -> PiperError:
    names = " und ".join(hosts)
    return PiperError(
        f"Die Verbindung zu {names} ist gesperrt ({detail}). {names} "
        f"{'muss' if len(hosts) == 1 else 'müssen'} in den Einstellungen der Cloud-Umgebung "
        f"„{ENV_NAME}“ erlaubt sein (Netzwerkzugriff → erlaubte Hosts); danach neu starten.")


def _short(url: str) -> str:
    return url.split("?", 1)[0]


def _redact(text: str) -> str:
    return re.sub(r"(://)[^/\s@]+@", r"\1***@", text)  # Zugangsdaten in URLs nie zeigen


def _tail(text: str, lines: int = 12) -> str:
    rows = [r for r in _redact(text or "").splitlines() if r.strip()]
    return "\n".join(rows[-lines:]) or "(keine Ausgabe)"


def _run(cmd: list[str], timeout: float, stdin: str | None = None) -> subprocess.CompletedProcess:
    try:  # ohne Text: stdin zu, sonst liest ffmpeg die Eingabe des Aufrufers mit (z. B. „while read“)
        return subprocess.run(cmd, input=stdin, stdin=subprocess.DEVNULL if stdin is None else None,
                              capture_output=True, text=True, encoding="utf-8", errors="replace",
                              timeout=timeout)
    except subprocess.TimeoutExpired:
        raise PiperError(f"{Path(cmd[0]).name} hat nach {timeout:.0f} s nicht geantwortet "
                         "und wurde abgebrochen.") from None
    except OSError as e:
        raise PiperError(f"{cmd[0]} lässt sich nicht starten ({e}).") from None


def _remove(path: Path) -> None:
    try:
        if path.is_dir() and not path.is_symlink():
            shutil.rmtree(path)
        elif path.exists() or path.is_symlink():
            path.unlink()
    except OSError as e:
        raise PiperError(f"{path} lässt sich nicht löschen ({e}).") from None


def _open(url: str, timeout: float = 60):
    """Öffnet url und folgt Weiterleitungen selbst, damit Fehler den richtigen Host nennen."""
    opener = urllib.request.build_opener(_NoRedirect)
    for _ in range(6):
        host = urllib.parse.urlsplit(url).hostname or url
        try:
            return opener.open(urllib.request.Request(url), timeout=timeout), host
        except urllib.error.HTTPError as e:
            location = e.headers.get("Location") if e.code in (301, 302, 303, 307, 308) else None
            e.close()
            if location:
                url = urllib.parse.urljoin(url, location)
                continue
            if e.code in (403, 407):
                raise blocked([host], f"HTTP {e.code}") from None
            if e.code in (408, 429) or e.code >= 500:
                raise _Transient(f"{host} antwortet mit HTTP {e.code}", host) from None
            raise PiperError(f"{host} meldet HTTP {e.code} für {_short(url)}.") from None
        except urllib.error.URLError as e:
            reason = str(e.reason)
            m = re.search(r"Tunnel connection failed: (\d{3})", reason)
            if m and m.group(1) in ("403", "407"):
                raise blocked([host], f"Netzwerk-Sperre, Proxy meldet HTTP {m.group(1)}") from None
            raise _Transient(f"keine Verbindung zu {host} ({reason})", host) from None
        except (OSError, http.client.HTTPException) as e:  # Timeout, Verbindungsabbruch
            raise _Transient(f"Verbindung zu {host} gestört ({e})", host) from None
    raise PiperError(f"Zu viele Weiterleitungen beim Laden von {_short(url)}.")


def _download(url: str, part: Path, size: int, sha256: str) -> None:
    """Lädt url nach part und prüft Größe und SHA-256 (_Transient bei Abbruch oder Fehler)."""
    resp, host = _open(url)
    with resp:
        length = resp.headers.get("Content-Length")
        if length and length.isdigit() and int(length) != size:
            raise _Transient(f"{host} liefert {int(length)} statt {size} Bytes", host)
        digest, done, shown = hashlib.sha256(), 0, 0
        with open(part, "wb") as f:
            while True:
                try:
                    chunk = resp.read(1 << 20)
                except (OSError, http.client.HTTPException) as e:
                    raise _Transient(f"Download von {host} abgebrochen ({e!r})", host) from None
                if not chunk:
                    break
                done += len(chunk)
                if done > size:
                    raise _Transient(f"{host} liefert mehr als die erwarteten {size} Bytes", host)
                digest.update(chunk)
                f.write(chunk)
                if size >= 10_000_000 and done * 4 // size > shown:  # 25 %, 50 %, 75 %, 100 %
                    shown = done * 4 // size
                    print(f" {shown * 25} %", end="", flush=True)
    if done != size:
        raise _Transient(f"Download unvollständig ({done} von {size} Bytes)", host)
    if digest.hexdigest() != sha256:
        raise _Transient("Prüfsumme (SHA-256) stimmt nicht – Datei beschädigt", host)


def _sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with open(path, "rb") as f:
        for block in iter(lambda: f.read(1 << 20), b""):
            digest.update(block)
    return digest.hexdigest()


def fetch(name: str, folder: Path) -> Path:
    """Holt eine Stimmen-Datei nach folder (Temp-Datei + Umbenennen), geprüft; 2 Wiederholungen."""
    size, sha256 = PIPER_FILES[name]
    dest = folder / name
    for old in folder.glob(f"{name}.*.part"):  # Reste abgebrochener Läufe (auch wenn dest schon da ist)
        try:
            if time.time() - old.stat().st_mtime > 600:
                old.unlink()
        except OSError:
            pass
    if dest.is_file():
        if dest.stat().st_size == size and _sha256_file(dest) == sha256:
            return dest
        print(f"{name} ist unvollständig oder beschädigt – wird neu geladen.", flush=True)
        _remove(dest)
    folder.mkdir(parents=True, exist_ok=True)
    url = PIPER_URL + name
    shown = f"{size / 1e6:.0f} MB" if size >= 1e6 else f"{max(round(size / 1000), 1)} KB"
    for attempt in range(len(RETRY_WAITS) + 1):
        part = folder / f"{name}.{os.getpid()}.part"
        print(f"Lade {name} ({shown}) …", end="", flush=True)
        try:
            try:
                _download(url, part, size, sha256)
            finally:
                print(flush=True)  # Zeile (mit Prozent-Anzeige) abschließen
            os.replace(part, dest)
            return dest
        except _Transient as e:
            part.unlink(missing_ok=True)
            if attempt == len(RETRY_WAITS):
                host = e.host or urllib.parse.urlsplit(url).hostname
                raise PiperError(
                    f"Die Stimme ({name}) ließ sich nach {attempt + 1} Versuchen nicht laden: {e}.\n"
                    f"Tipp: Bleibt das so, prüfe, ob {host} in den Einstellungen der Cloud-Umgebung "
                    f"„{ENV_NAME}“ erlaubt ist (Netzwerkzugriff → erlaubte Hosts).") from None
            print(f"{e} – neuer Versuch in {RETRY_WAITS[attempt]} s …", file=sys.stderr, flush=True)
            time.sleep(RETRY_WAITS[attempt])
        except BaseException:
            part.unlink(missing_ok=True)
            raise
    raise AssertionError("unreachable")


def ensure_voice() -> Path:
    """Stimme in ~/.cache/rryum/ bereitstellen; gibt den Pfad der .onnx zurück."""
    folder = cache_dir()
    for name in PIPER_FILES:
        fetch(name, folder)
    return folder / f"{PIPER_VOICE}.onnx"


def venv_problem(venv: Path) -> str | None:
    """None = die Python-Umgebung mit piper-tts ist in Ordnung, sonst der Grund."""
    py = venv_python(venv)
    if not py.exists():
        return "Python fehlt"
    try:
        complete = (venv / VENV_MARKER).read_text(encoding="utf-8").strip() == f"piper-tts=={PIPER_VERSION}"
    except OSError:
        complete = False
    if not complete:
        return "Installation nicht abgeschlossen"
    try:
        r = _run([str(py), "-I", str(HELPER), "--check"], timeout=300)
    except PiperError as e:  # Python startet nicht (kaputte Datei, falsche Architektur) oder hängt
        return str(e)
    if r.returncode != 0:
        reason = _tail(r.stderr, 1)
        return reason if reason.startswith("piper-tts") else f"piper-tts lässt sich nicht laden: {reason}"
    try:
        version = json.loads(r.stdout.strip().splitlines()[-1]).get("piper_tts")
    except (ValueError, IndexError, AttributeError):
        return "die Prüfung lieferte keine Antwort"
    if version != PIPER_VERSION:
        return f"piper-tts {version} statt {PIPER_VERSION}"
    return None


def pip_problem(output: str) -> str:
    """Deutsche Meldung zu einem fehlgeschlagenen pip install."""
    out = _redact(output)
    hosts = sorted(set(re.findall(r"https?://([A-Za-z0-9.-]+)", out)) & {"pypi.org", "files.pythonhosted.org"})
    m = re.search(r"Tunnel connection failed: (403|407)", out)
    if m:
        return str(blocked(hosts or ["pypi.org", "files.pythonhosted.org"],
                           f"Netzwerk-Sperre, Proxy meldet HTTP {m.group(1)}"))
    if re.search(r"NewConnectionError|ConnectTimeout|ProxyError|Max retries exceeded|"
                 r"Name or service not known|Temporary failure in name resolution", out):
        return (f"pip erreicht PyPI nicht (Netzwerk):\n{_tail(out, 6)}\nTipp: pypi.org und "
                f"files.pythonhosted.org müssen in den Einstellungen der Cloud-Umgebung „{ENV_NAME}“ "
                "erlaubt sein (Netzwerkzugriff → erlaubte Hosts oder Paket-Registries).")
    if "No matching distribution" in out or "Could not find a version" in out:
        return (f"piper-tts {PIPER_VERSION} gibt es für dieses System nicht als fertiges Paket "
                f"(Python {platform.python_version()}, {platform.machine()}):\n{_tail(out, 6)}")
    return f"pip konnte piper-tts {PIPER_VERSION} nicht installieren:\n{_tail(out)}"


def build_venv(venv: Path) -> None:
    """Neue Python-Umgebung mit piper-tts (nie ins System-Python installieren)."""
    venv.parent.mkdir(parents=True, exist_ok=True)
    r = _run([sys.executable, "-m", "venv", str(venv)], timeout=600)
    if r.returncode != 0:
        shutil.rmtree(venv, ignore_errors=True)
        raise PiperError("Eine eigene Python-Umgebung ließ sich nicht anlegen (python3 -m venv):\n"
                         f"{_tail(r.stderr or r.stdout, 6)}\n"
                         "Auf Debian/Ubuntu fehlt dann meist das Paket python3-venv "
                         "(apt-get install -y python3-venv).")
    print(f"Installiere piper-tts {PIPER_VERSION} (einmalig, 1–3 Minuten) …", flush=True)
    r = _run([str(venv_python(venv)), "-m", "pip", "install", "--disable-pip-version-check", "--no-input",
              "--only-binary=:all:", f"piper-tts=={PIPER_VERSION}"], timeout=1800)
    if r.returncode != 0:
        raise PiperError(pip_problem(r.stdout + "\n" + r.stderr))
    (venv / VENV_MARKER).write_text(f"piper-tts=={PIPER_VERSION}\n", encoding="utf-8")


def ensure_venv() -> Path:
    """Python mit piper-tts bereitstellen; eine kaputte oder halbe Umgebung wird einmal neu gebaut."""
    venv = cache_dir() / "piper-venv"
    if venv.exists() or venv.is_symlink():
        problem = venv_problem(venv)
        if problem is None:
            return venv_python(venv)
        print(f"Die Python-Umgebung der kostenlosen Stimme ist kaputt ({problem}) – "
              "sie wird neu gebaut …", flush=True)
        _remove(venv)
    else:
        print(f"Richte die kostenlose Stimme ein (einmalig): {venv}", flush=True)
    build_venv(venv)
    problem = venv_problem(venv)
    if problem:
        raise PiperError(f"Die Python-Umgebung {venv} ist auch nach dem Neubau nicht nutzbar: {problem}")
    return venv_python(venv)


def loudness(path: Path) -> dict | None:
    """Messwerte von ffmpeg loudnorm (1. Durchgang) oder None (z. B. bei Stille)."""
    r = _run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-af",
              LOUDNORM + ":print_format=json", "-f", "null", "-"], timeout=600)
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", r.stderr)
    if r.returncode != 0 or not m:
        return None
    try:
        data = json.loads(m.group())
        values = {k: float(data[f"input_{k}"]) for k in ("i", "tp", "lra", "thresh")}
        values["offset"] = float(data["target_offset"])
    except (ValueError, KeyError, TypeError):
        return None
    return values if all(math.isfinite(v) for v in values.values()) else None


def integrated_loudness(path: Path) -> float | None:
    """Integrierte Lautheit in LUFS (ffmpeg ebur128) oder None, wenn nicht messbar."""
    r = _run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-af", "ebur128", "-f", "null", "-"],
             timeout=600)
    found = re.findall(r"\bI:\s+(-?\d+(?:\.\d+)?) LUFS", r.stderr)
    return float(found[-1]) if r.returncode == 0 and found else None


def _ffmpeg(args: list[str]) -> None:
    r = _run(["ffmpeg", "-y", "-v", "error", *args], timeout=600)
    if r.returncode != 0:
        raise PiperError(f"ffmpeg konnte die Stimme nicht verarbeiten:\n{_tail(r.stderr, 6)}")


def finish_audio(raw: Path, out: Path) -> None:
    """Lautheit angleichen (2 Durchgänge loudnorm) und als MP3 oder – bei .wav – als WAV speichern."""
    m = loudness(raw)
    af = LOUDNORM
    if m:
        af += (f":measured_I={m['i']}:measured_TP={m['tp']}:measured_LRA={m['lra']}"
               f":measured_thresh={m['thresh']}:offset={m['offset']}:linear=true")
    norm = raw.with_name(raw.stem + "-laut.wav")
    _ffmpeg(["-i", str(raw), "-af", af, "-ar", "44100", "-ac", "1", "-c:a", "pcm_f32le", str(norm)])
    try:
        out.parent.mkdir(parents=True, exist_ok=True)
    except OSError as e:
        raise PiperError(f"Ordner {out.parent} lässt sich nicht anlegen ({e}).") from None
    tmp = out.with_name(out.name + ".teil")
    try:
        if out.suffix.lower() == ".wav":
            _ffmpeg(["-i", str(norm), "-map_metadata", "-1", "-c:a", "pcm_s16le", "-f", "wav", str(tmp)])
        else:
            mp3 = ["-map_metadata", "-1", "-c:a", "libmp3lame", "-b:a", "128k", "-f", "mp3", str(tmp)]
            _ffmpeg(["-i", str(norm), *mp3])
            want, got = integrated_loudness(norm), integrated_loudness(tmp)
            if want is not None and got is not None and 0.15 < abs(want - got) < 3:
                # LAME (CBR) macht die Stimme messbar leiser (~0,4 dB) – einmal ausgleichen
                _ffmpeg(["-i", str(norm), "-af", f"volume={want - got:.2f}dB", *mp3])
        if not tmp.is_file() or tmp.stat().st_size == 0:
            raise PiperError(f"ffmpeg hat keine Audiodaten nach {out} geschrieben.")
        os.replace(tmp, out)
    finally:
        tmp.unlink(missing_ok=True)


# ---------------------------------------------------------------- Satz für Satz: Pausen und Satzzeiten
def split_sentences(text: str) -> list[str]:
    """Sätze wie studio/queue.py und die Engine (re.split(r"(?<=[.!?:])\\s+", text)), Leerraum vereinheitlicht."""
    return [" ".join(part.split()) for part in SATZ_RE.split(str(text or "").strip()) if part.strip()]


def voice_sentences(text: str, aussprache: dict[str, str] | None = None) -> list[tuple[str, str]]:
    """Je Satz (Text wie in der Geschichte, Text wie gesprochen) – speech_text() und das Feld "aussprache" der
    Geschichte wirken Satz für Satz, nur auf den gesprochenen Text."""
    return [(sentence, aussprechen(speech_text(sentence), aussprache)) for sentence in split_sentences(text)]


def _samples(pcm: bytes) -> array.array:
    values = array.array("h")
    values.frombytes(pcm[:len(pcm) // 2 * 2])
    if sys.byteorder == "big":
        values.byteswap()  # WAV-Daten sind immer Little-Endian
    return values


def _faded(pcm: bytes, fade_in: int, fade_out: int) -> bytes:
    """Blendet die ersten fade_in und die letzten fade_out Abtastwerte linear ein bzw. aus."""
    if not (fade_in or fade_out):
        return pcm
    values = _samples(pcm)
    n = len(values)
    for i in range(min(fade_in, n)):
        values[i] = int(values[i] * (i + 1) / (fade_in + 1))
    for i in range(min(fade_out, n)):
        values[n - 1 - i] = int(values[n - 1 - i] * (i + 1) / (fade_out + 1))
    if sys.byteorder == "big":
        values.byteswap()
    return values.tobytes()


def speech_bounds(pcm: bytes) -> tuple[int, int] | None:
    """(erster hörbarer Abtastwert, letzter + 1) eines Satzes (16 Bit, mono) – None, wenn er stumm ist.

    Hörbar heißt: lauter als die lauteste Stelle dieses Satzes minus 45 dB (Piper und Google haben vor und
    nach jedem Satz rund 0,15–0,25 s fast völlige Stille, ca. −60 dB).
    """
    values = _samples(pcm)
    if not values:
        return None
    peak = max(max(values), -min(values))
    if peak <= 0:
        return None
    limit = max(peak * 10 ** (SPEECH_DB / 20), 8)
    first = next(i for i, v in enumerate(values) if abs(v) >= limit)
    last = next(i for i in range(len(values) - 1, -1, -1) if abs(values[i]) >= limit)
    return first, last + 1


def assemble(chunks: list, sample_rate: int, pause: float) -> tuple[bytes, list[tuple[int, int]]]:
    """Setzt die Sätze (16 Bit, mono, je bytes oder None) zusammen.

    Vor dem ersten hörbaren Laut eines Satzes bleiben LEAD, nach dem letzten TRAIL Sekunden Stille; zwischen
    dem letzten Laut eines Satzes und dem ersten des nächsten liegen genau `pause` Sekunden (mindestens
    LEAD + TRAIL). Gibt das Audio und je Satz (Anfang, Ende) in Abtastwerten zurück; ein stummer oder
    leerer Satz bekommt die Länge 0 an der Stelle, an der der vorige endet.
    """
    lead, trail, gap = round(LEAD * sample_rate), round(TRAIL * sample_rate), round(pause * sample_rate)
    fade = round(FADE * sample_rate)
    out = bytearray()
    spans: list[tuple[int, int]] = []
    last_end = None
    for pcm in chunks:
        bounds = speech_bounds(pcm) if pcm else None
        if bounds is None:
            at = last_end if last_end is not None else 0
            spans.append((at, at))
            continue
        on, off = bounds
        total = len(pcm) // 2
        begin, stop = max(0, on - lead), min(total, off + trail)
        if last_end is not None:
            have = len(out) // 2 - last_end + (on - begin)  # Stille, die schon da ist
            out += bytes(2 * max(0, gap - have))
        start = len(out) // 2 + (on - begin)
        out += _faded(pcm[2 * begin:2 * stop], min(fade, on - begin) if begin > 0 else 0,
                      min(fade, stop - off) if stop < total else 0)
        last_end = start + (off - on)
        spans.append((start, last_end))
    return bytes(out), spans


def read_wav(path: Path, sample_rate: int | None = None) -> bytes:
    """Abtastwerte einer WAV (16 Bit, mono) – andere Formate sind ein Fehler."""
    try:
        with wave.open(str(path), "rb") as w:
            if w.getnchannels() != 1 or w.getsampwidth() != 2 or (sample_rate and w.getframerate() != sample_rate):
                raise PiperError(f"{path.name} hat ein unerwartetes Format ({w.getnchannels()} Kanäle, "
                                 f"{8 * w.getsampwidth()} Bit, {w.getframerate()} Hz).")
            return w.readframes(w.getnframes())
    except (OSError, EOFError, wave.Error) as e:
        raise PiperError(f"{path.name} ist keine lesbare WAV-Datei ({e}).") from None


def write_wav(path: Path, pcm: bytes, sample_rate: int) -> None:
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sample_rate)
        w.writeframes(pcm)


def audio_seconds(path: Path) -> float:
    """Länge einer Audiodatei genau so, wie make_video.py sie misst (audio_length): Kopf-Angabe von ffprobe
    oder – falls größer – Ende des letzten Pakets. Bei MP3 gehören ~0,03–0,05 s Codec-Rand dazu."""
    r = _run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
             timeout=120)
    try:
        seconds = float(r.stdout.strip())
    except ValueError:
        raise PiperError(f"Die Länge von {path} ist nicht lesbar:\n{_tail(r.stderr, 3)}") from None
    r = _run(["ffprobe", "-v", "error", "-select_streams", "a:0", "-show_entries", "packet=pts_time,duration_time",
              "-of", "csv=p=0", str(path)], timeout=120)
    for line in r.stdout.split():
        try:
            pts, dur = line.split(",")[:2]
            seconds = max(seconds, float(pts) + float(dur))
        except ValueError:
            continue
    return seconds


def synth_piper(sentences: list[str], rate: float) -> tuple[list[bytes], int]:
    """Spricht jeden Satz einzeln mit Piper (ein Aufruf, Stimme einmal geladen): (Audio je Satz, Abtastrate)."""
    if not HELPER.is_file():
        raise PiperError(f"Das Hilfsskript {HELPER} fehlt (gehört zum Repository).")
    py = ensure_venv()
    model = ensure_voice()
    with tempfile.TemporaryDirectory(prefix="tts-piper-") as tmp:
        r = _run([str(py), "-I", str(HELPER), "--model", str(model), "--saetze", "--ordner", tmp,
                  "--length-scale", f"{1 / rate:.4f}", "--sentence-silence", f"{INNER_SILENCE}"],
                 timeout=1800, stdin=json.dumps(sentences, ensure_ascii=False))
        if r.returncode != 0:
            raise PiperError(f"Piper konnte den Text nicht sprechen:\n{_tail(r.stderr, 6)}")
        try:
            info = json.loads(r.stdout.strip().splitlines()[-1])
            names = [Path(str(item["datei"])).name for item in info["saetze"]]
            sample_rate = int(info["abtastrate"])
        except (ValueError, IndexError, KeyError, TypeError):
            raise PiperError(f"Piper hat keine verständliche Antwort geliefert:\n{_tail(r.stdout, 3)}") from None
        if len(names) != len(sentences) or sample_rate <= 0:
            raise PiperError(f"Piper hat {len(names)} statt {len(sentences)} Sätze geliefert.")
        return [read_wav(Path(tmp) / name, sample_rate) for name in names], sample_rate


def synth_google(sentences: list[str], voice: str, rate: float) -> tuple[list[bytes], int]:
    """Eine Google-Anfrage pro Satz; jedes MP3 wird zu 16 Bit mono (GOOGLE_HZ) dekodiert."""
    out = []
    with tempfile.TemporaryDirectory(prefix="tts-google-") as tmp:
        for i, sentence in enumerate(sentences, 1):
            audio = synthesize(sentence, voice, rate)
            if not audio:
                raise PiperError(f"Google hat für Satz {i} keine Audiodaten geliefert.")
            src, dst = Path(tmp) / f"satz-{i:03d}.mp3", Path(tmp) / f"satz-{i:03d}.wav"
            src.write_bytes(audio)
            _ffmpeg(["-i", str(src), "-ac", "1", "-ar", str(GOOGLE_HZ), "-c:a", "pcm_s16le", "-f", "wav", str(dst)])
            out.append(read_wav(dst, GOOGLE_HZ))
    return out, GOOGLE_HZ


def make_voice(sentences: list[tuple[str, str]], out: Path, *, engine: str = "piper", rate: float = 1.1,
               voice: str = DEFAULT_VOICE, pause: float | None = None) -> dict:
    """Spricht die Sätze (Text, Sprechtext) einzeln, setzt sie mit der Satzpause zusammen, gleicht die Lautheit
    an und speichert out (MP3, bei .wav WAV). Gibt die Satzzeiten zurück, gemessen am fertigen Audio:
    {"saetze": [{"nr", "text", "start", "ende"}], "dauer"} – dauer = Länge von out (wie make_video.py)."""
    for tool in ("ffmpeg", "ffprobe"):
        if not shutil.which(tool):
            raise PiperError(f"{tool} ist nicht installiert (z. B. apt-get install -y ffmpeg); die Stimme braucht "
                             "es für Satzpausen, Lautstärke und MP3.")
    pause = pause_setting() if pause is None else pause
    spoken = [said for _, said in sentences]
    todo = [said for said in spoken if said]
    if not todo:
        raise PiperError("Es gibt keinen Sprechtext (nur Leerzeichen oder Emojis?).")
    if engine == "google":
        pcm, sample_rate = synth_google(todo, voice, rate)
    else:
        pcm, sample_rate = synth_piper(todo, rate)
    chunks = iter(pcm)
    audio, spans = assemble([next(chunks) if said else None for said in spoken], sample_rate, pause)
    if not audio:
        raise PiperError("Die Stimme hat nur Stille erzeugt.")
    with tempfile.TemporaryDirectory(prefix="tts-stimme-") as tmp:
        raw = Path(tmp) / "roh.wav"
        write_wav(raw, audio, sample_rate)
        finish_audio(raw, out)
    return {"saetze": [{"nr": i, "text": text, "start": round(a / sample_rate, 3), "ende": round(b / sample_rate, 3)}
                       for i, ((text, _), (a, b)) in enumerate(zip(sentences, spans), 1)],
            "dauer": round(audio_seconds(out), 3)}


def write_timings(path: Path, timings: dict) -> None:
    """Satzzeiten als JSON speichern (erst Temp-Datei, dann umbenennen – nie eine halbe Datei)."""
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".teil")
    try:
        tmp.write_text(json.dumps(timings, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        os.replace(tmp, path)
    finally:
        tmp.unlink(missing_ok=True)


def piper_to_file(text: str, rate: float, out: Path, pause: float | None = None) -> float:
    """Spricht text (schon Sprechtext) mit Piper nach out (MP3, bei .wav WAV) – Satz für Satz mit der Satzpause
    (Standard: config.json); gibt die Länge in Sekunden zurück."""
    return make_voice([(sentence, sentence) for sentence in split_sentences(text)], out, engine="piper",
                      rate=rate, pause=pause)["dauer"]


def piper_or_fail(text: str, rate: float, out: Path) -> float:
    try:
        return piper_to_file(text, rate, out)
    except PiperError as e:
        fail(str(e))
    except OSError as e:  # z. B. Platte voll, keine Schreibrechte im Cache
        fail(f"Dateifehler bei der kostenlosen Stimme: {e}")
    return 0.0


def voice_or_fail(sentences: list[tuple[str, str]], out: Path, **kwargs) -> dict:
    try:
        return make_voice(sentences, out, **kwargs)
    except PiperError as e:
        fail(str(e))
    except OSError as e:  # z. B. Platte voll, keine Schreibrechte
        fail(f"Dateifehler bei der Stimme: {e}")
    return {}


def list_piper_voice() -> None:
    print(f"1 kostenlose deutsche Stimme (Piper {PIPER_VERSION}, offline):")
    print(f"  {PIPER_VOICE:<34} {'männlich':<9} 22050 Hz  <- Standard")
    print("Google-Stimmen (brauchen GOOGLE_API_KEY): python3 studio/tts.py --engine google --list-voices")


def prepare(engine: str, voice: str) -> None:
    """--vorbereiten: kostenlose Stimme installieren, laden und mit einem Testsatz prüfen."""
    if engine == "google":
        api_key()
        print(f"Stimme: Google {voice} – nichts vorzubereiten ({key_var()} ist gesetzt).")
        return
    print(f"Stimme: kostenlos (Piper, {PIPER_LABEL})", flush=True)
    with tempfile.TemporaryDirectory(prefix="tts-test-") as tmp:
        seconds = piper_or_fail("Die kostenlose Stimme ist bereit.", 1.1, Path(tmp) / "test.mp3")
    print(f"Bereit: Piper {PIPER_VERSION} mit {PIPER_VOICE} (Testsatz {seconds:.1f} s, "
          f"Ablage {cache_dir()}).")


def main() -> None:
    ap = Parser(description="Erzeugt die deutsche Stimme (MP3) – kostenlos mit Piper oder mit "
                            "Google Cloud Text-to-Speech – und auf Wunsch die echten Satzzeiten (--zeiten).",
                formatter_class=argparse.RawDescriptionHelpFormatter, add_help=False,
                epilog="--engine auto: kostenlos Piper; Google nur mit \"stimme\": \"google\" in "
                       "studio/config.json UND GOOGLE_API_KEY.\n"
                       "Satz für Satz gesprochen; zwischen zwei Sätzen genau die Satzpause (--pause, Standard\n"
                       "\"satzpause\" aus studio/config.json). --zeiten speichert die gemessenen Satzzeiten:\n"
                       "  {\"saetze\": [{\"nr\": 1, \"text\": \"…\", \"start\": 0.03, \"ende\": 2.41}, …], "
                       "\"dauer\": 38.2}\n"
                       "Piper lädt einmalig piper-tts 1.9.2 (eigene Python-Umgebung) und die Stimme "
                       "de_DE-thorsten-medium\n(63 MB, SHA-256 geprüft) nach ~/.cache/rryum/ – nie ins "
                       "Repository. Danach offline. Braucht ffmpeg.\n"
                       "Gesprochen: Notrufnummern als Ziffern („112“ → „eins eins zwei“), ohne Emojis;\n"
                       "Feld \"aussprache\" der Geschichte, z. B. {\"Jack\": \"Dschäck\"}, gilt nur für die "
                       "Stimme (Untertitel bleiben \"Jack\").\n"
                       "Lizenzen: Piper (GPL-3.0) wird nur installiert und ausgeführt, nicht mitgeliefert;\n"
                       "Stimme thorsten-medium: Datensatz und Basismodell CC0.")
    ap.add_argument("-h", "--help", action="help", help="diese Hilfe anzeigen und beenden")
    ap.add_argument("--story", type=Path, help="Story-JSON mit dem Sprechtext im Feld „text“")
    ap.add_argument("--out", type=Path, help="Ziel-Datei, z. B. work/001.mp3 (.wav = WAV)")
    ap.add_argument("--zeiten", type=Path, metavar="DATEI",
                    help="zusätzlich die echten Satzzeiten als JSON speichern, z. B. work/001-zeiten.json "
                         "(für die Animation und die Ein-Wort-Untertitel von make_video.py)")
    ap.add_argument("--pause", type=float, metavar="S",
                    help=f"hörbare Pause zwischen zwei Sätzen in Sekunden, 0–{MAX_PAUSE:g} (Standard: "
                         f"\"satzpause\" aus studio/config.json, sonst {DEFAULT_PAUSE})")
    ap.add_argument("--engine", choices=ENGINES, default="auto",
                    help="auto (Standard): kostenlos (Piper); Google nur mit \"stimme\": \"google\" in config.json")
    ap.add_argument("--voice", default=DEFAULT_VOICE,
                    help=f"Google-Stimme (Standard: {DEFAULT_VOICE}); Piper hat nur {PIPER_LABEL}")
    ap.add_argument("--rate", type=float, default=1.1, help="Sprechtempo 0.25–4.0 (Standard: 1.1)")
    ap.add_argument("--vorbereiten", action="store_true",
                    help="kostenlose Stimme einrichten + Testsatz, dann beenden (Exit 0 = bereit, 1 = Fehler)")
    ap.add_argument("--list-voices", action="store_true", help="deutsche Stimmen anzeigen und beenden")
    a = ap.parse_args()
    engine = choose_engine(a.engine)

    if a.vorbereiten:
        if a.story or a.out:
            print("Hinweis: --vorbereiten richtet nur ein; --story/--out werden ignoriert.", file=sys.stderr)
        prepare(engine, a.voice)
        return
    if a.list_voices:
        if engine == "google":
            list_voices()
        else:
            list_piper_voice()
        return
    if a.story is None or a.out is None:
        ap.error("--story und --out sind nötig (oder --vorbereiten bzw. --list-voices).")
    if not 0.25 <= a.rate <= 4.0:
        ap.error("--rate muss zwischen 0.25 und 4.0 liegen.")
    if a.pause is not None and not (math.isfinite(a.pause) and 0 <= a.pause <= MAX_PAUSE):
        ap.error(f"--pause muss zwischen 0 und {MAX_PAUSE:g} Sekunden liegen.")
    if a.zeiten is not None and a.zeiten.resolve() == a.out.resolve():
        ap.error("--zeiten und --out müssen verschiedene Dateien sein.")
    if engine == "google":
        api_key()  # früh prüfen, bevor irgendetwas anderes passiert
    try:
        story = json.loads(a.story.read_text(encoding="utf-8"))
    except FileNotFoundError:
        fail(f"Story {a.story} nicht gefunden.")
    except ValueError as e:
        fail(f"Story {a.story} ist kein gültiges JSON ({e}).")
    text = story.get("text") if isinstance(story, dict) else ""
    text = text.strip() if isinstance(text, str) else ""  # z. B. "text": null → Meldung statt Absturz
    try:
        aussprache = aussprache_lesen(story)  # z. B. {"Jack": "Dschäck"} – nur für die Stimme
    except ValueError as e:
        fail(f"Story {a.story}: {e}")
    # nur fürs Sprechen; die Untertitel nimmt make_video.py aus dem Story-Text (über die Satzzeiten)
    spoken = aussprechen(speech_text(text), aussprache)
    if not spoken:
        fail(f"Story {a.story} hat keinen Sprechtext im Feld „text“.")
    if aussprache:
        print("Aussprache nur für die Stimme: " + ", ".join(f"{wort} → {laut}" for wort, laut in aussprache.items()))
        for wort, laut in aussprache.items():
            if aussprechen(text, {wort: laut}) == text:
                print(f"Hinweis: „{wort}“ aus „aussprache“ kommt im Text nicht vor.", file=sys.stderr)

    if engine == "google" and a.zeiten is None:  # wie bisher: Googles MP3 unverändert, Pausen von Google
        if a.pause is not None:
            print("Hinweis: --pause gilt bei Google nur zusammen mit --zeiten; ohne --zeiten setzt Google die "
                  "Pausen selbst.", file=sys.stderr)
        print(f"Stimme: Google {a.voice}", flush=True)
        audio = synthesize(spoken, a.voice, a.rate)
        if not audio:
            fail("Google hat keine Audiodaten geliefert.")
        a.out.parent.mkdir(parents=True, exist_ok=True)
        a.out.write_bytes(audio)
        print(f"Stimme gespeichert: {a.out} ({len(audio) // 1024} KB, Stimme {a.voice}, Tempo {a.rate})")
        return

    pause = pause_setting() if a.pause is None else a.pause
    if engine == "piper":
        if a.voice not in (DEFAULT_VOICE, PIPER_VOICE, PIPER_LABEL):
            print(f"Hinweis: --voice {a.voice} gilt nur für Google; die kostenlose Stimme ist {PIPER_LABEL}.",
                  file=sys.stderr)
        label = PIPER_LABEL
        print(f"Stimme: kostenlos (Piper, {PIPER_LABEL})", flush=True)
    else:
        label = a.voice
        print(f"Stimme: Google {a.voice} (eine Anfrage pro Satz, für die Satzzeiten)", flush=True)
    sentences = voice_sentences(text, aussprache)
    timings = voice_or_fail(sentences, a.out, engine=engine, rate=a.rate, voice=a.voice, pause=pause)
    print(f"Stimme gespeichert: {a.out} ({a.out.stat().st_size // 1024} KB, {timings['dauer']:.1f} s, "
          f"Stimme {label}, Tempo {a.rate}, Satzpause {pause:.2f} s)")
    if a.zeiten is not None:
        try:
            write_timings(a.zeiten, timings)
        except OSError as e:
            fail(f"Die Satzzeiten lassen sich nicht nach {a.zeiten} schreiben ({e}).")
        last = timings["saetze"][-1]["ende"] if timings["saetze"] else 0.0
        print(f"Satzzeiten gespeichert: {a.zeiten} ({len(timings['saetze'])} Sätze, Sprache bis {last:.2f} s, "
              f"Datei {timings['dauer']:.2f} s)")


if __name__ == "__main__":
    main()
