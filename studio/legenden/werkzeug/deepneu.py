"""deepneu.py: legt neue Deep-Music-Geschichten an (Liste N in einer Datei) – Drehbuch, Serie, Bereich, vorläufige Zeiten."""
import json,sys,re,subprocess
S='/tmp/claude-0/s/640443428508/scratchpad/';G=S+'gh-check/studio/'
N={};exec(open(sys.argv[1]).read())
b=json.load(open(G+'stories/en/178-come-thru.json'));b.pop('aussprache',None)
p=G+'serien/serien.json';d=json.load(open(p));f=d['serien']['drama']['folgen']
for n,(t,h,x,de,l,au) in N.items():
    s=dict(b);t=l if len(l)<=50 else t; s.update(title=t,hook=h,text=x,description=de,musik_tipp=f"Lied: {l} (aus deiner Playlist, in der App hinzufügen). Es steht auch im Bild. Leise unter die Stimme legen, am Schluss lauter.")
    if au: s['aussprache']=au
    assert len(t)<=50 and len(h)<=30,(n,len(t),len(h))
    json.dump(s,open(G+f'stories/en/{n}.json','w'),ensure_ascii=False,indent=2)
    pf=f'studio/stories/en/{n}.json'
    if not any(q['geschichte']==pf for q in f): q=dict(f[-1]);q.update(nr=len(f)+1,geschichte=pf,titel=t,status='in Arbeit');f.append(q)
    else: next(q for q in f if q['geschichte']==pf)['titel']=t
    print(n,len(x.split()),'Wörter',subprocess.run(['python3',S+'filme/serien/fake_zeiten.py',G+f'stories/en/{n}.json',S+f'neu/{n[:3]}f.json'],capture_output=True,text=True).stdout.strip())
open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n')
for p in (G+'ordner/kategorien.json',S+'ordner/kategorien.json'):
    t=open(p).read();a=t.index('"drama"');i=t.index('[',a);j=t.index(']',i);neu=json.loads(t[i:j+1])
    for n in N:
        if n[:3] not in neu: neu.append(n[:3])
    t=t[:i]+json.dumps(neu)+t[j+1:];json.loads(t);open(p,'w').write(t)
