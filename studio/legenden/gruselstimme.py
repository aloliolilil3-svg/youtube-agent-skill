#!/usr/bin/env python3
"""gruselstimme.py EIN.mp3 AUS.mp3 [--tiefe 0.92] [--unten -15] [--raum 0.16]

Macht aus der normalen Erzählstimme eine Gruselstimme – ohne die Zeiten zu verändern (zeiten.json gilt weiter):
Stimme etwas tiefer (rubberband), leise eine Oktave tiefer darunter, dazu ein kurzer dunkler Raum mit Nachhall.
Verständlichkeit geht vor: die klare Stimme bleibt immer deutlich vorn."""
import argparse, pathlib, subprocess, sys
import numpy as np
R = 48000
def lies(p):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(p), '-ac', '1', '-ar', str(R), '-f', 'f32le', '-'], check=True, capture_output=True).stdout
    return np.frombuffer(r, dtype='<f4').astype(np.float64)
def ton(p, f):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(p), '-ac', '1', '-ar', str(R), '-af', f, '-f', 'f32le', '-'], check=True, capture_output=True).stdout
    return np.frombuffer(r, dtype='<f4').astype(np.float64)
def raum(n=int(1.1 * R), saat=7):
    r = np.random.default_rng(saat); t = np.arange(n) / R; x = r.standard_normal(n) * np.exp(-t / 0.24); x[: int(0.018 * R)] = 0
    f = np.fft.rfft(x); q = np.fft.rfftfreq(n, 1 / R); f *= (q > 180) / np.sqrt(1 + (q / 1900.0) ** 4); x = np.fft.irfft(f, n); return x / np.sqrt(np.sum(x ** 2))
def falte(x, h):
    n = 1 << int(np.ceil(np.log2(len(x) + len(h)))); return np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(h, n), n)[: len(x)]
def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('ein'); ap.add_argument('aus'); ap.add_argument('--tiefe', type=float, default=0.92); ap.add_argument('--unten', type=float, default=-15); ap.add_argument('--raum', type=float, default=0.16)
    a = ap.parse_args(); roh = lies(a.ein); n = len(roh)
    def passend(x, bezug):  # Verzögerung des Tonhöhen-Filters messen und ausgleichen (Hüllkurven-Vergleich, 5-ms-Raster)
        s = R // 200; h = lambda y: np.sqrt(np.convolve(y ** 2, np.ones(s) / s, 'same'))[::s]
        u, v = h(bezug), h(x); m = min(len(u), len(v)); u, v = u[:m] - u[:m].mean(), v[:m] - v[:m].mean(); N = 1 << int(np.ceil(np.log2(2 * m)))
        k = np.fft.irfft(np.fft.rfft(v, N) * np.conj(np.fft.rfft(u, N)), N); w = 60; lag = int(np.argmax(np.concatenate([k[-w:], k[: w + 1]]))) - w
        y = np.roll(x, -lag * s); y = np.pad(y, (0, max(0, n - len(y))))[:n]; return y, lag * s / R
    klar, l1 = passend(ton(a.ein, f'rubberband=pitch={a.tiefe}:formant=shifted:pitchq=quality'), roh)
    tief, l2 = passend(ton(a.ein, f'rubberband=pitch={a.tiefe / 2}:formant=shifted:pitchq=quality,lowpass=f=1500'), roh)
    y = klar + tief * 10 ** (a.unten / 20) * (np.std(klar) / max(1e-9, np.std(tief)))
    y = y + a.raum * falte(y, raum()); y *= 0.89 / max(1e-9, np.max(np.abs(y)))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-af', 'highpass=f=55,acompressor=threshold=-20dB:ratio=2.2:attack=8:release=140:makeup=1.6,alimiter=limit=0.9:level=false', '-c:a', 'libmp3lame', '-b:a', '192k', a.aus], input=y.astype('<f4').tobytes(), check=True)
    print(f'{a.aus}: {n / R:.2f} s, Tonhöhe × {a.tiefe}, ausgeglichen {l1 * 1000:.0f}/{l2 * 1000:.0f} ms')
if __name__ == '__main__': main()
