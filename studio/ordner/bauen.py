#!/usr/bin/env python3
"""bauen.py -> Video-Ordner: Bild, kleine Vorschau und Originalteile (≤30 MB) je Video, dazu videos.json. Nur Fehlendes wird gebaut."""
import json,glob,os,re,subprocess,sys
S='/tmp/claude-0/s/640443428508/scratchpad'; O=S+'/ordner'; D=O+'/d'; TEIL=30*1024*1024
ERSTE=['093-monkey-king-3','093-monkey-king-4','093-monkey-king-5','093-monkey-king-6']
VOR={'012','013','040','076','081','085'}
def text(d): return re.sub(r'\s*Inspired by .*$','',d['description'].split('\n')[0]).strip()
def zettel(n):
    a,*r=n.split('-'); k=[a+'-'+n.split('-')[-1],a,a+'-'+'-'.join(r)] if n.split('-')[-1].isdigit() else [a]
    return next((p for x in k for p in [f'{S}/uebergabe/upload-{x}-en.md'] if os.path.exists(p)),None)
L=[]
PA={}   # Parts bis 1 Minute (teilen.py): ersetzen den langen Film
for f in glob.glob(S+'/filme/*/*/parts/parts.json'):
    for q in json.load(open(f)): PA[q['name']]=q; PA[q['story']]=None
for v in glob.glob(S+'/filme/*/*/*-en.mp4')+glob.glob(S+'/filme/*/*/parts/*-en.mp4'):
    n=os.path.basename(v)[:-7]
    if n in PA:
        q=PA[n]; z=f'{S}/uebergabe/upload-{n}-en.md'
        if q and os.path.exists(z): L.append((1,os.path.getmtime(z),n,v,f"{S}/gh-check/studio/stories/en/{q['story']}.json"))
        continue
    s=f'{S}/gh-check/studio/stories/en/{n}.json'
    if not os.path.exists(s) or n[:3] in VOR or n in('093-monkey-king-1','093-monkey-king-2','094-god-of-wrath-1'): continue
    z=zettel(n)
    if not z: continue
    L.append((0 if n in ERSTE else 1,ERSTE.index(n) if n in ERSTE else os.path.getmtime(z),n,v,s))
for v in glob.glob(S+'/filme/*/*/de/*-de-en.mp4')+glob.glob(S+'/filme/*/de/*-de-en.mp4'):   # deutsche Kiez-Ausgaben: erst mit der Datei „geschickt“ daneben
    n=os.path.basename(v)[:-7]; m=os.path.dirname(v)+'/geschickt'
    if os.path.exists(m): L.append((1,os.path.getmtime(m),n,v,f'{S}/gh-check/studio/stories/de/{n}.json'))
for e in glob.glob(D+'/*/eintrag.json'):   # Film auf dem Rechner gelöscht (Platz), aber schon hochgeladen: Eintrag behalten
    n=e.split('/')[-2]
    if n not in [x[2] for x in L]: L.append((1,json.load(open(e))['zeit'],n,None,e))
L=[x for x in L if not x[2].endswith('-de')]   # 01.01.2027, Wunsch des Besitzers: keine deutschen Fassungen mehr im Ordner
L.sort(); out=[]
for _,_,n,v,s in L:
    d=json.load(open(s))
    if v is None: out.append(d['eintrag']); print('behalten',n); continue
    if PA.get(n): d['title']=PA[n]['titel']; d['description']=PA[n]['text']+'\n'+d['description'].split('\n',1)[-1]; d['musik_tipp']=re.sub(r' *WICHTIG.*$','',d.get('musik_tipp','')).strip()
    q=f'{D}/{n}'; os.makedirs(q,exist_ok=True)
    dauer=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',v],capture_output=True,text=True).stdout)
    if not os.path.exists(q+'/bild.jpg'): subprocess.run(['ffmpeg','-v','error','-y','-ss','0.7','-i',v,'-frames:v','1','-vf','scale=360:-2','-q:v','4',q+'/bild.jpg'],check=True)
    if '--ohne' not in sys.argv and not os.path.exists(q+'/klein.mp4'):
        subprocess.run(['nice','-n','15','ffmpeg','-v','error','-y','-threads','2','-i',v,'-vf','scale=360:-2,fps=24','-c:v','libx264','-preset','veryfast','-crf','30','-c:a','aac','-b:a','64k','-movflags','+faststart',q+'/klein_.mp4'],check=True); os.rename(q+'/klein_.mp4',q+'/klein.mp4')
    g=os.path.getsize(v); t=-(-g//TEIL)
    if len(glob.glob(q+'/teil*'))!=t:
        with open(v,'rb') as f:
            for i in range(t): open(f'{q}/teil{i}.mp4','wb').write(f.read(TEIL))
    out.append({'id':n,'titel':d['title'],'text':text(d),'tags':' '.join(d['hashtags']),'musik':d.get('musik_tipp',''),'sek':round(dauer),'mb':round(g/1e6),'teile':t,'art':'tipp' if 'Your Stuff Is Talking' in d['description'] else 'story'})
json.dump(out,open(O+'/alle.json','w'),ensure_ascii=False,indent=1); print(len(out),'Videos',sum(x['mb'] for x in out),'MB'); print('\n'.join(x['id']+' | '+x['text'] for x in out))
