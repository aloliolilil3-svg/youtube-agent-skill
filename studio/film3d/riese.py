"""Der leere Riese (554): Berg-Riese aus Fels und Moos, ein verfallener Turm wächst auf seinem Rücken; in der Brust klafft ein leeres Loch, dort wo seine Kraft war. Eigene Figur."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from bestie import *; from held import klar, eisenst; from festung import mauerst, turm
import random as _r
Y, Z0 = -1.20, 8.15
def felsst(c='#474d4e', name='riesenfels'): return stoff(name, c, '#1c2022', rau=.9, skala=1.3, menge=1.0, beule=1.1, bskala=4, schmutz=.6)
def brocken(N, st, p, g, saat, rot=(0, 0, 0)):
    """kantiger Felsblock"""
    R = _r.Random(saat); P = [(g[0] * x * R.uniform(.72, 1.05), g[2] * z * R.uniform(.72, 1.05)) for x, z in ((-.5, -.22), (-.28, -.5), (.24, -.5), (.5, -.16), (.42, .30), (.10, .5), (-.36, .40))]; N.add(prisma(P, g[1]), st, p, rot)
def leerer(name='riese', gr=1.0, h=.08):
    b = mensch(schulter=2.5, brust=1.45, arm=1.36, bauch=1.0, mager=0, hals=.75)
    b['form'] += [('kopf', (0, Y + .30, Z0 + .60), (0, Y - .05, Z0 + .62), .74, .70), ('hals', (0, .35, 7.9), (0, Y + .4, Z0 + .2), .78, .62), ('kiefer', (.52, Y + .05, Z0 + .06), (.36, Y - .52, Z0 - .46), .19, .20), ('kiefer', (.30, Y - .52, Z0 - .48), (.05, Y - .72, Z0 - .50), .22, .21), ('brust', (.5, .85, 8.1), (1.3, .7, 7.4), .85, .7), ('brust', (0, 1.0, 8.4), (0, .95, 7.0), 1.0, .8), ('beinL', (.95, .05, 4.7), (1.15, -.05, 2.9), .86, .62), ('wadeL', (1.1, 0, 2.6), (1.1, .1, .5), .58, .52), ('fussL', (1.1, .2, .3), (1.15, -.75, .26), .46, .38), ('oberarmL', (2.6, .1, 7.5), (2.95, .15, 5.1), .66, .50), ('unterarmL', (2.95, .1, 4.9), (3.05, -.05, 2.6), .62, .52)]
    b['form'] += [('fingerL', (3.07 + .02 * i, -.42 + .17 * i, 7.75 - 4.55 * 1.36), (3.08 + .03 * i, -.55 + .19 * i, 7.75 - 5.30 * 1.36), .20, .15) for i in range(4)] + [('handL', (3.03, -.1, 7.75 - 3.95 * 1.36), (3.05, -.15, 7.75 - 4.5 * 1.36), .46, .50)]
    s = Bestie(name, b, hautmonster('felshaut', '#08090b', '#3d4448', None, rau=.86, beule=3.2, lack=.05, faser=(3.6, 3.6, 2.4)), h, gr); fs = felsst(); mo = stoff('moos', '#4a5a26', '#1a2410', rau=1, skala=3, menge=.9, beule=1.0, bskala=22); dk = stoff('hoehle', '#030203', rau=1); gl = leuchte('riesenauge', '#ffb030', 26)
    # Gesicht: schwere Steinstirn, Wangenplatten, runde müde Augen
    N = Netz('gesicht'); brocken(N, fs, (0, Y - .74, Z0 + 1.10), (1.75, .80, .50), 1, (.30, 0, 0)); [brocken(N, fs, (v * .52, Y - .50, Z0 + .30), (.46, .52, .62), 4 + v, (0, v * .2, v * .35)) for v in (-1, 1)]; brocken(N, fs, (0, Y - .74, Z0 + .52), (.30, .50, .66), 9, (-.12, 0, 0)); brocken(N, fs, (0, Y + .05, Z0 + 1.38), (1.3, 1.3, .5), 12)
    [N.add(kugel(.26, .16, .24, 18), dk, (v * .33, Y - .62, Z0 + .72)) for v in (-1, 1)]; [N.add(kugel(.085, .05, .06, 14), gl, (v * .33, Y - .765, Z0 + .66), (0, v * .25, 0)) for v in (-1, 1)]; [N.add(rohr([(x, Y - 1.05, Z0 + 1.02), (x * 1.02, Y - 1.10, Z0 + .84), (x * 1.0, Y - 1.04, Z0 + .84 - l)], [.05, .04, .008], 6), mo) for x, l in ((-.7, .3), (-.52, .12), (-.36, .05), (.4, .08), (.58, .18), (.74, .34))]
    N.add(kugel(.50, .30, .22, 16), dk, (0, Y - .42, Z0 - .10)); zs = stoff('riesenzahn', '#5c594c', '#22211c', rau=.8, skala=2, beule=.6, bskala=8); [N.k(zs, .10 + .03 * (i % 3), .14, .16 + .07 * (i % 2), .42 * math.sin(a), Y - .30 - .46 * math.cos(a), Z0 - .10, .04, (0, 0, a)) for i, a in enumerate(np.linspace(-1.05, 1.05, 9))]; s.teil('kopf', N, 40)
    N = Netz('unter'); [N.k(zs, .12, .14, .20, .40 * math.sin(a), Y - .30 - .44 * math.cos(a), Z0 - .32, .04, (0, 0, a)) for a in np.linspace(-1.0, 1.0, 8)]; R = _r.Random(4)
    for i in range(46): a = (1 if i % 2 else -1) * lerp(.45, 1.7, i / 45); x, y = .56 * math.sin(a), Y - .22 - .60 * math.cos(a); l = (.75 + .5 * abs(math.sin(a))) * R.uniform(.6, 1.2); N.add(rohr([(x, y, Z0 - .46), (x * 1.12, y - .10, Z0 - .46 - l * .4), (x * 1.0 + R.uniform(-.1, .1), y - .02, Z0 - .46 - l * .8), (x * .85 + R.uniform(-.12, .12), y + .06, Z0 - .46 - l)], [.10, .09, .055, .01], 6), mo)
    s.teil('kiefer', N, 50)
    # Brustloch mit Rippen aus Stein, darin der Kern (leer = aus)
    N = Netz('loch'); N.add(kugel(.62, .30, .72, 26), dk, (0, -.98, 7.12)); [N.add(rohr([(v * .16, -1.28, z), (v * .42, -1.30, z + .06), (v * .74, -1.05, z + .10)], [.05, .085, .10], 8), fs) for v in (-1, 1) for z in (6.72, 7.02, 7.34)]
    for i in range(11): a = TAU * i / 11; brocken(N, fs, (.72 * math.cos(a), -1.02 - .06 * math.sin(3 * a), 7.12 + .84 * math.sin(a)), (.40, .42, .34), 30 + i, (0, -a, 0))
    s.teil('brust', N, 35); N = Netz('kern'); N.add(kugel(.40, .20, .48, 20), leuchte('kraftkern', '#ffc040', 22), (0, 0, 0)); s.kern = s.teil('brust', N, 80); s.kern.location = Vector(s.kern.location) + Vector((0, -1.24, 7.12)) - Vector(s.kn['brust'][0]) * 0
    # Felsplatten, Moos, Turmruine auf dem Rücken
    N = Netz('rueck'); R = _r.Random(11)
    for i in range(26): v = -1 if i % 2 else 1; brocken(N, fs, (v * R.uniform(.2, 1.9), R.uniform(.7, 1.6), R.uniform(6.9, 8.9)), (R.uniform(.6, 1.2), R.uniform(.6, 1.1), R.uniform(.5, .9)), 60 + i, (R.uniform(-.5, .5), R.uniform(-.5, .5), R.uniform(0, 3)))
    M = mauerst('#6a665c', 'ruine', .35); turm(N, 1.75, .95, .55, 2.4, M, None, None, 8, 5, True, 8.2); turm(N, -.95, 1.75, .40, 2.7, M, stoff('ruinendach', '#2a2c34', '#101116', rau=.7), None, 8, 6, False, 8.2); turm(N, -1.5, 1.25, .42, 1.2, M, None, None, 8, 7, True, 8.3); [N.add(kugel(R.uniform(.25, .5), R.uniform(.25, .45), .16, 14), mo, (R.uniform(-1.9, 1.9), R.uniform(.2, 1.5), 8.55 + R.uniform(0, .25))) for _ in range(16)]; s.teil('brust', N, 35)
    for v, t in ((1, 'L'), (-1, 'R')):
        N = Netz('schulter' + t); [brocken(N, fs, (v * (2.35 + .22 * i), .05 + .2 * (i - 1), 8.05 - .30 * i), (1.25, 1.35, .62), 90 + i + v, (.2 * (i - 1), v * .45, .3 * i)) for i in range(3)]; [N.add(kugel(.42, .5, .14, 14), mo, (v * (2.2 + .3 * i), .1, 8.38 - .22 * i), (0, v * .5, 0)) for i in range(2)]
        for i in range(12): x = v * (2.0 + .1 * i); N.add(rohr([(x, -.45, 7.9), (x + .04, -.62, 7.4), (x, -.5, 6.9 - .3 * R.random())], [.07, .05, .01], 6), mo)
        s.teil('oberarm' + t, N, 35); N = Netz('unterarm' + t); [brocken(N, fs, (v * 2.95, .10, 7.75 - 2.45 * 1.36 - .55 * i), (.72, .80, .55), 120 + i + v, (0, 0, .5 * i)) for i in range(3)]; s.teil('unterarm' + t, N, 35)
        N = Netz('knie' + t); brocken(N, fs, (v * .95, -.42, 2.75), (.75, .5, .8), 140 + v); brocken(N, fs, (v * 1.0, -.2, 1.5), (.66, .7, .7), 150 + v); s.teil('wade' + t, N, 35)
    
    N = Netz('schurz'); R = _r.Random(21); wu = stoff('wurzel', '#3a2c1c', '#140e08', rau=.95, skala=2, streck=(5, 5, .6), beule=.9, bskala=10)
    for i in range(44): a = TAU * i / 44; x, y = 1.25 * math.cos(a), .15 + 1.0 * math.sin(a); l = R.uniform(1.0, 2.6); N.add(rohr([(x * .9, y * .9, 5.5), (x * 1.05, y * 1.1, 5.0), (x * 1.1 + R.uniform(-.1, .1), y * 1.15, 5.0 - l * .5), (x * 1.05 + R.uniform(-.2, .2), y * 1.1, 5.0 - l)], [.16, .15, .09, .015], 7), wu if i % 3 else mo)
    [brocken(N, fs, (1.2 * math.cos(a), .1 + 1.0 * math.sin(a), 5.35), (.7, .7, .5), 170 + i, (0, 0, a)) for i, a in enumerate(np.linspace(0, TAU, 9)[:-1])]; s.teil('huefte', N, 40)
    for v, t in ((1, 'L'), (-1, 'R')): N = Netz('bein' + t); [brocken(N, fs, (v * (1.05 + .1 * i), -.62 + .1 * i, 4.2 - .65 * i), (.95, .5, .7), 190 + 3 * i + v, (0, v * .15, .1 * i)) for i in range(2)]; s.teil('bein' + t, N, 35)
    s.tuecher = []; return s
def kern(s, q, T=0.0): q = max(q, .001); f = q * (1 + .08 * math.sin(T * 7)); s.kern.scale = (f, f, f); s.kern.hide_render = bool(q < .02)
if __name__ == '__main__':
    leer(); himmel('sturm', .5); rechnen(360, 640, 3); bpy.context.scene.cycles.use_light_tree = False; N = Netz('b'); N.k(stoff('bod', '#6a5a48', rau=.8), 200, 200, 1, 0, 0, -.5); N.fertig(); sonne(5, '#ffd0a0', (-8, -9, 9), 1); sonne(3, '#6ab0ff', (9, 6, 6), 2); s = leerer(); s.pose(0, 0, 0, .25, 0, {'kiefer': (float(sys.argv[2]), 0, 0), 'brust': (.12, 0, 0), 'kopf': (.05, 0, 0), 'oberarmL': (-.5, -.35, 0), 'oberarmR': (-.2, .3, 0), 'unterarmL': (-.9, 0, 0), 'unterarmR': (-.5, 0, 0)}); kern(s, float(sys.argv[4]))
    kamera(*(((0, -19, 3.0), (0, 0, 5.8), 56) if sys.argv[3] == 'g' else ((.6, -8.6, 5.9), (0, 0, 7.9), 52)))
    bild(sys.argv[1])
