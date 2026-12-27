"""Geräusche für Film 548, Teil 2. Nach „And it took me.“ kommt echte Stille."""
DAUER_NACH = 2.6
TON = [
    (0.0, 'gebruell_kurz', 1.0), (0.0, 'bumm', .9), (('S01~beat', .10), 'wusch', .7), (('S01~beat', .27), 'schockwelle', 1.0), (('S01~beat', .28), 'bumm', 1.0), (('S01~beat', .3), 'stein', .8), (('S02', .1), 'trippeln', .7), (('S02', .2), 'bumm', .9), (('S02', .4), 'monster_knurren', .9),
    (('S03~triangle', -.10), 'ticken', 1.0), (('S03~monster', -.55), 'ticken', 1.0), (('S03~monster', -.10), 'aufladen', .5), (('S03~monster', -.04), 'blitz_zing', .8), (('S03~monster', .1), 'schimmer', .7),
    (('S04~doors', -.15), 'magie', .9), (('S04~doors', -.10), 'tiefdroehn', .7), (('S05', .1), 'trippeln', .7), (('S05', .8), 'trippeln', .7), (('S05', 1.2), 'gebruell_kurz', .7), (('S05~whole', -.1), 'magie', .5), (('S05~whole', .2), 'trippeln', .8),
    (('S06', .3), 'herzschlag', .5), (('S06', 1.1), 'herzschlag', .5), (('S07', .2), 'schweben', .3), (('S08', .3), 'herz', .5), (('S09', .2), 'absatz', .35), (('S09', .7), 'absatz', .3), (('S09', 1.2), 'absatz', .25),
    ('S10~closed', 'magie', .7), (('S10~closed', .1), 'wusch_lang', .7), (('S10~closed', 1.15), 'licht_aus', .9), (('S10~closed', 1.17), 'bumm', .8),
    (('S11', .15), 'wind', .6), (('S11', .7), 'bumm', .8), (('S11~thing', .2), 'gebruell_lang', 1.0), (('S12', .15), 'ticken', .5), (('S12', .5), 'ticken', .6), (('S12~top', -.6), 'aufladen', .9), (('S12~top', .05), 'gong', .8), (('S12~top', .05), 'ticken', 1.0),
    (('S13', .1), 'schweben', .6), (('S13', .3), 'glitzer', .5), (('S14', .1), 'schimmer', .8), (('S14', .3), 'aufladen', 1.0), (('S14', .7), 'gebruell_kurz', .8), (('S15', .02), 'schockwelle', 1.0), (('S15', .1), 'donner', 1.0), (('S15', .3), 'monster_jaulen', 1.0),
    (('S16', .1), 'schockwelle', .8), (('S16', .15), 'tiefdroehn', 1.0), (('S16', 1.35), 'glitzer', .8), (('S17', .1), 'schweben', .5), (('S17.ende', .15), 'licht_aus', .35),
    (('S18', .05), 'fallen', .6), (('S18~sky', -.1), 'plumps', .6), (('S18~put', .05), 'ticken', .8), (('S18~put', .1), 'pling', .5), (('S19', .1), 'ticken', .5), (('S19', .55), 'ticken', .5), (('S19', 1.35), 'ticken', .6), (('S19', 1.8), 'ticken', .6), (('S19', 2.6), 'ticken', .6), (('S19', 3.1), 'ticken', .5),
    (('S20', .45), 'magie', .9), (('S20', .6), 'schimmer', .6), (('S21', .1), 'wind', .4), ('S21~watch', 'schimmer', .5), (('S24', .1), 'tropfen', .6), (('S24', .5), 'tropfen', .5),
    (('S25', .2), 'herzschlag', .7), ('S25~red', 'schrecken', .35), (('S25~red', .5), 'herzschlag', .8), (('S26', .1), 'herz', .5), (('S27.ende', .15), 'tropfen', .5), (('S27.ende', .6), 'herz', .7), (('S27.ende', 1.3), 'schimmer', .5),
]
TEPPICH = [(0.0, 'S06', 'grusel_teppich', .36), ('S06', 'S10', 'wind_teppich', .14), ('S10', 'S13', 'grusel_teppich', .38), ('S13', 'S16', 'wind_teppich', .14), ('S18', 'ENDE', 'wind_teppich', .18)]
