"""Wesen für „My Watch Turns Me Into MONSTERS“ (548). Alles eigene Erfindungen: Felsling, Glutschwinge, Sternkoloss, Türwächter, Lichtgestalt; Feinde: Himmelsschlund (klein/groß), Sonnenfresser. Dazu die blaue Uhr mit dem drehbaren Dreieck."""
from bestie import *; from bestie import _kopfform, _maske
from nachtvolk import _zotteln
import random as _r
BLAU = '#2aa8ff'
def dreieck_pts(r): return [(r * math.sin(a), r * math.cos(a)) for a in (0, TAU / 3, 2 * TAU / 3)]
def brustdreieck(s, y=-1.55, z=7.35, r=.42, c=BLAU):
    """das Zeichen der Uhr leuchtet in jedem Alien in der Brust"""
    N = Netz('zeichen'); P = dreieck_pts(r); N.add(prisma([(x * 1.35, w * 1.35) for x, w in P], .30), stoff('fassung', '#0c1c34', rau=.3, metall=.8), (0, y + .06, z)); N.add(prisma(P, .34), leuchte('zeichen' + c, c, 9), (0, y, z)); s.teil('brust', N, 20)
def uhr(eltern, name='uhr', pos=(0, -.47, -1.02), gr=1.0):
    """Blaue Uhr: sechseckiges Gehäuse, fünf Marken (die oberste weiß), in der Mitte das leuchtende Dreieck. .dreh(q): 0..1 rund herum"""
    W = punkt(name, eltern, pos); W.scale = (gr,) * 3; b = stoff('uhrblau', '#0f4fc0', '#07225c', rau=.22, metall=.55, lack=1.0, skala=3, menge=.4); d = stoff('uhrdunkel', '#060a14', rau=.12, lack=1.0); si = stoff('uhrsilber', '#a8bccc', '#5a6c7c', rau=.28, metall=.95); N = Netz(name)
    if eltern is not None: N.k(d, 1.03, 1.03, .34, 0, .47, 0, .06); [N.k(b, 1.06, 1.06, .07, 0, .47, v * .15, .03) for v in (-1, 1)]
    six = lambda r: [(r * math.sin(TAU * (i + .5) / 6), r * math.cos(TAU * (i + .5) / 6)) for i in range(6)][::-1]
    N.add(prisma(six(.50), .22), b, (0, -.09, 0), glatt=False); N.add(prisma(six(.44), .06), si, (0, -.21, 0), glatt=False); N.add(prisma(six(.405), .06), d, (0, -.225, 0), glatt=False)
    MK = []
    for i in range(5): a = TAU * i / 5; q = (.325 * math.sin(a), -.262, .325 * math.cos(a)); N.add(kugel(.036, .015, .036, 10), si, q); M_ = Netz(name + 'm'); M_.add(kugel(.034, .024, .034, 10), leuchte('marke%d' % (i == 0), '#ffffff' if i == 0 else '#2a78d8', 7 if i == 0 else 2.2), q); MK.append(M_.fertig(W, gewicht=False))
    N.k(si, .10, .12, .16, .50, -.09, 0, .03); N.fertig(W, winkel=30); T = punkt(name + 'd', W, (0, -.262, 0)); N = Netz(name + 'dr'); P = [(0, .285), (.165, -.165), (-.165, -.165)]; N.add(prisma([(x * 1.2, z * 1.14) for x, z in P][::-1], .04), si, (0, 0, 0), glatt=False); N.add(prisma(P[::-1], .06), leuchte('uhrlicht', BLAU, 10), (0, -.012, 0), glatt=False); N.add(kugel(.022, .015, .022, 8), leuchte('uhrspitze', '#ffffff', 14), (0, -.045, .20)); N.fertig(T, winkel=20); T['uhr'] = 1; return W, T, MK
