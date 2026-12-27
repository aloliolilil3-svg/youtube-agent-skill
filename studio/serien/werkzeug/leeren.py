"""leeren.py: hochgeladene Film-Teile in ordner/d durch leere Platzhalter ersetzen (Prüfsumme steht in summen.json, Original liegt in filme/)."""
import json,glob,os
O='/tmp/claude-0/s/640443428508/scratchpad/ordner'; H=json.load(open(O+'/summen.json')); B=json.load(open(O+'/blobs.json')); 
try: B={**B,**json.load(open(O+'/vorrang.json'))}
except Exception as e: print(e)
g=n=0
for p in glob.glob(O+'/d/*/teil*.mp4'):
    s=os.path.getsize(p)
    if s and p in H and B.get(H[p]):
        os.unlink(p); open(p,'w').close(); g+=s; n+=1
print(n,'Teile geleert',round(g/1e9,2),'GB')
