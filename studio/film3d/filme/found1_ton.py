"""Geräusche für Film 530 Teil 1 (Der Zähler)."""
DAUER_NACH = 1.3
TON = [
    (0.0, 'schrecken', .8), (.05, 'tiefdroehn', .7), (.5, 'knarren', .6), (('S01~gone', -.05), 'wusch', .9), (('S01~gone', .1), 'plopp', .9), (('S01~gone', .5), 'scheppern', .5),
    (('S02', .1), 'wind', .4), ('S03~moon', 'tiefdroehn', .7), ('S03~counter', 'stein', .6), ('S03~comes', 'bumm', .7),
    (('S04', .05), 'knarren', .8), ('S04~counts', 'kratzen', .7), (('S04~counts', .35), 'kratzen', .6), (('S04~counts', .7), 'kratzen', .6),
    (('S05~everybody', -.1), 'scheppern', .9), (('S05~everybody', .1), 'wusch', .7), ('S06~keeps', 'papier', .7), (('S06~keeps', .1), 'magie', .5),
    (('S07', .1), 'tada', .4), (('S08', .0), 'klingeln', .9), (('S08', .5), 'klingeln', .8), (('S08', 1.0), 'klingeln', .7), (('S09', .1), 'trippeln', .6), (('S09', .4), 'plumps', .8),
    (('S10~tom', -.2), 'wusch', .9), (('S10~tom', .05), 'schrecken', .4), (('S11', .2), 'tuer', .5), ('S11~asleep', 'schnauben', .4), ('S12~problem', 'herz', .6),
    (('S13', .1), 'hui', .5), (('S13', .5), 'hui', .4), (('S14~open', .0), 'bonk', 1.0), (('S15~drives', -.1), 'wusch_lang', .9), (('S15~drives', .1), 'wind', .6),
    ('S16~sat', 'plumps', 1.0), ('S16~twice', 'plumps', .9), (('S17~lamp', -.25), 'licht_aus', .7), ('S17~lamp', 'schimmer', .7), ('S18~trumpet', 'tada', .7),
    ('S19~baker', 'wusch', .6), (('S19~baker', .15), 'klingeln', .7), ('S19~teacher', 'wusch', .6), ('S19~dog', 'wusch', .6), (('S19~dog', .15), 'pling', .5),
    ('S20~trumpet', 'tada', 1.0), (('S20~ear', .0), 'schockwelle', .5), (('S21', .1), 'stein', .6), (('S21', .7), 'stein', .6),
    (('S22', .1), 'wind', .6), ('S22~quiet', 'herzschlag', .7), (('S23', .05), 'knarren', .9), ('S23~one', 'schrecken', .8), ('S23~left', 'tiefdroehn', .8),
]
TEPPICH = [(0.0, 'S14', 'wind_teppich', .28), ('S17', 'ENDE', 'wind_teppich', .30)]
