"""Bausteine für „My Key Fits NOTHING“ (540): Schlüssel, Türen, Messing-Schildkröte mit Stadt, Vogel, Ente."""
import random as _r
from bahn import *
from meer import Auge
def mess(c='#d0983a', rau=.3): return stoff('mess' + c, c, klar(c, .62), rau=rau, metall=.8, skala=.8, menge=.7, beule=.1, bskala=6)
def oval(a, b, n=30): return [(a * math.cos(q), b * math.sin(q)) for q in np.linspace(0, TAU, n + 1)[:-1]]
class Schluessel:
    """Bart unten bei z 0, Stab hoch bis z 2.3. art klein|eisen|gold|fluegel; bei fluegel lassen sich die Flügel aufklappen"""
    def __init__(s, art='fluegel', eltern=None):
        s.w = punkt('schl' + art, eltern); m = dict(klein=mess('#c8843a'), eisen=metall('#4a5260', .42), gold=gold(), fluegel=mess('#e0b050', .22))[art]; N = Netz('schl' + art); N.add(walze(.13, 2.3, 18, rk=.03), m, (0, 0, 1.15)); N.add(walze(.21, .14, 18, rk=.04), m, (0, 0, 2.0)); N.add(walze(.19, .10, 18, rk=.03), m, (0, 0, .95)); s.fl = []
        if art == 'fluegel':
            N.add(kugel(.26, .26, .26, 20), m, (0, 0, 2.42)); [N.k(m, .22, .16, .5, v * .20, 0, .32, .03) for v in (-1, 1)]; N.fertig(s.w)
            for v in (-1, 1):
                p = punkt('fluegel', s.w, (0, 0, 2.42)); N = Netz('fluegel'); U = [(x + v * .95, z + .10) for x, z in oval(.92, .56)]; N.add(rohr([(x, 0, z) for x, z in U] + [(U[0][0], 0, U[0][1]), (U[1][0], 0, U[1][1])], .13, 10, False), m); N.add(prisma([(x + v * .95, z + .10) for x, z in oval(.88, .52)], .07), stoff('fluegelglas', '#5ad8c8', '#2a9a9a', rau=.12, lack=1, licht=.5, skala=2), glatt=False); [N.add(rohr([(0, -.02, .05), (v * .9, -.06, z)], .045, 8), m) for z in (.45, .12, -.25)]; N.fertig(p); s.fl.append((p, v))
            s.auf(0)
        else:
            N.k(m, .46, .15, .20, .30, 0, .20, .03); N.k(m, .34, .15, .18, .25, 0, .52, .03); r = dict(klein=.40, eisen=.52, gold=.56)[art]
            if art == 'gold': [N.add(rohr([(.42 * math.sin(a) + .30 * math.cos(q), 0, 2.80 + .42 * math.cos(a) + .30 * math.sin(q)) for q in np.linspace(0, TAU + .3, 20)], .10, 8, False), m) for a in (0, TAU / 3, -TAU / 3)]; N.add(kugel(.20, .16, .20, 16), stoff('schlrubin', '#ff3a5a', rau=.05, lack=1, licht=.5), (0, -.05, 2.80))
            else: N.add(rohr([(r * math.cos(q), 0, 2.3 + r + r * math.sin(q)) for q in np.linspace(0, TAU + .3, 24)], .12, 10, False), m)
            N.fertig(s.w)
    def auf(s, q): [setattr(p, 'rotation_euler', (0, -v * lerp(1.18, 0, q), 0)) for p, v in s.fl]
