"""Geräusche für Film 508 (Das alte Jahr fährt mit dem Zug)."""
DAUER_NACH = 1.2
TON = [
    (0.0, 'schrecken', .9), (.02, 'zisch', .7), (.35, 'pfiff', .35), ('S01~year', 'puff', .6),
    (('S02', .05), 'zisch', .7), ('S02~leaves', 'puff', .8), ('S02~train', 'pfiff', .3),
    (('S03', .0), 'ticken', .8), ('S03~midnight', 'uhrschlag', .7), ('S03~put', 'plopp', .7),
    ('S04~gone', 'scheppern', .7), ('S04~gone', 'bumm', .8), ('S04~forever', 'puff', .5),
    ('S05~mayor', 'aufladen', .35), (('S05~mondays', .28), 'wusch', .8), (('S05~mondays', .70), 'plumps', .9),
    ('S06~straight', 'papier', 1.0), (('S06~straight', .16), 'papier', .9), (('S06~tuesday', -.1), 'tada', .7),
    ('S07~fear', 'klirr', .4), (('S07~fear', .5), 'hui', .5), (('S07~fear', 1.0), 'plumps', .7),
    (('S08', .0), 'plopp', .9), (('S08', .14), 'trippeln', .8), ('S08~forty', 'trippeln', .9),
    (('S09', .1), 'hui', .6), (('S09', .55), 'plumps', 1.0),
    ('S11~sister', 'boing', .8), (('S11~sister', .3), 'plumps', .7),
    (('S12', .0), 'hui', .5), ('S12~broke', 'scheppern', .9), (('S12~broke', .30), 'klirr', .7), (('S12~broke', .62), 'pling', .6),
    ('S13~even', 'knarren', .5), ('S13~carried', 'trippeln', .7), ('S13~suitcase', 'knarren', .5),
    (('S14', .0), 'gong', .55), (('S15', .0), 'gong', .6), (('S16', .0), 'gong', .65), (('S14', .1), 'zisch', .5),
    ('S17~waved', 'schimmer', .5), ('S18~what', 'aufladen', .55), (('S19', .0), 'schrecken', .7), (('S19', .15), 'pling', .7),
    ('S20~fixed', 'glitzer', .8), ('S20~it', 'magie', .5),
    (('S21', .0), 'wusch', .8), (('S21', .15), 'trippeln', .9),
    (('S22', .0), 'gong', .7), (('S23', .0), 'gong', .75), (('S23', .1), 'pfiff', .4), (('S24', .0), 'gong', .8), (('S24', .15), 'trippeln', .8),
    ('S25~doors', 'tuer', .9), ('S25~closed', 'bumm', .8), ('S25~train', 'zisch', .8), (('S25~train', .3), 'wusch_lang', .8), ('S25~gone', 'wind', .5),
    ('S26~tapped', 'klopfen', .8), (('S26~shoulder', .3), 'schrecken', .4),
    (('S27', .0), 'tada', .9), (('S27', .1), 'feuerwerk', .9), (('S28', .3), 'feuerwerk', .4), (('S29', .5), 'feuerwerk', .35),
    ('S29~list', 'boing', .4), (('S30', .05), 'papier', 1.0), (('S30', .4), 'plumps', .6), ('S30~ever', 'papier', .5),
    (('S31', .0), 'wusch_lang', .9), ('S31~four', 'scheppern', .5), ('S31~wagons', 'puff', .7),
    (('S32', .0), 'pfiff', .3), ('S32~train', 'zisch', .9), ('S32~back', 'scheppern', .6),
    (('S33~want', -.25), 'tuer', .9), (('S33~want', .1), 'wackeln', .8), ('S33~snoring', 'wackeln', .9), (('S33~snoring', .55), 'boing', .7),
]
TEPPICH = [(0.0, ('S25.ende', .2), 'schnee_teppich', .30), ('S26', 'S32', 'schnee_teppich', .35)]
