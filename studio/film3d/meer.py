"""Meer, Insel mit Gesicht, Seemonster (Film 536). Alles eigene Entwürfe."""
import sys, random as _r
from tinte import *
def nmat(z):
    m = bpy.data.materials.new(z); m.use_nodes = True; K = Knoten(m); K.n.clear(); return m, K
def wasserst():
    """Wasser: zwei Blautöne, Schaum aus Netz-Attribut, Regler 'schwarz' und 'zeit'"""
    if 'wasser' in STOFFE: return STOFFE['wasser']
    m, K = nmat('wasser'); aus = K.neu('ShaderNodeOutputMaterial'); P = K.neu('ShaderNodeBsdfPrincipled'); K.l.new(P.outputs[0], aus.inputs[0]); ko = K.neu('ShaderNodeTexCoord').outputs['Object']
    ze = K.neu('ShaderNodeValue'); ze.name = 'zeit'; sw = K.neu('ShaderNodeValue'); sw.name = 'schwarz'; sw.outputs[0].default_value = 0
    v = K.neu('ShaderNodeVectorMath', {0: ko, 1: K.neu('ShaderNodeCombineXYZ', {0: K.rechne('MULTIPLY', ze.outputs[0], .35), 1: K.rechne('MULTIPLY', ze.outputs[0], -.8), 2: 0.0}).outputs[0]}, operation='ADD').outputs[0]
    n1 = K.neu('ShaderNodeTexNoise', {'Vector': v, 'Scale': .09, 'Detail': 4.0}).outputs[0]; c = K.mix(K.neu('ShaderNodeMapRange', {0: n1, 1: .35, 2: .65}).outputs[0], rgb('#128ba8'), rgb('#0a5a92')); c = K.mix(sw.outputs[0], c, rgb('#0a0c16'))
    a = K.neu('ShaderNodeAttribute'); a.attribute_name = 'schaum'; n2 = K.neu('ShaderNodeTexNoise', {'Vector': v, 'Scale': 1.1, 'Detail': 5.0, 'Roughness': .65}).outputs[0]; f = K.neu('ShaderNodeMapRange', {0: K.rechne('ADD', a.outputs['Fac'], K.rechne('MULTIPLY', K.rechne('SUBTRACT', n2, .5), 1.5)), 1: .42, 2: .62}).outputs[0]
    K.l.new(K.mix(f, c, rgb('#eefaff')), P.inputs['Base Color']); K.l.new(K.neu('ShaderNodeMapRange', {0: f, 3: .09, 4: .7}).outputs[0], P.inputs['Roughness'])
    n3 = K.neu('ShaderNodeTexNoise', {'Vector': K.neu('ShaderNodeVectorMath', {0: v, 1: (.8, 1.5, 1)}, operation='MULTIPLY').outputs[0], 'Scale': .75, 'Detail': 4.0, 'Roughness': .55}).outputs[0]; K.l.new(K.neu('ShaderNodeBump', {'Strength': .55, 'Distance': .35, 'Height': n3}).outputs[0], P.inputs['Normal']); STOFFE['wasser'] = m; return m
class Meer:
    """Bewegtes Wasser. pose(T, amp, schaum=[(x, y, r)], schwarz=0..1, buckel=[(x, y, r, h)])"""
    def __init__(s, z=0.0, n=210, aussen=230.0, mitte=(0, 0), fein=1.8):
        t = np.linspace(-1, 1, n); t = np.sign(t) * np.abs(t) ** fein * aussen; X, Y = np.meshgrid(t + mitte[0], t + mitte[1]); s.X, s.Y = X.ravel(), Y.ravel(); s.z = z; i = np.arange(n * n).reshape(n, n); F = np.stack([i[:-1, :-1], i[:-1, 1:], i[1:, 1:], i[1:, :-1]], -1).reshape(-1, 4)
        me = bpy.data.meshes.new('meer'); me.from_pydata(np.stack([s.X, s.Y, np.zeros(n * n)], 1).tolist(), [], F.tolist()); me.materials.append(wasserst()); me.polygons.foreach_set('use_smooth', np.ones(len(F), bool)); s.a = me.attributes.new('schaum', 'FLOAT', 'POINT'); s.me = me; s.o = bpy.data.objects.new('meer', me); bpy.context.scene.collection.objects.link(s.o); s.o.location = (0, 0, z); s.R = np.hypot(s.X - mitte[0], s.Y - mitte[1])
    def welle(s, X, Y, T, a): return a * (.55 * np.sin(X * .16 + Y * .33 + T * 1.5) + .30 * np.sin(X * -.31 + Y * .22 + T * 1.9 + 1) + .20 * np.sin(X * .55 + Y * .48 + T * 2.7 + 2) + .10 * np.sin(X * .9 - Y * .8 + T * 3.4))
    def hoehe(s, x, y, T, a=.5): return s.z + float(s.welle(np.array(x), np.array(y), T, a))
    def pose(s, T, amp=.5, schaum=(), schwarz=0.0, buckel=()):
        w = s.welle(s.X, s.Y, T, amp); z = w * np.clip(1.25 - s.R / 190, .2, 1); f = np.clip((w / max(amp, .01) - .62) * 1.1, 0, .62)
        for x, y, r, h in buckel: z = z + h * np.exp(-((s.X - x) ** 2 + (s.Y - y) ** 2) / (r * r))
        for q in schaum:
            x, y, r = q[:3]; e = q[3] if len(q) > 3 else 1.0; d = np.hypot(s.X - x, (s.Y - y) / e) - r; f = np.maximum(f, np.clip(1.05 - np.abs(d) / (.10 * r + .9), 0, 1)); f = np.maximum(f, .55 * np.clip(1 - np.abs(d - .35 * r * (1 + .15 * math.sin(T * 2))) / (.05 * r + .4), 0, 1))
        k = np.stack([s.X, s.Y, z], 1).astype(np.float32); s.me.vertices.foreach_set('co', k.ravel()); s.a.data.foreach_set('value', f.astype(np.float32)); s.me.update(); q = STOFFE['wasser'].node_tree.nodes; q['zeit'].outputs[0].default_value = T; q['schwarz'].outputs[0].default_value = schwarz
