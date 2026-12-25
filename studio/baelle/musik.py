#!/usr/bin/env python3
"""musik.py TOENE.txt DAUER ERFOLG ZIEL.wav [STUFEN_ART] [TAKTLÄNGE] [DUMPF_VON-BIS] → eigene, verträumte 80er-Synthie-Musik zum Ball-Film.
Mit jedem Ring (Ton-Art 2) wird sie lauter, heller und bekommt neue Stimmen dazu. Beim Erfolg setzt der volle Takt ein,
beim letzten Glas-Knall (Art 8) taucht sie ab. Alles selbst komponiert und erzeugt, keine fremden Aufnahmen."""
import sys, wave, subprocess, tempfile, os
import numpy as np
R = 48000; rng = np.random.default_rng(11)
ton, dauer, ziel, aus = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]; art = int(sys.argv[5]) if len(sys.argv) > 5 else 2
Z = [z.split() for z in open(ton)]; stufen = [float(z[0]) for z in Z if int(z[1]) == art]; knall = min([float(z[0]) for z in Z if int(z[1]) == 8] + [dauer - .4])
n = int((dauer + 4) * R); T = np.arange(n) / R; TAKTE = round(ziel / (float(sys.argv[6]) if len(sys.argv) > 6 else 2.38)); TK = ziel / TAKTE; B = TK / 4; ANZ = len(stufen)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
FOLGE = [(47, (62, 66, 69, 73)), (43, (62, 66, 67, 71)), (50, (62, 66, 69, 76)), (45, (61, 64, 69, 71))]   # h-Moll: Hm9 G D A
def akk(i):
    if i == TAKTE - 1: return 42, (59, 61, 66, 71)                                                         # Spannung vor dem Einsatz
    return FOLGE[(i - TAKTE) % 4] if i >= TAKTE else FOLGE[i % 4]
def hoch(t): return sum(1 for s in stufen if s <= t + 1e-4) * 24 // max(24, ANZ)
def leg(S, t, y, g=1, x=0):
    i = int(t * R); e = min(n, i + len(y))
    if 0 <= i < e: S[i:e, 0] += y[:e - i] * g * np.sqrt((1 - x) / 2); S[i:e, 1] += y[:e - i] * g * np.sqrt((1 + x) / 2)
def huell(d, an, ab): t = np.arange(int(d * R)) / R; return t, np.minimum(1, t / an) * np.minimum(1, np.maximum(0, (d - t) / ab))
def saege(f, t, k=14): return sum(np.sin(2 * np.pi * f * h * t + h * .7) / h for h in range(1, k + 1) if f * h < 15000)
def filt(y, f1, f0=0):
    N = len(y); X = np.fft.rfft(y, axis=0); f = np.fft.rfftfreq(N, 1 / R); g = 1 / np.sqrt(1 + (f / f1) ** 6)
    if f0: g = g / np.sqrt(1 + (f0 / np.maximum(f, 1)) ** 6)
    return np.fft.irfft(X * (g[:, None] if y.ndim > 1 else g), N, axis=0)
leer = lambda: np.zeros((n, 2)); flaeche, arp, bass, trom, lead = leer(), leer(), leer(), leer(), leer(); pump = np.ones(n)
ende = int(np.ceil(dauer / TK)) + 1
ARP = [0, 1, 2, 3, 2, 1, 3, 2, 0, 2, 1, 3, 2, 3, 1, 2]
MELO = {0: [(0, 78, 1.5), (1.5, 76, .5), (2, 73, 1), (3, 74, 1)], 1: [(0, 71, 2.5), (2.75, 74, .5), (3.25, 76, .75)], 2: [(0, 78, 1), (1, 81, 1.5), (2.5, 78, .5), (3, 76, 1)], 3: [(0, 73, 2), (2.5, 69, .5), (3, 73, 1)]}
def kick():
    t = np.arange(int(.38 * R)) / R; return np.sin(2 * np.pi * (48 * t + 5.5 * (1 - np.exp(-t / .028)))) * np.exp(-t / .13)
def snare():
    t = np.arange(int(.42 * R)) / R; r = filt(rng.standard_normal(len(t)), 8500, 900); g = np.minimum(1, np.maximum(0, (.24 - t) / .03)); return .45 * np.sin(2 * np.pi * 190 * t) * np.exp(-t / .06) + .4 * r * np.exp(-t / .2) * g
def hat(o):
    t = np.arange(int(.22 * R)) / R; return .2 * filt(rng.standard_normal(len(t)), 15000, 7000) * np.exp(-t / (.09 if o else .025))
