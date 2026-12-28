"""Geräusche für 548, Teil 1 (Film mit Dialogen). Jede Drehung klackt, jede Verwandlung hat denselben Klang, jedes Monster schreit."""
DAUER_NACH = 1.5
V = lambda a, d=0: [((a, d - .10), 'aufladen', .45), ((a, d), 'blitz_zing', .9), ((a, d + .02), 'schockwelle', .8)]
TON = [
    (0.0, 'blitz_zing', .8), (0.0, 'schockwelle', .7), (('S01.ende', .02), 'gebruell_kurz', 1.0), (('S01.ende', .18), 'schockwelle', .9), (('S01.ende', .20), 'bumm', 1.0), (('S02', -.30), 'stein', .6),
    (('S02.ende', .15), 'wusch', .7), (('S02.ende', .47), 'bumm', 1.0), (('S02.ende', .60), 'monster_jaulen', .8),
    (('S03', -.15), 'hui', .4), (('S03', .9), 'absatz', .4), (('S03', 1.9), 'absatz', .4), (('S04~one', .06), 'ticken', .9), (('S04~one', .56), 'ticken', .9),
    (('S05~at', .3), 'ticken', .5), (('S05~at', .7), 'ticken', .5), (('S05~top', .0), 'herzschlag', .8), (('S06', -.06), 'wusch', .6), (('S06.ende', .05), 'herzschlag', .6),
    (('S07', -.8), 'wind', .4), (('S07', -.4), 'schimmer', .5), (('S09.ende', .15), 'tropfen', .6), (('S09.ende', .55), 'tropfen', .5),
    (('S09.ende', 1.07), 'donner', 1.0), (('S09.ende', 1.10), 'blitz_zing', .7), (('S10', -.30), 'monster_knurren', .8), (('S10.ende', .02), 'gebruell_kurz', .9),
    (('S11', .1), 'bumm', .7), (('S11~big', .25), 'ticken', 1.0), (('S11.ende', .05), 'wusch', .8), *V('S12', -.26), (('S12', .0), 'feuerwerk', .5), (('S12.ende', -.05), 'wusch_lang', .8), (('S12.ende', .20), 'schockwelle', 1.0), (('S12.ende', .22), 'donner', .9), (('S12.ende', .35), 'monster_jaulen', .9),
    (('S13', -.2), 'hui', .4), (('S13', .6), 'absatz', .4), (('S13.ende', .2), 'tiefdroehn', .8), (('S13.ende', .67), 'licht_aus', .9), (('S14', .1), 'wind', .5), (('S14', 1.0), 'tiefdroehn', .5),
    (('S14.ende', .12), 'bumm', 1.0), (('S14.ende', .22), 'gebruell_kurz', 1.0), (('S15', -.1), 'tiefdroehn', .6), (('S15.ende', .05), 'monster_knurren', .7),
    (('S16.ende', -.24), 'ticken', .8), (('S16.ende', -.08), 'ticken', .9), (('S16.ende', .08), 'ticken', 1.0), (('S16.ende', .24), 'ticken', 1.0), *V('S17', -.40), (('S17.ende', .05), 'gebruell_kurz', .5),
    (('S18', -.10), 'monster_knurren', .5), (('S18.ende', .10), 'wusch', .9), (('S18.ende', .36), 'schockwelle', 1.0), (('S18.ende', .36), 'bumm', 1.0), (('S18.ende', .38), 'donner', 1.0), (('S18.ende', 1.08), 'schockwelle', 1.0), (('S18.ende', 1.09), 'bumm', 1.0), (('S18.ende', 1.12), 'stein', .9), (('S18.ende', 1.4), 'rauch', .5),
    (('S19', -.35), 'glitzer', .4), (('S19~they', .06), 'licht_aus', .4), (('S19~they', .28), 'licht_aus', .45), (('S19~they', .50), 'licht_aus', .5), (('S19~they', .72), 'licht_aus', .55),
    (('S20', -.25), 'bumm', .9), (('S20.ende', .1), 'monster_lachen', .7), (('S21', -.1), 'herzschlag', .9), (('S21', .6), 'herzschlag', .9), (('S21.ende', .15), 'gebruell_lang', 1.0), (('S21.ende', .5), 'tiefdroehn', 1.0),
]
TEPPICH = [(0.0, ('S03', -.3), 'grusel_teppich', .28), (('S03', -.3), ('S07', -.85), 'wind_teppich', .12), (('S07', -.85), ('S09.ende', .85), 'grillen_teppich', .14), (('S09.ende', .85), ('S13', -.3), 'grusel_teppich', .30), (('S13', -.3), ('S13.ende', .1), 'wind_teppich', .10), (('S13.ende', .1), 'ENDE', 'grusel_teppich', .40)]
