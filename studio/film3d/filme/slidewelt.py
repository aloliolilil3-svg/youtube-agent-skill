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
                BODEN[0] = D.get('G'); nur(D['dinge'], *[y for a in an for y in (D[a] if isinstance(D[a], list) else [D[a]])]); (start(D) if start else None)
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
    himmel('tag', .9); sonne(4.6, '#ffdfae', von=(-5, -7, 11)); G = Trichter(30, 22, 160, 320); D = dict(G=G, nilo=nilo(), kopf=Loewe(nurkopf=True, gr=3.6), a0=Ameise(gr=.95), a1=Ameise('#5a2a4a', .9, '#f2b632'), wurf=Sandwurf(30, 1, 1.0), wurf2=Sandwurf(30, 2, 1.0)); kaktus(-9, -37, G.hoehe(-9, -37), 6, 3); kaktus(12, 36, G.hoehe(12, 36), 8, 5); fels(7, -34, G.hoehe(7, -34), 1.6, 2); D['dinge'] = [D[k] for k in ('nilo', 'kopf', 'a0', 'a1', 'wurf', 'wurf2')]; return D
def rand():
    licht(); G = Trichter(30, 22, 160, 320); G2 = G; D = dict(G=G, nilo=nilo(), lia=lia(), ben=ben(), opa=opa(), a0=Ameise(), a1=Ameise('#5a2a4a', .9, '#f2b632')); [kaktus(x, y, G.hoehe(x, y) - .1, h, i) for i, (x, y, h) in enumerate(((-11, -30, 7), (13, -37, 6), (-14, -58, 7), (10, 34, 9), (-22, 30, 9), (19, -62, 6)))]; fels(8.5, -31, G.hoehe(8.5, -31), 1.7, 1); fels(-7.5, -44, G.hoehe(-7.5, -44), 1.3, 4)
    B = punkt('bude', None, (0, -36.6, .2)); N = Netz('bude'); h = holz('#a8662e'); hx = holz('#c07a38', 'x'); [N.k(h, .34, .34, 7.6, v * 3.3, y, 3.6, .06) for v in (-1, 1) for y in (-.9, 2.4)]; [N.k(hx, 6.5, .16, .54, 0, -.95, .35 + .56 * i, .04) for i in range(5)]; N.k(hx, 7.1, .9, .18, 0, -1.05, 3.05, .05); N.k(holz('#f2e2b8', 'x'), 7.6, .22, 2.3, 0, -1.15, 8.1, .06); [N.k(gold(), 7.8, .3, .14, 0, -1.17, 8.1 + v * 1.18, .04) for v in (-1, 1)]; a, b = tuch('#d8402e'), tuch('#fbf2dc'); [N.k(a if i % 2 else b, .93, 4.2, .1, -3.25 + .93 * i, .7, 6.75, .03, (.16, 0, 0)) for i in range(8)]; N.fertig(B); s = stoff('budenschrift', '#a82a1e', rau=.6); schrift('BEST SLIDE', 1.22, s, (0, -1.32, 8.5), eltern=B); schrift('1 COIN', .95, stoff('budenschrift2', '#2a4a7a', rau=.6), (0, -1.32, 7.52), eltern=B); D['bude'] = B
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
    b = Trichter(1, 0, 260, 200, wellen=1.6); b.o.location.z = -17; D = dict(nilo=nilo(), opa=opa(), lia=lia()); V = punkt('vorbei'); D['vorbei'] = V; o = kaktus(0, 0, 0, 5, 1); o.parent = V; o.location = (6.2, 6, -15); o.scale = (4.2,) * 3; o = fels(0, 0, 0, 3, 2); o.parent = V; o.location = (-24, 20, -17); o.scale = (3,) * 3; o = kaktus(0, 0, 0, 5, 2); o.parent = V; o.location = (-17, 30, -17); o.scale = (4,) * 3
    P = punkt('spur'); st = stoff('furche', '#8a5a26', '#a87034', rau=1, skala=2); N = Netz('spur'); [N.add(rohr([(v * 7 + 9 * math.sin(y * .055), y, 0) for y in np.linspace(26, 190, 60)], 1.3, 8, True, .3), st) for v in (-1, 1)]; N.fertig(P, (0, 0, -16.2)); D['spur'] = P; D['dinge'] = [D['nilo'], D['opa'], D['lia'], V, P]; return D
def riesig():
    himmel('tag', .8); sonne(4.6, '#ffd49a', von=(-9, -5, 7)); G = Trichter(66, 46, 260, 340, wellen=.6, boden=5); D = dict(G=G, loewe=Loewe(stadt=True, gr=.85), boss=Loewe('#7a3aa8', nurkopf=True, gr=7.5), wurf=Sandwurf(34, 1, 1.5), wurf2=Sandwurf(34, 2, 1.5)); [kaktus(x, y, G.hoehe(x, y) - .2, 5, i) for i, (x, y) in enumerate(((-30, -58), (22, -62), (60, 30), (-55, 45), (-8, -72)))]; D['dinge'] = [D['loewe'], D['boss'], D['wurf'], D['wurf2']]; return D
ORTE = dict(wueste=wueste, loch=loch, grube=grube, rand=rand, ruecken=ruecken, riesig=riesig)
def start(nach):
    import argparse; Z, E = S_.Z, S_.E; ENDE = Z.ende + nach; a = argparse.ArgumentParser(); a.add_argument('zeiten'); a.add_argument('ziel'); a.add_argument('--bogen'); a.add_argument('--nur'); a.add_argument('--br', type=int, default=720); a.add_argument('--proben', type=int, default=5); a.add_argument('--schritt', type=int, default=1); a.add_argument('--mitte', type=float); q = a.parse_args(); B = None; e = sorted(E, key=lambda x: x.von)
    if q.bogen: B = [float(x) for x in q.bogen.split(',')]
    if q.mitte is not None: B = [x.von + q.mitte * ((e[i + 1].von if i + 1 < len(e) else ENDE) - x.von) for i, x in enumerate(e)]
    print('Dauer', ENDE, [(x.name, round(x.von, 2)) for x in e]); rechne_film(ORTE, E, ENDE, q.ziel, q.br, q.br * 16 // 9, q.proben, q.nur.split(',') if q.nur else None, B, schritt=q.schritt)
