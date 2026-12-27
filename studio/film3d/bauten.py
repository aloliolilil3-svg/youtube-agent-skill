"""Häuser und Straßen-Sachen einer alten Kleinstadt: Fachwerk, Ziegel, Schaufenster, Markise, Laterne, Geländer, Zaun, Bank."""
from kern import *
from natur import klar, busch, blatt
def putz(c): return stoff('putz' + c, c, klar(c, .84), rau=.95, skala=.55, menge=.8, beule=.45, bskala=7, schmutz=.16)
def holz(c, lang='z', gl=.62): return stoff('holz' + c + lang, klar(c, 1.06 if int(c[1:3], 16) < 210 else 1.0), klar(c, .58 if int(c[1:3], 16) < 210 else .80), rau=gl, skala=1.0, streck={'z': (9, 9, .7), 'x': (.7, 9, 9), 'y': (9, .7, 9)}[lang], menge=.9, insel=.16, ton=.012, beule=.45, bskala=1.0, bstreck={'z': (26, 26, 1.4), 'x': (1.4, 26, 26), 'y': (26, 1.4, 26)}[lang])
def metall(c='#1f2b44', rau=.38): return stoff('metall' + c, c, klar(c, .8), rau=rau, metall=.55, glanz=.6, beule=.08, bskala=14)
def gold(): return stoff('gold', '#d99a28', '#a8701a', rau=.28, metall=.9, skala=2, menge=.5)
def stein(c='#9a9288'): return stoff('stein' + c, c, klar(c, .66), rau=.92, skala=1.4, menge=.9, insel=.17, ton=.02, beule=.6, bskala=7)
def pflaster(x0, x1, y0, y1, gr=.52, c='#a0978c', saat=1, z=0.0, frei=None):
    """Kopfsteine: jeder Stein eigener runder Klotz"""
    R = random.Random(saat); N = Netz('pflaster'); st = stein(c); N.k(stoff('fuge', '#4a433c', '#38322c', rau=1, beule=.5, bskala=9), x1 - x0, y1 - y0, .3, (x0 + x1) / 2, (y0 + y1) / 2, z - .22, .01); V = [kasten(a, b, .30, .085, 2) for a, b in ((gr * 1.05, gr * .84), (gr * .9, gr * .8), (gr * 1.22, gr * .86), (gr * .98, gr * .76))]; B = [1.05, .9, 1.22, .98]; y = y0 + gr / 2; k = 0
    while y < y1:
        x = x0 + (gr * .5 if k % 2 else 0) + R.uniform(0, .1)
        while x < x1:
            i = R.randrange(4); x += B[i] * gr / 2
            if frei is None or not frei(x, y): N.add(V[i], st, (x + R.uniform(-.02, .02), y + R.uniform(-.035, .035) + .10 * math.sin(x * .55), z - .10 + R.uniform(-.028, .028)), (R.uniform(-.035, .035), R.uniform(-.035, .035), R.uniform(-.07, .07)))
            x += B[i] * gr / 2 + .045
        y += gr * .92; k += 1
    return N.fertig(winkel=60)
def platten(x0, x1, y0, y1, gr=2.4, c='#8a94a0', z=0.0):
    N = Netz('platten'); st = stoff('platte' + c, c, klar(c, .8), rau=.55, skala=.6, menge=.7, insel=.06, beule=.2, bskala=5, schmutz=.15); y = y0
    while y < y1:
        x = x0
        while x < x1: N.k(st, gr - .04, gr - .04, .3, x + gr / 2, y + gr / 2, z - .15, .02); x += gr
        y += gr
    N.k(stoff('fuge2', '#2a2e34', rau=1), x1 - x0, y1 - y0, .2, (x0 + x1) / 2, (y0 + y1) / 2, z - .16, .01); return N.fertig()
