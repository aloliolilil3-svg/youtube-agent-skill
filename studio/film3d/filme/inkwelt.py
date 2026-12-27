"""Welt für den Tintenmann (510): Figuren und Orte beider Teile."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
import filme.slidewelt as SW
from filme.slidewelt import *
from bahn import uhr
from tinte import *
import random as _r
HAND = HAND
K1 = '#a8481e'; H1 = '#e8b48c'
def ich(): return Figur('milo_i', H1, ('locken', K1), dict(iris='#3a7a5a', blush=.5, sommer=True, gross=1.08), dict(art='pulli', c='#f2b01e', motiv='streifen', mc='#fff2d0'), dict(c='#3a4a8a'), dict(c='#e0402e', sohle='#ffffff'), gr=.86, saat=4)
def bruder(): return Figur('bruder_i', H1, ('locken', K1), dict(iris='#3a7a5a', blush=.3, sommer=True), dict(art='pulli', c='#2f8fd0', motiv='streifen', mc='#fff2d0'), dict(c='#4a3a2a'), dict(c='#f0ece4', sohle='#e0402e'), gr=1.02, saat=9)
def mama(): return Figur('mama_i', H1, ('dutt', K1), dict(iris='#3a7a5a', wimpern=True, blush=.4), dict(art='kleid', c='#2f9a8a', c2='#fff4e0'), dict(c='#ffffff'), dict(c='#7a3a4a', sohle='#4a2030'), extra=[('schuerze', '#fff0d8')], gr=1.04, saat=7)
def oma(): return Figur('oma_i', '#e2ac88', ('dutt', '#e6e2de'), dict(iris='#5a6ab0', alt=True, wimpern=True, blush=.5, braue='#c8c0b8'), dict(art='kleid', c='#7a4fb0', c2='#ffe8f0'), dict(c='#ffffff'), dict(c='#5a3a6a', sohle='#2a1a3a'), extra=[('brille', '#e8a02a'), 'kette'], gr=.96, saat=8)
def lena(): return Figur('lena_i', '#f0c4a0', ('bob', '#241a22'), dict(iris='#6a3a1a', wimpern=True, blush=.6, gross=1.1), dict(art='kleid', c='#e8384a', c2='#fff4e0'), dict(c='#ffffff'), dict(c='#fff4e0', sohle='#e8384a'), extra=[('schleife', '#ffd23a')], gr=.84, saat=5)
def lmama(): return Figur('lmama_i', '#f0c4a0', ('lang', '#241a22'), dict(iris='#6a3a1a', wimpern=True), dict(art='pulli', c='#e87a3a'), dict(c='#5a4a7a'), dict(c='#3a2a3a', art='leder', sohle='#1a1018', senkel='#8a7a8a'), gr=1.04, saat=6)
def lpapa(): return Figur('lpapa_i', '#c88a5e', ('kurz', '#1f1718'), dict(iris='#3a2414', braue='#1f1718'), dict(art='hemd', c='#3a8a6a'), dict(c='#4a4a5a', guertel='#3a2010'), dict(c='#3a2a24', art='leder', sohle='#1a1210', senkel='#8a7a6a'), extra=[('schnauzer', '#1f1718')], gr=1.08, saat=7)
def mann(): return Figur('mann_i', '#f0c4a0', ('glatze', '#6a4a2a'), dict(iris='#3a6a9a', braue='#6a4a2a'), dict(art='schuerze', c='#5aa0d0'), dict(c='#4a5a6a'), dict(c='#5a3a24', art='leder', sohle='#2a1810', senkel='#c8a878'), extra=[('schnauzer', '#6a4a2a'), ('schieber', '#7a6a5a')], gr=1.04, saat=10)
def k1(): return Figur('k1_i', '#6a4530', ('zoepfe', '#17100e'), dict(iris='#3a2414', wimpern=True), dict(art='latz', c='#3a6ad0', c2='#ffd23a'), dict(c='#3a6ad0', art='stoff'), dict(c='#ff7aa0', sohle='#ffffff'), gr=.86, saat=11)
def k2(): return Figur('k2_i', '#f2c8a4', ('scheitel', '#d8a03a'), dict(iris='#3a7ab0'), dict(art='shirt', c='#4ab06a', motiv='blitz', mc='#fff2a0'), dict(c='#6a4a3a', kurz=True, art='stoff'), dict(c='#2a2a34', sohle='#ffffff'), gr=.9, saat=12)
def k3(): return Figur('k3_i', '#d8a078', ('kurz', '#2a1a14'), dict(iris='#4a2f1a'), dict(art='hoodie', c='#c83a6a'), dict(c='#2f3a52'), dict(c='#f0ece4', sohle='#c83a6a'), extra=[('brille', '#1c2a46')], gr=.88, saat=13)
MACH = dict(ich=ich, bruder=bruder, mama=mama, oma=oma, lena=lena, lmama=lmama, lpapa=lpapa, mann=mann, k1=k1, k2=k2, k3=k3)
def fig(D, *n):
    for k in n: D[k] = MACH[k]()
def grosse(D, buch=1.0): D['t'] = Tintenmann(); D['feder'] = Feder(1.1); D['buch'] = Buch(buch); D['f'] = D['feder'].w; D['b'] = D['buch'].w
def fertig(D, *n): D['dinge'] = [D[k] for k in n]; return D
class Tropfen:
    """Spritzer: n Tintentropfen fliegen von einem Punkt los (t ab Aufprall)"""
    def __init__(s, n=26, st=None, saat=1, r=.13):
        s.w = punkt('spritz'); R = _r.Random(saat); s.o = []; s.v = [(R.uniform(-1, 1), R.uniform(-1, .5), R.uniform(.5, 1.25), R.uniform(.5, 1.5)) for _ in range(n)]
        for i in range(n): o = punkt('spr', s.w); Netz('spr').add(kugel(r, r, r * 1.3, 12), st or tinte()).fertig(o); s.o.append(o)
    def pose(s, pos, t, weit=5.0, hoch=9.0, boden=None):
        s.w.location = pos
        for o, (a, b, c, g) in zip(s.o, s.v): z = c * hoch * t - 12 * t * t; o.location = (a * weit * t, b * weit * t, z); an = 0 < t < 1.6 and (boden is None or pos[2] + z > boden); o.scale = (g if an else .001,) * 3
def ftext(name, text, gr, farbe, licht=.6, dicke=.16, font='fett'): p = punkt(name); schrift(text, gr, stoff('ft' + farbe, farbe, rau=.35, lack=.5, licht=licht), eltern=p, dicke=dicke, font=font); return p
def setz(p, pos, s=1.0, rot=(0, 0, 0)): p = getattr(p, 'w', p); p.location = pos; p.rotation_euler = rot; p.scale = (max(.001, s),) * 3
HAUS = ('h5', 'h6', 'h7', 'h8', 'h9')
def stadt():
    D = strasse(); grosse(D); fig(D, 'lena', 'mann', 'oma', 'lpapa', 'lmama', 'ich'); D['pf'] = punkt('pfu'); N = Netz('pfu'); N.add(kugel(2.1, 1.6, .07, 40), tinte()); q = N.P[0]; a = np.arctan2(q[:, 1], q[:, 0]); f = 1 + .14 * np.cos(a * 5 + 1) + .08 * np.cos(a * 9); q[:, 0] *= f; q[:, 1] *= f; N.fertig(D['pf']); D['spr'] = Tropfen(); D['sprw'] = D['spr'].w
    D['welle'] = punkt('welle'); N = Netz('welle'); N.add(dreh([(1.9, 0), (1.75, .5), (1.5, 1.4), (1.5, 3.0), (1.55, 4.3), (1.25, 5.2), (.6, 5.75), (0, 5.9)], 60), tinte()); q = N.P[0]; a = np.arctan2(q[:, 1], q[:, 0]); f = 1 + .07 * np.cos(a * 7 + q[:, 2] * .8) + .04 * np.cos(a * 13); q[:, 0] *= f; q[:, 1] *= f * .8; N.fertig(D['welle'], winkel=80)
    u, h, m = uhr(0, 0, 0, 1.5); D['uhr'] = u; D['uh'] = h; D['um'] = m; s = leuchte('sonnchen', '#ffb020', 3.4); N = Netz('sonnchen'); N.add(walze(.42, .10, 28), s, (0, -.32, -1.02), (PI / 2, 0, 0)); [N.k(s, .10, .08, .24, .62 * math.sin(TAU * i / 10), -.32, -1.02 + .62 * math.cos(TAU * i / 10), .02, (0, TAU * i / 10, 0)) for i in range(10)]; N.fertig(u); N = Netz('uhrkette'); [N.add(rohr([(.13 * math.cos(q), 0, .19 * math.sin(q)) for q in np.linspace(0, TAU, 16)], .045, 8, False), gold(), (0, .1, 1.72 + .28 * i), (0, 0, PI / 2 * (i % 2))) for i in range(5)]; N.fertig(u)
    return fertig(D, *HAUS, 'luecke', 't', 'f', 'b', 'lena', 'mann', 'oma', 'lpapa', 'lmama', 'ich', 'pf', 'sprw', 'welle', 'uhr')
def frueh(): D = strasse(False); fig(D, 'ich', 'mama', 'oma'); return fertig(D, *HAUS, 'luecke', 'ich', 'mama', 'oma')
def foto():
    himmel('innen', 1.0); zimmer(16, 12, 11, '#b05a6a', '#7a4a2c', True, -9.5); flaechenlicht((-2, -9, 9), (0, 4, 4), 5, 1500, '#ffe4c0'); flaechenlicht((5, -5, 8), (0, 4, 4), 3, 350, '#ffc890'); W = punkt('rahmen', None, (0, 5.4, 5.1)); N = Netz('rahmen'); g = gold(); [N.k(g, 7.4, .5, .5, 0, 0, v * 3.55, .12) for v in (-1, 1)]; [N.k(g, .5, .5, 7.2, v * 3.45, 0, 0, .12) for v in (-1, 1)]; [N.add(kugel(.42, .34, .42, 20), g, (v * 3.45, -.1, u * 3.55)) for v in (-1, 1) for u in (-1, 1)]; N.k(stoff('fotohell', '#cfe6ea', '#a8ccd6', rau=.9, skala=.4, licht=.25), 6.6, .1, 6.8, 0, .25, 0, 0); N.fertig(W); D = dict(W=W); fig(D, 'lena', 'lmama', 'lpapa'); D['stief'] = stiefel(None, False); D['fr2'] = lmama_zwei(); return fertig(D, 'W', 'lena', 'lmama', 'lpapa', 'stief', 'fr2')
def lmama_zwei(): return lmama()
def stube():
    himmel('nacht', .9); zimmer(13, 13, 9.6, '#8a5a7a', '#7a4a2c', True, -3.6); keller_(); flaechenlicht((-2, -8, 8), (0, 2, 3), 6, 1150, '#ffdcae'); flaechenlicht((5, -4, 7), (0, 2, 3), 3, 300, '#a8c0ff'); schreibtisch(0, 1.6, 6.2, 2.4, 2.55); tischlampe(2.3, 1.9, 2.55, True, 240); buecher(-2.4, 1.9, 2.56, 5, 2); topf(4.9, 5.0, .9); D = {}; fig(D, 'oma'); D['feder'] = Feder(.55); D['f'] = D['feder'].w; D['heft'] = Buch(1.0); D['h'] = D['heft'].w; D['blatt'] = Seite('notiz', 5.0, 6.7, liste_(3), None, (0, 0, 0), .16); D['bl'] = D['blatt'].o; return fertig(D, 'oma', 'f', 'h', 'bl')
def keller_(): Netz('keller').k(stoff('keller', '#2a1a10', rau=1), 30, 30, .3, 0, 0, -.5, 0).fertig()
def liste_(n):
    """Omas Zettel: n durchgestrichene Versuche; 9 = nur der letzte Satz ganz unten"""
    z = L(['FAKE NAME', 'SAY NOTHING', 'RUN AWAY'], ['FALSCHER NAME', 'NIX SAGEN', 'WEGRENNEN']); p = f'{AB}/liste_{SPR}_{n}.png'
    if os.path.exists(p): return p
    papierbild(f'liste0_{SPR}_{n}', [], linien=True, br=900, ho=1200, farbe='#f8eed0'); im = Image.open(f'{AB}/liste0_{SPR}_{n}.png').convert('RGB'); d = ImageDraw.Draw(im); f = lambda g: (lambda q: (q.set_variation_by_axes([700]), q)[1])(ImageFont.truetype(HAND, g)); y = 110; d.text((70, y), L('DOES NOT WORK:', 'KLAPPT NICHT:'), font=f(118), fill=(150, 26, 40))
    for i, w in enumerate(z):
        y = 300 + 190 * i; d.text((90, y), w, font=f(136), fill=(24, 30, 80)); b = d.textlength(w, font=f(136))
        if i < min(n, 3): d.line((70, y + 95, 110 + b, y + 65), fill=(214, 34, 44), width=15); d.line((75, y + 60, 105 + b, y + 104), fill=(214, 34, 44), width=11)
    for i, w in enumerate(L(['he is VERY polite.', 'he never interrupts!'], ['er ist MEGA höflich.', 'er unterbricht NIE!'])): d.text((90, 900 + 118 * i), w, font=f(112), fill=(24, 30, 80))
    if n == 9: d.ellipse((40, 880, 860, 1150), outline=(214, 34, 44), width=12)
    im.save(p); return p
def schule():
    himmel('tag', 1.0); sonne(3.8, '#ffe0b0', von=(-6, 9, 7)); zimmer(15, 13, 9.0, '#7ab0a8', '#a8743c', False, -5.4); keller_(); flaechenlicht((-1, -7, 7.8), (0, 4, 2.5), 6, 1300, '#fff0dc'); flaechenlicht((5.5, 0, 7.4), (0, 4, 3), 3, 280, '#ffe0b8'); N = Netz('tafel'); N.k(stoff('tafelgruen', '#1f5a48', '#184a3a', rau=.85, skala=1.5), 8.2, .12, 4.4, 1.2, 6.35, 5.2, .02); h, hz = holz('#a8662e', 'x'), holz('#a8662e'); [N.k(h, 8.6, .22, .24, 1.2, 6.32, z, .04) for z in (2.95, 7.45)]; [N.k(hz, .24, .22, 4.7, 1.2 + v * 4.2, 6.32, 5.2, .04) for v in (-1, 1)]; N.fertig(); schrift(L('MY NAME IS ...', 'ICH HEISSE ...'), 1.05, stoff('kreide', '#f4f4ec', rau=1), (1.2, 6.26, 6.1), dicke=.006); topf(6.4, 5.2, .8); D = {}; fig(D, 'ich', 'k1', 'k2', 'k3'); D['M'] = [ftext('m%d' % i, 'M', 1.7, c) for i, c in enumerate(('#ff5a3a', '#ffb81e', '#3ab0f0', '#8a5af0', '#3ac07a'))]; D['dinge'] = [D[k] for k in ('ich', 'k1', 'k2', 'k3')] + D['M']; return D
TX, TY, TR = 0.0, 1.4, 2.7
PL = [(-1.75, .55), (-.6, 1.75), (1.75, .55), (.62, 1.75)]  # Teller: ich, Oma, (zu viel), Mama
def kueche(art='nacht'):
    (himmel('nacht', .9) if art == 'nacht' else (himmel('tag', 1.0), sonne(3.6, '#ffd0a0', von=(-6, 9, 7)))); zimmer(14, 13, 9.0, '#e0a050', '#8a5430', art == 'nacht', -4.4); keller_(); flaechenlicht((-1, -8, 8), (0, 3, 2.5), 6, 1250, '#ffe4bc'); flaechenlicht((5.5, -1, 7.4), (0, 3, 3), 3, 320, '#ffd0a0'); birne((0, 1.4, 7.0), 420, '#ffc880', .4); N = Netz('hl'); N.add(dreh([(1.15, 0), (.35, .75), (.12, .9), (0, .9)], 36), metall('#c83a3a'), (0, 1.4, 6.9)); N.add(rohr([(0, 1.4, 7.8), (0, 1.4, 10)], .04, 8), metall('#1c2a46')); N.fertig(); tisch(TX, TY, TR, 2.05, '#f4efe4'); N = Netz('schrank'); N.k(holz('#6a3c1c'), 4.6, 1.4, 3.3, 3.8, 5.6, 1.65, .07); N.k(holz('#8a5428', 'x'), 4.9, 1.6, .25, 3.8, 5.55, 3.4, .05); N.fertig(); teller(None, (3.0, 5.4, 3.52), .8, 7); topf(5.2, 5.5, .5, bl='#ff7a5a')
    [stuhl(x, y, d, '#a8662e') for x, y, d in ((-3.5, 1.5, PI / 2), (-1.35, 4.3, 0.0), (3.5, 1.5, -PI / 2), (1.35, 4.3, 0.0))]; D = {}; D['T'] = [teller(None, (x, y, 2.07), 1.0, 1) for x, y in [(TX + a, TY + b) for a, b in ((-1.75, 0), (-.7, 1.55), (1.75, 0), (.7, 1.55))]]; fig(D, 'ich', 'mama', 'oma', 'bruder'); D['H'] = [ftext('hh%d' % i, 'H', 1.0, c) for i, c in enumerate(('#ff5a3a', '#ffb81e', '#3ab0f0'))]; D['hi'] = ftext('hi', 'HI!', 1.5, '#3ac07a'); u, h, m = uhr(5.0, 6.2, 6.6, .95); D['uh'], D['um'] = h, m; D['dinge'] = [D[k] for k in ('ich', 'mama', 'oma', 'bruder', 'hi')] + D['T'] + D['H']; return D
def sitz(F, x, y, dreh, au, T, saat=0, hip=1.22, **k): hocke(F, x, y, dreh, 1.10, au, **k); F.w.location.z = hip - 2 * F.gr; F.gesichtsbild(au, k.get('blick', (0, 0)), zu(T, saat))
def diele(art='nacht'):
    D = flur(art); grosse(D); fig(D, 'ich', 'mama'); D['st'] = stuhl(0, 0, 0, '#d8742a'); D['hock'] = punkt('hock'); N = Netz('hock'); N.add(walze(1.0, .22, 36, rk=.06), holz('#c8862a', 'x'), (0, 0, 1.45)); [N.add(rohr([(.72 * math.cos(a), .72 * math.sin(a), 0), (.55 * math.cos(a), .55 * math.sin(a), 1.4)], .1, 10), holz('#a8662e')) for a in (.8, 2.4, 3.9, 5.5)]; N.fertig(D['hock']); D['M'] = [ftext('m%d' % i, 'M', 1.5, c) for i, c in enumerate(('#ff5a3a', '#ffb81e', '#3ab0f0'))]
    u, h, m = uhr(-4.7, 3.75, 7.4, 1.35); D['uh'], D['um'] = h, m; D['tasse'] = punkt('tasse'); N = Netz('tasse'); po = stoff('porzellan', '#f8f8f4', rau=.15, lack=.6); N.add(dreh([(0, 0), (.34, 0), (.5, .25), (.56, .72), (.50, .72), (.44, .3), (0, .22)], 32), stoff('tassrot', '#e0402e', rau=.2, lack=.7)); N.add(walze(.49, .02, 28), stoff('tee', '#8a4a1a', rau=.1, lack=.8), (0, 0, .62)); N.add(dreh([(0, -.06), (.5, -.06), (.85, .04), (.85, .08), (.5, 0), (0, 0)], 32), po); N.add(rohr([(.50, 0, .55), (.80, 0, .55), (.82, 0, .25), (.44, 0, .18)], .06, 10), stoff('tassrot', '#e0402e')); N.fertig(D['tasse']); D['dampf'] = [punkt('da%d' % i, D['tasse']) for i in range(3)]; [Netz('da').add(kugel(.16, .16, .22, 14), stoff('dampf', '#ffffff', rau=1, licht=.35)).fertig(o) for o in D['dampf']]
    D['hutding'] = punkt('hutding'); o = D['t'].hut.children[0].copy(); bpy.context.scene.collection.objects.link(o); o.parent = D['hutding']
    D['spr'] = Tropfen(30, saat=4); D['sprw'] = D['spr'].w; D['schweiss'] = [punkt('sw%d' % i) for i in range(7)]; [Netz('sw').add(dreh([(0, -.12), (.10, -.06), (.11, .03), (.05, .17), (0, .33)], 14), tinte()).fertig(o) for o in D['schweiss']]; D['zettel'] = []; R = _r.Random(3)
    for i, w in enumerate(('LENA', 'TOM', 'IDA', 'PAUL', 'EMMA', 'BEN', 'MIA', 'JO', 'ELLA', 'MAX', 'LILI', 'SAM', 'NINA', 'LEO')): p = punkt('zt%d' % i); st = bildstoff('zt%d' % i, blatt_(w, 250, br=700, ho=330, farbe='#ffe9a8', tinte='#5a2a08'), .8, .35); tafelbild('zt', 2.1, 1.0, st, p); o = tafelbild('zt', 2.1, 1.0, st, p); o.rotation_euler = (0, 0, PI); D['zettel'].append(p)
    D['dinge'] = [D[k] for k in ('tuer', 't', 'f', 'b', 'ich', 'mama', 'st', 'hock', 'tasse', 'sprw', 'hutding')] + D['M'] + D['schweiss'] + D['zettel']; return D
ZU, OFFEN = 0.0, 1.95
def tuer_(D, w): D['tuer'].rotation_euler = (0, 0, w)
def zeit_(D, st, mi=0): D['uh'].rotation_euler = (0, TAU * (st + mi / 60) / 12, 0); D['um'].rotation_euler = (0, TAU * mi / 60, 0)
def wort_(t, w, von, dauer, gr=560): n = min(len(w), max(0, int((t - von) / dauer * len(w) + 1))) if t >= von else 0; return blatt_(w[:n], gr) if n else blatt_('')
SW.ORTE.clear(); SW.ORTE.update(dict(stadt=stadt, frueh=frueh, foto=foto, stube=stube, schule=schule, kueche=kueche, morgen=lambda: kueche('tag'), diele=diele, dmorgen=lambda: diele('morgen')))
