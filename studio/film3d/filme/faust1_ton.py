"""Geräusche zu „He NEVER Opens His Left Hand“ (584), Teil 1"""
DAUER_NACH = 2.0
TON = [(0.0, 'schrecken', .7), (0.0, 'wusch_lang', .9), (.3, 'trippeln', .6), (1.0, 'gong', .7), (1.15, 'kaelte', .7), ('S02', 'pling', .4), ('S02~never', 'tiefdroehn', .5), ('S03~hangs', 'schweben', .6), ('S03~taller', 'tiefdroehn', .8),
 (('S04', .15), 'klopfen', .7), ('S04~frozen', 'kaelte', .7), ('S05', 'wusch', .5), ('S05~houses', 'bumm', .5), ('S06', 'wind', .4), ('S06~strange', 'fehler', .4), ('S07~never', 'herzschlag', .7), ('S07~hand', 'schimmer', .5),
 ('S08', 'klopfen', .3), ('S09', 'hui', .5), (('S09', .48), 'plumps', .9), ('S10~Half', 'monster_lachen', .15), ('S10~smiles', 'glitzer', .4), ('S11', 'pling', .3), ('S12~only', 'tropfen', .8), ('S12~water', 'tropfen', .7),
 (('S13~sneezes', -.4), 'aufladen', .3), ('S13~sneezes', 'puff', .9), ('S13~sneezes', 'platsch', .6), ('S13~rains', 'donner', .5), ('S14', 'gong', .8), ('S14~ships', 'knarren', .8), ('S14~over', 'wusch_lang', .8), ('S14~top', 'gebruell', .5),
 ('S15', 'wusch', .7), (('S15', .28), 'bumm', 1.0), (('S15', .30), 'schockwelle', .8), ('S15~big', 'stein', .5)]
TON += [(('S16', .19 + .34 * i), 'knall' if i % 2 else 'bumm', .75) for i in range(9)] + [(('S16', .19 + .34 * i), 'platsch', .4) for i in range(0, 9, 2)]
TON += [('S16~one', 'glitzer', .4), ('S17', 'wusch', .8), ('S17~grabbed', 'schrecken', .7), ('S18~both', 'tiefdroehn', .5), ('S18~she', 'wind', .7), ('S19', 'herzschlag', .7), ('S19~crying', 'tropfen', .7), ('S19~crying', 'herzschlag', .7),
 ('S20', 'schweben', .6), ('S20~up', 'aufladen', .7), ('S21', 'tiefdroehn', .9), ('S21~frozen', 'stein', .7), ('S22', 'schockwelle', .8), ('S22~holding', 'magie', .7), ('S22~holding', 'tiefdroehn', .8),
 ('S23', 'herzschlag', .8), ('S23~one', 'knarren', .7), (('S23~one', .5), 'schockwelle', .7), (('S23.ende', .1), 'wusch_lang', .9), (('S23.ende', .3), 'gebruell_lang', .8), (('S23.ende', .5), 'platsch', .9)]
TEPPICH = [(0, 'S04', 'wind_teppich', .7), ('S04', 'S13', 'wind_teppich', .3), ('S13~rains', 'S14', 'regen_teppich', .8), ('S14', 'S20', 'wind_teppich', .6), ('S20', ('S23.ende', 1.9), 'grusel_teppich', .6)]
