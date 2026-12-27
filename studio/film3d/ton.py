"""ton.py ZEITEN.json PLAN.py ZIEL.json → Ton-Plan für make_video/mischen aus einer einfachen Liste.
PLAN.py enthält: DAUER_NACH = Sekunden nach der Stimme; TON = [(Zeit oder 'S03~duck' oder ('S03~duck', +0.2), Geräusch, Stärke), …]; TEPPICH = [(von, bis, Geräusch, Stärke), …]"""
import sys, json, os
class Zeit:
    def __init__(s, p): d = json.load(open(p)); s.s = {q['nr']: q for q in d['saetze']}; s.ende = d['saetze'][-1]['ende']
    def __call__(s, a):
        if isinstance(a, tuple): return s(a[0]) + a[1]
        if not isinstance(a, str): return float(a)
        if a == 'ENDE': return s.ende
        q = s.s[int(a[1:3])]
        if a.endswith('.ende'): return q['ende']
        if '~' in a: w = a.split('~')[1].lower(); return next(x['start'] for x in q['woerter'] if ''.join(c for c in x['wort'].lower() if c.isalnum()) == w)
        return q['start']
if __name__ == '__main__':
    Z = Zeit(sys.argv[1]); g = {}; exec(open(sys.argv[2]).read(), g); D = round(Z.ende + g['DAUER_NACH'], 3)
    cues = sorted(({'t': round(max(0, Z(a)), 3), 'geraeusch': n, 'staerke': k, 'quelle': str(a)} for a, n, k in g['TON']), key=lambda c: c['t'])
    json.dump({'version': 1, 'dauer': D, 'cues': cues, 'teppiche': [{'von': Z(a), 'bis': min(D, Z(b)), 'geraeusch': n, 'staerke': k} for a, b, n, k in g['TEPPICH']], 'musik_vorschlag': None}, open(sys.argv[3], 'w'), indent=1); print(len(cues), 'Geräusche', D, 's')
