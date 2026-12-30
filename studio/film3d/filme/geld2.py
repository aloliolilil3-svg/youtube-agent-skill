"""I Buy Monsters for ONE Coin (568), Teil 2: die Schuld des Verleihers. Der Riese steht im Süden (y = -75) und schaut nach Norden."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.schuldwelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
BRUELL = misch(SCHREI, dict(brust=(.10, 0, 0), kopf=(-.02, 0, 0), kiefer=(.80, 0, 0), oberarmL=(-.7, -.75, 0), oberarmR=(-.7, .75, 0), unterarmL=(-.8, 0, 0), unterarmR=(-.8, 0, 0)), 1)
STEH = misch(RUHE, dict(brust=(.14, 0, 0), kopf=(.10, 0, 0), kiefer=(.12, 0, 0), oberarmL=(-.15, -.40, 0), oberarmR=(-.1, .40, 0)), 1)
def riese(D, W, y=-75, z=0.0, gr=7.0, x=0.0, d=PI, T=0.0, watt=26000):
    R = D['riese']; q = math.sin(T * 1.6); R.pose(x, y, z, d, 0, misch(W, dict(bauch=(.03 * q, 0, .02 * q)), 1)); R.w.scale = (gr,) * 3; ges(D, (x - 16, y + 42, z + 34), (x, y, z + 8.0 * gr), watt * (gr / 7) ** 2, (1, .80, .56)); return R
def alle(D, an): [zeig(F.w, F in an) for F in D['V']]
def heil(M, g): M.w.scale = (g,) * 3
# ------------------------------------------------ Die Schuld unter der Stadt
@shot('m', 0.0, 'riese', 'nela', 'verl', 'br_', 'riss2_')
def s01(D, t, T):
    licht_nacht(D, .6); q = ein(t, -.5, 1.5); D['sued'].location = (0, 0, -200); riese(D, misch(BRUELL, dict(kiefer=(.62, 0, 0), oberarmL=(-1.2 + .3 * q, -.7, 0)), 1), y=-42, z=-30 + 17 * q, T=T, watt=34000); steh(D['nela'], -1.9, 1.4, 0, T, 0, 'schock', aL=(.5, .5), aR=(.5, .5)); steh(D['verl'], 3.6, -8.0, PI - .3, T, 1, 'schock', aL=(.8, .6), aR=(.8, .6)); D['riss2'].pose((0, -14), 1.0); glut(D, (0, -20, 3), 7000, (1, .6, .16)); D['br'].pose((0, -26, 0), t + .25, 2.6, 1.0); fuell(D, (3, 9, 6), 1500, (1, .7, .4)); fk(t, 1.8, ((.8, 13.5, 1.0), (0, -42, 20)), ((.6, 11.2, 1.1), (0, -42, 27)), 68, .05, None, None, 1.2, 2, .16)
@shot('m', Z('S01~city') - .12, 'riese', 'br_')
def s01b(D, t, T): licht_nacht(D, .7); riese(D, misch(STEH, dict(kopf=(.05, 0, .35 - .5 * ein(t, 0, .8)), kiefer=(.35, 0, 0)), 1), T=T, watt=34000); p = mon(D['riese'], 'kopf', (0, -1, 8.9)); D['br'].pose((8, -62, 50), t, 1.6, .3); fk(t, 1.2, (tuple(p + Vector((9, 30, -2))), tuple(p + Vector((3, 0, -3.5)))), (tuple(p + Vector((7, 25, -1))), tuple(p + Vector((2, 0, -3)))), 50, -.05, None, None, .8)
@shot('m', 'S02', 'verl', 'wirbel_', 'zahl200')
def s02(D, t, T):
    a = Z('S02~never') - Z('S02'); q = plopp(t, .15, .4); steh(D['verl'], 0, -3, 0, T, 0, 'schock' if t < a else 'falsch', (.4 if t < a else 0, 0), kopf=(.02, .30 * math.sin(T * 7) if t > a else 0, .05), aL=(2.35 - .5 * ein(t, a, a + .3), .15), aR=(.3, .3)); h = hand_ort(D['verl'], 1, (0, -.4, -1.6)); D['wirbel'].pose(lambda i, r: ((h[0] + .1, h[1] - .15, h[2] - 1.02 * i * q - .3), (0, .04 * math.sin(T * 5 + i), .06 * math.sin(T * 3 + i * .7)), 1.25) if i < 6 else ((0, 0, -50), (0, 0, 0), 0)); zahl(D, '200', (-1.2, -2.2, 7.9), .95 * q); ges(D, (-3.5, -10, 6), (0, -3, 4), 1100); fk(t, dauer('S02', 'S03'), ((.4, -12.6, 3.7), (.1, -3, 4.3)), ((.3, -11.4, 3.8), (.1, -3, 4.4)), 54, .03, None, None, .5)
@shot('m', 'S03', 'riese', 'br_')
def s03(D, t, T):
    d = dauer('S03', 'S04'); q = ein(t, 0, d); licht_nacht(D, .7); D['sued'].location = (0, -4, 0); riese(D, misch(STEH, dict(oberarmL=(-1.0 * q - .2, -.6, 0), unterarmL=(-.9, 0, 0), kiefer=(.15 + .5 * ein(t, 1.2, 1.9), 0, 0)), 1), y=-78, T=T, watt=36000); D['br'].pose((14, -60, 34), t - .8, 2.2, .8); fk(t, d, ((-5, 19, 1.4), (0, -60, 25)), ((-4, 16, 1.3), (0, -60, 31)), 62, .06, None, None, 1.1)
@shot('m', 'S04', 'riese')
def s04(D, t, T): licht_nacht(D, .7); riese(D, misch(BRUELL, dict(kiefer=(.60 + .06 * math.sin(T * 40), 0, 0)), 1), T=T, watt=36000); p = mon(D['riese'], 'kopf', (0, -1, 8.7)); fk(t, 1.2, (tuple(p + Vector((2, 30, -3))), tuple(p + Vector((0, 0, -2.5)))), (tuple(p + Vector((1.5, 20, -2))), tuple(p + Vector((0, 0, -2.5)))), 52, .07, None, None, 1.2, 2, .22, 0)
@shot('m', Z('S04~window') - .10, 'muster', 'sch_', 'alt1', 'alt0')
def s04b(D, t, T):
    D['muster'].location = (0, 6, 0); D['sch'].pose((0, 1.6, 4.6), t - .14, 1.0, 0); lauf(D['alt1'], -2.0 - 2.5 * t, -4.0, -HP * .7, T, 13, .8, 'schrei', arme=(2.3, 2.3)); hocke(D['alt0'], 2.3, -3.6, -.2, 1.0, 'schrei', aL=(2.6, -.2), aR=(2.6, -.2)); ges(D, (-6, -12, 7), (0, 2, 4), 2600); glut(D, (0, 1.0, 5), 700, (1, .7, .3)); fk(t, 1.2, ((1.0, -13.0, 1.6), (0, 1, 4.6)), ((.8, -12.0, 1.8), (0, 1, 4.6)), 58, -.05, None, None, 1.0, 0, .20, 0)
@shot('m', 'S05', 'riese', 'schar', 'nela', 'baecker', 'schmied', 'br_')
def s05(D, t, T):
    d = dauer('S05', 'S06'); licht_nacht(D, .7); D['sued'].location = (0, -6, 0); riese(D, misch(BRUELL, dict(kiefer=(.4, 0, 0), kopf=(.28, 0, 0)), 1), T=T, watt=30000); steh(D['nela'], 0, 5, 0, T, 0, 'wut_redet', kopf=(-.10, 0, 0), aR=(1.6, .05))
    for i, q in enumerate(D['scharL']): f = klemm((t - .05 - .018 * i) / 1.35); x0 = ((i % 9) - 4) * 2.6; a = PI; q.location = (lerp(x0, x0 * 1.5, f), lerp(1 + (i // 9) * 2.5, -52, f), 4 * 15 * f * (1 - f) + 12 * f); q.rotation_euler = (-.7 * f, 0, a); q.scale = tuple(k * 1.25 for k in D['scharg'][i])
    f = klemm((t - .05) / 1.2); J = misch(GIERIG, {}, 1); D['baecker'].pose(-3.6, 1 - 34 * f, 34 * f * (1 - f) + 9 * f, PI, 0, J); D['schmied'].pose(3.8, .5 - 34 * f, 36 * f * (1 - f) + 9 * f, PI, 0, J); D['br'].pose((0, -10, 0), t - .1, 1.0, .4); fuell(D, (4, 13, 6), 900, (.8, .75, 1)); fk(t, d, ((1.2, 15.5, 1.5), (0, -30, 17)), ((1.0, 13.0, 1.6), (0, -30, 22)), 66, -.05, None, None, 1.1, 0, .06, 0)
@shot('m', 'S06', 'schmied', 'baecker', 'br_', 'riese')
def s06(D, t, T):
    d = dauer('S06', 'S07'); licht_nacht(D, .7); riese(D, STEH, y=-30, x=4.8, T=T, watt=9000); hb = [.35, .85, 1.35, 1.8]; n = sum(t > z for z in hb); u = [plopp(t, z, .22) for z in hb]; g = .66 * 1.7 * (1 - .20 * sum(u)); h = max([math.exp(-8 * abs(t - z)) for z in hb]); D['schmied'].pose(-1.6, -21.6, 0, PI - .2, 0, misch(RUHE, dict(oberarmR=(-2.5 + .9 * h, -.1, 0), unterarmR=(-.9 + .8 * h, 0, 0), oberarmL=(-2.5 + .9 * h, .1, 0), unterarmL=(-.8 + .7 * h, 0, 0), brust=(.15 + .25 * h, 0, 0), kiefer=(.4, 0, 0)), 1)); heil(D['schmied'], g); D['baecker'].pose(-6.2, -21.6, 0, PI - .7, 0, misch(RUHE, dict(oberarmL=(-2.5 + .9 * h, .1, 0), oberarmR=(-2.5 + .9 * h, -.1, 0), unterarmL=(-.8 + .7 * h, 0, 0), unterarmR=(-.8 + .7 * h, 0, 0), brust=(.2 + .2 * h, 0, 0)), 1)); heil(D['baecker'], .62 * 1.6 * (1 - .20 * sum(plopp(t, z + .12, .22) for z in hb))); D['br'].pose((0, -25.5, 3), t - hb[max(0, n - 1)], .5, .3); glut(D, (0, -24, 4), 1400 * h, (1, .6, .2)); fuell(D, (-7, -12, 7), 1500); fk(t, d, ((-8.5, -8.5, 2.6), (-2.2, -23.5, 5.6)), ((-7.6, -9.8, 2.2), (-2.6, -23, 4.2)), 58, .05, None, None, .8, 0, .16 * h, 0)
def klein(D, n, g, t):
    P = D['scharL']
    for i, q in enumerate(P): a = i < n; q.hide_render = not a; [zeig(c, a) for c in q.children]; q.location = (((i % 9) - 4) * 1.7 if n > 10 else (i - 4.5) * 1.15, -4 + 2.1 * (i // 9) if n > 10 else -4 - .5 * (i % 2), .25 * abs(math.sin(t * 13 + i * 1.7))); q.scale = tuple(k * g for k in D['scharg'][i]); q.rotation_euler = (0, 0, PI + .3 * math.sin(i * 2.1))
@shot('m', 'S07', 'schar', 'zahl300')
def s07(D, t, T): licht_nacht(D, .8); klein(D, 34, .62, T); zahl(D, '300', (0, -11, 12.4), 2.3 * plopp(t, 0, .22), PI); fuell(D, (-4, 11, 10), 3800); fk(t, 1.1, ((.6, 17.5, 8.4), (0, -5, 5.6)), ((.4, 16.0, 8.2), (0, -5, 5.6)), 58, .04, None, None, .6)
@shot('m', 'S08', 'schar', 'zahl10')
def s08(D, t, T): licht_nacht(D, .7); klein(D, 10, .42, T); zahl(D, '10', (0, -6, 9.0), 1.6 * plopp(t, 0, .2), PI); fuell(D, (-4, 7, 7), 2200); fk(t, .8, ((-.5, 10.5, 2.6), (0, -5, 4.6)), ((-.3, 9.8, 2.5), (0, -5, 4.6)), 56, -.04, None, None, .6)
@shot('m', 'S09', 'knirps', 'zahl1', 'riese')
def s09(D, t, T): licht_nacht(D, .6); D['sued'].location = (0, -4, 0); riese(D, STEH, T=T, watt=24000); knp(D, 0, -2, PI + .5, T, dict(oberarmL=(-1.5, -.2, 0), oberarmR=(-1.5, .2, 0)), gr=.30); zahl(D, '1', (0, -3.2, 5.0), 1.0 * plopp(t, 0, .2), PI); fuell(D, (-3, 3.4, 4), 900); fk(t, .9, ((.6, 5.4, .9), (0, -10, 6.2)), ((.5, 5.0, .9), (0, -10, 6.6)), 62, .04, None, None, .6)
# ------------------------------------------------ Der Verleiher bettelt, Nela fragt
@shot('m', 'S10', 'verl', 'nela', 'schl_', 'riese')
def s10(D, t, T):
    a = Z('S10~fell') - Z('S10') - .1; q = ein(t, a, a + .30); licht_nacht(D, .6); D['sued'].location = (0, -4, 0); riese(D, STEH, T=T, watt=20000); F = D['verl']; F.pose(1.9, -2.5, dreh=-HP * 1.3, hoch=-1.55 * q, bL=-1.45 * q, bR=-1.45 * q, rumpf=(.25 * q, 0, 0), kopf=(-.25 * q, 0, 0), aL=(1.0 * q, .1), aR=(1.0 * q, .1)); F.gesichtsbild('angst', (0, .6)); steh(D['nela'], -1.9, -2.5, HP * 1.35, T, 0, 'ernst', kopf=(.12 * q, 0, 0))
    for i, o in enumerate(D['schl']): b = klemm((t - a - .1 - .02 * i) / .35); o.location = (.4 + .7 * math.cos(i * 1.9) * (1 + b), -1.0 + .7 * math.sin(i * 1.9) * b, lerp(2.6, .12, b * b)); o.rotation_euler = (HP * b, i, i * 1.3); o.scale = (.8,) * 3; zeig(o, t > a)
    fuell(D, (3, 5, 6), 1300); fk(t, dauer('S10', 'S11'), ((.8, 10.4, 2.6), (0, -5, 4.9)), ((.5, 8.8, 2.4), (0, -5, 4.3)), 56, .04, None, None, .8, 0, .05, 0)
@shot('m', 'S11', 'verl')
def s11(D, t, T): knien(D['verl'], 0, -3, .1, 'weint_redet', (0, .4), kopf=-.12); D['verl'].armL.rotation_euler; ges(D, (-3, -9, 5), (0, -3, 2.8), 800); fuell(D, (3, -7, 1.2), 160, (1, .7, .35)); fk(t, .8, ((.3, -9.0, 3.6), (0, -3, 3.0)), ((.2, -7.6, 3.6), (0, -3, 3.1)), 50, -.04, None, None, .5, 0, .02, 0)
@shot('m', 'S12', 'nela', 'riese')
def s12(D, t, T):
    d = dauer('S12', 'S13'); q = ein(t, .1, 1.5); licht_nacht(D, .6); D['sued'].location = (0, 0, -200); steh(D['nela'], 0, 2.5, 0, T, 0, 'ernst', kopf=(-.45 * (1 - .4 * q), 0, 0), aL=(.1, .10), aR=(.1, .10)); riese(D, misch(STEH, dict(bauch=(.12 * q, 0, 0), brust=(.22 * q, 0, 0), kopf=(.18 * q, 0, .06), oberarmL=(-.5 * q, -.55, 0), oberarmR=(-.5 * q, .55, 0), kiefer=(.16, 0, 0)), 1), y=-40, z=-8 - 26 * q, T=T, watt=26000); fuell(D, (-3, 7, 6), 900, (.8, .8, 1)); fk(t, d, ((1.4, 13.0, 1.4), (0, -38, 19)), ((1.0, 11.4, 1.6), (0, -38, 16)), 62, .02, None, None, .4)
@shot('m', 'S13', 'nela')
def s13(D, t, T): licht_nacht(D, .7); steh(D['nela'], 0, -3, 0, T, 0, 'redet' if math.sin(T * 14) > -.2 and t < 1.15 else 'neutral', (0, .7), kopf=(-.24, 0, .05), blinz=False); glut(D, (0, -9, 8), 1600, (1, .72, .25)); ges(D, (-3, -9, 5), (0, -3, 4), 420); fk(t, dauer('S13', 'S14'), ((.5, -8.9, 4.9), (0, -3, 3.9)), ((.3, -7.6, 5.0), (0, -3, 4.1)), 48, .03, None, None, .3)
@shot('m', 'S14', 'riese')
def s14(D, t, T): licht_nacht(D, .7); riese(D, misch(STEH, dict(kiefer=(.10 + .35 * abs(math.sin(T * 6)) * (t < .8), 0, 0), kopf=(.20, 0, .10)), 1), T=T, watt=36000); p = mon(D['riese'], 'kopf', (0, -1, 8.6)); fk(t, 1.0, (tuple(p + Vector((-9, 27, 6))), tuple(p + Vector((-1.5, 0, -1.5)))), (tuple(p + Vector((-7, 23, 5))), tuple(p + Vector((-1.5, 0, -1.5)))), 64, -.03, None, None, .4)
# ------------------------------------------------ Vor zweihundert Jahren
def damals(D): D['sonne'].data.energy *= 1.0; D['sonne'].data.color = (1, .74, .42); D['kalt'].data.color = (1, .62, .34)
@shot('m', 'S15', 'jung', 'alt0', 'alt1', 'schl_', 'V')
def s15(D, t, T):
    a = Z('S15~from') - Z('S15'); q = ein(t, .3, a + .2); damals(D); alle(D, []); steh(D['jung'], 0, -4.2, PI, T, 0, 'laecheln', kopf=(.03, 0, 0), aL=(.85 * q, .10), aR=(.85 * q, .10)); steh(D['alt0'], -2.1, -.6, .45, T, 0, 'laecheln', kopf=(.05, 0, .05), aL=(1.25, -.2)); steh(D['alt1'], 2.1, -.4, -.45, T, 1, 'laecheln', aR=(1.25, -.2))
    for i, o in enumerate(D['schl']): v = (-1, 1)[i % 2]; zeig(o, i < 6); o.location = (lerp(v * 1.2, v * .75, q) + .16 * (i // 2 - 1), lerp(-1.9, -3.0, q), 3.35 + .14 * math.sin(T * 4 + i)); o.rotation_euler = (.2, 0, .5 * i); o.scale = (.75,) * 3
    ges(D, (-4, -12, 7), (0, 0, 4), 1800, (1, .74, .44)); fuell(D, (-4, 7, 7), 1500, (1, .78, .5)); fk(t, dauer('S15', 'S16'), ((2.2, 8.6, 5.2), (0, -3.4, 3.7)), ((1.6, 7.0, 4.9), (0, -3.4, 3.8)), 50, .02, None, None, .4)
@shot('m', 'S16', 'verl', 'V', 'wirbel_', 'nela')
def s16(D, t, T):
    d = dauer('S16', 'S17'); a = Z('S16~his') - Z('S16'); knien(D['verl'], 0, -4, 0, 'schock', (0, 0), kopf=0.0); [steh(F, x, y, .1 * (1 - i), T, i, 'schock' if t > a else 'neutral', kopf=(.15, 0, 0)) for i, (F, x, y) in enumerate(zip(D['V'], (-3.4, 3.3, -1.6, 1.9), (0, .3, 2.2, 2.4)))]; steh(D['nela'], .2, 1.2, 0, T, 9, 'ernst')
    def f(i, r):
        q = ein(t, .15 + .5 * r[0], a + .15 + .3 * r[0]); v = D['V'][i % 4]; p0 = Vector((v.w.location.x, v.w.location.y - .8, 3.2)); w = i * 2.4; p1 = Vector((1.0 * math.cos(w) * (.7 + .3 * r[1]), -5.45 + .3 * math.sin(w) * r[2], 1.0 + 3.0 * r[3] if abs(math.cos(w)) > .55 else .9 + 1.3 * r[3])); p = p0.lerp(p1, q) + Vector((0, 0, 3.0 * 4 * q * (1 - q) * .8)); return tuple(p), (r[1] * 5 * (1 - q) - .1, r[2] * 5 * (1 - q), .6 * (r[3] - .5)), .72
    D['wirbel'].pose(f); ges(D, (-4, -11, 7), (0, -2, 3), 1500); fk(t, d, ((.5, -12.8, 3.3), (0, -2, 3.7)), ((.3, -10.8, 3.2), (0, -3, 3.3)), 54, -.03, None, None, .6)
@shot('m', 'S17', 'verl', 'nela', 'schl_')
def s17(D, t, T):
    q = ein(t, .1, .7); knien(D['verl'], -1.7, -4, HP * .8, 'traurig', (0, .3), kopf=-.05); D['verl'].pose(-1.7, -4, z=0, dreh=HP * .8, hoch=-1.55, bL=-1.45, bR=-1.45, rumpf=(.15, 0, 0), kopf=(-.10, 0, 0), aL=(.4, .05), aR=(1.5 * q, 0)); steh(D['nela'], 1.9, -4, -HP * .8, T, 0, 'neutral', (0, -.3), kopf=(.15, 0, 0), aL=(1.15 * q, 0)); o = D['schl'][0]; [zeig(k, k is o) for k in D['schl']]; o.location = (.15, -4.4, 3.1 + .06 * math.sin(T * 5)); o.rotation_euler = (0, 0, T * 1.4); o.scale = (1.5 * plopp(t, .3, .3),) * 3; glut(D, (.2, -5.4, 3.2), 160, (1, .78, .35)); ges(D, (0, -12, 6), (0, -4, 3), 1100); fk(t, dauer('S17', 'S18'), ((.4, -12.0, 3.3), (.1, -4, 3.1)), ((.3, -10.9, 3.3), (.1, -4, 3.1)), 50, .02, None, None, .4)
@shot('m', 'S18', 'V', 'schl_', 'alt0')
def s18(D, t, T):
    alle(D, D['V'][:3]); P = [(D['V'][0], -2.6, -3), (D['alt0'], 0, -4), (D['V'][1], 2.6, -3), (D['V'][2], .8, -.4)]
    for i, (F, x, y) in enumerate(P): steh(F, x, y, 0, T, i, 'laecheln', (0, .7 - .7 * ein(t, .3, .8)), kopf=(-.25 + .35 * ein(t, .3, .8), 0, 0), aL=(1.3, -.25), aR=(1.3, -.25))
    for i, o in enumerate(D['schl']): F, x, y = P[i % 4]; q = klemm((t - .05 * i) / .75); zeig(o, i < 9); s_ = i // 4; o.location = (x + .5 * s_ * (1 - q), y - 1.55, lerp(8.5 + s_, 2.5, q * q) - 9 * s_ * (s_ > 1)); o.rotation_euler = (T * 5 * (1 - q), 0, T * 3); o.scale = (1.05 if s_ == 0 else .8 * (1 - q),) * 3
    ges(D, (-4, -11, 7), (0, -2, 4), 1500); fk(t, dauer('S18', 'S19'), ((.5, -13.2, 3.2), (0, -3, 4.1)), ((.3, -12.0, 3.2), (0, -3, 4.1)), 54, -.03, None, None, .5)
@shot('m', 'S19', 'muster', 'br_', 'kind', 'alt1')
def s19(D, t, T):
    f = klemm((t - .02) / .42); p = 1 + .06 * math.sin((t - .44) * 22) * math.exp(-6 * (t - .44)) if t > .44 else 1; D['muster'].location = (0, 6.0, lerp(22, 0, f * f)); D['muster'].scale = (2 - p, 2 - p, p); D['muster'].rotation_euler = (0, .12 * (1 - f), 0); D['br'].pose((0, 2.5, 0), t - .44, .5, 1.0); steh(D['kind'], -1.7, -4.2, PI - .3, T, 0, 'laecheln', aL=(2.6, .3), aR=(2.6, .3)); steh(D['alt1'], 1.6, -4.0, PI + .3, T, 1, 'laecheln', aL=(2.5, .3), aR=(2.5, .3)); ges(D, (-6, -12, 8), (0, 2, 5), 2600); fk(t, dauer('S19', 'S20'), ((.7, -14.4, 1.5), (0, 0, 5.2)), ((.5, -13.6, 1.5), (0, 0, 4.9)), 60, .04, None, None, .7, 0, .16 * (t > .44) * math.exp(-4 * max(0, t - .44)), 0)
@shot('m', 'S20', 'riese', 'schl_', 'nela', 'br_')
def s20(D, t, T):
    a = Z('S20~until') - Z('S20'); licht_nacht(D, .65); D['sued'].location = (0, -4, 0); n = 6; g = 7.0
    for i in range(n): g -= .92 * plopp(t, .12 + i * (a - .1) / n, .22)
    h = max(math.exp(-7 * abs(t - .12 - i * (a - .1) / n)) for i in range(n)); riese(D, misch(STEH, dict(kopf=(.35, 0, 0), kiefer=(.45, 0, 0), oberarmL=(-.5, -.6 - .3 * h, 0), oberarmR=(-.5, .6 + .3 * h, 0)), 1), y=lerp(-75, -26, klemm(t / a) ** 1.2), gr=g, T=T); steh(D['nela'], 1.4, 2.5, 0, T, 0, 'ernst'); fuell(D, (3, 8, 6), 900)
    for i, o in enumerate(D['schl']): q = ((t * 1.3 + i * .083) % 1.0); p = D['riese'].w.location; o.location = (lerp(p.x, (i - 5.5) * 3.4, q), lerp(p.y + 4, 14, q), 5.6 * g * (1 - q) + 22 * q * (1 - q) + 2); o.rotation_euler = (T * 6 + i, T * 4, 0); o.scale = (lerp(3.2, 1.2, q),) * 3
    glut(D, (0, D['riese'].w.location.y + 9, 3), 3000 * h, (1, .7, .25)); fk(t, a + .1, ((-2.0, 12.6, 1.5), (0, -45, 26)), ((-1.8, 11.0, 1.7), (0, -26, 7)), 62, .04, None, None, .8, 0, .10 * h, 0)
@shot('m', Z('S20~until') - .05, 'nela', 'riese')
def s20b(D, t, T):
    q = ein(t, 0, .9); licht_nacht(D, .75); steh(D['nela'], 0, -3, 0, T, 0, 'schock' if t < 1.1 else 'laecheln', (-.15, -.6), kopf=(.20, 0, .08), aR=(1.40, -.28), aL=(.3, .1)); h = hand_ort(D['nela'], -1, (.15, -.55, -1.5)); g = lerp(1.0, .115, q); R = D['riese']; R.pose(h[0], h[1] - .1, h[2] + .28 + .05 * abs(math.sin(T * 9)) * (q >= 1), 0, 0, misch(STEH, dict(kopf=(-.10, .35 * math.sin(T * 5), 0), oberarmL=(-.3, -.5, 0), oberarmR=(-.3, .5, 0)), 1)); R.w.scale = (g,) * 3; ges(D, (-3, -9, 5), (0, -3, 4), 900); glut(D, (h[0], h[1] - 1.4, h[2] + 1.2), 110, (1, .75, .35)); fk(t, dauer('S20', 'S21') - 1, ((-.6, -11.0, 4.0), (-.8, -3.8, 3.9)), ((-.9, -8.6, 4.1), (-.95, -4.2, 3.9)), 50, .02, None, None, .3)
# ------------------------------------------------ Der Keller danach
@shot('k', 'S21', 'nela', 'tisch', 'lampe', 'buch_', 'baecker', 'schmied', 'finster')
def s21(D, t, T):
    a = Z('S21~closed') - Z('S21'); q = 1 - ein(t, a - .15, a + .25); D['tisch'].location = (0, -3.6, 0); D['lampe'].location = (1.7, -3.4, 2.45); steh(D['nela'], 0, -1.4, 0, T, 0, 'laecheln', (0, -.5), kopf=(.16, 0, 0), aL=(1.0, -.15), aR=(1.0, -.15)); D['buch'].pose((-.55 * q - .5 * (1 - q), -3.9, 2.75), (-.95, 0, 0), q, .8); D['baecker'].pose(-3.6, 3.2, 0, .3, 0, RUHE); D['schmied'].pose(3.7, 3.4, 0, -.3, 0, RUHE); D['blau'].data.energy = 1000; ges(D, (-3, -10, 5), (0, -2, 4), 600); fk(t, dauer('S21', 'S22'), ((.6, -13.4, 3.9), (0, 0, 4.1)), ((.4, -12.0, 3.9), (0, 0, 4.0)), 54, .02, None, None, .4)
@shot('k', 'S22', 'nela', 'baecker', 'schmied', 'witwe_', 'wirbel_', 'finster')
def s22(D, t, T):
    a = Z('S22~all') - Z('S22'); q = klemm((t - .35) / 1.3); steh(D['nela'], -1.7, -4.2, PI - .25, T, 0, 'neutral', kopf=(-.10, 0, 0)); zahl(D, '312' if t < a + .25 else '0', (0, 2.5, 10.0), 1.25 * (1 if t < a + .25 else plopp(t, a + .25, .25))); W = misch(RUHE, dict(kopf=(-.25, 0, 0), oberarmL=(-.4, -.7, 0), oberarmR=(-.4, .7, 0)), 1)
    for M, x, y, g, v in ((D['baecker'], -1.8, 3.4, .80, 0), (D['schmied'], 3.6, 2.6, .84, .12)): f = ein(q, v, .85 + v); M.pose(x, y, 1.4 * f, -x * .08, 0, W); M.w.scale = (max(.001, g * (1 - f)),) * 3; zeig(M.w, f < .98)
    f = ein(q, .06, .92); D['witwe'].pose(1.0, 7.5, 0, T, .2); D['witwe'].w.scale = (max(.001, .9 * (1 - f)),) * 3; zeig(D['witwe'].w, f < .98)
    def fl(i, r): z = klemm((t - .35 - .7 * r[0]) / 1.5); x, y = ((-1.8, 3.4), (3.6, 2.6), (1.0, 7.0))[i % 3]; return ((x + 1.6 * math.sin(i * 2.1 + t * 2) * (.4 + z), y - 1.2 + 1.2 * math.cos(i * 1.7) * z, 1.5 + 4 * r[1] + 7.5 * z), (t * 3 * r[2] + i, t * 2 * r[3], i), .85 * min(1, z * 8) * (1 - .3 * z))
    D['wirbel'].pose(fl); glut(D, (0, 2, 5), 1500 * q, (1, .78, .35)); D['blau'].data.energy = 900; ges(D, (-3, -11, 6), (0, 2, 4), 900); fk(t, dauer('S22', 'S23'), ((1.0, -13.4, 2.2), (0, 2, 4.9)), ((.7, -12.4, 2.3), (0, 2, 5.6)), 58, .03, None, None, .4)
@shot('k', 'S23', 'knirps', 'tisch', 'lampe', 'finster')
def s23(D, t, T): q = ein(t, .3, .8); D['tisch'].location = (-1.4, -1.0, 0); D['lampe'].location = (-2.4, -1.0, 2.45); knp(D, lerp(.2, 2.05, q), -.6, -.12, T, dict(oberarmL=(-.4, -.2, 0), oberarmR=(-.4, .2, 0), kopf=(.10, 0, .22 * (1 - q) - .1)), gr=.36); ges(D, (3, -9, 5), (1, -1, 2), 560); fk(t, dauer('S23', 'S24'), ((1.2, -10.4, 2.5), (1.0, -1, 2.4)), ((1.5, -8.4, 2.3), (1.6, -1, 2.0)), 50, .02, None, None, .3)
@shot('k', 'S24', 'nela', 'knirps', 'buch_', 'finster')
def s24(D, t, T): hocke(D['nela'], -1.2, -3.6, .35, 1.0, 'ernst' if t < 1.2 else 'schock', kopf=(.16 if t < 1.6 else 0, .1 if t < 1.6 else .45, 0), aL=(1.05, -.2), aR=(1.05, -.2), blick=(0, -.6) if t < 1.6 else (.5, 0)); D['buch'].pose((-.75, -5.9, 2.0 + .05 * math.sin(T * 9)), (-.85, 0, .2), 1, .62); knp(D, 1.75, -3.8, -.55, T, dict(kopf=(-.10, 0, .12 * math.sin(T * 2.5))), gr=.36); D['blau'].data.energy = 900; ges(D, (-2, -10, 5), (0, -4, 2), 700); fk(t, dauer('S24', 'S25'), ((.3, -15.0, 3.0), (.05, -4, 2.5)), ((.2, -13.4, 2.8), (.05, -4, 2.4)), 48, -.02, None, None, .3)
@shot('k', 'S25', 'nela', 'finster')
def s25(D, t, T): steh(D['nela'], 0, -3, 0, T, 0, 'weint', (0, -.4), kopf=(.10, 0, .05), blinz=False); D['blau'].data.energy = 800; ges(D, (-3, -9, 5), (0, -3, 4), 700); fk(t, 1.1, ((.3, -8.6, 3.8), (0, -3, 3.9)), ((.1, -7.2, 3.8), (0, -3, 3.95)), 46, .02, None, None, .3)
@shot('m', 'S26', 'nelak', 'fremd', 'muenze')
def s26(D, t, T):
    a = Z('S26~coin') - Z('S26'); q = ein(t, .3, a); damals(D); hocke(D['nelak'], 1.5, -3.2, -.75, 1.0, 'traurig' if t < a else 'laecheln', kopf=(-.12, 0, 0), aL=(.9, 0), aR=(1.2 * q, 0), blick=(-.4, .5)); hocke(D['fremd'], -1.6, -3.4, .95, .9, 'laecheln', kopf=(.10, 0, 0), aL=(1.35 * q, .05), aR=(.5, .1), blick=(.3, -.3)); D['muenze'].location = (lerp(-.35, .15, q), -4.3, 2.15 + .1 * math.sin(T * 4)); D['muenze'].rotation_euler = (0, 0, T * 2.5); D['muenze'].scale = (.85,) * 3; glut(D, (0, -5.4, 2.3), 130, (1, .8, .4)); ges(D, (-3, -11, 6), (0, -3, 2.5), 1000, (1, .74, .44)); fk(t, dauer('S26', 'S27'), ((.4, -12.4, 3.1), (0, -3, 2.6)), ((.3, -10.6, 2.8), (0, -3, 2.4)), 50, .02, None, None, .3)
@shot('m', 'S27', 'nela', 'kind', 'muenze')
def s27(D, t, T):
    a = Z('S27~coin') - Z('S27'); q = ein(t, .2, a); steh(D['kind'], 1.5, -3.2, -.8, T, 0, 'traurig' if t < a else 'laecheln', (-.3, .3), kopf=(-.08, 0, 0), aR=(1.35 * q, .05), aL=(1.2 * q, -.1)); hocke(D['nela'], -1.5, -3.4, .9, .9, 'laecheln', kopf=(.03, 0, 0), aL=(1.35 * q, .05), aR=(.4, .1), blick=(.3, 0)); D['muenze'].location = (lerp(-.30, .22, q), -4.3, 2.3 + .1 * math.sin(T * 4)); D['muenze'].rotation_euler = (0, 0, T * 2.5); D['muenze'].scale = (.85,) * 3; glut(D, (0, -5.4, 2.4), 130, (1, .8, .4)); ges(D, (-3, -11, 6), (0, -3, 2.5), 1000); fk(t, dauer('S27', 'S28'), ((.3, -12.4, 3.0), (0, -3, 2.7)), ((.2, -10.6, 2.8), (0, -3, 2.5)), 50, -.02, None, None, .3)
@shot('k', 'S28', 'knirps', 'wirbel_', 'finster')
def s28(D, t, T): q = klemm(t / 1.1); knp(D, 0, -3, 0, T, dict(kopf=(-.15, 0, .05), oberarmL=(-.5, -.5, 0), oberarmR=(-.5, .5, 0)), gr=.38); D['wirbel'].pose(lambda i, r: ((1.6 * math.cos(i * 1.3 + t * 4), -3 + 1.2 * math.sin(i * 1.3 + t * 4), .4 + 4.4 * ((r[0] + t * .8) % 1)), (t * 3 + i, i, t * 2), .52 * q) if i < 26 else ((0, 0, -50), (0, 0, 0), 0)); [zeig(z, t < .45) for z in D['knirps'].zettel]; glut(D, (0, -5, 3), 620 * q, (1, .8, .4)); D['blau'].data.energy = 900; ges(D, (-3, -9, 5), (0, -3, 2), 520); fk(t, 1.1, ((.3, -9.2, 2.5), (0, -3, 1.9)), ((.2, -8.0, 2.4), (0, -3, 1.9)), 48, .02, None, None, .3)
@shot('k', 'S29', 'nela', 'knirps', 'lampe', 'stroh', 'finster')
def s29(D, t, T):
    q = ein(t, .15, .8); u = ein(t, .7, 1.2); D['stroh'].location = (0, -4.0, 0); D['lampe'].location = (-3.1, -3.4, .1); hocke(D['nela'], -.55, -3.6, .30, 1.0, 'schock' if t < .75 else 'zu' if u > .9 and t > 1.4 else 'laecheln', kopf=(.10 + .06 * u, .22, .12 * u), aL=(1.05 * u, .55 - .55 * u), aR=(1.0 * u, .1 - .30 * u), blick=(.4, -.4)); knp(D, lerp(3.4, .95, q), lerp(-4.2, -4.35, q), lerp(-1.2, -.75, q), T * (1 if q < 1 else .5), dict(oberarmL=(-1.45 * q, -.25, 0), oberarmR=(-1.45 * q, .25, 0), kopf=(-.05, 0, -.18 * u)), z=.25 * abs(math.sin(t * 14)) * (q < 1), gr=.36); [zeig(z, False) for z in D['knirps'].zettel]; D['blau'].data.energy = 900; ges(D, (-2, -10, 5), (0, -4, 2), 760); fk(t, 3.0, ((.6, -11.0, 2.5), (.1, -4, 2.2)), ((.4, -14.6, 3.6), (0, -3, 3.4)), 48, .02, None, None, .25)
start(2.4)
