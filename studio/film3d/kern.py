"""Film-Maschine (Blender/bpy): Grundlagen – Netze, Stoffe, Licht, Kamera. Einheit: Figur ist etwa 5,5 hoch, Blick nach -Y, oben +Z."""
import bpy, bmesh, math, random, os
import numpy as np
from mathutils import Vector, Matrix, Euler
PI = math.pi; TAU = 2 * PI
HIER = os.path.dirname(os.path.abspath(__file__))
SCHRIFT = {'schild': HIER + '/schrift/DMSerifDisplay.ttf', 'fett': HIER + '/schrift/NotoSans-ExtraBold.ttf', 'normal': HIER + '/schrift/NotoSans-Bold.ttf'}

def lerp(a, b, t): return a + (b - a) * t
def klemm(x, a=0.0, b=1.0): return max(a, min(b, x))
def sanft(x): x = klemm(x); return x * x * (3 - 2 * x)
def rgb(h, a=1.0):
    """'#rrggbb' (sRGB) -> lineare Farbe"""
    if not isinstance(h, str): return tuple(h)[:3] + (a,)
    h = h.lstrip('#'); v = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4) for c in v) + (a,)

def leer():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    STOFFE.clear(); VORLAGE.clear()

# ---------------------------------------------------------------- Stoffe
STOFFE = {}
class Knoten:
    def __init__(s, m): s.t = m.node_tree; s.n = s.t.nodes; s.l = s.t.links
    def neu(s, typ, ein=None, **k):
        q = s.n.new(typ)
        for a, v in k.items(): setattr(q, a, v)
        for a, v in (ein or {}).items():
            z = q.inputs[a]
            if isinstance(v, bpy.types.NodeSocket): s.l.new(v, z)
            else: z.default_value = v
        return q
    def mix(s, f, a, b, art='MIX'):
        q = s.n.new('ShaderNodeMix'); q.data_type = 'RGBA'; q.blend_type = art
        for i, v in ((0, f), (6, a), (7, b)):
            if isinstance(v, bpy.types.NodeSocket): s.l.new(v, q.inputs[i])
            else: q.inputs[i].default_value = v
        return q.outputs[2]
    def rechne(s, op, a, b=0.0, c=None, klemm=False):
        q = s.n.new('ShaderNodeMath'); q.operation = op; q.use_clamp = klemm
        for i, v in enumerate((a, b, c)):
            if v is None: continue
            if isinstance(v, bpy.types.NodeSocket): s.l.new(v, q.inputs[i])
            else: q.inputs[i].default_value = v
        return q.outputs[0]
    def rampe(s, f, stufen):
        q = s.n.new('ShaderNodeValToRGB'); s.l.new(f, q.inputs[0]); e = q.color_ramp.elements
        while len(e) < len(stufen): e.new(0.5)
        for x, (p, c) in zip(e, stufen): x.position = p; x.color = c if len(c) == 4 else tuple(c) + (1,)
        return q.outputs[0]

