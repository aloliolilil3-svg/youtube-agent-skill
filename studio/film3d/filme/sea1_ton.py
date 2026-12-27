"""Geräusche für Film 536, Teil 1 (Seemonster)."""
DAUER_NACH = 1.0
TON = [
    (0.0, 'platsch', 1.0), (0.0, 'bumm', .7), (.15, 'schrecken', .4), (('S01~monster', 0), 'wusch', .8), (('S01~monster', .3), 'tropfen', .5), (('S02', .1), 'schockwelle', .4), ('S02~horn', 'tada', .35), (('S02~yours', .1), 'glitzer', .6),
    (('S03', .1), 'wusch_lang', .7), ('S03~worth', 'kasse', .5), (('S04', .05), 'platsch', .8), ('S04~fish', 'plopp', .7), (('S05', .1), 'platsch', .7), ('S05~guard', 'klopfen', .5), (('S06', .05), 'tiefdroehn', .8), ('S06~legend', 'tada', .6),
    (('S07', .05), 'wind', .6), ('S07~big', 'herzschlag', .7), (('S08', .1), 'absatz', .4), ('S08~blew', 'schockwelle', .5), ('S09~shook', 'bumm', 1.0), (('S09~shook', .15), 'wackeln', .9), (('S09~nothing', 0), 'wind', .5),
    (('S10', .1), 'kratzen', .6), (('S10', .6), 'kratzen', .5), ('S11', 'bonk', 1.0), (('S12', .2), 'hui', .5), ('S12~mop', 'plumps', .8), (('S13', .5), 'wackeln', .4), ('S13~hill', 'tiefdroehn', 1.0), (('S13~hill', .1), 'wackeln', .8), (('S14', .2), 'tropfen', .6), (('S14', .7), 'tropfen', .5), (('S14~wells', .55), 'platsch', .9),
    (('S15', .1), 'hui', .4), ('S15~sneezed', 'puff', 1.0), (('S15~lighthouse', .1), 'knarren', 1.0), (('S15~lighthouse', .95), 'bumm', 1.0), (('S15~lighthouse', 1.0), 'scheppern', .5), (('S16', .1), 'boing', .4), (('S17', .1), 'kratzen', .5), ('S17~wrote', 'papier', .7), (('S17~wrote', .5), 'kratzen', .5),
    ('S18~always', 'herzschlag', .6), (('S19', .1), 'licht_aus', .7), ('S19~black', 'tiefdroehn', 1.0), (('S20', .05), 'platsch', 1.0), (('S20', .1), 'schockwelle', .8), ('S20~eaten', 'tropfen', .5), (('S21~bite', -.08), 'plumps', 1.0), (('S21~bite', -.05), 'platsch', .9), (('S22~two', -.05), 'plumps', 1.0), (('S22~two', 0), 'platsch', .9),
    (('S23', .1), 'tiefdroehn', .9), (('S23~chew', -.6), 'bumm', .9), (('S23~chew', -.4), 'platsch', .8), (('S24~pointed', -.1), 'wusch', .8), (('S24~pointed', 0), 'bonk', .8), (('S25', .1), 'tiefdroehn', .8), ('S25~kid', 'schrecken', .7), ('S25~mop', 'bumm', 1.0),
]
TEPPICH = [(0.0, 'S07', 'wind_teppich', .20), ('S07', 'S09', 'wind_teppich', .15), ('S10', 'S14', 'wind_teppich', .18), ('S14', 'S17', 'wind_teppich', .15), ('S17', 'S19', 'grillen_teppich', .30), ('S19', 'ENDE', 'grusel_teppich', .40)]
