"""Welt für „He NEVER Opens His Left Hand“ (584): eine kleine Hafenstadt, über der seit neun Jahren eine riesige Welle hängt.
Die Welle steht im Norden (+Y) und kippt nach Süden über die Dächer; Gasse in der Mitte von −Y nach +Y; die Kamera schaut meist nach Norden."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
import kern
from filme.schuldwelt import *; from bauten import haus
from figur import tuch; from bauten import holz, dielen, laterne; from filme.salzwelt import schiff; import random as _r
kern.WEIT[0] = 1500; ORTE.clear()
BLAU = (.30, .72, 1.0)
def wasserst():
    """dunkles, schweres Wasser: Adern aus Licht innen, glatte nasse Haut außen"""
    if 'welle' in kern.STOFFE: return kern.STOFFE['welle']
    m = bpy.data.materials.new('welle'); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); P = K.neu('ShaderNodeBsdfPrincipled'); K.l.new(P.outputs[0], aus.inputs[0]); ko = K.neu('ShaderNodeTexCoord').outputs['Object']; zeit = K.neu('ShaderNodeValue'); zeit.name = 'wzeit'
    v = K.neu('ShaderNodeVectorMath', {0: ko, 1: (.055, .02, .018)}, operation='MULTIPLY').outputs[0]; n = K.neu('ShaderNodeTexNoise', {'Vector': v, 'Scale': 1.0, 'Detail': 7.0, 'Roughness': .62, 'Distortion': 1.2}).outputs[0]; f = K.neu('ShaderNodeMapRange', {0: n, 1: .36, 2: .66, 3: 0.0, 4: 1.0}).outputs[0]; c = K.mix(f, kern.rgb('#06222e'), kern.rgb('#1c6f86'))
    z = K.neu('ShaderNodeSeparateXYZ', {0: ko}).outputs[2]; h = K.neu('ShaderNodeMapRange', {0: z, 1: 10.0, 2: 104.0, 3: 0.0, 4: 1.0}).outputs[0]; c = K.mix(K.rechne('MULTIPLY', h, .55), c, kern.rgb('#3fb6c4')); K.l.new(c, P.inputs['Base Color'])
    def grat(sx, sz, br, det=5.0):   # dünne, zerrissene Schaumstreifen, die an der Welle hochlaufen
        q = K.neu('ShaderNodeTexNoise', {'Vector': K.neu('ShaderNodeVectorMath', {0: ko, 1: (sx, sz * .7, sz)}, operation='MULTIPLY').outputs[0], 'Scale': 1.0, 'Detail': det, 'Roughness': .58, 'Distortion': .5}).outputs[0]; return K.neu('ShaderNodeMapRange', {0: K.rechne('ABSOLUTE', K.rechne('SUBTRACT', q, .5)), 1: 0.0, 2: br, 3: 1.0, 4: 0.0}).outputs[0]
    fl = K.neu('ShaderNodeMapRange', {0: K.neu('ShaderNodeTexNoise', {'Vector': K.neu('ShaderNodeVectorMath', {0: ko, 1: (.035, .02, .022)}, operation='MULTIPLY').outputs[0], 'Scale': 1.0, 'Detail': 3.0}).outputs[0], 1: .42, 2: .62, 3: .06, 4: 1.0}).outputs[0]
    ad = K.rechne('MULTIPLY', K.rechne('MAXIMUM', grat(.16, .016, .020), K.rechne('MULTIPLY', grat(.42, .035, .035), .55)), fl)
    K.l.new(K.mix(ad, c, kern.rgb('#bfeef4')), P.inputs['Emission Color']); K.l.new(K.rechne('ADD', K.rechne('MULTIPLY', ad, .30), K.rechne('MULTIPLY', h, .10)), P.inputs['Emission Strength'])
    P.inputs['Roughness'].default_value = .16; P.inputs['Coat Weight'].default_value = .8; P.inputs['Coat Roughness'].default_value = .05; b = K.neu('ShaderNodeTexNoise', {'Vector': K.neu('ShaderNodeVectorMath', {0: ko, 1: (.34, .05, .035)}, operation='MULTIPLY').outputs[0], 'Scale': 1.0, 'Detail': 8.0, 'Roughness': .6}).outputs[0]; K.l.new(K.neu('ShaderNodeBump', {'Strength': .75, 'Distance': 3.0, 'Height': b}).outputs[0], P.inputs['Normal']); kern.STOFFE['welle'] = m; return m
def schaumst(): return stoff('schaum', '#e4f2f4', '#a8ccd4', rau=.8, skala=.4, menge=.7, beule=.6, bskala=2.5, licht=.10)
PROFIL = [(34, -2), (41, 8), (47, 24), (49, 42), (47, 60), (41, 77), (31, 91), (17, 101), (2, 105), (-11, 102), (-19, 94)]   # Innenseite: (y, z), endet an der Spitze
def innen(u):
    """Punkt auf der Innenseite, u 0 (Fuß) … 1 (Spitze)"""
    k = klemm(u) * (len(PROFIL) - 1); i = min(int(k), len(PROFIL) - 2); f = k - i; P = PROFIL; p0, p1, p2, p3 = P[max(i - 1, 0)], P[i], P[i + 1], P[min(i + 2, len(P) - 1)]
    return tuple(.5 * (2 * p1[j] + (p2[j] - p0[j]) * f + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * f * f + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * f ** 3) for j in (0, 1))
def rand5(x): return 5.5 * math.sin(x * .031 + 1) + 3.2 * math.sin(x * .083) + 1.6 * math.sin(x * .21 + 2)
class Welle5:
    """die große Welle; pose(T, kipp 0…1, zittern): kippt um ihren Fuß nach vorn und unten"""
    def __init__(s, B=210):
        s.w = punkt('welle5'); xs = np.linspace(-B, B, 150); us = np.linspace(0, 1, 44); V, F = [], []
        for x in xs:
            q = 1 + .035 * math.sin(x * .05) + .02 * math.sin(x * .13 + 1)
            for u in us: y, z = innen(u); V.append((x + 2.0 * math.sin(z * .06 + x * .03), y + rand5(x) * u ** 2 * .8 + 1.0 * math.sin(x * .16 + z * .09), z * q))
            for u in us[::-1]: y, z = innen(u); d = 3 + 46 * (1 - u) ** 1.3; V.append((x, y + d + rand5(x) * u * .5, z * q + 7 * math.sin(PI * u) + (3 if u > .96 else 0)))
        n = 2 * len(us)
        for i in range(len(xs) - 1):
            for j in range(n - 1): a = i * n + j; F.append((a, a + n, a + n + 1, a + 1))
        N = Netz('welle5'); N.add((V, F), wasserst()); s.o = N.fertig(s.w, gewicht=False, winkel=180); sc = schaumst(); R = _r.Random(3); N = Netz('schaum5')
        for i in range(620): x = R.uniform(-B, B); u = 1 - abs(R.gauss(0, .045)); y, z = innen(min(1, u)); g = R.uniform(.7, 2.6) * (1.2 if u > .97 else .8); N.add(kugel(g * R.uniform(1, 1.6), g, g * .8, 8), sc, (x, y + rand5(x) * u ** 2 * .8 + R.uniform(-.6, 1.4), z * (1 + .035 * math.sin(x * .05)) + R.uniform(-1, 1.4)))
        for i in range(230):   # Fetzen aus Schaum, die von der Kante tropfen: dicker Ansatz, dann einzelne Tropfen
            x = R.uniform(-B, B); y, z = innen(1); y += rand5(x) * .8; l = R.uniform(1.5, 6.5) * (1.5 if R.random() < .15 else 1); k = R.uniform(.5, 1.2); n = int(3 + l * .9)
            for m in range(n): f = m / n; g = k * (1 - .82 * f) * R.uniform(.8, 1.15); N.add(kugel(g, g, g * 1.5, 7), sc, (x + R.uniform(-.25, .25) * m, y - l * .35 * f + R.uniform(-.2, .2), z + .3 - l * f * (1 + .35 * f)))
        N.fertig(s.w, gewicht=False, winkel=85); N = Netz('gischt5')
        for i in range(520): x = R.uniform(-70, 70); y, z = innen(1); g = R.uniform(.05, .32); N.add(kugel(g, g, g * 1.25, 8), stoff('tropf5', '#4a8ea2', rau=.03, lack=1, licht=.08), (x, y + rand5(x) * .8 + R.uniform(-22, 6), z - abs(R.gauss(0, 26)) - 2))
        s.g = N.fertig(s.w, gewicht=False, winkel=85)
    def pose(s, T=0.0, kipp=0.0, zittern=0.0, hoch=1.0):
        s.w.rotation_euler = (.62 * kipp + .0012 * math.sin(T * .8) + zittern * .004 * math.sin(T * 31), 0, 0); s.w.location = (zittern * .3 * math.sin(T * 27), -10 * kipp, -14 * kipp); s.w.scale = (1, 1, hoch); s.g.location = (0, 0, .5 * math.sin(T * .6)); q = wasserst().node_tree.nodes.get('wzeit'); q.outputs[0].default_value = T
def tam(name='tam'): return Held(name, '#d8a27c', ('wild', '#5a3a20', '#a87640'), dict(iris='#4a90a8', gross=1.12, ringe=1.0, narben=[(18, 66, 30, 76, 'schmutz')]), dict(art='volk', c='#5c6a78', c2='#c8c0b0', arm='aermel', ca='#8a98a4', hose='#3a342e', armband=0, extra=[('schal', '#2f5f7a', 1)]), gr=.96, saat=584)
def ida(name='ida'): return Held(name, '#e6b592', ('lang', '#1c1a26', '#4a3a5a'), dict(iris='#6a4a2a', wimpern=1, gross=1.16), dict(art='rin', c='#c8941c', c2='#e8d8b0', arm='aermel', ca='#c8941c', schaerpe='#5a3a1c', hose='#2a3040', extra=['kragen', 'schoss']), gr=.92, saat=585)
def kapitaen5():
    F = Held('kapt', '#a87858', ('zurueck', '#2a2428', '#6a6068'), dict(iris='#d8b84a', brauen=1.9, stoppel=1, ringe=1, braue='#2a2024', narben=[(24, 34, 36, 78, 'narbe'), (62, 70, 80, 82, 'narbe')]), dict(art='legende', c='#1c1a22', c2='#8a2024', arm='platten', knie='platte', hose='#1a181e', metall='#a8802e', extra=['schulter', ('umhang', '#4a1218')]), gr=2.7, saat=586)
    N = Netz('dreispitz'); f = stoff('hutfilz', '#18161c', '#2a2630', rau=.95, skala=4, beule=.3, bskala=30); g = BE.eisen('#c89a38'); N.add(dreh([(0, 1.62), (.40, 1.60), (.58, 1.48), (.66, 1.20), (.70, 1.0)], 30), f); W = np.linspace(0, TAU, 73)[:-1]; ec = lambda a: .5 + .5 * math.cos(3 * (a + HP)); r1 = lambda a: .98 + .62 * ec(a) ** 1.4; z1 = lambda a: 1.02 + .74 * (1 - ec(a)) ** .8; V, G = [], []
    for a in W: V += [(.66 * math.cos(a), .66 * math.sin(a), 1.00), (r1(a) * math.cos(a), r1(a) * math.sin(a), z1(a)), (r1(a) * 1.03 * math.cos(a), r1(a) * 1.03 * math.sin(a), z1(a) - .07), (.68 * math.cos(a), .68 * math.sin(a), .92)]
    n = len(W); G = [(i * 4 + k, (i + 1) % n * 4 + k, (i + 1) % n * 4 + (k + 1) % 4, i * 4 + (k + 1) % 4) for i in range(n) for k in range(4)]; N.add((V, G), f); N.add(rohr([(r1(a) * 1.015 * math.cos(a), r1(a) * 1.015 * math.sin(a), z1(a) - .03) for a in W], .035, 6, False), g); hb = stoff('bart5', '#1e1a1e', '#4a4248', rau=.8, skala=6, streck=(1, 1, .15), menge=.7, beule=.7, bskala=24)
    H = .16
    for x, l, k in ((-.34, .62, .17), (-.12, .95, .19), (.12, .95, .19), (.34, .62, .17)): N.add(rohr([(x, -.56, H), (x * 1.05, -.70, H - .13), (x * .9, -.74, H - .13 - l * .5), (x * .75, -.70, H - .13 - l)], [k, k * 1.05, k * .8, k * .25], 10), hb); N.add(rohr([(x * .84 + .13 * math.cos(q), -.73 + .13 * math.sin(q), H - .13 - l * .62) for q in np.linspace(0, TAU, 17)[:-1]], .035, 6, False), g)
    N.fertig(F.kopf, winkel=60); return F
def anker5(F):
    """Anker als Keule in der rechten Hand"""
    A = punkt('anker5', F.handR if hasattr(F, 'handR') else None); N = Netz('anker5'); e = BE.eisen('#4a4650'); N.add(rohr([(0, 0, -.8), (0, 0, 4.6)], .16, 12), e); N.add(rohr([(-1.5 * math.cos(q), 0, 4.6 - 1.5 * math.sin(q) + .3) for q in np.linspace(-.2, PI + .2, 22)], .20, 10), e); [N.add(prisma([(0, 0), (.55, .20), (0, .95), (-.55, .20)], .22), e, (v * 1.5, 0, 4.7)) for v in (-1, 1)]; N.k(e, 1.7, .2, .2, 0, 0, .1, .05); N.add(rohr([(.34 * math.cos(a), 0, -1.05 + .34 * math.sin(a)) for a in np.linspace(0, TAU, 20)[:-1]], .07, 8, False), e); N.fertig(A); return A
def boot5(name='schiff5', l=34):
    """schwarzes Segelschiff, Bug nach −Y"""
    P = punkt(name); N = Netz(name); h = holz('#1a1614', 'y'); sg = stoff('segel5', '#1e1a20', '#0c0a0e', rau=1, skala=.4, menge=.6, bart='gewebe', beule=.4, bskala=8); g = leuchte('schifflicht', '#ff8a3a', 6); V, F = [], []; n = 16
    for i in range(n + 1): y = -l / 2 + l * i / n; q = (2 * i / n - 1); b = 5.0 * (1 - max(0, -q) ** 2.2) ** .7 * (1 - .18 * max(0, q)); b = max(b, .05); k = 1.2 + 3.4 * max(0, -q) ** 3; [V.append((v * b * w, y - (1.6 * z if i == 0 else 0), k * (1 - z) + z * (7.4 + 2.2 * q * q))) for v, w, z in ((-1, 1, 1), (-1, .92, .5), (-1, .25, 0), (1, .25, 0), (1, .92, .5), (1, 1, 1))]
    for i in range(n): F += [(i * 6 + j, i * 6 + j + 1, i * 6 + 6 + j + 1, i * 6 + 6 + j) for j in range(5)]
    N.add((V, F), h, glatt=False); N.k(h, 9.0, l * .86, .4, 0, 1, 7.0, .05)
    for y, H in ((-7, 26), (3, 31), (12, 23)):
        N.add(rohr([(0, y, 5), (0, y, H)], [.42, .2], 10), h)
        for z, b in ((H * .42, 8.6), (H * .72, 6.6)):
            hh = H * .27; N.add(rohr([(-b, y, z + hh), (b, y, z + hh)], .18, 8), h); W, Q = [], []; [[W.append((b * u, y - 2.2 * math.sin(PI * w) * (1 - u * u * .5) - .2, z + hh * (1 - w))) for w in np.linspace(0, 1, 7)] for u in np.linspace(-1, 1, 11)]; [Q.append((i * 7 + j, i * 7 + j + 1, i * 7 + j + 8, i * 7 + j + 7)) for i in range(10) for j in range(6)]; N.add((W, Q), sg)
    [N.k(g, .12, .9, .9, v * 4.75, y, 5.0, .05) for v in (-1, 1) for y in (-6, -1, 4, 9)]; N.add(kugel(.6, .6, .8, 12), g, (0, -l / 2 - .6, 9.4)); N.fertig(P, winkel=40); return P
class Strahl5:
    """ein Arm aus Wasser: vom Ort a zum Ort b, u = 0…1 wie weit er schon reicht"""
    def __init__(s, n=26):
        s.w = punkt('strahl5'); s.O = []; w = stoff('strahlw', '#0b3c50', '#8fd4e2', rau=.12, skala=.8, streck=(3.2, 3.2, .5), menge=.38, beule=.5, bskala=2.2, lack=1, licht=.06); sc = schaumst(); R = _r.Random(8)
        for i in range(n): N = Netz('sw'); N.add(kugel(1, 1, 1.25, 18), w); [N.add(kugel(g, g, g * 1.6, 6), sc, (math.cos(a) * math.sqrt(1 - .6 * k * k) * h, math.sin(a) * math.sqrt(1 - .6 * k * k) * h, 1.25 * k)) for a, k, g, h in ((R.uniform(0, TAU), R.uniform(-.9, .9), R.choice((.03, .04, .05, .06, .11)), R.uniform(.96, 1.12)) for _ in range(34))]; s.O.append(N.fertig(s.w, gewicht=False, winkel=85))
    def pose(s, a, b, u, T=0.0, dick=3.0, bogen_=10.0):
        a, b = Vector(a), Vector(b); n = len(s.O)
        for i, o in enumerate(s.O):
            q = i / (n - 1); o.hide_render = bool(q > u); p = a.lerp(b, q) + Vector((1.2 * math.sin(T * 9 + i * .9), 0, bogen_ * math.sin(PI * q) + 1.0 * math.cos(T * 8 + i))); o.location = p; r = dick * (.75 + .45 * math.sin(i * 1.9 + T * 13) * .4 + .5 * q); o.scale = (r, r, r * 1.5); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (b - a + Vector((0, 0, bogen_ * PI * math.cos(PI * q)))).to_track_quat('Z', 'Y')
class Tropfen5:
    """stehende Tropfen rundherum: fallen oder hängen (halt = 1)"""
    def __init__(s, n=150, saat=6): s.w = punkt('tr5'); R = _r.Random(saat); N = Netz('t5'); N.add(kugel(1, 1, 1.3, 12), stoff('tropf5', '#4a8ea2', rau=.03, lack=1, licht=.08)); o = N.fertig(gewicht=False, winkel=85); o.location = (0, 0, -900); s.O = [(klon(o, s.w), R.uniform(-1, 1), R.uniform(-1, 1), R.random(), R.uniform(.018, .062)) for _ in range(n)]
    def pose(s, t, mitte=(0, 0, 0), box=(14, 14, 14), fall=0.0, gr=1.0):
        for o, a, b, c, g in s.O: o.location = (mitte[0] + a * box[0], mitte[1] + b * box[1], mitte[2] + ((c - fall * t) % 1.0) * box[2]); k = g * gr; o.scale = (k, k, k * (1 + 1.5 * min(1, abs(fall))))
class Ringe5:
    """Ringe auf dem Wasser, wo etwas von der anderen Seite klopft"""
    def __init__(s, n=9):
        s.w = punkt('ringe5'); s.O = []; m = leuchte('ring5', '#a8f0ff', 2.4)
        for i in range(n): N = Netz('r5'); N.add(rohr([(math.cos(a), 0, math.sin(a)) for a in np.linspace(0, TAU, 73)[:-1]], .022, 6, False), m); o = N.fertig(s.w, gewicht=False, winkel=80); o.visible_shadow = False; s.O.append(o)
    def pose(s, t, L, gr=14.0, d=1.1):
        X = [(t - z - .20 * k) for z in L for k in range(3)]; X = [u for u in X if 0 <= u < d][-len(s.O):]
        for i, o in enumerate(s.O):
            an = i < len(X); o.hide_render = not an
            if an: u = X[i] / d; r = gr * (1 - (1 - u) ** 2) + .1; o.scale = (r, .4 + 2 * (1 - u), r)
def hand5():
    """riesige dunkle Hand, die von der anderen Seite gegen das Wasser drückt (Fläche nach −Y): lange knochige Finger, Risse aus kaltem Licht"""
    P = punkt('hand5'); N = Netz('hand5'); s = stoff('nachthaut', '#0d1a24', '#1f3a48', rau=.38, skala=.35, menge=.8, beule=.9, bskala=1.6, lack=.6, licht=.03); g = leuchte('handriss', '#7fe4f4', 1.6); k = stoff('kralle5', '#0a0e12', rau=.25, lack=.8)
    N.add(kugel(5.0, 1.9, 5.6, 40), s, (0, 0, 0)); N.add(kugel(3.4, 1.7, 3.2, 30), s, (-1.6, -.5, -3.2)); N.add(kugel(2.6, 1.6, 4.0, 30), s, (3.0, -.3, -1.4)); N.add(rohr([(0, .6, -4.0), (.2, 1.4, -8.5), (.6, 2.6, -17), (1.0, 5, -34)], [3.6, 2.7, 3.1, 4.4], 26), s)
    for x, x2, l, w in ((-3.7, -6.6, 8.6, .92), (-1.35, -2.2, 10.6, 1.0), (1.1, 1.6, 10.0, .98), (3.4, 5.4, 7.8, .84)):
        Q = [(lerp(x, x2, f), -.2 - .9 * math.sin(PI * f) + .7 * f, 4.2 + l * f) for f in (0, .16, .36, .46, .56, .72, .80, .90, 1.0)]; N.add(rohr(Q, [1.25 * w, 1.02 * w, .86 * w, 1.04 * w, .86 * w, .76 * w, .90 * w, .72 * w, .40 * w], 18), s); e = Q[-1]; N.add(rohr([e, (e[0] + .06 * x, e[1] - .25, e[2] + 1.0), (e[0] + .10 * x, e[1] - .9, e[2] + 1.9)], [.42 * w, .28 * w, .03], 10), k)
        N.add(rohr([(q[0] + .10 * math.sin(i * 2.3), q[1] - r - .02, q[2]) for i, (q, r) in enumerate(zip(Q[1:8], [1.02 * w, .86 * w, 1.04 * w, .86 * w, .76 * w, .90 * w, .72 * w]))], .055, 6), g)
    D_ = [(-4.0, -.2, -2.2), (-6.4, -.9, .2), (-8.0, -1.0, 2.6), (-8.9, -.6, 4.8)]; N.add(rohr(D_, [1.7, 1.25, 1.1, .5], 18), s); N.add(rohr([D_[-1], (-9.3, -.9, 5.8), (-9.4, -1.6, 6.7)], [.45, .28, .03], 10), k); R = _r.Random(8)
    for a in (.5, 1.25, 2.0, 2.7, 3.9, 5.2):   # Risse in der Handfläche
        X = [(r * 4.4 * math.cos(a + .25 * math.sin(r * 7)), 0, r * 4.8 * math.sin(a + .25 * math.sin(r * 7))) for r in np.linspace(.06, .92, 9)]; N.add(rohr([(x, -1.93 * math.sqrt(max(.02, 1 - (x / 5.0) ** 2 - (z / 5.6) ** 2)) - .03, z) for x, _, z in X], [.10, .09, .09, .08, .07, .06, .05, .04, .02], 6), g)
    N.fertig(P, winkel=70); return P
class Grossfaust:
    """Tams linke Hand ganz groß (Handfläche nach −Y, Finger nach oben); pose(ort, auf=[4 Finger 0…1], …)"""
    def __init__(s):
        s.w = punkt('gfaust'); h = stoff('tamhaut', '#d8a27c', '#c08a64', rau=.6, skala=1.2, menge=.5, haut=.12, beule=.15, bskala=6); n = stoff('tamfuge', '#8a5a40', rau=.8); N = Netz('gf'); N.k(h, 2.5, 1.0, 2.3, 0, 0, 0, .28); N.k(h, .72, .8, 1.5, 1.45, -.25, -.1, .24, (0, .45, 0)); [N.k(n, .9, .02, .05, x, -.51, z, .01, (0, a, 0)) for x, z, a in ((-.4, .35, .2), (.3, -.2, -.35), (-.2, -.6, .1))]; b = stoff('bandage', '#cfc6b2', '#a89c84', rau=.95, skala=3, beule=.5, bskala=20); [N.k(b, 2.2 + .06 * (i % 2), 1.2, .42, 0, 0, -1.35 - .36 * i, .14, (0, .08 * (-1) ** i, 0)) for i in range(5)]; N.k(tuch('#8a98a4'), 2.7, 1.7, 3.4, 0, 0, -4.4, .3); N.fertig(s.w, winkel=50); s.F = []; g = leuchte('faustl', '#8fe8ff', 7)
        for i in range(4):
            A = punkt('fa', s.w, (-.93 + .62 * i, .0, 1.05)); N = Netz('f1'); N.k(h, .57, .72, 1.15, 0, 0, .5, .2); N.fertig(A, winkel=50); B = punkt('fb', A, (0, 0, 1.0)); N = Netz('f2'); N.k(h, .54, .66, 1.05 - .1 * abs(i - 1.5), 0, 0, .45, .2); N.fertig(B, winkel=50); s.F.append((A, B))
        N = Netz('gl'); [N.k(g, .06, .5, .8, -.62 + .62 * i, -.75, .75, .02) for i in range(3)]; s.g = N.fertig(s.w, gewicht=False); N = Netz('kugelw'); N.add(kugel(.62, .62, .62, 26), leuchte('wasserkern', '#7fe8ff', 5)); s.k = N.fertig(s.w, (0, -.75, .55), gewicht=False, winkel=85)
    def pose(s, ort, auf=(0, 0, 0, 0), gr=1.0, rot=(0, 0, 0), T=0.0):
        s.w.location = ort; s.w.rotation_euler = rot; s.w.scale = (gr,) * 3
        for i, (A, B) in enumerate(s.F): q = 1 - auf[i]; z = .02 * math.sin(T * 27 + i) * q; A.rotation_euler = (1.62 * q + z, 0, 0); B.rotation_euler = (1.55 * q, 0, 0)
        s.g.hide_render = bool(sum(auf) > 3.4); k = .55 + .45 * sum(auf) / 4 + .04 * math.sin(T * 13); s.k.scale = (k,) * 3
class Faeden:
    """leuchtende Fäden von der Faust hinauf zur Kante der Welle"""
    def __init__(s, n=17): s.w = punkt('faeden'); N = Netz('fad'); N.add(rohr([(0, 0, 0), (0, 0, 1)], .05, 6), leuchte('faden5', '#8fe8ff', 3.2)); o = N.fertig(gewicht=False); o.location = (0, 0, -900); o.visible_shadow = False; s.O = [klon(o, s.w) for _ in range(n)]; s.n = n
    def pose(s, a, T=0.0, an=1.0, breit=62, W=None, dick=1.0):
        H = [Vector(q) for q in a] if isinstance(a, list) else [Vector(a)]
        for i, o in enumerate(s.O): a = H[i % len(H)] if len(H) == 1 else H[0 if i < s.n / 2 else 1]; x = -breit + 2 * breit * i / (s.n - 1); y, z = innen(.93 if i % 2 else .80); b = Vector((x, y, z)); b = (W.w.matrix_basis @ b) if W else b; d = b - a; o.location = a; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = d.to_track_quat('Z', 'Y'); k = dick * (1 + .35 * math.sin(T * 7 + i * 1.7)); o.scale = (k, k, d.length); o.hide_render = bool(i / s.n >= an)
def faust(D, F, st=1.0, T=0.0):
    """blaues Licht zwischen den Fingern der linken Hand"""
    p = hand_ort(F, 1, (0, -.1, -.1)); D['faustl'].location = p + np.array([0, -.9, 0]); D['faustl'].data.energy = 130 * st * (1 + .15 * math.sin(T * 9)); D['faust5'].location = p; D['faust5'].rotation_euler = (0, 0, F.w.rotation_euler[2]); zeig(D['faust5'], st > .02); D['faust5'].scale = (.9 + .1 * st,) * 3
# ------------------------------------------------ Ort w: die Stadt unter der Welle
def stadt5():
    from duell import himmel2, mondscheibe, nassst, Regen; himmel2('#27405a', '#050b16', .85, None, .55, '#0a1a36', '#1a3a56'); D = dict(sonne=sonne(2.6, '#a8c8ff', (-10, -9, 9), .7), kalt=sonne(1.2, '#3f86c8', (9, 8, 6), 1.5), asche=Asche(1, .01), _ao=1); D['vorn'] = flaechenlicht((0, -300, 5), (0, -290, 5), 2.4, 1, '#ffe4cc'); D['fuell'] = birne((0, -60, 5), 0, '#ffcf9a', .6); D['glut'] = birne((0, 0, -50), 0, '#4fc0ff', 2.0); [setattr(D[k], 'visible_camera', False) for k in ('fuell', 'glut', 'vorn')]
    D['w5'] = Welle5(); D['welle_'] = D['w5'].w; N = Netz('boden5'); N.k(nassst('gasse5', '#2c3440', '#10151e', pfuetze=.47), 160, 150, .4, 0, -40, -.2, .01); N.fertig()
    N = Netz('meer5'); N.k(stoff('meer5', '#0a2c3a', '#04121c', rau=.10, skala=.05, menge=.7, beule=.8, bskala=.35, bstreck=(1, 2.2, 1), lack=.7), 1600, 1600, .4, 0, 0, -1.6, .01); N.fertig()
    A = [haus(300 + 20 * i, 0, w, 7, h, g, c, da, '#1e1612', '#c8c0b0', 0, [(-2.3, 3.0, 1.4, 1.9), (2.3, 3.0, 1.4, 1.9), (-2.1, h - 1.7, 1.3, 1.5), (2.1, h - 1.7, 1.3, 1.5)], 0, tc, licht='#ffb040') for i, (w, h, g, c, da, tc) in enumerate(((8.2, 8.0, 4.6, '#6a7480', '#26303e', '#3a2a5a'), (7.4, 9.8, 5.0, '#8a6a52', '#3a2a28', '#24445a'), (8.6, 7.0, 5.2, '#54707a', '#1e2c38', '#5a2a24'), (7.0, 9.0, 4.2, '#8a8478', '#30343e', '#2a4a3a')))]; k = 0
    for v in (-1, 1):
        for i in range(7): q = klon(A[(k * 3 + (v > 0)) % 4]); q.location = (v * (11.5 + .5 * (i % 2)), -26 + 9.0 * i, 0); q.rotation_euler = (0, 0, -v * HP); k += 1
        for i in range(6): q = klon(A[(k * 3) % 4]); q.location = (v * (24 + 3 * (i % 2)), -24 + 10 * i, 0); q.rotation_euler = (0, 0, -v * HP + PI * (i % 2)); k += 1
        for i in range(5): q = klon(A[(k * 3 + 1) % 4]); q.location = (v * (38 + 3 * (i % 2)), -22 + 11 * i, 0); q.rotation_euler = (0, 0, -v * HP); k += 1
    [setattr(a, 'location', (0, 0, -900)) for a in A]; [laterne(v * 6.3, y, 5.6, True, 260) for v, y in ((-1, -16), (1, -2), (-1, 12))]
    N = Netz('hafen5'); h = holz('#3a2c20', 'x'); [N.add(rohr([(x, -34.6, -2), (x, -34.6, 1.7)], .32, 10), h) for x in np.arange(-30, 31, 6)]; se = stoff('seil5', '#6a5a40', rau=1); [N.add(rohr([(x + 6 * u, -34.6, 1.4 - .8 * math.sin(PI * u)) for u in np.linspace(0, 1, 9)], .07, 6), se) for x in np.arange(-30, 25, 6)]; R = _r.Random(2)
    for v, y in ((-1, -21), (1, -11), (-1, 3), (1, 9)):   # Netze, Kisten
        for i in range(3): N.k(holz('#5a4028', 'x'), 1.5, 1.5, 1.3, v * (7.2 - .4 * i), y + 1.7 * i - 1, .65 + (1.3 if i == 1 else 0) * 0, .05, (0, 0, R.uniform(-.3, .3)))
    D['kram'] = N.fertig(); N = Netz('waesche5')
    for y in (-6, 7): N.add(rohr([(x, y, 10.4 - 1.3 * math.sin(PI * (x + 8) / 16)) for x in np.linspace(-8, 8, 14)], .05, 6), se); [N.k(tuch(c, 'faden'), 1.5, .06, 2.0, x, y, 8.6 + .012 * x * x, .02) for x, c in ((-4.5, '#8a3a34'), (-2, '#c8c0a8'), (.8, '#3a5a7a'), (3.8, '#a88a4a'))]
    D['waesche'] = N.fertig(); D['tam'] = tam(); D['ida'] = ida(); D['kapt'] = kapitaen5(); D['V'] = [volk(i) for i in range(4)]; D.update({f'v{i}': F for i, F in enumerate(D['V'])}); D['mutter'] = Held('mutter5', '#e0aa88', ('lang', '#1c1a26', '#5a4a6a'), dict(iris='#6a4a2a', wimpern=1, ringe=.6), dict(art='volk', c='#6a2a34', c2='#e0d4c0', arm='aermel', ca='#e0d4c0', hose='#3a3440', armband=0), gr=1.0, saat=587); D['alt0'] = alt(0)
    P = D['faust5'] = punkt('faust5'); N = Netz('faust5'); m = leuchte('faustl', '#8fe8ff', 7); [N.k(m, .05, .05, .44, x, -.30, 0, .02) for x in (-.16, 0, .16)]; N.add(rohr([(.30 * math.cos(a), .30 * math.sin(a), -.26) for a in np.linspace(0, TAU, 20)[:-1]], .035, 6, False), m); N.fertig(P, gewicht=False); D['faustl'] = birne((0, 0, -60), 0, '#6fdcff', .15); D['faustl'].visible_camera = False
    A5 = D['anker5'] = punkt('ank'); a = anker5(D['kapt']); a.parent = A5; D['schiffe'] = [boot5()]; [D['schiffe'].append(klon(D['schiffe'][0])) for _ in range(4)] if False else None; D['s0'] = D['schiffe'][0]
    for i in (1, 2, 3, 4): P = punkt(f's{i}'); [setattr(klon(c, P), 'location', (0, 0, 0)) for c in D['s0'].children]; D[f's{i}'] = P
    D['strahl'] = Strahl5(); D['strahl_'] = D['strahl'].w; D['tr'] = Tropfen5(); D['tr_'] = D['tr'].w; D['ri'] = Ringe5(); D['ri_'] = D['ri'].w; D['hand5'] = hand5(); D['gf'] = Grossfaust(); D['gf_'] = D['gf'].w; D['fad'] = Faeden(); D['fad_'] = D['fad'].w; D['regen'] = Regen(1100); D['regen_'] = D['regen'].o; D['br'] = Brocken(60, 3, holz('#4a3424', 'x')); D['br_'] = D['br'].w; D['bg'] = Brocken(70, 5, schaumst()); D['bg_'] = D['bg'].w
    # Mannschaft des Kapitäns: gebackene Figuren
    BA = []; 
    for i in range(3): F = Held(f'pirat{i}', ('#b88a68', '#8a5c40', '#d0a080')[i], (('kurz', '#2a2018', None), ('wild', '#3a2a24', '#6a4a3a'), ('zurueck', '#4a4448', None))[i], dict(iris='#5a4a3a', stoppel=1), dict(art='wache', c='#26242c', arm='platten', knie='platte', hose='#1c1a20', extra=['schulter', ('umhang', '#3a1418')]), gr=1.05, saat=590 + i); F.pose(0, 0, aL=(.5, .3), aR=(1.9, .3), kopf=(-.1, 0, 0)); F.gesichtsbild(('wut', 'kalt', 'falsch1')[i], (0, 0)); BA.append(gebacken(F)); F.pose(0, 0, z=-900)
    D['mann5'] = punkt('mann5'); R = _r.Random(4)
    for i in range(12): q = klon(BA[i % 3], D['mann5']); q.location = ((i % 6 - 2.5) * 2.5 + R.uniform(-.3, .3), 3.0 * (i // 6) + R.uniform(-.4, .4), 0); q.rotation_euler = (0, 0, R.uniform(-.2, .2)); q['z'] = 0.0
    [setattr(b, 'location', (0, 0, -900)) for b in BA]
    # Tisch mit Suppe
    D['tisch5'] = punkt('tisch5'); N = Netz('tisch5'); hy = holz('#5a4028', 'x'); N.k(hy, 3.6, 2.2, .22, 0, 0, 2.5, .05); [N.k(hy, .26, .26, 2.4, v * 1.5, w * .8, 1.2, .03) for v in (-1, 1) for w in (-1, 1)]; N.add(dreh([(0, 0), (.42, 0), (.62, .22), (.70, .42), (.64, .42), (.56, .26), (0, .22)], 26), stoff('napf', '#c8b090', rau=.5, lack=.4), (0, -.3, 2.62)); N.add(dreh([(0, .34), (.61, .34)], 26), stoff('suppe', '#c86a24', rau=.2, lack=.6), (0, -.3, 2.62)); N.fertig(D['tisch5'])
    D['loeffel'] = punkt('loeffel'); N = Netz('loeffel'); N.add(rohr([(0, 0, 0), (0, -.9, .12)], .04, 8), holz('#8a6a44', 'y')); N.add(kugel(.16, .22, .07, 12), holz('#8a6a44', 'y'), (0, -1.05, .12)); N.fertig(D['loeffel'])
    D['basis'] = [D['kram'], D['waesche'], D['welle_']]; D['dinge'] = [D[k] for k in ('tam', 'ida', 'kapt', 'mutter', 'alt0', 'v0', 'v1', 'v2', 'v3', 'faust5', 'anker5', 's0', 's1', 's2', 's3', 's4', 'strahl_', 'tr_', 'ri_', 'hand5', 'gf_', 'fad_', 'regen_', 'br_', 'bg_', 'mann5', 'tisch5', 'loeffel')]
    lichter(D); alt_ = D['reset']; W = [(o, o.location.copy(), o.rotation_euler.copy(), o.scale.copy()) for o in D['dinge'] if not isinstance(o, Held)]; HE = [F for F in D.values() if isinstance(F, Held)]; MA = [(o, o.location.copy()) for o in D['mann5'].children]
    def reset(): alt_(); [(setattr(o, 'location', a), setattr(o, 'rotation_euler', b), setattr(o, 'scale', c)) for o, a, b, c in W]; [setattr(F.w, 'scale', (F.gr,) * 3) for F in HE]; [setattr(o, 'location', p) for o, p in MA]; D['faustl'].data.energy = 0; D['w5'].pose(0)
    D['reset'] = reset; return D
ORTE.update(w=stadt5)
def stadtlicht(D, st=1.0, kalt=1.0): welt(D, st); D['kalt'].data.energy = 1.2 * kalt
def anker(D, F, v=-1, rot=(0, 0, 0), p=(0, -.1, -.4)): A = D['anker5']; zeig(A, True); A.location = hand_ort(F, v, p); A.rotation_euler = (rot[0], rot[1], rot[2] + F.w.rotation_euler[2]); A.scale = (2.5,) * 3
def rede(T, a='redet', b='redet2'): return a if math.sin(T * 13) + .4 * math.sin(T * 7.3) > 0 else b
def rennt(D, T, L, au='schock', tempo=13):
    for i, (k, x, y, d, v) in enumerate(L): lauf(D[k], x + v * T * math.sin(d), y - v * T * math.cos(d), d, T + i * .13, tempo, .9, au, kopf=(-.05, 0, 0), rumpf=.16)
def griff(D, T, x=0, y=0, hoch=0.0, au='schock', wild=1.0):
    """der Kapitän hält Ida in der rechten Hand hoch"""
    K, I = D['kapt'], D['ida']; h = hand_ort(K, -1, (0, -.35, -.25)); I.pose(0, 0, dreh=K.w.rotation_euler[2] + .1, aL=(2.3 + .3 * wild * math.sin(T * 9), .5), aR=(2.2, .4), bL=.5 * wild * math.sin(T * 11), bR=-.5 * wild * math.sin(T * 11), kopf=(-.05, 0, .1)); I.w.location = Vector(h) + Vector((0, -2.1, -2.9)); I.gesichtsbild(au, (.4, -.3))
