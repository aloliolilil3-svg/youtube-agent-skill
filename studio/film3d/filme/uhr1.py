"""My Watch Turns Me Into MONSTERS (548), Teil 1 – als Film mit Dialogen, kein Erzähler."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.uhrsprech import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
GREIF_ = {**SCHREI, 'huefte': (.55, 0, 0), 'bauch': (.25, 0, 0), 'kopf': (-.35, 0, 0), 'oberarmR': (-1.75, .1, 0), 'unterarmR': (-.15, 0, 0), 'fingerR': (-.4, 0, 0), 'oberarmL': (-.5, -.9, 0)}
SO = (24, 225, 96)
# ---- Das kleine Monster
@shot('p', 0.0, 'leo', 'fels_', 'br_')
def s01(D, t, T):
    q = klemm(t / 1.5); M = D['fels_']; riesig(M, 1.25); M.pose(1.7, lerp(3.6, 2.4, q), 0, -.06, .05, misch(SCHREI, FAUST, .35 * q)); L = D['leo']; steh(L, -1.5, -4.9, .10, T, 0, 'schrei', blinz=False, kopf=(-.05, 0, .1), aL=(.42, .50), aR=(.4, .45)); drehe(L.dr, .2); zeig(D['tri']); D['tri'].location = (1.2, 1.2, 8.0); D['tri'].scale = (5.6 + 1.2 * q,) * 3; D['tri'].rotation_euler = (0, .25 * q, 0); D['blitz'].location = (-1.4, -7.6, 3.4); D['blitz'].data.energy = 900; D['br'].pose((2.5, .5, 0), t + .15, 1.3, .35); ges(D, (-5, -13, 9), (0, 2, 7), 2600); fk(t, 1.5, ((-.3, -13.0, 1.1), (.2, 0, 7.4)), ((-.2, -12.0, 1.1), (.2, 0, 7.9)), 66, .06, None, None, 1.1, 2, .12)
@shot('p', Z('S01.ende') - .02, 'fels_', 'br_')
def s01b(D, t, T):
    q = klemm(t / .5); M = D['fels_']; riesig(M, 1.25); M.pose(.3, lerp(1.0, -2.6, q), 0, .1, .1, misch(FAUST, SCHREI, klemm((t - .35) / .4))); D['br'].pose((0, -3.4, 0), t - .18, 1.5, .5); ges(D, (-5, -13, 7), (0, -1, 8), 3000); D['blitz'].location = (0, -7, 9); D['blitz'].data.energy = 2500; fk(t, 1.6, ((1.8, -11.5, 1.6), (.2, 0, 9.4)), ((1.4, -10.4, 2.0), (.1, 0, 10.6)), 68, -.07, None, None, 1, 2, .35, 2.2)
@shot('p', Z('S02') - .30, 'fels_', 'schl')
def s02(D, t, T):
    M, A = D['fels_'], D['schl']; riesig(M, 1.3); riesig(A, 1.0); M.pose(-.6, 0, 0, .10, .08 * klemm(t / .5), misch(misch(RUHE, BEUGEN, .35), FAUST, .25)); A.pose(5.5, -7.5, 0, PI + .5, 0, misch(RUHE, SCHREI, .3)); monsterlicht(D, M, 700, (.8, .9, 1)); kopf_nah(D, M, t, 2.6, (1.0, -8.2, -2.6), (.6, -6.4, -1.8), 50, .05)
@shot('p', Z('S02.ende') + .05, 'schl', 'fels_', 'br_')
def s03(D, t, T):
    z = .42; q = klemm(t / z); A, B = D['schl'], D['fels_']; riesig(A, .55); riesig(B, .58); u = max(0, t - z - .10); B.pose(-2.7, lerp(-3.0, -2.2, klemm((t - z) / .15)), 0, PI / 2 + .25, 0, misch(RUHE, FAUST, klemm((t - z) / .12))); A.pose(lerp(6.5, 2.0, q) + 11 * u, -2.4, .9 * math.sin(PI * q) + 7 * u - 8 * u * u, -PI / 2 + .1 - 4 * u, 0, misch(FLUG, FALL, klemm(u * 6))); D['br'].pose((.6, -2.6, 2.0), t - z - .1, .8, .25); ges(D, (-1, -13, 7), (0, -2, 3), 1900); fk(t, 1.6, ((-.6, -13.8, 1.2), (.2, 0, 3.6)), ((-.2, -12.6, 1.2), (.4, 0, 3.7)), 48, .04, None, None, .9, 0, .16 * (t > z + .08), 1.5)
# ---- Brüder
@shot('p', Z('S03') - .25, 'tim', 'br_')
def s04(D, t, T):
    h = abs(math.sin(t * 6.5)); steh(D['tim'], 0, -4.5, .05, T, 1, 'laecheln' if t < .15 else 'grinst', blinz=False, kopf=(-.15, 0, .08 * math.sin(t * 6)), aL=(2.6 + .2 * math.sin(t * 9), .3), aR=(2.7 - .2 * math.sin(t * 9), .28)); laufz_(D['tim'], .9 * h); ges(D, (-3, -11, 6), (0, -4, 4), 800); D['wellel'].location = (5, 2, 9); D['wellel'].data.color = (1, .55, .2); D['wellel'].data.energy = 2600; fk(t, 1.6, ((.7, -10.4, 1.7), (0, -4, 4.1)), ((.5, -9.4, 1.9), (0, -4, 4.3)), 48, .06, None, None, .9)
@shot('p', Z('S04') - .08, 'leo', 'tim')
def s05(D, t, T):
    q = plopp(t, .1, .3); zwei(D, T, 'neutral', 'laecheln', kL=(.12, 0, .15 + .10 * math.sin(T * 5) * klemm(t / .3)), aL=(1.35 * q, -.1), aR=(.2, .2)); drehe(D['leo'].dr, .2); auf_leo(D, t, 2.4, weit=1.2)
@shot('p', Z('S04~one') - .06, 'leo')
def s05b(D, t, T):
    macro(D, t, T, klack(t, [.12, .62], [.2, .4, .6]), 1.6)
@shot('p', Z('S05') - .08, 'leo', 'tim')
def s06(D, t, T):
    q = plopp(t, .1, .25); zwei(D, T, 'neutral', 'grinst', bt=(-.35, .1), aL=(1.15, .05), tR=(1.55 * q, .25)); auf_tim(D, t, 2.0)
@shot('p', Z('S05~at') - .06, 'leo')
def s06b(D, t, T):
    q = lerp(.8, .955, sanft(klemm(t / 1.0))) + .006 * math.sin(T * 40) * klemm(t / 1.0); macro(D, t, T, q, 1.6, (.3, 2.3, .3), (.05, 1.35, .28), 38, .05); D['blitz'].location = tuple(D['leo'].uhr.matrix_world @ Vector((0, -1.6, .8))); D['blitz'].data.energy = 14 * (1 + math.sin(T * 9))
@shot('p', Z('S06') - .08, 'leo', 'tim')
def s07(D, t, T):
    q = plopp(t, .02, .22); zwei(D, T, 'wut_redet', 'schock', kL=(.10, 0, .2), aL=(1.35 - .9 * q, -.35 + .9 * q), aR=(1.2 * q, .5), tR=(1.5 * (1 - q), .25)); drehe(D['leo'].dr, .8); beide(D, t, 1.8, .05)
# ---- Der Alte auf dem Hügel (Erinnerung)
@shot('h', Z('S07') - .85, 'leo', 'alter')
def s08(D, t, T): huegelszene(D, T, 'ernst', 'schock', (0, .6), (0, .6)); ges(D, (0, -11, 7), (0, -3, 4), 800); fk(t, 2.0, ((-.4, -12.6, 2.4), (0, -3, 3.9)), ((-.1, -11.0, 3.0), (0, -3, 3.7)), 54, .03, None, None, .5)
@shot('h', Z('S07') - .08, 'leo', 'alter')
def s08b(D, t, T): huegelszene(D, T, 'neutral', 'neutral', (.3, -.2), kL=(-.1, 0, 0)); ges(D, (3, -10, 6), (-1.6, -3, 4.6), 560); fk(t, 2.5, ((2.5, -8.2, 5.4), (-1.6, -3.2, 4.3)), ((1.9, -7.8, 5.2), (-1.7, -3.2, 4.4)), 40, -.03, None, None, .5)
@shot('h', Z('S08') - .15, 'leo', 'alter')
def s09(D, t, T): huegelszene(D, T, 'traurig', 'neutral', (.3, -.2), (0, .5 * klemm(t / .8)), kA=(.05 + .15 * klemm(t / .8), 0, 0)); ges(D, (-3, -10, 6), (1.7, -3, 4.6), 560); fk(t, 3.0, ((-1.6, -8.6, 4.4), (1.6, -2.9, 4.4)), ((-1.0, -7.8, 4.4), (1.6, -2.9, 4.5)), 38, .03, None, None, .4)
@shot('h', Z('S09') - .12, 'leo', 'alter')
def s10(D, t, T): huegelszene(D, T, 'neutral', 'traurig', (.3, -.2), kL=(-.1, 0, 0)); ges(D, (3, -10, 6), (-1.6, -3, 4.6), 560); fk(t, 2.5, ((1.7, -7.8, 4.2), (-1.6, -3.2, 4.3)), ((1.4, -7.2, 4.3), (-1.7, -3.2, 4.4)), 40, -.03, None, None, .5)
@shot('h', Z('S09.ende') + .02, 'alter')
def s10b(D, t, T): A = D['alter']; steh(A, 1.75, -2.9, -.35, T, 3, 'weint', (0, .2), blinz=False, kopf=(.08, 0, 0), aR=(2.05, .55), aL=(.1, .1)); ges(D, (-2, -9, 6), (1.7, -3, 4.6), 480); fk(t, 1.3, ((.6, -7.4, 4.3), (1.6, -2.9, 4.45)), ((.7, -6.6, 4.3), (1.6, -2.9, 4.5)), 38, .02, None, None, .3)
# ---- Der Riss, das große Monster
@shot('p', Z('S09.ende') + .85, 'riss', 'leo', 'tim', 'br_')
def s11(D, t, T):
    z = .22; q = plopp(t, z, .35); D['riss'].location = (5, 190, 92); D['riss'].scale = (max(.02, 1.5 * q), 1, .5 + 1.0 * q); D['kalt'].data.energy = 2.6 * (1 - .5 * q); D['blitz'].location = (5, 60, 60); D['blitz'].data.color = (1, .3, .1); D['blitz'].data.energy = 500000 * q; steh(D['leo'], -1.5, -4.2, PI - .2, T, 0, 'schock', kopf=(-.35, 0, 0)); steh(D['tim'], 1.0, -4.6, PI + .2, T, 1, 'schock', kopf=(-.35, 0, 0), aL=(.1, .3)); ges(D, (0, -16, 8), (0, 0, 5), 900); fk(t, 1.7, ((.3, -13.2, 1.3), (1.4, 40, 21)), ((.2, -12.4, 1.3), (1.4, 40, 25)), 60, .05, None, None, .9, 0, .35 * (t > z), 1.6)
@shot('p', Z('S10') - .30, 'schg', 'leo', 'tim', 'br_')
def s12(D, t, T):
    q = sanft(klemm(t / 1.6)); M = D['schg']; riesig(M, 10.5); geh(M, 1, lerp(150, 135, q), -.03, T, 2.4, .4, misch(misch(BEUGEN, SCHREI, .35), SCHREI, klemm((t - (Z('S10.ende') - Z('S10') + .30)) / .3))); b = abs(math.sin(T * 2.4)) < .25; steh(D['leo'], -2.7, -4.0, PI - .3, T, 0, 'schock', kopf=(-.35, 0, 0)); steh(D['tim'], 2.5, -4.4, PI + .3, T, 1, 'angst', kopf=(-.35, 0, 0), aL=(.4, .3)); ges(D, (-30, 60, 60), (1, 135, 70), 700000); fk(t, 2.9, ((.1, -15.4, 1.2), (.3, 40, 20)), ((0, -14.2, 1.2), (.3, 40, 26)), 66, .04, None, None, .8, 0, .16, 0)
@shot('p', Z('S11') - .06, 'leo', 'tim', 'schg')
def s13(D, t, T):
    riesig(D['schg'], 8.0); atme(D['schg'], 6, 130, -.05, T, SCHREI); steh(D['leo'], -1.1, -5.0, .12, T, 0, 'schrei', blinz=False, kopf=(0, 0, .15), aL=(.9, .7), aR=(1.4, .3)); lauf(D['tim'], 1.7, -3.6 + 1.0 * t, PI - .5, T, 14, .9, 'schock'); ges(D, (-3, -12, 6), (-1, -5, 4.4), 700); fk(t, 1.3, ((.3, -13.2, 1.7), (0, 0, 5.6)), ((.1, -12.2, 1.7), (0, 0, 5.8)), 56, .06, None, None, .9, 0, .10, .3)
@shot('p', Z('S11~big') - .10, 'leo')
def s13b(D, t, T):
    macro(D, t, T, klack(t, [.35], [.4, .6], .25), 1.2, (.5, 2.1, -.5), (.2, 1.6, -.2), 38, .08, c=(1, .6, .4))
@shot('p', Z('S11.ende') + .02, 'leo', 'schg', 'br_')
def s14(D, t, T):
    M = D['schg']; riesig(M, 7.0); atme(M, 8, 130, -.05, T, SCHREI); L = D['leo']; h = 9 * t - 5 * t * t; L.pose(-.6, -3 - 2 * t, z=0, dreh=.15, hoch=max(0, h), bL=.9, bR=-.6, aL=(2.2, -.2), aR=(-.7, .5), rumpf=(-.1, 0, 0), kopf=(-.1, 0, 0)); L.gesichtsbild('schrei', (0, 0)); D['br'].pose((-.6, -3, 0), t, .9, .4); ges(D, (-4, -13, 5), (0, -4, 6), 1700); fk(t, .8, ((.6, -11.8, .9), (-.2, 0, 5.2)), ((.5, -11.4, .9), (-.2, 0, 8.6)), 62, -.06, None, None, 1, 0, .08)
@shot('p', Z('S12') - .42, 'leo', 'glut', 'br_')
def s15(D, t, T):
    z = .16; M = D['glut']; riesig(M, 1.5); an = t >= z; zeig(M.w, an); L = D['leo']; zeig(L.w, not an); L.pose(0, 0, z=0, hoch=11, aL=(2.2, -.2), aR=(-.7, .5), bL=.9, bR=-.5); L.gesichtsbild('schrei', (0, 0)); q = plopp(t, z, .4); f = .55 * math.sin((t - z) * 8) * klemm((t - z) / .4); fluegelschlag(M, lerp(-1.2, .25, q) + f); M.pose(0, 0, 6.5 + .5 * math.sin(t * 8), .04, 0, misch(FALL, misch(misch(RUHE, SCHREI, .7), {'beinL': (.2, 0, 0), 'beinR': (.35, 0, 0), 'wadeL': (.5, 0, 0), 'wadeR': (.6, 0, 0)}, 1), q)); verwandle(D, (0, -1.5, 15), t - z, 9, .5, 9000); D['wellel'].location = (0, -6, 14); D['wellel'].data.color = (1, .45, .12); D['wellel'].data.energy = 3500 * q; ges(D, (-5, -14, 8), (0, 0, 15), 2200); fk(t, 1.5, ((.4, -14.5, 3.0), (0, 0, 13.4)), ((.2, -13.4, 3.0), (0, 0, 15.6)), 78, .06, None, None, 1, 0, .25 * an, 2)
@shot('p', Z('S12.ende') - .02, 'glut', 'schg', 'br_')
def s16(D, t, T):
    z = .22; M = D['schg']; riesig(M, 6.0); u = max(0, t - z); M.pose(3, 115 + 8 * u, 0, -.05, 0, misch(SCHREI, misch(FALL, {'brust': (-.5, .3, 0), 'huefte': (-.35, 0, 0), 'kopf': (-.4, 0, 0)}, 1), klemm(u * 5))); G = D['glut']; riesig(G, 2.6); y = lerp(6, 98, klemm(t / z)); G.pose(lerp(-6, 2, klemm(t / z)), y, lerp(3, 26, klemm(t / z)), PI, 0, FLUG); fluegelschlag(G, .5); zeig(G.w, t < z + .04); D['blitz'].location = (3, 88, 44); D['blitz'].data.color = (1, .5, .15); D['blitz'].data.energy = 2600000 * math.exp(-2.5 * u) * (t > z); D['br'].pose((3, 96, 40), t - z, 9, .9); fk(t, .8, ((0, -14, 2.0), (1, 40, 17)), ((0, -13, 2.0), (1, 40, 18)), 64, -.05, None, None, 1, 0, .5 * (t > z), 2)
# ---- Gewonnen? Die Sonne geht aus
@shot('p', Z('S13') - .30, 'tim', 'br_')
def s17(D, t, T):
    h = abs(math.sin(t * 6.5)); steh(D['tim'], 0, -4.5, .05, T, 1, 'laecheln' if t < .15 else 'grinst', blinz=False, kopf=(-.15, 0, .08 * math.sin(t * 6)), aL=(2.6 + .2 * math.sin(t * 9), .3), aR=(2.7 - .2 * math.sin(t * 9), .28)); laufz_(D['tim'], .9 * h); ges(D, (-3, -11, 6), (0, -4, 4), 800); D['wellel'].location = (5, 2, 9); D['wellel'].data.color = (1, .55, .2); D['wellel'].data.energy = 2600; fk(t, 1.6, ((.7, -10.4, 1.7), (0, -4, 4.1)), ((.5, -9.4, 1.9), (0, -4, 4.3)), 48, .06, None, None, .9)
@shot('p', Z('S13.ende') + .12, 'sonneo', 'biss', 'leo', 'tim')
def s18(D, t, T):
    a = .55; q = sanft(klemm((t - .1) / (a + .9))); welt(D, lerp(1.1, .22, q)); D['sonne'].data.energy = lerp(6, .3, q); D['kalt'].data.energy = lerp(2.6, 1.3, q); [setattr(D[k], 'location', v) for k, v in (('sonneo', SO), ('biss', (lerp(SO[0] - 26, SO[0] - 2.4, q), SO[1] - 4, lerp(SO[2] + 12, SO[2] + 1.0, q))))]; steh(D['leo'], -1.6, -4.3, PI - .3, T, 0, 'schock', kopf=(-.35 * klemm((t - .5) / .3), 0, 0), aL=(.2, .1)); steh(D['tim'], .7, -4.7, PI - .1, T, 1, 'angst', kopf=(-.35 * klemm((t - .7) / .3), 0, 0)); ges(D, (0, -16, 8), (0, 0, 5), lerp(900, 260, q), (.7, .85, 1)); fk(t, 2.3, ((.3, -13.6, 1.4), (4.0, 40, 17)), ((.2, -12.6, 1.4), (4.4, 40, 20)), 60, .03, None, None, .6)
@shot('p', Z('S14') - .12, 'leo', 'tim')
def s19(D, t, T):
    dunkel(D, .5); zwei(D, T, 'schock', 'angst', bl=(.1, .8), bt=(-.2, .9), kL=(-.30, 0, 0), kT=(-.38, 0, -.05), tR=(.9, -.1), tL=(.9, -.1)); auf_tim(D, t, 2.4, -.04, 420)
@shot('p', Z('S14.ende') + .08, 'sf', 'leo', 'tim', 'br_')
def s20(D, t, T):
    q = sanft(klemm(t / 1.1)); dunkel(D, .30); sonnenriese(D, 1, lerp(180, 150, q), -.02, T, 14, misch(misch(BEUGEN, SCHREI, klemm((t - .25) / .3)), misch(BEUGEN, RUHE, .5), klemm((t - 1.15) / .2)), lerp(-30, 0, q), 6000000); steh(D['leo'], -2.8, -4.0, PI - .3, T, 0, 'schock', kopf=(-.35, 0, 0)); steh(D['tim'], 2.6, -4.4, PI + .3, T, 1, 'angst', kopf=(-.35, 0, 0), aL=(.4, .3)); ges(D, (0, -16, 8), (0, 0, 5), 300, (.7, .85, 1)); fk(t, 1.9, ((.1, -15.2, 1.2), (.2, 40, 20)), ((0, -13.8, 1.2), (.2, 40, 25)), 66, -.04, None, None, .9, 0, .30, .6)
@shot('p', Z('S15~and') - .10, 'sf')
def s20b(D, t, T):
    dunkel(D, .45); sonnenriese(D, 0, 60, 0, T, 6.0, misch(BEUGEN, STEMM_, .25), 0, 900000); monsterlicht(D, D['sf'], 500, (1, .7, .4)); kopf_nah(D, D['sf'], t, 2.0, (1.0, -8.0, -2.4), (.6, -6.2, -1.7), 46, -.05)
# ---- Die stärkste Gestalt
@shot('p', Z('S16') - .10, 'leo', 'sf')
def s21(D, t, T):
    dunkel(D, .5); sonnenriese(D, 8, 80, -.1, T, 6.0, RUHE, 0, 900000); L = D['leo']; steh(L, -.6, -4.4, .10, T, 0, 'wut_redet', (0, .2), blinz=False, kopf=(.05, 0, -.08), aL=(1.70, -.50), aR=(1.0, .4)); drehe(L.dr, .6); ges(D, (-4, -10, 7), (-.5, -4, 4.6), 560, (1, .8, .6)); fk(t, 1.6, ((.5, -10.8, 2.4), (.2, -2, 5.0)), ((.3, -9.6, 2.6), (.1, -2, 5.0)), 50, .05, None, None, .7)
@shot('p', Z('S16.ende') - .30, 'leo')
def s22(D, t, T):
    dunkel(D, .4); Q = [.06, .22, .38, .54]; macro(D, t, T, klack(t, Q, [.2, .4, .6, .8, .92], .10), .9, (.6, 2.8, -.7), (.1, 1.5, .1), 38, .07 * math.sin(t * 2), c=(1, .6, .35)); D['blitz'].location = tuple(D['leo'].uhr.matrix_world @ Vector((.5, -2, 0))); D['blitz'].data.energy = 30
@shot('p', Z('S17') - .52, 'leo', 'stern', 'br_')
def s23(D, t, T):
    z = .12; q = sanft(klemm((t - z) / .8)); dunkel(D, .55); M = D['stern']; riesig(M, lerp(1.5, 5.4, q)); an = t >= z; zeig(M.w, an); zeig(D['leo'].w, not an); steh(D['leo'], 0, 8, 0, T, 0, 'schrei', aL=(1.6, -.3)); M.pose(0, lerp(10, 40, q), 0, .03, 0, misch(BEUGEN, SCHREI, (.6 + .4 * klemm((t - 1.6) / .3)) * klemm((t - .4) / .3))); verwandle(D, (0, lerp(8, 30, q), lerp(8, 34, q)), t - z, 22, .8, 900000); D['br'].pose((0, 16, 0), t - z, 5, .7); ges(D, (-12, 2, 16), (0, 40, 40), 90000); fk(t, 2.0, ((.8, -14.6, 1.3), (0, 20, 13)), ((.5, -13.8, 1.3), (0, 20, 21.5)), 72, .06, None, None, 1, 0, .35, .8)
@shot('p', Z('S18') - .12, 'sf')
def s24(D, t, T):
    dunkel(D, .45); sonnenriese(D, 0, 60, .05, T, 6.0, RUHE, 0, 900000); D['sf'].w.rotation_euler[1] = 0; monsterlicht(D, D['sf'], 500, (1, .7, .4)); kopf_nah(D, D['sf'], t, 1.0, (.3, -6.6, -1.2), (.2, -5.6, -.9), 42, .10, beben=.0)
@shot('p', Z('S18.ende') + .06, 'stern', 'sf', 'br_', 'br2_')
def s25(D, t, T):
    z = .30; q = klemm((t - z + .22) / .22); u = max(0, t - z); dunkel(D, .45); A = {**SCHREI, 'brust': (.2, lerp(.6, -.7, q), 0), 'oberarmR': (-1.5, lerp(1.5, -.5, q), 0), 'unterarmR': (-.3, 0, 0), 'fingerR': (1.2, 0, 0), 'huefte': (.2, 0, 0)}; sonnenriese(D, 25, 92, -PI / 2 + .55, T, 7.0, A, 0, 1600000); M = D['stern']; riesig(M, 5.0); M.pose(-9 - 60 * u, 78 - 10 * u, 6 * math.sin(min(PI, u * 5)), PI / 2 - .3, -1.2 * klemm(u * 3), misch(STEMM_, FALL, klemm(u * 6))); D['br'].pose((-6, 74, 40), t - z, 7, .30); D['blitz'].location = (-6, 62, 42); D['blitz'].data.color = (1, .7, .3); D['blitz'].data.energy = 2200000 * math.exp(-4 * u) * (t > z); ges(D, (-14, 20, 30), (0, 80, 36), 160000); fk(t, 1.3, ((0, -15, 1.8), (.6, 40, 19)), ((0, -14.4, 1.8), (.6, 40, 20)), 68, -.05, None, None, 1, 0, .8 * (t > z), 2)
@shot('p', Z('S18.ende') + .92, 'stern', 'br_', 'br2_', 'menge')
def s26(D, t, T):
    z = .16; u = t - z; dunkel(D, .5); M = D['stern']; riesig(M, 2.6); q = klemm(t / z); M.pose(0, lerp(40, 15, q), lerp(26, 1.6, q), 0, 1.45, misch(FALL, {'oberarmL': (-2.4, -.6, 0), 'oberarmR': (-2.2, .6, 0)}, 1)); D['br'].pose((0, 6, 0), u, 4.0, .45); D['br2'].pose((0, -2, 0), u - .08, 2.6, .30); D['menge'].location = (0, -30, 0); D['blitz'].location = (0, -2, 9); D['blitz'].data.energy = 60000 * math.exp(-5 * max(0, u)) * (u > 0); ges(D, (-6, -13, 9), (0, 5, 4), 5200, (1, .7, .45)); fk(t, 1.1, ((.8, -15.0, 1.6), (0, 0, 5.4)), ((.7, -14.2, 1.6), (0, 0, 5.6)), 62, .08, None, None, 1, 0, 1.0 * (u > 0), 2.4)
@shot('p', Z('S19') - .42, 'leo', 'krater', 'schb_')
def s27(D, t, T):
    dunkel(D, .7); D['krater'].location = (0, -3, 0); L = D['leo']; hocke(L, 0, -3.0, .1, 1.0, 'angst', kopf=(.35 - .35 * klemm((t - .5) / .5), 0, .1), aL=(.75, .25), aR=(.55, .35), blick=(0, .4)); D['schb'].pose((0, -3, 0), t + .1, .8); ges(D, (3, -9, 8), (0, -3, 2), 700, (1, .75, .5)); D['sflicht'].location = (0, 40, 40); D['sflicht'].data.energy = 160000; fk(t, 2.4, ((.6, -10.6, 9.4), (0, -3, 1.4)), ((.4, -9.6, 7.0), (0, -3, 2.0)), 54, .06, None, None, .7)
@shot('p', Z('S19~they') - .06, 'leo')
def s28(D, t, T):
    dunkel(D, .4); n = int(klemm((t - .10) / .9) * 4.99); [zeig(m, i > n or i == 0) for i, m in enumerate(D['leo'].mk)]; macro(D, t, T, .92, 1.6, (.35, 2.4, -.2), (.05, 1.25, .3), 38, -.05, c=(1, .6, .35))
@shot('p', Z('S20') - .30, 'sf', 'leo', 'krater')
def s29(D, t, T):
    dunkel(D, .5); D['krater'].location = (0, -3, 0); hocke(D['leo'], -.6, -4.4, PI - .1, .7, 'angst', kopf=(-.45, 0, 0), aL=(.9, .5), aR=(.9, .5)); sonnenriese(D, 1.0, 14, 0, T, 2.7, misch(BEUGEN, GREIF_, .35), 0, 110000); ges(D, (2, -8, 14), (1, 14, 24), 5200, (1, .75, .45)); fk(t, 2.2, ((.6, -12.4, 1.8), (.5, 0, 9.6)), ((.4, -11.4, 1.8), (.5, 0, 10.6)), 66, -.05, None, None, .7, 0, .08)
@shot('p', Z('S21') - .12, 'leo', 'sf')
def s30(D, t, T):
    dunkel(D, .4); L = D['leo']; [zeig(m, i == 0) for i, m in enumerate(L.mk)]; drehe(L.dr, .92 + .05 * klemm((t - .2) / .9)); q = klemm(t / 1.2); steh(L, -1.1, -4.6, .10, T, 0, 'angst' if t < .7 else 'wut', (0, .5 if t < .55 else -.1), blinz=False, kopf=(.12 - .14 * klemm((t - .45) / .2), 0, .05), aL=(.95, -.42), aR=(1.0, .50)); sonnenriese(D, 7.5, 70, -.08, T, 5.8, misch(BEUGEN, SCHREI, klemm((t - (Z.ende - Z('S21') + .15)) / .3)), 0, 900000); D['blitz'].location = (-.2, -6.8, 3.4); D['blitz'].data.color = (.8, .95, 1); D['blitz'].data.energy = 160; ges(D, (-4, -10, 7), (-.7, -4, 4.6), 380, (1, .7, .45)); fk(t, 1.9, ((.4, -11.4, 3.6), (.3, 0, 6.2)), ((.2, -10.2, 3.9), (.3, 0, 6.4)), 58, -.06, None, None, .8, 0, .08, 0)
if __name__ == '__main__': start(1.5)
