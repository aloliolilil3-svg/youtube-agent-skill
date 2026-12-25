#!/usr/bin/env python3
"""klang.py TOENE.txt DAUER ZIEL.wav → alle Töne eines Ball-Films selbst erzeugt (keine fremden Aufnahmen)."""
import sys, wave
import numpy as np
R = 48000; rng = np.random.default_rng(7); dauer = float(sys.argv[2]); n = int((dauer + .05) * R); L = np.zeros((n + 4 * R, 2)); C = {}
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def ab(d, k): t = np.arange(int(d * R)) / R; return t, np.exp(-t / k)
def band(d, f0, f1):
    x = rng.standard_normal(int(d * R)); X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / R); X *= np.exp(-np.clip(f0 - f, 0, None) / (f0 * .3)) * np.exp(-np.clip(f - f1, 0, None) / (f1 * .3)); y = np.fft.irfft(X, len(x)); return y / np.abs(y).max()
def bau(a, m):
    f = hz(m)
    if a == 0: t, e = ab(1.1, .28); y = np.sin(2 * np.pi * f * t) * e + .35 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t / .16) + .28 * np.sin(2 * np.pi * 3.93 * f * t) * np.exp(-t / .06) + .08 * np.sin(2 * np.pi * 9.2 * f * t) * np.exp(-t / .02); y[:96] *= np.linspace(0, 1, 96); return .5 * y
    if a == 1: t, e = ab(.7, .13); return .3 * sum(np.sin(2 * np.pi * 2 * f * q * t + q) * np.exp(-t / (.16 / q)) for q in (1, 1.53, 2.31, 3.17))
    if a == 2: t, e = ab(1.6, .42); return .95 * np.sin(2 * np.pi * (hz(m) * .7 * t + 6 * (1 - np.exp(-t / .05)))) * e + .3 * band(1.6, 60, 900) * np.exp(-t / .07)
    if a == 3:
        t, e = ab(2.2, .3); y = .55 * band(2.2, 2500, 9000) * np.exp(-t / .16)
        for _ in range(70):
            s = int(min(1.6, rng.exponential(.28)) * R); q, w = ab(.4, .05 + .06 * rng.random()); y[s:s + len(q)] += (.16 * np.sin(2 * np.pi * rng.uniform(1900, 7500) * q) * w)[:len(y) - s]
        return y
    if a == 4: d = 1.0 if m < 3 else .75; t = np.arange(int(d * R)) / R; return .5 * band(d, 250, 2600) * np.sin(np.pi * t / d) ** 2 * (t / d) ** .5
    if a == 5: t, e = ab(.7, .2); y = np.sin(2 * np.pi * f * t) * e + .3 * np.sin(4 * np.pi * f * t) * np.exp(-t / .1); y[:150] *= np.linspace(0, 1, 150); return .7 * y
    if a == 6: t, e = ab(.2, .045); return .7 * np.sin(2 * np.pi * (f * t + f * 1.4 * t * t * 4)) * e
    if a == 7: d = 1.25 if m < 3 else .7; t = np.arange(int(d * R)) / R; return (.35 * band(d, 300, 5000) + .25 * np.sin(2 * np.pi * (180 * t + 420 * t ** 2 / d))) * (t / d) ** 2.5
    if a == 8: t, e = ab(.9, .16); return 1.0 * np.sin(2 * np.pi * (70 * t + 5 * (1 - np.exp(-t / .03)))) * e + .6 * band(.9, 300, 2600) * np.exp(-t / .035)
    if a == 9: d = 1.9 if m < 1 else .62; t = np.arange(int(d * R)) / R; f0 = 90 * (np.exp(t / d * 1.8)); p = 2 * np.pi * np.cumsum(f0) / R; return .4 * (np.sin(p) + .5 * np.sin(2.01 * p) + .25 * np.sin(3.02 * p)) * (.25 + .75 * (t / d) ** 1.5) * (1 + .3 * np.sin(2 * np.pi * 15 * t)) / 1.3
    if a == 10: d = 1.8; t = np.arange(int(d * R)) / R; p = 2 * np.pi * np.cumsum(1150 - 500 * t / d + 60 * np.sin(2 * np.pi * 5 * t)) / R; return .12 * np.sign(np.sin(2 * np.pi * 34 * t) + .4) * np.sin(p) * np.sin(np.pi * t / d) + .05 * band(d, 1500, 5000) * np.sin(np.pi * t / d)
    if a == 11: # Aufbau: steigt bis zum Erfolg immer weiter und reißt dann ab
        d = m; t = np.arange(int(d * R)) / R; u = t / d; p = 2 * np.pi * np.cumsum(48 * 2 ** (2.3 * u)) / R; q = 2 * np.pi * np.cumsum(1.5 + 8 * u ** 2) / R
        return (np.sin(p) + .4 * np.sin(2.005 * p) + .22 * np.sin(3.01 * p) * u + .12 * np.sin(5.02 * p) * u) * (.03 + .30 * u ** 2.2) * (.7 + .3 * np.sin(q)) * np.minimum(1, (d - t) / .02)
for z in open(sys.argv[1]):
    t, a, m, s, x = z.split(); a = int(a); m = round(float(m), 1) if a in (0, 1, 2, 5, 6) else float(m); k = (a, m)
    if k not in C: C[k] = bau(a, m)
    y = C[k] * float(s); i = int(float(t) * R); x = max(-1, min(1, float(x))) * .6; e = min(len(L), i + len(y))
    if e > i: L[i:e, 0] += y[:e - i] * np.sqrt((1 - x) / 2) * 1.2; L[i:e, 1] += y[:e - i] * np.sqrt((1 + x) / 2) * 1.2
h = np.exp(-np.arange(int(1.1 * R)) / R / .28); N = 1 << int(np.ceil(np.log2(len(L) + len(h))))
for c in (0, 1): L[:, c] += np.fft.irfft(np.fft.rfft(L[:, c], N) * np.fft.rfft(rng.standard_normal(len(h)) * h * .0045, N), N)[:len(L)]
L = np.tanh(L[:n] * .9); f = int(.04 * R); L[-f:] *= np.linspace(1, 0, f)[:, None]
w = wave.open(sys.argv[3], 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((L / max(1, np.abs(L).max()) * 32000).astype('<i2').tobytes()); w.close()
