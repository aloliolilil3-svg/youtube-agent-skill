"""Welt für „They Got Pens. I Got an ERASER“ (570): Was auf der Großen Karte gezeichnet wird, wird wahr. Unter der Farbe liegen ältere Linien.
Tinte = schwarz glänzend mit blauem Schimmer. Signalfarbe: reines WEISS (wegradiert)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.schuldwelt import *; import random as _r; from bauten import platten, pflaster, holz, haus, laterne; from festung import mauerst, turm, mauer, fackel
ORTE.clear()
def tinte(): return stoff('tinte', '#0a0c18', '#04050a', rau=.10, lack=1.0, glanz=.8, skala=1.4, beule=.35, bskala=5)
def linie(): return leuchte('tintlinie', '#4a6cff', 2.2)
def weiss(st=1.5): return leuchte('weissrein' + str(st), '#ffffff', st)
def goldst(): return stoff('goldm', '#ffc040', '#c07818', rau=.22, metall=.85, licht=.25)
# ------------------------------------------------ die Große Karte
def kartenbild(alt=0.0, name='karte', gross=0):
    """Pergament mit Flüssen, Bergen, Wäldern, Burgen; alt 0…1: wie deutlich die älteren Straßen darunter sind"""
    from PIL import Image, ImageDraw, ImageFilter; os.makedirs('/tmp/film3d_kleider', exist_ok=True); p = f'/tmp/film3d_kleider/{name}_v2_{int(alt * 100)}.png'
    if not os.path.exists(p):
        R = _r.Random(8); W, H = 2048, 1365; im = Image.new('RGB', (W, H), (204, 180, 132)); f = Image.new('RGB', (W, H), (204, 180, 132)); d = ImageDraw.Draw(f); [d.ellipse((x - r, y - r, x + r, y + r), fill=c) for x, y, r, c in ((R.randint(0, W), R.randint(0, H), R.randint(30, 200), R.choice(((196, 170, 120), (214, 192, 146), (184, 156, 106)))) for _ in range(160))]; im = f.filter(ImageFilter.GaussianBlur(28))
        if alt > 0:
            a = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(a); c = (176, 74, 34, int(235 * alt)); w = 7
            for i in range(9): x = 180 + 210 * i + R.randint(-20, 20); d.line((x, 120, x + R.randint(-60, 60), H - 120), fill=c, width=w)
            for i in range(6): y = 180 + 200 * i + R.randint(-20, 20); d.line((120, y, W - 120, y + R.randint(-50, 50)), fill=c, width=w)
            for _ in range(150): x, y, g = R.randint(140, W - 200), R.randint(140, H - 200), R.randint(26, 50); d.rectangle((x, y, x + g, y + g * .8), outline=c, width=5); d.line((x - 5, y, x + g / 2, y - g * .6, x + g + 5, y), fill=c, width=5)
            im.paste(a, (0, 0), a)
        d = ImageDraw.Draw(im, 'RGBA'); k = (16, 18, 34, 255); d.rectangle((26, 26, W - 26, H - 26), outline=k, width=9); d.rectangle((44, 44, W - 44, H - 44), outline=k, width=3)
        for y0, a in ((420, 120), (980, 90)): P = [(x, y0 + a * math.sin(x / 210.0) + 40 * math.sin(x / 77.0)) for x in range(50, W - 50, 14)]; d.line(P, fill=(28, 52, 130, 255), width=26, joint='curve'); d.line(P, fill=(70, 110, 210, 255), width=10, joint='curve')
        for x0, y0, n in ((330, 230, 7), (1500, 700, 8), (900, 1200, 6)):
            for i in range(n): x, y, g = x0 + 74 * i + R.randint(-14, 14), y0 + R.randint(-34, 34), R.randint(60, 104); d.polygon([(x - g * .7, y), (x, y - g * 1.25), (x + g * .7, y)], fill=(206, 184, 138, 255)); d.line([(x - g * .7, y), (x, y - g * 1.25), (x + g * .7, y)], fill=k, width=9, joint='curve'); [d.line((x + g * .1 * j, y - g * 1.1 + 24 * j, x + g * (.18 + .12 * j), y - 6), fill=k, width=4) for j in range(1, 4)]
        for _ in range(110): x, y = R.choice(((R.randint(1000, 1420), R.randint(150, 330)), (R.randint(140, 620), R.randint(720, 900)), (R.randint(1300, 1900), R.randint(1080, 1240)))); d.ellipse((x - 13, y - 30, x + 13, y), fill=(24, 44, 34, 255)); d.line((x, y, x, y + 14), fill=k, width=5)
        for x, y in ((760, 640), (1230, 520), (1720, 330), (520, 1120)): d.rectangle((x - 60, y - 60, x + 60, y), fill=(206, 184, 138, 255), outline=k, width=8); [(d.rectangle((x + v - 20, y - 110, x + v + 20, y), fill=(206, 184, 138, 255), outline=k, width=8), d.polygon([(x + v - 30, y - 110), (x + v, y - 165), (x + v + 30, y - 110)], fill=(130, 20, 26, 255))) for v in (-60, 0, 60)]
        cx, cy = 1850, 1190; [d.polygon([(cx, cy), (cx + 26 * math.cos(a + .6), cy + 26 * math.sin(a + .6)), (cx + 92 * math.cos(a), cy + 92 * math.sin(a)), (cx + 26 * math.cos(a - .6), cy + 26 * math.sin(a - .6))], fill=k) for a in np.linspace(0, TAU, 5)[:-1]]; im.save(p)
    return bildstoff(f'{name}{int(alt * 100)}', p, .85)
def karte(name, w, h, p, alt=0.0, eltern=None): T = tafelbild(name, w, h, kartenbild(alt), eltern, p, (-HP, 0, 0)); return T
# ------------------------------------------------ Werkzeuge
def stift(name='stift', gr=1.0):
    """goldene Feder: Spitze im Ursprung, Schaft nach oben (+Z)"""
    P = punkt(name); P.scale = (gr,) * 3; N = Netz(name); N.add(dreh([(0, 0), (.05, .12), (.16, .55), (.17, .70), (.12, .75)], 18), BE.eisen('#c8d0e0')); N.add(walze(.13, 2.2, 18, rk=.04), goldst(), (0, 0, 1.85)); [N.add(walze(.16, .12, 18, rk=.03), goldst(), (0, 0, z)) for z in (.82, 2.0, 2.92)]; N.add(kugel(.13, .13, .16, 14), leuchte('tintblau', '#3a62ff', 6), (0, 0, 3.08)); N.add(kugel(.07, .07, .10, 12), tinte(), (0, 0, .03)); N.fertig(P, winkel=50); return P
def gummi(name='gummi', gr=1.0, halb=0):
    P = punkt(name); P.scale = (gr,) * 3; N = Netz(name); w = stoff('gummiw', '#f4f0ea', '#d0ccc8', rau=.85, licht=.5); b = stoff('huelle', '#2a5ad0', rau=.7); l = 1.5 if not halb else .55; N.k(w, l, .52, .74, 0, 0, 0, .12)
    if halb != 2: N.k(b, l * .55, .58, .80, .24 * l, 0, 0, .05); N.k(stoff('huellew', '#f0ece0', rau=.8), l * .56, .60, .16, .24 * l, 0, 0, .03)
    N.fertig(P, winkel=50); return P
def krone(F): p = punkt('krone_', F.kopf, (0, 0, 1.16)); N = Netz('krone_'); g = goldst(); N.add(dreh([(.72, 0), (.80, .40), (.75, .40), (.68, 0)], 32), g); [N.add(dreh([(.16, 0), (0, .85)], 8), g, (.78 * math.cos(a), .78 * math.sin(a), .34)) for a in np.linspace(0, TAU, 9)[:-1]]; [N.add(kugel(.10, .07, .13, 12), leuchte('tintblau', '#3a62ff', 6), (.79 * math.sin(a), -.79 * math.cos(a), .20)) for a in np.linspace(0, TAU, 5)[:-1]]; N.fertig(p, winkel=45); return p
class Weiss:
    """weggewischte Spur: runde weiße Flecken entlang eines Weges am Boden; pose(q) = wie weit schon gewischt"""
    def __init__(s, P, r=1.6, name='weiss', st=1.5, z=.07, saat=1):
        R = _r.Random(saat); s.w = punkt(name); s.O = []; N = Netz(name); n = 14; N.add(([(0, 0, 0)] + [(math.cos(a) * (1 + .10 * math.sin(a * 3)), math.sin(a) * (1 + .08 * math.sin(a * 5 + 1)), 0) for a in np.linspace(0, TAU, 33)[:-1]], [(0, i + 1, (i + 1) % 32 + 1) for i in range(32)]), weiss(st), glatt=False); o = N.fertig(gewicht=False); o.location = (0, 0, -90)
        for i, p in enumerate(P): q = o.copy(); bpy.context.scene.collection.objects.link(q); q.parent = s.w; q.location = (p[0], p[1], z + .0004 * i); q.rotation_euler = (0, 0, R.uniform(0, 6)); q['r'] = r * R.uniform(.85, 1.15); s.O.append(q)
    def pose(s, q, von=0.0):
        n = len(s.O)
        for i, o in enumerate(s.O): a = klemm((q * n - i) / 1.6); g = o['r'] * a; o.scale = (max(.001, g),) * 3; o.hide_render = bool(a <= 0)
def zickzack(x0, x1, y0, y1, reihen, d=1.0):
    P = []
    for j in range(reihen): y = lerp(y0, y1, j / max(1, reihen - 1)); n = max(2, int(abs(x1 - x0) / d)); X = [lerp(x0, x1, i / n) for i in range(n + 1)]; P += [(x, y + .5 * math.sin(x * 1.3)) for x in (X if j % 2 == 0 else X[::-1])]
    return P
class Klotzberg:
    """Berg aus Blöcken; weg(q) wischt ihn von rechts oben nach links unten weg"""
    def __init__(s, r=11, h=26, saat=2, d=2.1, name='kberg'):
        R = _r.Random(saat); s.w = punkt(name); s.O = []; st = [stoff(f'bergst{i}', c, c2, rau=.9, skala=1.2, beule=.7, bskala=4, insel=.2) for i, (c, c2) in enumerate((('#4a4c62', '#23243a'), ('#5c5a6c', '#2c2c40'), ('#e8ecf6', '#b8c2d8')))]
        n = int(r / d)
        for i in range(-n, n + 1):
            for j in range(-n, n + 1):
                e = math.hypot(i, j) / n
                if e > 1: continue
                hh = h * max(.06, (1 - e) ** 1.25 * R.uniform(.78, 1.12) + .10 * R.random()); m = max(1, int(hh / 3.4)); 
                for k in range(m):
                    if k < m - 2 and e < .55 and abs(j) < n * .5 and j > -n * .3: continue
                    N = Netz('kb'); t = hh / m; N.k(st[2] if (k + .6) * t > h * .60 else st[(i + j + k) % 2], d * R.uniform(.96, 1.06), d * R.uniform(.96, 1.06), t * 1.01, 0, 0, 0, .10); o = N.fertig(s.w, gewicht=False); o.location = (i * d, j * d, (k + .5) * t); o['p'] = -i * d * .55 - (k + .5) * t * 1.0 + R.uniform(-1.6, 1.6); s.O.append(o)
        a = [o['p'] for o in s.O]; s.lo, s.hi = min(a), max(a)
    def weg(s, q):
        for o in s.O: u = klemm((lerp(s.lo - 3, s.hi, q) - o['p']) / 2.6); g = 1 - u; o.hide_render = bool(g <= .02); o.scale = (max(.001, g),) * 3
def gefaerbt(o, st):
    """alles an einer gebackenen Figur in EINEN Stoff tauchen (Tinte)"""
    for q in [o] + list(o.children_recursive):
        for i in range(len(q.data.materials)): q.data.materials[i] = st
    return o
def ohne_asche(D): [setattr(o, 'scale', (.0001,) * 3) for o in D['asche'].O]
def tintensoldat(name='tsold'): return Held(name, '#111111', ('glatze', '#111111', None), dict(iris='#000000'), dict(art='wache', c='#15151a', wappen='#22222a', arm='platten', knie='platte', metall='#222222', hose='#111111', extra=['helm', 'schulter']), gr=1.0, saat=191)
def pfuetze(name='tpf', r=1.0, n=26, saat=2):
    R = _r.Random(saat); P = punkt(name); N = Netz(name); V = [(0, 0, .05)] + [((r * R.uniform(.7, 1.25)) * math.cos(a), (r * R.uniform(.7, 1.25)) * math.sin(a), .05) for a in np.linspace(0, TAU, n + 1)[:-1]]; N.add((V, [(0, i + 1, (i + 1) % n + 1) for i in range(n)]), tinte(), glatt=True); N.fertig(P, gewicht=False); return P
class Tropfregen:
    """dicke Tintentropfen fallen"""
    def __init__(s, n=90, saat=5, box=(16, 16, 14)):
        R = _r.Random(saat); s.w = punkt('tregen'); s.O = []; N = Netz('trp'); N.add(dreh([(0, -.30), (.10, -.18), (.13, 0), (.08, .22), (0, .65)], 10), tinte()); o = N.fertig(gewicht=False); o.location = (0, 0, -90); s.box = box
        for _ in range(n): q = o.copy(); bpy.context.scene.collection.objects.link(q); q.parent = s.w; q['z'] = (R.uniform(-1, 1), R.uniform(-1, 1), R.random(), R.uniform(.7, 1.6)); s.O.append(q)
    def pose(s, p, t, st=1.0):
        for o in s.O: x, y, z, g = o['z']; o.location = (p[0] + x * s.box[0], p[1] + y * s.box[1], s.box[2] * ((z - t * 1.5) % 1.0)); o.scale = (g * st,) * 3
# ------------------------------------------------ das Biest aus Tinte (jeder neue Arm wird dazugezeichnet)
class Tintenbiest:
    def __init__(s, gr=2.6, arme=100):
        K = dict(huefte=((0, 0, 3.4), None), bauch=((0, 0, 4.2), 'huefte'), brust=((0, 0, 5.6), 'bauch'), hals=((0, -.3, 7.4), 'brust'), kopf=((0, -.6, 8.0), 'hals'), kiefer=((0, -.8, 7.9), 'kopf'))
        F = [('huefte', (0, 0, 3.4), (0, 0, .5), 1.35, 2.3), ('huefte', (0, 0, .3), (1.6, -.5, .1), 1.3, .7), ('bauch', (0, .1, 4.2), (0, 0, 5.0), 1.35, 1.55), ('brust', (0, 0, 5.8), (1.2, .1, 6.7), 1.7, 1.1), ('hals', (0, -.2, 7.2), (0, -.6, 7.9), 1.0, .85), ('kopf', (0, -.7, 8.9), (.55, -.7, 9.0), .95, .75), ('kopf', (0, -1.0, 9.6), (0, -1.15, 11.3), .26, .03), ('kopf', (.45, -.8, 9.6), (.62, -.85, 11.0), .24, .03), ('kopf', (.75, -.4, 9.5), (1.15, -.35, 10.8), .24, .03), ('kopf', (0, 0, 9.6), (0, .2, 11.0), .26, .03), ('kiefer', (.75, -.9, 7.95), (.45, -1.7, 7.65), .26, .24), ('kiefer', (0, -1.75, 7.6), (.45, -1.65, 7.6), .26, .24), ('kiefer', (0, -1.0, 7.7), (.4, -1.0, 7.7), .34, .30)]
        s.b = BE.Bestie('tbiest', dict(kn=K, form=F, k=.45), tinte(), .08, gr); s.gr = gr; s.w = s.b.w; N = Netz('gesicht'); w = weiss(3); [N.add(kugel(.34, .10, .17, 18), w, (v * .52, -1.62, 9.0), (0, v * .45, v * .25)) for v in (-1, 1)]; [N.add(kugel(.13, .07, .10, 14), w, (v * .86, -1.42, 9.42), (0, 0, v * .5)) for v in (-1, 1)]; BE.gebiss(N, w, -.95, 8.35, .72, .85, 11, .42); s.b.teil('kopf', N, 60); N = Netz('unter'); BE.gebiss(N, w, -.95, 7.85, .62, .85, 10, .36, -1); s.b.teil('kiefer', N, 60)
        N = Netz('tarm'); t = tinte(); N.add(rohr([(0, 0, 0), (.4, 0, 1.6), (1.6, 0, 2.6), (3.2, 0, 2.2), (4.2, 0, 1.0)], [.46, .40, .34, .28, .24], 12), t); N.add(kugel(.42, .34, .42, 14), t, (4.3, 0, .8)); [N.add(rohr([(4.3, y, .7), (4.75, y * 1.7, .1), (4.65, y * 1.9, -.75)], [.15, .11, .02], 8), t) for y in (-.28, 0, .28)]; o = N.fertig(gewicht=False, winkel=60); o.location = (0, 0, -90); s.A = []; R = _r.Random(4)
        for i in range(arme): q = o.copy(); bpy.context.scene.collection.objects.link(q); q.parent = s.b.g['brust'] if hasattr(s.b, 'g') else s.w; v = (-1, 1)[i % 2]; k = i // 2; ring = 0 if i < 12 else 1 + (i - 12) // 30; q['a'] = (v, (k % 6) / 6 if i < 12 else R.random(), ring, R.uniform(0, 6)); s.A.append(q)
    def pose(s, x, y, z, d, T, n=6.0, maul=.5, W=None):
        s.w.scale = (s.gr,) * 3; s.b.pose(x, y, z, d, 0, {'kiefer': (maul, 0, 0), 'kopf': (.06 * math.sin(T * 3), 0, .10 * math.sin(T * 1.9)), 'brust': (.05 * math.sin(T * 2), 0, .05 * math.sin(T * 1.4)), **(W or {})})
        for i, q in enumerate(s.A):
            g = klemm((n - i) * 1.0); v, h, ring, ph = q['a']; el = (1.25 - 1.9 * h) + .16 * math.sin(T * 3.2 + ph); vor = (.35 if ring == 0 else -.35 + .9 * math.sin(ph * 3)) + .16 * math.cos(T * 2.6 + ph); q.hide_render = bool(g <= .01); q.location = (v * (1.1 - .15 * ring), .15 + .35 * ring, 6.1 + 1.6 * (.5 - h)); q.rotation_euler = (0, -v * el * 1.0, (PI if v < 0 else 0) + v * vor * -1); L = (1.0, 1.15, 1.35, 1.6)[min(3, int(ring))]; q.scale = (L * g + .001, (v if 0 else 1) * L * g + .001, L * g + .001)
# ------------------------------------------------ Menschen
def tam(name='tam', gr=.94, klein=False): return Held(name, '#d8a684', ('wild', '#e6e2da', '#8c94a8'), dict(iris='#2f86ff', gross=1.25 if klein else 1.15, narben=[(16, 64, 30, 76, 'schmutz')]), dict(art='rin', c='#5c6c84', c2='#efe9dc', arm='aermel', ca='#5c6c84', hose='#2a2c3a', extra=[('schal', '#e9e4d8'), 'schoss']), gr=gr, saat=201)
def koenig(): F = Held('koenig5', '#d9c2ae', ('lang', '#0c0c14', '#2a2c44'), dict(iris='#3a62ff', brauen=1.5, ringe=1, stoppel=1), dict(art='general', c='#15172a', wappen='#e6b23c', arm='platten', knie='platte', metall='#e0a83a', hose='#101018', extra=['schulter', ('kragen', '#f0ece4'), ('umhang', '#1c2450')]), gr=1.16, saat=203); krone(F); return F
def zeichner(i): return Held(f'zei{i}', ('#e8c4a4', '#a87048', '#d8a884')[i], (('zurueck', '#3a2a20', None), ('bob', '#1a1a22', None), ('kurz', '#c89a4a', None))[i], dict(iris=('#6a4a2a', '#2a6a5a', '#4a5a9a')[i]), dict(art='general', c='#e6e0d2', wappen='#e6b23c', arm='aermel', ca='#e6e0d2', metall='#e0a83a', hose='#3a3a4a', extra=[('schal', '#c8962e')]), gr=(1.0, .96, 1.03)[i], saat=205 + i)
def mama(): return Held('mama', '#d8a684', ('pony_lang', '#e6e2da', '#b0a898'), dict(iris='#2f86ff', wimpern=1, ringe=1), dict(art='volk', c='#8a4a3a', c2='#efe9dc', arm='aermel', ca='#efe9dc', hose='#3a3440', armband=0), gr=.98, saat=211)
def fertig5(D, fest=()):
    lichter(D); alt_ = D['reset']; AS = [(o, o.scale.copy()) for o in D['asche'].O]; HE = [F for F in D.values() if isinstance(F, Held)]; W = [(o, o.location.copy(), o.rotation_euler.copy(), o.scale.copy()) for o in fest]
    def reset(): alt_(); [setattr(o, 'scale', q) for o, q in AS]; [setattr(F.w, 'scale', (F.gr,) * 3) for F in HE]; [(setattr(o, 'location', a), setattr(o, 'rotation_euler', b), setattr(o, 'scale', c)) for o, a, b, c in W]
    D['reset'] = reset; return D
def personen(D): D.update(tam=tam(), koen=koenig(), z0=zeichner(0), z1=zeichner(1), z2=zeichner(2)); D['stift'] = stift(); D['stift1'] = stift('stift1'); D['stift2'] = stift('stift2'); D['riesenstift'] = stift('riesenstift', 2.2); D['gummi'] = gummi(); D['halb1'] = gummi('halb1', 1, 1); D['halb2'] = gummi('halb2', 1, 2); D['fuell'] = birne((0, -60, 5), 0, '#ffcf9a', .8); D['glut'] = birne((0, 0, -50), 0, '#8ab0ff', 1.5); return ['tam', 'koen', 'z0', 'z1', 'z2', 'stift', 'stift1', 'stift2', 'riesenstift', 'gummi', 'halb1', 'halb2']
# ------------------------------------------------ Ort k: der Kartensaal
def saal():
    himmel('innen', .30); M = mauerst('#3c4258', 'mauers', .9); D = dict(asche=Asche(110, .12, 9), _ao=1); platten(-22, 22, -26, 24, 2.6, '#3a3f52'); N = Netz('saal'); [N.k(M, 1.2, 52, 26, v * 21, 0, 13, .02) for v in (-1, 1)]; N.k(M, 44, 1.2, 26, 0, 23, 13, .02); g = goldst()
    for v in (-1, 1):
        for y in (-14, -3, 8, 18): N.add(walze(1.0, 22, 22), M, (v * 15.5, y, 11)); [N.add(walze(1.35, .7, 22, rk=.1), M, (v * 15.5, y, z)) for z in (.35, 21.6)]; N.add(walze(1.08, .22, 22), g, (v * 15.5, y, 1.1))
    fe = leuchte('blaufenster', '#5a86ff', 1.6)
    for x in (-10, 0, 10): N.k(fe, 4.0, .2, 13, x, 22.3, 11, .0); N.k(M, .3, .4, 13, x, 22.1, 11, .02); [N.k(M, 4.2, .4, .3, x, 22.1, z, .02) for z in (7, 11, 15)]
    N.k(stoff('decke5', '#14161f', rau=1), 44, 52, 1, 0, 0, 26.2); [N.k(M, 14 - 2 * i, 5 - i, .6, 0, 18, .3 + .6 * i, .05) for i in range(3)]; N.k(stoff('thronst', '#2a1c4a', rau=.7), 3.4, 1.4, 5.0, 0, 19.2, 4.3, .15); [N.k(g, .5, 1.8, 7, v * 1.9, 19.2, 5.0, .10) for v in (-1, 1)]; [N.add(kugel(.5, .5, .5, 16), g, (v * 1.9, 19.2, 8.8)) for v in (-1, 1)]; N.fertig(winkel=45); N = Netz('vor'); N.k(M, 44, 1.2, 26, 0, -26, 13, .02); N.fertig().visible_shadow = False
    N = Netz('ktisch'); hz = holz('#3a2416', 'x'); N.k(hz, 21, 14.4, .8, 0, 0, .55, .12); N.k(g, 21.3, 14.7, .16, 0, 0, .80, .05); N.fertig(); D['karte'] = karte('gk', 20, 13.33, (0, 0, .96)); D['karte2'] = karte('gk2', 20, 13.33, (0, 0, .96), .85)
    for x, y in ((-12.5, -9), (12.5, -9), (-12.5, 9), (12.5, 9)): fackel(x, y, 5.2, None, 500, True) if 0 else laterne(x, y, 5.6, True, 520)
    D['vorn'] = flaechenlicht((-6, -14, 10), (0, 0, 3), 2.6, 1600, '#ffd8b0'); D['blau'] = flaechenlicht((0, 19, 15), (0, 0, 2), 9, 4200, '#5a7cff'); P = personen(D)
    D['ber'] = Klotzberg(3.2, 5.2, 3, .62, 'miniberg'); D['ber_'] = D['ber'].w; D['wk'] = Weiss(zickzack(-4.5, 4.5, -4.8, 1.5, 6, .8), .75, 'wk', 1.3, 0); D['wk_'] = D['wk'].w; D['wk_'].location = (0, 0, 1.0); D['kr'] = Brocken(46, 5, weiss(1.2)); D['kr_'] = D['kr'].w
    # Fluss und Mauer wachsen aus der Karte
    fl = stoff('wasser5', '#1f5cd8', '#0a2470', rau=.05, lack=1, licht=.35, beule=.5, bskala=6); D['fluss'] = punkt('fluss'); D['fl'] = []
    for i in range(26): N = Netz('fl'); N.k(fl, .95, 1.5, .8, 0, 0, 0, .28); o = N.fertig(D['fluss']); o.location = (-9 + .7 * i, -1.2 + 1.5 * math.sin(i * .42), 1.2); D['fl'].append(o)
    D['mauer5'] = punkt('mauer5'); D['ma'] = []; ms = mauerst('#8a8494', 'kmauer', 3)
    for i in range(13): N = Netz('ma'); a = i % 4 == 0; N.k(ms, 1.35, 1.0, 3.6 if a else 2.6, 0, 0, 1.8 if a else 1.3, .05); [N.k(ms, .34, 1.1, .4, x, 0, 3.75 if a else 2.75, .03) for x in (-.45, .0, .45)]; o = N.fertig(D['mauer5']); o.location = (-8 + 1.33 * i, -.4, .95); D['ma'].append(o)
    S5 = tintensoldat(); S5.pose(0, 0, aL=(.1, .12), aR=(.1, .12)); B = gefaerbt(gebacken(S5), tinte()); D['mini'] = punkt('mini'); D['mi'] = []
    for i in range(120): q = klon(B, D['mini']); q.scale = tuple(a * .22 for a in q.scale); q.location = (-7 + 1.0 * (i % 15), 3.6 - 1.05 * (i // 15), .98); D['mi'].append(q)
    zeig(S5.w, False); D['s5'] = S5
    # Baum ohne Wurzeln, Pferd mit fünf Beinen
    D['baum'] = punkt('baum'); N = Netz('baum'); N.add(walze(.45, 3.2, 14), holz('#4a3020'), (0, 0, 2.0)); [N.add(kugel(1.5 * g, 1.5 * g, 1.3 * g, 18), stoff('laub5', '#2c5a3a', '#12301e', rau=.9, beule=.9, bskala=6), p) for g, p in ((1, (0, 0, 4.4)), (.75, (-1.1, .1, 3.8)), (.75, (1.1, -.1, 3.9)), (.7, (0, .1, 5.5)))]; N.add(rohr([(.47 * math.cos(a), .47 * math.sin(a), .44) for a in np.linspace(0, TAU, 17)[:-1]], .07, 6, False), linie()); N.fertig(D['baum'], winkel=60)
    D['pferd'] = punkt('pferd'); f = stoff('fell5', '#7a4a2a', '#4a2a16', rau=.8, beule=.4, bskala=10); mh = stoff('maehne', '#14101a', rau=.9); N = Netz('pferd'); N.k(f, 3.4, 1.3, 1.4, 0, 0, 2.9, .22); N.k(f, .9, .9, 2.0, -1.75, 0, 4.0, .18, (0, -.45, 0)); N.k(f, 1.5, .85, .85, -2.5, 0, 4.95, .18, (0, -.25, 0)); [N.k(f, .2, .2, .42, -2.0, v * .28, 5.6, .05) for v in (-1, 1)]; N.k(mh, .4, .4, 2.1, -1.35, 0, 4.35, .1, (0, -.45, 0)); N.k(mh, .35, .35, 1.7, 1.9, 0, 2.7, .1, (0, -.35, 0)); [N.add(kugel(.13, .06, .15, 12), weiss(1.2), (-2.75, v * .43, 5.1)) for v in (-1, 1)]; [N.add(kugel(.07, .05, .08, 10), stoff('loch', '#2a1604', rau=1), (-2.78, v * .48, 5.1)) for v in (-1, 1)]; N.fertig(D['pferd'], winkel=60); D['beine'] = []
    for i, (x, y) in enumerate(((-1.3, -.42), (-1.3, .42), (1.3, -.42), (1.3, .42), (0, -.5))): N = Netz('bein'); N.k(f if i < 4 else tinte(), .48, .48, 2.4, 0, 0, -1.15, .1); N.k(mh, .56, .56, .3, 0, 0, -2.3, .06); o = N.fertig(D['pferd']); o.location = (x, y, 2.45); D['beine'].append(o)
    D['basis'] = []; D['dinge'] = [D[k] for k in P + ['karte', 'karte2', 'ber_', 'wk_', 'kr_', 'fluss', 'mauer5', 'mini', 's5', 'baum', 'pferd']]; return fertig5(D, [D['karte'], D['karte2']])
# ------------------------------------------------ Ort f: die gezeichnete Welt draußen
def feld():
    D = grund(.80); D['sonne'].data.color = (1.0, .80, .58); D['kalt'].data.color = (.36, .48, 1.0); D['boden'] = karte('fkarte', 300, 200, (0, 40, .02), .35); M = mauerst('#565a74', 'mauerf5'); da = stoff('dachf5', '#6a1a26', '#2a0a10', rau=.6, skala=2, beule=.5, bskala=6); fe = leuchte('fenster', '#ffa03a', 3.2); D['burg'] = punkt('burg'); D['bt'] = []
    for i, (x, y, r, h) in enumerate(((0, 6, 6.5, 40), (-13, 2, 4.0, 27), (13, 2, 4.0, 29), (-24, -4, 3.4, 20), (24, -4, 3.4, 21), (-7, -7, 2.8, 22), (7, -7, 2.8, 23))): N = Netz('bt'); turm(N, 0, 0, r, h, M, da, fe, saat=i); o = N.fertig(D['burg'], winkel=45); o.location = (x, y, 0); D['bt'].append(o)
    N = Netz('bmau'); mauer(N, -24, 24, -5, 11, M, 2.0); o = N.fertig(D['burg'], winkel=45); D['bt'].append(o); D['burg'].location = (0, 78, 0); P = personen(D)
    D['berg5'] = Klotzberg(15, 34, 2, 2.6); D['berg5_'] = D['berg5'].w; D['berge'] = punkt('berge'); N = Netz('berge'); R = _r.Random(3); st = stoff('fberg', '#3a3e58', '#1a1c30', rau=.95, beule=.6, bskala=2, skala=.4); [N.add(dreh([(g * .62, 0), (g * .34, g * .55), (g * .12, g * 1.0), (0, g * 1.2)], 7), st, (x, y, 0), (0, 0, R.random())) for x, y, g in ((-70, 95, 40), (-45, 120, 52), (62, 100, 44), (88, 80, 34), (30, 135, 50), (-100, 60, 36), (70, -80, 40), (-60, -90, 44), (10, -110, 48), (-110, -30, 40), (105, -20, 38))]; N.fertig(D['berge'], winkel=20, gewicht=False)
    S5 = tintensoldat(); s_ = schwert(S5.armR, (0, -.30, -1.45), (HP * .95, 0, 0)); S5.pose(0, 0, aL=(.1, .12), aR=(.55, .10)); B1 = gefaerbt(gebacken(S5), tinte()); S5.pose(0, 0, aL=(.6, .35), aR=(.7, .35), kopf=(-.38, 0, .12), rumpf=(-.12, 0, 0)); B2 = gefaerbt(gebacken(S5), tinte()); S5.pose(0, 0, aL=(2.6, .5), aR=(2.4, .5), bL=.5, bR=-.4, kopf=(-.3, 0, .2)); B3 = gefaerbt(gebacken(S5), tinte()); zeig(s_, False); D['heer'] = punkt('heer'); D['heer2'] = punkt('heer2'); D['heer3'] = punkt('heer3'); D['H'] = {}
    for key, B in (('heer', B1), ('heer2', B2), ('heer3', B3)):
        L = []; R = _r.Random(6)
        for j in range(14):
            for i in range(15): q = klon(B, D[key]); q.location = ((i - 7) * 2.7 + R.uniform(-.15, .15), 6 + 2.9 * j + R.uniform(-.15, .15), 0); q.rotation_euler = (0, 0, R.uniform(-.06, .06)); q['x0'] = tuple(q.location); q['s'] = R.random(); L.append(q)
        D['H'][key] = L
    zeig(S5.w, False); D['s5'] = S5; N = Netz('fernheer'); t = tinte(); R = _r.Random(9); [N.k(t, 1.5, .9, 4.6, x + R.uniform(-.3, .3), y, 2.3, .0) for y in np.arange(47, 74, 3.0) for x in np.arange(-46, 47, 2.8)]; D['fern'] = N.fertig(gewicht=False); D['fern'] and None
    D['wf'] = Weiss(zickzack(-20, 20, 4, 46, 9, 2.4), 4.6, 'wf', 1.6, .05); D['wf_'] = D['wf'].w; D['wn'] = Weiss([(x, -1.6 - .35 * math.sin(x)) for x in np.linspace(-2.4, 2.4, 14)], .85, 'wn', 1.4, .06); D['wn_'] = D['wn'].w; N = Netz('leere'); N.k(weiss(.72), 260, 200, .1, 0, 0, 0, 0); D['leere'] = N.fertig(gewicht=False); D['kr'] = Brocken(60, 5, weiss(1.2)); D['kr_'] = D['kr'].w; D['br'] = Brocken(60, 3, tinte()); D['br_'] = D['br'].w
    D['biest'] = Tintenbiest(); D['biest_'] = D['biest'].w; D['regen5'] = Tropfregen(); D['regen_'] = D['regen5'].w; D['pf'] = [pfuetze(f'tpf{i}', 1, 26, i) for i in range(9)]; D['pf_'] = punkt('pfg'); [setattr(o, 'parent', D['pf_']) for o in D['pf']]
    N = Netz('strich'); N.add(rohr([(0, 0, 0), (0, 0, .5), (0, 0, 1)], 1.0, 12), t); o = N.fertig(gewicht=False); D['strich'] = punkt('strichg'); D['st'] = []; o.location = (0, 0, -90)
    for i in range(24): q = o.copy(); bpy.context.scene.collection.objects.link(q); q.parent = D['strich']; q.rotation_mode = 'QUATERNION'; D['st'].append(q)
    # Licht unter dem Weiß: ein Fenster / eine Laterne tief unten
    D['luke'] = punkt('luke'); N = Netz('luke'); N.add(walze(3.3, .1, 40), stoff('tief5', '#120c10', rau=1), (0, 0, .10)); N.fertig(D['luke'], gewicht=False); D['unten'] = punkt('unten', D['luke']); A = haus(200, 0, 5, 4, 3.6, 2.6, '#c89a6a', '#8a3a2a', '#4a2e1c', '#e8dcc0', 0, [(-1.4, 1.6, 1.0, 1.2), (1.4, 1.6, 1.0, 1.2)], 0, '#3a6a8a', licht='#ffc860'); A.parent = D['unten']; A.location = (0, .4, .14); A.scale = (.42,) * 3; A.rotation_euler = (-.9, 0, .1); D['gast'] = punkt('gast', D['unten']); N = Netz('gast'); gs = stoff('gasts', '#2a1408', rau=1); N.k(gs, .62, .10, .62, 0, 0, .30, .08); N.k(gs, 1.0, .10, .6, 0, 0, -.30, .10); [N.add(kugel(.07, .04, .09, 12), leuchte('gastauge', '#fff2c8', 2.5), (v * .15, -.07, .32)) for v in (-1, 1)]; N.fertig(D['gast']); D['gast'].parent = A; D['gast'].location = (0, -.22, 1.0); D['laterne5'] = birne((0, -1.2, 1.2), 0, '#ffc860', .4); D['laterne5'].parent = D['luke']
    D['vorb'] = [D['boden'], D['berge']]; D['basis'] = []; D['dinge'] = [D[k] for k in P + ['boden', 'berge', 'burg', 'berg5_', 'heer', 'heer2', 'heer3', 's5', 'fern', 'wf_', 'wn_', 'leere', 'kr_', 'br_', 'biest_', 'regen_', 'pf_', 'strich', 'luke']]; return fertig5(D, [D['burg']] + D['bt'] + [D['boden']])
def strich(D, P, r=.30, q=1.0, luecke=None):
    """dicke Tintenlinie durch die Punkte P; q = wie weit gezeichnet; luecke = (von, bis) als Anteil"""
    P = [Vector(p) for p in P]; n = len(D['st']); L = [(P[i + 1] - P[i]).length for i in range(len(P) - 1)]; G = sum(L)
    def an(a):
        a *= G
        for i, l in enumerate(L):
            if a <= l or i == len(L) - 1: return P[i].lerp(P[i + 1], min(1, a / l))
            a -= l
    for i, o in enumerate(D['st']):
        a, b = i / n, (i + 1) / n; an_ = a < q and not (luecke and a >= luecke[0] and b <= luecke[1] + 1e-6); o.hide_render = bool(not an_)
        if an_: u, w = an(a), an(min(b, q)); e = w - u; o.location = u; o.scale = (r, r, max(.01, e.length * 1.06)); o.rotation_quaternion = (e if e.length > 1e-4 else Vector((0, 0, 1))).to_track_quat('Z', 'Y')
# ------------------------------------------------ Ort h: die Stadt, die immer da war (Tag, warm)
def stadt():
    himmel('tag', .75); N = Netz('erdeh'); N.k(stoff('erdeh', '#e8e0d0', '#c8bca4', rau=.95, skala=.6), 200, 200, 1, 0, 0, -.53); N.fertig(); D = dict(sonne=sonne(6.5, '#ffdca8', (-9, -9, 9), .5), kalt=sonne(1.8, '#9ac0ff', (9, 7, 6), 1.5), asche=Asche(60, .10, 3), _ao=1); D['vorn'] = flaechenlicht((0, -300, 5), (0, -290, 5), 2.4, 1, '#ffe4cc'); pflaster(-6, 6, -24, 34, .95, '#c8b498'); D['H'] = []; F = (('#e0b070', '#a84a2e', '#2a6a8a'), ('#d88a6a', '#7a3a4a', '#3a6a4a'), ('#e8d0a0', '#b0603a', '#8a3a3a'), ('#9ab4a8', '#8a4a34', '#c8862e')); R = _r.Random(5); D['strasse'] = punkt('strasse')
    A = [haus(200 + 20 * i, 0, 8.4, 7, 8.4, 4.8, c, da, '#5a3a26', '#f4ead4', 0, [(-2.4, 3.1, 1.4, 1.9), (2.4, 3.1, 1.4, 1.9), (-2.2, 6.6, 1.3, 1.6), (2.2, 6.6, 1.3, 1.6)], 0, tc, licht='#ffd890') for i, (c, da, tc) in enumerate(F)]
    for v in (-1, 1):
        for k, y in enumerate((-22, -13, -4, 5, 14, 23, 32)): q = klon(A[(k + (v > 0) * 2) % 4], D['strasse']); q.location = (v * 11.2, y, 0); q.rotation_euler = (0, 0, -v * HP); q['k'] = k + (.5 if v > 0 else 0); D['H'].append(q)
    for x, k in ((-9, 1), (0, 3), (9, 2)): q = klon(A[k], D['strasse']); q.location = (x, 42, 0); q['k'] = 7; D['H'].append(q)
    [setattr(a, 'location', (0, 0, -80)) for a in A]; P = personen(D); D.update(mama=mama(), alt0=alt(0), alt1=alt(1), kind=kind()); D['V'] = [volk(i) for i in range(4)]; D.update({f'v{i}': F for i, F in enumerate(D['V'])}); D['kr'] = Brocken(50, 5, weiss(1.2)); D['kr_'] = D['kr'].w
    # die letzte graue Wand und dahinter das Fenster mit der Mutter
    W = D['wandg'] = punkt('wandg'); g = mauerst('#7c7e86', 'grauwand', 1.2); D['wb'] = []
    for j in range(9):
        for i in range(11): N = Netz('wb'); N.k(g, 1.32, .5, 1.02, 0, 0, 0, .05); o = N.fertig(W, gewicht=False); o.location = ((i - 5) * 1.32 + (.33 if j % 2 else -.33), 0, .5 + 1.02 * j); o['d'] = math.hypot((i - 5) * 1.32, (.5 + 1.02 * j - 4.0) * 1.1) + R.uniform(-.5, .5); D['wb'].append(o)
    H = D['heim'] = punkt('heim'); N = Netz('heim'); c = stoff('heimwand', '#e6b878', '#c08a4a', rau=.9, beule=.4, bskala=9); ho = holz('#5a3a26'); hx = holz('#5a3a26', 'x'); fb, fh, fz = 5.6, 4.4, 4.3; N.k(c, 4.6, .5, 10, -fb / 2 - 2.3, 0, 5, .02); N.k(c, 4.6, .5, 10, fb / 2 + 2.3, 0, 5, .02); N.k(c, fb, .5, fz - fh / 2, 0, 0, (fz - fh / 2) / 2, .02); N.k(c, fb, .5, 10 - fz - fh / 2, 0, 0, 10 - (10 - fz - fh / 2) / 2, .02); [N.k(ho, .34, .7, fh + .5, v * fb / 2, 0, fz, .05) for v in (-1, 1)]; [N.k(hx, fb + .7, .8, .34, 0, 0, fz + v * fh / 2, .05) for v in (-1, 1)]; N.k(ho, .16, .3, fh, 0, 0, fz, .03)
    N.k(stoff('innenw', '#d8925a', rau=.95), 13, .4, 10, 0, 7.5, 5, .02); [N.k(stoff('innenw', '#d8925a', rau=.95), .4, 7.5, 10, v * 6.2, 3.8, 5, .02) for v in (-1, 1)]; N.k(hx, 13, 7.6, .3, 0, 3.8, 1.0, .02); N.k(hx, 13, 7.6, .3, 0, 3.8, 9.9, .02); N.k(hx, 5.0, 2.0, .22, 0, 2.0, 2.75, .05); [N.k(ho, .26, .26, 1.7, v * 2.2, 2.0 + w * .7, 1.9, .03) for v in (-1, 1) for w in (-1, 1)]; w = stoff('teller', '#f4f0e8', rau=.2, lack=1); [N.add(dreh([(0, 0), (.34, 0), (.50, .07), (.46, .08), (.30, .03), (0, .03)], 28), w, (x, 1.7, 2.87)) for x in (-1.3, 1.3)]; [N.add(dreh([(0, 0), (.15, 0), (.17, .34), (.14, .34), (.12, .04), (0, .04)], 18), stoff('becher', '#2f6ac8', rau=.4), (x + .72, 1.8, 2.87)) for x in (-1.3, 1.3)]; N.add(dreh([(0, 0), (.42, 0), (.56, .30), (.50, .42), (.44, .42), (0, .30)], 28), stoff('topfs', '#3a3a44', rau=.35, metall=.7), (0, 2.2, 2.87)); N.fertig(H, winkel=45); D['stube'] = birne((0, 2.6, 8.0), 900, '#ffc070', .5); D['stube'].parent = H; H.location = (0, 30, 0); W.location = (0, 29.35, 0); D['tellerh'] = punkt('tellerh'); N = Netz('tellerh'); N.add(dreh([(0, 0), (.34, 0), (.50, .07), (.46, .08), (.30, .03), (0, .03)], 28), w); N.fertig(D['tellerh'])
    D['basis'] = []; D['dinge'] = [D[k] for k in P + ['mama', 'alt0', 'alt1', 'kind', 'kr_', 'wandg', 'heim', 'strasse', 'tellerh']] + D['V']; return fertig5(D, D['H'] + [H, W])
ORTE.update(k=saal, f=feld, h=stadt)
if __name__ == '__main__':
    wer = sys.argv[2]; leer(); br = int(sys.argv[3]); rechnen(br, br, 14); himmel('sturm', .8); N = Netz('b'); N.k(stoff('bod', '#8a7c62', rau=.9), 90, 90, 1, 0, 0, -.5); N.fertig(); sonne(5, '#ffdcb0', (-8, -10, 9), .5); sonne(4, '#7a9aff', (9, 7, 6), 1.5)
    if wer == 'men':
        for i, (F, au) in enumerate(((tam(), 'ernst'), (koenig(), 'kalt'), (zeichner(0), 'grinst'), (zeichner(1), 'laecheln'), (zeichner(2), 'neutral'), (mama(), 'laecheln'))): F.pose((i - 2.5) * 3.3, 0, aL=(.1, .12), aR=(.1, .12)); F.gesichtsbild(au, (0, 0))
        g = gummi(gr=1.3); g.location = (-6.6, -3.4, 1.2); g.rotation_euler = (.2, .3, .3); s = stift(gr=1.0); s.location = (-3.4, -2.6, .1); s.rotation_euler = (0, .3, 0); kamera((0, -21, 4.0), (0, 0, 3.0), 44)
    if wer == 'biest': b = Tintenbiest(1.0); b.pose(0, 0, 0, .15, .5, 40); S5 = tintensoldat(); S5.pose(0, 0, aL=(.1, .12), aR=(.5, .1)); o = gefaerbt(gebacken(S5), tinte()); o.location = (-5, -5, 0); zeig(S5.w, False); kamera((1, -18, 5.0), (0, 0, 5.4), 50)
    bild(sys.argv[1])
