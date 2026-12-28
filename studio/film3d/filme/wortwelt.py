"""Welt für „One Word“ (556): die graue Stadt am Brunnen (Ort p), Dachkammer der Geschwister (Ort k), der Schacht (Ort b). Farbe gibt es nur an Menschen; jedes Wort trägt eine Farbe davon.
Jeder Stoff hat den Regler 'grau' am Objekt: 0 = bunt, 1 = farblos, 2 = Stein."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.kettenwelt import *; from bauten import haus, holz; from schreier import *; from filme.letztwelt import haeuser; from filme.namenwelt import Schall, gross, baum
import random as _r
ORTE.clear(); BUNT = ['#ff1c10', '#ff8c08', '#ffd810', '#10c840', '#0880ff', '#8a20ff', '#ff2090']; BR = (0, 10.5)
# ------------------------------------------------ Farbe und Stein
def graubar(F):
    """baut in alle Stoffe der Figur (oder des Dings) den Regler 'grau' ein"""
    for o in baum(getattr(F, 'w', F)):
        if o.type != 'MESH': continue
        for sl in o.material_slots:
            m = sl.material
            if m is None or m.get('graubar') or not m.node_tree: continue
            m['graubar'] = 1; K = Knoten(m); P = [n for n in K.n if n.type == 'BSDF_PRINCIPLED']
            if not P: continue
            P = P[0]; g = K.neu('ShaderNodeAttribute', attribute_type='OBJECT', attribute_name='grau').outputs['Fac']; g1 = K.rechne('MINIMUM', g, 1.0); st = K.rechne('MINIMUM', K.rechne('MAXIMUM', K.rechne('SUBTRACT', g, 1.0), 0.0), 1.0); no = K.neu('ShaderNodeTexNoise', {'Vector': K.neu('ShaderNodeTexCoord').outputs['Object'], 'Scale': 3.2, 'Detail': 8.0, 'Roughness': .7}).outputs[0]; ste = K.rampe(no, [(.30, rgb('#2c2c30')), (.50, rgb('#77777a')), (.72, rgb('#a2a2a4'))])
            for ein_ in ('Base Color', 'Emission Color'):
                i = P.inputs[ein_]; q = i.links[0].from_socket if i.links else None; hs = K.neu('ShaderNodeHueSaturation', {'Saturation': K.rechne('SUBTRACT', 1.0, g1), 'Value': K.rechne('SUBTRACT', 1.0, K.rechne('MULTIPLY', g1, .34))})
                if q is not None: K.l.new(q, hs.inputs['Color'])
                else: hs.inputs['Color'].default_value = tuple(i.default_value)
                c = hs.outputs[0]
                if ein_ == 'Base Color': c = K.mix(K.rechne('MULTIPLY', st, .70), c, ste)
                K.l.new(c, i)
            i = P.inputs['Normal']; b = K.neu('ShaderNodeBump', {'Strength': K.rechne('MULTIPLY', st, .75), 'Distance': .10, 'Height': no}); i.links and K.l.new(i.links[0].from_socket, b.inputs['Normal']); K.l.new(b.outputs[0], i)
            i = P.inputs['Metallic']
            if not i.links and i.default_value > 0: K.l.new(K.rechne('MULTIPLY', K.rechne('SUBTRACT', 1.0, st), float(i.default_value)), i)
    return F
def setzgrau(o, v):
    for q in baum(o):
        if q.type == 'MESH' and q.get('grau') != v: q['grau'] = float(v); q.update_tag()
def farbe(F, q=0.0, kopf=None, ausser=()):
    """ganze Figur auf Grauwert q; kopf = eigener Wert für den Kopf; ausser = Objekte, die bleiben"""
    setzgrau(F.w, q)
    if kopf is not None: setzgrau(F.kopf, kopf)
    for o, v in ausser: setzgrau(o, v)
def versteinern(F, q, von=0.0, bis=2.0, ausser=()):
    """q 0…1: das Grau steigt von den Füßen bis zum Kopf hoch"""
    for P, a, b in ((F.w, .30, .70), (F.beinL, 0, .35), (F.beinR, .05, .40), (F.armL, .45, .80), (F.armR, .45, .80), (F.kopf, .65, 1.0)): setzgrau(P, lerp(von, bis, klemm((q - a) / (b - a))))
    for o, v in ausser: setzgrau(o, v)
# ------------------------------------------------ Besetzung
def nilo():
    F = Held('nilo', '#e8bd9c', ('wild', '#5a3a26', '#8a5c3a'), dict(iris='#4a8ac0', gross=1.2, ringe=1, narben=[(16, 64, 30, 78, 'schmutz')]), dict(art='general', c='#4a5a78', c2='#2c3850', wappen='#4a5a78', arm='aermel', ca='#4a5a78', metall='#8a90a0', hose='#2a2e3a', extra=['kragen', 'schoss']), gr=.90, saat=81); n0 = set(baum(F.w)); F._mehr(('schal', '#e01818')); F.schal = [o for o in baum(F.w) if o not in n0]
    # Schimmer unter dem Mantel: Farben, die durch die Knopfleiste leuchten
    P = punkt('glimm', F.rumpf); F.glimm = []
    for i in range(15): N = Netz('gl'); N.add(kugel(.055, .025, .085, 10), leuchte('glf' + BUNT[i % 7], BUNT[i % 7], 3.5)); o = N.fertig(P, gewicht=False); o.location = (.03 * math.sin(i * 2.3), -.575, .22 + .095 * i); o.visible_shadow = False; F.glimm.append(o)
    F.gl = birne((0, 0, 0), 0, '#ffb0a0', .3); F.gl.parent = F.rumpf; F.gl.location = (0, -1.0, .95); return graubar(F)
def glimmen(F, q, T=0.0, watt=26):
    for i, o in enumerate(F.glimm): r = q * (.65 + .35 * math.sin(T * 5 + i * 1.3)); o.hide_render = bool(q <= .01); o.scale = (max(.01, r),) * 3
    F.gl.data.energy = watt * q * (1 + .2 * math.sin(T * 5)); F.gl.data.color = tuple(rgb(BUNT[int(T * 1.6) % 7])[:3])
def ada(): return graubar(Held('ada', '#f0c4a4', ('lang', '#d0561c', '#f09a40'), dict(iris='#30a860', wimpern=1, gross=1.15), dict(art='rin', c='#f0b41c', c2='#fff0d0', arm='aermel', ca='#fff0d0', schaerpe='#2a78d0', hose='#30508a'), gr=.94, saat=83))
def koenigin():
    F = Held('koenigin', '#f2c4b0', ('lang', '#ff4a9a', '#30c8ff'), dict(iris='#ffb020', wimpern=1, brauen=1.2), dict(art='rin', c='#c0208a', c2='#ffd040', arm='aermel', ca='#30c0a0', schaerpe='#ffd040', hose='#5020a0', extra=['kragen', ('umhang', '#2a40e0'), 'schoss']), gr=1.25, saat=85); N = Netz('gkrone'); g = stoff('kgold', '#f0b030', '#a86a10', rau=.2, metall=.95); N.add(dreh([(.80, 1.02), (.88, 1.02), (.90, 1.24), (.82, 1.24), (.80, 1.02)], 40), g)
    for i in range(13): a = TAU * i / 13 - PI / 2; h = 1.25 if i % 2 == 0 else .75; c = BUNT[i % 7]; m = stoff('kglas' + c, c, klar(c, .7), rau=.08, lack=1, licht=.9); r = lambda q, z, d=0: (q * math.cos(a + d), q * math.sin(a + d), z); N.add(rohr([r(.85, 1.2), r(.95, 1.2 + h * .45), r(1.10, 1.2 + h)], [.13, .17, .008], 5), m)
    F.krone = N.fertig(F.kopf, winkel=30, gewicht=False); F.licht = birne((0, 0, -90), 0, '#ff90d0', 1.2); return graubar(F)
KLEID = [('#d02020', '#ffd060'), ('#2060d8', '#ffffff'), ('#20a040', '#ffe060'), ('#e07010', '#40c0e0'), ('#8030c0', '#ff90c0'), ('#e8e0d0', '#d04040')]; HAUT = ['#e0b090', '#a87450', '#ecc4a4', '#c89068', '#8a5a40', '#e8bc98']; HAAR = [('bob', '#c04a1c', None), ('kurz', '#241812', None), ('lang', '#e0b040', None), ('zurueck', '#6a3a1a', None), ('kurz', '#101014', None), ('zurueck', '#d89040', None)]
def buerger(i, name=None): F = Held(name or f'bue{i}', HAUT[i], HAAR[i], dict(iris='#3a78b0', **([dict(wimpern=1), dict(stoppel=1)][i % 2])), dict(art='volk', c=KLEID[i][0], c2=KLEID[i][1], arm='aermel', ca=KLEID[i][1], hose='#38405a', armband=0), gr=(.98, 1.03, .92, 1.0, 1.02, 1.06)[i], saat=90 + i); return graubar(F)
def baecker():
    F = Held('baecker', '#ecb894', ('kurz', '#b86a20', None), dict(iris='#3a78b0', brauen=1.5, stoppel=1), dict(art='volk', c='#f0e8d8', c2='#e04040', arm='aermel', ca='#f0e8d8', hose='#2a60b0', armband=0), gr=1.10, saat=97); N = Netz('muetze'); w = stoff('muetzst', '#f8f2e4', '#d8d0c0', rau=.9, skala=2, beule=.3, bskala=9); r = stoff('muetzr', '#e02828', rau=.8); N.add(dreh([(.74, .98), (.78, 1.0), (.78, 1.36), (.72, 1.36)], 32), r); [N.add(kugel(.46, .44, .36, 18), w, (.42 * math.cos(a), .42 * math.sin(a), 1.62)) for a in np.linspace(0, TAU, 7)[:-1]]; N.add(kugel(.5, .5, .42, 18), w, (0, 0, 1.75)); N.fertig(F.kopf, winkel=60); return graubar(F)
def gardist(): return graubar(Held('gardist', '#c89068', ('kurz', '#2a1a12', None), dict(iris='#3a5a30', brauen=1.3, stoppel=1), dict(art='wache', c='#2448c8', wappen='#ffd030', arm='platten', knie='platte', metall='#ffc030', hose='#8a1020', extra=['schulter', ('umhang', '#d01828')]), gr=1.08, saat=99))
# ------------------------------------------------ Worte = Farbperlen
def perle(c):
    """leuchtende Perle: heller Kern, satter farbiger Rand, außen weich"""
    k = 'perle' + c
    if k in STOFFE: return STOFFE[k]
    m = bpy.data.materials.new(k); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); f = K.neu('ShaderNodeLayerWeight', {'Blend': .5}).outputs['Facing']; h = tuple(min(1, x * .55 + .55) for x in rgb(c)[:3]); e = K.neu('ShaderNodeEmission', {'Color': K.rampe(f, [(0, h), (.30, rgb(c)), (.8, rgb(c))]), 'Strength': K.neu('ShaderNodeMapRange', {0: f, 1: 0, 2: .6, 3: 5.0, 4: 1.7}).outputs[0]}); mi = K.neu('ShaderNodeMixShader', {0: K.neu('ShaderNodeMapRange', {0: f, 1: .55, 2: 1.0, 3: 0.0, 4: 1.0}).outputs[0]}); K.l.new(e.outputs[0], mi.inputs[1]); K.l.new(K.neu('ShaderNodeBsdfTransparent').outputs[0], mi.inputs[2]); K.l.new(mi.outputs[0], aus.inputs[0]); STOFFE[k] = m; return m
class Wort:
    """Farbperlen fliegen vom Mund a zum Hörer b; farben = welche Farben"""
    def __init__(s, n=42, name='wort'):
        s.w = punkt(name); s.O = []; s.l = birne((0, 0, -90), 0, '#ffffff', .8); R = _r.Random(3)
        for i in range(n): c = BUNT[i % 7]; N = Netz('wp'); N.add(kugel(1, 1, 1, 12), perle(c)); o = N.fertig(s.w, gewicht=False); o.visible_shadow = False; s.O.append((o, i % 7, R.uniform(.5, 1.5), R.uniform(0, 6)))
    def pose(s, a, b, t, d=1.0, gr=1.0, farben=range(7), watt=260, bogen_=.6):
        a, b = np.array(a, float), np.array(b, float); an = 0 <= t <= d + .75; s.l.location = tuple((a + b) / 2 + np.array([0, -1.0, .5])); s.l.data.energy = watt * gr * math.sin(PI * klemm(t / (d + .75))) if an else 0; F = list(farben); s.l.data.color = tuple(rgb(BUNT[F[int(max(t, 0) * 5) % len(F)]])[:3]); k = 0; M = [q for q in s.O if q[1] in F]; [setattr(q[0], 'hide_render', True) for q in s.O]
        for j, (o, c, g, f) in enumerate(M): u = (t - d * j / len(M)) / .70; o.hide_render = bool(not an or u < 0 or u > 1); u = klemm(u); e = sanft(u); r = .34 * gr * math.sin(PI * u); o.location = tuple(a + (b - a) * e + np.array([r * math.cos(f + t * 6), r * .6 * math.sin(f + t * 6), bogen_ * gr * math.sin(PI * u) + r * math.sin(f + t * 5)])); o.scale = (.10 * gr * g * (.22 + .78 * klemm(u * 2.6)) * (1 - .5 * klemm((u - .8) / .2)),) * 3
class Schwarm:
    """viele Farbperlen: wirbeln um einen Punkt (Farben unterm Mantel) oder fliegen als Welle in die Stadt"""
    def __init__(s, n=150):
        s.w = punkt('schwarm'); R = np.random.default_rng(4); s.v = R.normal(0, 1, (n, 3)); s.v /= np.linalg.norm(s.v, axis=1)[:, None]; s.r = R.random((n, 3)); s.O = []
        for i in range(n): c = BUNT[i % 7]; N = Netz('sw'); N.add(kugel(1, 1, 1, 10), perle(c)); o = N.fertig(s.w, gewicht=False); o.visible_shadow = False; s.O.append(o)
        s.l = birne((0, 0, -90), 0, '#ffd0a0', 1.5)
    def wirbel(s, p, T, gr=1.0, q=1.0, watt=700):
        s.l.location = tuple(np.array(p, float) + (0, -1.4 * gr, .4)); s.l.data.energy = watt * q
        for i, o in enumerate(s.O): a = s.r[i, 0] * TAU + T * (1.2 + 2.2 * s.r[i, 1]); r = gr * (.25 + .75 * s.r[i, 2]); o.hide_render = bool(i / len(s.O) > q); o.location = (p[0] + r * math.cos(a), p[1] - .35 * gr + .45 * r * math.sin(a), p[2] + gr * .95 * s.v[i, 2]); o.scale = (.055 * gr * (.6 + s.r[i, 1]),) * 3
    def welle(s, p, t, weit=18, watt=9000):
        q = 1 - math.exp(-1.7 * max(t, 0)); s.l.location = (p[0], p[1] - 1, p[2] + 2 + 3 * q); s.l.data.energy = watt * math.exp(-1.4 * max(t, 0)) if t >= 0 else 0
        for i, o in enumerate(s.O): v = s.v[i]; o.hide_render = bool(t < 0); d = weit * q * (.25 + .75 * s.r[i, 0]); o.location = (p[0] + v[0] * d, p[1] + v[1] * d, max(.3, p[2] + abs(v[2]) * d * .55 + 1.2 * math.sin(t * 2 + i) * q)); o.scale = (.13 * (.6 + s.r[i, 1]) * (1 + q),) * 3
def mund(F, dz=.38): bpy.context.view_layer.update(); return np.array(F.kopf.matrix_world @ Vector((0, -.75, dz)))
def brust(F, dz=1.1): bpy.context.view_layer.update(); return np.array(F.rumpf.matrix_world @ Vector((0, -.75, dz)))
def fuell(D, p, watt, c=(1, .92, .84)): D['fuell'].location = p; D['fuell'].data.energy = watt; D['fuell'].data.color = c
def unrein(D, n, x, y, z, T, w=None, gr=1.0, dreh_=0.0, fleck=0.0, kipp=0.0): s = D['mon']; s.pose(x, y, z, dreh_, kipp, w or S_RUHE); s.w.scale = (gr,) * 3; s.gr = gr; maul(s, 0, fleck, T); return s
def monster(D, x, y, T, w=None, gr=1.0, dreh_=0.0, z=0.0, fleck=0.0, kipp=0.0): return unrein(D, 0, x, y, z, T, w, gr, dreh_, fleck, kipp)
def bruell(T, q=1.0): return misch(S_RUHE, {**S_SCHREI, 'kiefer': (.62 + .08 * math.sin(T * 31), 0, .03 * math.sin(T * 27)), 'kopf': (-.42 + .03 * math.sin(T * 37), 0, .05 * math.sin(T * 23))}, q)
def mongesicht(D, dx=-6, dy=-7, dz=2, watt=1600, c=(1, .95, .90)): p = D['mon'].ort('kopf', (0, -1.6, 9.0)); ges(D, tuple(p + np.array([dx, dy, dz])), tuple(p), watt, c); return Vector(p)
# ------------------------------------------------ Ort p: der Platz am Brunnen
def fensterrose(P, r=5.2):
    """großes rundes Buntglasfenster, leuchtet"""
    N = Netz('rose'); bl = eisenst('#1a1a20'); n = 14; T_ = ['#e01a1a', '#ff8a10', '#ffd020', '#18a048', '#1470e0', '#7a28d0', '#e02a90']; g = lambda c, s: leuchte(f'rose{c}{s}', c, s); N.add(walze(r, .2, 60), stoff('bleigrund', '#0c0c10', rau=.6), (0, .2, 0), (PI / 2, 0, 0))
    def scheibe(x, z, a, c, s, k=1.0): N.add(kugel(a, .10, a * k, 22), g(c, s), (x, 0, z))
    for i in range(n):
        w = TAU * i / n; scheibe(r * .82 * math.cos(w), r * .82 * math.sin(w), r * .150, T_[i % 7], 1.25); scheibe(r * .82 * math.cos(w), r * .82 * math.sin(w) , r * .065, T_[(i + 3) % 7], 2.6); w2 = w + PI / n; scheibe(r * .935 * math.cos(w2), r * .935 * math.sin(w2), r * .035, '#ffe8c0', 2.2)
        for v, c, s in ((-1, T_[(i + 2) % 7], 1.0), (1, T_[(i + 5) % 7], 1.5)): U = [(r * q_ * math.cos(w2 + v * d), r * q_ * math.sin(w2 + v * d)) for q_, d in ((.27, .01), (.40, .13), (.52, .19), (.62, .14), (.70, .01))]; N.add(prisma(U if v > 0 else U[::-1], .10), g(c, s), (0, 0, 0), glatt=False)
        N.add(prisma([(r * q_ * math.cos(w + d), r * q_ * math.sin(w + d)) for q_, d in ((.34, 0), (.45, -.06), (.55, 0), (.45, .06))], .10), g('#c8d8ff', 1.2), (0, 0, 0), glatt=False)
    for i in range(7): w = TAU * i / 7; scheibe(r * .135 * math.cos(w), r * .135 * math.sin(w), r * .070, T_[i], 2.0)
    scheibe(0, 0, r * .055, '#fff0d0', 4)
    [N.add(rohr([(r * q * math.cos(a), 0, r * q * math.sin(a)) for a in np.linspace(0, TAU, 61)[:-1]], .16 if q > .9 else .10, 8, False), bl) for q in (.235, .665, .99)]; return N.fertig(P, winkel=40, gewicht=False)
def platz():
    himmel('innen', 2.1); R = _r.Random(8); D = dict(sonne=sonne(3.6, '#c8d4ff', (9, -4, 12), .8), kalt=sonne(1.2, '#8898c0', (-9, 8, 7), 2.0), vorn=flaechenlicht((0, -300, 5), (0, -290, 5), 2.4, 1, '#fff0e4'), asche=Asche(150, .0), _ao=1); N = Netz('erde'); N.k(stoff('erdeg', '#26262a', '#101012', rau=.95, skala=.8, beule=.8, bskala=4), 600, 600, 1, 0, 0, -.53); N.fertig(); pflaster(-19, 19, -22, 28, .95, '#6a6a70'); A = haeuser('#9aa0b0'); H = punkt('haeuser'); D['haeuser'] = H; [graubar(a) for a in A]
    for k, a in enumerate(np.linspace(-.40 * PI, 1.40 * PI, 17)):
        if 6 <= k <= 10: continue
        q = klon(A[k % 3], H); r = 23.5 + R.uniform(-.4, .8); q.location = (r * math.cos(a), 6 + r * math.sin(a), 0); q.rotation_euler = (0, 0, a - PI / 2 + R.uniform(-.05, .05))
    for k in range(34):
        a = R.uniform(-.45 * PI, 1.45 * PI); r = R.uniform(38, 95); x, y = r * math.cos(a), 6 + r * math.sin(a)
        if abs(x) < 24 and y > 0: continue
        q = klon(A[k % 3], H); q.location = (x, y, 0); q.rotation_euler = (0, 0, a - PI / 2 + R.uniform(-.4, .4))
    [setattr(a, 'location', (0, 0, -80)) for a in A]; setzgrau(H, 1.0)
    # Palast mit Balkon und Buntglasfenster
    M = mauerst('#5c5c64', 'palastm'); da = stoff('dachg', '#34343c', '#16161a', rau=.5, skala=2, beule=.5, bskala=6); N = Netz('palast'); PY = 33; N.k(M, 30, 6, 30, 0, PY + 3, 15, .05); [turm(N, x, PY + 2, r, h, M, da, None, saat=i) for i, (x, r, h) in enumerate(((-15.5, 3.4, 36), (15.5, 3.4, 36), (-25, 3.0, 26), (25, 3.0, 26)))]; [N.k(M, 1.3, 1.4, 27, v * 7.2, PY - .6, 13.5, .08) for v in (-1, 1)]; N.k(M, 11.5, 4.2, 1.0, 0, PY - 2.0, 11.2, .08); [N.k(M, .42, .42, 1.7, x, PY - 3.9, 12.5, .06) for x in np.arange(-5.4, 5.5, .9)]; N.k(M, 11.6, .6, .36, 0, PY - 3.9, 13.45, .06); [N.add(rohr([(v * 4.4, PY, 7.2), (v * 4.4, PY - 1.6, 8.6), (v * 4.4, PY - 3.4, 10.7)], [.7, .6, .5], 8), M) for v in (-1, 1)]; tor(N, 0, PY - .2, 5.0, 7.4, M, 1.6); N.fertig(winkel=45); P = punkt('rosew', None, (0, PY - .25, 20.2)); D['rose'] = fensterrose(P); D['rosl'] = birne((0, PY - 5, 20), 2200, '#ff9ad0', 2.5); D['balkon'] = (0, PY - 2.4, 11.7)
    # Brunnen: großer Ring, Holzgalgen mit Seilrolle
    gx, gy = BR; st = stoff('brunnst', '#6c6c72', '#2c2c30', rau=.9, skala=1.2, menge=.9, insel=.2, beule=.8, bskala=6); N = Netz('brunnen')
    for j in range(3):
        for i in range(20): a = TAU * (i + .5 * (j % 2)) / 20; N.k(st, 1.42, 1.1, .62, gx + 4.5 * math.cos(a), gy + 4.5 * math.sin(a), .32 + .62 * j, .09, (0, 0, a + PI / 2))
    [N.k(st, 1.62, 1.4, .34, gx + 4.5 * math.cos(a), gy + 4.5 * math.sin(a), 2.0, .09, (0, 0, a + PI / 2)) for a in np.linspace(0, TAU, 20)[:-1]]; N.fertig(winkel=45); N = Netz('loch'); N.add(dreh([(4.0, 1.95), (3.98, .2), (0, .16)], 48), stoff('schwarzloch', '#010102', rau=1), (gx, gy, 0)); N.fertig()
    hz = stoff('galgen', '#4c4a48', '#1e1c1c', rau=.9, skala=1.5, streck=(5, 5, .5), beule=.7, bskala=12); N = Netz('galgen'); [N.k(hz, .55, .55, 9.4, gx + v * 5.4, gy, 4.7, .08) for v in (-1, 1)]; N.k(hz, 12.2, .6, .6, gx, gy, 9.4, .08); [N.k(hz, .3, .3, 2.6, gx + v * 4.6, gy, 8.5, .05, (0, v * -.8, 0)) for v in (-1, 1)]; N.add(walze(.8, .5, 26), eisenst('#3a3c42'), (gx, gy, 8.7), (PI / 2, 0, 0)); D['galgen'] = N.fertig(winkel=45); N = Netz('seilb'); se = stoff('seil', '#8a8a86', '#3a3a38', rau=.95, skala=6, streck=(1, 1, 4), beule=.9, bskala=26); N.add(rohr([(gx, gy - .3, 8.7), (gx + .05, gy - .3, 5), (gx, gy - .3, .3)], .11, 8), se); D['seil'] = N.fertig()
    # Statuen: Leute, die zu viel geredet haben
    D['statuen'] = punkt('statuen'); PO = [(-7.5, 3.5, .5), (7.8, 2.6, -.6), (-10.2, 8.5, 1.0), (10.6, 9, -1.0), (-6.4, -4.8, .9), (6.8, -5.6, -.8), (-11.8, -.5, 1.2), (12.2, -.6, -1.3), (-9.4, 15.8, 1.8), (9.8, 16.4, -1.9), (-12.6, -7.5, 1.0), (12.0, -9.0, -.9), (-4.6, 19.5, .3), (5.0, 20.2, -.3)]; D['stat'] = []
    for i in range(4):
        F = buerger((i * 2 + 1) % 6, f'stat{i}'); F.pose(0, 0, aL=((.5, .7), (1.5, .1), (.2, .3), (1.9, .3))[i], aR=((1.3, .2), (.2, .5), (1.6, .2), (1.8, .4))[i], kopf=((-.15, .3, .1), (-.3, 0, 0), (.1, -.3, .1), (-.35, .2, 0))[i], rumpf=((.1, .1, 0), (-.05, 0, 0), (.15, 0, 0), (-.1, 0, 0))[i]); F.gesichtsbild('schrei', (0, 0)); setzgrau(F.w, 2.0); D['stat'] += schar(F, PO[i::4], D['statuen'], i, .1); F.w.location = (0, 0, -60)
    D['fk'] = []; D.update(nilo=nilo(), ada=ada(), queen=koenigin(), baecker=baecker()); D['mon'] = schreier(gr=1.0); D['B'] = [buerger(i) for i in range(6)]; [D.__setitem__(f'B{i}', F) for i, F in enumerate(D['B'])]; D['G'] = [gardist()]
    D['reihe'] = punkt('reihe'); D['garde'] = punkt('garde'); F = D['G'][0]; F.pose(0, 0, aL=(.1, .1), aR=(.1, .1)); F.gesichtsbild('ernst', (0, 0)); D['gardisten'] = schar(F, [(x, 0, 0) for x in (-3.0, 0, 3.0)], D['garde'], 2, .05)
    # Menge vor dem Balkon: Blick zur Königin, jeder schon teilweise grau
    D['menge'] = punkt('menge'); D['morgen'] = []
    for i, F in enumerate(D['B']):
        F.pose(0, 0, aL=(.1, .1), aR=(.1, .1), kopf=(-.25, 0, 0)); F.gesichtsbild('redet', (0, .3)); P = [(-6.5 + 2.6 * (k % 6) + 1.0 * ((k // 6) % 2), 18.0 + 2.5 * (k // 6), PI) for k in range(i, 18, 6)] if i < 6 else []; P = [(-6.5 + 2.6 * ((k * 5) % 6) + 1.0 * ((k // 6) % 2), 17.5 + 2.6 * (k // 6), PI) for k in range(i, 18, 6)]; D['morgen'] += schar(F, P, D['menge'], i + 20, .12); F.w.location = (0, 0, -60)
    def halbgrau(): R2 = _r.Random(12); [setzgrau(c, float(R2.random() < .42)) for o in D['morgen'] for c in o.children_recursive if c.type == 'EMPTY']
    D['halbgrau'] = halbgrau; halbgrau(); D['fuell'] = birne((0, 0, -90), 0, '#fff0e0', 2.0); D['wort'] = Wort(); D['wort_'] = D['wort'].w; D['wort2'] = Wort(35, 'wort2'); D['wort2_'] = D['wort2'].w; D['schwarm'] = Schwarm(); D['schwarm_'] = D['schwarm'].w; D['br'] = Brocken(60, 2, stoff('steinst', '#8a8a8e', '#3a3a3e', rau=.95, skala=2, beule=.8, bskala=5)); D['br_'] = D['br'].w; ringm = __import__('filme.namenwelt', fromlist=['ringst']).ringst; [setattr(k.inputs[0], 'default_value', .16) for k in ringm('#aab4d0', .8).node_tree.nodes if k.type == 'MIX_SHADER']; D['sr'] = Schall('#aab4d0', 3); D['sr_'] = D['sr'].w
    # Lichtrisse auf der steinernen Figur (Teil 2)
    P = punkt('risse', D['nilo'].rumpf); N = Netz('risse'); g = leuchte('rissweiss', '#fff0c8', 16); q_ = _r.Random(4); D['rissteile'] = []
    for i in range(9):
        a = TAU * i / 9 + q_.uniform(-.2, .2); x, z = .06 * math.cos(a), 1.0 + .06 * math.sin(a); N = Netz('riss')
        for k in range(4): L_ = q_.uniform(.18, .34); a += q_.uniform(-.7, .7); nx, nz = klemm(x + L_ * math.cos(a), -.95, .95), klemm(z + L_ * math.sin(a), .05, 1.95); N.add(rohr([(x, -.60, z), (nx, -.60, nz)], [.030 * (1 - k * .2), .024 * (1 - k * .2)], 6), g); x, z = nx, nz
        o = N.fertig(P, gewicht=False); o.visible_shadow = False; D['rissteile'].append(o)
    D['risse'] = P
    def reset2():
        [setattr(F.w, 'scale', (F.gr,) * 3) for F in [D['nilo'], D['ada'], D['queen'], D['baecker']] + D['B'] + D['G']]; [farbe(F, 0) for F in [D['ada'], D['queen'], D['baecker']] + D['B']]; setzgrau(D['garde'], 0.0); nur_schal(D); glimmen(D['nilo'], 0); D['nilo'].gl.data.energy = 0; maul(D['mon'], 0, 0); D['queen'].licht.data.energy = 0; D['garde'].location = (0, 0, 0); D['garde'].rotation_euler = (0, 0, 0); setzgrau(D['statuen'], 2.0); setzgrau(D['haeuser'], 1.0); rissig(D, 0); himmelfarbe(0); D['rosl'].data.energy = 2200
    D['basis'] = [D['statuen']]; D['dinge'] = [D[k] for k in ('nilo', 'ada', 'queen', 'baecker', 'mon', 'garde', 'reihe', 'menge', 'wort_', 'wort2_', 'schwarm_', 'br_', 'sr_')] + D['B'] + D['G']; lichter(D); r1 = D['reset']
    def reset(): r1(); reset2()
    D['reset'] = reset; return D
def rissig(D, q): [setattr(o, 'hide_render', bool(i >= round(q * 9))) for i, o in enumerate(D.get('rissteile', []))]
def nur_schal(D, grau=1.0, schal=0.0): F = D['nilo']; setzgrau(F.w, grau); [setzgrau(o, schal) for o in F.schal if o.parent not in F.schal]
def adagrau(D, kopf=0.0): farbe(D['ada'], 1.0, kopf)
def statuen_weg(D, *i): [setattr(D['stat'][k], 'hide_render', True) or [setattr(c, 'hide_render', True) for c in baum(D['stat'][k])] for k in i]
def thron(D, T, au='laecheln', q=1.0, watt=900, **k): F = D['queen']; x, y, z = D['balkon']; steh(F, x, y, 0, T, 3, au, k.pop('blick', (0, -.3)), **k); F.w.location.z += z; F.licht.location = (x, y - 3.0, z + 5); F.licht.data.energy = .55 * watt * q; F.licht.data.color = tuple(rgb(BUNT[int(T * 1.2) % 7])[:3]); return F
# ------------------------------------------------ Ort k: die Dachkammer
def kammer():
    himmel('tiefblau', .10); D = dict(sonne=sonne(.6, '#a8c0ff', (6, -8, 9), 1.0), kalt=sonne(.5, '#8090c0', (-6, -8, 7), 2.0), vorn=flaechenlicht((0, -300, 5), (0, -290, 5), 2.0, 1, '#ffe4c4'), asche=Asche(60, .0), _ao=1); hz = stoff('dielg', '#56524e', '#262422', rau=.85, skala=1.4, streck=(.4, 5, 5), insel=.2, beule=.6, bskala=10); wa = stoff('brettg', '#4a4744', '#201e1c', rau=.9, skala=1.3, streck=(5, 5, .4), insel=.2, beule=.6, bskala=10); N = Netz('raum'); [N.k(hz, 20, .95, .3, 0, -9 + 1.0 * i, -.15, .03) for i in range(17)]
    [N.k(wa, .96, .3, 13, -9.5 + 1.0 * i, 6.6, 6.5, .03) for i in range(20) if abs(-9.5 + i) > 2.2]; [N.k(wa, .96, .3, 4.0, -9.5 + 1.0 * i, 6.6, 2.0, .03) for i in range(20) if abs(-9.5 + i) <= 2.2]; [N.k(wa, .96, .3, 6, -9.5 + 1.0 * i, 6.6, 11.6, .03) for i in range(20) if abs(-9.5 + i) <= 2.2]; [N.k(wa, .3, 18, .96, v * 9.6, -1, .5 + i, .03) for i in range(5) for v in (-1, 1)]; [N.k(wa, 12, 18, .3, v * 5.2, -1, 8.6, .03, (0, v * .80, 0)) for v in (-1, 1)]; ba = stoff('balkg', '#3a3633', '#181614', rau=.9, skala=1.2, beule=.7, bskala=8); [N.k(ba, .5, .5, 13, v * 5.0, y, 8.3, .06, (0, v * -.77, 0)) for v in (-1, 1) for y in (-3.5, 1.5, 6)]; N.add(rohr([(2.45 * math.cos(a), 6.4, 6.3 + 2.45 * math.sin(a)) for a in np.linspace(0, TAU, 41)[:-1]], .28, 8, False), ba); [N.k(ba, *q, 0, 6.4, 6.3, .04) for q in ((4.8, .16, .16), (.16, .16, 4.8))]; N.fertig(winkel=45)
    N = Netz('mond'); N.add(kugel(2.6, .5, 2.6, 30), leuchte('mond', '#e8ecff', 1.6), (2.5, 46, 15)); N.fertig(gewicht=False); D['mondl'] = flaechenlicht((1.5, 9.5, 9), (0, -1, 1.5), 4.6, 2600, '#b8c8ff'); N = Netz('betten'); de = stoff('deckeg', '#6a6a72', '#38383e', rau=.95, skala=2, beule=.5, bskala=9); ki = stoff('kisseng', '#b0b0b4', '#78787c', rau=.95, skala=2, beule=.4, bskala=8)
    for v in (-1, 1): x = v * 4.3; N.k(ba, 3.5, 6.2, .5, x, 1.6, 1.0, .08); [N.k(ba, .4, .4, 1.9, x + a * 1.6, 1.6 + b * 3.0, .95, .06) for a in (-1, 1) for b in (-1, 1)]; N.k(ba, 3.5, .3, 1.9, x, 4.6, 1.9, .08); N.k(de, 3.3, 5.8, .62, x, 1.5, 1.52, .28); N.k(ki, 2.4, 1.3, .55, x, 3.7, 2.0, .25)
    N.k(ba, 1.5, 1.3, .2, 0, 3.6, 2.1, .04); [N.k(ba, .16, .16, 2.0, a * .6, 3.6 + b * .5, 1.0, .03) for a in (-1, 1) for b in (-1, 1)]; N.add(walze(.16, .8, 14), stoff('kerze', '#e8e4d8', rau=.5), (0, 3.4, 2.6)); N.add(dreh([(0, 0), (.09, .08), (.07, .24), (0, .5)], 10), leuchte('kflamme', '#ffc868', 16), (0, 3.4, 3.02)); N.fertig(winkel=45); D['kerze'] = birne((0, 2.9, 3.7), 330, '#ffbe78', .3); D.update(nilo=nilo(), ada=ada()); D['wort'] = Wort(); D['wort_'] = D['wort'].w; D['fuell'] = birne((0, 0, -90), 0, '#ffe4c4', 1.5)
    # Ada als Kind (zwölf Jahre): gleiche Figur, kleiner
    def reset2(): [setattr(F.w, 'scale', (F.gr,) * 3) for F in (D['nilo'], D['ada'])]; nur_schal(D); adagrau(D); glimmen(D['nilo'], 0); D['nilo'].gl.data.energy = 0
    D['basis'] = []; D['dinge'] = [D[k] for k in ('nilo', 'ada', 'wort_')]; lichter(D); r1 = D['reset']
    def reset(): r1(); reset2()
    D['reset'] = reset; return D
# ------------------------------------------------ Ort b: im Schacht, und was unten wartet
def schacht():
    himmel('innen', .6); D = dict(sonne=sonne(1.2, '#ffd8b0', (3, -4, 12), 1.0), kalt=sonne(.4, '#8090c0', (-4, 5, 9), 2.0), vorn=flaechenlicht((0, -300, 5), (0, -290, 5), 2.0, 1, '#ffe4c4'), asche=Asche(60, .0), _ao=1); st = stoff('schachtst', '#5c5c62', '#1a1a1e', rau=.7, skala=1.2, menge=.9, insel=.22, beule=.9, bskala=5, lack=.3); N = Netz('schacht')
    for j in range(46): [N.k(st, 1.36, .9, .92, 4.4 * math.cos(a), 4.4 * math.sin(a), 1.5 - .95 * j, .08, (0, 0, a + PI / 2)) for a in np.linspace(0, TAU, 20)[:-1] + .08 * (j % 2)]
    N.fertig(winkel=45); N = Netz('seil3'); N.add(rohr([(3.0, 2.2, 14), (3.1, 2.0, -10), (2.9, 2.3, -44)], .11, 8), stoff('seil', '#8a8a86', '#3a3a38', rau=.95, skala=6, streck=(1, 1, 4), beule=.9, bskala=26)); N.fertig(); N = Netz('grund'); N.k(stoff('schwarzloch', '#010102', rau=1), 12, 12, .2, 0, 0, -46, .02); N.fertig()
    # zwei riesige Augen aus lauter gestohlenen Farben
    A = punkt('augen', None, (0, 0, -43)); D['lider'] = []; T_ = ['#e01a1a', '#ff8a10', '#ffd020', '#18a048', '#1470e0', '#7a28d0', '#e02a90']; bl = stoff('blei', '#0a0a0e', rau=.4, lack=.5); flach = (-PI / 2, 0, 0)
    for v in (-1, 1):
        P = punkt('auge', A, (v * 1.62, .55, 0)); P.rotation_euler = (0, 0, v * .20); N = Netz('iris'); n = 18; N.add(walze(1.0, .10, 40), bl, (0, 0, -.12), sk=(1.55, .98, 1))
        for i in range(n):
            for k, (a0, a1, s_) in enumerate(((.62, .93, .85), (.34, .58, 1.7))): w0, w1 = TAU * (i + .07 + .5 * k) / n, TAU * (i + .93 + .5 * k) / n; U = [(1.42 * a1 * math.cos(w), .86 * a1 * math.sin(w)) for w in (w0, (w0 + w1) / 2, w1)] + [(1.42 * a0 * math.cos(w), .86 * a0 * math.sin(w)) for w in (w1, (w0 + w1) / 2, w0)]; c = T_[(i * 3 + 2 * k) % 7]; N.add(prisma(U, .1), leuchte(f'iris{c}{s_}', c, s_), (0, 0, 0), flach, glatt=False)
        N.add(kugel(.42, .30, .12, 24), leuchte('irisw', '#ffe0a0', 2.4), (0, 0, -.06)); N.add(kugel(.12, .62, .16, 18), stoff('pup', '#050304', rau=1), (0, 0, .10)); N.fertig(P, winkel=30, gewicht=False); D['lider'].append(P)
    # das Grinsen: Reißzähne aus buntem Glas
    G = punkt('grinsen', A, (0, -1.25, 0)); R = _r.Random(6); N = Netz('zoben'); M_ = Netz('zunten'); n = 15
    for i in range(n):
        x = -2.35 + 4.7 * (i + .5) / n; y = .34 * (x / 2.35) ** 2 * 2.0; l = R.uniform(.55, .95) * (1 - .45 * abs(x / 2.35)); b = .15; c = T_[(i * 2) % 7]; c2 = T_[(i * 2 + 3) % 7]
        N.add(prisma([(x - b, y + .05), (x + R.uniform(-.05, .05), y - l), (x + b, y + .05)], .12), leuchte(f'zahn{c}', c, 1.25), (0, 0, 0), flach, glatt=False); M_.add(prisma([(x - b, y - .08), (x + b, y - .08), (x + R.uniform(-.05, .05), y - .08 + l * .8)], .12), leuchte(f'zahn{c2}', c2, 1.0), (0, 0, .06), flach, glatt=False)
    D['zo'] = N.fertig(G, winkel=30, gewicht=False); D['zu'] = M_.fertig(G, winkel=30, gewicht=False); D['grins'] = G
    D['augl'] = birne((0, 0, -38), 0, '#ffb0c0', 1.5); D['augen'] = A; D['wort'] = Wort(); D['wort_'] = D['wort'].w; D['mon'] = schreier(gr=1.0); D['fuell'] = birne((0, 0, -90), 0, '#c8d4ff', 2.0); D['schwarm'] = Schwarm(120); D['schwarm_'] = D['schwarm'].w; D['basis'] = []; D['dinge'] = [A, D['wort_'], D['mon'], D['schwarm_']]; return lichter(D)
def oeffnen(D, q, mund_=0.0):
    """q = Augen auf, mund_ = Grinsen auf"""
    [setattr(P, 'scale', (1, max(.001, q), 1)) for P in D['lider']]; [zeig(P, q > .01) for P in D['lider']]; D['augl'].data.energy = 620 * q; zeig(D['grins'], q > .3); g = klemm((q - .3) / .7); D['grins'].scale = (max(.01, g), max(.01, g), 1); D['zo'].location = (0, .10 + .42 * mund_, 0); D['zu'].location = (0, -.60 - .75 * mund_, 0)
ORTE.update(p=platz, k=kammer, b=schacht)

def zuhalten(q=1.0): return dict(aL=(1.92 * q, 0), aR=(1.92 * q, 0), aLd=-1.08 * q, aRd=1.08 * q)  # beide Hände vor den Mund

def himmelfarbe(q, A=('#20262c', '#1a2026', '#14181c'), B=('#ffc890', '#e88a78', '#5a78d0')):
    """q 0…1: grauer Himmel wird zum Sonnenaufgang"""
    for n in bpy.context.scene.world.node_tree.nodes:
        if n.type == 'VALTORGB' and len(n.color_ramp.elements) == 3:
            for e, a, b in zip(n.color_ramp.elements, A, B): e.color = tuple(lerp(x, y, q) for x, y in zip(rgb(a), rgb(b)))
def aufgang(D, q):
    himmelfarbe(q); welt(D, lerp(1, .42, q)); s = D['sonne'].data; s.color = tuple(lerp(a, b, q) for a, b in zip(rgb('#c8d4ff')[:3], rgb('#ffc27a')[:3])); s.energy = lerp(3.6, 6.0, q)
