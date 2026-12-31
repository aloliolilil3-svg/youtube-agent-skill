"""Welt für „You Said YOU TOO to the Waiter“ (586, Quatsch-Story): Restaurant (r), Wohnzimmer (w), Flugzeug-Kabine (f)."""
import sys, os, random as _r; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.vulkanwelt import *; import filme.vulkanwelt as vw
from filme.lichtwelt import kapitaen
from filme.winkwelt import Konfetti, pommes, fritte
from filme.dominowelt import gebacken
metall_ = vw.metall_; ORTE.clear()
HAUTK = '#dba888'
def _bart(F):
    N = Netz('schnauz'); w = stoff('schnauzst', '#2a1a14', '#4a3024', rau=.8, skala=6, menge=.8, beule=.8, bskala=16); [N.add(rohr([(0, -.60, .435), (v * .13, -.63, .425), (v * .27, -.62, .39), (v * .38, -.61, .42), (v * .42, -.60, .50)], [.045, .062, .045, .03, .012], 12), w) for v in (-1, 1)]; N.fertig(F.kopf, winkel=60)
def kellner(schlaf=False):
    F = figur('kellners' if schlaf else 'kellner', HAUTK, ('zurueck', '#2a1a14', None), dict(iris='#4a6a3a', brauen=1.5), '#8ab4e8' if schlaf else '#1e1c26', '#f4f8ff', '#8ab4e8' if schlaf else '#1e1c26', 1.04, 91); _bart(F); N = Netz('extra')
    if schlaf:
        s = lack_('#ffffff', .8); [N.add(kugel(.13, .04, .13, 12), s, (x, -.53, z)) for x, z in ((-.78, .35), (.78, .35), (-.80, .95), (.80, .95), (-.78, 1.55), (.78, 1.55))]; N.fertig(F.rumpf); N = Netz('zipfel'); b = tuchst('#5a86d0'); N.add(rohr([(0, .05, .80), (.05, .10, 1.32), (.35, .15, 1.62), (.85, .15, 1.60), (1.15, .1, 1.15)], [1.06, .86, .50, .26, .10], 26), b); N.add(rohr([(1.02 * math.cos(a), .05 + 1.02 * math.sin(a), .84) for a in np.linspace(0, TAU, 40)[:-1]], .13, 10, False), tuchst('#ffffff')); N.add(kugel(.22, .22, .22, 16), tuchst('#ffffff'), (1.18, .1, 1.0)); N.fertig(F.kopf, winkel=60)
    else:
        r = lack_('#c0283a'); [N.add(kugel(.22, .08, .15, 16), r, (v * .20, -.58, 1.72)) for v in (-1, 1)]; N.add(kugel(.08, .09, .08, 12), r, (0, -.62, 1.72)); N.fertig(F.rumpf, winkel=60)
    return F
def mama(): return figur('mama86', '#c99a72', ('bob', '#4a2a1a', None), dict(iris='#4a3020', wimpern=1, brauen=1.2), '#d86a8a', '#fff4e4', '#5a4a7a', .95, 92)
def schuerze(F, name='schuerze'):
    """weiße Kellner-Schürze vorn auf dem Rumpf"""
    P = punkt(name, F.rumpf); N = Netz(name); w = tuchst('#fbf8f0'); N.k(w, 1.45, .10, 1.25, 0, -.57, .98, .05); N.k(w, 2.02, .10, 1.75, 0, -.62, -.48, .05); N.k(w, 2.10, 1.14, .18, 0, 0, .34, .05); [N.add(rohr([(v * .62, -.57, 1.55), (v * .62, -.45, 1.98), (v * .60, 0, 2.06), (v * .55, .5, 1.9)], .06, 8), w) for v in (-1, 1)]; N.k(lack_('#c0283a'), .62, .04, .42, .30, -.69, -.10, .03); N.fertig(P, winkel=50); return P
