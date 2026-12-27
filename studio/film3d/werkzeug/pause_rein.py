#!/usr/bin/env python3
"""pause_rein.py ORDNER NR=SEK … -> fügt nach Satz NR zusätzlich SEK Stille ein (Platz für einen Schrei)."""
import json,pathlib,subprocess,sys
import numpy as np
R=48000; o=pathlib.Path(sys.argv[1]); p={int(a.split('=')[0]):float(a.split('=')[1]) for a in sys.argv[2:]}
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(o/'stimme.mp3'),'-ac','1','-ar',str(R),'-f','f32le','-'],check=True,capture_output=True).stdout,dtype='<f4').copy(); z=json.loads((o/'zeiten.json').read_text()); S=z['saetze']; T=[]; alt=0; plus=0.0
for i,s in enumerate(S):
    b0=s['ende']; n0=S[i+1]['start'] if i+1<len(S) else None
    for k in('start','ende'): s[k]=round(s[k]+plus,3)
    for w in s['woerter']:
        for k in('start','ende'):
            if k in w: w[k]=round(w[k]+plus,3)
    if n0 is not None and s['nr'] in p:
        m=int((b0+.65*(n0-b0))*R); t=x[alt:m].copy(); f=480; t[-f:]*=np.linspace(1,0,f); T+= [t,np.zeros(int(p[s['nr']]*R),'<f4')]; x[m:m+f]*=np.linspace(0,1,f); alt=m; plus+=p[s['nr']]
T.append(x[alt:]); y=np.concatenate(T); z['dauer']=round(z['dauer']+plus,3)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','192k',str(o/'stimme.mp3')],input=y.astype('<f4').tobytes(),check=True); (o/'zeiten.json').write_text(json.dumps(z,ensure_ascii=False,indent=1)); print('Ende',S[-1]['ende'],'Dauer',z['dauer'],len(y)/R)
