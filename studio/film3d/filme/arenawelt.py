"""Welt für „One Handshake“ (554): die große Arena vor dem Tor (Ort a) und das Dorf (Ort d). Ein Händedruck verleiht die ganze Kraft; Kraft ist goldenes Licht."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.kettenwelt import *; from bauten import haus, holz; from riese import *; from filme.letztwelt import haeuser, rauchst; from filme.namenwelt import Schall, gross, durchsichtig
import random as _r
ORTE.clear(); GOLD = (1, .72, .28); KY = 26.0
# ------------------------------------------------ Besetzung
def wim(name='wim', gr=.84): return Held(name, '#f0cdb0', ('wild', '#a8522a', '#e08a4a'), dict(iris='#4a9ad0', gross=1.2, ringe=1, narben=[(16, 64, 30, 78, 'schmutz'), (66, 60, 78, 74, 'schmutz')]), dict(art='volk', c='#4e5a66', c2='#a89878', arm='aermel', ca='#a89878', hose='#3a3026', armband=0, extra=['kragen']), gr=gr, saat=71)
def champion():
    F = Held('champion', '#b87e58', ('lang', '#e0b050', '#a87428'), dict(iris='#f0b020', brauen=1.5, stoppel=1, narben=[(20, 40, 34, 70, 'narbe')]), dict(art='legende', c='#54301c', wappen='#ffb030', arm='platten', knie='platte', metall='#f0b440', stachel=1, hose='#2a1c18', extra=['schulter', ('fell', '#4a3626'), ('umhang', '#7a4a10')]), gr=1.4, saat=73); return F
def helmbau():
    P = punkt('helm'); N = Netz('helm'); g = stoff('helmgold', '#c08a2c', '#5a3408', rau=.28, metall=.9, skala=2, menge=.7, beule=.25, bskala=10); d = eisenst('#3a2c20'); kn = knochenst('#d8c8a0', 'helmhorn')
    N.add(dreh([(.90, 0), (.95, .02), (.96, .26), (.92, .55), (.74, .88), (.40, 1.08), (0, 1.14)], 36), g); N.add(dreh([(.93, .02), (1.02, .04), (1.02, .20), (.95, .22)], 36), d); [N.add(kugel(.06, .06, .06, 10), g, (1.0 * math.cos(a), 1.0 * math.sin(a), .12)) for a in np.linspace(0, TAU, 17)[:-1]]; N.k(d, .16, .14, .62, 0, -.98, -.16, .05); N.add(rohr([(0, -.9, .5), (0, -.5, 1.05), (0, .2, 1.25), (0, .8, .9)], [.10, .15, .15, .08], 10), d)
    for v in (-1, 1): horn([(v * .88, 0, .45), (v * 1.35, -.05, .60), (v * 1.70, -.15, 1.05), (v * 1.72, -.25, 1.65)], .24, kn, N)
    N.fertig(P, winkel=45, gewicht=False); return P
def hammerbau():
    P = punkt('hammer'); N = Netz('hammer'); hz = holz('#4a2e1a'); st = stoff('hammerstein', '#5a5660', '#22202a', rau=.7, skala=1.5, beule=.8, bskala=6); g = stoff('helmgold', '#c08a2c', '#5a3408', rau=.28, metall=.9); N.add(walze(.13, 5.2, 14), hz, (0, 0, 1.2)); [N.add(walze(.17, .12, 14), g, (0, 0, z)) for z in (-1.35, -.4, .6, 2.6)]; N.k(st, 2.7, 1.5, 1.5, 0, 0, 4.2, .16); [N.k(g, .22, 1.62, 1.62, x, 0, 4.2, .06) for x in (-1.0, 0, 1.0)]; [N.add(dreh([(.55, 0), (.5, .16), (0, .30)], 20), g, (v * 1.35, 0, 4.2), (0, v * PI / 2, 0)) for v in (-1, 1)]; N.fertig(P, winkel=45, gewicht=False); return P
def besenbau():
    B = punkt('besen'); N = Netz('besen'); hz = stoff('besenst', '#6a4a2a', '#3a2614', rau=.8, skala=2, streck=(6, 6, .5)); N.add(walze(.07, 4.4, 10), hz, (0, 0, .4)); N.k(hz, 1.0, .3, .22, 0, 0, -1.8, .04); R = _r.Random(2); bo = stoff('borsten', '#a8843a', '#6a4e1c', rau=.9); [N.add(rohr([(x, R.uniform(-.1, .1), -1.9), (x * 1.12, R.uniform(-.2, .2), -2.5)], [.03, .012], 5), bo) for x in np.linspace(-.46, .46, 60)]; N.fertig(B); return B
def loeffelbau():
    P = punkt('loeffel'); N = Netz('loeffel'); e = eisenst('#9a9488'); N.add(rohr([(0, 0, -1.1), (0, .05, 0), (0, 0, .9)], [.10, .06, .07], 10), e); N.add(kugel(.30, .09, .42, 20), e, (0, 0, 1.25)); N.fertig(P, winkel=60, gewicht=False); return P
def hand_an(F, o, v=-1, p=(0, -.12, -1.05), rot=(0, 0, 0), gr=1.0):
    """Gegenstand o in die Hand (v=1 links, -1 rechts) legen"""
    bpy.context.view_layer.update(); A = F.armL if v > 0 else F.armR; o.matrix_world = A.matrix_world @ Matrix.Translation(p) @ Euler(rot).to_matrix().to_4x4() @ Matrix.Scale(gr, 4)
def helm_an(F, o, q=0.0): bpy.context.view_layer.update(); o.matrix_world = F.kopf.matrix_world @ Matrix.Translation((0, 0, .66 + q))
class Strom:
    """goldene Kraft fließt von a nach b"""
    def __init__(s, n=34): s.w = punkt('strom'); s.O = []; g = leuchte('kraftperle', '#ffc040', 26); [(lambda N: (N.add(kugel(1, 1, 1, 10), g), s.O.append(N.fertig(s.w, gewicht=False))))(Netz('kp')) for _ in range(n)]; [setattr(o, 'visible_shadow', False) for o in s.O]; s.l = birne((0, 0, -50), 0, '#ffb838', 1.0)
    def pose(s, a, b, t, d=1.0, gr=1.0, watt=900):
        a, b = np.array(a, float), np.array(b, float); an = 0 <= t <= d + .5; s.l.location = tuple((a + b) / 2 + np.array([0, -1.2 * gr, .6 * gr])); s.l.data.energy = watt * math.sin(PI * klemm(t / (d + .5))) if an else 0
        for i, o in enumerate(s.O): u = (t * 1.5 - (i / len(s.O)) * d) * 1.4; o.hide_render = bool(not an or u < 0 or u > 1); r = .28 * gr * math.sin(PI * klemm(u)); f = i * 2.4 + t * 9; p = a + (b - a) * klemm(u) + np.array([math.cos(f), math.sin(f) * .6, math.sin(f)]) * r; o.location = tuple(p); o.scale = (.075 * gr * (1 + .5 * (i % 3)),) * 3
class Feuer:
    """große Flammen an festen Orten"""
    def __init__(s, P):
        s.w = punkt('feuer'); s.O = []
        for i, (x, y, z, g) in enumerate(P):
            N = Netz('fl'); [N.add(dreh([(0, 0), (.42 * q, .25 * q), (.46 * q, .7 * q), (.26 * q, 1.5 * q), (0, 2.5 * q)], 12), leuchte(m, c, st), (dx * (1 - q), -.12 * k, 0)) for k, (m, c, st, q, dx) in enumerate((('fla', '#ff4a0c', 5, 1.0, 0), ('flb', '#ff9a20', 9, .7, .3), ('flc', '#ffe080', 16, .42, -.3)))]; o = N.fertig(s.w, gewicht=False); o.location = (x, y, z); o.visible_shadow = False; s.O.append((o, g, i))
    def pose(s, T, st=1.0): [(setattr(o, 'scale', (g * st * (1 + .12 * math.sin(T * 7 + i)), g * st, g * st * (1 + .28 * math.sin(T * 9 + 2.1 * i) + .14 * math.sin(T * 17 + i)))), setattr(o, 'rotation_euler', (0, .16 * math.sin(T * 5 + i), 0))) for o, g, i in s.O]
# ------------------------------------------------ Riesen-Haltungen
STEHT = {**RUHE, 'brust': (.10, 0, 0), 'kopf': (.22, 0, 0), 'oberarmL': (-.10, -.18, 0), 'oberarmR': (-.10, .18, 0), 'unterarmL': (-.35, 0, 0), 'unterarmR': (-.35, 0, 0)}
WIEGT = {**STEHT, 'oberarmL': (-.62, .10, 0), 'oberarmR': (-.55, -.10, 0), 'unterarmL': (-1.25, .55, 0), 'unterarmR': (-1.15, -.55, 0), 'kopf': (.38, 0, .10)}  # als trüge er ein Kind
BRUELLT = {**SCHREI, 'brust': (-.12, 0, 0), 'kopf': (.02, 0, 0), 'kiefer': (.85, 0, 0)}
KNIET = {**NULL, 'huefte': (.10, 0, 0), 'bauch': (.30, 0, 0), 'brust': (.34, 0, 0), 'hals': (.0, 0, 0), 'kopf': (-.10, 0, 0), 'kiefer': (.06, 0, 0), 'beinL': (-1.60, -.12, 0), 'wadeL': (1.55, 0, 0), 'beinR': (.10, .10, 0), 'wadeR': (1.55, 0, 0), 'fussR': (.5, 0, 0), 'oberarmL': (-.35, -.35, 0), 'unterarmL': (-.5, 0, 0), 'oberarmR': (-.90, -.22, 0), 'unterarmR': (-1.15, 0, 0), 'handR': (.10, 0, 0), 'fingerR': (.12, 0, 0)}
SPITZE = (-3.10, -.42, 7.75 - 5.45 * 1.36)  # Fingerspitze rechts
def riese(D, x, y, gr, T, w=None, dreh_=0.0, z=0.0, k=0.0, watt=1.0):
    s = D['riese']; s.pose(x, y, z, dreh_, 0, w or STEHT); s.w.scale = (gr,) * 3; kern(s, k, T); return s
def kniet(D, x, y, gr, T, w=None, k=0.0, q=0.0): return riese(D, x, y, gr, T, w or misch(KNIET, {'kiefer': (.06 + .04 * math.sin(T * 2), 0, 0)}, 1), z=-2.35 * gr, k=k)
def riesengesicht(D, dx=-9, dy=-10, dz=4, watt=7000, c=(1, .84, .62)): p = D['riese'].ort('kopf', (0, -1.9, 8.8)); ges(D, tuple(p + np.array([dx, dy, dz])), tuple(p), watt, c); return Vector(p)
def antlitz(D, T, x=0, y=14, gr=3.0, w=None, k=0.0, watt=9000, dr=0.0): s = riese(D, x, y, gr, T, {**STEHT, 'bauch': (.0, 0, 0), **(w or {})}, z=-3.6 * gr, k=k, dreh_=dr); return riesengesicht(D, -14, -16, 3, watt)
def fuell(D, p, watt, c=(1, .80, .58)): D['fuell'].location = p; D['fuell'].data.energy = watt; D['fuell'].data.color = c
# ------------------------------------------------ Ort a: die Arena
def arena():
    D = grund(1.0); R = _r.Random(3); M = mauerst('#6a5c50', 'arenam'); sa = stoff('sand', '#8a6a48', '#4a3622', rau=.95, skala=.5, menge=.8, beule=.5, bskala=9); da = stoff('dachs3', '#5a2a22', '#24100e', rau=.6, skala=2, beule=.5, bskala=6); li = leuchte('fenster', '#ffa03a', 3.2); N = Netz('boden'); N.add(walze(23, .10, 80), sa, (0, 5, -.02)); N.fertig(); cx, cy, r0 = 0, 5, 20.5; N = Netz('rund')
    for i in range(56):
        a = TAU * i / 56; x, y = cx + r0 * math.cos(a), cy + r0 * math.sin(a)
        if y > KY - 3.5 and abs(x) < 6.5: continue
        N.k(M, 2.34, 1.0, 4.6, x, y, 2.3, .06, (0, 0, a + PI / 2)); N.k(M, 2.4, 1.3, .5, x, y, 4.7, .06, (0, 0, a + PI / 2))
        for k in range(4): q = r0 + 1.9 + 2.0 * k; N.k(M, 2.6 + .24 * k, 2.1, 3.9 + 1.5 * k, cx + q * math.cos(a), cy + q * math.sin(a), (3.9 + 1.5 * k) / 2, .05, (0, 0, a + PI / 2))
    N.fertig(winkel=45)
    N = Netz('stadt'); mauer(N, -60, -6.4, KY + 5, 17, M, 3.2); mauer(N, 6.4, 60, KY + 5, 17, M, 3.2); N.k(M, 13, 3.0, 5.5, 0, KY + 5, 14.6, .05)
    for i, (x, y, r, h) in enumerate(((-9.2, KY + 4, 3.3, 25), (9.2, KY + 4, 3.3, 25), (-28, KY + 6, 3.6, 24), (28, KY + 6, 3.6, 24), (-18, 52, 4, 34), (20, 56, 4.2, 38), (-40, 58, 4, 36), (42, 60, 4, 34))): turm(N, x, y, r, h, M, da if i > 1 else None, li, saat=i + 30)
    N.fertig(winkel=45); hz = holz('#4a3020'); ei = eisenst('#2c2e36')
    for v, n in ((-1, 'torL'), (1, 'torR')): P = punkt(n); N = Netz(n); [N.k(hz, 1.0, .5, 11.6, -v * (.55 + 1.02 * k), 0, 5.8, .04) for k in range(6)]; [N.k(ei, 6.2, .7, .6, -v * 3.1, 0, z, .05) for z in (1.6, 5.6, 9.6)]; [N.add(kugel(.18, .18, .18, 10), ei, (-v * (.6 + 1.02 * k), -.38, z)) for k in range(6) for z in (1.6, 5.6, 9.6)]; N.fertig(P, winkel=40); D[n] = P; D[n + '0'] = (v * 6.3, KY + 4.2, 0)
    N = Netz('banner'); [N.add(prisma([(-.9, 0), (.9, 0), (.9, 5.2), (0, 5.2), (-.9, 5.2)], .06), stoff('banner' + c, c, klar(c, .5), rau=.9, skala=2, beule=.3, bskala=8), (x, KY + 3.2, 9.0)) for x, c in ((-16, '#a8741c'), (-22, '#1f4a4a'), (16, '#a8741c'), (22, '#1f4a4a'))]; N.fertig(winkel=40)
    N = Netz('fk'); D['fackeln'] = [fackel(x, y, 5.2, N, 420, True) for x, y in ((-7.5, KY - 3.4), (7.5, KY - 3.4), (-15.5, 14), (15.5, 14), (-17, 0), (17, 0))]; D['fl'] = [N.fertig(gewicht=False)]; D['asche'] = Asche(200, .35)
    D.update(wim=wim(), held=champion(), riese=leerer('riese', 1.0)); D['helm'] = helmbau(); D['hammer'] = hammerbau(); D['besen'] = besenbau(); D['loeffel'] = loeffelbau(); V = [volk(i) for i in range(4)]; D['V'] = V; D['wa'] = [wache()]; D['fuell'] = birne((0, 0, -50), 0, '#ffc890', 2.5); D['br'] = Brocken(60, 2); D['br_'] = D['br'].w; D['br2'] = Brocken(60, 5); D['br2_'] = D['br2'].w; D['sr'] = Schall('#ffc040', 3); D['sr_'] = D['sr'].w; D['strom'] = Strom(); D['strom_'] = D['strom'].w; D['rauge'] = birne((0, 0, -50), 0, '#ffb040', 2.0)
    # Zuschauer auf den Rängen
    D['raenge'] = punkt('raenge')
    for i, F in enumerate(V):
        F.pose(0, 0, aL=(2.5 if i % 2 else .3, .3), aR=(2.6 if i > 1 else .2, .3)); F.gesichtsbild('schrei' if i % 2 else 'schock', (0, 0)); P = []
        for k in range(14): j = k * 4 + i; a = lerp(-.12, PI + .12, (j + .5) / 56); q = r0 + 1.9 + 2.0 * (j % 3); x, y = cx + q * math.cos(a), cy + q * math.sin(a); P.append((x, y, math.atan2(-x, y - 0)))
        P = [q for q in P if not (q[1] > KY - 4.5 and abs(q[0]) < 7)]; L = schar(F, P, D['raenge'], i + 3, .3)
        for o in L: rr = math.hypot(o.location.x - cx, o.location.y - cy); o.location.z += 3.9 + 1.5 * max(0, round((rr - r0 - 1.9) / 2.0)); o.rotation_euler.z = math.atan2(-(o.location.x), (o.location.y - 2)) * 1.0
        weg(F)
    F = D['wa'][0]; F.pose(0, 0, aL=(.1, .1), aR=(1.5, .1)); F.gesichtsbild('wut', (0, 0)); D['heer'] = punkt('heer'); D['sold0'] = None; D['soldaten'] = schar(F, [(-6.6 + (k % 6) * 2.6, (k // 6) * 2.9, 0) for k in range(24)], D['heer'], 4, .1); weg(F)
    D['reihe'] = punkt('reihe'); F.pose(0, 0, aL=(.1, .1), aR=(1.45, -.1)); schar(F, [(1.9 + .9 * (k % 2), k * 2.0, -1.2) for k in range(9)], D['reihe'], 8, .1); weg(F)
    # goldene Risse im Boden, die Last (Kisten und Fässer), die Wim jahrelang trug
    P = punkt('rissew'); N = Netz('risse'); g = leuchte('rissgold', '#ffb838', 9); q_ = _r.Random(9)
    for i in range(11):
        a_ = TAU * i / 11 + q_.uniform(-.2, .2); x, y = .3 * math.cos(a_), .3 * math.sin(a_)
        for k in range(5): L_ = q_.uniform(.7, 1.3); a_ += q_.uniform(-.55, .55); nx, ny = x + L_ * math.cos(a_), y + L_ * math.sin(a_); N.k(g, L_ + .1, .20 * (1 - k * .17), .04, (x + nx) / 2, (y + ny) / 2, 0, .01, (0, 0, a_)); x, y = nx, ny
    D['risse'] = N.fertig(P, winkel=30, gewicht=False); D['risse'].visible_shadow = False
    P = punkt('last'); N = Netz('last'); hk = holz('#6a4626'); ek = eisenst('#3a3c44'); [N.k(hk, 1.9, 1.7, 1.4, x, y, z, .06, (0, 0, w_)) for x, y, z, w_ in ((-1.0, 0, .7, .1), (1.0, .1, .7, -.1), (.1, 0, 2.15, .25))]; [N.k(ek, 1.96, 1.76, .14, x, y, z, .03, (0, 0, w_)) for x, y, z, w_ in ((-1.0, 0, .35, .1), (1.0, .1, .35, -.1), (.1, 0, 1.85, .25), (-1.0, 0, 1.05, .1), (1.0, .1, 1.05, -.1), (.1, 0, 2.55, .25))]; N.add(dreh([(0, 0), (.55, .02), (.70, .7), (.55, 1.4), (0, 1.42)], 20), hk, (.1, 0, 2.9)); [N.add(dreh([(.68 + .02, z - .06), (.72, z), (.70, z + .06)], 20), ek, (.1, 0, 2.9)) for z in (.4, 1.0)]; N.fertig(P, winkel=40); D['last'] = P; D['V0'], D['V1'], D['V2'], D['V3'] = V
    # Was dahinter wartet: Berg aus Schwärze mit roten Augen
    B = punkt('berg'); N = Netz('berg'); bk = stoff('bergschwarz', '#050407', '#15121a', rau=.9, skala=.1, beule=1.0, bskala=.4); [N.add(kugel(rx, 16, rz, 30), bk, (x, 0, z)) for x, z, rx, rz in ((0, 20, 46, 44), (-34, 6, 30, 34), (36, 8, 32, 36), (0, 58, 24, 24))]; [N.add(rohr([(v * 14, 0, 72), (v * 30, -4, 88), (v * 38, -8, 106), (v * 30, -14, 124)], [7, 5.4, 3.2, .3], 14), bk) for v in (-1, 1)]; N.fertig(B, winkel=70); D['berg'] = B; A = punkt('bergauge', B, (0, -23, 58)); N = Netz('ba'); g = leuchte('rotauge', '#ff2408', 18); [N.add(kugel(4.6, 1.0, 2.5, 28), g, (v * 9.5, 0, 0), (0, v * .30, 0)) for v in (-1, 1)]; [N.add(kugel(.75, .8, 2.3, 14), stoff('pup', '#050304', rau=1), (v * 9.5, -.8, 0)) for v in (-1, 1)]; N.fertig(A); D['bergauge'] = A
    def reset2(): [setattr(F.w, 'scale', (F.gr,) * 3) for F in [D['wim'], D['held'], D['wa'][0]] + V]; [(setattr(D[n], 'location', D[n + '0']), setattr(D[n], 'rotation_euler', (0, 0, 0))) for n in ('torL', 'torR')]; [(setattr(D[k], 'location', (0, 0, 0)), setattr(D[k], 'rotation_euler', (0, 0, 0)), setattr(D[k], 'scale', (1, 1, 1))) for k in ('heer', 'reihe', 'berg')]; wurf(D, -1, 0); kern(D['riese'], 0); D['bergauge'].scale = (1, 1, 1); D['rauge'].data.color = (1, .47, .05); D['rauge'].data.energy = 0
    D['basis'] = D['fl'] + [D['torL'], D['torR'], D['raenge']]; D['dinge'] = [D[k] for k in ('wim', 'held', 'riese', 'helm', 'hammer', 'besen', 'loeffel', 'br_', 'br2_', 'sr_', 'strom_', 'heer', 'reihe', 'berg', 'risse', 'last')] + V + D['wa']; lichter(D); r1 = D['reset']
    def reset(): r1(); reset2()
    D['reset'] = reset; return D
# ------------------------------------------------ Ort d: das Dorf (Haus heben; früher: Brand)
def dorf():
    D = grund(.8); R = _r.Random(5); N = Netz('gras'); N.k(stoff('wiese', '#3a3a22', '#1c1a10', rau=1, skala=.6, menge=1, beule=.9, bskala=8), 200, 200, .1, 0, 0, .0); N.fertig(); A = haeuser('#ffa838'); H = punkt('hs')
    for i, (x, y, d) in enumerate(((-13, 9, .5), (14, 11, -.5), (-15, 24, .7), (16, 26, -.6), (-3, 33, 0), (8, 40, .1), (-24, 40, .3), (27, 42, -.3))): q = klon(A[i % 3], H); q.location = (x, y, 0); q.rotation_euler = (0, 0, d)
    D['hebe'] = punkt('hebe'); q = klon(A[1], D['hebe']); q.location = (0, 0, 0); N = Netz('scholle'); N.add(dreh([(0, -1.6), (3.2, -1.2), (5.4, -.3), (6.0, .02), (0, .02)], 26), stoff('scholle', '#3a2a1c', '#1a120a', rau=1, skala=1, beule=1.2, bskala=4), (0, 0, 0)); N.fertig(D['hebe'], winkel=30); [setattr(a, 'location', (0, 0, -80)) for a in A]
    D['feuer'] = Feuer([(R.uniform(-17, -9), R.uniform(6, 12), R.uniform(4.5, 9), R.uniform(1.1, 2.0)) for _ in range(6)] + [(R.uniform(10, 18), R.uniform(8, 14), R.uniform(4.5, 9), R.uniform(1.1, 2.0)) for _ in range(6)] + [(R.uniform(-8, 10), R.uniform(31, 38), R.uniform(5, 9), R.uniform(1.6, 2.6)) for _ in range(6)] + [(x, y, 0, g) for x, y, g in ((-5.2, 3.2, .8), (5.6, 4.0, 1.0), (-7, -1, .55), (7.2, -.6, .6))]); D['feuer_'] = D['feuer'].w; D['fli'] = [birne((-12, 5, 8), 0, '#ff6a1c', 2.5), birne((13, 6, 8), 0, '#ff6a1c', 2.5), birne((0, 26, 10), 0, '#ff7a24', 3)]
    P = punkt('balken'); N = Netz('balken'); bk = stoff('kohle', '#1c1410', '#050302', rau=.95, skala=2, streck=(.5, 5, 5), beule=1.0, bskala=9); gl = leuchte('glutriss', '#ff5a10', 8); N.k(bk, 11, 1.1, 1.1, 0, 0, 0, .10); N.k(bk, 7, .8, .8, 1.5, 1.3, -.3, .08, (0, .12, .5)); [N.k(gl, R.uniform(.3, .9), .05, .06, R.uniform(-5, 5), -.56, R.uniform(-.4, .4), .01, (0, R.uniform(-.4, .4), 0)) for _ in range(16)]; N.fertig(P, winkel=40); D['balken'] = P
    D.update(wim=wim(), riese=leerer('riese', 1.0)); b = wim('baby', .34); D['baby'] = b; N = Netz('decke'); de = stoff('babydecke', '#c8b890', '#7a6844', rau=.95, skala=2.5, menge=.5, beule=.5, bskala=12); N.add(kugel(1.85, 1.35, 2.25, 30), de, (0, .05, 2.0)); [N.add(rohr([(1.86 * math.cos(a), 1.36 * math.sin(a) + .05, 2.0 + .5 * math.sin(a + p) + p * .5 - .6) for a in np.linspace(0, TAU, 33)[:-1]], .10, 8, False), de) for p in (0, 1.1, 2.2)]; N.fertig(b.w, winkel=70, gewicht=False); V = [volk(i) for i in range(4)]; D['V'] = V; D['V0'], D['V1'] = V[0], V[1]; D['fuell'] = birne((0, 0, -50), 0, '#ffc890', 2.5); D['br'] = Brocken(50, 4); D['br_'] = D['br'].w; D['strom'] = Strom(); D['strom_'] = D['strom'].w; D['sr'] = Schall('#ffc040', 3); D['sr_'] = D['sr'].w
    D['bauern'] = punkt('bauern')
    for i, F in enumerate(V): F.pose(0, 0, aL=(.1, .1), aR=(1.45, -.05)); F.gesichtsbild(('laecheln', 'neutral')[i % 2], (0, 0)); schar(F, [(2.6 + 1.9 * j + .2 * i, -1.0 + .7 * (j % 2), -PI / 2) for j in range(i, 10, 4)], D['bauern'], i + 2, .08); weg(F)
    def reset2(): [setattr(F.w, 'scale', (F.gr,) * 3) for F in [D['wim'], D['baby']] + V]; D['hebe'].location = (0, 9, 0); D['hebe'].rotation_euler = (0, 0, 0); D['bauern'].location = (0, 0, 0); kern(D['riese'], 0)
    D['basis'] = []; D['dinge'] = [D[k] for k in ('wim', 'baby', 'riese', 'balken', 'feuer_', 'hebe', 'br_', 'strom_', 'sr_', 'bauern')] + V; lichter(D); r1 = D['reset']
    def reset(): r1(); reset2()
    D['reset'] = reset; return D
def brand(D, T, st=1.0): D['feuer'].pose(T); [setattr(l.data, 'energy', e * st * (1 + .2 * math.sin(T * 9 + i * 2) + .1 * math.sin(T * 17 + i))) for i, (l, e) in enumerate(zip(D['fli'], (4200, 4200, 7000)))]; D['sonne'].data.energy = .5; D['kalt'].data.energy = .9
ORTE.update(a=arena, d=dorf)
def druck(D, x, y, T, aw='schock', ac='grinst', q=1.0, kw=None, kc=None, zuck=0.0):
    """Wim (links) und der Champion (rechts) geben sich die Hand; gibt den Punkt der Hände zurück"""
    s = .05 * math.sin(T * 13) * q; steh(D['wim'], x - 1.30, y, PI / 2 - .60, T, 0, aw, (.4, .5), aR=(1.85 + s, -.12), aL=(.3, .35), kopf=kw or (-.32, .1, 0), blinz=False); steh(D['held'], x + 1.95, y + .85, -PI / 2 + .32, T, 1, ac, (-.3, -.3), aL=(.80 - s, -.05), aR=(-.2, .35), kopf=kc or (.38, -.1, 0), blinz=False); gross(D['held'], 1.22); D['wim'].w.location.z -= .5 * zuck; return np.array((x, y - 1.15, 3.55))
def spitze_an(D, ziel, gr, T, w, k=0.0, z=-2.35, dreh_=0.0):
    """kniender Riese, dessen rechte Fingerspitze genau über dem Ort ziel=(x, y) liegt"""
    s = riese(D, 0, 0, gr, T, w, dreh_, z=z * gr, k=k); p = np.array(s.ort('fingerR', SPITZE)); s = riese(D, ziel[0] - p[0], ziel[1] - p[1], gr, T, w, dreh_, z=z * gr, k=k); return np.array(s.ort('fingerR', SPITZE))
