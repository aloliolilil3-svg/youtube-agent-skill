"""Kino-Duell (Beispiel des Besitzers, 29.12.2026): nasser Spiegelboden, Regen, Mondhimmel mit Wolkenmeer, Klingenbogen, Treffer-Stern, Funken, wachsende Risse, Kampf-Ablauf.
Kampf: K = Kampf(F, [(zeit, haltung, art), …]); K.stell(t) stellt die Figur ohne Schwung-Federn (jeder Hieb sitzt aufs Bild genau)."""
from kern import *
import held, figur, random as _r
from mathutils import Matrix
import schwung
ROH = held.Held.pose
PIH = PI / 2
# ------------------------------------------------------------ Himmel
def himmel2(wolken='#3c4a63', dunkel='#0b111d', st=1.0, mond=None, dicht=.5, klar_='#0b1c44', horizont='#26406e'):
    """Nachthimmel mit Wolken. mond = Richtung (x, y, z): dort heller Hof, Wolken leuchten. dicht 0 = klar, 1 = geschlossene Regenwolken"""
    w = bpy.data.worlds.new('welt'); bpy.context.scene.world = w; w.use_nodes = True; K = Knoten(w); K.n.clear(); aus = K.neu('ShaderNodeOutputWorld'); d = K.neu('ShaderNodeTexCoord').outputs['Generated']; z = K.neu('ShaderNodeSeparateXYZ', {0: d}).outputs[2]
    k = K.neu('ShaderNodeCombineXYZ', {0: K.rechne('ADD', K.rechne('ABSOLUTE', z), .20), 1: K.rechne('ADD', K.rechne('ABSOLUTE', z), .20), 2: 1.0}).outputs[0]; v = K.neu('ShaderNodeVectorMath', {0: d, 1: k}, operation='DIVIDE').outputs[0]; v = K.neu('ShaderNodeVectorMath', {0: v, 1: (1.0, 1.35, 0.0)}, operation='MULTIPLY').outputs[0]
    n = K.neu('ShaderNodeTexNoise', {'Vector': v, 'Scale': .95, 'Detail': 8.0, 'Roughness': .56, 'Distortion': .7}).outputs[0]; a, b = lerp(.52, .22, dicht), lerp(.80, .62, dicht); f = K.neu('ShaderNodeMapRange', {0: n, 1: a, 2: b, 3: 0.0, 4: lerp(.75, 1.0, dicht)}).outputs[0]
    g = K.rampe(K.neu('ShaderNodeMapRange', {0: z, 1: -.02, 2: .55, 3: 0.0, 4: 1.0}).outputs[0], [(0.0, rgb(horizont)), (.35, rgb(klar_)), (1.0, rgb(klar(klar_, .45)))]); wo = K.mix(K.neu('ShaderNodeMapRange', {0: n, 1: .38, 2: .66, 3: 0.0, 4: 1.0}).outputs[0], rgb(dunkel), rgb(wolken)); c = K.mix(f, g, wo)
    if mond is not None:
        m = np.array(mond, float); m /= np.linalg.norm(m); p = K.neu('ShaderNodeVectorMath', {0: d, 1: tuple(m)}, operation='DOT_PRODUCT').outputs[1]; h1 = K.rechne('POWER', K.rechne('MAXIMUM', p, 0.0), 26.0); h2 = K.rechne('POWER', K.rechne('MAXIMUM', p, 0.0), 240.0); l = K.rechne('ADD', K.rechne('MULTIPLY', h1, K.rechne('MULTIPLY_ADD', n, 1.7, -.30)), K.rechne('MULTIPLY', h2, .55)); c = K.mix(l, c, rgb('#c4d8ff'), 'ADD') if False else K.mix(K.rechne('MINIMUM', l, .92), c, rgb('#a9c6ff'))
    q = K.neu('ShaderNodeBackground', {0: c, 1: st}); K.l.new(q.outputs[0], aus.inputs[0]); return w