def tablett(): P = punkt('tablett'); N = Netz('tablett'); N.add(dreh([(0, 0), (1.35, 0), (1.50, .14), (1.44, .16), (1.30, .06), (0, .06)], 40), stoff('silber86', '#dfe4ea', rau=.22, metall=.5, licht=.05)); N.fertig(P, winkel=60); return P
def suppe(): P = punkt('suppe'); N = Netz('suppe'); w = lack_('#ffffff', .2); N.add(dreh([(0, 0), (.45, 0), (.80, .25), (1.0, .55), (.93, .55), (.72, .30), (0, .22)], 34), w); N.add(dreh([(0, .42), (.86, .42)], 34), stoff('suppe86', '#e8742a', rau=.15, lack=1)); N.add(dreh([(0, -.06), (1.25, -.02), (1.30, .04), (0, .02)], 34), w); [N.add(kugel(.10, .10, .05, 10), lack_('#4aa03a'), (.3 * math.cos(a), .3 * math.sin(a), .44)) for a in (0, 2, 4)]; N.fertig(P, winkel=60); return P
def pfannkuchen():
    P = punkt('pfann'); N = Netz('pfann'); N.add(dreh([(0, 0), (1.15, 0), (1.30, .12), (0, .06)], 34), lack_('#ffffff', .2)); c = stoff('pfannk', '#e8b060', '#b8742a', rau=.7, skala=2, menge=.7, beule=.3, bskala=9); R = _r.Random(3); [N.add(kugel(.92, .92, .13, 28), c, (R.uniform(-.07, .07), R.uniform(-.07, .07), .18 + .20 * i)) for i in range(7)]; N.add(rohr([(.5 * math.cos(a) * (1 + .5 * math.sin(3 * a)), .5 * math.sin(a) * (1 + .5 * math.sin(3 * a)), 1.54) for a in np.linspace(0, TAU, 30)[:-1]], .10, 8, False), stoff('sirup', '#8a3a10', rau=.1, lack=1)); N.k(lack_('#ffe680'), .34, .34, .20, 0, 0, 1.68, .05); N.fertig(P, winkel=60); return P
def goldloeffel():
    P = punkt('goldl'); N = Netz('goldl'); g = stoff('gold86', '#ffcf3a', '#e8a020', rau=.2, metall=.5, licht=.10); N.add(kugel(.62, .24, .85, 30), g, (0, 0, 2.9)); N.add(kugel(.44, .12, .62, 24), stoff('gold86b', '#d8921a', rau=.25, metall=.4), (0, -.17, 2.95)); N.add(rohr([(0, 0, .5), (0, .08, 1.4), (0, 0, 2.2)], [.16, .11, .14], 14), g); N.add(dreh([(0, 0), (.62, 0), (.62, .35), (.34, .5), (.2, .62), (0, .62)], 30), lack_('#3a2a5a')); N.k(g, .7, .06, .16, 0, -.62, .18, .02); N.fertig(P, winkel=60); return P
def teller(): P = punkt('teller'); N = Netz('teller'); N.add(dreh([(0, 0), (.9, 0), (1.15, .14), (1.10, .16), (.85, .05), (0, .05)], 34), lack_('#ffffff', .2)); N.add(kugel(.42, .30, .20, 20), stoff('schnitzel', '#c8843a', '#8a5420', rau=.8, skala=4, menge=.7, beule=.6, bskala=14), (-.2, 0, .18)); [N.add(kugel(.17, .17, .17, 12), lack_('#4aa03a'), (.45 + .15 * math.cos(a), .3 * math.sin(a), .18)) for a in (0, 2, 4)]; N.fertig(P, winkel=60); return P
def stuhl(c='#a8442a'):
    P = punkt('stuhl'); N = Netz('stuhl'); h = holz(c); N.k(h, 2.5, 2.2, .25, 0, 0, 1.75, .06); [N.k(h, .24, .24, 1.8, x, y, .9, .04) for x in (-1.1, 1.1) for y in (-.95, .95)]; [N.k(h, .24, .20, 3.0, x, 1.0, 3.2, .04) for x in (-1.1, 1.1)]; [N.k(h, 2.2, .16, .40, 0, 1.0, z, .04) for z in (2.8, 3.6, 4.4)]; N.fertig(P); P.location = (0, 0, -900); return P
