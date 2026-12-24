"""Bild → bewegter Anime-Clip auf dem eigenen Rechner (ohne Credits).
Aufruf: film.py AUFTRAG.json ZIEL   Felder: name, bild, bewegung, seed, w, h, bilder(4n+1), sigmas"""
import sys,json,os,time,hashlib,torch,numpy as np,subprocess
from PIL import Image
W='/tmp/claude-0/s/640443428508/scratchpad/malen/m/wan/'; bf=torch.bfloat16; torch.set_num_threads(int(os.environ.get('KERNE','4')))
from diffusers import WanTransformer3DModel,AutoencoderKLWan
z=json.load(open(sys.argv[1])); aus=sys.argv[2]; os.makedirs(aus,exist_ok=True); dat=lambda s:'wt/'+hashlib.md5(s.encode()).hexdigest()+'.pt'
v=AutoencoderKLWan.from_pretrained(W+'vae',torch_dtype=bf); m=torch.tensor(v.config.latents_mean).view(1,-1,1,1,1); s=torch.tensor(v.config.latents_std).view(1,-1,1,1,1); v.eval()
t=time.time(); tr=WanTransformer3DModel.from_pretrained(W+'transformer',torch_dtype=bf,low_cpu_mem_usage=True).eval(); print('geladen %.0f s'%(time.time()-t),flush=True)
def zeig(x,name,fps=24):
    a=((x[0].float().clamp(-1,1)+1)*127.5).round().byte().permute(1,2,3,0).numpy(); n,h,w,_=a.shape
    p=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w}x{h}','-r',str(fps),'-i','-','-c:v','libx264','-crf','12','-pix_fmt','yuv420p',name],stdin=subprocess.PIPE); p.communicate(a.tobytes())
for q in z:
    f=f"{aus}/{q['name']}.mp4"
    if os.path.exists(f): continue
    w,h,n=q.get('w',480),q.get('h',832),q.get('bilder',49); g=torch.Generator().manual_seed(q.get('seed',1)); t0=time.time()
    with torch.inference_mode():
        b=Image.open(q['bild']).convert('RGB'); r=max(w/b.width,h/b.height); b=b.resize((round(b.width*r),round(b.height*r)),Image.LANCZOS); x0,y0=(b.width-w)//2,(b.height-h)//2; b=b.crop((x0,y0,x0+w,y0+h))
        x=(torch.from_numpy(np.array(b)).float()/127.5-1).permute(2,0,1)[None,:,None].to(bf)
        c=((v.encode(x).latent_dist.mode().float()-m)/s); L=(n-1)//4+1; H,B=c.shape[-2:]
        e=torch.load(dat(q['bewegung'])); E=torch.zeros(1,512,e.shape[1],dtype=bf); E[0,:e.shape[0]]=e
        ma=torch.ones(1,1,L,H,B); ma[:,:,0]=0; C=torch.zeros(1,c.shape[1],L,H,B); C[:,:,:1]=c
        y=torch.randn(C.shape,generator=g); S=[5*a/(1+4*a) for a in q.get('sigmas',[1,.75,.5,.25])]
        print(q['name'],'Vorbereitung %.0f s'%(time.time()-t0),tuple(C.shape),flush=True)
        for i,sg in enumerate(S):
            y=(1-ma)*C+ma*y; ts=(ma[0,0][:,::2,::2]*sg*1000).flatten()[None]
            u=tr(hidden_states=y.to(bf),timestep=ts,encoder_hidden_states=E,return_dict=False)[0].float()
            a=y-sg*u; y=a if i==len(S)-1 else (1-S[i+1])*a+S[i+1]*torch.randn(C.shape,generator=g)
            print(' Schritt',i+1,'%.0f s'%(time.time()-t0),flush=True)
        y=(1-ma)*C+ma*y; torch.save(y.to(bf).clone(),f"{aus}/{q['name']}.pt")
        zeig(v.decode((y*s+m).to(bf),return_dict=False)[0],f+'.tmp.mp4'); os.replace(f+'.tmp.mp4',f)
    print(q['name'],'fertig %.0f s'%(time.time()-t0),flush=True)
