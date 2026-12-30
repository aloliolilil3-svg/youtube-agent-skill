"""They Got Pens. I Got an ERASER (570), Teil 1."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.tintenwelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
def gum(D, F, v=-1, p=(0, -.35, -1.45), rot=(.3, .2, .4), gr=1.0): halte(D, F, 'gummi', v, p, rot, gr)
def feder(D, was, F, v=-1, p=(0, -.45, -1.35), rot=(.35, .25, 0), gr=1.0, tief=1.4):
    """Feder in der Hand: Hand greift den Schaft, Spitze nach unten"""
    h = Vector(hand_ort(F, v, p)); from mathutils import Euler; o = D[was]; e = Euler(rot); o.rotation_euler = rot; o.location = h - e.to_matrix() @ Vector((0, 0, tief * gr)); o.scale = (gr * (2.2 if was == 'riesenstift' else 1),) * 3; zeig(o, True)
def hell(D, st=1.0): D['sonne'].data.energy *= st; D['kalt'].data.energy *= st
# ------------------------------------------------ Die Regel
@shot('f', 0.0, 'tam', 'gummi', 'berg5_', 'kr_', 'boden', 'berge', 'wn_')
def s01(D, t, T):
    D['berg5_'].location = (4, 38, 0); D['berg5'].weg(.22 + .42 * ein(t, -.1, 1.7)); a = math.sin(T * 9); steh(D['tam'], -.6, -1.0, PI - .5, T, 0, 'ernst', aR=(1.7 + .25 * a, .55 + .45 * a), kopf=(-.20, 0, 0)); gum(D, D['tam'], -1, (0, -.35, -1.6), (0, .3, .2), 1.35); D['kr'].pose((8 - 9 * t, 26, 20 - 7 * t), .25 + t * .7, 3.0, 0); D['wn'].pose(0); ges(D, (6, -9, 7), (-.6, -1, 4), 1700); fuell(D, (-6, 8, 9), 900, (.8, .85, 1)); fk(t, 1.9, ((1.9, -11.4, 1.3), (.9, 10, 9.4)), ((1.6, -10.0, 1.5), (.8, 10, 8.8)), 66, .05, None, None, 1.0, 1, .05)
@shot('k', 'S02', 'koen', 'z0', 'z1', 'karte', 'stift', 'mauer5', 'ber_', 'fluss')
def s02(D, t, T):
    d = dauer('S02', 'S03'); D['ber_'].location = (4.2, 1.2, .95); D['ber'].weg(1 - ein(t, .9, 2.4)); zeig(D['mauer5'], False); zeig(D['fluss'], False); steh(D['z0'], 5.2, 8.6, 0, T, 0, 'neutral', (0, -.6), kopf=(.25, 0, 0), aR=(1.0, -.2)); steh(D['z1'], -5.6, 8.4, .15, T, 1, 'staunt' if 0 else 'laecheln', (0, -.6), kopf=(.25, 0, 0)); steh(D['koen'], 0, 10.2, 0, T, 2, 'kalt', (0, -.4), kopf=(.18, 0, 0)); D['stift'].location = (4.2 + 1.2 * math.sin(T * 5) * (t < 1.4), 1.0 - .5 * math.cos(T * 5), 1.05 + 5.0 * ein(t, .7, 2.0)); D['stift'].rotation_euler = (.3, .3, 0); D['stift'].scale = (1.5,) * 3; ges(D, (-6, -12, 12), (0, 2, 2), 3600); fk(t, d, ((-2.5, -13.5, 13.0), (0, 1.0, .5)), ((2.2, -9.5, 7.2), (2.4, 2.0, 2.4)), 54, .02, None, None, .5)
@shot('k', 'S03', 'karte', 'fluss', 'stift', 'z0')
def s03(D, t, T):
    d = dauer('S03', 'S04'); q = klemm(t / (d * .62)); n = 26 * q; fl = ein(t, d * .42, d * .8)
    for i, o in enumerate(D['fl']): a = klemm(n - i); o.scale = (max(.001, a), max(.001, a * (1 + 2.0 * fl)), max(.001, a * (1 + 1.6 * fl))); o.location.z = 1.05 + .22 * math.sin(T * 8 - i * .8) * a + .5 * fl; zeig(o, a > .01)
    i = min(25, int(n)); o = D['fl'][i]; D['stift'].location = (o.location.x + .5, o.location.y, 1.35); D['stift'].rotation_euler = (.25, .45, 0); D['stift'].scale = (1.5,) * 3; steh(D['z0'], 4.5, 8.8, 0, T, 0, 'grinst', (0, -.6), kopf=(.25, 0, 0)); ges(D, (-6, -11, 10), (0, 0, 1), 3000); fk(t, d, ((-8.5, -9.0, 4.4), (-3.5, -.6, 1.2)), ((3.5, -9.4, 3.6), (3.0, -.4, 1.6)), 52, -.05, None, None, .7, 0, .05 * fl, 0)
@shot('k', 'S04', 'karte', 'mauer5', 'stift', 'z1', 'kr_')
def s04(D, t, T):
    d = dauer('S04', 'S05')
    for i, o in enumerate(D['ma']): a = plopp(t, .10 + i * .09, .22); o.scale = (1, 1, max(.001, a)); zeig(o, a > .01)
    x = -8 + 1.33 * min(12, t / .09 - 1); D['stift'].location = (x + 1.0, -.8, 1.0); D['stift'].rotation_euler = (.25, .45, 0); D['stift'].scale = (1.5,) * 3; zeig(D['kr_'], False); steh(D['z1'], -3.5, 8.8, 0, T, 0, 'laecheln', (0, -.6), kopf=(.25, 0, 0)); ges(D, (6, -11, 9), (0, 0, 1), 3000); fk(t, d, ((8.8, -8.0, 3.0), (2.5, -.4, 2.3)), ((7.0, -8.2, 2.6), (1.0, -.4, 2.5)), 54, .05, None, None, .7)
@shot('k', 'S05', 'z0', 'z1', 'z2', 'stift', 'stift1', 'stift2')
def s05(D, t, T):
    for i, (F, was, x) in enumerate((('z0', 'stift', -3.0), ('z1', 'stift1', 0), ('z2', 'stift2', 3.0))): q = plopp(t, .12 + .18 * i, .3); steh(D[F], x * .92, -9 + .8 * (i == 1) * -1, -.12 * (i - 1), T, i, ('grinst', 'laecheln', 'laecheln')[i], kopf=(-.10, 0, .05 * math.sin(T * 3 + i)), aR=(2.5 * q, .10)); feder(D, was, D[F], -1, (0, -.2, -1.5), (0, 0, T), 1.15, 1.6)
    glut(D, (0, -12, 8), 600, (1, .8, .4)); ges(D, (-4, -20, 8), (0, -9, 4), 2600); fk(t, dauer('S05', 'S06'), ((1.0, -23.4, 2.6), (0, -9, 4.7)), ((.6, -22.0, 2.6), (0, -9, 4.9)), 54, -.03, None, None, .6)
@shot('k', 'S06', 'tam', 'gummi')
def s06(D, t, T): D['blau'].data.energy *= .5; q = ein(t, .1, .5); steh(D['tam'], 0, -9, 0, T, 0, 'neutral', (0, -.5 + .5 * ein(t, .7, .9)), kopf=(.14 - .14 * ein(t, .7, .9), 0, .08), aL=(1.25 * q, -.32), aR=(1.25 * q, -.32)); D['gummi'].location = (0, -11.0, 3.05 + .05 * math.sin(T * 3)); D['gummi'].rotation_euler = (.35, 0, .15); D['gummi'].scale = (1.35,) * 3; ges(D, (-3, -15, 5), (0, -9, 4), 900); fk(t, dauer('S06', 'S07'), ((.5, -17.6, 3.7), (0, -9, 3.7)), ((.3, -16.0, 3.7), (0, -9, 3.75)), 46, .03, None, None, .4)
@shot('k', 'S07', 'tam', 'z0', 'z1', 'gummi')
def s07(D, t, T): steh(D['tam'], -1.5, -9.4, .2, T, 0, 'traurig', (.3, -.4), kopf=(.14, 0, .05), aR=(.2, .1)); gum(D, D['tam'], -1, gr=.9); a = Z('S07~cleaner') - Z('S07'); [steh(D[k], x, -7.2, -.35, T, i, 'falsch' if math.sin(T * 13 + i) > 0 or i else 'redet', (-.5, -.2), kopf=(-.10, 0, .08 * math.sin(T * 7 + i)), aR=(1.55, -.35) if i == 0 else (.8, -.4)) for i, (k, x) in enumerate((('z0', 1.3), ('z1', 3.9)))]; ges(D, (3, -16, 6), (0, -8, 4), 1500); fk(t, dauer('S07', 'S08'), ((.8, -18.2, 3.4), (.2, -8.5, 3.9)), ((.5, -16.6, 3.5), (.1, -8.5, 3.9)), 50, -.04, None, None, .5)
@shot('k', 'S08', 'tam', 'gummi', 'karte', 'wk_', 'kr_')
def s08(D, t, T):
    d = dauer('S08', 'S09'); a = math.sin(T * 8); D['blau'].data.energy *= .9; D['wk'].pose(.15 + .5 * t / d); x = .6 + 1.4 * a; D['tam'].pose(.2, 4.6, z=.55, dreh=0, hoch=-1.5, bL=-1.45, bR=-1.45, rumpf=(.42, 0, .10 * a), kopf=(-.16, 0, 0), aR=(1.45, .15 - .45 * a), aL=(1.3, .2)); D['tam'].gesichtsbild('ernst', (0, -.5)); D['gummi'].location = (-1.2 + 1.3 * a, 1.0, 1.35); D['gummi'].rotation_euler = (.2, 0, .3 + .3 * a); D['gummi'].scale = (1.1,) * 3; D['kr'].pose((-1.2, .8, 1.0), (T * 1.6) % .8, .28, 0); ges(D, (-5, -8, 9), (0, 2, 2), 2000); fk(t, d, ((1.8, -7.2, 3.6), (-.1, 2.6, 2.6)), ((1.2, -5.8, 3.3), (-.1, 2.6, 2.7)), 52, .03, None, None, .4)
@shot('k', 'S09', 'baum', 'tam', 'gummi')
def s09(D, t, T): k = ein(t, .55, 1.0); D['baum'].location = (2.3, -8.4, .35 + .25 * math.sin(T * 4) * (1 - k)); D['baum'].rotation_euler = (0, -1.2 * k * k + .06 * math.sin(T * 5), 0); steh(D['tam'], .1 + .5 * k, -4.8, .1, T, 0, 'schock' if k > .2 else 'neutral', (.3, -.2), kopf=(.02, .1, 0)); zeig(D['gummi'], False); ges(D, (-4, -16, 7), (0, -8, 3), 2000); fk(t, dauer('S09', 'S10'), ((.5, -21.6, 2.8), (0, -8, 3.2)), ((.3, -20.4, 2.8), (0, -8, 3.0)), 52, .04, None, None, .6)
@shot('k', 'S10', 'pferd', 'tam', 'gummi')
def s10(D, t, T):
    D['pferd'].scale = (.88,) * 3; D['pferd'].location = (.35, -8, .12 * abs(math.sin(T * 8))); D['pferd'].rotation_euler = (0, 0, .15 + .05 * math.sin(T * 8)); [setattr(o, 'rotation_euler', (0, .5 * math.sin(T * 9 + i * 1.7) * (1 if i < 4 else 1.7), 0)) for i, o in enumerate(D['beine'])]; steh(D['tam'], 1.3, -5.2, -.2, T, 0, 'neutral', (-.3, -.3), kopf=(.05, 0, .16)); ges(D, (-4, -17, 7), (0, -8, 3), 2200); zeig(D['gummi'], False); fk(t, dauer('S10', 'S11'), ((-.4, -21.4, 2.4), (.1, -8, 3.0)), ((-.2, -20.2, 2.4), (.1, -8, 3.0)), 52, -.04, None, None, .6)
@shot('k', 'S11', 'tam', 'karte2', 'gummi', 'wk_')
def s11(D, t, T): D['blau'].data.energy *= .75; zeig(D['wk_'], False); D['tam'].pose(0, 6.2, z=.55, dreh=0, hoch=-1.5, bL=-1.45, bR=-1.45, rumpf=(.30, 0, 0), kopf=(-.04 + .1 * ein(t, .4, 1.4), 0, .05), aR=(1.3, .1), aL=(1.3, .1)); D['tam'].gesichtsbild('neutral' if t < 1.0 else 'schock', (0, -.7)); D['gummi'].location = (-1.6, 3.6, 1.35); D['gummi'].rotation_euler = (0, 0, .5); fuell(D, (1.8, 3.0, 2.6), 260, (1, .66, .36)); ges(D, (-3, -5, 6), (0, 5, 3), 420); fk(t, dauer('S11', 'S12'), ((.6, -3.8, 2.4), (0, 5.4, 3.3)), ((.4, -1.8, 2.2), (0, 5.4, 3.5)), 50, .03, None, None, .3)
@shot('k', 'S12', 'karte', 'karte2')
def s12(D, t, T): d = dauer('S12', 'S13'); D['karte2'].location = (0, 0, .955); D['karte'].location = (0, 0, .96); q = ein(t, .15, .9); zeig(D['karte'], q < .5 and math.sin(t * 60) > -.6 or t < .35); zeig(D['karte2'], True); fuell(D, (lerp(-6, 4, t / d), -1, 3.0), 420, (1, .66, .36)); ges(D, (0, -8, 9), (0, 0, 1), 700); fk(t, d, ((-3.6, -3.6, 6.4), (-2.6, .2, .9)), ((1.8, -3.4, 5.0), (2.2, .4, .9)), 54, .06, None, None, .3)
# ------------------------------------------------ Der König will alles
@shot('k', 'S13', 'koen', 'riesenstift', 'karte')
def s13(D, t, T): q = ein(t, .2, .9); steh(D['koen'], 0, 9.4, 0, T, 0, 'kalt' if t < 1.3 else 'falsch1', (0, -.2), kopf=(.10, 0, 0), aL=(1.45 * q, .85 * q), aR=(1.45 * q, .85 * q)); zeig(D['riesenstift'], False); fuell(D, (0, 5.5, 1.6), 420, (.55, .66, 1)); ges(D, (-4, -2, 8), (0, 9, 5), 1500); fk(t, dauer('S13', 'S14'), ((.6, -4.0, 1.8), (0, 9, 4.9)), ((.3, -1.2, 1.8), (0, 9, 5.3)), 52, -.04, None, None, .6)
@shot('k', 'S14', 'koen', 'karte', 'mini', 'stift')
def s14(D, t, T):
    d = dauer('S14', 'S14.ende' if 0 else 'S15') if 0 else 1.6; a = Z('S14~ten') - Z('S14'); n = 120 * klemm(t / a)
    for i, q in enumerate(D['mi']): g = plopp(n - i, 0, 2.5) if n > i else 0; zeig(q, g > .01); q.location.z = .98 - 1.0 * (1 - min(1, g)); q.rotation_euler = (0, 0, .1 * math.sin(i))
    i = min(119, int(n)); D['stift'].location = (-7 + 1.0 * (i % 15) + .5, 3.6 - 1.05 * (i // 15) - .3, 1.2); D['stift'].rotation_euler = (.3, .4, 0); D['stift'].scale = (1.4,) * 3; steh(D['koen'], 0, 9.6, 0, T, 0, 'wut', (0, -.6), kopf=(.24, 0, 0), aR=(1.2, .1)); ges(D, (-6, -10, 9), (0, 2, 2), 3000); fk(t, a, ((-2.0, -9.4, 7.4), (0, 2.0, 1.8)), ((-1.2, -7.4, 5.6), (0, 2.8, 2.4)), 56, .04, None, None, .6)
@shot('f', Z('S14~ten') - .10, 'heer', 'fern', 'boden', 'berge', 'burg')
def s14b(D, t, T): ges(D, (0, -12, 20), (0, 20, 2), 9000, (.8, .86, 1)); fk(t, 1.7, ((5, -6, 9.0), (0, 24, 2.5)), ((3.4, -4, 15.0), (0, 30, 2.0)), 60, .05, None, None, .8)
@shot('f', 'S15', 'heer', 'boden', 'berge')
def s15(D, t, T): ges(D, (-3, -2, 5), (0, 6, 4), 1300, (.75, .85, 1)); fk(t, .9, ((.6, -.6, 4.0), (0, 6, 4.2)), ((.3, 1.0, 4.1), (0, 6, 4.35)), 50, -.03, None, None, .5, 2)
@shot('f', 'S16', 'heer', 'boden', 'berge')
def s16(D, t, T): [setattr(q, 'location', (q['x0'][0], q['x0'][1] - 5.0 * t, .18 * abs(math.sin(T * 8 + (i % 2) * 1.5)))) for i, q in enumerate(D['H']['heer'])]; ges(D, (3, -5, 3), (0, 4, 3), 1900, (.75, .85, 1)); fk(t, .9, ((-1.35, -5.0, .5), (-.4, 6, 3.6)), ((-1.35, -5.6, .5), (-.4, 4, 3.8)), 62, .05, None, None, .8, 0, .10, 0)
@shot('f', 'S17', 'heer', 'schw5' if 0 else 'br_', 'boden', 'berge', 'z2')
def s17(D, t, T):
    a = Z('S17~through') - Z('S17') - .15; q = ein(t, a - .25, a + .15); [zeig(k, False) for i, k in enumerate(D['H']['heer']) if k['x0'][1] < 14]; k = D['H']['heer'][7]; zeig(k, True); k.location = (1.3, .2, 0); k.rotation_euler = (0, 0, -HP * .75); steh(D['z2'], -2.2, -.4, HP * .8, T, 0, 'wut_redet' if t < a else 'schock', aR=(2.7 - 2.0 * q, -.15), kopf=(0, 0, 0)); e = D.setdefault('kl5', schwert(D['z2'].armR, (0, -.30, -1.45), (HP * .95, 0, 0))); zeig(e, True); D['br'].pose((1.0, -.6, 3.4), t - a, .30, 0); ges(D, (-3, -10, 6), (0, 0, 4), 1700); fk(t, dauer('S17', 'S18'), ((.4, -12.2, 2.4), (0, 0, 3.7)), ((.2, -11.0, 2.5), (.1, 0, 3.7)), 52, .05, None, None, .8)
@shot('k', 'S18', 'z0', 'z1', 'z2', 'stift', 'stift1', 'stift2')
def s18(D, t, T):
    for i, (F, was, x) in enumerate((('z0', 'stift', -2.9), ('z1', 'stift1', 0), ('z2', 'stift2', 2.9))): h = abs(math.sin(T * 8 + i * .9)); D[F].pose(x, -9 - .6 * (i == 1), z=.45 * h, dreh=-.1 * (i - 1), kopf=(-.25, 0, 0), aL=(2.7, .25), aR=(2.8, .15)); D[F].gesichtsbild(('schrei', 'redet2', 'falsch')[i], (0, .3)); feder(D, was, D[F], -1, (0, -.2, -1.5), (0, 0, T), 1.0, 1.6)
    ges(D, (4, -19, 8), (0, -9, 4), 2400); fk(t, dauer('S18', 'S19'), ((-.7, -20.0, 2.2), (0, -9, 4.8)), ((-.4, -18.4, 2.2), (0, -9, 5.0)), 54, .05, None, None, .7)
@shot('k', 'S19', 'koen')
def s19(D, t, T): steh(D['koen'], 0, -8.6, 0, T, 0, 'redet' if math.sin(T * 14) > -.2 and t < 1.6 else 'falsch', (0, -.2), kopf=(-.08, 0, .06 * math.sin(T * 3)), aR=(1.5, -.1)); fuell(D, (2, -12.6, 1.6), 260, (.5, .62, 1)); ges(D, (-3, -15, 7), (0, -9, 5), 900); fk(t, dauer('S19', 'S20'), ((.5, -16.4, 2.9), (0, -8.6, 4.5)), ((.3, -14.6, 3.1), (0, -8.6, 4.8)), 50, -.05, None, None, .5)
@shot('f', 'S20', 'tam', 'gummi', 'heer', 'fern', 'boden', 'berge', 'burg')
def s20(D, t, T): d = dauer('S20', 'S21'); lauf(D['tam'], 0, -12 + 2.2 * t, PI, T, 5.0, .35, 'ernst'); gum(D, D['tam'], -1, gr=1.0); fuell(D, (3, -15, 7), 1100); ges(D, (0, -6, 16), (0, 14, 2), 5000, (.75, .85, 1)); fk(t, d, ((1.2, -21.0, 1.6), (0, 4, 4.6)), ((.6, -19.4, 4.4), (0, 8, 3.8)), 56, .03, None, None, .5)
@shot('f', 'S21', 'heer2', 'boden', 'berge')
def s21(D, t, T): [(setattr(q, 'rotation_euler', (.12 * math.sin(T * 13 + q['s'] * 6), 0, .08 * math.sin(T * 9 + q['s'] * 5))), setattr(q, 'location', (q['x0'][0], q['x0'][1], .16 * abs(math.sin(T * 11 + q['s'] * 6))))) for q in D['H']['heer2']]; ges(D, (-4, -5, 6), (0, 8, 4), 2600, (.75, .85, 1)); fk(t, dauer('S21', 'S22'), ((1.4, -4.4, 2.6), (0, 8, 4.4)), ((.8, -2.8, 2.8), (0, 8, 4.5)), 58, .07, None, None, .8)
@shot('f', 'S22', 'tam', 'gummi', 'heer', 'boden', 'berge')
def s22(D, t, T): d = dauer('S22', 'S23'); steh(D['tam'], 0, -4, 0, T, 0, 'neutral' if t < 1.2 else 'laecheln', (0, 0), kopf=(.05, 0, 0), aR=(.35, .1)); gum(D, D['tam'], -1, gr=1.0); [setattr(q, 'location', (q['x0'][0], q['x0'][1] - 1.2 * t, .10 * abs(math.sin(T * 7 + (i % 2) * 1.5)))) for i, q in enumerate(D['H']['heer'])]; fuell(D, (0, 1, 9), 1100, (.7, .8, 1)); ges(D, (-3, -11, 5), (0, -4, 4), 900); fk(t, d, ((.5, -12.4, 2.6), (0, -2, 3.9)), ((.3, -10.6, 2.9), (0, -2, 4.0)), 50, -.02, None, None, .4)
@shot('f', 'S23', 'tam', 'gummi', 'heer', 'boden', 'wn_', 'kr_', 'berge')
def s23(D, t, T):
    a = Z('S23~wiped') - Z('S23'); q = ein(t, a - .1, dauer('S23', 'S24')); k = ein(t, .15, .6); w = math.sin(T * 9) * (t > a); D['tam'].pose(0, 1.6, dreh=0, hoch=-1.55 * k, bL=-1.45 * k, bR=-1.45 * k, rumpf=(.38 * k, 0, .1 * w), kopf=(-.16 * k, 0, 0), aR=(1.1 * k, .15 - .5 * w), aL=(.9 * k, .15)); D['tam'].gesichtsbild('ernst', (0, -.5)); D['wn'].pose(q); D['gummi'].location = (lerp(-.4, 0, k) + 1.7 * w, lerp(-.2, -1.75, k), lerp(2.2, .45, k)); D['gummi'].rotation_euler = (.2, 0, .3 + .3 * w); zeig(D['gummi'], True); D['kr'].pose((1.7 * w, -1.7, .1), (T * 1.7) % .7, .3 * (t > a), 0); [setattr(o, 'location', (o['x0'][0], o['x0'][1] + 1.6, 0)) for o in D['H']['heer']]; fuell(D, (3.5, -4, 1.2), 420 * q, (1, 1, 1)); ges(D, (-4, -9, 6), (0, 0, 2.5), 1100); fk(t, dauer('S23', 'S24'), ((1.6, -9.6, 2.6), (0, 0, 2.6)), ((1.1, -8.0, 1.7), (0, 0, 1.9)), 54, .04, None, None, .5)
@shot('f', 'S24', 'heer3', 'fern', 'leere', 'wf_', 'boden', 'berge')
def s24(D, t, T):
    d = dauer('S24', 'S25'); D['wf'].pose(ein(t, -.25, 1.1)); zeig(D['leere'], False)
    for q in D['H']['heer3']: f = max(0, t - .12 - .020 * q['x0'][1] - .22 * q['s']); q.location = (q['x0'][0], q['x0'][1], -9.0 * f * f); q.rotation_euler = (.5 * f * (q['s'] - .5) * 4, 1.6 * f * (q['s'] - .5), q['s'] * 2 * f); zeig(q, -9 * f * f > -8)
    f = max(0, t - .8); D['fern'].location = (0, 0, -7 * f * f); ges(D, (0, -8, 22), (0, 16, 0), 6000, (.8, .88, 1)); fk(t, d, ((6, -9, 13.0), (0, 18, 1)), ((4.5, -10, 17.5), (0, 17, 0)), 60, .06, None, None, .9, 0, .14, 0)
@shot('f', 'S25', 'tam', 'leere', 'luke')
def s25(D, t, T):
    a = Z('S25~light') - Z('S25'); q = plopp(t, a - .25, .3); hell(D, .55); ohne_asche(D); D['leere'].location = (0, 0, 0); steh(D['tam'], -.4, 5.4, .1, T, 0, 'neutral' if t < a else 'schock', (.1, -.7), kopf=(.24, 0, 0)); D['luke'].location = (.3, -1.0, .02); D['luke'].scale = (max(.001, q),) * 3; D['laterne5'].data.energy = 900 * q; ges(D, (-3, -4, 6), (0, 5, 4), 500 + 0 * t); fk(t, dauer('S25', 'S26'), ((.9, -8.8, 7.4), (0, 2.6, 1.6)), ((.7, -7.4, 7.0), (.1, 2.0, 1.4)), 54, -.03, None, None, .3)
@shot('f', 'S26', 'leere', 'luke', 'tam')
def s26(D, t, T): zeig(D['tam'].w, False); ohne_asche(D); hell(D, .5); D['luke'].location = (0, 0, .02); D['luke'].scale = (1, 1, 1); D['laterne5'].data.energy = 1100 + 160 * math.sin(T * 17); D['unten'].location = (0, 0, 0); fk(t, 3.0, ((.6, -5.4, 7.0), (0, .3, .3)), ((.2, -2.2, 3.6), (0, .5, .5)), 50, .05, None, None, .3)
start(1.6)
