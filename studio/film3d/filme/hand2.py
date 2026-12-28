"""One Handshake – Teil 2 (554)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.arenawelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
def dauer(a, b): return (Z(b) if isinstance(b, str) else b) - (Z(a) if isinstance(a, str) else a)
GK = 2.7; BLICK = {'kopf': (.12, 0, -.60)}
def ruest(D, q=0.0): helm_an(D['held'], D['helm'], q)
def knie(D, T, ziel=(0, -3.8), hebe=0.0, k=0.0, zit=0.0, kiefer=.06, dr=.80):
    w = misch({**KNIET, 'kiefer': (kiefer, 0, 0), 'handR': (.10 + zit * math.sin(T * 31), zit * math.sin(T * 27), 0), 'unterarmR': (-1.15 + .5 * zit * math.sin(T * 23) - hebe, 0, 0)}, BLICK, 1); spitze_an(D, ziel, GK, T, misch(KNIET, BLICK, 1), k=k, dreh_=dr); o = tuple(D['riese'].w.location); s = riese(D, o[0], o[1], GK, T, w, dreh_=dr, z=-2.35 * GK, k=k); return np.array(s.ort('fingerR', SPITZE))
def redet(T): return .10 + .16 * abs(math.sin(T * 6.5))
# ------------------------------------------------ Die Hand
@shot('a', 0.0, 'riese', 'wim', 'br_', 'sr_')
def s01(D, t, T):
    q = klemm(t / .22); p = knie(D, T, hebe=1.1 * (1 - q)); steh(D['wim'], -3.9, -4.6, PI / 2 + .25, T, 0, 'schrei', (.2, .5), kopf=(-.35, 0, 0), aL=(1.5, .5), aR=(1.4, .5), rumpf=(-.15, 0, 0), blinz=False); D['br'].pose((.6, -3.4, .1), t - .10, .8); D['sr'].pose((.2, -3.6, .15), t - .10, 9); riesengesicht(D, -12, -14, 2, 9000); fuell(D, (-4, -9, 6), 900); fk(t, 1.4, ((-1.7, -14.2, 2.0), (-1.5, 2, 6.4)), ((-1.7, -13.2, 2.0), (-1.7, 2, 6.2)), 74, .06, None, None, .7, 2, .34, .10)
@shot('a', Z('S01~hand') - .12, 'riese', 'wim')
def s01b(D, t, T):
    p = knie(D, T, (1.4, -5.2), zit=.03); steh(D['wim'], -1.9, -5.4, PI / 2 - .55, T, 0, 'schock', (.4, .3), kopf=(-.10, .25, 0), aL=(.25, .3), aR=(.25, .3), blinz=False); riesengesicht(D, -12, -14, 2, 8000); ges(D, (-3, -12, 6), (-1.9, -5.4, 3.6), 700); d = dauer(Z('S01~hand') - .12, 'S02'); fk(t, d, ((-1.0, -13.0, 3.4), (-.5, -4, 3.7)), ((-1.2, -11.8, 3.4), (-.7, -4, 3.7)), 56, -.04, None, None, .5)
@shot('a', 'S02', 'V0', 'V1', 'V2', 'V3', 'riese')
def s02(D, t, T):
    for i, F in enumerate(D['V']): steh(F, (-3.3, -1.0, 1.3, 3.5)[i], (-6.0, -4.9, -5.9, -4.8)[i], (.25, .1, -.1, -.3)[i], T + i, i, 'schrei' if (t * 3 + i) % 2 < 1.4 else 'schock', (0, .2), aL=(2.4 + .3 * math.sin(T * 9 + i), .3), aR=(1.6 + .4 * math.sin(T * 8 + 2 * i), .3), kopf=(-.05, .1 * math.sin(T * 5 + i), 0), blinz=False)
    riese(D, 6, 16, 2.7, T, STEHT); ges(D, (-5, -13, 7), (0, -5.5, 3.8), 1100); fk(t, 1.6, ((.4, -14.6, 2.6), (0, -4, 3.8)), ((.1, -12.6, 2.8), (0, -4, 3.9)), 60, .05, None, None, .6, 0, .10)
@shot('a', 'S03', 'riese', 'wim')
def s03(D, t, T):
    p = knie(D, T, (1.3, -4.6), zit=.09, kiefer=.04); d = dauer('S03', 'S04'); steh(D['wim'], -2.0 - .25 * ein(t, .1, .6), -5.0, PI / 2 - .35, T, 0, 'angst', (.4, .3), kopf=(-.16, .1, 0), aL=(.35, .1), aR=(.35, .1), rumpf=(-.06, 0, 0), blinz=False); riesengesicht(D, 6, -16, 0, 9000); ges(D, (3, -12, 6), (0, -5, 3.6), 900); fk(t, d, ((2.6, -13.8, 2.0), (-.55, -3, 5.0)), ((1.9, -12.6, 1.8), (-.55, -3, 5.0)), 62, .05, None, None, .5, 0, .05)
@shot('a', 'S04', 'riese', 'wim', 'sr_', 'strom_')
def s04(D, t, T):
    p = knie(D, T, (1.3, -4.6), zit=.05 * (1 - ein(t, .5, .8))); q = ein(t, .1, .65); steh(D['wim'], -1.5 + .5 * q, -5.0, PI / 2 - .15, T, 0, 'ernst', (.3, .2), kopf=(-.12, .1, 0), aR=(.2 + 1.35 * q, -.1), aL=(.2 + 1.35 * q, .0), blinz=False); m = (float(p[0]) - .25, float(p[1]) - .3, 3.35); D['sr'].pose(m, t - .7, 7, (PI / 2, 0, .1)); D['strom'].pose((-1, -5.3, 3.5), tuple(p), t - .7, 1.0, 1.0, 900); riesengesicht(D, -12, -14, 2, 8000); ges(D, (-3, -12, 6), (-1, -5, 3.6), 800); d = dauer('S04', 'S05'); fk(t, d, ((-.6, -13.4, 3.2), (.3, -3, 4.4)), ((-.2, -12.0, 3.0), (.2, -3, 4.0)), 60, -.03, None, None, .5, .75, .10)
@shot('a', 'S05', 'riese')
def s05(D, t, T):
    c = antlitz(D, T, w={'kopf': (.26, 0, .06 * math.sin(T * 1.2)), 'kiefer': (redet(T) * 1.3 if t > .55 else .05, 0, 0)}, watt=12000); d = dauer('S05', 'S06'); fk(t, d, (c + Vector((3.0, -14.5, -4.6)), c + Vector((0, 0, -.5))), (c + Vector((1.6, -11.0, -3.6)), c + Vector((0, 0, -.4))), 50, .03, None, None, .4)
@shot('a', 'S06', 'wim', 'strom_')
def s06(D, t, T):
    q = ein(t, .1, .8); steh(D['wim'], 0, -5, .1, T, 0, 'schock', (0, .2 * math.sin(T * 9)), kopf=(-.06, 0, 0), blinz=False); D['kalt'].data.energy *= 1 - .7 * q; welt(D, 1 + .6 * q); ges(D, (-1.5, -9, 4.2), (0, -5, 3.7), 170 + 230 * q, GOLD); fk(t, 1.0, ((.4, -10.2, 3.7), (0, -5, 3.7)), ((.1, -7.4, 3.8), (0, -5, 3.85)), 46, .04, None, None, .3, 0, .05)
# ------------------------------------------------ Früher
@shot('d', 'S07', 'feuer_', 'riese')
def s07(D, t, T):
    brand(D, T); riese(D, 3, 26 - 2.0 * t, 2.9, T, WIEGT, k=1.0); riesengesicht(D, -10, -16, 0, 9000, (1, .6, .34)); fk(t, 1.5, ((-1.6, -13, 1.8), (.6, 14, 8.4)), ((-.8, -10, 1.8), (.8, 14, 10.5)), 72, .05, None, None, .7, 0, .12)
@shot('d', 'S08', 'feuer_', 'baby', 'balken', 'br_')
def s08(D, t, T):
    brand(D, T); b = D['baby']; b.pose(0, -1.6, .05, dreh=.10, kopf=(-.10, .12 * math.sin(T * 3), 0)); b.gesichtsbild('weint' if t < 9 else 'traurig', (0, .4)); D['balken'].location = (.8, .1, 2.35 + .03 * math.sin(T * 14)); D['balken'].rotation_euler = (0, -.24, .10); ges(D, (-2.4, -7.5, 3.0), (0, -1.6, 1.4), 330, (1, .70, .45)); d = dauer('S08', 'S09'); fk(t, d, ((1.4, -9.0, 1.5), (.1, -1, 1.9)), ((.9, -7.0, 1.4), (.05, -1, 1.7)), 50, -.05, None, None, .5, 0, .05)
@shot('d', 'S09', 'feuer_', 'baby', 'balken', 'riese', 'strom_', 'sr_')
def s09(D, t, T):
    a = dauer('S09', 'S09~strength') - .55; q = ein(t, a, a + 1.0); brand(D, T, .8); b = D['baby']; b.pose(-1.5, -3.6, .05, dreh=.35, kopf=(-.30, .25, 0)); b.gesichtsbild('schock' if t < a else 'laecheln', (.4, .5)); D['balken'].location = (6.5, 3.5, 7.4); D['balken'].rotation_euler = (.1, -.30, .5); w = misch({**KNIET, 'handR': (.35, 0, 0), 'kiefer': (.05, 0, 0)}, {'kopf': (.16, 0, -.55), 'oberarmL': (-2.2, -.4, 0), 'unterarmL': (-.5, 0, 0)}, 1); p = spitze_an(D, (.6, -3.2), 2.5, T, w, k=1 - q, dreh_=.75); c = D['riese'].ort('brust', (0, -1.2, 7.1)); D['strom'].pose(tuple(c), (-1.4, -3.9, 1.6), t - a, 1.5, 2.2, 2600); D['sr'].pose((-1.5, -3.6, .2), t - a - .8, 6); riesengesicht(D, -10, -13, 1, 6500, (1, .78, .5)); fuell(D, (-3, -8, 3), 500, GOLD); d = dauer('S09', 'S10'); fk(t, d, ((-1.2, -13.6, 1.8), (-.2, 1, 5.6)), ((-1.6, -11.6, 1.6), (-.4, 1, 5.0)), 72, .04, None, None, .5)
@shot('d', 'S10', 'feuer_', 'baby')
def s10(D, t, T):
    brand(D, T, .7); b = D['baby']; b.pose(0, -3, .05, dreh=.05, kopf=(-.08, 0, .10 * math.sin(T * 2))); b.gesichtsbild('laecheln' if t > .3 else 'schock', (0, .1)); ges(D, (-1.6, -7, 2.8), (0, -3, 1.6), 420, GOLD); fk(t, 1.2, ((.3, -8.6, 1.6), (0, -3, 1.75)), ((.1, -6.9, 1.7), (0, -3, 1.8)), 42, 0, None, None, .3)
# ------------------------------------------------ Wohin?
@shot('a', 'S11', 'wim', 'besen')
def s11(D, t, T):
    steh(D['wim'], 0, -4.5, .1, T, 0, 'traurig', (0, .5), aR=(1.45, -.35), aL=(1.45, -.35), kopf=(.22, 0, 0), blinz=False); D['besen'].location = (2.3, -4.2, 1.0); D['besen'].rotation_euler = (1.2, .3, .6); ges(D, (-4, -11, 6), (0, -4.5, 3.6), 700); fk(t, 2.4, ((-1.4, -11.6, 4.2), (0, -4.4, 3.5)), ((-.9, -10.0, 4.2), (0, -4.4, 3.5)), 50, .03, None, None, .4)
@shot('a', 'S12', 'wim')
def s12(D, t, T): steh(D['wim'], 0, -4.5, .1, T, 0, 'ernst', (.8 * ein(t, .3, .6), 0), kopf=(-.02, .6 * ein(t, .35, .7), 0), blinz=False); ges(D, (-3, -10, 5.4), (0, -4.5, 3.6), 620); fk(t, 1.0, ((.5, -9.6, 3.6), (0, -4.5, 3.65)), ((.3, -8.0, 3.6), (0, -4.5, 3.7)), 44, 0, None, None, .3)
@shot('a', 'S13', 'held', 'helm', 'hammer', 'wim')
def s13(D, t, T):
    F = D['held']; steh(F, 1.4, 1.5, -.25, T, 1, 'schock' if t > .7 else 'kalt', (-.5, 0), aR=(.35, .2), aL=(.3, .3), kopf=(.06, 0, 0), blinz=False); ruest(D); hand_an(F, D['hammer'], -1, (0, -.1, -1.0), (.25, 0, 0)); steh(D['wim'], -1.9, -7.6, PI - .5, T, 0, 'ernst', kopf=(-.1, 0, 0), aL=(.1, .12), aR=(.1, .12)); ges(D, (-5, -8, 7), (1.4, 1.5, 5.8), 1300); d = dauer('S13', 'S14'); fk(t, d, ((-.6, -14.5, 3.2), (.6, 0, 4.6)), ((-.2, -13.0, 3.4), (.9, 0, 5.2)), 54, .04, None, None, .5)
@shot('a', 'S14', 'wim', 'held', 'helm', 'strom_')
def s14(D, t, T): H = druck(D, 0, -2, T, 'traurig', 'grinst', 1, (-.05, .1, .1), zuck=.5); ruest(D); D['strom'].pose(H + (-1.2, 0, 0), H + (2.6, .3, 1.8), t + .5, 1.6, 1.3, 1500); welt(D, 1.3); ges(D, (4, -11, 7), (0, -2, 4), 1200, (1, .86, .62)); fk(t, .8, ((1.0, -11.0, 3.0), (.2, -2, 3.8)), ((.7, -10.0, 3.0), (.2, -2, 3.8)), 56, .05, None, None, .4)
@shot('a', 'S15', 'held', 'helm')
def s15(D, t, T): F = D['held']; steh(F, 0, 0, .1, T, 1, 'grinst', (-.2, -.4), kopf=(.16, 0, .08), blinz=False); ruest(D); ges(D, (-4, -7, 3.5), (0, 0, 6), 700, (1, .74, .45)); fk(t, .8, ((-.5, -6.6, 4.6), (0, 0, 6.2)), ((-.3, -5.6, 4.7), (0, 0, 6.3)), 50, -.06, None, None, .4)
# ------------------------------------------------ Der Hammer
def ausholen(D, T, q, au='schrei', x=1.7, y=-2.2, h=1.12):
    F = D['held']; steh(F, x, y, -PI / 2 + .75, T, 1, au, (0, -.4), aR=(2.6 * q + .3, .28), aL=(2.3 * q + .3, -.1), kopf=(.30, 0, 0), rumpf=(-.12 * q, 0, 0), blinz=False); gross(F, h); ruest(D); hand_an(F, D['hammer'], -1, (0, -.1, -1.0), (PI - .05, .25, 0))
@shot('a', 'S16', 'held', 'helm', 'hammer', 'wim')
def s16(D, t, T):
    q = ein(t, .1, .8); ausholen(D, T, q); steh(D['wim'], -1.9, -4.0, PI / 2 - .3, T, 0, 'schock', (.3, .6), kopf=(-.45, 0, 0), aL=(.2, .25), aR=(.2, .25), blinz=False); ges(D, (-6, -12, 5), (1.4, -2.2, 6), 1500, (1, .72, .5)); d = dauer('S16', 'S17'); fk(t, d, ((-1.6, -13.4, 1.4), (.4, -2, 5.0)), ((-1.2, -14.3, 1.2), (.4, -2, 7.2)), 73, .06, None, None, .7, 0, .08)
@shot('a', 'S17', 'wim', 'held', 'helm', 'hammer')
def s17(D, t, T): ausholen(D, T, 1, 'wut', 1.9, 1.2); steh(D['wim'], -.3, -5.0, .15, T, 0, 'ernst', (.2, .3), kopf=(-.10, 0, 0), blinz=False); D['sonne'].data.energy *= .5; ges(D, (-3.4, -10.5, 5), (-.3, -5, 3.7), 620); fk(t, 1.1, ((-.9, -10.8, 3.0), (0, -4, 4.2)), ((-.6, -9.6, 3.0), (0, -4, 4.2)), 54, -.03, None, None, .3)
@shot('a', 'S18', 'wim', 'held', 'helm', 'hammer', 'sr_')
def s18(D, t, T):
    a = .55; q = ein(t, .15, a); H = druck(D, 0, -2, T, 'ernst', 'wut' if t < a else 'schock', 1, (-.38, .1, 0)); D['held'].armR.rotation_euler = (2.7, 0, .1); D['wim'].armR.rotation_euler[0] = lerp(.2, 1.85, q); ruest(D); hand_an(D['held'], D['hammer'], -1, (0, -.1, -1.0), (PI - .5, 0, 0)); D['sr'].pose(tuple(H), t - a, 6, (PI / 2, 0, .1)); ges(D, (-4, -12, 6), (0, -2, 4.2), 1200, (1, .84, .62)); d = dauer('S18', 'S19'); fk(t, d, ((.4, -12.4, 2.4), (.3, -2, 4.2)), ((.2, -10.6, 2.6), (.1, -2, 3.8)), 58, .04, None, None, .5, a, .16)
@shot('a', 'S19', 'wim', 'held', 'helm', 'strom_', 'sr_', 'br_')
def s19(D, t, T):
    d = dauer('S19', 'S20'); q = ein(t, .25, d - .1); H = druck(D, 0, -2, T, 'wut_redet', 'schrei', 1.6, (-.35 + .3 * q, .1, 0)); gross(D['held'], 1.22 - .72 * q); D['held'].w.location.x = 2.0 - .5 * q; ruest(D, .12 * math.sin(T * 40) * q); D['strom'].pose(H + (2.6, .3, 1.8 - 2.4 * q), H + (-1.4, 0, .1), t + .4, 2.2, 1.8, 3200); D['sr'].pose((-1.3, -2, .2), t - .15, 8); D['br'].pose((-1.0, -.6, .1), t - .3, .6); ges(D, (-3, -11, 5), (-.6, -2, 4), 1300, GOLD); fk(t, d, ((.6, -12.0, 2.2), (.4, -2, 4.3)), ((.2, -10.4, 2.0), (-.1, -2, 3.5)), 60, -.06, None, None, .7, 0, .16)
@shot('a', 'S20', 'wim', 'br_', 'br2_', 'sr_', 'risse')
def s20(D, t, T):
    a = .22; F = D['wim']; q = klemm(t / a); F.pose(0, -3, z=.7 * (1 - q * q), dreh=.1, aL=(.35, .55), aR=(.35, .55), bL=.35 * (1 - q), bR=-.25 * (1 - q), kopf=(.12, 0, 0), rumpf=(.05, 0, 0)); F.gesichtsbild('ernst', (0, -.1)); D['risse'].location = (0, -3, .06); s = ein(t, a, a + .30); D['risse'].scale = (.05 + 1.25 * s,) * 2 + (1,); D['risse'].hide_render = bool(t < a); D['br'].pose((-2.6, -1.2, .1), t - a, .8); D['br2'].pose((2.8, -.6, .1), t - a - .08, .8); D['sr'].pose((0, -3, .2), t - a, 14); ges(D, (-3.5, -9, 4), (0, -3, 3.6), 900, GOLD); fuell(D, (0, -4, .9), 700 * s, GOLD); d = dauer('S20', 'S21'); fk(t, d, ((.8, -11.5, 1.0), (0, -3, 2.4)), ((.5, -10.0, 1.1), (0, -3, 3.0)), 62, .05, None, None, .7, a, .55, .08)
@shot('a', 'S21', 'held', 'helm', 'wim')
def s21(D, t, T):
    z = .05 * math.sin(T * 36); q = ein(t, .2, 1.2) - ein(t, 1.35, 1.5); F = D['held']; steh(F, .4, -4.4, .1, T, 1, 'wut' if t < 1.35 else 'weint', (0, -.4), aL=(1.05 + .3 * q + z, -.15), aR=(1.05 + .3 * q - z, -.15), kopf=(.30 - .25 * q, 0, z), rumpf=(.30 - .25 * q, 0, 0), blinz=False); gross(F, .50); p = (hand_ort(F, 1) + hand_ort(F, -1)) / 2; H = D['helm']; H.matrix_world = Matrix.Translation((.4, -6.3, .05 + .10 * abs(z) * 10 * q)) @ Euler((.10 * q, .06 * math.sin(T * 36) * q, 0)).to_matrix().to_4x4() @ Matrix.Scale(1.45, 4); steh(D['wim'], -2.2, -2.6, .5, T, 0, 'neutral', (.4, -.5), kopf=(.22, .2, 0)); ges(D, (-3, -11, 5), (.4, -4.6, 2.2), 800); d = dauer('S21', 'S22'); fk(t, d, ((.9, -13.0, 2.4), (-.3, -4, 2.2)), ((.7, -11.4, 2.2), (-.2, -4, 2.2)), 50, .04, None, None, .4)
# ------------------------------------------------ Zurückgeben
@shot('a', 'S22', 'riese', 'wim', 'strom_', 'sr_')
def s22(D, t, T):
    a = .45; q = ein(t, a, a + 1.6); p = knie(D, T, (1.3, -4.6), k=.7 * q); steh(D['wim'], -1.0, -5.0, PI / 2 - .15, T, 0, 'laecheln', (.3, .5), kopf=(-.25, .1, 0), aR=(1.55, -.1), aL=(1.55, 0), blinz=False); c = D['riese'].ort('brust', (0, -1.2, 7.1)); D['strom'].pose((-.6, -5.2, 3.5), tuple(c), t - a + .2, 1.8, 2.2, 3200); D['sr'].pose((.9, -4.9, 3.35), t - a, 9, (PI / 2, 0, .1)); riesengesicht(D, -12, -14, 2, 9000); ges(D, (-3, -12, 6), (-1, -5, 3.6), 800, GOLD); d = dauer('S22', 'S23'); fk(t, d, ((-1.4, -14.3, 2.4), (.3, 0, 6.4)), ((-1.0, -13.8, 2.2), (.2, 0, 6.8)), 72, .04, None, None, .5, a, .16)
@shot('a', 'S23', 'riese', 'wim', 'br_', 'sr_')
def s23(D, t, T):
    q = ein(t, 0, .8); s = riese(D, 0, 14, 3.0, T, misch(STEHT, BRUELLT, q), z=-2.0 * (1 - q), k=.6 + .4 * q); c = s.ort('brust', (0, -1.6, 7.1)); D['rauge'].location = tuple(c + np.array([0, -4, 0])); D['rauge'].data.energy = 15000 * q; D['sr'].pose(tuple(c), t - .25, 26, (PI / 2, 0, 0)); D['br'].pose((0, 13, .2), t - .1, 1.8); steh(D['wim'], -1.0, -5.5, PI - .2, T, 0, 'schock', kopf=(-.4, 0, 0), aL=(.4, .5), aR=(.4, .5)); riesengesicht(D, -14, -18, 0, 15000, GOLD); d = dauer('S23', 'S24'); fk(t, d, ((1.4, -14.5, 1.6), (0, 8, 11)), ((1.8, -14.3, 1.4), (0, 8, 14)), 77, -.05, None, None, .8, .1, .34, .5)
@shot('a', 'S24', 'wim')
def s24(D, t, T): w = .10 * math.sin(T * 3.2); steh(D['wim'], 0, -4.5, .05, T, 0, 'zu', (0, 0), aL=(.3, .55), aR=(.3, .55), kopf=(.10, 0, w), blinz=False); D['wim'].w.rotation_euler[1] = w * .8; ges(D, (-3, -10, 5.4), (0, -4.5, 3.6), 620); fk(t, 1.6, ((.7, -11.0, 3.2), (0, -4.5, 3.3)), ((.4, -9.4, 3.3), (0, -4.5, 3.5)), 48, .05, None, None, .3)
@shot('a', 'S25', 'wim')
def s25(D, t, T): steh(D['wim'], 0, -4.5, 0, T, 0, 'schock' if t < .8 else 'laecheln', (0, -.6 + .7 * ein(t, .4, .8)), aL=(.9, .1), aR=(.9, .1), kopf=(.18 - .22 * ein(t, .4, .8), 0, 0), blinz=False); ges(D, (-2.4, -9, 5), (0, -4.5, 3.7), 620, (1, .86, .64)); fk(t, 1.2, ((.2, -9.4, 3.7), (0, -4.5, 3.6)), ((.05, -7.8, 3.8), (0, -4.5, 3.75)), 44, 0, None, None, .3)
@shot('a', 'S26', 'wim', 'last', 'heer')
def s26(D, t, T):
    D['sonne'].data.energy = .4; D['kalt'].data.energy = 1.8; welt(D, .5); D['heer'].location = (0, 8, 0); F = D['wim']; geh_ = t * 1.0; q = math.sin(T * 5); F.pose(-2.0 + geh_, -4.0, dreh=PI / 2 - .55, rumpf=(.38, 0, 0), kopf=(.05, -.1, .05 * q), aL=(2.5, .3), aR=(2.5, .3), bL=.30 * q, bR=-.30 * q, hoch=.05 * abs(q)); F.gesichtsbild('wut' if t < 2 else 'ernst', (.2, .1)); P = D['last']; P.location = tuple(np.array(F.w.location) + np.array([.35, -.1, 6.4 * .84 + .06 * q])); P.rotation_euler = (0, .05 * q, .5); ges(D, (-3, -11, 5), (-1 + geh_, -4, 3.6), 720, (.8, .88, 1)); d = dauer('S26', 'S27'); fk(t, d, ((-1.0, -13.0, 2.0), (-1.4, -4, 4.0)), ((1.0, -12.0, 2.0), (.6, -4, 4.0)), 58, .03, None, None, .4)
@shot('a', 'S27', 'wim', 'sr_')
def s27(D, t, T):
    q = plopp(t, .25, .35); steh(D['wim'], 0, -4.2, .05, T, 0, 'laecheln', (0, .2), aR=(3.0 * q + .1, .12), aL=(.2, .3), kopf=(-.14 * q, 0, 0), blinz=False); h = hand_ort(D['wim'], -1); D['sr'].pose(tuple(h), t - .45, 7, (PI / 2, 0, 0)); fuell(D, tuple(np.array(h) + (0, -1.2, .4)), 700 * q, GOLD); ges(D, (-3.4, -10, 4), (0, -4.2, 3.6), 900, GOLD); fk(t, 1.6, ((.7, -12.2, 1.6), (-.3, -4.2, 4.1)), ((.4, -11.2, 1.5), (-.3, -4.2, 4.9)), 58, -.05, None, None, .5, .45, .12)
# ------------------------------------------------ Warum jetzt?
@shot('a', 'S28', 'riese', 'wim')
def s28(D, t, T):
    p = knie(D, T, (2.6, -3.2), k=1.0); steh(D['wim'], -2.4, -5.6, PI - .75, T, 0, 'redet', (.3, .5), kopf=(-.38, 0, 0), aR=(.9, .3), aL=(.2, .2)); riesengesicht(D, -12, -14, 2, 9000); fuell(D, (-4, -10, 6), 800); fk(t, 2.0, ((-3.0, -14.1, 3.0), (-.3, 2, 8.0)), ((-2.6, -13.4, 2.8), (-.2, 2, 8.2)), 70, .03, None, None, .4)
@shot('a', 'S29', 'riese')
def s29(D, t, T):
    a = .55; q = ein(t, 1.35, 1.75); c = antlitz(D, T, w={'kiefer': (redet(T) * 1.3 if a < t < 1.6 else .12, 0, 0), 'kopf': (.24 - .14 * q, 0, -.10 + .75 * q)}, k=1.0, watt=12000); d = dauer('S29', 'S30'); fk(t, d, (c + Vector((-2.4, -14.5, -4.6)), c + Vector((0, 0, -.5))), (c + Vector((-1.0, -11.0, -3.6)), c + Vector((0, 0, -.4))), 50, -.04, None, None, .4, 0, .04)
@shot('a', 'S30', 'riese', 'wim', 'berg', 'br_')
def s30(D, t, T):
    d = dauer('S30', 'S30.ende') + 2.0; a = dauer('S30', 'S30~opened') - .05; q = ein(t, a, a + .55); z = 1 if t < a + 1.5 or t > a + 1.68 else .04; D['berg'].location = (1.5, 92, -18 + 13 * ein(t, 0, a + .4)); D['bergauge'].scale = (1.3, 1, max(.02, 1.5 * q * z)); D['sonne'].data.energy *= lerp(1, .35, q); welt(D, lerp(1, .5, q)); riese(D, -8.6, 14, 1.7, T, misch(STEHT, {'kopf': (-.10, 0, 0), 'oberarmL': (-.3, -.5, 0), 'oberarmR': (-.3, .5, 0)}, q), dreh_=PI, k=1.0); steh(D['wim'], .9, -4.5, PI, T, 0, 'schock', kopf=(-.25, 0, 0), aL=(.15, .15), aR=(.15, .15), blinz=False); D['rauge'].data.color = (1, .10, .03); D['rauge'].location = (2, 18, 24); D['rauge'].data.energy = 30000 * q; fuell(D, (-3, -10, 6), 500 * (1 - .5 * q), (1, .6, .5)); D['br'].pose((0, 22, 8), t - a - .1, 3.0); fk(t, d, ((.6, -14.2, 1.8), (.0, 20, 13)), ((.4, -13.4, 1.8), (.6, 20, 20.5)), 74, .03, None, None, .5, 0, .06 + .22 * float(a < t < a + .9))
start(2.4)
