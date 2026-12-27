"""My Sister Left With the OLD YEAR (508) – das alte Jahr fährt mit dem Zug ab, jeder darf etwas mitgeben."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
import filme.slidewelt as SW
from filme.slidewelt import *
from bahn import *
import random as _r
los(sys.argv[1]); shot, E, Z = S_.shot, S_.E, S_.Z
H1 = '#e6b088'; SH = '#1d1a24'
SPR = os.environ.get('SPR', 'en'); SP_ = '' if SPR == 'en' else '_' + SPR
def LD(en, de): return de if SPR == 'de' else en
def ich(): return Figur('jo', H1, ('wuschel', SH), dict(iris='#4a2f1a', blush=.4), dict(art='jacke', c='#2fae96'), dict(c='#4a4560', art='stoff'), dict(c='#e8602a', sohle='#ffffff'), extra=[('schal', '#f08a2a')], gr=.88, saat=4)
def schw(): return Figur('suri', H1, ('zoepfe', SH), dict(iris='#4a2f1a', wimpern=True, blush=.5, gross=1.08), dict(art='jacke', c='#ee4f86'), dict(c='#6a4a9a', art='stoff'), dict(c='#fff2dc', sohle='#c8508a'), extra=[('schal', '#ffd24a')], gr=.80, saat=5)
def bruder(): return Figur('ken', H1, ('locken', '#4a2c1c'), dict(iris='#3a2a1a'), dict(art='hoodie', c='#7a4fd0'), dict(c='#2f3a52'), dict(c='#f0ece4', sohle='#3aa0d8'), gr=1.02, saat=6)
def papa(): return Figur('papaz', H1, ('kurz', '#2a2228'), dict(iris='#3a2a1a', braue='#2a2228'), dict(art='pulli', c='#b8382e', motiv='streifen', mc='#f6ead2'), dict(c='#4a5a6a'), dict(c='#5a3a24', art='leder', sohle='#2a1810', senkel='#c8a878'), extra=[('schnauzer', '#2a2228')], gr=1.06, saat=7)
def chef(): return Figur('chefz', '#f0c4a0', ('glatze', '#e8e4dc'), dict(iris='#3a6a9a', alt=True, braue='#dcd8d0'), dict(art='weste', c='#23306a', c2='#f6f0e0', aermel='lang', ca='#f6f0e0'), dict(c='#2a2a36', art='stoff', guertel='#c8962a'), dict(c='#1c1a20', art='leder', sohle='#0c0a10', senkel='#6a6470'), extra=[('schnauzer', '#eeebe4'), ('fliege', '#d8a02a'), 'kette'], gr=1.04, saat=8)
def schaffner(): return Figur('schaff', '#8a5636', ('kurz', '#17120f'), dict(iris='#3a2414'), dict(art='jacke', c='#28407a'), dict(c='#28304a', art='stoff'), dict(c='#1c1a20', art='leder', sohle='#0c0a10', senkel='#6a6470'), extra=[('kappe', '#28407a'), ('kopfhoerer', '#f0a02a')], saat=9)
def frau(): return Figur('frauz', '#f2c8a4', ('bob', '#a8481e'), dict(iris='#3a7a5a', wimpern=True), dict(art='pulli', c='#3a8ac8', motiv='stern', mc='#ffe8a0'), dict(c='#5a3a4a', art='stoff'), dict(c='#7a3a2a', sohle='#f0e0c8'), extra=[('schal', '#e8e0d0')], saat=10)
def mann(): return Figur('mannz', '#5a3a26', ('locken', '#17100e'), dict(iris='#3a2414'), dict(art='jacke', c='#d8a02a'), dict(c='#3a4a3a', art='stoff'), dict(c='#3a2a24', art='leder', sohle='#1a1210', senkel='#8a7a6a'), extra=[('brille', '#2a2a30')], saat=11)
def an(o, F, pos, rot=(0, 0, 0), s=1.0): o.parent = F.w if hasattr(F, 'w') else F; o.location = pos; o.rotation_euler = rot; o.scale = (s,) * 3
def frei(o, pos, rot=(0, 0, 0), s=1.0): o = getattr(o, 'w', o); o.parent = None; o.location = pos; o.rotation_euler = rot; o.scale = (s,) * 3
def blatt_(name, zeilen, b=1.5, h=1.9, eltern=None, **k): return Brief(name, papierbild(name, zeilen, **k), b, h, eltern).o
def koffer():
    k = punkt('koffer'); N = Netz('koffer'); l = tuch('#d8a24a', 'leder'); d = tuch('#6a3a20', 'leder'); N.k(l, 3.4, 1.1, 2.3, 0, 0, 0, .18, seg=5); [N.k(d, .28, 1.16, 2.36, v * .95, 0, 0, .05) for v in (-1, 1)]; [N.k(gold(), .36, .1, .3, v * .95, -.6, .35, .03) for v in (-1, 1)]; [N.k(d, .5, 1.16, .5, v * 1.5, 0, u * .95, .1) for v in (-1, 1) for u in (-1, 1)]; N.add(rohr([(-.5, 0, 1.1), (-.42, 0, 1.45), (.42, 0, 1.45), (.5, 0, 1.1)], .09, 10), d)
    for x, z, c in ((0, -.3, '#e8405a'), (.45, .5, '#3a9ad8'), (-.4, .6, '#4ab06a')): N.add(walze(.3, .03, 24), stoff('kleber' + c, c, rau=.5), (x, -.57, z), (PI / 2, 0, 0))
    N.fertig(k); return k
def montage():
    k = punkt('montage'); N = Netz('mstapel'); p = stoff('seitenm', '#f6eed8', '#e0d2b0', rau=.9, skala=6, streck=(.2, .2, 6), menge=.6); [N.k(p, 2.5, .34, 2.0, .05 * (-1) ** i, .38 * i, .0, .03, (0, .04 * (-1) ** i, 0)) for i in range(5)]; s = tuch('#c83a3a', 'glatt'); N.k(s, .14, 2.0, 2.1, -.85, .76, 0, .03); N.k(s, .14, 2.0, 2.1, .85, .76, 0, .03); N.fertig(k); tafelbild('mbild', 2.44, 1.94, bildstoff('mbild', papierbild('mbild' + SP_, [LD('MONDAY', 'MONTAG')], farbe='#fbf4e2', tinte='#2a3a7a', gr=215, br=1000, ho=800), .85), k, (.05, -.20, 0)); return k
def figuren(D, *n):
    F = dict(ich=ich, schw=schw, bruder=bruder, papa=papa, chef=chef, schaff=schaffner, frau=frau, mann=mann)
    for k in n: D[k] = F[k]()
def steig():
    bahnhof(True); D = dict(zug=Zug()); figuren(D, 'ich', 'schw', 'bruder', 'papa', 'chef', 'schaff', 'frau', 'mann'); D['schnee'], D['zieh'] = schneewolke(); D['robo'] = Robo(gr=.9); D['koffer'] = koffer(); D['mo'] = montage(); D['angst'] = Flausch('angst', '#9a5ae0', .78, 1100); D['kaefig'] = Kaefig(1.1, 2.5); D['schnarch'] = Flausch('schnarch', '#5a96e0', 1.55, 2400, .26, saat=2)
    zl = leuchte('zst', '#bfe4ff', 3.0); D['zz'] = [punkt('z%d' % i) for i in range(3)]; [schrift('Z', 1.3, zl, eltern=p, dicke=.12) for p in D['zz']]; nl = stoff('zahl', '#ffb21e', rau=.3, lack=.6, licht=.75); D['zahl'] = {}
    for n in ('10', '9', '8', '3', '2', '1'): p = punkt('zahl' + n); schrift(n, 4.2, nl, eltern=p, dicke=.22); D['zahl'][n] = p; D['n' + n] = p
    u, h, m = uhr(0, 0, 0, 1.75); D['uhr'] = u; D['uh'] = h; D['um'] = m; N = Netz('mast'); e = metall('#1c2a46'); N.add(walze(.16, 8, 16), e, (0, .2, -5.5)); N.add(walze(.45, .4, 20, r2=.25), e, (0, .2, -9.2)); N.fertig(u)
    N = Netz('laternen'); D['kette'] = punkt('kettew'); lichterkette([(-15, 3.2, 9.6), (-7.5, 3.2, 9.9), (0, 3.2, 9.6), (7.5, 3.2, 9.9), (15, 3.2, 9.6)], D['kette']); D['rak'] = [Rakete(c, 46, i) for i, c in enumerate(('#ffd04a', '#ff5a8a', '#5ad8ff', '#8aff9a'))]; D['lw'] = punkt('listenzug'); [listenwagen(8.9 * i, D['lw'], i) for i in range(4)]
    zl = LD(['EVERYTHING', 'YOU DID', '1 TOOK MY BIKE', '2 ATE MY CAKE', '3 BLAMED ME', '4 SOLD MY HAT', '5 LOCKED ME OUT', '6 SAID I SMELL', '7 ATE IT AGAIN', '8 HID MY SHOE', '9 ONLY ONE!', '10 AGAIN CAKE', '11 MY SOCKS', '12 MORE CAKE'], ['ALLES, WAS', 'DU GEMACHT HAST', '1 RAD GEKLAUT', '2 KUCHEN WEG', '3 MICH VERPETZT', '4 HUT VERKAUFT', '5 AUSGESPERRT', '6 "DU STINKST"', '7 KUCHEN WEG', '8 SCHUH WEG', '9 NUR EINER!', '10 WIEDER KUCHEN', '11 MEINE SOCKEN', '12 NOCH MEHR KUCHEN']); D['liste'] = L = punkt('liste'); st = bildstoff('listeb', papierbild('listeb' + SP_, zl, farbe='#fbf4e0', gr=LD(122, 104), br=1000, ho=2850), .85); W = [(0, -.9 * ein(q, .52, .8) * 1.0 - 5.0 * max(0, q - .62), -5.95 * min(q, .62)) for q in np.linspace(0, 1, 40)]; P = [(v * 1.0, y, z) for _, y, z in W for v in (-1, 1)]; me = bpy.data.meshes.new('listem'); me.from_pydata(P, [], [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(39)]); uv = me.uv_layers.new()
    for i, q in enumerate(me.polygons):
        for j, l in enumerate(q.loop_indices): a = me.loops[l].vertex_index; uv.data[l].uv = (a % 2, 1 - (a // 2) / 39)
    me.materials.append(st); o = bpy.data.objects.new('listem', me); bpy.context.scene.collection.objects.link(o); o.parent = L; N = Netz('lrolle'); rolle(N, 0, .05, .1, .24, 2.2); N.fertig(L)
    D['dinge'] = [D[k] for k in ('zug', 'ich', 'schw', 'bruder', 'papa', 'chef', 'schaff', 'frau', 'mann', 'robo', 'koffer', 'mo', 'angst', 'kaefig', 'schnarch', 'uhr', 'kette', 'lw', 'liste', 'n10', 'n9', 'n8', 'n3', 'n2', 'n1')] + D['zz'] + D['rak'] + D['schnee']; return D
def stube():
    himmel('tag', .9); sonne(3.6, '#ffe0b0', von=(-6, 9, 7)); zimmer(14, 13, 8.8, '#e8b45a', '#9a6434', False, -4.6); Netz('keller').k(stoff('keller', '#2a1a10', rau=1), 30, 30, .3, 0, 0, -.5, 0).fertig(); flaechenlicht((-1, -7, 7.8), (0, 3, 2), 6, 1250, '#fff0dc'); flaechenlicht((5.6, 0, 7.2), (0, 3, 2), 3, 280, '#ffd9a8'); sessel(-4.9, 4.4, .5, '#3a7a8a'); buecher(5.6, 5.6, 0, 6, 3); topf(6.2, 3.6, .8); N = Netz('tepp'); [N.add(walze(r, .06 + .01 * i, 48), tuch(c, 'strick'), (0, .2, .03)) for i, (r, c) in enumerate(((4.6, '#2f7a8a'), (4.0, '#f6e6c0'), (3.4, '#2f7a8a')))]; N.fertig()
    D = {}; figuren(D, 'ich', 'schw', 'bruder'); D['robo'] = Robo(gr=1.0); N = Netz('kal'); N.k(holz('#7a4022', 'x'), 5.2, .3, 5.6, 0, .05, 0, .1); N.k(gold(), 4.6, .36, .3, 0, 0, 2.45, .05); K = punkt('kal', None, (1.0, 6.2, 5.9)); K.scale = (.78,) * 3; N.fertig(K); D['kal'] = K; D['s'] = []
    for n, c in (('TUE', '#1f7a4a'), ('MON', '#8a8a92'), ('SUN', '#c8302a')): p = punkt('k' + n, K, (0, -.2 - .05 * len(D['s']), 2.3)); tafelbild('k' + n, 4.4, 4.6, bildstoff('kb' + n, papierbild('kb' + n + SP_, [LD(n, dict(TUE='DI', MON='MO', SUN='SO')[n])], farbe='#fdf8ec', tinte=c, gr=430, br=1000, ho=1040), .85), p, (0, 0, -2.3)); D['s'].append(p)
    f = Flausch('sp', '#4a3a6a', .42, 420, .30, beine=True); f.pose(0, 0, 0, auge=1, maul=.35); D['spinnen'] = [f.w]; R = _r.Random(8); bpy.context.view_layer.update(); D['spn'] = [((0, 0, 0), 0, 1, 0)]
    P = [(-4.9 + R.uniform(-1.3, 1.3), 3.6 + R.uniform(-.4, .9), 2.5) for _ in range(4)] + [(R.uniform(-6, 6), R.uniform(-1.2, 5.6), .42) for _ in range(20)] + [(R.uniform(-6, 6.2), 6.2, R.uniform(2.6, 7.6)) for _ in range(11)]
    for p in P: D['spinnen'].append(spinne(f)); D['spn'].append((p, R.uniform(-.6, .6), R.uniform(.75, 1.15), R.random() * 6))
    [D['spinnen'].append(spinne(f)) for _ in range(4)]; D['dinge'] = [D['ich'], D['schw'], D['bruder'], D['robo'], K] + D['spinnen']; return D
def morgen():
    bahnhof(False); D = dict(zug=Zug()); figuren(D, 'ich', 'schw', 'papa', 'schaff'); D['schnarch'] = Flausch('schnarch', '#5a96e0', 1.75, 2600, .26, saat=2); zl = leuchte('zst2', '#3a7ae0', 1.3); D['zz'] = [punkt('z%d' % i) for i in range(3)]; [schrift('Z', 1.5, zl, eltern=p, dicke=.14) for p in D['zz']]; D['kette'] = punkt('kettew'); lichterkette([(-15, 3.2, 9.6), (-7.5, 3.2, 9.9), (0, 3.2, 9.6), (7.5, 3.2, 9.9), (15, 3.2, 9.6)], D['kette']); D['dinge'] = [D[k] for k in ('zug', 'ich', 'schw', 'papa', 'schaff', 'schnarch', 'kette')] + D['zz']; return D
SW.ORTE.clear(); SW.ORTE.update(dict(steig=steig, stube=stube, morgen=morgen))
GT, PT = 6.75, 3.0  # Türen offen
def zg(D, x, T, g=1.0, p=0.0, zieht=1.0): D['zug'].pos(x, T, zieht); D['zug'].gtuer.location = (17 + GT * g, 0, 0); D['zug'].tuer.location = (PT * p, 0, 0); (D['zieh'](T - D['_von']) if 'zieh' in D else None)
def uhrzeit(D, m, pos, s=1.0): D['uhr'].location = pos; D['uhr'].scale = (s,) * 3; D['um'].rotation_euler = (0, TAU * m / 60, 0); D['uh'].rotation_euler = (0, TAU * (12 + m / 60 if m >= 0 else m / 60) / 12, 0)
def schnarchen(D, T, x, y, z, dreh=0.0, gr=1.0, k=1.0):
    a = .5 + .5 * math.sin(T * 3.2); D['schnarch'].pose(x, y, z, dreh, T, 0, .15 + .95 * a, atem=0, gr=gr); D['schnarch'].k.scale = (1 + .05 * a, 1 + .05 * a, 1 + .10 * a)
    for i, p in enumerate(D['zz']): u = (T * .55 + i / 3) % 1; p.location = (x + .9 * gr + 1.0 * u + .25 * math.sin(u * 9), y - 1.9 * gr - .8 * u, z + 1.0 * gr + 3.6 * u); p.scale = (max(.01, k * (.35 + .8 * u) * min(1, (1 - u) * 5)),) * 3; p.rotation_euler = (0, .3 * math.sin(u * 8 + i), 0)
rd = lambda T, a, b: a if int(T * 6) % 2 else b
KG = ('zug', 'schnee', 'kette')
@shot('steig', 0.0, *KG, 'ich', 'schw')
def s01(D, t, T):
    v = 5.0; x = v * t; zg(D, .25 + x, T, 0); steh(D['schw'], x - 1.3, 5.3, .15, T, 1, 'froh', (.2, -.4), kopf=(.10, 0, .08), aL=(.5, .1), aR=(2.75, .1 + .35 * math.sin(T * 12)), z=1.95); lauf(D['ich'], x + 1.35 - .1 * t, .2, .55, T + .09, 14, .9, 'schock', kopf=(-.10, .0, .08), blick=(-.5, .4), saat=1); fahrt(t, 2.6, ((x + 1.7, -10.4, 3.4), (x + .05, 2, 4.05)), ((x + .9, -9.4, 3.5), (x + .0, 2, 4.1)), 48, .04, 3, None, 1.8)
@shot('steig', 'S02', *KG, 'ich', 'schw', 'koffer', 'uhr', 'frau', 'mann')
def s02(D, t, T):
    q = 1 - (1 - klemm(t / 2.6)) ** 2; zg(D, -47 + 15.5 * q, T, 1, zieht=.4 + .6 * (1 - q)); uhrzeit(D, -9, (-4.6, 2.4, 8.8)); steh(D['ich'], -2.6, -2.2, 2.7, T, 1, 'froh', kopf=(-.2, 0, 0)); steh(D['schw'], -.2, -2.0, -2.9, T, 0, 'froh', kopf=(-.2, 0, 0)); frei(D['koffer'], (2.1, -2.0, 1.16), (0, 0, .3)); steh(D['frau'], 4.4, .4, -2.4, T, 2, 'staunt', kopf=(-.2, 0, 0)); steh(D['mann'], -6.0, .8, 2.2, T, 3, 'staunt', kopf=(-.2, 0, 0)); fahrt(t, 2.9, ((4.5, -24, 3.2), (0, 4, 5.4)), ((1.0, -20, 4.4), (.4, 4, 5.4)), 50, -.03, 4, None, 1)
@shot('steig', 'S03', *KG, 'uhr', 'frau', 'mo', 'kaefig', 'koffer')
def s03(D, t, T):
    zg(D, -17, T, 1); uhrzeit(D, -4 + 4 * ein(t, .1, .9), (-2.5, 1.2, 8.3)); D['mo'].scale = (.8,) * 3; frei(D['mo'], (-1.9, 6.6, 1.1), (0, 0, .3), .85); frei(D['kaefig'], (1.9, 7.2, .2), s=.9); frei(D['koffer'], (.4, 8.0, 1.4), (0, 0, .1), .9); q = ein(t, 1.1, 2.0); lauf(D['frau'], 3.6 - 1.7 * q, 1.0, 0 if q > .97 else -PI / 2 + PI / 2 * ein(q, .8, 1), T, 10, .5 * (q < .97), rd(T, 'froh_redet', 'froh'), arme=(1.3, 1.3)) if 0 else steh(D['frau'], 2.5, 1.4, -.25, T, 2, 'froh', kopf=(-.05, .1, 0), aL=(.2, .1), aR=(1.5 + .1 * math.sin(T * 8), .75)); w = Z('S03~one') - Z('S03'); fahrt(t, w + .4, ((-1.6, -7.2, 7.4), (-2.4, 1.2, 8.1)), ((-.4, -13.4, 4.2), (.0, 3, 4.4)), 48, .02, 2.8, None, .8)
@shot('steig', 'S04', *KG, 'mo', 'kaefig', 'koffer', 'schaff')
def s04(D, t, T):
    w = Z('S04~gone') - Z('S04'); k = klemm((t - w + .22) / .22); g = 1 - k * k; b = max(0, t - w); r = .22 * math.exp(-b * 6) * math.sin(b * 55) * (t > w); zg(D, -17 + r * .3, T, g); frei(D['mo'], (-1.9, 6.6, 1.1), (0, 0, .3), .85); frei(D['kaefig'], (1.9, 7.2, .2), s=.9); frei(D['koffer'], (.4, 8.0, 1.4), (0, 0, .1), .9); steh(D['schaff'], 2.6, 1.6, -.35 , T, 2, 'ernst', kopf=(0, .1, 0), aL=(.1, .1), aR=(1.6 - 1.2 * k, .9 - .7 * k)); fahrt(t, 1.6, ((-1.8, -11.6, 2.6 + r), (.3, 4, 3.9 + r)), ((-.6, -10.6, 3.2 + r), (.35, 4, 4.0 + r)), 50, -.03, 3, None, 1)
@shot('steig', 'S05', *KG, 'chef', 'mo')
def s05(D, t, T):
    zg(D, -17, T, 1); w = Z('S05~mondays') - Z('S05') + .28; k = klemm((t - w) / .42); steh(D['chef'], 0, .6, 0 + .0, T, 1, 'ernst' if t < w - .1 else 'froh', (0, .2), kopf=(-.05 - .1 * k, 0, 0), aL=(1.45 + 1.6 * ein(t, w - .25, w), -.05), aR=(1.45 + 1.6 * ein(t, w - .25, w), -.05)); a = ein(t, w - .25, w); q = k
    frei(D['mo'], (0, -1.75 + 1.3 * a + 6.3 * q, 2.75 + 2.6 * a + 1.6 * math.sin(PI * q) - 3.9 * q), (.8 * a + 5.4 * q, 0, .05), .95); fahrt(t, 1.8, ((1.6, -12.2, 2.6), (.1, 1, 3.5)), ((.2, -10.6, 3.2), (0, 2, 3.7)), 48, .03, 2.8, None, 1)
@shot('stube', 'S06', 'bruder', 'kal', 'ich')
def s06(D, t, T):
    a = Z('S06~straight') - Z('S06') - .05; b = Z('S06~tuesday') - Z('S06') - .12; tu, mo, su = D['s']
    for p, w, s in ((su, a, 1), (mo, a + .16, -1)): q = klemm((t - w) / .75); p.location = (s * 3.2 * q, (-.3 if p is su else -.25) - 4.5 * q, 2.3 + 1.6 * math.sin(PI * q) - 5.0 * q * q); p.rotation_euler = (-1.7 * q, s * 1.3 * q, s * .8 * q); p.scale = (1 if q < 1 else .001,) * 3
    j = .5 * abs(math.sin((t - b) * 8)) if t > b else 0; steh(D['bruder'], -.75, 3.4, .25, T, 1, 'staunt' if t < b else 'froh', kopf=(-.2, .3, 0), aL=(.4, 1.0) if t > b else (.1, .1), aR=(.4, 1.3) if t > b else (.1, .1), hoch=j); steh(D['ich'], 2.7, 3.2, -.25, T, 0, 'neutral' if t < b else 'froh', kopf=(-.2, -.2, 0), aL=(.1, .1) if t < b else (.4, 1.3), aR=(.1, .1) if t < b else (.4, .8), hoch=.5 * abs(math.cos((t - b) * 8)) if t > b else 0); fahrt(t, 2.7, ((1.0, -3.6, 5.6), (1.0, 6, 5.9)), ((.9, -8.6, 4.8), (1.0, 5, 4.75)), 46, .02, 3, None, .8)
@shot('steig', 'S07', *KG, 'bruder', 'kaefig', 'angst')
def s07(D, t, T):
    zg(D, -17, T, 1); w = Z('S07~fear') - Z('S07') - .1; q = ein(t, w + .55, w + 1.1); h = 1.55 * (1 - q) + .25 * q; steh(D['bruder'], -1.7 + .2 * q, 1.2 - .1 * q, .55 + 1.0 * q, T, 1, 'angst' if t < w + .5 else 'laecheln', kopf=(.1, .15, 0), aL=(1.35, -.35), aR=(1.35, .1)); X, Y = lerp(-.55, .8, q), lerp(-1.0, 5.2, q); zz = lerp(1.75, .22, q) + 1.6 * math.sin(PI * q); frei(D['kaefig'], (X, Y, zz), (0, 0, .03 * math.sin(T * 30))); D['angst'].pose(X, Y, zz + 1.05, .1, T, 1, .55 + .3 * math.sin(T * 22), (.5 * math.sin(T * 5), 0), zitter=.06); fahrt(t, 2.6, ((1.4, -10.4, 3.6), (-.5, 0, 3.1)), ((.4, -11.2, 3.4), (-.1, 2, 3.0)), 46, -.02, 2.8, None, .9)
@shot('stube', 'S08', 'bruder', 'spinnen')
def s08(D, t, T):
    hocke(D['bruder'], .1, 1.2, 0, .98, 'froh', kopf=(-.05, .2 * math.sin(T * 3), .1 * math.sin(T * 2)), aL=(.6, 1.0), aR=(.6, 1.0)); n = len(D['spn']); B = D['bruder']
    for i, o in enumerate(D['spinnen']):
        if i < n: p, d, g, f = D['spn'][i]; 
        if i == 0: p, d, g, f = (0, .9, 4.62), 0, .95, 1
        if i >= n: j = i - n; p, d, g, f = [((-1.75, .2, 2.35), .3, .9, 2), ((1.95, .2, 2.35), -.3, .9, 3), ((-.75, -1.9, 1.05), .2, .8, 4), ((.95, -1.8, 1.05), -.2, .8, 5)][j]
        o.location = (p[0], p[1], p[2] + .18 * abs(math.sin(T * 5 + f)) * plopp(t, .0, .3)); o.rotation_euler = (0, .12 * math.sin(T * 6 + f), d); s = g * max(.01, plopp(t + .35, .02 * (i % 12), .3)); o.scale = (s,) * 3
    fahrt(t, 1.4, ((.4, -7.6, 3.6), (.05, 1, 2.9)), ((.2, -11.8, 4.6), (.0, 1.5, 3.0)), 48, .02, 3, None, .8, wucht=3)
@shot('steig', 'S09', *KG, 'papa', 'schnarch', 'zz')
def s09(D, t, T): zg(D, -17, T, 1); w = .55; q = ein(t, .1, w); schnarchen(D, T, .9, 1.4 + 4.6 * q, 1.75 + .5 * math.sin(PI * q), 0); steh(D['papa'], -1.75, .2, .55 + .0 * q, T, 1, 'ernst' if t < w else 'laecheln', kopf=(.02, .15, 0), aL=(1.5 - 1.2 * ein(t, w, w + .3), -.2), aR=(1.5 - 1.2 * ein(t, w, w + .3), 0)); fahrt(t, 1.7, ((1.2, -12.6, 3.4), (.0, 2, 3.4)), ((.5, -11.4, 3.2), (.1, 2, 3.5)), 48, .02, 3, None, .9)
@shot('steig', 'S10', *KG, 'ich', 'bruder', 'frau', 'mann', 'schaff')
def s10(D, t, T):
    zg(D, -17, T, 0)
    for i, (k, x, y, d) in enumerate((('ich', -1.45, -1.8, .15), ('bruder', 1.55, -1.4, -.1), ('frau', -3.3, 1.6, .2), ('mann', .05, 1.9, 0), ('schaff', 3.4, 1.7, -.25))): c = abs(math.sin(T * 10 + i * .7)); steh(D[k], x, y, d, T, i, ('froh', 'froh', 'weint', 'froh', 'froh')[i], kopf=(-.05, 0, .06 * math.sin(T * 5 + i)), aL=(1.2, -.58 + .5 * c), aR=(1.2, -.58 + .5 * c), hoch=.12 * c * (i < 2))
    fahrt(t, 1.2, ((-.6, -16.4, 4.6), (0, 0, 3.4)), ((.2, -15.2, 4.6), (0, 0, 3.5)), 48, -.02, 3.2, None, 1)
@shot('steig', 'S11', *KG, 'ich', 'schw')
def s11(D, t, T):
    zg(D, -4.6, T, 0, 1); w = Z('S11~sister') - Z('S11') - .12; q = ein(t, w - .15, w + .12); steh(D['schw'], .35, 3.6 + 2.0 * q, .05, T, 1, 'neutral' if t < w else 'staunt', (-.4, 0), kopf=(0, -.15, 0), z=0 + .25 * q + .5 * math.sin(PI * q), aL=(.1 + 1.6 * math.sin(PI * q), .15), aR=(.1 + 1.6 * math.sin(PI * q), .15)); steh(D['ich'], -1.55, .9 + 1.0 * q, .75 + .1 * q, T, 0, 'schief' if t < w else 'froh', (.3, .2), kopf=(0, .2 - .5 * ein(t, w + .3, w + .6), 0), aL=(1.5 * (q if t < w + .4 else 1 - ein(t, w + .4, w + .7)), -.1), aR=(1.5 * (q if t < w + .4 else 1 - ein(t, w + .4, w + .7)), -.1)); fahrt(t, 1.9, ((1.6, -11.4, 3.2), (-.1, 2, 3.2)), ((.6, -9.8, 3.3), (-.2, 2, 3.4)), 48, .03, 2.8, None, 1)
@shot('stube', 'S12', 'ich', 'schw', 'robo')
def s12(D, t, T):
    w = Z('S12~broke') - Z('S12'); R = D['robo']; f = klemm(t / max(.15, w)); b = .5 * abs(math.sin((t - w) * 11)) * math.exp(-(t - w) * 5) if t > w else 0; z = 3.4 * (1 - f * f) + b; R.pose((.1, -2.2, z + .15), (.15, .5 * f + .8 * ein(t, w, w + .2), .1 + .5 * f), 0); zeig(R.an, t < w); zeig(R.aus, t >= w); zeig(R.pfl, False); g = max(0, t - w); R.L.location = (-.56 - 2.0 * min(g, .45) / .45, -.3 * min(g, .5), 1.1 + 1.8 * math.sin(PI * klemm(g / .45)) - .6 * klemm(g / .45)); R.L.rotation_euler = (-9 * min(g, .45), 0, 6 * min(g, .45))
    steh(D['schw'], 1.75, .3, -.4, T, 1, 'schock', (-.2, -.6), kopf=(.2, 0, 0), aL=(1.5, .1), aR=(1.5, .3)); steh(D['ich'], -1.75, .5, .4, T, 0, 'schock' if t < w + .45 else 'weint', (.2, -.6), kopf=(.2, 0, 0), aL=(2.6, .25), aR=(2.6, .25)); fahrt(t, 1.4, ((.4, -11.6, 3.6), (0, 0, 2.9)), ((.0, -10.4, 3.4), (0, 0, 2.4)), 48, -.03, 3, None, 1.4)
@shot('steig', 'S13', *KG, 'ich', 'schw', 'koffer')
def s13(D, t, T): zg(D, -4.6 + 3, T, 0, 1); x = -2.0 + 1.35 * t; lauf(D['ich'], x, -.6, .75, T, 11, .6, 'froh', kopf=(.05, -.1, 0), arme=(2.95, 2.95), saat=1); q = math.sin(T * 11); frei(D['koffer'], (x + .1 * q, -.6, 5.95 + .12 * abs(math.cos(T * 11))), (0, .09 * q, .55)); lauf(D['schw'], x + 2.5, .9, .8, T, 11, .5, 'laecheln', kopf=(0, -.3, 0), saat=1); fahrt(t, 1.7, ((-.4, -13.6, 2.8), (-.2, 0, 3.7)), ((1.8, -12.6, 3.0), (1.4, 0, 3.7)), 48, .03, 3, None, 1)
def zahl(D, n, t, pos, s=1.0): D['zahl'][n].location = pos; D['zahl'][n].scale = (max(.01, s * plopp(t, 0, .2)),) * 3; D['zahl'][n].rotation_euler = (0, .05 * math.sin(t * 20) * math.exp(-t * 6), 0)
@shot('steig', 'S14', *KG, 'n10', 'schaff')
def s14(D, t, T): zg(D, -37.5, T, 0); zahl(D, '10', t, (.2, 2.6, 7.9), .85); steh(D['schaff'], -.9, .6, .2, T, 1, 'ernst', kopf=(-.05, 0, 0), aR=(2.9, .15), aL=(.1, .1)); fahrt(t, .6, ((1.8, -11.6, 2.2), (.2, 2, 4.9)), ((1.2, -10.4, 2.4), (.2, 2, 5.0)), 50, .05, 3, None, 1.2)
@shot('steig', 'S15', *KG, 'n9', 'frau', 'mann', 'bruder')
def s15(D, t, T): zg(D, -17, T, 0); zahl(D, '9', t, (0, 2.6, 8.7), .85); [steh(D[k], x, y, d, T, i, 'froh', kopf=(-.15, 0, 0), aL=(2.8, .2), aR=(2.8, .2), hoch=.45 * abs(math.sin(T * 9 + i))) for i, (k, x, y, d) in enumerate((('frau', -2.0, .2, .2), ('mann', 2.0, .4, -.2), ('bruder', 0, -.4, 0)))]; fahrt(t, .6, ((-1.6, -13.8, 2.4), (0, 1, 5.3)), ((-1.2, -12.8, 2.4), (0, 1, 5.3)), 50, -.05, 3, None, 1.2)
@shot('steig', 'S16', *KG, 'n8', 'ich')
def s16(D, t, T): zg(D, -4.6, T, 0); zahl(D, '8', t, (1.4, 2.6, 7.2), .8); steh(D['ich'], -.9, -1.0, .15, T, 1, 'froh', kopf=(-.05, 0, .1), aL=(.2, .1), aR=(2.7, .1 + .35 * math.sin(T * 13))); fahrt(t, .6, ((.6, -10.6, 3.0), (.1, 1, 4.3)), ((.4, -9.6, 3.1), (.1, 1, 4.3)), 50, .04, 2.6, None, 1.2)
def fenster_(D, T, x=0): zg(D, 1.5 + x, T, 0)
@shot('steig', 'S17', *KG, 'schw')
def s17(D, t, T): fenster_(D, T); steh(D['schw'], .25, 5.5, 0, T, 1, 'laecheln', (0, -.3), kopf=(.05, 0, .1), aL=(.1, .1), aR=(2.7, .05 + .35 * math.sin(T * 9)), z=1.4); fahrt(t, 1.4, ((.9, -9.4, 4.4), (.1, 4, 4.5)), ((.6, -7.6, 4.8), (.2, 4, 4.8)), 46, .02, 2.6, None, .8)
@shot('steig', 'S18', *KG, 'ich')
def s18(D, t, T): zg(D, -17, T, 0); w = Z('S18~what') - Z('S18'); k = ein(t, w - .1, w + .15); steh(D['ich'], 0, -.4, .1, T, 1, 'froh' if t < w - .1 else 'neutral' if t < w + .5 else 'staunt', (.1 * k, .4 * k), kopf=(-.05 - .06 * k, 0, .1 * (1 - k)), aL=(.05, .1), aR=(2.7 * (1 - k) + .6 * k, .1 + .3 * math.sin(T * 9) * (1 - k))); fahrt(t, 2.1, ((.9, -8.6, 3.6), (.05, 0, 3.4)), ((.25, -5.4, 3.9), (.02, 0, 3.85)), 44, .02, 2.0, None, .8)
def halten(D, T, x, arm, y=0.0): D['robo'].pose((x, 3.35 + y, 3.15), (0, 0, .05), arm); D['robo'].w.scale = (.92,) * 3; D['robo'].L.location = (-.56, 0, 1.1); zeig(D['robo'].aus, False)
@shot('steig', 'S19', *KG, 'schw', 'robo')
def s19(D, t, T): fenster_(D, T); k = plopp(t, -.05, .35); steh(D['schw'], .15, 5.3, 0, T, 1, 'laecheln', (0, -.2), kopf=(.08, 0, .08), aL=(1.35, -.15), aR=(1.35, -.15), z=1.95); halten(D, T, .15, .3, .4); D['robo'].w.location.z = 1.2 + 1.25 * k; fahrt(t, .8, ((.5, -6.0, 4.4), (.15, 4, 4.6)), ((.3, -4.6, 4.5), (.15, 4, 4.6)), 46, -.02, 2.4, (.15, 3.4, 4.4), 1, wucht=3)
@shot('steig', 'S20', *KG, 'schw', 'robo')
def s20(D, t, T): fenster_(D, T); steh(D['schw'], .75, 5.5, 0, T, 1, 'traurig' if t < .5 else 'laecheln', (-.2, -.3), kopf=(.12, .1, .12), aL=(1.35, -.15), aR=(1.35, -.15), z=1.95); halten(D, T, -.25, 2.6 * ein(t, .3, .6) + .3 * math.sin(T * 11) * (t > .6), .2); D['robo'].w.location.z = 2.55; fahrt(t, 1.4, ((-.9, -3.0, 4.6), (-.1, 3.3, 4.35)), ((-.5, -4.2, 4.7), (.15, 3.6, 4.7)), 44, .02, 2.0, (.0, 3.2, 4.3), .7)
@shot('steig', 'S21', *KG, 'ich')
def s21(D, t, T): zg(D, -12 + 1.0 * t, T, 0); lauf(D['ich'], .2, .5 - 6.0 * t, .05, T, 15, .95, 'schock', kopf=(-.12, 0, 0), rumpf=.18, saat=2); fahrt(t, .9, ((.7, -11.8, 2.4), (.1, 0, 3.2)), ((.6, -13.4, 2.0), (.1, -3, 3.2)), 48, .05, 2.6, None, 2.4, weich=False)
@shot('steig', 'S22', *KG, 'ich', 'n3')
def s22(D, t, T): x = 7 * t; zg(D, 2 + 2.5 * t, T, 0); zahl(D, '3', t, (x + 1.0, 2.0, 7.6), .8); lauf(D['ich'], x, 0, 1.15, T, 15, .95, 'schock', kopf=(-.1, -.3, 0), rumpf=.18, saat=1); fahrt(t, .6, ((x + 2.0, -11.4, 2.6), (x + .4, 0, 4.5)), ((x + 1.8, -10.8, 2.6), (x + .5, 0, 4.5)), 50, .05, 3, None, 2)
@shot('steig', 'S23', *KG, 'n2', 'schaff')
def s23(D, t, T): zg(D, -34 + 2.6 * t, T, 0); zahl(D, '2', t, (-.2, 2.2, 6.6), .85); steh(D['schaff'], 2.4, .6, -.5, T, 1, 'froh_redet', kopf=(-.1, 0, 0), aL=(2.9, .2), aR=(.2, .1)); fahrt(t, .6, ((-2.8, -10.8, 1.6), (.4, 3, 4.2)), ((-2.4, -10.2, 1.6), (.5, 3, 4.2)), 52, -.06, 3, None, 2)
@shot('steig', 'S24', *KG, 'n1', 'ich', 'schw')
def s24(D, t, T): x = 4.2 * t; zg(D, -4.4 + x, T, 0, .75); zahl(D, '1', t, (x - 1.6, 2.4, 7.4), .85); steh(D['schw'], x + .3, 5.6, -.15, T, 1, 'staunt', (-.2, -.3), kopf=(.1, 0, 0), aL=(1.4, .2), aR=(1.4, .2), z=.25); lauf(D['ich'], x - 1.7, .6, 1.75, T, 15, .95, 'schock', kopf=(-.1, -.6, 0), arme=(1.7, 1.7), rumpf=.2, saat=1); fahrt(t, .6, ((x + 1.4, -11.2, 3.4), (x - .3, 2, 4.4)), ((x + 1.2, -10.4, 3.4), (x - .3, 2, 4.4)), 50, .04, 3, None, 2)
@shot('steig', 'S25', *KG, 'ich')
def s25(D, t, T):
    w = Z('S25~closed') - Z('S25') + .05; a = Z('S25~train') - Z('S25') - .3; k = klemm((t - w + .3) / .3); g = max(0, t - a); r = .15 * math.exp(-max(0, t - w) * 7) * math.sin(t * 60) * (t > w); zg(D, -4.6 + 1.0 * t + 24 * g * g, T, 0, 1 - k * k); steh(D['ich'], -1.6, 0, 2.2 - .9 * ein(t, a, a + .8), T, 1, 'schock' if t < a + .8 else 'traurig', kopf=(-.05, .0, 0), aL=(1.6 - 1.5 * ein(t, a + .3, a + .9), .1), aR=(1.6 - 1.5 * ein(t, a + .3, a + .9), .1)); fahrt(t, 2.6, ((.8, -11.0, 3.4 + r), (-.1, 2, 3.7 + r)), ((-.4, -13.6, 3.8 + r), (-.6, 2, 3.6 + r)), 50, .02, 3, None, 1)
WEG = lambda D, T: zg(D, 300, T, 0)
@shot('steig', 'S26', *KG, 'ich', 'schw')
def s26(D, t, T):
    WEG(D, T); w = Z('S26~tapped') - Z('S26'); k = ein(t, w - .35, w - .05); tp = max(0, math.sin((t - w) * 12)) * (t > w - .1); s = ein(t, w + .45, w + .7); steh(D['ich'], 0, -1.6, .05, T, 1, 'traurig' if t < w + .3 else 'staunt', (.0 - .9 * s, -.3 * (1 - s)), kopf=(.18 * (1 - s), -.25 * s, 0), aL=(.03, .05), aR=(.03, .05)); steh(D['schw'], -2.05, -.2, .75, T, 0, 'laecheln', kopf=(0, 0, .1), aL=(1.6 * k + .16 * tp, -.25), aR=(.1, .1), z=.0); fahrt(t, 1.7, ((.9, -10.4, 3.6), (-.5, 0, 3.4)), ((.1, -9.4, 3.7), (-.75, 0, 3.55)), 46, -.02, 2.4, None, .7)
def feuer(D, t, T):
    for i, (r, (x, z, a)) in enumerate(zip(D['rak'], ((-5.5, 15.5, 0), (5.2, 18, .35), (0, 21, .75), (-2, 14, 1.15)))): r.pose((T * 1.0 + a * 1.35) % 1.7 , (x, 33, z), 5.5)
@shot('steig', 'S27', *KG, 'ich', 'schw', 'robo', 'rak')
def s27(D, t, T): WEG(D, T); feuer(D, t, T); steh(D['schw'], 1.15, -.6, -.15, T, 1, 'froh', kopf=(-.08, -.1, .05), aL=(2.85, .2), aR=(2.85, .2), hoch=.3 * abs(math.sin(t * 9))); D['robo'].pose((1.15, -.75, 4.75 + .3 * abs(math.sin(t * 9))), (0, .05 * math.sin(T * 9), 0), 2.6 + .3 * math.sin(T * 12)); zeig(D['robo'].aus, False); D['robo'].w.scale = (.8,) * 3; steh(D['ich'], -1.45, -.4, .45, T, 0, 'schock', (.6, 0), kopf=(-.05, .2, 0), aL=(1.2, .8), aR=(1.2, .8)); fahrt(t, .9, ((-.6, -13.4, 2.6), (0, 0, 4.4)), ((-.2, -12.2, 2.6), (0, 0, 4.4)), 50, .04, 3, None, 1.2, wucht=3)
@shot('steig', 'S28', *KG, 'ich', 'schw', 'robo', 'rak')
def s28(D, t, T): WEG(D, T); feuer(D, t, T); n = Z('S28.ende') - Z('S28'); steh(D['ich'], -1.35, -.6, .5, T, 0, rd(T, 'redet', 'neutral') if t < n else 'neutral', (.6, -.1), kopf=(0, .15, .05), aL=(.4 + .5 * abs(math.sin(T * 3)), .45), aR=(.9, .3)); steh(D['schw'], 1.4, -.4, -.45, T, 1, 'laecheln' if t < 1.2 else 'schief', (-.5, .2), kopf=(-.05, -.1, .08), aL=(1.1, -.45), aR=(1.1, -.45)); D['robo'].pose((1.05, -1.25, 1.55), (0, 0, -.35), .3); D['robo'].w.scale = (.72,) * 3; zeig(D['robo'].aus, False); fahrt(t, 2.6, ((-1.2, -11.4, 3.2), (0, 0, 3.4)), ((.6, -10.4, 3.3), (.05, 0, 3.4)), 48, .02, 2.8, None, .8)
@shot('steig', 'S29', *KG, 'schw', 'rak')
def s29(D, t, T): WEG(D, T); feuer(D, t, T); w = Z('S29~she') - Z('S29'); steh(D['schw'], 0, -.4, -.1, T, 1, rd(T, 'froh_redet', 'schief') if t < w else 'schief', (-.3, .2), kopf=(.03, -.12, .12), aL=(.75, .75), aR=(.2, .1)); fahrt(t, 1.4, ((-.7, -8.0, 3.3), (0, 0, 3.1)), ((-.3, -6.0, 3.4), (0, 0, 3.4)), 44, -.03, 2.2, None, .8)
@shot('steig', 'S30', *KG, 'ich', 'schw', 'liste', 'rak')
def s30(D, t, T): WEG(D, T); feuer(D, t, T); k = ein(t, .0, .45); steh(D['schw'], 1.25, .3, -.1, T, 1, rd(T, 'froh_redet', 'froh') if t < 1.7 else 'schief', (-.3, 0), kopf=(-.02, -.1, .06), aL=(2.35, .05), aR=(2.35, .05)); D['liste'].location = (1.25, -1.35, 3.85); D['liste'].scale = (1.0, max(.02, k), max(.02, k)); D['liste'].rotation_euler = (0, .02 * math.sin(T * 5), 0); steh(D['ich'], -1.6, .2, .5, T, 0, 'staunt' if t < 1.0 else 'schock', (.7, -.4 + .5 * math.sin(t * 2)), kopf=(.15, .25, 0), aL=(.05, .05), aR=(.05, .05) if t < 1.0 else (2.7, .3)); fahrt(t, 2.2, ((.2, -12.6, 4.2), (.1, 0, 3.0)), ((.9, -10.2, 4.0), (.35, 0, 2.6)), 48, .02, 3, None, .7)
@shot('steig', 'S31', *KG, 'lw', 'ich', 'rak')
def s31(D, t, T): zg(D, 300, T, 0); feuer(D, t, T); D['lw'].location = (-31 + 13.0 * t, 0, 0); steh(D['ich'], 2.1, .6, -.6, T, 1, 'schock', (-.7 + .5 * math.sin(T * 5), .3), kopf=(-.05, -.35, 0), aL=(1.3, .9), aR=(1.3, .9)); fahrt(t, 1.7, ((1.6, -14.0, 3.6), (.0, 3, 4.0)), ((.4, -12.6, 3.8), (.0, 3, 4.0)), 50, .02, 3.2, None, 1)
@shot('morgen', 'S32', 'zug', 'kette', 'ich', 'schw')
def s32(D, t, T): q = 1 - (1 - klemm(t / 1.75)) ** 2; x = 24 - 41 * q; zg(D, x + 0, T, 0, zieht=-.6 * (1 - q) + .1); r = .1 * math.sin(T * 40) * ein(t, .8, 1.6); D['zug'].w.location.z = abs(r); steh(D['ich'], -1.4, -2.6, .3, T, 1, 'muede' if t < .8 else 'staunt', (.5, .3), kopf=(0, .4, 0)); steh(D['schw'], 1.3, -2.4, -.1, T, 0, 'muede' if t < .9 else 'staunt', (.5, .3), kopf=(0, .3, 0)); fahrt(t, 2.0, ((-1.6, -15.6, 3.2), (.2, 2, 4.2)), ((-.6, -14.0, 3.2), (.1, 2, 4.2)), 50, .03, 3.2, None, 1.2)
@shot('morgen', 'S33', 'zug', 'kette', 'schnarch', 'zz', 'papa', 'schaff')
def s33(D, t, T):
    w = Z('S33~want') - Z('S33') - .25; k = plopp(t, w, .3); a = .5 + .5 * math.sin(T * 3.2); zg(D, -17 + .07 * math.sin(T * 38) * a, T, k); D['zug'].w.location.z = .10 * a * abs(math.sin(T * 31)); schnarchen(D, T, .0, 6.7, 2.3, 0, 1.12, k); n = Z('S33~snoring') - Z('S33'); steh(D['schaff'], 3.0, .4, -.7, T, 1, 'ernst' if t < w + .5 else 'wut', (-.5, .2), kopf=(0, -.1, 0), aL=(.1, .1), aR=(.1, .1)); steh(D['papa'], -2.85, .3, .35, T, 2, 'neutral' if t < w + .3 else 'staunt' if t < n else 'schief', (.6 if t < n else 0, .1), kopf=(0, .3 * (t < n), .1 * (t >= n)), aL=(.05, .05), aR=(.05, .05) if t < n else (2.5, -.1)); fahrt(t, 3.2, ((1.0, -15.6, 3.8), (.1, 2, 3.8)), ((.2, -13.4, 3.9), (.05, 3, 3.9)), 50, -.02, 3.2, None, 1)
start(1.2)
