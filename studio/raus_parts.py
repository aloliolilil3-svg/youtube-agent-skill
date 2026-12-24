#!/usr/bin/env python3
"""raus_parts.py NR TEIL NAME "Text Part 1|Text Part 2|…" → Titel, kleine Texte und Zettel für alle Parts (Reihenfolge = Upload-Reihenfolge)"""
import sys,json,time,os,re
S='/tmp/claude-0/s/640443428508/scratchpad'; NR,T,N,X=sys.argv[1:5]; f=f'{S}/filme/{NR}/{T}/parts/parts.json'
P=json.load(open(f)); X=X.split('|'); assert len(X)==len(P),(len(X),len(P)); d=json.load(open(f'{S}/gh-check/studio/stories/en/{N}.json')); t0=time.time()
for i,(q,x) in enumerate(zip(P,X)):
    q['titel']=d['title']+f" Part {q['part']}"; q['text']=x.strip(); assert len(q['titel'])<=52,q['titel']; assert q['sek']<=60,q
    z=f"{S}/uebergabe/upload-{q['name']}-en.md"; open(z,'w').write(f"{q['titel']}\n\n{q['text']}\n\n{' '.join(d['hashtags'])}\n"); os.utime(z,(t0+i,t0+i)); print(q['titel'],'|',q['text'],'|',q['sek'],'s')
json.dump(P,open(f,'w'),indent=1,ensure_ascii=False)
