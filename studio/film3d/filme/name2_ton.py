"""Geräusche zu „As Big as Your NAME“ Teil 2 (552) – ohne Musik."""
DAUER_NACH = 2.0
TON = [
    (0.0, 'gebruell_kurz', 1.0), (0.0, 'schockwelle', .6), (.55, 'monster_knurren', .5), ('S01~name', 'glitzer', .5), ('S02', 'schockwelle', .7), (('S02', .1), 'hui', .6), (('S02', .5), 'stein', .5), ('S02~house', 'bumm', .7),
    ('S03', 'monster_jaulen', .45), ('S04', 'schimmer', .4), ('S04~sleep', 'schweben', .4), ('S05', 'knarren', .5), ('S05~claw', 'klirr', .3), ('S06~ribbon', 'gong', .5), (('S06.ende', -.3), 'herzschlag', .6), ('S07', 'wusch', .35), ('S07~ribbon', 'klirr', .3), ('S07~teacup', 'herzschlag', .6), ('S08', 'herzschlag', .8), (('S08', .2), 'traene_', .01),
    ('S09', 'bumm', .7), ('S09~no', 'schrecken', .4), ('S09~king', 'scheppern', .5), ('S10', 'kaelte', .5), ('S10~forget', 'schweben', .5), ('S10~name', 'licht_aus', .6), ('S11', 'gebruell_kurz', .85), (('S11', .1), 'bumm', .6), (('S11', .65), 'bumm', .7), (('S11', 1.2), 'bumm', .8), ('S11~new', 'gebruell', .7),
    ('S12', 'tiefdroehn', .8), (('S12', .3), 'bumm', .75), (('S12', 1.1), 'bumm', .85), (('S12', 1.9), 'bumm', .95), ('S12~sky', 'donner', .8), ('S13', 'schockwelle', .8), ('S13', 'donner', .7), ('S14', 'wind', .5), ('S14~foot', 'knarren', .7), ('S14~over', 'fallen', .5), (('S14.ende', -.2), 'herzschlag', .7),
    ('S15', 'aufladen', .7), ('S15~loud', 'herzschlag', .6), ('S16', 'bumm', .8), ('S16~Rosa', 'schockwelle', .9), ('S16~Rosa', 'gong', .6), ('S17', 'wusch', .4), (('S17', .15), 'glitzer', .4), ('S18', 'wusch', .4), (('S18', .15), 'glitzer', .4), ('S19', 'hui', .5), (('S19', .1), 'schockwelle', .5), ('S19~city', 'schockwelle', .6),
    ('S20', 'monster_knurren', .7), ('S20~smaller', 'gebruell_lang', .95), (('S20.ende', -.1), 'schockwelle', .8), ('S21', 'plopp', .3), (('S21', .05), 'magie', .7), ('S21~mom', 'schimmer', .6), (('S21~mom', .3), 'glitzer', .5),
    ('S22', 'tiefdroehn', .6), ("S22~name", 'schrecken', .5), ('S22~anymore', 'hui', .6), ('S23', 'bumm', .7), (('S23', .05), 'hui', .4), ('S24', 'plumps', .7), ('S25', 'plopp', .8), (('S25', .2), 'pfiff', .3),
    ('S26', 'fallen', .4), ('S26~teacup', 'klirr', .6), ('S26~teacup', 'bumm', .6), (('S26~teacup', .5), 'klopfen', .4), ('S27', 'ticken', .5), (('S27', .6), 'wackeln', .4), ('S27~broke', 'scheppern', .9), ('S27~broke', 'klirr', .8), (('S27~broke', .15), 'schrecken', .6),
    ('S28', 'herzschlag', .7), (('S28', .2), 'bumm', .7), (('S28', .65), 'bumm', .8), (('S28', 1.1), 'bumm', .95), ('S29', 'tiefdroehn', .8), ('S29~you', 'herzschlag', .9), (('S29.ende', .15), 'monster_lachen', .7), (('S29.ende', .5), 'herzschlag', .8),
]
TON = [q for q in TON if not q[1].endswith('_')]
TEPPICH = [(0.0, 'S07', 'grusel_teppich', .30), ('S08', 'S12', 'wind_teppich', .28), ('S12', 'S20', 'wind_teppich', .42), ('S20', 'S26', 'wind_teppich', .24), ('S26', 'ENDE', 'grusel_teppich', .30)]
