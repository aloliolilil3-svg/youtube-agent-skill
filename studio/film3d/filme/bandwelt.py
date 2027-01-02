"""Welt für „Somebody returned you“ (592, 1 Teil): In dieser Stadt kann man alles innerhalb von 30 Tagen zurückgeben. Signalfarbe: rotes Etikett (RETURN), am Ende goldenes (MINE).
Orte: f = Rückgabe-Halle mit Band und dem Kauer, s = Rückgabe-Schalter an der Straße, h = das volle kleine Haus."""
import sys, os, random as _r; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.kettenwelt import *; from bauten import holz, dielen, tuchst, pflaster; import bestie as BE
from filme.vulkanwelt import lack_, putz; from sachen import Hund; from filme.schuldwelt import dauer, fuell, glut
ORTE.clear(); HP = PI / 2; BZ = 1.30; ROT = '#e0241c'
# ------------------------------------------------ Etiketten
def etikett(name, eltern=None, zeilen=('RETURN',), c=ROT, gr=1.0, ts='#fff6e6', alt=False, b=1.5, h=.86, tg=.30):
    """Papieranhänger: Ecken schräg, Loch mit Ring; Schrift vorn (−Y)"""
    P = punkt(name, eltern); P.scale = (gr,) * 3; N = Netz(name); st = stoff('etik' + name, c, klar(c, .62 if alt else .84), rau=.8, skala=2.5, menge=.9 if alt else .4, licht=0 if alt else .22); x, z = b / 2, h / 2; f = .24
    N.add(prisma([(-x, -z + f), (-x + f, -z), (x, -z), (x, z), (-x + f, z), (-x, z - f)], .05), st, glatt=False); N.add(rohr([(-x + .24 + .09 * math.cos(a), -.035, .09 * math.sin(a)) for a in np.linspace(0, TAU, 19)[:-1]], .03, 8, False), stoff('oese', '#d8b060', rau=.3, metall=.9)); N.fertig(P, winkel=40); t = stoff('etikt' + name, ts, rau=.8, licht=0 if alt else .35)
    for i, s in enumerate(zeilen): schrift(s, tg, t, (.10, -.04, ((len(zeilen) - 1) / 2 - i) * tg * 1.22 - tg * .36), (HP, 0, 0), .012, font='fett', eltern=P)
    return P
