"""My Shadow NEVER Stood Up (542), Teil 1."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.schattwelt import *
import random as _r
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
SW.ORTE.clear(); SW.ORTE.update(dict(d=dorf('tag'), m=dorf('mittag'), w=wand4, k=kammer4, n=lambda: kammer4(True)))
@shot('d', 0.0, 'mimi', 'schef', 'zw')
def s01(D, t, T):
    q = .55 * (1 - plopp(t, .0, .55)); sch(D['schef'], .6, 3.2, 0, T, q, 2.5, (0, -1), aL=(1.1 + .6 * klemm(t * 2), .5), aR=(1.1 + .6 * klemm(t * 2), .5), kopf=(.28, 0, 0), rumpf=(.12, 0, 0)); D['zucker'].pose((.6, .6, .4), t + .12, 9, 9); D['zw'].scale = (2.2,) * 3
    steh(D['mimi'], 0, -4.6, 0, T, 0, 'staunt' if t < .8 else 'froh', (.2, .6), kopf=(-.25, 0, 0), aL=(1.2, .9), aR=(1.2, .9), blinz=False); fahrt(t, 1.5, ((-.8, -13.2, 1.7), (.2, 0, 5.8)), ((.1, -12.2, 1.7), (.2, 0, 6.3)), 56, .05, None, None, 1, wucht=3)
@shot('d', 'S01~works', 'mimi', 'sfritz', 'ranzen', 'slina', 'lina')
def s01b(D, t, T):
    lauf(D['sfritz'], lerp(-1.4, .4, t / 1.5), 1.5, .25, T, 7, .5, arme=(2.9, .2)); schmelz(D['sfritz'], 0, 1.7); D['sfritz'].blick(.3, -.2); x = lerp(-1.4, .4, t / 1.5); sitz(D['mimi'], x - .1, 1.2, .2, 'froh', T, hip=9.35, aL=(1.4, .8), aR=(2.5 + .3 * math.sin(T * 12), .4), kopf=(-.1, 0, .1)); leg(D['ranzen'], (x + 2.3, -1.3, 8.5), 1.5, (.2, 0, .2))
    lauf(D['lina'], 3.6, 5.0, -.3, T, 7, .5, 'froh'); lauf(D['slina'], 5.2, 5.8, -.3, T, 7, .5); fahrt(t, 1.6, ((-1.4, -14.0, 3.4), (0, 0, 6.6)), ((-.4, -12.6, 3.6), (.2, 0, 7.2)), 56, -.04, None, None, 1)
@shot('d', 'S02', 'smimi', 'slina', 'sfritz', 'schef', 'mimi', 'chef')
def s02(D, t, T):
    for i, (n, x, y, g) in enumerate((('smimi', -5.2, -1.4, .58), ('slina', -2.9, -.6, .95), ('sfritz', .6, 1.4, 1.7), ('schef', 6.6, 5.0, 2.8))): q = 1 - plopp(t, .15 + .42 * i, .4); sch(D[n], x, y, -.05 * i, T, klemm(q), g, (-.4, -.2), aL=(.1, .3), aR=(.1, .3))
    leg_ = 0; steh(D['mimi'], -6.6, -3.0, .5, T, 0, 'laecheln', (.5, .3)); steh(D['chef'], 3.6, -2.0, -.4, T, 1, 'schief', kopf=(-.15, 0, 0), aL=(.5, .8), aR=(.5, .8)); fahrt(t, 2.2, ((-4.2, -12.6, 2.4), (-3.2, 0, 3.0)), ((1.4, -18.5, 2.4), (1.4, 0, 6.8)), 56, .04, None, None, 1)
@shot('d', 'S03', 'mimi', 'smimi', 'ranzen')
def s03(D, t, T):
    x = lerp(1.6, 2.4, t / 1.6); lauf(D['mimi'], x, -2.2, .45, T, 10, .7, 'froh', kopf=(-.1, 0, 0)); lauf(D['smimi'], x - 3.0, -2.4, .7, T, 14, .8, arme=(3.0, 3.0)); schmelz(D['smimi'], 0, .58); D['smimi'].blick(0, -.2); leg(D['ranzen'], (x - 3.0, -2.5, 3.30 + .10 * abs(math.cos(T * 14))), 1.3, (0, .06 * math.sin(T * 14), .5)); fahrt(t, 1.8, ((-.4, -14.6, 2.6), (.2, 0, 3.2)), ((.3, -13.4, 2.6), (.6, 0, 3.2)), 50, -.04, None, None, 1)
@shot('d', 'S04', 'fritz', 'sfritz', 'th')
def s04(D, t, T):
    y = lerp(1.6, -.4, t / 1.8); k = abs(math.cos(T * 6)); lauf(D['sfritz'], 1.0, y, -.05, T, 6, .4, arme=(3.05, 3.05)); schmelz(D['sfritz'], 0, 1.7); D['sfritz'].blick(0, -.2); leg(D['th'], (1.0, y - 1.7, 8.95 + .10 * k), 1.25, (0, .04 * math.sin(T * 6), -.05)); lauf(D['fritz'], -2.7, y - 3.6, .15, T, 8, .7, 'genuss', kopf=(-.1, 0, .08)); fahrt(t, 1.9, ((-1.4, -17.5, 2.0), (.1, 0, 6.6)), ((-.7, -16.0, 2.0), (.1, 0, 6.8)), 56, .04, None, None, 1)
@shot('d', 'S05', 'chef', 'schef')
def s05(D, t, T): sch(D['schef'], .9, 5.0, 0, T, 0, 3.0, (0, -.8), kopf=(.25, 0, 0), aL=(.5, .75), aR=(.5, .75), rumpf=(.05, 0, 0)); steh(D['chef'], -.2, -3.6, 0, T, 1, 'schief' if t < 1.0 else 'froh', kopf=(-.18, 0, 0), aL=(.5, .75), aR=(.5, .75)); fahrt(t, 1.9, ((-.6, -10.2, 2.2), (0, 0, 5.4)), ((-.2, -12.8, 1.6), (.2, 0, 7.6)), 60, .03, None, None, 1)
def kreis(D, T, au='neutral', blick=(0, -.8)): [steh(D[n], x, y, a, T, i, au, (b * .5, blick[1]), kopf=(.38, 0, 0), rumpf=(.18, 0, 0)) for i, (n, x, y, a, b) in enumerate((('chef', 3.3, -1.4, -.95, -1), ('lina', -3.4, -1.0, .95, 1), ('fritz', 4.0, .9, -.7, -1), ('rosa', -4.0, 1.5, .7, 1)))]
@shot('d', 'S06', 'malo', 'chef', 'lina', 'fritz', 'rosa', 'papa')
def s06(D, t, T): kreis(D, T); steh(D['malo'], 0, -2.6, 0, T, 0, 'froh', (0, -.7), kopf=(.22, 0, 0), aL=(.8, .5), aR=(.8, .5)); sch(D['papa'], .15, 2.6, 0, T, klemm(1 - ein(t, .7, 2.1)), None, (0, -.6)); fahrt(t, 2.4, ((-.8, -14.0, 5.2), (0, 0, 3.6)), ((-.1, -12.6, 5.2), (0, 0, 3.8)), 50, .05, None, None, 1)
@shot('d', 'S07', 'malo', 'papa')
def s07(D, t, T): steh(D['malo'], 0, -2.6, 0, T, 0, 'neutral'); D['malo'].beinL.rotation_euler.x = -.35 * abs(math.sin(t * 6)) * (t > .3); sch(D['papa'], 1.9, 1.2, -.1, T); D['papa'].beinR.rotation_euler.x = -.12 * abs(math.sin(t * 9)); fahrt(t, 1.2, ((-1.4, -12.2, 1.6), (.7, -1.5, 1.0)), ((-.8, -11.4, 1.5), (.7, -1.5, 1.0)), 30, -.03, None, None, 1)
@shot('d', 'S08', 'chef', 'malo', 'papa')
def s08(D, t, T): steh(D['chef'], 1.9, -.6, -.5, T, 2, 'ernst', (-.4, -.6), kopf=(.3, -.1, 0), rumpf=(.2, 0, 0), aL=(.3, .5), aR=(1.2, -.3)); steh(D['malo'], -1.6, -1.8, .35, T, 0, 'traurig', (.4, .7), kopf=(-.2, .2, 0)); sch(D['papa'], -3.4, 2.4, .3, T, 0, None, (.4, -.4), kopf=(.2, 0, 0)); fahrt(t, 1.8, ((-.8, -15.0, 4.6), (-.3, 0, 4.5)), ((-.3, -13.8, 4.6), (-.3, 0, 4.6)), 50, .05, None, None, 1)
@shot('d', 'S09', 'chef')
def s09(D, t, T): steh(D['chef'], 0, -1.0, 0, T, 2, 'wut_redet' if t < .4 else 'ernst', (0, -.6), kopf=(.08, 0, .05)); fahrt(t, .8, ((.2, -8.2, 4.2), (0, 0, 5.4)), ((0, -6.8, 4.4), (0, 0, 5.4)), 44, .06, 3, None, 1)
@shot('d', 'S10', 'chef', 'malo', 'sock', 'papa')
def s10(D, t, T):
    q = ein(t, .3, .65); steh(D['chef'], -1.9, -.6, .55, T, 2, 'schief', (.4, -.3), aL=(1.5 * (1 - ein(t, 1.0, 1.4)), -.1)); k = .3 * max(0, 1 - abs(t - .75) * 5); steh(D['malo'], 1.6, -1.8, -.35, T, 0, 'neutral' if t < .8 else 'traurig', (-.3, -.5), kopf=(.15 * (t > .8), -.2, 0), aR=(1.35 * q, -.15), aL=(1.35 * q, -.15), z=-k * .3)
    leg(D['sock'], (lerp(-.7, 1.1, q), lerp(-2.0, -3.4, q), lerp(4.0, 2.05, q) + 1.2 * math.sin(PI * q) - k * .3), 1.0, (0, 0, .4)); sch(D['papa'], 4.4, 2.8, -.3, T, 0, None, (-.5, -.4), kopf=(.2, 0, .1)); fahrt(t, 1.9, ((-.4, -14.6, 4.8), (.4, 0, 4.0)), ((.5, -13.2, 4.8), (.5, 0, 4.0)), 50, -.05, None, None, 1)
@shot('d', 'S11', 'malo', 'sock', 'papa', 'kn1')
def s11(D, t, T): k = math.sin(t * 9); hocke(D['malo'], .2, -2.6, .25, .92, 'ernst', kopf=(.40, 0, .05 * k), aL=(1.05 + .16 * k, -.18), aR=(1.05 - .16 * k, -.18), blick=(0, -.8), rumpf=.22); leg(D['sock'], (2.9, -2.2, .1), 1.0); leg(D['kn1'], (.45, -4.45, .12), .30, (0, 0, .25)); sch(D['papa'], -2.5, 1.0, .35, T, 0, None, (.4, -.8), kopf=(.35, 0, 0), rumpf=(.12, 0, 0)); fahrt(t, 2.4, ((-1.4, -13.4, 3.6), (-.2, 0, 3.4)), ((-.6, -12.2, 3.4), (-.2, 0, 3.4)), 52, .04, None, None, 1)
@shot('w', 'S12', 'malo', 'papa', 'tuer')
def s12(D, t, T):
    w = .55; q = ein(t, w, w + .45); D['tuer'].rotation_euler = (0, 0, 1.35 * q); lauf(D['malo'], .3, lerp(-6.0, -1.3, klemm(t / 1.7)), PI - .1, T, 9, .7, 'neutral', arme=(1.35, 1.35), kopf=(-.05, -.5 * ein(t, w, 1.2), 0)); r = ein(t, .1, w); sch(D['papa'], lerp(-6.2, -3.9, r - ein(t, 1.3, 1.8)), -1.2, 2.2, T, 0, None, (.6, 0), aL=(.1, .1), aR=(1.62 * r, .1), kopf=(.05, .2, 0)); fahrt(t, 1.9, ((1.4, -13.4, 4.4), (-.5, 0, 3.8)), ((1.0, -12.4, 4.4), (-.4, 0, 3.8)), 50, .04, None, None, 1)
@shot('k', 'S13', 'malo', 'papa', 'tischw', 'laib', 'messer')
def s13(D, t, T):
    leg(D['laib'], (.1, -1.6, 2.62), 1.15); a = 1.0 - ein(t, .55, 1.0); k = math.sin(t * 14) * (t < .55); D['butter'].scale = (klemm(.25 + t * 1.6), 1, 1); sch(D['papa'], lerp(-4.6, -1.7, a), .6, .45, T, 0, None, (.5, -.7), aL=(1.10 + .06 * k, -.10 + .10 * k), kopf=(.25, 0, 0)); hand(D['papa'], D['messer'], 1, 1.2, 1.2, 0, (0, -.3, -1.9)); steh(D['malo'], 1.75, .7, -.3, T, 0, 'laecheln' if t < .7 else 'staunt', (-.3 if t < 1.1 else -.8, -.6), kopf=(.12, -.4 * ein(t, 1.0, 1.3), 0)); fahrt(t, 1.7, ((.6, -12.4, 5.4), (-.1, 0, 4.0)), ((.1, -11.4, 5.2), (0, 0, 4.0)), 52, -.04, None, None, 1)
@shot('n', 'S14', 'malo', 'papa', 'bettw', 'decke')
def s14(D, t, T):
    m = D['malo']; m.pose(1.6, .75, 1.86, dreh=0, kipp=(-PI / 2 + .02, 0), aL=(.05, .05), aR=(.05, .05)); m.gesichtsbild('genuss'); q = ein(t, .3, 1.1); D['decke'].location = (1.6, 2.4 + lerp(-1.6, 0, q), .62); sch(D['papa'], -2.6, 2.9, 1.1, T, 0, None, (.4, -.9), aL=(1.35, -.1), aR=(1.35 - .3 * q, -.2), kopf=(.45, 0, 0), rumpf=(.25, 0, 0), auge=.8); fahrt(t, 2.2, ((1.6, -8.6, 7.8), (-.1, 2.6, 3.9)), ((1.2, -7.6, 7.6), (0, 2.6, 3.9)), 54, .04, None, None, 1)
@shot('d', 'S15', 'chef', 'lina', 'fritz', 'sfritz', 'slina', 'schef')
def s15(D, t, T): g = plopp(t, .15, .4); [steh(D[n], x, y, a, T, i, 'redet' if (int(T * 6) + i) % 2 else 'neutral', kopf=(0, 0, .16 * g * (-1) ** i), aL=(.8 * g, .8 * g), aR=(.8 * g, .8 * g)) for i, (n, x, y, a) in enumerate((('chef', 0, -2.0, 0), ('lina', -3.2, -.8, .2), ('fritz', 3.3, -.8, -.2)))]; [sch(D[n], x, y, a, T, 0, s, aL=(.8 * g, .8 * g), aR=(.8 * g, .8 * g)) for n, x, y, a, s in (('schef', .4, 5.6, 0, 2.4), ('slina', -5.4, 1.4, .2, .95), ('sfritz', 5.6, 2.0, -.2, 1.5))]; fahrt(t, 1.7, ((.8, -15.4, 3.6), (0, 0, 4.8)), ((.1, -14.2, 3.6), (0, 0, 5.0)), 52, .04, None, None, 1)
@shot('d', 'S16', 'rosa', 'malo', 'papa')
def s16(D, t, T): L = int(T * 5) % 2; steh(D['rosa'], -1.55, -1.7, .75, T, 1, 'redet' if L else 'laecheln', (.5, -.2), kopf=(.12, .2, .06), aR=(1.9, -.35), rumpf=(.12, 0, 0)); steh(D['malo'], 1.45, -1.9, -.45, T, 0, 'staunt', (-.5, .4), kopf=(-.08, -.15, 0)); sch(D['papa'], 2.6, 1.0, -.25, T, 0, None, (-.6, -.5), kopf=(.18, 0, .06)); fahrt(t, 2.0, ((.8, -10.8, 4.6), (.1, 0, 4.2)), ((.2, -9.8, 4.6), (.2, 0, 4.4)), 48, -.04, None, None, 1)
@shot('d', 'S17', 'malo', 'papa')
def s17(D, t, T): q = ein(t, .5, 1.3); steh(D['malo'], 0, -3.0, 0, T, 0, 'neutral' if t < .6 else 'staunt', (0, .8), kopf=(-.10, .25 * math.sin(t * 3), 0), blinz=False); F = D['papa']; hocke(F, .0, .6, 0, .62); schmelz(F, 0, F.gr); F.mantel(0); F.blick(0, -.7, 1 if t > .5 else .1); fahrt(t, 1.5, ((.0, -9.6, 4.4), (0, 0, 4.2)), ((-1.5, -9.4, 4.7), (-.05, 0, 4.4)), 44, .05, None, None, 1)
def volk_m(D, T, au='angst', b=0): [lauf(D[n], x + b * v, y, a, T, 12, .8, au, kopf=(-.05, .3, 0), saat=i) if b else steh(D[n], x, y, a, T, i, au, (0, .7), kopf=(-.35, 0, 0)) for i, (n, x, y, a, v) in enumerate((('chef', 3.4, -1.0, .2, 1), ('lina', -3.6, -.6, -.2, -1), ('fritz', 5.6, 1.4, .3, 1), ('mimi', -1.7, -2.4, -.1, -1)))]
@shot('m', 'S18', 'mtw', 'malo', 'lina', 'mimi', 'chef')
def s18(D, t, T): q = sanft(t / 1.3); D['mt'].pose(0, 17, lerp(-15, 1.0, q), 0, T, .35, (0, -.6), .30, (.10, 0, 0), aL=(.5, .75, .6), aR=(.5, .75, .6), gr=1.75, watt=2500); steh(D['malo'], 0, -4.6, PI, T, 0, kopf=(-.3, 0, 0)); steh(D['lina'], -3.2, -2.8, PI - .2, T, 1, aL=(1.9, .3), aR=(1.9, .3)); steh(D['mimi'], 2.6, -3.6, PI + .3, T, 2, aL=(1.9, .3), aR=(1.9, .3)); steh(D['chef'], 4.4, -.6, PI + .2, T, 2); fahrt(t, 1.6, ((-.8, -15.0, 2.2), (0, 0, 7.4)), ((-.1, -14.6, 1.8), (0, 0, 9.8)), 62, .05, None, None, 1.4)
@shot('m', 'S19', 'mtw')
def s19(D, t, T): D['mt'].pose(0, 3, 0, 0, T, .3 + .15 * abs(math.sin(T * 5)), (0, -.8), .34, (.22, .05 * math.sin(T), 0), aL=(.7, .55, 1.1), aR=(.7, .55, 1.1), watt=700); fahrt(t, 1.9, ((-1.2, -11.5, 5.8), (0, 0, 9.4)), ((-.4, -9.8, 6.8), (0, 0, 10.4)), 56, -.05, None, None, 1)
@shot('m', 'S19~eats', 'mtw', 'smimi', 'slina', 'zw')
def s19b(D, t, T):
    q = klemm(t / .75); D['mt'].pose(0, 4, 0, 0, T, 1.0, (0, -.8), .22, (.38, 0, 0), aL=(1.0, .75, .7), aR=(1.0, .75, .7), beug=.10, watt=900)
    for n, x, u in (('smimi', -2.4, 0), ('slina', 2.4, .18)): p = klemm((t - u) / .8) ** 1.6; F = D[n]; F.pose(lerp(x, 0, p), lerp(-3.6, 1.0, p), lerp(.4, 9.6, p), dreh=PI + 6 * p, aL=(2.8, .4), aR=(2.8, .4)); F.w.scale = (min(F.gr, .8) * 1.1 * (1 - .85 * p),) * 2 + (min(F.gr, .8) * 1.1 * (1 + .5 * p) * (1 - .8 * p),); F.blick(0, 0, 1.6)
    D['zucker'].pose((0, 0, 8.5), max(0, t - .5), 3, 3); fahrt(t, 1.0, ((-1.6, -15.0, 3.4), (0, 0, 7.4)), ((-1.0, -14.0, 3.8), (0, 0, 7.8)), 60, .06, None, None, 1.5)
@shot('m', 'S20', 'mimi', 'smimi', 'lina', 'slina')
def s20(D, t, T): q = ein(t, .25, 1.5); steh(D['mimi'], -2.5, -2.4, .3, T, 0, 'angst' if t < .9 else 'weint', (.6, -.5), kopf=(.15, .2, 0), aL=(1.3, 0), aR=(1.3, 0)); steh(D['lina'], 3.4, -1.0, -.4, T, 1, 'schock', (-.6, -.5), kopf=(.15, -.2, 0), aL=(2.3, -.4), aR=(2.3, -.4)); sch(D['smimi'], -.6, -3.0, .1, T, q, .72, (0, .4), aL=(1.6, .6), aR=(1.6, .6)); sch(D['slina'], 1.2, -1.2, 0, T, klemm(q * 1.15 - .1), .95, (0, .4), aL=(2.6, .4), aR=(2.6, .4)); fahrt(t, 1.8, ((-.6, -15.0, 4.4), (.3, 0, 3.4)), ((.2, -13.8, 4.0), (.3, 0, 3.0)), 52, -.04, None, None, 1)
@shot('m', 'S21', 'sfritz', 'th', 'fritz', 'stw')
def s21(D, t, T):
    w = .75; q = ein(t, .15, w + .15); f = klemm((t - .35) / .5); h = lerp(8.95, 0, f * f); b = .7 * math.exp(-4 * max(0, t - .85)) * abs(math.sin((t - .85) * 11)) if t > .85 else 0; sch(D['sfritz'], 1.0, 1.0, 0, T, q, 1.7, (0, -.6), aL=(3.0, .1), aR=(3.0, .1)); leg(D['th'], (1.0, -.6, h + b * .6), 1.25, (0, .22 * f - .10 * b, .1)); D['staub'].pose((1.0, -2.0, .3), t - .85, 8, 5); steh(D['fritz'], -3.2, -3.0, .9, T, 1, 'angst' if t > .3 else 'genuss', (.6, .4), kopf=(-.15, .3, 0), aL=(2.4 * ein(t, .4, .7), -.3), aR=(2.4 * ein(t, .4, .7), -.3), hoch=.5 * max(0, math.sin((t - .85) * 6)) * (.85 < t < 1.3)); fahrt(t, 1.9, ((-1.6, -15.2, 3.2), (-.2, 0, 5.4)), ((-.8, -13.4, 3.2), (-.2, 0, 3.4)), 54, .05, None, None, 1.5)
@shot('m', 'S22', 'chef', 'schef', 'zw')
def s22(D, t, T): q = ein(t, 1.0, 1.9); sch(D['schef'], .8, 5.0, 0, T, q, 3.0, (0, .6 if t > .8 else 0), aL=(2.2, 1.1 - 1.0 * q), aR=(2.2, 1.1 - 1.0 * q), kopf=(-.1, 0, 0)); steh(D['chef'], -.6, -3.2, 0 if t < 1.1 else .4, T, 1, 'schief' if t < 1.0 else 'schock', (0, .2), kopf=(-.12, .4 * ein(t, 1.1, 1.4), 0), aL=(.5, .8), aR=(.5, .8)); D['zucker'].pose((.8, 2.0, 1), t - 1.3, 10, 7); fahrt(t, 2.2, ((-.4, -13.8, 1.8), (.1, 0, 7.4)), ((-.4, -12.4, 2.6), (0, 0, 4.4)), 60, -.04, None, None, 1)
@shot('m', 'S23', 'lina', 'fritz', 'chef', 'mimi', 'kn1', 'kn2', 'kn3')
def s23(D, t, T):
    k = math.sin(T * 7); f = ein(t, 1.2, 1.7); steh(D['lina'], -3.2, -1.6, .3, T, 0, 'schock', (0, -.8), kopf=(.35, 0, .1 * k), aL=(1.2 + .3 * k, -.1), aR=(1.2 - .3 * k, -.1), rumpf=(.2, 0, 0)); steh(D['chef'], .1, -2.4, 0, T, 1, 'wut', (0, -.8), kopf=(.35, 0, -.1 * k), aL=(1.3 - .3 * k, -.2), aR=(1.3 + .3 * k, -.2), rumpf=(.22, 0, 0)); steh(D['fritz'], 3.4, -1.6, -.3, T, 2, 'angst', hoch=.4 * abs(math.sin(T * 8)) * (1 - f), aL=(1.5, 1.3), aR=(1.5, 1.3), kipp=(1.2 * f, 0)); steh(D['mimi'], -1.6, 2.0, 0, T, 0, 'staunt', kopf=(.1, .2 * k, 0))
    [leg(D[n], (x, y, z), g, (0, 0, .3 * i + .05 * k)) for i, (n, x, y, z, g) in enumerate((('kn1', -3.2, -1.7, 0, 1.0), ('kn2', .1, -2.5, 0, 1.1), ('kn3', 3.4, -1.7, .35 * abs(math.sin(T * 8)) * (1 - f), 1.02)))]; fahrt(t, 2.1, ((.8, -17.4, 4.0), (0, 0, 3.8)), ((.1, -16.0, 3.8), (0, 0, 3.7)), 52, .04, None, None, 1)
@shot('m', 'S24', 'chef', 'lina', 'fritz', 'kn2')
def s24(D, t, T): g = plopp(t, .5, .3); steh(D['chef'], 0, -2.4, .0, T, 1, 'ernst' if t < .5 else 'wut_redet', (0, 0), kopf=(.05, 0, -.05), aL=(.1, .1), aR=(1.55 * g, -.10)); leg(D['kn2'], (0, -2.5, 0), 1.1); steh(D['lina'], -3.0, .2, .3, T, 0, 'neutral', (.4, 0), kopf=(0, .3, 0)); steh(D['fritz'], 3.2, .2, -.3, T, 2, 'neutral', (-.4, 0), kopf=(0, -.3, 0)); fahrt(t, 1.6, ((.6, -11.2, 4.4), (0, 0, 4.3)), ((.1, -9.8, 4.5), (0, 0, 4.6)), 48, -.05, None, None, 1)
@shot('m', 'S25', 'chef', 'lina', 'fritz', 'malo', 'papa')
def s25(D, t, T): L = int(T * 7) % 2; steh(D['chef'], 2.0, -.8, -.55, T, 1, 'wut_redet' if L else 'wut', (-.5, -.4), kopf=(.15, -.1, 0), aR=(1.55, -.2), aL=(.6, .7)); steh(D['malo'], -1.9, -2.6, .55, T, 0, 'angst', (.5, .5), kopf=(-.1, .2, 0), aL=(1.2, -.2), aR=(1.2, -.2)); steh(D['lina'], 4.6, 1.2, -.5, T, 0, 'redet' if not L else 'neutral', aR=(1.4, 0)); steh(D['fritz'], .4, 2.4, -.2, T, 2, 'redet' if L else 'neutral', aR=(1.4, 0)); sch(D['papa'], -4.4, 2.0, .5, T, 0, None, (.5, 0), rumpf=(-.06, 0, 0), kopf=(-.05, .1, .08 * math.sin(T * 22))); fahrt(t, 1.6, ((-.4, -16.0, 4.4), (-.4, 0, 4.7)), ((.0, -14.8, 4.4), (-.4, 0, 4.7)), 52, .05, None, None, 1.4)
@shot('m', 'S26', 'malo', 'mtw', 'papa')
def s26(D, t, T): q = ein(t, .7, 1.5); D['mt'].pose(-1.0, 19, 0, .05, T, .55 + .3 * ein(t, 1.2, 2.2), (.2, -.7), .28, (.18, 0, 0), aL=(.6, .7, .9), aR=(.6, .7, .9), gr=1.6, watt=2500); steh(D['malo'], -.7, -3.0, .05, T, 0, 'traurig' if t < 1.1 else 'staunt', (.0 if t < 1.1 else .7, 0 if t < 1.1 else -.4), kopf=(.05, .15 * q, 0), blinz=False); D['malo'].armL.rotation_euler = (-.05, -.42 * q, 0); sch(D['papa'], lerp(4.6, 2.55, q), -2.4, -.25, T, 0, None, (-.5, -.5), kopf=(.22, 0, .04 * math.sin(T * 24)), aR=(.12, .30 * q), aL=(.05, .1)); fahrt(t, 2.8, ((-.6, -11.0, 4.0), (-.5, 0, 4.6)), ((.2, -14.6, 3.2), (.6, 0, 6.2)), 58, .05, None, None, 1)
start(1.0)
