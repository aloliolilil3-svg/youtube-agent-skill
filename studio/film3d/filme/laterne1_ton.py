"""Geräusche zu „Our LANTERNS Must Never Go Out“ (582), Teil 1"""
DAUER_NACH = 2.0
TON = [(0.0, 'gebruell_lang', .75), (0.0, 'wusch_lang', .9), (.35, 'scheppern', .4), (.9, 'licht_aus', .9), ('S01~die', 'tiefdroehn', .7),
 ('S02', 'glitzer', .4), ('S02~big', 'wusch', .4), ('S03', 'knarren', .6), ('S03~build', 'bumm', .6), ('S03~more', 'klopfen', .6),
 ('S04', 'stein', .5), ('S04~rule', 'magie', .4), ('S05~soft', 'absatz', .3), ('S05~nothing', 'fehler', .3), ('S06~snow', 'schimmer', .3),
 ('S07', 'wind', .7), ('S07~sky', 'aufladen', .5), ('S07~breathes', 'gebruell', .8), ('S07~breathes', 'wusch_lang', .9), (('S07~breathes', .3), 'klirr', .5),
 ('S08~wind', 'hui', .5), ('S08.ende', 'herzschlag', .5), ('S09~Nell', 'pling', .4), ('S09~flames', 'glitzer', .5),
 ('S10~lit', 'zisch', .6), ('S10~hundred', 'tada', .5), ('S10~hundred', 'glitzer', .5), ('S11', 'wind', .5), ('S12', 'herzschlag', .4), ('S12~warm', 'schweben', .5), ('S12.ende', 'herzschlag', .5),
 ('S13~light', 'zisch', .8), ('S13~light', 'tiefdroehn', .8), ('S13~sun', 'schrecken', .5), ('S14', 'trippeln', .7), ('S14~tower', 'trippeln', .7), ('S14~higher', 'trippeln', .6), ('S15~looked', 'herzschlag', .7),
 ('S16', 'wusch', .6), ('S16~town', 'bumm', .4), ('S17', 'wusch', .6), ('S17~floors', 'bumm', .5), ('S18', 'wusch', .6), ('S18~flames', 'glitzer', .5),
 ('S19', 'wusch_lang', .6), ('S19~town', 'gong', .8), ('S20', 'blasen', .7), ('S20~wind', 'wusch', .6), ('S21', 'aufladen', .4), ('S21~practicing', 'blasen', .9), ('S21~practicing', 'monster_knurren', .5),
 ('S22~eyes', 'tiefdroehn', .9), ('S22~opened', 'stein', .5), ('S22~clouds', 'donner', .5), ('S23', 'herzschlag', .7), ('S23~whispered', 'monster_knurren', .6), ('S23~wish', 'schrecken', .5),
 ('S24', 'aufladen', .8), ('S24~breathed', 'wusch_lang', .9), (('S24.ende', -.2), 'gebruell_lang', .9), (('S24.ende', .2), 'scheppern', .4), (('S24.ende', 1.0), 'wind', .9)]
TEPPICH = [(0, 'S02', 'wind_teppich', .9), ('S03', 'S11', 'wind_teppich', .35), ('S13', 'S16', 'grusel_teppich', .45), ('S19', ('S24.ende', 1.9), 'grusel_teppich', .6)]
