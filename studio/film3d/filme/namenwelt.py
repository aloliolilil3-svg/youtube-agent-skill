"""Welt für „As Big as Your NAME“ (552): enge Königsstadt bei Nacht (Ort s) und der riesige Küchentisch mit der Teetasse (Ort t). Wer viele kennt, ist riesig – wer keinen kennt, passt in eine Tasse."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.kettenwelt import *; from bauten import haus, holz; from namenlos import *; from filme.letztwelt import nacht_licht, haeuser, Rauch, FEST, rauchst
import random as _r
ORTE.clear()
# ------------------------------------------------ Besetzung
def pip(name='pip'): return Held(name, '#efc7a6', ('bob', '#17151c', '#34303c'), dict(iris='#e0a020', gross=1.25, narben=[(16, 64, 30, 78, 'schmutz')]), dict(art='held', c='#2c5a50', c2='#c8b48c', hose='#4a3a30', arm='aermel', ca='#c8b48c', extra=['kragen', 'schoss']), gr=.86, saat=61)
def june(): return Held('june', '#efc7a6', ('lang', '#17151c', '#34303c'), dict(iris='#4a90a0', wimpern=1, gross=1.05), dict(art='rin', c='#5a3a5e', c2='#d8ccb8', arm='aermel', ca='#d8ccb8', schaerpe='#2a2440', hose='#2a2630'), saat=63)
def rosa(): return Held('rosa', '#efc7a6', ('lang', '#111018', '#2a2834'), dict(iris='#e0a020', wimpern=1, gross=1.0), dict(art='rin', c='#7a2430', c2='#e0d2b8', arm='aermel', ca='#e0d2b8', schaerpe='#c01420', hose='#2a1a20', extra=['kragen']), gr=1.05, saat=65)
def koenig():
    F = Held('koenig', '#d0a080', ('zurueck', '#d8d2c4', '#a8a094'), dict(iris='#7ab0d8', brauen=1.5, ringe=1, stoppel=1), dict(art='general', c='#a59c88', wappen='#d9a030', arm='platten', knie='platte', metall='#e0aa3a', hose='#1c1e30', extra=['schulter', ('fell', '#e8e2d6'), ('umhang', '#20285e')]), gr=1.0, saat=67)
    g = stoff('kronengold', '#e0a22c', '#8a5412', rau=.24, metall=.92, skala=2, menge=.6, beule=.2, bskala=12); e = stoff('kronenstein', '#2050d0', '#0a1a60', rau=.08, lack=1); N = Netz('krone'); n = 9; N.add(dreh([(.80, 1.02), (.86, 1.02), (.88, 1.30), (.81, 1.30), (.80, 1.02)], 40), g)
    for i in range(n):
        a = TAU * i / n - PI / 2; h = .95 if i % 2 == 0 else .58; p = lambda r, z, d: (r * math.cos(a + d), r * math.sin(a + d), z); N.add(rohr([p(.845, 1.24, 0), p(.90, 1.24 + h * .5, 0), p(1.02, 1.24 + h, 0)], [.19, .12, .012], 6), g); N.add(kugel(.07, .07, .09, 12), e, p(.89, 1.18, 0)); N.add(kugel(.055, .055, .055, 10), g, p(1.02, 1.24 + h, 0))
    for P in (F.beinL, F.beinR):  # Eisensohle mit Nägeln (man sieht sie von unten)
        M = Netz('nagelsohle'); le = stoff('sohlleder', '#3a2416', '#170d08', rau=.75, skala=3, menge=.8, beule=.7, bskala=9); ei = eisenst('#6a6c74'); M.k(le, .94, 1.20, .05, 0, -.12, -2.01, .02); M.k(ei, .98, .34, .09, 0, .36, -2.03, .03); M.k(ei, .98, .22, .09, 0, -.66, -2.03, .03); [M.add(kugel(.055, .055, .05, 10), ei, (x, y, -2.04)) for y in (-.42, -.22, -.02, .13) for x in (-.36, -.12, .12, .36)]; M.fertig(P, winkel=40, gewicht=False)
    F.krone = N.fertig(F.kopf, winkel=45, gewicht=False); return F
def gross(F, k): F.w.scale = (F.gr * k,) * 3; return F
def baum(o): return [o] + [q for c in o.children for q in baum(c)]
def durchsichtig(F):
    """gibt allen Stoffen der Figur einen Regler: 0 = fest, 1 = unsichtbar"""
    W = []; neu = {}
    for o in baum(F.w):
        if o.type != 'MESH': continue
        for sl in o.material_slots:
            m = sl.material
            if m is None: continue
            if m.name not in neu:
                q = m.copy(); neu[m.name] = q; t = q.node_tree; aus = next(n for n in t.nodes if n.type == 'OUTPUT_MATERIAL' and n.inputs[0].links); s0 = aus.inputs[0].links[0].from_socket; mi = t.nodes.new('ShaderNodeMixShader'); tr = t.nodes.new('ShaderNodeBsdfTransparent'); t.links.new(s0, mi.inputs[1]); t.links.new(tr.outputs[0], mi.inputs[2]); t.links.new(mi.outputs[0], aus.inputs[0]); mi.inputs[0].default_value = 0; W.append(mi.inputs[0])
            sl.link = 'OBJECT'; sl.material = neu[m.name]
    def setze(q): [setattr(w, 'default_value', q) for w in W]
    return setze
# ------------------------------------------------ Bausteine
def ringst(c='#ffd070', st=9):
    k = 'schallring' + c
    if k in STOFFE: return STOFFE[k]
    m = bpy.data.materials.new(k); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); mi = K.neu('ShaderNodeMixShader', {0: .55}); K.l.new(K.neu('ShaderNodeBsdfTransparent').outputs[0], mi.inputs[1]); K.l.new(K.neu('ShaderNodeEmission', {'Color': rgb(c), 'Strength': st}).outputs[0], mi.inputs[2]); K.l.new(mi.outputs[0], aus.inputs[0]); STOFFE[k] = m; return m
class Schall:
    """leuchtende Ringe: ein ausgesprochener Name"""
    def __init__(s, c='#ffd070', n=3): s.w = punkt('schall' + c); s.O = []; [(lambda N: (N.add(rohr([(math.cos(a), math.sin(a), 0) for a in np.linspace(0, TAU, 73)[:-1]], .022, 6, False), ringst(c)), s.O.append(N.fertig(s.w, gewicht=False))))(Netz('sr')) for _ in range(n)]; [setattr(o, 'visible_shadow', False) for o in s.O]
    def pose(s, p, t, st=1.0, rot=(0, 0, 0)):
        s.w.location = p; s.w.rotation_euler = rot
        for i, o in enumerate(s.O): u = t - .16 * i; o.hide_render = bool(u < 0 or u > .9); r = st * (.15 + 1.0 * (1 - math.exp(-3.4 * max(u, 0)))); o.scale = (r, r, st * max(.05, 1 - u))
def tasse(name='tasse', kaputt=False, unter=True):
    """riesige Teetasse mit rotem Band am Henkel, Untertasse, Bettzeug darin. Ursprung = Tischmitte unten"""
    P = punkt(name); po = stoff('porzellan', '#e8e4da', '#b8b0a4', rau=.16, skala=1.2, menge=.3, lack=1, beule=.03); bl = stoff('porzblau', '#24408a', rau=.2, lack=1); go = stoff('porzgold', '#d0962c', rau=.25, metall=.9); rb = stoff('rotband', '#c01420', '#6a0810', rau=.55, skala=4, beule=.3, bskala=20)
    N = Netz(name)
    if unter: N.add(dreh([(0, .10), (2.6, .10), (4.6, .55), (4.75, .62), (4.6, .70), (2.6, .28), (0, .26)], 64), po)
    if not kaputt:
        N.add(dreh([(0, .30), (1.5, .30), (1.55, .55), (2.3, 1.1), (3.0, 2.4), (3.25, 4.4), (3.32, 4.5), (3.18, 4.52), (3.06, 4.4), (2.8, 2.5), (2.1, 1.35), (0, .95)], 72), po); N.add(dreh([(3.262, 4.05), (3.275, 4.05), (3.29, 4.25), (3.27, 4.25)], 72), go); N.add(rohr([(3.0, 0, 3.7), (4.0, 0, 3.95), (4.7, 0, 3.4), (4.6, 0, 2.5), (3.9, 0, 1.95), (2.85, 0, 1.9)], [.26, .24, .23, .23, .24, .27], 14), po)
        for i in range(14): a = TAU * i / 14; N.add(kugel(.20, .06, .32, 12), bl, (3.03 * math.cos(a), 3.03 * math.sin(a), 2.9), (0, .16, a + PI / 2)); N.add(kugel(.09, .05, .09, 10), go, (3.12 * math.cos(a + .22), 3.12 * math.sin(a + .22), 3.35), (0, 0, a + .22 + PI / 2))
        [N.add(rohr([(4.68 + .30 * math.cos(a), .30 * math.sin(a), 3.0 + dz) for a in np.linspace(0, TAU, 19)[:-1]], .085, 8, False), rb) for dz in (-.10, .06)]; [N.add(kugel(.34, .10, .20, 14), rb, (4.70 + v * .30, -.36, 3.0), (0, v * .45, 0)) for v in (-1, 1)]; [N.add(rohr([(4.70, -.38, 2.95), (4.70 + v * .30, -.48, 2.4), (4.70 + v * .20, -.42, 1.7)], [.11, .15, .07], 8), rb) for v in (-1, 1)]
        d = tuchst_('#8a6a3a'); unter and N.add(kugel(2.75, 2.7, .55, 30), d, (0, 0, 3.35)); unter and N.add(kugel(1.0, .75, .40, 20), tuchst_('#d8d0c0'), (-1.35, .8, 3.85), (0, 0, .4))
    else:
        R = _r.Random(3)
        for i in range(15): a = TAU * i / 15 + R.uniform(-.15, .15); r = R.uniform(1.0, 5.4); b, h = R.uniform(.5, 1.4), R.uniform(.5, 1.5); N.add(prisma([(-b, 0), (-b * .3, h), (b * .5, h * .7), (b, .1), (b * .2, -.35 * h)], .20), po if i % 3 else bl, (r * math.cos(a), r * math.sin(a), .45 + R.uniform(0, .4)), (R.uniform(-1.4, 1.4), R.uniform(-.6, .6), R.uniform(0, 6)))
        N.add(rohr([(4.9, -1.2, .4), (5.9, -1.0, .45), (6.3, -.2, .45), (5.8, .6, .45)], [.26, .24, .23, .24], 14), po); [N.add(rohr([(6.0, -.7, .5), (6.0 + .5 * v, -1.5, .3), (5.9 + .8 * v, -2.1, .22)], [.12, .15, .07], 8), rb) for v in (-1, 1)]
    N.fertig(P, winkel=50, gewicht=False); return P
def tuchst_(c): return stoff('bettzeug' + c, c, klar(c, .6), rau=.95, skala=2, menge=.6, beule=.4, bskala=9)
def schilder(): return None
# ------------------------------------------------ Ort s: die Stadt
def stadt():
    himmel('tiefblau', .12); D = nacht_licht(1.15); N = Netz('erde'); N.k(stoff('erde', '#22242a', '#0e1016', rau=.95, skala=.8, beule=.8, bskala=4), 700, 700, 1, 0, 0, -.53); N.fertig(); pflaster(-9, 9, -22, 44, .95, '#625e62'); A = haeuser('#ffa838'); H = punkt('haeuser'); D['haeuser'] = H; R = _r.Random(9)
    for v in (-1, 1):
        for k in range(8): q = klon(A[(k + (v > 0)) % 3], H); q.location = (v * (12.6 + R.uniform(-.4, .5)), -17 + 9.6 * k, 0); q.rotation_euler = (0, 0, -v * PI / 2 + R.uniform(-.05, .05))
    for k in range(46):
        x, y = R.uniform(-90, 90), R.uniform(-30, 120)
        if abs(x) < 25 and y < 66: continue
        if abs(x) < 16: continue
        q = klon(A[k % 3], H); q.location = (x, y, 0); q.rotation_euler = (0, 0, R.uniform(-.6, .6) - (PI / 2 if x > 0 else -PI / 2) * (abs(x) > 30))
    [setattr(a, 'location', (0, 0, -80)) for a in A]; M = mauerst('#565064', 'mauers'); da = stoff('dachs2', '#2a3a5a', '#121a2c', rau=.5, skala=2, beule=.5, bskala=6); li = leuchte('fensters', '#ffb040', 2.6); N = Netz('burg'); B0 = 74
    [turm(N, x, y, r, h, M, da if i != 2 else None, li, saat=i + 2) for i, (x, y, r, h) in enumerate(((-15, B0, 4, 30), (15, B0, 4, 30), (0, B0 + 12, 6, 34), (-25, B0 + 14, 3.6, 38), (25, B0 + 14, 3.6, 38)))]; mauer(N, -26, 26, B0 + 2, 18, M); N.fertig(winkel=45)
    P = punkt('dach'); N = Netz('dachk'); N.add(dreh([(7.9, 0), (8.3, -.4), (6.6, 3.2), (3.4, 9.5), (.9, 16.5), (0, 18.5)], 32), da); N.add(kugel(.7, .7, .9, 14), stoff('kronengold', '#e0a22c', '#8a5412', rau=.24, metall=.92), (0, 0, 18.8)); N.fertig(P, winkel=40, gewicht=False); D['dach'] = P; D['dachort'] = (0, B0 + 12, 34)
    N = Netz('stern'); st = leuchte('sternl', '#dfe8ff', 5); [N.add(kugel(g, g, g, 6), st, (300 * math.cos(b) * math.sin(a), 300 * math.cos(b) * math.cos(a), 300 * math.sin(b))) for a, b, g in ((R.uniform(0, TAU), R.uniform(.12, 1.4), R.uniform(.18, .5)) for _ in range(190))]; N.fertig(gewicht=False).visible_shadow = False
    N = Netz('fk'); D['fackeln'] = [fackel(x, y, 4.6, N, 330, True) for x, y in ((-7.6, -4), (7.6, 1), (-7.6, 12), (7.6, 18))]; D['fl'] = [N.fertig(gewicht=False)]; N = Netz('fass'); hz = holz('#5a3a22'); ei = eisenst('#2a2c33'); [(N.add(dreh([(0, 0), (.80, 0), (1.0, 1.05), (.80, 2.1), (0, 2.1)], 22), hz, (x, y, 0)), [N.add(dreh([(r0, z), (r0 + .06, z), (r0 + .06, z + .16), (r0, z + .16)], 22), ei, (x, y, 0)) for r0, z in ((.90, .35), (.92, 1.55))]) for x, y in ((6.4, -5.2), (6.9, -3.2), (-6.6, 5))]; N.fertig(winkel=40)
    # Wolkendecke für den Blick von oben
    W = punkt('wolken'); wm = rauchst('#8a96b8')
    for i in range(70): N = Netz('wk'); N.add(kugel(1, 1, .5, 18), wm); o = N.fertig(W, gewicht=False, winkel=80); a = R.uniform(0, TAU); r = R.uniform(9, 90); o.location = (r * math.cos(a), r * math.sin(a), R.uniform(-2, 2)); g = R.uniform(7, 15); o.scale = (g, g, g * .8); o.visible_shadow = False
    D['wolken'] = W; D.update(pip=pip(), june=june(), rosa=rosa(), koenig=koenig(), held=legende()); D['geist'] = durchsichtig(D['rosa']); V = [volk(i) for i in range(4)]; D['V'] = V; D['V0'] = V[0]; D['wa'] = [wache()]; D['mon'] = namenlos('mon', 1.0); D['ml'] = birne((0, 0, -50), 0, '#bcd0ff', 2.0); D['fuell'] = birne((0, 0, -50), 0, '#ffc890', 2.5); D['br'] = Brocken(60, 2); D['br_'] = D['br'].w; D['br2'] = Brocken(50, 5, stoff('schwarzfetzen', '#08080c', '#1c1e2c', rau=.4, lack=.5)); D['br2_'] = D['br2'].w; D['sr'] = Schall(); D['sr_'] = D['sr'].w; D['sr2'] = Schall('#ff3020', 3); D['sr2_'] = D['sr2'].w
    D['menge'] = punkt('menge')  # Menge auf der Straße, schreit
    for i, F in enumerate(V): F.pose(0, 0, kopf=(-.22, 0, .1 * (-1) ** i), aL=(1.7, .3), aR=(1.8, .3)); F.gesichtsbild(('schrei', 'schock', 'schrei', 'angst')[i], (.1, .5)); schar(F, [(-6 + ((k * 4 + i) % 5) * 3.0, ((k * 4 + i) // 5) * 2.8, .1) for k in range(6)], D['menge'], i + 6, .35); weg(F)
    D['stumm'] = punkt('stumm')  # stumme Menge, Kopf gesenkt
    for i, F in enumerate(V): F.pose(0, 0, kopf=(.30, 0, 0), aL=(.05, .08), aR=(.05, .08)); F.gesichtsbild('traurig', (0, .3)); schar(F, [(-6 + ((k * 4 + i) % 5) * 3.0, ((k * 4 + i) // 5) * 2.8, 0) for k in range(6)], D['stumm'], i + 2, .25); weg(F)
    F = D['wa'][0]; D['heer'] = punkt('heer'); F.pose(0, 0, aL=(.1, .1), aR=(1.2, .1)); F.gesichtsbild('wut', (0, 0)); schar(F, [(-6.5 + (k % 6) * 2.6, (k // 6) * 2.8, 0) for k in range(30)], D['heer'], 4, .06); weg(F)
    D['schar0'] = [(o, o.rotation_euler.copy()) for k in ('menge', 'stumm', 'heer') for o in D[k].children]
    def reset2(): [setattr(o, 'rotation_euler', e) for o, e in D['schar0']]; [setattr(F.w, 'scale', (F.gr,) * 3) for F in [D['pip'], D['june'], D['rosa'], D['koenig'], D['held'], D['wa'][0]] + V]; D['geist'](0.0); D['dach'].location = D['dachort']; D['dach'].rotation_euler = (0, 0, 0); [(setattr(D[k], 'location', (0, 0, 0)), setattr(D[k], 'rotation_euler', (0, 0, 0)), setattr(D[k], 'scale', (1, 1, 1))) for k in ('menge', 'stumm', 'heer', 'wolken')]; D['mon'].w.scale = (1, 1, 1)
    D['basis'] = D['fl'] + [D['dach']]; D['dinge'] = [D[k] for k in ('pip', 'june', 'rosa', 'koenig', 'held', 'mon', 'br_', 'br2_', 'sr_', 'sr2_', 'menge', 'stumm', 'heer', 'wolken')] + V + D['wa']; lichter(D); r0 = D['reset']
    def reset(): r0(); reset2()
    D['reset'] = reset; return D
def monster(D, x, y, gr, T, w=None, q=1.0, dreh_=0.0, watt=None, z=0.0, kipp=0.0):
    """das Namenlose in Größe gr (1 = 10 hoch)"""
    s = D['mon']; s.pose(x, y, z, dreh_, kipp, w or RUHE); s.w.scale = (gr,) * 3; schreien(s, T, q); p = s.ort('kopf', (0, -3.4, 8.2)); D['ml'].location = tuple(p); D['ml'].data.energy = (320 * gr * gr) if watt is None else watt; return s
def fuell(D, p, watt, c=(1, .78, .56)): D['fuell'].location = p; D['fuell'].data.energy = watt; D['fuell'].data.color = c
# ------------------------------------------------ Ort t: der Küchentisch
def tisch():
    himmel('nacht', .10); D = dict(sonne=sonne(1.6, '#7fa8ff', (6, 12, 10), 1.0), kerzl=birne((-7.5, 3.0, 6.2), 5200, '#ffa04a', .8), kalt=flaechenlicht((14, 20, 16), (0, 0, 3), 8, 2600, '#6a94ff'), vorn=flaechenlicht((0, -300, 5), (0, -290, 5), 2.4, 1, '#ffd8a8'), asche=Asche(90, .35), _ao=1); h = holz('#6a4426', 'x'); N = Netz('tisch'); [N.k(h, 60, 5.6, .8, 0, -14 + 5.7 * i, -.42, .10) for i in range(7)]; N.fertig(winkel=40)
    N = Netz('wand'); st = stoff('lehm', '#5a4a40', '#33261f', rau=.95, skala=.3, menge=.8, beule=.6, bskala=2); N.k(st, 50, 1, 26, -35, 34, 12, .1); N.k(st, 50, 1, 26, 35, 34, 12, .1); N.k(st, 24, 1, 8, 0, 34, 3, .1); N.k(st, 24, 1, 20, 0, 34, 38, .1); b = holz('#2e1c12'); [N.k(b, *q, .1) for q in ((26, 1.6, 1.4, 0, 33.6, 7), (26, 1.6, 1.4, 0, 33.6, 28), (1.4, 1.6, 21, -12.3, 33.6, 17.5), (1.4, 1.6, 21, 12.3, 33.6, 17.5), (.8, .8, 21, 0, 33.8, 17.5), (24, .8, .8, 0, 33.8, 18))]; N.fertig(winkel=40)
    P = punkt('kerze'); N = Netz('kz'); wx = stoff('wachs2', '#e8d8b4', '#b89a64', rau=.42, skala=1.0, menge=.5, beule=.3, bskala=3, lack=.35); N.add(dreh([(0, .1), (2.2, .1), (2.5, .5), (2.3, .6), (1.2, .35), (0, .35)], 40), eisenst('#4a3a24')); N.add(dreh([(1.05, .3), (1.0, 3.6), (1.08, 3.75), (.8, 3.8), (.3, 3.55), (0, 3.5)], 36), wx); [N.add(rohr([(1.0 * math.cos(a), 1.0 * math.sin(a), 3.6), (1.08 * math.cos(a), 1.08 * math.sin(a), 3.6 - l * .5), (1.05 * math.cos(a), 1.05 * math.sin(a), 3.6 - l)], [.10, .15, .18], 8), wx) for a, l in ((.3, 1.2), (1.5, 2.1), (2.8, .9), (4.0, 1.8), (5.2, 1.3))]; N.add(rohr([(0, 0, 3.4), (.05, 0, 4.0)], .07, 8), stoff('docht', '#0c0806', rau=1)); N.fertig(P, winkel=50)
    P.location = (-7.5, 4.5, 0); N = Netz('kf'); [N.add(dreh([(0, 0), (.30 * s, .22 * s), (.34 * s, .55 * s), (.2 * s, 1.15 * s), (0, 1.9 * s)], 16), leuchte(m, c, st_), (0, 0, dz)) for m, c, st_, s, dz in (('kfl1', '#ff7a14', 7, 1.0, 0), ('kfl2', '#ffc040', 14, .68, .10), ('kfl3', '#fff4c8', 26, .38, .16))]; o = N.fertig(P, gewicht=False); o.location = (.05, 0, 3.9); o.visible_shadow = False; D['kfo'] = o; D['kerze'] = P
    N = Netz('dinge'); N.add(rohr([(7.5, -3, .30), (11, 1.5, .30), (14, 5.5, .42)], [.20, .26, .40], 12), eisenst('#8a8478')); N.add(kugel(1.7, 2.3, .35, 24), eisenst('#8a8478'), (6.4, -4.6, .36), (0, .05, -.75)); br = stoff('brot', '#a8662c', '#6a3816', rau=.8, skala=2, beule=.6, bskala=5); N.add(kugel(3.4, 2.4, 1.9, 30), br, (13, 11, 1.6), (0, 0, .3)); [N.add(kugel(g, g, g * .8, 10), br, (x, y, .2)) for x, y, g in ((3.6, -5.6, .22), (4.4, -6.2, .15), (-4.8, -4.4, .2), (-3.9, -6.6, .12))]; N.fertig(winkel=60)
    N = Netz('stern'); R = _r.Random(3); ss = leuchte('sternl', '#dfe8ff', 5); [N.add(kugel(g, g, g, 6), ss, (R.uniform(-60, 60), 130, R.uniform(0, 70))) for g in (R.uniform(.12, .35) for _ in range(70))]; N.fertig(gewicht=False).visible_shadow = False
    D['tasse'] = tasse(); D['scherben'] = tasse('scherben', True); D['haube'] = tasse('haube', False, False); D.update(pip=pip(), june=june(), rosa=rosa(), koenig=koenig()); D['geist'] = durchsichtig(D['pip']); D['sr'] = Schall(); D['sr_'] = D['sr'].w; D['br'] = Brocken(50, 3, stoff('porzellan', '#e8e4da', '#b8b0a4', rau=.16)); D['br_'] = D['br'].w
    def reset2(): [setattr(F.w, 'scale', (F.gr,) * 3) for F in (D['pip'], D['june'], D['rosa'], D['koenig'])]; D['geist'](0.0); D['tasse'].location = (0, 0, 0); D['tasse'].rotation_euler = (0, 0, 0); D['tasse'].scale = (1, 1, 1)
    D['basis'] = [D['kfo']]; D['dinge'] = [D[k] for k in ('pip', 'june', 'rosa', 'koenig', 'tasse', 'scherben', 'haube', 'sr_', 'br_')]; lichter(D); r0 = D['reset']
    def reset(): r0(); reset2()
    D['reset'] = reset; return D
def flacker(D, T, st=1.0): f = 1 + .10 * math.sin(T * 11) + .06 * math.sin(T * 17 + 1); D['kerzl'].data.energy = 5200 * f * st; D['kfo'].scale = (st ** .3, st ** .3, f * st ** .3); D['kfo'].rotation_euler = (.05 * math.sin(T * 5), .07 * math.sin(T * 6), 0)
ORTE.update(s=stadt, t=tisch)
