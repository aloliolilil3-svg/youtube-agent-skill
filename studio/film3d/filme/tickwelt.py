"""Welt für „My Key Fits NOTHING“ (540): warme Stadt aus Terrakotta und Messing, jeder trägt seinen Schlüssel."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.foundwelt import *
from tick import *
from kerzen import krone_
import random as _r
HN = '#c98e66'
def nela(): return Figur('nela', HN, ('pferdeschwanz', '#5a2f1a'), dict(iris='#2a8a7a', wimpern=True, blush=.6, sommer=True, gross=1.16), dict(art='latz', c='#2fa79a', c2='#ffc93a'), dict(c='#2fa79a'), dict(c='#ff6a4a', sohle='#ffffff'), gr=.85, saat=71)
def opat(): return Figur('opat', HN, ('scheitel', '#f4f0ea'), dict(iris='#2a7a6a', alt=True, braue='#e6e0d8', blush=.5), dict(art='jacke', c='#7a3a5a'), dict(c='#c8a070', art='stoff'), dict(c='#5a3420', art='leder', sohle='#2a1810', senkel='#c8a070'), extra=['schnauzer', 'fliege'], gr=.98, saat=72)
def koenig(): return Figur('koenig', '#f2cba8', ('scheitel', '#c8602a'), dict(iris='#3a6ab0', braue='#a84a1a', blush=.6), dict(art='jacke', c='#2a4ab8'), dict(c='#f4ead4', art='stoff'), dict(c='#d8a030', art='glatt', sohle='#8a5a10'), extra=['kette', 'schnauzer'], gr=1.10, saat=73)
def baeckin(): return Figur('baeckin', '#f6d4b4', ('bob', '#d88a3a'), dict(iris='#6a4a2a', wimpern=True, blush=.8), dict(art='shirt', c='#e86a7a'), dict(c='#6a5a8a', art='stoff'), dict(c='#ffffff', sohle='#c8c8c8'), extra=[('schuerze', '#fff6e4')], gr=.98, saat=74)
def baeck(): return Figur('baeck', '#8a5a3e', ('glatze', '#1a100c'), dict(iris='#3a2010', braue='#1a100c', blush=.3), dict(art='shirt', c='#58a0c8'), dict(c='#4a4a5a', art='stoff'), dict(c='#e8e0d0', sohle='#8a8a8a'), extra=[('schuerze', '#fff6e4'), 'schnauzer'], gr=1.03, saat=75)
def wach3(): return Figur('wach3', '#e8b890', ('kurz', '#2a1c18'), dict(iris='#4a5a3a', braue='#2a1c18'), dict(art='hemd', c='#3a7a4a'), dict(c='#4a4238', art='stoff'), dict(c='#2a1a10', art='leder', sohle='#100a08', senkel='#8a7a5a'), gr=1.06, saat=76)
def rufus(): return Figur('rufus', '#6a4530', ('kurz', '#17100e'), dict(iris='#4a2a14', blush=.4, gross=1.12), dict(art='shirt', c='#ff9a3a', motiv='stern', mc='#ffffff'), dict(c='#3a5a9a', kurz=True), dict(c='#f4f4f4', sohle='#e84a3a'), gr=.86, saat=77)
MACH.update(nela=nela, opat=opat, koenig=koenig, baeckin=baeckin, baeck=baeck, wach3=wach3, rufus=rufus)
VOLK = ('nela', 'opat', 'koenig', 'baeckin', 'baeck', 'wach3', 'rufus'); SL = ('sk', 'se', 'sg', 'sf')
def helm_(F): p = punkt('helm_', F.kopf, (0, 0, 1.0)); N = Netz('helm_'); m = mess('#c8963a', .28); N.add(dreh([(.84, 0), (.86, .10), (.80, .40), (.52, .68), (0, .80)], 32), m); N.add(rohr([(0, -.62, .60), (0, -.1, .98), (0, .60, .74)], [.10, .16, .10], 10), stoff('busch3', '#e84a3a', rau=.9, flaum=.3)); N.fertig(p); return p
def licht3(art):
    if art == 'innen': return himmel('abend', .6)
    himmel('abend' if art != 'tag' else 'tag', dict(tag=1.0, spaet=1.15)[art]); sonne(4.4 if art == 'tag' else 3.8, '#ffdcae' if art == 'tag' else '#ffb070', (-6, -9, 9)); flaechenlicht((7, -13, 8), (0, 2, 3), 7, 900, '#ffe8e0' if art == 'tag' else '#ffc8b8')
def alles(D, *volk):
    fig(D, *volk); D['krone'] = krone_(D['koenig']) if 'koenig' in volk else None; D['helm'] = helm_(D['wach3']) if 'wach3' in volk else None
    for k, a in zip(SL, ('klein', 'eisen', 'gold', 'fluegel')): D[k + '_'] = Schluessel(a); D[k] = D[k + '_'].w
    D['oel'] = kanne_(); D['vogel'], D['vfl'] = vogel(); D['korb'] = korb_(); D['semmel'] = brotlaib_(); D['semmel2'] = brotlaib_(); D['blitz'] = Tropfen(30, leuchte('funkel', '#ffd860', 3), 7, .08); D['blw'] = D['blitz'].w; D['tr1'] = punkt('tr1'); N = Netz('tr1'); N.add(dreh([(0, 0), (.20, .10), (.26, .28), (.16, .52), (0, .86)], 20), stoff('tropf1', '#a8e0ff', '#6ac0f0', rau=.05, lack=1, licht=.4)); N.fertig(D['tr1']); return (*volk, *SL, 'oel', 'vogel', 'korb', 'semmel', 'semmel2', 'blw', 'tr1')
def kanne_(): p = punkt('oel'); N = Netz('oel'); m = mess('#d86a3a', .3); N.add(dreh([(0, 0), (.50, 0), (.52, .10), (.48, .5), (.14, .95), (.14, 1.05), (0, 1.05)], 28), m); N.add(rohr([(.1, 0, .85), (.6, 0, 1.25), (1.15, 0, 1.42)], [.08, .06, .035], 8), m); N.add(rohr([(-.42, 0, .25), (-.80, 0, .45), (-.72, 0, .9), (-.16, 0, .95)], .05, 8), m); N.fertig(p); return p
def brotlaib_(): p = punkt('laib'); N = Netz('laib'); N.add(kugel(.46, .34, .27, 20), stoff('laib', '#d8923a', '#a8601e', rau=.8, skala=3, beule=.2)); [N.add(rohr([(x - .10, -.24, .20), (x + .02, -.05, .28), (x + .12, .16, .22)], .03, 6), stoff('laibh', '#f4d8a0', rau=.9)) for x in (-.2, 0, .2)]; N.fertig(p); return p
def korb_(): p = punkt('korb'); N = Netz('korb'); k = stoff('korbg', '#b87a3a', '#7a4a1e', rau=.9, skala=5, beule=.5, bskala=9); N.add(dreh([(0, 0), (.9, 0), (1.15, 1.0), (1.05, 1.0), (.85, .1), (0, .1)], 28), k); N.fertig(p); R = _r.Random(4); [setattr(b, 'location', (R.uniform(-.6, .6), R.uniform(-.5, .5), 1.0 + .13 * i)) or setattr(b, 'rotation_euler', (R.uniform(-.5, .5), R.uniform(-.5, .5), R.uniform(0, 3))) or setattr(b, 'parent', p) for i, b in enumerate(brotlaib_() for _ in range(9))]; return p
def brunnen_(y=6.0, gr=1.0):
    """Der alte Brunnen mit Tränke: von oben ein Schlüsselloch"""
    p = punkt('brunnen3', None, (0, y, 0)); p.scale = (gr, gr, 1); N = Netz('brunnen3'); d = stoff('brschwarz', '#08101a', rau=.25, lack=.6); f = stein('#f0e2c4'); N.add(walze(2.5, .06, 48), d, (0, 0, .10)); U = [(-1.0, -2.0), (1.0, -2.0), (2.1, -8.2), (-2.1, -8.2)]; N.add(prisma([(x, z) for x, z in U[::-1]], .06), d, (0, 0, .10), (-PI / 2, 0, 0), glatt=False) if False else N.add((np.array([(x, y_, .12) for x, y_ in ((-1.05, -1.8), (-2.1, -8.2), (2.1, -8.2), (1.05, -1.8))]), [(0, 1, 2, 3)]), d); a0 = math.asin(1.05 / 2.7); n = 26
    for i in range(n): a = -PI / 2 + a0 + .10 + (TAU - 2 * a0 - .20) * i / (n - 1); N.add(kasten(.60, .62, .70, .08), f, (2.78 * math.cos(a), 2.78 * math.sin(a), .35), (0, 0, a + PI / 2))
    for v in (-1, 1):
        for i in range(10): q = (i + .5) / 10; N.add(kasten(.52, .64, .60, .08), f, (v * lerp(1.32, 2.42, q), lerp(-2.15, -8.2, q), .30), (0, 0, v * .17))
    [N.add(kasten(.62, .52, .60, .08), f, (x, -8.5, .30)) for x in np.linspace(-2.2, 2.2, 8)]; N.fertig(p); return p
def halle_(x, y):
    """Goldene Halle mit Kuppel"""
    p = punkt('halle', None, (x, y, 0)); N = Netz('halle'); w = putz('#f8ecd4'); N.k(w, 13, 8, 8.4, 0, 4, 4.2, .1); [N.add(walze(.55, 8.4, 20), stein('#fff4e0'), (v, -.25, 4.2)) for v in (-6, -3.4, 3.4, 6)]; N.k(gold(), 14, 9, .7, 0, 4, 8.6, .1); N.add(kugel(5.0, 4.2, 5.0, 48), gold(), (0, 4, 8.9)); N.add(dreh([(.35, 0), (.5, .4), (0, 2.8)], 14), gold(), (0, 4, 13.6)); N.fertig(p); t = Tuer(4.6, 6.4, 'gold'); t.w.parent = p; t.w.location = (0, -.28, 0); return p
def hof(art='tag', *volk):
    def f():
        D = {}; licht3(art); N = Netz('grund'); N.k(sandst('#e0a878'), 220, 200, .4, 0, 50, -.22, 0); N.fertig(); platten(-13, 13, -15, 16, 2.2, '#e8c8a0', z=.0); D['brunnen'] = brunnen_(6.0, .92); halle_(0, 21); D['uhr'] = uhr(0, 20.4, 7.6 + 2.6, 1.35)
        te, ko = '#2a9090', '#c8583a'; [haus(x, y, w, 6, h, 3.4, c, dd, balken='#8a5a30', dreh=dr_, fensterl=[(-1.9, 2.9, 1.5, 2.0), (1.9, 2.9, 1.5, 2.0)], tuerx=0, tuerc=tc, dachfenster=True) for x, y, w, h, c, dd, dr_, tc in ((-13.5, 8, 8, 5.2, '#f0b07a', te, .42, '#2a6a7a'), (13.5, 8, 8, 5.6, '#e8806a', te, -.42, '#f0c050'), (-13.0, 18, 8, 6.4, '#f8dca8', ko, .20, '#7a3a5a'), (13.0, 18, 8, 6.0, '#a8d0c0', ko, -.20, '#c84a3a'), (-20, 26, 9, 8, '#e89a7a', te, .1, '#2a6a7a'), (20, 26, 9, 8.4, '#f8dca8', te, -.1, '#7a3a5a'))]
        N = Netz('rohre'); m = mess(); [N.add(rohr([(x, 9, 0), (x, 9, 3.2), (x * 1.1, 11, 4.2), (x * 1.1, 14, 4.2)], .24, 12), m) for x in (-9.0, 9.0)]; [N.add(rohr([(v * 5.2 + .9 * math.cos(q), 21.0, 12.0 + .9 * math.sin(q)) for q in np.linspace(0, TAU, 20)], .16, 8, False), m) for v in ()]; N.fertig(); [topf(x, y, .75, '#c8683a', '#5a9a3a', '#ff7a9a', i) for i, (x, y) in enumerate(((-5.4, 15), (5.4, 15), (-9.6, 4.6), (9.8, 4.2)))]; [busch(x, y, 1.1, '#7a9a3a', i, 700) for i, (x, y) in enumerate(((-10.2, 13.5), (10.2, 13.8)))]
        n = alles(D, *(volk or VOLK)); return fertig(D, *n)
    return f
def tor():
    """Wand aus Terrakotta mit drei verschiedenen Türen an derselben Stelle; Teich für den König"""
    D = {}; licht3('tag'); N = Netz('grund'); N.k(sandst('#e0a878'), 80, 80, .4, 0, 0, -.22, 0); N.fertig(); platten(-13, 13, -15, 3, 2.2, '#e8c8a0', z=.0); N = Netz('wand'); R = _r.Random(8); w = [stoff('zieg%d' % i, c, klar(c, .8), rau=.95, skala=1.5, beule=.4, bskala=6) for i, c in enumerate(('#d8784a', '#c8683e', '#e08a5a'))]; N.k(stoff('fuge', '#a85a3a', rau=1), 40, .5, 14, 0, 1.1, 7, 0); [N.k(R.choice(w), 1.52, .3, .68, -14 + 1.6 * i + .8 * (j % 2), .80, .36 + .76 * j, .06) for j in range(18) for i in range(18)]; N.k(stoff('dachm0', '#2a8a8a', rau=.6), 34, 2.0, .5, 0, .8, 13.9, .1); N.fertig()
    for k, (b, h, a) in dict(tk=(1.7, 2.3, 'klein'), te=(5.4, 8.2, 'eisen'), tg=(5.6, 8.6, 'gold')).items(): D[k + '_'] = Tuer(b, h, a); D[k] = D[k + '_'].w; D[k].location = (0, .45, 0)
    D['glut'] = birne((0, -.4, 3.5), 0, '#ffd080', .8); D['teich'] = punkt('teich'); N = Netz('teich'); N.add(walze(4.4, .10, 48), stoff('teichw', '#3ab0c8', '#1a7a9a', rau=.05, lack=1, skala=.8, beule=.25, bskala=2), (0, 0, .10)); [N.add(kugel(.62, .5, .34, 10), stein('#e8dcc0'), (4.5 * math.cos(q), 4.5 * math.sin(q), .10)) for q in np.linspace(0, TAU, 25)[:-1]]; N.fertig(D['teich']); D['enten'] = [ente(D['teich'], p, g, a) for p, g, a in (((-2.8, -1.5, .1), 1.0, .6), ((2.7, -1.9, .1), .9, -.7), ((3.0, .9, .1), .7, -1.6))]; D['spr'] = Tropfen(40, stoff('spritz', '#d8f6ff', rau=.05, lack=1, licht=.3), 9, .13); D['sprw'] = D['spr'].w
    D['stand'] = punkt('stand'); N = Netz('stand'); N.k(holz('#c8803a', 'x'), 4.4, 1.5, .2, 0, 0, 2.2, .04); [N.k(holz('#8a5228'), .25, .25, 2.1, x, y, 1.05, .03) for x in (-2, 2) for y in (-.55, .55)]; N.fertig(D['stand']); [setattr(b, 'parent', D['stand']) or setattr(b, 'location', (-1.6 + .8 * i, -.1 + .1 * (i % 2), 2.55)) for i, b in enumerate(brotlaib_() for _ in range(5))]
    n = alles(D, *VOLK); return fertig(D, *n, 'tk', 'te', 'tg', 'teich', 'sprw', 'stand')
def zimm():
    """Schlafzimmer am Morgen"""
    himmel('tag', .8); zimmer(13, 13, 9, '#f0b88a', '#a8683a', False, -3.6); keller_(); D = {'li': [flaechenlicht((-2, -8, 8), (0, 2, 3), 6, 900, '#fff0d8'), flaechenlicht((5, -4, 7), (0, 2, 3), 3, 300, '#ffe0c8')]}; D['bett'] = bett(1.2, 1.6, '#2fa79a', '#fff6e4', '#a8602e'); D['kissen'] = punkt('kissen'); N = Netz('kissen'); N.add(kugel(1.25, .75, .42, 28), stoff('kissen', '#fffaf0', '#f0e0c8', rau=.95, beule=.2, bskala=2)); N.fertig(D['kissen']); D['glut'] = birne((0, 0, 3), 0, '#ffd860', .3); n = alles(D, 'nela', 'opat', 'rufus'); return fertig(D, *n, 'kissen')
def staub_(p, i): R = _r.Random(i); N = Netz('staub'); [N.add(kugel(r_, r_ * .9, r_ * .8, 14), stoff('staubw', '#f4e6c8', '#e0c898', rau=1, durch=.4), (R.uniform(-1.3, 1.3), R.uniform(-.8, .8), R.uniform(0, .7))) for r_ in [R.uniform(.35, .75) for _ in range(12)]]; N.fertig(p, gewicht=False)
def weit():
    """Blick von fern: die Stadt auf der Schildkröte, Hügel, Wolken"""
    D = {}; himmel('tag', 1.05); sonne(4.2, '#ffe0b8', (-6, -9, 7)); N = Netz('wiese'); N.k(rasenst('#8ab04a', '#5a8a3a'), 700, 700, .4, 0, 200, -.3, 0) if False else N.add(walze(420, .4, 64), stoff('wiese', '#8ab850', '#5f9038', rau=1, skala=.05, menge=.8), (0, 150, -.3)); N.fertig(); [huegel(x, y, a, b, h, c) for x, y, a, b, h, c in ((-150, 190, 110, 60, 34, '#6a9a5a'), (140, 210, 120, 60, 44, '#5a8a6a'), (0, 260, 160, 60, 30, '#7aa06a'), (-100, 60, 40, 30, 9, '#7aa848'), (110, 70, 44, 30, 10, '#6a9a44'))]; R = _r.Random(5); N = Netz('waldchen'); L = stoff('waldl', '#4a8a3a', '#2f6a2a', rau=1, skala=.4); st = holz('#7a4a28')
    for i in range(70): a = R.uniform(0, TAU); r = R.uniform(62, 130); x, y = r * math.cos(a), r * math.sin(a) + 20; h = R.uniform(3, 6); N.add(kugel(h * .5, h * .5, h * .62, 10), L, (x, y, h * .9)) if not (abs(x) < 34 and y < -40) else None
    N.fertig(); D['k'] = Kroete(); D['kw'] = D['k'].w; D['staub'] = [punkt('staub') for _ in range(4)]; [staub_(p, i) for i, p in enumerate(D['staub'])]; D['wol'] = punkt('wol'); N = Netz('wol'); [N.add(kugel(R.uniform(5, 9), R.uniform(3, 5), R.uniform(2.6, 4.4), 18), stoff('wolkeb', '#ffffff', '#f0f4ff', rau=1, licht=.25), (x + R.uniform(-3, 3), 120, z)) for x, z in ((-60, 74), (-52, 76), (-44, 73), (52, 88), (60, 90), (70, 87), (4, 104), (12, 106))]; N.fertig(D['wol']); n = alles(D, 'nela', 'opat', 'rufus'); return fertig(D, *n, 'kw')
def ruecken(F, an=1.0): p = schlossblech(F.rumpf, (0, .56, .95), .55, (0, 0, PI)); return p
def hofend():
    """Der Platz am Ende: Opa und Nela haben ein kleines Schlüsselloch auf dem Rücken"""
    D = hof('spaet', 'nela', 'opat', 'rufus')(); D['l1'] = ruecken(D['nela']); D['l2'] = ruecken(D['opat']); return D
def hand(F, o, v=1, gr=1.0, vor=PI, rz=0.0, pos=(0, -.10, -1.95)): o = getattr(o, 'w', o); o.parent = F.armL if v > 0 else F.armR; o.location = pos; o.rotation_euler = (vor, 0, rz); o.scale = (gr / F.gr,) * 3
def leg(o, pos, gr=1.0, rot=(0, 0, 0)): o = getattr(o, 'w', o); o.parent = None; setz(o, pos, gr, rot)
