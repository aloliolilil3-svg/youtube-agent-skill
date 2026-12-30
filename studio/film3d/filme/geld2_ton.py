"""Geräusche für „I Buy Monsters for ONE Coin“ (568), Teil 2."""
DAUER_NACH = 2.4
TON = [
    (0.0, 'gebruell', 1.0), (0.0, 'schockwelle', .9), (0.05, 'stein', 1.0), ('S01~city', 'bumm', .9), ('S02~hundred', 'papier', .7), ('S02~never', 'fehler', .4), (('S02', .3), 'herzschlag', .6),
    ('S03~bigger', 'bumm', 1.0), ('S03~towers', 'stein', .9), ('S04~screamed', 'gebruell_lang', 1.0), (('S04~window', -.05), 'scheppern', 1.0), (('S04~window', .15), 'klirr', .9), (('S04~broke', .1), 'klirr', .8),
    ('S05~jumped', 'wusch_lang', .9), (('S05', .15), 'monster_knurren', 1.0), (('S05~jumped', .3), 'hui', .5), (('S06', .35), 'bumm', .9), (('S06', .85), 'bumm', .9), (('S06', 1.35), 'bumm', .9), (('S06', 1.8), 'bumm', .8), ('S06~smaller', 'pling', .5),
    ('S07', 'boing', .55), ('S07~hundred', 'trippeln', .5), ('S08', 'boing', .5), ('S09', 'plopp', .7), ('S10~fell', 'plumps', .9), (('S10~knees', .05), 'scheppern', .6), ('S10~knees', 'klirr', .7), ('S11', 'tropfen', .5),
    ('S12~looked', 'tiefdroehn', .9), ('S12~asked', 'knarren', .7), ('S13~owe', 'herzschlag', .7), ('S14', 'monster_knurren', 1.0), ('S14~city', 'bumm', .7), ('S15~borrowed', 'klingeln', .5), ('S15~grandparents', 'schimmer', .5),
    ('S16~debts', 'papier', .9), (('S16~debts', .25), 'papier', .8), ('S16~his', 'gong', .7), ('S17~back', 'klirr', .7), ('S18~key', 'klingeln', .9), ('S18~every', 'glitzer', .5), ('S19~house', 'stein', 1.0), (('S19~house', .05), 'bumm', .9),
    (('S20', .12), 'pling', .6), (('S20', .55), 'pling', .6), (('S20', 1.0), 'pling', .6), ('S20~shrank', 'hui', .5), ('S20~until', 'wusch', .6), ('S20~hand', 'plopp', .9), (('S20.ende', -.1), 'boing', .4),
    ('S21~closed', 'papier', .8), (('S21~closed', .1), 'plumps', .6), ('S22~three', 'schimmer', .5), ('S22~all', 'papier', .8), ('S22~paid', 'magie', .7), ('S23~still', 'trippeln', .6), ('S23~there', 'plopp', .5), ('S24~never', 'papier', .7), ('S24.ende', 'schrecken', .5),
    ('S25~mine', 'herzschlag', .9), ('S26~coin', 'muenze', .9), ('S26~hungry', 'wind', .5), ('S27~coin', 'muenze', 1.0), ('S27~boy', 'schimmer', .5), ('S28~paid', 'magie', .8), (('S28', .05), 'papier', .6), ('S29~stayed', 'trippeln', .8), (('S29~anyway', .1), 'plopp', .6), (('S29.ende', .5), 'schimmer', .6), (('S29.ende', 1.0), 'herzschlag', .5),
]
TEPPICH = [(0.0, 'S07', 'grusel_teppich', .40), ('S07', 'S12', 'wind_teppich', .18), ('S12', 'S15', 'grusel_teppich', .30), ('S15', 'S21', 'wind_teppich', .12), ('S21', ('S29.ende', 2.4), 'grillen_teppich', .16)]
