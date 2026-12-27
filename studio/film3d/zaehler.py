"""Der Zähler (Film 530) und sein Platz: Riese unter einer Flickendecke aus Porträts, hält sich mit hölzernen Händen das Gesicht zu und zählt mit leuchtenden Strichen; Vollmond-Platz mit Brunnen."""
import sys, random as _r
from tinte import *
MOND = '#dff6ff'
def leucht(c='#a8ffe0', k=3.0): return leuchte('lz' + c + str(k), c, k)
FL = ('#3f6a5a', '#5a3f7a', '#2f5a8a', '#8a4a5a', '#7a6a3a', '#3a7a7a', '#6a4a3a', '#4a5aa0')
def flaeche(f, a0, a1, z0, z1, n=6, dick=.05):
    """Stück der Deckenfläche f(a, z) -> Radius, als dünner Flicken"""
    P = []; F = []; m = n + 1
    for d in (0, dick):
        for i in range(m):
            for j in range(m): a = lerp(a0, a1, i / n); z = lerp(z0, z1, j / n); rand = min(i, n - i, j, n - j) == 0; r = f(a, z) + (d if not rand else d * .35); P.append((r * math.sin(a), -r * .86 * math.cos(a), z))
    for i in range(n):
        for j in range(n): q = m * m + i * m + j; F.append((q, q + m, q + m + 1, q + 1))
    return np.array(P), F
def portrait(name, wer):
    """Stoffbild mit freundlichem Klötzchen-Gesicht (haut, haar, frech)"""
    haut, haar, bg = wer; im = Image.new('RGB', (420, 420), bg); d = ImageDraw.Draw(im); [d.line((0, y, 420, y), fill=klar(bg, .94), width=2) for y in range(0, 420, 9)]; d.rounded_rectangle((110, 120, 310, 330), 26, fill=haut); d.rounded_rectangle((96, 84, 324, 172), 34, fill=haar); [d.rounded_rectangle((x, 150, x + 34, 250), 14, fill=haar) for x in (96, 290)]
    for x in (165, 255): d.ellipse((x - 17, 212, x + 17, 250), fill='#ffffff'); d.ellipse((x - 9, 220, x + 9, 244), fill='#241a22')
    d.arc((180, 262, 240, 306), 200, 340, fill='#7a3a3a', width=7); [d.line((x, 14, x + 20, 14), fill='#ffe9b0', width=6) or d.line((x, 406, x + 20, 406), fill='#ffe9b0', width=6) or d.line((14, x, 14, x + 20), fill='#ffe9b0', width=6) or d.line((406, x, 406, x + 20), fill='#ffe9b0', width=6) for x in range(20, 400, 40)]
    p = f'{AB}/pt_{name}.png'; im.save(p); return p
