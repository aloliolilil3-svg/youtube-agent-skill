"""Last One Standing (564), Teil 2: Alle Seile der Stadt enden bei Ivo. Die Stadt fällt auf ihn zu, und bei ihm hört das Fallen auf."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.dominowelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
NAHK = ((.45, -5.6, 4.9), (.05, 0, 5.35)); NAHK2 = ((.15, -4.3, 5.1), (0, 0, 5.45)); GEGEN = dict(y=0, dreh=HP)   # Ivo blickt in die Stadt (+X)
def kn(D, watt=280, s=1): ges(D, (-2.6 * s, -5.2, 6.8), (0, 0, 5.3), watt)
def rn(D, watt=900): k = mon(D['riese']); ges(D, (k.x - 4.5, k.y - 9, k.z + 3), k, watt); return k
HALT = {**STEMM, 'aL': (1.45, .10), 'aR': (1.45, .10)}
# ------------------------------------------------ Alle Seile enden bei ihm
@shot('r', 0.0, 'ivo', 'riese', 'faecher')
def s01(D, t, T): D['faecher'].pose(-1, T=T); alle_an(D, 1, st=.05, T=T, hoehe=3.0); steh(D['ivo'], IX, 0, HP, T, 0, 'schock', (0, 0), kopf=(-.04, .25 * math.sin(t * 2.2), 0), aL=(.4, .5), aR=(.4, .5), blinz=False); null(D, T, 6.95, 1.3); riese(D, IX - 7.5, 1.2, T, {**RUHE, 'brust': (.30, 0, 0), **redet(T, 'S01')}, HP); ges(D, (IX + 7, -6, 9), (IX, 0, 6), 1500); fk(t, 1.7, ((IX + 7.0, -1.9, 5.0), (IX - 2.0, .2, 6.9)), ((IX + 5.6, -1.6, 5.0), (IX - 2.0, .2, 6.6)), 58, .05, None, None, 1, 0, .03, 0)
@shot('r', Z('S01~ends') - .30, 'ivo', 'faecher')
def s01b(D, t, T): D['faecher'].pose(-1, T=T); alle_an(D, 1, st=.05, T=T); steh(D['ivo'], IX, 0, HP, T, 0, 'schock', aL=(.4, .5), aR=(.4, .5)); null(D, T, 6.95, 1.6); ges(D, (IX - 6, -10, 14), (IX + 6, 0, 3), 3600); fk(t, 1.6, ((IX - 12, -4, 15.0), (IX + 9, -1, 1.5)), ((IX - 8.5, -3, 11.0), (IX + 7, -.6, 2.5)), 58, -.04)
@shot('r', Z('S02') - .16, 'ivo')
def s02(D, t, T): steh(D['ivo'], 0, 0, .1, T, 0, 'angst', (.2, 0), kopf=(.02, .12, .03), blinz=False); null(D, T, 6.95, .9); kn(D, 250); fk(t, 1.1, *[NAHK, NAHK2], 42, .03)
@shot('r', Z('S03') - .16, 'riese')
def s03(D, t, T): riese(D, 0, 0, T, {**RUHE, 'brust': (.42, 0, 0), 'kopf': (.10, 0, .08), **redet(T, 'S03')}, .05); k = rn(D, 850); fk(t, 1.8, ((k.x + 1.4, k.y - 11.5, k.z - 2.0), k), ((k.x + .6, k.y - 9.0, k.z - 1.2), k), 44, .04)
@shot('r', Z('S04') - .16, 'ivo')
def s04(D, t, T): fg(D['ivo'], t, [(0, dict(x=0, y=0, dreh=.05, rumpf=(.05, 0, 0), kopf=(.12, 0, 0), aL=(.2, .3), aR=(.2, .3))), (.5, dict(kopf=(-.06, 0, 0), aL=(.3, .6), aR=(.3, .6), bL=.25, bR=-.25, hoch=-.06), 'aus')], 'ernst' if t < .9 else 'wut', (0, -.1)); null(D, T, 6.95, .9); kn(D, 280, -1); fk(t, 1.6, ((-.6, -6.6, 4.5), (0, 0, 5.3)), ((-.2, -5.0, 4.9), (0, 0, 5.45)), 44, -.03)
@shot('r', Z('S05') - .16, 'riese', 'ivo', 'faecher')
def s05(D, t, T): D['faecher'].pose(-1, T=T); alle_an(D, 1, st=.05, T=T); steh(D['ivo'], IX, 0, -HP, T, 0, 'wut', kopf=(-.25, 0, 0), aL=(.3, .5), aR=(.3, .5)); null(D, T, 6.95, 1.3); q = sanft((t - .6) / 1.2); riese(D, IX - 8.8, 1.6, T, {**misch(RUHE, {**SCHREI, 'kiefer': (.2, 0, 0), 'oberarmL': (-1.9, -.5, 0), 'oberarmR': (-1.9, .5, 0)}, q), **redet(T, 'S05')}, HP); ges(D, (-6, -16, 10), (-9, 0, 7), 3600); fk(t, 2.6, ((-2.05, -18.72, 1.01), (-7.59, 0.0, 6.08)), ((-2.91, -16.77, 1.01), (-7.74, 0.0, 6.4)), 56, .03)
# ------------------------------------------------ Er schlägt in die Straße: am fernen Ende fängt es an
P0 = Z('S05.ende') + .04
@shot('r', P0, 'riese', 'br_')
def k01(D, t, T):
    z = .42; u = t - z; q = kurve(klemm((t - .12) / (z - .12)), 'hieb'); W = misch({**SCHREI, 'oberarmL': (-2.2, -.4, 0), 'oberarmR': (-2.2, .4, 0)}, {**BEUGEN, 'huefte': (.55, 0, 0), 'bauch': (.45, 0, 0), 'brust': (.55, 0, 0), 'kopf': (-.5, 0, 0), 'oberarmL': (-.95, -.15, 0), 'oberarmR': (-.95, .15, 0), 'unterarmL': (-.1, 0, 0), 'unterarmR': (-.1, 0, 0), 'kiefer': (.75, 0, 0)}, q); riese(D, 0, 2, T, W, .15); X = [(z, (0, -2.0, .7), 2.4)]; D['stern'].pose(t, X); D['funken'].pose(t, X, 2.0); D['krone'].pose(t, [(z, (0, -2.4, 0), 2.6)]); D['br'].pose((0, -2.4, 0), u, 1.5, 0) if u > 0 else D['br'].pose((0, 0, -30), -1); gewitter(D, t, [z], 8); ges(D, (-6, -16, 12), (0, 0, 8), 3400); fk(t, 1.0, ((0.82, -16.4, 0.82), (0.0, 0.0, 6.89)), ((0.33, -14.76, 0.82), (0.0, 0.0, 4.59)), 56, .05, None, None, 1, 0, .40 * math.exp(-6 * u) if u >= 0 else .01)
@shot('r', P0 + .92, 'faecher')
def k02(D, t, T): flut(D, t + .16, 0, .12, T=T); ges(D, (24, -14, 16), (30, 0, 3), 4200); q = t / 1.0; fk(t, 1.0, ((16, -10.0, 9.5), (33, -1, 2.0)), ((12, -9.0, 8.5), (28, -1, 2.4)), 58, -.05, None, None, 1, 0, .04, 0)
@shot('r', Z('S06') - .14, 'ivo')
def s06(D, t, T): q = klemm(t / .2); steh(D['ivo'], 0, 0, .25, T, 0, 'schrei', (-.6, 0), kopf=(-.05, -.55 * q, 0), rumpf=(.15, -.2 * q, 0), aL=(1.35, .2), aR=(.6, .9), bL=.4, bR=-.4, hoch=-.15, blinz=False); null(D, T, 6.95, .9); kn(D, 290); fk(t, 1.4, ((.7, -7.4, 4.0), (0, 0, 4.9)), ((.3, -6.2, 4.3), (0, 0, 5.1)), 46, .05, None, None, 1, 0, .025, 0)
SCH = Z('S07') + .30
@shot('r', Z('S07') - .20, 'haupt')
def s07(D, t, T):  # der Hauptmann schneidet sein Seil durch
    z = SCH - (Z('S07') - .20); u = t - z; steh(D['haupt'], 0, 0, .1, T, 1, 'kalt', (.2, .1), kopf=(.04, .1, .04), aL=(1.05, .05), aR=(1.05 - .35 * klemm(u / .08), .05), blinz=False); m = Vector((.15, -2.2, 3.7)); D['stern'].pose(t, [(z, tuple(m), .9)]); D['funken'].pose(t, [(z, tuple(m), .9)]); f = 5 * max(0, u) ** 2
    seil_(D, 0, (.9, -1.9, 3.75), m if u < 0 else m + Vector((.35, 0, -.3 - f))); seil_(D, 1, m if u < 0 else m + Vector((-.6 - 6 * u, 0, -f)), (-7 - 9 * max(0, u), -1.5, 4.4 - f)); ges(D, (-2.8, -6.2, 7.2), (0, 0, 5.2), 420); fk(t, 1.3, ((.6, -8.2, 4.4), (0, -.4, 4.8)), ((.3, -7.0, 4.6), (0, -.4, 5.0)), 46, -.03)
@shot('r', Z('S07.ende') + .10, 'faecher', 'ivo')
def s07b(D, t, T): flut(D, t * 1.1 + .75, IX, .12, T=T); alle_an(D, 1, st=.10, T=T); steh(D['ivo'], IX, 0, HP, T, 0, 'schock', aL=(.6, .5), aR=(.6, .5)); null(D, T, 6.95, 1.4); ges(D, (IX - 4, -12, 12), (IX + 9, 0, 3), 3600); fk(t, 1.0, ((IX - 6.5, -3.4, 7.2), (IX + 10, 0, 2.6)), ((IX - 6.0, -3.0, 6.4), (IX + 9, 0, 2.8)), 58, .05, None, None, 1, 0, .05, 0)
@shot('r', Z('S08') - .14, 'mann')
def s08(D, t, T): steh(D['mann'], 0, 0, -.1, T, 1, 'schrei', (.4, 0), kopf=(-.05, .25 + .1 * math.sin(t * 9), 0), aL=(1.5, .25), aR=(.7, .5), rumpf=(.12, 0, 0), blinz=False); null(D, T, 7.25, 1.0, D['mann'], ('zz', 5)); kn(D, 290); fk(t, 1.4, ((.6, -6.4, 4.5), (0, 0, 5.3)), ((.2, -5.2, 4.8), (0, 0, 5.45)), 46, .05, None, None, 1, 0, .03, 0)
@shot('r', Z('S09') - .14, 'faecher', 'ivo')
def s09(D, t, T): flut(D, t + .85, IX, .12, T=T); alle_an(D, 1, st=.12, T=T); fg(D['ivo'], t, [(0, dict(x=IX, y=0, dreh=HP, aL=(.6, .5), aR=(.6, .5))), (.5, {**HALT}, 'aus')], 'wut'); null(D, T, 6.95, 1.3); ges(D, (IX + 2, -13, 9), (IX + 6, 0, 4), 2800); fk(t, 1.1, ((IX - 2.0, -13.4, 1.6), (IX + 3.4, 0, 3.8)), ((IX - 1.6, -12.6, 1.7), (IX + 2.6, 0, 3.9)), 56, -.05, None, None, 1, 0, .05, 0)
# ------------------------------------------------ Der Aufprall
A0 = Z('S09.ende') + .05
@shot('r', A0, 'faecher', 'ivo', 'br_')
def k10(D, t, T):
    spot(D, IX - 1.5)
    z = .55; u = t - z; s = 1.6 * (1 - math.exp(-5 * max(0, u))) + .5 * max(0, u); x = IX - s; flut(D, t + 1.12, x, .12, .42 * klemm((t - z + .2) / .25), T=T); alle_an(D, 1, x, st=.16, T=T); ab = math.exp(-7 * u) if u >= 0 else 0; fg(D['ivo'], t, [(0, {**HALT, 'x': x, **GEGEN, 'rumpf': (.34 - .40 * ab, 0, 0), 'kopf': (-.2 + .2 * ab, 0, 0)})], 'zu_wut' if u > 0 else 'schrei'); null(D, T, 6.95, 1.3); D['rille'].pose(IX, x - .2); X = [(z, (x + 1.6, -.5, 4.1), 2.0)] + [(z + .14 * i, (x + 1.6, -.5, 4.1), .9) for i in range(1, 8)]; D['stern'].pose(t, X[:1]); D['funken'].pose(t, X, 1.4); D['krone'].pose(t, [(z, (x, 0, 0), 2.2), (z + .4, (x, 0, 0), 1.2)]); gewitter(D, t, [z], 7)
    ges(D, (-6, -15, 9), (-3, 0, 5), 4600); fk(t, 1.7, ((-6.2, -15.5, 1.1), (-2.8, 0, 4.0)), ((-7.4, -13.5, 1.5), (-4.0, 0, 4.1)), 55, .05, None, None, 1, 0, .32 * ab + .03)
@shot('r', Z('S10') - .14, 'riese')
def s10(D, t, T): riese(D, 0, 0, T, {**BEUGEN, 'kopf': (-.3, 0, .1), 'kiefer': (.6, 0, 0), **redet(T, 'S10')}, .1); k = rn(D, 950); fk(t, 1.2, ((k.x - 1.6, k.y - 12.0, k.z - 2.4), k), ((k.x - .8, k.y - 9.6, k.z - 1.6), k), 46, -.05, None, None, 1, 0, .03, 0)
def kopf0(D): ORT0 = einmal(D, 'kopf0', lambda: tuple(ko(D['ivo'], 0, 0, .05))); return Vector(ORT0)   # einmal gemessen: die Kamera zittert nicht mit
def gross(D, t, T, au, st=.05, watt=290, s=1): fg(D['ivo'], t, [(0, dict(x=0, y=0, dreh=.12 * s, rumpf=(.28 + .02 * math.sin(T * 41), 0, .02 * math.sin(T * 33)), kopf=(-.18, 0, .03 * math.sin(T * 27)), aL=(1.5, .30), aR=(1.5, .30), bL=.6, bR=-.6, hoch=-.3))], au, (0, 0)); null(D, T, 6.95, .9); kn(D, watt, s); [seil_(D, i, (.95 * v, -1.2, 4.1), (v * (3.2 + i), -7.5, 5.4 - .6 * i + .10 * math.sin(T * 45 + i))) for i, v in enumerate((-1, 1, -1, 1))]
@shot('r', Z('S11') - .12, 'ivo')
def s11(D, t, T): gross(D, t, T, 'schrei'); k = kopf0(D); fk(t, .8, ((k.x + .3, k.y - 4.6, k.z - .3), k), ((k.x + .1, k.y - 3.7, k.z - .1), k), 44, .06, None, None, 1, 0, .04, 0)
@shot('r', Z('S12') - .12, 'riese')
def s12(D, t, T): riese(D, 0, 0, T, {**SCHREI, 'brust': (.30, 0, 0), 'kopf': (.05, 0, -.08), **redet(T, 'S12')}, -.1); k = rn(D, 950); gewitter(D, t, [.4], 5); fk(t, 1.1, ((k.x + 1.2, k.y - 9.6, k.z - 1.8), k), ((k.x + .5, k.y - 8.0, k.z - 1.0), k), 46, .05, None, None, 1, 0, .03, 0)
@shot('r', Z('S13') - .14, 'ivo')
def s13(D, t, T): gross(D, t, T, 'schrei', watt=310, s=-1); gewitter(D, t, [1.0], 6); k = kopf0(D); fk(t, 1.5, ((k.x - .7, k.y - 6.2, k.z - 1.2), k), ((k.x - .15, k.y - 3.9, k.z - .5), k), 46, -.06, None, None, 1, 0, .045, 0)
# ------------------------------------------------ Er hält (4 Sekunden)
C0 = Z('S13.ende') + .05; XA, XB = IX - 2.6, IX - 6.8
def halten(D, t, T, x, zit=1.0, au='zu_wut'): flut(D, 9, x, .1, .42, T=T); alle_an(D, 1, x, st=.16 * zit, T=T); fg(D['ivo'], t, [(0, {**HALT, 'x': x, **GEGEN, 'rumpf': (.40 + .02 * zit * math.sin(T * 41), 0, .02 * zit * math.sin(T * 33)), 'kopf': (-.2, 0, 0), 'hoch': -.5})], au); null(D, T, 6.95, 1.3); D['rille'].pose(IX, x - .2)
@shot('r', C0, 'faecher', 'ivo')
def c01(D, t, T): x = XA - 3.0 * (1 - math.exp(-1.4 * t)); halten(D, t, T, x); L = np.arange(0, 1.6, .13); D['funken'].pose(t, [(a, (x + .3, -.5, .3), 1.1) for a in L], 1.4); D['krone'].pose(t, [(a, (x, 0, 0), 1.2) for a in np.arange(0, 1.6, .3)]); ges(D, (x - 1, -14, 8), (x + 3, 0, 4), 4200); fk(t, 1.3, ((x - 2.4, -12.0, .9), (x + 1.5, 0, 3.7)), ((x - 1.4, -10.2, 1.2), (x + 1.1, 0, 3.8)), 56, .05, None, None, 1, 0, .07, 0)
@shot('r', C0 + 1.0, 'ivo')
def c02(D, t, T):  # die Stiefel graben sich ein
    x = -1.5 * (1 - math.exp(-2.2 * t)); fg(D['ivo'], t, [(0, {**HALT, 'x': x, **GEGEN, 'hoch': -.5})], 'zu_wut'); D['rille'].pose(6.0, x - .2); D['funken'].pose(t, [(a, (x - .4, -.7, .25), .9) for a in np.arange(0, .9, .09)], 1.2); D['krone'].pose(t, [(a, (x - .3, 0, 0), .9) for a in (0, .3, .6)]); ges(D, (-3, -7, 5), (0, 0, .8), 900); fk(t, .8, ((-2.8, -5.6, .8), (.2, 0, .5)), ((-3.4, -5.0, .7), (-.6, 0, .5)), 48, -.06, None, None, 1, 0, .05, 0)
@shot('r', C0 + 1.65, 'ivo')
def c03(D, t, T): gross(D, t, T, 'zu_wut' if t < .55 else 'wut', watt=300); gewitter(D, t, [.4], 8); k = kopf0(D); fk(t, .8, ((k.x + .2, k.y - 4.0, k.z - .2), k), ((k.x + .05, k.y - 3.2, k.z - .1), k), 42, .05, None, None, 1, 0, .05 * (1 - klemm(t / .7)), 0)
@shot('r', C0 + 2.25, 'faecher', 'ivo')
def c04(D, t, T): q = math.exp(-3 * t); halten(D, t, T, XB, q, 'wut'); D['asche'].an = .55 * (1 - klemm(t / .9)); ges(D, (XB - 4, -13, 10), (XB + 5, 0, 4), 3200); fk(t, 1.5, ((XB - 5.5, -8.5, 2.4), (XB + 2.2, 0, 3.8)), ((XB - 6.5, -9.5, 5.4), (XB + 3.2, 0, 3.4)), 58, -.03, None, None, 1, 0, .03 * q, 0)
# ------------------------------------------------ Stille. Der Himmel reißt auf.
@shot('m', Z('S14') - .16, 'mann')
def s14(D, t, T): steh(D['mann'], 0, 0, .1, T, 1, 'schock' if t < .6 else 'redet', (.2, 0), kopf=(-.02, .12, .04), aL=(.9, .2), aR=(.5, .2), blinz=False); null(D, T, 7.25, .95, D['mann'], ('zz', 5)); kn(D, 230); fk(t, 1.2, *[NAHK, NAHK2], 44, .02)
@shot('m', Z('S15') - .16, 'faecher', 'ivo')
def s15(D, t, T): halten(D, t, T, XB, .1, 'ernst'); q = sanft(t / 1.3); ges(D, (XB - 7, -9, 9), (XB + 1, 0, 4.5), 2200); fk(t, 1.4, ((XB - 5.6, -5.4, 1.6), (XB + 1.6, 0, 4.4)), ((XB - 8.0, -7.0, 3.4), (XB + 2.4, 0, 4.2)), 56, .03)
@shot('m', Z('S16') - .18, 'riese')
def s16(D, t, T): riese(D, 0, 0, T, {**RUHE, 'brust': (.30, 0, 0), 'kopf': (.08, 0, .10), **redet(T, 'S16')}, .1); k = rn(D, 750); fk(t, 1.6, ((k.x + 1.6, k.y - 12.5, k.z - 2.0), k), ((k.x + .8, k.y - 10.0, k.z - 1.2), k), 44, .03)
@shot('m', Z('S17') - .18, 'ivo', 'riese')
def s17(D, t, T): steh(D['ivo'], -2.2, -8.4, PI - .30, T, 0, 'ernst', kopf=(-.32, 0, 0), aL=(.15, .2), aR=(.15, .2)); D['z0'].pose((-2.2, -8.4, 7.1), T); riese(D, .8, 1.0, T, {**RUHE, 'brust': (.35, 0, 0), 'kopf': (.16, 0, 0)}, -.08); ges(D, (5, -15, 9), (.4, -4, 9), 2000); fk(t, 1.2, ((0.66, -16.4, 1.64), (-0.16, -2.46, 6.07)), ((0.49, -15.25, 1.72), (-0.08, -2.46, 6.23)), 54, .02)
@shot('m', Z('S18') - .16, 'riese')
def s18(D, t, T): riese(D, 0, 0, T, {**RUHE, 'brust': (.42, 0, 0), 'kopf': (.10, 0, .16), **redet(T, 'S18')}, .05); k = rn(D, 750); fk(t, .8, ((k.x + .6, k.y - 8.6, k.z - .8), k), ((k.x + .4, k.y - 7.8, k.z - .6), k), 42, .03)
@shot('m', Z('S19') - .16, 'ivo')
def s19(D, t, T): steh(D['ivo'], 0, 0, .05, T, 0, 'traurig', (0, -.35), kopf=(-.10, 0, .05)); null(D, T, 6.95, .9); kn(D, 240); fk(t, 2.0, ((.4, -6.0, 4.8), (0, 0, 5.4)), ((.15, -4.6, 5.0), (0, 0, 5.5)), 42, .02)
@shot('m', Z('S20') - .18, 'riese')
def s20(D, t, T): riese(D, 0, 0, T, {**RUHE, 'brust': (.45, 0, 0), 'kopf': (.24, .10, .06), **redet(T, 'S20')}, .05); k = rn(D, 700); fk(t, 2.2, ((k.x - 1.2, k.y - 11.0, k.z - 1.6), k), ((k.x - .4, k.y - 8.6, k.z - 1.0), k), 44, -.03)
@shot('m', Z('S20~nobody') - .30, 'riese')
def s20b(D, t, T): riese(D, 0, 0, T, {**RUHE, 'brust': (.20, 0, 0), 'kopf': (.25, 0, 0)}, PI - .12); ges(D, (-7, -14, 13), (0, 0, 9), 2600); fk(t, 1.8, ((1.48, -14.35, 5.41), (0.08, 0.0, 7.71)), ((0.49, -10.66, 6.89), (0.08, 0.0, 7.71)), 46, .03)
@shot('m', Z('S21') - .45, 'riese', 'ivo')
def s21(D, t, T):  # Ivo stellt sich hinter ihn und legt die Hand in den alten Abdruck
    q = sanft(t / .55); riese(D, 0, 1.0, T, KNIE, PI, KZ); steh(D['ivo'], -1.1, -4.4 + .9 * q, PI - .2, T, 0, 'ernst', aR=(2.45 * q, -.05), aL=(.1, .1), kopf=(-.2, 0, 0), rumpf=(.08 * q, 0, 0)); D['z0'].pose((-1.1, -3.5, 7.1), T, 1 - q); ges(D, (-7, -13, 9), (0, 0, 5), 2300); fk(t, 1.9, ((2.13, -13.12, 2.62), (0.0, 0.0, 4.59)), ((1.31, -10.99, 2.95), (0.0, 0.0, 4.59)), 48, .02)
# ------------------------------------------------ Eins
@shot('m', Z('S22') - .18, 'mann')
def s22(D, t, T): steh(D['mann'], 0, 0, .05, T, 1, 'schock' if t < .5 else 'laecheln', (.1, -.6), kopf=(-.16, .1, 0), aL=(1.3 * klemm(t / .3), .15), blinz=False); D['kl'].location = (.6, -3.5, 7.4); D['kl'].data.energy = 120; D['kl'].data.color = (1, .82, .35); kn(D, 230); fk(t, 1.4, ((.5, -6.4, 4.6), (0, 0, 5.3)), ((.2, -5.4, 4.8), (0, 0, 5.4)), 44, .03)
@shot('m', Z('S23') - .50, 'ivo')
def s23(D, t, T): q = klemm((t - .10) / .25); steh(D['ivo'], 0, 0, .05, T, 0, 'schock' if t < .55 else 'laecheln', (0, -.75), kopf=(-.18, 0, .03), blinz=False); null(D, T, 6.95, 1.0 - q); null(D, T, 6.95, 1.1 * plopp(t, .22, .35), z='z1'); D['kl'].location = (0, -2.6, 7.6); D['kl'].data.energy = 170 * q; D['kl'].data.color = (1, .82, .35); kn(D, 230); fk(t, 1.4, ((.4, -7.2, 5.2), (0, 0, 5.9)), ((.15, -6.0, 5.6), (0, 0, 6.1)), 42, .02)
@shot('m', Z('S24') - .16, 'faecher', 'ivo')
def s24(D, t, T): u = 1 - sanft(t / 2.4); flut(D, 9 * (u > .0), IX, .1, .30 * u, T=T); D['faecher'].w.location = (IX, 0, 0); D['faecher'].pose(9, .1, 0, 13, -u, .4, T, 13, .30); alle_an(D, 1, T=T, st=.02); steh(D['ivo'], IX, 0, HP, T, 0, 'laecheln', aL=(1.0 * u, .3), aR=(1.0 * u, .3)); null(D, T, 6.95, 1.5, z='z1'); ges(D, (IX - 4, -12, 12), (IX + 8, 0, 3), 3600); fk(t, 3.0, ((IX - 8.0, -4.4, 4.2), (IX + 6, 0, 3.6)), ((IX - 9.0, -5.4, 8.0), (IX + 8, 0, 2.8)), 58, .03)
@shot('m', Z('S24~it') - .16, 'ivo', 'faecher')
def s24b(D, t, T): D['faecher'].pose(-1, T=T); alle_an(D, 1, T=T, st=.02); steh(D['ivo'], IX, 0, -HP + .25, T, 0, 'ernst', (0, -.1), kopf=(-.05, 0, 0), aL=(.1, .2), aR=(.1, .2)); null(D, T, 6.95, 1.2, z='z1'); ges(D, (IX - 7, -6, 8), (IX, 0, 5), 900); q = sanft(t / 2.4); fk(t, 2.6, ((IX - 9.0, -3.0, 2.4), (IX + 1, 0, 5.0)), ((IX - 6.4, -2.0, 3.8), (IX + 1, 0, 5.3)), 50, -.02)
# ------------------------------------------------ „He is still pushing.“
@shot('m', Z('S25') - .45, 'riese', 'ivo')
def s25(D, t, T): riese(D, 1.4, 2.0, T, {**KNIE, 'kopf': (-.05, -.25 * sanft((t - .3) / .5), 0), **redet(T, 'S25')}, .1, KZ); steh(D['ivo'], -3.0, -1.0, .55, T, 0, 'neutral', (.4, -.3), kopf=(-.15, .3, 0)); null(D, T, 6.95, 1.0, z='z1'); ges(D, (-5, -14, 9), (0, 0, 7), 2200); fk(t, 2.4, ((-0.66, -14.35, 2.46), (-0.33, 0.0, 5.25)), ((-0.49, -12.79, 2.79), (-0.25, 0.0, 5.58)), 52, .02)
@shot('m', Z('S26') - .14, 'ivo')
def s26(D, t, T): steh(D['ivo'], 0, 0, .1, T, 0, 'ernst', (.2, -.4), kopf=(-.12, .15, 0), blinz=False); null(D, T, 6.95, .9, z='z1'); kn(D, 230); fk(t, .8, *[NAHK, NAHK2], 42, .02)
@shot('m', Z('S27') - .55, 'riese')
def s27(D, t, T): q = sanft((t - .1) / .5); riese(D, 0, 0, T, {**RUHE, 'brust': (.30, 0, 0), 'kopf': (.10 - .35 * q, -.35 * q, 0), **redet(T, 'S27')}, .1); D['kalt'].data.energy = 1.8 * (1 - .6 * klemm((t - .9) / .8)); k = rn(D, 750 - 400 * klemm((t - .9) / .8)); fk(t, 1.9, ((k.x + .8, k.y - 10.0, k.z - 1.6), k), ((k.x + .4, k.y - 8.2, k.z - 1.0), k), 44, .04)
EN = Z('S27.ende') + .04
@shot('m', EN, 'ivo', 'riese')
def s28(D, t, T):  # hinter den Dächern: eine Hand, höher als die Stadt
    P = einmal(D, 'pranke', lambda: pranke(22.0)); u = sanft(t / 1.7); P.location = (-92 + 14 * u, 1, -14 + 34 * u); P.rotation_euler = (.10 * u, 0, HP); steh(D['ivo'], IX + 1, -1.6, -HP, T, 0, 'schock', kopf=(-.35, 0, 0), aL=(.3, .3), aR=(.3, .3)); null(D, T, 6.95, 1.2, z='z1'); riese(D, IX - 1.5, 5.6, T, {**KNIE, 'kopf': (-.45, 0, 0)}, -HP, KZ); D['kl'].location = (-52, -22, 34); D['kl'].data.energy = 60000 * u; D['kl'].data.color = (1.0, .72, .78); gewitter(D, t, [.55], 6); ges(D, (IX + 9, -10, 12), (IX, 0, 5), 1500)
    fk(t, 1.8, ((IX + 19.0, -.6, 7.0), (-30, .8, 11.0)), ((IX + 17.0, -.4, 6.2), (-30, .8, 14.5)), 60, .03, None, None, 1, 0, .05 + .10 * math.exp(-8 * abs(t - .5)), 0)
start(1.8)
