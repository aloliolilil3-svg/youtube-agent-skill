"""Don't Be ALONE at Midnight (550): dunkle Silvester-Story in einem Teil."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.letztwelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
LAUERN = {**NULL, 'huefte': (.42, 0, 0), 'bauch': (.35, 0, 0), 'brust': (.42, 0, 0), 'hals': (-.15, 0, 0), 'kopf': (-.55, 0, 0), 'kiefer': (.10, 0, 0), 'oberarmL': (-1.3, -.30, 0), 'oberarmR': (-1.1, .30, 0), 'unterarmL': (-.35, 0, 0), 'unterarmR': (-.45, 0, 0), 'fingerL': (-.3, 0, 0), 'fingerR': (-.3, 0, 0), 'beinL': (-.75, 0, 0), 'beinR': (-.25, 0, 0), 'wadeL': (.65, 0, 0), 'wadeR': (.45, 0, 0)}
GRIFF = misch(LAUERN, {'oberarmL': (-1.75, .10, 0), 'unterarmL': (-.30, 0, 0), 'fingerL': (.35, 0, 0), 'kiefer': (.75, 0, 0)}, 1)
TRAGEN = {**NULL, 'brust': (.14, 0, 0), 'kiefer': (.05, 0, 0), 'kopf': (.12, 0, .10), 'oberarmL': (-.42, .10, 0), 'unterarmL': (-1.15, 0, 0), 'fingerL': (-.7, 0, 0), 'oberarmR': (-.2, .28, 0), 'unterarmR': (-.45, 0, 0), 'fingerR': (-.4, 0, 0)}
def inhand(D, T, au='angst', dreh_=0.0, z=-.6, s=1.0, kopf=(0, 0, 0), dx=(0, 0, 0)):
    """Ash sitzt in der linken Hand des Riesen"""
    bpy.context.view_layer.update(); p = D['sam'].ort('handL', (1.95 + .62, -.55, 7.75 - 4.55 * 1.38)); F = D['ash']; F.pose(p[0] + dx[0], p[1] + dx[1], z=p[2] + z + dx[2], dreh=dreh_, hoch=-1.35, bL=1.4, bR=1.4, aL=(.9, .4), aR=(.9, .4), kopf=kopf); F.gesichtsbild(au, (0, 0), zu(T, 1)); return p
def paar(F, G, x, y, T, au, d=0.0, ab=3.05, saat=0, kopfa=(0, 0, 0), kopfb=(0, 0, 0)):
    """zwei stehen nebeneinander und halten sich an der Hand"""
    steh(F, x - ab / 2, y, d, T, saat, au[0], aL=(.10, .80), kopf=kopfa); steh(G, x + ab / 2, y, d, T, saat + 1, au[1], aR=(.10, .80), kopf=kopfb)
# ------------------------------------------------ Die Regel
@shot('n', 0.0, 'ash', 'sam', 'samg', 'reihe')
def s01(D, t, T):
    kerze(D, 0, T, 0); q = klemm(t / 1.5) ** 1.4; s = D['sam']; s.pose(-6.0, 25.5 - 9.5 * q, 0, .10, 0, misch(LAUERN, misch(GRIFF, {'brust': (.62, 0, 0), 'kopf': (-.62, 0, .12 * math.sin(T * 26) * q), 'kiefer': (1.0, 0, 0), 'oberarmR': (-1.7, -.10, 0), 'unterarmR': (-.3, 0, 0)}, 1), .2 + .8 * q)); riese(D, T, watt=11000); D['reihe'].location = (0, 2.0, 0); steh(D['ash'], .6, -5.4, .1, T, 0, 'schrei', (0, 0), blinz=False, kopf=(.05, 0, -.12), aL=(1.2, .9), aR=(1.3, .8), rumpf=(-.12, 0, 0)); ges(D, (-3.5, -13, 8), (-.3, 0, 7), 3000); fk(t, 1.6, ((1.2, -13.6, 1.2), (.1, 0, 8.6)), ((.9, -12.2, 1.2), (.1, 0, 9.4)), 66, .05, None, None, 1.0, 2, .12, 1.5)
@shot('n', 'S01~nobody', 'ash', 'reihe')
def s01b(D, t, T):
    kerze(D, .05, T, .5); D['reihe'].location = (0, 2.6, 0); steh(D['ash'], 0, -4.0, .0, T, 0, 'traurig', (.3, .5), aL=(.25, .30), aR=(.9, .2), kopf=(.10, 0, .2)); ges(D, (-3, -10, 6), (0, -3, 3), 900); fk(t, 1.7, ((-2.6, -13.4, 1.8), (.2, 0, 3.7)), ((-1.7, -12.0, 1.9), (.1, 0, 3.7)), 50, -.05, None, None, .8, 2)
@shot('n', 'S02', 'ring')
def s02(D, t, T):
    kerze(D, .45, T); reigen(D, T, .10 * T); ges(D, (0, -10, 12), (0, 8, 4), 2600); fk(t, 2.4, ((-9.0, -10.5, 1.4), (0, 12, 6.8)), ((-5.0, -11.5, 6.5), (0, 12, 6.6)), 64, .04, None, None, .8)
@shot('n', 'S03', 'ring', 'rau_')
def s05(D, t, T):
    d = Z('S04') - Z('S03'); a = Z('S03~dies') - Z('S03'); k = klemm(1 - t / a); kerze(D, .02 + .10 * k, T, .30 + .45 * k + .15 * math.sin(T * 23) * (1 - k)); D['rau'].pose((KX, KY, 4.4), t - a * .4); reigen(D, T, .2); ges(D, (0, 0, 12), (0, 12, 4), 1500); fk(t, d, ((2.4, 4.6, 4.6), (0, 12, 4.9)), ((1.4, 6.2, 4.5), (.1, 12, 4.7)), 52, .05, None, None, .8)
@shot('n', 'S03~comes', 'sam', 'samg', 'ring')
def s05b(D, t, T):
    kerze(D, 0, T, .12); s = D['sam']; q = ein(t, 0, .8); s.pose(3, 52, lerp(-15, -9, q), 0, 0, misch(RUHE, {'kopf': (.2, 0, 0)}, 1)); riese(D, T, watt=3000); welt(D, .7); fk(t, .9, ((-2.4, -8.8, 1.2), (.4, 12, 12.4)), ((-2.2, -8.2, 1.2), (.4, 12, 13.2)), 60, 0, None, None, .7, 0, .08)
@shot('n', 'S04', 'sam', 'samg', 'ring')
def s06(D, t, T):
    kerze(D, 0, T, .10); s = D['sam']; geh(s, 5.0 - 1.2 * t, 47 - 5.5 * t, .06, T, 2.6, .42, misch(RUHE, {'oberarmL': (-.6, -.5, 0), 'kiefer': (.35, 0, 0), 'kopf': (.22, 0, 0)}, 1)); riese(D, T, watt=9000); ges(D, (-12, 2, 20), (2, 40, 24), 16000, (.75, .85, 1)); d = Z('S05') - Z('S04'); fk(t, d, ((-3.2, -9.0, 1.2), (1.6, 12, 11.0)), ((-2.6, -4.5, 1.2), (1.4, 12, 13.0)), 72, -.05, None, None, .9, 0, .16)
@shot('n', 'S05', 'sam', 'samg')
def s07(D, t, T):
    kerze(D, 0, T, .1); s = D['sam']; s.pose(0, 40, 0, 0, 0, misch(RUHE, {'kopf': (.12, .05, .1)}, 1)); haengen(s, T, 1.6); bpy.context.view_layer.update(); p = Vector(s.lat[2].location); D['saml'].location = p + Vector((0, -5, 0)); D['saml'].data.energy = 1500; ges(D, tuple(p + Vector((-6, -12, 4))), tuple(p), 2500); d = Z('S06') - Z('S05'); fk(t, d, (p + Vector((3.8, -10.5, -3.6)), p + Vector((-.6, 0, -2.2))), (p + Vector((1.6, -6.6, -2.6)), p + Vector((-.2, 0, -2.4))), 52, .06, None, None, .6)
# ------------------------------------------------ Ash
@shot('n', 'S06', 'ash', 'ring')
def s08(D, t, T): kerze(D, .5, T); reigen(D, T, .06 * T); steh(D['ash'], 0, -5.2, .06, T, 0, 'ernst', (0, .1), kopf=(.02, 0, -.05)); ges(D, (-3, -10, 6.5), (0, -5, 4), 620); fk(t, 1.0, ((-.8, -10.4, 3.4), (0, 0, 4.3)), ((-.6, -9.5, 3.6), (0, 0, 4.4)), 42, 0, None, None, .5)
@shot('n', 'S07', 'ash', 'ring')
def s09(D, t, T): kerze(D, .5, T); reigen(D, T, .06 * T); steh(D['ash'], -2.6, -7.4, PI - .1, T, 0, 'traurig', aL=(.05, .12), aR=(.05, .12), kopf=(.18, 0, .05)); ges(D, (-8, -9, 6), (-2, -7, 3), 700, (.6, .75, 1)); fk(t, 1.5, ((-3.4, -14.5, 2.4), (-.4, 8, 4.6)), ((-3.6, -15.8, 2.6), (-.4, 8, 4.8)), 52, -.03, None, None, .5)
@shot('n', 'S08', 'ash', 'V', 'ring')
def s11(D, t, T):
    kerze(D, .25, T); q = plopp(t, .05, .4); steh(D['ash'], 0, -8.2, PI, T, 0, 'traurig'); augen(D['ash']); D['ash'].pose(0, -8.2, dreh=PI, aL=(.1, .1), aR=(1.50 * q, .10)); [steh(F, x, y, d, T, i, 'kalt', (.0, .1), kopf=(0, 0, 0)) for i, (F, x, y, d) in enumerate(zip(D['V'], (-3.9, -1.2, 1.5, 4.2), (-1.0, .2, .1, -.9), (.25, .1, -.1, -.25)))]; ges(D, (-4, -9, 7), (0, 0, 4), 1300); fk(t, 1.2, ((.9, -10.6, 5.0), (.9, 0, 2.9)), ((.9, -10.1, 5.0), (.9, 0, 2.9)), 60, .02, None, None, .8)
@shot('n', 'S09', 'V', 'ring')
def s12(D, t, T):
    kerze(D, .25, T); X = (-3.0, -1.0, 1.1, 3.1)
    for i, F in enumerate(D['V']): q = plopp(t, .10 + .22 * i, .22); v = -1 if i < 2 else 1; steh(F, X[i], -3.6 + .5 * (i % 2), 0, T, i, 'kalt' if q > .3 else 'traurig', (-.8 * v * q, 0), kopf=(.05, v * 1.0 * q, 0), aL=(.05, .1), aR=(.05, .1))
    ges(D, (-3, -11, 7), (0, -4, 4), 1000); fk(t, 1.5, ((.4, -10.8, 3.5), (0, 0, 4.0)), ((.3, -9.9, 3.6), (0, 0, 4.0)), 50, 0, None, None, .5)
@shot('n', 'S10', 'ash', 'lily', 'vater', 'ring')
def s13(D, t, T):
    kerze(D, .18, T); q = plopp(t, .2, .5); steh(D['lily'], .3, -2.4, -.35, T, 2, 'laecheln', (-.5, .1), aR=(1.35 * q, .35), aL=(.3, .6), kopf=(-.12, 0, -.25)); steh(D['vater'], 3.5, -.6, .4, T, 1, 'ernst', (.5, 0), aR=(.2, .25), kopf=(0, .6, 0)); steh(D['ash'], -3.0, -2.8, PI / 2 - .35, T, 0, 'neutral', aL=(1.25 * q, .1), kopf=(.1, 0, .1)); ges(D, (-1, -10, 6), (.5, -2, 2.6), 900); fk(t, 1.8, ((.4, -13.0, 2.6), (-.4, 0, 2.9)), ((.2, -11.8, 2.6), (-.4, 0, 2.8)), 48, .03, None, None, .6)
@shot('n', 'S11', 'ash', 'lily', 'vater', 'ring')
def s14(D, t, T):
    kerze(D, .12, T, .8); q = ein(t, .12, .6); steh(D['lily'], .3 + 2.6 * q, -2.4 + .6 * q, -.45, T, 2, 'weint', (-.6, .1), aR=(1.45, .15), aL=(.3, 1.1), kopf=(-.05, 0, -.4), rumpf=(0, .12 * q, 0)); steh(D['vater'], 3.4 + 1.2 * q, -1.2 + .3 * q, -.2, T, 1, 'wut_redet' if int(T * 7) % 2 else 'wut', (-.6, 0), aR=(.2, .42), kopf=(.15, -.5, 0)); steh(D['ash'], -3.0, -2.8, PI / 2 - .3, T, 0, 'traurig', aL=(1.25 - .7 * ein(t, .6, 1.2), .1), kopf=(.1, 0, .1)); ges(D, (0, -10, 6), (2, -2, 3), 1000); fk(t, 1.5, ((-1.0, -13.4, 2.5), (1.2, 0, 3.2)), ((.6, -13.6, 2.7), (2.6, 0, 3.4)), 54, -.05, None, None, .9, 0, .04)
@shot('n', 'S12', 'ring', 'rau_')
def s15(D, t, T):
    a = Z('S12~out') - Z('S12') + .05; an = .45 * (1 - ein(t, a - .1, a + .05)) * (1 + .3 * math.sin(T * 29)); kerze(D, 0, T, an); D['rau'].pose((KX, KY, 3.4), t - a); q = ein(t, a - .05, a + .25); welt(D, 1 - .55 * q); [setattr(b.data, 'energy', 330 * (1 - .9 * q)) for b in D['fackeln']]; ges(D, (-6, 0, 9), (0, 12, 3), 1400 * (1 - .7 * q), (.7, .8, 1)); fk(t, 1.8, ((2.2, 3.0, 3.9), (0, 12, 3.8)), ((1.4, 5.0, 4.0), (0, 12, 4.4)), 46, -.04, None, None, .7)
# ------------------------------------------------ Das Monster wählt
def dunkel_(D, st=.5): welt(D, st); [setattr(b.data, 'energy', 60) for b in D['fackeln']]
@shot('n', 'S13', 'sam', 'samg', 'reihe', 'ash')
def s16(D, t, T):
    kerze(D, 0, T, 0); dunkel_(D, .8); d = Z('S13~stopped') - Z('S13'); q = ein(t, 0, d); s = D['sam']; s.pose(lerp(9, -4, q), 27, 0, lerp(-.2, .05, q), 0, misch(LAUERN, {'kopf': (-.35, 0, lerp(.35, -.1, q)), 'oberarmL': (-.6, -.6, 0), 'oberarmR': (-.6, .6, 0)}, 1)); riese(D, T, watt=11000); D['reihe'].location = (0, 1.4, 0); weg(D['ash']); ges(D, (0, -10, 12), (0, 0, 4), 1800, (1, .8, .5)); fk(t, d, ((-4.6, -9.6, 1.3), (.6, 6, 8.0)), ((-3.0, -9.0, 1.3), (-.2, 6, 8.8)), 72, .04, None, None, .9, 0, .05)
@shot('n', Z('S13~stopped') - .08, 'sam', 'samg', 'ash')
def s16b(D, t, T):
    kerze(D, 0, T, 0); dunkel_(D, .7); s = D['sam']; q = plopp(t, 0, .3); s.pose(-1.0, 17.5, 0, .02, 0, misch(LAUERN, {'kopf': (-.30, 0, .12), 'oberarmL': (-.5, -.75, 0), 'oberarmR': (-.5, .75, 0)}, 1)); riese(D, T, (0, -4.5, 6.5), 3500); steh(D['ash'], .3, -4.4, PI, T, 0, 'schock', kopf=(-.42, 0, 0), aL=(.2, .35), aR=(.2, .35), rumpf=(-.1, 0, 0)); ges(D, (4, -10, 7), (0, 2, 14), 2600); fk(t, 1.4, ((1.0, -10.6, 1.6), (-.1, 2, 9.0)), ((.7, -9.6, 1.6), (-.1, 2, 9.8)), 68, -.04, None, None, .8, 2, .10, 2)
@shot('n', 'S14', 'sam', 'samg', 'lash')
def s17(D, t, T):
    kerze(D, 0, T, 0); dunkel_(D, .8); s = D['sam']; s.pose(0, 40, 0, 0, 0, misch(RUHE, {'kiefer': (.25, 0, 0)}, 1)); haengen(s, T); bpy.context.view_layer.update(); p = Vector(s.ort('kopf', (3.0, -3.2, 9.3))); L = D['lash']; L.location = p; L.scale = (2.1,) * 3; L.rotation_euler = (.03 * math.sin(T * 3), .05 * math.sin(T * 2.3), -.30); D['saml'].location = p + Vector((-3, -5, -1)); D['saml'].data.energy = 2600; ges(D, tuple(p + Vector((-10, -9, 6))), tuple(p + Vector((-6, 0, 0))), 6000); d = Z('S14~name') - Z('S14'); fk(t, d + .1, (p + Vector((-3.6, -17.0, -5.0)), p + Vector((-2.8, 0, -1.6))), (p + Vector((-2.4, -13.0, -3.6)), p + Vector((-1.6, 0, -2.0))), 56, .05, None, None, .7)
@shot('n', 'S14~name', 'lash')
def s17b(D, t, T):
    kerze(D, 0, T, 0); L = D['lash']; p = Vector((0, -30, 60)); L.location = p; L.scale = (2.0,) * 3; L.rotation_euler = (.02 * math.sin(T * 3), .05 * math.sin(T * 2.3), .12 + .06 * math.sin(T * 1.4)); D['saml'].location = p + Vector((0, -4, -2)); D['saml'].data.energy = 250; d = Z('S15') - Z('S14~name'); fk(t, d, (p + Vector((-1.6, -7.6, -2.6)), p + Vector((0, 0, -2.3))), (p + Vector((-.8, -5.0, -2.5)), p + Vector((0, 0, -2.5))), 46, .05, None, None, .5)
@shot('n', 'S15', 'reihe')
def s18(D, t, T): kerze(D, 0, T, 0); D['reihe'].location = (0, 0, 0); b = .06 * math.sin(T * 30); D['reihe'].rotation_euler = (0, 0, .004 * math.sin(T * 40)); ges(D, (-3, -9, 8), (0, 0, 4), 1500, (1, .75, .45)); fk(t, 1.0, ((-3.4, -7.4, 3.4), (.2, 0, 3.8)), ((-1.4, -6.8, 3.4), (1.2, 0, 3.8)), 50, .08, None, None, 1, 0, .10)
@shot('n', 'S16', 'sam', 'samg')
def s19(D, t, T):
    kerze(D, 0, T, 0); dunkel_(D, .8); s = D['sam']; q = plopp(t, .05, .3); s.pose(0, 22, 0, 0, 0, misch(LAUERN, {'kiefer': (.15 + .85 * q, 0, 0), 'kopf': (-.42 - .1 * q, 0, .08 * math.sin(T * 20) * q)}, 1)); riese(D, T, (0, -4.0, 7.2), 1800); p = Vector(s.ort('kopf', (0, -1.6, 9.0))); ges(D, tuple(p + Vector((-7, -10, 5))), tuple(p), 4200); fk(t, .9, (p + Vector((2.0, -11.5, -2.5)), p + Vector((0, 0, .2))), (p + Vector((1.2, -8.0, -2.0)), p + Vector((0, 0, -.2))), 52, -.06, None, None, 1, 0, .22)
@shot('n', 'S17', 'sam', 'samg', 'ash')
def s20(D, t, T):
    kerze(D, 0, T, 0); dunkel_(D, .8); q = ein(t, 0, .6); s = D['sam']; s.pose(-9.5, 22, 0, -.02, 0, misch(LAUERN, GRIFF, 1)); riese(D, T, (0, -5, 6), 6000); steh(D['ash'], 0, -4.6, 0, T, 0, 'zu', blinz=False, kopf=(.12, 0, 0), aL=(1.5, -.55), aR=(1.5, -.55), rumpf=(.1, 0, 0)); ges(D, (-3, -11, 6), (0, -4, 4), 900); fk(t, .8, ((.5, -10.4, 3.4), (0, 0, 4.6)), ((.4, -8.8, 3.7), (0, 0, 4.4)), 50, .06, None, None, 1, 0, .10)
@shot('n', 'S18', 'sam', 'samg', 'ash', 'br_')
def s21(D, t, T):
    kerze(D, 0, T, 0); dunkel_(D, .9); s = D['sam']; geh(s, 0, 30 - 11 * t, 0, T, 6.0, .75, misch(TRAGEN, {'brust': (.35, 0, 0), 'kiefer': (.45, 0, 0), 'kopf': (-.10, 0, 0), 'oberarmR': (.2, .5, 0), 'oberarmL': (-.25, .10, 0), 'unterarmL': (-.62, 0, 0)}, 1)); riese(D, T, watt=9000); inhand(D, T, 'schrei', .2); D['br'].pose((3, 24 - 8 * t, 0), (t % .5) + .1, 1.5); ges(D, (-10, -8, 16), (0, 20, 20), 14000); fk(t, 1.8, ((-3.0, -9.5, 1.2), (.6, 10, 11.5)), ((-2.6, -10.0, 1.2), (.6, 0, 14.0)), 74, .08, None, None, 1.2, 0, .30)
# ------------------------------------------------ Mitternacht
def ueber(D, t, T, ab): return None
@shot('n', 'S19', 'ash', 'sam', 'samg', 'welle')
def s22(D, t, T):
    kerze(D, 0, T, 0); a = Z('S19~midnight') - Z('S19'); s = D['sam']; geh(s, -10.5, -34 - 4 * t, 0, T, 4.0, .4, TRAGEN); riese(D, T, watt=2500); p = inhand(D, T, 'schock', PI - .1, kopf=(.02, 0, 0)); q = klemm((t - a) / 1.1); W = D['welle']; zeig(W, t > a - .02); W.location = (KX, KY, 0); r = 2 + 44 * q ** .8; W.scale = (r, r, r * .55); D['wl'].location = (KX, KY, 10); D['wl'].data.energy = 260000 * ein(t, a, a + .25); ges(D, (p[0] - 5, p[1] - 9, p[2] + 7), tuple(p), 1800); d = Z('S20') - Z('S19'); c = Vector(p); fk(t, d, (c + Vector((2.6, -9.4, 7.2)), c + Vector((1.8, 20, -7.0))), (c + Vector((2.4, -8.8, 7.0)), c + Vector((1.8, 20, -5.5))), 64, -.05, None, None, .9, 0, .05 + .25 * float(t > a))
@shot('n', 'S20', 'reihe', 'lily', 'vater')
def s23(D, t, T):
    kerze(D, 0, T, 0); T0 = Z('S20'); blau(D, 1); D['asche'].pose = D['asche'].pose; D['reihe'].location = (0, 1.8, 0); D['lily'].pose(-1.6, -3.4, dreh=-.1, aL=(.12, 1.05), aR=(1.3, .2), kopf=(-.05, 0, -.25)); D['lily'].gesichtsbild('weint', (-.4, 0)); D['vater'].pose(2.5, -2.4, dreh=0, aR=(.05, .34), aL=(.1, .2)); D['vater'].gesichtsbild('schock', (0, 0)); ges(D, (3, -10, 8), (0, -2, 4), 1600, (.55, .8, 1)); fk(t, 1.4, ((-3.6, -8.6, 2.4), (.2, 0, 3.2)), ((-2.4, -8.0, 2.4), (.2, 0, 3.2)), 52, .04, None, None, .3)
@shot('n', 'S21', 'ring')
def s24(D, t, T):
    a = Z('S21~tall') - Z('S21') - .25; q = ein(t, a - .1, a + .6); kerze(D, q, T, .05 + .95 * plopp(t, a + .35, .4)); blau(D, 1 - ein(t, a + .3, a + .7)); reigen(D, T, .3); ges(D, (-5, -8, 12), (0, 12, 8), 2500); fk(t, a + 1.1, ((-3.4, -5.6, 1.2), (0, 12, 6.0)), ((-2.8, -5.0, 1.2), (0, 12, 13.0)), 74, -.04, None, None, .7, 0, .06)
@shot('n', 'S22', 'ring')
def s25(D, t, T): kerze(D, 1, T); reigen(D, T, 1.0 + .55 * T, .5); ges(D, (0, -8, 12), (0, 8, 4), 2400); fk(t, 1.0, ((-4, -7.0, 1.3), (0, 12, 5.0)), ((-3, -7.0, 1.4), (0, 12, 5.0)), 60, .05, None, None, .9)
@shot('n', 'S23', 'ring')
def s27(D, t, T): kerze(D, 1, T); d = Z('S24') - Z('S23'); reigen(D, T, 1.0 + 3.2 * t, .5); ges(D, (0, -6, 18), (0, 12, 2), 4000); fk(t, d, ((-4, -6, 22), (0, 12, 3)), ((4, -10, 44), (0, 14, 0)), 58, lerp(0, .5, ein(t, 0, d)), None, None, .5)
@shot('n', 'S24', 'ring', 'welle')
def s28(D, t, T):
    kerze(D, 1, T); reigen(D, T, 2 + .5 * T, .5); W = D['welle']; W.location = (KX, KY, -6); W.scale = (36, 36, 34); W.rotation_euler = (0, 0, .1 * T); d = Z('S25') - Z('S24'); fk(t, d, ((-14, -62, 40), (0, 12, 6)), ((-18, -74, 48), (0, 12, 8)), 54, .03, None, None, .5)
# ------------------------------------------------ Die Wahrheit
@shot('n', 'S25', 'sam', 'samg', 'ash')
def s29(D, t, T):
    kerze(D, 0, T, 0); s = D['sam']; geh(s, 0, -52 - 5 * t, .0, T, 2.6, .4, TRAGEN); riese(D, T, watt=5000); p = inhand(D, T, 'schock', -.3, kopf=(-.1, 0, .2)); ges(D, (p[0] - 12, p[1] - 14, p[2] + 9), tuple(p), 9000); c = Vector(p); d = Z('S26') - Z('S25'); fk(t, d, (c + Vector((-8.5, -24.0, -7.5)), c + Vector((-6.0, 0, 5.5))), (c + Vector((-7.5, -21.0, -6.5)), c + Vector((-5.0, 0, 5.5))), 64, .03, None, None, .6)
def hebt(D, T, y=-52, q=1.0): s = D['sam']; s.pose(0, y, 0, 0, 0, misch(TRAGEN, {'kopf': (.42, 0, -.25), 'hals': (.18, 0, -.12), 'brust': (.22, 0, 0), 'oberarmL': (-.62, -.05, 0), 'unterarmL': (-1.75, 0, 0)}, q)); riese(D, T, (1.2, -3.4, 8.0), 1700); return s
@shot('n', 'S26', 'sam', 'samg', 'ash')
def s30(D, t, T):
    kerze(D, 0, T, 0); s = hebt(D, T); s.lat[6].location.z = -200; p = inhand(D, T, 'neutral', PI * .80, kopf=(-.25, 0, 0)); h = Vector(s.ort('kopf', (0, -1.4, 9.2))); c = Vector(p); ges(D, tuple(h + Vector((-9, -12, 6))), tuple(h), 5200); d = Z('S27') - Z('S26'); m = (h + c) / 2; print('MITTE', h, c, flush=True); fk(t, d + .8, (m + Vector((3.0, -23.0, -2.5)), m + Vector((.6, 0, 0))), (m + Vector((2.0, -19.0, -1.5)), m + Vector((.6, 0, .3))), 60, .02, None, None, .5)
@shot('w', Z('S27') - .05, 'sam', 'samg', 'ash')
def s31(D, t, T):
    s = D['sam']; q = ein(t, 0, .9); s.pose(-3.5, 19, 0, 0, 0, misch(LAUERN, {'oberarmL': (-1.55, .05, 0), 'unterarmL': (-.35, 0, 0), 'kopf': (-.30, 0, -.1), 'kiefer': (0, 0, 0)}, 1)); riese(D, T, watt=1500); steh(D['ash'], 1.6, -4.0, .1, T, 0, 'neutral', (0, .3), kopf=(-.1, 0, .1), aL=(.1, .2), aR=(.1, .2)); ges(D, (-4, -12, 6), (0, -3, 5), 700); fk(t, 1.5, ((-1.8, -16.2, 1.7), (-.6, 0, 9.4)), ((-1.4, -15.0, 1.7), (-.5, 0, 9.0)), 68, 0, None, None, .5)
@shot('w', 'S28', 'ash', 'kinder')
def s32(D, t, T):
    a = Z('S28~hundred') - Z('S28'); steh(D['ash'], 0, -5.4, PI, T, 0, 'neutral', aL=(.15, .2), aR=(.15, .2), kopf=(-.05, 0, .05)); D['kinder'].location = (0, 0, 0); ges(D, (0, -9, 10), (0, 6, 3), 2600); fk(t, a + 1.3, ((-1.6, -12.0, 5.4), (.6, 10, 5.0)), ((.6, -13.0, 11.5), (.2, 10, .5)), 62, 0, None, None, .5)
@shot('w', 'S28~reached', 'ash', 'V')
def s32b(D, t, T):
    q = plopp(t, .15, .5); steh(D['ash'], 0, -3.4, 0, T, 0, 'weint' if t > .5 else 'neutral', (0, .2), kopf=(.05, 0, 0), aL=(.12, .2 + .72 * q), aR=(.12, .2 + .72 * q)); V = D['V']; steh(V[0], -3.1, -3.3, .15, T, 1, 'laecheln', (.5, 0), aL=(.12, .92), kopf=(0, .4, 0)); steh(V[2], 3.1, -3.3, -.15, T, 2, 'laecheln', (-.5, 0), aR=(.12, .92), kopf=(0, -.4, 0)); [weg(V[i]) for i in (1, 3)]; ges(D, (-3, -11, 6), (0, -3, 4), 900); fk(t, 1.8, ((.4, -10.4, 3.2), (0, 0, 3.9)), ((.2, -8.8, 3.5), (0, 0, 4.1)), 48, 0, None, None, .5)
@shot('w', 'S29', 'llily', 'ash', 'sam', 'samg')
def s33(D, t, T):
    s = D['sam']; s.pose(-1, 17.0, 0, 0, 0, misch(LAUERN, {'oberarmL': (-1.0, -.4, 0), 'oberarmR': (-1.0, .4, 0)}, 1)); riese(D, T, watt=1500); steh(D['ash'], .2, -4.6, PI - .1, T, 0, 'neutral', kopf=(-.4, 0, 0)); L = D['llily']; p = Vector((-1.9, 0, 11.6)); L.location = p; L.scale = (1.5,) * 3; L.rotation_euler = (0, .06 * math.sin(T * 2), -.1); q = ein(t, .3, .9); D['saml'].location = p + Vector((0, -3, -3)); D['saml'].data.energy = 3500 * q; ges(D, (-5, -12, 8), (0, 6, 14), 3500); fk(t, 1.8, ((-2.0, -12.4, 1.6), (.4, 2, 8.8)), ((-1.6, -11.4, 1.6), (.6, 2, 9.6)), 68, .03, None, None, .5)
@shot('w', 'S30', 'llily')
def s34(D, t, T):
    L = D['llily']; p = Vector((0, -30, 40)); L.location = p; L.scale = (2.0,) * 3; L.rotation_euler = (.02 * math.sin(T * 2.4), .05 * math.sin(T * 2), .10 * math.sin(T * 1.2)); D['saml'].location = p + Vector((0, -4, -2)); D['saml'].data.energy = 260; d = Z('S30.ende') - Z('S30') + .15; fk(t, d, (p + Vector((1.6, -8.4, -2.8)), p + Vector((0, 0, -2.2))), (p + Vector((.5, -5.0, -2.5)), p + Vector((0, 0, -2.5))), 46, -.04, None, None, .5)
@shot('n', Z('S30.ende') + .15, 'lily', 'vater', 'ring', 'reihe')
def s35(D, t, T):
    kerze(D, .6, T); q = ein(t, .5, 1.1); zeig(D['reihe'], False); steh(D['lily'], -.5, -4.6, 0, T, 2, 'ernst', (0, .15 + .5 * (1 - q)), aL=(.12, .95 - .75 * q), aR=(.05, .1), kopf=(.05 - .15 * q, 0, .25 * (1 - q)), blinz=False); steh(D['vater'], 2.6, -4.0, 0, T, 1, 'laecheln', (.6, 0), aR=(.05, .34), kopf=(0, .6, 0)); ges(D, (-3, -11, 5), (0, -4, 2.8), 900); fk(t, 2.0, ((-1.4, -10.6, 2.3), (.4, 0, 3.0)), ((-.8, -8.2, 2.7), (-.2, 0, 3.0)), 48, .02, None, None, .4)
start(2.2)
