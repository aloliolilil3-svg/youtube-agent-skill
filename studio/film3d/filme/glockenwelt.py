"""Welt für „The Bell Rang FOUR Times“ (546): neblige Fachwerkstadt im grünen Mondlicht, Glockenturm, Keller, Treppe, Morgen danach."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.kettenwelt import *; from nachtvolk import moosbestie, laechler; from bauten import haus, holz, dielen, stein; from kern import bildstoff
import random as _r
ORTE.clear()
# ------------------------------------------------ Besetzung
def junge(): return Held('junge', '#dda882', ('wild', '#4a2c18', '#6e4426'), dict(iris='#5aa04a', narben=[(16, 66, 28, 76, 'schmutz')]), dict(art='held', c='#5c421e', c2='#a89a80', hose='#2c3038', arm='aermel', ca='#a89a80', extra=['kragen', 'schoss']), saat=31)
def mia(): return Held('mia', '#ecc6a8', ('bob', '#8a5426', None), dict(iris='#4a86c8', wimpern=1, gross=1.18), dict(art='rin', c='#66758a', c2='#c4c2bc', arm='aermel', ca='#c4c2bc', hose='#3a4048'), gr=.76, saat=33)
def papa(name='papa', echt=True): return Held(name, '#d09a74', ('zurueck', '#33211a', None), dict(iris='#6a4a2a', brauen=1.3, stoppel=1, ringe=1 if echt else 0), dict(art='held', c='#22303e', c2='#8a8478', hose='#26242a', arm='binde' if echt else 'aermel', ca='#8a8478', extra=['schoss', ('schal', '#b8801e', .30)]), gr=1.1, saat=35)
def oma(): return Held('oma', '#e0b896', ('zurueck', '#d4d0ca', None), dict(iris='#7a8a9a', ringe=1), dict(art='rin', c='#43304a', c2='#a89a90', arm='aermel', ca='#43304a', hose='#2a2630', extra=[('schal', '#6a4a3a', .30)]), gr=.92, saat=37)
# ------------------------------------------------ Bausteine
def glocke(name, eltern, pos, gr=1.0):
    """schwere Bronzeglocke mit Joch; Drehpunkt oben -> .rotation_euler[0] schwingt"""
    G = punkt(name, eltern, pos); G.scale = (gr,) * 3; br = stoff('bronze2', '#8a5e24', '#1c2a22', rau=.34, metall=.9, skala=1.6, menge=.8, beule=.35, bskala=9); ei = eisenst('#34373f'); N = Netz(name + 'n'); N.add(dreh([(0, -.5), (.7, -.6), (1.1, -1.2), (1.3, -2.6), (1.55, -3.5), (2.05, -4.3), (2.15, -4.5), (1.95, -4.5), (1.35, -3.5), (1.0, -1.4), (0, -.9)], 44), br); [N.add(rohr([(r * math.cos(a), r * math.sin(a), z) for a in np.linspace(0, TAU, 40)], .05, 8), br) for r, z in ((1.24, -1.6), (1.40, -2.9), (1.80, -3.9))]; N.k(holz('#3a2616', 'x'), 3.6, .7, .7, 0, 0, 0, .08); [N.k(ei, .14, .8, .9, v * .8, 0, -.15, .03) for v in (-1, 1)]; N.fertig(G, winkel=60)
    K = punkt(name + 'kl', G, (0, 0, -.9)); N = Netz(name + 'k'); N.add(walze(.10, 3.2, 10), ei, (0, 0, -1.6)); N.add(kugel(.45, .45, .5, 16), ei, (0, 0, -3.3)); N.fertig(K); return G, K
def mond(x=30, y=230, z=92, r=24):
    N = Netz('mond'); N.add(kugel(r, 1.5, r, 48), leuchte('mond', '#d8f0cc', .95)); m = N.fertig(pos=(x, y, z)); m.visible_shadow = False; [N2 for N2 in ()]; return m
def nebel(P, st=.9):
    """flache weiche Nebelbänke"""
    m = staubst(); f = stoff_nebel()
    for i, (x, y, z, sx, sy, sz) in enumerate(P): N = Netz('nebel'); N.add(kugel(1, 1, 1, 24), f); o = N.fertig(gewicht=False, winkel=80); o.location = (x, y, z); o.scale = (sx, sy, sz); o.visible_shadow = False
def stoff_nebel():
    if 'nebelst' in STOFFE: return STOFFE['nebelst']
    m = bpy.data.materials.new('nebelst'); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); mi = K.neu('ShaderNodeMixShader'); d = K.neu('ShaderNodeEmission', {'Color': rgb('#2f6a64'), 'Strength': .42}); tr = K.neu('ShaderNodeBsdfTransparent'); f = K.rechne('SUBTRACT', 1.0, K.neu('ShaderNodeLayerWeight', {'Blend': .5}).outputs['Facing']); K.l.new(K.rechne('MULTIPLY', K.rechne('POWER', f, 1.8), .55), mi.inputs[0]); K.l.new(tr.outputs[0], mi.inputs[1]); K.l.new(d.outputs[0], mi.inputs[2]); K.l.new(mi.outputs[0], aus.inputs[0]); STOFFE['nebelst'] = m; return m
def fass(x, y, r=1.1, h=2.7): N = Netz('fass'); hz = holz('#4a3018'); N.add(dreh([(0, 0), (r * .82, 0), (r * .98, h * .3), (r, h * .5), (r * .98, h * .7), (r * .82, h), (0, h - .1)], 20), hz); [N.add(rohr([((r * q + .02) * math.cos(a), (r * q + .02) * math.sin(a), z * h) for a in np.linspace(0, TAU, 28)], .05, 6), eisenst('#34373f')) for q, z in ((.93, .16), (1.0, .42), (1.0, .60), (.93, .86))]; return N.fertig(pos=(x, y, 0), winkel=50)
def handlampe():
    L = punkt('lampe'); N = Netz('lampe'); e = eisenst('#3a2c1c'); N.k(e, .62, .62, .10, 0, 0, -1.0, .03); N.k(e, .66, .66, .10, 0, 0, -.18, .03); [N.k(e, .06, .06, .8, v * .26, w * .26, -.6, .01) for v in (-1, 1) for w in (-1, 1)]; N.add(kugel(.15, .15, .28, 12), leuchte('lampenlicht', '#ffb648', 16), (0, 0, -.62)); N.add(rohr([(.2 * math.cos(a), 0, -.1 + .26 * math.sin(a)) for a in np.linspace(0, PI, 12)], .03, 6), e); N.fertig(L); b = birne((0, 0, -.62), 170, '#ffb050', .3); b.parent = L; return L, b
def traeg(D, F, v=1, T=0.0): p = hand_ort(F, v, (0, -.05, -1.25)); D['lampe'].location = p; D['lampe'].rotation_euler = (.12 * math.sin(T * 5), .10 * math.sin(T * 4.1), 0); zeig(D['lampe'], True)
def seilbau(name='seil'): N = Netz(name); N.add(walze(.09, 1.0, 10), stoff('hanf', '#a08a58', '#5a4a2a', rau=.95, skala=6, beule=.8, bskala=30, bstreck=(1, 1, .3)), (0, 0, .5)); o = N.fertig(gewicht=False); o.rotation_mode = 'QUATERNION'; return o
def seil(o, a, b): a, b = Vector(a), Vector(b); o.location = a; d = b - a; o.scale = (1, 1, max(.01, d.length)); o.rotation_quaternion = d.to_track_quat('Z', 'Y')
def wandloch(N, M, x0, x1, y, h): N.k(M, x1 - x0, 2.0, h, (x0 + x1) / 2, y, h / 2, .05); [N.k(M, .95, .5, 1.1, x, y - 1.1, h + .6, .06) for x in np.arange(x0 + .8, x1 - .2, 1.75)]
def nachtlicht(st=1.0): return dict(sonne=sonne(3.6 * st, '#bfeadf', (12, 14, 16), .8), kalt=sonne(2.0 * st, '#3f9a96', (-9, -7, 8), 2.0), vorn=flaechenlicht((0, -300, 5), (0, -290, 5), 2.4, 1, '#ffe0b8'), asche=Asche(130, .12), _ao=1)
def leute(D, art='angst'):
    V = [volk(i) for i in range(4)]; D['V'] = V; return V
# ------------------------------------------------ Ort s: die Gasse (Mauer im Norden, Turm links hinten); morgen=True: Morgen danach
def gasse(morgen=False):
    himmel('abend' if morgen else 'geist', .85 if morgen else .9); D = nachtlicht()
    if morgen: D['sonne'].data.color = (1, .72, .42); D['sonne'].data.energy = 5.5; D['kalt'].data.color = (.45, .6, 1); D['kalt'].data.energy = 2.2; D['sonne'].rotation_euler = (Vector((0, 0, 0)) - Vector((-10, -12, 9))).to_track_quat('-Z', 'Y').to_euler()
    else: mond(); nebel([(-6, 26, .6, 14, 7, 2.4), (8, 36, 1.0, 15, 8, 3.2), (0, 18, .2, 12, 5, 1.3), (-10, 48, 2, 22, 7, 5), (14, 50, 2.5, 18, 7, 5), (0, -30, 1, 16, 8, 3)])
    N = Netz('erde'); N.k(stoff('erde', '#1e2422', '#0e1210', rau=.95, skala=.8, beule=.8, bskala=4), 300, 300, 1, 0, 0, -.53); N.fertig(); pflaster(-7.6, 7.6, -24, 30, .85, '#565c5a'); M = mauerst('#4a5250', 'mauerg'); li = leuchte('fensterl', '#ffb040', 2.6 if not morgen else .5); A = []
    for i, (w, h, g, c, da) in enumerate(((9.4, 8.6, 6.4, '#5e5c4e', '#26343a'), (8.4, 10.2, 5.4, '#4c5450', '#2e2a32'), (10.0, 7.8, 7.2, '#64584a', '#23302e'))): A.append(haus(200 + 20 * i, 0, w, 8, h, g, c, da, '#1e140c', '#2c1e14', 0, [(-2.7, 3.2, 1.5, 2.0), (2.7, 3.2, 1.5, 2.0), (-2.4, h - 2.0, 1.4, 1.7), (2.4, h - 2.0, 1.4, 1.7)], 0, '#2a1a10', licht='#ffb040'))
    R = _r.Random(4); H = punkt('haeuser')
    for v in (-1, 1):
        for k, y in enumerate((-31, -21, -10.5, .5, 11, 21.5, 31.5)): q = klon(A[(k * 2 + (v > 0)) % 3], H); q.location = (v * (8.2 + R.uniform(0, 1.0)), y, 0); q.rotation_euler = (R.uniform(-.02, .02), R.uniform(-.03, .03), -v * PI / 2 + R.uniform(-.08, .08))
    for x, y, d in ((-20, 24, .3), (21, 40, -.4), (-24, 44, .2)): q = klon(A[0], H); q.location = (x, y, 0); q.rotation_euler = (0, 0, d)
    [setattr(a, 'location', (0, 0, -80)) for a in A]; da = stoff('dachg', '#22302f', '#0c1414', rau=.6, skala=2, beule=.5, bskala=6); N = Netz('stadtm'); turm(N, -30, 52, 3.6, 26, M, da, li, saat=3); turm(N, 34, 53, 3.8, 30, M, da, li, saat=4); mauer(N, -60, 2, 54, 17, M); mauer(N, 17, 60, 54, 17, M); mauer(N, -60, 60, -46, 14, M)
    # Glockenturm
    tx, ty = -11.5, 44; turm(N, tx, ty, 3.9, 33, M, None, li, saat=9, zinnen=False); [N.k(M, 1.1, 1.1, 8, tx + 3.0 * math.cos(a), ty + 3.0 * math.sin(a), 37, .08, (0, 0, a)) for a in np.linspace(PI / 4, PI / 4 + TAU, 5)[:-1]]; N.add(dreh([(5.4, 40.6), (4.8, 41.4), (2.4, 46), (.5, 52), (.05, 56), (0, 56)], 24), da, (tx, ty, 0)); N.fertig(winkel=45); D['g1'], D['kl1'] = glocke('g1', None, (tx, ty, 40.4), .9); D['turmlicht'] = birne((tx, ty - 1.0, 35.5), 2600 if not morgen else 200, '#ffa840', .5); N = Netz('wandst'); wandloch(N, M, 2, 17, 54, 17); D['wandst'] = N.fertig()
    N = Netz('fk'); D['fackeln'] = [fackel(x, y, 5.4, N, 520 if not morgen else 40, True) for x, y in ((-6.7, -5.5), (6.7, 5.5), (-6.7, 16.5), (6.7, 27))]; N.fertig(gewicht=False); D['faesser'] = punkt('faesser'); [setattr(fass(x, y), 'parent', D['faesser']) for x, y in ((5.0, -2.6), (6.0, -.6), (-6.0, 7.4))]
    D.update(junge=junge(), mia=mia(), papa=handbinden(papa()), oma=oma()); D['moos'] = moosbestie(gr=2.0); D['laechler'] = laechler(gr=1.7); D['papaf'] = papa('papaf', False); D['br'] = Brocken(70, 2); D['br_'] = D['br'].w; gl = stoff('glasst', '#05060a', rau=.05, lack=1.0); D['sch'] = Brocken(150, 8, gl); D['sch_'] = D['sch'].w; D['lampe'], D['lampenl'] = handlampe(); V = leute(D)
    D['menge'] = punkt('menge')
    for i, F in enumerate(V): F.pose(0, 0, aL=(.1, .12), aR=(.1, .12)); schar(F, [((((k * 4 + i) % 5) - 2) * 2.5 + (k % 2) * 1.0 - .4, 7.0 + (k * 4 + i) // 5 * 2.7, 0) for k in range(5)], D['menge'], i + 3); weg(F)
    # Buch und Decke, Wurfsteine
    D['buch'] = buch(); D['steine'] = []; sg = punkt('steineg'); D['steineg'] = sg; [D['steine'].append((lambda N: (N.add(kugel(.26, .22, .2, 7), stoff('wurfst', '#6a6e6a', rau=.95)), N.fertig(sg, gewicht=False))[1])(Netz('ws'))) for _ in range(9)]
    P = punkt('decke'); D['decke'] = P; fl = [stoff('flick' + c, c, klar(c, .7), rau=.95, skala=3, beule=.5, bskala=16) for c in ('#a83a2a', '#c89a3a', '#3a6a8a', '#d8c8a0', '#5a7a3a', '#8a4a6a')]; N = Netz('flicken')
    for i in range(12):
        for j in range(7):
            a = lerp(-1.95, 1.95, i / 11); z = 8.3 - .82 * j; r = 3.15 + .13 * j + .08 * math.sin(i * 2.1 + j); N.k(fl[(i * 5 + j * 3 + i * j) % 6], .98 + .05 * j, .16, .84, r * math.sin(a) * 1.05, r * .62 * math.cos(a) + .45, z, .05, (-.16, 0, -a))
    N.fertig(P, winkel=60)
    def reset2(): D['g1'].rotation_euler = (0, 0, 0); D['wandst'].hide_render = False
    D['reset2'] = reset2; D['basis'] = [D['wandst'], D['faesser']]; D['dinge'] = [D[k] for k in ('junge', 'mia', 'papa', 'papaf', 'oma', 'moos', 'laechler', 'menge', 'br_', 'sch_', 'lampe', 'buch', 'steineg', 'decke', 'faesser', 'wandst')] + V; return lichter(D)
# ------------------------------------------------ altes Buch: rechte Seite herausgerissen
def buch():
    from PIL import Image, ImageDraw, ImageFilter; os.makedirs('/tmp/film3d_kleider', exist_ok=True); R = _r.Random(3); pf = []
    for s in range(2):
        im = Image.new('RGB', (1000, 1360), (214, 190, 142)); d = ImageDraw.Draw(im, 'RGBA'); [d.ellipse((x - r, y - r, x + r, y + r), fill=(120, 84, 40, 10)) for x, y, r in ((R.randint(0, 1000), R.randint(0, 1360), R.randint(20, 190)) for _ in range(120))]; tk = (44, 26, 16, 255)
        def gl(x, y, g=1.0): d.polygon([(x - 34 * g, y + 34 * g), (x - 22 * g, y - 22 * g), (x - 9 * g, y - 40 * g), (x + 9 * g, y - 40 * g), (x + 22 * g, y - 22 * g), (x + 34 * g, y + 34 * g)], fill=tk); d.ellipse((x - 9 * g, y + 30 * g, x + 9 * g, y + 50 * g), fill=tk); d.arc((x - 10 * g, y - 58 * g, x + 10 * g, y - 36 * g), 0, 360, fill=tk, width=int(6 * g))
        if s == 0:
            for n, y in ((1, 230), (2, 640), (3, 1050)):
                [gl(150 + 120 * i, y, 1.25) for i in range(n)]
                if n == 1: d.rectangle((640, y - 110, 830, y + 120), outline=tk, width=12); d.line((735, y - 110, 735, y + 120), fill=tk, width=8); d.rectangle((610, y - 30, 860, y + 6), fill=tk)
                if n == 2: d.ellipse((730, y - 120, 790, y - 60), fill=tk); d.line([(755, y - 60), (735, y + 30), (800, y + 110)], fill=tk, width=20); d.line([(735, y + 30), (660, y + 100)], fill=tk, width=20); d.line([(660, y - 10), (745, y - 30), (820, y + 20)], fill=tk, width=16)
                if n == 3: [d.polygon([(620 + 75 * i, y - 130), (655 + 75 * i, y - 130), (600 + 75 * i, y + 130)], fill=(120, 20, 16, 255)) for i in range(4)]
                d.line((90, y + 200, 910, y + 196), fill=(44, 26, 16, 120), width=4)
        else:
            [gl(180 + 200 * i, 210, 1.5) for i in range(4)]; m = Image.new('L', im.size, 255); q = ImageDraw.Draw(m); P = [(0, 1360), (0, 380)] + [(x, 380 + R.randint(-60, 60) - int(.08 * x)) for x in range(40, 1000, 38)] + [(1000, 330), (1000, 1360)]; q.polygon(P, fill=0); im = im.convert('RGBA'); im.putalpha(m); d = ImageDraw.Draw(im); [d.line((a, b), fill=(250, 238, 206, 255), width=16) for a, b in zip(P[1:-1], P[2:-1])]
        p = f'/tmp/film3d_kleider/buch{s}.png'; im.save(p); pf.append(p)
    B = punkt('buch'); N = Netz('buchd'); le = stoff('buchleder', '#3a1c12', '#160a06', rau=.6, skala=2, beule=.6, bskala=12); pa = stoff('papierstapel', '#c8b080', '#8a7048', rau=.95, skala=8, streck=(.2, .2, 6)); [N.k(le, 2.1, 2.9, .12, v * 1.05, 0, -.02, .04, (0, v * -.10, 0)) or N.k(pa, 1.9, 2.7, .22, v * .98, 0, .14, .03, (0, v * -.10, 0)) for v in (-1, 1)]; N.fertig(B)
    for s, v in ((0, -1), (1, 1)): t = tafelbild('seite%d' % s, 1.86, 2.62, bildstoff('seite%d' % s, pf[s], .9, 0.0, s == 1), B, (v * .98, 0, .275 + (.012 if s else 0)), (-PI / 2, v * -.10, 0))
    return B
# ------------------------------------------------ Ort t: oben in der Glockenstube
def stube():
    himmel('geist', .9); D = nachtlicht(.9); mond(20, 210, 40, 24); M = mauerst('#4a5250', 'mauerg'); da = stoff('dachg', '#22302f', '#0c1414', rau=.6, skala=2, beule=.5, bskala=6); dielen(-6, 6, -6, 6, '#4a3420', .9); N = Netz('stube'); [N.k(M, 1.5, 1.5, 12, v * 5.4, w * 5.4, 6, .08) for v in (-1, 1) for w in (-1, 1)]; [N.k(M, 9.4, .8, 1.5, 0, w * 5.6, .75, .06) for w in (-1, 1)]; [N.k(M, .8, 9.4, 1.5, w * 5.6, 0, .75, .06) for w in (-1, 1)]; hz = holz('#2a1a0e', 'x'); hy = holz('#2a1a0e', 'y'); [N.k(hz, 13, .8, .9, 0, y, 11.6, .06) for y in (-5.4, 0, 5.4)]; [N.k(hy, .8, 13, .9, x, 0, 12.2, .06) for x in (-5.4, 5.4)]; N.add(dreh([(9.2, 12.0), (8.0, 13.2), (3, 21), (0, 26)], 4), da, (0, 0, 0), (0, 0, PI / 4)); N.fertig(winkel=40)
    # die Stadt tief unten
    N = Netz('unten'); R = _r.Random(6); p = stoff('ferndach', '#1c2a2a', '#0a1010', rau=.8); w = stoff('fernwand', '#2a3230', rau=.9); li = leuchte('fernlicht', '#ffb040', 3.0); N.k(stoff('fernboden', '#0c1614', rau=1), 500, 500, 1, 0, 0, -41)
    for i in range(95):
        a = R.uniform(0, TAU); r = R.uniform(16, 90); x, y = r * math.cos(a), r * math.sin(a); b, t, h = R.uniform(5, 9), R.uniform(6, 10), R.uniform(6, 10); d = R.uniform(0, PI); z = -40.5; N.k(w, b, t, h, x, y, z + h / 2, .05, (0, 0, d)); N.add(prisma([(-b / 2 - .5, 0), (b / 2 + .5, 0), (0, b * .8)], t + .8), p, (x, y, z + h), (0, 0, d), glatt=False)
        for j in range(3): q = R.choice((0, 1)); u = np.array([math.cos(d + PI / 2 * q), math.sin(d + PI / 2 * q)]) * ((b if not q else t) / 2 + .04); N.k(li, .16, .8, 1.1, x + u[0] + R.uniform(-.6, .6) * -math.sin(d + PI / 2 * q), y + u[1] + R.uniform(-.6, .6) * math.cos(d + PI / 2 * q), z + R.uniform(2, h - 1), .02, (0, 0, d + PI / 2 * q))
    N.fertig(gewicht=False); nebel([(0, 60, -34, 60, 30, 6), (-50, 20, -35, 40, 30, 5), (50, -10, -35, 40, 30, 5), (0, -60, -34, 60, 30, 6)])
    D['g1'], D['kl1'] = glocke('g1', None, (0, 0, 11.6), 1.0); D['seil'] = seilbau(); D['seil2'] = seilbau('seil2'); D['turmlicht'] = birne((-3.6, 3.4, 4.4), 700, '#ffa840', .4); N = Netz('hl'); fackel(-4.3, 4.3, 3.4, N, 10, True); N.fertig(gewicht=False); D.update(junge=junge(), papa=handbinden(papa())); D['laechler'] = laechler(gr=1.35); D['basis'] = [D['seil']]
    D['dinge'] = [D[k] for k in ('junge', 'papa', 'laechler', 'seil')]; return lichter(D)
# ------------------------------------------------ Ort k: der Keller
def keller2():
    himmel('innen', .22); M = mauerst('#454a48', 'mauerk2', .8); D = dict(asche=Asche(90, .10, 7), _ao=1); N = Netz('gew'); [N.k(M, 1, 34, 13, v * 8.6, -2, 6.5, .02) for v in (-1, 1)]; N.k(M, 6.2, 1, 13, -6.3, 13, 6.5, .02); N.k(M, 6.2, 1, 13, 6.3, 13, 6.5, .02); N.k(M, 7, 1, 4, 0, 13, 11, .02); N.k(M, 18, 1, 13, 0, -18, 6.5, .02); N.k(stoff('decke2', '#1a1612', rau=1), 18, 34, 1, 0, -2, 13.2); hz = holz('#2e1e10', 'x'); [N.k(hz, 17, .8, .9, 0, y, 12.4, .06) for y in (-13, -7.5, -2, 3.5, 9)]; N.fertig(winkel=50); pflaster(-8, 8, -17, 12.4, .85, '#4c4e4a'); N = Netz('erde2'); N.k(stoff('erdek', '#1a1c1a', rau=.95), 40, 80, 1, 0, 0, -.53); N.fertig()
    T_ = punkt('tuerf', None, (0, 12.6, 0)); N = Netz('tuerf'); ho = holz('#4a2f18'); ei = eisenst('#34373f'); [N.k(ho, .92, .4, 8.8, -3.0 + i * 1.0, 0, 4.4, .05) for i in range(7)]; [N.k(ei, 6.9, .16, .5, 0, -.26, z, .04) for z in (1.6, 4.6, 7.4)]; [N.add(kugel(.10, .06, .10, 8), ei, (x, -.36, z)) for z in (1.6, 4.6, 7.4) for x in np.linspace(-3, 3, 9)]; N.fertig(T_); D['tuer'] = T_; D['spalt'] = flaechenlicht((0, 12.0, 9.4), (0, 4, 4), 3, 260, '#6ae0d0')
    [fass(x, y, 1.4, 3.3) for x, y in ((-6.4, 9), (-6.6, 5.8), (6.6, 8.4), (6.5, -6), (-6.6, -7))]; N = Netz('regal'); [N.k(hz, .9, 6.5, .2, v * 7.6, -1 + v * 2, z, .03) for v in (-1, 1) for z in (3, 5.4, 7.8)]; R = _r.Random(5); [N.add(dreh([(0, 0), (.32, 0), (.36, .5), (.2, .8), (.2, 1.0), (0, 1.0)], 12), stoff('krug%d' % (i % 3), ('#6a3a22', '#3a4a4a', '#7a6a4a')[i % 3], rau=.5), (v * 7.5, -1 + v * 2 + R.uniform(-3, 3), z + .1)) for i, (v, z) in enumerate((v, z) for v in (-1, 1) for z in (3, 5.4, 7.8) for _ in range(4))]; N.fertig(winkel=50)
    D['haengl'], D['hl'] = handlampe(); D['hl'].data.energy = 1500; D['haengl'].name = 'haengl'; N = Netz('hk'); N.add(walze(.03, 3.6, 6), ei, (0, 0, 1.9)); N.fertig(D['haengl']); D['haengl'].location = (0, -3, 9.0); D['vorn'] = flaechenlicht((-4.5, -11, 9), (0, 0, 3), 2.2, 700, '#ffc890'); D.update(junge=junge(), mia=mia(), papaf=papa('papaf', False)); D['moos'] = moosbestie(gr=1.0); D['laechler'] = laechler(gr=1.02); D['br'] = Brocken(26, 2, stoff('mortel', '#5a5c58', rau=.95)); D['br_'] = D['br'].w
    D['basis'] = [D['haengl'], D['tuer']]; D['dinge'] = [D[k] for k in ('junge', 'mia', 'papaf', 'moos', 'laechler', 'br_')]; return lichter(D)
# ------------------------------------------------ Ort x: die Treppe im Turm
def treppe():
    himmel('innen', .3); M = mauerst('#4a5250', 'mauert', .8); D = dict(asche=Asche(80, .1, 7), _ao=1, vorn=flaechenlicht((0, -300, 5), (0, -290, 5), 2.0, 1, '#ffd0a0')); N = Netz('st'); [N.k(M, 7, 1.3, 1.0, 0, 1.2 * i, .62 * i - .5, .05) for i in range(-22, 26)]; [N.k(M, 1, 62, 60, v * 4.0, 2, 1.0, .02) for v in (-1, 1)]; [N.add(rohr([(3.5 * math.cos(a), y, .52 * y + 5.0 + 4.6 * math.sin(a)) for a in np.linspace(0, PI, 14)], .5, 8), M) for y in (-20, -12, -4, 4, 12, 20)]; N.k(stoff('dunkel', '#020303', rau=1), 9, 1, 60, 0, -27, 0, .02); N.fertig(winkel=50)
    N = Netz('fk'); D['fackeln'] = [fackel(v * 3.0, y, .52 * y + 5.0, N, 380) for v, y in ((-1, -9), (1, 1), (-1, 11))]; N.fertig(gewicht=False); D['mondl'] = flaechenlicht((0, 20, 22), (0, 0, 2), 4, 2600, '#8af0dc'); D.update(junge=junge()); D['laechler'] = laechler(gr=1.0); D['dinge'] = [D['junge'], D['laechler']]; return lichter(D)
def laeuten(D, T, st=.55, tempo=3.0): a = st * math.sin(T * tempo); D['g1'].rotation_euler = (a, 0, 0); D['kl1'].rotation_euler = (-1.2 * a, 0, 0); return a
def schlaege(D, t, Z_, st=.5):
    """Glocke schlägt genau zu den Zeiten Z_ aus"""
    a = sum(st * math.exp(-1.6 * (t - z)) * math.cos((t - z) * 6) * (-1) ** i for i, z in enumerate(Z_) if t >= z); D['g1'].rotation_euler = (a, 0, 0); D['kl1'].rotation_euler = (-1.1 * a, 0, 0); return a
def stoss(t, Z_, ab=7.0): return sum(math.exp(-ab * (t - z)) for z in Z_ if t >= z)
def laufz(F, z): F.w.location.z += z
def setz_z(F, z): F.w.location.z = z
KAUERN = {**NULL, 'huefte': (.95, 0, 0), 'bauch': (.25, 0, 0), 'brust': (.30, 0, 0), 'hals': (-.2, 0, 0), 'kopf': (-.55, 0, 0), 'oberarmL': (-1.5, -.1, 0), 'oberarmR': (-1.5, .1, 0), 'unterarmL': (-1.3, 0, 0), 'unterarmR': (-1.3, 0, 0), 'beinL': (-2.1, -.15, 0), 'beinR': (-2.1, .15, 0), 'wadeL': (2.0, 0, 0), 'wadeR': (2.0, 0, 0)}
STEMM = {**NULL, 'huefte': (.28, 0, 0), 'bauch': (.15, 0, 0), 'brust': (.12, 0, 0), 'kopf': (-.1, 0, 0), 'oberarmL': (-1.55, .12, 0), 'oberarmR': (-1.55, -.12, 0), 'unterarmL': (-.35, 0, 0), 'unterarmR': (-.35, 0, 0), 'fingerL': (.9, 0, 0), 'fingerR': (.9, 0, 0), 'beinL': (-.55, 0, 0), 'beinR': (.25, 0, 0), 'wadeL': (.45, 0, 0), 'wadeR': (.2, 0, 0)}
JAGD = misch(SCHREI, {'oberarmL': (-1.1, -.7, 0), 'oberarmR': (-1.3, .6, 0), 'unterarmL': (-.6, 0, 0), 'unterarmR': (-.5, 0, 0), 'fingerL': (.5, 0, 0), 'fingerR': (.5, 0, 0), 'kiefer': (.9, 0, 0), 'huefte': (.35, 0, 0), 'bauch': (.2, 0, 0)}, .85)
def oben(D, t, T, Z_, au='ernst', st=.5):
    """Papa am Seil: jeder Schlag zieht ihn nach unten"""
    s = stoss(t, Z_, 4.5); schlaege(D, t, Z_, st); steh(D['papa'], .1, .9, -.15, T, 0, au, (0, .3), blinz=False, kopf=(-.10 + .2 * s, 0, 0), aL=(2.75 - .8 * s, -.18), aR=(2.45 - .8 * s, -.18), rumpf=(.05 + .25 * s, 0, 0)); a = hand_ort(D['papa'], 1); b = hand_ort(D['papa'], -1); k = D['kl1'].matrix_world @ Vector((0, 0, -3.6)); m = (a + b) / 2 + np.array([0, -.35, 0]); seil(D['seil'], m + np.array([0, 0, -3.0 + .8 * s]), k)
def halte(D, T, A=None, st=1.0, dr=0.0): b = .02 * math.sin(T * 35) * st; D['moos'].pose(b, 9.0, 0, PI - dr, 0, misch(STEMM, A or {}, 1)); D['tuer'].location.y = 12.6 + abs(b) * 3
def lampew(D, t, Z_): a = sum(.32 * math.exp(-1.5 * (t - z)) * math.sin((t - z) * 7) for z in Z_ if t >= z); D['haengl'].rotation_euler = (a * .5, a, 0)
def handbinden(F):
    """Papas verbrannte Hände: dick verbunden, mit dunklen Brandflecken"""
    w = stoff('verband', '#cfc2a0', '#7a3a22', rau=.95, skala=2.2, menge=.55, beule=.5, bskala=18)
    for A in (F.armL, F.armR): N = Netz('verb'); [N.k(w, 1.0 + .03 * (i % 2), 1.0 + .03 * (i % 2), .17, 0, 0, -1.06 - .135 * i, .05, (.05 * (-1) ** i, .07 * (-1) ** i, 0)) for i in range(5)]; N.fertig(A)
    return F
ORTE.update(s=gasse, t=stube, k=keller2, x=treppe, m=lambda: gasse(True))
