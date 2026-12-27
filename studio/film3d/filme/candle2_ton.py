"""Geräusche für Film 538, Teil 2 (Die dunkle Kerze)."""
DAUER_NACH = 1.5
TON = [
    (0.0, 'tuer', 1.0), (0.0, 'schrecken', .6), (.3, 'plumps', .8), (('S01~thing', 0), 'tiefdroehn', .9), (('S02', .1), 'herzschlag', .6), ('S02~dead', 'zisch', .5), (('S03', .25), 'fallen', .6), (('S03~over', -.02), 'gong', 1.0), (('S03~over', 0), 'bumm', .9), (('S04', .1), 'licht_aus', .6), (('S04', .4), 'herzschlag', .8),
    (('S05', .1), 'schnauben', .7), (('S05~sniffed', 0), 'schnauben', .7), ('S06', 'tiefdroehn', .7), ('S07', 'tropfen', .7), (('S08', .1), 'wind', .6), (('S09', .1), 'herzschlag', .5), ('S10', 'hui', .8), (('S11', .1), 'schweben', .6), ('S11~hole', 'pling', .8), (('S12', .2), 'schimmer', .6), ('S13', 'aufladen', .9), (('S13', .2), 'herzschlag', .9),
    (('S14', .1), 'uhrschlag', .9), (('S14', .7), 'uhrschlag', .8), (('S15', .1), 'wusch_lang', .9), (('S15', .25), 'bumm', 1.0), (('S15~sun', 0), 'tada', .6), (('S16', .1), 'zisch', .9), (('S17', .1), 'fallen', .6), ('S17~soft', 'boing', .8), (('S18~bite', 0), 'plumps', .8), (('S18~bite', .1), 'zisch', 1.0), (('S18~sun', .1), 'puff', 1.0),
    (('S19', .1), 'plopp', .9), ('S19~fight', 'pling', .6), (('S20', .4), 'schimmer', .7), ('S20~birthday', 'glitzer', .5), (('S21~big', -.1), 'aufladen', .5), (('S21~big', .1), 'glitzer', .8), (('S22', .1), 'plumps', .6), (('S23', .25), 'klopfen', .8), ('S23~broom', 'kratzen', .5), (('S24', .1), 'schweben', .4), ('S25~lights', 'glitzer', .5), ('S26~candle', 'herzschlag', .6), (('S27', .5), 'glitzer', .7), (('S27~waved', -.1), 'plopp', .8), (('S27~waved', .2), 'pling', 1.0),
]
TEPPICH = [(0.0, 'S15', 'grusel_teppich', .38), ('S15', 'S24', 'wind_teppich', .14), ('S24', 'ENDE', 'grillen_teppich', .28)]
