"""Geräusche für Film 566, Teil 1: Regen bis der Spiegel bricht, dann Stille in der Halle; Klingen genau auf den Treffern."""
DAUER_NACH = 1.75
A = lambda x: ('S10.ende', .12 + x)
B = lambda x: ('S12.ende', .12 + x)
C = lambda x: ('S15.ende', .15 + x)
D = lambda x: ('S19.ende', .12 + x)
H = lambda z, k=1.0, w=1: [((z[0], z[1] - .13), 'wusch', .5), (z, 'klinge', k)] + ([(z, 'platsch', .22)] if w else [])
TON = [
    (0.0, 'bumm', 1.0), (0.0, 'schrecken', .7), (0.02, 'platsch', .7), (.35, 'wusch_lang', .8), (.5, 'schimmer', .4), (('S01~faces', -.05), 'schockwelle', .6), (('S01~faces', .4), 'schimmer', .5), (('S01.ende', .05), 'platsch', .5),
    (('S02', .13), 'klopfen', .9), (('S02', .48), 'klopfen', .9), (('S02', .83), 'klopfen', .9), (('S02~stays', .02), 'bumm', .7), (('S02~stays', .3), 'klopfen', .5), (('S03', -.05), 'herzschlag', .7), (('S03', .45), 'herzschlag', .9),
    (('S03.ende', -.04), 'zisch', .7), (('S03.ende', 0), 'donner', 1.0), (('S03.ende', .53), 'donner', .7), (('S04', -.12), 'tiefdroehn', .6), (('S05', -.15), 'wusch', .5), (('S06', -.1), 'tiefdroehn', .5), (('S06.ende', .25), 'platsch', .4), (('S06.ende', .55), 'platsch', .4), (('S06.ende', .72), 'schimmer', .7), (('S06.ende', .85), 'platsch', .4),
    (('S07', -.05), 'schimmer', .5), (('S08', -.05), 'herzschlag', .6), (('S09', .42), 'schimmer', .6), (('S09', .82), 'schimmer', .5), (('S10', .35), 'klinge', .7), (('S10', .44), 'donner', .8), (('S10', .4), 'wusch_lang', .6),
    *H(A(.42)), *H(A(.80)), *H(A(1.12)), *H(A(1.62), 1.0), (A(1.62), 'bumm', .7), *H(A(1.98)), (A(1.98), 'donner', .6), *H(A(2.28)), (('S11', -.38), 'klinge', .7), (('S11', -.2), 'kratzen', .5), (('S11', .4), 'kratzen', .5), (('S11', 1.0), 'kratzen', .4),
    (('S12', .4), 'herzschlag', .5), *H(B(.36)), *H(B(.66)), *H(B(.94)), *H(B(1.26), 1.0), (B(1.27), 'bumm', .6), (('S13', .33), 'wusch_lang', .9), (('S13', .50), 'zisch', .6), (('S13.ende', .06), 'platsch', .5), (('S13.ende', .08), 'zisch', .7), (('S14', -.12), 'herzschlag', .8), (('S14', .5), 'herzschlag', .8), (('S15', -.04), 'donner', .9),
    (C(.14), 'platsch', .9), (C(.14), 'wusch_lang', .9), (C(.62), 'wusch', .7), (C(.78), 'klinge', 1.0), (C(.79), 'donner', 1.0), (C(.79), 'bumm', .9), (C(1.73), 'platsch', .9), (C(1.74), 'plumps', .7), *H(C(2.02)), *H(C(2.28), 1.0), (C(2.28), 'donner', .6), *H(C(2.56), 1.0), (('S16', -.12), 'kratzen', .5), (('S16', .6), 'kratzen', .4), (('S17', -.1), 'herzschlag', .7),
    (('S18', .1), 'tiefdroehn', .5), (('S19', -.11), 'donner', .9), (('S19', .39), 'donner', .7), *[(D(.05 + .18 * i), 'platsch', .4 + .05 * i) for i in range(5)], (D(.1), 'aufladen', .8), (D(.4), 'wusch_lang', .8),
    (D(1.05), 'klirr', 1.0), (D(1.05), 'bumm', 1.0), (D(1.06), 'donner', .9), (D(1.07), 'schockwelle', .8), (D(1.30), 'klirr', .7), (D(1.62), 'klinge', .3), (D(2.03), 'wusch', .5), (D(2.25), 'platsch', 1.0), (D(2.25), 'plumps', .7), (D(2.9), 'tropfen', .5),
    (('S20', -.06), 'klopfen', 1.0), (('S20', .24), 'klopfen', 1.0), (('S20', .57), 'klopfen', 1.0), (('S20', .87), 'klopfen', .9), (('S21', -.1), 'herzschlag', .7), (('S22', .29), 'klopfen', .9), (('S22.ende', .3), 'herzschlag', .8), (('S23', .1), 'tropfen', .5), (('S24', -.45), 'platsch', .4), (('S24', -.15), 'platsch', .4), (('S24~Mine', -.05), 'tiefdroehn', .6),
    (('S24.ende', .2), 'herzschlag', .9), (('S24.ende', .75), 'herzschlag', 1.0), (('S25', -.16), 'platsch', .5), (('S25', .79), 'klopfen', .8), (('S25~mirror', 0), 'donner', 1.0), (('S25~mirror', .02), 'bumm', .9), (('S25.ende', .15), 'klopfen', .7), (('S25.ende', .45), 'klopfen', .7), (('S25.ende', .85), 'herzschlag', 1.0), (('S25.ende', 1.45), 'schockwelle', .9),
]
TEPPICH = [(0.0, ('S19.ende', 1.15), 'regen_teppich', .34), (('S03.ende', 0), 'S10', 'grusel_teppich', .18), (('S19.ende', 1.6), 'S25', 'grusel_teppich', .30), (('S25', -.16), ('S25.ende', 1.75), 'regen_teppich', .34)]