def klar(c, f): r = [int(c[i:i + 2], 16) for i in (1, 3, 5)]; return '#%02x%02x%02x' % tuple(int(klemm(v * f, 0, 255)) for v in r)
def schnur(P, n=.5): N = Netz('schnur'); N.add(rohr([(-.5, 0, 0), (-.62, .05, n * .5), (-.55, .1, n)], .022, 6), stoff('schnur', '#d8c8a0', rau=1)); N.fertig(P)
def am_arm(P, F, v=-1, p=(0, -.40, -1.18), rot=(0, 0, 0)): P.parent = F.armL if v > 0 else F.armR; P.location = p; P.rotation_euler = rot; N = Netz('armband'); N.add(rohr([(.37 * math.cos(a), .37 * math.sin(a), -1.0) for a in np.linspace(0, TAU, 25)[:-1]], .05, 8, False), stoff('armbandst', '#e8dcc0', rau=.9)); N.fertig(F.armL if v > 0 else F.armR); return P
# ------------------------------------------------ Der Kauer: Presse mit Zähnen, Lampenaugen und Schornsteinen; Schaut nach −Y, Scharnier hinten
class Kauer:
    def __init__(s):
        s.w = punkt('kauer'); s.w.location = (0, 12, 0); e = BE.eisen('#4a4e58'); d = BE.eisen('#2c2e36'); ro = stoff('kauerrot', '#7a1a14', '#3a0c0a', rau=.5, skala=1.4, menge=1, metall=.35, beule=.4, bskala=10); za = BE.knochenst('#e8e0c8', 'kauerzahn'); dk = stoff('schlund', '#050304', rau=1); ms = stoff('kmessing', '#c8903a', '#7a5420', rau=.35, metall=.85)
        N = Netz('kunten'); N.k(ro, 9.6, 8.0, 1.0, 0, 0, .5, .12); N.k(e, 10.2, .9, 1.25, 0, -3.9, .62, .12); [N.k(ro, 1.5, 7.6, 3.2, v * 4.35, .2, 1.8, .15) for v in (-1, 1)]; N.k(dk, 7.4, .4, 8, 0, 3.9, 4.2, .05); N.k(e, 10.4, 1.6, 9.2, 0, 4.9, 4.6, .15)
        [N.add(kugel(.12, .07, .12, 10), ms, (x, -4.38, .62)) for x in np.linspace(-4.7, 4.7, 13)]; N.add(walze(.75, 9.4, 30), d, (0, 3.6, 4.4), (0, HP, 0))
        for v in (-1, 1):
            for i in range(5): N.add(dreh([(0, 1.25), (.10, .9), (.34, .2), (.40, 0), (0, 0)], 14), za, (v * (3.55 + .25 * (i == 0)), -3.5 + 1.35 * i, 3.1 - (1.6 if i == 0 else 0)), (0, -v * .12, 0))
        N.fertig(s.w, winkel=40); s.rollen = []
        for z, y in ((2.5, 2.2), (4.3, 2.5)):
            R_ = punkt('rolle', s.w, (0, y, z)); N = Netz('rolle'); N.add(walze(.72, 7.0, 26), d, (0, 0, 0), (0, HP, 0)); [N.add(dreh([(0, .55), (.20, 0), (0, 0)], 8), e, (-3.2 + .8 * i, .68 * math.cos(a), .68 * math.sin(a)), (a - HP, 0, 0)) for i in range(9) for a in [TAU * k / 6 + i * .5 for k in range(6)]]; N.fertig(R_, winkel=40); s.rollen.append(R_)
        s.ok = punkt('koben', s.w, (0, 3.6, 4.4)); N = Netz('koben'); N.k(ro, 10.0, 8.2, 4.4, 0, -3.5, 2.0, .35); N.k(e, 10.6, 1.0, 1.3, 0, -7.45, .25, .14); [N.k(e, .8, 8.0, 1.3, v * 4.95, -3.6, .25, .14) for v in (-1, 1)]; N.k(dk, 8.6, 7.0, .3, 0, -3.4, -.30, .05)
        for i, x in enumerate(np.linspace(-4.3, 4.3, 9)): g = (1.0, .78)[i % 2] * (1.25 if i in (2, 6) else 1); N.add(dreh([(0, -1.75 * g), (.12, -1.3 * g), (.40, -.3 * g), (.44, 0), (0, .1)], 14), za, (x, -7.35, -.25), (0, 0, 0))
        for v in (-1, 1): [N.add(dreh([(0, -1.3), (.10, -.9), (.34, -.2), (.38, 0), (0, .1)], 12), za, (v * 4.75, -6.0 + 1.5 * i, -.25)) for i in range(4)]
        [N.add(kugel(.14, .08, .14, 10), ms, (x, -7.98, .25)) for x in np.linspace(-4.8, 4.8, 13)]; [N.add(walze(.55, 2.6, 24, rk=.05), d, (v * 3.0, -1.2, 5.2)) for v in (-1, 1)]; [N.add(walze(.68, .35, 24), ms, (v * 3.0, -1.2, 6.5)) for v in (-1, 1)]; N.k(d, 5.0, .2, 1.1, 0, -7.68, 1.55, .08); [N.k(dk, .22, .3, .8, x, -7.72, 1.55, .03) for x in np.linspace(-2.0, 2.0, 8)]; N.fertig(s.ok, winkel=40); s.pu = []; s.li = []
        for v in (-1, 1):
            A = punkt('kauge', s.ok, (v * 2.55, -7.2, 4.15)); N = Netz('kauge'); N.add(walze(1.28, 1.3, 36, rk=.08), d, (0, .25, 0), (HP, 0, 0)); N.add(rohr([(1.22 * math.cos(a), -.42, 1.22 * math.sin(a)) for a in np.linspace(0, TAU, 41)[:-1]], .14, 10, False), ms); N.add(kugel(1.10, .38, 1.10, 30), leuchte('kaugl', '#ffdf9a', 2.6), (0, -.36, 0)); N.fertig(A, winkel=50)
            P = punkt('kpup', A, (0, -.72, 0)); N = Netz('kpup'); N.add(kugel(.30, .10, .62, 20), dk); N.fertig(P); s.pu.append(P); L = punkt('klid', A, (0, -.28, 0)); N = Netz('klid'); h = [(1.26 * math.cos(a), 1.26 * math.sin(a)) for a in np.linspace(0, PI, 17)]; N.add(prisma(h, .62), ro, (0, -.28, 0)); N.fertig(L, winkel=50); s.li.append(L)
        s.glut = birne((0, 14.0, 3.6), 900, '#ff4a1a', .6); s.zunge = None
    def pose(s, T=0.0, auf=.45, lid=.25, blick=(0, 0), dreh=1.0, glut=1.0, wut=0.0, z=0.0):
        """auf 0 (zu) … .7 (weit offen); lid 0 offen … 1 zu"""
        s.w.location = (.03 * math.sin(T * 41) * wut, 12, z); s.ok.rotation_euler = (-auf, .012 * math.sin(T * 37) * wut, 0); [setattr(r, 'rotation_euler', (k * T * 5 * dreh, 0, 0)) for r, k in zip(s.rollen, (1, -1))]; b = .25 * max(0, math.sin(T * .9) - .97) / .03
        for P, L, v in zip(s.pu, s.li, (-1, 1)): P.location = (blick[0] * .42, -.72, blick[1] * .40); L.location = (0, -.28, lerp(1.35, -.05, klemm(lid + b))); L.rotation_euler = (0, v * .32 * wut, 0); L.scale = (1, 1, 1)
        s.glut.data.energy = 900 * glut
