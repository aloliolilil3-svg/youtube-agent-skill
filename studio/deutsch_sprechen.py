#!/usr/bin/env python3
"""Deutsche Erzählstimme („Kiez“) mit Chatterbox Multilingual (MIT-Lizenz, kostenlos, eigener Rechner).
  VENV/bin/python -I studio/deutsch_sprechen.py AUFTRAG.json
AUFTRAG: {"saetze": ["…"], "ordner": "…", "stimme": "vorlage.wav" (24 kHz), "ex": 0.6, "cfg": 0.4, "temp": 0.8, "seed": 1, "sprache": "de", "namen": ["…"], "asr": "whisper-ordner" (optional), "runden": 4}
Schreibt ORDNER/satz-001.wav … und ORDNER/saetze.json (gehört, Fehler, Dauer). Sprachkennung [de] vor dem Text, sonst wie chatterbox_sprechen.py."""
import json, os, sys, re, unicodedata, importlib.util
H = os.path.dirname(os.path.abspath(__file__)); sp = importlib.util.spec_from_file_location("cs", os.path.join(H, "chatterbox_sprechen.py")); cs = importlib.util.module_from_spec(sp); sp.loader.exec_module(cs)
M = os.path.expanduser("~/.cache/rryum/chatterbox-multi")
class Viel(cs.Chatterbox):
    def __init__(self, threads=3):
        import numpy as np, onnx, onnxruntime as ort; from onnx import numpy_helper; from tokenizers import Tokenizer
        self.np = np; d = os.path.join(M, "onnx"); so = ort.SessionOptions(); so.intra_op_num_threads = threads; so.inter_op_num_threads = 1; so.add_session_config_entry("session.intra_op.allow_spinning", "0"); p = ["CPUExecutionProvider"]
        self.enc = ort.InferenceSession(d + "/speech_encoder.onnx", so, providers=p); self.dec = ort.InferenceSession(d + "/conditional_decoder.onnx", so, providers=p); self.lm = ort.InferenceSession(d + "/language_model_q4.onnx", so, providers=p); self.lm_out = [o.name for o in self.lm.get_outputs()]
        m = onnx.load(d + "/embed_tokens.onnx"); w = {i.name: numpy_helper.to_array(i, d) if False else numpy_helper.to_array(i) for i in m.graph.initializer}
        emo = next((n.input[1] for n in m.graph.node if "emotion_adv" in n.name and n.op_type == "MatMul"), None)
        self.namen = {k: v.shape for k, v in w.items()}
        f = lambda t: next(v for k, v in w.items() if t in k)
        self.text_emb = f("text_emb.weight"); self.text_pos = f("text_pos_emb"); self.speech_emb = f("speech_emb.weight"); self.speech_pos = f("speech_pos_emb"); self.emo_w = (w[emo] if emo else f("emotion_adv")).reshape(-1)
        self.tok = Tokenizer.from_file(M + "/tokenizer.json"); self.voice = None
def hoere(p):  # Ton selbst einlesen (16 kHz), unabhängig von der Version des Pakets „av“
    import subprocess, numpy as np; r = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], stdout=subprocess.PIPE, stdin=subprocess.DEVNULL, check=True); return np.frombuffer(r.stdout, np.float32).copy()
def sauber(t, sprache):  # wie im Original: klein, NFKD, Leerzeichen als [SPACE], Sprachkennung vorne
    t = cs.punc_norm(t).lower(); t = unicodedata.normalize("NFKD", t); return f"[{sprache}]" + t.replace(" ", "[SPACE]")
norm = lambda s: [w for w in re.sub(r"[^a-z0-9äöüß ]", " ", s.lower().replace("’", "").replace("'", "")).split()]
def fehler(soll, ist, namen):
    import difflib; a = " ".join(norm(soll)); b = " ".join(norm(ist))
    for n in namen: a = a.replace(n.lower(), ""); b = b.replace(n.lower(), "")
    return round(1 - difflib.SequenceMatcher(None, a.replace(" ", ""), b.replace(" ", "")).ratio(), 3)
def main():
    a = json.load(open(sys.argv[1])); o = a["ordner"]; os.makedirs(o, exist_ok=True); cb = Viel(a.get("threads", 3)); cb.set_voice(a["stimme"]); S = a["saetze"]; spr = a.get("sprache", "de"); ohr = None
    if a.get("asr"): from faster_whisper import WhisperModel; ohr = WhisperModel(a["asr"], device="cpu", compute_type="int8", cpu_threads=2, local_files_only=True)
    nur = set(a.get("nur") or range(1, len(S) + 1)); L = [None] * len(S); alt = os.path.join(o, "saetze.json")
    if a.get("nur") and os.path.exists(alt): L = json.load(open(alt))
    for k, s in enumerate(S, 1):
        if k not in nur: continue
        best = None
        for r in range(a.get("runden", 4) if ohr else 1):
            vl = 3 if r % 2 == 0 else 0; q, ende = cb.t3(sauber(s, spr), a.get("ex", 0.6), a.get("cfg", 0.4), a.get("temp", 0.8) if r < 3 else 0.6, seed=a.get("seed", 1) * 1000 + 100 * r + k, vorlauf=vl)
            pf = os.path.join(o, f"v{r}-{k:03d}.wav"); cs.write_pcm16(pf, cb.s3gen(q)); g = ""; e = 0.0
            if ohr: g = " ".join(t.text for t in ohr.transcribe(hoere(pf), language=spr)[0]).strip(); e = fehler(s, g, a.get("namen", []))
            e += 0 if ende == "eos" else 0.5
            if best is None or e < best["fehler"]:
                if best: os.remove(best["pf"])
                best = {"satz": s, "gehoert": g, "fehler": e, "dauer": len(q) / 25, "runde": r, "pf": pf}
            else: os.remove(pf)
            if best["fehler"] < 0.09: break
        os.replace(best.pop("pf"), os.path.join(o, f"satz-{k:03d}.wav")); L[k - 1] = best; print(k, best["fehler"], f"{best['dauer']:.2f}s", "|", s, "|", best["gehoert"], flush=True); json.dump(L, open(alt, "w"), ensure_ascii=False, indent=1)
if __name__ == "__main__": main()
