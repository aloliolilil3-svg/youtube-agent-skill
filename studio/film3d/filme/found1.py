"""Everybody Wants to Be Found FIRST, Teil 1 (530)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.foundwelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
rd = lambda T, a, b: a if int(T * 7) % 2 else b
JUB = lambda T, i: dict(aL=(2.5 + .25 * math.sin(T * 9 + i), .45), aR=(2.5 + .25 * math.cos(T * 8 + i), .45), hoch=.22 * abs(math.sin(T * 7 + i * 1.3)))
def hut_(D, an): zeig(D['hut'], an)
def bild_(D, *an): [zeig(o, k in an) for k, o in D['z'].bilder.items()]
ALT = ('a', 'b', 'c', 'd')
@shot('platz', 0.0, 'zw', 'fass', 'tom')
def s01(D, t, T):
    w = Z('S01~gone') - .05; q = ein(t, w, w + .30); z = D['z']; bild_(D, *ALT); z.pose(.2, 3.0, 0, 0, .62 + .10 * ein(t, 0, w), (-.05, .05 * math.sin(T * 5), .08), T, 1.0); setz(D['fass'], (-.3, -2.4, 0), 1.0, (0, .05 * math.sin(T * 30) * (t < w + .5), 0)); zeig(D['deckel'], True); setz(D['deckel'], (1.0 * ein(t, w - .1, w + .2), 0, 5.6 * 0 + 2.45 + 2.2 * ein(t, w - .1, w + .15) - 4.4 * ein(t, w + .15, w + .5)), 1, (0, 1.4 * ein(t, w - .1, w + .3), 0)) if t > w - .1 else setz(D['deckel'], (0, .75, 2.62), 1, (-.45, 0, 0)); up = 9.5 * q * q; steh(D['tom'], -.3, -2.5, .05 + 3 * q, T, 2, 'schock' if t > w else 'angst', (0, .85), kopf=(-.28, .06 * math.sin(T * 15), 0), aL=(2.2, .5) if t > w else (1.0, .2), aR=(2.2, .5) if t > w else (1.0, .2), z=.55 + up); h = 6.6 - 1.15 * ein(t, .1, w); z.arm(1, (.55, -2.3, h + up * .98 + .2), (1, .2, .8)); fahrt(t, 1.8, ((1.6, -15.2, 3.2), (.0, 0, 4.7)), ((.4, -12.6, 3.6), (.0, 0, 5.0)), 52, .04, 4, None, 1.2, wucht=2)
def leute(D, T, au='angst', jub=False, xs=None):
    P = xs or ((-3.6, -.6), (-1.9, -2.0), (3.6, -.4), (-.2, -3.2), (1.6, -2.4), (.2, -.4))
    for i, (k, (x, y)) in enumerate(zip(LEUTE, P)): steh(D[k], x, y, -.12 * x + .05 * math.sin(T * 2 + i), T, i, au if isinstance(au, str) else au[i % len(au)], kopf=(-.10, .1 * math.sin(T * 1.7 + i), 0), **(JUB(T, i) if jub else {}))
@shot('platz', 'S02', *LEUTE, 'hundw')
def s02(D, t, T): leute(D, T, ('angst', 'ernst', 'traurig')); D['hund'].pose(3.0, -3.4, 0, -.3, T, 0, (0, .1 * math.sin(T), 0), sitz=1.0, wedel=.1); fahrt(t, 2.2, ((-2.4, -20.0, 5.4), (0, 0, 3.8)), ((-.6, -17.0, 4.4), (0, 0, 3.7)), 50, -.03, 4, None, .8)
@shot('platz', 'S03', 'zw')
def s03(D, t, T): q = ein(t, .0, 1.3); bild_(D, *ALT); D['z'].pose(6.6, 19.5, -9.0 + 10.5 * q, -.25, .10, (.05, .1, .05), T, 1.0, gr=1.8); fahrt(t, 2.0, ((-1.0, -12.5, 2.2), (2.2, 10, 9.0)), ((-.2, -9.5, 2.4), (3.6, 10, 11.2)), 58, .03, None, None, .8)
@shot('platz', 'S04', 'zw')
def s04(D, t, T): bild_(D, *ALT); n = int(20 * klemm((t - .35) / 1.4)); D['z'].pose(0, 2.0, 0, .05, .10, (.10, 0, .08 * math.sin(t * 2)), T, 1.0, n); fahrt(t, 2.3, ((-1.4, -6.2, 8.4), (0, 0, 8.6)), ((.6, -12.6, 5.4), (0, 1, 5.2)), 52, -.05, 4, None, .8)
@shot('platz', 'S05', 'zw', 'tonne', 'k2')
def s05(D, t, T): w = Z('S05~everybody') - Z('S05'); q = ein(t, w - .12, w + .2); bild_(D, *ALT); D['z'].pose(1.6, 3.4, 0, -.15, .55, (.05, -.1, .1), T, 1.0); setz(D['tonne'], (-.6 + 1.5 * q, -1.6, 5.2 * q), 1.0, (0, .5 * q, 0)); D['z'].arm(1, (1.3 + 1.5 * q, -1.5, 3.9 + 5.0 * q), (1, .2, .6)); hocke(D['k2'], -.6, -1.7, .1, .9, 'schock' if q > .3 else 'zu', kopf=(-.35 * q, 0, 0), aL=(1.0 + 1.4 * q, .1), aR=(1.0 + 1.4 * q, .1), blick=(.1, .8)); fahrt(t, 1.4, ((-1.8, -13.0, 2.9), (.4, 0, 4.1)), ((-.4, -11.4, 3.0), (.4, 0, 4.5)), 52, .04, 4, None, 1)
@shot('platz', 'S06', 'zw')
def s06(D, t, T): w = Z('S06~keeps') - Z('S06') - .08; z = D['z']; bild_(D, *ALT, *(('tom',) if t > w else ())); s = 1 + 1.6 * (1 - ein(t, w, w + .22)) if t > w else 1; z.bilder['tom'].scale = (s, s, s); z.pose(0, 1.5, 0, .0, .04, (.35, 0, .1), T, 1.0, 20); f = ein(t, w + .04, w + .30); z.arm(1, z.welt((.3 + 4.2 * f, -2.5 + 1.2 * f, .9 - 3.6 * f)), (1, .1, .2)); h = z.welt((0, -1.6, .9)); fahrt(t, 1.7, ((h[0] + 1.2, h[1] - 8.0, h[2] - .6), tuple(h)), ((h[0] + .2, h[1] - 4.6, h[2] - .1), tuple(h)), 48, .05, 3, None, .8)
@shot('platz', 'S07', *LEUTE, 'hundw')
def s07(D, t, T): leute(D, T, ('froh_redet', 'froh'), True); D['hund'].pose(3.4, -3.6, 0, -.3, T, 0, (-.2, 0, 0), sitz=.6, wedel=3); fahrt(t, 1.8, ((2.2, -19.0, 6.2), (0, 0, 3.6)), ((.4, -16.4, 5.0), (0, 0, 3.7)), 50, .04, 4, None, 1)
@shot('platz', 'S08', 'baecker')
def s08(D, t, T): r = math.sin(T * 34); steh(D['baecker'], 0, -1, .12 * r, T, 0, rd(T, 'froh', 'froh_redet'), kopf=(0, .10 * math.sin(T * 26), .08 * r), aL=(1.5 + .4 * r, .7), aR=(1.5 - .4 * r, .7), hoch=.10 * abs(r)); [setattr(g, 'rotation_euler', (.5 * math.sin(T * 40 + i), .5 * math.cos(T * 37 + i * 2), 0)) for i, g in enumerate(D['gl'])]; fahrt(t, 1.6, ((-1.6, -11.2, 4.0), (0, 0, 3.9)), ((.2, -8.8, 4.0), (0, 0, 4.1)), 48, -.04, 3, None, .9)
@shot('platz', 'S09', 'zw', 'lehrerin')
def s09(D, t, T): bild_(D, *ALT); D['z'].pose(1.2, 2.2, 0, -.1, .30, (.30, -.25, .22 * ein(t, .3, .7)), T, 1.0); lauf_ = ein(t, 0, .4); steh(D['lehrerin'], lerp(-4.0, -1.0, lauf_), -.7, 1.9, T, 1, 'genuss', kopf=(.05, .2, .15), aL=(1.5, -.35), aR=(1.5, -.35)); fahrt(t, 1.6, ((-3.6, -14.6, 3.4), (.1, 0, 4.9)), ((-2.0, -12.2, 3.8), (.2, 0, 5.0)), 50, .03, 4, None, .9)
@shot('platz', 'S10', 'held', 'tom', 'zw')
def s10(D, t, T):
    hut_(D, 0); w = Z('S10~tom') - Z('S10') - .10; q = ein(t, w, w + .28); bild_(D, *ALT); z = D['z']; z.pose(-1.4, 4.4, 0, .1, .75, (0, .2, 0), T, 1.0); steh(D['held'], 1.15, -1.6, -.25 - .5 * ein(t, w, w + .3), T, 1, 'froh' if t < w else 'schock', (0, 0) if t < w else (-.4, .6), kopf=(0, -.05, .06) if t < w else (-.25, -.3, 0), aL=(.1, .1) if t < w else (1.6, .5), aR=(.6, .5) if t < w else (1.6, .3)); steh(D['tom'], -1.15, -1.6, .15 + 2 * q, T, 2, 'froh' if t < w else 'schock', kopf=(0, .1, -.05), aL=(1.0, .7) if t < w else (2.5, .4), aR=(.1, .1) if t < w else (2.5, .4), z=9.5 * q * q); z.arm(1, (-.9, -1.4, lerp(9.0, 5.0, ein(t, w - .3, w)) + 9.5 * q * q), (.8, .3, .9)); fahrt(t, 2.0, ((1.2, -13.6, 3.6), (0, 0, 3.9)), ((.2, -11.4, 3.4), (0, 0, 4.1)), 48, -.03, 4, None, .9)
@shot('platz', 'S11', 'fass', 'tom')
def s11(D, t, T): zeig(D['deckel'], True); q = ein(t, .25, .55); setz(D['fass'], (0, -2, 0)); setz(D['deckel'], (1.5 * q, .3 * q, 2.45 + .9 * q), 1, (0, .9 * q, 0)); a = .10 * math.sin(T * 2.4); steh(D['tom'], 0, -2.1, 0, T, 2, 'genuss' if math.sin(T * 2.4) > 0 else 'zu', kopf=(.12 + a * .5, .1, .42), blinz=False, aL=(.9, -.2), aR=(.9, -.2), z=.35 + .10 * a); fahrt(t, 1.8, ((-1.8, -9.6, 6.2), (0, -1.6, 3.4)), ((-.4, -7.2, 5.6), (0, -1.6, 3.8)), 48, .04, 3, None, .8)
@shot('platz', 'S12', 'held')
def s12(D, t, T): hut_(D, 0); steh(D['held'], 0, -1.2, .05, T, 1, 'ernst' if t < .7 else 'traurig', kopf=(.05, 0, .10), aL=(.15, .15), aR=(.15, .15)); fahrt(t, 1.4, ((1.2, -9.4, 3.4), (0, 0, 3.4)), ((.1, -6.4, 3.6), (0, 0, 3.7)), 46, .03, 2.8, None, .8)
@shot('platz', 'S13', 'held', 'k1', 'k3')
def s13(D, t, T): hut_(D, 0); w = math.sin(t * 11); steh(D['held'], 0, -.2, .02, T, 1, rd(T, 'froh_redet', 'schief') if t < .9 else 'traurig', kopf=(-.1, .3 * math.sin(t * 5), 0), aL=(2.5 + .3 * w, .3) if t < .9 else (.1, .1), aR=(2.5 - .3 * w, .3) if t < .9 else (.1, .1)); steh(D['k1'], -2.3, -1.4, 1.25, T, 2, rd(T, 'froh_redet', 'froh'), kopf=(0, .1, 0), aL=(1.2 + .3 * math.sin(T * 8), .1)); steh(D['k3'], 2.3, -1.4, -1.25, T, 3, rd(T + .1, 'froh', 'froh_redet'), kopf=(0, -.1, 0), aR=(1.2 + .3 * math.cos(T * 8), .1)); fahrt(t, 1.6, ((-.8, -12.4, 3.6), (0, 0, 3.3)), ((.3, -10.4, 3.4), (0, 0, 3.4)), 48, -.03, 4, None, .8)
@shot('tagstr', 'S14', 'held')
def s14(D, t, T):
    w = Z('S14~open') - Z('S14'); q = klemm(t / w); b = t - w; [setattr(p, 'location', (v * 1.03, 5.0, 0)) for v, p in zip((-1, 1), D['tueren'])]; x = lerp(-.6, 0, q)
    if b < 0: lauf(D['held'], x, lerp(-1.6, 3.9, q), PI + .05, T, 11, .7, 'neutral')
    else: steh(D['held'], 0, 3.9 - .9 * ein(b, 0, .2), PI + .4 * math.sin(b * 9) * math.exp(-b * 4), T, 1, 'muede', kopf=(-.35 * math.exp(-b * 5), .3 * math.sin(b * 10) * math.exp(-b * 3), 0), aL=(1.6 * ein(b, .1, .3), .1), aR=(1.6 * ein(b, .1, .3), .1))
    fahrt(t, 1.8, ((-3.4, -10.6, 4.4), (0, 3, 3.6)), ((-2.0, -7.2, 4.0), (0, 4, 3.5)), 50, .03, 4, None, .8)
@shot('tagstr', 'S15', 'held', 'bus', 'halt')
def s15(D, t, T):
    w = Z('S15~drives') - Z('S15') - .1; x = -22 + 34 * (t - w + .35) / .85; D['bus'].location = (x, 1.4, .06 * abs(math.sin(T * 18))); D['bus'].scale = (1.12, 1.0, .95) if t < w + .5 else (1, 1, 1); [setattr(r, 'rotation_euler', (0, x / .95, 0)) for r in D['raeder']]; n = t > w + .30
    steh(D['held'], -.9, -2.0, .25 if not n else .9, T, 1, 'froh_redet' if not n else 'schock', kopf=(-.05, -.5 if not n else .5, 0), aL=(.2, .1) if not n else (.7, .5), aR=(2.6 + .3 * math.sin(t * 16), .3) if not n else (.7, .5), kipp=(0, .16 * math.exp(-max(0, t - w - .3) * 4)) if n else (0, 0)); fahrt(t, 1.8, ((1.4, -13.6, 3.4), (0, 0, 3.4)), ((.4, -12.0, 3.2), (0, 0, 3.4)), 50, -.03, 4, None, 1.2)
@shot('wohnz', 'S16', 'held', 'opa', 'zeit')
def s16(D, t, T):
    w = Z('S16~sat') - Z('S16'); w2 = Z('S16~twice') - Z('S16') - .05; h = 1 - ein(t, w - .25, w) + (ein(t, w2 - .22, w2 - .08) - ein(t, w2 - .06, w2 + .08)) * .55; pl = .85 if h < .15 else 1.0; sitz(D['held'], -.25, 1.05, .0, 'neutral' if t < w - .1 else 'schock' if t < w + .5 else 'muede', T, 0, hip=1.62, kopf=(-.1, -.25, .35), aL=(1.5, .5), aR=(1.5, .7)); D['held'].w.scale = (.84, .84, .84 * pl); sitz(D['opa'], .45, .30 - .5 * h, .0, 'neutral' if h > .2 else 'laecheln', T, 3, hip=2.05 + 2.2 * h, kopf=(.12, 0, 0), aL=(1.25, -.35), aR=(1.25, -.35)); p = D['zeit']; p.location = (.45, -1.75 - .5 * h, 3.45 + 2.2 * h); p.rotation_euler = (-.35, 0, 0); fahrt(t, 1.8, ((-2.4, -12.0, 4.8), (0, 1, 3.4)), ((-1.2, -10.0, 4.5), (0, 1, 3.4)), 48, .03, 4, None, .8)
@shot('platz', 'S17', 'held')
def s17(D, t, T): w = Z('S17~lamp') - Z('S17') - .25; q = plopp(t, w, .3); hut_(D, t > w); D['hut'].scale = (max(.01, q),) * 3; steh(D['held'], 0, -1.2, .10, T, 1, 'ernst' if t < w else 'froh', kopf=(0, .06 * math.sin(T * 6), .06), aL=(1.2, .8) if t > w else (.1, .1), aR=(1.2, .8) if t > w else (.1, .1)); fahrt(t, 1.7, ((-1.8, -11.6, 3.4), (0, 0, 3.7)), ((.0, -9.2, 3.8), (0, 0, 4.0)), 48, .04, 3, None, .9)
@shot('platz', 'S18', 'held', 'trom', 'ringw')
def s18(D, t, T): w = Z('S18~trumpet') - Z('S18') - .05; hut_(D, 1); D['hut'].scale = (1,) * 3; b = ein(t, 0, .3); trompe(D, D['held'], 1); D['trom'].scale = (1.15 * (1 + .10 * math.sin(T * 40) * (t > w)),) * 3; steh(D['held'], -.5, -1.0, .62, T, 1, 'zu' if t > w else 'froh', kopf=(-.18 * b, .0, 0), rumpf=(-.10 * (t > w), 0, 0), **trom_an(D['held'])); D['ringe'].pose((t - w) % .5 if t > w else -1, (1.35, -2.6, 4.1), 1.6, .9); fahrt(t, 1.5, ((1.8, -11.4, 3.6), (.2, 0, 3.7)), ((.9, -9.6, 3.6), (.3, 0, 3.8)), 48, -.05, 3, None, 1.1)
def gefunden(D, t, T, k, x, v, au='froh'):
    bild_(D, *ALT, 'tom'); z = D['z']; z.pose(x, 3.2, 0, 0, .55, (.12, 0, .1 * v), T, 1.0); q = ein(t, .0, .22); zeige(z, v, (lerp(x + v * 3, .1, q), -1.0, lerp(8, 6.3, q)))
    if k == 'hund': D['hund'].pose(0, -2.2, 0, .1, T, 0, (-.35, 0, 0), sitz=.2, wedel=4, hoch=.5 * abs(math.sin(t * 11))); D['hund'].w.scale = (1.35,) * 3
    else: steh(D[k], 0, -2.2, .05, T, 1, 'froh_redet' if t > .25 else 'froh', kopf=(-.15, 0, 0), aL=(2.6, .4) if t > .2 else (.4, .2), aR=(2.6, .4) if t > .2 else (.4, .2), hoch=.35 * abs(math.sin((t - .2) * 10)) * (t > .2))
    fahrt(t, 1.0, ((1.3 * v, -13.4, 3.0), (0, 0, 4.9)), ((.2 * v, -11.8, 3.2), (0, 0, 5.1)), 50, .04 * v, 4, None, 1.1)
@shot('platz', 'S19', 'zw', 'baecker')
def s19(D, t, T): gefunden(D, t, T, 'baecker', 1.4, 1)
@shot('platz', 'S19~teacher', 'zw', 'lehrerin')
def s19b(D, t, T): gefunden(D, t, T, 'lehrerin', -1.4, -1)
@shot('platz', 'S19~dog', 'zw', 'hundw')
def s19c(D, t, T): gefunden(D, t, T, 'hund', 1.2, 1)
@shot('platz', 'S20', 'zw', 'held', 'trom', 'fass', 'ringw')
def s20(D, t, T):
    w = Z('S20~trumpet') - Z('S20') - .1; hut_(D, 1); D['hut'].scale = (1,) * 3; bild_(D, *ALT, 'tom'); z = D['z']; z.pose(1.9, 1.4, 0, -.05, .74, (.0, -.05, 0), T, 1.0); zeig(D['deckel'], True); setz(D['deckel'], (0, 0, 2.45)); setz(D['fass'], (-2.5, -1.2, 0), 1.15); trompe(D, D['held'], 1); r = math.sin(T * 42) * (t > w); D['trom'].scale = (1.25 * (1 + .10 * r),) * 3; steh(D['held'], -2.5, -1.3, 1.25, T, 1, 'zu', kopf=(-.22, 0, 0), rumpf=(-.12, 0, .03 * r), z=2.95, **trom_an(D['held'])); u = t - w; D['ringe'].pose(u % .45 if u > 0 else -1, (-.1, -1.9, 7.3), 2.2, 1.3); fahrt(t, 1.9, ((-1.6, -18.0, 5.6), (-.9, 0, 5.4)), ((-.8, -15.6, 5.8), (-.8, 0, 5.8)), 52, .05, 4, None, 1.4)
@shot('platz', 'S21', 'zw', 'held', 'trom')
def s21(D, t, T): hut_(D, 1); D['hut'].scale = (1,) * 3; bild_(D, *ALT, 'tom'); q = klemm(t / 1.5); z = D['z']; z.pose(lerp(-4.6, 5.0, q), .9, 0, 1.15, .22, (.15, 0, .06), T, 1.0, geh=1.0); trompe(D, D['held'], 0); D['trom'].scale = (1.1,) * 3; steh(D['held'], .0, -2.6, .1 + .5 * ein(t, .6, 1.1), T, 1, 'schock' if t < .6 else 'traurig', kopf=(-.1, lerp(-.5, .7, q), .05), aL=(.3, .3), aR=(.25, .15)); fahrt(t, 1.7, ((-.6, -14.8, 3.4), (0, 0, 4.5)), ((.4, -13.2, 3.4), (.2, 0, 4.5)), 52, -.03, 4, None, .9)
@shot('platz', 'S22', 'held', 'trom')
def s22(D, t, T): hut_(D, 1); D['hut'].scale = (1,) * 3; trompe(D, D['held'], 0); steh(D['held'], 0, 0, .3 * math.sin(t * 1.6), T, 1, 'angst', kopf=(-.05, .5 * math.sin(t * 2.2), 0)); fahrt(t, 2.0, ((-.6, -10.4, 5.0), (.6, 2, 5.4)), ((.2, -19.0, 8.0), (1.6, 6, 8.6)), 54, .02, None, None, .6)
@shot('platz', 'S23', 'zw', 'held', 'trom')
def s23(D, t, T):
    hut_(D, 1); D['hut'].scale = (1,) * 3; trompe(D, D['held'], 0); bild_(D, *ALT, 'tom'); w = Z('S23~one') - Z('S23'); q = ein(t, .05, w); z = D['z']; z.pose(.7, 2.6, 0, lerp(2.7, -.05, q), .50 + .16 * ein(t, w, w + 1.2), (.1, lerp(.5, 0, q), .16 * ein(t, w, w + .8)), T, 1.0); f = ein(t, w - .1, w + .25)
    if f > 0: z.arm(1, z.welt((lerp(.6, 2.2, f), lerp(-1.4, -1.9, f), lerp(3.6, 3.9, f))), (.8, -.4, -1))
    steh(D['held'], -2.2, -1.6, 2.6, T, 1, 'schock', kopf=(-.25, 0, 0), aL=(.5, .5), aR=(.5, .5)); fahrt(t, 2.8, ((-1.6, -13.8, 2.8), (.4, 0, 4.6)), ((-.1, -10.4, 3.4), (1.2, 0, 6.6)), 54, .06, 3.6, None, 1)
start(1.3)
