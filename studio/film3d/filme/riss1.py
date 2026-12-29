"""Every Hit Cracks YOU (560), Teil 1: Wer schlägt, reißt selbst. Kino-Duell im Regen."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.risswelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
# Treffer (Filmzeit): Kampf 1 zwischen "Then don't start now." und "Hit me back!!", Kampf 2 zwischen "No." und "One more"
A0 = Z('S10.ende') + .25; F1 = [(A0 + .45, 'oben', 0.0), (A0 + .82, 'quer', .5), (A0 + 1.12, 'rueck', 1.0)]; F2 = [(A0 + 1.62, 'unten', 0.0), (A0 + 1.98, 'oben', .5), (A0 + 2.28, 'quer', .9)]; F3 = [(A0 + 2.85, 'stich', 0.0), (A0 + 3.2, 'rueck', .4), (A0 + 3.62, 'oben', .9)]; A1 = A0 + 4.12  # A1: Klinge kommt am Schild vorbei
B0 = Z('S12.ende') + .30; G1 = [(B0 + .42, 'quer', 0.0), (B0 + .70, 'rueck', .6), (B0 + .98, 'quer', 1.2), (B0 + 1.26, 'oben', 1.8)]; G2 = [(B0 + 1.95, 'stich', 0.0), (B0 + 2.25, 'unten', .6), (B0 + 2.62, 'quer', 1.1)]; G3 = [(B0 + 3.28, 'oben', 0.0), (B0 + 3.56, 'rueck', .3), (B0 + 3.90, 'oben', .6)]; B1 = B0 + 4.45
TREFFER = [z for K in (F1, F2, F3, G1, G2, G3) for z, _, _ in K]; print('TREFFER', [round(z, 2) for z in TREFFER], 'A1', round(A1, 2), 'B1', round(B1, 2), 'B0', round(B0, 2)) if __name__ == '__main__' and '--schnitte' in sys.argv else None
def sitz(D, T, au='ernst', blick=(0, .2), kopf=(.18, 0, 0), **k): hocke(D['bram'], 0, 9.55, 0, 1.02, au, kopf=(kopf[0] + .03 * math.sin(T * 1.7), *kopf[1:]), aL=k.get('aL', (.75, .12)), aR=k.get('aR', (.75, .12)), blick=blick, rumpf=k.get('rumpf', .22), z=1.45); zeig(D['bram'].schild, False); zeig(D['sst'], True)
def halt_(D): D['bram'].schild.location = (-.25, 0, -1.25)
def nah(D, t, F, x, y, d, au, blick=(0, 0), T=0.0, **k): steh(F, x, y, d, T, 0, au, blick, **k)
# ------------------------------------------------ Die Regel
@shot('r', 0.0, 'W', 'br_')
def s01(D, t, T):
    a, b = D['W'][0], D['W'][1]; zeig(D['W'][2].w, False); zeig(D['W'][3].w, False); q = klemm(t / .16); u = klemm((t - .05) / .5); a.pose(-1.35 + .5 * sanft(u), .2, dreh=.95, rumpf=(.30, -.45 + .15 * u, 0), kopf=(-.15, .10 - .35 * sanft(u), -.1), aL=(1.62 - .5 * sanft(klemm((t - .5) / .4)), -.20), aR=(-.6, .5), bL=.55, bR=-.55, hoch=-.25); a.gesichtsbild('wut_redet' if t < .55 else 'schock', (.2, 0), 0)
    w = 1 - math.exp(-5 * t); b.pose(1.55 + 2.2 * w, .5 + .3 * w, dreh=-.95, rumpf=(-.45 * w - .1, -.5, .1), kopf=(-.35 - .2 * w, -.7, .25), aL=(-.7 - .5 * w, .9), aR=(-.4 - .6 * w, .8), bL=.5 * w, bR=-.35 * w, hoch=.35 * math.sin(min(1, t / .5) * PI) - .1, kipp=(-.25 * w, 0)); b.gesichtsbild('schrei', (0, 0), 1 if t < .35 else 0)
    D['rw'][0].setz(0 if t < .30 else klemm((t - .30) / .45), .4); D['rw'][1].setz(0); X = [(0.0, (.55, -.55, 4.35), 1.1)]; D['stern'].pose(t, X, .9); D['funken'].pose(t, [(0.0, (.55, -.5, 4.35), .6)], .8); gluehen(D, (-.6, -2.2, 4.6), 130 * klemm((t - .30) / .2)); D['krone'].pose(t, [(.0, (1.8, 0, 0), .5)]); ges(D, (-2.5, -7, 6.5), (0, 0, 4), 900); fk(t, 1.35, ((.25, -7.8, 3.0), (.15, 0, 4.0)), ((-.35, -5.6, 3.7), (-.65, 0, 4.25)), 50, -.05, None, None, .9, 0, .10, 6)
@shot('r', Z('S01~every') + .12, 'W')
def s01b(D, t, T):
    a = D['W'][0]; [zeig(F.w, False) for F in D['W'][1:]]; steh(a, 0, 0, .12, T, 0, 'schock' if t < .8 else 'angst', (-.1, .5), kopf=(.12, 0, .06), aR=(1.55, -.45), aL=(.3, .1)); D['rw'][0].setz(.45 + .55 * klemm(t / .9), .5); gluehen(D, (.2, -2.4, 4.0), 150 + 60 * math.sin(T * 9)); ges(D, (-2.5, -5, 6), (0, 0, 4.4), 260); fk(t, 1.6, ((.4, -4.7, 3.9), (0, 0, 4.3)), ((.15, -3.6, 4.1), (0, 0, 4.42)), 42, .04, None, None, .8)
@shot('r', Z('S01~crack') - .15, 'W')
def s01c(D, t, T):
    for i, F in enumerate(D['W']): x = (0, -2.45, 2.5, 0)[i]; y = (-1.9, .4, .3, 9)[i]; zeig(F.w, i < 3); steh(F, x, y, (.0, .35, -.35, 0)[i], T, i, ('traurig', 'ernst', 'angst', 'traurig')[i], (0, .3), kopf=(.10, 0, 0)); D['rw'][i].setz(klemm(t * 1.5 - .12 * i), .3)
    gewitter(D, t, [.10], 5); ges(D, (0, -9, 7), (0, 0, 4), 900); fk(t, 1.2, ((-.5, -13.0, 2.0), (0, 0, 3.6)), ((.4, -11.6, 2.4), (0, 0, 3.7)), 50, .03)
# ------------------------------------------------ Der Rissige
@shot('r', Z('S02') - .10, 'nilo', 'bram')
def s02(D, t, T):
    lauf(D['nilo'], -1.5, -8.0 + 2.2 * t, PI, T, 6.5, .55, 'ernst'); D['nilo'].waffe.rotation_euler = (.25, 0, 0); sitz(D, T); D['rb'].setz(1); gluehen(D, (0, 6.6, 3.4), 420); ges(D, (3, -16, 9), (0, -8, 3), 700, (.7, .8, 1)); fk(t, 1.4, ((2.2, -18.5, 1.6), (0, 4, 4.2)), ((1.8, -14.8, 1.9), (0, 5, 4.3)), 44, -.02)
@shot('r', Z('S02~cracked') - .10, 'bram')
def s02b(D, t, T):
    sitz(D, T, 'zu' if t < .75 else 'ernst', (0, .15), (.10, 0, 0)); D['rb'].setz(1); gluehen(D, (0, 6.2, 4.6), 150 + 40 * math.sin(T * 5)); ges(D, (-3.5, 1.5, 8), (0, 9, 5), 700); q = sanft(t / 1.6); fk(t, 1.7, ((1.2, 2.6, 2.6), (0, 9.4, 3.2)), ((.5, 4.4, 5.4), (0, 9.4, 6.3)), 46, .03)
# ------------------------------------------------ Der Erzähler wird unterbrochen
@shot('r', Z('S03') - .10, 'bram', 'nilo')
def s03(D, t, T):
    sitz(D, T, 'ernst', (0, .1), (.02, 0, 0)); steh(D['nilo'], -2.3, -2.6, PI, T, 1, 'ernst', aR=(.35, .12)); D['nilo'].waffe.rotation_euler = (.35, 0, 0); ges(D, (3.6, 0, 8), (0, 9, 5), 700); gluehen(D, (0, 6.4, 4.6), 180); fk(t, 1.2, ((1.6, -9.5, 1.8), (-.2, 6, 4.4)), ((1.4, -8.4, 2.0), (-.2, 6, 4.5)), 48, -.03)
@shot('r', Z('S03~people') - .12, 'nilo')
def s03b(D, t, T):
    q = klemm((t - .55) / .35); steh(D['nilo'], 0, 0, .05, T, 0, 'ernst' if t < .5 else 'wut', (0, 0), kopf=(.12 - .16 * q, 0, .05), aR=(.3, .1), blinz=False); ges(D, (-2.2, -4.5, 6), (0, 0, 4.4), 230); gewitter(D, t, [.12], 4); fk(t, 1.6, ((.5, -3.9, 4.1), (.0, 0, 4.36)), ((.15, -2.5, 4.3), (0, 0, 4.45)), 40, .02 + .03 * q, None, None, .8)
SCHREI_ = Z('S03.ende') - .02
@shot('r', SCHREI_, 'nilo', 'br_')
def s04(D, t, T):
    z = .42; q = klemm(t / z); u = t - z; hoch = 4.6 * (1 - q) ** 1.4 if u < 0 else 0; K = einmal(D, 'land', lambda: Kampf(D['nilo'], [(0, dict(x=0, y=-2, dreh=0, rumpf=(-.3, .3, 0), kopf=(.3, 0, 0), aR=(2.8, .2), aL=(1.2, .8), bL=.5, bR=-.8, w=.0, hoch=5.2)), (z, dict(hoch=-.75, rumpf=(.6, -.2, 0), kopf=(-.45, 0, 0), aR=(.85, .1), aL=(-.7, .6), bL=1.1, bR=-.75, w=.95), 'gleich'), (z + .45, dict(hoch=-.70), 'halt'), (z + 1.0, dict(hoch=-.12, rumpf=(.12, .2, 0), kopf=(-.05, 0, 0), aR=(.75, .15), aL=(.0, .25), bL=.3, bR=-.3, w=.3), 'sanft')])); K.stell(t); D['nilo'].gesichtsbild('wut_redet' if t > .9 else 'wut', (0, 0), 0)
    X = [(z, (0, -5.2, .3), 1.2)]; D['stern'].pose(t, X); D['funken'].pose(t, X, 1.2); D['krone'].pose(t, [(z, (0, -2.6, 0), 1.0)]); D['krone2'].pose(t, [(z + .02, (0, -4.4, 0), .8)]); D['br'].pose((0, -3.6, 0), u, .7, .0) if u > 0 else D['br'].pose((0, 0, -9), -1); D['spur'].pose(t, K.klinge((0, -3.35, 0), (0, -4.36, 0))); gewitter(D, t, [z - .03, z + 1.2], 8); ges(D, (-3, -11, 6), (0, -2, 3.5), 1500); fk(t, 1.7, ((1.0, -11.2, .7), (0, -2, 3.7)), ((.6, -9.4, 1.0), (0, -2, 3.7)), 54, -.05, None, None, 1, 0, 0 if u < 0 else .30 * math.exp(-6 * u))
@shot('r', Z('S04') - .10, 'nilo')
def s04b(D, t, T): steh(D['nilo'], 0, 0, 0, T, 0, 'schrei', (0, 0), kopf=(-.10, 0, 0), rumpf=(.2, .15, 0), aR=(.8, .3), aL=(-.4, .5), blinz=False); D['nilo'].waffe.rotation_euler = (.3, 0, 0); gewitter(D, t, [.05, .8], 6); ges(D, (-2.6, -5, 6), (0, 0, 4.4), 330); fk(t, 1.1, ((.35, -4.6, 3.5), (0, 0, 4.4)), ((.1, -3.4, 3.8), (0, 0, 4.5)), 46, .05, None, None, 1, 0, .035, 0)
@shot('r', Z('S04.ende') + .12, 'bram', 'nilo')
def s05(D, t, T):
    q = sanft((t - .5) / 1.6); f = klemm((t - 1.3) / .7); hocke(D['bram'], 0, 9.55 - 1.2 * q, 0, 1.02 * (1 - q), 'ernst', kopf=(.25 - .15 * q, 0, 0), aL=(.75 - .1 * q, .12), aR=(.75 - .6 * q, .12), rumpf=.22 + .25 * math.sin(PI * q), z=1.45 + .15 * q); zeig(D['bram'].schild, False); zeig(D['sst'], True); D['rb'].setz(1); gluehen(D, (0, 5.6, 4.4), 320); steh(D['nilo'], -2.7, -1.0, PI - .15, T, 1, 'wut', aR=(.5, .15)); D['nilo'].waffe.rotation_euler = (.3, 0, 0)
    ges(D, (3.8, -1, 9), (0, 8, 6), 1100); fk(t, 3.4, ((1.6, -6.2, 1.0), (.2, 8, 5.6)), ((1.4, -4.9, 1.0), (.2, 8, 7.0)), 58, .03)
@shot('r', Z('S05') - .15, 'bram')
def s05b(D, t, T): zeig(D['bram'].schild, False); steh(D['bram'], 0, 0, 0, T, 1, 'traurig', (0, .25), kopf=(.16, 0, .04)); D['rb'].setz(1); gluehen(D, (.5, -3.0, 5.6), 90); ges(D, (-3.4, -6, 8), (0, 0, 6), 420); fk(t, 1.7, ((-.7, -6.6, 5.2), (0, 0, 5.9)), ((-.5, -5.4, 5.4), (0, 0, 6.0)), 42, -.02)
@shot('r', Z('S06') - .15, 'nilo')
def s06(D, t, T): steh(D['nilo'], 0, 0, -.12, T, 0, 'schrei', (.05, -.2), kopf=(-.12, 0, -.05), rumpf=(.25, 0, 0), aL=(-.3, .4), aR=(.7, .3), blinz=False); D['nilo'].waffe.rotation_euler = (.3, 0, 0); ges(D, (2.6, -5, 6), (0, 0, 4.4), 300); fk(t, 1.1, ((-.5, -4.0, 3.8), (0, 0, 4.4)), ((-.25, -3.2, 4.0), (0, 0, 4.45)), 42, -.04, None, None, 1, 0, .02, 0)
@shot('r', Z('S06.ende') + .15, 'bram', 'nilo')
def s07(D, t, T):
    zeig(D['bram'].schild, False); q = sanft(t / 1.0); steh(D['bram'], .9, 3.6, -.12, T, 1, 'traurig', (0, .5), kopf=(.42 * q, .0, 0), aR=(.2 + 1.55 * q, -.55 * q), aL=(.1, .1)); D['rb'].setz(1); gluehen(D, (0, .6, 5.2), 260 * q); steh(D['nilo'], -2.3, -2.6, PI - .35, T, 0, 'angst', aR=(.4, .1)); ges(D, (4, -4, 8), (.8, 3.6, 6), 800); fk(t, 1.6, ((.9, -8.3, 2.6), (.2, 3, 5.0)), ((1.0, -7.3, 2.9), (.3, 3, 5.2)), 50, .02)
@shot('r', Z('S07') - .10, 'bram')
def s07b(D, t, T): zeig(D['bram'].schild, False); steh(D['bram'], 0, 0, .05, T, 1, 'traurig' if t < 1.0 else 'zu', (0, .5), kopf=(.36, 0, .05), aR=(1.72, -.55), aL=(.1, .1)); D['rb'].setz(1); gluehen(D, (0, -3.0, 4.6), 330 + 160 * max(0, math.sin(T * 6.5))); ges(D, (-3.2, -6, 8), (0, 0, 5.6), 380); fk(t, 1.6, ((.6, -6.2, 4.2), (0, 0, 5.0)), ((.4, -4.7, 4.4), (0, 0, 5.3)), 42, .02)
@shot('r', Z('S07.ende') + .22, 'nilo')
def s07c(D, t, T): q = sanft(t / .9); steh(D['nilo'], 0, 0, .1, T, 0, 'schock' if t < .75 else 'weint', (0, .1), kopf=(.05 + .15 * q, 0, .1 * q), aR=(.3, .1)); ges(D, (-2.4, -4.5, 6), (0, 0, 4.4), 230); fk(t, 1.6, ((.2, -3.3, 4.2), (0, 0, 4.42)), ((.1, -2.6, 4.3), (0, 0, 4.45)), 38, .03 * q)
@shot('r', Z('S08') - .12, 'nilo')
def s08(D, t, T): steh(D['nilo'], 0, 0, -.25, T, 0, 'weint_redet', (-.2, .4), kopf=(.18, .1, -.05), aR=(.35, .1), aL=(1.15, -.35)); ges(D, (2.8, -5, 6), (0, 0, 4.2), 280); fk(t, 2.2, ((-1.4, -5.6, 3.0), (0, 0, 3.9)), ((-.8, -4.4, 3.5), (0, 0, 4.2)), 42, -.03)
@shot('r', Z('S09') - .12, 'nilo', 'bram')
def s09(D, t, T):
    zeig(D['bram'].schild, False); q = klemm((t - .55) / .35); steh(D['nilo'], -2.7, -2.4, PI - .55, T, 0, 'schrei', aR=(.6 + 1.0 * q, .25), aL=(-.3, .3), rumpf=(.2 * q, 0, 0), blinz=False); D['nilo'].waffe.rotation_euler = (.35 + .8 * q, 0, 0); steh(D['bram'], 1.0, 3.8, -.15, T, 1, 'traurig', (-.1, .4), kopf=(.12, 0, 0)); ges(D, (4, -3, 8), (1, 3.8, 6), 900); gewitter(D, t, [.55], 6); fk(t, 1.7, ((-.4, -11.6, 1.2), (-.3, 2, 4.4)), ((0, -10.4, 1.1), (-.2, 2, 4.5)), 54, .05)
@shot('r', Z('S09~for') - .05, 'nilo')
def s09b(D, t, T): steh(D['nilo'], 0, 0, 0, T, 0, 'schrei', (0, 0), kopf=(-.08, 0, .04), rumpf=(.25, 0, 0), aR=(1.0, .3), blinz=False); D['nilo'].waffe.rotation_euler = (.6, 0, 0); ges(D, (-2.4, -4.5, 6), (0, 0, 4.4), 300); fk(t, 1.1, ((.1, -3.5, 4.0), (0, 0, 4.42)), ((0, -2.5, 4.2), (0, 0, 4.5)), 42, .05, None, None, 1, 0, .03, 0)
@shot('r', Z('S10') - .22, 'bram')
def s10(D, t, T): Kampf(D['bram'], [(0, dict(x=0, y=0, dreh=.1, aL=(.2, .1), aR=(.1, .15))), (.75, {}), (1.05, dict(aL=(.80, .40), rumpf=(.08, -.2, 0), bL=.3, bR=-.35, hoch=-.12), 'aus')]).stell(t); D['bram'].gesichtsbild('ernst', (0, .1), 0); D['rb'].setz(1); gluehen(D, (.5, -3.4, 5.6), 110); ges(D, (3.2, -6, 8), (0, 0, 6), 480); fk(t, 1.8, ((-2.0, -9.2, 3.4), (.2, 0, 5.0)), ((-1.7, -8.4, 3.6), (.2, 0, 5.2)), 50, -.03)
# ------------------------------------------------ Kampf 1
def kampf(D, t, T, name, L, x0, bx, risse, au='wut', y=0.0, d=HP, richt=(1, 0), wucht=.35):
    bx = (bx[0] + .45 * richt[0], bx[1] + .45 * richt[1]); v = L[0][0] - .9; H = einmal(D, name + 'H', lambda: angriff(D['nilo'], [(z - v, a, s) for z, a, s in L], x0, y, d, richt)); B = einmal(D, name + 'B', lambda: abwehr(D['bram'], [(z - v, a, s) for z, a, s in L], bx[0], bx[1], d + PI, richt, 0, wucht)); X = zeige(D, T - v, H, B, [(z - v, a, s) for z, a, s in L]); D['nilo'].gesichtsbild(au, (0, 0), 0); D['bram'].gesichtsbild('ernst', (0, 0), 0); D['rn'].setz(risse); D['rb'].setz(1); return ruck(T - v, X, .13), H, B
def mitte(T, L, s=1.0): return L[0][2] + (L[-1][2] - L[0][2]) * sanft((T - L[0][0]) / (L[-1][0] - L[0][0])) * s
@shot('r', A0, 'nilo', 'bram')
def k01(D, t, T): b, H, B = kampf(D, t, T, 'k1', F1, -2.6, (2.7, 0), .0); m = mitte(T, F1); ges(D, (-2 + m, -10, 7), (m, 0, 3.5), 1900); fk(t, 1.35, ((-5.2, -12.6, 1.0), (.1, 0, 3.7)), ((-2.6, -12.8, 1.3), (1.0, 0, 3.7)), 55, .03, None, None, 1, 0, b)
@shot('r', F2[0][0] - .26, 'nilo', 'bram')
def k02(D, t, T): b, H, B = kampf(D, t, T, 'k2', F2, 0, (0, 3.2), .0, 'zu_wut', -2.2, PI, (0, 1)); m = mitte(T, F2); D['nilo'].gesichtsbild('wut', (0, 0), 0); gluehen(D, (0, 1.2, 5), 160); ges(D, (4, -6, 8), (0, 2, 4), 1500); fk(t, 1.2, ((-11.2, -7.0 + m, 1.4), (0, .7 + m, 4.0)), ((-9.6, -8.6 + m, 2.2), (0, .9 + m, 4.0)), 55, -.05, None, None, 1, 0, b)
@shot('r', F3[0][0] - .28, 'nilo', 'bram')
def k03(D, t, T): b, H, B = kampf(D, t, T, 'k3', F3, 2.6, (-2.7, 0), .0, 'wut', 0, -HP, (-1, 0)); m = mitte(T, F3); ges(D, (2 - m, -10, 7), (-m, 0, 3.5), 1900); gewitter(D, t, [.62], 5); fk(t, 1.3, ((5.4, -12.4, .8), (-.1, 0, 3.8)), ((2.6, -12.4, 1.4), (-1.0, 0, 3.9)), 55, -.04, None, None, 1, 0, b)
@shot('r', F3[2][0] + .22, 'nilo', 'bram')
def k04(D, t, T):
    z = A1 - (F3[2][0] + .22); K = einmal(D, 'k4H', lambda: Kampf(D['nilo'], [(0, {**AUS['quer'], 'x': -2.4, 'y': -.6, 'dreh': HP + .25}), (z, {**HIEB['quer'], 'x': -1.9, 'y': -.4, 'dreh': HP + .25, 'aR': (1.75, -.2)}, 'hieb'), (z + .06, {}, 'halt'), (z + .8, {}, 'sanft')])); B = einmal(D, 'k4B', lambda: Kampf(D['bram'], [(0, {**BLOCK, 'x': 2.6, 'y': .2, 'dreh': -HP, 'aL': (-.1, .30)}), (z, {}), (z + .08, dict(x=2.95, rumpf=(-.1, .35, .08), kopf=(-.05, .3, .1)), 'halt')])); K.stell(t); B.stell(t); D['nilo'].gesichtsbild('schrei', (0, 0), 0); D['bram'].gesichtsbild('zu_wut' if 0 <= t - z < .3 else 'ernst', (0, 0), 0); X = [(z, (1.75, -.9, 5.6), 1.3)]; D['stern'].pose(t, X); D['funken'].pose(t, X, 1.2); D['gold'].pose(t, X, 1.0); D['spur'].pose(t, K.klinge((0, -3.35, 0), (0, -4.36, 0))); D['rb'].setz(1); ges(D, (-3, -9, 7), (.6, 0, 4), 1500); fk(t, .9, ((.6, -10.6, 2.2), (.5, 0, 4.4)), ((.7, -9.4, 2.6), (.7, 0, 4.6)), 50, .06, None, None, 1, 0, ruck(t, X, .2))
@shot('r', A1 + .30, 'nilo')
def k05(D, t, T): q = klemm((t - .05) / .35); steh(D['nilo'], 0, 0, .1, T, 0, 'schock', (0, .1), kopf=(.05 - .1 * q, .1, .1 * q), aL=(1.4 * q, -.4 * q), aR=(.4, .2), blinz=False); D['rn'].setz(.55 * q, .5, ('kopf',)); D['rn'].setz(0, .5, ('rumpf', 'armL', 'armR', 'beinL', 'beinR')); D['gold'].pose(t, [(.06, (.3, -.75, 4.5), .5)], .6); gluehen(D, (.3, -2.4, 4.5), 200 * q); ges(D, (-2.4, -4.5, 6), (0, 0, 4.4), 220); fk(t, .8, ((.25, -3.5, 4.1), (0, 0, 4.42)), ((.1, -2.8, 4.2), (0, 0, 4.46)), 40, .05, None, None, .8, 0, .06, 5)
# ------------------------------------------------ Klinge am Schild
def druck(D, t, T, s=1.0):
    z = .03 * math.sin(T * 41) * s; ROH(D['nilo'], -1.55 + z, 0, 0, HP, kopf=(-.1, 0, 0), rumpf=(.45, .1, 0), aR=(1.45, -.25), aL=(1.35, -.2), bL=.75, bR=-.8, hoch=-.42); D['nilo'].waffe.rotation_euler = (.25, 0, 0); ROH(D['bram'], 3.45 + z * .5, .2, 0, -HP, kopf=(.22, 0, 0), rumpf=(.08, 0, 0), aL=(1.25, -.05), aR=(.2, .3), bL=.35, bR=-.45, hoch=-.15); D['bram'].schild.rotation_euler = (1.25, 0, 0); D['rb'].setz(1); D['rn'].setz(.35); X = [(k * .14, (1.15, -.5, 4.0 + .3 * math.sin(k * 2.1)), .55) for k in range(12)]; D['funken'].pose(t, X, .55); return X
@shot('r', Z('S11') - .35, 'nilo', 'bram')
def k06(D, t, T): druck(D, t, T); D['nilo'].gesichtsbild('schrei', (0, -.1), 0); D['bram'].gesichtsbild('ernst', (0, .3), 0); ges(D, (-3, -7, 7), (.4, 0, 4), 1000); fk(t, 1.0, ((1.2, -11.4, 2.4), (.7, 0, 4.2)), ((1.0, -9.8, 2.8), (.6, 0, 4.4)), 50, -.05, None, None, 1, 0, .02, 0)
@shot('r', Z('S11.ende') + .15, 'bram')
def k07(D, t, T): Kampf(D['bram'], [(0, dict(x=0, y=0, dreh=-.1, aL=(.5, .35), aR=(.1, .15), rumpf=(.08, 0, 0), kopf=(.18, 0, 0)))]).stell(t); D['bram'].gesichtsbild('ernst' if t < .45 else 'traurig', (0, .2), 0); D['rb'].setz(1); gluehen(D, (-.4, -3.0, 5.6), 120); ges(D, (3.2, -6, 8), (0, 0, 6), 420); fk(t, 1.4, ((.3, -5.6, 5.3), (0, 0, 5.95)), ((.2, -4.7, 5.5), (0, 0, 6.0)), 40, .02)
# ------------------------------------------------ Kampf 2: schneller, durch den ganzen Platz
@shot('r', B0, 'nilo', 'bram')
def k08(D, t, T): b, H, B = kampf(D, t, T, 'k8', G1, -3.4, (1.9, 0), .45, 'schrei'); m = mitte(T, G1); ges(D, (-2 + m, -10, 7), (m, 0, 3.5), 2000); gewitter(D, t, [.40], 5); fk(t, 1.6, ((-6.4, -11.8, 1.2), (-.9, 0, 3.7)), ((4.6, -12.0, .9), (.9, 0, 3.8)), 55, .05, None, None, 1, 0, b * 1.2)
@shot('r', G2[0][0] - .30, 'nilo', 'bram')
def k09(D, t, T): b, H, B = kampf(D, t, T, 'k9', G2, 0, (0, -3.0), .55, 'schrei', 2.4, 0, (0, -1)); m = mitte(T, G2); D['nilo'].gesichtsbild('schrei', (0, .1), 0); gluehen(D, (-1, -1.5, 5), 200); ges(D, (-4, -9, 8), (0, 0, 4), 1500); fk(t, 1.3, ((11.4, -6.4 - m, 1.0), (0, -.4 - m, 3.9)), ((10.2, -8.4 - m, 1.8), (0, -.6 - m, 4.0)), 55, -.06, None, None, 1, 0, b * 1.2)
@shot('r', G3[0][0] - .30, 'nilo', 'bram')
def k10(D, t, T): b, H, B = kampf(D, t, T, 'k10', G3, 2.6, (-2.7, 0), .65, 'schrei', 0, -HP, (-1, 0), .15); D['krone2'].pose(T, [(z, (-3.2, 0, 0), .7) for z, _, _ in G3]); ges(D, (2, -9, 7), (-.4, 0, 3.8), 2000); gewitter(D, t, [.58], 7); fk(t, 1.0, ((4.2, -12.6, .7), (-.3, 0, 3.9)), ((3.0, -11.0, 1.0), (-.5, 0, 4.0)), 56, .06, None, None, 1, 0, b * 1.5)
@shot('r', G3[2][0] + .20, 'nilo', 'bram')
def k11(D, t, T):
    z = B1 - (G3[2][0] + .20); K = einmal(D, 'k11H', lambda: Kampf(D['nilo'], [(0, {**AUS['unten'], 'x': 2.4, 'dreh': -HP - .2, 'y': -.4}), (z, {**HIEB['unten'], 'x': 1.8}, 'hieb'), (z + .06, {}, 'halt'), (z + 1, {}, 'sanft')])); B = einmal(D, 'k11B', lambda: Kampf(D['bram'], [(0, {**BLOCK, 'x': -2.7, 'dreh': HP, 'aL': (.5, .7)}), (z, {}), (z + .10, dict(x=-3.3, rumpf=(-.25, -.3, 0), kopf=(-.25, 0, 0), aL=(.2, 1.0), aR=(-.3, .6), hoch=-.05), 'halt'), (z + .5, dict(hoch=-.5, rumpf=(.3, 0, 0), kopf=(.2, 0, 0), bL=.7, bR=-.7), 'sanft')])); K.stell(t); B.stell(t); D['nilo'].gesichtsbild('schrei', (0, 0), 0); D['bram'].gesichtsbild('zu_wut', (0, 0), 0); D['rn'].setz(.65 + .2 * klemm((t - z) / .3)); D['rb'].setz(1); X = [(z, (-1.5, -.8, 4.6), 1.5)]; D['stern'].pose(t, X, 1.2); D['funken'].pose(t, X, 1.4); D['gold'].pose(t, X, 1.2); D['spur'].pose(t, K.klinge((0, -3.35, 0), (0, -4.36, 0))); gewitter(D, t, [z + .02], 8); ges(D, (2, -9, 7), (-.6, 0, 4), 1700); fk(t, .95, ((2.4, -12.6, .9), (-.5, 0, 4.1)), ((1.4, -11.4, 1.2), (-.7, 0, 4.2)), 55, -.05, None, None, 1, 0, ruck(t, X, .28))
@shot('r', B1 + .38, 'nilo')
def k12(D, t, T): q = klemm(t / .45); K = Kampf(D['nilo'], [(0, dict(x=0, y=0, dreh=.15, hoch=-.1, rumpf=(.1, 0, 0), aR=(.7, .3))), (.45, dict(hoch=-1.55, bL=-1.45, bR=-1.45, rumpf=(.42, 0, 0), kopf=(.15, 0, 0), aR=(1.15, .15), aL=(.6, .1), w=-.6), 'hieb'), (1.2, {}, 'sanft')]); K.stell(t); D['nilo'].gesichtsbild('schock' if t < .5 else 'wut', (0, .1), 0); D['rn'].setz(.80 + .1 * q); D['krone'].pose(t, [(.43, (0, -.3, 0), .7)]); D['gold'].pose(t, [(.44, (0, -.8, 2.6), .8)], .8); gluehen(D, (0, -2.4, 3.2), 260); ges(D, (-3, -7, 6), (0, 0, 2.6), 520); fk(t, 1.0, ((1.0, -8.2, .8), (0, 0, 2.9)), ((.7, -6.4, 1.0), (0, 0, 2.9)), 50, .04, None, None, 1, 0, .10 if t > .44 else 0, 4)
@shot('r', Z('S13') - .14, 'bram', 'nilo')
def k13(D, t, T): knien(D['nilo'], -1.6, -2.4, PI - .45, 'wut', kopf=-.15); D['rn'].setz(.9); Kampf(D['bram'], [(0, dict(x=.3, y=2.6, dreh=-.05, aL=(.05, .55), aR=(.2, .15), rumpf=(.12, 0, 0), kopf=(.42, .1, 0)))]).stell(t); D['bram'].gesichtsbild('traurig', (-.2, .5), 0); D['rb'].setz(1); gluehen(D, (0, -1.0, 4.4), 260); ges(D, (4, -4, 8), (.7, 2.4, 6), 850); fk(t, 1.0, ((.3, -9.6, 1.2), (-.1, 1, 4.5)), ((.4, -8.8, 1.2), (-.1, 1, 4.7)), 54, .03)
@shot('r', Z('S13~you') - .18, 'nilo')
def k13b(D, t, T): Kampf(D['nilo'], [(0, dict(x=0, y=0, dreh=.05, hoch=-1.55, bL=-1.45, bR=-1.45, rumpf=(.35, 0, 0), kopf=(.05, 0, .05), aR=(1.1, .2), aL=(.5, .1), w=-.6))]).stell(t); D['nilo'].gesichtsbild('traurig' if t < .9 else 'zu_wut', (0, .1 - .3 * klemm(t)), 0); D['rn'].setz(.9 + .1 * klemm(t / 1.2)); gluehen(D, (.2, -2.6, 3.0), 170 + 50 * math.sin(T * 8)); ges(D, (-2.4, -4.8, 4.6), (0, 0, 2.8), 230); fk(t, 1.8, ((.4, -4.2, 2.5), (0, -.3, 2.85)), ((.15, -3.1, 2.6), (0, -.3, 2.95)), 42, .03)
@shot('r', Z('S14') - .20, 'nilo')
def k14(D, t, T): K = Kampf(D['nilo'], [(0, dict(x=0, y=0, dreh=0, hoch=-1.5, bL=-1.3, bR=-1.4, rumpf=(.4, 0, 0), kopf=(-.2, 0, 0), aR=(1.1, .2), aL=(.2, .3), w=-.4)), (.55, dict(hoch=-.15, bL=.4, bR=-.5, rumpf=(.15, .2, 0), kopf=(-.1, 0, 0), aR=(.7, .35), aL=(-.3, .5), w=.3), 'sanft'), (1.4, dict(rumpf=(.3, .35, 0), hoch=-.35, bL=.6, bR=-.7, aR=(-.4, .35), w=1.1), 'aus')]); K.stell(t); D['nilo'].gesichtsbild('schrei', (0, 0), 0); D['rn'].setz(1); gluehen(D, (0, -2.6, 3.6), 380 + 90 * math.sin(T * 13)); gewitter(D, t, [.25, 1.25], 7); ges(D, (-3, -7, 6), (0, 0, 3.6), 600); fk(t, 1.6, ((.9, -8.6, .7), (0, 0, 3.4)), ((.5, -6.4, .9), (0, 0, 3.9)), 50, -.06, None, None, 1, 0, .03, 0)
# ------------------------------------------------ Der Sprung
SPR = Z('S14.ende') + .22
@shot('r', SPR, 'nilo', 'bram', 'br_')
def k15(D, t, T):
    v = .62; q = klemm((t - .12) / v); K = einmal(D, 'spr', lambda: Kampf(D['nilo'], [(0, dict(x=-1.2, y=-7.5, dreh=PI, hoch=-.75, bL=1.0, bR=-.6, rumpf=(.6, 0, 0), aR=(-.7, .3), aL=(-.6, .4), w=1.0)), (.12, {}), (.12 + v, dict(y=-2.2, hoch=8.2, bL=.6, bR=-1.0, rumpf=(-.3, .3, 0), kopf=(.2, 0, 0), aR=(2.8, .2), aL=(1.6, .6), w=-.2), 'aus'), (3, dict(y=-1.6, hoch=9.0), 'aus')])); K.stell(t); D['nilo'].gesichtsbild('schrei', (0, 0), 0); D['rn'].setz(1); steh(D['bram'], .3, 6.5, 0, T, 1, 'schock', (0, -.4), kopf=(-.35 * q, 0, 0), aL=(.5, .4)); D['rb'].setz(1); D['krone'].pose(t, [(.14, (-1.2, -7.5, 0), 1.3)]); D['br'].pose((-1.2, -7.5, 0), t - .13, .6, 0); gluehen(D, (-1.2, -8.5, 2 + 9 * q), 700); ges(D, (3, -8, 9), (.3, 6, 5), 1200); gewitter(D, t, [.5], 8); fk(t, 1.3, ((1.2, -15.6, .8), (-.6, 0, 4.4)), ((.9, -14.4, .7), (-.6, 0, 7.4)), 62, .04, None, None, 1, 0, .16 if t > .13 else 0, 5)
@shot('r', Z('S15') - .22, 'nilo')
def k16(D, t, T):
    K = Kampf(D['nilo'], [(0, dict(x=0, y=0, dreh=.1, hoch=13, bL=.7, bR=-1.0, rumpf=(-.35, .4, 0), kopf=(.28, -.2, 0), aR=(2.55, .25), aL=(1.5, .7), w=.75)), (.75, {}, 'sanft'), (1.35, dict(rumpf=(-.45, .5, 0), hoch=12.6, w=.45), 'aus')]); K.stell(t); D['nilo'].gesichtsbild('schrei', (0, .5), 0); D['rn'].setz(1); gluehen(D, (.3, -2.6, 16.4), 420 + 120 * math.sin(T * 17)); D['gold'].pose(t, [(.10 + .25 * k, (.2, -.6, 16), .7) for k in range(5)], 1.0); gewitter(D, t, [.18, .85], 9); ges(D, (-3, -7, 15), (0, 0, 16), 650); fk(t, 1.3, ((1.5, -11.0, 12.6), (-.2, 0, 17.4)), ((.8, -9.0, 13.0), (-.2, 0, 17.6)), 58, -.10, None, None, 1, 0, .03, 0)
@shot('r', Z('S15.ende') - .10, 'bram')
def k17(D, t, T):
    q = sanft((t - .18) / .5); f = klemm((t - .12) / .45); B = D['bram']; ROH(B, 0, 0, 0, 0, kopf=(-.42, 0, 0), rumpf=(-.12 * q, 0, 0), aL=(.7 - .4 * q, .3 + 1.0 * q), aR=(.2 + .1 * q, .2 + 1.1 * q), bL=.05, bR=-.05); B.gesichtsbild('laecheln' if t > .35 else 'ernst', (0, -.4), 1 if t > .85 else 0); D['rb'].setz(1); M = B.schild; M.location = (-.25, -.9 * f, -1.25 - 2.6 * f * f); M.rotation_euler = (.7 + 1.0 * f, 0, .3 * f); D['krone'].pose(t, [(.57, (1.6, -1.6, 0), 1.0)]); gewitter(D, t, [.05, .70], 9); gluehen(D, (0, -3.6, 9.5), 1500 * klemm((t - .3) / .9)); ges(D, (-3.4, -8, 9), (0, 0, 5), 900); fk(t, 1.6, ((.9, -11.6, 1.0), (0, 0, 4.7)), ((.4, -9.0, 1.3), (0, 0, 5.2)), 54, .02)
@shot('r', Z('S15.ende') + 1.12, 'nilo', 'bram')
def k18(D, t, T):
    q = klemm(t / .62); ROH(D['bram'], 0, 1.5, 0, 0, kopf=(-.45, 0, 0), rumpf=(-.15, 0, 0), aL=(.3, 1.35), aR=(.3, 1.35)); D['bram'].gesichtsbild('zu', (0, 0), 0); zeig(D['bram'].schild, False); D['rb'].setz(1); D['rn'].setz(1); H = 9.0 - 6.2 * q ** 1.6; ROH(D['nilo'], 0, -5.8 + 3.6 * q, 0, PI, kopf=(.3, 0, 0), rumpf=(.1 + .4 * q, 0, 0), aR=(2.8 - .9 * q, .05), aL=(1.2, .7), bL=.6, bR=-.9, hoch=H); D['nilo'].waffe.rotation_euler = (.0 + .7 * q, 0, 0); gluehen(D, (0, -3.5 + 2 * q, H + 3), 2200); D['blitz'].data.energy = 10 * q ** 3; ges(D, (4, -8, 9), (0, 1, 6), 1100); fk(t, .75, ((2.4, -15.4, 1.0), (0, 0, 6.9)), ((1.8, -13.6, 1.0), (0, 0, 5.6)), 64, .08, None, None, 1, 0, .05, 0)
start(1.80)
