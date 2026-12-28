"""I Turned It to the TOP (548), Teil 2 – als Film mit Dialogen, kein Erzähler."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.uhrsprech import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
OFFEN = {**NULL, 'brust': (-.18, 0, 0), 'oberarmL': (-1.9, -.75, 0), 'oberarmR': (-1.9, .75, 0), 'unterarmL': (-.4, 0, 0), 'unterarmR': (-.4, 0, 0)}
GREIF = {**SCHREI, 'huefte': (.55, 0, 0), 'bauch': (.25, 0, 0), 'kopf': (-.35, 0, 0), 'oberarmR': (-1.75, .1, 0), 'unterarmR': (-.15, 0, 0), 'fingerR': (-.4, 0, 0), 'oberarmL': (-.5, -.9, 0)}
def aus(D): [zeig(m, i == 0) for i, m in enumerate(D['leo'].mk)]
def tor_(D, p, gr, t=0.0, watt=9000, d=0.0): P = D['portal']; P.location = p; P.scale = (max(.01, gr),) * 3; P.rotation_euler = (0, .25 * t, d) if False else (0, 0, d); P.children[-1].rotation_euler = (0, .5 * t, 0); D['plicht'].location = (p[0], p[1] - 2.5, p[2]); D['plicht'].data.energy = watt
def paar(D, T, le='ernst', ti='angst', bl=(.3, .3), bt=(-.3, -.5), kL=(.10, 0, .2), kT=(-.25, 0, -.2)):
    dunkel(D, .55); tor_(D, (0, 7, 6.4), 6.4, T, 16000); steh(D['leo'], -1.35, -3.6, .55, T, 0, le, bl, kopf=kL, aL=(.55, .30), aR=(.1, .1)); steh(D['tim'], 1.35, -3.8, -.60, T, 1, ti, bt, kopf=kT, aR=(.85, .30), aL=(.1, .1)); drehe(D['leo'].dr, .6)
def lichtkugel(D, p, r, watt): o = D['welle']; o.location = p; o.scale = (max(.01, r),) * 3; zeig(o, r > .02); D['wellel'].location = (p[0], p[1] - r - 1.5, p[2] + r * .6); D['wellel'].data.color = (.75, .92, 1); D['wellel'].data.energy = watt
def suche(D, F, t, T, st, q, au, z=0.0): steh(F, 0, -4, .06, T, 1, au, (0, .7), kopf=(.24, 0, 0), aL=(1.30, -.40), aR=(1.15, .45)); drehe(F.dr, q); D['uhrl'].location = tuple(F.uhr.matrix_world @ Vector((0, -1.3, 0))); D['uhrl'].data.energy = 55; ges(D, (-3, -11, 7), (0, -4, 4), 520)
# ---- Nicht zu schlagen
@shot('p', 0.0, 'leo', 'tim', 'sf', 'br_')
def s01(D, t, T):
    q = klemm(t / 1.2); dunkel(D, .4); sonnenriese(D, 4.4 - 2 * q, lerp(25, 21, q), -.08, T, 3.1, misch(SCHREI, GREIF, .45 + .55 * q), 0, 160000); lauf(D['leo'], -2.1, lerp(-3.4, -4.6, q), .10, T, 13, .85, 'schock', kopf=(0, 0, .3), arme=(-.8, .9)); steh(D['tim'], 1.15, -6.3, -.10, T, 1, 'schrei', blinz=False, kopf=(-.1, 0, .12), aL=(.5, .9), aR=(1.9, .4)); D['br'].pose((3, 12, 0), t + .25, 2.2, .3); ges(D, (-5, -13, 7), (0, -5, 3.6), 900, (1, .75, .5)); fk(t, 1.4, ((-.2, -14.6, 1.1), (.1, 0, 9.0)), ((-.1, -13.8, 1.1), (.1, 0, 8.8)), 70, .06, None, None, 1.1, 0, .30, .8)
@shot('p', Z('S01.ende') + .02, 'sf', 'br_', 'br2_', 'leo')
def s01b(D, t, T):
    z = .22; u = t - z; dunkel(D, .4); q = klemm(t / z); sonnenriese(D, 4, 13, -.12, T, 2.6, misch(SCHREI, GREIF, q), 0, 120000); D['br'].pose((-.5, -1, 0), u, 2.6, .5); D['br2'].pose((1.5, 1, 0), u - .05, 1.8, .3); hocke(D['leo'], -2.4, -6.4 - 3 * max(0, u), .4, .8, 'schrei', kopf=(-.1, 0, 0), aL=(2.2, .6), aR=(1.6, .5)); ges(D, (-5, -14, 7), (0, 0, 6), 2200, (1, .75, .5)); fk(t, .8, ((1.0, -15.0, 1.6), (0, 0, 7.0)), ((.8, -14.4, 1.6), (0, 0, 6.2)), 68, -.07, None, None, 1, 0, .9 * (u > 0), 2.4)
@shot('p', Z('S02') - .22, 'leo', 'tim', 'krater', 'sf')
def s02(D, t, T):
    dunkel(D, .5); sonnenriese(D, 5, 110, .1, T, 7.0, RUHE, 0, 1300000); D['krater'].location = (0, -1.0, 0); zwei(D, T, 'traurig', 'angst', bl=(.35, -.2)); auf_leo(D, t, 2.6, weit=1.0)
@shot('p', Z('S03') - .10, 'leo', 'tim')
def s03(D, t, T):
    dunkel(D, .5); zwei(D, T, 'ernst', 'angst', bl=(0, .6) if t < .5 else (.35, -.1), aL=(1.35, -.25), aR=(1.1, .35)); auf_leo(D, t, 1.6, -.04)
@shot('p', Z('S03.ende') + .04, 'leo')
def s03b(D, t, T):
    dunkel(D, .4); macro(D, t, T, klack(t, [.18, .52], [.92, .8, .6]), 1.0, (.5, 2.5, -.6), (.2, 1.7, -.2), 38, .05, c=(1, .6, .35))
# ---- Der Türwächter
@shot('p', Z('S04') - .62, 'leo', 'tuerw')
def s04(D, t, T):
    z = .16; M = D['tuerw']; riesig(M, 1.35); an = t >= z; zeig(M.w, an); zeig(D['leo'].w, not an); dunkel(D, .6); steh(D['leo'], 0, -1.5, 0, T, 0, 'ernst'); M.pose(0, -1.5, .25 * math.sin(T * 1.4), .06, 0, misch(RUHE, OFFEN, .35 * sanft(klemm((t - z) / 1.2)))); verwandle(D, (0, -2.2, 7), t - z, 8, .55, 30000); ges(D, (-5, -13, 9), (0, -1, 9), 2600, (.8, .9, 1)); fk(t, 1.6, ((.8, -14.4, 1.4), (0, 0, 7.4)), ((.5, -13.4, 1.6), (0, 0, 9.0)), 64, .04, None, None, .8)
@shot('p', Z('S04~i', 1) if False else Z('S04~open') - .22, 'tuerw', 'portal', 'leo')
def s05(D, t, T):
    z = Z('S04~doors') - Z('S04~open') + .10; q = plopp(t, z, .45); zeig(D['leo'].w, False); dunkel(D, .55); M = D['tuerw']; riesig(M, 1.2); M.pose(-3.2, 1.0, 0, PI - .75, 0, misch(RUHE, OFFEN, klemm(t / .5))); tor_(D, (2.6, 9, 6.6), 6.4 * q, T, 30000 * q); D['portal'].hide_render = False; ges(D, (-8, -12, 9), (-2, 1, 8), 1800, (.8, .9, 1)); fk(t, 1.5, ((-.6, -14.5, 1.5), (.3, 0, 6.8)), ((-.3, -13.4, 1.5), (.5, 0, 7.0)), 62, -.04, None, None, .8)
@shot('p', Z('S05') - .30, 'portal', 'menge', 'sf', 'V', 'tuerw')
def s06(D, t, T):
    dunkel(D, .55); D['menge'].rotation_euler = (0, 0, 0); D['menge'].location = (0, -2 + 5.4 * t, 0); tor_(D, (0, 12, 6.8), 6.8, T, 30000); riesig(D['tuerw'], 1.2); D['tuerw'].pose(-8.0, 10.5, 0, .7, 0, OFFEN); sonnenriese(D, 20, 130, -.1, T, 10, SCHREI, 0, 2500000)
    for i, (x, y) in enumerate(((-3.6, -8.4), (3.4, -6.4), (-1.3, -4.4), (1.2, -10.2))): lauf(D['V'][i], x, y + 5.4 * t, PI, T + .3 * i, 13, .9, 'schock', saat=i)
    ges(D, (0, -14, 9), (0, 0, 4), 900); fk(t, 2.6, ((.2, -17.5, 5.6), (0, 6, 6.4)), ((.1, -13.5, 5.2), (0, 6, 6.6)), 60, .03, None, None, .9, 0, .08)
@shot('w', Z('S05.ende') + .10, 'portal', 'V', 'menge')
def s06b(D, t, T):
    tor_(D, (0, 6, 6.2), 6.2, T, 9000); zeig(D['menge'], False)
    for i, (x, y) in enumerate(((-3.0, 3.6), (2.9, 2.2), (-1.0, .4), (1.3, 5.2))): lauf(D['V'][i], x, y - 6 * t, 0, T + .3 * i, 13, .9, ('schock', 'angst', 'schock', 'schrei')[i], saat=i)
    ges(D, (-4, -14, 8), (0, 0, 4), 1500); fk(t, 1.6, ((.6, -14.2, 1.3), (0, 0, 5.2)), ((.4, -13.4, 1.3), (0, 0, 5.4)), 62, -.04, None, None, .9)
# ---- Der Bruder
@shot('p', Z('S06') - .42, 'leo', 'tim', 'portal')
def s07(D, t, T): paar(D, T, ti='angst'); ges(D, (-3, -9, 6), (1.4, -4, 3.4), 520); fk(t, 1.7, ((-1.6, -7.7, 4.6), (1.3, -3.8, 3.25)), ((-1.2, -7.2, 4.5), (1.3, -3.8, 3.3)), 40, -.03, None, None, .4)
@shot('p', Z('S07') - .10, 'leo', 'tim', 'portal')
def s08(D, t, T): n = .12 * math.sin(klemm(t / .7) * TAU); paar(D, T, 'laecheln', kL=(.06 + n, 0, .2)); ges(D, (3, -9, 6), (-1.3, -3.6, 4.5), 520); fk(t, 1.4, ((1.9, -8.2, 3.5), (-1.25, -3.6, 4.4)), ((1.6, -7.6, 3.7), (-1.25, -3.6, 4.45)), 38, .03, None, None, .4)
@shot('p', Z('S08') - .10, 'leo', 'tim', 'portal')
def s09(D, t, T): paar(D, T, ti='weint'); ges(D, (-3, -9, 6), (1.4, -4, 3.4), 520); fk(t, 1.7, ((-1.6, -7.7, 4.6), (1.3, -3.8, 3.25)), ((-1.2, -7.2, 4.5), (1.3, -3.8, 3.3)), 40, -.03, None, None, .4)
@shot('p', Z('S09') - .22, 'leo', 'tim', 'portal')
def s10(D, t, T): n = .12 * math.sin(klemm(t / .7) * TAU); paar(D, T, 'traurig' if t < .2 else 'laecheln', kL=(.06 + n, 0, .2)); ges(D, (3, -9, 6), (-1.3, -3.6, 4.5), 520); fk(t, 1.4, ((1.9, -8.2, 3.5), (-1.25, -3.6, 4.4)), ((1.6, -7.6, 3.7), (-1.25, -3.6, 4.45)), 38, .03, None, None, .4)
@shot('p', Z('S09.ende') + .10, 'leo', 'tim', 'portal')
def s11(D, t, T):
    dunkel(D, .55); tor_(D, (.6, 5, 6.2), 6.2, T, 16000); y = lerp(-3.6, 3.4, sanft(klemm(t / 1.2))); lauf(D['tim'], 1.0, y, PI - .25 * klemm(t / 1.4), T, 7, .4, 'laecheln', kopf=(0, 0, -.5 * klemm((t - .7) / .5))); steh(D['leo'], -1.45, -5.6, .30, T, 0, 'laecheln' if t < .75 else 'traurig', (-.2, .3), blinz=False, kopf=(.14, 0, -.12), aL=(.1, .1), aR=(.1, .1)); ges(D, (-4, -11, 6), (-1.9, -5.6, 4.5), 480); fk(t, 2.0, ((-.3, -12.8, 3.8), (-.3, -4, 4.3)), ((-.4, -11.8, 3.9), (-.4, -4, 4.4)), 50, 0, None, None, .4)
@shot('p', Z('S10') - .30, 'leo', 'tim', 'portal')
def s12(D, t, T):
    a = .25; q = klemm((t - a) / 1.7); g = 6.2 * (1 - q ** 1.6 * .97); dunkel(D, .55); tor_(D, (.4, 6, 6.2), g, T, 16000 * (1 - .8 * q)); zeig(D['tim'].w, g > 3.0); lauf(D['tim'], .55, lerp(3.4, 4.6, klemm(t / 1.2)), 0, T, 12, .6, 'schrei', arme=(1.8, 1.8)); steh(D['leo'], -1.25, -2.6, PI - .25, T, 0, 'traurig', aL=(1.5 * plopp(t, a - .1, .25), .2), aR=(.1, .1), kopf=(.0, 0, 0)); ges(D, (0, -12, 7), (0, 3, 4), 700); fk(t, 2.0, ((1.7, -10.4, 2.4), (.3, 3, 4.1)), ((1.5, -9.2, 2.4), (.3, 3, 4.3)), 54, -.03, None, None, .5, 0, .12 * (t > a), 1.2)
# ---- Allein
@shot('p', Z('S10.ende') + .55, 'leo', 'sf')
def s13(D, t, T):
    dunkel(D, .5); sonnenriese(D, 0, lerp(74, 64, klemm(t / 1.8)), 0, T, 6.2, RUHE, 0, 900000); steh(D['leo'], 0, -1.5, PI, T, 0, 'ernst', aL=(.15, .15), aR=(.15, .15)); aus(D); ges(D, (0, -14, 9), (0, -2, 4), 260, (.7, .85, 1)); fk(t, 2.0, ((0, -16.5, 1.3), (0, 20, 12.5)), ((0, -14.5, 1.3), (0, 20, 13.5)), 66, 0, None, None, .5, 0, .05, 0)
@shot('p', Z('S11') - .25, 'sf')
def s13b(D, t, T):
    dunkel(D, .45); sonnenriese(D, 0, 60, 0, T, 6.0, misch(BEUGEN, RUHE, .4), 0, 900000); monsterlicht(D, D['sf'], 500, (1, .7, .4)); kopf_nah(D, D['sf'], t, 3.0, (-1.2, -8.6, -2.6), (-.7, -6.2, -1.7), 46, .05)
@shot('p', Z('S12') - .20, 'leo', 'sf')
def s14(D, t, T):
    dunkel(D, .5); aus(D); sonnenriese(D, 6, 60, -.1, T, 5.0, RUHE, 0, 600000); steh(D['leo'], -.6, -4.2, .08, T, 0, 'ernst' if t < .5 else 'laecheln', (0, .1), blinz=False, kopf=(-.05, 0, -.05), aL=(.15, .12), aR=(.12, .12)); ges(D, (-4, -10, 6), (-.6, -4.2, 4.5), 480, (1, .8, .6)); fk(t, 2.4, ((.4, -10.0, 3.2), (-.2, -3, 4.7)), ((.2, -8.6, 3.5), (-.3, -3, 4.7)), 46, -.03, None, None, .4)
@shot('p', Z('S12.ende') + .08, 'leo')
def s15(D, t, T): a = .85; dunkel(D, .45); aus(D); q = lerp(.90, .965, sanft(klemm(t / (a - .1)))); q = lerp(q, 1.0, klemm((t - a) / .07)); macro(D, t, T, q, 1.9, (.3, 2.4, -.1), (0, 1.25, .25), 38, .04, c=(1, .6, .35)); D['blitz'].location = tuple(D['leo'].uhr.matrix_world @ Vector((0, -1.8, .3))); D['blitz'].data.color = (.8, .95, 1); D['blitz'].data.energy = 8 + 900 * klemm((t - a) / .3) ** 2
@shot('p', Z('S13') - .25, 'leo', 'sf', 'schb_')
def s16(D, t, T):
    dunkel(D, .5); sonnenriese(D, 1.2, 22, 0, T, 2.7, misch(BEUGEN, {**SCHREI, 'brust': (-.25, 0, 0), 'huefte': (-.15, 0, 0)}, .55), 0, 130000); steh(D['leo'], -1.15, -4.0, PI - .3, T, 0, 'ernst', kopf=(-.2, 0, 0), aL=(.4, .6), aR=(.4, .6)); D['schb'].pose((-1.15, -4.0, 0), t, .25, .8); D['blitz'].location = (-1.7, -3.0, 3.0); D['blitz'].data.color = (.75, .92, 1); D['blitz'].data.energy = 500 + 1500 * klemm(t / 1.5); ges(D, (3, -8, 12), (1, 20, 22), 5200, (.8, .9, 1)); fk(t, 2.4, ((1.0, -12.6, 1.6), (.3, 0, 8.8)), ((.8, -11.6, 1.6), (.3, 0, 9.6)), 66, .05, None, None, .8, 0, .10, .2)
@shot('p', Z('S14') - .30, 'leo', 'schb_')
def s17(D, t, T):
    dunkel(D, .55); steh(D['leo'], -.2, -4.0, .06, T, 0, 'weint', (0, 0), blinz=False, kopf=(-.05, 0, .04), aL=(.25, .45), aR=(.25, .45)); drehe(D['leo'].dr, 1.0); D['schb'].pose((-.2, -4, 0), t + .4, .25, .8); D['blitz'].location = (.4, -7.0, 3.2); D['blitz'].data.color = (.75, .92, 1); D['blitz'].data.energy = 260 + 300 * klemm(t / 1.4); ges(D, (-4, -10, 6), (0, -4, 4.4), 260); fk(t, 1.6, ((.3, -8.8, 3.8), (-.15, -4, 4.35)), ((.2, -7.6, 4.0), (-.15, -4, 4.4)), 40, .02, None, None, .3)
@shot('p', Z('S14.ende') + .12, 'leo', 'sf', 'welle', 'schb_')
def s18(D, t, T):
    q = klemm(t / 1.05); r = .1 + 6.5 * q ** 3.0; dunkel(D, .5); sonnenriese(D, 7, 40, -.1, T, 3.6, misch(RUHE, SCHREI, klemm((t - .6) / .4)), 0, 260000); steh(D['leo'], -.7, -4.0, .06, T, 0, 'laecheln', (0, 0), blinz=False, kopf=(-.12, 0, 0), aL=(.4 + .4 * q, .45 + .6 * q), aR=(.4 + .4 * q, .45 + .6 * q)); drehe(D['leo'].dr, 1.0); lichtkugel(D, (-.7, -3.9, 3.0), r, 900 + 26000 * q ** 2); D['schb'].pose((-.7, -4, 0), t + 1.1, .25, .8); fk(t, 1.1, ((-.4, -11.0, 2.1), (0, 0, 5.8)), ((-.2, -14.0, 1.8), (.2, 0, 7.6)), 60, 0, None, None, .6, 0, .10, -.5)
@shot('p', Z('S14.ende') + 1.05, 'sf', 'welle', 'br_')
def s19(D, t, T):
    q = klemm(t / 1.15); r = 5 + 46 * q ** 1.7; dunkel(D, .6); sonnenriese(D, 7, 70, -.12, T, 6.0, misch(SCHREI, misch(FALL, {'brust': (-.6, 0, 0), 'kopf': (-.5, 0, 0)}, 1), klemm((t - .3) / .5)), 0, 900000 * (1 - q)); lichtkugel(D, (-4, 22, 2), r, 900000 * q); D['wellel'].location = (-6, 22 + r * .7, 30); D['br'].pose((5, 60, 30), t - .5, 6, 0); fk(t, 1.2, ((.4, -34.0, 3.0), (2.0, 40, 24)), ((.3, -37.0, 3.0), (2.0, 40, 25)), 60, .05, None, None, .8, 0, .5, 0)
@shot('a', Z('S14.ende') + 2.10, 'planet', 'welle', 'schb_')
def s20(D, t, T):
    q = klemm((t - .05) / 1.05); D['planet'].rotation_euler = (0, 0, .05 * T); a = Vector((2.5, -9.4, 2.2)); lichtkugel(D, tuple(a * (1 - q ** 1.5)), 10.6 * q ** 1.4 + .15, 60000 * q); D['schb'].pose((0, 0, -2), t - 1.35, 4.5); fk(t, 1.8, ((0, -62, 5), (0, 0, 0)), ((0, -56, 4), (0, 0, 0)), 34, .08, None, None, .5)
# ---- Weit weg
@shot('w', Z('S14.ende') + 3.15, 'frei', 'menge', 'tim')
def s21(D, t, T):
    b = .85; q = klemm(t / b); D['frei'].location = (lerp(24, 1.0, q), lerp(150, 9, q), lerp(120, 9, q)); D['frei'].scale = (lerp(4, 1.6, q),) * 3; D['frei'].rotation_euler = (T * 5, T * 3, .4); D['uhrl'].location = tuple(D['frei'].location + Vector((0, -2.5, 0))); D['uhrl'].data.energy = lerp(90000, 1500, q); steh(D['tim'], -1.2, -3.4, PI - .25, T, 1, 'weint', kopf=(-.40, 0, 0)); D['menge'].location = (0, 2, 0); [None]; ges(D, (0, -14, 9), (0, 0, 4), 900); fk(t, b, ((.3, -13.0, 1.3), (.8, 20, 13)), ((.2, -12.0, 1.3), (.8, 20, 10)), 60, .03, None, None, .7)
@shot('w', Z('S15') - .48, 'tim', 'frei', 'menge')
def s22(D, t, T):
    a = .12; q = plopp(t, a, .22); an = t >= a; F = D['tim']; F.uhr.scale = (1,) * 3 if an else (.001,) * 3; hocke(F, 0, -4, .10, .8, 'weint', (.28, 0, 0), (1.15, -.35), (1.05, .42), (0, .7)); D['menge'].location = (0, 6.5, 0); zeig(D['frei'], not an); D['frei'].location = (.1, -6.2, 2.0); D['frei'].rotation_euler = (-1.0, .2, 0); D['frei'].scale = (.9,) * 3; D['uhrl'].location = (.2, -7.0, 2.9); D['uhrl'].data.energy = 130 + 300 * q; ges(D, (-3, -11, 6), (0, -4, 3), 520); fk(t, 2.2, ((.6, -10.6, 4.0), (.1, -4.4, 2.3)), ((.4, -9.6, 4.0), (.1, -4.4, 2.5)), 44, -.03, None, None, .5)
@shot('w', Z('S16') - .30, 'tim', 'menge')
def s23(D, t, T): D['menge'].location = (0, 8, 0); suche(D, D['tim'], t, T, 1, .2 * T % 1, 'ernst'); fk(t, 2.2, ((.9, -9.4, 3.9), (0, -4, 3.1)), ((.7, -8.9, 3.9), (0, -4, 3.1)), 44, .03, None, None, .4)
@shot('w', Z('S17') - .30, 'timm')
def s23b(D, t, T): D['kalt'].data.color = (1, .55, .35); D['sonne'].data.color = (.6, .75, 1); suche(D, D['timm'], t, T, 1, .35 * T % 1, 'wut'); fk(t, 2.2, ((.9, -10.4, 5.0), (0, -4, 4.2)), ((.7, -9.8, 5.0), (0, -4, 4.2)), 44, -.03, None, None, .4)
@shot('w', Z('S18') - .30, 'alter')
def s23c(D, t, T): D['sonne'].data.energy = 2.6; suche(D, D['alter'], t, T, 1, .15 * T % 1, 'traurig'); fk(t, 2.2, ((.9, -10.6, 5.1), (0, -4, 4.3)), ((.7, -9.8, 5.1), (0, -4, 4.3)), 44, .03, None, None, .4)
@shot('w', Z('S18.ende') + .10, 'alter', 'portal')
def s24(D, t, T):
    z = .20; q = plopp(t, z, .45); tor_(D, (.4, 4.0, 5.8), 5.6 * q, T, 22000 * q); steh(D['alter'], -.2, lerp(-4.0, -2.4, sanft(klemm((t - z - .3) / .6))), PI - .1, T, 3, 'schock', kopf=(-.10, 0, 0), aL=(1.4 * klemm(t / .4), .2), aR=(.2 + .5 * q, .25)); ges(D, (0, -13, 8), (0, -3, 4), 650); fk(t, 1.4, ((1.0, -13.4, 1.6), (0, 0, 5.2)), ((.7, -12.0, 1.6), (.1, 0, 5.6)), 56, .03, None, None, .5)
# ---- Wieder auf dem Hügel
@shot('h', Z('S19') - .55, 'leo', 'alter')
def s25(D, t, T): huegelszene(D, T, 'ernst', 'neutral', (0, .6), (0, .6)); ges(D, (0, -11, 7), (0, -3, 4), 800); fk(t, 2.0, ((-.4, -12.6, 2.4), (0, -3, 3.9)), ((-.1, -11.0, 3.0), (0, -3, 3.7)), 54, .03, None, None, .5)
@shot('h', Z('S20') - .20, 'alter')
def s26(D, t, T): A = D['alter']; steh(A, 1.75, -2.9, -.35, T, 3, 'weint', (0, .2), blinz=False, kopf=(.08, 0, 0), aR=(2.05, .55), aL=(.1, .1)); ges(D, (-2, -9, 6), (1.7, -3, 4.6), 480); fk(t, 2.8, ((.6, -7.4, 4.3), (1.6, -2.9, 4.45)), ((.7, -6.6, 4.3), (1.6, -2.9, 4.5)), 38, .02, None, None, .3)
@shot('h', Z('S21') - .30, 'leo', 'alter')
def s27(D, t, T): huegelszene(D, T, 'weint', 'neutral', (.4, .3 * klemm(t / .8)), kL=(.12 * klemm(t / .8), 0, .1)); ges(D, (3, -10, 6), (-1.6, -3, 4.6), 560); fk(t, 1.3, ((2.0, -8.4, 4.6), (-1.6, -3.2, 4.3)), ((1.5, -7.6, 4.6), (-1.7, -3.2, 4.4)), 38, .03, None, None, .4)
@shot('h', Z('S21~red') - .25, 'leo', 'alter')
def s28(D, t, T):
    zeig(D['leo'].w, False); steh(D['alter'], 1.75, -2.9, -.45, T, 3, 'weint', (-.2, .4), blinz=False, kopf=(.22, 0, 0), aR=(1.05, .30), aL=(.1, .1)); p = Vector(hand_ort(D['alter'], -1, (0, -.5, -.80))); ges(D, (-1, -9, 6), tuple(p), 420); a = p + Vector((-1.4, -4.6, 1.7)); b = p + Vector((-.8, -2.9, 1.0)); fk(t, 1.7, (tuple(a), tuple(p)), (tuple(b), tuple(p)), 40, -.05, None, None, .3)
@shot('h', Z('S22') - .35, 'leo', 'alter')
def s29(D, t, T): huegelszene(D, T, 'weint', 'schock' if t < .3 else 'weint', (.3, -.1), kL=(-.04, 0, .05)); ges(D, (3, -10, 6), (-1.6, -3, 4.6), 560); fk(t, 1.3, ((1.4, -8.0, 4.4), (-1.7, -3.2, 4.4)), ((.9, -6.6, 4.5), (-1.7, -3.2, 4.45)), 34, -.02, None, None, .3)
@shot('h', Z('S23') - .55, 'leo', 'alter')
def s30(D, t, T):
    a = Z.ende - Z('S23') + .85; A, L = D['alter'], D['leo']
    if t < a: L.uhr.scale = (1,) * 3; steh(L, -1.75, -3.2, .75, T, 0, 'weint', (0, 0)); steh(A, 1.75, -2.9, -.55, T, 3, 'schock' if t < .5 else 'weint', (-.2, .1), blinz=False, kopf=(.05 - .10 * klemm((t - .6) / .5), 0, 0), aR=(.6, .3), aL=(.1, .1)); ges(D, (-2, -9, 6), (1.7, -3, 4.6), 480); fk(t, a, ((-.4, -8.8, 4.4), (1.65, -2.9, 4.45)), ((.2, -7.0, 4.4), (1.65, -2.9, 4.5)), 38, .02, None, None, .3)
    else:
        u = t - a; q = sanft(klemm(u / .5)); L.uhr.scale = (1,) * 3; steh(L, lerp(-1.6, -.62, q), -3.0, 1.35, T, 0, 'zu', blinz=False, kopf=(.10, 0, .3), aL=(1.35, .25), aR=(1.35, .25)); steh(A, .72, -3.0, -1.35, T, 3, 'zu', blinz=False, kopf=(.25, 0, -.3), aL=(1.2, .2), aR=(1.2, .2)); D['uhrl'].location = (0, -4.6, 3.2); D['uhrl'].data.energy = 260; ges(D, (0, -11, 6), (0, -3, 4), 520); fk(u, 2.0, ((0, -10.4, 3.4), (0, -3, 4.0)), ((0, -13.4, 3.0), (0, -3, 4.9)), 48, 0, None, None, .3)
if __name__ == '__main__': start(2.2)