def klar(c, f): return held.klar(c, f)
def mondscheibe(richtung, weit=230, r=17):
    m = np.array(richtung, float); m /= np.linalg.norm(m); st = bpy.data.materials.new('mondst'); st.use_nodes = True; K = Knoten(st); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); o = K.neu('ShaderNodeTexCoord').outputs['Object']; n = K.neu('ShaderNodeTexNoise', {'Vector': o, 'Scale': .105, 'Detail': 6.0, 'Roughness': .62}).outputs[0]; kr = K.neu('ShaderNodeTexVoronoi', {'Vector': o, 'Scale': .22}, feature='F1').outputs[0]
    f = K.rechne('ADD', K.neu('ShaderNodeMapRange', {0: n, 1: .38, 2: .62, 3: 0.0, 4: 1.0}).outputs[0], K.neu('ShaderNodeMapRange', {0: kr, 1: 0.0, 2: .35, 3: -.35, 4: 0.0}).outputs[0]); c = K.mix(K.rechne('MULTIPLY', f, 1.0, klemm=True), rgb('#8fa3c4'), rgb('#f6f8ff')); K.l.new(K.neu('ShaderNodeEmission', {0: c, 1: 1.25}).outputs[0], aus.inputs[0])
    N = Netz('mond'); N.add(kugel(r, r, r, 48), st); q = N.fertig(gewicht=False, winkel=80); q.location = tuple(m * weit); q.visible_shadow = False; q.visible_diffuse = False; return q
def wolkenmeer(z=-26, saat=2, c='#9fb6da', c2='#31466e'):
    """weiches Meer aus Wolkenballen rund um den Berg"""
    R = _r.Random(saat); st = stoff('wolkenmeer', c, c2, rau=1, skala=.05, menge=.7, beule=.5, bskala=.35, durch=.25); N = Netz('wolkenmeer')
    for i in range(420): a = R.uniform(0, TAU); r = R.uniform(20, 300) ** 1.0; g = R.uniform(5, 13) * (.7 + r / 190); N.add(kugel(g * R.uniform(1.2, 2.1), g * R.uniform(1.2, 2.1), g * R.uniform(.35, .62), 18), st, (r * math.cos(a), r * math.sin(a), z + R.uniform(-3, 2) - r * .010))
    N.k(st, 900, 900, 1, 0, 0, z - 4); o = N.fertig(gewicht=False, winkel=85); return o
def berg(N, x, y, h, st, saat=1, z0=-30, schlank=.42, sn=None):
    """zackiger Fels"""
    R = _r.Random(saat); m = 9; P = []; n = 13; hh = h - z0
    for i in range(m + 1): t = i / m; r = hh * schlank * (1 - t) ** .8 + .1; P.append([(x + (r * (1 + R.uniform(-.24, .24))) * math.cos(TAU * j / n) + R.uniform(-.03, .03) * hh, y + (r * (1 + R.uniform(-.24, .24))) * math.sin(TAU * j / n), z0 + hh * t + (R.uniform(-.05, .05) * hh if 0 < i < m else 0)) for j in range(n)])
    V = np.array([p for q in P for p in q]); F = [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(m) for j in range(n)]; N.add((V, F), st, glatt=False)
