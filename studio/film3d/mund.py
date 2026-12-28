"""Mundbewegung für Dialogfilme: liest mund.json (studio/filmstimmen.py) neben zeiten.json. Wer gerade spricht, dessen Mund geht mit der Lautstärke auf und zu; Monster bewegen Kiefer und Kopf.
Film: MUND.wer = {Sprechername: Ding in D}. Alles andere geschieht in kettenwelt.los von allein."""
import os, json, math, figur, bestie, scharf
class MUND: d = None; wer = {}
ZU_ = ('strich', 'bogen', 'runter', 'zitter')
for _a, _v in list(scharf.A.items()):
    laut = 'schrei' if _v['mu'] in ('schrei', 'zaehne') or _a in ('schock', 'angst') else 'offen'
    for _i, _m in enumerate((_v['mu'] if _v['mu'] in ZU_ else 'strich', 'spalt', 'klein', laut)): scharf.A[f'{_a}~{_i}'] = {**_v, 'mu': _m}
_g = figur.Figur.gesichtsbild if hasattr(figur, 'Figur') else None
def _merke(K):
    g = K.gesichtsbild
    def f(s, au='neutral', blick=(0, 0), zu=0.0): s._ges = (au, blick, zu); g(s, au, blick, zu)
    K.gesichtsbild = f
def _merkeb(K):
    p = K.pose
    def f(s, *a, **k): s._pose = (a, k); p(s, *a, **k)
    K.pose = f; K._rohpose = p
[_merke(getattr(figur, n)) for n in dir(figur) if isinstance(getattr(figur, n), type) and 'gesichtsbild' in getattr(figur, n).__dict__]; _merkeb(bestie.Bestie)
def lade(zeiten): p = os.path.join(os.path.dirname(os.path.abspath(zeiten)), 'mund.json'); MUND.d = json.load(open(p)) if os.path.exists(p) else None
def stand(T):
    if not MUND.d: return '', 0.0
    i = int(round(T * 30)); L = MUND.d['laut']; j = i - i % 2
    if not 0 <= j < len(L): return '', 0.0
    return MUND.d['wer'][min(i, len(L) - 1)], max(L[j:j + 2])
def sprich(D, T):
    w, l = stand(T)
    if MUND.d:  # wer nicht dran ist, hält den Mund still
        for F in D.values():
            if hasattr(F, '_ges') and 'redet' in F._ges[0] and not F.w.hide_render: au, bl, zu = F._ges; F.gesichtsbild(au.split('~')[0] + '~0', bl, zu); F._ges = (au, bl, zu)
    if not w: return
    for k in (lambda q: q if isinstance(q, (list, tuple)) else [q])(MUND.wer.get(w, w)):
        F = D.get(k)
        if F is None or getattr(F, 'w', F).hide_render: continue
        if isinstance(F, bestie.Bestie) and hasattr(F, '_pose'):
            a, kw = F._pose; a = list(a) + [0, 0, 0, 0, 0, None][len(a):] if len(a) < 6 else list(a); n = ('x', 'y', 'z', 'dreh', 'kipp', 'w'); [a.__setitem__(n.index(q), v) for q, v in kw.items() if q in n]; W = dict(a[5] or {}); ki = W.get('kiefer', (0, 0, 0)); ko = W.get('kopf', (0, 0, 0)); W['kiefer'] = (.06 + .62 * l, 0, 0) if ki[0] < .9 else ki; W['kopf'] = (ko[0] - .10 * l, ko[1] + .03 * math.sin(T * 7), ko[2] + .05 * math.sin(T * 4.3)); a[5] = W; F._rohpose(*a)
        elif hasattr(F, '_ges'): au, bl, zu = F._ges; au = au.split('~')[0]; F.gesichtsbild(f'{au}~{0 if l < .10 else 1 if l < .30 else 2 if l < .62 else 3}', bl, zu); F._ges = (au, bl, zu)
