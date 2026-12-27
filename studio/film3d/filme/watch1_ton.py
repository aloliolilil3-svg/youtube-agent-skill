"""Geräusche für Film 548, Teil 1 (Alien-Uhr). Jede Drehung klackt, jede Verwandlung hat denselben Klang, jedes Monster schreit."""
DAUER_NACH = 1.3
V = lambda a, d=0: [((a, d - .10), 'aufladen', .45), ((a, d), 'blitz_zing', .9), ((a, d + .02), 'schockwelle', .8)]
TON = [
    (0.0, 'gebruell_kurz', 1.0), (0.0, 'blitz_zing', .8), (.95, 'bumm', 1.0), (1.05, 'gebruell_kurz', .9), (1.13, 'schockwelle', .8),
    (('S02', .25), 'ticken', .9), ('S02~triangle', 'ticken', .9), (('S02~pick', .05), 'pling', .6),
    (('S03', .05), 'schnauben', .7), (('S03~monster', -.28), 'wusch', .7), (('S03~monster', -.18), 'bumm', 1.0), (('S03~monster', .10), 'monster_jaulen', .6),
    (('S04', .05), 'monster_knurren', .8), (('S04', .75), 'schockwelle', 1.0), (('S04', .77), 'donner', .9), (('S04', .85), 'gebruell_kurz', .8),
    (('S05', .1), 'tiefdroehn', .5), (('S05', .5), 'ticken', .5), (('S05', .95), 'ticken', .5), ('S05~top', 'herzschlag', .8), (('S05~top', .7), 'herzschlag', .8), ('S05~must', 'schrecken', .5),
    (('S06', .1), 'wind', .4), ('S06~watch', 'schimmer', .5), (('S07.ende', -.1), 'wind', .35), (('S08', .4), 'herz', .4), (('S09', .1), 'tropfen', .6), (('S09', .55), 'tropfen', .5),
    (('S10~ripped', -.10), 'donner', 1.0), ('S10~ripped', 'blitz_zing', .7), (('S10~ripped', .15), 'tiefdroehn', .9), (('S11', .1), 'fallen', .6), (('S11', .55), 'schockwelle', 1.0), (('S11', .57), 'bumm', 1.0), (('S11', .60), 'stein', .7), (('S11', 1.0), 'gebruell', 1.0),
    (('S12~triangle', -.10), 'ticken', 1.0), *V('S13', .28), (('S13', .50), 'gebruell_kurz', .9), (('S14~back', -.45), 'wusch_lang', .7), (('S14~back', -.25), 'bumm', 1.0), (('S14~back', -.05), 'monster_jaulen', .9), (('S14~back', .1), 'wusch_lang', .6),
    (('S15', .15), 'bumm', .9), (('S15', .85), 'bumm', 1.0), (('S15', 1.35), 'gebruell', 1.0), (('S15', 2.1), 'bumm', .8), ('S16~turned', 'ticken', 1.0), (('S16~again', -.05), 'wusch', .8),
    *V('S17', .16), (('S17', .30), 'feuerwerk', .5), (('S17', .45), 'wusch', .8), (('S17', .80), 'wusch_lang', .8), (('S17', 1.16), 'schockwelle', 1.0), (('S17', 1.18), 'donner', .9), (('S17', 1.25), 'monster_jaulen', .9),
    (('S18', .15), 'hui', .4), (('S18', .55), 'absatz', .4), (('S18', 1.0), 'absatz', .4), (('S19', .2), 'schimmer', .4),
    (('S20', .1), 'tiefdroehn', .8), ('S20~dark', 'licht_aus', .9), (('S20~dark', .6), 'wind', .6), (('S21', .05), 'bumm', 1.0), (('S21', .45), 'gebruell_lang', 1.0),
    (('S22', .15), 'ticken', .8), (('S22', .55), 'ticken', .9), (('S22', .95), 'ticken', .9), (('S22', 1.35), 'ticken', 1.0), (('S22', 1.0), 'aufladen', .7), *V('S23', .12), (('S23', .45), 'gebruell_kurz', 1.0),
    (('S24~hit', -.20), 'wusch', .9), (('S24~hit', .06), 'schockwelle', 1.0), (('S24~hit', .06), 'bumm', 1.0), (('S24~hit', .08), 'donner', 1.0), (('S25', .16), 'schockwelle', 1.0), (('S25', .17), 'bumm', 1.0), (('S25', .2), 'stein', .9), (('S25', .35), 'rauch', .5),
    (('S26', .15), 'glitzer', .4), (('S26', .5), 'plumps', .5), (('S27', .15), 'licht_aus', .4), (('S27', .42), 'licht_aus', .45), (('S27', .69), 'licht_aus', .5), (('S27', .96), 'licht_aus', .55), (('S27', 1.3), 'herzschlag', .9),
    (('S28', -.1), 'herzschlag', .9), (('S28', .5), 'gebruell_lang', 1.0), (('S28', .95), 'ticken', .9), (('S28.ende', .85), 'tiefdroehn', 1.0),
]
TEPPICH = [(0.0, 'S06', 'grusel_teppich', .32), ('S06', 'S10', 'wind_teppich', .16), ('S10', 'S18', 'grusel_teppich', .30), ('S18', 'S20', 'wind_teppich', .10), ('S20', 'ENDE', 'grusel_teppich', .42)]
