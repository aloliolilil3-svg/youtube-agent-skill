"""Welt für „I Buy Monsters for ONE Coin“ (568): In dieser Stadt wachsen offene Schulden zu Monstern.
Eigene Wesen: Leib aus Tinte, Augen aus Münzen mit eckigem Loch, überall alte Schuldscheine mit rotem Siegel. Signalfarbe: Münzgold."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.kettenwelt import *; from bauten import haus, holz, dielen, stein, tuchst, laterne, pflaster; from kern import bildstoff; import bestie as BE, mund, random as _r
from filme.dominowelt import gebacken, ko; from filme.risswelt import einmal
ORTE.clear(); HP = PI / 2; GOLD = '#ffc23a'
mund.MUND.wer = dict(niemand='niemand')
# ------------------------------------------------ Schuldschein und Münze
def schein(i=0):
    """alter Schuldschein als Bild: Zeilen, Striche, rotes Siegel (kein lesbarer Text)"""
    from PIL import Image, ImageDraw; os.makedirs('/tmp/film3d_kleider', exist_ok=True); p = f'/tmp/film3d_kleider/schein{i}.png'
    if not os.path.exists(p):
        R = _r.Random(i + 40); im = Image.new('RGB', (420, 640), ((222, 198, 150), (206, 180, 130), (232, 214, 172))[i % 3]); d = ImageDraw.Draw(im, 'RGBA'); [d.ellipse((x - r, y - r, x + r, y + r), fill=(110, 76, 36, 16)) for x, y, r in ((R.randint(0, 420), R.randint(0, 640), R.randint(20, 120)) for _ in range(60))]; d.rectangle((14, 14, 406, 626), outline=(70, 44, 24, 200), width=6); d.rectangle((60, 50, 360, 86), fill=(48, 28, 16, 230))
        for y in range(130, 470, 44): d.line([(50 + k * 12, y + R.randint(-5, 5)) for k in range(int(R.uniform(14, 27)))], fill=(48, 28, 16, 225), width=8)
        x, y = 290, 530; d.ellipse((x - 62, y - 62, x + 62, y + 62), fill=(150, 18, 20, 255)); d.ellipse((x - 44, y - 44, x + 44, y + 44), outline=(90, 8, 10, 255), width=7); d.rectangle((x - 14, y - 14, x + 14, y + 14), fill=(90, 8, 10, 255)); [d.line((60 + k * 22, 500, 60 + k * 22, 570), fill=(48, 28, 16, 230), width=8) for k in range(4)]; d.line((48, 556, 142, 512), fill=(48, 28, 16, 230), width=8); im.save(p)
    return bildstoff(f'schein{i}', p, .9)
def zettel(eltern, p, rot=(0, 0, 0), gr=1.0, i=0):
    T = tafelbild('zettel', .84 * gr, 1.28 * gr, schein(i % 3), eltern, p, rot); T.data.materials.append(schein(i % 3)); return T
def muenzst(st=5): return leuchte('muenzauge' + str(st), GOLD, st)
def auge(N, x, y, z, r, st, dk, aus=0.0):
    """Münze mit eckigem Loch, schaut nach -Y"""
    N.add(walze(r, .10, 26, rk=.02), st, (x, y, z), (HP, 0, aus)); N.k(dk, r * .62, .08, r * .62, x + aus * .04, y - .06, z, .02, (0, 0, aus)); N.add(rohr([(x + r * 1.02 * math.cos(a), y - .02, z + r * 1.02 * math.sin(a)) for a in np.linspace(0, TAU, 25)[:-1]], r * .13, 8, False), stoff('muenzrand', '#7a4a10', rau=.35, metall=.9))
def muenze(name='muenze', gr=1.0):
    P = punkt(name); N = Netz(name); g = stoff('goldm', '#ffc040', '#c07818', rau=.22, metall=.85, licht=.25); N.add(walze(.40, .10, 32, rk=.03), g, (0, 0, 0), (HP, 0, 0)); [N.add(rohr([(.37 * math.cos(a), y, .37 * math.sin(a)) for a in np.linspace(0, TAU, 29)[:-1]], .035, 8, False), g) for y in (-.05, .05)]; N.k(stoff('loch', '#2a1604', rau=1), .22, .12, .22, 0, 0, 0, .01); N.fertig(P, winkel=50); P.scale = (gr,) * 3; return P
# ------------------------------------------------ Monster
HAUT = {}
def leib(name, dunkel, hell, st=.45): return BE.hautmonster('tinte' + name, dunkel, hell, GOLD, 7.0, risse=st, rau=.30, lack=.6, rissgr=1.1, ohne=8.2)
def maulkopf(b, Y, Z, br=1.0):
    """breiter Kopf, der fast nur aus Maul besteht"""
    b['form'] += [('kopf', (0, Y + .25, Z + .62), (.42 * br, Y + .15, Z + .66), .62, .56), ('kopf', (0, Y - .30, Z + .42), (.62 * br, Y - .20, Z + .40), .34, .30), ('kopf', (.30 * br, Y - .42, Z + .92), (.72 * br, Y - .20, Z + .96), .17, .14), ('hals', (0, .25, 8.0), (0, Y + .3, Z + .2), .62, .52), ('kiefer', (.86 * br, Y + .05, Z + .05), (.62 * br, Y - .55, Z - .34), .20, .19), ('kiefer', (0, Y - .72, Z - .40), (.62 * br, Y - .55, Z - .36), .22, .20), ('kiefer', (0, Y - .20, Z - .34), (.4 * br, Y - .20, Z - .34), .26, .22)]; return b
def maulteil(s, Y, Z, br=1.0, zaehne=11, auge_=.30, zl=.34, augen=((.40, .74, 1.0),), licht=5):
    dk = stoff('hoehle', '#030203', rau=1); kst = BE.knochenst('#e6dcc0', 'schuldzahn'); N = Netz('gesicht')
    for x, z, g in augen: [auge(N, v * x * br, Y - .56, Z + z, auge_ * g, muenzst(licht), dk, v * .30) for v in ((-1, 1) if x else (1,))]
    BE.gebiss(N, kst, Y + .02, Z + .20, .80 * br, .74, zaehne, zl); s.teil('kopf', N, 60); N = Netz('unter'); BE.gebiss(N, kst, Y + .10, Z - .26, .72 * br, .74, zaehne - 1, zl * .92, -1); s.teil('kiefer', N, 60)
def behaengt(s, L):
    """Schuldscheine am Leib: (knochen, punkt, drehung, größe)"""
    s.zettel = [zettel(s.g[b], p, r, g, i) for i, (b, p, r, g) in enumerate(L)]
    for o in s.zettel: o['zettel'] = 1
def brustzettel(y=-1.0, n=3, gr=1.0, saat=1):
    R = _r.Random(saat); return [('brust', ((i - (n - 1) / 2) * 1.0 + R.uniform(-.1, .1), y + .16 * abs(i - (n - 1) / 2), 7.2 - .35 * (i % 2)), (R.uniform(-.16, -.02), R.uniform(-.25, .25), .30 * (i - (n - 1) / 2)), gr) for i in range(n)]
def schurz(r=(1.15, .95), z=4.75, n=11, gr=1.15, saat=1, reihen=2):
    """Rock aus Schuldscheinen rund um die Hüfte"""
    R = _r.Random(saat); L = []
    for k in range(reihen):
        for i in range(n): a = TAU * (i + .5 * k) / n + R.uniform(-.08, .08); L.append(('huefte', ((r[0] + .10 * k) * math.sin(a), -(r[1] + .10 * k) * math.cos(a), z + .72 * k + R.uniform(-.08, .08)), (-.12, R.uniform(-.10, .10), a), gr * R.uniform(.9, 1.05)))
    return L
def knirps(name='knirps', gr=.30, h=.08):
    """die kleinste Schuld: fast nur Kopf, ein einziger Zahn, ein Zettel als Umhang"""
    K = dict(huefte=((0, 0, 2.0), None), bauch=((0, 0, 2.4), 'huefte'), brust=((0, 0, 3.0), 'bauch'), hals=((0, 0, 3.7), 'brust'), kopf=((0, 0, 4.0), 'hals'), kiefer=((0, -.2, 4.6), 'kopf'), oberarmL=((1.05, 0, 3.6), 'brust'), unterarmL=((1.75, -.05, 2.8), 'oberarmL'), handL=((2.05, -.2, 2.1), 'unterarmL'), fingerL=((2.1, -.25, 1.9), 'handL'), beinL=((.60, 0, 1.9), 'huefte'), wadeL=((.68, 0, 1.1), 'beinL'), fussL=((.70, 0, .35), 'wadeL'))
    F = [('huefte', (0, 0, 2.0), (.3, 0, 2.1), .85, .80), ('bauch', (0, 0, 2.5), (0, 0, 3.2), .95, .85), ('kopf', (0, .15, 5.7), (.75, .10, 5.6), 1.50, 1.25), ('kopf', (0, .1, 6.9), (.1, .2, 7.7), .55, .10), ('kiefer', (0, -.35, 4.45), (.7, -.25, 4.55), .62, .50), ('oberarmL', (.95, 0, 3.6), (1.75, -.05, 2.8), .36, .30), ('unterarmL', (1.75, -.05, 2.8), (2.05, -.2, 2.1), .30, .30), ('handL', (2.05, -.2, 2.1), (2.1, -.3, 1.8), .36, .32), ('beinL', (.6, 0, 1.8), (.68, 0, 1.1), .48, .42), ('wadeL', (.68, 0, 1.1), (.7, 0, .5), .40, .38), ('fussL', (.7, .05, .30), (.72, -.5, .26), .34, .32)]
    s = BE.Bestie(name, dict(kn=K, form=F, k=.3), leib('knirps', '#15121c', '#4a4260', .0), h, gr); dk = stoff('hoehle', '#030203', rau=1); N = Netz('gesicht'); [auge(N, v * .68, -1.36, 5.85, .50, muenzst(4), dk, v * .28) for v in (-1, 1)]; N.k(dk, 1.5, .5, .16, 0, -1.02, 4.95, .06); N.add(rohr([(.28, -1.42, 4.98), (.29, -1.46, 4.72), (.28, -1.44, 4.50)], [.13, .11, .01], 8), BE.knochenst('#e6dcc0', 'schuldzahn')); s.teil('kopf', N, 60)
    behaengt(s, [('brust', (0, -1.06, 2.75), (-.05, .08, 0), 1.35), ('brust', (0, 1.10, 3.0), (.10, -.06, PI), 1.7)]); return s
def baecker(name='baecker', gr=.62, h=.08):
    """Schuld des Bäckers: teigig und breit, Kruste auf dem Rücken, Ofenglut im Maul"""
    Y, Z = -.85, 8.35; b = maulkopf(BE.mensch(schulter=2.35, brust=1.45, arm=.92, bauch=1.7, mager=-.25, hals=.45), Y, Z, 1.12); b['form'] += [('bauch', (0, -.45, 5.9), (0, -.35, 6.5), 1.25, 1.15), ('huefte', (0, -.2, 5.1), (.5, -.1, 5.2), 1.05, .95)]
    s = BE.Bestie(name, b, BE.hautmonster('teig', '#3a1c0c', '#8e5628', None, rau=.75, lack=.1, beule=.9), h, gr); maulteil(s, Y, Z, 1.12, 9, .32, .30); kr = stoff('kruste', '#a85a1e', '#4a2208', rau=.8, skala=1.6, menge=1, beule=1.0, bskala=5); N = Netz('kruste'); [N.add(kugel(1.0 - .1 * abs(i), .55, .42, 16), kr, (0, 1.25 + .05 * abs(i), 7.0 + i * .72), (.2 * i, 0, 0)) for i in (-2, -1, 0, 1)]; [N.add(kugel(.62, .5, .40, 14), kr, (v * 2.35, .1, 8.05), (0, v * .5, 0)) for v in (-1, 1)]; s.teil('brust', N, 60); N = Netz('haube'); N.add(kugel(.95, .85, .50, 18), kr, (0, Y + .25, Z + 1.32)); [N.k(stoff('schnitt', '#e8c088', rau=.9), .10, 1.0, .10, x, Y + .15, Z + 1.75 - .25 * abs(x), .04, (0, 0, .5)) for x in (-.4, 0, .4)]; s.teil('kopf', N, 60); behaengt(s, brustzettel(-1.25, 2, 1.1, 2) + [('bauch', (.2, -1.70, 6.0), (-.1, .1, 0), 1.3)] + schurz((1.60, 1.45), 4.9, 13, 1.2, 3)); return s
def schmied(name='schmied', gr=.66, h=.08):
    """Schuld des Schmieds: Eisenschultern, Amboss auf dem Kopf, glühende Risse"""
    Y, Z = -.85, 8.45; b = maulkopf(BE.mensch(schulter=2.6, brust=1.35, arm=1.18, bauch=.8, mager=0, hals=.45), Y, Z, 1.0); s = BE.Bestie(name, b, BE.hautmonster('eisenhaut', '#14161c', '#4e545f', '#ff6a1a', 9.0, risse=.6, rau=.35, rissgr=1.2, ohne=8.2), h, gr); maulteil(s, Y, Z, 1.0, 11, .28, .36); e = BE.eisen('#565c68')
    N = Netz('amboss'); N.k(e, 1.5, 1.3, .30, 0, Y + .15, Z + 1.20, .06); N.k(e, 1.0, .9, .35, 0, Y + .15, Z + 1.5, .06); N.k(e, 2.3, 1.2, .55, .1, Y + .15, Z + 1.92, .07); BE.horn([(1.2, Y + .15, Z + 1.95), (1.8, Y + .15, Z + 2.0), (2.5, Y + .15, Z + 2.15)], .30, e, N, False); s.teil('kopf', N, 40)
    for q, v in (('L', 1), ('R', -1)): N = Netz('schulter'); [N.k(e, 1.5 - .25 * i, 1.7 - .2 * i, .32, v * (2.55 + .15 * i), .1, 7.75 + .34 * i, .07, (0, v * .45, 0)) for i in range(3)]; s.teil('oberarm' + q, N, 40); N = Netz('faust'); N.k(e, 1.15, 1.15, 1.35, v * 3.15, -.15, 3.1, .10); s.teil('hand' + q, N, 40)
    behaengt(s, brustzettel(-1.15, 3, 1.0, 5) + schurz((1.20, 1.0), 4.75, 11, 1.1, 4)); return s
NB = 9
class Witwe:
    """Schuld der Witwe: neun dünne Beine, schwarzer Schleier, viele Münzaugen"""
    def __init__(s, gr=.62):
        s.w = punkt('witwe'); s.gr = gr; s.w.scale = (gr,) * 3; s.leib = punkt('wleib', s.w, (0, 0, 5.2)); h = stoff('chitin', '#1b1622', '#07050a', rau=.22, lack=.8, skala=2, beule=.4, bskala=8); dk = stoff('hoehle', '#030203', rau=1); kst = BE.knochenst('#e6dcc0', 'schuldzahn'); N = Netz('wl'); N.add(kugel(1.55, 2.1, 1.35, 30), h, (0, 1.6, .5)); N.add(kugel(1.0, 1.05, .95, 26), h, (0, -.8, 0)); [auge(N, x, -1.72 - .1 * (1 - abs(x)), z, r, muenzst(5), dk, x * .5) for x, z, r in ((-.38, .16, .26), (.38, .16, .26), (-.72, .46, .15), (.72, .46, .15), (0, .60, .17), (-.33, .72, .11), (.33, .72, .11))]; BE.gebiss(N, kst, -1.02, -.32, .62, .74, 11, .34); N.fertig(s.leib, winkel=60)
        N = Netz('schleier'); f = stoff('schleierst', '#0a080e', '#1c1824', rau=.95, skala=6, bart='gewebe', beule=.6, bskala=40); V = []; Q = []; n, m = 40, 9
        for j in range(m + 1):
            for i in range(n + 1): a = lerp(.62, TAU - .62, i / n) - HP; q = j / m; r = .30 + 1.35 * q ** .6 + .16 * q * math.sin(i * 1.3); V.append((r * math.cos(a), -.55 + r * 1.05 * math.sin(a), 1.30 - 2.0 * q ** 1.6 + (.16 * (i % 2) if j == m else 0)))
        Q = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(m) for i in range(n)]; N.add((V, Q), f); N.add(rohr([(.42 * math.cos(a), -.55 + .42 * math.sin(a), 1.22) for a in np.linspace(0, TAU, 21)[:-1]], .10, 8, False), h); N.fertig(s.leib, winkel=80); [zettel(s.leib, (v * 1.35, 1.6, .9), (0, v * -.9, v * HP), 1.2, i) for i, v in enumerate((-1, 1))]; zettel(s.leib, (0, 3.65, .7), (.2, 0, PI), 1.3, 2)
        s.B = []; N = Netz('glied'); N.add(rohr([(0, 0, 0), (0, 0, .5), (0, 0, 1)], [.20, .15, .10], 10), h); o = N.fertig(gewicht=False)
        for i in range(NB * 2): q = o.copy(); bpy.context.scene.collection.objects.link(q); q.parent = s.w; q.rotation_mode = 'QUATERNION'; s.B.append(q)
        o.location = (0, 0, -90); s.W = [(-1.15 + .28 * k if k < 4 else 1.15 - .28 * (k - 4)) for k in range(8)]
    def pose(s, x, y, dreh=0.0, T=0.0, geht=0.0, hoch=0.0, kopf=0.0):
        s.w.location = (x, y, 0); s.w.rotation_euler = (0, 0, dreh); s.leib.location = (0, 0, 4.0 + hoch + .14 * math.sin(T * 5) * (.4 + geht)); s.leib.rotation_euler = (kopf, .05 * math.sin(T * 3.1), .06 * math.sin(T * 2.3)); z0 = s.leib.location.z
        for i in range(NB):
            v = (-1, 1)[i % 2]; k = i // 2; a = (-.95 + .62 * k) if i < 8 else HP; ph = T * 11 + i * 2.4; he = max(0, math.sin(ph)) * geht; vor = .55 * math.cos(ph) * geht; p0 = Vector((v * .9 * math.cos(a), .4 + 1.0 * math.sin(a), z0)) if i < 8 else Vector((0, 3.0, z0)); d = Vector((v * math.cos(a), math.sin(a), 0)) if i < 8 else Vector((0, 1, 0)); kn = p0 + d * 2.2 + Vector((0, vor * .4, 2.4 + .3 * he)); f = p0 + d * 4.4 + Vector((0, vor, 0)); f.z = he * .9
            for q, (u, w) in zip(s.B[2 * i:2 * i + 2], ((p0, kn), (kn, f))): e = w - u; q.location = u; q.scale = (1, 1, e.length) if q is s.B[2 * i] else (.7, .7, e.length); q.rotation_quaternion = e.to_track_quat('Z', 'Y')
def hausfresser(name='fresser', gr=1.6, h=.09):
    """große Schuld: riesiger Bauch, Maul so breit wie eine Haustür"""
    Y, Z = -1.0, 8.35; b = maulkopf(BE.mensch(schulter=2.7, brust=1.5, arm=1.2, bauch=1.5, mager=-.1, hals=.6), Y, Z, 1.45); b['form'] += [('bauch', (0, -.35, 5.8), (0, -.25, 6.6), 1.35, 1.25), ('brust', (0, .85, 8.1), (0, 1.5, 8.7), .4, .05)]
    s = BE.Bestie(name, b, leib('gross', '#0c0a12', '#3c3450', .55), h, gr); maulteil(s, Y, Z, 1.45, 13, .34, .50, ((.36, .80, 1.0), (.66, 1.06, .5))); behaengt(s, [(b, (x, y + .05, z - .75), r_, g) for b, (x, y, z), r_, g in brustzettel(-1.45, 4, .95, 7)] + [('bauch', (-.5, -1.72, 5.9), (-.08, -.12, -.2), 1.2), ('bauch', (.7, -1.62, 5.6), (-.08, .16, .25), 1.1), ('oberarmL', (2.75, -.62, 6.7), (0, .1, .3), .8), ('oberarmR', (-2.75, -.62, 6.7), (0, -.1, -.3), .8)] + schurz((1.35, 1.15), 4.85, 12, 1.15, 5)); return s
def stadtschuld(name='riese', gr=7.0, h=.075):
    """die Schuld des Verleihers: so groß wie die Stadt, auf Schultern und Rücken stehen Häuser, an ihm hängen tausend Schlüssel"""
    Y, Z = -.95, 8.45; b = maulkopf(BE.mensch(schulter=2.8, brust=1.4, arm=1.25, bauch=.95, mager=.12, hals=.5), Y, Z, 1.2); b['form'] += [('brust', (0, .9, 8.1 - .5 * i), (0, 1.8, 8.8 - .5 * i), .30, .04) for i in range(4)]
    s = BE.Bestie(name, b, BE.hautmonster('tinteriese', '#07060b', '#2c2636', GOLD, 9.0, risse=.62, rau=.4, rissgr=1.7, ohne=8.3), h, gr); maulteil(s, Y, Z, 1.2, 15, .27, .36, ((.36, .72, 1.0), (.70, .98, .5), (.0, 1.12, .55)), 7); R = _r.Random(6); M = mauerst('#3c3842', 'rmauer', 5); da = stoff('rdach', '#3a1f24', '#160a0e', rau=.6); li = leuchte('rfenster', '#ffb040', 5)
    def h_(N, x, y, z, g, rx=0, ry=0, rz=0):
        r = dr(rx, ry, rz); o = np.array([x, y, z]); N.k(M, .62 * g, .62 * g, .9 * g, *(o + r @ np.array([0, 0, .45 * g])), .02, (rx, ry, rz)); N.add(prisma([(-.40 * g, 0), (.40 * g, 0), (0, .62 * g)], .72 * g), da, o + r @ np.array([0, 0, .9 * g]), (rx, ry, rz), glatt=False); [N.k(li, .12 * g, .05, .16 * g, *(o + r @ np.array([xx * g, -.32 * g, zz * g])), .005, (rx, ry, rz)) for xx, zz in ((-.15, .35), (.15, .35), (0, .70))]
    for q, v in (('L', 1), ('R', -1)):
        N = Netz('hschulter'); [h_(N, v * (2.35 + .42 * i), -.35 + .38 * j + R.uniform(-.1, .1), 8.15 - .16 * i * i, R.uniform(.55, .95), -.10 + .1 * j, v * (.15 + .22 * i), R.uniform(-.3, .3)) for i in range(3) for j in range(3)]; s.teil('oberarm' + q, N, 30)
    N = Netz('hruecken'); [h_(N, x + R.uniform(-.1, .1), 1.05 + .1 * k, 8.35 - .75 * k, R.uniform(.55, .9), -.5 - .15 * k, 0, R.uniform(-.3, .3)) for k in range(3) for x in (-1.3, -.6, .1, .8, 1.5)]; s.teil('brust', N, 30)
    e = stoff('schluesselg', '#d8a030', '#8a5a14', rau=.3, metall=.8); sk = lambda N, x, y, z, g: (N.add(rohr([(x + .11 * g * math.cos(a), y, z + .11 * g * math.sin(a)) for a in np.linspace(0, TAU, 11)[:-1]], .032 * g, 5, False), e), N.k(e, .055 * g, .05 * g, .42 * g, x, y, z - .32 * g, .01), N.k(e, .13 * g, .05 * g, .06 * g, x + .08 * g, y, z - .48 * g, .005), N.k(e, .10 * g, .05 * g, .06 * g, x + .07 * g, y, z - .38 * g, .005))
    N = Netz('schl'); [sk(N, x + R.uniform(-.05, .05), -1.02 + .22 * abs(x) ** 1.6 * .5 - .1, 7.55 - .62 * k + .18 * abs(x), R.uniform(.8, 1.15)) for k in range(2) for x in np.linspace(-1.5, 1.5, 11)]; s.teil('brust', N, 30); N = Netz('schl2'); [sk(N, x, -.98 + .12 * abs(x), 5.75 - .1 * (i % 2), 1.0) for i, x in enumerate(np.linspace(-.95, .95, 9))]; s.teil('bauch', N, 30); behaengt(s, brustzettel(-1.22, 3, .8, 9)); return s
# ------------------------------------------------ Menschen
def nela(name='nela', gr=.94): return Held(name, '#c98f68', ('bob', '#14121a', '#4a3a66'), dict(iris='#ffb02a', wimpern=1, gross=1.12, narben=[(18, 66, 30, 76, 'schmutz')]), dict(art='rin', c='#7a5418', c2='#d8c49a', arm='aermel', ca='#7a5418', hose='#262230', extra=[('schal', '#2c4a56'), 'schoss']), gr=gr, saat=171)
def verleiher(name='verl', jung=False): return Held(name, '#d6b090', ('zurueck', '#1e1a20' if jung else '#cfcad2', None), dict(iris='#8a2a2a', brauen=1.4, ringe=0 if jung else 1, stoppel=0 if jung else 1), dict(art='general', c='#3a1026', wappen='#e6b23c', arm='platten', knie='platte', metall='#e0a83a', hose='#1c1620', extra=['schulter', ('kragen', '#e0a83a'), ('umhang', '#57122e')]), gr=1.14, saat=173)
def soldat5(): return Held('soldg', '#c89a78', ('glatze', '#2a2018', None), dict(iris='#6a5a4a'), dict(art='wache', c='#3a2432', wappen='#e6b23c', arm='platten', knie='platte', metall='#c8963a', hose='#1e1a22', extra=['helm', 'schulter', ('umhang', '#3a1424')]), gr=1.04, saat=175)
def alt(i): return Held(f'alt{i}', ('#e0b896', '#c89878')[i], (('zurueck', '#dcd6d0', None), ('glatze', '#c8c4be', None))[i], dict(iris='#7a8a6a', ringe=1), dict(art='volk', c=('#5a4a6a', '#4a5a4a')[i], c2='#c4b494', arm='aermel', ca='#c4b494', hose='#2c2832', armband=0), gr=(.90, .96)[i], saat=177 + i)
def kind(): return Held('kind', '#b87a52', ('kurz', '#2a1a12', None), dict(iris='#6a4a2a', gross=1.22, ringe=1, narben=[(16, 66, 28, 76, 'schmutz'), (66, 60, 76, 70, 'schmutz')]), dict(art='volk', c='#6a5a48', c2='#8a7a60', arm='aermel', ca='#8a7a60', hose='#3a3238', armband=0), gr=.66, saat=181)
def fremder(): return Held('fremd', '#a06a48', ('lang', '#6a6470', None), dict(iris='#5a8a9a', ringe=1), dict(art='held', c='#3c4654', c2='#8a8478', hose='#24222a', arm='aermel', ca='#3c4654', extra=['kragen', 'schoss', ('umhang', '#2c3440')]), gr=1.08, saat=183)
# ------------------------------------------------ Kleinteile
def schwert(eltern=None, p=(0, 0, 0), rot=(0, 0, 0)):
    P = punkt('schwert', eltern, p); P.rotation_euler = rot; N = Netz('schwert'); e = BE.eisen('#9aa2b0'); N.add(prisma([(-.13, 0), (.13, 0), (.11, 2.5), (0, 2.9), (-.11, 2.5)], .06), e, (0, 0, .25), glatt=False); N.k(stoff('heft', '#c8963a', rau=.3, metall=.85), .72, .16, .14, 0, 0, .20, .03); N.add(walze(.08, .62, 10), holz('#3a2216'), (0, 0, -.16)); N.add(kugel(.12, .12, .12, 10), stoff('heft', '#c8963a'), (0, 0, -.52)); N.fertig(P, winkel=30); return P
def schluessel(name='schl', gr=1.0, eltern=None):
    P = punkt(name, eltern); P.scale = (gr,) * 3; e = stoff('schluesselg', '#d8a030', '#8a5a14', rau=.3, metall=.8); N = Netz(name); N.add(rohr([(.24 * math.cos(a), 0, .42 + .24 * math.sin(a)) for a in np.linspace(0, TAU, 19)[:-1]], .065, 8, False), e); N.add(walze(.06, 1.0, 10), e, (0, 0, -.30)); [N.k(e, .26, .09, .10, .14, 0, z, .015) for z in (-.74, -.52)]; N.fertig(P, winkel=50); return P
class Buch:
    """das Schuldenbuch: Deckel klappt auf (q 0…1), Seiten voll kleiner Schuldscheine"""
    def __init__(s, eltern=None):
        s.w = punkt('buch', eltern); le = stoff('buchleder', '#3a1c12', '#160a06', rau=.6, skala=2, beule=.6, bskala=12); pa = stoff('papierstapel', '#c8b080', '#8a7048', rau=.95, skala=8, streck=(.2, .2, 6)); g = stoff('heft', '#c8963a', rau=.3, metall=.85); s.H = []
        for v in (-1, 1):
            H = punkt('buchh', s.w); N = Netz('buchh'); N.k(le, 1.5, .12, 2.1, v * .76, .10, 0, .03); N.k(pa, 1.36, .20, 1.92, v * .72, -.06, 0, .02); N.k(g, .20, .16, .20, v * 1.40, .10, .95, .03); N.k(g, .20, .16, .20, v * 1.40, .10, -.95, .03); N.fertig(H); [zettel(H, (v * (.42 + .62 * i), -.18, .45 - .92 * j), (0, 0, 0), .60, i + j) for i in range(2) for j in range(2)]; s.H.append(H)
        N = Netz('siegel'); N.add(walze(.34, .08, 24), stoff('goldm', '#ffc040', '#c07818', rau=.22, metall=.85, licht=.25), (.76, .20, 0), (HP, 0, 0)); N.fertig(s.H[1])
    def pose(s, p, rot=(0, 0, 0), q=1.0, gr=1.0): s.w.location = p; s.w.rotation_euler = rot; s.w.scale = (gr,) * 3; [setattr(H, 'rotation_euler', (0, 0, v * lerp(HP * .98, .22, q) * (-1))) for H, v in zip(s.H, (-1, 1))]
class Augenfeld:
    """312 Augenpaare im Dunkeln; auf(q) öffnet sie nacheinander"""
    def __init__(s, n, ort, saat=3):
        R = _r.Random(saat); s.w = punkt('augenfeld'); s.O = []; N = Netz('paar'); g = muenzst(3); dk = stoff('hoehle', '#030203', rau=1); [(N.add(walze(.26, .06, 18), g, (v * .34, 0, 0), (HP, 0, 0)), N.k(dk, .13, .06, .13, v * .34, -.03, 0, .01)) for v in (-1, 1)]; o = N.fertig(gewicht=False); o.location = (0, 0, -90); s.P = []
        for i in range(n):
            for _ in range(60):
                p = ort(R, i); 
                if all((p[0] - q[0]) ** 2 + (p[2] - q[2]) ** 2 > .95 for q in s.P): break
            s.P.append(p); q = o.copy(); bpy.context.scene.collection.objects.link(q); q.parent = s.w; q.location = p; q.rotation_euler = (0, R.uniform(-.25, .25), 0); s.O.append(q)
        s.z = [R.random() for _ in s.O]; s.g = [R.choice((.55, .7, .85, 1.0, 1.35)) for _ in s.O]
    def auf(s, q, T=0.0):
        for o, z, g in zip(s.O, s.z, s.g): a = klemm((q - z * .8) / .2); bl = 0 if ((T + z * 37) % 3.7) < .12 else 1; o.hide_render = bool(a <= 0); o.scale = (g, g, max(.02, g * a * bl))
class Bodenriss:
    """goldener Riss im Pflaster: wächst von der Mitte nach außen"""
    def __init__(s, name='riss', arme=7, r=9.0, saat=2, br=.42):
        R = _r.Random(saat); s.w = punkt(name); gl = leuchte('rissgold', '#ff8a12', 4); dk = stoff('rissrand', '#0c0908', rau=1)
        for m, k, z in ((dk, 1.0, .05), (gl, .52, .08)):
            R = _r.Random(saat); V = []; Q = []
            for a in range(arme):
                w = TAU * a / arme + R.uniform(-.3, .3); n = 9; p = np.array([0.0, 0.0]); l = r * R.uniform(.7, 1.1) / n
                for i in range(n + 1): b = br * k * (1 - i / n) ** .7 * R.uniform(.7, 1.3) + .012; q = np.array([-math.sin(w), math.cos(w)]) * b; V += [(p[0] + q[0], p[1] + q[1], z), (p[0] - q[0], p[1] - q[1], z)]; w += R.uniform(-.55, .55); p = p + np.array([math.cos(w), math.sin(w)]) * l
                o = len(V) - 2 * (n + 1); Q += [(o + 2 * i, o + 2 * i + 1, o + 2 * i + 3, o + 2 * i + 2) for i in range(n)]
            N = Netz(name + 'n'); N.add((V, Q), m, glatt=False); N.fertig(s.w, gewicht=False)
    def pose(s, p, q): s.w.location = (p[0], p[1], 0); s.w.scale = (max(.001, q), max(.001, q), 1)
class Zettelwirbel:
    """Schuldscheine fliegen; pose(f) mit f(i, zufall) -> (punkt, drehung, größe)"""
    def __init__(s, n=40, name='wirbel', saat=4): R = _r.Random(saat); s.w = punkt(name); s.O = [zettel(s.w, (0, 0, 0), (0, 0, 0), .62, i) for i in range(n)]; s.R = [(R.random(), R.random(), R.random(), R.random()) for _ in range(n)]
    def pose(s, f):
        for i, (o, r) in enumerate(zip(s.O, s.R)): p, d, g = f(i, r); o.location = p; o.rotation_euler = d; o.scale = (max(.001, g),) * 3
def tafel_zahl(D, text): return D['zahl'][text]
def zahl(D, text, p, gr=1.0, rot=0.0):
    """goldene Zahl schwebt im Bild"""
    P = D['zahl'][text]; zeig(P, True); P.location = p; P.rotation_euler = (0, 0, rot); P.scale = (max(.001, gr),) * 3
def zahlen(D, L):
    D['zahl'] = {}; g = leuchte('zahlgold', '#ffcf4a', 2.4); dk = stoff('zahlrand', '#1a0f08', rau=1); D['zahlen'] = []
    for t in L: P = punkt('zahl' + t); schrift(t, 1.5, g, (0, 0, 0), eltern=P, dicke=.08, font='fett'); schrift(t, 1.56, dk, (.05, .16, -.05), eltern=P, dicke=.10, font='fett'); D['zahl'][t] = P; D['zahl' + t] = P; D['zahlen'].append(P)
def marktstand(x, y, d, c, ware, saat=1):
    W = punkt('stand', None, (x, y, 0)); W.rotation_euler = (0, 0, d); N = Netz('stand'); h = holz('#4a2f1a'); hx = holz('#4a2f1a', 'x'); [N.k(h, .24, .24, 6.0, v * 2.6, w * 1.3, 3.0, .03) for v in (-1, 1) for w in (-1, 1)]; N.k(hx, 5.6, 2.8, .22, 0, 0, 2.3, .03); [N.k(hx, 1.1, .14, 2.0, -2.2 + 1.1 * i, -1.35, 1.2, .03) for i in range(5)]; a, b = tuchst(c), tuchst('#a89878'); [N.add(kasten(.60, 3.8, .07, .01), a if i % 2 else b, (-2.7 + .6 * i, -.2, 6.2), (.22, 0, 0)) for i in range(10)]; R = _r.Random(saat)
    for i in range(12): p = (-2.2 + .85 * (i % 6) + R.uniform(-.1, .1), -.6 + .9 * (i // 6), 2.62); (N.add(kugel(.42, .30, .26, 12), stoff('brotw', '#a8662a', '#5a2c0c', rau=.8, beule=.5, bskala=6), p) if ware == 'brot' else N.k(BE.eisen('#565c68'), .22, .9, .22, *p, .04, (0, 0, R.uniform(-.5, .5))) if ware == 'eisen' else N.add(dreh([(0, 0), (.24, 0), (.30, .4), (.16, .62), (.18, .75), (0, .75)], 12), stoff('krugw', ('#6a3a22', '#3a4a5a')[i % 2], rau=.5), (p[0], p[1], 2.42)))
    N.fertig(W); return W
def licht_nacht(D, st=.45): welt(D, st); D['sonne'].data.energy *= st * .55; D['kalt'].data.energy *= .9
# ------------------------------------------------ Ort m: der Markt (Norden = +Y); Gasse hinter Nela im Norden, Verleiher kommt von Süden
def markt():
    D = grund(.72); D['sonne'].data.color = (1.0, .66, .40); D['kalt'].data.color = (.36, .40, 1.0); pflaster(-17, 17, -34, 30, .95, '#5a5468'); li = 'lf'; A = []
    for i, (w, h, g, c, da) in enumerate(((9.4, 8.6, 6.4, '#6a5a52', '#3a2430'), (8.4, 10.4, 5.6, '#544a5a', '#2a2234'), (10.0, 7.8, 7.4, '#6e5a44', '#40262a'))): A.append(haus(200 + 20 * i, 0, w, 8, h, g, c, da, '#20140e', '#2e2018', 0, [(-2.7, 3.2, 1.5, 2.0), (2.7, 3.2, 1.5, 2.0), (-2.4, h - 2.0, 1.4, 1.7), (2.4, h - 2.0, 1.4, 1.7)], 0, '#2e1a10', licht='#ffb040'))
    R = _r.Random(4); H = punkt('haeuser'); D['haus0'] = A
    for v in (-1, 1):
        for k, y in enumerate((-38, -27.5, -17, -6.5, 4, 14.5, 25, 35.5)): q = klon(A[(k * 2 + (v > 0)) % 3], H); q.location = (v * (17.6 + R.uniform(0, 1.0)), y, 0); q.rotation_euler = (R.uniform(-.02, .02), R.uniform(-.03, .03), -v * HP + R.uniform(-.06, .06)); q = klon(A[(k + 1) % 3], H); q.location = (v * (31 + R.uniform(0, 3)), y + 4, 3.5); q.rotation_euler = (0, 0, -v * HP + R.uniform(-.2, .2))
    D['nord'] = punkt('nord')
    for x, y, d, k in ((-11.5, 31, .06, 1), (0, 32.5, 0, 0), (11.5, 31, -.06, 2), (-22, 42, .1, 0), (-7, 46, 0, 2), (8, 45, 0, 1), (23, 43, -.1, 0)): q = klon(A[k], D['nord']); q.location = (x, y, 3.5 if y > 40 else 0); q.rotation_euler = (0, 0, d)
    D['sued'] = punkt('sued')
    for x, y, d, k in ((-13, -50, PI, 1), (13, -50, PI, 2), (-24, -58, PI, 0), (24, -58, PI, 1)): q = klon(A[k], D['sued']); q.location = (x, y, 0); q.rotation_euler = (0, 0, d)
    D['muster'] = klon(A[0]); D['muster'].location = (0, 0, -90)
    [setattr(a, 'location', (0, 0, -80)) for a in A]; M = mauerst('#4a4454', 'mauerm'); da = stoff('dachm', '#2e2230', '#120c16', rau=.6, skala=2, beule=.5, bskala=6); fe = leuchte('fenster', '#ffa03a', 3.2); N = Netz('fern'); [turm(N, x, y, r, h, M, da, fe, saat=i) for i, (x, y, r, h) in enumerate(((-30, 58, 3.6, 34), (28, 60, 3.8, 38), (-48, 70, 4, 44), (50, 72, 4.2, 42), (-34, -60, 3.6, 32), (36, -64, 3.8, 36)))]; tor(N, 0, -52, 11, 12, M, 3.0); N.fertig(winkel=45)
    [laterne(x, y, 6.4, True, 420) for x, y in ((-12.5, -8), (12.5, -8), (-12.5, 9), (12.5, 9), (-12.5, 23), (12.5, 23), (-12.5, -25), (12.5, -25))]
    D['staende'] = punkt('staende'); [setattr(marktstand(x, y, d, c, w, i), 'parent', D['staende']) for i, (x, y, d, c, w) in enumerate(((-11.5, 1.5, .55, '#8a2a2a', 'brot'), (11.5, 1.5, -.55, '#2a4a6a', 'eisen'), (-10.5, 15, .35, '#5a3a6a', 'krug'), (10.5, 15, -.35, '#3a5a3a', 'brot')))]
    D.update(nela=nela(), verl=verleiher(), knirps=knirps(), baecker=baecker(), schmied=schmied(), witwe=Witwe(), fresser=hausfresser(), alt0=alt(0), alt1=alt(1), kind=kind(), fremd=fremder(), nelak=nela('nelak', .64)); D['witwe_'] = D['witwe'].w; V = [volk(i) for i in range(4)]; D['V'] = V
    D['buch'] = Buch(); D['buch_'] = D['buch'].w; D['muenze'] = muenze(); D['riss'] = Bodenriss(); D['riss_'] = D['riss'].w; D['riss2'] = Bodenriss('riss2', 12, 26, 7, .58); D['riss2_'] = D['riss2'].w; D['glut'] = birne((0, 0, -50), 0, '#ffa82a', 1.5); D['br'] = Brocken(70, 2); D['br_'] = D['br'].w; D['jung'] = verleiher('jung', True); D['sch'] = Brocken(60, 9, stoff('glas', '#bfe0ff', '#6a90c0', rau=.08, lack=1, licht=.5)); D['sch_'] = D['sch'].w; D['fuell'] = birne((0, -60, 5), 0, '#ffcf9a', .8); D['wirbel'] = Zettelwirbel(44); D['wirbel_'] = D['wirbel'].w; zahlen(D, ('1', '2', '3', '10', '200', '300', '312'))
    S5 = soldat5(); s_ = schwert(S5.armR, (0, -.30, -1.45), (HP * .95, 0, 0)); S5.pose(0, 0, aL=(.1, .12), aR=(.55, .10)); B1 = gebacken(S5); zeig(s_, False); S5.pose(0, 0, aL=(.9, .5), aR=(.9, .5), kopf=(-.10, 0, 0)); B2 = gebacken(S5); D['heer'] = punkt('heer'); D['heer2'] = punkt('heer2'); D['sold'] = S5; bpy.data.objects.remove(s_.children[0]); D['schwerter'] = [schwert() for _ in range(9)]; D['schw_'] = punkt('schwg'); [setattr(o, 'parent', D['schw_']) for o in D['schwerter']]
    for B, P in ((B1, D['heer']), (B2, D['heer2'])):
        for j in range(10):
            for i in range(10): q = klon(B, P); q.location = ((i - 4.5) * 2.55 + R.uniform(-.1, .1), -14.5 - 2.7 * j + R.uniform(-.1, .1), 0); q.rotation_euler = (0, 0, PI + R.uniform(-.05, .05))
    # die Schuldmonster als stehende Schar hinter Nela
    ST = []
    for M_, w in ((D['baecker'], {}), (D['schmied'], {}), (D['fresser'], {})):
        M_.pose(0, 0, 0, 0, 0, misch(RUHE, dict(kiefer=(.22, 0, 0), oberarmL=(-.15, -.45, 0), oberarmR=(-.1, .45, 0), brust=(.22, 0, 0), kopf=(-.10, 0, 0)), 1)); ST.append(gebacken(M_))
    D['knirps'].pose(0, 0, 0, 0, 0, dict(oberarmL=(0, -.3, 0), oberarmR=(0, .3, 0))); ST.append(gebacken(D['knirps'])); D['schar'] = punkt('schar'); D['scharL'] = []
    for i in range(34):
        k = (0, 1, 3, 0, 1, 3, 2, 3)[i % 8]; rei = i // 9; x = ((i % 9) - 4) * 3.1 + R.uniform(-.7, .7); y = 8.5 + 4.2 * rei + R.uniform(-.8, .8) + (4.5 if k == 2 else 0) - (2.0 if k == 3 else 0); q = klon(ST[k], D['schar']); q.location = (x, y, 0); g = R.uniform(.80, 1.10); q.scale = tuple(a * g for a in q.scale); q.rotation_euler = (0, 0, R.uniform(-.25, .25)); D['scharL'].append(q)
    D['scharg'] = [tuple(q.scale) for q in D['scharL']]
    N = Netz('dunkelheit'); N.k(stoff('finster', '#020104', rau=1), 60, .4, 40, 0, 26.0, 20, .0); D['finster'] = N.fertig(gewicht=False); D['finster'].visible_shadow = False
    D['augen'] = Augenfeld(312, lambda R, i: (R.uniform(-17, 17), 25.5 - R.uniform(0, 1.5), 1.0 + 24.0 * R.random() ** 1.1)); D['augen_'] = D['augen'].w; D['riese'] = stadtschuld()
    D['bodenauge'] = punkt('bodenauge'); N = Netz('bodenauge'); N.add(walze(4.4, .10, 48), stoff('finster', '#020104', rau=1), (0, 0, .10)); N.add(walze(3.5, .12, 48), muenzst(3), (0, 0, .16)); N.k(stoff('hoehle', '#030203', rau=1), 2.1, 2.1, .12, 0, 0, .24, .1); [N.add(rohr([(r * math.cos(a), r * math.sin(a), .20) for a in np.linspace(0, TAU, 49)[:-1]], .16, 8, False), stoff('muenzrand', '#7a4a10', rau=.35, metall=.9)) for r in (3.5, 2.7)]; N.fertig(D['bodenauge'], winkel=50)
    D['schl'] = [schluessel(f'sl{i}') for i in range(12)]; D['schl_'] = punkt('schlg'); [setattr(o, 'parent', D['schl_']) for o in D['schl']]
    # Schuldschein, dem Zähne wachsen
    Z_ = D['zahnz'] = punkt('zahnz'); zettel(Z_, (0, 0, .06), (-HP, 0, 0), 3.0, 0); D['zz'] = punkt('zz', Z_); N = Netz('zz'); [BE.gebiss(N, BE.knochenst('#e6dcc0', 'schuldzahn'), .2, 0, 1.0, 1.5, 13, .9, -1)]; N.fertig(D['zz'], winkel=60); D['za'] = punkt('za', Z_); N = Netz('za'); dk = stoff('hoehle', '#030203', rau=1); [auge(N, v * .55, 0, .55, .36, muenzst(4), dk) for v in (-1, 1)]; N.fertig(D['za'], winkel=60)
    D['basis'] = [D['nord'], D['sued'], D['staende'], H]; D['dinge'] = [D[k] for k in ('nela', 'verl', 'knirps', 'baecker', 'schmied', 'witwe_', 'fresser', 'alt0', 'alt1', 'kind', 'fremd', 'jung', 'sch_', 'nelak', 'buch_', 'muenze', 'riss_', 'riss2_', 'br_', 'wirbel_', 'heer', 'heer2', 'sold', 'schw_', 'schar', 'finster', 'augen_', 'riese', 'bodenauge', 'schl_', 'zahnz', 'muster', 'nord', 'sued', 'staende')] + V + D['zahlen']; return fertig_(D)
def fertig_(D):
    lichter(D); alt_ = D['reset']; W = [(o, o.location.copy(), o.rotation_euler.copy(), o.scale.copy()) for k in ('haeuser', 'nord', 'sued', 'staende', 'schar') for o in ([D[k]] if k in D else [])]
    def reset():
        alt_(); [(setattr(o, 'location', a), setattr(o, 'rotation_euler', b), setattr(o, 'scale', c)) for o, a, b, c in W]; [setattr(q, 'scale', g) for q, g in zip(D.get('scharL', []), D.get('scharg', []))]; [zeig(F.w, False) for F in ()]
    D['reset'] = reset; return D
# ------------------------------------------------ Ort k: Nelas Keller
def keller():
    himmel('innen', .20); M = mauerst('#443c48', 'mauerk3', .8); D = dict(asche=Asche(80, .10, 7), _ao=1); N = Netz('gew'); [N.k(M, 1, 40, 13, v * 9.5, 0, 6.5, .02) for v in (-1, 1)]; N.k(M, 20, 1, 13, 0, 14, 6.5, .02); N.k(stoff('decke3', '#16121a', rau=1), 20, 40, 1, 0, 0, 13.2); hz = holz('#2e1e14', 'x'); [N.k(hz, 19, .8, .9, 0, y, 12.4, .06) for y in (-9, -3, 3, 9)]; N.fertig(winkel=45); N = Netz('vor'); N.k(M, 20, 1, 13, 0, -20, 6.5, .02); N.fertig().visible_shadow = False; pflaster(-9, 9, -20, 14, .85, '#4c4654')
    D['vorn'] = flaechenlicht((-4.5, -11, 9), (0, 0, 3), 2.2, 700, '#ffc890'); D['blau'] = flaechenlicht((6, 11, 10), (0, 0, 3), 4, 900, '#5a6aff'); D['fuell'] = birne((0, -60, 5), 0, '#ffcf9a', .8); D['glut'] = birne((0, 0, -50), 0, '#ffa82a', 1.5)
    N = Netz('tisch'); hy = holz('#4a2f1a', 'x'); N.k(hy, 4.6, 2.4, .24, 0, 0, 2.3, .04); [N.k(hy, .3, .3, 2.2, v * 2.0, w * .9, 1.1, .03) for v in (-1, 1) for w in (-1, 1)]; D['tisch'] = N.fertig(); L = punkt('lampe', None, (1.7, .2, 2.45)); N = Netz('lampe'); e = eisenst('#3a2c1c'); N.k(e, .62, .62, .12, 0, 0, .06, .03); N.k(e, .66, .66, .10, 0, 0, .98, .03); [N.k(e, .06, .06, .8, v * .26, w * .26, .5, .01) for v in (-1, 1) for w in (-1, 1)]; N.add(kugel(.15, .15, .28, 12), leuchte('lampenlicht', '#ffb648', 16), (0, 0, .46)); N.fertig(L); D['ll'] = birne((0, 0, .5), 420, '#ffb050', .3); D['ll'].parent = L; D['lampe'] = L
    N = Netz('stroh'); st = stoff('stroh', '#a8843a', '#5a4418', rau=1); R = _r.Random(3); [N.add(rohr([(x, y, .05), (x + R.uniform(-.5, .5), y + R.uniform(-.5, .5), R.uniform(.12, .45))], [.03, .02], 5), st) for x, y in ((R.uniform(-2.6, 2.6), R.uniform(-1.5, 1.5)) for _ in range(420))]; D['stroh'] = N.fertig(gewicht=False); D['stroh'].location = (0, 4, 0)
    D.update(nela=nela(), knirps=knirps(), baecker=baecker(), schmied=schmied(), witwe=Witwe(), fresser=hausfresser(gr=1.05)); D['witwe_'] = D['witwe'].w; D['buch'] = Buch(); D['buch_'] = D['buch'].w; D['muenze'] = muenze(); zahlen(D, ('312', '0')); D['wirbel'] = Zettelwirbel(30); D['wirbel_'] = D['wirbel'].w
    D['augen'] = Augenfeld(96, lambda R, i: (R.uniform(-8.6, 8.6), 13.2 - R.uniform(0, 1.2), .8 + 10.8 * R.random() ** 1.1)); D['augen_'] = D['augen'].w; N = Netz('dunkelk'); N.k(stoff('finster', '#020104', rau=1), 20, .3, 13, 0, 13.35, 6.5, 0); D['finster'] = N.fertig(gewicht=False)
    P = D['tuch'] = punkt('tuch'); N = Netz('tuch'); t = stoff('decke_w', '#8a3a3a', '#5a2226', rau=1, skala=4, bart='gewebe', beule=.6, bskala=40); N.add(dreh([(1.75, .1), (1.62, .9), (1.42, 1.8), (1.10, 2.6), (.80, 2.95)], 30), t); N.fertig(P, winkel=80); D['basis'] = []; D['dinge'] = [D[k] for k in ('nela', 'knirps', 'baecker', 'schmied', 'witwe_', 'fresser', 'buch_', 'muenze', 'wirbel_', 'augen_', 'finster', 'tuch', 'tisch', 'lampe', 'stroh')] + D['zahlen']; return fertig_(D)
ORTE.update(m=markt, k=keller)
# ------------------------------------------------ Hilfen für die Einstellungen
GIERIG = misch(SCHREI, dict(brust=(.35, 0, 0), kopf=(-.25, 0, 0), kiefer=(.7, 0, 0), oberarmL=(-1.9, -.4, 0), oberarmR=(-1.9, .4, 0), unterarmL=(-.4, 0, 0), unterarmR=(-.4, 0, 0), beinL=(.5, -.2, 0), beinR=(.5, .2, 0), wadeL=(.7, 0, 0), wadeR=(.7, 0, 0)), 1)
KAUERN_ = {**NULL, 'huefte': (.55, 0, 0), 'bauch': (.25, 0, 0), 'brust': (.35, 0, 0), 'hals': (-.2, 0, 0), 'oberarmL': (-1.5, -.1, 0), 'oberarmR': (-1.5, .1, 0), 'unterarmL': (-1.5, 0, 0), 'unterarmR': (-1.5, 0, 0), 'beinL': (-2.0, -.25, 0), 'beinR': (-2.0, .25, 0), 'wadeL': (2.0, 0, 0), 'wadeR': (2.0, 0, 0)}
def dauer(a, b): Z = S_.Z; return (Z(b) if isinstance(b, str) else b) - (Z(a) if isinstance(a, str) else a)
def fuell(D, p, watt, c=(1, .80, .58)): D['fuell'].location = p; D['fuell'].data.energy = watt; D['fuell'].data.color = c
def glut(D, p, watt, c=(1, .62, .16)): D['glut'].location = p; D['glut'].data.energy = watt; D['glut'].data.color = c
def knp(D, x, y, d, T, w=None, z=0.0, gr=None, froh=0.0):
    """der Knirps: atmet, schwankt, winkt"""
    q = math.sin(T * 3.1); W = {'oberarmL': (0, -.35 - .06 * q, 0), 'oberarmR': (0, .35 + .06 * q, 0), 'kopf': (.03 * q, 0, .05 * math.sin(T * 1.7)), 'brust': (.02 * q, 0, 0)}; W.update(w or {}); s = D['knirps']; s.pose(x, y, z + froh * abs(math.sin(T * 7)) * .3, d, 0, W); s.w.scale = ((gr or s.gr),) * 3; return s
def kiefer(T, von, bis, st=.5): return (.06 + (st * abs(math.sin(T * 9)) * (.6 + .4 * math.sin(T * 4.3)) if von <= T <= bis else 0), 0, 0)
def halte(D, F, was, v=-1, p=(0, -.35, -1.25), rot=(0, 0, 0), gr=1.0): D[was].location = hand_ort(F, v, p); D[was].rotation_euler = rot; D[was].scale = (gr,) * 3; zeig(D[was], True)
if __name__ == '__main__':
    wer = sys.argv[2]; leer(); himmel('sturm', .8); br = int(sys.argv[3]) if len(sys.argv) > 3 else 460; rechnen(br, br, 14); N = Netz('b'); N.k(stoff('bod', '#2c2a34', rau=.9), 90, 90, 1, 0, 0, -.5); N.fertig(); sonne(5, '#ffdcb0', (-8, -10, 9), .5); sonne(4, '#7a6aff', (9, 7, 6), 1.5)
    if wer == 'mon':
        A = dict(oberarmL=(-.25, -.35, 0), oberarmR=(.15, .35, 0), unterarmL=(-.6, 0, 0), unterarmR=(-.5, 0, 0), kiefer=(.45, 0, 0), brust=(.10, 0, 0)); [M.pose(x, y, 0, d, 0, A) for M, x, y, d in ((baecker(), -9.5, 0, .2), (schmied(), -2.2, 0, 0), (hausfresser(gr=1.0), 8.5, 5, -.15))]; knirps(gr=.42).pose(2.6, -3.5, 0, -.1, 0, dict(oberarmL=(0, -.3, 0), oberarmR=(0, .3, 0))); Witwe(.75).pose(-6.0, -5.0, .25, 1.0, .5); kamera((0, -26, 6.5), (0, 0, 4.6), 34)
    elif wer == 'riese': stadtschuld(gr=1.0).pose(0, 0, 0, .15, 0, dict(oberarmL=(-.25, -.35, 0), oberarmR=(.15, .35, 0), unterarmL=(-.6, 0, 0), kiefer=(.5, 0, 0), brust=(.10, 0, 0))); kamera((1, -14, 5.0), (0, 0, 5.8), 48)
    elif wer == 'men':
        for i, (F, au) in enumerate(((nela(), 'ernst'), (verleiher(), 'kalt'), (soldat5(), 'neutral'), (alt(0), 'traurig'), (alt(1), 'laecheln'), (kind(), 'traurig'), (fremder(), 'laecheln'))): F.pose((i - 3) * 3.0, 0, aL=(.1, .12), aR=(.1, .12)); F.gesichtsbild(au, (0, 0))
        kamera((0, -19, 4.0), (0, 0, 3.0), 44)
    bild(sys.argv[1])
