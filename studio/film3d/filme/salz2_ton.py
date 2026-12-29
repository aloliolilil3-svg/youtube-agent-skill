"""Geräusche für Film 562, Teil 2: erst der Kampf, dann zerspringt alles, danach nur noch leiser Morgenwind."""
DAUER_NACH = 1.9
K = lambda x: ('S02.ende', .08 + x)
W = lambda x: ('S12.ende', .04 + x)
H = lambda z, k=1.0: [((z[0], z[1] - .13), 'wusch', .5), (z, 'klinge', k), ((z[0], z[1] + .01), 'stein', .4)]
TON = [
    (0.0, 'klinge', 1.0), (0.0, 'bumm', 1.0), (.02, 'platsch', .6), (.05, 'gebruell_kurz', .9), (.55, 'donner', .7), (('S01', -.1), 'kratzen', .5), (('S02', 0), 'monster_knurren', .6),
    (K(.40), 'wusch_lang', .9), (K(.72), 'bumm', 1.0), (K(.73), 'stein', 1.0), (K(.74), 'schockwelle', .7), (K(.76), 'platsch', .7), *H(K(1.62)), *H(K(1.92)), *H(K(2.25)), (K(1.20), 'gebruell_kurz', .7), (K(2.65), 'platsch', .7), (K(2.68), 'wusch_lang', .9), (K(3.42), 'klinge', 1.0), (K(3.43), 'bumm', 1.0), (K(3.42), 'donner', .8), (K(3.50), 'gebruell', 1.0), (K(4.66), 'plumps', .9), (K(4.67), 'stein', .9), (K(4.68), 'platsch', .8),
    (('S03', -.1), 'schweben', .5), (('S03~you', -.1), 'schimmer', .7), (('S03~do', 0), 'magie', .4), (('S04', -.4), 'herzschlag', .6), (('S05', -.1), 'tiefdroehn', .5), (('S06', -.6), 'herzschlag', .9), (('S06', -.05), 'herzschlag', .8), (('S08', -.1), 'tropfen', .4), (('S09~always', 0), 'plumps', .3), (('S10', -.1), 'monster_knurren', .4), (('S10~stay', 0), 'schimmer', .6), (('S11', -.5), 'herzschlag', .7), (('S11', .2), 'knarren', .4),
    (('S12', -.15), 'wusch', .6), (('S12', .38), 'zisch', .4), (W(.0), 'trippeln', .8), (W(.30), 'trippeln', .8), (W(.62), 'wusch_lang', .9), (W(1.18), 'klinge', 1.0), (W(1.19), 'bumm', 1.0), (W(1.20), 'donner', 1.0), (W(1.24), 'gebruell', 1.0), (W(1.94), 'schockwelle', 1.0), (W(1.94), 'bumm', 1.0), (W(1.95), 'stein', 1.0), (W(1.98), 'scheppern', .7), (W(2.10), 'schimmer', .9), (W(2.60), 'schimmer', .9), (W(3.1), 'glitzer', .5),
    (('S13', -.1), 'trippeln', .5), (('S14', -.7), 'herzschlag', .6), (('S14.ende', .20), 'herzschlag', .9), (('S14.ende', .95), 'herzschlag', .7), (('S15', -.15), 'plumps', .3), (('S15~tell', .15), 'papier', .7), (('S15.ende', .1), 'papier', .4), (('S16', .3), 'plumps', .25), (('S16', .9), 'plumps', .25), (('S16~one', .2), 'papier', .4), (('S16.ende', .5), 'schimmer', .4),
]
TEPPICH = [(0.0, ('S12.ende', 2.2), 'wind_teppich', .32), (('S02.ende', 4.6), ('S12.ende', 1.2), 'grusel_teppich', .22), (('S13', -.3), 'ENDE', 'wind_teppich', .13)]
