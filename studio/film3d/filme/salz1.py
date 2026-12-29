"""He Forgets Me Every Night (562), Teil 1: Jedes Monster kostet eine Erinnerung. Kino-Duell an der Salzküste."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.salzwelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
NAHK = ((.45, -5.6, 4.9), (.05, 0, 5.35)); NAHK2 = ((.15, -4.3, 5.1), (0, 0, 5.45)); NAHW = ((.35, -4.0, 2.9), (0, 0, 3.2)); NAHW2 = ((.1, -3.0, 3.05), (0, 0, 3.3))
def kn(D, watt=300, s=1): ges(D, (-2.6 * s, -5.2, 6.8), (0, 0, 5.3), watt)   # Licht für Korrs Gesicht
def wn(D, watt=150, s=1): ges(D, (-2.0 * s, -4.2, 4.6), (0, 0, 3.2), watt)   # Licht für Wrens Gesicht
STICH = dict(x=-3.0, y=0, dreh=HP, rumpf=(.32, .45, 0), kopf=(-.2, -.30, 0), aR=(1.45, -.05), aL=(1.1, .25), w=1.04, bL=.85, bR=-.75, hoch=-.42)
# ------------------------------------------------ Die Regel
@shot('k', 0.0, 'korr', 'hund', 'br_')
def s01(D, t, T):
    z = .42; K = fg(D['korr'], t, [(0, STICH), (.12, dict(x=-2.8), 'halt'), (z, dict(rumpf=(.42, .55, 0)), 'sanft'), (z + .5, dict(rumpf=(.05, .1, 0), aR=(.9, .1), aL=(.2, .2), w=.4, bL=.3, bR=-.3, hoch=-.1, kopf=(.1, -.5, 0)), 'sanft')], 'schrei' if t < z else 'schock' if t < z + .55 else 'angst')
    D['hund'].pose(2.0 + .5 * klemm(t / .4), 0, .15, -HP, -.10, misch(SCHREI, {'kopf': (-.45, 0, 0), 'oberarmL': (-1.2, -.7, 0), 'oberarmR': (-1.3, .6, 0)}, 1)); zerfall(D, D['hund'], t - z, (2.2, 0, 3.6), 1.0); D['kl'].location = (1.2, -2.0, 4.2); D['kl'].data.energy = 520 * klemm(1.4 - t)
    X = [(0.0, (1.5, -.6, 4.4), 1.1), (z, (2.0, -.4, 4.0), .8)]; D['stern'].pose(t, X); D['funken'].pose(t, X, 1.1); D['krone'].pose(t, [(0.0, (-1.4, 0, 0), .7)]); D['er'].strom(t - z - .15, (-2.6, -.4, 5.8), (1.5, -1.5, 9.5), 1.1, 420); ges(D, (-1, -8, 7), (-1, 0, 4), 1100); b = .10 * math.exp(-9 * t) + .08 * math.exp(-9 * max(0, t - z)) * (t >= z); fk(t, 2.0, ((.2, -14.4, 1.2), (-.5, 0, 4.1)), ((-.6, -12.6, 1.8), (-.9, 0, 4.7)), 54, .03, None, None, 1, 0, b)
@shot('k', Z('S01~takes') - .12, 'korr')
def s01b(D, t, T): steh(D['korr'], 0, 0, .1, T, 0, 'schock' if t < .9 else 'traurig', (.1, .3 - .3 * klemm(t)), kopf=(-.06 + .16 * klemm(t / 1.2), 0, .05), aR=(.5, .15), blinz=False); D['er'].strom(t, (0, -.8, 6.1), (1.9, -1.8, 9.6), 1.2, 330); kn(D, 260); fk(t, 1.5, *[NAHK, NAHK2], 42, .03)
# ------------------------------------------------ 999
@shot('k', Z('S02') - .12, 'korr')
def s02(D, t, T): lauf(D['korr'], 0, 2.0 - 1.7 * t, 0, T, 5.2, .45, 'ernst', arme=(.1, .35)); ges(D, (-4, -9, 8), (0, 1, 4), 1100); fk(t, 1.4, ((1.6, -11.5, .9), (0, 1, 4.6)), ((1.3, -10.4, 1.0), (0, 0, 4.6)), 50, -.03)
@shot('k', Z('S02~nine') - .10, 'korr')
def s02b(D, t, T): steh(D['korr'], 0, 0, .15, T, 0, 'neutral'); ges(D, (-2.8, -5, 5.5), (0, 0, 3.6), 420); q = sanft(t / 1.6); fk(t, 1.7, ((1.2, -4.2, 2.6), (.15, -.4, 3.2)), ((-.4, -3.7, 3.7), (-.05, -.4, 3.75)), 40, .05 - .08 * q)
# ------------------------------------------------ Der Erzähler wird unterbrochen
@shot('k', Z('S03') - .12, 'korr')
def s03(D, t, T): steh(D['korr'], 0, 0, -.1, T, 0, 'neutral' if t < 1.1 else 'angst', (.0, .05), kopf=(.05, .12 * math.sin(t * 1.3), 0)); kn(D, 270, -1); fk(t, 2.0, ((-.9, -6.4, 4.7), (0, 0, 5.2)), ((-.35, -4.4, 5.1), (0, 0, 5.45)), 42, -.03)
RUF = Z('S03.ende') - .04
@shot('k', RUF, 'korr', 'hund2')
def s04(D, t, T):
    steh(D['korr'], 2.0, -1.0, .15, T, 0, 'neutral' if t < .7 else 'schock', (-.5 * klemm(t * 2 - 1), 0), kopf=(.05, -.45 * klemm((t - .7) / .3), 0)); q = klemm(t / 1.5); D['hund2'].pose(-2.3 + .5 * q, 7.0 - 4.4 * q, .9 * max(0, math.sin(T * 9)) * q, .28, 0, misch(misch(VIER, {'kiefer': (.7, 0, 0)}, 1), SCHREI, sanft((t - .85) / .4))); D['kl'].location = (-2.0, 3.5 - 3 * q, 4); D['kl'].data.energy = 520; ges(D, (3, -8, 7), (1, -1, 5), 700); fk(t, 1.6, ((.6, -13.6, 2.2), (.1, 1, 4.0)), ((.2, -11.6, 2.4), (.0, 1, 4.3)), 52, .03, None, None, 1, 0, .015 + .03 * q, 0)
@shot('k', Z('S04') - .12, 'wren')
def s05(D, t, T): steh(D['wren'], 0, 0, .1, T, 1, 'schrei', (0, 0), kopf=(-.08, 0, .05), rumpf=(.2, 0, 0), aL=(1.3, .25), aR=(.4, .5), blinz=False); lampe(D, 110); wn(D, 170); fk(t, .8, ((.6, -4.4, 2.6), (.15, 0, 3.1)), ((.3, -3.4, 2.8), (.1, 0, 3.2)), 46, .06, None, None, 1, 0, .03, 0)
DR = Z('S04.ende') + .04
@shot('k', DR, 'korr', 'hund2', 'br_')
def s06(D, t, T):
    z = .62; K = einmal(D, 's06K', lambda: Kampf(D['korr'], [(0, dict(x=-2.6, y=0, dreh=-.4, rumpf=(.05, 0, 0), aR=(.4, .15), aL=(.3, .1), w=.3)), (.22, dict(dreh=.9, rumpf=(-.05, -.9, 0), kopf=(0, .6, 0), aR=(1.3, .8), aL=(.8, .3), w=1.2, bL=.3, bR=-.5, hoch=-.25), 'aus'), (z - .10, dict(dreh=HP - .15, rumpf=(.0, -.95, 0)), 'sanft'), (z, {**HIEB['quer'], 'x': -1.9, 'dreh': HP}, 'hieb'), (z + .07, {}, 'halt'), (z + .8, {**WACH, 'x': -1.9}, 'sanft')])); K.stell(t); D['korr'].gesichtsbild('zu_wut' if t < z else 'wut', (0, 0), 0)
    u = t - z; f = klemm(u / .9); D['hund2'].pose(5.6 - 4.0 * klemm(t / z) if u < 0 else 1.6 + 3.4 * (1 - (1 - f) ** 1.6), 0 + 3 * f, (1.4 * math.sin(PI * klemm(t / z)) if u < 0 else 2.6 * math.sin(PI * f)), -HP, 0 if u < 0 else -1.5 * f, SCHREI); P = K.klinge(); X = [(z, tuple(np.array(P(z)[0]) * .3 + np.array(P(z)[1]) * .7), 1.2)]; D['stern'].pose(t, X); D['funken'].pose(t, X, 1.2); D['spur'].pose(t, K.klinge(*KL)); D['krone'].pose(t, [(z, (-1.0, 0, 0), .8)]); D['br'].pose((1.6, 0, 3.6), u, .45, 0) if u > 0 else D['br'].pose((0, 0, -30), -1); D['kl'].location = (1.5, -2.5, 4.5); D['kl'].data.energy = 420 * (1 - f)
    ges(D, (-2, -9, 7), (-1, 0, 4), 1300); fk(t, 2.0, ((-.2, -15.0, 1.1), (.7, 0, 3.9)), ((1.2, -15.6, 1.5), (1.3, 0, 4.2)), 54, -.03, None, None, 1, 0, .16 * math.exp(-12 * u) if u >= 0 else 0)
# ------------------------------------------------ „Who are you?“
@shot('k', Z('S05') - .42, 'korr', 'wren')
def s07(D, t, T):
    q = klemm(t / .22); fg(D['korr'], t, [(0, {**WACH, 'x': -3.7, 'dreh': HP - .9, 'aR': (.9, .4)}), (.22, dict(dreh=HP - .25, rumpf=(.12, .25, 0), aR=(1.22, -.02), aL=(.1, .3), w=1.32, kopf=(.22, 0, 0)), 'aus'), (3, {}, 'sanft')], 'wut'); steh(D['wren'], 3.4, -.2, -HP + .75, T, 1, 'angst', (0, -.4), kopf=(-.25, 0, 0), aL=(.6, .2), aR=(.3, .3)); lampe(D, 170); ges(D, (1, -9, 7), (-1, 0, 4.4), 1100); fk(t, 1.3, ((6.4, -13.4, 1.9), (-.1, 0, 3.6)), ((5.6, -12.2, 2.0), (-.1, 0, 3.7)), 54, .03)
@shot('k', Z('S06') - .14, 'wren')
def s08(D, t, T): steh(D['wren'], 0, 0, -.1, T, 1, 'traurig' if t < .7 else 'neutral', (-.1, -.35), kopf=(-.14, 0, .06), aL=(.75, .05), blinz=True); lampe(D, 95); wn(D, 140); fk(t, 2.1, *[NAHW, NAHW2], 42, .02)
@shot('k', Z('S07') - .18, 'korr')
def s09(D, t, T): q = sanft(t / .8); steh(D['korr'], 0, 0, .15, T, 0, 'ernst', (-.1, .5), kopf=(.22, 0, .05), aR=(1.0 - .6 * q, .1)); kn(D, 290); fk(t, 1.4, ((.9, -6.6, 4.3), (0, 0, 5.1)), ((.6, -5.4, 4.6), (0, 0, 5.3)), 42, -.02)
@shot('k', Z('S08') - .20, 'korr', 'wren')
def s10(D, t, T): hocke(D['korr'], -1.5, .3, .75, .0, 'ernst', kopf=(.40, .1, 0), aR=(.3, .15), aL=(.15, .1), blick=(0, .4)); aufrecht(D['korr'], (.3, 0)); q = sanft((t - .3) / .7); steh(D['wren'], 1.6, -.3, -.80, T, 1, 'neutral', (0, -.4), kopf=(-.25, 0, 0), aL=(.35, .3), aR=(1.35 * q, .10)); lampe(D, 170); ges(D, (3.4, -8, 6.5), (-.6, 0, 4.3), 800); fk(t, 2.5, ((.5, -12.2, 2.4), (-.1, 0, 3.7)), ((.3, -10.6, 2.8), (-.2, 0, 3.8)), 48, .02)
@shot('k', Z('S09') - .22, 'korr')
def s11(D, t, T): Kampf(D['korr'], [(0, dict(x=0, y=0, dreh=.05, hoch=-1.3, bL=-1.2, bR=-1.2, rumpf=(.2, 0, 0), kopf=(.12, 0, 0), aR=(.9, .3), aL=(.6, .1), w=-.7))]).stell(t); D['korr'].gesichtsbild('traurig', (0, .1), 0); ges(D, (-2.4, -5, 5), (0, 0, 3.8), 280); D['wl'].location = (1.6, -2.4, 3.2); D['wl'].data.energy = 90; fk(t, 1.3, ((.4, -6.0, 3.3), (0, 0, 3.75)), ((.15, -5.0, 3.5), (0, 0, 3.9)), 42, .02)
# ------------------------------------------------ Der Zettel
@shot('k', Z('S10') - .18, 'wren', 'korr')
def s12(D, t, T): Kampf(D['korr'], [(0, dict(x=-1.7, y=.6, dreh=.9, hoch=-1.55, bL=-1.45, bR=-1.45, rumpf=(.15, 0, 0), kopf=(.1, .1, 0), aR=(1.0, .50), aL=(.4, .1), w=-.57))]).stell(t); D['korr'].gesichtsbild('ernst', (.1, 0), 0); steh(D['wren'], 1.25, -.2, -.5, T, 1, 'ernst', (-.3, .3), kopf=(.18, -.1, 0), aL=(1.0, .15), aR=(1.3, -.1)); lampe(D, 190); ges(D, (3, -7, 6), (0, 0, 3.4), 620); fk(t, 1.4, ((.3, -9.8, 2.4), (-.3, 0, 3.2)), ((.2, -8.8, 2.6), (-.3, 0, 3.3)), 46, -.02)
@shot('k', Z('S10~kill') - .12, 'korr')
def s13(D, t, T): steh(D['korr'], 0, 0, 0, T, 0, 'ernst' if t < .5 else 'wut', (0, 0), kopf=(.08 - .1 * klemm(t), 0, 0), blinz=False); kn(D, 230); gewitter(D, t, [.35], 5); fk(t, 1.2, *[NAHK, NAHK2], 40, .04)
@shot('k', Z('S10~dont') - .12, 'wren')
def s14(D, t, T): q = klemm((t - .7) / .35); steh(D['wren'], 0, 0, 0, T, 1, 'ernst' if t < .8 else 'angst', (0, .3 - .9 * q), kopf=(.15 - .42 * q, 0, .04), aL=(.9, .1), blinz=False); lampe(D, 100); wn(D, 140, -1); fk(t, 1.7, ((-.3, -3.9, 2.9), (0, 0, 3.2)), ((-.1, -3.1, 2.8), (0, 0, 3.3)), 42, -.03, None, None, 1, 0, .035 * q, 0)
AUF = Z('S10.ende') + .34
@shot('k', AUF, 'korr', 'wren', 'koenig', 'br_')
def s15(D, t, T):
    q = 1 - (1 - klemm(t / .95)) ** 2; steh(D['korr'], -1.7, -6.5, PI + .1, T, 0, 'schock', aR=(.6, .3), aL=(.3, .3), kopf=(-.25 * q, 0, 0)); steh(D['wren'], 1.6, -6.2, PI - .1, T, 1, 'angst', aL=(.6, .2), kopf=(-.3 * q, 0, 0)); lampe(D, 150); riese(D, .4, 7.5, T, misch(BEUGEN, SCHREI, sanft((t - .5) / .8)), 0, -15 * (1 - q), 2200); D['br'].pose((.4, 6.0, 0), t - .08, 1.5, 0); D['krone'].pose(t, [(.1, (.4, 5, 0), 2.0)]); gewitter(D, t, [.75], 7); ges(D, (4, -12, 9), (0, 5, 10), 3000); fk(t, 1.5, ((.6, -17.5, .9), (.1, 4, 4.6)), ((.4, -16.4, .9), (.2, 4, 8.2)), 60, .03, None, None, 1, 0, .06 * (1 - q) + .02, 0)
# ------------------------------------------------ Der Salzkönig
KNAH = ((2.0, -14.5, 9.6), (.1, -1, 12.4))
@shot('k', Z('S11') - .16, 'koenig')
def s16(D, t, T): riese(D, 0, 0, T, {**LEHN, 'kopf': (.0, .06 * math.sin(T), .08), **spricht(T, 'S11')}); ges(D, (-5, -15, 12), (0, -2, 11.5), 1700); fk(t, 2.4, ((2.2, -16.5, 7.0), (.1, -3, 11.6)), ((.9, -12.6, 9.0), (0, -3, 12.2)), 46, .03)
@shot('k', Z('S12') - .20, 'korr')
def s17(D, t, T): steh(D['korr'], 0, 0, .08, T, 0, 'schock', (0, -.6), kopf=(-.24, 0, .03), aR=(.6, .2), blinz=False); D['kl'].location = (.8, -3.5, 7.5); D['kl'].data.energy = 130; kn(D, 260); fk(t, 1.3, ((.5, -5.3, 4.5), (0, 0, 5.4)), ((.25, -4.4, 4.7), (0, 0, 5.5)), 42, -.02)
@shot('k', Z('S13') - .16, 'koenig', 'korr')
def s18(D, t, T): steh(D['korr'], -2.0, -9.0, PI - .25, T, 0, 'ernst', aR=(.8, .3), kopf=(-.3, 0, 0)); riese(D, 1.0, 3.0, T, misch(RUHE, {**LEHN, **spricht(T, 'S13')}, sanft(t / 1.0)), -.08, 0, 2300); ges(D, (4, -14, 9), (.8, 2, 11), 2800); fk(t, 1.7, ((.2, -18.6, 1.3), (.3, 2, 7.4)), ((.4, -17.0, 1.3), (.5, 2, 8.0)), 56, -.03)
@shot('k', Z('S13~nine') - .10, 'koenig')
def s19(D, t, T): riese(D, 0, 0, T, {**RUHE, 'oberarmL': (-.3, -.9, 0), 'oberarmR': (-.3, .9, 0), 'unterarmL': (-1.3, 0, 0), 'unterarmR': (-1.3, 0, 0), **spricht(T, 'S13')}, 0, 0, 3000); D['er2'].schwarm(T, (0, -3.0, 10.6), 2.4, 700); ges(D, (-5, -14, 12), (0, 0, 11), 1400); fk(t, 1.6, ((-1.2, -13.0, 9.0), (0, -1, 11.0)), ((-.4, -10.6, 10.0), (0, -1, 11.4)), 48, .04)
@shot('k', Z('S13~pieces') - .10, 'korr')
def s20(D, t, T): steh(D['korr'], 0, 0, .05, T, 0, 'schock' if t < .6 else 'wut', (0, -.5), kopf=(-.2, 0, 0), aR=(.5, .2), blinz=False); D['er2'].schwarm(T, (0, -.2, 6.4), 2.0, 240); kn(D, 230); fk(t, 1.3, *[NAHK, NAHK2], 42, .03)
@shot('k', Z('S14') - .12, 'korr')
def s21(D, t, T): fg(D['korr'], t, [(0, dict(x=0, y=0, dreh=.05, rumpf=(-.05, -.3, 0), aR=(-.3, .4), aL=(.4, .3), w=1.0)), (.35, dict(rumpf=(.32, .2, 0), kopf=(-.22, 0, 0), aR=(-.6, .5), aL=(-.4, .5), bL=.5, bR=-.5, hoch=-.2), 'aus'), (1.4, dict(rumpf=(.4, .25, 0)), 'sanft')], 'schrei', (0, -.1)); kn(D, 320); gewitter(D, t, [.4], 6); fk(t, 1.4, ((.5, -5.6, 3.7), (0, -.3, 4.7)), ((.15, -4.2, 3.9), (0, -.4, 4.9)), 46, .05, None, None, 1, 0, .03, 0)
# ------------------------------------------------ Kampf (7 Sekunden)
K0 = Z('S14.ende') + .06; T1 = K0 + .95; T2 = K0 + 2.05; T3 = K0 + 2.42; T4 = K0 + 2.80; T5 = K0 + 4.42; T6 = K0 + 5.95
print('KAMPF', [round(x, 2) for x in (K0, T1, T2, T3, T4, T5, T6)]) if '--schnitte' in sys.argv else None
@shot('k', K0, 'korr', 'koenig', 'br_')
def k01(D, t, T):  # Faust schlägt ein, Korr rutscht darunter durch
    z = T1 - K0; u = t - z; W = misch(misch(RUHE, HOLT, kurve(klemm(t / .62), 'aus')), SCHLAG, kurve(klemm((t - .68) / (z - .68)), 'hieb')); M = riese(D, 5.4, 0, T, W, -HP, 0, 1800); p = M.ort('fingerR'); x = -8.4 + 7.6 * klemm(t / 1.45); y = -1.3 * sanft((t - .5) / .4); lauf(D['korr'], x, y, HP, T, 13, .95, 'schrei', arme=(-.5, -.7), rumpf=.32); D['korr'].waffe.rotation_euler = (1.0, 0, 0)
    X = [(z, (p[0], p[1] - .5, .5), 1.7)]; D['stern'].pose(t, X); D['funken'].pose(t, X, 1.6); D['krone'].pose(t, [(z, (p[0], p[1], 0), 2.2)]); D['br'].pose((p[0], p[1], 0), u, 1.2, 0) if u > 0 else D['br'].pose((0, 0, -30), -1); ges(D, (-3, -13, 9), (1, 0, 6), 3200); fk(t, 1.6, ((-1.2, -23.5, 1.0), (-.4, 0, 6.6)), ((-.2, -21.5, 1.2), (.9, 0, 6.4)), 57, .04, None, None, 1, 0, .34 * math.exp(-7 * u) if u >= 0 else .01)
@shot('k', K0 + 1.55, 'korr', 'koenig')
def k02(D, t, T):  # drei schnelle Stöße gegen die Klauen
    v = K0 + 1.55; L = [(T2 - v, 'unten', 0.0), (T3 - v, 'quer', .5), (T4 - v, 'oben', 1.0)]; H = einmal(D, 'k02H', lambda: angriff(D['korr'], L, -3.4, -.6, HP)); i = sum(t > z - .12 for z, _, _ in L); a = math.sin(PI * klemm((t - (L[min(i, 2)][0] - .30)) / .36)); W = misch(LEHN, SCHLAG, .55 + .35 * a); q = (-1) ** i; W = {**W, 'brust': (W['brust'][0], -.35 * q, 0), 'oberarmL': (-1.0 - .5 * (q > 0) * a, -.1, 0), 'oberarmR': (-1.0 - .5 * (q < 0) * a, .1, 0)}; riese(D, 6.2, .4, T, W, -HP, 0, 1700); H.stell(t); D['korr'].gesichtsbild('zu_wut' if i % 2 else 'schrei', (0, -.1), 0)
    X = einmal(D, 'k02X', lambda: treffer(H, L, .75)); D['stern'].pose(t, X, 1.2); D['funken'].pose(t, X, 1.4); D['spur'].pose(t, H.klinge(*KL)); D['krone'].pose(t, [(z, (-2.4 + s, -.6, 0), .7) for z, _, s in L]); ges(D, (-3, -11, 8), (0, 0, 5), 2300); fk(t, 1.5, ((-1.6, -18.6, .9), (.7, 0, 5.4)), ((.8, -18.0, 1.3), (1.4, 0, 5.6)), 56, -.05, None, None, 1, 0, ruck(t, X, .16))
@shot('k', T4 + .30, 'korr', 'koenig')
def k03(D, t, T):  # Sprung zur Brust, von unten gesehen
    q = klemm((t - .14) / .78); K = Kampf(D['korr'], [(0, dict(x=-2.0, y=-7.6, dreh=PI, hoch=-.9, bL=1.1, bR=-.7, rumpf=(.6, 0, 0), aR=(-.6, .3), aL=(-.5, .4), w=1.0)), (.14, {}), (.14 + .78, dict(y=-3.4, x=-1.9, hoch=6.4, bL=.6, bR=-1.0, rumpf=(-.3, .3, 0), kopf=(-.2, 0, 0), aR=(2.6, .2), aL=(1.6, .6), w=-.1), 'aus'), (2, dict(hoch=7.6, y=-2.6), 'sanft')]); K.stell(t); D['korr'].gesichtsbild('schrei', (0, -.3), 0); riese(D, 1.4, 4.5, T, misch(LEHN, SCHREI, sanft(t / .9)), 0, 0, 2600); D['krone'].pose(t, [(.15, (-1, -7.4, 0), 1.3)]); gewitter(D, t, [.5], 7); ges(D, (4, -14, 6), (0, 0, 9), 3000); fk(t, 1.1, ((1.4, -16.6, .7), (0, 0, 5.6)), ((1.0, -15.4, .8), (0, 0, 9.4)), 58, .05)
@shot('k', T5 - .24, 'korr', 'koenig')
def k04(D, t, T):  # Harpune trifft das Licht in der Brust
    z = .24; u = t - z; K = Kampf(D['korr'], [(0, dict(x=-6.6, y=-.2, dreh=HP, hoch=7.0, rumpf=(-.35, -.4, 0), kopf=(-.1, .3, 0), aR=(2.6, .2), aL=(1.4, .4), w=.1, bL=.7, bR=-.9)), (z, dict(x=-5.0, hoch=5.9, rumpf=(.45, .5, 0), kopf=(-.3, -.3, 0), aR=(1.35, -.05), aL=(.9, .3), w=.95, bL=1.1, bR=-.6), 'hieb'), (z + .08, {}, 'halt'), (z + 1.4, dict(rumpf=(.55, .55, 0)), 'sanft')]); K.stell(t); D['korr'].gesichtsbild('schrei', (0, 0), 0); W = misch(LEHN, SCHREI, klemm(u / .14)); M = riese(D, 3.3 + .35 * klemm(u / .1), 0, T, W, -HP, 0, 2200 + 3800 * klemm(u / .1)); p = K.klinge()(z)[1]; X = [(z, p, 1.9)]; D['stern'].pose(t, X); D['funken'].pose(t, X, 1.8); D['er2'].strom(u, p, (p[0] - 5.5, p[1] - 2.0, p[2] + 3.5), 1.1, 900) if u > 0 else None
    ges(D, (-6, -12, 9), (-1, 0, 9), 3000); fk(t, 1.5, ((-2.0, -20.0, 6.4), (-.4, 0, 10.4)), ((-1.8, -18.0, 6.8), (-.3, 0, 10.6)), 54, -.05, None, None, 1, 0, .30 * math.exp(-6 * u) + .03 if u >= 0 else 0)
@shot('k', T5 + .72, 'korr')
def k05(D, t, T): fg(D['korr'], t, [(0, dict(x=0, y=0, dreh=.1, rumpf=(.3, .3, 0), kopf=(-.25, 0, 0), aR=(1.4, 0), aL=(1.0, .2), w=1.3, hoch=7)), (.8, dict(rumpf=(.1, .2, 0), kopf=(-.1, 0, .08)), 'sanft')], 'schock' if t > .22 else 'zu_wut', (0, -.2)); D['er2'].schwarm(T, (0, -.6, 14.4), 1.9, 460); ges(D, (-2.6, -5.2, 15.4), (0, 0, 13.7), 280); fk(t, .8, ((.3, -5.6, 13.2), (0, -.4, 13.6)), ((.1, -4.6, 13.4), (0, -.4, 13.7)), 44, .04)
@shot('k', T6 - .42, 'korr', 'koenig')
def k06(D, t, T):  # die Rückhand fegt ihn weg
    z = .42; u = t - z; f = klemm(u / .60); K = Kampf(D['korr'], [(0, dict(x=-2.8, y=-1.4, dreh=HP, hoch=3.2, rumpf=(-.1, 0, 0), aR=(1.2, .4), aL=(1.0, .5), w=.6, bL=.5, bR=-.5)), (z, dict(hoch=1.6), 'gleich'), (z + .12, dict(rumpf=(-.5, .5, 0), kopf=(-.4, .4, 0), aR=(1.8, 1.0), aL=(1.8, 1.0), bL=1.0, bR=.6, hoch=2.4, x=-4.2), 'aus'), (z + .60, dict(x=-9.0, hoch=-1.55, bL=-1.45, bR=-1.3, rumpf=(.6, 0, 0), kopf=(.1, 0, 0), aR=(1.3, .3), aL=(1.4, .3)), 'gleich'), (z + 1.0, dict(x=-10.0), 'aus')]); K.stell(t); D['korr'].gesichtsbild('schock' if u < .2 else 'zu', (0, 0), 0)
    W = misch(HOLT, SCHLAG, kurve(klemm(t / z), 'hieb')); W = {**W, 'brust': (.35, 1.0 - 1.7 * kurve(klemm(t / z), 'hieb'), 0), 'oberarmR': (-1.15, 1.2 - 1.5 * kurve(klemm(t / z), 'hieb'), 0)}; riese(D, 5.2, .4, T, W, -HP, 0, 1900); X = [(z, (-2.4, -2.0, 6.0), 1.8)]; D['stern'].pose(t, X); D['funken'].pose(t, X, 1.4); D['krone'].pose(t, [(z + .58, (-8.6, -1.4, 0), 1.6)]); ges(D, (-6, -12, 8), (-3, 0, 5), 3000); fk(t, 1.4, ((-2.4, -19.0, 1.2), (-1.6, 0, 6.0)), ((-3.6, -18.0, 1.0), (-3.0, 0, 5.4)), 58, .06, None, None, 1, 0, (.32 * math.exp(-7 * u) if u >= 0 else 0) + (.18 * math.exp(-8 * (u - .58)) if u > .58 else 0))
# ------------------------------------------------ Die Falle
@shot('k', Z('S15') - .14, 'koenig', 'korr')
def s22(D, t, T): Kampf(D['korr'], [(0, dict(x=-2.6, y=-9.2, dreh=PI - .2, hoch=-1.55, bL=-1.45, bR=-1.45, rumpf=(.45, 0, 0), kopf=(-.35, 0, 0), aR=(1.1, .3), aL=(.9, .2), w=-.4))]).stell(t); D['korr'].gesichtsbild('wut', (0, 0), 0); riese(D, .8, 1.0, T, {**BEUGEN, 'kopf': (-.55, 0, .10), 'hals': (-.2, 0, 0), **spricht(T, 'S15')}, -.05, 0, 1900); ges(D, (4.5, -15, 8), (.5, -4, 9), 2500); fk(t, 1.5, ((.6, -18.5, 1.4), (.0, -3, 7.0)), ((.5, -16.6, 1.5), (.1, -3, 7.6)), 54, .03)
@shot('k', Z('S15~lose') - .16, 'koenig')
def s23(D, t, T): riese(D, 0, 0, T, {**LEHN, 'kopf': (.05, 0, .10), **spricht(T, 'S15')}); ges(D, (5, -14, 12), (0, -3, 12), 1500); fk(t, 1.8, ((-2.4, -15.5, 7.4), (0, -3, 11.4)), ((-1.2, -12.6, 8.2), (0, -3, 11.8)), 44, -.04)
@shot('k', Z('S16') - .16, 'korr')
def s24(D, t, T): Kampf(D['korr'], [(0, dict(x=0, y=0, dreh=-.05, hoch=-1.55, bL=-1.45, bR=-1.45, rumpf=(.35, 0, 0), kopf=(-.30, 0, 0), aR=(1.1, .25), aL=(.7, .2), w=-.6)), (.5, dict(rumpf=(.2, 0, 0), kopf=(-.35, 0, .04)), 'aus')]).stell(t); D['korr'].gesichtsbild('schrei', (0, -.5), 0); ges(D, (-2.4, -4.8, 5.2), (0, 0, 3.6), 290); D['kl'].location = (1.5, -3, 6); D['kl'].data.energy = 120; fk(t, 1.5, ((.4, -4.9, 2.7), (0, -.2, 3.6)), ((.15, -4.0, 2.9), (0, -.2, 3.7)), 44, .04, None, None, 1, 0, .015, 0)
@shot('k', Z('S17') - .16, 'koenig', 'wren')
def s25(D, t, T): q = sanft(t / .7); steh(D['wren'], -1.9, -10.0, PI - .3, T, 1, 'angst', aL=(.6, .2), kopf=(-.3, 0, 0)); lampe(D, 170); riese(D, 1.2, 2.0, T, misch(LEHN, {'oberarmR': (-1.45, .15, 0), 'unterarmR': (-.10, 0, 0), 'brust': (.40, -.25, 0), 'kopf': (.05, .12, 0), **spricht(T, 'S17')}, q), -.12, 0, 1900); ges(D, (4.5, -15, 8), (.8, -2, 10), 2600); fk(t, 1.2, ((-.4, -18.4, 1.2), (.0, -2, 6.6)), ((-.5, -16.8, 1.3), (.0, -2, 7.0)), 56, -.03)
@shot('k', Z('S17~girl') - .12, 'wren')
def s26(D, t, T): q = klemm((t - .9) / .5); steh(D['wren'], 0, 0, .05, T, 1, 'angst' if t < 1.0 else 'weint', (0, -.5 + .5 * q), kopf=(-.2 + .32 * q, 0, .06 * q), aL=(.85, .05), blinz=False); lampe(D, 95); wn(D, 145); fk(t, 3.0, ((.6, -4.9, 2.6), (0, 0, 3.1)), ((.05, -2.5, 3.15), (0, 0, 3.35)), 42, .03)
start(1.7)
