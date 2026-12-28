"""Schwung (seit 28.12., Wunsch des Besitzers: Bewegungen natürlicher und cooler): Jede Haltung läuft durch Federn. Körper zuerst, dann Kopf und Arme, sie schwingen kurz nach,
holen vor großen Bewegungen leicht aus, und wer losläuft, lehnt sich hinein. Riesen sind träger. Beine und Standort bleiben genau (kein Rutschen).
Ablauf: rechne_film fragt die Haltungen der Nachbarbilder nur ab (LIES, es wird nichts verformt) und rechnet daraus die Haltung für das echte Bild. Aus: OHNE_SCHWUNG=1"""
import math, numpy as np, figur, bestie, held
class ST: lies = False; an = False; n = {}; buch = {}; f = 0; a = 0; b = 0
ZURUECK, VOR, VORLAUF = 13, 7, 9  # VORLAUF in Sechstelbildern: Federn laufen .05 s voraus, damit Schlag und Aufprall pünktlich bleiben
NAMEN = ('x', 'y', 'z', 'dreh', 'kopf', 'rumpf', 'aL', 'aR', 'bL', 'bR', 'hoch', 'kipp', 'aLd', 'aRd'); GRUND = dict(x=0, y=0, z=0, dreh=0., kopf=(0, 0, 0), rumpf=(0, 0, 0), aL=(0, 0), aR=(0, 0), bL=0., bR=0., hoch=0., kipp=(0, 0), aLd=0., aRd=0.)
#            Eigenkreisfrequenz, Dämpfung, Ausholen
HF = dict(dreh=(26, .82, 0), kopf=(17, .56, .10), rumpf=(20, .62, .14), aL=(21, .50, .16), aR=(21, .50, .16), bL=(36, .9, 0), bR=(36, .9, 0), aLd=(21, .55, 0), aRd=(21, .55, 0))
BF = (('huefte', 19, .75, .10), ('bauch', 19, .72, .10), ('brust', 17, .64, .14), ('hals', 15, .60, .12), ('kopf', 14, .52, .12), ('kiefer', 24, .55, .05), ('oberarm', 16, .58, .16), ('unterarm', 14, .50, .12), ('hand', 13, .46, 0), ('finger', 13, .46, 0))
def feder(U, i, w, ze, aus):
    """U = Zielwerte je Bild (30/s), i = Stelle des echten Bildes. Gibt den Federwert dort zurück"""
    k = 6; h = 1 / 30 / k; x = U[0].copy(); v = (U[1] - U[0]) * 30 if len(U) > 1 else U[0] * 0; v = np.where(abs(v) > 12, 0, v); x = x - v * 2 * ze / w
    for j in range(min(len(U) - 1, i + 2)):
        d = U[j + 1] - U[j]; sp = abs(d) > 2.6
        if j >= i and np.any(sp): break
        for m in range(k if j < i else max(0, min(k, VORLAUF - k * (j - i)))): u = U[j] + d * (m + 1) / k; v = v + h * (w * w * (u - x) - 2 * ze * w * v); x = x + h * v
        x = np.where(sp, U[j + 1], x); v = np.where(sp, 0, v)  # Sprung (Schnitt innerhalb der Szene): sofort dort
    if aus and i + 1 < len(U): z = U[-1] - U[i]; ruhig = 1 / (1 + (abs(U[i] - U[max(0, i - 3)]) / .05) ** 2); x = x - np.clip(aus * np.where(abs(z) > .25, z, 0), -.22, .22) * ruhig
    return x
def _reihe(key):
    """Zielwerte der Nachbarbilder, die lückenlos zum echten Bild gehören"""
    L = [ST.buch.get(g, {}).get(key) for g in range(max(ST.a, ST.f - ZURUECK), min(ST.b - 1, ST.f + VOR) + 1)]; i = ST.f - max(ST.a, ST.f - ZURUECK); l = i
    if L[i] is None: return None, 0
    while l > 0 and L[l - 1] is not None: l -= 1
    r = i
    while r + 1 < len(L) and L[r + 1] is not None: r += 1
    return L[l:r + 1], i - l
