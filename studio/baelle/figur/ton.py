"""Ton für „Figur im Kreis“: python3 ton.py FILM.json AUS.wav – alle Klänge selbst gerechnet, keine Musik."""
import json, sys
import numpy as np
SR = 48000
d = json.load(open(sys.argv[1])); N = int(d["dauer"] * SR)
trocken = np.zeros((N + 5 * SR, 2)); nass = np.zeros_like(trocken); rng = np.random.default_rng(5)
u = lambda s: np.arange(int(s * SR)) / SR
rausch = lambda s: rng.standard_normal(int(s * SR))
def lege(y, t, a=1.0, pan=0.0, hall=0.15):
    i = int(t * SR)
    if i < 0 or i >= N: return
    w = (pan * 0.7 + 1) * np.pi / 4; s = np.stack([y * np.cos(w), y * np.sin(w)], 1) * a
    trocken[i:i + len(s)] += s[:len(trocken) - i]; nass[i:i + len(s)] += hall * s[:len(trocken) - i]
def filt(x, von, bis):
    f = np.fft.rfft(x); q = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(f / (1 + (von / np.maximum(q, 1)) ** 4) / (1 + (q / bis) ** 4), len(x))
def glas(hz, s=0.5, h=1.0):
    t = u(s); return (np.sin(2 * np.pi * hz * t) * np.exp(-t * 9) + 0.45 * h * np.sin(2 * np.pi * hz * 2.76 * t) * np.exp(-t * 22) + 0.2 * h * np.sin(2 * np.pi * hz * 5.4 * t) * np.exp(-t * 45)) * np.clip(t / 0.002, 0, 1)
def gleit(a, b, s, form=1.0):
    t = u(s); hz = a * (b / a) ** ((t / s) ** form); return np.sin(2 * np.pi * np.cumsum(hz) / SR), t
def tief(a, b, s, k):
    y, t = gleit(a, b, s, 0.4); return y * np.exp(-t * k) * np.clip(t / 0.002, 0, 1)
