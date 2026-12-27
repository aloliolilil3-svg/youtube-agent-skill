"""Kerzen, Flammen, Sonne, Schneemann und der Löscher (Film 538)."""
import sys, random as _r
from tinte import *
from bahn import *
from meer import Auge
def flst(i): return leuchte(('flA', 'flB', 'flC')[i], ('#ff6a14', '#ffb42a', '#fff2b0')[i], (3.2, 6.0, 11.0)[i])
class Flamme:
    """Flamme, Höhe 1 bei gr 1, Fuß bei z 0. pose(T, gr, neig, zug=(x, z)): zug = wird weggesogen"""
    def __init__(s, eltern=None, pos=(0, 0, 0), watt=0.0):
        s.w = punkt('flamme', eltern, pos); s.t = []; s.sa = _r.uniform(0, 9)
        for i, (r, h) in enumerate(((.30, 1.0), (.21, .70), (.12, .40))): p = punkt('fl', s.w); N = Netz('fl'); N.add(dreh([(0, 0), (r * .62, h * .05), (r, h * .24), (r * .86, h * .42), (r * .48, h * .66), (r * .18, h * .86), (0, h)], 18), flst(i)); N.fertig(p); s.t.append(p); p.location = (0, (0, -.14, -.26)[i], .02 * i)
        s.b = birne((0, 0, 0), watt or 1, '#ffa850', .3); s.b.parent = s.w; s.b.location = (0, -.4, .5); s.watt = watt
    def pose(s, T, gr=1.0, neig=(0, 0), watt=None):
        an = gr > .02; s.w.scale = (max(gr, .0001),) * 3; W = s.watt if watt is None else watt; s.b.data.energy = W * (.88 + .12 * math.sin(T * 17 + s.sa) + .06 * math.sin(T * 29)) if an else 0
        for i, p in enumerate(s.t): f = T * (9 + 2 * i) + s.sa + i; p.scale = (1 + .10 * math.sin(f * 1.3), 1, 1 + .12 * math.sin(f) + .06 * math.sin(f * 2.3)); p.rotation_euler = (neig[1] + .06 * math.sin(f * .7), neig[0] + .09 * math.sin(f * .9), 0)
class Kerze:
    """Kerze im Halter mit Griff; Fuß bei z 0, Docht bei .h"""
    def __init__(s, h=1.0, r=.20, watt=30, c='#f8ecd0', tropf=True, saat=1):
        s.w = punkt('kerze'); s.h = h + .30; N = Netz('kerze'); w = stoff('wachs' + c, c, klar(c, .86), rau=.45, lack=.25, haut=.3, skala=2); g = metall('#c89038', .3); R = _r.Random(saat); N.add(dreh([(0, 0), (.42, .02), (.50, .10), (.44, .10), (.30, .06), (0, .06)], 28), g); N.add(walze(r * 1.35, .22, 20), g, (0, 0, .15)); N.add(walze(r, h, 20, rk=.04), w, (0, 0, h / 2 + .14)); N.add(rohr([(.45, 0, .08), (.70, 0, .14), (.74, 0, .32), (.56, 0, .36), (.46, 0, .22)], .045, 8), g)
        if tropf: [N.add(kugel(.05, .05, R.uniform(.10, .22), 8), w, (r * math.cos(a), r * math.sin(a), h + .10 - R.uniform(.02, .15))) for a in (R.uniform(0, TAU) for _ in range(7))]
        N.add(walze(.022, .18, 6), stoff('docht', '#2a2018'), (0, 0, h + .20)); N.fertig(s.w); s.f = Flamme(s.w, (0, 0, s.h - .06), watt)
