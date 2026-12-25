#!/usr/bin/env python3
"""Erzeugt die Erzählstimme: deutsch kostenlos mit Piper oder mit Google Cloud Text-to-Speech, englisch mit
Chatterbox (Standard) oder Kokoro.

Benutzung:
  python3 studio/tts.py --story studio/stories/001-zahl-ueber-dem-kopf.json --out work/001.mp3 \
      [--zeiten work/001-zeiten.json] [--pause 0.4] [--engine auto|google|piper] \
      [--voice de-DE-Neural2-B] [--rate 1.1]
  python3 studio/tts.py --story studio/stories/en/012-zauberuhr.json --out work/en-012.mp3 \
      --zeiten work/en-012-zeiten.json      Englisch ("sprache": "en" in der Geschichte oder --sprache en)
  python3 studio/tts.py --vorbereiten [--sprache en]   Stimme einrichten + Testsatz (Exit 0 = bereit)
  python3 studio/tts.py --list-voices [--sprache en]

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

Längere Stille nach einzelnen Sätzen (Halt vor einer Enthüllung): Feld "pausen" der Geschichte, z. B.
{"15": 1.0} = nach Satz 15 genau 1,0 s Stille statt der Satzpause (Satz 1 bis vorletzter, 0–3 s; gilt für alle
Stimmen außer Google ohne --zeiten). Die Satzzeiten danach rücken mit. Ohne das Feld bleibt alles wie bisher.

Lizenzen: Piper (GPL-3.0) wird nur installiert und ausgeführt, nicht mit diesem Repository
verteilt. Stimme thorsten-medium: Datensatz CC0 und Basismodell (rdh) CC0 laut Model-Card –
bewusst nicht thorsten-high, das auf einem nicht frei lizenzierten englischen Modell aufbaut.

Englisch (studio/ENGLISCH.md): Hat die Geschichte "sprache": "en" (oder --sprache en), spricht die englische
Stimme aus "stimme_en" in studio/config.json – Standard Chatterbox (Resemble AI, MIT, eingebaute Standardstimme,
kein Klonen) mit exaggeration 0.6, cfg 0.4, Temperatur 0.8; Alternative Kokoro (Apache-2.0), z. B.
{"engine": "kokoro", "voice": "am_santa", "speed": 1.2} oder {"engine": "kokoro", "voice": "af_heart"}.
Gleicher Ablauf wie oben: Satz für Satz (gleiche Satzgrenzen), Satzpause, −16 LUFS, dieselbe Zeiten-Datei.
Jeder Chatterbox-Satz wird mit einer Spracherkennung (faster-whisper small.en) angehört und bei einem falschen
Wort neu gesprochen. Nur fürs Sprechen: Zahlen als Wörter („60“ → „sixty“, „3rd“ → „third“, „$5“ → „five
dollars“), 911 als Ziffern, Emojis weg; "aussprache" gilt auch hier. Abkürzungen mit Punkt („Mr. Funkel“)
würden den Satz teilen – dann bricht tts.py mit einer Meldung ab, ebenso wenn die Übersetzung mehr oder weniger
Sätze hat als das Original ("original"). --vorbereiten --sprache en richtet alles ein (einmalig ca. 4 GB laden, 5 GB
in ~/.cache/rryum/: Python-Umgebung, Modelle von huggingface.co mit Größe und SHA-256 geprüft, 8-Bit-Sprachmodell).
"""
from __future__ import annotations

import argparse
import array
import base64
import contextlib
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
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
import wave
from pathlib import Path

try:
    import fcntl  # Sperre, damit nie zwei Einrichtungen der englischen Stimme gleichzeitig laufen
except ImportError:  # pragma: no cover – nur unter Windows
    fcntl = None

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
MAX_EXTRA_PAUSE = 3.0  # längste Stille nach einem einzelnen Satz (Feld "pausen" einer Geschichte)
DEFAULT_PAUSE = 0.4   # Satzpause ohne "satzpause" in config.json (FORMAT.md: 0,35–0,45 s, Beispiel 0,40 s)
MAX_PAUSE = 2.0       # größere Satzpausen sind sicher ein Tippfehler
INNER_SILENCE = 0.0   # teilt Piper einen unserer Sätze selbst (z. B. „„Ja!“ sagt sie.“): natürliche Ränder ≈ 0,4 s
SPEECH_DB = -45.0     # hörbar = lauter als die lauteste Stelle des Satzes minus 45 dB
LEAD, TRAIL = 0.03, 0.05  # so viel Stille bleibt vor dem ersten bzw. nach dem letzten hörbaren Laut eines Satzes
FADE = 0.004          # weiche Kante (Sekunden), wo die Stille eines Satzes abgeschnitten wurde – kein Knacken
GOOGLE_HZ = 24000     # Abtastrate, auf die Googles MP3-Sätze für --zeiten dekodiert werden
SATZ_RE = re.compile(r"(?<=[.!?:])\s+")  # Satzgrenzen wie studio/queue.py und die Animations-Engine
LOUDNORM = "loudnorm=I=-16:TP=-1.5:LRA=11"  # Ziel-Lautheit, etwa wie die Google-Stimme
PLR_MAX = 14.5        # Spitze minus Lautheit (dB), bis zu der −16 LUFS bei −1,5 dBTP linear gehen (sonst Limiter)
PEAK_LIMIT = -2.5     # so hoch (dBFS) dürfen Spitzen nach dem Limiter sein (Rand für True Peak)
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


PAUSEN_BEISPIEL = '"pausen": {"15": 1.0}'


def pausen_lesen(story: object, anzahl: int) -> dict[int, float]:
    """Feld "pausen" der Geschichte, z. B. {"15": 1.0}: nach Satz 15 genau 1,0 s Stille statt der Satzpause (Halt vor
    einer Enthüllung). Schlüssel = Nummer des Satzes (1 bis vorletzter, auch "S15"), Wert = Sekunden (0–3). anzahl =
    Sätze der Geschichte. Fehlt das Feld: {} – alles wie bisher. Falsche Form: ValueError mit deutscher Meldung."""
    wert = story.get("pausen") if isinstance(story, dict) else None
    if wert is None:
        return {}
    if not isinstance(wert, dict) or not wert:
        raise ValueError(f"Das Feld „pausen“ muss so aussehen: {PAUSEN_BEISPIEL} (Nummer des Satzes → Sekunden Stille "
                         "nach diesem Satz, statt der Satzpause).")
    ergebnis: dict[int, float] = {}
    for schluessel, sekunden in wert.items():
        m = re.fullmatch(r"[Ss]?0*(\d{1,3})", str(schluessel).strip())
        nr = int(m.group(1)) if m else 0
        if not 1 <= nr < anzahl:
            raise ValueError(f"„pausen“: Satz {json.dumps(schluessel, ensure_ascii=False)} geht nicht – die Geschichte "
                             f"hat {anzahl} Sätze; erlaubt sind 1 bis {anzahl - 1} (nach dem letzten Satz gibt es keine "
                             f"Pause), z. B. {PAUSEN_BEISPIEL}.")
        if (isinstance(sekunden, bool) or not isinstance(sekunden, (int, float)) or not math.isfinite(sekunden)
                or not 0 <= sekunden <= MAX_EXTRA_PAUSE):
            raise ValueError(f"„pausen“: {json.dumps({schluessel: sekunden}, ensure_ascii=False)} geht nicht – die "
                             f"Stille nach einem Satz muss 0 bis {MAX_EXTRA_PAUSE:g} Sekunden lang sein.")
        if nr in ergebnis:
            raise ValueError(f"„pausen“: Satz {nr} steht doppelt drin.")
        ergebnis[nr] = float(sekunden)
    return dict(sorted(ergebnis.items()))


def pausen_text(pausen: dict[int, float], pause: float) -> str:
    """Kurze Meldung für die Ausgabe, z. B. „Extra-Pause nach Satz 15: 1.00 s (sonst 0.40 s)“."""
    teile = ", ".join(f"nach Satz {nr}: {sek:.2f} s" for nr, sek in pausen.items())
    return f"Extra-Pause {teile} (sonst {pause:.2f} s)"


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


def pip_problem(output: str, paket: str | None = None) -> str:
    """Deutsche Meldung zu einem fehlgeschlagenen pip install (paket: was installiert werden sollte)."""
    paket = paket or f"piper-tts {PIPER_VERSION}"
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
        return (f"{paket} gibt es für dieses System nicht als fertiges Paket "
                f"(Python {platform.python_version()}, {platform.machine()}):\n{_tail(out, 6)}")
    return f"pip konnte {paket} nicht installieren:\n{_tail(out)}"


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


def limit_peaks(raw: Path, m: dict) -> tuple[Path, dict | None]:
    """Zu hohe Spitzen weich begrenzen (englisch, z. B. Kokoro am_santa: raue Stimme, Spitzen 22 dB über der
    Lautheit), damit loudnorm −16 LUFS linear erreicht: auf −16 LUFS anheben, bei PEAK_LIMIT dBFS begrenzen
    (Vorausschau 1 ms, schnell wieder frei) – höchstens dreimal, bis Spitze minus Lautheit ≤ PLR_MAX. latency=1
    gleicht die Vorausschau aus: Länge und Satzzeiten bleiben gleich. Gibt (Datei, neue Messwerte) zurück."""
    base = raw.with_name(raw.stem)
    for k in range(3):
        limited = base.with_name(f"{base.name}-begrenzt{k}.wav")
        af = (f"volume={-16.0 - m['i']:.2f}dB,"
              f"alimiter=limit={10 ** (PEAK_LIMIT / 20):.4f}:attack=1:release=10:level=0:latency=1")
        _ffmpeg(["-i", str(raw), "-af", af, "-c:a", "pcm_f32le", str(limited)])
        raw, m = limited, loudness(limited)
        if not m or m["tp"] - m["i"] <= PLR_MAX:
            break
    return raw, m


def finish_audio(raw: Path, out: Path, limiter: bool = False) -> None:
    """Lautheit angleichen (2 Durchgänge loudnorm) und als MP3 oder – bei .wav – als WAV speichern.
    limiter=True (englische Stimmen): Liegen die Spitzen so hoch, dass −16 LUFS bei −1,5 dBTP nicht linear gehen,
    werden sie vorher weich begrenzt (limit_peaks)."""
    m = loudness(raw)
    if limiter and m and m["tp"] - m["i"] > PLR_MAX:
        raw, m = limit_peaks(raw, m)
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


