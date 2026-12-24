#!/usr/bin/env python3
"""teilen.py NR TEIL NAME SATZ[,SATZ…] [ERSTER_PART] [LETZTE_KARTE] → fertigen Film in Parts ≤ 60 s teilen (Wunsch des Besitzers 24.12.2026).
Schnitt nach den genannten Satz-Nummern, genau am Bildwechsel. Jeder Part außer dem letzten: Karte „PART n COMING SOON…“; ab Part 2 vorn kurz „PART n“.
LETZTE_KARTE=1: auch der letzte Part bekommt eine Karte (Geschichte geht weiter). Ergebnis: filme/NR/TEIL/parts/NAME-pN-en.mp4 + parts.json"""
import sys,json,subprocess,os,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
S='/tmp/claude-0/s/640443428508/scratchpad'; NR,T,N,K=sys.argv[1:5]; E=int(sys.argv[5]) if len(sys.argv)>5 else 1; LK=len(sys.argv)>6 and sys.argv[6]=='1'
F=f'{S}/filme/{NR}/{T}'; V=f'{F}/{N}-en.mp4'; A=F+'/parts'; os.makedirs(A,exist_ok=True); FO=S+'/gh-check/studio/fonts/LilitaOne-Regular.ttf'; KD=1.9
z={q['nr']:q for q in json.load(open(F+'/zeiten.json'))['saetze']}
def pr(*a): return subprocess.run(a,capture_output=True,text=True,check=True).stdout
D=float(pr('ffprobe','-v','error','-select_streams','v','-show_entries','stream=duration','-of','csv=p=0',V))
def grenze(n):
    a,b=z[n]['ende'],z[n+1]['start']; t0=max(0,a-.05); d=b-t0+.25
    r=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',f'{t0:.3f}','-i',V,'-t',f'{d:.3f}','-vf','scale=54:96,format=gray','-f','rawvideo','-'],capture_output=True).stdout,np.uint8).reshape(-1,96*54).astype(float)
    q=np.abs(np.diff(r,axis=0)).mean(1); i=int(q.argmax()); f=round(t0*30)+i+1; ok=q[i]>12
    t=f/30 if ok else b-.05; print(f'Satz {n}: Ende {a:.2f}, nächster {b:.2f}, Schnitt {t:.2f}',"(Bildwechsel %.0f)"%q[i] if ok else '(kein Bildwechsel)'); return t
def schrift(txt,px,rand,y,dunkel):
    im=Image.new('RGBA',(1080,1920),(0,0,0,dunkel)); d=ImageDraw.Draw(im); ze=txt.split('|'); f=ImageFont.truetype(FO,px)
    for i,l in enumerate(ze): d.text((540,y+(i-(len(ze)-1)/2)*px*1.15),l,font=f,anchor='mm',fill=(255,255,255,255) if i else (255,214,64,255),stroke_width=rand,stroke_fill=(10,8,24,255))
    return im
cu=[int(x) for x in K.split(',')]; G=[0]+[grenze(n) for n in cu]+[min(D,z[max(z)]['ende']+.9) if LK else D]; out=[]
for i in range(len(G)-1):
    a,b=G[i],G[i+1]; p=E+i; k=i<len(G)-2 or LK; o=f'{A}/{N}-p{p}-en.mp4'; L=b-a; ges=L+(KD if k else 0)
    if ges>59.9: sys.exit(f'Part {p}: {ges:.1f} s ist zu lang')
    ein=['-ss',f'{a:.4f}','-t',f'{L:.4f}','-i',V]; fc='[0:v]setpts=PTS-STARTPTS,fps=30[v0];[0:a]asetpts=PTS-STARTPTS,afade=t=in:d=0.02'+(f',afade=t=out:st={L-.12:.3f}:d=0.12' if k else '')+'[a0]'; n=1
    if p>1 or i>0: schrift(f'PART {p}',92,12,1330,0).save(A+'/vorn.png'); ein+=['-loop','1','-t','1.5','-i',A+'/vorn.png']; fc+=f";[{n}:v]format=rgba,fade=t=out:st=1.2:d=0.3:alpha=1[t];[v0][t]overlay=eof_action=pass[v1]"; n+=1
    else: fc+=';[v0]null[v1]'
    if k:
        subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{b-.10:.3f}','-i',V,'-frames:v','1',A+'/ende.png'],check=True)
        e=Image.open(A+'/ende.png').convert('RGB').filter(ImageFilter.GaussianBlur(22)).convert('RGBA'); Image.alpha_composite(e,schrift(f'PART {p+1}|COMING SOON…',132,14,900,150)).convert('RGB').save(A+'/karte.png')
        ein+=['-loop','1','-framerate','30','-t',str(KD),'-i',A+'/karte.png']
        fc+=f";[{n}:v]zoompan=z='1+0.0009*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,format=yuv420p[kv];[v1]format=yuv420p[v2];aevalsrc='0.42*sin(2*PI*(70*t-9*t*t))*exp(-2.6*t)|0.42*sin(2*PI*(70*t-9*t*t))*exp(-2.6*t)':s=48000:d={KD}[ka];[a0]aresample=48000[a1];[v2][a1][kv][ka]concat=n=2:v=1:a=1[v][a]"
    else: fc+=';[v1]format=yuv420p[v];[a0]aresample=48000[a]'
    subprocess.run(['nice','-n','5','ffmpeg','-v','error','-y',*ein,'-filter_complex',fc,'-map','[v]','-map','[a]','-c:v','libx264','-preset','veryfast','-crf','17','-maxrate','7M','-bufsize','14M','-c:a','aac','-b:a','192k','-movflags','+faststart',o],check=True)
    ds=float(pr('ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',o)); out.append({'name':f'{N}-p{p}','part':p,'sek':round(ds,2),'story':N}); print(f'Part {p}: {ds:.1f} s, {os.path.getsize(o)/1e6:.0f} MB, {o}')
json.dump(out,open(A+'/parts.json','w'),indent=1)
