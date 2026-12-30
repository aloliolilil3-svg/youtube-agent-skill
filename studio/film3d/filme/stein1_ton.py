"""Geräusche für Film 564, Teil 1: Regen, fallende Reihe als Trommelwirbel, schwere Stöße aus Stein."""
DAUER_NACH = 2.3
P = lambda x: ('S07.ende', .05 + x)
K = lambda x: ('S17.ende', .05 + x)
STOSS = lambda z, k=1.0: [((z[0], z[1] - .16), 'wusch_lang', .7), (z, 'bumm', k), ((z[0], z[1] + .01), 'stein', .8), ((z[0], z[1] + .03), 'platsch', .6)]
REIHE = lambda z, n, d, k=.5: [((z[0], z[1] + d * i), 'plumps', k * (.75 + .25 * (i % 3) / 2)) for i in range(n)]
TON = [
    (0.0, 'bumm', 1.0), (0.0, 'schrecken', .5), *[(.10 + .17 * i, 'plumps', .6) for i in range(11)], *[(('S01~everyone', -.05 + .085 * i), 'plumps', .45) for i in range(18)], (('S01~too', 0), 'tiefdroehn', .6),
    (('S02', -.02), 'schimmer', .5), (('S02~many', -.50), 'glitzer', .5), (('S03', .15), 'schimmer', .5), (('S03.ende', .02), 'wusch', .8), (('S03.ende', .10), 'absatz', .6), (('S04~nobody', 0), 'herzschlag', .5), (('S05', -.05), 'herzschlag', .5), (('S06', .42), 'wusch', .5),
    (('S06.ende', .18), 'bumm', 1.0), (('S06.ende', .20), 'stein', .8), (('S06.ende', .68), 'bumm', 1.0), (('S06.ende', .70), 'stein', .8), (('S06.ende', .30), 'monster_knurren', .8),
    (P(.02), 'gebruell_kurz', .9), *STOSS(P(.78)), (P(.79), 'schockwelle', .9), *REIHE(P(.86), 24, .075, .6), (P(2.70), 'plumps', .8), (P(2.75), 'tiefdroehn', .6),
    (('S08', -.12), 'platsch', .4), (('S09', -.15), 'wusch', .4), (('S10', -.15), 'monster_knurren', .4), (('S11', .1), 'absatz', .5), (('S11.ende', .05), 'wusch_lang', .8), (('S11.ende', .10), 'schockwelle', .5), (('S11.ende', .9), 'tropfen', .6), (('S13', -.1), 'herzschlag', .7), (('S14', -.1), 'stein', .5), (('S14~still', .32), 'donner', .7),
    (('S15', .1), 'scheppern', .4), (('S16', -.1), 'plumps', .4), (('S17', .06), 'donner', .9), (('S17', -.1), 'aufladen', .5),
    *STOSS(K(.36), .9), *STOSS(K(.78), .95), *STOSS(K(1.20), 1.0), (K(1.62), 'knarren', .7), (K(1.64), 'kratzen', .8), (K(1.66), 'tiefdroehn', .8), (('S18', -.1), 'herzschlag', .6),
    (('S18.ende', .10), 'gebruell', 1.0), (('S18.ende', .56), 'donner', .8), *STOSS(('S19~ten', .10), 1.0), *STOSS(('S19~eleven', .16), 1.0), *STOSS(('S19~twelve', .20), 1.0), (('S19~twelve', .22), 'schockwelle', 1.0), (('S19~twelve', .24), 'scheppern', .5), (('S19.ende', .3), 'tropfen', .6), (('S19.ende', .8), 'herzschlag', .7),
    (('S20', -.15), 'knarren', .5), (('S21', -.1), 'herzschlag', .5), (('S22', -.1), 'tiefdroehn', .5), (('S23', .1), 'tropfen', .5), (('S24', -.40), 'knarren', .5),
    (('S24.ende', .10), 'wusch', .6), *[(('S24.ende', .55 + .05 * i), 'blitz_zing', .35 + .04 * i) for i in range(10)], (('S24.ende', 1.15), 'schrecken', .9), (('S24.ende', 1.2), 'bumm', 1.0), (('S24.ende', 1.9), 'herzschlag', 1.0),
]
TEPPICH = [(0.0, ('S11.ende', .05), 'regen_teppich', .34), (('S11.ende', 1.45), ('S24.ende', .05), 'regen_teppich', .34), (('S24.ende', .05), ('S24.ende', 2.25), 'wind_teppich', .30), (('S06', -.1), ('S24.ende', 2.25), 'grusel_teppich', .22)]
