"""Welt für „Every Hit Cracks YOU“ (560): Bergstadt im Regen, nasser Platz mit Treppe und Tor; Teil 2: derselbe Platz im Mondlicht über dem Wolkenmeer."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.kettenwelt import *; from bauten import haus, holz; from held import tuch; from duell import *
import random as _r, mund
ORTE.clear(); GOLD = '#ff8c12'; HP = PI / 2
mund.MUND.wer = dict(nilo='nilo', bram='bram', koenig='koenig', wache='w0')
# ------------------------------------------------ Besetzung
def glefe(F):
    """lange Klinge am Stab, in der rechten Hand; Klinge zeigt nach vorn (-Y)"""
    W = punkt('glefe', F.armR, (0, -.05, -1.50)); W['beweglich'] = 1; N = Netz('glefe'); h = holz('#2a1c16'); e = eisenst('#c8a860', .3); k = stoff('klinge', '#e6edf6', '#9aa8ba', rau=.12, metall=.9, skala=2, menge=.35, lack=.6); t = tuch('#1f6a66')
    N.add(rohr([(0, 1.75, 0), (0, 0, 0), (0, -2.15, 0)], .075, 12), h); [N.add(rohr([(0, y, 0), (0, y - .16, 0)], .11, 12), e) for y in (1.8, .55, -.45, -2.0)]; N.add(kugel(.13, .16, .13, 12), e, (0, 1.88, 0))
    U = [(-2.1, -.14), (-2.35, -.30), (-3.0, -.34), (-3.7, -.18), (-4.35, .30), (-3.75, .22), (-3.0, .13), (-2.35, .10), (-2.1, .14)]; n = len(U); V = [(x, y, z) for x in (-.035, .035) for y, z in U]; m = [(0, y, z * .98) for y, z in U]; N.add((np.array([(0.0, y, z) for y, z in U] + [(v * .045, y * .985 - .02, (z - .02) * .72 + .0) for v in (-1, 1) for y, z in U], float), [(i, (i + 1) % n, (i + 1) % n + n, i + n) for i in range(n)] + [((i + 1) % n, i, i + 2 * n, (i + 1) % n + 2 * n) for i in range(n)] + [tuple(range(n, 2 * n)), tuple(range(3 * n - 1, 2 * n - 1, -1))]), k, glatt=False)
    N.add(prisma([(0, 0), (.10, -.5), (.02, -1.0), (-.10, -.5)], .03), t, (0, -1.95, -.1)); N.fertig(W, gewicht=False); W.scale = (.86,) * 3; F.waffe = W; return W
def torschild(F):
    """Schild: rundes Stück eines alten Tores, Holzbohlen, Eisenring, Nägel; bleibt aufrecht (Kampf dreht es)"""
    W = punkt('torschild', F.armL, (-.25, 0, -1.25)); W['beweglich'] = 1; N = Netz('torschild'); h = holz('#4a3424'); h2 = holz('#3a281c'); e = eisenst('#3c4049', .42); r = 1.62
    for i in range(7): x = -r + (i + .5) * 2 * r / 7; l = 2 * math.sqrt(max(.05, r * r - x * x)); N.k(h if i % 2 else h2, 2 * r / 7 - .025, .22, l, x, -.80, 0, .03)
    N.add(rohr([(r * math.cos(a), -.80, r * math.sin(a)) for a in np.linspace(0, TAU, 41)[:-1]], .13, 10, False), e); [N.k(e, 2 * r - .1, .09, .30, 0, -.94, z, .03) for z in (.72, -.72)]; N.add(dreh([(0, .34), (.20, .30), (.40, .12), (.46, 0), (0, 0)], 24), e, (0, -.90, 0), (HP, 0, 0)); [N.add(kugel(.065, .05, .065, 10), e, (r * math.cos(a), -.95, r * math.sin(a))) for a in np.linspace(0, TAU, 17)[:-1]]
    q = _r.Random(3); d = stoff('kerbe', '#120c08', rau=1); [N.k(d, .035, .04, q.uniform(.4, .9), q.uniform(-1, 1), -.915, q.uniform(-.9, .9), .01, (0, q.uniform(-1.2, 1.2), 0)) for _ in range(9)]; N.fertig(W, gewicht=False); W.scale = (.86,) * 3; F.schild = W; return W
def nilo(): return Held('nilo', '#ecdccb', ('wild', '#0d343a', '#4fc0b2'), dict(iris='#2fe0cc', braue='#12444a', ringe=.6, gross=1.08), dict(art='held', c='#d6cdb8', c2='#1c5c5a', hose='#28303a', arm='aermel', ca='#d6cdb8', schaerpe='#1c5c5a', metall='#c8a860', stiefel='#2a2420', extra=[('kragen', '#efe8d6'), ('schoss', '#cfc6b0'), ('umhang', '#1c5c5a')]), saat=61)
def bram(): return Held('bram', '#a08a7c', ('lang', '#d6d2ca', '#8f8b86'), dict(iris='#ffb648', brauen=1.5, stoppel=1, ringe=1, braue='#c8c4bc'), dict(art='held', c='#28241f', c2='#4c4238', hose='#24211e', arm='binde', metall='#6a6258', stiefel='#1c1713', extra=['schoss', ('kragen', '#3a322a'), ('umhang', '#211d1a')]), gr=1.36, saat=63)
def koenig(): return Held('koenig', '#f4dccb', ('zurueck', '#f2e6c8', '#d8b04a'), dict(iris='#6ab4ff', brauen=.9, braue='#c8a040'), dict(art='general', c='#eceae4', wappen='#e6b23c', arm='platten', knie='platte', metall='#e6b23c', hose='#d8d4ca', stiefel='#c8c2b4', extra=[('schulter', '#f0eee8'), ('umhang', '#f6f2e8')]), gr=1.08, saat=65)
def mila(): return Held('mila', '#ecdccb', ('bob', '#12464c', '#5fd0c2'), dict(iris='#2fe0cc', wimpern=1, gross=1.25, braue='#12444a'), dict(art='rin', c='#c86a3a', c2='#e8dcc0', arm='aermel', ca='#e8dcc0', hose='#4a3a30', extra=['schoss']), gr=.70, saat=67)
WA = [('#d8a888', ('kurz', '#3a2418', None), dict(stoppel=1)), ('#8a5c44', ('kurz', '#17110f', None), dict(brauen=1.2)), ('#e6bfa0', ('zurueck', '#8a5a2a', None), dict(ringe=1)), ('#b8825f', ('glatze', '#2a2018', None), dict(brauen=1.3, stoppel=1))]
def soldat(i): h, ha, g = WA[i]; return Held(f'sold{i}', h, ha, dict(iris='#5a6a7a', **g), dict(art='wache', c='#4e5868', wappen='#e6b23c', arm='platten', knie='platte', metall='#8a93a2', hose='#262a34', extra=['schulter']), gr=(1.0, 1.06, .97, 1.04)[i], saat=70 + i)
def speer(F):
    W = punkt('speer', F.armR, (0, -.05, -1.50)); W['beweglich'] = 1; N = Netz('speer'); N.add(rohr([(0, 1.9, 0), (0, -2.7, 0)], .07, 10), holz('#2a1c16')); N.add(dreh([(0, 0), (.15, .12), (.17, .3), (0, 1.0)], 4), stoff('klinge2', '#cfd8e4', '#8a96a8', rau=.18, metall=.9), (0, -2.6, 0), (HP, 0, 0)); N.fertig(W, gewicht=False); F.waffe = W
# ------------------------------------------------ Bausteine
def laterne2(x, y, N, h=4.6, watt=520):
    e = eisenst('#24262c'); N.add(rohr([(x, y, 0), (x, y, h), (x - math.copysign(.5, x) * .6, y, h + .55), (x - math.copysign(.95, x), y, h + .45)], .09, 10), e); q = (x - math.copysign(.95, x), y, h - .25); N.k(leuchte('latglas', '#ffae4a', 9), .44, .44, .72, *q, .06); [N.k(e, .56, .56, .10, q[0], y, q[2] + v * .42, .03) for v in (-1, 1)]; [N.k(e, .06, .06, .8, q[0] + a * .24, y + b * .24, q[2], .01) for a in (-1, 1) for b in (-1, 1)]; return birne((q[0], y - .1, q[2]), watt, '#ffa040', .25)
class Wetter:
    """läuft in jedem Bild mit: Regen, Bodenringe"""
    def __init__(s, an=1.0): s.an = an; s.r = Regen()
    def pose(s, T, mitte=None): s.r.pose(T, s.an); nass_zeit(T, 1.0 if s.an else .06)
def haeuserzeile(li):
    A = []
    for i, (w, h, g, c, da) in enumerate(((9.0, 9.5, 5.6, '#4a5060', '#1c2230'), (8.2, 12.0, 4.8, '#565260', '#242030'), (9.8, 8.4, 6.2, '#454a52', '#1a1e28'))): A.append(haus(300 + 20 * i, 0, w, 8, h, g, c, da, '#17120f', '#201812', 0, [(-2.5, 3.0, 1.5, 2.1), (2.5, 3.0, 1.5, 2.1), (-2.2, h - 2.2, 1.4, 1.8), (2.2, h - 2.2, 1.4, 1.8)], 0, '#241a14', licht=li))
    return A
def zerbrochen(N, M):
    """Reste des Tores"""
    R = _r.Random(9)
    for v, h in ((-1, 9.5), (1, 6.2)): N.k(M, 1.7, 2.8, h, v * 4.6, 16, h / 2, .1); N.k(M, 1.4, 2.4, 1.6, v * 4.7, 16, h + .5, .2, (.2, .35 * v, .3)); N.k(M, 9, 2.0, 3.4 + .6 * v, v * 9.6, 16, 1.7, .1)
    for i in range(26): g = R.uniform(.3, 1.3); N.k(M, g * 1.4, g, g * .8, R.uniform(-9, 9), R.uniform(10, 21), g * .25, .1, (R.uniform(-.5, .5), R.uniform(-.5, .5), R.uniform(0, 3)))
def platz(mond=False):
    RI = (.10, 1, .30)
    if mond: himmel2('#7f96c4', '#1a2850', .85, RI, .12, '#0a1c4c', '#3a5a9c')
    else: himmel2('#46587a', '#0c1424', .80, None, 1.0)
    D = dict(sonne=sonne(5.6 if mond else 5.6, '#9fc0ff' if mond else '#8fb0ff', (5, 16, 9) if mond else (7, 10, 14), 1.0), kalt=sonne(1.9 if mond else 1.7, '#6a86ff' if mond else '#5a74d8', (-9, -9, 9), 3.0), vorn=flaechenlicht((0, -300, 5), (0, -290, 5), 2.4, 1, '#ffd8a8'), _ao=1); D['blitz'] = sonne(0, '#dfe8ff', (-6, 6, 12), .6)
    M = mauerst('#454a58', 'mauerr'); st = nassst(); N = Netz('boden')
    if mond: N.add(walze(27, 1.0, 64), st, (0, 0, -.5)); N.add(dreh([(27.2, 0), (26, -8), (17, -30), (0, -34)][::-1], 40), M, (0, 0, -.6))
    else: N.k(st, 160, 160, 1, 0, 0, -.5)
    [N.k(M, 13 - i * .1, 1.15, .42, 0, 9.4 + i * 1.05, .21 + .42 * i, .05) for i in range(5)]; [N.k(M, 13, 1.15, .42 * i, 0, 9.4 + i * 1.05, .21 * i, .02) for i in range(1, 5)]; N.k(M, 13, 8, 1.70, 0, 18.4, .85, .04); N.fertig(winkel=45)
    N = Netz('tor')
    if mond: zerbrochen(N, M)
    else: tor(N, 0, 16.4, 7.0, 11.0, M, 3.0); [mauer(N, a, b, 16.4, 7.4, M, 2.2) for a, b in ((-15, -4.6), (4.6, 15))]
    N.fertig(winkel=45); A = haeuserzeile('#ffa63c'); H = punkt('stadt'); R = _r.Random(6)
    def stell(x, y, d, z=0.0): q = klon(A[R.randrange(3)], H); q.location = (x, y, z); q.rotation_euler = (0, 0, d)
    for v in (-1, 1): [stell(v * (14.6 + R.uniform(0, 1.2)), y, -v * HP + R.uniform(-.05, .05)) for y in ((-19, -9.2, .8, 10.6) if not mond else (-16, -6.4))]
    if not mond:
        N = Netz('terrasse')
        for r_, (y, z) in enumerate(((30, 6.5), (42, 14), (55, 22), (69, 31))): N.k(M, 120, 14, z, 0, y + 6, z / 2, .05); [stell(x + R.uniform(-1.5, 1.5), y, R.uniform(-.1, .1), z) for x in np.arange(-44, 45, 11.0)]
        da = stoff('dachr', '#1c2230', '#0c0f18', rau=.5, skala=2, beule=.5, bskala=6); li = leuchte('fensterr', '#ffa63c', 2.6); [turm(N, x, y, r, h, M, da, li, saat=i + 2, z0=z) for i, (x, y, r, h, z) in enumerate(((-20, 40, 3, 22, 10), (24, 52, 3.4, 26, 16), (0, 78, 5, 36, 31)))]; N.fertig(winkel=45)
        for v in (-1, 1): [stell(v * R.uniform(27, 32), y, -v * HP, 3) for y in (-22, -11, 0, 11)]
        for x in np.arange(-26, 27, 10.5): stell(x, -34, PI)
    else:
        D['mond'] = mondscheibe(RI); wolkenmeer(); N = Netz('berge'); bs = stoff('bergst', '#3a4a70', '#1a2442', rau=.95, skala=.08, beule=.8, bskala=.5); [berg(N, x, y, h, bs, i) for i, (x, y, h) in enumerate(((-74, 128, 20), (-40, 170, 34), (62, 140, 26), (100, 190, 44), (-120, 180, 40), (28, 205, 18), (-90, -40, 14), (90, -30, 20), (-30, -120, 26), (50, -140, 30)))]; N.fertig(winkel=30, gewicht=False)
        N = Netz('sterne'); s2 = leuchte('sternl', '#e8f0ff', 3.2); [N.add(kugel(g, g, g, 6), s2, (330 * math.cos(b) * math.sin(a), 330 * math.cos(b) * math.cos(a), 330 * math.sin(b))) for a, b, g in ((R.uniform(0, TAU), R.uniform(.30, 1.45), R.uniform(.18, .45)) for _ in range(170))]; N.fertig(gewicht=False).visible_shadow = False
    [setattr(a, 'location', (0, 0, -80)) for a in A]
    N = Netz('laternen'); D['lat'] = [laterne2(x, y, N) for x, y in (((-8.6, 5), (8.6, 5), (-8.6, -9), (8.6, -9)) if not mond else ((-8.6, -9), (8.6, -9)))]; D['fl'] = [N.fertig(gewicht=False, winkel=50)]; not mond and D['lat'].append(birne((0, 13.0, 6.2), 700, '#ffa040', .5))
    n = nilo(); b = bram(); glefe(n); torschild(b); D.update(nilo=n, bram=b, rn=Risse(n, dict(kopf=7, rumpf=5, armR=4, armL=3, beinL=2, beinR=2), 5, GOLD, 1.0, 2.6), rb=Risse(b, dict(kopf=7, rumpf=8, armR=6, armL=5, beinL=4, beinR=4), 8, GOLD, 1.0, 2.6)); D['schild'] = b.schild; D['glefe'] = n.waffe
    D['sst'] = klon(b.schild); D['sst'].location = (3.3, 8.7, 1.55); D['sst'].rotation_euler = (-.22, 0, .25); D['sst'].scale = (1.17,) * 3
    D['tn'] = tropfen(n, 17, 4) if not mond else None; D['tb'] = tropfen(b, 17, 9) if not mond else None
    W = [soldat(i) for i in range(4)]; D['W'] = W; D['rw'] = [Risse(F, dict(kopf=(3, 5, 2, 4)[i], rumpf=3, armL=2, armR=2), 20 + i, GOLD, 1.0, 2.6) for i, F in enumerate(W)]; [D.update({f'w{i}': F}) for i, F in enumerate(W)]
    if mond:
        k = koenig(); D.update(koenig=k, rk=Risse(k, dict(kopf=7, rumpf=9, armR=6, armL=5, beinL=4, beinR=4), 31, GOLD, 1.1, 2.8), mila=mila()); D['rm'] = Risse(D['mila'], dict(kopf=1), 3, GOLD, 1.0, 2.6); [speer(F) for F in W]; D['heer'] = punkt('heer')
        for i, F in enumerate(W): F.pose(0, 0, aR=(.5, .08), aL=(.1, .08)); F.waffe.rotation_euler = (-1.05, 0, 0); F.gesichtsbild(('ernst', 'wut', 'neutral', 'ernst')[i]); D['rw'][i].setz(1); schar(F, [(((q * 4 + i) % 6 - 2.5) * 3.2 + ((q * 4 + i) // 6 % 2) * 1.4, ((q * 4 + i) // 6) * 3.2, 0) for q in range(5)], D['heer'], i, .06); weg(F)
    D['br'] = Brocken(60, 2, stoff('brockr', '#4a5264', '#1c2230', rau=.6, skala=2, beule=.8, bskala=5)); D['br_'] = D['br'].w; D['stern'] = Stern(); D['funken'] = Funken(); D['gold'] = Funken(26, 2, 7, GOLD); D['krone'] = Krone(); D['krone2'] = Krone(40, 8); D['spur'] = Spur(); D['kw'] = [D['krone'].w, D['krone2'].w]; D['rl'] = birne((0, 0, -50), 0, '#ff9a38', .5); D['aa'] = D['asche'] = Wetter(0.0 if mond else 1.0)
    D['basis'] = D['fl']; D['dinge'] = [D[q] for q in ('nilo', 'bram', 'br_', 'sst')] + W + ([D['koenig'], D['mila'], D['heer']] if mond else []); lichter(D); r0 = D['reset']
    def reset():
        r0(); [zeig_(o, False) for K in (D['krone'], D['krone2'], D['funken'], D['gold']) for o in K.O]; D['stern'].pose(-1, []); zeig_(D['spur'].o, False); D['asche'].an = 0.0 if mond else 1.0; bpy.context.scene.world  # alles Kurze aus
        D['rn'].setz(1 if mond else 0); D['rb'].setz(1); [q.setz(1) for q in D['rw']]
        if mond: D['rk'].setz(0); D['rm'].setz(0); D['heer'].location = (0, 0, 0); D['heer'].rotation_euler = (0, 0, 0)
    D['reset'] = lambda: (reset(), [zeig_(D[f'fs{i}'], False) for i in range(9) if f'fs{i}' in D], [setattr(F.w, 'scale', (F.gr,) * 3) for F in D['W']], setattr(D['schild'], 'location', (-.25, 0, -1.25)), setattr(D['glefe'], 'rotation_euler', (.3, 0, 0))); return D
ORTE.update(r=lambda: platz(False), m=lambda: platz(True))
# ------------------------------------------------ Kampf-Hilfen
WACH = dict(rumpf=(.12, .25, 0), kopf=(.02, -.2, 0), aR=(.95, .15), aL=(.75, .05), w=.15, bL=.35, bR=-.40, hoch=-.12)
AUS = dict(oben=dict(rumpf=(-.28, .35, 0), kopf=(.05, -.2, 0), aR=(2.75, .15), aL=(1.6, .1), w=-.25, wd=0, bL=.10, bR=-.55, hoch=-.05, aRd=0), quer=dict(rumpf=(.05, -.95, .05), kopf=(0, .7, 0), aR=(1.35, .75), aL=(.6, .4), w=1.25, wd=0, bL=.2, bR=-.55, hoch=-.25), rueck=dict(rumpf=(.10, .85, -.05), kopf=(0, -.6, 0), aR=(1.35, -.65), aL=(-.3, .5), w=1.25, wd=0, bL=.45, bR=-.35, hoch=-.25), unten=dict(rumpf=(.35, .4, 0), kopf=(-.3, -.2, 0), aR=(-.55, .15), aL=(.8, .2), w=1.2, wd=0, bL=.35, bR=-.65, hoch=-.38), stich=dict(rumpf=(-.05, -.55, 0), kopf=(0, .5, 0), aR=(.35, .25), aL=(1.2, .1), w=1.1, wd=0, bL=.15, bR=-.55, hoch=-.2))
HIEB = dict(oben=dict(rumpf=(.48, -.30, 0), kopf=(-.25, .2, 0), aR=(1.05, -.05), aL=(-.4, .3), w=.75, bL=.75, bR=-.60, hoch=-.38), quer=dict(rumpf=(.20, .80, .08), kopf=(0, -.5, 0), aR=(1.45, -.35), aL=(-.5, .5), w=1.35, bL=.65, bR=-.55, hoch=-.30), rueck=dict(rumpf=(.15, -.75, -.08), kopf=(0, .55, 0), aR=(1.45, .70), aL=(.6, .4), w=1.35, bL=.60, bR=-.60, hoch=-.30), unten=dict(rumpf=(-.15, -.25, 0), kopf=(.1, .2, 0), aR=(1.95, .05), aL=(-.3, .4), w=1.0, bL=.55, bR=-.50, hoch=.0), stich=dict(rumpf=(.30, .45, 0), kopf=(-.2, -.4, 0), aR=(1.50, -.05), aL=(-.6, .3), w=1.50, bL=.85, bR=-.75, hoch=-.42))
def angriff(F, L, x0, y=0.0, d=HP, richt=(1, 0), anfang=0.0):
    """L = [(zeit des Treffers, art, weg entlang der Richtung)] -> Kampf; vor jedem Hieb ausholen"""
    ort = lambda s: dict(x=x0 + richt[0] * s, y=y + richt[1] * s, dreh=d); K = [(anfang, {**WACH, **ort(L[0][2] - 1.2)})]; v = anfang; sv = L[0][2] - 1.2
    for t, art, s in L:
        a = max(v + .05, t - .19); K += [(a, {**AUS[art], **ort(sv + (s - sv) * .35)}, 'aus'), (t, {**HIEB[art], **ort(s)}, 'hieb'), (t + .055, {**HIEB[art], **ort(s - .10)}, 'halt')]; v = t + .055; sv = s
    K.append((v + .28, {**WACH, **ort(sv - .25)}, 'sanft')); return Kampf(F, K)
BLOCK = dict(rumpf=(.10, -.15, 0), kopf=(.05, .1, 0), aL=(1.10, .0), aR=(.25, .30), w=.4, wd=0., bL=.30, bR=-.35, hoch=-.12)
def abwehr(F, L, x0, y=0.0, d=-HP, richt=(1, 0), anfang=0.0, wucht=.35):
    """Schildmann: bei jedem Treffer ein Ruck nach hinten; L wie bei angriff"""
    ort = lambda s: dict(x=x0 + richt[0] * s, y=y + richt[1] * s, dreh=d); W = dict(oben=((1.65, .0), -.05), quer=((1.10, -.15), .0), rueck=((1.10, .15), .0), unten=((.75, .0), .10), stich=((1.15, 0), 0)); K = [(anfang, {**BLOCK, **ort(L[0][2])})]
    for i, (t, art, s) in enumerate(L):
        a, r = W[art]; K += [(t - .02, {**BLOCK, **ort(s), 'aL': a, 'rumpf': (r + .15, -.15, 0)}, 'sanft'), (t + .05, {**BLOCK, **ort(s + wucht), 'aL': (a[0] + .16, a[1]), 'rumpf': (r - .14, -.05, 0), 'hoch': -.22}, 'halt')]
    K.append((L[-1][0] + .35, {**BLOCK, **ort(L[-1][2] + wucht)}, 'sanft')); return Kampf(F, K)
def einmal(D, name, bau):
    if name not in D: D[name] = bau()
    return D[name]
def treffer(K, L, q=.55): f = K.klinge(); return [(t, tuple(np.array(f(t)[0]) * (1 - q) + np.array(f(t)[1]) * q), 1.0) for t, _, _ in L]
def zeige(D, t, H, B, L, spur=True, st=1.0):
    """ein Bild Kampf: beide stellen, Bogen, Sterne, Funken, Wasser"""
    H.stell(t); B and B.stell(t); X = einmal(D, 'tr' + str(id(H)), lambda: treffer(H, L)); D['stern'].pose(t, X, st); D['funken'].pose(t, X, st); D['spur'].pose(t, H.klinge((0, -3.92, 0), (0, -4.36, 0))); f = [(z, (H.werte(z)['x'], H.werte(z)['y'], 0), .55) for z, _, _ in L]; D['krone'].pose(t, f); return X
def ruck(t, X, st=.10): return max([st * math.exp(-16 * (t - z)) for z, _, _ in X if t >= z] or [0])
def gewitter(D, t, zeiten, st=7.0): D['blitz'].data.energy = max([st * (1 if t - z < .07 else .25 if t - z < .10 else .8 if t - z < .17 else .8 * math.exp(-9 * (t - z - .17))) for z in zeiten if 0 <= t - z < .7] or [0])
def gluehen(D, wo, watt): D['rl'].location = (wo[0], wo[1] - .4, wo[2] - .9); D['rl'].data.energy = watt * .36  # von unten, sonst werden die Haare gelb
