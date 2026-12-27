"""Bahnhof, Dampflok, Wagen, Schnee, Feuerwerk, Flausch-Wesen, Spinnen, Roboter, Papierrollen (Film 508)."""
from kern import *; from figur import tuch; from natur import klar, baum, huegel; from bauten import *; from tiere import gruppe
import random as _r
def lackst(c): return stoff('lack' + c, c, klar(c, .8), rau=.32, lack=.5, skala=1.2, menge=.4)
def schneest(): return stoff('schnee', '#f4f8ff', '#dce8fa', rau=.9, skala=.7, menge=.6, beule=.35, bskala=4, flaum=.2)
def rad(N, x, y, r, z=-.55, c='#b8261e'):
    m = metall('#2a2e38'); q = (PI / 2, 0, 0); N.add(rohr([(x + r * math.cos(a), y, z + r * math.sin(a)) for a in np.linspace(0, TAU, 33)], .15, 10, False), m); N.add(walze(r * .28, .4, 20, rk=.04), gold(), (x, y, z), q); [N.k(lackst(c), .16, .16, 2 * r - .1, x, y, z, .03, (0, PI * i / 4, 0)) for i in range(4)]
class Zug:
    """Lok vorne (+x), Güterwagen, Personenwagen (Mitte x = 0). Vorderwand bei y = 4.7, Boden auf Bahnsteighöhe."""
    Y = 4.7
    def __init__(s, y=0):
        s.w = punkt('zug'); s._person(); s._gueter(17.0); s._lok(33.0); s.puff = []; R = _r.Random(3)
        for i in range(16): p = punkt('puff', s.w); N = Netz('puff'); [N.add(kugel(r, r, r, 18), stoff('dampf', '#ffffff', '#e4ecfa', rau=1, flaum=.4, licht=.10), (x, y_, z)) for x, y_, z, r in ((0, 0, 0, .9), (.7, .2, .3, .65), (-.7, 0, .15, .7), (.1, -.4, .6, .6))]; N.fertig(p); s.puff.append((p, R.uniform(-.5, .5), R.uniform(.8, 1.3)))
    def pos(s, x, T, zieht=1.0):
        s.w.location = (x, 0, 0)
        for i, (p, a, g) in enumerate(s.puff): u = (T * .55 + i / 16) % 1; p.location = (37.6 - 12 * u * zieht + a, 6.9 + a, 9.4 + 7.5 * u ** .7); p.scale = (g * (.35 + 1.9 * u) * (1 - max(0, u - .75) * 3.6),) * 3; p.rotation_euler = (u * 2, a, u * 3)
    def _fuss(s, N, x0, x1, xs, r=.95):
        N.k(metall('#23262f'), x1 - x0, 3.9, .5, (x0 + x1) / 2, 6.9, -.15, .06)
        for x in xs: rad(N, x, 4.75, r)
    def _person(s):
        Y = s.Y; N = Netz('person'); r = lackst('#a8231f'); cr = lackst('#f2e4c4'); g = gold(); h = holz('#8a5228', 'x'); s._fuss(N, -8, 8, (-5.8, -3.5, 3.5, 5.8)); N.k(h, 16, 4.3, .2, 0, 6.9, .1, .03); N.k(cr, 16, .16, 8.4, 0, 9.1, 4.3, .03); N.k(tuch('#e8a85a'), 15.6, .1, 5, 0, 8.98, 5.2, .02); [N.k(r, .2, 4.5, 8.4, v * 7.95, 6.9, 4.3, .04) for v in (-1, 1)]
        F = [-5.4, -1.5]; tx = 4.6; B = 2.9
        N.k(r, 11.0, .22, 2.6, -2.4, Y, 1.5, .03); N.k(r, 16, .22, 1.9, 0, Y, 7.5, .03); N.k(cr, 11.0, .2, 0.1, -2.4, Y - .03, 2.82, .02); xs = [-8.0, -6.85, -3.95, -2.95, -.05, 3.1]; [N.k(cr, b - a, .22, 3.9, (a + b) / 2, Y, 4.7, .03) for a, b in ((-8, -6.85), (-3.95, -2.95), (-.05, 3.1), (6.1, 8))]; N.k(r, 1.9, .22, 2.8, 7.05, Y, 1.4, .03)
        for x in F: [N.k(g, .16, .3, 3.9, x + v * 1.45, Y - .04, 4.65, .03) for v in (-1, 1)]; [N.k(g, 3.06, .34, .16, x, Y - .06, z, .03) for z in (2.8, 6.55)]
        [N.k(g, .16, .3, 6.6, tx + v * 1.5, Y - .04, 3.3, .03) for v in (-1, 1)]; N.k(g, 3.16, .34, .16, tx, Y - .06, 6.55, .03); [N.k(g, 16.1, .3, .12, 0, Y - .05, z, .03) for z in (.35, 8.4)]; [N.k(tuch('#b8402a'), 2.4, 1.2, .5, x, 8.2, 1.7, .12) for x in F]; [N.k(tuch('#b8402a'), 2.4, .4, 2.6, x, 8.8, 2.9, .12) for x in F]
        N.add(prisma([(2.45 * math.cos(a), .95 * math.sin(a)) for a in np.linspace(0, PI, 20)], 16.4), lackst('#3a3f4c'), (0, 6.9, 8.45), (0, 0, PI / 2)); N.add(prisma([(2.5 * math.cos(a), 1.2 * math.sin(a)) for a in np.linspace(.12, PI - .12, 20)], 16.2), schneest(), (0, 6.9, 8.6), (0, 0, PI / 2)); [N.add(kugel(.22, .22, .26, 14), leuchte('wagenl', '#ffd890', 12), (x, 6.6, 7.5)) for x in (-5.4, -1.5, 4.6)]; N.fertig(s.w)
        schrift('OLD YEAR', 1.35, gold(), (-2.6, Y - .17, 7.5), eltern=s.w, dicke=.05); schrift('2026', 1.9, gold(), (-3.45, Y - .16, 1.55), eltern=s.w, dicke=.05)
        for x in (-5.4, -1.5, 4.6): b = birne((x, 6.3, 7.0), 230, '#ffc878', .4); b.parent = s.w; b.visible_camera = False
        s.tuer = punkt('zugtuer', s.w); N = Netz('zugtuer'); t = lackst('#c23a2a'); N.k(t, 2.9, .14, 2.9, tx, Y - .2, 1.6, .04); N.k(t, 2.9, .14, .7, tx, Y - .2, 6.1, .04); [N.k(t, .5, .14, 3.0, tx + v * 1.2, Y - .2, 4.4, .04) for v in (-1, 1)]; [N.k(g, 1.94, .2, .1, tx, Y - .22, z, .03) for z in (3.0, 5.78)]; N.add(kugel(.13, .13, .13, 12), g, (tx + 1.1, Y - .34, 2.7)); N.fertig(s.tuer)
    def _gueter(s, x0):
        Y = s.Y; N = Netz('gueter'); s._fuss(N, x0 - 7, x0 + 7, (x0 - 4.8, x0 - 2.7, x0 + 2.7, x0 + 4.8)); h = holz('#3f7a6a', 'z'); hd = holz('#7a4a26', 'x'); g = metall('#2a2e38'); N.k(hd, 14, 4.3, .2, x0, 6.9, .1, .03); N.k(hd, 14, .16, 8.0, x0, 9.1, 4.1, .03); [N.k(h, .2, 4.4, 8.0, x0 + v * 6.95, 6.9, 4.1, .04) for v in (-1, 1)]
        for v in (-1, 1): [N.k(h, .62, .2, 7.9, x0 + v * (3.55 + .64 * i), Y, 4.1, .05) for i in range(6)]; [N.k(g, .16, .34, 8.0, x0 + v * q, Y - .05, 4.1, .03) for q in (3.2, 6.9)]
        N.k(h, 6.4, .2, 1.1, x0, Y, 7.6, .04); [N.k(g, 14.1, .3, .14, x0, Y - .05, z, .03) for z in (.25, 8.1)]; N.add(prisma([(2.45 * math.cos(a), .8 * math.sin(a)) for a in np.linspace(0, PI, 20)], 14.4), lackst('#3a3f4c'), (x0, 6.9, 8.2), (0, 0, PI / 2)); N.add(prisma([(2.5 * math.cos(a), 1.05 * math.sin(a)) for a in np.linspace(.12, PI - .12, 20)], 14.2), schneest(), (x0, 6.9, 8.35), (0, 0, PI / 2)); N.add(kugel(.2, .2, .24, 12), leuchte('wagenl', '#ffd890', 12), (x0, 6.8, 7.3)); N.fertig(s.w); schrift('LEAVE IT HERE', .74, gold(), (x0, Y - .14, 7.6), eltern=s.w, dicke=.04); b = birne((x0, 6.0, 6.9), 380, '#ffc878', .4); b.parent = s.w; b.visible_camera = False
        s.gtuer = punkt('gtuer', s.w, (x0, 0, 0)); N = Netz('gtuer'); [N.k(h, .76, .16, 6.9, -2.75 + .785 * i, Y - .2, 3.65, .05) for i in range(8)]; [N.k(g, 6.4, .12, .3, 0, Y - .32, z, .03) for z in (1.4, 5.9)]; N.k(g, 7.4, .12, .24, 0, Y - .32, 3.65, .03, (0, .60, 0)); N.fertig(s.gtuer)
    def _lok(s, x0):
        N = Netz('lok'); b = lackst('#23283a'); r = lackst('#c22a20'); g = gold(); q = (0, PI / 2, 0); N.k(r, 15, 3.6, .5, x0, 6.9, .1, .06); [rad(N, x, 4.75, 1.45, .1) for x in (x0 - 3.6, x0 - .2, x0 + 3.2)]; rad(N, x0 + 6.4, 4.75, .8, -.6); N.k(metall('#c8ccd4'), 7.6, .2, .3, x0 - .2, 4.45, -.2, .05); N.add(walze(2.1, 9.4, 40, rk=.15), b, (x0 + 2.2, 6.9, 4.0), q); [N.add(walze(2.16, .22, 40), g, (x0 + x, 6.9, 4.0), q) for x in (-1.6, 1.0, 3.6, 6.2)]; N.add(walze(1.9, .3, 40, rk=.1), r, (x0 + 7.0, 6.9, 4.0), q); N.add(dreh([(0, 0), (.62, 0), (.55, 2.2), (.95, 3.0), (1.0, 3.3), (.8, 3.3), (0, 3.0)], 28), b, (x0 + 4.7, 6.9, 5.8)); N.add(walze(.99, .24, 28), g, (x0 + 4.7, 6.9, 9.0)); [N.add(dreh([(0, 0), (.7, 0), (.72, .6), (.4, 1.1), (0, 1.2)], 26), g, (x0 + x, 6.9, 5.95)) for x in (.2, 2.3)]
        N.k(r, 4.2, 4.2, 4.2, x0 - 4.9, 6.9, 2.3, .06); [N.k(r, .4, .3, 3.2, x0 - 4.9 + v * 1.85, 4.85, 5.9, .04) for v in (-1, 1)]; N.k(b, 5.0, 4.9, .3, x0 - 4.9, 6.9, 7.65, .1); N.k(schneest(), 4.8, 4.7, .3, x0 - 4.9, 6.9, 7.9, .14); N.add(kugel(.6, .6, .6, 20), leuchte('loklicht', '#fff0c0', 14), (x0 + 7.4, 6.9, 5.6)); N.add(walze(.72, .5, 24), g, (x0 + 7.15, 6.9, 5.6), q); N.fertig(s.w); schrift('2026', 1.2, g, (x0 - 4.9, 4.74, 2.6), eltern=s.w, dicke=.05)
