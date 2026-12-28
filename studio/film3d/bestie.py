"""Monster aus einem Guss: Muskeln, Rippen und Knochen werden als weiche Formen verschmolzen (SDF + Marching Cubes), dann mit eigenem Knochengerüst bewegt.
Bestie(name, bau) mit bau = dict(kn={knochen: (kopfpunkt, eltern)}, form=[(knochen, p0, p1, r0, r1)], …). '…L' wird automatisch gespiegelt ('…R')."""
from kern import *
import os, hashlib, pickle
ORD = '/tmp/film3d_bestien'
def spiegel(b): return b[:-1] + 'R' if b.endswith('L') else b
def giess(form, h=.08, k=.22, glatt=1):
    """Kapseln weich verschmelzen -> Punkte, Dreiecke"""
    from skimage.measure import marching_cubes
    from scipy.ndimage import gaussian_filter
    A = np.array([list(p0) + list(p1) + [r0, r1] for _, p0, p1, r0, r1 in form], float); m = max(A[:, 6].max(), A[:, 7].max()); lo = np.minimum(A[:, :3], A[:, 3:6]).min(0) - m - .4; hi = np.maximum(A[:, :3], A[:, 3:6]).max(0) + m + .4; n = np.ceil((hi - lo) / h).astype(int) + 1; X = [lo[i] + h * np.arange(n[i]) for i in range(3)]; V = np.full(n, 9.0, np.float32)
    for q in A:
        a, b, r0, r1 = q[:3], q[3:6], q[6], q[7]; R = max(r0, r1) + k * 2.2 + h; u = [max(0, int((min(a[i], b[i]) - R - lo[i]) / h)) for i in range(3)]; o = [min(n[i], int((max(a[i], b[i]) + R - lo[i]) / h) + 2) for i in range(3)]
        G = np.stack(np.meshgrid(*[X[i][u[i]:o[i]] for i in range(3)], indexing='ij'), -1); d = b - a; L = max(1e-9, d @ d); t = np.clip(((G - a) @ d) / L, 0, 1); D = np.linalg.norm(G - a - t[..., None] * d, axis=-1) - (r0 + (r1 - r0) * t); sl = tuple(slice(u[i], o[i]) for i in range(3)); W = V[sl]; kk = min(k, .55 * max(r0, r1)); g = np.clip(.5 + .5 * (W - D) / kk, 0, 1); V[sl] = W * (1 - g) + D * g - kk * g * (1 - g)
    if glatt: V = gaussian_filter(np.clip(V, -1, 1), .55 * glatt)
    P, F, _, _ = marching_cubes(np.clip(V, -1, 1), 0.0, spacing=(h,) * 3); return P + lo, F[:, ::-1]
def binde(P, form, kn, weich=.16):
    """Gewichte zu den Knochen + Faser-Koordinaten (längs, quer) für Muskelstränge"""
    B = list(kn); D = np.full((len(P), len(B)), 99.0); best = np.full(len(P), 99.0); fa = np.zeros((len(P), 3))
    for b, p0, p1, r0, r1 in form:
        a, c = np.array(p0, float), np.array(p1, float); d = c - a; L = np.linalg.norm(d); e = d / L if L > 1e-6 else np.array([0, 0, 1.0]); t = np.clip((P - a) @ e, 0, L); s = np.linalg.norm(P - a - t[:, None] * e, axis=1) - (r0 + (r1 - r0) * t / max(L, 1e-6)); i = B.index(b); D[:, i] = np.minimum(D[:, i], s); x = np.cross(e, [0, 1.0, .01]); x /= np.linalg.norm(x); y = np.cross(e, x); m = s < best; best[m] = s[m]; q = P[m] - a; fa[m] = np.stack([q @ x, q @ y, q @ e], 1)
    W = np.exp(-(D - D.min(1, keepdims=True)) / weich); W[W < .03] = 0; return W / W.sum(1, keepdims=True), fa
