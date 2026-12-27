"""Block-Figuren in Film-Qualität. Höhe etwa 5,3 (Beine 2, Rumpf 2, Kopf 1,2). Gesicht nach -Y. Gelenke: wurzel, rumpf, kopf, armL/armR (Schulter), beinL/beinR (Hüfte).
L = Figur-links = Bild-rechts (+X)."""
from kern import *
import gesicht, random as _r
ORD = '/tmp/film3d_gesichter'
def klar(h, f): h = h.lstrip('#'); return '#' + ''.join(f'{max(0, min(255, int(int(h[i:i + 2], 16) * f))):02x}' for i in (0, 2, 4))
def tuch(c, art='stoff'):
    if art == 'strick': return stoff('strick' + c, c, klar(c, .8), rau=.92, skala=2, menge=.35, beule=.55, bart='strick', bskala=88, flaum=.4)
    if art == 'jeans': return stoff('jeans' + c, c, klar(c, 1.35), rau=.85, skala=5, menge=.5, beule=.35, bart='gewebe', bskala=230, flaum=.2)
    if art == 'leder': return stoff('leder' + c, c, klar(c, .6), rau=.42, skala=4, menge=.7, beule=.18, bart='voronoi', bskala=42, lack=.15)
    if art == 'glatt': return stoff('glatt' + c, c, klar(c, .88), rau=.5, skala=3, menge=.4, beule=.08, bskala=6)
    return stoff('stoff' + c, c, klar(c, .82), rau=.86, skala=1.7, menge=.55, beule=.30, bart='noise', bskala=2.6, bstreck=(1, 1, .7), flaum=.35)
def hautst(c): return stoff('haut' + c, c, klar(c, .94), rau=.48, skala=2, menge=.5, haut=.22, beule=.04, bskala=30)
def haarst(c):
    if 'haar' + c in STOFFE: return STOFFE['haar' + c]
    m = stoff('haar' + c, klar(c, 1.05), klar(c, .72), rau=.42, skala=1.0, streck=(6, 6, 1.0), menge=.7, insel=.12, ton=.012, glanz=.45, lack=.12); K = Knoten(m); P = next(n for n in K.n if n.type == 'BSDF_PRINCIPLED'); alt = P.inputs['Base Color'].links[0].from_socket
    pt = K.neu('ShaderNodeNewGeometry').outputs['Pointiness']; a = K.mix(K.neu('ShaderNodeMapRange', {0: pt, 1: .44, 2: .505, 3: 1.0, 4: 0.0}).outputs[0], alt, rgb(klar(c, .34))); b = K.mix(K.neu('ShaderNodeMapRange', {0: pt, 1: .515, 2: .60, 3: 0.0, 4: .75}).outputs[0], a, rgb(klar(c, 1.45))); K.l.new(b, P.inputs['Base Color']); return m

def kopfstoff(name, haut, bildpfad, w, h):
    """Haut mit gemaltem Gesicht auf der Vorderseite (Objekt-Koordinaten, kein UV)"""
    m = hautst(haut).copy(); m.name = 'kopf_' + name; K = Knoten(m); P = next(n for n in K.n if n.type == 'BSDF_PRINCIPLED'); alt = P.inputs['Base Color'].links[0].from_socket
    ko = K.neu('ShaderNodeTexCoord').outputs['Object']; x = K.neu('ShaderNodeSeparateXYZ', {0: ko}); uv = K.neu('ShaderNodeCombineXYZ', {0: K.rechne('ADD', K.rechne('DIVIDE', x.outputs[0], w), .5), 1: K.rechne('ADD', K.rechne('DIVIDE', x.outputs[2], h), .5)}).outputs[0]
    T = K.neu('ShaderNodeTexImage', {'Vector': uv}, extension='CLIP', name='gesicht'); T.image = bpy.data.images.load(bildpfad, check_existing=True); vorn = K.rechne('LESS_THAN', x.outputs[1], -.2)
    K.l.new(K.mix(K.rechne('MULTIPLY', T.outputs[1], vorn), alt, T.outputs[0]), P.inputs['Base Color']); return m, T

