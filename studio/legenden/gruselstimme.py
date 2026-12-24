#!/usr/bin/env python3
"""gruselstimme.py EIN.mp3 AUS.mp3 [--tiefe 0.92] [--unten -15] [--raum 0] [--zeiten zeiten.json --name "Baba Yaga=hexe"]

Macht aus der normalen Erzählstimme eine Gruselstimme – ohne die Zeiten zu verändern (zeiten.json gilt weiter):
Stimme etwas tiefer (rubberband), leise eine Oktave tiefer darunter, ALLES OHNE ECHO UND HALL (Wunsch des Besitzers, 24.12.2026: gleiche Tonlage, einfach ohne Echo).
Nur mit --echo / --raum 0.16 käme der alte Hall zurück – nicht benutzen, außer der Besitzer wünscht es.
Verständlichkeit geht vor: die klare Stimme bleibt immer deutlich vorn.

--name (mehrfach erlaubt): Der Name der Figur klingt jedes Mal ganz eigen und gruselig (Wunsch des Besitzers, 24.12.2026).
Der Name ist lauter, tiefer und – wenn danach Platz ist – langsamer; dazu je Stil:
  pfeifer   tiefe Zweitstimme und ein Echo, das sich weit übers Feld entfernt (El Silbón)
  schnitt   Flüstern über der Stimme, dazu eine helle Geisterstimme (Kuchisake-onna)
  seherin   drei flüsternde Stimmen im Chor, sehr langer Hall (Baba Vanga)
  hexe      krächzend und knurrend, eine Oktave tiefer darunter (Baba Yaga)
  wasser    zitternd wie unter Wasser, langer nasser Hall (La Llorona)
  kobold    hoch, schnarrend, frech (Kallikantzaroi; auch für das, was der Kobold sagt) · klage  heulender Geisterhall (Banshee)
  katze     schnurrend und tief wie eine riesige Kehle (Yule Cat)
  riese     zwei Oktav-Stimmen, dröhnend (große Ungeheuer) · eis  gläsern und kalt mit hellem Echo (Wintergeister)"""
import argparse, json, pathlib, re, subprocess, sys, unicodedata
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
def filter_(x, f):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-af', f, '-f', 'f32le', '-ar', str(R), '-ac', '1', '-'], input=x.astype('<f4').tobytes(), check=True, capture_output=True).stdout
    return np.frombuffer(r, dtype='<f4').astype(np.float64)
