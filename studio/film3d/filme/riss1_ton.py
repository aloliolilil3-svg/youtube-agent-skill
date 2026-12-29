"""Geräusche für Film 560, Teil 1: Regen durchgehend, Klingen genau auf den Treffern, Risse knacken, Donner beim Blitz."""
DAUER_NACH = 1.8
A = lambda x: ('S10.ende', .25 + x)
B = lambda x: ('S12.ende', .30 + x)
H = lambda z, k=1.0, w=1: [((z[0], z[1] - .13), 'wusch', .5), (z, 'klinge', k)] + ([(z, 'platsch', .22)] if w else [])
R = lambda z, k=.8: [(z, 'riss', k)]
TON = [
    (0.0, 'bumm', 1.0), (0.0, 'schockwelle', .5), *R(.30, .9), *R(('S01~every', .20), .7), (('S01~crack', -.05), 'donner', .7), *R('S01~crack', .8), (('S01~crack', .35), 'riss', .5),
    (('S02', .15), 'platsch', .4), (('S02', .62), 'platsch', .4), (('S02~cracked', -.05), 'tiefdroehn', .5), *R('S02~cracked', .5), (('S03', .1), 'herzschlag', .5), (('S03~people', -.1), 'schrecken', .4),
    (('S03.ende', -.02), 'wusch_lang', .8), (('S03.ende', .40), 'bumm', 1.0), (('S03.ende', .40), 'klinge', .8), (('S03.ende', .41), 'platsch', .9), (('S03.ende', .42), 'stein', .6), (('S03.ende', 1.18), 'donner', .8), (('S04', -.05), 'donner', .8),
    (('S04.ende', .65), 'stein', .5), (('S04.ende', 1.0), 'stuhl_rueckt', .35), (('S04.ende', 1.55), 'platsch', .5), (('S05', -.1), 'tiefdroehn', .5), (('S06.ende', .3), 'wackeln', .2), *R(('S07', -.05), .6), ('S07~is', 'herzschlag', .7),
    (('S07.ende', .30), 'herzschlag', .8), (('S07.ende', .95), 'herzschlag', .8), (('S08', .1), 'tropfen', .5), (('S08', 1.2), 'tropfen', .5), (('S09', .42), 'donner', .9), (('S10', .75), 'knarren', .5), (('S10', .85), 'bumm', .5),
    *H(A(.45)), *H(A(.82)), *H(A(1.12)), *H(A(1.62)), *H(A(1.98)), *H(A(2.28)), *H(A(2.85)), *H(A(3.20)), *H(A(3.62), 1.0), (A(3.5), 'donner', .6),
    (A(3.98), 'wusch_lang', .7), (A(4.12), 'klinge', .9), (A(4.13), 'bumm', .8), *R(A(4.50), 1.0), (('S11', -.35), 'klinge', .6), (('S11', -.2), 'kratzen', .5), (('S11', .2), 'kratzen', .5), (('S11.ende', .2), 'herzschlag', .7),
    *H(B(.42)), *H(B(.70)), *H(B(.98)), *H(B(1.26)), (B(.40), 'donner', .6), *H(B(1.95)), *H(B(2.25)), *H(B(2.62)), *H(B(3.28), 1.0), (B(3.30), 'bumm', .7), *H(B(3.56), 1.0), *H(B(3.90), 1.0), (B(3.92), 'bumm', .9),
    (B(4.28), 'wusch_lang', .8), (B(4.45), 'klinge', 1.0), (B(4.46), 'donner', .9), (B(4.47), 'bumm', 1.0), *R(B(4.55), 1.0), (B(5.25), 'platsch', .6), *R(B(5.28), .9),
    (('S13', -.1), 'tiefdroehn', .5), *R(('S13~you', .0), .5), (('S13.ende', .1), 'herzschlag', .9), (('S13.ende', .75), 'herzschlag', .9), (('S14', .05), 'donner', .8), (('S14', .1), 'aufladen', .6), *R(('S14', .3), .6),
    (('S14.ende', .34), 'platsch', .9), (('S14.ende', .34), 'bumm', .9), (('S14.ende', .36), 'wusch_lang', 1.0), (('S15', -.25), 'aufladen', .8), (('S15', -.05), 'donner', 1.0), (('S15', .62), 'donner', .9),
    (('S15.ende', .10), 'schweben', .5), (('S15.ende', .47), 'plumps', .7), (('S15.ende', .48), 'platsch', .8), (('S15.ende', .60), 'herzschlag', 1.0), (('S15.ende', .95), 'wusch_lang', 1.0), (('S15.ende', 1.62), 'schockwelle', 1.0),
]
TEPPICH = [(0.0, 'ENDE', 'regen_teppich', .34), (('S02', -.1), 'S10', 'grusel_teppich', .16), ('S10', 'ENDE', 'grusel_teppich', .26)]