def schlossblech(eltern, pos, gr=1.0, rot=(0, 0, 0)):
    """Kleines Schlüsselloch mit Messingblech, zeigt nach -Y"""
    p = punkt('blech', eltern, pos); p.scale = (gr,) * 3; p.rotation_euler = rot; N = Netz('blech'); N.add(prisma(oval(.62, .80), .10), mess('#e0b050', .22), glatt=False); d = stoff('lochschw', '#0a0608', rau=1); N.add(prisma(oval(.21, .21), .06), d, (0, -.06, .20), glatt=False); N.add(prisma([(-.10, .14), (-.20, -.46), (.20, -.46), (.10, .14)], .06), d, (0, -.06, 0), glatt=False); [N.add(kugel(.07, .05, .07, 10), mess('#a87030'), (.44 * a, -.06, .54 * b)) for a in (-1, 1) for b in (-1, 1)]; N.fertig(p); return p
class Tuer:
    """Tür im Rundbogen, Öffnung bei y 0, schwingt nach innen; dahinter warmes Licht"""
    def __init__(s, b, h, art):
        s.w = punkt('tuer' + art); st = dict(klein=holz('#d8603a'), eisen=metall('#3a4250', .5), gold=gold())[art]; R = b / 2; g = h - R; bogen = [(R * math.cos(q), g + R * math.sin(q)) for q in np.linspace(0, PI, 25)]; N = Netz('rahmen' + art); f = stein('#e8d8b8') if art != 'gold' else stein('#f4ece0'); k = .16 * b ** .5 + .10
        N.add(rohr([(R + k * .5, -.1, 0)] + [(x * (1 + k * .5 / R), -.1, g + (z - g) * (1 + k * .5 / R)) for x, z in bogen] + [(-R - k * .5, -.1, 0)], k, 10), f); N.add(prisma([(-R, 0), (R, 0)] + bogen, .05), leuchte('tuerlicht' + art, '#ffc860', 1.15), (0, .16, 0), glatt=False); N.fertig(s.w)
        s.f = punkt('fluegelt' + art, s.w, (-R, -.05, 0)); N = Netz('blatt' + art); N.add(prisma([(0, 0), (b, 0)] + [(x + R, z) for x, z in bogen], .30), st, glatt=False); e = metall('#2a2e38', .4) if art == 'klein' else gold() if art == 'eisen' else mess('#b87a2a')
        if art == 'eisen': [N.add(walze(.13, h * .86, 12), metall('#5a6272', .4), (b * (i + .5) / 7, -.18, h * .44)) for i in range(7)]; [N.k(e, b, .12, .24, R, -.24, z, .03) for z in (h * .2, h * .6)]
        elif art == 'gold': [N.k(e, b * .36, .10, h * .22, R + v * b * .22, -.18, z, .08) for v in (-1, 1) for z in (h * .18, h * .45)]; [N.add(kugel(.16, .10, .16, 12), e, (R + v * b * .22, -.24, z)) for v in (-1, 1) for z in (h * .18, h * .45)]
        else: [N.k(e, b * .8, .08, .14, b * .42, -.18, z, .02) for z in (h * .25, h * .65)]
        N.fertig(s.f); s.loch = schlossblech(s.f, (b * .80, -.24, h * .40), dict(klein=.28, eisen=.62, gold=.75)[art])
    def pose(s, q): s.f.rotation_euler = (0, 0, 1.75 * q)
def vogel():
    """Kleiner runder Vogel, schaut nach -Y"""
    p = punkt('vogel'); N = Netz('vogel'); b = stoff('vogelb', '#3ab0d8', '#2a78b0', rau=.8, flaum=.2); N.add(kugel(.42, .56, .42, 24), b); N.add(kugel(.30, .34, .26, 18), stoff('vogelw', '#fff0d0', rau=.8), (0, -.24, -.14)); N.add(dreh([(.12, 0), (0, .34)], 10), stoff('schnabel', '#ff9a2a', rau=.4), (0, -.52, .02), (PI / 2, 0, 0)); N.k(b, .26, .5, .07, 0, .66, .06, .03); a = stoff('vogela', '#1a1a2a', rau=.4); [N.add(rohr([(v * .12 + .07 * x, -.51 + .02 * abs(x), .16 - .03 * (1 - x * x)) for x in (-1, -.5, 0, .5, 1)], .02, 6), a) for v in (-1, 1)]; N.fertig(p); f = []
    for v in (-1, 1): q = punkt('vfl', p, (v * .36, 0, .10)); N = Netz('vfl'); N.add(kugel(.44, .28, .05, 16), b, (v * .36, .05, 0)); N.fertig(q); f.append((q, v))
    return p, f
