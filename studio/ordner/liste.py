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
B.update(lade(O+'/vorrang.json',{}))   # feste Zuordnung nach einem Umzug (Prüfsumme → neue Adresse)
json.dump(B,open(O+'/blobs.json','w'))
WARTET=set(lade(O+'/wartet.json',[]))   # Musik-Videos kommen erst nach dem Ja des Besitzers hinein (Wunsch 25.12.)
A=[v for v in lade(O+'/alle.json',[]) if v['id'] not in WARTET]; voll={}; KB=lade(O+'/kategorien.json',{})['bereiche']; KN={n:b['id'] for b in KB for n in b['nummern']}
for v in A:
    v['kat']='tipp' if v['art']=='tipp' else 'deutsch' if v['id'].endswith('-de') else KN.get(v['id'][:3],'block')
    if v['art']!='tipp' and v['id'][:3] not in KN and not v['id'].endswith('-de'): print('BEREICH FEHLT in kategorien.json:',v['id'],'→ kommt zu den Blockstorys')
for v in A:                                   # einmal zugeteilt bleibt zugeteilt
    if v['id'] in F: voll[F[v['id']]]=voll.get(F[v['id']],0)+v['mb']
HAUPT=3                                       # Wunsch des Besitzers 24.12.: Neues kommt IMMER in Ordner 3, sein Link bleibt für immer gleich
for v in A:
    if v['id'] not in F: F[v['id']]=HAUPT; voll[HAUPT]=voll.get(HAUPT,0)+v['mb']
for v in A:                                   # Hauptordner voll: die ältesten Videos ziehen ins Archiv (Ordner 4, 5, …) um
    if voll.get(HAUPT,0)<=1000: break
    if F[v['id']]!=HAUPT: continue
    k=HAUPT+1
    while voll.get(k,0)+v['mb']>1000: k+=1
    F[v['id']]=k; voll[HAUPT]-=v['mb']; voll[k]=voll.get(k,0)+v['mb']
    print(f"UMZUG: {v['id']} von Ordner {HAUPT} nach Ordner {k} (erst dort ablegen und prüfen, dann hier entfernen)")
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
    _b=f"{O}/d/{v['id']}/bild.jpg"; v['bild']=B.get(hashlib.sha256(open(_b,'rb').read()).hexdigest()) if os.path.exists(_b) else None
    v['klein']=os.path.exists(f"{O}/d/{v['id']}/klein.mp4")
json.dump(H,open(O+'/summen.json','w'))
for n in sorted(set(F.values())):
    os.makedirs(f'{O}/seite{n}',exist_ok=True)
    L=[{x:v[x] for x in('id','titel','text','tags','musik','sek','mb','urls','da','klein','kat')} for v in A if F[v['id']]==n]
    if n==HAUPT:                              # Hauptordner zeigt ALLE Videos: neueste Geschichte oben, Teile in Reihenfolge; ältere liegen im Lager (wo)
        L=[]; g={}; mb=0; kz=0; KMAX=max(0,min(1,248-sum(1 for v in A if not v['bild'])))   # höchstens 256 Dateien je Seite: je Video 1 Bild, kleine Vorschau nur für die neuesten
        for v in A: g.setdefault(v['id'][:3],[]).append(v)
        for w in sorted(g.values(),key=lambda w:-max(A.index(v) for v in w)):
            for v in sorted(w,key=lambda v:v['id']):
                e={x:v[x] for x in('id','titel','text','tags','musik','sek','mb','urls','da','klein','kat')}; m=os.path.getsize(f"{O}/d/{v['id']}/klein.mp4")/1e6 if v['klein'] else 0
                if v['bild']: e['bild']=v['bild']
                if F[v['id']]!=HAUPT: e['wo']=LINK.get(str(F[v['id']]),''); e['urls']=[]
                if mb+m>215 or kz>=KMAX:
                    if v['klein']: print('VORSCHAU-WEG (bei publish_files in remove, falls noch da): d/'+v['id']+'/klein.mp4')
                    e['klein']=False
                else: mb+=m; kz+=1 if v['klein'] else 0
                L.append(e)
    json.dump({'nr':n,'haupt':n==HAUPT,'stand':__import__('datetime').datetime.now(__import__('zoneinfo').ZoneInfo('Europe/Berlin')).strftime('%d.%m., %H:%M Uhr'),'bereiche':[{'id':b['id'],'name':b['name']} for b in KB],'videos':L,'ordner':[] if n==HAUPT else [{'nr':HAUPT,'url':LINK[str(HAUPT)]}]},open(f'{O}/seite{n}/videos.json','w'),ensure_ascii=False,indent=0)
    schub=[];g=0;S=[]
    for p in offen.get(n,[]):
        s=os.path.getsize(p)
        if g+s>63*1024*1024: S.append(schub);schub=[];g=0
        schub.append(p);g+=s
    if schub:S.append(schub)
    print(f"Ordner {n}: {sum(F[v['id']]==n for v in A)} Videos, {voll[n]} MB, fertig {sum(v['da'] for v in A if F[v['id']]==n)}, offen {len(S)} Schübe"); 
    for s in S: print('  ',' '.join(x[len(O)+3:] for x in s))
