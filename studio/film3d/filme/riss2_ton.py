"""Geräusche für Film 560, Teil 2: Regen ist weg, Stille im Mondlicht; Speere fliegen, der erste eigene Riss des Königs."""
DAUER_NACH = 1.9
C = lambda x: ('S14.ende', .22 + x)
H = lambda z, k=1.0: [((z[0], z[1] - .13), 'wusch', .5), (z, 'klinge', k)]
R = lambda z, k=.8: [(z, 'riss', k)]
TON = [
    (0.02, 'klinge', 1.0), (0.03, 'schockwelle', 1.0), (0.03, 'donner', 1.0), (.04, 'bumm', 1.0), (.10, 'stein', .8), *R(.95, 1.0), *R(1.35, .9), (1.95, 'plumps', .5), (2.25, 'schimmer', .5), *R(('S01~hurt', .05), .4), ('S01~hurt', 'schweben', .4),
    *R(('S02', -.05), .8), (('S02', .1), 'herz', .4), (('S02.ende', .3), 'wind', .5), (('S03', .1), 'schimmer', .3), *R(('S04', .1), .5), ('S04~to', 'herzschlag', .6), (('S05', -.1), 'herzschlag', .7),
    (('S06~pushed', .06), 'plumps', .5), (('S06~pushed', .60), 'platsch', .6), *R(('S06~six', -.45), .7), (('S06.ende', .45), 'schimmer', .6), (('S07', .2), 'glitzer', .4), (('S08', -.15), 'herzschlag', .8), (('S08.ende', .3), 'herz', .5),
    (('S09', -.1), 'tiefdroehn', .4), (('S10', -.25), 'schrecken', .4), (('S11~How', -.05), 'gong', .5), (('S11.ende', .15), 'pling', .4), (('S11.ende', .6), 'tiefdroehn', .5), (('S12', -.2), 'herzschlag', .9),
    (('S13', -.3), 'absatz', .5), (('S13', .15), 'absatz', .5), (('S13', .6), 'absatz', .5), (('S13~He', .02), 'knall', .22), (('S13~He', .48), 'knall', .22), (('S13~He', .96), 'knall', .22), (('S14', -.1), 'schrecken', .6), (('S14.ende', .05), 'trippeln', .4),
    *H(C(.75)), (C(.80), 'wusch_lang', .4), *H(C(1.12)), (C(1.17), 'wusch_lang', .4), *H(C(1.55)), (C(2.0), 'scheppern', .5), *H(C(2.35)), (C(2.36), 'bumm', .7), *H(C(2.75)), (C(2.76), 'bumm', .9), (C(2.8), 'platsch', .4), *H(C(3.45)), *H(C(3.95)), *H(C(4.35)), (C(4.37), 'bumm', .8), (C(4.7), 'scheppern', .6),
    ('S15~hands', 'herzschlag', .7), *R(('S15~carry', .0), .5), (('S15.ende', .3), 'tiefdroehn', .6), (('S15.ende', .7), 'schrecken', .4), (('S16~do', .0), 'trippeln', .5),
    (('S16.ende', .42), 'wusch', .8), (('S16.ende', .55), 'bumm', 1.0), (('S16.ende', .55), 'schockwelle', .9), (('S16.ende', .57), 'donner', .7), *R(('S16.ende', .82), 1.0), *R(('S16.ende', 1.42), 1.0),
    *R(('S17~is', -.1), 1.0), *R(('S17~is', .2), 1.0), *R(('S17~is', .5), 1.0), (('S17~is', .0), 'aufladen', .7), (('S17.ende', .1), 'donner', .8), (('S17.ende', .25), 'plumps', .6), (('S18.ende', .1), 'gong', .5),
    (('S18.ende', .45), 'trippeln', .4), (('S18.ende', 1.1), 'plumps', .7), (('S18.ende', 1.6), 'herzschlag', .8), *R(('S19', -.9), .5), *R(('S19', -.5), .5), *R(('S19', -.1), .5), (('S19', -.7), 'schimmer', .5), (('S19', .1), 'glitzer', .4), ('S19~man', 'pling', .3), (('S19~carrying', .1), 'riss', .5), (('S19.ende', .3), 'herz', .5), (('S19.ende', 1.0), 'schimmer', .4),
]
TEPPICH = [(0.0, 'ENDE', 'wind_teppich', .20), ('S09', 'S18', 'grusel_teppich', .26)]