def tisch(l=3.6):
    P = punkt('tisch'); N = Netz('tisch'); t = tuchst('#fbf6ea'); N.k(t, l, 2.6, .14, 0, 0, 2.62, .04); N.k(t, l + .06, 2.66, .9, 0, 0, 2.20, .06); N.k(tuchst('#c0283a'), l * .55, 2.70, .06, 0, 0, 2.70, .02); [N.k(holz('#6a3a20'), .28, .28, 2.0, x, y, 1.0, .04) for x in (-l * .4, l * .4) for y in (-.9, .9)]; N.fertig(P); return P
def sitz(F, x, y, d=0.0, au='neutral', blick=(0, 0), zu_=0.0, **k): k.setdefault('aL', (.55, .10)); k.setdefault('aR', (.55, .10)); F.pose(x, y, dreh=d, hoch=k.pop('hoch', -.35), bL=1.35, bR=1.35, **k); F.gesichtsbild(au, blick, zu_)
def leute86(au='neutral', namen='a'):
    """gebackene sitzende Gäste zum Klonen"""
    B = []
    for i in range(4): G = gast(i); sitz(G, 0, 0, 0, au, (0, 0), kopf=(0, .12 * (-1) ** i, .04)); o = gebacken(G); o.location = (0, 0, -900); G.pose(0, 0, z=-900); B.append(o)
    return B
def lampen(X, z=11.5, c='#ffd890', watt=700):
    for x, y in X: N = Netz('haenge'); N.add(walze(.04, 10, 8), lack_('#3a2a20'), (x, y, z + 6)); N.add(dreh([(0, 1.1), (.3, 1.05), (1.35, .1), (1.30, 0), (.25, .95), (0, 1.0)], 34), lack_('#c0283a'), (x, y, z)); N.add(kugel(.34, .34, .34, 18), leuchte('gluehb', c, 5), (x, y, z + .30)); N.fertig(gewicht=False, winkel=60).visible_shadow = False
