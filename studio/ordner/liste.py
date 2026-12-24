#!/usr/bin/env python3
"""liste.py -> teilt alle.json auf Ordner (je ≤1000 MB) auf, sucht hochgeladene Teile per Prüfsumme, schreibt seiteN/videos.json und nennt die nächsten Schübe (≤62 MB)."""
import json,os,re,glob,hashlib
O='/tmp/claude-0/s/640443428508/scratchpad/ordner'
def lade(p,s): return json.load(open(p)) if os.path.exists(p) else s
B=lade(O+'/blobs.json',{}); H=lade(O+'/summen.json',{}); F=lade(O+'/fest.json',{}); LINK=lade(O+'/links.json',{})
for j in glob.glob('/root/.claude/projects/-home-user/*.jsonl'):
    for z in open(j,errors='ignore'):
        if '/_blob/' in z:
            for u,s in re.findall(r'\\*"url\\*":\\*"(/_blob/[0-9a-f]{32})\\*".{0,160}?\\*"sha256\\*":\\*"([0-9a-f]{64})',z): B[s]=u
json.dump(B,open(O+'/blobs.json','w'))
A=lade(O+'/alle.json',[]); voll={}
for v in A:                                   # einmal zugeteilt bleibt zugeteilt
    if v['id'] in F: voll[F[v['id']]]=voll.get(F[v['id']],0)+v['mb']
k=max(voll,default=1)
for v in A:
    if v['id'] in F: continue
    while voll.get(k,0)+v['mb']>1000: k+=1
    F[v['id']]=k; voll[k]=voll.get(k,0)+v['mb']
json.dump(F,open(O+'/fest.json','w'))
offen={}
for v in A:
    v['urls']=[]; v['da']=True
    for i in range(v['teile']):
        p=f"{O}/d/{v['id']}/teil{i}.mp4"
        if p not in H: H[p]=hashlib.sha256(open(p,'rb').read()).hexdigest()
        u=B.get(H[p])
        if not u: v['da']=False; offen.setdefault(F[v['id']],[]).append(p)
        v['urls'].append(u)
    v['klein']=os.path.exists(f"{O}/d/{v['id']}/klein.mp4")
json.dump(H,open(O+'/summen.json','w'))
for n in sorted(set(F.values())):
    os.makedirs(f'{O}/seite{n}',exist_ok=True)
    L=[{x:v[x] for x in('id','titel','text','tags','musik','sek','mb','urls','da','klein')} for v in A if F[v['id']]==n]
    json.dump({'nr':n,'videos':L,'ordner':[{'nr':int(a),'url':b} for a,b in LINK.items()]},open(f'{O}/seite{n}/videos.json','w'),ensure_ascii=False,indent=0)
    schub=[];g=0;S=[]
    for p in offen.get(n,[]):
        s=os.path.getsize(p)
        if g+s>63*1024*1024: S.append(schub);schub=[];g=0
        schub.append(p);g+=s
    if schub:S.append(schub)
    print(f"Ordner {n}: {len(L)} Videos, {voll[n]} MB, fertig {sum(v['da'] for v in L)}, offen {len(S)} Schübe"); 
    for s in S: print('  ',' '.join(x[len(O)+3:] for x in s))