# ------------------------------------------------ Waren
def lampe():
    """kaputte Stehlampe mit Gesicht im Schirm"""
    P = punkt('lampe5'); ms = stoff('lmess', '#b88a3a', '#6a4a1a', rau=.35, metall=.85); N = Netz('lampe5'); N.add(dreh([(0, 0), (.62, 0), (.62, .10), (.16, .26), (.08, .5), (0, .5)], 28), ms); N.add(walze(.07, 1.5, 12), ms, (0, 0, 1.1)); N.fertig(P, winkel=50); K = punkt('lschirm', P, (0, 0, 1.75)); s5 = stoff('lschirmst', '#f0c878', '#c8924a', rau=.9, skala=3, menge=.5, bart='gewebe', beule=.4, bskala=40, licht=.9); N = Netz('lschirm'); N.add(dreh([(.98, 0), (1.0, .05), (.56, 1.15), (.52, 1.15), (.94, .04)], 32), s5); sw = stoff('lsw', '#1c0e08', rau=.9)
    [N.add(rohr([(.84 * math.sin(a) * k, -.84 * math.cos(a) * k, z) for a, k, z in ((.35, 1.10, .15), (.48, 1.04, .32), (.36, .93, .52), (.50, .80, .80))], .022, 6), sw)]; N.fertig(K, winkel=60); w = stoff('lw', '#fffaf0', rau=.15, lack=.8, licht=.3); A = []
    for v in (-1, 1): E_ = punkt('lauge', K, (v * .30, -.80, .60)); N = Netz('lauge'); N.add(kugel(.20, .11, .24, 20), w); N.add(kugel(.09, .07, .11, 14), sw, (0, -.07, 0)); N.fertig(E_); A.append(E_)
    M = punkt('lmund', K, (0, -.91, .24)); N = Netz('lmund'); N.add(kugel(.20, .07, .17, 20), sw); N.fertig(M); return P, K, M, A
def ding(i):
    P = punkt(f'ding{i}'); N = Netz(f'ding{i}'); R = _r.Random(i); pa = stoff('karton', '#a8743e', '#8a5a2c', rau=.9, skala=2, beule=.3, bskala=20)
    if i == 0: N.k(pa, 1.9, 1.5, 1.3, 0, 0, .65, .03); N.k(stoff('klebeb', '#d8b878', rau=.5), .3, 1.54, 1.34, 0, 0, .65, .01)
    elif i == 1: N.k(lack_('#3a4a6a'), 2.0, .75, 1.5, 0, 0, .78, .12); N.add(rohr([(-.35, 0, 1.5), (-.3, 0, 1.75), (.3, 0, 1.75), (.35, 0, 1.5)], .07, 8), BE.eisen('#8a8a90')); [N.k(stoff('kband', '#8a6a3a', rau=.6), .18, .80, 1.54, v * .6, 0, .78, .02) for v in (-1, 1)]
    elif i == 2: h = holz('#6a4224'); [N.k(h, .16, .16, 1.1, v * .55, w * .5, .55, .03) for v in (-1, 1) for w in (-1, 1)]; N.k(h, 1.35, 1.25, .16, 0, 0, 1.15, .04); [N.k(h, .14, .14, 1.5, v * .55, .55, 1.9, .03) for v in (-1, 1)]; [N.k(h, 1.1, .10, .22, 0, .55, z, .03) for z in (1.75, 2.35)]
    elif i == 3: N.k(lack_('#2a2c34'), 1.9, 1.2, 1.5, 0, 0, .8, .12); N.k(leuchte('tvb', '#6a9ad8', .9), 1.35, .06, 1.0, -.12, -.61, .82, .05); [N.add(rohr([(0, 0, 1.5), (v * .6, 0, 2.3)], .025, 6), BE.eisen('#8a8a90')) for v in (-1, 1)]
    elif i == 4: f = stoff('teddy', '#9a6a3c', '#7a4e28', rau=1, skala=3, beule=.8, bskala=30, flaum=.5); k = stoff('teddyk', '#140c08', rau=.1, lack=1); N.add(kugel(.62, .5, .66, 22), f, (0, 0, .62)); N.add(kugel(.50, .46, .46, 22), f, (0, -.05, 1.55)); [(N.add(kugel(.17, .10, .17, 14), f, (v * .38, 0, 1.94)), N.add(kugel(.20, .42, .20, 14), f, (v * .38, -.5, .22)), N.add(kugel(.17, .2, .40, 14), f, (v * .66, -.1, .78), (0, -v * .5, 0)), N.add(kugel(.055, .04, .055, 10), k, (v * .17, -.46, 1.64))) for v in (-1, 1)]; N.add(kugel(.18, .14, .13, 14), stoff('teddys', '#d8b088', rau=1), (0, -.44, 1.48)); N.add(kugel(.06, .04, .05, 10), k, (0, -.58, 1.54))
    else: N.add(walze(.85, .35, 36), lack_('#7a3a24'), (0, 0, .9), (HP, 0, 0)); N.add(walze(.72, .38, 36), stoff('uhrz', '#f0e4c8', rau=.6), (0, -.01, .9), (HP, 0, 0)); N.k(stoff('uhrs', '#201410'), .07, .03, .55, 0, -.22, 1.1, .01); N.k(stoff('uhrs', '#201410'), .40, .03, .07, .15, -.22, .9, .01)
    N.fertig(P, winkel=50); E_ = etikett(f'de{i}', P, gr=.55, tg=.34); E_.location = ((0, -.82, .75), (.3, -.45, .95), (0, -.68, .95), (.4, -.70, 1.45), (0, -.56, .62), (.5, -.30, .45))[i if i < 6 else 5]; E_.rotation_euler = (0, .25, 0); return P