def restaurant():
    D = hell('innen', 2.9, 3.6, 1.9); dielen(-16, 16, -18, 14, '#b0683a', .8); wa = putz('#2a7a6a'); N = Netz('wand'); N.k(wa, 34, 1, 30, 0, 13, 15, .02); seiten(wa, 16, 34, 30); ho = holz('#6a3a20'); N.k(ho, 34, .3, 3.6, 0, 12.4, 1.8, .05); N.k(gold(), 34, .12, .14, 0, 12.2, 3.7, .02)
    for x, c in ((-9.5, '#ffb84a'), (-3.2, '#ff8a5a'), (3.2, '#5ac0d8')): N.k(gold(), 4.0, .2, 5.0, x, 12.3, 8.4, .05); N.k(stoff('bild' + c, c, klar(c, .6), rau=.6, skala=.6, menge=.8, licht=.08), 3.5, .24, 4.5, x, 12.25, 8.4, .02)
    N.k(ho, 5.2, .3, 9.4, 10.2, 12.3, 4.7, .05); N.k(lack_('#f4ead4', .4), 4.4, .34, 8.6, 10.2, 12.25, 4.5, .05); N.add(walze(.85, .4, 30), gold(), (10.2, 12.15, 6.4), (PI / 2, 0, 0)); N.add(walze(.70, .46, 30), leuchte('bullauge', '#ffe9b0', 1.6), (10.2, 12.12, 6.4), (PI / 2, 0, 0)); N.fertig(winkel=50); schild('KITCHEN', (10.2, 12.0, 10.4), gr=.62, ca='#c0283a'); lampen(((-8, 5), (0, 4), (8, 5), (-8, -4), (8, -4)))
    S1, S2, T1 = stuhl(), stuhl('#6a3a20'), tisch(); T1.location = (0, 0, -900); B = leute86(); R = _r.Random(4); n = 0
    for x, y in ((-9.6, 7.4), (0.4, 8.6), (9.0, 6.4), (-10.2, 0.6), (10.2, -.8)):
        q = klon(T1); q.location = (x, y, 0)
        for v in (-1, 1): d = v * 1.05; s = klon(S1); s.location = (x + v * 2.7, y + .3, 0); s.rotation_euler = (0, 0, -d); g = klon(B[n % 4]); g.location = (x + v * 2.6, y + .1, 0); g.rotation_euler = (0, 0, -d); n += 1
    HT = punkt('haupt'); t = klon(T1, HT); t.location = (0, 0, 0); [(setattr(s, 'location', (v * 2.75, 1.5, 0)), setattr(s, 'rotation_euler', (0, 0, -v * .5))) for v in (-1, 1) for s in [klon(S2, HT)]]; D['haupt'] = HT
    D['bo'] = bo(); D['kell'] = kellner(); D['schk'] = schuerze(D['kell'], 'schk'); D['schb'] = schuerze(D['bo'], 'schb'); P, Q, E1 = pommes('pommes'); D.update(pom=P, pomq=Q, pome=E1, frit=fritte(), tab=tablett(), sup=suppe(), gold=goldloeffel(), konf=Konfetti(80), tell=teller()); D['dampf'] = Wolke(9, '#ffffff', 5); D['g0'] = gast(0); D['g2'] = gast(2); D['kritik'] = aukt()
    BU = punkt('buehne'); N = Netz('buehne'); N.add(walze(4.4, .6, 50), lack_('#c0283a'), (0, 0, .3)); N.add(walze(4.45, .10, 50), gold(), (0, 0, .58)); vo = tuchst('#5a2a8a'); [N.add(walze(.62, 14, 16), vo, (-8.4 + 1.05 * i, 3.4 + .25 * (i % 2), 7)) for i in range(17)]; N.fertig(BU, winkel=50); D['buehne'] = BU; U = punkt('uhr'); N = Netz('uhr'); N.add(walze(1.5, .24, 44), gold(), (0, 0, 0), (PI / 2, 0, 0)); N.add(walze(1.32, .28, 44), lack_('#fffaf0'), (0, 0, 0), (PI / 2, 0, 0)); [N.k(lack_('#2a2430'), .10, .05, .26, 1.10 * math.sin(a), -.16, 1.10 * math.cos(a), .01, (0, a, 0)) for a in np.linspace(0, TAU, 13)[:-1]]; N.fertig(U, winkel=50); D['uhr'] = U
    for k_, l, b in (('zg', .95, .09), ('zk', .62, .13)): Z_ = punkt(k_, U, (0, -.20, 0)); N = Netz(k_); N.k(lack_('#2a2430'), b, .05, l, 0, 0, l / 2, .01); N.fertig(Z_); D[k_] = Z_
    return ende(D, ('haupt', 'bo', 'kell', 'schk', 'schb', 'pom', 'pomq', 'pome', 'frit', 'tab', 'sup', 'gold', 'konf', 'tell', 'dampf', 'g0', 'g2', 'kritik', 'buehne', 'uhr'))