def hautm(name, c, c2, lack=.45): return stoff(name, c, c2, rau=.38, skala=.5, menge=.8, lack=lack, beule=.35, bskala=2.6)
class Auge:
    """Großes rundes Auge, schaut nach -Y; blick(x, z), lid 0..1"""
    def __init__(s, eltern, pos, r, iris='#e8a020', haut=None, dreh_=0.0, weiss='#fbf7ee', schlitz=False):
        s.w = punkt('auge', eltern, pos); s.w.rotation_euler = (0, 0, dreh_); s.r = r; N = Netz('auge'); N.add(kugel(r, r, r, 32), stoff('augw' + weiss, weiss, rau=.12, lack=1, licht=.12)); N.fertig(s.w); s.p = punkt('pup', s.w); N = Netz('pup'); K = lambda R_, d: kugel(R_, d, R_, 28); N.add(K(r * .62, r * .2), stoff('iris' + iris, iris, klar(iris, .6), rau=.15, lack=1, skala=3, licht=.25), (0, -r * .86, 0)); N.add(kugel(r * (.16 if schlitz else .38), r * .2, r * (.52 if schlitz else .38), 24), stoff('pupille', '#08080c', rau=.08, lack=1), (0, -r * .93, 0)); [N.add(kugel(r * g, r * .1, r * g, 14), stoff('glanzp', '#ffffff', rau=.2, licht=1.2), (x * r, -r * 1.06, z * r)) for x, z, g in ((-.16, .2, .13), (.14, -.12, .06))]; N.fertig(s.p)
        s.l = punkt('lid', s.w); N = Netz('lid'); n = 22; P = []; F = []
        for i in range(n + 1):
            for j in range(12): a = PI * j / 11; b = PI * i / n; P.append((r * 1.07 * math.cos(b), -r * 1.07 * math.sin(b) * math.cos(a), r * 1.07 * math.sin(b) * math.sin(a)))
        F = [(i * 12 + j, (i + 1) * 12 + j, (i + 1) * 12 + j + 1, i * 12 + j + 1) for i in range(n) for j in range(11)]; N.add((np.array(P), F), haut or stoff('augw' + weiss, weiss)); N.fertig(s.l, gewicht=False); s.pose()
    def pose(s, x=0.0, z=0.0, lid=.2): s.p.rotation_euler = (-z * .5, 0, x * .5); s.l.rotation_euler = (lerp(-1.35, 1.0, lid) - .0, 0, 0)
def halb(r, n=40, m=14): return dreh([(math.cos(a) * r[0], math.sin(a) * r[2]) for a in np.linspace(0, PI / 2 - 1e-9, m)][:-1] + [(0, r[2])], n)
def zahnst(): return stoff('zahn', '#f4efdc', '#d8cda8', rau=.25, lack=.5, skala=1.5, menge=.6)
class Blubb:
    """So groß wie ein Boot: runder, freundlicher Paddler"""
    def __init__(s, c='#f0702e', c2='#c8481a', bauch='#fff0cc', gr=1.0):
        s.gr = gr; s.w = punkt('blubb'); s.w.scale = (gr,) * 3; h = hautm('bl' + c, c, c2); b = stoff('blb' + bauch, bauch, klar(bauch, .9), rau=.45, lack=.3); N = Netz('blubb'); N.add(kugel(2.5, 3.5, 1.9, 40), h, (0, 0, .9)); N.add(kugel(2.2, 2.6, 1.5, 36), b, (0, -1.1, .55)); N.add(prisma([(-1.5, 0), (1.4, 0), (.9, .8), (-.2, 1.35), (-1.1, 1.0)], .3), h, (0, 1.4, 2.4), (0, 0, PI / 2)); [N.add(kugel(.36, .36, .10, 14), stoff('blp' + c, klar(c, 1.25)), (x, y, 2.72 - .12 * abs(x)), (0, x * .5, 0)) for x, y in ((-.9, .6), (.9, .2), (-.6, -.5), (1.1, 1.5), (-1.3, 1.6))]; N.add(rohr([(-1.0, -3.28, 1.0), (-.5, -3.5, .74), (0, -3.58, .66), (.5, -3.5, .74), (1.0, -3.28, 1.0)], .09, 8), stoff('lippe', '#5a1c10', rau=.4)); N.fertig(s.w)
        s.au = [Auge(s.w, (v * 1.2, -2.2, 2.45), .72, '#3a9ad0', h, v * .12) for v in (-1, 1)]; s.fl = []
        for v in (-1, 1): p = punkt('blfl', s.w, (v * 2.1, -.3, .7)); N = Netz('blfl'); N.add(kugel(1.4, .75, .16, 22), h, (v * 1.0, .2, 0)); N.fertig(p); s.fl.append(p)
        s.sch = punkt('blsch', s.w, (0, 3.2, .9)); N = Netz('blsch'); [N.add(kugel(1.0, .8, .16, 20), h, (v * .7, .9, 0), (0, 0, v * .5)) for v in (-1, 1)]; N.fertig(s.sch)
    def pose(s, x=0, y=0, z=0, dreh=0.0, T=0.0, blick=(0, 0), lid=.15, kipp=(0, 0), gr=None): s.w.scale = (gr or s.gr,) * 3; s.w.location = (x, y, z + .12 * math.sin(T * 2.1)); s.w.rotation_euler = (kipp[0] + .05 * math.sin(T * 1.8), kipp[1] + .05 * math.sin(T * 1.5), dreh); [a.pose(*blick, 1 if (T % 3.3) < .1 else lid) for a in s.au]; [setattr(p, 'rotation_euler', (0, v * (.25 + .4 * math.sin(T * 5)), 0)) for v, p in zip((-1, 1), s.fl)]; s.sch.rotation_euler = (.35 * math.sin(T * 5), 0, 0)
