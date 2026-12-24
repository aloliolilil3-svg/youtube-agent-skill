#!/usr/bin/env python3
"""pausen.py ORDNER NR=SEKUNDEN … → fügt nach Satz NR so viele Sekunden Stille ein (für wortlose Kämpfe, Schreckmomente).
Liest ORDNER/stimme_roh.mp3 + zeiten_roh.json (beim ersten Mal aus stimme.mp3/zeiten.json kopiert), schreibt stimme.mp3 + zeiten.json."""
import json, pathlib, shutil, subprocess, sys
import numpy as np
R = 48000
if len(sys.argv) < 3 or sys.argv[1] in ('-h', '--help'):
    print(__doc__); sys.exit(0 if '-h' in sys.argv or '--help' in sys.argv else 2)
o = pathlib.Path(sys.argv[1]); p = {int(a.split('=')[0]): float(a.split('=')[1]) for a in sys.argv[2:]}
if 'woerter' not in json.loads((o / 'zeiten.json').read_text(encoding='utf-8'))['saetze'][0]: sys.exit('noch keine Wortzeiten – erst wortzeiten.py zu Ende laufen lassen')
for a, b in (('stimme.mp3', 'stimme_roh.mp3'), ('zeiten.json', 'zeiten_roh.json')):
    if not (o / b).exists(): shutil.copy2(o / a, o / b)
roh = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(o / 'stimme_roh.mp3'), '-ac', '1', '-ar', str(R), '-f', 'f32le', '-'], check=True, capture_output=True).stdout
x = np.frombuffer(roh, dtype='<f4'); z = json.loads((o / 'zeiten_roh.json').read_text(encoding='utf-8')); S = z['saetze']; teile, alt, plus = [], 0, 0.0
for i, s in enumerate(S):
    a = s['ende']; b = S[i + 1]['start'] if i + 1 < len(S) else None
    for k in ('start', 'ende'): s[k] = round(s[k] + plus, 3)
    for w in s.get('woerter', []): w['start'] = round(w['start'] + plus, 3)
    if s['nr'] in p and b is not None:
        n = int((a + 0.6 * (b - a)) * R); teile += [x[alt:n], np.zeros(int(p[s['nr']] * R), dtype='<f4')]; alt = n; plus += p[s['nr']]
teile.append(x[alt:]); y = np.concatenate(teile); z['dauer'] = round(z['dauer'] + plus, 3)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '192k', str(o / 'stimme.mp3')], input=y.astype('<f4').tobytes(), check=True)
(o / 'zeiten.json').write_text(json.dumps(z, ensure_ascii=False, indent=1), encoding='utf-8'); print(f"{o}: +{plus:.2f} s Pausen, jetzt {z['dauer']} s")