def assemble(chunks: list, sample_rate: int, pause: float,
             pausen: dict[int, float] | None = None) -> tuple[bytes, list[tuple[int, int]]]:
    """Setzt die Sätze (16 Bit, mono, je bytes oder None) zusammen.

    Vor dem ersten hörbaren Laut eines Satzes bleiben LEAD, nach dem letzten TRAIL Sekunden Stille; zwischen
    dem letzten Laut eines Satzes und dem ersten des nächsten liegen genau `pause` Sekunden (mindestens
    LEAD + TRAIL). `pausen` (Feld "pausen" der Geschichte, z. B. {15: 1.0}): nach diesen Sätzen (Nummer ab 1)
    stattdessen so viele Sekunden; die Satzzeiten danach rücken mit. Ist ein solcher Satz stumm, gilt seine Pause
    vor dem nächsten hörbaren Satz. Gibt das Audio und je Satz (Anfang, Ende) in Abtastwerten zurück; ein stummer
    oder leerer Satz bekommt die Länge 0 an der Stelle, an der der vorige endet.
    """
    lead, trail, gap = round(LEAD * sample_rate), round(TRAIL * sample_rate), round(pause * sample_rate)
    extra = {nr: round(sek * sample_rate) for nr, sek in (pausen or {}).items()}
    fade = round(FADE * sample_rate)
    out = bytearray()
    spans: list[tuple[int, int]] = []
    last_end = None
    want = gap  # Stille vor dem nächsten hörbaren Satz
    for nr, pcm in enumerate(chunks, 1):
        bounds = speech_bounds(pcm) if pcm else None
        if bounds is None:
            at = last_end if last_end is not None else 0
            spans.append((at, at))
            if last_end is not None and nr in extra:
                want = max(want, extra[nr])
            continue
        on, off = bounds
        total = len(pcm) // 2
        begin, stop = max(0, on - lead), min(total, off + trail)
        if last_end is not None:
            have = len(out) // 2 - last_end + (on - begin)  # Stille, die schon da ist
            out += bytes(2 * max(0, want - have))
        start = len(out) // 2 + (on - begin)
        out += _faded(pcm[2 * begin:2 * stop], min(fade, on - begin) if begin > 0 else 0,
                      min(fade, stop - off) if stop < total else 0)
        last_end = start + (off - on)
        spans.append((start, last_end))
        want = extra.get(nr, gap)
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
               voice: str = DEFAULT_VOICE, pause: float | None = None, einstellung: dict | None = None,
               namen: list[str] | None = None, pausen: dict[int, float] | None = None) -> dict:
    """Spricht die Sätze (Text, Sprechtext) einzeln, setzt sie mit der Satzpause zusammen, gleicht die Lautheit
    an und speichert out (MP3, bei .wav WAV). Gibt die Satzzeiten zurück, gemessen am fertigen Audio:
    {"saetze": [{"nr", "text", "start", "ende"}], "dauer"} – dauer = Länge von out (wie make_video.py).
    Englisch: engine "chatterbox" (einstellung = "stimme_en", namen = Namen für die Prüfung) oder "kokoro"
    (voice = Kokoro-Stimme, rate = Tempo). pausen = längere Stille nach einzelnen Sätzen ({Satznummer: s},
    Feld "pausen" der Geschichte; ohne: überall die Satzpause)."""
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
    elif engine == "chatterbox":
        pcm, sample_rate = synth_chatterbox(todo, en_setting_or_default(einstellung, "chatterbox"), namen or [])
    elif engine == "kokoro":
        pcm, sample_rate = synth_kokoro(todo, voice, rate, en_setting_or_default(einstellung, "kokoro"))
    else:
        pcm, sample_rate = synth_piper(todo, rate)
    if len(pcm) != len(todo):
        raise PiperError(f"Die Stimme hat {len(pcm)} statt {len(todo)} Sätze geliefert.")
    chunks = iter(pcm)
    audio, spans = assemble([next(chunks) if said else None for said in spoken], sample_rate, pause, pausen)
    if not audio:
        raise PiperError("Die Stimme hat nur Stille erzeugt.")
    with tempfile.TemporaryDirectory(prefix="tts-stimme-") as tmp:
        raw = Path(tmp) / "roh.wav"
        write_wav(raw, audio, sample_rate)
        finish_audio(raw, out, limiter=engine in EN_ENGINES)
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


# ---------------------------------------------------------------- Englisch: Einstellung (config.json „stimme_en“)
SPRACHEN = ("de", "en")
EN_ENGINES = ("chatterbox", "kokoro")
CHATTERBOX_STIMME = "standard"  # die eingebaute Standardstimme des Modells (default_voice.wav) – nie eine geklonte
KOKORO_STANDARD = "af_heart"
KOKORO_STIMMEN = ("af_alloy", "af_aoede", "af_bella", "af_heart", "af_jessica", "af_kore", "af_nicole", "af_nova",
                  "af_river", "af_sarah", "am_adam", "am_echo", "am_eric", "am_fenrir", "am_liam", "am_michael",
                  "am_onyx", "am_puck", "am_santa", "bf_alice", "bf_emma", "bf_isabella", "bf_lily", "bm_daniel",
                  "bm_fable", "bm_george", "bm_lewis")
KOKORO_GESPERRT = {"af_sky": "klingt nach einer bekannten Stimme eines Anbieters (Lizenzrisiko)"}
# Standard = Platz 1 des Stimmen-Vergleichs vom 23.12.2026 (Gefühl 74, Klarheit 93 von 100)
EN_STANDARD = {"engine": "chatterbox", "voice": CHATTERBOX_STIMME, "speed": 1.0, "satzpause": None,
               "exaggeration": 0.6, "cfg": 0.4, "temperature": 0.8, "pruefen": 6, "threads": 4}
EN_ZAHLEN = {"speed": (0.5, 2.0, float), "exaggeration": (0.25, 2.0, float), "cfg": (0.0, 1.0, float),
             "temperature": (0.05, 2.0, float), "pruefen": (0, 12, int), "threads": (1, 16, int)}
EN_TESTSATZ = "Hello! The English voice is ready."
EN_WORTE_PRO_S = 3.3  # gemessen mit Chatterbox (012: 162 Wörter + 26 Satzpausen = 59,5 s; 013: 83 Wörter = 29,0 s)
NACHLAUF = 0.6        # so lange läuft das Bild nach der Stimme weiter (make_video.py, Standard)


def en_voice_problem(engine: str, voice: object) -> str | None:
    """None = Stimme passt zur Engine, sonst der Grund (deutsch)."""
    if engine == "chatterbox":
        if voice != CHATTERBOX_STIMME:
            return (f"Chatterbox spricht nur mit seiner eingebauten Standardstimme („{CHATTERBOX_STIMME}“) – "
                    f"„{voice}“ gibt es nicht (keine fremden oder geklonten Stimmen).")
        return None
    if voice in KOKORO_GESPERRT:
        return f"Die Kokoro-Stimme {voice} wird nicht benutzt: {KOKORO_GESPERRT[voice]}."
    if voice not in KOKORO_STIMMEN:
        return (f"Die Kokoro-Stimme „{voice}“ gibt es nicht (englisch: af_…, am_…, bf_…, bm_…; "
                "Liste: python3 studio/tts.py --list-voices --sprache en).")
    return None


def en_setting_from(raw: object) -> dict:
    """„stimme_en“ (Objekt aus config.json) mit Standardwerten. Ungültige Angaben → Standard, der Grund steht in
    "hinweise" (Liste deutscher Sätze)."""
    hinweise = []
    if not isinstance(raw, dict):
        if raw is not None:
            hinweise.append("„stimme_en“ in studio/config.json muss ein Objekt sein – nehme die Standardstimme.")
        raw = {}
    out = dict(EN_STANDARD)
    engine = raw.get("engine", out["engine"])
    if engine not in EN_ENGINES:
        hinweise.append(f"„stimme_en.engine“ {json.dumps(engine, ensure_ascii=False)} gibt es nicht "
                        "(chatterbox oder kokoro) – nehme chatterbox.")
        engine = "chatterbox"
    out["engine"] = engine
    standard = CHATTERBOX_STIMME if engine == "chatterbox" else KOKORO_STANDARD
    voice = raw.get("voice", standard)
    problem = en_voice_problem(engine, voice)
    if problem:
        hinweise.append(f"{problem} Nehme {standard}.")
        voice = standard
    out["voice"] = voice
    for key, (lo, hi, typ) in EN_ZAHLEN.items():
        if key not in raw:
            continue
        v = raw[key]
        if (isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v) and lo <= v <= hi
                and (typ is float or float(v).is_integer())):
            out[key] = typ(v)
        else:
            hinweise.append(f"„stimme_en.{key}“ = {json.dumps(v, ensure_ascii=False)} geht nicht "
                            f"({lo}–{hi}) – nehme {out[key]}.")
    if "satzpause" in raw:
        v = raw["satzpause"]
        if v is None or (isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)
                         and 0 <= v <= MAX_PAUSE):
            out["satzpause"] = None if v is None else float(v)
        else:
            hinweise.append(f"„stimme_en.satzpause“ = {json.dumps(v, ensure_ascii=False)} geht nicht "
                            f"(0–{MAX_PAUSE:g} s) – nehme „satzpause“.")
    unbekannt = sorted(k for k in raw if k not in EN_STANDARD and not k.startswith("_"))
    if unbekannt:
        hinweise.append(f"„stimme_en“: {', '.join(unbekannt)} kenne ich nicht – wird ignoriert.")
    out["hinweise"] = hinweise
    return out


def stimme_en_setting(path: Path | None = None) -> dict:
    """„stimme_en“ aus studio/config.json (fehlt es: Standard Chatterbox) – siehe en_setting_from()."""
    try:
        raw = json.loads(Path(path or CONFIG).read_text(encoding="utf-8")).get("stimme_en")
    except (OSError, ValueError, AttributeError):
        raw = None
    return en_setting_from(raw)


def en_setting_or_default(einstellung: dict | None, engine: str) -> dict:
    return einstellung if einstellung else en_setting_from({"engine": engine})