def drehe(T, q): T.rotation_euler = (0, TAU * q, 0)
# ------------------------------------------------ Seine Gestalten
def felsling(name='felsling', gr=1.0, h=.08):
    """Haut wie schwarzer Fels: breit, kein Hals, ein einziger blauer Sehschlitz, Basaltsäulen auf dem Rücken"""
    b = mensch(schulter=2.75, brust=1.6, arm=1.08, bauch=1.1, mager=-.22, hals=-.2); b['form'] += [('brust', (.7, .9, 7.4), (2.0, .5, 8.0), .9, .7), ('unterarmL', (3.0, -.05, 5.2), (3.15, -.15, 3.9), .75, 1.0), ('oberarmL', (2.75, .1, 7.9), (3.1, .1, 6.6), 1.0, .72), ('beinL', (.95, 0, 4.7), (1.05, 0, 3.0), .82, .66), ('wadeL', (1.05, .05, 2.6), (1.1, .05, .5), .66, .72), ('bauch', (0, .1, 5.4), (0, .1, 6.4), 1.15, 1.35)]
    s = Bestie(name, b, hautmonster('basalt', '#05070b', '#2a3240', BLAU, 11.0, risse=.50, rau=.62, lack=.1, beule=1.6, rissgr=.75, ohne=99, kern_=(0, -.4, 7.0, 3.6)), h, gr); st = stoff('basaltst', '#1c232e', '#07090e', rau=.7, skala=2, beule=.9, bskala=6); R = _r.Random(3); N = Netz('saeulen')
    for i in range(30): x = R.uniform(-2.3, 2.3); z = R.uniform(6.6, 8.6) - .12 * x * x; l = R.uniform(.8, 2.0); N.add(walze(R.uniform(.16, .34), l, 6), st, (x, 1.0 + .2 * R.random(), z), (-.75 + R.uniform(-.25, .25), R.uniform(-.3, .3) + x * .12, 0))
    s.teil('brust', N, 20); N = Netz('kopfst'); N.k(st, 1.75, 1.5, 1.15, 0, -.55, 8.95, .28); N.k(st, 2.0, .9, .42, 0, -1.0, 9.38, .12, (.12, 0, 0)); N.k(leuchte('schlitz', BLAU, 26), 1.25, .1, .15, 0, -1.32, 9.02, .04); s.teil('kopf', N, 30); N = Netz('kieferst'); N.k(st, 1.45, 1.3, .55, 0, -.75, 8.25, .16); [N.k(st, .2, .25, .34, x, -1.38, 8.52, .05) for x in (-.5, -.17, .17, .5)]; s.teil('kiefer', N, 30)
    for q, v in (('L', 1), ('R', -1)): N = Netz('faust'); [N.add(walze(.22, 1.1, 6), st, (v * (2.75 + .3 * i), -.35, 4.5 + .25 * (i % 2)), (.2, v * .15, 0)) for i in range(3)]; s.teil('unterarm' + q, N, 20)
    brustdreieck(s, -1.85, 7.3, .5); return s
def glutschwinge(name='schwinge', gr=1.0, h=.07):
    """Flügel aus Feuer: schlank, glühende Risse, langer Hinterkopf, zwei Flügel aus lauter Flammenzungen"""
    b = _kopfform(mensch(schulter=1.7, brust=1.0, arm=1.1, bauch=.6, mager=.18, hals=.7), -.95, 8.75); b['form'] += [('kopf', (0, -.6, 9.5), (0, 1.9, 10.3), .60, .08), ('kopf', (.35, -.4, 9.5), (.7, 1.5, 10.0), .28, .05)]
    s = Bestie(name, b, hautmonster('gluthaut', '#120806', '#4a2016', '#ff6a10', 13.0, risse=.58, rau=.4, rissgr=1.4, ohne=99, kern_=(0, -.3, 7.0, 4.2)), h, gr); kst = stoff('glutkn', '#2a1410', '#0a0404', rau=.35, lack=.6); _maske(s, kst, leuchte('glutaug', '#ffd060', 60), -.95, 8.75, lambda y, z: [([(.4, y + .2, z + .9), (.9, y + 1.0, z + 1.5), (1.1, y + 2.4, z + 1.9)], .2)]); s.schwing = {}
    for q, v in (('L', 1), ('R', -1)):
        P = punkt(name + '_fl' + q, s.g['brust']); P.location = (0, 0, 0); s.schwing[v] = P; A = punkt(name + '_fa' + q, P, (v * .7, .9, 7.8)); s.schwing[v] = A; N = Netz('fluegel'); N.add(rohr([(0, 0, 0), (v * 2.4, .5, 1.5), (v * 4.6, .7, 1.3), (v * 6.4, .8, .5)], [.30, .24, .17, .05], 10), kst); R = _r.Random(5)
        for lage, (fa, st, l0, dk) in enumerate((('#ff3a06', 5, 5.2, .52), ('#ff8a18', 8, 4.2, .40), ('#ffe08a', 13, 2.6, .26))):
            for i in range(13):
                t = (i + .5) / 13; p = np.array([v * 6.3 * t, .15 + .75 * t + .10 * lage, 1.5 * math.sin(PI * min(1, t * 1.15) * .72) + .02]); a = lerp(-1.5, .55, t); l = l0 * (1 - .45 * abs(t - .55)) * R.uniform(.82, 1.15); u = np.array([v * math.cos(a) * (1 if t > .3 else .4), .10, math.sin(a)]); u /= np.linalg.norm(u); w = np.array([-u[2] * v, 0, u[0] * v]); N.add(rohr([p + u * l * q_ + w * .30 * math.sin(q_ * 5 + i) * q_ for q_ in np.linspace(0, 1, 8)], [dk * (.55 + .9 * q_) * (1 - q_) ** .55 + .01 for q_ in np.linspace(0, 1, 8)], 8, platt=.25), leuchte('flamme%d' % lage, fa, st))
        o = N.fertig(A, winkel=60, gewicht=False); o.visible_shadow = False
    brustdreieck(s, -1.25, 7.3, .40); return s