# ------------------------------------------------------------ nasser Boden
class Nass: st = []; regen = 1.0
def nassst(name='nass', c='#23262e', c2='#0d1017', platte=(2.6, 1.7), fuge='#05070b', pfuetze=.5):
    """dunkle nasse Steinplatten: Pfützen spiegeln, Regenringe laufen (Nass.st -> Zeit und Stärke)"""
    if name in STOFFE: return STOFFE[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); P = K.neu('ShaderNodeBsdfPrincipled'); K.l.new(P.outputs[0], aus.inputs[0]); geo = K.neu('ShaderNodeNewGeometry').outputs['Position']; zeit = K.neu('ShaderNodeValue'); zeit.name = 'zeit'; staerke = K.neu('ShaderNodeValue'); staerke.name = 'staerke'; staerke.outputs[0].default_value = 1.0
    b = K.neu('ShaderNodeTexBrick', {'Vector': geo, 'Color1': rgb(c), 'Color2': rgb(klar(c, .62)), 'Mortar': rgb(fuge), 'Scale': 1.0, 'Mortar Size': .035, 'Mortar Smooth': .3, 'Brick Width': platte[0], 'Row Height': platte[1]}); n = K.neu('ShaderNodeTexNoise', {'Vector': geo, 'Scale': .23, 'Detail': 4.0, 'Roughness': .55}).outputs[0]; fein = K.neu('ShaderNodeTexNoise', {'Vector': geo, 'Scale': 3.2, 'Detail': 6.0, 'Roughness': .65}).outputs[0]
    pf = K.neu('ShaderNodeMapRange', {0: n, 1: pfuetze - .10, 2: pfuetze + .04, 3: 0.0, 4: 1.0}, interpolation_type='SMOOTHSTEP').outputs[0]; K.l.new(K.mix(pf, K.mix(K.neu('ShaderNodeMapRange', {0: fein, 1: .35, 2: .7, 3: 0.0, 4: .55}).outputs[0], b.outputs[0], rgb(c2)), rgb(klar(c, .30))), P.inputs['Base Color'])
    K.l.new(K.neu('ShaderNodeMapRange', {0: pf, 1: 0.0, 2: 1.0, 3: .27, 4: .035}).outputs[0], P.inputs['Roughness']); P.inputs['Specular IOR Level'].default_value = .85; P.inputs['Coat Weight'].default_value = .55; P.inputs['Coat Roughness'].default_value = .06
    H = []  # Regenringe: zwei Lagen, jeder Tropfen mit eigener Uhr
    for sk, tempo, dx in ((1.15, 1.25, 0.0), (1.9, 1.6, 3.7)):
        v = K.neu('ShaderNodeVectorMath', {0: K.neu('ShaderNodeVectorMath', {0: geo, 1: (sk, sk, 0)}, operation='MULTIPLY').outputs[0], 1: (dx, dx * .7, 0)}, operation='ADD').outputs[0]; vo = K.neu('ShaderNodeTexVoronoi', {'Vector': v, 'Scale': 1.0}, feature='F1', voronoi_dimensions='2D'); zu = K.neu('ShaderNodeSeparateColor', {0: vo.outputs['Color']}).outputs[0]; ph = K.rechne('FRACT', K.rechne('MULTIPLY_ADD', zeit.outputs[0], tempo, zu)); a = K.rechne('SUBTRACT', vo.outputs[0], K.rechne('MULTIPLY', ph, .52)); g = K.rechne('EXPONENT', K.rechne('MULTIPLY', K.rechne('MULTIPLY', a, a), -900.0)); H.append(K.rechne('MULTIPLY', K.rechne('MULTIPLY', g, K.rechne('SUBTRACT', 1.0, ph)), K.rechne('COSINE', K.rechne('MULTIPLY', a, 90.0))))
    we = K.neu('ShaderNodeTexNoise', {'Vector': geo, 'Scale': 1.5, 'Detail': 2.0, 'W': 0.0}, noise_dimensions='4D'); K.l.new(K.rechne('MULTIPLY', zeit.outputs[0], .9), we.inputs['W']); h = K.rechne('ADD', K.rechne('MULTIPLY', K.rechne('ADD', H[0], H[1]), K.rechne('MULTIPLY', staerke.outputs[0], .040)), K.rechne('MULTIPLY', we.outputs[0], .035)); rauh = K.rechne('MULTIPLY', K.rechne('ADD', K.rechne('MULTIPLY', K.rechne('SUBTRACT', 1.0, b.outputs[1]), .06), K.rechne('MULTIPLY', fein, .05)), K.rechne('SUBTRACT', 1.0, pf))
    K.l.new(K.neu('ShaderNodeBump', {'Strength': .85, 'Distance': 1.0, 'Height': K.rechne('ADD', h, rauh)}).outputs[0], P.inputs['Normal']); K.l.new(K.neu('ShaderNodeBump', {'Strength': .55, 'Distance': 1.0, 'Height': h}).outputs[0], P.inputs['Coat Normal']); STOFFE[name] = m; return m
