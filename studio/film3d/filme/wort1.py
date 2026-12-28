"""One Word – Teil 1 (556)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.wortwelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
def dauer(a, b): return (Z(b) if isinstance(b, str) else b) - (Z(a) if isinstance(a, str) else a)
def rede(T): return 'redet' if math.sin(T * 17) > 0 else 'redet2'
# ------------------------------------------------ Die Regel
W1 = (.0, .38, .68, .92, 1.30, 1.74, 2.42)
@shot('p', 0.0, 'B5', 'wort_', 'wort2_')
def s01(D, t, T):
    F = D['B5']; steh(F, 0, -3, .12, T, 1, 'schrei' if int(t * 7) % 2 == 0 else 'redet', (0, .1), blinz=False, aL=(1.0, .5), aR=(1.2, .45), kopf=(-.10 + .06 * math.sin(T * 13), 0, .06 * math.sin(T * 9)), rumpf=(.10, 0, 0)); versteinern(F, .28 + .30 * t / 1.3, 0, 1); m = mund(F); m = m + (0, -.25, -.30); D['wort'].pose(m, m + (-2.9, -3.4, -1.5), t + .75, 3, 1.5, watt=500, bogen_=0); D['wort2'].pose(m, m + (2.9, -3.4, -1.3), t + .6, 3, 1.4, watt=0, bogen_=0); ges(D, (-4, -10, 5), (0, -3, 4), 900); statuen_weg(D, 2, 6); fk(t, 1.35, ((.5, -8.4, 3.1), (0, -3, 3.55)), ((.2, -7.4, 3.2), (0, -3, 3.8)), 60, .05, None, None, .8, 2, .10)
@shot('p', 1.30, 'B5', 'wort_', 'B2')
def s01b(D, t, T):
    F = D['B5']; d = dauer(1.30, 'S02'); steh(F, 1.5, -3, -PI / 2 + .55, T, 1, 'schock' if t > 1.15 else rede(T), (.3, -.3), blinz=False, aL=(1.35, .15), aR=(1.35, .15), kopf=(.30 * ein(t, .9, 1.2), 0, 0)); versteinern(F, .58 + .30 * klemm(t / 1.15), 0, 1); G = D['B2']; steh(G, -2.4, -3.2, PI / 2 - .5, T, 2, 'schock', (.3, .2), blinz=False, aR=(2.2, -.5), aL=(.2, .1)); D['wort'].pose(mund(F), mund(G, .3), t + .3, 1.3, 1.1, watt=500); ges(D, (-2, -11, 6), (0, -3, 3.8), 1000); fk(t, d, ((-.6, -10.6, 3.2), (-.2, -3, 3.4)), ((.7, -8.2, 3.6), (.5, -3, 3.8)), 60, -.05, None, None, .7)
@shot('p', 'S02', 'B5', 'br_')
def s02(D, t, T):
    a = dauer('S02', 'S02~turn'); F = D['B5']; q = ein(t, .9, a - .25); u = klemm((t - a) / .35); steh(F, 0, -3, 0, 0 if t > a else T, 1, 'schock' if t < a - .5 else 'schrei', (0, .2), blinz=False, aL=(1.5 * min(1, t * 2), .2), aR=(1.4 * min(1, t * 2), .3), kopf=(.18 - .35 * ein(t, a - .5, a), 0, .08)); versteinern(F, .70 + .30 * q, 0, 1); u > 0 and versteinern(F, 1 - .0001, 1 + u, 1 + u); D['br'].pose((0, -3.6, 2.4), t - a, .45, .35); ges(D, (-3, -9, 6), (0, -3, 4), 560); d = dauer('S02', 'S03'); fk(t, d, ((.8, -7.2, 3.9), (0, -3, 4.1)), ((.25, -5.9, 4.4), (0, -3, 4.5)), 48, .03, None, None, .5, 0, .16 * float(t > a), a)
@shot('p', 'S03', 'B0', 'B1', 'B2', 'B3', 'B4', 'B5')
def s03(D, t, T):
    for n, x, y, d, au, aL, aR, k in (('B5', .3, -3.6, .10, 'schrei', (1.6, .35), (1.45, .45), (-.12, 0, .08)), ('B1', -3.3, -1.6, .35, 'angst', (2.3, .2), (2.2, .2), (.12, .2, .1)), ('B2', 3.7, -1.2, -.35, 'schrei', (.3, .3), (1.9, .3), (-.28, -.2, -.1)), ('B3', -1.6, 1.9, .1, 'schrei', (1.7, .3), (.3, .4), (-.2, .3, 0)), ('B4', 2.0, 2.4, -.1, 'angst', (.9, .1), (.9, .1), (.2, 0, .1)), ('B0', -5.6, 1.6, .5, 'schrei', (2.6, .3), (.4, .4), (-.3, 0, 0))): F = D[n]; F.pose(x, y, dreh=d, aL=aL, aR=aR, kopf=k); F.gesichtsbild(au, (0, .2)); farbe(F, 2)
    ges(D, (-5, -11, 7), (0, -1, 4), 2300, (.84, .89, 1)); fuell(D, (4, -8, 3), 500, (.7, .8, 1)); fk(t, 1.6, ((-1.7, -10.6, 3.0), (.1, -1, 4.0)), ((.1, -9.0, 3.4), (.2, -1, 4.2)), 64, .05, None, None, .6)
@shot('p', 'S04', 'B0', 'B1', 'B2', 'B4', 'B3')
def s04(D, t, T):
    for i, (x, y) in enumerate(((-2.9, -2.4), (2.9, -2.2), (0, -3.4), (-1.6, .2), (1.7, .4))): F = D[('B0', 'B1', 'B2', 'B3', 'B4')[i]]; q = plopp(t, .10 + .09 * i, .22); steh(F, x, y, (-.12, .1, 0, -.1, .1)[i], T, i, 'angst', (.9 * math.sin(T * 1.3 + i), 0), **zuhalten(q), kopf=(.10, .22 * math.sin(T * 1.3 + i), 0)); [setzgrau(P, g) for P, g in zip((F.beinL, F.beinR, F.rumpf, F.armL, F.armR, F.kopf), ((1, 1, 0, 0, 1, 0), (1, 1, 0, 0, 0, 0), (0, 1, 0, 1, 0, 0), (1, 1, 1, 0, 1, 0), (1, 0, 0, 1, 1, 0))[i])]
    ges(D, (-4, -11, 6), (0, -2, 4), 1300); d = dauer('S04', 'S05'); fk(t, d, ((-1.4, -10.2, 3.9), (0, -2, 3.6)), ((1.0, -9.0, 3.9), (0, -2, 3.7)), 60, .02, None, None, .4)
# ------------------------------------------------ Die Königin
@shot('p', 'S05', 'queen')
def s05(D, t, T): x, y, z = D['balkon']; q = ein(t, 0, .9); thron(D, T, 'laecheln', 1.0, 1500, aL=(.2 + .7 * q, .9 * q), aR=(.2 + .7 * q, .9 * q), kopf=(.10, 0, 0)); ges(D, (-4, y - 9, z + 6), (0, y, z + 4), 1500); fk(t, 1.6, ((2.6, 9.5, 5.2), (0, y, z + 4.8)), ((1.6, 13.0, 7.2), (0, y, z + 5.0)), 64, .04, None, None, .5)
@shot('p', 'S06', 'queen', 'menge', 'wort_', 'wort2_')
def s06(D, t, T):
    D['halbgrau'](); a = dauer('S06', 'S06~good'); x, y, z = D['balkon']; thron(D, T, 'laecheln', .6 + 1.0 * ein(t, a, a + 1), 1300, aL=(.8, .8), aR=(.8, .8), kopf=(.22, 0, 0)); ges(D, (-6, y - 14, z + 3), (0, y, z + 4), 1700); fuell(D, (0, 12, 9), 1500); D['wort'].pose((-3.4, 21.5, 4.6), (-.4, y - .5, z + 5), t - a + .15, 1.2, 2.4, watt=900, bogen_=1.4); D['wort2'].pose((3.4, 20.5, 4.6), (.4, y - .5, z + 5), t - a, 1.2, 2.4, watt=0, bogen_=1.0); D['galgen'].hide_render = True; D['seil'].hide_render = True; d = dauer('S06', 'S07'); fk(t, d, ((-3.6, 11.0, 7.6), (0, 26, 8.6)), ((2.2, 9.6, 9.4), (0, 27, 10.6)), 72, .03, None, None, .6)
@shot('p', 'S07', 'queen', 'wort_')
def s07(D, t, T): x, y, z = D['balkon']; q = ein(t, .6, 1.7); thron(D, T, 'grinst' if t > 1.6 else 'laecheln', .6 + .6 * q, 1200, aL=(.5 + .8 * q, .6), aR=(.5 + .8 * q, .6), kopf=(-.10 * q, 0, .04)); D['queen'].krone.scale = (1, 1, 1 + .45 * plopp(t, 1.05, .4)); D['wort'].pose((-3, y - 7, z + .5), (0, y - .6, z + 4.6), t + .5, 1.3, 1.5, watt=600, bogen_=.8); ges(D, (-4, y - 8, z + 7), (0, y, z + 5), 470 + 110 * q); D['galgen'].hide_render = True; d = dauer('S07', 'S08'); fk(t, d, ((1.6, y - 8.6, z + 3.6), (0, y, z + 5.3)), ((.7, y - 6.6, z + 4.2), (0, y, z + 5.9)), 56, .03, None, None, .5)
# ------------------------------------------------ Nilo
@shot('p', 'S08', 'nilo', 'B0', 'B1', 'B2', 'B3', 'B4', 'ada')
def s08(D, t, T):
    for i, x in enumerate((-7.4, -4.9, -2.5, 2.6, 5.1)): steh(D[('B0', 'B1', 'B2', 'B3', 'B4')[i]], x, 1.4 + .4 * (i % 2), 0, T, i, 'neutral', (0, 0))
    q = ein(t, .15, .6); steh(D['nilo'], 0, -1.8, 0, T, 5, 'traurig' if t < .5 else 'ernst', (0, .4 * (1 - q)), kopf=(.42 * (1 - q), 0, 0)); ges(D, (-3, -9, 6), (0, -1, 3.8), 900); fuell(D, (1.6, -7.4, 3.8), 520); fk(t, 1.35, ((0, -12.6, 3.7), (0, 0, 3.6)), ((0, -7.8, 3.6), (0, -1, 3.6)), 58, 0, None, None, .4, 2)
@shot('p', 'S09', 'nilo')
def s09(D, t, T): q = ein(t, .05, .6); steh(D['nilo'], 0, -3, .25, T, 0, 'traurig', (0, -.7), aR=(1.45 * q, 0), aL=(1.35 * q, 0), aRd=.45 * q, aLd=-.45 * q, kopf=(.24, 0, .04)); fuell(D, (1.4, -7.4, 2.4), 420); ges(D, (-3, -9, 5), (0, -3, 3.4), 800); fk(t, 1.45, ((1.2, -8.6, 2.9), (0, -3.4, 3.5)), ((.7, -7.8, 2.8), (0, -3.4, 3.6)), 54, .04, None, None, .4)
@shot('p', 'S10', 'nilo')
def s10(D, t, T): F = D['nilo']; steh(F, 0, -3, .55, T, 0, 'laecheln', (.2, -.2), kopf=(.08, .1, 0)); [k.wehe(T * 1.5, 1.6) for k in F.tuecher[-1:]]; fuell(D, (2.4, -6.5, 4.4), 260, (1, .5, .4)); ges(D, (-4, -8, 5), (0, -3, 3.4), 800); fk(t, 1.25, ((2.4, -7.2, 3.5), (.1, -3, 3.35)), ((1.7, -6.2, 3.6), (.1, -3, 3.45)), 46, -.04, None, None, .4)
@shot('p', 'S11', 'nilo', 'B1', 'wort_')
def s11(D, t, T):
    a = dauer('S11', 'S11~word'); b = dauer('S11', 'S11~in'); F = D['nilo']; q = plopp(t, a + .30, .22); steh(F, 0, -3, 0, T, 0, 'redet2' if a - .35 < t < a + .3 else 'schock' if t < b + .1 else 'traurig', (0, .1), blinz=False, **zuhalten(q), kopf=(-.06 + .10 * q, 0, 0)); m = mund(F); D['wort'].pose(m + (0, .2, 0), m + (0, -1.0, .1), .35 + .1 * math.sin(T * 9) if a - .35 < t < a + .3 else -1, 1, .35, [0], 60, .0); steh(D['B1'], 3.2, 1.5, -.3, T, 1, 'traurig', (.4, 0)); ges(D, (-3, -9, 6), (0, -3, 3.8), 850); d = dauer('S11', 'S12'); fk(t, d, ((.7, -7.4, 3.8), (0, -3, 3.75)), ((0, -5.9, 3.85), (0, -3, 3.85)), 50, .02, None, None, .4)
# ------------------------------------------------ Ada
def reden(D, T, t, x=-2.85, au=None, **k): F = D['ada']; F.pose(x, .3, z=-.10, dreh=1.0, bL=1.45, bR=1.40, hoch=-.05, aL=k.get('aL', (.7 + .3 * math.sin(T * 4), .15)), aR=k.get('aR', (.9 + .3 * math.sin(T * 3.3), .12)), kopf=k.get('kopf', (.02 + .05 * math.sin(T * 5), .15, .06 * math.sin(T * 2.3)))); F.gesichtsbild(au or ('redet' if math.sin(T * 15) > 0 else 'laecheln'), (.1, 0), 0); return F
def zuhoeren(D, T, au='laecheln', q=1.0, **k): F = D['nilo']; F.pose(2.85, .3, z=-.10, dreh=-1.0, bL=1.42, bR=1.45, hoch=-.05, aL=k.get('aL', (.6, .1)), aR=k.get('aR', (.6, .1)), kopf=k.get('kopf', (.05, -.15, .05))); F.gesichtsbild(au, (-.1, 0), zu(T, 1)); glimmen(F, q, T); return F
@shot('k', 'S12', 'nilo', 'ada', 'wort_')
def s12(D, t, T): reden(D, T, t); zuhoeren(D, T); D['wort'].pose(mund(D['ada']), brust(D['nilo'], 1.3), (t % 2.2) + .35, 1.6, 1.0, watt=200); ges(D, (0, -10, 6), (0, 0, 3), 420); d = dauer('S12', 'S13'); fk(t, d, ((-1.0, -11.8, 4.4), (0, 1, 3.4)), ((.5, -10.2, 4.0), (0, 1, 3.3)), 60, .02, None, None, .4)
@shot('k', 'S13', 'ada')
def s13(D, t, T): d = dauer('S13', 'S14'); q = ein(t, .1, 1.5); F = D['ada']; steh(F, 0, -.6, .10, T, 1, 'laecheln' if t > .9 else 'traurig', (0, 0), aL=(.25, .15), aR=(1.3 * ein(t, .8, 1.4), -.35), kopf=(.06, 0, .06)); ges(D, (-3, -8, 5), (0, -.6, 3.2), 520); fk(t, d, ((.6, -5.8, .9), (0, -.6, .9)), ((.35, -5.6, 3.9), (0, -.6, 3.75)), 52, .03, None, None, .4)
@shot('k', 'S14', 'nilo', 'ada')
def s14(D, t, T): F = D['nilo']; q = ein(t, .0, .4); F.pose(1.4, -.6, dreh=-PI / 2 + .85, aL=(1.25 * q, 0), aR=(1.25 * q, 0), aLd=-.62 * q, aRd=.62 * q, kopf=(.02, 0, .16 * math.sin(T * 10) * q), rumpf=(.12, 0, 0)); F.gesichtsbild('weint', (-.2, .1)); steh(D['ada'], -1.9, .4, PI / 2 - .50, T, 1, 'traurig', (.2, -.1), aR=(.2, .1)); ges(D, (-3, -9, 5), (.4, 0, 3.4), 900); d = dauer('S14', 'S15'); fk(t, d, ((-1.2, -8.4, 3.7), (.1, 0, 3.4)), ((-.6, -7.2, 3.7), (.3, 0, 3.5)), 56, -.03, None, None, .4)
@shot('k', 'S15', 'nilo', 'ada', 'wort_')
def s15(D, t, T): F = D['ada']; steh(F, -1.7, -.2, PI / 2 - .55, T, 1, rede(T) if t > .15 else 'laecheln', (.2, -.1), aR=(1.6, -.1), aL=(.5, .3), kopf=(.05 + .05 * math.sin(T * 9), 0, .08)); steh(D['nilo'], 1.5, -.4, -PI / 2 + .75, T, 0, 'traurig', (-.2, 0), kopf=(.1, 0, 0)); glimmen(D['nilo'], 1.0, T, 60); D['wort'].pose(mund(F), brust(D['nilo'], 1.2), t + .25, 1.2, 1.0, watt=260, bogen_=.3); ges(D, (0, -9, 5), (0, 0, 3.4), 420); d = dauer('S15', 'S16'); fk(t, d, ((.2, -7.6, 3.4), (.1, 0, 3.4)), ((1.2, -6.4, 3.1), (.7, 0, 3.1)), 54, .03, None, None, .4)
# ------------------------------------------------ Der Schreier
def nacht(D, st=.55): D['sonne'].data.energy = 2.2 * st / .55; D['kalt'].data.energy = .9; welt(D, st); D['rosl'].data.energy = 900
GRIFF = {**S_RUHE, 'brust': (.55, 0, 0), 'hals': (-.25, 0, 0), 'kopf': (-.55, 0, .12), 'kiefer': (.10, 0, 0), 'oberarmL': (-1.55, -.45, 0), 'oberarmR': (-1.55, .45, 0), 'unterarmL': (.15, 0, 0), 'unterarmR': (.15, 0, 0), 'handL': (.9, 0, 0), 'handR': (.9, 0, 0)}
@shot('p', 'S16', 'mon', 'br_')
def s16(D, t, T):
    nacht(D); d = dauer('S16', 'S17'); q = .30 * plopp(t, .15, .5) + .70 * ein(t, .8, 2.1); u = .25 * math.sin(t * 6) * (1 - q); monster(D, 0, 9.4 - 1.2 * q, T, misch(GRIFF, bruell(T, .5), ein(t, 1.7, 2.3)), 1.0, 0, lerp(-9.6, -3.4, q), kipp=.10 * u); D['br'].pose((-2, 6.4, 2.0), t - .25, .5, .4); mongesicht(D, -6, -9, 3, 1500 * ein(t, .5, 1.6)); D['seil'].hide_render = True; fuell(D, (3, 3, 6), 700, (.75, .85, 1)); fk(t, d, ((1.8, -1.0, 2.9), (0, 9, 3.4)), ((1.1, -2.6, 2.5), (0, 8, 5.6)), 64, .05, None, None, .7, 0, .10 * float(t < .9), .2)
@shot('p', 'S17', 'mon')
def s17(D, t, T): nacht(D); d = dauer('S17', 'S18'); monster(D, 0, 2.5, T, {**S_RUHE, 'oberarmL': (-.4, -.25, 0)}); mongesicht(D, -6, -8, 0, 1700); fuell(D, (3, -4, 3), 500, (.8, .88, 1)); fk(t, d, ((2.4, -7.0, 1.2), (0, 2.5, 3.4)), ((1.9, -7.4, 2.6), (0, 2.5, 6.6)), 62, .05, None, None, .5)
@shot('p', 'S18', 'mon')
def s18(D, t, T): nacht(D); monster(D, 0, 2.5, T, {**S_RUHE, 'kopf': (-.05, .28 * math.sin(t * 5), .22 * math.sin(t * 3)), 'kiefer': (.02 + .10 * ein(t, .6, 1.1), 0, 0)}); p = mongesicht(D, -5, -6, 2, 1100); fk(t, 1.2, (p + Vector((.6, -5.4, -.4)), p + Vector((0, 0, .5))), (p + Vector((.2, -3.7, .2)), p + Vector((0, 0, .7))), 46, .04, None, None, .4)
@shot('p', 'S19', 'mon', 'B3')
def s19(D, t, T): nacht(D); F = D['B3']; q = ein(t, 0, .9); steh(F, -.8, -5.0, PI, T, 1, 'angst', kopf=(-.45 * q, 0, 0), aL=(.25, .25), aR=(.25, .25)); monster(D, .2, 1.8 - 1.2 * q, T, {**S_RUHE, 'brust': (.26 + .25 * q, 0, 0), 'kopf': (.10 * q, 0, .1)}); mongesicht(D, -6, -7, 1, 1600); fuell(D, (2, -8, 4), 420); d = dauer('S19', 'S19~screams'); fk(t, d, ((2.4, -11.4, 2.4), (.1, 0, 6.0)), ((1.8, -10.0, 2.2), (.1, 0, 7.2)), 68, .05, None, None, .5)
@shot('p', Z('S19~screams') - .08, 'mon', 'sr_')
def s19b(D, t, T):
    nacht(D); q = plopp(t, .0, .16); monster(D, 0, 2.0, T, bruell(T, q)); p = mongesicht(D, -5, -6, 1, 1700); D['sr'].pose(tuple(p + Vector((0, 1.5, -.3))), (t - .05) % .62, 7, (PI / 2, 0, 0)); z = Vector(zitter(T, .05 * q)); d = dauer('S19~screams', 'S19~scream'); fk(t, d, (p + Vector((.9, -6.6, -2.4)) + z, p + Vector((0, 0, -.5)) + z), (p + Vector((.3, -4.6, -1.3)) + z, p + Vector((0, 0, -.4)) + z), 62, .07, None, None, .8, 2, .10)
@shot('p', Z('S19~scream') - .12, 'mon', 'B3', 'wort_', 'sr_')
def s19c(D, t, T):
    nacht(D); d = dauer('S19~scream', 'S20') + .12; F = D['B3']; q = plopp(t, .12, .2); u = klemm((t - .5) / (d - .7)); steh(F, -1.9, -3.4, PI / 2 - .95, T, 1, 'schrei' if t > .12 else 'angst', (.3, .4), blinz=False, aL=(.8 * q, .7 * q), aR=(.8 * q, .7 * q), kopf=(-.32, 0, 0), rumpf=(-.08, 0, 0)); versteinern(F, u, 0, 1); monster(D, 3.4, .8, T, misch(bruell(T), {'bauch': (.22, 0, 0), 'brust': (.52, 0, 0)}, 1), 1.0, -.95); p = Vector(D['mon'].ort('kiefer', (0, -1.6, 8.7))); D['wort'].pose(mund(F), tuple(p), t - .15, 1.6, 1.8, watt=700); ges(D, (-3, -12, 6), (0, -1, 5), 1900); fk(t, d, ((-.4, -12.6, 3.0), (.1, -1, 5.0)), ((.1, -11.2, 3.2), (.0, -1, 5.2)), 70, -.05, None, None, .7, 0, .08)
def opfer(D, F, t, T, a, x=-2.2, y=-3.6, d=PI / 2 - .85):
    steh(F, x, y, d, T, 1, 'schrei', (.3, .4), blinz=False, aL=(1.0, .8), aR=(1.1, .7), kopf=(-.35, 0, 0), rumpf=(-.10, 0, 0))
@shot('p', 'S20', 'mon', 'baecker', 'wort_')
def s20(D, t, T):
    nacht(D); F = D['baecker']; opfer(D, F, t, T, 0); d = dauer('S20', 'S21'); versteinern(F, .85 * klemm(t / d), 0, 1); monster(D, 3.6, .8, T, misch(bruell(T), {'bauch': (.22, 0, 0), 'brust': (.52, 0, 0)}, 1), 1.0, -.95); p = Vector(D['mon'].ort('kiefer', (0, -1.6, 8.7))); D['wort'].pose(mund(F), tuple(p), t + .45, 2, 1.9, watt=700); ges(D, (-4, -11, 5), (-1.5, -3, 4.5), 1500); fk(t, d, ((.7, -11.8, 2.6), (-.1, -2, 4.8)), ((.3, -10.2, 2.8), (-.3, -2, 4.8)), 68, -.05, None, None, .8, 0, .06)
@shot('p', 'S21', 'mon', 'baecker', 'br_')
def s21(D, t, T): nacht(D); F = D['baecker']; q = klemm(t / .45); F.pose(-.2, -3.4, dreh=.15, aL=(1.0, .8), aR=(1.1, .7), kopf=(-.30, 0, .05), rumpf=(-.10, 0, 0)); F.gesichtsbild('schrei', (0, .3)); farbe(F, 1 + q); D['br'].pose((-.2, -3.9, 2.6), t - .12, .4, .35); monster(D, 1.6, 3.4, T, S_RUHE, 1.0, -.2); mongesicht(D, -6, -9, 0, 900); fuell(D, (-3, -7.5, 5), 420); d = dauer('S21', 'S22'); fk(t, d, ((-1.2, -8.8, 3.2), (.1, -3, 4.4)), ((-.6, -7.4, 3.5), (.1, -3, 4.6)), 58, -.04, None, None, .5, 0, .10, .1)
@shot('p', 'S22', 'mon', 'garde', 'wort_', 'wort2_')
def s22(D, t, T):
    nacht(D); D['garde'].location = (-1.9, -1.6, 0); F = D['G'][0]; F.gesichtsbild('schrei', (.3, .4)); monster(D, 4.3, .2, T, misch(bruell(T), {'brust': (.45, 0, 0), 'bauch': (.2, 0, 0)}, 1), .95, -1.05); d = dauer('S22', 'S23'); [setzgrau(c, float(klemm((t / d - .25) * 2))) for o in D['gardisten'] for c in o.children_recursive if c.name.split('.')[0].endswith(('_bL', '_bR'))]; p = Vector(D['mon'].ort('kiefer', (0, -1.6, 8.7))); D['wort'].pose((-5.0, -2.5, 4.7), tuple(p), t + .3, 2, 1.7, watt=500); D['wort2'].pose((-2.2, -2.5, 4.7), tuple(p), t + .2, 2, 1.7, watt=0); ges(D, (-6, -11, 7), (-1, -.5, 4), 1700); fuell(D, (6, -9, 9), 700, (.8, .88, 1)); fk(t, d, ((.2, -14.2, 3.2), (.2, -1, 4.7)), ((-.2, -12.6, 3.0), (.1, -1, 4.8)), 68, .05, None, None, .8, 0, .10)
@shot('p', 'S23', 'garde', 'mon', 'br_')
def s23(D, t, T):
    nacht(D); D['garde'].location = (0, -3.0, 0); F = D['G'][0]; F.gesichtsbild('schrei', (0, .3)); d = dauer('S23', 'S24')
    for i, o in enumerate(D['gardisten']): setzgrau(o, 2 * klemm((t - .20 * i) / .5))
    D['br'].pose((-3 + 3 * min(2, int(t / .22)), -3.4, 2.5), t - .1, .45, .35); monster(D, 9.5 - 5 * t, 3.5, T, S_RUHE, 1.0, -1.2); mongesicht(D, -8, -7, 0, 800); fuell(D, (-3, -9, 5), 850); fk(t, d, ((-3.6, -8.2, 3.0), (-2.2, -3, 3.9)), ((2.4, -8.6, 3.2), (1.8, -3, 4.1)), 58, .04, None, None, .5)
@shot('p', 'S24', 'mon', 'ada')
def s24(D, t, T): nacht(D); adagrau(D); d = dauer('S24', 'S25'); q = ein(t, 0, 1.0); steh(D['ada'], -2.5, -3.6, PI / 2 - .70, T, 1, 'angst', (.3, .5), blinz=False, kopf=(-.42 * q, 0, 0), aL=(.35, .2), aR=(.35, .2)); monster(D, lerp(5.2, 2.6, q), .4, T, misch(S_RUHE, {'bauch': (.35, 0, 0), 'brust': (.60, 0, 0), 'kopf': (.0, 0, .12)}, q), 1.0, -.92); ges(D, (-3, -12, 5), (0, -1, 5), 1700); fk(t, d, ((-3.0, -11.6, 2.6), (-.2, -1, 5.0)), ((-2.2, -9.4, 3.0), (-.3, -1, 5.0)), 62, .04, None, None, .5)
@shot('p', 'S25', 'mon', 'ada')
def s25(D, t, T): nacht(D); adagrau(D); d = dauer('S25', 'S26'); q = ein(t, .45, 1.4); F = D['ada']; steh(F, 0, -3, .35, T, 1, 'schock' if t < .8 else 'redet', (.4, .5), blinz=False, kopf=(-.22 - .10 * q, 0, .03)); monster(D, 2.9, 1.2, T, {**bruell(T, .6 + .4 * q)}, .9, -.3); mongesicht(D, -5, -7, 0, 600); fuell(D, (-2.4, -6.6, 5.0), 260, (1, .86, .72)); fk(t, d, ((-1.0, -7.4, 3.7), (.25, -3, 4.1)), ((-.4, -5.6, 3.9), (.12, -3, 4.15)), 50, .04, None, None, .5)
@shot('p', Z('S26') - .30, 'mon', 'ada', 'nilo')
def s26(D, t, T):
    nacht(D); adagrau(D); q = ein(t, 0, .75); F = D['nilo']; steh(D['ada'], -3.2, -2.2, PI / 2 - .6, T, 1, 'schock', (.3, .1), blinz=False, kopf=(-.1, 0, 0)); monster(D, 3.6, .8, T, {**bruell(T, 1), 'bauch': (.2, 0, 0)}, 1.0, -.95); x = lerp(-7.5, -.6, q)
    if q < 1: lauf(F, x, -4.2, PI / 2 - .5 * q, T, 13, 1.0, 'wut', kopf=(-.1, 0, 0))
    else: steh(F, x, -4.2, PI / 2 - .5, T, 0, 'wut', (.3, .5), blinz=False, aL=(.4, 1.0), aR=(.5, 1.0), kopf=(-.35, 0, 0))
    [k.wehe(T * 1.6, 2.0) for k in F.tuecher[-1:]]; ges(D, (-3, -13, 6), (0, -2, 4.6), 2600); a = dauer('S26', 'S26~my') + .30; fk(t, a, ((-1.0, -12.6, 3.0), (-.6, -2, 4.6)), ((-1.0, -10.8, 2.6), (.2, -2, 4.9)), 66, .05, None, None, .7, 0, .08, .7)
@shot('p', 'S26~my', 'mon', 'nilo', 'wort_', 'sr_')
def s26b(D, t, T):
    nacht(D); a = dauer('S26~my', 'S26.ende') - .15; F = D['nilo']; b = t > a; steh(F, 0, -3, .30, T, 0, 'wut' if not b else 'redet', (.3, .4), blinz=False, kopf=(-.28 - .06 * ein(t, a, a + .3), 0, 0), aL=(.3, .5), aR=(.3, .5)); [k.wehe(T * 1.6, 2.0) for k in F.tuecher[-1:]]; monster(D, 2.7, 1.8, T, bruell(T, 1), .95, -.35); m = mund(F); p = Vector(D['mon'].ort('brust', (0, -1.2, 7.0))); u = t - a; D['wort'].pose(m, tuple(p), u, 1.6, 2.2, [0], 1800, .5); D['sr'].pose(tuple(m), u, 6, (PI / 2, 0, .3)); fuell(D, (1.2, -6.2, 4.6), 160 + 1100 * ein(u, 0, .25), (1, .35, .25) if b else (1, .88, .78)); mongesicht(D, -5, -7, 0, 700); fk(t, a + 1.9, ((-1.3, -7.6, 3.3), (.45, -2, 4.4)), ((-.5, -5.7, 3.7), (.10, -3, 3.95)), 54, .05, None, None, .6, 0, .14 * float(b), a)
start(2.0)