def hautmonster(name, dunkel, hell, glut=None, glutst=6.0, faser=(9, 9, .9), rau=.38, risse=0.0, beule=.9, lack=.25, rissgr=1.1, ohne=99.0, kern_=None):
    """Muskelstränge quer zur Faser, glänzend; risse > 0: glühende Risse in der Haut"""
    if name in STOFFE: return STOFFE[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); P = K.neu('ShaderNodeBsdfPrincipled'); K.l.new(P.outputs[0], aus.inputs[0]); fa = K.neu('ShaderNodeAttribute', attribute_name='faser').outputs[1]; ru = K.neu('ShaderNodeAttribute', attribute_name='ruhe').outputs[1]
    v = K.neu('ShaderNodeVectorMath', {0: fa, 1: faser}, operation='MULTIPLY').outputs[0]; n = K.neu('ShaderNodeTexNoise', {'Vector': v, 'Scale': 1.0, 'Detail': 5.0, 'Roughness': .62, 'Distortion': .35}).outputs[0]; gr = K.neu('ShaderNodeTexNoise', {'Vector': ru, 'Scale': 1.3, 'Detail': 4.0}).outputs[0]
    c = K.rampe(n, [(.30, rgb(dunkel)), (.52, rgb(hell)), (.72, rgb(dunkel))]); c = K.mix(K.neu('ShaderNodeMapRange', {0: gr, 1: .42, 2: .66, 3: 0.0, 4: .55}).outputs[0], c, rgb(dunkel)); K.l.new(c, P.inputs['Base Color']); P.inputs['Roughness'].default_value = rau; P.inputs['Coat Weight'].default_value = lack; P.inputs['Coat Roughness'].default_value = .2; hoehe = n
    if risse:
        w = K.neu('ShaderNodeVectorMath', {0: ru, 1: K.neu('ShaderNodeVectorMath', {0: K.neu('ShaderNodeTexNoise', {'Vector': ru, 'Scale': 1.6, 'Detail': 3.0}).outputs[1], 1: (.55, .55, .55)}, operation='MULTIPLY').outputs[0]}, operation='ADD').outputs[0]; vo = K.neu('ShaderNodeTexVoronoi', {'Vector': w, 'Scale': rissgr}, feature='DISTANCE_TO_EDGE').outputs[0]; da = K.neu('ShaderNodeMapRange', {0: K.neu('ShaderNodeTexNoise', {'Vector': ru, 'Scale': .55, 'Detail': 2.0}).outputs[0], 1: .44, 2: .62, 3: 0.0, 4: 1.0}).outputs[0]
        kopfweg = K.neu('ShaderNodeMapRange', {0: K.neu('ShaderNodeSeparateXYZ', {0: ru}).outputs[2], 1: ohne - .5, 2: ohne, 3: 1.0, 4: 0.0}).outputs[0]; r = K.rechne('MULTIPLY', K.rechne('MULTIPLY', K.neu('ShaderNodeMapRange', {0: vo, 1: .0, 2: .05 * risse, 3: 1.0, 4: 0.0}).outputs[0], da), kopfweg)
        if kern_: r = K.rechne('MULTIPLY', r, K.neu('ShaderNodeMapRange', {0: K.neu('ShaderNodeVectorMath', {0: ru, 1: kern_[:3]}, operation='DISTANCE').outputs[1], 1: kern_[3] * .35, 2: kern_[3], 3: 1.0, 4: 0.0}).outputs[0]); K.l.new(K.rampe(r, [(0, (0, 0, 0)), (.35, rgb(glut)), (1.0, tuple(min(1, x * 1.5 + .25) for x in rgb(glut)[:3]))]), P.inputs['Emission Color']); P.inputs['Emission Strength'].default_value = glutst; hoehe = K.rechne('ADD', n, K.rechne('MULTIPLY', K.neu('ShaderNodeMapRange', {0: vo, 1: 0.0, 2: .16, 3: 0.0, 4: 1.0}).outputs[0], .9))
    K.l.new(K.neu('ShaderNodeBump', {'Strength': beule, 'Distance': .09, 'Height': hoehe}).outputs[0], P.inputs['Normal']); m.cycles.emission_sampling = os.environ.get('HAUTLICHT', 'AUTO'); STOFFE[name] = m; return m
def knochenst(c='#d8c8a0', name=None): return stoff(name or 'knochen' + c, c, '#6a5434', rau=.5, skala=2.2, streck=(1, 1, .5), menge=.8, beule=.5, bskala=9, schmutz=.45, lack=.15)
def eisen(c='#3a3f48'): return stoff('eisen' + c, c, '#15171b', rau=.42, metall=.85, skala=2.0, menge=.9, beule=.45, bskala=10, schmutz=.35)
def horn(weg, r, st, N, rillen=True):
    """Gebogenes Horn mit Ringen, Spitze am Ende"""
    n = 26; P = [np.array(p, float) for p in weg]; Q = []
    for i in range(n + 1):
        t = i / n; R = list(P)
        while len(R) > 1: R = [a + (b - a) * t for a, b in zip(R, R[1:])]
        Q.append(tuple(R[0]))
    N.add(rohr(Q, [max(.006, r * (1 - (i / n) ** 1.25) * (1 + (.09 if rillen and i % 2 else 0))) for i in range(n + 1)], 14), st)
