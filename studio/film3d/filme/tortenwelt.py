"""Welt für „Our LANTERNS Must Never Go Out“ (582): eine runde Stadt auf drei Stufen, hundert Laternen am Rand. Alles in echter Größe gebaut:
Boden der obersten Stufe = z 0, mittlere −26, untere −52, Tisch −78. Der Riese sitzt im Norden (+Y), die Kamera meist im Süden (−Y)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
import kern
from filme.schuldwelt import *; from bauten import holz, haus, dielen, fenster; from festung import mauerst; import random as _r
kern.WEIT[0] = 4000; ORTE.clear()
ST = [(44, 0), (76, -26), (108, -52)]; KEIL = math.radians(13); NORD = PI / 2
def guss(c='#f2ece6', c2='#d8cfd0', name='guss'): return stoff(name, c, c2, rau=.55, skala=.35, menge=.5, beule=.35, bskala=1.6, lack=.15)
def rosa(): return stoff('gussrosa', '#e88aa0', '#c8607c', rau=.40, skala=.5, menge=.5, beule=.2, bskala=2, lack=.4)
def teig(): return stoff('teig', '#d89a4e', '#a8682a', rau=.95, skala=.8, menge=.8, beule=1.0, bskala=2.2)
def jamm(): return stoff('jamm', '#a01428', '#6a0818', rau=.25, lack=.6)
def flst(): return leuchte('flamme5', '#ffa83a', 9)
def flkern(): return leuchte('flamme5k', '#fff0c0', 14)
def bogen5(a0, a1, n): return np.linspace(a0, a1, n + 1)
def sektor(r, z0, z1, a0, a1, n):
    P = [(0, 0, z1)]; F = []
    for a in bogen5(a0, a1, n): P += [(r * math.cos(a), r * math.sin(a), z1), (r * math.cos(a), r * math.sin(a), z0)]
    for i in range(n): k = 1 + 2 * i; F += [(0, k, k + 2), (k, k + 1, k + 3, k + 2)]
    return P, F
def schnitt5(N, r, z0, z1, a):
    """Schnittfläche: Teig, Marmelade, Creme"""
    c, s = math.cos(a), math.sin(a); h = z1 - z0; cr = stoff('creme', '#f6ead0', rau=.6)
    for u, v, st in ((0, .28, teig()), (.28, .35, jamm()), (.35, .62, teig()), (.62, .69, cr), (.69, .95, teig()), (.95, 1.0, guss())): N.add(([(0, 0, z0 + h * u), (r * c, r * s, z0 + h * u), (r * c, r * s, z0 + h * v), (0, 0, z0 + h * v)], [(0, 1, 2, 3)]), st, glatt=False)
def tropfen5(N, r, z, a0, a1, st, saat):
    R = _r.Random(saat); n = int((a1 - a0) * r / 3.4)
    for i in range(n): a = a0 + (a1 - a0) * (i + .5) / n; l = R.uniform(3.0, 9.5); N.add(rohr([(r * math.cos(a), r * math.sin(a), z + .5), ((r + .5) * math.cos(a), (r + .5) * math.sin(a), z - .6), ((r + .5) * math.cos(a), (r + .5) * math.sin(a), z - l * .7), ((r + .3) * math.cos(a), (r + .3) * math.sin(a), z - l)], [1.6, 1.9, 1.35, 1.1], 10), st)
    m = int((a1 - a0) * r / 3.0)
    for i in range(m): a = a0 + (a1 - a0) * (i + .5) / m; N.add(dreh([(1.75, -.2), (1.65, .5), (1.05, 1.15), (.45, 1.75), (0, 2.1)], 12), guss(), ((r - 1.3) * math.cos(a), (r - 1.3) * math.sin(a), z))
def streusel(N, L, saat):
    R = _r.Random(saat); F = [stoff('streu' + c, c, rau=.3, lack=.5) for c in ('#d83a4a', '#3a7ad8', '#e8b83a', '#3aa86a', '#8a4ac0')]
    for x, y, z in L: a = R.uniform(0, PI); d = np.array([math.cos(a), math.sin(a), 0]) * R.uniform(.8, 1.2); p = np.array([x, y, z + .24]); N.add(rohr([p - d * 1.12, p - d, p + d, p + d * 1.12], [.18, .42, .42, .18], 10), F[R.randrange(5)])
def laternenkerze(c, i):
    """Säule mit Spiralstreifen, oben ein Laternenhaus. Fuß im Ursprung, Flamme bei z 10.3"""
    N = Netz('kerze'); w = stoff('wachs', '#f4ead8', '#dccfb8', rau=.45, durch=.15, lack=.2); f = stoff('streif' + c, c, rau=.45, lack=.25); e = BE.eisen('#4a3a26'); N.add(walze(.72, 8.6, 20), w, (0, 0, 4.3)); [N.add(rohr([(.74 * math.cos(q + k), .74 * math.sin(q + k), 8.6 * (q / 11.0)) for q in np.linspace(0, 11.0, 60)], .16, 6), f) for k in (0, PI)]
    R = _r.Random(i); [N.add(rohr([(.70 * math.cos(a), .70 * math.sin(a), 8.6), (.78 * math.cos(a), .78 * math.sin(a), 8.2), (.76 * math.cos(a), .76 * math.sin(a), 8.0 - R.uniform(.4, 2.2))], [.18, .16, .20], 7), w) for a in np.linspace(0, TAU, 8)[:-1]]
    N.add(walze(1.25, .22, 6), e, (0, 0, 8.75)); [N.k(e, .12, .12, 2.7, 1.05 * math.cos(a), 1.05 * math.sin(a), 10.1, .02) for a in np.linspace(0, TAU, 7)[:-1]]; N.add(dreh([(1.55, 11.4), (1.45, 11.6), (.35, 12.7), (.22, 13.1), (0, 13.3)], 6), e, glatt=False); return N.fertig(gewicht=False, winkel=40)
def flammenform(name='flamme', gr=1.0):
    N = Netz(name); N.add(dreh([(0, 0), (.26, .10), (.40, .42), (.36, .80), (.20, 1.25), (.07, 1.65), (0, 1.95)], 14), flst()); o = N.fertig(gewicht=False, winkel=80); o.visible_shadow = False; return o
def nell(name='nell', gr=.94): return Held(name, '#e8b894', ('bob', '#a8401c', '#e07a3a'), dict(iris='#3aa07a', wimpern=1, gross=1.16, narben=[(16, 66, 28, 76, 'schmutz')]), dict(art='rin', c='#22365a', c2='#d8cdb8', arm='aermel', ca='#22365a', schaerpe='#8a2430', hose='#2c2a34', extra=['kragen', ('schal', '#a82a34', 1), 'schoss']), gr=gr, saat=282)
def mutter(): return Held('mutter', '#e4b08c', ('lang', '#a8401c', '#d8743a'), dict(iris='#3aa07a', wimpern=1, ringe=.6), dict(art='volk', c='#5a3a5a', c2='#e8dcc8', arm='aermel', ca='#e8dcc8', hose='#3a3440', armband=0), gr=1.0, saat=283)
def streifen(N, prof, c1, c2, n=6): pass
def junge(gr=150):
    F = Held('junge', '#dcb29a', ('kurz', '#5a3520', None), dict(iris='#6a4a2a', gross=1.18, ringe=.8, wimpern=0), dict(art='volk', c='#3f5f9a', c2='#dfe6f2', arm='aermel', ca='#dfe6f2', hose='#3a4a7a', armband=0), gr=gr, saat=284); H = punkt('phut', F.kopf, (.05, .05, 1.10)); H.rotation_euler = (.05, .12, 0); N = Netz('phut'); A, B = stoff('phutr', '#d8344a', rau=.5), stoff('phutw', '#f2e6c8', rau=.5)
    for i in range(6): r0, r1 = .66 * (1 - i / 6), .66 * (1 - (i + 1) / 6); N.add(dreh([(r0, .30 * i), (r1, .30 * (i + 1))], 26), A if i % 2 == 0 else B)
    [N.add(kugel(.16, .16, .16, 14), stoff('phutb', '#f0c040', rau=.8, beule=.8, bskala=20), (0, 0, 1.84))]; N.add(rohr([(v * .66, -.02 - .0 * v, .02) for v in (-1, 1)], .01, 4), B); N.fertig(H, winkel=60); F.hut5 = H; return F
def irisbild():
    """Riesenauge: braune Iris, in der Pupille spiegeln sich die hundert Flammen in drei Ringen"""
    from PIL import Image, ImageDraw, ImageFilter; os.makedirs('/tmp/film3d_kleider', exist_ok=True); p = '/tmp/film3d_kleider/riesenauge_v3.png'
    if not os.path.exists(p):
        W = 1400; c = W // 2; im = Image.new('RGBA', (W, W), (0, 0, 0, 0)); d = ImageDraw.Draw(im); R = _r.Random(4); d.ellipse((20, 20, W - 20, W - 20), fill=(26, 14, 10, 255)); d.ellipse((60, 60, W - 60, W - 60), fill=(126, 74, 30, 255))
        for _ in range(900): a = R.uniform(0, TAU); r0, r1 = R.uniform(300, 420), R.uniform(460, 638); g = R.choice(((176, 112, 48), (84, 46, 20), (214, 150, 70), (60, 32, 16))); d.line((c + r0 * math.cos(a), c + r0 * math.sin(a), c + r1 * math.cos(a + .03), c + r1 * math.sin(a + .03)), fill=g + (200,), width=R.randint(2, 6))
        im = im.filter(ImageFilter.GaussianBlur(1.6)); d = ImageDraw.Draw(im); d.ellipse((c - 350, c - 350, c + 350, c + 350), fill=(4, 3, 6, 255)); g = Image.new('RGBA', (W, W), (0, 0, 0, 0)); e = ImageDraw.Draw(g)
        for n, rx, ry, dy in ((46, 262, 78, 96), (34, 184, 54, 30), (20, 106, 32, -34)):
            for k in range(n): a = TAU * k / n; x, y = c + rx * math.cos(a), c + dy + ry * math.sin(a); e.ellipse((x - 5, y - 12, x + 5, y + 6), fill=(255, 190, 90, 255))
        im.alpha_composite(g.filter(ImageFilter.GaussianBlur(9))); im.alpha_composite(g); d = ImageDraw.Draw(im); d.ellipse((c - 400, c - 470, c - 230, c - 330), fill=(255, 250, 240, 235)); im.save(p)
    return bildstoff('riesenauge', p, .25, .55, True)
class Auge5:
    """ein einzelnes Riesenauge, r = 26, schaut nach −Y; pose(auf 0…1, blick)"""
    def __init__(s, name, haut_=True):
        s.w = punkt(name); r = 26; we = stoff('augweiss', '#e8dcd0', '#c89a8a', rau=.18, lack=.8, skala=.06, menge=.35, licht=.10); h = stoff('riesenhaut', '#b98a72', '#8a5c4a', rau=.7, skala=.05, menge=.6, beule=.5, bskala=.5); N = Netz('ball'); N.add(kugel(r, r, r, 40), we); N.fertig(s.w, gewicht=False, winkel=85); s.iris = punkt('irisg', s.w); T = tafelbild('iris', 22, 22, irisbild(), s.iris, (0, -r * 1.006, 0), (0, 0, 0)); s.T = T
        s.lid = []
        for v in (1, -1): P = punkt('lid', s.w); N = Netz('lid'); N.add(dreh([(r * 1.10 * math.cos(q), v * r * 1.10 * math.sin(q)) for q in np.linspace(0, HP, 14)], 44), h); N.add(rohr([(r * 1.11 * math.cos(a), r * 1.11 * math.sin(a), 0) for a in np.linspace(PI * 1.02, PI * 1.98, 40)], 1.3, 8), h); R = _r.Random(3 + v); [N.add(rohr([(r * 1.13 * math.cos(a), r * 1.13 * math.sin(a), 0), (r * 1.26 * math.cos(a), r * 1.26 * math.sin(a), v * 2.0), (r * 1.36 * math.cos(a), r * 1.36 * math.sin(a), v * (5.5 if v > 0 else 3))], [.55, .40, .05], 6), stoff('wimper5', '#20120c', rau=.7)) for a in np.linspace(PI * 1.12, PI * 1.88, 17)]; N.fertig(P, gewicht=False, winkel=80); s.lid.append(P)
        if haut_: s.haut = punkt('augh', s.w); N = Netz('augh'); N.add(dreh([(r * 1.07, 6), (r * 1.24, 2.5), (r * 1.6, 3.5), (r * 2.4, 10), (r * 3.6, 30)], 60), h, (0, 0, 0), (HP, 0, 0)); br = stoff('braue5', '#3a2014', '#1c0e08', rau=.9, skala=.3, streck=(.3, 3, 3), beule=1, bskala=1.2); N.add(rohr([(-30, -14, 36), (-12, -13, 46), (12, -12, 47), (34, -8, 38)], [3, 6, 6.5, 2.5], 12), br); N.fertig(s.haut, gewicht=False, winkel=85)
    def pose(s, auf=1.0, blick=(0, 0), T=0.0): a = .92 * auf; s.lid[0].rotation_euler = (-a, 0, 0); s.lid[1].rotation_euler = (a * .55, 0, 0); s.iris.rotation_euler = (blick[1], 0, blick[0])
def mund5():
    """gespitzter Riesenmund, schaut nach −Y; Maß 1 = 40 breit"""
    P = punkt('mund5'); l = stoff('lippe5', '#a85a54', '#7a3434', rau=.45, skala=.12, beule=.7, bskala=.9, lack=.2); h = stoff('riesenhaut', '#b98a72', '#8a5c4a', rau=.7, skala=.05, menge=.6, beule=.5, bskala=.5); N = Netz('mund5'); N.add(rohr([((13 + 1.2 * math.cos(3 * a)) * math.cos(a), 0, 10.5 * math.sin(a)) for a in np.linspace(0, TAU, 49)[:-1]], 6.2, 14, False), l); N.add(dreh([(0, 0), (16, 0)], 40), stoff('schlund5', '#050204', rau=1), (0, 4, 0), (HP, 0, 0)); [N.add(rohr([((9 + 8) * math.cos(a), -2.2, 14.6 * math.sin(a)), (13 * math.cos(a), -6.0, 10.6 * math.sin(a)), (8.5 * math.cos(a), -2.5, 6.8 * math.sin(a))], [.25, .5, .25], 5), l) for a in np.linspace(0, TAU, 27)[:-1]]; N.add(dreh([(17, 1), (24, 4), (40, 12), (66, 34)], 50), h, (0, 0, 0), (HP, 0, 0)); N.fertig(P, gewicht=False, winkel=85); return P
def messer5():
    """Klinge entlang Y, Schneide unten bei z 0, dazu die Hand am Nordende"""
    P = punkt('messer5'); N = Netz('klinge5'); st = stoff('klinge5', '#e6ecf4', '#b4bece', rau=.24, metall=.55, skala=.02, streck=(1, 1, 20), menge=.35, licht=.05); N.add(prisma([(-120, 6), (-112, 1.5), (-96, 0), (118, 0), (118, 42), (-70, 42), (-104, 28)], 3.0), st, glatt=False); N.add(prisma([(-119, 5.4), (-111, 1.1), (-96, -.5), (118, -.5), (118, 4), (-100, 4)], 1.2), stoff('schneide5', '#ffffff', rau=.08, metall=1), glatt=False); hz = holz('#4a2c1c', 'x'); N.k(hz, 92, 11, 26, 164, 0, 26, 4); [N.add(walze(3.2, 12, 20), BE.eisen('#c8a860'), (x, 0, 26), (HP, 0, 0)) for x in (140, 164, 188)]; h = stoff('riesenhaut2', '#c89a80', '#a06c58', rau=.7, skala=.05, menge=.5, beule=.4, bskala=.5); N.k(h, 60, 46, 54, 172, 0, 34, 9); [N.k(h, 13, 30, 50, 150 + 15 * i, -13, 26, 5) for i in range(4)]; N.k(stoff('aermel5', '#dfe6f2', '#b8c4da', rau=.95, skala=.1, beule=.4, bskala=1), 120, 70, 76, 262, 0, 44, 10); o = N.fertig(P, gewicht=False, winkel=40); o.rotation_euler = (0, 0, HP); return P
def zuendholz():
    P = punkt('zuend5'); N = Netz('zuend5'); N.add(rohr([(0, 0, 0), (60, 60, 46), (150, 150, 100)], [4.2, 4.2, 4.2], 8), holz('#a87a4a')); N.add(kugel(6.5, 6.5, 8, 18), stoff('zkopf', '#1c0c0a', rau=1), (-1, -1, 0)); h = stoff('dunkelhand', '#1a1418', '#0c0a10', rau=.8); [N.add(rohr([(84 + 9 * i, 128 - 3 * i, 96 - 16 * i), (92, 96, 70 + 4 * i - 12), (118 + 5 * i, 92, 74 - 6 * i)], [8, 9, 8], 12), h) for i in range(3)]; N.k(h, 80, 80, 60, 170, 160, 90, 16); N.fertig(P, gewicht=False, winkel=60); F = punkt('zfl', P); N = Netz('zfl'); N.add(dreh([(0, -10), (9, -6), (15, 6), (13, 22), (7, 40), (2.5, 54), (0, 64)], 26), leuchte('zflamme', '#ff9a30', 11)); N.add(dreh([(0, -5), (5, 0), (7, 8), (5, 20), (0, 34)], 20), leuchte('zflammek', '#fff2c8', 22), (0, -9, 0)); o = N.fertig(F, gewicht=False, winkel=85); o.visible_shadow = False; return P, F
class Wolken5:
    def __init__(s, n=54, saat=5):
        s.w = punkt('wolken5'); R = _r.Random(saat); m = stoff('wolk5', '#59678f', '#2c3558', rau=1, skala=.03, menge=.6, beule=.5, bskala=.2, durch=.3); M = []
        for j in range(3):
            N = Netz('w5'); [N.add(kugel(g * 1.6, g * 1.2, g * .62, 18), m, (R.uniform(-22, 22), R.uniform(-12, 12), R.uniform(-3, 4))) for g in (R.uniform(9, 16) for _ in range(7))]; o = N.fertig(gewicht=False, winkel=88); o.location = (0, 0, -3000); M.append(o)
        s.O = []
        for i in range(n): a = R.uniform(-.5, PI + .5); r = R.uniform(150, 330); q = klon(M[i % 3], s.w); q['p'] = (r * math.cos(a), r * math.sin(a), R.uniform(45, 190)); q['f'] = R.uniform(0, 6); g = R.uniform(.8, 1.7); q.scale = (g,) * 3; q['g'] = g; s.O.append(q)
    def pose(s, T=0.0, zug=0.0, ziel=(0, 260, 110), offen=0.0, hoch=0.0):
        for o in s.O:
            p = Vector(o['p']) + Vector((5 * math.sin(T * .25 + o['f']), 0, 2 * math.sin(T * .4 + o['f']) + hoch)); p = p.lerp(Vector(ziel), zug * .85); v = p.x + (1 if p.x >= 0 else -1) * 0
            if offen and abs(p.x) < 150 and p.y > 60: p.x += (1 if p.x >= 0 else -1) * 150 * offen
            o.location = p; o.scale = (o['g'] * (1 - .6 * zug),) * 3
class Wind5:
    """helle Windstriche; pose(T, von, richtung, st)"""
    def __init__(s, n=46, saat=4): s.w = punkt('wind5'); R = _r.Random(saat); m = leuchte('windst', '#b8c8e8', .9); N = Netz('wi'); N.add(rohr([(-1, 0, 0), (-.5, 0, .02), (.5, 0, .02), (1, 0, 0)], [.004, .05, .05, .004], 5), m); o = N.fertig(gewicht=False); o.location = (0, 0, -3000); s.O = []; [s.O.append((klon(o, s.w), R.random(), R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(.7, 1.4))) for _ in range(n)]
    def pose(s, T, mitte, richtung, laenge=30, breit=9, hoch=6, tempo=1.6, st=1.0, dick=1.0):
        d = Vector(richtung).normalized(); q = d.to_track_quat('X', 'Z'); sx = d.cross(Vector((0, 0, 1))).normalized()
        for o, f, a, b, g in s.O: u = (T * tempo * g + f) % 1.0; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = q; o.location = Vector(mitte) + d * (u - .5) * laenge + sx * a * breit + Vector((0, 0, b * hoch)); o.scale = (laenge * .07 * g * st, dick * st, dick * st); o.hide_render = bool(st <= .01 or f > st * 1.2)
def fluegel(D): return None
def flammen(D, T, an=1.0, lehn=(0, 0), ab=0.0, gr=1.0):
    """alle hundert Flammen; an = Zahl oder Funktion(f) → 0…1; lehn = Neigung in x/y; Ringlichter gehen mit"""
    S5 = 0
    for i, f in enumerate(D['F5']):
        q = an(f) if callable(an) else an; q = klemm(q); S5 += q; o = f['o']; z = .06 * math.sin(T * 11 + i * 2.1) + .05 * math.sin(T * 17 + i); g = q * (1 + z) * gr; o.hide_render = bool(q < .03); o.scale = (max(.001, g * (1 - .15 * math.hypot(*lehn))), max(.001, g * (1 - .15 * math.hypot(*lehn))), max(.001, g * (1 + .25 * math.hypot(*lehn)))); o.rotation_euler = (-lehn[1] + .06 * math.sin(T * 7 + i), lehn[0] + .06 * math.sin(T * 6 + i * 1.7), 0)
    for l, f in D['RL']: q = an(f) if callable(an) else an; l.data.energy = f['watt'] * klemm(q) * (1 + .07 * math.sin(T * 9 + f['a'] * 5))
def keil(D, q=0.0, weg=0.0, wackel5=0.0): K = D['keil']; K.location = (0, -108 - weg, -78); K.rotation_euler = (q, wackel5, 0)
def menge5(D, T, hoch=1.0):
    for i, o in enumerate(D['menge'].children): o.location.z = o['z'] + hoch * abs(math.sin(T * 6 + i * 1.3)) * .5
def turmpos(u): a = -HP - .9 + u * 5.4; return (6.9 * math.cos(a), 6.9 * math.sin(a), 1.0 + u * 36.5, a)
def lat(D, F, v=-1, p=(0, -.35, -1.35), gr=1.0, an=1.0, watt=260, T=0.0, z=0.0):
    q = hand_ort(F, v, p); D['lat5'].location = q + np.array([0, 0, z]); D['lat5'].rotation_euler = (0, 0, F.w.rotation_euler[2] + .1 * math.sin(T * 2)); D['lat5'].scale = (gr,) * 3; D['latfl'].hide_render = bool(an < .03); D['latfl'].scale = (.5 * an * (1 + .08 * math.sin(T * 12)),) * 3; D['latl'].data.energy = watt * an
def handlaterne5():
    P = punkt('lat5'); N = Netz('lat5'); e = BE.eisen('#6a5230'); N.add(walze(.46, .14, 8), e, (0, 0, -1.35)); N.add(dreh([(.52, -.28), (.46, -.18), (.12, .06), (0, .10)], 8), e, glatt=False); [N.k(e, .07, .07, 1.0, .40 * math.cos(a), .40 * math.sin(a), -.82, .01) for a in np.linspace(0, TAU, 5)[:-1]]; N.add(rohr([(.22 * math.cos(a), 0, .20 + .22 * math.sin(a)) for a in np.linspace(0, TAU, 20)[:-1]], .04, 6, False), e); N.fertig(P); f = flammenform('latfl'); f.parent = P; f.location = (0, 0, -1.26); f.scale = (.5,) * 3; l = birne((0, 0, -.8), 260, '#ffb050', .22); l.parent = P; l.visible_camera = False; return P, f, l
# ------------------------------------------------ Ort t: die ganze Stadt
def torte():
    from duell import himmel2; himmel2('#2c3650', '#070b16', .75, None, .45, '#0c1838', '#1c2c54'); D = dict(sonne=sonne(1.5, '#9fb4ff', (-9, -8, 10), .8), kalt=sonne(1.1, '#5a78e8', (8, 9, 6), 1.5), asche=Asche(1, .01), _ao=1); D['vorn'] = flaechenlicht((0, -300, 5), (0, -290, 5), 2.4, 1, '#ffe4cc'); D['fuell'] = birne((0, -60, 5), 0, '#ffcf9a', .8); D['glut'] = birne((0, 0, -50), 0, '#ffa040', 1.5); [setattr(D[k], 'visible_camera', False) for k in ('fuell', 'glut', 'vorn')]
    H, K = D['haupt'] = punkt('haupt'), punkt('keil'); D['haupt'], D['keil'] = H, K; K.location = (0, -108, -78); OFF = Vector((0, 108, 78)); a0, a1 = -HP + KEIL, -HP - KEIL + TAU; b0, b1 = -HP - KEIL, -HP + KEIL
    innen = lambda x, y: abs((math.atan2(y, x) + HP + PI) % TAU - PI) < KEIL
    def an(o, x, y, z, d=0.0):
        g = innen(x, y); o.parent = K if g else H; o.location = Vector((x, y, z)) + (OFF if g else Vector((0, 0, 0))); o.rotation_euler = (0, 0, d); return o
    for (r, z), s in zip(ST, (1, 2, 3)):
        for P, u, v, n in ((H, a0, a1, 150), (K, b0, b1, 14)): N = Netz(f'stufe{s}'); N.add(sektor(r, z - 26, z, u, v, n), guss()); [schnitt5(N, r, z - 26, z, w) for w in (u, v)]; tropfen5(N, r, z, u, v, rosa(), s); o = N.fertig(P, gewicht=False, winkel=50); o.location = OFF if P is K else (0, 0, 0)
    # Streusel
    R = _r.Random(7); LH, LK = [], []
    for (r, z), n, ri in zip(ST, (46, 90, 130), (9, 47, 79)):
        for _ in range(n): a = R.uniform(0, TAU); q = R.uniform(ri, r - 4.5); x, y = q * math.cos(a), q * math.sin(a); (LK if innen(x, y) else LH).append((x, y, z))
    N = Netz('streu'); streusel(N, LH, 1); N.fertig(H, gewicht=False); N = Netz('streuk'); streusel(N, LK, 2); N.fertig(K, gewicht=False).location = OFF
    # Häuser
    A = [haus(200 + 20 * i, 0, w, 7, h, g, c, da, '#2a1a12', '#d8ccb8', 0, [(-2.3, 3.0, 1.4, 1.9), (2.3, 3.0, 1.4, 1.9), (-2.1, h - 1.7, 1.3, 1.5), (2.1, h - 1.7, 1.3, 1.5)], 0, tc, licht='#ffb040') for i, (w, h, g, c, da, tc) in enumerate(((8.2, 7.8, 4.6, '#8a6a5a', '#4a2434', '#3a2a5a'), (7.6, 9.4, 5.0, '#5e6480', '#2c2f50', '#5a2a24'), (8.4, 6.6, 5.4, '#a08458', '#5a3020', '#244a44'), (7.4, 8.6, 4.4, '#7a5266', '#3c2040', '#2a3a5a')))]; D['HL'] = []
    for (r, z), n, rh in zip(ST, (9, 26, 38), (24, 54, 86)):
        for i in range(n): a = -HP + TAU * (i + (.5 if n % 2 == 0 else .5)) / n; q = klon(A[(i * 3 + n) % 4]); an(q, rh * math.cos(a), rh * math.sin(a), z, a + HP); q['a'] = a; q['r'] = rh; D['HL'].append(q)
    [setattr(a, 'location', (0, 0, -3000)) for a in A]; D['muster'] = klon(A[1]); D['muster2'] = klon(A[0])
    # Laternen-Kerzen und Flammen
    KE = [laternenkerze(c, i) for i, c in enumerate(('#b8303a', '#3458b0', '#3a8a5a', '#8a4aa8', '#c89030'))]; [setattr(o, 'location', (0, 0, -3000)) for o in KE]; FF = flammenform(); FF.location = (0, 0, -3000); D['F5'] = []; D['KL'] = []; nr = 0
    for s, ((r, z), n) in enumerate(zip(ST, (20, 34, 46))):
        for i in range(n): a = -HP + TAU * i / n; x, y = (r - 4.2) * math.cos(a), (r - 4.2) * math.sin(a); q = klon(KE[nr % 5]); an(q, x, y, z); f = klon(FF); an(f, x, y, z + 9.0); D['F5'].append(dict(o=f, a=a, s=s, i=i, nr=nr, x=x, y=y, z=z)); D['KL'].append(q); nr += 1
    D['RL'] = []
    for (r, z), n, s, w in zip(ST, (6, 5, 6), (0, 1, 2), (1500, 5200, 8200)):
        for i in range(n): a = -HP + TAU * i / n; x, y = (r - 5.5) * math.cos(a), (r - 5.5) * math.sin(a); l = birne((x, y, z + 10.2), 0, '#ff9c3c', 1.0); l.visible_camera = False; D['RL'].append((l, dict(a=a, s=s, x=x, y=y, z=z, watt=w, nr=-1, i=i)))
    # alter Turm
    T = D['turm5'] = punkt('turm5'); M = mauerst('#6a6478', 'mauer5', .8); N = Netz('turm5'); N.add(walze(4.6, 37, 28), M, (0, 0, 18.5)); N.add(walze(5.6, 1.2, 28), M, (0, 0, 37.4)); [N.k(M, 1.5, .8, 1.5, 5.1 * math.cos(a), 5.1 * math.sin(a), 38.7, .06, (0, 0, a + HP)) for a in np.linspace(0, TAU, 13)[:-1]]
    for i in range(50): x, y, z, a = turmpos(i / 49); N.k(M, 3.6, 1.35, .5, x, y, z - .3, .05, (0, 0, a))
    [N.k(leuchte('fensterlicht5', '#ffb040', 3), .9, .3, 1.5, 4.55 * math.cos(a), 4.55 * math.sin(a), z, .1, (0, 0, a + HP)) for a, z in ((-1.2, 14), (-2.2, 25), (-.6, 30))]; N.fertig(T, gewicht=False, winkel=45)
    # Teller, Tisch, Stühle, leere Teller
    P = D['tafel5'] = punkt('tafel5'); N = Netz('tafel5'); w = stoff('porz', '#e8ecf4', '#c8d0e0', rau=.15, lack=.8); g = BE.eisen('#d8a840'); N.add(dreh([(0, -78.3), (120, -78.3), (142, -76), (160, -71), (161, -72), (142, -78), (118, -81)], 90), w); N.add(rohr([(159 * math.cos(a), 159 * math.sin(a), -71) for a in np.linspace(0, TAU, 120)[:-1]], .9, 6, False), g); t = stoff('tischt', '#5a2434', '#3a1420', rau=.9, skala=.02, menge=.6, bart='gewebe', beule=.4, bskala=.6); N.k(t, 720, 1680, 14, 0, -620, -89, 4); D['tisch5'] = N.fertig(P, gewicht=False, winkel=45); N = Netz('stuhl5'); h = holz('#4a3020'); [N.k(h, 16, 16, 260, v * 70, 60, 60, 4) for v in (-1, 1)]; [N.k(h, 150, 10, 34, 0, 60, zz, 4) for zz in (40, 100, 165)]; N.k(h, 156, 130, 14, 0, 0, -110, 5); st = N.fertig(gewicht=False, winkel=45); st.location = (0, 0, -3000); N = Netz('teller5'); N.add(dreh([(0, 0), (56, 0), (70, 3), (88, 9), (89, 8), (70, 1), (56, -3)], 60), w); te = N.fertig(gewicht=False, winkel=45); te.location = (0, 0, -3000); D['ST5'] = []; D['TE5'] = []
    for i in range(5):
        for v in (-1, 1): y = -170 - 262 * i; q = klon(st, P); q.location = (v * 455, y, 0); q.rotation_euler = (0, 0, -v * HP); D['ST5'].append(q); q = klon(te, P); q.location = (v * 238, y, -80); D['TE5'].append(q)
    D['junge'] = junge(); D['aug5'] = [Auge5('augl', False), Auge5('augr', False)]; D['al'], D['ar'] = D['aug5'][0].w, D['aug5'][1].w; D['augn'] = Auge5('augn', True); D['augn_'] = D['augn'].w; D['mund5'] = mund5(); D['messer5'] = messer5(); D['zuend5'], D['zfl'] = zuendholz(); D['wolken'] = Wolken5(); D['wolken_'] = D['wolken'].w; D['wind'] = Wind5(); D['wind_'] = D['wind'].w
    # Luftballons hinter dem Jungen
    B = D['ballons'] = punkt('ballons'); N = Netz('ballons')
    for i, (x, y, z, c) in enumerate(((-250, 380, 230, '#b8303a'), (-320, 420, 150, '#3458b0'), (-190, 440, 310, '#c89030'), (250, 390, 210, '#3a8a5a'), (330, 420, 290, '#8a4aa8'), (200, 450, 330, '#b8303a'))): N.add(kugel(42, 42, 50, 26), stoff('ballon' + c, c, rau=.2, lack=.7), (x, y, z)); N.add(rohr([(x, y, z - 50), (x + 6, y, z - 130), (x - 4, y, z - 260)], .8, 5), stoff('schnur', '#c8c0b0', rau=1))
    N.fertig(B, gewicht=False, winkel=85)
    D['nell'] = nell(); D['mutter'] = mutter(); D['alt0'] = alt(0); D['alt1'] = alt(1); D['V'] = [volk(i) for i in range(4)]; D.update({f'v{i}': F for i, F in enumerate(D['V'])}); D['lat5'], D['latfl'], D['latl'] = handlaterne5(); BA = []
    for i, F in enumerate(D['V']): F.pose(0, 0, aL=(2.7, .35), aR=(2.6, .4), kopf=(-.25, 0, .1 * (i - 1.5))); F.gesichtsbild(('laecheln', 'staunt', 'laecheln', 'redet')[i] if i != 1 else 'laecheln', (0, .3)); BA.append(gebacken(F))
    D['menge'] = punkt('menge'); R = _r.Random(12)
    for i in range(22): a = -HP + (i - 10.5) * .085 + R.uniform(-.02, .02); r = 32.5 + 2.6 * (i % 3) - 1.0; q = klon(BA[i % 4], D['menge']); q.location = (r * math.cos(a), r * math.sin(a), 0); q['z'] = 0.0; q.rotation_euler = (0, 0, a + HP + R.uniform(-.4, .4))
    # Regelstein, Blume, Leiter, Seil-Kerze, Brocken, Marktstände
    D['stein5'] = punkt('stein5'); N = Netz('stein5'); N.k(M, 6.4, 1.2, 7.2, 0, 0, 3.4, .5); ri = leuchte('ritz5', '#ffb24a', 2.4); [N.k(ri, .10, .08, .62, -2.6 + .27 * (i % 20) - (.0), -.62, 2.0 + .95 * (i // 20) * .9, .01, (0, .9 if i % 5 == 4 else 0, 0)) for i in range(60)]; N.add(rohr([(-.7, -.64, 5.0), (-.7, -.64, 6.0), (0, -.64, 6.6), (.7, -.64, 6.0), (.7, -.64, 5.0)], .07, 6, False), ri); N.add(dreh([(0, 5.15), (.24, 5.45), (0, 6.05)], 10), ri, (0, -.55, 0), sk=(1, .3, 1)); N.fertig(D['stein5'])
    D['blume'] = punkt('blume'); N = Netz('blume'); gr = stoff('stiel', '#4a5a30', '#2a3018', rau=.9); N.add(rohr([(0, 0, 0), (.05, 0, .7), (.22, 0, 1.15), (.52, 0, 1.12), (.66, 0, .86)], [.06, .05, .045, .04, .04], 6), gr); [N.add(kugel(.20, .05, .11, 10), stoff('bluete', '#8a6a7a', '#4a3440', rau=.9), (.68 + .13 * math.cos(a), .13 * math.sin(a), .72), (0, .6, a)) for a in np.linspace(0, TAU, 7)[:-1]]; N.fertig(D['blume'])
    D['leiter'] = punkt('leiter'); N = Netz('leiter'); h = holz('#6a4a2c'); [N.k(h, .18, .18, 9.6, v * .62, 0, 4.8, .03) for v in (-1, 1)]; [N.k(h, 1.2, .14, .16, 0, 0, .7 + .82 * i, .02) for i in range(11)]; N.fertig(D['leiter'])
    D['neu'] = klon(KE[0]); D['br'] = Brocken(70, 3, teig()); D['br_'] = D['br'].w; D['bg'] = Brocken(60, 5, guss()); D['bg_'] = D['bg'].w; D['ziegel'] = Brocken(40, 9, stoff('ziegel5', '#5a2838', '#2c1420', rau=.8)); D['zi_'] = D['ziegel'].w
    D['stand5'] = []
    for i, (x, y, d, c, wa) in enumerate(((-24, -66, .3, '#8a2a2a', 'brot'), (-8, -69, .1, '#2a4a6a', 'krug'), (9, -69, -.1, '#3a5a3a', 'brot'), (25, -66, -.3, '#5a3a6a', 'eisen'))): D['stand5'].append(an(marktstand(0, 0, 0, c, wa, i), x, y + 3, -26, d))
    D['wand5'] = punkt('wand5'); N = Netz('wand5'); N.k(stoff('schw5', '#010103', rau=1), 6000, 4, 4000, 0, 1500, 0, 0); N.fertig(D['wand5'], gewicht=False)
    D['basis'] = [H, K, D['turm5']]; D['dinge'] = [D[k] for k in ('tafel5', 'junge', 'al', 'ar', 'augn_', 'mund5', 'messer5', 'zuend5', 'wolken_', 'wind_', 'ballons', 'nell', 'mutter', 'alt0', 'alt1', 'v0', 'v1', 'v2', 'v3', 'lat5', 'menge', 'stein5', 'blume', 'leiter', 'neu', 'br_', 'bg_', 'zi_', 'muster', 'muster2', 'wand5')]
    lichter(D); alt_ = D['reset']; W = [(o, o.location.copy(), o.rotation_euler.copy(), o.scale.copy()) for o in D['dinge'] if not isinstance(o, Held)] + [(o, o.location.copy(), o.rotation_euler.copy(), o.scale.copy()) for o in D['HL'] + D['KL'] + [K]]; HE = [F for F in D.values() if isinstance(F, Held)]; FP = [(f['o'], f['o'].location.copy()) for f in D['F5']]
    def reset():
        alt_(); [(setattr(o, 'location', a), setattr(o, 'rotation_euler', b), setattr(o, 'scale', c)) for o, a, b, c in W]; [setattr(F.w, 'scale', (F.gr,) * 3) for F in HE]; [setattr(o, 'location', p) for o, p in FP]; flammen(D, 0.0); D['latl'].data.energy = 0; D['latfl'].hide_render = True
    D['reset'] = reset; return D
def riese5(D, T, au='neutral', x=0, y=330, z=-590, dreh=0.0, blick=(0, -.6), kopf=(.22, 0, 0), **k):
    """der Junge hinter dem Tisch: Kopfmitte etwa bei z +100"""
    F = D['junge']; F.pose(x, y, dreh=dreh, kopf=(kopf[0], kopf[1], kopf[2] + .02 * math.sin(T * 1.2)), rumpf=k.pop('rumpf', (.10, 0, 0)), aL=k.pop('aL', (.1, .15)), aR=k.pop('aR', (.1, .15)), **k); F.w.location.z = z; F.gesichtsbild(au, blick, zu(T * .55, 1)); return F
def zimmerlicht(D, st=1.0):
    """im zweiten Teil ist es ein dunkles Zimmer: warme Lampe von links oben, kühles Fensterlicht von rechts"""
    welt(D, .55); D['sonne'].data.energy = 2.2 * st; D['sonne'].data.color = (1.0, .78, .55); D['kalt'].data.energy = 1.5 * st
# ------------------------------------------------ Ort z: Nells Stube, die kleine Torte
def stube5():
    himmel('innen', .30); D = dict(asche=Asche(50, .08, 7), _ao=1); W = stoff('wandz', '#7a5a4a', '#5a4034', rau=.95, skala=.6, beule=.35, bskala=6); N = Netz('wandz'); N.k(W, 26, .6, 14, 0, 9, 7, .02); [N.k(W, .6, 34, 14, v * 11, 0, 7, .02) for v in (-1, 1)]; N.k(W, 26, 34, .6, 0, 0, 13.4, .02); hz = holz('#3a2416', 'x'); [N.k(hz, 23, .7, .8, 0, y, 12.8, .05) for y in (-4, 0, 4, 8)]; fenster(N, -5.0, 6.0, 3.0, 3.8, 8.65, '#d8ccb8', None, '#3a5aa0', (2, 3)); fenster(N, 5.0, 6.0, 3.0, 3.8, 8.65, '#d8ccb8', None, '#3a5aa0', (2, 3)); N.fertig(winkel=45); dielen(-11, 11, -16, 9, '#7a4c2a')
    D['vorn'] = flaechenlicht((-4.5, -11, 9), (0, 0, 3), 2.2, 700, '#ffc890'); D['kalt5'] = flaechenlicht((7, 7, 10), (0, 0, 3), 4, 500, '#7a9aff'); D['fuell'] = birne((0, -60, 5), 0, '#ffcf9a', .5); D['glut'] = birne((0, 0, -50), 0, '#ffa040', .25); [setattr(D[k], 'visible_camera', False) for k in ('fuell', 'glut')]
    N = Netz('wimpelz'); wl = lambda x: 9.4 - 1.5 * math.sin(PI * (x + 10) / 20); N.add(rohr([(x, 8.4, wl(x)) for x in np.linspace(-10, 10, 24)], .05, 6), stoff('schnur', '#c8c0b0', rau=1)); [N.add(prisma([(-.62, 0), (.62, 0), (0, -1.25)], .05), stoff('wimp' + c, c, rau=.85), (x, 8.32, wl(x) - .03)) for x, c in zip(np.linspace(-9, 9, 13), ('#b8303a', '#e8dcc0', '#3458b0', '#c89030', '#3a8a5a') * 3)]; N.fertig(gewicht=False)
    N = Netz('tischz'); hy = holz('#6a4426', 'x'); N.k(hy, 7.5, 3.6, .26, 0, 0, 2.35, .05); [N.k(hy, .4, .4, 2.3, v * 3.2, w * 1.4, 1.15, .04) for v in (-1, 1) for w in (-1, 1)]; D['tischz'] = N.fertig()
    P = D['torte2'] = punkt('torte2'); N = Netz('torte2'); R = _r.Random(2)
    for r, z in ((1.30, 0), (.92, .46), (.54, .92)):
        N.add(walze(r, .46, 60), guss(name='gussz'), (0, 0, z + .23)); n = int(TAU * r / .11)
        for i in range(n): a = TAU * i / n; l = R.uniform(.06, .22); N.add(rohr([(r * math.cos(a), r * math.sin(a), z + .47), ((r + .015) * math.cos(a), (r + .015) * math.sin(a), z + .42), ((r + .01) * math.cos(a), (r + .01) * math.sin(a), z + .42 - l)], [.045, .055, .04], 7), rosa()); N.add(dreh([(.05, 0), (.045, .02), (.02, .05), (0, .065)], 8), guss(name='gussz'), ((r - .05) * math.cos(a), (r - .05) * math.sin(a), z + .46))
    N.add(walze(1.65, .05, 60), stoff('porz', '#e8ecf4', '#c8d0e0', rau=.15, lack=.8), (0, 0, -.03)); streusel_ = [(R.uniform(-.8, .8), R.uniform(-.8, .8)) for _ in range(1)]; N.fertig(P, gewicht=False, winkel=60); D['fz'] = []; ff = flammenform('fz'); ff.location = (0, 0, -300); PL = [(0, 0, 1.38, .52)] + [(.36 * math.cos(a), .36 * math.sin(a), 1.38, .40) for a in (-1.2, .9, 2.9)] + [(.74 * math.cos(a), .74 * math.sin(a), .92, .40) for a in (-1.95, -.75, .5, 1.9)] + [(1.12 * math.cos(a), 1.12 * math.sin(a), .46, .40) for a in (-1.35, -.2, 1.3)] + [(1.12 * math.cos(-2.05), 1.12 * math.sin(-2.05), .46, .24)]
    w = stoff('wachs', '#f4ead8', '#dccfb8', rau=.45, lack=.2)
    for i, (x, y, z, h) in enumerate(PL): N = Netz('kz'); c = ('#b8303a', '#3458b0', '#3a8a5a', '#8a4aa8', '#c89030')[i % 5]; rk = .045 if i < 11 else .115; N.add(walze(rk, h, 20), w, (x, y, z + h / 2)); N.add(rohr([(x + (rk + .002) * math.cos(q), y + (rk + .002) * math.sin(q), z + h * q / 12) for q in np.linspace(0, 12, 60)], .011 if i < 11 else .015, 5), stoff('streif' + c, c, rau=.45, lack=.25)); N.fertig(P, gewicht=False); f = klon(ff, P); f.location = (x, y, z + h + .01) if i < 11 else (x + .055, y + .045, z + h + .005); f['g'] = .085 if i < 11 else .055; D['fz'].append(f)
    D['kerzpos'] = PL[-1]; D['klein'] = punkt('klein', P); A = [haus(200 + 20 * i, 0, 8, 7, h, 4.8, c, da, '#2a1a12', '#d8ccb8', 0, [(-2.3, 3.0, 1.4, 1.9), (2.3, 3.0, 1.4, 1.9)], 0, tc, licht='#ffb040') for i, (h, c, da, tc) in enumerate(((7.6, '#a07a62', '#5a2a3a', '#3a2a5a'), (6.6, '#6a7098', '#343860', '#5a2a24')))]
    for i, a in enumerate((-2.55, -2.32, -1.80, -1.58, -1.08, -.62)): q = klon(A[i % 2], D['klein']); g = .0205; q.scale = (g,) * 3; q.location = (1.02 * math.cos(a), 1.02 * math.sin(a), .462); q.rotation_euler = (0, 0, a + HP)
    [setattr(a, 'location', (0, 0, -300)) for a in A]; D['nell'] = nell(); D['mutter'] = mutter(); D['wz'] = Held('wz', '#d8a684', ('kurz', '#3a2418', None), dict(iris='#5a4632', gross=1.2), dict(art='volk', c='#b83a3a', c2='#e8dcc8', arm='aermel', ca='#e8dcc8', hose='#2c3a5a', armband=0), gr=.030, saat=290); D['lat5'], D['latfl'], D['latl'] = handlaterne5()
    D['basis'] = []; D['dinge'] = [D[k] for k in ('tischz', 'torte2', 'nell', 'mutter', 'wz', 'lat5')]; D['klein_'] = D['klein']; D['basis'] = []; return fertig5_(D)
def fertig5_(D):
    lichter(D); alt_ = D['reset']; W = [(o, o.location.copy(), o.rotation_euler.copy(), o.scale.copy()) for o in D['dinge'] if not isinstance(o, Held)]
    def reset(): alt_(); [(setattr(o, 'location', a), setattr(o, 'rotation_euler', b), setattr(o, 'scale', c)) for o, a, b, c in W]; D['latl'].data.energy = 0
    D['reset'] = reset; return D
def kerzchen(D, T, an=1.0, lehn=(0, 0)):
    for i, f in enumerate(D['fz']): g = f['g'] * an; f.scale = (max(.0005, g * (1 + .08 * math.sin(T * 12 + i))), max(.0005, g), max(.0005, g * (1 + .10 * math.sin(T * 10 + i * 2)))); f.rotation_euler = (-lehn[1], lehn[0], 0); f.hide_render = bool(an < .03)
ORTE.update(t=torte, z=stube5)
def kam(t, p, l, fov, roll=0.0, st=.5, beben=0.0, blende=None, scharf=None): fk(t, 1e9, (p, l), (p, l), fov, roll, blende, scharf, st, 0, beben)
def rand(a, r=39.8, z=0.0): return Vector((r * math.cos(a), r * math.sin(a), z))   # Punkt am Rand der obersten Stufe
def gesicht5(D, T, au='zu', y=400, watt=4.0e5, blick=(0, -.6), z=-590, kopf=(.10, 0, 0), farbe=(1, .56, .24), hut=False):
    """das riesige Gesicht im Nachthimmel, nur von unten von den hundert Flammen beleuchtet"""
    riese5(D, T, au, 0, y, z, 0, blick, kopf); zeig(D['junge'].hut5, hut); glut(D, (0, y - 250, 26), watt, farbe)
RP = (7.4, -20.5, 14.35)   # Dachfirst, auf dem Nell steht
KP = (1.12 * math.cos(-2.05), 1.12 * math.sin(-2.05), .70)   # Oberkante der kleinsten Kerze (in der kleinen Torte)
TZ = (0, -.2, 2.50)
def dachnell(D, T, au='ernst', dreh=0.0, an=1.0, hoch=True, watt=900, knie=0.0, **k):
    """Nell auf dem First, Laterne hoch über dem Kopf (oder fest an der Brust)"""
    F = D['nell']; x, y, z = RP; d = dict(bL=.10, bR=-.10, kopf=(-.10, 0, .04)); d.update(dict(aR=(2.75, .10), aL=(.5, .5)) if hoch else dict(aR=(1.35, -.42), aL=(1.35, -.42))); d.update(k); F.pose(x, y, dreh=dreh, z=z, hoch=-.9 * knie, **d); F.gesichtsbild(au, k.get('blick', (0, .2)) if 0 else (0, .2), zu(T, 0)); lat(D, F, -1, (0, -.15, -1.45) if hoch else (.75, -.45, -1.30), 1.0, an, watt, T, 1.1 if hoch else .55); return F