def schneewolke(n=260, hoch=16.0, x=(-13, 13), y=(-3.6, 4.2), saat=1):
    R = np.random.default_rng(saat); pos = np.stack([R.uniform(*x, n), R.uniform(*y, n), R.uniform(0, hoch, n)], 1); g = kugel(1, 1, 1, 6); st = stoff('flocke', '#ffffff', rau=1, licht=.55); L = []
    for i in range(2): p = punkt('schnee%d' % i); viele('flocken', g, st, pos, np.zeros(n), R.uniform(.028, .062, n), eltern=p); L.append(p)
    def zieh(T, tempo=1.7):
        u = (T * tempo) % hoch
        for i, p in enumerate(L): p.location = (.35 * math.sin(T * .7), .2 * math.sin(T * .5), hoch * i - u)
    return L, zieh
class Rakete:
    def __init__(s, c, n=46, saat=1):
        s.w = punkt('rakete'); R = np.random.default_rng(saat); d = R.normal(size=(n, 3)); d /= np.linalg.norm(d, axis=1)[:, None]; N = Netz('rakete'); st = leuchte('rk' + c, c, 9)
        for q, r in zip(d, R.uniform(.55, 1.0, n)): N.add(rohr([q * r * .72, q * r * .9, q * r], [.004, .016, .022], 5), st)
        N.fertig(s.w, gewicht=False)
    def pose(s, t, pos, gr=7.0): s.w.location = (pos[0], pos[1], pos[2] - .5 * max(0, t) ** 2); k = 1 - (1 - klemm(t / .9)) ** 3; s.w.scale = (gr * k * (1 if t < 1.5 else 0) + .001,) * 3; s.w.rotation_euler = (0, 0, t * .1)
