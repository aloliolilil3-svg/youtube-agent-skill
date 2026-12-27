"""This Machine Sells What You Need TOMORROW (532)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.foundwelt import *
import random as _r
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
rd = lambda T, a, b: a if int(T * 7) % 2 else b
def leo(): return Figur('leo_t', '#a86a44', ('wuschel', '#2a1712'), dict(iris='#5a3418', blush=.35, gross=1.1), dict(art='hoodie', c='#1fa8a0', motiv='herz', mc='#ffd23a'), dict(c='#e8782a', kurz=True, art='stoff'), dict(c='#f4f2ee', sohle='#e0402e'), gr=.86, saat=31)
def ben(): return Figur('ben_t', '#f2c8a4', ('scheitel', '#b8542a'), dict(iris='#3a8a5a', sommer=True, blush=.5), dict(art='shirt', c='#5a6ad0', motiv='streifen', mc='#ffffff'), dict(c='#4a4a5a'), dict(c='#3aa07a', sohle='#ffffff'), extra=[('fliege', '#e0402e')], gr=.9, saat=32)
def lehr(): return Figur('lehr_t', '#ecbc94', ('glatze', '#e8c85a'), dict(iris='#4a6ab0', wimpern=True, blush=.5, braue='#a88a3a'), dict(art='kleid', c='#7a3f9a', c2='#ffe8f0'), dict(c='#ffffff'), dict(c='#3a2a4a', sohle='#1a1024'), extra=[('brille', '#2a9a8a'), 'kette'], gr=1.02, saat=33)
def koch(): return Figur('koch_t', '#c88a5e', ('kurz', '#2a1a14'), dict(iris='#3a2414', blush=.4), dict(art='schuerze', c='#f4efe4'), dict(c='#8a3a3a'), dict(c='#4a3a34', art='leder', sohle='#1a1210', senkel='#8a7a6a'), extra=[('schnauzer', '#2a1a14'), ('schal', '#e0402e')], gr=1.08, saat=34)
def mayor(): return Figur('mayor_t', '#8a5a3e', ('bob', '#c8c4cc'), dict(iris='#3a2414', wimpern=True, alt=True, braue='#a8a4ac'), dict(art='weste', c='#2f3f7a', c2='#f6f2ea'), dict(c='#2f3a5a'), dict(c='#1c1c24', art='leder', sohle='#0a0a10', senkel='#5a5a6a'), extra=['kette'], gr=1.06, saat=35)
def omi(): return Figur('omi_t', '#a86a44', ('dutt', '#ecead8'), dict(iris='#5a3418', alt=True, wimpern=True, blush=.5, braue='#d8d4c8'), dict(art='pulli', c='#e85a8a', motiv='stern', mc='#ffe07a'), dict(c='#3a5a8a'), dict(c='#ffd23a', sohle='#ffffff'), extra=[('brille', '#ffb01e')], gr=.94, saat=36)
MACH.update(leo=leo, ben=ben, lehr=lehr, koch=koch, mayor=mayor, omi=omi)
def helm(e, c, gr=1.0, z=.62, y=0.0):
    p = punkt('helm', e, (0, y, z)); N = Netz('helm'); l = lackst_(c); N.add(dreh([(.98, -.10), (1.0, .10), (.93, .42), (.72, .72), (.38, .90), (0, .96)], 40), l); q = N.P[-1]; q[:, 1] *= .98; N.add(dreh([(.98, -.14), (1.08, -.12), (1.08, .0), (.98, .02)], 40), lackst_('#fff2d8')); [N.add(rohr([(x, .9, .05), (x, .62, .66), (x, 0, 1.0 - abs(x) * .28), (x, -.62, .66), (x, -.9, .05)], .05, 8), lackst_('#fff2d8')) for x in (-.36, 0, .36)]; N.fertig(p); p.scale = (gr,) * 3; p['gr'] = gr; return p
def perueck(e=None, pos=(0, 0, .60)):
    """blonde Perücke (Haar der Bäcker-Vorlage), fliegt im Wind davon"""
    F = Figur('per_t', '#ecbc94', ('lang', '#e8c85a'), dict(), saat=37); o = F.haar; p = punkt('perueck', e, pos); o.parent = p; o.location = (0, 0, 0); o.scale = (1.08, 1.08, 1.05); [bpy.data.objects.remove(q) for q in list(F.w.children_recursive)]; return p
def stern_():
    """gefallener Stern: rund-zackiger Keks aus Licht"""
    p = punkt('sternl'); N = Netz('sternl'); U = [((1.0 if i % 2 == 0 else .62) * math.sin(TAU * i / 10), (1.0 if i % 2 == 0 else .62) * math.cos(TAU * i / 10)) for i in range(10)]; P = []
    [P.append((lerp(U[i][0], U[(i + 1) % 10][0], q), lerp(U[i][1], U[(i + 1) % 10][1], q))) for i in range(10) for q in (0, .25, .5, .75)]
    n = len(P); V = [(x * r, y0, z * r) for r, y0 in ((0, -.34), (.45, -.30), (.85, -.17), (1.0, 0), (.85, .17), (.45, .30), (0, .34)) for x, z in P]; F = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(6) for i in range(n)]; N.add((np.array(V), F), leuchte('sternl', '#ffd84a', 2.0)); N.add(kugel(.10, .06, .15, 12), stoff('sauge', '#3a1c08', rau=.2, lack=1), (-.22, -.33, .10)); N.add(kugel(.10, .06, .15, 12), stoff('sauge', '#3a1c08', rau=.2, lack=1), (.22, -.33, .10)); N.fertig(p); b = birne((0, 0, 0), 900, '#ffd060', .5); b.parent = p; b.location = (0, -1.1, 0); p['b'] = 1; return p
def schweif():
    p = punkt('schweif'); [Netz('schweif').add(dreh([(.0, 0), (r, .3), (r * .7, L_ * .4), (0, L_)], 20), leuchte('schw%d' % i, c, k)).fertig(p) for i, (r, L_, c, k) in enumerate(((.95, 9.0, '#ff9a2a', 1.1), (.62, 6.5, '#ffe07a', 2.0)))]; return p
def handschuh(e=None):
    """Fanghandschuh, Handfläche nach -Y"""
    p = punkt('fang', e); l = stoff('fangl', '#a8582a', '#7a3a18', rau=.5, skala=2, menge=.6, beule=.2, bskala=9, lack=.2); d = stoff('fangd', '#7a3a18', rau=.6); N = Netz('fang'); N.add(kugel(.95, .34, .85, 28), l, (0, .05, .1)); [N.add(rohr([(x * .6, .08, .4), (x, .02, 1.05), (x * 1.08, -.14, 1.45 - abs(x) * .3)], [.24, .24, .17], 12), l) for x in (-.62, -.22, .18, .58)]; N.add(rohr([(.6, .05, -.1), (1.12, -.02, .3), (1.25, -.2, .75)], [.27, .25, .17], 12), l); [N.add(rohr([(.70, -.06, .55 + .2 * i), (.95, -.18, .52 + .2 * i), (1.16, -.14, .5 + .15 * i)], .035, 6), d) for i in range(4)]; N.add(kugel(.62, .12, .55, 24), stoff('fangi', '#c87a42', rau=.6), (0, -.22, .15)); N.k(d, 1.0, .5, .34, 0, .08, -.72, .12); N.fertig(p); return p
def regenschirm(offen=True):
    p = punkt('schirm'); N = Netz('schirm'); g = metall('#c8ccd4'); N.add(rohr([(0, 0, 0), (0, 0, 3.4)], .05, 8), g); N.add(rohr([(0, 0, 0), (0, 0, -.35), (0, -.15, -.5), (0, -.32, -.4)], .08, 10), holz('#8a5228'))
    if offen:
        for i in range(8):
            a0, a1 = TAU * i / 8, TAU * (i + 1) / 8; V = []; n = 6
            for j in range(n + 1): r = 2.1 * j / n; z = 3.3 - 1.05 * (j / n) ** 2; V += [(r * math.cos(a), r * math.sin(a), z + (.13 * math.sin(PI * k / 4) if j == n else 0)) for k, a in enumerate(np.linspace(a0, a1, 5))]
            F = [(j * 5 + k, (j + 1) * 5 + k, (j + 1) * 5 + k + 1, j * 5 + k + 1) for j in range(n) for k in range(4)]; N.add((np.array(V), F), tuch(('#e0402e', '#fff2d8')[i % 2]))
    N.fertig(p, winkel=80); return p
def angel():
    p = punkt('angel'); N = Netz('angel'); N.add(rohr([(0, 0, -.6), (0, -.1, 1.5), (.15, -.4, 3.4), (.5, -1.0, 4.6)], [.09, .07, .045, .025], 10), holz('#a8662e')); N.add(walze(.24, .2, 20), metall('#c83a3a'), (0, -.2, .3), (0, PI / 2, 0)); N.add(rohr([(.5, -1.0, 4.6), (.55, -1.1, 2.4)], .012, 6), stoff('schnur', '#ffffff', rau=1, licht=.4)); N.add(rohr([(.55, -1.1, 2.4), (.55, -1.1, 2.1), (.45, -1.1, 1.95), (.35, -1.1, 2.1)], .03, 8), metall('#e8ecf4')); N.fertig(p); return p
def fernrohr():
    p = punkt('fernrohr'); N = Netz('fernrohr'); g = gold(); m = metall('#2f3f7a'); q = (PI / 2, 0, 0); N.add(walze(.20, .9, 24), g, (0, .0, 0), q); N.add(walze(.28, 1.0, 24), m, (0, -.9, 0), q); N.add(walze(.36, .8, 24), g, (0, -1.7, 0), q); N.add(walze(.32, .04, 24), stoff('linse', '#a8e0ff', rau=.04, lack=1, licht=.4), (0, -2.12, 0), q); N.fertig(p); return p
def automat(x=0, y=2.0):
    """Automat, 4.4 breit, 7.4 hoch, Tür vorn (Angel links)"""
    W = punkt('automat', None, (x, y, 0)); r = lackst_('#d8342e'); c = lackst_('#fff0d0'); N = Netz('automat'); N.k(r, 4.6, .3, 7.2, 0, 1.6, 3.7, .06); [N.k(r, .34, 3.3, 7.2, v * 2.13, 0, 3.7, .12) for v in (-1, 1)]; N.k(r, 4.6, 3.3, .34, 0, 0, 7.2, .12); N.k(metall('#4a5262'), 4.8, 3.5, .4, 0, 0, .2, .08); N.k(stoff('innen', '#5a2a3a', rau=.9), 4.0, .1, 6.6, 0, 1.4, 3.7, 0); N.k(c, 5.0, 3.5, 1.3, 0, 0, 8.0, .25, seg=5); [N.add(kugel(.13, .13, .13, 12), leuchte('birnl', '#ffe08a', 4), (-2.2 + .55 * i, -1.78, z)) for i in range(9) for z in (7.55, 8.45)]; N.fertig(W); schrift(L('TOMORROW', 'MORGEN'), .78, leuchte('mschr', '#ff5a3a', 1.6), (0, -1.79, 8.0), eltern=W, dicke=.05)
    T = punkt('atuer', W, (-1.96, -1.6, 0)); N = Netz('atuer'); N.k(r, 3.9, .26, 1.5, 1.96, 0, 1.15, .06); N.k(r, 3.9, .26, .5, 1.96, 0, 6.8, .06); [N.k(r, .37, .30, 6.72, 1.96 + v * 1.79, 0, 3.7, .06) for v in (-1, 1)]; N.k(c, .85, .3, 4.6, 3.32, -.02, 4.2, .06); N.k(stoff('mrueck', '#2a3a6a', rau=.8, licht=.5), 2.9, .06, 4.8, 1.45, .55, 4.2, 0); [N.k(metall('#e8ecf4'), 2.8, .55, .08, 1.45, .28, 2.15 + 1.2 * i, .01) for i in range(4)]; R = _r.Random(2)
    for i in range(4):
        for j in range(4): a = R.random(); N.k(lackst_(FL[(i * 3 + j) % 8]), .42, .36, .48 + .3 * a, .42 + .67 * j, .25, 2.45 + 1.2 * i + .15 * a, .1)
    N.k(stoff('mschlitz', '#141820', rau=.4), 1.9, .08, .75, 1.45, -.13, 1.15, .05); N.k(metall('#c8ccd4'), 2.1, .12, .12, 1.45, -.16, 1.56, .03); N.k(metall('#c8ccd4'), .55, .1, .75, 3.32, -.18, 4.6, .05); N.k(stoff('mschlitz', '#141820', rau=.4), .07, .06, .4, 3.32, -.24, 4.65, 0); [N.add(walze(.13, .12, 20), leuchte('mkn%d' % i, q, 1.6), (3.32, -.2, 3.7 - .42 * i), (PI / 2, 0, 0)) for i, q in enumerate(('#ff5a5a', '#ffd23a', '#5ae08a', '#5ab0ff'))]; N.fertig(T); f = flaechenlicht((0, 0, 0), (0, 1, 0), 2, 130, '#fff0c8'); f.parent = T; f.location = (1.45, -.4, 5.9); i_ = birne((0, 0, 0), 260, '#ffd8a0', .4); i_.parent = W; i_.location = (0, -.6, 6.4); return W, T
def muenze(): p = punkt('muenze'); N = Netz('muenze'); N.add(walze(.30, .08, 32, rk=.02), gold(), (0, 0, 0), (PI / 2, 0, 0)); N.add(walze(.20, .10, 32), gold(), (0, 0, 0), (PI / 2, 0, 0)); N.fertig(p); return p
LT = ('koch', 'mayor', 'lehr', 'ben'); HF = ('#e8b02a', '#3a8ad0', '#5ac07a', '#e0402e')
def dinge_(D):
    fig(D, 'leo', *LT, 'omi'); D['per'] = perueck(D['lehr'].kopf); D['helme'] = [helm(D[k].kopf, c, 1.02, .96) for k, c in zip(LT, HF)]; D['hund'] = Hund('#f2e8d8', '#8a5a34', '#e0402e', .95); D['hundw'] = D['hund'].w; D['hhelm'] = helm(D['hund'].kopf, '#ff7ab0', .86, 1.02, -.02); D['auto'], D['atuer'] = automat(); D['muenze'] = muenze(); D['stern'] = stern_(); D['schweif'] = schweif(); D['fang'] = handschuh(); D['gross'] = handschuh(); D['zu'] = regenschirm(True); D['angel'] = angel(); D['rohr'] = fernrohr(); return D
NAMEN = ('auto', 'leo', *LT, 'omi', 'hundw', 'muenze', 'stern', 'schweif', 'fang', 'gross', 'zu', 'angel', 'rohr')
def stadt_t(nacht=True): D = dinge_({}); platz(nacht); D['br'] = brunnen(-6.4, 6.2); return fertig(D, *NAMEN)
def mondstadt():
    D = dinge_({}); nachtlicht(1.05); nass(); pflaster(-19, 19, -16, 12, .66, '#6a6f8a'); N = Netz('grund'); N.k(stoff('grund', '#2c3440', rau=.9), 180, 140, .3, 0, 20, -.42, 0); N.fertig()
    [haus(x, y, w, 6, h, g, c, d, dreh=dre, fensterl=[(-2.5, 3.4, 1.7, 2.3), (2.5, 4.9, 1.5, 1.6)], tuerx=.3, licht='#ffc060') for x, y, w, h, g, c, d, dre in ((-15.5, 7.5, 8.5, 6.4, 4.2, '#4a8a8a', '#6a2f4a', .42), (-6.6, 12.2, 8.6, 6.4, 4.6, '#c8704a', '#2f3a5a', .14), (2.6, 13.4, 8.4, 5.6, 4.4, '#7a6ab0', '#3a2a3a', -.02), (11.4, 11.6, 8.4, 6.6, 4.4, '#d8a84a', '#4a3a5a', -.24))]; D['mondw'] = punkt('mondw'); o = mond((0, 0, 0), 15.0); o.parent = D['mondw']; return fertig(D, *NAMEN, 'mondw')
def huegel_t():
    D = dinge_({}); himmel('nacht', 1.35); sonne(1.7, '#8fd0ff', (7, -7, 11), 4); flaechenlicht((-6, -16, 12), (0, 1, 4), 8, 3600, '#ffd6a0'); flaechenlicht((10, -9, 10), (0, 1, 4), 5, 1500, '#6ad8f0'); rasen(-14, 14, -11, 9, 34, .42); [huegel(x, y, a, b, h, c) for x, y, a, b, h, c in ((-22, 34, 26, 12, 9, '#2f5a4a'), (18, 38, 30, 12, 12, '#2a4a5a'))]; N = Netz('gr'); N.k(stoff('wiese', '#3a6a2a', rau=1), 90, 60, .3, 0, 14, -.18, 0); N.fertig(); baum(8.6, 5.5, 10, 4, 7000); [haus(x, 26, 7, 6, 4.6, 3.6, c, d, fensterl=[(-2, 3, 1.6, 2.0), (2, 3, 1.6, 2.0)], licht='#ffc060') for x, c, d in ((-14, '#c8704a', '#2f3a5a'), (-5, '#4a8a8a', '#6a2f4a'), (4, '#d8a84a', '#4a3a5a'))]; return fertig(D, *NAMEN)
def bettz():
    himmel('nacht', .9); zimmer(13, 13, 9.4, '#4a7a9a', '#8a5430', True, -4.2); keller_(); flaechenlicht((-2, -8, 8), (0, 2, 3), 6, 1100, '#ffe0b8'); flaechenlicht((5, -4, 7), (0, 2, 3), 3, 380, '#a8d0ff'); W = bett(0, 1.6, '#d8a030'); decke(W, 3.9, 3.4, '#d86a3a', '#f4e0b0', y=-1.55); buecher(4.6, 5.2, .1, 6, 4); D = {}; fig(D, 'ben', 'leo'); D['zu'] = regenschirm(True); R = np.random.default_rng(3); n = 260; g = walze(.022, .62, 6); D['regen'] = []
    for i in range(2): p = punkt('regen%d' % i); viele('tropf', g, stoff('regent', '#c8ecff', rau=.1, lack=1, licht=.6), np.stack([R.uniform(-3.4, 3.4, n), R.uniform(-2.6, 4.6, n), R.uniform(0, 9.4, n)], 1), np.zeros(n), np.ones(n), eltern=p); D['regen'].append(p)
    D['wolke'] = punkt('wolke'); N = Netz('wolke'); [N.add(kugel(r, r * .9, r * .62, 26), stoff('wolkeg', '#8a98b0', '#6a7890', rau=1, flaum=.4), (x, y, z)) for x, y, z, r in ((-2.4, 1, 8.7, 1.5), (-.8, .6, 8.9, 1.9), (1.1, .8, 8.7, 1.8), (2.6, 1.2, 8.9, 1.4), (0, 2.4, 8.8, 2.0))]; N.fertig(D['wolke']); D['therm'] = punkt('therm'); N = Netz('therm'); N.add(walze(.05, .9, 12), stoff('thermg', '#f4f8ff', rau=.1, lack=1)); N.add(kugel(.10, .10, .13, 12), lackst_('#e0402e'), (0, 0, .95)); N.fertig(D['therm']); D['rotz'] = punkt('rotz', D['leo'].kopf, (0, -.68, .48)); Netz('rotz').add(kugel(.13, .10, .11, 14), stoff('rotnase', '#ff5a4a', rau=.3, licht=.2)).fertig(D['rotz']); D['ti'] = Tropfen(26, stoff('niest', '#d8f4ff', rau=.1, lack=1, licht=.5), 5, .07); D['tiw'] = D['ti'].w; return fertig(D, 'ben', 'leo', 'zu', 'regen0', 'regen1', 'wolke', 'therm', 'tiw') if False else D
def bettzz(): D = bettz(); D['r'] = punkt('rw'); [setattr(p, 'parent', D['r']) for p in D['regen']]; return fertig(D, 'ben', 'leo', 'zu', 'r', 'wolke', 'therm', 'tiw')
SW.ORTE.clear(); SW.ORTE.update(dict(platz=stadt_t, tag=lambda: stadt_t(False), mondst=mondstadt, huegel=huegel_t, bett=bettzz))
def helme_(D, *an): [zeig(h, i in an) for i, h in enumerate(D['helme'])]; zeig(D['hhelm'], 4 in an)
def haar_(D, an=True): zeig(D['per'], an); D['per'].parent = D['lehr'].kopf; setz(D['per'], (0, 0, .60))
def alle_(D, T, au, kopf=(-.35, 0, 0), helm=True, P=None, **k):
    helme_(D, *(range(5) if helm else ())); haar_(D)
    for i, (n, (x, y)) in enumerate(zip(LT, P or ((-2.7, .4), (2.7, .5), (-.9, 2.2), (1.2, 2.3)))): steh(D[n], x, y, -.05 * x + .04 * math.sin(T * 2 + i), T, i, au if isinstance(au, str) else au[i % len(au)], (0, .8) if kopf[0] < -.2 else (0, 0), kopf=(kopf[0], kopf[1] + .08 * math.sin(T * 1.5 + i * 2), kopf[2]), **k)
def fall_(D, pos, gr=1.0, T=0, richt=(.35, 1), lang=1.0):
    """Stern mit Schweif; richt = Richtung, aus der er kommt (x, z)"""
    setz(D['stern'], pos, gr, (0, T * 3, 0)); a = math.atan2(richt[0], richt[1]); setz(D['schweif'], (pos[0], pos[1] + .3, pos[2]), gr, (0, a, 0)); D['schweif'].scale = (gr, gr, gr * lang * (1 + .10 * math.sin(T * 31)))
def fang_an(D, F, v=1, welcher='fang', gr=1.0): p = D[welcher]; p.parent = F.armL if v > 0 else F.armR; p.location = (0, -.05, -2.0); p.rotation_euler = (PI, 0, 0); p.scale = (gr,) * 3
def frei(D, k='fang'): D[k].parent = None
def tuer_auf(D, w): D['atuer'].rotation_euler = (0, 0, -w)
AUT = ('auto',)
@shot('platz', 0.0, *LT, 'hundw', 'stern', 'schweif')
def s01(D, t, T):
    fall_(D, (lerp(3.6, 2.6, t / 1.6), 12, lerp(15.5, 12.6, t / 1.6)), 1.9, T, (.5, 1), 1.1)
    alle_(D, T, ('schock', 'angst', 'staunt', 'angst'), aL=(.5, .3), aR=(.5, .3), hoch=.10 * abs(math.sin(T * 9))); g = ein(t, 0, .25); [setattr(h, 'location', (0, h.location.y, .96 + .5 * (1 - g) + .05 * abs(math.sin(T * 13 + i)))) for i, h in enumerate(D['helme'])]; D['hund'].pose(.1, -1.9, 0, .05, T, 0, (-.45, 0, .06 * math.sin(T * 7)), sitz=1, wedel=.5); fahrt(t, 2.2, ((1.8, -13.4, 2.0), (.3, 0, 5.2)), ((.2, -15.0, 2.2), (.3, 0, 5.4)), 56, .06, 4, None, 1.2, wucht=2)
@shot('platz', Z('S01~town') + .12, 'hundw', 'koch')
def s01b(D, t, T): helme_(D, 0, 4); g = ein(t, .0, .20); D['hhelm'].location = (0, -.02, 1.02 + 2.2 * (1 - g)); steh(D['koch'], 2.4, .8, -.2, T, 0, 'angst', (0, .8), kopf=(-.3, 0, 0)); D['hund'].pose(-.2, -2.6, 0, .1, T, 0, (-.35 + .3 * math.exp(-max(0, t - .2) * 8) * (t > .2), 0, .12 * math.sin(T * 9)), sitz=1, wedel=.2); fahrt(t, 1.0, ((-.8, -8.0, 1.6), (-.1, -2, 2.4)), ((.1, -6.6, 1.7), (-.1, -2, 2.4)), 50, -.07, 3, None, 1.2)
@shot('platz', 'S02', 'auto')
def s02(D, t, T): tuer_auf(D, 0); fahrt(t, 2.0, ((-2.6, -13.5, 1.6), (0, 0, 4.6)), ((-.6, -9.8, 2.2), (0, 0, 5.0)), 52, -.06, 4, None, .9)
@shot('tag', 'S03', 'auto', 'leo', 'muenze', 'fang')
def s03(D, t, T): tuer_auf(D, 0); zeig(D['fang'], False); w = Z('S03~coin') - Z('S03'); q = ein(t, w - .25, w + .10); steh(D['leo'], .3, -1.6, 2.75, T, 1, 'froh', kopf=(-.1, .1, 0), aR=(1.6 + .35 * q, -.1), aL=(.1, .1)); setz(D['muenze'], (lerp(1.05, 1.36, q), lerp(-2.0, .14, q), lerp(4.4, 4.62, q)), 1.25, (0, 0, .2 + 7 * q)); zeig(D['muenze'], t < w + .12); b = ein(t, w + .4, w + .55); D['auto'].rotation_euler = (0, .02 * math.sin(T * 60) * (w + .15 < t < w + 1.1), 0); fahrt(t, 2.9, ((2.6, -9.6, 4.6), (.7, 0, 4.0)), ((1.2, -10.8, 4.6), (.2, 0, 4.2)), 48, .03, 4, None, .8)
@shot('tag', 'S04', 'ben', 'auto', 'zu')
def s04(D, t, T): tuer_auf(D, 0); D['auto'].rotation_euler = (0, 0, 0); helme_(D); q = plopp(t, .35, .3); setz(D['zu'], (.98, -2.0, 3.4), max(.05, .95 * q), (0, .12 * math.sin(T * 3), 0)); D['zu'].scale = (max(.08, .95 * q), max(.08, .95 * q), .95); steh(D['ben'], -.3, -1.4, .10, T, 2, 'schief', (.1, .6), kopf=(-.15, -.1, .08), aL=(1.75, -.05), aR=(.2, .5)); fahrt(t, 1.3, ((-1.2, -12.4, 3.6), (0, 0, 4.2)), ((-.2, -11.0, 3.6), (0, 0, 4.4)), 48, -.03, 4, None, .8)
def regen_(D, T): [setattr(p, 'location', (0, 0, 9.4 * i - (T * 13) % 9.4)) for i, p in enumerate(D['regen'])]
@shot('bett', 'S04~rained', 'ben', 'zu', 'r', 'wolke')
def s05(D, t, T): regen_(D, T); D['wolke'].location = (.15 * math.sin(T), 0, .05 * math.sin(T * 2)); sitz(D['ben'], -.1, 2.6, .05, 'muede' if t < 1.1 else 'genuss', T, 2, hip=2.05, kopf=(0, 0, .08), aL=(1.6, -.1), aR=(.5, .2)); setz(D['zu'], (.95, 1.0, 3.5), 1.0, (.05, .10 * math.sin(T * 2.2), 0)); fahrt(t, 2.1, ((1.8, -11.8, 4.2), (0, 1, 4.9)), ((.2, -9.8, 4.4), (0, 1, 4.9)), 52, .04, 4, None, .9)
@shot('tag', 'S05', 'lehr', 'auto', 'angel')
def s06(D, t, T): helme_(D); haar_(D); setz(D['angel'], (1.35, -1.9, 2.6), 1.0, (0, .05 * math.sin(T * 3), 0)); steh(D['lehr'], -.3, -1.2, .08, T, 3, 'schief', kopf=(0, .1, .10), aL=(1.35, .1), aR=(.5, .5)); fahrt(t, 1.5, ((1.2, -12.6, 3.8), (.1, 0, 4.0)), ((.2, -11.0, 3.8), (.1, 0, 4.2)), 48, .03, 4, None, .8)
@shot('tag', 'S05~wind', 'lehr', 'angel')
def s07(D, t, T):
    w = Z('S05~stole') - Z('S05~wind'); q = max(0, t - w); helme_(D); zeig(D['per'], True); steh(D['lehr'], -.5, -1.2, .25, T, 3, 'neutral' if t < w else 'schock', (.5, .6) if t > w else (0, 0), kopf=(0, .1 + .35 * ein(t, w, w + .3), 0), aL=(1.4 + .8 * ein(t, w + .2, w + .6), .2), aR=(.3, .3) if t < w else (2.3, .5)); setz(D['angel'], (1.35, -1.9, 2.6 + .8 * ein(t, w + .2, w + .6)), 1.0, (0, .1 + .25 * ein(t, w + .2, w + .6), 0))
    if t < w: D['per'].parent = D['lehr'].kopf; setz(D['per'], (0, 0, .60 + .03 * math.sin(T * 40)), 1, (.10 * math.sin(T * 25), 0, 0))
    else: D['per'].parent = None; setz(D['per'], (-.3 + 2.0 * q + .4 * math.sin(q * 6), -1.2, 4.9 + 2.6 * q ** .8), 1.02, (q * 1.5, q * 3, q * 5))
    fahrt(t, 2.2, ((-.8, -12.4, 3.8), (.1, 0, 4.2)), ((.2, -13.0, 3.6), (.6, 0, 5.1)), 50, -.05, 4, None, 1)
def helmdrauf(D, t, T, k, i, x):
    helme_(D, i); steh(D[k], x, -1.0, .05, T, i, 'neutral' if t < .28 else 'schief', kopf=(.10 * math.exp(-max(0, t - .3) * 6) * (t > .28), 0, .05), aL=(.2, .15), aR=(.2, .15), z=-.12 * math.exp(-max(0, t - .3) * 8) * (t > .3)); D['helme'][i].location = (0, 0, .96 + 4.0 * (1 - ein(t, .0, .30)))
@shot('platz', 'S06', 'koch', 'auto')
def s08(D, t, T): helmdrauf(D, t, T, 'koch', 0, 0); fahrt(t, 1.6, ((-1.4, -11.6, 3.4), (0, 0, 4.2)), ((-.2, -9.4, 3.6), (0, 0, 4.3)), 48, .05, 3.4, None, .8)
@shot('platz', 'S07', 'mayor', 'auto')
def s09(D, t, T): helmdrauf(D, t, T, 'mayor', 1, 0); fahrt(t, 1.3, ((1.6, -11.6, 3.0), (0, 0, 4.2)), ((.3, -9.4, 3.2), (0, 0, 4.3)), 48, -.05, 3.4, None, .8)
@shot('platz', 'S08', 'hundw', 'auto')
def s10(D, t, T): zeig(D['hhelm'], True); D['hhelm'].location = (0, -.02, 1.02 + 3 * (1 - ein(t, 0, .28))); D['hund'].pose(0, -2.6, 0, .05, T, 0, (-.1, .15 * math.sin(t * 3), .1 * math.sin(T * 5)), sitz=1, wedel=3); fahrt(t, 1.3, ((-1.4, -9.0, 2.4), (0, -2, 1.9)), ((.2, -7.0, 2.2), (0, -2, 1.9)), 46, .05, 3, None, .8)
@shot('platz', 'S09', 'leo', 'auto', 'muenze', 'fang')
def s11(D, t, T):
    tuer_auf(D, 0); w = Z('S09~glove') - Z('S09') - .15; zeig(D['muenze'], t < .8); setz(D['muenze'], (1.36, lerp(-.6, .14, ein(t, .2, .6)), 4.62), 1.2, (0, 0, 6 * t)); frei(D); q = klemm((t - w) / .4); b = q * (2 - q); setz(D['fang'], (-.45, lerp(.2, -2.6, b), .55 + .9 * math.sin(PI * q)) if t > w else (0, 0, -20), .75, (-.5 * b, 0, 2 * (1 - q))); steh(D['leo'], 1.75, -1.7, -1.9 if t < w else -1.0, T, 1, 'froh' if t < w + .2 else 'schief', (-.3, -.5) if t > w else (0, 0), kopf=(.25 * (t > w), -.2, 0), aL=(.3, .1), aR=(1.6 if t < .8 else .3, .1)); fahrt(t, 2.0, ((-2.0, -11.6, 4.2), (.6, 0, 3.4)), ((-.6, -10.4, 4.0), (.4, 0, 3.0)), 50, -.03, 4, None, .8)
@shot('platz', 'S10', 'leo', 'fang')
def s12(D, t, T): fang_an(D, D['leo'], 1, gr=.85); steh(D['leo'], -.2, -1.2, .10, T, 1, 'schief', (.5, .3), kopf=(-.05, .35, .12), aL=(2.35 + .06 * math.sin(T * 6), .25), aR=(.3, .4)); fahrt(t, 1.3, ((-.8, -9.8, 4.0), (.2, 0, 4.1)), ((.2, -8.0, 4.4), (.3, 0, 4.4)), 48, .05, 3, None, .8)
P_ = ((-2.9, .6), (2.9, .6), (-1.2, 3.0), (1.3, 3.0))
@shot('platz', 'S11', 'leo', 'fang', *LT, 'hundw', 'stern')
def s14(D, t, T): fang_an(D, D['leo'], 1, gr=.8); q = ein(t, .15, .5); setz(D['stern'], (2.5, -9, lerp(22, 15, q)), 1.4); alle_(D, T, ('schock', 'angst', 'staunt', 'schock'), (-.60 * q, 0, 0), True, P_); steh(D['leo'], 0, -2.4, .02, T, 1, 'schock', (0, .9), kopf=(-.60 * q, 0, 0), aL=(.7, .2), aR=(.4, .3)); D['hund'].pose(2.2, -2.9, 0, -.3, T, 0, (-.6 * q, 0, 0), sitz=1, wedel=.1); fahrt(t, 1.4, ((.6, -12.6, 6.6), (0, 0, 3.8)), ((.0, -11.0, 9.4), (0, 0, 4.0)), 52, .02, 4, None, 1)
@shot('platz', 'S12', 'stern', 'schweif')
def s15(D, t, T): q = klemm(t / 2.2); fall_(D, (lerp(7.5, .6, q), 14, lerp(25, 13.0, q)), lerp(1.0, 1.9, q), T, (.5, 1), 1.1); fahrt(t, 2.2, ((-.8, -12.0, 2.0), (2.0, 10, 11.0)), ((.0, -10.0, 2.0), (.6, 10, 11.0)), 56, .06, None, None, 1.2)
@shot('huegel', 'S13', 'leo', 'fang')
def s16(D, t, T): fang_an(D, D['leo'], 1, gr=.8); q = klemm(t / 2.5); k = t > Z('S13~knees') - Z('S13') - .1; lauf(D['leo'], .3, lerp(7.0, -2.2, min(1, q * 1.7)), .05, T, 13 if not k else 40, .9 if not k else .12, 'angst', saat=1); fahrt(t, 2.6, ((-2.0, -11.0, 2.2), (0, 0, 3.0)), ((-.4, -11.8, 2.6), (.1, 0, 3.4)), 50, -.05, 4, None, 1.4)
@shot('huegel', 'S14', 'leo', 'fang')
def s17(D, t, T): fang_an(D, D['leo'], 1, gr=.8); steh(D['leo'], 0, -1.4, .10, T, 1, rd(T, 'redet', 'schief') if t < 1.6 else 'traurig', kopf=(.05, 0, .10), aL=(.9, .2), aR=(.9 + .1 * math.sin(T * 8), .6)); fahrt(t, 2.0, ((1.0, -10.4, 3.4), (0, 0, 3.5)), ((.1, -7.8, 3.6), (0, 0, 3.7)), 46, .03, 3, None, .8)
@shot('bett', 'S15', 'leo', 'therm', 'tiw')
def s18(D, t, T): w = Z('S15~cold') - Z('S15'); h = ein(t, w - .5, w - .08) * (t < w); n = math.exp(-max(0, t - w) * 5) * (t > w); sitz(D['leo'], 0, 2.4, .02, 'muede' if t < w - .5 else 'zu' if t < w + .4 else 'muede', T, 1, hip=2.05, kopf=(-.45 * h + .55 * n, 0, .06), aL=(.5, .1), aR=(.5, .1)); zeig(D['therm'], t < w - .1); setz(D['therm'], (.42, 1.25, 4.0), .8, (1.1, .5, .3)); D['therm'].parent = None; D['ti'].pose((0, 1.2, 4.0), t - w, 4.0, 3.0); fahrt(t, 2.2, ((-1.4, -10.0, 4.4), (0, 1, 3.9)), ((.0, -7.4, 4.4), (0, 1, 4.0)), 48, -.03, 4, None, .8)
@shot('huegel', 'S16', 'leo', 'fang', 'stern', 'schweif')
def s19(D, t, T): fang_an(D, D['leo'], 1, gr=.8); q = klemm(t / 1.7); fall_(D, (lerp(5.0, 1.6, q), lerp(20, 6, q), lerp(20, 9.6, q)), lerp(1.2, 2.0, q), T, (.5, 1)); steh(D['leo'], -.9, -2.6, 2.75, T, 1, 'angst', kopf=(-.35, 0, 0), aL=(2.2, .3), aR=(1.2, .5), hoch=.05 * abs(math.sin(T * 16))); fahrt(t, 1.8, ((-1.8, -12.6, 2.2), (.4, 0, 5.4)), ((-.8, -11.6, 2.2), (.4, 0, 5.8)), 56, .05, 4, None, 1.6)
@shot('huegel', 'S17', 'leo', 'fang', 'stern', 'schweif')
def s20(D, t, T):
    w = Z('S17~jumped') - Z('S17') - .05; m = Z('S17~missed') - Z('S17') - .10; fang_an(D, D['leo'], 1, gr=.85); j = klemm((t - w) / max(.4, m - w + .35)); q = (t - m) / .35; steh(D['leo'], -.6, -1.4, .12, T, 1, 'zu' if t < m + .35 else 'schock', kopf=(-.25, 0, 0), blinz=False, aL=(2.95, .1 - .5 * ein(t, w, w + .3)), aR=(1.6, .6), z=2.1 * math.sin(PI * j)); fall_(D, (1.9 - 1.4 * q, -.9 - 1.2 * q, 6.4 - 5.5 * q) if q > -1.6 else (4.2, 1.2, 15.0), .55, T, (.28, 1), .5); fahrt(t, 2.6, ((.8, -13.6, 2.4), (.2, 0, 4.0)), ((.0, -11.8, 2.6), (.2, 0, 4.4)), 52, -.05, 4, None, 1.2)
BP = ((-2.3, 4.75), (.1, 4.72), (2.35, 1.0 + 1.45))
@shot('platz', 'S18', 'koch', 'mayor', 'hundw', 'stern')
def s21(D, t, T):
    helme_(D, 0, 1, 4); a, b, c = (Z('S18~' + w) - Z('S18') for w in ('baker', 'mayor', 'dog')); K = [(a - .45, (-6.5, 9.5)), (a, (-2.4, 5.95)), (b, (.3, 5.9)), (c, (2.55, 3.35)), (c + .55, (5.6, 9.5))]; p = K[-1][1]; w0 = K[0][1]
    for (t0, p0), (t1, p1) in zip(K, K[1:]):
        if t0 <= t < t1: q = (t - t0) / (t1 - t0); h = 0 if t0 == K[0][0] else 2.2 if t1 != K[-1][0] else 1.2; w0 = (lerp(p0[0], p1[0], q), lerp(p0[1], p1[1], q) + h * math.sin(PI * q)); break
    else: w0 = p if t > K[-1][0] else K[0][1]
    setz(D['stern'], (w0[0], -1.25, w0[1]), .45, (0, T * 14, 0)); s = [math.exp(-max(0, t - x) * 7) * (t > x) for x in (a, b, c)]
    steh(D['koch'], -2.4, -1.0, .15, T, 0, 'schock' if t > a else 'angst', kopf=(.30 * s[0], 0, .1 * s[0]), aL=(.6 + s[0], .4), aR=(.6 + s[0], .4), z=-.35 * s[0]); steh(D['mayor'], .3, -1.0, .0, T, 1, 'schock' if t > b else 'angst', kopf=(.30 * s[1], 0, -.1 * s[1]), aL=(.6 + s[1], .4), aR=(.6 + s[1], .4), z=-.35 * s[1]); D['hund'].pose(2.6, -1.4, -.12 * s[2], -.1, T, 0, (.35 * s[2] - .2 * (t < c), 0, 0), sitz=1, wedel=1); fahrt(t, 2.8, ((-1.6, -14.8, 3.6), (-.3, 0, 4.1)), ((.6, -14.2, 3.6), (.3, 0, 4.1)), 50, .03, 4, None, 1.0)
@shot('huegel', 'S19', 'leo', 'fang', 'stern')
def s22(D, t, T): w = Z('S19~glove') - Z('S19') - .15; fang_an(D, D['leo'], 1, gr=1.0); steh(D['leo'], -.3, -1.4, .12, T, 1, 'traurig' if t < w else 'schock', (.4, -.4) if t > w else (0, 0), kopf=(.10, .35 * (t > w), .08), aL=(1.55 - .15 * math.exp(-max(0, t - w) * 6) * (t > w), .05), aR=(.2, .2)); x, y, z = 1.03, -3.55, 3.55; setz(D['stern'], (x, y + .1, z + .15 + 13 * (max(0, w - t)) ** 1.2), .42, (-.3, T * 9 if t < w else 0, 0)); fahrt(t, 2.2, ((-1.2, -12.4, 4.4), (.2, 0, 4.3)), ((.4, -9.4, 4.8), (.4, -1, 3.8)), 48, -.03, 4, None, .9)
@shot('huegel', 'S20', 'leo', 'fang', 'stern')
def s23(D, t, T): fang_an(D, D['leo'], 1, gr=1.0); steh(D['leo'], -.6, -1.2, .12, T, 1, 'staunt' if t < .8 else 'froh', (.3, -.5), kopf=(.22, .30, .08), aL=(1.55, -.15), aR=(1.3, -.35)); setz(D['stern'], (.55, -3.6, 3.55 + .05 * math.sin(T * 5)), .42, (-.35, .12 * math.sin(T * 4), 0)); fahrt(t, 1.8, ((1.2, -8.6, 5.4), (.1, -2, 3.9)), ((.6, -6.9, 5.2), (.15, -2, 3.9)), 46, .04, 2.6, None, .7)
@shot('platz', 'S21', 'auto', 'leo', 'stern')
def s24(D, t, T): tuer_auf(D, .05 * abs(math.sin(T * 14)) * (t > 1.0)); q = klemm(t / 1.2); lauf(D['leo'], .9, lerp(-5.4, -2.6, q), 2.85, T, 8, .5 * (q < 1), 'ernst', arme=(1.3, .3)); setz(D['stern'], (-.1, lerp(-6.0, -3.2, q), 3.1), .3); fahrt(t, 2.2, ((2.6, -14.2, 3.0), (.1, 0, 4.4)), ((1.4, -12.8, 3.2), (.0, 0, 4.4)), 52, .05, 4, None, .9)
@shot('platz', 'S22', 'auto', 'omi', 'rohr', 'leo')
def s25(D, t, T):
    w = Z('S22~door') - Z('S22') - .25; q = ein(t, w, w + .45); tuer_auf(D, 1.95 * q); g = Z('S22~telescope') - Z('S22') - .35; y0 = 1.5 * (1 - q); steh(D['omi'], .15, 1.7 + .5 * y0, 0, T, 2, 'neutral' if t < g - .5 else 'laecheln', kopf=(0, 0, .06), aL=(1.75 * q, -.35 * q) if t < g else (.8, .3), aR=(1.75 * q, -.3 * q) if t < g else (1.2, .2), z=.35); r = D['rohr']; zeig(r, q > .5); r.location = (.0, .55 + y0, 5.05) if t < g else (-.95, .1, 3.6); r.rotation_euler = (.25 + .1 * math.sin(T * 2), 0, .25 * math.sin(T * 1.5)) if t < g else (.5, 0, -.3); steh(D['leo'], 2.9, -2.4, -2.5, T, 1, 'schock', kopf=(-.1, 0, 0), aL=(.9, .7), aR=(.9, .7)); fahrt(t, 2.9, ((1.8, -14.2, 4.0), (.3, 0, 4.2)), ((.4, -9.6, 4.4), (.3, 0, 4.2)), 50, -.03, 4, None, .8)
@shot('platz', 'S23', 'auto', 'omi', 'leo', 'stern')
def s26(D, t, T): tuer_auf(D, 1.95); steh(D['omi'], .0, -1.2, .30, T, 2, rd(T, 'froh_redet', 'laecheln') if t < 1.0 else 'zwinkert', kopf=(0, .15, .08), aL=(1.3, .1), aR=(.1, .2)); steh(D['leo'], 2.5, -1.6, -.75, T, 1, 'staunt', kopf=(-.05, -.2, 0), aL=(1.2, -.2), aR=(1.2, -.2)); setz(D['stern'], (1.9, -3.1, 3.0), .32); fahrt(t, 1.5, ((-.4, -12.4, 4.2), (.9, 0, 3.8)), ((.6, -10.0, 4.2), (.9, 0, 3.8)), 48, .03, 3.4, None, .8)
@shot('platz', 'S24', 'leo', 'gross', 'omi')
def s27(D, t, T): w = Z('S24~bigger') - Z('S24') - .05; q = ein(t, w - .3, w); n = math.exp(-max(0, t - w) * 5) * (t > w); frei(D, 'gross'); setz(D['gross'], (1.7, -1.6, 2.7 + 8 * (1 - q)), 2.3, (.10, .05 * math.sin(T * 5), .05)); steh(D['leo'], -1.7, -1.5, .02, T, 1, 'schock' if t > w - .3 else 'froh', (0, .3), kopf=(-.05, 0, .05), aL=(1.3, .6), aR=(1.3, .6), z=-.4 * n); steh(D['omi'], -3.6, 1.6, .5, T, 2, 'froh', kopf=(0, .2, .05), aL=(1.0, .3), aR=(.2, .1)); fahrt(t, 1.9, ((1.2, -15.4, 3.8), (-.3, 0, 4.3)), ((.2, -13.4, 3.8), (-.2, 0, 4.2)), 50, -.04, 4, None, 1)
@shot('mondst', 'S25', 'mondw', *LT, 'hundw', 'leo', 'gross')
def s28(D, t, T):
    q = klemm(t / 2.8); alle_(D, T, ('schock', 'angst', 'schock', 'angst'), (-.12, 0, 0), True, ((-3.9, .2), (3.2, -.2), (-2.3, 3.2), (1.9, 2.0)), aL=(.6, .4), aR=(.6, .4)); D['mondw'].location = (.5, 32, lerp(34, 23.0, q * q)); [setattr(D[k].w, 'rotation_euler', (0, 0, D[k].w.rotation_euler[2])) for k in LT]; steh(D['leo'], 0, -2.6, .04, T, 1, 'schock', kopf=(0, 0, 0), aL=(.7, .6), aR=(3.0, .02)); frei(D, 'gross'); setz(D['gross'], (-1.35, -2.75, 6.1), 1.5, (-.15, -.12 + .04 * math.sin(T * 6), 0)); D['hund'].pose(1.6, -3.0, 0, -.2, T, 0, (-.1, 0, 0), sitz=1, wedel=.1); fahrt(t, 2.8, ((.6, -12.6, 2.6), (0, 0, 4.4)), ((.0, -15.2, 2.0), (0, 0, 6.6)), 56, .04, None, None, 1.2)
start(1.5)
