"""As Big as Your NAME – Teil 1 (552)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.namenwelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
KRABBEL = {**NULL, 'huefte': (.55, 0, 0), 'bauch': (.35, 0, 0), 'brust': (.35, 0, 0), 'hals': (-.35, 0, 0), 'kopf': (-.55, 0, 0), 'kiefer': (.2, 0, 0), 'oberarmL': (-1.1, -.35, 0), 'oberarmR': (-1.3, .35, 0), 'unterarmL': (-.4, 0, 0), 'unterarmR': (-.2, 0, 0), 'fingerL': (-.3, 0, 0), 'fingerR': (-.3, 0, 0), 'beinL': (-1.1, -.2, 0), 'beinR': (-.6, .2, 0), 'wadeL': (1.0, 0, 0), 'wadeR': (.9, 0, 0)}
TIEF = misch(KRABBEL, {'huefte': (.75, 0, 0), 'bauch': (.45, 0, 0), 'brust': (.40, 0, 0), 'kopf': (-.75, 0, 0)}, 1)
def dauer(a, b): return (Z(b) if isinstance(b, str) else b) - (Z(a) if isinstance(a, str) else a)
def klein(D, x, y, d, T, au='neutral', k=.09, saat=0, **kw): steh(D['pip'], x, y, d, T, saat, au, **kw); gross(D['pip'], k); return D['pip']
# ------------------------------------------------ Die Regel
@shot('s', 0.0, 'koenig', 'pip', 'br_')
def s01(D, t, T):
    a = .38; q = klemm(t / a) ** 1.6; K = D['koenig']; K.pose(3.7, 7, dreh=0, bR=lerp(.98, .28, q), bL=-.10, aL=(.3, .3), aR=(-.3, .3), kopf=(.55, 0, 0), rumpf=(.16, 0, 0)); K.gesichtsbild('wut', (0, .8)); gross(K, 7.2); lauf(D['pip'], .1 - .35 * t, -5.2 - 2.0 * t, .06, T, 13, 1.0, 'schrei' if t < .9 else 'schock', kopf=(.05, 0, 0), saat=2); gross(D['pip'], .36); D['br'].pose((.1, 1.2, .2), t - a, 1.5); D['sr'].w.location = (0, 0, -90)
    fuell(D, (-3.0, -10.5, 4.2), 1700); ges(D, (-9, -9, 20), (2, 4, 24), 9000, (.8, .88, 1)); fk(t, 1.4, ((.75, -8.3, .60), (.1, -2, 3.2)), ((.45, -10.6, .66), (.05, -2, 3.9)), 80, .06, None, None, .4, 0, .06 + .20 * float(a < t < a + .35))
@shot('s', 1.38, 'koenig', 'menge')
def s01b(D, t, T):
    q = klemm(t / .25); K = D['koenig']; steh(K, -1.5, 27, .05, T, 1, 'wut' if t < .9 else 'kalt', (0, .7), blinz=False, kopf=(.42, 0, 0), aL=(.2, .25), aR=(-.2, .25), rumpf=(.10, 0, 0)); gross(K, 7.2); D['menge'].location = (0, -1.2, 0); fuell(D, (0, -7, 7), 700); d = 3.4 - 1.38; ges(D, (-9, 2, 30), (0, 24, 34), 9000, (.8, .88, 1)); fk(t, d, ((3.4, -14.5, 1.0), (.2, 10, 8.5)), ((2.2, -12.2, 1.0), (.2, 10, 16.5)), 74, .05, None, None, 1.0, 2, .16)
@shot('s', 'S02', 'held', 'menge')
def s02(D, t, T):
    F = D['held']; q = plopp(t, .05, .5); k = lerp(1.0, 2.2, q); steh(F, 0, 13, 0, T, 0, 'laecheln', aR=(2.6, .5), aL=(.1, .5), kopf=(.2, 0, 0)); gross(F, k); D['menge'].location = (0, .5, 0); fuell(D, (0, -7, 7), 700); [setattr(o.rotation_euler, 'z', PI) for o in D['menge'].children]; ges(D, (-7, -4, 13), (0, 13, 9), 4200); d = dauer('S02', 'S03'); fk(t, d, ((3.4, -13.5, 2.0), (0, 6, 6.8)), ((2.4, -12.0, 2.0), (0, 6, 8.0)), 62, .04, None, None, .8)
@shot('s', 'S03', 'koenig', 'menge')
def s03(D, t, T):
    K = D['koenig']; k = 8.5; steh(K, 0, 44, 0, T, 1, 'kalt', (0, .8), blinz=False, kopf=(.40, 0, .06 * math.sin(T)), aL=(-.2, .42), aR=(-.2, .42)); gross(K, k); D['menge'].location = (0, 3, 0); fuell(D, (0, -6, 7), 700); [setattr(o.rotation_euler, 'z', PI) for o in D['menge'].children]; d = dauer('S03', 'S04'); ges(D, (-16, 8, 34), (0, 40, 36), 21000, (.85, .9, 1)); fk(t, d, ((-3.0, -12.5, 1.2), (0, 20, 12)), ((-2.6, -9.5, 1.2), (0, 20, 24)), 74, -.05, None, None, .9, 0, .05)
@shot('t', 'S04', 'pip', 'tasse')
def s04(D, t, T):
    flacker(D, T); d = dauer('S04', 'S06'); a = dauer('S04', 'S05'); D['tasse'].location = (2.2, 7, 0); steh(D['pip'], -1.6, -1.6, .1, T, 0, 'traurig' if t < a else 'ernst', (.0, .1), kopf=(.05, 0, .10)); ges(D, (-5.5, -7, 6), (-1.5, -1.6, 3), 520); fk(t, d, ((-3.6, -12.5, 1.5), (-.2, 2, 4.0)), ((-2.2, -7.2, 3.0), (-1.2, 0, 3.6)), 52, 0, None, None, .5, 2)
@shot('t', 'S06', 'pip', 'tasse')
def s06(D, t, T):
    flacker(D, T); F = D['pip']; F.pose(-.5, -.9, z=2.15 + .25 * ein(t, .1, .5), dreh=.15, aL=(1.25, .35), aR=(1.25, .35), kopf=(.16, .1, .12)); F.gesichtsbild('zu' if t < .35 else 'traurig', (.4, .2), zu(T, 1)); ges(D, (-3, -10, 9), (.5, 0, 4.6), 1000); d = dauer('S06', 'S07'); fk(t, d, ((5.2, -11.5, 4.2), (1.9, 0, 4.0)), ((3.4, -10.2, 5.4), (1.2, 0, 4.3)), 54, .03, None, None, .5)
def junigross(D, T, au, y=16, z=-20, x=0, kopf=(.35, 0, 0), k=7.0, blick=(0, .5)): F = D['june']; steh(F, x, y, 0, T, 2, au, blick, kopf=kopf, rumpf=(.12, 0, 0), aL=(.7, .1), aR=(.7, .1)); gross(F, k); F.w.location.z += z; return F
@shot('t', 'S07', 'june', 'pip', 'tasse', 'sr_')
def s07(D, t, T):
    flacker(D, T); a = dauer('S07', 'S07~name') - .1; junigross(D, T, 'redet' if a < t < a + .7 and int(T * 8) % 2 else 'laecheln', kopf=(.20, .12, 0)); D['tasse'].location = (3.6, 2.0, 0); steh(D['pip'], -2.4, -3.8, PI - .35, T, 0, 'laecheln', kopf=(-.35, 0, 0)); D['sr'].pose((-2.4, -3.2, 2.4), t - a, 4.0, (PI / 2, 0, 0)); ges(D, (-10, -6, 13), (0, 12, 11), 5200); d = dauer('S07', 'S07~disappear') ; fk(t, d, ((-5.6, -13.5, 1.8), (.0, 6, 6.8)), ((-4.8, -12.0, 1.8), (.0, 6, 6.6)), 68, .03, None, None, .6)
@shot('t', Z('S07~disappear') - .35, 'pip', 'tasse')
def s07b(D, t, T):
    flacker(D, T); D['tasse'].location = (4, 6, 0); steh(D['pip'], 0, -3, 0, T, 0, 'angst', (0, .6), aL=(1.35, .05), aR=(1.35, .05), kopf=(.30, 0, 0)); ges(D, (-4, -9, 6), (0, -3, 3.4), 560); fk(t, 1.0, ((.9, -9.0, 4.2), (0, -2, 3.5)), ((.6, -8.0, 4.3), (0, -2, 3.5)), 48, 0, None, None, .4)
@shot('t', 'S08', 'june', 'pip')
def s08(D, t, T):
    flacker(D, T, .45); F = junigross(D, T, 'zu', x=5, kopf=(.30, 0, .45), z=-23.5); F.gesichtsbild('zu', (0, 0), 1); steh(D['pip'], -2.4, -4.6, PI - .5, T, 0, 'angst', kopf=(-.25, 0, 0), aL=(1.9, .4), aR=(1.8, .4)); D['geist'](.25 + .15 * math.sin(T * 9)); ges(D, (-8, -10, 9), (2, 4, 5), 3400, (.6, .75, 1)); fk(t, 1.1, ((-5.4, -12.8, 1.8), (.6, 6, 6.0)), ((-5.0, -11.6, 1.8), (.6, 6, 5.8)), 64, -.03, None, None, .5)
@shot('t', 'S09', 'pip', 'tasse')
def s09(D, t, T):
    d = dauer('S09', 'S10'); flacker(D, T, .5); D['tasse'].location = (.6, 5.5, 0); D['geist'](lerp(.30, .86, ein(t, .1, d - .2)) + .05 * math.sin(T * 13)); steh(D['pip'], 0, -3, 0, T, 0, 'schock', (0, .7), blinz=False, aL=(1.45, -.05), aR=(1.45, -.05), kopf=(.28, 0, 0)); ges(D, (-4, -9, 6), (0, -3, 3.4), 620, (.65, .8, 1)); fk(t, d, ((-.9, -8.6, 4.4), (0, -2, 3.3)), ((-.4, -7.2, 4.3), (0, -2, 3.3)), 50, .03, None, None, .5)
# ------------------------------------------------ Das Gesetz
@shot('s', 'S10', 'koenig', 'stumm')
def s10(D, t, T):
    K = D['koenig']; steh(K, 0, 38, 0, T, 1, 'wut_redet' if int(T * 8) % 2 else 'wut', (0, .7), blinz=False, kopf=(.42, 0, 0), aL=(.1, .3), aR=(1.55, .05), rumpf=(.12, 0, 0)); gross(K, 7.0); D['stumm'].location = (0, 3, 0); fuell(D, (0, -6, 7), 600); [setattr(o.rotation_euler, 'z', PI) for o in D['stumm'].children]; ges(D, (-14, 4, 32), (0, 34, 30), 17000, (.85, .9, 1)); fk(t, 1.2, ((2.4, -12.5, 1.6), (0, 20, 14.5)), ((2.0, -11.5, 1.6), (0, 20, 15.5)), 74, .05, None, None, .9, 0, .10)
@shot('s', 'S11', 'V', 'heer')
def s11(D, t, T):
    q = plopp(t, .15, .3); [steh(F, x, y, 0, T, i, 'angst' if t > .2 else 'redet', (.3 * (-1) ** i, .1), aL=(2.35 * q, -.45), aR=(2.35 * q, -.45), kopf=(.1, 0, 0)) for i, (F, x, y) in enumerate(zip(D['V'], (-3.3, -1.0, 1.3, 3.6), (-3.4, -4.2, -3.6, -4.4)))]; D['heer'].location = (0, 2.5, 0); ges(D, (-4, -12, 8), (0, -4, 4), 1500); fk(t, 1.8, ((-1.0, -13.4, 3.2), (.2, 0, 3.8)), ((-.6, -11.6, 3.4), (.2, 0, 3.9)), 50, -.02, None, None, .6)
@shot('s', 'S12', 'koenig')
def s12(D, t, T):
    K = D['koenig']; q = plopp(t, .0, .4); steh(K, 0, 34, 0, T, 1, 'laecheln', (0, .5), kopf=(.18, .10, 0), aL=(.1, .5), aR=(.1, .5)); gross(K, 7.4); h = 7.4 * 4.6; ges(D, (-14, 6, h + 6), (0, 33, h), 16000, (1, .85, .65)); d = dauer('S12', 'S13'); fk(t, d, ((7, -2, h - 13), (0, 30, h + 1)), ((5, 4, h - 8), (0, 30, h + .8)), 52, .06, None, None, .8, 2, .06)
@shot('s', 'S13', 'koenig', 'wolken')
def s13(D, t, T):
    a = dauer('S13', 'S13~crown') - .1; q = ein(t, a - .5, a + .7); K = D['koenig']; k = 14.0; steh(K, 0, 40, 0, T, 1, 'kalt', (0, .3), kopf=(-.05, 0, 0), aL=(.1, .3), aR=(.1, .3)); gross(K, k); K.w.location.z += lerp(-16, 6, q); D['wolken'].location = (0, 40, 66); D['wolken'].rotation_euler = (0, 0, .05 * t); D['kalt'].data.energy = 5; ges(D, (-40, -10, 100), (0, 40, 72), 70000, (1, .82, .6)); d = dauer('S13', 'S14'); fk(t, d, ((-14, -32, 78), (0, 40, 72)), ((-10, -26, 76), (0, 40, 76)), 58, .04, None, None, 1.0, 0, .10)
@shot('s', 'S14', 'V')
def s14(D, t, T):
    d = dauer('S14', 'S15'); V = D['V']
    for i, (F, x, y) in enumerate(zip(V, (3.0, 1.0, -1.2, -3.2), (-6.2, -7.0, -6.0, -7.2))): st = [1, .74, .52, .34, .22]; j = min(4, int(t / d * 5.2 + .2 * i)); z = plopp(t, max(0, (j - .2 * i) / 5.2 * d), .22); k = lerp(st[max(0, j - 1)], st[j], z); steh(F, x * (1 - .25 * t / d), y, .1 * (-1) ** i, T, i, 'angst' if i % 2 else 'schock', (0, -.5), kopf=(-.25, 0, 0)); gross(F, k)
    ges(D, (-3, -13, 6), (1, -6, 2), 1300); fk(t, d, ((-3.4, -13.6, 1.5), (2.0, -4, 2.6)), ((-2.6, -11.6, 1.1), (2.2, -4, 1.8)), 56, .05, None, None, .6)
# ------------------------------------------------ Das Namenlose
@shot('s', 'S15', 'mon')
def s15(D, t, T):
    q = ein(t, .1, 1.6); monster(D, 1.0, 34 - 9 * t, 1.0, T, misch(KRABBEL, {'oberarmL': (-1.1 - .5 * math.sin(T * 5), -.35, 0), 'oberarmR': (-1.3 + .5 * math.sin(T * 5), .35, 0)}, 1), .1, watt=500); [setattr(b.data, 'energy', 330 * (1 - ein(t, .15 * i, .15 * i + .1)) + 25) for i, b in enumerate(D['fackeln'][::-1])]; ges(D, (0, 10, 12), (0, 26, 3), 1500, (.6, .75, 1)); d = dauer('S15', 'S16'); fk(t, d, ((-1.6, -4, 1.3), (.6, 24, 4.2)), ((-1.2, 0, 1.3), (.6, 24, 3.6)), 52, .05, None, None, .7)
@shot('s', 'S16', 'menge')
def s16(D, t, T):
    D['menge'].location = (0, -2.5, 0); [setattr(o, 'rotation_euler', (0, 0, .06 * math.sin(T * 21 + i))) for i, o in enumerate(D['menge'].children)]; ges(D, (-4, -11, 8), (0, -2, 4), 1700); d = dauer('S16', 'S17'); fk(t, d, ((-4.2, -9.4, 3.2), (0, 0, 4.0)), ((1.4, -8.4, 3.6), (.6, 0, 4.1)), 54, .05, None, None, 1.0, 0, .08)
@shot('s', 'S17', 'mon', 'br_')
def s17(D, t, T):
    q = plopp(t, .08, .35); monster(D, 0, 12, lerp(1.0, 1.45, q), T, misch(KRABBEL, SCHREI, q), q, watt=700); D['br'].pose((0, 11, .2), t - .1, 1.2); ges(D, (-6, -1, 9), (0, 12, 9), 2600, (.75, .85, 1)); d = dauer('S17', 'S18'); fk(t, d, ((1.8, -5.6, 1.6), (0, 10, 7.4)), ((1.4, -3.2, 1.8), (0, 10, 9.6)), 62, -.07, None, None, 1.2, 2, .24, .05)
@shot('s', 'S18', 'mon', 'menge', 'br_')
def s18(D, t, T):
    d = dauer('S18', 'S19'); S3 = [1.45, 1.95, 2.6, 3.3]; k = S3[0]
    for i in range(3): k = lerp(k, S3[i + 1], plopp(t, .15 + i * (d - .5) / 3, .28))
    u = max(0, max((1 - abs(t - .28 - i * (d - .5) / 3) / .3) for i in range(3))); monster(D, 0, 22, k, T, misch(RUHE, SCHREI, .45 + .55 * u), .5 + .5 * u, watt=1500 * k); D['menge'].location = (0, 2, 0); fuell(D, (0, -7, 7), 600); [setattr(o.rotation_euler, 'z', PI) for o in D['menge'].children]; D['br'].pose((0, 18, .2), (t - .15) % ((d - .5) / 3), 1.8); ges(D, (-12, -2, 18), (0, 22, 5 + 6.5 * k), 3200 * k, (.75, .85, 1)); fk(t, d, ((-3.4, -14.0, 1.4), (0, 14, 9.0)), ((-2.8, -11.5, 1.4), (0, 14, 17.5)), 74, .05, None, None, 1.0, 0, .10 + .22 * u)
@shot('s', 'S19', 'mon', 'br_')
def s19(D, t, T):
    a = .35; q = ein(t, a, a + .7); x0, y0, z0 = D['dachort']; D['dach'].location = (x0 + 16 * q, y0 - 6 * q, z0 + 15 * q); D['dach'].rotation_euler = (.2 * q, .9 * q, 0); monster(D, -4, y0 - 12, 5.2, T, misch(RUHE, {**SCHREI, 'oberarmL': (-1.7 - .5 * q, -.25 - .6 * q, 0), 'unterarmL': (-.25, 0, 0), 'oberarmR': (-1.2, .5, 0), 'brust': (.05, .25 * q, 0)}, .6 + .4 * q), .5 + .5 * q, watt=9000); D['br'].pose((x0 + 2, y0 - 8, z0), t - a, 5.0); ges(D, (-40, 10, 60), (0, y0 - 10, 45), 70000, (.75, .85, 1)); d = dauer('S19', 'S20'); fk(t, d, ((-6, 6, 2), (2, 70, 33)), ((-5, 10, 2), (3, 70, 36)), 62, .07, None, None, 1.0, 0, .30)
@shot('s', 'S20', 'koenig', 'mon')
def s20(D, t, T):
    K = D['koenig']; lauf(K, 1.0, 40 - 16 * t, 0, T, 11, .9, 'schock'); gross(K, 4.6); monster(D, -8, 70, 5.2, T, SCHREI, 1, watt=9000); ges(D, (-12, 0, 26), (0, 34, 20), 13000); d = dauer('S20', 'S21'); fk(t, d + .2, ((3.4, -9, 1.6), (0, 24, 15)), ((3.0, -10, 1.6), (0, 20, 17)), 72, -.06, None, None, 1.0, 0, .30)
@shot('s', 'S21', 'mon', 'pip')
def s21(D, t, T):
    d = dauer('S21', 'S22'); a = dauer('S21', 'S21~smaller') - .1; klein(D, .35, -6, PI, T, 'schock', kopf=(-.35, 0, 0), aL=(.3, .3), aR=(.3, .3)); q = ein(t, .2, d); monster(D, 0, 40 - 5 * q, 3.6, T, misch(RUHE, KRABBEL, .55 + .25 * q), .7, watt=5000); ges(D, (2.0, -7.6, 1.3), (.35, -6, .3), 16); D['kalt'].data.energy = 4; fk(t, d, ((.95, -7.6, .24), (.25, 6, 5.6)), ((.80, -7.2, .22), (.2, 6, 5.6)), 66, .04, None, None, .06, 0, .015)
@shot('s', 'S22', 'mon', 'pip')
def s22(D, t, T):
    a = dauer('S22', 'S22~opened') - .1; q = ein(t, 0, a + .1); o = plopp(t, a, .4); klein(D, .35, -6, PI, T, 'schock', kopf=(-.45, 0, 0), aL=(.2, .5), aR=(.2, .5), blinz=False); monster(D, 0, 30 - 3.0 * q, 3.4, T, misch(misch(RUHE, KRABBEL, .8), misch(TIEF, {'kiefer': (1.0 * o + .05, 0, 0)}, 1), .5 + .5 * q), .3 + .7 * o, watt=5000); p = D['mon'].ort('kopf', (0, -1.6, 8.6)); ges(D, tuple(p + np.array([-9, -10, 6])), tuple(p), 6000, (.75, .85, 1)); d = dauer('S22', 'S23'); fk(t, d, ((.95, -7.8, .26), (.2, 6, 5.0)), ((.80, -7.3, .22), (.1, 6, 5.0)), 64, -.04, None, None, .07, 0, .02 + .05 * o)
@shot('s', 'S23', 'mon', 'pip', 'sr_')
def s23(D, t, T):
    a = dauer('S23', 'S23~Pip'); spr = plopp(t, a - .08, .12) * (1 - ein(t, a + .22, a + .4)); monster(D, 0, 21, 4.4, T, misch(TIEF, {'kiefer': (.10 + .35 * spr, 0, 0), 'kopf': (-.68, 0, .16)}, 1), .12 * (1 - ein(t, 0, a)), watt=5000); p = D['mon'].ort('kopf', (0, -1.6, 8.9)); klein(D, .35, -6, PI, T, 'neutral', kopf=(-.4, 0, 0)); ges(D, tuple(p + np.array([-10, -11, 7])), tuple(p), 9000, (1, .88, .72)); D['sr'].pose(tuple(p + np.array([0, -3, -2])), t - a, 9.0, (PI / 2, 0, 0)); c = Vector(p); fk(t, dauer('S23', 'S24'), (c + Vector((3.0, -17.5, -4.2)), c + Vector((0, 0, -.3))), (c + Vector((1.6, -13.0, -3.2)), c + Vector((0, 0, -.2))), 50, .04, None, None, .5)
@shot('s', 'S24', 'mon', 'pip', 'sr_', 'br_')
def s24(D, t, T):
    a = .28; q = plopp(t, a, .55); w = plopp(t, a + 1.0, .4); k = lerp(.09, 1.0, q); steh(D['pip'], .35, -6, 0, T, 0, 'schock', (0, .4 if t > 1.2 else -.4), blinz=False, kopf=(.25 - .3 * ein(t, 1.2, 1.7), 0, 0), aL=(.5 + .5 * q, .5), aR=(.5 + .5 * q, .5)); gross(D['pip'], k); D['sr'].pose((.35, -6, .15), t - a, 6.0); D['br'].pose((.35, -6, .1), t - a - .05, .9); monster(D, -3.0, 36, 3.1, T, misch(TIEF, {'kiefer': (.12, 0, 0), 'kopf': (-.62, 0, .1)}, 1), .08, watt=2500); D['sr'].w.rotation_euler = (0, 0, 0); ges(D, (-4, -13, 6), (.35, -6, 3.4), 900 * q + 60, (1, .86, .66)); fk(t, 2.4, ((1.5, -10.6, .35), (.3, -4, .8 + 1.6 * q)), ((-.9, -13.2, 1.5), (.25, -4, 4.4)), 60, -.04, None, None, .5, 0, .12 * float(a < t < a + .6))
start(2.0)
