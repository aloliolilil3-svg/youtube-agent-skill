"""Beispielvideo genau vermessen: python3 -I beispiel.py VIDEO ZIELORDNER [SPALTEN]
Schreibt bogen1.jpg (die ersten 6 s, 10 Bilder/s), bogen2.jpg (ganzer Film), ton.jpg (Klangbild) und
druckt: Größe, Dauer, Schnitte, Helligkeitsschläge, Bewegung je halbe Sekunde, jeden Ton-Einsatz (Zeit, Lautstärke, Tonhöhen) und den Takt.
Das Video bleibt außerhalb des Repos; es dient nur zum Messen."""
import subprocess, sys, os, numpy as np
V, Z = sys.argv[1], sys.argv[2]; os.makedirs(Z, exist_ok=True)
lauf = lambda *a: subprocess.run(a, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
info = lauf("ffprobe", "-v", "error", "-show_entries", "stream=codec_type,width,height,r_frame_rate,nb_frames:format=duration", "-of", "csv=p=0", V).stdout.decode(); print("Datei:", info.split())
D = float(info.split()[-1]); n = 78; fps2 = min(6, n / D)
ps = [subprocess.Popen(["ffmpeg", "-v", "error", "-y", *vor, "-i", V, "-vf", f, "-frames:v", "1", f"{Z}/{o}"], stdin=subprocess.DEVNULL) for vor, f, o in (
    (["-t", "6"], "fps=10,scale=150:-2,tile=12x5", "bogen1.jpg"), ([], f"fps={fps2:.4f},scale=130:-2,tile=13x6", "bogen2.jpg"))]
ps.append(subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-i", V, "-filter_complex", "showspectrumpic=s=1700x420:scale=log:fscale=log:legend=1:start=40:stop=16000", f"{Z}/ton.jpg"], stdin=subprocess.DEVNULL))
r = lauf("ffmpeg", "-v", "error", "-i", V, "-vf", "scale=90:160", "-r", "30", "-f", "rawvideo", "-pix_fmt", "gray", "-").stdout
X = np.frombuffer(r, np.uint8).reshape(-1, 160, 90).astype(np.float32); d = np.abs(np.diff(X, axis=0)).mean((1, 2)); hell = np.diff(X.mean((1, 2)))
def spitzen(y, grenze, ab): return [i for i in range(len(y)) if y[i] > grenze and y[i] == y[max(0, i - ab):i + ab + 1].max()]
def takt(z, was):
    if len(z) > 3: a = np.diff(z); m = np.median(a); print(f"  Takt {was}: Mitte {m:.2f} s, Abstände {[round(float(x), 2) for x in a]}", "→ gleichmäßig" if np.mean(np.abs(a - m) < 0.07) > 0.7 else "→ ungleichmäßig")
s = [round((i + 1) / 30, 2) for i in spitzen(d, max(18, d.mean() * 6), 8)]; print("Harte Schnitte s:", s)
h = [round((i + 1) / 30, 2) for i in spitzen(hell, max(0.8, hell.std() * 2.5), 9)]; print("Helligkeitsschläge s:", h); takt(h, "Bild")
print("Bewegung je halbe Sekunde:", [round(float(d[i:i + 15].mean()), 1) for i in range(0, len(d) - 14, 15)])
SR = 22050; a = np.frombuffer(lauf("ffmpeg", "-v", "error", "-i", V, "-ac", "1", "-ar", str(SR), "-f", "s16le", "-").stdout, "<i2") / 32768
if len(a) > SR:
    H = 256; F = np.array([np.abs(np.fft.rfft(a[i:i + 1024] * np.hanning(1024))) for i in range(0, len(a) - 1024, H)]); L = 20 * np.log10(np.sqrt([(a[i:i + 1024] ** 2).mean() for i in range(0, len(a) - 1024, H)]) + 1e-6)
    fl = np.maximum(np.diff(np.log1p(20 * F), axis=0), 0).sum(1); on = [i for i in spitzen(fl, np.median(fl) * 2.4, 6)]; print("Leiser Grund (dB):", np.percentile(L, [5, 25, 50, 95]).round(0)); laut = []
    for i in on:
        t = (i + 1) * H / SR; q = a[int(t * SR):int(t * SR) + 8192]
        if len(q) < 8192: break
        A = np.abs(np.fft.rfft(q * np.hanning(8192))); p = []; M = A.max() + 1e-9
        for _ in range(4): j = A.argmax(); p.append(f"{j * SR / 8192:.0f}Hz({20 * np.log10(A[j] / M + 1e-9):.0f})"); A[max(0, j - 8):j + 9] = 0
        pg = L[i:i + 8].max(); laut.append((t, pg)); print(f"  Ton {t:6.2f} s {pg:4.0f} dB", *p)
    g = max(x[1] for x in laut) - 7 if laut else 0; k = []; [k.append(t) for t, p in laut if p > g and (not k or t - k[-1] > 0.35)]; takt(k, "laute Töne")
[p.wait() for p in ps]; print("Bilder:", Z)
