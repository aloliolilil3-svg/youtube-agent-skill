"""Zwei Monster aus „Four Rings“ (546): die Moosbestie (riesig, zottig, traurige Laternenaugen) und der Lächler (sieht erst aus wie Papa)."""
from bestie import *; from bestie import _kopfform, _maske
from held import haarstoff
import random as _r
def _zotteln(s, b, st, n, ort, lang=(.5, 1.1), saat=1, dick=.045):
    """hängende Moos-Strähnen auf einem Körperteil; ort(R) -> (Punkt, Richtung nach außen)"""
    R = _r.Random(saat); N = Netz('zottel')
    for i in range(n):
        p, a = ort(R); p, a = np.array(p, float), np.array(a, float); l = R.uniform(*lang); j = np.array([R.uniform(-.12, .12), R.uniform(-.12, .12), 0]); N.add(rohr([p, p + a * l * .35 + j * .4 - (0, 0, l * .15), p + a * l * .45 + j - (0, 0, l * .6), p + a * l * .35 + j * 1.6 - (0, 0, l)], [dick, dick * .95, dick * .6, .004], 5), st)
    return s.teil(b, N, 70)
def moosbestie(name='moos', gr=1.0, h=.07):
    """Alter Waldriese: Rinde und Moos, gedrehte Widderhörner, bernsteinfarbene Laternenaugen"""
    b = _kopfform(mensch(schulter=2.55, brust=1.45, arm=1.16, bauch=1.05, mager=-.08, hals=.5), -.95, 8.5); b['form'] += [('brust', (0, .8, 8.2), (0, .9, 7.2), .85, .7), ('brust', (.6, .75, 7.8), (1.9, .5, 8.1), .75, .6)]
    s = Bestie(name, b, hautmonster('mooshaut', '#0e120c', '#55603c', None, rau=.75, lack=0.0, beule=1.0), h, gr); kst = knochenst('#b8b08c', 'mooskn'); Y, Z = -.95, 8.5
    _maske(s, kst, leuchte('laternenauge', '#ffb42a', 26), Y, Z, lambda y, z: [([(.45, y + .15, z + .95), (2.2, y + .5, z + 2.3), (3.1, y + .3, z + .3), (1.9, y - .9, z - .7), (1.2, y - 1.5, z + .5)], .38), ([(.3, y + .1, z + 1.05), (.5, y + .5, z + 1.7)], .12)])
    N = Netz('augen2'); [N.add(kugel(.15, .08, .15, 16), leuchte('laternenauge', '#ffb42a', 26), (v * .35, Y - .60, Z + .68), (0, v * -.3, 0)) for v in (-1, 1)]; s.teil('kopf', N)
    m = haarstoff('#4a5a2c', '#232c16'); m2 = haarstoff('#6a7038', '#2c3218')
    def schulter(R): a = R.uniform(-.2, PI + .2); x = R.uniform(-2.5, 2.5); return (x, .35 + .75 * math.sin(a) * (1 - abs(x) / 4.2) - .1, 8.35 - .10 * x * x + .25 * math.cos(a)), (x * .12, .55 * math.sin(a) + .1, .15)
    def nacken(R): a = R.uniform(0, TAU); return (1.0 * math.sin(a), -.35 - .75 * math.cos(a) + .4, 8.15 + R.uniform(-.25, .35)), (.6 * math.sin(a), -.6 * math.cos(a), .05)
    def ruecken(R): x = R.uniform(-1.5, 1.5); z = R.uniform(5.4, 8.0); return (x, .95 - .16 * x * x - .10 * abs(z - 7.2), z), (x * .1, .5, 0)
    _zotteln(s, 'brust', m, 420, schulter, (.7, 1.6), 2); _zotteln(s, 'hals', m2, 260, nacken, (.8, 1.7), 3); _zotteln(s, 'brust', m2, 300, ruecken, (.7, 1.5), 4); _zotteln(s, 'huefte', m, 200, lambda R: ((lambda a: ((.95 * math.sin(a), -.70 * math.cos(a) + .05, 5.15 + R.uniform(-.1, .2)), (.25 * math.sin(a), -.25 * math.cos(a), 0)))(R.uniform(0, TAU))), (.9, 1.9), 5)
    for v, q in ((1, 'L'), (-1, 'R')): _zotteln(s, 'unterarm' + q, m, 150, lambda R: ((lambda a, z: ((v * 3.05 + .38 * math.sin(a), .05 - .38 * math.cos(a), z), (.35 * math.sin(a), -.35 * math.cos(a), 0)))(R.uniform(0, TAU), R.uniform(3.7, 5.2))), (.5, 1.0), 6 + v)
    _zotteln(s, 'kiefer', m2, 60, lambda R: ((R.uniform(-.35, .35), Y - R.uniform(.5, 1.0), Z - .5), (0, -.1, 0)), (.6, 1.3), 9); return s
