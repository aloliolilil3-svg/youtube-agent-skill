"""Welt für „You Fell Asleep in a MUSEUM“ (574, Quatsch-Story): Museum (m) und Bos Zuhause bei Nacht (z). Dino-Skelett aus Einzelknochen, das zur Giraffe wird, Ritter, Mumie, Chefin, Oma."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..')
from filme.vulkanwelt import *; import held
from held import Blatt, mal, hx; import random as _r
ORTE.clear()
def knochenstoff(): return stoff('knochen', '#f0e4c8', '#c8b48a', rau=.75, skala=2.2, menge=.7, beule=.5, bskala=12)
def _zwischen(a, b, d=1.0): a, b = Vector(a), Vector(b); r = b - a; return Matrix.Translation(a) @ r.to_track_quat('Z', 'Y').to_matrix().to_4x4() @ Matrix.Diagonal((d, d, r.length, 1))
def _kurve(P, u):
    n = len(P) - 1; f = min(n - 1e-6, max(0, u * n)); i = int(f); t = f - i; g = lambda j: Vector(P[max(0, min(n, j))]); a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2)
    return .5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)
class Skelett:
    """form 0 = Dinosaurier, 1 = Giraffe (dieselben Knochen); fall = Sekunden seit dem Einsturz; bau 0..1 = Zusammensetzen zur Giraffe"""
    NW, NR = 18, 6
    def __init__(s, name='skel'):
        s.w = punkt(name); m = knochenstoff(); R = _r.Random(8); s.O = {}
        def neu(k, N, w=55): s.O[k] = N.fertig(s.w, winkel=w); return s.O[k]
        def kopie(k, o): c = o.copy(); bpy.context.scene.collection.objects.link(c); c.parent = s.w; s.O[k] = c
        N = Netz('wirbel'); N.k(m, .62, .50, .46, 0, 0, 0, .14, seg=3); N.k(m, .16, .30, .42, 0, .04, .36, .06); N.k(m, 1.0, .20, .16, 0, 0, .02, .06); neu('w0', N); [kopie(f'w{i}', s.O['w0']) for i in range(1, s.NW)]
        N = Netz('rippe'); [N.add(rohr([(v * (1.12 * math.sin(a)), .12 * a, -.95 + 1.05 * math.cos(a)) for a in np.linspace(.12, 2.55, 14)], [.12] * 9 + [.11, .10, .09, .08, .06], 8), m) for v in (-1, 1)]; neu('r0', N, 70); [kopie(f'r{i}', s.O['r0']) for i in range(1, s.NR)]
        N = Netz('langknochen'); N.add(walze(.15, .8, 14), m, (0, 0, .5)); [N.add(kugel(.22, .20, .10, 14), m, (x, 0, z)) for x in (-.12, .12) for z in (.09, .91)]; neu('ol', N, 70); [kopie(k, s.O['ol']) for k in ('or', 'ul', 'ur', 'al', 'ar')]
        N = Netz('fuss'); N.k(m, .62, .72, .36, 0, .05, 0, .14); [N.add(rohr([(x, -.2, .02), (x * 1.5, -.62, .02), (x * 1.7, -.90, -.10)], [.15, .13, .06], 10), m) for x in (-.22, 0, .22)]; neu('fl', N, 70); kopie('fr', s.O['fl'])
        N = Netz('schaedel'); N.k(m, 1.55, 1.25, 1.10, 0, .25, .30, .32, seg=5); N.k(m, 1.15, 1.35, .62, 0, -.78, .12, .22, seg=4); du = stoff('hoehle', '#2a2018', rau=1); [N.add(kugel(.34, .22, .36, 20), du, (v * .42, -.36, .50)) for v in (-1, 1)]; [N.add(kugel(.09, .05, .12, 12), du, (v * .20, -1.44, .22)) for v in (-1, 1)]; [N.k(m, .17, .15, .22, x, -1.38, -.25, .05) for x in (-.42, -.21, 0, .21, .42)]; [N.k(m, .15, .17, .20, v * .50, y, -.25, .05) for v in (-1, 1) for y in (-1.1, -.8, -.5)]; neu('k', N, 60)
        we = stoff('vweiss', '#fffaf0', rau=.12, lack=1); sw = stoff('vpup', '#1a0c12', rau=.08, lack=1); gl = leuchte('vglanz', '#ffffff', 2); s.pu = []; s.li = []
        for v in (-1, 1):
            P = punkt(f'sk_a{v}', s.O['k'], (v * .42, -.52, .52)); N = Netz('auge'); N.add(kugel(.29, .16, .31, 24), we); N.fertig(P); Q = punkt(f'sk_p{v}', P, (0, -.13, 0)); N = Netz('pup'); N.add(kugel(.15, .06, .18, 20), sw); N.add(kugel(.05, .03, .06, 12), gl, (-.05, -.05, .07)); N.fertig(Q); s.pu.append(Q); L = punkt(f'sk_l{v}', P); N = Netz('lid'); N.add(kugel(.33, .19, .22, 20), m, (0, 0, .16)); N.fertig(L, winkel=70); s.li.append(L)
        N = Netz('kiefer'); N.k(m, 1.05, 1.75, .28, 0, -.80, 0, .13, seg=4); [N.k(m, .16, .14, .20, x, -1.55, .20, .05) for x in (-.32, -.11, .11, .32)]; s.kie = punkt('sk_kiefer', s.O['k'], (0, .30, -.42)); N.fertig(s.kie, winkel=60)
        ta = stoff('klebeband', '#e8c84a', rau=.4); s.band = punkt('klebeband', s.w); N = Netz('band'); [N.k(ta, .85, .80, .16, 0, y, z, .05) for y, z in ((-1.72, 7.6), (-1.95, 9.6), (-2.05, 11.6))]; [N.k(ta, .62, .60, .15, v * .72, y, z, .05) for v in (-1, 1) for y, z in ((-1.25, 2.6), (1.45, 2.2))]; N.fertig(s.band)
        s.keys = list(s.O); s.rnd = {k: [R.uniform(-1, 1) for _ in range(7)] for k in s.keys}
    def lage(s, form, tief=0.0, kopf=(0, 0, 0), T=0.0):
        M = {}; a = .06 * math.sin(T * 1.3)
        if form == 0: P = [(0, 6.6, 1.3), (0, 3.7, 3.1), (0, 1.2, 4.5), (0, -1.3, 5.2), (0, lerp(-2.7, -3.2, tief), lerp(6.6, 5.8, tief)), (a, lerp(-3.4, -5.0, tief), lerp(8.0, 5.3, tief))]; gr = lambda u: .45 + .75 * math.sin(PI * min(1, u * 1.05)) ** .8; ri = (.50, .66)
        else: P = [(0, 2.7, 3.4), (0, 1.7, 5.0), (0, -1.0, 5.4), (0, -1.7, 7.4), (0, -2.0, 10.4), (a * 2, lerp(-2.1, -4.0, tief), lerp(13.4, 11.4, tief))]; gr = lambda u: .75; ri = (.20, .40)
        for i in range(s.NW): u = i / (s.NW - .4); p = _kurve(P, u); q = _kurve(P, min(1, u + .03)); r = (q - p); g = gr(u); L = max(.7, r.length / .03 / s.NW * .95); M[f'w{i}'] = Matrix.Translation(p) @ r.to_track_quat('Y', 'Z').to_matrix().to_4x4() @ Matrix.Diagonal((g, max(g, L / .50 * 1.0) if form else g * 1.15, g, 1)); 
        for i in range(s.NR): u = lerp(*ri, i / (s.NR - 1)); p = _kurve(P, u); g = (1.0 - .18 * abs(i - 2)) * (1.0 if form == 0 else .85); M[f'r{i}'] = Matrix.Translation(p) @ Matrix.Diagonal((g, g, g * 1.15, 1))
        e = _kurve(P, 1.0); M['k'] = Matrix.Translation(e + Vector((0, -.25, .10))) @ Euler((kopf[0] + (.25 * tief if form == 0 else 0), kopf[2], kopf[1])).to_matrix().to_4x4() @ Matrix.Scale(1.15 if form == 0 else 1.0, 4)
        for v, x in (('l', 1), ('r', -1)):
            if form == 0: M['o' + v] = _zwischen((x * .95, 1.4, 4.3), (x * 1.15, .2, 2.4), 1.5); M['u' + v] = _zwischen((x * 1.15, .2, 2.4), (x * 1.10, 1.1, .5), 1.25); M['f' + v] = Matrix.Translation((x * 1.10, .8, .24)) @ Matrix.Scale(1.25, 4); M['a' + v] = _zwischen((x * .85, -1.7, 4.7), (x * 1.0, -2.6, 4.1), .8)
            else: M['o' + v] = _zwischen((x * .72, -1.2, 5.2), (x * .72, -1.3, .05), 1.1); M['u' + v] = _zwischen((x * .72, 1.5, 4.9), (x * .72, 1.4, .05), 1.1); H = M['k']; M['f' + v] = H @ Matrix.Translation((x * .95, .35, .72)) @ Euler((0, x * -.5, x * 1.4)).to_matrix().to_4x4() @ Matrix.Scale(.62, 4); M['a' + v] = H @ _zwischen((x * .32, .25, .80), (x * .40, .30, 1.55), .75)
        return M
    def pose(s, x=0, y=0, z=0, dreh=0.0, T=0.0, form=0, tief=0.0, kopf=(0, 0, 0), kiefer=0.0, blick=(0, 0), lid=0.0, fall=None, bau=None, zitter=0.0, gr=1.0):
        s.w.location = (x, y, z); s.w.rotation_euler = (0, 0, dreh); s.w.scale = (gr,) * 3; A = s.lage(form, tief, kopf, T); B = s.lage(1, 0, kopf, T) if bau is not None else None
        for n, k in enumerate(s.keys):
            M = A[k]; r = s.rnd[k]
            if zitter: M = Matrix.Translation((zitter * .10 * math.sin(T * 47 + n), 0, zitter * .08 * math.sin(T * 53 + 2 * n))) @ M
            if fall is not None or bau is not None:
                t0 = .12 + .05 * abs(r[0]) * 5 * (1 - min(1, M.translation.z / 8)); t = max(0, (9.0 if bau is not None else fall) - t0); p = M.translation; bo = .30; ts = math.sqrt(max(.01, 2 * (p.z - bo) / 24)); tt = min(t, ts); nach = max(0, t - ts); h = bo + max(0, p.z - bo - 12 * tt * tt) + (.9 * abs(r[5]) * math.exp(-5 * nach) * abs(math.sin(nach * 9)) if nach else 0); g = ein(nach, 0, .5) * .25
                _, qu, sc = M.decompose(); o = Vector((p.x + r[1] * (2.2 * tt + 1.4 * g), p.y + r[2] * (1.6 * tt + 1.2 * g) - .4 * tt, h)); q2 = Euler((r[3] * 5 * tt, r[4] * 5 * tt, r[6] * 4 * tt)).to_quaternion() @ qu; M = Matrix.LocRotScale(o, q2, sc)
            if bau is not None:
                w = ein(bau, .02 + .72 * (n * 7 % len(s.keys)) / len(s.keys), .20 + .72 * (n * 7 % len(s.keys)) / len(s.keys)); l0, q0, c0 = M.decompose(); l1, q1, c1 = B[k].decompose(); o = l0.lerp(l1, w); o.z += 1.6 * math.sin(PI * w); M = Matrix.LocRotScale(o, q0.slerp(q1, w), c0.lerp(c1, w))
            s.O[k].matrix_local = M
        s.kie.rotation_euler = (.55 * kiefer, 0, 0); b = (T * .8 + 1.1) % 3.7; li = max(lid, math.sin(PI * b / .16) if b < .16 else 0)
        for Q, L in zip(s.pu, s.li): Q.location = (blick[0] * .09, -.13, blick[1] * .10); L.rotation_euler = (.9 * li, 0, 0); L.location = (0, -.03 - .03 * li, .24 - .30 * li); L.scale = (1, 1, .20 + 1.05 * li)
        s.band.scale = (1, 1, 1) if form == 1 or (bau or 0) > .97 else (.001,) * 3
# Mumie: Rumpf, Arme, Beine rundum bandagiert (Ergänzung wie in quatsch.py)
_r1, _b1 = held.rumpf_malen, held.bein_malen
def _binden(B, c):
    B.stoffart(c, 'binde'); h = B.h / 2
    for q in range(4):
        b = B.B[q] / 2
        for i, z in enumerate(np.arange(-h, h + .1, .17)): d = .06 * (1 if i % 2 else -1); B.linie(q, [(-b, z + d), (b, z - d)], .030, mal(hx(c), .52)); B.linie(q, [(-b, z + d + .035), (b, z - d + .035)], .022, mal(hx(c), 1.18))
    B.dreck(.22); B.kanten(.03, .3); return B
def rumpf_malen(k, H, saat): return _binden(Blatt(1.98, .98, 1.98, saat), k['c']) if k['art'] == 'mumie' else _r1(k, H, saat)
def bein_malen(k, saat, v): return _binden(Blatt(.96, .96, 2.0, saat), k['c']) if k['art'] == 'mumie' else _b1(k, saat, v)
held.rumpf_malen, held.bein_malen = rumpf_malen, bein_malen
def mumie():
    F = Held('mumie', '#b89a72', ('glatze', '#8a7a5a', None), dict(iris='#4aa88a', ringe=1, gross=1.15), dict(art='mumie', v=1, c='#d8caa4', c2='#d8caa4', arm='binde', hose='#d8caa4', stiefel='#d8caa4'), gr=1.0, saat=51); N = Netz('kopfbinde'); t = stoff('binde3', '#d8caa4', '#a8966c', rau=1, skala=5, menge=.7, beule=1, bskala=22)
    [N.k(t, 1.34 + .02 * (i % 2), 1.30, .17, 0, 0, z, .06, (0, w, 0)) for i, (z, w) in enumerate(((.05, .05), (.20, -.06), (.92, .06), (1.06, -.05), (1.20, .04)))]; N.add(rohr([(.66, .2, 1.0), (.86, .3, .7), (.84, .34, .2)], [.07, .06, .05], 8), t); N.fertig(F.kopf, winkel=60); return F
def ritter(): return Held('ritterm', '#d8a27c', ('kurz', '#5a3a20', None), dict(iris='#4a6ab0', brauen=1.3), dict(art='general', v=1, c='#8a929e', wappen='#d0a040', arm='platten', knie='platte', metall='#c8ccd4', hose='#5a6270', extra=['helm', 'schulter']), gr=1.04, saat=52)
def chefin(): return figur('chefin', '#e2ae86', ('bob', '#6a2a2a', None), dict(iris='#4a6a4a', wimpern=1, brauen=1.2), '#243a6a', '#f4efe0', '#1a2440', 1.02, 53, ['kragen'])
def oma():
    F = figur('oma', '#f0cdb0', ('bob', '#e8e4e0', None), dict(iris='#5a8ab0', wimpern=1), '#c86a9a', '#fff4e4', '#7a5a8a', .90, 54); N = Netz('brille'); g = gold(); [N.add(rohr([(v * .30 + .21 * math.cos(a), -.70, .60 + .19 * math.sin(a)) for a in np.linspace(0, TAU, 22)[:-1]], .028, 6, False), g) for v in (-1, 1)]; N.k(g, .20, .03, .04, 0, -.70, .62, .01); N.fertig(F.kopf, winkel=60); return F
def handy(eltern, p, rot=(0, 0, 0), gr=1.0): P = punkt('handy', eltern, p); P.rotation_euler = rot; P.scale = (gr,) * 3; N = Netz('handy'); N.k(lack_('#20242c'), .46, .08, .86, 0, 0, 0, .05); N.k(leuchte('schirm', '#9ad8ff', 1.6), .38, .03, .74, 0, .045, 0, .02); N.add(kugel(.05, .03, .05, 10), leuchte('linse', '#ffffff', 2), (.12, -.05, .30)); N.fertig(P); return P
def brot():
    P = punkt('brot'); N = Netz('brot'); b = stoff('toast', '#e8c48a', '#c08a4a', rau=.95, skala=5, menge=.6, beule=.6, bskala=30); D3 = [(-.55, -.32), (.55, -.32), (0, .48)]; N.add(prisma(D3, .13), b, (0, .13, 0)); N.add(prisma(D3, .13), b, (0, -.13, 0)); N.add(prisma([(x * 1.10, z * 1.10) for x, z in D3], .05), stoff('salat', '#6ac040', rau=.6, beule=1, bskala=20), (0, .03, 0)); N.add(prisma([(x * 1.03, z * 1.03) for x, z in D3], .06), lack_('#e8483a'), (0, -.04, 0)); N.fertig(P, winkel=50); return P
def bild_(N, x, z, b, h, y, i):
    R = _r.Random(i); F = ('#e07a5a', '#5aa0c8', '#e8c060', '#8ac07a', '#c87ab0', '#f4efe0', '#3a4a7a'); N.k(gold(), b + .7, .35, h + .7, x, y, z, .12); N.k(lack_(F[i % 7], .6), b, .1 if y > 0 else .9, h, x, y - .16 if y > 0 else y, z, .02)
    for j in range(4): N.add(kugel(R.uniform(.3, .7), .06 if y > 0 else .60, R.uniform(.3, .7), 18), lack_(F[(i + j + 1) % 7], .6), (x + R.uniform(-.3, .3) * b, y - .24 if y > 0 else y, z + R.uniform(-.3, .3) * h))
def absperrung(r=2.9, tiefe=2.6):
    P = punkt('seil'); N = Netz('seil'); g = gold(); ro = tuchst('#c0203a'); E = [(-r, tiefe), (-r, -tiefe), (r, -tiefe), (r, tiefe)]; [(N.add(walze(.42, .14, 24), g, (x, y, .07)), N.add(walze(.09, 2.3, 14), g, (x, y, 1.2)), N.add(kugel(.17, .17, .17, 16), g, (x, y, 2.42))) for x, y in E]
    [N.add(rohr([(lerp(a[0], b[0], u), lerp(a[1], b[1], u), 2.15 - .75 * math.sin(PI * u)) for u in np.linspace(0, 1, 18)], .13, 10), ro) for a, b in zip(E, E[1:])]; N.fertig(P, winkel=60); return P
def tafel_():
    P = punkt('hinweis'); N = Netz('hinweis'); N.add(walze(.08, 1.7, 12), gold(), (0, .1, .85)); N.k(holz('#6a3a20'), 3.1, .16, 2.5, 0, .06, 2.7, .08); N.k(lack_('#f8f0dc', .7), 2.8, .1, 2.2, 0, -.04, 2.7, .04); N.fertig(P, winkel=50); m = stoff('hinw', '#2a1c18', rau=.6); rt = stoff('hinwr', '#c0202a', rau=.6, licht=.15)
    [schrift(a, g, q, (0, -.11, z), (PI / 2, 0, 0), .02, font='fett', eltern=P) for a, g, z, q in (('MAN', .62, 3.12, m), ('VERY OLD', .40, 2.60, m), ('DO NOT FEED', .34, 1.90, rt))]; return P
# ------------------------------------------------ Ort m: Museum
def museum():
    D = hell('innen', 3.4, 4.2, 2.0); N = Netz('saal'); wa = putz('#b8485a'); ma = stoff('marmor', '#f2ece2', '#cfc4b4', rau=.35, skala=1.4, menge=.6, lack=.4); du = stoff('marmor2', '#5a7a86', '#46626c', rau=.35, skala=1.4, menge=.6, lack=.4)
    V = Netz('vorwand'); V.k(wa, 44, 1, 30, 0, -25, 15, .02); V.k(ma, 44, .4, 1.6, 0, -24.4, .8, .06); V.fertig().visible_shadow = False  # Wand hinter der Kamera darf die Sonne nicht abfangen
    [N.k(ma if (i + j) % 2 else du, 2.98, 2.98, .2, -19.5 + 3 * i, -25 + 3 * j, -.1, .02) for i in range(14) for j in range(15)]; N.k(wa, 44, 1, 46, 0, 17, 23, .02); [bild_(N, x, z, b, h, -24.5, 9 + i) for i, (x, z, b, h) in enumerate(((-9, 8.6, 4, 4.4), (0, 9.4, 5, 4), (9, 8.6, 4, 4.4)))]; N.k(ma, 44, .4, 1.6, 0, 16.4, .8, .06); N.k(ma, 44, .5, .5, 0, 16.4, 13.4, .06); [(N.add(walze(.95, 13, 28), ma, (x, 15.2, 6.9)), N.k(ma, 2.6, 2.4, .8, x, 15.2, .4, .10), N.k(ma, 2.6, 2.4, .8, x, 15.2, 13.0, .10)) for x in (-15, -7.5, 7.5, 15)]; [bild_(N, x, z, b, h, 16.3, i) for i, (x, z, b, h) in enumerate(((-11.2, 6.6, 3.0, 3.8), (-3.6, 7.6, 3.6, 2.8), (3.4, 6.8, 2.6, 3.6), (11.2, 7.0, 3.2, 3.2), (-3.4, 3.6, 2.2, 2.0)))]; N.fertig(winkel=55); seiten(wa, 20, 50, 46)
    P = punkt('podest'); N = Netz('podest'); N.k(ma, 4.4, 3.8, .8, 0, 0, .4, .10); ho = holz('#8a4a26'); N.k(ho, 1.9, 1.10, .2, 0, .45, 2.0, .06); N.k(ho, 1.9, .2, 2.3, 0, .95, 3.0, .08); [N.k(ho, .2, .2, 1.2, x, y, 1.4, .03) for x in (-.8, .8) for y in (0, .85)]; N.fertig(P, winkel=55); D['podest'] = P; D['seil'] = absperrung(); D['tafel'] = tafel_(); D['tafel'].location = (3.0, -3.4, 0)
    D.update(bo=bo(), dino=Skelett(), oma=oma(), ritter=ritter(), mumie=mumie(), chefin=chefin(), brot=brot()); D['handy'] = handy(None, (0, 0, -9)); D['brot2'] = brot(); D['dampf'] = Wolke(12); G = [gast(i) for i in range(4)]; D['leute'] = punkt('leute'); Q = [(-9.6 + 2.1 * i + (.9 if j % 2 else 0), -7.6 - 2.6 * j, PI + .10 * (i - 4.5) * -.5) for j in range(4) for i in range(10)]
    for i, F in enumerate(G): F.pose(0, 0, aL=(1.75, .0), aR=(1.75, .0), aLd=-.45, aRd=.45); F.gesichtsbild(('laecheln', 'schock', 'neutral', 'laecheln')[i], (0, .1)); handy(F.rumpf, (0, -1.75, 2.35), (0, 0, 0)); schar(F, Q[i::4], D['leute'], i + 3); weg(F)
    s = leuchte('blitz1', '#ffffff', 9); D['blitze'] = punkt('blitze'); D['bl'] = []; R = _r.Random(3)
    for i in range(16): N = Netz('bz'); st = [((.55 if k % 2 == 0 else .12) * math.cos(TAU * k / 8), (.55 if k % 2 == 0 else .12) * math.sin(TAU * k / 8)) for k in range(8)]; N.add(prisma(st, .02), s); o = N.fertig(D['blitze'], gewicht=False); x, y, _ = Q[R.randrange(len(Q))]; o.location = (x, y + 1.9, 4.5); D['bl'].append((o, R.random()))
    A = punkt('orden'); N = Netz('orden'); g = gold(); N.add(walze(.34, .10, 26), g, (0, -.05, -.2), (PI / 2, 0, 0)); [N.k(tuchst(c), .17, .06, .55, x, 0, .30, .02) for x, c in ((-.10, '#e04a3a'), (.10, '#3a7ad0'))]; N.fertig(A, winkel=60); D['orden'] = A; H = punkt('muetze'); N = Netz('muetze'); b = lack_('#2a4a9a', .7); N.add(dreh([(0, .62), (.62, .60), (.98, .48), (.88, .22), (.74, .0), (0, 0)], 32), b); N.add(prisma([(.80 * math.cos(a), .52 * math.sin(a)) for a in np.linspace(PI, TAU, 14)], .06), lack_('#14161c'), (0, -.52, .03), (PI / 2 + .25, 0, 0)); N.k(g, .34, .08, .26, 0, -.80, .30, .04); N.fertig(H, winkel=60); D['muetze'] = H
    D['rahmen'] = punkt('rahmen'); N = Netz('rahmen'); [N.k(gold(), a, .3, b, x, 0, z, .10) for a, b, x, z in ((5.0, .5, 0, 7.6), (5.0, .5, 0, 1.6), (.5, 6.4, -2.4, 4.6), (.5, 6.4, 2.4, 4.6))]; N.fertig(D['rahmen'], winkel=55); schild('EMPLOYEE', (0, -.1, 9.75), gr=.72, ca='#2a4a9a', eltern=D['rahmen']); schild('OF THE MONTH', (0, -.1, 8.45), gr=.52, ca='#2a4a9a', eltern=D['rahmen'])
    return ende(D, ('bo', 'dino', 'oma', 'ritter', 'mumie', 'chefin', 'brot', 'brot2', 'handy', 'leute', 'blitze', 'podest', 'seil', 'tafel', 'orden', 'muetze', 'rahmen', 'dampf'))
def blitzen(D, t):
    for o, f in D['bl']: u = ((t * .8 + f) % 1.0) / .16; q = math.sin(PI * u) if u < 1 else 0; o.scale = (max(.001, q),) * 3; o.rotation_euler = (PI / 2, f * 3, 0)
# ------------------------------------------------ Ort z: Bos Zuhause, Nacht
def zuhause():
    D = hell('innen', 2.2, 2.3, 1.6); D['sonne'].data.color = (.75, .82, 1.0); wa = putz('#5a7ab0'); dielen(-11, 11, -14, 10, '#a86a3a', .8); N = Netz('zimmer'); N.k(wa, 24, 1, 24, 0, 9.5, 12, .02); N.k(holz('#f2e8d4'), 24, .3, .9, 0, 8.9, .45, .05); seiten(wa, 11, 26, 24); N.add(walze(4.6, .08, 40), tuchst('#e8a03a'), (0, 1, .02)); N.add(walze(3.4, .09, 40), tuchst('#f2e0b0'), (0, 1, .03)); N.k(lack_('#f2e8d4'), 7.4, .3, 9.4, 5.2, 8.9, 6.6, .06); N.k(leuchte('nachtf', '#24386a', .8), 6.6, .2, 8.6, 5.2, 8.72, 6.6, .02); N.add(walze(.12, 10.5, 12), gold(), (5.2, 8.0, 11.9), (0, PI / 2, 0)); N.add(kugel(.75, .1, .75, 24), leuchte('nmond', '#fff2c0', 2.2), (3.4, 8.60, 9.0)); N.fertig(winkel=50)
    vo = tuchst('#c8503a'); D['vorL'] = punkt('vorL'); D['vorR'] = punkt('vorR')
    for k in ('vorL', 'vorR'): N = Netz(k); [N.add(walze(.46, 10.6, 14), vo, (.62 * i - 1.55, .22 * (i % 2), 6.4)) for i in range(6)]; N.fertig(D[k], winkel=70)
    D['sofa'] = sofa('#3a9a86'); D['sofa'].location = (-1.6, 3.4, 0); D['lampe'] = punkt('lampe'); N = Netz('lampe'); N.add(walze(.5, .12, 24), gold(), (0, 0, .06)); N.add(walze(.07, 5, 10), gold(), (0, 0, 2.5)); N.add(dreh([(.95, 0), (.60, 1.2), (.57, 1.2), (.92, 0)], 30), leuchte('schirml', '#ffd890', 2.2), (0, 0, 4.7)); N.fertig(D['lampe'], winkel=60); D['lampe'].location = (-6.6, 4.4, 0); D['ll'] = birne((-6.6, 3.6, 5.0), 420, '#ffcf8a', .8)
    D.update(bo=bo(), dino=Skelett()); D['seil'] = absperrung(3.9, 2.5); D['seil'].location = (-1.6, 2.4, 0); return ende(D, ('bo', 'dino', 'sofa', 'seil', 'vorL', 'vorR', 'lampe'))
ORTE.update(m=museum, z=zuhause)
