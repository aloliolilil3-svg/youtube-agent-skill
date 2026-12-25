# macht mit einer freien Kokoro-Stimme (Computer-Stimme, Apache-2.0) eine kurze Vorlage in der Landessprache
import sys, wave, numpy as np, onnxruntime as rt
from kokoro_onnx import Kokoro
modell, stimmen, stimme, lang, text, out = sys.argv[1:7]
so = rt.SessionOptions(); so.intra_op_num_threads = 2
k = Kokoro.from_session(rt.InferenceSession(modell, so, providers=['CPUExecutionProvider']), stimmen)
a, sr = k.create(text, k.voices[stimme], 0.95, lang)
p = (np.clip(a / (np.abs(a).max() + 1e-9) * 0.8, -1, 1) * 32767).round().astype('<i2')
with wave.open(out, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(p.tobytes())
print(out, round(len(p) / sr, 1), 's')
