# neu_satz.py NR TEIL NAME aenderungen.json → Sätze im deutschen Text ersetzen und Nachsprech-Auftrag schreiben. {"5":"neuer Text","2":null (gleich, nur neu sprechen)}
import json,sys
S='/tmp/claude-0/s/640443428508/scratchpad/'; nr,t,name,ae=sys.argv[1:5]; ae=json.loads(ae)
p=f'{S}gh-check/studio/stories/de/{name}-de.json'; d=json.load(open(p)); roh=open(p).read()
for k,v in ae.items():
    alt=d['saetze'][int(k)-1]
    if v:
        d['saetze'][int(k)-1]=v
        if alt in d.get('text',''): d['text']=d['text'].replace(alt,v,1)
        else: print('nicht im Text:',alt)
json.dump(d,open(p,'w'),ensure_ascii=False,indent=1 if '\n "' in roh else 2); open(p,'a').write('\n')
g=f'{S}filme/{nr}/{t}/de/'; a=json.load(open(g+'auftrag.json')); a.update(saetze=d['saetze'],nur=[int(k) for k in ae],runden=int(sys.argv[5]) if len(sys.argv)>5 else 4,seed=a.get('seed',0)+40+(int(sys.argv[6]) if len(sys.argv)>6 else 0)); json.dump(a,open(g+'auftrag2.json','w'),ensure_ascii=False,indent=1); print(a['nur'],a['seed'])