def fluegelschlag(s, a): s.schwing[1].rotation_euler = (0, -a, .25 * a); s.schwing[-1].rotation_euler = (0, a, -.25 * a)
def sternkoloss(name='koloss', gr=1.0, h=.08):
    """Seine stärkste Gestalt: tiefblauer Riese voller Sterne, goldener Kamm, sechs Augen"""
    b = _kopfform(mensch(schulter=2.6, brust=1.45, arm=1.12, bauch=.95, mager=-.10, hals=.5), -.95, 8.55); s = Bestie(name, b, hautmonster('sternhaut', '#060a24', '#223a8a', '#8ad8ff', 14.0, risse=.42, rau=.28, lack=.8, rissgr=.8, ohne=99, kern_=(0, -.2, 6.8, 5.0)), h, gr); go = stoff('sterngold', '#d8a840', '#7a5214', rau=.25, metall=.95, skala=2); Y, Z = -.95, 8.55
    _maske(s, go, leuchte('sternaug', '#d8f4ff', 50), Y, Z, lambda y, z: [([(.2 + .22 * i, y + .15 * i, z + .95 - .08 * i), (.5 + .5 * i, y + .5 + .2 * i, z + 2.4 - .35 * i), (.6 + .75 * i, y + .9 + .3 * i, z + 3.5 - .75 * i)], .20) for i in range(4)]); N = Netz('mehraugen'); [N.add(kugel(.085, .06, .085, 12), leuchte('sternaug', '#d8f4ff', 50), (v * (.30 + .10 * i), Y - .42 + .16 * i, Z + .98 + .20 * i)) for v in (-1, 1) for i in range(2)]; s.teil('kopf', N)
    for q, v in (('L', 1), ('R', -1)): N = Netz('schulterp'); [N.k(go, 1.7 - .25 * i, 1.7 - .2 * i, .34, v * (2.5 + .16 * i), .05, 8.15 - .36 * i, .12, (0, v * .45, 0)) for i in range(3)]; s.teil('oberarm' + q, N, 30)
    brustdreieck(s, -1.72, 7.3, .55); return s
def tuerwaechter(name='tuer', gr=1.0, h=.06):
    """Kann nicht kämpfen, nur Türen öffnen: lang, dünn, blass, statt Kopf ein schwebender Ring voller Sternenlicht, Robe aus Bändern"""
    b = mensch(schulter=1.35, brust=.8, arm=1.35, bauch=.5, mager=.5, hals=.2); b['form'] = [q for q in b['form'] if q[0] not in ('hals', 'kopf', 'kiefer')] + [('hals', (0, .1, 7.9), (0, .05, 8.2), .30, .16)]; s = Bestie(name, b, hautmonster('blasshaut', '#1c2640', '#8a9cc4', None, rau=.40, lack=.5, beule=.5), h, gr); go = stoff('ringgold', '#e0c070', '#8a6420', rau=.2, metall=.95); N = Netz('kopfring'); K = lambda r, z=9.75: [(r * math.sin(a), -.1, z + r * math.cos(a)) for a in np.linspace(0, TAU, 60)]
    N.add(rohr(K(1.25), .17, 12), go); N.add(rohr(K(1.0), .06, 8), leuchte('ringlicht', '#9ae0ff', 16)); N.add(kugel(.17, .17, .17, 20), leuchte('ringkern', '#ffffff', 20), (0, -.1, 9.75)); [N.add(kugel(.10, .05, .22, 10), go, (1.55 * math.sin(a), -.1, 9.75 + 1.55 * math.cos(a)), (0, a, 0)) for a in np.linspace(0, TAU, 13)[:-1]]; s.teil('kopf', N, 60); m = stoff('band', '#24407a', '#101c3c', rau=.8, skala=3); _zotteln(s, 'huefte', m, 190, lambda R: ((lambda a: ((.95 * math.sin(a), -.75 * math.cos(a), 5.5), (.55 * math.sin(a), -.55 * math.cos(a), 0)))(R.uniform(0, TAU))), (4.0, 5.2), 5, .17); _zotteln(s, 'brust', stoff('bandhell', '#c8a850', '#6a5018', rau=.5, metall=.5), 46, lambda R: ((lambda a: ((1.45 * math.sin(a), -.75 * math.cos(a) + .05, 8.05), (.6 * math.sin(a), -.6 * math.cos(a), 0)))(R.uniform(0, TAU))), (.8, 1.5), 4, .12); _zotteln(s, 'brust', m, 40, lambda R: ((R.uniform(-1.3, 1.3), .55, 8.0), (0, .4, 0)), (2.5, 4.0), 6, .12); brustdreieck(s, -1.0, 7.4, .34); return s
