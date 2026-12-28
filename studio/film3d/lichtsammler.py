"""Der Laternenträger (550): dürrer Riese mit weißer Maske, weitem Geweih und Laternen, in jeder steht ein Name. Eigene Figur."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from bestie import *; from held import eisenst, klar, Tuch, malstoff
HAKEN = []
def laterne(name, text, c='#ffb648', gr=1.0, st=1.15):
    """Laterne mit Papierwänden, auf denen ein Name steht. Ursprung = Ring oben; Höhe etwa 2,2, .tuer = vordere Klappe"""
    from PIL import Image, ImageDraw, ImageFont, ImageFilter; os.makedirs('/tmp/film3d_kleider', exist_ok=True); p = f'/tmp/film3d_kleider/lat_{text}_{c[1:]}.png'
    if not os.path.exists(p):
        im = Image.new('RGB', (560, 700), rgb255(klar(c, 1.0))); g = Image.new('L', (560, 700), 0); d = ImageDraw.Draw(g); d.ellipse((60, 120, 500, 640), fill=255); g = g.filter(ImageFilter.GaussianBlur(90)); im = Image.composite(Image.new('RGB', im.size, (255, 236, 176)), im, g); d = ImageDraw.Draw(im); R = _r2(len(text) * 7)
        [d.line([(R.randint(0, 560), 0), (R.randint(0, 560), 700)], fill=(214, 140, 50), width=1) for _ in range(26)]
        if text: z = 250; F_ = ImageFont.truetype(SCHRIFT['schild'], z); w = d.textlength(text, font=F_); z = int(z * min(1, 470 / w)); F_ = ImageFont.truetype(SCHRIFT['schild'], z); w = d.textlength(text, font=F_); d.text(((560 - w) / 2, 350 - z * .62), text, font=F_, fill=(20, 6, 2), stroke_width=5, stroke_fill=(20, 6, 2))
        im.save(p)
    L = punkt(name); L.scale = (gr,) * 3; e = eisenst('#2c2620'); N = Netz(name); N.add(rohr([(.16 * math.cos(a), 0, -.02 + .16 * math.sin(a)) for a in np.linspace(0, TAU, 18)[:-1]], .035, 8, False), e); N.add(dreh([(.0, -.16), (.12, -.18), (.30, -.34), (.80, -.52), (.84, -.60), (0, -.60)], 4), e, (0, 0, 0), (0, 0, PI / 4)); N.k(e, 1.16, 1.16, .10, 0, 0, -.62, .03); N.k(e, 1.16, 1.16, .12, 0, 0, -2.06, .03); N.add(kugel(.10, .10, .14, 10), e, (0, 0, -2.18)); [N.k(e, .10, .10, 1.4, v * .53, w * .53, -1.33, .03) for v in (-1, 1) for w in (-1, 1)]; N.fertig(L, winkel=60)
    m = bildstoff('lat' + text + c, p, .9, st); [tafelbild(f'{name}p{i}', .98, 1.34, m, L, (.50 * x, .50 * y, -1.34), (0, 0, r)) for i, (x, y, r) in enumerate(((1, 0, PI / 2), (0, 1, PI), (-1, 0, -PI / 2)))]
    T = punkt(name + 't', L, (-.49, -.50, 0)); tafelbild(name + 'p3', .98, 1.34, m, T, (.49, 0, -1.34)); N = Netz(name + 'f'); g = leuchte('latflamme', '#ffd870', 16); N.add(dreh([(0, 0), (.13, .12), (.11, .32), (.04, .56), (0, .66)], 12), g, (0, 0, -1.86)); f = N.fertig(L, gewicht=False); f.visible_shadow = False; L['klappe'] = T.name; return L
def rgb255(h): return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))
def _r2(s): import random; return random.Random(s)
def klappe(L, q): bpy.data.objects[L['klappe']].rotation_euler = (0, 0, -2.0 * q)
NAMEN = ('NOAH', 'MIRA', 'TOM', 'JUNE', 'OTTO', 'IVY', 'FINN', 'ADA')
def lichtsammler(name='sammler', gr=1.0, h=.08, namen=NAMEN):
    """dürr, vorgebeugt, Rindenhaut, glatte weiße Maske; Laternen hängen am Geweih -> haengen(s, T)"""
    Y, Z0 = -.95, 8.55; b = mensch(schulter=1.95, brust=.95, arm=1.38, bauch=.5, mager=.42, hals=.6); b['form'] += [('kopf', (0, Y + .35, Z0 + .55), (0, Y - .02, Z0 + .6), .66, .60), ('hals', (0, .3, 8.0), (0, Y + .3, Z0 + .2), .55, .44), ('kiefer', (.50, Y + .05, Z0 + .12), (.34, Y - .50, Z0 - .40), .15, .14), ('kiefer', (.30, Y - .48, Z0 - .40), (.08, Y - .80, Z0 - .42), .15, .13), ('kiefer', (0, Y - .2, Z0 - .28), (0, Y - .62, Z0 - .38), .20, .15), ('brust', (.5, .5, 7.8), (1.5, .4, 8.0), .5, .4)] + [('oberarmL', (2.0, .3, 8.0), (2.35 + .15 * i, .5 + .3 * i, 8.7 + .1 * i), .16, .02) for i in range(3)]
    s = Bestie(name, b, hautmonster('rindenhaut', '#05070a', '#3a4650', None, rau=.42, beule=1.8, lack=.45, faser=(6, 6, .55)), h, gr); kst = stoff('geweih', '#6b5236', '#241a10', rau=.6, skala=2, streck=(1, 1, .4), beule=.7, bskala=9); ms = stoff('maskeweiss', '#e9e4d8', '#a89c86', rau=.35, skala=1.6, menge=.6, beule=.25, bskala=6, lack=.4); dk = stoff('hoehle', '#030203', rau=1); gl = leuchte('sammlerauge', '#ffc860', 45); y0 = Y - .50; z0 = Z0 + .72
    N = Netz('maske'); F = [('m', (0, Y - .20, Z0 + 1.42), (0, Y - .34, Z0 + .95), .52, .60), ('m', (.10, Y - .72, Z0 + 1.02), (.62, Y - .38, Z0 + 1.20), .17, .13), ('m', (.56, Y - .42, Z0 + .42), (.30, Y - .72, Z0 + .22), .19, .15), ('m', (.60, Y - .24, Z0 + 1.1), (.60, Y - .30, Z0 + .45), .16, .17), ('m', (0, Y - .74, Z0 + .92), (0, Y - .94, Z0 + .30), .15, .13), ('m', (.10, Y - .70, Z0 + .25), (.06, Y - .84, Z0 - .02), .19, .12), ('m', (0, Y - .50, Z0 + .80), (0, Y - .62, Z0 + .3), .34, .30)]; F += [(q, (-a[0], *a[1:]), (-c[0], *c[1:]), u, v) for q, a, c, u, v in F if a[0] or c[0]]; P_, Fa = giess(F, .04, .10); N.add((P_, [tuple(q) for q in Fa]), ms)
    [N.add(kugel(.25, .22, .30, 18), dk, (v * .34, Y - .55, Z0 + .74), (0, v * .35, 0)) for v in (-1, 1)]; [N.add(kugel(.075, .06, .085, 12), gl, (v * .33, Y - .77, Z0 + .72)) for v in (-1, 1)]
    from mathutils.bvhtree import BVHTree; bv = BVHTree.FromPolygons([tuple(q) for q in P_], [tuple(int(i) for i in q) for q in Fa]); ri = stoff('maskenriss', '#120c08', rau=1)
    for L in ([(-.40, 1.75), (-.30, 1.55), (-.36, 1.40), (-.22, 1.22), (-.27, 1.05)], [(-.30, 1.55), (-.12, 1.44), (-.08, 1.28)], [(-.40, .50), (-.33, .36), (-.38, .22)], [(.12, 1.9), (.18, 1.66), (.08, 1.52), (.16, 1.34)], [(.46, .52), (.38, .40), (.44, .28), (.36, .16)]):
        X = [(lerp(a[0], b_[0], j / 4) + .012 * math.sin(j * 9 + a[1] * 30), lerp(a[1], b_[1], j / 4)) for a, b_ in zip(L, L[1:]) for j in range(4)] + [L[-1]]; Q = [bv.ray_cast(Vector((x, Y - 4, Z0 + z)), Vector((0, 1, 0)))[0] for x, z in X]; Q = [tuple(q + Vector((0, .006, 0))) for q in Q if q]; len(Q) > 2 and N.add(rohr(Q, [.022 * (1 - .75 * i / len(Q)) for i in range(len(Q))], 6), ri)
    N.add(kugel(.42, .22, .22, 16), dk, (0, Y - .52, Z0 - .12)); gebiss(N, knochenst('#d8cfb8', 'sammlerzahn'), Y - .40, Z0 - .12, .34, .46, 11, .30); s.haken = []; yy, z = Y + .1, Z0 + .35
    for v in (-1, 1):
        A = [(v * .40, yy + .1, z + 1.0), (v * 1.3, yy + .7, z + 2.1), (v * 2.7, yy + .8, z + 2.7), (v * 4.1, yy + .3, z + 3.0), (v * 5.0, yy - .4, z + 4.1)]; horn(A, .30, kst, N)
        Z_ = [([(v * 1.25, yy + .65, z + 2.0), (v * 1.2, yy + .4, z + 3.4), (v * 1.7, yy + .1, z + 4.6)], .18), ([(v * 2.5, yy + .8, z + 2.6), (v * 2.7, yy + .4, z + 3.9), (v * 3.2, yy + .1, z + 5.0)], .17), ([(v * 1.6, yy + .7, z + 2.2), (v * 1.9, yy - .5, z + 2.0), (v * 2.3, yy - 1.5, z + 2.5)], .15), ([(v * 3.5, yy + .5, z + 2.9), (v * 3.9, yy - .6, z + 2.7), (v * 4.4, yy - 1.5, z + 3.1)], .14)]; [horn(w, r, kst, N) for w, r in Z_]
        s.haken += [(v * 2.7, yy + .8, z + 2.5), (v * 4.1, yy + .3, z + 2.8), (v * 2.2, yy - 1.3, z + 2.3), (v * 4.25, yy - 1.3, z + 2.9)]
    s.teil('kopf', N, 60); N = Netz('unter'); gebiss(N, knochenst('#d8cfb8', 'sammlerzahn'), Y - .34, Z0 - .30, .30, .44, 11, .26, -1); s.teil('kiefer', N)
    s.lat = [laterne(f'{name}lat{i}', n, gr=.62 * gr) for i, n in enumerate(namen)]; s.tuecher = [Tuch(s.g['brust'], P, l, '#28303c', wehen=.35, breiter=br, aus=o) for P, l, br, o in (([(-1.7, .75, 8.15), (1.7, .75, 8.15)], 7.2, 1.5, (0, 1)), ([(.75, -.62, 5.2), (-.75, -.62, 5.2)], 3.6, 1.3, (0, -1)), ([(1.75, .55, 8.1), (1.95, -.45, 8.0)], 5.4, 1.4, (1, 0)), ([(-1.95, -.45, 8.0), (-1.75, .55, 8.1)], 5.4, 1.4, (-1, 0)))]
    s.gruppe = punkt(name + 'lg'); [setattr(o, 'parent', s.gruppe) for o in s.lat]; return s
def haengen(s, T=0.0, st=1.0):
    """Laternen hängen senkrecht an den Geweihspitzen und schwingen; Umhang weht"""
    for i, (o, p) in enumerate(zip(s.lat, s.haken)): o.location = s.ort('kopf', p); o.rotation_euler = (.13 * st * math.sin(T * 2.3 + i * 1.3), .16 * st * math.sin(T * 1.9 + i * 2.1), s.w.rotation_euler[2] + .25 * math.sin(T * .8 + i))
    [t.wehe(T, .4 * st) for t in s.tuecher]
if __name__ == '__main__':
    leer(); himmel('tiefblau', .3); rechnen(400, 711, 3); bpy.context.scene.cycles.use_light_tree = False; N = Netz('b'); N.k(stoff('bod', '#2a2c34', rau=.8), 200, 200, 1, 0, 0, -.5); N.fertig(); sonne(4, '#ffe0b8', (-8, -9, 9), 1); sonne(3, '#6aa0ff', (9, 6, 6), 2); s = lichtsammler(); w = {'kiefer': (float(sys.argv[2]), 0, 0), 'brust': (.2, 0, 0), 'hals': (.15, 0, 0), 'oberarmL': (-.3, -.35, 0), 'oberarmR': (-.1, .35, 0), 'unterarmL': (-.7, 0, 0), 'unterarmR': (-.4, 0, 0)}; s.pose(0, 0, 0, .2, 0, w); haengen(s, 1.0)
    if sys.argv[3] == 'g': kamera((0, -19, 3.5), (0, 0, 7.6), 62)
    else: kamera((1.0, -7.4, 8.2), (0, 0, 9.6), 48)
    bild(sys.argv[1])
