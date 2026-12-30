"""Held der Quatsch-Storys: Bo, erwachsen, sichtbar high. Eigene Figur: Bademantel mit Streifen, Keks-Shirt, hochgeschobene Schlafmaske, EIN Pantoffel, EINE Socke."""
import math, numpy as np
import held
from held import *
_r0, _a0, _b0 = held.rumpf_malen, held.arm_malen, held.bein_malen
def _streifen(B, q, b, c, z0=-1.02, z1=1.02):
    for x in np.arange(-b + .09, b, .19): B.linie(q, [(x, z0), (x, z1)], .035, c)
def rumpf_malen(k, H, saat):
    if k['art'] != 'robe': return _r0(k, H, saat)
    B = Blatt(1.98, .98, 1.98, saat); c = k['c']; c2 = k['c2']; he = mal(hx(c), 1.42); B.stoffart(c, 'tuch')
    for q, b in ((1, .49), (2, .99), (3, .49), (0, .99)): _streifen(B, q, b, he)
    B.flaeche(0, [(-.50, .99), (.50, .99), (.34, -.99), (-.34, -.99)], c2, 'tuch', .02, .10); B.flaeche(0, [(-.26, .99), (-.16, .84), (0, .78), (.16, .84), (.26, .99)], H, 'haut', .022, .04)
    kr = [(.25 * math.cos(t), .20 + .25 * math.sin(t)) for t in np.linspace(0, TAU, 34)[:-1]]; B.flaeche(0, kr[::-1], '#c98a44', 'tuch', .026, .06)  # der Keks auf dem Shirt
    [B.niete(0, x, z, .034, (74, 40, 24)) for x, z in ((-.12, .28), (.06, .33), (.13, .17), (-.04, .14), (-.14, .08), (.05, .03))]
    for v in (-1, 1): B.flaeche(0, [(v * .66, .99), (v * .40, .99), (v * .20, -.30), (v * .30, -.99), (v * .52, -.99), (v * .46, -.30)][::v], he, 'tuch', .026, .12)
    [B.falten(q, 5) for q in (1, 2, 3)]; B.ring(-.62, .20, he, 'tuch'); B.flaeche(0, [(.06, -.44), (.34, -.50), (.36, -.62), (.10, -.60)], he, 'tuch', .024, .06); B.flaeche(0, [(-.06, -.44), (-.30, -.42), (-.34, -.58), (-.08, -.60)], he, 'tuch', .024, .06); B.flaeche(0, [(.02, -.56), (.14, -.98), (.26, -.96), (.12, -.54)], he, 'tuch', .022, .06); B.flaeche(0, [(-.08, -.43), (.08, -.43), (.08, -.61), (-.08, -.61)], mal(hx(c), 1.2), 'tuch', .024, .04)
    B.dreck(.10); B.kanten(); return B
def arm_malen(k, H, saat, v):
    if k.get('arm') != 'robe': return _a0(k, H, saat, v)
    B = Blatt(.94, .94, 2.04, saat); c = k['c']; b = .47; he = mal(hx(c), 1.42); B.stoffart(H, 'haut')
    for q in range(4): B.flaeche(q, [(-b, 1.02), (-b, -.52), (b, -.52), (b, 1.02)], c, 'tuch', 0, .10); _streifen(B, q, b, he, -.50, 1.02); B.falten(q, 4, .8)
    B.ring(-.66, .30, he, 'tuch')
    for q in range(4): [B.pinsel(q, [(x, -1.0), (x + .01, -.93), (x, -.86)], .022, mal(hx(H), .45)) for x in (-.22, 0, .22)]
    B.dreck(.06); B.kanten(.034, .38); return B
def bein_malen(k, saat, v):
    if k['art'] != 'robe': return _b0(k, saat, v)
    B = Blatt(.96, .96, 2.0, saat); b = .48; B.stoffart(k['hose'], 'tuch'); d = mal(hx(k['hose']), .62)  # karierte Schlafanzughose
    for q in range(4): [B.linie(q, [(x, -1), (x, 1)], .05, d) for x in (-.30, 0, .30)]; [B.linie(q, [(-b, z), (b, z)], .05, d) for z in np.arange(-.9, 1, .30)]; B.falten(q, 4, .8)
    so = '#f2c23a' if v > 0 else k['haut']
    for q in range(4): B.flaeche(q, [(-b, -.60), (-b, -1), (b, -1), (b, -.60)], so, 'tuch' if v > 0 else 'haut', 0, .06); B.linie(q, [(-b, -.60), (b, -.60)], .04); v > 0 and B.linie(q, [(-b, -.76), (b, -.76)], .05, (214, 70, 60))
    B.dreck(.08); B.kanten(.034, .4); return B