def stoff(name, farbe, farbe2=None, rau=0.6, skala=3.0, streck=(1, 1, 1), menge=1.0, insel=0.0, ton=0.0, beule=0.0, bskala=20.0, bstreck=None, bart='noise', metall=0.0, haut=0.0, flaum=0.0, lack=0.0, glanz=0.5, licht=0.0, durch=0.0, schmutz=0.0, raum='Object'):
    """Allzweck-Stoff: Farbe mischt sich fleckig mit farbe2; insel = jede Planke/Stein/Blatt anders hell; ton = anders im Farbton; beule = Oberflächen-Relief."""
    if name in STOFFE: return STOFFE[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; K = Knoten(m); K.n.clear()
    aus = K.neu('ShaderNodeOutputMaterial'); P = K.neu('ShaderNodeBsdfPrincipled'); K.l.new(P.outputs[0], aus.inputs[0])
    ko = K.neu('ShaderNodeTexCoord').outputs[raum]; geo = K.neu('ShaderNodeNewGeometry'); ins = geo.outputs['Random Per Island']
    def karte(sk, st):
        v = K.neu('ShaderNodeVectorMath', {0: ko, 1: tuple(sk * q for q in st)}, operation='MULTIPLY').outputs[0]
        if insel or ton:
            w = K.neu('ShaderNodeCombineXYZ', {0: K.rechne('MULTIPLY', ins, 37.0), 1: K.rechne('MULTIPLY', ins, 71.0), 2: K.rechne('MULTIPLY', ins, 13.0)}).outputs[0]
            v = K.neu('ShaderNodeVectorMath', {0: v, 1: w}, operation='ADD').outputs[0]
        return v
    c = rgb(farbe)
    if farbe2 is not None:
        n = K.neu('ShaderNodeTexNoise', {'Vector': karte(skala, streck), 'Scale': 1.0, 'Detail': 5.0, 'Roughness': 0.6}).outputs[0]
        f = K.neu('ShaderNodeMapRange', {0: n, 1: 0.32, 2: 0.68, 3: 0.0, 4: menge}).outputs[0]
        c = K.mix(f, rgb(farbe), rgb(farbe2))
    if insel or ton:
        h = K.neu('ShaderNodeHueSaturation', {'Hue': K.rechne('ADD', 0.5, K.rechne('MULTIPLY', K.rechne('SUBTRACT', K.rechne('FRACT', K.rechne('MULTIPLY', ins, 7.3)), 0.5), ton)), 'Value': K.rechne('ADD', 1.0, K.rechne('MULTIPLY', K.rechne('SUBTRACT', ins, 0.5), 2 * insel)), 'Color': c}); c = h.outputs[0]
    if schmutz:
        q = K.neu('ShaderNodeTexNoise', {'Vector': karte(0.9, (1, 1, 0.5)), 'Scale': 1.0, 'Detail': 8.0, 'Roughness': 0.7}).outputs[0]
        c = K.mix(K.neu('ShaderNodeMapRange', {0: q, 1: 0.45, 2: 0.75, 3: 0.0, 4: schmutz}).outputs[0], c, (0.10, 0.07, 0.045, 1), 'MULTIPLY') if False else K.mix(K.neu('ShaderNodeMapRange', {0: q, 1: 0.45, 2: 0.75, 3: 0.0, 4: schmutz}).outputs[0], c, (0.16, 0.12, 0.08, 1))
    def setz(k, v):
        z = P.inputs[k]
        if isinstance(v, bpy.types.NodeSocket): K.l.new(v, z)
        else: z.default_value = v
    setz('Base Color', c); setz('Roughness', rau); setz('Metallic', metall); setz('Specular IOR Level', glanz)
    if haut: setz('Subsurface Weight', haut); setz('Subsurface Radius', (0.30, 0.12, 0.06)); setz('Subsurface Scale', 0.18)
    if flaum: setz('Sheen Weight', flaum); setz('Sheen Roughness', 0.5)
    if lack: setz('Coat Weight', lack); setz('Coat Roughness', 0.12)
    if licht: setz('Emission Color', c); setz('Emission Strength', licht)
    if beule:
        v = karte(bskala, bstreck or streck)
        if bart == 'noise': h = K.neu('ShaderNodeTexNoise', {'Vector': v, 'Scale': 1.0, 'Detail': 4.0, 'Roughness': 0.6}).outputs[0]
        elif bart == 'gewebe':
            sx = K.neu('ShaderNodeSeparateXYZ', {0: v}); a = K.rechne('SINE', K.rechne('ADD', sx.outputs[0], sx.outputs[1])); b = K.rechne('SINE', sx.outputs[2]); h = K.rechne('MULTIPLY', K.rechne('ADD', K.rechne('MULTIPLY', a, b), 1.0), 0.5)
        elif bart == 'strick':
            sx = K.neu('ShaderNodeSeparateXYZ', {0: v}); u = K.rechne('ADD', sx.outputs[0], sx.outputs[1]); a = K.rechne('ABSOLUTE', K.rechne('SINE', u)); h = K.rechne('MULTIPLY', a, K.rechne('ADD', 0.75, K.rechne('MULTIPLY', 0.25, K.rechne('SINE', K.rechne('ADD', K.rechne('MULTIPLY', sx.outputs[2], 2.0), K.rechne('MULTIPLY', a, 2.5))))))
        else: h = K.neu('ShaderNodeTexVoronoi', {'Vector': v, 'Scale': 1.0}, feature='F1').outputs[0]
        K.l.new(K.neu('ShaderNodeBump', {'Strength': min(1, beule), 'Distance': 0.05, 'Height': h}).outputs[0], P.inputs['Normal'])
    if durch:
        T = K.neu('ShaderNodeBsdfTranslucent'); (K.l.new(c, T.inputs[0]) if isinstance(c, bpy.types.NodeSocket) else setattr(T.inputs[0], 'default_value', c)); M = K.neu('ShaderNodeMixShader', {0: durch, 1: P.outputs[0], 2: T.outputs[0]}); K.l.new(M.outputs[0], aus.inputs[0])
    STOFFE[name] = m; return m

def leuchte(name, farbe, staerke):
    if name in STOFFE: return STOFFE[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); K.l.new(K.neu('ShaderNodeEmission', {0: rgb(farbe), 1: staerke}).outputs[0], aus.inputs[0]); STOFFE[name] = m; return m

def glas(name='glas', farbe='#17344a', rau=0.08):
    """Fensterscheibe: dunkel, spiegelt den Himmel (kein echtes Glas – schnell)"""
    return stoff(name, farbe, rau=rau, glanz=0.9, lack=0.6)

def bildstoff(name, pfad, rau=0.6, licht=0.0, alpha=False):
    if name in STOFFE: return STOFFE[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); P = K.neu('ShaderNodeBsdfPrincipled'); T = K.neu('ShaderNodeTexImage', {'Vector': K.neu('ShaderNodeTexCoord').outputs['UV']}); T.image = bpy.data.images.load(pfad, check_existing=True); T.name = 'bild'
    K.l.new(T.outputs[0], P.inputs['Base Color']); P.inputs['Roughness'].default_value = rau
    if licht: K.l.new(T.outputs[0], P.inputs['Emission Color']); P.inputs['Emission Strength'].default_value = licht
    if alpha: K.l.new(T.outputs[1], P.inputs['Alpha'])
    K.l.new(P.outputs[0], aus.inputs[0]); STOFFE[name] = m; return m

# ---------------------------------------------------------------- Netze
VORLAGE = {}
def kasten(w, d, h, r=0.04, seg=3):
    """Kasten mit runden Kanten, Mitte 0 -> (punkte, flaechen)"""
    r = max(0.0, min(r, 0.49 * min(w, d, h))); k = (round(w, 3), round(d, 3), round(h, 3), round(r, 4), seg)
    if k in VORLAGE: return VORLAGE[k]
    b = bmesh.new(); bmesh.ops.create_cube(b, size=1.0); bmesh.ops.scale(b, vec=(w, d, h), verts=b.verts)
    if r > 0.0005: bmesh.ops.bevel(b, geom=b.edges[:], offset=r, segments=seg, profile=0.5, affect='EDGES', clamp_overlap=True)
    b.verts.ensure_lookup_table(); p = np.array([v.co[:] for v in b.verts]); f = [tuple(v.index for v in q.verts) for q in b.faces]; b.free(); VORLAGE[k] = (p, f); return p, f
def kugel(rx, ry, rz, n=20):
    m = max(6, n // 2); p = [(0, 0, rz)]; f = []
    for i in range(1, m):
        a = PI * i / m; p += [(rx * math.sin(a) * math.cos(TAU * j / n), ry * math.sin(a) * math.sin(TAU * j / n), rz * math.cos(a)) for j in range(n)]
    p.append((0, 0, -rz)); L = len(p) - 1
    f += [(0, 1 + j, 1 + (j + 1) % n) for j in range(n)]
    for i in range(m - 2):
        a, b = 1 + i * n, 1 + (i + 1) * n; f += [(a + j, b + j, b + (j + 1) % n, a + (j + 1) % n) for j in range(n)]
    a = 1 + (m - 2) * n; f += [(a + j, L, a + (j + 1) % n) for j in range(n)]; return np.array(p, float), f
def rohr(weg, rad, n=10, zu=True, platt=1.0, oben=(0, 0, 1), rillen=0, rt=0.0):
    """Rohr entlang weg; rad = Zahl oder Liste; platt = Verhältnis Dicke/Breite; rillen = Längsrillen (Haarsträhne)"""
    W = np.array(weg, float); m = len(W); R = np.full(m, rad, float) if np.isscalar(rad) else np.array(rad, float)
    T = np.gradient(W, axis=0); T /= np.linalg.norm(T, axis=1)[:, None] + 1e-9; P = []; u = np.array(oben, float)
    if np.ndim(u) == 1: u = np.tile(u, (m, 1))
    for i in range(m):
        s = np.cross(T[i], u[i]); L = np.linalg.norm(s); s = s / L if L > 1e-4 else np.array([1.0, 0, 0]); o = np.cross(s, T[i])
        for j in range(n):
            a = TAU * j / n; q = 1 + (rt * math.cos(rillen * a) if rillen else 0); P.append(W[i] + R[i] * q * (math.cos(a) * s + platt * math.sin(a) * o))
    F = [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(m - 1) for j in range(n)]
    if zu: F += [tuple(range(n))[::-1], tuple(range((m - 1) * n, m * n))]
    return np.array(P), F
def walze(r, h, n=24, r2=None, rk=0.0):
    r2 = r if r2 is None else r2
    if rk: return dreh([(0, -h / 2), (r - rk, -h / 2), (r - .3 * rk, -h / 2 + .3 * rk), (r, -h / 2 + rk), (r2, h / 2 - rk), (r2 - .3 * rk, h / 2 - .3 * rk), (r2 - rk, h / 2), (0, h / 2)], n)
    return dreh([(0, -h / 2), (r, -h / 2), (r2, h / 2), (0, h / 2)], n)
def dreh(profil, n=24):
    """Drehkörper aus (radius, höhe)"""
    P = []; F = []; idx = []
    for r, z in profil:
        if r < 1e-6: idx.append([len(P)] * n); P.append((0, 0, z))
        else: idx.append(list(range(len(P), len(P) + n))); P += [(r * math.cos(TAU * j / n), r * math.sin(TAU * j / n), z) for j in range(n)]
    for a, b in zip(idx, idx[1:]):
        for j in range(n):
            q = [a[j], a[(j + 1) % n], b[(j + 1) % n], b[j]]; u = list(dict.fromkeys(q))
            if len(u) > 2: F.append(tuple(u))
    return np.array(P, float), F
def prisma(umriss, tiefe):
    """Umriss (x,z) gegen den Uhrzeiger, Dicke entlang y (Mitte 0)"""
    n = len(umriss); P = [(x, -tiefe / 2, z) for x, z in umriss] + [(x, tiefe / 2, z) for x, z in umriss]
    return np.array(P, float), [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)]
def dr(x=0, y=0, z=0): return np.array(Euler((x, y, z)).to_matrix())
def bew(g, pos=(0, 0, 0), rot=None, sk=None):
    p, f = g; p = p * np.array(sk) if sk is not None else p
    if rot is not None: p = p @ (dr(*rot) if len(np.shape(rot)) == 1 else np.array(rot)).T
    return p + np.array(pos, float), f

class Netz:
    """Sammelt viele Teile mit Stoffen zu EINEM Objekt"""
    def __init__(s, name): s.name = name; s.P = []; s.F = []; s.M = []; s.n = 0; s.st = []; s.g = []
    def add(s, g, st, pos=(0, 0, 0), rot=None, sk=None, glatt=True):
        p, f = bew(g, pos, rot, sk); i = s.st.index(st) if st in s.st else (s.st.append(st) or len(s.st) - 1); o = s.n
        s.P.append(p); s.F += [tuple(q + o for q in x) for x in f]; s.M += [i] * len(f); s.g += [glatt] * len(f); s.n += len(p); return s
    def k(s, st, w, d, h, x, y, z, r=0.04, rot=None, seg=3): return s.add(kasten(w, d, h, r, seg), st, (x, y, z), rot)
    def fertig(s, eltern=None, pos=(0, 0, 0), rot=(0, 0, 0), gewicht=True, winkel=40):
        me = bpy.data.meshes.new(s.name); me.from_pydata(np.concatenate(s.P).tolist() if s.P else [], [], s.F); [me.materials.append(m) for m in s.st]
        me.polygons.foreach_set('material_index', s.M); me.polygons.foreach_set('use_smooth', s.g); me.set_sharp_from_angle(angle=math.radians(winkel)); me.update()
        o = bpy.data.objects.new(s.name, me); bpy.context.scene.collection.objects.link(o); o.location = pos; o.rotation_euler = rot
        if eltern is not None: o.parent = eltern
        if gewicht: q = o.modifiers.new('w', 'WEIGHTED_NORMAL'); q.keep_sharp = True; q.weight = 60
        return o
def punkt(name, eltern=None, pos=(0, 0, 0)):
    o = bpy.data.objects.new(name, None); bpy.context.scene.collection.objects.link(o); o.location = pos; o.empty_display_size = 0.2
    if eltern is not None: o.parent = eltern
    return o
def viele(name, g, st, pos, winkel, gr, kipp=None, eltern=None, farbsaat=None):
    """Sehr viele Kopien (Gras, Blätter) als ein Netz, schnell über numpy. g = (punkte, Dreiecke/Vierecke gleicher Art)"""
    p, f = g; f = np.array(f if len({len(q) for q in f}) == 1 else [(q[0], q[i], q[i + 1]) for q in f for i in range(1, len(q) - 1)]); n = len(pos); pos = np.array(pos, float); c, s = np.cos(winkel), np.sin(winkel); gr = np.broadcast_to(np.array(gr, float).reshape(n, -1), (n, 3)); q = p[None] * gr[:, None, :]
    if kipp is not None:
        a, b = np.cos(kipp), np.sin(kipp); y = q[..., 1] * a[:, None] - q[..., 2] * b[:, None]; z = q[..., 1] * b[:, None] + q[..., 2] * a[:, None]; q = np.stack([q[..., 0], y, z], -1)
    x = q[..., 0] * c[:, None] - q[..., 1] * s[:, None]; y = q[..., 0] * s[:, None] + q[..., 1] * c[:, None]; V = np.stack([x, y, q[..., 2]], -1) + pos[:, None]; V = V.reshape(-1, 3); Fa = (f[None] + (np.arange(n) * len(p))[:, None, None]).reshape(-1, f.shape[1])
    me = bpy.data.meshes.new(name); me.vertices.add(len(V)); me.vertices.foreach_set('co', V.ravel()); me.loops.add(Fa.size); me.loops.foreach_set('vertex_index', Fa.ravel()); me.polygons.add(len(Fa)); me.polygons.foreach_set('loop_start', np.arange(0, Fa.size, Fa.shape[1])); me.polygons.foreach_set('use_smooth', np.ones(len(Fa), bool)); me.materials.append(st); me.update(calc_edges=True); me.validate()
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    if eltern is not None: o.parent = eltern
    return o
def tafelbild(name, w, h, st, eltern=None, pos=(0, 0, 0), rot=(0, 0, 0)):
    """Fläche mit UV für Bilder/Schilder, schaut nach -Y"""
    me = bpy.data.meshes.new(name); me.from_pydata([(-w / 2, 0, -h / 2), (w / 2, 0, -h / 2), (w / 2, 0, h / 2), (-w / 2, 0, h / 2)], [], [(0, 1, 2, 3)]); u = me.uv_layers.new(); [setattr(u.data[i], 'uv', q) for i, q in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)])]; me.materials.append(st)
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); o.location = pos; o.rotation_euler = rot
    if eltern is not None: o.parent = eltern
    return o
