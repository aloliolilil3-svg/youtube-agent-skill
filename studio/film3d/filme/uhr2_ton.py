"""Geräusche für 548, Teil 2 (Film mit Dialogen)."""
DAUER_NACH = 2.2
V = lambda a, d=0: [((a, d - .10), 'aufladen', .45), ((a, d), 'blitz_zing', .9), ((a, d + .02), 'schockwelle', .7)]
TON = [
    (0.0, 'gebruell_kurz', .8), (.6, 'wusch', .7), (('S01.ende', .22), 'schockwelle', 1.0), (('S01.ende', .24), 'bumm', 1.0), (('S01.ende', .28), 'stein', .9), (('S01.ende', .5), 'gebruell_kurz', .7),
    (('S02', .6), 'tiefdroehn', .5), (('S03.ende', .22), 'ticken', 1.0), (('S03.ende', .56), 'ticken', 1.0), *V('S04', -.46), (('S04', -.2), 'schimmer', .6), ('S04~doors', 'magie', .8), (('S04~doors', .05), 'wusch_lang', .6),
    (('S05', -.2), 'trippeln', .6), (('S05', .4), 'bumm', .6), (('S05', 1.1), 'gebruell_kurz', .5), (('S05.ende', .1), 'magie', .5), (('S05.ende', .15), 'trippeln', .6),
    (('S06', -.35), 'schweben', .4), (('S07.ende', .1), 'herzschlag', .6), (('S08.ende', .1), 'herzschlag', .6), (('S09.ende', .15), 'schweben', .5), (('S09.ende', .7), 'wusch', .4), (('S10', -.05), 'wusch_lang', .8), (('S10.ende', .2), 'zisch', .6), (('S10.ende', .38), 'bumm', .7),
    (('S11', -1.0), 'wind', .6), (('S11', -.5), 'bumm', .7), (('S11.ende', .05), 'monster_knurren', .6), (('S12', -.1), 'herzschlag', .7), (('S12.ende', .25), 'ticken', .6), (('S12.ende', .60), 'ticken', .7), (('S12.ende', .93), 'blitz_zing', 1.0), (('S12.ende', .95), 'schockwelle', .8),
    (('S13', -.2), 'glitzer', .5), (('S13.ende', .02), 'gebruell_kurz', .8), (('S14', -.2), 'schimmer', .5), (('S14.ende', .15), 'aufladen', .9), (('S14.ende', .75), 'wusch_lang', .9), (('S14.ende', 1.05), 'gebruell', 1.0), (('S14.ende', 1.15), 'schockwelle', 1.0), (('S14.ende', 1.2), 'donner', .9), (('S14.ende', 2.15), 'tiefdroehn', .9), (('S14.ende', 3.2), 'fallen', .5), (('S14.ende', 3.95), 'plumps', .6),
    (('S15', -.35), 'pling', .4), (('S15.ende', .1), 'tropfen', .6), (('S16', -.2), 'ticken', .6), (('S17', -.2), 'ticken', .6), (('S18', -.2), 'ticken', .6), (('S18.ende', .28), 'magie', .9), (('S18.ende', .3), 'schockwelle', .5),
    (('S19', -.5), 'wind', .4), (('S20.ende', .1), 'tropfen', .6), (('S21~red', -.15), 'herzschlag', .9), (('S21.ende', .2), 'herzschlag', .9), (('S22', -.1), 'herz', .5), (('S23', -.4), 'tropfen', .5), (('S23.ende', .9), 'absatz', .4), (('S23.ende', 1.2), 'herz', .7),
]
TEPPICH = [(0.0, ('S06', -.4), 'grusel_teppich', .34), (('S06', -.4), ('S10.ende', .5), 'wind_teppich', .14), (('S10.ende', .5), ('S14.ende', 2.1), 'grusel_teppich', .36), (('S14.ende', 3.1), ('S19', -.55), 'wind_teppich', .16), (('S19', -.55), 'ENDE', 'grillen_teppich', .16)]