class Flausch:
    """Flauschiges Wesen: Fellkugel mit großen Augen und Mund. auge 0..1, maul 0..1"""
    def __init__(s, name, c='#6a8ae0', r=1.0, n=1500, lang=.32, beine=False, saat=1, fuss=True):
        s.w = punkt(name); s.k = punkt(name + 'k', s.w); s.r = r; R = np.random.default_rng(saat); d = R.normal(size=(n, 3)); d /= np.linalg.norm(d, axis=1)[:, None]; d = d[~((d[:, 1] < -.62) & (np.abs(d[:, 0]) < .62) & (d[:, 2] > -.55) & (d[:, 2] < .5))]; m = len(d); halm = (np.array([(-.11, 0, 0), (.11, 0, 0), (0, .10, 0), (0, 0, 1.0)]), [(0, 1, 3), (1, 2, 3), (2, 0, 3)]); st = stoff('fell' + c, c, klar(c, .62), rau=.9, skala=1.2, menge=.6, insel=.22, flaum=.5); Netz('fk').add(kugel(r * .99, r * .99, r * .96, 40), st).fertig(s.k)
        viele('fell', halm, st, d * r * .95, np.arctan2(d[:, 0], -d[:, 1]) + R.normal(size=m) * .22, np.stack([np.full(m, lang * r * 1.1), np.full(m, lang * r * 1.1), lang * r * R.uniform(.75, 1.2, m)], 1), kipp=np.arccos(np.clip(d[:, 2], -1, 1)) + .35, eltern=s.k); w = stoff('fweiss', '#fbf8f2', rau=.1, lack=.8); sw = stoff('fschwarz', '#0c0a10', rau=.05, lack=1); s.a = []; s.lid = []
        for v in (-1, 1):
            a = punkt('fa', s.k, (v * .33 * r, -.88 * r, .20 * r)); N = Netz('fa'); N.add(kugel(.30 * r, .17 * r, .33 * r, 28), w); N.fertig(a); p = punkt('fp', a, (0, -.09 * r, 0)); N = Netz('fp'); N.add(kugel(.18 * r, .10 * r, .21 * r, 24), sw); N.add(kugel(.055 * r, .04 * r, .055 * r, 12), leuchte('fglanz', '#ffffff', 1.5), (.06 * r, -.08 * r, .08 * r)); N.fertig(p); l = punkt('fl', a); Netz('fl').add(kugel(.33 * r, .21 * r, .36 * r, 28), st).add(rohr([(.30 * r * math.cos(q), -.19 * r - .02, .12 * r * math.sin(q)) for q in np.linspace(PI, TAU, 14)], .028 * r, 8), sw).fertig(l); s.a.append(p); s.lid.append(l)
        s.m = punkt('fm', s.k, (0, -.92 * r, -.30 * r)); N = Netz('fm'); N.add(kugel(.30 * r, .10 * r, .30 * r, 26), stoff('fmaul', '#5a1420', rau=.4)); N.add(kugel(.17 * r, .05 * r, .12 * r, 18), stoff('fzunge', '#f0708a', rau=.35, lack=.4), (0, -.07 * r, -.14 * r)); [N.k(w, .10 * r, .05 * r, .11 * r, v * .08 * r, -.08 * r, .24 * r, .02) for v in (-1, 1)]; N.fertig(s.m)
        if beine: b = stoff('spbein', '#1c1624', rau=.8, flaum=.4); N = Netz('sb'); [N.add(rohr([(v * .7 * r, y * r, 0), (v * 1.25 * r, y * 1.5 * r, .55 * r), (v * 1.65 * r, y * 1.9 * r, -.85 * r)], [.085 * r, .075 * r, .05 * r], 8), b) for v in (-1, 1) for y in (-.5, -.17, .17, .5)]; N.fertig(s.w)
    def pose(s, x, y, z, dreh=0.0, T=0.0, auge=1.0, maul=.1, blick=(0, 0), atem=.03, zitter=0.0, kipp=0.0, gr=1.0):
        q = zitter * math.sin(T * 47); a = 1 + atem * math.sin(T * 2.2); s.w.location = (x + q, y, z); s.w.rotation_euler = (0, kipp, dreh); s.w.scale = (gr,) * 3; s.k.scale = (2 - a, 2 - a, a)
        for p, l in zip(s.a, s.lid): p.location = (blick[0] * .10 * s.r, -.09 * s.r, blick[1] * .11 * s.r); p.scale = (1, 1, 1) if auge > .5 else (.01, .01, .01); l.location = (0, .03, .0 if auge < .5 else 0); l.scale = (1, 1, 1) if auge < .5 else (.01, .01, .01)
        s.m.scale = (.75 + .35 * maul, 1, max(.12, maul))