def dielen(x0, x1, y0, y1, c='#9a6434', br=.62, z=0.0, laengs='y', saat=2):
    R = random.Random(saat); N = Netz('dielen'); st = holz(c, laengs, .45); q = x0 if laengs == 'y' else y0; e = x1 if laengs == 'y' else y1
    while q < e:
        a, b = (y0, y1) if laengs == 'y' else (x0, x1); p = a - R.uniform(0, 3)
        while p < b:
            L = R.uniform(4, 7); m0, m1 = max(a, p), min(b, p + L)
            if m1 - m0 > .2: N.k(st, *((br - .02, m1 - m0 - .02) if laengs == 'y' else (m1 - m0 - .02, br - .02)), .2, *((q + br / 2, (m0 + m1) / 2) if laengs == 'y' else ((m0 + m1) / 2, q + br / 2)), z - .1 + R.uniform(-.006, .006), .018)
            p += L
        q += br
    return N.fertig()
def ziegeldach(N, w, tief, hoch, z, c='#b0502e', ueber=.7, y=0.0, leiste='#f2e8d4'):
    """Satteldach, Giebel nach vorn (-Y); w = Hausbreite, First entlang Y"""
    st = stoff('ziegel' + c, c, klar(c, .6), rau=.85, skala=1.3, menge=.9, insel=.2, ton=.03, beule=.4, bskala=9); L = math.hypot(w / 2 + ueber, hoch * (w / 2 + ueber) / (w / 2)); a = math.atan2(hoch, w / 2); T = tief + 2 * ueber; ho = holz(leiste, 'x', .7); rn = random.Random(3); g = kasten(.62, .86, .09, .035, 2)
    for v in (-1, 1):
        R = dr(0, v * a, 0); m = np.array([v * (w / 2 + ueber) / 2, y, z + hoch - hoch * (w / 2 + ueber) / 2 / (w / 2)]); N.add(kasten(L, T, .16, .02), ho, m, R)
        n = int(L / .62) + 1; k = int(T / .64) + 1; o = R @ np.array([0, 0, 1.0]); e = R @ np.array([v * 1.0, 0, 0])
        for i in range(n):
            for j in range(k):
                u = -L / 2 + (i + .5) * L / n; yy = y - T / 2 + (j + (.5 if i % 2 else 0.0)) * T / k + .3
                if yy > y + T / 2: continue
                N.add(g, st, m + e * u * 1.0 + o * (.15 + rn.uniform(-.01, .015)) + np.array([0, yy - y, 0]), dr(0, v * (a - .10), 0) @ dr(0, 0, PI / 2 * 0 + rn.uniform(-.02, .02)))
        for yy in (y - T / 2 - .04, y + T / 2 + .04): N.add(kasten(L + .12, .14, .42, .03), ho, m + np.array([0, yy - y, -.05]), R)
    N.k(st, .5, T, .3, 0, y, z + hoch + .16, .12); [N.k(ho, .62, .17, .62, 0, yy, z + hoch - .16, .03, (0, PI / 4, 0)) for yy in (y - T / 2 - .05, y + T / 2 + .05)]
def fenster(N, x, z, b=1.7, h=2.2, y=0.0, rahmen='#f2e8d4', laden=None, licht=None, kreuz=(2, 3), kasten_=None):
    """Fenster in der Vorderwand (Wandfläche bei y, Blick -Y). licht = Farbe, wenn innen Licht brennt"""
    ho = holz(rahmen, 'z', .6); hx = holz(rahmen, 'x', .6); sc = leuchte('fl' + licht, licht, 2.6) if licht else glas(); N.k(sc, b, .05, h, x, y - .02, z, .005)
    for v in (-1, 1): N.k(ho, .16, .22, h + .02, x + v * (b / 2 + .06), y - .08, z, .02); N.k(hx, b + .32, .24, .17, x, y - .08, z + v * (h / 2 + .06), .03)
    for i in range(1, kreuz[0]): N.k(ho, .07, .10, h, x - b / 2 + b * i / kreuz[0], y - .06, z, .015)
    for i in range(1, kreuz[1]): N.k(hx, b, .10, .07, x, y - .06, z - h / 2 + h * i / kreuz[1], .015)
    N.k(hx, b + .55, .42, .14, x, y - .18, z - h / 2 - .16, .03)
    if laden:
        for v in (-1, 1): N.k(holz(laden), b * .48, .12, h + .2, x + v * (b * .74 + .16), y - .09, z, .03); [N.k(holz(laden, 'x'), b * .40, .06, .13, x + v * (b * .74 + .16), y - .17, z + q * h * .36, .02) for q in (-1, 0, 1)]
    if kasten_:
        N.k(holz('#6a4022', 'x'), b + .3, .46, .42, x, y - .42, z - h / 2 - .38, .04)
