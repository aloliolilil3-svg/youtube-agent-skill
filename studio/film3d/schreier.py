"""Der Schreier (556): farbloses Wesen aus dem Brunnen. Keine Augen, ein Maul, das vom Gesicht bis zur Brust reißt, Hautfäden darin, altes Brunnenseil mit Eimer. Eigene Figur."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from bestie import *; from held import klar, eisenst
import random as _r
Y, Z0 = -1.10, 8.75
def schreier(name='schreier', gr=1.0, h=.07):
    b = mensch(schulter=1.95, brust=1.0, arm=1.52, bauch=.50, mager=.62, hals=.72)
    b['form'] += [('kopf', (0, Y + .34, Z0 + .95), (0, Y + .05, Z0 + 1.35), .72, .62), ('kopf', (.42, Y - .22, Z0 + .92), (.10, Y - .66, Z0 + .98), .17, .15), ('kopf', (.60, Y + .08, Z0 + .35), (.50, Y - .20, Z0 + .95), .13, .17), ('kopf', (.12, Y - .52, Z0 + 1.45), (.44, Y - .36, Z0 + 1.38), .15, .13), ('hals', (0, .3, 8.0), (0, Y + .30, Z0 + .3), .46, .36), ('hals', (.20, .25, 8.1), (.26, Y + .32, Z0 + .3), .13, .10),
        ('kiefer', (.60, Y + .08, Z0 + .22), (.50, Y - .26, Z0 - .52), .12, .12), ('kiefer', (.50, Y - .26, Z0 - .52), (.20, Y - .66, Z0 - .86), .12, .13), ('kiefer', (0, Y - .68, Z0 - .88), (0, Y - .42, Z0 - .84), .16, .14), ('brust', (.3, .70, 8.0), (.8, .62, 7.3), .48, .38)] + [('brust', (0, .75, 8.15 - .42 * i), (0, 1.15 - .05 * i, 8.45 - .42 * i), .17, .05) for i in range(6)]
    s = Bestie(name, b, hautmonster('aschhaut', '#3c3c40', '#c2c2c6', None, rau=.42, beule=1.5, lack=.35, faser=(6, 6, .7)), h, gr); dk = stoff('schlundg', '#050506', '#0c0c0e', rau=.45, lack=.5); za = knochenst('#d6d6d2', 'aschzahn')
    # Schlund: schwarze Tasche zwischen Ober- und Unterkiefer
    R = _r.Random(5)
    def nadeln(N, y, z, br, tief, n, l, hoch):
        for i in range(n): a = lerp(-1.45, 1.45, i / (n - 1)); x = br * math.sin(a); yy = y - tief * math.cos(a); L = l * R.uniform(.55, 1.25); w = R.uniform(.030, .050); s_ = R.uniform(-.06, .06); N.add(rohr([(x, yy, z + .06 * hoch), (x + s_ * .4, yy - .05, z - L * .5 * hoch), (x + s_, yy + .03, z - L * hoch)], [w, w * .8, .004], 7), za)
    N = Netz('schlund'); N.add(kugel(.52, .34, .62, 24), dk, (0, Y + .02, Z0 + .35)); N.add(kugel(.42, .20, .22, 18), dk, (0, Y - .34, Z0 + .84)); nadeln(N, Y - .16, Z0 + .84, .47, .50, 21, .52, 1); nadeln(N, Y - .06, Z0 + .84, .38, .40, 15, .42, 1); s.teil('kopf', N, 60)
    N = Netz('unterz'); N.add(kugel(.46, .28, .55, 20), dk, (0, Y - .10, Z0 - .40), (-.40, 0, 0)); nadeln(N, Y - .16, Z0 - .72, .40, .48, 19, .46, -1); [N.add(rohr([(v * (.57 - .02 * i), Y - .02 - .06 * i, Z0 + .10 - .15 * i), (v * (.40 - .02 * i), Y - .10 - .06 * i, Z0 + .16 - .15 * i)], [.042, .004], 7), za) for i in range(5) for v in (-1, 1)]; s.teil('kiefer', N, 60)
    # dünnes nasses Haar, farblos
    N = Netz('haar'); hs = stoff('aschhaar', '#a8a8ae', '#3c3c42', rau=.35, skala=6, streck=(1, 1, .1), beule=.7, bskala=18, lack=.5)
    for i in range(54): a = lerp(-.55, PI + .55, R.random()); l = R.uniform(1.2, 3.6); x, yy = .72 * math.cos(a), Y + .25 + .66 * math.sin(a); f = R.uniform(0, 6); N.add(rohr([(x * .35, Y + .20 + (yy - Y - .2) * .4, Z0 + 1.93), (x * .85, yy, Z0 + 1.62), (x * 1.06, yy, Z0 + 1.05)] + [(x * (1.08 + .12 * t) + .07 * math.sin(5 * t + f), yy + .28 * t * (math.sin(a) > .1), Z0 + 1.05 - l * t) for t in (.3, .6, 1.0)], [.03, .045, .045, .038, .025, .004], 6), hs)
    s.teil('kopf', N, 70)
    # Wo Augen wären: nur zugewachsene Haut mit einer Naht
    N = Netz('naht'); nst = stoff('nahtst', '#18181a', rau=.6); [N.add(rohr([(v * (.10 + .065 * i), Y - .60 + .012 * i * i, Z0 + 1.26 + .07 * (-1) ** i), (v * (.11 + .065 * i), Y - .67 + .012 * i * i, Z0 + 1.26), (v * (.10 + .065 * i), Y - .60 + .012 * i * i, Z0 + 1.26 - .07 * (-1) ** i)], .014, 6), nst) for i in range(6) for v in (-1, 1)]; s.teil('kopf', N, 60)
    # Brunnenseil: um Hals und Brust, ein zerbrochener Eimer hängt hinten an der Hüfte
    se = stoff('seil', '#8a8a86', '#3a3a38', rau=.95, skala=6, streck=(1, 1, 4), beule=.9, bskala=26); N = Netz('seil')
    for k in range(3): N.add(rohr([((1.62 - .10 * k) * math.sin(a) * (.92 + .05 * math.cos(3 * a)), .08 - (1.02 - .06 * k) * math.cos(a), 7.65 - .20 * k + .62 * math.sin(a + .4 * k)) for a in np.linspace(0, TAU, 45)[:-1]], .085, 9, False), se)
    N.add(rohr([(-.9, -.80, 7.0), (-.95, -.95, 6.3), (-.80, -.90, 5.5), (-.86, -.86, 4.8)], .08, 9), se); s.teil('brust', N, 70); N = Netz('eimer'); hz = stoff('eimerh', '#5c5c5a', '#242424', rau=.9, skala=1.5, streck=(5, 5, .5), beule=.7, bskala=12); ei = eisenst('#4a4c50')
    for i in range(11): a = TAU * i / 13; N.add(kasten(.27, .07, .98 - .14 * (i % 3), .02), hz, (-1.15 + .50 * math.cos(a), -.55 + .50 * math.sin(a), 4.15 + .05 * (i % 2)), (0, 0, a + PI / 2))
    [N.add(rohr([(-1.15 + .55 * math.cos(a), -.55 + .55 * math.sin(a), z) for a in np.linspace(0, TAU, 25)[:-1]], .045, 7, False), ei) for z in (3.95, 4.38)]; N.add(rohr([(-1.68, -.55, 4.5), (-1.5, -.6, 4.95), (-1.0, -.72, 5.0), (-.62, -.55, 4.5)], .04, 8), ei); s.teil('huefte', N, 40)
    # Fäden im Maul
    N = Netz('faden'); N.add(rohr([(0, 0, 0), (0, 0, .5), (0, 0, 1)], [1, .55, 1], 7), stoff('fadenst', '#a4a4a8', '#4a4a4e', rau=.3, lack=.6)); o = N.fertig(s.w, gewicht=False, winkel=80); s.fd = [o] + [o.copy() for _ in range(6)]; [bpy.context.scene.collection.objects.link(q) for q in s.fd[1:]]
    for q in s.fd: q.rotation_mode = 'QUATERNION'; q.parent = s.w
    # der eine Farbfleck in der Brust (Teil 2)
    m = bpy.data.materials.new('fleck'); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); lw = K.neu('ShaderNodeLayerWeight', {'Blend': .35}).outputs['Facing']; mi = K.neu('ShaderNodeMixShader'); s.em = K.neu('ShaderNodeEmission', {'Color': rgb('#ff2414'), 'Strength': 10}); K.l.new(K.rechne('POWER', lw, .8), mi.inputs[0]); K.l.new(s.em.outputs[0], mi.inputs[1]); K.l.new(K.neu('ShaderNodeBsdfTransparent').outputs[0], mi.inputs[2]); K.l.new(mi.outputs[0], aus.inputs[0])
    N = Netz('fleck'); N.add(kugel(1, .55, 1, 24), m); s.fleck = N.fertig(s.g['brust'], gewicht=False, winkel=80); s.fleck.visible_shadow = False; s.fleck.location = (0, -.80, 6.95); s.fl = birne((0, 0, 0), 0, '#ff3018', .5); s.fl.parent = s.g['brust']; s.fl.location = (0, -1.8, 6.95); return s
def maul(s, q=0.0, fleck=0.0, T=0.0, watt=320):
    """Hautfäden zwischen den Kiefern spannen (nach pose aufrufen); fleck 0…1 = roter Fleck"""
    from mathutils import Matrix
    for i, o in enumerate(s.fd if hasattr(s, "G") else []):
        u = (i - 3) / 3; a = Vector((s.G['kopf'] @ np.array([.42 * u, Y - .50 + .24 * u * u, Z0 + .80, 1]))[:3]); b = Vector((s.G['kiefer'] @ np.array([.36 * u, Y - .52 + .22 * u * u, Z0 - .74 + .10 * abs(u), 1]))[:3]); d = b - a; L = max(d.length, .01); r = (.030 + .014 * (i % 3)) * min(1.3, (1.5 / L)); o.location = a; o.rotation_quaternion = d.to_track_quat('Z', 'Y'); o.scale = (r, r, L); o.hide_render = bool(i in (2, 4) and L > 2.0)
    p = 1 + .12 * math.sin(T * 7); s.fleck.hide_render = bool(fleck <= .01); s.fleck.scale = (max(.001, 1.0 * .46 * fleck * p),) * 3; s.em.inputs[1].default_value = 9 * p; s.fl.data.energy = watt * fleck * p * s.gr ** 2
S_RUHE = {k: (0, 0, 0) for k in ('huefte', 'bauch', 'brust', 'hals', 'kopf', 'kiefer', 'beinL', 'beinR', 'wadeL', 'wadeR', 'fussL', 'fussR', 'fingerL', 'fingerR')}
S_RUHE.update(brust=(.26, 0, 0), hals=(.10, 0, 0), kopf=(-.12, 0, .10), kiefer=(.03, 0, 0), oberarmL=(-.15, -.14, 0), oberarmR=(-.05, .14, 0), unterarmL=(-.35, 0, 0), unterarmR=(-.25, 0, 0), fingerL=(-.3, 0, 0), fingerR=(-.3, 0, 0), beinL=(-.12, 0, 0), wadeL=(.2, 0, 0))
S_SCHREI = {**S_RUHE, 'brust': (.30, 0, 0), 'hals': (.05, 0, 0), 'kopf': (-.42, 0, 0), 'kiefer': (.62, 0, 0), 'oberarmL': (.30, -.55, 0), 'oberarmR': (.30, .55, 0), 'unterarmL': (-.85, 0, 0), 'unterarmR': (-.85, 0, 0), 'fingerL': (.3, 0, 0), 'fingerR': (.3, 0, 0)}
if __name__ == '__main__':
    leer(); himmel('innen', 1.0); rechnen(360, 640, 3); bpy.context.scene.cycles.use_light_tree = False; N = Netz('b'); N.k(stoff('bod', '#2a2c34', rau=.8), 200, 200, 1, 0, 0, -.5); N.fertig(); sonne(4, '#fff0e0', (-8, -9, 9), 1); sonne(3, '#9ac0ff', (9, 6, 6), 2); s = schreier()
    for n, w, f, k in (('a', S_RUHE, 0, ((0, -17, 4), (0, 0, 5.6), 58)), ('b', S_SCHREI, 0, ((1.0, -16, 3), (0, 0, 5.8), 58)), ('c', S_SCHREI, 1, ((1.8, -8.6, 7.6), (0, -1, 8.0), 52))): s.pose(0, 0, 0, .15, 0, w); maul(s, 0, f, .3); kamera(*k); bild(f'{sys.argv[1]}_{n}.png')
