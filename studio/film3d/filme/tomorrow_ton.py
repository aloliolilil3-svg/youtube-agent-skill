"""Geräusche für Film 532 (Der Morgen-Automat)."""
DAUER_NACH = 1.5
TON = [
    (0.0, 'schrecken', .6), (.05, 'wusch_lang', .8), (('S01~town', .12), 'bonk', .9), ('S01~helmet', 'plopp', .5),
    (('S02', .1), 'aufladen', .5), ('S02~knows', 'glitzer', .6), ('S03~coin', 'muenze', 1.0), (('S03~coin', .5), 'klopfen', .5), ('S03~tomorrow', 'pling', .6),
    (('S04', .35), 'puff', .7), ('S04~rained', 'platsch', .7), (('S04~rained', .1), 'donner', .5), ('S05~rod', 'hui', .5), ('S05~stole', 'wusch', 1.0), (('S05~stole', .3), 'boing', .7),
    (('S06', .28), 'bonk', 1.0), (('S07', .28), 'bonk', 1.0), (('S08', .28), 'bonk', 1.0), ('S08~dog', 'pling', .4),
    ('S09~coin', 'muenze', 1.0), ('S09~glove', 'plumps', .9), ('S10~glove', 'boing', .5), (('S11', .15), 'schweben', .6), ('S11~up', 'schrecken', .5),
    (('S12', .05), 'wusch_lang', .9), ('S12~town', 'tiefdroehn', .7), (('S13', .05), 'trippeln', .8), ('S13~knees', 'klopfen', .5), (('S13~knees', .35), 'klopfen', .5),
    ('S14~never', 'plumps', .5), (('S15~cold', -.45), 'hui', .4), (('S15~cold', .0), 'puff', 1.0), (('S15~cold', .05), 'tropfen', .6), (('S16', .05), 'wusch_lang', .9), ('S16~closer', 'herzschlag', .8),
    ('S17~jumped', 'boing', .8), ('S17~missed', 'wusch', 1.0), ('S18~baker', 'bonk', 1.0), ('S18~mayor', 'bonk', 1.0), ('S18~dog', 'bonk', 1.0), (('S18~dog', .1), 'hui', .6),
    ('S19~glove', 'plopp', 1.0), (('S19~glove', .1), 'glitzer', .9), ('S20~cookie', 'pling', .6), (('S21', .1), 'absatz', .4), ('S21~machine', 'wackeln', .6),
    (('S22~door', -.25), 'knarren', 1.0), ('S22~grandma', 'schimmer', .6), ('S22~telescope', 'klirr', .4), ('S23~catch', 'pling', .8), (('S24~bigger', -.05), 'bumm', 1.0),
    (('S25', .05), 'tiefdroehn', .9), ('S25~moon', 'schrecken', .7), (('S25~moon', .3), 'bumm', .7),
]
TEPPICH = [(0.0, 'S03', 'wind_teppich', .28), ('S04~rained', 'S05', 'regen_teppich', .6), ('S06', 'S15', 'wind_teppich', .22), ('S16', 'ENDE', 'wind_teppich', .28)]
