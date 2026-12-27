"""Natur: Rasen aus Halmen, Bäume mit Ästen und Blättern, Büsche, Blumen, Steine, Hügel."""
from kern import *
def halm(n=4):
    """gebogener Grashalm, Höhe 1, als Vierecke"""
    p = []; f = []
    for i in range(n + 1): t = i / n; w = .055 * (1 - t) ** .7; p += [(-w, .30 * t * t, t), (w, .30 * t * t, t)]
    return np.array(p), [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(n)]
def rasenst(c='#6aa82a', c2='#3f7a1c'): return stoff('halm' + c, c, c2, rau=.6, skala=.35, menge=.75, insel=.28, ton=.05, durch=.35, glanz=.25)
def rasen(x0, x1, y0, y1, dicht=55, h=.38, c='#76b02c', c2='#3f7a1c', saat=1, frei=None, eltern=None, z=0.0):
    r = np.random.default_rng(saat); n = int((x1 - x0) * (y1 - y0) * dicht); X = r.uniform(x0, x1, n); Y = r.uniform(y0, y1, n)
    if frei is not None: m = ~frei(X, Y); X, Y = X[m], Y[m]
    n = len(X); H = h * r.uniform(.55, 1.25, n) * (1 + .25 * np.sin(X * 1.3) * np.sin(Y * 1.1)); N = Netz('erde'); N.k(stoff('erde' + c, c2, '#4a5a20', rau=.95, skala=1.2, beule=.5, bskala=8), x1 - x0, y1 - y0, .3, (x0 + x1) / 2, (y0 + y1) / 2, z - .15, .02); N.fertig(eltern)
    return viele('gras', halm(), rasenst(c, c2), np.stack([X, Y, np.full(n, z - .02)], 1), r.uniform(0, TAU, n), np.stack([H * .95 + .12, H, H], 1), r.uniform(-.25, .45, n), eltern)
def blatt(b=.32):
    p = [(0, 0, 0), (-b * .55, .35, .04), (b * .55, .35, .04), (0, .38, -.03), (-b * .5, .7, .05), (b * .5, .7, .05), (0, .72, 0), (0, 1.0, .0)]; return np.array(p), [(0, 2, 3), (0, 3, 1), (1, 3, 6), (1, 6, 4), (3, 2, 5), (3, 5, 6), (4, 6, 7), (6, 5, 7)]