def schrift(text, gr, st, pos=(0, 0, 0), rot=(PI / 2, 0, 0), dicke=0.03, font='schild', eltern=None, mitte=True):
    c = bpy.data.curves.new('t', 'FONT'); c.body = text; c.size = gr; c.extrude = dicke; c.bevel_depth = dicke * 0.25; c.align_x = 'CENTER' if mitte else 'LEFT'; c.align_y = 'CENTER'; c.font = bpy.data.fonts.load(SCHRIFT[font], check_existing=True); c.materials.append(st)
    o = bpy.data.objects.new('schrift', c); bpy.context.scene.collection.objects.link(o); o.location = pos; o.rotation_euler = rot
    if eltern is not None: o.parent = eltern
    return o

# ---------------------------------------------------------------- Licht, Himmel, Kamera, Rechnen
def himmel(art='tag', staerke=1.0):
    """tag (hellblau mit zarten Wolkenschleiern) | abend | nacht (sattes Tiefblau) | innen (dunkel)"""
    w = bpy.data.worlds.new('welt'); bpy.context.scene.world = w; w.use_nodes = True; K = Knoten(w); K.n.clear(); aus = K.neu('ShaderNodeOutputWorld'); d = K.neu('ShaderNodeTexCoord').outputs['Generated']; z = K.neu('ShaderNodeSeparateXYZ', {0: d}).outputs[2]
    U = {'tag': ('#d9ecfa', '#8cc3f2', '#3f8fe0'), 'abend': ('#ffd9a0', '#f7a070', '#6a7fc0'), 'nacht': ('#22409a', '#142a80', '#0a1658'), 'innen': ('#20262c', '#1a2026', '#14181c'), 'sturm': ('#ff7a2a', '#5a3a4a', '#0c1c3c'), 'blut': ('#ff5a1a', '#7a1420', '#14081c'), 'tiefblau': ('#6aa0e8', '#1e4fc8', '#0a1f8a'), 'geist': ('#3f8a80', '#143a42', '#040d16')}[art]
    c = K.rampe(K.neu('ShaderNodeMapRange', {0: z, 1: -0.05, 2: 0.75, 3: 0.0, 4: 1.0}).outputs[0], [(0.0, rgb(U[0])), (0.28, rgb(U[1])), (1.0, rgb(U[2]))])
    if art in ('sturm', 'blut', 'geist'):
        v = K.neu('ShaderNodeVectorMath', {0: d, 1: K.neu('ShaderNodeCombineXYZ', {0: K.rechne('ADD', z, 0.22), 1: K.rechne('ADD', z, 0.22), 2: 1.0}).outputs[0]}, operation='DIVIDE').outputs[0]; v = K.neu('ShaderNodeVectorMath', {0: v, 1: (1.3, 1.9, 0.0)}, operation='MULTIPLY').outputs[0]; n = K.neu('ShaderNodeTexNoise', {'Vector': v, 'Scale': 1.25, 'Detail': 9.0, 'Roughness': .60, 'Distortion': .9}).outputs[0]
        dk, li = (rgb('#070c18'), rgb('#4a6a9a')) if art == 'sturm' else (rgb('#030a10'), rgb('#4f8f88')) if art == 'geist' else (rgb('#0a0408'), rgb('#c0301a')); wo = K.rampe(n, [(.36, dk), (.50, dk), (.60, li), (.68, dk)]); c = K.mix(K.neu('ShaderNodeMapRange', {0: K.rechne('MULTIPLY', K.neu('ShaderNodeMapRange', {0: z, 1: .02, 2: .30, 3: 0.0, 4: 1.0}).outputs[0], K.neu('ShaderNodeMapRange', {0: n, 1: .38, 2: .55, 3: 1.0, 4: .45}).outputs[0]), 1: 0, 2: 1, 3: 0, 4: 1}).outputs[0], c, wo)
    if art in ('tag', 'abend', 'tiefblau'):
        v = K.neu('ShaderNodeVectorMath', {0: d, 1: K.neu('ShaderNodeCombineXYZ', {0: K.rechne('ADD', z, 0.35), 1: K.rechne('ADD', z, 0.35), 2: 1.0}).outputs[0]}, operation='DIVIDE').outputs[0]; v = K.neu('ShaderNodeVectorMath', {0: v, 1: (1.6, 3.6, 0.0)}, operation='MULTIPLY').outputs[0]
        n = K.neu('ShaderNodeTexNoise', {'Vector': v, 'Scale': 1.1, 'Detail': 7.0, 'Roughness': 0.55, 'Distortion': 0.6}).outputs[0]; c = K.mix(K.neu('ShaderNodeMapRange', {0: n, 1: 0.50, 2: 0.78, 3: 0.0, 4: 0.8}).outputs[0], c, rgb('#ffe6c8' if art == 'abend' else '#ffffff'))
    b = K.neu('ShaderNodeBackground', {0: c, 1: staerke}); K.l.new(b.outputs[0], aus.inputs[0]); return w
