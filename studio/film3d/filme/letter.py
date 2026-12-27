"""My Letter From the Future Is EMPTY! – Aufruf: python letter.py ZEITEN.json ZIELORDNER [--bogen 0.1,1.2,…] [--teil name,name]"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from kern import *; from figur import Figur; from natur import *; from bauten import *; from sachen import *; from spiel import *; from film import Einst, Zeit, rechne_film
Z = Zeit(sys.argv[1]); E = []
def shot(ort, von, *an, start=None):
    def w(f):
        def st(D): nur(D['dinge'], *[D[a] for a in an]); (start(D) if start else None)
        E.append(Einst(f.__name__, Z(von) if isinstance(von, str) else von, ort, f, st)); return f
    return w
# ------------------------------------------------ Besetzung
def held(gr=.86): return Figur('timo', '#f4cda6', ('wuschel', '#3a2a22'), dict(iris='#2f6a4a', gross=True), dict(art='pulli', c='#1f8a86', motiv='stern', mc='#ffcf33'), dict(c='#7a5a34', art='stoff'), dict(c='#e8432e', sohle='#ffffff'), extra=[('brille', '#e87a2a')], gr=gr, saat=4)
def held_alt(): return Figur('timoalt', '#eec39c', ('wuschel', '#ece8e0'), dict(iris='#2f6a4a', alt=True, braue='#cfc8bc'), dict(art='pulli', c='#1f8a86', motiv='stern', mc='#ffcf33'), dict(c='#7a5a34', art='stoff'), dict(c='#e8432e', sohle='#ffffff'), extra=[('brille', '#e87a2a')], saat=4)
def bruder(): return Figur('ben', '#f4cda6', ('scheitel', '#e0b050'), dict(iris='#2a5a9a'), dict(art='shirt', c='#f0ece2', motiv='blitz', mc='#e83a2a', aermel='kurz'), dict(c='#2a3e78'), dict(c='#2a2a30', sohle='#ffffff'), extra=[('kappe', '#e03a2a')], gr=1.0, saat=6)
def bruder_alt(): return Figur('benalt', '#eec39c', ('scheitel', '#e8e4dc'), dict(iris='#2a5a9a', alt=True, braue='#d8d2c6'), dict(art='shirt', c='#f0ece2', motiv='blitz', mc='#e83a2a', aermel='kurz'), dict(c='#2a3e78'), dict(c='#2a2a30', sohle='#ffffff'), extra=[('kappe', '#e03a2a'), ('schnauzer', '#eeeae2')], saat=6)
def baecker(): return Figur('baecker', '#f0c09a', ('glatze', '#6a4a30'), dict(iris='#4a3020', alt=True, braue='#6a4228'), dict(art='hemd', c='#6fa6d8'), dict(c='#4a4a54', art='stoff'), dict(c='#5a3a24', art='leder', sohle='#2a1c14', senkel='#d8c8a8'), extra=[('schnauzer', '#7a4c2a'), ('schuerze', '#fbf6ea')], gr=1.06)
def lehrerin(): return Figur('lehrerin', '#c98a5e', ('dutt', '#2a1c1a'), dict(iris='#3a2418', wimpern=True), dict(art='weste', c='#8a2f5a', c2='#fbf4e6'), dict(c='#2e2a3e', art='stoff'), dict(c='#3a2a3a', art='leder', sohle='#1a1418', senkel='#8a6a8a'), extra=[('brille', '#c03a3a')], saat=5)
def oma(): return Figur('oma', '#f2c8a6', ('dutt', '#e6e2de'), dict(iris='#4a7ab0', alt=True, wimpern=True, blush=.5, braue='#c8c0b8'), dict(art='kleid', c='#7a4aa8', c2='#f6efe4'), dict(c='#ffffff'), dict(c='#5a3a7a', sohle='#2a1c34'), extra=[('brille', '#d8a030'), 'kette'], gr=.94, saat=7)
def mia(alt=False): return Figur('mia' + str(alt), '#e8b08a', ('zoepfe', '#e6e2de' if alt else '#c8501e'), dict(iris='#5a8a3a', alt=alt, sommer=not alt, wimpern=True, **(dict(braue='#cfc8bc') if alt else {})), dict(art='latz', c='#f6c63a', c2='#3a6ad0'), dict(c='#3a6ad0'), dict(c='#f0f0ec', sohle='#ffffff'), gr=.98 if alt else .84, saat=8)
def opa(): return Figur('opa', '#e6b48e', ('kurz', '#b8b4ac'), dict(iris='#3a3a3a', alt=True, braue='#a8a49c'), dict(art='jacke', c='#4a6a3a'), dict(c='#5a4a3a', art='stoff'), dict(c='#3a2618', art='leder', sohle='#1a120c', senkel='#c8a060'), extra=[('schal', '#c8482e')], saat=9)
# ------------------------------------------------ Briefe
DE_ = os.environ.get('SPR') == 'de'; SP_ = '_de' if DE_ else ''; L = lambda en, de: de if DE_ else en  # Texte im Bild: englisch oder deutsch (SPR=de)
P0 = lambda: papierbild('leer', (), '#fbf5e4')
def zettel(eltern, bild_, pos=(0, -1.72, 2.55), rot=(0, 0, 0), b=1.95, h=2.5, licht=.07, rueck='#efe5c8'): p = punkt('zettel', eltern, pos); p.rotation_euler = rot; B = Brief('brief_' + os.path.basename(bild_)[:-4], bild_, b, h, p, licht, rueck); B.w = p; return B
def halt(neig=.0): return dict(aL=(1.42 + neig, -.17), aR=(1.42 + neig, -.17))
# ------------------------------------------------ Orte
def platz():
    himmel('tag', .85); sonne(4.6, von=(-7, -9, 9.5)); pflaster(-15, 15, -10, 11.5)
    haus(-7.6, 11, 9.0, 7, 5.2, 3.6, '#e9b65c', '#a84a2c', fensterl=[(-2.5, 2.0, 2.6, 2.2)], tuerx=2.4, schild='BAKERY', markise='#1f7a5a'); haus(8.4, 11.2, 9.0, 7, 5.4, 3.6, '#c8573e', '#4a4450', tuerx=0, tuerc='#1f4a7a', fensterl=[(-2.9, 2.8, 1.7, 2.2), (2.9, 2.8, 1.7, 2.2)], schild='SCHOOL', schildc='#1d3470'); haus(-17, 9, 8, 7, 5.0, 3.4, '#8ab0a0', '#7a3a2c', dreh=.5, tuerx=1.6, tuerc='#c87a2a', fensterl=[(-1.6, 2.8, 1.8, 2.2)], laden='#2a5a7a'); haus(18, 9, 8, 7, 5.0, 3.4, '#d9a0a8', '#5a3a4a', dreh=-.5, tuerx=-1.6, tuerc='#3a6a4a', fensterl=[(1.6, 2.8, 1.8, 2.2)], laden='#fff2e0')
    briefkasten(.2, 9.0, 8.4); baum(-2.6, 15, 12, 3, blaetter=9000, bl=.4); baum(3.2, 15.5, 11, 5, blaetter=9000, bl=.4, laub='#7aa032'); laterne(3.6, 5.6); laterne(-3.4, 5.6); topf(5.6, 7.3, .6, bl='#e83a5a'); topf(-2.6, 7.4, .55, bl='#ffd23a', saat=8)
    D = dict(held=held(), ben=bruder(), baecker=baecker(), lehrerin=lehrerin(), oma=oma(), mia=mia(), miaalt=mia(True), benalt=bruder_alt(), opa=opa(), alt=held_alt())
    D['brief'] = zettel(D['held'].w, P0()); D['brief2'] = zettel(D['ben'].w, papierbild('duck' + SP_, L(('DUCK.',), ('DUCK', 'DICH!')), gr=L(300, 270))); D['ball'] = ball(.62); D['ball']['beweglich'] = 1
    D['torte'] = torte(D['baecker'].w, (0, -1.9, 1.95), 1.15); D['tisch'] = tisch(0, -1.6, 2.1); K = []; R = _r.Random(5)
    for i, c in enumerate(['#f3a6b8', '#8ad0c0', '#f6d060', '#c8a0e0', '#f0885a', '#9ac858', '#f3a6b8']): t = torte(None, (0, 0, 0), .8, c, 2, i, 'kt'); K.append(t)
    D['kuchen'] = K; D['umschlaege'] = [umschlag('u%d' % i) for i in range(14)]
    for u in D['umschlaege']: u['beweglich'] = 1
    D['blaetter'] = []
    for i in range(26): p = punkt('hb'); Brief('hb%d' % i, papierbild('mathe%d' % (i % 3), (('7 x 8 = ?', '9 + 13 = ?', '12 x 4 = ?'), ('HOMEWORK', 'page 1 - 99'), ('spell:', 'rhythm', 'necessary'))[i % 3], '#ffffff', linien=True, gr=130), .95, 1.25, p); D['blaetter'].append(p)
    D['umpaket'] = punkt('um'); D['dinge'] = [D[k] for k in ('held', 'ben', 'baecker', 'lehrerin', 'oma', 'mia', 'miaalt', 'benalt', 'opa', 'alt', 'brief', 'brief2', 'ball', 'torte', 'tisch')] + K + D['umschlaege'] + D['blaetter']; return D
import random as _r
ALLE = (('baecker', -3.6, 4.2), ('mia', -1.9, 2.9), ('lehrerin', 2.0, 3.4), ('opa', 4.3, 4.6), ('ben', .3, 4.4), ('oma', -5.6, 5.4))
@shot('platz', 0.0, 'held', 'brief', 'oma', 'baecker')
def s01a(D, t, T):
    k = .5 + .5 * math.sin(T * 26); steh(D['held'], 0, 0, .0, T, 0, 'schock', blinz=False, kopf=(-.05, .05 * math.sin(T * 9), 0), rumpf=(-.06, 0, 0), **halt(.12 + .03 * k)); D['brief'].w.location = (0, -1.95, 2.35 + .03 * k); D['brief'].w.rotation_euler = (-.14, .03 * math.sin(T * 11), 0); steh(D['baecker'], 3.6, 4.6, -.5, T, 2, 'schock'); steh(D['oma'], -3.6, 4.8, .5, T, 3, 'neutral')
    fahrt(t, 1.15, ((-1.3, -10.0, 1.7), (0, 0, 3.1)), ((.12, -5.5, 2.95), (0, 0, 3.4)), 50, .05, 1.8, (0, -.6, 4), 1.2, wucht=5)
@shot('platz', 'S01~is', 'held', 'brief', 'oma', 'baecker', 'mia', 'opa', 'lehrerin')
def s01b(D, t, T):
    steh(D['held'], 0, 0, PI, T, 0, 'schock', **halt(.05)); augen(D['held']); zeig(D['brief'].w, True); D['brief'].w.location = (0, -1.75, 2.95); D['brief'].w.rotation_euler = (-.12, 0, PI)
    for i, (n, x, y) in enumerate((('baecker', -2.3, 4.6), ('mia', -.55, 3.7), ('lehrerin', 1.5, 4.6), ('opa', 3.6, 5.4), ('oma', -4.6, 5.9))): v = plopp(t, .04 + .05 * i, .3); steh(D[n], x, y + .5 * (1 - v), -x * .10, T, i, 'schock' if n != 'oma' else 'neutral', rumpf=(.22 * v, 0, 0), kopf=(.10 * v, 0, 0), blinz=False)
    fahrt(t, 1.0, ((.25, -2.0, 4.5), (.05, 2.6, 3.45)), ((.05, -1.45, 4.5), (.0, 2.6, 3.5)), 58, -.03, 2.4, (0, 1.7, 3), 1.2)
@shot('platz', 'S02', 'mia', 'opa', 'ben', *())
def s02a(D, t, T):
    for i, u in enumerate(D['umschlaege']):
        zeig(u, True); q = (t * .9 + i * .115) % 1.6; x = .2 + (i % 5 - 2) * 1.5 * q; y = 6.9 - 6.0 * q; z = 6.35 + 3.2 * q - 4.3 * q * q; u.location = (x, y, max(.1, z)); u.rotation_euler = (q * 5 + i, q * 3, q * 4 + i); u.scale = (1.15,) * 3
    steh(D['mia'], -1.9, 3.2, PI - .3, T, 1, 'froh', aL=(2.6 + .2 * math.sin(T * 8), .1), aR=(2.6 - .2 * math.sin(T * 8), .1), hoch=.35 * abs(math.sin(T * 6)), kopf=(-.35, 0, 0)); steh(D['opa'], 3.6, 4.6, PI + .35, T, 2, 'froh', aL=(2.3, .15), kopf=(-.3, 0, 0)); steh(D['ben'], 1.9, 2.4, PI + .2, T, 3, 'froh', kopf=(-.3, 0, 0), aR=(2.5, .1))
    fahrt(t, 1.8, ((-1.0, -5.6, 1.6), (.2, 8, 4.9)), ((.6, -4.4, 1.5), (.2, 8, 5.2)), 58, .03, 4, (0, 5, 4))
@shot('platz', 'S02~gets', 'mia')
def s02b(D, t, T):
    u = D['umschlaege'][0]; zeig(u, True); f = plopp(t, -.05, .35); steh(D['mia'], 0, 0, .15, T, 1, 'staunt', (0, -.6), kopf=(.10, 0, .06), **halt(.05)); u.location = (.1, -1.85 * .84 - .15, 2.35 + 3.0 * (1 - f)); u.rotation_euler = (-.2, .1 * math.sin(t * 6), .1); u.scale = (1.55,) * 3
    fahrt(t, 1.2, ((.8, -5.6, 3.2), (.05, 0, 2.95)), ((.3, -4.7, 3.1), (.05, 0, 3.0)), 44, -.03, 1.2, (0, -1.6, 2.6))
@shot('platz', 'S02~from', 'mia', 'miaalt')
def s02c(D, t, T):
    v = plopp(t, .22, .3); steh(D['mia'], -1.05, -.7, -.15 + .35, T, 1, 'staunt', (.6, .2), kopf=(-.08, .3, 0), aL=(.5, .1)); steh(D['miaalt'], 1.05, .75, -.1, T, 4, 'froh', (-.4, -.2), kopf=(.10, -.2, 0), aL=(2.7, .25 + .22 * math.sin(T * 11)), aR=(.1, .1)); D['miaalt'].w.scale = (.98 * max(.02, v),) * 3
    fahrt(t, 1.6, ((0, -11.0, 3.4), (.05, 0, 2.75)), ((0, -9.4, 3.3), (.05, 0, 2.85)), 46, .02, 2.4, (0, 0, 3))
@shot('platz', 'S03', 'ben', 'brief2')
def s03a(D, t, T):
    steh(D['ben'], 0, 0, .0, T, 3, 'skeptisch' if False else 'schief', (0, -.7), kopf=(.16, 0, .08), **halt(.02)); D['brief2'].w.location = (0, -1.8, 2.45); D['brief2'].w.rotation_euler = (.15, 0, PI); fahrt(t, 1.3, ((2.0, -5.4, 3.8), (0, 0, 3.5)), ((1.4, -4.8, 3.9), (0, 0, 3.6)), 44, .03, 1.4, (0, -.6, 4.5))
@shot('platz', 'S03~said', 'ben', 'brief2')
def s03b(D, t, T):
    steh(D['ben'], 0, 0, PI, T, 3, 'schief', kopf=(.12, 0, 0), **halt(.05)); augen(D['ben']); zeig(D['brief2'].w, True); D['brief2'].w.location = (0, -1.75, 3.3); D['brief2'].w.rotation_euler = (-.12, 0, PI); fahrt(t, .9, ((.3, -2.3, 4.6), (.0, 1.75, 3.35)), ((.05, -1.6, 4.4), (.0, 1.75, 3.35)), 50, -.05, 1.8, (0, 1.75, 3.0))
@shot('platz', Z('S04') - .12, 'ben', 'ball')
def s04(D, t, T):
    tr = .42; d = ein(t, .10, .30) * (1 - ein(t, .80, 1.0)); b = D['ball']; q = (t - tr) / .42; b.location = (.25, 1.0 - 9.0 * (q), 4.75 - .5 * q * q + .1); b.rotation_euler = (t * 14, t * 5, 0); zeig(b, q > -.85); hocke(D['ben'], 0, 0, .05, d, 'schock' if t < .85 else 'froh', kopf=(.25 * d, 0, 0), aL=(.8 * d, .3 * d + .06), aR=(.8 * d, .3 * d + .06), rumpf=.25 * d)
    fahrt(t, 1.5, ((-.9, -7.2, 2.5), (0, 0, 2.9)), ((-.5, -6.6, 2.4), (0, 0, 2.8)), 50, -.05, 2.2, (0, 0, 3), 1.6)
# ------------------------------------------------ Flur des Bäckers
def flur():
    himmel('tag', .9); sonne(5.0, von=(4, 9, 8)); dielen(-7, 7, -8, 5.1, '#8a5430'); pflaster(-9, 9, 5.6, 14); haus(-1, 19, 11, 6, 5.4, 3.6, '#d9785a', '#5a4a4a', tuerx=-2.0, tuerc='#2a5a7a', fensterl=[(2.0, 2.8, 2.0, 2.2)], laden='#fff2e0'); baum(6, 15, 10, 4, blaetter=7000, bl=.42); N = Netz('wand'); w = stoff('flurwand', '#5f8f86', '#4c766e', rau=.9, skala=1.0, menge=.6, beule=.25, bskala=9); tb, th = 2.9, 5.2
    [N.k(w, 6, .4, 9, v * (tb / 2 + 3), 5.2, 4.5, 0) for v in (-1, 1)]; N.k(w, tb, .4, 9 - th, 0, 5.2, th + (9 - th) / 2, 0); [N.k(w, .4, 14, 9, v * 7, -1.5, 4.5, 0) for v in (-1, 1)]; N.k(stoff('d', '#efe8d8', rau=.95), 14, 14, .3, 0, -1.5, 9, 0); we = holz('#f2ead8'); [N.k(we, .34, .7, th + .2, v * (tb / 2 + .15), 5.15, th / 2, .05) for v in (-1, 1)]; N.k(holz('#f2ead8', 'x'), tb + .9, .75, .38, 0, 5.12, th + .2, .06); [N.k(holz('#f2ead8', 'x'), 5.4, .14, .5, v * (tb / 2 + 3.05), 4.93, .25, .03) for v in (-1, 1)]; N.fertig(None, gewicht=False)
    tp = punkt('tuer', None, (-tb / 2 + .02, 5.05, 0)); N = Netz('t'); h = holz('#a83a28', 'z', .45); hh = holz('#8a2c1e', 'z', .45); N.k(h, tb - .06, .2, th - .05, tb / 2, 0, th / 2, .03); [N.k(hh, 1.05, .28, 1.9, tb / 2 + v * .66, 0, z, .06) for v in (-1, 1) for z in (1.35, 3.75)]; [N.add(kugel(.13, .13, .13, 16), gold(), (tb - .32, v * .22, 2.5)) for v in (-1, 1)]; N.fertig(tp)
    KP = punkt('kal', None, (3.4, 4.88, 4.7)); tafelbild('kalender', 1.9, 2.3, bildstoff('kal', papierbild('kalender' + SP_, L(('TUESDAY',), ('DIENSTAG',)), '#ffffff', '#c8202a', L(205, 180), font=HIER + '/schrift/NotoSans-ExtraBold.ttf', br=900, ho=1090)), KP); flaechenlicht((-1, -6, 7.5), (0, 3, 2), 6, 1050, '#ffe8cc'); flaechenlicht((-5.5, 1, 6.5), (0, 3, 2), 3, 170, '#ffd9a8'); topf(-5.4, 4.0, .7, bl=None)
    N = Netz('teppich'); N.k(tuch('#a83a4a', 'strick'), 3.6, 3.0, .08, 0, 2.6, .04, .03); N.k(tuch('#f0d090', 'strick'), 3.2, 2.6, .09, 0, 2.6, .045, .03); N.k(tuch('#a83a4a', 'strick'), 2.7, 2.1, .1, 0, 2.6, .05, .03); N.fertig()
    D = dict(baecker=baecker(), ziege=Ziege(0, 8), tuer=tp); D['brief'] = zettel(D['baecker'].w, papierbild('tuesday' + SP_, L(('DO NOT', 'open the door', 'on TUESDAY!'), ('Mach DIENSTAG', 'bloß NICHT', 'die Tür auf!')), gr=L(165, 150))); D['fetzen'] = zettel(D['ziege'].kopf, papierbild('fetzen' + SP_, L(('DO N', 'open'), ('Mach', 'bloß')), gr=230), (0, -1.15, .35), (.5, .3, .3), 1.05, .72); D['dinge'] = [D['baecker'], D['ziege'], D['brief'], D['fetzen']]; return D
@shot('flur', 'S05', 'baecker', 'brief')
def s05a(D, t, T):
    D['tuer'].rotation_euler = (0, 0, 0); steh(D['baecker'], .2, 0, .25, T, 1, 'ernst', (0, -.6), kopf=(.14, 0, -.05), **halt(.0)); D['brief'].w.location = (0, -1.8, 2.5); D['brief'].w.rotation_euler = (.1, 0, PI); fahrt(t, 1.4, ((-1.7, -6.0, 3.9), (.2, 0, 3.7)), ((-1.2, -5.3, 4.0), (.2, 0, 3.9)), 44, .03, 1.5, (.2, -.6, 4.8))
@shot('flur', 'S05~said', 'baecker', 'brief')
def s05b(D, t, T):
    d = Z('S05~door') - Z('S05~said'); k = ein(t, d - .05, d + .35); steh(D['baecker'], .0, .2, PI, T, 1, 'ernst', kopf=(.14 * (1 - k) - .12 * k, 0, 0), **halt(-.35 * k)); augen(D['baecker']); zeig(D['brief'].w, True); D['brief'].w.location = (0, -1.75 + .2 * k, 3.2 - 1.5 * k); D['brief'].w.rotation_euler = (-.12 - .5 * k, 0, PI); fahrt(max(0, t - d + .1), .7, ((.2, -1.9, 4.7), (.0, 2.0, 3.4)), ((.1, -2.0, 4.6), (.35, 5, 3.1)), (50, 54), -.03, 2.2, (0, 2.0, 3.0) if k < .5 else (0, 5, 3))
@shot('flur', 'S06', 'baecker', 'ziege')
def s06(D, t, T):
    o = ein(t, .28, .62); D['tuer'].rotation_euler = (0, 0, 1.75 * o); steh(D['baecker'], 2.5, 2.4, PI - .5, T, 1, 'staunt', kopf=(0, .2, 0), aR=(1.25 - .3 * o, .0), aL=(.05, .1)); D['ziege'].pose(0, 7.2 - .9 * ein(t, .55, .9), 0, (0, .0, .2 * ein(t, .75, .9)), .3 * math.sin(T * 14) * ein(t, .5, .6) * (1 - ein(t, .85, .95))); fahrt(t, 1.2, ((-1.2, -6.0, 3.4), (.2, 5, 2.7)), ((-.6, -3.6, 3.2), (.1, 5, 2.6)), 48, .03, 2.5, (0, 5.5, 2.5), 1.3)
@shot('flur', 'S07', 'baecker', 'ziege', 'fetzen')
def s07(D, t, T):
    D['tuer'].rotation_euler = (0, 0, 1.75); k = math.sin(T * 13); D['ziege'].pose(-.95, 1.7, .22, (.05 * k, .12, .04 * k)); D['fetzen'].w.rotation_euler = (.5 + .12 * k, .3 + .2 * k, .3); D['fetzen'].w.location = (0, -1.12, .12 + .03 * k); steh(D['baecker'], 1.55, 2.3, -.12, T, 1, 'muede', (-.6, -.5), kopf=(.05, -.28, 0)); fahrt(t, 1.5, ((-.3, -6.4, 3.0), (.25, 1.5, 3.05)), ((-.2, -5.0, 3.1), (.1, 1.5, 3.1)), 48, -.02, 2.0, (-.5, .6, 3))
# ------------------------------------------------ wieder Platz: leerer Brief
@shot('platz', 'S08', 'held', 'brief', 'oma')
def s08(D, t, T):
    r = PI * ein(t, .45, .85); steh(D['oma'], -4.4, 6.0, .4, T, 3, 'neutral'); steh(D['held'], 0, 0, -.1, T, 0, 'traurig', (0, -.4), kopf=(.10, .08 * math.sin(t * 5), .05), **halt(.02)); D['brief'].w.location = (0, -1.8, 2.45); D['brief'].w.rotation_euler = (.05, 0, r); fahrt(t, 1.7, ((-1.6, -5.4, 3.1), (0, 0, 3.0)), ((-.9, -4.7, 3.2), (0, 0, 3.15)), 46, -.03, 1.4, (0, -.8, 3.4))
@shot('platz', 'S09', 'held', 'brief')
def s09(D, t, T):
    steh(D['held'], 0, 0, 0, T, 0, 'angst', (0, -.5 + .5 * ein(t, .5, .8)), kopf=(.08 - .12 * ein(t, .5, 1), 0, .03), **halt(.0)); D['brief'].w.location = (0, -1.75, 2.0); D['brief'].w.rotation_euler = (-.35, 0, 0); fahrt(t, 1.9, ((.0, -4.4, 4.2), (0, 0, 3.75)), ((.0, -2.85, 4.1), (0, 0, 3.85)), 42, 0, 1.1, (0, -.55, 3.9), .8, weich=False)
@shot('platz', 'S10', 'held', 'alt')
def s10(D, t, T):
    a = Z('S10~no') - Z('S10'); v = 1 - ein(t, a, a + .16); k = ein(t, a + .1, a + .4); steh(D['held'], -.95, -.5, .1 + .35 * k, T, 0, 'traurig' if t > a else 'staunt', (.6, -.1 if t > a else .3), kopf=(.02, .35, .03)); steh(D['alt'], 1.25, .6, -.1, T, 4, 'laecheln', (-.4, 0), aL=(.1, .1)); D['alt'].w.scale = (max(.001, v),) * 3; zeig(D['alt'].w, v > .01); fahrt(t, 1.6, ((.1, -10.4, 3.3), (.1, 0, 2.75)), ((.1, -9.0, 3.2), (.1, 0, 2.8)), 46, 0, 2.2, (-.8, -.5, 3))
@shot('platz', 'S11', 'held', 'baecker', 'mia', 'lehrerin', 'opa', 'ben', 'oma')
def s11(D, t, T):
    for i, (n, x, y) in enumerate(ALLE): steh(D[n], x, y, -x * .09, T * .3, i, 'traurig' if n != 'oma' else 'laecheln', kopf=(.16 * ein(t, .1 + .05 * i, .6) if n != 'oma' else 0, 0, 0))
    steh(D['held'], 0, -1.6, PI, T * .5, 0, 'traurig', kopf=(.1, 0, 0)); fahrt(t, 1.8, ((0, -8.6, 7.6), (0, 2, 2.9)), ((0, -7.8, 7.2), (0, 2, 2.9)), 54, 0, 3.4, (0, 3.5, 3), .5)
@shot('platz', 'S12', 'held', 'baecker', 'mia', 'lehrerin', 'opa', 'ben', 'oma')
def s12(D, t, T):
    g = Z('S12~suddenly') - Z('S12') - .1; k = ein(t, g, g + .8); an = t > g
    for i, (n, x, y) in enumerate(ALLE):
        f = .55 if n != 'oma' else 0; X, Y = lerp(x, x * .62, k * (f > 0)), lerp(y, y * .42 + .1, k * (f > 0)); w = .35 * math.sin(T * 14 + i)
        D[n].pose(X, Y, dreh=-x * .10, hoch=.3 * abs(math.sin(T * 7 + i)) * an * (n != 'oma'), aL=((2.5 + w) if an and n != 'oma' else .05, .25), aR=((2.5 - w) if an and n != 'oma' else .05, .25), kopf=(0, 0, .08 * math.sin(T * 7 + i) * an)); D[n].gesichtsbild(('froh' if an else 'traurig') if n != 'oma' else 'laecheln', (0, 0), 0)
    steh(D['held'], 0, -2.4, .0, T, 0, 'schief' if an else 'traurig', ((.7 if (t % .7) < .35 else -.7), 0) if an else (0, -.3), kopf=(0, .18 * math.sin(t * 7) * an, 0)); fahrt(t, 2.2, ((.4, -10.8, 5.6), (0, 0, 3.0)), ((0, -9.4, 5.3), (0, 0, 3.05)), 50, .02, 3.2, (0, -1, 3))
@shot('platz', 'S13', 'held', 'baecker', 'torte')
def s13a(D, t, T):
    v = ein(t, .0, .35); steh(D['baecker'], 1.45, .8, -.95, T, 1, 'froh', (-.3, -.3), kopf=(.1, -.1, 0), rumpf=(.12 * v, 0, 0), **halt(-.25)); D['torte'].location = (0, -1.9, 2.05 + .02 * math.sin(T * 6)); steh(D['held'], -1.75, -.6, .85, T, 0, 'staunt', (.5, -.4), kopf=(.05, .2, 0), aL=(.9, 0), aR=(.9, 0)); fahrt(t, 1.4, ((-.5, -8.2, 3.7), (-.3, 0, 2.95)), ((-.4, -7.0, 3.6), (-.3, 0, 3.0)), 48, -.03, 1.8, (0, -.6, 3))
@shot('platz', 'S13~every', 'held', 'tisch', start=lambda D: [zeig(k, True) for k in D['kuchen']])
def s13b(D, t, T):
    PO = [(-1.15, -2.2, 2.07, .72), (1.15, -2.2, 2.07, .72), (0, -2.75, 2.07, .72), (-.62, -2.45, 2.92, .62), (.62, -2.45, 2.92, .62), (0, -2.35, 3.65, .55), (0, -2.35, 4.32, .45)]
    for i, k in enumerate(D['kuchen']): a = .04 + .155 * i; q = klemm((t - a) / .12); s = PO[i]; k.scale = (s[3] * (1 + .12 * math.sin(PI * klemm((t - a - .12) / .14))), s[3] * (1 + .12 * math.sin(PI * klemm((t - a - .12) / .14))), s[3] * (1 - .16 * math.sin(PI * klemm((t - a - .12) / .14)))); k.location = (s[0], s[1], s[2] + 6 * (1 - q) ** 2); zeig(k, t > a - .02)
    steh(D['held'], -2.35, .4, .35, T, 0, 'froh' if t > .3 else 'staunt', (.3, .2), kopf=(-.1, .2, 0), aL=(2.2, .1), aR=(2.2, .1), hoch=.25 * abs(math.sin(T * 8))); fahrt(t, 1.4, ((.6, -11.4, 4.0), (-.45, -1, 3.0)), ((.2, -10.4, 4.1), (-.5, -1, 3.1)), 48, .04, 2.0, (0, -2.2, 3))
@shot('platz', 'S14', 'held', 'lehrerin', start=lambda D: [zeig(k, True) for k in D['blaetter']])
def s14(D, t, T):
    g = Z('S14~canceled') - Z('S14'); R = _r.Random(3); a = ein(t, g - .3, g - .1) ; b = ein(t, g - .05, g + .12); steh(D['lehrerin'], .5, .6, .0, T, 2, 'ernst' if t < g else 'froh', kopf=(-.1 * b, -.1, 0), aL=(.9 + .3 * a * (1 - b) + 1.75 * b, .1 + .3 * b), aR=(.9 + .3 * a * (1 - b) + 1.75 * b, .1 + .3 * b)); steh(D['held'], -2.0, -1.0, -.5 + 1.1, T, 0, 'staunt' if t > g else 'schief', (.4, .5), kopf=(-.16 * b, .2, 0))
    for i, p in enumerate(D['blaetter']):
        vx, vy, vz = R.uniform(-5.5, 5.5), R.uniform(-1.6, 2.6), R.uniform(8.5, 13.5); q = max(0, t - g); fl = R.uniform(0, 6); p.location = (.5 + vx * q * (1 / (1 + .5 * q)) + (.02 if q == 0 else .3 * math.sin(q * 4 + fl)), -.95 + vy * q / (1 + .5 * q), 3.2 + .012 * i + vz * q / (1 + 1.4 * q) - 1.7 * q * q); p.rotation_euler = (1.45 + q * R.uniform(-5, 5), q * R.uniform(-4, 4), q * R.uniform(-4, 4)) if q > 0 else (PI / 2, 0, .05 * math.sin(i))
    fahrt(t, 2.4, ((-.6, -9.0, 2.9), (-.4, 0, 3.0)), ((-.4, -8.2, 2.6), (-.4, 0, 3.4)), 52, -.03, 2.4, (0, 0, 3))
# ------------------------------------------------ Zimmer bei Nacht
def nachtzimmer():
    himmel('nacht', .9); zimmer(13, 13, 8.5, '#4a6f98', '#8a5630', True, -2.6); bett(1.6, 2.6); sonne(1.6, '#6f98ff', (-5, 11, 9), 3); flaechenlicht((-2.6, 7.4, 5.2), (0, 0, 1.5), 3, 1100, '#5f8cff', 3.4); flaechenlicht((-2, -8, 7), (0, 2, 2), 7, 1500, '#7a98ff'); schreibtisch(-3.4, 5.2, 3.6, 1.9); buecher(-4.4, 5.3, 2.56, 4); tischlampe(-2.75, 5.1, 2.55, True, 260); N = Netz('nt'); N.k(holz('#8a5228', 'x'), 1.7, 1.7, 2.0, 4.7, 5.0, 1.0, .08); N.fertig(); tischlampe(4.7, 5.0, 2.0, True, 420); buecher(-5.6, 3.0, 0, 5, 4)
    N = Netz('teppich'); N.add(walze(2.4, .08, 48, rk=.03), tuch('#c8663a', 'strick'), (-2.6, .3, .05)); N.add(walze(1.8, .09, 48, rk=.03), tuch('#f0d8a0', 'strick'), (-2.6, .3, .055)); N.fertig(); st = leuchte('stern', '#fff6d8', 7); R = _r.Random(3); viele('sterne', kasten(.17, .17, .17, .05, 2), st, np.array([(R.uniform(-16, 8), 40, R.uniform(3, 26)) for _ in range(70)]), np.zeros(70), np.array([R.uniform(.5, 1.5) for _ in range(70)])); N = Netz('mond'); N.add(kugel(1.7, 1.7, 1.7, 32), leuchte('mond', '#fff2cc', 3)); N.fertig(None, (-5.2, 38, 10.5))
    D = dict(held=held(), ben=bruder(), decke=decke(None, 3.9, 4.4, '#2a5aa8', '#e8b83a', hoch=.58, y=1.25)); D['decke'].location.x = 1.6
    V = [papierbild(f'geheim{i}' + SP_, L(('Nice. You found it.', '', "DON'T TELL", 'ANYBODY!', '', 'Free cake', 'until we are 90!'), ('Stark, gefunden!', '', "SAG'S", 'KEINEM!', '', 'Gratis Kuchen,', 'bis wir 90 sind!')), '#f6e6b8', '#fffef6', 124, stark=i / 8, leuchten=True) for i in range(9)]; D['V'] = V; D['brief'] = zettel(None, V[0], (0, 0, 0), licht=.9, rueck='#c98a3a'); K = punkt('kissen'); N = Netz('kissen'); N.add(kugel(1.1, .6, .32, 26), tuch('#fbf8f0')); N.fertig(K); D['kissen'] = K; D['dinge'] = [D['held'], D['ben'], D['brief'], D['decke'], K]; return D
def liegt(F, T, au, blick=(0, 0), kopf=(0, 0, 0), x=1.6, aL=(0, .05), aR=(0, .05), saat=0):
    """liegt auf dem Rücken im Bett, Kopf bei +Y"""
    F.pose(x, 1.15, z=2.13, kipp=(-PI / 2 + .10, 0), kopf=(kopf[0] + .28, kopf[1], kopf[2]), aL=aL, aR=aR); F.gesichtsbild(au, blick, zu(T, saat))
@shot('nacht', 'S15', 'held', 'ben', 'decke', 'kissen')
def s15(D, t, T):
    liegt(D['held'], T, 'froh', (-.5, -.3), (.35, -.25, 0)); v = ein(t, .1, .5); hocke(D['ben'], -2.0, -.3, .10, 1.17, 'muede' if t > .7 else 'laecheln', kopf=(.05, .1, .10), aL=(.9, -.1), aR=(.9, -.1)); D['kissen'].location = (-1.9, -2.25, 1.75); D['kissen'].rotation_euler = (.9, .1, .1); D['glanz'].data.energy = 170; D['glanz'].location = (3.6, 3.2, 5.0); fahrt(t, 1.9, ((-.3, -9.0, 6.9), (.1, 2.2, 2.1)), ((-.2, -7.6, 6.6), (.1, 2.2, 2.3)), 52, .02, 3.0, (-.2, 1.5, 2.6))
@shot('nacht', 'S16', 'held', 'decke')
def s16(D, t, T):
    D['glanz'].data.energy = 60; D['glanz'].location = (4.0, 4.2, 4.2); liegt(D['held'], T, 'muede' if t < .5 else 'staunt', (.5 * math.sin(t * 3), .1), (0, .12 * math.sin(t * 2.2), 0)); fahrt(t, 1.9, ((2.3, 2.7, 7.9), (1.65, 4.75, 2.6)), ((1.9, 3.3, 6.9), (1.62, 4.85, 2.6)), 42, .12, 2.0, (1.6, 4.9, 2.9), .7)
@shot('nacht', 'S17', 'held', 'brief')
def s17(D, t, T):
    k = ein(t, .15, .75); D['brief'].bild(D['V'][0]); hocke(D['held'], 2.3, 4.0, PI / 2 + .12, 1.15, 'schief' if t < .9 else 'staunt', (0, .3), kopf=(-.12 * k, 0, 0)) if False else hocke(D['held'], 2.3, 4.0, PI / 2 - .15, 1.15, 'staunt' if t > .9 else 'schief', kopf=(-.12 * k, -.1, 0), aL=(.9 + .75 * k, -.1), aR=(.9 + .75 * k, -.1), z=2.05); D['brief'].w.location = (4.0, 3.85, 2.6 + 1.3 * k); D['brief'].w.rotation_euler = (0, 0, -PI / 2 + .75); D['brief'].w.scale = (.74,) * 3; D['glanz'].data.energy = 90; D['glanz'].location = (3.9, 3.3, 4.2); fahrt(t, 1.6, ((2.2, -3.2, 4.8), (3.1, 4.2, 3.5)), ((2.5, -2.0, 4.7), (3.2, 4.2, 3.7)), 44, .02, 1.8, (3, 3.8, 3.7))
@shot('nacht', 'S18', 'held', 'brief')
def s18(D, t, T):
    F = D['held']; F.pose(3.1, 2.6, dreh=0, kopf=(-.05, 0, .04), aL=(.6, .0), aR=(.6, 0), rumpf=(.05, 0, 0)); F.gesichtsbild('staunt', (0, -.1)); D['brief'].bild(D['V'][0]); D['brief'].w.location = (3.1, -30, 1); fahrt(t, .9, ((2.7, -2.2, 3.9), (3.1, 2.6, 3.75)), ((2.85, -1.2, 3.85), (3.1, 2.6, 3.85)), 40, -.03, 1.2, (3.1, 2.1, 3.9)); D['glanz'].data.energy = 260; D['glanz'].location = (3.0, .3, 2.6)
def lesen(D, t, T, k0, k1, a, b, d, fov=50, ro=0.0):
    """Blick durch die eigenen Augen: nur die Arme und der Brief vor dem Licht"""
    F = D['held']; F.pose(3.1, -.4, dreh=PI, aL=(1.5, -.16), aR=(1.5, -.16)); zeig(F.w, False); zeig(F.armL, True); zeig(F.armR, True); st = int(round(8 * lerp(k0, k1, ein(t, .05, d * .7)))); D['brief'].bild(D['V'][st]); D['brief'].w.location = (3.1, 1.15, 3.0); D['brief'].w.rotation_euler = (.02 * math.sin(T * 3), .015 * math.sin(T * 5), 0); D['brief'].w.scale = (.92,) * 3; D['glanz'].data.energy = 120; D['glanz'].location = (3.1, 2.6, 3.6); fahrt(t, d, a, b, fov, ro, 2.2, (3.1, 1.1, 3.0), .7)
@shot('nacht', 'S19', 'brief')
def s19(D, t, T): lesen(D, t, T, 0, 1, ((3.0, -3.7, 3.6), (3.1, 1.1, 2.95)), ((3.1, -3.0, 3.4), (3.1, 1.1, 2.95)), 1.3)
@shot('nacht', 'S20', 'brief')
def s20(D, t, T): lesen(D, t, T, 1, 1, ((3.0, -2.2, 3.8), (3.1, 1.1, 3.45)), ((3.05, -1.9, 3.75), (3.1, 1.1, 3.5)), 1.3, 48, .04)
@shot('nacht', 'S21', 'brief')
def s21(D, t, T): lesen(D, t, T, 1, 1, ((3.2, -2.1, 3.1), (3.1, 1.1, 3.0)), ((3.1, -1.75, 3.1), (3.1, 1.1, 3.0)), 1.4, 48, -.04)
# ------------------------------------------------ Garten von Oma (und Traum mit 90)
def garten():
    himmel('tag', .85); sonne(4.6, '#ffe2b4', (-8, -8, 8.5)); N = Netz('boden'); N.k(stoff('wiese', '#5a8f2a', '#47781f', rau=.95, skala=.8), 60, 60, .2, 0, 10, -.12, 0); N.fertig(); rasen(-9, 9, -9, 9, 42); haus(5.4, 14, 9, 7, 5.0, 3.6, '#f0dfc0', '#8a4a6a', tuerx=-2.2, tuerc='#7a4aa8', fensterl=[(2.0, 2.4, 2.2, 2.2)], laden='#7a4aa8'); baum(-6.0, 11.5, 11, 6, blaetter=12000); zaun(-12, 0, 9.5, 2.6, '#f0ece0'); busch(-1.0, 9.4, 1.1, blueten='#f06a9a', saat=2); busch(-9.6, 8.4, 1.3, blueten='#ffffff', saat=5); huegel(-20, 45, 24, 16, 9); huegel(18, 52, 28, 16, 11, '#6aa038')
    D = dict(held=held(), oma=oma(), alt=held_alt()); D['tisch'] = tisch(0, 0, 2.2, 2.05, '#fbf4f8'); s = stuhl(0, 1.95); s.location.z = -1.05; D['stuhl'] = s; T = []
    for i, (x, y, g, c, n) in enumerate([(-1.35, -.45, .72, '#f3a6b8', 3), (1.35, -.45, .74, '#8ad0c0', 2), (.45, -1.35, .50, '#f6d060', 1), (-.55, -1.4, .48, '#c8a0e0', 1)]): T.append(torte(D['tisch'], (x, y, 2.07), g, c, n, i))
    D['t1'] = teller(D['tisch'], (0, .55, 2.07), .62); D['stueck'] = punkt('stueck', None, (0, 0, 0)); N = Netz('stueck'); N.add(prisma([(0, 0), (.52, -.2), (.52, .2)], .26), stoff('biskuit', '#d99a4e'), (0, 0, .13), (PI / 2, 0, 0), glatt=False); N.add(prisma([(0, 0), (.54, -.21), (.54, .21)], .10), stoff('creme2', '#f3a6b8', rau=.45, haut=.12), (0, 0, .31), (PI / 2, 0, 0), glatt=False); N.add(kugel(.08, .08, .08, 14), stoff('kirsche', '#c8101e', rau=.15, lack=.8), (.36, 0, .42)); N.add(rohr([(-.62, 0, .02), (-.1, 0, .04), (.45, 0, .06)], .035, 8), metall('#c8ccd4', .2)); N.fertig(D['stueck']); W = punkt('tuerme'); R = _r.Random(4)
    for x, y, n in ((-4.4, 2.6, 260), (4.0, 3.4, 330), (-2.9, 4.4, 200), (2.8, 5.4, 280), (-5.8, 5.0, 300), (5.9, 1.2, 150)): t = teller(W, (x, y, 0), 1.05, n, int(x * 10 + 99))
    D['tuerme'] = W; D['brief'] = zettel(D['oma'].w, papierbild('omaleer', ('1956',), '#e2c890', '#8a6a3a', 60, stark=.0), (0, 0, 0), (0, 0, 0), 1.7, 1.5, rueck='#d8bc80'); D['dinge'] = [D['held'], D['oma'], D['alt'], D['tisch'], s, D['stueck'], W, D['brief']]; return D
def essen(F, D, T, au1='genuss', x=0, tempo=5.2, still=False):
    q = .12 if still else .5 + .5 * math.sin(T * tempo); hocke(F, x, 1.85, 0, 1.12, au1 if q > .35 else 'froh', kopf=(.05 + .06 * q, 0, .05), aR=(1.35 + .75 * q, -.30), aL=(1.15, -.1), z=1.05); bpy.context.view_layer.update(); h = F.armR.matrix_world @ Vector((.38, 0, -1.45)); D['stueck'].location = (h.x + .55, h.y, h.z); D['stueck'].rotation_euler = (0, -.12, .25); D['stueck'].scale = (.85,) * 3; return q
@shot('garten', 'S22', 'alt', 'tisch', 'stuhl', 'stueck')
def s22(D, t, T): essen(D['alt'], D, T); fahrt(t, 2.4, ((-1.6, -8.4, 4.9), (0, .2, 3.2)), ((-.5, -6.8, 4.7), (0, .4, 3.45)), 46, .03, 2.0, (0, 1.1, 3.6))
@shot('garten', 'S23', 'held')
def s23(D, t, T): x = 5.5 - 5.2 * t; lauf(D['held'], x * .55 + .5, -1.5 + .4 * t, -PI / 2 + .6, T, 13, 1.0, 'froh', rumpf=.2, arme=None); fahrt(t, 2.0, ((3.0, -8.4, 2.0), (2.6, 0, 2.5)), ((-2.6, -8.0, 2.2), (-2.3, 0, 2.6)), 46, -.03, 2.4, (x * .55 + .5, -1.5, 2.6), 1.6, weich=False)
@shot('garten', 'S24', 'oma', 'tisch', 'stuhl', 'stueck')
def s24(D, t, T): essen(D['oma'], D, T, tempo=4.4); fahrt(t, 1.6, ((.9, -7.0, 4.6), (0, .8, 3.35)), ((.4, -5.8, 4.5), (0, .9, 3.5)), 44, -.02, 1.8, (0, 1.2, 3.6))
@shot('garten', 'S25', 'oma', 'tisch', 'stuhl', 'stueck', 'tuerme', 'held')
def s25a(D, t, T):
    essen(D['oma'], D, T, tempo=4.4); steh(D['held'], -1.5, -3.0, PI - .35, T, 0, 'schock', kopf=(-.42 * ein(t, .35, .8), .0, 0)); fahrt(t, 1.5, ((1.9, -8.8, 4.3), (.1, .8, 3.2)), ((.9, -14.5, 1.6), (.1, 2, 7.0)), (46, 62), .0, 5, (0, 0, 3.5), .8)
@shot('garten', 'S25~now', 'oma', 'tisch', 'stuhl', 'tuerme', 'brief')
def s25b(D, t, T):
    k = ein(t, .05, .4); O = D['oma']; hocke(O, 0, 1.85, 0, 1.12, 'zwinkert' if .95 < t < 1.55 else 'laecheln', kopf=(.02, 0, .10 * ein(t, .8, 1.0)), aL=(1.45, -.1), aR=(1.45, -.1), z=1.05); D['brief'].w.location = (0, -1.7, 2.3 + .85 * k); D['brief'].w.rotation_euler = (-.12, 0, .03); fahrt(t, 1.9, ((.3, -6.2, 4.4), (0, 1, 3.45)), ((0, -4.2, 4.2), (0, 1.2, 3.6)), 42, .02, 1.8, (0, 1.0, 3.7), .8)
def nachtort():
    D = nachtzimmer(); D['glanz'] = birne((3, .3, 2.6), 0, '#ffd890', .5); return D
ORTE = dict(platz=platz, flur=flur, nacht=nachtort, garten=garten); ENDE = Z.ende + 1.3
if __name__ == '__main__':
    import argparse; a = argparse.ArgumentParser(); a.add_argument('zeiten'); a.add_argument('ziel'); a.add_argument('--bogen'); a.add_argument('--nur'); a.add_argument('--br', type=int, default=720); a.add_argument('--proben', type=int, default=5); a.add_argument('--schritt', type=int, default=1); a.add_argument('--mitte', type=float); q = a.parse_args(); B = None; e = sorted(E, key=lambda x: x.von)
    if q.bogen: B = [float(x) for x in q.bogen.split(',')]
    if q.mitte is not None: B = [x.von + q.mitte * ((e[i + 1].von if i + 1 < len(e) else ENDE) - x.von) for i, x in enumerate(e)]
    print('Dauer', ENDE, [(x.name, round(x.von, 2)) for x in e]); rechne_film(ORTE, E, ENDE, q.ziel, q.br, q.br * 16 // 9, q.proben, q.nur.split(',') if q.nur else None, B, schritt=q.schritt)