class Rauch:
    """Rauchfähnchen: kleine graue Ballen steigen auf"""
    def __init__(s, n=14, saat=1): s.w = punkt('rauch'); R = _r.Random(saat); st = stoff('rauchb', '#8a8a9a', '#5a5a6a', rau=1, durch=.3); s.o = [(punkt('ra', s.w), i / n, R.uniform(0, TAU), R.uniform(.7, 1.3)) for i in range(n)]; [Netz('ra').add(kugel(1, 1, 1, 12), st).fertig(o, gewicht=False) for o, *_ in s.o]
    def pose(s, pos, t, gr=1.0, hoch=2.4):
        s.w.location = pos; s.w.scale = (gr,) * 3
        for o, v, a, g in s.o: q = t * .9 - v * .7; an = 0 < q < 1; o.location = (.35 * q * math.sin(a + q * 5), .2 * math.cos(a), hoch * q); o.scale = (.16 * g * math.sin(PI * klemm(q)) ** .6 if an else .0001,) * 3
class Sonne:
    """Sonnenball mit Strahlenkranz, Radius 1 bei gr 1"""
    def __init__(s, c='#ffd23a', c2='#ff9a1e', name='so', stark=5.0):
        s.w = punkt('sonne_'); s.k = punkt('sk', s.w); N = Netz('sonneb'); N.add(kugel(1, 1, 1, 40), leuchte(name + 'a', klar(c, 1.12), stark), (0, 0, 0)); N.fertig(s.w); N = Netz('strahlen'); st = leuchte(name + 'b', c2, stark * .55)
        for i in range(16): a = TAU * i / 16; L = .62 if i % 2 else .38; N.add(prisma([(-.12, 0), (.12, 0), (0, L)], .05), st, (1.16 * math.sin(a), .1, 1.16 * math.cos(a)), (0, a, 0), glatt=False)
        N.fertig(s.k)
    def pose(s, pos, T, gr=1.0): s.w.location = pos; s.w.scale = (gr,) * 3; s.k.rotation_euler = (0, .25 * T, 0); q = 1 + .04 * math.sin(T * 5); s.k.scale = (q, 1, q)
class Schneemann:
    def __init__(s): s.w = punkt('smann'); s.k = punkt('smk', s.w); s.p = punkt('smp', s.w); c = schneest(); N = Netz('smann'); [N.add(kugel(r, r, r * .92, 26), c, (0, 0, z)) for r, z in ((1.25, 1.05), (.92, 2.65), (.66, 3.85))]; [N.add(kugel(.09, .07, .09, 10), stoff('kohle', '#16161c', rau=.7), (x, y, z)) for x, y, z in ((-.22, -.60, 4.02), (.22, -.60, 4.02), (0, -.90, 2.9), (0, -.92, 2.5))]; N.add(dreh([(.12, 0), (0, .75)], 12), stoff('karotte', '#f0781e', rau=.7), (0, -.60, 3.82), (PI / 2, 0, 0)); [N.add(rohr([(v * .8, 0, 2.8), (v * 1.7, -.1, 3.4), (v * 2.0, -.1, 3.9)], .06, 7), rindest_()) for v in (-1, 1)]; N.add(rohr([(.72 * math.cos(a), .72 * math.sin(a), 3.28) for a in np.linspace(0, TAU, 28)], .16, 10), tuch('#d8344a', 'strick')); N.fertig(s.k); N = Netz('pfuetze'); N.add(kugel(1.9, 1.5, .06, 30), stoff('pfuetze', '#8ac8e8', '#5a9ac8', rau=.05, lack=1), (0, 0, .04)); N.fertig(s.p)
    def pose(s, x, y, q, T=0): s.w.location = (x, y, 0); s.k.scale = (1 + .45 * q, 1 + .4 * q, max(.05, 1 - .93 * q)); s.k.rotation_euler = (0, .22 * math.sin(PI * q), 0); s.p.scale = (max(.01, q) * 1.2,) * 2 + (1,)
