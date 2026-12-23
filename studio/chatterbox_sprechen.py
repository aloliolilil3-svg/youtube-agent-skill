#!/usr/bin/env python3
"""Hilfsskript für tts.py: englische Stimme mit Chatterbox (Resemble AI, MIT) – nicht direkt aufrufen.

tts.py startet es mit dem Python der eigenen Umgebung ~/.cache/rryum/chatterbox-venv (dort stecken
onnxruntime, numpy, onnx, tokenizers und faster-whisper) und mit -I:
  PY -I studio/chatterbox_sprechen.py --check
  PY -I studio/chatterbox_sprechen.py --quantisieren --modelle DIR
      → DIR/onnx/language_model_q8.onnx (+ _data): 8-Bit-Fassung des Sprachmodells (aus language_model.onnx)
  PY -I studio/chatterbox_sprechen.py --saetze --modelle DIR --decoder TURBO.onnx --ordner OUT
        [--exaggeration 0.6] [--cfg 0.4] [--temperature 0.8] [--threads 4] [--asr WHISPER_DIR] [--pruefen 6]
      stdin: {"saetze": ["…", …], "namen": ["Jori", …]} (oder nur die Liste der Sätze), UTF-8
      → OUT/satz-001.wav, satz-002.wav … (16 Bit, mono, 24 kHz), letzte Zeile auf stdout: JSON-Bericht
Ausgabe: eine Zeile JSON auf stdout. Exit 0 = ok, 1 = Fehler (Meldung auf stderr), Fortschritt auf stderr.

Wie gemessen (Stimmen-Vergleich vom 23.12.2026, Platz 1): eingebaute Standardstimme (default_voice.wav, kein
Klonen), exaggeration 0.6, cfg 0.4, Temperatur 0.8, Sprachmodell als 8-Bit (q8), Turbo-Decoder, 4 Threads.
Jeder Satz bekommt einen eigenen T3-Lauf (eigene Melodie, Satzzeiten wie bei Piper); mehrere Sätze teilen sich
einen Decoder-Aufruf (durch Stille-Tokens getrennt, an exakten Token-Grenzen geschnitten, 960 Abtastwerte je
Token). Vor der 16-Bit-Wandlung −6 dB Kopfraum (GAIN), sonst übersteuern laute Stellen.

Prüfung (--asr): Jeder Satz wird mit faster-whisper small.en angehört. Hört die Erkennung ein Wort anders
(nach Abgleich von Schreibweisen, Zahlen, gleich klingenden Wörtern und Namen), wird der Satz neu gesprochen –
höchstens --pruefen Runden: Runde r nimmt den Seed 1000 + 100·r + Satznummer, ab Runde 3 Temperatur 0.6,
ungerade Runden mit kurzer Stille vor dem Satz. Genommen wird der beste Versuch (am wenigsten Fehler, dann
sauberer Satzanfang, dann natürliches Ende). Gleiche Seeds ergeben gleiche Sätze; der Decoder schwankt leicht.

Unterschiede zur Beispiel-Anleitung des ONNX-Exports, damit es wie die Original-Implementierung klingt
(chatterbox/tts.py + models/t3/t3.py): Classifier-free Guidance (Batch aus 2, Text-Einbettung in der zweiten
Zeile genullt), Sampling mit Temperatur, Wiederholungs-Strafe 1.2, min_p 0.05, top_p 1.0; Einbettungen in numpy
aus den embed_tokens-Gewichten; punc_norm() wie im Original und die 40-ms-Blende von S3Gen.
Kein Wasserzeichen (resemble-perth braucht PyTorch) – darum steht „AI voice“ in der Videobeschreibung.
"""
import argparse
import json
import os
import re
import struct
import sys
import time
import unicodedata
import wave

SR = 24000
SAMPLES_PER_TOKEN = 960  # 25 Sprach-Tokens pro Sekunde
START_SPEECH, STOP_SPEECH, SILENCE = 6561, 6562, 4299
START_TEXT, STOP_TEXT = 255, 0
N_LAYERS, N_KV, HEAD_DIM = 30, 16, 64
PAD = 4          # Stille-Tokens um jeden Satz innerhalb eines Decoder-Aufrufs (160 ms)
DEC_MAX = 400    # höchstens so viele Tokens pro Decoder-Aufruf
VORLAUF = 3      # erzwungene Stille-Tokens vor einem Satz (siehe vorlauf_fuer)
GAIN = 0.5       # −6 dB Kopfraum: S3Gen übersteuert sonst laute Stellen; tts.py bringt die Lautheit danach auf −16 LUFS
SEED_BASIS = 1000
SPAET_TEMPERATUR = 0.6  # ab Runde 3 (weniger Zufall)


