"""Every Hit Cracks YOU (560), Teil 2: Der Umarmte, der Lächelnde, der erste eigene Schlag."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.risswelt import *
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
KN = dict(hoch=-1.55, bL=-1.45, bR=-1.45)
def paar_(D, T, na='traurig', ba='ernst', nb=(.2, .5), bb=(0, .6), q=1.0, by=1.75, k=(-.30, 0, 0), arme=None):
    """Held kniet, Bram hockt vor ihm (Blick zueinander)"""
    ROH(D['nilo'], -1.35, 0, 0, HP * .72, kopf=(k[0] + .02 * math.sin(T * 2), k[1], k[2]), rumpf=(.12, 0, 0), aL=(.35, .1), aR=(.30, .1), **KN); ROH(D['bram'], 1.45, .35, 0, -HP * .72, kopf=(.30, 0, 0), rumpf=(.22 + .015 * math.sin(T * 1.6), 0, 0), aL=arme[0] if arme else (.45, .1), aR=arme[1] if arme else (.5, .1), hoch=-1.35, bL=-1.25, bR=-1.25); D['nilo'].gesichtsbild(na, nb, zu(T, 0)); D['bram'].gesichtsbild(ba, bb, zu(T, 1)); zeig(D['bram'].schild, False); zeig(D['nilo'].waffe, False)
def heer_(D, y=3.0, d=0.0): D['heer'].location = (0, y, 0); D['heer'].rotation_euler = (0, 0, d)
def ruhig(F, w=(-1.05, 0, 0)): F.waffe.rotation_euler = w
# ------------------------------------------------ Aufprall
@shot('m', 0.0, 'nilo', 'bram', 'br_')
def s01(D, t, T):
    q = klemm(t / .07); h = max(0, .06 - t); ROH(D['bram'], 0, 1.2, 0, 0, kopf=(-.35 + .2 * q, 0, .1), rumpf=(-.10 - .15 * math.exp(-4 * t), 0, 0), aL=(.5, 1.25), aR=(.5, 1.25), hoch=-.35, bL=.35, bR=-.35); D['bram'].gesichtsbild('zu_wut', (0, 0), 0); ROH(D['nilo'], -.35, -2.0, 0, PI - .1, kopf=(-.1, 0, 0), rumpf=(.55, -.2, 0), aR=(1.25, -.1), aL=(-.5, .7), bL=.7, bR=-.8, hoch=1.6 * h / .06 - .35); D['nilo'].waffe.rotation_euler = (1.0, 0, 0); D['nilo'].gesichtsbild('schrei', (0, 0), 0); zeig(D['bram'].schild, False); D['rn'].setz(1); D['rb'].setz(1)
    X = [(.03, (.3, -.6, 6.0), 2.0)]; D['stern'].pose(t, X, 2.2); D['funken'].pose(t, X, 2.4); D['gold'].pose(t, X, 2.6); D['br'].pose((0, -.6, 0), t - .04, 1.25, .8); D['krone'].pose(t, [(.03, (0, -.6, 0), 1.8)]); D['krone2'].pose(t, [(.06, (0, -.6, 0), 1.2)]); D['blitz'].data.energy = 16 * math.exp(-5 * t); gluehen(D, (.2, -3.0, 5.8), 2600 * math.exp(-3 * t) + 300); ges(D, (5, -8, 9), (0, 0, 5), 900); fk(t, 1.0, ((3.2, -11.2, 1.0), (0, 0, 4.8)), ((3.6, -14.2, 1.4), (0, 0, 5.0)), 56, .08, None, None, 1, 2, .55 * math.exp(-3.5 * t))
@shot('m', .92, 'nilo')
def s01b(D, t, T): q = klemm(t / 1.0); steh(D['nilo'], 0, 0, 0, T, 0, 'schock', (0, .1), kopf=(-.05, 0, .06), blinz=False); D['rn'].setz(.45 + .55 * q, .5); gluehen(D, (0, -2.4, 4.4), 160 + 260 * q); D['gold'].pose(t, [(.1, (-.3, -.7, 4.6), .7), (.45, (.3, -.7, 4.3), .7)], .7); ges(D, (-2.4, -4.5, 6), (0, 0, 4.4), 200); fk(t, 1.0, ((.3, -3.6, 4.1), (0, 0, 4.42)), ((.05, -2.3, 4.3), (0, 0, 4.48)), 40, -.05, None, None, 1, 0, .05, 2)
@shot('m', 1.86, 'nilo', 'bram')
def s02(D, t, T): q = klemm(t / .30); paar_(D, T, 'schock', 'zu', (.2, .2), (0, 0), k=(-.10, 0, 0), arme=((1.5 * q, -.25 * q), (1.5 * q, -.25 * q))); D['nilo'].w.location.x = -.55 - .5 * (1 - q); D['bram'].w.location.x = 1.35 - .3 * q; D['rn'].setz(1 - .55 * klemm((t - .35) / .8)); D['rb'].setz(1); gluehen(D, (.1, -2.8, 4.0), 620); ges(D, (-4, -8, 7), (0, 0, 4), 700); fk(t, 1.4, ((.5, -11.5, 1.2), (.2, 0, 4.3)), ((.35, -9.6, 1.5), (.2, 0, 4.2)), 50, .02)
@shot('m', Z('S01~hurt') - .02, 'nilo')
def s02b(D, t, T): steh(D['nilo'], 0, 0, .15, T, 0, 'traurig', (.1, .3), kopf=(.02, 0, .06), aL=(1.35, -.35)); D['rn'].setz(.45 - .45 * klemm(t / .9), .5); gluehen(D, (.2, -2.4, 4.0), 260 * (1 - klemm(t / .9))); ges(D, (-2.4, -4.5, 6), (0, 0, 4.4), 260); fk(t, 1.1, ((.3, -3.5, 4.0), (0, 0, 4.42)), ((.2, -2.9, 4.2), (0, 0, 4.45)), 40, .02)
@shot('m', Z('S02') - .10, 'bram')
def s03(D, t, T): steh(D['bram'], 0, 0, .08, T, 1, 'laecheln', (0, .3), kopf=(.18, 0, .05)); zeig(D['bram'].schild, False); D['rb'].setz(1); gluehen(D, (.3, -3.0, 5.4), 160 + 300 * math.exp(-3 * t)); D['gold'].pose(t, [(.05, (.4, -.9, 5.8), .7)], .6); ges(D, (3.2, -6, 8), (0, 0, 6), 460); fk(t, 1.5, ((.6, -5.8, 5.2), (0, 0, 5.9)), ((.3, -4.7, 5.5), (0, 0, 6.0)), 42, -.02)
@shot('m', Z('S02.ende') + .16, 'nilo', 'bram')
def s04(D, t, T): paar_(D, T, 'schock', 'ernst', (.3, .1)); D['rn'].setz(0); D['rb'].setz(1); gluehen(D, (1.0, -2.6, 4.6), 180); ges(D, (-4, -9, 7), (0, 0, 4), 700); fk(t, 1.6, ((-2.0, -12.0, 5.8), (.1, 2, 5.2)), ((-.6, -13.0, 2.0), (.1, 2, 5.6)), 54, .02)
@shot('m', Z('S03') - .10, 'nilo')
def s05(D, t, T): q = klemm((t - .7) / .3); steh(D['nilo'], 0, 0, .3, T, 0, 'schock', (.1, .2 - .5 * q), kopf=(.05 - .1 * q, 0, .04)); D['rn'].setz(0); ges(D, (-2.4, -4.5, 6), (0, 0, 4.4), 280); fk(t, 1.6, ((.5, -3.9, 4.0), (0, 0, 4.4)), ((.35, -3.2, 4.1), (0, 0, 4.45)), 40, -.02)
@shot('m', Z('S04') - .12, 'bram')
def s06(D, t, T): steh(D['bram'], 0, 0, .10, T, 1, 'traurig', (0, .4), kopf=(.22, 0, .04), aL=(.9, .05), aR=(.9, .05)); zeig(D['bram'].schild, False); D['rb'].setz(1); gluehen(D, (.4, -3.4, 4.4), 260); ges(D, (3.6, -6, 8), (0, 0, 5), 500); fk(t, 1.6, ((1.0, -7.8, 2.2), (0, 0, 4.0)), ((.6, -7.0, 4.2), (0, 0, 5.3)), 48, .03)
@shot('m', Z('S05') - .14, 'nilo')
def s07(D, t, T): steh(D['nilo'], 0, 0, .2, T, 0, 'angst', (.1, .1), kopf=(-.04, 0, .05)); D['rn'].setz(0); ges(D, (-2.4, -4.5, 6), (0, 0, 4.4), 270); fk(t, 1.2, ((.2, -3.3, 4.1), (0, 0, 4.42)), ((.1, -2.7, 4.25), (0, 0, 4.46)), 38, .02)
# ------------------------------------------------ Was mit Mila war
@shot('m', Z('S06') - .12, 'mila', 'W')
def s08(D, t, T):
    """Erinnerung: Mila schubst den Jungen von der Stufe"""
    z = Z('S06~pushed') - Z('S06') + .10; u = max(0, t - z); q = klemm((t - z + .10) / .14); f = klemm((t - z - .05) / .55); J = D['W'][2]; [zeig(D['W'][i].w, False) for i in (0, 1, 3)]; J.w.scale = (.72,) * 3; zeig(J.waffe, False); D['rw'][2].setz(0); D['mila'].pose(-1.15, 0, dreh=HP - .25, rumpf=(.12 + .35 * q, 0, 0), kopf=(-.1, -.2, 0), aL=(.4 + 1.2 * q, 0), aR=(.4 + 1.2 * q, 0), bL=.5 * q, bR=-.5 * q); D['mila'].gesichtsbild('wut' if u < .5 else 'schock', (0, 0), 0); D['rm'].setz(0)
    ROH(J, 1.1 + 1.9 * f, 0, 0, -HP + .25, kopf=(-.3 * f, 0, 0), rumpf=(-.3 * f, 0, 0), aL=(.3 + 1.2 * f, .2 + .9 * f), aR=(.3 + 1.2 * f, .2 + .9 * f), bL=.3 + .9 * f, bR=.2 + 1.0 * f, hoch=-1.3 * f * f, kipp=(-.55 * f, 0)); J.gesichtsbild('schock', (0, 0), 0); D['krone'].pose(t, [(z + .55, (3.0, 0, 0), .5)]); ges(D, (-1, -8, 6), (.6, 0, 3), 800); fk(t, 1.6, ((-.2, -8.8, 1.6), (.4, 0, 2.7)), ((.6, -8.0, 1.6), (.7, 0, 2.6)), 46, .03)
@shot('m', Z('S06~six') - .75, 'mila')
def s08b(D, t, T): q = klemm(t / .7); steh(D['mila'], 0, 0, 0, T, 0, 'weint', (0, .4), kopf=(.18, 0, .08), aL=(1.6, -.45), aR=(1.6, -.45)); D['rm'].setz(q); gluehen(D, (.2, -1.9, 3.0), 90 * q); ges(D, (-2.2, -4, 4.6), (0, 0, 3), 170); fk(t, 1.4, ((.3, -3.6, 2.9), (0, 0, 3.0)), ((.1, -2.7, 3.0), (0, 0, 3.1)), 40, .03)
@shot('m', Z('S06.ende') + .22, 'mila', 'bram')
def s09(D, t, T): q = klemm((t - .30) / .9); steh(D['mila'], -.9, -1.0, .75, T, 0, 'weint' if t < .9 else 'laecheln', (.2, -.3), kopf=(-.28, 0, 0), aL=(.9, .1)); hocke(D['bram'], 1.75, .2, -.95, .75, 'laecheln', kopf=(.38, 0, 0), aL=(.4, .1), aR=(1.25, -.2)); zeig(D['bram'].schild, False); D['rm'].setz(1 - q); D['rb'].setz(1); gluehen(D, (.1, -2.6, 2.6), 280); ges(D, (-3, -8, 6), (0, 0, 3), 700); fk(t, 1.9, ((-.3, -9.6, 1.4), (.4, 0, 3.0)), ((-.1, -8.4, 1.6), (.4, 0, 3.1)), 46, .02)
@shot('m', Z('S07~every') - .10, 'mila')
def s09b(D, t, T): steh(D['mila'], 0, -9.0, PI + .4, T, 0, 'laecheln', kopf=(-.15, .3, .06), aL=(.5, .1), aR=(.2, .1)); ges(D, (4, -14, 7), (0, -9, 3), 500); fk(t, 1.6, ((1.6, -16.0, 2.1), (.2, 0, 5.2)), ((1.3, -14.9, 2.2), (.2, 0, 5.6)), 52, -.02)
@shot('m', Z('S08') - .22, 'nilo')
def s10(D, t, T): steh(D['nilo'], 0, 0, .15, T, 0, 'weint_redet', (.1, .1), kopf=(-.08, 0, .08)); D['rn'].setz(0); ges(D, (-2.4, -4.5, 6), (0, 0, 4.4), 280); fk(t, 1.4, ((.3, -3.5, 4.1), (0, 0, 4.42)), ((.12, -2.5, 4.3), (0, 0, 4.47)), 40, .02)
@shot('m', Z('S08.ende') + .30, 'nilo', 'bram')
def s11(D, t, T): paar_(D, T, 'traurig', 'ernst', (.3, .1), (0, .4)); D['rn'].setz(0); D['rb'].setz(1); gluehen(D, (1.0, -2.6, 4.6), 160); ges(D, (4, -8, 7), (0, 0, 4), 800); fk(t, 1.0, ((-3.2, -8.2, 3.2), (.9, 0, 4.7)), ((-3.0, -7.4, 3.4), (1.0, 0, 4.8)), 48, -.03)
@shot('m', Z('S09') - .12, 'bram')
def s12(D, t, T): steh(D['bram'], 0, 0, -.12, T, 1, 'ernst', (0, .2), kopf=(.14, 0, -.03)); zeig(D['bram'].schild, False); D['rb'].setz(1); gluehen(D, (-.3, -3.0, 5.4), 120); ges(D, (-3.2, -6, 8), (0, 0, 6), 440); fk(t, 1.9, ((-.6, -5.6, 5.3), (0, 0, 5.95)), ((-.3, -4.3, 5.6), (0, 0, 6.05)), 41, .02)
@shot('m', Z('S10') - .30, 'nilo')
def s13(D, t, T): q = klemm((t - .3) / .4); steh(D['nilo'], 0, 0, -.1, T, 0, 'ernst' if t < .7 else 'schock', (0, .5 - .5 * q), kopf=(.18 - .2 * q, 0, -.03)); D['rn'].setz(0); ges(D, (2.4, -4.5, 6), (0, 0, 4.4), 260); fk(t, 1.1, ((-.2, -3.2, 4.2), (0, 0, 4.42)), ((-.08, -2.4, 4.35), (0, 0, 4.47)), 38, -.03)
@shot('m', Z('S11') - .12, 'bram')
def s14(D, t, T): steh(D['bram'], 0, 0, .12, T, 1, 'ernst', (0, .1), kopf=(.08, 0, .03), aR=(.8, .2)); zeig(D['bram'].schild, False); D['rb'].setz(1); gluehen(D, (.4, -3.2, 5.0), 200); ges(D, (3.2, -6, 8), (0, 0, 6), 480); fk(t, 1.2, ((.8, -7.4, 4.0), (0, 0, 5.4)), ((.6, -6.4, 4.4), (0, 0, 5.6)), 44, -.03)
@shot('m', Z('S11~How') - .05, 'koenig', 'heer')
def s15(D, t, T): steh(D['koenig'], 0, -3.0, 0, T, 0, 'laecheln', (0, 0), kopf=(-.05, 0, .05), aL=(.1, .2), aR=(.1, .2)); heer_(D, 1.6); D['rk'].setz(0); [r.setz(1) for r in D['rw']]; ges(D, (-3, -9.5, 7), (0, -2, 4), 640); fk(t, 1.7, ((-2.2, -12.6, 1.4), (0, 0, 4.0)), ((1.4, -11.6, 1.8), (0, 0, 4.1)), 50, .02)
@shot('m', Z('S11.ende') + .15, 'koenig')
def s15b(D, t, T): steh(D['koenig'], 0, 0, 0, T, 0, 'laecheln', (0, 0), kopf=(0, 0, .04), blinz=False); D['rk'].setz(0); ges(D, (-2.2, -4.5, 6), (0, 0, 4.7), 330); fk(t, 1.0, ((.2, -3.6, 4.5), (0, 0, 4.75)), ((.05, -2.5, 4.65), (0, 0, 4.8)), 38, .02)
@shot('m', Z('S12') - .28, 'nilo')
def s16(D, t, T): steh(D['nilo'], 0, 0, .05, T, 0, 'schock', (0, 0), kopf=(0, 0, .02), blinz=False); D['rn'].setz(0); ges(D, (2.4, -4.5, 6), (0, 0, 4.4), 280); fk(t, 1.2, ((-.15, -3.0, 4.25), (0, 0, 4.42)), ((0, -2.0, 4.4), (0, 0, 4.48)), 38, -.04)
# ------------------------------------------------ Der König kommt
@shot('m', Z('S13') - .36, 'koenig', 'heer', 'nilo', 'bram')
def s17(D, t, T): lauf(D['koenig'], .2, 8.5 - 1.6 * t, 0, T, 6.0, .4, 'laecheln', arme=(.4, .4)); heer_(D, 12.0 - 1.6 * t); steh(D['nilo'], -2.4, -2.2, PI - .3, T, 0, 'wut'); steh(D['bram'], 2.3, -1.4, PI + .3, T, 1, 'ernst'); D['rn'].setz(0); D['rb'].setz(1); zeig(D['bram'].schild, False); ruhig(D['nilo'], (.3, 0, 0)); ges(D, (0, 1, 9), (0, 8, 4), 1000); fk(t, 1.5, ((.4, -11.5, 1.3), (.1, 6, 4.8)), ((.2, -10.0, 1.3), (.1, 6, 4.9)), 52, .02)
@shot('m', Z('S13~He') - .10, 'koenig', 'heer')
def s18(D, t, T): k = max(0, math.sin(T * 13)); steh(D['koenig'], 0, -1, .1, T, 0, 'laecheln', (0, .1), kopf=(-.06, 0, .08), aL=(1.35, -.42 - .16 * k), aR=(1.35, -.42 - .16 * k)); heer_(D, 3.4); ges(D, (-3, -7, 7), (0, -1, 4.4), 520); fk(t, 1.8, ((.8, -7.6, 3.6), (0, 0, 4.4)), ((.4, -6.2, 3.9), (0, 0, 4.6)), 44, -.03)
@shot('m', Z('S14') - .22, 'koenig')
def s19(D, t, T): q = klemm(t / .25); steh(D['koenig'], 0, 0, 0, T, 0, 'laecheln' if t < .2 else 'kalt', (0, .1), kopf=(.10, 0, 0), aR=(1.65 * q, .1), blinz=False); ges(D, (-2.2, -4.5, 6), (0, 0, 4.7), 300); fk(t, .9, ((.2, -4.2, 4.2), (0, 0, 4.7)), ((.05, -3.2, 4.4), (0, 0, 4.78)), 40, .03)
# ------------------------------------------------ Kampf ohne Wehtun: entwaffnen
C0 = Z('S14.ende') + .22; M1 = [C0 + .75, C0 + 1.12, C0 + 1.55]; M2 = [C0 + 2.35, C0 + 2.75]; M3 = [C0 + 3.45, C0 + 3.95, C0 + 4.35]; C1 = C0 + 4.75
TREFFER = M1 + M2 + M3
if '--schnitte' in sys.argv: print('TREFFER', [round(z, 2) for z in TREFFER], 'C0', round(C0, 2), 'C1', round(C1, 2))
def stoss(F, t, z, x, y, d, weg=2.6, au='wut_redet', T=0.0):
    """Soldat stürmt an, sticht zu (Treffzeit z) und rutscht ohne Speer zurück"""
    u = t - z; ri = np.array([math.sin(d), -math.cos(d)]); s = -5.2 * klemm(-u / .75) if u < 0 else -weg * (1 - math.exp(-4 * u)); p = np.array([x, y]) + ri * s
    if u < 0: F.pose(p[0], p[1], dreh=d, rumpf=(.40, 0, 0), kopf=(-.25, 0, 0), aL=(1.2, -.25), aR=(1.35, -.05), bL=.75 * math.sin(T * 13), bR=-.75 * math.sin(T * 13), hoch=-.1); F.waffe.rotation_euler = (1.45, 0, 0); F.gesichtsbild(au, (0, 0), 0)
    else: q = math.exp(-3 * u); F.pose(p[0], p[1], dreh=d, rumpf=(-.45 * q, .3 * q, 0), kopf=(.1 * q, 0, .1), aL=(.9, .5), aR=(1.9 * q + .3, .7 * q + .1), bL=.5 * q, bR=-.3 * q, hoch=-.15); F.gesichtsbild('schock', (0, .2), 0); zeig(F.waffe, False)
def flug(D, i, t, z, p, v=(1.5, 1.0, 9.5)):
    """weggeschlagener Speer dreht sich durch die Luft"""
    o = D[f'fs{i}'] if f'fs{i}' in D else None
    if o is None: N = Netz('fspeer'); N.add(rohr([(0, 2.2, 0), (0, -2.2, 0)], .07, 10), holz('#2a1c16')); N.add(dreh([(0, 0), (.15, .12), (.17, .3), (0, 1.0)], 4), stoff('klinge2', '#cfd8e4', rau=.18, metall=.9), (0, -2.1, 0), (HP, 0, 0)); o = D[f'fs{i}'] = N.fertig(gewicht=False); o['beweglich'] = 1; D['basis'].append(o)
    u = t - z; h = p[2] + v[2] * u - 9 * u * u; zeig_(o, u >= 0 and h > -.3); o.location = (p[0] + v[0] * u, p[1] + v[1] * u, max(h, .1)); o.rotation_euler = (u * 15, .4, u * 5)
def aus_speere(D):
    for i in range(8):
        if f'fs{i}' in D: zeig_(D[f'fs{i}'], False)
def drehhieb(D, t, L, x=0.0, y=0.0, au='wut'):
    """Held schlägt nur Waffen weg: L = [(zeit, richtungswinkel, art)]"""
    K = [(0, {**WACH, 'x': x, 'y': y, 'dreh': L[0][1]})]; v = 0
    for z, d, art in L: K += [(max(v + .04, z - .20), {**AUS[art], 'dreh': d - .25}, 'aus'), (z, {**HIEB[art], 'dreh': d}, 'hieb'), (z + .06, {}, 'halt')]; v = z + .06
    K.append((v + .3, {**WACH, 'dreh': L[-1][1]}, 'sanft')); k = einmal(D, 'dh' + str(round(L[0][0], 3)) + str(len(L)) + str(x), lambda: Kampf(D['nilo'], K)); k.stell(t); D['nilo'].gesichtsbild(au, (0, 0), 0); D['spur'].pose(t, k.klinge((0, -3.35, 0), (0, -4.36, 0))); return k
def stern_(D, t, X, st=1.0): D['stern'].pose(t, X, st); D['funken'].pose(t, X, st); return ruck(t, X, .12)
@shot('m', C0, 'W', 'nilo')
def k01(D, t, T):
    aus_speere(D); L = [z - C0 for z in M1]; D['rn'].setz(0); drehhieb(D, t, [(L[0], HP - .3, 'unten'), (L[1], -HP + .2, 'quer'), (L[2], HP + .2, 'rueck')]); stoss(D['W'][0], t, L[0], 4.3, .3, -HP, T=T); stoss(D['W'][1], t, L[1], -4.3, .2, HP, T=T); stoss(D['W'][2], t, L[2], 4.4, -.6, -HP - .15, T=T); zeig(D['W'][3].w, False); [zeig(D['W'][i].w, t > L[i] - .72) for i in range(3)]; X = [(L[0], (2.5, -.3, 3.9), 1.0), (L[1], (-2.5, -.4, 3.9), 1.0), (L[2], (2.5, -.7, 3.9), 1.0)]; b = stern_(D, t, X); flug(D, 0, t, L[0], (2.6, 0, 4.2), (1.0, 2, 10)); flug(D, 1, t, L[1], (-2.6, 0, 4.2), (-1.0, 2, 10)); flug(D, 2, t, L[2], (2.6, 0, 4.2), (.6, 2, 9)); D['krone'].pose(t, [(z, (0, 0, 0), .5) for z in L]); ges(D, (-2, -10, 7), (0, 0, 3.5), 1600); fk(t, 2.0, ((-1.4, -14.6, 1.0), (0, 1, 4.6)), ((1.4, -13.6, 1.4), (0, 1, 4.6)), 56, .04, None, None, 1, 0, b)
@shot('m', M2[0] - .45, 'W', 'bram')
def k02(D, t, T):
    aus_speere(D); L = [z - (M2[0] - .45) for z in M2]; K = einmal(D, 'bsch', lambda: Kampf(D['bram'], [(0, {**BLOCK, 'x': 0, 'y': .5, 'dreh': 0, 'aL': (1.0, .1)}), (L[0], {}), (L[0] + .06, dict(aL=(1.45, .1), rumpf=(.25, 0, 0)), 'halt'), (L[1], dict(aL=(1.0, .1))), (L[1] + .07, dict(aL=(1.6, .1), rumpf=(.4, 0, 0), y=-.2, bL=.7, bR=-.7, hoch=-.3), 'halt'), (L[1] + .6, {}, 'sanft')])); K.stell(t); D['bram'].gesichtsbild('wut', (0, .1), 0); D['rb'].setz(1); zeig(D['W'][0].w, False); zeig(D['W'][1].w, False); stoss(D['W'][2], t, L[0], -1.3, -4.6, PI - .15, 3.2, T=T); stoss(D['W'][3], t, L[1], 1.5, -4.6, PI + .15, 3.4, T=T); X = [(L[0], (-.6, -2.2, 4.3), 1.1), (L[1], (.7, -2.4, 4.3), 1.3)]; b = stern_(D, t, X); flug(D, 3, t, L[0], (-.8, -2.4, 4.4), (-3, -1, 9)); flug(D, 4, t, L[1], (.9, -2.4, 4.4), (3, -1, 9)); D['krone'].pose(t, [(L[1], (0, -1.4, 0), 1.0)]); gluehen(D, (0, -2.6, 5.6), 220); ges(D, (4, -9, 9), (0, 0, 5), 1500); fk(t, 1.2, ((-3.0, -13.6, 1.8), (0, 0, 4.6)), ((-1.6, -12.8, 1.4), (0, 0, 4.8)), 56, -.05, None, None, 1, 0, b)
@shot('m', M3[0] - .45, 'W', 'nilo', 'bram')
def k03(D, t, T):
    aus_speere(D); L = [z - (M3[0] - .45) for z in M3]; D['rn'].setz(0); D['rb'].setz(1); drehhieb(D, t, [(L[0], .15, 'quer'), (L[1], -.25, 'rueck'), (L[2], .1, 'oben')], -.4, -1.0); steh(D['bram'], .5, 2.9, PI, T, 1, 'wut', aL=(1.0, .3)); D['bram'].schild.rotation_euler = (1.0, 0, 0); zeig(D['W'][3].w, False)
    for i, (x, d) in enumerate(((-2.6, PI - .35), (2.0, PI + .4), (-.3, PI))): stoss(D['W'][i], t, L[i], x, -5.3, d, 3.0, T=T); zeig(D['W'][i].w, t > L[i] - .5)
    X = [(L[0], (-1.4, -3.4, 3.8), 1.0), (L[1], (.9, -3.5, 3.8), 1.0), (L[2], (-.3, -3.8, 3.6), 1.3)]; b = stern_(D, t, X); [flug(D, 5 + i, t, L[i], X[i][1], ((-4, 1, 10), (4, 1, 10), (.5, 2, 12))[i]) for i in range(3)]; D['krone'].pose(t, [(z, (-.4, -1.4, 0), .6) for z in L]); ges(D, (4, -7, 8), (0, 0, 4), 1500); fk(t, 1.6, ((2.8, -13.6, 2.8), (0, 0, 4.4)), ((1.2, -13.0, 1.6), (0, 0, 4.6)), 58, .05, None, None, 1, 0, b)
@shot('m', Z('S15') - .18, 'nilo', 'W')
def k04(D, t, T): steh(D['nilo'], 0, 1.4, 0, T, 0, 'wut_redet', (0, .1), aR=(.4, .5), aL=(1.4, .5), blinz=False); D['rn'].setz(0); ruhig(D['nilo'], (-1.0, 0, 0)); [zeig(F.waffe, False) for F in D['W']]; steh(D['W'][0], -2.5, -2.4, PI - .4, T, 1, 'angst', kopf=(.1, 0, 0)); steh(D['W'][1], 2.6, -2.0, PI + .4, T, 2, 'angst', kopf=(.1, 0, 0)); [zeig(F.w, False) for F in D['W'][2:]]; [r.setz(1) for r in D['rw']]; ges(D, (3, -6, 8), (0, 1.4, 4.4), 800); fk(t, 1.2, ((.5, -9.6, 2.6), (0, 0, 4.2)), ((.3, -8.4, 2.9), (0, 0, 4.3)), 48, .02)
@shot('m', Z('S15~He') - .08, 'W')
def k05(D, t, T):
    q = klemm(t / .5); f = klemm((t - .75) / .3)
    for i, (x, y) in enumerate(((-1.7, 0), (1.7, .3), (-.2, 3.2), (3.4, 3.4))): F = D['W'][i]; steh(F, x, y, .1 * (-1) ** i, T, i, ('angst', 'traurig', 'schock', 'traurig')[i], (0, .6 - .6 * f), kopf=(.32 - .34 * f, 0, .06 * (-1) ** i), aL=(1.35 * q, -.25), aR=(1.35 * q, -.25)); zeig(F.waffe, False); D['rw'][i].setz(1)
    gluehen(D, (0, -2.4, 3.6), 240 * q); ges(D, (-3, -8, 7), (0, 0, 4), 700); fk(t, 1.3, ((-.4, -8.8, 4.8), (0, 0, 3.9)), ((.2, -7.8, 4.4), (0, 0, 4.1)), 48, -.03)
@shot('m', Z('S15.ende') + .12, 'W', 'koenig')
def k06(D, t, T):
    for i, (x, y) in enumerate(((-2.7, -2.0), (2.7, -1.8), (-3.4, 2.0), (3.5, 2.2))): F = D['W'][i]; q = klemm((t - .12 * i) / .4); steh(F, x, y, 0.0 + PI * q, T, i, 'wut'); zeig(F.waffe, False); D['rw'][i].setz(1)
    steh(D['koenig'], 0, 5.4, 0, T, 0, 'schock' if t > .25 else 'laecheln', (0, .1), aR=(.1, .1), kopf=(0, 0, .05)); ges(D, (3, 0, 9), (0, 5.4, 4.6), 900); fk(t, 1.3, ((.6, -9.6, 1.4), (0, 3, 4.5)), ((.4, -8.4, 1.4), (0, 3, 4.6)), 50, .02)
@shot('m', Z('S16') - .14, 'koenig')
def s20(D, t, T): steh(D['koenig'], 0, 0, 0, T, 0, 'schrei', (0, 0), kopf=(-.05, 0, .05), rumpf=(.18, 0, 0), aL=(-.2, .5), aR=(1.2, .4), blinz=False); ges(D, (-2.4, -5, 6), (0, 0, 4.7), 360); fk(t, .9, ((.3, -4.6, 4.0), (0, 0, 4.7)), ((.1, -3.4, 4.3), (0, 0, 4.8)), 42, .05, None, None, 1, 0, .03, 0)
SCHL = Z('S16.ende') + .55
@shot('m', Z('S16~do') - .05, 'koenig', 'nilo')
def s21(D, t, T):
    q = klemm(t / (Z('S16.ende') - Z('S16~do') + .1)); lauf(D['koenig'], .3, 7.5 - 6.2 * q, 0, T, 12, .9, 'schrei', arme=(.6, 1.6)); steh(D['nilo'], -.8, -4.0, PI - .1, T, 0, 'ernst', aL=(.1, .12), aR=(.1, .12)); zeig(D['nilo'].waffe, False); D['rn'].setz(0); ges(D, (3, -4, 8), (0, 3, 4.5), 1100); fk(t, 1.0, ((1.4, -11.8, 1.3), (0, 0, 4.2)), ((1.2, -11.0, 1.2), (0, 0, 4.2)), 52, -.04)
@shot('m', Z('S16.ende') + .10, 'koenig', 'nilo', 'br_')
def s22(D, t, T):
    z = SCHL - (Z('S16.ende') + .10); u = t - z; K = einmal(D, 'kk', lambda: Kampf(D['koenig'], [(0, dict(x=2.3, y=0, dreh=-HP, rumpf=(-.1, .75, 0), kopf=(0, -.6, 0), aR=(1.0, .9), aL=(.9, .2), bL=.2, bR=-.6, hoch=-.15)), (z - .11, {}, 'aus'), (z, dict(x=1.55, rumpf=(.35, -.65, 0), kopf=(-.1, .5, 0), aR=(1.62, -.25), aL=(-.6, .5), bL=.7, bR=-.6, hoch=-.3), 'hieb'), (z + .08, {}, 'halt'), (z + .9, dict(x=1.7), 'sanft')])); K.stell(t); D['koenig'].gesichtsbild('schrei' if u < .35 else 'schock', (0, 0), 0); w = 1 - math.exp(-6 * max(0, u)); ROH(D['nilo'], -1.35 - .9 * w, 0, 0, HP, kopf=(-.05, -.75 * w, .3 * w), rumpf=(-.22 * w, -.3 * w, 0), aL=(.1 - .5 * w, .12 + .4 * w), aR=(.1, .12 + .4 * w), bL=.1, bR=-.45 * w, hoch=-.05); D['nilo'].gesichtsbild('ernst' if u < 0 else 'zu_wut', (0, 0), 0); zeig(D['nilo'].waffe, False); D['rn'].setz(0); X = [(z, (-.55, -.6, 4.4), 1.5)]; D['stern'].pose(t, X, 1.4); D['funken'].pose(t, X, .8); D['krone'].pose(t, [(z + .05, (-1.8, 0, 0), .9)]); D['rk'].setz(.12 * klemm((u - .25) / .3), .0); gluehen(D, (1.0, -2, 4.6), 260 * klemm((u - .25) / .3)); D['blitz'].data.energy = 9 * math.exp(-7 * u) if u > 0 else 0; ges(D, (-1, -9, 7), (.2, 0, 4.2), 1200); fk(t, 1.4, ((.3, -10.6, 2.0), (.1, 0, 4.0)), ((.5, -9.0, 2.6), (.5, 0, 4.3)), 48, .05, None, None, 1, 0, .4 * math.exp(-6 * u) if u > 0 else 0)
@shot('m', SCHL + .72, 'koenig')
def s23(D, t, T): q = klemm((t - .15) / 1.0); steh(D['koenig'], 0, 0, .05, T, 0, 'laecheln' if t < .22 else 'schock', (0, .2), kopf=(.02, 0, .04), aR=(1.45, -.42), blinz=False); D['rk'].setz(.34 * q, .4, ('kopf', 'armR')); D['rk'].setz(0, .4, ('rumpf', 'armL', 'beinL', 'beinR')); gluehen(D, (.2, -2.4, 4.6), 240 * q); D['gold'].pose(t, [(.18, (.3, -.8, 4.8), .6)], .6); ges(D, (-2.4, -4.8, 6), (0, 0, 4.7), 260); fk(t, 1.4, ((.25, -3.9, 4.3), (0, 0, 4.7)), ((.05, -2.6, 4.6), (0, 0, 4.8)), 40, .04)
@shot('m', Z('S17~is') - .12, 'koenig', 'W')
def s24(D, t, T):
    """alle Risse, die er je befohlen hat, kommen nach Hause: Gold fließt von den Soldaten zu ihm"""
    q = klemm(t / 1.1); K = D['koenig']; ROH(K, 0, 0, 0, .05, kopf=(-.25 * q, 0, .1 * math.sin(T * 9) * q), rumpf=(-.12 * q, .06 * math.sin(T * 11), 0), aL=(.5 * q, .9 * q), aR=(.5 * q, .9 * q), hoch=-.1); K.gesichtsbild('schrei', (0, 0), 0); D['rk'].setz(.3 + .7 * q, .6)
    for i, (x, y) in enumerate(((-3.0, 2.6), (3.0, 2.8), (-1.6, 5.2), (1.9, 5.4))): F = D['W'][i]; steh(F, x, y, .25 * (-1) ** (i + 1) * -1, T, i, 'schock', (0, 0)); zeig(F.waffe, False); D['rw'][i].setz(1 - q)
    X = [(k * .13, ((-2.4, 2.2, -1.2, 1.5)[k % 4], 1.6, 3.6), .8) for k in range(8)]; D['gold'].pose(t, X, 1.4); gluehen(D, (0, -2.6, 4.2), 1100 * q); D['blitz'].data.energy = 4 * q; ges(D, (-3, -8, 7), (0, 0, 4), 700); fk(t, 1.4, ((.8, -11.4, 1.0), (0, 0, 4.0)), ((.4, -9.4, 1.4), (0, 0, 4.1)), 52, -.06, None, None, 1, 0, .05, 0)
@shot('m', Z('S18') - .20, 'nilo', 'koenig')
def s25(D, t, T): steh(D['nilo'], -.9, 1.6, .25, T, 0, 'ernst', (.2, .5), kopf=(.18, 0, 0), aL=(.05, .12), aR=(.05, .12)); zeig(D['nilo'].waffe, False); D['rn'].setz(0); knien(D['koenig'], 1.5, -1.6, PI + .5, 'schock', kopf=-.2); D['rk'].setz(1); gluehen(D, (1.0, -.2, 3.2), 300); ges(D, (-3, -5, 7), (-.9, 1.6, 4.4), 620); fk(t, 1.4, ((.9, -8.2, 1.2), (-.1, 0, 3.8)), ((.7, -7.2, 1.3), (-.1, 0, 4.0)), 50, .03)
# ------------------------------------------------ Wer trägt ihn?
@shot('m', Z('S18.ende') + .32, 'bram', 'mila')
def s26(D, t, T):
    """Mila läuft, Bram sinkt auf die Stufe; sein Körper ist fast nur noch Risse"""
    q = sanft((t - .1) / .9); D['bram'].pose(1.0, 1.5, dreh=-.35, hoch=-1.55 * q, bL=-1.45 * q, bR=-1.45 * q, rumpf=(.35 * q, 0, 0), kopf=(.4 * q, 0, 0), aL=(.4 * q, .1), aR=(.4 * q, .1)); D['bram'].gesichtsbild('zu' if t > .5 else 'traurig', (0, .4), 0); zeig(D['bram'].schild, False); D['rb'].setz(1); lauf(D['mila'], -3.2 + 2.0 * klemm(t / 1.2), -1.0 + 1.0 * klemm(t / 1.2), HP + .7, T, 13, .8, 'angst'); gluehen(D, (.6, -1.6, 3.8), 420); ges(D, (-3, -8, 7), (0, 0, 4), 800); fk(t, 1.9, ((-.3, -11.0, 1.4), (.1, 1, 4.0)), ((-.2, -9.6, 1.6), (.2, 1, 3.8)), 50, .02)
@shot('m', Z('S19') - 1.30, 'bram', 'nilo', 'mila', 'W')
def s27(D, t, T):
    """Alle legen eine Hand auf ihn; jeder nimmt einen Riss"""
    q = klemm((t - .35) / 1.6); knien(D['bram'], 0, 1.2, 0, 'traurig' if t < 1.0 else 'schock', kopf=.15); zeig(D['bram'].schild, False); D['rb'].setz(1 - q, .6); P = ((D['nilo'], -2.35, .2, HP - .25), (D['mila'], 1.55, -.9, -HP + .75), (D['W'][0], -2.6, 3.4, HP + .55), (D['W'][1], 2.7, 2.9, -HP - .5)); [zeig(F.w, False) for F in D['W'][2:]]
    for i, (F, x, y, d) in enumerate(P): h = klemm((t - .12 * i) / .35); steh(F, x, y, d, T, i, 'ernst' if i else 'laecheln', (0, .3), kopf=(.15, 0, 0), aL=(1.35 * h, -.1), aR=(1.35 * h, -.1)); hasattr(F, 'waffe') and F.waffe is not None and zeig(F.waffe, False)
    D['rn'].setz(.40 * q, .5, ('kopf', 'armR')); D['rn'].setz(0, .5, ('rumpf', 'armL', 'beinL', 'beinR')); D['rm'].setz(.8 * q); D['rw'][0].setz(.4 * q); D['rw'][1].setz(.4 * q); D['gold'].pose(t, [(.4 + .3 * k, (0, -.4, 4.2), .7) for k in range(5)], 1.0); gluehen(D, (0, -2.0, 4.2), 520); ges(D, (3, -9, 8), (0, 0, 4), 900); fk(t, 2.4, ((-1.0, -12.4, 1.6), (0, 1, 4.3)), ((.6, -11.0, 2.0), (0, 1, 4.3)), 52, .03)
@shot('m', Z('S19~without') - .15, 'koenig', 'heer')
def s28(D, t, T): steh(D['koenig'], 0, -3, 0, T, 0, 'laecheln', kopf=(-.05, 0, .05)); heer_(D, 1.2); D['rk'].setz(0); [r.setz(1) for r in D['rw']]; ges(D, (-3, -9.5, 7), (0, -2, 4), 560); fk(t, 1.3, ((.5, -8.8, 3.2), (0, -1, 4.3)), ((.2, -7.0, 3.7), (0, -1, 4.6)), 46, .02)
@shot('m', Z('S19~Ask') - .10, 'bram')
def s29(D, t, T): q = klemm((t - .2) / .8); steh(D['bram'], 0, 0, 0, T, 1, 'laecheln', (0, .1 - .3 * q), kopf=(.12 - .18 * q, 0, .04)); zeig(D['bram'].schild, False); D['rb'].setz(0); ges(D, (3.0, -6, 8), (0, 0, 6), 520); fk(t, 1.0, ((.4, -5.4, 5.5), (0, 0, 6.0)), ((.2, -4.6, 5.7), (0, 0, 6.05)), 41, -.02)
@shot('m', Z('S19~carrying') - .05, 'nilo', 'mila')
def s30(D, t, T): steh(D['nilo'], .55, 0, -.1, T, 0, 'laecheln', (0, .1), kopf=(.04, 0, -.06), aR=(.12, .20)); zeig(D['nilo'].waffe, False); steh(D['mila'], -1.55, -.2, .12, T, 1, 'laecheln', (.2, -.2), kopf=(-.12, 0, .10), aL=(.35, .42)); D['rn'].setz(1, .0, ('kopf', 'armR', 'rumpf')); D['rm'].setz(1); gluehen(D, (.4, -2.8, 4.4), 220 + 60 * math.sin(T * 4)); ges(D, (-3, -7, 6), (0, 0, 4), 480); fk(t, 2.6, ((-.2, -7.2, 3.2), (-.1, 0, 3.9)), ((.35, -4.3, 4.0), (.3, 0, 4.25)), 46, .02)
start(1.9)
