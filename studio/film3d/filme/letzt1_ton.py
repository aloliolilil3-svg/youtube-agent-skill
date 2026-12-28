"""Geräusche für 550 (Silvester, Laternenträger). Der Riese brüllt sehr tief; Laternen klirren, die Kerze faucht."""
DAUER_NACH = 2.2
TON = [
    (0.0, 'gebruell_kurz', 1.0), (0.0, 'bumm', .9), (.9, 'tiefdroehn', .6), (('S01~nobody', -.05), 'wusch', .5), (('S01~nobody', .3), 'herzschlag', .7),
    (('S02', -.05), 'schweben', .5), (('S02', .4), 'trippeln', .4), (('S03', .1), 'kratzen', .4), (('S03~dies', .0), 'zisch', .7), (('S03~comes', -.05), 'tiefdroehn', .9), (('S03~comes', .5), 'bumm', .8),
    (('S04', .05), 'bumm', 1.0), (('S04', 1.25), 'bumm', 1.0), (('S04', 1.3), 'stein', .5), (('S04~lanterns', .1), 'klirr', .4), (('S04.ende', -.25), 'monster_knurren', .7), (('S05', .3), 'wackeln', .4), (('S05~name', -.1), 'schimmer', .6),
    (('S06', -.05), 'wind', .4), (('S07', .5), 'wind', .4), (('S08', .1), 'hui', .3), (('S09', .10), 'wusch', .35), (('S09', .32), 'wusch', .35), (('S09', .54), 'wusch', .35), (('S09', .76), 'wusch', .35),
    (('S10', .15), 'pling', .4), (('S11', .1), 'absatz', .6), (('S11', .4), 'absatz', .6), (('S11', .2), 'wusch', .5), (('S12~out', .05), 'zisch', .9), (('S12~out', .1), 'licht_aus', .9), (('S12.ende', .02), 'tiefdroehn', .8),
    (('S13', .3), 'bumm', .8), (('S13~stopped', -.1), 'schrecken', .7), (('S13.ende', -.35), 'monster_knurren', .9), (('S14', .3), 'wackeln', .4), (('S14~name', -.08), 'schimmer', .8), (('S14.ende', -.1), 'herzschlag', .9),
    (('S15', -.05), 'uhrschlag', .9), (('S16', -.05), 'uhrschlag', 1.0), (('S16', .08), 'gebruell_kurz', 1.0), (('S17', -.05), 'uhrschlag', 1.0), (('S17', .1), 'herzschlag', 1.0),
    (('S18', -.08), 'wusch_lang', .9), (('S18', .1), 'schockwelle', .8), (('S18', .55), 'bumm', 1.0), (('S18', 1.05), 'bumm', 1.0), (('S18', 1.55), 'bumm', 1.0), (('S18.ende', -.5), 'gebruell_kurz', .7),
    (('S19~midnight', -.05), 'schockwelle', 1.0), (('S19~midnight', 0), 'donner', 1.0), (('S19~midnight', .2), 'tiefdroehn', .9), (('S20', -.1), 'kaelte', .8), (('S20', .3), 'knusper', .4), (('S21', .2), 'stein', .5), (('S21~tall', -.05), 'magie', .7), (('S21~tall', .3), 'feuerwerk', .5),
    (('S22', .0), 'glitzer', .5), (('S22', .3), 'trippeln', .5), (('S23', .0), 'ticken', .6), (('S23', .4), 'ticken', .6), (('S23', .8), 'ticken', .7), (('S23', 1.1), 'ticken', .8), (('S24', .0), 'tiefdroehn', .8), (('S24', .6), 'schweben', .5),
    (('S25', .15), 'bumm', .6), (('S25', 1.35), 'bumm', .6), (('S26', -.1), 'schimmer', .5), (('S26', .5), 'herzschlag', .5), (('S27', -.08), 'glitzer', .7), (('S27', .5), 'schweben', .5), (('S28', .0), 'wind', .4), (('S28~hundred', .1), 'wusch_lang', .4), (('S28~reached', .2), 'herz', .7),
    (('S29', .3), 'schimmer', .7), (('S29~lantern', -.1), 'klirr', .4), (('S30', .0), 'herzschlag', .8), (('S30~Lily', -.06), 'tiefdroehn', .9), (('S30.ende', .15), 'licht_aus', .6), (('S30.ende', .65), 'wusch', .5), (('S30.ende', 1.0), 'herzschlag', 1.0), (('S30.ende', 1.45), 'monster_knurren', .6),
]
TEPPICH = [(0.0, ('S06', -.05), 'grusel_teppich', .34), (('S06', -.05), ('S12~out', .0), 'wind_teppich', .14), (('S12~out', .0), ('S19~midnight', .0), 'grusel_teppich', .42), (('S19~midnight', .0), ('S21~tall', .1), 'wind_teppich', .22), (('S21~tall', .1), ('S25', -.05), 'grusel_teppich', .30), (('S25', -.05), ('S30~Lily', -.1), 'grillen_teppich', .12), (('S30~Lily', -.1), 'ENDE', 'grusel_teppich', .36)]