def hoehe(x, p, tempo=1.0): return filter_(np.pad(x, (0, R // 4)), f'rubberband=pitch={p}:tempo={tempo}:formant=shifted:pitchq=quality')
def fluester(x, saat=3):
    """gleiche Silben, aber geflüstert: Beträge behalten (geglättet), Phasen zufällig, Tiefen weg"""
    n, h = 1024, 256; w = np.hanning(n); r = np.random.default_rng(saat); x = np.pad(x, (n, n)); y = np.zeros(len(x) + n); g = np.hanning(15); g /= g.sum(); f = np.fft.rfftfreq(n, 1 / R); e = np.clip(f / 900.0, 0, 1) ** 1.2 / np.sqrt(1 + (f / 6500.0) ** 6)
    for i in range(0, len(x) - n, h): m = np.convolve(np.abs(np.fft.rfft(x[i:i + n] * w)), g, 'same') * e; y[i:i + n] += np.fft.irfft(m * np.exp(2j * np.pi * r.random(len(m))), n) * w
    return y[n:len(x) - n]
def langraum(sek, saat, hoch=250.0, tief=2600.0):
    n = int(sek * 2.2 * R); r = np.random.default_rng(saat); t = np.arange(n) / R; x = r.standard_normal(n) * 10 ** (-3 * t / sek); f = np.fft.rfft(x); q = np.fft.rfftfreq(n, 1 / R); f *= (q > hoch) / np.sqrt(1 + (q / tief) ** 4); x = np.fft.irfft(f, n); return x / np.sqrt(np.sum(x ** 2))
def gleich(x, bezug): return x * (np.std(bezug) / max(1e-9, np.std(x)))
def stil(x, art, tempo):
    """x = Name in klarer Stimme; Rückgabe (Name im eigenen Klang, Hall-Anteil dazu)"""
    k = hoehe(x, 0.93, tempo); t = np.arange(len(k)) / R; u = lambda p: gleich(hoehe(x, p, tempo)[:len(k)], k); z = lambda y: np.pad(y, (0, max(0, len(k) - len(y))))[:len(k)]
    if art == 'pfeifer': y = 0.85 * k + 0.6 * z(u(0.5)); w = [(0.36, 0.42), (0.72, 0.26), (1.08, 0.15)]; h, m = langraum(1.6, 21), 0.35
    elif art == 'schnitt': y = 0.8 * k + 0.75 * gleich(z(fluester(k)), k) + 0.28 * z(u(1.42)); w = [(0.16, 0.3), (0.32, 0.16)]; h, m = langraum(1.1, 22, 500, 5200), 0.3
    elif art == 'seherin': y = 0.7 * k + sum(0.42 * gleich(np.roll(z(fluester(z(u(q)), 5 + i)), int(i * 0.035 * R)), k) for i, q in enumerate((0.86, 1.0, 1.16))); w = [(0.5, 0.2)]; h, m = langraum(2.6, 23, 350, 4200), 0.5
    elif art == 'hexe': y = z(u(0.84)); y = np.tanh(2.2 * y / np.max(np.abs(y) + 1e-9)) * (0.62 + 0.38 * np.sign(np.sin(2 * np.pi * (31 + 5 * np.sin(2 * np.pi * 1.7 * t)) * t))); y = gleich(filter_(y, 'lowpass=f=4200')[:len(k)], k); y = 0.8 * k * 0.9 + 0.62 * z(y) + 0.45 * z(u(0.47)); w = [(0.24, 0.25)]; h, m = langraum(0.9, 24, 200, 2000), 0.25
    elif art == 'wasser': d = (0.009 * (1 + np.sin(2 * np.pi * 3.1 * t)) * R); i = np.clip(np.arange(len(k)) - d, 0, len(k) - 1); y = 0.6 * k + 0.55 * np.interp(i, np.arange(len(k)), k) + 0.3 * gleich(z(fluester(k, 9)), k) + 0.3 * z(u(0.5)); w = [(0.28, 0.3), (0.62, 0.2)]; h, m = langraum(2.4, 25, 200, 1700), 0.6
    elif art == 'riese': y = 0.75 * k + 0.75 * z(u(0.5)) + 0.4 * z(u(0.66)); w = [(0.45, 0.25)]; h, m = langraum(1.8, 26, 120, 1300), 0.4
    elif art == 'eis': y = 0.8 * k + 0.35 * z(u(1.5)) + 0.45 * gleich(z(fluester(k, 12)), k); w = [(0.21, 0.35), (0.42, 0.22), (0.63, 0.13)]; h, m = langraum(1.9, 27, 900, 7000), 0.45
    elif art == 'kobold': y = z(u(1.38)); y = y * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 47 * t))); y = 0.45 * k + 0.95 * gleich(filter_(y, 'lowpass=f=5200')[:len(k)], k) + 0.25 * z(u(1.9)); w = [(0.13, 0.3), (0.26, 0.15)]; h, m = langraum(0.8, 28, 400, 4500), 0.2
    elif art == 'klage': y = 0.8 * k + 0.4 * np.roll(z(u(1.5)), int(0.05 * R)) + 0.35 * gleich(z(fluester(k, 14)), k); w = [(0.55, 0.4), (1.1, 0.24)]; h, m = langraum(2.9, 29, 500, 4200), 0.65
    elif art == 'katze': y = z(u(0.7)); y = y * (0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 24 * t))); y = 0.8 * k + 0.7 * gleich(filter_(y, 'lowpass=f=2600')[:len(k)], k) + 0.45 * z(u(0.5)); w = [(0.3, 0.2)]; h, m = langraum(1.4, 30, 150, 1800), 0.3
    else: sys.exit(f'Unbekannter Stil „{art}“')
    y = y * (np.sqrt(np.mean(k ** 2)) / np.sqrt(np.mean(y ** 2))) * 1.35; lang = np.zeros(len(y) + int(3.2 * R)); lang[:len(y)] = y; e = lang.copy()
    for s, g in w: q = int(s * R); e[q:] += g * filter_(lang, 'lowpass=f=1900,highpass=f=350')[:len(lang)][:len(lang) - q]
    return y, e - lang + m * falte(lang, h)