# ---------------------------------------------------------------- Text (wie die Original-Implementierung)
def punc_norm(text: str) -> str:
    """Dieselbe Bereinigung wie chatterbox.tts.punc_norm (Original-Implementierung)."""
    if len(text) == 0:
        return "You need to add some text for me to talk."
    if text[0].islower():
        text = text[0].upper() + text[1:]
    text = " ".join(text.split())
    for old, new in [("...", ", "), ("\u2026", ", "), (":", ","), (" - ", ", "), (";", ", "),
                     ("\u2014", "-"), ("\u2013", "-"), (" ,", ","), ("\u201c", "\""), ("\u201d", "\""),
                     ("\u2018", "'"), ("\u2019", "'")]:
        text = text.replace(old, new)
    text = text.rstrip(" ")
    if not any(text.endswith(p) for p in {".", "!", "?", "-", ","}):
        text += "."
    return text


def vorlauf_fuer(text: str, n: int, modus: str = "vokal") -> int:
    """Erzwungene Stille-Tokens vor diesem Satz. Gemessen (36 Sätze × 2 Seeds, ex 0.6, q8): Mit 3 Tokens waren
    Sätze mit Vokal am Anfang 30/30-mal richtig (ohne: 24/30, oft ein zusätzliches „äh“), Sätze mit Konsonant
    am Anfang wurden aber angeschnitten (32/42, ohne: 39/42). Darum standardmäßig nur vor einem Vokal."""
    if modus == "immer":
        return n
    m = re.search(r"[A-Za-z]", text)
    return n if m and m.group().upper() in "AEIOU" else 0


def runde_einstellung(runde: int, satz: int, temperatur: float) -> tuple[int, float, str]:
    """(Seed, Temperatur, Vorlauf-Modus) für Satz satz (ab 1) in Runde runde (0 = erster Versuch)."""
    if runde == 0:
        return SEED_BASIS + satz, temperatur, "vokal"
    return (SEED_BASIS + 100 * runde + satz, temperatur if runde < 3 else min(temperatur, SPAET_TEMPERATUR),
            "immer" if runde % 2 else "vokal")


# ---------------------------------------------------------------- Abgleich mit der Spracherkennung (reines Python)
ONES = ("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen "
        "seventeen eighteen nineteen").split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
# gleich klingende Wörter: Die Erkennung kann sie nicht unterscheiden – sie zählen als gleich
GLEICH_KLINGEND = [
    "your youre", "their there theyre", "its", "to too two", "for four fore", "by buy bye", "here hear",
    "no know", "new knew", "right write", "one won", "eight ate", "whole hole", "see sea", "sun son",
    "where wear", "weather whether", "tail tale", "flower flour", "which witch", "meet meat", "piece peace",
    "break brake", "gray grey", "okay ok", "allright alright", "mom mum", "hi high", "dear deer", "bear bare",
    "be bee", "blue blew", "night knight", "made maid", "mail male", "pair pear", "plane plain", "rain reign",
    "road rode", "sail sale", "seen scene", "so sew", "some sum", "steal steel", "through threw", "wait weight",
    "way weigh", "week weak", "would wood", "aloud allowed", "bored board", "sent cent scent", "i eye",
    "flew flu", "grown groan", "heal heel", "our hour", "not knot", "nose knows", "roll role", "waist waste",
    "missed mist", "past passed", "wont won't", "cannot cant", "ill aisle isle", "were we're", "hey hay",
    "mister mr", "missus mrs", "miss ms", "doctor dr", "kay k", "grandpa granpa", "grandma granma", "teddy tedy",
]
KANON = {w: grp.split()[0] for grp in GLEICH_KLINGEND for w in grp.split()}
NAME_MIN = 0.6  # Ähnlichkeit (Lautform), ab der ein Name als richtig gilt