class Regen:
    """feine helle Striche rund um die Kamera; zwei gleiche Lagen übereinander laufen endlos"""
    def __init__(s, n=1500, box=(26, 26, 17), saat=5):
        R = np.random.default_rng(saat); s.box = box; m = bpy.data.materials.new('regenst'); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); mi = K.neu('ShaderNodeMixShader', {0: .34}); K.l.new(K.neu('ShaderNodeBsdfTransparent').outputs[0], mi.inputs[1]); K.l.new(K.neu('ShaderNodeEmission', {0: rgb('#b8cbe8'), 1: .85}).outputs[0], mi.inputs[2]); K.l.new(mi.outputs[0], aus.inputs[0])
        p = R.random((n, 3)) * box - np.array([box[0] / 2, box[1] / 2, 0]); l = R.uniform(.55, 1.5, n); b = R.uniform(.004, .0095, n); V, F = [], []
        for lage in (0, 1):
            for q, L, w in zip(p, l, b):
                o = len(V); z = q[2] + lage * box[2]; r = np.hypot(q[0], q[1]); w = w * (1 + r * .06); a = R.random() * PI; q = q + (np.array([3.0, 0, 0]) if r < 3 else 0); q = q + (np.array([math.copysign(4.2, q[0]), 0, 0]) if math.hypot(q[0], q[1] + 11.5) < 4.2 else 0); dx, dy = w * math.cos(a), w * math.sin(a); V += [(q[0] - dx, q[1] - dy, z), (q[0] + dx, q[1] + dy, z), (q[0] + .10 * L, q[1], z + L)]; F.append((o, o + 1, o + 2))
        me = bpy.data.meshes.new('regen'); me.from_pydata(V, [], F); me.materials.append(m); s.o = bpy.data.objects.new('regen', me); bpy.context.scene.collection.objects.link(s.o); s.o.visible_shadow = False; s.o.visible_diffuse = False; s.o.visible_glossy = False; s.o['beweglich'] = 1
    def pose(s, T, an=1.0, tempo=21.0):
        zeig_(s.o, an > 0); k = bpy.context.scene.camera; b = k.rotation_quaternion @ Vector((0, 0, -1)); c = k.location + Vector((b.x, b.y, 0)) * 11.5; s.o.rotation_euler = (0, 0, math.atan2(b.y, b.x) - PI / 2); s.o.location = (c.x, c.y, max(-3, k.location.z - 9) - (T * tempo) % s.box[2])
def zeig_(o, an): o.hide_render = not bool(an)
def nass_zeit(T, regen=1.0):
    for m in STOFFE.values():
        try: q = m.node_tree.nodes.get('zeit')
        except ReferenceError: continue
        if q is not None: q.outputs[0].default_value = T; m.node_tree.nodes['staerke'].outputs[0].default_value = regen
def tropfen(F, n=26, saat=4):
    """Regentropfen auf dem Gesicht"""
    R = _r.Random(saat); st = stoff('tropfenst', '#e6dccf', rau=.03, glanz=1.0, lack=1.0); N = Netz('tropfen')
    for i in range(n):
        x, z = R.uniform(-.55, .55), R.uniform(-.48, .30)
        if abs(abs(x) - .28) < .17 and -.12 < z < .22: continue
        g = R.uniform(.006, .012); N.add(kugel(g, g * .7, g * R.uniform(1.2, 2.4), 8), st, (x, -.603, .60 + z))
    return N.fertig(F.kopf, gewicht=False, winkel=80)
