"""Scharfe Anime-Gesichter (2048 px): kantige Augen mit dickem Lidstrich, schmale Iris, Tuschelinien, Schatten unter dem Haar, Kratzer, Tränen."""
import math
from PIL import Image, ImageDraw, ImageFilter, ImageChops
from gesicht import bez, strich as _strich
def strich(d, pts, w0, w1, c, spitz=True):
    """wie gesicht.strich, aber ohne Punktlücken: lange Stücke werden fein unterteilt"""
    P = [pts[0]]
    for a, b in zip(pts, pts[1:]): n = max(1, int(math.hypot(b[0] - a[0], b[1] - a[1]) / (6 * max(1.0, w1 * .35)))); P += [(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n) for i in range(1, n + 1)]
    _strich(d, P, w0, w1, c, spitz)
# op Öffnung, ne Neigung (+ = böse, innen tief), ir Irisgröße, bh Brauenhöhe, bw Brauenwinkel (+ = böse), mu Mund
A = {'ernst': dict(op=.78, ne=.5, bh=0, bw=.55, mu='strich'), 'neutral': dict(op=.9, ne=.2, bh=.2, bw=.15, mu='strich'), 'wut': dict(op=.85, ne=1.1, bh=-.55, bw=1.35, mu='zaehne', ir=.72), 'wut_redet': dict(op=.9, ne=1.0, bh=-.5, bw=1.3, mu='schrei', ir=.72), 'schock': dict(op=1.42, ne=-.1, bh=1.0, bw=-.35, mu='offen', ir=.46, schweiss=1), 'angst': dict(op=1.25, ne=-.4, bh=.8, bw=-1.0, mu='zitter', ir=.55, schweiss=1),
 'traurig': dict(op=.72, ne=-.6, bh=.3, bw=-1.1, mu='runter'), 'weint': dict(op=.78, ne=-.7, bh=.35, bw=-1.3, mu='zitter', traene=1), 'weint_redet': dict(op=.8, ne=-.7, bh=.4, bw=-1.3, mu='klein', traene=1), 'redet': dict(op=.88, ne=.3, bh=.2, bw=.3, mu='klein'), 'redet2': dict(op=.88, ne=.3, bh=.25, bw=.3, mu='spalt'), 'grinst': dict(op=.7, ne=.9, bh=-.1, bw=.9, mu='grinsen', ir=.8), 'kalt': dict(op=.55, ne=.5, bh=-.25, bw=.4, mu='strich', ir=.85), 'laecheln': dict(op=.85, ne=0, bh=.35, bw=-.1, mu='bogen'), 'zu': dict(op=0, ne=.1, bh=.2, bw=.1, mu='strich'), 'zu_wut': dict(op=0, ne=.6, bh=-.5, bw=1.2, mu='zaehne'), 'schrei': dict(op=1.2, ne=.5, bh=.1, bw=1.1, mu='schrei', ir=.55)}
A['neutral2'] = A['neutral']; A['falsch'] = dict(op=1.28, ne=.1, bh=.75, bw=-.25, mu='breit', ir=.34); A['falsch1'] = dict(op=1.0, ne=0, bh=.4, bw=-.1, mu='grinsen', ir=.55)  # falsches Lächeln, viel zu breit
A.update(pustet=dict(op=.72, ne=.1, bh=.5, bw=-.1, mu='pust'), pustet_zu=dict(op=0, ne=.1, bh=.5, bw=-.2, mu='pust'), saugt=dict(op=1.12, ne=.1, bh=.9, bw=-.2, mu='rund', ir=.85), saugt_zu=dict(op=0, ne=.1, bh=.9, bw=-.2, mu='rund'))  # runder Mund: pusten (klein, mit Falten) und Luft holen (groß)
# high: schwere Lider (lid = Anteil des Auges links/rechts, den das Lid bedeckt), gerötetes Augenweiß, schiefer Mund
A.update(high=dict(op=1.0, ne=-.15, bh=.55, bw=-.35, mu='wellig', lid=(.50, .60), rot=1), high_grinst=dict(op=.98, ne=-.15, bh=.6, bw=-.3, mu='schief', lid=(.52, .60), rot=1), high_redet=dict(op=1.0, ne=-.15, bh=.6, bw=-.35, mu='klein', lid=(.46, .56), rot=1), high_staunt=dict(op=1.32, ne=-.1, bh=1.1, bw=-.4, mu='offen', ir=.8, lid=(.16, .24), rot=1), high_ernst=dict(op=1.0, ne=.1, bh=.1, bw=.35, mu='strich', lid=(.52, .60), rot=1), high_weint=dict(op=1.0, ne=-.6, bh=.5, bw=-1.2, mu='zitter', lid=(.44, .52), rot=1, traene=1))
def hx(h, a=255): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)) + (a,)
def adern(q, X, Y, op, u):
    for x0, y0, x1, y1 in ((-9, 1, -5, 0), (-8.4, 3, -5, 3.4), (10, -1, 6, -.4), (9, 1.6, 6, 2.4), (-6, 5, -4, 4)): q.line([(X(x0), Y(y0 * op)), (X((x0 + x1) / 2), Y((y0 + y1) / 2 * op + .5)), (X(x1), Y(y1 * op))], fill=(222, 96, 100, 255), width=max(1, int(.32 * u)))
