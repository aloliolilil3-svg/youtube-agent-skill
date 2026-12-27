"""Düstere Kettenstadt: schwarze Festung mit Türmen, Zinnen, Leuchtfenstern, Riesenketten, Tor mit Fallgitter, Grube, Käfige, Fackeln"""
from bestie import *
from held import eisenst, klar
import random as _r
def mauerst(c='#4c4854', name=None, gr=1.0):
    """Grobe Quadermauer mit dunklen Fugen (Koordinaten: x+y entlang, z hoch)"""
    n = name or 'mauer' + c + str(gr)
    if n in STOFFE: return STOFFE[n]
    m = bpy.data.materials.new(n); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); P = K.neu('ShaderNodeBsdfPrincipled'); K.l.new(P.outputs[0], aus.inputs[0]); o = K.neu('ShaderNodeTexCoord').outputs['Object']; x = K.neu('ShaderNodeSeparateXYZ', {0: o}); v = K.neu('ShaderNodeCombineXYZ', {0: K.rechne('ADD', x.outputs[0], x.outputs[1]), 1: x.outputs[2]}).outputs[0]
    b = K.neu('ShaderNodeTexBrick', {'Vector': v, 'Color1': rgb(c), 'Color2': rgb(klar(c, .55)), 'Mortar': rgb('#0a090d'), 'Scale': 1.0 / gr, 'Mortar Size': .035, 'Mortar Smooth': .15, 'Bias': -.1, 'Brick Width': 1.15, 'Row Height': .55}); no = K.neu('ShaderNodeTexNoise', {'Vector': o, 'Scale': 1.7 / gr, 'Detail': 8.0, 'Roughness': .7}).outputs[0]; f = K.mix(K.neu('ShaderNodeMapRange', {0: no, 1: .40, 2: .70, 3: 0.0, 4: .75}).outputs[0], b.outputs[0], rgb(klar(c, .28))); K.l.new(f, P.inputs['Base Color']); P.inputs['Roughness'].default_value = .82
    h = K.rechne('ADD', K.rechne('MULTIPLY', K.rechne('SUBTRACT', 1.0, b.outputs[1]), .8), K.rechne('MULTIPLY', no, .7)); K.l.new(K.neu('ShaderNodeBump', {'Strength': .9, 'Distance': .10 * gr, 'Height': h}).outputs[0], P.inputs['Normal']); STOFFE[n] = m; return m
def turm(N, x, y, r, h, st, dach=None, licht=None, eck=10, saat=1, zinnen=True, z0=0.0):
    """Runder Turm mit Rippen, Kragen, Zinnen oder spitzem Dach, schmale Leuchtfenster"""
    R = _r.Random(saat); N.add(dreh([(r * 1.16, 0), (r * 1.02, h * .10), (r, h * .5), (r * .98, h * .86), (r * 1.22, h * .93), (r * 1.24, h), (0, h)], 28), st, (x, y, z0))
    for i in range(eck): a = TAU * i / eck; N.k(st, .34 * r / 2, .34 * r / 2, h * .9, x + r * 1.02 * math.cos(a), y + r * 1.02 * math.sin(a), z0 + h * .45, .04)
    if zinnen: [N.k(st, r * .36, r * .24, r * .42, x + r * 1.10 * math.cos(a), y + r * 1.10 * math.sin(a), z0 + h + r * .2, .04, (0, 0, a + PI / 2)) for a in np.linspace(0, TAU, 13)[:-1]]
    if dach: hd = r * 3.2; N.add(dreh([(r * 1.34, h - .02), (r * 1.0, h + hd * .16), (r * .5, h + hd * .55), (.05, h + hd), (0, h + hd)], 24), dach, (x, y, z0)); N.add(kugel(.10 * r, .10 * r, .5 * r, 10), eisenst('#8a6a30'), (x, y, z0 + h + hd))
    if licht:
        for i in range(max(2, int(h / 5))): a = -PI / 2 + R.uniform(-.9, .9); z = h * (.22 + .62 * (i + R.random() * .5) / max(2, int(h / 5))); q = (x + r * 1.0 * math.cos(a), y + r * 1.0 * math.sin(a), z0 + z); N.k(stoff('laib', '#08070a', rau=1), .24 * r + .12, .14, .75 * r, *q, .03, (0, 0, a + PI / 2)); N.k(licht, .15 * r + .05, .20, .58 * r, *q, .03, (0, 0, a + PI / 2))
def mauer(N, x0, x1, y, h, st, tief=2.0, z0=0.0):
    N.k(st, x1 - x0, tief, h, (x0 + x1) / 2, y, z0 + h / 2, .05); N.k(st, x1 - x0, tief + .7, .5, (x0 + x1) / 2, y, z0 + h - .1, .06); [N.k(st, .95, .5, 1.1, x, y - tief / 2 - .1, z0 + h + .6, .06) for x in np.arange(x0 + .8, x1 - .2, 1.75)]; [N.k(st, .7, .8, h * .82, x, y - tief / 2 - .2, z0 + h * .41, .10) for x in np.arange(x0 + 2.5, x1 - 1, 6.5)]
