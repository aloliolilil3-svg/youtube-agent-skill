"""Geräusche für Film 510 Teil 1 (Der Tintenmann)."""
DAUER_NACH = 1.3
TON = [
    (0.0, 'schrecken', .9), (.05, 'papier', .8), ('S01~name', 'kratzen', .6),
    ('S02~writes', 'kratzen', .8), (('S02~writes', .35), 'tropfen', .7), (('S02~never', 0), 'platsch', .9), (('S02~never', .30), 'plopp', .7),
    ('S03~photos', 'wusch', .6), ('S03~blank', 'puff', .9), (('S04', .05), 'boing', .4), ('S04~forgets', 'aufladen', .35),
    (('S05', .05), 'stein', .5), ('S05~inkman', 'stein', .6), ('S05~knocks', 'klopfen', 1.0), (('S05~knocks', .7), 'klopfen', .8),
    (('S06', .0), 'tiefdroehn', .6), ('S06~no', 'schrecken', .55), ('S07~what', 'kratzen', .7),
    (('S08', .05), 'klirr', .4), (('S08', .25), 'ticken', .8), ('S08~sunrise', 'schimmer', .6),
    (('S09', .1), 'kratzen', .6), (('S09', 1.2), 'papier', .7),
    (('S10', .05), 'papier', .8), ('S10~name', 'kratzen', .8), ('S11~hates', 'platsch', .9), (('S11~hates', .3), 'puff', .5),
    (('S12', .0), 'klopfen', .5), ('S13~whole', 'hui', .8), (('S13~house', .1), 'bumm', .9), (('S13~house', .3), 'papier', .6),
    (('S14', .1), 'wind', .6), ('S14~eight', 'boing', .4),
    (('S15', .05), 'papier', .8), ('S15~polite', 'pling', .5), (('S16', .0), 'schweben', .4),
    ('S17~stutter', 'plopp', .8), (('S17~stutter', .25), 'plopp', .7), (('S17~stutter', .5), 'plopp', .6), ('S18~name', 'plopp', .7), ('S18~forever', 'plumps', .7),
    ('S19~everybody', 'trippeln', .6), ('S19~finishes', 'plopp', .5), ('S20~sets', 'klirr', .4), ('S20~plate', 'klirr', .6), ('S21~know', 'herz', .5),
    ('S22~knocked', 'klopfen', 1.0), (('S22~knocked', .7), 'klopfen', 1.0), ('S23~bent', 'knarren', 1.0), ('S23~down', 'tiefdroehn', .6),
    (('S24', .0), 'schrecken', .5), (('S24', .2), 'kratzen', .8), (('S25', .1), 'herzschlag', .9), ('S25~breath', 'blasen', .5),
]
TEPPICH = [(0.0, 'S09', 'wind_teppich', .30), ('S12', 'S15', 'wind_teppich', .35), ('S22', 'ENDE', 'wind_teppich', .30)]
