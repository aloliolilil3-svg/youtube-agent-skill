"""Geräusche für Film 546, Teil 2 (Fünf Schläge)."""
DAUER_NACH = 3.75
F5 = [(('S22~five', round(.55 * i, 2)), 'uhrschlag', min(1.0, .85 + .04 * i)) for i in range(5)]
TON = [
    (0.0, 'schrecken', .9), (0.0, 'tiefdroehn', .8), ('S01~bell', 'uhrschlag', .95), ('S01~but', 'licht_aus', .5), ('S01~standing', 'herzschlag', .8), (('S02', .9), 'uhrschlag', .45), ('S02~rope', 'knarren', .5), (('S03', .1), 'schrecken', .4), ('S03~clean', 'herzschlag', .8),
    (('S04', .15), 'knarren', .4), (('S05', .3), 'trippeln', .4), ('S05~but', 'herzschlag', .8), ('S05~move', 'herzschlag', .9), ('S06~stop', 'tiefdroehn', 1.0),
    (('S07', .02), 'wusch', .8), (('S07', .42), 'bumm', 1.0), (('S07~screamed', -.15), 'gebruell', 1.0), (('S08', .2), 'herzschlag', .7), (('S09', .1), 'bumm', .7), (('S09', .8), 'bumm', .7), ('S10~drag', 'kratzen', .8), (('S10', .5), 'monster_jaulen', .6),
    (('S11', .75), 'schrecken', .8), ('S12~threw', 'wusch', .7), ('S12~stones', 'stein', .7), (('S12.ende', -.2), 'monster_jaulen', .8),
    (('S13', .05), 'gebruell_kurz', .8), (('S13', .5), 'scheppern', .6), ('S13~ran', 'trippeln', .8), (('S14', .1), 'trippeln', .8), (('S14', .7), 'trippeln', .8), ('S14~steps', 'monster_lachen', .7), (('S15', .3), 'uhrschlag', .4), (('S16', .05), 'uhrschlag', .7),
    ('S16~looks', 'monster_lachen', .9), (('S16~looks', .5), 'trippeln', .7), (('S17', .25), 'uhrschlag', .8), (('S17', .87), 'uhrschlag', .85), (('S17', 1.49), 'uhrschlag', .9), (('S17', 2.11), 'uhrschlag', .95), (('S17', 2.73), 'uhrschlag', 1.0),
    (('S18', .05), 'monster_jaulen', .9), ('S18~broke', 'klirr', 1.0), (('S18~broke', .05), 'schockwelle', .8), (('S18~broke', .35), 'klirr', .7), (('S19', .2), 'schimmer', .4), ('S19~blanket', 'schnauben', .4), (('S20', .15), 'plopp', .25),
    ('S21~bell', 'uhrschlag', .8), *F5, ((('S22~five', 1.25)), 'schrecken', .8), (('S22~five', 2.45), 'tiefdroehn', 1.0), (('S22~five', 2.55), 'monster_lachen', .8),
]
TEPPICH = [(0.0, 'S09', 'grusel_teppich', .40), ('S09', 'S13', 'wind_teppich', .14), ('S13', 'S19', 'grusel_teppich', .34), ('S19', 'S21', 'wind_teppich', .06), ('S21', 'ENDE', 'grusel_teppich', .40)]
