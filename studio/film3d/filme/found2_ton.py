"""Geräusche für Film 530 Teil 2 (Der Zähler)."""
DAUER_NACH = 1.4
TON = [
    (0.0, 'schrecken', .8), (.05, 'tiefdroehn', .7), (.5, 'knarren', .7), (('S02', .0), 'trippeln', .8), (('S02~took', .25), 'bumm', 1.0), (('S02~took', .3), 'stein', .7),
    (('S03', .05), 'hui', .5), ('S03~rules', 'schimmer', .5), ('S04~plays', 'pling', .4), ('S04~stay', 'tiefdroehn', .5), ('S05~plays', 'glitzer', .7),
    ('S06~hundred', 'stein', .5), ('S06~nobody', 'ticken', .6), (('S07', .15), 'puff', .4), ('S07~counted', 'schweben', .4),
    ('S08~one', 'plopp', .8), ('S08~two', 'plopp', .85), ('S08~three', 'plopp', .9), (('S09', .0), 'stein', .9), ('S09~froze', 'kaelte', .7),
    (('S10', .1), 'wackeln', .7), ('S10~ran', 'wusch', .7), (('S10~ran', .1), 'bumm', .7), (('S10~ran', .4), 'bumm', .6), (('S10~ran', .7), 'bumm', .5),
    ('S11~terrible', 'boing', .7), (('S12', .1), 'scheppern', .6), (('S13', .1), 'platsch', .6), ('S14~touched', 'plopp', .6), ('S14~found', 'pling', .9),
    ('S15~off', 'knarren', .9), (('S15~off', .4), 'schimmer', .5), (('S16', .1), 'wusch', .7), (('S16', .45), 'plumps', .8), ('S16~boy', 'herz', .7),
    ('S17~home', 'trippeln', .5), ('S17~forgot', 'wind', .5), ('S18~counting', 'kratzen', .7), (('S18~counting', .35), 'kratzen', .6),
    (('S19', .1), 'magie', .7), ('S19~running', 'trippeln', .9), (('S19~running', .3), 'glitzer', .6), ('S20~tom', 'tada', .7), (('S21', .1), 'pling', .5), (('S21', .7), 'hui', .7),
    ('S22~nobody', 'herz', .5), ('S23~hiding', 'boing', .6), ('S23~way', 'knusper', .7), (('S24', .05), 'knusper', .7), ('S24~tuesday', 'pling', .7),
]
TEPPICH = [(0.0, 'S17', 'wind_teppich', .28), ('S17', 'S18', 'grillen_teppich', .3), ('S18', 'S23', 'wind_teppich', .22)]