# ------------------------------------------------ Menschen
def du(): return Held('du5', '#e2ac84', ('kurz', '#8a3a1c', '#b85a2c'), dict(iris='#3a9a6a', gross=1.20, ringe=1, narben=[(20, 60, 30, 66, 'schmutz')]), dict(art='volk', c='#7a9cc8', c2='#e8eef6', arm='aermel', ca='#7a9cc8', hose='#5a7aa8', armband=0), gr=.76, saat=271)
def opa5(): F = Held('opa5', '#dcb090', ('zurueck', '#e6e2dc', None), dict(iris='#6a8aa0', ringe=1, brauen=1.3), dict(art='volk', c='#6a2430', c2='#c8b898', arm='aermel', ca='#6a2430', hose='#3a3438', armband=0), gr=.94, saat=273); return F
def putzfrau():
    F = Held('putz5', '#b07c5a', ('bob', '#8a8690', '#b0acb4'), dict(iris='#8a5a2a', wimpern=1, ringe=1), dict(art='volk', c='#2c5a5e', c2='#d8cfb8', arm='aermel', ca='#2c5a5e', hose='#2a2c38', armband=0, extra=['schoss']), gr=1.0, saat=275); N = Netz('kopftuch'); t = tuchst('#c8862a'); N.add(dreh([(.90, 0), (.93, .08), (.86, .36), (.56, .56), (0, .62)], 34), t, (0, .03, .84)); N.add(kugel(.20, .16, .16, 16), t, (.30, -.72, 1.08)); [N.add(kugel(.26, .09, .13, 16), t, (.30 + v * .26, -.72, 1.12 + .05 * v), (0, v * .5, 0)) for v in (-1, 1)]; N.fertig(F.kopf, winkel=60)
    N = Netz('latz'); s5 = tuchst('#d8cfb8'); N.k(s5, 1.10, .08, 1.35, 0, -.60, .62, .05); N.k(s5, .78, .08, .62, 0, -.58, 1.50, .05); N.k(stoff('latzt', '#b8ac90', rau=1), .70, .06, .42, 0, -.66, .55, .04); N.fertig(F.rumpf, winkel=50)
    for a in (F.armL, F.armR): N = Netz('handschuh'); g = stoff('gummi', '#e8b82a', rau=.35, lack=.4); N.k(g, .62, .62, .74, 0, 0, -1.42, .14); N.k(g, .70, .70, .16, 0, 0, -1.06, .07); N.fertig(a, winkel=50)
    return F