def wohnung86():
    D = hell('innen', 2.9, 3.6, 1.9); dielen(-14, 14, -18, 12, '#c08a54', .8); wa = putz('#e8b45a'); N = Netz('wand'); N.k(wa, 30, 1, 26, 0, 9, 13, .02); seiten(wa, 13, 34, 26); N.k(lack_('#fffaf0'), 30, .2, .9, 0, 8.4, .45, .03); N.k(lack_('#fffaf0'), 6.2, .3, 6.4, 6.6, 8.4, 8.2, .06); N.k(leuchte('fenster86', '#8ac8f0', .9), 5.6, .34, 5.8, 6.6, 8.35, 8.2, .02); [N.k(lack_('#fffaf0'), w, .4, h, 6.6, 8.3, 8.2, .02) for w, h in ((.2, 5.8), (5.6, .2))]; N.k(tuchst('#4a8ab0'), 13, 8, .10, 0, -1.4, .05, .04); N.k(tuchst('#f4ead4'), 11.8, 6.8, .12, 0, -1.4, .06, .04)
    for x, z, c in ((-8.6, 9.6, '#d8506a'), (-5.2, 8.6, '#4aa08a')): N.k(holz('#6a3a20'), 2.6, .2, 3.2, x, 8.4, z, .05); N.k(stoff('b86' + c, c, klar(c, .6), rau=.6, skala=1, menge=.8), 2.1, .26, 2.7, x, 8.36, z, .02)
    N.add(dreh([(0, 0), (.8, 0), (1.0, 1.5), (0, 1.5)], 26), lack_('#d8623a'), (-10.6, 5.6, 0)); R = _r.Random(3); [N.add(kugel(.42, .16, 1.3, 14), lack_('#3a8a4a'), (-10.6 + .9 * math.cos(a), 5.6 + .7 * math.sin(a), 2.9 + .5 * R.random()), (.5 * math.sin(a), .5 * math.cos(a), a)) for a in np.linspace(0, TAU, 12)[:-1]]; N.fertig(winkel=50); so = sofa('#3a9a8a'); so.location = (0, 3.6, 0); D['sofa'] = so
    FE = punkt('fern'); N = Netz('fern'); N.k(lack_('#2a2430'), .5, .24, .9, 0, 0, 0, .06); [N.k(lack_('#e84a4a' if i == 0 else '#c8ccd4'), .10, .05, .08, .13 * (-1) ** i, -.13, .30 - .16 * i, .01) for i in range(4)]; N.fertig(FE); D['fern'] = FE; D['bo'] = bo(); D['schb'] = schuerze(D['bo'], 'schb'); D['kells'] = kellner(True); D['mama'] = mama(); D['pfann'] = pfannkuchen(); D['tell'] = teller(); D['dampf'] = Wolke(7, '#ffffff', 5); KO = punkt('koffer'); N = Netz('koffer'); r = lack_('#e07a2a', .4); N.k(r, 2.2, 1.0, 2.8, 0, 0, 1.6, .22); [N.k(lack_('#a84a14'), .14, 1.06, 2.5, x, 0, 1.6, .03) for x in (-.6, 0, .6)]; N.add(rohr([(-.5, 0, 3.0), (-.5, 0, 4.0), (.5, 0, 4.0), (.5, 0, 3.0)], .07, 8), metall_()); N.fertig(KO, winkel=50); D['koffer'] = KO
    return ende(D, ('sofa', 'fern', 'bo', 'schb', 'kells', 'mama', 'pfann', 'tell', 'dampf', 'koffer'))