class Hals:
    """So groß wie ein Haus: langer Hals, Schuppen-Kragen"""
    def __init__(s, c='#1f9a8a', c2='#0f6a72', bauch='#e8f0b8', gr=1.0):
        s.gr = gr; s.w = punkt('hals'); s.w.scale = (gr,) * 3; h = hautm('ha' + c, c, c2); b = stoff('hab' + bauch, bauch, klar(bauch, .86), rau=.45, lack=.3); k = hautm('hak' + c, '#f2b63a', '#d07a1e'); N = Netz('halsk'); N.add(kugel(5.2, 8.0, 4.0, 48), h, (0, 4.2, .4)); [N.add(prisma([(-.9, 0), (.9, 0), (.25, 1.7), (-.1, 1.9)], .35), k, (0, 1.4 + 2.2 * i, 4.1 - .22 * abs(i - 1.4) ** 2), (0, 0, PI / 2)) for i in range(5)]; N.fertig(s.w)
        s.h = punkt('halsd', s.w, (0, -1.2, 1.2)); N = Netz('halsr'); W = [(0, 0, -1.5), (0, -1.2, 1.2), (0, -1.9, 4.0), (0, -1.7, 6.8), (0, -1.2, 9.2), (0, -1.3, 10.6)]; q = np.linspace(0, 5, 26); w = np.stack([np.interp(q, range(6), [p[i] for p in W]) for i in range(3)], 1); N.add(rohr(w.tolist(), np.interp(q, range(6), [2.6, 2.1, 1.55, 1.3, 1.25, 1.15]).tolist(), 26, True, 1.0, (0, 1, 0)), h); N.add(rohr((w + np.array([0, -.42, 0])).tolist(), np.interp(q, range(6), [2.2, 1.8, 1.27, 1.05, .98, .8]).tolist(), 22, True, 1.0, (0, 1, 0)), b); [N.add(prisma([(-.5, 0), (.5, 0), (.05, .95)], .25), k, (0, float(w[i][1]) + 1.25 - i * .012, float(w[i][2])), (-1.2, 0, 0)) for i in range(9, 25, 4)]; N.fertig(s.h)
        s.k = punkt('halskopf', s.h, (0, -1.3, 10.9)); N = Netz('halskopf'); N.add(kugel(1.75, 2.0, 1.55, 36), h, (0, 0, .3)); N.add(kugel(1.45, 1.7, 1.0, 32), h, (0, -1.5, -.10)); N.add(rohr([(-1.25, -1.9, -.12), (-.8, -2.85, -.30), (0, -3.2, -.36), (.8, -2.85, -.30), (1.25, -1.9, -.12)], .07, 8), stoff('lippe', '#5a1c10', rau=.4)); [N.add(kugel(.15, .1, .12, 10), stoff('pupille', '#08080c'), (v * .42, -3.0, .35)) for v in (-1, 1)]; [N.add(prisma([(0, -.4), (v * 1.6, .6), (v * 1.5, .1), (v * 1.7, -.3), (v * 1.1, -.7)][::v], .14), k, (v * 1.4, .7, .5)) for v in (-1, 1)]; [N.add(prisma([(-.4, 0), (.4, 0), (.0, 1.2)], .22), k, (0, .2 + .75 * i, 1.6 - .25 * i), (-.3 - .3 * i, 0, 0)) for i in range(2)]; N.fertig(s.k); s.au = [Auge(s.k, (v * 1.05, -.95, .95), .62, '#f0c020', h, v * .3) for v in (-1, 1)]
    def pose(s, x=0, y=0, z=0, dreh=0.0, T=0.0, hals=(0, 0), kopf=(0, 0, 0), blick=(0, 0), lid=.2, kipp=(0, 0), gr=None): s.w.scale = (gr or s.gr,) * 3; s.w.location = (x, y, z + .2 * math.sin(T * 1.4)); s.w.rotation_euler = (kipp[0], kipp[1], dreh); s.h.rotation_euler = (hals[0] + .04 * math.sin(T * 1.3), hals[1] + .05 * math.sin(T * 1.1), 0); s.k.rotation_euler = (kopf[0] + .05 * math.sin(T * 1.6), kopf[2], kopf[1]); [a.pose(*blick, 1 if (T % 3.7) < .1 else lid) for a in s.au]
