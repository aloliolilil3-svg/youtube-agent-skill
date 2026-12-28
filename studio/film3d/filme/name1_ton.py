"""Geräusche zu „As Big as Your NAME“ Teil 1 (552) – ohne Musik."""
DAUER_NACH = 2.0
TON = [
    (0.0, 'schrecken', .7), (0.0, 'fallen', .4), (.36, 'bumm', 1.0), (.38, 'schockwelle', .7), (.45, 'stein', .5), (.8, 'trippeln', .35), (1.36, 'tiefdroehn', .8), (1.38, 'bumm', .8), ('S01~name', 'gong', .4),
    (('S02', .05), 'plopp', .6), (('S02', .2), 'stein', .5), ('S02~tall', 'hui', .4), ('S03', 'tiefdroehn', .7), ('S03~king', 'gong', .6),
    ('S04', 'ticken', .45), ('S04~nobody', 'herzschlag', .4), ('S05', 'pling', .35), ('S06', 'klirr', .22), (('S06', .5), 'schimmer', .3),
    ('S07', 'wusch', .3), ('S07~name', 'glitzer', .5), ('S07~disappear', 'kaelte', .45), ('S08', 'licht_aus', .6), (('S08', .4), 'herzschlag', .6), ('S09', 'kaelte', .55), (('S09', .7), 'herzschlag', .7), (('S09.ende', -.2), 'schweben', .4),
    ('S10', 'bumm', .7), ('S10~law', 'gong', .75), ('S11', 'wusch', .35), (('S11', .2), 'klatschen_', .01), ('S11~name', 'scheppern', .4), ('S12', 'aufladen', .5), ('S12~orvo', 'schockwelle', .6),
    ('S13', 'wind', .5), ('S13~crown', 'reissen_', .01), ('S13~ripped', 'donner', .85), ('S13~clouds', 'wind', .5), ('S14', 'schweben', .4), ('S14~smaller', 'hui', .4), (('S14~smaller', .3), 'plopp', .5), ('S14~day', 'plopp', .4),
    ('S15', 'licht_aus', .6), (('S15', .1), 'monster_knurren', .75), ('S15~dark', 'tiefdroehn', .8), (('S15~dark', .1), 'herzschlag', .7), ('S16', 'schrecken', .6), (('S16', .8), 'herz', .5), ('S16~screamed', 'schrecken', .7),
    ('S17', 'gebruell_kurz', 1.0), (('S17', .08), 'bumm', .8), ('S18', 'aufladen', .5), (('S18', .2), 'bumm', .7), (('S18', .75), 'bumm', .8), (('S18', 1.3), 'bumm', .9), ('S18~bigger', 'gebruell', .85),
    (('S19', .3), 'knarren', .7), ('S19~roof', 'stein', .9), (('S19~roof', .1), 'bumm', .95), (('S19~roof', .25), 'gebruell_lang', .95), ('S20', 'bumm', .7), (('S20', .35), 'bumm', .75), (('S20', .7), 'bumm', .8), (('S20', 1.05), 'scheppern', .4),
    ('S21', 'monster_knurren', .7), (('S21', .8), 'bumm', .6), ('S21~smaller', 'herzschlag', .7), (('S21.ende', -.1), 'bumm', .7), ('S22', 'tiefdroehn', .7), ('S22~bent', 'knarren', .6), ('S22~opened', 'monster_knurren', .95), (('S22~mouth', .1), 'herzschlag', .8),
    ('S23~Pip', 'glitzer', .7), ('S23~Pip', 'gong', .35), (('S24', .28), 'schockwelle', .8), (('S24', .3), 'hui', .6), (('S24', .55), 'stein', .5), (('S24', 1.2), 'bumm', .8), (('S24', 1.5), 'herzschlag', .7),
]
TON = [q for q in TON if not q[1].endswith('_')]
TEPPICH = [(0.0, 'S04', 'wind_teppich', .30), ('S04', 'S10', 'grillen_teppich', .16), ('S10', 'S15', 'wind_teppich', .32), ('S15', 'ENDE', 'grusel_teppich', .34)]
