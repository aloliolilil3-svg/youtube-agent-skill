"""Das Namenlose (552): gekrümmtes schwarzes Wesen aus lauter schreienden Mündern (jeder Schrei macht es größer), langes schwarzes Haar, blasses Gesicht ohne Nase, große traurige Augen, rotes Band an der Kralle. Eigene Figur."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from bestie import *; from held import klar, Tuch, malstoff
import random as _r
from mathutils.bvhtree import BVHTree
Y, Z0 = -1.15, 8.45
def maul(s, b, bv, start, ziel, br, saat):
    """ein kleiner schreiender Mund auf der Haut: Lippe, dunkler Schlund, Zähne. -> Objekt, dessen Höhe man skaliert (auf/zu)"""
    q, n, _, _ = bv.ray_cast(Vector(start), (Vector(ziel) - Vector(start)).normalized())
    if q is None: return None
    R = _r.Random(saat); N = Netz('maul'); dk = stoff('schlund', '#0a0204', '#200408', rau=.35, lack=.6); li = stoff('lippe', '#6e2a30', '#1c0a10', rau=.32, skala=3, beule=.5, bskala=14, lack=.7); za = knochenst('#e2dccb', 'mundzahn'); N.add(kugel(br, br * .64, .035, 20), dk, (0, 0, .03)); N.add(rohr([(br * 1.04 * math.cos(a), br * .68 * math.sin(a), .05 + .03 * math.sin(3 * a)) for a in np.linspace(0, TAU, 25)[:-1]], [br * (.20 + .06 * math.sin(5 * a)) for a in np.linspace(0, TAU, 25)[:-1]], 8, False), li)
    for v in (-1, 1):
        for i in range(8): x = br * .84 * (2 * (i + .5) / 8 - 1); yy = v * .62 * br * math.sqrt(max(0, 1 - (x / br) ** 2)); l = br * R.uniform(.30, .52); N.add(rohr([(x, yy, .07), (x * .98, yy - v * l * .55, .13), (x * .95, yy - v * l, .10)], [br * .11, br * .09, .006], 6), za)
    o = N.fertig(s.g[b], winkel=60, gewicht=False); s.netze.append(o); m = n.to_track_quat('Z', 'Y'); o.rotation_mode = 'QUATERNION'; from mathutils import Quaternion
    o.rotation_quaternion = m @ Quaternion((0, 0, 1), R.uniform(-.5, .5)); K = s.kn[b][0]; o.location = tuple(q + n * .015 - Vector(K)) if s.relativ else tuple(q + n * .015); return o
def namenlos(name='namenlos', gr=1.0, h=.075):
    b = mensch(schulter=2.05, brust=1.05, arm=1.46, bauch=.62, mager=.25, hals=.8); b['form'] += [('kopf', (0, Y + .30, Z0 + .62), (0, Y + .02, Z0 + .60), .70, .66), ('hals', (0, .3, 8.0), (0, Y + .35, Z0 + .2), .55, .44), ('kiefer', (.46, Y + .05, Z0 + .10), (.28, Y - .46, Z0 - .42), .16, .15), ('kiefer', (.22, Y - .44, Z0 - .42), (.05, Y - .66, Z0 - .44), .17, .16), ('brust', (.3, .75, 8.0), (.9, .7, 7.3), .62, .5), ('brust', (0, .8, 8.2), (0, .85, 7.0), .55, .5)]
    s = Bestie(name, b, hautmonster('teerhaut', '#040406', '#1d2130', None, rau=.28, beule=1.5, lack=.6, faser=(5, 5, .8)), h, gr); s.relativ = False; me = s.o.data; bv = BVHTree.FromPolygons([tuple(q) for q in s.P[:, :3]], [tuple(p.vertices) for p in me.polygons]); ms = stoff('blass', '#8f8a8a', '#4c4854', rau=.38, skala=1.4, menge=.6, beule=.22, bskala=5, lack=.35); dk = stoff('hoehle', '#030203', rau=1); gl = leuchte('namenauge', '#dfe8ff', 14)
    # blasses Gesicht: ganz glatt, nur Augenhöhlen; Tränenspuren aus Teer
    N = Netz('gesicht'); F = [('m', (0, Y - .16, Z0 + 1.10), (0, Y - .30, Z0 + .55), .50, .52), ('m', (.42, Y - .34, Z0 + .42), (.22, Y - .56, Z0 + .10), .20, .17), ('m', (.10, Y - .60, Z0 + 1.04), (.46, Y - .42, Z0 + 1.02), .13, .10)]; F += [(q, (-a[0], *a[1:]), (-c[0], *c[1:]), u, v) for q, a, c, u, v in F if a[0] or c[0]]; P_, Fa = giess(F, .04, .12); N.add((P_, [tuple(q) for q in Fa]), ms); bg = BVHTree.FromPolygons([tuple(q) for q in P_], [tuple(int(i) for i in q) for q in Fa])
    yf = lambda x, z: bg.ray_cast(Vector((x, Y - 4, z)), Vector((0, 1, 0)))[0].y
    for v in (-1, 1): y = yf(v * .29, Z0 + .74); N.add(kugel(.235, .12, .30, 18), dk, (v * .29, y + .035, Z0 + .74), (0, -v * .30, 0)); N.add(kugel(.088, .05, .10, 14), gl, (v * .27, y - .075, Z0 + .73))
    te = stoff('teer', '#050406', rau=.2, lack=.8)
    for x0, dx, z1 in ((-.30, -.05, -.25), (.30, .04, -.30), (-.22, .02, .05), (.36, .06, .02)):
        Q = [bg.ray_cast(Vector((x0 + dx * t + .012 * math.sin(t * 9), Y - 4, Z0 + lerp(.56, z1, t))), Vector((0, 1, 0)))[0] for t in np.linspace(0, 1, 12)]; Q = [tuple(q) for q in Q if q]; len(Q) > 3 and N.add(rohr(Q, [.035 * (1 - .5 * i / len(Q)) for i in range(len(Q))], 6), te)
    N.add(kugel(.40, .24, .22, 16), dk, (0, Y - .42, Z0 - .10)); gebiss(N, knochenst('#d8cfb8', 'nameszahn'), Y - .30, Z0 - .06, .33, .40, 13, .24); s.teil('kopf', N, 60); N = Netz('unter'); gebiss(N, knochenst('#d8cfb8', 'nameszahn'), Y - .26, Z0 - .30, .29, .38, 13, .20, -1); s.teil('kiefer', N)
    # Haar: lange nasse Strähnen
    R = _r.Random(7); N = Netz('haar'); hs = stoff('nasshaar', '#07070c', '#1c1e2c', rau=.30, skala=6, streck=(1, 1, .1), beule=.8, bskala=18, lack=.6)
    N.add(kugel(.63, .60, .74, 26), hs, (0, Y + .16, Z0 + .92)); C = np.array([0, Y - .15, Z0 + .84]); E_ = np.array([.62, .74, .86])
    for i in range(70):  # Pony: vom Scheitel über die Stirn, rahmt das Gesicht wie ein Vorhang
        v = -1 if i % 2 else 1; q = (i // 2) / 34; az = v * (lerp(.98, 1.95, q) if i % 11 else .62) + R.uniform(-.05, .05); l = lerp(.9, 3.4, min(1, q * 1.6)) + R.uniform(-.35, .4); W = [tuple(C + E_ * np.array([math.sin(az * min(1, .25 + u)) * math.cos(el), -math.cos(az * min(1, .25 + u)) * math.cos(el), math.sin(el)]) * 1.04) for u, el in ((0, 1.50), (.25, 1.15), (.5, .75), (.75, .35), (1, 0))]; x0, y0, z0 = W[-1]; W += [(x0 * (1 + .10 * t) + .05 * math.sin(5 * t + i), y0 + .10 * t, z0 - l * t) for t in (.25, .5, .75, 1.0)]; N.add(rohr(W, [.07, .10, .11, .11, .10, .09, .07, .04, .008], 7), hs)
    for i in range(64):
        a = lerp(-.30, PI + .30, (i + R.uniform(-.3, .3)) / 63); x, yy = .60 * math.cos(a), Y + .16 + .62 * math.sin(a); l = R.uniform(2.6, 4.6) * (1 if math.sin(a) > .25 else .62); aus = R.uniform(.10, .45); W = [(x * .15, Y + .10, Z0 + 1.44), (x * .85, lerp(Y + .1, yy, .8), Z0 + 1.18)] + [(x * (1.12 + aus * t) + .10 * math.sin(4 * t + i), yy + (.10 + .5 * t) * (math.sin(a) > .2) + .06 * math.cos(5 * t + i), Z0 + .85 - l * t) for t in np.linspace(0, 1, 7)]; N.add(rohr(W, [.10, .14, .13, .12, .10, .085, .06, .035, .008], 7), hs)
    s.teil('kopf', N, 70); s.maeuler = []
    # Münder überall
    for k, (bn, st, zi, br) in enumerate([('brust', (.55, -4, 7.35), (.55, 0, 7.35), .60), ('brust', (-.62, -4, 7.15), (-.62, 0, 7.15), .54), ('brust', (.02, -4, 6.75), (.02, 0, 6.75), .46), ('bauch', (.30, -4, 6.05), (.30, 0, 6.05), .46), ('bauch', (-.28, -4, 5.70), (-.28, 0, 5.70), .26), ('brust', (1.25, -4, 7.75), (1.25, 0, 7.75), .25), ('brust', (-1.25, -4, 7.70), (-1.25, 0, 7.70), .28), ('brust', (.8, 4, 7.6), (.8, 0, 7.6), .40), ('brust', (-.7, 4, 7.0), (-.7, 0, 7.0), .36), ('huefte', (-.5, -4, 4.9), (-.5, 0, 4.9), .24)] + [q for v in (-1, 1) for q in (('oberarmL' if v > 0 else 'oberarmR', (v * 5, -1.5, 7.3), (v * 2.2, .1, 7.2), .30), ('oberarmL' if v > 0 else 'oberarmR', (v * 2.35, -4, 6.0), (v * 2.35, 0, 6.0), .22), ('unterarmL' if v > 0 else 'unterarmR', (v * 2.55, -4, 3.9), (v * 2.55, 0, 3.9), .20), ('beinL' if v > 0 else 'beinR', (v * .9, -4, 3.9 + .2 * v), (v * .9, 0, 3.9 + .2 * v), .26), ('wadeL' if v > 0 else 'wadeR', (v * .95, -4, 1.9), (v * .95, 0, 1.9), .16))]):
        o = maul(s, bn, bv, st, zi, br, k); o and s.maeuler.append(o)
    # rotes Band am linken Zeigefinger
    fx, fy, fz = 2.05 + .58, -.47, 7.75 - 4.95 * 1.46; N = Netz('band'); rs = stoff('rotband', '#c01420', '#6a0810', rau=.55, skala=4, beule=.3, bskala=20); [N.add(rohr([(fx + .15 * math.cos(a), fy + .15 * math.sin(a), fz + dz) for a in np.linspace(0, TAU, 19)[:-1]], .045, 8, False), rs) for dz in (-.05, .03, .10)]; [N.add(kugel(.15, .05, .09, 12), rs, (fx + v * .13, fy - .20, fz + .03), (0, v * .5, 0)) for v in (-1, 1)]; [N.add(rohr([(fx, fy - .20, fz), (fx + v * .14, fy - .25, fz - .25), (fx + v * .10, fy - .22, fz - .55)], [.05, .06, .035], 8), rs) for v in (-1, 1)]; s.teil('fingerL', N, 60)
    s.tuecher = [Tuch(s.g['huefte'], P, l, '#14151f', wehen=.35, breiter=br, aus=o) for P, l, br, o in (([(.95, -.55, 5.0), (-.95, -.55, 5.0)], 3.4, 1.3, (0, -1)), ([(-1.0, .6, 5.0), (1.0, .6, 5.0)], 4.0, 1.4, (0, 1)))]; return s
def schreien(s, T, q=1.0, st=.4):
    """alle Münder gehen auf und zu (q = 0 still … 1 voller Schrei)"""
    for i, o in enumerate(s.maeuler): u = q * (.62 + .38 * math.sin(T * (17 + i % 5) + i * 2.1)); o.scale = (1.0 - .12 * u, .22 + 1.15 * max(0, u), 1.0)
    [t.wehe(T, st) for t in s.tuecher]
if __name__ == '__main__':
    leer(); himmel('tiefblau', .3); rechnen(360, 640, 3); bpy.context.scene.cycles.use_light_tree = False; N = Netz('b'); N.k(stoff('bod', '#2a2c34', rau=.8), 200, 200, 1, 0, 0, -.5); N.fertig(); sonne(4, '#ffd0b0', (-8, -9, 9), 1); sonne(4, '#6ac0ff', (9, 6, 6), 2); s = namenlos(); s.pose(0, 0, 0, .25, 0, {'kiefer': (float(sys.argv[2]), 0, 0), 'brust': (.35, 0, 0), 'hals': (-.05, 0, 0), 'kopf': (-.25, 0, .1), 'oberarmL': (-.7, -.35, 0), 'oberarmR': (-.3, .35, 0), 'unterarmL': (-.9, 0, 0), 'unterarmR': (-.6, 0, 0)}); schreien(s, 1.0, 1)
    kamera(*(((0, -19, 3.5), (0, 0, 5.8), 56) if sys.argv[3] == 'g' else ((.6, -9.2, 6.6), (0, 0, 8.2), 50)))
    bild(sys.argv[1])