class Burg:
    """So groß wie eine Burg: Wal mit Türmen aus Seepocken und Fahnen"""
    def __init__(s, gr=1.0):
        s.gr = gr; s.w = punkt('burg'); s.w.scale = (gr,) * 3; h = hautm('bu', '#5a4ab8', '#342a86'); b = stoff('bub', '#f0e4f4', '#d0bce0', rau=.5, lack=.3, skala=.3); st = stein('#b8a8c8'); g = gold(); N = Netz('burg'); N.add(kugel(11, 15, 9, 64), h, (0, 4, 0)); N.add(kugel(10.0, 13.6, 7.0, 56), b, (0, 2.6, -1.7)); ri = stoff('bur', '#c8b0dc', rau=.6)
        for i in range(9): a = (i - 4) * .155; N.add(rohr([(10.12 * math.cos(e) * math.sin(a), 2.6 - 13.75 * math.cos(e) * math.cos(a), -1.7 + 7.05 * math.sin(e)) for e in np.linspace(-.9, .05, 14)], .16, 6), ri)
        N.add(rohr([(11.05 * math.sin(a) * .985, 4 - 15.05 * math.cos(a) * .985, 1.0 + 1.5 * (abs(a) / 1.05) ** 2) for a in np.linspace(-1.05, 1.05, 40)], .24, 10), stoff('bumund', '#1c1440', rau=.4))
        for x, y, z, r, H in ((0, 5, 8.3, 2.0, 5.0), (-4.6, 2.5, 7.0, 1.5, 3.6), (4.6, 2.5, 7.0, 1.5, 3.6), (-3.6, 9.5, 7.0, 1.4, 4.4), (3.6, 9.5, 7.0, 1.4, 4.4)):
            N.add(dreh([(r * 1.35, 0), (r * 1.05, H * .3), (r, H), (r * 1.22, H + .1), (r * 1.22, H + .9), (r * .95, H + .9), (r * .9, H + .2), (0, H + .2)], 20), st, (x, y, z)); [N.k(st, .55 * r, .4 * r, .7, x + r * 1.08 * math.sin(a), y + r * 1.08 * math.cos(a), z + H + 1.2, .08, (0, 0, -a)) for a in np.linspace(0, TAU, 7)[:-1]]; N.k(stoff('fensterg', '#ffd27a', rau=.4, licht=1.6), .5 * r, .2, .8 * r, x, y - r * 1.02, z + H * .6, .1); N.add(rohr([(x, y, z + H), (x, y, z + H + 3.4)], .09, 8), g)
        N.fertig(s.w); s.fa = []
        for x, y, z in ((0, 5, 16.0), (-4.6, 2.5, 13.2), (4.6, 2.5, 13.2)): p = punkt('fahne', s.w, (x, y, z)); N = Netz('fahne'); N.add(prisma([(0, -.55), (2.6, -.15), (2.0, .1), (2.6, .45), (0, .75)], .08), tuch('#f2c02e')); N.fertig(p); s.fa.append(p)
        s.au = [Auge(s.w, (v * 7.9, -6.0, 3.2), 1.7, '#40d0d8', h, v * .62) for v in (-1, 1)]; s.fl = []
        for v in (-1, 1): p = punkt('bufl', s.w, (v * 9.8, 2, -1.5)); N = Netz('bufl'); N.add(kugel(5.2, 2.6, .6, 26), h, (v * 4.2, .6, 0), (0, 0, v * -.2)); N.fertig(p); s.fl.append(p)
    def pose(s, x=0, y=0, z=0, dreh=0.0, T=0.0, blick=(0, 0), lid=.25, kipp=(0, 0), gr=None): s.w.scale = (gr or s.gr,) * 3; s.w.location = (x, y, z + .4 * math.sin(T * 1.1)); s.w.rotation_euler = (kipp[0] + .02 * math.sin(T), kipp[1] + .02 * math.sin(T * .9), dreh); [a.pose(*blick, 1 if (T % 4.1) < .1 else lid) for a in s.au]; [setattr(p, 'rotation_euler', (0, v * .3 * math.sin(T * 1.6), 0)) for v, p in zip((-1, 1), s.fl)]; [setattr(p, 'rotation_euler', (0, 0, .35 * math.sin(T * 5 + i) + .2)) for i, p in enumerate(s.fa)]