class Bestie:
    def __init__(s, name, bau, st, h=.08, gr=1.0):
        kn = {}; [kn.update({b: (np.array(p, float), e)}) or (kn.update({spiegel(b): (np.array(p, float) * (-1, 1, 1), spiegel(e) if e else e)}) if b.endswith('L') else None) for b, (p, e) in bau['kn'].items()]
        form = []
        for b, p0, p1, r0, r1 in bau['form']: form.append((b, p0, p1, r0, r1)); (b.endswith('L') or abs(p0[0]) + abs(p1[0]) > 1e-6) and form.append((spiegel(b), (-p0[0], *p0[1:]), (-p1[0], *p1[1:]), r0, r1))
        k = f"{ORD}/{hashlib.md5(repr((sorted((a, tuple(b[0]), b[1]) for a, b in kn.items()), form, h, bau.get('k', .22))).encode()).hexdigest()[:14]}.pkl"
        if os.path.exists(k): P, F, W, fa = pickle.load(open(k, 'rb'))
        else: P, F = giess(form, h, bau.get('k', .22)); W, fa = binde(P, form, kn, bau.get('weich', .16)); os.makedirs(ORD, exist_ok=True); pickle.dump((P, F, W, fa), open(k, 'wb'))
        s.name = name; s.kn = kn; s.P = np.concatenate([P, np.ones((len(P), 1))], 1); s.W = W; s.w = punkt(name); s.w.scale = (gr,) * 3; s.gr = gr; me = bpy.data.meshes.new(name); me.vertices.add(len(P)); me.vertices.foreach_set('co', P.astype(np.float32).ravel()); me.loops.add(F.size); me.loops.foreach_set('vertex_index', F.astype(np.int32).ravel()); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start', np.arange(0, F.size, 3)); me.polygons.foreach_set('use_smooth', np.ones(len(F), bool)); me.materials.append(st); me.update(calc_edges=True)
        for n, X in (('faser', fa), ('ruhe', P)): a = me.attributes.new(n, 'FLOAT_VECTOR', 'POINT'); a.data.foreach_set('vector', X.astype(np.float32).ravel())
        s.o = bpy.data.objects.new(name + '_haut', me); bpy.context.scene.collection.objects.link(s.o); s.o.parent = s.w; s.g = {b: punkt(f'{name}_{b}', s.w) for b in kn}
        for e in s.g.values(): e.rotation_mode = 'QUATERNION'
        s.netze = []
    def teil(s, b, N, winkel=50): o = N.fertig(s.g[b], winkel=winkel); s.netze.append(o); return o
    def pose(s, x=0, y=0, z=0, dreh=0.0, kipp=0.0, w=None, versatz=None):
        """w = {knochen: (rx, ry, rz)} um die Ruhe-Achsen (rx + = nach vorn/oben kippen wie eine Nick-Bewegung nach unten)"""
        from mathutils import Matrix
        w = w or {}; s.w.location = (x, y, z); s.w.rotation_euler = (kipp, 0, dreh); G = {}
        for b, (p, e) in s.kn.items():
            M = np.eye(4); R = dr(*w.get(b, (0, 0, 0))); M[:3, :3] = R; M[:3, 3] = p - R @ p
            if versatz and b in versatz: M[:3, 3] += versatz[b]
            G[b] = G[e] @ M if e else M
        T = np.einsum('nb,bij->nij', s.W, np.stack([G[b] for b in s.kn])); Q = np.einsum('nij,nj->ni', T, s.P)[:, :3]; s.o.data.vertices.foreach_set('co', Q.astype(np.float32).ravel()); s.o.data.update()
        for b, e in s.g.items(): m = Matrix(G[b].tolist()); e.location = m.to_translation(); e.rotation_quaternion = m.to_quaternion()
        s.G = G
    def ort(s, b, p=None):
        """Weltpunkt eines Ruhe-Punkts am Knochen"""
        from mathutils import Matrix
        q = s.G[b] @ np.array([*(p if p is not None else s.kn[b][0]), 1.0]); return np.array(Matrix.LocRotScale(s.w.location, s.w.rotation_euler, s.w.scale) @ Vector(q[:3]))
