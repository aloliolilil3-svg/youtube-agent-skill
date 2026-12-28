"""One Handshake – Teil 1 (554)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.arenawelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
def dauer(a, b): return (Z(b) if isinstance(b, str) else b) - (Z(a) if isinstance(a, str) else a)
GR = 3.5
def fegt(D, x, y, d, T, au='traurig', **k): q = math.sin(T * 3.0); steh(D['wim'], x, y, d + .12 * q, T, 0, au, aR=(.75, -.15), aL=(1.0, -.25), rumpf=(.22, 0, 0), **{'kopf': (.12, 0, .05), **k}); hand_an(D['wim'], D['besen'], -1, (0, -.15, -1.0), (1.05, .28 + .25 * q, 0), 1.0)
def ruest(D, q=0.0): helm_an(D['held'], D['helm'], q)
# ------------------------------------------------ Die Regel
@shot('a', 0.0, 'wim', 'held', 'helm', 'strom_', 'sr_', 'br_')
def s01(D, t, T):
    q = klemm(t / .5); H = druck(D, 0, -2, T, 'schrei' if t < .35 else 'schock', 'grinst', 1, (-.42, .15, .15 * q), zuck=q); ruest(D); D['strom'].pose(H + (-1.2, 0, .1), H + (2.8, .3, 1.8), t + .45, 1.8, 1.5, 1500); D['sr'].pose(tuple(H), t - .02, 5.0, (PI / 2, 0, .1)); D['br'].pose((0, -2.4, .1), t - .02, .9); ges(D, (-5, -11, 6), (-.5, -2, 3.8), 1100, (1, .88, .72)); fk(t, 1.4, ((.0, -11.8, 2.4), (.35, -2, 3.8)), ((.8, -12.8, 2.0), (.45, -2, 4.0)), 62, .06, None, None, .8, 2, .16)
@shot('a', 1.32, 'held', 'helm', 'hammer', 'wim', 'strom_', 'br_', 'sr_')
def s01b(D, t, T):
    q = plopp(t, .05, .35); F = D['held']; steh(F, .4, 0, .15, T, 1, 'schrei', (0, .3), blinz=False, aR=(2.75 * q + .3, .25), aL=(.5 * q, .7), kopf=(-.20, 0, 0), rumpf=(-.08, 0, 0)); gross(F, 1.0 + .12 * q); ruest(D); hand_an(F, D['hammer'], -1, (0, -.1, -1.0), (PI - .35, 0, .2), 1.0); steh(D['wim'], -3.2, -2.6, .6, T, 0, 'traurig', (0, -.3), kopf=(.5, 0, .1), aL=(.05, .1), aR=(.05, .1), rumpf=(.32, 0, 0)); D['sr'].pose((.4, 0, .2), t - .05, 9); D['br'].pose((.8, .6, .1), t - .05, .8); D['strom'].pose((-2.2, -2.8, 3), (.4, -.8, 5), t + .3, 1.2, 1.3); ges(D, (-5, -12, 5), (.4, 0, 6), 1700, (1, .80, .5)); d = dauer(1.32, 'S02'); fk(t, d, ((-2.0, -11.5, 1.2), (-.3, 0, 5.2)), ((-1.4, -13.5, 1.1), (-.2, 0, 6.6)), 66, -.05, None, None, .8, 2, .26, .4)
@shot('a', 'S02', 'held', 'helm', 'reihe', 'strom_')
def s02(D, t, T):
    d = dauer('S02', 'S03'); y = 11 - 9.5 * t / d; F = D['held']; lauf(F, -.9, y, 0, T, 8, .5, 'laecheln', kopf=(.08, .35, 0)); ruest(D); D['strom'].pose((1.5, y + .5, 3.6), (-.3, y, 4.6), (t * 1.6) % 1.0, .5, 1.2, 700); D['sonne'].data.energy = lerp(5, 1.6, t / d); ges(D, (-5, y - 9, 7), (-.5, y, 6), 1100); fk(t, d, ((-3.4, -4.5, 3.6), (.3, 8, 4.8)), ((-3.0, -9.5, 3.4), (.2, 3, 4.8)), 60, .03, None, None, .6)
@shot('a', 'S03', 'heer', 'held', 'helm', 'hammer')
def s03(D, t, T):
    D['heer'].location = (0, 6, 0); F = D['held']; steh(F, 0, 1.5, 0, T, 1, 'kalt', (0, 0), aR=(.2, .2), aL=(.1, .25), kopf=(.10, 0, 0)); ruest(D); hand_an(F, D['hammer'], -1, (0, -.1, -1.0), (.25, 0, 0)); ges(D, (-6, -8, 6), (0, 1.5, 5.6), 1100); fk(t, 1.4, ((0, -13.0, 1.4), (0, 4, 5.2)), ((0, -10.5, 1.4), (0, 4, 5.4)), 62, 0, None, None, .5)
@shot('d', 'S04', 'V0', 'bauern', 'hebe', 'strom_')
def s04(D, t, T):
    F = D['V0']; q = plopp(t, .4, .3); steh(F, -.2, -1.6, .35, T, 2, 'schock' if t > .4 else 'redet', (.3, .2), aL=(1.4, .1), aR=(.4, .5), kopf=(-.05, .4, 0)); D['hebe'].location = (0, 13, 0); D['strom'].pose((6, -1.2, 3.4), (.2, -1.8, 3.6), t + .1, 1.0, 1.4, 1200); ges(D, (-5, -11, 6), (0, -1.6, 4), 1000); fk(t, 1.6, ((-3.2, -9.6, 3.6), (1.4, 0, 3.9)), ((-2.4, -8.8, 3.6), (1.0, 0, 4.0)), 56, .04, None, None, .5)
@shot('d', 'S04~lifts', 'V0', 'bauern', 'hebe', 'br_')
def s04b(D, t, T):
    q = plopp(t, .05, .55); F = D['V0']; F.pose(0, 6.0, dreh=0, aL=(3.0, .15), aR=(3.0, .15), kopf=(-.2, 0, 0), rumpf=(-.05, 0, 0)); F.gesichtsbild('schrei', (0, .4)); D['hebe'].location = (0, 6.4, 7.6 * q - .2); D['hebe'].rotation_euler = (.05 * math.sin(T * 5) * q, .07 * math.sin(T * 6) * q, 0); D['br'].pose((0, 6, .3), t - .02, 1.6); D['bauern'].location = (3.5, 1, 0); ges(D, (-5, -5, 5), (0, 6, 5), 2200, (1, .86, .66)); d = dauer('S04~lifts', 'S05'); fk(t, d, ((-3.0, -10.5, 1.2), (.2, 6, 6.6)), ((-2.2, -12.5, 1.2), (.2, 6, 8.4)), 68, -.05, None, None, .8, 0, .14)
@shot('a', 'S05', 'held', 'helm', 'heer', 'strom_')
def s05(D, t, T):
    d = dauer('S05', 'S05~champion'); D['heer'].location = (0, 3, 0); F = D['held']; steh(F, 0, -2.6, PI, T, 1, 'ernst', aL=(1.3, .5), aR=(1.3, .5), kopf=(.05, 0, 0)); ruest(D); D['strom'].pose((3.6 * math.sin(int(t / .3) * 2.3), 5 + 3 * (int(t / .3) % 3), 4.2), (0, -2, 5.6), (t % .6), .35, 1.6, 1500); welt(D, .8); ges(D, (6, -8, 10), (0, 6, 4), 2200); fk(t, d, ((5.4, -14.5, 11.5), (.2, 5, 3.0)), ((4.2, -12.5, 10.0), (.2, 6, 3.4)), 60, .05, None, None, .6)
@shot('a', Z('S05~champion') - .25, 'held', 'helm', 'hammer', 'br_', 'sr_', 'heer')
def s05b(D, t, T):
    F = D['held']; q = plopp(t, .12, .3); D['heer'].location = (0, 8, 0); steh(F, 0, 0, -.1, T, 1, 'wut' if t < .9 else 'kalt', (0, 0), blinz=False, aR=(1.7 - 1.1 * q, .1), aL=(.3, .5), kopf=(.14, 0, 0)); ruest(D); hand_an(F, D['hammer'], -1, (0, -.1, -1.0), (.62 - .4 * q, 0, 0)); D['br'].pose((-2.4, -1.4, .1), t - .15, .6); D['sr'].pose((-2.2, -2.2, .15), t - .15, 7); ges(D, (-5, -9, 5), (0, 0, 6), 1300, (1, .84, .6)); fk(t, 1.4, ((1.7, -9.6, 1.6), (-.2, 0, 5.0)), ((1.2, -7.8, 1.8), (-.1, 0, 5.8)), 58, -.05, None, None, .7, 2, .20, 1.0)
# ------------------------------------------------ Wim
@shot('a', 'S06', 'wim', 'besen')
def s06(D, t, T): fegt(D, 0, 0, .15, T, 'neutral' if t > .3 else 'traurig', blick=(0, .3), kopf=(-.10 + .15 * (1 - ein(t, .1, .5)), 0, .06)); ges(D, (-4, -7, 6), (0, 0, 3.8), 640); fk(t, 1.0, ((1.0, -6.2, 3.0), (0, 0, 3.5)), ((.7, -5.5, 3.0), (0, 0, 3.55)), 50, 0, None, None, .4)
@shot('a', 'S07', 'wim', 'besen')
def s07(D, t, T): fegt(D, 0, 8, PI - .6, T, 'traurig'); D['br'].w.location = (0, 0, -90); ges(D, (-6, 0, 8), (0, 8, 3), 900); fk(t, 1.4, ((-1.0, -13, 1.2), (0, 12, 6.0)), ((-.6, -10.5, 1.2), (0, 12, 6.0)), 66, .03, None, None, .5)
@shot('a', 'S08', 'wim', 'held', 'helm', 'strom_', 'besen')
def s08(D, t, T):
    d = dauer('S08', 'S09'); q = ein(t, .5, 1.3); H = druck(D, 0, -2, T, 'laecheln' if t < .6 else 'weint', 'grinst' if t > .7 else 'laecheln', 1, (-.25 + .45 * q, .1, .1 * q), zuck=q); ruest(D); D['besen'].location = (-4.6, 0, 2.9); D['besen'].rotation_euler = (0, -.25, .3); D['strom'].pose(H + (-1.4, 0, 0), H + (2.6, .3, 1.8), t - .45, 1.6, 1.3, 1100); ges(D, (5, -11, 6), (-.5, -2, 4), 1000, (1, .9, .76)); fk(t, d, ((1.6, -13.2, 3.6), (.45, -2, 3.8)), ((.8, -11.6, 3.2), (.35, -2, 3.7)), 58, .03, None, None, .5)
@shot('a', 'S09', 'wim', 'held', 'helm')
def s09(D, t, T):
    d = dauer('S09', 'S10'); D['sonne'].data.energy = .25; D['kalt'].data.energy = 1.6; welt(D, .35); steh(D['wim'], -1.2, -2.6, .5, T, 0, 'traurig', (.4, .4), aR=(1.55, -.05), kopf=(-.12, .35 - .9 * ein(t, .8, 2.0), 0), blinz=False); F = D['held']; lauf(F, 2.6, -.5 + 5.5 * t, PI, T, 7, .55, 'kalt'); ruest(D); ges(D, (-5, -10, 5), (-1.2, -2.6, 3.6), 620, (.75, .84, 1)); fuell(D, (3, 6, 6), 900); fk(t, d, ((-3.0, -9.6, 3.6), (.6, 0, 3.9)), ((-2.2, -8.4, 3.6), (.1, 0, 3.8)), 56, -.04, None, None, .5)
@shot('a', 'S10', 'wim', 'loeffel')
def s10(D, t, T):
    z = .05 * math.sin(T * 34); q = ein(t, .3, 2.0) - 1.0 * ein(t, 2.2, 2.45); steh(D['wim'], 0, -2, 0, T, 0, 'wut' if t < 2.2 else 'schock', (0, .4), blinz=False, aR=(1.05 + .35 * q + z, -.20), aL=(1.05 + .35 * q - z, -.20), rumpf=(-.10 * q, 0, 0), kopf=(.12, 0, z)); p = (hand_ort(D['wim'], 1) + hand_ort(D['wim'], -1)) / 2; D['loeffel'].location = tuple(p + (-.1, -.62, .1)); D['loeffel'].rotation_euler = (0, PI / 2 + .07 * math.sin(T * 34), .0); D['loeffel'].scale = (1.35,) * 3; ges(D, (-4, -9, 6), (0, -2, 3.6), 700); d = dauer('S10', 'S11'); fk(t, d, ((1.6, -9.6, 3.6), (0, -2, 3.3)), ((.9, -7.6, 3.7), (0, -2, 3.5)), 48, .03, None, None, .5, 0, .03)
# ------------------------------------------------ Der Riese
@shot('a', 'S11', 'br_', 'br2_', 'riese')
def s11(D, t, T):
    a = .32; u = max(0, t - a); riese(D, 0, KY + 22, GR, T, STEHT)
    for v, n in ((-1, 'torL'), (1, 'torR')): o = D[n]; o.location = (v * (6.3 + 5 * u), KY + 4.2 - 24 * u, 9 * u - 7.5 * u * u + .2 * abs(math.sin(t * 40)) * (t < a)); o.rotation_euler = (-2.6 * u, v * 1.5 * u, v * 1.2 * u)
    D['br'].pose((0, KY, 3), t - a, 2.2); D['br2'].pose((0, KY - 2, 7), t - a, 1.4); fuell(D, (0, KY + 6, 9), 9000 * float(t > a), (1, .6, .3)); fk(t, 1.4, ((.6, -4, 1.6), (0, KY, 7.0)), ((.3, -5.5, 1.6), (0, KY, 7.6)), 56, .05, None, None, .8, 0, .55 * float(t > a), 0)
@shot('a', 'S12', 'riese', 'br_', 'heer')
def s12(D, t, T):
    d = dauer('S12', 'S13'); y = KY + 13 - 8 * t; geh(D['riese'], 0, y, 0, T, 3.2, .34, misch(WIEGT, BRUELLT, ein(t, .7, 1.2))); s = D['riese']; s.w.scale = (GR,) * 3; kern(s, 0); [setattr(D[n], 'location', (0, 0, -90)) for n in ('torL', 'torR')]; D['br'].pose((0, y - 4, .3), t % .98, 3.5); D['heer'].location = (0, -1, 0); [setattr(o.rotation_euler, 'z', PI) for o in D['soldaten']]; riesengesicht(D, -16, -20, 2, 26000); fuell(D, (0, -7, 8), 800); fk(t, d, ((2.8, -13.5, 4.6), (0, 14, 11)), ((2.2, -12.5, 4.6), (0, 16, 20)), 76, .05, None, None, .9, 0, .28)
@shot('a', 'S13', 'held', 'helm', 'reihe', 'strom_', 'riese')
def s13(D, t, T):
    d = dauer('S13', 'S14'); y = 14 - 15.5 * t / d; F = D['held']; lauf(F, -.9, y, 0, T, 13, 1.0, 'wut', kopf=(.08, .1, 0)); F.w.scale = (1.4 * (1 + .14 * t / d),) * 3; ruest(D); D['strom'].pose((1.5, y + .8, 3.6), (-.4, y, 4.8), (t * 2.4) % .8, .4, 1.4, 1300); riese(D, 3, KY + 4, GR, T, misch(STEHT, BRUELLT, .5 + .5 * math.sin(T * 3))); riesengesicht(D, -16, -20, 2, 16000); fuell(D, (-4, y - 7, 7), 900); fk(t, d, ((-3.4, -6, 2.6), (.6, 8, 8.4)), ((-2.6, -11.5, 2.2), (.4, 3, 7.4)), 70, .05, None, None, 1.0, 0, .10)
@shot('a', 'S14', 'wim', 'held', 'helm')
def s14(D, t, T): steh(D['wim'], 0, -2.6, .1, T, 0, 'traurig', (.2, .1), aR=(1.55, -.05), kopf=(.05 + .2 * ein(t, .4, .9), 0, 0), blinz=False); lauf(D['held'], 3.0, -4 + 16 * t, PI, T, 13, 1.0, 'wut'); ruest(D); ges(D, (-4, -9, 6), (0, -2.6, 3.6), 700); fk(t, 1.0, ((-1.2, -8.8, 3.2), (.3, -2, 3.5)), ((-.8, -7.8, 3.2), (.1, -2, 3.5)), 52, -.03, None, None, .4)
@shot('a', 'S15', 'riese', 'held', 'helm', 'hammer', 'sr_', 'br_', 'strom_')
def s15(D, t, T):
    a = dauer('S15', 'S15~everything') - .15; q = klemm(t / a); riese(D, 0, 18, GR, T, STEHT); p = Vector(D['riese'].ort('brust', (0, -1.4, 7.1))); F = D['held']; z = q * (p.z - 6) + 5 * math.sin(PI * q) * .4; e = ein(t, a, a + 1.2); F.pose(1.5 - .8 * q, lerp(-3, p.y - 3.2, q) - 5 * e, z=z - 16 * e * e, dreh=PI, aR=(3.0 - 1.8 * klemm((t - a + .15) / .15), .1), aL=(2.8 - 1.8 * klemm((t - a + .15) / .15), .1), bL=.8, bR=-.7, kopf=(-.2, 0, 0), kipp=(.5 * e, 0)); F.gesichtsbild('schrei', (0, 0)); ruest(D); hand_an(F, D['hammer'], -1, (0, -.1, -1.0), (PI - .7, 0, 0)); D['sr'].pose(tuple(p + Vector((0, -1, 0))), t - a, 22, (PI / 2, 0, 0)); D['br'].pose(tuple(p + Vector((0, -1.5, 0))), t - a, 2.2, .7); D['strom'].pose((0, -12, 1), tuple(p), -1); riesengesicht(D, -16, -20, 2, 16000); D['rauge'].location = tuple(p + Vector((0, -4, 0))); D['rauge'].data.energy = 14000 * float(t > a) * math.exp(-4 * max(0, t - a)); d = dauer('S15', 'S16'); fk(t, d, ((6.5, -13, 3.0), (0, 14, 13)), ((5.5, -11, 3.0), (0, 16, 20)), 72, .06, None, None, .8, 0, .06 + .6 * float(a < t < a + .3))
@shot('a', 'S16', 'riese')
def s16(D, t, T):
    riese(D, 0, 18, GR, T, {**STEHT, 'kopf': (.34, 0, .05 * math.sin(T)), 'kiefer': (.03, 0, 0)}); c = riesengesicht(D, -14, -16, 3, 15000); d = dauer('S16', 'S17'); fk(t, d, (c + Vector((3.0, -17, -6)), c + Vector((0, 0, -.4))), (c + Vector((1.4, -12, -4.4)), c + Vector((0, 0, -.2))), 50, .04, None, None, .5)
def schritt(D, T, t, d, y0, y1, hoch=1.0): q = klemm(t / d); u = math.sin(PI * q); W = {**STEHT, 'beinR': (-.95 * u, 0, 0), 'wadeR': (.75 * u, 0, 0), 'beinL': (.28 * u, 0, 0), 'oberarmL': (-.5 * u, -.2, 0), 'kopf': (.30, 0, 0)}; return riese(D, 0, lerp(y0, y1, sanft(q)), GR, T, W)
@shot('a', 'S17', 'riese', 'held', 'helm', 'hammer', 'br_')
def s17(D, t, T):
    d = dauer('S17', 'S18'); schritt(D, T, t, d + .15, 13, 6); F = D['held']; F.pose(-3.4, -3.0, z=-.2, dreh=.6, hoch=-1.0, bL=-1.45, bR=-1.2, kopf=(-.55, .4, 0), rumpf=(-.15, 0, 0), aL=(1.6, .5), aR=(.4, .5)); F.gesichtsbild('schock', (0, .6)); ruest(D); D['hammer'].location = (1.0, -5, .8); D['hammer'].rotation_euler = (PI / 2, .2, .9); D['br'].pose((-3, 0, .1), t - d + .2, 2.0); riesengesicht(D, -16, -20, 2, 14000); fuell(D, (-1, -9, 4), 700); fk(t, d + .1, ((-1.0, -11.5, 1.4), (-1.6, 2, 6.0)), ((-.8, -10.8, 1.4), (-1.4, 2, 7.4)), 76, .06, None, None, .7, 0, .12)
@shot('a', 'S18', 'riese', 'heer', 'br_')
def s18(D, t, T):
    d = dauer('S18', 'S19'); D['heer'].location = (0, -4, 0); [setattr(o.rotation_euler, 'z', PI) for o in D['soldaten']]; schritt(D, T, t, d + .1, 15, 5); D['br'].pose((0, 4, .1), t - d + .25, 2.4); riesengesicht(D, -16, -20, 2, 14000); fuell(D, (0, -10, 9), 1000); fk(t, d, ((3.4, -13, 5.6), (0, 6, 9)), ((2.6, -12, 5.0), (0, 6, 12)), 74, -.05, None, None, .8, 0, .16)
@shot('a', 'S19', 'riese', 'wim', 'besen')
def s19(D, t, T):
    d = dauer('S19', 'S20'); q = ein(t, 0, d); steh(D['wim'], .6, -5.5, PI, T, 0, 'schock', kopf=(-.5, 0, 0), aL=(.2, .2), aR=(.75, -.1), blinz=False); hand_an(D['wim'], D['besen'], -1, (0, -.15, -1.0), (.75, 0, 0)); riese(D, 0, 15 - 2 * q, GR * .92, T, misch(STEHT, {'huefte': (.12, 0, 0), 'bauch': (.25, 0, 0), 'brust': (.35, 0, 0), 'kopf': (.30, 0, 0)}, q)); riesengesicht(D, -14, -16, 0, 15000); fuell(D, (-3, -11, 6), 700); fk(t, d, ((1.6, -14.5, 1.6), (.1, 4, 13)), ((1.2, -13, 1.6), (.1, 4, 14.5)), 76, .04, None, None, .5, 0, .05)
@shot('a', 'S20', 'riese', 'wim')
def s20(D, t, T):
    q = ein(t, .0, 1.5); steh(D['wim'], -3.9, -4.6, PI / 2 + .25, T, 0, 'schock', (.2, .5), kopf=(-.35, 0, 0), aL=(.25, .25), aR=(.3 + .5 * ein(t, 2.0, 2.8), .2), blinz=False); w = misch({**KNIET, 'oberarmR': (-.2, .1, 0), 'unterarmR': (-1.9, 0, 0)}, misch(KNIET, {'kopf': (.12, 0, -.60 + .06 * math.sin(T * 1.3))}, 1), q); spitze_an(D, (0, -3.8), 2.7, T, misch(KNIET, {'kopf': (.12, 0, -.60)}, 1), dreh_=.80); o = tuple(D['riese'].w.location); riese(D, o[0], o[1], 2.7, T, w, dreh_=.80, z=lerp(-1.3, -2.35, ein(t, 0, .7)) * 2.7); riesengesicht(D, -12, -14, 2, 9000); fuell(D, (-4, -9, 6), 900); fk(t, 3.4, ((-1.6, -14.3, 2.6), (-1.5, 3, 8.4)), ((-1.8, -13.5, 2.2), (-1.7, 2, 7.0)), 77, -.04, None, None, .5, 0, .03)
start(2.0)