def spinne(vorlage, eltern=None):
    """leichte Kopie eines Flausch-Wesens (gleiche Netze)"""
    def kopie(o, p): q = o.copy(); bpy.context.scene.collection.objects.link(q); q.parent = p; q.matrix_parent_inverse = o.matrix_parent_inverse.copy(); [kopie(k, q) for k in o.children]; return q
    return kopie(vorlage.w, eltern)
class Kaefig:
    def __init__(s, r=1.05, h=2.3):
        s.w = punkt('kaefig'); g = gold(); N = Netz('kaefig'); N.add(walze(r, .22, 36, rk=.05), g, (0, 0, .1)); [N.add(rohr([(r * .94 * math.cos(a), r * .94 * math.sin(a), .15), (r * .94 * math.cos(a), r * .94 * math.sin(a), h * .68), (r * .6 * math.cos(a), r * .6 * math.sin(a), h * .93), (0, 0, h)], .032, 7), g) for a in np.linspace(0, TAU, 15)[:-1]]; N.add(rohr([(r * .95 * math.cos(a), r * .95 * math.sin(a), h * .68) for a in np.linspace(0, TAU, 32)], .045, 7, False), g); N.add(rohr([(.22 * math.cos(a), 0, h + .22 + .22 * math.sin(a)) for a in np.linspace(0, TAU, 20)], .05, 8, False), g); N.fertig(s.w)