held.rumpf_malen, held.arm_malen, held.bein_malen = rumpf_malen, arm_malen, bein_malen
def handflaechen(F, haut):
    """glatte Handfläche statt der gestauchten Finger-Striche an der Unterseite"""
    h = stoff('handflaeche' + haut, haut, klar(haut, .86), rau=.65, skala=4, menge=.4, beule=.2, bskala=18)
    for P in (F.armL, F.armR): N = Netz('handfl'); N.k(h, .90, .90, .10, 0, 0, -1.615, .04); N.fertig(P, winkel=60)
def bo(name='bo', gr=1.0):
    haut = '#e6b48e'; F = Held(name, haut, ('wild', '#c89a5a', '#8a6030'), dict(iris='#5f8f6a', braue='#7a5a2a', brauen=1.3, stoppel=1, gross=1.30, ringe=.55), dict(art='robe', v=1, haut=haut, c='#6a4a9a', c2='#efe6d2', arm='robe', hose='#4a8a86', stiefel='#f2c23a'), gr=gr, saat=11)
    for P, n in ((F.beinL, 'socke'), (F.beinR, 'latsch')):
        N = Netz(n)
        if n == 'latsch': t = stoff('pluesch', '#e86a8a', '#b03a5c', rau=1, skala=6, menge=.7, beule=1.4, bskala=26); N.k(t, 1.16, 1.50, .46, 0, -.24, -1.66, .20, seg=5); N.k(stoff('latschsohle', '#3a2a30', rau=.9), 1.18, 1.54, .12, 0, -.24, -1.90, .05)
        else: t = tuch('#f2c23a', 'glatt'); N.k(t, 1.04, .62, .44, 0, -.52, -1.68, .16, seg=5); N.k(tuch('#d6463c', 'glatt'), 1.06, .20, .30, 0, -.80, -1.72, .09, seg=4)
        N.fertig(P, winkel=60)
    handflaechen(F, haut)
    # hochgeschobene Schlafmaske mit aufgemalten wachen Augen
    N = Netz('maske'); m = stoff('maskenstoff', '#1f7a80', '#0f4a52', rau=.6, skala=5, menge=.5, beule=.3, bskala=30); [N.add(kugel(.36, .10, .20, 26), m, (v * .30, -.70, 1.10), (-.30, 0, 0)) for v in (-1, 1)]; N.k(m, .5, .12, .22, 0, -.70, 1.10, .05, (-.30, 0, 0))
    we = stoff('mweiss', '#f6f2e6', rau=.6); sw = stoff('mschwarz', '#17131a', rau=.5); [(N.add(kugel(.19, .04, .13, 20), we, (v * .30, -.785, 1.085), (-.30, 0, 0)), N.add(kugel(.075, .04, .085, 16), sw, (v * .30 + .02, -.815, 1.075), (-.30, 0, 0))) for v in (-1, 1)]
    N.add(rohr([(.72 * math.sin(q), -.70 * math.cos(q), 1.10) for q in np.linspace(.75, TAU - .75, 30)], .05, 8), sw); N.fertig(F.kopf, winkel=60); return F
def bekifft(F, T, x=0.0, y=0.0, dreh=0.0, au='high', blick=(0, 0), spaet=0.0, **k):
    """Grundhaltung: schwankt langsam, Kopf hängt schief, blinzelt in Zeitlupe (0,45 s)"""
    s = math.sin(T * 1.15); kopf = k.pop('kopf', (.02, 0, .06)); ru = k.pop('rumpf', (.03, 0, 0)); F.pose(x + .05 * s, y, 0, dreh, kopf=(kopf[0] + .035 * math.sin(T * 1.7), kopf[1], kopf[2] + .05 * math.sin(T * .9 + 1)), rumpf=(ru[0], ru[1], ru[2] + .035 * s), **k)
    b = (T + .6) % 3.1; F.gesichtsbild(au, blick, math.sin(math.pi * b / .45) if b < .45 else 0.0)
