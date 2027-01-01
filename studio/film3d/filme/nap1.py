"""You Hit SNOOZE and the Sun Went Back Down (588, Quatsch-Story, 1 Teil)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.schlummerwelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
def k(t, d, A, B, fov, **x): fk(t, d, A, B, fov, **x)
def setz(o, p, rot=(0, 0, 0), gr=1.0): o.location = p; o.rotation_euler = rot; o.scale = (gr,) * 3
def hand(F, o, v=1, p=(0, 0, 0), rot=(0, 0, 0), gr=1.0): o.location = hand_ort(F, v, p); o.rotation_euler = (rot[0], rot[1], rot[2] + F.w.rotation_euler[2]); o.scale = (gr,) * 3
def warm(D, z=(0, 0, 4), w=700, f=(1, .84, .62)): ges(D, (z[0] + 2.5, z[1] - 9, z[2] + 4), z, w, f)
def kuehl(D, z, w=600): ges(D, (z[0] + 2, z[1] - 9, z[2] + 4), z, w, (.72, .82, 1))
def nachtl(D, z, w): ges(D, (z[0] - 3.5, z[1] - 7, z[2] + 3.5), z, w * .8, (.78, .84, 1)); D['lichtb'].data.energy = 260
def nachts(D, z, w): ges(D, (z[0] + 3, z[1] - 9, z[2] + 4), z, w * .72, (.74, .82, 1))
def steht(F, x, y, d, T, au, blick=(0, 0), lid=None, **kw): F.pose(x, y, dreh=d, **{**dict(aL=(.1, .1), aR=(.1, .1)), **kw}); F.gesichtsbild(au, blick, zu(T) if lid is None else lid)
def rede(T): return math.sin(T * 14) > -.1
# ------------------------------------------------ Schlafzimmer: Bo im Bett, der Wecker daneben
WX, WY, WZ = -1.95, 1.7, 2.36
def imbett(D, T, au='high', blick=(0, 0), druck=0.0, **kw):
    """druck 0 = Arm oben, 1 = Hand auf dem Knopf; None = Arme auf der Decke"""
    ar = (.75, .10) if druck is None else (.12, lerp(2.5, 1.80, druck)); kw.setdefault('aL', (.75, .10)); kw.setdefault('aR', ar); bekifft(D['bo'], T, BX - .95, 2.0, kw.pop('dreh', 0), au, blick, hoch=.45, bL=1.45, bR=1.45, **kw)
def weck(D, T, druck=0.0, **kw): D['weck'].pose(WX, WY, WZ, kw.pop('dreh', .15), T, druck=druck, gross=.82, **kw)
def sonne_(D, z, gr=4.2, x=-13.5, wach=False): zeig(D['swach'], wach); zeig(D['sschlaf'], not wach); setz(D['sonb'], (x, 62, z), (0, .3 * z * .1, 0), gr); setz(D['mondb'], (-20.5, 66, 27), gr=2.6); zeig(D['mondb'], z < -9)
BE = ('bo', 'weck', 'bett', 'decke', 'nacht', 'sonb', 'mondb')
def schlag(t, t0): return ein(t, t0, t0 + .10)   # Hand saust auf den Knopf
@shot('b', 0.0, *BE)
def s01(D, t, T):
    q = ein(t, .22, 1.0) ** 1.5; d = max(0.0, 1 - t / .25); imbett(D, T, 'high_grinst' if t < .5 else 'high', (-.5, 0), 1, kopf=(.02, .15, .14)); weck(D, T, 1 - .6 * ein(t, .1, .4), blick=(.6, .6), lid=0, mund=(.9, 1.0), arme=(1.5, 1.5), klingelt=.8 * float(t < .16)); sonne_(D, 22 + .8 * ein(t, 0, .12) - 7 * q, 5.2, wach=True); welt_(D, .6 * q); warm(D, (0, 1, 4), 1000 - 350 * q); k(t, 1.3, ((-1.15, -7.3, 5.3), (-1.25, 2, 5.3)), ((-1.3, -6.5, 5.4), (-1.5, 2, 5.5)), 62, wucht=.7 * d)
@shot('b', 'S01~sun', *BE)
def s01b(D, t, T):
    q = ein(t, .15, 1.15) ** 2; imbett(D, T, 'high', (-.8, .6), 1); weck(D, T, 1, blick=(-.5, .9), lid=0, mund=(.7, .9), dreh=-.1); sonne_(D, 18 - 15 * q, 5.0, wach=True); welt_(D, .6 + .4 * q); D['lichtb'].data.energy = 500 * q; warm(D, (-3, 3, 6), 700 - 500 * q); k(t, 1.7, ((-2.6, -7.4, 6.2), (-3.7, 6, 7.4)), ((-3.0, -6.0, 6.3), (-4.0, 6, 7.6)), 58, wucht=.5 * float(1.0 < t < 1.2))
@shot('b', 'S02', *BE)
def s02(D, t, T):
    q = ein(t, .2, .9); imbett(D, T, 'high_grinst', (0, 0), 1, kopf=(.02 + .22 * q, 0, .20)); D['bo'].gesichtsbild('high_grinst', (0, 0), max(0.0, q)); weck(D, T, 1, blick=(1, .2), lid=.1, mund=(.6, .15)); welt_(D, 1); sonne_(D, -20); nachtl(D, (0, 1, 4), 480); D['lichtb'].data.energy = 400; k(t, 1.5, ((-.5, -6.6, 5.2), (-.5, 2, 4.9)), ((-.3, -5.6, 5.2), (-.3, 2, 5.0)), 54)
# ------------------------------------------------ Straße: alles bleibt stehen
def nachtg(D, q=1.0): welt_(D, q)
def briefe(D, u, x=0, y=-1.5):
    for o, a, b, c, d in D['br']: o.location = (x + a * (.5 + .5 * u), y + b, c * (.35 + .65 * u) + .5); o.rotation_euler = (d + 3 * u, d * .7 + 2 * u, d + u)
def springer(D, u, T, au, blick, x=0.0, **kw): P = D['post']; P.pose(x + 4.6 * (u - 1), -1.2, 3.0 * math.sin(PI * .5 * min(1, u)), dreh=.75, kopf=kw.pop('kopf', (-.05, -.35, .05)), rumpf=(.18, 0, 0), aL=(1.9 * u, .7), aR=(-.9 * u, .8), bL=1.25 * u, bR=-1.15 * u, **kw); P.gesichtsbild(au, blick, 0)
@shot('g', 'S03', 'post', 'briefe', 'pfuetze')
def s03(D, t, T):
    w = Z('S03~stopped') - Z('S03'); u = 1 - (1 - ein(t, 0, w)) ** 1.5 if t < w else 1; springer(D, u, T, 'laecheln' if t < w else 'schock', (0, 0) if t < w + .2 else (.9 * math.sin(6 * t), -.4)); briefe(D, u); setz(D['pfuetze'], (-.6, -1.2, 0)); nachtg(D, .92); nachts(D, (0, -1, 5), 1200); k(t, 2.0, ((1.4, -12.6, 3.0), (-.1, 0, 4.9)), ((.9, -10.6, 3.0), (0, 0, 5.2)), 60, wucht=.5 * float(w < t < w + .15))
@shot('g', 'S03~air', 'post', 'briefe', 'pfuetze')
def s03b(D, t, T): springer(D, 1, T, 'schock', (.9 * (1 if t % .5 < .25 else -1), -.5), kopf=(.05, -.55, .05)); briefe(D, 1); setz(D['pfuetze'], (-.6, -1.2, 0)); nachtg(D, .92); nachts(D, (0, -1, 7), 620); k(t, 1.2, ((1.0, -7.4, 7.4), (.2, -1, 7.4)), ((.8, -6.0, 7.4), (.25, -1, 7.5)), 48)
@shot('g', 'S04', 'flieger')
def s04(D, t, T):
    w = Z('S04~stopped') - Z('S04'); u = min(1.0, t / max(.1, w)); n = max(0.0, t - w); P = D['flieger']; P.location = (9 * (1 - u), 14, 25 + .12 * math.sin(T * 2)); P.rotation_euler = (.10, .5 * math.exp(-5 * n) * math.cos(18 * n) * float(n > 0) - .05, .35); P.scale = (1.15,) * 3; nachtg(D, .9); ges(D, (-8, -12, 16), (0, 14, 25), 16000, (1, .9, .72)); k(t, 1.9, ((-3.5, -9.5, 12.4), (.2, 14, 23.6)), ((-2.5, -7.0, 13.4), (.2, 14, 24.2)), 58, wucht=.6 * float(0 < n < .2))
@shot('b', 'S05', *BE)
def s05(D, t, T): q = schlag(t, .45); imbett(D, T, 'high_grinst' if t > .5 else 'high', (-.7, -.2), q, kopf=(.05, .25, .16)); weck(D, T, q, blick=(.5, .9), lid=0 if t < .5 else .35, mund=(.8, .9), arme=(1.3, 1.3), klingelt=float(t < .45)); welt_(D, 1); sonne_(D, -20); nachtl(D, (-.6, 1, 4), 620); D['lichtb'].data.energy = 400; k(t, 1.4, ((-.9, -6.4, 5.4), (-.8, 2, 4.7)), ((-1.0, -5.4, 5.3), (-.9, 2, 4.7)), 56, wucht=.6 * float(.5 < t < .65))
@shot('g', 'S06', 'g0', 'g1', 'g2', 'kg0', 'kg1', 'kg2')
def s06(D, t, T):
    w = Z('S06~pillows') - Z('S06') - .25
    for i, x in enumerate((-2.95, 0, 2.95)):
        F = D[f'g{i}']; q = plopp(t, w + .13 * i, .28); s = math.sin(T * 1.6 + i); F.pose(x, -.8 + .5 * (i % 2), dreh=(-.2, .25, -.25, .2)[i], kopf=(.10, 0, (.34, -.36, .36, -.34)[i] * ein(t, w, w + .4)), rumpf=(.05, 0, .05 * s), aL=(.5, .1) if i % 2 else (.1, .1), aR=(.1, .1) if i % 2 else (.5, .1), bL=.3 * (-1) ** i, bR=-.3 * (-1) ** i); F.gesichtsbild('schock' if t < w else 'laecheln', (0, .3), float(t > w + .15 + .13 * i)); m = F.kopf.matrix_world; K = D[f'kg{i}']; v = (1, -1, 1, -1)[i]; bpy.context.view_layer.update(); h = F.kopf.matrix_world @ Vector((v * .92, .15, .62)); setz(K, h, (0, v * 1.25, 0), 1.0 * max(.01, q)); zeig(K, q > .02)
    nachtg(D, .92); nachts(D, (0, -1, 4), 1100); k(t, 1.9, ((.5, -15.6, 4.6), (0, 0, 4.0)), ((.2, -14.2, 4.6), (0, 0, 4.1)), 56)
@shot('g', 'S07', 'kevin', 'kk', 'kg0', 'kg2')
def s07(D, t, T):
    w = Z('S07~down') - Z('S07'); q = ein(t, w - .25, w + .2) ** 2; H = D['kevin']; H.pose(0, 0, 0, 0, T, (0, 0), .45 + .55 * q, kiefer=.3 * q * (.5 + .5 * math.sin(T * 3))); H.w.location = (1.9, -7.2, 1.05 * q); H.w.rotation_euler = (0, -1.45 * q, -1.35); [setz(D[o], (-1.95 + .1 * i, -6.5, .36 + .60 * i), (PI / 2, 0, .2 * (-1) ** i), g) for i, (o, g) in enumerate((('kk', 1.0), ('kg0', 1.3), ('kg2', 1.2)))]; nachtg(D, .92); nachts(D, (0, -7, 3), 1100); k(t, 2.0, ((-1.0, -20.5, 5.4), (0, -7, 2.5)), ((-.8, -19.0, 5.6), (0, -7, 2.3)), 56, wucht=.9 * float(w + .15 < t < w + .35))
def diebda(D, T, q=1.0): F = D['dieb']; F.pose(.35, 7.7, .55, dreh=0, rumpf=(.95 * q, 0, .06 * math.sin(T * 1.2)), kopf=(-.72 * q, .1, .22 * q), aL=(1.5 - .9 * q, .25), aR=(1.5 - .9 * q, .25)); F.gesichtsbild('schock' if q < .5 else 'zu', (0, 0), float(q > .7)); bpy.context.view_layer.update(); h = F.kopf.matrix_world @ Vector((.10, -.80, .30)); D['bl'].pose(h, T, .42); zeig(D['bl'].w, q > .9); setz(D['sack'], (1.75, 4.6, 1.5), (0, .1, -.1), .95)
@shot('g', 'S08', 'dieb', 'sack', 'bl')
def s08(D, t, T): w = Z('S08~asleep') - Z('S08'); diebda(D, T, ein(t, w, w + .45)); nachtg(D, .92); D['zimmerl'].data.energy = 2600; nachts(D, (0, 5, 5), 620); k(t, 2.0, ((.9, -7.4, 5.0), (.3, 6, 4.1)), ((.6, -5.4, 4.9), (.3, 6, 4.2)), 52, wucht=.4 * float(w + .4 < t < w + .55))
@shot('b', 'S09', *BE)
def s09(D, t, T): q = schlag(t, .30); imbett(D, T, 'high', (-.6, -.4), q); weck(D, T, q, dreh=.05, blick=(0, .9) if t < .35 else (.1, 0), lid=0 if t < .35 else .5, mund=(.8, .9) if t < .35 else (.9, .06), zeiger=(-1.25, 1.25) if t < .35 else (-1.9, 1.9), arme=(1.2, 1.2) if t < .35 else (.1, .1)); welt_(D, 1); sonne_(D, -20); nachtl(D, (-2, 1, 3.6), 420); k(t, 1.3, ((-2.2, -3.6, 3.9), (-2.05, 1.6, 3.6)), ((-2.15, -2.9, 3.8), (-2.05, 1.6, 3.5)), 46, wucht=.7 * float(.38 < t < .5))
# ------------------------------------------------ die Präsidentin
def praes(D, T, au, blick, x=0.0, hoerer=True, **kw): F = D['praesi']; steht(F, x, 1.0, kw.pop('d', 0), T, au, blick, hoch=-.15, **{**dict(aR=(2.35, .30), aL=(.6, .15)), **kw}); h = F.kopf.matrix_world; bpy.context.view_layer.update(); p = F.kopf.matrix_world @ Vector((-.95, -1.10, .45)); D['tele'].location = p; D['tele'].rotation_euler = (0, PI / 2 + .15, 0); D['tele'].scale = (.85,) * 3; zeig(D['tele'], hoerer); setz(D['pult'], (0, -1.6, 0))
BU = ('praesi', 'pult', 'tlampe', 'apparat', 'tele')
@shot('o', 'S10', *BU)
def s10(D, t, T): praes(D, T, 'ernst' if t > .5 else 'neutral', (0, 0), kopf=(.03, 0, -.08)); setz(D['tlampe'], (2.7, -1.5, 2.9)); setz(D['apparat'], (-2.5, -1.9, 2.9 + .08 * abs(math.sin(T * 30)) * float(t < .4))); warm(D, (0, 1, 4.5), 800); k(t, 1.6, ((.5, -11.6, 5.0), (0, 1, 5.0)), ((.2, -9.4, 5.0), (0, 1, 4.9)), 58)
@shot('o', 'S11', *BU)
def s11(D, t, T): w = Z('S11~please') - Z('S11'); praes(D, T, ('weint_redet' if rede(T) else 'traurig') if t > w - .1 else 'traurig', (0, .1), kopf=(.05 - .05 * ein(t, w, w + .3), 0, -.14)); setz(D['tlampe'], (2.7, -1.5, 2.9)); setz(D['apparat'], (-2.5, -1.9, 2.9)); warm(D, (0, 1, 5), 520); k(t, 1.9, ((.5, -6.0, 5.2), (0, 1, 5.0)), ((.25, -4.6, 5.2), (0, 1, 5.05)), 48)
@shot('b', 'S12', *BE, 'tele')
def s12(D, t, T):
    w = Z('S12~five') - Z('S12'); B = D['bo']; imbett(D, T, ('high_redet' if rede(T) else 'high') if t > w - .1 else 'high', (0, 0), None, aR=(2.35, .30), aL=(.75, .1) if t < w else (1.9, .15), kopf=(.05, 0, -.16)); weck(D, T, 0, blick=(1, .3), lid=.55, mund=(.7, .06), zeiger=(-1.9, 1.9)); bpy.context.view_layer.update(); D['tele'].location = B.kopf.matrix_world @ Vector((-.95, -1.10, .45)); D['tele'].rotation_euler = (0, PI / 2 + .15, 0); D['tele'].scale = (.85,) * 3; welt_(D, 1); sonne_(D, -20); nachtl(D, (.6, 1, 4.6), 560); k(t, 1.9, ((-.3, -6.8, 5.3), (-.2, 2, 5.0)), ((-.1, -5.6, 5.3), (0, 2, 5.05)), 54)
@shot('o', 'S13', 'praesi', 'pult', 'tlampe', 'gesetz', 'w0', 'w1')
def s13(D, t, T):
    q = plopp(t, .05, .3); F = D['praesi']; praes(D, T, 'zu' if t > 1.0 else 'laecheln', (0, 0), .0, False, aR=(1.55, -.05), aL=(1.55, -.05), kopf=(.05, 0, .1 * math.sin(T * 1.5))); setz(D['gesetz'], (0, -1.15, 1.6 + .45 * q), (-.08, 0, .03 * math.sin(T * 2)), .84 * max(.05, q)); setz(D['tlampe'], (20, 20, -50)); setz(D['pult'], (0, 4.5, 0))
    for i, v in ((0, -1), (1, 1)): G = D[f'w{i}']; steht(G, v * 3.5, .6, -v * .25, T, 'zu', lid=1.0, kopf=(.25, 0, v * .3), rumpf=(.06, 0, v * .05 * math.sin(T * 1.4 + i)))
    warm(D, (0, 0, 4.4), 950); k(t, 1.8, ((.3, -11.6, 4.2), (0, 0, 3.6)), ((.1, -10.2, 4.2), (0, 0, 3.7)), 58, wucht=.5 * float(.05 < t < .2))
@shot('b', 'S14', 'kal', 'kmo', 'kblatt', 'weck', 'nacht')
def s14(D, t, T):
    e = Z('S14.ende') - Z('S14'); n = 4; d = (e - .15) / n; i = min(n - 1, int(t / d)); u = min(1.0, (t - i * d) / (d * .75)); setz(D['kal'], (-1.0, 4.6, 6.4), (0, .02 * math.sin(T * 9), 0), 1.35); D['nacht'].location = (-1.0, 4.0, -.1); zeig(D['kblatt'], u < 1); B = D['kblatt']; B.location = (-1.0 + 1.5 * u * (-1) ** i, 4.45 - 1.6 * u, 7.05 - 4.5 * u * u); B.rotation_euler = (1.6 * u, .9 * u * (-1) ** i, .4 * u); B.scale = (1.33,) * 3; D['weck'].pose(-1.0, 4.0, 2.26, .1, T, (0, .9), .3, (.5, .2), (.2, .2), gross=.8); welt_(D, .7); warm(D, (-1, 4, 5.6), 800); k(t, 2.3, ((-.5, -5.4, 5.6), (-1.0, 5, 5.5)), ((-.7, -4.0, 5.7), (-1.0, 5, 5.5)), 54)
# ------------------------------------------------ der leise Moment: Bahnhof
@shot('g', 'S15', 'bo', 'dieb', 'sack', 'bl')
def s15(D, t, T): diebda(D, T); D['dieb'].w.location.x = 1.25; h = D['dieb'].kopf; bpy.context.view_layer.update(); D['bl'].pose(h.matrix_world @ Vector((.10, -.80, .30)), T, .36); q = ein(t, .1, .6); bekifft(D['bo'], T, -1.05, 8.2 - .9 * q, .05, 'high' if t < .9 else 'high_ernst', (-.3 * q, -.2 * q), hoch=.55, kopf=(.06, .1, .06)); nachtg(D, .92); D['zimmerl'].data.energy = 2600; nachts(D, (-1, 6, 5), 620); k(t, 1.6, ((-.3, -5.6, 5.3), (-.2, 6, 5.1)), ((-.6, -3.4, 5.3), (-.4, 6, 5.2)), 50)
def alter(D, T, au='traurig', blick=(0, 0), x=-2.3, d=1.15, **kw): F = D['opa']; steht(F, x, 4.2, d, T, au, blick, **{**dict(aL=(.95, .0), aR=(.35, .05), kopf=(0, 0, .03), rumpf=(.06, 0, 0)), **kw}); hand(F, D['blumen'], 1, (0, -.15, -1.25), (.3, 0, 0), .95); setz(D['opakoffer'], (-4.6, 3.6, 0), (0, 0, .2)); return F
def frau(D, T, au='traurig', blick=(0, 0), x=.35, vor=0.0, **kw): F = D['oma']; F.pose(x, 8.7 - .35 * vor, .95, dreh=-.75, **{**dict(aL=(.4, .1), aR=(.9 + .6 * vor, .0), kopf=(-.30 * vor, -.1, -.04), rumpf=(.14 + .50 * vor, 0, 0)), **kw}); F.gesichtsbild(au, blick, zu(T, 1)); return F
def pzeit(D, m): D['zg'].rotation_euler = (0, TAU * m / 60, 0); D['zk'].rotation_euler = (0, TAU * (7 + m / 60) / 12, 0)
PZ = ('zug', 'ulampe', 'zg', 'zk', 'opakoffer', 'blumen', 'opa', 'flocken')
@shot('p', 'S16', *PZ, 'oma')
def s16(D, t, T): alter(D, T, 'traurig', (.3, .1)); frau(D, T); D['flocken'].pose(T); pzeit(D, 59); kuehl(D, (-1, 4, 4), 700); k(t, 2.5, ((-.6, -15.5, 4.6), (.3, 5, 4.9)), ((-.8, -13.2, 4.6), (0, 5, 4.9)), 56)
@shot('p', 'S17', *PZ, 'oma')
def s17(D, t, T): alter(D, T, 'traurig', (.4, .3), x=-2.7, d=1.0); frau(D, T, 'laecheln' if t < .6 else 'traurig', (-.4, -.2), x=1.0, vor=ein(t, .1, .9)); D['flocken'].pose(T); pzeit(D, 59); kuehl(D, (-.3, 5, 5), 420); k(t, 2.0, ((-.9, -5.6, 5.6), (-.75, 7, 5.2)), ((-.8, -4.4, 5.6), (-.65, 7, 5.3)), 56)
@shot('p', 'S18', *PZ)
def s18(D, t, T): alter(D, T); D['flocken'].pose(T); pzeit(D, 59 + .16 * math.floor(t * 2)); kuehl(D, (3.4, 3, 8.3), 300); k(t, 1.9, ((3.1, -3.6, 7.2), (3.4, 3.6, 8.2)), ((3.3, -2.2, 7.5), (3.4, 3.6, 8.25)), 44)
@shot('p', 'S19', *PZ, 'oma')
def s19(D, t, T): w = Z('S19~up') - Z('S19'); q = ein(t, w - .3, w + .2); alter(D, T, 'traurig', (-.2, .9 * q), x=-1.9, d=.75 - .65 * q, kopf=(-.28 * q, 0, .03)); frau(D, T, 'traurig', (-.4, -.1), vor=.6); D['flocken'].pose(T); pzeit(D, 59.6); kuehl(D, (-2, 4, 4.8), 420); k(t, 1.9, ((-1.6, -4.4, 6.6), (-1.7, 4, 5.0)), ((-1.7, -2.6, 7.0), (-1.8, 4, 5.0)), 48)
@shot('b', 'S20', *BE)
def s20(D, t, T): q = schlag(t, .55); imbett(D, T, 'high_ernst', (-.3, 0) if t < .3 else (-.7, -.3), q, kopf=(.04, .15, .05)); weck(D, T, q, blick=(.9, .7) if t < .6 else (.9, .1), lid=.05, mund=(.5, .08)); welt_(D, 1); sonne_(D, -20); nachtl(D, (0, 1, 4.4), 420); D['lichtb'].data.energy = 400; k(t, 1.5, ((-.5, -6.8, 5.2), (-.6, 2, 4.9)), ((-.5, -5.6, 5.2), (-.6, 2, 4.9)), 54)
@shot('p', 'S21', *PZ, 'oma')
def s21(D, t, T):
    f = Z('S21') - 1.0; q = ein(t, .3, 1.3); alter(D, f, 'laecheln' if t > 1.0 else 'traurig', (.35, .25), x=-2.95 + .45 * q, d=1.0, aL=(1.15 + .2 * q, -.1), aR=(1.2 * q + .2, -.1), kopf=(-.08 * q, .05, .05)); D['opa'].w.location.y = 4.2 + .7 * q; hand(D['opa'], D['blumen'], 1, (0, -.15, -1.25), (.3, 0, 0), .95); frau(D, f, 'laecheln' if t > 1.0 else 'traurig', (-.35, -.15), vor=.6 + .4 * q, x=1.0); D['flocken'].pose(f); pzeit(D, 59.6); warm(D, (-.6, 5, 5), 620); k(t, 3.4, ((-1.1, -6.4, 5.5), (-.9, 6, 5.0)), ((-1.0, -4.8, 5.5), (-.8, 6, 5.1)), 55)
# ------------------------------------------------ Aufstehen
@shot('b', 'S22', *BE)
def s22(D, t, T): w = Z('S22~get') - Z('S22'); q = ein(t, w - .1, w + .5); B = D['bo']; bekifft(B, T, -1.3 + .0 * q, -3.6, 0, 'high' if t < w + .5 else 'high_grinst', (0, 0), z=0, aL=(2.85 * q, .35), aR=(2.85 * q, .35), kopf=(-.12 * q, 0, .1)) if 0 else bekifft(B, T, -1.6, -4.4, .05, 'high' if t < w + .4 else 'high_grinst', (0, .1), hoch=-1.2 * (1 - q), aL=(.1 + 2.6 * q, .2 + .25 * q), aR=(.1 + 2.6 * q, .2 + .25 * q), kopf=(.25 * (1 - q) - .08 * q, 0, .12)); weck(D, T, 0, blick=(.3, -.2), lid=.1, mund=(.8, .9), arme=(2.2 * q, 2.2 * q)); sonne_(D, -4 + 8 * q); welt_(D, 1 - .5 * q); warm(D, (-1.5, -4, 4), 800); k(t, 1.8, ((-.6, -15.4, 4.6), (-1.4, -3, 4.5)), ((-.9, -13.6, 4.7), (-1.5, -3, 4.8)), 56)
@shot('b', 'S23', *BE)
def s23(D, t, T): q = ein(t, .1, 1.0); imbett(D, T, 'high', (-.6, .5), None, kopf=(0, .3, .1)); D['bo'].pose(0, 0, z=-60); weck(D, T, 0, blick=(-.6, .9), lid=0, mund=(.9, .9), arme=(2.0, 2.0), dreh=-.2); sonne_(D, 5 + 17 * (1 - (1 - q) ** 2), 4.8); welt_(D, 1 - q); warm(D, (-3, 3, 6), 300 + 700 * q); k(t, 1.7, ((-3.0, -6.4, 6.3), (-4.0, 6, 7.6)), ((-2.7, -7.4, 6.2), (-3.9, 6, 7.5)), 58)
@shot('g', 'S24', 'post', 'briefe', 'pfuetze')
def s24(D, t, T):
    w = Z('S24~lands') - Z('S24'); u = ein(t, w - .25, w + .12) ** 2; P = D['post']; P.pose(.3 * u, -1.2 + 3.4 * u, 3.0 * (1 - u) + .50 * u, dreh=.75 * (1 - u) + .15 * u, kipp=(1.5 * u, 0), kopf=(-.05 - .75 * u, -.35 * (1 - u), .05), rumpf=(.18 * (1 - u), 0, 0), aL=(1.9 + .8 * u, .7), aR=(-.9 + 3.6 * u, .8), bL=1.25 * (1 - u), bR=-1.15 * (1 - u)); P.gesichtsbild('schock' if t < w + .25 else 'zu', (0, -.6), 0); n = max(0.0, t - w - .1)
    for o, a, b, c, d in D['br']: o.location = (a, -1.5 + b, max(.25, c + .5 - 5 * n * n - .3 * u)); o.rotation_euler = (d * (1 - u) + PI / 2, .3, d + n)
    setz(D['pfuetze'], (.2, -2.6, 0)); welt_(D, 0); warm(D, (0, -1, 3), 500); k(t, 1.5, ((1.4, -13.4, 5.4), (.2, 0, 3.4)), ((1.0, -11.4, 5.8), (.2, 0, 1.9)), 56, wucht=1.0 * float(0 < n < .18))
@shot('b', 'S25', 'bo', 'weck', 'bett', 'decke', 'nacht', 'sonb', 'koffer')
def s25(D, t, T): w = Z('S25~ready') - Z('S25'); q = plopp(t, .05, .3); B = D['bo']; bekifft(B, T, -.8, -4.2, 0, 'high_ernst' if t < w else 'high_grinst', (0, 0), aR=(.1, .12), aL=(.1, .1) if t < w else (1.0, .9), kopf=(-.05, 0, .07)); zeig(D['krawatte'], True); hand(B, D['koffer'], -1, (0, 0, -1.75), gr=.95); weck(D, T, 0, blick=(.4, -.2), lid=.0, mund=(1.0, .7)); sonne_(D, 22); welt_(D, 0); warm(D, (-.8, -4, 4), 750); k(t, 1.5, ((-.3, -14.2, 2.9), (-.8, -4, 3.1)), ((-.5, -12.2, 3.5), (-.8, -4, 3.4)), 54)
@shot('b', 'S26', 'kal', 'kfe', 'bo')
def s26(D, t, T): w = Z('S26~holiday') - Z('S26'); setz(D['kal'], (1.7, 7.9, 6.8), (0, 0, 0), 1.5); q = ein(t, w, w + .25); B = D['bo']; bekifft(B, T, 3.5, 3.4, -.35 + .0 * q, 'high' if t < w + .2 else 'high_weint', (-.8, .4) if t < w + .2 else (0, 0), kopf=(-.06, -.35 * (1 - q), .08 + .08 * q), aL=(.1, .1), aR=(.1, .1)); zeig(D['krawatte'], True); welt_(D, 0); warm(D, (-.5, 3, 5.6), 800); k(t, 1.5, ((2.0, -5.0, 5.6), (2.3, 5, 5.9)), ((2.0, -3.8, 5.7), (2.3, 5, 6.0)), 58, wucht=.4 * float(w < t < w + .15))
@shot('b', 'S27', *BE)
def s27(D, t, T): w = Z('S27~bed') - Z('S27'); u = ein(t, w - .45, w); B = D['bo']; imbett(D, T, 'high_grinst' if t > w else 'high', (0, 0), None, aL=(2.3 - 1.5 * ein(t, w, w + .3), .5), aR=(2.3 - 1.5 * ein(t, w, w + .3), .5), kopf=(.05 - .2 * (1 - u), 0, .12)); B.w.location.z += 4.5 * (1 - u) ** 1.2; zeig(D['krawatte'], True); D['decke'].scale = (1, 1, 1 - .10 * math.exp(-6 * max(0, t - w)) * math.cos(22 * max(0, t - w)) * float(t > w)); weck(D, T, 0, blick=(.9, .6), lid=.25, mund=(.6, .1)); sonne_(D, 22); welt_(D, 0); warm(D, (0, 1, 4), 800); k(t, 1.8, ((-.3, -9.6, 5.3), (-.3, 2, 4.9)), ((-.3, -8.6, 5.2), (-.3, 2, 4.8)), 58, wucht=.7 * float(w < t < w + .18))
@shot('b', 'S28', *BE)
def s28(D, t, T): w = Z('S28~tired') - Z('S28'); g = ein(t, w - .7, w - .1) * (1 - ein(t, w + .3, w + .6)); imbett(D, T, 'high', (-.7, -.2), None, kopf=(.05, .25, .1)); D['bo'].w.location.x += 1.5; zeig(D['krawatte'], True); weck(D, T, 0, dreh=.05, blick=(0, .2), lid=.45 + .5 * g, mund=(.5 + .5 * g, .15 + 1.5 * g), zeiger=(-1.25 - .6 * g, 1.25 + .6 * g), arme=(.3 + 2.3 * g, .3 + 2.3 * g), neig=.06 * math.sin(T * 2), nick=-.12 * g); q = plopp(t, w + .35, .25); zeig(D['wmaske'], q > .02); D['wmaske'].scale = (1, 1, max(.02, q)); sonne_(D, 22); welt_(D, 0); warm(D, (-1.8, 1, 3.8), 480); k(t, 2.2, ((-1.9, -4.4, 4.2), (-1.7, 1.6, 3.7)), ((-1.95, -3.5, 4.0), (-1.9, 1.6, 3.55)), 48)
@shot('b', 'S29', *BE)
def s29(D, t, T):
    w = Z('S29~snooze') - Z('S29'); e = Z('S29.ende') - Z('S29'); q = ein(t, w - .05, w + .08); f = ein(t, e - .1, e + .7); F = min(T, Z('S29') + w + .05); B = D['bo']; r = ein(t, 0, w - .35)
    bekifft(B, F, 1.0, 1.2, -.35, 'high_redet' if t < w - .2 else 'high_staunt', (-.8, -.3) if t < w else (-.9, .2), hoch=.25, bL=1.45, bR=1.45, aL=(1.9, .5), aR=(.5, .1), kopf=(-.05 + .10 * (1 - q), -.15, .08)); zeig(D['krawatte'], True)
    bpy.context.view_layer.update(); h = B.kopf.matrix_world @ Vector((0, -.60, .52)); W_ = D['weck']; W_.pose(-1.75 + .22 * r, .2, WZ + .0 + .55 * r, .95, T, (.9, .5), .55, (.7, .12 if t < w else .35), (.3, .0), gross=.9, neig=.05); zeig(D['wmaske'], True); D['wmaske'].location = (0, .03, .34)
    A = W_.arm[1]; bpy.context.view_layer.update(); a = A.matrix_world.translation; A.rotation_euler = (0, 0, 0); l = (h - a).length; z_ = (h - a).normalized(); ruhe = Vector((.5, -.1, -.85)).normalized(); ri = ruhe.lerp(z_, ein(t, w - .45, w + .05)).normalized(); M = W_.k.matrix_world.to_3x3().inverted(); v = (M @ ri).normalized(); A.rotation_mode = 'QUATERNION'; A.rotation_quaternion = Vector((.45, -.06, -.88)).normalized().rotation_difference(v); A.scale = (lerp(1, max(1, l / .68 / .9), ein(t, w - .45, w + .05)),) * 3
    sonne_(D, 22 - 19 * f ** 2, 5.0, wach=f > .05); welt_(D, f); D['lichtb'].data.energy = 400 * f; warm(D, (-.3, 1, 4.4), lerp(620, 90, ein(t, e + .5, e + 1.1))); D['nacht'].location = (-1.55, .4, 0); k(t, e + 2.0, ((-.35, -9.0, 5.5), (-.45, 2, 5.1)), ((-.45, -7.8, 5.6), (-.5, 2, 5.3)), 58, wucht=.6 * float(w < t < w + .15))
start(2.0)