class Robo:
    """Spielzeug-Roboter, etwa 1,9 hoch. arm: Punkt der linken Hand (kann fehlen), Augen an/aus"""
    def __init__(s, name='robo', gr=1.0):
        s.w = punkt(name); s.w.scale = (gr,) * 3; t = lackst('#e8a02a'); b = lackst('#3a7ad0'); m = metall('#8a94a4', .3); d = stoff('rdunkel', '#141a26', rau=.25, lack=.6); N = Netz('robo'); N.k(t, .95, .7, .85, 0, 0, .85, .12); N.k(d, .55, .1, .34, 0, -.34, .92, .05); [N.add(walze(.055, .06, 12), stoff('rk' + c, c, rau=.3, licht=.8), (-.15 + .15 * i, -.41, .92), (PI / 2, 0, 0)) for i, c in enumerate(('#ff4a4a', '#ffd23a', '#4ae07a'))]; N.add(walze(.12, .2, 14), m, (0, 0, 1.34)); N.k(b, 1.05, .75, .70, 0, 0, 1.75, .14); N.k(d, .84, .1, .46, 0, -.36, 1.76, .08); N.add(rohr([(0, 0, 2.05), (0, 0, 2.38)], .03, 8), m); N.add(kugel(.09, .09, .09, 14), stoff('rrot', '#ff3a3a', rau=.3, licht=.6), (0, 0, 2.42)); [N.add(walze(.13, .12, 16), m, (v * .58, 0, 1.75), (0, PI / 2, 0)) for v in (-1, 1)]; [N.k(m, .22, .26, .34, v * .24, 0, .30, .05) for v in (-1, 1)]; [N.k(b, .34, .52, .20, v * .24, -.06, .10, .07) for v in (-1, 1)]; N.fertig(s.w); s.an = punkt('ran', s.w); N = Netz('ran'); [N.add(walze(.11, .05, 20), leuchte('raug', '#7af0ff', 7), (v * .2, -.41, 1.80), (PI / 2, 0, 0)) for v in (-1, 1)]; N.add(rohr([(.16 * math.sin(a), -.42, 1.66 - .05 * math.cos(a)) for a in np.linspace(-1.2, 1.2, 9)], .018, 6), leuchte('raug', '#7af0ff', 7)); N.fertig(s.an); s.aus = punkt('raus', s.w); N = Netz('raus'); q = stoff('raugaus', '#5a6474', rau=.4); [N.k(q, .20, .04, .05, v * .2, -.42, 1.80, .01, (0, u * PI / 4, 0)) for v in (-1, 1) for u in (-1, 1)]; N.fertig(s.aus)
        def arm(v): a = punkt('rarm', s.w, (v * .56, 0, 1.1)); N = Netz('rarm'); N.add(kugel(.15, .15, .15, 16), m); N.k(t, .2, .24, .55, v * .05, 0, -.32, .06); N.add(rohr([(v * .05 + .14 * math.cos(q), 0, -.72 + .14 * math.sin(q)) for q in np.linspace(-1.0, 4.1, 16)], .05, 8), m); N.fertig(a); return a
        s.L, s.R = arm(-1), arm(1); s.pfl = punkt('rpfl', s.w, (-.56, 0, 1.05)); N = Netz('rpfl'); c = stoff('pflaster_', '#f4c8a0', rau=.8); N.k(c, .34, .12, .16, 0, -.16, 0, .04, (0, .7, 0)); N.k(c, .34, .12, .16, 0, -.17, 0, .04, (0, -.7, 0)); N.k(stoff('pflw', '#fff4e6', rau=.8), .13, .13, .13, 0, -.18, 0, .02, (0, .7, 0)); N.fertig(s.pfl)
    def pose(s, pos, dreh=(0, 0, 0), arm=0.0, eltern=None): s.w.parent = eltern; s.w.location = pos; s.w.rotation_euler = dreh; s.L.rotation_euler = (-arm, 0, 0)
