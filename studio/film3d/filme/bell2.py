"""That Is NOT My Dad (546), Teil 2."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.glockenwelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
KLAUE = {**NULL, 'huefte': (.12, 0, 0), 'bauch': (.20, 0, 0), 'brust': (.30, 0, 0), 'hals': (.15, 0, 0), 'kopf': (-.25, 0, 0), 'kiefer': (.18, 0, 0), 'oberarmL': (-1.0, -.45, 0), 'oberarmR': (-1.0, .45, 0), 'unterarmL': (-1.0, 0, 0), 'unterarmR': (-1.0, 0, 0), 'fingerL': (.6, 0, 0), 'fingerR': (.6, 0, 0)}
RINGEN = {**NULL, 'huefte': (.30, 0, 0), 'bauch': (.15, 0, 0), 'brust': (.15, 0, 0), 'kopf': (-.15, 0, 0), 'kiefer': (.75, 0, 0), 'oberarmL': (-1.45, -.10, 0), 'oberarmR': (-1.45, .10, 0), 'unterarmL': (-.35, 0, 0), 'unterarmR': (-.35, 0, 0), 'fingerL': (.8, 0, 0), 'fingerR': (.8, 0, 0), 'beinL': (-.5, 0, 0), 'beinR': (.3, 0, 0), 'wadeL': (.4, 0, 0), 'wadeR': (.2, 0, 0)}
def paar(D, t, T, y=-3.6): steh(D['papaf'], 1.5, y, -.05, T, 2, 'kalt', (-.5, .3), blinz=False, kopf=(.10, 0, -.25), aR=(1.1, .35), aL=(.05, .1))
# ------------------------------------------------ Das ist nicht mein Papa
@shot('k', 0.0, 'junge', 'papaf')
def s01(D, t, T): q = klemm(t / .8); lampew(D, t, [-.2]); welt(D, .5); steh(D['junge'], -.5, -5.4, .05, T, 0, 'schock', (.8, -.5), blinz=False, kopf=(-.05, 0, .25)); steh(D['papaf'], .5, -3.0 - .5 * q, 0, T, 2, 'kalt', (-.3, .5), blinz=False, kopf=(.10, .10, -.1), aR=(1.15, .2), aL=(1.15, -.2), rumpf=(.12, 0, 0)); setz_z(D['papaf'], 2.15); ges(D, (4.5, -10, 2.6), (.2, -4, 5), 620); fk(t, .8, ((-.8, -12.2, 3.6), (.1, -4, 5.7)), ((-.5, -10.4, 3.8), (.1, -4, 6.1)), 46, .08, None, None, 1, 0, .05)
@shot('t', 'S01~bell', 'papa')
def s01b(D, t, T): oben(D, t, T, [.03], 'wut_redet'); ges(D, (5, -5, 5), (0, 0, 7), 900); fk(t, .7, ((2.4, -4.4, 2.2), (0, .2, 7.6)), ((2.1, -3.9, 2.2), (0, .2, 7.9)), 70, -.06, None, None, 1, 2, .14)
@shot('k', 'S01~but', 'junge', 'papaf', 'mia')
def s01c(D, t, T): q = ein(t, .2, .8); paar(D, t, T); steh(D['junge'], -1.3, -4.0, .1 - .45 * q, T, 0, 'angst', (.8 * q, -.3), blinz=False, kopf=(-.05, 0, .5 * q)); steh(D['mia'], -4.0, -3.4, .2, T, 1, 'angst'); ges(D, (-4, -9, 6), (0, -4, 4.5), 560); fk(t, 1.8, ((.6, -13.0, 3.6), (.2, -4, 3.9)), ((.3, -10.4, 4.0), (.3, -4, 4.5)), 46, .03, None, None, .7)
@shot('t', 'S02', 'papa')
def s02(D, t, T): oben(D, t, T, [.9, 2.3], 'ernst', .3); p = hand_ort(D['papa'], -1, (0, -.05, -.7)); ges(D, tuple(p + np.array([-2, -6, 1])), tuple(p), 380); fk(t, 2.2, ((p[0] - 1.4, p[1] - 5.4, p[2] + .5), (p[0] + .5, p[1], p[2] - .3)), ((p[0] - .9, p[1] - 4.0, p[2] + .4), (p[0] + .35, p[1], p[2] - .15)), 46, .05, None, None, .7)
@shot('k', 'S03', 'papaf')
def s03(D, t, T): steh(D['papaf'], .1, -2.8, -.15, T, 0, 'kalt', (0, .3), blinz=False, kopf=(-.05, 0, 0), aL=(.1, .1), aR=(2.45, -.18)); p = hand_ort(D['papaf'], -1, (0, -.05, -.7)); ges(D, tuple(p + np.array([-2, -6, 1])), tuple(p), 420); fk(t, 1.5, ((p[0] - .9, p[1] - 5.2, p[2] + .4), (p[0] + .5, p[1], p[2] - .3)), ((p[0] - .6, p[1] - 4.2, p[2] + .3), (p[0] + .35, p[1], p[2] - .15)), 46, .0, None, None, .7)
@shot('k', 'S04', 'papaf')
def s04(D, t, T): q = plopp(t, .15, .4); steh(D['papaf'], 0, -3.2, 0, T, 2, 'laecheln', (0, .3), blinz=False, kopf=(.18, .16 * q, 0), rumpf=(.18 * q, 0, 0), aR=(1.3 * q, .0), aL=(1.3 * q, .0)); welt(D, .5); ges(D, (4.5, -8, 5), (0, -3.4, 4.4), 460); fk(t, 1.7, ((-.4, -11.2, 3.0), (0, -3.4, 4.4)), ((-.2, -9.8, 3.1), (0, -3.4, 4.6)), 48, .04, None, None, .6)
@shot('k', 'S05', 'papaf', 'junge', 'mia')
def s05(D, t, T):
    a = Z('S05~but') - Z('S05')
    if t < a: q = klemm(t / a); steh(D['junge'], -.8, lerp(-5.2, -6.0, q), PI, T, 0, 'angst'); steh(D['mia'], 1.4, lerp(-5.6, -6.4, q), PI, T, 1, 'angst'); steh(D['papaf'], .4, -1.8, 0, T, 2, 'laecheln', blinz=False, kopf=(.1, .12, 0), aR=(1.2, 0), aL=(1.2, 0)); ges(D, (-5, -8, 7), (.4, -2, 4.5), 620); fk(t, a, ((3.0, -13.0, 4.4), (.2, -2, 4.2)), ((2.6, -12.4, 4.4), (.2, -2, 4.3)), 48, 0, None, None, .5)
    else: weg(D['junge']); weg(D['mia']); steh(D['papaf'], .4, -1.8, 0, T, 2, 'laecheln', (0, .1), blinz=False, kopf=(.05, .20, 0)); ges(D, (4, -6, 3.8), (.4, -2, 5), 380); fk(t - a, 1.2, ((.3, -7.4, 4.6), (.4, -2, 4.95)), ((.35, -5.7, 4.8), (.4, -2, 4.85)), 34, .02, None, None, .8)
@shot('k', 'S06', 'papaf')
def s06(D, t, T): n = Z('S06~smile') - Z('S06'); z = Z('S06~stop') - Z('S06') - .15; q = ein(t, 0, z); steh(D['papaf'], 0, -2.8, .02 * math.sin(T * 30) * (t > z), T, 2, 'laecheln' if t < .35 else 'falsch1' if t < n + .1 else 'falsch', (0, .05), blinz=False, kopf=(.10, .20 + .45 * q, 0)); welt(D, .4); D['hl'].data.energy = 1500 * (1 - .7 * q) * (1 if int(T * 17) % 3 else .55); ges(D, (3.4, -7, 2.4), (0, -3, 5), 420); fk(t, 2.6, ((-.3, -9.4, 4.4), (0, -3, 4.9)), ((-.05, -6.4, 4.8), (0, -3, 4.95)), 38, .05, None, None, .8, 0, .05 * (t > z), 0)
@shot('k', 'S07', 'moos', 'laechler', 'junge', 'br_')
def s07(D, t, T):
    j = klemm(t / .45); q = plopp(t, Z('S07~screamed') - Z('S07') - .2, .2); D['laechler'].pose(3.4, 3.2, lerp(-4, 0, plopp(t, 0, .5)), -.55, 0, misch(KLAUE, SCHREI, .35 + .3 * q)); D['moos'].pose(lerp(-6, -2.6, sanft(j)), lerp(4, .6, sanft(j)), 2.5 * math.sin(PI * j), .75, 0, misch(misch(RUHE, BEUGEN, .4), dict(SCHREI, kiefer=(.95, 0, 0)), q)); hocke(D['junge'], .2, -4.2, PI - .2, 1.0, 'schock', aL=(1.7, .4), aR=(1.7, .4), rumpf=-.15); D['br'].pose((-2.6, 0, 0), t - .42, .9, .4); ges(D, (0, -4, 11), (0, 2, 6.5), 2000); fk(t, 2.6, ((.2, -14.8, 2.0), (.3, 1, 5.6)), ((.1, -13.2, 1.6), (.2, 1, 6.2)), 64, -.05, None, None, .9, 0, .14 * (t > .42), .7)
@shot('k', Z('S07~screamed') + .25, 'moos')
def s07b(D, t, T): zeig(D['haengl'], False); D['moos'].pose(0, 1, 0, .1, .1, misch(RUHE, dict(SCHREI, kiefer=(.98, 0, 0), kopf=(.04, .05 * math.sin(T * 33), 0)), 1)); p = mon(D['moos'], 'kopf', (0, -1.2, 8.7)); ges(D, tuple(p + Vector((-4, -6, -2))), tuple(p), 1300); fk(t, 1.6, (p + Vector((1.8, -7.0, -2.4)), p), (p + Vector((.6, -4.6, -1.7)), p + Vector((0, 0, -.2))), 50, .08, None, None, 1, 0, .11, .3)
@shot('k', 'S08', 'junge')
def s08(D, t, T): q = ein(t, .2, .8); steh(D['junge'], 0, -4, 0, T, 0, 'schock' if t < .5 else 'traurig', (0, -.5), blinz=False, kopf=(-.12, 0, 0)); lampew(D, t, [0]); ges(D, (-3, -8, 6), (0, -4, 4.4), 460); fk(t, 1.3, ((.7, -9.6, 4.2), (0, -4, 4.6)), ((.2, -7.4, 4.4), (0, -4, 4.7)), 40, -.03, None, None, .7)
# ------------------------------------------------ Was wirklich geschah
@shot('s', 'S09', 'moos', 'V', 'oma')
def s09(D, t, T): geh(D['moos'], .5, lerp(9, 6.6, klemm(t / 1.6)), 0, T, 4, .4, misch(RUHE, BEUGEN, .6)); [steh(F, x, y, PI + d, T, i, 'schock', aL=(1.3, .4), aR=(1.3, .4), rumpf=(-.1, 0, 0)) for i, (F, x, y, d) in enumerate(((D['V'][0], -3.6, -4.2, -.2), (D['V'][3], 3.8, -4.6, .2)))]; weg(D['V'][1]); weg(D['V'][2]); weg(D['oma']); ges(D, (-6, -6, 9), (0, 6, 13), 5200, (1, .85, .6)); fk(t, 1.6, ((.4, -13.6, 1.3), (.3, 4, 8.6)), ((.2, -12.6, 1.3), (.3, 4, 9.6)), 64, .05, None, None, .8, 0, .05, 0)
@shot('s', 'S10', 'moos', 'laechler', 'br_')
def s10(D, t, T):
    y = lerp(8, 15, t / 1.6); geh(D['moos'], -1.4, y, PI, T, 6, .55, misch(BEUGEN, {'unterarmR': (-.1, 0, 0), 'oberarmR': (.6, .3, 0), 'brust': (.2, 0, -.3)}, 1)); D['laechler'].pose(2.6, y - 6 + 12.5, .9, 0, 0, {**misch(NULL, {'kiefer': (.6, 0, 0)}, 1), 'huefte': (1.45, 0, .06 * math.sin(T * 12)), 'kopf': (-1.0, .2 * math.sin(T * 9), 0), 'oberarmL': (-2.7, -.5 + .4 * math.sin(T * 11), 0), 'oberarmR': (-2.7, .5 - .4 * math.sin(T * 13), 0), 'unterarmL': (-.4, 0, 0), 'unterarmR': (-.4, 0, 0)}); D['br'].pose((2.6, y - 6, 0), (t * 2) % .9, .6, .35); ges(D, (6, -10, 6), (1, 6, 6), 4200); fk(t, 1.7, ((3.4, -13.0, 1.2), (.4, 6, 6.6)), ((3.0, -10.8, 1.2), (.4, 8, 6.6)), 62, -.06, None, None, .7, 0, .10, 0)
@shot('s', 'S11', 'V', 'moos')
def s11(D, t, T):
    q = klemm((t - .7) / .15); [weg(D['V'][i]) for i in (1, 2, 3)]; F = D['V'][0]; D['moos'].pose(.2, 4.6, 0, 0, 0, misch(misch(RUHE, BEUGEN, .8), {'oberarmL': (-1.2, .1, 0), 'unterarmL': (-1.0, 0, 0), 'oberarmR': (-1.2, -.1, 0), 'unterarmR': (-1.0, 0, 0), 'kiefer': (.3, 0, 0)}, 1)); steh(F, 0, -4.6, 0, T, 0, 'angst' if q <= 0 else 'falsch', (0, .1), blinz=False, kopf=(.05, .4 * q, 0), aL=(.3 - .2 * q, .25), aR=(.3 - .2 * q, .25)); ges(D, (4, -11, 3), (0, -4.6, 4.6), 620); fk(t, 2.4, ((-.8, -13.4, 3.4), (0, -4.6, 4.6)), ((-.1, -8.6, 4.4), (0, -4.6, 4.7)), 44, .04, None, None, .8)
@shot('s', 'S12', 'V', 'moos', 'junge', 'steineg')
def s12(D, t, T):
    f = klemm((t - .35) / .5); D['moos'].pose(.6, 9.0, 0, .12, 0, misch(misch(RUHE, BEUGEN, .9), {'oberarmL': (-2.0, .15, 0), 'unterarmL': (-1.5, 0, 0), 'kopf': (.25, .2, .4), 'oberarmR': (-.9, .5, 0), 'kiefer': (.3, 0, 0)}, .3 + .7 * f)); w = 1.0 + 1.6 * math.sin(clamp_(t * 2.6) * PI)
    for i, (F, x, y) in enumerate(((D['V'][0], -4.0, -4.6), (D['V'][1], -1.4, -5.6), (D['V'][2], 1.6, -4.8), (D['junge'], 4.0, -5.8))): steh(F, x, y, PI, T, i, 'wut', aR=(w, .1), aL=(.4, .2))
    for i, o in enumerate(D['steine']): q = klemm((t - .30 - .05 * i) / .5); a = np.array([-4 + i, -4.6, 5.4]); b = np.array([.6 + (i % 5 - 2) * 1.0, 6.4, 11 + (i % 4) * 1.6]); p = a + (b - a) * q + np.array([0, 0, 2.4 * math.sin(PI * q)]); z = max(0, t - .80 - .05 * i); o.location = tuple(p + np.array([(i % 3 - 1) * 3 * z, -4 * z, 2 * z - 14 * z * z])); o.scale = (1.7,) * 3
    ges(D, (-6, -9, 8), (0, 6, 10), 4200); fk(t, 1.6, ((2.6, -15.4, 3.0), (.2, 4, 7.0)), ((2.0, -14.4, 3.2), (.2, 4, 7.4)), 62, .04, None, None, .8, 0, .04, 0)
def clamp_(x): return klemm(x)
# ------------------------------------------------ Hoch zur Glocke
@shot('k', 'S13', 'moos', 'laechler', 'junge')
def s13(D, t, T):
    b = .12 * math.sin(T * 9); D['moos'].pose(-2.7 + b, 4.4, 0, PI / 2 - .15, 0, misch(RINGEN, {'kopf': (-.15, .1 * math.sin(T * 20), -.3)}, 1)); D['laechler'].pose(2.9 + b, 4.4, 0, -PI / 2 + .15, 0, misch(RINGEN, {'kopf': (-.10, .35 * math.sin(T * 7), .4), 'kiefer': (.55, 0, 0)}, 1)); r = Z('S13~ran') - Z('S13') - .5; q = klemm((t - r) / 1.2); (lauf if q > 0 else (lambda F, x, y, d, T_, tempo, st, au, **k: steh(F, x, y, d, T_, 0, au)))(D['junge'], lerp(-.4, .6, q), lerp(-1.8, -7.6, q), PI if q <= 0 else .1, T, 13, .85, 'schrei' if q > 0 else 'schock'); ges(D, (-4, -13, 9), (0, 0, 5), 3600); fk(t, 2.2, ((.4, -14.8, 4.4), (0, 3, 5.6)), ((.2, -15.6, 4.2), (0, 3, 5.4)), 62, -.04, None, None, .8, 0, .09, 0)
@shot('x', 'S14', 'junge', 'laechler')
def s14(D, t, T):
    v = 4.4; y = -3.4 + v * t; lauf(D['junge'], .3, y, PI, T, 15, .95, 'schrei', kopf=(.05, 0, .3 * math.sin(t * 3)), saat=1); setz_z(D['junge'], .52 * y + .42); D['junge'].w.rotation_euler[2] = PI; a = .5 * math.sin(T * 12); yy = -12.5 + 5.0 * t; D['laechler'].pose(0, yy, .52 * yy - 1.2, PI, 0, misch(VIER, {'huefte': (.75, 0, 0), 'oberarmL': (-1.7 + a, -.2, 0), 'oberarmR': (-1.7 - a, .2, 0), 'beinL': (-1.4 - a * .6, 0, 0), 'beinR': (-1.4 + a * .6, 0, 0), 'kopf': (-.45, .4 * math.sin(T * 5), 0), 'kiefer': (.5, 0, 0)}, 1)); ges(D, (2.5, y + 7, .52 * y + 9), (0, y, .52 * y + 4), 620); fk(t, 2.3, ((-.9, 6.4, 8.0), (0, -5, 1.9)), ((-.7, 6.4 + v * 2.3, 8.0 + 2.3 * v * .52), (0, -5 + v * 2.3, 1.9 + 2.3 * v * .52)), 58, .07, None, None, 1, 0, .06, 0)
@shot('t', 'S15', 'papa', 'junge')
def s15(D, t, T): oben(D, t, T, [.3], 'schock', .3); q = klemm(t / .6); lauf(D['junge'], lerp(-4.0, -2.9, q), lerp(-3.6, -2.2, q), PI - .75, T, 10, .6 * (1 - q) + .02, 'schock'); ges(D, (4, -6, 6), (0, .6, 4.6), 900); fk(t, 1.6, ((3.0, -5.0, 4.4), (-1.0, .6, 5.0)), ((2.4, -5.0, 4.6), (-.6, .8, 5.2)), 60, .03, None, None, .8)
@shot('t', 'S16', 'papa')
def s16(D, t, T): oben(D, t, T, [.05], 'schrei' if int(t * 7) % 3 else 'wut_redet', .4); ges(D, (3, -5, 6), (0, .8, 5), 760); fk(t, 1.4, ((.9, -5.0, 4.4), (.1, .8, 5.3)), ((.4, -3.6, 4.7), (.1, .8, 5.4)), 46, .06, None, None, 1, 2, .10)
@shot('s', 'S16~looks', 'laechler', 'br_')
def s16b(D, t, T): q = klemm(t / 1.9); a = .6 * math.sin(T * 11); D['laechler'].pose(.4, lerp(14, -3.2, q), -1.0, .04, 0, misch(VIER, {'huefte': (.9, 0, 0), 'oberarmL': (-1.5 + a, -.3, 0), 'oberarmR': (-1.5 - a, .3, 0), 'beinL': (-1.4 - a * .6, 0, 0), 'beinR': (-1.4 + a * .6, 0, 0), 'kopf': (-.55, .5 * math.sin(T * 4), 0), 'kiefer': (.75, 0, 0)}, 1)); ges(D, (-4, -14, 5), (0, -2, 6), 2600, (.8, 1, .95)); fk(t, 2.0, ((.2, -14.8, 1.1), (.2, 0, 5.4)), ((.1, -15.4, 1.0), (.2, 0, 5.6)), 62, -.08, None, None, .9, 0, .08, 0)
@shot('t', 'S17', 'papa', 'junge')
def s17(D, t, T): zz = [.25 + .62 * i for i in range(6)]; oben(D, t, T, zz, 'schrei', .85); s = stoss(t, zz, 4.5); steh(D['junge'], -1.9, -.5, .35, T, 0, 'zu_wut' if s > .4 else 'schrei', (.4, -.5), blinz=False, kopf=(-.12 + .2 * s, 0, .2), aL=(2.75 - .8 * s, -.3), aR=(2.5 - .8 * s, -.4), rumpf=(.06 + .25 * s, 0, 0)); D['turmlicht'].data.energy = 700 + 1800 * s; ges(D, (3, -6, 5), (-.5, .2, 5), 900); fk(t, 3.0, ((-.6, -5.3, 1.7), (-.4, 0, 6.8)), ((.6, -5.0, 1.5), (-.4, 0, 7.2)), 76, .08, None, None, 1, 0, .14, 0)
@shot('s', 'S18', 'laechler', 'sch_')
def s18(D, t, T):
    b = Z('S18~broke') - Z('S18') + .08; q = klemm(t / b); D['laechler'].pose(0, .5, 0 if t < b else -90, .04 * math.sin(T * 50) * q, 0, misch(KLAUE, dict(SCHREI, kiefer=(1.0, 0, 0), kopf=(-.45, .25 * math.sin(T * 38), 0), oberarmL=(-2.1, -.5, 0), oberarmR=(-2.1, .5, 0), unterarmL=(-1.5, 0, 0), unterarmR=(-1.5, 0, 0)), q))
    for i, h in enumerate((9.5,)): D['sch'].pose((0, .5, h), (t - b) * .8, 2.0, 0)
    for i, o in enumerate(D['sch'].O):
        if t >= b: d = (t - b); v = D['sch'].v[i]; h = 14.5 * D['sch'].r[i][0] / 6; o.hide_render = False; o.location = (v[0] * 5.5 * d + v[1] * .5, v[1] * 5.5 * d + v[0] * .4, max(.1, h + (v[2] - .9) * 6 * d - 11 * d * d) - 9.5); o.scale = (3.4, 2.6, .5)
        else: o.hide_render = True
    ges(D, (-5, -10, 6), (0, 0, 9), 4200, (1, .85, .6)); fk(t, 2.0, ((2.0, -15.0, 1.4), (0, 0, 8.4)), ((1.4, -13.2, 1.3), (0, 0, 7.4)), 60, .05, None, None, .8, 0, .05 + .16 * (t > b), .5)
# ------------------------------------------------ Morgen
def anblick(D, au): [F.gesichtsbild(au, (0, 0), 0.0) for F in D['V']]
@shot('m', 'S19', 'moos', 'decke', 'menge', 'mia', 'oma', 'V')
def s19(D, t, T):
    D['moos'].pose(0, 3.5, -6.2, 0, 0, misch(KAUERN, {'kopf': (-.10, .08 * math.sin(T * 1.5), 0), 'huefte': (.45, 0, 0), 'bauch': (.1, 0, 0), 'brust': (.12, 0, 0), 'kiefer': (.05, 0, 0)}, 1)); p = D['moos'].ort('brust', (0, 0, 0)); P = D['decke']; P.scale = (2.0,) * 3; P.location = (0, 3.0, -5.4 - 0); P.rotation_euler = (.40, 0, 0); q = ein(t, 0, 1.6)
    [steh(F, x, y, d, T, i, 'laecheln', kopf=(-.15, 0, 0), aL=(1.2, .1), aR=(1.2, .1)) for i, (F, x, y, d) in enumerate(((D['V'][0], -5.6, -1.6, PI - .7), (D['V'][1], 5.4, -1.4, PI + .7), (D['V'][3], -4.2, -4.0, PI - .4), (D['V'][2], 4.6, -4.2, PI + .4), (D['oma'], -2.4, -4.8, PI - .2), (D['mia'], .9, -3.6, PI)))]; ges(D, (-5, -13, 9), (0, 2, 7), 1900, (1, .8, .55)); fk(t, 3.2, ((1.6, -17.0, 5.6), (0, 0, 5.8)), ((.6, -14.4, 5.0), (0, 0, 6.2)), 58, .02, None, None, .4)
@shot('m', 'S20', 'junge', 'papa')
def s20(D, t, T): q = plopp(t, .1, .5); steh(D['papa'], lerp(-1.9, -1.15, q), -3, PI / 2 + .55, T, 0, 'zu', blinz=False, kopf=(.22 * q, 0, 0), aL=(1.45 * q, -.10), aR=(.80 * q, -.10), rumpf=(.10 * q, 0, 0)); steh(D['junge'], lerp(1.4, .75, q), -2.5, -PI / 2 + .75, T, 1, 'zu' if t > .5 else 'weint', blinz=False, kopf=(.16 * q, 0, 0), aL=(1.1 * q, -.10), aR=(1.3 * q, -.10), rumpf=(.10 * q, 0, 0)); ges(D, (-3, -10, 7), (0, -3, 4.4), 460, (1, .8, .55)); fk(t, 2.0, ((-3.0, -10.6, 4.6), (-.1, -3, 4.2)), ((-2.4, -9.6, 4.8), (-.1, -3, 4.4)), 46, .02, None, None, .4)
@shot('m', 'S21', 'menge')
def s21(D, t, T): z = Z('S21~bell') - Z('S21'); schlaege(D, t, [z], .5); fk(t, 1.9, ((-5.0, 8.0, 4.0), (-11.0, 44, 33)), ((-6.8, 24.0, 21.0), (-11.4, 44, 38.5)), (52, 34), -.04, None, None, .8, 0, .05 * (t > z), .5)
Z5 = [Z('S22~five') + .55 * i for i in range(5)]
@shot('m', 'S22', 'junge', 'papa')
def s22(D, t, T): steh(D['papa'], -.55, -4.0, PI, T, 0, 'zu', blinz=False, kopf=(.15, 0, .15), aL=(1.4, -.1), aR=(1.4, -.1)); steh(D['junge'], .75, -2.5, 0, T, 1, 'zu' if t < .25 else 'schock', (.1, -.4), blinz=False, kopf=(.02, -.08, 0), aL=(1.35, -.05), aR=(1.35, -.35)); setz_z(D['junge'], .75); ges(D, (4, -9, 6.5), (.7, -2.5, 5.4), 360, (1, .8, .55)); fk(t, .9, ((.9, -11.2, 5.9), (.45, -3, 5.3)), ((.95, -9.8, 5.9), (.6, -3, 5.4)), 40, -.03, None, None, .7)
@shot('m', Z5[2] - .06, 'menge', 'V', 'oma')
def s22b(D, t, T):
    q = plopp(t, .15, .3); [steh(F, x, y, (1 - q) * PI * .8 * (-1) ** i, T, i, 'falsch', (0, 0), blinz=False, kopf=(.08, .22 * q * (-1) ** i, 0)) for i, (F, x, y) in enumerate(((D['V'][0], -4.0, -2.6), (D['V'][1], -1.3, -3.6), (D['V'][2], 1.6, -2.8), (D['V'][3], 4.3, -3.4), (D['oma'], 6.0, -1.4)))]; D['sonne'].data.energy = 2.4; ges(D, (0, -13, 2.0), (0, -3, 4.6), 1300, (1, .75, .6)); fk(t, 1.15, ((0, -14.4, 3.8), (.1, -3, 4.4)), ((0, -11.2, 4.2), (.1, -3, 4.5)), 52, .06, None, None, .9, 0, .05, 0)
@shot('m', Z5[4] - .06, 'junge', 'papaf')
def s22c(D, t, T): steh(D['junge'], -1.0, -4.9, PI, T, 1, 'schock', blinz=False, aL=(1.2, -.1), aR=(1.2, -.1)); setz_z(D['junge'], -.75); steh(D['papaf'], .45, -3.3, 0, T, 0, 'laecheln' if t < .30 else 'falsch', (0, .05), blinz=False, kopf=(.12, .24 * plopp(t, .25, .3), 0), aL=(1.35, -.12), aR=(1.35, -.12)); setz_z(D['papaf'], .75); D['sonne'].data.energy = 2.2; ges(D, (4.5, -9, 3.4), (.4, -3.4, 5.4), 420, (1, .75, .6)); fk(t, 1.7, ((-.5, -12.4, 5.0), (.2, -3.6, 5.2)), ((.2, -9.4, 5.6), (.45, -3.6, 5.5)), 40, .03, None, None, .8, 0, .04, 0)
if __name__ == '__main__': start(3.75)