def ente(eltern, pos, gr=1.0, dreh_=0.0):
    p = punkt('ente', eltern, pos); p.scale = (gr,) * 3; p.rotation_euler = (0, 0, dreh_); N = Netz('ente'); w = stoff('enteg', '#ffd84a', '#f0b02a', rau=.7, flaum=.15); N.add(kugel(.50, .70, .38, 22), w, (0, 0, .24)); N.add(kugel(.32, .32, .32, 20), w, (0, -.46, .74)); N.add(kugel(.18, .22, .06, 14), stoff('schnabel', '#ff9a2a', rau=.4), (0, -.80, .70)); [N.add(kugel(.05, .04, .06, 10), stoff('vogela', '#1a1a2a', rau=.4), (v * .15, -.74, .84)) for v in (-1, 1)]; N.fertig(p); return p
class Kroete:
    """Riesige Aufzieh-Schildkröte aus Messing mit der Stadt auf dem Panzer. Boden bei z 0; pose(hoch 0..1) steht auf. Panzerrand Radius 34"""
    def __init__(s):
        s.w = punkt('kroete'); s.k = punkt('kroetek', s.w); m = mess('#c08a3a', .34); d = mess('#4a9a8a', .4); dk = mess('#7a5228', .45); R = _r.Random(3); N = Netz('panzer'); N.add(dreh([(0, 16), (10, 15.4), (20, 13.0), (28, 8.8), (33, 3.6), (34.6, .8), (34, -.6), (30, -2.2), (0, -3.4)], 72), d); N.add(rohr([(34.4 * math.cos(q), 34.4 * math.sin(q), .5) for q in np.linspace(0, TAU + .1, 73)], 1.1, 12, False), m)
        for r, z, n in ((30.4, 7.0, 16), (23.4, 11.6, 12)):
            for i in range(n): a = TAU * (i + .5) / n; nei = .62 if r > 26 else .40; N.add(kugel(4.6, 4.2, 1.0, 6), m, (r * math.cos(a), r * math.sin(a), z), (0, nei, a), glatt=False)
        [N.add(kugel(.8, .8, .8, 12), dk, (34.6 * math.cos(a), 34.6 * math.sin(a), 1.8)) for a in np.linspace(0, TAU, 33)[:-1]]
        N.add(walze(15.5, 1.0, 48, rk=.3), stein('#d8b088'), (0, 0, 15.8)); W = ('#f0c8a0', '#e88a6a', '#f8e4c0', '#a8c8b8', '#e8b05a'); g = leuchte('fkl', '#ffd88a', 1.6)
        for i in range(17):
            a = TAU * i / 17 + R.uniform(-.1, .1); r = 11.8 + 1.8 * (i % 2); x, y = r * math.cos(a), r * math.sin(a); h = R.uniform(2.6, 4.4); c = R.choice(W); b = R.uniform(2.6, 3.4); N.add(kasten(b, 2.6, h, .08), putz(c), (x, y, 16.2 + h / 2), (0, 0, a + PI / 2)); N.add(prisma([(-b / 2 - .3, 0), (b / 2 + .3, 0), (0, 2.0)], 3.0), stoff('dachm%d' % (i % 2), ('#2a8a8a', '#c85a3a')[i % 2], rau=.6), (x, y, 16.2 + h), (0, 0, a + PI / 2), glatt=False); [N.add(kasten(.5, .1, .7, .02), g, (x + 1.33 * math.sin(-0 + a + PI / 2) * 0 + 1.34 * math.cos(a) + v * .7 * -math.sin(a), y + 1.34 * math.sin(a) + v * .7 * math.cos(a), 16.2 + h * .6), (0, 0, a + PI / 2)) for v in (-1, 1)]
        N.add(walze(3.4, 4.0, 32), stein('#f4ece0'), (0, 6.6, 18)); N.add(kugel(3.6, 3.6, 3.4, 32), gold(), (0, 6.6, 20)); N.add(dreh([(.3, 0), (0, 2.4)], 10), gold(), (0, 6.6, 23.2)); N.fertig(s.k)
        s.s = Schluessel('fluegel', s.k); s.s.w.location = (0, -2.5, 15.0); s.s.w.scale = (4.4,) * 3; s.s.auf(1); s.b = []
        for x, y in ((-23, -20), (23, -20), (-23, 20), (23, 20)): p = punkt('bein', s.w, (x, y, 0)); N = Netz('bein'); N.add(dreh([(0, 0), (7.0, 0), (7.6, 1.2), (6.4, 3.0), (5.4, 9), (5.6, 17), (0, 18)], 32), d); [N.add(walze(6.5 - .5 * i, .8, 32, rk=.2), m, (0, 0, 4.2 + 3.4 * i)) for i in range(3)]; [N.add(kugel(1.7, 1.9, 1.5, 14), m, (6.0 * math.sin(a), -6.0 * math.cos(a), 1.0)) for a in (-.6, 0, .6)]; N.fertig(p); s.b.append(p)
        s.h = punkt('kroetehals', s.k, (0, -31, 0)); N = Netz('khals'); N.add(rohr([(0, 6, -.5), (0, -4, 1.0), (0, -11, 4.5), (0, -15, 8)], [5.6, 5.0, 4.6, 4.8], 26), d); N.fertig(s.h); s.kopf = punkt('kroetekopf', s.h, (0, -16, 9.5)); N = Netz('kkopf'); N.add(kugel(7.4, 8.4, 6.4, 40), d, (0, -2.2, 1.6)); N.add(kugel(6.6, 7.6, 2.6, 36), m, (0, -3.6, -2.2)); [N.add(kugel(.5, .4, .5, 12), dk, (v * 1.5, -10.4, 2.0)) for v in (-1, 1)]; N.add(rohr([(6.2 * math.sin(q), -3.4 - 7.6 * math.cos(q), -.6 + 1.3 * abs(q)) for q in np.linspace(-1.25, 1.25, 20)], .26, 8), dk); [N.add(rohr([(v * 6.9, -4.6, 5.4), (v * 5.0, -8.0, 6.6), (v * 2.4, -9.2, 6.2)], .55, 10), m) for v in (-1, 1)]; N.fertig(s.kopf); s.au = [Auge(s.kopf, (v * 4.7, -7.0, 3.4), 2.1, '#ff9a2a', d, v * .42) for v in (-1, 1)]
    def pose(s, T, hoch=1.0, wind=0.0, blick=(0, 0), lid=.25, kopf=(0, 0, 0), lauf=0.0):
        s.k.location = (0, 0, lerp(1.6, 17.0, hoch) + .5 * lauf * math.sin(T * 4)); s.k.rotation_euler = (.015 * math.sin(T * 2) * lauf, .02 * math.sin(T * 2) * lauf, 0); s.s.w.rotation_euler = (0, 0, wind); s.kopf.rotation_euler = kopf; [a.pose(blick[0], blick[1], lid) for a in s.au]; s.h.location = (0, lerp(-20, -31, hoch), lerp(-4, 0, hoch))
        for i, b in enumerate(s.b): q = math.sin(T * 2 + PI * (i % 3 > 0)) * lauf; b.location.y = (-20, -20, 20, 20)[i] - 3 * q; b.location.z = lerp(-14, 0, hoch) + max(0, 2 * math.cos(T * 2 + PI * (i % 3 > 0))) * lauf