def norm(w): return re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', w.lower()).encode('ascii', 'ignore').decode())
def namen(y, klar, zeiten, liste, echo=False):
    S = json.loads(pathlib.Path(zeiten).read_text(encoding='utf-8'))['saetze']; W = [(norm(w['wort']), w['start'], (s['woerter'][i + 1]['start'] if i + 1 < len(s['woerter']) else s['ende']), i + 1 == len(s['woerter']), S[j + 1]['start'] if j + 1 < len(S) else s['ende'] + 1.5) for j, s in enumerate(S) for i, w in enumerate(s['woerter'])]
    for eintrag in liste:
        name, art = eintrag.rsplit('=', 1); T = [norm(x) for x in name.split()]; zahl = 0
        for i in range(len(W) - len(T) + 1):
            if [w[0] for w in W[i:i + len(T)]] != T: continue
            a, b, letzt, naechst = W[i][1], W[i + len(T) - 1][2], W[i + len(T) - 1][3], W[i + len(T) - 1][4]; platz = max(0.0, naechst - b) if letzt else 0.0; tempo = 1 / min(1.22, 1 + 0.75 * platz / (b - a)); ia, ib = int((a - 0.03) * R), int((b + (0.05 if letzt else 0.0)) * R); ia = max(0, ia); fe = int(0.02 * R)
            seg = klar[ia:ib].copy(); seg[:fe] *= np.linspace(0, 1, fe); seg[-fe:] *= np.linspace(1, 0, fe); s, hall = stil(seg, art, tempo); ende = min(len(y), ia + int(len(seg) / tempo) + fe)
            weg = np.ones(len(y)); weg[ia:ib] = 0; weg = np.convolve(weg, np.ones(fe) / fe, 'same'); y *= weg; m = min(len(s), ende - ia); s = s[:m]; s[-fe:] *= np.linspace(1, 0, fe); y[ia:ia + m] += s; zahl += 1
            if not echo: continue
            q = min(len(hall), len(y) - ia); y[ia:ia + q] += 0.8 * hall[:q]
            vor = falte(np.pad(seg[::-1], (0, int(0.9 * R))), langraum(1.2, 31, 300, 3000))[::-1]; l = min(int(0.75 * R), ia); v = vor[:int(0.9 * R)][-l:] * np.linspace(0, 1, l) ** 2; v *= 0.30 * np.std(seg) / max(1e-9, np.std(v[-l // 3:])); y[ia - l:ia] += v
        print(f'Name „{name}“ ({art}): {zahl} ×'); zahl or sys.exit(f'Der Name „{name}“ kommt nicht vor.')
    return y
def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('ein'); ap.add_argument('aus'); ap.add_argument('--tiefe', type=float, default=0.92); ap.add_argument('--unten', type=float, default=-15); ap.add_argument('--raum', type=float, default=0.0); ap.add_argument('--echo', action='store_true'); ap.add_argument('--zeiten'); ap.add_argument('--name', action='append', default=[])
    a = ap.parse_args(); roh = lies(a.ein); n = len(roh)
    def passend(x, bezug):  # Verzögerung des Tonhöhen-Filters messen und ausgleichen (Hüllkurven-Vergleich, 5-ms-Raster)
        s = R // 200; h = lambda y: np.sqrt(np.convolve(y ** 2, np.ones(s) / s, 'same'))[::s]
        u, v = h(bezug), h(x); m = min(len(u), len(v)); u, v = u[:m] - u[:m].mean(), v[:m] - v[:m].mean(); N = 1 << int(np.ceil(np.log2(2 * m)))
        k = np.fft.irfft(np.fft.rfft(v, N) * np.conj(np.fft.rfft(u, N)), N); w = 60; lag = int(np.argmax(np.concatenate([k[-w:], k[: w + 1]]))) - w
        y = np.roll(x, -lag * s); y = np.pad(y, (0, max(0, n - len(y))))[:n]; return y, lag * s / R
    klar, l1 = passend(ton(a.ein, f'rubberband=pitch={a.tiefe}:formant=shifted:pitchq=quality'), roh)
    tief, l2 = passend(ton(a.ein, f'rubberband=pitch={a.tiefe / 2}:formant=shifted:pitchq=quality,lowpass=f=1500'), roh)
    y = klar + tief * 10 ** (a.unten / 20) * (np.std(klar) / max(1e-9, np.std(tief)))
    if a.name: y = namen(y, roh, a.zeiten, a.name, a.echo)
    if a.raum: y = y + a.raum * falte(y, raum())
    y *= 0.89 / max(1e-9, np.max(np.abs(y)))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-af', 'highpass=f=55,acompressor=threshold=-20dB:ratio=2.2:attack=8:release=140:makeup=1.6,alimiter=limit=0.9:level=false', '-c:a', 'libmp3lame', '-b:a', '192k', a.aus], input=y.astype('<f4').tobytes(), check=True)
    print(f'{a.aus}: {n / R:.2f} s, Tonhöhe × {a.tiefe}, ausgeglichen {l1 * 1000:.0f}/{l2 * 1000:.0f} ms')
if __name__ == '__main__': main()
