"""Welt für „He Forgets Me Every Night“ (562): Salzküste bei Nacht, Schiffsgerippe, dunkler Leuchtturm; Teil 2 endet im Morgenlicht.
Eigene Figuren: Korr (Harpune, Zettel am Mantel), Wren (Laterne), Salzhunde, der Salzkönig (Kristallkrone, Erinnerungen leuchten in seiner Brust)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.kettenwelt import *; from bauten import holz; from held import tuch; from duell import *; import bestie as BE, festung, mund, random as _r
from filme.risswelt import WACH, AUS, HIEB, BLOCK, angriff, einmal, treffer, ruck, gewitter
ORTE.clear(); HP = PI / 2; EIS = '#58d8ff'
mund.MUND.wer = dict(korr='korr', wren='wren')  # nach dem Import oben, sonst gelten Namen und Orte aus 560
# ------------------------------------------------ Figuren
def harpune(F):
    """lange Walfang-Harpune aus Bronze mit Widerhaken und Tau, in der rechten Hand"""
    W = punkt('harpune', F.armR, (0, -.05, -1.50)); W['beweglich'] = 1; N = Netz('harpune'); h = holz('#3a2c22'); e = eisenst('#9a7a48', .32); k = stoff('hspitze', '#d8c8a4', '#7a6a4c', rau=.2, metall=.9, skala=2, menge=.4, lack=.4); tau = tuch('#b8a888')
    N.add(rohr([(0, 2.0, 0), (0, 0, 0), (0, -2.5, 0)], .085, 12), h); [N.add(rohr([(0, y, 0), (0, y - .2, 0)], .13, 12), e) for y in (2.0, .6, -.5, -2.3)]; N.add(rohr([(0, -2.4, 0), (0, -3.3, 0)], .055, 10), e)
    N.add(prisma([(0, -.95), (.24, -.10), (.08, -.02), (.08, .30), (-.08, .30), (-.08, -.02), (-.24, -.10)], .07), k, (0, -3.45, 0), (HP, 0, HP)); N.add(prisma([(0, -.95), (.24, -.10), (.08, -.02), (.08, .30), (-.08, .30), (-.08, -.02), (-.24, -.10)], .07), k, (0, -3.45, 0), (HP, HP, HP))
    N.add(rohr([(.13 * math.cos(a * 1.0), 1.5 - a * .035, .13 * math.sin(a * 1.0)) for a in np.linspace(0, 50, 160)], .035, 6), tau); N.fertig(W, gewicht=False); W.scale = (.9,) * 3; F.waffe = W; return W
def zettel(F, n=22, saat=4):
    """seine Erinnerungen: beschriebene Zettel, mit Nägeln am Mantel"""
    R = _r.Random(saat); p = stoff('zettel', '#e8dcbc', '#b8a47c', rau=.9, skala=3, menge=.5, beule=.2, bskala=12); t = stoff('tinte', '#2a2420', rau=1); g = eisenst('#4a4640', .4); N = Netz('zettel')
    for i in range(n):
        v = -1 if i < n * .55 else 1; x = R.uniform(-.82, .82); z = R.uniform(.25, 1.55); w = R.uniform(.24, .36); h = R.uniform(.30, .44); a = R.uniform(-.35, .35); y = v * (.54 + .006 * (i % 5)); N.k(p, w, .015, h, x, y, z, .004, (0, a, 0))
        for j in range(4): N.k(t, w * R.uniform(.5, .75), .006, .018, x, y + v * .010, z + h * .28 - j * h * .17, .001, (0, a, 0))
        N.add(kugel(.03, .02, .03, 8), g, (x + math.sin(a) * h * .4, y + v * .02, z + h * .42))
    o = N.fertig(F.rumpf, gewicht=False); return o
def vollbart(F, c='#5a2616', c2='#a8603c', saat=7):
    """dichter Bart aus einzelnen Strähnen am Kopf, der Mund bleibt frei"""
    R = _r.Random(saat); S1 = [stoff('bart' + str(i), q, klar(q, .62), rau=.62, skala=7, streck=(1, 1, .12), menge=.8, beule=.5, bskala=26, bstreck=(1, 1, .1), glanz=.25) for i, q in enumerate((c, c2, klar(c, 1.25)))]; N = Netz('bart')
    def locke(P, r, n=9):
        Q = [np.array(p, float) for p in P]; L = []
        for i in range(n + 1): t = i / n; L.append(tuple(Q[0] * (1 - t) ** 2 + Q[1] * 2 * t * (1 - t) + Q[2] * t * t))
        N.add(rohr(L, [max(.006, r * (.72 + .5 * math.sin(PI * min(1, i / n * 1.25))) * (1 - (i / n) ** 3)) for i in range(n + 1)], 8), S1[R.randrange(3)])
    for lage in range(3):
        for i in range(15):
            u = -1 + 2 * i / 14 + R.uniform(-.03, .03); x = .60 * u; mitte = 1 - abs(u); oben = .17 + (.34 * max(0, abs(u) - .45) / .55 if lage else 0) - .05 * lage; y = -.60 - .035 * (2 - lage); lang = (.34 + .34 * mitte) * R.uniform(.8, 1.1) * (1 - .12 * lage)
            locke([(x, y, oben), (x * 1.04, y - .10 - .05 * mitte, oben - lang * .5), (x * .80 + R.uniform(-.03, .03), y + .02 - .06 * mitte, oben - lang)], .070)
    for v in (-1, 1):
        for i in range(7): z = .62 - .09 * i; locke([(v * .625, -.48 + .02 * i, z), (v * .67, -.50, z - .16), (v * .60, -.56, z - .32)], .062)
        for i in range(4): locke([(v * (.03 + .05 * i), -.615, .405 - .008 * i), (v * (.16 + .05 * i), -.665, .40 - .02 * i), (v * (.33 + .03 * i), -.635, .27 - .035 * i)], .040)
    return N.fertig(F.kopf, gewicht=False)
def laterne(F):
    """Wrens Laterne in der linken Hand"""
    W = punkt('wlat', F.armL, (0, -.15, -1.72)); W['beweglich'] = 1; N = Netz('wlat'); e = eisenst('#7a5a30', .35); N.add(rohr([(.22 * math.cos(a), 0, .12 + .22 * math.sin(a)) for a in np.linspace(0, PI, 12)], .03, 8), e); N.k(e, .52, .52, .10, 0, 0, .06, .03); N.k(leuchte('wlglas', '#ffb050', 3.0), .36, .36, .52, 0, 0, -.26, .05); N.k(e, .52, .52, .10, 0, 0, -.58, .03); [N.k(e, .05, .05, .56, a * .2, b * .2, -.26, .01) for a in (-1, 1) for b in (-1, 1)]; N.fertig(W, gewicht=False); F.lat = W; return W
def korr(): return Held('korr', '#b98a68', ('zurueck', '#5a2a1a', '#a8674a'), dict(iris='#9ac8a8', brauen=1.8, stoppel=1, ringe=1, braue='#5a2616'), dict(art='held', c='#3c5a50', c2='#a89468', hose='#2c3034', arm='aermel', ca='#3c5a50', metall='#9a7a48', stiefel='#241e1a', extra=['schoss', ('kragen', '#8a7a58'), ('schulter', '#5a4a34')]), gr=1.2, saat=81)
def wren(): return Held('wren', '#d8a888', ('bob', '#7a3016', '#dd7a3c'), dict(iris='#9ac8a8', wimpern=1, gross=1.25, braue='#7a3016'), dict(art='rin', c='#c8962c', c2='#e8dcc0', arm='aermel', ca='#c8962c', hose='#3a3430', extra=['schoss']), gr=.72, saat=83)
def kristall(N, st, p, l, r, rot): N.add(dreh([(0, 0), (r, l * .12), (r * .82, l * .72), (0, l)], 6), st, p, rot, glatt=False)
def schnauze(N, k, saat=2):
    """Salzkruste wächst über die Nase: ein scharfer Schnabel aus Kristall"""
    Y, Z0 = -.95, 8.55; R = _r.Random(saat); N.add(kugel(.24, .17, .21, 14), k, (0, Y - 1.56, Z0 + .19)); [kristall(N, k, (x, y, z), l, r, (w, n, 0)) for x, y, z, l, r, w, n in ((0, Y - 1.34, Z0 + .42, .95, .20, 2.25, 0), (.15, Y - 1.30, Z0 + .34, .74, .15, 2.20, -.16), (-.15, Y - 1.30, Z0 + .34, .70, .15, 2.20, .16), (.07, Y - .95, Z0 + .66, .62, .13, 1.55, -.1), (-.08, Y - .80, Z0 + .80, .58, .12, 1.45, .12))]
def salzhund(name='salzhund', gr=.62):
    """gebeugtes Wesen aus nassem Salz: bleich, Kristallkamm auf dem Rücken, blaues Licht in den Rissen"""
    b = BE._kopfform(BE.mensch(schulter=1.6, brust=1.0, arm=1.12, bauch=.55, mager=.5, hals=.6), -.95, 8.55); s = BE.Bestie(name, b, BE.hautmonster('salzhaut', '#2a353b', '#84959b', EIS, 5.0, risse=.42, rau=.42, rissgr=1.4, ohne=8.3), .08, gr); kn = BE.knochenst('#c4d0d0', 'salzkn'); BE._maske(s, kn, leuchte('salzauge', EIS, 24), -.95, 8.55, lambda y, z: [([(.42, y + .2, z + .8), (.9, y + .8, z + 1.2), (1.1, y + 1.4, z + 1.9)], .19)])
    N = Netz('kamm'); k = stoff('salzkri', '#d8ecf0', '#8fb4c0', rau=.12, skala=2, menge=.5, lack=.8); R = _r.Random(3); [kristall(N, k, (R.uniform(-.5, .5), .75, 8.0 - .32 * i), R.uniform(.7, 1.4), .16, (-1.0 + R.uniform(-.2, .2), R.uniform(-.4, .4), 0)) for i in range(8)]; s.teil('brust', N, 30); N = Netz('schnauze'); schnauze(N, k); s.teil('kopf', N, 30); return s
def salzkoenig(name='salzkoenig', gr=1.5):
    """das letzte Wesen: riesig, Krone aus Salzkristallen, in der Brust leuchten 999 Erinnerungen"""
    b = BE._kopfform(BE.mensch(schulter=2.35, brust=1.3, arm=1.2, bauch=.78, mager=.12, hals=.5), -.95, 8.55); s = BE.Bestie(name, b, BE.hautmonster('skhaut', '#1a242b', '#6f838c', EIS, 7.0, risse=.66, rau=.36, rissgr=1.5, ohne=8.3, kern_=(0, -.4, 7.0, 3.6)), .08, gr); kn = BE.knochenst('#cfdada', 'skkn'); BE._maske(s, kn, leuchte('skauge', '#a8f0ff', 40), -.95, 8.55, lambda y, z: [([(.60, y + .3, z + .3), (1.3, y + .5, z - .1), (1.5, y - .5, z - .5)], .20)])
    k = stoff('salzkri', '#d8ecf0', '#8fb4c0', rau=.12, skala=2, menge=.5, lack=.8); N = Netz('krone'); [kristall(N, k, (.72 * math.sin(a), -.85 + .62 * math.cos(a), 9.35), 1.2 + .9 * abs(math.cos(a * 1.5)), .20, (-.45 * math.cos(a), .45 * math.sin(a), a)) for a in np.linspace(0, TAU, 12)[:-1]]; schnauze(N, k, 6); s.teil('kopf', N, 30); R = _r.Random(5)
    N = Netz('ruecken'); [kristall(N, k, (R.uniform(-1.5, 1.5), .8, R.uniform(6.6, 8.2)), R.uniform(1.0, 2.6), .26, (-1.1 + R.uniform(-.3, .3), R.uniform(-.5, .5), 0)) for _ in range(13)]; s.teil('brust', N, 30)
    for q, v in (('L', 1), ('R', -1)): N = Netz('schulterk'); [kristall(N, k, (v * R.uniform(2.2, 2.8), R.uniform(-.3, .4), 8.0), R.uniform(.8, 1.7), .22, (R.uniform(-.5, .3), v * R.uniform(.2, .8), 0)) for _ in range(5)]; s.teil('oberarm' + q, N, 30)
    return s
# ------------------------------------------------ Erinnerungs-Lichter
class Licht:
    """kleine leuchtende Glasscherben, die eine Bahn entlang fliegen (eine Erinnerung verlässt jemanden)"""
    def __init__(s, n=26, saat=4, c=EIS):
        R = np.random.default_rng(saat); st = leuchte('erinn' + c, c, 3.2); s.r = R.random((n, 6)); s.O = []
        for i in range(n): N = Netz('er'); g = .05 + .07 * s.r[i, 0]; N.add(prisma([(-g, 0), (0, -g * 1.6), (g * .8, 0), (0, g * 1.3)], .012), st, glatt=False); o = N.fertig(gewicht=False); o.visible_shadow = False; o['beweglich'] = 1; s.O.append(o)
        s.l = birne((0, 0, -60), 0, c, .5)
    def aus(s): [zeig_(o, False) for o in s.O]; s.l.data.energy = 0
    def strom(s, t, A, B, dauer=1.2, watt=260):
        A, B = np.array(A, float), np.array(B, float); s.l.data.energy = watt * max(0, min(1, t * 4)) * max(0, min(1, (dauer + .5 - t) * 3)); s.l.location = tuple(A + (B - A) * min(1, max(0, t / dauer)) + (0, -.8, 0))
        for i, o in enumerate(s.O): r = s.r[i]; q = (t - r[1] * .45) / (dauer * (.7 + .4 * r[2])); zeig_(o, 0 < q < 1); q = min(1, max(0, q)); w = math.sin(PI * q); o.location = tuple(A + (B - A) * q * q * (3 - 2 * q) + w * np.array([(r[3] - .5) * 2.4, (r[4] - .5) * 1.6, .9 + (r[5] - .5) * 1.8])); o.rotation_euler = (t * 5 + i, t * 4, i)
    def schwarm(s, T, mitte, gr=1.6, watt=200):
        s.l.data.energy = watt; s.l.location = (mitte[0], mitte[1] - .8, mitte[2])
        for i, o in enumerate(s.O): r = s.r[i]; zeig_(o, True); a = T * (.4 + r[1]) + i * 2.4; o.location = (mitte[0] + gr * (.4 + .8 * r[2]) * math.cos(a), mitte[1] + gr * .7 * (.4 + .8 * r[3]) * math.sin(a), mitte[2] + gr * (r[4] - .5) * 1.8 + .15 * math.sin(T * 2 + i)); o.rotation_euler = (T * 2 + i, T, i)
class Flocken:
    """Salz weht waagrecht durchs Bild"""
    def __init__(s): s.a = festung.Asche(170, 0.0, 9); s.an = 1.0
    def pose(s, T, mitte=None):
        s.a.pose(T, tuple(bpy.context.scene.camera.location + bpy.context.scene.camera.rotation_quaternion @ Vector((0, 0, -8))), (15, 15, 13), (4.5, 0, 0)); nass_zeit(T, .05)
# ------------------------------------------------ Küste
def schiff(N, x, y, d, l=26, saat=2):
    """Gerippe eines gestrandeten Walfängers"""
    R = _r.Random(saat); h = holz('#2c2620'); c, s_ = math.cos(d), math.sin(d); g = lambda a, b, z: (x + a * c - b * s_, y + a * s_ + b * c, z); N.add(rohr([g(a, 0, .3 + 1.4 * abs(a / l * 2) ** 3) for a in np.linspace(-l / 2, l / 2, 16)], .42, 10), h)
    for i in range(11):
        a = -l / 2 + 2 + i * (l - 4) / 10; b = 4.2 * (1 - (2 * a / l) ** 2 * .75)
        for v in (-1, 1): H = R.uniform(.55, 1.0) * 8.5; N.add(rohr([g(a, v * b * w, H * z) for w, z in ((0, .03), (.55, .06), (.95, .30), (1.05, .62), (.92, 1.0))], [.30, .28, .25, .20, .12], 8), h)
    N.add(rohr([g(-2, 0, 0), g(-3.4, .4, 15)], [.42, .22], 10), h); N.add(rohr([g(-5.6, .2, 10.6), g(.2, .3, 11.4)], .16, 8), h)
def kueste(morgen=False):
    RI = (-.32, 1, .20)
    if morgen: himmel2('#d8a08a', '#4a5a86', .95, RI, .30, '#5a7ab4', '#f0b890')
    else: himmel2('#3e5a64', '#0a161c', .85, RI, .62, '#0c2430', '#2c5460')
    D = dict(sonne=sonne(6.5 if morgen else 5.4, '#ffc08c' if morgen else '#a8dcec', (-6, 14, 7), .8), kalt=sonne(2.2 if morgen else 1.6, '#8fa8e0' if morgen else '#4a8a9c', (9, -8, 9), 3.0), vorn=flaechenlicht((0, -300, 5), (0, -290, 5), 2.4, 1, '#ffd8a8'), _ao=1); D['blitz'] = sonne(0, '#d0f4ff', (-6, 6, 12), .6)
    N = Netz('boden'); N.k(nassst('salzboden', '#66757c', '#2c383e', (4.4, 3.2), '#c8d4d6', .55), 320, 320, 1, 0, 0, -.5); N.fertig(); R = _r.Random(8); k = stoff('salzkri', '#d8ecf0', '#8fb4c0', rau=.12, skala=2, menge=.5, lack=.8)
    N = Netz('kristalle')
    for i in range(46):
        x, y = R.uniform(-34, 34), R.uniform(-26, 46)
        if abs(x) < 8.5 and -20 < y < 10: continue
        g = R.uniform(.6, 1.0) * (1 + max(0, y) * .045); [kristall(N, k, (x + R.uniform(-.8, .8) * g, y + R.uniform(-.8, .8) * g, -.2), R.uniform(1.0, 3.4) * g, R.uniform(.22, .46) * g, (R.uniform(-.5, .5), R.uniform(-.5, .5), R.uniform(0, 6))) for _ in range(5)]
    N.fertig(winkel=25); N = Netz('schiff'); schiff(N, 13, 24, .5); schiff(N, -26, 44, -.4, 30, 5); N.fertig(winkel=50); M = mauerst('#5a666a', 'turmst'); da = stoff('turmdach', '#24343a', '#101a1e', rau=.5, skala=2, beule=.5, bskala=6)
    N = Netz('leuchtturm'); festung.turm(N, -15, 38, 3.4, 27, M, da, leuchte('turmlicht', '#ffb050' if morgen else '#1c2a2e', 4.0 if morgen else .2), saat=4); N.fertig(winkel=45); N = Netz('klippen'); bs = stoff('klippst', '#2c3c42', '#141e22', rau=.95, skala=.08, beule=.8, bskala=.5); [berg(N, x, y, h, bs, i) for i, (x, y, h) in enumerate(((-90, 120, 26), (-54, 150, 34), (70, 130, 30), (110, 160, 44), (-130, 100, 30), (28, 190, 20)))]; N.fertig(winkel=30, gewicht=False)
    ko = korr(); vollbart(ko); harpune(ko); D['zettel'] = zettel(ko); w = wren(); laterne(w); harpune(w); w.waffe.scale = (1.35,) * 3; w.zet = zettel(w, 3, 11); ko.name_ = 'korr'; w.name_ = 'wren'; D.update(korr=ko, wren=w, wl=birne((0, 0, -50), 0, '#ffa850', .3)); D['koenig'] = salzkoenig(); D['kl'] = birne((0, 0, -50), 0, EIS, 1.2)
    if not morgen: D['hund'] = salzhund(); D['hund2'] = salzhund('salzhund2', .58)
    D['br'] = Brocken(60, 2, stoff('brocks', '#a8b8bc', '#5a6a70', rau=.5, skala=2, beule=.8, bskala=5)); D['br_'] = D['br'].w; D['stern'] = Stern(); D['funken'] = Funken(30, 3, 2, '#bff0ff'); D['krone'] = Krone(); D['spur'] = Spur(); D['er'] = Licht(); D['er2'] = Licht(34, 9); D['asche'] = Flocken()
    D['basis'] = []; D['dinge'] = [D[q] for q in ('korr', 'wren', 'koenig', 'hund', 'hund2', 'br_') if q in D]; lichter(D); r0 = D['reset']
    def reset(): r0(); [zeig_(o, False) for K in (D['krone'], D['funken']) for o in K.O]; D['stern'].pose(-1, []); zeig_(D['spur'].o, False); D['er'].aus(); D['er2'].aus(); D['korr'].waffe.rotation_euler = (.3, 0, 0); D['korr'].waffe.location = (0, -.05, -1.50); zeig(D['wren'].waffe, False); zeig(D['wren'].zet, False); D['wren'].waffe.rotation_euler = (.3, 0, 0)
    D['reset'] = reset; return D
ORTE.update(k=lambda: kueste(False), d=lambda: kueste(True))
# ------------------------------------------------ Helfer
def lampe(D, watt=150):
    """Licht der Laterne folgt Wrens Hand"""
    bpy.context.view_layer.update(); p = D['wren'].lat.matrix_world @ Vector((0, -.1, -.3)); D['wl'].location = (p.x, p.y - .5, p.z); D['wl'].data.energy = watt
def riese(D, x, y, T, w=None, dreh_=0.0, z=0.0, watt=1500, wild=.3):
    """Salzkönig atmet, Licht in der Brust pulst"""
    q = math.sin(T * 1.7); M = D['koenig']; M.pose(x, y, z, dreh_, 0, misch(w or RUHE, {'brust': ((w or RUHE).get('brust', (0, 0, 0))[0] + .05 * q, 0, .02 * math.sin(T * .9)), 'kiefer': ((w or RUHE).get('kiefer', (0, 0, 0))[0] + .05 * abs(q), 0, 0)}, 1.0)); p = M.ort('brust', (0, -2.6, 7.2)); D['kl'].location = tuple(p); D['kl'].data.energy = watt * (.8 + .2 * q); return M
MAUL = lambda T, st=.35: {'kiefer': (.12 + st * abs(math.sin(T * 7.3)) * (.6 + .4 * math.sin(T * 3.1)), 0, 0)}
_steh = steh
def aufrecht(F, aR=(.04, .06)): F.waffe.location = (0, -.66, -1.62); F.waffe.rotation_euler = (-HP + aR[0], 0, 0)   # Harpune senkrecht wie ein Stab
def steh(F, *a, **k):
    _steh(F, *a, **k)
    if F.name_ == 'korr': aufrecht(F, k.get('aR', (.04, .06)))
KL = ((0, -4.20, 0), (0, -4.42, 0))   # nur die Spitze zieht den hellen Bogen
def spricht(T, *nr):
    """Kiefer des Salzkönigs bewegt sich nur, solange er redet"""
    return MAUL(T) if any(S_.Z(n) - .05 <= T <= S_.Z(n + '.ende') + .05 for n in nr) else {}
def fg(F, t, L, au, blick=(0, 0), lid=0):
    """Figur aus Kampf-Haltungen stellen, mit Gesicht"""
    K = Kampf(F, L); K.stell(t); F.gesichtsbild(au, blick, lid); return K
def zerfall(D, M, t, p, st=1.0):
    """Salzwesen zerspringt in Brocken"""
    zeig(M.w, t < 0)   # immer ausdrücklich: die Feder-Rechnung ruft die Szene auch zu anderen Zeiten auf
    if t >= 0: D['br'].pose(p, t, st, 0.0)
    else: D['br'].pose((0, 0, -30), -1)
LEHN = {**RUHE, 'huefte': (.16, 0, 0), 'bauch': (.22, 0, 0), 'brust': (.30, 0, 0), 'hals': (.05, 0, 0), 'kopf': (-.05, 0, 0), 'oberarmL': (-.55, -.25, 0), 'oberarmR': (-.55, .25, 0), 'unterarmL': (-.7, 0, 0), 'unterarmR': (-.7, 0, 0), 'beinL': (-.30, 0, 0), 'beinR': (-.05, 0, 0), 'wadeL': (.30, 0, 0), 'wadeR': (.15, 0, 0)}
HOLT = {**RUHE, 'brust': (-.15, .35, 0), 'oberarmR': (-2.7, .35, 0), 'unterarmR': (-.9, 0, 0), 'oberarmL': (.35, -.5, 0), 'kiefer': (.45, 0, 0), 'beinL': (-.35, 0, 0), 'wadeL': (.3, 0, 0), 'beinR': (.2, 0, 0)}
SCHLAG = {**BEUGEN, 'brust': (.55, -.30, 0), 'oberarmR': (-1.35, .10, 0), 'unterarmR': (-.15, 0, 0), 'oberarmL': (.6, -.6, 0), 'unterarmL': (-.8, 0, 0), 'kiefer': (.5, 0, 0)}