def rolle(N, x, y, z, r=.7, h=2.4, rot=(0, PI / 2, 0), c='#f6ecd2'):
    p = stoff('papierr', '#f7eed6', '#e6d6b0', rau=.9, skala=1.5, menge=.5); N.add(walze(r, h, 26, rk=.03), p, (x, y, z), rot); N.add(walze(r * .22, h + .04, 14), stoff('rollloch', '#7a5a34', rau=.9), (x, y, z), rot); [N.add(rohr([(q * math.cos(a) * r, q * math.sin(a) * r, v * (h / 2 + .005)) for a in np.linspace(0, TAU, 24)], .012, 5, False), stoff('rollstrich', '#c0a878', rau=.9), (x, y, z), rot) for q in (.45, .65, .85) for v in (-1, 1)]
def listenwagen(x0, eltern, saat=1):
    N = Netz('lw'); h = holz('#a8622c', 'x'); g = metall('#2a2e38'); R = _r.Random(saat); N.k(g, 8.2, 3.9, .5, x0, 6.9, -.15, .06); [rad(N, x0 + v * 2.6, 4.75, .95) for v in (-1, 1)]; [N.k(h, 8.2, .22, .8, x0, y, .5 + .84 * i, .05) for i in range(3) for y in (4.75, 9.0)]; [N.k(h, .22, 4.4, 2.5, x0 + v * 4.0, 6.9, 1.35, .05) for v in (-1, 1)]; [N.k(g, .2, .32, 2.7, x0 + q, 4.7, 1.35, .03) for q in (-4, -1.4, 1.4, 4)]
    [rolle(N, x0 + R.uniform(-2.9, 2.9) * (1 - j / 5), 5.6 + R.uniform(0, 2.6), 2.4 + .95 * j, R.uniform(.55, .85), R.uniform(2, 2.8), (0, PI / 2 + R.uniform(-.25, .25), R.uniform(-.5, .5))) for j in range(4) for _ in range(5 - j)]
    p = stoff('papierr', '#f7eed6'); t = stoff('tinteb', '#2b3a6a', rau=.9)
    for k in (-2.2, 1.6):
        W = [(x0 + k + .25 * math.sin(q * 3), 4.50 - .18 * abs(math.sin(q * 4.5)), 3.4 - 2.9 * q) for q in np.linspace(0, 1, 14)]; P = [(x + v * .62, y, z) for x, y, z in W for v in (-1, 1)]; N.add((np.array(P), [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(13)] + [(2 * i + 2, 2 * i + 3, 2 * i + 1, 2 * i) for i in range(13)]), p); [N.k(t, R.uniform(.5, .95), .02, .035, W[i][0], W[i][1] - .03, W[i][2], .005) for i in range(1, 13, 1)]
    N.k(schneest(), .01, .01, .01, x0, 6, 0, 0); return N.fertig(eltern)