def mopp(): P = punkt('mopp'); N = Netz('mopp'); N.add(walze(.07, 5.2, 12), holz('#a8743e'), (0, 0, 2.7)); N.k(BE.eisen('#8a8a90'), .8, .22, .2, 0, 0, .55, .05); st = stoff('moppf', '#d8d4cc', '#a8a49c', rau=1, beule=.6, bskala=30); R = _r.Random(2); [N.add(rohr([(x, 0, .5), (x * 1.3, R.uniform(-.2, .2), .25), (x * 1.7, R.uniform(-.4, .4), .05)], [.07, .07, .05], 7), st) for x in np.linspace(-.42, .42, 15)]; N.fertig(P, winkel=60); return P
# ------------------------------------------------ Ort f: die Halle. Band läuft nach +Y ins Maul (Maulkante y ≈ 8)
def halle():
    himmel('innen', .16); D = dict(asche=Asche(120, .12, 9), _ao=1); N = Netz('boden5'); N.k(stoff('beton', '#3c3c46', '#24242c', rau=.7, skala=.7, beule=.5, bskala=6, lack=.2), 60, 90, 1, 0, -8, -.5); N.fertig(); M = BE.eisen('#2e3440'); N = Netz('wand5'); zi = stoff('hallz', '#3a3038', '#221a22', rau=.95, skala=1, beule=.9, bskala=5); [N.k(zi, 1, 90, 26, v * 17, -8, 13, .02) for v in (-1, 1)]; N.k(zi, 36, 1, 26, 0, 24, 13, .02); N.k(stoff('deckef', '#101016', rau=1), 36, 90, 1, 0, -8, 24); [N.k(M, 34, .8, 1.2, 0, y, 22.6, .05) for y in range(-44, 24, 9)]; [N.k(M, 1.1, 1.1, 24, v * 15.6, y, 12, .06) for v in (-1, 1) for y in range(-44, 24, 9)]; N.fertig(winkel=40)
    N = Netz('hinten5'); N.k(zi, 36, 1, 26, 0, -46, 13, .02); N.fertig().visible_shadow = False
    N = Netz('rahmen5'); ei = BE.eisen('#4a4e58'); [N.k(ei, .5, 44, .55, v * 3.05, -14, BZ - .05, .06) for v in (-1, 1)]; [N.k(ei, .45, .45, BZ, v * 3.05, y, BZ / 2, .05) for v in (-1, 1) for y in range(-34, 8, 5)]; am = leuchte('bandl', '#ff9a2a', 4); [N.add(kugel(.13, .13, .10, 12), am, (v * 3.05, y, BZ + .28)) for v in (-1, 1) for y in range(-34, 8, 4)]; N.k(stoff('bandu', '#121216', rau=1), 5.5, 44, .3, 0, -14, BZ - .30, .02); N.fertig(winkel=40)
    B = D['band'] = punkt('band'); N = Netz('band'); g = stoff('bandst', '#2a2a30', '#1a1a1e', rau=.75, skala=2, beule=.4, bskala=14); [N.k(g, 5.5, .92, .16, 0, -36 + i, BZ - .08, .04) for i in range(44)]; [N.k(stoff('bandstr', '#a83a24', rau=.8), .5, .30, .03, x, -36 + i, BZ + .005, .01) for i in range(0, 44, 2) for x in (-1.9, 1.9)]; N.fertig(B, winkel=40)
    K = D['kauer'] = Kauer(); D['kauer_'] = K.w; P = D['schild'] = punkt('schild5'); N = Netz('schild5'); N.k(BE.eisen('#22242c'), 11.5, .5, 2.9, 0, 23.0, 17.2, .1); N.fertig(P); schrift('RETURNS', 2.0, leuchte('neonrot', '#ff3a22', 5), (0, 22.68, 16.5), (HP, 0, 0), .06, font='fett', eltern=P)
    # Regale voller Rückgaben an den Wänden
    DI = D['ding'] = [ding(i) for i in range(6)]; R = _r.Random(5); H = punkt('regale'); N = Netz('regal'); h5 = BE.eisen('#3a3e48')
    for v in (-1, 1):
        for y in range(-40, 22, 10):
            [N.k(h5, .2, .2, 13, v * x, y + k, 6.5, .02) for x in (11.0, 14.6) for k in (-4, 4)]; [N.k(h5, 3.8, 8.2, .2, v * 12.8, y, z, .03) for z in (.3, 3.6, 6.9, 10.2)]
            for z in (.4, 3.7, 7.0, 10.3):
                for k in (-2.6, 0, 2.6): i = R.randrange(6); q = klon(DI[i], H); q.location = (v * (12.4 + R.uniform(-.4, .4)), y + k + R.uniform(-.3, .3), z); q.rotation_euler = (0, 0, -v * HP + R.uniform(-.5, .5)); q.scale = (R.uniform(1.0, 1.25),) * 3
    N.fertig(winkel=40); D['regale'] = H
    W = D['ware'] = punkt('ware'); D['wl'] = []
    for j, (i, x, y, d) in enumerate(((0, -1.4, -30, .2), (4, 1.2, -27, -.3), (2, -.8, -23.5, .5), (5, 1.5, -20, .1), (1, -1.3, -16.5, -.2), (3, 1.0, -13, .3), (0, 1.5, -9.5, -.4), (4, -1.6, -6.5, .2), (2, 1.6, 3.5, -.6), (1, -1.5, 5.4, .4))): q = klon(DI[i], W); q.location = (x, y, BZ); q.rotation_euler = (0, 0, d); D['wl'].append((q, y))
    for o in DI: o.location = (0, 0, -60)
    la = leuchte('hallenl', '#ffd8a0', 6); N = Netz('haengel')
    for y in (-30, -18, -6, 6): N.add(walze(.05, 7, 8), h5, (0, y, 19)); N.add(dreh([(1.5, 0), (1.5, .12), (.35, .9), (.3, 1.1), (0, 1.1)], 30), BE.eisen('#2a4a44'), (0, y, 14.8)); N.add(kugel(.5, .5, .4, 18), la, (0, y, 14.9)); flaechenlicht((0, y, 14.4), (0, y, 0), 1.6, 900, '#ffd0a0')
    N.fertig(winkel=50); D['vorn'] = flaechenlicht((-4, -12, 9), (0, 0, 3), 2.0, 900, '#ffd8b4'); D['blau'] = flaechenlicht((11, 4, 17), (0, 0, 2), 5, 2600, '#6a86ff'); D['blau2'] = flaechenlicht((-12, 2, 15), (0, 2, 2), 5, 1500, '#6a86ff'); D['fuell'] = birne((0, -80, 5), 0, '#ffcf9a', .8); D['glut'] = birne((0, 0, -50), 0, '#ff5a2a', 1.2)
    D.update(du=du(), opa=opa5(), putz=putzfrau(), mopp=mopp(), br=Brocken(46, 4, stoff('glas5', '#ffe0a0', '#c89a5a', rau=.3, licht=.3)), br2=Brocken(40, 7)); D['br_'], D['br2_'] = D['br'].w, D['br2'].w; D['hund'] = Hund('#c88a4a', '#5a3418', '#3a6ad0', .95); D['hund_'] = D['hund'].w; L = lampe(); D['lampe'], D['lsch'], D['lmu'], D['lau'] = L; D['ll'] = birne((0, 0, -40), 0, '#ffc870', .3)
    D['tag'] = am_arm(etikett('tag', gr=.80), D['du']); q = am_arm(etikett('tago', gr=.72), D['opa']); D['tago'] = q; e_ = etikett('tagh', D['hund'].w, gr=.62); e_.location = (0, -.80, 1.12); e5 = etikett('tagl', D['lampe'], gr=.55); e5.location = (.2, -.25, 1.25); e5.rotation_euler = (0, .2, 0)
    D['tagm'] = am_arm(etikett('tagm', None, ('MINE',), '#e8a81c', .80, '#3a2208', tg=.42), D['du']); D['tagg'] = etikett('tagg', None, ('REASON:', 'WE WANTED', 'A DIFFERENT', 'ONE'), ROT, 1.0, b=3.5, h=2.35, tg=.42); D['tagk'] = etikett('tagk', None, ('MINE',), '#e8a81c', 1.0, '#3a2208', tg=.42); D['tagr'] = etikett('tagr', None, gr=1.0); schnur(D['tagr'], .75)
    KN = D['knopf'] = punkt('knopf'); N = Netz('knopf'); N.k(stoff('warngelb', '#e8b020', rau=.5), 2.6, 2.2, .5, 0, 0, .25, .08); [N.k(stoff('warnsw', '#16141a', rau=.6), .25, 2.24, .30, x, 0, .25, .01, (0, .6, 0)) for x in (-.95, -.3, .35, 1.0)]; N.fertig(KN, winkel=40); KO = D['knopfo'] = punkt('knopfo', KN, (0, 0, .5)); N = Netz('knopfo'); N.add(walze(.88, .5, 36, rk=.10), stoff('notrot', '#e81c14', rau=.25, lack=.8, licht=.35), (0, 0, .15)); N.fertig(KO, winkel=50); KN.location = (5.2, -1.2, 0)
    PA = D['pause'] = punkt('pause'); N = Netz('pause'); N.k(stoff('pausest', '#f4ecd8', '#d8cca8', rau=.8, skala=1, menge=.5), 4.2, .12, 1.5, 0, 0, 0, .05); N.k(holz('#6a4224', 'x'), 4.5, .10, 1.8, 0, .05, 0, .05); [N.add(rohr([(v * 1.5, 0, .8), (v * .5, .1, 1.7)], .04, 6), stoff('schnur', '#d8c8a0', rau=1)) for v in (-1, 1)]; N.fertig(PA, winkel=40); schrift('ON BREAK', .82, stoff('pauset', '#b81c14', rau=.7, licht=.15), (0, -.08, -.30), (HP, 0, 0), .02, font='fett', eltern=PA)
    D['basis'] = [D['band'], D['ware'], H, D['schild'], D['kauer_']]; D['dinge'] = [D[k] for k in ('du', 'opa', 'putz', 'mopp', 'br_', 'br2_', 'hund_', 'lampe', 'tagg', 'tagk', 'tagr', 'knopf', 'pause', 'ware', 'band', 'schild', 'kauer_', 'regale')]; return fertig5(D)