def zahl_woerter(n: int) -> str:
    if n < 20:
        return ONES[n]
    if n < 100:
        return TENS[n // 10] + ("" if n % 10 == 0 else " " + ONES[n % 10])
    if n < 1000:
        rest = n % 100
        return ONES[n // 100] + " hundred" + ("" if rest == 0 else " " + zahl_woerter(rest))
    for wert, name in ((10 ** 9, "billion"), (10 ** 6, "million"), (1000, "thousand")):
        if n >= wert:
            kopf, rest = divmod(n, wert)
            return zahl_woerter(kopf) + " " + name + ("" if rest == 0 else " " + zahl_woerter(rest))
    return str(n)


def woerter(text: str) -> list[str]:
    """Wörter für den Abgleich: klein, ohne Satzzeichen und Apostrophe, Zahlen als Wörter, Bindestrich = Leerzeichen."""
    t = unicodedata.normalize("NFKD", str(text)).encode("ascii", "ignore").decode("ascii").lower()
    t = re.sub(r"(\d),(\d{3})", r"\1\2", t)
    t = re.sub(r"\d+", lambda m: " " + zahl_woerter(int(m.group()[:12])) + " ", t)
    t = t.replace("'", "").replace("-", " ")
    t = re.sub(r"[^a-z ]+", " ", t)
    return t.split()


def kanon(wort: str) -> str:
    return KANON.get(wort, wort)


def lautform(wort: str) -> str:
    """Grobe Lautform für Namen (wie man ihn schreiben könnte, wenn man ihn nur hört)."""
    w = wort.lower()
    for alt, neu in (("ph", "f"), ("ck", "k"), ("qu", "kw"), ("x", "ks"), ("c", "k"), ("z", "s"), ("ey", "i"),
                     ("ie", "i"), ("ee", "i"), ("ea", "i"), ("y", "i"), ("oo", "u"), ("ou", "u"), ("w", "v"),
                     ("dt", "t"), ("th", "t"), ("h", "")):
        w = w.replace(alt, neu)
    return re.sub(r"(.)\1+", r"\1", w)


def abstand(a: str, b: str) -> int:
    d = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        prev, d[0] = d[0], i
        for j, y in enumerate(b, 1):
            cur = min(d[j] + 1, d[j - 1] + 1, prev + (x != y))
            prev, d[j] = d[j], cur
    return d[len(b)]


def aehnlich(a: str, b: str) -> float:
    a, b = lautform(a), lautform(b)
    if not a or not b:
        return 0.0
    return 1.0 - abstand(a, b) / max(len(a), len(b))


def gleich(soll: str, ist: str, namen: frozenset) -> bool:
    """Gleiches Wort – oder bei einem Namen eine ähnliche Lautform mit gleichem ersten Laut (Jori/Jory, Bolzen/
    Bolsen). Der gleiche erste Laut verhindert, dass eine zusätzliche Silbe vorn („uh Jori“) als Name durchgeht."""
    if soll == ist or kanon(soll) == kanon(ist):
        return True
    if soll not in namen or len(soll) < 3:
        return False
    a, b = lautform(soll), lautform(ist)
    return bool(a and b) and a[0] == b[0] and aehnlich(soll, ist) >= NAME_MIN


def vergleich(soll_text: str, ist_text: str, namen=()) -> dict:
    """Wort-Abgleich zwischen Sprechtext (soll) und dem, was die Erkennung gehört hat (ist).

    fehler = kleinste Zahl von Wörtern, die fehlen, zu viel oder anders sind. Gleich zählen: Schreibweisen
    (gray/grey, 60/sixty), gleich klingende Wörter (your/you're), Namen mit ähnlicher Lautform (Jori/Jory) –
    auch wenn die Erkennung einen Namen in zwei oder drei Wörter teilt (Eck Hausen) oder zwei Wörter
    zusammenzieht (all right/alright). anfang_ok = die ersten beiden Wörter stimmen ohne zusätzliche Silbe davor.
    """
    namen = frozenset(w for n in namen for w in woerter(n))
    s, h = woerter(soll_text), woerter(ist_text)
    big = 10 ** 6
    d = [[big] * (len(h) + 1) for _ in range(len(s) + 1)]
    d[0][0] = 0
    for i in range(len(s) + 1):
        for j in range(len(h) + 1):
            if i == 0 and j == 0:
                continue
            best = big
            if i > 0:
                best = min(best, d[i - 1][j] + 1)
            if j > 0:
                best = min(best, d[i][j - 1] + 1)
            if i > 0 and j > 0:
                best = min(best, d[i - 1][j - 1] + (0 if gleich(s[i - 1], h[j - 1], namen) else 1))
            for k in (2, 3):  # ein Soll-Wort = k gehörte Wörter (zusammengeschrieben)
                if i > 0 and j >= k and gleich(s[i - 1], "".join(h[j - k:j]), namen):
                    best = min(best, d[i - 1][j - k])
            if i >= 2 and j > 0 and gleich("".join(s[i - 2:i]), h[j - 1], namen):
                best = min(best, d[i - 2][j - 1])
            d[i][j] = best
    k = min(2, len(s))
    return {"fehler": d[len(s)][len(h)], "woerter": len(s), "anfang_ok": any(d[k][j] == 0 for j in range(len(h) + 1))}


def bewertung(info: dict) -> tuple:
    """Kleiner = besser: Fehler, dann sauberer Anfang, dann natürliches Satzende."""
    return info.get("fehler", 0), not info.get("anfang_ok", True), info.get("ende") != "eos"


def ist_gut(info: dict) -> bool:
    return info.get("fehler", 0) == 0 and info.get("anfang_ok", True) and info.get("ende") == "eos"


# ---------------------------------------------------------------- Audio
def read_wav_float(path):
    """Mono-WAV (PCM16 oder float32) als float32-Array + Abtastrate."""
    import numpy as np
    with open(path, "rb") as f:
        b = f.read()
    if b[:4] != b"RIFF" or b[8:12] != b"WAVE":
        raise ValueError(f"{path} ist keine WAV-Datei")
    i, fmt = 12, None
    while i + 8 <= len(b):
        cid, size = b[i:i + 4], struct.unpack("<I", b[i + 4:i + 8])[0]
        if cid == b"fmt ":
            fmt = struct.unpack("<HHIIHH", b[i + 8:i + 24])
        elif cid == b"data" and fmt:
            tag, ch, sr, _, _, bits = fmt
            raw = b[i + 8:i + 8 + size]
            if tag == 3 and bits == 32:
                x = np.frombuffer(raw, dtype="<f4")
            elif tag == 1 and bits == 16:
                x = np.frombuffer(raw, dtype="<i2").astype(np.float32) / 32768.0
            else:
                raise ValueError(f"WAV-Format {tag}/{bits} wird nicht unterstützt")
            if ch > 1:
                x = x.reshape(-1, ch).mean(axis=1)
            return x.astype(np.float32), sr
        i += 8 + size + (size & 1)
    raise ValueError(f"{path}: keine Audiodaten")


def write_pcm16(path, wav) -> tuple[int, float]:
    """Schreibt wav (float, ±1) mit GAIN als 16-Bit-WAV; gibt (Abtastwerte, Spitze nach GAIN) zurück."""
    import numpy as np
    wav = np.asarray(wav, dtype=np.float32) * GAIN
    peak = float(np.abs(wav).max()) if len(wav) else 0.0
    pcm = (np.clip(wav, -1.0, 1.0) * 32767.0).round().astype("<i2")
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    return len(pcm), peak


# ---------------------------------------------------------------- Modell
class Chatterbox:
    def __init__(self, modelle, decoder, threads=4):
        import numpy as np
        import onnx
        import onnxruntime as ort
        from onnx import numpy_helper
        from tokenizers import Tokenizer
        self.np = np
        d = os.path.join(modelle, "onnx")
        so = ort.SessionOptions()
        so.intra_op_num_threads = threads
        so.inter_op_num_threads = 1
        so.execution_mode = ort.ExecutionMode.ORT_SEQUENTIAL
        so.graph_optimization_level = ort.GraphOptimizationLevel.ORT_ENABLE_ALL
        so.add_session_config_entry("session.intra_op.allow_spinning", "0")  # kein Warten im Leerlauf
        so.add_session_config_entry("session.inter_op.allow_spinning", "0")
        prov = ["CPUExecutionProvider"]
        t = time.time()
        self.enc = ort.InferenceSession(os.path.join(d, "speech_encoder.onnx"), so, providers=prov)
        self.dec = ort.InferenceSession(decoder, so, providers=prov)
        self.lm = ort.InferenceSession(os.path.join(d, "language_model_q8.onnx"), so, providers=prov)
        self.lm_out = [o.name for o in self.lm.get_outputs()]
        m = onnx.load(os.path.join(d, "embed_tokens.onnx"))  # Einbettungs-Tabellen
        w = {i.name: numpy_helper.to_array(i) for i in m.graph.initializer}
        emo_name = next(n.input[1] for n in m.graph.node if n.output[0] == "/emotion_adv_fc/MatMul_output_0")
        self.text_emb = w["text_emb.weight"]
        self.text_pos = w["text_pos_emb.weight"]
        self.speech_emb = w["speech_emb.weight"]
        self.speech_pos = w["speech_pos_emb.weight"]
        self.emo_w = w[emo_name].reshape(-1)  # Linear(1, 1024, bias=False)
        self.tok = Tokenizer.from_file(os.path.join(modelle, "tokenizer.json"))
        self.load_seconds = time.time() - t
        self.voice = None

    def set_voice(self, wav_path):
        np = self.np
        audio, sr = read_wav_float(wav_path)
        if sr != SR:
            raise ValueError(f"Die Stimme muss {SR} Hz haben (hat {sr}).")
        cond, tokens, spk, feat = self.enc.run(None, {"audio_values": audio[None, :].astype(np.float32)})
        self.voice = {"cond": cond, "prompt_tokens": tokens, "spk": spk, "feat": feat}

    def t3(self, text, exaggeration=0.6, cfg=0.4, temperature=0.8, rep_pen=1.2, min_p=0.05,
           top_p=1.0, seed=1, vorlauf=0):
        """Sprach-Tokens für einen Satz und wie er endete ("eos" oder "max_tokens"). vorlauf = Stille-Tokens, die
        vorne erzwungen werden (nicht gezogen, nicht bestraft, nicht im Ergebnis)."""
        np = self.np
        rng = np.random.default_rng(seed)
        ids = [START_TEXT] + self.tok.encode(text, add_special_tokens=False).ids + [STOP_TEXT]
        n = len(ids)
        tpos = self.text_pos[np.arange(n)]
        text_c = self.text_emb[ids] + tpos
        speech0 = self.speech_emb[START_SPEECH] + self.speech_pos[0]
        emo = (exaggeration * self.emo_w)[None, :]
        cond = self.voice["cond"][0]
        rows = [np.concatenate([cond, emo, text_c, speech0[None], speech0[None]], axis=0)]
        if cfg > 0:  # zweite Zeile ohne Text (Positionen bleiben), wie t3.py
            rows.append(np.concatenate([cond, emo, tpos, speech0[None], speech0[None]], axis=0))
        x = np.stack(rows).astype(np.float32)
        b, total, _ = x.shape
        past = {f"past_key_values.{layer}.{kv}": np.zeros((b, N_KV, 0, HEAD_DIM), np.float32)
                for layer in range(N_LAYERS) for kv in ("key", "value")}
        max_new = min(1000, 80 + 7 * len(text)) + vorlauf  # ohne Ausrichtungs-Prüfung: Länge begrenzen
        generated, sampled = [START_SPEECH], [START_SPEECH]
        out = None
        for i in range(max_new):
            res = self.lm.run(None, dict(inputs_embeds=x, attention_mask=np.ones((b, total), np.int64), **past))
            logits = res[0][:, -1, :].astype(np.float64)
            for j, name in enumerate(self.lm_out[1:]):
                past[name.replace("present.", "past_key_values.")] = res[1 + j]
            if i < vorlauf:
                generated.append(SILENCE)
                e = (self.speech_emb[SILENCE] + self.speech_pos[i + 1]).astype(np.float32)
                x = np.repeat(e[None, None, :], b, axis=0)
                total += 1
                continue
            lg = logits[0] + cfg * (logits[0] - logits[1]) if cfg > 0 else logits[0]
            if temperature != 1.0:
                lg = lg / temperature
            u = np.unique(np.asarray(sampled))
            s = lg[u]
            lg[u] = np.where(s < 0, s * rep_pen, s / rep_pen)
            p = np.exp(lg - lg.max())
            p /= p.sum()
            if min_p > 0:
                lg = np.where(p < min_p * p.max(), -np.inf, lg)
            if top_p < 1.0:
                order = np.argsort(lg)
                pp = np.exp(lg[order] - lg.max())
                pp /= pp.sum()
                remove = np.cumsum(pp) <= (1 - top_p)
                remove[-1] = False
                lg[order[remove]] = -np.inf
            p = np.exp(lg - lg.max())
            p /= p.sum()
            tok = int(rng.choice(len(p), p=p))
            generated.append(tok)
            sampled.append(tok)
            if tok == STOP_SPEECH:
                out = "eos"
                break
            e = (self.speech_emb[tok] + self.speech_pos[i + 1]).astype(np.float32)
            x = np.repeat(e[None, None, :], b, axis=0)
            total += 1
        speech = [t for t in generated[1 + vorlauf:] if t < START_SPEECH]
        return speech, out or "max_tokens"

    def s3gen(self, speech):
        np = self.np
        toks = np.concatenate([self.voice["prompt_tokens"], np.asarray([speech], np.int64)], axis=1)
        wav = self.dec.run(None, {"speech_tokens": toks, "speaker_embeddings": self.voice["spk"],
                                  "speaker_features": self.voice["feat"]})[0][0]
        n = SR // 50  # 40-ms-Blende wie S3Gen (Rest der Referenz-Stimme)
        fade = np.zeros(2 * n, np.float32)
        fade[n:] = (np.cos(np.linspace(np.pi, 0, n)) + 1) / 2
        wav = wav.astype(np.float32).copy()
        wav[:2 * n] *= fade[:len(wav[:2 * n])]
        return wav

    def s3gen_saetze(self, token_listen):
        """Mehrere Sätze mit wenigen Decoder-Aufrufen (je ≤ DEC_MAX Tokens, PAD Stille-Tokens um jeden Satz)."""
        gruppen, cur, size = [], [], 0
        for k, sp in enumerate(token_listen):
            if cur and size + len(sp) + 2 * PAD > DEC_MAX:
                gruppen.append(cur)
                cur, size = [], 0
            cur.append(k)
            size += len(sp) + 2 * PAD
        if cur:
            gruppen.append(cur)
        wavs = [None] * len(token_listen)
        for g in gruppen:
            seq, spans = [], []
            for k in g:
                seq += [SILENCE] * PAD
                spans.append((len(seq) - PAD, len(seq) + len(token_listen[k]) + PAD))
                seq += token_listen[k] + [SILENCE] * PAD
            wav = self.s3gen(seq)
            for k, (a, b) in zip(g, spans):
                wavs[k] = wav[a * SAMPLES_PER_TOKEN:b * SAMPLES_PER_TOKEN]
        return wavs, len(gruppen)


class Ohr:
    """Spracherkennung faster-whisper small.en (int8, CPU) – wie im Stimmen-Vergleich."""

    def __init__(self, modell, threads=4):
        import numpy as np
        from faster_whisper import WhisperModel
        self.np = np
        self.model = WhisperModel(modell, device="cpu", compute_type="int8", cpu_threads=threads)

    def hoeren(self, wav_path) -> str:
        # 16 kHz mit ffmpeg wie im Stimmen-Vergleich (faster_whisper.decode_audio passt nicht zu PyAV 19)
        import subprocess
        pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", wav_path, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                             stdin=subprocess.DEVNULL, capture_output=True, check=True).stdout
        audio = self.np.frombuffer(pcm, dtype="<f4").copy()
        segs, _ = self.model.transcribe(audio, language="en", beam_size=5, condition_on_previous_text=False,
                                        vad_filter=False, temperature=0.0)
        return " ".join(s.text.strip() for s in segs).strip()


def quantisieren(modelle) -> dict:
    """language_model.onnx (fp32, 2 GB) → language_model_q8.onnx: 8 Bit, Block 32, symmetrisch, accuracy_level 4.
    q4 (fertig im Export) verschluckt öfter Satzanfänge, fp32 ist auf der CPU langsam; q8 klingt wie fp32."""
    import onnx
    from onnxruntime.quantization.matmul_nbits_quantizer import MatMulNBitsQuantizer
    d = os.path.join(modelle, "onnx")
    src = os.path.join(d, "language_model.onnx")
    teil = os.path.join(d, "q8-teil")
    os.makedirs(teil, exist_ok=True)
    for name in os.listdir(teil):
        os.remove(os.path.join(teil, name))
    t = time.time()
    model = onnx.load(src)  # lädt auch language_model.onnx_data
    q = MatMulNBitsQuantizer(model, bits=8, block_size=32, is_symmetric=True, accuracy_level=4)
    q.process()
    onnx.save_model(q.model.model, os.path.join(teil, "language_model_q8.onnx"), save_as_external_data=True,
                    all_tensors_to_one_file=True, location="language_model_q8.onnx_data", size_threshold=1024)
    # erst die Gewichte, dann das Modell an seinen Platz – ein halber Stand wird nie als fertig erkannt
    os.replace(os.path.join(teil, "language_model_q8.onnx_data"), os.path.join(d, "language_model_q8.onnx_data"))
    os.replace(os.path.join(teil, "language_model_q8.onnx"), os.path.join(d, "language_model_q8.onnx"))
    os.rmdir(teil)
    return {"sekunden": round(time.time() - t, 1)}


# ---------------------------------------------------------------- Sätze sprechen
def log(text: str) -> None:
    print(text, file=sys.stderr, flush=True)


def lies_auftrag(raw: bytes) -> tuple[list, list]:
    data = json.loads(raw.decode("utf-8"))
    if isinstance(data, dict):
        saetze, namen = data.get("saetze"), data.get("namen") or []
    else:
        saetze, namen = data, []
    if not isinstance(saetze, list) or not saetze or not all(isinstance(t, str) and t.strip() for t in saetze):
        raise ValueError("„saetze“ muss eine nicht leere Liste von Texten sein.")
    if not isinstance(namen, list) or not all(isinstance(n, str) for n in namen):
        raise ValueError("„namen“ muss eine Liste von Texten sein.")
    return saetze, namen


def sprechen(a, saetze, namen) -> dict:
    t_start, c_start = time.time(), time.process_time()
    cb = Chatterbox(a.modelle, a.decoder, threads=a.threads)
    cb.set_voice(os.path.join(a.modelle, "default_voice.wav"))
    ohr = Ohr(a.asr, threads=a.threads) if a.asr and a.pruefen >= 0 else None
    log(f"Chatterbox geladen in {time.time() - t_start:.1f} s" + (" (mit Prüfung)" if ohr else ""))
    texte = [punc_norm(s) for s in saetze]
    n = len(texte)
    beste = [None] * n
    proben = os.path.join(a.ordner, "versuche")
    os.makedirs(proben, exist_ok=True)
    decoder_aufrufe = 0
    runden = (a.pruefen + 1) if ohr else 1
    for runde in range(runden):
        todo = list(range(n)) if runde == 0 else [k for k in range(n) if not ist_gut(beste[k])]
        if not todo:
            break
        if runde:
            log(f"Runde {runde + 1}: {len(todo)} Satz/Sätze neu ({', '.join(str(k + 1) for k in todo)})")
        tokens, infos = [], []
        for k in todo:
            seed, temp, modus = runde_einstellung(runde, k + 1, a.temperature)
            vl = vorlauf_fuer(texte[k], VORLAUF, modus)
            t0 = time.time()
            sp, ende = cb.t3(texte[k], a.exaggeration, a.cfg, temp, seed=seed, vorlauf=vl)
            tokens.append(sp)
            infos.append({"seed": seed, "temperatur": temp, "vorlauf": vl, "tokens": len(sp), "ende": ende})
            if runde == 0:
                log(f"[{k + 1}/{n}] {len(sp) / 25:.1f} s Sprache in {time.time() - t0:.1f} s: {texte[k]}")
        wavs, aufrufe = cb.s3gen_saetze(tokens)
        decoder_aufrufe += aufrufe
        for k, wav, info in zip(todo, wavs, infos):
            pfad = os.path.join(proben, f"r{runde}-satz-{k + 1:03d}.wav")
            samples, spitze = write_pcm16(pfad, wav)
            info.update({"pfad": pfad, "samples": samples, "spitze": round(spitze, 3), "versuche": runde + 1})
            if ohr:
                gehoert = ohr.hoeren(pfad)
                info["gehoert"] = gehoert
                info.update(vergleich(saetze[k], gehoert, namen))
                if info["ende"] != "eos":
                    info["fehler"] += 1  # ohne Satzende abgebrochen: fast immer Gebrabbel am Schluss
            old = beste[k]
            if old is None or bewertung(info) < bewertung(old):
                beste[k] = info
            else:
                old["versuche"] = runde + 1
            if ohr and (runde or not ist_gut(info)):
                urteil = "gut" if ist_gut(info) else "noch nicht" if runde else "wird neu gesprochen"
                log(f"  Satz {k + 1}: {urteil} – gehört: {info.get('gehoert', '')}")
    fertig = []
    for k, info in enumerate(beste):
        name = f"satz-{k + 1:03d}.wav"
        os.replace(info.pop("pfad"), os.path.join(a.ordner, name))
        fertig.append({"datei": name, **info})
    for rest in os.listdir(proben):
        os.remove(os.path.join(proben, rest))
    os.rmdir(proben)
    sprache = sum(x["tokens"] for x in fertig) / 25
    dauer = time.time() - t_start
    return {"saetze": fertig, "abtastrate": SR,
            "zeit": {"gesamt_s": round(dauer, 1), "cpu_s": round(time.process_time() - c_start, 1),
                     "sprache_s": round(sprache, 2), "faktor": round(dauer / sprache, 2) if sprache else None,
                     "decoder_aufrufe": decoder_aufrufe},
            "einstellung": {"exaggeration": a.exaggeration, "cfg": a.cfg, "temperature": a.temperature,
                            "threads": a.threads, "pruefen": a.pruefen if ohr else None, "lm": "q8",
                            "decoder": os.path.basename(os.path.dirname(os.path.dirname(a.decoder)))}}


def main() -> int:
    ap = argparse.ArgumentParser(description="Hilfsskript für tts.py (Chatterbox, englisch).")
    ap.add_argument("--check", action="store_true", help="nur prüfen, ob alles lädt (Versionen als JSON)")
    ap.add_argument("--quantisieren", action="store_true", help="8-Bit-Sprachmodell aus language_model.onnx bauen")
    ap.add_argument("--saetze", action="store_true", help="Sätze über stdin, je Satz eine WAV in --ordner")
    ap.add_argument("--modelle", help="Ordner des ONNX-Exports (tokenizer.json, default_voice.wav, onnx/)")
    ap.add_argument("--decoder", help="conditional_decoder.onnx (Turbo-Decoder)")
    ap.add_argument("--ordner", help="Ziel-Ordner für --saetze")
    ap.add_argument("--exaggeration", type=float, default=0.6)
    ap.add_argument("--cfg", type=float, default=0.4)
    ap.add_argument("--temperature", type=float, default=0.8)
    ap.add_argument("--threads", type=int, default=4)
    ap.add_argument("--asr", help="Ordner des faster-whisper-Modells (small.en) – Prüfung jedes Satzes")
    ap.add_argument("--pruefen", type=int, default=6, help="höchstens so viele Runden mit neuen Versuchen")
    a = ap.parse_args()
    if a.check:
        try:
            from importlib import metadata
            import ctranslate2  # noqa: F401
            import faster_whisper  # noqa: F401
            import numpy  # noqa: F401
            import onnx  # noqa: F401
            import onnxruntime  # noqa: F401
            import tokenizers  # noqa: F401
        except Exception as e:  # noqa: BLE001 – jede Ursache melden
            print(f"Chatterbox-Umgebung lässt sich nicht laden: {type(e).__name__}: {e}", file=sys.stderr)
            return 1
        names = ("numpy", "onnxruntime", "onnx", "tokenizers", "faster-whisper", "ctranslate2", "av")
        found = {}
        for dist in names:
            try:
                found[dist] = metadata.version(dist)
            except metadata.PackageNotFoundError:
                found[dist] = None
        print(json.dumps(found))
        return 0
    if a.quantisieren:
        if not a.modelle:
            print("--modelle ist für --quantisieren nötig.", file=sys.stderr)
            return 1
        try:
            print(json.dumps(quantisieren(a.modelle)))
        except Exception as e:  # noqa: BLE001
            print(f"Quantisieren fehlgeschlagen: {type(e).__name__}: {e}", file=sys.stderr)
            return 1
        return 0
    if not (a.saetze and a.modelle and a.decoder and a.ordner):
        print("--saetze braucht --modelle, --decoder und --ordner.", file=sys.stderr)
        return 1
    try:
        saetze, namen = lies_auftrag(sys.stdin.buffer.read())
    except ValueError as e:
        print(f"Die Sätze (stdin) sind ungültig: {e}", file=sys.stderr)
        return 1
    try:
        bericht = sprechen(a, saetze, namen)
    except Exception as e:  # noqa: BLE001
        print(f"Chatterbox-Fehler: {type(e).__name__}: {e}", file=sys.stderr)
        return 1
    print(json.dumps(bericht, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