def uhr(x, y, z, r=1.7, eltern=None):
    """große Bahnhofsuhr mit Zeigern -> (punkt, stunde, minute)"""
    w = punkt('uhr', eltern, (x, y, z)); N = Netz('uhr'); q = (PI / 2, 0, 0); N.add(walze(r, .5, 48, rk=.08), metall('#1c2a46'), (0, .1, 0), q); N.add(walze(r * .9, .06, 48), stoff('zifferbl', '#fff6e0', rau=.5, licht=1.1), (0, -.18, 0), q); N.add(rohr([(r * .95 * math.cos(a), -.2, r * .95 * math.sin(a)) for a in np.linspace(0, TAU, 49)], .09, 10, False), gold()); [N.k(stoff('ziff', '#1c2036', rau=.6), .07 + .05 * (i % 3 == 0), .04, .16 + .14 * (i % 3 == 0), r * .76 * math.sin(TAU * i / 12), -.23, r * .76 * math.cos(TAU * i / 12), .01, (0, TAU * i / 12, 0)) for i in range(12)]; N.fertig(w); Z = []
    for n, l, b in (('st', .5, .13), ('mi', .74, .08)): p = punkt('uhr' + n, w, (0, -.27 - .03 * len(Z), 0)); M = Netz('zeiger'); M.k(stoff('zeigers', '#1c2036', rau=.5), b, .04, r * l, 0, 0, r * l / 2 - .1, .02); M.fertig(p); Z.append(p)
    Netz('uk').add(kugel(.12, .08, .12, 14), gold(), (0, -.34, 0)).fertig(w); return w, Z[0], Z[1]
