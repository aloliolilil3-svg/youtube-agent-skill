"""Welt für „My Watch Turns Me Into MONSTERS“ (548): Stadtplatz unter dem Himmelsriss, Hügel in der Nacht, ferne Welt mit zwei Monden, Weltall, Lichtraum. Regeln: studio/FORMAT.md, ALIEN-UHR."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.kettenwelt import *; from bauten import haus; from aliens import *; from natur import baum
import random as _r
ORTE.clear()
# ------------------------------------------------ Besetzung
HAAR = '#6a5a48'
def leo(name='leo'):
    F = Held(name, '#dcae88', ('wild', HAAR, '#94826a'), dict(iris='#3fb8c8', narben=[(18, 66, 30, 76, 'schmutz')]), dict(art='held', c='#2b3a4c', c2='#b4b0a6', hose='#23262e', arm='aermel', ca='#b4b0a6', extra=['kragen', 'schoss']), saat=41); F.uhr, F.dr, F.mk = uhr(F.armL, name + 'uhr'); return F
def faden(F, v=-1):
    """der rote Faden am Handgelenk: daran erkennt man Tim"""
    m = stoff('faden', '#e01414', '#8a0808', rau=.8, skala=9, menge=.5); N = Netz('faden'); [N.k(m, 1.07, 1.07, .075, 0, 0, z, .03, (.03 * i, -.04 * i, 0)) for i, z in ((1, -.86), (-1, -.95))]; N.add(kugel(.10, .08, .10, 10), m, (.12, -.56, -.90)); [N.add(rohr([(.12, -.58, -.92), (.12 + .10 * w, -.60, -1.08), (.12 + .14 * w, -.59, -1.28)], [.035, .035, .025], 7), m) for w in (-1, 1)]; N.fertig(F.armL if v > 0 else F.armR); return F
def tim(name='tim', gr=.74, haar=('kurz', HAAR, None), g=None, c='#a07c2a', mit=False, extra=()):
    F = faden(Held(name, '#e6bc98', haar, dict(iris='#3fb8c8', gross=1.18 if gr < .9 else 1.0, **(g or {})), dict(art='volk', c=c, c2='#c8c2b4', hose='#2c2f38', arm='aermel', ca='#c8c2b4', armband=0, extra=list(extra)), gr=gr, saat=43))
    if mit: F.uhr, F.dr, F.mk = uhr(F.armL, name + 'uhr')
    return F
def alter(name='alter', mit=True):
    """Der alte „Alien“: graublaue Haut, weißes Haar, Umhang. In Wahrheit Tim, ganz alt"""
    F = faden(Held(name, '#93a8b4', ('lang', '#e6e4de', '#b8b8bc'), dict(iris='#3fb8c8', ringe=1, brauen=1.3, narben=[(18, 30, 26, 70, 'narbe')]), dict(art='legende', c='#1c2a3e', wappen='#3fa8e0', arm='aermel', ca='#33465c', hose='#1a2030', extra=[('umhang', '#22364e')]), gr=1.02, saat=47))
    if mit: F.uhr, F.dr, F.mk = uhr(F.armL, name + 'uhr')
    return F
# ------------------------------------------------ Bausteine
def dreieck_gross(name='tri', c=BLAU, st=16):
    """riesiges Leuchtdreieck: dreht sich bei jeder Verwandlung um ihn"""
    P = punkt(name); N = Netz(name); A = [(x, 0, z) for x, z in dreieck_pts(1.0)]; [N.add(rohr([A[i], A[(i + 1) % 3]], .035, 8), leuchte('tri' + c, c, st)) for i in range(3)]; [N.add(kugel(.06, .06, .06, 10), leuchte('triw', '#e8faff', 30), a) for a in A]; o = N.fertig(P, gewicht=False); o.visible_shadow = False; return P
def verwandle(D, p, t, gr=6.0, d=.45, watt=60000):
    """Blitz der Verwandlung um den Punkt p (t = 0: Augenblick des Wechsels)"""
    q = klemm((t + .12) / d); an = -.12 < t < d; zeig(D['tri'], an); D['tri'].location = p; D['tri'].scale = (max(.01, gr * (.25 + 1.0 * (1 - (1 - q) ** 3))),) * 3; D['tri'].rotation_euler = (0, 5.0 * q, .5 * math.sin(6 * q)); D['blitz'].location = (p[0], p[1] - .4 * gr, p[2]); D['blitz'].data.energy = watt * math.exp(-7 * abs(t)) if an else 0
def uhrblick(D, F, t, d, a=(0, 2.6, .5), b=(0, 2.1, .3), fov=36, roll=0.0, st=.4, weg_=(0, 0, 0), beben=0.0):
    """Kamera schaut auf die Uhr an Fs linkem Arm. a/b = (quer, Abstand, längs) in Armmaßen: quer = Arm-X, Abstand = vom Zifferblatt weg, längs = Richtung Schulter"""
    bpy.context.view_layer.update(); M = F.uhr.matrix_world; c = M @ Vector((0, -.25, 0)); g = lambda v: M @ Vector((v[0], -.25 - v[1], v[2])); z = Vector(weg_) ; fk(t, d, (g(a), c + z), (g(b), c + z), fov, roll, None, None, st, 0, beben); k = bpy.context.scene.camera; u = (M.to_3x3() @ Vector((0, 0, 1))).normalized(); v = (c + z - k.location).normalized(); r_ = v.cross(u).normalized(); u2 = r_.cross(v); k.rotation_quaternion = Matrix((r_, u2, -v)).transposed().to_quaternion() @ Euler((0, 0, roll)).to_quaternion()
def zeigfinger(F, st=0.0): return dict(aL=(1.45, -.42), aR=(1.35 + .12 * st, .62 + .05 * st))
def riss(name='riss', gr=1.0):
    """der Himmel reißt auf: gezackter roter Spalt"""
    R = _r.Random(6); n = 15; P = punkt(name); L = [(-(.16 + .84 * math.sin(PI * i / n) ** .8 * R.uniform(.55, 1.1)) * 5.0, lerp(-30, 30, i / n) + R.uniform(-1, 1)) for i in range(1, n)]; K = [((.16 + .84 * math.sin(PI * i / n) ** .8 * R.uniform(.55, 1.1)) * 5.0, lerp(-30, 30, i / n) + R.uniform(-1, 1)) for i in range(1, n)]; U = [(0, -36)] + K + [(0, 36)] + L[::-1]
    for f, c, s_, y in ((1.35, '#5a0a10', 1.2, .4), (1.0, '#ff4a1c', 5.0, 0), (.55, '#ffd890', 9.0, -.4)): N = Netz(name + str(y)); N.add(prisma([(x * f, z * (1 + (f - 1) * .25)) for x, z in U], .2), leuchte('riss' + c, c, s_), (0, y, 0), glatt=False); o = N.fertig(P, gewicht=False); o.visible_shadow = False
    P.scale = (gr,) * 3; return P
def portal(name='portal', c1='#7a4ae0', c2='#ffb0e0'):
    """Türkreis: goldener Ring, dahinter der Himmel der anderen Welt"""
    P = punkt(name); N = Netz(name); go = stoff('ringgold', '#e0c070', '#8a6420', rau=.2, metall=.95); K = [(math.sin(a), 0, math.cos(a)) for a in np.linspace(0, TAU, 80)]; N.add(rohr(K, .055, 12), go); N.add(rohr([(x * .955, -.02, z * .955) for x, _, z in K], .022, 8), leuchte('portall', '#9ae0ff', 22)); [N.add(kugel(.03, .03, .075, 8), go, (1.09 * math.sin(a), 0, 1.09 * math.cos(a)), (0, a, 0)) for a in np.linspace(0, TAU, 19)[:-1]]; N.fertig(P, winkel=60); N = Netz(name + 's'); N.add(walze(.95, .01, 60), portalst(c1, c2), (0, .02, 0), (PI / 2, 0, 0)); o = N.fertig(P, gewicht=False); o.visible_shadow = False; return P
def portalst(c1, c2):
    k = 'portal' + c1
    if k in STOFFE: return STOFFE[k]
    m = bpy.data.materials.new(k); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); o = K.neu('ShaderNodeTexCoord').outputs['Object']; n = K.neu('ShaderNodeTexNoise', {'Vector': o, 'Scale': 2.2, 'Detail': 6.0, 'Distortion': 2.2}).outputs[0]; c = K.rampe(n, [(.30, rgb('#1a0e40')), (.46, rgb(c1)), (.60, rgb(c2)), (.72, rgb('#ffffff'))]); e = K.neu('ShaderNodeEmission', {'Color': c, 'Strength': 1.5}); K.l.new(e.outputs[0], aus.inputs[0]); STOFFE[k] = m; return m
def weichlicht():
    """Lichtkugel ohne harte Kante: innen gleißend, am Rand durchsichtig"""
    if 'weichlicht' in STOFFE: return STOFFE['weichlicht']
    m = bpy.data.materials.new('weichlicht'); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); mi = K.neu('ShaderNodeMixShader'); f = K.rechne('SUBTRACT', 1.0, K.neu('ShaderNodeLayerWeight', {'Blend': .5}).outputs['Facing']); d = K.neu('ShaderNodeEmission', {'Color': K.rampe(f, [(0.0, rgb('#2a90ff')), (.45, rgb('#a8dcff')), (.8, rgb('#ffffff'))]), 'Strength': 3.0}); tr = K.neu('ShaderNodeBsdfTransparent'); K.l.new(K.neu('ShaderNodeMapRange', {0: f, 1: .02, 2: .62, 3: 0.0, 4: 1.0}).outputs[0], mi.inputs[0]); K.l.new(tr.outputs[0], mi.inputs[1]); K.l.new(d.outputs[0], mi.inputs[2]); K.l.new(mi.outputs[0], aus.inputs[0]); STOFFE['weichlicht'] = m; return m
class Scherben:
    """leuchtende Dreiecke lösen sich und steigen auf"""
    def __init__(s, n=90, saat=2, c='#bfe8ff'):
        R = np.random.default_rng(saat); s.w = punkt('scherben'); s.p = np.stack([R.normal(0, .55, n), R.normal(0, .40, n), R.uniform(0, 5.2, n)], 1); s.v = np.stack([R.normal(0, 1, n), R.normal(0, .7, n), R.uniform(1.2, 4, n)], 1); s.r = R.random((n, 3)) * 6; s.O = []
        for i in range(n): N = Netz('sb'); N.add(prisma(dreieck_pts(R.uniform(.07, .22)), .03), leuchte('scherbe', c, 9), glatt=False); o = N.fertig(s.w, gewicht=False); o.visible_shadow = False; s.O.append(o)
    def pose(s, p, t, st=1.0, ab=.0):
        s.w.location = p
        for i, (o, a, v, r) in enumerate(zip(s.O, s.p, s.v, s.r)): u = t - ab * (1 - a[2] / 5.2) - (i % 7) * .03; o.hide_render = bool(u < 0); u = max(u, 0); o.location = a + v * u * st * (1 + u); o.rotation_euler = r + v * u * 1.5
# ------------------------------------------------ Ort p: der Stadtplatz
def platz():
    himmel('sturm', .85); D = dict(sonne=sonne(5.0, '#ffd9b4', (-9, -9, 8), .5), kalt=sonne(2.6, '#5a8cff', (9, 6, 6), 1.5), vorn=flaechenlicht((0, -300, 5), (0, -290, 5), 2.4, 1, '#ffe4cc'), asche=Asche(150, .35), _ao=1); N = Netz('erde'); N.k(stoff('erde', '#262a30', '#101318', rau=.95, skala=.8, beule=.8, bskala=4), 500, 500, 1, 0, 0, -.53); N.fertig(); pflaster(-13, 13, -20, 15, .9, '#555a62'); M = mauerst('#4a4e58', 'mauerp'); li = leuchte('fensterp', '#ffb040', 2.4); A = []
    for i, (w, h, g, c, da) in enumerate(((9.4, 9.6, 6.0, '#5a5e66', '#2a3344'), (8.6, 12.0, 5.0, '#6a5f56', '#38303c'), (10.0, 8.6, 7.0, '#4e5866', '#263040'))): A.append(haus(300 + 20 * i, 0, w, 8, h, g, c, da, '#1c1612', '#2a2018', 0, [(-2.7, 3.2, 1.5, 2.0), (2.7, 3.2, 1.5, 2.0), (-2.4, h - 2.0, 1.4, 1.7), (2.4, h - 2.0, 1.4, 1.7)], 0, '#241a14', licht='#ffb040'))
    R = _r.Random(4); H = punkt('haeuser')
    for v in (-1, 1):
        for k, y in enumerate((-26, -15.5, -5, 5.5, 16)): q = klon(A[(k * 2 + (v > 0)) % 3], H); q.location = (v * (15.5 + R.uniform(0, 1.2)), y, 0); q.rotation_euler = (0, 0, -v * PI / 2 + R.uniform(-.06, .06))
    N = Netz('ruinen'); [N.k(M, 1.6, 1.4, h, x, 19 + (i % 2), h / 2, .12, (0, R.uniform(-.05, .05), R.uniform(-.2, .2))) for i, (x, h) in enumerate(((-11, 6), (-7.6, 3.6), (8.2, 4.6), (11.4, 7.2)))]; turm(N, -24, 40, 3.8, 30, M, stoff('dachp', '#2a3344', '#10151e', rau=.6, skala=2, beule=.5, bskala=6), li, saat=2); turm(N, 26, 46, 4.0, 36, M, stoff('dachp', '#2a3344'), li, saat=5); N.fertig(winkel=45); D['ferne'] = punkt('ferne')
    for k in range(26): q = klon(A[k % 3], D['ferne']); a = R.uniform(-.75, .75); r = R.uniform(42, 100); q.location = (r * math.sin(a), 22 + r * math.cos(a) * .9, 0); q.rotation_euler = (0, 0, R.uniform(-.5, .5))
    [setattr(a, 'location', (0, 0, -80)) for a in A]; N = Netz('berge'); fs = stoff('fels', '#30343e', '#12151c', rau=.95, skala=.2, beule=.9, bskala=1.2); [N.add(rohr([(0, 0, -2), (R.uniform(-4, 4), 0, h * .5), (R.uniform(-8, 8), 0, h)], [h * .62, h * .34, .3], 9), fs, (x, y, 0)) for x, y, h in ((-120, 190, 58), (-66, 205, 44), (66, 200, 48), (130, 185, 64), (0, 235, 34), (-170, 150, 50), (175, 150, 56))]; N.fertig(winkel=25)
    D['riss'] = riss(); D['tri'] = dreieck_gross(); D['blitz'] = birne((0, 0, -50), 0, '#5ac0ff', 1.0); L = leo(); D['leo'] = L; D['tim'] = tim(); D['fels_'] = felsling(gr=1.0); D['glut'] = glutschwinge(gr=1.0); D['stern'] = sternkoloss(gr=1.0); D['tuerw'] = tuerwaechter(gr=1.0); D['schl'] = himmelsschlund('schl', 1.0); D['schg'] = himmelsschlund('schg', 1.0, gross=True); D['sf'] = sonnenfresser(gr=1.0); D['portal'] = portal(); D['plicht'] = birne((0, 0, -50), 0, '#c8a0ff', 1.5); D['sflicht'] = birne((0, 0, -50), 0, '#ff9a30', 6.0)
    D['br'] = Brocken(70, 2); D['br_'] = D['br'].w; D['br2'] = Brocken(50, 5); D['br2_'] = D['br2'].w; V = [volk(i) for i in range(4)]; D['V'] = V; D['menge'] = punkt('menge')
    for i, F in enumerate(V): lauf(F, 0, 0, 0, .4 + i * .7, 9, .9, ('schrei', 'angst', 'schock', 'angst')[i], saat=i); schar(F, [((((k * 4 + i) % 6) - 2.5) * 1.75 + (k % 2) * .7, -((k * 4 + i) // 6) * 2.4, PI) for k in range(6)], D['menge'], i + 3); weg(F)
    N = Netz('so'); N.add(kugel(9, 1.5, 9, 40), leuchte('himmelsonne', '#ffe2a0', 6)); o = N.fertig(gewicht=False); o.visible_shadow = False; D['sonneo'] = o; N = Netz('biss'); N.add(kugel(9.6, 1.5, 9.6, 40), stoff('bissst', '#04050a', rau=1)); b = N.fertig(gewicht=False); b.visible_shadow = False; D['biss'] = b
    N = Netz('krater'); [N.add(rohr([(0, 0, -.6), (.3, 0, .5), (.7, 0, 1.3)], [.9, .6, .1], 6), stoff('kraterst', '#3a3e46', '#16181e', rau=.95, skala=1.5, beule=.9, bskala=4), (4.4 * math.sin(a) * R.uniform(.9, 1.15), 4.0 * math.cos(a) * R.uniform(.9, 1.15), 0), (0, 0, PI / 2 - a)) for a in np.linspace(0, TAU, 19)[:-1]]; N.k(stoff('kraterb', '#14161c', '#08090c', rau=1, skala=1.5, beule=1, bskala=3), 8.4, 7.6, .16, 0, 0, .02, .08); D['krater'] = N.fertig(winkel=30)
    N = Netz('welle'); N.add(kugel(1, 1, 1, 48), weichlicht()); o = N.fertig(gewicht=False); o.visible_shadow = False; D['welle'] = o; D['wellel'] = birne((0, 0, -50), 0, '#bfe6ff', 3.0); D['schb'] = Scherben(80, 2); D['schb_'] = D['schb'].w
    D['dinge'] = [D[k] for k in ('riss', 'tri', 'leo', 'tim', 'fels_', 'glut', 'stern', 'tuerw', 'schl', 'schg', 'sf', 'portal', 'br_', 'br2_', 'menge', 'sonneo', 'biss', 'krater', 'welle', 'schb_')] + V; lichter(D); r0 = D['reset']
    def reset(): r0(); [zeig(m, True) for m in L.mk]; drehe(L.dr, .2); D['riss'].scale = (1, 1, 1); zeig(D['tri'], False)
    D['reset'] = reset; return D
def dunkel(D, st=.25, warm=1.0):
    """die Sonne ist weg: nur noch Restlicht und die Glut aus der Brust des Sonnenfressers"""
    welt(D, st); D['sonne'].data.energy = .35; D['kalt'].data.energy = 1.5
def sonnenriese(D, x, y, d, T, gr=8.0, A=None, z=0.0, watt=900000):
    M = D['sf']; M.w.scale = (gr,) * 3; atme(M, x, y, d, T, A or RUHE, z); c = M.ort('brust', (0, -3.2, 6.8)); o = D['sflicht']; o.location = tuple(c); o.data.energy = watt
def riesig(M, gr): M.w.scale = (gr,) * 3; M.gr = gr
# ------------------------------------------------ Ort h: der Hügel in der Nacht (Übergabe der Uhr)
def huegelort():
    himmel('geist', .8); D = dict(sonne=sonne(3.0, '#cfe4ff', (10, 12, 14), .8), kalt=sonne(1.6, '#4a7ad8', (-9, -6, 8), 2.0), vorn=flaechenlicht((0, -300, 5), (0, -290, 5), 2.4, 1, '#ffe0b8'), asche=Asche(90, .55, 5), _ao=1); N = Netz('erde'); N.k(stoff('hgras', '#26382e', '#0e1814', rau=.95, skala=1.4, beule=1.0, bskala=9), 400, 400, 1, 0, 0, -.53); N.fertig(); R = _r.Random(3); N = Netz('steine'); st = stoff('hstein', '#4a5058', '#1c2026', rau=.95, skala=1.5, beule=.9, bskala=5); [N.add(kugel(g, g * .8, g * .7, 7), st, (x, y, 0), (0, 0, R.uniform(0, 3))) for x, y, g in ((-5.5, 1, 1.0), (5.2, 2.6, 1.5), (-7, 7, 2.2), (7.6, 9, 1.6), (-3.4, 9, .8), (9, -3, 1.0))]; [N.k(st, 1.3, .9, h, x, y, h / 2 - .2, .12, (R.uniform(-.1, .1), R.uniform(-.14, .14), R.uniform(-.5, .5))) for x, y, h in ((-11, 15, 7), (-6, 18.5, 9), (0, 20, 8), (6, 18.5, 9.5), (11, 15, 6.5))]; N.fertig(winkel=35)
    [baum(x, y, h, s, 0, kahl=1.0, rinde='#2a2622') for x, y, h, s in ((-13, 9, 13, 2), (14, 12, 15, 5))]; N = Netz('mondh'); N.add(kugel(17, 1.5, 17, 48), leuchte('mondh', '#cfe2ff', .95), (22, 200, 74)); o = N.fertig(); o.visible_shadow = False; N = Netz('sterne'); sl = leuchte('sternl', '#dfeaff', 6); [N.add(kugel(g, g, g, 6), sl, (R.uniform(-150, 150), 230, R.uniform(20, 190))) for g in [R.uniform(.12, .45) for _ in range(150)]]; o = N.fertig(gewicht=False); o.visible_shadow = False
    D.update(leo=leo(), alter=alter()); U, T, MK = uhr(None, 'freiuhr', (0, 0, -60), 1.0); D['frei'] = U; D['freid'] = T; D['frmk'] = MK; D['alter'].uhr.scale = (.001,) * 3; D['uhrl'] = birne((0, 0, -50), 0, '#4ab4ff', .3); L = D['leo']; D['dinge'] = [L, D['alter'], D['frei']]; lichter(D); r0 = D['reset']
    def reset(): r0(); drehe(L.dr, .2); L.uhr.scale = (.001,) * 3
    D['reset'] = reset; return D
# ------------------------------------------------ Ort w: die ferne Welt mit zwei Monden
def fernwelt():
    himmel('tiefblau', .42); D = dict(sonne=sonne(4.4, '#ffd0e8', (-9, -8, 8), .6), kalt=sonne(2.6, '#7a6aff', (9, 8, 6), 1.5), vorn=flaechenlicht((0, -300, 5), (0, -290, 5), 2.4, 1, '#ffe4dc'), asche=Asche(110, .7, 9), _ao=1); N = Netz('erde'); N.k(stoff('wgras', '#5a3a86', '#26184a', rau=.95, skala=1.2, beule=1.0, bskala=8), 500, 500, 1, 0, 0, -.53); N.fertig(); R = _r.Random(8); N = Netz('wpilz'); ks = stoff('kristall', '#7ae0ff', '#3a5ae0', rau=.12, lack=1.0, licht=.6); hs = stoff('wstein', '#4a3a6a', '#1c1430', rau=.9, skala=1, beule=.8, bskala=4)
    for x, y, h in ((-10, 9, 9), (-8, 12, 6), (11, 11, 11), (9, 14, 7), (-17, 26, 17), (18, 30, 20), (-30, 44, 26), (34, 50, 30), (0, 70, 24)): [N.add(rohr([(0, 0, -.5), (math.sin(a) * h * .12, math.cos(a) * h * .12, h * .6 * f), (math.sin(a) * h * .22 * f, math.cos(a) * h * .22 * f, h * f)], [h * .085, h * .075, .02], 6), ks, (x, y, 0)) for a, f in ((0, 1.0), (2.2, .7), (4.1, .55))]
    N.fertig(winkel=20); N = Netz('wmonde'); [N.add(kugel(r, 1.5, r, 48), leuchte('wmond%d' % i, c, .95), (x, y, z)) for i, (x, y, z, r, c) in enumerate(((-34, 215, 84, 23, '#ffd8c0'), (28, 225, 118, 11, '#c0d8ff')))]; o = N.fertig(); o.visible_shadow = False; N = Netz('sterne'); sl = leuchte('sternl', '#dfeaff', 6); [N.add(kugel(g, g, g, 6), sl, (R.uniform(-150, 150), 235, R.uniform(20, 190))) for g in [R.uniform(.12, .4) for _ in range(120)]]; o = N.fertig(gewicht=False); o.visible_shadow = False
    D['tim'] = tim(mit=True); D['timm'] = tim('timm', 1.0, ('lang', HAAR, None), dict(stoppel=1), '#6a4a2a', True, ['kragen']); D['alter'] = alter(); D['portal'] = portal(c1='#2a4a8a', c2='#7ad0c0'); D['plicht'] = birne((0, 0, -50), 0, '#9ad0ff', 1.5); U, T, MK = uhr(None, 'freiuhr', (0, 0, -60), 1.0); D['frei'] = U; D['freid'] = T; V = [volk(i) for i in range(4)]; D['V'] = V; D['menge'] = punkt('menge')
    for i, F in enumerate(V): steh(F, 0, 0, 0, 0, i, ('traurig', 'schock', 'weint', 'traurig')[i], (0, -.6), blinz=False, kopf=(-.25, 0, 0), aL=(.1, .1), aR=(.1, .1)); schar(F, [((((k * 4 + i) % 6) - 2.5) * 2.3 + (k % 2) * .9, 3.4 + ((k * 4 + i) // 6) * 2.3, 0) for k in range(5)], D['menge'], i + 3); weg(F)
    D['uhrl'] = birne((0, 0, -50), 0, '#4ab4ff', .3); D['dinge'] = [D[k] for k in ('tim', 'timm', 'alter', 'portal', 'frei', 'menge')] + V; lichter(D); r0 = D['reset']
    def reset(): r0(); [setattr(D[k].uhr, 'scale', (1, 1, 1)) for k in ('tim', 'timm', 'alter')]
    D['reset'] = reset; return D
# ------------------------------------------------ Ort a: Weltall, die Erde wird zu Licht
def weltall():
    himmel('innen', .02); D = dict(sonne=sonne(9.0, '#fff0dc', (-8, -9, 4), .5), vorn=flaechenlicht((0, -300, 5), (0, -290, 5), 2.4, 1), asche=Asche(4, 0, 5), _ao=1); R = _r.Random(3); N = Netz('sterne'); sl = leuchte('sternl', '#dfeaff', 6); [N.add(kugel(g, g, g, 6), sl, (R.uniform(-120, 120), 200, R.uniform(-150, 150))) for g in [R.uniform(.10, .45) for _ in range(320)]]; N.fertig(gewicht=False); P = punkt('planet'); D['planet'] = P
    m = stoff('planetst', '#1c4a8a', '#3a6a3a', rau=.7, skala=.22, menge=1.0, beule=.5, bskala=1.5); N = Netz('planet'); N.add(kugel(10, 10, 10, 80), m); N.fertig(P, winkel=80); N = Netz('wolken'); w = staubst(); [N.add(kugel(10.12, 10.12, 10.12, 60), w)]; o = N.fertig(P, gewicht=False, winkel=80); o.visible_shadow = False; N = Netz('staedte'); li = leuchte('stadtl', '#ffc060', 9)
    for _ in range(140): a, b = R.uniform(0, TAU), math.asin(R.uniform(-.8, .8)); g = R.uniform(.03, .09); N.add(kugel(g, g, g, 6), li, (10.02 * math.cos(b) * math.cos(a), 10.02 * math.cos(b) * math.sin(a), 10.02 * math.sin(b)))
    N.fertig(P, gewicht=False); N = Netz('welle'); N.add(kugel(1, 1, 1, 60), weichlicht()); o = N.fertig(gewicht=False); D['welle'] = o; D['wellel'] = birne((0, 0, -50), 0, '#bfe6ff', 2.0); D['schb'] = Scherben(160, 6); D['schb_'] = D['schb'].w; D['dinge'] = [P, D['welle'], D['schb_']]; return lichter(D)
# ------------------------------------------------ Ort l: im Licht (er löst sich auf)
def lichtraum():
    himmel('innen', 0.0); w = bpy.context.scene.world; b = [n for n in w.node_tree.nodes if n.type == 'BACKGROUND'][0]; [w.node_tree.links.remove(l) for l in list(b.inputs[0].links)]; b.inputs[0].default_value = rgb('#9ad4ff'); b.inputs[1].default_value = .85; D = dict(sonne=sonne(3.0, '#ffffff', (-6, -8, 8), 2), vorn=flaechenlicht((0, -300, 5), (0, -290, 5), 3, 1, '#ffffff'), asche=Asche(60, 1.0, 5), _ao=1); D['leo'] = leo(); D['schb'] = Scherben(150, 4, '#3aa8ff'); D['schb_'] = D['schb'].w; D['tri'] = dreieck_gross(st=9); D['dinge'] = [D['leo'], D['schb_'], D['tri']]; return lichter(D)
# ------------------------------------------------ Haltungen und gemeinsame Bilder beider Teile
FAUST = {**NULL, 'brust': (.15, .25, 0), 'kopf': (-.1, 0, 0), 'kiefer': (.5, 0, 0), 'oberarmL': (.5, -.5, 0), 'unterarmL': (-1.6, 0, 0), 'oberarmR': (-1.55, .15, 0), 'unterarmR': (-.1, 0, 0), 'fingerR': (1.2, 0, 0), 'fingerL': (1.2, 0, 0), 'beinL': (-.45, -.1, 0), 'beinR': (.35, .1, 0), 'wadeL': (.4, 0, 0)}
HOCH = {**NULL, 'brust': (-.25, 0, 0), 'kopf': (-.25, 0, 0), 'kiefer': (.6, 0, 0), 'oberarmL': (-2.7, -.25, 0), 'oberarmR': (-2.7, .25, 0), 'unterarmL': (-.35, 0, 0), 'unterarmR': (-.35, 0, 0), 'beinL': (-.2, -.15, 0), 'beinR': (.2, .15, 0)}
FALL = {**NULL, 'huefte': (.5, 0, 0), 'kiefer': (.7, 0, 0), 'oberarmL': (-.8, -1.2, 0), 'oberarmR': (-.9, 1.2, 0), 'unterarmL': (-.6, 0, 0), 'unterarmR': (-.6, 0, 0), 'beinL': (-1.1, -.2, 0), 'beinR': (-.5, .2, 0), 'wadeL': (1.0, 0, 0), 'wadeR': (.8, 0, 0)}
FLUG = {**NULL, 'huefte': (.9, 0, 0), 'hals': (-.4, 0, 0), 'kopf': (-.4, 0, 0), 'kiefer': (.7, 0, 0), 'oberarmL': (-1.0, -.5, 0), 'oberarmR': (-1.0, .5, 0), 'unterarmL': (-.5, 0, 0), 'unterarmR': (-.5, 0, 0), 'beinL': (.3, 0, 0), 'beinR': (.1, 0, 0), 'wadeL': (.5, 0, 0), 'wadeR': (.6, 0, 0)}
def macro(D, t, T, q, d, a=(.5, 2.7, -.6), b=(.25, 2.1, -.3), fov=38, roll=0.0, press=0.0, c=(1, .86, .7)):
    """Uhr ganz nah, der Finger dreht das Dreieck"""
    L = D['leo']; steh(L, 0, -4, 0, T, 0, 'ernst', (0, .8), kopf=(.2, 0, 0), aL=(1.45, -.38), aR=(1.0, .15)); drehe(L.dr, q); ges(D, (-3, -8, 9), (0, -5, 3), 420, c); uhrblick(D, L, t, d, a, b, fov, roll)
def klack(t, Z_, W, d=.13):
    """rastet zu den Zeiten Z_ auf die Werte W ein"""
    q = W[0]
    for z, a, b in zip(Z_, W, W[1:]):
        if t >= z: u = klemm((t - z) / d); q = lerp(a, b, 1 - (1 - u) ** 3 + .12 * math.sin(PI * u) * (1 - u))
    return q
def huegelszene(D, T, al='traurig', le='neutral', bl=(0, 0), ab=(0, 0), aR=(1.35, .42), kA=(.12, 0, 0), kL=(0, 0, 0)):
    L, A = D['leo'], D['alter']; L.uhr.scale = (1,) * 3; steh(L, -1.75, -3.2, .75, T, 0, le, bl, kopf=kL, aL=(1.40, -.22), aR=(.1, .1)); steh(A, 1.75, -2.9, -.80, T, 3, al, ab, kopf=kA, aR=aR, aL=(.15, .1)); p = L.uhr.matrix_world @ Vector((0, -1.2, 0)); D['uhrl'].location = p; D['uhrl'].data.energy = 45
JAGD_ = misch(SCHREI, {'oberarmL': (-1.1, -.7, 0), 'oberarmR': (-1.3, .6, 0), 'unterarmL': (-.6, 0, 0), 'unterarmR': (-.5, 0, 0), 'huefte': (.35, 0, 0), 'bauch': (.2, 0, 0)}, .85)
STEMM_ = {**NULL, 'huefte': (.40, 0, 0), 'bauch': (.15, 0, 0), 'brust': (.12, 0, 0), 'kopf': (-.2, 0, 0), 'kiefer': (.7, 0, 0), 'oberarmL': (-1.6, -.15, 0), 'oberarmR': (-1.75, .15, 0), 'unterarmL': (-.25, 0, 0), 'unterarmR': (-.2, 0, 0), 'beinL': (-.6, 0, 0), 'beinR': (.35, 0, 0), 'wadeL': (.45, 0, 0), 'wadeR': (.2, 0, 0)}
def laufz_(F, z): F.w.location.z += z
ORTE.update(p=platz, h=huegelort, w=fernwelt, a=weltall, l=lichtraum)
if __name__ == '__main__':  # schneller Blick auf die Orte: python uhrwelt.py p,h ZIEL
    from kern import leer, rechnen, bild, kamera
    zg = lambda o: zeig(getattr(o, 'w', o))
    for o in sys.argv[1].split(','):
        leer(); D = ORTE[o](); rechnen(400, 711, 3); nur(D['dinge']); D['reset'](); [zeig(q, True) for q in D.get('basis', [])]
        if o == 'p': zg(D['riss']); D['riss'].location = (4, 190, 95); zg(D['leo']); steh(D['leo'], -1.4, -4, .1, 0, 0, 'wut', aL=(1.5, -.35)); zg(D['tim']); steh(D['tim'], 1.8, -3.4, -.1, 0, 0, 'schock', aR=(2.6, .2)); zg(D['schg']); riesig(D['schg'], 5); D['schg'].pose(-14, 120, 0, 0, 0, SCHREI); D['asche'].pose(0, (0, -6, 4)); kamera((.4, -13.5, 1.4), (0, 0, 8.6), 62)
        if o == 'h': [zg(D[k]) for k in ('leo', 'alter')]; D['leo'].uhr.scale = (1,) * 3; steh(D['leo'], -1.5, -3, .5, 0, 0, 'neutral', aL=(1.4, -.3)); steh(D['alter'], 1.6, -2.6, -.5, 0, 0, 'traurig', aR=(1.3, .3)); ges(D, (0, -11, 6), (0, -3, 4), 900); kamera((0, -11.5, 2.4), (0, 0, 5.2), 58)
        if o == 'w': [zg(D[k]) for k in ('tim', 'timm', 'alter')]; steh(D['tim'], -2.4, -3.6, .2, 0, 0, 'weint', aL=(1.4, -.3)); steh(D['timm'], 0, -2.4, 0, 0, 0, 'ernst', aL=(1.4, -.3)); steh(D['alter'], 2.6, -2.4, -.2, 0, 0, 'laecheln', aL=(1.4, -.3)); ges(D, (0, -11, 6), (0, -3, 4), 900); kamera((0, -12.5, 1.8), (0, 0, 6.2), 60)
        if o == 'a': zg(D['planet']); kamera((0, -34, 4), (0, 0, 0), 46)
        if o == 'l': zg(D['leo']); zg(D['schb_']); steh(D['leo'], 0, 0, 0, 0, 0, 'laecheln'); D['schb'].pose((0, 0, 0), .5); kamera((0, -9, 3.4), (0, 0, 3.4), 44)
        bild(f'{sys.argv[2]}_{o}.png')