KIND = dict(tom=('#c88a5e', '#1f1718', '#e8a83a'), a=('#f2c8a4', '#d8a03a', '#4a8ac0'), b=('#6a4530', '#17100e', '#d85a6a'), c=('#f0c4a0', '#8a3a1e', '#5aa07a'), d=('#d8a078', '#4a2a1a', '#9a6ac0'))
class Zaehler:
    """Höhe etwa 10.8. pose(…, zu=1) = beide Hände vor dem Gesicht; arm(v, punkt) greift. striche(n) = leuchtende Zählstriche"""
    HU, OB, UN = 5.0, 2.7, 2.7
    def __init__(s, gr=1.0):
        s.gr = gr; s.w = punkt('zaehl'); s.w.scale = (gr,) * 3; s.unten = punkt('zunten', s.w); s.rumpf = punkt('zrumpf', s.w, (0, 0, s.HU)); R = _r.Random(8)
        fu = lambda a, z: (1.52 + .95 * (1 - z / 5.4) ** 1.3) * (1 + .055 * math.cos(a * 9 + 1) * (1 - z / 6)); fo = lambda a, z: lerp(1.50, 1.42, z / 1.6) if z < 1.6 else 1.42 * math.sqrt(max(.03, 1 - ((z - 1.6) / 1.75) ** 2.2)) + .05
        for eltern, f, Z in ((s.unten, fu, np.linspace(.05, 5.25, 6)), (s.rumpf, fo, np.linspace(-.05, 3.05, 4))):
            N = Netz('decke'); m = 11
            for j in range(len(Z) - 1):
                for i in range(m): a = TAU * (i + (.5 if j % 2 else 0)) / m; N.add(flaeche(f, a - PI / m * 1.03, a + PI / m * 1.03, Z[j] - .03, Z[j + 1] + .03, 6, .09), tuch(FL[(i * 3 + j * 5 + R.randrange(3)) % len(FL)], 'strick' if (i + j) % 3 == 0 else 'stoff'))
            N.fertig(eltern, gewicht=False, winkel=70)
        N = Netz('saum'); [N.add(prisma([(-.42, .1), (-.3, -.42), (.05, -.2), (.3, -.5), (.44, .1)], .06), tuch(FL[i % 8]), (2.36 * math.sin(TAU * i / 15), -2.05 * math.cos(TAU * i / 15), .42), dr(0, 0, TAU * i / 15) @ dr(PI / 2 * 0, 0, 0), glatt=False) for i in range(15)]; N.fertig(s.unten)
        s.kopf = punkt('zkopf', s.rumpf, (0, -.1, 3.0)); N = Netz('kapuze'); k = tuch('#3a5a52', 'strick'); n = 28; P = []; F = []
        for d in (1.0, .90):
            for i in range(n + 1):
                for j in range(13): a = lerp(.66, TAU - .66, i / n); h = j / 12; r = 1.32 * math.sin(PI * lerp(.93, .10, h) ** .9) ** .62 * d; P.append((r * math.sin(a), -r * 1.05 * math.cos(a) + .12 + .35 * h * h, .1 + 2.55 * h * (1 if d == 1 else .97)))
        m = 13; g = (n + 1) * m
        for q in (0, 1):
            for i in range(n):
                for j in range(12): b = q * g + i * m + j; F.append((b, b + m, b + m + 1, b + 1) if q == 0 else (b, b + 1, b + m + 1, b + m))
        [F.append((i * m + j, i * m + j + 1, g + i * m + j + 1, g + i * m + j)) for i in (0, n) for j in range(12)]; N.add((np.array(P), F), k); N.add(rohr([(0, .5, 2.5), (.05, .85, 2.95), (.2, 1.25, 2.95), (.3, 1.5, 2.5)], [.45, .34, .20, .05], 16), k); N.fertig(s.kopf, gewicht=False); s.dunkel = punkt('zdunkel', s.kopf); N = Netz('zdunkel'); N.add(kugel(1.08, .8, 1.15, 24), stoff('zdunkel', '#0a1018', rau=1), (0, .28, 1.25)); N.fertig(s.dunkel)
        N = Netz('moos'); mo = stoff('moos', '#7aa83a', '#4a7a2a', rau=1, skala=2, menge=.8, beule=1, bskala=9); [N.add(kugel(.55 * f, .42 * f, .2, 18), mo, (x, y, z)) for x, y, z, f in ((-1.0, .1, 2.70, 1.1), (1.1, .15, 2.62, .9), (-.6, .5, 2.85, .8))]
        for x, y, z, f in ((-1.15, -.1, 2.8, 1.0), (-.85, .05, 2.9, .7), (1.15, 0, 2.72, .85)): N.add(walze(.07 * f, .34 * f, 12), stoff('pilzst', '#f2e6d0', rau=.7), (x, y, z + .15)); N.add(dreh([(0, .24), (.14, .20), (.24, .06), (.25, 0), (0, .02)], 20), stoff('pilzhut', '#e0503a', '#b8301e', rau=.35, lack=.4), (x, y, z + .30 * f), sk=(f, f, f))
        N.fertig(s.rumpf); s.arme = {}; h1 = holz('#b8854e'); h2 = holz('#a06f3c')
        for v in (-1, 1):
            a, b = punkt('zarm', s.rumpf, (v * 1.3, -.1, 2.1)), punkt('zuarm', s.rumpf); N = Netz('zarm'); N.add(rohr([(0, 0, .1), (0, 0, -1.3), (0, 0, -s.OB)], [.46, .40, .36], 18), tuch('#4a5aa0', 'strick')); N.add(kugel(.50, .46, .48, 20), tuch('#4a5aa0', 'strick')); N.fertig(a)
            N = Netz('zuarm'); N.add(rohr([(0, 0, .05), (0, 0, -1.0), (0, 0, -1.75)], [.36, .42, .58], 18), tuch('#8a4a5a', 'strick')); N.add(rohr([(0, 0, -1.2), (0, 0, -s.UN + .1)], [.20, .24], 12), h2); N.fertig(b); H = punkt('zhand', b, (0, 0, -s.UN + .2)); H.scale = (1.28,) * 3; N = Netz('zhand'); N.k(h1, 1.15, .34, 1.05, 0, 0, -.50, .12, seg=4)
            for i, (x, l) in enumerate(((-.42, .92), (-.14, 1.12), (.14, 1.08), (.42, .86))): N.k(h2, .23, .24, l * .56, x * 1.05, 0, -.20 - .86 - l * .28, .07); N.k(h1, .21, .22, l * .50, x * 1.12, -.02, -.20 - .92 - l * .80, .08); N.add(kugel(.10, .13, .10, 12), metall('#6a5a3a'), (x * 1.05, 0, -.20 - .84))
            N.k(h1, .25, .25, .72, -v * .74, -.02, -.20 - .42, .08, dr(0, v * .55, 0)); N.fertig(H); s.arme[v] = (a, b)
        s.st = []
        for i in range(20): q = i % 5; a = (-.62, -.30, .10, .42)[(i // 5) % 4] * 1.0; zz = 1.0 + 1.15 * (i // 5 % 2) + (.0 if i < 10 else 2.2); p = punkt('zstr', s.unten); N = Netz('zstr'); r = fu(a, zz) + .14; N.k(leucht(), .07, .04, .72, 0, 0, 0, .02) if q < 4 else N.k(leucht(), .07, .04, .95, 0, 0, 0, .02, dr(0, 1.05, 0)); aa = a + ((q - 1.5) * .085 if q < 4 else 0); N.fertig(p); p.location = (r * math.sin(aa), -r * .86 * math.cos(aa) - .05, zz); p.rotation_euler = (.12, 0, aa); s.st.append(p)
        s.bilder = {}
        for n_, a, z, el, f in (('tom', .02, 1.0, s.rumpf, fo), ('a', -.62, .75, s.rumpf, fo), ('b', .66, .85, s.rumpf, fo), ('c', -.42, 3.9, s.unten, fu), ('d', .50, 3.7, s.unten, fu)):
            r = f(a, z) + .17; p = punkt('zb' + n_, el, (r * math.sin(a), -r * .86 * math.cos(a) - .03, z)); p.rotation_euler = (.04, .06 * math.sin(a * 9), a); tafelbild('zb' + n_, 1.18, 1.18, bildstoff('zb' + n_, portrait(n_, KIND[n_]), .9, .12), p); s.bilder[n_] = p
    def pose(s, x=0, y=0, z=0, dreh=0.0, beuge=0.0, kopf=(0, 0, 0), T=0.0, zu=1.0, striche=20, kipp=0.0, gr=None, platt=1.0, dunkel=True, geh=0.0):
        g = gr or s.gr; q = math.sin(T * 3.2) * geh; s.w.scale = (g * (1 + .5 * (1 - platt)), g * (1 + .5 * (1 - platt)), g * platt); s.w.location = (x, y, z + .18 * abs(q) * g); s.w.rotation_euler = (0, kipp + .05 * q, dreh); s.unten.rotation_euler = (0, .03 * q, .10 * q); s.rumpf.rotation_euler = (beuge + .015 * math.sin(T * 1.7), .015 * math.sin(T * 1.2) - .04 * q, 0); s.kopf.rotation_euler = (kopf[0], kopf[2], kopf[1]); zeig_(s.dunkel, dunkel); [zeig_(o, i < striche) for i, o in enumerate(s.st)]
        s.M = Matrix.Translation(s.w.location) @ Euler(s.w.rotation_euler).to_matrix().to_4x4() @ Matrix.Diagonal((*s.w.scale, 1)) @ Matrix.Translation((0, 0, s.HU)) @ Euler(s.rumpf.rotation_euler).to_matrix().to_4x4(); s.K = s.M @ Matrix.Translation(s.kopf.location) @ Euler(s.kopf.rotation_euler).to_matrix().to_4x4()
        for v in (-1, 1): s.hand(v, zu)
    def hand(s, v, zu=1.0, weg=(1.9, -1.2, .6)):
        """zu 1 = vor dem Gesicht, 0 = zur Seite weg"""
        a = s.K @ Vector((v * .62, -1.45, .15)); b = s.K @ Vector((v * weg[0], weg[1], weg[2])); s.arm(v, a.lerp(b, 1 - zu), (v * lerp(.75, .10, zu), -.9, -1.0))
    def welt(s, p): return s.M @ Vector(p)
    def arm(s, v, ziel, ell=None):
        S = Vector((v * 1.3, -.1, 2.1)); Z = s.M.inverted() @ Vector(ziel) if ziel is not None else S + Vector((v * .5, -.3, -4.6)); d = Z - S; Lg = max(.6, min(d.length, s.OB + s.UN - .02)); e = d.normalized(); k = Vector(ell or (v * .9, .35, -.55)); k = k - e * k.dot(e); k = k.normalized() if k.length > 1e-3 else Vector((v, 0, 0)); a = (s.OB ** 2 - s.UN ** 2 + Lg ** 2) / (2 * Lg); h = math.sqrt(max(0, s.OB ** 2 - a * a)); E = S + e * a + k * h; ziehe(s.arme[v][0], S, E); ziehe(s.arme[v][1], E, S + e * Lg)
def mond(pos=(6, 60, 34), r=8.5):
    N = Netz('mond'); N.add(kugel(r, r, r, 48), stoff('mond', '#f4ecc8', '#a8b0b8', rau=1, skala=.22, menge=1.0, licht=.62), pos); return N.fertig()
def brunnen(x, y, text=()):
    """Runder Brunnen mit alter Steintafel (Regeln)"""
    W = punkt('brunnen', None, (x, y, 0)); s_ = stein('#8a94a8'); N = Netz('brunnen'); N.add(dreh([(2.5, 0), (2.75, .05), (2.75, .35), (2.5, .45), (2.45, 1.25), (2.8, 1.35), (2.8, 1.65), (2.3, 1.65), (2.2, .6), (0, .6)], 48), s_); N.add(dreh([(.7, .5), (.5, 1.0), (.42, 2.6), (.6, 2.8), (1.35, 3.0), (1.45, 3.25), (1.2, 3.25), (0, 3.05)], 36), s_); N.add(dreh([(.35, 3.0), (.22, 3.5), (.30, 4.0), (.10, 4.3), (0, 4.6)], 24), s_); N.fertig(W); w = stoff('wasser', '#3a8ac0', '#2a5a9a', rau=.05, lack=1, skala=2, beule=.3, bskala=3, licht=.15); M = Netz('wasser'); M.add(walze(2.25, .1, 48), w, (0, 0, 1.25)); [M.add(rohr([(1.3 * math.cos(a), 1.3 * math.sin(a), 3.2), (1.6 * math.cos(a), 1.6 * math.sin(a), 3.0), (1.8 * math.cos(a), 1.8 * math.sin(a), 1.3)], [.05, .06, .09], 8), w) for a in np.linspace(0, TAU, 9)[:-1]]; M.fertig(W); return W
def tafel(x, y, zeilen, gr=110, b=3.6, h=2.6, z=1.9, drehz=0.0):
    p = punkt('regeltafel', None, (x, y, 0)); p.rotation_euler = (0, 0, drehz); N = Netz('regeltafel'); N.k(stein('#8a94a8'), b + .5, .5, h + .5, 0, .3, z, .12); N.k(stein('#7a8498'), b + 1.0, .9, .5, 0, .3, .2, .1); N.fertig(p); pf = papierbild('regel%s%d%d' % (SPR, len(zeilen), gr), zeilen, '#aab4c4', '#1c2434', gr, br=1100, ho=int(1100 * h / b)); tafelbild('regeltafel', b, h, bildstoff('regeltafel%d' % gr, pf, .9, .10), p, (0, .03, z)); return p
def fass(x=0, y=0, eltern=None, deckel=True):
    W = punkt('fass', eltern, (x, y, 0)); N = Netz('fass'); h = holz('#9a6434')
    N.add(dreh([(1.10, 0)] + [(1.10 + .20 * math.sin(PI * q), 2.4 * q) for q in np.linspace(.06, .94, 14)] + [(1.10, 2.4), (.98, 2.4)], 128), h); q = N.P[-1]; a = np.arctan2(q[:, 1], q[:, 0]); f = 1 - .045 * np.exp(-((((a * 16 / TAU) % 1) - .5) / .09) ** 2); q[:, 0] *= f; q[:, 1] *= f
    [N.add(dreh([(r, z - .13), (r + .06, z - .13), (r + .06, z + .13), (r, z + .13)], 48), metall('#5a5a62')) for r, z in ((1.19, .4), (1.19, 2.0))]; N.add(dreh([(1.02, .05), (1.20, 1.2), (1.02, 2.3), (.94, 2.3), (1.1, 1.2), (.94, .1), (0, .1)], 32), stoff('fassin', '#4a2c14', rau=.9)); N.fertig(W); D = punkt('fassdeckel', W, (0, 0, 2.45)); (Netz('fassdeckel').add(walze(1.18, .16, 32, rk=.04), h, (0, 0, 0)).fertig(D)); zeig_(D, deckel); return W, D
def tonne(x, y):
    W = punkt('tonne', None, (x, y, 0)); m = metall('#5a7a8a'); N = Netz('tonne'); N.add(dreh([(0, 0), (.85, 0), (1.0, 2.5), (1.08, 2.55), (1.08, 2.7), (.95, 2.7), (.85, .2), (0, .2)], 32, ), m); [N.add(dreh([(.88 + .05 * z, z), (.95 + .05 * z, z + .05), (.88 + .05 * z, z + .1)], 32), m) for z in (.6, 1.2, 1.8)]; N.fertig(W); D = punkt('tdeckel', W, (0, 0, 2.7)); N = Netz('tdeckel'); N.add(dreh([(0, .45), (.4, .42), (1.0, .15), (1.15, 0), (0, .05)], 32), m); N.k(m, .5, .12, .12, 0, 0, .52, .04); N.fertig(D); return W, D
def platz(nacht=True):
    """Runder Platz: Häuserkranz hinten, Brunnen, zwei Laternen, Mond"""
    if nacht: nachtlicht(1.05); mond()
    else: himmel('abend', 1.0); sonne(4.6, '#ffd2a0', (-7, -8, 7)); flaechenlicht((8, -14, 9), (0, 1, 4), 6, 900, '#ffd8e8')
    nass(); pflaster(-19, 19, -16, 12, .66, '#6a6f8a'); N = Netz('grund'); N.k(stoff('grund', '#2c3440', rau=.9), 180, 140, .3, 0, 20, -.42, 0); N.fertig(); li = '#ffc060' if nacht else None
    for i, (x, y, w, h, g, c, d, dre) in enumerate(((-15.5, 7.5, 8.5, 6.4, 4.2, '#4a8a8a', '#6a2f4a', .42), (-6.6, 12.2, 8.6, 7.4, 4.6, '#c8704a', '#2f3a5a', .14), (2.6, 13.4, 8.4, 6.6, 4.4, '#7a6ab0', '#3a2a3a', -.02), (11.4, 11.6, 8.4, 7.6, 4.4, '#d8a84a', '#4a3a5a', -.24), (18.6, 6.2, 8.0, 6.2, 4.4, '#5a8a5a', '#5a2a2a', -.62))): haus(x, y, w, 6, h, g, c, d, dreh=dre, fensterl=[(-2.5, 3.4, 1.7, 2.3), (2.5, 4.9, 1.5, 1.6)], tuerx=.3, tuerc=('#2a5a7a', '#8a2f3a', '#2a6a4a')[i % 3], licht=li)
    [haus(x, 26, 9, 6, 9 + 1.5 * (i % 2), 5, c, d, fensterl=[(-2.2, 5.4, 1.6, 2.2), (2.2, 7.4, 1.6, 2.0)], licht='#ffb850' if nacht else None) for i, (x, c, d) in enumerate(((-18, '#5a6a8a', '#3a2a4a'), (-8, '#6a8a7a', '#4a2a3a'), (2, '#8a6a6a', '#2a3a5a'), (12, '#5a7a9a', '#3a3a5a'), (22, '#7a6a8a', '#4a3a2a')))]; [laterne(x, y, 7.0, nacht, 560) for x, y in ((-7.2, 4.0), (7.2, 4.0))]
if __name__ == '__main__':
    ziel = sys.argv[1]; leer(); platz(); brunnen(-5.5, 5.5); t = Zaehler(); rechnen(270, 480, 6)
    t.pose(0, 1, 0, 0, .06, (.1, 0, 0), 0, 1.0); kamera((1.5, -17, 4.0), (0, 0, 5.8), 52); bild(ziel + '/a.png')
    t.pose(0, 1, 0, .1, .35, (.2, 0, 0), 0, 1.0); t.arm(1, (3.0, -3.0, 4.0)); kamera((-1.5, -13, 4.0), (.5, 0, 6), 52); bild(ziel + '/b.png')
    t.pose(0, 1, 0, 0, .06, (.1, 0, 0), 0, 0.0); kamera((0, -8, 8.5), (0, 0, 9), 50); bild(ziel + '/c.png')
    t.pose(0, 1, 0, 0, .06, (.1, 0, 0), 0, 1.0); kamera((0, -8, 8.5), (0, 0, 9), 50); bild(ziel + '/d.png')
