"""30 → 60 Bilder/s: rechnet zwischen je zwei Bildern ein echtes Zwischenbild (RIFE 4.9, MIT-Lizenz, als ONNX). An Schnitten nie mischen: dort wird das Bild verdoppelt.
python -I sechzig.py EIN(Ordner mit %05d.jpg oder film.mp4) AUS.mp4 SCHNITTE.json MODELL.onnx [VON BIS] – Schnitte = Liste der ersten Bildnummern jeder Einstellung (30er-Zählung)"""
import sys, json, subprocess, time, os
import numpy as np, onnxruntime as o
ein, aus, sch, modell = sys.argv[1:5]; von, bis = (int(x) for x in sys.argv[5:7]) if len(sys.argv) > 6 else (0, 10 ** 9); W, H = 1080, 1920
if os.path.exists(modell.replace('.onnx', 'h.onnx')): modell = modell.replace('.onnx', 'h.onnx')  # schnelle Fassung aus rife_halb.py
S = set(json.load(open(sch))); so = o.SessionOptions(); so.intra_op_num_threads = int(os.environ.get('FAEDEN', 4)); so.add_session_config_entry('session.intra_op.allow_spinning', '0'); s = o.InferenceSession(modell, so, providers=['CPUExecutionProvider']); n = [i.name for i in s.get_inputs()]; art = [i.type for i in s.get_inputs()]
q = ['-framerate', '30', '-start_number', str(von), '-i', ein + '/%05d.jpg'] if os.path.isdir(ein) else ['-ss', f'{von / 30:.4f}', '-i', ein]
r = subprocess.Popen(['ffmpeg', '-v', 'error', *q, '-vf', f'scale={W}:{H}:flags=lanczos', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
w = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '60', '-i', '-', '-c:v', 'libx264', '-preset', os.environ.get('STUFE', 'veryfast'), '-crf', '14', '-pix_fmt', 'yuv420p', aus], stdin=subprocess.PIPE)
def lies():
    b = r.stdout.read(W * H * 3); return np.frombuffer(b, np.uint8).reshape(H, W, 3) if len(b) == W * H * 3 else None
def netz(a): x = a.astype(np.float32).transpose(2, 0, 1)[None] / 255; return np.pad(x, ((0, 0), (0, 0), (0, -H % 128), (0, -W % 128)), 'edge')
a = lies(); A = netz(a); f = von; t0 = time.time(); z = 0; vor = 0.0
while a is not None:
    w.stdin.write(a.tobytes()); b = lies() if f + 1 < bis else None
    if b is None: w.stdin.write(a.tobytes()); break
    B = netz(b)
    d = float(np.abs(a[8::16, 8::16].astype(np.int16) - b[8::16, 8::16]).mean()); sprung = d > 30 and d > 2.5 * vor; vor = vor if sprung else d  # harter Wechsel mitten in einer Einstellung: auch nie mischen
    if sprung and f + 1 not in S: print('SPRUNG', f + 1, round(d, 1), flush=True)
    if f + 1 in S or sprung or np.array_equal(a, b): w.stdin.write(a.tobytes())
    else: m = s.run(None, {n[0]: A, n[1]: B, n[2]: np.array([.5], np.float32)})[0][0, :, :H, :W]; w.stdin.write((m.clip(0, 1) * 255 + .5).astype(np.uint8).transpose(1, 2, 0).tobytes()); z += 1
    a, A, f = b, B, f + 1
    if z % 60 == 1: print(f, f'{(time.time() - t0) / max(z, 1):.2f}s', flush=True)
w.stdin.close(); w.wait(); r.kill(); print('FERTIG', f + 1 - von, 'Bilder ->', 2 * (f + 1 - von), f'{time.time() - t0:.0f}s')