# ------------------------------------------------ Körperbau
def mensch(schulter=1.75, brust=1.0, arm=1.0, bauch=.8, mager=0.0, hals=.0):
    """Riesiger Muskelkörper, etwa 10 hoch, Gesicht -Y. mager 0…1 = ausgezehrt mit Rippen"""
    s = schulter; m = 1 - .42 * mager; a = arm
    K = dict(huefte=((0, 0, 5.0), None), bauch=((0, 0, 5.5), 'huefte'), brust=((0, 0, 6.5), 'bauch'), hals=((0, .05, 8.15), 'brust'), kopf=((0, -.25 - hals, 8.7), 'hals'), kiefer=((0, -.25 - hals, 8.85), 'kopf'),
        schluesselL=((.4, 0, 7.9), 'brust'), oberarmL=((s, .1, 7.75), 'schluesselL'), unterarmL=((s + .45, .15, 7.75 - 2.05 * a), 'oberarmL'), handL=((s + .55, -.1, 7.75 - 3.95 * a), 'unterarmL'), fingerL=((s + .57, -.2, 7.75 - 4.55 * a), 'handL'), beinL=((.72, 0, 4.85), 'huefte'), wadeL=((.92, -.10, 2.65), 'beinL'), fussL=((1.0, .15, .45), 'wadeL'))
    F = [('huefte', (.35, 0, 4.95), (.55, .05, 4.85), .58, .55), ('huefte', (.3, .4, 4.75), (.5, .42, 4.55), .45 * m, .4 * m), ('bauch', (0, .05, 5.2), (0, .1, 6.6), .62 * bauch + .1, .75), ('brust', (.35, .15, 6.8), (.95, .15, 7.5), .72 * brust, .62 * brust), ('brust', (.4, .45, 7.5), (1.0, .4, 7.0), .5 * m, .45 * m)]
    F += [('bauch' if z < 6.4 else 'brust', (.24, -.52 - .1 * (z - 5.2) * .5, z), (.30, -.52 - .1 * (z - 5.2) * .5, z + .08), .23 * m + .03, .23 * m + .03) for z in (5.25, 5.68, 6.11, 6.5)]  # Bauchmuskeln
    F += [('brust', (.22, -.62, 7.35), (1.25, -.38, 7.6), .42 * m, .34 * m), ('brust', (.25, -.60, 7.05), (1.1, -.45, 7.2), .40 * m, .30 * m)]  # Brust
    F += [('brust', (.42, -.50 + .02 * i, 6.62 - .26 * i), (.92 - .05 * i, .02, 6.95 - .27 * i), .10, .15) for i in range(5)]  # Rippen
    F += [('brust', (.25, .15, 8.35), (s - .2, .15, 7.95), .34 * m, .36 * m), ('schluesselL', (.35, -.42, 7.95), (s - .15, -.25, 7.98), .10, .13), ('oberarmL', (s, .08, 7.7), (s + .16, .1, 7.3), .62 * m + .08, .50 * m + .05), ('oberarmL', (s + .16, -.16, 7.75 - .65 * a), (s + .36, -.12, 7.75 - 1.55 * a), .32 * m, .30 * m), ('oberarmL', (s + .2, .30, 7.75 - .5 * a), (s + .42, .28, 7.75 - 1.7 * a), .33 * m, .24 * m), ('oberarmL', (s + .1, .1, 7.4), (s + .45, .15, 7.75 - 2.05 * a), .28, .25)]
    F += [('unterarmL', (s + .45, .12, 7.75 - 2.15 * a), (s + .56, .05, 7.75 - 2.95 * a), .36 * m + .02, .34 * m), ('unterarmL', (s + .62, -.02, 7.75 - 2.3 * a), (s + .55, -.08, 7.75 - 3.9 * a), .26 * m, .17), ('unterarmL', (s + .40, .02, 7.75 - 2.4 * a), (s + .52, -.08, 7.75 - 3.95 * a), .22 * m, .16), ('handL', (s + .55, -.1, 7.75 - 3.95 * a), (s + .57, -.18, 7.75 - 4.5 * a), .22, .30)]
    F += [('fingerL', (s + .57 + .02 * i, -.42 + .17 * i, 7.75 - 4.55 * a), (s + .58 + .03 * i, -.52 + .19 * i, 7.75 - (5.35 - .06 * abs(i - 1)) * a), .115, .075) for i in range(4)] + [('handL', (s + .45, -.35, 7.75 - 4.15 * a), (s + .36, -.72, 7.75 - 4.75 * a), .13, .08)]
    F += [('beinL', (.75, 0, 4.75), (.92, -.08, 2.8), .60 * m + .06, .38), ('beinL', (.95, -.30, 4.3), (1.0, -.32, 3.1), .33 * m, .28 * m), ('beinL', (.62, -.28, 4.0), (.78, -.32, 2.95), .28 * m, .25 * m), ('beinL', (.9, .3, 4.3), (.95, .2, 3.0), .34 * m, .24 * m), ('wadeL', (.93, -.22, 2.68), (.94, -.20, 2.55), .30, .28), ('wadeL', (.94, -.08, 2.5), (1.0, .12, .5), .30, .20), ('wadeL', (1.05, .22, 2.2), (1.02, .24, 1.4), .33 * m, .20 * m), ('wadeL', (.85, .22, 2.1), (.95, .24, 1.3), .29 * m, .18 * m)]
    F += [('fussL', (1.0, .3, .28), (1.05, -.55, .22), .25, .24)] + [('fussL', (.85 + .15 * i, -.6, .18), (.82 + .18 * i, -1.0, .10), .13, .08) for i in range(4)]
    F += [('hals', (0, .12, 8.0), (0, -.18 - hals, 8.75), .42 * m + .08, .34 * m + .06), ('hals', (.32, .0, 8.05), (.22, -.12 - hals, 8.7), .15, .12)]
    return dict(kn=K, form=F, k=.17)
def schaedelkopf(b, y=-.25, laenge=1.0, z=8.7, horn_=None, breit=1.0):
    """Kopfformen: Hirn, Stirnwulst, Jochbein, Oberkiefer, Unterkiefer (eigener Knochen)"""
    b['form'] += [('kopf', (0, y + .05, z + .55), (0, y - .1, z + .62), .56 * breit, .54 * breit), ('kopf', (.10, y - .55, z + .62), (.42 * breit, y - .40, z + .70), .13, .12), ('kopf', (.42 * breit, y - .42, z + .30), (.50 * breit, y - .05, z + .32), .13, .12), ('kopf', (0, y - .5, z + .28), (0, y - .55 - .35 * laenge, z + .16), .28 * breit, .24 * breit), ('kopf', (.12, y - .45, z + .2), (.17 * breit, y - .5 - .32 * laenge, z + .08), .18, .15), ('kiefer', (.40 * breit, y - .05, z + .10), (.26 * breit, y - .45, z - .22), .13, .14), ('kiefer', (.22 * breit, y - .42, z - .22), (.10, y - .55 - .35 * laenge, z - .20), .16, .15)]; return b
