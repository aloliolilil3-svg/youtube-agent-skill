"""My Watch Turns Me Into MONSTERS (548), Teil 1."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.uhrwelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
FAUST = {**NULL, 'brust': (.15, .25, 0), 'kopf': (-.1, 0, 0), 'kiefer': (.5, 0, 0), 'oberarmL': (.5, -.5, 0), 'unterarmL': (-1.6, 0, 0), 'oberarmR': (-1.55, .15, 0), 'unterarmR': (-.1, 0, 0), 'fingerR': (1.2, 0, 0), 'fingerL': (1.2, 0, 0), 'beinL': (-.45, -.1, 0), 'beinR': (.35, .1, 0), 'wadeL': (.4, 0, 0)}
HOCH = {**NULL, 'brust': (-.25, 0, 0), 'kopf': (-.25, 0, 0), 'kiefer': (.6, 0, 0), 'oberarmL': (-2.7, -.25, 0), 'oberarmR': (-2.7, .25, 0), 'unterarmL': (-.35, 0, 0), 'unterarmR': (-.35, 0, 0), 'beinL': (-.2, -.15, 0), 'beinR': (.2, .15, 0)}
FALL = {**NULL, 'huefte': (.5, 0, 0), 'kiefer': (.7, 0, 0), 'oberarmL': (-.8, -1.2, 0), 'oberarmR': (-.9, 1.2, 0), 'unterarmL': (-.6, 0, 0), 'unterarmR': (-.6, 0, 0), 'beinL': (-1.1, -.2, 0), 'beinR': (-.5, .2, 0), 'wadeL': (1.0, 0, 0), 'wadeR': (.8, 0, 0)}
FLUG = {**NULL, 'huefte': (.9, 0, 0), 'hals': (-.4, 0, 0), 'kopf': (-.4, 0, 0), 'kiefer': (.7, 0, 0), 'oberarmL': (-1.0, -.5, 0), 'oberarmR': (-1.0, .5, 0), 'unterarmL': (-.5, 0, 0), 'unterarmR': (-.5, 0, 0), 'beinL': (.3, 0, 0), 'beinR': (.1, 0, 0), 'wadeL': (.5, 0, 0), 'wadeR': (.6, 0, 0)}
def macro(D, t, T, q, d, a=(.5, 2.7, -.6), b=(.25, 2.1, -.3), fov=38, roll=0.0, press=0.0, c=(1, .86, .7)):
    """Uhr ganz nah, der Finger dreht das Dreieck"""
    L = D['leo']; steh(L, 0, -4, 0, T, 0, 'ernst', (0, .8), kopf=(.2, 0, 0), aL=(1.45, -.38), aR=(1.0, .15)); drehe(L.dr, q); ges(D, (-3, -8, 9), (0, -5, 3), 420, c); uhrblick(D, L, t, d, a, b, fov, roll)
def klack(t, Z_, W, d=.13):
    """rastet zu den Zeiten Z_ auf die Werte W ein"""
    q = W[0]
    for z, a, b in zip(Z_, W, W[1:]):
        if t >= z: u = klemm((t - z) / d); q = lerp(a, b, 1 - (1 - u) ** 3 + .12 * math.sin(PI * u) * (1 - u))
    return q
# ------------------------------------------------ Die Uhr
@shot('p', 0.0, 'leo', 'fels_', 'br_')
def s01(D, t, T):
    q = klemm(t / .95); M = D['fels_']; riesig(M, 1.25); M.pose(1.7, lerp(3.6, 2.4, q), 0, -.06, .05, misch(SCHREI, FAUST, .35 * q)); L = D['leo']; steh(L, -1.3, -4.6, .12, T, 0, 'schrei', blinz=False, kopf=(-.05, 0, .1), aL=(1.55, -.30), aR=(.4, .45)); drehe(L.dr, .4); zeig(D['tri']); D['tri'].location = (1.2, 1.2, 8.0); D['tri'].scale = (5.6 + 1.2 * q,) * 3; D['tri'].rotation_euler = (0, .25 * q, 0); D['blitz'].location = (-1.4, -7.6, 3.4); D['blitz'].data.energy = 900; D['br'].pose((2.5, .5, 0), t + .15, 1.3, .35); ges(D, (-5, -13, 9), (0, 2, 7), 2600); fk(t, .95, ((-.3, -13.0, 1.1), (.2, 0, 7.4)), ((-.2, -12.0, 1.1), (.2, 0, 7.9)), 66, .06, None, None, 1.1, 2, .12)
@shot('p', .95, 'fels_', 'br_')
def s01b(D, t, T):
    q = klemm(t / .5); M = D['fels_']; riesig(M, 1.25); M.pose(.3, lerp(1.0, -2.6, q), 0, .1, .1, misch(FAUST, SCHREI, klemm((t - .35) / .4))); D['br'].pose((0, -3.4, 0), t - .18, 1.5, .5); ges(D, (-5, -13, 7), (0, -1, 8), 3000); D['blitz'].location = (0, -7, 9); D['blitz'].data.energy = 2500; fk(t, 1.6, ((1.8, -11.5, 1.6), (.2, 0, 9.4)), ((1.4, -10.4, 2.0), (.1, 0, 10.6)), 68, -.07, None, None, 1, 2, .35, 2.2)
@shot('p', 'S02', 'leo')
def s02(D, t, T): macro(D, t, T, klack(t, [.25, Z('S02~triangle') - Z('S02')], [.2, .4, .6]), 1.6)
@shot('p', Z('S02~pick') - .25, 'leo')
def s02b(D, t, T):
    L = D['leo']; steh(L, 0, -4, .08, T, 0, 'grinst', (0, .2), blinz=False, kopf=(.10, 0, -.06), aL=(1.75, -.52), aR=(1.0, .4)); drehe(L.dr, .6); D['blitz'].location = (.6, -6.6, 3.2); D['blitz'].data.energy = 260 + 500 * plopp(t, .3, .3); ges(D, (-4, -10, 7), (0, -4, 4.6), 500); fk(t, 1.0, ((-.9, -9.0, 3.0), (.1, -4, 4.3)), ((-.6, -8.0, 3.2), (.1, -4, 4.4)), 40, .05, None, None, .7)
@shot('p', 'S03', 'schl', 'fels_', 'br_')
def s03(D, t, T):
    z = Z('S03~monster') - Z('S03') - .30; q = klemm(t / z); A, B = D['schl'], D['fels_']; riesig(A, .55); riesig(B, .58); u = max(0, t - z - .10); B.pose(-2.7, lerp(-3.0, -2.2, klemm((t - z) / .15)), 0, PI / 2 + .25, 0, misch(RUHE, FAUST, klemm((t - z) / .12))); A.pose(lerp(6.5, 2.0, q) + 11 * u, -2.4, .9 * math.sin(PI * q) + 7 * u - 8 * u * u, -PI / 2 + .1 - 4 * u, 0, misch(FLUG, FALL, klemm(u * 6))); D['br'].pose((.6, -2.6, 2.0), t - z - .1, .8, .25); ges(D, (-1, -13, 7), (0, -2, 3), 1900); fk(t, 1.6, ((-.6, -13.8, 1.2), (.2, 0, 3.6)), ((-.2, -12.6, 1.2), (.4, 0, 3.7)), 48, .04, None, None, .9, 0, .16 * (t > z + .08), 1.5)
@shot('p', 'S04', 'schg', 'fels_', 'br_', 'br2_', 'ferne')
def s04(D, t, T):
    z = Z('S04~big', 2) - Z('S04') if False else .75; q = sanft(klemm(t / z)); A, B = D['schg'], D['fels_']; riesig(A, 4.0); riesig(B, 4.1); s = zitter(T, .25) * (t > z); A.pose(lerp(34, 13, q) + s[0], 62, 0, -PI / 2 + .35, 0, misch(JAGD_, STEMM_, klemm((t - z + .2) / .25))); B.pose(lerp(-34, -13, q) - s[1], 62, 0, PI / 2 - .35, 0, misch(JAGD_, STEMM_, klemm((t - z + .2) / .25))); D['br'].pose((0, 58, 20), t - z, 5.0, .6); D['blitz'].location = (0, 46, 30); D['blitz'].data.energy = 300000 * math.exp(-4 * max(0, t - z)) * (t > z); ges(D, (0, 6, 22), (0, 62, 26), 60000); fk(t, 1.9, ((1.0, -15.5, 1.6), (0, 40, 16.5)), ((.4, -14.0, 1.6), (0, 40, 18)), 56, -.04, None, None, .8, 0, .30 * (t > z), 1.2)
JAGD_ = misch(SCHREI, {'oberarmL': (-1.1, -.7, 0), 'oberarmR': (-1.3, .6, 0), 'unterarmL': (-.6, 0, 0), 'unterarmR': (-.5, 0, 0), 'huefte': (.35, 0, 0), 'bauch': (.2, 0, 0)}, .85)
STEMM_ = {**NULL, 'huefte': (.40, 0, 0), 'bauch': (.15, 0, 0), 'brust': (.12, 0, 0), 'kopf': (-.2, 0, 0), 'kiefer': (.7, 0, 0), 'oberarmL': (-1.6, -.15, 0), 'oberarmR': (-1.75, .15, 0), 'unterarmL': (-.25, 0, 0), 'unterarmR': (-.2, 0, 0), 'beinL': (-.6, 0, 0), 'beinR': (.35, 0, 0), 'wadeL': (.45, 0, 0), 'wadeR': (.2, 0, 0)}
@shot('p', 'S05', 'leo')
def s05(D, t, T):
    a = Z('S05~top') - Z('S05'); q = lerp(.8, .955, sanft(klemm((t - .3) / a))) + .006 * math.sin(T * 40) * klemm(t / a); macro(D, t, T, q, 2.6, (.3, 2.3, .3), (.05, 1.35, .28), 38, .05); D['blitz'].location = tuple(D['leo'].uhr.matrix_world @ Vector((0, -1.6, .8))); D['blitz'].data.energy = 14 * (1 + math.sin(T * 9))
@shot('p', Z('S05~must') - .05, 'leo')
def s05b(D, t, T):
    q = plopp(t, .1, .2); L = D['leo']; steh(L, 0, -4, .05, T, 0, 'angst', (0, .55), blinz=False, kopf=(.14, 0, 0), aL=(1.35, -.40), aR=(1.35 - .9 * q, .55 - .1 * q)); drehe(L.dr, .8); ges(D, (4, -10, 7), (0, -4, 4.6), 520); fk(t, 1.3, ((.9, -9.6, 5.8), (0, -4, 3.9)), ((.6, -8.6, 5.7), (0, -4, 4.0)), 42, -.05, None, None, .6)
# ------------------------------------------------ Der alte Alien
def huegelszene(D, T, al='traurig', le='neutral', bl=(0, 0), ab=(0, 0), aR=(1.35, .42), kA=(.12, 0, 0), kL=(0, 0, 0)):
    L, A = D['leo'], D['alter']; L.uhr.scale = (1,) * 3; steh(L, -1.75, -3.2, .75, T, 0, le, bl, kopf=kL, aL=(1.40, -.22), aR=(.1, .1)); steh(A, 1.75, -2.9, -.80, T, 3, al, ab, kopf=kA, aR=aR, aL=(.15, .1)); p = L.uhr.matrix_world @ Vector((0, -1.2, 0)); D['uhrl'].location = p; D['uhrl'].data.energy = 45
@shot('h', 'S06', 'leo', 'alter')
def s06(D, t, T): huegelszene(D, T, 'ernst', 'schock', (0, .6), (0, .6)); ges(D, (0, -11, 7), (0, -3, 4), 800); fk(t, 2.0, ((-.6, -11.4, 2.0), (0, -3, 3.9)), ((-.2, -9.4, 2.7), (0, -3, 3.6)), 50, .03, None, None, .5)
@shot('h', 'S07', 'leo', 'alter')
def s07(D, t, T): huegelszene(D, T, 'neutral', 'redet', (.3, -.2), kL=(-.1, 0, 0)); ges(D, (3, -10, 6), (-1.6, -3, 4.6), 560); fk(t, 2.5, ((2.5, -8.2, 5.4), (-1.6, -3.2, 4.3)), ((1.9, -7.8, 5.2), (-1.7, -3.2, 4.4)), 40, -.03, None, None, .5)
@shot('h', 'S08', 'leo', 'alter')
def s08(D, t, T): huegelszene(D, T, 'traurig', 'neutral', (.3, -.2), (0, .5 * klemm(t / .8)), kA=(.05 + .15 * klemm(t / .8), 0, 0)); ges(D, (-3, -10, 6), (1.7, -3, 4.6), 560); fk(t, 1.5, ((-1.6, -8.6, 4.4), (1.6, -2.9, 4.4)), ((-1.0, -7.8, 4.4), (1.6, -2.9, 4.5)), 38, .03, None, None, .4)
@shot('h', 'S09', 'alter')
def s09(D, t, T): A = D['alter']; steh(A, 1.75, -2.9, -.35, T, 3, 'weint', (0, .2), blinz=False, kopf=(.08, 0, 0), aR=(2.05, .55), aL=(.1, .1)); ges(D, (-2, -9, 6), (1.7, -3, 4.6), 480); fk(t, 1.3, ((.6, -7.4, 4.3), (1.6, -2.9, 4.45)), ((.7, -6.6, 4.3), (1.6, -2.9, 4.5)), 38, .02, None, None, .3)
# ------------------------------------------------ Der erste
@shot('p', 'S10', 'riss', 'leo', 'tim', 'br_')
def s10(D, t, T):
    z = Z('S10~ripped') - Z('S10') - .1; q = plopp(t, z, .35); D['riss'].location = (5, 190, 92); D['riss'].scale = (max(.02, 1.5 * q), 1, .5 + 1.0 * q); D['kalt'].data.energy = 2.6 * (1 - .5 * q); D['blitz'].location = (5, 60, 60); D['blitz'].data.color = (1, .3, .1); D['blitz'].data.energy = 500000 * q; steh(D['leo'], -1.5, -4.2, PI - .2, T, 0, 'schock', kopf=(-.35, 0, 0)); steh(D['tim'], 1.0, -4.6, PI + .2, T, 1, 'schock', kopf=(-.35, 0, 0), aL=(.1, .3)); ges(D, (0, -16, 8), (0, 0, 5), 900); fk(t, 1.7, ((.3, -13.2, 1.3), (1.4, 40, 21)), ((.2, -12.4, 1.3), (1.4, 40, 25)), 60, .05, None, None, .9, 0, .35 * (t > z), 1.6)
@shot('p', 'S11', 'schl', 'menge', 'br_', 'riss')
def s11(D, t, T):
    z = .55; q = klemm(t / z); D['riss'].location = (20, 190, 100); A = D['schl']; riesig(A, 1.5); A.pose(.8, 6.0, 26 * (1 - q * q), -.05, 0, misch(FALL, misch(BEUGEN, SCHREI, klemm((t - z - .35) / .4)), klemm((t - z + .1) / .15))); D['br'].pose((.8, 5.0, 0), t - z, 2.6, .9); D['menge'].location = (0, -4.6 - 5.5 * t, 0); D['menge'].rotation_euler = (0, 0, 0); ges(D, (-6, -13, 10), (0, 5, 9), 5200); fk(t, 2.8, ((-1.4, -15.4, 1.4), (.6, 0, 7.4)), ((-1.0, -13.8, 1.4), (.6, 0, 9.6)), 62, -.05, None, None, 1, 0, .55 * (t > z), 1.7)
@shot('p', 'S12', 'leo')
def s12(D, t, T): macro(D, t, T, klack(t, [Z('S12~triangle') - Z('S12') - .1], [.2, .4]), 1.1, (-.4, 2.2, -.5), (-.2, 1.8, -.2), 38, -.08)
@shot('p', 'S13', 'leo', 'fels_', 'br_')
def s13(D, t, T):
    z = .28; M = D['fels_']; riesig(M, 1.5); an = t >= z; zeig(M.w, an); zeig(D['leo'].w, not an); lauf(D['leo'], 0, -1.0 - 3 * t, 0, T, 13, .9, 'wut', arme=(1.6, -.8)); M.pose(0, -1.0, 0, .05, 0, misch(BEUGEN, SCHREI, klemm((t - z - .15) / .45))); verwandle(D, (0, -1.6, 7), t - z, 8, .55, 90000); D['br'].pose((0, -1, 0), t - z, 2.0, .6); ges(D, (-5, -13, 9), (0, -1, 9), 4200); fk(t, 1.6, ((.9, -13.2, 1.3), (0, 0, 7.6)), ((.6, -11.6, 1.4), (0, 0, 10.4)), 66, .07, None, None, 1, 0, .4 * an, 2)
@shot('p', 'S14', 'schl', 'fels_', 'br_', 'riss')
def s14(D, t, T):
    z = Z('S14~back') - Z('S14') - .25; A, B = D['schl'], D['fels_']; riesig(A, 1.5); riesig(B, 1.5); u = max(0, t - z); D['riss'].location = (8, 190, 92); q = klemm((t - z + .22) / .22); B.pose(-1.0, 3.0, 0, PI - .25, 0, misch(misch(HOCH, {'huefte': (-.2, 0, 0)}, 1), {**HOCH, 'oberarmL': (-1.5, -.2, 0), 'oberarmR': (-1.5, .2, 0), 'brust': (.35, 0, 0)}, q)); A.pose(-.8 + 9 * u, 4.6 + 95 * u, 15.0 + 62 * u, .4 + 7 * u, 1.35 + 4 * u, FALL); D['br'].pose((-1, 3, 0), t - z, 1.6, .5); ges(D, (-8, -12, 9), (0, 3, 10), 5200); fk(t, 1.7, ((1.6, -14.6, 1.5), (-.4, 3, 9.5)), ((1.2, -13.4, 1.5), (1.6, 12, 17)), 64, -.05, None, None, 1, 0, .3 * (t > z), 2)
# ------------------------------------------------ Der zweite
@shot('p', 'S15', 'schg', 'leo', 'tim', 'br_')
def s15(D, t, T):
    q = sanft(klemm(t / 2.2)); M = D['schg']; riesig(M, 8.5); geh(M, 4, lerp(165, 140, q), -.03, T, 2.4, .4, misch(BEUGEN, SCHREI, klemm((t - 1.3) / .6))); b = abs(math.sin(T * 2.4)) < .25; steh(D['leo'], -1.9, -4.4, PI - .15, T, 0, 'schock', kopf=(-.35, 0, 0)); steh(D['tim'], .5, -4.8, PI + .15, T, 1, 'angst', kopf=(-.35, 0, 0), aL=(1.2, .2)); D['asche'] and None; ges(D, (0, 20, 60), (4, 140, 60), 900000); fk(t, 2.9, ((.2, -14.4, 1.2), (1.2, 40, 19)), ((0, -13.0, 1.2), (1.6, 40, 25)), 62, .04, None, None, .8, 0, .16, 0)
@shot('p', 'S16', 'leo')
def s16(D, t, T): macro(D, t, T, klack(t, [Z('S16~turned') - Z('S16')], [.4, .6]), .8, (.5, 2.1, -.5), (.2, 1.6, -.2), 38, .08, c=(1, .6, .4))
@shot('p', Z('S16~again') - .10, 'leo', 'schg', 'br_')
def s16b(D, t, T):
    M = D['schg']; riesig(M, 7.0); atme(M, 8, 130, -.05, T, SCHREI); L = D['leo']; h = 9 * t - 5 * t * t; L.pose(-.6, -3 - 2 * t, z=0, dreh=.15, hoch=max(0, h), bL=.9, bR=-.6, aL=(2.2, -.2), aR=(-.7, .5), rumpf=(-.1, 0, 0), kopf=(-.1, 0, 0)); L.gesichtsbild('schrei', (0, 0)); D['br'].pose((-.6, -3, 0), t, .9, .4); ges(D, (-4, -13, 5), (0, -4, 6), 1700); fk(t, .8, ((.6, -11.8, .9), (-.2, 0, 5.2)), ((.5, -11.4, .9), (-.2, 0, 8.6)), 62, -.06, None, None, 1, 0, .08)
@shot('p', 'S17', 'leo', 'glut', 'br_')
def s17(D, t, T):
    z = .16; M = D['glut']; riesig(M, 1.5); an = t >= z; zeig(M.w, an); L = D['leo']; zeig(L.w, not an); L.pose(0, 0, z=0, hoch=11, aL=(2.2, -.2), aR=(-.7, .5), bL=.9, bR=-.5); L.gesichtsbild('schrei', (0, 0)); q = plopp(t, z, .4); f = .55 * math.sin((t - z) * 8) * klemm((t - z) / .4); fluegelschlag(M, lerp(-1.2, .25, q) + f); M.pose(0, 0, 6.5 + .5 * math.sin(t * 8), .04, 0, misch(FALL, misch(SCHREI, {'beinL': (.2, 0, 0), 'beinR': (.35, 0, 0), 'wadeL': (.5, 0, 0), 'wadeR': (.6, 0, 0)}, 1), q)); verwandle(D, (0, -1.5, 15), t - z, 9, .5, 70000); D['wellel'].location = (0, -6, 14); D['wellel'].data.color = (1, .45, .12); D['wellel'].data.energy = 16000 * q; ges(D, (-5, -14, 8), (0, 0, 15), 5200); fk(t, .95, ((.4, -14.5, 3.0), (0, 0, 13.4)), ((.2, -13.4, 3.0), (0, 0, 15.6)), 78, .06, None, None, 1, 0, .25 * an, 2)
@shot('p', Z('S17') + .95, 'glut', 'schg', 'br_')
def s17b(D, t, T):
    z = .22; M = D['schg']; riesig(M, 6.0); u = max(0, t - z); M.pose(3, 115 + 8 * u, 0, -.05, 0, misch(SCHREI, misch(FALL, {'brust': (-.5, .3, 0), 'huefte': (-.35, 0, 0), 'kopf': (-.4, 0, 0)}, 1), klemm(u * 5))); G = D['glut']; riesig(G, 2.6); y = lerp(6, 98, klemm(t / z)); G.pose(lerp(-6, 2, klemm(t / z)), y, lerp(3, 26, klemm(t / z)), PI, 0, FLUG); fluegelschlag(G, .5); zeig(G.w, t < z + .04); D['blitz'].location = (3, 88, 44); D['blitz'].data.color = (1, .5, .15); D['blitz'].data.energy = 2600000 * math.exp(-2.5 * u) * (t > z); D['br'].pose((3, 96, 40), t - z, 9, .9); fk(t, .8, ((0, -14, 2.0), (1, 40, 17)), ((0, -13, 2.0), (1, 40, 18)), 64, -.05, None, None, 1, 0, .5 * (t > z), 2)
# ------------------------------------------------ Gewonnen?
@shot('p', 'S18', 'tim', 'br_')
def s18(D, t, T):
    h = abs(math.sin(t * 6.5)); steh(D['tim'], 0, -4.5, .05, T, 1, 'laecheln' if t < .15 else 'grinst', blinz=False, kopf=(-.15, 0, .08 * math.sin(t * 6)), aL=(2.6 + .2 * math.sin(t * 9), .3), aR=(2.7 - .2 * math.sin(t * 9), .28)); laufz_(D['tim'], .9 * h); ges(D, (-3, -11, 6), (0, -4, 4), 800); D['wellel'].location = (5, 2, 9); D['wellel'].data.color = (1, .55, .2); D['wellel'].data.energy = 2600; fk(t, 1.6, ((.7, -10.4, 1.7), (0, -4, 4.1)), ((.5, -9.4, 1.9), (0, -4, 4.3)), 48, .06, None, None, .9)
def laufz_(F, z): F.w.location.z += z
@shot('p', 'S19', 'leo', 'tim')
def s19(D, t, T):
    q = plopp(t, .15, .3); steh(D['leo'], -.9, -4.0, .35, T, 0, 'laecheln', (.3, .3), kopf=(.05, 0, .15), aL=(1.2 * q, .55), aR=(.1, .15)); steh(D['tim'], 1.25, -4.3, -.45, T, 1, 'laecheln', (-.3, -.4), kopf=(-.2, 0, -.15), aR=(2.4 * q, .2), aL=(.2, .2)); D['sonne'].data.energy = 7; ges(D, (-3, -11, 6), (0, -4, 4), 700); fk(t, 1.3, ((-.4, -11.2, 2.6), (.1, -4, 3.9)), ((-.2, -10.4, 2.8), (.1, -4, 3.9)), 46, -.03, None, None, .5)
# ------------------------------------------------ Der Sonnenfresser
SO = (24, 225, 96)
@shot('p', 'S20', 'sonneo', 'biss', 'leo', 'tim')
def s20(D, t, T):
    a = Z('S20~dark') - Z('S20') - .15; q = sanft(klemm((t - .1) / (a + .9))); welt(D, lerp(1.1, .22, q)); D['sonne'].data.energy = lerp(6, .3, q); D['kalt'].data.energy = lerp(2.6, 1.3, q); [setattr(D[k], 'location', v) for k, v in (('sonneo', SO), ('biss', (lerp(SO[0] - 26, SO[0] - 2.4, q), SO[1] - 4, lerp(SO[2] + 12, SO[2] + 1.0, q))))]; steh(D['leo'], -1.6, -4.3, PI - .3, T, 0, 'schock', kopf=(-.35 * klemm((t - .5) / .3), 0, 0), aL=(.2, .1)); steh(D['tim'], .7, -4.7, PI - .1, T, 1, 'angst', kopf=(-.35 * klemm((t - .7) / .3), 0, 0)); ges(D, (0, -16, 8), (0, 0, 5), lerp(900, 260, q), (.7, .85, 1)); fk(t, 2.3, ((.3, -13.6, 1.4), (4.0, 40, 17)), ((.2, -12.6, 1.4), (4.4, 40, 20)), 60, .03, None, None, .6)
@shot('p', 'S21', 'sf', 'leo', 'tim', 'br_')
def s21(D, t, T):
    q = sanft(klemm(t / 1.6)); dunkel(D, .30); sonnenriese(D, 2, lerp(190, 170, q), -.02, T, 12.5, misch(BEUGEN, SCHREI, klemm((t - .45) / .5)), lerp(-30, 0, q), 6000000); steh(D['leo'], -1.7, -4.4, PI - .15, T, 0, 'schock', kopf=(-.35, 0, 0)); steh(D['tim'], .6, -4.8, PI + .1, T, 1, 'angst', kopf=(-.35, 0, 0), aL=(1.3, .2)); ges(D, (0, -16, 8), (0, 0, 5), 300, (.7, .85, 1)); fk(t, 1.9, ((.3, -14.0, 1.2), (.8, 40, 19)), ((.2, -12.6, 1.2), (.8, 40, 23)), 66, -.04, None, None, .9, 0, .30, .6)
@shot('p', 'S22', 'leo')
def s22(D, t, T):
    dunkel(D, .4); Q = [.15, .55, .95, 1.35]; macro(D, t, T, klack(t, Q, [.2, .4, .6, .8, .92], .16), 2.4, (.6, 2.8, -.7), (.1, 1.5, .1), 38, .07 * math.sin(t * 2), c=(1, .6, .35)); D['blitz'].location = tuple(D['leo'].uhr.matrix_world @ Vector((.5, -2, 0))); D['blitz'].data.energy = 30
@shot('p', 'S23', 'leo', 'stern', 'br_')
def s23(D, t, T):
    z = .12; q = sanft(klemm((t - z) / .8)); dunkel(D, .55); M = D['stern']; riesig(M, lerp(1.5, 5.4, q)); an = t >= z; zeig(M.w, an); zeig(D['leo'].w, not an); steh(D['leo'], 0, 8, 0, T, 0, 'schrei', aL=(1.6, -.3)); M.pose(0, lerp(10, 40, q), 0, .03, 0, misch(BEUGEN, SCHREI, klemm((t - .45) / .45))); verwandle(D, (0, lerp(8, 30, q), lerp(8, 34, q)), t - z, 22, .8, 900000); D['br'].pose((0, 16, 0), t - z, 5, .7); ges(D, (-12, 2, 16), (0, 40, 40), 90000); fk(t, 1.5, ((.8, -14.6, 1.3), (0, 20, 13)), ((.5, -13.8, 1.3), (0, 20, 21.5)), 72, .06, None, None, 1, 0, .35, .8)
@shot('p', 'S24', 'stern', 'sf', 'br_', 'br2_')
def s24(D, t, T):
    z = Z('S24~hit') - Z('S24') + .06; q = klemm((t - z + .22) / .22); u = max(0, t - z); dunkel(D, .45); A = {**SCHREI, 'brust': (.2, lerp(.6, -.7, q), 0), 'oberarmR': (-1.5, lerp(1.5, -.5, q), 0), 'unterarmR': (-.3, 0, 0), 'fingerR': (1.2, 0, 0), 'huefte': (.2, 0, 0)}; sonnenriese(D, 25, 92, -PI / 2 + .55, T, 7.0, A, 0, 1600000); M = D['stern']; riesig(M, 5.0); M.pose(-9 - 60 * u, 78 - 10 * u, 6 * math.sin(min(PI, u * 5)), PI / 2 - .3, -1.2 * klemm(u * 3), misch(STEMM_, FALL, klemm(u * 6))); D['br'].pose((-6, 74, 40), t - z, 7, .8); D['blitz'].location = (-6, 62, 42); D['blitz'].data.color = (1, .7, .3); D['blitz'].data.energy = 2200000 * math.exp(-4 * u) * (t > z); ges(D, (-14, 20, 30), (0, 80, 36), 160000); fk(t, 1.3, ((0, -15, 1.8), (.6, 40, 19)), ((0, -14.4, 1.8), (.6, 40, 20)), 68, -.05, None, None, 1, 0, .8 * (t > z), 2)
@shot('p', 'S25', 'stern', 'br_', 'br2_', 'menge')
def s25(D, t, T):
    z = .16; u = t - z; dunkel(D, .5); M = D['stern']; riesig(M, 2.6); q = klemm(t / z); M.pose(0, lerp(40, 15, q), lerp(26, 1.6, q), 0, 1.45, misch(FALL, {'oberarmL': (-2.4, -.6, 0), 'oberarmR': (-2.2, .6, 0)}, 1)); D['br'].pose((0, 6, 0), u, 4.0, 1.0); D['br2'].pose((0, -2, 0), u - .08, 2.6, .8); D['menge'].location = (0, -30, 0); D['blitz'].location = (0, -2, 9); D['blitz'].data.energy = 60000 * math.exp(-5 * max(0, u)) * (u > 0); ges(D, (-6, -13, 9), (0, 5, 4), 5200, (1, .7, .45)); fk(t, 1.1, ((.8, -15.0, 1.6), (0, 0, 5.4)), ((.7, -14.2, 1.6), (0, 0, 5.6)), 62, .08, None, None, 1, 0, 1.0 * (u > 0), 2.4)
@shot('p', 'S26', 'leo', 'krater', 'schb_')
def s26(D, t, T):
    dunkel(D, .7); D['krater'].location = (0, -3, 0); L = D['leo']; hocke(L, 0, -3.0, .1, 1.0, 'traurig', kopf=(.35 - .35 * klemm((t - .5) / .5), 0, .1), aL=(.75, .25), aR=(.55, .35), blick=(0, .4)); D['schb'].pose((0, -3, 0), t + .1, .8); ges(D, (3, -9, 8), (0, -3, 2), 700, (1, .75, .5)); D['sflicht'].location = (0, 40, 40); D['sflicht'].data.energy = 160000; fk(t, 1.6, ((.6, -10.6, 9.4), (0, -3, 1.4)), ((.4, -9.6, 7.0), (0, -3, 2.0)), 54, .06, None, None, .7)
@shot('p', 'S27', 'leo')
def s27(D, t, T):
    dunkel(D, .4); n = int(klemm((t - .15) / 1.0) * 4.99); [zeig(m, i > n or i == 0) for i, m in enumerate(D['leo'].mk)]; macro(D, t, T, .92, 1.8, (.35, 2.4, -.2), (.05, 1.25, .3), 38, -.05, c=(1, .6, .35))
@shot('p', Z('S28') - .10, 'leo', 'sf')
def s28(D, t, T):
    dunkel(D, .4); L = D['leo']; [zeig(m, i == 0) for i, m in enumerate(L.mk)]; drehe(L.dr, .92 + .05 * klemm((t - .2) / .9)); q = klemm(t / 1.2); steh(L, -.75, -4.4, .10, T, 0, 'angst' if t < .55 else 'ernst', (0, .5 if t < .55 else -.1), blinz=False, kopf=(.12 - .14 * klemm((t - .45) / .2), 0, .05), aL=(1.70, -.50), aR=(1.25, .55)); sonnenriese(D, 5, 70, -.08, T, 5.4, misch(BEUGEN, SCHREI, klemm((t - .55) / .35)), 0, 900000); D['blitz'].location = (-.2, -6.8, 3.4); D['blitz'].data.color = (.8, .95, 1); D['blitz'].data.energy = 160; ges(D, (-4, -10, 7), (-.7, -4, 4.6), 380, (1, .7, .45)); fk(t, 1.9, ((.2, -10.4, 1.5), (.3, 0, 6.6)), ((0, -9.4, 1.8), (.2, 0, 6.9)), 58, -.06, None, None, .8, 0, .08, 0)
if __name__ == '__main__': start(1.3)
