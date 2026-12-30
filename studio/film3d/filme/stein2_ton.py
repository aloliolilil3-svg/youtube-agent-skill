"""Geräusche für Film 564, Teil 2: die ganze Stadt fällt wie Trommeln heran; beim Halt ist der Regen plötzlich weg."""
DAUER_NACH = 1.8
P = lambda x: ('S05.ende', .04 + x)
A = lambda x: ('S09.ende', .05 + x)
C = lambda x: ('S13.ende', .05 + x)
REIHE = lambda z, n, d, k=.5, m=0.0: [((z[0], z[1] + d * i), 'plumps', k + m * i) for i in range(n)]
TON = [
    (0.0, 'schrecken', .8), (0.0, 'bumm', .9), (.12, 'blitz_zing', .6), (.7, 'monster_knurren', .6), (('S01~ends', -.28), 'wusch_lang', .6), (('S02', -.1), 'herzschlag', .6), (('S03', -.1), 'tiefdroehn', .5), (('S04', .3), 'absatz', .5), (('S05', .5), 'knarren', .6), (('S05', 1.2), 'aufladen', .7),
    (P(.02), 'gebruell_kurz', .9), (P(.24), 'wusch_lang', .8), (P(.42), 'bumm', 1.0), (P(.43), 'stein', 1.0), (P(.44), 'schockwelle', 1.0), (P(.46), 'donner', .8), *REIHE(P(.92), 9, .10, .35, .02),
    (('S06', .0), 'wusch', .5), *REIHE(('S06', .1), 8, .12, .18), (('S07', .30), 'schere', 1.0), (('S07', .31), 'riss', .9), (('S07', .33), 'zisch', .4), *REIHE(('S07.ende', .1), 12, .085, .45, .02), *REIHE(('S08', .9), 14, .085, .45, .025), (('S09', .3), 'tiefdroehn', .9),
    (A(.30), 'wusch_lang', .9), (A(.55), 'bumm', 1.0), (A(.56), 'schockwelle', 1.0), (A(.57), 'platsch', .8), (A(.58), 'donner', .9), (A(.62), 'kratzen', .9), (A(.70), 'knarren', .7), (('S10', -.1), 'monster_knurren', .6), (('S11', -.08), 'herzschlag', .8), (('S12', .26), 'donner', .7), (('S12', -.1), 'knarren', .7), (('S13', -.1), 'herzschlag', .9), (('S13', .86), 'donner', .9),
    (C(.0), 'kratzen', 1.0), (C(.02), 'tiefdroehn', 1.0), (C(.05), 'aufladen', .8), (C(.5), 'knarren', .8), (C(1.0), 'kratzen', 1.0), (C(1.3), 'stein', .8), (C(1.65), 'herzschlag', 1.0), (C(2.05), 'blitz_zing', .9), (C(2.06), 'donner', 1.0), (C(2.25), 'bumm', 1.0), (C(2.60), 'tropfen', .6),
    (('S14.ende', .1), 'tropfen', .5), (('S15', .2), 'knarren', .3), (('S16', -.1), 'tiefdroehn', .4), (('S18', -.1), 'herzschlag', .6), (('S20~nobody', -.25), 'stein', .5), (('S20~nobody', .5), 'tiefdroehn', .5), (('S21', -.05), 'stein', .4), (('S21', .15), 'schimmer', .5), (('S22', .0), 'schimmer', .6), (('S23', -.30), 'gong', .6), (('S23', -.28), 'glitzer', .6), (('S24', .2), 'trippeln', .4), (('S24~it', -.1), 'schweben', .5),
    (('S25', -.3), 'knarren', .5), (('S26', -.05), 'herzschlag', .7), (('S27', -.3), 'tiefdroehn', .7), (('S27.ende', .05), 'bumm', 1.0), (('S27.ende', .08), 'stein', .9), (('S27.ende', .30), 'gebruell_lang', 1.0), (('S27.ende', .59), 'donner', 1.0), (('S27.ende', 1.1), 'schrecken', .8),
]
TEPPICH = [(0.0, ('S13.ende', 2.4), 'regen_teppich', .34), (('S14', .2), ('S27.ende', 1.75), 'wind_teppich', .22), (('S05', -.1), ('S13.ende', 2.4), 'grusel_teppich', .24), (('S25', -.3), ('S27.ende', 1.75), 'grusel_teppich', .28)]
