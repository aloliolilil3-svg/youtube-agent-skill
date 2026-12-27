"""Geräusche für Film 542, Teil 2 (Wer hält meine Hand?)."""
DAUER_NACH = 1.6
TON = [
    (0.0, 'schrecken', .9), (0.0, 'tiefdroehn', .9), (.15, 'zisch', .6), (.45, 'plumps', .6), (('S01~thing', 0), 'trippeln', .8), ('S01~shadows', 'donner', .5), (('S02', .2), 'knarren', .6), ('S02~everything', 'strahl', .9), ('S02~white', 'zisch', .7), (('S03', 0), 'zisch', .8), (('S04', .1), 'schweben', .7), ('S04~holding', 'herzschlag', 1.0), ('S04~hand', 'herzschlag', 1.0), (('S05', .3), 'herzschlag', .9), ('S05~slowly', 'herzschlag', 1.0),
    (('S06', 0), 'schockwelle', .7), ('S06~hat', 'pling', .5), ('S06~shaking', 'wackeln', .7), (('S07', .1), 'trippeln', .6), (('S07', .8), 'trippeln', .6), (('S08', .1), 'aufladen', .9), ('S08~mouth', 'tiefdroehn', .8), (('S09', .15), 'wusch', .9), (('S09', .7), 'bumm', .8), ('S10~coat', 'wusch', .8), ('S10~pulled', 'hui', .5), (('S11', 0), 'strahl', 1.0), (('S11', .7), 'zisch', .7), (('S11', 1.4), 'strahl', .8), (('S11', 1.9), 'herzschlag', .8),
    *[(('S12', .15 + .5 * i), 'ticken', .9) for i in range(4)], (('S13', .03), 'uhrschlag', 1.0), (('S14', .1), 'fallen', .8), (('S14', .95), 'plopp', .8), ('S14~lemon', 'pfiff', .5), (('S15', .35), 'blasen', .7), ('S15~too', 'tada', .5), *[(('S16', .1 + .45 * i), 'bumm', .5) for i in range(3)], ('S16~he', 'knarren', .5), ('S17~quiet', 'licht_aus', .5), (('S18', .3), 'plopp', .4), ('S20~dad', 'schimmer', .7), *[(('S21', .1 + .5 * i), 'absatz', .4) for i in range(4)], ('S21~mountains', 'wind', .5),
    ('S22~shadow', 'glitzer', .6), ('S22~shoulders', 'pling', .7), ('S23~lives', 'herzschlag', .7), ('S23~person', 'herzschlag', .8), (('S24', .1), 'wusch', .5), ('S24~mountains', 'schimmer', .8), ('S24.ende', 'gong', .6),
]
TEPPICH = [(0.0, 'S14', 'grusel_teppich', .30), ('S14', 'ENDE', 'wind_teppich', .14)]
