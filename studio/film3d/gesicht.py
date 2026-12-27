"""Gemalte Gesichter (PIL): Mandelaugen mit dickem Lidstrich, kräftige Brauen, kleine Nase, kleiner Mund. Transparentes Bild für die Kopf-Vorderseite."""
import math, os, hashlib, json
from PIL import Image, ImageDraw, ImageFilter
G = 1024; SS = 2
def bez(P, n=24):
    r = []
    for i in range(n + 1):
        t = i / n; Q = [tuple(map(float, p)) for p in P]
        while len(Q) > 1: Q = [(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) for a, b in zip(Q, Q[1:])]
        r.append(Q[0])
    return r
def strich(d, pts, w0, w1, c, spitz=True):
    """Pinselstrich: Breite w0 in der Mitte, an den Enden w1"""
    n = len(pts)
    for i in range(n - 1):
        for k in range(6):
            t = (i + k / 6) / (n - 1); x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k / 6; y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k / 6; w = (w1 + (w0 - w1) * math.sin(math.pi * t) ** 0.6) if spitz else w0; d.ellipse((x - w / 2, y - w / 2, x + w / 2, y + w / 2), fill=c)
# auf: Lidöffnung, br: Brauenhöhe, wi: Brauenwinkel (+ = innen hoch, traurig), mu: Mund, mw: Mundbreite, un: Unterlid hoch
AUSDRUCK = {
 'neutral': dict(auf=1.0, br=0, wi=.10, mu='strich', mw=1.0), 'froh': dict(auf=.95, br=.15, wi=.05, mu='lachen', mw=1.25, un=.18), 'laecheln': dict(auf=.95, br=.1, wi=.05, mu='bogen', mw=1.15, un=.1),
 'traurig': dict(auf=.78, br=.1, wi=.62, mu='runter', mw=1.0), 'muede': dict(auf=.5, br=-.1, wi=.35, mu='strich', mw=.9), 'schock': dict(auf=1.38, br=.7, wi=.25, mu='o', mw=1.0), 'angst': dict(auf=1.25, br=.5, wi=.7, mu='zitter', mw=1.1),
 'wut': dict(auf=.78, br=-.45, wi=-.75, mu='zaehne', mw=1.1), 'ernst': dict(auf=.82, br=-.25, wi=-.3, mu='strich', mw=1.0), 'redet': dict(auf=1.0, br=.1, wi=.12, mu='auf', mw=1.0), 'redet2': dict(auf=1.0, br=.15, wi=.12, mu='halb', mw=1.0), 'schief': dict(auf=.85, br=.1, wi=-.1, mu='schief', mw=1.1),
 'zu': dict(auf=0, br=.05, wi=.15, mu='strich', mw=1.0), 'zu_redet': dict(auf=0, br=.2, wi=.15, mu='auf', mw=1.0), 'genuss': dict(auf=0, br=.25, wi=.15, mu='bogen', mw=1.2), 'gruselig': dict(auf=1.32, br=.45, wi=-.05, mu='grinsen', mw=2.0), 'weint': dict(auf=.6, br=.25, wi=.85, mu='runter', mw=1.25, traene=1),
 'staunt': dict(auf=1.25, br=.55, wi=.1, mu='oklein', mw=1.0), 'traurig_redet': dict(auf=.8, br=.15, wi=.65, mu='halb', mw=.9), 'wut_redet': dict(auf=.85, br=-.4, wi=-.7, mu='auf', mw=1.1), 'froh_redet': dict(auf=.95, br=.2, wi=.05, mu='auf', mw=1.2, un=.15)}