# ------------------------------------------------------------ Treffer: Stern, Funken, Klingenbogen, Wasserkrone
class Stern:
    """weißer Stern am Treffpunkt, dreht sich zur Kamera, 3 Bilder lang"""
    def __init__(s, n=3):
        s.L = []; g = leuchte('sternw', '#fff4e0', 26); g2 = leuchte('sternk', '#ffffff', 60)
        for i in range(n):
            P = punkt(f'stern{i}'); N = Netz('stern'); [N.add(prisma([(-l, 0), (0, -b), (l, 0), (0, b)], .01), g, rot=(0, a, 0), glatt=False) for l, b, a in ((3.0, .055, .95), (2.1, .05, -.62), (1.2, .045, .15), (1.0, .04, 1.75))]; N.add(kugel(.17, .05, .17, 14), g2); o = N.fertig(P, gewicht=False); o.visible_shadow = False; s.L.append(P)
        s.l = birne((0, 0, -60), 0, '#ffe2b8', .4)
    def pose(s, t, treffer, gr=1.0):
        """treffer = [(zeit, ort, stärke)]"""
        an = [(t - z, p, q) for z, p, q in treffer if 0 <= t - z < .115][-len(s.L):]; s.l.data.energy = 0
        for i, P in enumerate(s.L):
            for o in P.children: zeig_(o, i < len(an))
            if i < len(an): u, p, q = an[i]; k = (1.0 if u < .04 else .72 if u < .075 else .34) * q * gr; P.location = p; P.scale = (k * .52,) * 3; r = bpy.context.scene.camera.rotation_quaternion @ Euler((-PIH, 0, 0)).to_quaternion(); P.rotation_mode = 'QUATERNION'; P.rotation_quaternion = r @ Euler((0, 1.3 * i + p[0], 0)).to_quaternion(); s.l.location = Vector(p) + (r @ Vector((0, 0, 0))) ; s.l.data.energy = 330 * k; s.l.location = Vector(p) + (bpy.context.scene.camera.location - Vector(p)).normalized() * .8
class Funken:
    """glühende Splitter fliegen vom Treffer weg und fallen"""
    def __init__(s, n=30, k=3, saat=2, c='#ffb24a'):
        R = np.random.default_rng(saat); s.n = n; s.k = k; s.v = np.stack([R.normal(0, 1, (k, n)), R.normal(0, .7, (k, n)), R.uniform(-.2, 1.4, (k, n))], -1); st = leuchte('funkst' + c, c, 5); s.O = []
        for i in range(k * n): N = Netz('fu'); g = R.uniform(.009, .019); N.add(kugel(g, g, g * 7, 6), st); o = N.fertig(gewicht=False); o.visible_shadow = False; o['beweglich'] = 1; s.O.append(o)
    def pose(s, t, treffer, st=1.0):
        an = [(t - z, p, q) for z, p, q in treffer if 0 <= t - z < .55][-s.k:]
        for j in range(s.k):
            for i in range(s.n):
                o = s.O[j * s.n + i]
                if j >= len(an) or i > s.n * min(1, .35 + an[j][2] * .5): zeig_(o, False); continue
                u, p, q = an[j]; v = s.v[j, i] * (4.6 * st * (.6 + .5 * q)); d = np.array(p) + v * u * (1 - .5 * u) + (0, 0, -7 * u * u); zeig_(o, u < .30 + .008 * i and d[2] > .02); o.location = tuple(d); w = Vector(v + np.array([0, 0, -14 * u])); o.rotation_euler = w.to_track_quat('Z', 'Y').to_euler(); l = 1 - .6 * u; o.scale = (l, l, l)
def bogenst(c='#dfe9ff'):
    k = 'bogenst' + c
    if k in STOFFE: return STOFFE[k]
    m = bpy.data.materials.new(k); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); a = K.neu('ShaderNodeAttribute', attribute_name='spur').outputs[1]; x = K.neu('ShaderNodeSeparateXYZ', {0: a}); al = K.rechne('MULTIPLY', K.rechne('POWER', x.outputs[0], 1.8), K.rechne('POWER', x.outputs[1], 1.3)); mi = K.neu('ShaderNodeMixShader', {0: K.rechne('MULTIPLY', al, .85, klemm=True)}); K.l.new(K.neu('ShaderNodeBsdfTransparent').outputs[0], mi.inputs[1]); K.l.new(K.neu('ShaderNodeEmission', {0: rgb(c), 1: 2.4}).outputs[0], mi.inputs[2]); K.l.new(mi.outputs[0], aus.inputs[0]); STOFFE[k] = m; return m
