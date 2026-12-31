"""Geräusche für Film 566, Teil 2: stille Halle mit Tropfen, Brüllen aus dem Spiegel, am Morgen fast nichts."""
DAUER_NACH = 1.75
A = lambda x: ('S13.ende', .12 + x)
M = lambda x: ('S16.ende', .10 + x)
H = lambda z, k=1.0, w=1: [((z[0], z[1] - .13), 'wusch', .5), (z, 'klinge', k), ((z[0], z[1] + .03), 'klirr', .35)] + ([(z, 'platsch', .22)] if w else [])
TON = [
    (0.0, 'bumm', 1.0), (0.0, 'klopfen', 1.0), (0.02, 'donner', .7), (.5, 'klopfen', 1.0), (.5, 'schockwelle', .5), (.95, 'klopfen', .8), (('S02', .43), 'schimmer', .5), (('S02', .88), 'schimmer', .5), (('S02~reflec', .0), 'donner', .8), (('S02.ende', .02), 'herzschlag', .9), (('S02.ende', .42), 'herzschlag', .7),
    (('S03', .9), 'tropfen', .5), (('S04', -.1), 'herzschlag', .5), (('S05', -.1), 'klinge', .4), (('S06', -.1), 'tropfen', .4), (('S07', -.1), 'bumm', .5), (('S07', .35), 'bumm', .6), (('S07', .8), 'bumm', .7), (('S07~Look', .0), 'tiefdroehn', .6), (('S07~Look', .75), 'schimmer', .5), (('S08', -.1), 'schrecken', .6), (('S08~reflection', 0), 'donner', .7),
    (('S09', -.2), 'tiefdroehn', .7), (('S09.ende', .1), 'herzschlag', .6), (('S10', .3), 'schimmer', .8), (('S10', .71), 'donner', .8), (('S10', .75), 'wusch_lang', .7), (('S10', 1.16), 'platsch', .8), (('S10', 1.16), 'bumm', .8), (('S11', .04), 'donner', .7), (('S11.ende', .15), 'wusch', .7), (('S11.ende', .46), 'klinge', 1.0), (('S11.ende', .46), 'klirr', .6), (('S11.ende', .47), 'donner', .8), (('S11.ende', .5), 'bumm', .7),
    (('S12', .1), 'tiefdroehn', .5), (('S13', .0), 'wusch', .7), (('S13', .18), 'klinge', 1.0), (('S13', .19), 'donner', .9), (('S13', .2), 'schockwelle', .5),
    *H(A(.36)), (A(.36), 'donner', .6), *H(A(.70)), *H(A(1.02)), *H(A(1.52)), *H(A(1.84), 1.0), (A(1.84), 'donner', .7), (A(1.85), 'bumm', .6), *H(A(2.14), 1.0), (('S14', -.24), 'klinge', .9), (('S14', -.05), 'kratzen', .6), (('S14', .6), 'kratzen', .6), (('S14', .5), 'wusch_lang', .8), (('S14.ende', .1), 'knarren', .5),
    (('S15', -.2), 'schrecken', .8), (('S15', .0), 'donner', .7), (('S15', .5), 'schimmer', .6), (('S15.ende', -.2), 'aufladen', .8), (('S16', -.06), 'donner', .9), (('S16', .44), 'donner', .8),
    (M(.0), 'gebruell', 1.0), (M(.10), 'klirr', 1.0), (M(.12), 'bumm', 1.0), (M(.12), 'donner', 1.0), (M(.13), 'schockwelle', .9), (M(.40), 'platsch', .9), (M(.42), 'klirr', .6), (M(1.15), 'wusch_lang', .9), (M(1.70), 'donner', .8), (M(1.95), 'monster_knurren', .7), (M(2.15), 'bumm', .9), (M(2.2), 'klirr', .5),
    (('S17', -.18), 'tropfen', .7), (('S18', -.1), 'herzschlag', .6), (('S19', .79), 'schimmer', .8), (('S20', .1), 'herzschlag', .9), (('S20', .7), 'herzschlag', 1.0), (('S20.ende', -.05), 'schweben', .7), (('S20.ende', .12), 'schockwelle', 1.0),
    (('S20.ende', .42), 'klirr', 1.0), (('S20.ende', .42), 'bumm', 1.0), (('S20.ende', .45), 'wusch_lang', .9), (('S20.ende', 1.12), 'platsch', .9), (('S20.ende', 1.14), 'plumps', .7), (('S20.ende', 1.2), 'platsch', .6), *[(('S21', -.1 + .2 * i), 'platsch', .4) for i in range(4)], (('S22', -.2), 'wusch', .4), (('S22', .1), 'boing', .4),
    (('S23~twice', .0), 'glitzer', .4), (('S24', -.1), 'herzschlag', .6), (('S24', .7), 'herzschlag', .8), (('S25', -.28), 'wusch_lang', .4), (('S25~alone', .0), 'tiefdroehn', .9), (('S25~alone', .02), 'donner', .6), (('S25.ende', .25), 'herzschlag', 1.0), (('S25.ende', .85), 'herzschlag', 1.0), (('S25.ende', 1.4), 'schockwelle', .9),
]
TEPPICH = [(0.0, ('S20.ende', .1), 'grusel_teppich', .30), (('S20.ende', .4), 'S24', 'wind_teppich', .22), ('S24', ('S25.ende', 1.75), 'grusel_teppich', .32)]