def male(ziel, sp, au='ernst', blick=(0, 0), zu=0.0):
    G = 1536; SS = 2; g = G * SS; u = g / 100; a = dict(ir=1.0); a.update(A.get(au, A['ernst'])); op = a['op'] * (1 - zu); H = hx(sp['haut'])[:3]; dk = (16, 9, 14, 255); sch = tuple(int(c * f) for c, f in zip(H, (.62, .50, .56))); tief = tuple(int(c * .38) for c in H); im = Image.new('RGBA', (g, g), H + (0,)); gr = sp.get('gross', 1.0)
    def weich(form, farbe, r):
        q = Image.new('RGBA', (g, g), farbe[:3] + (0,)); form(ImageDraw.Draw(q), farbe); return q.filter(ImageFilter.GaussianBlur(r * u))
    # gemalte Schatten: Stirn unter dem Haar (gezackt), Augenhöhlen, Wangen, Kinn
    z = [(0, 0), (100, 0), (100, 34)] + [(100 - i * 100 / 14, (24 if i % 2 else 33) + 5 * abs(i - 7) / 7) for i in range(1, 14)] + [(0, 34)]
    im = Image.alpha_composite(im, weich(lambda d, f: d.polygon([(x * u, y * u) for x, y in z], fill=f), sch + (150,), .5))
    for v in (-1, 1): im = Image.alpha_composite(im, weich(lambda d, f: d.ellipse(((50 + v * 20 - 13) * u, 38 * u, (50 + v * 20 + 13) * u, 62 * u), fill=f), sch + (int(95 + 60 * sp.get('ringe', 0)),), 2.6)); im = Image.alpha_composite(im, weich(lambda d, f: d.polygon([((50 + v * 50) * u, 52 * u), ((50 + v * 33) * u, 78 * u), ((50 + v * 26) * u, 100 * u), ((50 + v * 50) * u, 100 * u)], fill=f), sch + (105,), 1.0))
    d = ImageDraw.Draw(im)
    for v in (-1, 1):
        cx = (50 + v * 20.5); cy = 50.5; X = lambda x: (cx + v * x * gr) * u; Y = lambda y: (cy + y * gr) * u; ne = a['ne']
        if op > .08:
            oben = bez([(X(-9.4), Y(2.2 + .9 * ne)), (X(-6.5), Y(-6.2 * op + 2.2 * ne)), (X(3.5), Y(-10.2 * op - .8 * ne)), (X(10.6), Y(-2.2 - 1.6 * ne))], 40); unten = bez([(X(10.6), Y(-2.2 - 1.6 * ne)), (X(7.5), Y(7.0 * op)), (X(-3.5), Y(6.8 * op)), (X(-9.4), Y(2.2 + .9 * ne))], 40)
            m = Image.new('L', (g, g), 0); ImageDraw.Draw(m).polygon(oben + unten, fill=255); e = Image.new('RGBA', (g, g), (255, 172, 170, 255) if a.get('rot') else (246, 246, 250, 255)); q = ImageDraw.Draw(e); a.get('rot') and adern(q, X, Y, op, u); I = hx(sp.get('iris', '#c08a20'))[:3]; s = a['ir'] * gr; ix = cx * u + (blick[0] * 3.6 + v * -.3) * u; iy = (cy - 1.0 * op - blick[1] * 2.6) * u; rx, ry = 4.3 * u * s, 5.7 * u * s
            q.ellipse((ix - rx, iy - ry, ix + rx, iy + ry), fill=tuple(int(c * .22) for c in I) + (255,)); n = 26
            for i in range(n): t = i / (n - 1); f = .42 + .95 * t; w = 1 - .10 - 0 * t; k = Image.new('L', (1, 1)); yy = iy - .88 * ry + 1.76 * ry * t; hw = .86 * rx * math.sqrt(max(0, 1 - ((yy - iy) / (.89 * ry)) ** 2)); q.rectangle((ix - hw, yy, ix + hw, yy + 1.9 * ry / n), fill=tuple(min(255, int(c * f + 26 * t)) for c in I) + (255,))
            for i in range(22): w = TAU_ * i / 22; q.line((ix + .45 * rx * math.cos(w), iy + .45 * ry * math.sin(w), ix + .84 * rx * math.cos(w), iy + .84 * ry * math.sin(w)), fill=tuple(int(c * .5) for c in I) + (120,), width=int(.25 * u))
            q.ellipse((ix - .36 * rx, iy - .52 * ry, ix + .36 * rx, iy + .46 * ry), fill=(6, 4, 8, 255)); q.ellipse((ix - .62 * rx, iy - .72 * ry, ix - .12 * rx, iy - .22 * ry), fill=(255, 255, 255, 255)); q.ellipse((ix + .28 * rx, iy + .32 * ry, ix + .52 * rx, iy + .56 * ry), fill=(255, 255, 255, 210))
            sh = Image.new('RGBA', (g, g), (60, 40, 70, 0)); strich(ImageDraw.Draw(sh), [(x, y + 1.3 * u) for x, y in oben], 4.6 * u, 3.4 * u, (50, 34, 62, 150)); e = Image.alpha_composite(e, sh); im.paste(e, (0, 0), m); d = ImageDraw.Draw(im)
            if a.get('lid'):  # hängendes Lid: Haut über dem oberen Teil des Auges, darunter die dicke Lidkante
                f = a['lid'][0 if v < 0 else 1]; un = unten[::-1]; ka = [(o[0], o[1] + (w[1] - o[1]) * f + .5 * u * math.sin(math.pi * i / 40)) for i, (o, w) in enumerate(zip(oben, un))]; hl = tuple(int(c * k) for c, k in zip(H, (.90, .76, .76))); lm = Image.new('L', (g, g), 0); ImageDraw.Draw(lm).polygon(oben + ka[::-1], fill=255); im.paste(Image.new('RGBA', (g, g), hl + (255,)), (0, 0), lm); im = Image.alpha_composite(im, weich(lambda dd, c: dd.ellipse(((cx - 7.5) * u, (cy + 7.5) * u, (cx + 7.5) * u, (cy + 11.5) * u), fill=c), (190, 96, 100, 80), 1.6)); d = ImageDraw.Draw(im)
                strich(d, ka, 2.6 * u, 1.5 * u, dk); strich(d, oben[2:-2], .8 * u, .4 * u, tief + (230,)); strich(d, unten[3:30], .9 * u, .3 * u, dk); oben = None
            if oben is None: pass
            else:
             # Oberlid: kräftige Tuschefläche mit Spitze außen
             n = len(oben) - 1; P = []; Q = []
             for i, (x, y) in enumerate(oben): t = i / n; P.append((x, y + .5 * u)); Q.append((x, y - (.5 + 2.5 * t ** .8 * (1 if t < .93 else .5)) * u * gr))
             sp_ = (oben[-1][0] + v * 2.6 * u, oben[-1][1] - 1.5 * u); d.polygon(P + [sp_] + Q[::-1], fill=dk)
             strich(d, unten[3:26], .95 * u, .3 * u, dk); strich(d, [(x + v * .2 * u, y - (4.4 + .5 * (1 - op)) * u * gr) for x, y in oben[8:-3]], .7 * u, .2 * u, tief + (210,)); strich(d, [(x, y + 3.0 * u) for x, y in unten[8:30]], .6 * u, .2 * u, tief + (150,))
             if sp.get('wimpern'): [d.polygon([oben[i], (oben[i][0] + v * l * u, oben[i][1] - l * .9 * u), oben[i - 3]], fill=dk) for i, l in ((-2, 3.6), (-7, 4.0), (-13, 3.4))]
        else:
            li = bez([(X(-9), Y(3)), (X(-3), Y(6.4)), (X(4), Y(5.8)), (X(10.5), Y(1.2 - 1.2 * ne))], 40); strich(d, li, 2.2 * u, .7 * u, dk); strich(d, [(x, y - 5 * u) for x, y in li[6:-4]], .7 * u, .2 * u, tief + (190,))
        # Braue: kantiger Keil
        by = -13.2 - 3.6 * a['bh']; w = a['bw']; br = sp.get('brauen', 1.0); B = [(-10.5, by + 3.6 * w), (-9.2, by - 1.9 * br + 3.2 * w), (4.5, by - 3.1 * br - 1.5 * w), (13.2, by + 1.0 - 1.6 * w), (4.2, by - .2 - 1.2 * w)]; d.polygon([(X(x), Y(y)) for x, y in B], fill=hx(sp.get('braue', '#2a1c20')))
        if w > .8: strich(d, [((50 + v * 3.4) * u, 37 * u), ((50 + v * 4.6) * u, 42.5 * u)], .8 * u, .3 * u, tief + (230,))
        if a.get('traene') and op > .08:
            for x0, l in ((-3, 30), (5, 24)): x = (cx + v * x0) * u; W = 2.6 * u; d.polygon([(x - W * .5, Y(6)), (x + W * .5, Y(6)), (x + W * .62, (62 + l) * u), (x - W * .62, (62 + l) * u)], fill=(190, 228, 255, 190)); d.ellipse((x - W * .85, (60 + l) * u, x + W * .85, (65 + l) * u), fill=(205, 236, 255, 230)); d.line((x - W * .3, Y(8), x - W * .3, (58 + l) * u), fill=(255, 255, 255, 235), width=int(.5 * u))
        if a.get('schweiss') and v == 1: x, y = 88 * u, 30 * u; d.polygon(bez([(x, y - 6 * u), (x - 5 * u, y + 5 * u), (x, y + 6 * u)]) + bez([(x, y + 6 * u), (x + 5 * u, y + 5 * u), (x, y - 6 * u)]), fill=(180, 222, 255, 215), outline=dk)
    # Nase, Mund
    strich(d, [(51.5 * u, 58 * u), (53.8 * u, 64.6 * u), (50.4 * u, 66.2 * u)], .95 * u, .4 * u, tief + (255,)); d.polygon([(50.4 * u, 66.8 * u), (54 * u, 65 * u), (53 * u, 68.4 * u)], fill=sch + (150,)); mx, my = 50, 79; lin = lambda P, w=1.2: strich(d, bez([(x * u, y * u) for x, y in P]), w * u, .4 * u, dk); M = a['mu']
    if M in ('pust', 'rund'):
        rx, ry = (4.6, 5.0) if M == 'pust' else (8.2, 9.6); li = tuple(int(c * f) for c, f in zip(H, (.80, .56, .56))) + (255,); d.ellipse(((mx - rx - 2.4) * u, (my - ry - 2.2) * u, (mx + rx + 2.4) * u, (my + ry + 2.6) * u), fill=li, outline=tief + (255,), width=int(.6 * u)); d.ellipse(((mx - rx) * u, (my - ry) * u, (mx + rx) * u, (my + ry) * u), fill=(14, 5, 9, 255))
        for i in range(16): w = TAU_ * i / 16; strich(d, [((mx + (rx + .3) * math.cos(w)) * u, (my + (ry + .3) * math.sin(w)) * u), ((mx + (rx + 2.0) * math.cos(w)) * u, (my + (ry + 2.0) * math.sin(w)) * u)], .45 * u, .2 * u, tief + (200,))
    if M == 'strich': lin([(42, my), (50, my + .8), (58.5, my - .3)]); strich(d, [(47 * u, 83.4 * u), (53 * u, 83.4 * u)], .7 * u, .2 * u, sch + (255,))
    if M == 'bogen': lin([(41, my - 1.5), (50, my + 3.4), (59, my - 1.5)])
    if M == 'schief': lin([(40.5, my + .6), (51, my + 3.8), (61, my - 4.2)], 1.3); strich(d, [(60.2 * u, (my - 6.4) * u), (62.8 * u, (my - 3.6) * u), (61.8 * u, (my - 1.6) * u)], .8 * u, .3 * u, tief + (230,))
    if M == 'wellig': strich(d, [((41 + 18 * i / 40) * u, (my + .3 + .9 * math.sin(i * .32)) * u) for i in range(41)], 1.2 * u, .5 * u, dk)
    if M == 'runter': lin([(42, my + 2.4), (50, my - 2.8), (58, my + 2.4)])
    if M == 'zitter': strich(d, [((41 + 18 * i / 40) * u, (my + 1.0 * math.sin(i * 1.15) - .8 * math.sin(math.pi * i / 40)) * u) for i in range(41)], 1.2 * u, .5 * u, dk)
    if M in ('klein', 'spalt', 'offen', 'schrei', 'zaehne', 'grinsen', 'breit'):
        w, o, t = {'klein': (6.0, -1.2, 6.2), 'spalt': (5.5, -.6, 2.8), 'offen': (6.4, -4.0, 9.5), 'schrei': (11.5, -5.5, 14.0), 'zaehne': (11.0, -3.0, 5.2), 'grinsen': (15.0, 1.6, 7.0), 'breit': (31.0, 1.8, 13.0)}[M]; e = -5.2 if M == 'grinsen' else -13.0 if M == 'breit' else 1.2 if M in ('zaehne', 'schrei') else 0
        U = bez([(x * u, y * u) for x, y in ((mx - w, my + e), (mx - .4 * w, my + o), (mx + .4 * w, my + o), (mx + w, my + e))], 30); L = bez([(x * u, y * u) for x, y in ((mx + w, my + e), (mx + .75 * w, my + t), (mx - .75 * w, my + t), (mx - w, my + e))], 30); m = Image.new('L', (g, g), 0); ImageDraw.Draw(m).polygon(U + L, fill=255); e_ = Image.new('RGBA', (g, g), (92, 16, 26, 255)); q = ImageDraw.Draw(e_)
        if M in ('zaehne', 'grinsen', 'breit'): q.rectangle((0, 0, g, g), fill=(244, 240, 232, 255)); [q.line(((mx + i * 2.7) * u, 0, (mx + i * 2.7) * u, g), fill=(60, 40, 50, 255), width=int(.34 * u)) for i in range(-12, 13)]; q.line([(x, (y / u + (3.2 if M == 'zaehne' else 5.4 if M == 'breit' else 2.7)) * u) for x, y in U], fill=(40, 24, 34, 255), width=int(.6 * u))
        else: q.polygon([(x, y - 3 * u) for x, y in U] + [(x, y + (2.0 if M != 'spalt' else 1.0) * u) for x, y in U[::-1]], fill=(246, 243, 236, 255)); q.ellipse(((mx - w * .6) * u, (my + t * .35) * u, (mx + w * .6) * u, (my + t * 1.5) * u), fill=(196, 74, 84, 255))
        im.paste(e_, (0, 0), m); d = ImageDraw.Draw(im); strich(d, U, 1.2 * u, .7 * u, dk); strich(d, L, 1.1 * u, .6 * u, dk)
    for s in sp.get('narben', ()):  # (x0, y0, x1, y1, art)
        x0, y0, x1, y1, art = s; f = dict(kratzer=(150, 24, 30, 255), narbe=tuple(int(c * .72) for c in H) + (255,), schmutz=(54, 40, 36, 110))[art]
        if art == 'schmutz': im = Image.alpha_composite(im, weich(lambda q, c: q.ellipse((x0 * u, y0 * u, x1 * u, y1 * u), fill=c), f, .9)); d = ImageDraw.Draw(im)
        else: strich(d, [(x0 * u, y0 * u), ((x0 + x1) / 2 * u, (y0 + y1) / 2 * u + .5 * u), (x1 * u, y1 * u)], 1.5 * u if art == 'narbe' else 1.0 * u, .2 * u, f); art == 'narbe' and [strich(d, [((x0 + (x1 - x0) * t - 1.6) * u, (y0 + (y1 - y0) * t + .6) * u), ((x0 + (x1 - x0) * t + 1.6) * u, (y0 + (y1 - y0) * t - .6) * u)], .7 * u, .3 * u, f) for t in (.2, .4, .6, .8)]
    if sp.get('stoppel'): im = Image.alpha_composite(im, weich(lambda q, c: q.polygon([(6 * u, 70 * u), (30 * u, 74 * u), (36 * u, 84 * u), (64 * u, 84 * u), (70 * u, 74 * u), (94 * u, 70 * u), (94 * u, 100 * u), (6 * u, 100 * u)], fill=c), hx(sp.get('braue', '#444444'), 60), 2.6))
    # Tuschekontur am Kopfrand
    d = ImageDraw.Draw(im); im.resize((G, G), Image.LANCZOS).save(ziel, compress_level=2)
TAU_ = 2 * math.pi