SX = (-6.4, -3.2, 3.2, 6.4)
def flugzeug():
    """Kabine: alle schauen nach −Y, Tür zum Piloten bei y = −16"""
    D = hell('innen', 4.6, 3.4, 2.4); N = Netz('kab'); w = lack_('#f2efe8', .5); N.k(stoff('teppich86', '#3a5a9a', '#2a4680', rau=1, beule=.2, bskala=40), 20, 60, .2, 0, 10, -.1, .02); L_ = leuchte('kabl', '#fff0d0', 1.8)
    for v in (-1, 1): N.k(w, .5, 60, 9.0, v * 8.8, 10, 4.5, .05); N.k(lack_('#e0dcd0', .5), 3.6, 60, 1.9, v * 7.0, 10, 9.6, .4); N.k(L_, .3, 60, .12, v * 5.2, 10, 8.75, .02); [(N.k(lack_('#fffaf0'), .3, 2.0, 2.7, v * 8.5, y, 5.4, .5), N.k(leuchte('himmelf', '#8ad0ff', 1.6), .34, 1.5, 2.2, v * 8.42, y, 5.4, .35)) for y in np.arange(-12.9, 38, 4.4)]
    N.k(w, 20, 60, .4, 0, 10, 11.6, .05); N.k(lack_('#ffd9a0', .5), 20, .4, 13, 0, 29, 6, .05); N.fertig(winkel=50).visible_shadow = False; VO = punkt('vorne'); N = Netz('vorne'); N.k(w, 6.2, .5, 12, -5.4, -17, 6, .05); N.k(w, 6.2, .5, 12, 5.4, -17, 6, .05); N.k(w, 5, .5, 4.0, 0, -17, 9.8, .05); N.fertig(VO, winkel=50); D['vorne'] = VO; TU = punkt('cockpit', None, (-2.3, -17, 0)); N = Netz('cockpit'); N.k(lack_('#c8ccd4', .4), 4.6, .3, 7.8, 2.3, 0, 3.9, .08); N.k(gold(), .2, .7, .5, 4.1, 0, 3.7, .04); N.fertig(TU, winkel=50); s_ = schrift('PILOT', .62, lack_('#2a3a6a'), (2.3, .22, 5.9), (PI / 2, 0, PI), .03, font='fett', eltern=TU); D['cockpit'] = TU
    ST = punkt('sitz'); N = Netz('sitz'); t = tuchst('#3a6ab8'); d = tuchst('#2a4e90'); N.k(t, 2.7, 2.3, .7, 0, 0, 1.45, .22); N.k(t, 2.7, .7, 2.9, 0, 1.15, 2.5, .28); N.k(lack_('#fffaf0', .8), 2.0, .76, .7, 0, 1.12, 3.65, .12); [N.k(d, .32, 2.2, .35, v * 1.42, 0, 2.55, .10) for v in (-1, 1)]; N.k(d, 2.4, 1.6, 1.1, 0, .2, .6, .1); N.fertig(ST, winkel=50); ST.location = (0, 0, -900); B, B2 = leute86(), leute86('redet'); PA, PB = punkt('passa'), punkt('passb'); n = 0
    for r in range(8):
        for i, x in enumerate(SX):
            q = klon(ST); q.location = (x, 4.4 * r - 8, .32 * r)
            if r == 0 and i < 2: continue
            for P, BB in ((PA, B), (PB, B2)): g = klon(BB[(n * 3 + r) % 4], P); g.location = (x, 4.4 * r - 8.2, .32 * r)
            n += 1
    D['passa'], D['passb'] = PA, PB; D['bo'] = bo(); D['pilot'] = kapitaen(); P, Q, E1 = pommes('pommes'); D.update(pom=P, pomq=Q, pome=E1, frit=fritte()); LS = punkt('laut'); N = Netz('laut'); N.k(lack_('#e0dcd0'), 2.6, .3, 1.7, 0, 0, 0, .15); [N.add(walze(.07, .34, 10), lack_('#3a3a44'), (x, -.02, z), (PI / 2, 0, 0)) for x in np.linspace(-.9, .9, 8) for z in np.linspace(-.5, .5, 5)]; N.fertig(LS, winkel=50); D['laut'] = LS; TI = punkt('klapp'); N = Netz('klapp'); N.k(lack_('#d8d4c8'), 2.5, 1.5, .12, 0, 0, 0, .05); N.fertig(TI); D['klapp'] = TI
    return ende(D, ('vorne', 'cockpit', 'passa', 'passb', 'bo', 'pilot', 'pom', 'pomq', 'pome', 'frit', 'laut', 'klapp'))
ORTE.update(r=restaurant, w=wohnung86, f=flugzeug)