class Schlinger:
    """Der Schlinger: schwarzer Riesenaal mit Klappmaul, Reihen von Lichtpunkten, Palme zwischen den Zähnen. Kopf etwa 14 breit, schaut nach -Y"""
    def __init__(s, gr=1.0, bogen=True):
        s.gr = gr; s.w = punkt('schl'); s.w.scale = (gr,) * 3; h = stoff('schl', '#161c34', '#070a16', rau=.22, skala=.35, menge=.8, lack=.8, beule=.5, bskala=1.2); f = stoff('schlf', '#5a1a4a', '#2a0a2a', rau=.4, lack=.4, skala=.6); L_ = leuchte('schll', '#4af0e0', 4.0); in_ = stoff('schli', '#a01c3a', '#4a0818', rau=.25, skala=.4, lack=.8, licht=.18); z = zahnst()
        s.kopf = punkt('schlk', s.w); s.ok = punkt('schlo', s.kopf, (0, 5, 0)); s.uk = punkt('schlu', s.kopf, (0, 5, 0))
        def kiefer(p, v, rz):
            N = Netz('kiefer'); o = (0, -5, 0); N.add(halb((7.2, 9.0, rz)), h, o, None if v > 0 else (PI, 0, 0), (1, 1.25, 1)); N.add(dreh([(0, .9 * v), (5.4, .55 * v), (6.7, 0), (7.2, 0)], 40), in_, o, None, (1, 1.25, 1)); R = _r.Random(5 + v)
            for i in range(19): a = lerp(-2.25, 2.25, i / 18) + (.06 if v < 0 else 0); H = (2.5 if i % 2 == 0 else 1.6) * R.uniform(.8, 1.15) * (1.15 if abs(a) < 1.3 else .8); N.add(dreh([(.62, 0), (.5, H * .4), (.26, H * .8), (0, H)], 12), z, (6.65 * math.sin(a), -5 - 6.65 * 1.25 * math.cos(a), 0), (PI if v > 0 else 0, 0, 0))
            return N
        N = kiefer(s.ok, 1, 5.4); [N.add(prisma([(-1.0, 0), (1.0, 0), (.5, 2.6 - .25 * i), (-.4, 3.0 - .25 * i)], .4), f, (0, -9 + 2.6 * i, 4.4 + 1.0 * math.sin((i + 1) * .7)), (0, 0, PI / 2)) for i in range(6)]
        for v in (-1, 1):
            for i in range(7): a = v * (.55 + .26 * i); N.add(kugel(.30, .30, .30, 12), L_, (6.95 * math.sin(a), -5 - 8.7 * math.cos(a), 1.3))
            [N.add(kugel(.22 + .05 * j, .22 + .05 * j, .22 + .05 * j, 10), L_, (v * (1.2 + .8 * j), -9.6 + 1.0 * j, 4.35 - .1 * j)) for j in range(3)]
        N.fertig(s.ok); N = kiefer(s.uk, -1, 3.6); N.add(kugel(3.4, 6.4, .9, 26), stoff('schlz', '#e04a6a', '#a82848', rau=.3, lack=.6), (0, -5.5, .6)); N.fertig(s.uk)
        s.au = [Auge(s.ok, (v * 4.6, -9.6, 3.5), 1.55, '#ffe23a', h, v * .38, '#3a2a10', True) for v in (-1, 1)]
        P_ = s.palme = punkt('spalme', s.uk, (3.6, -12.4, .4)); P_.rotation_euler = (-.5, .5, 0); palme_(P_, 3.2)
        N = Netz('schlh'); W = [(0, 1, .2), (0, 8, -1), (0, 15, -6), (0, 19, -14), (0, 20, -26)]; q = np.linspace(0, 4, 26); w = np.stack([np.interp(q, range(5), [p[i] for p in W]) for i in range(3)], 1); N.add(rohr(w.tolist(), np.interp(q, range(5), [5.8, 6.2, 5.6, 5.2, 5.2]).tolist(), 30, True, 1.0, (1, 0, 0)), h); N.fertig(s.w); s.b = []
        for i in range(3 if bogen else 0):
            p = punkt('sbogen', s.w); N = Netz('sbogen'); r = 9 - 1.4 * i; W = [(r * math.cos(a), 0, r * math.sin(a)) for a in np.linspace(-.35, PI + .35, 30)]; N.add(rohr(W, 3.4 - .5 * i, 22, True, 1.0, (0, 1, 0)), h); [N.add(prisma([(-.7, 0), (.7, 0), (0, 2.2)], .35), f, ((r + 3.0 - .5 * i) * math.cos(a), 0, (r + 3.0 - .5 * i) * math.sin(a)), (0, PI / 2 - a, 0)) for a in np.linspace(.4, PI - .4, 7)]; [N.add(kugel(.3, .3, .3, 10), L_, (r * math.cos(a), -(3.35 - .5 * i), r * math.sin(a))) for a in np.linspace(.2, PI - .2, 8)]; N.fertig(p); s.b.append(p)
    def pose(s, x=0, y=0, z=0, dreh=0.0, T=0.0, maul=.2, kopf=(0, 0, 0), blick=(0, 0), lid=.3, gr=None, kipp=0.0):
        s.w.scale = (gr or s.gr,) * 3; s.w.location = (x, y, z); s.w.rotation_euler = (kipp, 0, dreh); s.kopf.rotation_euler = (kopf[0] + .03 * math.sin(T * 1.3), kopf[2], kopf[1] + .04 * math.sin(T * .9)); s.ok.rotation_euler = (-.55 * maul, 0, 0); s.uk.rotation_euler = (.75 * maul, 0, 0); [a.pose(*blick, 1 if (T % 4.3) < .08 else lid) for a in s.au]
        for i, p in enumerate(s.b): p.location = ((-1) ** i * (15 + 11 * i), 16 + 8 * i, -z / (gr or s.gr) - 5.5 + 1.6 * math.sin(T * 1.2 + i * 1.7)); p.rotation_euler = (0, 0, .35 * (-1) ** i)
def palme_(e, h=4.0, saat=1):
    N = Netz('palme'); R = _r.Random(saat); W = [(.12 * h * (i / 6) ** 2, 0, h * i / 6) for i in range(7)]; N.add(rohr(W, [.09 * h, .075 * h, .068 * h, .062 * h, .058 * h, .055 * h, .05 * h], 10), rindest('#a07a4a')); g = stoff('palmb', '#4aa03a', '#2a6a2a', rau=.5, skala=1, durch=.3)
    for i in range(8): a = TAU * i / 8 + .3; q = np.linspace(0, 1, 6); L_ = .62 * h; N.add(rohr([(W[-1][0] + L_ * t * math.cos(a), L_ * t * math.sin(a), h + .18 * h * math.sin(t * 2.2) - .30 * h * t * t) for t in q], [.03 * h, .10 * h, .11 * h, .09 * h, .06 * h, .01 * h], 8, True, .22), g)
    [N.add(kugel(.07 * h, .07 * h, .07 * h, 10), stoff('kokos', '#6a4020', rau=.8), (W[-1][0] + .1 * h * math.cos(a), .1 * h * math.sin(a), h - .06 * h)) for a in (0, 2, 4)]; return N.fertig(e)