LEITER = [0, 2, 4, 7, 9]
note = lambda i: 261.63 * 2 ** ((LEITER[i % 5] + 12 * (i // 5)) / 12)
def zunge(a, p, n): y, t = gleit(260, 1100, 0.13, 1.4); return [(y * np.sin(np.pi * t / 0.13) * 0.5 + filt(rausch(0.13), 1200, 6000) * np.sin(np.pi * t / 0.13) * 0.5, 0.55, 0.1)]
def knapp(a, p, n): t = u(0.25); return [(filt(rausch(0.25), 900, 5000) * np.sin(np.pi * t / 0.25) ** 2, 0.8, 0.2)]
def dumpf(a, p, n): return [(tief(260, 120, 0.2, 22), 0.5, 0.1)]
AKK = [(0, 4, 7), (-5, 2, 7), (-3, 0, 4), (-7, 0, 5), (0, 4, 7), (2, 5, 11), (4, 7, 12), (5, 9, 12), (7, 11, 14), (9, 12, 16), (12, 16, 19)]
def glocke(hz, s=1.5):
    t = u(s); return (np.sin(2 * np.pi * hz * t) * np.exp(-t * 3.2) + 0.5 * np.sin(2 * np.pi * hz * 2.0 * t) * np.exp(-t * 4.5) + 0.22 * np.sin(2 * np.pi * hz * 3.01 * t) * np.exp(-t * 9) + 0.12 * np.sin(2 * np.pi * hz * 5.1 * t) * np.exp(-t * 20)) * np.clip(t / 0.003, 0, 1)
def schlag():  # harter Zusammenprall: tiefer Wumms, Holz-Körper, kurzer heller Klick
    t = u(0.5); return tief(120, 58, 0.5, 9) * 1.0 + (0.4 * np.sin(2 * np.pi * 619 * t) + 0.35 * np.sin(2 * np.pi * 1184 * t) + 0.3 * np.sin(2 * np.pi * 1780 * t)) * np.exp(-t * 32) + filt(rausch(0.5), 1500, 9000) * np.exp(-t * 90) * 0.8
def biss(a, p, n): return [(schlag(), 0.95, 0.12)]
stufe = [0]
def teilen(a, p, n):
    s = stufe[0]; stufe[0] += 1; aus = [(schlag(), 0.95, 0.12)]
    for i, h in enumerate(AKK[min(s, 10)]): aus.append((np.concatenate([np.zeros(int(0.03 * i * SR)), glocke(261.63 * 2 ** (h / 12))]), 0.3, 0.45)); aus.append((np.concatenate([np.zeros(int((0.05 + 0.03 * i) * SR)), glocke(523.25 * 2 ** (h / 12), 1.0)]), 0.13, 0.5))
    for i in range(int(min(60, 3 * np.log2(max(2, n)) ** 1.25))): aus.append((np.concatenate([np.zeros(int((0.04 + 0.75 * rng.random() ** 1.4) * SR)), tief(rng.uniform(170, 420), 90, 0.05, 60) + 0.25 * filt(rausch(0.05), 2500, 9000) * np.exp(-u(0.05) * 160)]), 0.22, 0.1))
    return aus
def plopp(a, p, n): y, t = gleit(340, 900, 0.09, 0.6); return [(y * np.sin(np.pi * t / 0.09), 0.6, 0.25)]
def treffer(a, p, n):  # Treffer beim Gebiss: Zähne + Akkord; vier Akkorde im Kreis, jede Runde eine Umkehrung höher (für lange Videos)
    s = stufe[0]; ak = list([(-5, 0, 4), (-5, -1, 2), (-3, 0, 4), (-3, 0, 5)][s % 4])
    for _ in range(min(5, s // 4)): ak = sorted(ak[1:] + [ak[0] + 12])
    merk = AKK[min(s, 10)]; AKK[min(s, 10)] = tuple(ak); aus = teilen(a, p, n); AKK[min(s, 10)] = merk; return aus
def saite(a, p, k):
    aus = [(tief(140, 60, 0.4, 9), 0.35, 0.1)]
    for i, h in enumerate(AKK[min(k, 10)] + (AKK[min(k, 10)][0] + 12,)): hz = 130.81 * 2 ** (h / 12); t = u(1.8); y = sum(np.sin(2 * np.pi * hz * r * t) / r ** 1.2 * np.exp(-t * (1.6 + 0.8 * r)) for r in range(1, 9)) * np.clip(t / 0.002, 0, 1); aus.append((np.concatenate([np.zeros(int(0.035 * i * SR)), y]), 0.26, 0.4))
    return aus
def akkord(a, p, k):  # Ankunft: ein weicher Akkord aus einer Runde von vieren, beim Ziel alle Töne nach oben
    v = AKK[0 if k >= 100 else int(k) % 4]; aus = [(tief(120, 65, 0.4, 9), 0.3, 0.1)]
    for i, h in enumerate((v[0] - 12,) + v + (v[1] + 12, v[2] + 12) + ((v[0] + 24, v[1] + 24, v[2] + 24) if k >= 100 else ())): aus.append((np.concatenate([np.zeros(int(0.045 * i * SR)), glocke(261.63 * 2 ** (h / 12), 2.6)]), 0.3 if i < 4 else 0.13, 0.55))
    return aus
def harfe(a, p, n): return [(glocke(note(3 + n), 0.9), 0.17, 0.55)]
def taste(a, p, n):  # Klaviertaste: Dur-Tonleiter ab c' (n = 0 … 7, tiefer mit negativen Zahlen), weicher Hammer, klingt aus
    hz = 261.63 * 2 ** (([0, 2, 4, 5, 7, 9, 11][int(n) % 7] + 12 * (int(n) // 7)) / 12); t = u(1.7); y = sum(np.sin(2 * np.pi * hz * k * (1 + 0.0004 * k * k) * t) / k ** 1.5 * np.exp(-t * (2.2 + 1.1 * k)) for k in range(1, 8)) * np.clip(t / 0.003, 0, 1)
    return [(y, 0.42, 0.3), (filt(rausch(0.03), 500, 3500) * np.exp(-u(0.03) * 160), 0.12, 0.1)]
def marimba(a, p, n):  # Holzstab mit Glockenklang, n = MIDI-Ton (69 = a')
    hz = 440 * 2 ** ((n - 69) / 12); t = u(1.1); y = (np.sin(2 * np.pi * hz * t) * np.exp(-t * 5.5) + 0.55 * np.sin(2 * np.pi * hz * 2 * t) * np.exp(-t * 7) + 0.32 * np.sin(2 * np.pi * hz * 3.93 * t) * np.exp(-t * 16) + 0.14 * np.sin(2 * np.pi * hz * 9.2 * t) * np.exp(-t * 45)) * np.clip(t / 0.002, 0, 1)
    return [(y, 0.5, 0.35), (filt(rausch(0.02), 800, 5000) * np.exp(-u(0.02) * 220), 0.2, 0.1)]
def zupf(a, p, n):  # gezupfter Bass, n = MIDI-Ton
    hz = 440 * 2 ** ((n - 69) / 12); t = u(0.45); y = sum(np.sin(2 * np.pi * hz * k * t) / k ** 1.3 * np.exp(-t * (6 + 3 * k)) for k in range(1, 7)) * np.clip(t / 0.003, 0, 1); return [(y, 0.42, 0.2)]
def herz(a, p, n): return [(tief(110, 42, 0.45, 9), 1.5, 0.15), (filt(rausch(0.08), 100, 700) * np.exp(-u(0.08) * 50), 0.8, 0.1)]
def druck(a, p, n):
    s = n / 1000 if n else 2.55; t = u(s); k = t / s; hz = 55 * 2 ** (1.6 * k); ph = 2 * np.pi * np.cumsum(hz) / SR
    y = (np.sin(ph) + 0.5 * np.sin(2 * ph + 1) + 0.3 * np.sin(3 * ph)) * (0.3 + 0.7 * k) * (1 + 0.5 * np.sin(2 * np.pi * np.cumsum(5 + 14 * k) / SR)); y2 = np.sin(np.cumsum(2 * np.pi * (400 + 1500 * k ** 2)) / SR) * k ** 2 * 0.25
    return [((y * 0.4 + y2 + filt(rausch(s), 300, 3000) * 0.25 * k ** 2) * np.clip((s - t) / 0.03, 0, 1), 0.8, 0.15)]
def stille(a, p, n): return [(glas(1568, 1.2), 0.5, 0.8)]
def knall(a, p, n):
    t = u(2.2); aus = [(tief(150, 28, 2.0, 2.6), 1.5, 0.1), (filt(rausch(2.2), 60, 5000) * np.exp(-t * 5), 0.9, 0.35), (np.sign(rausch(0.02)) * 0.6, 1.0, 0.1)]
    for i in range(46): aus.append((np.concatenate([np.zeros(int((0.03 + 1.1 * rng.random() ** 1.5) * SR)), glas(note(rng.integers(5, 17)), 0.4)]), 0.11, 0.6))
    return aus
def feder(a, p, n):
    aus = []
    for i in range(12): aus.append((np.concatenate([np.zeros(int(i * 0.18 * SR)), glas(note(14 - i), 0.6, 0.4)]), 0.17, 0.7))
    return aus
def nase(a, p, n): y, t = gleit(500, 760, 0.16); return [(y * np.exp(-t * 14), 0.7, 0.25), (glas(note(8), 0.7), 0.4, 0.5)]
def happs(a, p, n): y, t = gleit(520, 150, 0.14); return [(y * np.sin(np.pi * t / 0.14), 0.9, 0.1), (tief(180, 80, 0.22, 16), 0.7, 0.05)]
def spuck(a, p, n): y, t = gleit(160, 980, 0.12, 0.7); return [(y * np.sin(np.pi * t / 0.12), 0.9, 0.15), (filt(rausch(0.12), 700, 5000) * np.exp(-t * 30), 0.5, 0.2)]
def ring(a, p, n): t = u(0.9); return [(sum(np.sin(2 * np.pi * note(i) * t) * np.clip(t / 0.5, 0, 1) for i in (5, 7, 8)) * np.exp(-np.clip(t - 0.5, 0, 9) * 9) * 0.3, 0.5, 0.5)]
def schwert(a, p, n): t = u(0.22); return [(filt(rausch(0.22), 2500, 12000) * np.sin(np.pi * np.clip(t / 0.16, 0, 1)) ** 2, 0.8, 0.2)]
def schnitt(a, p, n): t = u(0.5); s = sum(np.sin(2 * np.pi * f * t) for f in (2650, 3980, 5230)) * np.exp(-t * 12); return [(s * 0.22, 0.7, 0.5)] + teilen(a, p, n)
def scheide(a, p, n): y, t = gleit(1800, 3400, 0.7); return [((filt(rausch(0.7), 2500, 9000) * 0.5 + y * 0.06) * np.sin(np.pi * t / 0.7), 0.5, 0.2)]
def klick(a, p, n): return [(glas(2100, 0.12, 1.5), 0.9, 0.5), (tief(300, 140, 0.1, 40), 1.0, 0.3)]
def rutsch(a, p, n): y, t = gleit(900, 260, 0.9); return [(y * np.sin(np.pi * t / 0.9) * 0.35 + filt(rausch(0.9), 500, 2500) * 0.25 * np.sin(np.pi * t / 0.9), 0.6, 0.2)]
def sand(a, p, n): t = u(0.24); return [(filt(rausch(0.24), 1400, 5200) * np.sin(np.pi * t / 0.24) ** 2, 0.09, 0.05)]  # Kugel rollt durch Sand: leises Rauschen, alle 0,1 s eins
def wisch(a, p, n): t = u(0.95); return [(filt(rausch(0.95), 500, 3800) * np.sin(np.pi * t / 0.95), 0.34, 0.1)]  # Holzleiste streicht den Sand glatt
def rieseln(a, p, n):
    aus = []
    for i in range(130): aus.append((np.concatenate([np.zeros(int(2.0 * rng.random() * SR)), glas(note(rng.integers(4, 17)), 0.3)]), 0.1, 0.4))
    return aus
def traene(a, p, n): y, t = gleit(700, 1500, 0.07); return [(y * np.sin(np.pi * t / 0.07), 0.45, 0.4)]
def sog(a, p, n):
    s = n / 1000; t = u(s); k = t / s; r = rausch(s); return [(filt(r, 400, 2200) * np.sin(np.pi * k) ** 0.7 * (0.5 + 0.5 * k) + np.sin(np.cumsum(2 * np.pi * (140 + 260 * k)) / SR) * 0.25 * np.sin(np.pi * k), 0.7, 0.1)]
def mampf(a, p, n): return [(tief(300, 110, 0.16, 20), 0.7, 0.05), (filt(rausch(0.07), 800, 4000) * np.exp(-u(0.07) * 50), 0.6, 0.1)]
def tapp(a, p, n): return [(glas(note(9), 0.4), 0.5, 0.4), (tief(400, 260, 0.08, 40), 0.5, 0.1)]
def zu(a, p, n): return [(tief(500, 180, 0.12, 24), 0.9, 0.2), (glas(note(10), 0.8), 0.5, 0.5)]
def gummi(a, p, n): y, t = gleit(210, 420, 0.13, 0.7); return [(y * np.sin(np.pi * t / 0.13), 0.8, 0.1), (tief(150, 80, 0.16, 18), 0.8, 0.05)]
def blase(a, p, n): h = note(5 + n * 7 % 11); y, t = gleit(h * 0.7, h * 1.25, 0.07, 0.6); return [(y * np.sin(np.pi * t / 0.07), 0.5, 0.35)]
def platsch(a, p, n):  # Kugel fällt ins Wasser: n = 0 (winzig, hell) … 10 (riesig, tief, langes Rauschen)
    k = n / 10; s = 0.14 + 1.9 * k ** 1.4; t = u(s); r = filt(rausch(s), 1100 - 950 * k, 7500 - 3500 * k) * np.exp(-t * (26 - 23.2 * k ** 0.6)) * np.clip(t / (0.003 + 0.05 * k), 0, 1)
    y, q = gleit(700 - 560 * k, 1500 - 1330 * k, 0.05 + 0.13 * k, 0.8); aus = [(r, 0.55 + 0.75 * k, 0.12), (y * np.sin(np.pi * q / q[-1]), 0.3 + 0.4 * k, 0.15)]
    return aus + ([(tief(130, 34, 0.9, 5), 1.3 * k, 0.1)] if n > 4 else [])
def summ(a, p, n):  # gehaltener Ton einer Klangplatte: n = Hz + Dauer/100 (330.045 = 330 Hz, 4,5 s); tiefe Töne mit Obertönen, damit man sie am Handy hört
    hz = int(n); s = round((n - hz) * 100, 3); t = u(s); h = min(1.0, 220 / hz); y = np.sin(2 * np.pi * hz * t) + sum(h * np.sin(2 * np.pi * hz * k * t + k) / k ** 0.8 for k in range(2, 8 if hz < 300 else 4))
    y *= (1 + 0.12 * np.sin(2 * np.pi * 5 * t)) * np.clip(t / 0.05, 0, 1) * np.clip((s - t) / 0.12, 0, 1) * (0.62 + 0.38 * np.exp(-t * 1.3)); k = 0.30 * min(1.0, (500 / hz) ** 0.45)
    return [(y * k, 0.62, 0.25), (filt(rausch(s), 2500, 9000) * np.exp(-t * 0.9) * np.clip((s - t) / 0.1, 0, 1), 0.05, 0.05)]
def leiter(a, p, n): return [(glocke(note(int(3 + n * 0.62)), 1.1), 0.34, 0.45), (tief(420, 200, 0.05, 60), 0.6, 0.05)]
k = 0
for t, typ, a, p, n in d["ton"]:
    if typ == "ping":
        h = 3 * np.log10(max(1, n)); hz = note(int(2 + h) + [0, 2, 1, 3, 4, 2, 5, 3][k % 8]); k += 1
        lege(glas(hz, 0.4, 0.6) * 0.55 + np.pad(tief(330, 150, 0.06, 55), (0, int(0.4 * SR) - int(0.06 * SR))) * 0.9, t, 0.4 * a * (1 if n < 12 else 0.42), p, 0.22)
    else:
        for y, b, hall in globals()[typ](a, p, n): lege(y, t, a * b, p, hall)
m = int(1.6 * SR); ir = np.stack([filt(rng.standard_normal(m), 250, 7000) for _ in range(2)], 1) * np.exp(-np.arange(m) / SR * 4.2)[:, None]; ir /= np.sqrt((ir ** 2).sum(0))
L = len(nass) + m; w = np.stack([np.fft.irfft(np.fft.rfft(nass[:, c], L) * np.fft.rfft(ir[:, c], L), L)[:len(nass)] for c in (0, 1)], 1)
tt = np.arange(len(trocken)) / SR; summ = sum(np.sin(2 * np.pi * f * tt + f) * g for f, g in ((54, 1), (108, 0.6), (161, 0.35)))[:, None] * 0.006  # Hintergrund: nur ein ganz leises Brummen
y = trocken + 0.9 * w + summ; y[:len(y) - N] += y[N:] * 0.5; y = y[:N]; 
def laut(z):  # grob wie LUFS: Kurzzeitpegel mit Schwelle
    s = np.stack([filt(z[:, c], 90, 14000) for c in (0, 1)], 1); e = np.array([(s[i:i + SR * 2 // 5] ** 2).mean(0).sum() for i in range(0, N - SR * 2 // 5, SR // 10)]) + 1e-12; e = e[10 * np.log10(e) > -65]; return 10 * np.log10(e[e > e.mean() * 0.1].mean()) + 0.6
def begrenzt(z, grenze=0.72):
    m = np.abs(z).max(1); k = int(0.004 * SR); st = np.lib.stride_tricks.sliding_window_view(np.pad(m, (k, k)), 2 * k + 1).max(1); g = np.minimum(1, grenze / np.maximum(st, 1e-9)); f = np.ones(k) / k; g = np.convolve(np.pad(g, (k, k), mode="edge"), f, "same")[k:-k]; return z * g[:, None]
g = 1.0
for _ in range(4): z = begrenzt(y * g); g *= 10 ** ((-14.3 - laut(z)) / 20)
y = np.clip(begrenzt(y * g), -0.75, 0.75)
import wave
with wave.open(sys.argv[2], "wb") as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(y, -1, 1) * 32767).astype("<i2").tobytes())