def gebiss(N, st, y, z, br=.30, tief=.42, n=9, l=.17, hoch=1, eck=1.6):
    """Zahnreihe im Bogen; hoch=1: Zähne zeigen nach unten (Oberkiefer), -1 nach oben"""
    for i in range(n):
        a = lerp(-1.35, 1.35, i / (n - 1)); x = br * math.sin(a); yy = y - tief * math.cos(a); q = l * (eck if i in (1, n - 2) else .75 + .3 * ((i * 7) % 3) / 2); w = .062 * br / .3; N.add(rohr([(x, yy, z + .05 * hoch), (x * 1.03, yy - .02, z - q * .55 * hoch), (x * 1.0, yy + .02, z - q * hoch)], [w, w * .85, .006], 8), st)
def kettenring(N, st, p, rot, r=.32, d=.085): N.add(rohr([(r * .62 * math.cos(q) , 0, r * math.sin(q) + (.42 * r if math.sin(q) > 0 else -.42 * r)) for q in np.linspace(0, TAU, 19)[:-1]], d, 8, False), st, p, rot)
def kette(name, n, st, r=.32, d=.085):
    """n Kettenglieder als einzelne Objekte -> mit kettenlage(…) auf eine Linie legen"""
    N = Netz(name); kettenring(N, st, (0, 0, 0), None, r, d); o = N.fertig(gewicht=False); L = [o]
    for i in range(n - 1): q = o.copy(); bpy.context.scene.collection.objects.link(q); L.append(q)
    for q in L: q.rotation_mode = 'QUATERNION'
    return dict(L=L, r=r)
def kettenlage(K, weg, eng=1.0, dreh0=0.0):
    """weg = Funktion t(0…1) -> Punkt; Glieder folgen der Linie, abwechselnd um 90° gedreht"""
    X = np.array([weg(t) for t in np.linspace(0, 1, 90)], float); D = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(X, axis=0), axis=1))]); s = K['r'] * 2.05 * eng; m = int(D[-1] / s)
    for i, o in enumerate(K['L']):
        o.hide_render = i >= m
        if i >= m: continue
        d = s * (i + .5); p = np.array([np.interp(d, D, X[:, j]) for j in range(3)]); q = np.array([np.interp(min(D[-1], d + .1), D, X[:, j]) for j in range(3)]) - np.array([np.interp(max(0, d - .1), D, X[:, j]) for j in range(3)]); o.location = p; o.rotation_quaternion = Vector(q).to_track_quat('Z', 'Y') @ Euler((0, 0, dreh0 + (PI / 2 if i % 2 else 0))).to_quaternion()
def _maske(s, kst, gl, Y, Z0, hoerner, zst=None, nh=13):
    dk = stoff('hoehle', '#030203', rau=1); zst = zst or kst
    # Knochenmaske: langer Schädel mit tiefen Augenhöhlen
    N = Netz('maske'); F = [('m', (0, Y + .1, Z0 + .95), (0, Y - .35, Z0 + .92), .56, .50), ('m', (0, Y - .5, Z0 + .62), (0, Y - 1.35, Z0 + .10), .30, .24), ('m', (.14, Y - .7, Z0 + .40), (.16, Y - 1.35, Z0 + .02), .20, .18), ('m', (.08, Y - .62, Z0 + .90), (.60, Y - .30, Z0 + 1.02), .16, .15), ('m', (.60, Y - .30, Z0 + 1.02), (.66, Y - .05, Z0 + .55), .14, .15), ('m', (.64, Y - .15, Z0 + .45), (.30, Y - .72, Z0 + .30), .15, .16)]; F += [(a, (-p[0], *p[1:]), (-q[0], *q[1:]), u, v) for a, p, q, u, v in F if p[0] or q[0]]; P, Fa = giess(F, .045, .12); N.add((P, [tuple(q) for q in Fa]), kst)
    [N.add(kugel(.20, .22, .17, 14), dk, (v * .34, Y - .42, Z0 + .66)) for v in (-1, 1)]; [N.add(kugel(.105, .09, .075, 14), gl, (v * .35, Y - .60, Z0 + .67), (0, v * -.35, 0)) for v in (-1, 1)]; [N.add(kugel(.07, .1, .11, 10), dk, (v * .10, Y - 1.56, Z0 + .16), (.3, 0, 0)) for v in (-1, 1)]
    gebiss(N, zst, Y - .72, Z0 - .02, .36, .78, nh, .36); [[horn([(v * w[0][0], *w[0][1:])] + [(v * a, b, c) for a, b, c in w[1:]], r, kst, N) for w, r in hoerner(Y + .1, Z0 + .35)] for v in (-1, 1)]
    s.teil('kopf', N, 60); N = Netz('unter'); gebiss(N, zst, Y - .52, Z0 - .36, .32, .72, nh, .32, -1); s.teil('kiefer', N)
