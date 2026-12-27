"""Schatten, die aufstehen (Film 542): violette Figuren mit hellen Augen und einer Schattenpfütze unter den Füßen; dazu der Mittag, ein weißer Riese aus Porzellan mit Sonnenuhr-Kopf."""
import math, random as _r
from kern import *
from bauten import gold
from figur import Figur, klar
from meer import Auge
def schst(n='a'): return stoff('schst' + n, *{'a': ('#38237a', '#22124e'), 'b': ('#2c1a64', '#180b3c')}[n], rau=.95, skala=.7, menge=.8, licht=.20, flaum=.35)
def augst(): return leuchte('schauge', '#efe6ff', 2.4)
def ohne_schatten(w):
    for o in w.children_recursive: o.visible_shadow = False
def Schatten(name, haar=('glatze', '#000000'), oben=None, unten=None, extra=(), gr=1.0, saat=3, hut=False, mantel=False, pfuetze=1.0):
    """Ganz normale Figur, aber alles aus Schatten. .augen = zwei Lichter, .hut, .mantel(q) öffnet den Mantel"""
    F = Figur(name, '#4a2f8c', haar, dict(iris='#efe6ff'), oben or dict(art='pulli', c='#4a2f8c'), unten or dict(c='#3a2478', art='stoff'), dict(c='#3a2478', sohle='#2c1a60'), extra=list(extra), gr=gr, saat=saat)
    for o in F.w.children_recursive:
        if o.type == 'MESH':
            for s in o.material_slots: s.link = 'DATA'; s.material = schst()
    F.gesichtsbild = lambda *a, **k: None; F.au_ = []
    for v in (-1, 1): p = punkt(name + '_au', F.kopf, (v * .28, -.60, .66)); N = Netz('schau'); N.add(kugel(.13, .06, .19, 18), augst()); N.fertig(p); F.au_.append(p)
    F.blick = lambda x=0, z=0, q=1.0: [(setattr(p, 'location', (v * .28 + .06 * x, -.60, .66 + .06 * z)), setattr(p, 'scale', (1, 1, max(.06, q)))) for v, p in zip((-1, 1), F.au_)]
    if pfuetze:
        F.pf = punkt(name + '_pf', F.w, (0, .15, .05)); N = Netz('schpf'); a = np.linspace(0, TAU, 41)[:-1]; N.add(walze(1, .03, 48), schst('b')); q = N.P[0]; w = np.arctan2(q[:, 1], q[:, 0]); f = 1 + .10 * np.cos(w * 5 + 1) + .06 * np.cos(w * 8); q[:, 0] *= 1.75 * f; q[:, 1] *= 1.25 * f; N.fertig(F.pf)
    if hut:
        F.hut = punkt(name + '_hut', F.kopf, (0, .04, 1.02)); N = Netz('schhut'); m = schst('b'); N.add(dreh([(0, .92), (.42, .90), (.66, .74), (.74, .16), (1.42, .02), (1.52, -.08), (1.42, -.06), (.70, .02), (0, .02)], 44), m); N.add(dreh([(.745, .16), (.78, .18), (.76, .38), (.72, .38)], 44), schst()); N.fertig(F.hut)
    if mantel:
        F.fl = []; m = schst('b'); N = Netz('schrueck'); N.add(prisma([(-1.08, 1.9), (-1.38, -1.35), (1.38, -1.35), (1.08, 1.9)], .16), m, (0, .62, 0)); N.fertig(F.rumpf)
        for v in (-1, 1): p = punkt(name + '_fl', F.rumpf, (v * 1.10, .60, 0)); N = Netz('schfl'); N.add(kasten(.14, 1.25, 3.2, .05), m, (v * .12, -.62, .28)); N.add(kasten(1.12, .14, 3.2, .05), m, (-v * .46, -1.24, .28)); N.fertig(p); F.fl.append((v, p))
        F.mantel = lambda q: [setattr(p, 'rotation_euler', (0, 0, v * 1.75 * q)) for v, p in F.fl]
    ohne_schatten(F.w); return F
def schmelz(F, q, gr):
    """Schatten zerläuft wie Zucker: q 0 steht, 1 ist nur noch Pfütze"""
    F.w.scale = (gr * (1 + .55 * q), gr * (1 + .45 * q), gr * max(.015, 1 - q))
