"""Nobody Comes Back From This SLIDE! Part 1 (477) – der Ameisenlöwe und die Rutsche."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from slidewelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
@shot('grube', 0.0, 'nilo', 'kopf', 'wurf')
def s01a(D, t, T):
    r = 15.5 - 3.2 * t; rutsch(D, D['nilo'], -PI / 2, r, 'schock', T); D['kopf'].pose(0, 0, -24.0, 0, 0, auf=.95 - .5 * abs(math.sin(T * 6)), kopf=(-.62, 0, .04 * math.sin(T * 20))); D['kopf'].blick(0, -.1, 0); z = D['G'].hoehe(4, -r); D['wurf'].pose((t * 1.5 + .35) % 1.0, (5, -r + 3, z), (9, -r - 6, z + 5), 3.0, .7, 2.0)
    fahrt(t, 1.0, ((2.6, -r - 10.0, -3.2), (.2, -5, -17.4)), ((1.7, -r - 8.4, -4.9), (.1, -5, -17.8)), 46, .10, 6, None, 2.2)
@shot('grube', 'S01~comes', 'nilo', 'a0', 'wurf')
def s01b(D, t, T):
    r = 27 - 8.5 * t; z = D['G'].hoehe(0, -r); rutsch(D, D['nilo'], -PI / 2, r, 'schock', T, um=False); D['a0'].pose(3.0, -r - 3.4, D['G'].hoehe(3.0, -r - 3.4) + .2, .1, T, .9, kipp=-.55); D['wurf'].pose((t * 1.6 + .2) % 1.0, (-2.5, -r + .5, z), (-6, -r + 3, z + 3), 1.6, .7, 1.4)
    fahrt(t, 1.8, ((1.4, -r + 8.0, z + 2.0), (.5, -r - 1, z + 1.6)), ((-.8, -r + 7.0, z + 1.8), (.5, -r - 1, z + 1.7)), 54, -.06, 5, None, 2.0)
@shot('grube', 'S02', 'kopf', 'nilo')
def s02(D, t, T):
    r = 13.5 - 2.2 * t; rutsch(D, D['nilo'], -PI / 2, r, 'schock', T); k = ein(t, .7, 1.3); D['kopf'].pose(0, 0, -24.2, 0, 0, auf=.25 + .75 * k + .08 * math.sin(T * 12), kopf=(-.55, 0, .05)); D['kopf'].blick(0, -.2, .3 - .3 * k); fahrt(t, 2.3, ((4.5, -25, 1.5), (0, -4, -19.6)), ((2.8, -21.5, -1.0), (0, -3, -20.0)), 45, .04, 5)
@shot('wueste', 'S03', 'loewe')
def s03(D, t, T): stell(D, 0, -16, 0, T, 0, auf=.35 + .1 * math.sin(T * 3), kopf=(-.05, .12 * math.sin(T * 1.5), 0)); D['loewe'].blick(.35, .1, .25 if (t < .9 or t > 1.0) else 1.0); fahrt(t, 1.9, ((1.2, -25.0, 3.3), (.3, -16, 2.8)), ((5.2, -30.5, 5.2), (0, -15, 2.6)), 46, .02, 2.8, (0, -19, 2.5), .7, wucht=3)
@shot('wueste', 'S04', 'loewe')
def s04(D, t, T): stell(D, .8, -10 - 3.8 * t, PI, T, 1, auf=.2); fahrt(t, 1.9, ((-3.6, -30.0, 3.0), (.4, -12, 2.6)), ((-3.0, -29.5, 2.6), (.4, -14.5, 2.8)), 44, -.03, 3.2, (0, -17, 2.5), 1.3)
@shot('ruecken', 'S05', 'nilo', 'opa', 'vorbei')
def s05(D, t, T):
    D['vorbei'].location = (0, 26 - 21 * t, 0); g = ein(t, 1.05, 1.2) * (1 - ein(t, 1.45, 1.8)); steh(D['nilo'], -1.5, -2, .1, T, 0, 'froh' if t < 1.05 else 'schock', kopf=(.1 * g, .5 * g, 0), hoch=.05 * abs(math.sin(T * 9))); steh(D['opa'], 1.9, -.6, -.1, T, 2, 'laecheln', hoch=.05 * abs(math.sin(T * 9))); fahrt(t, 2.1, ((.3, -12.5, 3.6), (.2, 0, 3.6)), ((.2, -11.0, 3.4), (.2, 0, 3.7)), 48, .02, 3, None, 1.4)
@shot('ruecken', 'S06', 'nilo', 'opa', 'spur')
def s06(D, t, T): steh(D['nilo'], -1.6, -5, PI, T, 0, 'froh', aR=(1.4, .5)); steh(D['opa'], 1.5, -4.6, PI - .1, T, 2, 'froh', kopf=(.05, 0, 0)); D['spur'].location = (0, -4 * t, 0); fahrt(t, 1.8, ((.6, -14.5, 7.4), (0, 8, -1.0)), ((.3, -13.0, 7.2), (0, 8, -1.4)), 52, -.02, 4, None, 1.2)
@shot('wueste', 'S07', 'loewe', 'linie')
def s07(D, t, T):
    q = 2.3 + 1.5 * t; x, y, d = linie(q); stell(D, x, y, d + PI, T, 1.0, auf=.2); D['maske'](q); fahrt(t, 2.5, ((x + 6.5, y - 18, 7.6), (x, y - .8, .9)), ((x + 4.5, y - 19, 10.0), (x, y - 1.2, .6)), 50, .03, 3.5, None, .8)
@shot('wueste', 'S08', 'loewe', 'linie')
def s08(D, t, T):
    q = 4.0 + 2.28 * ein(t, 0, 1.6); x, y, d = linie(q); stell(D, x, y, d + PI, T, 1.0 if t < 1.6 else 0, auf=.2); D['maske'](q); fahrt(t, 2.7, ((0, -34, 15), (0, -19, 0)), ((0, -30, 31), (0, -18.6, 0)), 50, 0, 8, None, .6)
@shot('loch', 'S09', 'loewe', 'wurf', 'wurf2')
def s09(D, t, T):
    k = ein(t, .15, 1.5); D['loewe'].pose(0, 1.2 - .5 * k, D['G'].hoehe(0, 0) + 5.6 - 7.6 * k, 2.6 * (1 - ein(t, .1, 1.5)), T, 1 - k, auf=.5 + .3 * math.sin(T * 6), kopf=(-.55 * k, 0, 0)); D['loewe'].blick(0, .2, .2 if t < 1.7 else .55); a = T * 7
    for i, w in enumerate(('wurf', 'wurf2')): q = (t * 1.7 + i * .5) % 1.0; D[w].pose(q if t < 1.45 else 5, (2 * math.cos(a + i * 3), 2 * math.sin(a + i * 3), -4), (9 * math.cos(a + i * 3), 9 * math.sin(a + i * 3), 1), 4, .6, 2)
    fahrt(t, 2.4, ((3.5, -15.5, 8.2), (0, 0, -1.2)), ((1.6, -11.5, 6.6), (0, .3, -3.6)), 52, .03, 8)
@shot('grube', 'S10', 'a0', 'kopf')
def s10(D, t, T):
    k = klemm((t - 1.0) / 1.3); r = 32.6 - 1.6 * ein(t, 0, .8) - 13 * k ** 1.6; z = D['G'].hoehe(0, -r); D['kopf'].pose(0, 0, -24.6, 0, 0, auf=.5, kopf=(-.45, 0, 0)); D['a0'].pose(0, -r, z + (.18 * abs(math.sin(T * 9)) if t < .9 else .1), PI, T, .1 if t < .9 else 1.0, kipp=.75 * ein(t, .9, 1.15), kopf=(0, 0, .25 * math.sin(T * 6))); fahrt(t, 2.4, ((3.4, -38.5, 6.0), (0, -30.5, 1.4)), ((2.4, -35.5, 6.6), (0, -21, -5)), 46, .03, 4.5)
@shot('grube', 'S11', 'a0', 'wurf', 'wurf2', 'kopf')
def s11(D, t, T):
    tr = 1.1; r = 17 + 2.6 * min(t, tr) - 9 * max(0, t - tr) ** 1.3; D['kopf'].pose(0, 0, -24.6, 0, 0, auf=.4 + .5 * ein(t, .5, .7), kopf=(-.45, 0, 0)); z = D['G'].hoehe(0, -r); D['a0'].pose(0, -r, z + .1, 0, T, .7 + .3 * math.sin(T * 12) if t < tr else 1.0, kipp=(-.55 if t < tr else -.55 + 6.2 * ein(t, tr, tr + .7)), hoch=.5 * math.sin(PI * klemm((t - tr) / .7)))
    for i, w in enumerate(('wurf', 'wurf2')): D[w].pose(t - .45 - .12 * i, (0, -3, -17), (0, -17 - 2.6 * tr, D['G'].hoehe(0, -19.8) + 1.5), 6, .65, 1.5)
    fahrt(t, 1.95, ((4.5, -27.5, 3.0), (0, -17.5, -7.0)), ((2.5, -25.5, 2.4), (0, -15, -9)), 50, -.04, 5, None, 1.6)
@shot('rand', 'S12', 'nilo', 'lia', 'ben', 'opa')
def s12(D, t, T): z = math.sin(T * 34) * .03; steh(D['nilo'], -1.9, -33.8, .1, T, 0, 'angst', (.3, -.5), hoch=z); steh(D['lia'], .3, -33.0, 0, T, 1, 'angst', (0, -.5), aL=(2.2, -.2), aR=(2.2, -.2), hoch=-z); steh(D['ben'], 2.5, -33.9, -.1, T, 4, 'schock', (-.3, -.5), hoch=z); D['opa'].w.location = (0, -90, 0); fahrt(t, 1.5, ((.5, -45.0, 4.0), (.3, -33, 3.6)), ((.3, -43.0, 4.0), (.3, -33, 3.8)), 46, .02, 3)
@shot('rand', 'S13', 'opa', 'nilo', 'lia', 'muenze')
def s13(D, t, T):
    g = ein(t, .35, .6); steh(D['opa'], .3, -36.0, .05, T, 2, 'froh' if g > .5 else 'schief', (0, 0), kopf=(-.04, 0, .10 * g), aR=(1.9 * g, -.15), aL=(.1, .1)); steh(D['nilo'], -3.0, -32.6, .2, T, 0, 'angst'); steh(D['lia'], 3.1, -32.4, -.2, T, 1, 'angst'); D['muenze'].location = (-.72, -37.7, 1.4 + 2.9 * g + .8 * math.sin(PI * klemm((t - .7) / .7))); D['muenze'].rotation_euler = (0, 0, T * 9); fahrt(t, 1.7, ((-.8, -44.5, 4.0), (.1, -36, 4.0)), ((-.4, -41.6, 4.3), (.1, -36, 4.25)), 42, -.03, 2.2, (0, -36.6, 4.3))
@shot('rand', 'S14', 'bude', 'opa', 'a0', 'a1', 'muenze')
def s14(D, t, T): steh(D['opa'], 0, -35.4, 0, T, 2, ('redet', 'froh')[int(T * 7) % 2], z=.55, aL=(2.3 + .3 * math.sin(T * 9), .35), aR=(2.3 - .3 * math.sin(T * 9), .35), hoch=0) if False else (steh(D['opa'], 0, -35.4, 0, T, 2, ('redet', 'froh')[int(T * 7) % 2], aL=(2.3 + .3 * math.sin(T * 9), .35), aR=(2.3 - .3 * math.sin(T * 9), .35), hoch=.9)); D['a0'].pose(-2.5, -41.6, .1, PI - .3, T, .5 + .4 * abs(math.sin(T * 6)), .3 * abs(math.sin(T * 7))); D['a1'].pose(2.6, -42.2, .1, PI + .3, T + 1, .7, .3 * abs(math.sin(T * 7 + 1))); D['muenze'].location = (0, 0, -99); fahrt(t, 2.8, ((-2.4, -51.0, 3.2), (0, -37, 4.8)), ((-1.0, -48.8, 3.4), (0, -37, 4.9)), 50, .03, 4.5)
@shot('rand', 'S15', 'bude', 'opa', 'schlange')
def s15(D, t, T):
    steh(D['opa'], 0, -35.4, 0, T, 2, 'schock' if t > 1.4 else 'froh', hoch=.9, aL=(2.4, .3), aR=(2.4, .3))
    for i, a in enumerate(D['schlange']): x, y = reihe(i); a.pose(x, y, D['G'].hoehe(x, y), PI if i < 7 else PI - .5, T + i, .15 + .35 * abs(math.sin(T * 5 + i)), .35 * abs(math.sin(T * 7 + i * 1.7)))
    fahrt(t, 2.7, ((2.4, -47.0, 5.6), (-1, -40, 2.4)), ((9.0, -72.0, 17.0), (-4, -48, 0)), 52, -.03, 7, None, .8)
@shot('rand', 'S16', 'opa', 'haufen', 'muenze')
def s16(D, t, T):
    steh(D['opa'], 0, -33.6, .0, T, 2, 'genuss' if t > .8 else 'froh', kopf=(-.05, 0, .08 * math.sin(T * 5)), aL=(1.2 + .25 * math.sin(T * 12), .25), aR=(1.2 - .25 * math.sin(T * 12), .25)); q = (t * 1.4) % 1.0; D['muenze'].location = (.4, -36.2, 2.9 + 3.6 * (1 - q)); D['muenze'].rotation_euler = (T * 9, 0, .4); fahrt(t, 2.5, ((1.6, -45.0, 3.6), (0, -34.6, 2.9)), ((.8, -42.6, 3.8), (0, -34.6, 3.2)), 46, .02, 2.6, (0, -35.0, 3.5))
@shot('wueste', 'S17', 'loewe')
def s17(D, t, T): k = ein(t, 1.0, 1.4); stell(D, 0, -16, 0, T, 0, auf=.25 + .4 * k, kopf=(-.05, 0, .04 * math.sin(T * 40) * k)); D['loewe'].pose(0, -16, D['G'].hoehe(0, -16), 0, T, 0, (0, .1 * math.sin(T * 38) * k, 0), .3 + .3 * k, 1.6 * k); D['loewe'].blick(.5 * math.sin(T * 9) * k, .1, .3 - .3 * k); fahrt(t, 2.8, ((-3.6, -29.0, 4.4), (0, -16, 2.6)), ((-2.0, -25.5, 3.6), (0, -16.5, 2.7)), 46, .03 * (1 - k), 3, (0, -19, 2.5), .8 + 3 * k)
@shot('wueste', 'S18', 'loewe')
def s18(D, t, T):
    y = -13.5 + 7.2 * ein(t, 0, 1.5); k = ein(y, -9.8, -6.6); D['loewe'].pose(0, y - 1.2, D['G'].hoehe(0, y - 1.2) + .2, 0, T, 1, (0, .1, 0), .5 + .4 * k); D['loewe'].w.rotation_euler[0] = -.62 * k; D['loewe'].blick(0, .3 * k, .2 - .2 * k); fahrt(t, 2.0, ((11.5, -25.0, 7.5), (0, -9.5, 1.0)), ((9.5, -23.0, 7.0), (0, -7.5, .4)), 50, .04, 5, None, 1.4)
@shot('wueste', 'S19', 'loewe')
def s19(D, t, T): D['loewe'].pose(0, -6.0, D['G'].hoehe(0, -6.0) + .2, 0, T, 0, (.35, 0, 0), .55, .35); D['loewe'].w.rotation_euler[0] = -.62; k = ein(t, .7, 1.1); D['loewe'].blick(.8 * math.sin(t * 4.5) * (1 - k), -.4 * k, 0.0); fahrt(t, 2.0, ((-2.2, -16.5, 4.6), (0, -8.3, 1.3)), ((-.8, -14.2, 4.0), (0, -8.3, 1.5)), 44, -.03, 2.6, (0, -10.2, 1.8))
@shot('ruecken', 'S20', 'nilo', 'opa', 'lia')
def s20(D, t, T): k = ein(t, .2, .5); steh(D['nilo'], -.9, -3, .15, T, 0, 'staunt' if t < .45 else 'schock', (0, .8 * k), kopf=(-.42 * k, 0, 0)); steh(D['opa'], 1.7, -1.4, -.1, T, 2, 'schock', (0, .8 * k), kopf=(-.36 * k, 0, 0)); steh(D['lia'], -3.2, -.8, .2, T, 1, 'schock', (0, .8 * k), kopf=(-.36 * k, 0, 0)); fahrt(t, 1.0, ((.2, -11.0, 8.6), (.2, -2, 3.7)), ((.1, -8.6, 8.4), (.2, -2, 3.9)), 46, .04, 2.6, (-.5, -3, 4), 1.4)
@shot('riesig', 'S21', 'loewe')
def s21(D, t, T): x, y = 3, -34; D['loewe'].pose(x, y, D['G'].hoehe(x, y) + .1, 0, T, .6, (0, 0, 0), .5); D['loewe'].w.rotation_euler[0] = -.6; fahrt(t, 2.8, ((6.2, -47.0, D['G'].hoehe(6, -47) + 5.5), (2.5, -33, -14)), ((26, -108, 58), (0, -2, -22)), 52, .03, 9, None, .6, wucht=0)
@shot('riesig', 'S22', 'loewe', 'boss', 'wurf', 'wurf2')
def s22(D, t, T):
    x, y = 3, -30; D['loewe'].pose(x, y, D['G'].hoehe(x, y) + .1, 0, T, .4, (0, 0, 0), .6, .5); D['loewe'].w.rotation_euler[0] = -.6; w = Z('S22~threw') - Z('S22') - .3; k = ein(t, .2, .8); D['boss'].pose(0, 2, -52 + 5.5 * k, 0, 0, auf=.3 + .6 * ein(t, w - .3, w), kopf=(-.62, 0, 0)); D['boss'].blick(.05, .1, .75 - .75 * k); c = np.array((2.0, -45.0, D['G'].hoehe(2, -45) + 9))
    for i, q in enumerate(('wurf', 'wurf2')): D[q].pose(t - w - .14 * i, (0, -4, -38), tuple(c + (np.array((0, 1, 0)))), 9, .95, 3)
    fahrt(t, 2.9, (tuple(c), (.6, -8, -36)), (tuple(c + np.array((-1, 1.5, .4))), (.4, -6, -38)), 54, -.03, 9, None, 1 + 2 * ein(t, w + .6, w + .9))
start(1.0)
