"""Never Blink (566), Teil 2: Marn ist das Spiegelbild. Der Wächter kam selbst aus dem Glas. Zwei Schwestern, die keine sind, blinzeln zusammen."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.spiegelwelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
A0 = Z('S13.ende') + .12; M0 = Z('S16.ende') + .10; L0 = Z('S20.ende') - .25
if '--schnitte' in sys.argv: print('A0', round(A0, 2), 'M0', round(M0, 2), 'L0', round(L0, 2))
def nah(D, t, T, F, au, blick=(0, 0), kopf=(0, 0, 0), a=((.5, -4.9, 4.0), (0, 0, 4.32)), b=((.2, -3.8, 4.15), (0, 0, 4.40)), d=1.4, fov=42, watt=240, seite=-1, **k):
    k.setdefault('blinz', False); steh(D[F], 0, 0, k.pop('dreh', .08), T, 0, au, blick, kopf=kopf, **k); D[F].waffe.rotation_euler = (.35, 0, 0); minz(D, (-1.8 * seite, -2.2, 5), 60); ges(D, (2.6 * seite, -4.8, 6.2), (0, 0, 4.4), watt); fk(t, d, a, b, fov, .03 * seite, None, None, .9)
def zwei(D, t, T, x=1.25, y=0.0, au=('ernst', 'ernst'), blick=((0, 0), (0, 0)), dreh=.25, kopf=(0, 0, 0), **k):
    """beide nebeneinander, spiegelgleich; blick je (Marn, Glas)"""
    for F, a, b in ((D['marn'], au[0], blick[0]), (D['glas'], au[1], blick[1])): steh(F, x, y, dreh, T, 0, a, b, kopf=kopf, blinz=False, **k); F.waffe.rotation_euler = (.3, 0, 0)
def herr(D, x, y, dreh, T, au='kalt', klingen=False, blick=(0, 0), **k):
    k.setdefault('aL', (.08, .14)); k.setdefault('aR', (.08, .14)); steh(D['waechter'], x, y, dreh, T, 0, au, blick, blinz=False, **k); [zeig(D[q], klingen) for q in ('gkL', 'gkR')]
# ------------------------------------------------ Ich bin das Bild
@shot('h', 0.0, 'marn', 'tor')
def s01(D, t, T):
    torlage(D, 0, -1.3, 0, .84); glas_auf(D); r = math.exp(-9 * t) if t < .5 else math.exp(-9 * (t - .5)); D['marn'].pose(0, .25, dreh=0, rumpf=(.25, 0, 0), kopf=(-.05, 0, .06), aL=(2.35 - .3 * r, -.02), aR=(2.30 - .3 * r, .02), bL=.2, bR=-.2); zeig(D['marn'].waffe, False); D['marn'].gesichtsbild('schrei', (0, 0), 0)
    D['wellen'].pose(t + .10, (0, -1.3, 4.7), (0, .5, 1.0), 2.8); minz(D, (0, -2.6, 6.2), 260); gewitter(D, t, [0, .5], 7); ges(D, (-2.8, -5.8, 6), (0, 0, 4.4), 520); fk(t, 1.6, ((.7, -6.4, 3.2), (0, 0, 4.35)), ((.1, -4.9, 3.9), (0, 0, 4.5)), 50, .05, None, None, 1, 0, .08 * r, 4)
@shot('h', Z('S02') - .12, 'marn', 'glas', 'tor')
def s02(D, t, T):
    torlage(D, 0, 0); glas_auf(D); q = sanft((t - .1) / .8); steh(D['marn'], .60, 1.6, 0, T, 0, 'schock', (0, 0), kopf=(-.02, 0, .04), aL=(.1 + 1.15 * q, .10), aR=(.1, .12), blinz=False); steh(D['glas'], 1.75, -2.0, PI + .3, T, 1, 'ernst', aL=(.1 + 1.15 * q, .10), aR=(.1, .12)); [zeig(D[k].waffe, False) for k in ('marn', 'glas')]; D['wellen'].pose(t, (-.6, 0, 4.2), (.55, 1.0), 2.0); minz(D, (-.6, -1.0, 6), 220); ges(D, (3, -8, 7), (-.7, 1.5, 4.3), 820); fk(t, 2.0, ((-.2, -10.8, 3.2), (.05, 0, 4.2)), ((-.5, -8.6, 3.8), (-.4, .8, 4.35)), 48, -.03)
@shot('h', Z('S02~reflec') - .10, 'marn')
def s02b(D, t, T): nah(D, t, T, 'marn', 'schock', (0, 0), (-.03, 0, .10 * sanft(t / .5)), ((.3, -3.6, 4.25), (0, 0, 4.42)), ((.05, -2.3, 4.42), (0, 0, 4.5)), 1.0, 40, aL=(.1, .1)); gewitter(D, t, [.10], 6)
@shot('h', Z('S03') - .16, 'marn')
def s03(D, t, T): nah(D, t, T, 'marn', 'traurig' if T < Z('S03~You') - .1 else 'ernst', (0, 0), (.08 - .08 * sanft(t / .7), 0, .04), d=2.0)
@shot('h', Z('S04') - .16, 'glas')
def s04(D, t, T): nah(D, t, T, 'glas', 'angst', (0, 0), (0, 0, -.10 * sanft(t / .5)), ((-.6, -4.4, 4.0), (0, 0, 4.35)), ((-.3, -3.4, 4.2), (0, 0, 4.42)), 1.0, seite=1)
@shot('h', Z('S05') - .14, 'marn', 'glas')
def s05(D, t, T): zwei(D, t, T, 1.35, 0, ('wut', 'angst'), ((-.1, 0), (.25, .1)), -.35, (.03, 0, 0), aL=(.12, .12), aR=(.55, .2)); minz(D, (0, 3, 6), 300); ges(D, (0, -7, 6.6), (0, 0, 4.3), 560); fk(t, 1.4, ((-.8, -9.6, 2.8), (0, 0, 4.2)), ((-.3, -7.9, 3.3), (0, 0, 4.3)), 48, -.03)
@shot('h', Z('S06') - .14, 'glas')
def s06(D, t, T): nah(D, t, T, 'glas', 'schock', (.1, 0), (-.03, -.12, .05), ((-.4, -3.7, 4.2), (0, 0, 4.42)), ((-.2, -2.9, 4.35), (0, 0, 4.46)), 1.1, 40, seite=1)
@shot('h', Z('S07') - .16, 'waechter', 'marn')
def s07(D, t, T): q = klemm(t / 1.7); lauf(D['waechter'], .9, 9.5 - 4.4 * q, 0, T, 3.4, .35, 'kalt'); [zeig(D[k], False) for k in ('gkL', 'gkR')]; steh(D['marn'], 1.95, -2.6, PI + .3, T, 1, 'wut', aR=(.3, .15)); D['marn'].waffe.rotation_euler = (.3, 0, 0); minz(D, (3.6, 6, 6), 500); ges(D, (4.5, -3, 9), (.9, 6, 6), 1500); fk(t, 1.8, ((2.0, -13.2, 1.3), (0, 3, 4.6)), ((1.7, -11.8, 1.4), (0, 3, 5.1)), 52, .03)
@shot('h', Z('S07~Look') - .06, 'waechter', 'tor')
def s07b(D, t, T): torlage(D, -1.0, 4.6, .26, 1.0); herr(D, 1.2, 0, .10, T, 'kalt', kopf=(.12, 0, 0)); u = sanft((t - .15) / .5); minz(D, (-1.6, 2.6, 5), 520); D['wellen'].pose(t, (-1.6, 4.4, 5), (.35, .8), 3.2); ges(D, (4, -7, 9), (1.0, 0, 5.8), 760); fk(t, 1.7, ((1.6, -11.5, 4.2), (.7, 0, 5.2)), ((-.6, -10.4, 4.8), (-.9, 2.5, 5.3)), 52, .03)
@shot('h', Z('S08') - .16, 'glas')
def s08(D, t, T): nah(D, t, T, 'glas', 'schock', (0, -.15), (-.06, 0, .04), ((.5, -4.6, 3.9), (0, 0, 4.38)), ((.15, -3.2, 4.2), (0, 0, 4.46)), 1.5, seite=1); gewitter(D, t, [Z('S08~reflection') - Z('S08') + .16], 6)
@shot('h', Z('S09') - .20, 'waechter')
def s09(D, t, T): q = sanft((t - .2) / .8); herr(D, 0, 0, .05, T, 'kalt' if t < .55 else 'laecheln', kopf=(.14 - .1 * q, 0, .14 * q)); minz(D, (2.0, -2.4, 5.2), 120); ges(D, (-3.0, -6.4, 8), (0, 0, 6), 430); fk(t, 1.6, ((.5, -6.6, 5.2), (0, 0, 6.05)), ((.1, -4.5, 5.8), (0, 0, 6.2)), 44, -.04)
@shot('h', Z('S10') - .14, 'waechter', 'tor')
def s10(D, t, T):
    """Rückblick: der Wächter steigt aus dem Glas"""
    torlage(D, 0, 0, 0, 1.12); glas_auf(D); q = sanft(t / 1.5); herr(D, .2, 1.9 - 3.3 * q, 0, T, 'kalt', kopf=(.10, 0, 0), aL=(.5 * math.sin(PI * q), .2), aR=(-.4 * math.sin(PI * q), .2), bL=.6 * math.sin(PI * q), bR=-.5 * math.sin(PI * q)); D['wellen'].pose(t, (.2, 0, 5.2), (.45, .85, 1.25), 4.2); minz(D, (.4, 1.6, 7), 900); D['krone'].pose(t, [(1.30, (0, -1.6, 0), 1.2)]); gewitter(D, t, [.85], 7); ges(D, (-4, -9, 8), (0, 0, 5.4), 900); fk(t, 2.0, ((-1.6, -14.0, .9), (0, 0, 5.4)), ((-.6, -12.6, 1.1), (0, 0, 5.8)), 56, .05, None, None, 1, 0, .10 if t > 1.3 else 0, 5)
@shot('h', Z('S10~glass') - .05, 'waechter')
def s10b(D, t, T): q = sanft(t / 1.6); herr(D, 0, 0, -.10, T, 'kalt', kopf=(.05, .15 - .15 * q, -.06), aR=(.1 + 1.7 * q, .25), aRd=-.3 * q); minz(D, (-2.2, -2.4, 5), 130); ges(D, (3.2, -6.4, 8), (0, 0, 6), 440); fk(t, 2.0, ((-.7, -6.4, 5.3), (0, 0, 6.05)), ((-.2, -5.0, 5.7), (0, 0, 6.15)), 44, .04)
@shot('h', Z('S11') - .16, 'marn', 'glas')
def s11(D, t, T): zwei(D, t, T, -1.45 + .12 * sanft(t / .9), 0, ('wut_redet', 'wut'), ((0, -.1), (0, -.1)), -.12, (.02, 0, 0), aR=(-.15, .20), aL=(.2, .2), rumpf=(.14, 0, 0)); minz(D, (0, 3, 6), 340); gewitter(D, t, [.2], 5); ges(D, (0, -6.5, 6.6), (0, 0, 4.3), 560); fk(t, 1.7, ((.8, -10.2, 2.7), (0, 0, 4.15)), ((.2, -8.6, 3.2), (0, 0, 4.25)), 50, .04)
@shot('h', Z('S11.ende') + .10, 'waechter')
def k00(D, t, T): q = sanft(t / .35); herr(D, 0, 0, 0, T, 'wut', True, rumpf=(.12, 0, 0), aL=(.1 + 1.2 * q, .15 + .7 * q), aR=(.1 + 1.2 * q, .15 + .7 * q), bL=.3, bR=-.3, hoch=-.1); [setattr(D[k], 'rotation_euler', (.5, 0, v * .4)) for k, v in (('gkL', 1), ('gkR', -1))]; D['stern'].pose(t, [(.36, (0, -2.5, 6.0), 1.0)], 1.0); minz(D, (0, -3, 3), 260); gewitter(D, t, [.36], 8); ges(D, (3, -8, 8), (0, 0, 5.8), 760); fk(t, 1.0, ((.8, -11.0, 1.2), (0, 0, 5.0)), ((.4, -9.4, 1.4), (0, 0, 5.3)), 56, -.06)
@shot('h', Z('S12') - .16, 'waechter')
def s12(D, t, T): herr(D, 0, 0, .05, T, 'kalt' if T < Z('S12~Still') else 'laecheln', True, kopf=(.10, 0, .10), rumpf=(.1, 0, 0), aL=(.5, .4), aR=(.5, .4)); minz(D, (2, -2.6, 5), 130); ges(D, (-3, -6.4, 8), (0, 0, 6), 430); fk(t, 2.6, ((.7, -6.6, 5.1), (0, 0, 6.05)), ((.2, -4.8, 5.6), (0, 0, 6.15)), 44, -.04)
@shot('h', Z('S13') - .14, 'marn', 'glas')
def s13(D, t, T): q = sanft(t / .30); zwei(D, t, T, 1.30, 0, ('wut', 'wut'), ((0, 0), (0, 0)), .15, (.05, 0, 0), aR=(.3 + 2.1 * q, .35), aL=(-.2, .3), rumpf=(.1, 0, 0)); [setattr(D[k].waffe, 'rotation_euler', (.1, 0, 0)) for k in ('marn', 'glas')]; X = [(.32, (0, -1.4, 6.6), 1.3)]; D['stern'].pose(t, X, 1.2); D['funken'].pose(t, X, 1.2); gewitter(D, t, [.32], 8); minz(D, (0, 3, 6), 340); ges(D, (0, -7, 6.6), (0, 0, 4.4), 640); fk(t, 1.1, ((.3, -10.2, 1.8), (0, 0, 4.6)), ((.1, -8.8, 2.0), (0, 0, 4.8)), 52, .03, None, None, 1, 0, ruck(t, X, .1))
# ------------------------------------------------ Kampf: zwei gegen einen
def dreier(D, t, T, name, L, x0=3.05, arme=None, drehung=0.0, anfang=0.0, st=1.0, nach=None):
    """beide greifen spiegelgleich an, der Wächter fängt mit beiden Glasklingen ab. L wie bei paar"""
    K = einmal(D, name, lambda: angriff(D['glas'], [(z, a, s) for z, a, s in L], x0, 0, -HP, (-1, 0), anfang)); K.stell(t); F = K.F; K.F = D['marn']; K.stell(t); K.F = F; [D[k].gesichtsbild('schrei', (0, 0), 0) for k in ('marn', 'glas')]
    h = {'oben': 2.2, 'quer': 1.5, 'rueck': 1.45, 'unten': .8, 'stich': 1.3}; z0 = min(L, key=lambda l: abs(l[0] - t)); r = max([math.exp(-9 * (t - z)) for z, _, _ in L if t >= z] or [0]); a = h[z0[1]]; herr(D, 0, .2, drehung, T, 'wut', True, rumpf=(.10 + .10 * r, 0, 0), kopf=(.05, .5 * math.sin(T * 5), 0), aL=(a - .3 * r, .85), aR=(a - .3 * r, .85), bL=.45, bR=-.45, hoch=-.25 - .12 * r); [setattr(D[k], 'rotation_euler', (.55, 0, v * .3)) for k, v in (('gkL', 1), ('gkR', -1))]
    H = {'oben': 6.0, 'quer': 4.7, 'rueck': 4.7, 'unten': 3.2, 'stich': 4.2}; X = [(z, (v * 1.55, -.9, H[a_]), 1.0) for z, a_, _ in L for v in (-1, 1)]; D['stern'].pose(t, X[::2], st); D['funken'].pose(t, X[1::2] if int(t * 30) % 2 else X[::2], st); D['krone'].pose(t, [(z, (2.6, 0, 0), .7) for z, _, _ in L]); D['krone2'].pose(t, [(z, (-2.6, 0, 0), .7) for z, _, _ in L]); f = K.klinge((0, -4.08, 0), (0, -4.42, 0)); D['spur'].pose(t, f, .10); D['spur2'].pose(t, lambda q: tuple((-p[0], p[1], p[2]) for p in f(q)), .10); return ruck(t, X, .13 * st)
K1 = [(.36, 'oben', 0.0), (.70, 'quer', .10), (1.02, 'rueck', .15)]; K2 = [(.30, 'unten', .05), (.62, 'oben', .15), (.92, 'quer', .20)]
@shot('h', A0, 'marn', 'glas', 'waechter')
def k01(D, t, T): b = dreier(D, t, T, 'd1', K1); minz(D, (0, -3, 3), 300); ges(D, (-1, -11, 8), (0, 0, 4), 2000); gewitter(D, t, [.36], 6); fk(t, 1.25, ((-3.0, -15.6, .9), (0, 0, 4.4)), ((1.2, -15.0, 1.2), (0, 0, 4.4)), 59, .05, None, None, 1, 0, b)
@shot('h', A0 + 1.22, 'marn', 'glas', 'waechter')
def k02(D, t, T): b = dreier(D, t, T, 'd2', K2, 3.0); minz(D, (0, -3, 3), 300); ges(D, (2, -10, 7), (0, 0, 4), 1900); gewitter(D, t, [.62], 7); fk(t, 1.2, ((3.4, -14.4, .7), (0, 0, 4.4)), ((1.0, -13.4, .9), (0, 0, 4.6)), 61, -.08, None, None, 1, 0, b * 1.3)
@shot('h', Z('S14') - .26, 'marn', 'glas', 'waechter')
def s14(D, t, T):
    """Klingen verhakt: beide drehen ihn"""
    q = sanft((t - .5) / .8); z = .02 * math.sin(T * 41); H = [(0, dict(x=2.75 + z, y=-.2, dreh=-HP + .35, rumpf=(.34, .3, 0), kopf=(-.25, -.2, 0), aR=(1.75, -.10), aL=(1.2, -.1), bL=.75, bR=-.75, hoch=-.38, w=.5))]; beide(D, H, ('schrei', 'schrei')); herr(D, 0, .2, 1.1 * q, T, 'wut' if t < .6 else 'schock', True, rumpf=(.1, 0, 0), kopf=(0, .3 * math.sin(T * 9), 0), aL=(.85, 1.15), aR=(.85, 1.15), bL=.4, bR=-.4, hoch=-.25); D['funken'].pose(t, [(k * .15, ((-1) ** k * 1.4, -.9, 4.9), .5) for k in range(12)], .5); minz(D, (0, -3, 3), 260); ges(D, (0, -9, 7), (0, 0, 4.6), 1100); fk(t, 1.8, ((-2.6, -12.0, 2.0), (0, 0, 4.5)), ((1.0, -10.0, 2.6), (0, 0, 4.8)), 54, .04, None, None, 1, 0, .02, 0)
@shot('h', Z('S15') - .22, 'waechter', 'tor')
def s15(D, t, T): torlage(D, 0, 5.2, 0, 1.15); q = sanft(t / .5); herr(D, 0, 0, .1 * math.sin(T * 8), T, 'schrei' if t > .15 else 'schock', kopf=(-.08, .25 * math.sin(T * 7), .06), aL=(1.0 + .9 * q, .3), aR=(1.0 + .9 * q, .3), aLd=-.4 * q, aRd=.4 * q, rumpf=(-.1, 0, 0)); minz(D, (0, 3.4, 7), 800); D['wellen'].pose(t, (0, 5.0, 6), (.2, .7, 1.2), 5); ges(D, (-3, -7, 8), (0, 0, 6), 480); gewitter(D, t, [.2], 6); fk(t, 2.3, ((.6, -8.6, 4.6), (0, 0, 5.9)), ((.1, -5.4, 5.6), (0, 0, 6.15)), 48, .05)
@shot('h', Z('S16') - .16, 'marn')
def s16(D, t, T): nah(D, t, T, 'marn', 'schrei', (0, -.1), (-.12, 0, -.04), ((.6, -5.0, 3.3), (0, 0, 4.4)), ((.1, -3.1, 3.9), (0, 0, 4.5)), 1.1, 46, rumpf=(.28, 0, 0), aL=(-.5, .5), aR=(.9, .5), watt=320); gewitter(D, t, [.1, .6], 8)
# ------------------------------------------------ Sein wahres Bild
@shot('h', M0, 'biest', 'waechter', 'tor')
def m01(D, t, T):
    torlage(D, 0, 2.0, 0, 1.55); q = klemm(t / .38) ** .6; r = math.sin(T * 23) * .04; zeig_(D['sp'], False); zeig_(D['gl'], t < .16)
    riese5(D, .7, 7.6 - 5.4 * q, T, dict(rumpf=(.30, 0, 0), brust=(.22, 0, 0), kopf=(.26 + r, r - .06, .10), kiefer=(.85 + .1 * abs(math.sin(T * 17)), 0, 0), oberarmL=(1.75 * q, 0, .35), oberarmR=(1.75 * q, 0, -.35), unterarmL=(.5, 0, 0), unterarmR=(.5, 0, 0), beinL=(.5, 0, 0), beinR=(-.3, 0, 0)), z=-3.4, gr=2.15); D['scherben'].pose(t - .10, (0, 1.8, 2.0), (0, -1, .1), .85, False, 3.5, .9)
    herr(D, -1.5, -3.6, PI - .3, T, 'schock', aL=(2.0, .7), aR=(2.0, .7), rumpf=(-.25, 0, 0)); X = [(.12, (0, 1.0, 8), 2.4)]; D['stern'].pose(t, X, 2.0); minz(D, (0, .4, 5), 1500 * math.exp(-1.2 * t) + 300); gewitter(D, t, [.12, .9], 12); ges(D, (3.5, -7.5, 13), (.7, 1, 12), 2300); D['krone'].pose(t, [(.4, (0, -.5, 0), 2.0)]); fk(t, 1.4, ((1.6, -19.0, 1.2), (0, 0, 7.8)), ((1.0, -17.6, 1.3), (.1, 0, 8.4)), 64, .05, None, None, 1, 0, .26 * math.exp(-2.2 * t) + .05, 0)
@shot('h', M0 + 1.15, 'biest', 'waechter')
def m02(D, t, T):
    q = klemm(t / 1.0) ** 1.6; r = math.sin(T * 27) * .03; riese5(D, 0, 3.0 + 1.5 * q, T, dict(rumpf=(.42, 0, 0), brust=(.25, 0, 0), kopf=(.28 + r, r, -.10), kiefer=(.90 + .1 * r, 0, 0), oberarmL=(1.35, 0, -.25), oberarmR=(1.35, 0, .25), unterarmL=(.9, 0, -.3), unterarmR=(.9, 0, .3)), z=-5.0, gr=2.15)
    herr(D, 0, -2.4 + 2.6 * q, .15 * math.sin(T * 13), T, 'schrei', rumpf=(-.45 * q, 0, 0), kopf=(-.1, 0, 0), aL=(1.9, .8), aR=(1.9, .8), bL=1.1 * q + .2 * math.sin(T * 17), bR=.9 * q - .2 * math.sin(T * 17), hoch=.3 * q); minz(D, (0, -1, 3), 500); gewitter(D, t, [.55], 9); ges(D, (3.8, -6.5, 12.5), (0, 0, 10.5), 1900); fk(t, 1.3, ((-1.4, -15.0, 2.4), (0, 0, 7.6)), ((-.5, -13.6, 2.8), (0, 0, 8.2)), 62, -.06, None, None, 1, 0, .09, 0)
# ------------------------------------------------ Zusammen blinzeln
@shot('h', Z('S17') - .22, 'glas', 'marn')
def s17(D, t, T): q = math.sin(T * 7) * .03; zwei(D, t, T, 1.25, 0, ('neutral', 'angst'), ((-.25, 0), (.25, 0)), -.45, (.02 + q, 0, 0), aL=(.12, .14), aR=(.2, .14), rumpf=(.10 + q, 0, 0)); minz(D, (0, 3, 6), 260); ges(D, (0, -6.8, 6.6), (0, 0, 4.3), 520); fk(t, 1.6, ((-.9, -9.0, 3.4), (0, 0, 4.15)), ((-.4, -7.8, 3.7), (0, 0, 4.25)), 48, .02)
@shot('h', Z('S18') - .14, 'marn')
def s18(D, t, T): nah(D, t, T, 'marn', 'ernst' if T < Z('S18~Together') else 'laecheln', (.1, 0), (.03, -.10, .05), ((.4, -4.4, 4.1), (0, 0, 4.4)), ((.1, -3.4, 4.3), (0, 0, 4.45)), 1.4)
@shot('h', Z('S19') - .16, 'marn', 'glas', 'tor')
def s19(D, t, T): torlage(D, 0, 5.2, HP, 1.0); q = sanft((t - .2) / .8); H = [(0, dict(x=1.65, y=0, dreh=-HP + .22, rumpf=(.12, 0, 0), kopf=(0, 0, 0), aL=(.1 + 1.45 * q, .0), aR=(.10, .14), w=.2))]; beide(D, H, ('ernst', 'ernst')); [zeig(D[k].waffe, False) for k in ('marn', 'glas')]; glas_auf(D); D['wellen'].pose(t, (0, -.3, 4.2), (.95,), 2.0, HP); minz(D, (0, -1.4, 5), 200); ges(D, (0, -8, 7), (0, 0, 4.3), 640); fk(t, 1.7, ((.4, -10.2, 3.2), (0, 0, 4.1)), ((.1, -8.0, 3.7), (0, 0, 4.25)), 48, .02)
@shot('h', Z('S20') - .20, 'marn', 'glas')
def s20(D, t, T):
    e = L0 + .25 - T; zu = klemm((.20 - e) / .16) if e > 0 else 1.0
    for F in (D['marn'], D['glas']): steh(F, .92, 0, -.12, T, 0, 'ernst', (0, 0), kopf=(.02, 0, 0), blinz=False); F.gesichtsbild('ernst' if e > -.35 else 'zu', (0, 0), zu); zeig(F.waffe, False)
    minz(D, (0, -2.6, 5.4), 90 + 2400 * klemm((-e - .1) / .4) ** 2); ges(D, (0, -5.6, 6.0), (0, 0, 4.4), 330); D['stern'].pose(-e, [(.12, (0, -1.6, 4.8), 2.0)], 1.8); fk(t, 1.6, ((.1, -7.4, 4.1), (0, 0, 4.4)), ((0, -6.2, 4.3), (0, 0, 4.45)), 44, 0)
# ------------------------------------------------ Morgen: alle zweimal
@shot('d', Z('S20.ende') + .42, 'mann', 'mann2', 'orlo', 'orlo2', 'tor')
def e01(D, t, T):
    torlage(D, 0, 7.5); zeig_(D['sp'], False); zeig_(D['gl'], False); D['scherben'].pose(t + .35, (0, 7.2, .5), (0, -1, .3), .75, False, 6.0, .8); q = klemm(t / .75); f = [('mann', -2.4, 0), ('mann2', -2.3, .4), ('orlo', -.95, 1.2), ('orlo2', .85, 1.0)]
    for k, x, v in f: u = klemm((t - .08 * v) / .7); D[k].pose(x, 6.6 - 5.6 * u, dreh=(-.05 if k in ('mann', 'orlo2') else .05), hoch=1.5 * math.sin(PI * u) - .4 * klemm(1 - abs(u - 1) * 5), rumpf=(.25, 0, 0), kopf=(-.15, 0, 0), aL=(1.6, .5), aR=(1.4, .6), bL=.7 * (1 - u), bR=-.6 * (1 - u)); D[k].gesichtsbild('schock', (0, 0), 0)
    X = [(0, (0, 6.8, 6), 2.6)]; D['stern'].pose(t, X, 2.0); D['krone'].pose(t, [(.75, (-1, 1, 0), 1.2)]); ges(D, (-3, -9, 7), (0, 1, 4), 1500); fk(t, 1.35, ((1.4, -15.0, 1.3), (0, 2, 4.4)), ((.7, -13.2, 1.5), (0, 2, 4.2)), 56, .04, None, None, 1, 0, .16 * math.exp(-4 * t))
@shot('d', Z('S21') - .16, 'orlo', 'marn')
def e02(D, t, T): q = klemm(t / .7); lauf(D['orlo'], -.35, 3.6 - 3.2 * q, 0, T, 11, .8, 'schrei' if t < .5 else 'laecheln', arme=(1.5, .5)); steh(D['marn'], 2.75, -2.0, PI + .3, T, 1, 'laecheln', aL=(.1, .15), aR=(.1, .15)); zeig(D['marn'].waffe, False); ges(D, (3, -6, 6), (.35, 0, 3.5), 380); fk(t, 1.1, ((.9, -9.6, 2.6), (-.2, 0, 3.7)), ((1.0, -8.4, 2.8), (-.1, 0, 3.7)), 48, .03)
@shot('d', Z('S22') - .24, 'orlo', 'glas', 'marn')
def e03(D, t, T): q = sanft((t - .3) / .35); zwei(D, t, T, 1.35, .9, ('laecheln', 'laecheln'), ((.1, .25), (.1, .25)), -.20, (.14, 0, 0), aL=(.12, .12), aR=(.15, .14)); [zeig(D[k].waffe, False) for k in ('marn', 'glas')]; steh(D['orlo'], 0, -1.0, 0, T, 1, 'schock', (.6 * math.cos(PI * q), .1), kopf=(-.05, .55 * math.cos(PI * q), 0), blinz=False); ges(D, (-2.5, -6.5, 6), (0, 0, 3.8), 480); fk(t, 1.3, ((.5, -8.8, 3.1), (0, 0, 3.75)), ((.1, -7.4, 3.3), (0, 0, 3.8)), 48, -.03)
@shot('d', Z('S23') - .16, 'mann', 'mann2', 'orlo', 'orlo2', 'marn', 'glas', 'tor')
def e04(D, t, T):
    torlage(D, 0, 11); zeig_(D['sp'], False); zeig_(D['gl'], False); steh(D['mann'], -1.15, 3.6, .05, T, 0, 'schock', (.15, 0), kopf=(0, .25, 0), aL=(1.0, .1), aR=(.2, .2)); steh(D['mann2'], -1.15, 3.6, .05, T, 0, 'schock', (.15, 0), kopf=(0, .25, 0), aL=(1.0, .1), aR=(.2, .2)); [steh(D[k], v * .85, .2, -v * .15, T, 1, 'laecheln', (-v * .2, 0), kopf=(0, -v * .2, 0), aR=(.1, .12), aL=(.1, .12)) for k, v in (('orlo', 1), ('orlo2', 1))]; [steh(D[k], 2.45, 1.6, -.12, T, 2, 'laecheln', (0, 0), aL=(.1, .12), aR=(.1, .12)) for k in ('marn', 'glas')]; [zeig(D[k].waffe, False) for k in ('marn', 'glas')]
    ges(D, (-3, -11, 7), (0, 2, 4), 1500); fk(t, 2.6, ((-1.0, -12.6, 3.4), (0, 2, 4.0)), ((.4, -13.8, 5.0), (0, 2, 4.0)), 52, .02)
@shot('d', Z('S24') - .16, 'glas')
def e05(D, t, T): q = sanft((t - .3) / .5); steh(D['glas'], 0, 0, .1, T, 0, 'laecheln' if t < .35 else 'angst', (-.35 * q, 0), kopf=(.03, .22 * q, .03), blinz=False); zeig(D['glas'].waffe, False); ges(D, (2.6, -4.8, 6.2), (0, 0, 4.4), 220); fk(t, 1.4, ((-.5, -4.6, 4.0), (0, 0, 4.36)), ((-.2, -3.3, 4.25), (0, 0, 4.44)), 42, .03)
@shot('d', Z('S25') - .30, 'mann', 'mann2', 'orlo', 'orlo2', 'waechter')
def e06(D, t, T):
    """zwischen den Paaren steht einer ohne Doppel, unbewegt, blinzelt nicht und lächelt"""
    w = Z('S25~alone') - (Z('S25') - .30); steh(D['mann'], -2.35, .6, .35, T, 0, 'laecheln', (0, 0), aL=(.3, .15)); steh(D['mann2'], -2.35, .6, .35, T, 0, 'laecheln', (0, 0), aL=(.3, .15)); steh(D['orlo'], 1.05, -.9, .4, T, 1, 'laecheln', (0, 0)); steh(D['orlo2'], 1.05, -.9, .4, T, 1, 'laecheln', (0, 0)); herr(D, 0, 5.6, 0, T, 'kalt' if t < w else 'laecheln', kopf=(.10, 0, .16 * sanft((t - w) / .5))); u = sanft((t - .25) / 1.5); minz(D, (0, 4.0, 7), 150 * klemm((t - w) * 3)); gewitter(D, t, [w], 3); ges(D, (-2.5, -3.5, 8.5), (0, 5, 6.2), 700); fk(t, 3.6, ((.3, -11.8, 3.6), (0, 0, 4.2)), ((0, -2.4, 5.7), (0, 5, 6.15)), 48, .02)
start(1.75)
