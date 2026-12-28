"""Welt für „Don't Be ALONE at Midnight“ (550): Marktplatz mit riesiger Jahreskerze, Gasse mit Tür, Morgenwiese auf der anderen Seite."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.kettenwelt import *; from bauten import haus, holz; from lichtsammler import *
import random as _r
ORTE.clear(); KX, KY = 0.0, 12.0; HOCH = 15.0
# ------------------------------------------------ Besetzung
def ash(): return Held('ash', '#d6a886', ('wild', '#1c1a22', '#4a4652'), dict(iris='#9fb0bc', ringe=1, narben=[(16, 64, 30, 78, 'schmutz'), (70, 30, 82, 40, 'schmutz')]), dict(art='held', c='#4a4238', c2='#8f877c', hose='#2e2c34', arm='binde', extra=['kragen', 'schoss', ('schal', '#a83a1e', .30)]), saat=51)
def lily(): return Held('lily', '#f0c8a8', ('lang', '#b8521e', '#e08a3a'), dict(iris='#4aa06a', wimpern=1, gross=1.2), dict(art='rin', c='#c8921e', c2='#d8ccb0', arm='aermel', ca='#d8ccb0', hose='#4a3a3a'), gr=.74, saat=53)
def vater(): return Held('vater', '#c89672', ('zurueck', '#6a2e14', None), dict(iris='#4a3a2a', brauen=1.4, stoppel=1), dict(art='held', c='#2c2430', c2='#7a7068', hose='#24222a', arm='aermel', ca='#7a7068', extra=['kragen', ('fell', '#5a4c40')]), gr=1.12, saat=55)
# ------------------------------------------------ Bausteine
def flammenteil(name, gr=1.0):
    P = punkt(name); [(lambda N: (N.add(dreh([(0, 0), (.42 * s, .30 * s), (.50 * s, .75 * s), (.34 * s, 1.5 * s), (.12 * s, 2.3 * s), (0, 2.7 * s)], 18), leuchte(m, c, st), (0, 0, dz)), setattr(N.fertig(P, gewicht=False), 'visible_shadow', False)))(Netz(name + m)) for m, c, st, s, dz in (('kfl1', '#ff7a14', 7, 1.0, 0), ('kfl2', '#ffc040', 14, .68, .12), ('kfl3', '#fff4c8', 26, .38, .2))]; P.scale = (gr,) * 3; return P
def kerzenbau(D):
    """riesige Jahreskerze: Säule (Höhe wird skaliert), Kopf mit Wachsrand, Docht, Flamme"""
    M = mauerst('#5a5850', 'mauerl'); N = Netz('sockel'); N.add(dreh([(0, 0), (4.4, 0), (4.4, .7), (3.7, .75), (3.7, 1.4), (3.0, 1.45), (3.0, 1.9), (0, 1.9)], 40), M, (KX, KY, 0)); R = _r.Random(4); wx = stoff('wachs', '#e8d8b4', '#b89a64', rau=.42, skala=1.0, streck=(1, 1, .3), menge=.5, beule=.35, bskala=3, lack=.35)
    for i in range(22): a = R.uniform(0, TAU); r = R.uniform(2.0, 3.2); N.add(kugel(R.uniform(.3, .8), R.uniform(.3, .7), R.uniform(.12, .3), 14), wx, (KX + r * math.cos(a), KY + r * math.sin(a), 1.92))
    N.fertig(winkel=50); N = Netz('saeule'); N.add(walze(1.9, 1.0, 48), wx, (0, 0, .5)); D['saeule'] = N.fertig(gewicht=False); D['saeule'].location = (KX, KY, 1.9); K = punkt('kerzenkopf'); N = Netz('kopfk'); N.add(dreh([(1.88, -.6), (2.02, -.1), (1.98, .32), (1.62, .40), (1.3, .05), (0, -.10)], 48), wx)
    for i in range(17): a = TAU * i / 17 + R.uniform(-.1, .1); l = R.uniform(1.0, 4.2); b = R.uniform(.13, .24); N.add(rohr([(1.86 * math.cos(a), 1.86 * math.sin(a), .25), (1.98 * math.cos(a), 1.98 * math.sin(a), -.5), (1.95 * math.cos(a), 1.95 * math.sin(a), -l * .8), (1.95 * math.cos(a), 1.95 * math.sin(a), -l)], [b * .7, b, b * .9, b * 1.25], 10), wx)
    N.add(rohr([(0, 0, -.1), (.05, 0, .5), (.16, 0, 1.0)], [.12, .10, .06], 10), stoff('docht', '#0c0806', rau=1)); N.fertig(K, winkel=60); D['kkopf'] = K; D['kfl'] = flammenteil('kfl', 1.25); D['kl'] = birne((KX, KY, 10), 9000, '#ffb050', 1.2); D['kgruppe'] = [D['saeule'], K]
def kerze(D, h, T=0.0, an=1.0):
    """h = 0…1 Höhe des Rests, an = Stärke der Flamme"""
    H = lerp(.9, HOCH, h); D['saeule'].scale = (1, 1, H); D['kkopf'].location = (KX, KY, 1.9 + H); f = an * (1 + .10 * math.sin(T * 11) + .06 * math.sin(T * 17 + 1)); zeig(D['kfl'], an > .02); D['kfl'].location = (KX + .16, KY, 2.5 + H); D['kfl'].scale = (1.25 * max(.05, an) * (1 + .05 * math.sin(T * 13)), 1.25 * max(.05, an), 1.25 * max(.05, f)); D['kfl'].rotation_euler = (.06 * math.sin(T * 5), .08 * math.sin(T * 6.3), 0); D['kl'].location = (KX, KY - .3, 4.4 + H); D['kl'].data.energy = 9000 * f * lerp(.45, 1, h)
def rauchst(c='#6a7488'):
    k = 'rauchw' + c
    if k in STOFFE: return STOFFE[k]
    m = bpy.data.materials.new(k); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); mi = K.neu('ShaderNodeMixShader'); d = K.neu('ShaderNodeEmission', {'Color': rgb(c), 'Strength': .5}); tr = K.neu('ShaderNodeBsdfTransparent'); f = K.rechne('SUBTRACT', 1.0, K.neu('ShaderNodeLayerWeight', {'Blend': .5}).outputs['Facing']); K.l.new(K.rechne('MULTIPLY', K.rechne('POWER', f, 2.0), .5), mi.inputs[0]); K.l.new(tr.outputs[0], mi.inputs[1]); K.l.new(d.outputs[0], mi.inputs[2]); K.l.new(mi.outputs[0], aus.inputs[0]); STOFFE[k] = m; return m
class Rauch:
    def __init__(s, n=14): s.w = punkt('rauch'); s.O = []; [(lambda N: (N.add(kugel(1, 1, 1, 18), rauchst()), s.O.append(N.fertig(s.w, gewicht=False, winkel=80))))(Netz('ra')) for _ in range(n)]; [setattr(o, 'visible_shadow', False) for o in s.O]
    def pose(s, p, t):
        s.w.location = p
        for i, o in enumerate(s.O): u = (t * .9 - i * .07); o.hide_render = bool(u < 0 or t < 0); u = max(u, 0); o.location = (.5 * math.sin(u * 3 + i), .3 * math.cos(i), u * 4.5); o.scale = ((.22 + .55 * u) * (1 + .2 * (i % 3)),) * 3
def welle_st():
    if 'wellest' in STOFFE: return STOFFE['wellest']
    m = bpy.data.materials.new('wellest'); m.use_nodes = True; K = Knoten(m); K.n.clear(); aus = K.neu('ShaderNodeOutputMaterial'); mi = K.neu('ShaderNodeMixShader'); d = K.neu('ShaderNodeEmission', {'Color': rgb('#6ac8ff'), 'Strength': 3.2}); tr = K.neu('ShaderNodeBsdfTransparent'); f = K.neu('ShaderNodeLayerWeight', {'Blend': .5}).outputs['Facing']; n = K.neu('ShaderNodeTexNoise', {'Vector': K.neu('ShaderNodeTexCoord').outputs['Object'], 'Scale': 7.0, 'Detail': 5.0, 'Distortion': 1.5}).outputs[0]; K.l.new(K.rechne('ADD', K.rechne('MULTIPLY', K.rechne('POWER', f, 3.0), .9), K.neu('ShaderNodeMapRange', {0: n, 1: .55, 2: .75, 3: .03, 4: .30}).outputs[0]), mi.inputs[0]); K.l.new(tr.outputs[0], mi.inputs[1]); K.l.new(d.outputs[0], mi.inputs[2]); K.l.new(mi.outputs[0], aus.inputs[0]); STOFFE['wellest'] = m; return m
FEST = dict(aL=(.12, .92), aR=(.12, .92))  # Arme breit: Hand in Hand
def reigen(D, T, dreh_=0.0, huepf=0.0):
    """der Kreis um die Kerze dreht sich; huepf = Tanz"""
    D['ring'].rotation_euler = (0, 0, dreh_)
    for i, o in enumerate(D['ringe']): o.location.z = D['ringz'] + huepf * abs(math.sin(T * 5 + i * PI))
def nacht_licht(st=1.0): return dict(sonne=sonne(2.4 * st, '#7fa8ff', (10, 12, 12), 1.0), kalt=sonne(1.5 * st, '#4a5cff', (-9, -8, 8), 2.0), vorn=flaechenlicht((0, -300, 5), (0, -290, 5), 2.4, 1, '#ffd8a8'), asche=Asche(170, .55), _ao=1)
def haeuser(li):
    A = []
    for i, (w, h, g, c, da) in enumerate(((9.4, 9.0, 6.4, '#6a5a4a', '#3a2a30'), (8.6, 11.4, 5.4, '#5a5660', '#2e2a3a'), (10.2, 8.2, 7.4, '#705648', '#33262a'))): A.append(haus(300 + 20 * i, 0, w, 8, h, g, c, da, '#1e140e', '#2c1e14', 0, [(-2.7, 3.2, 1.5, 2.0), (2.7, 3.2, 1.5, 2.0), (-2.4, h - 2.0, 1.4, 1.7), (2.4, h - 2.0, 1.4, 1.7)], 0, '#2a1a12', licht=li))
    return A
# ------------------------------------------------ Ort n: der Marktplatz
def markt():
    himmel('tiefblau', .10); D = nacht_licht(); N = Netz('erde'); N.k(stoff('erde', '#20222a', '#0e1016', rau=.95, skala=.8, beule=.8, bskala=4), 500, 500, 1, 0, 0, -.53); N.fertig(); pflaster(-17, 17, -20, 28, .95, '#5e5a5c'); A = haeuser('#ffb040'); R = _r.Random(4); H = punkt('haeuser'); D['haeuser'] = H
    for k, a in enumerate(np.linspace(-.42 * PI, 1.42 * PI, 15)):
        if k in (0, 14): continue
        r = 23.5 + R.uniform(-.6, 1.0); q = klon(A[k % 3], H); q.location = (KX + r * math.cos(a), KY + r * math.sin(a), 0); q.rotation_euler = (0, 0, a - PI / 2 + R.uniform(-.05, .05))
    for k in range(34): a = R.uniform(0, TAU); r = R.uniform(38, 78); q = klon(A[k % 3], H); q.location = (KX + r * math.cos(a), KY + r * math.sin(a), 0); q.rotation_euler = (0, 0, a - PI / 2 + R.uniform(-.5, .5)); q.hide_render = False; (abs(math.atan2(math.cos(a), -math.sin(a))) < .22) and setattr(q, 'location', (0, 0, -90))
    [setattr(a, 'location', (0, 0, -80)) for a in A]; kerzenbau(D); M = mauerst('#4a4854', 'mauerm'); N = Netz('tuerme'); da = stoff('dachm', '#2a2236', '#120e18', rau=.6, skala=2, beule=.5, bskala=6); li = leuchte('fensterm', '#ffb040', 2.4); [turm(N, x, y, r, h, M, da, li, saat=i + 2) for i, (x, y, r, h) in enumerate(((-40, 70, 4, 34), (42, 74, 4.2, 38), (-74, 20, 4, 30), (76, 22, 4, 30)))]; N.fertig(winkel=45)
    N = Netz('stern'); st = leuchte('sternl', '#dfe8ff', 5); [N.add(kugel(g, g, g, 6), st, (300 * math.cos(b) * math.sin(a), 300 * math.cos(b) * math.cos(a), 300 * math.sin(b))) for a, b, g in ((R.uniform(0, TAU), R.uniform(.12, 1.4), R.uniform(.18, .5)) for _ in range(190))]; N.fertig(gewicht=False).visible_shadow = False
    # Wimpel zwischen den Dächern
    N = Netz('wimpel'); F_ = [tuch_(c) for c in ('#a8321e', '#c8921e', '#2f5a7a', '#5a7a3a')]; sl = stoff('schnur', '#1a1410', rau=1)
    for a0, a1, z in ((-.1, .9, 11), (.5, 1.5, 12), (1.2, 2.2, 11.5), (1.9, 2.9, 12), (2.5, 3.3, 11)):
        p, q = [np.array([KX + 20.5 * math.cos(b), KY + 20.5 * math.sin(b), z]) for b in (a0, a1)]; W = [p + (q - p) * t - np.array([0, 0, 10 * t * (1 - t)]) for t in np.linspace(0, 1, 23)]; N.add(rohr([tuple(w) for w in W], .035, 6), sl); d = math.atan2(q[1] - p[1], q[0] - p[0]); [N.add(prisma([(-.36, 0), (.36, 0), (0, -.95)], .03), F_[i % 4], tuple(w), (0, 0, d), glatt=False) for i, w in enumerate(W[1:-1])]
    N.fertig(gewicht=False); N = Netz('fk'); D['fackeln'] = [fackel(x, y, 5.0, N, 330, True) for x, y in ((-10.5, -3), (10.5, -3), (-14.5, 9), (14.5, 9))]; D['fl'] = [N.fertig(gewicht=False)]
    D.update(ash=ash(), lily=lily(), vater=vater()); V = [volk(i) for i in range(4)]; D['V'] = V; D['sam'] = lichtsammler('sam', 3.3); D['samg'] = D['sam'].gruppe; D['saml'] = birne((0, 0, -50), 0, '#ffb04a', 3.0); D['br'] = Brocken(60, 2); D['br_'] = D['br'].w; D['rau'] = Rauch(); D['rau_'] = D['rau'].w
    # Kreis um die Kerze: Hand in Hand, Blick zur Mitte
    G = punkt('ring', None, (KX, KY, 0)); D['ring'] = G; n = 20; D['ringe'] = []
    for i, F in enumerate(V): F.pose(0, 0, kopf=(-.12, 0, .1), **FEST); F.gesichtsbild(('angst', 'schock', 'angst', 'traurig')[i], (0, -.3)); D['ringe'] += schar(F, [(8.9 * math.cos(a), 8.9 * math.sin(a), a - PI / 2) for a in (TAU * (k * 4 + i) / n for k in range(5))], G, i, .04); D['ringz'] = D['ringe'][0].location.z; weg(F)
    # Menge, Hand in Hand, Blick nach Süden (zur Kamera)
    D['reihe'] = punkt('reihe')
    for i, F in enumerate(V): F.pose(0, 0, kopf=(-.05, 0, .12 * (-1) ** i), **FEST); F.gesichtsbild(('schock', 'angst', 'schock', 'angst')[i], (.2, .4)); schar(F, [((((k * 4 + i) % 8) - 3.5) * 3.05 + (k * 4 + i) // 8 * 1.4, ((k * 4 + i) // 8) * 3.0, 0) for k in range(6)], D['reihe'], i + 6, .05); weg(F)
    N = Netz('welle'); N.add(kugel(1, 1, 1, 64), welle_st()); o = N.fertig(gewicht=False); o.visible_shadow = False; D['welle'] = o; D['wl'] = birne((0, 0, -50), 0, '#7ad0ff', 5.0); D['lash'] = laterne('lash', 'ASH', gr=1.0, st=1.3); D['llily'] = laterne('llily', 'LILY', gr=1.0, st=1.3)
    def reset2(): kerze(D, .5); reigen(D, 0); D['reihe'].location = (0, 0, 0); D['reihe'].rotation_euler = (0, 0, 0); klappe(D['lash'], 0); klappe(D['llily'], 0); [setattr(o, 'hide_render', False) for o in D['kgruppe']]
    D['basis'] = D['fl'] + D['kgruppe'] + [D['kfl']]; D['dinge'] = [D[k] for k in ('ash', 'lily', 'vater', 'sam', 'samg', 'br_', 'rau_', 'ring', 'reihe', 'welle', 'lash', 'llily')] + V; lichter(D); r0 = D['reset']
    def reset(): r0(); reset2()
    D['reset'] = reset; return D
def tuch_(c): return stoff('wimpel' + c, c, klar(c, .6), rau=.9, skala=3, menge=.6, beule=.3, bskala=30)
def blau(D, q):
    """Frostlicht: alles steht still"""
    D['kalt'].data.energy = lerp(1.5, 7.0, q); D['kalt'].data.color = (lerp(.29, .35, q), lerp(.36, .75, q), 1); D['sonne'].data.energy = lerp(2.4, 5.0, q); [setattr(b.data, 'energy', 330 * (1 - q)) for b in D['fackeln']]
def riese(D, T, p=None, watt=5000): s = D['sam']; haengen(s, T); q = s.ort('kopf', p or (0, -3.2, 7.4)); D['saml'].location = tuple(q); D['saml'].data.energy = watt
def handpunkt(s, v=1): return s.ort('fingerL' if v > 0 else 'fingerR', (v * (1.95 + .57), -.75, 7.75 - 4.7 * 1.38))
def fussgang(s, x, y, d, T, tempo=2.2, st=.42, A=None): geh(s, x, y, d, T, tempo, st, A)
# ------------------------------------------------ Ort d: die Gasse mit der Tür
def gasse():
    himmel('tiefblau', .10); D = nacht_licht(1.1); N = Netz('erde'); N.k(stoff('erde', '#20222a', '#0e1016', rau=.95, skala=.8, beule=.8, bskala=4), 300, 300, 1, 0, 0, -.53); N.fertig(); pflaster(-14, 14, -20, 5.6, .95, '#5e5a5c'); A = haeuser('#ffb040'); H = punkt('haeuser')
    for x, k in ((-19.6, 1), (-9.8, 0), (9.9, 2), (20, 1)): q = klon(A[k], H); q.location = (x, 6, 0)
    [setattr(a, 'location', (0, 0, -80)) for a in A]; N = Netz('wand'); P = stoff('putzd', '#6a5a4a', '#4a3e34', rau=.95, skala=.6, menge=.8, beule=.5, bskala=6); hz = holz('#1e140e'); hx_ = holz('#1e140e', 'x'); [N.k(P, 3.0, 1.0, 11, v * 3.2, 6.5, 5.5, .03) for v in (-1, 1)]; N.k(P, 3.6, 1.0, 4.6, 0, 6.5, 8.7, .03); [N.k(hz, .4, .3, 6.4, v * 1.75, 5.9, 3.2, .04) for v in (-1, 1)]; N.k(hx_, 3.9, .3, .45, 0, 5.9, 6.5, .04); N.k(hx_, 9.6, .3, .4, 0, 5.9, 10.9, .04); [N.k(hz, .35, .25, 11, v * 4.55, 5.9, 5.5, .04) for v in (-1, 1)]; N.k(stoff('stufe', '#6a6660', '#3a3834', rau=.95, beule=.5), 4.4, 1.3, .35, 0, 5.4, .17, .08); N.k(stoff('innen', '#e8b060', rau=1), 6, .2, 8, 0, 10.5, 4, .02); N.add(prisma([(-5.2, 0), (5.2, 0), (0, 6)], 1.0), P, (0, 6.5, 11), glatt=False); N.fertig(winkel=45)
    T_ = punkt('blatt', None, (-1.55, 6.05, .35)); N = Netz('blatt'); ho = holz('#3a2416'); [N.k(ho, .74, .22, 5.9, .4 + i * .77, 0, 2.95, .04) for i in range(4)]; e = eisenst('#2c2620'); [N.k(e, 3.0, .10, .34, 1.55, -.14, z, .04) for z in (1.0, 4.9)]; N.add(rohr([(2.6 + .16 * math.cos(a), -.22, 2.9 + .20 * math.sin(a)) for a in np.linspace(0, TAU, 18)[:-1]], .045, 8, False), e); N.fertig(T_); D['blatt'] = T_; D['innenl'] = flaechenlicht((0, 9.6, 4.5), (0, 0, 2), 3.0, 1500, '#ffb050')
    N = Netz('fk'); D['fackeln'] = [fackel(x, 4.8, 5.0, N, 320, True) for x in (-7.2, 7.2)]; N.fertig(gewicht=False); D.update(ash=ash(), lily=lily(), vater=vater()); D['V'] = [volk(i) for i in range(4)]; D['dinge'] = [D[k] for k in ('ash', 'lily', 'vater')] + D['V']; return lichter(D)
# ------------------------------------------------ Ort w: die Morgenwiese auf der anderen Seite
def wiese():
    himmel('abend', 1.0); D = dict(sonne=sonne(7.0, '#ffc070', (6, 12, 4.2), .7), kalt=sonne(2.2, '#a0b8ff', (-7, -9, 8), 3.0), vorn=flaechenlicht((0, -300, 5), (0, -290, 5), 3.0, 1, '#ffe0b8'), asche=Asche(90, .8), _ao=1); gr = stoff('gras', '#5c7a34', '#33501e', rau=.95, skala=1.2, beule=.9, bskala=9); N = Netz('wiese'); N.k(gr, 600, 600, 1, 0, 0, -.52); [N.add(kugel(r, r * .8, h, 30), gr, (x, y, -1)) for x, y, r, h in ((-60, 90, 50, 16), (55, 110, 60, 20), (0, 160, 80, 26), (-110, 140, 60, 30), (120, 150, 70, 34))]; N.fertig(winkel=70); R = _r.Random(3); hm = Netz('halm'); [hm.add(rohr([(a * .1, b * .1, 0), (a * .16, b * .16, .35), (a * .34, b * .34, .62)], [.035, .03, .004], 5), stoff('halm', '#7a9a40', '#4a6a24', rau=.9)) for a, b in ((1, 0), (-.6, .8), (-.5, -.9), (.3, 1.2), (.7, -.8))]; h0 = hm.fertig(gewicht=False)
    for i in range(900): a = R.uniform(0, TAU); r = 2 + 24 * math.sqrt(R.random()); o = h0.copy(); bpy.context.scene.collection.objects.link(o); o.location = (r * math.cos(a), r * math.sin(a), -.02); o.rotation_euler = (0, 0, R.uniform(0, 6)); o.scale = (R.uniform(.7, 1.5),) * 3
    N = Netz('sonnes'); N.add(kugel(26, 2, 26, 40), leuchte('morgensonne', '#ffe8a8', 7), (70, 330, 26)); o = N.fertig(gewicht=False); o.visible_shadow = False; M = mauerst('#5a5650', 'mauerw'); N = Netz('bogen'); tor(N, -17, 24, 11, 40, M, 3.4); N.fertig(winkel=45)
    D.update(ash=ash(), lily=lily()); V = [volk(i) for i in range(4)]; D['V'] = V; D['sam'] = lichtsammler('sam', 3.3); D['samg'] = D['sam'].gruppe; D['saml'] = birne((0, 0, -50), 0, '#ffb04a', 3.0); D['kinder'] = punkt('kinder')
    for i, F in enumerate(V): F.pose(0, 0, aL=(1.35, -.05), aR=(1.25, .05), kopf=(-.05, 0, .06 * (-1) ** i)); F.gesichtsbild(('laecheln', 'redet', 'laecheln', 'redet')[i], (0, .2)); P = [((((k * 4 + i) % 9) - 4) * 2.15 + ((k * 4 + i) // 9 % 2) * 1.0, 3.0 + ((k * 4 + i) // 9) * 2.6 + .16 * abs(((k * 4 + i) % 9) - 4) ** 1.6 * -1, 0) for k in range(16)]; S_K = schar(F, P, D['kinder'], i + 3, .35); [setattr(o, 'scale', (.62 + .28 * ((j * 7 + i * 3) % 5) / 4,) * 3) for j, o in enumerate(S_K)]; [setattr(o.location, 'z', 0) for o in S_K]; weg(F)
    D['lash'] = laterne('lash', 'ASH', gr=1.0, st=1.3); D['llily'] = laterne('llily', 'LILY', gr=1.0, st=1.3); D['dinge'] = [D[k] for k in ('ash', 'lily', 'sam', 'samg', 'kinder', 'lash', 'llily')] + V; lichter(D); r0 = D['reset']
    def reset(): r0(); klappe(D['lash'], 0); klappe(D['llily'], 0)
    D['reset'] = reset; return D
ORTE.update(n=markt, d=gasse, w=wiese)
def neben(F, G, v, x, y, d, T, saat, au, **k):
    """G steht an Fs Seite (Hand in Hand)"""
    steh(G, x, y, d, T, saat, au, **k)
