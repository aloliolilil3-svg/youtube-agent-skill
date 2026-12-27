"""Riesen-Tiere und Wüste: Ameisenlöwe, Ameise, Dinosaurier, Riesenfisch, Sandtrichter, Kaktus, Sandwurf."""
from kern import *
from natur import klar
from bauten import holz, metall, gold, stein, haus, laterne
from figur import tuch
import random as _r
def gruppe(fn, eltern=None, pos=(0, 0, 0), gr=1.0, rot=(0, 0, 0)):
    """Alles, was fn() baut, unter einen Punkt hängen (verschieben, drehen, verkleinern)"""
    vor = set(bpy.data.objects); fn(); W = punkt('gruppe', eltern, pos); W.rotation_euler = rot; W.scale = (gr,) * 3
    for o in set(bpy.data.objects) - vor:
        if o is not W and o.parent is None: o.parent = W
    return W
def sandst(c='#e6b468'): return stoff('sand' + c, c, klar(c, .80), rau=.97, skala=.35, menge=.7, beule=.55, bskala=9, bstreck=(1, 1, 1), flaum=.12)
def rausch2(x, y, saat=0):
    return (np.sin(x * .31 + saat) * np.cos(y * .27 + 2 * saat) + .5 * np.sin(x * .71 + y * .43 + saat * 3) + .28 * np.sin(1.7 * x - 1.1 * y + saat) + .12 * np.sin(3.9 * x + 3.1 * y)) / 1.9
