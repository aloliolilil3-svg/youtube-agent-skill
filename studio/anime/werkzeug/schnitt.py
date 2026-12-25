"""Anime-Kampf schneiden: Bilder und Clips → 1080×1920, 30 fps, mit Zoom, Wackeln, Tempolinien, Tusche-Blitzen, Funken und eigenen Geräuschen.
Aufruf: schnitt.py LISTE.py ZIEL.mp4 [von bis]     LISTE.py setzt BILDER, CLIPS (Ordner) und T = [szene(...), ...]"""
import sys,os,json,math,subprocess,glob
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageChops,ImageEnhance
W,H,FPS=1080,1920,30; S='/tmp/claude-0/s/640443428508/scratchpad/'; FONT=S+'gh-check/studio/fonts/'
rng=np.random.default_rng(6)
def szene(q,d,z=(1.02,1.14),pan=((0,0),(0,0)),dreh=0,wackel=0,linien=0,lfarbe=(255,255,255),funken=None,tusche=(),blitz=(),farbbruch=(),tempo=12,ab=0,ton=(),text=None,ease=1,dunkel=0): return dict(locals())
ns={'szene':szene}; exec(open(sys.argv[1]).read(),ns); T=ns['T']; B=[S+'malen/'+x for x in ns['BILDER']]; CL=[S+'malen/'+x for x in ns['CLIPS']]
def lade(q):
    for c in CL:
        if os.path.exists(f'{c}/{q}.mp4'):
            w,h=map(int,subprocess.run(['ffprobe','-v','error','-show_entries','stream=width,height','-of','csv=p=0:s=x',f'{c}/{q}.mp4'],capture_output=True,text=True).stdout.strip().split('x'))
            r=subprocess.run(['ffmpeg','-v','error','-i',f'{c}/{q}.mp4','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
            a=np.frombuffer(r,np.uint8).reshape(-1,h,w,3); return [passt(Image.fromarray(x)) for x in a],True
    for b in B:
        if os.path.exists(f'{b}/{q}.png'): return [passt(Image.open(f'{b}/{q}.png').convert('RGB'))],False
    raise SystemExit('fehlt: '+q)
LUT=[int(255*min(1,max(0,((v/255-.035)/.9))**1.12*1.04)) for v in range(256)]
def farbe(i):  # kräftiger: tiefe Schatten, mehr Farbe, leichtes Leuchten in den Lichtern
    i=ImageEnhance.Color(i.point(LUT*3)).enhance(1.28); i=ImageEnhance.Contrast(i).enhance(1.12)
    g=i.resize((297,528)).point([0]*150+[int((v-150)*1.1) for v in range(150,256)] if False else [max(0,int((v-165)*.55)) for v in range(256)]*3).filter(ImageFilter.GaussianBlur(9)).resize(i.size,Image.BILINEAR); return ImageChops.screen(i,g)
def passt(i):  # auf 1188×2112 (10 % Rand für Zoom und Wackeln)
    z=max(1188/i.width,2112/i.height); i=i.resize((round(i.width*z),round(i.height*z)),Image.LANCZOS)
    x,y=(i.width-1188)//2,(i.height-2112)//2; return farbe(i.crop((x,y,x+1188,y+2112)).filter(ImageFilter.UnsharpMask(2.2,80,2)))
def linien(st,f,far):  # Tempolinien vom Rand zur Mitte, alle 2 Bilder neu (wie gezeichnet)
    r=np.random.default_rng(f//2+77); m=Image.new('L',(W//2,H//2),0); d=ImageDraw.Draw(m); cx,cy=W/4,H/4
    for _ in range(int(80*st)):
        a=r.uniform(0,2*math.pi); b=r.uniform(.006,.026); i=r.uniform(.42,.85); 
        p=lambda w,k:(cx+math.cos(w)*W*.75*k,cy+math.sin(w)*H*.36*k); d.polygon([p(a,i),p(a-b,2),p(a+b,2)],fill=int(r.uniform(120,235)))
    return Image.new('RGB',(W,H),far),m.resize((W,H),Image.BILINEAR)
class Funken:
    def __init__(s,far,n,sd): r=np.random.default_rng(sd); s.p=r.uniform([0,0],[W,H],(n,2)); s.v=np.stack([r.uniform(-90,90,n),r.uniform(-520,-160,n)],1); s.g=r.uniform(3,10,n); s.f=far
    def mal(s,b,t):
        e=Image.new('RGB',(W//2,H//2)); d=ImageDraw.Draw(e)
        for (x,y),(u,v),g in zip(s.p,s.v,s.g):
            X=(x+u*t+20*math.sin(t*5+x))%W/2; Y=(y+v*t)%H/2; d.line([X,Y,X-u*.012,Y-v*.012],fill=s.f,width=max(1,int(g/2)))
        g=e.filter(ImageFilter.GaussianBlur(5)); e=ImageChops.add(ImageChops.add(e,g),g).resize((W,H),Image.BILINEAR); return ImageChops.screen(b,e)
def tusche(b,neg):
    g=np.asarray(b.convert('L').filter(ImageFilter.GaussianBlur(2)),np.float32); lo,hi=np.percentile(g,[12,88]); g=np.clip((g-lo)/(hi-lo+1),0,1); g=1/(1+np.exp(-(g-.5)*16)); g=1-g if neg else g; return Image.fromarray((g*255).astype(np.uint8)).convert('RGB')
yy,xx=np.mgrid[0:H,0:W].astype(np.float32); VI=Image.fromarray((255*np.clip(1.12-.55*(((xx-W/2)/W)**2+((yy-H/2)/H)**2)*2,0,1)).astype(np.uint8)).convert('RGB')
def schrift(b,tx,t,d):
    s,y=tx if isinstance(tx,tuple) else (tx,.2); f=ImageFont.truetype(ns.get('SCHRIFT',sorted(glob.glob(FONT+'*.ttf'))[0]),int(104*(1+.35*max(0,1-t*9)))); Z=s.split('\n'); dr=ImageDraw.Draw(b); Y=H*y
    for z in Z: dr.text((W/2,Y),z,font=f,fill=(255,255,255),stroke_width=11,stroke_fill=(10,8,20),anchor='mm'); Y+=118
    return b
t0=0; plan=[]
for s in T: s['t0']=t0; t0+=s['d']; plan+=[dict(t=round(max(0,s['t0']+a),3),geraeusch=g,staerke=st) for a,g,st in s['ton']]
D=t0; von,bis=(float(sys.argv[3]),float(sys.argv[4])) if len(sys.argv)>4 else (0,D); print('Länge %.2f s, %d Szenen'%(D,len(T)),flush=True); tmp=sys.argv[2]+'.bild.mp4'
p=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','16','-preset','fast','-pix_fmt','yuv420p',tmp],stdin=subprocess.PIPE)
akt=None
for f in range(round(von*FPS),round(bis*FPS)):
    t=f/FPS; k=max(i for i,s in enumerate(T) if s['t0']<=t+1e-6); s=T[k]; u=max(0,t-s['t0']); a=min(1,u/s['d'])
    if k!=akt: akt=k; X,istclip=lade(s['q']); Fu=Funken(*s['funken'],k) if s['funken'] else None
    b=X[min(len(X)-1,int(s['ab']+u*s['tempo']))]; e=a**s['ease']; z=s['z'][0]+(s['z'][1]-s['z'][0])*e
    (x0,y0),(x1,y1)=s['pan']; r=np.random.default_rng(f//2); w=s['wackel']*max(0,1-u*2.2)+s['wackel']*.18; dx,dy=(r.uniform(-1,1,2)*w)
    cx=594+(x0+(x1-x0)*e)*54+dx; cy=1056+(y0+(y1-y0)*e)*96+dy; bw,bh=W/z,H/z; cx=min(max(cx,bw/2),1188-bw/2); cy=min(max(cy,bh/2),2112-bh/2)
    if s['dreh']: b=b.rotate(s['dreh']*(1-e),Image.BILINEAR,center=(cx,cy))
    b=b.resize((W,H),Image.BICUBIC,box=(cx-bw/2,cy-bh/2,cx+bw/2,cy+bh/2))
    if s['linien']: c,m=linien(s['linien'],f,s['lfarbe']); b=Image.composite(c,b,m)
    if Fu: b=Fu.mal(b,u)
    b=ImageChops.multiply(b,VI)
    if s['dunkel']: b=Image.blend(b,Image.new('RGB',(W,H)),s['dunkel'])
    for q in s['farbbruch']:
        if 0<=u-q<.2: o=int(26*(1-(u-q)/.2)); R,G,Bl=b.split(); b=Image.merge('RGB',(ImageChops.offset(R,o,0),G,ImageChops.offset(Bl,-o,0)))
    for q in s['tusche']:
        if 0<=u-q<4/30: b=tusche(b,u-q<2/30)
    for q,far in s['blitz']:
        if 0<=u-q<.16: b=Image.blend(b,Image.new('RGB',(W,H),far),.72*(1-(u-q)/.16))
    if s['text']: b=schrift(b,s['text'],u,s['d'])
    p.stdin.write(b.tobytes())
p.stdin.close(); p.wait(); ei={'version':1,'dauer':round(D,3),'cues':sorted(plan,key=lambda c:c['t']),'teppiche':ns.get('TEPPICHE',[]),'musik_vorschlag':None}; json.dump(ei,open(sys.argv[2]+'.plan.json','w'),indent=1,ensure_ascii=False)
if von==0 and bis==D:
    o=sys.argv[2]+'.ton'; r=subprocess.run(['python3','studio/ton/mischen.py','--plan',os.path.abspath(sys.argv[2])+'.plan.json','--ordner',os.path.abspath(o)],cwd=S+'gh-check',capture_output=True,text=True); print((r.stdout+r.stderr)[-600:])
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',tmp,'-i',o+'/geraeusche.wav']+(['-i',o+'/bett.wav','-filter_complex','[1][2]amix=2:normalize=0,'+'loudnorm=I=-13.5:TP=-1.5:LRA=11,aresample=48000[a]'] if ns.get('TEPPICHE') else ['-filter_complex','[1]loudnorm=I=-13.5:TP=-1.5:LRA=11,aresample=48000[a]'])+['-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','256k','-shortest','-movflags','+faststart',sys.argv[2]])
print('fertig')
