#!/usr/bin/env python3
"""Film 081 Teil 1 + 2 aufhellen (23.12.2026): neue Lichtstimmungen statt nacht/daemmerung/sturm/sonnenuntergang, hellerer Fels.
Ändert Drehbücher (echter Baum), die Bau-Skripte in filme/081/N/werkzeug/baue.py und legt die Lichtdatei in die Maschine."""
import json, re, shutil
from pathlib import Path
S = Path('/tmp/claude-0/s/640443428508/scratchpad'); Z = S/'gh-check/studio'
T = {'nacht': 'riesennacht', 'daemmerung': 'riesendaemmerung', 'sturm': 'sturm_hell', 'sonnenuntergang': 'abendrot_hell'}
shutil.copyfile(S/'neu/studio/anim/engine/effekte/081_riesenlicht.js', Z/'anim/engine/effekte/081_riesenlicht.js')
def neu(l):
    if isinstance(l, dict):
        l = dict(l); l['stimmung'] = T.get(l['stimmung'], l['stimmung'])
        if l.get('wechsel'): l['wechsel'] = [{**w, 'zu': T.get(w['zu'], w['zu'])} for w in l['wechsel']]
        return l
    return T.get(l, l)
for t in (1, 2):
    p = Z/f'drehbuecher/en/081-gods-made-my-match-{t}.json'; roh = p.read_text(encoding='utf-8'); d = json.loads(roh)
    def schreibe(d): return json.dumps(d, ensure_ascii=False, indent=1) + ('\n' if roh.endswith('\n') else '')
    assert schreibe(d) == roh, f'Teil {t}: Format weicht ab – nicht anfassen'
    n = 0
    for s in d['szenen']:
        if 'licht' in s and neu(s['licht']) != s['licht']: s['licht'] = neu(s['licht']); n += 1
    d['figuren']['waechter'].update(stein='#4a5361', moos='#3d7038')
    p.write_text(schreibe(d), encoding='utf-8')
    b = S/f'filme/081/{t}/werkzeug/baue.py'; x = b.read_text(encoding='utf-8')
    x, a = re.subn(r"(licht=')(\w+)'", lambda m: m[1] + T.get(m[2], m[2]) + "'", x)
    x = re.sub(r"('stimmung': ')(\w+)'", lambda m: m[1] + T.get(m[2], m[2]) + "'", x); x = re.sub(r"('zu': ')(\w+)'", lambda m: m[1] + T.get(m[2], m[2]) + "'", x)
    assert x.count("'stein': '#2b2f36', 'moos': '#24402a'") == 1; x = x.replace("'stein': '#2b2f36', 'moos': '#24402a'", "'stein': '#4a5361', 'moos': '#3d7038'")
    b.write_text(x, encoding='utf-8'); print(f'Teil {t}: {n} Szenen heller')