def _kopfform(b, Y, Z0): b['form'] += [('kopf', (0, Y + .35, Z0 + .55), (0, Y - .05, Z0 + .6), .72, .66), ('hals', (0, .3, 8.0), (0, Y + .3, Z0 + .2), .62, .5), ('kiefer', (.55, Y + .05, Z0 + .15), (.40, Y - .60, Z0 - .42), .17, .16), ('kiefer', (.36, Y - .55, Z0 - .42), (.12, Y - 1.05, Z0 - .44), .17, .15), ('kiefer', (0, Y - .2, Z0 - .30), (0, Y - .8, Z0 - .40), .22, .16)]; return b
def _fesseln(s, sch, arm, ei):
    for v, q in ((1, 'L'), (-1, 'R')):
        N = Netz('fessel'); x0, zz = v * (sch + .54), 7.75 - 3.35 * arm; N.add(walze(.50, .75, 28, rk=.06), ei, (x0, -.03, zz)); [N.add(walze(.56, .13, 28, rk=.04), ei, (x0, -.03, zz + dz)) for dz in (-.3, .3)]; [N.add(kugel(.07, .07, .07, 8), ei, (x0 + .5 * math.cos(a), -.03 + .5 * math.sin(a), zz)) for a in np.linspace(0, TAU, 9)[:-1]]
        s.teil('unterarm' + q, N, 60)

def knochenhund(name='hund', gr=.62, h=.08):
    """Rang 1: ausgezehrter Kettenhund, Totenschädel mit langen Ohrenhörnern, giftgrüne Augen"""
    b = _kopfform(mensch(schulter=1.55, brust=.95, arm=1.05, bauch=.55, mager=.62, hals=.6), -.95, 8.55); b['form'] += [('brust', (0, .8 + .05 * i, 8.0 - .42 * i), (0, 1.35, 8.35 - .42 * i), .15, .02) for i in range(7)]
    s = Bestie(name, b, hautmonster('hundhaut', '#1a1614', '#6a5a4c', None, rau=.5), h, gr); kst = knochenst('#cfc6b0', 'hundkn'); _maske(s, kst, leuchte('gruenauge', '#7aff3a', 40), -.95, 8.55, lambda y, z: [([(.45, y + .2, z + .9), (.9, y + .9, z + 1.7), (1.0, y + 1.9, z + 1.9)], .20)]); _fesseln(s, 1.55, 1.05, eisen()); return s
def hornbulle(name='bulle', gr=.95, h=.08):
    """Rang 3: Rammbock aus Muskeln, Stierhörner, rote Glut"""
    b = _kopfform(mensch(schulter=2.55, brust=1.45, arm=1.05, bauch=1.0, mager=-.12, hals=.5), -.95, 8.45); b['form'] += [('brust', (.5, .7, 7.7), (1.8, .5, 8.0), .7, .55), ('brust', (0, .8, 8.2), (0, .9, 7.4), .6, .6)]
    s = Bestie(name, b, hautmonster('bullhaut', '#2a0e10', '#8a3a30', None, rau=.42), h, gr); kst = knochenst('#e0d0a8', 'bullkn'); _maske(s, kst, leuchte('rotauge', '#ff2410', 50), -.95, 8.45, lambda y, z: [([(.5, y + .1, z + .8), (1.9, y + .2, z + 1.0), (2.5, y - .6, z + 1.7), (2.3, y - 1.7, z + 2.3)], .36), ([(.35, y - .1, z + 1.0), (.55, y - .1, z + 1.6)], .13)]); _fesseln(s, 2.55, 1.05, eisen()); return s
def dornenkoenig(name='koenig', gr=1.35, h=.08):
    """Rang 10, das Monster der Legende: violett leuchtende Risse, Dornenkrone, zerfetzte Flügel"""
    b = _kopfform(mensch(schulter=2.2, brust=1.2, arm=1.12, bauch=.75, mager=.05, hals=.5), -.95, 8.55); b['form'] += [('brust', (0, .85, 8.0 - .5 * i), (0, 1.7, 8.6 - .5 * i), .2, .03) for i in range(5)]
    s = Bestie(name, b, hautmonster('koenighaut', '#100a1c', '#4a3a68', '#b03aff', 12.0, risse=.62, rau=.4, rissgr=1.5, ohne=8.3, kern_=(0, -.3, 7.0, 3.9)), h, gr); kst = knochenst('#8f86a4', 'koenigkn')
    _maske(s, kst, leuchte('lilaauge', '#c860ff', 60), -.95, 8.55, lambda y, z: [([(.25 + .13 * i, y - .1 + .15 * i, z + 1.0 - .06 * i), (.45 + .32 * i, y + .2 * i, z + 1.9 - .10 * i), (.40 + .45 * i, y + .1 + .3 * i, z + 2.9 - .35 * i)], .16) for i in range(4)]); _fesseln(s, 2.2, 1.12, eisen())
    fl = stoff('fluegelhaut', '#2a1838', '#0c0614', rau=.55, skala=1.4, menge=.8, beule=.5, bskala=6)
    for v, q in ((1, 'L'), (-1, 'R')):
        N = Netz('fluegel'); A = np.array([v * .7, .75, 7.9]); T = [np.array(p) * (v, 1, 1) for p in ((3.2, 2.0, 11.8), (6.8, 2.6, 13.0), (7.6, 2.8, 8.6), (6.0, 2.7, 5.6), (3.4, 2.2, 4.0))]; E = T[0]; horn([A, (A + E) / 2 + (0, .2, .3), E, E + (v * .2, 0, .9)], .28, kst, N, False); [horn([E, (E + t) / 2 + (0, .25, .35), t], .16, kst, N, False) for t in T[1:]]; F_ = [A + (0, 0, -.6)] + T[::-1][:4]; V = []; Q = []
        for a, b_ in zip(F_[:-1], F_[1:]):
            n0 = len(V); n = 8
            for i in range(n + 1):
                for j in range(n + 1): u, w = i / n, j / n; rand = a + (b_ - a) * u; m = rand + (E - rand) * (.30 * math.sin(PI * u) * (1 - .3 * ((i * 7) % 3))); V.append(tuple(E + (m - E) * w + np.array([0, .35 * math.sin(PI * u) * w, 0])))
            Q += [(n0 + i * (n + 1) + j, n0 + (i + 1) * (n + 1) + j, n0 + (i + 1) * (n + 1) + j + 1, n0 + i * (n + 1) + j + 1) for i in range(n) for j in range(n)]
        N.add((V, Q), fl); s.teil('schluessel' + q, N, 80)
    return s