def bahnhof(nacht=True):
    """Bahnsteig im Schnee; Gleis hinten bei y 4..9; Dorf und Tannen dahinter"""
    if nacht: himmel('nacht', 1.15); sonne(1.5, '#9ab8ff', (6, -9, 12), 4); flaechenlicht((-5, -15, 11), (0, 2, 3), 8, 4200, '#ffd6a0'); flaechenlicht((9, -8, 9), (0, 1, 3), 5, 1100, '#9ab4ff'); flaechenlicht((-2, 13, 13), (0, 2, 3), 6, 900, '#8ab0ff')
    else: himmel('tag', .95); sonne(4.2, '#ffe4c0', (-7, -9, 9)); flaechenlicht((6, -12, 8), (0, 2, 3), 6, 700, '#dce8ff')
    s = schneest(); N = Netz('steig'); N.k(stein('#8a8c94'), 90, 19, 1.6, 0, -5.4, -.85, .05); N.fertig(); dielen(-24, 24, -14.5, 3.9, '#8a5c38', .8, 0.0, 'x', 3); N = Netz('grund'); N.k(s, 200, 120, .4, 0, 64, -2.0, 0); N.k(stein('#6a6c76'), 200, 5.6, .3, 0, 6.9, -1.75, .02); [N.k(metall('#c0c6d0', .3), 200, .16, .2, 0, y, -1.5, .02) for y in (4.75, 9.05)]; [N.k(holz('#5a3a22', 'y'), .6, 5.4, .14, -46 + 1.7 * i, 6.9, -1.62, .03) for i in range(56)]; N.k(stoff('kante', '#f2c83a', rau=.7), 90, .5, .05, 0, 3.4, .06, .01); N.fertig()
    R = _r.Random(4); N = Netz('schneeh'); [N.add(kugel(R.uniform(1.0, 2.2), R.uniform(.8, 1.4), R.uniform(.16, .4), 20), s, (x, y, .02)) for x, y in ((-9.5, 2.6), (9.0, 2.3), (-7.5, -4), (8.3, -5), (-11, -1), (12, .4), (-3.2, 3.2), (3.8, 3.3), (15, 2.8), (-15, 2.6), (21, 2.5))]; N.fertig()
    for x, y, h, sa in ((-14, 17, 13, 2), (-20, 20, 15, 3), (15, 18, 14, 4), (22, 16, 12, 5), (4, 25, 15, 6), (-5, 27, 14, 7), (33, 20, 14, 8), (45, 18, 13, 9)): tanne(x, y, h, sa)
    [haus(x, y, 7.5, 6, 4.6, 3.6, c, d, fensterl=[(-1.8, 2.6, 1.6, 2.0), (1.8, 2.6, 1.6, 2.0)], licht='#ffca70' if nacht else None) for x, y, c, d in ((-8.5, 21, '#e8b070', '#e8eef8'), (10, 23, '#d88a7a', '#e8eef8'), (27, 24, '#8ab0c0', '#e8eef8'))]; [huegel(x, y, a, b, h, '#dfe9f8') for x, y, a, b, h in ((-24, 52, 32, 16, 11), (22, 56, 36, 16, 14))]
def tanne(x, y, h=12, saat=1):
    R = np.random.default_rng(saat); N = Netz('tanne'); g = stoff('tanneg', '#2a5a44', '#1a3c30', rau=.95, skala=1.5, menge=.7, insel=.2, beule=.4, bskala=6); s = schneest(); N.add(walze(.3, 2.4, 10), rindest_(), (x, y, -.8)); n = 6
    for i in range(n):
        u = i / n; r = h * .27 * (1 - u * .86); z = -.2 + h * .90 * u; k = 14; P = [(0, 0, h * .26)]; ph = R.uniform(0, 1)
        P += [(r * (1 + (.16 if j % 2 else -.10)) * math.cos(TAU * j / k + ph), r * (1 + (.16 if j % 2 else -.10)) * math.sin(TAU * j / k + ph), -.25 if j % 2 else .10) for j in range(k)]; F = [(0, 1 + j, 1 + (j + 1) % k) for j in range(k)] + [tuple(range(k, 0, -1))]; N.add((np.array(P), F), g, (x, y, z), glatt=False); N.add((np.array(P) * np.array([.80, .80, .92]) + np.array([0, 0, .12]), F), s, (x, y, z + .10), glatt=False)
    N.fertig(gewicht=False)
def rindest_(): return stoff('rindet', '#5a4030', rau=.95)
def lichterkette(P, eltern=None):
    N = Netz('lichterk'); C = ('#ffd070', '#ff8a5a', '#7ad0ff', '#ffe8b0'); 
    for (x0, y0, z0), (x1, y1, z1) in zip(P, P[1:]):
        W = [(lerp(x0, x1, u), lerp(y0, y1, u), lerp(z0, z1, u) - 1.1 * math.sin(PI * u)) for u in np.linspace(0, 1, 12)]; N.add(rohr(W, .025, 6), stoff('kabel', '#20242e')); [N.add(kugel(.12, .12, .15, 10), leuchte('lk%d' % (i % 4), C[i % 4], 7), (x, y, z - .15)) for i, (x, y, z) in enumerate(W[1:-1])]
    N.fertig(eltern, gewicht=False)