# ------------------------------------------------ Die Feinde
def himmelsschlund(name='schlund', gr=1.0, h=.08, gross=False):
    """Kommt durch den Riss: blasse, nasse Haut, der ganze Kopf ist ein senkrechtes Maul mit rotem Schlund"""
    b = mensch(schulter=2.4, brust=1.35, arm=1.3, bauch=.7, mager=.22, hals=.6); b['form'] += [('kopf', (.34, -.3, 8.6), (.42, -1.0, 10.2), .52, .40), ('hals', (0, .1, 8.0), (0, -.3, 8.8), .60, .55)] + [('brust', (0, .95, 8.2 - .55 * i), (0, 2.0 - .1 * i, 8.9 - .55 * i), .26, .03) for i in range(5)]
    s = Bestie(name, b, hautmonster('schlundhaut2' if gross else 'schlundhaut', '#0c0a14' if gross else '#0e1014', '#54405e' if gross else '#3c4a50', None, rau=.24, lack=1.0, beule=1.2), h, gr); z_ = knochenst('#e8e0d0', 'schlundzahn'); N = Netz('schlund'); N.add(kugel(.30, .5, .95, 20), leuchte('schlundrot', '#ff1c10', 7), (0, -.72, 9.45))
    for v in (-1, 1): [N.add(rohr([(v * .52, -1.1 - .30 * math.sin(PI * i / 10), 8.62 + .165 * i), (v * .26, -1.42 - .30 * math.sin(PI * i / 10), 8.62 + .165 * i), (v * -.02, -1.40 - .32 * math.sin(PI * i / 10), 8.60 + .165 * i)], [.085, .06, .008], 8), z_) for i in range(11)]; [N.add(kugel(.11, .11, .11, 10), leuchte('schlundaug', '#ff5a30', 30), (v * (.80 + .05 * (i % 2)), -.78 + .20 * i, 9.0 + .42 * i)) for i in range(3)]; gross and [horn([(v * .7, -.2, 9.6 + .3 * i), (v * (1.6 + .4 * i), .2, 10.1 + .6 * i), (v * (1.7 + .5 * i), -.4, 11.2 + .7 * i)], .24, z_, N) for i in range(3)]
    s.teil('kopf', N, 50); N = Netz('fangarme'); hm = stoff('fangarm' + str(gross), '#2a1c30' if gross else '#26282c', '#08070a', rau=.25, lack=1.0, beule=.6); R = _r.Random(8)
    for v in (-1, 1):
        for i in range(3): W = [(v * (.8 + .3 * i), .8, 7.9 - .7 * i), (v * (2.4 + .5 * i), 1.8, 9.6 - 1.2 * i), (v * (4.2 + .5 * i), .9, 10.2 - 2.1 * i), (v * (5.2 + .3 * i), -.6, 9.0 - 2.4 * i), (v * (4.9 + .3 * i), -1.9, 7.9 - 2.4 * i)]; T_ = np.linspace(0, 4, 17); W = [tuple(np.interp(q, range(5), [w[k] for w in W]) for k in range(3)) for q in T_]; W = [W[0]] + [tuple((np.array(W[j - 1]) + 2 * np.array(W[j]) + np.array(W[j + 1])) / 4) for j in range(1, 16)] + [W[-1]]; N.add(rohr(W, [.34 * (1 - .8 * q / 4) for q in T_], 10), hm); N.add(rohr([W[-2], W[-1], tuple(np.array(W[-1]) + (-.25 * v, -.9, -.8))], [.10, .16, .01], 8), z_)
    [N.add(rohr([(R.uniform(-.2, .2), .9, 8.6 - .3 * i), (0, 1.9, 9.6 - .32 * i), (0, 2.5, 10.6 - .4 * i)], [.17, .10, .01], 7), z_) for i in range(8)]; s.teil('brust', N, 50); return s
