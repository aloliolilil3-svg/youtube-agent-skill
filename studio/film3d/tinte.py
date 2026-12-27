"""Der Tintenmann (Film 510) und seine Stadt: riesiger dünner Mann aus nasser Tinte, Kopf und Kragen aus leerem Papier, Riesenfeder, Buch mit Maul, nächtliche Straße mit Hausnummern."""
from kern import *
from natur import *
from bauten import *
from sachen import *
from figur import tuch
import random as _r
SPR = os.environ.get('SPR', 'en')
def L(en, de): return de if SPR == 'de' else en
def tinte(): return stoff('tinte', '#141a3c', '#070a1c', rau=.16, skala=.8, menge=.7, lack=1.0, glanz=.8, beule=.10, bskala=2.2)
def papier(): return stoff('blattpapier', '#f6ecd2', '#e6d6b0', rau=.85, skala=2.0, menge=.5, licht=.03)
def ziehe(o, von, nach):
    """Teil, das nach -Z zeigt, von einem Punkt zum anderen richten (Koordinaten des Eltern-Teils)"""
    o.location = von; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (Vector(nach) - Vector(von)).to_track_quat('-Z', 'Y')
class Seite:
    """Fläche, deren Bild gewechselt werden kann"""
    def __init__(s, name, b, h, bild, eltern=None, pos=(0, 0, 0), licht=.06):
        s.m = bildstoff('s_' + name, bild, .85, licht); s.o = tafelbild(name, b, h, s.m, eltern, pos); s.t = s.m.node_tree.nodes['bild']
    def bild(s, p):
        if bpy.path.abspath(s.t.image.filepath) != p: s.t.image = bpy.data.images.load(p, check_existing=True)
