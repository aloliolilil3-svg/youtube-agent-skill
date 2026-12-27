DAUER_NACH = 1.3
TON = [(0.0, 'schrecken', 1.0), (.02, 'wusch', .9), ('S01~letter', 'papier', .8), ('S01~is', 'wusch', .7), ('S01~empty', 'fehler', .9), ('S01.ende', 'tiefdroehn', .6),
 ('S02', 'papier', .8), ('S02~town', 'hui', .7), ('S02~everybody', 'trippeln', .5), ('S02~gets', 'wusch', .7), (('S02~gets', .2), 'plopp', .9), ('S02~from', 'wusch', .5), (('S02~from', .25), 'glitzer', .9),
 ('S03', 'papier', .7), ('S03~said', 'wusch', .6), ('S03~duck', 'bumm', .7), ('S04', 'wusch_lang', .9), (('S04', .32), 'hui', 1.0), (('S04.ende', -.1), 'boing', .8), ('S04.ende', 'scheppern', .8),
 ('S05', 'papier', .7), ('S05~do', 'tiefdroehn', .6), ('S05~door', 'schrecken', .5), ('S05.ende', 'uhrschlag', .7), (('S06', .25), 'tuer', 1.0), (('S06', .4), 'knarren', .8), (('S07', -.05), 'plopp', .7), ('S07~goat', 'knusper', .9), ('S07.ende', 'papier', .8),
 ('S08', 'wusch', .5), (('S08', .5), 'papier', .9), ('S08~empty', 'fehler', .7), ('S09', 'herz', .8), ('S09~one', 'herz', .9), ('S10', 'schimmer', .5), ('S10~no', 'puff', 1.0), ('S10.ende', 'tiefdroehn', .7),
 ('S11', 'wind', .7), ('S11.ende', 'ticken', .7), ('S12~suddenly', 'tada', .9), (('S12~suddenly', .1), 'trippeln', .8), ('S12~nice', 'glitzer', .7),
 ('S13', 'wusch', .6), ('S13~cake', 'pling', .8)] + [(('S13~every', .1 + .155 * i), 'plopp', .8 + .03 * i) for i in range(7)] + [
 ('S14', 'papier', .6), (('S14~canceled', -.05), 'wusch_lang', .9), (('S14~canceled', .15), 'papier', 1.0), ('S14~forever', 'tada', .8), ('S15', 'licht_aus', .8), ('S15~bed', 'plumps', .7),
 ('S16', 'uhrschlag', .6), ('S16~sleep', 'ticken', .7), ('S17', 'papier', .7), ('S17~lamp', 'schweben', .7), ('S18', 'schimmer', .9), ('S18~there', 'aufladen', .5), ('S19', 'glitzer', .9), ('S19~letters', 'schimmer', .8), ('S20', 'pling', .8), ('S21', 'wusch', .5), ('S21~anybody', 'bumm', .5),
 ('S22', 'tada', .8), ('S22~cake', 'schmatz' if False else 'plopp', .5), ('S23', 'wusch_lang', .7), ('S23~ran', 'trippeln', 1.0), ('S23~tell', 'trippeln', .8), ('S24', 'pling', .6), ('S24~cake', 'plopp', .5), ('S25', 'wusch_lang', .9), ('S25~seventy', 'aufladen', .7), ('S25~years', 'klirr', .7), ('S25~now', 'papier', .7), (('S25.ende', .42), 'pling', 1.0), (('S25.ende', .7), 'glitzer', .7)]
TEPPICH = [('S16', ('S18', 0), 'grillen_teppich', .4)]
