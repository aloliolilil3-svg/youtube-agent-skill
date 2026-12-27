"""Geräusche für Film 510 Teil 2 (Der Tintenmann)."""
DAUER_NACH = 1.6
TON = [
    (0.0, 'schrecken', .9), (.05, 'herzschlag', .8), ('S01~word', 'tropfen', .8), ('S01~gone', 'platsch', .6),
    ('S02~pen', 'papier', .7), (('S03', .0), 'plopp', .9), ('S04~wrote', 'kratzen', .9), (('S04~wrote', .4), 'tropfen', .5),
    (('S05', .0), 'plopp', .9), ('S06~waited', 'ticken', .7), ('S07~one', 'uhrschlag', .8), ('S07~still', 'kratzen', .8), (('S07~still', .4), 'kratzen', .7),
    (('S08', .0), 'uhrschlag', .5), ('S08~sat', 'knarren', .9), (('S08~sat', .3), 'boing', .5), (('S09', .0), 'uhrschlag', .5), ('S09~tea', 'klirr', .5), (('S09~tea', .3), 'zisch', .3),
    (('S10', .0), 'uhrschlag', .5), ('S10~sweating', 'tropfen', .9), (('S10~sweating', .3), 'tropfen', .8), (('S10~sweating', .6), 'tropfen', .7), ('S11~pink', 'schimmer', .8),
    (('S12', .1), 'aufladen', .5), ('S12~does', 'papier', .7), ('S13~finished', 'schrecken', .6), ('S14~mark', 'pling', .4), ('S14~wrote', 'kratzen', 1.0),
    ('S15~not', 'boing', .5), (('S16', .05), 'tiefdroehn', .7), ('S16~hates', 'scheppern', .5), (('S16~hates', .2), 'platsch', .8),
    ('S17~opened', 'knarren', .9), ('S17~mouth', 'wusch', .7), ('S17~ate', 'hui', .9), (('S17~ate', .4), 'bumm', 1.0), (('S17~ate', .55), 'papier', .7),
    (('S18', .05), 'plopp', 1.0), ('S18~pen', 'plopp', 1.0), ('S18~shoes', 'plopp', 1.0), (('S18~shoes', .5), 'tiefdroehn', .5),
    ('S19~names', 'papier', .9), ('S19~flew', 'wusch_lang', .8), ('S19~out', 'glitzer', .8), ('S20~seven', 'bumm', .7), (('S20~seven', .1), 'plopp', .9), (('S20~seven', .4), 'tada', .6),
    (('S21', .1), 'schimmer', .6), ('S22~plate', 'klirr', .5), (('S23', .1), 'herz', .8), (('S24', .15), 'plopp', .7), (('S24', .57), 'plopp', .7), (('S24', .99), 'plopp', .7),
    ('S25~whole', 'ticken', .8), (('S26.ende', .12), 'tada', .9), (('S26.ende', .15), 'glitzer', .7),
]
TEPPICH = [(0.0, 'S11', 'wind_teppich', .28)]
