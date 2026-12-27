"""NEVER Tell Him Your Name, Teil 1 (510)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.inkwelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
F0 = blatt_(''); FQ = blatt_('?', 980); LE = 'LENA'
def halten(D, T, x, y, z, buch=None, seite=None, auf=.92, gr=1.0, feder=None, neig=(.30, .5, 0), br=(-.45, 0, -.2)):
    """Buch in der linken Hand (bildrechts), Feder in der rechten"""
    if buch: D['buch'].pose(buch, br, auf, gr, re=seite); D['t'].arm(1, (buch[0] + .7, buch[1] + .75, buch[2] - 1.0 * gr))
    if feder: D['t'].arm(-1, D['feder'].pose(feder, neig))
@shot('stadt', 0.0, *HAUS, 't', 'f', 'b', 'lena')
def s01(D, t, T):
    k = Z('S01~name') - .12; q = ein(t, 0, k + .3); D['t'].pose(.15, 2.9, 0, 0, .82 + .10 * q, (-.28 + .05 * math.sin(T * 7), 0, .10), T, wort_(t, LE, k, .32, 430) if t >= k else FQ); halten(D, T, 0, 0, 0, (2.75, -1.1, 5.0), seite_(), feder=(-1.55, -1.7, 4.4 + .08 * math.sin(T * 9))); steh(D['lena'], -.1, -3.7, .12, T, 1, 'schock', (.0, .5), kopf=(-.16, .08 * math.sin(T * 14), 0), aL=(.5, .9 + .1 * math.sin(T * 16)), aR=(.5, .9 + .1 * math.sin(T * 17))); fahrt(t, 1.5, ((1.5, -14.6, 3.0), (.15, 0, 4.9)), ((.6, -12.4, 3.2), (.2, 0, 5.1)), 52, .05, 4, None, 1.4, wucht=2)
@shot('stadt', 'S02', 'f', 'b')
def s02(D, t, T):
    w = Z('S02~writes') - Z('S02') - .05; u = klemm((t - w) / .62); n = min(4, int(u * 4.3)); D['buch'].pose((0, 0, 4), (-.25, 0, .06), 1, 1.6, li=seite_(['TOM', 'IDA', 'PAUL'], 210), re=seite_([LE[:n]], 330) if n else seite_()); x = .75 + 1.35 * u; D['feder'].pose((x, -.42, 4.15 + .28 * math.sin(u * 26) * (0 < u < 1)), (.55, .55, .1), 1.0); fahrt(t, 1.5, ((-.6, -7.8, 4.7), (.35, 0, 4.4)), ((.5, -6.4, 4.5), (.75, 0, 4.35)), 46, -.03, 3, None, .8)
@shot('stadt', 'S02~you', *HAUS, 'lena', 'pf', 'sprw')
def s02b(D, t, T):
    w = Z('S02~never') - Z('S02~you'); q = ein(t, w - .25, w + .55); D['pf'].location = (0, -1.5, .04); D['pf'].scale = (.35 + .75 * ein(t, 0, w + .1),) * 2 + (1,); steh(D['lena'], 0, -1.5, .5 * math.sin(T * 2) * .3, T, 1, 'schock', (0, .4), kopf=(-.25, .2 * math.sin(T * 9), .1), aL=(2.6 + .25 * math.sin(T * 19), .35), aR=(2.7 + .25 * math.cos(T * 17), .35), z=-1.0 * ein(t, 0, w - .2) - 6.4 * q); D['spr'].pose((0, -1.6, .1), t - w - .42, 3.4, 7.5, 0); fahrt(t, 1.6, ((-1.4, -13.0, 4.2), (0, 0, 2.6)), ((-.2, -11.6, 3.6), (0, 0, 2.0)), 48, .03, 3, None, 1)
@shot('foto', 'S03', 'W', 'lena', 'lmama', 'lpapa')
def s03(D, t, T):
    w = Z('S03~blank') - Z('S03') - .12; q = ein(t, w, w + .35); a = .5 * math.sin((t - w) * 30) * math.exp(-(t - w) * 7) * .10 * (t > w)
    for k, x, y, d, au in (('lmama', -1.55, 5.45, .2, 'froh'), ('lpapa', 1.6, 5.45, -.2, 'froh')): steh(D[k], x, y, d, 0, 1, au if t < w + .15 else 'neutral', kopf=(0, 0, -.08 if x < 0 else .08), z=.55 - (0 if k == 'lmama' else .1), aL=(.75, -.35) if x < 0 else (.1, .1), aR=(.1, .1) if x < 0 else (.75, -.35), blinz=False)
    steh(D['lena'], 0, 4.75, 0, 0, 1, 'froh', kopf=(0, 0, .1), z=1.75 - 5.6 * q, blinz=False, aL=(.2, .4), aR=(.2, .4)); zeig(D['lena'].w, q < .98); D['W'].rotation_euler = (0, a, 0); fahrt(t, 1.6, ((1.8, -7.0, 5.6), (0, 5, 4.9)), ((.4, -5.6, 5.2), (0, 5, 4.8)), 50, -.03, 6, None, .8)
@shot('foto', 'S04', 'W', 'lmama', 'lpapa', 'fr2', 'stief')
def s04(D, t, T):
    w = Z('S04~forgets') - Z('S04') - .05; [steh(D[k], x, 5.45, d, 0, 1, 'neutral', z=z, aL=(.75, -.35) if x < 0 else (.1, .1), aR=(.1, .1) if x < 0 else (.75, -.35), blinz=False) for k, x, d, z in (('lmama', -1.55, .2, .55), ('lpapa', 1.6, -.2, .45))]; s = ein(t, w, w + .18) - .0; steh(D['fr2'], .1, -.6, .1, T, 2, 'neutral' if t < w else 'schief', (.1, -.5 if t < w else 0), kopf=(.18 * (1 - s), .1, .16 * s), aL=(1.25 - .1 * s, -.1 + .75 * s), aR=(1.25 - .1 * s, -.1 + .75 * s)); d = klemm((t - w) / .4); setz(D['stief'], (.12, -2.5, 2.55 - 2.6 * d * d), .52, (0, .7 * d, .1)); fahrt(t, 1.6, ((-1.4, -11.8, 4.0), (0, 0, 3.6)), ((-.5, -10.2, 4.0), (.05, 0, 3.6)), 46, .03, 2.6, None, .8)
@shot('stadt', 'S05', *HAUS, 't', 'f', 'b')
def s05(D, t, T):
    k = Z('S05~knocks') - Z('S05'); q = klemm(t / (k + .05)); q = 1 - (1 - q) ** 1.6; x = lerp(-9.5, -.9, q); st = abs(math.sin(t * 5.2)) * (1 - q ** 3); d = lerp(1.35, 2.75, ein(t, k - .55, k - .05)); D['t'].pose(x, 2.6 + 1.2 * q, .22 * st, d, .14 + .22 * q, (.1, .25 * math.sin(t * 2.4), .1), T, F0, kipp=.05 * math.sin(t * 5.2) * (1 - q)); kl = .45 * max(0, math.sin((t - k) * 17)) * (t > k - .05); D['buch'].pose((x + 2.1 - .8 * q, 1.0 + .9 * q, 3.2), (0, .25, .5), .06, .9); D['t'].arm(1, (x + (1.9 - .8 * q), 1.4 + .9 * q, 3.9)); (D['t'].arm(-1, (.35, 6.4 - 1.0 * kl, 4.6)) if t > k - .3 else D['t'].arm(-1, (x - 1.2, 1.6, 4.1 + .5 * math.sin(t * 5.2)))); setz(D['feder'], (0, 0, -40)); fahrt(t, 3.0, ((-7.4, -17.5, 2.6), (-6.4, 3, 5.0)), ((2.0, -16.4, 3.6), (-.2, 4, 5.0)), 52, .02, 5, None, 1)
@shot('stadt', 'S06', *HAUS, 't')
def s06(D, t, T): q = ein(t, .05, 1.0); D['t'].pose(0, .6, 0, .12, 0, (.10, -.05, 0), T, F0); D['t'].arm(1, (2.2, -.4, 3.6)); fahrt(t, 1.1, ((2.6, -9.5, 1.3), (0, .5, 2.0)), ((1.2, -12.5, 1.6), (0, .5, 8.0)), 56, .06, 6, None, 1)
@shot('stadt', 'S06~no', *HAUS, 't')
def s06b(D, t, T): D['t'].pose(0, .6, 0, 0, .10, (.12, .18 - .22 * ein(t, 0, .7), .10), T, F0); D['t'].arm(-1, (-1.15, -.75, 9.0)); fahrt(t, 1.1, ((-1.2, -6.4, 8.7), (0, 0, 9.2)), ((-.3, -3.6, 8.9), (0, 0, 9.15)), 46, -.04, 2.6, None, .8)
@shot('stadt', 'S07', *HAUS, 't', 'b')
def s07(D, t, T): w = Z('S07~what') - Z('S07') - .1; D['t'].pose(0, 1.2, 0, 0, .50 + .22 * ein(t, 0, w + .4), (.0, .0, .16 * math.sin(t * 2.2)), T, FQ if t >= w else F0); D['buch'].pose((2.5, -1.6, 4.9), (-.5, 0, -.3), .9, 1.0, re=seite_(), li=seite_()); D['t'].arm(1, (3.2, -.8, 4.0)); D['t'].arm(-1, (-2.0, -3.3 + .3 * math.sin(T * 4), 4.9)); fahrt(t, 2.2, ((-1.6, -13.2, 2.8), (.1, 0, 5.6)), ((-.2, -9.6, 3.4), (.2, 0, 6.4)), 50, .03, 3, None, .9)
@shot('stadt', 'S08', *HAUS, 't', 'uhr')
def s08(D, t, T):
    w = Z('S08~sunrise') - Z('S08'); q = ein(t, .1, w); s = .10 * math.sin(T * 2.4); D['t'].pose(.9, 2.6, 0, -.1, .30, (.25, -.35, .05), T, F0); u = (-1.3 + 1.5 * s, -1.4, 5.0); D['uhr'].location = u; D['uhr'].scale = (1, 1, 1); D['uhr'].rotation_euler = (0, s, 0); D['uh'].rotation_euler = (0, TAU * (6 * q - .02), 0); D['um'].rotation_euler = (0, TAU * (5 * q), 0); D['t'].arm(-1, (-1.3 - .2 * s, -1.25, 8.3)); D['t'].arm(1, (1.2, -1.6, 4.4)); fahrt(t, 2.1, ((1.8, -14.0, 4.6), (-.1, 0, 6.0)), ((-.3, -11.0, 5.0), (-.6, 0, 5.9)), 48, -.03, 3, None, .9)
@shot('stube', 'S09', 'oma', 'f', 'h')
def s09(D, t, T):
    a = math.sin(T * 13); steh(D['oma'], 0, 3.1, 0, T, 2, 'ernst', (.1 * a, -.6), kopf=(.28, .06 * a, 0), aL=(1.1, -.2), aR=(1.25 + .05 * a, -.42)); D['heft'].pose((0, 1.0, 2.75), (-1.15, 0, 0), 1, .62, li=seite_(['X X X'], 200), re=seite_(['X X'], 200)); D['feder'].pose((.35 + .22 * math.sin(T * 5), .55 , 2.98), (.25, -.45 + .15 * a, 0), .52); fahrt(t, 2.4, ((-2.2, -9.4, 5.6), (0, 2, 3.6)), ((.5, -7.6, 5.0), (.05, 2, 3.8)), 46, .02, 2.8, None, .8)
def zettel(D, t, n, hoch, zoom=(6.9, 6.0), roll=.05):
    D['blatt'].bild(liste_(n)); setz(D['bl'], (0, -3, 5.0), 1, (-.10, 0, .04 * math.sin(t * 2))); fahrt(t, 1.0, ((.3, -3 - zoom[0], hoch[0]), (0, -3, hoch[0])), ((0, -3 - zoom[1], hoch[1]), (0, -3, hoch[1])), 46, roll, 6, None, .7)
@shot('stube', 'S10', 'bl')
def s10(D, t, T): zettel(D, t, 1 if t > .42 else 0, (6.1, 6.2))
@shot('stadt', 'S11', *HAUS, 't', 'b', 'mann', 'welle', 'sprw')
def s11(D, t, T):
    w = Z('S11~hates') - Z('S11') - .05; q = klemm((t - w) / .42); k = 1 - (1 - q) ** 2; D['t'].pose(1.9, 2.4, 0, -.25, .55 + .25 * k, (.0, .0, .12 + .12 * math.sin(T * 40) * (t > w)), T, blatt_('BOB?', 400) if t < w - .15 else blatt_(['BOB?'], 400, fleck=.5) if t < w + .08 else blatt_('', fleck=1.0)); D['buch'].pose((3.4, -.4, 4.4), (-.5, 0, -.4), .9, 1.0); D['t'].arm(1, (3.9, .2, 3.6)); D['t'].arm(-1, (-1.2, -1.2, 5.6 + .8 * k)); steh(D['mann'], -1.9, -1.5, .55, T, 1, 'schief' if t < w - .1 else 'schock', (.5, .5), kopf=(-.2, .2, 0), aL=(1.2, .4) if t < w else (2.6, .3), aR=(.2, .3) if t < w else (2.6, .3)); zeig(D['mann'].w, t < w + .34); D['welle'].location = (-1.9, -1.5, 0); D['welle'].scale = (1.0 + .05 * math.sin(T * 30), 1.15, max(.001, 1.08 * k) if t < w + .75 else max(.02, 1.08 * (1 - klemm((t - w - .75) / .25)))); D['spr'].pose((-1.9, -1.6, 4.6), t - w - .18, 5, 7, 0); fahrt(t, 1.8, ((-3.0, -14.6, 3.6), (0, 0, 4.7)), ((-1.0, -13.4, 3.6), (-.1, 0, 4.7)), 52, .04, 4, None, 1.3)
@shot('stadt', 'S12', *HAUS, 't', 'b', 'lpapa', 'lmama')
def s12(D, t, T): hd = dict(aL=(2.15, -.62), aR=(2.15, -.62)); zt = .035 * math.sin(T * 34); D['t'].pose(.35, 1.9, 0, 0, .62 + .15 * ein(t, 0, 1.0), (0, .0, .32), T, FQ); D['buch'].pose((3.0, -.5, 5.6), (-.5, 0, -.35), .9, .95, re=seite_(), li=seite_()); D['t'].arm(1, (3.6, .1, 4.8)); D['t'].arm(-1, (-2.6, .2, 5.4)); steh(D['lpapa'], -1.35 + zt, -2.6, .1, T, 1, 'angst', (.2, .5), kopf=(-.15, 0, 0), aL=(1.95, -.55), aR=(1.95, -.55)); steh(D['lmama'], 1.35 - zt, -2.6, -.1, T, 3, 'angst', (-.2, .5), kopf=(-.15, 0, 0), aL=(1.95, -.55), aR=(1.95, -.55)); fahrt(t, 1.4, ((1.0, -15.4, 3.4), (.1, 0, 4.6)), ((.3, -13.8, 3.6), (.1, 0, 4.7)), 50, -.03, 4, None, .8)
@shot('stadt', 'S13', *HAUS, 'luecke', 't', 'b', 'sprw')
def s13(D, t, T):
    w = Z('S13~whole') - Z('S13') - .15; q = klemm((t - w) / .78); e = q * q * (3 - 2 * q); H = D['h7']; H.location = (lerp(0, -.6, e), lerp(7.5, .8, e), 2.6 * math.sin(PI * e) + 3.2 * e); H.scale = (max(.001, 1 - .985 * e),) * 3; H.rotation_euler = (.0, 1.1 * e * e + .03 * math.sin(T * 40) * (0 < t < w), 2.2 * e * e); zeig(H, q < 1); z = plopp(t, w + .78, .3) if q >= 1 else 0; D['buch'].maul(True); D['buch'].pose((-.6, .6, 4.4 + .2 * math.sin(T * 20) * (q < 1)), (-.1, 0, 0), (.95 if q < .92 else lerp(.95, .12, klemm((t - w - .72) / .10))), 1.35, li=seite_(), re=seite_()); D['t'].pose(4.0, 1.6, 0, -.55, .3, (.1, -.2, .1), T, F0); D['t'].arm(-1, (.9, .9, 3.6)); D['t'].arm(1, (4.6, 0, 4.2)); D['spr'].pose((-.6, .2, 4.6), t - w - .80, 4, 5); fahrt(t, 1.7, ((-1.6, -17.0, 3.0), (.4, 4, 5.0)), ((-.4, -15.0, 3.6), (.6, 3, 5.0)), 54, .04, 5, None, 1.4)
@shot('stadt', 'S14', 'h5', 'h6', 'h8', 'h9', 'luecke', 'ich')
def s14(D, t, T):
    a, b = Z('S14~six') - Z('S14'), Z('S14~eight') - Z('S14'); q = ein(t, a - .1, b + .15); x = lerp(-8.0, 6.4, q); lauf(D['ich'], x + .6, .2, 1.2, T, 9, .5, 'neutral' if t < b - .2 else 'staunt', kopf=(0, -.9 + .3 * q, 0), saat=3); fahrt(t, 9, ((lerp(-7.4, 7.4, q), -13.6, 3.9), (lerp(-7.2, 7.6, q), 4, 4.0)), ((lerp(-7.4, 7.4, q), -13.6, 3.9), (lerp(-7.2, 7.6, q), 4, 4.0)), 54, .0, 6, None, .7)
@shot('stube', 'S15', 'bl')
def s15(D, t, T): zettel(D, t, 3 if t < Z('S15~polite') - Z('S15') - .1 else 9, (4.6, 3.35), (6.6, 5.0), -.05)
@shot('stadt', 'S16', *HAUS, 't', 'b', 'oma')
def s16(D, t, T): a = math.sin(T * 9); D['t'].pose(1.45, 1.6, 0, -.45, .46 + .06 * math.sin(t * 2), (.12 + .10 * math.sin(T * 5), 0, .14), T, blatt_('...', 700)); D['buch'].pose((3.3, .2, 4.2), (0, .2, -.4), .05, .8); D['t'].arm(1, (3.0, .6, 4.5)); D['t'].arm(-1, (.7, -.7, 5.8)); steh(D['oma'], -1.7, -1.2, .7, T, 1, 'redet' if int(T * 9) % 3 else 'froh_redet', (.5, .5), kopf=(-.18 + .05 * a, .1 * math.sin(T * 6), .06 * a), aL=(1.3 + .5 * a, .5), aR=(1.2 - .5 * a, .7)); fahrt(t, 1.6, ((-2.6, -14.0, 3.4), (-.1, 0, 4.6)), ((-.9, -12.6, 3.6), (-.1, 0, 4.7)), 50, .03, 4, None, .8)
@shot('schule', 'S17', 'ich')
def s17(D, t, T): w = Z('S17~stutter') - Z('S17'); steh(D['ich'], 0, 2.2, 0, T, 0, rdn(T, 'redet', 'neutral') if t < w else 'schief', (.1, -.1 if t > w else .1), kopf=(.02 + .10 * ein(t, w, w + .3), 0, .06), aL=(.7, -.1), aR=(.7, -.1)); fahrt(t, 1.9, ((-1.0, -8.4, 3.6), (0, 2, 3.6)), ((-.2, -5.8, 3.7), (0, 2, 3.6)), 44, .02, 2.6, None, .8)
def rdn(T, a, b): return a if int(T * 7) % 2 else b
@shot('schule', 'S18', 'ich', 'M')
def s18(D, t, T):
    d = Z('S18.ende') - Z('S18'); n = 5; steh(D['ich'], 0, 2.2, .0, T, 0, 'zu' if int(t * 5) % 2 else 'redet', kopf=(.05 + .09 * abs(math.sin(t * 5 * PI)), 0, .05 * math.sin(t * 9)), aL=(.8 + .1 * math.sin(T * 15), .1), aR=(.8 + .1 * math.cos(T * 15), .1))
    for i, p in enumerate(D['M']): u = t - .04 - i * d / n * .92; x = (-1.9, 1.7, -.55, 2.6, -2.7)[i]; f = klemm(u / .55); bo = .30 * abs(math.sin((u - .55) * 9)) * math.exp(-(u - .55) * 4) if u > .55 else 0; setz(p, (x * f, .6 - 1.6 * f, 3.35 + 2.6 * math.sin(PI * f) * .7 - 2.75 * f * f + bo), .25 + .75 * plopp(u, 0, .3) if u > 0 else 0, (0, (.5 + .3 * i) * f * (-1) ** i, .2 * (-1) ** i))
    fahrt(t, d + .4, ((.9, -9.6, 3.6), (0, 1, 3.0)), ((.1, -11.2, 3.9), (0, 1, 2.8)), 46, -.02, 3, None, .8)
@shot('schule', 'S19', 'ich', 'k1', 'k2', 'k3', 'M')
def s19(D, t, T):
    [setz(p, ((-3.2, 3.1, -1.6, 2.2, .5)[i], -1.2 - .3 * i, .62), .8, (0, .4 * (-1) ** i, .3 * i)) for i, p in enumerate(D['M'])]; q = ein(t, .25, .9); steh(D['ich'], 0, 2.6, 0, T, 0, 'traurig', (0, -.5), kopf=(.2 * q, 0, 0), aL=(.05, .02), aR=(.05, .02), hoch=-.02)
    for i, (k, x, y, d, s) in enumerate((('k1', -2.25, 1.5, 1.0, -1), ('k2', 2.25, 1.6, -1.0, 1), ('k3', 1.05, 4.3, -.3, 1))): p = plopp(t, .05 + .22 * i, .35); a = math.sin(T * 10 + i * 2); steh(D[k], x + s * 3.0 * (1 - p), y, d, T, i + 5, 'froh_redet' if int(T * 7 + i) % 2 else 'redet', ((.4 * -s), 0), kopf=(.08 * a, 0, .08 * a), aL=(1.3 + .3 * a, .2), aR=(1.3 - .3 * a, .2), hoch=.08 * abs(a), z=.9 if k == 'k3' else 0)
    fahrt(t, 1.9, ((-1.2, -12.6, 4.6), (0, 2, 3.5)), ((.2, -10.6, 4.2), (0, 2, 3.5)), 50, .03, 3.4, None, .9)
@shot('kueche', 'S20', 'ich', 'mama', 'oma', 'T')
def s20(D, t, T):
    w = Z('S20~one') - Z('S20'); q = ein(t, w - .3, w + .25); sitz(D['ich'], -3.3, 1.5, 1.25, 'neutral', T, 0, kopf=(0, -.2 - .5 * q, 0), blick=(-.3, .2), aL=(1.0, 0), aR=(1.0, 0)); sitz(D['oma'], -1.3, 4.1, .25, 'laecheln', T, 4, kopf=(0, -.1, 0), aL=(1.0, 0), aR=(1.0, 0)); steh(D['mama'], 3.75 , 3.3 - .4 * q, -1.1, T, 2, 'laecheln', (-.2, -.4), kopf=(.14, 0, 0), aL=(1.25 - .2 * q, -.2), aR=(1.25 - .25 * q, -.2)); P = D['T']; P[2].location = (lerp(2.55, 1.75, q), 1.4 + .9 * (1 - q), 2.07 + 1.1 * (1 - q)); fahrt(t, 2.6, ((-2.2, -13.6, 6.4), (0, 2, 2.9)), ((1.0, -11.4, 5.8), (.5, 2, 2.9)), 50, .02, 3.6, None, .8)
@shot('kueche', 'S21', 'mama', 'T')
def s21(D, t, T): D['T'][2].location = (1.75, 1.4, 2.07); q = ein(t, .5, 1.1); steh(D['mama'], 3.9, 2.9, -1.05, T, 0, 'laecheln' if t < .55 else 'traurig', (-.3 + .3 * q, -.5), kopf=(.22 - .05 * q, -.0, .12 * q), aL=(.9, -.3), aR=(.4 + .5 * q, -.1)); fahrt(t, 1.6, ((-1.8, -7.4, 5.0), (2.6, 2.4, 3.6)), ((-.4, -5.6, 4.8), (3.0, 2.6, 3.9)), 46, -.02, 2.6, None, .7)
@shot('diele', 'S22', 'tuer', 'ich')
def s22(D, t, T):
    k = Z('S22~knocked') - Z('S22'); s = sum(math.exp(-(t - a) * 16) * (t > a) for a in (0.02, .26, .50, k, k + .22, k + .44)); tuer_(D, .06 * s * math.sin(t * 90)); D['tuer'].location.y = 4.1 - .16 * s; steh(D['ich'], .9, -2.4 - .5 * ein(t, k, k + .4), 2.75 - 2.2 * ein(t, k + .5, k + .85), T, 1, 'schock', (.0, .2), kopf=(-.1, 0, 0), aL=(.3 + .8 * s, .4), aR=(.3 + .8 * s, .4), hoch=.25 * s * (t > k - .1)); fahrt(t, 2.0, ((-2.2, -12.6, 3.0 + .15 * s), (0, 3, 3.7)), ((-.8, -10.4, 3.4), (.15, 3, 3.7)), 50, .05, 3.4, None, 1.2)
@shot('diele', 'S23', 'tuer', 'ich', 't')
def s23(D, t, T):
    w = Z('S23~down') - Z('S23'); q = ein(t, .15, w + .35); tuer_(D, OFFEN * ein(t, -.2, .35)); D['t'].pose(0, 8.6 - .9 * q, 0, 0, .15 + 1.12 * q, (.25 - .95 * q, 0, .14 * math.sin(t * 3)), T, F0); D['t'].arm(-1, (-1.85, 3.6, 4.7) if q > .25 else (-1.9, 6.6, 4.2)); D['t'].arm(1, (1.85, 3.6, 3.4) if q > .4 else (1.9, 6.6, 4.2)); steh(D['ich'], 1.15, -2.6, 2.75, T, 1, 'schock', kopf=(-.25 * q, 0, 0), aL=(.15, .15), aR=(.15, .15)); fahrt(t, 1.8, ((-1.7, -13.4, 3.0), (0, 4, 4.4)), ((-1.0, -11.4, 3.4), (0, 3, 4.4)), 50, -.03, 4, None, .9)
@shot('diele', 'S24', 'tuer', 't')
def s24(D, t, T): tuer_(D, OFFEN); D['t'].pose(0, 7.7, 0, 0, 1.27, (-.70, .0, .14 * math.sin(t * 3)), T, FQ if t > .12 else F0); D['t'].arm(-1, (-1.85, 3.6, 4.7)); D['t'].arm(1, (1.85, 3.6, 3.4)); h = D['t'].welt((0, -.05, 4.3)); fahrt(t, 1.3, ((-1.1, -5.4, 4.4), tuple(h)), ((-.1, -1.6, 4.7), tuple(h)), 46, .05, 2.6, None, 1)
@shot('diele', 'S25', 'ich', 't', 'tuer', 'f')
def s25(D, t, T):
    w = Z('S25~deep') - Z('S25'); q = ein(t, w - .25, w + .75); tuer_(D, OFFEN); steh(D['ich'], .0, -1.6, .10, T, 1, 'angst' if t < w - .2 else 'zu', (0, .5), kopf=(-.10 - .16 * q, 0, 0), aL=(.12, .10 + .16 * q), aR=(.12, .10 + .16 * q), blinz=False); D['ich'].rumpf.scale = (1 + .05 * q, 1 + .12 * q, 1 + .05 * q); D['t'].pose(-.2, 7.4, 0, 0, 1.22, (-.6, 0, .1), T, FQ); D['t'].arm(1, (1.85, 3.6, 3.4)); D['t'].arm(-1, D['feder'].pose((-1.55, -.2, 4.5 - .4 * q), (-.45, .35, 0), 1.1)); fahrt(t, 2.6, ((1.2, -10.4, 3.4), (0, 0, 3.9)), ((.2, -7.8, 3.6), (0, 0, 3.9)), 46, .02, 3, None, .6)
start(1.2)