def blumenkasten(x, y, z, b=1.8, c='#e83a5a', saat=1):
    for i in range(3): busch(x - b / 3 + b / 3 * i, y, .36, '#4a9030', saat + i, 170, z - .1, c)
def tuer(N, x, y=0.0, b=1.7, h=3.6, c='#2a6a4a', rahmen='#f2e8d4', knauf=1):
    ho = holz(rahmen); n = 5; [N.k(holz(c), b / n - .015, .16, h, x - b / 2 + b * (i + .5) / n, y - .05, h / 2, .02) for i in range(n)]; [N.k(holz(c, 'x'), b * .86, .08, .24, x, y - .16, h * q, .025) for q in (.14, .5, .86)]; [N.k(ho, .22, .3, h + .1, x + v * (b / 2 + .1), y - .08, h / 2 + .05, .03) for v in (-1, 1)]; N.k(holz(rahmen, 'x'), b + .7, .36, .28, x, y - .10, h + .2, .04); N.add(kugel(.10, .10, .10, 16), gold(), (x + knauf * b * .36, y - .26, h * .46)); N.k(stein('#a09688'), b + .8, .9, .22, x, y - .45, .06, .05)
def haus(x, y, w=8.5, tief=7, h=5.0, giebel=3.4, c='#e8b45e', dach='#a84a2c', balken='#6a4022', rahmen='#f2e8d4', dreh=0.0, fensterl=(), tuerx=None, tuerc='#2a6a4a', schild=None, schildc='#17563f', markise=None, licht=None, dachfenster=True, sockel=True, laden=None):
    """Haus mit Giebel nach vorn. Vorderwand bei y (vor der Drehung). fensterl = [(x, z, b, h)]"""
    W = punkt('haus', None, (x, y, 0)); W.rotation_euler = (0, 0, dreh); N = Netz('haus'); P = putz(c); N.k(P, w, tief, h, 0, tief / 2, h / 2, .03); N.add(prisma([(-w / 2, 0), (w / 2, 0), (0, giebel)], tief - .02), P, (0, tief / 2, h), glatt=False); bz, bx = holz(balken), holz(balken, 'x')
    if sockel: rn = random.Random(int(abs(x) * 10) + 1); [N.k(stein('#8d8478'), w / 9 - .03, .24, .42, -w / 2 + w * (i + .5) / 9, -.08, .2 + .44 * j, .07) for i in range(9) for j in range(2) if not (tuerx is not None and abs(-w / 2 + w * (i + .5) / 9 - tuerx) < 1.3)]
    for v in (-1, 1): N.k(bz, .34, .16, h, v * (w / 2 - .15), -.04, h / 2, .03); N.k(bz, .16, .34, h, v * (w / 2 + .03), .15, h / 2, .03)
    N.k(bx, w + .1, .2, .34, 0, -.06, h, .03); N.k(bz, .24, .14, giebel - .3, 0, -.05, h + giebel / 2 - .2, .03) if not dachfenster else None
    for v in (-1, 1): L = giebel * .75; N.add(kasten(.22, .13, L, .03), bz, (v * w * .235, -.05, h + giebel * .26), (0, -v * .62, 0))
    if dachfenster: fenster(N, 0, h + giebel * .40, 1.1, 1.25, 0, rahmen, None, licht, (2, 2))
    for f in fensterl: fenster(N, f[0], f[1], f[2], f[3], 0, rahmen, laden, licht, (2, 3) if f[2] < 2.4 else (4, 3))
    if tuerx is not None: tuer(N, tuerx, 0, c=tuerc, rahmen=rahmen)
    ziegeldach(N, w, tief, giebel, h, dach, .75, tief / 2, rahmen)
    if schild:
        N.k(holz(schildc, 'x', .4), w * .82, .22, 1.15, 0, -.16, h - .62, .05); [N.k(gold(), w * .82 + .06, .10, .07, 0, -.26, h - .62 + v * .52, .02) for v in (-1, 1)]; [N.k(gold(), .07, .10, 1.10, v * w * .41, -.26, h - .62, .02) for v in (-1, 1)]; schrift(schild, 1.02, stoff('schriftweiss', '#f8ecd0', rau=.6), (0, -.32, h - .62), eltern=W)
    if markise:
        a, b = tuchst(markise), tuchst('#f8f0dc'); n = 12; mw = w * .82
        for i in range(n):
            xx = -mw / 2 + mw * (i + .5) / n; st = a if i % 2 else b; N.add(kasten(mw / n + .01, 1.75, .06, .01), st, (xx, -.88, h - 1.62), (.42, 0, 0)); N.add(prisma([(-mw / n / 2, 0), (mw / n / 2, 0)][::1] + [(mw / n / 2 * math.cos(q), -.22 - .26 * math.sin(q)) for q in np.linspace(0, PI, 9)][::1], .05) if False else prisma([(mw / n / 2 * math.cos(q), -.22 - .24 * math.sin(q)) for q in np.linspace(PI, 0, 9) * 1.0] [::1] + [(mw / n / 2, .02), (-mw / n / 2, .02)], .05), st, (xx, -1.68, h - 1.98), glatt=False)
        N.add(rohr([(-mw / 2, -1.70, h - 1.96), (mw / 2, -1.70, h - 1.96)], .05, 10), metall())
    N.fertig(W); return W