def nachtwesen(name='nacht', gr=1.0, h=.07):
    """Das Monster, das keine Kette hält (Kaels wahre Gestalt): pechschwarz, schlank, riesige geschwungene Hörner, kaltes Licht"""
    b = _kopfform(mensch(schulter=2.5, brust=1.3, arm=1.22, bauch=.7, mager=0.0, hals=.5), -.95, 8.55); b['form'] += [('brust', (.25 * v, .85, 8.2 - .5 * i), (.5 * v, 2.0 - .12 * i, 9.0 - .5 * i), .22, .02) for i in range(5) for v in (1,)] + [('oberarmL', (2.6, .2, 8.0), (3.2 + .2 * i, .4 + .4 * i, 9.0 - .2 * i), .24, .02) for i in range(3)]
    s = Bestie(name, b, hautmonster('nachthaut', '#040408', '#22242e', '#5adcff', 12.0, risse=.60, rau=.30, lack=.5, rissgr=1.3, ohne=8.3, kern_=(0, -.4, 7.2, 3.4)), h, gr); kst = stoff('nachtkn', '#15151c', '#050508', rau=.32, skala=2, beule=.4, bskala=8, lack=.5); zst = knochenst('#e8e6e0', 'nachtzahn')
    _maske(s, kst, leuchte('weissauge', '#dff8ff', 90), -.95, 8.55, lambda y, z: [([(.42, y + .1, z + .95), (1.5, y + .7, z + 1.5), (2.3, y + .5, z + 2.9), (1.7, y - .5, z + 4.3), (.9, y - 1.2, z + 4.7)], .36), ([(.6, y + .3, z + .8), (1.5, y + 1.2, z + .9), (2.1, y + 1.5, z + 1.7)], .20)], zst); _fesseln(s, 2.5, 1.22, eisen()); return s
