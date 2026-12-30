"""Welt für „I Buy Monsters for ONE Coin“ (568): In dieser Stadt wachsen offene Schulden zu Monstern.
Eigene Wesen: Leib aus Tinte, Augen aus Münzen mit eckigem Loch, überall alte Schuldscheine mit rotem Siegel. Signalfarbe: Münzgold."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.kettenwelt import *; from bauten import haus, holz, dielen, stein, tuchst; from kern import bildstoff; import bestie as BE, mund, random as _r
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
def muenzst(st=14): return leuchte('muenzauge' + str(st), GOLD, st)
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
def maulteil(s, Y, Z, br=1.0, zaehne=11, auge_=.30, zl=.34, augen=((.40, .74, 1.0),), licht=14):
    dk = stoff('hoehle', '#030203', rau=1); kst = BE.knochenst('#e6dcc0', 'schuldzahn'); N = Netz('gesicht')
    for x, z, g in augen: [auge(N, v * x * br, Y - .56, Z + z, auge_ * g, muenzst(licht), dk, v * .30) for v in ((-1, 1) if x else (1,))]
    BE.gebiss(N, kst, Y + .02, Z + .20, .80 * br, .74, zaehne, zl); s.teil('kopf', N, 60); N = Netz('unter'); BE.gebiss(N, kst, Y + .10, Z - .26, .72 * br, .74, zaehne - 1, zl * .92, -1); s.teil('kiefer', N, 60)
def behaengt(s, L):
    """Schuldscheine am Leib: (knochen, punkt, drehung, größe)"""
    s.zettel = [zettel(s.g[b], p, r, g, i) for i, (b, p, r, g) in enumerate(L)]
    for o in s.zettel: o['zettel'] = 1
def brustzettel(y=-1.0, n=3, gr=1.0, saat=1):
    R = _r.Random(saat); return [('brust', ((i - (n - 1) / 2) * 1.0 + R.uniform(-.1, .1), y + .16 * abs(i - (n - 1) / 2), 7.2 - .35 * (i % 2)), (R.uniform(-.16, -.02), R.uniform(-.25, .25), .30 * (i - (n - 1) / 2)), gr) for i in range(n)]
def knirps(name='knirps', gr=.30, h=.08):
    """die kleinste Schuld: fast nur Kopf, ein einziger Zahn, ein Zettel als Umhang"""
    K = dict(huefte=((0, 0, 2.0), None), bauch=((0, 0, 2.4), 'huefte'), brust=((0, 0, 3.0), 'bauch'), hals=((0, 0, 3.7), 'brust'), kopf=((0, 0, 4.0), 'hals'), kiefer=((0, -.2, 4.6), 'kopf'), oberarmL=((1.05, 0, 3.6), 'brust'), unterarmL=((1.75, -.05, 2.8), 'oberarmL'), handL=((2.05, -.2, 2.1), 'unterarmL'), fingerL=((2.1, -.25, 1.9), 'handL'), beinL=((.60, 0, 1.9), 'huefte'), wadeL=((.68, 0, 1.1), 'beinL'), fussL=((.70, 0, .35), 'wadeL'))
    F = [('huefte', (0, 0, 2.0), (.3, 0, 2.1), .85, .80), ('bauch', (0, 0, 2.5), (0, 0, 3.2), .95, .85), ('kopf', (0, .15, 5.7), (.75, .10, 5.6), 1.50, 1.25), ('kopf', (0, .1, 6.9), (.1, .2, 7.7), .55, .10), ('kiefer', (0, -.35, 4.45), (.7, -.25, 4.55), .62, .50), ('oberarmL', (.95, 0, 3.6), (1.75, -.05, 2.8), .36, .30), ('unterarmL', (1.75, -.05, 2.8), (2.05, -.2, 2.1), .30, .30), ('handL', (2.05, -.2, 2.1), (2.1, -.3, 1.8), .36, .32), ('beinL', (.6, 0, 1.8), (.68, 0, 1.1), .48, .42), ('wadeL', (.68, 0, 1.1), (.7, 0, .5), .40, .38), ('fussL', (.7, .05, .30), (.72, -.5, .26), .34, .32)]
    s = BE.Bestie(name, dict(kn=K, form=F, k=.3), leib('knirps', '#15121c', '#4a4260', .0), h, gr); dk = stoff('hoehle', '#030203', rau=1); N = Netz('gesicht'); [auge(N, v * .68, -1.36, 5.85, .50, muenzst(9), dk, v * .28) for v in (-1, 1)]; N.k(dk, 1.5, .5, .16, 0, -1.02, 4.95, .06); N.add(rohr([(.28, -1.42, 4.98), (.29, -1.46, 4.72), (.28, -1.44, 4.50)], [.13, .11, .01], 8), BE.knochenst('#e6dcc0', 'schuldzahn')); s.teil('kopf', N, 60)
    behaengt(s, [('brust', (0, -1.06, 2.75), (-.05, .08, 0), 1.35), ('brust', (0, 1.10, 3.0), (.10, -.06, PI), 1.7)]); return s
def baecker(name='baecker', gr=.62, h=.08):
    """Schuld des Bäckers: teigig und breit, Kruste auf dem Rücken, Ofenglut im Maul"""
    Y, Z = -.85, 8.35; b = maulkopf(BE.mensch(schulter=2.35, brust=1.45, arm=.92, bauch=1.7, mager=-.25, hals=.45), Y, Z, 1.12); b['form'] += [('bauch', (0, -.45, 5.9), (0, -.35, 6.5), 1.25, 1.15), ('huefte', (0, -.2, 5.1), (.5, -.1, 5.2), 1.05, .95)]
    s = BE.Bestie(name, b, BE.hautmonster('teig', '#5a3418', '#c08a52', None, rau=.7, lack=.1, beule=.6), h, gr); maulteil(s, Y, Z, 1.12, 9, .32, .30); kr = stoff('kruste', '#a85a1e', '#4a2208', rau=.8, skala=1.6, menge=1, beule=1.0, bskala=5); N = Netz('kruste'); [N.add(kugel(1.0 - .1 * abs(i), .55, .42, 16), kr, (0, 1.25 + .05 * abs(i), 7.0 + i * .72), (.2 * i, 0, 0)) for i in (-2, -1, 0, 1)]; [N.add(kugel(.62, .5, .40, 14), kr, (v * 2.35, .1, 8.05), (0, v * .5, 0)) for v in (-1, 1)]; s.teil('brust', N, 60); N = Netz('haube'); N.add(kugel(.95, .85, .50, 18), kr, (0, Y + .25, Z + 1.32)); [N.k(stoff('schnitt', '#e8c088', rau=.9), .10, 1.0, .10, x, Y + .15, Z + 1.75 - .25 * abs(x), .04, (0, 0, .5)) for x in (-.4, 0, .4)]; s.teil('kopf', N, 60); behaengt(s, brustzettel(-1.25, 2, 1.1, 2) + [('bauch', (.2, -1.70, 6.0), (-.1, .1, 0), 1.3)]); return s
def schmied(name='schmied', gr=.66, h=.08):
    """Schuld des Schmieds: Eisenschultern, Amboss auf dem Kopf, glühende Risse"""
    Y, Z = -.85, 8.45; b = maulkopf(BE.mensch(schulter=2.6, brust=1.35, arm=1.18, bauch=.8, mager=0, hals=.45), Y, Z, 1.0); s = BE.Bestie(name, b, BE.hautmonster('eisenhaut', '#14161c', '#4e545f', '#ff6a1a', 9.0, risse=.6, rau=.35, rissgr=1.2, ohne=8.2), h, gr); maulteil(s, Y, Z, 1.0, 11, .28, .36); e = BE.eisen('#565c68')
    N = Netz('amboss'); N.k(e, 1.5, 1.3, .30, 0, Y + .15, Z + 1.20, .06); N.k(e, 1.0, .9, .35, 0, Y + .15, Z + 1.5, .06); N.k(e, 2.3, 1.2, .55, .1, Y + .15, Z + 1.92, .07); BE.horn([(1.2, Y + .15, Z + 1.95), (1.8, Y + .15, Z + 2.0), (2.5, Y + .15, Z + 2.15)], .30, e, N, False); s.teil('kopf', N, 40)
    for q, v in (('L', 1), ('R', -1)): N = Netz('schulter'); [N.k(e, 1.5 - .25 * i, 1.7 - .2 * i, .32, v * (2.55 + .15 * i), .1, 7.75 + .34 * i, .07, (0, v * .45, 0)) for i in range(3)]; s.teil('oberarm' + q, N, 40); N = Netz('faust'); N.k(e, 1.15, 1.15, 1.35, v * 3.15, -.15, 3.1, .10); s.teil('hand' + q, N, 40)
    behaengt(s, brustzettel(-1.15, 3, 1.0, 5)); return s
NB = 9
class Witwe:
    """Schuld der Witwe: neun dünne Beine, schwarzer Schleier, viele Münzaugen"""
    def __init__(s, gr=.62):
        s.w = punkt('witwe'); s.gr = gr; s.w.scale = (gr,) * 3; s.leib = punkt('wleib', s.w, (0, 0, 5.2)); h = stoff('chitin', '#1b1622', '#07050a', rau=.22, lack=.8, skala=2, beule=.4, bskala=8); dk = stoff('hoehle', '#030203', rau=1); kst = BE.knochenst('#e6dcc0', 'schuldzahn'); N = Netz('wl'); N.add(kugel(1.55, 2.1, 1.35, 30), h, (0, 1.6, .5)); N.add(kugel(1.0, 1.05, .95, 26), h, (0, -.8, 0)); [auge(N, x, -1.72 - .1 * (1 - abs(x)), z, r, muenzst(14), dk, x * .5) for x, z, r in ((-.38, .16, .26), (.38, .16, .26), (-.72, .46, .15), (.72, .46, .15), (0, .60, .17), (-.33, .72, .11), (.33, .72, .11))]; BE.gebiss(N, kst, -1.02, -.32, .62, .74, 11, .34); N.fertig(s.leib, winkel=60)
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
    s = BE.Bestie(name, b, leib('gross', '#0c0a12', '#3c3450', .55), h, gr); maulteil(s, Y, Z, 1.45, 13, .34, .50, ((.36, .80, 1.0), (.66, 1.06, .5))); behaengt(s, brustzettel(-1.45, 4, 1.05, 7) + [('bauch', (-.5, -1.72, 5.9), (-.08, -.12, -.2), 1.2), ('bauch', (.7, -1.62, 5.6), (-.08, .16, .25), 1.1), ('oberarmL', (2.75, -.62, 6.7), (0, .1, .3), .8), ('oberarmR', (-2.75, -.62, 6.7), (0, -.1, -.3), .8)]); return s
def stadtschuld(name='riese', gr=7.0, h=.075):
    """die Schuld des Verleihers: so groß wie die Stadt, auf Schultern und Rücken stehen Häuser, an ihm hängen tausend Schlüssel"""
    Y, Z = -.95, 8.45; b = maulkopf(BE.mensch(schulter=2.8, brust=1.4, arm=1.25, bauch=.95, mager=.12, hals=.5), Y, Z, 1.2); b['form'] += [('brust', (0, .9, 8.1 - .5 * i), (0, 1.8, 8.8 - .5 * i), .30, .04) for i in range(4)]
    s = BE.Bestie(name, b, BE.hautmonster('tinteriese', '#07060b', '#2c2636', GOLD, 9.0, risse=.62, rau=.4, rissgr=1.7, ohne=8.3), h, gr); maulteil(s, Y, Z, 1.2, 15, .27, .36, ((.36, .72, 1.0), (.70, .98, .5), (.0, 1.12, .55)), 20); R = _r.Random(6); M = mauerst('#3c3842', 'rmauer', 5); da = stoff('rdach', '#3a1f24', '#160a0e', rau=.6); li = leuchte('rfenster', '#ffb040', 5)
    def h_(N, x, y, z, g, rx=0, ry=0, rz=0):
        r = dr(rx, ry, rz); o = np.array([x, y, z]); N.k(M, .62 * g, .62 * g, .9 * g, *(o + r @ np.array([0, 0, .45 * g])), .02, (rx, ry, rz)); N.add(prisma([(-.40 * g, 0), (.40 * g, 0), (0, .62 * g)], .72 * g), da, o + r @ np.array([0, 0, .9 * g]), (rx, ry, rz), glatt=False); [N.k(li, .12 * g, .05, .16 * g, *(o + r @ np.array([xx * g, -.32 * g, zz * g])), .005, (rx, ry, rz)) for xx, zz in ((-.15, .35), (.15, .35), (0, .70))]
    for q, v in (('L', 1), ('R', -1)):
        N = Netz('hschulter'); [h_(N, v * (2.35 + .42 * i), -.35 + .38 * j + R.uniform(-.1, .1), 8.15 - .16 * i * i, R.uniform(.55, .95), -.10 + .1 * j, v * (.15 + .22 * i), R.uniform(-.3, .3)) for i in range(3) for j in range(3)]; s.teil('oberarm' + q, N, 30)
    N = Netz('hruecken'); [h_(N, x + R.uniform(-.1, .1), 1.05 + .1 * k, 8.35 - .75 * k, R.uniform(.55, .9), -.5 - .15 * k, 0, R.uniform(-.3, .3)) for k in range(3) for x in (-1.3, -.6, .1, .8, 1.5)]; s.teil('brust', N, 30)
    e = stoff('schluesselg', '#d8a030', '#8a5a14', rau=.3, metall=.8); sk = lambda N, x, y, z, g: (N.add(rohr([(x + .11 * g * math.cos(a), y, z + .11 * g * math.sin(a)) for a in np.linspace(0, TAU, 11)[:-1]], .032 * g, 5, False), e), N.k(e, .055 * g, .05 * g, .42 * g, x, y, z - .32 * g, .01), N.k(e, .13 * g, .05 * g, .06 * g, x + .08 * g, y, z - .48 * g, .005), N.k(e, .10 * g, .05 * g, .06 * g, x + .07 * g, y, z - .38 * g, .005))
    N = Netz('schl'); [sk(N, x + R.uniform(-.05, .05), -1.02 + .22 * abs(x) ** 1.6 * .5 - .1, 7.55 - .62 * k + .18 * abs(x), R.uniform(.8, 1.15)) for k in range(2) for x in np.linspace(-1.5, 1.5, 11)]; s.teil('brust', N, 30); N = Netz('schl2'); [sk(N, x, -.98 + .12 * abs(x), 5.75 - .1 * (i % 2), 1.0) for i, x in enumerate(np.linspace(-.95, .95, 9))]; s.teil('bauch', N, 30); behaengt(s, brustzettel(-1.22, 3, .8, 9)); return s
# ------------------------------------------------ Menschen
def nela(name='nela', gr=.94): return Held(name, '#c98f68', ('bob', '#14121a', '#4a3a66'), dict(iris='#ffb02a', wimpern=1, gross=1.12, narben=[(18, 66, 30, 76, 'schmutz')]), dict(art='rin', c='#7a5418', c2='#d8c49a', arm='aermel', ca='#7a5418', hose='#262230', extra=[('schal', '#2c4a56'), 'schoss']), gr=gr, saat=171)
def verleiher(name='verl', jung=False): return Held(name, '#e4c6ac', ('zurueck', '#1e1a20' if jung else '#cfcad2', None), dict(iris='#8a2a2a', brauen=1.3, ringe=0 if jung else 1), dict(art='general', c='#3a1026', wappen='#e6b23c', arm='platten', knie='platte', metall='#e0a83a', hose='#1c1620', extra=['schulter', ('fell', '#2a2228'), ('umhang', '#57122e')]), gr=1.14, saat=173)
def soldat5(): return Held('soldg', '#c89a78', ('glatze', '#2a2018', None), dict(iris='#6a5a4a'), dict(art='wache', c='#3a2432', wappen='#e6b23c', arm='platten', knie='platte', metall='#c8963a', hose='#1e1a22', extra=['helm', 'schulter', ('umhang', '#3a1424')]), gr=1.04, saat=175)
def alt(i): return Held(f'alt{i}', ('#e0b896', '#c89878')[i], (('zurueck', '#dcd6d0', None), ('glatze', '#c8c4be', None))[i], dict(iris='#7a8a6a', ringe=1), dict(art='volk', c=('#5a4a6a', '#4a5a4a')[i], c2='#c4b494', arm='aermel', ca='#c4b494', hose='#2c2832', armband=0), gr=(.90, .96)[i], saat=177 + i)
def kind(): return Held('kind', '#b87a52', ('kurz', '#2a1a12', None), dict(iris='#6a4a2a', gross=1.22, ringe=1, narben=[(16, 66, 28, 76, 'schmutz'), (66, 60, 76, 70, 'schmutz')]), dict(art='volk', c='#6a5a48', c2='#8a7a60', arm='aermel', ca='#8a7a60', hose='#3a3238', armband=0), gr=.66, saat=181)
def fremder(): return Held('fremd', '#a06a48', ('lang', '#6a6470', None), dict(iris='#5a8a9a', ringe=1), dict(art='held', c='#3c4654', c2='#8a8478', hose='#24222a', arm='aermel', ca='#3c4654', extra=['kragen', 'schoss', ('umhang', '#2c3440')]), gr=1.08, saat=183)
if __name__ == '__main__':
    wer = sys.argv[2]; leer(); himmel('sturm', .8); br = int(sys.argv[3]) if len(sys.argv) > 3 else 460; rechnen(br, br, 14); N = Netz('b'); N.k(stoff('bod', '#2c2a34', rau=.9), 90, 90, 1, 0, 0, -.5); N.fertig(); sonne(5, '#ffdcb0', (-8, -10, 9), .5); sonne(4, '#7a6aff', (9, 7, 6), 1.5)
    if wer == 'mon':
        A = dict(oberarmL=(-.25, -.35, 0), oberarmR=(.15, .35, 0), unterarmL=(-.6, 0, 0), unterarmR=(-.5, 0, 0), kiefer=(.45, 0, 0), brust=(.10, 0, 0)); [M.pose(x, y, 0, d, 0, A) for M, x, y, d in ((baecker(), -9.5, 0, .2), (schmied(), -2.2, 0, 0), (hausfresser(gr=1.0), 8.5, 5, -.15))]; knirps(gr=.42).pose(2.6, -3.5, 0, -.1, 0, dict(oberarmL=(0, -.3, 0), oberarmR=(0, .3, 0))); Witwe(.75).pose(-6.0, -5.0, .25, 1.0, .5); kamera((0, -26, 6.5), (0, 0, 4.6), 34)
    elif wer == 'riese': stadtschuld(gr=1.0).pose(0, 0, 0, .15, 0, dict(oberarmL=(-.25, -.35, 0), oberarmR=(.15, .35, 0), unterarmL=(-.6, 0, 0), kiefer=(.5, 0, 0), brust=(.10, 0, 0))); kamera((1, -14, 5.0), (0, 0, 5.8), 48)
    elif wer == 'men':
        for i, (F, au) in enumerate(((nela(), 'ernst'), (verleiher(), 'kalt'), (soldat5(), 'neutral'), (alt(0), 'traurig'), (alt(1), 'laecheln'), (kind(), 'traurig'), (fremder(), 'laecheln'))): F.pose((i - 3) * 3.0, 0, aL=(.1, .12), aR=(.1, .12)); F.gesichtsbild(au, (0, 0))
        kamera((0, -19, 4.0), (0, 0, 3.0), 44)
    bild(sys.argv[1])