def rindest(c='#7a5c40'): return stoff('rinde' + c, c, klar(c, .42), rau=.92, skala=2.2, streck=(1.6, 1.6, .35), menge=1.0, beule=1.0, bskala=5.5, bstreck=(1.6, 1.6, .28), schmutz=.3)
def klar(h, f): h = h.lstrip('#'); return '#' + ''.join(f'{max(0, min(255, int(int(h[i:i + 2], 16) * f))):02x}' for i in (0, 2, 4))
def baum(x, y, h=9.0, saat=1, blaetter=15000, laub='#5c9a2a', rinde='#7a5c40', bl=.30, kahl=0.0, z=0.0, ausladend=1.0, tief=3):
    """Baum mit gedrehtem Stamm und echten Ästen; Blätter an den Zweigen"""
    R = random.Random(saat); N = Netz('baum'); st = rindest(rinde); SP = []
    def ast(p, d, L, r, t):
        p = Vector(p); d = Vector(d).normalized(); pts = [p.copy()]; n = 9; q = p.copy()
        for i in range(n): d = (d + Vector((R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(-.35, .55))) * (.20 if t else .10)).normalized(); q = q + d * L / n; pts.append(q.copy())
        rad = [r * (1 - .62 * (i / n)) * (1 + .07 * math.sin(i * 2.1 + saat)) for i in range(n + 1)]
        if t == 0: rad[0] *= 1.75; rad[1] *= 1.18
        N.add(rohr([tuple(v) for v in pts], rad, 14 if t < 2 else 7, True, 1.0, (.3, .2, .9) if abs(d.z) < .8 else (0, 1, 0), 5 if t < 2 else 0, .10), st)
        if t >= tief - 1: SP.extend([(v, d) for v in pts[2:]])
        if t < tief:
            k = {0: 5, 1: 4, 2: 4}.get(t, 3)
            for i in range(k):
                w = R.uniform(.55, 1.0) if t == 0 else R.uniform(.35, 1.0); b = pts[min(n, int(w * n))]; a = R.uniform(0, TAU) if t else TAU * i / k + R.uniform(-.4, .4); s = Vector((math.cos(a), math.sin(a), R.uniform(.25, .75) if t == 0 else R.uniform(-.1, .7))); ast(b, (s * (1.0 if t == 0 else .9) * ausladend + d * .55), L * (R.uniform(.62, .8) if t == 0 else R.uniform(.5, .72)), r * (.50 if t == 0 else .52), t + 1)
    ast((x, y, z - .1), (R.uniform(-.12, .12), R.uniform(-.1, .1), 1), h * .48, h * .045, 0); o = N.fertig(winkel=85)
    if blaetter and not kahl:
        r = np.random.default_rng(saat); i = r.integers(0, len(SP), blaetter); P = np.array([tuple(v[0]) for v in SP])[i] + r.normal(0, h * .024, (blaetter, 3)); g = bl * r.uniform(.6, 1.25, blaetter)
        viele('laub', blatt(), stoff('laub' + laub, laub, klar(laub, .55), rau=.45, skala=.5, menge=.7, insel=.30, ton=.05, durch=.45, glanz=.4), P, r.uniform(0, TAU, blaetter), np.stack([g] * 3, 1), r.uniform(-1.2, .6, blaetter))
    return o
def busch(x, y, r0=.9, c='#4a8a2a', saat=1, n=1100, z=0.0, blueten=None):
    r = np.random.default_rng(saat); a = r.uniform(0, TAU, n); b = np.arccos(r.uniform(-.1, 1, n)); q = r0 * r.uniform(.55, 1.0, n) ** .5 * (1 + .12 * np.sin(5 * a)); P = np.stack([x + q * np.sin(b) * np.cos(a), y + q * np.sin(b) * np.sin(a), z + .1 + q * np.cos(b) * .95], 1); N = Netz('bk'); N.add(kugel(r0 * .72, r0 * .72, r0 * .68, 16), stoff('buschkern', '#1e3a14', rau=.95), (x, y, z + .2)); N.fertig()
    viele('busch', blatt(.5), stoff('laub' + c, c, klar(c, .55), rau=.45, skala=.6, menge=.7, insel=.30, ton=.05, durch=.4, glanz=.4), P, a - PI / 2, np.stack([.26 * r.uniform(.7, 1.3, n)] * 3, 1), r.uniform(-.9, .7, n))
    if blueten: m = max(8, n // 22); i = r.integers(0, n, m); N = Netz('bl'); [N.add(kugel(.085, .085, .06, 8), stoff('bluete' + blueten, blueten, rau=.6, insel=.1), tuple(P[j] * 1.0 + np.array([(P[j][0] - x) * .08, (P[j][1] - y) * .08, .06]))) for j in i]; N.fertig()
def huegel(x, y, rx, ry, h, c='#5a9430'): N = Netz('huegel'); N.add(kugel(rx, ry, h, 40), stoff('huegel' + c, c, klar(c, .65), rau=.95, skala=.6, menge=.8, beule=.6, bskala=5), (x, y, 0)); return N.fertig()
def laubboden(x0, x1, y0, y1, n=60, c='#c87a2a', saat=2, z=.05):
    r = np.random.default_rng(saat); return viele('fall', blatt(.5), stoff('fall' + c, c, klar(c, .6), rau=.7, insel=.3, ton=.06), np.stack([r.uniform(x0, x1, n), r.uniform(y0, y1, n), np.full(n, z)], 1), r.uniform(0, TAU, n), np.stack([.24 * r.uniform(.6, 1.2, n)] * 3, 1), r.uniform(-.25, .1, n))