class Spur:
    """heller Bogen hinter der Klinge aus der wirklichen Bewegung: punkte(t) -> (innen, spitze)"""
    N = 22
    def __init__(s, c='#dfe9ff'):
        n = s.N; me = bpy.data.meshes.new('spur'); me.from_pydata([(0, 0, 0)] * (2 * n), [], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(n - 1)]); me.materials.append(bogenst(c)); a = me.attributes.new('spur', 'FLOAT_VECTOR', 'POINT'); a.data.foreach_set('vector', np.array([(1 - i / (n - 1), q, 0) for i in range(n) for q in (0.0, 1.0)], np.float32).ravel()); s.o = bpy.data.objects.new('spur', me); bpy.context.scene.collection.objects.link(s.o); s.o.visible_shadow = False; s.o.visible_diffuse = False
    def pose(s, t, punkte, dauer=.12, ab=2.6):
        P = [punkte(t - dauer * i / (s.N - 1)) for i in range(s.N)]; weg = sum(float(np.linalg.norm(np.array(P[i][1]) - np.array(P[i + 1][1]))) for i in range(s.N - 1)); an = weg / dauer / 10 > ab; zeig_(s.o, an)
        if an: s.o.data.vertices.foreach_set('co', np.array([q for p in P for q in p], np.float32).ravel()); s.o.data.update()
class Krone:
    """Wasser spritzt ringförmig hoch (Fuß rutscht, Sprung landet)"""
    def __init__(s, n=46, saat=3):
        R = np.random.default_rng(saat); st = stoff('wasserp', '#a9bdd8', rau=.05, glanz=1.0, lack=1.0, licht=.10); s.w = punkt('krone'); s.v = np.stack([R.uniform(0, TAU, n), R.uniform(.5, 1.2, n), R.uniform(.5, 1.5, n)], 1); s.O = []
        for i in range(n): N = Netz('tr'); g = R.uniform(.025, .075); N.add(kugel(g, g, g * 1.7, 8), st); s.O.append(N.fertig(s.w, gewicht=False, winkel=80))
    def pose(s, t, treffer, st=1.0):
        an = [(t - z, p, q) for z, p, q in treffer if 0 <= t - z < .6][-1:]
        if not an: [zeig_(o, False) for o in s.O]; return
        u, p, q = an[0]; s.w.location = (p[0], p[1], .02)
        for o, (a, r, h) in zip(s.O, s.v): z = h * 5.4 * q * st * u - 11 * u * u; zeig_(o, z > 0); d = .25 + r * 5.2 * q * st * u; o.location = (d * math.cos(a), d * math.sin(a), max(z, 0)); o.rotation_euler = (0, 0, a)
