"""Helden in scharfem Anime-Block-Look: gemalte Kleidung mit Tuschelinien (Atlas je Kasten), feine Haarsträhnen, harte Schatten.
Held(name, haut, haar=(art, farbe, spitzenfarbe), ges={…}, kleid={…}) – gleiche Gelenke und pose() wie figur.Figur."""
from figur import *
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
import hashlib, os, json, sys, random as _r
OK = '/tmp/film3d_kleider'; PX = 460; TI = (13, 9, 14)
def hx(h): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
def mal(c, f): return tuple(max(0, min(255, int(x * f))) for x in c)
_RA = {}
def rausch(b, h, gr, saat=1):
    """Weiches Rauschen -1…1 (Größe gr in Pixeln)"""
    k = (b, h, gr, saat)
    if k not in _RA: R = np.random.default_rng(saat); q = Image.fromarray((R.random((h // gr + 3, b // gr + 3)) * 255).astype(np.uint8)).resize((b + 2 * gr, h + 2 * gr), Image.BICUBIC).crop((gr, gr, gr + b, gr + h)); _RA[k] = np.asarray(q, np.float32) / 127.5 - 1
    return _RA[k]
class Blatt:
    """Zeichenblatt für einen Kasten (w × d × h): Spalten vorn, rechts(+X), hinten, links(-X). Koordinaten in Einheiten, Mitte 0."""
    def __init__(s, w, d, h, saat=1): s.w, s.d, s.h = w, d, h; s.B = [w, d, w, d]; s.x0 = [0, w, w + d, 2 * w + d]; s.br = int(2 * (w + d) * PX); s.ho = int(h * PX); s.im = Image.new('RGB', (s.br, s.ho), (128, 128, 128)); s.R = _r.Random(saat); s.saat = saat; s.hoehe = Image.new('L', (s.br, s.ho), 128)
    def p(s, q, x, z): return ((s.x0[q] + s.B[q] / 2 + x) * PX, (s.h / 2 - z) * PX)
    def stoffart(s, c, art, maske=None):
        """Grundtuch als Feld: art tuch | leder | metall | haut | wolle | binde"""
        c = np.array(hx(c) if isinstance(c, str) else c, np.float32); b, h = s.br, s.ho; f = np.ones((h, b), np.float32); q = s.saat
        if art in ('tuch', 'wolle', 'binde'):
            f += .13 * rausch(b, h, 150, q) + .08 * rausch(b, h, 40, q + 1) + .07 * rausch(b, h, 3, q + 2); y, x = np.mgrid[0:h, 0:b]; f += .045 * np.sign(np.sin(x * TAU / 7)) * np.sign(np.sin(y * TAU / 7)); fa = np.sin((x + 90 * rausch(b, h, 170, q + 3)) * TAU / 165 + 2.4 * rausch(b, h, 220, q + 4)); f += .11 * np.clip(fa, -1, .4) * (y / h * .7 + .45)
        elif art == 'leder': f += .16 * rausch(b, h, 120, q) + .12 * rausch(b, h, 22, q + 1) + .10 * rausch(b, h, 5, q + 2); k = rausch(b, h, 9, q + 5); f -= .22 * (np.abs(k) < .05)
        elif art == 'metall': y, x = np.mgrid[0:h, 0:b]; f += .22 * rausch(b, h, 190, q) + .10 * rausch(b, h, 30, q + 1) + .06 * rausch(b, h, 4, q + 2) + .22 * np.sin(x * TAU / (PX * .9) + y * TAU / (PX * 2.2)); r = rausch(b, h, 13, q + 6); f -= .26 * np.clip(r - .55, 0, 1) * 2
        elif art == 'haut': f += .035 * rausch(b, h, 120, q) + .02 * rausch(b, h, 5, q + 1)
        o = np.clip(c[None, None] * f[..., None] + (f[..., None] - 1) * 24, 0, 255).astype(np.uint8); o = Image.fromarray(o)
        if maske is None: s.im = o
        else: s.im.paste(o, (0, 0), maske)
    def flaeche(s, q, P, c, art='tuch', rand=.022, tief=.10, hoch=14):
        """Fläche mit Tuscherand und gemaltem Schlagschatten; P = Eckpunkte (x, z)"""
        X = [s.p(q, *a) for a in P]; m = Image.new('L', s.im.size, 0); ImageDraw.Draw(m).polygon(X, fill=255); cl = Image.new('L', s.im.size, 0); ImageDraw.Draw(cl).rectangle((s.x0[q] * PX, 0, (s.x0[q] + s.B[q]) * PX, s.ho), fill=255); m = ImageChops_mul(m, cl)
        if tief: sh = m.filter(ImageFilter.GaussianBlur(tief * PX * .35)); sh = sh.transform(sh.size, Image.AFFINE, (1, 0, 0, 0, 1, -tief * PX * .5)); s.im = Image.composite(Image.new('RGB', s.im.size, TI), s.im, ImageChops_mul(sh.point(lambda v: int(v * .62)), cl))
        s.stoffart(c, art, m); s.hoehe.paste(128 + hoch, (0, 0), m); rand and s.linie(q, list(P) + [P[0]], rand); return m
    def linie(s, q, P, b=.02, c=TI, schwung=.0):
        d = ImageDraw.Draw(s.im); X = [s.p(q, *a) for a in P]; d.line(X, fill=c, width=max(1, int(b * PX)), joint='curve'); r = b * PX / 2; [d.ellipse((x - r, y - r, x + r, y + r), fill=c) for x, y in X]
    def pinsel(s, q, P, b=.03, c=TI): strich(ImageDraw.Draw(s.im), gesicht.bez([s.p(q, *a) for a in P], 26), b * PX, b * PX * .15, c + (255,) if len(c) == 3 else c)
    def naht(s, q, P, c=(196, 176, 140), l=.05):
        for a, b in zip(P, P[1:]):
            n = max(1, int(math.hypot(b[0] - a[0], b[1] - a[1]) / l / 1.8)); [s.linie(q, [(lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)), (lerp(a[0], b[0], (i + .55) / n), lerp(a[1], b[1], (i + .55) / n))], .012, c) for i in range(n)]
    def ring(s, z, hoehe, c, art='leder', rand=.02, seiten=(0, 1, 2, 3)): [s.flaeche(q, [(-s.B[q] / 2 - .01, z), (s.B[q] / 2 + .01, z), (s.B[q] / 2 + .01, z + hoehe), (-s.B[q] / 2 - .01, z + hoehe)], c, art, 0) or (s.linie(q, [(-s.B[q] / 2, z), (s.B[q] / 2, z)], rand), s.linie(q, [(-s.B[q] / 2, z + hoehe), (s.B[q] / 2, z + hoehe)], rand)) for q in seiten]
    def schnalle(s, q, x, z, b=.17, h=.15, c=(206, 170, 96)): s.linie(q, [(x - b, z - h), (x + b, z - h), (x + b, z + h), (x - b, z + h), (x - b, z - h)], .085); s.linie(q, [(x - b, z - h), (x + b, z - h), (x + b, z + h), (x - b, z + h), (x - b, z - h)], .048, c); s.linie(q, [(x - b, z), (x + b * .6, z)], .05); s.linie(q, [(x - b, z), (x + b * .6, z)], .026, c); s.linie(q, [(x - b * .7, z + h), (x + b * .5, z + h)], .014, (255, 240, 200))
    def niete(s, q, x, z, r=.035, c=(200, 196, 190)): d = ImageDraw.Draw(s.im); X, Y = s.p(q, x, z); k = r * PX; d.ellipse((X - 1.45 * k, Y - 1.45 * k, X + 1.45 * k, Y + 1.45 * k), fill=TI); d.ellipse((X - k, Y - k, X + k, Y + k), fill=mal(c, .7)); d.ellipse((X - .7 * k, Y - .8 * k, X + .3 * k, Y + .2 * k), fill=c)
    def falten(s, q, n=6, st=1.0, dunkel=None, seite=None):
        """Handgezogene Knitterfalten: dunkler Strich, daneben Licht"""
        b, h = s.B[q] / 2, s.h / 2
        for i in range(n): v = s.R.choice((-1, 1)); z = s.R.uniform(-h * .85, h * .8); l = s.R.uniform(.25, .6) * st; x = v * b; P = [(x, z), (x - v * l * .5, z - .10 * st), (x - v * l, z - s.R.uniform(.02, .30) * st)]; s.pinsel(q, P, .040 * st, dunkel or TI); s.pinsel(q, [(a - v * .01, c - .035) for a, c in P[:]], .018 * st, (255, 255, 255, 60)[:3] if False else s.hell(q, P[1]))
    def hell(s, q, p): X, Y = s.p(q, *p); X = min(s.br - 1, max(0, int(X))); Y = min(s.ho - 1, max(0, int(Y) + 12)); return mal(s.im.getpixel((X, Y)), 1.35)
    def dreck(s, st=.35, c=(38, 26, 22)): m = np.clip(rausch(s.br, s.ho, 70, s.saat + 9) * .7 + rausch(s.br, s.ho, 14, s.saat + 10) * .45 - .28 + .5 * np.linspace(-.4, 1, s.ho)[:, None], 0, 1) * 255 * st; s.im = Image.composite(Image.new('RGB', s.im.size, c), s.im, Image.fromarray(m.astype(np.uint8)))
    def abnutzung(s, st=.5): m = np.clip(rausch(s.br, s.ho, 26, s.saat + 11) * .6 + rausch(s.br, s.ho, 5, s.saat + 12) * .6 - .55, 0, 1) * 255 * st; s.im = Image.composite(ImageEnhance.Brightness(s.im).enhance(1.9), s.im, Image.fromarray(m.astype(np.uint8)))
    def kanten(s, b=.034, tiefe=.42):
        """Tuschekontur um jede Seite + dunkler Verlauf zu den Ecken (gemalte Umgebungsschatten)"""
        y, x = np.mgrid[0:s.ho, 0:s.br].astype(np.float32); f = np.zeros((s.ho, s.br), np.float32)
        for q in range(4): a, e = int(s.x0[q] * PX), int((s.x0[q] + s.B[q]) * PX); r = np.minimum(np.minimum(x[:, a:e] - a, e - x[:, a:e]), np.minimum(y[:, a:e], s.ho - y[:, a:e])); f[:, a:e] = np.clip(1 - r / (.20 * PX), 0, 1) ** 2 * tiefe
        A = np.asarray(s.im, np.float32) * (1 - f[..., None]); s.im = Image.fromarray(A.astype(np.uint8))
        for q in range(4): w, h = s.B[q] / 2, s.h / 2; s.linie(q, [(-w, -h), (w, -h), (w, h), (-w, h), (-w, -h)], b)
    def fertig(s, name, st, w=None, d=None, h=None, r=.055, pos=(0, 0, 0), eltern=None, rau=.62, metall=0.0, glanz=.35):
        p = s.pfad; k = p[-20:-4]; w, d, h = w or s.w, d or s.d, h or s.h; o = kastenuv(name, w, d, h, r, s); m = malstoff('k' + k, p, rau, metall, glanz); o.data.materials.append(m); o.location = pos; o.parent = eltern; return o
def ImageChops_mul(a, b): from PIL import ImageChops; return ImageChops.multiply(a, b)
def strich(*a, **k): import scharf; return scharf.strich(*a, **k)
def malstoff(name, pfad, rau=.62, metall=0.0, glanz=.35, licht=0.0):
    if name in STOFFE: return STOFFE[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); P = K.neu('ShaderNodeBsdfPrincipled'); T = K.neu('ShaderNodeTexImage', {'Vector': K.neu('ShaderNodeTexCoord').outputs['UV']}, extension='EXTEND', interpolation='Cubic'); T.image = bpy.data.images.load(pfad, check_existing=True); K.l.new(T.outputs[0], P.inputs['Base Color']); P.inputs['Roughness'].default_value = rau; P.inputs['Metallic'].default_value = metall; P.inputs['Specular IOR Level'].default_value = glanz
    K.l.new(K.neu('ShaderNodeBump', {'Strength': .45, 'Distance': .03, 'Height': K.neu('ShaderNodeRGBToBW', {0: T.outputs[0]}).outputs[0]}).outputs[0], P.inputs['Normal']); K.l.new(P.outputs[0], aus.inputs[0]); STOFFE[name] = m; return m
def kastenuv(name, w, d, h, r, B, seg=3):
    P, F = kasten(w, d, h, r, seg); me = bpy.data.meshes.new(name); me.from_pydata(P.tolist(), [], F); uv = me.uv_layers.new(); G = 2 * (B.w + B.d)
    for f in me.polygons:
        n = f.normal; f.use_smooth = True; q = (0 if n.y < 0 else 2) if abs(n.y) >= abs(n.x) - 1e-4 else (1 if n.x > 0 else 3)
        if abs(n.z) > .9: q = 0
        for i in f.loop_indices:
            x, y, z = P[me.loops[i].vertex_index]; a = {0: x, 1: y, 2: -x, 3: -y}[q] / (w if q in (0, 2) else d); z = z / h
            if abs(n.z) > .9: z = (.5 - .06 * (1 - abs(y / d) * 2) - .03) * (1 if n.z > 0 else -1)
            uv.data[i].uv = ((B.x0[q] + B.B[q] * min(.997, max(.003, a + .5))) / G, z + .5)
    me.set_sharp_from_angle(angle=math.radians(40)); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); q = o.modifiers.new('w', 'WEIGHTED_NORMAL'); q.keep_sharp = True; return o
# ------------------------------------------------ feine Haare
def haarstoff(c, c2=None):
    n = 'fein' + c + (c2 or '')
    if n in STOFFE: return STOFFE[n]
    m = bpy.data.materials.new(n); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); P = K.neu('ShaderNodeBsdfPrincipled'); K.l.new(P.outputs[0], aus.inputs[0]); a = K.neu('ShaderNodeAttribute', attribute_name='laengs').outputs[1]; x = K.neu('ShaderNodeSeparateXYZ', {0: a}); t = x.outputs[0]; r = x.outputs[1]
    b = K.rampe(t, [(0, rgb(klar(c, .42))), (.30, rgb(klar(c, .85))), (.62, rgb(c)), (1.0, rgb(c2 or klar(c, .62)))]); h = K.neu('ShaderNodeHueSaturation', {'Value': K.neu('ShaderNodeMapRange', {0: r, 1: 0, 2: 1, 3: .55, 4: 1.45}).outputs[0], 'Color': b}).outputs[0]
    g = K.rechne('MULTIPLY', K.neu('ShaderNodeMapRange', {0: K.rechne('ABSOLUTE', K.rechne('SUBTRACT', K.rechne('ADD', t, K.rechne('MULTIPLY', K.rechne('SUBTRACT', r, .5), .16)), .40)), 1: .0, 2: .075, 3: .85, 4: 0.0}).outputs[0], K.rechne('GREATER_THAN', r, .30)); K.l.new(K.mix(g, h, rgb(klar(c, 2.3 if max(hx(c)) < 120 else 1.35)) if max(hx(c)) > 40 else (.16, .17, .26, 1)), P.inputs['Base Color']); P.inputs['Roughness'].default_value = .5; P.inputs['Specular IOR Level'].default_value = .35; STOFFE[n] = m; return m
def feinhaar(art, c, c2=None, saat=3, eltern=None, w=1.25, d=1.2, h=1.12):
    """Hunderte dünne, spitze Strähnen in Büscheln. art: wild | lang | bob | zurueck | kurz | pony_lang"""
    R = _r.Random(saat); W, D, H = w / 2, d / 2, h / 2; o = H + .10; P = []; F = []; A = []; J = lambda q: R.uniform(-q, q)
    def huelle(a, z, dick):
        e = 3.2; ca, sa = math.cos(a), math.sin(a); r = (abs(sa / (W + dick)) ** e + abs(ca / (D + dick)) ** e) ** (-1 / e); f = 1.0
        if z > .02: q = min(1, (z - .02) / (o + dick * .7 - .02)); f = max(0, 1 - q ** 2.5) ** (1 / 2.5)
        return np.array([r * f * sa, -r * f * ca, z])
    def faden(pts, b, rr):
        n = len(pts) - 1; q = rohr(pts, [b * (1 if i < n * .45 else max(.03, 1 - ((i / n - .45) / .55) ** 1.4)) * (.55 + .45 * min(1, 4 * i / n)) for i in range(n + 1)], 5, True, .55, [p / (np.linalg.norm(p) + 1e-6) for p in np.array(pts)]); k = len(P) and sum(map(len, P)); P.append(q[0]); F.extend(tuple(v + k for v in f) for f in q[1]); A.append(np.stack([np.repeat(np.linspace(0, 1, n + 1), 5), np.full((n + 1) * 5, rr), np.zeros((n + 1) * 5)], 1))
    def bueschel(a0, a1, z1, br, dick, raus=.10, n=6, bogen=0.0, hub=.0, scheitel=(0, .12), start=.97, nach=0.0):
        """Büschel aus n Fäden, laufen zur gemeinsamen Spitze zusammen"""
        S = np.array([scheitel[0] + J(.05), scheitel[1] + J(.05), o + dick * .6]); m = 11
        for j in range(n):
            s = (j / max(1, n - 1) - .5) * 2; dz = J(.07); da = J(.03); rr = R.random(); pts = []; dk = dick + J(.03) - abs(s) * .02
            for i in range(m + 1):
                t = i / m; q = t ** .85; a = a0 + (a1 - a0) * q + s * br * (math.sin(PI * min(1, .12 + t * .80)) ** .8) * (1 - .35 * t) + da; z = lerp((o + dk * .6) * start, z1 + dz * t, t ** 1.6); p = huelle(a, z, dk + raus * t * t + bogen * math.sin(PI * t)); k = max(0, 1 - t * 4.0); p = p * (1 - k) + S * k; p[2] += hub * math.sin(PI * min(1, t * 1.7)) + nach * t * t; pts.append(p)
            faden(pts, .046 + R.random() * .022, rr)
    def zacke(a, r, l, ri, n=5, b=.05):
        """abstehende Spitze oben: Wurzel auf dem Kopf, Spitze in Richtung ri"""
        x, y = r * W * math.sin(a), -r * D * math.cos(a) + .05; z = o - .12 * r * r; ri = np.array(ri, float)
        for j in range(n): q = np.array([J(.10), J(.10), 0]); p0 = np.array([x, y, z - .10]) + q; e = np.array([x, y, z]) + ri * l * (1 + J(.18)) + q * .25; mi = (p0 + e) / 2 + np.array([0, 0, .22 * l]); faden([(1 - t) ** 2 * p0 + 2 * t * (1 - t) * mi + t * t * e for t in np.linspace(0, 1, 9)], b * (.8 + .5 * R.random()), R.random())
    st = haarstoff(c, c2); lang = {'wild': -.30, 'kurz': -.12, 'zurueck': -.38, 'bob': -.68, 'lang': -1.75, 'pony_lang': -1.75}[art]
    for i in range(20): a = TAU * i / 20; bueschel(a, a + J(.05), (.30 if math.cos(a) > .5 else lang * .5 if lang > -1 else -.4), .20, .05, .0, 6)  # Unterlage, deckt den Kopf
    k = 26 if lang < -1 else 24
    for l in range(3 if lang < -1 else 3):
        for i in range(k): a = .92 + (TAU - 1.84) * (i + .5 + .33 * l) / k + J(.07); bueschel(a, a + J(.16), lang * (1 - .26 * l) + J(.12), .13, .11 + .065 * l, .06 + (.12 if art == 'wild' else .02) * R.random(), 6, 0.02)
    if art in ('wild', 'kurz', 'bob', 'lang', 'pony_lang'):
        n = 15; tief = {'wild': .02, 'kurz': .22, 'bob': .16, 'lang': .14, 'pony_lang': .10}[art]
        for l in range(2):
            for i in range(n): t = i / (n - 1); a = lerp(-.98, .98, t) + J(.05); u = abs(a) / .98; bueschel(a * .55, a + (.10 if a > 0 else -.10) + J(.08), tief + (.16 if (i + l) % 3 == 1 else 0) - .30 * u ** 2 + J(.05) + .10 * l, .085, .12 + .06 * l, .05 + .04 * (i % 2), 5, .02, .03, (.06, .05))
    if art == 'wild':
        for i in range(46): a = R.random() * TAU; r = R.random() ** .6 * .98; zacke(a, r, R.uniform(.30, .62) * (1.1 if math.cos(a) < 0 else .85), (math.sin(a) * (.35 + .55 * r) + J(.2), -math.cos(a) * (.25 + .5 * r) + .12 + J(.2), 1.0 - .55 * r), 5)
        for i in range(16): a = 1.15 + (TAU - 2.3) * i / 15 + J(.08); q = huelle(a, .25 + J(.2), .1); zacke(a, 1.05, R.uniform(.30, .55), (math.sin(a) * 1.0, -math.cos(a) * 1.0, -.10 + J(.3)), 5)
    if art == 'kurz':
        for i in range(60): a = R.random() * TAU; r = R.random() ** .55 * .95; zacke(a, r, R.uniform(.16, .28), (math.sin(a) * .3 + J(.2), -.55, .9 - .3 * r), 4, .042)
    if art == 'zurueck':
        for l in range(3):
            for i in range(24): x = lerp(-W, W, i / 23) * .97; k = 1 - .35 * (x / W) ** 2; [faden([huelle(math.atan2(x, D), .36 + .07 * l * k + J(.02), .02 + .03 * l), (x * 1.01, -D * .72 + J(.03), H + .13 + (.10 + .07 * l) * k), (x * 1.0, -.10, H + .16 + (.10 + .05 * l) * k + J(.02)), (x * .97, D * .7, H + .02 + .07 * l), (x * .94, D + .14 + .05 * l, .08), (x * .82 + J(.08), D + .16 + .06 * l, -.42 - .14 * l + J(.1))], .050, R.random()) for _ in range(2)]
        for v, z in ((.22, .02), (.34, -.12), (-.30, .10)): bueschel(v * .5, v, z, .035, .17, .08, 4, .05, .05, (.05, -.2))
    if art in ('lang', 'pony_lang'):
        for v in (-1, 1): [bueschel(v * (.80 + .07 * q), v * (.93 + .05 * q), -.95 - .22 * q + J(.1), .06, .17, .05, 5) for q in range(3)]
    V = np.concatenate(P); me = bpy.data.meshes.new('feinhaar'); me.from_pydata(V.tolist(), [], F); me.materials.append(st); me.polygons.foreach_set('use_smooth', [True] * len(F)); a = me.attributes.new('laengs', 'FLOAT_VECTOR', 'POINT'); a.data.foreach_set('vector', np.concatenate(A).astype(np.float32).ravel()); me.update(); q = bpy.data.objects.new('feinhaar', me); bpy.context.scene.collection.objects.link(q); q.parent = eltern; q.location = (0, 0, .60); return q
# ------------------------------------------------ Kleidung malen
def rumpf_malen(k, H, saat):
    B = Blatt(1.98, .98, 1.98, saat); a = k['art']; c = k['c']; c2 = k.get('c2', '#8d8a86'); gu = k.get('gurt', '#4a2a1a'); mt = hx(k.get('metall', '#c8a860')); w, h = .99, .99
    if a == 'held':  # offener dunkler Mantel über gewickeltem Hemd, Schnürung, Schräggurt
        B.stoffart(c, 'tuch'); B.flaeche(0, [(-.52, .99), (.52, .99), (.40, -.60), (-.36, -.60)], c2, 'tuch', .02, .10); B.flaeche(0, [(-.30, .99), (.30, .99), (.05, .34)], H, 'haut', .024, .07); B.pinsel(0, [(-.16, .90), (-.05, .82), (-.02, .74)], .018, mal(hx(H), .5)); B.pinsel(0, [(.16, .90), (.05, .82), (.03, .74)], .018, mal(hx(H), .5))
        for i in range(6): z = .22 - .15 * i; B.pinsel(0, [(-.42 + .02 * i, z + .10), (0, z - .06), (.42, z + .07)], .022); B.pinsel(0, [(-.40, z + .065), (0, z - .095), (.40, z + .035)], .012, B.hell(0, (0, z)))
        for v in (-1, 1):
            B.flaeche(0, [(v * .56, .99), (v * .36, .99), (v * .10, .30), (v * .30, .16), (v * .50, .40)][::v], mal(hx(c), 1.35), 'leder', .024, .12); B.naht(0, [(v * .44, .94), (v * .20, .32), (v * .31, .24)], (150, 134, 110)); B.linie(0, [(v * .42, .16), (v * .40, -.62)], .03); B.naht(0, [(v * .50, .10), (v * .48, -.58)], (120, 106, 92))
        for i in range(4): z = .10 - .17 * i; [B.niete(0, v * .47, z, .028, (170, 160, 150)) for v in (-1, 1)]; B.linie(0, [(-.47, z), (.47, z - .10)], .036); B.linie(0, [(-.47, z), (.47, z - .10)], .018, (128, 92, 60)); B.linie(0, [(.47, z), (-.47, z - .10)], .036); B.linie(0, [(.47, z), (-.47, z - .10)], .018, (150, 108, 70))
        B.falten(1, 6); B.falten(3, 6); B.falten(2, 8); B.linie(2, [(0, .99), (.02, -.6)], .02); B.flaeche(2, [(-.55, .2), (-.15, .28), (-.10, -.16), (-.50, -.22)], mal(hx(c), 1.5), 'tuch', .018, .05); B.naht(2, [(-.52, .17), (-.18, .24), (-.14, -.13), (-.47, -.18), (-.52, .17)], (170, 150, 120))
        for q, P in ((0, [(-.99, .84), (-.80, .99), (.99, -.42), (.99, -.66)]), (2, [(.99, .84), (.80, .99), (-.99, -.42), (-.99, -.66)])): B.flaeche(q, P, gu, 'leder', .024, .10); B.naht(q, [((P[0][0] * .93 + P[1][0] * .07), P[0][1]), (P[3][0], P[3][1] + .05)], (160, 120, 80)); B.naht(q, [(P[1][0], P[1][1] - .05), (P[2][0], P[2][1] - .05)], (160, 120, 80))
        B.schnalle(0, .33, .10, .13, .12, mt); B.ring(-.86, .27, gu); B.schnalle(0, 0, -.725, .16, .14, mt); [B.niete(q, x, -.725, .03, mt) for q in range(4) for x in np.linspace(-B.B[q] / 2 + .14, B.B[q] / 2 - .14, 7 if q in (0, 2) else 4) if q != 0 or abs(x) > .25]
    if a == 'rin':  # gewickelte Jacke mit Schärpe
        B.stoffart(c, 'tuch'); B.flaeche(0, [(-.34, .99), (.34, .99), (.04, .40)], c2, 'tuch', .022, .06); B.flaeche(0, [(-.20, .99), (.20, .99), (.02, .66)], H, 'haut', .022, .05)
        B.flaeche(0, [(.40, .99), (.20, .99), (-.62, -.30), (-.40, -.30)], mal(hx(c), 1.7), 'leder', .026, .10); B.naht(0, [(.30, .97), (-.50, -.28)], (214, 190, 140)); B.flaeche(0, [(-.40, .99), (-.20, .99), (.03, .62), (-.07, .46)], mal(hx(c), 1.7), 'leder', .026, .08)
        B.falten(0, 5); [B.falten(q, 7) for q in (1, 2, 3)]; B.ring(-.62, .42, k.get('schaerpe', '#8a1c22'), 'tuch'); [B.pinsel(q, [(-B.B[q] / 2, -.60 + .10 * i), (0, -.55 + .10 * i), (B.B[q] / 2, -.61 + .10 * i)], .016) for q in range(4) for i in range(1, 4)]; [B.linie(q, [(-B.B[q] / 2, -.41), (B.B[q] / 2, -.41)], .06) or B.linie(q, [(-B.B[q] / 2, -.41), (B.B[q] / 2, -.41)], .03, mt) for q in range(4)]
    if a in ('general', 'wache', 'legende'):  # Rüstung
        lm = k.get('art2', 'metall'); B.stoffart(k.get('unter', '#2a2024'), 'tuch'); [B.linie(q, [(-1, z), (1, z)], .012, (70, 60, 60)) for q in range(4) for z in np.arange(-.9, .9, .09)]; [B.linie(q, [(x, -1), (x, 1)], .012, (70, 60, 60)) for q in range(4) for x in np.arange(-.95, 1, .09)]
        for q in (0, 2):
            B.flaeche(q, [(-.86, .99), (-.30, .99), (0, .80), (.30, .99), (.86, .99), (.92, .30), (.60, -.22), (0, -.40), (-.60, -.22), (-.92, .30)], c, lm, .034, .14, 40); B.linie(q, [(0, .80), (0, -.40)], .03); B.linie(q, [(.022, .78), (.022, -.36)], .014, B.hell(q, (.1, .2))); B.linie(q, [(-.78, .92), (-.34, .92), (0, .70), (.34, .92), (.78, .92)], .065); B.linie(q, [(-.78, .92), (-.34, .92), (0, .70), (.34, .92), (.78, .92)], .036, mt); P = [(-.84, .28), (-.55, -.15), (0, -.32), (.55, -.15), (.84, .28)]; B.linie(q, P, .065); B.linie(q, P, .036, mt)
            [B.pinsel(q, [(v * .74, .55), (v * .42, .12), (v * .10, .10)], .034) for v in (-1, 1)]; [B.niete(q, v * x, z, .032, mt) for v in (-1, 1) for x, z in ((.78, .75), (.80, .45), (.62, .0), (.30, -.15))]
            for i in range(3): z = -.34 - .16 * i; B.flaeche(q, [(-.80 + .05 * i, z + .10), (0, z - .04), (.80 - .05 * i, z + .10), (.76 - .05 * i, z - .08), (0, z - .22), (-.76 + .05 * i, z - .08)][::-1], mal(hx(c), .9 - .06 * i), lm, .026, .08, 26)
        if k.get('wappen'): P = [(0, .62), (.13, .36), (.05, .38), (.09, .10), (0, .0), (-.09, .10), (-.05, .38), (-.13, .36)]; B.flaeche(0, P[::-1], k['wappen'], 'metall', .03, .05)
        B.ring(-.88, .26, gu); B.schnalle(0, 0, -.75, .17, .14, mt); [B.flaeche(q, [(-.36, z + .10), (.36, z + .10), (.36, z - .12), (-.36, z - .12)][::-1], c, lm, .026, .08, 26) for q in (1, 3) for z in (.30, .02, -.26)]
    if a == 'volk':  # abgetragenes Hemd mit Weste
        B.stoffart(c2, 'tuch'); [B.flaeche(q, [(v * .99, .99), (v * .34, .99), (v * .22, .1), (v * .30, -.7), (v * .99, -.7)][::-v], c, k.get('art2', 'leder'), .026, .10) for q in (0, 2) for v in (-1, 1)]; [B.flaeche(q, [(-.49, .99), (-.49, -.7), (.49, -.7), (.49, .99)], c, k.get('art2', 'leder'), .02, 0) for q in (1, 3)]; B.flaeche(0, [(-.16, .99), (.16, .99), (0, .62)], H, 'haut', .02, .05)
        [B.linie(0, [(-.24, .30 - .2 * i), (.24, .22 - .2 * i)], .03) or B.linie(0, [(-.24, .30 - .2 * i), (.24, .22 - .2 * i)], .015, (150, 116, 80)) for i in range(4)]; B.falten(1, 4); B.falten(3, 4); B.falten(2, 7); B.falten(0, 4); B.ring(-.86, .2, gu); B.schnalle(0, 0, -.76, .12, .11, mt)
    B.dreck(k.get('dreck', .4)); B.abnutzung(.35 if a in ('general', 'wache', 'legende') else .16); B.kanten(); return B
def arm_malen(k, H, saat, v):
    B = Blatt(.94, .94, 2.04, saat); a = k.get('arm', 'binde'); c = k.get('ca', k['c']); B.stoffart(H, 'haut'); Q = range(4); b = .47; mt = hx(k.get('metall', '#c8a860'))
    if a == 'binde':  # kurzer zerrissener Ärmel, bandagierter Unterarm
        for q in Q: Z = [(-b, 1.02)] + [(-b + .94 * i / 7, .30 - (.13 if i % 2 else 0) - B.R.uniform(0, .07)) for i in range(8)] + [(b, 1.02)]; B.flaeche(q, Z, c, 'tuch', .028, .12); B.falten(q, 0); B.pinsel(q, [(-b, .75), (0, .60), (b, .72)], .03); B.pinsel(q, [(b, .55), (.1, .46), (-.2, .52)], .024)
        for q in Q:
            for i in range(7): z = -.02 - .125 * i; s = .05 * (1 if i % 2 else -1); B.flaeche(q, [(-b - .01, z + .075 + s), (b + .01, z + .075 - s), (b + .01, z - .075 - s), (-b - .01, z - .075 + s)][::-1], (206, 192, 168) if i % 3 else (188, 172, 146), 'binde', .016, .04)
        B.pinsel(0, [(.2, -.1), (.24, -.3), (.2, -.36)], .03, (120, 84, 60)); f0 = -.93
    elif a == 'aermel':
        for q in Q: B.flaeche(q, [(-b, 1.02), (-b, -.62), (b, -.62), (b, 1.02)], c, 'tuch', 0, .10)
        for q in Q: B.falten(q, 7, .8)
        B.ring(-.78, .22, k.get('cb', '#4a2a1a'), 'leder'); [B.naht(q, [(-b, -.60), (b, -.60)], (190, 160, 110)) for q in Q]
        if k.get('armband', 1): B.ring(.02, .11, k.get('cb', '#4a2a1a'), 'leder'); [B.niete(q, x, .075, .026, mt) for q in Q for x in (-.3, -.1, .1, .3)]
    elif a == 'platten':
        for q in Q: B.flaeche(q, [(-b, 1.02), (-b, -1.02), (b, -1.02), (b, 1.02)], k.get('unter', '#2a2024'), 'leder', 0, 0)
        for q in Q:
            for i in range(4): z = .92 - .30 * i; B.flaeche(q, [(-b, z), (-b, z - .24), (0, z - .33), (b, z - .24), (b, z)], mal(hx(k['c']), 1 - .05 * i), k.get('art2', 'metall'), .03, .12, 34); B.linie(q, [(-b, z - .20), (0, z - .28), (b, z - .20)], .024, mt); B.niete(q, 0, z - .08, .034, mt)
            B.flaeche(q, [(-.40, -.34), (-.34, -.92), (.34, -.92), (.40, -.34)], k['c'], k.get('art2', 'metall'), .032, .12, 34); B.linie(q, [(0, -.34), (0, -.92)], .022); B.linie(q, [(-.36, -.42), (.36, -.42)], .03, mt)
    if a == 'nacht':  # Kaels wahre Haut: pechschwarz mit kaltem Licht in den Rissen
        for q in Q: B.flaeche(q, [(-b, 1.02), (-b, -1.02), (b, -1.02), (b, 1.02)], '#0b0a12', 'leder', 0, .05)
        for q in Q:
            for i in range(9):
                x, z = B.R.uniform(-.35, .35), B.R.uniform(-.95, .5); P = [(x, z)]
                for j in range(5): x += B.R.uniform(-.16, .16); z += B.R.uniform(-.18, .06); P.append((x, z))
                B.linie(q, P, .045, (20, 90, 120)); B.linie(q, P, .016, (190, 250, 255))
        for q in Q: Z = [(-b, 1.02)] + [(-b + .94 * i / 7, .42 - (.16 if i % 2 else 0) - B.R.uniform(0, .07)) for i in range(8)] + [(b, 1.02)]; B.flaeche(q, Z, c, 'tuch', .028, .12)
    if a in ('binde', 'aermel') and k.get('handschuh'): B.ring(-1.03, .34, k['handschuh'], 'leder')
    # Finger-Andeutung an der Hand vorn
    for q in Q:
        for x in (-.22, 0, .22): B.pinsel(q, [(x, -1.0), (x + .01, -.93), (x, -.86)], .022, mal(hx('#0b0a12' if a == 'nacht' else H), .45))
    B.dreck(.35); B.kanten(.034, .38); return B
def bein_malen(k, saat, v):
    B = Blatt(.96, .96, 2.0, saat); c = k.get('hose', '#3a3440'); st = k.get('stiefel', '#2e1e18'); Q = range(4); b = .48; mt = hx(k.get('metall', '#c8a860')); B.stoffart(c, 'tuch'); [B.falten(q, 7, .8) for q in Q]
    for q in Q: B.flaeche(q, [(-b, -.18), (-b, -1), (b, -1), (b, -.18)], st, 'leder', 0, .14); B.linie(q, [(-b, -.18), (b, -.18)], .034); B.naht(q, [(-b, -.25), (b, -.25)], (150, 116, 80))
    for z in (-.40, -.66): B.ring(z, .10, mal(hx(st), .6), 'leder'); B.schnalle(0, .18 * v, z + .05, .09, .075, mt)
    if k.get('knie', 'wickel') == 'wickel': [B.flaeche(q, [(-b, .16 - .11 * i), (b, .20 - .11 * i), (b, .08 - .11 * i), (-b, .04 - .11 * i)][::-1], mal(hx(c), 1.7), 'binde', .018, .05) for q in Q for i in range(3)]
    else: [B.flaeche(q, [(-.38, .30), (0, .42), (.38, .30), (.32, -.12), (0, -.28), (-.32, -.12)][::-1], k['c'], k.get('art2', 'metall'), .034, .14, 40) or B.linie(q, [(-.30, .24), (0, .34), (.30, .24)], .03, mt) or B.flaeche(q, [(-.36, -.24), (.36, -.24), (.30, -.86), (-.30, -.86)][::-1], k['c'], k.get('art2', 'metall'), .034, .10, 40) for q in Q]
    if k.get('beingurt', 1): B.ring(.52, .12, k.get('gurt', '#4a2a1a')); B.schnalle(0, 0, .58, .10, .085, mt)
    B.dreck(.55); B.kanten(.034, .4); return B
def _lager(fn, *a):
    """gemalte Kästen merken: gleiches Rezept -> gleiches Bild von der Platte"""
    q = open(__file__).read(); q = q[:q.index('class Held(Figur)')]; key = hashlib.md5((q + fn.__name__ + json.dumps(a, sort_keys=True, default=str)).encode()).hexdigest()[:16]; p = f'{OK}/r_{key}.png'; os.makedirs(OK, exist_ok=True); W = {'rumpf_malen': (1.98, .98, 1.98), 'arm_malen': (.94, .94, 2.04), 'bein_malen': (.96, .96, 2.0)}[fn.__name__]
    if os.path.exists(p): B = Blatt(*W); B.pfad = p; return B
    B = fn(*a); B.im.save(p + f'.{os.getpid()}.png', compress_level=1); os.replace(p + f'.{os.getpid()}.png', p); B.pfad = p; return B
class Held(Figur):
    def __init__(s, name, haut='#e2ae86', haar=('wild', '#d8d4dc', None), ges=None, kleid=None, gr=1.0, saat=3):
        s.name = name; s.haut = haut; s.gr = gr; s.ges = dict(stil='scharf', haut=haut, braue=klar(haar[1], .55)); s.ges.update(ges or {}); k = dict(art='held', c='#23202a'); k.update(kleid or {}); s.kleid = k
        s.w = punkt(name); s.w.scale = (gr,) * 3; s.rumpf = punkt(name + '_ru', s.w, (0, 0, 2.0)); s.kopf = punkt(name + '_ko', s.rumpf, (0, 0, 2.0)); s.armL = punkt(name + '_aL', s.rumpf, (1.5, 0, 1.62)); s.armR = punkt(name + '_aR', s.rumpf, (-1.5, 0, 1.62)); s.beinL = punkt(name + '_bL', s.w, (.5, 0, 2.0)); s.beinR = punkt(name + '_bR', s.w, (-.5, 0, 2.0)); met = k['art'] in ('general', 'wache', 'legende')
        _lager(rumpf_malen, k, haut, saat).fertig('rumpf', None, pos=(0, 0, 1.0), eltern=s.rumpf, rau=.40 if met else .72, glanz=.6 if met else .25)
        for v, P, q in ((1, s.armL, 1), (-1, s.armR, 2)): _lager(arm_malen, k, haut, saat + q, v).fertig('arm', None, pos=(0, 0, -.62), eltern=P, r=.10, rau=.42 if k.get('arm') == 'platten' else .70, glanz=.25)
        for v, P, q in ((1, s.beinL, 3), (-1, s.beinR, 4)): _lager(bein_malen, k, saat + q, v).fertig('bein', None, pos=(0, 0, -.98), eltern=P, rau=.66, glanz=.3); N = Netz('sohle'); t = stoff('sohle_dk', '#15100f', rau=.7); N.k(t, 1.02, 1.30, .16, 0, -.12, -1.92, .04); N.k(tuch(k.get('stiefel', '#2e1e18'), 'leder'), .98, .36, .36, 0, -.52, -1.68, .13, seg=4); N.fertig(P)
        w, h = 1.25, 1.12; N = Netz('kopf'); m, s.tex = kopfstoff(name, haut, gesicht.bild(ORD, s.ges, 'ernst'), w, h); kn = Knoten(m); pb = next(n for n in kn.n if n.type == 'BSDF_PRINCIPLED'); pb.inputs['Subsurface Weight'].default_value = 0; pb.inputs['Roughness'].default_value = .62; pb.inputs['Specular IOR Level'].default_value = .22; s.tex.interpolation = 'Cubic'; kn.l.new(kn.mix(kn.neu('ShaderNodeMapRange', {0: kn.neu('ShaderNodeRGBToBW', {0: s.tex.outputs[0]}).outputs[0], 1: .62, 2: .85, 3: 0.0, 4: 1.0}).outputs[0], (0, 0, 0, 1), s.tex.outputs[0]), pb.inputs['Emission Color']); pb.inputs['Emission Strength'].default_value = .14; N.add(kasten(w, 1.2, h, .17, 6), m); s.kopfnetz = N.fertig(s.kopf, (0, 0, .60)); N = Netz('hals'); N.k(hautst(klar(haut, .72)), .70, .68, .3, 0, 0, .02, .08); [N.add(kugel(.07, .13, .17, 12), hautst(haut), (v * .64, .04, .54)) for v in (-1, 1)]; N.fertig(s.kopf); s.haar = feinhaar(haar[0], haar[1], haar[2] if len(haar) > 2 else None, saat, s.kopf) if haar[0] != 'glatze' else None
        s.tuecher = []; [s._mehr(e) for e in k.get('extra', ())]; s.au = 'ernst'; s.blick = (0, 0); s.basis = {}
    def _mehr(s, e):
        a, c, *mehr = (e if isinstance(e, tuple) else (e, None)); N = Netz(a); k = s.kleid; ei = eisenst('#4a4e58'); go = eisenst(k.get('metall', '#c8a860'), .30)
        if a == 'kragen':  # hoher aufgestellter Mantelkragen
            t = tuch(c or klar(k['c'], 1.3), 'glatt'); [N.add(rohr([(v * .16 + v * .50 * math.sin(q), -.56 * math.cos(q) + .04, 2.02 + .22 * math.sin(q * .5 + .3)) for q in np.linspace(.25, PI, 14)], [.10 + .16 * math.sin(PI * (i + 1) / 16) for i in range(14)], 8, True, .32, [(math.sin(q) * v, -math.cos(q), .25) for q in np.linspace(.25, PI, 14)]), t) for v in (-1, 1)]; N.fertig(s.rumpf, winkel=80)
        if a == 'schal':  # dicker gewickelter Schal mit Falten
            t = stoff('schal' + (c or ''), c or '#7a1a20', klar(c or '#7a1a20', .55), rau=.9, skala=5, streck=(1, 1, 3), menge=.8, beule=.6, bskala=16, bstreck=(.4, .4, 2.2)); R = _r.Random(4)
            for i in range(4 if not mehr else 2): f = R.uniform(0, 6); N.add(rohr([((.84 - .035 * i + .03 * math.sin(2 * q + f)) * math.sin(q), -(.74 - .03 * i + .03 * math.cos(3 * q + f)) * math.cos(q), 1.84 + .085 * i + .035 * math.sin(2 * q + f)) for q in np.linspace(0, TAU, 40)], .125, 10, False, 1.0), t)
            N.fertig(s.rumpf, winkel=80); s.tuecher.append(Tuch(s.rumpf, [(.18, .56, 2.05), (.62, .52, 2.05)], 1.9, c or '#7a1a20', spitz=.8, wehen=1.0))
        if a == 'umhang': s.tuecher.append(Tuch(s.rumpf, [(-.98, .56, 2.02), (.98, .56, 2.02)], 3.7, c or '#191620', wehen=.6, breiter=1.35))
        if a == 'schoss':  # Mantelschöße links, rechts, hinten
            [s.tuecher.append(Tuch(s.rumpf, P, 1.35, c or k['c'], wehen=.35, breiter=1.1, teile=9, aus=o)) for P, o in (([(1.03, -.44, .22), (1.03, .50, .22)], (1, 0)), ([(-1.03, .50, .22), (-1.03, -.44, .22)], (-1, 0)), ([(.98, .53, .22), (-.98, .53, .22)], (0, 1)))]
        if a == 'schulter':
            for v, P in ((1, s.armL), (-1, s.armR)):
                N = Netz('schulter'); st = eisenst(c or k['c'])
                for i in range(3): r = .66 - .02 * i; N.add(dreh([(r * math.cos(t), r * .62 * math.sin(t)) for t in np.linspace(.05, PI / 2, 9)] + [(r * .9 * math.cos(t), r * .55 * math.sin(t)) for t in np.linspace(PI / 2, .05, 9)], 28), st, (v * .06, 0, .22 - .20 * i), (0, v * (.12 + .12 * i), 0)); N.add(rohr([(v * .06 + r * math.cos(t), r * math.sin(t), .24 - .20 * i - v * (r * math.cos(t)) * (.12 + .12 * i) * 1.0) for t in np.linspace(0, TAU, 40)[:-1]], .035, 8, False), go)
                import bestie; i = 0
                if k.get('stachel'): [bestie.horn([(v * (.2 + .22 * j), 0, .52 - .10 * j), (v * (.35 + .3 * j), 0, .85 - .1 * j), (v * (.42 + .42 * j), 0, 1.15 - .22 * j)], .10, st, N, False) for j in range(3)]
                N.fertig(P, winkel=60)
        if a == 'fell':  # Pelzkragen aus vielen kurzen Strähnen
            R = _r.Random(8); t = haarstoff(c or '#8a8078'); V = []; F = []; A = []; n0 = 0
            for i in range(1500): q = R.uniform(.0, TAU); r = R.uniform(.62, .98); h = 2.0 + .20 * math.sin(PI * (r - .55) / .5); p = np.array([r * 1.12 * math.sin(q), -r * .72 * math.cos(q), h]); o = np.array([math.sin(q), -math.cos(q), R.uniform(-.9, .4)]); l = R.uniform(.22, .42); g = rohr([p, p + o * l * .5 + (0, 0, .06), p + o * l - (0, 0, .05)], [.020, .018, .002], 5); V.append(g[0]); F += [tuple(x + n0 for x in f) for f in g[1]]; n0 += len(g[0]); A.append(np.stack([np.repeat([0, .5, 1], 5), np.full(15, R.random()), np.zeros(15)], 1))
            me = bpy.data.meshes.new('fell'); me.from_pydata(np.concatenate(V).tolist(), [], F); me.materials.append(t); w = me.attributes.new('laengs', 'FLOAT_VECTOR', 'POINT'); w.data.foreach_set('vector', np.concatenate(A).astype(np.float32).ravel()); o = bpy.data.objects.new('fell', me); bpy.context.scene.collection.objects.link(o); o.parent = s.rumpf
        if a == 'fessel':  # eiserner Ring am linken Handgelenk
            N.add(walze(.72, .30, 32, rk=.05), ei, (0, 0, -.98)); [N.add(kugel(.05, .05, .05, 8), ei, (.70 * math.cos(q), .70 * math.sin(q), -.98)) for q in np.linspace(0, TAU, 11)[:-1]]; N.add(rohr([(.13 * math.cos(q), -.80 - .13 * math.sin(q), -.98) for q in np.linspace(0, TAU, 16)[:-1]], .05, 8, False), ei); N.fertig(s.armL, winkel=60)
        if a == 'helm':  # geschlossener Helm mit Sehschlitz
            st = eisenst(c or k['c']); N.add(dreh([(.0, 1.52), (.30, 1.46), (.62, 1.28), (.80, .98), (.82, .5), (.80, .02), (.88, -.02), (.90, .04), (.86, .10)], 36), st, sk=(1, .98, 1)); N.k(stoff('schlitz', '#030304', rau=1), .98, .1, .10, 0, -.80, .66, .02); N.k(stoff('schlitz', '#030304', rau=1), .09, .1, .5, 0, -.82, .36, .02); N.add(rohr([(0, -.86, .06), (0, -.90, .7), (0, -.66, 1.25), (0, 0, 1.60), (0, .70, 1.2), (0, .84, .6)], .075, 10), go); [N.add(kugel(.045, .045, .045, 8), go, (.83 * math.sin(q), -.81 * math.cos(q), .92)) for q in np.linspace(-2.6, 2.6, 13)]; N.add(rohr([(.90 * math.sin(q), -.88 * math.cos(q), .02) for q in np.linspace(0, TAU, 40)[:-1]], .05, 8, False), go); o = N.fertig(s.kopf, winkel=60); o.scale = (1.17, 1.16, 1.04)
        if a == 'augenklappe': t = tuch('#17110f', 'leder'); N.add(kugel(.21, .05, .19, 18), t, (-.26, -.61, .60)); N.add(rohr([(-.26, -.63, .66), (.2, -.62, .96), (.64, -.45, 1.12)], .025, 8), t); N.add(rohr([(-.36, -.62, .60), (-.64, -.5, .52), (-.66, .1, .5)], .025, 8), t); N.fertig(s.kopf)
    def pose(s, *a, **k):
        super().pose(*a, **k); T = bpy.app.driver_namespace.get('T', 0.0); [t.wehe(T, .5 * (abs(s.beinL.rotation_euler[0]) + abs(s.beinR.rotation_euler[0]))) for t in s.tuecher]
def eisenst(c, rau=.38): return stoff('eisenst' + c, c, klar(c, .45), rau=rau, metall=.75, skala=2.4, menge=.85, beule=.35, bskala=11, schmutz=.30, lack=.1)
class Tuch:
    """Zerrissener Stoff (Umhang, Schal-Ende, Mantelschoß), weht im Wind. P = zwei Aufhängepunkte, hängt nach unten"""
    def __init__(s, eltern, P, lang, c, spitz=0.0, wehen=.6, breiter=1.0, teile=16, aus=(0, 1)):
        s.a, s.b = np.array(P[0], float), np.array(P[1], float); s.l = lang; s.we = wehen; s.br = breiter; s.n = teile; s.m = 18; s.sp = spitz; s.aus = np.array([*aus, 0.0]); R = _r.Random(int(lang * 100)); s.ri = [R.uniform(.80, 1.0) if i % 2 else R.uniform(.62, .84) for i in range(s.n + 1)]; s.ph = R.uniform(0, 6)
        B = Blatt(1.6, .02, 2.2, int(lang * 10)); B.stoffart(c, 'tuch'); [B.pinsel(0, [(x, 1.1), (x + B.R.uniform(-.08, .08), 0), (x * 1.05, -1.1)], B.R.uniform(.03, .07), mal(hx(c), .4)) or B.pinsel(0, [(x + .07, 1.1), (x + .08, 0), (x * 1.05 + .06, -1.0)], .025, mal(hx(c), 1.7)) for x in np.linspace(-.7, .7, 8)]; B.dreck(.5); q = B.im.crop((0, 0, int(1.6 * PX), B.ho)); os.makedirs(OK, exist_ok=True); p = f'{OK}/{hashlib.md5(q.tobytes()).hexdigest()[:12]}.png'; q.save(p, compress_level=1); st = malstoff('t' + p[-16:-4], p, .85, 0, .15)
        V = [(0, 0, 0)] * ((s.n + 1) * (s.m + 1)); F = [(j * (s.n + 1) + i, j * (s.n + 1) + i + 1, (j + 1) * (s.n + 1) + i + 1, (j + 1) * (s.n + 1) + i) for j in range(s.m) for i in range(s.n)]; me = bpy.data.meshes.new('tuch'); me.from_pydata(V, [], F); uv = me.uv_layers.new(); [setattr(uv.data[k], 'uv', ((me.loops[k].vertex_index % (s.n + 1)) / s.n, 1 - (me.loops[k].vertex_index // (s.n + 1)) / s.m)) for k in range(len(me.loops))]; me.materials.append(st); me.polygons.foreach_set('use_smooth', [True] * len(F)); s.o = bpy.data.objects.new('tuch', me); bpy.context.scene.collection.objects.link(s.o); s.o.parent = eltern; s.wehe(0, 0)
    def wehe(s, T, lauf=0.0):
        u = np.linspace(0, 1, s.n + 1)[None, :]; v = np.linspace(0, 1, s.m + 1)[:, None]; L = v * s.l * np.array(s.ri)[None, :] if s.m else 0; e = s.b - s.a; mitte = (s.a + s.b) / 2; w = s.we * (1 + 1.6 * lauf); br = 1 + (s.br - 1) * v if not s.sp else 1 - s.sp * v * .5; X = mitte[None, None] + ((u - .5) * br)[..., None] * e[None, None]
        raus = w * (.30 * v + .34 * v ** 2) * (1 + .22 * math.sin(T * 2.1 + s.ph)) + .06 * v + (.10 + .10 * w) * v * np.sin(u * 13 + s.ph + 2.0 * np.sin(T * 1.6 + 3 * v) + v * 2.0) + .10 * w * v * np.sin(T * 5.2 - v * 6 + u * 4 + s.ph); f = np.clip(1 - .5 * (raus / max(s.l, .1)) ** 2, .6, 1); X = X + s.aus[None, None] * (raus * s.l * .45)[..., None]; X[..., 2] -= L * f; X[..., 0] += .10 * w * s.l * v * np.sin(T * 1.8 + s.ph + 2 * v); s.o.data.vertices.foreach_set('co', X.astype(np.float32).ravel()); s.o.data.update()
if __name__ == '__main__':
    import time; t0 = time.time(); leer(); himmel('nacht', .9); br = int(sys.argv[2]); rechnen(br, br * 16 // 9, 16)
    a = Held('kael', '#d9a47c', ('wild', '#d9d6de', '#8f8b9c'), dict(iris='#f0a418', braue='#77737e', ringe=1, narben=[(70, 66, 80, 72, 'kratzer'), (72, 63, 79, 68, 'kratzer'), (16, 68, 30, 78, 'schmutz')]), dict(art='held', c='#26232e', c2='#8f8a88', hose='#38333e', extra=['kragen', 'schoss', 'fessel']))
    b = Held('rin', '#efcbb0', ('lang', '#17141f', '#3a2230'), dict(iris='#28b4bc', wimpern=1, gross=1.08), dict(art='rin', c='#1f3a36', c2='#b8ab98', arm='aermel', ca='#1f3a36', hose='#241f26', extra=[('schal', '#8a1a22')]), gr=.94, saat=5)
    c = Held('general', '#c0906c', ('zurueck', '#8d8a90', None), dict(iris='#a8b4c0', brauen=1.4, ringe=1, stoppel=1, narben=[(66, 28, 78, 74, 'narbe')]), dict(art='general', c='#34363f', wappen='#b8862e', arm='platten', knie='platte', metall='#d0a040', stachel=1, hose='#2a2024', extra=['schulter', ('fell', '#6a625c'), ('umhang', '#5a0f16')]), gr=1.12, saat=7)
    d = Held('wache', '#c89a78', ('kurz', '#2a2018', None), dict(iris='#5a4a3a'), dict(art='wache', c='#4a4d57', arm='platten', knie='platte', hose='#2a2024', extra=['helm', 'schulter', ('umhang', '#23232c')]), saat=9); print('gebaut', time.time() - t0)
    a.pose(-2.6, 0, 0, .15, aL=(.45, .12), aR=(.1, .1)); a.gesichtsbild('ernst', (.2, 0)); b.pose(1.0, 1.2, 0, -.1, aL=(.1, .1), aR=(.1, .1)); b.gesichtsbild('traurig', (-.3, 0)); c.pose(5.0, 1.0, 0, -.3, aL=(.1, .15), aR=(.1, .15)); c.gesichtsbild('kalt'); d.pose(9.6, 2, 0, -.4, aL=(.1, .15), aR=(.1, .15))
    from bauten import pflaster; N = Netz('b'); N.k(stoff('bod', '#2a2832', rau=.9), 80, 80, 1, 0, 0, -.52); N.fertig(); pflaster(-10, 14, -8, 8, .7, '#6a6470'); sonne(6.5, '#ffd2a0', (-7, -8, 8), .6); sonne(2.6, '#5a8cff', (8, 6, 5), 2)
    for i, (p, z, f) in enumerate((((3.4, -17, 2.4), (3.4, 0, 3.1), 46), ((-2.9, -7.2, 4.4), (-2.5, 0, 4.2), 40), ((1.2, -6.4, 4.6), (1.0, 0, 4.1), 40), ((4.6, -7.6, 4.8), (4.9, 0, 4.6), 42))):
        if len(sys.argv) > 3 and str(i) not in sys.argv[3]: continue
        kamera(p, z, f); t1 = time.time(); bild(f'{sys.argv[1]}_{i}.png'); print(i, time.time() - t1)
