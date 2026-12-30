"""Last One Standing (564), Teil 1: Wer fällt, reißt alle mit, die an ihn gebunden sind. Ivos Zahl ist Null. Kino-Duell ohne Waffen: nur Stöße."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.dominowelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
NAHK = ((.45, -5.6, 4.9), (.05, 0, 5.35)); NAHK2 = ((.15, -4.3, 5.1), (0, 0, 5.45)); BEIDE = dict(x=IX, y=0, dreh=-HP)
def kn(D, watt=280, s=1): ges(D, (-2.6 * s, -5.2, 6.8), (0, 0, 5.3), watt)
def welle(D, u, takt=.17, von=0): D['reihe'].pose(u, takt, von); return -1.0 + 2.1 * max(0, u / takt)
# ------------------------------------------------ Die Regel
@shot('r', 0.0, 'reihe', 'br_')
def s01(D, t, T):
    x = welle(D, t + .62); [D['zz'][i].pose(D['reihe'].kopf(2 + 3 * i), T, 1.0) for i in range(8)]; D['krone'].pose(t, [(.17 * k - .20, (-1 + 2.1 * k + 4.2, 0, 0), .8) for k in range(14)]); ges(D, (x - 7, -13, 9), (x + 2, 0, 4), 3600); fk(t, 2.2, ((x - 8.6, -11.8, 4.4), (x - 1.0, 0, 3.3)), ((x - 8.0, -10.6, 3.8), (x - .4, 0, 3.5)), 52, .05, None, None, 1, 0, .035, 0)
@shot('r', Z('S01~everyone') - .10, 'reihe')
def s01b(D, t, T): x = welle(D, t * 1.6 + .9, .13); [D['zz'][i].pose(D['reihe'].kopf(4 + 4 * i), T, 1.5) for i in range(8)]; ges(D, (6, -18, 16), (22, 0, 4), 4200); fk(t, 2.0, ((-9, -7.5, 11.5), (16, 0, 1.5)), ((-3, -8.5, 13.5), (26, 0, 1.0)), 58, -.05)
@shot('r', Z('S02') - .12, 'mann')
def s02(D, t, T): steh(D['mann'], 0, 0, .1, T, 1, 'angst', (0, -.7 * klemm(t / .5)), kopf=(-.16 * klemm(t / .6), 0, 0), blinz=False); null(D, T, 7.25, 1.15 * plopp(t, .10, .25), D['mann'], ('zz', 4)); kn(D, 270); fk(t, 1.8, ((.5, -6.4, 4.4), (0, 0, 5.3)), ((.2, -6.0, 5.6), (0, 0, 6.2)), 44, .03)
@shot('r', Z('S02~many') - .55, 'reihe')
def s02b(D, t, T): D['reihe'].pose(-1, T=T); [D['zz'][i].pose(D['reihe'].kopf(i), T, 1.0 * plopp(t, .04 + .06 * i, .2)) for i in range(8)]; ges(D, (-9, -7, 8), (2, 0, 4.6), 1500); fk(t, 1.2, ((-9.6, -2.3, 5.6), (2, .3, 5.3)), ((-8.8, -3.0, 6.4), (2, .3, 5.3)), 50, -.03)
@shot('r', Z('S03') - .12, 'ivo')
def s03(D, t, T): steh(D['ivo'], 0, 0, .05, T, 0, 'neutral' if t < .9 else 'ernst', (0, 0), kopf=(.04, .10 * math.sin(t * 1.4), 0)); null(D, T, 6.95, plopp(t, .25, .25)); kn(D, 260, -1); fk(t, 1.6, ((-.6, -7.4, 5.0), (0, 0, 5.75)), ((-.25, -6.2, 5.4), (0, 0, 5.95)), 42, -.03)
RUF = Z('S03.ende') + .02
@shot('r', RUF, 'haupt', 'ivo')
def s04(D, t, T): q = sanft(t / .30); steh(D['ivo'], 1.55, -.2, -.55, T, 0, 'ernst', (-.4, 0), kopf=(0, -.25 * q, 0)); null(D, T); steh(D['haupt'], -1.75 - 1.3 * (1 - q), .2, .55, T, 1, 'kalt' if t < .85 else 'redet', (.4, 0), aL=(.9 * q, .10), kopf=(.04, .2, 0), blinz=False); ges(D, (2.5, -9, 7), (0, 0, 4.6), 900); fk(t, 1.9, ((.4, -11.4, 3.9), (0, 0, 4.7)), ((.1, -10.0, 4.3), (0, 0, 4.95)), 48, .03, None, None, 1, 0, .05 * math.exp(-7 * t), 0)
@shot('r', Z('S04~nobody') - .14, 'haupt')
def s04b(D, t, T): steh(D['haupt'], 0, 0, .1, T, 1, 'kalt', (.15, 0), kopf=(.02, .05, .05)); ges(D, (-2.8, -5.6, 7.4), (0, 0, 5.8), 320); fk(t, 1.5, ((.5, -6.4, 5.2), (0, 0, 5.85)), ((.2, -5.2, 5.5), (0, 0, 5.95)), 42, .03)
@shot('r', Z('S05') - .16, 'ivo')
def s05(D, t, T): steh(D['ivo'], 0, 0, -.05, T, 0, 'traurig', (-.1, .25 * klemm(1 - t)), kopf=(.10 * klemm(1 - t), 0, .03)); null(D, T, 6.95, .9); kn(D, 250); fk(t, 1.6, *[NAHK, NAHK2], 42, .02)
@shot('r', Z('S06') - .16, 'haupt', 'ivo')
def s06(D, t, T): q = klemm((t - .55) / .22); steh(D['haupt'], -1.6, .3, .35, T, 1, 'grinst' if t < .5 else 'kalt', (.3, 0), aL=(1.55 * q, .55), kopf=(.02, .15 + .3 * q, 0), blinz=False); steh(D['ivo'], 1.7, 0, -.3 - .6 * q, T, 0, 'ernst', (-.3, 0)); null(D, T); ges(D, (3, -9, 7), (0, 0, 4.6), 850); fk(t, 1.7, ((-.4, -10.6, 4.4), (0, 0, 4.9)), ((-.2, -9.8, 3.8), (.1, 0, 4.9)), 48, -.04)
AN = Z('S06.ende') + .06
@shot('r', AN, 'riese', 'ivo', 'reihe', 'br_')
def s06b(D, t, T):  # er kommt: zwei schwere Schritte die Straße herauf
    q = klemm(t / 1.0); D['reihe'].pose(-1, T=T); steh(D['ivo'], IX, 0, -HP, T, 0, 'schock'); null(D, T); riese(D, -23 + 5.5 * q, 1.5, T, {**LAUFR, 'beinL': (-.5 + 1.0 * q, 0, 0), 'beinR': (.5 - 1.0 * q, 0, 0), 'kiefer': (.3, 0, 0)}, HP, .35 * abs(math.sin(PI * q * 2))); [D[k].pose(t, [(z, (x, 0, 0), 2.0)]) for k, z, x in (('krone', .12, -20), ('krone2', .62, -16))]; ges(D, (-14, -14, 14), (-20, 0, 9), 4500); fk(t, 1.2, ((4.5, -7.5, 1.1), (-14, 0, 7.4)), ((3.4, -7.0, 1.1), (-14, 0, 8.0)), 58, .04, None, None, 1, 0, .06 * math.exp(-8 * abs(t - .62)) + .05 * math.exp(-8 * t), 0)
@shot('r', Z('S07') - .14, 'mann')
def s07(D, t, T): steh(D['mann'], 0, 0, .05, T, 1, 'schrei', (0, -.2), kopf=(-.08 + .05 * math.sin(t * 20) * math.exp(-3 * t), .12 * math.sin(t * 5), 0), aL=(1.2, .35), aR=(1.0, .45), rumpf=(.12, 0, 0), blinz=False); null(D, T, 7.25, 1.0, D['mann'], ('zz', 4)); kn(D, 280); fk(t, 1.9, ((.7, -6.6, 4.2), (0, 0, 5.2)), ((.2, -5.0, 4.7), (0, 0, 5.4)), 46, .05, None, None, 1, 0, .025, 0)
# ------------------------------------------------ Der erste Stoß (3 Sekunden)
P0 = Z('S07.ende') + .05; T1 = P0 + .78
@shot('r', P0, 'riese', 'ivo', 'reihe', 'br_')
def k01(D, t, T):
    spot(D, IX - .5)
    z = T1 - P0; u = t - z; stoss(D, T, kurve(klemm((t - .50) / (z - .50)), 'hieb') if t > .5 else 0); D['reihe'].pose(u - .05, .075, T=T); fg(D['ivo'], t, [(0, {**BEIDE, 'aL': (.5, .2), 'aR': (.5, .2)}), (z - .1, {**STEMM}), (z + .05, {'x': IX + .5, 'rumpf': (.05, 0, 0)}, 'halt'), (z + .6, {**STEMM}, 'sanft')], 'schock' if t < z - .1 else 'zu_wut', (0, -.4)); null(D, T); prall(D, t, [z], 1.5); D['krone2'].pose(t, [(z + .10, (0, 0, 0), 1.5)]); ges(D, (-6, -17, 10), (-6, 0, 6), 6200); fk(t, 1.2, ((-7.08, -19.38, 0.84), (-7.54, 0.0, 5.47)), ((-5.86, -18.24, 0.84), (-6.62, 0.0, 5.02)), 55, .04, None, None, 1, 0, .34 * math.exp(-7 * u) if u >= 0 else .01)
@shot('r', T1 + .42, 'reihe', 'br_')
def k02(D, t, T): x = welle(D, t + .50, .075); [D['zz'][i].pose(D['reihe'].kopf(5 + 4 * i), T, 1.2) for i in range(8)]; D['krone'].pose(t, [(.075 * k - .2, (-1 + 2.1 * k + 4.2, 0, 0), .9) for k in range(5, 24, 2)]); ges(D, (x, -14, 9), (x + 3, 0, 4), 2600); fk(t, 1.0, ((x - 7.5, -9.0, 2.0), (x - 1.0, 0, 3.2)), ((x - 8.5, -10, 3.2), (x - 1.0, 0, 3.2)), 56, -.06, None, None, 1, 0, .05, 0)
@shot('r', T1 + 1.30, 'reihe', 'ivo')
def k03(D, t, T): D['reihe'].pose(9, .075); steh(D['ivo'], IX, 0, -HP, T, 0, 'ernst', rumpf=(.12, 0, 0), aL=(.3, .3), aR=(.3, .3)); null(D, T, 6.95, 1.2); ges(D, (-10, -8, 9), (IX, 0, 4.5), 1300); fk(t, 1.2, ((9.5, -4.6, 2.2), (IX, 0, 4.2)), ((7.5, -4.4, 2.8), (IX, 0, 4.4)), 50, .03)
# ------------------------------------------------ „Push me.“
@shot('r', Z('S08') - .14, 'haupt')
def s08(D, t, T): fg(D['haupt'], t, [(0, dict(x=0, y=0, dreh=.15, hoch=-1.55, bL=-1.45, bR=-1.45, rumpf=(.75, 0, 0), kopf=(-.55, 0, 0), aL=(1.3, .3), aR=(1.3, .3))), (1.0, dict(rumpf=(.55, 0, 0), kopf=(-.45, 0, .05)), 'aus')], 'angst' if t < 1.0 else 'schock', (0, -.5)); ges(D, (-2.6, -6.0, 5.4), (0, -1, 3.7), 420); fk(t, 2.0, ((.6, -6.8, 2.6), (0, -.8, 3.6)), ((.2, -5.4, 2.9), (0, -.8, 3.8)), 44, .04)
@shot('r', Z('S09') - .16, 'ivo', 'riese')
def s09(D, t, T): steh(D['ivo'], IX, -.6, -HP, T, 0, 'wut', (0, -.4), kopf=(-.3, 0, 0), aL=(.2, .35), aR=(.2, .35), rumpf=(-.05, 0, 0)); null(D, T, 6.95, 1.2); riese(D, RX - 3.5, 0, T, {**RUHE, 'kopf': (.15, 0, 0), 'brust': (.2, 0, 0)}, HP); ges(D, (-6, -13, 12), (RX, 0, 11), 3400); fk(t, 1.3, ((1.93, -5.02, 0.91), (-8.94, 0.0, 5.62)), ((1.32, -4.71, 0.99), (-8.94, 0.0, 5.93)), 58, -.03)
@shot('r', Z('S10') - .18, 'riese')
def s10(D, t, T): riese(D, 0, 0, T, {**RUHE, 'brust': (.25, 0, 0), 'kopf': (.1, 0, .08), **redet(T, 'S10')}, 0); ges(D, (-6, -14, 16), (0, -2, 13), 1500); fk(t, 1.3, ((1.28, -11.6, 6.88), (0.0, -1.6, 10.4)), ((0.56, -9.76, 7.68), (0.0, -1.6, 10.72)), 46, .04)
@shot('r', Z('S11') - .16, 'ivo')
def s11(D, t, T): fg(D['ivo'], t, [(0, dict(x=0, y=0, dreh=.05, aL=(.2, .3), aR=(.2, .3))), (.4, dict(aL=(.35, .85), aR=(.35, .85), rumpf=(-.08, 0, 0), kopf=(-.04, 0, 0), bL=.25, bR=-.25, hoch=-.06), 'aus')], 'wut_redet', (0, -.2)); null(D, T, 6.95, .9); kn(D, 290); fk(t, 1.0, ((.4, -6.8, 4.4), (0, 0, 5.2)), ((.15, -5.6, 4.7), (0, 0, 5.4)), 46, -.03)
ST = Z('S11.ende') + .05
@shot('r', ST, 'riese', 'ivo')
def s11b(D, t, T):  # Stille: die Hand steht schon da, der Mantel weht, nichts scheint zu passieren
    spot(D, IX - .5)
    fg(D['ivo'], t, [(0, {**BEIDE, 'aL': (.35, .85), 'aR': (.35, .85), 'bL': .25, 'bR': -.25}), (1.4, dict(rumpf=(.08, 0, 0)), 'sanft')], 'zu', (0, 0)); null(D, T, 6.95, 1.2); stoss(D, T, 1.0); D['krone'].pose(t, [(.0, (IX, 0, 0), 1.6)]); ges(D, (-6, -17, 10), (-6, 0, 6), 5600); fk(t, 1.6, ((-5.82, -18.62, 1.06), (-6.28, 0.0, 5.02)), ((-5.06, -14.82, 1.67), (-5.52, 0.0, 4.41)), 54, .02)
@shot('r', Z('S12') - .20, 'riese')
def s12(D, t, T): riese(D, 0, 0, T, {**RUHE, 'brust': (.42, 0, 0), 'kopf': (.12, 0, -.08), **redet(T, 'S12')}, .05); k = mon(D['riese']); ges(D, (k.x - 4.5, k.y - 9, k.z + 3), k, 900); fk(t, 1.2, ((k.x - .9, k.y - 10.5, k.z - 1.6), k), ((k.x - .4, k.y - 8.8, k.z - 1.0), k), 44, -.03)
@shot('r', Z('S13') - .14, 'ivo')
def s13(D, t, T): steh(D['ivo'], 0, 0, 0, T, 0, 'schock', (0, .7 * klemm((t - .30) / .2)), kopf=(.18 * klemm((t - .30) / .25), 0, 0), blinz=False); kn(D, 250, -1); fk(t, .8, *[NAHK, NAHK2], 42, .03)
@shot('r', Z('S14') - .16, 'ivo')
def s14(D, t, T):  # Rillen hinter seinen Stiefeln: so weit hat es ihn geschoben, ohne dass er fiel
    steh(D['ivo'], 0, 0, -HP, T, 0, 'schock', (0, .7), kopf=(.35, -.35, 0)); D['rille'].pose(-6.2, -.2); ges(D, (-5, -7, 6), (-2, 0, .5), 1300); fk(t, 1.2, ((-8.0, -2.6, 2.6), (-3.6, 0, .2)), ((-6.6, -3.0, 2.2), (-1.2, 0, 1.0)), 50, .04)
@shot('r', Z('S14~still') - .22, 'ivo', 'riese')
def s14b(D, t, T): spot(D, IX - 1); steh(D['ivo'], IX, -.4, -HP + .35, T, 0, 'ernst', (-.2, -.2), kopf=(-.12, 0, 0), rumpf=(-.03, 0, 0)); null(D, T, 6.95, 1.3); D['rille'].pose(IX - 6.2, IX); riese(D, RX - 1.2, 2.0, T, {**RUHE, 'brust': (.25, 0, 0), **redet(T, 'S14')}, HP); gewitter(D, t, [.55], 6); ges(D, (-1, -15, 9), (-7, 0, 6), 3000); fk(t, 1.4, ((0.04, -17.1, 0.76), (-7.1, 0.0, 5.62)), ((-0.72, -15.58, 0.76), (-6.8, 0.0, 5.62)), 56, -.03)
# ------------------------------------------------ „Again!“
@shot('r', Z('S15') - .16, 'haupt', 'reihe')
def s15(D, t, T): D['reihe'].pose(9, .02); D['reihe'].w.location = (-3, 2.4, 0); fg(D['haupt'], t, [(0, dict(x=0, y=0, dreh=.2, hoch=-1.0, bL=.9, bR=-1.3, rumpf=(.4, 0, 0), kopf=(-.3, .3, 0), aL=(.8, .3), aR=(.4, .3))), (.35, dict(rumpf=(.15, .2, 0), aR=(.3, 1.45), kopf=(-.2, -.2, 0)), 'aus')], 'schrei', (.2, 0)); ges(D, (-3.5, -8, 7), (0, 0, 4), 800); fk(t, 1.3, ((1.0, -10.4, 2.4), (.2, 0, 3.7)), ((.5, -9.2, 2.6), (.2, 0, 3.8)), 48, .04, None, None, 1, 0, .02, 0)
@shot('r', Z('S16') - .14, 'mann')
def s16(D, t, T): fg(D['mann'], t, [(0, dict(x=0, y=0, dreh=.1, hoch=-1.6, bL=-1.45, bR=-1.45, rumpf=(.95, 0, 0), kopf=(-.70, 0, .1), aL=(1.6, .5), aR=(1.3, .3)))], 'weint_redet', (0, -.3)); k = ko(D['mann']); ges(D, (k.x - 2.4, k.y - 4.6, k.z + 1.4), k, 300); fk(t, 1.0, ((k.x + .8, k.y - 5.6, k.z - .8), k), ((k.x + .3, k.y - 4.6, k.z - .5), k), 46, -.05)
@shot('r', Z('S17') - .14, 'ivo')
def s17(D, t, T): fg(D['ivo'], t, [(0, dict(x=0, y=0, dreh=.05, rumpf=(-.1, 0, 0), aL=(-.2, .4), aR=(-.2, .4))), (.22, dict(rumpf=(.30, 0, 0), kopf=(-.25, 0, 0), aL=(-.5, .55), aR=(-.5, .55), bL=.5, bR=-.5, hoch=-.2), 'aus')], 'schrei', (0, -.2)); null(D, T, 6.95, .9); kn(D, 310); gewitter(D, t, [.2], 6); fk(t, .9, ((.5, -6.2, 3.8), (0, -.3, 4.8)), ((.15, -4.8, 4.0), (0, -.4, 5.0)), 48, .05, None, None, 1, 0, .03, 0)
# ------------------------------------------------ Zweiter Kampf: drei Stöße, dann gehaltene Kraft
K0 = Z('S17.ende') + .05; K9 = Z('S18') - .16
L2 = [.36, .78, 1.20]; H0 = 1.62
@shot('r', K0, 'riese', 'ivo')
def k11(D, t, T):
    spot(D, IX - .5)
    i = sum(t > z + .12 for z in L2); z = L2[min(i, 2)]; v = L2[i - 1] + .12 if i else 0; q = kurve(klemm((t - v - .10) / (z - v - .10)), 'hieb') if i < 3 else 1 - .3 * klemm((t - 1.4) / .2); s = sum(.75 * (1 - math.exp(-9 * (t - a))) for a in L2 if t > a); x = IX + s; ab = max([math.exp(-9 * (t - a)) for a in L2 if t >= a] or [0])
    stoss(D, T, q, RX + s * .9); fg(D['ivo'], t, [(0, {**STEMM, 'x': x, 'y': 0, 'dreh': -HP, 'rumpf': (.30 - .32 * ab, 0, 0), 'kopf': (-.22 + .2 * ab, 0, 0)})], 'zu_wut' if ab > .3 else 'wut', (0, -.4)); null(D, T, 6.95, 1.2); D['rille'].pose(IX, x + .2); X = [(a, (IX + .75 * j - .55, -.5, 4.1), 1.35) for j, a in enumerate(L2)]; D['stern'].pose(t, X); D['funken'].pose(t, X, 1.3); D['krone'].pose(t, [(a, (IX + .75 * j, 0, 0), 1.3) for j, a in enumerate(L2)]); ges(D, (-6, -17, 10), (-6, 0, 6), 6200); fk(t, 1.6, ((-7.94, -17.86, 0.68), (-6.88, 0.0, 4.86)), ((-5.06, -16.72, 0.99), (-5.66, 0.0, 4.56)), 55, -.05, None, None, 1, 0, .22 * ab)
@shot('r', K0 + H0, 'riese', 'ivo')
def k12(D, t, T):  # Hand gegen Hände, gehalten: er schlittert Zentimeter um Zentimeter
    s = 2.0 + .55 * t; st = .03 * math.sin(T * 60); riese(D, RX + s, RY, T, {**STOSS, 'brust': (.42 + st, -.45, 0), 'kiefer': (.75, 0, 0)}, HP); fg(D['ivo'], t, [(0, {**STEMM, 'x': IX + s + .15, 'y': 0, 'dreh': -HP, 'rumpf': (.38 + st, 0, st), 'kopf': (-.25, 0, 0)})], 'zu_wut', (0, 0)); null(D, T, 6.95, 1.0); D['rille'].pose(IX, IX + s); X = [(a, (IX + s - .5, -.5, 4.0), .8) for a in np.arange(0, 1.6, .16)]; D['funken'].pose(t, X, 1.1); D['krone'].pose(t, [(a, (IX + s, 0, 0), .8) for a in np.arange(0, 1.6, .3)]); x = IX + s; ges(D, (x - 1, -10, 7), (x - .5, 0, 4.4), 1300); fk(t, 1.1, ((x + 1.4, -10.5, 2.6), (x - 1.4, 0, 4.6)), ((x + .8, -8.8, 3.0), (x - 1.1, 0, 4.7)), 52, .05, None, None, 1, 0, .05, 0)
@shot('r', Z('S18') - .16, 'ivo')
def s18(D, t, T): fg(D['ivo'], t, [(0, dict(x=0, y=0, dreh=0, rumpf=(.30, 0, 0), kopf=(-.1, 0, 0), aL=(.4, .4), aR=(.4, .4), bL=.4, bR=-.4, hoch=-.15)), (.6, dict(rumpf=(.12, 0, 0), kopf=(-.12, 0, .05)), 'aus')], 'wut_redet', (0, -.3)); null(D, T, 6.95, .9); kn(D, 290); fk(t, 1.2, *[NAHK, NAHK2], 44, .03)
# ------------------------------------------------ Zehn. Elf. Zwölf.
@shot('r', Z('S18.ende') + .06, 'riese')
def k20(D, t, T): riese(D, 0, 0, T, misch(RUHE, {**HOLT, 'kiefer': (.75, 0, 0), 'kopf': (-.15, 0, 0)}, kurve(klemm(t / .9), 'aus')), .1); k = Vector((0, -2, 13.3)); ges(D, (-6, -14, 16), k, 1900); gewitter(D, t, [.5], 7); fk(t, 1.3, ((1.6, -15.2, 4.0), (0.0, -0.8, 9.12)), ((0.8, -13.6, 4.0), (0.0, -0.8, 9.76)), 52, .05, None, None, 1, 0, .02 + .03 * klemm(t), 0)
A3 = Z('S19') - .12; L3 = [Z('S19~ten') + .10 - A3, Z('S19~eleven') + .16 - A3, Z('S19~twelve') + .20 - A3]
@shot('r', A3, 'riese', 'ivo', 'br_')
def k21(D, t, T):
    spot(D, IX - .5)
    i = sum(t > z + .10 for z in L3); z = L3[min(i, 2)]; v = L3[i - 1] + .10 if i else -.4; q = kurve(klemm((t - v - .12) / (z - v - .12)), 'hieb') if i < 3 else 1; s = sum(.8 * (1 - math.exp(-9 * (t - a))) for a in L3 if t > a); x = IX + s; ab = max([math.exp(-8 * (t - a)) for a in L3 if t >= a] or [0])
    riese(D, RX + s * .9, RY, T, {**misch(HOLT, STOSS, q), 'kiefer': (.2 + .5 * ab, 0, 0)}, HP); fg(D['ivo'], t, [(0, {**STEMM, 'x': x, 'y': 0, 'dreh': -HP, 'rumpf': (.30 - .36 * ab, 0, 0), 'kopf': (-.22 + .22 * ab, 0, 0), 'hoch': -.42 - .25 * ab})], 'zu_wut' if ab > .3 else 'schrei', (0, -.4)); null(D, T, 6.95, 1.2); D['rille'].pose(IX - 3, x + .2); X = [(a, (IX + .8 * j - .55, -.5, 4.1), 1.5 + .3 * j) for j, a in enumerate(L3)]; D['stern'].pose(t, X); D['funken'].pose(t, X, 1.5); D['krone'].pose(t, [(a, (IX + .8 * j, 0, 0), 1.4 + .4 * j) for j, a in enumerate(L3)]); u = t - L3[2]; D['br'].pose((x, 0, 0), u, .8, 0) if u > 0 else D['br'].pose((0, 0, -30), -1)
    ges(D, (-4, -17, 10), (-6, 0, 6), 6200); fk(t, 2.6, ((-3.74, -16.34, 0.61), (-6.02, 0.0, 4.71)), ((-7.24, -17.48, 1.06), (-6.02, 0.0, 4.71)), 56, .05, None, None, 1, 0, .28 * ab)
HA = Z('S19.ende') + .22
@shot('r', HA, 'ivo')
def k22(D, t, T): fg(D['ivo'], t, [(0, dict(x=0, y=0, dreh=0, rumpf=(.42, 0, 0), kopf=(.15, 0, 0), aL=(1.2, .1), aR=(1.2, .1), bL=.6, bR=-.6, hoch=-.35)), (.35, {}), (.95, dict(kopf=(-.22, 0, 0), rumpf=(.25, 0, 0), aL=(.5, .4), aR=(.5, .4)), 'aus')], 'zu' if t < .5 else 'wut', (0, -.3)); null(D, T, 6.95, .9); D['krone'].pose(t, [(0, (0, -.4, 0), .8)]); kn(D, 300); fk(t, 1.3, ((.6, -6.6, 3.4), (0, -.3, 4.7)), ((.3, -5.4, 3.7), (0, -.3, 4.9)), 46, -.04)
# ------------------------------------------------ Die Null
KN = dict(misch(BEUGEN, RUHE, .25), beinL=(-1.35, 0, 0), wadeL=(1.45, 0, 0), beinR=(.10, 0, 0), wadeR=(1.45, 0, 0))
@shot('r', Z('S20') - .18, 'riese', 'ivo')
def s20(D, t, T): steh(D['ivo'], -2.3, -8.6, PI - .25, T, 0, 'wut', kopf=(-.32, 0, 0), aL=(.2, .3), aR=(.2, .3)); riese(D, .6, 1.0, T, {**BEUGEN, 'kopf': (-.55, 0, .10), 'hals': (-.2, 0, 0), **redet(T, 'S20')}, -.05); D['z0'].pose((-2.3, -8.6, 6.8), T); ges(D, (5, -15, 9), (.4, -4, 10), 2300); fk(t, 1.5, ((0.64, -16.0, 1.6), (-0.16, -2.4, 6.08)), ((0.48, -14.4, 1.68), (-0.08, -2.4, 6.4)), 54, .03)
@shot('r', Z('S21') - .16, 'ivo')
def s21(D, t, T): q = sanft((t - .3) / .6); steh(D['ivo'], 0, 0, .1, T, 0, 'ernst' if t < .5 else 'traurig', (0, -.4 + .7 * q), kopf=(-.10 + .20 * q, 0, .03)); null(D, T, 6.95, .9); kn(D, 260); fk(t, 1.8, *[NAHK, NAHK2], 42, .02)
@shot('r', Z('S22') - .18, 'riese')
def s22(D, t, T): riese(D, 0, 0, T, {**RUHE, 'brust': (.42, 0, 0), 'kopf': (.10, .06 * math.sin(T), .10), **redet(T, 'S22')}, .05); k = mon(D['riese']); ges(D, (k.x - 4.5, k.y - 9, k.z + 3), k, 850); fk(t, 2.6, ((k.x + 1.4, k.y - 12.0, k.z - 2.2), k), ((k.x + .5, k.y - 8.2, k.z - 1.0), k), 44, .04)
@shot('r', Z('S23') - .16, 'ivo')
def s23(D, t, T): steh(D['ivo'], 0, 0, -.05, T, 0, 'weint_redet' if t < 1.1 else 'traurig', (0, .2), kopf=(.10, 0, .05), blinz=False); null(D, T, 6.95, .8); kn(D, 240); fk(t, 1.6, *[NAHK2, ((.05, -3.7, 5.2), (0, 0, 5.45))], 42, .02)
@shot('r', Z('S24') - .55, 'riese')
def s24(D, t, T): q = sanft((t - .2) / .6); riese(D, 0, 0, T, {**RUHE, 'brust': (.36, 0, 0), 'kopf': (.10, 0, 0), 'oberarmR': (-.05 - 1.25 * q, .28, 0), 'unterarmR': (-.35 + .15 * q, 0, 0), **redet(T, 'S24')}, .1); ges(D, (-6, -14, 16), (0, -3, 12), 1700); fk(t, 1.5, ((1.76, -13.6, 5.92), (-0.48, -1.6, 9.12)), ((1.12, -12.0, 6.4), (-0.64, -1.6, 9.44)), 50, -.03)
DR = Z('S24.ende') + .05
@shot('r', DR, 'ivo', 'faecher')
def s25(D, t, T):  # er dreht sich um: die ganze Stadt hängt an ihm
    q = sanft((t - .10) / .55); D['faecher'].pose(-1, T=T); alle_an(D, klemm((t - .45) / .75)); steh(D['ivo'], IX, 0, -HP - PI * q * .82, T, 0, 'neutral' if t < .5 else 'schock', (0, -.2), kopf=(-.08, -.3 * q, 0), aL=(.25, .35), aR=(.25, .35), blinz=False); null(D, T, 6.95, 1.3); x = IX; ges(D, (x - 7, -9, 10), (x + 3, 0, 4.5), 2600); r = sanft(t / 2.4); fk(t, 2.4, ((x - 9.0, .8, 4.0), (x + 2, -.3, 4.8)), ((x - 11.0, .6, 12.5), (x + 9, -2.0, 2.6)), 58, .03, None, None, 1, 0, .05 * math.exp(-4 * abs(t - .9)), 0)
start(2.3)
