"""I Buy Monsters for ONE Coin (568), Teil 1."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.schuldwelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
GIER = misch(SCHREI, dict(brust=(.20, 0, 0), kopf=(-.05, 0, 0), kiefer=(.85, 0, 0), oberarmL=(-.9, -.55, 0), oberarmR=(-.9, .55, 0), unterarmL=(-.7, 0, 0), unterarmR=(-.7, 0, 0)), 1)
def heil_(M, g): M.w.scale = (g,) * 3
def brot(D, x, y, d, T, w=None): D['baecker'].pose(x, y, 0, d, 0, misch(RUHE, {'kiefer': kiefer(T, 0, 99, .22), 'brust': (.10 + .04 * math.sin(T * 2), 0, .04 * math.sin(T * 1.6)), **(w or {})}, 1)); D['baecker'].w.scale = (.62 * 1.4,) * 3
def eisn(D, x, y, d, T, w=None, g=1.4): D['schmied'].pose(x, y, 0, d, 0, misch(RUHE, {'kiefer': kiefer(T, 0, 99, .18), 'brust': (.08 + .04 * math.sin(T * 2.2), 0, -.04 * math.sin(T * 1.5)), **(w or {})}, 1)); D['schmied'].w.scale = (.66 * g,) * 3
# ------------------------------------------------ Die Regel
@shot('m', 0.0, 'fresser', 'V', 'br_')
def s01(D, t, T):
    q = klemm(t / 1.0); geh(D['fresser'], .4, lerp(5.6, 2.4, q), 0, T + .3, 6.5, .45, GIER); lauf(D['V'][1], -2.0, lerp(-5.2, -8.4, q), .12, T, 13, .9, 'schrei', arme=(-.9, .9), saat=1); lauf(D['V'][0], 2.5, lerp(-4.4, -7.4, q), -.1, T + .3, 13, .85, 'angst', saat=2); [zeig(D['V'][i].w, False) for i in (2, 3)]; D['br'].pose((.4, 6, 0), t + .15, .6, .5); ges(D, (-6, -14, 6), (0, 2, 12), 5200); fk(t, 1.1, ((-.4, -14.6, 1.1), (.2, 0, 8.4)), ((-.3, -13.4, 1.2), (.2, 0, 9.8)), 70, .06, None, None, 1.1, 2, .12)
@shot('m', Z('S01~grow') - .10, 'zahnz')
def s01b(D, t, T):
    q = plopp(t, .06, .30); D['zahnz'].location = (0, -4, .15); D['zahnz'].rotation_euler = (.35 + .05 * math.sin(T * 14) * q, 0, .12 * math.sin(T * 9) * q); D['zz'].scale = (1, 1, max(.01, q * (1 + .12 * math.sin(T * 17)))); D['za'].scale = (1, 1, max(.02, plopp(t, .26, .2))); D['za'].location = (0, .5, .35 * q); D['wirbel'] and None; ges(D, (-3, -9, 4), (0, -4, .5), 520); fuell(D, (2.5, -2.5, 2.2), 160, (1, .6, .3)); fk(t, 1.1, ((.5, -9.6, 3.6), (0, -4.1, .5)), ((.2, -8.3, 2.9), (0, -4.1, .6)), 50, -.06, None, None, .8, 2, .05)
@shot('m', 'S02', 'V')
def s02(D, t, T):
    licht_nacht(D); [zeig(F.w, False) for F in D['V']]; zeig(D['V'][1].w, True); steh(D['V'][1], 0, -4, 0, T, 0, 'angst' if t > .5 else 'traurig', (0, .5), kopf=(.08, 0, .04), aL=(1.25, -.35), aR=(1.25, -.35)); wx = D['wirbel']; zeig(wx.w, True); wx.pose(lambda i, r: ((.05, -6.35, 2.75 + .03 * math.sin(T * 11)) if i == 0 else (0, 0, -50), (-.55, 0, .04), 1.25 if i == 0 else 0)); ges(D, (-3.5, -10, 6), (0, -4, 4), 900); fk(t, 1.2, ((.9, -10.6, 3.8), (0, -4, 3.6)), ((.5, -9.6, 3.9), (0, -4, 3.7)), 44, .03, None, None, .5)
@shot('m', Z('S02~knocks') - .12, 'schmied', 'muster', 'br_')
def s02b(D, t, T):
    licht_nacht(D, .40); hb = [.12, .42, .72]; h = max([math.exp(-9 * abs(t - z)) for z in hb]); D['muster'].location = (0, 6, 0); D['muster'].rotation_euler = (0, 0, 0); eisn(D, -.9, 1.5, PI - .1, T, dict(oberarmR=(-1.75 - .1 * h, -.10, 0), unterarmR=(-.45 + .55 * h, 0, 0), oberarmL=(-1.7, .35, 0), unterarmL=(-.3, 0, 0), brust=(.16 + .10 * h, 0, 0), kopf=(.10, 0, -.55)), 1.15); D['br'].pose((0, 5.0, 3.4), t - .72, .22, .25); glut(D, (0, 4.6, 5.0), 500 + 500 * h, (1, .45, .12)); ges(D, (8, -4, 8), (0, 2, 5), 1500, (.55, .62, 1.0)); fk(t, 1.35, ((6.6, -9.6, 1.4), (-.6, 4.0, 4.2)), ((5.8, -8.4, 1.5), (-.6, 4.0, 4.4)), 58, .05, None, None, .7, 0, .10 * h + .01, 0)
@shot('m', 'S03', 'knirps', 'V')
def s03(D, t, T):
    [zeig(F.w, False) for F in D['V']]; F = D['V'][3]; zeig(F.w, True); q = math.sin(T * 15); lauf(F, 0, -4, .5, T, 15, .45, 'schrei', arme=(2.2 + .3 * q, 2.2 - .3 * q), saat=1); knp(D, 1.55, -5.2, -1.0 + .1 * q, T, dict(oberarmL=(-1.5, -.1, 0), oberarmR=(-1.5, .1, 0), kiefer=(.45 + .3 * q, 0, 0), kopf=(-.10 + .10 * q, 0, .12 * q)), z=.12 + .1 * abs(q)); ges(D, (4, -11, 4), (.6, -4, 2), 1100); fk(t, dauer('S03', 'S04'), ((1.6, -14.4, 1.3), (.6, -4, 2.9)), ((1.5, -12.8, 1.1), (.8, -4, 2.5)), 46, .06, None, None, .9, 0, .04, 0)
@shot('m', 'S04', 'fresser', 'muster', 'br_', 'V')
def s04(D, t, T):
    a = Z('S04~swallows') - Z('S04'); d = dauer('S04', 'S05'); q = ein(t, .15, a + .15); u = ein(t, a + .45, a + 1.05); M = D['fresser']; M.pose(0, 6, 0, 0, 0, misch(GIER, dict(kiefer=(1.05 - .95 * u + (.12 * math.sin(T * 16) if u > .9 else 0), 0, 0), brust=(.55 - .50 * q, 0, 0), bauch=(.35 - .35 * q, 0, 0), oberarmL=(-1.0 - .85 * q, -.12, 0), oberarmR=(-1.0 - .85 * q, .12, 0), unterarmL=(-.7 - .8 * q, 0, 0), unterarmR=(-.7 - .8 * q, 0, 0)), 1)); m = mon(M, 'kopf', (0, -1.9, 8.55)); H = D['muster']; g = lerp(.74, .16, u); p0 = Vector((0, -1.0, 0)); p = p0.lerp(m + Vector((0, .6 + 1.2 * u, -4.2 * g)), q); H.location = p; H.scale = (g,) * 3; H.rotation_euler = (.18 * math.sin(T * 9) * q, .14 * math.sin(T * 7) * q, 0); zeig(H, u < .97)
    [zeig(F.w, False) for F in D['V'][2:]]; lauf(D['V'][0], -4.2, -5 - 3.0 * t, .1, T, 13, .8, 'schrei', arme=(2.4, 2.2)); lauf(D['V'][1], 4.4, -4 - 3.2 * t, -.1, T + .2, 13, .8, 'angst', saat=2); D['br'].pose((0, 0, 5 + 5 * q), t - .30, .8, .7); ges(D, (-8, -14, 8), (0, 4, 11), 6500); fk(t, d, ((1.2, -19.5, 1.2), (0, 0, 7.4)), ((.8, -17.6, 1.3), (0, 0, 9.8)), 66, -.05, None, None, 1, 0, .10 if u > 0 else .04, 0)
@shot('m', 'S05', 'V', 'baecker', 'schmied', 'witwe_', 'alt1', 'kind')
def s05(D, t, T):
    v = 7.0 * t
    for i, (F, x, y) in enumerate(zip(D['V'] + [D['alt1'], D['kind']], (-3.4, 2.9, -.9, 4.9, -5.3, 1.1), (0, -1.4, 1.8, 2.6, 3.0, -2.6))): lauf(F, x, y + 2 - v, .05 * (i - 2), T + i * .31, 13, .9, ('schrei', 'angst', 'schock', 'schrei', 'angst', 'schrei')[i], arme=((-.8, .8) if i % 2 else (2.3, 2.1)), saat=i)
    geh(D['baecker'], -4.0, 9 - v, .1, T, 8, .5, GIER); geh(D['schmied'], 4.4, 10 - v, -.1, T + .4, 8, .5, GIER); heil_(D['baecker'], 1.25); heil_(D['schmied'], 1.3); D['witwe'].pose(.3, 14 - v, 0, T * 1.3, 1.0, 2.2); D['witwe'].w.scale = (1.05,) * 3; ges(D, (-6, -18 - v * .6, 8), (0, 0, 4), 3800); fk(t, dauer('S05', 'S06'), ((.4, -13.4, 1.0), (0, 0, 4.0)), ((.3, -26.0, 1.1), (0, -10, 4.2)), 64, .05, None, None, 1.1, 0, .05, 0)
@shot('m', 'S06', 'nela', 'V', 'muenze')
def s06(D, t, T):
    steh(D['nela'], 0, -3, 0, T, 0, 'ernst', (0, 0), blinz=False, kopf=(-.02, 0, .05), aR=(1.55, -.20)); halte(D, D['nela'], 'muenze', -1, (.25, -.30, -1.55), (0, 0, T * 3), .8)
    for i, F in enumerate(D['V']): lauf(F, (-3.6, 3.4, -5.0, 4.8)[i], (3, 5, 8, 9)[i] - 9 * t, 0, T + i * .3, 13, .9, ('schrei', 'angst', 'schock', 'schrei')[i], saat=i)
    ges(D, (-3, -9, 5), (0, -3, 4), 950); fk(t, dauer('S06', 'S07'), ((.3, -9.6, 3.6), (0, -3, 3.7)), ((.1, -7.7, 3.7), (0, -3, 3.85)), 48, .03, None, None, .5, 2)
@shot('m', 'S07', 'nela', 'muenze', 'zahl1')
def s07(D, t, T):
    a = Z('S07~coin') - Z('S07'); steh(D['nela'], 0, -3, 0, T, 0, 'laecheln', (.1, .2), kopf=(-.05, 0, -.05), aR=(1.9, -.15)); h = hand_ort(D['nela'], -1, (.2, -.2, -1.6)); f = klemm(t / .85); D['muenze'].location = Vector(h) + Vector((-.15 * f, -.6, 2.6 * 4 * f * (1 - f) * .6)); D['muenze'].rotation_euler = (T * 13, 0, .3); D['muenze'].scale = (.95,) * 3; zahl(D, '1', (.95, -2.8, 6.0), .8 * plopp(t, .05, .25)); ges(D, (-3, -9, 5), (0, -3, 4), 900); fuell(D, (.4, -6.0, 3.2), 120, (1, .75, .3)); fk(t, dauer('S07', 'S08'), ((-.4, -11.2, 3.5), (-.2, -3.4, 4.2)), ((-.3, -10.2, 3.6), (-.1, -3.4, 4.3)), 48, -.03, None, None, .5)
@shot('m', 'S08', 'nela', 'baecker', 'alt1', 'muenze', 'zahl1')
def s08(D, t, T):
    q = ein(t, .1, .5); steh(D['nela'], -1.9, -4, HP * .72, T, 0, 'ernst', (0, 0), aR=(1.45 * q, 0)); steh(D['alt1'], 1.7, -4, -HP * .72, T, 1, 'schock', (0, .2), aL=(1.35 * q, .1)); halte(D, D['nela'], 'muenze', -1, (0, -.3, -1.6), (0, 0, T * 2), .75); brot(D, .4, 2.2, 0, T); zahl(D, '1', (0, .2, 10.3), 1.2 * plopp(t, .1, .25)); ges(D, (-5, -12, 7), (0, 0, 5), 2300); fk(t, dauer('S08', 'S09'), ((.7, -16.4, 2.2), (0, -1, 5.6)), ((.4, -15.4, 2.3), (0, -1, 5.8)), 56, .03, None, None, .5)
@shot('m', 'S09', 'nela', 'schmied', 'V', 'muenze', 'zahl2')
def s09(D, t, T):
    [zeig(F.w, False) for F in D['V']]; F = D['V'][3]; zeig(F.w, True); q = ein(t, .05, .4); steh(D['nela'], 2.0, -4, -HP * .72, T, 0, 'ernst', aL=(1.45 * q, 0)); steh(F, -1.9, -4, HP * .72, T, 1, 'schock', aR=(1.35 * q, .1)); halte(D, D['nela'], 'muenze', 1, (0, -.3, -1.6), (0, 0, T * 2), .75); eisn(D, -.3, 2.4, .1, T); glut(D, (0, 0, 3), 260, (1, .5, .15)); zahl(D, '2', (.1, .4, 11.2), 1.2 * plopp(t, .05, .25)); ges(D, (5, -12, 7), (0, 0, 5), 2400); fk(t, dauer('S09', 'S10'), ((-.7, -16.8, 2.0), (0, -1, 5.9)), ((-.4, -15.8, 2.1), (0, -1, 6.1)), 58, -.03, None, None, .5)
@shot('m', 'S10', 'witwe_', 'alt0', 'zahl3')
def s10(D, t, T):
    d = dauer('S10', 'S11'); q = klemm(t / d); D['witwe'].pose(.6, lerp(3.5, -3.5, q), 0, T * 1.1, .9, 1.6, .12); D['witwe'].w.scale = (.95,) * 3; steh(D['alt0'], -2.5, -7.0, -.35, T, 0, 'angst', (.4, .4), kopf=(-.15, .2, 0), aL=(1.5, -.3), aR=(1.5, -.3)); zahl(D, '3', (1.9, -5, 7.6), 1.0 * plopp(t, .05, .25)); ges(D, (-5, -13, 5), (0, 0, 5), 2900); fk(t, d, ((1.2, -16.4, 1.0), (-.1, -2, 4.7)), ((.8, -15.4, 1.0), (-.1, -2, 5.2)), 60, .06, None, None, .8)
@shot('m', 'S11', 'V', 'alt0', 'alt1')
def s11(D, t, T):
    for i, (F, x, y) in enumerate(zip(D['V'] + [D['alt1']], (-3.0, 0, 3.0, -1.7, 1.8), (-3, -4.2, -3.2, -.8, -.6))): q = abs(math.sin(T * 9 + i)); steh(F, x, y, (.2, 0, -.2, .1, -.1)[i], T, i, 'falsch' if i % 2 else 'laecheln', kopf=(-.24 - .10 * q, 0, .10 * math.sin(T * 5 + i)), aR=(1.9, -.1) if i == 1 else (.9, -.35), aL=(.9, -.35), rumpf=(-.08 - .05 * q, 0, 0))
    zeig(D['alt0'].w, False); ges(D, (-4, -11, 6), (0, -2, 4), 1700); fk(t, dauer('S11', 'S12'), ((.6, -15.4, 3.2), (0, -2, 4.0)), ((.3, -13.8, 3.3), (0, -2, 4.0)), 56, .05, None, None, .8)
@shot('m', 'S12', 'V', 'nela')
def s12(D, t, T):
    [zeig(F.w, False) for F in D['V'][1:]]; F = D['V'][0]; a = Z('S12~funeral') - Z('S12'); steh(F, .95, -3.6, -.25, T, 0, 'redet' if math.sin(T * 15) > 0 else 'falsch', (-.5, 0), aR=(1.55, -.45), kopf=(-.06, 0, .08 * math.sin(T * 7))); steh(D['nela'], -1.9, -.6, .45, T, 1, 'kalt', (.4, 0), kopf=(.05, 0, 0)); ges(D, (3.5, -10, 5), (1, -3, 4), 1100); fk(t, dauer('S12', 'S13'), ((.5, -11.6, 3.6), (.1, -3, 4.0)), ((.4, -10.4, 3.7), (.05, -3, 4.0)), 52, -.04, None, None, .6)
# ------------------------------------------------ Der Keller
@shot('k', 'S13', 'nela', 'tisch', 'lampe', 'buch_', 'augen_', 'finster', 'zahl312')
def s13(D, t, T):
    d = dauer('S13', 'S14'); a = Z('S13~three') - Z('S13'); D['tisch'].location = (0, -3.6, 0); D['lampe'].location = (1.7, -3.4, 2.45); D['ll'].data.energy = 330; steh(D['nela'], 0, -1.4, 0, T, 0, 'neutral', (0, -.6), kopf=(.18, 0, 0), aL=(.75, -.15), aR=(.75, -.15)); D['buch'].pose((-.3, -3.9, 2.75), (-.95, 0, 0), 1, .8); D['augen'].auf(.10 + 1.0 * ein(t, .2, a + .3), T); zahl(D, '312', (0, -1.2, 8.3), 1.25 * plopp(t, a, .3)); ges(D, (-3, -10, 5), (0, -2, 4), 420); D['blau'].data.energy = 300; fk(t, d, ((.4, -12.6, 4.0), (0, 0, 5.0)), ((.2, -15.6, 4.3), (0, 0, 5.6)), 58, .02, None, None, .5)
@shot('k', 'S14', 'nela', 'stroh', 'baecker', 'schmied', 'fresser', 'finster')
def s14(D, t, T):
    d = dauer('S14', 'S15'); q = ein(t, 0, d); D['stroh'].location = (0, -4.0, 0); hocke(D['nela'], 0, -3.8, 0, 1.0, 'angst', kopf=(-.10, 0, 0), aL=(1.2, -.35), aR=(1.2, -.35), blick=(0, .5)); B = misch(BEUGEN, dict(kiefer=(.75 + .08 * math.sin(T * 5), 0, 0), kopf=(-.22, 0, 0), brust=(.55, 0, 0)), 1); D['fresser'].pose(0, 3.6 - 1.2 * q, 0, 0, 0, B); D['baecker'].pose(-4.8 + .6 * q, -.4, 0, .85, 0, B); D['schmied'].pose(4.8 - .6 * q, -.2, 0, -.85, 0, B); D['blau'].data.energy = 1500; glut(D, (0, .4, 4.6), 260, (1, .55, .2)); ges(D, (-1, -13, 7), (0, 0, 5), 1500, (.8, .74, 1)); fk(t, d, ((.6, -14.6, 1.3), (0, -1, 4.6)), ((.4, -12.8, 1.4), (0, -1, 4.9)), 58, .05, None, None, .7)
@shot('k', 'S15', 'nela', 'stroh', 'fresser', 'finster')
def s15(D, t, T):
    d = dauer('S15', 'S16'); a = Z('S15~asked') - Z('S15') if t < 0 else 1.6; q = ein(t, .2, 1.0); D['stroh'].location = (0, -4.0, 0); hocke(D['nela'], 0, -3.8, .35, 1.0, 'ernst' if q > .5 else 'angst', kopf=(-.22 * q, .15, 0), aL=(1.2 - .9 * q, -.35 + .4 * q), aR=(1.2 - .7 * q, -.35 + .4 * q), blick=(.3, .6)); D['fresser'].pose(3.2, 2.0, 0, -.55, 0, misch(BEUGEN, dict(kiefer=(.75 - .62 * q, 0, 0), brust=(.60, 0, 0), kopf=(-.10, 0, .15)), 1)); D['blau'].data.energy = 1200; ges(D, (-3.5, -9, 4), (0, -3.8, 2.4), 560); fk(t, d, ((-1.7, -9.2, 2.5), (.35, -3.4, 2.9)), ((-1.2, -8.0, 2.4), (.35, -3.4, 2.9)), 54, -.03, None, None, .4)
@shot('k', 'S16', 'nela', 'knirps', 'stroh', 'finster')
def s16(D, t, T):
    d = dauer('S16', 'S17'); z = .03 * math.sin(T * 44); D['stroh'].location = (0, -4.0, 0); hocke(D['nela'], -1.25, -3.7, .95, 1.0, 'redet2' if t < .75 else 'laecheln', kopf=(.08, .10, 0), aR=(1.05, .2), aL=(.9, -.1), blick=(.3, -.2)); knp(D, 1.25, -4.4, -.55, T, dict(oberarmL=(-.7, .35, 0), oberarmR=(-.7, -.35, 0), kopf=(-.12, 0, z * 2)), z=0, gr=.36); D['knirps'].w.location.x += z; D['blau'].data.energy = 900; ges(D, (-1.5, -10, 5), (0, -4, 2), 700); fk(t, d, ((.5, -12.8, 2.3), (0, -4, 2.25)), ((.4, -11.2, 2.2), (.05, -4, 2.15)), 46, .02, None, None, .3)
# ------------------------------------------------ Der Verleiher
@shot('m', 'S17', 'verl', 'heer')
def s17(D, t, T):
    d = dauer('S17', 'S18'); q = klemm(t / d); D['heer'].rotation_euler = (0, 0, PI); D['heer'].location = (0, -11.0 + 1.0 * -t * 2.0, 0); lauf(D['verl'], 0, 1.6 - 2.0 * t, 0, T, 5.2, .42, 'kalt', kopf=(.05, 0, 0)); ges(D, (-5, -12, 5), (0, 0, 5), 2300); glut(D, (4, -4, 2), 240, (1, .6, .2)); fk(t, d, ((1.0, -8.8, 1.0), (0, 1, 4.3)), ((.7, -11.6, 1.0), (0, -1, 4.2)), 60, .05, None, None, .8)
@shot('m', 'S18', 'verl', 'heer')
def s18(D, t, T): D['heer'].rotation_euler = (0, 0, PI); D['heer'].location = (0, -14, 0); steh(D['verl'], 0, -3, 0, T, 0, 'kalt'); ges(D, (0, -18, 16), (0, 8, 2), 9000); fk(t, dauer('S18', 'S19'), ((3.5, -20, 15.5), (0, 8, 1.5)), ((2.6, -18, 13.0), (0, 8, 2)), 58, .04, None, None, .5)
@shot('m', 'S19', 'nela', 'buch_')
def s19(D, t, T): steh(D['nela'], 0, 2, 0, T, 0, 'ernst', kopf=(.03, 0, 0), aL=(.55, .1)); h = hand_ort(D['nela'], 1, (-.1, -.35, -1.0)); D['buch'].pose(h, (0, .25, .2), 0, .62); fuell(D, (0, 6, 7), 900, (.7, .7, 1)); ges(D, (-2, -6, 5), (0, 2, 3.5), 750); fk(t, dauer('S19', 'S20'), ((.2, -13, 1.4), (0, 4, 4.6)), ((.1, -11.8, 1.4), (0, 4, 4.6)), 50, 0, None, None, .3)
@shot('m', 'S20', 'verl', 'heer')
def s20(D, t, T): D['heer'].rotation_euler = (0, 0, PI); D['heer'].location = (0, -12, 0); a = klemm(t / .3); steh(D['verl'], 0, -3, 0, T, 0, 'redet' if math.sin(T * 14) > -.1 and t < 1.2 else 'falsch', (0, -.1), kopf=(-.10, .05 * math.sin(T * 3), .06), aL=(.9 * a, .55 * a), aR=(.9 * a, .55 * a)); ges(D, (-3.5, -9, 5), (0, -3, 4.6), 950); fk(t, dauer('S20', 'S21'), ((.5, -10.2, 3.5), (0, -3, 4.4)), ((.3, -8.6, 3.7), (0, -3, 4.6)), 50, -.04, None, None, .5)
@shot('m', 'S21', 'nela', 'buch_')
def s21(D, t, T):
    q = ein(t, .15, .75); steh(D['nela'], 0, 2, 0, T, 0, 'ernst', (0, -.5 + .5 * q), kopf=(.10 - .12 * q, 0, 0), aL=(1.25, -.32), aR=(1.25, -.32)); D['buch'].pose((0, -.2, 3.05), (-.75, 0, 0), q, .82); licht_nacht(D, lerp(1, .55, q)); glut(D, (0, -.9, 3.5), 170 * q, (1, .72, .25)); ges(D, (-3, -5, 5), (0, 2, 3.8), 520); fk(t, dauer('S21', 'S22'), ((.6, -5.4, 4.0), (0, 2, 3.4)), ((.4, -4.4, 4.1), (0, 2, 3.5)), 50, .03, None, None, .3)
@shot('m', 'S22', 'nela', 'buch_', 'schar', 'finster', 'augen_')
def s22(D, t, T):
    d = dauer('S22', 'S23'); licht_nacht(D, .32); zeig(D['nord'], False); steh(D['nela'], 0, -1.5, 0, T, 0, 'kalt', kopf=(.04, 0, 0), aL=(1.25, -.32), aR=(1.25, -.32), blinz=False); D['buch'].pose((0, -3.7, 2.95), (-.75, 0, 0), 1, .82); a = ein(t, .5, 2.6); D['augen'].auf(1.05 * a, T); glut(D, (0, -4.2, 3.4), 150, (1, .72, .25))
    D['schar'].location = (0, lerp(9.0, 3.5, ein(t, 1.4, d)), 0); fuell(D, (0, 3, 13), 4200 * ein(t, 1.4, 2.8), (.52, .46, 1)); ges(D, (-3, -9, 5), (0, -1.5, 3.8), 480); fk(t, d, ((.3, -9.4, 2.4), (0, 2, 4.6)), ((.1, -18.5, 2.0), (0, 4, 7.6)), 60, .02, None, None, .4)
@shot('m', 'S23', 'heer2', 'schw_')
def s23(D, t, T):
    D['heer2'].rotation_euler = (0, 0, PI); D['heer2'].location = (0, -14, 0)
    for i, o in enumerate(D['schwerter']): x = (i - 4) * 2.55 + 1.1; z0 = .10 + .11 * (i * 5 % 9) / 9; f = max(0, t - z0); z = 3.0 - 9.5 * f * f; q = klemm(f / .55); b = .35 * abs(math.sin((f - .56) * 11)) * math.exp(-5 * (f - .56)) if f > .56 else 0; o.location = (x, -2.2 - .5 * q, max(.12, z) + b); o.rotation_euler = (lerp(.1, HP * .97, q), .3 * math.sin(i) * q, i * .9 * q)
    ges(D, (-5, -12, 5), (0, 0, 3), 2600); fk(t, dauer('S23', 'S24'), ((.8, -12.6, .9), (0, 0, 3.7)), ((.4, -11.4, .8), (0, 0, 3.0)), 60, .07, None, None, .7, 0, .03, 0)
@shot('m', 'S24', 'riss2_', 'nela', 'verl', 'br_', 'heer2')
def s24(D, t, T):
    a = Z('S24~ground') - Z('S24') - .10; q = ein(t, a, a + .8); licht_nacht(D, .5); D['heer2'].rotation_euler = (0, 0, 0); D['heer2'].location = (0, 0, 0); D['heer2'].location = (0, -4, 0); D['heer2'].rotation_euler = (0, 0, 0); steh(D['nela'], 0, 6.5, 0, T, 0, 'schock', aL=(.6, .5), aR=(.6, .5)); steh(D['verl'], 0, -9, PI, T, 1, 'schock', aL=(.7, .5), aR=(.7, .5)); D['riss2'].pose((0, -1.5), q); D['br'].pose((0, -1.5, 0), t - a, .9, .7); glut(D, (0, -1.5, 2.2), 5200 * q, (1, .62, .16)); ges(D, (6, -4, 16), (0, 0, 0), 2600, (.6, .62, 1)); fk(t, dauer('S24', 'S25'), ((7.8, -17.5, 13.5), (0, -1.6, 1.0)), ((6.8, -16.5, 15.0), (0, -1.6, 1.0)), 60, .06, None, None, 1, 0, .22 * q, 0)
@shot('m', 'S25', 'nela', 'knirps', 'baecker', 'schmied', 'fresser', 'witwe_')
def s25(D, t, T):
    q = plopp(t, .25, .35); z = .05 * math.sin(T * 40); licht_nacht(D, .7); B = lambda s: misch(KAUERN_, dict(kopf=(-.35, 0, s * .3), oberarmL=(-2.2, .25, 0), oberarmR=(-2.2, -.25, 0), kiefer=(.30, 0, 0)), 1); D['baecker'].pose(-3.6 - 3 * (1 - q) + z, 2.4, -2.0 * .62, .25, 0, B(1)); D['schmied'].pose(3.6 + 3 * (1 - q) - z, 2.6, -2.0 * .66, -.25, 0, B(-1)); heil_(D['baecker'], .85); heil_(D['schmied'], .88); D['fresser'].pose(0 + z, 7.5, -2.0 * 1.6, 0, 0, B(0)); D['witwe'].pose(-7.4 - z, 6, .5, T * 1.5, .3, -1.2); knp(D, 1.75 + z, -1.4, .1, T, dict(oberarmL=(-.8, .3, 0), oberarmR=(-.8, -.3, 0)), gr=.34); steh(D['nela'], 0, -2.0, 0, T, 0, 'ernst' if t < 1.0 else 'schock', (0 if t < .9 else .6, 0), kopf=(0, 0 if t < .9 else .28, 0)); glut(D, (0, -7, .6), 700, (1, .6, .16)); ges(D, (-3, -12, 6), (0, 0, 4), 1900); fk(t, dauer('S25', 'S26'), ((.6, -14.2, 1.9), (0, 0, 4.2)), ((.3, -12.6, 2.0), (0, 0, 4.3)), 56, .03, None, None, .7, 0, .05, 0)
@shot('m', 'S26', 'nela', 'knirps')
def s26(D, t, T):
    a = Z('S26~pulled') - Z('S26'); zug = max(0, math.sin((t - a) * 9)) * (a < t < a + 1.0); licht_nacht(D, .7); steh(D['nela'], -.6, -3, .10 + .30 * ein(t, a, a + .5), T, 0, 'neutral', (.7, -.8), kopf=(.22 * ein(t, a, a + .4), .32 * ein(t, a, a + .4), .06), aL=(.10 + .16 * zug, .20 + .10 * zug)); w = Z('S26~whispered') - Z('S26'); knp(D, 1.45, -3.1, -.65, T, dict(oberarmL=(-.3, -.3, 0), oberarmR=(-1.75 + .25 * zug, .1, 0), unterarmR=(-.3, 0, 0), kiefer=kiefer(t, w - .1, w + .6, .3), kopf=(-.20, 0, -.10)), gr=.40); glut(D, (3, -7, .8), 300, (1, .6, .16)); ges(D, (-2.5, -9, 4), (.4, -3, 2.8), 800); fk(t, dauer('S26', 'S27'), ((1.2, -12.0, 2.5), (.35, -3, 3.0)), ((1.1, -10.4, 2.4), (.45, -3, 2.9)), 48, -.03, None, None, .3)
@shot('m', 'S27', 'verl', 'riss2_')
def s27(D, t, T): licht_nacht(D, .55); steh(D['verl'], 0, -3, 0, T, 0, 'schock', (0, -.5), kopf=(.12, 0, 0), blinz=False, aL=(.4, .3), aR=(.4, .3)); D['riss2'].pose((0, -5.5), .6 + .3 * klemm(t)); glut(D, (0, -5.6, 1.4), 900, (1, .62, .16)); ges(D, (-3.5, -9, 2), (0, -3, 4.6), 520); fk(t, dauer('S27', 'S28'), ((-.5, -9.4, 2.6), (0, -3, 4.3)), ((-.3, -8.0, 2.9), (0, -3, 4.6)), 50, .06, None, None, .7, 0, .05, 0)
@shot('m', 'S28', 'nela', 'muenze')
def s28(D, t, T): licht_nacht(D, .6); steh(D['nela'], 0, -3, 0, T, 0, 'angst', (0, -.6), kopf=(.15, 0, 0), aR=(1.35, -.55), aL=(.1, .1)); halte(D, D['nela'], 'muenze', -1, (.2, -.75, -1.60), (0, 0, .25 * math.sin(T * 4)), 1.0); glut(D, (0, -7, .8), 420, (1, .6, .16)); ges(D, (-3, -9, 5), (0, -3, 4), 620); fk(t, 1.6, ((-.4, -11.0, 3.6), (-.75, -3.6, 3.6)), ((-.6, -9.4, 3.6), (-.75, -3.6, 3.6)), 50, 0, None, None, .5, 0, .03, 0)
@shot('m', Z('S28.ende') + .15, 'bodenauge', 'riss2_', 'verl', 'heer2', 'br_')
def s28b(D, t, T):
    q = plopp(t, .30, .28); licht_nacht(D, .42); D['heer2'].location = (0, -4, 0); [zeig(o, o.matrix_world.translation.y < -24 or abs(o.location.x) > 8) for o in D['heer2'].children]; D['riss2'].pose((0, 0), 1.0); D['bodenauge'].location = (0, 0, .1); D['bodenauge'].scale = (1.25, max(.03, 1.25 * q), 1); D['bodenauge'].rotation_euler = (0, 0, .15); steh(D['verl'], 0, 9.5, 0, T, 0, 'schrei', (0, -.6), kopf=(.2, 0, 0), aL=(1.2, .6), aR=(1.2, .6)); D['br'].pose((0, 0, 0), t - .3, 1.0, .5); glut(D, (0, 0, 3.0), 1500 + 5200 * q, (1, .66, .18)); ges(D, (0, -4, 14), (0, 9, 3), 2200); fk(t, 2.0, ((0, -12.5, 14.0), (0, 1.0, .5)), ((0, -8.5, 18.5), (0, 1.2, .5)), 58, .05, None, None, 1.0, 0, .16, 0)
start(2.0)