def turm_(e, h=9.0):
    """Leuchtturm, Fuß bei 0"""
    N = Netz('lturm'); r = h * .15; [N.add(walze(r * lerp(1.15, .78, i / 5), h / 5 * .8 + .01, 26, r * lerp(1.15, .78, (i + 1) / 5)), stoff('lt%d' % (i % 2), ('#e0402e', '#fbf6ea')[i % 2], rau=.5, lack=.2), (0, 0, h * .16 * (i + .5))) for i in range(5)]; N.add(walze(r * 1.05, h * .03, 26), metall('#2f3a4a'), (0, 0, h * .81)); N.add(walze(r * .6, h * .12, 20), leuchte('ltl', '#ffe08a', 5), (0, 0, h * .88)); N.add(dreh([(r * .9, 0), (r * .5, h * .06), (0, h * .10)], 24), stoff('ltd', '#e0402e', rau=.4, lack=.3), (0, 0, h * .94)); N.k(holz('#6a4022'), r * .7, .1, h * .13, 0, -r * 1.12, h * .065, .02); return N.fertig(e)
class Insel:
    """Die Insel, die ein Tier ist: 64 breit, Gesicht nach -Y. Seen = Augen, Tannen-Reihen = Brauen, Strand = Mund.
    pose(auf=0..1 Lider, wach=0..1 Pupillen, laecheln, mund, heb, brauen, blick)"""
    RX, RY, RZ, MY = 33.0, 25.0, 15.0, 4.0
    def fl(s, a, e, d=0.0): k = math.cos(e); n = Vector((k * math.sin(a) / s.RX, -k * math.cos(a) / s.RY, math.sin(e) / s.RZ)).normalized(); return Vector((s.RX * k * math.sin(a), s.MY - s.RY * k * math.cos(a), s.RZ * math.sin(e))) + n * d, n
    def __init__(s, haeuser=True):
        s.w = punkt('insel'); gr = stoff('inselg', '#5aa83a', '#3a7a30', rau=.95, skala=.12, menge=.9, beule=.8, bskala=1.6, flaum=.2); fe = stoff('inself', '#7a6a5a', '#4a4038', rau=.95, skala=.2, menge=.9, beule=1, bskala=.9); sa = stoff('insels', '#f4dca0', '#e0bc74', rau=.95, skala=.4, menge=.6, beule=.3, bskala=3); R = _r.Random(7); N = Netz('insel'); N.add(kugel(s.RX, s.RY, s.RZ, 110), gr, (0, s.MY, 0)); N.add(kugel(s.RX * .985, s.RY * .985, s.RZ, 80), fe, (0, s.MY, -1.6)); [N.add(kugel(R.uniform(2, 4), R.uniform(2, 3), R.uniform(2.5, 5), 14), fe, (s.RX * .93 * math.sin(a), s.MY - s.RY * .93 * math.cos(a), R.uniform(-6, -3.5))) for a in np.linspace(-1.5, 1.5, 17)]; N.add(kugel(3.6, 3.2, 3.6, 30), gr, tuple(s.fl(0, .52, -.6)[0])); N.fertig(s.w)
        tang = stoff('tang', '#2a5a3a', '#1a3a2a', rau=.5, lack=.4); N = Netz('tang'); [N.add(rohr([tuple(s.fl(a, -.12)[0] + Vector((0, -.5, 0))), tuple(s.fl(a, -.3)[0] + Vector((R.uniform(-1, 1), -1.2, -2))), tuple(s.fl(a, -.3)[0] + Vector((R.uniform(-2, 2), -1.0, -6)))], [.5, .7, .1], 8, True, .4), tang) for a in np.linspace(-1.3, 1.3, 30)]; N.fertig(s.w)
        s.see = []; wa = stoff('seew', '#1f9ad0', '#0f6ab0', rau=.05, skala=.2, lack=1, licht=.12)
        for v in (-1, 1):
            p, n = s.fl(v * .46, .74, .15); u = Vector((0, 0, 1)); y = (u - n * u.dot(n)).normalized(); x = y.cross(n); M = Matrix((x, y, n)).transposed().to_4x4(); M.translation = p; q = punkt('see', s.w); q.matrix_local = M; r = 5.0; N = Netz('see'); N.add(dreh([(r * .9, .1), (r * .98, .55), (r * 1.12, .6), (r * 1.3, -.4)], 44), sa); N.add(walze(r, .5, 44), wa, (0, 0, .1)); N.fertig(q)
            pu = punkt('seep', q, (0, 0, .5)); N = Netz('seep'); N.add(kugel(3.6, 3.6, .32, 40), stoff('seei', '#ffcf3a', '#f08a1e', rau=.12, lack=1, skala=.5, licht=.35)); N.add(kugel(2.5, 2.5, .5, 36), stoff('pupille', '#08080c', rau=.08, lack=1)); [N.add(kugel(g, g, .3, 18), stoff('glanzp', '#ffffff', rau=.2, licht=1.2), (a, b, .42)) for a, b, g in ((-.9, 1.0, .8), (.9, -.8, .38))]; N.fertig(pu)
            li = punkt('seel', q, (0, r * 1.1, .2)); N = Netz('seel'); N.add(kugel(r * 1.12, r * 1.12, 1.5, 36), gr, (0, -r * 1.1, 0)); [N.add(kugel(.9, .9, 1.0, 10), stoff('buschl', '#3a7a2a', '#2a5a20', rau=.9), (r * 1.0 * math.sin(a), -r * 1.1 - r * 1.0 * math.cos(a), .4)) for a in np.linspace(-1.1, 1.1, 9)]; N.fertig(li)
            b = punkt('braue', q, (0, r * 1.75, .3)); N = Netz('braue'); ta = stoff('tannei', '#1f5a3a', '#123a28', rau=.9, skala=1)
            for i in range(9): X = (i - 4) * 1.25; H = 3.0 + .8 * math.cos((i - 4) * .35) + R.uniform(-.3, .3); [N.add(dreh([(1.0 - .25 * j, 0), (0, H * .5)], 9), ta, (X, -.10 * (i - 4) ** 2 * .6, .4 + H * .24 * j)) for j in range(3)]
            N.fertig(b); s.see.append((q, pu, li, b, v))
        s.mu = []; n = 60
        for name, st in (('lo', sa), ('lu', sa), ('sch', stoff('schlund', '#5a1420', '#2a0810', rau=.5, skala=.4))): me = bpy.data.meshes.new(name); k = 5; me.from_pydata([(0, 0, i * .01) for i in range(n * k)], [], [(i * k + j, (i + 1) * k + j, (i + 1) * k + j + 1, i * k + j + 1) for i in range(n - 1) for j in range(k - 1)]); me.materials.append(st); me.polygons.foreach_set('use_smooth', np.ones((n - 1) * (k - 1), bool)); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); o.parent = s.w; s.mu.append(me)
        s.zu = None; P = []; i = 0
        while len(P) < 190:
            a, e = R.uniform(-PI, PI), R.uniform(.12, 1.45); i += 1
            if abs(abs(a) - .46) < .36 and .42 < e < 1.12: continue
            if abs(a) < .95 and e < .50: continue
            if abs(a) < .2 and e < .85: continue
            P.append(s.fl(a, e)[0])
        g = R.uniform; N = Netz('istamm'); [N.add(walze(.16, 1.2, 6), rindest('#7a5c40'), tuple(p + Vector((0, 0, .4)))) for p in P]; N.fertig(s.w)
        for j, c in enumerate(('#4a9030', '#6aa83a', '#3a7a3a')): Q = P[j::3]; viele('ikrone', kugel(1.0, 1.0, 1.15, 12), stoff('ikr' + c, c, klar(c, .7), rau=.9, skala=1, beule=.8, bskala=3), [tuple(p + Vector((0, 0, 1.7))) for p in Q], np.zeros(len(Q)), np.array([g(.8, 1.45) for _ in Q]), eltern=s.w)
        if haeuser:
            N = Netz('ihaus'); C = ('#e8b45e', '#e0805a', '#6aa8b8', '#f0dcb0', '#d87a8a')
            for i, (a, e) in enumerate([(v * (.92 + .13 * k), .30 + .10 * (k % 2)) for v in (-1, 1) for k in range(5)] + [(-.12, .50), (.10, .57), (0, .68), (-1.1, .62), (1.08, .60), (.02, .44)]): p, _ = s.fl(a, e); q = dr(0, 0, a * .8); N.add(kasten(2.3, 2.0, 1.9, .05), putz(C[i % 5]), tuple(p + Vector((0, 0, .7))), q); N.add(prisma([(-1.45, 0), (1.45, 0), (0, 1.35)], 2.3), stoff('idach%d' % (i % 3), ('#a83a2a', '#4a4a6a', '#8a4a2a')[i % 3], rau=.8), tuple(p + Vector((0, 0, 1.65))), q, glatt=False); N.add(kasten(.5, .1, .6, .02), stoff('fensterg', '#ffd27a', rau=.4, licht=1.6), tuple(p + Vector(q @ np.array((.45, -1.02, .8)))), q)
            N.fertig(s.w)
        s.turm = punkt('iturm', s.w, tuple(s.fl(1.05, .95, -.3)[0])); turm_(s.turm, 9.5); s.steg = punkt('isteg', s.w); N = Netz('isteg'); [N.k(holz('#a8764a', 'x'), 1.8, .55, .16, 0, -i * .62, 0, .03) for i in range(20)]; [N.add(walze(.16, 3, 8), holz('#7a5230'), (v * .8, -i * 2.4, -1.2)) for v in (-1, 1) for i in range(6)]; N.fertig(s.steg); p = s.fl(-.78, .02)[0]; s.steg.location = (p.x, p.y + 1.0, 1.1); s.steg.rotation_euler = (0, 0, -.5); s.pose()
    def lippe(s, l, m, ruhe=0.0):
        if s.zu == (round(l, 3), round(m, 3), round(ruhe, 3)): return
        s.zu = (round(l, 3), round(m, 3), round(ruhe, 3)); n = 60; U = np.linspace(-1, 1, n)
        def e(u, o): return lerp(.10, .015, ruhe) + .135 * l * (u * u - .28) * (1 - ruhe) + (.035 * math.sin(u * 5 + 1) + .02 * math.sin(u * 11)) * ruhe + o * (1 - .72 * u * u)
        for me, (a, b), d in zip(s.mu, ((m / 2 - (.05 if m < .015 else 0), m / 2 + .11), (-m / 2 - .085, -m / 2 - (.03 if m < .015 else 0)), (-m / 2 - .01, m / 2 + .01)), (.55, .55, .22)):
            V = []
            for u in U:
                for j in range(5): q = j / 4; V.append(tuple(s.fl(.74 * u * (1 - .18 * m), max(-.25, e(u, lerp(a, b, q)) + (0 if m < .02 else 0)), d * math.sin(PI * q) ** .5 + .12)[0]))
            me.vertices.foreach_set('co', np.array(V, np.float32).ravel()); me.update()
    def pose(s, T=0.0, pos=(0, 0, 0), auf=1.0, wach=0.0, laecheln=.15, mund=0.0, heb=0.0, brauen=0.0, blick=(0, 0), beben=0.0, dreh=0.0, kipp=0.0, ruhe=0.0):
        s.w.location = (pos[0] + beben * .3 * math.sin(T * 47), pos[1], pos[2] + heb + beben * .35 * math.sin(T * 61)); s.w.rotation_euler = (kipp, 0, dreh); s.lippe(laecheln, mund, ruhe)
        for q, pu, li, b, v in s.see: li.scale = (1, max(.03, 1 - auf), max(.05, min(1, (1 - auf) * 3))) if auf < .985 else (.0001,) * 3; pu.scale = (wach if wach > .03 else .0001,) * 3; pu.location = (blick[0] * 1.2, blick[1] * 1.2, .5); b.rotation_euler = (0, 0, v * brauen); b.location = (0, 5.0 * 1.75 + .5 * abs(brauen), .3); b.scale = (1, 1, lerp(1, .5, ruhe))