def tuchst(c): return stoff('markise' + c, c, klar(c, .85), rau=.85, skala=1.5, menge=.5, beule=.12, bart='gewebe', bskala=70)
def laterne(x, y, h=6.2, an=False, watt=260):
    N = Netz('laterne'); m = metall('#1c2a46'); g = gold(); N.add(dreh([(0, 0), (.42, 0), (.42, .18), (.30, .28), (.26, .75), (.17, .95), (.13, 1.2), (.10, h - .9), (.16, h - .82), (.16, h - .7), (.08, h - .62), (.08, h - .4), (0, h - .4)], 20), m, (x, y, 0)); [N.add(rohr([(x + r * math.cos(q), y + r * math.sin(q), z) for q in np.linspace(0, TAU, 20)], .03, 8, False), g) for r, z in ((.28, .77), (.17, h - .76))]
    b = [(-.30, .30), (.30, .30), (.30, -.30), (-.30, -.30)]; N.add(dreh([(0, 0), (.20, 0), (.22, .06), (0, .06)], 4), m, (x, y, h - .45), (0, 0, PI / 4)); N.add(dreh([(.20, .0), (.36, .92)], 4), leuchte('laternean', '#ffc878', 9.0) if an else stoff('laternglas', '#ffe9b8', rau=.25, licht=.35), (x, y, h - .39), (0, 0, PI / 4), glatt=False); [N.add(rohr([(x + .20 * math.cos(q), y + .20 * math.sin(q), h - .39), (x + .37 * math.cos(q), y + .37 * math.sin(q), h + .54)], .03, 6), m) for q in (0, PI / 2, PI, 1.5 * PI)]; N.add(dreh([(.44, 0), (.40, .08), (.12, .42), (.05, .5), (.08, .58), (0, .66)], 4), m, (x, y, h + .52), glatt=False); N.fertig()
    if an: birne((x, y, h + .1), watt, '#ffb45a', .3).visible_camera = False
