"""Geräusche für Film 546, Teil 1 (Die vierte Glocke). Jeder gezählte Schlag = ein Glockenschlag."""
DAUER_NACH = 1.25
G = lambda *a: [(x, 'uhrschlag', .95) for x in a]
TON = [
    (0.0, 'gebruell_kurz', 1.0), (0.0, 'schockwelle', .5), *G('S01~once'), ('S01~hide', 'rauch', .5), (('S01~hide', .1), 'plumps', .4),
    (('S02', .10), 'uhrschlag', .7), *G('S02~twice'), ('S02~run', 'trippeln', .7), (('S02~run', .3), 'trippeln', .5),
    (('S03', .10), 'uhrschlag', .6), (('S03', .45), 'uhrschlag', .7), *G('S03~three'), (('S03~already', .1), 'monster_knurren', .9), (('S03~your', 0), 'bumm', .7), (('S03.ende', -.05), 'bumm', .8),
    (('S04', .35), 'uhrschlag', .45), (('S05', .1), 'wind', .4), (('S06', .3), 'schimmer', .25), (('S07', .1), 'wusch_lang', .6), ('S07~last', 'herzschlag', .7),
    ('S08~one', 'uhrschlag', .95), ('S08~two', 'uhrschlag', .95), ('S08~three', 'uhrschlag', 1.0), ('S09~four', 'uhrschlag', 1.0), ('S09~four', 'gong', 1.0), (('S09~four', .05), 'schockwelle', .8), ('S09.ende', 'licht_aus', .6),
    (('S10', .1), 'herzschlag', .6), (('S10', 1.0), 'herzschlag', .7), ('S11~opened', 'papier', .8), ('S11~page', 'schrecken', .7), ('S11~ripped', 'papier', .6),
    ('S12~wall', 'schockwelle', 1.0), (('S12~wall', .02), 'donner', .9), ('S12~broke', 'stein', 1.0), (('S13', .1), 'bumm', .9), (('S13', .85), 'bumm', .9), (('S13~screamed', -.15), 'gebruell', 1.0),
    (('S14', .15), 'herzschlag', .8), (('S14', .8), 'wind', .5), (('S15', .05), 'schnauben', .9), (('S15', .9), 'monster_knurren', .55), (('S16', .05), 'bumm', .9), (('S16', .45), 'bumm', 1.0), (('S16', .8), 'wusch', .9), (('S16', 1.15), 'bumm', .8),
    (('S17', .05), 'bumm', .7), (('S17', .5), 'bumm', .6), ('S17~hunting', 'schnauben', .5), ('S18~hiding', 'monster_jaulen', .9),
    (('S19', .1), 'scheppern', .5), (('S19', .6), 'plumps', .8), ('S19~held', 'tuer', 1.0), (('S19~held', .12), 'bumm', .9), ('S19~both', 'knarren', .6), (('S20', .1), 'trippeln', .5), ('S20~pulled', 'rauch', .4), ('S21~growled', 'monster_knurren', 1.0),
    (('S22', .1), 'herzschlag', .5), ('S23~bell', 'uhrschlag', .85), (('S23~bell', .15), 'stein', .3), ('S24~one', 'uhrschlag', .9), ('S24~two', 'uhrschlag', .9), ('S24~three', 'uhrschlag', .95), ('S24~four', 'gong', .9), ('S24~four', 'uhrschlag', 1.0),
    (('S25', .2), 'herzschlag', .8), (('S25', .9), 'herzschlag', .9), (('S26', .3), 'herzschlag', .9), ('S26~who', 'wusch', .5), ('S26~ringing', 'uhrschlag', .7), (('S26.ende', .12), 'schrecken', .8), (('S26.ende', .30), 'tiefdroehn', 1.0),
]
TEPPICH = [(0.0, 'S04', 'grusel_teppich', .34), ('S04', 'S07', 'wind_teppich', .14), ('S07', 'S12', 'grusel_teppich', .30), ('S12', 'S19', 'wind_teppich', .12), ('S19', 'ENDE', 'grusel_teppich', .40)]
