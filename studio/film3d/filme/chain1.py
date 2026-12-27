"""They Chained Me to NOTHING (544), Teil 1."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.kettenwelt import *
import random as _r
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
@shot('r', 0.0, 'rekrut', 'bulle', 'k1', 'menge')
def s01(D, t, T):
    ges(D, (-4, -12, 6), (-.7, -5, 4.5), 1100); q = klemm(t / .5); D['bulle'].w.scale = (1.45,) * 3; D['bulle'].pose(.9, lerp(5.4, 3.2, sanft(q)), .5 * math.sin(PI * q), 0, .10, misch(SCHREI, {'oberarmL': (-.9, -.6, 0), 'oberarmR': (-1.2, .5, 0), 'unterarmL': (-.5, 0, 0), 'unterarmR': (-.4, 0, 0), 'kiefer': (.85, 0, 0)}, .75)); lauf(D['rekrut'], -.7, lerp(-3.6, -5.4, klemm(t / 1.7)), .10, T, 13, .8, 'schrei', kopf=(.05, -.2, 0), arme=(-.9, .8), blick=(.5, -.4), saat=1); D['glut'].data.energy = 5200
    kettenlage(D['kette'], bogen(hand_ort(D['rekrut'], 1), D['bulle'].ort('unterarmR', (-2.9, -.4, 4.2)), .12, T, .15)); fk(t, 1.7, ((-1.9, -14.2, 1.1), (.2, 0, 5.5)), ((-1.2, -12.8, 1.3), (.1, 0, 5.8)), 60, .07, None, None, 1.2, 2, .10)
@shot('r', 1.75, 'bulle')
def s01b(D, t, T):
    D['glut'].location = (0, -4, 4); D['glut'].data.energy = 1500; D['bulle'].pose(0, 2, 0, .12, 0, misch(RUHE, dict(SCHREI, kiefer=(.95, 0, 0), kopf=(.02, .05 * math.sin(T * 30), 0)), plopp(t, 0, .25))); p = mon(D['bulle'], 'kopf', (0, -1.3, 8.7)); fk(t, 1.8, (p + Vector((1.6, -7.4, -2.0)), p), (p + Vector((.5, -4.4, -1.4)), p + Vector((0, 0, -.2))), 44, -.08, None, None, 1, 0, .09)
@shot('r', 'S02', 'rekrut', 'hund', 'hauptmann', 'bulle', 'legende', 'koenig', 'k1')
def s02(D, t, T):
    ges(D, (-2, -15, 9), (1, -3, 4), 2600); steh(D['rekrut'], -8.6, -3.6, .1, T, 0, 'angst', (.3, 0)); D['hund'].pose(-6.2, -2.4, hundz(D['hund']), .15, 0, VIER); steh(D['hauptmann'], -1.2, -4.4, .05, T, 1, 'ernst'); atme(D['bulle'], .6, -.2, 0, T); steh(D['legende'], 7.2, -5.2, -.12, T, 2, 'kalt', kopf=(-.05, 0, 0)); atme(D['koenig'], 8.4, 2.4, -.1, T + 1, misch(RUHE, SCHREI, .25)); D['glut'].data.energy = 3500
    kettenlage(D['kette'], bogen(hand_ort(D['hauptmann'], 1), D['bulle'].ort('unterarmR', (-2.9, -.4, 4.2)), .25, T)); fk(t, 2.35, ((-9.6, -13.5, 2.3), (-7.2, 0, 3.4)), ((6.6, -18.5, 1.6), (7.4, 0, 9.0)), (46, 58), .04, None, None, .7)
@shot('r', 'S03', 'wache', 'hund', 'k1')
def s03(D, t, T):
    ges(D, (-3, -12, 6), (0, -3, 3), 900); steh(D['wache'], -1.9, -3.4, -.05, T, 0, 'ernst', aL=(.9, .1), aR=(.1, .1)); D['hund'].pose(2.3, -3.4, hundz(D['hund']), -.25, 0, misch(VIER, {'kiefer': (.6, 0, 0), 'kopf': (-.6, .15 * math.sin(T * 9), 0), 'hals': (-.6, 0, 0)}, plopp(t, .15, .3))); kettenlage(D['kette'], bogen(hand_ort(D['wache'], 1), D['hund'].ort('hals', (0, .3, 8.6)), .1, T, .08)); fk(t, 2.4, ((.4, -14.6, 1.3), (.1, 0, 3.6)), ((.2, -13.0, 1.4), (.1, 0, 3.5)), 50, .05, 5, None, 1, 0, .02)
@shot('r', 'S04', 'hauptmann', 'bulle', 'wachen', 'kt0', 'kt1', 'kt2')
def s04(D, t, T):
    ges(D, (-4, -13, 5), (-.6, -5, 5), 900); steh(D['hauptmann'], -.6, -5.4, .08, T, 1, 'wut_redet' if t > .5 else 'ernst', aL=(.2, .15), aR=(2.7 * plopp(t, .3, .3), .15), kopf=(-.08, 0, 0)); D['glut'].data.energy = 4200; q = ein(t, .3, .7); D['bulle'].pose(.8, .6, 0, -.05, 0, misch(RUHE, SCHREI, q))
    for i, (b, p) in enumerate((('unterarmL', (2.9, -.4, 4.2)), ('unterarmR', (-2.9, -.4, 4.2)), ('hals', (0, -.4, 7.9)))): kettenlage(D['ketten'][i], bogen(hand_ort(D['hauptmann'], 1), D['bulle'].ort(b, p), .2, T + i, .1))
    fk(t, 2.0, ((-2.2, -14.6, 1.0), (0, 0, 5.4)), ((-1.4, -13.0, 1.0), (0, 0, 5.8)), 58, -.05, None, None, 1, 0, .03 * q)
@shot('r', 'S05', 'legende', 'koenig', *[f'kt{i}' for i in range(10)])
def s05(D, t, T):
    ges(D, (3, -14, 5), (0, -6, 5), 1000); q = plopp(t, .1, .5); steh(D['legende'], 0, -6.2, 0, T, 2, 'kalt', kopf=(.10, 0, 0), aL=(.35, .55), aR=(.35, .55)); D['koenig'].pose(.4, 3.6, 0, 0, 0, dict(misch(RUHE, SCHREI, .2 + .8 * q), schluesselL=(0, -.35 + .35 * q, 0), schluesselR=(0, .35 - .35 * q, 0))); D['glut'].data.energy = 6000
    P = [('unterarmL', (2.75, -.4, 4.0)), ('unterarmR', (-2.75, -.4, 4.0)), ('oberarmL', (2.4, 0, 6.6)), ('oberarmR', (-2.4, 0, 6.6)), ('brust', (1.2, -.4, 7.4)), ('brust', (-1.2, -.4, 7.4)), ('hals', (.4, -.3, 8.0)), ('hals', (-.4, -.3, 8.0)), ('bauch', (.6, -.4, 5.6)), ('bauch', (-.6, -.4, 5.6))]; hl, hr = hand_ort(D['legende'], 1), hand_ort(D['legende'], -1)
    for i, (b, p) in enumerate(P): kettenlage(D['ketten'][i], bogen(hr if i % 2 else hl, D['koenig'].ort(b, p), .3, T + i, .12))
    fk(t, 2.0, ((1.4, -15.8, .9), (0, 0, 8.0)), ((.5, -14.2, .9), (0, 0, 8.8)), 64, .04, None, None, 1, 0, .05 * q)
@shot('r', 'S06', 'nacht', 'kt0', 'kt1', 'kt2', 'kt3', 'menge')
def s06(D, t, T):
    welt(D, .55); D['sonne'].data.energy = .35; D['kalt'].data.energy = .8; D['glut'].location = (0, 26, 14); D['glut'].data.energy = 60000; h = ein(t, 0, 1.3); br = Z('S06~hold') - Z('S06') - .25; k = klemm((t - br) / .35); D['nacht'].pose(0, 14, lerp(-17, -4, h), 0, 0, misch(misch(BEUGEN, RUHE, h), SCHREI, k)); [setattr(f.data, 'energy', 60) for f in D['fackeln']]
    for i, v in enumerate((1, -1, 1, -1)):
        a = D['nacht'].ort('unterarmL' if v > 0 else 'unterarmR', (v * 3.04, -.3, 4.0 + (i // 2) * .5)); b = np.array([v * (11 + 3 * (i // 2)), 6 - 6 * (i // 2), .2]); b = b if k <= 0 else b + (np.array([v * 9, -4, 9]) - 0) * k + np.array([0, 0, -7 * k * k]); D['ketten'][i]; [setattr(o, 'scale', (1.5,) * 3) for o in D['ketten'][i]['L']]; kettenlage(dict(L=D['ketten'][i]['L'], r=.36), bogen(a, b, .3 * (1 - k), T))
    fk(t, 3.3, ((0, -13, 1.6), (0, 6, 7)), ((0, -10.5, 1.6), (0, 6, 12.5)), (56, 64), 0, None, None, 1, 0, .10 * k)
@shot('r', 'S07', 'kael', 'general', 'k1', 'wachen')
def s07(D, t, T):
    w = Z('S07~threw') - Z('S07'); q = klemm((t - w) / .9); steh(D['kael'], 0, .7, PI, T, 0, 'angst', (0, .6), kopf=(.25, 0, 0), aL=(1.35, .1), aR=(.2, .2)); steh(D['general'], 3.0, -.9, PI + .25, T, 1, 'kalt', kopf=(.1, 0, 0), aR=(.1, .1), aL=(lerp(2.4, 1.1, klemm((t - w) / .2)), .1)); a = hand_ort(D['kael'], 1); g = hand_ort(D['general'], 1); e = g if q <= 0 else g + (np.array([.5, 9.2, -1.5]) - g) * q + np.array([0, 0, 4.5 * math.sin(PI * q)]); kettenlage(D['kette'], bogen(a, e, .45 * (1 - q) + .1, T)); D['glut'].data.energy = 1500; D['glut'].location = (0, 8, 3); ges(D, (3, 10, 9), (1, 0, 4), 1100)
    fk(t, 3.1, ((-3.6, 13.2, 10.5), (.8, 0, 3.4)), ((-1.8, 11.4, 8.2), (.6, 0, 3.0)), 52, .06, None, None, .9)
@shot('r', 'S08', 'kael', 'br_', 'menge')
def s08(D, t, T):
    s = 1 - klemm(t / 1.5); steh(D['kael'], .4 * math.sin(T * 30) * s * .3, -.4, PI + .4, T, 0, 'schock', aL=(.9, .7), aR=(.9, .7), kopf=(.1, 0, 0)); D['br'].pose((.6, -1.5, 0), t - .02, .8, .7); D['glut'].data.energy = 5000; fk(t, 1.5, ((-3.4, -9.8, .7), (-.2, 0, 2.6)), ((-3.0, -8.8, .8), (-.2, 0, 2.7)), 52, .10, None, None, 1, 0, .26, 1.6)
@shot('r', 'S09', 'kael', 'k1', 'wachen')
def s09(D, t, T):
    ges(D, (5, 6, 9), (0, .4, 4), 300, (.4, .6, 1)); n = [klemm((t - .25 - .26 * i) / .10) for i in range(4)]; [setattr(f.data, 'energy', 700 * (1 - q)) for f, q in zip(D['fackeln'], n)]; [zeig(o, q < .5) for o, q in zip(D['fl'], n)]; g = sum(n) / 4; welt(D, 1 - .55 * g); D['sonne'].data.energy = lerp(2.2, .1, g); D['kalt'].data.energy = lerp(2.4, 2.6, g); D['glut'].data.energy = lerp(3500, 0, g); steh(D['kael'], 0, .4, PI, T, 0, 'angst', kopf=(0, 0, .4 * math.sin(t * 3)), aL=(1.0, .1)); kettenlage(D['kette'], bogen(hand_ort(D['kael'], 1), (.6, 8.5, .2), .1, T)); fk(t, 2.0, ((0, -16, 7.4), (0, 4, 3.2)), ((0, -13.6, 6.0), (0, 4, 3.2)), 54, 0, None, None, .7)
@shot('r', 'S10', 'kael', 'k1', 'wachen')
def s10(D, t, T):
    ges(D, (3.5, 8, 6), (0, .4, 4), 700); finster(D, .45); D['glut'].location = (-1.5, 7, 6); D['glut'].data.energy = 700; q = ein(t, .1, .8); steh(D['kael'], 0, .4, PI, T, 0, 'schock' if t > .7 else 'angst', (.15, .5), kopf=(.20, 0, 0), aL=(1.0 + .75 * q, -.05), aR=(1.0 + .2 * q, -.1)); p = hand_ort(D['kael'], 1, (0, -.45, -1.2)); fallkette(D['kette'], p, T, 2.6, .35); fk(t, 1.7, ((2.6, 8.2, 3.4), (.0, 0, 3.6)), ((1.6, 6.6, 3.7), (0, 0, 3.8)), 46, -.05, 4, (0, 0, 4), .8)
@shot('r', 'S11', 'general', 'wachen')
def s11(D, t, T): ges(D, (-3.5, -9, 7), (0, -2, 5), 620); finster(D, .5); steh(D['general'], 0, -2, .1, T, 1, 'kalt' if int(T * 7) % 2 else 'redet', (0, .25), kopf=(.05, 0, 0)); fk(t, 1.75, ((-1.4, -11.0, 2.6), (0, 0, 4.6)), ((-.8, -8.6, 3.0), (0, 0, 4.9)), 42, .05, 4, None, .5)
@shot('r', 'S12', 'general')
def s12(D, t, T): ges(D, (-2.5, -7, 6.5), (0, -2, 5.2), 330); finster(D, .4); steh(D['general'], 0, -2, 0, T, 1, 'wut_redet' if t < .42 else 'kalt', (0, .3), blinz=False, kopf=(.06, 0, 0)); fk(t, .8, ((-.2, -5.9, 5.2), (0, 0, 5.25)), ((-.1, -5.2, 5.2), (0, 0, 5.25)), 34, -.04, 3, None, .5, 2, .05, 5)
@shot('k', 'S13', 'kael', 'besen', 'bulle', 'hund')
def s13(D, t, T):
    q = math.sin(T * 6.5); steh(D['kael'], .6, -2.2, .25, T, 0, 'traurig', (0, .7), kopf=(.30, 0, 0), aL=(.95 + .15 * q, -.25), aR=(.75 - .15 * q, .05), rumpf=(.12, 0, .06 * q)); B = D['besen']; B.parent = None; setz(B, (.5 + .5 * q, -3.7, 2.4), 1, (.22, .25 * q, .1)); D['bulle'].pose(-5.4, 2.2, 0, .9, 0, misch(RUHE, BEUGEN, .4)); D['hund'].pose(5.4, 1.2, hundz(D['hund']), -.8, 0, VIER); ges(D, (-3, -11, 9), (.6, -2, 3), 2600); fk(t, 1.6, ((-1.8, -13.4, 6.6), (.1, 0, 2.6)), ((-1.0, -12.0, 5.6), (.1, 0, 2.8)), 48, .04, None, None, .6)
@shot('k', 'S14', 'kael', 'bulle')
def s14(D, t, T):
    g = ein(t, .9, 2.0); D['bulle'].pose(-4.9, 1.6, 0, .75, 0, misch(misch(RUHE, BEUGEN, .5), {'huefte': (.35, 0, 0), 'bauch': (.4, 0, 0), 'brust': (.5, 0, 0), 'kopf': (.35, 0, 0), 'kiefer': (.0, 0, 0), 'oberarmL': (-.7, -.2, 0), 'oberarmR': (-.7, .2, 0)}, g)); lauf(D['kael'], lerp(1.9, .8, klemm(t / 2.4)), lerp(4.0, -3.2, klemm(t / 2.4)), .1, T, 5, .4, 'neutral', blick=(-.8, 0), kopf=(0, 0, -.55)); ges(D, (-1.0, -8, 8), (-4, 1, 4), 2600); fk(t, 2.45, ((1.2, -11.6, 3.0), (-1.6, 0, 4.4)), ((.8, -10.4, 3.0), (-1.7, 0, 4.0)), 54, -.04, None, None, .6)
@shot('k', 'S15', 'bulle', 'hund', 'kael')
def s15(D, t, T):
    q = ein(t, -.1, .55); L = {'huefte': (1.45, 0, 0), 'hals': (-.1, 0, 0), 'kopf': (-.62, 0, 0), 'oberarmL': (-2.6, -.3, 0), 'oberarmR': (-2.6, .3, 0), 'beinL': (-2.6, -.2, 0), 'beinR': (-2.6, .2, 0), 'wadeL': (2.3, 0, 0), 'wadeR': (2.3, 0, 0)}; D['hund'].w.scale = (.66,) * 3; D['hund'].pose(-5.0, 1.6, lerp(-1.1, -2.55, q), .45, 0, misch(VIER, L, q)); D['bulle'].pose(5.6, 2.6, lerp(0, -2.9, q), -.6, 0, misch(misch(RUHE, BEUGEN, .5), misch(VIER, L, 1.0), q)); steh(D['kael'], .3, 1.2, 1.0, T, 0, 'neutral', (.5, .5), kopf=(.1, 0, 0)); ges(D, (-1.5, -9, 7), (-4.5, 0, 1.5), 3000); fk(t, .9, ((-1.6, -10.4, 3.4), (-3.0, 0, 2.3)), ((-1.9, -9.2, 3.0), (-3.1, 0, 2.0)), 50, 0, None, None, .5)
@shot('k', 'S16', 'kael', 'bulle', 'hund', 'nacht')
def s16(D, t, T):
    w = Z('S16~angry') - Z('S16') - .1; q = klemm((t - w) / .25); c = klemm((t - (Z('S16~screamed') - Z('S16') - .1)) / .2); steh(D['kael'], 0, -1.6, 0, T, 0, 'wut' if t > w else 'ernst', (0, .1), kopf=(.12, 0, 0), aL=(.25, .30 * q + .06), aR=(.25, .30 * q + .06), blinz=False); D['bulle'].pose(-5.9, lerp(1.6, 3.2, c), 0, .7, -.12 * c, misch(RUHE, dict(SCHREI, kopf=(-.45, .2 * math.sin(T * 25), 0)), c)); D['hund'].pose(5.8, lerp(1.4, 2.8, c), hundz(D['hund']), -.7, 0, misch(VIER, {'kiefer': (.8, 0, 0), 'kopf': (-.9, .2 * math.sin(T * 28), 0)}, c))
    N_ = D['nacht']; schwarz(N_); N_.pose(0, 24.6, -2.0, 0, 0, misch(RUHE, SCHREI, .3 + .4 * q)); N_.w.scale = (1.15, .015, 1.15); D['blau'].location = (0, 14, 1.5); D['blau'].rotation_euler = (Vector((0, 26, 7)) - Vector((0, 14, 1.5))).to_track_quat('-Z', 'Y').to_euler(); D['blau'].data.energy = 5200 * (.25 + .75 * q); ges(D, (-3, -10, 8), (0, -1.6, 4), 1800); fk(t, 2.4, ((0, -14.2, 7.6), (0, 0, 5.4)), ((0, -11.6, 7.4), (0, 0, 5.4)), 54, 0, None, None, .6, 0, .05 * c)
@shot('r', 'S17', 'rin', 'menge')
def s17(D, t, T): ges(D, (-3, -11, 6.5), (0, -4.6, 4.2), 700); steh(D['rin'], -.2, -4.6, .08, T, 0, 'traurig' if t > .9 else 'ernst', (-.2, .1), kopf=(.03, .06, -.1)); fk(t, 1.9, ((-1.6, -13.2, 3.8), (-.1, 0, 4.0)), ((-.9, -11.4, 3.9), (-.1, 0, 4.1)), 42, .04, 2.8, (0, -5.2, 4.2), .6)
@shot('r', 'S18', 'rin', 'kael', 'k1')
def s18(D, t, T):
    ges(D, (-2, -11, 6), (0, -4.4, 3), 900); d = .02 * math.sin(T * 24) * ein(t, .9, 1.3); steh(D['kael'], -1.42, -4.4, .1, T, 0, 'ernst', (.7, 0), kopf=(0, 0, .35), aL=(.10 + d, -.03), aR=(.05, .08)); steh(D['rin'], 1.44, -4.4, -.1, T, 1, 'angst', (.8, 0), kopf=(0, 0, .5), aR=(.10 + d, -.03), aL=(.05, .1)); p = hand_ort(D['rin'], 1, (.2, -.42, -.75)); kettenlage(D['kette'], lambda t_: p + np.array([.05 * math.sin(T * 3) * t_, 0, -1.1 * t_])); fk(t, 2.0, ((-.2, -15.0, 3.8), (.0, 0, 3.7)), ((.3, -10.6, 2.9), (.15, 0, 2.8)), 44, .03, 4, None, .5)
@shot('r', 'S19', 'glocke')
def s19(D, t, T): D['schwing'].rotation_euler = (0, .75 * math.sin(t * 5.2 + .4), 0); D['glut'].location = (-6, -72, 58); D['glut'].data.energy = 9000; fk(t, 1.6, ((-3.6, -75, 61.0), (0, -60, 65.2)), ((-2.6, -73.5, 61.0), (0, -60, 65.4)), 50, .10, None, None, 1, 0, .06)
@shot('f', 'S20', 'riese', 'rkL', 'rkR', 'heer')
def s20(D, t, T):
    geh(D['riese'], 0, lerp(-74, -60, t / 1.9), PI, T, 2.4, .40, misch(RUHE, BEUGEN, .3)); D['riese_'](T); D['rlicht'].data.energy = 26000; wurf(D, -1, T); fk(t, 1.9, ((3.0, 14.8, 5.6), (0, -40, 16)), ((2.0, 13.6, 6.2), (0, -40, 17.5)), 58, .03, None, None, 1, 0, .05 + .10 * abs(math.sin(T * 2.4)) ** 6)
@shot('f', 'S20~dragging', 'riese', 'rkL', 'rkR', 'br_')
def s20b(D, t, T):
    r = D['riese']; q = klemm(t / .35); W = misch(RUHE, {'beinL': (-.75 * (1 - q), 0, 0), 'wadeL': (.7 * (1 - q), 0, 0), 'brust': (.35, 0, 0)}, 1.0); r.pose(1.5, -30, 0, PI, 0, W); D['riese_'](T * 1.6); f = r.ort('fussL', (1.0, -.4, 0)); D['br'].pose((f[0], f[1], 0), t - .33, 1.5, 1.6); D['rlicht'].location = (f[0] + 6, f[1] + 10, 6); D['rlicht'].data.energy = 1200; fk(t, 1.3, ((f[0] + 3.5, f[1] + 17, 1.2), (f[0] + 1.5, f[1], 6.5)), ((f[0] + 3, f[1] + 15.5, 1.3), (f[0] + 1.5, f[1], 7)), 58, -.06, None, None, 1, 0, .30 * (t > .33) * math.exp(-4 * max(0, t - .33)))
@shot('f', 'S21', 'riese', 'rkL', 'rkR', 'k1')
def s21(D, t, T):
    r = D['riese']; q = ein(t, .3, 1.0); atme(r, 0, -30, PI, T, misch(RUHE, {'oberarmL': (-1.35, -.10, .35), 'unterarmL': (-1.45, 0, 0), 'fingerL': (-.7, 0, 0), 'kopf': (.12, 0, -.12), 'kiefer': (.35, 0, 0), 'brust': (.2, 0, 0)}, 1)); D['riese_'](T); p = Vector(r.ort('kopf', (0, -1.4, 8.6))); D['rlicht'].location = p + Vector((3, 10, 6)); D['rlicht'].data.energy = 5200; h = r.ort('fingerL', (2.95, -.6, 2.0)); [setattr(o, 'scale', (4.0,) * 3) for o in D['kette']['L']]; h = r.ort('kiefer', (.25, -1.7, 8.25)); L_ = lerp(15, 5, sanft(klemm((t - .5) / 1.2))); kettenlage(dict(L=D['kette']['L'], r=.68), lambda u: h + np.array([1.6 * math.sin(T * 3) * u * u, .6 * u, -L_ * u])); fk(t, 2.1, (p + Vector((-5, 24, -7)), p + Vector((0, 0, -1))), (p + Vector((-3, 17, -5)), p + Vector((0, 0, -.6))), 46, .06, None, None, .8)
@shot('f', 'S22', 'riese', 'rkL', 'rkR', 'heer', 'br_', 'br2_')
def s22(D, t, T):
    ges(D, (0, 14, 9), (0, 2, 4), 1300); a = .62; q = klemm(t / a) ** 2; W = misch(misch(RUHE, BEUGEN, .35), {'beinR': (-1.15 * (1 - q) - .2, 0, 0), 'wadeR': (.75 * (1 - q) + .2, 0, 0)}, 1.0); D['riese'].pose(0, -12, 0, PI, 0, W); D['riese_'](T); wurf(D, t - a, T, 1.0, 1, .05); D['br'].pose((-2, 1.5, 0), t - a, 2.0, .75); D['br2'].pose((4, 3, 0), t - a - .05, 1.5, .6); fk(t, 1.9, ((-1.2, 13.8, 5.6), (0, -6, 12)), ((-.8, 13.0, 4.6), (0, -6, 8.5)), 66, -.05, None, None, 1, 0, .4 * (t > a) * math.exp(-3 * max(0, t - a)))
@shot('f', 'S23', 'riese', 'rkL', 'rkR', 'heer', 'br_')
def s23(D, t, T):
    ges(D, (-8, 13, 9), (0, 2, 4), 2500); a = .45; q = sanft(klemm(t / .9)); W = dict(BEUGEN, oberarmL=(-1.25, lerp(-1.5, .75, q), 0), unterarmL=(-.25, 0, 0), brust=(.55, 0, lerp(.5, -.55, q)), kiefer=(.75, 0, 0)); D['riese'].pose(-3, -13, 0, PI, 0, W); D['riese_'](T); wurf(D, t - a, T, .9, 7, .35, 1); D['br'].pose((2, 3, 0), t - a, 1.8, 1.4); fk(t, 1.8, ((-10.5, 11.8, 9.5), (.5, -5, 8.0)), ((-9.5, 11.2, 8.8), (1.5, -5, 7.5)), 62, .07, None, None, 1, 0, .22 * (t > a) * math.exp(-2.4 * max(0, t - a)))
@shot('f', 'S24', 'legende', 'koenig', *[f'kt{i}' for i in range(10)])
def s24(D, t, T):
    ges(D, (-3, -2, 6), (0, 6, 5), 900); w = Z('S24~let') - Z('S24'); q = klemm((t - w) / .15); s = ein(t, w + .25, w + .9); steh(D['legende'], 0, 6.2, 0, T, 2, 'wut_redet' if t > w else 'wut', kopf=(.08, 0, 0), aL=(1.15, .35 + .5 * q), aR=(1.15, .35 + .5 * q)); D['koenig'].pose(.6, 12.6, 1.2 * s, 0, 0, dict(misch(RUHE, SCHREI, .15 + .85 * s), schluesselL=(0, -.3 + .45 * s, 0), schluesselR=(0, .3 - .45 * s, 0)))
    for i in range(10): v = 1 if i % 2 else -1; h = hand_ort(D['legende'], v, (.16 * ((i // 2) % 3 - 1), -.45, -1.2)); f = max(0, t - w) ** 2 * 7; kettenlage(D['ketten'][i], lambda u, h=h, i=i, v=v: np.array([h[0] + v * .12 * i * u, h[1] + (3.5 + .3 * i) * u * u, max(.12, h[2] - f - 2.6 * u - .2 * i * u)]))
    fk(t, 2.4, ((-1.0, -3.4, 1.4), (0, 8, 7.4)), ((-.6, -2.2, 1.2), (0, 8, 8.6)), 62, .05, None, None, 1, 0, .06 * s)
@shot('f', 'S24~caught', 'riese', 'rkL', 'rkR', 'koenig', 'legende')
def s24b(D, t, T):
    r = D['riese']; q = plopp(t, 0, .22); W = dict(RUHE, oberarmL=(-1.55, .10, 0), unterarmL=(-.15, 0, 0), fingerL=(-.8 * q, 0, 0), kopf=(0, 0, .12), kiefer=(.1 + .5 * ein(t, .8, 1.2), 0, 0), brust=(.05, 0, -.10)); r.pose(3, -16, 0, PI, 0, W); D['riese_'](T); h = r.ort('fingerL', (2.92, -.45, 1.9)); k = D['koenig']; z = zitter(T, .05); k.pose(h[0] + z[0], h[1] + .8, h[2] - 8.0 * k.gr + z[2], .25 + .2 * math.sin(T * 7) * math.exp(-t), -.15, dict(misch(RUHE, SCHREI, .35), beinL=(-.5 + .5 * math.sin(T * 11), 0, 0), beinR=(-.5 - .5 * math.sin(T * 11), 0, 0), schluesselL=(0, -.5 + .3 * math.sin(T * 12), 0), schluesselR=(0, .5 - .3 * math.sin(T * 12), 0))); steh(D['legende'], -1.6, 5.5, .1, T, 2, 'schock', aL=(.1, .1)); m_ = (Vector(h) + Vector(r.ort('kopf', (0, -1.4, 8.6)))) * .5; fk(t, 2.4, ((-1.0, 14.6, 2.4), m_ + Vector((0, 0, -9))), ((-.4, 13.6, 2.0), m_ + Vector((0, 0, -3.5))), 74, .05, None, None, 1, 0, .3 * math.exp(-5 * t))
@shot('f', 'S25', 'gitter', 'kael', 'br_')
def s25(D, t, T):
    ges(D, (-5, 4, 8), (0, 12, 4), 1500); a = .28; D['gitter'].location.z = lerp(9.5, 0, klemm(t / a) ** 2) if t < a else 0; D['br'].pose((0, TY - .8, 0), t - a, .7, .8); steh(D['kael'], .3, 11.6, PI - .2, T, 0, 'schock', aL=(1.3, .4), aR=(1.3, .4), kopf=(-.08, 0, 0)); D['torlicht'].data.energy = 2600; fk(t, 1.0, ((-2.4, 1.2, 2.0), (0, TY, 5.4)), ((-2.0, 2.4, 2.0), (0, TY, 5.4)), 56, .05, None, None, 1, 0, .28 * (t > a) * math.exp(-6 * max(0, t - a)))
@shot('f', 'S25~pointed', 'gitter', 'general')
def s25b(D, t, T): ges(D, (-3, 4, 7), (0, 10.8, 5), 800); D['gitter'].location.z = 0; q = plopp(t, 0, .22); steh(D['general'], .2, TY - 5.2, 0, T, 1, 'wut', (0, .1), aR=(1.5 * q, -.18), kopf=(.05, 0, 0), blinz=False); D['torlicht'].location = (-5, 4, 8); D['torlicht'].data.energy = 1500; fk(t, 1.2, ((-1.2, 1.8, 4.2), (0, TY - 5, 4.6)), ((-1.0, 3.4, 4.3), (0, TY - 5, 4.7)), 44, -.05, 5, (0, TY - 6, 4.8), .7, 2)
@shot('f', 'S26', 'kael', 'gitter', 'riese', 'rkL', 'rkR')
def s26(D, t, T):
    ges(D, (-4, 11, 7), (0, 4, 4.4), 800); r = D['riese']; D['gitter'].location.z = 0; q = ein(t, 0, 1.1); s = ein(t, 1.0, 1.45); steh(D['kael'], 0, 4.0, PI, T, 0, 'schock', kopf=(-.35 * q, 0, 0), aL=(.15, .12), aR=(.15, .12)); r.pose(0, lerp(-21, -17, q), 0, PI, 0, misch(misch(BEUGEN, {'huefte': (.55, 0, 0), 'bauch': (.45, 0, 0), 'brust': (.5, 0, 0), 'kopf': (-.55, 0, 0), 'hals': (-.2, 0, 0), 'kiefer': (.12, 0, 0), 'oberarmL': (-1.7, -.6, 0), 'oberarmR': (-1.7, .6, 0)}, q), {'kiefer': (.95, 0, 0)}, 0)); W = dict(misch(BEUGEN, {'huefte': (.55, 0, 0), 'bauch': (.45, 0, 0), 'brust': (.5, 0, 0), 'kopf': (-.55, 0, 0), 'hals': (-.2, 0, 0), 'oberarmL': (-1.7, -.6, 0), 'oberarmR': (-1.7, .6, 0)}, q), kiefer=(.10 + .85 * s, 0, 0)); r.pose(0, lerp(-21, -17, q), 0, PI, 0, W); D['riese_'](T); D['rlicht'].data.energy = 14000; fk(t, 2.4, ((-1.4, 13.0, 2.2), (0, -6, 10.5)), ((-.8, 10.2, 1.8), (0, -6, 10.5)), 62, .04, None, None, 1, 0, .20 * s)
start(1.3)
