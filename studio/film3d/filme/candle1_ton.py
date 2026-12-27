"""Geräusche für Film 538, Teil 1 (Die dunkle Kerze)."""
DAUER_NACH = 1.0
TON = [
    (0.0, 'puff', 1.0), (0.0, 'aufladen', .7), (.05, 'wusch', .8), (('S01~lights', .05), 'zisch', .7), (('S01~itself', 0), 'glitzer', .6), (('S02', .1), 'wind', .6), *[(('S03', .05 + .14 * i), 'puff', .5) for i in range(5)], (('S03', .8), 'puff', .8), (('S03', 1.15), 'bumm', .7), ('S04~cook', 'plopp', .7),
    (('S05', .1), 'puff', .6), ('S05~guard', 'absatz', .7), (('S06', .15), 'aufladen', .7), (('S06', .25), 'bumm', .9), ('S06~town', 'tada', .5), (('S07', .1), 'schweben', .6), ('S07~bright', 'schimmer', .8), (('S08', .1), 'uhrschlag', .5), (('S08~stayed', 0), 'zisch', .5), (('S08~stayed', .5), 'schimmer', .5),
    (('S09', .1), 'absatz', .5), ('S10', 'bonk', 1.0), (('S11', .2), 'hui', .5), ('S11~broom', 'klopfen', .8), (('S12~morning', -.1), 'schrecken', .5), (('S12~morning', 0), 'wusch', .9), (('S12~morning', .2), 'boing', .7), (('S13', .05), 'pling', .6), (('S13~whole', 0), 'schimmer', .8), (('S13~whole', .3), 'herzschlag', .6),
    (('S14~melted', -.6), 'fallen', .4), (('S14~melted', 0), 'platsch', .9), (('S15', .1), 'boing', .4), (('S16', .3), 'glitzer', .5), (('S17', .1), 'trippeln', .5), (('S17~warm', -.2), 'schimmer', .7), (('S18', .05), 'tiefdroehn', 1.0), (('S18', .3), 'bumm', .9), (('S19', .3), 'wind', .8),
    (('S20~breath', -.7), 'wind', 1.0), *[(('S20~breath', -.35 + .06 * i), 'zisch', .6) for i in range(5)], (('S21~two', -.1), 'wusch', .9), (('S21~two', .1), 'zisch', .8), (('S22~out', .05), 'puff', 1.0), (('S22~out', .1), 'licht_aus', .7), (('S23~pointed', -.1), 'wusch', .8), (('S23~pointed', 0), 'bonk', .8), ('S24', 'absatz', .6), (('S25', .1), 'tiefdroehn', .9), ('S25~light', 'schrecken', .7), (('S25~anyway', 0), 'bumm', 1.0),
]
TEPPICH = [(0.0, 'S08', 'wind_teppich', .20), ('S09', 'S17', 'wind_teppich', .12), ('S18', 'ENDE', 'grusel_teppich', .40)]
