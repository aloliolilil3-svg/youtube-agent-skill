"""As Big as Your NAME – Teil 2 (552)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.namenwelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
def dauer(a, b): return (Z(b) if isinstance(b, str) else b) - (Z(a) if isinstance(a, str) else a)
KNIE = {**NULL, 'bauch': (.42, 0, 0), 'brust': (.40, 0, 0), 'hals': (-.1, 0, 0), 'kopf': (-.35, 0, 0), 'kiefer': (.06, 0, 0), 'oberarmL': (-.75, -.15, 0), 'oberarmR': (-.45, .25, 0), 'unterarmL': (-.5, 0, 0), 'unterarmR': (-.4, 0, 0)}
HAND = misch(KNIE, {'oberarmL': (-1.35, .10, 0), 'unterarmL': (-.35, 0, 0)}, 1)
HAUS = 2.0; MON = 2.7
def pipg(D, x, y, d, T, au, k=HAUS, saat=0, **kw): steh(D['pip'], x, y, d, T, saat, au, **kw); gross(D['pip'], k); return D['pip']
def antlitz(D, dx=-10, dy=-11, dz=6, watt=6000, c=(.75, .85, 1)): p = D['mon'].ort('kopf', (0, -1.6, 8.8)); ges(D, tuple(p + np.array([dx, dy, dz])), tuple(p), watt, c); return Vector(p)
# ------------------------------------------------ Der Name
@shot('s', 0.0, 'mon', 'pip', 'sr_', 'br_')
def s01(D, t, T):
    q = ein(t, 0, .30); monster(D, .5, 13.5 - 3.5 * q, 2.0, T, misch(HAND, {'kiefer': (1.05 - .7 * ein(t, .5, .9), 0, 0), 'kopf': (-.2, 0, .12), 'bauch': (.6, 0, 0)}, 1), 1 - .6 * ein(t, .5, 1.1), watt=900); p = antlitz(D, -5, -8, 3, 3000); steh(D['pip'], -1.5, -1.0, PI - .35, T, 0, 'schock', kopf=(-.30, 0, 0), aL=(.3, .3), aR=(.5, .5), rumpf=(-.12, 0, 0)); D['sr'].pose(tuple(p + Vector((0, -1.5, -1.0))), t - .02, 7.0, (PI / 2, 0, 0)); D['br'].pose((0, 9, .2), t + .05, 1.0); fk(t, 1.7, ((1.3, -9.4, 1.8), (-.1, 6, 10.2)), ((1.0, -8.4, 1.8), (-.1, 6, 10.6)), 68, -.06, None, None, 1.0, 2, .30, 0)
@shot('s', Z('S02') - .12, 'pip', 'sr_', 'br_')
def s02(D, t, T):
    a = .20; q = plopp(t, a, .75); k = lerp(1.0, HAUS, q); pipg(D, 0, 2, 0, T, 'schock' if t < 1.4 else 'laecheln', k, kopf=(.10 + .25 * ein(t, 1.4, 2.2), 0, 0), aL=(.4 + .9 * q, .7), aR=(.4 + .9 * q, .7)); D['sr'].pose((0, 2, .2), t - a, 8.0); D['br'].pose((0, 2, .1), t - a, 1.5); ges(D, (-6, -9, 13), (0, 2, 4 + 4 * q), 2600, (1, .84, .62)); d = dauer(Z('S02') - .12, 'S03'); fk(t, d, ((3.0, -11.5, 1.1), (0, 2, 3.6 + 3.2 * q)), ((-1.6, -12.4, 1.1), (0, 2, 6.8)), 66, .05, None, None, .8, 0, .2 * float(a < t < a + .7))
@shot('s', 'S03', 'mon', 'pip')
def s03(D, t, T):
    d = dauer('S03', 'S05'); monster(D, 5.2, 12, MON, T, misch(KNIE, {'kopf': (-.10 + .1 * math.sin(T * 1.6), 0, .16 * math.sin(T * 1.1))}, 1), .10, dreh_=-.62, watt=2600); pipg(D, -4.6, 3.5, PI - .75, T, 'traurig', kopf=(-.30, 0, 0)); p = antlitz(D, -11, -9, 3, 4600, (1, .84, .66)); fk(t, d, ((-11.5, -10.5, 11.0), (1.2, 9, 14.6)), ((-9.5, -8.5, 11.5), (1.4, 9, 15.6)), 66, .04, None, None, .5)
@shot('s', 'S05', 'mon')
def s05(D, t, T):
    a = dauer('S05', 'S06'); d = dauer('S05', 'S07'); monster(D, 0, 14, MON, T, misch(KNIE, HAND, ein(t, 0, .7)), .08, watt=1500); h = Vector(D['mon'].ort('fingerL', (2.05 + .58, -.47, 7.75 - 4.95 * 1.46))); ges(D, tuple(h + Vector((-4, -7, 5))), tuple(h), 1600, (1, .86, .7)); q = ein(t, a - .5, a + .3); fk(t, d, (h + Vector((3.2, -10.5, 1.5)), h + Vector((-.6, 0, .8))), (h + Vector((.8, -4.6, .7)), h + Vector((0, 0, -.2))), 48, .06, None, None, .5)
@shot('t', 'S07', 'tasse', 'pip')
def s07(D, t, T):
    flacker(D, T); D['tasse'].rotation_euler = (0, 0, -.42); steh(D['pip'], 5.2, -7.2, -1.0 + PI, T, 0, 'traurig', kopf=(-.05, .4, 0)); weg(D['pip']); ges(D, (1, -13, 7), (2.7, -3.8, 2.8), 1400, (1, .86, .7)); d = dauer('S07', 'S08'); fk(t, d, ((6.0, -14.0, 4.6), (1.9, -1, 2.7)), ((5.4, -10.6, 3.9), (3.3, -1.6, 2.7)), 48, -.04, None, None, .5)
@shot('s', 'S08', 'pip')
def s08(D, t, T):
    F = pipg(D, 0, 0, 0, T, 'weint', kopf=(.0, 0, .08), blinz=False); ges(D, (-6, -9, 11), (0, 0, 7.4), 1700, (1, .84, .66)); fk(t, 1.0, ((1.0, -7.4, 7.2), (0, 0, 7.7)), ((.6, -6.2, 7.3), (0, 0, 7.8)), 48, 0, None, None, .4)
# ------------------------------------------------ Was damals geschah
@shot('s', 'S09', 'koenig', 'rosa', 'heer')
def s09(D, t, T):
    K = D['koenig']; steh(K, 4.6, 21, -.18, T, 1, 'wut_redet' if int(T * 7) % 2 else 'wut', (0, .6), blinz=False, kopf=(.45, 0, 0), rumpf=(.18, 0, 0), aL=(.2, .4), aR=(1.4, .2)); gross(K, 4.0); steh(D['rosa'], -1.7, -2.0, .30, T, 2, 'ernst', (-.1, 0), kopf=(.02, .16 * math.sin(T * 6.5), 0), aL=(.1, .2), aR=(.1, .2)); D['heer'].location = (0, 3.0, 0); ges(D, (-5, -10, 7), (-.7, -2, 4), 900, (1, .86, .7)); fuell(D, (-6, 8, 24), 9000, (.85, .9, 1)); d = dauer('S09', 'S10'); fk(t, d, ((-3.0, -10.2, 1.7), (.4, 4, 6.6)), ((-2.2, -8.4, 1.9), (.4, 4, 6.8)), 66, -.05, None, None, .7)
@shot('s', 'S10', 'rosa', 'stumm', 'br2_')
def s10(D, t, T):
    d = dauer('S10', 'S11'); q = ein(t, .3, d - .1); D['geist'](.88 * q); steh(D['rosa'], 0, -3.0, 0, T, 2, 'schock' if t > .8 else 'traurig', (.3 * math.sin(T * 4), .1), kopf=(.05, .5 * math.sin(T * 2.6), 0), aL=(1.2, .3), aR=(1.2, .3)); D['stumm'].location = (0, 1.4, 0); [setattr(o.rotation_euler, 'z', PI) for o in D['stumm'].children]; D['br2'].pose((0, -3, 1.5), t - d + .55, 1.1); ges(D, (-5, -12, 7), (0, -3, 4), 1300, (.7, .82, 1)); fk(t, d, ((1.4, -13.0, 3.0), (0, 0, 3.7)), ((.8, -10.4, 3.2), (0, 0, 3.6)), 50, .04, None, None, .6)
@shot('s', 'S11', 'mon', 'menge', 'br_')
def s11(D, t, T):
    d = dauer('S11', 'S12'); k = 1.0
    for i in range(3): k = lerp(k, 1.0 + .62 * (i + 1), plopp(t, .12 + i * d / 3.2, .26))
    monster(D, 0, 17, k, T, misch(RUHE, SCHREI, .75 + .25 * math.sin(T * 9)), 1, watt=900 * k); D['menge'].location = (0, 0, 0); [setattr(o.rotation_euler, 'z', PI) for o in D['menge'].children]; fuell(D, (0, -8, 7), 700); D['br'].pose((0, 14, .2), (t - .12) % (d / 3.2), 1.4); antlitz(D, -9, -10, 5, 3400); fk(t, d, ((3.2, -12.5, 1.5), (0, 10, 7.5)), ((2.6, -11.0, 1.5), (0, 10, 13.5)), 70, -.05, None, None, 1.0, 0, .24)
# ------------------------------------------------ Der König kommt zurück
@shot('s', 'S12', 'koenig', 'mon', 'pip', 'br_')
def s12(D, t, T):
    d = dauer('S12', 'S13'); q = ein(t, 0, d * .75); K = D['koenig']; steh(K, 0, 56 - 14 * q, 0, T, 1, 'wut', (0, .8), blinz=False, kopf=(.48, 0, 0), rumpf=(.10, 0, 0), aL=(.3, .5), aR=(.3, .5)); gross(K, 13.5); K.w.location.z -= 22 * (1 - q); D['dach'].location = (0, 0, -90); pipg(D, 2.6, 3, PI, T, 'schock', kopf=(-.4, 0, 0)); monster(D, -4.6, 8, MON * .82, T, misch(KNIE, {'kopf': (-.7, 0, 0)}, 1), .1, dreh_=PI, watt=0); D['br'].pose((0, 40, 0), t % .8, 3.0); fuell(D, (2, -7, 12), 1500); ges(D, (-20, 8, 60), (0, 38, 60), 20000, (.85, .9, 1)); fk(t, d, ((1.4, -18.5, 2.0), (0, 14, 15)), ((1.0, -16.0, 2.0), (0, 14, 24)), 80, .05, None, None, 1.0, 0, .30)
@shot('s', 'S13', 'koenig', 'sr2_')
def s13(D, t, T):
    K = D['koenig']; k = 13.5; steh(K, 0, 50, 0, T, 1, 'wut_redet' if t > .12 else 'wut', (0, .7), blinz=False, kopf=(.30, 0, .04 * math.sin(T * 40)), rumpf=(.1, 0, 0)); gross(K, k); h = k * 4.55; D['sr2'].pose((0, 36, h - 6), t - .1, 34, (PI / 2, 0, 0)); ges(D, (-26, 6, h + 12), (0, 46, h), 85000, (1, .72, .5)); fk(t, 1.0, ((10, -14, h - 34), (0, 42, h - 3)), ((8, -8, h - 30), (0, 42, h - 3)), 58, -.08, None, None, 1.0, 2, .8)
@shot('s', 'S14', 'koenig', 'pip', 'mon')
def s14(D, t, T):
    d = dauer('S14', 'S15'); q = ein(t, .1, d); K = D['koenig']; k = 11.0; K.pose(5.2, 21, dreh=0, bR=.95 - .10 * q, bL=-.05, kopf=(.6, 0, 0), rumpf=(.15, 0, 0), aL=(.2, .4), aR=(.2, .4)); K.gesichtsbild('wut', (0, .8)); gross(K, k); K.w.location.z += 8 * (1 - q) + 2; pipg(D, .4, 1.5, PI, T, 'schock', kopf=(-.6, 0, 0), aL=(2.2, .5), aR=(2.2, .5)); monster(D, -6.6, 6, 1.7, T, misch(KNIE, {'kopf': (-.7, 0, 0)}, 1), .1, dreh_=PI - .4, watt=0); fuell(D, (0, -6, 9), 1500); D['sonne'].data.energy = .9; ges(D, (-12, -4, 6), (0, 14, 22), 9000, (.8, .88, 1)); fk(t, d, ((-1.8, -14.5, 1.3), (0, 8, 12.5)), ((-1.4, -12.8, 1.3), (0, 8, 11.5)), 78, .07, None, None, 1.0, 0, .10 + .25 * q)
@shot('s', 'S15', 'pip')
def s15(D, t, T):
    d = dauer('S15', 'S16'); q = ein(t, .3, d - .2); F = pipg(D, 0, 0, 0, T, 'zu_wut' if t < d * .6 else 'wut', kopf=(lerp(.30, -.38, q), 0, 0), rumpf=(-.14 * q, 0, 0), aL=(.2 - .5 * q, .55), aR=(.2 - .5 * q, .55), blinz=False); D['sonne'].data.energy = lerp(1.2, .5, q); ges(D, (-6, -10, 10), (0, 0, 7.4), 1700, (1, .84, .66)); fk(t, d, ((2.6, -13.5, 3.4), (0, 0, 6.4)), ((1.2, -7.6, 5.4), (0, 0, 7.9)), 50, -.05, None, None, .6, 0, .05)
@shot('s', 'S16', 'pip', 'sr_', 'br_')
def s16(D, t, T):
    F = pipg(D, 0, 0, 0, T, 'schrei', kopf=(-.30, 0, .03 * math.sin(T * 38)), rumpf=(-.16, 0, 0), aL=(-.5, .75), aR=(-.5, .75), blinz=False); a = dauer('S16', 'S16~Rosa') - .06; D['sr'].pose((0, -1.8, 7.8), t if t < a else t - a, 9.0 + 5 * float(t >= a), (PI / 2, 0, 0)); D['br'].pose((0, -1, .2), t - a, 1.4); ges(D, (-5, -10, 9), (0, 0, 7.6), 2400, (1, .82, .58)); fk(t, 1.3, ((-1.6, -8.4, 5.0), (0, 0, 7.7)), ((-1.2, -7.2, 5.2), (0, 0, 7.8)), 54, .08, None, None, 1.0, 2, .16)
def ruft(D, F, t, T, x=0, y=-3, au='schrei', watt=900, cam=1, k=1.0): steh(F, x, y, 0, T, 3, au if t > .12 else 'ernst', blinz=False, kopf=(-.22, 0, 0), aL=(1.9, .8), aR=(1.9, -.4) if 0 else (.5, .5), rumpf=(-.08, 0, 0)); gross(F, k); D['sr'].pose((x, y - .7, 4.0), t - .15, 5.0, (PI / 2, 0, 0)); ges(D, (-4, y - 7, 6), (x, y, 4), watt, (1, .84, .62)); fk(t, 1.2, ((1.4 * cam, y - 6.6, 3.0), (x, y, 4.0)), ((.9 * cam, y - 5.4, 3.2), (x, y, 4.1)), 52, .06 * cam, None, None, .8, 2, .05)
@shot('s', 'S17', 'june', 'sr_')
def s17(D, t, T): ruft(D, D['june'], t, T)
@shot('s', 'S18', 'V0', 'sr_')
def s18(D, t, T): ruft(D, D['V'][0], t, T, cam=-1)
@shot('s', 'S19', 'menge', 'sr_', 'br_')
def s19(D, t, T):
    d = dauer('S19', 'S20'); D['menge'].location = (0, -3, 0); [setattr(o, 'rotation_euler', (0, 0, .05 * math.sin(T * 17 + i))) for i, o in enumerate(D['menge'].children)]; D['sr'].pose((0, 3, 5.0), (t - .1) % .7, 13.0); ges(D, (-4, -13, 10), (0, 0, 4), 2600, (1, .84, .62)); fk(t, d, ((-2.2, -11.0, 5.6), (0, 2, 4.0)), ((1.6, -13.0, 9.0), (0, 5, 4.0)), 60, -.05, None, None, 1.0, 0, .10)
@shot('s', 'S20', 'mon', 'sr_', 'br2_')
def s20(D, t, T):
    d = dauer('S20', 'S21'); q = ein(t, .4, d); monster(D, 0, 16, MON, T, misch(KNIE, {**SCHREI, 'kopf': (-.7, 0, .15 * math.sin(T * 14)), 'kiefer': (1.0, 0, 0)}, q), .3 + .7 * q, watt=2600 + 9000 * q); D['ml'].data.color = (1, .85, .5); D['sr'].pose((0, 12, 1.0), t % .8, 16.0); D['br2'].pose((0, 13, 14), t - d + .5, 3.0); antlitz(D, -9, -13, 3, 6000, (1, .84, .60)); fk(t, d, ((2.0, -12, 2.0), (0, 14, 15.5)), ((1.0, -8.5, 2.6), (0, 14, 19)), 70, .05, None, None, 1.0, 0, .08 + .20 * q)
@shot('s', 'S21', 'rosa', 'pip', 'br2_', 'sr_')
def s21(D, t, T):
    d = dauer('S21', 'S22'); a = dauer('S21', 'S21~mom') - .1; q = ein(t, a - .2, a + .5); steh(D['rosa'], 2.2, 12, -.12 - .25 * q, T, 2, 'weint' if t < a else 'laecheln', (-.2, .5), kopf=(.30, 0, -.10 * q), aL=(.5, .15), aR=(.6 + .7 * q, -.1), rumpf=(.14, 0, 0)); gross(D['rosa'], 4.6); pipg(D, -3.4, 4.2 + 1.2 * q, PI - .5, T, 'weint', kopf=(-.5, 0, 0), aL=(1.6 * q + .2, .2), aR=(1.6 * q + .2, .2)); D['br2'].pose((1.5, 10, 13), t, 4.2); D['sr'].pose((2, 10, 12), t, 20, (PI / 2, 0, 0)); p = 4.6 * 1.05 * 4.4; ges(D, (-8, -4, p + 5), (2.2, 12, p), 8000, (1, .84, .62)); fuell(D, (-7, -4, 9), 900); fk(t, d, ((-3.0, -14.5, 4.0), (.6, 9, 13.5)), ((-1.6, -11.5, 6.0), (.4, 9, 14.5)), 68, -.04, None, None, .7)
# ------------------------------------------------ Klein
@shot('s', 'S22', 'koenig', 'pip')
def s22(D, t, T):
    d = dauer('S22', 'S23'); a = d - .75; q = ein(t, a, d); K = D['koenig']; steh(K, 0, 46, 0, T, 1, 'schock' if t > .5 else 'kalt', (0, .5), kopf=(.35, .5 * math.sin(T * 3.2), 0), aL=(.5 + .8 * q, .5), aR=(.5 + .8 * q, .5), blinz=False); gross(K, lerp(12.5, 2.0, q)); ges(D, (-22, 6, 50), (0, 44, 46 - 34 * q), 60000 * (1 - .8 * q), (.85, .9, 1)); fk(t, d, ((-4, -14, 2.0), (0, 22, 25)), ((-3, -12, 2.0), (0, 26, 8)), 78, .05, None, None, .8, 0, .06)
def schrumpf(name, k0, k1, au, cam):
    def f(D, t, T): K = D['koenig']; q = plopp(t, .04, .26); k = lerp(k0, k1, q); steh(K, .4 * math.sin(T * 30) * (1 - q), 0, 0, T, 1, au, (0, .1), blinz=False, kopf=(-.1 - .15 * q, .2 * math.sin(T * 5), 0), aL=(1.6, .5), aR=(1.6, .5)); gross(K, k); h = k1 * 4.6; ges(D, (-1.4 * h, -2.6 * h, 1.8 * h), (0, 0, .8 * h), 62 * h * h, (.95, .92, .9)); D['sr'].pose((0, 0, .05), .3 + t, 2.5 * k1); fk(t, .9, cam[0], cam[1], 52, cam[2], None, None, .25 * k1, 2)
    f.__name__ = name; return f
shot('s', 'S23', 'koenig', 'sr_')(schrumpf('s23', 3.4, 1.9, 'schock', (((3, -19, 2.0), (0, 0, 5.4)), ((2, -17, 2.4), (0, 0, 5.2)), .05)))
shot('s', 'S24', 'koenig', 'sr_')(schrumpf('s24', 1.4, .50, 'angst', (((-1.4, -6.4, 1.6), (0, 0, 1.5)), ((-1.0, -5.4, 1.5), (0, 0, 1.4)), -.05)))
shot('s', 'S25', 'koenig', 'sr_')(schrumpf('s25', .30, .10, 'schrei', (((.35, -1.5, .75), (0, 0, .32)), ((.22, -1.15, .55), (0, 0, .32)), .05)))
@shot('t', 'S26', 'haube', 'koenig', 'pip', 'br_')
def s26(D, t, T):
    flacker(D, T); a = dauer('S26', 'S26~teacup') - .1; q = ein(t, 0, a) ** 2; H = D['haube']; H.rotation_euler = (PI, 0, .5); H.location = (0, 0, 4.55 + 9.5 * (1 - q)); K = D['koenig']; steh(K, 0, 0, 0, T, 1, 'schrei', (0, -.4), blinz=False, kopf=(-.45, 0, 0), aL=(2.7, .3), aR=(2.7, .3)); gross(K, .5); steh(D['june'], 5, 19, -.2, T, 2, 'laecheln', (0, .5), kopf=(.3, 0, 0)); D['br'].pose((0, 0, .1), t - a, .8); ges(D, (-5, -9, 6), (0, 0, 2), 700); d = dauer('S26', 'S27'); fk(t, d, ((2.8, -11.0, 1.3), (0, 0, 2.6)), ((2.2, -12.5, 1.9), (0, 0, 2.6)), 54, .05, None, None, .6, 0, .22 * float(a < t < a + .25))
@shot('t', 'S27', 'haube', 'scherben', 'br_')
def s27(D, t, T):
    d = dauer('S27', 'S28'); a = dauer('S27', 'S27~broke') - .05; z = t < a; flacker(D, T, .55); H = D['haube']; H.rotation_euler = (PI, .05 * math.sin(T * 31) * ein(t, a - .9, a), .5); H.location = (0, 0, 4.55 + .25 * abs(math.sin(T * 13)) * ein(t, a - .9, a)); zeig(D['scherben'], not z); zeig(H, z); D['br'].pose((0, 0, 1.2), t - a, 2.2); ges(D, (-5, -10, 7), (0, 0, 2), 900, (.8, .88, 1)); fk(t, d, ((-3.0, -14.0, 3.2), (0, 0, 2.4)), ((-2.0, -11.0, 3.0), (0, 0, 2.0)), 52, -.05, None, None, .6, 0, .35 * float(t > a), a)
@shot('t', 'S28', 'koenig', 'scherben')
def s28(D, t, T):
    d = dauer('S28', 'S29'); q = 0
    for i in range(3): q = lerp(q, (i + 1) / 3, plopp(t, .15 + i * d / 3.4, .25))
    flacker(D, T, .45); K = D['koenig']; steh(K, .5, 5.5, 0, T, 1, 'kalt', (0, .2), blinz=False, kopf=(.30 * q, 0, 0), aL=(.1, .3), aR=(.1, .3)); gross(K, lerp(.5, 3.6, q)); ges(D, (-9, -4, 3.0), (0, 5, 3 + 12 * q), 2600 + 4200 * q, (1, .74, .5)); fk(t, d, ((1.8, -12.0, 1.2), (.3, 3, 2.6)), ((1.2, -10.5, 1.2), (.3, 3, 10.5)), 70, .06, None, None, .8, 0, .14)
@shot('t', 'S29', 'koenig')
def s29(D, t, T):
    q = ein(t, 0, 2.2); flacker(D, T, .35); K = D['koenig']; steh(K, .3, 5, 0, T, 1, 'kalt' if t < .9 else 'falsch', (0, .1), blinz=False, kopf=(-.10 + .06 * q, 0, .12 * q), rumpf=(.10 + .08 * q, 0, 0)); gross(K, 3.0); h = 3.0 * 4.6; ges(D, (-7, -7, h - 6), (.3, 3, h), 3400, (1, .74, .5)); fk(t, 2.4, ((1.4, -14.5, h - 3.4), (.3, 3, h - .2)), ((.6, -9.4, h - 1.6), (.3, 3, h - .3)), 50, -.04, None, None, .5)
start(2.0)