def blatt_(text='', gr=560, tinte='#0c1030', br=780, ho=900, farbe='#f6ecd2', fleck=0, rot=0):
    """Papierbild mit Tintenschrift; fleck = Tintenflecken 0..1 (Gesicht läuft aus)"""
    z = text if isinstance(text, (list, tuple)) else [text] if text else []; n = 'g_' + ''.join(c if c.isalnum() else str(ord(c)) for c in '|'.join(z)) + f'_{gr}_{br}_{ho}_{int(fleck * 10)}_{tinte[1:]}_{farbe[1:]}'; p = f'{AB}/{n}.png'
    if os.path.exists(p): return p
    papierbild(n, z, farbe=farbe, tinte=tinte, gr=gr, br=br, ho=ho)
    im = Image.open(p).convert('RGB'); d = ImageDraw.Draw(im); R = _r.Random(3); c = tuple(int(tinte[i:i + 2], 16) for i in (1, 3, 5))
    if z:  # frische Tinte läuft in dünnen Tropfen nach unten
        a = np.array(im.convert('L')) < 90; X = [x for x in range(20, br - 20, 9) if a[:, x].any()]
        for x in R.sample(X, min(len(X), 3 + len(X) // 14)): y = int(np.where(a[:, x])[0].max()); l = R.randint(int(ho * .03), int(ho * .13)); w = R.randint(3, 6); d.line((x, y - 4, x, y + l), fill=c, width=w); d.ellipse((x - w, y + l - w, x + w, y + l + w * 1.6), fill=c)
    if fleck:
        for _ in range(int(46 * fleck)): x, y, q = R.gauss(br / 2, br * .24), R.gauss(ho * .45, ho * .24), R.uniform(10, 95) * (.4 + fleck * .7); d.ellipse((x - q, y - q * R.uniform(.7, 1.1), x + q, y + q), fill=c); w = q * .16; l = R.uniform(.5, 3) * q; d.rounded_rectangle((x - w, y, x + w, y + q + l), int(w), fill=c)
    im.save(p); return p
class Tintenmann:
    """Höhe etwa 10,4 (mit Hut 12). Blick -Y. arm(v, punkt) greift einen Punkt der Welt (v=1 bildrechts)."""
    HU, NA, OB, UN = 4.7, 3.25, 2.55, 2.55
    def __init__(s, gr=1.0):
        t = tinte(); p = papier(); s.gr = gr; s.w = punkt('tmann'); s.w.scale = (gr,) * 3; s.rock = punkt('trock', s.w, (0, 0, s.HU)); s.beine = punkt('tbeine', s.w, (0, 0, s.HU)); N = Netz('trock'); n = 72; Pr = [(0, .35), (.62, .33), (.80, 0), (.86, -.9), (1.02, -2.0), (1.28, -3.1), (1.55, -3.9), (1.42, -4.0), (0, -3.4)]; N.add(dreh(Pr, n), t); q = N.P[0]; a = np.arctan2(q[:, 1], q[:, 0]); k = np.clip((-q[:, 2] - 1.0) / 2.9, 0, 1); f = 1 + .075 * k * np.cos(a * 11) + .03 * k * np.cos(a * 5 + 1); q[:, 0] *= f; q[:, 1] *= f * .78; q[:, 2] -= .42 * k ** 6 * np.maximum(0, np.cos(a * 11)) ** 1.4 * (1 + .6 * np.cos(a * 3)); N.fertig(s.rock, winkel=80)
        N = Netz('tbeine'); [N.k(t, .52, .52, 4.2, v * .42, 0, -2.2, .16, seg=4) for v in (-1, 1)]; N.fertig(s.beine); s.schuhe = punkt('tschuhe', s.w); N = Netz('tschuhe'); [N.add(rohr([(v * .52, .35, .24), (v * .56, -.5, .24), (v * .62, -1.35, .2), (v * .64, -1.75, .42), (v * .62, -1.72, .72)], [.26, .34, .24, .13, .04], 14, True, .8), t) for v in (-1, 1)]; N.fertig(s.schuhe)
        s.rumpf = punkt('trumpf', s.w, (0, 0, s.HU)); N = Netz('trumpf'); N.add(dreh([(0, -.1), (.80, -.05), (.74, .7), (.86, 1.6), (1.12, 2.5), (1.16, 2.8), (.92, 3.05), (.4, 3.2), (0, 3.2)], 48), t); q = N.P[0]; q[:, 1] *= .66; [N.add(kugel(.10, .06, .10, 14), p, (0, -.56 - .07 * i, .5 + .52 * i)) for i in range(4)]; N.fertig(s.rumpf)
        N = Netz('kragen'); R = _r.Random(5)  # Halskrause aus Buchseiten
        for r, z, n, k in ((.98, 3.06, 17, .30), (.80, 3.24, 14, .62)):
            for i in range(n): a = TAU * i / n + R.uniform(-.05, .05); N.add(kasten(.50, .95, .03, .01, 2), p, (r * .72 * math.cos(a), r * .58 * math.sin(a), z), dr(0, 0, a - PI / 2) @ dr(k + R.uniform(-.12, .12), R.uniform(-.2, .2), 0))
        N.fertig(s.rumpf); s.kopf = punkt('tkopf', s.rumpf, (0, -.05, s.NA)); N = Netz('tkopf'); N.k(p, 1.55, 1.4, 1.8, 0, 0, 1.05, .22, seg=6); N.k(t, .5, .5, .5, 0, 0, .1, .1); N.fertig(s.kopf); s.ges = Seite('tges', 1.34, 1.55, blatt_(''), s.kopf, (0, -.712, 1.05), .10)
        s.hut = punkt('thut', s.kopf, (0, 0, 1.92)); N = Netz('thut'); N.add(walze(1.32, .12, 44, rk=.05), t, (0, 0, .02)); q = N.P[0]; q[:, 2] += .10 * (q[:, 0] / 1.3) ** 2; N.add(rohr([(0, 0, 0), (.02, 0, .55), (.06, 0, 1.1), (.20, 0, 1.6), (.46, .02, 2.0)], [.80, .74, .70, .66, .60], 30), t); N.add(dreh([(.815, .10), (.80, .10), (.775, .42), (.79, .42)], 36), tuch('#b8283a', 'glatt')); N.add(rohr([(.72, -.1, .2), (1.0, -.15, .9), (1.12, -.1, 1.7), (.95, 0, 2.35)], [.03, .16, .20, .02], 12, True, .16, (0, 1, 0)), p); N.fertig(s.hut)
        s.arme = {}
        for v in (-1, 1):
            a, b = punkt('tarm', s.rumpf, (v * 1.0, 0, 2.62)), punkt('tunter', s.rumpf); N = Netz('tarm'); N.add(rohr([(0, 0, .1), (0, 0, -1.2), (0, 0, -s.OB)], [.40, .31, .27], 18), t); N.add(kugel(.42, .38, .40, 20), t); N.fertig(a); N = Netz('tunter'); N.add(rohr([(0, 0, .05), (0, 0, -1.2), (0, 0, -s.UN + .45)], [.27, .30, .44], 18), t); N.add(dreh([(.30, 0), (.52, .06), (.50, .26), (.28, .3)], 24), p, (0, 0, -s.UN + .22)); N.k(p, .50, .62, .52, 0, 0, -s.UN - .10, .13, seg=4); [N.add(rohr([(x, -.05, -s.UN - .25), (x * 1.15, -.10, -s.UN - .62), (x * 1.1, -.20, -s.UN - .95)], [.085, .08, .035], 10), p) for x in (-.18, 0, .18)]; N.add(rohr([(-v * .22, -.1, -s.UN + .0), (-v * .42, -.2, -s.UN - .3), (-v * .40, -.3, -s.UN - .52)], [.09, .085, .04], 10), p); N.fertig(b); s.arme[v] = (a, b)
        N = Netz('pfuetze'); N.add(kugel(2.2, 1.7, .05, 40), t); q = N.P[0]; a = np.arctan2(q[:, 1], q[:, 0]); f = 1 + .13 * np.cos(a * 5 + 1) + .08 * np.cos(a * 9); q[:, 0] *= f; q[:, 1] *= f; s.pf = punkt('tpf', s.w, (0, -.1, .02)); N.fertig(s.pf); s.tr = []
        for i in range(6): o = punkt('ttr', s.w); Netz('ttr').add(dreh([(0, -.09), (.075, -.05), (.085, .02), (.04, .13), (0, .26)], 12), t).fertig(o); s.tr.append(o)
    def pose(s, x=0, y=0, z=0, dreh=0.0, beuge=0.0, kopf=(0, 0, 0), T=0.0, gesicht=None, sitz=0.0, hut=(0, 0, 0), kipp=0.0, atem=1.0, gr=None):
        """beuge = Rumpf nach vorn; kopf = (nicken, drehen, neigen); sitz 0..1 = Beine nach vorn, Hüfte auf 2.3"""
        g = gr or s.gr; s.w.scale = (g,) * 3; s.w.location = (x, y, z - sitz * 2.3 * g); s.w.rotation_euler = (0, kipp, dreh); s.rumpf.rotation_euler = (beuge + .012 * math.sin(T * 1.9) * atem, .012 * math.sin(T * 1.3) * atem, 0); s.kopf.rotation_euler = (kopf[0], kopf[2] + .02 * math.sin(T * 1.6) * atem, kopf[1]); s.hut.rotation_euler = hut; s.beine.rotation_euler = (-.98 * sitz, 0, 0); s.rock.rotation_euler = (-.85 * sitz, 0, 0); s.rock.scale = (1, 1, 1 - .30 * sitz); s.schuhe.location = (0, -3.4 * sitz, 2.3 * sitz)
        for i, o in enumerate(s.tr): u = (T * .8 + i * .37) % 1; a = i * 2.4 + int(T * .8 + i * .37) * 1.7; o.location = (1.25 * math.cos(a), .95 * math.sin(a), max(.05, 1.0 - 1.0 * u * u) + 2.3 * sitz * 0); o.scale = (min(1, u * 5) if u < .97 else .01,) * 3
        if gesicht: s.ges.bild(gesicht)
        s.M = Matrix.Translation(s.w.location) @ Euler(s.w.rotation_euler).to_matrix().to_4x4() @ Matrix.Scale(g, 4) @ Matrix.Translation((0, 0, s.HU)) @ Euler(s.rumpf.rotation_euler).to_matrix().to_4x4(); [s.arm(v, None) for v in (-1, 1)]
    def welt(s, p): return s.M @ Vector(p)
    def arm(s, v, ziel, ell=None):
        """Hand zum Punkt der Welt; None = hängt; ell = Richtung des Ellbogens (Rumpf-Koordinaten)"""
        S = Vector((v * 1.0, 0, 2.62)); Z = s.M.inverted() @ Vector(ziel) if ziel is not None else S + Vector((v * .55, -.25, -4.7)); d = Z - S; Lg = min(d.length, s.OB + s.UN - .02); Lg = max(Lg, .6); e = d.normalized(); k = Vector(ell or (v * .9, .35, -.55)); k = (k - e * k.dot(e)); k = k.normalized() if k.length > 1e-3 else Vector((v, 0, 0)); a = (s.OB ** 2 - s.UN ** 2 + Lg ** 2) / (2 * Lg); h = math.sqrt(max(0, s.OB ** 2 - a * a)); E = S + e * a + k * h; ziehe(s.arme[v][0], S, E); ziehe(s.arme[v][1], E, S + e * Lg)
class Feder:
    """Riesenfeder: Ursprung = Spitze; zeigt mit dem Kiel nach oben"""
    def __init__(s, gr=1.0):
        s.w = punkt('feder'); s.w.scale = (gr,) * 3; N = Netz('feder'); w = stoff('federweiss', '#fbf6ea', '#d8d0f0', rau=.8, skala=1.5, menge=.5); N.add(rohr([(0, 0, .35), (0, 0, 1.4), (.10, 0, 3.0), (.36, 0, 4.6)], [.055, .07, .05, .015], 10), stoff('kiel', '#e8d8a8', rau=.4)); N.add(dreh([(0, 0), (.05, .16), (.11, .42), (.06, .5), (0, .5)], 12), gold()); N.add(dreh([(0, -.02), (.035, .05), (.06, .16), (0, .17)], 10), tinte()); n = 26; P = []; F = []
        for i in range(n + 1): u = i / n; z = 1.15 + 3.75 * u; m = .10 * ((z - 1.4) / 1.6) if z < 3 else .10 + .26 * (z - 3) / 1.6; b = .62 * math.sin(PI * min(1, .12 + .88 * u)) ** .6 * (1 - .25 * u); P += [(m - b * (1 + .06 * (i % 3 == 0)), -.05 * u, z + .30 * b), (m, 0, z), (m + b * .75 * (1 - .07 * (i % 4 == 1)), -.05 * u, z + .30 * b)]
        for i in range(n): F += [(3 * i, 3 * i + 1, 3 * i + 4, 3 * i + 3), (3 * i + 1, 3 * i + 2, 3 * i + 5, 3 * i + 4)]
        N.add((np.array(P), F), w); o = N.fertig(s.w, gewicht=False); q = o.modifiers.new('d', 'SOLIDIFY'); q.thickness = .03
    def pose(s, spitze, neig=(.35, .45, 0), gr=None):
        s.w.location = spitze; s.w.rotation_euler = neig; (setattr(s.w, 'scale', (gr,) * 3) if gr else None); g = s.w.scale[0]; return Vector(spitze) + Euler(neig).to_matrix() @ Vector((0, 0, .95 * g))
class Buch:
    """Aufgeschlagenes Riesenbuch, schaut nach -Y; auf 1 = flach offen, 0 = zu; maul: Zähne aus Papier und rote Lesezeichen-Zunge"""
    B, H = 1.7, 2.3
    def __init__(s, gr=1.0):
        s.w = punkt('buch'); s.w.scale = (gr,) * 3; ei = stoff('einband', '#6a1830', '#3f0c1c', rau=.45, skala=2, menge=.7, beule=.35, bart='voronoi', bskala=16, lack=.25); p = stoff('blaetter', '#f2e6c6', '#d6c496', rau=.9, skala=5, streck=(6, 6, .2), menge=.8, licht=.10); g = gold(); s.h = {}; s.s = {}; s.z = []; N = Netz('ruecken'); N.k(ei, .5, .3, s.H + .22, 0, .20, 0, .1); [N.k(g, .54, .34, .09, 0, .20, z, .03) for z in (-.8, 0, .8)]; N.fertig(s.w)
        for v in (-1, 1):
            h = s.h[v] = punkt('halb', s.w); N = Netz('halb'); N.k(ei, s.B + .16, .14, s.H + .24, v * (s.B / 2 + .10), .22, 0, .06); N.k(p, s.B, .30, s.H, v * (s.B / 2 + .02), .02, 0, .05); [N.k(g, .34, .20, .34, v * (s.B + .04), .22, u * (s.H / 2 - .02), .08) for u in (-1, 1)]; N.fertig(h); s.s[v] = Seite('bs%d' % v, s.B - .06, s.H - .08, blatt_('', br=900, ho=1200), h, (v * (s.B / 2 + .02), -.136, 0), .03)
            Z = punkt('zaehne', h); N = Netz('zaehne'); m = 6; um = np.array([[0, 1, 0], [0, 0, 1.0], [1, 0, 0]]); [N.add(prisma([(-.21, .05), (0, -.95 + .22 * (i % 2)), (.21, .05)], .07), stoff('zahn', '#fff8e6', rau=.5, licht=.25), (v * (s.B - .02), -.12, -s.H / 2 + .2 + (s.H - .4) * i / (m - 1)), um, glatt=False) for i in range(m)]; N.fertig(Z); s.z.append(Z)
        s.zunge = punkt('bzunge', s.w); N = Netz('bzunge'); N.add(rohr([(0, .1, 0), (.12, -.8, 0), (-.05, -1.5, 0), (.25, -2.1, 0), (.75, -2.50, 0), (1.25, -2.75, 0)], [.42, .44, .42, .40, .33, .20], 18, True, .20, (1, 0, 0)), stoff('bzunge', '#e02a48', '#a81030', rau=.35, lack=.6, haut=.15)); N.fertig(s.zunge); s.maul(False)
    def maul(s, an, zunge=True): [zeig_(z, an) for z in s.z]; zeig_(s.zunge, an and zunge); s.mund = an
    def pose(s, pos, rot=(0, 0, 0), auf=1.0, gr=None, li=None, re=None):
        s.w.location = pos; s.w.rotation_euler = rot; w = (1 - auf) * PI / 2; s.h[-1].rotation_euler = (0, 0, w); s.h[1].rotation_euler = (0, 0, -w); (setattr(s.w, 'scale', (gr,) * 3) if gr else None); [s.s[v].bild(b) for v, b in ((-1, li), (1, re)) if b]
def zeig_(o, an):
    for q in [o] + list(o.children_recursive): q.scale = q.scale if q is not o else ((1,) * 3 if an else (.0001,) * 3)
def seite_(z='', gr=300, **k): return blatt_(z, gr, br=900, ho=1200, **k)
def rachen(): return blatt_('', br=900, ho=1200, farbe='#4a0c1c')
def nummer(W, n, x, z=3.5, y=-.22):
    """Hausnummer-Schild am Haus"""
    N = Netz('nr'); N.k(stoff('emailrand', '#fdf6e4', rau=.25, lack=.7), 1.62, .14, 1.62, x, y, z, .16); N.k(stoff('emailblau', '#1f4fb8', rau=.2, lack=.8, licht=.25), 1.42, .16, 1.42, x, y - .02, z, .12); N.fertig(W); schrift(str(n), 1.35, stoff('nrweiss', '#ffffff', rau=.4, licht=.7), (x, y - .12, z - .02), eltern=W, dicke=.03, font='fett')
FARB = {5: ('#c88a5a', '#4a3a5a'), 6: ('#5a9a9a', '#8a3a3a'), 7: ('#d8a24a', '#6a2a3a'), 8: ('#b86a7a', '#2f4a6a'), 9: ('#7a8ac0', '#7a4a2a')}
def strasse_haus(n, x, y=7.0, nacht=True, dreh=0.0):
    c, d = FARB[n]; W = haus(x, y, 8.2, 6.5, 6.0 + .5 * (n % 2), 4.4, c, d, dreh=dreh, fensterl=[(-2.4, 3.2, 1.7, 2.3), (2.6, 5.0 if n % 2 else 4.9, 1.5, 1.5)], tuerx=.35, tuerc=('#2a5a7a', '#8a2f3a', '#2a6a4a')[n % 3], licht='#ffc060' if nacht else None); nummer(W, n, 2.75, 3.0); W.name = 'haus%d' % n; return W
def nass(c='#5f6c86'):
    s = stein(c); P = next(q for q in s.node_tree.nodes if q.type == 'BSDF_PRINCIPLED'); P.inputs['Coat Weight'].default_value = .75; P.inputs['Coat Roughness'].default_value = .10; P.inputs['Roughness'].default_value = .55; return s
def nachtlicht(k=1.0):
    himmel('nacht', 1.35 * k); sonne(1.9 * k, '#8fd0ff', (7, -7, 11), 4); flaechenlicht((-6, -16, 12), (0, 1, 4), 8, 4300 * k, '#ffd6a0'); flaechenlicht((10, -9, 10), (0, 1, 4), 5, 1700 * k, '#6ad8f0'); flaechenlicht((0, 5.5, 13), (0, -1, 5), 6, 1500 * k, '#7ab0ff')
def strasse(nacht=True):
    """Häuserzeile 5–9 quer zur Kamera; Haus 7 steht in der Mitte (x 0) und kann verschwinden"""
    if nacht: nachtlicht()
    else: himmel('abend', 1.0); sonne(4.6, '#ffd2a0', (-7, -8, 7)); flaechenlicht((8, -14, 9), (0, 1, 4), 6, 900, '#ffd8e8')
    nass(); pflaster(-17, 17, -15, 6.6, .62, '#5f6c86'); N = Netz('grund'); N.k(stoff('grund', '#2c3440', rau=.9), 160, 120, .3, 0, 20, -.42, 0); N.fertig(); D = {'h%d' % n: strasse_haus(n, (n - 7) * 9.1, 7.0 + .5 * (n % 2), nacht) for n in (5, 6, 7, 8, 9)}
    for i, (x, c, d) in enumerate(((-23, '#4a6a7a', '#3a2a4a'), (-13.5, '#8a6a5a', '#2a3a5a'), (-4.5, '#5a7a8a', '#5a2a3a'), (4.8, '#8a7a5a', '#3a3a5a'), (14, '#6a5a8a', '#4a3a2a'), (23.5, '#5a8a7a', '#3a2a3a'))): haus(x, 19, 8.5, 6, 7.5 + 1.3 * (i % 3), 5, c, d, fensterl=[(-2.2, 3.4, 1.6, 2.2), (2.2, 3.4, 1.6, 2.2), (-2.2, 6.4, 1.6, 1.8)], licht='#ffb850' if nacht else None)
    [laterne(x, 3.6, 7.0, nacht, 520) for x in (-4.6, 4.6)]; N = Netz('luecke'); N.k(stein('#a09688'), 2.5, .9, .22, .35, 6.6, .06, .05); N.k(stoff('erdloch', '#2a2420', '#171310', rau=1, skala=1.5, beule=.7, bskala=5), 8.4, 6.5, .1, 0, 10.4, -.02, .03); D['luecke'] = N.fertig(); return D
def flur(art='nacht', wand='#4a8a90'):
    """Hausflur mit offener Türöffnung (3.2 breit, 6.2 hoch) in der Rückwand y 4; draußen die nächtliche Straße. D['tuer'] = Türblatt (auf: rotation z)"""
    (himmel('nacht', 1.3), sonne(1.7, '#8fd0ff', (5, 12, 10), 4), flaechenlicht((0, 13, 11), (0, 5, 4), 5, 2600, '#7ad0f0')) if art == 'nacht' else (himmel('abend', 1.5), sonne(5.0, '#ffb090', (4, 12, 6), 3), flaechenlicht((0, 13, 11), (0, 5, 4), 5, 2600, '#ffb0c0')); flaechenlicht((-2, -7, 8), (0, 3, 3), 6, 1700, '#ffdcae'); flaechenlicht((5, -4, 7), (0, 3, 3), 3, 380, '#ffc890'); dielen(-7, 7, -10, 4.0, '#8a5430'); nass(); pflaster(-10, 10, 4.3, 14, .62, '#5f6c86'); haus(-6.5, 20, 9, 6, 7, 4.6, '#5a7a8a', '#5a2a3a', fensterl=[(2.2, 3.4, 1.6, 2.2), (-2.2, 3.4, 1.6, 2.2)], licht='#ffb850'); haus(5.5, 21, 9, 6, 8, 4.6, '#8a6a5a', '#2a3a5a', fensterl=[(-2.2, 3.4, 1.6, 2.2), (-2.2, 6.4, 1.6, 1.8)], licht='#ffb850')
    N = Netz('flurwand'); w = stoff('fw' + wand, wand, klar(wand, .8), rau=.9, skala=1.0, menge=.6, beule=.25, bskala=9); b, h, H = 3.4, 6.4, 15; [N.k(w, 7 - b / 2, .4, H, v * (7 + b / 2) / 2, 4.2, H / 2, 0) for v in (-1, 1)]; N.k(w, b, .4, H - h, 0, 4.2, (H + h) / 2, 0); [N.k(w, .3, 14, H, v * 7.1, -2.8, H / 2, 0) for v in (-1, 1)]; hz, hx, hy = holz('#f2e8d4'), holz('#f2e8d4', 'x'), holz('#f2e8d4', 'y'); [N.k(hz, .42, .6, h + .1, v * (b / 2 + .15), 4.1, h / 2, .05) for v in (-1, 1)]; N.k(hx, b + 1.0, .7, .46, 0, 4.1, h + .2, .06); [N.k(hx, 7 - b / 2 - .4, .16, .6, v * (7 + b / 2 + .3) / 2, 3.95, .3, .04) for v in (-1, 1)]; N.fertig(None, gewicht=False)
    N = Netz('laeufer'); N.k(tuch('#a83a4a', 'strick'), 3.4, 8.5, .08, 0, -1.2, .04, .03); [N.k(tuch('#f0d090', 'strick'), .2, 8.4, .1, v * 1.45, -1.2, .045, .02) for v in (-1, 1)]; N.fertig(); T = punkt('tuerblatt', None, (-b / 2 + .06, 4.1, 0)); N = Netz('tuerblatt'); n = 6; [N.k(holz('#8a2f3a'), b / n - .02, .2, h - .06, b / n * (i + .5) - .04, 0, h / 2, .03) for i in range(n)]; [N.k(holz('#8a2f3a', 'x'), b - .5, .12, .4, b / 2 - .06, -.14, z, .04) for z in (.8, 3.2, 5.5)]; N.add(kugel(.17, .17, .17, 18), gold(), (b - .5, -.3, 2.9)); N.fertig(T); return dict(tuer=T)
