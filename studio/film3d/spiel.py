"""Schauspiel-Hilfen: gehen, atmen, blinzeln, reden, ducken, sichtbar machen, weiche Übergänge."""
from kern import *
BODEN = [None]  # Gelände (mit hoehe(x, y)): die Kamera bleibt immer darüber
def zeig(o, an=True):
    for q in ([o] + list(o.children_recursive)): q.hide_render = not bool(an)
def nur(alle, *an):
    """Von allen Dingen nur diese zeigen (Figur, Objekt oder leerer Punkt)"""
    k = lambda x: getattr(x, 'w', x)
    for x in alle: zeig(k(x), False)
    for x in an: zeig(k(x), True)
    da = {k(x) for x in an}
    for x in alle:
        if k(x) not in da and k(x).parent is not None: zeig(k(x), False)
def ein(t, a, b): return sanft((t - a) / (b - a)) if b > a else float(t >= a)
def plopp(t, a, d=.28):
    """0 -> 1 mit Überschwingen"""
    x = klemm((t - a) / d); return 0.0 if x <= 0 else 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2
def zu(T, saat=0): p = (T + saat * 1.37) % 3.1; return 1.0 if p < .10 else 0.0
def atem(T, saat=0): return .026 * math.sin(T * 2.6 + saat * 2)
def steh(F, x, y, dreh=0.0, T=0.0, saat=0, au='neutral', blick=(0, 0), kopf=(0, 0, 0), blinz=True, **k):
    a = atem(T, saat); w = .034 * math.sin(T * 1.1 + saat) + .012 * math.sin(T * 2.3 + 2 * saat); k.setdefault('kipp', (0, .010 * math.sin(T * .9 + saat))); k.setdefault('aL', (.04 + a, .06 + a)); k.setdefault('aR', (.04 - a, .06 + a)); F.pose(x, y, dreh=dreh, kopf=(kopf[0] + a * .8, kopf[1] + w, kopf[2] + w * .6), rumpf=k.pop('rumpf', (a * .5, -w * .7, w * .25)), **k); F.gesichtsbild(au, blick, zu(T, saat) if blinz else 0.0)
def lauf(F, x, y, dreh, T, tempo=9.0, st=.75, au='neutral', kopf=(0, 0, 0), arme=None, blick=(0, 0), rumpf=.0, saat=0):
    q = math.sin(T * tempo); F.pose(x, y, dreh=dreh, hoch=.16 * abs(math.cos(T * tempo)) * st, bL=q * st, bR=-q * st, aL=(arme[0] if arme else -q * st, .08), aR=(arme[1] if arme else q * st, .08), rumpf=(rumpf + .05 * st, .12 * q * st, .035 * q), kopf=(kopf[0] - .03 * st + .03 * abs(q), kopf[1] - .09 * q * st, kopf[2] - .02 * q)); F.gesichtsbild(au, blick, zu(T, saat))
def hocke(F, x, y, dreh, tief, au='neutral', kopf=(0, 0, 0), aL=(0, .1), aR=(0, .1), blick=(0, 0), rumpf=0.0, z=0.0):
    """tief 0..1: Beine nach vorn, Körper runter"""
    b = 1.35 * tief; F.pose(x, y, z=z, dreh=dreh, hoch=-(2 - 2 * math.cos(b)) - .0, bL=b, bR=b, rumpf=(rumpf, 0, 0), kopf=kopf, aL=aL, aR=aR); F.gesichtsbild(au, blick)
def fahrt(t, d, a, b, fov=38, roll=0.0, blende=1.6, scharf=None, st=1.0, saat=0.0, weich=True, wucht=0):
    """Kamera von a=(pos, blick) nach b in d Sekunden, mit ruhigem Handwackeln"""
    from film import wackel
    q = klemm(t / d); q = 1 - (1 - q) ** wucht if wucht else sanft(q) if weich else q; p = Vector(a[0]).lerp(Vector(b[0]), q); l = Vector(a[1]).lerp(Vector(b[1]), q); f = fov if not isinstance(fov, tuple) else lerp(fov[0], fov[1], q); w = wackel(t + saat * 7, st, saat)
    if BODEN[0]: p.z = max(p.z, BODEN[0].hoehe(p.x, p.y) + 1.6)
    kamera(p + w, l + w * .5, fov=f, roll=roll + .004 * math.sin(t * 1.9 + saat) * st, blende=blende, scharf=None if scharf is None else (Vector(scharf) - p).length)
def augen(F):
    """Blick durch die Augen der Figur: Kopf, Rumpf und Beine weg, nur die Arme bleiben"""
    zeig(F.w, False); zeig(F.armL, True); zeig(F.armR, True)