class Trichter:
    """Sandtrichter um (0,0): Rand-Radius R, Tiefe T; hoehe(x,y) gibt die Bodenhöhe"""
    def __init__(s, R=26.0, T=19.0, aussen=90.0, n=260, c='#e6b468', wellen=.35, boden=2.2):
        s.R, s.T, s.w, s.b = R, T, wellen, boden; t = np.linspace(-1, 1, n); t = np.sign(t) * (np.abs(t) ** 1.9) * aussen; X, Y = np.meshgrid(t, t); Z = s.h(X, Y); P = np.stack([X.ravel(), Y.ravel(), Z.ravel()], 1); i = np.arange((n - 1) * (n - 1)); a = (i // (n - 1)) * n + i % (n - 1); F = [tuple(q) for q in np.stack([a, a + 1, a + n + 1, a + n], 1)]; N = Netz('sandboden'); N.add((P, F), sandst(c)); s.o = N.fertig(None, gewicht=False, winkel=180)
    def h(s, x, y):
        r = np.sqrt(np.asarray(x, float) ** 2 + np.asarray(y, float) ** 2); q = np.clip((s.R - r) / (s.R - s.b), 0, 1); q = q - .06 * np.sin(q * PI) ; rand = 1.1 * np.exp(-((r - s.R - .6) / 2.0) ** 2); d = rausch2(x, y); return -s.T * q + rand + s.w * d * np.clip(r / s.R, .25, 1) + np.clip((r - s.R - 8) / 30, 0, 1) * 3.2 * rausch2(x * .4, y * .4, 2)
    def hoehe(s, x, y): return float(s.h(x, y))
    def neigung(s): return math.atan2(s.T, s.R - s.b)
def kaktus(x, y, z=0, h=4.0, saat=1, bl='#f04a8a'):
    R = _r.Random(saat); N = Netz('kaktus'); g = stoff('kaktus', '#4f8f3a', '#2f6a2c', rau=.7, skala=2, menge=.5, beule=.2, bskala=12); st = stoff('stachel', '#f6ecc8', rau=.6); N.add(rohr([(0, 0, 0), (0, 0, h * .5), (0, 0, h)], [.42, .48, .30], 22, True, 1, (0, 1, 0), 9, .13), g); N.add(kugel(.33, .33, .26, 18), g, (0, 0, h))
    for v, z0 in ((1, .42), (-1, .56)): b = R.uniform(.7, .95); N.add(rohr([(0, 0, h * z0), (v * b * .8, 0, h * z0 + .05), (v * b, 0, h * z0 + .45), (v * b, 0, h * (z0 + .32))], [.26, .28, .28, .20], 16, True, 1, (0, 1, 0), 7, .12), g); N.add(kugel(.21, .21, .18, 14), g, (v * b, 0, h * (z0 + .32)))
    [N.add(kugel(.10, .10, .09, 10), stoff('kbl' + bl, bl, rau=.5), (.15 * math.cos(a), .15 * math.sin(a), h + .24)) for a in np.linspace(0, TAU, 6)[:-1]]; [N.add(walze(.012, .22, 5), st, (.44 * math.cos(a) * 1.05, .44 * math.sin(a) * 1.05, R.uniform(.3, h)), (0, PI / 2, a)) for a in [R.random() * TAU for _ in range(46)]]; return N.fertig(None, (x, y, z), (0, 0, R.random() * 3))
def fels(x, y, z=0, r=1.4, saat=1, c='#b0784a'):
    R = _r.Random(saat); N = Netz('fels'); s = stoff('fels' + c, c, klar(c, .62), rau=.95, skala=.9, menge=.9, beule=.9, bskala=4, insel=.1)
    for i in range(4): a = R.random() * TAU; q = R.uniform(.45, 1) * r; N.add(kasten(q * 1.6, q * 1.3, q * 1.2, q * .28, 4), s, (r * .7 * math.cos(a) * (i > 0), r * .7 * math.sin(a) * (i > 0), q * .35), (R.uniform(-.3, .3), R.uniform(-.3, .3), R.random() * 3))
    return N.fertig(None, (x, y, z), winkel=60)
class Loewe:
    """Ameisenlöwe, Länge etwa 11, Kopf nach -Y. Himbeerrosa, goldene Zangen, Rückspiegel, Rundumleuchte. teile: w, kopf, zL, zR (Zangen), beine[6], augen"""
    def __init__(s, c='#d8447a', stadt=False, gr=1.0, nurkopf=False):
        p = stoff('panzer' + c, c, klar(c, .62), rau=.62, skala=.9, menge=.8, beule=.5, bskala=9, flaum=.35, haut=.1); p2 = stoff('panzer2' + c, klar(c, .72), klar(c, .45), rau=.6, skala=1.2, menge=.7, beule=.5, bskala=8, flaum=.3); g = stoff('zange', '#e8a428', '#a8661a', rau=.22, metall=.65, skala=1.2, menge=.6, lack=.5); haar = stoff('borste', '#5a1c34', rau=.7); s.w = punkt('loewe'); s.w.scale = (gr,) * 3; R = _r.Random(3)
        def borsten(eltern, L):
            N = Netz('borsten')
            for q, n, l in L: n = np.array(n) / np.linalg.norm(n); a = Vector(n).to_track_quat('Z', 'Y').to_matrix(); N.add(dreh([(0, -.05), (.035, -.05), (.026, l * .5), (0, l)], 5), haar, q, np.array(a) @ dr(R.uniform(-.35, .35), R.uniform(-.35, .35), 0))
            N.fertig(eltern, gewicht=False)
        if not nurkopf:
            s.leib = punkt('leib', s.w, (0, 1.2, 1.9)); N = Netz('leib'); L = []
            for i in range(8):
                t = i / 7; y = 4.9 * t; b = 2.75 * math.sin(PI * (.27 + .70 * t)) ** .85; h = b * .66; N.add(kugel(b, .78, h, 40), p if i % 2 == 0 else p2, (0, y, .1 - .25 * t))
                for k in range(26): a = R.uniform(-.35, PI + .35); L.append(((b * math.cos(a) * .97, y + R.uniform(-.3, .3), .1 - .25 * t + h * math.sin(a) * .97), (math.cos(a) / b, .1, math.sin(a) / h), R.uniform(.35, .7)))
            N.add(kugel(1.7, 1.2, 1.05, 32), p2, (0, -1.0, .1)); N.fertig(s.leib, winkel=60); borsten(s.leib, L); s.beine = []
            for v in (-1, 1):
                for i, (y, l) in enumerate(((-1.5, 1.0), (-.6, 1.1), (.5, 1.25))): b = punkt('bein', s.w, (v * 1.2, 1.2 + y, 1.75)); N = Netz('bein'); N.add(rohr([(0, 0, 0), (v * 1.5 * l, -.1 + .35 * (i - 1), .75), (v * 2.5 * l, .7 * (i - 1), -.4), (v * 3.0 * l, .9 * (i - 1), -1.75)], [.34, .28, .20, .10], 14), p2); N.add(kugel(.33, .33, .33, 16), p, (v * 1.5 * l, -.1 + .35 * (i - 1), .75)); N.fertig(b); s.beine.append(b)
        s.kopf = punkt('lkopf', s.w, (0, -.9, 1.9)); N = Netz('lkopf'); N.add(kasten(2.7, 2.2, 1.35, .48, 7), p, (0, -1.1, .15)); N.add(kasten(1.9, .9, .8, .3, 6), p2, (0, -2.0, -.05)); N.add(kugel(1.0, .8, .62, 28), p2, (0, .1, .05)); mund = stoff('mund', '#4a0f22', rau=.5); N.add(rohr([(-.52, -2.40, -.10), (-.2, -2.48, -.27), (.2, -2.48, -.27), (.52, -2.40, -.10)], .055, 10), mund); L = []
        for k in range(70): a = R.uniform(0, PI); x, y = 1.25 * math.cos(a), R.uniform(-1.9, -.2); L.append(((x, y, .15 + .62 * math.sin(a) ** .4), (x * .6, 0, 1), R.uniform(.2, .42)))
        N.fertig(s.kopf, winkel=60); borsten(s.kopf, L); s.augen = []; weiss = stoff('augweiss', '#fbf8f0', rau=.12, lack=.8); iris = stoff('augiris', '#3a8a5a', '#1f5a3a', rau=.1, lack=1); sw = stoff('augschwarz', '#0a0708', rau=.06, lack=1); s.lider = []
        for v in (-1, 1):
            A = punkt('auge', s.kopf, (v * .78, -1.75, .86)); N = Netz('auge'); N.add(kugel(.47, .47, .47, 32), weiss); N.fertig(A); B = punkt('blick', A); N = Netz('iris'); N.add(kugel(.30, .11, .30, 26), iris, (0, -.41, 0)); N.add(kugel(.17, .08, .17, 22), sw, (0, -.47, 0)); N.add(kugel(.06, .03, .06, 12), leuchte('augglanz', '#ffffff', 1.4), (-.09, -.535, .10)); N.fertig(B); s.augen.append(B); D = punkt('lid', A); N = Netz('lid'); q = kugel(.50, .50, .50, 28); N.add(q, p2); o = N.fertig(D); me = o.data; import bmesh; bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.delete(bm, geom=[f for f in bm.verts if f.co.z < -.02], context='VERTS'); bm.to_mesh(me); bm.free(); s.lider.append(D); D.rotation_euler = (-.5, 0, 0)
        s.zangen = []
        for v in (-1, 1):
            Z = punkt('zange', s.kopf, (v * .85, -2.05, -.1)); N = Netz('zange'); B = [(0, .2, 0), (v * .75, -.7, .02), (v * .95, -1.8, .05), (v * .45, -2.8, .1), (-v * .25, -3.25, .14)]; N.add(rohr([tuple(np.array(B[0]) * (1 - t) ** 4 + 4 * np.array(B[1]) * t * (1 - t) ** 3 + 6 * np.array(B[2]) * t * t * (1 - t) ** 2 + 4 * np.array(B[3]) * t ** 3 * (1 - t) + np.array(B[4]) * t ** 4) for t in np.linspace(0, 1, 26)], [.34 * (1 - .92 * t ** 1.6) + .015 for t in np.linspace(0, 1, 26)], 18, True, .8), g)
            for t in (.42, .56, .70): q = np.array(B[0]) * (1 - t) ** 4 + 4 * np.array(B[1]) * t * (1 - t) ** 3 + 6 * np.array(B[2]) * t * t * (1 - t) ** 2 + 4 * np.array(B[3]) * t ** 3 * (1 - t) + np.array(B[4]) * t ** 4; N.add(dreh([(0, -.1), (.13, -.1), (.08, .2), (0, .5)], 12), g, tuple(q), (0, -v * PI / 2, 0))
            N.fertig(Z, winkel=60); s.zangen.append(Z)
        s.blick(0, 0)
        if not nurkopf: s._auto()
        if stadt: s._stadt()
    def _auto(s):
        """Rückspiegel und Rundumleuchte: er fährt ja nur rückwärts"""
        for v in (-1, 1): N = Netz('spiegel'); N.add(rohr([(v * 1.2, -.9, .4), (v * 2.0, -1.0, .9), (v * 2.15, -1.0, 1.15)], .07, 10), metall('#2a2c34')); N.k(stoff('spiegelrot', '#2a9ab0', rau=.25, lack=.8), .95, .38, .68, v * 2.45, -.95, 1.35, .16, (0, 0, v * .18), seg=5); N.k(stoff('spiegelglas', '#dfeaf2', rau=.03, metall=1), .78, .06, .52, v * 2.45, -1.15, 1.35, .1, (0, 0, v * .18), seg=4); N.fertig(s.kopf)
        N = Netz('leuchte'); N.add(walze(.36, .16, 28, rk=.04), metall('#2a2c34'), (0, 0, 0)); N.add(dreh([(.30, .08), (.30, .40), (.2, .56), (0, .60)], 28), leuchte('rundum', '#ff8a1a', 5)); s.leuchte = punkt('rund', s.leib, (0, 4.0, 1.05)); N.fertig(s.leuchte)
    def fluegel(s):
        """Vier lange, zarte Flügel mit Adern (erwachsener Ameisenlöwe)"""
        h = stoff('fluegelhaut', '#f7e3ef', '#ffc2dc', rau=.25, skala=.5, menge=.6, lack=.5, durch=.55); a = stoff('ader', '#a02c58', rau=.5); s.fl = []
        for v in (-1, 1):
            for i, (y, L, b) in enumerate(((-.4, 9.5, 1.5), (.9, 8.2, 1.35))):
                W = punkt('fluegel', s.leib, (v * .9, y, 1.35)); W['i'] = i; N = Netz('fluegel'); t = np.linspace(0, 1, 26); o = [(v * L * q, 0, b * (.25 + .85 * math.sin(PI * min(1, q * .92 + .04)) ** .6 * q ** .35)) for q in t]; u = [(v * L * q, 0, -b * (.12 + .75 * math.sin(PI * min(1, q * .92 + .04)) ** .8 * q ** .5)) for q in t]; U = [(p[0], p[2]) for p in u] + [(p[0], p[2]) for p in o[::-1]]; U = U if v > 0 else U[::-1]; N.add(prisma(U, .035), h, (0, 0, 0), (-PI / 2, 0, 0)); dreh_ = lambda P: [(x, z, 0) for x, _, z in P]
                N.add(rohr(dreh_(o), .075, 6), a); N.add(rohr(dreh_(u), .05, 6), a); N.add(rohr([(0, 0, 0), (v * L * .5, .1, .0), (v * L * .97, .1, 0)], .06, 6), a)
                for k in range(3, 24, 2): N.add(rohr([(o[k][0], o[k][2], 0), (o[k][0] + v * .25, .1, 0), (u[k][0], u[k][2], 0)], .025, 5), a)
                for k in (19, 21): N.add(kugel(.32, .22, .05, 12), a, (o[k][0], o[k][2] - .35, 0))
                N.fertig(W, winkel=30); s.fl.append((v, i, W))
        return s
    def schlag(s, T, tempo=16.0, weit=.55, zu=0.0):
        """Flügelschlag; zu=1: nach hinten angelegt"""
        for v, i, W in s.fl: q = weit * math.sin(T * tempo + i * 1.1) * (1 - zu) + .12; W.rotation_euler = (0, -v * (q + .25 * zu), v * ((.22 if i == 0 else -.28) * (1 - zu) + 1.25 * zu))
    def _stadt(s):
        """Kleine Stadt auf dem Rücken"""
        F = ['#e9b65c', '#5aa0a8', '#e8e0c8', '#d9785a', '#8ab070', '#f0c8a0']; R = _r.Random(8)
        for i, (x, y, z, d) in enumerate([(-1.35, .5, 1.25, .5), (0, .2, 1.45, 0), (1.35, .6, 1.25, -.5), (-.85, 2.0, 1.72, .4), (.8, 2.1, 1.72, -.3), (0, 3.2, 1.5, .1)]):
            gruppe(lambda: haus(0, 0, 7.5, 6, 5.0, 3.6, F[i], ['#a84a2c', '#4a4a5a', '#8a3a5a'][i % 3], tuerx=1.4, fensterl=[(-1.6, 2.8, 1.8, 2.2)]), s.leib, (x, y, z - .12), .155, (0, 0, d + PI))
    def blick(s, x=0.0, z=0.0, lid=.25):
        for B in s.augen: B.rotation_euler = (z * .5, 0, x * .6)
        for D in s.lider: D.rotation_euler = (lerp(-1.15, .75, lid), 0, 0)
    def zange(s, auf):
        for v, Z in zip((-1, 1), s.zangen): Z.rotation_euler = (0, 0, v * (-.18 + .62 * auf) * 1.0)
    def pose(s, x=0, y=0, z=0, dreh=0.0, T=0.0, lauf=0.0, kopf=(0, 0, 0), auf=.3, zitter=0.0):
        w = zitter * math.sin(T * 47); s.w.location = (x + .06 * w, y, z + .08 * abs(math.sin(T * 9)) * lauf); s.w.rotation_euler = (.02 * w, .025 * math.sin(T * 9) * lauf + .02 * w, dreh); s.kopf.rotation_euler = (kopf[0], kopf[2], kopf[1]); s.zange(auf)
        for i, b in enumerate(getattr(s, 'beine', [])): q = math.sin(T * 14 + (PI if i in (0, 2, 4) else 0)) * lauf; b.rotation_euler = (0, .16 * max(0, q) * (1 if i > 2 else -1) * -1, .28 * math.cos(T * 14 + (PI if i in (0, 2, 4) else 0)) * lauf)
class Ameise:
    """Aufrechte Block-Ameise, Höhe etwa 3,4, Blick -Y"""
    def __init__(s, c='#8a2f22', gr=1.0, hut=None):
        m = stoff('ameise' + c, c, klar(c, .6), rau=.35, skala=1.5, menge=.6, lack=.35, beule=.12, bskala=20); d = stoff('ameised', '#2a1410', rau=.4, lack=.3); w = stoff('augweiss', '#fbf8f0', rau=.12, lack=.8); sw = stoff('augschwarz', '#0a0708', rau=.06, lack=1); s.w = punkt('ameise'); s.w.scale = (gr,) * 3; N = Netz('am'); N.add(kugel(.62, .72, .95, 28), m, (0, .35, .95), (.35, 0, 0)); N.k(m, .85, .7, .95, 0, 0, 1.9, .28, seg=5)
        for v in (-1, 1): N.add(rohr([(v * .28, 0, 1.1), (v * .42, -.05, .55), (v * .38, -.1, .12)], [.14, .12, .10], 10), d); N.add(kugel(.2, .32, .12, 14), d, (v * .38, -.22, .10))
        N.fertig(s.w); s.arme = []
        for v in (-1, 1):
            A = punkt('aarm', s.w, (v * .42, 0, 2.15)); N = Netz('aarm'); N.add(rohr([(0, 0, 0), (v * .35, -.05, -.35), (v * .30, -.2, -.85)], [.12, .11, .10], 10), d); N.add(kugel(.15, .15, .15, 12), d, (v * .30, -.2, -.9)); N.fertig(A); s.arme.append(A)
        s.kopf = punkt('akopf', s.w, (0, 0, 2.4)); N = Netz('akopf'); N.k(m, 1.15, 1.0, .95, 0, -.05, .5, .3, seg=6)
        for v in (-1, 1): N.add(kugel(.27, .16, .31, 22), w, (v * .30, -.52, .62)); N.add(kugel(.13, .08, .17, 16), sw, (v * .28, -.65, .62)); N.add(rohr([(v * .25, -.1, .92), (v * .38, -.2, 1.35), (v * .62, -.45, 1.55)], [.05, .045, .06], 8), d)
        N.add(rohr([(-.24, -.555, .26), (0, -.58, .18), (.24, -.555, .26)], .035, 8), sw)
        if hut: N.add(dreh([(0, 1.45), (.36, 1.4), (.42, .95), (.72, .92), (.72, .86), (0, .86)], 28), tuch(hut), (0, 0, .06))
        N.fertig(s.kopf)
    def pose(s, x, y, z=0, dreh=0.0, T=0.0, arme=0.0, hoch=0.0, kopf=(0, 0, 0), kipp=0.0):
        s.w.location = (x, y, z + hoch); s.w.rotation_euler = (kipp, 0, dreh); s.kopf.rotation_euler = kopf; [setattr(A, 'rotation_euler', (-arme * 2.6 + .1 * math.sin(T * 9 + i), 0, 0)) for i, A in enumerate(s.arme)]
class Sandwurf:
    """Klumpen aus Sandkörnern, die als Bogen fliegen"""
    def __init__(s, n=22, saat=1, gr=1.0):
        R = np.random.default_rng(saat); s.K = []; st = sandst('#e2ac5c'); s.R = R.random((n, 6)); s.w = punkt('sandwurf')
        for i in range(n): k = 26; o = viele('korn', kasten(.12, .11, .10, .03, 1), st, R.normal(0, .55, (k, 3)) * gr, R.random(k) * 6, gr * R.uniform(.5, 1.9, k)); p = punkt('klumpen', s.w); o.parent = p; s.K.append(p)
    def pose(s, t, von, nach, hoehe=6.0, dauer=.9, streu=2.5):
        """t ab Wurf; fliegt von -> nach"""
        zeig = t >= -.02
        for p, r in zip(s.K, s.R):
            q = (t - r[0] * .22) / (dauer * (.8 + .4 * r[1])); q = max(0, q); a = np.array(von, float); b = np.array(nach, float) + (r[2:5] - .5) * 2 * streu; x = a + (b - a) * q; x[2] += 4 * hoehe * q * (1 - q) * (.7 + .6 * r[5]); p.location = x if zeig and q > 0 else (0, 0, -300); p.rotation_euler = (q * 6 * r[2], q * 5 * r[3], q * 4); p.scale = (.55 + .9 * min(q, 1.4),) * 3
class Dino:
    """Block-Dinosaurier auf zwei Beinen, Höhe etwa 8, Blick -Y. maul 0..1 = offen"""
    def __init__(s, c='#35a88c', c2='#f08c2a', bauch='#f6e4ae', gr=1.0):
        f = stoff('dhaut' + c, c, klar(c, .68), rau=.62, skala=.9, menge=.8, beule=.5, bart='voronoi', bskala=5.5, haut=.12, flaum=.15); f2 = stoff('dfleck' + c2, c2, klar(c2, .75), rau=.6, skala=1.4, menge=.6, beule=.4, bart='voronoi', bskala=5.5); b = stoff('dbauch' + bauch, bauch, klar(bauch, .82), rau=.65, skala=1.2, menge=.6, beule=.4, bskala=4, haut=.15); z = stoff('dzahn', '#fbf6e6', rau=.25, lack=.4); sw = stoff('augschwarz', '#0a0708', rau=.06, lack=1); w = stoff('augweiss', '#fbf8f0', rau=.12, lack=.8); rot = stoff('dmaul', '#b8283a', rau=.45, haut=.2)
        s.w = punkt('dino'); s.w.scale = (gr,) * 3; s.leib = punkt('dleib', s.w, (0, .9, 3.7)); N = Netz('dleib'); N.k(f, 2.9, 4.0, 2.9, 0, .1, .1, .75, (.18, 0, 0), 6); N.k(b, 2.2, 3.3, 2.5, 0, -.35, -.20, .7, (.30, 0, 0), 6); N.k(f, 2.1, 1.8, 2.5, 0, -1.55, 1.3, .6, (.35, 0, 0), 6); N.k(b, 1.55, 1.3, 2.3, 0, -1.95, 1.05, .5, (.35, 0, 0), 5)
        for i, (y, h, g_) in enumerate(((-1.05, 2.75, .62), (-.2, 1.95, .75), (.7, 1.75, .78), (1.6, 1.4, .66))): N.add(prisma([(-g_ * .75, -.2), (g_ * .75, -.2), (.1, g_ * 1.15), (-.1, g_ * 1.15)], .34), f2, (0, y, h), (-.12 * i, 0, PI / 2), glatt=False)
        for v in (-1, 1): [N.k(f2, .16, .75 - .1 * i, .42, v * 1.42, -.6 + 1.0 * i, .9 - .15 * i, .07, (.5, 0, 0)) for i in range(3)]
        N.fertig(s.leib, winkel=60); s.kopf = punkt('dkopf', s.leib, (0, -1.95, 2.55)); N = Netz('dkopf'); N.k(f, 2.35, 1.9, 1.75, 0, -.35, .75, .5, seg=6); N.k(f, 1.95, 2.0, 1.05, 0, -1.7, .58, .42, seg=6); N.k(rot, 1.6, 2.3, .2, 0, -1.4, .10, .08)
        for v in (-1, 1):
            N.add(kugel(.50, .38, .54, 28), w, (v * .62, -1.12, 1.42)); N.add(kugel(.25, .16, .30, 22), sw, (v * .56, -1.44, 1.42)); N.add(kugel(.075, .05, .075, 10), leuchte('augglanz', '#ffffff', 1.4), (v * .56 - .08, -1.60, 1.54)); N.k(f, 1.15, .5, .24, v * .62, -1.24, 1.84, .1, (0, v * -.18, 0)); N.add(kugel(.13, .08, .10, 12), sw, (v * .42, -2.68, .88))
            for i in range(5): N.add(dreh([(0, -.34), (.13, .02), (0, .04)], 8), z, (v * .80, -2.35 + .42 * i, .10))
        for x in (-.55, -.18, .18, .55): N.add(dreh([(0, -.36), (.13, .02), (0, .04)], 8), z, (x, -2.55, .12))
        N.fertig(s.kopf, winkel=60); s.maul = punkt('dmaul', s.kopf, (0, -.35, .05)); N = Netz('dmaul'); N.k(f, 1.85, 2.35, .52, 0, -1.05, -.22, .22, seg=5); N.k(rot, 1.5, 2.1, .16, 0, -1.02, .03, .06); N.add(kugel(.48, .85, .16, 20), stoff('zunge', '#f07a8a', rau=.4, haut=.2), (0, -1.2, .12))
        for v in (-1, 1): [N.add(dreh([(0, .30), (.11, -.02), (0, -.04)], 8), z, (v * .74, -2.0 + .44 * i, .05)) for i in range(4)]
        for x in (-.4, 0, .4): N.add(dreh([(0, .30), (.11, -.02), (0, -.04)], 8), z, (x, -2.12, .05))
        N.fertig(s.maul, winkel=60); s.arme = []; s.beine = []; s.schwanz = []
        for v in (-1, 1):
            a = punkt('darm', s.leib, (v * 1.15, -2.15, .55)); N = Netz('darm'); N.k(f, .42, .5, .95, 0, -.05, -.38, .16, (-.3, 0, 0), 4); N.k(f, .38, .8, .36, 0, -.45, -.85, .13, seg=4); [N.add(dreh([(0, -.22), (.08, .02), (0, .03)], 7), z, (x, -.88, -.88), (-1.2, 0, 0)) for x in (-.1, .1)]; N.fertig(a, winkel=60); s.arme.append(a)
            g_ = punkt('dbein', s.w, (v * 1.35, 1.1, 3.3)); N = Netz('dbein'); N.k(f, 1.25, 2.0, 2.2, 0, 0, -.55, .5, (-.2, 0, 0), 5); N.k(f, .85, .95, 1.7, 0, .15, -2.0, .28, seg=4); N.k(f, 1.3, 2.0, .62, 0, -.45, -3.0, .24, seg=4); [N.add(dreh([(0, -.42), (.17, .05), (0, .08)], 9), z, (x, -1.42, -3.08), (-1.35, 0, 0)) for x in (-.4, 0, .4)]; N.fertig(g_, winkel=60); s.beine.append(g_)
        e = s.leib; p = (0, 1.8, .0)
        for i, (b_, L) in enumerate(((2.0, 1.7), (1.5, 1.6), (1.0, 1.5), (.55, 1.4))): q = punkt('dschw', e, p); N = Netz('dschw'); N.k(f, b_, L + .5, b_ * .95, 0, L / 2 - .1, 0, min(.4, b_ * .3), seg=4); N.add(prisma([(-.4 + .06 * i, 0), (.4 - .06 * i, 0), (.06, .62 - .1 * i), (-.06, .62 - .1 * i)], .26), f2, (0, L / 2, b_ * .42), (0, 0, PI / 2), glatt=False); N.fertig(q, winkel=60); s.schwanz.append(q); e = q; p = (0, L, 0)
    def pose(s, x, y, z=0, dreh=0.0, T=0.0, lauf=0.0, kopf=(0, 0, 0), maul=0.0, hoch=0.0, beug=0.0):
        q = T * 9; s.w.location = (x, y, z + hoch + .22 * abs(math.sin(q)) * lauf); s.w.rotation_euler = (0, .05 * math.sin(q) * lauf, dreh); s.leib.rotation_euler = (beug + .03 * math.sin(T * 2.2), 0, .05 * math.sin(q) * lauf); s.kopf.rotation_euler = (kopf[0] - beug * .6, kopf[2], kopf[1]); s.maul.rotation_euler = (.75 * maul, 0, 0)
        for i, b in enumerate(s.beine): b.rotation_euler = (.55 * math.sin(q + PI * i) * lauf, 0, 0)
        for i, a in enumerate(s.arme): a.rotation_euler = (.35 * math.sin(T * 7 + i * 1.5), 0, 0)
        for i, a in enumerate(s.schwanz): a.rotation_euler = ((.16 if i else -.18), 0, .24 * math.sin(T * 3.2 - i * .8))
class Fisch:
    """Riesiger Block-Fisch, Länge etwa 9 (bei gr 1), Kopf nach +X, Seite zur Kamera. pose: kipp = Zappeln"""
    def __init__(s, c='#5a8ad8', c2='#f2f0e4', gr=1.0):
        f = stoff('schuppe' + c, c, klar(c, .7), rau=.32, skala=1.3, menge=.7, beule=.55, bart='voronoi', bskala=4.5, lack=.6); b = stoff('fbauch', c2, klar(c2, .85), rau=.35, lack=.5, beule=.4, bart='voronoi', bskala=4.5); fl = stoff('flosse', '#f0a030', '#c86a1a', rau=.5, skala=2, streck=(6, 1, 1), menge=.7, durch=.2); sw = stoff('augschwarz', '#0a0708', rau=.06, lack=1); w = stoff('augweiss', '#fbf8f0', rau=.12, lack=.8); s.w = punkt('fisch'); s.w.scale = (gr,) * 3; s.leib = punkt('fleib', s.w); N = Netz('fleib'); N.k(f, 4.6, 1.9, 3.1, .3, 0, 0, .85, seg=7); N.k(b, 4.2, 1.6, 1.4, .3, 0, -.98, .6, seg=6); N.k(f, 2.4, 1.75, 2.5, 2.4, 0, -.05, .8, seg=7); N.k(b, .55, 1.35, 1.0, 3.6, 0, -.35, .25, seg=5); N.k(stoff('fmund', '#5a1c2a', rau=.6), .3, 1.0, .5, 3.80, 0, -.32, .12)
        N.add(prisma([(-1.8, 0), (1.3, 0), (.5, 1.25), (-1.5, 1.6)], .3), fl, (.1, 0, 1.4), glatt=False)
        for v in (-1, 1): N.add(kugel(.48, .30, .48, 26), w, (2.55, v * .80, .55)); N.add(kugel(.25, .16, .27, 20), sw, (2.62, v * 1.02, .55)); N.add(kugel(.08, .05, .08, 10), leuchte('augglanz', '#ffffff', 1.4), (2.54, v * 1.16, .68)); N.add(prisma([(0, 0), (-1.4, -.75), (-1.5, .1), (-.3, .5)], .16), fl, (1.0, v * 1.02, -.3), (.0, 0, v * .25), glatt=False)
        N.fertig(s.leib, winkel=60); s.heck = punkt('fheck', s.w, (-1.7, 0, 0)); N = Netz('fheck'); N.k(f, 1.9, 1.2, 1.7, -.6, 0, 0, .5, seg=6); N.add(prisma([(-1.2, 0), (-3.0, -1.7), (-2.6, 0), (-3.0, 1.7)][::1], .32), fl, (0, 0, 0), glatt=False); N.fertig(s.heck, winkel=60)
    def pose(s, x, y, z, dreh=0.0, T=0.0, zappel=0.0, kipp=0.0, liegt=0.0): s.w.location = (x, y, z); s.w.rotation_euler = (liegt, kipp + .16 * zappel * math.sin(T * 13), dreh); s.heck.rotation_euler = (0, .35 * zappel * math.sin(T * 13 + 1), .45 * zappel * math.sin(T * 13))