def sonnenfresser(name='sonnenfresser', gr=1.0, h=.08):
    """Etwas hat die Sonne gefressen: pechschwarzes Gerippe, in den Rippen brennt die gestohlene Sonne, Krone aus schwarzen Strahlen"""
    b = _kopfform(mensch(schulter=2.3, brust=1.0, arm=1.28, bauch=.35, mager=.42, hals=.6), -.95, 8.6); s = Bestie(name, b, hautmonster('russhaut', '#010102', '#14100e', '#ff7a10', 8.0, risse=.40, rau=.5, rissgr=1.2, ohne=99, kern_=(0, -.6, 7.0, 2.8)), h, gr); k = stoff('russkn', '#17120f', '#040303', rau=.35, lack=.5, beule=.4); Y, Z = -.95, 8.6
    _maske(s, k, leuchte('sonnenaug', '#fff0b0', 90), Y, Z, lambda y, z: [([(.10 + .2 * i, y + .15 * i, z + 1.0 - .05 * i), (.35 + .75 * i, y + .3 * i, z + 2.8 - .45 * i), (.45 + 1.05 * i, y + .35 * i, z + 4.4 - .95 * i)], .19) for i in range(5)], knochenst('#d8c8a0', 'sonnenzahn')); N = Netz('sonne'); N.add(kugel(1.05, .85, 1.05, 40), leuchte('sonnenkern', '#ffa830', 14), (0, -.95, 6.75)); N.add(kugel(.75, .72, .75, 30), leuchte('sonnenmitte', '#fff2c0', 26), (0, -1.20, 6.75)); s.teil('brust', N, 80); N = Netz('rippen')
    for i in range(6): z = 7.9 - .42 * i; [N.add(rohr([(v * .95, .15, z + .15), (v * 1.45, -.75, z), (v * 1.0, -1.65, z - .15), (v * .18, -1.98, z - .22)], [.17, .16, .13, .07], 10), k) for v in (-1, 1)]
    N.add(rohr([(0, -2.0, 8.0), (0, -2.05, 5.6)], .14, 10), k); s.teil('brust', N, 60); return s
if __name__ == '__main__':
    import sys
    leer(); himmel('sturm', .8); rechnen(400, 711, 4); w = sys.argv[1].split(','); N = Netz('b'); N.k(stoff('bod', '#2a2c34', rau=.8), 200, 200, 1, 0, 0, -.5); N.fertig(); sonne(5, '#ffe8d0', (-8, -9, 9), 1); sonne(3, '#6aa0ff', (9, 2, 6), 2)
    F = dict(fels=felsling, glut=glutschwinge, stern=sternkoloss, tuer=tuerwaechter, schlund=himmelsschlund, sonne=sonnenfresser); X = {'kiefer': (.55, 0, 0), 'oberarmL': (-.3, -.35, 0), 'oberarmR': (-.1, .35, 0), 'unterarmL': (-.7, 0, 0), 'unterarmR': (-.4, 0, 0)}
    for n in w:
        if n == 'uhr':
            from held import Held
            J = Held('j', '#e0ac88', ('kurz', '#241a16', None), dict(iris='#3a7ac8'), dict(art='volk', c='#3a4658', c2='#c8c4bc', hose='#22262e', arm='aermel', ca='#c8c4bc'), saat=3); U, T, _ = uhr(J.armL); drehe(T, .2); J.pose(0, 0, aL=(1.5, -.35)); J.gesichtsbild('ernst', (0, .6), 0); bpy.context.view_layer.update(); p = U.matrix_world.translation; kamera((p.x - .7, p.y - 2.6, p.z + 3.0), (p.x, p.y, p.z), 40)
        else: s = F[n](); s.pose(0, 0, 0, .25, 0, X); kamera((0, -17, 3.2), (0, 0, 6.6), 62)
        bild(f'{sys.argv[2]}_{n}.png'); (n != 'uhr') and s.pose(0, 0, -90)
