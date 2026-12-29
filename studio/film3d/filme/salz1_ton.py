"""Geräusche für Film 562, Teil 1: Wind und Salz, Harpune auf Salz, jede verlorene Erinnerung schimmert."""
DAUER_NACH = 1.7
K = lambda x: ('S14.ende', .06 + x)
H = lambda z, k=1.0: [((z[0], z[1] - .13), 'wusch', .5), (z, 'klinge', k), ((z[0], z[1] + .01), 'stein', .4)]
TON = [
    (0.0, 'bumm', 1.0), (0.0, 'gebruell_kurz', .9), (.42, 'scheppern', .5), (.42, 'stein', .8), (.55, 'schimmer', .6), ('S01~takes', 'schimmer', .7), (('S01~memory', 0), 'herzschlag', .7),
    (('S02', .1), 'plumps', .3), (('S02', .7), 'plumps', .3), (('S02~nine', -.05), 'papier', .6), (('S02~nine', .7), 'papier', .4), (('S03', .1), 'herzschlag', .5), (('S03', 1.1), 'herzschlag', .6),
    (('S03.ende', 0), 'monster_knurren', .9), (('S03.ende', .75), 'schrecken', .5), (('S04.ende', .10), 'gebruell_kurz', .8), (('S04.ende', .50), 'wusch_lang', .7), (('S04.ende', .66), 'klinge', 1.0), (('S04.ende', .67), 'bumm', .8), (('S04.ende', .68), 'stein', .7), (('S04.ende', 1.25), 'monster_jaulen', .6),
    (('S05', -.25), 'wusch', .7), (('S05', -.18), 'zisch', .3), (('S06', .1), 'herzschlag', .4), (('S07', .2), 'knarren', .3), (('S08', .55), 'papier', .6), (('S09', -.15), 'plumps', .4), (('S10', -.1), 'papier', .6), (('S10~kill', .23), 'donner', .7), (('S10~voice', .1), 'tiefdroehn', .7),
    (('S10.ende', .34), 'stein', 1.0), (('S10.ende', .36), 'bumm', 1.0), (('S10.ende', .80), 'gebruell', 1.0), (('S10.ende', 1.09), 'donner', .7), (('S11', -.1), 'tiefdroehn', .6), (('S12', -.1), 'herzschlag', .7), (('S13', .0), 'plumps', .6), (('S13~nine', 0), 'schimmer', .7), (('S13~pieces', 0), 'schweben', .5), (('S14', -.1), 'aufladen', .6), (('S14', .28), 'donner', .8),
    (K(.05), 'trippeln', .5), (K(.72), 'wusch_lang', .9), (K(.95), 'bumm', 1.0), (K(.96), 'stein', 1.0), (K(.97), 'schockwelle', .7), (K(.98), 'platsch', .7), *H(K(2.05)), *H(K(2.42)), *H(K(2.80)), (K(1.62), 'gebruell_kurz', .7),
    (K(3.24), 'platsch', .8), (K(3.26), 'wusch_lang', .9), (K(3.60), 'donner', .8), (K(4.42), 'klinge', 1.0), (K(4.43), 'bumm', 1.0), (K(4.44), 'scheppern', .6), (K(4.50), 'gebruell', 1.0), (K(4.60), 'schimmer', .8), (K(5.20), 'schweben', .6), (K(5.72), 'wusch_lang', .9), (K(5.95), 'bumm', 1.0), (K(6.53), 'plumps', .8), (K(6.54), 'platsch', .8),
    (('S15', -.1), 'monster_knurren', .5), (('S15~lose', 0), 'tiefdroehn', .6), (('S16', -.1), 'herzschlag', .8), (('S17', -.05), 'knarren', .5), (('S17~girl', 0), 'schrecken', .4), (('S17.ende', .15), 'herzschlag', .9), (('S17.ende', .85), 'herzschlag', 1.0),
]
TEPPICH = [(0.0, 'ENDE', 'wind_teppich', .30), (('S03', -.1), 'S05', 'grusel_teppich', .24), (('S10', -.1), 'ENDE', 'grusel_teppich', .24)]
