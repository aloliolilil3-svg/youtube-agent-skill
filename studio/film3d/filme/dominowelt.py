"""Welt für „Last One Standing“ (564): Plattenstadt bei Nacht. Wer fällt, reißt alle mit, die an ihn gebunden sind; die Zahl über dem Kopf sagt, wie viele.
Eigene Figuren: Ivo (die Null, moosgrüner Mantel, Eisenring auf dem Rücken), Hauptmann Dorn, ein Mann aus der Reihe, der Schieber (Riese aus Steinplatten, alter Handabdruck auf dem Rücken)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.kettenwelt import *; from bauten import holz; from held import tuch; from duell import *; import bestie as BE, festung, mund, random as _r
from filme.risswelt import WACH, BLOCK, Wetter, einmal, ruck, gewitter
ORTE.clear(); HP = PI / 2; SEIL = '#ff2f7e'; WEISS = '#e6f2ff'
mund.MUND.wer = dict(ivo='ivo', haupt='haupt', mann='mann')
# ------------------------------------------------ Figuren
def ring_(F, gr=1.0):
    """Eisenring auf dem Rücken: hier laufen die Seile zusammen"""
    N = Netz('ruecken'); e = eisenst('#7a7f8a', .34); N.k(e, .62, .12, .62, 0, .60, .95, .06); N.add(rohr([(.34 * math.cos(a), .80, .95 + .34 * math.sin(a)) for a in np.linspace(0, TAU, 25)[:-1]], .075, 10, False), e); [N.k(e, .12, 1.10, .14, v * .55, .05, 1.42, .04) for v in (-1, 1)]; return N.fertig(F.rumpf, gewicht=False)
def ivo(): return Held('ivo', '#d9b090', ('kurz', '#3a2a24', '#8a6a52'), dict(iris='#b8d0dc', brauen=1.15, ringe=.7, gross=1.08), dict(art='held', c='#4e6a44', c2='#cfc4a4', hose='#2c2e34', arm='aermel', ca='#4e6a44', schaerpe='#8a7a58', metall='#8a8f98', stiefel='#2a2420', extra=['schoss', ('kragen', '#d8cdb0')]), saat=91)
def haupt(): return Held('haupt', '#c89878', ('zurueck', '#77787e', None), dict(iris='#6a86a8', brauen=1.5, stoppel=1, narben=[(64, 30, 76, 70, 'narbe')]), dict(art='general', c='#27344e', wappen='#c8ccd6', arm='platten', knie='platte', metall='#aab0bc', hose='#20242e', extra=['schulter', ('umhang', '#1d2740')]), gr=1.10, saat=93)
LEUTE = [('#e0b090', ('bob', '#5a3a24', None), dict(wimpern=1), '#6a4a5a', '#b8aa94', .94), ('#8a5c44', ('kurz', '#17110f', None), dict(stoppel=1), '#4a5a6a', '#a8a08c', 1.04), ('#ecc4a4', ('lang', '#9a6a3a', None), dict(wimpern=1), '#5a6248', '#c0b090', .96), ('#b8825f', ('glatze', '#2a2018', None), dict(brauen=1.3, stoppel=1), '#6a5038', '#948c7c', 1.08), ('#d8a888', ('zurueck', '#3a2a20', None), dict(ringe=1), '#3e4a62', '#b0a898', 1.0)]
def mensch_(i): h, ha, g, c, c2, gr = LEUTE[i]; return Held(f'leut{i}', h, ha, dict(iris='#5a5a4a', **g), dict(art='volk', c=c, c2=c2, arm='aermel', ca=c2, hose='#2a2a32', armband=0), gr=gr, saat=110 + i)
def soldat_(): return Held('soldd', '#c89a78', ('glatze', '#2a2018', None), dict(iris='#5a6a7a', brauen=1.2), dict(art='wache', c='#3a465e', wappen='#c8ccd6', arm='platten', knie='platte', metall='#8a93a2', hose='#20242e', extra=['helm', 'schulter']), gr=1.05, saat=118)
def handabdruck(N, st, x, y, z, g=1.0):
    """riesige Hand, tief in den Stein gedrückt"""
    N.k(st, 1.50 * g, .06, 1.55 * g, x, y, z, .28 * g)
    for i, (a, l) in enumerate(((-.34, 1.25), (-.12, 1.55), (.08, 1.62), (.28, 1.38))): N.k(st, .32 * g, .06, l * g, x + (-.56 + .37 * i) * g + math.sin(a) * l * .5 * g, y, z + (.86 + l * .48) * g, .12 * g, (0, a, 0))
    N.k(st, .36 * g, .06, 1.15 * g, x + 1.02 * g, y, z + .10 * g, .12 * g, (0, .85, 0))
def schieber(name='schieber', gr=1.30):
    """der Schieber: Riese, an dem schwere Steinplatten gewachsen sind; Kopf unter einer stehenden Platte, breite flache Hände"""
    b = BE._kopfform(BE.mensch(schulter=2.55, brust=1.45, arm=1.22, bauch=1.0, mager=.0, hals=.35), -.95, 8.55); s = BE.Bestie(name, b, BE.hautmonster('steinhaut', '#22262e', '#767c86', '#ff5a3a', 3.0, risse=.20, rau=.72, rissgr=1.2, ohne=8.3), .08, gr); BE._maske(s, BE.knochenst('#8d929c', 'schkn'), leuchte('schauge', '#fff0d8', 30), -.95, 8.55, lambda y, z: [])
    m = festung.mauerst('#6c727e', 'plattst', 2.6); mo = stoff('moos', '#48523c', '#262c22', rau=1, skala=3, menge=.8, beule=.8, bskala=16); R = _r.Random(4)
    N = Netz('kopfplatte'); N.k(m, 2.5, .75, 3.3, 0, -.35, 10.35, .10, (.10, 0, 0)); N.k(m, 2.1, .50, .42, 0, -1.30, 10.02, .08, (-.10, 0, 0)); N.k(mo, 2.3, .70, .12, 0, -.20, 12.02, .05, (.10, 0, 0)); s.teil('kopf', N, 30)
    N = Netz('rueckplatte'); N.k(m, 4.7, 1.0, 5.4, 0, 1.75, 6.9, .14, (-.06, 0, 0)); N.k(m, 1.5, .8, 3.6, -2.0, 1.9, 8.6, .12, (-.05, -.16, 0)); N.k(m, 1.4, .8, 3.0, 2.1, 1.9, 8.4, .12, (-.05, .20, 0)); N.k(mo, 4.4, .95, .14, 0, 1.55, 9.62, .06, (-.06, 0, 0)); handabdruck(N, stoff('druck', '#0c0d11', '#050507', rau=1), 0, 2.30, 5.75, 1.18); s.teil('brust', N, 30)
    for q, v in (('L', 1), ('R', -1)):
        N = Netz('schplatte'); [N.k(m, 1.15 - .2 * i, 1.7, 2.1 - .4 * i, v * (2.85 + .45 * i), .1, 7.9 + .75 * i, .10, (0, v * (.50 + .12 * i), 0)) for i in range(2)]; s.teil('oberarm' + q, N, 30)
        N = Netz('beinplatte'); N.k(m, 1.15, .55, 1.7, v * .75, -.85, 3.35, .10, (-.06, 0, v * -.10)); s.teil('bein' + q, N, 30)
        N = Netz('schienplatte'); N.k(m, 1.0, .55, 1.75, v * .85, -.75, 1.25, .10, (.05, 0, v * -.08)); N.k(m, 1.5, 1.7, .42, v * .85, -.35, .22, .08); s.teil('wade' + q, N, 30)
        N = Netz('armplatte'); N.k(m, .75, 1.25, 2.3, v * 3.75, .15, 4.7, .10, (0, v * -.05, 0)); s.teil('unterarm' + q, N, 30)
    N = Netz('huefplatte'); [N.k(m, 1.0 - .12 * abs(i), .42, 2.3 - .45 * abs(i), i * .92, -.98 + .22 * abs(i), 4.55 + .12 * abs(i), .09, (-.05, 0, -.22 * i)) for i in (-1, 0, 1)]; [N.k(m, 1.0, .42, 2.0, i * .95, .95 - .15 * abs(i), 4.6, .09, (.05, 0, .2 * i)) for i in (-1, 0, 1)]; N.add(rohr([(1.62 * math.cos(a), 1.02 * math.sin(a), 5.72) for a in np.linspace(0, TAU, 29)[:-1]], .20, 8, False), eisenst('#4a4e58', .5)); s.teil('huefte', N, 30)
    return s
# ------------------------------------------------ Menge
def gebacken(F, eltern=None):
    """ganze Figur in der jetzigen Haltung als EIN Netz mit Ursprung an den Füßen: billig für Hunderte Kopien"""
    bpy.context.view_layer.update(); L = []
    def geh_(o):
        if o.type == 'MESH' and not o.hide_render: L.append(o)
        [geh_(c) for c in o.children]
    geh_(F.w); dg = bpy.context.evaluated_depsgraph_get(); inv = F.w.matrix_world.inverted(); K = []; G = []
    for o in L:
        me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg); q = bpy.data.objects.new('b', me); bpy.context.scene.collection.objects.link(q); q.matrix_world = inv @ o.matrix_world; mal = any(m and m.name.startswith('kopf_') for m in me.materials); (G if mal else K).append(q)   # Gesicht hängt an der Lage des Kopfes: eigenes Teil
    bpy.ops.object.select_all(action='DESELECT'); [q.select_set(True) for q in K]; bpy.context.view_layer.objects.active = K[0]; bpy.ops.object.join(); o = bpy.context.view_layer.objects.active; me = o.data; me.transform(o.matrix_world); o.matrix_world = Matrix.Identity(4); o.scale = (F.gr,) * 3; me.name = 'volk_' + F.w.name; o.location = (0, 0, -90)
    for q in G:
        for i, m in enumerate(q.data.materials):
            if m and m.name.startswith('kopf_'): q.data.materials[i] = m.copy()
        M_ = q.matrix_world.copy(); q.parent = o; q.matrix_parent_inverse = Matrix.Identity(4); q.matrix_local = M_
    return o
def seilst(): return leuchte('seil', SEIL, 5.0)
class Reihe:
    """Menschen hintereinander, mit Seil verbunden; fallen nacheinander wie Dominosteine nach hinten
    P = [(x, y, blick)], abstand = Länge des Seils zum Nächsten (0 = keins)"""
    def __init__(s, D, P, abstand=2.1, saat=1, ordn=None):
        R = _r.Random(saat); s.P = P; s.ordn = ordn or list(range(len(P))); s.O = []; s.dz = [R.uniform(-.06, .06) for _ in P]; s.w = punkt('reihe'); s.w['beweglich'] = 1; V = D['vorrat']; s.S = []; j = -1
        N = Netz('rseil'); n = 9; N.add(rohr([(0, .55 + abstand * i / n, 3.05 - .34 * math.sin(PI * i / n)) for i in range(n + 1)], .045, 6), seilst()); SO = N.fertig(gewicht=False); SO.location = (0, 0, -90)
        for x, y, d in P:
            k = R.randrange(len(V)); k = (k + 1) % len(V) if k == j else k; j = k; q = V[k].copy(); bpy.context.scene.collection.objects.link(q); q.parent = s.w; q['beweglich'] = 1; s.O.append(q); [klon(c, q) for c in V[k].children]; u = SO.copy(); bpy.context.scene.collection.objects.link(u); u.parent = q; u.location = (0, 0, 0); u.scale = (1 / q.scale[0],) * 3; s.S.append(u)
    def pose(s, t=-1.0, takt=.075, von=0, bis=None, st=1.0, dauer=.42, T=0.0, rueck=None, lehn=0.0):
        """t = Sekunden seit dem Stoß; Person i kippt ab ordn*takt; bis = so viele fallen; st < 0 = nach vorn; rueck = von hinten gezählt (größte Ordnung zuerst)"""
        O_ = s.ordn if rueck is None else [rueck - q for q in s.ordn]
        for i, (o, (x, y, d)) in enumerate(zip(s.O, s.P)):
            k = O_[i]; u = t - max(0, k - von) * takt; q = 0.0 if u <= 0 or k < von or (bis is not None and k >= bis) else min(1, u / dauer) ** 2; q = lehn if bis is not None and k >= bis else q; a = (1.36 + s.dz[i]) * q; a += .05 * math.sin(max(0, u - dauer) * 16) * math.exp(-7 * max(0, u - dauer)) if u > dauer else 0
            z = .02 * math.sin(T * 2.2 + i * 1.7) if q == 0 else 0; o.location = (x, y, 0); o.rotation_euler = (-a * st - z * .4, 0, d + s.dz[i] * 1.5)
    def kopf(s, i, h=6.75): o = s.O[i]; return o.location + o.rotation_euler.to_matrix() @ Vector((0, 0, h))
class Zahl:
    """leuchtende Zahl über einem Kopf, schaut immer in die Kamera"""
    def __init__(s, text, c=SEIL, gr=1.15, st=6.0): s.w = punkt('zahl' + text); s.w['beweglich'] = 1; s.o = schrift(text, gr, leuchte('zahl' + c, c, st), dicke=.05, font='fett', eltern=s.w); s.o.visible_shadow = False
    def pose(s, wo, T=0.0, gr=1.0):
        c = bpy.context.scene.camera.location; s.w.location = (wo[0], wo[1], wo[2] + .05 * math.sin(T * 2.4)); s.w.rotation_euler = (0, 0, math.atan2(c.x - wo[0], -(c.y - wo[1]))); s.w.scale = (max(.001, gr),) * 3
    def aus(s): s.w.location = (0, 0, -90)
class Strahlen:
    """alle Seile der Stadt laufen in EINEM Punkt zusammen"""
    def __init__(s, P, name='strahlen'):
        s.O = []; st = seilst()
        for i, p in enumerate(P): N = Netz(name); N.add(rohr([(0, 0, 0), (0, 0, .5), (0, 0, 1)], 1.0, 6), st); o = N.fertig(gewicht=False, winkel=60); o['beweglich'] = 1; o.visible_shadow = False; s.O.append((o, p))
    def pose(s, mitte, q=1.0, dick=.035, an=True):
        m = Vector(mitte)
        for i, (o, p) in enumerate(s.O):
            zeig_(o, an and q > 0)
            if not an or q <= 0: continue
            a = Vector(p); v = (m - a) * min(1, q); o.location = a; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = v.to_track_quat('Z', 'Y'); o.scale = (dick, dick, max(.01, v.length))
class Spuren:
    """Ivos Stiefel pflügen Rillen in die Platten"""
    def __init__(s):
        N = Netz('rillen'); st = stoff('rille', '#050608', rau=1); ra = stoff('rillrand', '#8d95a6', '#4a5060', rau=.8, skala=3, beule=.6, bskala=9); [N.k(st, 1.0, .20, .03, .5, v * .42, .0, .01) for v in (-1, 1)]; [N.k(ra, 1.0, .10, .14, .5, v * .42 + w * .17, .02, .02) for v in (-1, 1) for w in (-1, 1)]; s.o = N.fertig(gewicht=False); s.o['beweglich'] = 1
    def pose(s, x0, x1, y=0.0): zeig_(s.o, abs(x1 - x0) > .1); s.o.location = (x0, y, .02); s.o.scale = (x1 - x0 if abs(x1 - x0) > .01 else .01, 1, 1)
# ------------------------------------------------ Stadt
def plattenhaus(N, x, y, b, t, h, d, M, li, R):
    """schmaler hoher Steinblock wie ein aufgestellter Spielstein: Fensterschlitze, Sims, schräges Dach"""
    c, s_ = math.cos(d), math.sin(d); g = lambda a, e, z: (x + a * c - e * s_, y + a * s_ + e * c, z); N.k(M, b, t, h, *g(0, 0, h / 2), .16, (0, 0, d)); N.k(M, b + .5, t + .5, .5, *g(0, 0, h * .62), .08, (0, 0, d)); N.k(M, b + .4, t + .4, .7, *g(0, 0, h + .2), .10, (0, 0, d)); N.k(M, b * .7, t * .8, 1.0, *g(0, 0, h + .9), .10, (0, 0, d)); N.k(M, b + .7, t + .7, 1.2, *g(0, 0, .6), .12, (0, 0, d))
    ra = eisenst('#1b1d23', .5)
    for z in np.arange(3.2, h - 1.4, 2.7):
        for a in ((-.27, .27) if b > 4 else (0,)):
            if abs(z - h * .62) < .9: continue
            for v in (-1, 1): N.k(ra, 1.02, .14, 1.72, *g(a * b, v * (t / 2 + .02), z), .04, (0, 0, d)); N.k(li if R.random() < .62 else ra, .74, .16, 1.42, *g(a * b, v * (t / 2 + .05), z), .02, (0, 0, d))
def stadt(klar_=False):
    RI = (-.35, 1, .16)
    if klar_: himmel2('#8a86b4', '#141a3a', .80, RI, .18, '#101a44', '#c8788a')
    else: himmel2('#3e4a68', '#0a0f1c', .80, None, 1.0)
    D = dict(sonne=sonne(5.8, '#a8c0ff' if not klar_ else '#ffb8c0', (-8, 13, 9), 1.0), kalt=sonne(1.8, '#5a78d8', (9, -9, 9), 3.0), vorn=flaechenlicht((0, -300, 5), (0, -290, 5), 2.4, 1, '#ffd8a8'), _ao=1); D['blitz'] = sonne(0, '#dfe8ff', (6, 6, 12), .6); R = _r.Random(12)
    N = Netz('boden'); N.k(nassst('nassd', '#2a2e38', '#10131a', (3.4, 2.2)), 420, 260, 1, 0, 0, -.5); N.fertig(); M = [festung.mauerst(c, 'pl' + str(i), 1.5) for i, c in enumerate(('#4a5162', '#565869', '#3f4757'))]; li = leuchte('fenster', '#ffa648', 7.0)
    for lage, (y, n, dx, h0) in enumerate(((13.5, 17, 7.0, 11), (25, 18, 7.6, 17), (39, 18, 8.6, 25), (57, 16, 11, 36))):
        N = Netz('haeuser%d' % lage)
        for i in range(n): x = (i - (n - 1) / 2) * dx + R.uniform(-.5, .5); plattenhaus(N, x, y + R.uniform(-1, 1), R.uniform(4.2, 5.4) * (1 + .12 * lage), 3.2 + .8 * lage, h0 * R.uniform(.82, 1.22), R.uniform(-.05, .05), M[(i + lage) % 3], li, R)
        N.fertig(winkel=40)
    N = Netz('haeuserv')
    for i in range(12): plattenhaus(N, (i - 5.5) * 8.6, -40 + R.uniform(-1, 1), 5.2, 4, R.uniform(14, 22), 0, M[i % 3], li, R)
    N.fertig(winkel=40); N = Netz('laternen'); e = eisenst('#22252d'); lg = leuchte('latd', '#ffb050', 10); D['lat'] = []
    for i in range(9):
        x = (i - 4) * 11.0; N.add(rohr([(x, 9.0, 0), (x, 9.0, 5.4)], .11, 10), e); N.k(e, .8, .8, .16, x, 9.0, 5.45, .04); N.k(lg, .5, .5, .8, x, 9.0, 5.95, .06); N.k(e, .8, .8, .2, x, 9.0, 6.45, .05)
        if abs(i - 4) <= 2: D['lat'].append(birne((x, 8.3, 5.9), 620, '#ffa040', .3))
    D['fl'] = [N.fertig(gewicht=False, winkel=50)]
    D['ivo'] = ivo(); D['ringp'] = ring_(D['ivo']); D['haupt'] = haupt(); D['mann'] = mensch_(4); D['riese'] = schieber(); D['kl'] = birne((0, 0, -50), 0, '#ffb890', 1.0)
    V = [mensch_(i) for i in range(4)] + [soldat_()]; D['vorrat'] = []
    for i, F in enumerate(V):
        for j, (aL, aR, au) in enumerate((((.12, .12), (.05, .10), 'ernst'), ((.35, .10), (.45, .06), 'angst')) if i < 4 else (((.1, .1), (.1, .1), 'ernst'),)): F.pose(0, 0, aL=aL, aR=aR, bL=.05 * j, bR=-.05 * j, kopf=(.03, .06 * (-1) ** i, 0)); F.gesichtsbild(au); D['vorrat'].append(gebacken(F))
        F.w.location = (0, 0, -90); [setattr(o, 'hide_render', True) for o in F.w.children_recursive]
    D['br'] = Brocken(70, 2, stoff('brockd', '#5a6070', '#20242e', rau=.7, skala=2, beule=.8, bskala=5)); D['br_'] = D['br'].w; D['stern'] = Stern(); D['funken'] = Funken(36, 3, 2, '#ffd0a0'); D['krone'] = Krone(); D['krone2'] = Krone(40, 8); D['asche'] = Wetter(0.0 if klar_ else 1.0); D['rille'] = Spuren()
    D['z0'] = Zahl('0', WEISS, 1.45, 7.0); D['z1'] = Zahl('1', '#ffd23a', 1.6, 8.0); D['zz'] = [Zahl(q) for q in ('12', '7', '31', '19', '40', '3', '26', '9')]
    D['reihe'] = Reihe(D, [(-1.0 + 2.1 * i, 0, -HP) for i in range(41)], 2.1, 3)   # vierzig Mann, blicken nach -X
    P = []; O_ = []; W_ = np.linspace(-.86, .50, 15)                                # die ganze Stadt: Fächer hinter Ivo (Ursprung = Ivo, er blickt nach -X)
    for a in W_:
        for k in range(14):
            r = 7.5 + 2.6 * k; x, y = r * math.cos(a), r * math.sin(a)
            if y < 10.4: P.append((x, y, math.atan2(-math.cos(a), math.sin(a)))); O_.append(k)
    D['faecher'] = Reihe(D, P, 2.6, 5, O_); D['strahl'] = Strahlen([(7.0 * math.cos(a), 7.0 * math.sin(a), 3.05) for a in W_])
    D['basis'] = D['fl']; D['dinge'] = [D[q] for q in ('ivo', 'haupt', 'mann', 'riese', 'br_')] + [D['reihe'].w, D['faecher'].w]; lichter(D); r0 = D['reset']; D['ALLE'] = V
    def reset():
        r0(); [zeig_(o, False) for K in (D['krone'], D['krone2'], D['funken']) for o in K.O]; D['stern'].pose(-1, []); D['asche'].an = 0.0 if klar_ else 1.0; D['z0'].aus(); D['z1'].aus(); [z.aus() for z in D['zz']]; D['rille'].pose(0, 0); D['strahl'].pose((0, 0, 0), 0, an=False)
        for q in ('reihe', 'faecher'): D[q].w.location = (0, 0, 0); D[q].w.rotation_euler = (0, 0, 0); D[q].pose()
    D['reset'] = lambda: (reset(), 'pranke' in D and setattr(D['pranke'], 'location', (0, 0, -300))); return D
ORTE.update(r=lambda: stadt(False), m=lambda: stadt(True))
# ------------------------------------------------ Helfer
def redet(T, *nr): return {'kiefer': (.10 + .34 * abs(math.sin(T * 7.3)) * (.6 + .4 * math.sin(T * 3.1)), 0, 0)} if any(S_.Z(n) - .05 <= T <= S_.Z(n + '.ende') + .05 for n in nr) else {}
def riese(D, x, y, T, w=None, dreh_=0.0, z=0.0, kipp=0.0):
    q = math.sin(T * 1.6); w = w or RUHE; M = D['riese']; M.pose(x, y, z, dreh_, kipp, {**w, 'brust': (w.get('brust', (0, 0, 0))[0] + .04 * q, w.get('brust', (0, 0, 0))[1], w.get('brust', (0, 0, 0))[2] + .015 * math.sin(T * .9))}); return M
def null(D, T, h=6.95, gr=1.0, F=None, z='z0'):
    """Zahl über Ivos Kopf"""
    F = F or D['ivo']; Q = D[z[0]][z[1]] if isinstance(z, tuple) else D[z]; bpy.context.view_layer.update(); p = F.kopf.matrix_world @ Vector((0, 0, 0)); Q.pose((p.x, p.y, p.z + (h - 5.0) * F.gr), T, gr)
STEMM = dict(rumpf=(.30, .0, 0), kopf=(-.22, 0, 0), aL=(1.45, -.12), aR=(1.45, -.12), w=.35, bL=.75, bR=-.70, hoch=-.42)   # beide Hände nach vorn, breit im Stand
RUECK = dict(rumpf=(-.22, 0, 0), kopf=(.25, 0, 0), aL=(-.35, .55), aR=(-.35, .55), w=.5, bL=.65, bR=-.55, hoch=-.35)      # Rücken gegen die Last
HOLT = {**RUHE, 'brust': (-.18, .55, 0), 'oberarmR': (.85, .35, 0), 'unterarmR': (-1.9, 0, 0), 'fingerR': (.2, 0, 0), 'oberarmL': (-.9, -.35, 0), 'unterarmL': (-.5, 0, 0), 'beinL': (-.35, 0, 0), 'wadeL': (.3, 0, 0), 'beinR': (.25, 0, 0)}
STOSS = {**RUHE, 'huefte': (.15, 0, 0), 'brust': (.35, -.45, 0), 'oberarmR': (-1.35, .05, 0), 'unterarmR': (-.10, 0, 0), 'fingerR': (.35, 0, 0), 'oberarmL': (.5, -.45, 0), 'unterarmL': (-.9, 0, 0), 'kiefer': (.45, 0, 0), 'beinL': (-.55, 0, 0), 'wadeL': (.35, 0, 0), 'beinR': (.45, 0, 0)}
def fg(F, t, L, au='ernst', blick=(0, 0), lid=0): Kampf(F, L).stell(t); F.gesichtsbild(au, blick, lid)
IX = -4.0; RX = IX - 8.2; RY = 2.95   # Ivos Platz in der Straße; Riese so, dass seine rechte Hand genau vor Ivo landet
def stoss(D, T, q, x=RX, y=RY, d=HP, zurueck=0.0):
    """q 0 = ausgeholt, 1 = Hand ist da"""
    return riese(D, x, y, T, misch(HOLT, STOSS, q), d)
def prall(D, t, L, st=1.0, x=IX, y=0.0, z=4.1):
    """Stern, Funken, Wasserkrone für jeden Stoß L = [zeit]"""
    X = [(q, (x - .55, y - .5, z), 1.25 * st) for q in L]; D['stern'].pose(t, X); D['funken'].pose(t, X, 1.2 * st); D['krone'].pose(t, [(q, (x - .2, y, 0), 1.0 * st) for q in L]); return X
def alle_an(D, w, x=IX, seite=1, st=0.0, T=0.0):
    """die ganze Stadt hängt an Ivos Rücken: Fächer + Seile, w = 0..1"""
    D['faecher'].w.location = (x, 0, 0); D['strahl'].pose((0, 0, 0), 0, an=False)
    for i, (o, p) in enumerate(D['strahl'].O):
        q = klemm(w * 1.8 - .8 * i / 14); zeig_(o, q > 0)
        if q <= 0: continue
        a = Vector((p[0] + x, p[1], p[2])); a.z += st * math.sin(T * 47 + i * 2.1); v = (Vector((x + .85 * seite, 0, 4.05)) - a) * q; o.location = a; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = v.to_track_quat('Z', 'Y'); o.scale = (.045, .045, max(.01, v.length))
LAUFR = {**RUHE, 'wadeL': (.35, 0, 0), 'wadeR': (.35, 0, 0), 'oberarmL': (-.5, -.35, 0), 'oberarmR': (.35, .35, 0)}
def seil_(D, i, a, b, dick=.05):
    """ein einzelnes leuchtendes Seilstück von a nach b"""
    o = D['strahl'].O[i][0]; zeig_(o, True); a, b = Vector(a), Vector(b); v = b - a; o.location = a; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = v.to_track_quat('Z', 'Y'); o.scale = (dick, dick, max(.01, v.length))
def flut(D, t, x=IX, takt=.11, lehn=0.0, bis=13, T=0.0):
    """die Stadt fällt vom fernen Ende her auf Ivo zu"""
    D['faecher'].w.location = (x, 0, 0); D['faecher'].pose(t, takt, 0, bis, -1.0, .40, T, 13, lehn)
def pranke(gr=15.0):
    """die Hand von dem, der ganz am Anfang geschoben hat: höher als alle Häuser"""
    W = punkt('pranke'); W['beweglich'] = 1; N = Netz('prankn'); m = festung.mauerst('#4c5262', 'prst', 6.0); N.k(m, 1.5 * gr, .55 * gr, 1.6 * gr, 0, 0, 0, .10 * gr)
    for i, (a, l) in enumerate(((-.20, 1.15), (-.07, 1.45), (.06, 1.50), (.20, 1.25))):
        x = -.56 + .37 * i; [N.k(m, (.33 - .03 * j) * gr, (.46 - .05 * j) * gr, l / 3 * gr * .97, (x + math.sin(a) * l * (j + .5) / 3) * gr, (-.05 - .06 * j * j) * gr, (.80 + l * (j + .5) / 3) * gr, .05 * gr, (.10 * j, a, 0)) for j in range(3)]
    N.k(m, .36 * gr, .44 * gr, .75 * gr, 1.0 * gr, -.05 * gr, -.05 * gr, .06 * gr, (0, .75, 0)); N.k(m, .33 * gr, .40 * gr, .6 * gr, 1.42 * gr, -.12 * gr, .38 * gr, .06 * gr, (0, .45, 0)); N.k(m, 1.1 * gr, .5 * gr, 3.0 * gr, 0, .1 * gr, -2.1 * gr, .08 * gr); N.fertig(W, winkel=40); return W
KNIE = {**RUHE, 'huefte': (.10, 0, 0), 'brust': (.25, 0, 0), 'kopf': (.12, 0, 0), 'beinL': (-1.45, 0, 0), 'wadeL': (1.50, 0, 0), 'beinR': (.05, 0, 0), 'wadeR': (1.50, 0, 0), 'fussR': (.6, 0, 0), 'oberarmL': (-.45, -.20, 0), 'oberarmR': (-.10, .30, 0)}; KZ = -3.2
def ko(F, dx=0.0, dy=0.0, dz=0.0): bpy.context.view_layer.update(); return F.kopf.matrix_world @ Vector((0, 0, 0)) + Vector((dx, dy, dz))
def spot(D, x, watt=420, y=-3.2, z=5.8): D['kl'].location = (x, y, z); D['kl'].data.energy = watt; D['kl'].data.color = (.86, .92, 1.0)   # holt eine kleine Figur aus dem Dunkel
