"""They Got Pens. I Got an ERASER (570), Teil 2."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.tintenwelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
from filme.tinte1h import gum, feder, hell
def weich(P, n=6):
    P = [np.array(p, float) for p in P]; Q = [P[0]] + P + [P[-1]]; A = []
    for i in range(1, len(Q) - 2): A += [tuple(.5 * (2 * Q[i] + (Q[i + 1] - Q[i - 1]) * u + (2 * Q[i - 1] - 5 * Q[i] + 4 * Q[i + 1] - Q[i + 2]) * u * u + (3 * Q[i] - Q[i - 1] - 3 * Q[i + 1] + Q[i + 2]) * u ** 3)) for u in np.linspace(0, 1, n, endpoint=False)]
    return A + [tuple(P[-1])]
LEIN = weich([(-6.7, -2.4, .22), (-3.6, -3.0, .22), (-.8, -.6, .22), (2.6, 1.0, .22), (3.6, 4.4, .22), (1.2, 7.6, .22), (2.2, 11.5, .22), (4.6, 14.5, .22), (5, 18, 2.2)])
def beben(t, d, st): return dict(st=0, wucht=st)
def alle(D, x=0): return D['V'] + [D['alt0'], D['alt1'], D['kind']]
def steigen(D, t, ab=0.0, takt=.10):
    for q in D['H']: a = plopp(t, ab + takt * (7 - q['k']) if 0 else ab + takt * q['k'], .5); q.location.z = -13 * (1 - min(1, a)) + .35 * max(0, a - 1); zeig(q, a > .01)
def weissboden(D): D['leere'].location = (0, 0, -.02)
# ------------------------------------------------ Unter der Farbe
@shot('h', 0.0, 'tam', 'strasse', 'alt0', 'kind', 'gummi', 'kr_')
def s01(D, t, T):
    hell(D, .62); v = ein(t, .55, 1.25); D['gummi'].scale = (13,) * 3; D['gummi'].location = (lerp(24, -13, ein(t, -.35, 1.2)), 46, 33 + 3 * math.sin(T * 9)); D['gummi'].rotation_euler = (.2, .25, .2); D['kr'].pose((lerp(18, -8, ein(t, -.2, 1.2)), 30, 26), (t * .9 + .15) % 1.4, 6.0, 0); D['tam'].pose(1.0, 66 - 9 * v - 1.5 * t, z=-34 - 4.5 * v - 1.2 * t, dreh=0, rumpf=(.30, 0, 0), kopf=(.06, 0, .06 * math.sin(T * 2)), aL=(1.0, .5), aR=(1.9 + .25 * math.sin(T * 6), .4)); D['tam'].gesichtsbild('schock', (0, -.7)); D['tam'].w.scale = (15.0,) * 3; [steh(D[k], x, y, PI + dr, T, i, 'angst', kopf=(-.45, 0, 0), aL=(.3 + 2.2 * v, .15), aR=(2.0 if i else .3 + 2.2 * v, .2)) for i, (k, x, y, dr) in enumerate((('alt0', -2.4, -8, .2), ('kind', 1.9, -9, -.2)))]; ges(D, (14, 26, 44), (1, 60, 30), 15000, (1, .93, .82)); fk(t, dauer(0 if 0 else 'S01', 'S02') + .1, ((.7, -23, 1.2), (.6, 30, 14.0)), ((.4, -20, 1.4), (.6, 30, 15.2)), 68, .04, None, None, .7, 1.1, .30, 0)
@shot('f', 'S02', 'luke', 'burg', 'leere', 'br_')
def s02(D, t, T):
    a = Z('S02~top') - Z('S02'); d = dauer('S02', 'S03'); ohne_asche(D); hell(D, .75); weissboden(D); D['luke'].location = (0, 0, .06); D['luke'].scale = (1.5,) * 3; D['luke'].rotation_euler = (0, 0, 0); D['laterne5'].data.energy = 260; zeig(D['gast'], False); f = klemm((t - a + .30) / .30); D['burg'].scale = (.20,) * 3; D['burg'].location = (0, -.6, 16 - 14.9 * f * f if f < 1 else 1.1); D['unten'].scale = (1, 1, 1 - .75 * ein(t, a - .02, a + .05)); D['br'].pose((0, -1.5, .6), t - a, .45, 0); fuell(D, (-6, -9, 9), 900, (1, .9, .8)); fk(t, d, ((1.4, -15.5, 4.6), (0, 0, 2.6)), ((1.0, -13.8, 4.2), (0, 0, 3.6)), 52, .03, None, None, .4, a, .30, 0)
@shot('f', 'S03', 'luke', 'leere', 'pf_', 'tam')
def s03(D, t, T):
    a = Z('S04~painted') - Z('S03'); zeig(D['tam'].w, False); ohne_asche(D); hell(D, .5); D['luke'].location = (0, 0, .02); D['luke'].scale = (1, 1, 1); D['unten'].scale = (1, 1, 1); D['laterne5'].data.energy = 420; D['gast'].location = (-1.4, -.16, 1.0); D['gast'].scale = (1, 1, 1 if math.sin(T * 2.2) > -.95 else .97)
    for i, o in enumerate(D['pf']): u = ein(t, a + .06 * i, a + .55 + .06 * i); x, y = ((-2.6, -1.6), (2.4, 2.2), (2.2, -2.0), (-2.4, 2.0), (0, -3.0), (0, 3.2), (-.8, -.4), (.9, .8), (0, .2))[i]; o.location = (x, y, 1.9 + .02 * i); o.scale = (max(.001, 2.7 * u), max(.001, 2.7 * u), 1); zeig(o, u > .01)
    fk(t, dauer('S03', 'S05'), ((-.3, -3.4, 4.8), (-.35, .5, .6)), ((-.1, -2.4, 6.4), (-.1, .4, .6)), 50, -.04, None, None, .3)
@shot('f', 'S05', 'koen', 'burg', 'boden', 'berge')
def s05(D, t, T): steh(D['koen'], 0, 0, 0, T, 0, 'schock' if t < .95 else 'wut', (0, -.5), kopf=(.05, 0, .04 * math.sin(T * 5))); fuell(D, (1.5, -5.5, 1.2), 420, (1, 1, 1)); ges(D, (-3, -7, 7), (0, 0, 5), 700); fk(t, dauer('S05', 'S06'), ((.5, -9.4, 3.6), (0, 0, 4.7)), ((.3, -7.4, 3.9), (0, 0, 5.0)), 50, -.03, None, None, .5)
@shot('f', 'S06', 'koen', 'riesenstift', 'boden', 'berge', 'burg')
def s06(D, t, T): q = ein(t, .1, .7); steh(D['koen'], 0, 0, .1, T, 0, 'schrei' if t > .5 else 'wut', (0, .1), kopf=(-.20 * q, 0, 0), aL=(1.2 + 1.6 * q, .15), aR=(1.2 + 1.6 * q, .15)); D['riesenstift'].location = (0, -1.0 + .4 * q, 1.0 + 4.9 * q); D['riesenstift'].rotation_euler = (0, .5 - .35 * q, T * .5); D['riesenstift'].scale = (1.9,) * 3; glut(D, (0, -4, 10), 1500 * q, (.4, .55, 1)); ges(D, (-4, -8, 3), (0, 0, 5), 1300); fk(t, dauer('S06', 'S07'), ((1.0, -12.0, 1.0), (0, 0, 5.8)), ((.5, -11.0, 1.0), (0, 0, 6.8)), 62, .05, None, None, .7, .7, .12, 0)
# ------------------------------------------------ Das Biest
def szene(D, T, n=2, q=1.0, z=0.0, maul=.5, luecke=None, au='wut_redet', x=5, y=20):
    D['biest'].pose(x, y, z, -.12, T, n, maul); strich(D, LEIN, .17, q, luecke); D['koen'].pose(-5.0, 0, dreh=.45, kopf=(.10, 0, 0), rumpf=(.12, 0, 0), aR=(1.0 + .12 * math.sin(T * 9), -.1), aL=(.6, .2)); D['koen'].gesichtsbild(au, (0, 0)); feder(D, 'stift', D['koen'], -1, (0, -.35, -1.5), (.4, .35, 0), 1.0, 1.5)
B_ = ('koen', 'stift', 'biest_', 'strich', 'boden', 'berge')
@shot('f', 'S07', *B_, 'br_')
def s07(D, t, T): d = dauer('S07', 'S08'); q = ein(t, -.1, .9); u = ein(t, .55, d * .9); szene(D, T, 2 + 2 * u, q, -26 * (1 - u), .25 + .5 * u, None, 'wut_redet'); D['br'].pose((5, 17, .5), t - .7, .8, 0); ges(D, (0, 2, 12), (5, 19, 18), 9000, (.7, .8, 1)); fuell(D, (-8, -7, 6), 900); fk(t, d, ((-3.4, -14.5, 1.6), (-1.6, 8, 6.0)), ((-2.0, -15.0, 1.4), (.2, 14, 11.0)), 66, .04, None, None, 1.0, 1, .10, 0)
@shot('f', 'S08', 'biest_', 'boden', 'berge', 'burg')
def s08(D, t, T): D['biest'].pose(0, 20, 0, 0, T, 2 + 5 * ein(t, 0, .3), .4); ges(D, (-6, 0, 14), (0, 19, 20), 9000, (.7, .8, 1)); fk(t, .8, ((3, -4, 9), (0, 20, 18.5)), ((2, -2, 9), (0, 20, 19)), 58, .05, None, None, .8, .05, .12, 0)
@shot('f', 'S09', 'biest_', 'boden', 'berge', 'burg')
def s09(D, t, T): D['biest'].pose(0, 20, 0, 0, T, 6 + 7 * ein(t, 0, .35), .7); ges(D, (6, 0, 14), (0, 19, 20), 9000, (.7, .8, 1)); fk(t, .8, ((-4, -8, 7), (0, 20, 17.5)), ((-3, -6, 7), (0, 20, 18)), 60, -.06, None, None, .8, .05, .14, 0)
@shot('f', 'S10', 'biest_', 'boden', 'berge', 'tam', 'burg')
def s10(D, t, T): D['biest'].pose(0, 22, 0, 0, T, 12 + 90 * ein(t, 0, .8), .9); steh(D['tam'], 0, -6, PI, T, 0, 'schock', kopf=(-.4, 0, 0)); ges(D, (0, -4, 16), (0, 20, 20), 14000, (.7, .8, 1)); fuell(D, (4, -11, 6), 800); fk(t, dauer('S10', 'S11'), ((1.5, -20, 2.2), (0, 14, 12.5)), ((.8, -24, 2.0), (0, 14, 13)), 66, .03, None, None, .9, .1, .16, 0)
@shot('f', 'S11', 'biest_', 'regen_', 'boden', 'pf_')
def s11(D, t, T):
    a = Z('S11~screamed') - Z('S11'); m = ein(t, a - .25, a + .1); D['biest'].pose(0, 18, -1.5 * m, 0, T * 2.2, 100, .1 + 1.15 * m, {'kopf': (-.18 * m, 0, .10 * math.sin(T * 24) * m)}); D['regen5'].pose((0, 4, 0), T, ein(t, a, a + .3)); D['regen5'].w.location = (0, 0, 9); [(setattr(o, 'location', ((i - 4) * 1.7, -2 + 2.4 * (i % 3), .06)), setattr(o, 'scale', (max(.001, 1.5 * ein(t, .6 + .1 * i, 2.6)),) * 2 + (1,))) for i, o in enumerate(D['pf'])]; ges(D, (-3, 3, 14), (0, 16, 21), 9000, (.75, .85, 1)); fk(t, dauer('S11', 'S12'), ((1.6, -4.0, 14.0), (0, 18, 21.2)), ((.8, -.5, 15.0), (0, 18, 21.0)), 58, .06, None, None, 1.0, a, .30, 0)
def schlinge(D, p, T, a, eng=1.0):
    """Tintenarm wickelt sich um die Figur und führt zum Biest"""
    P = [(p[0] + 2.2 * eng * math.cos(w), p[1] + 1.5 * eng * math.sin(w), p[2] + .7 + 1.7 * i / 15 + .06 * math.sin(T * 5 + i)) for i, w in enumerate(np.linspace(PI * .5, PI * 5.5, 16))]; strich(D, P + [(p[0] + 2.6, p[1] + 1.2, p[2] + 2.6), (p[0] + 1.5, p[1] + 5, p[2] + 6), (p[0] + 3, p[1] + 12, p[2] + 7)], .30, a)
@shot('f', 'S12', 'tam', 'biest_', 'strich', 'halb1', 'halb2', 'gummi', 'kr_', 'boden', 'berge')
def s12(D, t, T):
    a = Z('S12~broke') - Z('S12'); h = 9 * ein(t, .1, .9); D['biest'].pose(0, 19, 0, 0, T, 100, .5); D['tam'].pose(.2 * math.sin(T * 9), 0, z=h, dreh=.1, kopf=(-.05, 0, .2 * math.sin(T * 7)), aL=(1.9, .3), aR=(2.0, .3), bL=.4 * math.sin(T * 10), bR=-.4 * math.sin(T * 10)); D['tam'].gesichtsbild('schrei' if t < a else 'schock', (0, 0)); schlinge(D, (0, 0, h), T, ein(t, 0, .4)); p = (-1.1, -2.6, h + 4.0); f = max(0, t - a); zeig(D['gummi'], t < a); D['gummi'].location = p; D['gummi'].rotation_euler = (.2, .3, .3); D['gummi'].scale = (1.3,) * 3
    for k, v in (('halb1', 1), ('halb2', -1)): zeig(D[k], t >= a); D[k].location = (p[0] + v * (.45 + 1.4 * f), p[1] - .6 * f, p[2] + 2.4 * f - 7 * f * f); D[k].rotation_euler = (3 * f, .3 + v * 5 * f, .3); D[k].scale = (1.3,) * 3
    D['kr'].pose(p, t - a, .4, 0); fuell(D, (-3, -8, h + 6), 1300); ges(D, (4, 6, 15), (0, 18, 20), 5000, (.7, .8, 1)); fk(t, dauer('S12', 'S13'), ((.8, -11.5, h + 1.8), (0, 0, h + 3.4)), ((.5, -10.2, h + 2.6), (0, 0, h + 3.5)), 56, .05, None, None, .8, a, .24, 0)
@shot('f', 'S13', 'tam', 'biest_', 'strich', 'berge', 'boden')
def s13(D, t, T): D['biest'].pose(0, 19, 0, 0, T, 100, .5); D['tam'].pose(0, 0, z=9, dreh=.1, kopf=(.22, .1, .05), aL=(.3, .2), aR=(.3, .2)); D['tam'].gesichtsbild('schock' if t > .25 else 'zu', (-.5, -.6)); schlinge(D, (0, 0, 9), T, 1); fuell(D, (-3, -7, 14), 1100); fk(t, .9, ((.5, -7.8, 13.0), (0, 0, 13.4)), ((.2, -6.4, 13.1), (0, 0, 13.6)), 46, -.03, None, None, .4)
def an_lein(a):
    P = [Vector(p) for p in LEIN]; L = [(P[i + 1] - P[i]).length for i in range(len(P) - 1)]; a *= sum(L)
    for i, l in enumerate(L):
        if a <= l or i == len(L) - 1: return P[i].lerp(P[i + 1], min(1, a / l))
        a -= l
@shot('f', 'S14', *B_)
def s14(D, t, T): d = dauer('S14', 'S15'); szene(D, T, 100, 1, 0, .4); u = ein(t, .15, d); p = an_lein(.93 - .78 * u); q = np.array(p); v = lerp(8.5, 5.5, u); k = ((q[0] + 3.0, q[1] - v, 3.6 - .8 * u), (q[0], q[1], 1.5 - .9 * u + 3.5 * (1 - u) ** 3)); fuell(D, (q[0] - 2, q[1] - 5, 5), 700, (.7, .8, 1)); fk(t, d, k, k, 58, .05, None, None, .5)
@shot('f', 'S15', *B_)
def s15(D, t, T): d = dauer('S15', 'S16'); szene(D, T, 100, 1, 0, .4, None, 'wut'); fuell(D, (-4, -6, 3), 700, (.75, .85, 1)); fk(t, d, ((-3.6, -10.2, 1.0), (-6.0, -2.0, 1.4)), ((-4.0, -10.6, 2.4), (-5.6, -.6, 3.7)), 48, .04, None, None, .5)
@shot('f', 'S16', *B_)
def s16(D, t, T): d = dauer('S16', 'S17'); szene(D, T, 100, 1, 0, .8, None, 'wut_redet' if math.sin(T * 9) > 0 else 'wut'); glut(D, (-3.4, -2.2, 1.6), 260 + 120 * math.sin(T * 11), (.3, .45, 1)); ges(D, (-7, -8, 7), (-5, 0, 4), 1300); fk(t, d, ((-3.6, -13.0, 1.4), (-2.4, 4, 6.2)), ((-3.8, -11.4, 1.4), (-2.6, 4, 6.8)), 62, -.05, None, None, .7)
@shot('f', 'S17', 'tam', 'halb2', 'strich', 'boden', 'berge', 'kr_', 'biest_')
def s17(D, t, T):
    a = Z('S17~wiped') - Z('S17'); w = math.sin(T * 14) * (t > a - .1); D['biest'].pose(6, 26, 0, 0, T, 100, .7); strich(D, [(-7, -1.9, .25), (-3, -1.7, .25), (3, -1.9, .25), (8, -1.6, .25)], .24, 1, (.44, .56) if t > a + .25 else None); D['tam'].pose(0, 1.2, dreh=0, hoch=-1.55, bL=-1.45, bR=-1.45, rumpf=(.36, 0, .06 * w), kopf=(-.10, 0, 0), aR=(1.15, .1 - .3 * w), aL=(.9, .15)); D['tam'].gesichtsbild('ernst', (0, -.5)); D['halb2'].location = (.7 * w, -2.0, .42); D['halb2'].rotation_euler = (.2, 0, .3); D['halb2'].scale = (1.1,) * 3; D['kr'].pose((.6 * w, -2, .2), (T * 1.7) % .6, .25 * (t > a), 0); fuell(D, (3, -5, 1.4), 420 * ein(t, a, a + .3), (1, 1, 1)); ges(D, (-4, -9, 6), (0, 0, 2.5), 1200); fk(t, dauer('S17', 'S18'), ((1.4, -9.4, 2.4), (0, 0, 2.4)), ((.8, -7.4, 1.6), (0, -.4, 1.7)), 52, .03, None, None, .5)
@shot('f', 'S18', 'koen', 'boden', 'berge', 'pf_', 'biest_', 'br_', 'strich', 'burg')
def s18(D, t, T):
    d = dauer('S18', 'S19'); D['biest'].pose(5, 24, 0, -.1, T * 1.5, 100, 1.0); strich(D, LEIN, .17 + .10 * math.sin(T * 20), 1, (.30, .42)); steh(D['koen'], -4.4, 1, .35, T, 0, 'schock', (.3, -.5), aL=(1.4, .5), aR=(1.4, .5), kopf=(.05, 0, .1 * math.sin(T * 10)))
    for i, o in enumerate(D['pf']): u = ein(t, .05 * i, d); x, y = ((2.6, 2.6), (.6, 1.0), (4.0, 0), (1.8, -1.6), (5.0, 3.6), (-.8, -2.2), (3.8, -3.4), (0, 4.5), (6.4, -1.2))[i]; o.location = (x, y, .05 + .004 * i); o.scale = (max(.001, 3.2 * u), max(.001, 2.8 * u), 1)
    D['br'].pose((2.6, 2.2, .5), (T * 1.2) % 1.0, .55, 0); ges(D, (-6, -8, 7), (-4, 0, 4), 1500); fk(t, d, ((.6, -14.5, 3.0), (-1.4, 2, 4.4)), ((.2, -13.6, 3.4), (-1.4, 3, 5.4)), 60, .05, None, None, .8, .05, .14, 0)
# ------------------------------------------------ Alles läuft aus
@shot('f', 'S19', 'burg', 'boden', 'berge', 'regen_')
def s19(D, t, T): u = ein(t, -.05, .85); [(setattr(o, 'scale', (1 + .5 * v, 1 + .5 * v, max(.03, 1 - v))), setattr(o, 'rotation_euler', (0, .10 * v * math.sin(i * 3), 0))) for i, o in enumerate(D['bt']) for v in (klemm(u * 1.5 - .07 * i),)]; D['regen5'].pose((0, 50, 0), T, 2.2); D['regen5'].w.location = (0, 0, 4 + 20 * (1 - u)); ges(D, (0, 20, 30), (0, 78, 14), 30000, (.9, .85, 1)); fk(t, .95, ((6, 12, 3), (0, 76, 18)), ((5, 14, 3), (0, 76, 13)), 58, .04, None, None, .9, .05, .15, 0)
@shot('f', 'S20', 'koen', 'boden', 'berge', 'regen_')
def s20(D, t, T): u = ein(t, .05, .75); steh(D['koen'], 0, 0, 0, T, 0, 'schock', (0, .7), kopf=(-.04, 0, 0)); kr = next(c for c in D['koen'].kopf.children if c.name.startswith('krone_')); kr.scale = (1 + .16 * u, 1 + .16 * u, max(.05, 1 - .95 * u)); kr.location.z = 1.16 - .25 * u; D['regen5'].pose((0, 0, 0), T, .8); D['regen5'].w.location = (0, 0, 2); ges(D, (-3, -7, 7), (0, 0, 5), 1000); fk(t, .9, ((.4, -7.2, 5.0), (0, 0, 5.3)), ((.3, -6.4, 5.0), (0, 0, 5.3)), 48, -.04, None, None, .4)
@shot('f', 'S21', 'biest_', 'boden', 'berge', 'regen_', 'pf_')
def s21(D, t, T): u = ein(t, .1, 1.35); D['biest'].pose(0, 20, -9 * u, 0, T * 2, 100 * (1 - u) + 4, 1.1, {'kopf': (-.3 * u, 0, .2 * math.sin(T * 18))}); D['biest'].w.scale = (2.6 * (1 + .35 * u), 2.6 * (1 + .35 * u), 2.6 * (1 - .62 * u)); [(setattr(o, 'location', ((i - 4) * 3.2, 14 - 2.4 * (i % 3), .06)), setattr(o, 'scale', (max(.001, 6 * ein(t, .1 * i * .5, 1.4)),) * 2 + (1,))) for i, o in enumerate(D['pf'])]; D['regen5'].pose((0, 8, 0), T, 1.6); D['regen5'].w.location = (0, 0, 6); ges(D, (0, 0, 14), (0, 19, 16), 9000, (.75, .85, 1)); fk(t, dauer('S21', 'S22'), ((2, -9, 5), (0, 18, 15)), ((1.4, -8, 5), (0, 18, 9)), 62, .05, None, None, .9, .1, .2, 0)
@shot('f', 'S22', 'tam', 'halb2', 'leere', 'regen_')
def s22(D, t, T): d = dauer('S22', 'S23'); ohne_asche(D); hell(D, .8); D['leere'].location = (0, 0, 0); steh(D['tam'], 0, 0, 0, T, 0, 'neutral' if t < 1.1 else 'schock', (0, .3), kopf=(-.22, 0, 0), aL=(.3, .3), aR=(.3, .3)); zeig(D['halb2'], False); D['regen5'].pose((0, 5, 0), T, lerp(1.6, .2, t / d)); D['regen5'].w.location = (0, 0, 0); fuell(D, (-4, -9, 8), 500, (1, .95, .85)); fk(t, d, ((.8, -12.5, 2.0), (0, 0, 4.0)), ((.4, -10.4, 2.0), (0, 0, 4.3)), 54, .03, None, None, .4)
@shot('h', 'S23', 'strasse', 'tam', 'kr_')
def s23(D, t, T): steigen(D, t, -.05, .13); steh(D['tam'], 0, -10, PI, T, 0, 'neutral', aL=(.5, .4), aR=(.5, .4)); D['kr'].pose((0, 0, .5), t, 1.2, 0); fk(t, dauer('S23', 'S24'), ((1.4, -26, 3.0), (0, 10, 5.4)), ((.8, -23.5, 4.2), (0, 10, 5.4)), 62, .03, None, None, .8, .3, .14, 0)
@shot('h', 'S24', 'strasse', 'kind', 'alt0')
def s24(D, t, T): steh(D['kind'], 4.6 - .6 * ein(t, .2, .8), -4 - 1.6, -HP * .55, T, 0, 'schock' if t < .6 else 'laecheln', (-.4, .3), kopf=(-.05, 0, .1), aR=(1.2, .3)); steh(D['alt0'], 5.4, -2.9, -HP * .6, T, 1, 'zu', kopf=(-.05, 0, 0), aL=(1.8, .2)); ges(D, (-2, -12, 6), (5, -4, 3), 700); fk(t, 1.0, ((-1.6, -14.0, 2.4), (5.0, -3.6, 3.5)), ((-1.2, -13.0, 2.4), (5.0, -3.6, 3.4)), 48, -.04, None, None, .5)
@shot('h', 'S25', 'strasse', 'alt0', 'alt1', 'kind', 'v0', 'v1', 'v2')
def s25(D, t, T):
    a = Z('S25~blinking') - Z('S25'); L = [D['alt1'], D['V'][0], D['kind'], D['V'][1], D['alt0'], D['V'][2]]
    for i, F in enumerate(L): x, y = ((-2.0, -2), (0, .4), (.2, -4.6), (2.1, -1.6), (-3.8, 1.2), (3.9, 1.4))[i]; b = t > a + .12 * i and math.sin(T * 9 + i) < .7; steh(F, x, y, -.06 * x, T, i, ('laecheln' if t > a + .9 else 'neutral') if b else 'zu', (0, .3), kopf=(-.18, 0, .05 * math.sin(T * 2 + i)), aR=(2.35, -.35) if i in (1, 4, 3) else (.15, .12))
    ges(D, (-6, -13, 9), (0, 0, 4), 1500, (1, .9, .7)); fk(t, dauer('S25', 'S26'), ((.8, -14.6, 2.6), (0, 0, 4.0)), ((.4, -12.4, 2.8), (0, 0, 4.2)), 54, .02, None, None, .5)
@shot('h', 'S26', 'strasse', 'tam', 'halb2', 'alt0', 'kind', 'v0', 'v1')
def s26(D, t, T): d = dauer('S26', 'S27'); hell(D, .85); steh(D['alt0'], -3.4, 8, .9, T, 1, 'weint', kopf=(.15, 0, 0), aL=(1.3, .1), aR=(1.3, .1)); steh(D['kind'], -1.9, 8.2, -1.2, T, 2, 'laecheln', kopf=(-.2, 0, 0), aL=(1.6, .1), aR=(1.6, .1)); steh(D['V'][0], 3.0, 9.5, 1.0, T, 3, 'laecheln', aL=(1.3, .1), aR=(1.3, .1)); steh(D['V'][1], 4.8, 9.2, -1.0, T, 4, 'laecheln', aL=(1.3, .1), aR=(1.3, .1)); zeig(D['halb2'], False); steh(D['tam'], .2, -1, 0, T, 0, 'traurig', (0, -.4), kopf=(.14, 0, .06)); ges(D, (-4, -8, 6), (0, -1, 4), 900); fk(t, d, ((.8, -11.4, 2.8), (.2, 0, 4.1)), ((.5, -9.2, 3.2), (.2, 0, 4.2)), 50, -.02, None, None, .4)
@shot('h', 'S27', 'strasse', 'tam', 'halb2')
def s27(D, t, T): hell(D, .85); D['tam'].pose(0, 0, dreh=0, kopf=(.20, 0, .05), aL=(1.35, -.30), aR=(1.35, -.30)); D['tam'].gesichtsbild('traurig' if t < 1.5 else 'ernst', (0, -.6 if t < 1.5 else 0)); D['halb2'].location = (.25, -2.0, 3.25 + .03 * math.sin(T * 3)); D['halb2'].rotation_euler = (.3, 0, .3 + .1 * math.sin(T)); D['halb2'].scale = (1.0,) * 3; ges(D, (-3, -7, 5), (0, -1, 4), 700); fk(t, dauer('S27', 'S28'), ((.5, -8.4, 4.2), (0, -.6, 3.9)), ((.3, -6.8, 4.4), (0, -.6, 4.0)), 46, .03, None, None, .3)
@shot('h', 'S28', 'strasse', 'tam', 'halb2', 'wandg', 'kr_', 'heim')
def s28(D, t, T):
    d = dauer('S28', 'S29'); hell(D, .7); u = ein(t, .3, d + .1) * 7.6; w = math.sin(T * 8)
    for o in D['wb']: g = 1 - klemm((u - o['d']) / .8); o.scale = (max(.001, g),) * 3; zeig(o, g > .02)
    steh(D['tam'], -.9, 25.6, PI - .15, T, 0, 'ernst', aR=(2.1 + .3 * w, .1 + .35 * w), kopf=(-.1, 0, 0)); gum(D, D['tam'], -1, (0, -.3, -1.6), (.2, .2, .2)); D['halb2'].location = D['gummi'].location; D['halb2'].rotation_euler = D['gummi'].rotation_euler; D['halb2'].scale = (1, 1, 1); zeig(D['gummi'], False); D['kr'].pose((.6 * w, 29.2, 4.5), (T * 1.5) % .8, .4, 0); zeig(D['tellerh'], False); D['stube'].data.energy = 700; fk(t, d, ((2.6, 12.6, 3.0), (0, 30, 4.3)), ((2.0, 14.4, 3.2), (0, 30, 4.3)), 54, .03, None, None, .5)
def mutter(D, T, p, au='neutral', bl=(0, -.6), hoch=0.0): D['mama'].pose(1.3, 33.4, z=.3, dreh=.08, kopf=(.22 - .30 * hoch, .05, .04), rumpf=(.14 * (1 - hoch), 0, 0), aR=(.95 + .15 * p, -.12), aL=(.5, .1)); D['mama'].gesichtsbild(au, bl)
def teller(D, q): D['tellerh'].location = (-1.3 if 0 else .15, 31.75, 2.90 + 1.1 * (1 - q)); D['tellerh'].rotation_euler = (.25 * (1 - q), 0, 0); zeig(D['tellerh'], True)
@shot('h', 'S29', 'tam', 'heim', 'mama', 'tellerh', 'strasse')
def s29(D, t, T): hell(D, .45); steh(D['tam'], -2.2, 24.4, PI - .35, T, 0, 'schock', kopf=(-.05, 0, 0)); mutter(D, T, math.sin(T * 2)); teller(D, 0); fuell(D, (-5, 21, 6), 260, (.7, .8, 1)); D['stube'].data.energy = 1100; fk(t, dauer('S29', 'S30'), ((1.8, 14.0, 3.6), (.1, 30, 4.4)), ((1.2, 16.4, 3.8), (.2, 30, 4.4)), 50, -.02, None, None, .3)
@shot('h', 'S30', 'heim', 'mama', 'tellerh')
def s30(D, t, T): a = Z('S30~plate') - Z('S30'); q = ein(t, a - .5, a + .05); h = ein(t, a + .75, a + 1.15); hell(D, .4); mutter(D, T, 1 - 2 * q, 'neutral' if h < .5 else ('schock' if t < a + 1.7 else 'weint'), (0, -.6 * (1 - h)), h); teller(D, q); D['stube'].data.energy = 1000; fuell(D, (.2, 29.2, 5.6), 520, (1, .82, .6)); fk(t, a + 2.3, ((.9, 22.6, 4.6), (.5, 32, 4.2)), ((.8, 26.2, 5.0), (.8, 33, 4.5)), 46, .03, None, None, .3)
start(1.9)
