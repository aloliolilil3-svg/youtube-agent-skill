"""He Forgets Me Every Night (562), Teil 2: Wer den letzten Schlag macht, vergisst. Kino-Duell, dann Morgenlicht."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.salzwelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
NAHK = ((.45, -5.6, 4.9), (.05, 0, 5.35)); NAHK2 = ((.15, -4.3, 5.1), (0, 0, 5.45)); NAHW = ((.35, -4.0, 2.9), (0, 0, 3.2)); NAHW2 = ((.1, -3.0, 3.05), (0, 0, 3.3))
def kn(D, watt=300, s=1, c=(1, .86, .70)): ges(D, (-2.6 * s, -5.2, 6.8), (0, 0, 5.3), watt, c)
def wn(D, watt=150, s=1, c=(1, .86, .70)): ges(D, (-2.0 * s, -4.2, 4.6), (0, 0, 3.2), watt, c)
def kniet(D, x, y, d, au, blick=(0, 0), kopf=(.05, 0, 0), w=-.5, **k): Kampf(D['korr'], [(0, {**dict(x=x, y=y, dreh=d, hoch=-1.55, bL=-1.45, bR=-1.45, rumpf=(.18, 0, 0), kopf=kopf, aR=(1.0, .25), aL=(.6, .15), w=w), **k})]).stell(0); D['korr'].gesichtsbild(au, blick, 0)
# ------------------------------------------------ Klaue gegen Harpune, Wren dahinter
@shot('k', 0.0, 'korr', 'wren', 'koenig')
def s01(D, t, T):
    q = .04 * math.sin(T * 43); W = {**SCHLAG, 'brust': (.55, -.10, 0), 'oberarmR': (-1.55 + .3 * math.exp(-6 * t), .10, 0), 'kiefer': (.75, 0, 0)}; riese(D, 5.6, .5, T, W, -HP, 0, 2000); fg(D['korr'], 0, [(0, dict(x=-2.2 - .25 * klemm(t / .8) + q, y=-.4, dreh=HP, rumpf=(-.10, .1, 0), kopf=(-.25, -.2, 0), aR=(2.05, .1), aL=(2.0, .1), w=.55, bL=.7, bR=-.8, hoch=-.40))], 'schrei', (0, -.3)); steh(D['wren'], -4.6, .3, HP - .5, T, 1, 'angst', (.1, -.4), aL=(.9, .2), aR=(.8, .3), kopf=(-.1, 0, 0)); lampe(D, 180)
    X = [(0.0, (-.4, -.9, 6.6), 1.7)]; D['stern'].pose(t, X); D['funken'].pose(t, X, 1.6); D['krone'].pose(t, [(0.0, (-2.2, 0, 0), 1.2)]); gewitter(D, t, [.0, .55], 5); ges(D, (-5, -11, 8), (-1, 0, 5.4), 2600); fk(t, 1.0, ((-1.4, -15.0, 1.1), (-.7, 0, 5.4)), ((-1.8, -13.0, 1.4), (-1.1, 0, 5.4)), 54, .04, None, None, 1, 0, .20 * math.exp(-7 * t) + .02, 0)
@shot('k', Z('S01') - .14, 'korr')
def s02(D, t, T): fg(D['korr'], t, [(0, dict(x=0, y=0, dreh=.5, rumpf=(.1, .3, 0), kopf=(-.05, -.9, 0), aR=(2.0, .2), aL=(1.9, .1), w=.5)), (.25, dict(kopf=(.12, -.35, .05)), 'aus')], 'schrei', (.0, .3)); kn(D, 300); fk(t, 1.0, ((.7, -5.4, 4.7), (.1, 0, 5.2)), ((.4, -4.5, 4.9), (.05, 0, 5.3)), 44, -.05, None, None, 1, 0, .03, 0)
@shot('k', Z('S02') - .10, 'wren')
def s03(D, t, T): steh(D['wren'], 0, 0, .05, T, 1, 'schrei', (0, -.2), kopf=(-.12, .15 * math.sin(t * 5), 0), rumpf=(.18, 0, 0), aL=(1.1, .3), aR=(.5, .4), blinz=False); lampe(D, 110); wn(D, 160); fk(t, 1.4, ((.5, -4.4, 2.6), (.1, 0, 3.1)), ((.2, -3.3, 2.8), (.05, 0, 3.25)), 44, .04, None, None, 1, 0, .02, 0)
# ------------------------------------------------ Kampf (5 Sekunden)
K0 = Z('S02.ende') + .08; T1 = K0 + .72; T2 = K0 + 1.62; T3 = K0 + 1.92; T4 = K0 + 2.25; T5 = K0 + 3.42
print('KAMPF', [round(x, 2) for x in (K0, T1, T2, T3, T4, T5)]) if '--schnitte' in sys.argv else None
@shot('k', K0, 'korr', 'wren', 'koenig', 'br_')
def k01(D, t, T):  # Korr reißt Wren aus dem Einschlag
    z = T1 - K0; u = t - z; W = misch(HOLT, SCHLAG, kurve(klemm(t / z), 'hieb')); M = riese(D, 0, 7.4, T, W, .0, 0, 1900); q = sanft(t / (z + .15)); lauf(D['korr'], 2.2 - 4.8 * q, -3.4 - 1.6 * q, -.75, T, 12, .9, 'zu_wut', arme=(1.0, .4), rumpf=.3); lauf(D['wren'], .4 - 5.0 * q, -4.9 - 1.6 * q, -.75, T, 14, .9, 'schrei', arme=(1.2, 1.0), rumpf=.35); lampe(D, 190)
    p = (-1.6, -1.2, 0); X = [(z, (p[0], p[1] - .5, .6), 1.6)]; D['stern'].pose(t, X); D['funken'].pose(t, X, 1.6); D['krone'].pose(t, [(z, p, 2.2)]); D['br'].pose(p, u, 1.4, 0) if u > 0 else D['br'].pose((0, 0, -30), -1); ges(D, (5, -14, 9), (0, 0, 6), 3000); fk(t, 1.3, ((1.4, -18.0, 1.0), (.0, 0, 6.0)), ((.2, -17.0, 1.2), (-.6, 0, 5.4)), 58, -.04, None, None, 1, 0, .34 * math.exp(-7 * u) if u >= 0 else .015)
@shot('k', K0 + 1.18, 'korr', 'koenig')
def k02(D, t, T):  # drei Hiebe, diesmal von der anderen Seite
    v = K0 + 1.18; L = [(T2 - v, 'quer', 0.0), (T3 - v, 'rueck', .6), (T4 - v, 'oben', 1.2)]; H = einmal(D, 'k02H', lambda: angriff(D['korr'], L, 3.4, -.6, -HP, (-1, 0))); i = min(2, sum(t > z - .12 for z, _, _ in L)); a = math.sin(PI * klemm((t - (L[i][0] - .30)) / .36)); W = misch(LEHN, SCHLAG, .55 + .35 * a); q = (-1) ** i; W = {**W, 'brust': (W['brust'][0], -.35 * q, 0), 'oberarmL': (-1.0 - .5 * (q > 0) * a, -.1, 0), 'oberarmR': (-1.0 - .5 * (q < 0) * a, .1, 0)}; riese(D, -6.6, .4, T, W, HP, 0, 1700); H.stell(t); D['korr'].gesichtsbild('schrei' if i % 2 else 'zu_wut', (0, -.1), 0)
    X = einmal(D, 'k02X', lambda: treffer(H, L, .75)); D['stern'].pose(t, X, 1.2); D['funken'].pose(t, X, 1.4); D['spur'].pose(t, H.klinge()); D['krone'].pose(t, [(z, (2.4 - s, -.6, 0), .7) for z, _, s in L]); ges(D, (3, -11, 8), (0, 0, 5), 2300); fk(t, 1.4, ((1.6, -15.6, .9), (-.3, 0, 5.0)), ((-.6, -15.0, 1.3), (-1.0, 0, 5.2)), 56, .05, None, None, 1, 0, ruck(t, X, .16))
@shot('k', T4 + .30, 'korr', 'koenig')
def k03(D, t, T):  # Sprung über die Faust, Stich in die Schulter
    z = T5 - (T4 + .30); u = t - z; K = Kampf(D['korr'], [(0, dict(x=6.6, y=-.6, dreh=-HP, hoch=-.7, bL=1.1, bR=-.7, rumpf=(.6, 0, 0), aR=(-.6, .3), aL=(-.5, .4), w=1.0)), (.10, {}), (z - .16, dict(x=3.2, hoch=8.4, rumpf=(-.35, -.4, 0), kopf=(.1, .3, 0), aR=(2.7, .2), aL=(1.4, .4), w=0, bL=.7, bR=-.9), 'aus'), (z, dict(x=1.7, hoch=7.6, rumpf=(.5, .5, 0), kopf=(-.2, -.3, 0), aR=(1.2, -.05), w=1.2), 'hieb'), (z + .08, {}, 'halt'), (z + 1, dict(hoch=7.2), 'sanft')]); K.stell(t); D['korr'].gesichtsbild('schrei', (0, 0), 0); W = misch(SCHLAG, SCHREI, klemm((t - z + .1) / .22)); riese(D, -4.0 - .4 * klemm(u / .1), 0, T, W, HP, 0, 2200 + 2600 * klemm(u / .1)); p = K.klinge()(z)[1]; X = [(z, p, 1.8)]; D['stern'].pose(t, X); D['funken'].pose(t, X, 1.7); D['krone'].pose(t, [(.10, (6.4, -.6, 0), 1.2)]); D['er2'].strom(u, p, (p[0] + 3.5, p[1] - 2, p[2] + 4), 1.0, 700) if u > 0 else None
    ges(D, (6, -13, 8), (0, 0, 8), 3200); gewitter(D, t, [z], 5); fk(t, 1.6, ((2.4, -19.5, 1.6), (.8, 0, 7.0)), ((1.2, -17.5, 3.4), (-.4, 0, 9.0)), 58, .05, None, None, 1, 0, .30 * math.exp(-6 * u) + .02 if u >= 0 else 0)
@shot('k', T5 + .62, 'koenig', 'br_')
def k04(D, t, T):  # er geht in die Knie
    q = sanft(t / .75); riese(D, 0, 0, T, misch(SCHREI, {**BEUGEN, 'kopf': (-.45, 0, .1), 'beinL': (-1.35, 0, 0), 'beinR': (-1.35, 0, 0), 'wadeL': (1.5, 0, 0), 'wadeR': (1.5, 0, 0)}, q), 0, -2.6 * q, 2600); u = t - .62; D['br'].pose((0, -2, 0), u, .9, 0) if u > 0 else D['br'].pose((0, 0, -30), -1); D['krone'].pose(t, [(.62, (0, -2, 0), 1.8)]); ges(D, (-5, -14, 9), (0, -2, 9), 2300); fk(t, 1.2, ((-1.4, -17.5, 1.3), (0, -2, 9.0)), ((-.9, -16.4, 1.3), (0, -3, 6.8)), 54, -.04, None, None, 1, 0, .16 * math.exp(-7 * u) if u >= 0 else .02)
# ------------------------------------------------ Die Erinnerung
KNIE = {**BEUGEN, 'kopf': (-.50, 0, .1), 'hals': (-.2, 0, 0), 'beinL': (-1.35, 0, 0), 'beinR': (-1.35, 0, 0), 'wadeL': (1.5, 0, 0), 'wadeR': (1.5, 0, 0)}
def gross(D, t, T, nr, x=0, y=0, **k): return riese(D, x, y, T, {**KNIE, **spricht(T, nr), **k}, 0, -2.6, 1300)
@shot('k', Z('S03') - .16, 'koenig')
def s05(D, t, T): gross(D, t, T, 'S03'); ges(D, (-5, -17, 9), (0, -7, 7), 1500); fk(t, 1.6, ((1.6, -19.0, 5.0), (0, -6, 6.8)), ((.8, -16.0, 5.6), (0, -6, 7.0)), 44, .03)
@shot('d', Z('S03~you') - .16, 'korr', 'wren')
def s05b(D, t, T): q = math.sin(T * 7); hocke(D['korr'], -1.3, .2, .45, 0, 'laecheln', kopf=(.16 + .03 * q, .1, .05), aR=(.3, .2), aL=(1.0, .35)); D['korr'].gesichtsbild('laecheln', (.1, .1), 0); zeig(D['korr'].waffe, False); steh(D['wren'], 1.35, -.3, -.45, T, 1, 'laecheln', (-.1, -.2), kopf=(-.16 + .03 * q, 0, .08 * q), aL=(1.9 + .2 * q, .5), aR=(1.8 - .2 * q, .5)); D['er2'].schwarm(T, (0, -.6, 4.4), 3.0, 260); lampe(D, 120); ges(D, (-3, -8, 6), (0, 0, 4), 900, (1, .74, .46)); fk(t, 1.5, ((.7, -10.4, 2.8), (0, 0, 4.0)), ((.3, -9.0, 3.0), (0, 0, 4.0)), 48, .04)
@shot('k', Z('S03~do') - .10, 'koenig', 'korr')
def s05c(D, t, T): steh(D['korr'], -2.4, -13.6, PI - .25, T, 0, 'traurig', aR=(.6, .2), kopf=(-.12, 0, 0)); gross(D, t, T, 'S03', .8, -1.5, oberarmL=(-1.5, -.1, 0), unterarmL=(-.5, 0, 0), fingerL=(.3, 0, 0)); p = D['koenig'].ort('handL'); D['er2'].schwarm(T, (p[0], p[1], p[2] + 1.6), 1.3, 700); ges(D, (4, -19, 8), (.5, -6, 7), 2300); fk(t, 1.8, ((.5, -22.5, 1.8), (.3, -6, 5.6)), ((.4, -21.0, 2.0), (.3, -6, 5.8)), 52, -.03)
@shot('k', Z('S04') - .55, 'korr')
def s06(D, t, T): q = sanft(t / .9); steh(D['korr'], 0, 0, .1, T, 0, 'traurig', (0, -.1), kopf=(.02 + .10 * q, 0, .06 * q), aR=(1.0 - .7 * q, .2), aL=(.2, .1), blinz=False); D['er2'].schwarm(T, (0, -.4, 6.4), 2.4, 170); kn(D, 250); fk(t, 1.9, *[NAHK, NAHK2], 42, .03)
@shot('k', Z('S05') - .14, 'koenig')
def s07(D, t, T): gross(D, t, T, 'S05', kopf=(-.45, .05, -.12)); ges(D, (5, -17, 9), (0, -7, 7), 1500); fk(t, 1.7, ((-1.2, -17.0, 5.0), (0, -6, 6.9)), ((-.5, -14.4, 5.8), (0, -6, 7.1)), 42, -.04)
@shot('k', Z('S06') - .72, 'korr')
def s08(D, t, T): q = sanft((t - .1) / .7); steh(D['korr'], 0, 0, .5, T, 0, 'schock' if t < .5 else 'weint', (.1 * q, .3 * q), kopf=(.10 * q, -.9 + .5 * q, .05), aR=(.3, .15), blinz=False); kn(D, 260); fk(t, 1.6, ((.7, -5.4, 4.8), (.05, 0, 5.3)), ((.25, -4.2, 5.0), (0, 0, 5.45)), 42, -.03)
@shot('k', Z('S07') - .14, 'wren')
def s09(D, t, T): steh(D['wren'], 0, 0, -.05, T, 1, 'weint_redet', (0, -.4), kopf=(-.15 + .08 * math.sin(t * 6), 0, .05), rumpf=(.15, 0, 0), aL=(1.0, .2), aR=(.7, .5), blinz=False); lampe(D, 100); wn(D, 155); fk(t, 1.7, *[NAHW, NAHW2], 44, .04, None, None, 1, 0, .015, 0)
@shot('k', Z('S08') - .18, 'korr', 'koenig')
def s10(D, t, T): steh(D['korr'], 0, -14, .25, T, 0, 'weint', (.1, .3), kopf=(.16, -.1, .06), aR=(.35, .15), blinz=False); gross(D, t, T, 'S01', .6, 2.0); ges(D, (-2.8, -19.2, 6.8), (0, -14, 5.3), 300); fk(t, 2.0, ((.9, -20.6, 4.4), (.15, -14, 5.3)), ((.6, -19.2, 4.6), (.1, -14, 5.4)), 44, .03)
@shot('k', Z('S09') - .16, 'wren')
def s11(D, t, T): steh(D['wren'], 0, 0, .05, T, 1, 'weint' if t < 1.2 else 'laecheln', (0, -.35), kopf=(-.16, 0, .08), aL=(.7, .1), blinz=True); lampe(D, 95); wn(D, 145); fk(t, 2.2, ((.3, -3.7, 2.9), (0, 0, 3.22)), ((.05, -2.7, 3.1), (0, 0, 3.35)), 42, .02)
@shot('k', Z('S09~always') - .16, 'wren', 'korr')
def s11b(D, t, T): kniet(D, -1.75, .2, .85, 'weint', (.1, 0), (.02, .1, 0)); steh(D['wren'], 1.05, -.2, -.75, T, 1, 'laecheln', (-.2, 0), kopf=(.02, 0, .08), aL=(.4, .2), aR=(1.35, -.05)); lampe(D, 190); ges(D, (3, -7, 6), (0, 0, 3.6), 620); fk(t, 1.5, ((.3, -8.0, 2.8), (-.2, 0, 3.4)), ((.15, -6.8, 3.0), (-.25, 0, 3.5)), 46, -.02)
@shot('k', Z('S10') - .16, 'koenig')
def s12(D, t, T): gross(D, t, T, 'S10'); ges(D, (-5, -17, 9), (0, -7, 7), 1500); fk(t, 1.3, ((1.0, -16.8, 4.8), (0, -6, 6.9)), ((.5, -15.0, 5.2), (0, -6, 7.0)), 42, .05)
@shot('k', Z('S10~stay') - .10, 'koenig', 'korr', 'wren')
def s12b(D, t, T): q = sanft(t / 1.8); steh(D['korr'], -2.0, -13.8, PI - .15, T, 0, 'traurig', aR=(.7 - .4 * q, .2), kopf=(.05, 0, 0)); steh(D['wren'], 1.8, -14.2, PI + .2, T, 1, 'angst', aL=(.6, .2), kopf=(-.2, 0, 0)); lampe(D, 170); gross(D, t, T, 'S10', .4, -1.0 - 1.0 * q, oberarmL=(-1.3 - .25 * q, .0, 0), oberarmR=(-1.3 - .25 * q, .0, 0), unterarmL=(-.3, 0, 0), unterarmR=(-.3, 0, 0)); D['er2'].schwarm(T, (.2, -10.0, 5.0), 3.0, 500); ges(D, (4, -20, 8), (.5, -6, 7), 2300); fk(t, 2.0, ((.2, -23.0, 1.5), (.1, -6, 5.4)), ((.1, -21.2, 1.6), (.1, -6, 5.8)), 54, .02)
# ------------------------------------------------ Er kann nicht. Sie schon.
@shot('k', Z('S11') - .65, 'korr')
def s13(D, t, T): q = sanft((t - .5) / 1.2); fg(D['korr'], 0, [(0, dict(x=0, y=0, dreh=.1, rumpf=(.05, -.2 * q, 0), kopf=(.12 - .05 * q, .1 * q, .06), aR=(.4 + 1.6 * q, .2), aL=(.2 + .7 * q, .1), w=.4 + .2 * q))], 'weint', (0, .1), 0); kn(D, 270); fk(t, 2.3, *[NAHK, NAHK2], 42, .03)
@shot('k', Z('S12') - .24, 'wren', 'korr')
def s14(D, t, T):
    q = klemm(t / .30); g = t > .62; steh(D['korr'], -1.7, .3, .75, T, 0, 'schock', (.2, .4), kopf=(.30, 0, 0), aR=(.6, .3), aL=(.8, .3), blinz=False); zeig(D['korr'].waffe, not g); D['korr'].waffe.rotation_euler = (.5, 0, 0); W_ = D['wren']; steh(W_, 1.7 - .3 * q, -.9, -.2, T, 1, 'wut' if t < .62 else 'schrei', (0, 0), kopf=(-.05, 0, 0), rumpf=(.15, .2 * q, 0), aR=(.5 + .8 * q, .2), aL=(.4, .3), blinz=False); zeig(W_.waffe, g); W_.waffe.rotation_euler = (.9, 0, 0); lampe(D, 180); ges(D, (3, -8, 6), (0, 0, 4), 850); fk(t, 1.4, ((.5, -9.4, 2.0), (.1, 0, 3.9)), ((.7, -7.2, 2.2), (.5, 0, 3.6)), 48, .05, None, None, 1, 0, .02, 0)
W0 = Z('S12.ende') + .04; W1 = W0 + .62; W2 = W0 + 1.18
@shot('k', W0, 'wren', 'koenig')
def w01(D, t, T): lauf(D['wren'], 5.6 - 6.0 * t, -.8, -HP, T, 15, 1.0, 'schrei', arme=(1.3, 1.1), rumpf=.35); W_ = D['wren']; zeig(W_.waffe, True); W_.waffe.rotation_euler = (1.35, 0, 0); zeig(W_.lat, False); riese(D, -7.6, 0, T, {**KNIE, 'kiefer': (.75, 0, 0), 'oberarmL': (-1.6, -.4, 0), 'oberarmR': (-1.6, .4, 0)}, HP, -2.6, 2400); D['krone'].pose(t % .24, [(0, (6.0 - 6.0 * (t - t % .24), -.8, 0), .45)]); ges(D, (5, -11, 7), (0, 0, 4), 2300); fk(t, .7, ((4.2, -14.0, .9), (1.6, 0, 3.8)), ((1.0, -14.0, 1.0), (-1.6, 0, 4.2)), 52, .05, None, None, 1, 0, .03, 0)
@shot('k', W1, 'wren', 'koenig')
def w02(D, t, T):
    z = W2 - W1; u = t - z; K = Kampf(D['wren'], [(0, dict(x=3.4, y=-.6, dreh=-HP, hoch=.0, bL=.9, bR=-.8, rumpf=(-.2, -.3, 0), aR=(2.4, .2), aL=(1.8, .3), w=.2)), (z - .14, dict(x=1.0, hoch=6.4, rumpf=(-.4, -.4, 0)), 'aus'), (z, dict(x=.2, hoch=6.0, rumpf=(.5, .4, 0), kopf=(-.3, 0, 0), aR=(1.4, 0), aL=(1.3, .1), w=1.4), 'hieb'), (z + .08, {}, 'halt'), (z + 1, {}, 'sanft')]); K.stell(t); D['wren'].gesichtsbild('schrei', (0, 0), 0); zeig(D['wren'].waffe, True); zeig(D['wren'].lat, False); W = {**KNIE, 'brust': (.10 - .4 * klemm(u / .15), 0, 0), 'bauch': (.1, 0, 0), 'kiefer': (.8, 0, 0), 'oberarmL': (.3, -.9, 0), 'oberarmR': (.3, .9, 0)}; riese(D, -5.4, 0, T, W, HP, -2.6, 2200 + 6000 * klemm(u / .12)); p = K.klinge()(z)[1]; X = [(z, p, 2.2)]; D['stern'].pose(t, X); D['funken'].pose(t, X, 1.9); gewitter(D, t, [z, z + .25], 8)
    ges(D, (5, -12, 8), (-1, 0, 7), 3000); fk(t, 1.1, ((1.8, -16.0, 1.6), (-.6, 0, 5.6)), ((.6, -13.6, 4.0), (-1.2, 0, 7.0)), 52, -.05, None, None, 1, 0, .34 * math.exp(-6 * u) + .03 if u >= 0 else 0)
@shot('k', W2 + .42, 'koenig', 'wren', 'br_')
def w03(D, t, T):  # er zerspringt, tausend Lichter
    z = .34; u = t - z; riese(D, 0, 4, T, {**SCHREI, 'kopf': (-.4, 0, 0)}, 0, -2.6, 9000 * klemm(t / z)); zerfall(D, D['koenig'], u, (0, 3, 6.5), 2.4); D['kl'].data.energy = 9000 * (klemm(t / z) if u < 0 else math.exp(-3 * u)); q = klemm(u / .8); kipp = 1.4 * q; steh(D['wren'], .9, -5.5 - 2.0 * q, PI, T, 1, 'schock', rumpf=(-.2, 0, 0), aL=(.9, .7), aR=(.9, .7)); zeig(D['wren'].lat, False); D['er2'].schwarm(T * 1.6, (0, 0, 7.5), 2.0 + 5.0 * klemm(u), 1400) if u > 0 else None; D['er'].schwarm(T, (0, -1, 6), 1.0 + 6.0 * klemm(u), 500) if u > 0 else None; X = [(z, (0, 0, 7.5), 2.0)]; D['stern'].pose(t, X); D['krone'].pose(t, [(z, (0, 0, 0), 2.4)]); gewitter(D, t, [z], 9); ges(D, (-5, -16, 8), (0, 0, 6), 2200); fk(t, 1.2, ((.4, -20.0, 1.4), (0, 0, 6.6)), ((.2, -21.0, 1.6), (0, 0, 6.8)), 56, .02, None, None, 1, 0, .36 * math.exp(-5 * u) if u >= 0 else .05)
@shot('k', W2 + 1.40, 'korr')
def w04(D, t, T): q = sanft(t / .9); steh(D['korr'], 0, 0, 0, T, 0, 'schock' if t < .75 else 'weint', (0, -.3 * q), kopf=(-.12 * q, 0, 0), aR=(.3, .2), aL=(.3, .2), blinz=False); zeig(D['korr'].waffe, False); D['er2'].strom(t, (2.2, -3.0, 9.0), (0, -.6, 6.0), 1.0, 420); D['er'].strom(t - .15, (-2.4, -2.6, 8.4), (0, -.6, 5.8), .9, 300); kn(D, 230); fk(t, 1.5, ((.3, -5.2, 4.9), (0, 0, 5.4)), ((.05, -3.5, 5.3), (0, 0, 5.5)), 42, .03)
# ------------------------------------------------ Morgen
WARM = (1, .80, .58)
@shot('d', Z('S13') - .16, 'korr', 'wren')
def s16(D, t, T): x = -6.4 + 4.4 * sanft(t / 1.5); lauf(D['korr'], x, .4, HP - .15, T, 10, .8 * klemm(1.7 - t), 'schrei', arme=(1.1, .9), rumpf=.15); zeig(D['korr'].waffe, False); steh(D['wren'], 2.3, 0, .3, T, 1, 'neutral', (0, 0), kopf=(.05, .2, 0)); zeig(D['wren'].lat, False); D['er'].schwarm(T, (0, 1, 6.0), 3.4, 120); ges(D, (-3, -9, 7), (0, 0, 4), 1300, WARM); fk(t, 1.7, ((-1.2, -13.5, 1.5), (-1.4, 0, 3.9)), ((.2, -11.2, 2.0), (.1, 0, 3.9)), 50, .02)
@shot('d', Z('S13~everything') - .72, 'korr')
def s17(D, t, T): steh(D['korr'], 0, 0, .15, T, 0, 'weint_redet', (.1, .3), kopf=(.10, 0, .05 * math.sin(t * 3)), aL=(1.2, .2), aR=(1.2, .2), blinz=False); zeig(D['korr'].waffe, False); kn(D, 290, 1, WARM); fk(t, 1.9, *[NAHK, NAHK2], 42, -.02)
@shot('d', Z('S14') - .95, 'wren')
def s18(D, t, T): q = sanft((t - .2) / .7); steh(D['wren'], 0, 0, -.35 + .3 * q, T, 1, 'neutral', (.3 - .3 * q, -.2 * q), kopf=(-.12 * q, .3 - .3 * q, .10 * q), aL=(.1, .1), aR=(.1, .1)); zeig(D['wren'].lat, False); wn(D, 150, 1, WARM); fk(t, 2.2, ((.4, -4.2, 3.0), (0, 0, 3.2)), ((.05, -2.8, 3.15), (0, 0, 3.35)), 42, .02)
@shot('d', Z('S14.ende') + .16, 'korr')
def s19(D, t, T): q = sanft((t - .15) / .8); steh(D['korr'], 0, 0, .05, T, 0, 'schock' if t < .45 else 'weint', (0, .3), kopf=(.05 + .22 * q, 0, .08 * q), aL=(.9 - .7 * q, .2), aR=(.9 - .7 * q, .2), blinz=False); zeig(D['korr'].waffe, False); kn(D, 270, 1, WARM); fk(t, 1.3, ((.3, -4.7, 5.0), (0, 0, 5.4)), ((.1, -3.9, 5.1), (0, 0, 5.4)), 40, .03)
@shot('d', Z('S15') - .22, 'korr', 'wren')
def s20(D, t, T): kniet(D, -1.75, .2, .85, 'weint' if t < .7 else 'laecheln', (.1, 0), (.02, .1, .05), aR=(.4, .15), aL=(.9, -.05)); zeig(D['korr'].waffe, False); steh(D['wren'], 1.15, -.2, -.75, T, 1, 'neutral', (-.2, 0), kopf=(.02, 0, .10), aL=(.1, .1), aR=(.1, .1)); zeig(D['wren'].lat, False); ges(D, (3, -7, 6), (0, 0, 3.6), 700, WARM); fk(t, 1.5, ((.3, -8.6, 2.6), (-.2, 0, 3.4)), ((.2, -7.4, 2.8), (-.2, 0, 3.5)), 46, -.02)
@shot('d', Z('S15~tell') - .30, 'korr', 'wren')
def s21(D, t, T): kniet(D, -1.55, -.2, 1.0, 'laecheln', (.1, 0), (.12, .1, .05), aR=(.3, .15), aL=(1.35 - .05 * math.sin(t * 4), -.18)); zeig(D['korr'].waffe, False); W_ = D['wren']; steh(W_, 1.0, -.3, -.30, T, 1, 'neutral' if t < 1.1 else 'laecheln', (-.2, .5 - .5 * klemm(t - .6)), kopf=(.22 - .2 * klemm(t - .6), 0, 0), aL=(.1, .1), aR=(.1, .15)); zeig(W_.lat, False); zeig(W_.zet, True); ges(D, (2.6, -6, 5), (.4, 0, 3.0), 460, WARM); fk(t, 2.2, ((.9, -5.6, 2.6), (.35, 0, 2.9)), ((.6, -4.7, 2.8), (.35, 0, 3.0)), 44, .03)
# ------------------------------------------------ Letzter Satz wie eine Regel
@shot('d', Z('S16') - .24, 'korr', 'wren')
def s22(D, t, T): lauf(D['korr'], -1.15, -6.0 + 1.1 * t, PI, T, 5.2, .38, 'laecheln', arme=(.35, .2)); D['korr'].waffe.rotation_euler = (-.9, 0, 0); W_ = D['wren']; lauf(W_, 1.35, -6.0 + 1.1 * t, PI, T, 6.6, .42, 'laecheln', arme=(.4, .5)); lampe(D, 190); zeig(W_.zet, True); D['er'].schwarm(T, (-2, 6, 7), 4.5, 120); ges(D, (4, -16, 8), (0, -6, 4), 900, WARM); fk(t, 2.6, ((.6, -16.5, 1.6), (-1.0, 4, 6.0)), ((.4, -16.2, 2.2), (-1.6, 6, 7.2)), 52, .02)
@shot('d', Z('S16~one') - .16, 'korr', 'wren')
def s23(D, t, T): steh(D['korr'], -1.15, .3, .28, T, 0, 'laecheln', (.15, .5), kopf=(.24, -.12, .06), aR=(.2, .1), aL=(.25, .1)); zeig(D['korr'].waffe, False); W_ = D['wren']; steh(W_, 1.35, -.6, -.28, T, 1, 'laecheln', (-.1, -.3), kopf=(-.12, .1, .08), aL=(.7, .1), aR=(.5, .12)); lampe(D, 110); zeig(W_.zet, True); D['er'].schwarm(T, (0, 1.5, 6), 3.2, 90); ges(D, (-3, -8, 6), (0, 0, 4), 850, WARM); fk(t, 3.6, ((.5, -10.2, 2.6), (.1, 0, 3.9)), ((.2, -7.6, 3.2), (.05, 0, 4.0)), 46, -.02)
start(1.9)