def haare(fig, art, c, eltern, w=1.25, d=1.2, h=1.12, saat=3, extra=None, hut=False):
    """Haare aus dicken Strähnen mit Rillen. Kopfmitte = 0. art: wuschel scheitel lang bob kurz dutt pferdeschwanz zoepfe locken glatze"""
    if art == 'glatze': return None
    R = _r.Random(saat); st = haarst(c); N = Netz('haar'); W, D, H = w / 2, d / 2, h / 2; oben = H + .16
    def huelle(a, z, dick):
        """Punkt auf der Kopfhülle: Winkel a (0 = vorn -Y), Höhe z; oben Kuppel"""
        e = 3.0; ca, sa = math.cos(a), math.sin(a); r = (abs(sa / (W + dick)) ** e + abs(ca / (D + dick)) ** e) ** (-1 / e); f = 1.0
        if z > .05: q = min(1, (z - .05) / (oben + dick * .6 - .05)); f = (max(0, 1 - q ** 2.6)) ** (1 / 2.6)
        return np.array([r * f * sa, -r * f * ca, z])
    def straehne(a0, a1, z1, br, dick=.13, start=.93, hub=.0, spitze=.22, scheitel=(0, .1), welle=0.0, raus=0.0, fe=1.0):
        pts = []; no = []; n = 12; zt = oben + dick * .5
        for i in range(n + 1):
            t = i / n; a = a0 + (a1 - a0) * t ** fe + welle * math.sin(t * 7); z = zt * start + (z1 - zt * start) * (t ** 1.55); p = huelle(a, z, dick + raus * t * t); s = np.array([scheitel[0], scheitel[1], zt]); m = max(0, 1 - t * 4.2); p = p * (1 - m) + s * m + np.array([0, 0, hub * math.sin(PI * min(1, t * 1.6))]); pts.append(p); q = p - np.array([0, .0, -.1]); no.append(q / np.linalg.norm(q))
        rad = [br * (.35 + .65 * min(1, 3.2 * i / n)) * (1 if i / n < .6 else 1 - (1 - spitze) * ((i / n - .6) / .4) ** 1.7) for i in range(n + 1)]
        N.add(rohr(pts, rad, 30, True, .55, no, 6, .10), st)
    def kappe(zu=-.12): N.add(bew(kugel(W + .07, D + .07, oben + .02, 28), (0, .03, 0), sk=(1, 1, 1)), st) if False else [straehne(TAU * i / 16, TAU * i / 16, (.36 if math.cos(TAU * i / 16) > .55 else zu), .24, .06) for i in range(16)]
    J = lambda s: R.uniform(-s, s)
    if hut:  # unter Mütze oder Hut: nur Seiten, Nacken und ein paar Strähnen vorn
        lang = {'lang': -1.25, 'bob': -.62, 'kurz': -.2, 'zoepfe': -.3}.get(art, -.36); q = oben; oben = .52
        for i in range(17): a = .92 + (TAU - 1.84) * (i + .5) / 17 + J(.05); straehne(a, a + J(.1), lang + J(.07), .22, .12 + R.random() * .04, start=.98, scheitel=(0, .1))
        if art not in ('kurz', 'dutt'): [straehne(a, a + (.12 if a > 0 else -.12), .24 - .16 * a * a + J(.03), .17, .16, start=.98, spitze=.15) for a in np.linspace(-.95, .95, 8)]
        if art != 'zoepfe': return N.fertig(eltern, winkel=80)
        for v in (-1, 1): N.add(kugel(.15, .15, .15, 14), tuch((extra or {}).get('band', '#e8304a')), (v * (W + .2), .1, -.12)); [N.add(kugel(.2 - .015 * i, .2 - .015 * i, .17, 14), st, (v * (W + .28 + .02 * i), .08, -.34 - .23 * i)) for i in range(5)]
        return N.fertig(eltern, winkel=80)
    if art in ('wuschel', 'scheitel', 'lang', 'bob', 'dutt', 'pferdeschwanz', 'zoepfe'):
        lang = {'lang': -1.25, 'bob': -.62}.get(art, -.36); kappe(lang + .25 if art in ('lang', 'bob') else -.2); pony = {'wuschel': .27, 'scheitel': .34, 'bob': .30, 'lang': .34, 'dutt': .42, 'pferdeschwanz': .34, 'zoepfe': .32}[art]; sx = {'scheitel': .28, 'lang': .1, 'pferdeschwanz': -.22}.get(art, 0)
        if art in ('dutt',):
            for i in range(22): a = TAU * i / 22 + J(.05); straehne(a, a + J(.05), .36 if math.cos(a) > .5 else -.18, .2, .12, scheitel=(0, .18))
            N.add(kugel(.44, .42, .36, 24), st, (0, .2, oben + .34)); [N.add(rohr([(.42 * math.cos(b + u) * math.cos(u * 1.3 - .6), .2 + .42 * math.sin(b + u) * math.cos(u * 1.3 - .6), oben + .34 + .36 * math.sin(u * 1.3 - .6)) for u in np.linspace(0, 1.6, 9)], [.05, .1, .12, .13, .13, .12, .1, .08, .04], 10, True, .6), st) for b in np.linspace(0, TAU, 9)[:-1]]
        else:
            for i in range(15):  # hinten + Seiten
                a = .95 + (TAU - 1.9) * (i + .5) / 15 + J(.06); straehne(a + J(.1), a + J(.12), lang + J(.09), .235 + J(.02), .15 + R.random() * .05, welle=.03 if art != 'lang' else .07, raus=.05 if art != 'lang' else .1, scheitel=(sx, .1))
            for i in range(12):
                a = 1.05 + (TAU - 2.1) * (i + .5) / 12; straehne(a, a + J(.15), lang * .35 + J(.1), .21, .235, spitze=.15, scheitel=(sx, .1))
            n = 9
            for i in range(n):  # Pony, vom Scheitel weggekämmt
                t = i / (n - 1); a = lerp(-1.02, 1.02, t); ax = math.atan2(sx, .6); v = 1 if a > ax else -1; straehne(ax + (a - ax) * .35, a + v * .1, pony + .1 * abs(a) ** 2 * (-1.6) + J(.045) - (.09 if art == 'wuschel' and i % 2 else 0), .19 + J(.02), .19 + .05 * (i % 2), hub=.05, spitze=.12, scheitel=(sx, 0), fe=.8)
            for i in range(5): t = i / 4; straehne(math.atan2(sx, .6) + lerp(-.3, .3, t), lerp(-.75, .75, t), pony + .16 + J(.04), .15, .27, hub=.08, spitze=.1, scheitel=(sx, .05), fe=.8)
            if art in ('scheitel', 'wuschel') and not hut: N.add(rohr([(sx - .02 + .30 * u, .05 - .05 * u, oben + .08 + .26 * math.sin(PI * min(1, u * 1.05)) ** .8) for u in np.linspace(0, 1, 12)], [.05] * 6 + [.045, .04, .034, .026, .018, .008], 10), st)
            if art == 'pferdeschwanz': N.add(kugel(.17, .17, .17, 14), tuch((extra or {}).get('band', '#e8304a')), (0, D + .3, .42)); [N.add(rohr([(0, D + .3, .42), (J(.1) + q * .12, D + .75, .42), (q * .2 + J(.08), D + .85, -.2), (q * .16, D + .72 + J(.1), -.95)], [.13, .22, .23, .05], 12, True, .7, (0, 1, .2), 4, .07), st) for q in (-1.3, -.5, .3, 1.1)]
            if art == 'zoepfe':
                for v in (-1, 1): N.add(kugel(.15, .15, .15, 14), tuch((extra or {}).get('band', '#e8304a')), (v * (W + .2), .1, -.12)); [N.add(kugel(.2 - .015 * i, .2 - .015 * i, .17, 14), st, (v * (W + .28 + .02 * i), .08, -.34 - .23 * i)) for i in range(5)]
    if art == 'kurz':
        kappe(.02)
        for i in range(40): a = TAU * i / 40 * 1.0 + J(.05); q = (i * 7 % 40) / 40; r = .15 + .75 * q; x, y = r * W * math.sin(a), -r * D * math.cos(a); z = oben - .05 - .16 * r * r; N.add(rohr([(x, y, z - .12), (x * 1.02, y - .05, z + .13), (x * 1.04, y - .17, z + .27 + J(.04))], [.13, .115, .02], 10, True, .75, (0, 1, 0), 4, .06), st)
        for i in range(18): a = .75 + (TAU - 1.5) * (i + .5) / 18; straehne(a, a + J(.05), -.12 + J(.05), .17, .1, spitze=.3)
        for i in range(8): a = lerp(-.75, .75, i / 7); straehne(a * .8, a, .36 + J(.02), .13, .12, spitze=.4)
    if art == 'locken':
        kappe(-.05)
        for i in range(120):
            a = R.random() * TAU; z = R.uniform(-.38, oben); 
            if math.cos(a) > .45 and z < .34: continue
            p = huelle(a, z, .12); s = R.uniform(.13, .19); o = R.random() * TAU; N.add(rohr([(s * math.cos(u) , s * math.sin(u) * .5, s * math.sin(u) * .85 + u * .012) for u in np.linspace(0, TAU * 1.15, 14)], [.04] + [.075] * 12 + [.03], 8), st, p, (J(.7), J(.7), o))
    return N.fertig(eltern, winkel=80)