def gelaender(P, h=1.7):
    """Geländer entlang der Punkte P (x, y)"""
    N = Netz('gelaender'); m = metall('#1c2a46'); g = gold(); Q = [(x, y, h) for x, y in P]; N.add(rohr(Q, .085, 12), m); N.add(rohr([(x, y, h - .2) for x, y in P], .03, 8), g); N.add(rohr([(x, y, .35) for x, y in P], .05, 8), m)
    for (a, b), (c, d) in zip(P, P[1:]):
        L = math.hypot(c - a, d - b); n = max(1, int(L / .55))
        for i in range(n): t = (i + .5) / n; x, y = a + (c - a) * t, b + (d - b) * t; N.add(rohr([(x, y, .35), (x, y, h - .2)], .028, 6), m); N.add(kugel(.05, .05, .09, 8), m, (x, y, h * .52))
    for x, y in P: N.add(dreh([(0, 0), (.16, 0), (.16, .12), (.10, .2), (.09, h), (.14, h + .05), (.14, h + .16), (.05, h + .22), (.11, h + .32), (0, h + .44)], 14), m, (x, y, 0)); N.add(kugel(.12, .12, .05, 12), g, (x, y, h + .02))
    return N.fertig()
def zaun(x0, x1, y, h=3.2, c='#9a6a3a', saat=4, laengs='x'):
    R = random.Random(saat); N = Netz('zaun'); st = holz(c); q = x0
    while q < x1: b = .52; hh = h + R.uniform(-.12, .12); g = prisma([(-b / 2 + .02, 0), (b / 2 - .02, 0), (b / 2 - .02, hh - .18), (0, hh), (-b / 2 + .02, hh - .18)], .13); (N.add(g, st, (q + b / 2, y, 0), (0, R.uniform(-.012, .012), 0), glatt=False) if laengs == 'x' else N.add(g, st, (y, q + b / 2, 0), (0, 0, PI / 2), glatt=False)); q += b
    for z in (h * .25, h * .75): N.k(holz(c, laengs), *((x1 - x0, .16) if laengs == 'x' else (.16, x1 - x0)), .26, *(((x0 + x1) / 2, y + .13) if laengs == 'x' else (y + .13, (x0 + x1) / 2)), z, .03)
    return N.fertig()
def bank(x, y, dreh=0.0, c='#a8662e'):
    W = punkt('bank', None, (x, y, 0)); W.rotation_euler = (0, 0, dreh); N = Netz('bank'); h = holz(c, 'x', .5); m = metall('#1c2a46'); [N.k(h, 4.2, .28, .12, 0, -.45 + .32 * i, 1.32, .03) for i in range(4)]; [N.add(kasten(4.2, .12, .30, .03), h, (0, .72 + .05 * i, 1.75 + .38 * i), (-.12, 0, 0)) for i in range(3)]; [N.add(rohr([(v * 1.8, -.6, 0), (v * 1.8, -.55, .7), (v * 1.8, -.4, 1.22), (v * 1.8, .55, 1.22), (v * 1.8, .75, 1.6), (v * 1.8, .92, 2.8)], .08, 10), m) for v in (-1, 1)]; [N.add(rohr([(v * 1.8, .6, 1.2), (v * 1.8, .85, .5), (v * 1.8, .95, 0)], .08, 10), m) for v in (-1, 1)]; N.fertig(W); return W
def topf(x, y, r=.55, c='#b05a34', b='#4a9030', bl=None, saat=3): N = Netz('topf'); N.add(dreh([(0, 0), (r * .68, 0), (r * .95, r * 1.25), (r * 1.08, r * 1.27), (r * 1.08, r * 1.5), (r * .9, r * 1.5), (r * .85, r * 1.35), (0, r * 1.35)], 28), stoff('ton' + c, c, klar(c, .7), rau=.9, skala=2, menge=.7, beule=.2), (x, y, 0)); N.fertig(); busch(x, y, r * 1.25, b, saat, 420, r * 1.45, bl)
