"""It Looked at My Chain and STEPPED BACK (544), Teil 2."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.kettenwelt import *
import random as _r
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
TIEF = {'huefte': (.55, 0, 0), 'bauch': (.45, 0, 0), 'brust': (.5, 0, 0), 'kopf': (-.55, 0, 0), 'hals': (-.2, 0, 0), 'oberarmL': (-1.7, -.6, 0), 'oberarmR': (-1.7, .6, 0), 'beinL': (-.55, 0, 0), 'beinR': (-.15, 0, 0), 'wadeL': (.45, 0, 0), 'wadeR': (.35, 0, 0)}
RI = ('riese', 'rkL', 'rkR')
def tief(D, y, T, maul=.1, x=0.0, kopf=(0, 0, 0), watt=14000, extra=None):
    W = dict(TIEF, kiefer=(maul, 0, 0), kopf=tuple(a + b for a, b in zip(TIEF['kopf'], kopf))); W['brust'] = (.5 + .02 * math.sin(T * 2), 0, 0); W.update(extra or {}); D['riese'].pose(x, y, 0, PI, 0, W); D['riese_'](T); D['rlicht'].data.energy = watt
def kopf(D, p=(0, -1.4, 8.6)): return Vector(D['riese'].ort('kopf', p))
HK = (0, TY - .6, 3.6)  # hier geht die Kette durch das Tor
def spann(D, F, T, st=.03, ziel=HK, k='kette'): kettenlage(D[k], bogen(hand_ort(F, 1, (0, .1, -1.0)), ziel, .02, T * 6, st))
@shot('f', 0.0, 'kael', *RI, 'gitter')
def s01(D, t, T):
    ges(D, (-4, 13.5, 6), (0, 7, 4.5), 1000); q = klemm(t / .9); tief(D, lerp(-13.5, -11.5, q), T, lerp(.95, .7, klemm(t / 1.3)), 0, (0, 0, .05 * math.sin(T * 26)), 16000); steh(D['kael'], -.3, 7.0, PI, T, 0, 'schrei', kopf=(-.3, 0, 0), blinz=False, aL=(.7, .7), aR=(.7, .7)); fk(t, 1.3, ((-1.3, 14.4, 1.3), (0, -4, 9.5)), ((-.9, 13.6, 1.2), (0, -4, 10)), 66, .05, None, None, 1, 2, .22, 1.2)
@shot('f', 'S01~tall', 'kael', *RI, 'gitter')
def s01b(D, t, T): tief(D, -25, T, .5 + .3 * math.sin(T * 3), 0, (0, 0, 0), 20000, {'huefte': (.05, 0, 0), 'bauch': (.1, 0, 0), 'brust': (.1, 0, 0)}); steh(D['kael'], .4, -1.5, PI, T, 0, 'schock'); D['torlicht'].location = (4, 6, 7); D['torlicht'].data.energy = 900; fk(t, 1.4, ((3.0, 13.2, 1.0), (0, -14, 10.4)), ((2.4, 12.4, .9), (0, -14, 11.2)), 70, -.04, None, None, .8)
@shot('f', 'S02', 'kael', 'gitter', 'br_')
def s02(D, t, T): ges(D, (-5, 3, 7), (0, 11, 4), 1200); a = Z('S02~slammed') - Z('S02'); D['gitter'].location.z = lerp(9, 0, klemm(t / a) ** 3); D['br'].pose((0, TY - .8, 0), t - a, .7, .8); steh(D['kael'], .2, 10.6, 0, T, 0, 'angst' if t < a else 'schock', (.6, 0), kopf=(0, 0, .5), aL=(.5, .4), aR=(.5, .4)); D['torlicht'].data.energy = 2600; fk(t, 2.1, ((-1.6, -.6, 1.6), (0, TY, 5.0)), ((-1.2, 1.4, 1.8), (0, TY, 4.8)), 54, .05, None, None, .8, 0, .30 * (t > a) * math.exp(-5 * max(0, t - a)))
@shot('f', 'S03', 'kael', *RI)
def s03(D, t, T):
    ges(D, (4, 14, 7), (-1, 6, 4), 700); w = Z('S03~laughed') - Z('S03'); q = ein(t, 0, 1.0); l = max(0, math.sin((t - w) * 17)) if t > w else 0; tief(D, lerp(-19, -13.5, q), T, .15 + .5 * l, 0, (-.10 * l, 0, .10), 12000, {'brust': (.5 - .10 * l, 0, 0)}); steh(D['kael'], .9, 5.0, PI, T, 0, 'ernst', kopf=(-.3, 0, 0)); fk(t, 2.8, ((3.4, 14.5, 2.6), (.3, -4, 9.6)), ((2.6, 13.4, 2.4), (.2, -4, 9.6)), 68, -.05, None, None, .8, 0, .05 * l, 0)
@shot('f', 'S04', *RI)
def s04(D, t, T): r = .20 + .30 * abs(math.sin(T * 9.5)); tief(D, -13.5, T, r, 0, (.05, 0, -.16), 3000); p = kopf(D); D['rlicht'].location = p + Vector((6, 9, 4)); fk(t, 1.8, (p + Vector((-3.5, 15, -5.5)), p), (p + Vector((-2.4, 11.5, -4.4)), p), 46, .06, None, None, .7, 0, .03)
@shot('f', 'S05', 'kael', 'gitter')
def s05(D, t, T): ges(D, (-3, 2, 6.5), (0, 8, 4.6), 480); steh(D['kael'], 0, 8, 0, T, 0, 'redet' if int(T * 7) % 2 and t < 1.1 else 'ernst', (0, -.5), kopf=(-.12, 0, 0), blinz=False); D['torlicht'].location = (-4, 1, 7); D['torlicht'].data.energy = 700; fk(t, 2.0, ((.9, .9, 4.2), (0, 8, 4.5)), ((.6, 2.2, 4.4), (0, 8, 4.6)), 36, -.04, 3.2, (0, 7.4, 4.6), .5)
@shot('f', 'S06', 'kael', *RI, 'k1', 'gitter')
def s06(D, t, T): ges(D, (-5, 13, 6), (-1.6, 7, 3.5), 700); tief(D, -10.5, T, .12, 0, (.12, 0, -.05), 2600); p = kopf(D, (.3, -.7, 9.2)); steh(D['kael'], -1.6, 7.6, PI, T, 0, 'ernst', aL=(.3, .5)); spann(D, D['kael'], T); h = hand_ort(D['kael'], 1); fk(t, 1.5, ((-5.0, 13.4, 1.9), zwischen((-5.0, 13.4, 1.9), h, p)), ((-4.4, 12.4, 1.8), zwischen((-4.4, 12.4, 1.8), h, p, .45)), 62, .05, None, None, .7)
@shot('f', 'S07', *RI)
def s07(D, t, T): q = ein(t, .5, .8); tief(D, -13.5, T, lerp(.55, .02, q), 0, (.10 * q, 0, .02), 2600); p = kopf(D); D['rlicht'].location = p + Vector((-5, 9, 5)); fk(t, 1.9, (p + Vector((1.2, 11.5, -1.0)), p), (p + Vector((.6, 10.6, -.8)), p + Vector((0, 0, -.4))), 44, 0, None, None, .6)
@shot('f', 'S08', 'kael', *RI, 'br_', 'gitter')
def s08(D, t, T):
    ges(D, (4, 14, 6), (0, 8, 4), 700); q = sanft(klemm((t - .25) / .6)); W = misch(misch(RUHE, BEUGEN, .8 * (1 - q) + .1), {'beinR': (.75 * math.sin(PI * q), 0, 0), 'wadeR': (.5 * math.sin(PI * q), 0, 0), 'oberarmL': (-.6, -.5 * q - .2, 0), 'oberarmR': (-.6, .5 * q + .2, 0)}, .8 * q); D['riese'].pose(0, lerp(-15, -21, q), 0, PI, 0, W); D['riese_'](T); f = D['riese'].ort('fussR', (-1, .2, 0)); D['br'].pose((f[0], f[1], 0), t - .85, 1.4, 1.3); steh(D['kael'], 0, 8.6, PI, T, 0, 'ernst'); fk(t, 1.6, ((1.6, 14.6, 1.5), (0, -6, 11.5)), ((1.4, 14.2, 1.5), (0, -6, 12)), 66, -.04, None, None, .9, 0, .3 * (t > .85) * math.exp(-5 * max(0, t - .85)))
@shot('f', 'S09', 'kael', 'k1', 'gitter')
def s09(D, t, T): ges(D, (4, 0, 7), (0, 7, 3.6), 900); steh(D['kael'], -1.5, 6.4, 0, T, 0, 'ernst', (.5, .5), kopf=(.15, 0, .3), aL=(-.35, .35), aR=(.05, .1)); spann(D, D['kael'], T); fk(t, 2.0, ((3.9, .6, 4.4), (.2, 9, 3.4)), ((3.2, 1.6, 4.0), (.3, 9, 3.4)), 50, .05, None, None, .7)
@shot('f', 'S10', 'kael', 'k1', 'gitter')
def s10(D, t, T): steh(D['kael'], -1.5, 6.4, 0, T, 0, 'schock', kopf=(.15, 0, .3), aL=(-.35, .35)); spann(D, D['kael'], T, .09); p = Vector(hand_ort(D['kael'], 1)); D['torlicht'].location = p + Vector((2, -4, 3)); D['torlicht'].data.energy = 400; fk(t, 1.0, (p + Vector((2.6, -2.2, .8)), p + Vector((.35, 1.0, .1))), (p + Vector((2.2, -1.8, .7)), p + Vector((.35, 1.1, .1))), 42, -.10, 3.5, p + Vector((.2, .5, 0)), .5, 2, .05)
@shot('f', 'S11', 'k1', 'gitter', 'kael')
def s11(D, t, T): D['gitter'].location.z = 0; steh(D['kael'], -1.5, 2, 0, T, 0, 'schock', aL=(-.35, .35)); spann(D, D['kael'], T, .06); q = sanft(klemm(t / 2.1)); y = lerp(3.5, 11.6, q); D['torlicht'].data.energy = 2600; fk(t, 2.2, ((1.6, 2.2, 4.2), (.2, 9, 3.6)), ((1.0, 10.2, 4.3), (.05, 16, 3.7)), 50, .04, None, None, .6)
@shot('f', 'S12', 'kael', 'k1', 'gitter')
def s12(D, t, T): ges(D, (-3, 1, 7), (0, 7, 4.5), 650); d = PI * sanft(klemm(t / .7)); steh(D['kael'], 0, 6.8, PI + d * -1 + .0, T, 0, 'schock' if t > .4 else 'ernst', (.0, 0), kopf=(0, 0, 0), aL=(.15, .5)); spann(D, D['kael'], T); fk(t, 1.1, ((-1.4, .4, 3.6), (0, 8, 4.4)), ((-1.0, 1.4, 3.8), (0, 8, 4.5)), 44, .05, None, None, .7)
def drin(D): D['gitter'].location.z = 0
@shot('f', 'S13', 'k1', 'gitter', 'steh', 'rin')
def s13(D, t, T): ges(D, (2, 20, 7), (-1, 23.4, 4), 500); p = (0, 22.5, 3.0); steh(D['rin'], -1.4, 23.4, 0, T, 0, 'weint', aL=(.35, .1)); kettenlage(D['kette'], bogen((-1.0, 4, 2.6), hand_ort(D['rin'], 1), .02, T * 6, .05)); D['torlicht'].data.energy = 2600; q = Z('S13~crowd') - Z('S13'); fk(t, q, ((2.2, -1.5, 4.6), (0, 14, 4.0)), ((.8, 8.4, 4.4), (-.2, 20, 3.6)), 52, -.04, None, None, .6)
@shot('r', 'S13~crowd', 'rin', 'k1', 'menge')
def s13b(D, t, T): ges(D, (-3, -11, 6), (0, -4.6, 4), 700); steh(D['rin'], 0, -4.6, 0, T, 0, 'weint', (0, .2), aL=(1.05, -.35), aR=(1.05, -.35), kopf=(.10, 0, 0), blinz=False); p = hand_ort(D['rin'], 1, (-.1, -.42, -1.15)); kettenlage(D['kette'], bogen(p, (-2.6, -16, 2.2), .02, T * 6, .04)); fk(t, 1.2, ((2.6, -16.5, 3.4), (.25, -5, 3.1)), ((1.5, -11.0, 3.5), (.2, -5, 3.4)), 44, .05, 3.5, (0, -6, 3.2), .5, 2)
@shot('r', 'S14', 'rin', 'menge')
def s14(D, t, T): ges(D, (-2.6, -9, 6.4), (0, -4.6, 4.3), 380); steh(D['rin'], 0, -4.6, .06, T, 0, 'weint', (0, -.1), kopf=(.04 + .01 * math.sin(T * 9), 0, .06), blinz=False); fk(t, 1.2, ((-.7, -10.2, 4.3), (0, -4.6, 4.25)), ((-.5, -9.0, 4.3), (0, -4.6, 4.3)), 36, .04, 2.8, (0, -5.2, 4.3), .4)
@shot('r', 'S15', 'rin')
def s15(D, t, T): ges(D, (2.4, -8.6, 6), (0, -4.6, 4.3), 300); steh(D['rin'], 0, -4.6, -.08, T, 0, 'weint_redet' if int(T * 6.5) % 2 and t < 1.9 else 'weint', (0, -.1), kopf=(.06, 0, -.05), blinz=False); welt(D, .6); fk(t, 2.2, ((.6, -8.4, 4.3), (0, -4.6, 4.3)), ((.4, -7.6, 4.35), (0, -4.6, 4.35)), 34, -.05, 2.5, (0, -5.2, 4.3), .4)
@shot('r', 'S16', 'rin', 'nacht', 'k1')
def s16(D, t, T): 
    finster(D, .5); D['kalt'].data.energy = 4.5; q = ein(t, -.2, 1.3); z = .04 * math.sin(T * 25); ges(D, (-6, 2, 8), (-2, 1, 3), 900, (.6, .8, 1)); D['glut'].location = (5, 20, 12); D['glut'].data.energy = 5000
    steh(D['rin'], -2.4, 2.0, PI - .35, T, 0, 'angst', aL=(1.35 + z, -.25), aR=(1.35 - z, -.25), kopf=(-.15, 0, 0), rumpf=(-.22, 0, 0)); N_ = D['nacht']; N_.w.scale = (2.3,) * 3; N_.pose(1.0, 9.8, lerp(-13, -5.2, q), .15, 0, misch(RUHE, {'oberarmL': (-1.5, -.75, 0), 'oberarmR': (-1.5, .75, 0), 'unterarmL': (-.9, 0, 0), 'unterarmR': (-.9, 0, 0), 'kopf': (.12, 0, 0), 'kiefer': (.5, 0, 0), 'brust': (.18, 0, 0)}, 1))
    kettenlage(D['kette'], bogen(hand_ort(D['rin'], 1, (0, -.4, -1.1)), N_.ort('hals', (0, -1.0, 8.0)), .06, T * 5, .05)); fk(t, 1.6, ((-4.6, -9.0, 2.6), (.1, 6, 4.6)), ((-4.0, -7.8, 2.3), (.2, 6, 5.0)), 60, .06, None, None, .7, 0, .05)
@shot('f', 'S17', 'kaeln', 'k1', 'gitter')
def s17(D, t, T): ges(D, (-3, 1, 6.5), (0, 7, 4.6), 420); steh(D['kaeln'], 0, 7.0, 0, T, 0, 'schock', (0, 0), aL=(.1, .3), blinz=False, kopf=(.02 * math.sin(T * 20), 0, 0)); spann(D, D['kaeln'], T, .05); welt(D, .6); D['sonne'].data.energy = 1.6; fk(t, 2.4, ((-.9, .2, 4.4), (0, 7, 4.5)), ((-.4, 2.0, 4.6), (0, 7, 4.65)), 38, .05, 3, (0, 6.4, 4.6), .5)
@shot('f', 'S18', 'kaeln', 'k1', 'gitter')
def s18(D, t, T): ges(D, (-3, 1, 7), (0, 6, 3.6), 600); q = ein(t, .1, 1.0); z = .03 * math.sin(T * 27); steh(D['kaeln'], 0, 7.0, 0, T, 0, 'schock', (0, .75), aL=(1.35 * q + z, -.22), aR=(1.35 * q - z, -.22), kopf=(.22, 0, 0), blinz=False); spann(D, D['kaeln'], T, .05); D['torlicht'].location = (3, 0, 6); D['torlicht'].data.energy = 1100; welt(D, .7); fk(t, 2.8, ((-1.2, -1.6, 6.9), (0, 6.4, 3.3)), ((-.7, -.9, 7.0), (0, 6.4, 3.4)), 50, -.06, None, None, .6)
@shot('f', 'S19', 'kaeln', 'k1', 'gitter')
def s19(D, t, T): steh(D['kaeln'], 0, 7.0, PI, T, 0, 'redet' if t < .5 else 'ernst', (0, 0), kopf=(-.05, 0, 0), aL=(.3, .3), blinz=False); D['gitter'].location.z = 0; spann(D, D['kaeln'], T, .05); ges(D, (-3, 14, 7), (0, 7, 4.5), 600); fk(t, 1.3, ((1.6, 14.4, 4.0), (0, 7, 4.3)), ((1.2, 13.2, 4.2), (0, 7, 4.5)), 38, .05, 3.5, (0, 7.6, 4.6), .5)
@shot('r', 'S20', 'rin', 'k1')
def s20(D, t, T):
    ges(D, (-2.6, -10, 6), (0, -5, 3.4), 550); w = Z('S20~go') - Z('S20'); o = klemm((t - w) / .12); f = max(0, t - w); steh(D['rin'], 0, -4.6, 0, T, 0, 'weint', (0, .3), aL=(1.2, -.32 + .25 * o), aR=(1.2, -.32 + .25 * o), kopf=(.10, 0, 0), blinz=False); p = hand_ort(D['rin'], 1, (-.3, -.42, -1.1)); p[2] = max(.1, p[2] - 7 * f * f); p[1] -= 9 * f * f; welt(D, .7); kettenlage(D['kette'], bogen(p, (-2.6, -17 - 25 * f, max(.1, 2.2 - 2 * f)), .02, T * 6, .05)); fk(t, 1.7, ((1.7, -11.8, 3.3), (.25, -5, 2.9)), ((1.4, -10.8, 3.1), (.2, -5, 2.9)), 44, .04, 3.5, (0, -6, 3.0), .4)
@shot('f', 'S20.ende', 'kaeln', 'nacht', 'br_')
def s20b(D, t, T):
    ges(D, (-3, 0, 6), (0, 7, 4.5), 450); a = .45; q = sanft(klemm((t - a) / .7)); welt(D, lerp(.45, .7, q)); D['sonne'].data.energy = 1.0; steh(D['kaeln'], 0, 7, 0, T, 0, 'wut', (0, -.1), kopf=(.12, 0, 0), aL=(.4, .5), aR=(.4, .5), blinz=False); zeig(D['kaeln'].w, t < a + .3); D['br'].pose((0, 6, 0), t - a, 2.2, 1.8); D['nacht'].pose(0, 9.5, lerp(-46, 0, q), 0, 0, misch(BEUGEN, SCHREI, ein(t, a + .4, a + .8))); D['rlicht'].location = (-9, -9, 16); D['rlicht'].data.energy = 9000; D['rlicht'].data.color = (.35, .75, 1); fk(t, 1.5, ((-.8, -6, 2.0), (0, 7, 4.4)), ((-1.2, -13.5, 1.6), (0, 7, 23)), (40, 72), .05, None, None, 1, 0, .4 * (t > a) * math.exp(-2.5 * max(0, t - a)))
@shot('f', 'S21', *RI, 'nacht', 'br_')
def s21(D, t, T):
    D['rlicht'].data.color = (1, .3, .06); geh(D['riese'], 2 + 1.5 * math.sin(T), lerp(-30, -58, klemm(t / 2.4)), 0, T, 6.5, .75, misch(RUHE, {'oberarmL': (-.6, -.7, 0), 'oberarmR': (-.6, .7, 0), 'unterarmL': (-1.0, 0, 0), 'unterarmR': (-1.0, 0, 0), 'brust': (.35, 0, 0)}, 1)); D['riese_'](T * 2); f = D['riese'].ort('fussL', (1, 0, 0)); D['br'].pose((f[0], f[1] + 2, 0), (t * 1.03) % .97, 1.5, 1.2); atme(D['nacht'], -13, -3, PI + .2, T, misch(RUHE, BEUGEN, .3)); fk(t, 2.3, ((9.5, 13.5, 2.0), (-1, -26, 14)), ((8.5, 12.0, 1.8), (-1, -30, 14)), 62, -.05, None, None, 1, 0, .10 * abs(math.sin(T * 6.5)))
@shot('f', 'S22', *RI, 'nacht', 'br_', 'br2_')
def s22(D, t, T):
    D['rlicht'].data.color = (1, .3, .06); a = .5; q = klemm(t / a); f = ein(t, a, a + .55); D['nacht'].pose(0, lerp(-24, -35, q), 3.5 * math.sin(PI * q), PI, 0, misch(RUHE, {'oberarmL': (lerp(-2.6, -1.0, f), -.1, 0), 'oberarmR': (lerp(-2.6, -1.0, f), .1, 0), 'unterarmL': (-.3, 0, 0), 'unterarmR': (-.3, 0, 0), 'brust': (.2 + .5 * f, 0, 0), 'huefte': (.35 * f, 0, 0), 'kiefer': (.8, 0, 0), 'kopf': (-.1, 0, 0)}, q)); D['riese'].pose(0, -50, 0, 0, 1.25 * f, misch(RUHE, SCHREI, .8)); D['riese_'](T); D['br'].pose((0, -60, 0), t - a - .45, 3.6, 2.6); D['br2'].pose((7, -48, 0), t - a - .5, 3.0, 2.2); fk(t, 1.6, ((-33, -1, 3.5), (0, -38, 17)), ((-31, -4, 3.0), (0, -41, 14)), 68, .06, None, None, 1, 0, .7 * (t > a + .45) * math.exp(-3 * max(0, t - a - .45)))
@shot('f', 'S23', 'nacht', 'menge', 'general', 'gitter')
def s23(D, t, T): ges(D, (0, -4, 14), (0, 9, 2), 3500); D['gitter'].location.z = 9.4; D['nacht'].pose(0, -8, 0, PI, 0, misch(RUHE, {'beinL': (0, -.22, 0), 'beinR': (0, .22, 0)}, 1)); knien(D['general'], 0, 6.2, 0, 'angst', (0, -.4), .1); D['torlicht'].data.energy = 2600; D['sonne'].data.energy = 5; fk(t, 2.5, ((0, -29.0, 3.4), (0, 8, 4.6)), ((0, -13.0, 2.6), (0, 8, 3.6)), 50, .05, None, None, .8)
@shot('f', 'S24', 'nacht', 'rin', 'k1', 'menge')
def s24(D, t, T):
    ges(D, (6, 2, 7), (.8, -2.9, 4), 900); q = ein(t, -.3, 1.3); N_ = D['nacht']; g = ein(t, 1.2, 2.1); N_.w.scale = (2.3,) * 3; N_.pose(-.6, -12.6, 0, PI, 0, misch(RUHE, dict(TIEF, kiefer=(.03, 0, 0), oberarmL=(-1.75, .10, 0), oberarmR=(-1.2, .5, 0), unterarmL=(-.5 + .15 * g, 0, 0), fingerL=(-.2, 0, 0)), q)); D['rlicht'].location = (4, 3, 13); D['rlicht'].data.energy = 5500; D['rlicht'].data.color = (.5, .8, 1); steh(D['rin'], .8, -2.9, PI, T, 0, 'weint', kopf=(-.3, 0, 0), aL=(.9 * g, .1), aR=(1.3 * g, -.1)); h = N_.ort('fingerL', (3.07, -.6, 1.4)); kettenlage(D['kette'], bogen(h, hand_ort(D['rin'], -1, (0, -.4, -1.1)), .35, T, .1)); nk = Vector(N_.ort('kopf', (0, -1.4, 8.6))); rk = Vector((.8, -2.9, 3.4)); ca, cb = Vector((7.4, 5.6, 2.8)), Vector((6.6, 4.8, 2.6)); fk(t, 2.9, (ca, zwischen(ca, rk, nk)), (cb, zwischen(cb, rk, nk, .42)), 64, .04, None, None, .6)
@shot('f', 'S25', 'kaeln', 'rin', 'k2')
def s25(D, t, T): ges(D, (-1, -1, 7), (0, 6.5, 4), 700); D['sonne'].data.energy = 2.6; steh(D['kaeln'], -1.5, 6.5, .5, T, 0, 'ernst' if t < 1.0 else 'schock', (.6, .5), kopf=(.15, 0, .2), blinz=False, aL=(.5, 0)); steh(D['rin'], 1.5, 6.5, -.35, T, 1, 'traurig', (-.2, .4), kopf=(.10, 0, 0), aL=(.5, .15), aR=(.7, -.1)); p = hand_ort(D['rin'], 1, (0, -.72, -.78)); kettenlage(D['kette2'], bogen(p, (6, 10, 34), .01, T * 6, .05)); ringe(D, D['rin']); fk(t, 2.0, ((-1.2, -3.4, 4.2), (.1, 7, 4.0)), ((1.6, -.6, 3.8), (1.9, 7, 3.5)), 44, .04, None, None, .5)
@shot('f', 'S26', 'rin', 'k2')
def s26(D, t, T): D['sonne'].data.energy = 2.6; steh(D['rin'], 1.5, 6.5, -.2, T, 1, 'angst', (.4, .4), kopf=(.05, 0, .2), aL=(.9, .1), aR=(.1, .1), blinz=False); p = hand_ort(D['rin'], 1, (0, -.72, -.78)); kettenlage(D['kette2'], bogen(p, (6, 10, 34), .01, T * 6, .06)); ringe(D, D['rin']); p = Vector(p); D['torlicht'].location = p + Vector((-2, -4, 2)); D['torlicht'].data.energy = 380; fk(t, 1.7, (p + Vector((-1.5, -5.6, .3)), p + Vector((-.1, 0, .5))), (p + Vector((-1.0, -4.2, -.2)), p + Vector((0, 0, .8))), 42, -.05, 3.5, p, .5)
@shot('f', 'S27', 'rin', 'kaeln', 'k2', 'augen')
def s27(D, t, T):
    ges(D, (2, 14, 6), (0, 6.5, 4), 350); a = 1.15; q = ein(t, a, a + .5); D['sonne'].data.energy = lerp(2.6, .9, q); welt(D, lerp(1, .65, q)); steh(D['rin'], 1.0, 6.5, -.1 + PI, T, 1, 'angst', blinz=False, aL=(1.7, .2), kopf=(-.4, 0, 0)); steh(D['kaeln'], -1.7, 6.8, PI, T, 0, 'schock', kopf=(-.4, 0, 0)); p = hand_ort(D['rin'], 1); A = D['augen']; A.location = (0, -95, 74); A.rotation_euler = (.55, 0, PI); A.scale = (2.4, 2.4, max(.001, 2.4 * q * (1 if not (a + .95 < t < a + 1.07) else .05))); zeig(A, t > a); kettenlage(D['kette2'], bogen(p, (0, -40, 41), .02, T * 6, .08)); ringe(D, D['rin']); fk(t, 2.6, ((.4, 13.6, 1.8), (0, -4, 6.5)), ((.2, 14.4, 1.4), (0, -20, 18)), 66, 0, None, None, .6, 0, .05 * q)
start(1.9)