# ------------------------------------------------ Die Monster aus „Leere Kette“ (544)
def kettenfresser(name='fresser', gr=1.0, h=.07):
    """Der Koloss, der seinen Meister fraß: schwarze Muskeln, Hochofen in der Brust, Knochenmaske mit Geweih, zerrissene Ketten"""
    Y, Z0 = -.95, 8.55; b = mensch(schulter=2.35, brust=1.25, arm=1.18, bauch=.72, mager=.10, hals=.55); b['form'] += [('kopf', (0, Y + .35, Z0 + .55), (0, Y - .05, Z0 + .6), .72, .66), ('hals', (0, .3, 8.0), (0, Y + .3, Z0 + .2), .62, .5), ('brust', (.6, .7, 7.6), (1.5, .5, 7.9), .55, .45), ('kiefer', (.55, Y + .05, Z0 + .15), (.40, Y - .60, Z0 - .42), .17, .16), ('kiefer', (.36, Y - .55, Z0 - .42), (.12, Y - 1.05, Z0 - .44), .17, .15), ('kiefer', (0, Y - .2, Z0 - .30), (0, Y - .8, Z0 - .40), .22, .16)] + [('brust', (0, .85, 8.0 - .55 * i), (0, 1.6 - .1 * i, 8.5 - .5 * i), .20, .03) for i in range(5)] + [('oberarmL', (2.45, .2, 8.05), (2.9 + .1 * i, .3 + .25 * i, 8.75 + .15 * i), .20, .02) for i in range(2)]
    s = Bestie(name, b, hautmonster('fresser', '#08070b', '#4a3438', '#ff3c04', 14.0, risse=.62, rau=.36, rissgr=1.5, ohne=8.3, kern_=(0, -.3, 7.0, 3.9)), h, gr); kst = knochenst('#d2c09a'); ei = eisen(); gl = leuchte('glutauge', '#ff7a10', 60); dk = stoff('hoehle', '#030203', rau=1)
    # Knochenmaske: langer Schädel mit tiefen Augenhöhlen
    N = Netz('maske'); F = [('m', (0, Y + .1, Z0 + .95), (0, Y - .35, Z0 + .92), .56, .50), ('m', (0, Y - .5, Z0 + .62), (0, Y - 1.35, Z0 + .10), .30, .24), ('m', (.14, Y - .7, Z0 + .40), (.16, Y - 1.35, Z0 + .02), .20, .18), ('m', (.08, Y - .62, Z0 + .90), (.60, Y - .30, Z0 + 1.02), .16, .15), ('m', (.60, Y - .30, Z0 + 1.02), (.66, Y - .05, Z0 + .55), .14, .15), ('m', (.64, Y - .15, Z0 + .45), (.30, Y - .72, Z0 + .30), .15, .16)]; F += [(a, (-p[0], *p[1:]), (-q[0], *q[1:]), u, v) for a, p, q, u, v in F if p[0] or q[0]]; P, Fa = giess(F, .045, .12); N.add((P, [tuple(q) for q in Fa]), kst)
    [N.add(kugel(.20, .22, .17, 14), dk, (v * .34, Y - .42, Z0 + .66)) for v in (-1, 1)]; [N.add(kugel(.105, .09, .075, 14), gl, (v * .35, Y - .60, Z0 + .67), (0, v * -.35, 0)) for v in (-1, 1)]; [N.add(kugel(.07, .1, .11, 10), dk, (v * .10, Y - 1.56, Z0 + .16), (.3, 0, 0)) for v in (-1, 1)]
    gebiss(N, kst, Y - .72, Z0 - .02, .36, .78, 13, .36); y, z = Y + .1, Z0 + .35
    for v in (-1, 1):
        horn([(v * .42, y + .1, z + .95), (v * 1.7, y + .5, z + 1.1), (v * 2.5, y + .1, z + 2.0), (v * 2.1, y - .5, z + 3.7)], .27, kst, N); horn([(v * 1.35, y + .25, z + 1.3), (v * 1.9, y - .5, z + 1.2), (v * 2.2, y - 1.3, z + 1.7)], .15, kst, N); horn([(v * 1.95, y + .15, z + 1.95), (v * 2.9, y + .2, z + 2.2), (v * 3.3, y - .2, z + 3.1)], .14, kst, N); horn([(v * 2.08, y - .05, z + 2.6), (v * 1.7, y - .4, z + 2.9), (v * 1.4, y - .7, z + 3.4)], .10, kst, N)
    s.teil('kopf', N, 60); N = Netz('unter'); gebiss(N, kst, Y - .52, Z0 - .36, .32, .72, 13, .32, -1); s.teil('kiefer', N)
    for v, q in ((1, 'L'), (-1, 'R')):
        N = Netz('fessel'); x0, zz = v * (2.35 + .54), 7.75 - 3.35 * 1.18; N.add(walze(.50, .75, 28, rk=.06), ei, (x0, -.03, zz)); [N.add(walze(.56, .13, 28, rk=.04), ei, (x0, -.03, zz + dz)) for dz in (-.3, .3)]; [N.add(kugel(.07, .07, .07, 8), ei, (x0 + .5 * math.cos(a), -.03 + .5 * math.sin(a), zz)) for a in np.linspace(0, TAU, 9)[:-1]]
        s.teil('unterarm' + q, N, 60)
    s.kL, s.kR = [kette('riss', n, ei, .30, .085) for n in (13, 9)]; s.haengt = True; return s
def ketten_haengen(s, T=0.0, st=1.0):
    """Zerrissene Ketten hängen von den Fesseln senkrecht nach unten und schwingen"""
    for K, b, v in ((s.kL, 'unterarmL', 1), (s.kR, 'unterarmR', -1)):
        p = s.ort(b, (v * (2.35 + .54), -.45, 7.75 - 3.5 * 1.18)); g = s.gr; K['L'][0]; L = len(K['L']) * K['r'] * 2.05 * g
        for o in K['L']: o.scale = (g,) * 3
        q = dict(L=K['L'], r=K['r'] * g); w = .22 * st * math.sin(T * 1.7 + v); kettenlage(q, lambda t: p + np.array([w * L * t * t, -.12 * L * t * math.cos(T * 1.3 + v), -L * t * (1 - .1 * abs(w))]))
if __name__ == '__main__':
    import sys
    leer(); himmel('nacht', .5); rechnen(int(sys.argv[2]) if len(sys.argv) > 2 else 360, int(sys.argv[2]) * 16 // 9 if len(sys.argv) > 2 else 640, 12); s = kettenfresser(); s.pose(0, 0, 0, .25, 0, {'brust': (.25, 0, 0), 'hals': (.1, 0, 0), 'kopf': (-.15, 0, 0), 'kiefer': (.45, 0, 0), 'oberarmL': (-.35, -.35, 0), 'oberarmR': (.2, .30, 0), 'unterarmL': (-.7, 0, 0), 'unterarmR': (-.4, 0, 0), 'fingerL': (-.4, 0, 0), 'beinL': (-.35, 0, 0), 'wadeL': (.35, 0, 0), 'beinR': (.25, 0, 0)}); ketten_haengen(s, 1.0); print(len(s.P))
    N = Netz('b'); N.k(stoff('bod', '#2a2a34', rau=.9), 80, 80, 1, 0, 0, -.5); N.fertig(); sonne(5, '#ffd0a0', (-8, -6, 7), 2); flaechenlicht((9, 6, 9), (0, 0, 6), 6, 5000, '#4aa0ff'); sonne(6, '#ff5a20', (5, 8, 5), 2); kamera((1.5, -13, 1.6), (0, 0, 6.9), 64) if len(sys.argv) < 4 else kamera((2.2, -8.5, 7.0), (0, -.5, 8.6), 44); bild(sys.argv[1])