def sonne(staerke=4.0, farbe='#ffe9c8', von=(-6, -8, 10), weich=2.5):
    l = bpy.data.lights.new('sonne', 'SUN'); l.energy = staerke; l.color = rgb(farbe)[:3]; l.angle = math.radians(weich); o = bpy.data.objects.new('sonne', l); bpy.context.scene.collection.objects.link(o); o.rotation_euler = (Vector((0, 0, 0)) - Vector(von)).to_track_quat('-Z', 'Y').to_euler(); return o
def flaechenlicht(pos, ziel, gr, watt, farbe='#ffffff', gr2=None):
    l = bpy.data.lights.new('fl', 'AREA'); l.energy = watt; l.color = rgb(farbe)[:3]; l.size = gr; l.shape = 'RECTANGLE'; l.size_y = gr2 or gr; o = bpy.data.objects.new('fl', l); bpy.context.scene.collection.objects.link(o); o.location = pos; o.rotation_euler = (Vector(ziel) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False; return o
def birne(pos, watt, farbe='#ffb866', r=0.15):
    l = bpy.data.lights.new('birne', 'POINT'); l.energy = watt; l.color = rgb(farbe)[:3]; l.shadow_soft_size = r; o = bpy.data.objects.new('birne', l); bpy.context.scene.collection.objects.link(o); o.location = pos; return o
def _sicher_speichern():
    """Bilder erst unter anderem Namen schreiben und dann umbenennen: sonst liest ein zweiter Rechner-Prozess ein halbes Bild (rosa Flecken)"""
    import os; from PIL import Image
    if getattr(Image.Image, '_sicher', 0): return
    alt = Image.Image.save
    def save(im, ziel, *a, **k):
        if not isinstance(ziel, (str, os.PathLike)): return alt(im, ziel, *a, **k)
        r, e = os.path.splitext(os.fspath(ziel)); t = f'{r}.{os.getpid()}{e}'; alt(im, t, *a, **k); os.replace(t, ziel)
    Image.Image.save = save; Image.Image._sicher = 1
_sicher_speichern()
WEIT = [500]   # Sichtweite; Riesenwelten setzen sie höher
def kamera(pos, blick, fov=38, roll=0.0, scharf=None, blende=None):
    s = bpy.context.scene; o = s.camera
    if o is None: c = bpy.data.cameras.new('kam'); o = bpy.data.objects.new('kam', c); s.collection.objects.link(o); s.camera = o; o.rotation_mode = 'QUATERNION'
    c = o.data; c.sensor_fit = 'VERTICAL'; c.angle_y = math.radians(fov); o.location = pos; q = (Vector(blick) - Vector(pos)).to_track_quat('-Z', 'Y'); o.rotation_quaternion = q @ Euler((0, 0, roll)).to_quaternion(); c.clip_end = WEIT[0]
    c.dof.use_dof = blende is not None
    if blende is not None: c.dof.aperture_fstop = blende; c.dof.focus_distance = scharf if scharf is not None else (Vector(blick) - Vector(pos)).length
    return o
def rechnen(br=720, ho=1280, proben=24, unschaerfe=False):
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles; c.device = 'CPU'; c.samples = proben; c.use_adaptive_sampling = True; c.adaptive_threshold = 0.05; c.adaptive_min_samples = 8; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
    c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 2; c.transmission_bounces = 2; c.transparent_max_bounces = 6; c.sample_clamp_indirect = 4.0; c.caustics_reflective = False; c.caustics_refractive = False; c.use_fast_gi = False; c.blur_glossy = 1.0
    s.render.use_persistent_data = True; s.render.resolution_x = br; s.render.resolution_y = ho; s.render.resolution_percentage = 100; s.render.fps = 30; s.render.use_motion_blur = unschaerfe; s.render.motion_blur_shutter = 0.4; s.render.threads_mode = 'AUTO'
    s.view_settings.view_transform = 'Standard'; s.view_settings.look = 'None'; s.render.image_settings.file_format = 'PNG'
def bild(pfad):
    bpy.context.scene.render.filepath = pfad; bpy.ops.render.render(write_still=True)