def laechler(name='laechler', gr=1.0, h=.06):
    """Der Lächler: lang, dünn, schwarz wie Glas, kein Gesicht, nur ein viel zu breites Lächeln. Trägt noch Papas Schal."""
    b = mensch(schulter=1.5, brust=.85, arm=1.38, bauch=.5, mager=.55, hals=.35); Y, Z = -.62, 9.0; b['form'] += [('hals', (0, .1, 8.1), (0, -.35, 8.9), .34, .34), ('kopf', (0, Y + .05, Z + .15), (0, Y - .02, Z + 1.15), .80, .66), ('kopf', (0, Y - .05, Z + .5), (0, Y + .15, Z + 1.3), .78, .60), ('kiefer', (0, Y - .02, Z - .10), (0, Y - .08, Z - .35), .72, .60)]
    s = Bestie(name, b, hautmonster('glashaut', '#020204', '#0c0e16', None, rau=.10, lack=1.0, beule=.35), h, gr); zst = leuchte('zahnlicht', '#fff4dc', 1.6); dk = stoff('hoehle', '#030203', rau=1)
    def reihe(b_, hoch, n=17, z0=Z + .12):
        N = Netz('zahn')
        for i in range(n): a = lerp(-1.42, 1.42, i / (n - 1)); x, y = .82 * math.sin(a), Y - .82 * math.cos(a); zz = z0 + .42 * math.sin(a) ** 2 + (.17 if hoch > 0 else -.17) * math.cos(a) ** .5; l = .30 * math.cos(a) ** .6 + .03; N.add(rohr([(x, y + .03, zz), (x * 1.02, y - .02, zz - hoch * l * .6), (x, y, zz - hoch * l)], [.066, .06, .012], 8), zst)
        N.add(rohr([(.80 * math.sin(a), Y - .80 * math.cos(a), z0 + .42 * math.sin(a) ** 2 + (.20 if hoch > 0 else -.20) * max(0, math.cos(a)) ** .5) for a in np.linspace(-1.5, 1.5, 24)], .055, 8), stoff('lippe', '#1a0a10', rau=.3)); s.teil(b_, N, 60)
    reihe('kopf', 1); reihe('kiefer', -1)
    N = Netz('schal'); w = stoff('papaschal', '#b8801e', '#6a4410', rau=.95, skala=3, beule=.7, bskala=14); [N.add(rohr([((.56 + .05 * j) * math.sin(a), -.12 - (.56 + .05 * j) * math.cos(a), 8.30 + .16 * j + .05 * math.sin(3 * a + j)) for a in np.linspace(0, TAU, 28)], .15, 10), w) for j in range(2)]; N.add(rohr([(.35, -.62, 8.3), (.45, -.85, 7.6), (.38, -.80, 6.7)], [.16, .20, .16], 8, platt=.4), w); s.teil('hals', N, 70); return s
if __name__ == '__main__':
    import sys
    leer(); himmel('geist', 1.0); rechnen(540, 960, 6); a = moosbestie(); b = laechler(); N = Netz('b'); N.k(stoff('bod', '#22282a', rau=.9), 80, 80, 1, 0, 0, -.5); N.fertig(); sonne(5, '#d8fff0', (-8, -8, 9), 1); sonne(3, '#ffb060', (8, -4, 5), 2)
    a.pose(-3.2, 0, 0, .15, 0, {'kiefer': (.6, 0, 0), 'oberarmL': (-.4, -.4, 0), 'oberarmR': (0, .4, 0), 'unterarmL': (-.7, 0, 0)}); b.pose(4.0, -1, 0, -.15, 0, {'oberarmL': (-.5, -.2, 0), 'unterarmL': (-.9, 0, 0), 'kopf': (0, .25, 0)}); kamera((0, -21, 4.0), (0, 0, 5.8), 58); bild(sys.argv[1])