def _key(s): n = ST.n.get(id(s), 0); ST.n[id(s)] = n + 1; return (id(s), n)
def _held(alt):
    def pose(s, *a, **k):
        if not ST.an: return alt(s, *a, **k)
        P = {**GRUND, **dict(zip(NAMEN, a)), **k}; key = _key(s)
        if ST.lies: ST.buch[ST.f][key] = P; return
        L, i = _reihe(key)
        if L is None or len(L) < 2: return alt(s, *a, **k)
        ort = np.array([(q['x'], q['y'], q['dreh']) for q in L], float); g = np.gradient(ort[:, :2], axis=0) * 30; sprung = np.hypot(g[:, 0], g[:, 1]) > 60; g[sprung] = 0; lehn = np.clip(.016 * (g[:, 0] * np.sin(ort[:, 2]) - g[:, 1] * np.cos(ort[:, 2])) / s.gr, -.12, .17)
        for n, (w, ze, aus) in HF.items():
            U = np.array([np.atleast_1d(q[n]) for q in L], float)
            if n == 'rumpf': U[:, 0] += lehn
            if n == 'kopf': U[:, 0] -= .55 * lehn
            x = feder(U, i, w / max(1, s.gr) ** .3, ze, aus); P[n] = tuple(x) if len(x) > 1 else float(x[0])
        return alt(s, **P)
    return pose
def _bestie(alt):
    def pose(s, x=0, y=0, z=0, dreh=0.0, kipp=0.0, w=None, versatz=None):
        if not ST.an: return alt(s, x, y, z, dreh, kipp, w, versatz)
        w = w or {}; key = _key(s); gr = s.w.scale[0]
        if ST.lies:
            ST.buch[ST.f][key] = w
            if not hasattr(s, 'G'): alt(s, x, y, z, dreh, kipp, w, versatz)  # .ort() braucht eine erste Haltung
            return
        L, i = _reihe(key)
        if L is None or len(L) < 2: return alt(s, x, y, z, dreh, kipp, w, versatz)
        t = float(np.clip(max(gr, .5) ** -.16, .66, 1.1)); W = {}
        for b in set().union(*L):
            f = next((q for q in BF if b.startswith(q[0])), None)
            if f is None: W[b] = w.get(b, (0, 0, 0)); continue
            W[b] = tuple(feder(np.array([q.get(b, (0, 0, 0)) for q in L], float), i, f[1] * t, f[2], f[3]))
            if f[0] == 'kiefer': W[b] = (max(W[b][0], min(q.get(b, (0,))[0] for q in L) - .03), *W[b][1:])
        return alt(s, x, y, z, dreh, kipp, W, versatz)
    return pose
def _still(alt):
    def f(s, *a, **k): return None if ST.lies else alt(s, *a, **k)
    return f
def einbauen():
    if getattr(held.Held, '_schwung', 0): return
    held.Held.pose = _held(held.Held.pose); bestie.Bestie.pose = _bestie(bestie.Bestie.pose); held.Tuch.wehe = _still(held.Tuch.wehe); held.Held._schwung = 1
    for K in (held.Held, figur.Figur):
        if 'gesichtsbild' in K.__dict__: K.gesichtsbild = _still(K.gesichtsbild)
def tu(D, e, f, a, b, FPS, setzT):
    """ein Bild mit Schwung stellen: Nachbarn abfragen (jedes nur einmal), dann echt"""
    if ST.a != a or ST.b != b or getattr(ST, 'e', None) is not e: ST.buch = {}; ST.a, ST.b, ST.e = a, b, e
    ST.an = True
    try:
        ST.lies = True
        for g in range(max(a, f - ZURUECK), min(b - 1, f + VOR) + 1):
            if g in ST.buch: continue
            ST.f = g; ST.n = {}; ST.buch[g] = {}; setzT(g / FPS); e.tu(D, g / FPS - e.von, g / FPS)
        [ST.buch.pop(g) for g in list(ST.buch) if g < f - ZURUECK]
        ST.lies = False; ST.f = f; ST.n = {}; setzT(f / FPS); e.tu(D, f / FPS - e.von, f / FPS)
    finally: ST.lies = False; ST.an = False