def krone_(F): p = punkt('krone_', F.kopf, (0, 0, 1.16)); N = Netz('krone_'); N.add(dreh([(.70, 0), (.74, .34), (.70, .34), (.66, 0)], 32), gold()); [N.add(dreh([(.14, 0), (0, .50)], 8), gold(), (.71 * math.cos(a), .71 * math.sin(a), .30)) for a in np.linspace(0, TAU, 9)[:-1]]; [N.add(kugel(.10, .06, .12, 12), stoff('stein' + c, c, rau=.05, lack=1, licht=.4), (.74 * math.sin(a), -.74 * math.cos(a), .17)) for a, c in ((0, '#ff4a2a'), (.7, '#ffd23a'), (-.7, '#ffd23a'))]; N.fertig(p); return p
def huto(): return stoff('huto', '#b8863a', '#4a6a5a', rau=.35, metall=.85, skala=.35, menge=.9, beule=.3, bskala=1.4)
def hutform(innen=False):
    a = [(5.6, 0), (5.9, .15), (5.5, .55), (4.6, 1.7), (3.5, 4.0), (2.6, 6.4), (1.5, 8.2), (.45, 9.0)]; return dreh(a + [(.45, 8.7), (1.3, 7.9), (2.3, 6.2), (3.2, 3.9), (4.3, 1.6), (5.2, .5), (5.4, .1), (5.6, 0)], 56)
class Loescher:
    """Der Löscher: Riese aus Ruß mit einem Kerzenlöscher als Hut. Fuß z 0, etwa 21 hoch. pose(..., hut=(dx, dy, dz, kipp)), maul 0..1"""
    def __init__(s):
        s.w = punkt('loesch'); r = stoff('russ', '#3a3458', '#141024', rau=.95, skala=.35, menge=.9, beule=1, bskala=1.1, flaum=.25); R = _r.Random(8); s.leib = punkt('lleib', s.w); N = Netz('lleib'); N.add(dreh([(0, 0), (5.2, 0), (4.6, 1.5), (3.6, 5), (3.0, 8.5), (3.2, 11), (2.6, 12.6), (0, 13)], 40), r); [N.add(dreh([(R.uniform(.5, .95), 0), (R.uniform(.3, .6), 1.4), (0, 3.2)], 9), r, (4.7 * math.cos(a), 4.7 * math.sin(a), 1.4), (0, 0, 0)) or N.add(kugel(R.uniform(.7, 1.3), R.uniform(.7, 1.3), R.uniform(.5, .9), 14), r, (5.0 * math.cos(a), 5.0 * math.sin(a), .3)) for a in np.linspace(0, TAU, 22)[:-1]]; N.fertig(s.leib)
        s.kopf = punkt('lkopf', s.leib, (0, -1.9, 13.6)); N = Netz('lkopf'); N.add(kugel(3.1, 3.0, 2.9, 34), stoff('russk', '#1e1a30', '#0c0a16', rau=.8, skala=.6, beule=.6, bskala=1.6)); N.fertig(s.kopf); s.au = [Auge(s.kopf, (v * 1.25, -2.35, .55), .82, '#7af0ff', stoff('russk', '#14121f'), v * .3, '#d8fbff', True) for v in (-1, 1)]; [setattr(a.w, 'rotation_euler', (0, -v * .42, v * .3)) for a, v in zip(s.au, (-1, 1))]; s.m = punkt('lmaul', s.kopf, (0, -2.75, -1.25)); N = Netz('lmaul'); N.add(rohr([(math.cos(a), 0, math.sin(a)) for a in np.linspace(0, TAU + .25, 32)], .24, 10, False, 1.0, (0, 1, 0)), stoff('lippe_', '#6a5a9a', '#3a2f60', rau=.6, lack=.3)); N.add(kugel(.98, .12, .98, 24), stoff('lschlund', '#2a0a3a', '#0a0212', rau=.6, licht=.1), (0, .1, 0)); N.fertig(s.m)
        s.hut = punkt('lhut', s.kopf, (0, 0, .9)); N = Netz('lhut'); N.add(hutform(), huto()); N.add(rohr([(.0, .0, 9.0), (0, 0, 9.4)], .5, 12), huto()); N.add(rohr([(5.4 + 1.1 * math.sin(a), 0, .9 + 1.2 * math.cos(a)) for a in np.linspace(0, TAU, 26)], .22, 10), huto()); N.fertig(s.hut); s.arm = []
        for v in (-1, 1):
            p = punkt('larm', s.leib, (v * 2.6, -.4, 10.8)); N = Netz('larm'); N.add(rohr([(0, 0, 0), (v * 1.0, -.4, -3.2), (v * .6, -1.0, -6.6)], [1.0, .72, .55], 14), r); [N.add(rohr([(v * .6, -1.0, -6.4), (v * (.6 + d * .5), -1.6, -7.5), (v * (.6 + d * .35), -2.1, -8.7)], [.36, .30, .10], 9), r) for d in (-1.3, -.4, .5, 1.4)]; N.fertig(p); s.arm.append(p)
    def pose(s, x=0, y=0, z=0, dreh=0.0, T=0.0, maul=.2, blick=(0, 0), lid=.46, kopf=(0, 0, 0), aL=(0, .15), aR=(0, .15), hut=(0, 0, 0, 0), gr=1.0, beug=0.0, breit=1.0, flach=1.0):
        s.w.location = (x, y, z); s.w.scale = (gr * breit, gr * breit, gr * flach); s.w.rotation_euler = (beug, 0, dreh); s.leib.scale = (1 + .02 * math.sin(T * 1.7), 1 + .02 * math.sin(T * 1.7), 1); s.kopf.rotation_euler = (kopf[0], kopf[2] + .03 * math.sin(T * 1.2), kopf[1]); [a.pose(*blick, 1 if T % 3.7 < .1 else lid) for a in s.au]; q = .25 + 1.25 * maul; s.m.scale = (q * (1 + .06 * math.sin(T * 31) * maul), 1, q); (setattr(s.hut, 'location', (hut[0], hut[1], .9 + hut[2])), setattr(s.hut, 'rotation_euler', (hut[3], .04 * math.sin(T * 1.6), 0))) if s.hut.parent is not None else None
        for v, p, (a, b) in ((-1, s.arm[0], aR), (1, s.arm[1], aL)): p.rotation_euler = (-a, -v * b, 0)