# ------------------------------------------------------------ Risse
def rissst(c='#ff8c12', st=5.0): return leuchte('riss' + c + str(st), c, st)
class Risse:
    """Risse auf den Kästen einer Figur, wachsen mit setz(q). teile = {'kopf': n, 'rumpf': n, 'armL': n, …}"""
    MASS = dict(rumpf=(1.98, .98, 1.98, (0, 0, 1.0)), armL=(.94, .94, 2.04, (0, 0, -.62)), armR=(.94, .94, 2.04, (0, 0, -.62)), beinL=(.96, .96, 2.0, (0, 0, -.98)), beinR=(.96, .96, 2.0, (0, 0, -.98)), kopf=(1.25, 1.2, 1.12, (0, 0, .60)))
    GES = [[(-.60, .22), (-.50, .10), (-.52, -.05), (-.38, -.16), (-.40, -.30), (-.25, -.38), (-.27, -.55)], [(.18, .55), (.10, .40), (.16, .30), (.05, .20), (.09, .05), (.01, -.06), (.06, -.16)], [(.61, -.10), (.50, -.20), (.52, -.32), (.36, -.36), (.30, -.50)], [(-.38, -.16), (-.24, -.12), (-.17, -.20), (-.06, -.18)], [(-.30, .55), (-.36, .42), (-.28, .36), (-.33, .27)], [(.50, -.20), (.36, -.16), (.30, -.22), (.18, -.19)], [(.44, .55), (.40, .42), (.47, .34), (.42, .26)]]
    def __init__(s, F, teile, saat=1, c='#ffb020', dick=1.0, st=5.0):
        s.L = []; s.F = F; R = _r.Random(saat); s.stoff = rissst(c, st); s.rand = stoff('rissrand', '#1c0a04', rau=1)
        for teil, n in teile.items():
            w, d, h, m = s.MASS[teil]; E = getattr(F, teil)
            for i in range(n):
                if teil == 'kopf':
                    if i >= len(s.GES): break
                    W = [[(s._rund(x, z, w, d, h, m), s._rund(x, z, w, d, h, m, vor=.030)) for x, z in s._fein(s.GES[i])]]
                else: W = s._weg(R, w, d, h, m)
                s.L.append((teil, s._kurven(W, E, dick, i), R.random()))
    def _fein(s, W): return [tuple(np.array(a) + (np.array(b) - a) * q) for a, b in zip(W, W[1:]) for q in (0, .34, .67)] + [W[-1]]
    def _rund(s, x, z, w, d, h, m, r=.17, vor=.0):
        """Punkt auf der abgerundeten Vorderseite des Kopfes"""
        a, b = max(0, abs(x) - (w / 2 - r)), max(0, abs(z) - (h / 2 - r)); k = math.hypot(a, b); f = min(1, r * .97 / k) if k > 0 else 1; x -= math.copysign(a * (1 - f), x); z -= math.copysign(b * (1 - f), z); k = min(k * f, r); return (x, -(d / 2 - r + math.sqrt(max(0, r * r - k * k))) - .002 - vor, z + m[2])
    def _weg(s, R, w, d, h, m):
        """zackiger Riss auf einer Seite (vorn bevorzugt), mit Ästen"""
        q = R.choice((0, 0, 0, 1, 3, 2)); B = w if q in (0, 2) else d; x, z = R.uniform(-B * .42, B * .42), R.uniform(-h * .40, h * .46); a = R.uniform(-2.6, -.5) if R.random() < .8 else R.uniform(0, TAU); L = [(x, z)]; aeste = []
        for i in range(R.randint(6, 10)):
            a += R.uniform(-.75, .75); l = R.uniform(.09, .22); x, z = x + l * math.cos(a), z + l * math.sin(a)
            if abs(x) > B * .485 or abs(z) > h * .47: break
            L.append((x, z))
            if R.random() < .38: b = a + R.choice((-1, 1)) * R.uniform(.7, 1.2); X = [(x, z)]; [X.append((X[-1][0] + .12 * math.cos(b + R.uniform(-.4, .4)), X[-1][1] + .12 * math.sin(b + R.uniform(-.4, .4)))) for _ in range(R.randint(1, 3))]; aeste.append([p for p in X if abs(p[0]) < B * .485 and abs(p[1]) < h * .47])
        f = lambda p, e: {0: (p[0], -d / 2 - e, p[1]), 2: (-p[0], d / 2 + e, p[1]), 1: (w / 2 + e, p[0], p[1]), 3: (-w / 2 - e, -p[0], p[1])}[q]; return [[(tuple(np.array(f(p, .002)) + m), tuple(np.array(f(p, .034)) + m)) for p in X] for X in [L] + aeste if len(X) > 1]
    def _kurven(s, W, E, dick, i):
        O = []
        for r, st, vor in ((.042 * dick, s.rand, 0), (.022 * dick, s.stoff, 1)):
            c = bpy.data.curves.new('riss', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 1; c.materials.append(st); c.bevel_factor_mapping_end = 'SPLINE'
            for X in W:
                p = c.splines.new('POLY'); p.points.add(len(X) - 1); [setattr(p.points[k], 'co', (*q, 1)) for k, q in enumerate([q[vor] for q in X])]; [setattr(p.points[k], 'radius', (1.25 - .95 * k / (len(X) - 1))) for k in range(len(X))]
            o = bpy.data.objects.new('riss', c); bpy.context.scene.collection.objects.link(o); o.parent = E; o.visible_shadow = False; vor or None; O.append(o)
            if not vor: o.scale = (.9985,) * 3 if False else (1, 1, 1)
        return O
    def setz(s, q, staffel=.65, teile=None):
        """q 0…1: alle Risse wachsen nacheinander"""
        for t, O, z in s.L:
            if teile and t not in teile: continue
            u = klemm((q - z * staffel) / (1 - staffel)) if staffel < 1 else float(q > z)
            for o in O: zeig_(o, u > .001 and not s.F.w.hide_render); o.data.bevel_factor_end = max(.001, u)
# ------------------------------------------------------------ Kampf
POSE0 = dict(x=0., y=0., z=0., dreh=0., kopf=(0, 0, 0), rumpf=(0, 0, 0), aL=(.1, .1), aR=(.1, .1), bL=0., bR=0., hoch=0., kipp=(0, 0), aLd=0., aRd=0., w=.4, wd=0.)
def kurve(u, art):
    if art == 'hieb': return u ** 2.3
    if art == 'aus': return 1 - (1 - u) ** 2.4
    if art == 'halt': return 1 - (1 - u) ** 5
    if art == 'gleich': return u
    return sanft(u)
class Kampf:
    """Haltungen mit Zeiten. art gilt für den Weg ZU dieser Haltung: sanft | aus (Ausholen) | hieb (Schlag) | halt | gleich. Nicht genannte Werte bleiben."""
    def __init__(s, F, L):
        s.F = F; s.L = []; P = dict(POSE0)
        for q in L: z, H = q[0], q[1]; P = {**P, **H}; s.L.append((z, P, q[2] if len(q) > 2 else 'sanft'))
    def werte(s, t):
        L = s.L
        if t <= L[0][0]: return dict(L[0][1])
        for (a, A, _), (b, B, art) in zip(L, L[1:]):
            if t < b:
                u = klemm((t - a) / max(1e-6, b - a)); k = kurve(u, art); r = {}
                for n in A:
                    x, y = np.array(A[n], float), np.array(B[n], float); v = x + (y - x) * (kurve(min(1, u * 1.18), art) if n in ('rumpf', 'x', 'y', 'dreh') else k); r[n] = tuple(v) if v.ndim else float(v)
                return r
        return dict(L[-1][1])
    def stell(s, t):
        if schwung.ST.lies: return
        P = s.werte(t); F = s.F; w, wd = P.pop('w'), P.pop('wd'); ROH(F, **P)
        if getattr(F, 'waffe', None) is not None: F.waffe.rotation_euler = (w, wd, 0)
        if getattr(F, 'schild', None) is not None: F.schild.rotation_euler = (P['aL'][0] + w - .4 + P['rumpf'][0] * -1, wd, -P['aLd'])
    def klinge(s, innen=(0, -2.2, 0), spitze=(0, -4.3, 0), seite=-1):
        """Funktion t -> (innen, spitze) in der Welt, aus denselben Werten gerechnet"""
        F = s.F; g = F.gr; W0 = F.waffe.location.copy()
        def f(t):
            P = s.werte(t); M = Matrix.Translation((P['x'], P['y'], P['z'] + P['hoch'] * g)) @ Euler((P['kipp'][0], P['kipp'][1], P['dreh'])).to_matrix().to_4x4() @ Matrix.Scale(g, 4) @ Matrix.Translation((0, 0, 2.0)) @ Euler((P['rumpf'][0], P['rumpf'][2], P['rumpf'][1])).to_matrix().to_4x4() @ Matrix.Translation((1.5 * seite, 0, 1.62)); a = P['aR'] if seite < 0 else P['aL']; M = M @ Euler((-a[0], a[1] if seite < 0 else -a[1], P['aRd'] if seite < 0 else P['aLd'])).to_matrix().to_4x4() @ Matrix.Translation(W0) @ Euler((P['w'], P['wd'], 0)).to_matrix().to_4x4(); q = F.waffe.scale[0]; return tuple(M @ (Vector(innen) * q)), tuple(M @ (Vector(spitze) * q))
        return f