K, S_, H0, H1 = kick(), snare(), hat(0), hat(1)
for i in range(ende):
    t0 = i * TK; b, ak = akk(i); st = hoch(t0 + .05); voll = t0 >= ziel - .01; vorher = i == TAKTE - 1
    d = TK + .35; t, e = huell(d, .22, .45)
    for j, m in enumerate(ak):
        for v, x in ((-.09, -.75), (.09, .75), (0, 0)): leg(flaeche, t0, saege(hz(m + v), t, 9) * e, .075, x)
    for q in range(16):                                                                                      # Glitzer-Lauf
        tq = t0 + q * B / 4
        if vorher and q >= 14: break
        if hoch(tq) < 2 and not voll: continue
        m = ak[ARP[q]] + 12; f = hz(m); tt = np.arange(int(.5 * R)) / R; y = np.sin(2 * np.pi * f * tt + 1.6 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt / .07)) * np.exp(-tt / .15) * np.minimum(1, tt / .003)
        for z, g in ((0, 1), (3, .4), (6, .18)): leg(arp, tq + z * B / 4, y, .15 * g, (.6 if q % 2 else -.6) * (1 if z == 0 else -1))
    for q in range(8):                                                                                       # Bass
        tq = t0 + q * B / 2
        if (vorher and q >= 7) or (hoch(tq) < 5 and not voll): continue
        tt, ee = huell(B / 2 * .92, .006, .04); f = hz(b - 12 + (12 if q % 4 == 3 else 0)); leg(bass, tq, (np.sin(2 * np.pi * f * tt) + .5 * saege(f, tt, 8)) * ee * (.65 + .35 * np.exp(-tt / .09)), .34)
    for q in range(16):                                                                                      # Schlagzeug
        tq = t0 + q * B / 4; h = 99 if voll else hoch(tq)
        if vorher and q >= 14: break
        if q % 4 == 0 and h >= 8 or (h >= 20 and q in (10,)):
            leg(trom, tq, K, .95); a = int(tq * R); l = int(.26 * R); z = min(n, a + l); pump[a:z] = np.minimum(pump[a:z], (.42 + .58 * np.linspace(0, 1, l) ** .7)[:z - a])
        if q % 8 == 4 and h >= 11 or (vorher and q >= 8): leg(trom, tq, S_, .75 if not vorher else .35 + .05 * (q - 8))
        if q % 2 == 0 and h >= 14 or h >= 19: leg(trom, tq, H1 if q % 4 == 2 else H0, .75, .3)
    if st >= 16 or voll:                                                                                     # eigene Melodie
        for (z, m, l) in ([] if vorher else MELO[(i - TAKTE) % 4 if voll else i % 4]):
            tt, ee = huell(l * B * .96, .02, .09); vib = np.cumsum(hz(m) * (1 + .005 * np.sin(2 * np.pi * 5.4 * tt) * np.minimum(1, tt / .3))) / R; y = sum(np.sin(2 * np.pi * h * vib) / h for h in (1, 2, 3, 5, 7)) * ee
            for w, g, x in ((0, 1, 0), (.75, .32, -.7), (1.5, .16, .7)): leg(lead, t0 + (z + w) * B, y, .13 * g, x)
MIX = (flaeche * .9 + bass) * pump[:, None] + arp * (.55 + .45 * pump[:, None]) + lead * (.6 + .4 * pump[:, None]) + trom
hall = filt(flaeche * .3 + arp * .8 + lead * .8 + trom * .12, 6500, 250); h = np.exp(-np.arange(int(2 * R)) / R / .5); N = 1 << int(np.ceil(np.log2(n + len(h))))
for c in (0, 1): MIX[:, c] += np.fft.irfft(np.fft.rfft(hall[:, c], N) * np.fft.rfft(rng.standard_normal(len(h)) * h * .0085, N), N)[:n]
# je Ring lauter und heller: Lautstärke-Treppe + Mischung aus dumpf und offen
stufe = np.zeros(n)
for s in stufen: stufe += np.clip((T - s) / .09, 0, 1)
u = np.clip(stufe / max(1, ANZ - 1), 0, 1); letzt = stufen[-2] if ANZ > 1 else 0; fin = np.clip((T - letzt) / max(.1, ziel - letzt), 0, 1) * (T < ziel)
db = -17 + 14 * u + 1.5 * fin + 3 * (T >= ziel); auf = u ** 1.2
OUT = (filt(MIX, 750) * 1.5 * (1 - auf)[:, None] + MIX * auf[:, None]) * (10 ** (db / 20))[:, None]
luft = (T > ziel - B / 2) & (T < ziel); OUT[luft] *= .12                                                       # Atempause vor dem Einsatz
tief = filt(MIX, 380) * .8
if len(sys.argv) > 7:                                                                                        # „Licht aus“: Musik wie unter Wasser
    v, bi = map(float, sys.argv[7].split('-')); k = (np.clip((T - v) / .15, 0, 1) * np.clip((bi - T) / .05, 0, 1))[:, None]; OUT = OUT * (1 - k) + tief * .75 * k
for z in Z:                                                                                                  # Schreck vor dem Ziel (Art 10): Musik reißt kurz ab
    if int(z[1]) == 10 and float(z[0]) < ziel - 1: OUT[(T > float(z[0])) & (T < float(z[0]) + 2 * B)] *= .08
k = np.clip((T - knall) / .05, 0, 1)[:, None]; OUT = OUT * (1 - k) + tief * k * np.clip((dauer - T) / 1.2, 0, 1)[:, None]
# Ball-Töne passend zum Akkord, Geräusche aus klang.py
P = tempfile.mkdtemp(); neu = []
for t, a, m, s, x in Z:
    a = int(a); m = float(m); s = float(s); tt = float(t)
    if a in (0, 1): b, ak = akk(int(tt / TK)); m = min((q + o for q in ak for o in (-12, 0, 12, 24)), key=lambda q: (abs(q - m), q)); s *= .62 if a == 0 else .4
    if a == 11: s *= .45
    neu.append(f'{t} {a} {m} {s:.3f} {x}')
open(P + '/t.txt', 'w').write('\n'.join(neu) + '\n'); subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'klang.py'), P + '/t.txt', str(dauer), P + '/g.wav'], check=True)
w = wave.open(P + '/g.wav'); G = np.frombuffer(w.readframes(w.getnframes()), '<i2').reshape(-1, 2) / 32768; w.close()
l = min(int((dauer + .05) * R), len(G)); X = np.tanh(1.05 * OUT[:l] + .55 * G[:l] * (1 - .25 * u[:l, None])); f = int(.04 * R); X[-f:] *= np.linspace(1, 0, f)[:, None]
w = wave.open(aus, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((X / np.abs(X).max() * 32000).astype('<i2').tobytes()); w.close()