def fackel(x, y, z, N, watt=120, stand=False):
    e = eisenst('#2a2c33'); stand and N.add(walze(.09, z, 10), e, (x, y, z / 2)); N.add(dreh([(0, 0), (.10, .05), (.30, .42), (.34, .46), (.28, .46), (0, .30)], 14), e, (x, y, z)); g = leuchte('flamme', '#ff8a1e', 14); g2 = leuchte('flamme2', '#ffd860', 22); [N.add(dreh([(0, 0), (.20 * s, .16 * s), (.17 * s, .45 * s), (.06 * s, .85 * s), (0, 1.1 * s)], 10), m, (x + dx, y, z + .35)) for s, m, dx in ((1.0, g, 0), (.6, g2, .02), (.55, g, .13), (.5, g, -.14))]; return birne((x, y - .3, z + 1.1), watt, '#ff8a3a', .25)
def fallgitter(name, b, h, n=7):
    N = Netz(name); e = eisenst('#30333b'); [N.k(e, .20, .20, h, -b / 2 + b * (i + .5) / n, 0, h / 2, .04) or N.add(dreh([(.13, 0), (0, -.55)], 8), e, (-b / 2 + b * (i + .5) / n, 0, .02)) for i in range(n)]; [N.k(e, b, .14, .20, 0, -.08, .5 + i * h / 6, .04) for i in range(6)]; return N.fertig(winkel=50)
def tor(N, x, y, b, h, st, tief=2.6):
    """Spitzbogen-Tor in einem dicken Rahmen, innen schwarz"""
    bo = [(b / 2 * math.cos(a), h * .55 + h * .45 * math.sin(a) ** .8) for a in np.linspace(.001, PI - .001, 22)]; N.k(stoff('torloch', '#040306', rau=1), b, .3, h, x, y + tief * .4, h / 2, .02)
    for i in range(len(bo) - 1): (x0, z0), (x1, z1) = bo[i], bo[i + 1]; w = math.atan2(z1 - z0, x1 - x0); l = math.hypot(x1 - x0, z1 - z0); N.k(st, l + .15, tief, .9, x + (x0 + x1) / 2 * 1.08, y, (z0 + z1) / 2 + .35, .08, (0, -w, 0))
    [N.k(st, .95, tief, h * .58, x + v * (b / 2 + .38), y, h * .29, .08) for v in (-1, 1)]
def ketten_quer(P, n=40, r=1.0, d=.26, durch=2.5, c='#3c3f48'):
    """Riesenkette zwischen zwei Punkten, hängt durch"""
    K = kette('riesenkette', n, eisenst(c), r, d); a, b = np.array(P[0], float), np.array(P[1], float); kettenlage(K, lambda t: a + (b - a) * t - np.array([0, 0, 4 * durch * t * (1 - t)])); return K
def kaefig(x, y, b=5.0, h=5.6, t=4.6, dreh_=0.0):
    N = Netz('kaefig'); e = eisenst('#34373f'); [N.k(e, b + .3, t + .3, .35, 0, 0, z, .06) for z in (.18, h)]; [N.k(e, .17, .17, h, -b / 2 + b * i / 8, v * t / 2, h / 2, .04) for i in range(9) for v in (-1, 1)]; [N.k(e, .17, .17, h, v * b / 2, -t / 2 + t * i / 7, h / 2, .04) for i in range(8) for v in (-1, 1)]; [N.k(e, b, .12, .22, 0, -t / 2, z, .04) for z in (1.6, 3.6)]; return N.fertig(pos=(x, y, 0), rot=(0, 0, dreh_), winkel=50)
class Asche:
    """Fallende Asche / Glutfunken rund um die Kamera"""
    def __init__(s, n=220, glut=.3, saat=3): R = np.random.default_rng(saat); s.p = R.random((n, 3)); s.v = R.random((n, 3)); s.g = R.random(n) < glut; N = Netz('flocke'); N.add(kugel(.028, .012, .022, 6), stoff('asche', '#8a8690', rau=1)); a = N.fertig(gewicht=False); N = Netz('funke'); N.add(kugel(.018, .018, .045, 6), leuchte('funke', '#ff6a10', 9)); b = N.fertig(gewicht=False); s.O = []; [s.O.append((b if g else a).copy()) or bpy.context.scene.collection.objects.link(s.O[-1]) for g in s.g]; a.hide_render = b.hide_render = True; s.namen = s.O; s.n = n
    def pose(s, T, mitte=(0, -6, 5), gr=(14, 14, 13), wind=(1.2, 0, 0)):
        for i, o in enumerate(s.O): v = s.v[i]; fall = (1.4 + v[0] * 1.2) * (-1 if s.g[i] else 1); q = (s.p[i] * gr + np.array([T * (wind[0] + v[1] - .5), T * .3 * (v[2] - .5), -T * fall])) % np.array(gr, float) - np.array(gr) / 2; o.location = q + np.array(mitte) + (.25 * math.sin(T * 2 + i), 0, 0); o.rotation_euler = (T * 3 * v[0] + i, T * 2 * v[1], i); o['beweglich'] = 1; k = bpy.context.scene.camera; o.hide_render = bool(k) and (o.location - k.location).length < 4.5
