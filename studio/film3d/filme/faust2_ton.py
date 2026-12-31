"""Geräusche zu „He Was Holding the Whole OCEAN“ (584), Teil 2"""
DAUER_NACH = 2.0
TON = [(0.0, 'schockwelle', .9), (0.0, 'wusch_lang', .9), (.55, 'gebruell_lang', .8), (.6, 'trippeln', .6), (.8, 'platsch', .8), ('S01~sky', 'donner', .7), ('S02', 'monster_lachen', .9), ('S02~water', 'platsch', .6), ('S03', 'wusch', .5), ('S03~hold', 'tiefdroehn', .7), ('S03.ende', 'herzschlag', .8),
 ('S04', 'aufladen', .8), (('S04', .4), 'klopfen', .5), (('S04', .7), 'klopfen', .5), (('S04', 1.0), 'klopfen', .6), ('S04~whole', 'schockwelle', .9), ('S05', 'wusch_lang', .9), (('S05', .3), 'aufladen', .8), (('S05', 1.15), 'bumm', 1.0), (('S05', 1.16), 'schockwelle', 1.0), (('S05', 1.2), 'platsch', 1.0), (('S05', 1.7), 'gebruell', .8),
 (('S05', 1.9), 'knarren', .8), (('S05', 2.2), 'scheppern', .7), (('S05', 2.7), 'wusch_lang', .9), (('S05', 3.85), 'bumm', 1.0), (('S05', 3.87), 'platsch', 1.0), (('S05', 4.55), 'tropfen', .7), (('S05', 5.0), 'herzschlag', .7), (('S05', 5.7), 'tiefdroehn', .8),
 ('S06', 'gebruell_lang', .8), ('S06~stop', 'wusch_lang', .9), ('S07', 'schrecken', .8), ('S07~mom', 'herzschlag', .9), ('S08', 'trippeln', .9), ('S08~lifted', 'schockwelle', 1.0), (('S08~lifted', .3), 'gong', .8), (('S08~lifted', .9), 'tropfen', .6),
 ('S09~alive', 'schimmer', .4), ('S09~looked', 'absatz', .6), ('S09~monster', 'tiefdroehn', .7), ('S10~why', 'pling', .3), ('S11~nobody', 'herzschlag', .7), ('S11~tired', 'tropfen', .6), ('S12~both', 'schweben', .5), ('S12~every', 'ticken', .5), ('S13~feed', 'tropfen', .5), ('S13~soup', 'pling', .4),
 ('S14~people', 'trippeln', .4), ('S14~one', 'glitzer', .4), ('S14~hold', 'glitzer', .5), ('S14~arms', 'schimmer', .6), ('S15~heavy', 'knarren', .5), ('S16', 'wind', .4), ('S16~never', 'herzschlag', .6), ('S16~heavy', 'tiefdroehn', .7),
 ('S17', 'aufladen', .7), ('S17~pushing', 'stein', .8), ('S17~other', 'monster_knurren', .8), ('S18', 'herzschlag', .5)]
TON += [(('S18~knocked', .35 + .42 * i), n, st) for i in range(3) for n, st in (('bumm', 1.0), ('gong', .6))]
TEPPICH = [(0, 'S05', 'wind_teppich', .8), ('S05', 'S09', 'regen_teppich', .7), ('S09', 'S16', 'wind_teppich', .3), ('S16', ('S18.ende', 1.9), 'grusel_teppich', .6)]
