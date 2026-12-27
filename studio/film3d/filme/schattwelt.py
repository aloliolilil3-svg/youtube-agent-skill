"""Welt für „My Shadow NEVER Stood Up“ (542): weißes Dorf mit Zitronenbäumen und violetten Bergen; jeder hat einen Schatten, der arbeitet."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.foundwelt import *
from schatten import *
import random as _r
HM, HAARM = '#c68a5c', ('locken', '#ffc266')
def malo(): F = Figur('malo', HM, HAARM, dict(iris='#3a7ac0', blush=.6, sommer=True, gross=1.16, braue='#a8702a'), dict(art='latz', c='#fbf4e4', c2='#ea6a2c'), dict(c='#ea6a2c'), dict(c='#3aa0e0', sohle='#ffffff'), gr=.85, saat=81); ohne_schatten(F.w); return F
def rosa(): return Figur('rosa', '#7a4a30', ('dutt', '#f4f0ea'), dict(iris='#4a2f1a', alt=True, wimpern=True, blush=.3, braue='#e6e0d8'), dict(art='kleid', c='#f0b828', c2='#fff4e0'), dict(c='#ffffff'), dict(c='#c8402e', sohle='#7a2018'), extra=[('brille', '#d83a3a'), 'kette'], gr=.96, saat=82)
def chef(): return Figur('chef', '#f0c4a0', ('glatze', '#2a1c18'), dict(iris='#3a4a5a', braue='#2a1c18', blush=.7), dict(art='jacke', c='#94233f'), dict(c='#f4ead4', art='stoff'), dict(c='#2a1a18', art='leder', sohle='#0f0808', senkel='#8a7a5a'), extra=[('schnauzer', '#2a1c18')], gr=1.1, saat=83)
def lina(): return Figur('lina', '#e8b48a', ('lang', '#241a1a'), dict(iris='#3a6a3a', wimpern=True, blush=.5), dict(art='shirt', c='#2fa06a'), dict(c='#5a4a8a'), dict(c='#f4f0e8', sohle='#2fa06a'), gr=1.0, saat=84)
def fritz(): return Figur('fritz', '#f2cba8', ('kurz', '#b0501e'), dict(iris='#3a7ab0', braue='#a0481a', blush=.6), dict(art='hemd', c='#3a78d0'), dict(c='#6a5a48', art='stoff'), dict(c='#5a3420', art='leder', sohle='#2a1810', senkel='#c8a070'), gr=1.04, saat=85)
def mimi(): return Figur('mimi', '#8a5a3e', ('zoepfe', '#1c1210'), dict(iris='#4a2a14', wimpern=True, blush=.4, gross=1.14), dict(art='hoodie', c='#ff7aa0'), dict(c='#3a5a9a'), dict(c='#ffffff', sohle='#ff7aa0'), gr=.84, saat=86)
def smimi(): return Schatten('smimi', ('zoepfe', '#000000'), gr=.58, saat=86)
def slina(): return Schatten('slina', ('lang', '#000000'), gr=.95, saat=84)
def sfritz(): return Schatten('sfritz', ('kurz', '#000000'), gr=2.0, saat=85)
def schef(): return Schatten('schef', ('glatze', '#000000'), dict(art='jacke', c='#4a2f8c'), extra=[('schnauzer', '#000000')], gr=3.0, saat=83)
def papa(): return Schatten('papa', ('kurz', '#000000'), dict(art='jacke', c='#4a2f8c'), gr=1.42, saat=87, hut=True, mantel=True)
def mini(): return Schatten('mini', HAARM, dict(art='latz', c='#4a2f8c', c2='#3a2478'), gr=.40, saat=81, pfuetze=0)
MACH.update(malo=malo, rosa=rosa, chef=chef, lina=lina, fritz=fritz, mimi=mimi, smimi=smimi, slina=slina, sfritz=sfritz, schef=schef, papa=papa, mini=mini)
LEUT = ('malo', 'rosa', 'chef', 'lina', 'fritz', 'mimi'); SCH = ('smimi', 'slina', 'sfritz', 'schef', 'papa')
def kalk(): return stoff('kalk', '#ece6da', '#d8cdb8', rau=.95, skala=.6, menge=.8, beule=.45, bskala=6, schmutz=.05)
def blau(c='#2a6ad0'): return stoff('blauh' + c, c, klar(c, .8), rau=.45, lack=.25, skala=1.5, menge=.5)
def kubus(x, y, w=7, d=6, h=5.6, dreh_=0.0, kuppel=False, tuerx=0.0, tuer=True, eltern=None, c='#2a6ad0', fen=(-2.2, 2.2), rosa_=True):
    """Weißes Würfelhaus: runde Kanten, blaue Tür und Läden, Rand oben, manchmal blaue Kuppel"""
    p = punkt('kubus', eltern, (x, y, 0)); p.rotation_euler = (0, 0, dreh_); N = Netz('kubus'); k, b = kalk(), blau(c); N.k(k, w, d, h, 0, d / 2, h / 2, .28, seg=5); [N.k(k, w + .1, .34, .55, 0, y_, h + .2, .12) for y_ in (.17, d - .17)]; [N.k(k, .34, d, .55, v * (w / 2 - .17), d / 2, h + .2, .12) for v in (-1, 1)]
    if kuppel: N.add(walze(w * .33, .7, 40), k, (0, d / 2, h + .5)); N.add(dreh([(w * .31 * math.cos(a), w * .31 * math.sin(a)) for a in np.linspace(0, PI / 2 - 1e-6, 14)], 44), b, (0, d / 2, h + .8)); N.add(kugel(.16, .16, .34, 12), gold(), (0, d / 2, h + .9 + w * .31))
    if tuer: N.add(walze(.98, .16, 32), b, (tuerx, -.02, 2.5), (PI / 2, 0, 0)); N.k(b, 1.96, .16, 2.5, tuerx, -.02, 1.25, .02); [N.k(blau(klar(c, .72)), .05, .18, 3.0, tuerx + q, -.04, 1.55, .01) for q in (-.45, 0, .45)]; N.add(kugel(.10, .10, .10, 12), gold(), (tuerx + .68, -.18, 1.5)); N.k(stein('#e6dcc8'), 2.6, 1.0, .22, tuerx, -.4, .11, .05)
    for q in fen: N.k(stoff('fensterdunkel', '#34507a', '#22365a', rau=.12, lack=.8), 1.1, .12, 1.5, q, -.01, h * .62, .03); [N.k(b, .52, .14, 1.56, q + v * .84, -.06, h * .62, .03) for v in (-1, 1)]; N.k(k, 1.5, .36, .18, q, -.12, h * .62 - .9, .05)
    N.fertig(p); return p
def zitrone_(e, pos, r=.26):
    N = Netz('zitrone'); N.add(kugel(r, r * .82, r * .82, 16), stoff('zitrone', '#ffd21e', '#f0b010', rau=.4, lack=.4, beule=.25, bskala=22), pos); [N.add(kugel(r * .3, r * .22, r * .22, 8), stoff('zitrone', '#ffd21e'), (pos[0] + v * r, pos[1], pos[2])) for v in (-1, 1)]; N.fertig(e)
def zitbaum(x, y, h=6.0, saat=1):
    baum(x, y, h, saat, 5200, '#3f8f3a', '#8a6a4a', .34); R = _r.Random(saat); p = punkt('zitr', None, (x, y, 0))
    for i in range(20): a = R.uniform(0, TAU); r = h * R.uniform(.24, .40); zitrone_(p, (r * math.cos(a), r * math.sin(a), h * R.uniform(.58, .86)), .24)
def berge(y=150, c='#8a7ad0', c2='#6a5ab8'):
    N = Netz('berge'); R = _r.Random(5)
    for i, (x, r, h) in enumerate(((-86, 46, 40), (-40, 36, 30), (4, 40, 47), (48, 34, 33), (92, 48, 44))): N.add(dreh([(r, 0), (r * .74, h * .22), (r * .45, h * .55), (r * .18, h * .86), (0, h)], 26), stoff('berg%d' % (i % 2), (c, c2)[i % 2], klar(c, .86), rau=1, skala=.05, menge=.8, licht=.12), (x, y + 14 * (i % 2), -3)); N.add(dreh([(r * .27, h * .765), (r * .12, h * .92), (0, h * 1.01)], 26), stoff('bergs', '#fbf6ff', '#e6dcff', rau=1, licht=.15), (x, y + 14 * (i % 2), -2.8))
    N.fertig(gewicht=False)
def licht4(art):
    if art == 'mittag': himmel('tag', 1.15); sonne(4.6, '#fff2cc', (-1.5, -5, 12), .6); flaechenlicht((0, -14, 9), (0, 0, 4), 8, 900, '#fff4d8')
    elif art == 'abend': himmel('abend', 1.0); sonne(4.0, '#ffb878', (-9, -7, 5.0), 1.0); flaechenlicht((7, -13, 8), (0, 2, 3), 7, 900, '#ffd0c0')
    else: himmel('tag', 1.0); sonne(4.0, '#ffe2ae', (-9, -8, 6.5), .8); flaechenlicht((7, -13, 8), (0, 2, 3), 7, 700, '#e8e4ff')
def socken_(n=16):
    p = punkt('socken'); R = _r.Random(3); C = ('#e8502e', '#3ab0a0', '#f2b81e', '#8a5ac8', '#5aa0e0', '#e87aa0')
    for i in range(n): a = R.uniform(0, TAU); r = .75 * math.sqrt(R.random()); N = Netz('socke'); s = tuch(C[i % 6], 'strick'); N.add(rohr([(0, 0, .62), (0, 0, .1), (.06, 0, -.04), (.42, 0, -.08)], [.17, .16, .19, .15], 12), s); N.add(rohr([(.17 * math.cos(q), .17 * math.sin(q), .6) for q in np.linspace(0, TAU, 14)], .05, 6, False), tuch('#fbf4e4', 'strick')); o = N.fertig(p); o.location = (r * math.cos(a), r * .8 * math.sin(a), .16 + .85 * (1 - r) * R.random() + .1); o.rotation_euler = (R.uniform(-1.2, 1.2), R.uniform(-1.2, 1.2), R.uniform(0, TAU))
    N = Netz('korb4'); k = stoff('korbg', '#b87a3a', '#7a4a1e', rau=.9, skala=5, beule=.5, bskala=9); N.add(dreh([(0, -.1), (.85, -.1), (1.05, .62), (.96, .62), (.78, 0), (0, 0)], 28), k); N.fertig(p); return p
def ranzen_(): p = punkt('ranzen'); N = Netz('ranzen'); l = tuch('#c8502e', 'leder'); N.k(l, 1.2, .55, 1.0, 0, 0, .5, .14, seg=5); N.k(tuch('#a83a1e', 'leder'), 1.24, .60, .5, 0, -.02, .78, .12); [N.k(gold(), .14, .08, .22, x, -.32, .5, .02) for x in (-.32, .32)]; N.add(rohr([(-.3, 0, 1.0), (0, 0, 1.24), (.3, 0, 1.0)], .06, 8), l); N.fertig(p); return p
def laib_(): p = punkt('laib4'); N = Netz('laib4'); N.add(kasten(1.0, .82, .16, .07), stoff('laibi', '#f4d8a0', rau=.9, beule=.3, bskala=16)); N.add(rohr([(-.5, -.4, 0), (.5, -.4, 0), (.5, .4, 0), (-.5, .4, 0), (-.5, -.4, 0)], .085, 8), stoff('laibk', '#b06a28', rau=.85)); N.fertig(p); b = punkt('butter', p, (0, 0, .10)); N = Netz('butter'); N.add(kasten(.86, .66, .07, .03), stoff('butter', '#ffdf5a', rau=.25, lack=.5)); N.fertig(b); return p, b
def messer_(): p = punkt('messer'); N = Netz('messer'); N.add(rohr([(0, 0, 0), (0, 0, .55)], .07, 10), holz('#8a4a24')); N.add(prisma([(-.10, .5), (.10, .5), (.12, 1.35), (0, 1.5), (-.10, 1.35)], .035), metall('#dfe6ee', .15), glatt=False); N.fertig(p); return p
def knoten_(i=1):
    """Schnürsenkel-Salat um die Beine"""
    p = punkt('knoten'); R = _r.Random(i); N = Netz('knoten'); P = [(1.15 * math.cos(q * 1.0) * R.uniform(.8, 1.1), .95 * math.sin(q) * R.uniform(.8, 1.1), .25 + 1.6 * (q / 26) + .18 * R.random()) for q in np.linspace(0, 26, 90)]; N.add(rohr(P, .07, 8), tuch('#fff4e0', 'strick')); [N.add(rohr([(v * .1, -1.0, 1.0), (v * .6, -1.2, 1.35), (v * .75, -1.2, .95), (v * .1, -1.0, .95)], .07, 8), tuch('#fff4e0', 'strick')) for v in (-1, 1)]; N.fertig(p, gewicht=False); return p
def alles(D, *volk):
    fig(D, *volk); D['mt'] = Mittag(); D['mtw'] = D['mt'].w; D['sock'] = socken_(); D['ranzen'] = ranzen_(); D['th'] = kubus(0, 0, 4.4, 3.8, 3.4, 0, True, fen=(-1.45, 1.45)); D['th2'] = kubus(0, 0, 4.4, 3.8, 3.4, 0, False, fen=(-1.45, 1.45), c='#d86a3a'); D['kn1'], D['kn2'], D['kn3'] = (knoten_(i) for i in (1, 2, 3)); D['zucker'] = Tropfen(26, schst(), 5, .10); D['zw'] = D['zucker'].w; D['blitz'] = Tropfen(30, leuchte('funkel5', '#fff0a0', 3), 7, .08); D['blw'] = D['blitz'].w; D['staub'] = Tropfen(30, stoff('kalkstaub', '#f4ecd8', rau=1), 9, .22); D['stw'] = D['staub'].w
    D['zit'] = punkt('zit'); zitrone_(D['zit'], (0, 0, 0), .42); return (*volk, 'mtw', 'sock', 'ranzen', 'th', 'th2', 'kn1', 'kn2', 'kn3', 'zw', 'blw', 'stw', 'zit')
def dorf(art='tag', *volk):
    def f():
        D = {}; licht4(art); N = Netz('grund'); N.k(stoff('kalkboden', '#efdcb4', '#dcc294', rau=1, skala=.4), 260, 240, .4, 0, 60, -.24, 0); N.fertig(); platten(-15, 15, -15, 16, 2.0, '#f2e2c2', z=.0); berge()
        for x, y, w, h, d_, k, c, tx in ((-12.6, 5.5, 7.4, 6.2, .55, False, '#2a6ad0', 1.2), (-7.4, 13.5, 7.2, 8.6, .16, True, '#2a6ad0', 0), (6.8, 14.0, 7.6, 7.6, -.14, False, '#e07a3a', -1.0), (12.8, 5.6, 7.4, 6.0, -.55, True, '#2a6ad0', -1.2), (-17, 21, 9, 11.5, .1, False, '#2a9aa0', 0), (16.5, 21, 9, 11.0, -.1, True, '#2a6ad0', 0)): kubus(x, y, w, 6, h, d_, k, tx, c=c)
        [zitbaum(x, y, h, i) for i, (x, y, h) in enumerate(((-8.6, 5.4, 5.6), (9.0, 6.0, 6.0), (-.2, 17.5, 6.4)))]; [topf(x, y, .5, '#c8623a', bl='#ff5aa0', saat=i) for i, (x, y) in enumerate(((-10.0, 2.2), (10.2, 2.4), (-4.2, 12.2), (3.4, 12.6)))]
        n = alles(D, *(volk or LEUT + SCH + ('mini', 'papae'))); return fertig(D, *n)
    return f
def wand4():
    """Nahe weiße Hauswand mit echter Tür, die aufgeht"""
    D = {}; licht4('tag'); N = Netz('grund'); N.k(stoff('kalkboden', '#efdcb4', '#dcc294', rau=1, skala=.4), 90, 80, .4, 0, 0, -.24, 0); N.fertig(); platten(-13, 13, -15, 1, 2.0, '#f2e2c2', z=.0); k = kalk(); N = Netz('wand4'); [N.k(k, 9, .7, 9.4, v * 5.75, .55, 4.7, .12) for v in (-1, 1)]; N.k(k, 2.6, .7, 4.9, 0, .55, 6.95, .1); N.k(stoff('innend', '#ffe2b0', rau=1, licht=.30), 12, .3, 9, 0, 6.0, 4.5, 0); N.k(holz('#a8703a', 'x'), 12, 6, .2, 0, 3.6, -.02, 0); N.fertig(); T_ = D['tuer'] = punkt('tuer4', None, (-1.22, .55, 0)); N = Netz('tuer4'); b = blau(); N.k(b, 2.42, .16, 4.46, 1.22, 0, 2.24, .04); [N.k(blau('#1f54b0'), .06, .20, 4.3, 1.22 + q, 0, 2.24, .01) for q in (-.7, 0, .7)]; N.add(kugel(.15, .15, .15, 16), gold(), (2.12, -.20, 2.1)); N.fertig(T_)
    F_ = Netz('fen4'); [F_.k(blau(), .7, .16, 2.3, x + v * 1.25, .16, 4.6, .03) for x in (-5.2, 5.2) for v in (-1, 1)]; [F_.k(stoff('fensterdunkel', '#34507a', '#22365a', rau=.12, lack=.8), 1.7, .12, 2.2, x, .18, 4.6, .03) for x in (-5.2, 5.2)]; F_.fertig(); topf(3.2, -.5, .6, '#c8623a', bl='#ff5aa0', saat=2); topf(-3.4, -.5, .6, '#c8623a', bl='#ffb02e', saat=3)
    fig(D, *LEUT, 'papa'); return fertig(D, *LEUT, 'papa', 'tuer')
def kammer4(nacht=False):
    """Malos Zimmer: Bett und Tisch"""
    himmel('nacht' if nacht else 'tag', .9 if nacht else .8); zimmer(13, 13, 9, '#8ab8d8', '#b07a42', False, -3.6); keller_(); D = {'l1': flaechenlicht((-2, -8, 8), (0, 2, 3), 6, 520 if nacht else 800, '#8aa0ff' if nacht else '#ffeed0'), 'l2': flaechenlicht((5, -4, 7), (0, 2, 3), 3, 260, '#ffb060' if nacht else '#d8d0ff')}; D['bettw'] = bett(1.6, 2.4, '#ea6a2c', '#fff4e0'); D['decke'] = punkt('deckep'); decke(D['decke'], c='#ea6a2c', c2='#ffd23a', y=0, z=0); D['tischw'] = punkt('tisch4', None, (0, -1.4, 0)); N = Netz('tisch4'); h = holz('#c8803a', 'x'); N.k(h, 5.4, 2.4, .24, 0, 0, 2.3, .06); [N.k(holz('#a0602a'), .3, .3, 2.2, v * 2.4, u * .95, 1.1, .05) for v in (-1, 1) for u in (-1, 1)]; N.add(dreh([(0, 0), (.95, 0), (1.1, .10), (.9, .06), (0, .05)], 40), stoff('teller4', '#ffffff', rau=.15, lack=.7), (0, -.1, 2.42)); N.fertig(D['tischw'])
    D['laib'], D['butter'] = laib_(); D['messer'] = messer_(); fig(D, 'malo', 'papa'); return fertig(D, 'malo', 'papa', 'bettw', 'decke', 'tischw', 'laib', 'messer')
def huegel4(art='mittag'):
    def f():
        """Kahler weißer Hügel über dem Dorf; unten kleine Häuser, hinten die Berge"""
        D = {}; licht4(art); s = stoff('hugelk', '#f4e4c0', '#d8bc8a', rau=1, skala=.35, menge=.8, beule=.5, bskala=3); N = Netz('hugel4'); N.add(kugel(40, 36, 9, 90), s, (0, 0, -9.02)); N.k(stoff('kalkboden', '#efdcb4', '#dcc294', rau=1, skala=.4), 500, 420, .4, 0, 120, -9.2, 0); N.fertig(gewicht=False); berge(150, z0(-9)); R = _r.Random(4)
        for i in range(22): x = R.uniform(-60, 60); y = R.uniform(52, 110); p = kubus(x, y, R.uniform(6, 9), 6, R.uniform(4, 8), R.uniform(-.2, .2), i % 4 == 0, c=('#2a6ad0', '#e07a3a')[i % 3 == 0]); p.location.z = -9
        N = Netz('steine4'); [N.add(kugel(r, r * .8, r * .6, 14), stein('#e6d4b0'), (x, y, 0)) for x, y, r in ((-6.5, 2.5, 1.1), (7.0, 3.5, 1.4), (5.6, 1.4, .6), (-8.2, 4.4, .8))]; N.fertig(); n = alles(D, *LEUT, 'papa', 'mini', 'schef', 'smimi', 'slina'); return fertig(D, *n)
    return f
def sch(F, x, y, dreh_=0.0, T=0.0, q=0.0, gr=None, blick=(0, 0), auge=1.0, mantel=None, z=0.0, **k):
    """Schatten hinstellen; q = zerlaufen (0..1)"""
    k.setdefault('aL', (.05 + .04 * math.sin(T * 2.2), .10)); k.setdefault('aR', (.05 - .04 * math.sin(T * 2.2), .10)); F.pose(x, y, z, dreh=dreh_, **k); schmelz(F, q, gr or F.gr); F.blick(blick[0], blick[1], auge if (T + F.gr) % 2.7 > .11 else .08)
    if hasattr(F, 'mantel'): F.mantel(mantel or 0.0)
def duck(F, x, y, dreh_, T, q=1.0, blick=(-.5, -.6)):
    """Papas Schatten geht in die Knie und reicht seine rechte Hand (picture-links) nach unten"""
    z = math.sin(T * 24); hocke(F, x, y, dreh_, .66, kopf=(.20, 0, .10 + .03 * z), aR=(.36 * q, .44 * q), aL=(.5, .05)); schmelz(F, 0, F.gr); F.mantel(0); F.blick(*blick)
def papae():
    F = Figur('papae', HM, ('kurz', '#c8862e'), dict(iris='#3a7ac0', braue='#8a5a20'), dict(art='jacke', c='#4a6a9a'), dict(c='#5a4a3a', art='stoff'), dict(c='#5a3420', art='leder', sohle='#2a1810', senkel='#c8a070'), gr=1.2, saat=88); p = punkt('hutecht', F.kopf, (0, .04, 1.02)); N = Netz('hutecht'); m = stoff('strohhut', '#e8c070', '#c8983e', rau=.9, skala=4, beule=.4, bskala=14); N.add(dreh([(0, .92), (.42, .90), (.66, .74), (.74, .16), (1.42, .02), (1.52, -.08), (1.42, -.06), (.70, .02), (0, .02)], 44), m); N.add(dreh([(.745, .16), (.78, .18), (.76, .38), (.72, .38)], 44), tuch('#c8402e')); N.fertig(p); return F
MACH.update(papae=papae)
def z0(z): return '#8a7ad0'
def auf_schulter(D, wink=0.0, T=0.0):
    """Malos eigener kleiner Schatten sitzt Papa auf der Schulter"""
    m = D['mini']; m.w.parent = D['papa'].rumpf; g = .40 / 1.0; m.pose(1.02, -.12, 2.05 - 2 * g * .82 - .02, bL=1.45, bR=1.45, aL=(.3 + 2.4 * wink, .2 + .25 * math.sin(T * 9) * wink), aR=(.4, .2), kopf=(0, .15, .06 * math.sin(T * 2))); m.blick(0, 0)
def leg(o, pos, gr=1.0, rot=(0, 0, 0)): o = getattr(o, 'w', o); o.parent = None; setz(o, pos, gr, rot)
def hand(F, o, v=1, gr=1.0, vor=PI, rz=0.0, pos=(0, -.10, -1.95)): o = getattr(o, 'w', o); o.parent = F.armL if v > 0 else F.armR; o.location = pos; o.rotation_euler = (vor, 0, rz); o.scale = (gr / F.gr,) * 3
if __name__ == '__main__':
    ziel = sys.argv[1]; os.makedirs(ziel, exist_ok=True)
    def zeigt(D, *n): [zeig(o, o in [getattr(D[k], 'w', D[k]) for k in n]) for o in [getattr(q, 'w', q) for q in D['dinge']]]
    leer(); D = dorf('tag')(); rechnen(300, 533, 6); zeigt(D, 'malo', 'papa', 'mini', 'rosa', 'smimi', 'mimi'); steh(D['malo'], 0, -3, 0, 0, 0, 'froh'); D['papa'].pose(-.2, -.6, aL=(.1, .1), aR=(.1, .1)); D['papa'].mantel(.0); D['papa'].blick(); auf_schulter(D, 1); steh(D['rosa'], 3.4, -2, -.2); steh(D['mimi'], -3.6, -2, .2, au='froh'); D['smimi'].pose(-5.2, -2.6); kamera((0, -17, 5), (0, 0, 5), 50); bild(ziel + '/a.png')
    zeigt(D, 'chef', 'schef', 'fritz', 'sfritz', 'th', 'lina', 'slina'); steh(D['chef'], 3, -5, 0); D['schef'].pose(4.0, 3); steh(D['fritz'], -4, -5, 0); D['sfritz'].pose(-5, 1, aL=(2.8, .1), aR=(2.8, .1)); leg(D['th'], (-5, .3, 10.4)); steh(D['lina'], 0, -5, 0); D['slina'].pose(-1, -3, aL=(1.2, 0)); kamera((0, -26, 6), (0, 0, 8), 50); bild(ziel + '/b.png')
    leer(); D = huegel4()(); rechnen(300, 533, 6); zeigt(D, 'mtw', 'malo', 'papa', 'mini'); D['mt'].pose(0, 7, 0, watt=900); steh(D['malo'], -.4, -5.0, 0, 0, 0, 'angst'); D['papa'].pose(1.2, -4.2); D['papa'].mantel(.7); D['papa'].blick(); auf_schulter(D); kamera((-1, -18, 3), (0, 0, 6.6), 56); bild(ziel + '/c.png'); kamera((0, -5, 10), (0, 7, 11.2), 50); bild(ziel + '/d.png')
    leer(); D = wand4(); rechnen(300, 533, 6); zeigt(D, 'malo', 'papa', 'tuer'); D['tuer'].rotation_euler = (0, 0, .9); steh(D['malo'], 1.0, -3, PI - .6, 0, 0); D['papa'].pose(-.2, 1.6); D['papa'].mantel(0); D['papa'].blick(); kamera((.6, -12, 4), (0, 0, 3.6), 48); bild(ziel + '/e.png')
    leer(); D = kammer4(); rechnen(300, 533, 6); zeigt(D, 'malo', 'papa', 'tischw', 'laib', 'messer'); leg(D['laib'], (0, -1.5, 2.6)); sitz(D['malo'], 1.0, .4, 0, 'froh', 0); D['papa'].pose(-2.4, .4, dreh=.5, aL=(1.4, 0)); D['papa'].mantel(0); D['papa'].blick(); kamera((0, -10.5, 5), (0, 0, 3.4), 50); bild(ziel + '/f.png')
