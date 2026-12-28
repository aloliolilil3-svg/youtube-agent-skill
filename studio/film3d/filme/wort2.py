"""One Word – Teil 2 (556)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.wortwelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
def dauer(a, b): return (Z(b) if isinstance(b, str) else b) - (Z(a) if isinstance(a, str) else a)
def rede(T): return 'redet' if math.sin(T * 17) > 0 else 'redet2'
def nacht(D, st=.55): D['sonne'].data.energy = 2.2 * st / .55; D['kalt'].data.energy = .9; welt(D, st); D['rosl'].data.energy = 900
def weht(F, T, st=1.6): [k.wehe(T * 1.5, st) for k in F.tuecher[-1:]]
def rumpfort(D, p=(0, -1.2, 6.95)): return Vector(D['mon'].ort('brust', p))
def nah(q=1.0): return misch(S_RUHE, {'bauch': (.35, 0, 0), 'brust': (.60, 0, 0), 'kopf': (.0, 0, .12), 'oberarmL': (-.5, -.15, 0), 'oberarmR': (-.45, .15, 0)}, q)
# ------------------------------------------------ Das eine Wort
@shot('p', 0.0, 'nilo', 'mon', 'wort_', 'sr_', 'br_')
def s01(D, t, T):
    nacht(D); F = D['nilo']; steh(F, -2.6, -3.4, PI / 2 - .85, T, 0, 'schrei', (.3, .4), blinz=False, aL=(.5, .95), aR=(.6, .95), kopf=(-.36, 0, 0), rumpf=(-.10, 0, 0)); weht(F, T, 2.2); q = klemm(t / .35); monster(D, 3.2, .2, T, misch(bruell(T), {'brust': (.10, 0, 0), 'kopf': (-.30, 0, .1)}, q), 1.0, -.95, fleck=.5 * q); m = mund(F); p = rumpfort(D); D['wort'].pose(m, tuple(p), t + .55, 2.2, 2.4, [0], 1700, .5); D['sr'].pose(tuple(p), t + .05, 6, (PI / 2, 0, .9)); D['br'].pose((2.8, -1, .1), t + .1, .5, .5); ges(D, (-3, -12, 6), (-1, -2, 4.4), 1500); fk(t, 1.2, ((-.4, -12.6, 2.8), (-.3, -1, 4.6)), ((-.1, -11.2, 2.9), (-.3, -1, 4.6)), 70, .06, None, None, .8, 2, .20)
@shot('p', 1.12, 'mon', 'wort_', 'sr_')
def s01b(D, t, T): nacht(D); q = ein(t, 0, .5); monster(D, 0, 2.4 + .5 * q, T, misch(bruell(T), {'brust': (-.10, 0, 0), 'bauch': (-.10, 0, 0), 'oberarmL': (.5, -.9, 0), 'oberarmR': (.5, .9, 0)}, q), 1.0, 0, fleck=.35 + .6 * plopp(t, .05, .3)); p = rumpfort(D); D['wort'].pose((-1.8, -9, 2.4), tuple(p), t + .5, 1.4, 2.2, [0], 900, .3); D['sr'].pose(tuple(p), t, 5, (PI / 2, 0, 0)); mongesicht(D, -6, -8, 0, 1300); d = dauer(1.12, 'S02'); fk(t, d, ((1.4, -9.6, 3.6), (0, 2, 6.4)), ((.9, -8.0, 4.4), (0, 2, 7.2)), 62, -.06, None, None, .8, 2, .18)
@shot('p', 'S02', 'nilo', 'mon', 'wort_')
def s02(D, t, T):
    nacht(D); a = dauer('S02', 'S02~hello'); F = D['nilo']; steh(F, 0, -3, .30, T, 0, 'redet' if a < t < a + .45 else 'laecheln' if t > a else 'ernst', (.3, .3), kopf=(-.16, 0, .06), aR=(.05 + 1.9 * plopp(t, a, .3), .55 + .10 * math.sin(T * 11) * float(t > a))); weht(F, T, .8); m = mund(F); D['wort'].pose(m + (0, -.1, 0), m + (1.6, -.6, 1.4), t - a, 1.2, .7, [0], 200, .1); monster(D, 3.0, 1.8, T, S_RUHE, .95, -.35, fleck=.5); fuell(D, (-1.6, -6.6, 4.8), 330); d = dauer('S02', 'S03'); fk(t, d, ((-.9, -8.0, 3.6), (.30, -3, 3.9)), ((-.4, -6.7, 3.7), (.20, -3, 3.9)), 52, .03, None, None, .4)
def verlust(D, q): F = D['nilo']; setzgrau(F.w, 1.0); [setzgrau(o, q) for o in F.schal if o.parent not in F.schal]
@shot('p', 'S03', 'nilo')
def s03(D, t, T): nacht(D); q = ein(t, .25, 1.05); verlust(D, q); F = D['nilo']; steh(F, 0, -3, .10, T, 0, 'schock', (0, -.8), blinz=False, kopf=(.26, 0, 0), aR=(1.35 * ein(t, .1, .5), 0), aRd=.75); weht(F, T, .6); fuell(D, (1.8, -6.4, 4.4), 300, (1, lerp(.5, .9, q), lerp(.4, .84, q))); fk(t, 1.45, ((1.3, -7.8, 3.7), (-.1, -3, 3.5)), ((.7, -6.9, 3.7), (-.1, -3, 3.55)), 48, -.04, None, None, .4)
@shot('p', 'S04', 'nilo', 'mon', 'br_')
def s04(D, t, T):
    nacht(D); verlust(D, 1); a = dauer('S04', 'S04~stone'); d = dauer('S04', 'S05'); F = D['nilo']; q = klemm((t - .2) / (d - .5)); steh(F, 0, -3, .15, T * (1 - .8 * q), 0, 'angst' if t < 1.4 else 'traurig', (0, -.8), blinz=False, kopf=(.40, 0, 0), aL=(.5, .55), aR=(.5, .55), bL=.10, bR=-.10); [setzgrau(P, 1 + klemm((q - i * .1) / .4)) for i, P in enumerate((F.beinL, F.beinR))]; setzgrau(F.rumpf, 1 + .8 * klemm((q - .65) / .4)); setzgrau(F.kopf, 1); D['br'].pose((0, -3.3, .3), t - .45, .25, .30); monster(D, 3.4, 3.0, T, S_RUHE, 1, -.4, fleck=.6); ges(D, (-4, -9, 3), (0, -3, 2.4), 900); fk(t, d, ((1.5, -7.4, .8), (0, -3, 1.4)), ((.9, -7.6, 2.0), (0, -3, 3.0)), 58, .05, None, None, .5)
@shot('p', 'S05', 'mon', 'nilo')
def s05(D, t, T):
    nacht(D); verlust(D, 1); setzgrau(D['nilo'].w, 2); a = dauer('S05', 'S05~red'); q = plopp(t, a - .1, .5); w = misch(S_RUHE, {'kopf': (.42, 0, 0), 'brust': (.12, 0, 0), 'oberarmR': (-.62, -.10, 0), 'unterarmR': (-1.75, .55, 0), 'fingerR': (-.2, 0, 0)}, ein(t, a + .3, a + 1.2)); F = D['nilo']; steh(F, -2.8, -3.6, PI - .4, 0, 0, 'traurig', blinz=False); monster(D, .3, 2.0, T, w, 1.0, 0, fleck=.25 + .9 * q); mongesicht(D, -6, -7, 1, 900 * (1 - .3 * q)); d = dauer('S05', 'S06'); p = rumpfort(D); fk(t, d, ((-.6, -8.6, 4.2), (.1, 2, 6.6)), (p + Vector((-.5, -6.4, -.6)), p + Vector((0, 0, .5))), 58, .03, None, None, .5)
@shot('p', 'S06', 'mon')
def s06(D, t, T): nacht(D); q = ein(t, .15, .8); monster(D, 0, 2.5, T, {**misch(bruell(T, .7), S_RUHE, q), 'kiefer': (lerp(.5, -.10, q), 0, 0), 'kopf': (-.05, .1 * q, .40 * ein(t, .8, 1.4))}, 1.0, 0, fleck=.9); p = mongesicht(D, -5, -6, 2, 1100); D['rauch'] = 0; d = dauer('S06', 'S07'); fk(t, d, (p + Vector((.7, -5.6, -.8)), p + Vector((0, 0, .0))), (p + Vector((.2, -4.6, -.3)), p + Vector((0, 0, .1))), 52, .03, None, None, .4)
# ------------------------------------------------ Hundert Jahre allein im Brunnen
HOCKT = {**S_RUHE, 'bauch': (.30, 0, 0), 'brust': (.30, 0, 0), 'hals': (-.45, 0, 0), 'kopf': (-.95, 0, 0), 'kiefer': (.05, 0, 0), 'beinL': (-1.9, -.15, 0), 'beinR': (-1.9, .15, 0), 'wadeL': (2.1, 0, 0), 'wadeR': (2.1, 0, 0), 'oberarmL': (-1.0, -.1, 0), 'oberarmR': (-1.0, .1, 0), 'unterarmL': (-.6, .4, 0), 'unterarmR': (-.6, -.4, 0)}
def unten(D, T, x=0, y=1.2, w=None, **k): return monster(D, x, y, T, w or HOCKT, .80, z=-41.6, **k)
@shot('b', 'S07', 'mon')
def s07(D, t, T): D['augen'].location = (0, 0, -90); unten(D, T); fuell(D, (-.8, -2.2, -28), 1500); d = dauer('S07', 'S08'); fk(t, d, ((.6, -1.2, -20.0), (0, -.2, -38)), ((.3, -1.6, -25.5), (0, -.2, -38)), 62, .25 * t / d, None, None, .5)
@shot('b', 'S08', 'mon')
def s08(D, t, T): D['augen'].location = (0, 0, -90); d = dauer('S08', 'S09'); q = t / d; w = {**HOCKT, 'oberarmL': (-2.7 * ein(t, .1, 1.0), -.1, 0), 'unterarmL': (-.1, 0, 0), 'kiefer': (.05 + .25 * ein(t, .5, 1.0), 0, 0)}; unten(D, T, 0, 1.0, w); fuell(D, (2.4 * math.cos(3.0 * q), -3.0, -33.0 + 1.0 * q), 2600 + 700 * math.sin(6 * q), (.80, .87, 1)); ges(D, (-2.6, -3.0, -35.5), (0, .5, -34), 900, (.8, .86, 1)); fk(t, d, ((1.4, -3.0, -38.4), (-.2, .5, -34.6)), ((.8, -3.3, -38.8), (-.2, .4, -33.6)), 78, -.10, None, None, .5)
# ------------------------------------------------ Verstanden
@shot('p', 'S09', 'nilo', 'mon')
def s09(D, t, T):
    nacht(D); verlust(D, 1); F = D['nilo']; setzgrau(F.w, 1); setzgrau(F.beinL, 2); setzgrau(F.beinR, 2); steh(F, -1.7, -3.4, PI / 2 - .75, 0, 0, 'traurig' if t < .9 else 'schock', (.3, .4), blinz=False, kopf=(-.26, 0, 0), aR=(1.2, -.1)); monster(D, 3.6, .6, T, nah(), 1.0, -.95, fleck=.9 + .15 * math.sin(T * 6)); ges(D, (-3, -12, 5), (0, -1, 4.6), 1500); fuell(D, (.6, -3.6, 4.6), 160, (1, .35, .28)); d = dauer('S09', 'S10'); fk(t, d, ((-.2, -12.4, 3.2), (.1, -1, 4.6)), ((-.5, -10.4, 3.5), (-.6, -2, 4.4)), 64, .03, None, None, .5)
@shot('p', 'S10', 'nilo', 'mon', 'wort_', 'sr_')
def s10(D, t, T): nacht(D); verlust(D, 1); F = D['nilo']; setzgrau(F.beinL, 2); setzgrau(F.beinR, 2); steh(F, -2.4, -3.2, PI / 2 - .5, 0, 0, 'laecheln', (.3, .4), kopf=(-.26, 0, 0), aR=(1.75, 0), aRd=.2, blinz=False); monster(D, 2.9, .2, T, nah(), .95, -1.0, fleck=.4 + .8 * plopp(t, .55, .4)); p = rumpfort(D); h = hand_ort(F, -1); D['wort'].pose(h, tuple(p), t + .15, .6, 1.8, [0], 900, .7); D['sr'].pose(tuple(p), t - .6, 5, (PI / 2, 0, .8)); ges(D, (-3, -12, 5), (0, -1, 4.6), 1200); fk(t, 1.15, ((-.1, -12.2, 3.2), (-.2, -1, 4.5)), ((.4, -11.0, 3.4), (.2, -1, 4.7)), 66, -.04, None, None, .6)
@shot('p', 'S11', 'mon')
def s11(D, t, T): nacht(D, .4); q = ein(t, .1, 1.0); monster(D, 0, 2.5, T, {**S_RUHE, 'kiefer': (.0, 0, 0), 'kopf': (.30 - .35 * q, 0, .12), 'unterarmR': (-1.9, .6, 0), 'oberarmR': (-.5, -.1, 0)}, 1.0, 0, fleck=1.15, ); p = Vector(D['mon'].ort('kopf', (0, -1.6, 9.0))); fuell(D, tuple(p + Vector((.4, -2.6, -2.2))), 420, (1, .32, .24)); mongesicht(D, -6, -6, 2, 450); d = dauer('S11', 'S12'); fk(t, d, (p + Vector((-1.6, -7.2, -1.6)), p + Vector((0, 0, -.9))), (p + Vector((-.9, -5.8, -1.0)), p + Vector((0, 0, -.6))), 56, .04, None, None, .4)
# ------------------------------------------------ Die Königin
@shot('p', 'S12', 'queen', 'menge')
def s12(D, t, T): D['halbgrau'](); x, y, z = D['balkon']; q = ein(t, .4, 1.6); thron(D, T, 'grinst' if t > .7 else 'laecheln', 1 + q, 1500, aL=(.6 + .5 * q, .9), aR=(.6 + .5 * q, .9), kopf=(.10 - .15 * q, 0, .04)); ges(D, (-5, y - 11, z + 5), (0, y, z + 4), 1100); [setattr(D[k], 'hide_render', True) for k in ('galgen', 'seil')]; d = dauer('S12', 'S13'); fk(t, d, ((-2.6, 13.0, 8.0), (0, y, z + 3.6)), ((-1.0, 19.5, 12.4), (0, y, z + 4.9)), 60, .05, None, None, .5)
def gm(D, t, T, wer, v, au='redet'):
    x, y, z = D['balkon']; F = D[wer]; steh(F, 0, 19, .35 * v, T, 1, rede(T) if t < .45 else 'traurig', (.3 * v, .5), blinz=False, kopf=(-.22, 0, .05 * v)); q = klemm(t / .55); [setzgrau(P, 1.0) for P in (F.beinL, F.beinR)]; setzgrau(F.rumpf, q); setzgrau(F.armL, q); setzgrau(F.armR, q); setzgrau(F.kopf, .8 * klemm((t - .3) / .4)); D['wort'].pose(mund(F), mund(F) + (1.8 * v, -2.2, 3.2), t + .15, .5, 1.1, watt=260, bogen_=.2); fuell(D, (-1.8 * v, 15.2, 5.4), 420); [setattr(D[k], 'hide_render', True) for k in ('galgen', 'seil')]; fk(t, .85, ((-.9 * v, 13.4, 3.5), (0, 19, 4.0)), ((-.5 * v, 14.3, 3.7), (0, 19, 4.2)), 50, .07 * v, None, None, .5)
@shot('p', 'S13', 'B0', 'wort_')
def s13(D, t, T): gm(D, t, T, 'B0', 1)
@shot('p', 'S14', 'B2', 'wort_')
def s14(D, t, T): gm(D, t, T, 'B2', -1)
@shot('p', 'S15', 'B4', 'wort_')
def s15(D, t, T): gm(D, t, T, 'B4', 1)
@shot('p', 'S16', 'queen', 'sr_')
def s16(D, t, T):
    x, y, z = D['balkon']; a = dauer('S16', 'S16~talk'); q = plopp(t, .05, .25); thron(D, T, 'schrei' if int(t * 6) % 3 else 'wut_redet', 1.0, 800, blick=(0, 0), blinz=False, aL=(1.2 * q, .9 * q), aR=(1.2 * q, .9 * q), rumpf=(.20 * q, 0, 0), kopf=(.02 + .05 * math.sin(T * 14), 0, .06 * math.sin(T * 11))); D['sr'].pose((0, y + 1.2, z + 5.0), (t - .1) % .8, 7, (PI / 2, 0, 0)); ges(D, (-4, y - 8, z + 5), (0, y, z + 5), 520); [setattr(D[k], 'hide_render', True) for k in ('galgen', 'seil')]; d = dauer('S16', 'S17'); fk(t, d, ((1.0, y - 9.4, z + 2.8), (0, y, z + 4.8)), ((.4, y - 6.4, z + 3.6), (0, y, z + 5.4)), 58, -.06, None, None, .7, 0, .09)
@shot('p', 'S17', 'B0', 'B1', 'B2', 'B3', 'B4')
def s17(D, t, T):
    for i, (x, y) in enumerate(((-2.9, 22.6), (2.9, 22.8), (0, 21.6), (-1.6, 25.2), (1.7, 25.4))): F = D[('B0', 'B1', 'B2', 'B3', 'B4')[i]]; q = plopp(t, .05 + .07 * i, .22); steh(F, x, y, 0, T, i, 'ernst', (0, .6), **zuhalten(q), kopf=(-.22, 0, 0)); farbe(F, 1, .0 if i % 2 else 1)
    ges(D, (-4, 14, 6), (0, 23, 4), 1300); [setattr(D[k], 'hide_render', True) for k in ('galgen', 'seil')]; fk(t, 1.35, ((-.9, 15.2, 4.6), (0, 23, 3.9)), ((.5, 16.0, 4.6), (0, 23, 3.9)), 62, .02, None, None, .4)
@shot('p', 'S18', 'queen', 'br_')
def s18(D, t, T):
    x, y, z = D['balkon']; d = dauer('S18', 'S19'); q = klemm((t - .15) / (d - .5)); F = thron(D, T, 'schock' if t < 1.0 else 'angst', 1 - q, 900, blick=(0, .8 - 1.6 * q), blinz=False, aL=(1.5, .4), aR=(1.5, .4), kopf=(.05 + .12 * q, 0, 0)); setzgrau(F.krone, 2 * klemm(q / .2)); [setzgrau(P, 2 * klemm((q - a) / .3)) for P, a in ((F.rumpf, .40), (F.armL, .5), (F.armR, .5), (F.beinL, .7), (F.beinR, .7))]
    for c in F.kopf.children_recursive: c is not F.krone and setzgrau(c, 2 * klemm((q - .15) / .3))
    D['rosl'].data.energy = 2200 * (1 - q); D['br'].pose((0, y - 1, z + 6.5), t - 1.5, .25, .15); ges(D, (-4, y - 9, z + 6), (0, y, z + 4), 800); [setattr(D[k], 'hide_render', True) for k in ('galgen', 'seil')]; fk(t, d, ((.8, y - 7.0, z + 6.6), (0, y, z + 6.4)), ((.4, y - 8.4, z + 3.6), (0, y, z + 4.2)), 58, .03, None, None, .5)
# ------------------------------------------------ Stein
def stein(D, x=0, y=-3, d=.1, au='traurig', **k): F = D['nilo']; k.setdefault('kopf', (-.10, 0, .04)); k.setdefault('aL', (.4, .4)); k.setdefault('aR', (.9, .25)); F.pose(x, y, dreh=d, **k); F.gesichtsbild(au, (0, .2)); setzgrau(F.w, 2); return F
@shot('p', 'S19', 'nilo', 'mon')
def s19(D, t, T): nacht(D, .7); stein(D); monster(D, 3.2, 2.2, T, nah(.6), 1.0, -.5, fleck=.8); ges(D, (-4, -9, 6), (0, -3, 3.6), 900); d = dauer('S19', 'S20'); fk(t, d, ((-1.9, -10.4, 2.8), (.5, -2, 4.4)), ((-1.0, -9.0, 3.0), (.4, -2, 4.3)), 60, .03, None, None, .4)
@shot('p', 'S20', 'nilo', 'ada')
def s20(D, t, T): nacht(D, .7); adagrau(D); stein(D, 1.65, -2.8, -.30, aR=(.2, .15), aL=(.3, .3)); F = D['ada']; steh(F, -1.35, -3.5, .50, T, 1, 'weint', (.1, -.3), blinz=False, aL=(1.0, .75), aR=(.25, .1), kopf=(.10 + .04 * math.sin(T * 9), .1, -.14)); ges(D, (-3, -9, 5), (-.2, -3, 3.6), 800); d = dauer('S20', 'S21'); fk(t, d, ((.1, -10.4, 3.7), (.1, -3, 3.5)), ((.0, -9.0, 3.8), (.05, -3, 3.75)), 54, -.03, None, None, .4)
@shot('p', 'S21', 'nilo')
def s21(D, t, T): nacht(D, .5); a = dauer('S21', 'S21~cracked') - .1; stein(D, 0, -3, .05); q = klemm((t - a) / .7) * .7 + .18 * float(t > .25); rissig(D, q); fuell(D, (0, -4.6, 3.1), 260 * q, (1, .85, .6)); ges(D, (-3, -7, 5), (0, -3, 3.2), 420); d = dauer('S21', 'S22'); fk(t, d, ((.9, -8.6, 3.5), (0, -3, 3.45)), ((.4, -7.6, 3.4), (0, -3, 3.3)), 48, .05, None, None, .4, 0, .06 * float(t > a), a)
@shot('p', 'S22', 'nilo', 'ada', 'mon', 'schwarm_')
def s22(D, t, T): nacht(D, .5); adagrau(D); stein(D, 0, -3, 0, 'traurig' if t < .8 else 'schock'); q = ein(t, 0, 1.4); rissig(D, 1); D['schwarm'].wirbel((0, -3.3, 2.9), T, .5 + .5 * q, .2 + .5 * q, 900 * q); steh(D['ada'], -3.4, -2.4, PI / 2 - .4, T, 1, 'schock', (.3, 0), aL=(1.3, .3), aR=(1.3, .3), blinz=False); monster(D, 3.6, 2.4, T, nah(.5), 1, -.5, fleck=.8); ges(D, (-4, -9, 6), (0, -3, 3.8), 600); d = dauer('S22', 'S23'); fk(t, d, ((-.5, -10.8, 2.8), (0, -2, 4.0)), ((.1, -9.0, 2.9), (0, -2, 3.9)), 60, -.04, None, None, .6, 0, .05)
@shot('k', 'S23', 'nilo', 'ada', 'wort_')
def s23(D, t, T):
    d = dauer('S23', 'S24'); k = min(2, int(t / (d / 3))); g = (.56, .76, .96)[k]; u = t - k * d / 3; A, N = D['ada'], D['nilo']; gross(A, g); gross(N, g * .94); farbe(A, 0); [setzgrau(P, 1) for P in ((), (A.beinL, A.beinR), (A.beinL, A.beinR, A.rumpf, A.armL, A.armR))[k]]; z0 = -.10 + (1 - g) * .0
    y0 = -1.5; A.pose(-2.85 + .5 * (1 - g), .3, z=lerp(1.0, -.1, g / .96 if g > .9 else (g - .56) / .4 * .8), dreh=1.0, bL=1.45, bR=1.40, aL=(.8 + .3 * math.sin(T * 6), .15), aR=(1.1 + .3 * math.sin(T * 5), .12), kopf=(.05 * math.sin(T * 5), .15, .06 * math.sin(T * 3))); A.gesichtsbild(rede(T), (.1, 0)); N.pose(2.85 - .5 * (1 - g), .3, z=lerp(1.0, -.1, g / .96 if g > .9 else (g - .56) / .4 * .8), dreh=-1.0, bL=1.42, bR=1.45, aL=(.6, .1), aR=(.6, .1), kopf=(.05, -.15, .05)); N.gesichtsbild('laecheln', (-.1, 0)); glimmen(N, .35 + .35 * k, T, 30 + 40 * k); D['wort'].pose(mund(A), brust(N, 1.3), u + .3, 1.1, .8 + .1 * k, watt=220); ges(D, (0, -10, 6), (0, 0, 3), 430); fk(u, d / 3, ((-.4 + .4 * k, -10.9 + .4 * k, 4.0), (0, 1, 3.2)), ((-.2 + .4 * k, -10.2 + .4 * k, 3.9), (0, 1, 3.3)), 56, .02 * (k - 1), None, None, .4)
@shot('p', 'S24', 'nilo', 'schwarm_', 'br_')
def s24(D, t, T): nacht(D, .45); q = ein(t, .3, 1.3); F = stein(D, 0, -3, 0, 'schock' if t < 1.2 else 'laecheln', aL=(.5 + .4 * q, .3 + .9 * q), aR=(.5 + .4 * q, .3 + .9 * q), kopf=(.30 - .3 * q, 0, 0)); setzgrau(F.kopf, 2 - 2 * ein(t, .9, 1.7)); rissig(D, 1 - q); D['schwarm'].wirbel((0, -3.5, 2.5), T * 1.2, .5 + .45 * q, .35 + .65 * q, 450 + 350 * q); D['br'].pose((0, -3.8, 2.8), t - .3, .4, .15); ges(D, (-3, -8, 6), (0, -3, 3.8), 380); d = dauer('S24', 'S25'); fk(t, d, ((.8, -7.0, 3.2), (0, -3, 3.1)), ((-.3, -8.8, 3.3), (0, -3, 3.6)), 54, .04, None, None, .5)
def bunt_welle(D, q):
    """Farbe läuft vom Platz nach außen: Statuen und Häuser"""
    for o in D['stat']: r = math.hypot(o.location.x, o.location.y + 3); setzgrau(o, 2 - 2 * klemm((q * 30 - r) / 5))
    for o in D['haeuser'].children: r = math.hypot(o.location.x, o.location.y + 3); setzgrau(o, 1 - klemm((q * 100 - r) / 16))
@shot('p', 'S25', 'nilo', 'ada', 'schwarm_', 'sr_', 'wort_', 'mon')
def s25(D, t, T):
    q = klemm(t / 1.4); nacht(D, .55 + .4 * q); nur_schal(D, 0, 0); F = D['nilo']; steh(F, 0, -3, 0, T, 0, 'schrei' if t < .5 else 'laecheln', (0, .2), aL=(1.9 * plopp(t, 0, .25) + .3, .9), aR=(1.9 * plopp(t, 0, .25) + .3, .9), kopf=(-.22, 0, 0)); D['schwarm'].welle((0, -3.4, 3.4), t + .06, 17); D['sr'].pose((0, -3, .3), t, 14); A = D['ada']; steh(A, -3.1, -1.8, .35, T, 1, 'schock' if t < .6 else 'laecheln', (.2, .1), aL=(.8, .5), aR=(.8, .5)); versteinern(A, 1 - klemm((t - .15) / .6), 0, 1); setzgrau(A.kopf, 0); monster(D, 3.8, 2.6, T, nah(.3), 1, -.4, fleck=1); bunt_welle(D, .25 + .6 * q); ges(D, (-4, -11, 6), (0, -2, 4), 1100); d = dauer('S25', 'S26'); fk(t, d, ((.2, -9.4, 2.8), (0, -2, 4.2)), ((-.4, -13.4, 4.4), (0, 0, 5.0)), 64, .03, None, None, .7, 2, .12)
def alle(D, T, au='laecheln'):
    for i, (n, x, y, d) in enumerate((('B0', -5.6, 1.4, .6), ('B1', 5.4, 1.6, -.6), ('B2', -4.2, -3.6, .9), ('B3', 4.6, -3.0, -.9), ('B4', -7.4, -1.6, .9), ('baecker', 7.2, -1.2, -.9))): steh(D[n], x, y, d, T, i, rede(T + i) if i % 2 == int(T * 1.4) % 2 else au, (0, 0), aL=(.6 + .3 * math.sin(T * 4 + i), .2), aR=(.3, .2))
@shot('p', 'S26', 'nilo', 'ada', 'B0', 'B1', 'B2', 'B3', 'B4', 'baecker', 'wort_', 'wort2_')
def s26(D, t, T):
    d = dauer('S26', 'S27'); aufgang(D, ein(t, 0, 1.3)); setzgrau(D['haeuser'], 0); setzgrau(D['statuen'], 0); nur_schal(D, 0, 0); alle(D, T); steh(D['nilo'], .9, -2.2, .10, T, 0, rede(T), (-.2, 0), aR=(1.0 + .3 * math.sin(T * 5), .2), aL=(.8, .3)); steh(D['ada'], -1.3, -2.0, .35, T, 1, rede(T + .2) if t > .7 else 'laecheln', (.2, 0), aL=(.9 + .3 * math.sin(T * 4), .2)); D['wort'].pose(mund(D['nilo']), (-4.6, 0, 4.2), t + .4, 2, 1.1, watt=200); D['wort2'].pose(mund(D['ada']), (5.0, 0, 4.4), t + .2, 2, 1.1, watt=0); ges(D, (3, -14, 8), (-1, -1, 4), 3200, (1, .85, .66)); fuell(D, (5, -4, 9), 1500, (1, .8, .55)); fk(t, d, ((5.2, -13.8, 5.6), (-2.0, 0, 4.4)), ((3.4, -12.6, 4.4), (-1.7, 0, 5.0)), 68, .03, None, None, .6)
# ------------------------------------------------ Lauf
def morgen(D, q=1.0): aufgang(D, q); setzgrau(D['haeuser'], 0); setzgrau(D['statuen'], 0); nur_schal(D, 0, 0)
@shot('p', 'S27', 'nilo', 'mon', 'ada')
def s27(D, t, T): morgen(D); d = dauer('S27', 'S28'); q = ein(t, .1, 1.4); w = misch(nah(.4), {**nah(), 'bauch': (.50, 0, 0), 'brust': (.70, 0, 0), 'hals': (.1, 0, 0), 'kopf': (-.30, 0, .10), 'kiefer': (.02 + .18 * ein(t, 1.7, 2.6), 0, 0)}, q); steh(D['nilo'], -1.6, -3.4, PI / 2 - .70, T, 0, 'laecheln', (.3, .4), kopf=(-.25, 0, 0)); steh(D['ada'], -4.3, -1.4, PI / 2 - .4, T, 1, 'laecheln', (.3, .3), kopf=(-.2, 0, 0)); monster(D, 3.6 - .4 * q, .2, T, w, 1.0, -.95, fleck=1); ges(D, (-3, -12, 6), (0, -1, 4.8), 1500, (1, .88, .72)); fk(t, d, ((-1.6, -13.4, 3.6), (-.2, -1, 4.8)), ((-.7, -11.2, 4.0), (-.1, -1.6, 4.8)), 62, .03, None, None, .5)
@shot('p', 'S28', 'nilo', 'mon')
def s28(D, t, T): morgen(D, .75); d = dauer('S28', 'S29'); steh(D['nilo'], 0, -3, .35, T, 0, 'laecheln' if t < .7 else 'schock', (.4, .4), blinz=False, kopf=(-.18, 0, .04)); monster(D, 2.9, .4, T, {**nah(), 'kopf': (-.10, .0, .10 + .05 * math.sin(T * 40)), 'kiefer': (.16 + .05 * math.sin(T * 33), 0, 0)}, .95, -.55, fleck=1 - .5 * float(math.sin(T * 9) > .3)); fuell(D, (-2.0, -6.8, 5.0), 360, (1, .86, .70)); mongesicht(D, -5, -7, 1, 700, (1, .85, .7)); fk(t, d, ((-1.3, -8.2, 3.6), (.6, -2.4, 4.3)), ((-.8, -6.6, 3.8), (.5, -2.4, 4.3)), 54, .05, None, None, .4)
@shot('p', 'S29', 'mon', 'sr_')
def s29(D, t, T): a = dauer('S29', 'S29~run') - .08; morgen(D, .45); b = t > a; q = plopp(t, a, .14); monster(D, 0, 2.2, T, misch({**S_RUHE, 'kopf': (-.1, 0, .1)}, bruell(T), q), 1.0, 0, fleck=1.1); p = mongesicht(D, -5, -6, 1, 1500); D['sr'].pose(tuple(p + Vector((0, 1.5, -.3))), (t - a) % .55 if b else -1, 7, (PI / 2, 0, 0)); z = Vector(zitter(T, .05 * q * float(b))); d = dauer('S29', 'S30'); fk(t, d, (p + Vector((.6, -6.6, -1.2)), p + Vector((0, 0, -.1))), (p + Vector((.1, -3.5, -.7)) + z, p + Vector((0, 0, -.3)) + z), 58, .07, None, None, .7, 0, .12 * float(b), a)
@shot('p', 'S30', 'mon', 'nilo', 'ada', 'schwarm_')
def s30(D, t, T):
    d = dauer('S30', 'S30~something'); q = klemm(t / d); morgen(D, .45 * (1 - q)); gx, gy = BR
    for i, o in enumerate(D['schwarm'].O): u = (D['schwarm'].r[i, 0] + t * .75) % 1.0; a = TAU * D['schwarm'].r[i, 1] + 3.5 * u; r = 13 * (1 - u) ** 1.4 + .4; o.hide_render = False; o.location = (gx + r * math.cos(a), gy + r * math.sin(a), max(.4, 5.0 * (1 - u) + 2.4 * u) if r > 3.4 else 2.5 - 2.4 * (u - .6)); o.scale = (.15 * (.6 + D['schwarm'].r[i, 2]),) * 3
    D['schwarm'].l.location = (gx, gy, 3.2); D['schwarm'].l.data.energy = 1500; monster(D, -5.6, 13.5, T, {**nah(.7)}, 1.0, 2.0, fleck=.8); steh(D['nilo'], -.9, 2.8, PI, T, 0, 'schock', kopf=(.1, 0, 0)); steh(D['ada'], 1.3, 2.9, PI + .1, T, 1, 'schock'); fuell(D, (2, -3, 7), 900); fk(t, d, ((.5, -6.4, 7.4), (0, 10, 2.4)), ((.2, 3.4, 11.4), (0, 10.4, .6)), 62, .05, None, None, .6, 0, .05)
@shot('b', 'S30~something', 'augen', 'schwarm_')
def s30b(D, t, T):
    a = dauer('S30~something', 'S30~good'); e = dauer('S30~something', 'S30.ende'); D['mon'].w.location = (0, 0, -200); v = klemm(t / (a + .1))
    for i, o in enumerate(D['schwarm'].O): s = D['schwarm']; u = (s.r[i, 0] + t * .8) % 1; z = 0 - 46 * u; h = TAU * s.r[i, 1] + 5 * u; r = 2.9 * (1 - .55 * u); o.hide_render = bool(z > -1 or t > a + .5); o.location = (r * math.cos(h), r * math.sin(h), z); o.scale = (.16 * (.6 + s.r[i, 2]),) * 3
    D['schwarm'].l.location = (0, 0, lerp(-8, -30, v)); D['schwarm'].l.data.energy = 900 * (1 - .7 * v); o_ = plopp(t, a - .05, .30) - 1.0 * klemm(1 - abs(t - e - .9) / .09); oeffnen(D, max(0, o_), .5 * abs(math.sin(9 * (t - a))) * float(a < t < e + .1) + .55 * plopp(t, e + .45, .3)); D['augen'].location = (0, 0, -43 + 5.0 * ein(t, a + .4, e + 1.9)); fk(t, a + .3, ((.3, -.4, -2), (0, 0, -30)), ((.0, -.30, -27.5), (0, -.2, -43)), 66, .10 * (1 - v), None, None, .4, 0, .10 * float(t > a), a)
start(1.9)