def max_seconds_setting(path: Path | None = None) -> float:
    """„max_seconds“ aus studio/config.json (längstes Video, Standard 59 s) – wie make_video.py."""
    try:
        value = json.loads(Path(path or CONFIG).read_text(encoding="utf-8")).get("max_seconds", 59)
    except (OSError, ValueError, AttributeError):
        return 59.0
    ok = isinstance(value, (int, float)) and not isinstance(value, bool) and math.isfinite(value) and value > 0
    return float(value) if ok else 59.0


def en_dauer_schaetzung(text: str, pause: float, pausen: dict[int, float] | None = None) -> tuple[float, int, int]:
    """(geschätzte Sprechdauer in s, Wörter, Sätze) – Faustregel: Wörter ÷ 3,3 + Satzpause je Satzwechsel
    (mit „pausen“ der Geschichte: deren Länge statt der Satzpause)."""
    words = len(re.findall(r"[^\W_][\w'’-]*", text))
    count = len(split_sentences(text))
    extra = sum(sek - pause for sek in (pausen or {}).values())
    return words / EN_WORTE_PRO_S + pause * max(0, count - 1) + extra, words, count


def en_label(engine: str, voice: str, speed: float, einstellung: dict) -> str:
    if engine == "chatterbox":
        return (f"Chatterbox, Standardstimme (exaggeration {einstellung['exaggeration']:g}, "
                f"cfg {einstellung['cfg']:g}, Temperatur {einstellung['temperature']:g})")
    return f"Kokoro {voice}, Tempo {speed:g}"


# ---------------------------------------------------------------- Englisch: Sprechtext
_EN_ONES = ("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen "
            "sixteen seventeen eighteen nineteen").split()
_EN_TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
_EN_ORDINAL = {"one": "first", "two": "second", "three": "third", "five": "fifth", "eight": "eighth",
               "nine": "ninth", "twelve": "twelfth"}


