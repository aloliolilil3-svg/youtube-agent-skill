"""Welt für „Everyone Gets a Sea Monster“ (536): Figuren und Orte beider Teile."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.foundwelt import *
from meer import *
import random as _r
HK = '#8a5a3c'
def kid(): return Figur('kid_s', HK, ('locken', '#1e1512'), dict(iris='#4a2a14', blush=.4, gross=1.12), dict(art='jacke', c='#f4b81c'), dict(c='#2f4274'), dict(c='#e0402e', art='glatt', sohle='#ffffff'), gr=.86, saat=41)
def pia(): return Figur('pia_s', HK, ('zoepfe', '#1e1512'), dict(iris='#4a2a14', wimpern=True, blush=.6, gross=1.16), dict(art='kleid', c='#ff6f5e', c2='#fff0dc'), dict(c='#ffffff'), dict(c='#2fae9a', sohle='#ffffff'), extra=[('schleife', '#2fc0b0')], gr=.72, saat=42)
def kapt(): return Figur('kapt_s', '#eab892', ('kurz', '#e8e6e2'), dict(iris='#3a6a9a', alt=True, braue='#e8e6e2', blush=.4), dict(art='jacke', c='#22386a'), dict(c='#e8e2d4', art='stoff'), dict(c='#1c1c24', art='leder', sohle='#0a0a10', senkel='#5a5a6a'), extra=[('schnauzer', '#f0eeea')], gr=1.08, saat=43)
def lege(): return Figur('lege_s', '#d8a078', ('lang', '#c8401e'), dict(iris='#2a8a7a', wimpern=True), dict(art='weste', c='#0f7a72', c2='#f6f0e0'), dict(c='#3a2a24'), dict(c='#4a2f1c', art='leder', sohle='#1a1210', senkel='#d8a030'), extra=['kette'], gr=1.04, saat=44)
def mara(): return Figur('mara_s', '#f2c8a4', ('bob', '#e8b84a'), dict(iris='#3a8ad0', wimpern=True, blush=.6, sommer=True, gross=1.1), dict(art='pulli', c='#e8508a', motiv='herz', mc='#fff0f4'), dict(c='#3a6a8a'), dict(c='#ffd23a', sohle='#ffffff'), gr=.84, saat=45)
def fisch1(): return Figur('fisch1_s', '#c88a5e', ('kurz', '#2a1a14'), dict(iris='#3a2414', blush=.4), dict(art='latz', c='#e8902a', c2='#fff2dc'), dict(c='#e8902a', art='stoff'), dict(c='#3a5a4a', art='glatt', sohle='#1a2a20'), extra=[('schieber', '#3a6a8a')], gr=.98, saat=46)
def wache(): return Figur('wache_s', '#6a4530', ('kurz', '#17100e'), dict(iris='#3a2414', braue='#17100e'), dict(art='hemd', c='#c83a3a'), dict(c='#f0ece4', art='stoff', guertel='#3a2010'), dict(c='#2a2a34', art='leder', sohle='#0a0a10', senkel='#8a8a9a'), gr=1.02, saat=47)
MACH.update(kid=kid, pia=pia, kapt=kapt, lege=lege, mara=mara, fisch1=fisch1, wache=wache)
LEU = ('kid', 'pia', 'kapt', 'lege', 'mara', 'fisch1', 'wache')
def muschel(c='#ffd8b8', c2='#f08a7a'):
    """Muschelhorn: Mundstück bei 0, Trichter nach -Y"""
    p = punkt('muschel'); st = stoff('mus' + c, c, c2, rau=.25, lack=.7, skala=3, menge=.9); i_ = stoff('musi', '#ff8a8a', rau=.3, lack=.6, licht=.15); N = Netz('muschel'); N.add(rohr([(0, .05, 0), (0, -.3, .02), (0, -.6, .08)], [.07, .10, .18], 14), gold()); q = np.linspace(0, 1, 34); N.add(rohr([(.26 * t * math.sin(t * 15), -.55 - 1.25 * t, .10 + .22 * t - .26 * t * math.cos(t * 15) * .6) for t in q], [lerp(.16, .55, t ** .8) * (1 + .10 * math.sin(t * 60)) for t in q], 18), st); N.add(dreh([(.50, 0), (.66, .35), (.98, .62), (.92, .64), (.55, .40), (.0, .1)], 30), st, (.12, -1.75, .32), (PI / 2 + .12, 0, 0), (1, 1.15, 1)); N.add(kugel(.60, .12, .68, 20), i_, (.12, -2.02, .35)); [N.add(dreh([(.12, 0), (0, .34)], 10), st, (.1 + .5 * math.sin(a), -1.1 - .28 * k, .25 + .5 * math.cos(a)), (0, a, 0)) for k in range(3) for a in (-.9, 0, .9)]; N.fertig(p); return p
def mopp():
    """Stiel entlang Z, Fransen unten bei z 0"""
    p = punkt('mopp'); N = Netz('mopp'); N.add(walze(.09, 4.6, 12), holz('#c88a4a'), (0, 0, 2.9)); N.k(metall('#8a96a8'), .7, .3, .3, 0, 0, .75, .08); R = _r.Random(2); [N.add(rohr([(.3 * math.cos(a) * r, .2 * math.sin(a) * r, .7), (.55 * math.cos(a) * r, .5 * math.sin(a) * r, .35), (.75 * math.cos(a) * r, .7 * math.sin(a) * r, .02)], [.07, .08, .05], 7), stoff('franse', '#f0ead8', '#b8c0b8', rau=1, skala=3)) for a in np.linspace(0, TAU, 27)[:-1] for r in (.45, 1.0)]; N.fertig(p); return p
def wanne():
    p = punkt('wanne'); w = stoff('wanne', '#fbfaf6', '#e4ecf0', rau=.12, lack=1); N = Netz('wanne'); N.add(dreh([(0, -.75), (1.0, -.72), (1.45, -.3), (1.62, .5), (1.72, 1.02), (1.86, 1.08), (1.84, 1.20), (1.64, 1.18), (1.5, .5), (1.3, -.2), (.9, -.5), (0, -.52)], 48), w, (0, 0, 0), None, (1.0, 1.35, 1)); [N.add(kugel(.26, .26, .34, 14), gold(), (x, y, -.75)) for x in (-1, 1) for y in (-1.3, 1.3)]; N.add(rohr([(0, 2.1, 1.1), (0, 2.1, 1.9), (0, 1.75, 2.15), (0, 1.45, 1.9)], .10, 10), gold()); N.fertig(p); q = punkt('ente', p, (1.45, -1.35, 1.25)); N = Netz('ente'); g = stoff('ente', '#ffd21e', rau=.3, lack=.7); N.add(kugel(.36, .46, .28, 18), g, (0, 0, .1)); N.add(kugel(.25, .25, .25, 16), g, (0, -.25, .48)); N.add(kugel(.13, .16, .05, 10), stoff('entes', '#f0702a', rau=.4), (0, -.50, .44)); [N.add(kugel(.04, .03, .05, 8), stoff('pupille', '#08080c'), (v * .12, -.46, .56)) for v in (-1, 1)]; N.fertig(q); return p
def kmuetze(F):
    """Kapitänsmütze"""
    p = punkt('kmuetze', F.kopf, (0, 0, 1.12)); N = Netz('kmuetze'); N.add(dreh([(.80, 0), (.82, .32), (.84, .34)], 40), tuch('#1c2c58')); N.add(dreh([(.84, .30), (1.12, .52), (1.10, .66), (.7, .82), (0, .86)], 40), tuch('#fbf8f0')); N.add(kugel(.62, .34, .06, 28), stoff('schirm_', '#10121c', rau=.15, lack=1), (0, -.86, .06), (.22, 0, 0)); N.add(rohr([(.83 * math.sin(a), -.83 * math.cos(a), .10) for a in np.linspace(-1.3, 1.3, 20)], .035, 8), gold()); N.add(prisma([(.2 * math.sin(PI * i / 5) * (1 if i % 2 == 0 else .45), .2 * math.cos(PI * i / 5) * (1 if i % 2 == 0 else .45)) for i in range(9, -1, -1)], .06), gold(), (0, -.90, .36), (-.25, 0, 0), glatt=False); N.fertig(p); return p
def umhang(F, c='#c82a3a'):
    p = punkt('umhang', F.rumpf, (0, .55, 1.95)); n = 12; P = [(lerp(-.95, .95, i / n) * (1 + .5 * j / 10), .10 + .06 * j + .10 * math.sin(i * 1.9 + j * .5), -.36 * j) for j in range(11) for i in range(n + 1)]; N = Netz('umhang'); N.add((np.array(P), [(j * 13 + i, j * 13 + i + 1, (j + 1) * 13 + i + 1, (j + 1) * 13 + i) for j in range(10) for i in range(n)]), tuch(c)); o = N.fertig(p, gewicht=False, winkel=90); q = o.modifiers.new('d', 'SOLIDIFY'); q.thickness = .05; return p
def buch_(name, zeilen, gr=120, b=2.0, h=2.6): return tafel_(name, zeilen, gr, b, h)
def tafel_(name, zeilen, gr, b, h): p = punkt(name); N = Netz(name); N.k(tuch('#8a3a2a', 'leder'), b + .16, .10, h + .16, 0, .09, 0, .05); N.k(stoff('seitenm', '#f6eed8', '#e0d2b0', rau=.9), b, .10, h, 0, .02, 0, .02); N.fertig(p); tafelbild(name + 'b', b * .97, h * .97, bildstoff(name + '_' + SPR, papierbild(name + '_' + SPR, zeilen, gr=gr, br=1000, ho=int(1000 * h / b), farbe='#efe0ba', linien=True), .9, 0), p, (0, -.045, 0)); return p
def licht_(art):
    if art == 'tag': himmel('tag', .95); sonne(4.4, '#fff0d4', von=(-6, -9, 9)); flaechenlicht((7, -14, 9), (0, 0, 4), 7, 900, '#ffe8d0')
    elif art == 'abend': himmel('abend', .85); sonne(3.6, '#ffc890', von=(-8, -7, 6)); flaechenlicht((7, -13, 8), (0, 0, 4), 7, 1100, '#ffd8b0')
    else: himmel('nacht', 1.15); sonne(1.5, '#9ad0ff', von=(-7, -7, 11), weich=4); flaechenlicht((-7, -13, 9), (0, 0, 4), 7, 2600, '#ffdcb0'); flaechenlicht((9, -8, 9), (0, 1, 5), 6, 1700, '#a8ccf4')
def steg_(y0, y1, b=7.0, x=0.0, z=0.0):
    N = Netz('steg'); h = holz('#b8824e', 'x'); R = _r.Random(3); n = int((y1 - y0) / .72); [N.k(h, b + R.uniform(-.25, .25), .66, .20, x + R.uniform(-.08, .08), y0 + .72 * (i + .5), z - .10 + R.uniform(-.02, .02), .04) for i in range(n)]; p = holz('#7a5230')
    for v in (-1, 1): N.k(p, .4, y1 - y0, .4, x + v * b * .36, (y0 + y1) / 2, z - .4, .05); [(N.add(walze(.30, 7, 14), p, (x + v * (b / 2 - .1), y, z - 1.9)), N.add(kugel(.32, .32, .16, 14), p, (x + v * (b / 2 - .1), y, z + 1.6)), N.add(rohr([(x + v * (b / 2 - .1) + .36 * math.cos(a), y + .36 * math.sin(a), z + 1.0 + .03 * a) for a in np.linspace(0, TAU * 2, 40)], .07, 7), stoff('seil', '#d8c08a', rau=1))) for y in np.arange(y0 + .5, y1, 4.6)]
    N.fertig(None, gewicht=False)
def mon_(D, *w):
    for k in w:
        if k == 'blubb': D['blubb'] = Blubb()
        if k == 'blub2': D['blub2'] = Blubb('#38a8d8', '#1f70b0', '#fff2d8')
        if k == 'blub3': D['blub3'] = Blubb('#7ac03a', '#4a8a2a', '#fff6d0')
        if k == 'hals': D['hals'] = Hals()
        if k == 'hals2': D['hals2'] = Hals('#d8508a', '#8a2a6a', '#ffe8d8')
        if k == 'burg': D['burg'] = Burg()
        if k == 'schl': D['schl'] = Schlinger()
def sachen_(D):
    D['horn'] = muschel(); D['horn2'] = muschel('#c8e8f8', '#5a9ae0'); D['mopp'] = mopp(); D['muetze'] = kmuetze(D['kapt']); D['umhang'] = umhang(D['lege']); D['ringe'] = Ringe(('#ffe07a', '#ffffff', '#5ae0e0')); D['g1'] = Gischt(); D['g2'] = Gischt(50, 4); return D
DING = ('horn', 'horn2', 'mopp', 'ringe', 'g1', 'g2')
def offen(art, *mon):
    """Steg ins offene Meer: hinten (+Y) nur Wasser"""
    def f(): D = {}; licht_(art); D['m'] = Meer(-2.6, mitte=(0, 14)); steg_(-16, 3.2); fig(D, *LEU); sachen_(D); mon_(D, *mon); D['buch'] = tafel_('kbuch', L(['', 'NONE.', ''], ['', 'NICHTS.', '']), 250, 2.6, 2.6); D['leinen'] = 0; return fertig(D, *LEU, *DING, *mon, 'buch')
    return f
def hafen(art, *mon):
    """Blick vom Meer zur Insel: Steg, Strand, Häuser, Hügel, Leuchtturm"""
    def f():
        D = {}; licht_(art); nl = '#ffc060' if art != 'tag' else None; D['m'] = Meer(-2.6, mitte=(0, -4)); steg_(-3.5, 14); fig(D, *LEU); sachen_(D); mon_(D, *mon); sa = stoff('insels', '#f4dca0', '#e0bc74', rau=.95, skala=.4, menge=.6, beule=.3, bskala=3); N = Netz('strand'); N.add(kugel(48, 14, 4.6, 70), sa, (0, 24, -4.3)); N.fertig(); huegel(0, 46, 52, 22, 17, '#5aa03a'); huegel(-26, 40, 22, 14, 13, '#4a9030'); D['bew'] = punkt('dorf')
        def dorf():
            for x, y, w, h, g, c, d, dre in ((-12.5, 21, 7.5, 5.0, 3.6, '#e8b45e', '#a83a2a', .22), (-4.2, 24.5, 7, 5.6, 3.6, '#6aa8b8', '#4a4a6a', .08), (4.6, 24.0, 7, 5.0, 3.6, '#e0805a', '#8a4a2a', -.06), (12.8, 20.6, 7.5, 5.4, 3.8, '#f0dcb0', '#a83a2a', -.24)): haus(x, y, w, 5.5, h, g, c, d, dreh=dre, fensterl=[(-2.0, 2.9, 1.5, 1.9), (2.0, 2.9, 1.5, 1.9)], tuerx=0, licht=nl)
            [baum(x, y, h, i, 3600, z=z) for i, (x, y, h, z) in enumerate(((-19, 25, 9, 0), (20, 26, 9, 0)))]
        gruppe(dorf, D['bew']); R = _r.Random(4); N = Netz('hbaum'); [N.add(kugel(r, r, r * 1.15, 14), stoff('ikr#4a9030', '#4a9030', klar('#4a9030', .7), rau=.9, skala=1, beule=.8, bskala=3), (x, y, z)) for x, y, z, r in [(R.uniform(-30, 30), R.uniform(33, 40), R.uniform(8.0, 15.5) , R.uniform(1.0, 1.9)) for _ in range(60)] if z < 4.5 + 17 * math.sqrt(max(0, 1 - (x / 52) ** 2 - ((y - 46) / 22) ** 2)) * .92]; N.fertig(D['bew'], gewicht=False)
        D['turm'] = punkt('turmw', None, (15.5, 31, 7.5)); turm_(D['turm'], 15); [setattr(palme_(punkt('p', None, (x, y, z)), h, i), 'name', 'pal') for i, (x, y, z, h) in enumerate(((-8.5, 14.6, -.8, 6), (9.0, 14.9, -.8, 6.6), (-16, 15.4, -.8, 5)))]
        D['buch'] = tafel_('kbuch', L(['', 'NONE.', ''], ['', 'NICHTS.', '']), 250, 2.6, 2.6); return fertig(D, *LEU, *DING, *mon, 'buch')
    return f
def inselort(art, *mon, figs=(), bergaugen=False):
    """Die ganze Insel von vorn, vom Meer aus"""
    def f():
        D = {}; k = dict(tag=('tag', .95), abend=('abend', .9), nacht=('nacht', 1.2))[art]; himmel(*k); sonne(*{'tag': (4.4, '#fff0d4'), 'abend': (3.8, '#ffc890'), 'nacht': (2.3, '#a8d4ff')}[art], von=(-7, -9, 9)); flaechenlicht((50, -80, 50), (0, 0, 8), 40, {'tag': 30000, 'abend': 60000, 'nacht': 90000}[art], '#ffe0c0' if art != 'nacht' else '#ffd0a0')
        D['m'] = Meer(0, n=230, aussen=320, mitte=(0, -20), fein=1.6); D['insel'] = Insel(); D['iw'] = D['insel'].w; D['pranke'] = Pranke(); fig(D, *figs); D['g1'] = Gischt(); D['g2'] = Gischt(50, 4); D['ringe'] = Ringe(('#ffe07a', '#ffffff', '#5ae0e0')); D['wanne'] = wanne(); D['horn'] = muschel(); D['mopp'] = mopp(); mon_(D, *mon); D['kl'] = []
        R = _r.Random(9)
        for i in range(9 if 'schl' in mon else 0):
            p = punkt('kinsel%d' % i); N = Netz('kinsel'); N.add(kugel(3.0, 2.7, 1.6, 26), stoff('insels', '#f4dca0', '#e0bc74', rau=.95, skala=.4, menge=.6), (0, 0, 0)); N.add(kugel(2.4, 2.1, 1.8 + .3 * (i % 3), 24), stoff('ikr%d' % (i % 3), ('#5aa83a', '#7ab83a', '#3a9a5a')[i % 3], rau=.95, beule=.6, bskala=2), (0, 0, .3)); C = ('#e8b45e', '#e0805a', '#6aa8b8', '#f0dcb0')[i % 4]; N.add(kasten(1.1, 1, 1.0, .04), putz(C), (.4, -.4, 2.3)); N.add(prisma([(-.75, 0), (.75, 0), (0, .8)], 1.2), stoff('idach%d' % (i % 3), ('#a83a2a', '#4a4a6a', '#8a4a2a')[i % 3], rau=.8), (.4, -.4, 2.75), glatt=False); N.fertig(p); palme_(punkt('kp', p, (-1.2, -.2, 1.5)), 2.6, i); D['kl'].append(p); D['kl%d' % i] = p
        D['tr2'] = []
        for i in range(6 if art == 'nacht' else 0): p = punkt('traene%d' % i); N = Netz('traene'); N.add(kugel(1.1, .7, 1.5, 18), stoff('traenem', '#8ae0ff', '#5ab8f0', rau=.05, lack=1, licht=.7)); N.fertig(p); D['tr2'].append(p); D['traene%d' % i] = p
        return fertig(D, 'iw', 'pranke', *figs, 'g1', 'g2', 'ringe', 'wanne', 'horn', 'mopp', *mon, *(['kl%d' % i for i in range(len(D['kl']))], *['traene%d' % i for i in range(len(D['tr2']))]))
    return f
def blas(D, F, an=1.0, h='horn', gr=.9):
    """Horn am Mund (an > .5) oder in der Hand"""
    p = D[h]; p.parent = F.kopf if an > .5 else F.armR; p.location = (0, -.74, .30) if an > .5 else (.0, -.35, -1.75); p.rotation_euler = (.12, 0, 0) if an > .5 else (1.1, 0, 0); p.scale = (gr,) * 3
BL = dict(aL=(1.72, -.60), aR=(1.72, -.60))
def frei_(p, pos, s=1.0, rot=(0, 0, 0)): p = getattr(p, 'w', p); p.parent = None; setz(p, pos, s, rot)
def mopp_an(D, F, v=-1, neig=0.0): p = D['mopp']; p.parent = F.armR if v < 0 else F.armL; p.location = (0, -.45, -1.75); p.rotation_euler = (0, 0, 0); p.scale = (1 / F.gr * .95,) * 3; return p
def raus(D): D['wanne'].parent = D['horn'].parent = D['mopp'].parent = None