class Pranke:
    """Vorderpfote der Insel, etwa 14 breit; Sohle bei z 0"""
    def __init__(s, gr=1.0):
        s.w = punkt('pranke'); s.gr = gr; fe = stoff('inself', '#7a6a5a', '#4a4038', rau=.95, skala=.2, menge=.9, beule=1, bskala=.9); g = stoff('inselg', '#5aa83a', '#3a7a30'); N = Netz('pranke'); N.add(kugel(6.5, 6.8, 4.6, 40), fe, (0, 1.5, 4.2)); [N.add(kugel(2.5, 3.4, 2.6, 26), fe, (x, -4.2 + abs(x) * .22, 2.5)) for x in (-4.1, 0, 4.1)]; [N.add(dreh([(1.0, 0), (.8, 1.0), (0, 2.6)], 14), stoff('kralle', '#f4dca0', '#c8a060', rau=.5, lack=.3), (x, -7.0 + abs(x) * .22, 1.7), (PI / 2 + .35, 0, 0)) for x in (-4.1, 0, 4.1)]; N.add(rohr([(0, 2.5, 4), (0, 7, 9), (0, 14, 13), (0, 24, 13)], [5.4, 5.6, 6.2, 7], 26), fe); N.add(kugel(5.6, 5.6, 1.6, 30), g, (0, 1.5, 8.0)); N.fertig(s.w); p = punkt('pp', s.w, (1.4, 1.0, 9.0)); palme_(p, 5.0, 3); q = punkt('pp', s.w, (-2.4, 2.4, 8.7)); palme_(q, 3.6, 4)
        N = Netz('ptang'); [N.add(rohr([(x, y, 5.5), (x * 1.15, y - .6, 3.5), (x * 1.18, y - .5, .3)], [.3, .45, .08], 8, True, .4), stoff('tang', '#2a5a3a', '#1a3a2a')) for x, y in ((-6, 0), (-5.2, -3), (6, 0), (5.3, -3), (2.1, -6), (-2.1, -6))]; N.fertig(s.w)
    def pose(s, pos, dreh=0.0, kipp=0.0, gr=None): s.w.location = pos; s.w.rotation_euler = (kipp, 0, dreh); s.w.scale = (gr or s.gr,) * 3
