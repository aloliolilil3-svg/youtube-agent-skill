"""Requisiten: Brief, Riesen-Briefkasten, Torte, Tisch, Ziege, Ball, Lampe, Bett, Schreibtisch, Zimmer."""
from kern import *
from natur import klar
from bauten import holz, metall, gold, stein, putz, tuer, fenster, dielen
from figur import tuch, haarst
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import random as _r
AB = '/tmp/film3d_bilder'; os.makedirs(AB, exist_ok=True)
HAND = HIER + '/../legenden/schrift/caveat.ttf'
def papierbild(name, zeilen=(), farbe='#f7eed6', tinte='#2b2a3a', gr=150, siegel=False, linien=False, br=900, ho=1200, stark=1.0, font=None, leuchten=False):
    """Papier mit Handschrift; stark = Deckkraft der Schrift; leuchten = warmes Licht scheint hindurch"""
    p = f'{AB}/{name}.png'; r = np.random.default_rng(4); a = np.ones((ho, br, 3)) * np.array([int(farbe[i:i + 2], 16) for i in (1, 3, 5)]); n = np.array(Image.fromarray((r.random((ho // 70, br // 70)) * 255).astype('uint8')).resize((br, ho), 3), float) / 255; a *= (.95 + .07 * n)[..., None]
    for y in (ho // 3, 2 * ho // 3): a[y - 3:y + 1] *= .90; a[y + 1:y + 4] *= 1.03
    if leuchten: Y, X = np.mgrid[0:ho, 0:br]; d = np.exp(-(((X - br / 2) / (br * .42)) ** 2 + ((Y - ho * .5) / (ho * .40)) ** 2)); a = a * (.44 + .56 * d)[..., None] * np.array([1.0, .74, .36])
    im = Image.fromarray(a.clip(0, 255).astype('uint8')).convert('RGBA'); d = ImageDraw.Draw(im)
    if linien: [d.line((70, y, br - 70, y), fill=(120, 150, 200, 140), width=4) for y in range(190, ho - 60, 86)]
    if zeilen:
        t = Image.new('RGBA', im.size, (0, 0, 0, 0)); q = ImageDraw.Draw(t); f = ImageFont.truetype(font or HAND, gr)
        try: f.set_variation_by_axes([700])
        except Exception: pass
        hh = gr * 1.08; y = ho / 2 - hh * len(zeilen) / 2; c = tuple(int(tinte[i:i + 2], 16) for i in (1, 3, 5)) + (int(255 * stark),)
        for z in zeilen: w = q.textlength(z, font=f); q.text((br / 2 - w / 2, y), z, font=f, fill=c); y += hh
        t = t.rotate(1.2, resample=Image.BICUBIC); im = Image.alpha_composite(im, t.filter(ImageFilter.GaussianBlur(9)) if False else t)
    if siegel: d = ImageDraw.Draw(im); d.ellipse((br - 230, ho - 230, br - 70, ho - 70), fill=(176, 28, 36, 255)); d.ellipse((br - 205, ho - 205, br - 95, ho - 95), outline=(230, 90, 90, 255), width=7)
    im.convert('RGB').save(p); return p
class Brief:
    """Blatt Papier, leicht gewölbt; Vorderseite (-Y) zeigt das Bild, Rückseite leer"""
    def __init__(s, name, pfad, b=1.15, h=1.5, eltern=None, licht=0.0, rueck='#efe5c8'):
        n = 12; P = []; F = []; U = []
        for i in range(n + 1):
            for j in range(2): x = -b / 2 + b * i / n; P.append((x, .10 * (1 - (2 * i / n - 1) ** 2) * b, -h / 2 + h * j)); U.append((i / n, j))
        F = [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(n)]; me = bpy.data.meshes.new(name); me.from_pydata(P, [], F); u = me.uv_layers.new()
        for p in me.polygons:
            p.use_smooth = True
            for l in p.loop_indices: u.data[l].uv = U[me.loops[l].vertex_index]
        m = bildstoff('m_' + name, pfad, .85, licht); K = Knoten(m); P0 = next(q for q in K.n if q.type == 'BSDF_PRINCIPLED'); aus = next(q for q in K.n if q.type == 'OUTPUT_MATERIAL'); s.tex = K.n['bild']; s.emi = P0; T = K.neu('ShaderNodeBsdfTranslucent', {0: s.tex.outputs[0]}); M = K.neu('ShaderNodeMixShader', {0: .35, 1: P0.outputs[0], 2: T.outputs[0]}); K.l.new(M.outputs[0], aus.inputs[0]); ny = K.neu('ShaderNodeSeparateXYZ', {0: K.neu('ShaderNodeTexCoord').outputs['Normal']}).outputs[1]; hinten = K.mix(K.rechne('GREATER_THAN', ny, 0.0), s.tex.outputs[0], rgb(rueck)); [K.l.new(hinten, i) for i in [P0.inputs['Base Color'], T.inputs[0]] + ([P0.inputs['Emission Color']] if licht else [])]; me.materials.append(m)
        o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); q = o.modifiers.new('d', 'SOLIDIFY'); q.thickness = .012; s.o = o
        if eltern is not None: o.parent = eltern
    def bild(s, p):
        if bpy.path.abspath(s.tex.image.filepath) != p: s.tex.image = bpy.data.images.load(p, check_existing=True)
def umschlag(name='umschlag', eltern=None, b=1.3, h=.85):
    N = Netz(name); p = stoff('umschlagpapier', '#f3e6c4', '#e6d3a4', rau=.85, skala=2); N.k(p, b, .05, h, 0, 0, 0, .012); N.add(prisma([(-b / 2 + .01, h / 2 - .01), (0, -.05), (b / 2 - .01, h / 2 - .01)], .03), stoff('umschlagklappe', '#ead9b0', rau=.85), (0, -.035, 0), glatt=False); N.add(walze(.13, .05, 24, rk=.015), stoff('siegel', '#c01c28', rau=.35, lack=.4), (0, -.06, -.04), (PI / 2, 0, 0)); return N.fertig(eltern)
def briefkasten(x, y, h=8.2):
    """Riesiger alter Postkasten: rot lackiert, goldene Ringe, großer Schlitz, Kuppel; Klappe gibt es als eigenes Teil"""
    W = punkt('kasten', None, (x, y, 0)); N = Netz('kasten'); ro = stoff('postrot', '#c8202a', '#8a1018', rau=.28, skala=.7, menge=.5, lack=.7, beule=.05, bskala=8); g = gold(); sw = stoff('dunkel', '#0c0a0a', rau=1); r = 1.9
    N.add(dreh([(0, 0), (r + .75, 0), (r + .75, .45), (r + .5, .6), (r + .5, .95), (r + .25, 1.1), (0, 1.1)], 48), stein('#a89c8c')); N.add(dreh([(r + .16, 1.08), (r + .16, 1.5), (r, 1.7), (r, h - 1.2), (r + .18, h - 1.05), (r + .30, h - .8), (r + .30, h - .55), (r + .05, h - .42), (r * .72, h + .15), (r * .3, h + .48), (0, h + .55)], 56), ro)
    for z, q in ((1.55, .10), (2.2, .05), (h - 1.25, .07), (h - .67, .33)): N.add(rohr([((r + q) * math.cos(t), (r + q) * math.sin(t), z) for t in np.linspace(0, TAU, 60)], .075, 10, False), g)
    N.add(kugel(.34, .34, .40, 20), g, (0, 0, h + .85)); N.k(g, 2.5, .3, .95, 0, -r + .02, h - 2.1, .14); N.k(sw, 2.15, .3, .55, 0, -r - .05, h - 2.1, .06); N.k(ro, 2.35, .5, .10, 0, -r - .15, h - 1.70, .04, (-.35, 0, 0)); N.fertig(W); N = Netz('tafel'); N.k(g, 2.7, .12, 1.7, 0, -r - .06, h - 4.0, .06); N.k(stoff('tafelweiss', '#f8efd8', rau=.45), 2.45, .14, 1.46, 0, -r - .09, h - 4.0, .05); N.fertig(W); t = stoff('tafelschrift', '#1c2a46', rau=.5); [schrift(a, b, t, (0, -r - .19, z), eltern=W, dicke=.02) for a, b, z in (('LETTERS', .56, h - 3.55), ('FROM', .32, h - 4.02), ('OLDER YOU', .42, h - 4.45))]; return W
def torte(eltern=None, pos=(0, 0, 0), gr=1.0, c='#f3a6b8', stock=2, saat=1, name='torte'):
    """Torte mit Creme-Tropfen, Kirschen und Teller"""
    W = punkt(name, eltern, pos); W.scale = (gr,) * 3; N = Netz(name); cr = stoff('creme' + c, c, klar(c, .9), rau=.45, skala=3, menge=.4, haut=.12); we = stoff('sahne', '#fff6ea', rau=.5, haut=.1); bo = stoff('biskuit', '#d99a4e', '#b87632', rau=.9, skala=6, beule=.5, bskala=22); ki = stoff('kirsche', '#c8101e', rau=.15, lack=.8); N.add(dreh([(0, 0), (.6, 0), (1.05, .10), (1.05, .15), (.6, .08), (0, .08)], 36), stoff('porzellan', '#f8f8f4', rau=.15, lack=.6)); z = .08; R = _r.Random(saat)
    for s in range(stock):
        r = .78 - .24 * s; N.add(walze(r, .40, 40, rk=.04), bo, (0, 0, z + .20)); N.add(walze(r + .03, .12, 40, rk=.05), we, (0, 0, z + .20)); N.add(walze(r + .045, .16, 40, rk=.07), cr, (0, 0, z + .42)); k = int(13 - 3 * s)
        for i in range(k): a = TAU * i / k; q = R.uniform(.10, .26); N.add(kugel(.095, .065, q, 12), cr, ((r + .03) * math.cos(a), (r + .03) * math.sin(a), z + .40 - q * .5), (0, 0, a + PI / 2))
        for i in range(k - 3): a = TAU * i / (k - 3); rr = r - .11; (N.add(dreh([(0, 0), (.095, 0), (.10, .04), (.05, .10), (0, .16)], 12), we, (rr * math.cos(a), rr * math.sin(a), z + .49)) if (s < stock - 1 or i % 2) else None); (N.add(kugel(.075, .075, .075, 14), ki, (rr * math.cos(a), rr * math.sin(a), z + (.66 if s < stock - 1 else .56))) if s == stock - 1 or i % 2 == 0 else None)
        z += .46
    N.add(kugel(.12, .12, .12, 18), ki, (0, 0, z + .16)); N.add(rohr([(0, 0, z + .26), (.03, 0, z + .36), (.09, .02, z + .46)], .012, 6), stoff('stiel', '#4a6a1c')); N.fertig(W); return W
def teller(eltern=None, pos=(0, 0, 0), gr=1.0, n=1, saat=2):
    W = punkt('teller', eltern, pos); W.scale = (gr,) * 3; N = Netz('teller'); R = _r.Random(saat); p = stoff('porzellan', '#f8f8f4', rau=.15, lack=.6); b = stoff('tellerblau', '#3a6ac0', rau=.2, lack=.6)
    for i in range(n): d = (R.uniform(-.03, .03), R.uniform(-.03, .03), i * .085); N.add(dreh([(0, 0), (.42, 0), (.72, .11), (.72, .14), (.42, .05), (0, .05)], 30), p, d); N.add(rohr([(.70 * math.cos(t), .70 * math.sin(t), .135) for t in np.linspace(0, TAU, 30)], .014, 6, False), b, d)
    N.fertig(W); return W
def tisch(x, y, r=1.7, h=2.05, decke='#f4efe4', eltern=None):
    N = Netz('tisch'); st = holz('#8a5628', 'x', .4); N.add(walze(r, .14, 48, rk=.04), st, (0, 0, h - .07)); N.add(dreh([(0, 0), (.75, 0), (.7, .10), (.22, .25), (.14, .6), (.18, 1.0), (.13, 1.6), (.4, h - .14), (0, h - .14)], 24), holz('#6a3c1c'))
    if decke: n = 72; N.add(dreh([(0, h + .02), (r + .02, h + .02), (r + .06, h - .02), (r + .09, h - .30), (r + .12, h - .55)], n), stoff('decke' + decke, decke, klar(decke, .92), rau=.9, beule=.15, bart='gewebe', bskala=60)); q = N.P[-1]; a = np.arctan2(q[:, 1], q[:, 0]); f = 1 + .045 * np.cos(a * 18) * np.clip((h - .02 - q[:, 2]) * 2, 0, 1); q[:, :2] *= f[:, None]
    return N.fertig(eltern, (x, y, 0), winkel=70)
def stuhl(x, y, dreh_=0.0, c='#8a5628'):
    W = punkt('stuhl', None, (x, y, 0)); W.rotation_euler = (0, 0, dreh_); N = Netz('stuhl'); h = holz(c); N.k(holz(c, 'x'), 2.1, 1.7, .16, 0, 0, 1.55, .05); [N.add(rohr([(v * .85, u * .65, 0), (v * .82, u * .62, 1.5)], .09, 10), h) for v in (-1, 1) for u in (-1, 1)]; [N.add(rohr([(v * .85, .7, 1.5), (v * .85, .85, 3.6)], .09, 10), h) for v in (-1, 1)]; [N.k(holz(c, 'x'), 1.8, .10, .3, 0, .80 + .06 * i, 2.35 + .5 * i, .04, (-.07, 0, 0)) for i in range(3)]; N.fertig(W); return W
def ball(r=.55):
    N = Netz('ball'); N.add(kugel(r, r, r, 36), stoff('ballweiss', '#f6f4ee', rau=.4, lack=.3)); s = stoff('ballschwarz', '#1c1c22', rau=.4, lack=.3); g = (1 + 5 ** .5) / 2
    for v in [(0, a, b * g) for a in (-1, 1) for b in (-1, 1)] + [(a, b * g, 0) for a in (-1, 1) for b in (-1, 1)] + [(b * g, 0, a) for a in (-1, 1) for b in (-1, 1)]: q = Vector(v).normalized(); N.add(bew(dreh([(0, 0), (r * .36, -r * .066), (r * .36, -r * .09)], 5), (0, 0, 0)), s, tuple(q * r * 1.012), np.array(q.to_track_quat('Z', 'Y').to_matrix()))
    return N.fertig()
class Ziege:
    """Weiße Block-Ziege mit Hörnern und Bart, Blick -Y, Höhe etwa 3"""
    def __init__(s, x=0, y=0, dreh=0.0):
        f = stoff('fell', '#f4efe6', '#d8cfc0', rau=.95, skala=1.6, menge=.6, beule=.8, bskala=16, bstreck=(1, 1, .3), flaum=.5); g = stoff('fellgrau', '#b8a894', rau=.95, beule=.7, bskala=16); hu = stoff('huf', '#3a2c24', rau=.5); hn = stoff('horn', '#8a7660', '#5a4a3a', rau=.55, skala=4, streck=(1, 1, 6), beule=.3, bskala=14); sw = stoff('auge', '#140f0e', rau=.1, lack=.8); ge = stoff('augegelb', '#f0c040', rau=.2, lack=.6)
        s.w = punkt('ziege', None, (x, y, 0)); s.w.rotation_euler = (0, 0, dreh); N = Netz('zr'); N.k(f, 1.25, 2.3, 1.25, 0, .3, 1.75, .22, seg=5); N.add(rohr([(0, 1.4, 2.2), (0, 1.62, 2.45), (0, 1.66, 2.75)], [.14, .16, .03], 10), f); N.fertig(s.w); s.b = []
        for vx in (-1, 1):
            for vy in (-1, 1): p = punkt('zb', s.w, (vx * .38, .3 + vy * .8, 1.3)); N = Netz('zb'); N.k(f, .40, .40, 1.05, 0, 0, -.5, .08); N.k(hu, .42, .44, .26, 0, -.01, -1.17, .06); N.fertig(p); s.b.append(p)
        s.kopf = punkt('zk', s.w, (0, -.85, 2.2)); N = Netz('zk'); N.k(f, .62, .62, .95, 0, .1, .1, .16, (.35, 0, 0)); N.k(f, .84, .82, .82, 0, -.22, .72, .17, seg=5); N.k(g, .60, .55, .46, 0, -.78, .55, .15, seg=5); [N.add(kugel(.045, .03, .06, 10), sw, (v * .13, -1.055, .62)) for v in (-1, 1)]; N.add(rohr([(-.18, -1.03, .43), (0, -1.07, .40), (.18, -1.03, .43)], .022, 6), sw)
        for v in (-1, 1): N.add(kugel(.10, .17, .17, 18), ge, (v * .40, -.36, .84)); N.add(kugel(.05, .13, .055, 14), sw, (v * .475, -.38, .84)); N.add(kugel(.34, .10, .15, 16), f, (v * .66, -.12, .82), (0, v * .35, 0)); N.add(rohr([(v * .20, -.12, 1.08), (v * .26, -.02, 1.45), (v * .34, .22, 1.72), (v * .42, .50, 1.80)], [.13, .11, .075, .015], 12, True, 1, (0, 1, 0)), hn)
        [N.add(rohr([(q * .07, -.80, .34), (q * .08, -.84, .10), (q * .05, -.80, -.14 + .05 * abs(q))], [.09, .075, .012], 8), f) for q in (-1, 0, 1)]; N.fertig(s.kopf); s.kau = None
    def pose(s, x, y, dreh=0.0, kopf=(0, 0, 0), g=0.0, hoch=0.0):
        s.w.location = (x, y, hoch); s.w.rotation_euler = (0, 0, dreh); s.kopf.rotation_euler = (kopf[0], kopf[2], kopf[1]); [setattr(p, 'rotation_euler', (g * (1 if i in (0, 3) else -1), 0, 0)) for i, p in enumerate(s.b)]
def tischlampe(x, y, z, an=True, watt=60):
    N = Netz('tl'); m = stoff('lampenmessing', '#c88a2a', rau=.25, metall=.9); N.add(dreh([(0, 0), (.42, 0), (.42, .07), (.15, .14), (.08, .3), (.07, 1.0), (0, 1.0)], 28), m); N.add(dreh([(.72, .95), (.40, 1.65), (.38, 1.65), (.70, .95)], 36), stoff('schirmstoff', '#f6d9a0', rau=.8, licht=1.5 if an else 0, durch=.4)); N.add(kugel(.16, .16, .2, 16), leuchte('birne', '#fff0c8', 14 if an else .1), (0, 0, 1.2)); N.fertig(None, (x, y, z))
    if an: birne((x, y, z + 1.25), watt, '#ffb45c', .18)
def bett(x, y, c='#2a5aa8', c2='#f4ecd8', h='#8a5228', br=3.6, la=7.0, dicke=.0):
    """Bett, Kopfende hinten (+Y)"""
    W = punkt('bett', None, (x, y, 0)); N = Netz('bett'); hz, hx = holz(h, 'z', .4), holz(h, 'x', .4); N.k(hx, br + .3, .22, 3.6, 0, la / 2, 1.8, .08); N.k(hx, br + .5, .34, .26, 0, la / 2, 3.65, .09); N.k(hx, br + .3, .2, 1.7, 0, -la / 2, .85, .08); [N.k(holz(h, 'y'), .18, la, .5, v * (br / 2 + .05), 0, .85, .05) for v in (-1, 1)]; [N.k(hz, .32, .32, 4.0 if u > 0 else 2.1, v * (br / 2 + .1), u * la / 2, 2.0 if u > 0 else 1.05, .06) for v in (-1, 1) for u in (-1, 1)]
    N.k(tuch(c2), br - .1, la - .2, .7, 0, 0, 1.35, .22, seg=5); N.add(kugel(1.25, .72, .34, 28), tuch('#fbf8f0'), (0, la / 2 - 1.0, 1.95), (.22, 0, 0)); N.fertig(W); return W
def decke(eltern, br=3.9, la=4.6, c='#2a5aa8', c2='#f0c040', hoch=.0, y=-1.0, z=1.72, saat=2):
    """Bettdecke mit Falten und Flicken-Karos"""
    n, m = 60, 60; P = []; F = []
    for j in range(m + 1):
        for i in range(n + 1):
            u, v = i / n * 2 - 1, j / m; x = u * br / 2; yy = -la / 2 + v * la; k = max(0, abs(u) - .86) / .14; q = math.exp(-(u / .60) ** 4) * (.62 + hoch) * (1 if v > .06 else v / .06) * (1.0 if v < .97 else .9); w = .05 * math.sin(6 * u + 5 * v * 3) * math.sin(9 * v + 2 * u) + .03 * math.sin(17 * v + 6 * u); P.append((x * (1 - .04 * k), yy, q + w - 1.0 * k ** 1.3 + (.10 if v > .93 else 0)))
    F = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(m) for i in range(n)]; N = Netz('decke'); a, b = tuch(c), tuch(c2); p = np.array(P); N.add((p, F), a); N.M = [((f // n) // 10 + (f % n) // 10) % 2 for f in range(len(F))]; N.st = [a, b]; o = N.fertig(eltern, (0, y, z), gewicht=False, winkel=90); q = o.modifiers.new('d', 'SOLIDIFY'); q.thickness = .14; q.offset = -1; return o
def zimmer(b=13.0, t=13.0, h=8.5, wand='#4f7fa8', boden='#9a6434', nacht=True, fx=-3.0):
    """Zimmer: Rückwand y = t/2, offen zur Kamera; Fenster in der Rückwand bei fx"""
    dielen(-b / 2, b / 2, -t / 2 - 3, t / 2, boden); N = Netz('wand'); w = stoff('tapete' + wand, wand, klar(wand, .88), rau=.9, skala=1.2, menge=.6, beule=.2, bskala=10); fb, fh, fz = 2.6, 3.2, 4.6; y = t / 2 + .15
    N.k(w, fx - fb / 2 + b / 2, .3, h, (-b / 2 + fx - fb / 2) / 2, y, h / 2, .0); N.k(w, b / 2 - fx - fb / 2, .3, h, (b / 2 + fx + fb / 2) / 2, y, h / 2, .0); N.k(w, fb, .3, fz - fh / 2, fx, y, (fz - fh / 2) / 2, .0); N.k(w, fb, .3, h - fz - fh / 2, fx, y, (h + fz + fh / 2) / 2, .0); [N.k(w, .3, t + 3, h, v * (b / 2 + .15), -1.5, h / 2, .0) for v in (-1, 1)]; we = holz('#f2ead8', 'x'); wz = holz('#f2ead8'); N.k(we, b, .16, .55, 0, t / 2 - .05, .27, .03); [N.k(holz('#f2ead8', 'y'), .16, t + 3, .55, v * (b / 2 - .05), -1.5, .27, .03) for v in (-1, 1)]; N.k(stoff('decke_o', '#e8e2d4', rau=.95), b + .6, t + 3, .3, 0, -1.5, h + .15, 0)
    [N.k(wz, .24, .5, fh + .5, fx + v * (fb / 2 + .08), t / 2, fz, .03) for v in (-1, 1)]; [N.k(we, fb + .7, .5, .24, fx, t / 2, fz + v * (fh / 2 + .1), .03) for v in (-1, 1)]; N.k(wz, .12, .16, fh, fx, t / 2 + .1, fz, .02); N.k(we, fb, .16, .12, fx, t / 2 + .1, fz, .02); N.fertig(None, gewicht=False)
    v1 = tuch('#d8a030'); N = Netz('vorhang')
    for v in (-1, 1): q = np.linspace(0, 1, 40); U = [(fx + v * (fb / 2 + .75 - .95 * s), t / 2 - .42 + .10 * math.sin(s * 34)) for s in q]; Z = [7.0, 2.2]; P = [(x, yy, z) for z in Z for x, yy in U]; N.add((np.array(P), [(i, i + 1, i + 41, i + 40) for i in range(39)]), v1)
    N.add(rohr([(fx - fb / 2 - 1.1, t / 2 - .42, 7.05), (fx + fb / 2 + 1.1, t / 2 - .42, 7.05)], .07, 10), gold()); o = N.fertig(None, gewicht=False, winkel=90); q = o.modifiers.new('d', 'SOLIDIFY'); q.thickness = .03
def schreibtisch(x, y, b=4.4, t=2.0, h=2.55, c='#7a4622'):
    N = Netz('st'); hx, hz = holz(c, 'x', .4), holz(c, 'z', .4); N.k(hx, b, t, .2, 0, 0, h - .1, .05); [N.k(hz, .28, .28, h - .2, v * (b / 2 - .25), u * (t / 2 - .25), (h - .2) / 2, .04) for v in (-1, 1) for u in (-1, 1)]; N.k(hx, b - .5, .14, .62, 0, -t / 2 + .2, h - .5, .03); [N.add(kugel(.08, .08, .08, 12), gold(), (v * .9, -t / 2 + .08, h - .5)) for v in (-1, 1)]; N.fertig(None, (x, y, 0))
def buecher(x, y, z, n=5, saat=1, liegend=True):
    R = _r.Random(saat); N = Netz('buecher'); C = ['#a82a2a', '#2a5a8a', '#2a7a4a', '#c8862a', '#6a3a8a']; q = 0
    for i in range(n): c = R.choice(C); d = R.uniform(.16, .28); (N.k(tuch(c, 'glatt'), 1.2, .85, d, R.uniform(-.06, .06), 0, q + d / 2, .02, (0, 0, R.uniform(-.2, .2))), N.k(stoff('seiten', '#f4ead0', rau=.9), 1.14, .87, d - .05, R.uniform(-.01, .01), -.01, q + d / 2, .005, (0, 0, 0))) if liegend else (N.k(tuch(c, 'glatt'), d, .85, R.uniform(1.0, 1.35), q + d / 2, 0, .6, .02)); q += d + .004
    N.fertig(None, (x, y, z))

def sessel(x, y, dreh_=0.0, c='#8a2f6a'):
    """Ohrensessel, Sitzhöhe 1.45, Blick -Y; Figur hinein: hocke(..., 1.12), dann w.location.z = -.30"""
    s = punkt('sessel', None, (x, y, 0)); s.rotation_euler = (0, 0, dreh_); N = Netz('sessel'); c = stoff('samt' + c, c, klar(c, .76), rau=.8, skala=2, menge=.6, flaum=.6); N.k(c, 4.4, 3.2, 1.4, 0, 0, .75, .3); N.k(c, 4.4, 1.0, 5.2, 0, 1.5, 2.8, .4); [N.k(c, .95, 3.2, 2.5, v * 1.9, 0, 1.35, .35) for v in (-1, 1)]; [N.add(kugel(.13, .13, .08, 12), gold(), (x_, .98, h)) for x_ in (-1.1, 0, 1.1) for h in (3.0, 4.2)]; N.fertig(s); return s
class Knopf:
    """Rückgängig-Knopf: gelbe Dose mit rotem Leucht-Knopf nach vorn (-Y). an(True) = leuchtet, an(False) = grau und tot; druck 0..1; rueck = Text auf der Rückseite"""
    def __init__(s, eltern=None, gr=1.0, c='#f2b01e', text='UNDO', rueck=None):
        s.w = punkt('knopf', eltern); s.w.scale = (gr,) * 3; N = Netz('dose'); g = stoff('dose' + c, c, klar(c, .9), rau=.35, lack=.5, skala=2, menge=.4); m = metall('#2a2c34'); N.k(g, 1.15, .42, 1.35, 0, 0, 0, .12, seg=5); N.add(walze(.47, .16, 40, rk=.04), m, (0, -.24, .17), (PI / 2, 0, 0)); N.fertig(s.w); schrift(text, .30, stoff('dosenschrift', '#2a1a10', rau=.5), (0, -.225, -.47), eltern=s.w, dicke=.012)
        if rueck: [schrift(z, h, stoff('dosenschrift', '#2a1a10', rau=.5), (0, .225, y), (PI / 2, 0, PI), eltern=s.w, dicke=.012) for z, h, y in rueck]
        s.k = punkt('kuppel', s.w, (0, -.30, .17)); s.d = []
        for st in (stoff('knopfrot', '#e8141e', '#ff3a2a', rau=.12, lack=1, licht=.9), stoff('knopftot', '#5a5a60', '#47474c', rau=.5, skala=3, menge=.6)): N = Netz('kuppel'); N.add(kugel(.37, .24, .37, 34), st); s.d.append(N.fertig(s.k))
        s.an(True)
    def an(s, ja, druck=0.0): s.d[0].hide_render = not ja; s.d[1].hide_render = bool(ja); s.k.location = (0, -.30 + .14 * druck, .17)
class Ringe:
    """Zauber-Ringe beim Rückgängig-Machen, Blick -Y; t ab Druck"""
    def __init__(s, c=('#5ad8ff', '#ffffff', '#8a7aff')): s.w = punkt('ringe'); s.R = [Netz('ring').add(rohr([(math.cos(a), 0, math.sin(a)) for a in np.linspace(0, TAU, 73)], .035, 8, False), leuchte('zring' + q, q, 6)).fertig(s.w) for q in c]; [o.__setitem__('beweglich', 1) for o in s.R]
    def pose(s, t, pos, gr=4.0, dreh=0.0):
        s.w.location = pos; s.w.rotation_euler = (0, 0, dreh)
        for i, o in enumerate(s.R): q = (t - .09 * i) / .6; o.scale = (gr * (1 - (1 - klemm(q)) ** 3) + .01,) * 3 if 0 < q < 1 else (.001,) * 3; o.location = (0, -.1 * i, 0 if 0 < q < 1 else -300)
def brot(eltern=None, gr=1.0):
    """Dreieckiges Sandwich, Spitze oben, flach zur Kamera"""
    W = punkt('brot', eltern); W.scale = (gr,) * 3; N = Netz('brot'); b = stoff('toast', '#e8b468', '#d49a4a', rau=.9, skala=3, menge=.6, beule=.35, bskala=26); k = stoff('kruste', '#b06a28', rau=.85, beule=.3, bskala=20); U = [(-.85, -.55), (.85, -.55), (0, .75)]
    for y in (-.30, .30): N.add(prisma([(x * 1.04, z * 1.04 + .0) for x, z in U], .17), k, (0, y, 0), glatt=False); N.add(prisma([(x * .93, z * .93) for x, z in U], .20), b, (0, y, 0), glatt=False)
    N.add(prisma([(x * 1.10, z * 1.10 - .03) for x, z in U], .08), stoff('kaese', '#ffc52a', rau=.4, haut=.1), (0, -.10, 0), glatt=False); N.add(prisma([(x * 1.02, z * 1.02) for x, z in U], .10), stoff('schinken', '#f08a8a', rau=.5, haut=.15), (0, .02, 0), glatt=False); L = [(-.98, -.62)] + [(x, -.62 - .10 * (i % 2)) for i, x in enumerate(np.linspace(-.8, .8, 12))] + [(.98, -.62), (.52, .10), (.60, .22), (.32, .42), (.36, .56), (0, .92), (-.36, .56), (-.32, .42), (-.60, .22), (-.52, .10)]; N.add(prisma(L, .07), stoff('salat', '#6ac83a', '#3f9a2a', rau=.5, skala=3, menge=.6, durch=.2), (0, .14, 0), glatt=False); N.fertig(W, winkel=30); return W
class Hund:
    """Kleiner Block-Hund, Schulterhöhe etwa 1,6, Blick -Y"""
    def __init__(s, c='#f6ecd8', c2='#a8622c', band='#e02a3a', gr=1.0):
        f = stoff('fell' + c, c, klar(c, .86), rau=.95, skala=2.2, menge=.6, beule=.6, bskala=26, flaum=.5); f2 = stoff('fell' + c2, c2, klar(c2, .7), rau=.95, skala=2.2, menge=.6, beule=.6, bskala=26, flaum=.5); sw = stoff('augschwarz', '#0a0708', rau=.06, lack=1); w = stoff('augweiss', '#fbf8f0', rau=.12, lack=.8); s.w = punkt('hund'); s.w.scale = (gr,) * 3; s.leib = punkt('hleib', s.w, (0, .75, 1.0)); N = Netz('hleib'); N.k(f, 1.15, 1.95, 1.05, 0, 0, .15, .26, seg=5); N.k(f2, 1.19, .8, .7, 0, .25, .38, .22, seg=5); N.fertig(s.leib); s.beine = []
        for v in (-1, 1):
            for y in (-.65, .65): b = punkt('hbein', s.w, (v * .36, .75 + y, .85)); N = Netz('hbein'); N.k(f, .40, .42, .9, 0, 0, -.38, .13, seg=4); N.k(f2, .44, .52, .26, 0, -.05, -.72, .1, seg=4); N.fertig(b); s.beine.append(b)
        s.schwanz = punkt('hschw', s.leib, (0, .95, .45)); N = Netz('hschw'); N.add(rohr([(0, 0, 0), (0, .3, .25), (0, .42, .65), (0, .30, .95)], [.17, .16, .13, .06], 12), f2); N.fertig(s.schwanz); s.kopf = punkt('hkopf', s.w, (0, -.15, 1.75)); N = Netz('hkopf'); N.k(f, 1.35, 1.15, 1.2, 0, -.15, .45, .3, seg=6); N.k(f2, .62, .4, .72, .36, -.56, .72, .18, seg=4); N.k(f, .78, .62, .52, 0, -.88, .16, .2, seg=5); N.add(kugel(.2, .15, .15, 20), sw, (0, -1.22, .34)); N.add(rohr([(-.24, -1.16, .06), (-.10, -1.20, -.02), (0, -1.21, .05), (.10, -1.20, -.02), (.24, -1.16, .06)], .025, 8), sw)
        for v in (-1, 1): N.add(kugel(.23, .13, .27, 22), w, (v * .34, -.71, .68)); N.add(kugel(.155, .09, .19, 20), sw, (v * .32, -.80, .67)); N.add(kugel(.05, .03, .05, 10), leuchte('augglanz', '#ffffff', 1.4), (v * .32 - .05, -.885, .75))
        N.fertig(s.kopf); s.ohren = []
        for v in (-1, 1): o = punkt('hohr', s.kopf, (v * .62, -.05, .92)); N = Netz('hohr'); N.k(f2, .22, .52, .95, v * .10, 0, -.38, .1, seg=4); N.fertig(o); s.ohren.append(o)
        s.zunge = punkt('zunge', s.kopf, (0, -1.10, .0)); N = Netz('zunge'); N.k(stoff('zunge', '#f07a8a', rau=.4, haut=.2), .28, .10, .42, 0, 0, -.18, .05, seg=4); N.fertig(s.zunge); N = Netz('band'); N.add(rohr([(.56 * math.cos(a), .50 * math.sin(a), 0) for a in np.linspace(0, TAU, 33)], .11, 10, False), tuch(band)); N.add(walze(.19, .06, 24), gold(), (0, -.62, -.22), (PI / 2, 0, 0)); N.fertig(s.w, (0, -.02, 1.56))
    def pose(s, x, y, z=0, dreh=0.0, T=0.0, lauf=0.0, kopf=(0, 0, 0), sitz=0.0, wedel=1.0, hoch=0.0, zunge=True, kipp=0.0, pfote=0.0):
        q = T * 17; s.w.location = (x, y, z + hoch + .28 * abs(math.sin(q * .5)) * lauf); s.w.rotation_euler = (kipp + .12 * math.sin(q) * lauf, 0, dreh); s.leib.rotation_euler = (.62 * sitz, 0, 0); s.leib.location = (0, .75 - .1 * sitz, 1.0 - .22 * sitz); s.schwanz.rotation_euler = (0, 0, .75 * math.sin(T * 15) * wedel); s.kopf.rotation_euler = (kopf[0], kopf[2], kopf[1]); s.zunge.rotation_euler = (.12 * math.sin(T * 12), 0, 0); s.zunge.scale = (1 if zunge else .01,) * 3
        for i, b in enumerate(s.beine): h = i % 2; b.rotation_euler = (.95 * math.sin(q + (0 if h else PI) + (.4 if i > 1 else 0)) * lauf - (1.35 * sitz if h else 0) - (pfote if i == 2 else 0), 0, 0); b.location = (b.location.x, .75 + (.65 if h else -.65), .85 - (.50 * sitz if h else 0))
        for i, o in enumerate(s.ohren): o.rotation_euler = (0, (-1 if i == 0 else 1) * (-.12 - .5 * abs(math.sin(q * .5)) * lauf), 0)
def stiefel(eltern=None, matsch=True):
    W = punkt('stiefel', eltern); N = Netz('stiefel'); l = stoff('stiefel', '#5a3420', '#3a2010', rau=.5, skala=2, menge=.6); m = stoff('matsch', '#4a3018', '#2f1d0c', rau=.35, skala=2, menge=.8, beule=.8, bskala=7, lack=.3); R = _r.Random(2)
    for v in (-1, 1):
        x, d = v * .62, -v * .15; N.k(l, .82, .82, 1.35, x, .25, .85, .16, (0, 0, d), seg=5); N.k(l, .84, 1.45, .62, x, -.10, .33, .22, (0, 0, d), seg=5); N.k(stoff('sohle_s', '#22140c', rau=.9), .92, 1.55, .16, x, -.10, .08, .05, (0, 0, d)); N.add(rohr([(x + .42 * math.cos(a), .25 + .42 * math.sin(a), 1.5) for a in np.linspace(0, TAU, 25)], .08, 8, False), stoff('stiefelrand', '#c8a060', rau=.8))
        if matsch: [N.add(kugel(q := R.uniform(.10, .30), q, q * .55, 12), m, (x + R.uniform(-.42, .42), -.1 + R.uniform(-.75, .7), R.uniform(.05, .62))) for _ in range(34)]
    if matsch: N.add(kugel(1.5, 1.2, .07, 30), m, (0, -.1, .02))
    N.fertig(W); return W
def strahler(pos, ziel, watt=2500, farbe='#ffe2a8', winkel=48, eltern=None):
    l = bpy.data.lights.new('sp', 'SPOT'); l.energy = watt; l.color = rgb(farbe)[:3]; l.spot_size = math.radians(winkel); l.spot_blend = .35; l.shadow_soft_size = .12; o = bpy.data.objects.new('sp', l); bpy.context.scene.collection.objects.link(o); o.location = pos; o.rotation_euler = (Vector(ziel) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
    if eltern is not None: o.parent = eltern
    return o