def fertig5(D):
    lichter(D); alt = D['reset']
    def reset():
        alt(); ('kauer' in D and zeig(D['tag'], True)); zeig(D['tagm'], False); D['tag'].scale = (.80,) * 3
        if 'kauer' in D: D['kauer'].glut.location = (0, 14, 3.6)
        for k in ('tagg', 'tagk', 'tagr', 'du', 'lampe'):
            if k in D and not hasattr(D[k], 'w'): D[k].rotation_euler = (0, 0, 0); D[k].scale = (1, 1, 1)
    D['reset'] = reset; return D
V5 = 1.25
def band(D, s, ruck=0.0):
    """Band und Waren stehen an der Strecke s; wer bei y ≥ 9 ist, ist im Maul"""
    D['band'].location = (0, s % 2.0, 0)
    for q, y in D['wl']: yy = y + s; yy = (yy + 32) % 42 - 32; q.location.y = yy; q.location.z = BZ + ruck * .4 * abs(math.sin(y * 3)); zeig(q, yy < 9.0)
# ------------------------------------------------ Ort s: der Schalter an der Straße
def schalter():
    D = grund(.5); D['sonne'].data.color = (1, .62, .40); D['kalt'].data.color = (.40, .46, 1); pflaster(-20, 20, -26, 6, .95, '#4e4c5c'); zi = stoff('sziegel', '#5a3a38', '#3a2226', rau=.95, skala=1, beule=.9, bskala=6); ei = BE.eisen('#3a3e48'); N = Netz('front'); N.k(zi, 16, 2, 30, -11.5, 7, 15, .05); N.k(zi, 16, 2, 30, 11.5, 7, 15, .05); N.k(zi, 7, 2, 23, 0, 7, 18.6, .05); N.k(zi, 7, 2, 1.2, 0, 7, .6, .05); [N.k(ei, .6, 2.6, 6.2, v * 3.6, 6.6, 4.2, .08) for v in (-1, 1)]; N.k(ei, 7.8, 2.6, .6, 0, 6.6, 7.3, .08); N.k(stoff('schlund', '#050304', rau=1), 7, .3, 7, 0, 12, 4, .01); N.k(stoff('ssims', '#4a3a40', '#2c2028', rau=.9), 40, 2.8, .8, 0, 6.6, 20, .1)
    for x in (-15, -9.5, 9.5, 15): N.k(ei, 3.0, .3, 4.6, x, 5.95, 13, .06); N.k(leuchte('sfen', '#ffb050', 2.2), 2.4, .3, 4.0, x, 5.85, 13, .02); [N.k(ei, a, .35, b, x, 5.75, 13, .02) for a, b in ((.16, 4.0), (2.4, .16))]
    [N.k(stoff('lam', '#16141a', rau=.6), .95, .08, 2.2, -3.0 + 1.0 * i, 5.9, 6.0, .01, (.08 * (i % 3 - 1), 0, 0)) for i in range(7)]; N.k(ei, 6.2, 12, .5, 0, 1.0, 1.05, .08); N.k(stoff('bandst', '#2a2a30', rau=.75), 5.4, 12, .10, 0, 1.0, 1.34, .02); [N.k(ei, .5, .5, 1.1, v * 2.7, y, .5, .05) for v in (-1, 1) for y in (-4.2, 1, 5)]; N.fertig(winkel=40)
    P = punkt('sschild'); N = Netz('sschild'); N.k(BE.eisen('#1c1e26'), 14.5, .6, 3.3, 0, 5.4, 10.6, .1); N.k(BE.eisen('#1c1e26'), 7.0, .6, 1.9, 0, 5.3, 16.6, .1); N.fertig(P); schrift('RETURNS', 2.35, leuchte('neonrot', '#ff3a22', 5), (0, 5.05, 9.75), (HP, 0, 0), .06, font='fett', eltern=P); schrift('30 DAYS', 1.25, leuchte('neongelb', '#ffc23a', 4), (0, 4.95, 16.15), (HP, 0, 0), .05, font='fett', eltern=P); birne((0, 2.5, 10.5), 700, '#ff4a2a', 1.0); birne((0, 9.5, 5), 500, '#ff6a2a', .8)
    H = punkt('sstadt'); N = Netz('sstadt'); R = _r.Random(9); da = stoff('sdach', '#2a2230', rau=.7); li = leuchte('sfen', '#ffb050', 2.2)
    for v in (-1, 1):
        for i in range(5): y = 0 - 9 * i; h = R.uniform(10, 17); N.k(zi, 8, 8.4, h, v * 24, y, h / 2, .05); N.add(prisma([(-5, 0), (5, 0), (0, 4.5)], 8.6), da, (v * 24, y, h)); [N.k(li, .3, 1.5, 2.0, v * 19.9, y + k, z, .02) for k in (-2.2, 2.2) for z in (4, 8)]
    N.fertig(H, winkel=40); DI = D['ding'] = [ding(i) for i in range(6)]; D['V'] = [volk(i) for i in range(4)]; D['opa'] = opa5(); D['tago'] = am_arm(etikett('tago', gr=.72), D['opa']); D['fuell'] = birne((0, -80, 5), 0, '#ffcf9a', .8); D['glut'] = birne((0, 0, -50), 0, '#ff5a2a', 1.2); D['basis'] = []; D['dinge'] = DI + D['V'] + [D['opa']]; lichter(D); return D