class Gischt:
    """Wasser-Aufschlag: Kranz aus Tropfen und Schaumballen. pose(pos, t, gr)"""
    def __init__(s, n=190, saat=1):
        s.w = punkt('gischt'); R = _r.Random(saat); st = stoff('gischt', '#eefaff', '#b8e4f4', rau=.35, lack=.5, licht=.25, skala=1); s.o = []
        for i in range(n): o = punkt('gi', s.w); Netz('gi').add(kugel(1, 1, 1.25, 10), st).fertig(o, gewicht=False); s.o.append((o, R.uniform(0, TAU), R.uniform(.35, 1.0), R.uniform(.45, 1.0), R.uniform(.012, .042) * (1.8 if i % 9 == 0 else 1)))
    def pose(s, pos, t, gr=5.0, hoch=1.6):
        s.w.location = pos; s.w.scale = (gr,) * 3; q = t / (.55 * math.sqrt(gr) * .62 + .35)
        for o, a, r, h, g in s.o: z = hoch * h * (4 * q * .62 - 2.6 * q * q); an = 0 < q and z > -.12; d = .35 + r * q * 1.1; o.location = (d * math.cos(a), d * math.sin(a), z); o.scale = ((g * (1 + .3 * q) * min(1.3, (6 / gr) ** .55)) if an else .0005,) * 3
