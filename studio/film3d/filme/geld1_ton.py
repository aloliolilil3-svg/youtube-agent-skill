"""Geräusche für „I Buy Monsters for ONE Coin“ (568), Teil 1. Jede gekaufte Schuld = eine Münze."""
DAUER_NACH = 2.0
TON = [
    (0.0, 'gebruell_kurz', 1.0), (0.0, 'bumm', .8), (('S01', .55), 'bumm', .7), ('S01~grow', 'papier', .7), (('S01~grow', .12), 'scheppern', .55), (('S01~teeth', .05), 'knusper', .8),
    ('S02~miss', 'papier', .6), ('S02~payment', 'muenze', .5), ('S02~knocks', 'klopfen', 1.0), (('S02~knocks', .60), 'knarren', .7),
    ('S03~bites', 'knusper', .9), ('S03~small', 'trippeln', .7), (('S03.ende', -.15), 'boing', .4), ('S04~swallows', 'gebruell', .95), (('S04~swallows', .20), 'stein', 1.0), (('S04~house', .15), 'scheppern', .9), ('S04.ende', 'platsch', .5),
    ('S05', 'trippeln', .9), (('S05', .5), 'monster_knurren', .9), ('S05~debts', 'trippeln', .8), ('S06', 'wusch', .5), ('S06~buy', 'herzschlag', .8), ('S07~coin', 'muenze', 1.0), (('S07~coin', .05), 'pling', .5),
    ('S08~debt', 'muenze', .9), (('S08', .1), 'monster_knurren', .5), ('S09~debt', 'muenze', .9), (('S09', .1), 'klirr', .6), ('S10~widows', 'trippeln', .9), ('S10~nine', 'monster_jaulen', .8), ('S10~debt', 'muenze', .7),
    ('S11~laughed', 'tuer', .3), (('S11~laughed', .1), 'klopfen', .4), ('S12~funeral', 'gong', .8), ('S13~winter', 'wind', .8), ('S13~three', 'schrecken', .5), (('S13~three', .1), 'muenze', .7),
    ('S14~eaten', 'monster_knurren', 1.0), (('S14', .15), 'bumm', .6), (('S14', .95), 'bumm', .7), ('S15~asked', 'licht_aus', .4), ('S15~nobody', 'herzschlag', .7), (('S16', .1), 'kaelte', .7), (('S16.ende', -.1), 'schimmer', .5),
    ('S17', 'bumm', .8), (('S17', .5), 'bumm', .8), (('S17', 1.0), 'bumm', .8), (('S17', 1.5), 'bumm', .8), ('S18~soldiers', 'klinge', .9), (('S18', .1), 'schockwelle', .6), ('S19~girl', 'wind', .6), ('S20', 'schnauben', .4), ('S20~stop', 'wusch', .5),
    ('S21~opened', 'papier', .9), (('S21~opened', .15), 'magie', .5), ('S22~behind', 'tiefdroehn', .8), ('S22~three', 'pling', .5), (('S22~three', .5), 'pling', .55), ('S22~pairs', 'aufladen', .7), (('S22~opened', .1), 'monster_knurren', 1.0),
    ('S23~dropped', 'scheppern', 1.0), (('S23~dropped', .35), 'klirr', .8), ('S23~swords', 'klinge', .7), ('S24~ground', 'donner', 1.0), ('S24~moved', 'stein', 1.0), (('S24~moved', .1), 'riss', .9),
    ('S25~monsters', 'trippeln', .9), ('S25~hid', 'monster_jaulen', .9), ('S26~pulled', 'wackeln', .4), ('S26~smallest', 'herzschlag', .7), ('S26~whispered', 'schweben', .4), ('S27', 'herzschlag', .9), ('S27~his', 'schrecken', .8), ('S28~coin', 'muenze', .9), (('S28.ende', -.1), 'herzschlag', .8),
    (('S28.ende', .45), 'gebruell_lang', 1.0), (('S28.ende', .45), 'schockwelle', 1.0), (('S28.ende', .50), 'bumm', 1.0), (('S28.ende', .9), 'stein', .8),
]
TEPPICH = [(0.0, 'S06', 'grusel_teppich', .30), ('S06', 'S13', 'wind_teppich', .14), ('S13', 'S17', 'grusel_teppich', .26), ('S17', 'S24', 'wind_teppich', .22), ('S24', ('S28.ende', 2.0), 'grusel_teppich', .42)]
