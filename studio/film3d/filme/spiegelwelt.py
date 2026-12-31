"""Welt für „Never Blink“ (566): Regenstadt mit einem riesigen Spiegel. Wer zuerst blinzelt, bleibt drin.
Orte: s = Platz mit Spiegel im Regen, h = Halle der Spiegel (schwarzes Wasser, Sterne), d = derselbe Platz am Morgen.
Marn (die Heldin) hängt unter einem gespiegelten Punkt: alles an ihr ist seitenverkehrt (Narbe, Schwerthand). Sie selbst ist das Spiegelbild. Ihre Haltungen schreibt man wie für „Glas“; x und Drehung gelten gespiegelt.
Der Wächter hat nirgends ein Spiegelbild (visible_glossy aus), schon in Teil 1."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.kettenwelt import *; from bauten import haus, holz; from held import tuch; from duell import *; import bestie as BE, festung, mund, random as _r
from filme.risswelt import WACH, AUS, HIEB, Wetter, einmal, ruck, gewitter, angriff
from filme.dominowelt import gebacken
ORTE.clear(); HP = PI / 2; MINZ = '#5dffd6'
mund.MUND.wer = dict(marn='marn', glas='glas', orlo='orlo', waechter='waechter')
# ------------------------------------------------ Figuren
def gespiegelt(F):
    P = punkt('sp_' + F.name); P.scale = (-1, 1, 1); F.w.parent = P; return F
def schwert2(F, c='#dfeaf2'):
    """langes schmales Schwert mit eckiger Glasscheibe als Stichblatt; zeigt nach -Y"""
    W = punkt('schwert', F.armR, (0, -.05, -1.50)); W['beweglich'] = 1; N = Netz('schwert'); g = tuch('#1b2434'); e = eisenst('#aeb6c2', .26); k = stoff('klinge5', c, '#93a8ba', rau=.08, metall=.95, skala=2, menge=.3, lack=.7); m = leuchte('minzst', MINZ, 3.0)
    N.add(rohr([(0, .85, 0), (0, -.55, 0)], .085, 10), g); [N.add(rohr([(0, y, 0), (0, y - .10, 0)], .11, 10), e) for y in (.85, .45, .05, -.35)]; N.k(e, .62, .10, .62, 0, -.62, 0, .03, (0, PI / 4, 0)); N.k(m, .20, .13, .20, 0, -.62, 0, .02, (0, PI / 4, 0))
    U = [(-.68, -.17), (-3.9, -.15), (-4.5, .16), (-3.8, .15), (-.68, .15)]; n = len(U); V = [(v * .04, y, z * .55) for v in (-1, 1) for y, z in U] + [(0, y, z) for y, z in U]
    F_ = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [q for i in range(n) for q in ((i, 2 * n + i, 2 * n + (i + 1) % n, (i + 1) % n), (n + (i + 1) % n, 2 * n + (i + 1) % n, 2 * n + i, n + i))]; N.add((np.array(V, float), F_), k, glatt=False); N.fertig(W, gewicht=False); W.scale = (.88,) * 3; F.waffe = W; return W
def _marn(name): return Held(name, '#efd0b6', ('bob', '#7a2414', '#e0703a'), dict(iris='#f0b040', wimpern=1, gross=1.12, braue='#5a1a10', narben=[(66, 28, 79, 73, 'narbe')]), dict(art='rin', c='#26344e', c2='#d8d0c0', schaerpe='#d8cfb8', metall='#aab4c0', arm='aermel', ca='#26344e', hose='#1d2230', extra=['schoss', ('kragen', '#c9c0ac')]), saat=131)
def _platte(F):
    """eine einzige Schulterplatte (auf der Schwertseite): daran sieht man, wer gespiegelt ist"""
    N = Netz('platte5'); e = eisenst('#566070', .50); [N.k(e, 1.14 - .06 * i, 1.16, .44, -.04, 0, .42 - .36 * i, .12, (0, .14 + .05 * i, 0)) for i in range(3)]; N.k(leuchte('minzst', MINZ, 3.0), .10, .30, .30, -.62, 0, .30, .03); return N.fertig(F.armR, gewicht=False, winkel=50)
def marn(name='marn'): F = _marn(name); _platte(F); schwert2(F); return F
def orlo(name='orlo'): return Held(name, '#efd0b6', ('kurz', '#7a2414', '#e0703a'), dict(iris='#f0b040', gross=1.22, braue='#5a1a10'), dict(art='volk', c='#4a5a48', c2='#c8bda4', arm='aermel', ca='#c8bda4', hose='#2a2c34', armband=0), gr=.80, saat=133)
def mann(name='mann5'): return Held(name, '#d8a888', ('zurueck', '#4a3424', None), dict(iris='#6a5a4a', stoppel=1, brauen=1.2), dict(art='volk', c='#6a3a34', c2='#c0b8a4', arm='aermel', ca='#c0b8a4', hose='#2a2a32', armband=0), saat=135)
def splitterkranz(F):
    """Kranz aus stehenden Spiegelscherben um den Kopf"""
    N = Netz('kranz'); k = stoff('scherbe5', '#cfe8ea', '#7fa8b0', rau=.05, metall=.95, lack=.6); R = _r.Random(3)
    for i in range(11): a = (i - 5) * .33; h = 1.95 - .17 * abs(i - 5) + R.uniform(-.1, .1); x, y = .74 * math.sin(a), .10 + .62 * math.cos(a) * .55; N.add(prisma([(-.17, 0), (.17, 0), (.21, h * .55), (.02, h), (-.17, h * .7)], .05), k, (x, y, .82), (0, a * .42, -a * .6), glatt=False)
    N.k(eisenst('#1c2026', .4), 1.36, 1.30, .14, 0, .02, 1.02, .05); return N.fertig(F.kopf, gewicht=False, winkel=30)
def waechter():
    F = Held('waechter', '#c4ccd0', ('zurueck', '#e4ecee', '#8fa4a8'), dict(iris=MINZ, brauen=.4, ringe=1, gross=1.20, braue='#8f9a9e'), dict(art='general', c='#14181f', wappen='#8fb8b4', arm='platten', knie='platte', metall='#8fb8b4', hose='#101318', stiefel='#0c0e12', extra=[('schulter', '#1c222b'), ('umhang', '#0f1319'), ('kragen', '#1c222b')]), gr=1.36, saat=137); splitterkranz(F); return F
def ohne_spiegelbild(F): [setattr(o, 'visible_glossy', False) for o in F.w.children_recursive]
def glasklinge(F, arm, name):
    """große Scherbe als Klinge in der Hand des Wächters"""
    W = punkt(name, arm, (0, -.05, -1.45)); W['beweglich'] = 1; N = Netz('gkl'); k = stoff('scherbe5', '#cfe8ea', '#7fa8b0', rau=.05, metall=.95, lack=.6); m = leuchte('minzst', MINZ, 3.0); N.add(prisma([(.3, -.10), (-.5, -.24), (-2.2, -.34), (-3.7, .12), (-1.9, .26), (-.4, .18)], .07), k, (0, 0, 0), (0, 0, HP), glatt=False); N.add(prisma([(-.6, -.05), (-3.0, .02), (-.6, .05)], .09), m, (0, 0, 0), (0, 0, HP), glatt=False); N.fertig(W, gewicht=False, winkel=30); return W
def spiegelgesicht(s, Y=-1.62, Z=8.55):
    """zersprungenes Spiegelgesicht: Scherben statt Haut, schräge Lichtaugen, riesiges Maul mit Glaszähnen"""
    k = stoff('scherbe7', '#a8c4c6', '#4a666c', rau=.16, metall=.85, skala=1.2, menge=.7, lack=.6); dk = stoff('hoehle', '#030203', rau=1); gl = leuchte('glauge', MINZ, 20); z = stoff('glaszahn', '#dcf2ee', '#8fb4b0', rau=.12, lack=.8); N = Netz('gesicht'); P = lambda V, x, y, zz, r, d=.09: N.add(prisma(V, d), k, (x, y, zz), r, glatt=False)
    N.add(kugel(.80, .42, .80, 20), dk, (0, Y + .30, Z + .50)); P([(-.16, -.45), (.14, -.50), (.30, .45), (.02, .72), (-.26, .40)], 0, Y - .20, Z + 1.10, (-.25, 0, 0))
    for v in (-1, 1):
        q = lambda V: [(v * x, zz) for x, zz in V][::v]; P(q([(-.36, -.24), (.40, .10), (.42, .46), (-.02, .56), (-.38, .20)]), v * .52, Y - .14, Z + 1.02, (-.12, 0, v * .38)); P(q([(-.10, -.34), (.36, -.22), (.34, .52), (.10, .42), (-.22, -.02)]), v * .62, Y - .08, Z + .28, (.10, 0, v * .55)); P(q([(-.30, -.10), (.06, -.26), (.14, .10), (-.16, .22)]), v * .30, Y - .24, Z + .22, (.1, 0, v * .15)); P(q([(-.12, -.3), (.18, -.2), (.2, .5), (-.1, .35)]), v * .86, Y + .30, Z + .75, (0, 0, v * 1.1))
        N.add(kugel(.27, .08, .115, 18), gl, (v * .40, Y - .16, Z + .68), (0, v * -.42, v * .25)); N.add(rohr([(v * .40, Y - .28, Z + 1.15), (v * .52, Y - .26, Z + .5), (v * .42, Y - .30, Z - .02)], [.012, .035, .010], 6), gl)
    BE.gebiss(N, z, Y + .22, Z + .02, .56, .62, 11, .50); s.teil('kopf', N, 30); N = Netz('unter5'); BE.gebiss(N, z, Y + .34, Z - .50, .50, .60, 9, .46, -1); [N.add(prisma([(-.30, -.16), (.26, -.24), (.34, .10), (-.26, .16)], .09), k, (v * .30, Y - .12, Z - .62), (.25, 0, v * .45), glatt=False) for v in (-1, 1)]; s.teil('kiefer', N, 30)
def biest():
    """was im Spiegel wohnt: bleiches langes Tier mit gesprungener Glashaut (das wahre Gesicht des Wächters)"""
    b = BE._kopfform(BE.mensch(schulter=2.2, brust=1.25, arm=1.45, bauch=.75, mager=.55, hals=.45), -.95, 8.55); s = BE.Bestie('biest', b, BE.hautmonster('glashaut', '#0c161a', '#37505a', MINZ, 6.0, risse=.34, rau=.22, rissgr=1.1, ohne=8.3), .08, 2.3); spiegelgesicht(s); k = stoff('scherbe5', '#cfe8ea', '#7fa8b0', rau=.05, metall=.95, lack=.6); R = _r.Random(8)
    N = Netz('kr'); [N.add(prisma([(-.22, 0), (.22, 0), (.20, 1.0), (.0, 2.1 - .22 * abs(i)), (-.2, 1.2)], .10), k, (.40 * i, .1, 9.6 - .10 * abs(i)), (-.25, .16 * i, 0), glatt=False) for i in range(-4, 5)]; s.teil('kopf', N, 30)
    N = Netz('ru'); [N.add(prisma([(-.35, 0), (.35, 0), (.25, 1.6), (0, 2.8)], .14), k, (R.uniform(-1.9, 1.9), 1.0 + R.uniform(0, .3), 6.3 + .55 * i), (-.9, R.uniform(-.5, .5), 0), glatt=False) for i in range(6)]; s.teil('brust', N, 30)
    N = Netz('bp'); k2 = stoff('scherbe6', '#4f7078', '#16262c', rau=.22, metall=.8, skala=1.4, menge=.8, lack=.5); ml = leuchte('minzst', MINZ, 3.0)   # Brust aus vielen Scherben, Licht in den Ritzen
    N.add(kugel(1.75, .55, 1.55, 14), ml, (0, -.62, 6.15)); R3 = _r.Random(12)
    for z in range(5):
        for x in range(6): g = R3.uniform(.42, .62); q = (x - 2.5) * .66 + (.3 if z % 2 else 0); N.add(prisma([(-g, -g * .7), (g * .2, -g), (g, -g * .2), (g * .5, g * .9), (-g * .7, g * .6)], .12), k2, (q, -1.22 + .16 * q * q - .05 * z, 7.35 - .62 * z), (.12, R3.uniform(-.6, .6), q * .35), glatt=False)
    s.teil('brust', N, 30)
    N = Netz('hu'); t = stoff('fetzen5', '#10161a', '#05080a', rau=1, skala=3, menge=.6); [N.k(t, .62, .12, 2.6 + .5 * math.sin(i * 2.3), 1.35 * math.sin(i * .57), -1.05 * math.cos(i * .57), 3.8, .04, (0, 0, -i * .57)) for i in range(11)]; s.teil('huefte', N, 30); return s
# ------------------------------------------------ Spiegel
def panest(name, kl=.80, c='#bff5e8', st=.10):
    """Glas zum Durchschauen: fast klar, am Rand Minze, leichte Schlieren"""
    if name in STOFFE: return STOFFE[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); o = K.neu('ShaderNodeTexCoord').outputs['Object']; n = K.neu('ShaderNodeTexNoise', {'Vector': o, 'Scale': .7, 'Detail': 5.0, 'Distortion': 1.4}).outputs[0]; f = K.neu('ShaderNodeMapRange', {0: n, 1: .52, 2: .72, 3: 1 - kl, 4: 1 - kl + .20}).outputs[0]
    g = K.neu('ShaderNodeMixShader', {0: .35}); K.l.new(K.neu('ShaderNodeEmission', {0: rgb(c), 1: st * 4}).outputs[0], g.inputs[1]); K.l.new(K.neu('ShaderNodeBsdfGlossy', {0: rgb('#e8fff8'), 'Roughness': .03}).outputs[0], g.inputs[2]); mi = K.neu('ShaderNodeMixShader', {0: f}); K.l.new(K.neu('ShaderNodeBsdfTransparent', {0: rgb('#e6fff7')}).outputs[0], mi.inputs[1]); K.l.new(g.outputs[0], mi.inputs[2]); K.l.new(mi.outputs[0], aus.inputs[0]); STOFFE[name] = m; return m
def spiegelst():
    """echter Spiegel, ganz leicht wellig"""
    if 'spiegel5' in STOFFE: return STOFFE['spiegel5']
    m = bpy.data.materials.new('spiegel5'); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); g = K.neu('ShaderNodeBsdfGlossy', {0: rgb('#cfe9e4'), 'Roughness': .015}); K.l.new(g.outputs[0], aus.inputs[0]); STOFFE['spiegel5'] = m; return m
BOG = [(3.6 * math.cos(a), 8.6 + 3.6 * math.sin(a)) for a in np.linspace(0, PI, 15)]
def rahmen(N, b=1.0, h=1.0, e=None, m=None, d=.42):
    """hoher Bogen aus schwarzem Eisen, Dornen außen, Minzlinie innen; Glas von x -3,6 bis 3,6, z 0 bis 12,2 (mal b, h)"""
    e = e or eisenst('#20242c', .42); W = [(x * b, 0, z * h) for x, z in [(3.6, 0)] + BOG + [(-3.6, 0)]]; N.add(rohr(W, d * b, 8), e); N.add(rohr([(x * 1.13, .1, z * 1.02) for x, _, z in W], d * .55 * b, 8), e)
    if m: N.add(rohr([(x * .90, -.10, z * .985) for x, _, z in W], .055 * b, 6), m)
    for i in range(1, len(W) - 1): x, _, z = W[i]; r = Vector((x, 0, z - 8.0 * h)).normalized() if z > 8 * h else Vector((math.copysign(1, x), 0, 0)); N.add(rohr([tuple(np.array((x, 0, z)) + np.array(r) * q * b) for q in (.35, 1.3)], [.20 * b, .01], 6), e)
    [N.k(e, 1.9 * b, 1.6 * b, .8 * b, v * 3.95 * b, 0, .4 * b, .12) for v in (-1, 1)]; [N.k(e, .5 * b, .7 * b, 1.1 * b, v * 3.95 * b, -.1, z * h, .10) for v in (-1, 1) for z in (3.2, 6.0)]
def scheibe(st, b=1.0, h=1.0, eltern=None):
    V = [(x * b, 0, z * h) for x, z in [(3.6, 0)] + BOG + [(-3.6, 0)]]; me = bpy.data.meshes.new('scheibe'); me.from_pydata(V, [], [tuple(range(len(V)))]); me.materials.append(st); o = bpy.data.objects.new('scheibe', me); bpy.context.scene.collection.objects.link(o); o.parent = eltern; o.visible_shadow = False; return o
class Wellen:
    """Ringe laufen über das Glas, wo etwas es berührt"""
    def __init__(s, n=5):
        s.O = []; m = leuchte('wellst', MINZ, 2.6)
        for i in range(n): N = Netz('welle'); N.add(rohr([(math.cos(a), 0, math.sin(a)) for a in np.linspace(0, TAU, 49)[:-1]], .013, 6, False), m); o = N.fertig(gewicht=False, winkel=80); o['beweglich'] = 1; o.visible_shadow = False; s.O.append(o)
    def pose(s, t, wo, L=(0.0,), gr=2.6, dreh=0.0):
        X = [(t - z - .16 * k) for z in L for k in range(3)]; X = [u for u in X if 0 <= u < .85][-len(s.O):]
        for i, o in enumerate(s.O):
            an = i < len(X); zeig_(o, an)
            if an: u = X[i]; r = gr * (1 - (1 - u / .85) ** 2) + .05; o.location = (wo[0], wo[1] - .06, wo[2]); o.rotation_euler = (0, 0, dreh); o.scale = (r, 1, r)
class Scherben:
    """Spiegelscherben fliegen weg; still = in der Luft stehen"""
    def __init__(s, n=80, saat=4):
        R = np.random.default_rng(saat); s.v = np.stack([R.normal(0, 1, n), R.normal(0, 1, n), R.uniform(-.5, 1.3, n)], 1); s.a = np.stack([R.uniform(-3.2, 3.2, n), np.zeros(n), R.uniform(.6, 11, n)], 1); s.r = R.random((n, 3)) * 6; s.O = []; k = stoff('scherbe5', '#cfe8ea', '#7fa8b0', rau=.05, metall=.95, lack=.6); R2 = _r.Random(saat)
        for i in range(n): N = Netz('sch'); g = R2.uniform(.12, .52); N.add(prisma([(-g * .5, -g * .3), (g * .55, -g * R2.uniform(.1, .5)), (g * R2.uniform(.0, .3), g * .8)], .03), k, glatt=False); o = N.fertig(gewicht=False, winkel=20); o['beweglich'] = 1; s.O.append(o)
    def aus(s): [zeig_(o, False) for o in s.O]
    def pose(s, t, wo=(0, 0, 0), richt=(0, -1, 0), st=1.0, punkt_=False, schwer=9.0, lahm=1.0):
        if t < 0: s.aus(); return
        u = t * lahm
        for o, v, a, r in zip(s.O, s.v, s.a, s.r):
            p = np.array(wo, float) + (a if not punkt_ else 0) + (v * 2.4 + np.array(richt, float) * (6 + 3 * abs(v[0]))) * st * u + np.array([0, 0, -schwer * u * u]); zeig_(o, p[2] > .03); o.location = tuple(p); o.rotation_euler = tuple(r + u * 5 * v)
# ------------------------------------------------ Stadt
WORT = ('INN', 'BAKER', 'TEA', 'LAMPS')
def schild5(text, c='#ffc070'):
    """hängendes Leuchtschild; gespiegelt aufgehängt liest es sich verkehrt"""
    W = punkt('schild' + text); W['beweglich'] = 1; b = .62 * len(text) + .9; N = Netz('sch5'); h = holz('#2c2018'); e = eisenst('#22262d'); N.k(h, b, .20, 1.35, 0, 0, 0, .05); [N.k(e, b + .16, .26, .14, 0, 0, z, .03) for z in (-.68, .68)]; [N.add(rohr([(v * b * .36, 0, .7), (v * b * .36, 0, 1.6)], .05, 6), e) for v in (-1, 1)]; N.add(rohr([(-b * .6, 0, 1.6), (b * .6, 0, 1.6)], .09, 8), e); N.fertig(W, gewicht=False, winkel=40); schrift(text, 1.0, leuchte('schildl', c, 3.6), (0, -.14, 0), dicke=.03, font='fett', eltern=W); return W
def platz5(morgen=False):
    RI = (.25, 1, .13)
    if morgen: himmel2('#e8b8a4', '#7a7a9c', 1.0, RI, .22, '#6a8ab8', '#ffc89a')
    else: himmel2('#3c5068', '#0a1119', .78, None, 1.0)
    D = dict(sonne=sonne(6.2 if morgen else 5.2, '#ffd0a4' if morgen else '#9fc4e8', (9, 15, 7) if morgen else (-8, 12, 12), 1.0), kalt=sonne(2.2 if morgen else 1.7, '#8aa8e8' if morgen else '#4f7ec0', (-9, -9, 9), 3.0), vorn=flaechenlicht((0, -300, 5), (0, -290, 5), 2.4, 1, '#ffd8a8'), _ao=1); D['blitz'] = sonne(0, '#dff5ee', (6, 6, 12), .6); R = _r.Random(21)
    N = Netz('boden'); N.k(nassst('nass5', '#262e36', '#0e151b', (3.0, 3.0), pfuetze=.44), 260, 260, 1, 0, 0, -.5); N.fertig(); A = []; li = '#ffb25a'
    for i, (w, h, g, c, da) in enumerate(((8.4, 11.0, 5.0, '#46525c', '#161d26'), (7.6, 14.5, 4.4, '#524f5c', '#1c1c28'), (9.2, 9.6, 6.0, '#3f4a52', '#141a20'))): A.append(haus(300 + 20 * i, 0, w, 8, h, g, c, da, '#14110e', '#1c1612', 0, [(x, z, 1.4, 2.0) for z in np.arange(3.0, h - 1, 3.6) for x in (-2.3, 2.3)], 0, '#201812', licht=li))
    H = punkt('stadt')
    def stell(x, y, d, z=0.0): q = klon(A[R.randrange(3)], H); q.location = (x, y, z); q.rotation_euler = (0, 0, d)
    [stell(x + R.uniform(-.4, .4), 17 + R.uniform(-.8, .8), R.uniform(-.04, .04)) for x in np.arange(-34, 35, 8.8) if abs(x) > 5 or 1]; [stell(v * (15.5 + R.uniform(0, 1)), y, -v * HP) for v in (-1, 1) for y in (-20, -10.6, -1.2, 8.2)]; [stell(x, -34, PI) for x in np.arange(-26, 27, 10.5)]
    M = festung.mauerst('#48525c', 'mau5'); da = stoff('dach5', '#1a222c', '#0b0f15', rau=.5, skala=2, beule=.5, bskala=6); lf = leuchte('fen5', li, 2.8); N = Netz('tuerme'); [turm(N, x, y, r, h, M, da, lf, saat=i + 2, z0=0) for i, (x, y, r, h) in enumerate(((-17, 33, 3.2, 34), (19, 38, 3.6, 40), (2, 52, 4.4, 54), (-34, 46, 3.6, 40), (38, 52, 4, 46)))]; N.fertig(winkel=45); [setattr(a, 'location', (0, 0, -80)) for a in A]
    N = Netz('laternen'); e = eisenst('#22262d'); lg = leuchte('lat5', '#ffb050', 9); D['lat'] = []
    for x, y in ((-9, 7), (9, 7), (-9.5, -9), (9.5, -9)): N.add(rohr([(x, y, 0), (x, y, 5.6)], .11, 10), e); N.k(lg, .5, .5, .8, x, y, 6.1, .06); N.k(e, .8, .8, .16, x, y, 5.62, .04); N.k(e, .8, .8, .2, x, y, 6.6, .05); D['lat'].append(birne((x, y - .7, 6.0), 520, '#ffa040', .3))
    D['fl'] = [N.fertig(gewicht=False, winkel=50)]; return gemeinsam(D, 0.0 if morgen else 1.0, morgen)
def halle():
    """Halle der Spiegel: schwarzes stilles Wasser, Sterne, Hunderte stehende Spiegel, in jedem ein Mensch"""
    RI = (-.30, 1, .24); himmel2('#5a8a90', '#0a1a22', .62, RI, .10, '#06161e', '#1f5a5c'); D = dict(sonne=sonne(5.0, '#9fe8dc', (-6, 13, 9), 1.0), kalt=sonne(1.7, '#4f6ec8', (9, -9, 9), 3.0), vorn=flaechenlicht((0, -300, 5), (0, -290, 5), 2.4, 1, '#ffd8a8'), _ao=1); D['blitz'] = sonne(0, '#dff5ee', (6, 6, 12), .6); D['mond'] = mondscheibe(RI, 230, 19); R = _r.Random(6)
    N = Netz('boden'); N.k(nassst('nass6', '#0b1318', '#05090c', (40, 40), '#0b1318', -1.0), 420, 420, 1, 0, 0, -.5); N.fertig(); N = Netz('sterne'); s2 = leuchte('sternl', '#e8fff8', 3.2); [N.add(kugel(g, g, g, 6), s2, (330 * math.cos(b) * math.sin(a), 330 * math.cos(b) * math.cos(a), 330 * math.sin(b))) for a, b, g in ((R.uniform(0, TAU), R.uniform(.05, 1.45), R.uniform(.18, .5)) for _ in range(260))]; N.fertig(gewicht=False).visible_shadow = False
    N = Netz('rahmenk'); rahmen(N, .62, .72, None, leuchte('minzl', MINZ, 1.6)); ro = N.fertig(gewicht=False, winkel=45); so = scheibe(panest('pane6', .80), .62, .72); D['V'] = V = [volk(i) for i in range(4)]; B = []
    for i, F in enumerate(V):
        for j, (aL, aR, au) in enumerate((((2.0, .10), (1.6, .05), 'schrei'), ((1.55, -.1), (1.85, .05), 'angst'))): F.pose(0, 0, aL=aL, aR=aR, rumpf=(.12, 0, 0), kopf=(-.08, .08 * (-1) ** j, 0), bL=.1, bR=-.1); F.gesichtsbild(au); B.append(gebacken(F))
        F.w.location = (0, 0, -90); [setattr(o, 'hide_render', True) for o in F.w.children_recursive]
    D['wald'] = punkt('wald')
    def stehspiegel(x, y, d, g=1.0, mensch_=True):
        P = punkt('ss', D['wald'], (x, y, 0)); P.rotation_euler = (0, 0, d); P.scale = (g,) * 3; klon(ro, P).location = (0, 0, 0); klon(so, P).location = (0, 0, 0)
        if mensch_: q = B[R.randrange(len(B))].copy(); bpy.context.scene.collection.objects.link(q); q.parent = P; q.location = (0, .95, 0); [klon(c, q) for c in next(b for b in B if b.data == q.data).children]
    for k, (y, n, dx) in enumerate(((13, 6, 7.0), (22, 9, 6.6), (32, 11, 7.0), (44, 13, 7.6), (60, 15, 9.0))): [stehspiegel((i - (n - 1) / 2) * dx + R.uniform(-.7, .7) + (3.5 if k % 2 else 0), y + R.uniform(-1.4, 1.4), R.uniform(-.22, .22), R.uniform(.95, 1.25), k < 4) for i in range(n)]
    [stehspiegel(v * (13.5 + 2.5 * (i % 2)), -12 + 7.5 * i, -v * (HP - .55), 1.0) for v in (-1, 1) for i in range(3)]; ro.location = so.location = (0, 0, -90); D['fl'] = []; D['lat'] = []; return gemeinsam(D, 0.0, True)
def gemeinsam(D, regen, still):
    D['tor'] = T_ = punkt('tor'); T_['beweglich'] = 1; N = Netz('rahmeng'); rahmen(N, 1, 1, None, leuchte('minzl2', MINZ, 2.4)); N.fertig(T_, gewicht=False, winkel=45); D['sp'] = scheibe(spiegelst(), 1, 1, T_); D['gl'] = scheibe(panest('pane5', .94, st=.07), 1, 1, T_); D['mi'] = birne((0, 0, -50), 0, MINZ, .9); D['mi'].visible_camera = False; D['mi'].visible_glossy = False; D['vorn'].visible_glossy = False
    D['marn'] = gespiegelt(marn('marn')); D['glas'] = marn('glas'); D['orlo'] = gespiegelt(orlo('orlo')); D['orlo2'] = orlo('orlo2'); D['mann'] = mann('mann5'); D['mann2'] = gespiegelt(mann('mann6')); D['waechter'] = W = waechter(); D['gkL'] = glasklinge(W, W.armL, 'gkL'); D['gkR'] = glasklinge(W, W.armR, 'gkR'); ohne_spiegelbild(W); D['biest'] = biest(); D['pult'] = [schild5(w) for w in WORT]
    D['stern'] = Stern(); D['funken'] = Funken(34, 3, 2, '#ffe6b0'); D['krone'] = Krone(); D['krone2'] = Krone(40, 8); D['spur'] = Spur(); D['spur2'] = Spur('#c8fff0'); D['wellen'] = Wellen(); D['scherben'] = Scherben(); D['asche'] = Wetter(regen); D['br'] = Brocken(50, 2, stoff('brock5', '#4a565e', '#1a2026', rau=.6, skala=2, beule=.8, bskala=5)); D['br_'] = D['br'].w; D['sand'] = Brocken(110, 5, stoff('sand5', '#c8a870', '#8a6a3c', rau=1, skala=5, menge=.6)); D['sand_'] = D['sand'].w
    D['basis'] = D['fl']; D['dinge'] = [D[q] for q in ('marn', 'glas', 'orlo', 'orlo2', 'mann', 'mann2', 'waechter', 'biest', 'br_', 'sand_', 'tor')] + D['pult']; lichter(D); r0 = D['reset']
    def reset():
        r0(); [zeig_(o, False) for K in (D['krone'], D['krone2'], D['funken'], D['wellen'], D['scherben']) for o in K.O]; D['stern'].pose(-1, []); [zeig_(D[q].o, False) for q in ('spur', 'spur2')]; D['asche'].an = regen; torlage(D); D['gl'].hide_render = True; [zeig(D[q], False) for q in ('gkL', 'gkR')]; setattr(D['gkL'], 'rotation_euler', (0, 0, 0)); setattr(D['gkR'], 'rotation_euler', (0, 0, 0))
        for i, q in enumerate(D['pult']): q.location = (0, 0, -90); q.scale = (1, 1, 1)
    D['reset'] = reset; return D
ORTE.update(s=lambda: platz5(False), h=halle, d=lambda: platz5(True))
# ------------------------------------------------ Helfer
def torlage(D, x=0.0, y=9.0, dreh=0.0, gr=1.0): D['tor'].location = (x, y, 0); D['tor'].rotation_euler = (0, 0, dreh); D['tor'].scale = (gr,) * 3
def glas_auf(D, an=True): zeig_(D['gl'], an); zeig_(D['sp'], not an)   # an = man schaut hindurch, aus = echter Spiegel
def minz(D, wo, watt): D['mi'].location = wo; D['mi'].data.energy = watt * .55
def tafel(D, i, x, y, z=9.0, verkehrt=True, dreh=0.0, gr=1.0): q = D['pult'][i]; zeig(q, True); q.location = (x, y, z); q.rotation_euler = (0, 0, dreh); q.scale = (-gr if verkehrt else gr, gr, gr)
ZH = dict(oben=5.1, quer=4.3, rueck=4.3, unten=3.0, stich=4.2)
def paar(D, t, T, name, L, x0=2.75, y=0.0, st=1.0, au=('wut', 'kalt'), mitte=0.0, anfang=0.0):
    """spiegelgleicher Kampf: beide tun genau dasselbe, die Klingen treffen sich in der Mitte. L = [(zeit seit Szenenbeginn, art, rein)]"""
    K = einmal(D, name, lambda: angriff(D['glas'], [(z, a, s) for z, a, s in L], x0, y, -HP, (-1, 0), anfang)); K.stell(t)
    F = K.F; K.F = D['marn']; K.stell(t); K.F = F; D['glas'].gesichtsbild(au[1], (0, 0), 0); D['marn'].gesichtsbild(au[0], (0, 0), 0); D['glas'].w.location.x += mitte; D['marn'].w.location.x -= mitte
    X = [(z, (mitte, y - .5, ZH[a]), 1.0) for z, a, s in L]; D['stern'].pose(t, X, st); D['funken'].pose(t, X, st); D['krone'].pose(t, [(z, (mitte + 1.6 * (-1) ** i, y, 0), .6) for i, (z, _, _) in enumerate(L)])
    if mitte == 0: f = K.klinge((0, -4.08, 0), (0, -4.42, 0)); D['spur'].pose(t, f, .10); D['spur2'].pose(t, lambda q: tuple((-p[0], p[1], p[2]) for p in f(q)), .10)
    return ruck(t, X, .12 * st)
def beide(D, H, au=('ernst', 'ernst'), blick=(0, 0), t=0.0, name=None):
    """beide in derselben Haltung (spiegelgleich): H = Liste für Kampf"""
    for F, a in ((D['glas'], au[1]), (D['marn'], au[0])): Kampf(F, H).stell(t); F.gesichtsbild(a, blick, 0)
def riese5(D, x, y, T, w=None, dreh_=0.0, z=0.0, gr=2.3):
    q = math.sin(T * 1.6); w = w or RUHE; M = D['biest']; M.w.scale = (gr,) * 3; M.pose(x, y, z, dreh_, 0, {**w, 'brust': (w.get('brust', (0, 0, 0))[0] + .04 * q, *w.get('brust', (0, 0, 0))[1:])}); return M
