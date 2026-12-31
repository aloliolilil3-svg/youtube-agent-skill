"""Welt für „They Chained Me to NOTHING“ (544): schwarze Kettenstadt über einer Grube, Käfige, Ebene vor dem Tor."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from festung import *; from held import Held, Tuch, eisenst, klar; import bestie; from bauten import pflaster; from spiel import *; from film import Einst, Zeit, rechne_film
import random as _r
from mathutils import Matrix
class S_: E = []; Z = None; shot = None
ORTE = {}
def los(zeiten):
    S_.Z = Z = Zeit(zeiten); S_.E.clear(); import mund, schwung; mund.lade(zeiten); mund.MUND.wer = mund.MUND.wer or dict(kael=['kael', 'kaeln'], nacht=['nacht', 'kaeln'])
    def shot(ort, von, *an, start=None):
        def w(f):
            def st(D): nur(D['dinge'], *[y for a in an for y in (D[a] if isinstance(D[a], list) else [D[a]])]); D['reset'](); [zeig(o, True) for o in D.get('basis', [])]; (start(D) if start else None); D['_sicht'] = [(o, o.hide_render) for o in bpy.context.scene.objects]
            def tu(D, t, T):
                for o, h in D.get('_sicht', ()):   # jedes Bild beginnt mit der Sichtbarkeit vom Anfang der Einstellung (sonst bleibt einmal Verstecktes weg)
                    if o.hide_render != h: o.hide_render = h
                f(D, t, T)
                if schwung.ST.lies: return
                mund.sprich(D, T); k = bpy.context.scene.camera; k.location.z = .22 if -2 < k.location.z < .22 else k.location.z; b = k.rotation_quaternion @ Vector((0, 0, -1)); D['asche'].pose(T, k.location + b * 9)
            S_.E.append(Einst(f.__name__, Z(von) if isinstance(von, str) else von, ort, tu, st)); return f
        return w
    S_.shot = shot
def start(nach=1.0):
    """python film.py ZEITEN ZIEL [--mitte ANTEIL] [--bogen t1,t2] [--br N] [--proben N] [--nur s01,s02] [--teil i/n]"""
    A = sys.argv; g = lambda n, d=None: A[A.index(n) + 1] if n in A else d; E = sorted(S_.E, key=lambda e: e.von); ende = S_.Z.ende + nach
    if '--schnitte' in A: import json; json.dump([round(e.von * 30) for e in E], open(A[2], 'w')); print(len(E), 'Schnitte'); return
    nur_ = g('--nur'); nur_ = nur_.split(',') if nur_ else None; nur_ = [e.name for e in E if e.ort in g('--ort') and (not nur_ or e.name in nur_)] or ['-'] if '--ort' in A else nur_; B = None
    if '--mitte' in A: q = float(g('--mitte')); G = [e.von for e in E] + [ende]; B = [a + (b - a) * q for a, b in zip(G, G[1:])]
    if '--raender' in A: G = [e.von for e in E] + [ende]; B = [x for a, b in zip(G, G[1:]) for x in (a + .05, a + min(.25, (b - a) * .45), b - .07)]  # Anfang und Ende jeder Szene: dort steckt oft eine Figur vor der Kamera
    if '--bogen' in A: B = (B or []) + [float(x) for x in g('--bogen').split(',')]
    br = int(g('--br', 1080 if B is None else 230)); rechne_film(ORTE, E, ende, A[2], br, br * 16 // 9, int(g('--proben', 3)), nur_, B, scharf=True)
# ------------------------------------------------ Besetzung
def kael(name='kael', nacht=False):
    return Held(name, '#d9a47c', ('wild', '#d9d6de', '#8f8b9c'), dict(iris='#e2faff' if nacht else '#f0a418', braue='#77737e', ringe=1, narben=[(70, 66, 80, 72, 'kratzer'), (72, 63, 79, 68, 'kratzer'), (16, 68, 30, 78, 'schmutz')]), dict(art='held', c='#26232e', c2='#8f8a88', hose='#38333e', arm='nacht' if nacht else 'binde', extra=['kragen', 'schoss', 'fessel']))
def rin(): return Held('rin', '#efcbb0', ('lang', '#17141f', '#3a2230'), dict(iris='#28b4bc', wimpern=1, gross=1.08), dict(art='rin', c='#1f3a36', c2='#b8ab98', arm='aermel', ca='#1f3a36', hose='#241f26', extra=[('schal', '#8a1a22')]), gr=.94, saat=5)
def general(): return Held('general', '#c0906c', ('zurueck', '#8d8a90', None), dict(iris='#a8b4c0', brauen=1.4, ringe=1, stoppel=1, narben=[(66, 28, 78, 74, 'narbe')]), dict(art='general', c='#34363f', wappen='#b8862e', arm='platten', knie='platte', metall='#d0a040', stachel=1, hose='#2a2024', extra=['schulter', ('fell', '#6a625c'), ('umhang', '#5a0f16')]), gr=1.12, saat=7)
def wache(): return Held('wache', '#c89a78', ('glatze', '#2a2018', None), dict(iris='#5a4a3a'), dict(art='wache', c='#4a4d57', arm='platten', knie='platte', hose='#2a2024', extra=['helm', 'schulter', ('umhang', '#2a2a36')]), saat=9)
def legende(): return Held('legende', '#a8785a', ('lang', '#c8b06a', '#8a7440'), dict(iris='#b060ff', brauen=1.2, narben=[(20, 40, 34, 70, 'narbe'), (60, 70, 74, 76, 'kratzer')]), dict(art='legende', c='#2c2440', wappen='#a040e0', arm='platten', knie='platte', metall='#c8a0f0', stachel=1, hose='#1e1826', extra=['schulter', ('umhang', '#3a1a5a'), 'fessel']), gr=1.2, saat=11)
def rekrut(): return Held('rekrut', '#8a5a40', ('kurz', '#1a1412', None), dict(iris='#6a3a1a', stoppel=1), dict(art='volk', c='#6a2a20', c2='#b0a490', arm='aermel', ca='#b0a490', hose='#2c2a34', extra=['fessel']), saat=13)
def hauptmann(): return Held('hauptmann', '#d8a482', ('zurueck', '#8a3a1a', None), dict(iris='#4a8a4a', brauen=1.2, narben=[(30, 60, 44, 78, 'narbe')]), dict(art='wache', c='#5a2020', wappen='#d0a040', arm='platten', knie='platte', metall='#d0a040', hose='#241c20', extra=['schulter', ('umhang', '#7a1a1a'), 'fessel']), gr=1.05, saat=15)
VOLK = [('#e0b090', ('bob', '#5a2c16', None), dict(wimpern=1), dict(c='#4a3a5a', c2='#a89a88')), ('#a87450', ('kurz', '#241812', None), dict(stoppel=1), dict(c='#5a4630', c2='#8a8478')), ('#ecc4a4', ('lang', '#a8602a', None), dict(wimpern=1), dict(c='#3a4a3a', c2='#b8a88c')), ('#c89068', ('zurueck', '#4a4a4e', None), dict(brauen=1.3), dict(c='#2f3a4e', c2='#9a9084'))]
def volk(i): h, ha, g, k = VOLK[i]; return Held(f'volk{i}', h, ha, dict(iris='#5a4632', **g), dict(art='volk', arm='aermel', ca=k['c2'], hose='#2c2832', armband=0, **k), gr=(.96, 1.02, .92, 1.0)[i], saat=20 + i)
def klon(o, eltern=None):
    q = o.copy(); bpy.context.scene.collection.objects.link(q); q.parent = eltern
    for c in o.children: k = klon(c, q); k.matrix_parent_inverse = c.matrix_parent_inverse.copy()
    return q
def schar(F, P, eltern, saat=1, st=.12):
    """Kopien von F an den Orten P = (x, y, dreh)"""
    R = _r.Random(saat); L = []
    for x, y, d in P: q = klon(F.w, eltern); q.location = (x + R.uniform(-st, st), y + R.uniform(-st, st), F.w.location.z); q.rotation_euler = (0, 0, d + R.uniform(-st, st)); L.append(q)
    return L
def weg(F): F.w.location = (0, 0, -60)
def knien(F, x, y, d, au='angst', blick=(0, .5), kopf=.45, z=0.0): F.pose(x, y, z=z, dreh=d, hoch=-1.55, bL=-1.45, bR=-1.45, rumpf=(.30, 0, 0), kopf=(kopf, 0, 0), aL=(.5, .05), aR=(.5, .05)); F.gesichtsbild(au, blick)
# ------------------------------------------------ Monster-Haltungen
NULL = {k: (0, 0, 0) for k in ('huefte', 'bauch', 'brust', 'hals', 'kopf', 'kiefer', 'beinL', 'beinR', 'wadeL', 'wadeR', 'fussL', 'fussR', 'fingerL', 'fingerR')}
def misch(A, B, q): return {k: tuple(lerp(A.get(k, (0, 0, 0))[i], B.get(k, A.get(k, (0, 0, 0)))[i], q) for i in range(3)) for k in set(A) | set(B)}  # was B nicht nennt, bleibt wie in A
def setz(o, pos, gr=1.0, rot=(0, 0, 0)): o.location = pos; o.rotation_euler = rot; o.scale = (gr,) * 3
RUHE = {**NULL, 'brust': (.12, 0, 0), 'hals': (.05, 0, 0), 'kiefer': (.08, 0, 0), 'oberarmL': (-.12, -.28, 0), 'oberarmR': (-.05, .28, 0), 'unterarmL': (-.4, 0, 0), 'unterarmR': (-.35, 0, 0), 'fingerL': (-.4, 0, 0), 'fingerR': (-.4, 0, 0)}
SCHREI = {**NULL, 'brust': (-.22, 0, 0), 'hals': (.10, 0, 0), 'kopf': (-.10, 0, 0), 'kiefer': (.72, 0, 0), 'oberarmL': (.30, -.75, 0), 'oberarmR': (.30, .75, 0), 'unterarmL': (-.9, 0, 0), 'unterarmR': (-.9, 0, 0), 'fingerL': (.3, 0, 0), 'fingerR': (.3, 0, 0), 'beinL': (-.15, -.1, 0), 'beinR': (.1, .1, 0)}
BEUGEN = {'huefte': (.30, 0, 0), 'bauch': (.35, 0, 0), 'brust': (.45, 0, 0), 'hals': (.10, 0, 0), 'kopf': (-.10, 0, 0), 'kiefer': (.15, 0, 0), 'oberarmL': (-1.0, -.35, 0), 'oberarmR': (-.9, .35, 0), 'unterarmL': (-.5, 0, 0), 'unterarmR': (-.5, 0, 0), 'beinL': (-.55, 0, 0), 'beinR': (-.15, 0, 0), 'wadeL': (.45, 0, 0), 'wadeR': (.35, 0, 0)}
VIER = {'huefte': (1.15, 0, 0), 'hals': (-.55, 0, 0), 'kopf': (-.45, 0, 0), 'kiefer': (.10, 0, 0), 'oberarmL': (-1.1, -.1, 0), 'oberarmR': (-1.2, .1, 0), 'beinL': (-1.75, 0, 0), 'beinR': (-1.55, 0, 0), 'wadeL': (1.25, 0, 0), 'wadeR': (1.1, 0, 0), 'fussL': (-.6, 0, 0), 'fussR': (-.6, 0, 0)}
def liegen_(K): return misch(VIER, {'huefte': (1.45, 0, 0), 'hals': (-.25, 0, 0), 'kopf': (-.9, 0, 0), 'oberarmL': (-2.7, -.3, 0), 'oberarmR': (-2.7, .3, 0), 'unterarmL': (-.2, 0, 0), 'unterarmR': (-.2, 0, 0), 'beinL': (-2.4, -.2, 0), 'beinR': (-2.4, .2, 0), 'wadeL': (2.2, 0, 0), 'wadeR': (2.2, 0, 0)}, K)
def geh(M, x, y, d, T, tempo=2.2, st=.42, A=None, wild=0.0, z=0.0):
    """schwerer Gang: Beine, Arme, Kopf nickt, Wucht im Körper"""
    q = math.sin(T * tempo); c = math.cos(T * tempo); W = dict(A or RUHE); a = lambda k, v: W.__setitem__(k, tuple(p + r for p, r in zip(W.get(k, (0, 0, 0)), v)))
    a('beinL', (-st * q, 0, 0)); a('beinR', (st * q, 0, 0)); a('wadeL', (st * 1.1 * max(0, c) + .1, 0, 0)); a('wadeR', (st * 1.1 * max(0, -c) + .1, 0, 0)); a('oberarmL', (st * .8 * q, 0, 0)); a('oberarmR', (-st * .8 * q, 0, 0)); a('brust', (.10 + .03 * abs(q), .05 * q, .08 * q)); a('bauch', (0, -.05 * q, -.05 * q)); a('kopf', (.06 * abs(q), 0, -.05 * q)); a('kiefer', (.10 * abs(q), 0, 0)); M.pose(x, y, z - .10 * M.gr * abs(q), d, 0, W)
def zitter(T, st=1.0): return np.array([math.sin(T * 47), math.sin(T * 53 + 1), math.sin(T * 61 + 2)]) * st
def hand_ort(F, v=1, p=(0, -.05, -1.0)): bpy.context.view_layer.update(); return np.array((F.armL if v > 0 else F.armR).matrix_world @ Vector(p))
def bogen(a, b, durch=0.0, T=0.0, w=0.0):
    a, b = np.array(a, float), np.array(b, float); return lambda t: a + (b - a) * t + np.array([w * math.sin(T * 3 + t * 6) * math.sin(PI * t), 0, -4 * durch * t * (1 - t) + w * .5 * math.sin(T * 4 + t * 9) * math.sin(PI * t)])
def staubst():
    """weiche Staubwolke: am Rand durchsichtig"""
    if 'staubweich' in STOFFE: return STOFFE['staubweich']
    m = bpy.data.materials.new('staubweich'); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); mi = K.neu('ShaderNodeMixShader'); d = K.neu('ShaderNodeBsdfDiffuse', {'Color': rgb('#a08c80')}); tr = K.neu('ShaderNodeBsdfTransparent'); f = K.rechne('SUBTRACT', 1.0, K.neu('ShaderNodeLayerWeight', {'Blend': .5}).outputs['Facing']); n = K.neu('ShaderNodeTexNoise', {'Vector': K.neu('ShaderNodeTexCoord').outputs['Object'], 'Scale': 1.6, 'Detail': 4.0}).outputs[0]
    a = K.rechne('MULTIPLY', K.rechne('POWER', f, 2.2), K.neu('ShaderNodeMapRange', {0: n, 1: .35, 2: .65, 3: .10, 4: .62}).outputs[0]); K.l.new(a, mi.inputs[0]); K.l.new(tr.outputs[0], mi.inputs[1]); K.l.new(d.outputs[0], mi.inputs[2]); K.l.new(mi.outputs[0], aus.inputs[0]); STOFFE['staubweich'] = m; return m
class Brocken:
    """Steine fliegen aus einem Einschlag, dazu Staubwolken"""
    def __init__(s, n=60, saat=1, st=None):
        R = np.random.default_rng(saat); s.w = punkt('brocken'); s.v = np.stack([R.normal(0, 1, n), R.normal(0, 1, n), R.uniform(.6, 2.2, n)], 1); s.r = R.random((n, 3)) * 6; s.O = []; m = st or stoff('brockst', '#4a4650', '#24222a', rau=.95, skala=2, beule=.8, bskala=5)
        for i in range(n): N = Netz('br'); g = R.uniform(.07, .32); N.k(m, g * R.uniform(.7, 1.6), g, g * R.uniform(.6, 1.2), 0, 0, 0, g * .18, None); s.O.append(N.fertig(s.w, gewicht=False))
        s.S = []; sm = staubst()
        for i in range(16): N = Netz('st'); N.add(kugel(1, 1, .85, 20), sm); o = N.fertig(s.w, gewicht=False, winkel=80); o.visible_shadow = False; s.S.append(o)
    def pose(s, p, t, st=1.0, staub=1.0):
        s.w.location = p; an = t >= 0
        for o, v, r in zip(s.O, s.v, s.r): z = v[2] * 5.2 * st * t - 9 * t * t; o.hide_render = bool(not an or z < -.4); o.location = (v[0] * 3.4 * st * t, v[1] * 3.4 * st * t, max(z, -.5)); o.rotation_euler = r + t * 6 * v
        for i, o in enumerate(s.S): a = TAU * i / len(s.S); q = 1 - math.exp(-3.2 * max(t, 0)); o.hide_render = bool(not an or not staub or t > 1.6); o.location = (math.cos(a) * (2.2 + i % 3) * st * q, math.sin(a) * (2.0 + i % 3) * st * q, .4 + 1.1 * st * q * (i % 4) * .5); o.scale = (max(.01, st * staub * (.3 + 1.5 * q) * (1 - .8 * klemm((t - .6) / 1.0)) * (.7 + .3 * (i % 3))),) * 3
def fallkette(K, p, T, l=3.0, st=.2): kettenlage(K, lambda t: np.array(p, float) + np.array([st * math.sin(T * 2) * t * t, .1 * t, -l * t]))
def grund(licht=1.0):
    himmel('sturm', .95); N = Netz('erde'); N.k(stoff('erde', '#2c2830', '#141018', rau=.95, skala=.8, beule=.8, bskala=4), 240, 240, 1, 0, 0, -.53); N.fertig(); D = dict(sonne=sonne(6.0 * licht, '#ffe6cc', (-8, -10, 9), .4), kalt=sonne(3.0 * licht, '#5a90ff', (9, 7, 5), 1.5), asche=Asche(200, .35)); D['_ao'] = 1; D['vorn'] = flaechenlicht((0, -300, 5), (0, -290, 5), 2.4, 1, '#ffe4cc'); return D
def ges(D, wo, ziel, watt=900, farbe=(1, .86, .70)): o = D['vorn']; o.location = wo; o.rotation_euler = (Vector(ziel) - Vector(wo)).to_track_quat('-Z', 'Y').to_euler(); o.data.energy = watt; o.data.color = farbe  # Gesichtslicht
def lichter(D):
    L = [o for o in bpy.context.scene.objects if o.type == 'LIGHT']; D['L0'] = [(o, o.data.energy, o.location.copy(), tuple(o.data.color)) for o in L]
    D['M0'] = [(M, M.gr) for M in D.values() if isinstance(M, bestie.Bestie)]
    def reset():
        for M, g in D['M0']: M.w.scale = (g,) * 3
        for o, e, p, c in D['L0']: o.data.energy = e; o.location = p; o.data.color = c
        w = bpy.context.scene.world; [setattr(n.inputs[1], 'default_value', D.setdefault('_w' + n.name, n.inputs[1].default_value)) for n in w.node_tree.nodes if n.type == 'BACKGROUND']
    D['reset'] = reset; return D
def welt(D, st): [setattr(n.inputs[1], 'default_value', D.setdefault('_w' + n.name, n.inputs[1].default_value) * st) for n in bpy.context.scene.world.node_tree.nodes if n.type == 'BACKGROUND']
def wurf(D, t, T, st=1.0, saat=1, ab=0.0, seite=0):
    """Soldaten fliegen weg (t < 0: stehen)"""
    if D['sold0'] is None: D['sold0'] = [(o.location.copy(), o.rotation_euler.copy()) for o in D['soldaten']]
    R = _r.Random(saat)
    for o, (p, e) in zip(D['soldaten'], D['sold0']):
        vx, vy, vz, d = R.uniform(-1, 1) * 6 + (16 * seite * R.uniform(.5, 1.2) if seite else 6 * (1 if p.x > 0 else -1)), R.uniform(-7, 1.5), R.uniform(10, 21), t - ab * R.random(); q = max(d, 0) * st; o.location = (p.x + vx * q, p.y + vy * q, max(p.z, p.z + vz * q - 13 * q * q)); o.rotation_euler = (e.x + q * R.uniform(-7, 7), e.y + q * R.uniform(-7, 7), e.z)
# ------------------------------------------------ Ort 1: der Ring um die Grube
GRUBE = (0, 9.5)
def ring():
    D = grund(); M = mauerst(); dach = stoff('dachs', '#2a2230', '#120e18', rau=.6, skala=2, beule=.5, bskala=6); fe = leuchte('fenster', '#ffa03a', 3.2); N = Netz('stadt')
    for i, (x, y, r, h, d) in enumerate(((-17, 24, 3.6, 30, 1), (17, 25, 3.8, 34, 1), (-27, 36, 4, 46, 1), (28, 40, 4.4, 52, 1), (-8, 46, 3.4, 40, 1), (9, 50, 3.8, 48, 1), (-24, 6, 3.4, 24, 1), (25, 7, 3.4, 26, 1), (None,) * 5)):
        if x is not None: turm(N, x, y, r, h, M, dach if d else None, fe, saat=i)
    mauer(N, -44, 44, 31, 17, M); N.fertig(winkel=45); N = Netz('sued'); [turm(N, x, y, r, h, M, dach, fe, saat=i + 8) for i, (x, y, r, h) in enumerate(((-20, -22, 3.6, 30), (21, -24, 3.8, 34), (-7, -34, 3.6, 38), (9, -36, 3.4, 30)))]; mauer(N, -44, 44, -30, 15, M); N.fertig(winkel=45).visible_shadow = False; pflaster(-15, 15, -13, 2.6, .8, '#5c5764'); gx, gy = GRUBE
    N = Netz('grube'); N.add(dreh([(6.3, -.02), (7.7, -.02), (7.6, 1.0), (7.3, 1.15), (6.6, 1.15), (6.35, 1.0), (6.3, -.02)], 56), M, (gx, gy, 0)); [N.k(eisenst('#34373f'), .5, .5, 1.0, gx + 7.0 * math.cos(a), gy + 7.0 * math.sin(a), 1.55, .06, (0, 0, a)) for a in np.linspace(0, TAU, 17)[:-1]]; N.fertig(winkel=45); N = Netz('loch'); N.add(walze(6.35, .06, 56), stoff('schwarzloch', '#010102', rau=1), (gx, gy, .05)); N.fertig()
    D['glut'] = birne((gx, gy, 2.0), 1500, '#ff5a18', 2.0); D['fackeln'] = []; D['fl'] = []
    for x, y in ((-8.6, 2.2), (8.6, 2.2), (-10.5, 9), (10.5, 9)): N = Netz('fk'); D['fackeln'].append(fackel(x, y, 3.4, N, 260, True)); D['fl'].append(N.fertig(gewicht=False))
    ketten_quer(((-16, 22, 27), (16, 23, 30)), 32, 1.2, .3, 6); ketten_quer(((-23, 7, 21), (-16, 23, 25)), 18, 1.0, .26, 3)
    D.update(kael=kael(), rin=rin(), general=general(), rekrut=rekrut(), hauptmann=hauptmann(), legende=legende(), wache=wache()); D['hund'] = bestie.knochenhund(gr=.62); D['bulle'] = bestie.hornbulle(gr=1.0); D['koenig'] = bestie.dornenkoenig(gr=1.75); D['nacht'] = bestie.nachtwesen(gr=2.6)
    V = [volk(i) for i in range(4)]; D['menge'] = punkt('menge'); R = _r.Random(5)
    for i, F in enumerate(V):
        F.pose(0, 0, aL=(2.6 if i % 2 else .1, .3), aR=(.1, .1), kopf=(-.1, 0, 0)); F.gesichtsbild('schrei' if i % 2 else 'schock', (0, -.2)); P = []
        for k in range(8): a = lerp(-.25, PI + .25, (k * 4 + i + .5) / 32); r = 9.6 + (k * 7 + i * 3) % 3 * 1.7; x, y = gx + r * math.cos(a) * 1.05, gy + r * math.sin(a); P.append((x, y, math.atan2(gx - x, -(gy - y)) ))
        schar(F, P, D['menge'], i); weg(F)
    D['wachen'] = punkt('wachen'); D['wache'].pose(0, 0, aL=(.1, .12), aR=(.1, .12)); schar(D['wache'], [(x, y, d) for x, y, d in ((-7.8, -1.5, .9), (-8.4, -5, 1.2), (-8.8, -8.5, 1.4), (7.8, -1.5, -.9), (8.4, -5, -1.2), (8.8, -8.5, -1.4))], D['wachen'], 3); ei = eisenst('#4a4e58')
    D['k1'] = punkt('k1'); D['kette'] = kette('kettchen', 60, ei, .17, .05); D['ketten'] = [kette(f'kt{i}', 26, ei, .24, .07) for i in range(10)]; [setattr(o, 'parent', D['k1']) for o in D['kette']['L']]
    for i, k in enumerate(D['ketten']): D[f'kt{i}'] = punkt(f'kt{i}_'); [setattr(o, 'parent', D[f'kt{i}']) for o in k['L']]
    D['br'] = Brocken(60, 2); D['br_'] = D['br'].w
    # Glocke im Bogen, hoch über der Stadt
    G = punkt('glocke', None, (0, -60, 60)); N = Netz('bogenst'); [N.k(M, 1.2, 1.6, 9, v * 3.6, 0, 4.5, .1) for v in (-1, 1)]; N.k(M, 9.2, 2.0, 1.4, 0, 0, 9.4, .1); N.k(eisenst('#34373f'), 7, .4, .4, 0, 0, 8.2, .05); N.fertig(G); D['schwing'] = punkt('schwing', G, (0, 0, 8.0)); N = Netz('glockek'); br = stoff('bronze', '#7a5a26', '#2a2010', rau=.35, metall=.9, skala=2, menge=.8, beule=.3, bskala=9); N.add(dreh([(0, -.5), (.7, -.6), (1.1, -1.2), (1.3, -2.6), (1.7, -3.8), (2.2, -4.4), (2.0, -4.5), (1.4, -3.8), (1.0, -1.4), (0, -.9)], 40), br); N.add(kugel(.42, .42, .5, 14), ei, (0, 0, -4.5)); N.fertig(D['schwing'], winkel=60); D['glocke'] = G
    D['basis'] = D['fl']; D['dinge'] = [D[k] for k in ('kael', 'rin', 'general', 'rekrut', 'hauptmann', 'legende', 'wache', 'hund', 'bulle', 'koenig', 'nacht', 'menge', 'wachen', 'k1', 'br_', 'glocke')] + [D[f'kt{i}'] for i in range(10)] + [F for F in V]; return lichter(D)
# ------------------------------------------------ Ort 2: die Käfige unter der Stadt
def keller():
    himmel('innen', .25); M = mauerst('#46424e', 'mauerk', .8); D = dict(asche=Asche(110, .5, 7), _ao=1); N = Netz('gang'); N.k(M, 1, 60, 14, -8.5, 10, 7, .02); N.k(M, 1, 60, 14, 8.5, 10, 7, .02); N.k(M, 18, 1, 14, 0, 26, 7, .02); N.fertig(); pflaster(-8, 8, -22, 26, .8, '#4a4652')
    N = Netz('erde2'); N.k(stoff('erdek', '#1a181e', rau=.95), 40, 80, 1, 0, 0, -.53); N.k(stoff('decke', '#141218', rau=1), 18, 60, 1, 0, 10, 12.5); [N.add(rohr([(8.2 * math.cos(a), y, 6.5 + 5.6 * math.sin(a)) for a in np.linspace(0, PI, 18)], .55, 8), M) for y in (-6, 3, 12, 21)]; N.fertig(winkel=50)
    [kaefig(v * 5.4, y, 5.4, 8.0, 5.4, 0) for v in (-1, 1) for y in (1.0, 9.0, 17)]; N = Netz('fk'); D['fackeln'] = [fackel(v * 1.9, y, 5.2, N, 330, True) for v, y in ((-1, 5.0), (1, 13.0))]; D['flammen'] = N.fertig(gewicht=False); D['vorn'] = flaechenlicht((-4.5, -11, 9), (0, 0, 3), 2.2, 900, '#ffc890'); D['blau'] = flaechenlicht((6, 24, 9), (0, 4, 3), 5, 1800, '#4a80ff')
    D.update(kael=kael(), hund=bestie.knochenhund(gr=.60), bulle=bestie.hornbulle(gr=.68), koenig=bestie.dornenkoenig(gr=.66), nacht=bestie.nachtwesen(gr=1.0)); B = punkt('besen'); N = Netz('besen'); hz = stoff('besenst', '#6a4a2a', '#3a2614', rau=.8, skala=2, streck=(6, 6, .5)); N.add(walze(.07, 4.4, 10), hz, (0, 0, .4)); N.k(hz, 1.0, .3, .22, 0, 0, -1.8, .04); R = _r.Random(2); bo = stoff('borsten', '#a8843a', '#6a4e1c', rau=.9); [N.add(rohr([(x, R.uniform(-.1, .1), -1.9), (x * 1.12, R.uniform(-.2, .2), -2.5)], [.03, .012], 5), bo) for x in np.linspace(-.46, .46, 60)]; N.fertig(B); D['besen'] = B
    D['dinge'] = [D[k] for k in ('kael', 'hund', 'bulle', 'koenig', 'nacht', 'besen')]; return lichter(D)
# ------------------------------------------------ Ort 3: die Ebene vor dem Tor
TY = 16.0
def ebene():
    D = grund(); M = mauerst(); dach = stoff('dachs', '#2a2230', '#120e18', rau=.6, skala=2, beule=.5, bskala=6); fe = leuchte('fenster', '#ffa03a', 3.2); N = Netz('wall')
    mauer(N, -60, -5.4, TY + 1.5, 19, M, 3.2); mauer(N, 5.4, 60, TY + 1.5, 19, M, 3.2); N.k(M, 11, 3.2, 8.5, 0, TY + 1.5, 15.4, .05); [N.k(M, .95, .5, 1.1, x, TY - .2, 20.2, .06) for x in np.arange(-4.5, 5, 1.75)]
    for i, (x, y, r, h) in enumerate(((-9.5, TY + .8, 3.2, 27), (9.5, TY + .8, 3.2, 27), (-30, TY + 1, 3.6, 25), (30, TY + 1, 3.6, 25), (-16, 40, 4, 48), (15, 44, 4.2, 56), (0, 60, 4.6, 70), (-34, 46, 4, 44), (36, 50, 4, 46))): turm(N, x, y, r, h, M, dach if i > 3 else None, fe, saat=i + 20)
    tor(N, 0, TY + 1.0, 9.2, 10.8, M, 2.4); N.fertig(winkel=45); [o.hide_set(False) for o in []]; pflaster(-7, 7, -14, TY - 1, .9, '#524c58'); D['gitter'] = fallgitter('gitter', 8.8, 10.4, 9); D['gitter'].location = (0, TY - .4, 0); D['torlicht'] = birne((0, TY - 2.5, 7), 900, '#ff9a4a', 1.0); N = Netz('fk'); [fackel(v * 6.2, TY - 1.6, 4.6, N, 300, True) for v in (-1, 1)]; N.fertig(gewicht=False)
    N = Netz('felsen'); R = _r.Random(9); fs = stoff('fels', '#3a3640', '#1a181e', rau=.95, skala=.8, beule=.9, bskala=2.5); [N.add(rohr([(0, 0, -1), (R.uniform(-1, 1), R.uniform(-1, 1), h * .5), (R.uniform(-2, 2), R.uniform(-2, 2), h)], [h * .30, h * .2, .1], 7), fs, (x, y, 0)) for x, y, h in ((-26, -30, 12), (28, -34, 16), (-44, -60, 26), (46, -70, 30), (-20, -80, 18), (24, -95, 26), (-60, -20, 20), (62, -25, 22))]; N.fertig(winkel=30)
    D.update(kael=kael(), kaeln=kael('kaeln', True), rin=rin(), general=general(), legende=legende(), wache=wache(), hauptmann=hauptmann()); D['riese'] = bestie.kettenfresser(gr=3.4, h=.055); D['koenig'] = bestie.dornenkoenig(gr=1.75); D['nacht'] = bestie.nachtwesen(gr=4.2, h=.06); D['schatten'] = bestie.nachtwesen('schatten', gr=1.0)
    for k in ('kL', 'kR'): P = punkt('riss' + k); [setattr(o, 'parent', P) for o in D['riese'].__dict__[k]['L']]; D['r' + k] = P
    D['rlicht'] = birne((0, 0, -50), 0, '#ff5a18', 3.0); D['heer'] = punkt('heer'); D['wache'].pose(0, 0, aL=(1.3, .15), aR=(.1, .12)); D['sold0'] = None; D['soldaten'] = schar(D['wache'], [(x * 2.6 + (y % 2) * 1.2, y * 2.9 - 3, 0) for y in range(4) for x in range(-4, 5)], D['heer'], 3); V = [volk(i) for i in range(4)]; D['menge'] = punkt('menge')
    for i, F in enumerate(V): knien(F, 0, 0, 0); z = F.w.location.z; schar(F, [((k * 4 + i) % 8 * 2.1 - 7.3 + (k % 2) * .8, TY - 3.5 - (k * 4 + i) // 8 * 2.6, 0) for k in range(6)], D['menge'], i + 4); weg(F)
    D['steh'] = punkt('steh')
    for i, F in enumerate(V): F.pose(0, 0, aL=(.1, .1), aR=(.1, .1)); F.gesichtsbild('schock', (0, 0)); schar(F, [(v * (2.6 + 1.9 * j + .5 * (i % 2)), TY - 1.5 - 2.4 * i - .7 * j, -v * 1.2) for v in (-1, 1) for j in range(2)], D['steh'], i + 9); weg(F)
    ei = eisenst('#4a4e58'); D['kette'] = kette('kettchen', 190, ei, .17, .05); D['k1'] = punkt('k1'); [setattr(o, 'parent', D['k1']) for o in D['kette']['L']]; D['kette2'] = kette('kettchen2', 90, ei, .17, .05); D['k2'] = punkt('k2'); [setattr(o, 'parent', D['k2']) for o in D['kette2']['L']]; D['ketten'] = [kette(f'kt{i}', 26, ei, .24, .07) for i in range(10)]
    for i, k in enumerate(D['ketten']): D[f'kt{i}'] = punkt(f'kt{i}_'); [setattr(o, 'parent', D[f'kt{i}']) for o in k['L']]
    D['br'] = Brocken(60, 2); D['br_'] = D['br'].w; D['br2'] = Brocken(60, 5); D['br2_'] = D['br2'].w; A = punkt('augen'); N = Netz('augen'); g = leuchte('himmelauge', '#ffe0a0', 30); [N.add(kugel(3.2, .6, 1.0, 26), g, (v * 7.5, 0, 0), (0, v * .28, 0)) for v in (-1, 1)]; [N.add(kugel(.42, .5, 1.05, 14), stoff('pup', '#050304', rau=1), (v * 7.5, -.45, 0)) for v in (-1, 1)]; N.fertig(A); D['augen'] = A
    def riese(p): r = D['riese']; ketten_haengen(r, p); q = r.ort('kopf', (0, -4.5, 6.5)); D['rlicht'].location = tuple(q); D['rlicht'].data.energy = 9000
    D['riese_'] = riese; D['dinge'] = [D[k] for k in ('kael', 'kaeln', 'rin', 'general', 'legende', 'wache', 'hauptmann', 'riese', 'rkL', 'rkR', 'koenig', 'nacht', 'schatten', 'heer', 'menge', 'steh', 'k1', 'k2', 'br_', 'br2_', 'augen', 'gitter')] + [D[f'kt{i}'] for i in range(10)] + V; return lichter(D)
def beb(t, st, ab=3.0): z = zitter(t, st * math.exp(-ab * t) if ab else st); return Vector((z[0], z[1] * .3, z[2]))
def fk(t, d, A, B, fov, roll=0.0, blende=None, scharf=None, st=.8, wucht=0, beben=0.0, ab=0.0):
    b = beb(t, beben, ab); fahrt(t, d, (Vector(A[0]) + b, Vector(A[1]) + b * 1.6), (Vector(B[0]) + b, Vector(B[1]) + b * 1.6), fov, roll, blende, scharf, st, wucht=wucht)
def atme(M, x, y, d, T, A=RUHE, z=0.0): q = math.sin(T * 2.2); M.pose(x, y, z, d, 0, misch(A, {'brust': (A.get('brust', (0, 0, 0))[0] + .06, 0, 0), 'kiefer': (A.get('kiefer', (0, 0, 0))[0] + .08, 0, 0)}, .5 + .5 * q))
def hundz(M): return -1.6 * M.gr
def mon(M, b='kopf', p=(0, -1.0, 8.8)): return Vector(M.ort(b, p))
def schwarz(M):
    """nur noch ein Schatten: alles pechschwarz"""
    m = stoff('nurschatten', '#000000', rau=1)
    for o in [M.o] + M.netze:
        for q in o.material_slots: q.link = 'OBJECT'; q.material = m
def zwischen(cam, a, b, q=.5):
    """Blickpunkt so, dass a und b beide im Bild sind"""
    c = Vector(cam); u = (Vector(a) - c).normalized(); v = (Vector(b) - c).normalized(); return c + (u * (1 - q) + v * q).normalized() * 10
def ringe(D, F, v=1):
    """eiserner Ring um ein Handgelenk (Kette 2 hängt daran)"""
    o = D.get('ring2')
    if o is None:
        N = Netz('ring2'); m = eisenst('#34343c'); N.add(rohr([(math.cos(a) * .67, math.sin(a) * .67, 0) for a in np.linspace(0, 6.2832, 25)], .13, 10), m); N.add(rohr([(math.cos(a) * .67, math.sin(a) * .67, .2) for a in np.linspace(0, 6.2832, 25)], .13, 10), m); o = D['ring2'] = N.fertig(D['k2'])
    A = F.armL if v > 0 else F.armR; bpy.context.view_layer.update(); o.matrix_world = A.matrix_world @ Matrix.Translation((0, 0, -.78))
def finster(D, st=.30): welt(D, st); D['sonne'].data.energy = .5; D['kalt'].data.energy = 2.6; D['glut'].data.energy = 0; [zeig(o, False) for o in D['fl']]; [setattr(f.data, 'energy', 0) for f in D['fackeln']]
ORTE.update(r=ring, k=keller, f=ebene)