# ------------------------------------------------ Ort h: das kleine Haus, voll mit allem, was niemand mehr wollte
def haus5():
    himmel('innen', .30); D = dict(asche=Asche(40, .05, 6), _ao=1); dielen(-9, 9, -16, 7, '#5a3a22', .8); wa = stoff('tapete', '#3e5a4e', '#2c443c', rau=.95, skala=2, menge=.6, beule=.3, bskala=18); N = Netz('hw'); N.k(wa, 20, 1, 12, 0, 7.5, 6, .02); [N.k(wa, 1, 26, 12, v * 9, -5, 6, .02) for v in (-1, 1)]; hz = holz('#3a2416', 'x'); N.k(stoff('hdecke', '#2a1e16', rau=1), 20, 26, .6, 0, -5, 11.3, .02); [N.k(hz, 19, .7, .8, 0, y, 10.7, .06) for y in (-9, -4, 1, 6)]; N.k(hz, 19, .3, .8, 0, 6.85, .4, .04)
    N.k(holz('#4a2e1a'), 3.4, .4, 4.0, 5.2, 6.9, 6.6, .08); N.k(leuchte('hnacht', '#23367e', .9), 2.7, .44, 3.3, 5.2, 6.85, 6.6, .02); [N.k(holz('#4a2e1a'), a, .5, b, 5.2, 6.8, 6.6, .02) for a, b in ((.16, 3.3), (2.7, .16))]; N.k(holz('#4a2e1a', 'x'), 8.4, 1.5, .22, -3.6, 6.2, 6.3, .04); N.k(holz('#4a2e1a', 'x'), 8.4, 1.5, .22, -3.6, 6.2, 3.3, .04); N.add(walze(3.3, .06, 44), tuchst('#7a2a2e'), (0, -2.0, .03)); N.add(walze(2.7, .08, 44), tuchst('#b8863a'), (0, -2.0, .03)); N.fertig(winkel=45)
    DI = D['ding'] = [ding(i) for i in range(6)]; H = D['kram'] = punkt('kram'); go = []
    for i, x, y, z, d, g in ((4, -6.9, 6.1, 6.4, .2, .95), (5, -5.0, 6.1, 6.4, -.1, .95), (3, -2.6, 6.1, 6.4, .1, .9), (0, -.5, 6.1, 6.4, .2, .8), (1, -6.6, 6.1, 3.4, .1, .95), (4, -4.5, 6.1, 3.4, -.3, 1.0), (5, -2.6, 6.1, 3.4, .1, 1.0), (3, -.5, 6.1, 3.4, -.1, .9), (0, -7.4, 3.6, 0, .4, 1.15), (1, -7.5, 3.5, 1.5, .8, 1.0), (2, 7.2, 4.2, 0, -.5, 1.3), (4, 7.2, 4.0, 1.6, -.4, 1.05), (0, 7.5, .6, 0, -.3, 1.1), (5, 7.5, .5, 1.45, -.9, .95), (2, -7.3, -1.0, 0, 1.0, 1.25)):
        q = klon(DI[i], H); q.location = (x, y, z); q.rotation_euler = (0, 0, d); q.scale = (g,) * 3
        for c in q.children:
            if c.name.startswith('de'): zeig(c, False); go.append((c, q, i))
    for o in DI: o.location = (0, 0, -60)
    gt = etikett('hm', None, ('MINE',), '#e8a81c', .5, '#3a2208', tg=.42); gt.location = (0, 0, -60)
    for c, q, i in go: k = klon(gt, q); k.location = ((0, -.84, .75), (.3, -.47, .95), (0, -.70, .95), (.4, -.72, 1.45), (0, -.58, .62), (.5, -.32, .45))[i]; k.rotation_euler = (0, .2, 0); k.scale = (.62,) * 3
    B = D['bett'] = punkt('bett5'); N = Netz('bett5'); h = holz('#5a3820'); N.k(h, 3.6, .35, 3.4, 0, 3.6, 1.7, .10); N.k(h, 3.6, 7.2, .5, 0, 0, .75, .08); [N.k(h, .35, .35, 1.2, v * 1.6, w * 3.4, .6, .05) for v in (-1, 1) for w in (-1, 1)]; N.k(tuchst('#e8e0cc'), 3.2, 6.8, .5, 0, 0, 1.2, .18); N.add(kugel(1.25, .62, .42, 26), tuchst('#f4eede'), (0, 2.6, 1.72), (-.3, 0, 0)); N.fertig(B, winkel=55); DE = D['decke'] = punkt('decke5'); N = Netz('decke5'); F_ = ('#8a2e34', '#c8902e', '#2e5a68', '#6a7a3a')
    [N.k(tuchst(F_[(i + 2 * j) % 4]), .84, .88, .46, -1.27 + .845 * i, -3.0 + .87 * j, 1.66, .16) for i in range(4) for j in range(6)]; N.fertig(DE, winkel=60); SE = D['hocker'] = punkt('hocker'); N = Netz('hocker'); N.add(walze(.8, .22, 26), h, (0, 0, 1.3)); [N.add(walze(.09, 1.3, 10), h, (.5 * math.cos(a), .5 * math.sin(a), .65)) for a in (.5, 2.1, 3.7, 5.3)]; N.fertig(SE, winkel=50)
    D['vorn'] = flaechenlicht((-4, -11, 8), (0, 0, 3), 2.2, 800, '#ffd09a'); D['mond'] = flaechenlicht((4.2, 5.8, 8.5), (0, -2, 1), 2.4, 260, '#6a8aff'); D['warm'] = birne((-1.0, 1.0, 8.6), 900, '#ffb25a', .5); D['warm2'] = birne((5.0, -3.0, 7.5), 420, '#ff9a4a', .5); D['fuell'] = birne((0, -80, 5), 0, '#ffcf9a', .8); D['glut'] = birne((0, 0, -50), 0, '#ffa84a', .6)
    D.update(du=du(), opa=opa5(), putz=putzfrau(), V=[volk(i) for i in range(4)], hund=Hund('#c88a4a', '#5a3418', '#3a6ad0', .95)); D['hund_'] = D['hund'].w; L = lampe(); D['lampe'], D['lsch'], D['lmu'], D['lau'] = L; D['ll'] = birne((0, 0, -40), 0, '#ffc870', .3); N = Netz('pflaster'); [N.k(stoff('pfl', '#e8c8a0', rau=.8), .42, .03, .14, .28, -.93, .28, .02, (0, w, .25)) for w in (.6, -.6)]; N.fertig(D['lsch'])
    D['tagm'] = am_arm(etikett('tagm', None, ('MINE',), '#e8a81c', .80, '#3a2208', tg=.42), D['du']); q = am_arm(etikett('tago2', None, ('MINE',), '#e8a81c', .72, '#3a2208', tg=.42), D['opa']); w = etikett('tagh2', D['hund'].w, ('MINE',), '#e8a81c', .62, '#3a2208', tg=.42); w.location = (0, -.80, 1.12); [am_arm(etikett(f'tagv{i}', None, ('MINE',), '#e8a81c', .70, '#3a2208', tg=.42), F) for i, F in enumerate(D['V'])]
    am_arm(punkt('tagalt0'), D['putz'], 1); D['tag'] = etikett('tagalt', None, ('RETURN',), '#8a4a3e', .80, '#d8c0a8', alt=True); schnur(D['tag'], .75); D['tagneu'] = etikett('tagneu', None, ('MINE',), '#e8a81c', .80, '#3a2208', tg=.42)
    D['basis'] = [H]; D['dinge'] = [D[k] for k in ('du', 'opa', 'putz', 'hund_', 'lampe', 'bett', 'decke', 'hocker', 'kram', 'tagneu', 'tag')] + D['V']; lichter(D); alt_ = D['reset']
    def reset(): alt_(); zeig(D['tagm'], True); D['tagneu'].parent = None; D['tagneu'].scale = (.8,) * 3; D['tagneu'].rotation_euler = (0, 0, 0); D['du'].w.rotation_euler = (0, 0, 0)
    D['reset'] = reset; return D
ORTE.update(f=halle, s=schalter, h=haus5)
def lampe_(D, x, y, z, T, dreh=0.0, angst=0.0, schrei=0.0, hell=1.0, neig=(0, 0), fl=True):
    L = D['lampe']; zeig(L, True); L.location = (x, y, z); L.rotation_euler = (neig[0], neig[1], dreh); k = (.55 + .45 * (math.sin(T * 31) * math.sin(T * 13.3) > -.2)) if fl else 1; D['lsch'].rotation_euler = (.04 * math.sin(T * 30) * angst, .10 + .05 * math.sin(T * 24) * angst, 0); D['lmu'].scale = (1 + .35 * schrei, 1, .25 + 1.5 * schrei + .25 * angst); [setattr(a, 'scale', (1 + .3 * angst, 1, 1 + .35 * angst)) for a in D['lau']]; D['ll'].location = (x, y - .9, z + 1.9); D['ll'].data.energy = 120 * k * hell