class Aschling:
    """Was vom Löscher übrig bleibt: ein winziges, angekokeltes Rußknäuel"""
    def __init__(s):
        s.w = punkt('asche'); r = stoff('russ', '#3a3458', '#141024'); R = _r.Random(5); s.k = punkt('aschek', s.w); N = Netz('asche'); N.add(kugel(.85, .8, .72, 26), r, (0, 0, .7)); [N.add(dreh([(.12, 0), (0, .42)], 7), r, (.75 * math.cos(a) * math.cos(b), .7 * math.sin(a) * math.cos(b), .7 + .65 * math.sin(b)), (R.uniform(-1, 1), R.uniform(-1, 1), 0)) for a, b in [(R.uniform(0, TAU), R.uniform(-.2, 1.4)) for _ in range(40)]]; [N.add(kugel(.24, .3, .14, 12), r, (v * .4, -.35, .10)) for v in (-1, 1)]; N.fertig(s.k); s.au = [Auge(s.k, (v * .32, -.62, .86), .25, '#7af0ff', stoff('russk', '#1e1a30'), v * .3, '#d8fbff', False) for v in (-1, 1)]; p = punkt('aschm', s.k, (0, -.80, .50)); N = Netz('aschm'); N.add(kugel(.10, .05, .08, 12), stoff('lschlund', '#2a0a3a')); N.fertig(p)
    def pose(s, T): s.k.scale = (1 + .04 * math.sin(T * 9), 1, 1 - .05 * math.sin(T * 9)); s.k.rotation_euler = (0, .05 * math.sin(T * 23), 0); [a.pose(.3 * math.sin(T * 2), .5, 1 if T % 1.3 < .1 else .1) for a in s.au]
