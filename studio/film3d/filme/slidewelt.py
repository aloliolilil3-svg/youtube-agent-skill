"""Welt für die Rutsche (477): Orte, Figuren, Helfer."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from kern import *; from figur import Figur, tuch; from natur import *; from bauten import *; from sachen import *; from tiere import *; from spiel import *; from film import Einst, Zeit, rechne_film
import random as _r
class S_: E = []; Z = None; shot = None
def los(zeiten):
    S_.Z = Z = Zeit(zeiten)
    def shot(ort, von, *an, start=None):
        def w(f):
            def st(D):
                BODEN[0] = D.get('G'); D['_von'] = Z(von) if isinstance(von, str) else von; nur(D['dinge'], *[y for a in an for y in (D[a] if isinstance(D[a], list) else [D[a]])]); (start(D) if start else None)
            S_.E.append(Einst(f.__name__, Z(von) if isinstance(von, str) else von, ort, f, st)); return f
        return w
    S_.shot = shot
def nilo(): return Figur('nilo', '#c98a5e', ('locken', '#2a1a14'), dict(iris='#5a3a1a', gross=True), dict(art='shirt', c='#f6f0e0', motiv='streifen', mc='#e8502e', aermel='kurz'), dict(c='#2f7f92', art='stoff', kurz=True), dict(c='#f2b632', sohle='#ffffff'), gr=.88, saat=5)
def opa(): return Figur('opas', '#c98a5e', ('kurz', '#ece8e0'), dict(iris='#4a3018', alt=True, braue='#d8d2c6'), dict(art='weste', c='#2f5a8a', c2='#fbf4e4', aermel='gerollt', ca='#fbf4e4'), dict(c='#7a5a3a', art='stoff', guertel='#3a2010'), dict(c='#5a3420', art='leder', sohle='#2a1810', senkel='#e8c890'), extra=[('schnauzer', '#f0ece4'), ('fliege', '#e8702a')], saat=6)
def lia(): return Figur('lia', '#c98a5e', ('bob', '#4a2418'), dict(iris='#3a6a8a', wimpern=True), dict(art='kleid', c='#f06a8a', c2='#fff4e0'), dict(c='#ffffff'), dict(c='#fff4e0', sohle='#e8b0c0'), extra=[('blume', '#ffffff')], gr=.9, saat=7)
def ben(): return Figur('benw', '#e8b48a', ('scheitel', '#a85a2a'), dict(iris='#2a5a3a'), dict(art='hemd', c='#5a9a5a'), dict(c='#3a3a5a'), dict(c='#3a2a24', art='leder', sohle='#1a1210', senkel='#8a7a6a'), saat=8)
def oma(): return Figur('omas', '#d89a70', ('dutt', '#e6e2de'), dict(iris='#4a7ab0', alt=True, wimpern=True, blush=.5, braue='#c8c0b8'), dict(art='kleid', c='#e8a02a', c2='#fff4e0'), dict(c='#ffffff'), dict(c='#a84a2a', sohle='#4a2010'), extra=[('brille', '#d83a5a'), 'kette'], gr=.96, saat=9)
def licht(): himmel('tag', .8); sonne(4.8, '#ffdfae', von=(-8, -6, 8.5))
def rutsch(D, F, a, r, au, T, blick=(0, 0), arme=2.7, um=True, neig=None):
    """sitzend den Hang runter; um=True: schaut nach außen (rutscht rückwärts), False: schaut zur Mitte"""
    x, y = r * math.cos(a), r * math.sin(a); hocke(F, x, y, a + PI / 2 + (0 if um else PI), 1.08, au, aL=(arme + .25 * math.sin(T * 17), .35), aR=(arme + .25 * math.cos(T * 19), .35), blick=blick, kopf=(.05 * math.sin(T * 13), 0, .1 * math.sin(T * 11))); F.w.location.z = D['G'].hoehe(x, y) + F.gr * .55 - 1.3; F.w.rotation_euler = ((-.32 if um else .12) if neig is None else neig, .06 * math.sin(T * 12), F.w.rotation_euler[2])
def stell(D, x, y, d, T, lauf, auf=.3, kopf=(0, 0, 0)): D['loewe'].pose(x, y, D['G'].hoehe(x, y), d, T, lauf, kopf, auf)
def reihe(i): return (0, -39 - 2.7 * i) if i < 7 else (-(i - 6) * 2.3, -57.5 - 1.3 * math.sin((i - 6) * .5) * 2 - (i - 6) * 1.1)
def linie(q):
    """Gesicht aus einem Strich: Weg des Riesen; q 0..6.28 -> x, y, Richtung"""
    f = lambda u: ((9.0 + 1.6 * math.cos(3 * u)) * math.cos(u - 1.57), (8.0 + 1.6 * math.cos(3 * u)) * math.sin(u - 1.57) - 19); a, b = f(q - .01), f(q + .01); p = f(q); return p[0], p[1], math.atan2(b[1] - a[1], b[0] - a[0]) + PI / 2
def wueste():
    licht(); G = Trichter(9, 6, 130, 320); D = dict(G=G); D['loewe'] = Loewe(stadt=True); [kaktus(x, y, G.hoehe(x, y) - .1, h, i) for i, (x, y, h) in enumerate(((-13, -8, 4.6), (13, -3, 5.5), (-10, 14, 5), (17, -24, 4.4), (-19, -21, 5), (8, 18, 6)))]; [fels(x, y, G.hoehe(x, y), r, i) for i, (x, y, r) in enumerate(((12, -13, 1.2), (-15, -15, 1.6), (18, 6, 2.2), (-14, 5, 1.7)))]
    st = stoff('furche', '#8a5a26', '#a87034', rau=1, skala=2); L = []; n = 64
    for i in range(n):
        N = Netz('furche'); u = [linie(TAU * (i + k / 3) / n) for k in range(4)]
        for v in (-1.5, 1.5): N.add(rohr([(x + v * math.cos(d), y + v * math.sin(d), G.hoehe(x + v * math.cos(d), y + v * math.sin(d)) + .02) for x, y, d in u], .16, 8, True, .4), st)
        L.append(N.fertig(None, gewicht=False))
    for (x, y, r) in ((-3.2, -16.6, 1.0), (3.2, -16.6, 1.0)): N = Netz('furche'); N.add(rohr([(x + r * math.cos(a), y + r * math.sin(a), G.hoehe(x + r * math.cos(a), y + r * math.sin(a)) + .03) for a in np.linspace(0, TAU, 26)], .26, 8, False, .4), st); L.append(N.fertig(None, gewicht=False))
    N = Netz('furche'); N.add(rohr([(4.4 * math.cos(a), -19.3 + 3.4 * math.sin(a), G.hoehe(4.4 * math.cos(a), -19.3 + 3.4 * math.sin(a)) + .03) for a in np.linspace(PI + .3, TAU - .3, 26)], .26, 8, True, .4), st); L.append(N.fertig(None, gewicht=False)); D['linie'] = L
    def maske(q): [setattr(o, 'hide_render', not ((i + .8) / n * TAU < q or i >= n)) for i, o in enumerate(L)]
    D['maske'] = maske; D['dinge'] = [D['loewe']] + L; return D
def loch(): licht(); G = Trichter(9, 7, 110, 300, boden=2.5); D = dict(G=G, loewe=Loewe(stadt=False), wurf=Sandwurf(26, 1, .55), wurf2=Sandwurf(26, 2, .55)); kaktus(-12, 9, G.hoehe(-12, 9), 5, 2); D['dinge'] = [D['loewe'], D['wurf'], D['wurf2']]; return D
def grube():
    himmel('tag', .9); sonne(4.6, '#ffdfae', von=(-5, -7, 11)); G = Trichter(30, 22, 160, 320); D = dict(G=G, nilo=nilo(), kopf=Loewe(nurkopf=True, gr=3.6), a0=Ameise(gr=.95), a1=Ameise('#5a2a4a', .9, '#f2b632'), lia=lia(), opa=opa(), wurf=Sandwurf(30, 1, 1.0), wurf2=Sandwurf(30, 2, 1.0)); kaktus(-9, -37, G.hoehe(-9, -37), 6, 3); kaktus(12, 36, G.hoehe(12, 36), 8, 5); fels(7, -34, G.hoehe(7, -34), 1.6, 2); D['dinge'] = [D[k] for k in ('nilo', 'kopf', 'a0', 'a1', 'wurf', 'wurf2', 'lia', 'opa')]; return D
def bude(pos=(0, -36.6, .2), z1=('BEST SLIDE', 1.22), z2=('1 COIN', .95), c='#d8402e', z3=None):
    B = punkt('bude', None, pos); N = Netz('bude'); h = holz('#a8662e'); hx = holz('#c07a38', 'x'); [N.k(h, .34, .34, 7.6, v * 3.3, y, 3.6, .06) for v in (-1, 1) for y in (-.9, 2.4)]; [N.k(hx, 6.5, .16, .54, 0, -.95, .35 + .56 * i, .04) for i in range(5)]; N.k(hx, 7.1, .9, .18, 0, -1.05, 3.05, .05); H = 2.3 if not z3 else 3.3; m = 8.1 if not z3 else 8.6; N.k(holz('#f2e2b8', 'x'), 7.6, .22, H, 0, -1.15, m, .06); [N.k(gold(), 7.8, .3, .14, 0, -1.17, m + v * (H / 2 + .03), .04) for v in (-1, 1)]; a, b = tuch(c), tuch('#fbf2dc'); [N.k(a if i % 2 else b, .93, 4.2, .1, -3.25 + .93 * i, .7, 6.75, .03, (.16, 0, 0)) for i in range(8)]; N.fertig(B); s1 = stoff('budenschrift', '#a82a1e', rau=.6); s2 = stoff('budenschrift2', '#2a4a7a', rau=.6)
    Z_ = [q for q in (z1, z3, z2) if q]; [schrift(q[0], q[1], s2 if q is z2 else s1, (0, -1.32, m + H / 2 - H * (i + .5) / len(Z_) - .02), eltern=B) for i, q in enumerate(Z_)]; return B
def rand():
    licht(); G = Trichter(30, 22, 160, 320); G2 = G; D = dict(G=G, nilo=nilo(), lia=lia(), ben=ben(), opa=opa(), a0=Ameise(), a1=Ameise('#5a2a4a', .9, '#f2b632')); [kaktus(x, y, G.hoehe(x, y) - .1, h, i) for i, (x, y, h) in enumerate(((-11, -30, 7), (13, -37, 6), (-14, -58, 7), (10, 34, 9), (-22, 30, 9), (19, -62, 6)))]; fels(8.5, -31, G.hoehe(8.5, -31), 1.7, 1); fels(-7.5, -44, G.hoehe(-7.5, -44), 1.3, 4)
    D['bude'] = bude()
    M = punkt('muenze'); N = Netz('muenze'); N.add(walze(.42, .1, 36, rk=.03), gold(), (0, 0, 0), (PI / 2, 0, 0)); N.add(rohr([(.33 * math.cos(q), -.06, .33 * math.sin(q)) for q in np.linspace(0, TAU, 30)], .025, 6, False), gold()); N.fertig(M); schrift('1', .5, stoff('muenzschrift', '#a86a14', rau=.3, metall=.8), (0, -.07, 0), eltern=M); D['muenze'] = M
    H = punkt('haufen', None, (0, -35.6, .2)); R = np.random.default_rng(3); n = 900; r = 3.3 * np.sqrt(R.random(n)); a = R.random(n) * TAU; z = 2.5 * (1 - r / 3.4) ** 1.0 * R.random(n) ** .12; viele('muenzen', walze(.34, .09, 14), gold(), np.stack([r * np.cos(a), r * np.sin(a) * .8, z], 1), a * 3, np.ones(n), R.normal(0, .5, n), H) if False else None; N = Netz('muenzen'); w = walze(.36, .09, 18, rk=.02); [N.add(w, gold(), (r[i] * math.cos(a[i]), r[i] * .8 * math.sin(a[i]), z[i]), (R.normal(0, .45), R.normal(0, .45), 0)) for i in range(520)]; N.fertig(H); D['haufen'] = H
    D['schlange'] = [Ameise(['#8a2f22', '#5a2a4a', '#a8502a', '#3a3a4a'][i % 4], .8 + .05 * (i % 4), [None, '#f2b632', None, '#3a8ab0', None][i % 5]) for i in range(34)]; D['dinge'] = [D[k] for k in ('nilo', 'lia', 'ben', 'opa', 'a0', 'a1', 'bude', 'muenze', 'haufen')] + D['schlange']; return D
def ruecken():
    licht(); p = stoff('haut_r', '#d8447a', '#a02c58', rau=.7, skala=.22, menge=.8, beule=.7, bskala=1.6, flaum=.4); N = Netz('rueckenhaut'); h = lambda x, y: -11 + 11 * math.sqrt(max(0, 1 - (x / 40) ** 2 - (y / 30) ** 2)); N.add(kugel(40, 30, 11, 90), p, (0, 0, -11)); N.fertig(); R = _r.Random(4); hb = stoff('borste', '#5a1c34', rau=.7); N = Netz('gb')
    for i in range(110):
        x, y = R.uniform(-26, 26), R.uniform(-20, 24)
        if abs(x) < 6 and -16 < y < 7: continue
        L = R.uniform(1.5, 4.2); N.add(rohr([(0, 0, -.3), (.1 * L * R.uniform(-1, 1), .05 * L, L * .5), (.3 * L * R.uniform(-1, 1), .2 * L * R.uniform(-1, 1), L)], [.22, .15, .015], 9), hb, (x, y, h(x, y)))
    N.fertig(gewicht=False); haus(-9, 7, 8, 7, 5, 3.6, '#e9b65c', '#a84a2c', tuerx=1.5, fensterl=[(-1.8, 2.8, 1.8, 2.2)]).location.z = h(-9, 7) - .5; haus(9.5, 8.5, 8, 7, 5, 3.6, '#5aa0a8', '#4a4a5a', tuerx=-1.5, tuerc='#c87a2a', fensterl=[(1.8, 2.8, 1.8, 2.2)]).location.z = h(9.5, 8.5) - .5; gruppe(lambda: laterne(-5.2, 3.6), None, (0, 0, -.6))
    D_w = [Sandwurf(34, 5, 1.0), Sandwurf(34, 6, 1.0)]; b = Trichter(1, 0, 260, 200, wellen=1.6); b.o.location.z = -17; D = dict(nilo=nilo(), opa=opa(), lia=lia()); V = punkt('vorbei'); D['vorbei'] = V; o = kaktus(0, 0, 0, 5, 1); o.parent = V; o.location = (6.2, 6, -15); o.scale = (4.2,) * 3; o = fels(0, 0, 0, 3, 2); o.parent = V; o.location = (-24, 20, -17); o.scale = (3,) * 3; o = kaktus(0, 0, 0, 5, 2); o.parent = V; o.location = (-17, 30, -17); o.scale = (4,) * 3
    P = punkt('spur'); st = stoff('furche', '#8a5a26', '#a87034', rau=1, skala=2); N = Netz('spur'); [N.add(rohr([(v * 7 + 9 * math.sin(y * .055), y, 0) for y in np.linspace(26, 190, 60)], 1.3, 8, True, .3), st) for v in (-1, 1)]; N.fertig(P, (0, 0, -16.2)); D['spur'] = P; D['w1'], D['w2'] = D_w; D['dinge'] = [D['nilo'], D['opa'], D['lia'], V, P] + D_w; return D
def riesig():
    himmel('tag', .8); sonne(4.6, '#ffd49a', von=(-9, -5, 7)); G = Trichter(66, 46, 260, 340, wellen=.6, boden=5); D = dict(G=G, loewe=Loewe(stadt=True, gr=.85), wurf=Sandwurf(34, 1, 1.5), wurf2=Sandwurf(34, 2, 1.5)); [kaktus(x, y, G.hoehe(x, y) - .2, 5, i) for i, (x, y) in enumerate(((-30, -58), (22, -62), (60, 30), (-55, 45), (-8, -72)))]; D['lichter'] = punkt('lichter'); N = Netz('lichter'); [N.add(kugel(1.5, .8, 1.9, 24), leuchte('tieflicht', '#ffd23a', 7), (v * 3.1, -.5, 0)) for v in (-1, 1)]; N.fertig(D['lichter']); D['nilo'], D['lia'], D['opa'] = nilo(), lia(), opa(); D['dinge'] = [D[k] for k in ('loewe', 'lichter', 'wurf', 'wurf2', 'nilo', 'lia', 'opa')]; return D
def schild(pos, zeilen, dreh_=0.0, b=4.6, h=2.4, fuss=2.2):
    B = punkt('schild', None, pos); B.rotation_euler = (0, 0, dreh_); N = Netz('schild'); N.k(holz('#a8662e'), .3, .3, fuss + h, 0, .2, (fuss + h) / 2, .05); N.k(holz('#f2e2b8', 'x'), b, .2, h, 0, 0, fuss + h / 2, .06); N.fertig(B); st = [stoff('budenschrift', '#a82a1e', rau=.6), stoff('budenschrift2', '#2a4a7a', rau=.6)]; [schrift(q, g, st[i % 2], (0, -.14, fuss + h - h * (i + .5) / len(zeilen)), eltern=B) for i, (q, g) in enumerate(zeilen)]; return B
def treppe(pos, n=16, b=4.0, dreh_=0.0, tief=.95, hoch=.8):
    """Holztreppe, steigt nach hinten (+Y) an"""
    B = punkt('treppe', None, pos); B.rotation_euler = (0, 0, dreh_); N = Netz('treppe'); hx = holz('#c07a38', 'x'); h = holz('#a8662e')
    for i in range(n): N.k(hx, b, tief + .15, .16, 0, i * tief, hoch * (i + 1), .04); N.k(h, b - .3, .1, hoch, 0, i * tief - tief / 2 + .1, hoch * (i + .5), .02)
    for v in (-1, 1): [N.k(h, .18, .18, 2.2, v * b / 2, i * tief, hoch * (i + 1) + 1.0, .04) for i in range(0, n, 2)]; L = n * math.hypot(tief, hoch); N.k(h, .2, L, .2, v * b / 2, (n - 1) * tief / 2, hoch * (n + 1) / 2 + 2.1, .06, (math.atan2(hoch, tief), 0, 0))
    N.fertig(B); return B
def party():
    """Unten im Loch: Ameisen-Fest"""
    himmel('tag', .42); sonne(1.7, '#ffd8a8', von=(-5, -6, 12)); G = Trichter(48, 30, 120, 300, wellen=.25, boden=19); z = -30.0; D = dict(G=G, z=z, a0=Ameise(), a1=Ameise('#5a2a4a', 1, '#f2b632'), a2=Ameise('#a8502a', 1, '#3a8ab0'), nilo=nilo(), opa=opa(), lia=lia(), loewe=Loewe(stadt=True, gr=.85), wurf=Sandwurf(26, 1, .8), wurf2=Sandwurf(26, 2, .8)); R = _r.Random(5); D['volk'] = []
    for i in range(46):
        while True:
            x, y = R.uniform(-15, 15), R.uniform(-9, 14)
            if all((x - a) ** 2 + (y - b) ** 2 > 6.0 for a, b, _ in D['volk']): break
        D['volk'].append((x, y, Ameise(['#8a2f22', '#5a2a4a', '#a8502a', '#3a3a4a'][i % 4], .8 + .05 * (i % 4), [None, '#f2b632', None, '#3a8ab0', '#d8407a'][i % 5])))
    D['treppe'] = treppe((9.5, 15.5, z), 26, 4.4, 0, 1.05, .98); D['tschild'] = schild((5.4, 11.5, z), [('STAIRS', 1.05), ('10 COINS', .82)]); K = punkt('kugel', None, (0, 6, z + 11)); N = Netz('disko'); N.add(kugel(1.7, 1.7, 1.7, 22), stoff('disko', '#e8f0ff', rau=.06, metall=1), glatt=False); N.add(walze(.07, 12, 8), metall('#2a2c34'), (0, 0, 7)); N.fertig(K); D['disko'] = K; L = punkt('ketten'); N = Netz('ketten'); F = ['#ff5a7a', '#ffd23a', '#4ad8ff', '#7aff6a', '#c07aff']
    for j, (x0, y0, x1, y1) in enumerate(((-18, -4, 18, 8), (-18, 10, 18, -5), (-18, 16, 18, 17), (-17, 3, 17, 2))):
        q = [(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, z + 10.5 - 3.2 * math.sin(PI * u) + (j % 2) * .8) for u in np.linspace(0, 1, 25)]; N.add(rohr(q, .04, 6), metall('#2a2c34')); [N.add(kugel(.24, .24, .32, 12), leuchte('kette%d' % (i % 5), F[i % 5], 7), (p[0], p[1], p[2] - .3)) for i, p in enumerate(q)]
    N.fertig(L, gewicht=False); D['birnen'] = [birne((x, y, z + 7), 1300, c, .8) for x, y, c in ((-8, 0, '#ff4a8a'), (8, 1, '#4ac8ff'), (0, 9, '#ffc23a'), (-9, 12, '#a06aff'))]; N = Netz('pult'); T_ = punkt('pult', None, (-3.0, 15.5, z)); N.k(stoff('pult', '#7a3ac8', rau=.4, lack=.4), 6.5, 2.2, 2.4, 0, 0, 1.2, .2); [N.add(walze(.85, .12, 30), metall('#1a1a22'), (v * 1.6, -.2, 2.48)) for v in (-1, 1)]; [N.k(stoff('box', '#23232c', rau=.6), 2.3, 1.9, 4.4, v * 5.2, 0, 2.2, .15) for v in (-1, 1)]; [N.add(walze(.75, .15, 28), metall('#8a8a98'), (v * 5.2, -.98, h), (PI / 2, 0, 0)) for v in (-1, 1) for h in (1.2, 3.0)]; N.fertig(T_); D['pult'] = T_
    D['schaufel'] = []
    for i in range(3): W = punkt('schaufel'); N = Netz('schaufel'); N.add(walze(.09, 3.0, 10), holz('#a8662e'), (0, 0, 0)); N.k(metall('#b8c0cc'), .85, .1, 1.0, 0, 0, -1.9, .08); N.fertig(W); D['schaufel'].append(W)
    B = punkt('party_alles'); [setattr(o, 'parent', B) for o in (D['treppe'], D['tschild'], K, L, T_)]; D['dinge'] = [D[k] for k in ('a0', 'a1', 'a2', 'nilo', 'opa', 'lia', 'loewe', 'wurf', 'wurf2')] + [q[2] for q in D['volk']] + D['schaufel']; D['tanz'] = [q[2] for q in D['volk']]; return D
def tanzen(D, T, art='tanz', ziel=None, nur=None):
    for i, (x, y, a) in enumerate(D['volk']):
        if nur is not None and not nur(x, y): a.pose(0, 0, -200); continue
        d = math.atan2(ziel[0] - x, -(ziel[1] - y)) if ziel else math.sin(i * 7) * .9; q = T * 11 + i * 1.3; a.pose(x, y, D['z'] + .05, d + (.35 * math.sin(q * .5) if art == 'tanz' else 0), T + i, (.75 + .25 * math.sin(q)) if art == 'tanz' else .1, .55 * abs(math.sin(q * .5)) if art == 'tanz' else 0, (0, 0, .2 * math.sin(q * .5) if art == 'tanz' else 0))
    D['disko'].rotation_euler = (0, 0, T * 1.4)
def kokon():
    himmel('tag', .8); D = dict(sonne=sonne(4.8, '#ffdfae', von=(-8, -6, 8.5))); G = Trichter(4, 1.2, 110, 300, boden=2.0); D['G'] = G; D['loewe'] = Loewe(stadt=False, gr=.9); D['adler'] = Loewe(stadt=False, gr=.72).fluegel(); D['ball'] = punkt('ball'); N = Netz('ball'); N.add(kugel(4.3, 4.3, 4.3, 60), stoff('sandball', '#d8a052', '#b07a34', rau=1, skala=.9, menge=.9, beule=1, bskala=5, flaum=.2)); N.fertig(D['ball']); R = _r.Random(3); N = Netz('knubbel')
    for i in range(420): a, b = R.random() * TAU, math.acos(R.uniform(-1, 1)); r = R.uniform(.12, .42); N.add(kasten(r * 1.6, r * 1.4, r, r * .3, 2), sandst('#c8924a'), (4.3 * math.sin(b) * math.cos(a), 4.3 * math.sin(b) * math.sin(a), 4.3 * math.cos(b)), (R.random() * 3, R.random() * 3, 0))
    N.fertig(D['ball'], gewicht=False); D['riss'] = punkt('riss', D['ball']); N = Netz('riss'); w = [(-1.5, 3.6), (-.6, 2.4), (-1.1, 1.2), (.3, .3), (-.3, -.9), (.9, -1.9)]; N.add(rohr([(x, -math.sqrt(max(0, 4.42 ** 2 - x * x - z * z)), z) for x, z in w], [.03, .16, .2, .24, .17, .03], 8, True, .6), leuchte('risslicht', '#fff0a0', 6)); [N.add(rohr([(x, -math.sqrt(max(0, 4.42 ** 2 - x * x - z * z)), z) for x, z in q], [.15, .1, .02], 8, True, .6), leuchte('risslicht', '#fff0a0', 6)) for q in (((-1.1, 1.2), (-2.2, .9), (-3.0, 1.4)), ((.3, .3), (1.5, .8), (2.4, .4)))]; N.fertig(D['riss'], gewicht=False)
    D['scherben'] = []
    for i in range(34): a, b = R.random() * TAU, math.acos(R.uniform(-.8, 1)); n = np.array((math.sin(b) * math.cos(a), math.sin(b) * math.sin(a), math.cos(b))); W = punkt('scherbe'); N = Netz('scherbe'); N.add(kasten(R.uniform(1.2, 2.4), R.uniform(1.2, 2.2), .5, .14, 3), sandst('#c8924a')); N.fertig(W); W['n'] = n.tolist(); D['scherben'].append(W)
    D['nilo'], D['opa'], D['lia'] = nilo(), opa(), lia(); D['a0'] = Ameise('#5a2a4a', 1, '#f2b632'); [kaktus(x, y, G.hoehe(x, y) - .1, h, i) for i, (x, y, h) in enumerate(((-9, 7, 5), (10, 5, 6), (15, -6, 4), (-16, -3, 6)))]; fels(8, -4, G.hoehe(8, -4), 1.2, 3); D['dinge'] = [D[k] for k in ('loewe', 'adler', 'ball', 'nilo', 'opa', 'lia', 'a0')] + D['scherben']; return D
def flug():
    """Hoch über der Wüste: Riese mit Flügeln, Fahrgäste auf dem Rücken, zweites Loch"""
    licht(); G = Trichter(26, 20, 260, 320, wellen=1.0, boden=4); D = dict(G=G); L = D['loewe'] = Loewe(stadt=False).fluegel(); D['gast'] = []; F = ['#8a2f22', '#5a2a4a', '#a8502a', '#3a3a4a']
    for i in range(9): a = Ameise(F[i % 4], .52, [None, '#f2b632', '#3a8ab0'][i % 3]); a.w.parent = L.leib; D['gast'].append((((i % 3) - 1) * 1.25, .9 + (i // 3) * 1.15, 1.62 - .1 * abs((i % 3) - 1) * 4, a))
    n = D['nilo'] = nilo(); n.w.parent = L.kopf; [kaktus(x, y, G.hoehe(x, y) - .3, 7, i) for i, (x, y) in enumerate(((-34, 10), (32, 24), (-20, -40), (44, -20), (-60, 40), (20, 60)))]; D['bude'] = bude((0, -32, G.hoehe(0, -32)), ('BEST SLIDE', 1.05), ('2 COINS', .85), '#d84a9a', ('IN THE UNIVERSE', .72)); D['dinge'] = [L, D['bude']]; return D
def omaloch():
    himmel('tag', .75); sonne(3.6, '#ffdfae', von=(-4, -7, 11)); G = Trichter(30, 20, 120, 280, wellen=.25, boden=9); z = -20.0; D = dict(G=G, z=z, oma=oma(), opa=opa()); s = D['sessel'] = punkt('sessel', None, (0, 0, z)); N = Netz('sessel'); c = stoff('samt', '#8a2f6a', '#6a1f50', rau=.8, skala=2, menge=.6, flaum=.6); N.k(c, 4.4, 3.2, 1.4, 0, 0, .75, .3); N.k(c, 4.4, 1.0, 5.2, 0, 1.5, 2.8, .4); [N.k(c, .95, 3.2, 2.5, v * 1.9, 0, 1.35, .35) for v in (-1, 1)]; [N.add(kugel(.13, .13, .08, 12), gold(), (x, .98, h)) for x in (-1.1, 0, 1.1) for h in (3.0, 4.2)]; N.fertig(s); H = punkt('haufen', None, (4.6, .8, z)); R = np.random.default_rng(4); N = Netz('muenzen'); w = walze(.36, .09, 18, rk=.02)
    for i in range(330): r = 2.3 * math.sqrt(R.random()); a = R.random() * TAU; N.add(w, gold(), (r * math.cos(a), r * .8 * math.sin(a), 2.0 * (1 - r / 2.4) * R.random() ** .12), (R.normal(0, .45), R.normal(0, .45), 0))
    N.fertig(H); treppe((-6.5, 5.5, z), 20, 4.0, 0, 1.0, .95); D['schild'] = schild((-4.6, .8, z), [('STAIRS', .98), ('20 COINS', .78)], .12, 4.3, 2.3, 2.3); D['dinge'] = [D['oma'], D['opa'], s]; return D
ORTE = dict(wueste=wueste, loch=loch, grube=grube, rand=rand, ruecken=ruecken, riesig=riesig, party=party, kokon=kokon, flug=flug, omaloch=omaloch, rand2=lambda: rand2())
def rand2(): D = rand(); D['schluss'] = schild((3.8, -38.2, D['G'].hoehe(3.8, -38.2)), [('FLIGHTS', .8), ('FREE!', 1.0)], -.15, 3.8, 2.2, 1.7); D['dinge'] += [D['schluss']]; return D
def start(nach):
    import argparse; Z, E = S_.Z, S_.E; ENDE = Z.ende + nach; a = argparse.ArgumentParser(); a.add_argument('zeiten'); a.add_argument('ziel'); a.add_argument('--bogen'); a.add_argument('--nur'); a.add_argument('--br', type=int, default=720); a.add_argument('--proben', type=int, default=5); a.add_argument('--schritt', type=int, default=1); a.add_argument('--mitte', type=float); q = a.parse_args(); B = None; e = sorted(E, key=lambda x: x.von)
    if q.bogen: B = [float(x) for x in q.bogen.split(',')]
    if q.mitte is not None: B = [x.von + q.mitte * ((e[i + 1].von if i + 1 < len(e) else ENDE) - x.von) for i, x in enumerate(e)]
    print('Dauer', ENDE, [(x.name, round(x.von, 2)) for x in e]); rechne_film(ORTE, E, ENDE, q.ziel, q.br, q.br * 16 // 9, q.proben, q.nur.split(',') if q.nur else None, B, schritt=q.schritt)
