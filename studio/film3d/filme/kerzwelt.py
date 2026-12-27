"""Welt für „Everyone Has a FLAME“ (538): Bergstadt im Schnee, jeder trägt seine Kerze."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.foundwelt import *
from kerzen import *
import random as _r
IH = '#eab890'
def ida(): return Figur('ida', IH, ('dutt', '#2a1714'), dict(iris='#8a4a1a', wimpern=True, blush=.9, gross=1.16), dict(art='kleid', c='#f0582a', c2='#ffe9c0'), dict(c='#ffe9c0'), dict(c='#8a4a26', art='leder', sohle='#3a2010', senkel='#ffd23a'), extra=['schal'], gr=.84, saat=61)
def oma(): return Figur('omak', IH, ('dutt', '#f0eef0'), dict(iris='#8a8aa0', alt=True, braue='#e0dce0', blush=.6), dict(art='kleid', c='#6a4a9a', c2='#e8dcf8'), dict(c='#4a3a6a'), dict(c='#3a2a4a', art='leder', sohle='#1a1018', senkel='#8a7aa0'), gr=.92, saat=62)
def koen(): return Figur('koen', '#f2d2ba', ('lang', '#14121c'), dict(iris='#1f8a5a', wimpern=True, braue='#14121c'), dict(art='kleid', c='#0f7a58', c2='#e8c860'), dict(c='#0a4a38'), dict(c='#d8a030', art='glatt', sohle='#8a5a10'), extra=['kette'], gr=1.10, saat=63)
def koch(): return Figur('kochk', '#c89068', ('kurz', '#4a2a18'), dict(iris='#4a2a14', blush=.5), dict(art='hemd', c='#4a90b0'), dict(c='#5a4a3a', art='stoff'), dict(c='#3a2a20', sohle='#1a1010'), extra=[('schuerze', '#fff8ea'), 'schnauzer'], gr=1.0, saat=64)
def wach2(): return Figur('wach2', '#7a5238', ('kurz', '#1a100c'), dict(iris='#3a2010', braue='#1a100c'), dict(art='jacke', c='#3a4a8a'), dict(c='#2a2a3a', art='stoff'), dict(c='#1a1a22', art='leder', sohle='#08080c', senkel='#6a6a7a'), gr=1.04, saat=65)
def ole(): return Figur('ole', '#f6d0b0', ('wuschel', '#d8702a'), dict(iris='#3a9a6a', sommer=True, blush=.6, gross=1.12), dict(art='pulli', c='#3aa06a', motiv='stern', mc='#fff0c0'), dict(c='#5a4a8a'), dict(c='#e8b81e', sohle='#ffffff'), gr=.86, saat=66)
def lene(): return Figur('lene', '#f8d8bc', ('zoepfe', '#f0c860'), dict(iris='#3a7ad0', wimpern=True, blush=.7, gross=1.12), dict(art='jacke', c='#b05ac0'), dict(c='#4a5a8a'), dict(c='#ff8ab0', sohle='#ffffff'), gr=.82, saat=67)
MACH.update(ida=ida, oma=oma, koen=koen, koch=koch, wach2=wach2, ole=ole, lene=lene)
ALLE = ('ida', 'oma', 'koen', 'koch', 'wach2', 'ole', 'lene')
def besen(): p = punkt('besen'); N = Netz('besen'); N.add(walze(.08, 3.9, 12), holz('#b87a3a'), (0, 0, 2.9)); N.add(rohr([(.2 * math.cos(a), .2 * math.sin(a), 1.15) for a in np.linspace(0, TAU, 16)], .06, 8), stoff('bschnur', '#c83a2a')); R = _r.Random(2); [N.add(rohr([(.12 * math.cos(a) * r, .08 * math.sin(a) * r, 1.35), (.30 * math.cos(a) * r, .2 * math.sin(a) * r, .7), (.62 * math.cos(a) * r, .34 * math.sin(a) * r, .02)], [.05, .05, .03], 6), stoff('reisig', '#d8b050', '#a87a2a', rau=1, skala=4)) for a in np.linspace(0, TAU, 25)[:-1] for r in (.4, .75, 1.0)]; N.fertig(p); return p
def licht2(art, D):
    """nacht | tag | rot | morgen (dunkel bis hell über D['hell'](q))"""
    w = dict(nacht='nacht', tag='tag', rot='abend', morgen='tag')[art]; st = dict(nacht=1.15, tag=.95, rot=1.15, morgen=1.0)[art]; welt = himmel(w, st)
    if art == 'nacht': s = sonne(1.3, '#9ab8ff', (-6, -9, 12), 4); f = [flaechenlicht((-6, -15, 11), (0, 2, 3), 8, 3000, '#ffc890'), flaechenlicht((9, -8, 9), (0, 1, 3), 5, 1100, '#a8b8ff')]
    elif art == 'rot': s = sonne(3.4, '#ff7a4a', (-6, -8, 7)); f = [flaechenlicht((7, -13, 9), (0, 2, 4), 7, 1500, '#ff9a8a')]
    else: s = sonne(4.3, '#ffe4c0', (-6, -9, 9)); f = [flaechenlicht((7, -13, 8), (0, 2, 3), 7, 800, '#e8ecff')]
    bg = next(n for n in welt.node_tree.nodes if n.type == 'BACKGROUND'); E = [x.data.energy for x in f]; so = next(o for o in bpy.data.objects if o.type == 'LIGHT' and o.data.type == 'SUN').data; e0 = so.energy
    def hell(q, rest=.10): bg.inputs[1].default_value = st * lerp(rest, 1, q); so.energy = e0 * q; [setattr(x.data, 'energy', e * lerp(.35, 1, q)) for x, e in zip(f, E)]
    D['hell'] = hell
def stadt(art, *extra, volk=ALLE, kerzen=7):
    """Platz im Schnee mit Fachwerkhäusern, Stadttor links hinten, in der Mitte die alte Stadtkerze mit Uhr, die nie brannte"""
    def f():
        D = {}; licht2(art, D); nl = '#ffc060' if art in ('nacht', 'morgen') else None; s = schneest(); N = Netz('boden'); N.k(s, 200, 160, .4, 0, 40, -.20, 0); R = _r.Random(4); [N.add(kugel(R.uniform(1.0, 2.4), R.uniform(.8, 1.6), R.uniform(.15, .45), 18), s, (x, y, .0)) for x, y in ((-9.5, 5), (9.2, 4.6), (-8, -5), (9, -6), (-12, 0), (12.5, 1), (-4.6, 8), (4.9, 8.2), (15, 5), (-15, 5))]; N.fertig(); pflaster(-5.5, 5.5, -13, 9, .62, '#a89a94', z=.03)
        dd = '#e8eef8'; [haus(x, y, w, 6, h, 4.0, c, dd, dreh=dr_, fensterl=[(-1.9, 2.9, 1.6, 2.1), (1.9, 2.9, 1.6, 2.1)], tuerx=0, tuerc=tc, licht=nl) for x, y, w, h, c, dr_, tc in ((-11.5, 9, 8.0, 5.4, '#e0a060', .30, '#7a3a2a'), (11.8, 9, 8.0, 5.8, '#c87a6a', -.30, '#3a5a7a'), (-6.8, 17, 7.6, 6.4, '#8aa0b8', .08, '#8a5a2a'), (7.4, 17.5, 7.6, 6.0, '#e8c890', -.08, '#5a3a6a'), (-15, 19, 7.4, 7.4, '#d89a8a', .1, '#3a5a4a'), (16, 20, 7.4, 7.6, '#a8b89a', -.1, '#7a3a2a'))]
        D['turmw'] = wachsturm_(); D['uhr'] = uhr(0, 22.0, 11.6, 1.7, D['turmw']); [tanne(x, y, h, i) for i, (x, y, h) in enumerate(((-21, 26, 14), (22, 28, 15), (-13, 32, 16), (12, 33, 16), (28, 22, 12), (-28, 20, 13)))]; [huegel(x, y, a, b, h, '#dfe9f8') for x, y, a, b, h in ((-30, 64, 40, 18, 17), (28, 68, 42, 18, 21))]
        fig(D, *volk); D['krone'] = krone_(D['koen']) if 'koen' in volk else None; D['kz'] = [Kerze(1.0 + .1 * (i % 3), saat=i) for i in range(kerzen)]; [D.__setitem__('kz%d' % i, k.w) for i, k in enumerate(D['kz'])]; D['gross'] = Kerze(2.2, .42, 200, saat=9); D['gw'] = D['gross'].w; D['riese'] = Kerze(3.6, .85, 700, saat=10); D['rw'] = D['riese'].w; D['besen'] = besen(); D['rauch'] = Rauch(); D['raw'] = D['rauch'].w; D['sonne'] = Sonne(*(('#ff7a4a', '#ff4a2a', 'sor') if art == 'rot' else ())); D['sow'] = D['sonne'].w; D['sm'] = Schneemann(); D['smw'] = D['sm'].w; D['flocken'], D['zieh'] = schneewolke(300, 16, (-14, 14), (-8, 14)); D['fl0'], D['fl1'] = D['flocken']
        D['tr'] = Tropfen(30, stoff('nass_', '#d8f4ff', rau=.1, lack=1, licht=.4), 5, .10); D['trw'] = D['tr'].w; D['blitz'] = Tropfen(34, flst(1), 7, .07); D['blw'] = D['blitz'].w; D['topf'] = topf_(); D['statue'] = statue_() if 'statue' in extra else None
        if 'loesch' in extra: D['l'] = Loescher(); D['loesch'] = D['l'].w; D['hutw'] = D['l'].hut
        [D.__setitem__('fk%d' % i, k.f.w) for i, k in enumerate(D['kz'])]; D['fg'] = D['gross'].f.w
        if art == 'tag': D['huts'] = punkt('huts'); N = Netz('huts'); N.add(hutform(), stoff('hutg', '#ff8a2a', '#e0501a', rau=.35, metall=.4, skala=.35, licht=.9)); N.fertig(D['huts']); D['asche'] = Aschling(); D['aschew'] = D['asche'].w; extra2 = ('huts', 'aschew')
        else: extra2 = ()
        return fertig(D, *(['hutw'] if 'loesch' in extra else []), *['fk%d' % i for i in range(kerzen)], 'fg', *volk, *['kz%d' % i for i in range(kerzen)], 'gw', 'rw', 'besen', 'raw', 'sow', 'smw', 'fl0', 'fl1', 'blw', 'trw', 'topf', *extra, *extra2)
    return f
def topf_():
    """Suppentopf auf Dreibein, darunter Platz für die Kerze"""
    p = punkt('topf'); N = Netz('topf'); g = metall('#3a3a44', .5); N.add(dreh([(0, 0), (1.1, .1), (1.45, .7), (1.4, 1.5), (1.55, 1.6), (1.42, 1.66), (1.28, 1.5), (0, 1.45)], 40), g, (0, 0, 2.2)); N.add(walze(1.28, .06, 40), stoff('suppe', '#e8902a', '#c85a1a', rau=.2, lack=.7), (0, 0, 3.70)); [N.add(kugel(.2, .2, .12, 10), stoff('gemuese%d' % (i % 2), ('#4a9a3a', '#f05a2a')[i % 2]), (.8 * math.cos(i * 1.3), .8 * math.sin(i * 1.3), 3.74)) for i in range(7)]; [N.add(rohr([(1.2 * math.cos(a), 1.2 * math.sin(a), 2.5), (1.6 * math.cos(a), 1.6 * math.sin(a), 0)], .09, 8), g) for a in (.5, 2.6, 4.7)]; N.fertig(p); return p
def statue_():
    """Steinfigur aus alten Zeiten: ein Kind, dessen Flamme eine goldene Scheibe ist"""
    p = punkt('statue'); st = stein('#9a98a8'); N = Netz('statue'); N.k(st, 4.2, 4.2, 2.4, 0, 0, 1.2, .12); N.k(st, 3.4, 3.4, .5, 0, 0, 2.6, .1); [N.k(st, .84, .9, 2.0, v * .45, 0, 3.85, .1) for v in (-1, 1)]; N.k(st, 1.95, .98, 2.0, 0, 0, 5.8, .12); N.k(st, 1.25, 1.2, 1.2, 0, 0, 7.5, .22); [N.k(st, .84, .9, 2.0, v * 1.15, -.1, 7.6, .1, (0, v * .35, 0)) for v in (-1, 1)]; N.add(walze(.30, 1.0, 16), st, (0, -.1, 8.9)); N.fertig(p); q = punkt('scheibe', p, (0, -.1, 11.3)); N = Netz('scheibe'); g = stoff('goldl', '#f0b030', '#c8801a', rau=.22, metall=.9, licht=.25); N.add(walze(1.5, .35, 48, rk=.1), g, (0, 0, 0), (PI / 2, 0, 0)); [N.add(prisma([(-.2, 0), (.2, 0), (0, .8 if i % 2 else 1.2)], .2), g, (1.6 * math.sin(a), 0, 1.6 * math.cos(a)), (0, a, 0), glatt=False) for i, a in enumerate(np.linspace(0, TAU, 17)[:-1])]; N.fertig(q); p.rotation_euler = (0, 0, 0); return p
def heim_(k):
    if isinstance(k, Kerze) and k.f.w.parent is None: k.f.w.parent = k.w; k.f.w.location = (0, 0, k.h - .06); k.f.w.rotation_euler = (0, 0, 0)
def wachsturm_():
    """Die Stadtkerze: ein Turm aus Wachs mit Uhr und kaltem Docht"""
    p = punkt('turmw'); w = stoff('turmwachs', '#c9a2b8', '#a87a98', rau=.5, lack=.2, haut=.25, skala=.6); d = stoff('turmdocht', '#241a18', rau=.9); g = metall('#b87a34', .35); N = Netz('turmw'); R = _r.Random(9)
    N.add(dreh([(0, 0), (4.6, .1), (5.0, .9), (4.6, 1.0), (3.4, .7), (0, .7)], 48), g, (0, 25, 0)); N.add(dreh([(3.0, .6), (2.85, 8), (2.75, 15.0), (3.05, 15.7), (2.8, 16.3), (2.2, 16.1), (0, 15.5)], 48), w, (0, 25, 0))
    for i in range(19): a = TAU * i / 19 + R.uniform(-.1, .1); L = R.uniform(1.0, 4.6) * (.35 if abs(math.sin(a) + 1) < .35 else 1); N.add(rohr([(2.9 * math.cos(a), 25 + 2.9 * math.sin(a), 15.8), (2.98 * math.cos(a), 25 + 2.98 * math.sin(a), 15.8 - L)], [.36, .46], 10), w); N.add(kugel(.48, .48, .56, 12), w, (2.98 * math.cos(a), 25 + 2.98 * math.sin(a), 15.8 - L))
    N.add(rohr([(0, 25, 15.4), (.1, 25, 17.2), (.5, 25, 18.3)], [.26, .24, .16], 10), d); [N.k(leuchte('turmf', '#ffd070', 2.6), .7, .2, 1.0, x, 22.05, z, .05) for x, z in ((-.9, 6.4), (.9, 4.8))]; N.fertig(p); return p
def halt(F, k, v=1, gr=1.0, vor=1.35): heim_(k); k = getattr(k, 'w', k); k.parent = F.armL if v > 0 else F.armR; k.location = (0, -.42, -1.98); k.rotation_euler = (vor, 0, 0); k.scale = (gr / F.gr,) * 3
def stell(k, pos, gr=1.0, rot=(0, 0, 0)): heim_(k); k = getattr(k, 'w', k); k.parent = None; setz(k, pos, gr, rot)
