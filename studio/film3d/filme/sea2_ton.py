"""Geräusche für Film 536, Teil 2 (Seemonster)."""
DAUER_NACH = 1.3
TON = [
    (0.0, 'schrecken', .7), (0.0, 'wusch_lang', .8), (('S01~monster', 0), 'fallen', .8), (('S01~ate', 0), 'tiefdroehn', .7), (('S02', -.08), 'platsch', 1.0), ('S02~bathtub', 'plopp', .8), (('S03', .1), 'schockwelle', .7), (('S03', .15), 'platsch', 1.0), (('S03~blocked', 0), 'licht_aus', .7),
    (('S04', .05), 'tiefdroehn', .8), (('S05', .1), 'tropfen', .5), (('S06', .1), 'aufladen', .7), ('S06~mouth', 'wind', .8), (('S06~Pia', 0), 'wusch', .7), (('S07', .1), 'absatz', .4), ('S08', 'bonk', .9), (('S09', .15), 'wusch', .7), (('S09~blew', 0), 'schockwelle', .7), (('S09~blew', .1), 'tada', .4),
    (('S10', .35), 'tropfen', .7), (('S11', .1), 'tiefdroehn', 1.0), ('S11~took', 'wackeln', .9), (('S11~took', .1), 'wind', .8), (('S12~blinked', -.1), 'plopp', 1.0), (('S12~blinked', .15), 'plopp', .8), (('S13', .4), 'schimmer', .8), ('S13~smile', 'glitzer', .6), (('S14', .05), 'wackeln', .8), ('S14~birthday', 'schimmer', .5),
    (('S15', .4), 'hui', .5), ('S15~on', 'bumm', .5), (('S16', .1), 'wind', .8), (('S16', .2), 'platsch', .7), (('S16~put', .05), 'fallen', .4), (('S16~put', .32), 'bumm', 1.0), (('S16~put', .34), 'platsch', 1.0), (('S17', .1), 'schweben', .5), ('S17~fight', 'pling', .6),
    (('S18', .05), 'aufladen', .5), *[(('S18', .10 + .13 * i), 'plopp', .8) for i in range(9)], (('S18~very', .1), 'platsch', .9), ('S18~legend', 'tropfen', .6), (('S19', .4), 'hui', .5), ('S19~hat', 'glitzer', .7), (('S20', .3), 'plumps', .7),
    (('S21', .3), 'platsch', .4), ('S21~cried', 'platsch', .5), (('S22', .4), 'klopfen', .4), ('S22~ground', 'herzschlag', .8), (('S23', .2), 'herzschlag', .5), ('S24', 'tiefdroehn', .7), ('S25~baby', 'pling', .8), (('S26', .05), 'wind', .6), ('S26~mountains', 'tiefdroehn', 1.0), (('S26~opened', -.1), 'schrecken', .7), (('S26~opened', 0), 'bumm', 1.0), (('S26~opened', .5), 'wackeln', .7),
]
TEPPICH = [(0.0, 'S10', 'grusel_teppich', .35), ('S11', 'S19', 'wind_teppich', .22), ('S19', 'S21', 'wind_teppich', .15), ('S21', 'ENDE', 'grillen_teppich', .30)]
