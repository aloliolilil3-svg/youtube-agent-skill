"""Never Blink (566), Teil 1: Wer zuerst blinzelt, bleibt im Spiegel. Marn kämpft gegen ihr eigenes Bild – und merkt, auf welcher Seite sie steht."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.spiegelwelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
A0 = Z('S10.ende') + .12; B0 = Z('S12.ende') + .12; C0 = Z('S15.ende') + .15; D0 = Z('S19.ende') + .12
SANDZ = Z('S13') + .35; BRUCH = D0 + 1.05
if '--schnitte' in sys.argv: print('A0', round(A0, 2), 'B0', round(B0, 2), 'C0', round(C0, 2), 'D0', round(D0, 2), 'BRUCH', round(BRUCH, 2))
def nahm(D, t, T, au, blick=(0, 0), kopf=(0, 0, 0), a=((.5, -4.4, 4.0), (0, 0, 4.35)), b=((.2, -3.3, 4.15), (0, 0, 4.42)), d=1.4, fov=42, F='marn', watt=250, seite=-1, wort=0, sch=(-1.6, 7.0, 5.4), **k):
    """Großaufnahme; hinter Marn hängt ein verkehrtes Schild, hinter Glas ein richtiges"""
    k.setdefault('blinz', False); steh(D[F], 0, 0, k.pop('dreh', .08), T, 0, au, blick, kopf=kopf, **k); D[F].waffe.rotation_euler = (.35, 0, 0) if hasattr(D[F], 'waffe') else 0
    if sch: tafel(D, wort, *sch, verkehrt=F == 'marn', gr=1.0)
    ges(D, (2.6 * seite, -4.8, 6.2), (0, 0, 4.4), watt); fk(t, d, a, b, fov, .03 * seite, None, None, .9)
# ------------------------------------------------ Die Regel
@shot('s', 0.0, 'mann', 'mann2', 'tor')
def s01(D, t, T):
    torlage(D, 0, .4); glas_auf(D); q = sanft(klemm((t - .35) / 1.5)); r = math.sin(t * 19) * .05
    D['mann'].pose(.1, -1.0 + 2.6 * q, dreh=.10 + r, rumpf=(-.34 - .1 * q, r, .06), kopf=(-.05 - .15 * q, r * 2, .10), aL=(1.95 + r * 3, .42), aR=(1.65 - r * 3, .55), bL=.75 - .2 * q + r, bR=.30 - r, hoch=-.12); D['mann'].gesichtsbild('schrei', (0, 0), 0)
    D['mann2'].pose(-.15, 1.05 + 2.6 * q, dreh=.0, rumpf=(.12, 0, 0), kopf=(-.02, .18, .08), aL=(1.62, -.02), aR=(1.62, -.05), bL=-.25, bR=.35); D['mann2'].gesichtsbild('kalt', (0, .1), 0)
    D['wellen'].pose(t + .3, (0, .4, 4.2), (0, .5, 1.0, 1.5), 3.4); minz(D, (.3, -1.6, 6.4), 260); ges(D, (-2.8, -7.5, 6), (0, 0, 4.2), 760); D['krone'].pose(t, [(.02, (0, -1.6, 0), .6)]); gewitter(D, t, [.0], 4); fk(t, 1.9, ((.9, -7.6, 3.0), (.05, 0, 4.05)), ((.3, -7.0, 3.5), (0, .5, 4.2)), 52, -.05, None, None, 1, 0, .06, 5)
@shot('s', Z('S01~faces') - .05, 'mann', 'mann2', 'tor')
def s01b(D, t, T):
    torlage(D, 0, .4); glas_auf(D); q = sanft(t / 1.1); D['mann'].pose(.1, 1.5 + 1.2 * q, dreh=.1, rumpf=(-.2, 0, 0), kopf=(-.1, 0, .1), aL=(1.9, .3), aR=(1.8, .4), bL=.4, bR=.2); D['mann'].gesichtsbild('schrei', (0, 0), 0); D['mann2'].pose(1.35 - .5 * q, 2.4 - 3.9 * q, dreh=.0, aL=(.5 * q, .1), aR=(-.4 * q, .1), bL=.5 * math.sin(PI * q), bR=-.5 * math.sin(PI * q), kopf=(.05, .1, 0)); D['mann2'].gesichtsbild('kalt', (0, 0), 0)
    D['wellen'].pose(t, (-1.0, .4, 3.6), (.15, .45, .8), 3.0); minz(D, (0, -1.2, 5), 240); ges(D, (3, -9, 7), (0, 0, 4.2), 900); fk(t, 1.2, ((-1.2, -10.4, 1.6), (0, 0, 4.6)), ((-.7, -9.6, 1.9), (0, 0, 4.7)), 56, .04)
@shot('s', Z('S02') - .12, 'mann', 'mann2', 'tor')
def s02(D, t, T):
    torlage(D, 0, .2); glas_auf(D); p = [.25, .60, .95, 1.3]; r = max([math.exp(-14 * (t - z)) for z in p if t >= z] or [0]); D['mann'].pose(.75, 1.25, dreh=-.05, rumpf=(.22, 0, 0), kopf=(-.05, 0, .06), aL=(2.15 - .25 * r, -.05), aR=(1.85 + .25 * r, .02)); D['mann'].gesichtsbild('schrei', (0, 0), 0)
    steh(D['mann2'], 1.55, -1.7, .12, T, 0, 'kalt' if t < 1.0 else 'laecheln', (0, .05), kopf=(.05 - .05 * sanft(t), 0, -.12 * sanft(t / 1.2)), blinz=False); D['wellen'].pose(t, (.5, .2, 5.0), p, 1.6); minz(D, (1.2, -.6, 6.0), 210); ges(D, (-3, -7.5, 6.5), (-.4, -.8, 4.3), 560); fk(t, 1.5, ((.1, -9.0, 3.1), (-.25, 0, 4.2)), ((.0, -7.6, 3.5), (-.25, 0, 4.35)), 50, -.03)
@shot('s', Z('S02~stays') - .06, 'mann', 'tor')
def s02b(D, t, T): torlage(D, 0, -.9); glas_auf(D); r = math.exp(-9 * max(0, t - .1)); D['mann'].pose(0, 0, dreh=0, rumpf=(.15, 0, 0), kopf=(-.02, 0, .08), aL=(2.35, -.02), aR=(2.35, .02)); D['mann'].gesichtsbild('weint' if t > .35 else 'angst', (0, 0), 0); D['wellen'].pose(t, (0, -.9, 4.6), (.08,), 1.8); minz(D, (0, -2.0, 5.4), 90); ges(D, (-2.4, -4.6, 5.6), (0, 0, 4.4), 210); fk(t, 1.0, ((.35, -5.2, 4.2), (0, 0, 4.5)), ((.1, -4.3, 4.35), (0, 0, 4.55)), 44, .04)
@shot('s', Z('S03') - .10, 'orlo')
def s03(D, t, T): e = Z('S03.ende') - T; q = math.sin(T * 31) * .012; steh(D['orlo'], 0, 0, .05, T, 0, 'angst' if t < .7 else 'schock', (q * 3, 0), kopf=(.02 + q, q, .03), blinz=False); D['orlo'].gesichtsbild('angst' if t < .5 else 'schock', (0, 0), klemm((.20 - e) / .12)); tafel(D, 0, 1.7, 7, 4.6, True); minz(D, (1.4, -2.4, 3.4), 60); ges(D, (-2.0, -3.6, 4.6), (0, 0, 3.5), 150); fk(t, 1.3, ((.3, -3.0, 3.35), (0, 0, 3.55)), ((.08, -1.95, 3.5), (0, 0, 3.62)), 42, -.04, None, None, .7)
# ------------------------------------------------ Der Wächter
@shot('s', Z('S03.ende') - .02, 'waechter', 'marn', 'tor')
def s04(D, t, T):
    torlage(D, 0, 10.5, 0, 1.12); steh(D['waechter'], 1.0, 5.2, -.06, T, 0, 'kalt', (.05, .5), kopf=(.16, .05, 0), aL=(.08, .14), aR=(.08, .14), blinz=False); steh(D['marn'], 2.1, -2.6, PI + .1, T, 1, 'ernst', aR=(.25, .15)); D['marn'].waffe.rotation_euler = (.25, 0, 0); minz(D, (0, 8.8, 9), 700); gewitter(D, t, [.0, .55], 9); ges(D, (4, -4, 9), (1, 5, 6.5), 1250); D['wellen'].pose(t, (0, 10.3, 6), (0.0,), 5.0); fk(t, 1.3, ((1.4, -12.6, 1.1), (.1, 4, 5.6)), ((1.1, -11.4, 1.0), (.1, 4, 6.0)), 58, .04, None, None, 1, 0, .10, 5)
@shot('s', Z('S04') - .16, 'waechter')
def s04b(D, t, T): steh(D['waechter'], 0, 0, .06, T, 0, 'kalt', (0, .1), kopf=(.10, 0, .05), blinz=False); minz(D, (1.9, -2.2, 5.0), 120); ges(D, (-3.0, -6.2, 8), (0, 0, 6), 420); fk(t, 1.0, ((.5, -5.9, 5.4), (0, 0, 6.15)), ((.2, -4.6, 5.7), (0, 0, 6.2)), 44, -.04)
@shot('s', Z('S05') - .18, 'marn')
def s05(D, t, T): q = sanft((t - .1) / .5); nahm(D, t, T, 'wut', (0, -.2 - .3 * q), (.10 - .22 * q, 0, .03), d=1.3)
@shot('s', Z('S06') - .16, 'waechter', 'marn')
def s06(D, t, T): q = sanft(t / .9); steh(D['waechter'], .5, 2.4, -.15, T, 0, 'kalt', (-.15, .5), kopf=(.24, -.1 * q, 0), aR=(.15 + 1.25 * q, .35), aL=(.08, .14), blinz=False); steh(D['marn'], 2.0, -2.3, PI + .35, T, 1, 'wut', aR=(.35, .15)); D['marn'].waffe.rotation_euler = (.3, 0, 0); minz(D, (3.0, 0, 5), 200); ges(D, (3.6, -5, 8.5), (.5, 2.4, 6.2), 900); fk(t, 1.6, ((1.3, -9.6, 1.5), (-.2, 1.5, 5.0)), ((1.0, -8.4, 1.6), (-.1, 1.5, 5.3)), 54, .03)
# ------------------------------------------------ Das Spiegelbild
@shot('s', Z('S06.ende') + .16, 'marn', 'glas', 'tor')
def s07(D, t, T):
    torlage(D, 0, 0); glas_auf(D); q = klemm(t / 1.0); y = 5.6 - 2.6 * q; lauf(D['marn'], 1.35, -y, PI, T, 7.5, .45 * (1 - q * .7), 'ernst'); lauf(D['glas'], -1.15, y, 0, T, 7.5, .45 * (1 - q * .7), 'kalt'); [setattr(D[k].waffe, 'rotation_euler', (.25, 0, 0)) for k in ('marn', 'glas')]; tafel(D, 1, 2.2, 10, 8.2, False); D['wellen'].pose(t, (-.6, 0, 4.2), (.55,), 2.6); minz(D, (-.6, -.8, 6.5), 300); ges(D, (3.4, -7, 7), (-1, 2, 4.3), 800); fk(t, 1.3, ((2.1, -11.8, 2.0), (-.3, 0, 4.4)), ((1.7, -10.2, 2.6), (-.4, 0, 4.5)), 54, -.03)
@shot('s', Z('S07') - .14, 'glas', 'tor')
def s07b(D, t, T): torlage(D, 0, -1.0); glas_auf(D); D['wellen'].pose(t, (0, -1.0, 4.3), (.05,), 2.2); minz(D, (.9, -2.0, 5.2), 70); nahm(D, t, T, 'kalt' if t < .45 else 'laecheln', (0, 0), (.03, 0, -.08), ((-.4, -4.8, 4.1), (0, 0, 4.4)), ((-.15, -3.8, 4.25), (0, 0, 4.45)), 1.1, F='glas', wort=0, sch=(1.7, 7, 5.6), seite=1, dreh=-.05)
@shot('s', Z('S08') - .16, 'marn')
def s08(D, t, T): nahm(D, t, T, 'ernst' if t < .5 else 'wut', (0, 0), (.06, 0, .05), d=1.3, wort=2, sch=(1.6, 7, 5.6), dreh=.10)
@shot('s', Z('S09') - .14, 'marn', 'glas', 'tor')
def s09(D, t, T):
    torlage(D, 0, 4.9, HP); q = sanft(t / 1.1); K = [(0, dict(x=1.75 - .45 * q, y=0, dreh=-HP + .30, rumpf=(.18 * q, 0, 0), kopf=(-.02, 0, 0), aL=(.1 + 1.25 * q, .05), aR=(.12, .16), w=.2))]; beide(D, K, ('wut', 'kalt')); D['wellen'].pose(t, (0, -.2, 4.1), (.55, .95), 1.6, HP); minz(D, (0, -1.6, 5.4), 170); ges(D, (0, -8, 7), (0, 0, 4.3), 620); fk(t, 1.2, ((.5, -9.2, 3.4), (0, 0, 4.1)), ((.1, -7.4, 3.7), (0, 0, 4.25)), 48, .02)
@shot('s', Z('S10') - .16, 'marn')
def s10(D, t, T): q = klemm((t - .5) / .4); K = Kampf(D['marn'], [(0, dict(x=0, y=0, dreh=.1, aR=(.6, .3), aL=(-.2, .4), rumpf=(.18, 0, 0), kopf=(-.05, 0, 0), w=.3)), (.55, {}), (1.0, dict(aR=(2.7, .25), rumpf=(-.2, .35, 0), kopf=(.1, -.2, 0), w=-.2, bL=.4, bR=-.5, hoch=-.12), 'aus')]); K.stell(t); D['marn'].gesichtsbild('schrei', (0, 0), 0); tafel(D, 0, -1.9, 7, 6.2, True); gewitter(D, t, [.6], 6); ges(D, (-2.8, -5.6, 6.2), (0, 0, 4.4), 380); fk(t, 1.2, ((.5, -4.4, 3.7), (0, 0, 4.45)), ((.3, -6.0, 3.2), (0, 0, 4.6)), 46, .05, None, None, 1, 0, .02, 0)
# ------------------------------------------------ Kampf 1: alles doppelt
F1 = [(.42, 'oben', 0.0), (.80, 'quer', .10), (1.12, 'rueck', .16)]; F2 = [(.34, 'unten', .05), (.70, 'oben', .15), (1.0, 'quer', .20)]
@shot('s', A0, 'marn', 'glas', 'tor')
def k01(D, t, T): torlage(D, 0, 9.5); b = paar(D, t, T, 'k1', F1); ges(D, (-1, -10, 7), (0, 0, 3.6), 1900); minz(D, (0, -1.5, 5), 260); fk(t, 1.3, ((-3.6, -11.8, .9), (0, 0, 3.8)), ((1.2, -11.6, 1.2), (0, 0, 3.8)), 53, .04, None, None, 1, 0, b)
@shot('s', A0 + 1.28, 'marn', 'glas', 'tor')
def k02(D, t, T): torlage(D, 0, 9.5); b = paar(D, t, T, 'k2', F2, 2.6, 0, 1.0, ('schrei', 'kalt')); D['krone2'].pose(t, [(.34, (0, -1, 0), 1.0)]); gewitter(D, t, [.70], 6); ges(D, (2, -9, 6), (0, 0, 3.6), 1800); minz(D, (0, -1.5, 4), 300); fk(t, 1.1, ((4.4, -10.6, .6), (0, 0, 3.9)), ((2.4, -9.6, .8), (0, 0, 4.1)), 55, -.07, None, None, 1, 0, b * 1.3)
def kreuz(D, t, T, au, x=2.05, watt=420):
    z = .02 * math.sin(T * 43); H = [(0, dict(x=x + z, y=0, dreh=-HP + .18, rumpf=(.36, .1, 0), kopf=(-.22, 0, 0), aR=(1.50, -.18), aL=(1.35, -.25), bL=.7, bR=-.75, hoch=-.38, w=.55))]; beide(D, H, au); D['funken'].pose(t, [(k * .16, (.0, -.6, 5.0 + .2 * math.sin(k * 2.1)), .5) for k in range(14)], .5)
@shot('s', Z('S11') - .40, 'marn', 'glas', 'tor')
def k03(D, t, T): torlage(D, 0, 9.5); kreuz(D, t, T, ('wut', 'kalt')); minz(D, (0, -1.6, 5.2), 190); ges(D, (.6, -7, 7), (.6, 0, 4.2), 620); q = sanft(t / 2.0); fk(t, 2.0, ((-.6, -9.4, 2.6), (0, 0, 4.0)), ((.5, -7.0, 3.4), (.35, 0, 4.2)), 48, -.03, None, None, 1, 0, .015, 0)
@shot('s', Z('S11~I') + .35, 'glas')
def k03b(D, t, T): nahm(D, t, T, 'laecheln', (-.1, 0), (.02, 0, .08), ((-.5, -4.0, 4.2), (0, 0, 4.42)), ((-.2, -3.3, 4.3), (0, 0, 4.45)), 1.0, F='glas', wort=1, sch=(-1.8, 7.5, 5.8), seite=1, rumpf=(.2, 0, 0), aR=(1.2, 0))
@shot('s', Z('S12') - .14, 'marn')
def s12(D, t, T): q = sanft((t - .55) / .6); nahm(D, t, T, 'ernst' if t < .6 else 'high_grinst' if False else 'laecheln', (0, 0), (.10 - .1 * q, 0, .10 * q), d=1.9, wort=3, sch=(-1.9, 7.5, 5.7), aR=(.9, .3), rumpf=(.12, 0, 0))
# ------------------------------------------------ Kampf 2: Sand
F3 = [(.36, 'quer', 0.0), (.66, 'rueck', .1), (.94, 'oben', .15), (1.26, 'unten', .2)]
@shot('s', B0, 'marn', 'glas', 'tor')
def k04(D, t, T): torlage(D, 0, 9.5); b = paar(D, t, T, 'k4', F3, 2.65, 0, 1.0, ('schrei', 'wut')); ges(D, (-1, -10, 7), (0, 0, 3.6), 1900); minz(D, (0, -1.5, 5), 260); a = -.55 + .75 * sanft(t / 1.5); fk(t, 1.5, ((12.2 * math.sin(a), -12.0 * math.cos(a), 1.1), (0, 0, 3.8)), ((12.2 * math.sin(a), -12.0 * math.cos(a), 1.6), (0, 0, 3.9)), 53, .05, None, None, 1, 0, b * 1.1)
def sand(D, t, seite, z0, farbe=None):
    """Handvoll Sand fliegt; dieselben Steinchen wie Brocken, klein"""
    B = D['br']; q = t - z0; u = klemm(q / .25); B.w.scale = (.42,) * 3; B.pose((seite * (2.2 - 3.6 * u), -.5, 3.4 + .6 * math.sin(PI * u)), max(-.01, q) if q > 0 else -1, .55, .35)
@shot('s', Z('S13') - .14, 'marn', 'br_')
def k05(D, t, T):
    z = SANDZ - (Z('S13') - .14); K = Kampf(D['marn'], [(0, dict(x=0, y=0, dreh=.25, rumpf=(.35, .5, 0), aL=(-.5, .5), aR=(.7, .4), bL=.6, bR=-.6, hoch=-.35, kopf=(-.25, -.3, 0), w=.4)), (z - .02, dict(aL=(-.8, .6), rumpf=(.3, .7, 0)), 'aus'), (z + .10, dict(aL=(1.75, -.1), rumpf=(.25, -.4, 0), kopf=(-.15, .2, 0)), 'hieb'), (z + .6, {}, 'halt')]); K.stell(t); D['marn'].gesichtsbild('schrei', (0, 0), 0); q = t - z - .06; B = D['br']; B.w.scale = (.55,) * 3; B.pose((.6, -2.0 - 6 * max(0, q), 4.2), q if q > 0 else -1, .8, .30); tafel(D, 0, -1.9, 7, 6.2, True); ges(D, (-3, -6.5, 6.5), (0, 0, 4), 560); fk(t, .8, ((.8, -7.4, 2.6), (0, 0, 3.9)), ((.6, -6.8, 2.8), (0, 0, 4.0)), 48, .05, None, None, 1, 0, .10 if q > 0 else 0, 5)
@shot('s', Z('S13.ende') + .02, 'glas', 'br_')
def k06(D, t, T): q = klemm(t / .10); B = D['br']; B.w.scale = (.40,) * 3; B.pose((0, -.95, 4.55), t - .06, .75, .45); r = math.exp(-7 * max(0, t - .06)) if t > .06 else 0; steh(D['glas'], 0, 0, 0, T, 0, 'kalt', (0, 0), kopf=(-.16 * r, .08 * r, .05), blinz=False); tafel(D, 1, 1.8, 7.5, 5.8, False); minz(D, (1.4, -2.2, 5), 60); ges(D, (2.4, -4.6, 6), (0, 0, 4.4), 260); fk(t, .9, ((.2, -4.2, 4.2), (0, 0, 4.42)), ((.0, -3.0, 4.4), (0, 0, 4.5)), 42, .03, None, None, .8, 0, .05, 6)
@shot('s', Z('S14') - .14, 'glas')
def k06b(D, t, T): nahm(D, t, T, 'kalt', (0, 0), (.02, 0, .22 * sanft(t / .6)), ((-.3, -3.4, 4.3), (0, 0, 4.45)), ((-.1, -2.3, 4.42), (0, 0, 4.5)), 1.0, 40, F='glas', wort=1, sch=(1.8, 7.5, 5.8), seite=1)
@shot('s', Z('S15') - .14, 'marn', 'br_')
def k07(D, t, T): B = D['br']; B.pose((0, 0, -20), -1); nahm(D, t, T, 'schrei', (0, 0), (-.08, 0, -.05), ((.4, -4.0, 4.0), (0, 0, 4.42)), ((.1, -2.7, 4.25), (0, 0, 4.5)), .7, 44, wort=0, sch=(-1.8, 7, 5.8), rumpf=(.25, 0, 0), aL=(-.4, .5), aR=(.8, .35)); gewitter(D, t, [.10], 6)
# ------------------------------------------------ Kampf 3: in der Luft
@shot('s', C0, 'marn', 'glas', 'tor')
def k08(D, t, T):
    torlage(D, 0, 11, 0, 1.15); z = .78; H = [(0, dict(x=5.0, y=0, dreh=-HP, rumpf=(.45, 0, 0), aR=(-.6, .3), aL=(-.5, .5), bL=.8, bR=-.7, hoch=-.55, w=1.0)), (.14, {}), (z - .16, dict(x=2.9, hoch=4.6, rumpf=(-.3, .35, 0), kopf=(.1, -.2, 0), aR=(2.75, .15), aL=(1.4, .5), bL=.9, bR=-.9, w=-.2), 'aus'), (z, dict(x=2.35, hoch=4.9, **{k: v for k, v in HIEB['oben'].items() if k != 'hoch'}), 'hieb'), (z + .45, dict(x=2.45, hoch=4.7), 'halt'), (z + .95, dict(x=3.4, hoch=-.55, rumpf=(.4, 0, 0), bL=.9, bR=-.7, aR=(.9, .3), aL=(-.5, .5)), 'gleich'), (z + 1.4, dict(hoch=-.2, rumpf=(.15, 0, 0)), 'sanft')]; beide(D, H, ('schrei', 'wut')); X = [(z, (0, -.5, 9.9), 1.5)]; D['stern'].pose(t, X, 1.3); D['funken'].pose(t, X, 1.4); D['krone'].pose(t, [(.15, (-5, 0, 0), 1.0), (z + .95, (-3.4, 0, 0), 1.1)]); D['krone2'].pose(t, [(.15, (5, 0, 0), 1.0), (z + .95, (3.4, 0, 0), 1.1)]); gewitter(D, t, [z], 10); minz(D, (0, -1.5, 9.5), 500); ges(D, (0, -11, 7), (0, 0, 6), 2100); u = klemm((t - .1) / .6) - klemm((t - z - .5) / .5); fk(t, 1.8, ((-1.4, -13.6, .7), (0, 0, 4.0 + 2.6 * u)), ((1.0, -13.2, .9), (0, 0, 4.0 + 2.6 * u)), 60, .05, None, None, 1, 0, max(ruck(t, X, .25), .10 * math.exp(-8 * (t - z - .95)) if t > z + .95 else 0))
F4 = [(.22, 'quer', 0.0), (.48, 'rueck', .1), (.76, 'oben', .15)]
@shot('s', C0 + 1.80, 'marn', 'glas', 'tor')
def k09(D, t, T): torlage(D, 0, 9.5); b = paar(D, t, T, 'k9', F4, 2.6, 0, 1.1, ('schrei', 'schrei')); D['krone2'].pose(t, [(.48, (0, -1, 0), .9)]); gewitter(D, t, [.48], 6); minz(D, (0, -1.5, 5), 300); ges(D, (-2, -9, 6), (0, 0, 3.6), 1800); fk(t, .9, ((-4.0, -9.8, .7), (0, 0, 4.0)), ((-1.6, -8.8, 1.0), (0, 0, 4.2)), 55, .08, None, None, 1, 0, b * 1.4)
@shot('s', Z('S16') - .16, 'marn', 'glas')
def s16(D, t, T): kreuz(D, t, T, ('zu_wut' if False else 'wut', 'laecheln'), 1.95); minz(D, (.4, -1.8, 5.2), 120); ges(D, (1.4, -5.5, 6.2), (.9, 0, 4.4), 400); fk(t, 1.5, ((.5, -6.6, 3.8), (.55, 0, 4.3)), ((.7, -5.2, 4.1), (.80, 0, 4.4)), 46, .03, None, None, 1, 0, .012, 0)
@shot('s', Z('S17') - .14, 'marn')
def s17(D, t, T): nahm(D, t, T, 'wut', (0, 0), (.04, 0, -.06), ((-.4, -3.6, 4.2), (0, 0, 4.42)), ((-.15, -2.5, 4.35), (0, 0, 4.48)), .9, 40, wort=2, sch=(1.7, 7, 5.8))
@shot('s', Z('S18') - .16, 'glas', 'waechter')
def s18(D, t, T): steh(D['waechter'], 2.0, 7.0, -.15, T, 0, 'kalt', (-.1, .4), blinz=False); tafel(D, 1, -2.4, 11, 8.5, False); minz(D, (-1.6, -2.4, 5), 50); nahm(D, t, T, 'kalt' if t < .8 else 'laecheln', (0, .05), (.06, 0, .10), ((-.9, -5.0, 3.9), (.15, 0, 4.5)), ((-.5, -4.0, 4.1), (.10, 0, 4.5)), 1.7, 46, F='glas', sch=None, seite=1)
@shot('s', Z('S19') - .16, 'marn')
def s19(D, t, T): nahm(D, t, T, 'schrei', (0, 0), (-.10, 0, .05), ((.6, -5.2, 3.4), (0, 0, 4.4)), ((.1, -3.0, 4.0), (0, 0, 4.5)), 1.1, 46, wort=0, sch=(-1.8, 7, 6.0), rumpf=(.28, 0, 0), aL=(-.6, .6), aR=(.9, .5), watt=330); gewitter(D, t, [.05, .55], 9); D['krone'].pose(t, [(.1, (0, -.6, 0), .7)])
# ------------------------------------------------ Der Spiegel bricht
@shot('s', D0, 'marn', 'glas', 'tor')
def k10(D, t, T):
    torlage(D, 0, 0); glas_auf(D, T < BRUCH); z = BRUCH - D0; q = klemm(t / z); f = lambda F, v: (lauf(F, 0 if v > 0 else 0, (-1 if v < 0 else 1) * (11 - 8.4 * q), PI if v < 0 else 0, T, 15, .95, 'schrei', arme=(-.5, 1.6), rumpf=.35)); f(D['marn'], -1); f(D['glas'], 1); [setattr(D[k].waffe, 'rotation_euler', (.9, 0, 0)) for k in ('marn', 'glas')]; tafel(D, 1, 3.2, 12, 9.0, False); minz(D, (0, -1, 5), 200 + 700 * q ** 3); gewitter(D, t, [.3], 7); ges(D, (5, -8, 8), (0, 0, 4), 1100); D['krone'].pose(t, [(.2 * k, (0, -11 + 8.4 * .2 * k / z, 0), .6) for k in range(6)]); a = -1.05; fk(t, 1.05, ((13.0 * math.sin(a), -13 * math.cos(a), 1.2), (0, -1.5, 4.2)), ((9.6 * math.sin(a + .15), -9.6 * math.cos(a + .15), 1.6), (0, -.4, 4.3)), 58, -.05)
@shot('s', BRUCH, 'marn', 'tor')
def k11(D, t, T):
    torlage(D, 0, 0); zeig_(D['sp'], False); zeig_(D['gl'], False); K = Kampf(D['marn'], [(0, dict(x=0, y=1.8, dreh=0, rumpf=(.3, .4, 0), kopf=(-.2, -.2, 0), aR=(1.5, .1), aL=(-.6, .6), bL=.9, bR=-.8, w=1.3, hoch=.8)), (1.0, dict(y=-2.6, hoch=1.6, rumpf=(.5, .5, 0), bL=1.1, bR=-1.0), 'aus')]); K.stell(t); D['marn'].gesichtsbild('schrei' if t < .6 else 'schock', (0, 0), 0); D['scherben'].pose(t + .02, (0, 0, 0), (0, -1, .15), .62, False, 2.2, .9); X = [(0, (0, -.4, 5.4), 1.8)]; D['stern'].pose(t, X, 1.6); D['wellen'].pose(t, (0, 0, 5), (0,), 6); minz(D, (0, -2, 5), 900 * math.exp(-2.5 * t)); gewitter(D, t, [0], 12); ges(D, (-3, -10, 6), (0, -1, 4.6), 1300); fk(t, 1.1, ((.8, -12.4, 2.0), (0, 0, 4.9)), ((.5, -11.2, 2.2), (0, 0, 5.1)), 56, .06, None, None, 1, 0, .22 * math.exp(-5 * t), 0)
# ------------------------------------------------ Die Halle
@shot('h', BRUCH + .98, 'marn', 'br_')
def h01(D, t, T):
    D['br'].pose((0, 0, -20), -1); K = Kampf(D['marn'], [(0, dict(x=0, y=0, dreh=.1, hoch=2.2, bL=.7, bR=-.6, rumpf=(.3, 0, 0), aR=(1.0, .4), aL=(-.5, .6), w=.8)), (.22, dict(hoch=-1.5, bL=-1.35, bR=-1.40, rumpf=(.40, 0, 0), kopf=(.0, 0, 0), aR=(1.1, .2), aL=(.6, .2), w=-.6), 'hieb'), (.7, {}, 'halt'), (1.5, dict(rumpf=(.12, 0, 0), kopf=(-.25, .35, 0)), 'sanft')]); K.stell(t); D['marn'].gesichtsbild('schock', (0, -.2), 0); D['krone'].pose(t, [(.22, (0, -.2, 0), 1.2)]); D['scherben'].pose(t + .5, (0, 0, 2), (0, 0, 0), .5, False, 1.0, .6); minz(D, (2, -3, 4), 260); ges(D, (-3.5, -9, 7), (0, 0, 2.6), 900); q = sanft(t / 1.5); fk(t, 1.6, ((.6, -10.5, 1.2), (0, 0, 3.6)), ((.3, -15.5, 3.2), (0, 4, 5.4)), 58, .03, None, None, 1, 0, .10 if t > .22 else 0, 6)
def scheibe_orlo(D, y=-.9): torlage(D, 0, y, 0, .74); glas_auf(D)
@shot('h', Z('S20') - .18, 'orlo', 'tor')
def h02(D, t, T): scheibe_orlo(D); p = [.12, .42, .75, 1.05]; r = max([math.exp(-13 * (t - z)) for z in p if t >= z] or [0]); D['orlo'].pose(0, 0, dreh=0, rumpf=(.20, 0, 0), kopf=(-.05, .05 * math.sin(T * 9), .05), aL=(2.35 - .3 * r, -.02), aR=(2.10 + .3 * r, .02)); D['orlo'].gesichtsbild('schrei', (0, 0), 0); D['wellen'].pose(t, (.3, -.9, 4.2), p, 1.5); minz(D, (1.2, -2.2, 4.4), 90); ges(D, (-2.2, -5.4, 5), (0, 0, 3.6), 290); fk(t, 1.4, ((.5, -7.4, 3.0), (0, 0, 3.6)), ((.15, -4.9, 3.4), (0, 0, 3.65)), 46, -.04)
@shot('h', Z('S21') - .20, 'marn')
def h03(D, t, T): q = sanft(t / .45); nahm(D, t, T, 'schock', (.2 * (1 - q), 0), (.02, .7 * (1 - q), .04), ((.4, -4.4, 4.1), (0, 0, 4.4)), ((.1, -3.4, 4.3), (0, 0, 4.45)), .9, sch=None)
@shot('h', Z('S22') - .16, 'orlo', 'tor')
def h04(D, t, T): scheibe_orlo(D); q = klemm((t - .35) / .25); D['orlo'].pose(0, 0, dreh=0, rumpf=(.25, 0, 0), kopf=(-.05, 0, -.06), aL=(2.3, -.02), aR=(1.6 + .1 * math.sin(T * 13) * q, .05)); D['orlo'].gesichtsbild('schrei', (0, 0), 0); D['wellen'].pose(t, (0, -.9, 3.6), (.45,), 1.6); minz(D, (-1.2, -2.2, 4.4), 90); ges(D, (2.2, -5.0, 5), (0, 0, 3.6), 260); fk(t, 1.2, ((-.4, -5.2, 3.3), (0, 0, 3.6)), ((-.1, -3.9, 3.5), (0, 0, 3.68)), 44, .04)
@shot('h', Z('S22.ende') + .12, 'marn')
def h05(D, t, T): q = sanft((t - .1) / .55); steh(D['marn'], 0, 0, .0, T, 0, 'ernst' if t < 1.2 else 'schock', (.10 * q, .1), kopf=(.05, 0, -.06 * q), aL=(.1 + 2.10 * q, .02), aLd=-.72 * q, aR=(.12, .16), blinz=False); minz(D, (1.8, -2.6, 5), 60); ges(D, (-2.6, -4.8, 6), (0, 0, 4.4), 250); fk(t, 1.9, ((.3, -4.7, 4.0), (0, 0, 4.35)), ((.05, -3.2, 4.3), (0, 0, 4.45)), 42, .02)
@shot('h', Z('S24') - .55, 'glas', 'marn')
def h06(D, t, T): q = sanft(t / .7); steh(D['marn'], 1.75, 1.0, -.10, T, 1, 'schock', (-.35, 0), kopf=(.03, -.45 * q, 0), aL=(.1, .1), blinz=False); steh(D['glas'], 1.35, 2.6 - 3.0 * q, -.12, T, 0, 'kalt', (0, 0), kopf=(.04, 0, .06), aL=(.1 + 2.10 * sanft((t - .75) / .4), .02), aLd=-.95 * sanft((t - .75) / .4), blinz=False); minz(D, (3, -2, 5), 120); ges(D, (.4, -7.5, 6.8), (.2, 0, 4.4), 520); fk(t, 1.9, ((.2, -9.0, 3.4), (0, 0, 4.2)), ((.35, -6.8, 3.8), (.3, 0, 4.4)), 48, -.03)
@shot('h', Z('S24~Mine') - .08, 'glas')
def h06b(D, t, T): nahm(D, t, T, 'kalt', (0, 0), (.02, -.25, .05), ((.7, -3.6, 4.3), (.05, 0, 4.45)), ((.5, -2.6, 4.4), (.08, 0, 4.48)), 1.3, 40, F='glas', sch=None, seite=1, dreh=0.0); minz(D, (-1.6, -2, 5), 50)
@shot('h', Z('S24.ende') + .15, 'marn')
def h07(D, t, T): q = sanft(t / .6); nahm(D, t, T, 'schock', (0, .05), (.03, .22, .06 * q), ((.55, -3.4, 4.3), (-.02, 0, 4.42)), ((-.5, -2.6, 4.4), (-.05, 0, 4.46)), 1.2, 40, sch=None, watt=230); minz(D, (1.6, -2, 5), 50)
@shot('s', Z('S25') - .16, 'marn', 'glas', 'tor')
def e01(D, t, T):
    torlage(D, 0, 0); glas_auf(D); q = sanft((t - .3) / .9); steh(D['marn'], .55, 1.05 + 1.0 * (1 - q), 0, T, 0, 'schock' if t < 1.2 else 'angst', (0, 0), kopf=(-.02, 0, .04), aL=(.1 + 2.1 * q, .0), aR=(.1 + 1.9 * q, .0), blinz=False); zeig(D['marn'].waffe, False); w = Z('S25~mirror') - (Z('S25') - .16); steh(D['glas'], 2.05, -4.2, -.35, T, 1, 'kalt' if t < w else 'laecheln', (0, 0), kopf=(.03, .25, 0), aR=(.15, .15), blinz=False); D['glas'].waffe.rotation_euler = (.25, 0, 0); tafel(D, 0, -2.6, -.8, 9.6, False); D['wellen'].pose(t, (-.6, 0, 4.4), (.95, 1.6), 2.6); minz(D, (-.4, -1.0, 6.4), 260); gewitter(D, t, [w], 7); ges(D, (-3.2, -9.5, 7), (0, 0, 4.4), 900); fk(t, 3.2, ((-.4, -8.8, 3.6), (-.35, 0, 4.4)), ((.3, -14.0, 2.6), (.1, 0, 5.4)), 52, .02)
start(1.75)