def en_number(n: int) -> str:
    """Ganze Zahl als englische Wörter (US): 21 → twenty-one, 115 → one hundred fifteen, 2500 → two thousand five
    hundred. Ab einer Billion Ziffer für Ziffer."""
    if n < 0:
        return "minus " + en_number(-n)
    if n < 20:
        return _EN_ONES[n]
    if n < 100:
        return _EN_TENS[n // 10] + ("" if n % 10 == 0 else "-" + _EN_ONES[n % 10])
    if n < 1000:
        return _EN_ONES[n // 100] + " hundred" + ("" if n % 100 == 0 else " " + en_number(n % 100))
    if n >= 10 ** 12:
        return " ".join(_EN_ONES[int(c)] for c in str(n))
    for value, name in ((10 ** 9, "billion"), (10 ** 6, "million"), (1000, "thousand")):
        if n >= value:
            head, rest = divmod(n, value)
            return en_number(head) + " " + name + ("" if rest == 0 else " " + en_number(rest))
    return str(n)  # pragma: no cover


def en_ordinal(n: int) -> str:
    """1 → first, 22 → twenty-second, 40 → fortieth, 101 → one hundred first."""
    words = en_number(n)
    m = re.match(r"(.*?)([a-z]+)$", words)
    head, last = m.group(1), m.group(2)
    if last in _EN_ORDINAL:
        last = _EN_ORDINAL[last]
    elif last.endswith("y"):
        last = last[:-1] + "ieth"
    else:
        last += "th"
    return head + last


def en_year(n: int) -> str:
    """Jahreszahl: 1984 → nineteen eighty-four, 1905 → nineteen oh five, 2000 → two thousand, 2026 → twenty
    twenty-six."""
    if 2000 <= n <= 2009:
        return "two thousand" + ("" if n == 2000 else " " + en_number(n - 2000))
    hi, lo = divmod(n, 100)
    if lo == 0:
        return en_number(hi) + " hundred"
    return en_number(hi) + " " + ("oh " + en_number(lo) if lo < 10 else en_number(lo))


def _en_plural(words: str) -> str:
    return words[:-1] + "ies" if words.endswith("y") else words + "s"


def _en_digits(text: str) -> str:
    return " ".join(_EN_ONES[int(c)] for c in text if c.isdigit())


_EN_ANFUEHRUNG = str.maketrans({"„": '"', "“": '"', "”": '"', "«": '"', "»": '"', "″": '"',
                                "‚": "'", "‘": "'", "’": "'", "′": "'"})
_EN_BRUCH = {"½": ("a half", "half"), "¼": ("a quarter", "a quarter"), "¾": ("three quarters", "three quarters")}
_EN_BRUCH_RE = re.compile(r"(\d*)\s?([½¼¾])")
_EN_NOTRUF = re.compile(r"(?<![\w.,$€£#])911(?![\w%°]|[.,:]\d)")
_EN_NOTRUF_RUF = re.compile(r"\b((?:call|calls|called|calling|dial|dials|dialed|dialled|dialing|dialling|ring|phone)"
                            r"(?:\s+the)?\s+)(112|999)\b(?![.,:]\d)", re.I)
_EN_GELD = re.compile(r"([$€£])\s?(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d{2}))?(?![\d.,]\d)")
_EN_GELD_NACH = re.compile(r"(?<![\w.,])(\d+)(?:[.,](\d{2}))?\s?€")
_EN_WAEHRUNG = {"$": ("dollar", "dollars", "cent", "cents"), "€": ("euro", "euros", "cent", "cents"),
                "£": ("pound", "pounds", "penny", "pence")}
_EN_PROZENT = re.compile(r"(?<![\w.,])(\d+(?:\.\d+)?)\s?%")
_EN_GRAD = re.compile(r"(?<![\w.,])(\d+)\s?°\s?([CF](?![a-z]))?")
_EN_UHR = re.compile(r"(?<![\w.:])([01]?\d|2[0-3]):([0-5]\d)(?![\d:])(?:\s?([ap])\.?\s?m\b\.?)?", re.I)
_EN_AMPM = re.compile(r"(?<![\w.,:])(\d{1,2})\s?([ap])\.?\s?m\b\.?", re.I)
_EN_BIS = re.compile(r"(?<![\w.,])(\d+)\s?[–—]\s?(\d+)(?![\w]|[.,]\d)|(?<![\w.,-])(\d+)-(\d+)(?![\w-]|[.,]\d)")
_EN_MAL = re.compile(r"(?<![\w.,])(\d+)\s?[×x·]\s?(\d+)(?![\w]|[.,]\d)")
_EN_MAL_WORT = re.compile(r"(?<![\w.,])(\d+)x\b")
_EN_ORD = re.compile(r"(?<![\w.,])(\d+)(st|nd|rd|th)\b", re.I)
_EN_JAHRZEHNT = re.compile(r"(?<![\w.,])'?(\d0|1[1-9]\d0|20\d0)'?s\b")
_EN_NUMMER = re.compile(r"#\s?(\d+)\b")
_EN_JAHR = re.compile(r"\b(in|since|from|until|till|by|of|year|summer|winter|spring|fall|autumn|around)(\s+)"
                      r"(1[1-9]\d\d|20\d\d)(?![\w]|[.,]\d)", re.I)
_EN_KOMMAZAHL = re.compile(r"(?<![\w.,])(\d+)\.(\d+)(?![\w]|[.,]\d)")
_EN_TAUSEND = re.compile(r"(?<![\w.,])\d{1,3}(?:,\d{3})+(?![\w]|[.,]\d)")
_EN_GANZ = re.compile(r"(?<![\w.,])\d+(?![\w]|[.,]\d)")
_EN_KURZ = (  # nur fürs Sprechen; mit Punkt mitten im Satz bricht englisch_probleme() vorher ab
    (re.compile(r"\bMrs\b\.?"), "Missus"), (re.compile(r"\bMr\b\.?"), "Mister"), (re.compile(r"\bMs\b\.?"), "Miz"),
    (re.compile(r"\bDr\b\.?(?=\s+[A-Z])"), "Doctor"), (re.compile(r"\bSt\b\.?(?=\s+[A-Z])"), "Saint"),
    (re.compile(r"\bMt\b\.?(?=\s+[A-Z])"), "Mount"), (re.compile(r"\bProf\b\.?(?=\s+[A-Z])"), "Professor"),
    (re.compile(r"\betc\b\.?", re.I), "et cetera"), (re.compile(r"\be\.g\.,?", re.I), "for example,"),
    (re.compile(r"\bi\.e\.,?", re.I), "that is,"), (re.compile(r"\bvs\b\.?", re.I), "versus"),
    (re.compile(r"(?<![\w'])(?:OK|O\.K\.|ok|Ok)(?![\w'])"), "okay"), (re.compile(r"\s&\s"), " and "),
)
_EN_STRICH = re.compile(r"\s*[—–]\s*|\s+-\s+")
_EN_GROSS = re.compile(r"\b[A-Z]{2,}\b")
_EN_KUERZEL = frozenset({"TV", "UK", "US", "USA", "DJ", "ID", "UFO", "CD", "DVD", "PC", "SOS", "DNA", "ABC", "II",
                         "III", "IV", "VI", "VII", "VIII", "IX", "XI", "XII", "XL", "XXL", "BFF", "PE", "ATM"})


def _en_geld(m: re.Match) -> str:
    one, many, cent_one, cents = _EN_WAEHRUNG[m.group(1)]
    whole = int(m.group(2).replace(",", ""))
    words = f"{en_number(whole)} {one if whole == 1 else many}"
    if m.group(3) and int(m.group(3)):
        c = int(m.group(3))
        words += f" and {en_number(c)} {cent_one if c == 1 else cents}"
    return words


def _en_euro_nach(m: re.Match) -> str:
    whole = int(m.group(1))
    words = f"{en_number(whole)} {'euro' if whole == 1 else 'euros'}"
    if m.group(2) and int(m.group(2)):
        c = int(m.group(2))
        words += f" and {en_number(c)} {'cent' if c == 1 else 'cents'}"
    return words


def _en_uhr(m: re.Match) -> str:
    h, mi = int(m.group(1)), int(m.group(2))
    h12 = h - 12 if h > 12 else (12 if h == 0 else h)
    words = en_number(h12) + (" o'clock" if mi == 0 and not m.group(3) else
                              "" if mi == 0 else f" oh {en_number(mi)}" if mi < 10 else f" {en_number(mi)}")
    return words + (f" {m.group(3).upper()} M" if m.group(3) else "") + ("." if m.group().endswith(".") else "")


def _en_kommazahl(m: re.Match) -> str:
    return f"{en_number(int(m.group(1)))} point {_en_digits(m.group(2))}"


def speech_text_en(text: str) -> str:
    """Englischen Text nur fürs Sprechen anpassen; die Untertitel behalten den Text der Geschichte.

    Zahlen als Wörter (60 → sixty, 3rd → third, 3.5 → three point five, $5 → five dollars, 50% → fifty percent,
    7:30 → seven thirty, 10–11 → ten to eleven, in 1984 → in nineteen eighty-four), 911 als Ziffern („nine one
    one“, 112/999 nach call/dial), Abkürzungen ausgeschrieben (Mr → Mister), Gedankenstriche als Pause, Wörter in
    GROSSBUCHSTABEN normal geschrieben (sonst buchstabiert die Stimme sie), Emojis weg, Anführungszeichen gerade.
    """
    text = _KEYCAP.sub(r"\1", str(text or ""))
    text = _EMOJI.sub(lambda m: "" if re.match(r"[.,!?;:…]|$", m.string[m.end():]) else " ", text)
    text = text.translate(_EN_ANFUEHRUNG)
    text = _EN_BRUCH_RE.sub(lambda m: (f"{en_number(int(m.group(1)))} and {_EN_BRUCH[m.group(2)][0]}" if m.group(1)
                                       else f" {_EN_BRUCH[m.group(2)][1]}"), text)
    text = _EN_NOTRUF.sub("nine one one", text)
    text = _EN_NOTRUF_RUF.sub(lambda m: m.group(1) + _en_digits(m.group(2)), text)
    text = _EN_GELD.sub(_en_geld, text)
    text = _EN_GELD_NACH.sub(_en_euro_nach, text)
    text = _EN_PROZENT.sub(lambda m: (_en_kommazahl(re.match(r"(\d+)\.(\d+)", m.group(1))) if "." in m.group(1)
                                      else en_number(int(m.group(1)))) + " percent", text)
    text = _EN_GRAD.sub(lambda m: en_number(int(m.group(1))) + (" degree" if m.group(1) == "1" else " degrees")
                        + {"C": " Celsius", "F": " Fahrenheit"}.get(m.group(2) or "", ""), text)
    text = _EN_UHR.sub(_en_uhr, text)
    text = _EN_AMPM.sub(lambda m: f"{en_number(int(m.group(1)))} {m.group(2).upper()} M"
                        + ("." if m.group().endswith(".") else ""), text)
    text = _EN_BIS.sub(lambda m: (f"{en_number(int(m.group(1)))} to {en_number(int(m.group(2)))}" if m.group(1)
                                  else f"{en_number(int(m.group(3)))} to {en_number(int(m.group(4)))}"), text)
    text = _EN_MAL.sub(lambda m: f"{en_number(int(m.group(1)))} times {en_number(int(m.group(2)))}", text)
    text = _EN_MAL_WORT.sub(lambda m: f"{en_number(int(m.group(1)))} times", text)
    text = _EN_ORD.sub(lambda m: en_ordinal(int(m.group(1))), text)
    text = _EN_JAHRZEHNT.sub(lambda m: _en_plural(en_year(int(m.group(1))) if len(m.group(1)) == 4
                                                  else en_number(int(m.group(1)))), text)
    text = _EN_NUMMER.sub(lambda m: f"number {en_number(int(m.group(1)))}", text)
    text = _EN_JAHR.sub(lambda m: m.group(1) + m.group(2) + en_year(int(m.group(3))), text)
    text = _EN_KOMMAZAHL.sub(_en_kommazahl, text)
    text = _EN_TAUSEND.sub(lambda m: en_number(int(m.group().replace(",", ""))), text)
    text = _EN_GANZ.sub(lambda m: en_number(int(m.group())), text)
    for pattern, worte in _EN_KURZ:
        text = pattern.sub(worte, text)
    text = _EN_STRICH.sub(", ", text)
    text = _EN_GROSS.sub(lambda m: m.group() if m.group() in _EN_KUERZEL else m.group().capitalize(), text)
    text = re.sub(r"\s+([,.!?;:…])", r"\1", " ".join(text.split()))
    return re.sub(r",(?=[,.!?])", "", text).strip(" ,")


def voice_sentences_en(text: str, aussprache: dict[str, str] | None = None) -> list[tuple[str, str]]:
    """Wie voice_sentences(), englisch: je Satz (Text wie in der Geschichte, Text wie gesprochen). Das Feld
    "aussprache" wirkt zuerst – auf die Wörter, wie sie im Text stehen –, danach speech_text_en()."""
    return [(sentence, speech_text_en(aussprechen(sentence, aussprache))) for sentence in split_sentences(text)]


# ---------------------------------------------------------------- Englisch: Prüfung des Textes vor dem Sprechen
_EN_TITEL_PUNKT = re.compile(r"\b(Mr|Mrs|Ms|Mx|Dr|St|Mt|Prof|Jr|Sr|Lt|Capt|Sgt|Col|Gen|Gov|Rev|Hon|vs|Fig)\.(?=\s+\S)")
_EN_NR_PUNKT = re.compile(r"\bNo\.(?=\s*\d)")
_EN_KUERZEL_PUNKT = re.compile(r"(?<![\w.])(?:[A-Za-z]\.){2,}(?=\s+\S)")
_EN_KLEIN_NACH_PUNKT = re.compile(r"\b((?i:etc|approx|incl|min|max|ca|esp))\.(?=\s+[a-z])")
_EN_DREI_PUNKTE = re.compile(r"\.\.\.(?=\s+[a-z])")
_EN_AUSGESCHRIEBEN = {"Mr": "Mister", "Mrs": "Missus", "Ms": "Miss", "Mx": "Mix", "Dr": "Doctor",
                      "St": "Saint oder Street", "Mt": "Mount", "Prof": "Professor", "Jr": "Junior", "Sr": "Senior",
                      "Lt": "Lieutenant", "Capt": "Captain", "Sgt": "Sergeant", "Col": "Colonel", "Gen": "General",
                      "Gov": "Governor", "Rev": "Reverend", "Hon": "Honorable", "vs": "versus", "Fig": "figure"}
REPO = Path(__file__).resolve().parents[1]


def englisch_probleme(text: str) -> list[str]:
    """Stellen, an denen die gemeinsame Satzgrenze (nach . ! ? : und Leerzeichen – wie Engine, Untertitel und
    Original) einen englischen Satz falsch teilen würde. Leer = alles gut."""
    probleme = []
    for m in _EN_TITEL_PUNKT.finditer(text):
        wort = m.group(1)
        probleme.append(f"„{wort}.“ würde den Satz teilen (nach jedem Punkt mit Leerzeichen beginnt ein neuer "
                        f"Satz) – schreib „{_EN_AUSGESCHRIEBEN.get(wort, wort)}“ aus.")
    for _ in _EN_NR_PUNKT.finditer(text):
        probleme.append("„No.“ vor einer Zahl würde den Satz teilen – schreib „number“ aus.")
    for m in _EN_KUERZEL_PUNKT.finditer(text):
        probleme.append(f"„{m.group()}“ würde den Satz teilen – ohne Punkte oder ausgeschrieben schreiben "
                        "(z. B. „in the morning“ statt „a.m.“, „for example“ statt „e.g.“).")
    for m in _EN_KLEIN_NACH_PUNKT.finditer(text):
        probleme.append(f"„{m.group()}“ mitten im Satz würde den Satz teilen – ausschreiben oder anders sagen.")
    for _ in _EN_DREI_PUNKTE.finditer(text):
        probleme.append("„...“ mitten im Satz würde den Satz teilen – „…“ (ein Zeichen) oder ein Komma nehmen.")
    return list(dict.fromkeys(probleme))


def original_satzzahl(story: dict, story_path: Path) -> tuple[int, Path] | None:
    """(Satzzahl, Pfad) der Original-Geschichte aus dem Feld "original" – oder None (kein Feld, nicht lesbar)."""
    orig = story.get("original") if isinstance(story, dict) else None
    if not isinstance(orig, str) or not orig.strip():
        return None
    p = Path(orig.strip())
    for cand in ([p] if p.is_absolute() else [REPO / p, story_path.resolve().parent / p]):
        if cand.is_file():
            try:
                data = json.loads(cand.read_text(encoding="utf-8"))
            except (OSError, ValueError):
                return None
            text = data.get("text") if isinstance(data, dict) else None
            return (len(split_sentences(text)), cand) if isinstance(text, str) and text.strip() else None
    return None


EN_NAMEN = ("Jori", "Pia", "Bolzen", "Cubey", "Eckbert", "Eckhausen", "Kreide", "Mehlig", "Funkel", "Berta",
            "Rosine", "Wolle", "Hummy", "Nutty", "Grollo", "Jaro", "Sparkfist", "Buddy", "Finn", "Emma", "Jack")


def asr_namen(spoken: list[str], aussprache: dict[str, str] | None = None) -> list[str]:
    """Namen für die Prüfung mit der Spracherkennung (dort zählt eine ähnliche Schreibweise als richtig): die
    wiederkehrenden Namen (ENGLISCH.md), großgeschriebene Wörter mitten im Satz und die Schreibweisen aus
    "aussprache"."""
    found = set(EN_NAMEN) | {w for laut in (aussprache or {}).values() for w in re.findall(r"[^\W\d_]+", laut)}
    for sentence in spoken:
        for word in re.findall(r"[^\W\d_][\w'’-]*", sentence)[1:]:
            if word[0].isupper() and len(word) >= 3 and not word.isupper():
                found.add(word.strip("'’"))
    return sorted(found)


# ---------------------------------------------------------------- Englisch: Einrichtung (Umgebungen, Modelle)
HF = "https://huggingface.co/"
CB_REV = "3cab09af388d3f02bba43443fce88c1f4525ac43"  # onnx-community/chatterbox-ONNX (Export von ResembleAI/chatterbox)
CB_URL = f"{HF}onnx-community/chatterbox-ONNX/resolve/{CB_REV}/"
CB_FILES = {  # Datei: (Bytes, SHA-256) – MIT (Model-Card), fester Stand
    "tokenizer.json": (28543, "ecddf6aaae85e271610a2743409f7e447886957d0b0836687c1eaec5ccac2891"),
    "default_voice.wav": (714320, "3ebc531cdaba358a327099c1c4f0448026719957bcf4d8e9868767f227e02f4e"),
    "onnx/embed_tokens.onnx": (13286, "160722ec14789f616abdb1e31916cbbf9223c03fde0ab546d64ca74fb72e430b"),
    "onnx/embed_tokens.onnx_data": (61640704, "898c563c3a5ca1b9ea10ce89b0cdcf252b0bb5ab460dfc4eadea003b56e5d2ee"),
    "onnx/speech_encoder.onnx": (1184608, "8f1c8a0f89b77bf9cd5dd8f2e034eb2c79dc00fe70d41196b28c257643b00ccb"),
    "onnx/speech_encoder.onnx_data": (591274880, "04431dcef6325c54b02de2219845888b464bcd1f1ac2f8839c2fecd1ed2ef294"),
}
CB_LM_FILES = {  # nur, um das 8-Bit-Sprachmodell zu bauen
    "onnx/language_model.onnx": (171387, "861a34585605e8ad671051788afc495dcbeaee833a41523a1b33aded9c3babc7"),
    "onnx/language_model.onnx_data": (2080632832, "efe9a1173c40d50bc651cb96ebff9f23d6f20d5b3a11b0685510e3a3facdbcf1"),
}
CB_Q8_FILES = {  # so hat quantisieren() es am 20.12.2026 gebaut (gemessener Stand)
    "language_model_q8.onnx": (217138, "2075e36b74f408480418fbd0401b2b9671c23cf3196b2e6efcefc393e7932e71"),
    "language_model_q8.onnx_data": (609474816, "9bc751157ec8f21afa970aed9a5705fc7cc3d65e9acf980bbd422061348e7c79"),
}
CB_TURBO_REV = "d21799bd0354adb85e348b8a0442a8405110a2cf"  # ResembleAI/chatterbox-turbo-ONNX (MIT)
CB_TURBO_URL = f"{HF}ResembleAI/chatterbox-turbo-ONNX/resolve/{CB_TURBO_REV}/"
CB_TURBO_FILES = {
    "onnx/conditional_decoder.onnx": (1889468, "8c43f3a1d0ddb1a86e226a244d7cda5396c67f5c6412789c23900c646e3ffc50"),
    "onnx/conditional_decoder.onnx_data": (768593792,
                                           "05f162a519f3e9abaf0b7337ae037f4af8b2b30c4455d39b2c61ed3a9b2b5476"),
}
WHISPER_REV = "d1d751a5f8271d482d14ca55d9e2deeebbae577f"  # Systran/faster-whisper-small.en (MIT) – nur zum Prüfen
WHISPER_URL = f"{HF}Systran/faster-whisper-small.en/resolve/{WHISPER_REV}/"
WHISPER_FILES = {
    "config.json": (2657, "666a9605530ac1f61fa8177f3702b4dacec9966749e42610839fcc32661d5fae"),
    "model.bin": (483545366, "62b2a45b05ee59acb4a5341b33ee35e041395d378d418a18acfe4c9e768ee37a"),
    "tokenizer.json": (2128466, "929c5252409436dce1b38a75d1abbcb5e132d170d8e324e4e04ed915fa2d22df"),
    "vocabulary.txt": (422309, "ff77588746d3a2595d32ab5b69ffd7b95ce2441ac57533cb66fc3eb575a115cf"),
}
KOKORO_URL = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"  # Kokoro-82M, Apache-2.0
KOKORO_FILES = {
    "kokoro-v1.0.onnx": (325505369, "beb0d1848dee9a49da392cc3df26958d46cfa35d321edf434f52949153f0df3a"),
    "voices-v1.0.bin": (28214398, "bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d"),
}
CB_HELPER = Path(__file__).resolve().with_name("chatterbox_sprechen.py")  # läuft im chatterbox-venv
KOKORO_HELPER = Path(__file__).resolve().with_name("kokoro_sprechen.py")  # läuft im kokoro-venv
EN_VENVS = {  # alles mit fester Version, damit jeder Lauf gleich klingt (nur installiert und ausgeführt)
    "chatterbox": {
        "ordner": "chatterbox-venv", "marker": "rryum-chatterbox.txt", "helper": CB_HELPER, "name": "Chatterbox",
        "versionen": {"numpy": "2.5.5", "onnxruntime": "1.32.0", "onnx": "1.24.0", "tokenizers": "0.23.3",
                      "faster-whisper": "1.2.1", "ctranslate2": "4.9.4", "av": "19.1.0"},
        "extra": ()},
    "kokoro": {
        "ordner": "kokoro-venv", "marker": "rryum-kokoro.txt", "helper": KOKORO_HELPER, "name": "Kokoro",
        "versionen": {"kokoro-onnx": "0.6.1", "misaki": "0.9.4", "onnxruntime": "1.32.0", "numpy": "2.5.5",
                      "spacy": "3.8.21", "en_core_web_sm": "3.8.0"},
        "extra": ("num2words==0.5.6", "addict==2.4.0", "regex==2026.12.19"),
        # misaki 0.9.4 verlangt laut PyPI Python < 3.13, läuft aber mit 3.13 (Stimmen-Vergleich) – darum ohne
        # Abhängigkeiten und ohne Versions-Sperre nachinstalliert (addict und regex stehen oben)
        "ohne_abhaengigkeiten": ("misaki==0.9.4",),
        "url": {"en_core_web_sm": "https://github.com/explosion/spacy-models/releases/download/en_core_web_sm-3.8.0/"
                                  "en_core_web_sm-3.8.0-py3-none-any.whl#sha256="
                                  "1932429db727d4bff3deed6b34cfc05df17794f4a52eeb26cf8928f7c1a0fb85"}},
}
EN_UNFERTIG = "Installation nicht abgeschlossen"
EN_BEREIT = "englisch-bereit.txt"  # liegt in ~/.cache/rryum/, sobald die englische Stimme einmal gesprochen hat


def en_requirements(art: str) -> list[str]:
    spec = EN_VENVS[art]
    urls = spec.get("url", {})
    return [f"{name} @ {urls[name]}" if name in urls else f"{name}=={version}"
            for name, version in spec["versionen"].items()] + list(spec["extra"])


@contextlib.contextmanager
def en_lock():
    """Nur eine Einrichtung der englischen Stimme gleichzeitig (z. B. Sitzungsstart im Hintergrund + Tageslauf)."""
    folder = cache_dir()
    folder.mkdir(parents=True, exist_ok=True)
    fd = os.open(folder / ".englisch.lock", os.O_CREAT | os.O_RDWR, 0o644)
    try:
        if fcntl is not None:
            try:
                fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
            except BlockingIOError:
                print("Die englische Stimme wird gerade schon eingerichtet (z. B. beim Sitzungsstart) – warte …",
                      flush=True)
                fcntl.flock(fd, fcntl.LOCK_EX)
        yield
    finally:
        if fcntl is not None:
            fcntl.flock(fd, fcntl.LOCK_UN)
        os.close(fd)


def en_venv_problem(art: str) -> str | None:
    """None = die Python-Umgebung art ("chatterbox"/"kokoro") ist in Ordnung, sonst der Grund."""
    spec = EN_VENVS[art]
    venv = cache_dir() / spec["ordner"]
    py = venv_python(venv)
    if not py.exists():
        return "Python fehlt"
    try:
        complete = (venv / spec["marker"]).read_text(encoding="utf-8") == "\n".join(en_requirements(art)) + "\n"
    except OSError:
        complete = False
    if not complete:
        return EN_UNFERTIG
    try:
        r = _run([str(py), "-I", str(spec["helper"]), "--check"], timeout=300)
    except PiperError as e:
        return str(e)
    if r.returncode != 0:
        return _tail(r.stderr, 1)
    try:
        found = json.loads(r.stdout.strip().splitlines()[-1])
    except (ValueError, IndexError):
        return "die Prüfung lieferte keine Antwort"
    if not isinstance(found, dict):
        return "die Prüfung lieferte keine Antwort"
    wrong = [f"{name} {found.get(name)} statt {version}" for name, version in spec["versionen"].items()
             if found.get(name) != version]
    return ", ".join(wrong) or None


def en_pip_install(venv: Path, art: str) -> None:
    """Die festen Pakete in venv installieren (pip lässt Vorhandenes stehen) und die Fertig-Marke schreiben."""
    spec = EN_VENVS[art]
    reqs = en_requirements(art)
    ohne = list(spec.get("ohne_abhaengigkeiten", ()))
    pip = [str(venv_python(venv)), "-m", "pip", "install", "--disable-pip-version-check", "--no-input",
           "--only-binary=:all:"]
    for cmd in ([*pip, *(r for r in reqs if r not in ohne)], [*pip, "--no-deps", "--ignore-requires-python", *ohne]):
        if cmd[-1] == "--ignore-requires-python":
            continue  # nichts nachzuinstallieren
        r = _run(cmd, timeout=2400)
        if r.returncode != 0:
            raise PiperError(pip_problem(r.stdout + "\n" + r.stderr, f"die Pakete für {spec['name']}"))
    (venv / spec["marker"]).write_text("\n".join(reqs) + "\n", encoding="utf-8")


def ensure_en_venv(art: str) -> Path:
    """Python für Chatterbox bzw. Kokoro bereitstellen. Eine vorhandene Umgebung ohne Fertig-Marke wird nur ergänzt
    (pip installiert, was fehlt); eine kaputte wird einmal neu gebaut."""
    spec = EN_VENVS[art]
    venv = cache_dir() / spec["ordner"]
    if venv.exists() or venv.is_symlink():
        problem = en_venv_problem(art)
        if problem is None:
            return venv_python(venv)
        if problem == EN_UNFERTIG:
            print(f"Ergänze die Python-Umgebung für {spec['name']} ({venv}; pip lädt nur, was fehlt) …", flush=True)
            en_pip_install(venv, art)
            problem = en_venv_problem(art)
            if problem is None:
                return venv_python(venv)
        print(f"Die Python-Umgebung für {spec['name']} ist kaputt ({problem}) – sie wird neu gebaut …", flush=True)
        _remove(venv)
    else:
        print(f"Richte die Python-Umgebung für {spec['name']} ein (einmalig, 1–5 Minuten): {venv}", flush=True)
    venv.parent.mkdir(parents=True, exist_ok=True)
    r = _run([sys.executable, "-m", "venv", str(venv)], timeout=600)
    if r.returncode != 0:
        shutil.rmtree(venv, ignore_errors=True)
        raise PiperError("Eine eigene Python-Umgebung ließ sich nicht anlegen (python3 -m venv):\n"
                         f"{_tail(r.stderr or r.stdout, 6)}\n"
                         "Auf Debian/Ubuntu fehlt dann meist das Paket python3-venv (apt-get install -y python3-venv).")
    en_pip_install(venv, art)
    problem = en_venv_problem(art)
    if problem:
        raise PiperError(f"Die Python-Umgebung {venv} ist auch nach dem Neubau nicht nutzbar: {problem}")
    return venv_python(venv)


def _datei_ok(path: Path, size: int, sha256: str, gruendlich: bool = False) -> bool:
    """Datei da, richtige Größe und Prüfsumme. Schnell über die Prüfdatei <name>.sha256 (nach dem ersten
    vollständigen Prüfen geschrieben); gruendlich=True rechnet die Prüfsumme immer neu."""
    try:
        if not path.is_file() or path.stat().st_size != size:
            return False
    except OSError:
        return False
    mark = path.with_name(path.name + ".sha256")
    if not gruendlich:
        try:
            if mark.read_text(encoding="utf-8").split()[0] == sha256:
                return True
        except (OSError, IndexError):
            pass
    if _sha256_file(path) != sha256:
        return False
    with contextlib.suppress(OSError):
        mark.write_text(sha256 + "\n", encoding="utf-8")
    return True


def fetch_en(url: str, dest: Path, size: int, sha256: str, gruendlich: bool = False) -> Path:
    """Wie fetch(): lädt url nach dest (Temp-Datei + Umbenennen), Größe und SHA-256 geprüft, 2 Wiederholungen."""
    for old in dest.parent.glob(f"{dest.name}.*.part") if dest.parent.is_dir() else ():
        with contextlib.suppress(OSError):
            if time.time() - old.stat().st_mtime > 600:
                old.unlink()
    if _datei_ok(dest, size, sha256, gruendlich):
        return dest
    if dest.exists():
        print(f"{dest.name} ist unvollständig oder beschädigt – wird neu geladen.", flush=True)
        _remove(dest)
        dest.with_name(dest.name + ".sha256").unlink(missing_ok=True)
    dest.parent.mkdir(parents=True, exist_ok=True)
    shown = f"{size / 1e6:.0f} MB" if size >= 1e6 else f"{max(round(size / 1000), 1)} KB"
    for attempt in range(len(RETRY_WAITS) + 1):
        part = dest.with_name(f"{dest.name}.{os.getpid()}.part")
        print(f"Lade {dest.name} ({shown}) …", end="", flush=True)
        try:
            try:
                _download(url, part, size, sha256)
            finally:
                print(flush=True)
            os.replace(part, dest)
            with contextlib.suppress(OSError):
                dest.with_name(dest.name + ".sha256").write_text(sha256 + "\n", encoding="utf-8")
            return dest
        except _Transient as e:
            part.unlink(missing_ok=True)
            if attempt == len(RETRY_WAITS):
                host = e.host or urllib.parse.urlsplit(url).hostname
                raise PiperError(
                    f"{dest.name} ließ sich nach {attempt + 1} Versuchen nicht laden: {e}.\n"
                    f"Tipp: Bleibt das so, prüfe, ob {host} in den Einstellungen der Cloud-Umgebung "
                    f"„{ENV_NAME}“ erlaubt ist (Netzwerkzugriff → erlaubte Hosts).") from None
            print(f"{e} – neuer Versuch in {RETRY_WAITS[attempt]} s …", file=sys.stderr, flush=True)
            time.sleep(RETRY_WAITS[attempt])
        except BaseException:
            part.unlink(missing_ok=True)
            raise
    raise AssertionError("unreachable")


def ensure_q8(py: Path, modelle: Path, gruendlich: bool = False) -> None:
    """8-Bit-Sprachmodell bereitstellen: vorhanden und geprüft – sonst aus dem fp32-Modell (2 GB) bauen."""
    d = modelle / "onnx"
    mark = d / "language_model_q8.ok"
    files = [d / name for name in CB_Q8_FILES]
    try:
        known = json.loads(mark.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        known = None
    if isinstance(known, dict) and all(isinstance(known.get(p.name), list) and len(known[p.name]) == 2
                                       and p.is_file() and p.stat().st_size == known[p.name][0] for p in files):
        if not gruendlich or all(_sha256_file(p) == known[p.name][1] for p in files):
            return
    if all(_datei_ok(p, *CB_Q8_FILES[p.name], gruendlich=True) for p in files):  # schon da (gemessener Stand)
        mark.write_text(json.dumps({p.name: list(CB_Q8_FILES[p.name]) for p in files}) + "\n", encoding="utf-8")
        return
    mark.unlink(missing_ok=True)
    for name, (size, sha256) in CB_LM_FILES.items():
        fetch_en(CB_URL + name, modelle / name, size, sha256)
    print("Baue das 8-Bit-Sprachmodell (einmalig, unter einer Minute, braucht ca. 3 GB Speicher) …", flush=True)
    r = _run([str(py), "-I", str(CB_HELPER), "--quantisieren", "--modelle", str(modelle)], timeout=5400)
    if r.returncode != 0 or not all(p.is_file() for p in files):
        raise PiperError(f"Das 8-Bit-Sprachmodell ließ sich nicht bauen:\n{_tail(r.stderr, 6)}")
    found = {p.name: [p.stat().st_size, _sha256_file(p)] for p in files}
    if any(found[name] != list(want) for name, want in CB_Q8_FILES.items()):
        print("Hinweis: Das 8-Bit-Sprachmodell weicht vom gemessenen Stand ab (andere Paket-Version?). Es wird "
              "trotzdem benutzt – die Prüfung jedes Satzes bleibt an.", file=sys.stderr)
    mark.write_text(json.dumps(found) + "\n", encoding="utf-8")


def ensure_chatterbox(gruendlich: bool = False) -> dict:
    """Alles für Chatterbox in ~/.cache/rryum/: Python-Umgebung, Modelle, Turbo-Decoder, 8-Bit-Sprachmodell und
    die Spracherkennung für die Prüfung. Gibt die Pfade zurück."""
    with en_lock():
        py = ensure_en_venv("chatterbox")
        modelle = cache_dir() / "chatterbox-onnx" / CB_REV
        for name, (size, sha256) in CB_FILES.items():
            fetch_en(CB_URL + name, modelle / name, size, sha256, gruendlich)
        turbo = cache_dir() / "chatterbox-turbo-onnx" / CB_TURBO_REV
        for name, (size, sha256) in CB_TURBO_FILES.items():
            fetch_en(CB_TURBO_URL + name, turbo / name, size, sha256, gruendlich)
        ensure_q8(py, modelle, gruendlich)
        whisper = cache_dir() / "whisper-small.en" / WHISPER_REV
        for name, (size, sha256) in WHISPER_FILES.items():
            fetch_en(WHISPER_URL + name, whisper / name, size, sha256, gruendlich)
    return {"python": py, "modelle": modelle, "decoder": turbo / "onnx" / "conditional_decoder.onnx", "asr": whisper}


def ensure_kokoro(gruendlich: bool = False) -> dict:
    """Alles für Kokoro in ~/.cache/rryum/: Python-Umgebung, Modell und Stimmen."""
    with en_lock():
        py = ensure_en_venv("kokoro")
        folder = cache_dir() / "kokoro"
        for name, (size, sha256) in KOKORO_FILES.items():
            fetch_en(KOKORO_URL + name, folder / name, size, sha256, gruendlich)
    return {"python": py, "modell": folder / "kokoro-v1.0.onnx", "stimmen": folder / "voices-v1.0.bin"}


def mark_en_ready(engine: str) -> None:
    with contextlib.suppress(OSError):
        (cache_dir() / EN_BEREIT).write_text(f"{engine}\n", encoding="utf-8")


# ---------------------------------------------------------------- Englisch: Sprechen
def _run_live(cmd: list[str], timeout: float, stdin: str | None = None) -> subprocess.CompletedProcess:
    """Wie _run(), aber die Fortschritts-Zeilen des Hilfsskripts (stderr) erscheinen sofort, eingerückt auf
    stdout – ein langer Lauf ist so nie stumm. stderr steht danach trotzdem im Ergebnis (für Fehlermeldungen)."""
    try:
        proc = subprocess.Popen(cmd, stdin=subprocess.DEVNULL if stdin is None else subprocess.PIPE,
                                stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, encoding="utf-8",
                                errors="replace")
    except OSError as e:
        raise PiperError(f"{cmd[0]} lässt sich nicht starten ({e}).") from None
    out, err = [], []

    def pump_err():
        for line in proc.stderr:
            err.append(line)
            print("  " + _redact(line.rstrip()), flush=True)

    readers = [threading.Thread(target=lambda: out.append(proc.stdout.read()), daemon=True),
               threading.Thread(target=pump_err, daemon=True)]
    for t in readers:
        t.start()
    try:
        if stdin is not None:
            with contextlib.suppress(BrokenPipeError, OSError):
                proc.stdin.write(stdin)
            with contextlib.suppress(BrokenPipeError, OSError):
                proc.stdin.close()
        proc.wait(timeout=timeout)
    except subprocess.TimeoutExpired:
        proc.kill()
        proc.wait()
        raise PiperError(f"{Path(cmd[0]).name} hat nach {timeout:.0f} s nicht geantwortet und wurde "
                         "abgebrochen.") from None
    finally:
        for t in readers:
            t.join(timeout=30)
        for pipe in (proc.stdout, proc.stderr):
            with contextlib.suppress(OSError):
                pipe.close()
    return subprocess.CompletedProcess(cmd, proc.returncode, "".join(out), "".join(err))


def _helper_report(r: subprocess.CompletedProcess, label: str, count: int) -> dict:
    if r.returncode != 0:
        raise PiperError(f"{label} konnte den Text nicht sprechen:\n{_tail(r.stderr, 6)}")
    try:
        info = json.loads(r.stdout.strip().splitlines()[-1])
        names = [Path(str(item["datei"])).name for item in info["saetze"]]
        sample_rate = int(info["abtastrate"])
    except (ValueError, IndexError, KeyError, TypeError):
        raise PiperError(f"{label} hat keine verständliche Antwort geliefert:\n{_tail(r.stdout, 3)}") from None
    if len(names) != count or sample_rate <= 0:
        raise PiperError(f"{label} hat {len(names)} statt {count} Sätze geliefert.")
    info["_namen"], info["_rate"] = names, sample_rate
    return info


def report_check(items: list[dict], sentences: list[str], zeit: dict | None = None) -> None:
    """Ergebnis der Prüfung mit der Spracherkennung, kurz und deutsch (auf stdout; Problemsätze auf stderr)."""
    checked = [x for x in items if "fehler" in x]
    if not checked:
        return
    first = sum(1 for x in checked if x.get("versuche", 1) == 1 and x.get("fehler") == 0)
    redo = [(i, x) for i, x in enumerate(items, 1) if x.get("versuche", 1) > 1]
    bad = [(i, x) for i, x in enumerate(items, 1) if x.get("fehler", 0) > 0 or not x.get("anfang_ok", True)]
    line = f"Prüfung (Spracherkennung): {first} von {len(items)} Sätzen beim 1. Versuch richtig"
    if redo:
        line += ", neu gesprochen: " + ", ".join(f"Satz {i} ({x['versuche']} Versuche)" for i, x in redo)
    print(line + ".", flush=True)
    for i, x in bad:
        print(f"Hinweis: Satz {i} klingt evtl. nicht ganz sauber (bester von {x.get('versuche', 1)} Versuchen) – "
              f"gehört: „{x.get('gehoert', '')}“, Text: „{sentences[i - 1]}“. Bitte anhören.", file=sys.stderr)
    if zeit and zeit.get("faktor"):
        print(f"Rechenzeit: {zeit.get('gesamt_s')} s für {zeit.get('sprache_s')} s Sprache "
              f"({zeit['faktor']:g}-fach).", flush=True)


def synth_chatterbox(sentences: list[str], einstellung: dict, namen: list[str]) -> tuple[list[bytes], int]:
    """Spricht jeden Satz einzeln mit Chatterbox (ein Aufruf, Modelle einmal geladen) und prüft jeden Satz mit der
    Spracherkennung (bis zu "pruefen" Runden mit neuen Versuchen): (Audio je Satz, Abtastrate)."""
    if not CB_HELPER.is_file():
        raise PiperError(f"Das Hilfsskript {CB_HELPER} fehlt (gehört zum Repository).")
    teile = ensure_chatterbox()
    with tempfile.TemporaryDirectory(prefix="tts-chatterbox-") as tmp:
        vorlage = os.environ.get("RRYUM_VORLAGE", "").strip()
        if vorlage:  # Erzähler mit Akzent (studio/legenden/akzent): Vorlage einer freien Computerstimme, kein Mensch
            if not Path(vorlage).is_file():
                raise PiperError(f"Die Akzent-Vorlage {vorlage} fehlt.")
            schatten = Path(tmp) / "modelle"
            schatten.mkdir()
            for f in Path(teile["modelle"]).iterdir():
                if not f.name.startswith("default_voice.wav"):
                    (schatten / f.name).symlink_to(f)
            (schatten / "default_voice.wav").symlink_to(Path(vorlage).resolve())
            teile = {**teile, "modelle": schatten}
        cmd = [str(teile["python"]), "-I", str(CB_HELPER), "--saetze", "--modelle", str(teile["modelle"]),
               "--decoder", str(teile["decoder"]), "--ordner", tmp,
               "--exaggeration", f"{einstellung['exaggeration']:g}", "--cfg", f"{einstellung['cfg']:g}",
               "--temperature", f"{einstellung['temperature']:g}", "--threads", str(einstellung["threads"]),
               "--asr", str(teile["asr"]), "--pruefen", str(einstellung["pruefen"])]
        r = _run_live(cmd, timeout=1200 + 300 * len(sentences),
                      stdin=json.dumps({"saetze": sentences, "namen": namen}, ensure_ascii=False))
        info = _helper_report(r, "Chatterbox", len(sentences))
        pcm = [read_wav(Path(tmp) / name, info["_rate"]) for name in info["_namen"]]
    report_check(info["saetze"], sentences, info.get("zeit"))
    mark_en_ready("chatterbox")
    return pcm, info["_rate"]


def synth_kokoro(sentences: list[str], voice: str, speed: float, einstellung: dict) -> tuple[list[bytes], int]:
    """Spricht jeden Satz einzeln mit Kokoro (ein Aufruf, Modell einmal geladen): (Audio je Satz, Abtastrate)."""
    if not KOKORO_HELPER.is_file():
        raise PiperError(f"Das Hilfsskript {KOKORO_HELPER} fehlt (gehört zum Repository).")
    problem = en_voice_problem("kokoro", voice)
    if problem:
        raise PiperError(problem)
    teile = ensure_kokoro()
    with tempfile.TemporaryDirectory(prefix="tts-kokoro-") as tmp:
        r = _run([str(teile["python"]), "-I", str(KOKORO_HELPER), "--saetze", "--modell", str(teile["modell"]),
                  "--stimmen", str(teile["stimmen"]), "--stimme", voice, "--tempo", f"{speed:g}",
                  "--threads", str(min(4, einstellung.get("threads", 2))), "--ordner", tmp],
                 timeout=600 + 60 * len(sentences), stdin=json.dumps(sentences, ensure_ascii=False))
        info = _helper_report(r, "Kokoro", len(sentences))
        pcm = [read_wav(Path(tmp) / name, info["_rate"]) for name in info["_namen"]]
    mark_en_ready("kokoro")
    return pcm, info["_rate"]


def list_en_voices() -> None:
    print("Englische Stimmen (studio/ENGLISCH.md; Auswahl in studio/config.json „stimme_en“):")
    print(f"  {'chatterbox':<11} {'standard':<12} Erzähler mit viel Gefühl – Standard (eingebaute Stimme, kein Klonen)")
    print(f"  {'kokoro':<11} {'am_santa':<12} fröhlicher älterer Mann, lebhaft – mit \"speed\": 1.2")
    print(f"  {'kokoro':<11} {'af_heart':<12} warme, sehr deutliche Frauenstimme – schnell, wenig Gefühl")
    print(f"  {'kokoro':<11} {'bm_lewis':<12} britischer Mann, deutlich, wenig Gefühl")
    print("  weitere Kokoro-Stimmen: " + ", ".join(v for v in KOKORO_STIMMEN if v not in ("am_santa", "af_heart",
                                                                                          "bm_lewis")))


def prepare_en(engine: str, voice: str, speed: float, einstellung: dict) -> None:
    """--vorbereiten --sprache en: englische Stimme installieren (gründlich geprüft) und mit einem Testsatz prüfen."""
    print(f"Stimme: englisch – {en_label(engine, voice, speed, einstellung)}", flush=True)
    try:
        if engine == "chatterbox":
            ensure_chatterbox(gruendlich=True)
        else:
            ensure_kokoro(gruendlich=True)
        with tempfile.TemporaryDirectory(prefix="tts-test-en-") as tmp:
            timings = make_voice([(EN_TESTSATZ, EN_TESTSATZ)], Path(tmp) / "test.mp3", engine=engine, rate=speed,
                                 voice=voice, pause=0.4, einstellung=einstellung, namen=[])
    except PiperError as e:
        fail(str(e))
    except OSError as e:
        fail(f"Dateifehler bei der englischen Stimme: {e}")
    mark_en_ready(engine)
    print(f"Bereit: englische Stimme {engine} (Testsatz {timings['dauer']:.1f} s, Ablage {cache_dir()}).")


def main_en(a, story: dict, text: str, aussprache: dict[str, str]) -> None:
    """Englischer Teil von main(): Stimme aus „stimme_en“ (oder --engine/--voice/--rate), Prüfungen, Sprechen."""
    einstellung = stimme_en_setting()
    for hinweis in einstellung.get("hinweise", []):
        print(f"Hinweis: {hinweis}", file=sys.stderr)
    if a.engine in ("google", "piper"):
        fail(f"--engine {a.engine} spricht nur Deutsch. Englisch: --engine chatterbox (Standard) oder kokoro.")
    engine = a.engine if a.engine in EN_ENGINES else einstellung["engine"]
    if engine != einstellung["engine"]:  # andere Engine als in config.json: deren Standard, Rest bleibt
        keep = {k: einstellung[k] for k in ("satzpause", "pruefen", "threads")}
        einstellung = {**en_setting_from({"engine": engine}), **keep}
    voice = a.voice or einstellung["voice"]
    problem = en_voice_problem(engine, voice)
    if problem:
        fail(problem)
    if engine == "kokoro":
        speed = einstellung["speed"] if a.rate is None else a.rate
        if not 0.5 <= speed <= 2.0:
            fail(f"Das Tempo der Kokoro-Stimme muss zwischen 0.5 und 2.0 liegen (ist {speed:g}).")
    else:
        speed = 1.0
        if a.rate is not None:
            print("Hinweis: --rate gilt bei Chatterbox nicht – es spricht in seinem eigenen, gemessenen Tempo.",
                  file=sys.stderr)
    pause = (a.pause if a.pause is not None else einstellung["satzpause"] if einstellung["satzpause"] is not None
             else pause_setting())
    probleme = englisch_probleme(text)
    if probleme:
        fail(f"Story {a.story}: Der englische Text würde falsch in Sätze geteilt:\n  - " + "\n  - ".join(probleme))
    sentences = voice_sentences_en(text, aussprache)
    orig = original_satzzahl(story, a.story)
    if orig and orig[0] != len(sentences):
        fail(f"Story {a.story} hat {len(sentences)} Sätze, das Original {orig[1].name} hat {orig[0]}. Übersetzt wird "
             "Satz für Satz (gleiche Zahl, gleiche Reihenfolge) – sonst passen die Satz-Anker der Drehbücher (S03) "
             "nicht mehr. Ein Satz endet nach . ! ? : und Leerzeichen (studio/ENGLISCH.md).")
    if isinstance(story.get("original"), str) and story["original"].strip() and orig is None:
        print(f"Hinweis: Das Original {story['original']} ist nicht lesbar – die Satzzahl ist nicht geprüft.",
              file=sys.stderr)
    if not any(said for _, said in sentences):
        fail(f"Story {a.story} hat keinen Sprechtext im Feld „text“.")
    try:
        pausen = pausen_lesen(story, len(sentences))  # z. B. {15: 1.0} – längere Stille nach einzelnen Sätzen
    except ValueError as e:
        fail(f"Story {a.story}: {e}")
    if aussprache:
        print("Aussprache nur für die Stimme: " + ", ".join(f"{wort} → {laut}" for wort, laut in aussprache.items()))
        for wort, laut in aussprache.items():
            if aussprechen(text, {wort: laut}) == text:
                print(f"Hinweis: „{wort}“ aus „aussprache“ kommt im Text nicht vor.", file=sys.stderr)
    grenze = max_seconds_setting() - NACHLAUF
    schaetzung, words, count = en_dauer_schaetzung(text, pause, pausen)
    if schaetzung > grenze:
        print(f"Hinweis: geschätzt ≈ {schaetzung:.0f} s Sprache ({words} Wörter, {count} Sätze) – länger als "
              f"{grenze:g} s (max_seconds minus Nachlauf). Kürzen: Wörter ÷ {EN_WORTE_PRO_S:g} + {pause:g} s je "
              "Satzpause.", file=sys.stderr)
    label = en_label(engine, voice, speed, einstellung)
    print(f"Stimme: englisch – {label}", flush=True)
    if pausen:
        print(pausen_text(pausen, pause))
    timings = voice_or_fail(sentences, a.out, engine=engine, rate=speed, voice=voice, pause=pause,
                            einstellung=einstellung, namen=asr_namen([said for _, said in sentences], aussprache),
                            **({"pausen": pausen} if pausen else {}))
    print(f"Stimme gespeichert: {a.out} ({a.out.stat().st_size // 1024} KB, {timings['dauer']:.1f} s, "
          f"Stimme {engine} {voice}, Satzpause {pause:.2f} s)")
    if timings["dauer"] > grenze:
        print(f"Hinweis: Die Stimme ist {timings['dauer']:.1f} s lang – mit {NACHLAUF:g} s Nachlauf länger als "
              f"max_seconds ({grenze + NACHLAUF:g} s). Den Text kürzen und die Stimme neu machen.", file=sys.stderr)
    if a.zeiten is not None:
        try:
            write_timings(a.zeiten, timings)
        except OSError as e:
            fail(f"Die Satzzeiten lassen sich nicht nach {a.zeiten} schreiben ({e}).")
        last = timings["saetze"][-1]["ende"] if timings["saetze"] else 0.0
        print(f"Satzzeiten gespeichert: {a.zeiten} ({len(timings['saetze'])} Sätze, Sprache bis {last:.2f} s, "
              f"Datei {timings['dauer']:.2f} s)")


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
    ap = Parser(description="Erzeugt die Erzählstimme (MP3) – deutsch kostenlos mit Piper oder mit "
                            "Google Cloud Text-to-Speech, englisch mit Chatterbox oder Kokoro – und auf Wunsch die "
                            "echten Satzzeiten (--zeiten).",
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
                       "Stimme thorsten-medium: Datensatz und Basismodell CC0.\n"
                       "Englisch (\"sprache\": \"en\" in der Geschichte oder --sprache en, studio/ENGLISCH.md): "
                       "Stimme aus \"stimme_en\"\nin studio/config.json – Standard Chatterbox (MIT, eingebaute "
                       "Standardstimme, jeder Satz mit Spracherkennung\ngeprüft), Alternative Kokoro (Apache-2.0, "
                       "z. B. --engine kokoro --voice am_santa --rate 1.2). Gleiche Zeiten-Datei.\n"
                       "Einrichten: --vorbereiten --sprache en (einmalig ca. 4 GB laden, 5 GB in ~/.cache/rryum/).")
    ap.add_argument("-h", "--help", action="help", help="diese Hilfe anzeigen und beenden")
    ap.add_argument("--story", type=Path, help="Story-JSON mit dem Sprechtext im Feld „text“")
    ap.add_argument("--out", type=Path, help="Ziel-Datei, z. B. work/001.mp3 (.wav = WAV)")
    ap.add_argument("--zeiten", type=Path, metavar="DATEI",
                    help="zusätzlich die echten Satzzeiten als JSON speichern, z. B. work/001-zeiten.json "
                         "(für die Animation und die Ein-Wort-Untertitel von make_video.py)")
    ap.add_argument("--pause", type=float, metavar="S",
                    help=f"hörbare Pause zwischen zwei Sätzen in Sekunden, 0–{MAX_PAUSE:g} (Standard: "
                         f"\"satzpause\" aus studio/config.json, sonst {DEFAULT_PAUSE})")
    ap.add_argument("--sprache", choices=SPRACHEN,
                    help="de oder en (Standard: Feld \"sprache\" der Geschichte, sonst de); en = englische Stimme")
    ap.add_argument("--engine", choices=ENGINES + EN_ENGINES, default="auto",
                    help="auto (Standard): kostenlos (Piper); Google nur mit \"stimme\": \"google\" in config.json; "
                         "englisch: chatterbox oder kokoro (Standard aus \"stimme_en\")")
    ap.add_argument("--voice",
                    help=f"Google-Stimme (Standard: {DEFAULT_VOICE}); Piper hat nur {PIPER_LABEL}; englisch: "
                         f"{CHATTERBOX_STIMME} (Chatterbox) oder eine Kokoro-Stimme wie {KOKORO_STANDARD}")
    ap.add_argument("--rate", type=float,
                    help="Sprechtempo 0.25–4.0 (Standard: 1.1; englisch nur Kokoro, Standard \"speed\" aus stimme_en)")
    ap.add_argument("--vorbereiten", action="store_true",
                    help="Stimme einrichten + Testsatz, dann beenden (Exit 0 = bereit, 1 = Fehler); "
                         "mit --sprache en die englische")
    ap.add_argument("--list-voices", action="store_true",
                    help="deutsche (mit --sprache en: englische) Stimmen anzeigen und beenden")
    a = ap.parse_args()
    sprache = a.sprache or ("en" if a.engine in EN_ENGINES else None)  # --engine chatterbox/kokoro heißt Englisch
    if a.sprache == "de" and a.engine in EN_ENGINES:
        ap.error(f"--engine {a.engine} spricht nur Englisch (--sprache en).")
    if a.rate is not None and not 0.25 <= a.rate <= 4.0:
        ap.error("--rate muss zwischen 0.25 und 4.0 liegen.")

    if (a.vorbereiten or a.list_voices) and sprache == "en":
        if a.vorbereiten and (a.story or a.out):
            print("Hinweis: --vorbereiten richtet nur ein; --story/--out werden ignoriert.", file=sys.stderr)
        if a.list_voices and not a.vorbereiten:
            list_en_voices()
            return
        einstellung = stimme_en_setting()
        engine = a.engine if a.engine in EN_ENGINES else einstellung["engine"]
        if engine != einstellung["engine"]:
            einstellung = {**en_setting_from({"engine": engine}),
                           **{k: einstellung[k] for k in ("satzpause", "pruefen", "threads")}}
        voice = a.voice or einstellung["voice"]
        problem = en_voice_problem(engine, voice)
        if problem:
            fail(problem)
        speed = einstellung["speed"] if a.rate is None or engine != "kokoro" else a.rate
        prepare_en(engine, voice, speed, einstellung)
        return
    engine = choose_engine(a.engine)
    given = {"voice": a.voice, "rate": a.rate}  # für Englisch: was wirklich angegeben wurde
    if a.voice is None:
        a.voice = DEFAULT_VOICE
    if a.rate is None:
        a.rate = 1.1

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
    if a.pause is not None and not (math.isfinite(a.pause) and 0 <= a.pause <= MAX_PAUSE):
        ap.error(f"--pause muss zwischen 0 und {MAX_PAUSE:g} Sekunden liegen.")
    if a.zeiten is not None and a.zeiten.resolve() == a.out.resolve():
        ap.error("--zeiten und --out müssen verschiedene Dateien sein.")
    if engine == "google" and sprache != "en":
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
    story_sprache = story.get("sprache") if isinstance(story, dict) else None
    if story_sprache is not None and story_sprache not in SPRACHEN:
        fail(f"Story {a.story}: „sprache“ muss \"de\" oder \"en\" sein (ist {json.dumps(story_sprache)}).")
    if a.sprache and story_sprache and a.sprache != story_sprache:
        print(f"Hinweis: Die Geschichte hat \"sprache\": \"{story_sprache}\" – gesprochen wird wie verlangt "
              f"(--sprache {a.sprache}).", file=sys.stderr)
    if (a.sprache or story_sprache or sprache or "de") == "en":  # --sprache, dann die Geschichte, dann --engine
        a.voice, a.rate = given["voice"], given["rate"]
        main_en(a, story, text, aussprache)
        return
    if a.engine in EN_ENGINES:
        fail(f"--engine {a.engine} spricht nur Englisch – die Geschichte {a.story.name} ist deutsch.")
    # nur fürs Sprechen; die Untertitel nimmt make_video.py aus dem Story-Text (über die Satzzeiten)
    spoken = aussprechen(speech_text(text), aussprache)
    if not spoken:
        fail(f"Story {a.story} hat keinen Sprechtext im Feld „text“.")
    if aussprache:
        print("Aussprache nur für die Stimme: " + ", ".join(f"{wort} → {laut}" for wort, laut in aussprache.items()))
        for wort, laut in aussprache.items():
            if aussprechen(text, {wort: laut}) == text:
                print(f"Hinweis: „{wort}“ aus „aussprache“ kommt im Text nicht vor.", file=sys.stderr)
    try:
        pausen = pausen_lesen(story, len(split_sentences(text)))  # z. B. {15: 1.0}
    except ValueError as e:
        fail(f"Story {a.story}: {e}")

    if engine == "google" and a.zeiten is None:  # wie bisher: Googles MP3 unverändert, Pausen von Google
        if a.pause is not None:
            print("Hinweis: --pause gilt bei Google nur zusammen mit --zeiten; ohne --zeiten setzt Google die "
                  "Pausen selbst.", file=sys.stderr)
        if pausen:
            print("Hinweis: „pausen“ der Geschichte gilt bei Google nur zusammen mit --zeiten; ohne --zeiten setzt "
                  "Google die Pausen selbst.", file=sys.stderr)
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
    if pausen:
        print(pausen_text(pausen, pause))
    timings = voice_or_fail(sentences, a.out, engine=engine, rate=a.rate, voice=a.voice, pause=pause,
                            **({"pausen": pausen} if pausen else {}))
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