def porz(): return stoff('porzm', '#fffaf0', '#fff0cc', rau=.16, lack=.7, skala=.5, menge=.5, licht=.30)
class Mittag:
    """Höhe etwa 12.6; Kopf = Sonnenuhr-Scheibe, beide Zeiger auf zwölf"""
    def __init__(s):
        s.w = punkt('mittag'); s.rumpf = punkt('mrumpf', s.w); w, g = porz(), gold(); N = Netz('mkleid'); K = [(0, .02), (3.1, .02), (3.2, .22), (2.7, 1.2), (1.9, 3.2), (1.25, 5.2), (1.05, 6.2), (1.35, 7.3), (1.55, 8.0), (1.2, 8.6), (.55, 8.95), (.42, 9.6), (0, 9.7)]; N.add(dreh(K, 72), w); q = N.P[0]; a = np.arctan2(q[:, 1], q[:, 0]); f = 1 + .055 * np.cos(a * 12) * np.clip(1 - q[:, 2] / 6.0, 0, 1); q[:, 0] *= f; q[:, 1] *= f
        [N.add(dreh([(r, z - .1), (r + .12, z), (r, z + .1)], 60), g) for r, z in ((1.03, 6.2), (1.54, 7.95), (.44, 9.2))]; N.fertig(s.rumpf, winkel=60)
        s.kopf = punkt('mkopf', s.rumpf, (0, -.1, 11.2)); N = Netz('mkopf'); R = (PI / 2, 0, 0); N.add(dreh([(0, .34), (1.7, .34), (1.95, .22), (2.0, 0), (1.9, -.3), (0, -.4)], 64), w, (0, 0, 0), R); N.add(dreh([(1.78, .34), (1.86, .42), (2.04, .30), (2.10, .0), (1.98, -.1)], 64), g, (0, 0, 0), R)
        for i in range(12): a = TAU * i / 12; k = i % 3 == 0; N.add(kasten(.10 if not k else .17, .10, .26 if not k else .42, .02), g, (1.42 * math.sin(a), -.38, 1.42 * math.cos(a)), (0, a, 0)); L = 1.55 if i % 2 == 0 else .95; N.add(prisma([(-.42, 2.02), (0, 2.02 + L), (.42, 2.02)][::-1], .22), g if i % 2 else leuchte('mstrahl', '#fff2b8', 1.6), (0, 0, 0), (0, a + TAU / 24 * 0, 0), glatt=False)
        N.fertig(s.kopf); s.z = [punkt('mz', s.kopf, (0, -.46, .05)) for _ in range(2)]
        for p, l, b in zip(s.z, (1.02, 1.36), (.17, .10)): N = Netz('mzeiger'); N.add(prisma([(-b, 0), (0, l), (b, 0), (0, -.24)][::-1], .07), stoff('mzeig', '#2a1c3a', rau=.3, lack=.6), glatt=False); N.fertig(p)
        s.au = [Auge(s.kopf, (v * .80, -.14, .14), .56, '#ffae1a', porz(), v * .12, '#fffdf4', True) for v in (-1, 1)]; s.br = []
        for v in (-1, 1): p = punkt('mbraue', s.kopf, (v * .80, -.66, .80)); N = Netz('mbraue'); N.add(rohr([(-.46, 0, 0), (0, -.05, .08), (.46, 0, 0)], [.07, .15, .07], 12), g); N.fertig(p); s.br.append((v, p))
        s.maul = punkt('mmaul', s.kopf, (0, -.40, -.88)); N = Netz('mmaul'); N.add(dreh([(.40, 0), (.50, .12), (.62, .06), (.60, -.05), (.4, -.05)], 40), g, (0, 0, 0), R); N.add(walze(.46, .05, 40), leuchte('mglut', '#ffdc5a', 5.0), (0, .02, 0), R); N.fertig(s.maul); s.arm = {}
        for v in (-1, 1):
            a = punkt('marm', s.rumpf, (v * 1.45, 0, 7.9)); b = punkt('muarm', a, (0, 0, -3.1)); N = Netz('marm'); N.add(rohr([(0, 0, .1), (0, 0, -1.5), (0, 0, -3.1)], [.40, .27, .24], 20), w); N.add(kugel(.34, .34, .34, 18), g, (0, 0, -3.1)); N.fertig(a); N = Netz('muarm'); N.add(rohr([(0, 0, 0), (0, 0, -1.6), (0, 0, -3.0)], [.24, .22, .30], 20), w); [N.add(rohr([(x, 0, -2.9), (x * 1.8, -.12, -3.6), (x * 2.0, -.34, -4.15)], [.13, .11, .03], 12), w if abs(x) < .2 else g) for x in (-.24, -.08, .08, .24)]; N.fertig(b); s.arm[v] = (a, b)
        ohne_schatten(s.w); s.licht = birne((0, 0, 0), 0, '#fff0c0', 1.2); s.licht.parent = s.kopf; s.licht.location = (0, -2.6, 0)
    def pose(s, x=0, y=0, z=0, dreh=0.0, T=0.0, maul=.4, blick=(0, 0), lid=.30, kopf=(0, 0, 0), aL=(.2, .5, .5), aR=(.2, .5, .5), gr=1.0, zeiger=0.0, wut=.5, beug=0.0, platt=1.0, watt=0):
        """aL/aR = (vor, seitlich, Ellbogen); zeiger 1 = eine Minute nach zwölf"""
        s.w.location = (x, y, z + .15 * math.sin(T * 1.5) * gr); s.w.scale = (gr, gr, gr * platt); s.w.rotation_euler = (0, 0, dreh); s.rumpf.rotation_euler = (beug, .015 * math.sin(T * 1.3), 0); s.kopf.rotation_euler = (kopf[0], kopf[2] + .02 * math.sin(T * 1.9), kopf[1]); [a.pose(blick[0], blick[1], lid) for a in s.au]
        s.z[0].rotation_euler = (0, .05 * zeiger, 0); s.z[1].rotation_euler = (0, TAU / 60 * zeiger, 0); m = .25 + .95 * maul; s.maul.scale = (.55 + .75 * maul, 1, m); [setattr(p, 'rotation_euler', (0, v * -.45 * wut, 0)) for v, p in s.br]; s.licht.data.energy = watt
        for v, (f, q, e) in ((1, aL), (-1, aR)): a, b = s.arm[v]; a.rotation_euler = (-f, -v * q, 0); b.rotation_euler = (-e, 0, 0)
