#!/usr/bin/env python3
"""Übernimmt die Arbeitskopie (zeitlupe) per Drei-Wege-Vergleich in den echten Arbeitsbaum.
  python3 uebernahme.py            nur prüfen (schreibt nichts, Ergebnis in scratch/uebernahme/)
  python3 uebernahme.py --machen   wenn es keine offenen Konflikte gibt: Dateien schreiben"""
import json, re, subprocess, sys, shutil
from pathlib import Path
S = Path('/tmp/claude-0/s/640443428508/scratchpad'); K = S/'zeitlupe'; Z = S/'gh-check'; T = S/'uebernahme'
BASIS = {'studio/anim': '92cfe03', 'studio/ton': '52e8015', 'studio/tests': '52e8015'}
AUS = {'studio/anim/KATALOG.md'}   # wird neu erzeugt
def git(*a, roh=False):
    r = subprocess.run(['git', '-C', str(K), *a], capture_output=True)
    return r.stdout if roh else r.stdout.decode()
KONFLIKT = re.compile(r"<<<<<<< echt\n(.*?)=======\n(.*?)>>>>>>> kopie\n", re.S)
def loese(datei, pfad):
    """Bekannte, ungefährliche Konflikte: beide Seiten behalten. Gibt True zurück, wenn nichts offen bleibt."""
    t = pfad.read_text(encoding='utf-8')
    if datei.endswith('DREHBUCH.md'):          # neue Zeilen derselben Tabelle: beide behalten
        if all(z.startswith('|') for a, b in KONFLIKT.findall(t) for z in (a + b).splitlines()):
            t = KONFLIKT.sub(lambda m: m[1] + m[2], t)
    elif datei.endswith('zuordnung.json'):     # Namenslisten: vereinigen, Reihenfolge behalten
        def beide(m):
            namen = list(dict.fromkeys(re.findall(r'"([^"]+)"', m[1]) + re.findall(r'"([^"]+)"', m[2])))
            if re.sub(r'"[^"]+"|[\s,]', '', m[1] + m[2]): return m[0]      # etwas anderes als eine Namensliste
            return '      ' + ', '.join(f'"{n}"' for n in namen) + '\n'
        t = KONFLIKT.sub(beide, t)
        if '<<<<<<<' not in t: json.loads(t)
    if '<<<<<<<' in t: return False
    pfad.write_text(t, encoding='utf-8'); print('von selbst gelöst:', datei); return True
if T.exists(): shutil.rmtree(T)
T.mkdir()
neu = geaendert = 0; konflikte = []; plan = []
for ordner, b in BASIS.items():
    for zeile in git('diff', '--name-status', b, 'HEAD', '--', ordner).splitlines():
        art, datei = zeile.split('\t')[0], zeile.split('\t')[-1]
        if datei in AUS or '__pycache__' in datei: continue
        ziel = Z/datei; aus = T/datei; aus.parent.mkdir(parents=True, exist_ok=True)
        meine = git('show', f'HEAD:{datei}', roh=True)
        if art == 'D': print('GELÖSCHT in der Kopie – bitte ansehen:', datei); continue
        if art == 'A':
            if ziel.exists() and ziel.read_bytes() != meine: konflikte.append((datei, 'gibt es im echten Baum schon anders')); continue
            aus.write_bytes(meine); neu += 1; plan.append(datei); continue
        basis = git('show', f'{b}:{datei}', roh=True); echt = ziel.read_bytes()
        if echt == basis: aus.write_bytes(meine)
        elif echt == meine: continue
        else:
            fb, fm = T/'_basis', T/'_meine'; fb.write_bytes(basis); fm.write_bytes(meine); aus.write_bytes(echt)
            r = subprocess.run(['git', 'merge-file', '-L', 'echt', '-L', 'basis', '-L', 'kopie', str(aus), str(fb), str(fm)])
            if r.returncode and not loese(datei, aus): konflikte.append((datei, f'{r.returncode} Stelle(n)'))
            elif r.returncode: pass
            else: print('zusammengeführt:', datei)
        geaendert += 1; plan.append(datei)
print(f'{neu} neue, {geaendert} geänderte Dateien, {len(konflikte)} mit Konflikt')
for k in konflikte: print('  KONFLIKT', *k)
if '--machen' in sys.argv:
    if konflikte: sys.exit('Offene Konflikte: erst eine Regel in loese() ergänzen – nichts geschrieben.')
    for d in plan:
        (Z/d).parent.mkdir(parents=True, exist_ok=True); shutil.copyfile(T/d, Z/d)
    print('geschrieben:', len(plan))