AUSDRUCK['zwinkert'] = dict(AUSDRUCK['laecheln'], zw=1)
def male(ziel, sp, au='neutral', blick=(0, 0), zu=0.0):
    """sp: iris, braue, haut, wimpern (bool), alt (bool), gross (Augengröße), blush, sommer, bart"""
    if sp.get('stil') == 'scharf': import scharf; return scharf.male(ziel, sp, au, blick, zu)
    A = AUSDRUCK[au]; g = G * SS; im = Image.new('RGBA', (g, g), (0, 0, 0, 0)); u = g / 100; gr = sp.get('gross', 1.0); auf = A['auf'] * (1 - zu); braun = sp.get('braue', '#3a2416'); dk = '#1c1210'
    def hx(h, a=255): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)) + (a,)
    haut = hx(sp.get('haut', '#f0c090'))[:3]; dunk = tuple(int(c * .55) for c in haut)
    d = ImageDraw.Draw(im)
    if sp.get('blush', .3) > 0:
        b = Image.new('RGBA', (g, g), (0, 0, 0, 0)); q = ImageDraw.Draw(b)
        for v in (-1, 1): q.ellipse((50 * u + v * 30 * u - 9 * u, 60 * u, 50 * u + v * 30 * u + 9 * u, 71 * u), fill=(235, 90, 80, int(55 * sp.get('blush', .3) / .3)))
        im = Image.alpha_composite(im, b.filter(ImageFilter.GaussianBlur(4 * u))); d = ImageDraw.Draw(im)
    if sp.get('sommer'):
        for i in range(12): v = -1 if i % 2 else 1; x = 50 * u + v * (17 + (i * 37 % 13)) * u; y = (58 + (i * 23 % 9)) * u; d.ellipse((x - .55 * u, y - .55 * u, x + .55 * u, y + .55 * u), fill=dunk + (120,))
    for v in (-1, 1):
        auf = 0 if A.get('zw') and v == 1 else A['auf'] * (1 - zu)
        cx = 50 * u + v * 20.5 * u; cy = 47 * u; bw = 10.2 * u * gr ** .6; h = 8.6 * u * gr; op = h * auf; X = lambda t: cx + v * t * bw
        if auf > .08:
            oben = bez([(X(-1), cy + .16 * h), (X(-.62), cy - 1.42 * op), (X(.55), cy - 1.5 * op), (X(1.08), cy - .1 * h)]); unten = bez([(X(1.08), cy - .1 * h), (X(.62), cy + 1.12 * op * (1 - A.get('un', 0) * 2)), (X(-.55), cy + 1.2 * op * (1 - A.get('un', 0) * 2)), (X(-1), cy + .16 * h)])
            m = Image.new('L', (g, g), 0); ImageDraw.Draw(m).polygon(oben + unten, fill=255); a = Image.new('RGBA', (g, g), (252, 250, 246, 255)); q = ImageDraw.Draw(a)
            ix = cx + blick[0] * 4.2 * u; iy = cy - .08 * h - blick[1] * 3.2 * u; r = 6.3 * u * gr * (0.86 if au in ('schock', 'gruselig', 'angst') else 1); I = hx(sp.get('iris', '#4a2c18')); q.ellipse((ix - r, iy - r, ix + r, iy + r), fill=tuple(int(c * .45) for c in I[:3]) + (255,)); q.ellipse((ix - .86 * r, iy - .86 * r, ix + .86 * r, iy + .86 * r), fill=I)
            li = tuple(min(255, int(c * 1.5 + 34)) for c in I[:3]); q.pieslice((ix - .8 * r, iy - .8 * r, ix + .8 * r, iy + .8 * r), 20, 160, fill=li + (255,)); q.ellipse((ix - .46 * r, iy - .46 * r, ix + .46 * r, iy + .46 * r), fill=(14, 9, 9, 255)); q.ellipse((ix - .5 * r, iy - .66 * r, ix + .06 * r, iy - .1 * r), fill=(255, 255, 255, 255)); q.ellipse((ix + .24 * r, iy + .26 * r, ix + .48 * r, iy + .5 * r), fill=(255, 255, 255, 210))
            sch = Image.new('RGBA', (g, g), (0, 0, 0, 0)); strich(ImageDraw.Draw(sch), oben, 4.4 * u, 3 * u, (70, 45, 60, 110)); a = Image.alpha_composite(a, sch.filter(ImageFilter.GaussianBlur(.9 * u))); im.paste(a, (0, 0), m); d = ImageDraw.Draw(im)
            strich(d, unten, .7 * u, .3 * u, hx(dk, 190)); strich(d, oben, 2.0 * u, .7 * u, hx(dk)); strich(d, [(x + v * .4 * u, y - (2.3 + .8 * (1 - auf)) * u) for x, y in oben[4:-3]], .55 * u, .2 * u, dunk + (150,))
        else:
            oben = bez([(X(-1), cy + .2 * h), (X(-.4), cy + .75 * h), (X(.5), cy + .75 * h), (X(1.05), cy + .1 * h)]); strich(d, oben, 1.7 * u, .7 * u, hx(dk))
        if sp.get('wimpern'):
            for t, l in ((-3, 3.6), (-6, 4.0), (-10, 3.0)): x, y = oben[t - 1] if auf > .08 else oben[t - 1]; strich(d, bez([(x, y), (x + v * l * .6 * u, y - l * .25 * u), (x + v * l * u, y - l * .8 * u)], 8), 1.1 * u, .4 * u, hx(dk), False)
        by = cy - (14.8 + 5.2 * A['br']) * u - (gr - 1) * 7 * u; w = A['wi'] * 5.4 * u; B = [(X(-1.02), by - w + .9 * u), (X(-.3), by - 2.6 * u - w * .4), (X(.5), by - 2.4 * u + w * .5), (X(1.22), by + 1.8 * u + w * .9)]; P = bez(B)
        for i in range(len(P) - 1):
            t = i / (len(P) - 1); wd = (3.5 * (1 - t) ** .7 + .9) * u * sp.get('brauen', 1)
            for k in range(6): x = P[i][0] + (P[i + 1][0] - P[i][0]) * k / 6; y = P[i][1] + (P[i + 1][1] - P[i][1]) * k / 6; d.ellipse((x - wd / 2, y - wd / 2, x + wd / 2, y + wd / 2), fill=hx(braun))
        if sp.get('alt'): strich(d, bez([(X(-.7), cy + 10.5 * u), (X(.1), cy + 13.5 * u), (X(.9), cy + 10.5 * u)]), .8 * u, .3 * u, dunk + (150,)); strich(d, bez([(50 * u + v * 34 * u, cy - 1 * u), (50 * u + v * 38 * u, cy + 1 * u), (50 * u + v * 40 * u, cy + 4 * u)]), .7 * u, .3 * u, dunk + (130,)); strich(d, bez([(50 * u + v * 13 * u, 66 * u), (50 * u + v * 17 * u, 71 * u), (50 * u + v * 17.5 * u, 77 * u)]), .8 * u, .3 * u, dunk + (150,))
        if A.get('traene'): x = cx + v * 3 * u; d.polygon(bez([(x, cy + 9 * u), (x - 3.2 * u, cy + 17 * u), (x, cy + 20.5 * u)]) + bez([(x, cy + 20.5 * u), (x + 3.2 * u, cy + 17 * u), (x, cy + 9 * u)]), fill=(150, 215, 255, 235)); d.ellipse((x - 1 * u, cy + 14 * u, x + .1 * u, cy + 17 * u), fill=(255, 255, 255, 230))
    strich(d, bez([(50.8 * u, 57.5 * u), (53.4 * u, 62.6 * u), (50.8 * u, 64 * u), (48.6 * u, 63.2 * u)]), 1.0 * u, .35 * u, dunk + (215,))
    mx, my, w = 50 * u, 74.5 * u, 8.2 * u * A['mw']; M = A['mu']; rot = (138, 42, 46, 255); lip = tuple(int(c * .42) for c in haut) + (255,)
    if M == 'strich': strich(d, bez([(mx - w, my), (mx, my + .7 * u), (mx + w, my - .2 * u)]), 1.15 * u, .5 * u, lip); strich(d, [(mx - 2.6 * u, my + 3.4 * u), (mx + 2.6 * u, my + 3.4 * u)], .7 * u, .3 * u, dunk + (110,))
    if M == 'bogen': strich(d, bez([(mx - w, my - 1.6 * u), (mx, my + 4 * u), (mx + w, my - 1.6 * u)]), 1.3 * u, .7 * u, lip)
    if M == 'runter': strich(d, bez([(mx - w, my + 2.4 * u), (mx, my - 3.2 * u), (mx + w, my + 2.4 * u)]), 1.3 * u, .6 * u, lip)
    if M == 'schief': strich(d, bez([(mx - w, my + .8 * u), (mx + .2 * w, my + 1.8 * u), (mx + w, my - 2.6 * u)]), 1.3 * u, .6 * u, lip)
    if M == 'zitter': strich(d, [(mx + w * (i / 12 - 1) , my + (1.2 * u if i % 4 < 2 else -.6 * u)) for i in range(25)], 1.2 * u, .6 * u, lip)
    if M in ('o', 'oklein'): r = (5.0 if M == 'o' else 3.0) * u; d.ellipse((mx - r * .82, my - r, mx + r * .82, my + r * 1.15), fill=rot, outline=lip, width=int(.9 * u)); d.ellipse((mx - r * .5, my + r * .3, mx + r * .5, my + r * 1.0), fill=(226, 110, 110, 255))
    if M in ('auf', 'halb', 'lachen', 'grinsen', 'zaehne'):
        o, t = {'auf': (1.2, 11), 'halb': (.6, 6), 'lachen': (-1.5, 10.5), 'grinsen': (-6.5, 14), 'zaehne': (3.5, 4.5)}[M]; E = -o; U = bez([(mx - w, my - 1.8 * u - (0 if o < 0 else -1) * u), (mx, my - o * u * .6 + (0 if o > 0 else 1.6 * u)), (mx + w, my - 1.8 * u - (0 if o < 0 else -1) * u)]) if M != 'grinsen' else bez([(mx - w, my - 6 * u), (mx - .5 * w, my + 2.5 * u), (mx + .5 * w, my + 2.5 * u), (mx + w, my - 6 * u)])
        L = bez([(mx + w, U[-1][1]), (mx + .7 * w, my + t * u), (mx - .7 * w, my + t * u), (mx - w, U[0][1])]); m = Image.new('L', (g, g), 0); ImageDraw.Draw(m).polygon(U + L, fill=255); a = Image.new('RGBA', (g, g), rot); q = ImageDraw.Draw(a); top = min(p[1] for p in U)
        if M == 'zaehne' : q.rectangle((0, 0, g, g), fill=(250, 248, 242, 255)); [q.line((mx + i * 3 * u, 0, mx + i * 3 * u, g), fill=(170, 160, 160, 255), width=int(.45 * u)) for i in range(-4, 5)]; q.line((0, my + 1.6 * u, g, my + 1.6 * u), fill=(120, 90, 90, 255), width=int(.6 * u))
        elif M == 'grinsen': q.rectangle((0, 0, g, g), fill=(252, 250, 246, 255)); [q.line((mx + i * 3.4 * u, 0, mx + i * 3.4 * u, g), fill=(190, 180, 180, 255), width=int(.35 * u)) for i in range(-6, 7)]
        else: q.polygon([(x, y - 4 * u) for x, y in U] + [(x, y + (2.4 if M != 'halb' else 1.4) * u) for x, y in U[::-1]], fill=(252, 250, 246, 255)); q.ellipse((mx - .6 * w, my + t * .42 * u, mx + .6 * w, my + t * 1.4 * u), fill=(226, 104, 108, 255))
        im.paste(a, (0, 0), m); d = ImageDraw.Draw(im); strich(d, U, 1.1 * u, .6 * u, lip); strich(d, L, .9 * u, .6 * u, lip)
    im = im.resize((G, G), Image.LANCZOS); im.save(ziel)
def bild(ordner, sp, au='neutral', blick=(0, 0), zu=0.0):
    blick = (round(blick[0] * 4) / 4, round(blick[1] * 4) / 4); zu = round(zu * 3) / 3; k = hashlib.md5(json.dumps([sp, au, blick, zu], sort_keys=True).encode()).hexdigest()[:12]; p = f'{ordner}/ges_{k}.png'
    if not os.path.exists(p): os.makedirs(ordner, exist_ok=True); male(p, sp, au, blick, zu)
    return p