class Figur:
    """Figur(name, haut, haar=(art, farbe), ges={…}, oben={art:hemd|hoodie|pulli|shirt|kleid|weste|latz|jacke|schuerze, c, c2}, unten={c, art}, schuh={c, sohle}, extra=[…])"""
    def __init__(s, name, haut='#f2c79a', haar=('scheitel', '#c87a2a'), ges=None, oben=None, unten=None, schuh=None, extra=(), gr=1.0, saat=3):
        s.name = name; s.haut = haut; s.ges = dict(haut=haut, braue=klar(haar[1], .5)); s.ges.update(ges or {}); s.gr = gr; oben = oben or dict(art='shirt', c='#3a6ac0'); unten = unten or dict(c='#26345e', art='jeans'); schuh = schuh or dict(c='#f4f2ee', sohle='#ffffff'); O = oben; H = hautst(haut); c = O['c']; c2 = O.get('c2', '#f6f2ea'); A = O['art']; T = tuch(c, O.get('tuch', 'strick' if A == 'pulli' else 'stoff')); T2 = tuch(c2); Tk = tuch(klar(c, .8))
        s.w = punkt(name); s.w.scale = (gr,) * 3; s.rumpf = punkt(name + '_ru', s.w, (0, 0, 2.0)); s.kopf = punkt(name + '_ko', s.rumpf, (0, 0, 2.0)); s.armL = punkt(name + '_aL', s.rumpf, (1.5, 0, 1.62)); s.armR = punkt(name + '_aR', s.rumpf, (-1.5, 0, 1.62)); s.beinL = punkt(name + '_bL', s.w, (.5, 0, 2.0)); s.beinR = punkt(name + '_bR', s.w, (-.5, 0, 2.0))
        # Rumpf (Hüfte z 0 … Schulter z 2)
        N = Netz('rumpf'); N.k(T, 1.98, .98, 1.98, 0, 0, 1.0, .11, seg=4)
        kn = stoff('knopf', '#efe9da', rau=.3, glanz=.7); vo = -.49
        if A in ('hemd', 'jacke'):
            N.k(T, .30, .05, 1.80, 0, vo - .015, .94, .02); [N.add(kugel(.055, .03, .055, 12), kn, (0, vo - .05, .25 + .36 * i)) for i in range(5)]
            for v in (-1, 1): N.k(T, .56, .06, .54, v * .55, vo - .02, 1.16, .025); N.k(Tk, .60, .07, .17, v * .55, vo - .04, 1.40, .025); N.add(kugel(.04, .025, .04, 10), kn, (v * .55, vo - .085, 1.39)); N.add(prisma([(0, 0), (.52, .10), (.62, .34), (.10, .34)] if v > 0 else [(0, 0), (-.10, .34), (-.62, .34), (-.52, .10)], .10), T, (v * .02, vo - .03, 1.70), (-.12, 0, 0), glatt=False)
            N.k(T, 1.15, 1.0, .20, 0, 0, 1.98, .07); N.k(Tk, 2.01, 1.01, .12, 0, 0, .08, .04)
        if A == 'hoodie':
            N.k(Tk, 2.02, 1.02, .22, 0, 0, .11, .07); N.add(prisma([(-.62, .30), (.62, .30), (.62, .52), (.42, .92), (-.42, .92), (-.62, .52)], .07), T, (0, vo - .03, 0), glatt=False); N.add(rohr([(.60 * math.sin(a), -.50 * math.cos(a) + .02, 1.99 - .07 * math.cos(a)) for a in np.linspace(-PI, PI, 41)[:-1]], .125, 14, False), T); N.add(kugel(.62, .34, .46, 20), T, (0, .56, 1.72)); wsch = stoff('schnur', '#fbfaf6', rau=.7); [(N.add(rohr([(v * .16, vo - .09, 1.86), (v * .17, vo - .06, 1.6), (v * .19, vo - .05, 1.28)], .026, 8), wsch), N.k(wsch, .06, .06, .12, v * .19, vo - .05, 1.24, .02)) for v in (-1, 1)]
        if A == 'pulli': N.k(Tk, 2.02, 1.02, .2, 0, 0, .1, .07); N.k(Tk, 1.12, .95, .2, 0, 0, 2.02, .09)
        if A == 'shirt': N.add(rohr([(.56 * math.sin(a), -.47 * math.cos(a), 1.99) for a in np.linspace(-PI, PI, 26)], .06, 10, False), Tk)
        if A in ('kleid', 'latz', 'schuerze'):
            for v in (-1, 1): N.k(T2 if A != 'kleid' else T2, .30, 1.04, 1.0, v * .58, 0, 1.52, .05)
            N.k(T2, 1.30, .07, .86, 0, vo - .02, 1.02, .03); N.k(Tk if A == 'kleid' else T2, 2.02, 1.03, .17, 0, 0, .55, .05); [N.add(kugel(.07, .04, .07, 12), stoff('messing', '#d8a030', rau=.25, metall=.9), (v * .55, vo - .06, 1.36)) for v in (-1, 1)]
            if A == 'latz': N.k(T2, 2.0, 1.0, .5, 0, 0, .25, .06); N.k(T2, .62, .06, .4, 0, vo - .06, .98, .03)
        if A == 'weste': N.k(T2, .5, .06, 1.35, 0, vo - .012, 1.25, .02); [N.add(prisma([(0, 1.99), (v * .34, 1.99), (v * .06, .95)] if v < 0 else [(0, 1.99), (v * .06, .95), (v * .34, 1.99)], .05), T, (v * .24, vo - .03, 0), glatt=False) for v in (-1, 1)]; [N.add(kugel(.05, .03, .05, 12), kn, (0, vo - .06, .25 + .25 * i)) for i in range(3)]; N.k(T, .8, .06, .9, .5, vo - .02, .5, .03); N.k(T, .8, .06, .9, -.5, vo - .02, .5, .03)
        if O.get('motiv'): s._motiv(N, O['motiv'], O.get('mc', '#ffd23a'), vo)
        if unten.get('guertel'): N.k(tuch(unten['guertel'], 'leder'), 2.03, 1.03, .2, 0, 0, .06, .04); N.k(stoff('messing', '#d8a030', rau=.25, metall=.9), .3, .06, .26, 0, vo - .05, .06, .03)
        N.fertig(s.rumpf)
        if A == 'kleid': K = Netz('rock'); n = 40; K.add(dreh([(1.0 + .0 * i, .6) if i == 0 else (1.0 + .42 * i / 6, .6 - 1.75 * i / 6) for i in range(7)] + [(1.34, -1.13), (.9, .45)], n), T); p = K.P[0]; a = np.arctan2(p[:, 1], p[:, 0]); f = 1 + .035 * np.cos(a * 14) * np.clip(-(p[:, 2] - .5), 0, 1); K.P[0] = p * np.stack([f * 1.0, f * .66, np.ones(len(p))], 1); K.fertig(s.rumpf, winkel=80)
        # Arme (Schulter = 0, Hand unten z -1.62)
        kurz = O.get('aermel', {'hemd': 'gerollt', 'shirt': 'kurz', 'kleid': 'puff', 'latz': 'kurz', 'schuerze': 'gerollt'}.get(A, 'lang')); Ta = T2 if A == 'kleid' else tuch(O['ca'], O.get('tuch', 'stoff')) if O.get('ca') else T
        for v, P in ((1, s.armL), (-1, s.armR)):
            N = Netz('arm')
            if kurz == 'lang': N.k(Ta, .97, .97, 1.62, 0, 0, -.44, .11, seg=4); N.k(tuch(O.get('cb', klar(c, .8) if A != 'hoodie' else '#f8f5ee')), 1.0, 1.0, .20, 0, 0, -1.17, .06); N.k(H, .93, .93, .46, 0, 0, -1.40, .12, seg=4)
            elif kurz == 'gerollt': N.k(Ta, .98, .98, 1.18, 0, 0, -.22, .11, seg=4); N.k(Ta, 1.03, 1.03, .24, 0, 0, -.76, .07); N.k(H, .91, .91, .95, 0, 0, -1.16, .12, seg=4)
            elif kurz == 'puff': N.add(kugel(.62, .60, .52, 24), Ta, (v * -.04, 0, -.02)); N.k(Ta, .98, .98, .14, 0, 0, -.44, .05); N.k(H, .86, .86, 1.5, 0, 0, -.88, .13, seg=4)
            else: N.k(Ta, .98, .98, .98, 0, 0, -.12, .11, seg=4); N.k(H, .91, .91, 1.2, 0, 0, -1.02, .12, seg=4)
            N.fertig(P)
        # Beine (Hüfte = 0, Sohle z -2)
        U = tuch(unten['c'], unten.get('art', 'jeans')); naht = stoff('naht', '#d89a3a', rau=.7); Sc = tuch(schuh['c'], schuh.get('art', 'glatt')); So = stoff('sohle' + schuh.get('sohle', '#ffffff'), schuh.get('sohle', '#ffffff'), klar(schuh.get('sohle', '#ffffff'), .85), rau=.6)
        for v, P in ((1, s.beinL), (-1, s.beinR)):
            N = Netz('bein'); ku = unten.get('kurz'); lg = .95 if ku else 1.62
            if A == 'kleid': N.k(tuch('#fbf8f2'), .80, .80, 1.6, 0, 0, -.8, .1)
            else:
                N.k(U, .96, .96, lg, 0, 0, -lg / 2 + .02, .09, seg=4); N.k(U, 1.0, 1.0, .16, 0, 0, -lg + .06, .05); N.k(naht, .02, .02, lg - .2, v * .485, -.1, -lg / 2, .005) if unten.get('art', 'jeans') == 'jeans' else None
                if ku: N.k(H, .86, .86, 1.0, 0, 0, -1.3, .1, seg=4); N.k(tuch('#fbf8f2'), .89, .89, .3, 0, 0, -1.55, .06)
            N.k(Sc, .98, 1.16, .34, 0, -.08, -1.72, .12, seg=4); N.k(So, 1.04, 1.26, .15, 0, -.09, -1.925, .05); N.k(Sc, .74, .42, .13, 0, -.47, -1.58, .06); [N.k(stoff('senkel' + schuh.get('senkel', '#ffffff'), schuh.get('senkel', '#ffffff'), rau=.7), .5, .055, .045, 0, -.32 - .11 * i, -1.515 - .012 * i, .015) for i in range(3)]; N.k(So, .8, .06, .2, 0, -.68, -1.80, .03)
            N.fertig(P)
        # Kopf (Hals = 0, Mitte z .60)
        w, h = 1.25, 1.12; N = Netz('kopf'); m, s.tex = kopfstoff(name, haut, gesicht.bild(ORD, s.ges), w, h); N.add(kasten(w, 1.2, h, .20, 6), m); s.kopfnetz = N.fertig(s.kopf, (0, 0, .60)); N = Netz('hals'); N.k(H, .72, .7, .3, 0, 0, .02, .08); [N.add(kugel(.08, .13, .16, 12), H, (v * .64, .04, .56)) for v in (-1, 1)]; N.fertig(s.kopf); s.haar = haare(s, haar[0], haar[1], s.kopf, saat=saat, extra=dict(band=(ges or {}).get('band', '#e8304a')), hut=any((e[0] if isinstance(e, tuple) else e) in ('kappe', 'schieber') for e in extra))
        if s.haar: s.haar.location = (0, 0, .60)
        for e in extra: s._extra(e, vo)
        s.au = 'neutral'; s.blick = (0, 0); s.basis = {}
    def _motiv(s, N, m, c, vo):
        st = stoff('motiv' + c, c, rau=.7); z = 1.1; y = vo - .02
        if m == 'stern': N.add(prisma([(.42 * math.sin(PI * i / 5) * (1 if i % 2 == 0 else .45), .42 * math.cos(PI * i / 5) * (1 if i % 2 == 0 else .45)) for i in range(9, -1, -1)][::1], .04), st, (0, y, z), glatt=False)
        if m == 'streifen': [N.k(st, 2.0, 1.0, .17, 0, 0, .35 + .42 * i, .02) for i in range(4)]
        if m == 'blitz': N.add(prisma([(-.05, -.5), (.28, .08), (.04, .08), (.18, .5), (-.28, -.05), (-.04, -.05)], .04), st, (0, y, z), glatt=False)
        if m == 'herz': N.add(prisma([(.03 * 16 * math.sin(t) ** 3 * .9, .028 * (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t))) for t in np.linspace(TAU, 0, 40)[:-1]], .04), st, (0, y, z), glatt=False)
    def _extra(s, e, vo):
        a, c = (e if isinstance(e, tuple) else (e, None)); N = Netz('extra'); me = stoff('messing', '#d8a030', rau=.25, metall=.9)
        if a == 'brille': r = stoff('gestell' + (c or '#5a3418'), c or '#5a3418', rau=.3, lack=.4); [N.add(rohr([(v * .27 + .19 * math.cos(t), -.655, .635 + .165 * math.sin(t)) for t in np.linspace(0, TAU, 28)], .022, 8, False), r) for v in (-1, 1)]; N.add(rohr([(-.09, -.66, .65), (0, -.68, .675), (.09, -.66, .65)], .02, 8), r); [N.add(rohr([(v * .46, -.65, .66), (v * .66, -.5, .66), (v * .68, 0, .64)], .02, 8), r) for v in (-1, 1)]
        if a == 'schnauzer': h = haarst(c or '#d8d4cc'); [N.add(rohr([(v * .02, -.66, .39), (v * .14, -.70, .385), (v * .28, -.68, .345), (v * .38, -.64, .30 + .03 * q)], [.05, .075, .06, .012], 10, True, .7), h) for v in (-1, 1) for q in (0, 1.5)]
        if a == 'kappe': t = tuch(c or '#d82a2a'); P = [(.0, 1.58), (.38, 1.54), (.68, 1.40), (.85, 1.16), (.88, .94), (.78, .92)]; N.add(dreh(P, 32), t); N.add(prisma([(.72 * math.cos(q), .72 * math.sin(q) + .0) for q in np.linspace(0, PI, 20)] + [(-.60, -.12), (.60, -.12)], .07), t, (0, -.70, .97), (-PI / 2 + .14, 0, 0), glatt=False); N.add(kugel(.07, .07, .05, 12), t, (0, 0, 1.59))
        if a == 'schieber': t = tuch(c or '#5a7a9a', 'jeans'); N.add(dreh([(0, 1.62), (.45, 1.60), (.82, 1.50), (1.0, 1.34), (.99, 1.24), (.86, 1.12), (.80, 1.02), (.70, 1.0)], 40), t, (0, .03, 0), (.06, 0, 0)); N.add(kugel(.62, .40, .07, 28), t, (0, -.80, 1.06), (.28, 0, 0)); N.add(kugel(.09, .09, .06, 14), t, (0, .1, 1.62))
        if a == 'kopfhoerer': k = stoff('kh' + (c or '#2a6ad8'), c or '#2a6ad8', rau=.3, lack=.5); q = stoff('khs', '#22262c', rau=.5); N.add(rohr([(.86 * math.sin(t), .05, .62 + 1.02 * math.cos(t)) for t in np.linspace(-1.5, 1.5, 26)], .07, 10, True, 1.6), q); [(N.add(walze(.30, .2, 28, rk=.06), k, (v * .86, .05, .56), (0, PI / 2, 0)), N.add(walze(.24, .12, 24, rk=.04), q, (v * .74, .05, .56), (0, PI / 2, 0)), N.add(walze(.16, .06, 24, rk=.02), q, (v * .98, .05, .56), (0, PI / 2, 0))) for v in (-1, 1)]
        if a == 'schleife': t = tuch(c or '#e8304a'); [N.add(kugel(.24, .10, .19, 16), t, (v * .24, -.05, 1.52), (0, v * .35, 0)) for v in (-1, 1)]; N.add(kugel(.09, .1, .1, 12), t, (0, -.06, 1.5))
        if a == 'schal': t = tuch(c or '#d83a3a', 'strick'); N.add(rohr([(.72 * math.sin(q), -.62 * math.cos(q), .06 + .04 * math.sin(3 * q)) for q in np.linspace(0, TAU, 30)], .2, 14, False), t); N.k(t, .36, .13, 1.1, .3, -.68, -.55, .06, (.08, .06, 0))
        if a == 'fliege': t = tuch(c or '#c8282a'); [N.add(prisma([(0, -.05), (v * .3, -.17), (v * .3, .17), (0, .05)] if v > 0 else [(0, .05), (-.3, .17), (-.3, -.17), (0, -.05)], .1), t, (0, vo - .06, -.12), glatt=False) for v in (-1, 1)]; N.add(kugel(.07, .08, .07, 12), t, (0, vo - .09, -.12))
        if a == 'blume': [N.add(kugel(.075, .04, .075, 12), stoff('bluete' + (c or '#ffffff'), c or '#ffffff', rau=.6), (.52 + .085 * math.sin(TAU * i / 5), -.62, 1.02 + .085 * math.cos(TAU * i / 5))) for i in range(5)]; N.add(kugel(.05, .06, .05, 10), stoff('bl', '#f8b820'), (.52, -.64, 1.02))
        if N.P: N.fertig(s.kopf, winkel=60)
        if a == 'kette': N = Netz('kette'); [N.add(kugel(.075, .075, .075, 12), stoff('perle', '#f6efe4', rau=.2, lack=.6), (.62 * math.sin(q), vo - .05 + .25 * (1 - math.cos(q)) , 1.84 - .16 * math.cos(q) ** 2 * (1 if math.cos(q) > 0 else 0))) for q in np.linspace(-1.5, 1.5, 17)]; N.fertig(s.rumpf)
        if a == 'schuerze': t = tuch(c or '#f4efe2'); N = Netz('schuerze'); N.k(t, 1.5, .06, 1.3, 0, vo - .04, 1.0, .03); N.k(t, 1.9, .07, 1.7, 0, vo - .06, -.35, .03); N.k(t, .7, .05, .5, 0, vo - .10, -.1, .03); [N.k(t, .14, 1.06, .1, v * .5, 0, 2.0, .03) for v in (-1, 1)]; N.k(t, 2.04, 1.04, .13, 0, 0, .42, .03); N.fertig(s.rumpf)
    # ------------------------------------------------ Pose (alle Winkel in Radiant, + = nach vorn heben)
    def pose(s, x=0, y=0, z=0, dreh=0.0, kopf=(0, 0, 0), rumpf=(0, 0, 0), aL=(0, 0), aR=(0, 0), bL=0.0, bR=0.0, hoch=0.0, kipp=(0, 0), aLd=0.0, aRd=0.0):
        """kopf/rumpf = (nicken, drehen, neigen); aL/aR = (vor, seitlich ab); bL/bR = vor"""
        s.w.location = (x, y, z + hoch * s.gr); s.w.rotation_euler = (kipp[0], kipp[1], dreh); s.rumpf.rotation_euler = (rumpf[0], rumpf[2], rumpf[1]); s.kopf.rotation_euler = (kopf[0], kopf[2], kopf[1])
        s.armL.rotation_euler = (-aL[0], -aL[1], aLd); s.armR.rotation_euler = (-aR[0], aR[1], aRd); s.beinL.rotation_euler = (-bL, 0, 0); s.beinR.rotation_euler = (-bR, 0, 0)
    def gesichtsbild(s, au='neutral', blick=(0, 0), zu=0.0):
        p = gesicht.bild(ORD, s.ges, au, blick, zu)
        if s.tex.image is None or bpy.path.abspath(s.tex.image.filepath) != p: s.tex.image = bpy.data.images.load(p, check_existing=True)
