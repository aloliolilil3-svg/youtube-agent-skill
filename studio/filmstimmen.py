#!/usr/bin/env python3
"""Filmstimmen: jede Figur spricht selbst, mit eigener Stimme (kein Erzähler).
  ~/.cache/rryum/chatterbox-venv/bin/python -I studio/filmstimmen.py DREHBUCH.json ZIELORDNER [sprechen] [mischen] [--nur 3,7]
DREHBUCH: {"figuren": "figuren.json" oder {NAME: {...}}, "zeilen": [[WER, "TEXT", PAUSE_DAVOR, {"ex": .8, "tempo": 1.0, "seed": 2}], …]}
FIGUR: kokoro (Grundstimme, Apache-2.0), probe (Satz, mit dem die Grundstimme eingespielt wird), ex/cfg/temp (Gefühl, Chatterbox, MIT), tempo, fx (ffmpeg-Kette, {p} = Tonhöhe).
Schreibt ZIEL/zeilen/NNN.wav (roh), stimme.mp3 (mit Effekten), klar.mp3 (ohne Effekte, nur fürs Messen der Wörter), zeiten.json (mit "wer"), mund.json (Lautstärke je Bild und Figur: Mundbewegung)."""
import sys, os, json, subprocess, re, importlib.util
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); C = os.path.expanduser('~/.cache/rryum'); R = 48000
sp = importlib.util.spec_from_file_location('cs', H + '/chatterbox_sprechen.py'); cs = importlib.util.module_from_spec(sp); sp.loader.exec_module(cs)
def lies(p, rate=R): return np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(rate), '-f', 'f32le', '-'], stdout=subprocess.PIPE, check=True).stdout, dtype='<f4').copy()
def ff(x, fx):
    if not fx: return x
    a = ['-filter_complex', '[0:a]' + fx + '[z]', '-map', '[z]'] if ';' in fx else ['-af', fx]; y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', *a, '-ac', '1', '-ar', str(R), '-f', 'f32le', '-'], input=np.concatenate([x, np.zeros(R // 2, 'f4')]).astype('<f4').tobytes(), stdout=subprocess.PIPE, check=True).stdout, dtype='<f4').copy(); return y
def schneide(x, schwelle=.012):
    h = R // 100; e = np.array([np.abs(x[i:i + h]).max() for i in range(0, len(x) - h, h)]); L = np.where(e > schwelle * max(1e-6, e.max()) * 2)[0]; return x if not len(L) else x[max(0, L[0] * h - h * 3):min(len(x), (L[-1] + 6) * h)]
def laut(x, ziel=.215):
    e = x[np.abs(x) > .02 * np.abs(x).max()]; r = float(np.sqrt((e ** 2).mean())) + 1e-9; y = x * ziel / r; m = np.abs(y).max(); return np.tanh(y / .95) * .95 if m > .95 else y
def figuren(D, basis):
    f = D['figuren']; return json.load(open(os.path.join(basis, f))) if isinstance(f, str) else f
