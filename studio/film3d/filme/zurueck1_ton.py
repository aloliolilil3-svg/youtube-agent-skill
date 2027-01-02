"""Geräusche für „Somebody returned you“ (592). Das Band tickt bis zum roten Knopf – danach ist es still."""
DAUER_NACH = 2.0
TON = [
    (0.0, 'gebruell_kurz', 1.0), (0.0, 'bumm', .9), (.18, 'scheppern', .7), ('S01~returned', 'knusper', .9), (('S01~returned', .35), 'papier', .6),
    ('S02~wake', 'schrecken', .5), ('S02~belt', 'tiefdroehn', .5), ('S02~tag', 'papier', .9), (('S02~tag', .05), 'pling', .4), (('S02~wrist', .05), 'herzschlag', .7),
    ('S03', 'wusch', .5), ('S03~give', 'klingeln', .5), ('S03~anything', 'bonk', .5), ('S03~back', 'papier', .6), ('S03~thirty', 'gong', .6),
    ('S04', 'wusch', .5), ('S04~lamp', 'klirr', .5), ('S05', 'wusch', .5), ('S05~loud', 'monster_jaulen', .28), ('S05~dog', 'trippeln', .6), ('S06', 'wusch', .4), ('S06~grandpa', 'knarren', .5), ('S06~slow', 'herzschlag', .8),
    ('S07', 'tiefdroehn', .8), ('S07~end', 'bumm', .7), ('S07~chewing', 'knusper', 1.0), (('S07~chewing', .12), 'scheppern', .8), (('S07~chewing', .48), 'knusper', .9), (('S07~chewing', .60), 'stein', .7),
    ('S08', 'monster_knurren', .9), ('S08~lamp', 'trippeln', .6), ('S08~goes', 'fallen', .5), ('S09', 'schrecken', .8), ('S09~screams', 'bumm', 1.0), (('S09~screams', .06), 'klirr', 1.0), (('S09~screams', .22), 'knusper', .9),
    ('S10~pull', 'kratzen', .8), ('S10~but', 'kratzen', .7), ('S10~tag', 'papier', .6), ('S10~come', 'wackeln', .6), ('S10~off', 'herzschlag', .7), ('S11~takes', 'schweben', .4), ('S11~hand', 'herzschlag', .8),
    ('S12~read', 'papier', .8), ('S12~tag', 'herzschlag', .9), ('S13', 'licht_aus', .6), ('S14', 'tiefdroehn', .5), ('S14~wanted', 'herzschlag', .8), ('S14~different', 'herzschlag', .9), ('S14.ende', 'riss', .4),
    ('S15', 'gebruell', 1.0), ('S15~teeth', 'scheppern', .9), ('S15~open', 'knarren', .9), ('S16', 'tiefdroehn', .8), ('S16~stops', 'bumm', 1.0), (('S16~stops', .03), 'bonk', .8), (('S16~stops', .10), 'kratzen', .7), (('S16~stops', .25), 'zisch', .8),
    ('S17~standing', 'klopfen', .5), ('S17~red', 'pling', .5), ('S17~button', 'plopp', .7), ('S18~peels', 'riss', .9), ('S18~tag', 'papier', .6), (('S18~sticks', .03), 'plopp', .9), (('S18~sticks', .08), 'schimmer', .5),
    ('S19', 'glitzer', .7), ('S19~mine', 'pling', .8), ('S20~takes', 'wusch', .4), ('S20~dog', 'trippeln', .7), ('S21~takes', 'wusch', .4), ('S21~man', 'absatz', .6),
    ('S22', 'gebruell_lang', 1.0), (('S22', .06), 'schockwelle', .8), ('S22~roars', 'donner', .9), ('S23', 'licht_aus', .6), ('S23~break', 'bonk', .9), (('S23~break', .12), 'knarren', .5), (('S23.ende', .05), 'zisch', .5),
    ('S24', 'tuer', .6), ('S24~tiny', 'boing', .35), ('S24~full', 'klirr', .35), (('S24~full', .1), 'uhrschlag', .4), ('S25~night', 'wind', .4), ('S25~see', 'schweben', .4), ('S25~wrist', 'herzschlag', .8),
    ('S26~old', 'papier', .7), ('S26~tag', 'herzschlag', .9), ('S27', 'tiefdroehn', .3), ('S27~returned', 'herzschlag', 1.0), (('S27.ende', .18), 'papier', .7), (('S27.ende', .42), 'plopp', .8), (('S27.ende', .50), 'schimmer', .6), (('S27.ende', 1.2), 'herzschlag', .6),
]
TEPPICH = [(0.0, 'S03', 'grusel_teppich', .36), ('S03', 'S04', 'wind_teppich', .20), ('S04', ('S16~stops', .05), 'grusel_teppich', .40), (('S16~stops', .3), 'S22', 'wind_teppich', .10), ('S22', 'S23', 'grusel_teppich', .30), ('S25', ('S27.ende', 2.0), 'grillen_teppich', .16)]
