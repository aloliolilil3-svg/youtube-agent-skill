"""We Found ALL the Missing People! Part 2 (477) – die Party unten im Loch."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from slidewelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
def hang(D, y, T, lauf, x=2.0, kipp=-.6, **k): D['loewe'].pose(x, y, D['G'].hoehe(x, y) + .1, 0, T, lauf, (.2, 0, 0), k.get('auf', .6), k.get('zitter', 0)); D['loewe'].w.rotation_euler[0] = kipp
@shot('ruecken', 0.0, 'nilo', 'opa', 'lia', 'w1', 'w2')
def s01a(D, t, T):
    steh(D['nilo'], -1.2, -3, .1, T, 0, 'schock', aL=(2.4 + .2 * math.sin(T * 21), .3), aR=(2.4, .3), kopf=(-.2, 0, .1 * math.sin(T * 19))); steh(D['opa'], 1.8, -1.6, -.1, T, 2, 'schock', aL=(2.5, .3), aR=(2.5 + .2 * math.sin(T * 23), .3), kopf=(-.2, 0, 0)); steh(D['lia'], -3.6, -.6, .2, T, 1, 'schock', aL=(2.2, .2), aR=(2.2, .2))
    for i, w in enumerate(('w1', 'w2')): D[w].pose(((t + .42 + i * .3) * 1.1) % 1.0, (-14 + 3 * i, 10, 1), (9, -9, 5), 4.5, .8, 4.5)
    fahrt(t, 1.0, ((.9, -15.2, 2.6), (-.1, -2, 4.6)), ((.5, -13.4, 2.8), (-.1, -2, 4.4)), 50, .08, 4, None, 2.6)
@shot('riesig', 'S01~throwing', 'loewe', 'lichter', 'wurf', 'wurf2')
def s01b(D, t, T):
    hang(D, -32, T, .3, zitter=.6); D['loewe'].blick(.2, .1, 0); D['lichter'].location = (0, 0, -43.5); D['lichter'].scale = (1, 1, 1)
    for i, w in enumerate(('wurf', 'wurf2')): D[w].pose((t + .5 + i * .45) % 1.0, (0, -2, -42), (3 - 3 * i, -42, -10), 9, .8, 5)
    c = np.array((5.0, -47.0, D['G'].hoehe(5, -47) + 7)); fahrt(t, 1.5, (tuple(c), (1.0, -28, -24)), (tuple(c + np.array((-1, 2.0, -.5))), (1.0, -28, -25)), 50, -.05, 7, None, 2)
@shot('riesig', 'S02', 'loewe', 'wurf')
def s02(D, t, T): hang(D, -36 + .8 * t, T * 1.5, 1.3, 2); D['loewe'].blick(0, .1, .1); D['wurf'].pose((t * 1.6) % 1, (2, -30, D['G'].hoehe(2, -30)), (2, -24, D['G'].hoehe(2, -24) + 3), 3, .6, 2.5); fahrt(t, 2.8, ((-3.0, -49.5, D['G'].hoehe(-3, -49) + 4.0), (2.0, -37, D['G'].hoehe(2, -36) + 1.6)), ((-.6, -48.0, D['G'].hoehe(0, -48) + 4.0), (2.0, -36.5, D['G'].hoehe(2, -36) + 1.4)), 48, .04, 4, None, 1.5)
@shot('riesig', 'S03', 'loewe', 'wurf')
def s03(D, t, T):
    y = -33 + 5.2 * t; hang(D, y, T * 1.5, 1.3, 1.5); D['wurf'].pose((t * 1.6) % 1, (1.5, y - 3, D['G'].hoehe(1, y - 3)), (4, y - 6, D['G'].hoehe(4, y - 6) + 3), 3, .6, 2); h = D['G'].hoehe(4, y + 13); fahrt(t, 1.9, ((5.5, y + 14.5, h + 7.5), (1.5, y, D['G'].hoehe(1, y) + 1.5)), ((3.0, y + 13.0, h + 7.0), (1.5, y, D['G'].hoehe(1, y) + 1.6)), 50, -.05, 5, None, 2)
@shot('party', 'S04', 'loewe', 'wurf', 'wurf2', 'tanz')
def s04(D, t, T):
    k = klemm((t + .35) / 1.15) ** 1.7; b = .35 * abs(math.sin((t - .8) * 9)) * math.exp(-(t - .8) * 4) if t > .8 else 0; D['loewe'].pose(0, -26 + 22 * k, D['z'] + 15 * (1 - k) + b, 0, T, 1 if t < .75 else 0, (0, 0, 0), .8 if t < 1.0 else .3); D['loewe'].w.rotation_euler[0] = -.62 * (1 - ein(k, .85, 1)); D['loewe'].blick(.3 * math.sin(T * 9), .1, 0)
    for i, w in enumerate(('wurf', 'wurf2')): D[w].pose(t - .78, (0, -3, D['z']), (-9 + 18 * i, -8, D['z'] + .5), 5, .7, 3)
    tanzen(D, T, 'steh', (0, -4), lambda x, y: (abs(x) > 5.4 or y > 5) and y < 13); fahrt(t, 1.9, ((6.0, -24, D['z'] + 7.5), (0, -8, D['z'] + 4.5)), ((4.0, -21.5, D['z'] + 6.0), (0, -4, D['z'] + 1.8)), 54, .04, 5, None, 1.5 + 4 * ein(t, .75, .85) * (1 - ein(t, 1.0, 1.3)))
@shot('grube', 'S05', 'nilo', 'lia', 'a0')
def s05(D, t, T):
    if t < 1.0: r = 22 + 3.2 * t; lauf(D['nilo'], -1.5, -r, 0, T, 13, .8, 'froh', rumpf=.35); lauf(D['lia'], 1.6, -r - 1.2, 0, T + .2, 13, .8, 'froh', rumpf=.35); [setattr(D[k].w.location, 'z', D['G'].hoehe(0, -r - (1.2 if k == 'lia' else 0))) for k in ('nilo', 'lia')]; D['a0'].w.location.z = -200; z = D['G'].hoehe(0, -r); fahrt(t, 1.0, ((2.6, -r + 11.5, z + 1.6), (0, -r, z + 3.0)), ((1.2, -r + 10.5, z + 1.6), (0, -r, z + 3.0)), 50, .04, 5, None, 1.4)
    else:
        q = t - 1.0; r = 27 - 9 * q; rutsch(D, D['nilo'], -PI / 2 - .055, r, 'froh', T, um=False); rutsch(D, D['lia'], -PI / 2 + .10, r + 2.6, 'froh', T + 1, um=False); D['a0'].pose(4.4, -r - 4.6, D['G'].hoehe(4.4, -r - 4.6), PI, T, 1, 0, (0, 0, 0), .4); z = D['G'].hoehe(0, -r); fahrt(q, 1.1, ((1.8, -r + 12.0, z + 3.2), (.8, -r, z + 2.6)), ((.4, -r + 11.0, z + 3.0), (.8, -r, z + 2.6)), 52, -.05, 5, None, 2.2)
@shot('grube', 'S06', 'nilo', 'opa', 'lia', 'a0')
def s06(D, t, T):
    for i, k in enumerate(('nilo', 'lia', 'opa', 'a0')):
        q = ((t * 1.25 + i * .25) % 1.0); r = 27 - 17 * q; a = -PI / 2 + (-.10, .06, -.03, .12)[i] * (22 / r)
        if k == 'a0': x, y = r * math.cos(a), r * math.sin(a); D['a0'].pose(x, y, D['G'].hoehe(x, y) + .1, PI, T, 1, 0, (0, 0, 0), .3)
        else: rutsch(D, D[k], a, r, 'froh', T + i, um=False)
    z = D['G'].hoehe(0, -18); fahrt(t, 1.4, ((3.2, -5.6, z + 3.6), (0, -20, z + 3.6)), ((2.4, -5.4, z + 3.8), (0, -20, z + 3.4)), 58, .05, 6, None, 1.6)
@shot('party', 'S07', 'tanz', 'a0', 'a1')
def s07(D, t, T): tanzen(D, T); D['a0'].pose(-3.0, 13.4, D['z'], 0, T, .4 + .3 * math.sin(T * 12)); D['a1'].pose(3.4, -11, D['z'], .2, T, 1, .6 * abs(math.sin(T * 6))); fahrt(t, 4.2, ((13, -31, D['z'] + 17), (0, 2, D['z'] + 3.5)), ((-4.0, -24, D['z'] + 7.5), (0, 3, D['z'] + 4.6)), 54, .03, 8, None, .8)
@shot('party', 'S08', 'a0', 'a1', 'a2', 'tanz')
def s08(D, t, T): tanzen(D, T, nur=lambda x, y: y > 3); [D[k].pose(x, y, D['z'], d, T + i, .55 + .4 * math.sin(T * 9 + i * 2), .4 * abs(math.sin(T * 7 + i)), (-.1, 0, .15 * math.sin(T * 8 + i))) for i, (k, x, y, d) in enumerate((('a0', 0, -7.5, .1), ('a1', -2.6, -6.2, .25), ('a2', 2.7, -6.0, -.25)))]; fahrt(t, 2.4, ((1.6, -16.6, D['z'] + 3.0), (.1, -7, D['z'] + 2.6)), ((.8, -14.6, D['z'] + 3.0), (.1, -7, D['z'] + 2.8)), 42, -.03, 3, None, 1.2)
@shot('party', 'S09', 'a0', 'a1', 'a2')
def s09(D, t, T):
    q = (t * 1.1) % 1.0; h = 1.6 * (q if q < .6 else .6 * (1 - (q - .6) / .4) ** 2); D['a2'].pose(3.4, -20.6 - h * 1.2, D['G'].hoehe(3.4, -20.6 - h * 1.2) + .1, 0, T, .8 + .2 * math.sin(T * 25), 0, (0, 0, 0), -.5); [D[k].pose(x, y, D['z'], d, T, .05, 0, (-.45, 0, .25 * s)) for k, x, y, d, s in (('a0', -1.0, -15.2, .3, 1), ('a1', -3.4, -16.2, .5, -1))]; fahrt(t, 1.7, ((-1.5, -29.5, D['z'] + 12.0), (.1, -17.5, D['z'] + 1.6)), ((-.5, -28.0, D['z'] + 11.0), (.2, -17.8, D['z'] + 1.6)), 48, .04, 5)
@shot('party', 'S10', 'a0', 'a1', 'a2')
def s10(D, t, T): k = ein(t, .9, 1.2); [D[n].pose(x, y, D['z'], d, T + i, .1 + .5 * k, 0, (-.2, .0, .2 * math.sin(T * 5 + i))) for i, (n, x, y, d) in enumerate((('a0', 2.6, 6.8, PI - .5), ('a1', 8.0, 7.6, PI + .3), ('a2', 10.6, 9.2, PI + .3)))]; fahrt(t, 2.1, ((4.2, -3.0, D['z'] + 4.2), (6.6, 12.5, D['z'] + 5.2)), ((5.0, -.2, D['z'] + 4.0), (6.4, 12.0, D['z'] + 4.7)), 50, .02, 6, None, 1, wucht=3)
@shot('party', 'S11', 'tanz', 'opa')
def s11(D, t, T): k = ein(t, .25, .5); steh(D['opa'], 0, -11.5, .0, T, 2, 'zu' if t < .4 else 'schief', (.6 * math.sin(T * 3) * k, .4), kopf=(-.12 * k, .25 * math.sin(T * 3) * k, 0), z=D['z']); tanzen(D, T if t < .3 else .3, 'tanz' if t < .3 else 'steh', (0, -11.5), lambda x, y: y > -7); fahrt(t, 1.8, ((.6, -20.5, D['z'] + 5.2), (0, -9, D['z'] + 3.8)), ((.3, -18.6, D['z'] + 5.0), (0, -9, D['z'] + 3.9)), 50, -.02, 5, (0, -9, D['z'] + 4), .9, wucht=3)
@shot('party', 'S12', 'opa', 'a0')
def s12(D, t, T): k = ein(t, .3, .6); steh(D['opa'], 5.6, 8.0, -.05, T, 2, 'schief' if t < 1.0 else 'zwinkert', kopf=(0, 0, -.1 * k), aR=(0, .1), aL=(1.5 * k, .55 * k), z=D['z']); D['a0'].w.location.z = -200; fahrt(t, 1.9, ((4.6, -2.6, D['z'] + 4.2), (5.4, 9, D['z'] + 4.6)), ((5.0, -.8, D['z'] + 4.3), (5.5, 9, D['z'] + 4.6)), 46, .03, 4, None, 1)
@shot('party', 'S13', 'a0', 'a1', 'a2', 'schaufel', 'wurf', 'wurf2')
def s13(D, t, T):
    for i, (k, x) in enumerate((('a0', -3.4), ('a1', 0), ('a2', 3.4))):
        q = (T * 1.45 + i * .33) % 1.0; h = math.sin(PI * q); D[k].pose(x, -15 + .5 * (i % 2), D['z'], .5, T, .3 + .45 * h, 0, (.15, 0, 0), .25 * (1 - h)); w = D['schaufel'][i]; w.location = (x + .35, -16.3 + .5 * (i % 2), D['z'] + 1.5 + 1.0 * h); w.rotation_euler = (.9 - 1.9 * h, .2, .3)
    for i, w in enumerate(('wurf', 'wurf2')): D[w].pose((t * 1.45 + i * .5 - .1) % 1.0, (-3 + 6 * i, -16, D['z'] + 2.4), (-2 + 4 * i, -8, D['z'] + 13), 5, .75, 2)
    fahrt(t, 3.7, ((4.8, -29.5, D['z'] + 6.5), (0, -14, D['z'] + 2.6)), ((-2.5, -26.5, D['z'] + 5.0), (0, -13, D['z'] + 3.4)), 48, -.03, 5, None, 1.2)
@shot('kokon', 'S14', 'loewe', 'ball')
def s14(D, t, T):
    k = ein(t, .3, 2.1); D['riss'].scale = (0,) * 3; D['loewe'].pose(0, 0, D['G'].hoehe(0, 0) + .3 + 2.2 * k, T * 6 * 0 + 5.5 * t, T, 1 - k, (0, 0, 0), .2); D['loewe'].w.scale = (.9 * (1 - .62 * k),) * 3; D['loewe'].blick(0, 0, .2 + .5 * k); s = .05 + .95 * ein(t, .5, 2.2); D['ball'].location = (0, 0, D['G'].hoehe(0, 0) + 4.2 * s); D['ball'].scale = (s,) * 3; D['ball'].rotation_euler = (-t * 1.2, .2, t * 3.4); fahrt(t, 2.9, ((5.5, -18.5, 7.0), (0, 0, 2.4)), ((3.0, -19.5, 5.4), (0, 0, 3.6)), 48, .03, 5, None, 1)
@shot('kokon', 'S15', 'ball', 'nilo', 'a0')
def s15(D, t, T):
    D['riss'].scale = (0,) * 3; D['ball'].location = (0, 0, D['G'].hoehe(0, 0) + 4.1); D['ball'].scale = (1,) * 3; D['ball'].rotation_euler = (0, 0, 0); a = -1.0 + ((t * 1.55) % 1.0) * 2.0; D['sonne'].rotation_euler = (Vector((math.sin(a) * 9, 5, -8.0 * math.cos(a) - 1.0))).to_track_quat('-Z', 'Y').to_euler(); hocke(D['nilo'], -2.7, -8.2, .35, 1.08, 'muede' if t > .6 else 'neutral', kopf=(.12, .2, .12), z=-.35 + D['G'].hoehe(-2.7, -8.2)); D['a0'].pose(2.7, -7.6, D['G'].hoehe(2.7, -7.6), -.3, T, 0, 0, (.2, 0, .1)); fahrt(t, 2.4, ((-.8, -24.0, 5.0), (0, -2, 4.0)), ((.2, -21.6, 4.8), (0, -2, 4.0)), 46, .0, 5, None, .4)
@shot('kokon', 'S16', 'ball', 'adler', 'scherben')
def s16(D, t, T):
    w = Z('S16~and') - Z('S16') - .12; k = ein(t, w, w + .55); z = D['G'].hoehe(0, 0) + 4.1; vor = t < w; D['ball'].location = (.10 * math.sin(T * 60) * ein(t, .5, w) if vor else 0, 0, z if vor else -200); D['ball'].scale = (1,) * 3; D['ball'].rotation_euler = (0, 0, .03 * math.sin(T * 47)); D['riss'].scale = (1.0,) * 3 if t > .45 else (0,) * 3; A = D['adler']; A.pose(0, 1.5 if not vor else 0, (z - 2.2 + 4.2 * k + .25 * math.sin(T * 5)) if not vor else -300, 0, T, 0, (-.1, 0, 0), .3 + .5 * k); A.w.rotation_euler[0] = -.35 * k; A.schlag(T, 15, .5 * k, 1 - k); A.blick(0, 0, .05)
    for i, o in enumerate(D['scherben']): n = np.array(o['n']); q = t - w; o.location = tuple(np.array((0, 0, z)) + n * (4.0 + 15 * q) + np.array((0, 0, 4 * q - 11 * q * q))) if q >= 0 else (0, 0, -200); o.rotation_euler = (i + q * 7 * n[0], i * 2 + q * 6 * n[1], i)
    fahrt(t, 2.7, ((2.4, -17.5, 5.2), (0, 0, 4.0)), ((.6, -23.5, 5.0), (0, 0, 6.2)), 50, .03, 6, None, 1 + 3 * ein(t, w, w + .1) * (1 - ein(t, w + .3, w + .8)))
@shot('flug', 'S17', 'loewe')
def s17(D, t, T): gast(D, T); y = -60 - 14 * t; D['loewe'].pose(0, y, 17 + .5 * math.sin(T * 4), 0, T, 0, (0, .1, 0), .25); D['loewe'].w.rotation_euler[1] = .22 * math.sin(T * 2.2); D['loewe'].schlag(T, 15, .5); D['loewe'].blick(.2, 0, .2); fahrt(t, 2.0, ((9.5, y - 17, 19.5), (0, y, 17)), ((4.0, y - 19, 18.0), (0, y, 17.2)), 56, .06, 6, None, 1)
@shot('flug', 'S18', 'loewe')
def s18(D, t, T): gast(D, T); y = -58 - 13 * t; D['loewe'].pose(0, y, 20 + .4 * math.sin(T * 4), 0, T, 0, (0, 0, 0), .25); D['loewe'].w.rotation_euler[0] = .12; D['loewe'].schlag(T, 15, .5); D['loewe'].blick(0, 0, .3); fahrt(t, 2.7, ((-6.5, y - 9.5, 27.5), (0, y + 1.0, 21.5)), ((5.0, y - 10.5, 26.0), (0, y + .8, 21.6)), 56, -.05, 5, None, 1)
@shot('rand2', 'S19', 'bude', 'opa', 'schluss')
def s19(D, t, T): steh(D['opa'], -.6, -39.0, .05, T, 2, 'weint', kopf=(.1 + .05 * math.sin(T * 14), 0, .06 * math.sin(T * 7)), aL=(1.9, -.35), aR=(1.9, -.35), z=D['G'].hoehe(-.6, -39)); fahrt(t, 1.0, ((1.2, -51.0, 4.2), (1.3, -38, 4.2)), ((1.1, -49.4, 4.2), (1.3, -38, 4.2)), 50, .02, 4, None, .8, wucht=2)
@shot('flug', 'S20', 'loewe', 'bude')
def s20(D, t, T): gast(D, T); y = -92 + 9 * t; D['loewe'].pose(5, y, 15.5, PI, T, 0, (0, 0, 0), .3); D['loewe'].schlag(T, 15, .5); fahrt(t, 1.9, ((3.0, y - 21, 31.0), (0, -30, -2)), ((1.0, y - 20, 29.5), (0, -30, -3)), 56, .05, 9, None, 1)
@shot('flug', 'S21', 'bude')
def s21(D, t, T): z = D['G'].hoehe(0, -32); fahrt(t, 2.6, ((-3.4, -48.5, z + 3.0), (0, -32, z + 7.2)), ((1.2, -44.5, z + 6.4), (0, -32, z + 7.9)), 48, -.04, 5, None, 1, wucht=2)
@shot('omaloch', 'S22', 'oma', 'sessel')
def s22(D, t, T): k = ein(t, 1.35, 1.6); omasitz(D, T, 'laecheln' if k < .5 else 'froh', (-.18 * (1 - k), 0, 0)); fahrt(t, 2.3, ((2.0, -26.0, D['z'] + 24), (0, 0, D['z'] + 2)), ((1.0, -14.5, D['z'] + 7.0), (0, 0, D['z'] + 3.5)), 50, .05 * (1 - k), 6, None, 1)
@shot('omaloch', 'S23', 'oma', 'sessel')
def s23(D, t, T): w = Z('S23~stairs') - Z('S23') - .1; k = ein(t, w, w + .3); e = ein(t, w + 1.25, w + 1.35); omasitz(D, T, 'zwinkert' if e > .5 else ('redet' if k > .5 and int(T * 7) % 2 else 'laecheln'), (0, .12 * k, .1 * k), 1.5 * k); fahrt(t, 3.4, ((1.6, -11.5, D['z'] + 5.0), (.2, 0, D['z'] + 4.4)), ((-2.6, -16.5, D['z'] + 5.0), (-2.2, 0, D['z'] + 4.4)), 46, .02, 3.5, (0, -1, D['z'] + 4.5), .6)
def gast(D, T):
    for i, (x, y, z, a) in enumerate(D['gast']): a.pose(x, y, z, .2 * math.sin(i), T + i, .7 + .3 * math.sin(T * 9 + i), .15 * abs(math.sin(T * 8 + i)))
    n = D['nilo']; hocke(n, 0, -.1, 0, 1.08, 'froh', aL=(2.7 + .2 * math.sin(T * 9), .35), aR=(2.7, .35)); n.w.location.z = .55; n.w.scale = (.42,) * 3
def omasitz(D, T, au, kopf=(0, 0, 0), arm=0.0): hocke(D['oma'], 0, -.55, 0, 1.12, au, kopf=(kopf[0], kopf[1], kopf[2] + .03 * math.sin(T * 3)), aL=(.75, .1), aR=(.75 + .75 * arm / 1.5, .1 + .7 * arm / 1.5)); D['oma'].w.location.z = D['z'] + .95; D['opa'].w.location.z = -200
start(1.2)
