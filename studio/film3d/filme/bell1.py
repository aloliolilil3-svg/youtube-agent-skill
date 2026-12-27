"""The Bell Rang FOUR Times (546), Teil 1."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.glockenwelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
# ------------------------------------------------ Die Regel
@shot('s', 0.0, 'junge', 'mia', 'moos', 'lampe')
def s01(D, t, T):
    q = klemm(t / .9); geh(D['moos'], 1.0, lerp(9.5, 6.0, q), 0, T + .6, 7, .5, JAGD); lauf(D['junge'], -1.9, lerp(-3.4, -5.4, q), .10, T, 13, .85, 'schrei', kopf=(.02, 0, -.12), arme=(-.9, .9), saat=1); lauf(D['mia'], 1.3, lerp(-3.9, -6.2, q), -.06, T + .2, 14, .8, 'angst', arme=(.7, -.8), saat=2); D['mia'].gesichtsbild('schrei', (0, 0), 0.0); D['junge'].gesichtsbild('schrei', (0, 0), 0.0); traeg(D, D['junge'], 1, T); ges(D, (-4, -13, 8), (0, 2, 9), 2600); fk(t, .95, ((-.5, -14.6, 1.0), (.1, 0, 7.8)), ((-.4, -13.4, 1.1), (.1, 0, 8.6)), 66, .06, None, None, 1.1, 2, .10)
@shot('t', Z('S01~once') - .10, 'papa')
def s01b(D, t, T): oben(D, t, T, [.02], 'zu_wut'); ges(D, (5, -5, 5), (0, 0, 7), 900); fk(t, .6, ((2.6, -3.9, 1.8), (-.1, 0, 8.6)), ((2.4, -3.6, 1.7), (0, 0, 8.8)), 74, .06, None, None, 1, 2, .14)
@shot('s', Z('S01~hide') - .12, 'junge', 'mia', 'faesser')
def s01c(D, t, T):
    q = plopp(t, 0, .2); hocke(D['junge'], 3.0, -1.2, .15, .55 + .4 * q, 'schock', kopf=(.05, 0, 0), aL=(.3, .3), aR=(.9, -.3)); hocke(D['mia'], 1.3, -1.6, -.1, .4 * q + .4, 'angst', aL=(1.5, -.3), aR=(1.5, -.3)); ges(D, (-1, -9, 5), (3, -1, 2), 700); fk(t, .9, ((1.4, -9.6, 1.5), (2.4, 0, 2.3)), ((1.7, -8.4, 1.5), (2.4, 0, 2.2)), 46, -.05, None, None, .8, 0, .05)
@shot('t', 'S02', 'papa')
def s02(D, t, T): z = Z('S02~twice') - Z('S02'); oben(D, t, T, [.12, z], 'wut'); ges(D, (-5, -4, 5), (0, 0, 7), 900); fk(t, 1.0, ((-2.9, -4.0, 2.0), (.1, 0, 8.0)), ((-2.6, -3.8, 2.0), (0, 0, 8.4)), 72, -.07, None, None, 1, 0, .12)
@shot('s', Z('S02~run') - .14, 'junge', 'mia', 'V', 'lampe')
def s02b(D, t, T):
    for i, (x, y) in enumerate(((-4.4, 3.0), (3.6, 1.5), (-1.0, 5.6), (5.4, 5.0))): lauf(D['V'][i], x, y - 6.0 * t, 0, T + i * .3, 13, .85, ('schrei', 'angst', 'schock', 'schrei')[i], arme=((-.8, .8) if i % 2 else None), saat=i)
    lauf(D['junge'], .8, -2.4 - 6 * t, 0, T, 13, .9, 'schrei', saat=1); lauf(D['mia'], -1.4, -2.8 - 6 * t, 0, T + .2, 14, .9, 'angst', saat=2); traeg(D, D['junge'], 1, T); ges(D, (-3, -15, 8), (0, 0, 4), 1800); fk(t, .85, ((.4, -14.4, 1.0), (0, 0, 3.6)), ((.3, -17.6, 1.0), (0, 0, 3.6)), 60, .07, None, None, 1.2, 0, .06)
@shot('t', 'S03', 'papa')
def s03(D, t, T): z = Z('S03~three') - Z('S03'); oben(D, t, T, [.1, z * .55, z], 'zu_wut'); ges(D, (5, -5, 5), (0, 0, 7), 900); fk(t, 1.1, ((3.2, -4.4, 5.6), (0, 0, 7.4)), ((2.7, -3.8, 5.0), (0, 0, 7.6)), 70, .05, None, None, 1, 0, .12)
@shot('s', Z('S03~three') + .32, 'junge', 'moos', 'lampe')
def s03b(D, t, T):
    q = ein(t, .2, 1.5); welt(D, .7); D['sonne'].data.energy = 1.0; geh(D['moos'], .6, lerp(30, 23, q), 0, T, 3.2, .4, misch(BEUGEN, RUHE, q)); steh(D['junge'], -2.6, -2.0, PI - .2, T, 0, 'schock', aL=(.9, .2), aR=(.1, .2)); traeg(D, D['junge'], 1, T); ges(D, (6, 6, 16), (1, 24, 17), 7000, (1, .8, .5)); fk(t, 1.8, ((1.4, -15.0, 1.4), (.3, 0, 6.2)), ((1.0, -13.0, 1.4), (.3, 0, 7.0)), 54, 0, None, None, .7, 0, .03)
@shot('t', 'S04', 'papa')
def s04(D, t, T): oben(D, t, T, [.35], 'ernst', .3); ges(D, (3.5, -6, 6), (0, 1, 4.5), 800); fk(t, 1.6, ((1.6, -6.6, 3.6), (0, .9, 5.2)), ((1.1, -5.4, 3.9), (0, .9, 5.4)), 48, -.03, None, None, .7)
@shot('t', 'S05', 'papa')
def s05(D, t, T):
    laeuten(D, T, .03, 1.2); zeig(D['seil'], False); hocke(D['papa'], -.6, 3.4, PI + .12, 1.0, 'neutral', kopf=(-.04, 0, 0), aL=(.5, .05), aR=(.5, .05), z=1.35); D['turmlicht'].data.energy = 420; ges(D, (3, -2, 6), (-.6, 3.4, 4), 300, (.6, .95, .9)); fk(t, 3.3, ((1.8, -5.0, 5.2), (-.4, 6, 3.4)), ((.7, -3.4, 5.0), (-.3, 6, 3.2)), 58, .02, None, None, .4)
@shot('s', 'S06', 'junge', 'mia', 'lampe')
def s06(D, t, T):
    laeuten(D, T, .04); q = plopp(t, .3, .4); steh(D['mia'], -1.4, -3.6, PI + .3, T, 2, 'neutral', (0, -.5), kopf=(-.35, 0, 0)); steh(D['junge'], .7, -3.8, PI + .25, T, 1, 'neutral', (0, -.4), kopf=(-.30, 0, 0), aL=(.7, .1), aR=(2.3 * q, .15)); traeg(D, D['junge'], 1, T); ges(D, (3, -10, 5), (0, -4, 4), 650); fk(t, 2.2, ((3.0, -10.2, 1.1), (-2.0, 0, 7.4)), ((2.4, -9.4, 1.1), (-2.2, 0, 8.4)), 58, .03, None, None, .5)
@shot('s', 'S07', 'menge')
def s07(D, t, T): laeuten(D, T, .06); ges(D, (0, -4, 9), (0, 10, 4), 1500); fk(t, 1.4, ((2.2, -8.6, 1.6), (-4.6, 20, 13)), ((-1.0, 6.0, 13.0), (-9.6, 40, 34)), (56, 44), -.05, None, None, .8)
Z8 = [Z('S08~one'), Z('S08~two'), Z('S08~three')]
@shot('t', 'S08', 'papa')
def s08(D, t, T): oben(D, t, T, [Z8[0] - Z('S08')], 'ernst'); ges(D, (5, -5, 5), (0, 0, 7), 900); fk(t, .9, ((-1.5, -3.2, 1.2), (0, 0, 9.2)), ((-1.4, -3.0, 1.2), (0, 0, 9.4)), 78, .05, None, None, 1, 0, .12)
@shot('s', Z8[1] - .06, 'mia', 'junge', 'oma', 'V')
def s08b(D, t, T):
    [steh(F, x, y, d, T, i, a, (0, -.5), blinz=False, kopf=(-.22, 0, 0)) for i, (F, x, y, d, a) in enumerate(((D['junge'], -.9, -3.4, .05, 'schock'), (D['mia'], .9, -4.0, -.05, 'angst'), (D['oma'], 3.2, -2.2, -.15, 'traurig'), (D['V'][0], -3.6, -1.6, .2, 'angst'), (D['V'][1], 5.6, -.2, -.2, 'schock'), (D['V'][3], -5.8, .4, .2, 'angst'), (D['V'][2], .6, .2, 0, 'schock')))]; ges(D, (-3, -12, 9), (0, -3, 4), 1300); fk(t, .8, ((.6, -12.6, 5.8), (0, 0, 3.7)), ((.4, -11.2, 5.4), (0, 0, 3.7)), 52, -.05, None, None, .9, 0, .07)
@shot('t', Z8[2] - .06, 'papa')
def s08c(D, t, T): oben(D, t, T, [.06], 'wut_redet'); ges(D, (2.5, -6, 5), (0, .6, 5), 800); fk(t, .75, ((.8, -4.6, 4.2), (.1, .6, 5.6)), ((.5, -3.9, 4.4), (.1, .6, 5.6)), 46, .08, None, None, 1, 0, .10)
@shot('t', Z('S09~four') - .10, 'papa')
def s09(D, t, T):
    oben(D, t, T, [.10], 'schock', .75); D['turmlicht'].data.energy = 2600 * math.exp(-1.5 * max(0, t - .1)) + 200; welt(D, .6); ges(D, (1.5, -6, 4), (0, .4, 5), 900, (1, .5, .28)); fk(t, .9, ((.2, -4.9, .9), (0, .3, 7.6)), ((.1, -4.2, .8), (0, .3, 8.0)), 82, -.10, None, None, 1.2, 2, .30, 2)
# ------------------------------------------------ Vier
@shot('s', 'S10', 'V', 'oma', 'menge')
def s10(D, t, T):
    q = math.sin(t * 2.4); [steh(F, x, y, d + .6 * q * (-1) ** i, T, i, a, (.5 * q * (-1) ** i, 0), blinz=False, kopf=(0, 0, .3 * q * (-1) ** i)) for i, (F, x, y, d, a) in enumerate(((D['V'][0], -4.2, -3.0, .1, 'angst'), (D['V'][1], -1.5, -4.0, .1, 'schock'), (D['V'][2], 1.3, -3.4, -.1, 'angst'), (D['V'][3], 4.0, -4.2, -.1, 'schock')))]; ges(D, (-4, -13, 8), (0, -3, 4), 1500); fk(t, 2.0, ((-4.6, -11.6, 3.6), (-3.0, 0, 4.0)), ((4.4, -11.0, 3.6), (2.8, 0, 4.0)), 44, 0, None, None, .5)
@shot('s', 'S11', 'oma', 'buch', 'junge', 'mia', 'lampe')
def s11(D, t, T):
    r = Z('S11~page') - Z('S11') - .1; steh(D['oma'], 0, -2, .0, T, 2, 'ernst' if t < r else 'schock', (0, .7), kopf=(.26, 0, 0), aL=(1.25, -.12), aR=(1.25, -.12), blinz=False); steh(D['junge'], -2.9, -1.3, .35, T, 0, 'angst', (.5, .5), kopf=(.15, 0, .3), aL=(1.4, .1)); steh(D['mia'], 2.4, -1.6, -.3, T, 1, 'angst', (-.5, .4), kopf=(.05, 0, -.3)); traeg(D, D['junge'], 1, T); B = D['buch']; B.location = (0, -3.55, 2.95); B.rotation_euler = (-.55, 0, PI); B.scale = (.92,) * 3; ges(D, (-3, -8, 8), (0, -3, 3.4), 900)
    if t < r: fk(t, r, ((1.8, -11.4, 3.2), (-.1, -2, 3.7)), ((1.3, -10.2, 3.6), (0, -2, 3.7)), 46, .03, None, None, .6)
    else: [weg(D[k]) for k in ('oma', 'junge', 'mia')]; zeig(D['lampe'], False); ges(D, (3.0, -4.6, 7.5), (0, -3.5, 3), 420, (1, .82, .58)); fk(t - r, 1.4, ((0, -1.0, 6.8), (0, -3.7, 3.0)), ((-.85, -1.7, 5.9), (-1.0, -3.6, 3.0)), 42, .03, None, None, .8)
@shot('s', 'S12', 'moos', 'br_', 'wandst', 'junge')
def s12(D, t, T):
    b = Z('S12~wall') - Z('S12') + .05; D['wandst'].hide_render = bool(t > b); q = klemm((t - b) / .8); D['moos'].w.scale = (2.0,) * 3; D['moos'].pose(9.0, lerp(66, 47, sanft(q)), 0, -.05, .1, misch(BEUGEN, JAGD, q)); D['br'].pose((9.2, 52, 7), t - b, 3.0, .5); steh(D['junge'], -1.4, 27, PI, T, 0, 'schock'); D['kalt'].data.energy = 3; ges(D, (0, 34, 16), (9, 52, 14), 16000); fk(t, 1.45, ((.6, 19.0, 1.8), (5.4, 52, 9.5)), ((1.0, 22.0, 1.8), (6.4, 52, 12.5)), 58, .05, None, None, 1, 0, .5 * (t > b), 1.6)
@shot('s', 'S13', 'moos', 'junge', 'lampe')
def s13(D, t, T):
    a = Z('S13~screamed') - Z('S13') - .2
    if t < a: geh(D['moos'], .4, lerp(16, 9, klemm(t / a)), 0, T, 4.2, .5, RUHE); steh(D['junge'], -2.9, -2.6, PI - .1, T, 0, 'schock', aL=(.8, .2)); traeg(D, D['junge'], 1, T); ges(D, (5, -4, 10), (0, 9, 15), 5200, (1, .85, .6)); fk(t, a, ((1.0, -12.6, 1.0), (-.1, 4, 7.0)), ((.6, -11.6, .9), (-.1, 4, 9.6)), 70, .04, None, None, .8, 0, .05)
    else:
        q = plopp(t - a, 0, .25); D['moos'].pose(.4, 9, 0, 0, .12, misch(RUHE, dict(SCHREI, kiefer=(.95, 0, 0), kopf=(.05, .05 * math.sin(T * 34), 0)), q)); p = mon(D['moos'], 'kopf', (0, -1.6, 8.7)); ges(D, tuple(p + Vector((-6, -9, -3))), tuple(p), 4200, (1, .85, .6)); fk(t - a, 1.1, (p + Vector((3.0, -13.6, -5.4)), p), (p + Vector((1.0, -8.6, -3.8)), p + Vector((0, 0, -.4))), 52, -.08, None, None, 1, 0, .22, .6)
@shot('s', 'S14', 'junge', 'lampe')
def s14(D, t, T):
    q = klemm((t - .35) / .12); steh(D['junge'], 0, -4, .05, T, 0, 'zu' if q >= 1 else 'angst', (0, -.6), blinz=False, kopf=(-.10 + .22 * q, 0, 0), aL=(1.2, -.1), aR=(1.9 * q, -.35)); traeg(D, D['junge'], 1, T); ges(D, (-3, -9, 6), (0, -4, 4.4), 520); fk(t, 1.3, ((.8, -9.6, 3.9), (0, -4, 4.5)), ((.4, -8.0, 4.2), (0, -4, 4.6)), 40, .03, None, None, .8, 0, .05, .3)
@shot('s', 'S15', 'junge', 'moos', 'lampe')
def s15(D, t, T):
    s = .02 * math.sin(T * 40); D['moos'].pose(.8, 3.9, 0, 0, 0, misch(misch(RUHE, BEUGEN, 1), {'huefte': (.75, 0, 0), 'bauch': (.45, 0, 0), 'brust': (.55, 0, 0), 'hals': (.25, 0, 0), 'kopf': (-.75, .12, 0), 'kiefer': (.12 + .08 * abs(math.sin(T * 5)), 0, 0), 'beinL': (-.9, -.2, 0), 'beinR': (-.9, .2, 0), 'wadeL': (.9, 0, 0), 'wadeR': (.9, 0, 0), 'oberarmL': (-1.1, -.5, 0), 'oberarmR': (-1.1, .5, 0)}, 1)); p = mon(D['moos'], 'kopf', (0, -1.6, 8.4)); steh(D['junge'], p.x - .6 + s, p.y - 3.6, .25, T, 0, 'zu' if t < .75 else 'schock', (.6, -.5), blinz=False, kopf=(.12, 0, -.1), aR=(1.5, -.3), aL=(1.1, 0)); traeg(D, D['junge'], 1, T); j = D['junge'].w.location; ges(D, (j.x - 6, j.y - 7, 8), (j.x + .6, j.y + 2, 5), 1500); fk(t, 1.9, ((j.x - 2.4, j.y - 12.0, 2.2), (j.x + 1.0, j.y + 2, 5.6)), ((j.x - 1.6, j.y - 10.6, 2.6), (j.x + 1.0, j.y + 2, 5.8)), 58, .02, None, None, .6)
@shot('s', 'S16', 'junge', 'moos', 'lampe', 'br_')
def s16(D, t, T):
    q = klemm(t / 1.5); y = lerp(13, -17, q); geh(D['moos'], 3.0, y, .05, T, 9, .75, misch(BEUGEN, {'kiefer': (.4, 0, 0), 'oberarmL': (-.6, -.5, 0), 'oberarmR': (-.6, .5, 0)}, .7)); steh(D['junge'], -2.6, -3.6, .2 + .9 * klemm((t - .7) / .4), T, 0, 'schock', (.7, -.4), blinz=False, kopf=(-.1, 0, .25), aL=(1.0, .3), aR=(.6, .5), rumpf=(-.1, 0, 0)); traeg(D, D['junge'], 1, T * 2); D['br'].pose((3.0, y + 4, 0), (t * 2.5) % 1.0, .7, .5); ges(D, (-5, -12, 7), (0, -2, 7), 2600); fk(t, 1.75, ((-4.2, -13.0, 1.4), (.4, 0, 5.6)), ((-4.6, -12.2, 1.5), (.2, 0, 5.2)), 66, -.05, None, None, .7, 0, .16, .2)
@shot('s', 'S17', 'moos')
def s17(D, t, T):
    q = ein(t, .15, .5) * (1 - ein(t, .75, .3)); geh(D['moos'], .2, lerp(9, 2, klemm(t / 1.2)), 0, T, 9, .7, misch(BEUGEN, {'hals': (0, 0, -.6 * q), 'kopf': (-.25, 0, -.8 * q), 'brust': (.35, 0, -.4 * q), 'kiefer': (.35, 0, 0), 'oberarmL': (-.7, -.4, 0), 'oberarmR': (-.7, .4, 0)}, 1)); ges(D, (-6, -9, 8), (0, 4, 13), 5200, (1, .85, .6)); fk(t, 1.2, ((-1.6, -15.4, 1.4), (0, 3, 10.0)), ((-1.2, -17.5, 1.4), (0, 3, 9.6)), 70, .06, None, None, .7, 0, .16, .1)
@shot('s', 'S18', 'moos')
def s18(D, t, T): b = .07 * math.sin(T * 38); D['moos'].pose(2.2, 1.0 + b * .4, -4.2, -.25, 0, misch(KAUERN, {'kopf': (-.35, .10 * math.sin(T * 30), 0), 'oberarmL': (-1.9 + b, .1, 0), 'oberarmR': (-1.9 - b, -.1, 0), 'unterarmL': (-1.7, 0, 0), 'unterarmR': (-1.7, 0, 0)}, 1)); p = mon(D['moos'], 'kopf', (0, -1.0, 8.6)); ges(D, tuple(p + Vector((-6, -9, 4))), tuple(p), 3600); fk(t, 1.35, (p + Vector((-3.6, -22, -2.0)), p + Vector((0, 0, -3.2))), (p + Vector((-2.6, -18.5, -1.6)), p + Vector((0, 0, -2.6))), 52, -.03, None, None, .7)
# ------------------------------------------------ Im Keller
@shot('k', 'S19', 'moos', 'junge')
def s19(D, t, T):
    q = klemm(t / 1.6); D['tuer'].rotation_euler = (0, 0, 0); D['moos'].pose(.4, lerp(9.0, 1.5, sanft(q)), hundz(D['moos']), .05 * math.sin(T * 6), 0, misch(VIER, {'oberarmL': (-1.1 + .5 * math.sin(T * 7), 0, 0), 'oberarmR': (-1.1 - .5 * math.sin(T * 7), 0, 0), 'beinL': (-1.6 - .3 * math.sin(T * 7), 0, 0), 'beinR': (-1.6 + .3 * math.sin(T * 7), 0, 0), 'kiefer': (.35, 0, 0), 'kopf': (-.7, 0, 0)}, 1)); steh(D['junge'], -4.6, -2.4, PI - 1.5, T, 0, 'schock', rumpf=(-.08, 0, 0)); ges(D, (4, -9, 7), (.4, 2, 4), 1300); fk(t, 1.8, ((2.6, -13.0, 1.8), (-.6, 2, 4.0)), ((2.2, -12.0, 1.8), (-.6, 0, 3.8)), 60, .04, None, None, .7, 0, .08, .4)
@shot('k', 'S19~held', 'moos')
def s19b(D, t, T): halte(D, T, {'kiefer': (.3, 0, 0), 'kopf': (.25, 0, .35)}, 2); ges(D, (-6, 0, 9), (0, 9, 6), 1700); fk(t, 1.9, ((-4.8, -1.8, 1.6), (.2, 9, 6.0)), ((-3.8, -.4, 1.6), (.3, 9, 6.6)), 62, -.04, None, None, .8, 0, .10, .3)
@shot('k', 'S20', 'junge', 'mia', 'papaf', 'moos')
def s20(D, t, T):
    q = sanft(klemm(t / .9)); halte(D, T); y = lerp(1.5, -4.2, q); lauf(D['papaf'], .1, y, 0, T, 8, .45 * (1 - q) + .02, 'ernst', arme=(1.1, 1.1)); steh(D['junge'], -2.5, y - .9, .15, T, 0, 'angst', kopf=(0, 0, .2), blinz=False, rumpf=(-.10 * (1 - q), 0, 0)); steh(D['mia'], 2.3, y - 1.0, -.15, T, 1, 'angst', (-.4, -.3), blinz=False, rumpf=(-.10 * (1 - q), 0, 0)); fk(t, 1.7, ((1.0, -13.4, 3.0), (0, 0, 4.0)), ((.6, -12.6, 3.2), (0, 0, 4.2)), 52, .03, None, None, .6)
@shot('k', 'S21', 'moos', 'papaf')
def s21(D, t, T):
    q = ein(t, .15, .7); g = plopp(t, Z('S21~growled') - Z('S21') - .1, .3); halte(D, T, {'brust': (.10, 0, -.35 * q), 'hals': (0, 0, -.5 * q), 'kopf': (-.10 + .05 * math.sin(T * 40) * g, 0, -.7 * q), 'kiefer': (.08 + .35 * g, 0, 0)}, 1.0, 1.0 * q); steh(D['papaf'], -3.2, -1.2, PI + .35, T, 0, 'neutral'); p = mon(D['moos'], 'kopf', (0, -1.0, 8.7)); ges(D, tuple(p + Vector((5, -7, 0))), tuple(p), 1100); fk(t, 2.3, ((2.4, -8.0, 4.4), (0, 6, 6.6)), (p + Vector((3.4, -6.0, -1.6)), p + Vector((0, 0, -.2))), (56, 44), -.03, None, None, .7, 0, .05 * g, 0)
@shot('k', 'S22', 'papaf', 'junge')
def s22(D, t, T): q = plopp(t, .1, .35); steh(D['papaf'], .4, -3.4, .05, T, 1, 'redet2' if .1 < t < .65 and int(t * 8) % 2 == 0 else 'kalt', (0, .3), blinz=False, kopf=(.06, 0, 0), aR=(1.95 * q, -.95), aL=(.05, .1)); steh(D['junge'], -2.6, -4.4, -.55, T, 0, 'angst', (.7, -.4), kopf=(-.05, 0, .4)); ges(D, (-3.5, -9, 6.5), (.4, -3.4, 4.6), 420); fk(t, 1.9, ((.7, -12.6, 4.2), (-.3, -3.4, 4.4)), ((.5, -11.4, 4.5), (-.1, -3.4, 4.6)), 44, 0, None, None, .5)
@shot('k', 'S23', 'junge', 'mia', 'papaf', 'moos', 'br_')
def s23(D, t, T):
    z = Z('S23~bell') - Z('S23'); lampew(D, t, [z]); halte(D, T, {'kopf': (-.5 * klemm((t - z) / .2), 0, .3)}); q = klemm((t - z) / .2); steh(D['junge'], -2.4, -4.6, .1, T, 0, 'schock' if q > 0 else 'angst', (0, -.7 * q), blinz=False, kopf=(-.35 * q, 0, 0)); steh(D['mia'], -.2, -5.0, 0, T, 1, 'schock' if q > 0 else 'angst', (0, -.7 * q), blinz=False, kopf=(-.4 * q, 0, 0)); steh(D['papaf'], 2.4, -4.0, -.1, T, 2, 'neutral', blinz=False); D['br'].pose((0, -4, 12), t - z, .35, .25); fk(t, 1.6, ((.4, -14.2, 2.0), (0, 0, 5.4)), ((.3, -13.2, 1.9), (0, 0, 5.8)), 56, .03, None, None, .8, 0, .07 * (t > z), 1)
Z24 = [Z('S24~one'), Z('S24~two'), Z('S24~three'), Z('S24~four')]
@shot('k', 'S24', 'mia')
def s24(D, t, T): lampew(D, t, [Z24[0] - Z('S24')]); steh(D['mia'], 0, -4, 0, T, 0, 'angst', (0, -.6), blinz=False, kopf=(-.22, 0, 0), aL=(1.9, -.4), aR=(1.9, -.4)); ges(D, (-3, -8, 5), (0, -4, 3.4), 420); fk(t, .8, ((.6, -9.4, 3.2), (0, -4, 3.5)), ((.4, -8.4, 3.3), (0, -4, 3.5)), 38, .05, None, None, 1, 0, .06)
@shot('k', Z24[1] - .06, 'moos')
def s24b(D, t, T): lampew(D, t, [.06]); halte(D, T, {'brust': (.15, 0, -.35), 'hals': (0, 0, -.5), 'kopf': (-.25, .06 * math.sin(T * 44), -.7), 'kiefer': (.35, 0, 0)}, 3, 1.0); p = mon(D['moos'], 'kopf', (0, -1.0, 8.7)); ges(D, tuple(p + Vector((5, -6, 1))), tuple(p), 900); fk(t, .8, (p + Vector((4.4, -6.0, -2.0)), p), (p + Vector((3.8, -5.2, -1.7)), p), 44, -.05, None, None, 1, 0, .08)
@shot('k', Z24[2] - .06, 'junge')
def s24c(D, t, T): lampew(D, t, [.06]); steh(D['junge'], 0, -4, .1, T, 0, 'schock', (0, -.4), blinz=False, kopf=(-.10, 0, 0)); ges(D, (-3, -8, 6), (0, -4, 4.4), 420); fk(t, .8, ((-.8, -9.2, 4.2), (0, -4, 4.6)), ((-.5, -8.0, 4.3), (0, -4, 4.6)), 38, .04, None, None, 1, 0, .06)
@shot('k', Z24[3] - .06, 'junge', 'mia', 'papaf', 'moos')
def s24d(D, t, T): lampew(D, t, [.06]); halte(D, T, None, 3); steh(D['junge'], -2.4, -4.6, .1, T, 0, 'schock', (0, -.6), blinz=False, kopf=(-.3, 0, 0)); steh(D['mia'], -.2, -5.0, 0, T, 1, 'angst', (0, -.6), blinz=False, kopf=(-.3, 0, 0)); steh(D['papaf'], 2.4, -4.0, 0, T, 2, 'kalt', (0, 0), blinz=False); fk(t, .8, ((0, -14.6, 7.6), (0, 0, 3.6)), ((0, -13.6, 7.2), (0, 0, 3.7)), 54, -.07, None, None, 1, 2, .12)
@shot('k', 'S25', 'junge', 'papaf')
def s25(D, t, T): q = ein(t, .15, .9); steh(D['junge'], -1.5, -4.6, .1 - .6 * q, T, 0, 'angst', (.8 * q, -.4 * q), blinz=False, kopf=(-.12 * q, 0, .75 * q)); steh(D['papaf'], 1.7, -3.2, .0, T, 2, 'kalt', blinz=False); ges(D, (-4, -9, 6), (0, -4, 4.5), 520); fk(t, 1.5, ((-1.6, -10.4, 4.2), (-.7, -4, 4.4)), ((-.9, -9.4, 4.2), (.2, -4, 4.7)), 46, 0, None, None, .6)
@shot('k', 'S26', 'papaf')
def s26(D, t, T): steh(D['papaf'], 0, -3.4, 0, T, 2, 'kalt', (0, 0), blinz=False); welt(D, .5); ges(D, (4.5, -6, 5.6), (0, -3.4, 4.8), 380); fk(t, 1.1, ((-.7, -10.0, 3.8), (0, -3.4, 4.8)), ((-.4, -8.8, 4.0), (0, -3.4, 4.9)), 42, .02, None, None, .5)
@shot('s', Z('S26~who') - .06, 'papa')
def s26b(D, t, T): a = laeuten(D, T, .6, 4.2); D['turmlicht'].location = (-11.5, 47.0, 37.5); D['turmlicht'].data.energy = 9000; D['sonne'].data.energy = .5; steh(D['papa'], -11.3, 43.4, .2, T, 0, 'kalt', aL=(2.5 + a, 0), aR=(2.3 + a, 0)); setz_z(D['papa'], 34.2); fk(t, 1.3, ((-3.4, 16.0, 24), (-11.0, 44, 38)), ((-4.8, 21.0, 28), (-11.2, 44, 38)), 42, .06, None, None, .7, 0, .06, .2)
@shot('k', Z('S26.ende') + .12, 'papaf')
def s26c(D, t, T): q = ein(t, .15, .8); steh(D['papaf'], 0, -3.4, .22 * (1 - q), T, 2, 'kalt' if t < .45 else 'laecheln', (.8 * (1 - q), 0), blinz=False, kopf=(.10, .12 * q, .3 * (1 - q))); lampew(D, t, [-.3]); welt(D, .4); ges(D, (4.0, -7, 3.6), (0, -3.4, 4.8), 330); fk(t, 1.2, ((.3, -8.6, 4.4), (0, -3.4, 4.9)), ((.1, -6.9, 4.7), (0, -3.4, 4.95)), 38, .03, None, None, .6)
if __name__ == '__main__': start(1.25)