def grundstimme(name, F, ordner):
    p = f"{ordner}/{F.get('ref', name)}.wav"
    if os.path.exists(p): return p
    t = f'{ordner}/_{name}'; os.makedirs(t, exist_ok=True); r = subprocess.run([C + '/kokoro-venv/bin/python', '-I', H + '/kokoro_sprechen.py', '--saetze', '--modell', C + '/kokoro/kokoro-v1.0.onnx', '--stimmen', C + '/kokoro/voices-v1.0.bin', '--stimme', F['kokoro'], '--tempo', str(F.get('ref_tempo', 1.0)), '--ordner', t], input=json.dumps(F['probe']).encode(), stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    if r.returncode: raise SystemExit(r.stderr.decode()[-600:])
    x = np.concatenate([np.concatenate([schneide(lies(f'{t}/{q}')), np.zeros(int(.18 * R), 'f4')]) for q in sorted(os.listdir(t)) if q.endswith('.wav')]); x = ff(x, F.get('ref_fx', '')); x = x / np.abs(x).max() * .8; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-ar', '24000', '-c:a', 'pcm_s16le', p], input=x.astype('<f4').tobytes(), check=True); return p
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
def sprechen(D, F, Z, nur):
    import difflib; from faster_whisper import WhisperModel; import glob
    ref = os.path.expanduser('~/.cache/rryum/filmstimmen'); os.makedirs(ref, exist_ok=True); os.makedirs(Z + '/zeilen', exist_ok=True); V = {n: grundstimme(n, F[n], ref) for n in dict.fromkeys(z[0] for z in D['zeilen'])}; print('Grundstimmen:', ', '.join(V), flush=True)
    cb = cs.Chatterbox(os.path.dirname(os.path.dirname(glob.glob(C + '/chatterbox-onnx/**/speech_encoder.onnx', recursive=True)[0])), DEC, threads=int(os.environ.get('FADEN', 2))); ohr = WhisperModel(glob.glob(C + '/whisper-small.en/*')[0], device='cpu', compute_type='int8', cpu_threads=2, local_files_only=True); p_ = Z + '/zeilen/gehoert.json'; G = json.load(open(p_)) if os.path.exists(p_) else {}
    for n in V:
        L = [(k, z) for k, z in enumerate(D['zeilen'], 1) if z[0] == n and (not nur or k in nur) and (nur or not os.path.exists(f'{Z}/zeilen/{k:03d}.wav'))]
        if not L: continue
        cb.set_voice(V[n]); f = F[n]
        for k, z in L:
            o = z[3] if len(z) > 3 else {}; best = None; t = o.get('sprich', z[1])
            for r in range(5):
                q, ende = cb.t3(cs.punc_norm(t), o.get('ex', f.get('ex', .7)), o.get('cfg', f.get('cfg', .4)), o.get('temp', f.get('temp', .8)) if r < 3 else .6, seed=o.get('seed', 1) * 1000 + 100 * r + k, vorlauf=3 if r % 2 == 0 else 0); w = f'{Z}/zeilen/_{r}.wav'; cs.write_pcm16(w, cb.s3gen(q)); g = ' '.join(s.text for s in ohr.transcribe(lies(w, 16000), language='en')[0]).strip(); e = 1 - difflib.SequenceMatcher(None, norm(t), norm(g)).ratio() + (0 if ende == 'eos' else .5) + max(0, len(q) / 25 / max(.6, .34 * len(t.split()) + .5) - 1.8) * .5
                if best is None or e < best[0]: best = (e, g, r); os.replace(w, f'{Z}/zeilen/{k:03d}.wav')
                else: os.remove(w)
                if best[0] < .06: break
            G[str(k)] = [z[0], z[1], best[1], round(best[0], 3)]; print(k, n, round(best[0], 2), '|', z[1], '|', best[1], flush=True); json.dump(G, open(p_, 'w'), ensure_ascii=False, indent=1)
def mischen(D, F, Z):
    A, B, S, M, t = [], [], [], {}, 0.0
    for k, z in enumerate(D['zeilen'], 1):
        f = F[z[0]]; o = z[3] if len(z) > 3 else {}; x = schneide(lies(f'{Z}/zeilen/{k:03d}.wav')); te = o.get('tempo', f.get('tempo', 1.0)); x = laut(x); x = schneide(ff(x, f'rubberband=tempo={te}')) if te != 1 else x; x = x[:len(x) - int(o['schnitt'] * R)] if o.get('schnitt') else x; y = ff(x, o.get('fx', f.get('fx', ''))); v = o.get('laut', f.get('laut', 1.0)); z = [z[0], z[1], max(.02, o['bei'] - t) if 'bei' in o else z[2]] + list(z[3:]); n = int(z[2] * R); m = max(len(x), min(len(y), len(x) + int(.35 * R))); m = min(m, len(x) + int(.18 * R)); y = np.pad(y, (0, max(0, m - len(y))))[:m]; y[-int(.04 * R):] *= np.linspace(1, 0, int(.04 * R)); y = laut(y) * v; x = np.pad(x, (0, m - len(x)))
        A += [np.zeros(n, 'f4'), y]; B += [np.zeros(n, 'f4'), x]; t += z[2]; S.append(dict(nr=k, text=o.get('zeig', z[1]), start=round(t, 3), ende=round(t + (m - .10 * R) / R, 3), wer=z[0])); t += m / R
    y, x = np.concatenate(A), np.concatenate(B); schreib = lambda q, p: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '192k', p], input=q.astype('<f4').tobytes(), check=True); schreib(y, Z + '/stimme.mp3'); schreib(x, Z + '/klar.mp3'); json.dump(dict(saetze=S, dauer=round(t, 3)), open(Z + '/zeiten.json', 'w'), ensure_ascii=False, indent=1)
    h = R // 30; e = np.array([np.sqrt((x[i:i + h] ** 2).mean()) for i in range(0, len(x), h)]); mx = np.percentile(e[e > .01], 92) if (e > .01).any() else 1; e = np.clip(e / mx, 0, 1); json.dump(dict(fps=30, laut=[round(float(q), 2) for q in e], wer=[next((s['wer'] for s in S if s['start'] - .05 <= i / 30 <= s['ende'] + .12), '') for i in range(len(e))]), open(Z + '/mund.json', 'w')); print(f'{t:.2f} s', len(S), 'Zeilen')
if __name__ == '__main__':
    a = sys.argv[1:]; nur = set(map(int, a[a.index('--nur') + 1].split(','))) if '--nur' in a else set(); D = json.load(open(a[0])); F = figuren(D, os.path.dirname(os.path.abspath(a[0]))); DEC = os.environ.get('RRYUM_DEC') or __import__('glob').glob(C + '/chatterbox-turbo-onnx/**/conditional_decoder*.onnx', recursive=True)[0]
    if 'sprechen' in a: sprechen(D, F, a[1], nur)
    if 'mischen' in a: mischen(D, F, a[1])
