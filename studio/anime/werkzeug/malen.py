"""Freies Anime-Modell auf dem eigenen Rechner (ohne Credits).
Aufruf: malen.py AUFTRAG.json ZIELORDNER   Auftrag = Liste: name, prompt, seed, w, h, schritte, [bild, staerke]"""
import sys,json,time,torch,os,hashlib,subprocess
M='/tmp/claude-0/s/640443428508/scratchpad/malen/m'; bf=torch.bfloat16
a=json.load(open(sys.argv[1])); aus=sys.argv[2]; os.makedirs(aus,exist_ok=True); tx=aus+'/texte'; os.makedirs(tx,exist_ok=True)
torch.set_num_threads(int(os.environ.get('KERNE','4')))
dat=lambda s: tx+'/'+hashlib.md5(s.encode()).hexdigest()+'.pt'
from diffusers import StableDiffusionXLPipeline as P,StableDiffusionXLImg2ImgPipeline as PI,EulerDiscreteScheduler as Eu,UNet2DConditionModel as U
if len(sys.argv)>3:   # nur Texte
    p=P.from_pretrained(M+'/ani',unet=None,vae=None,torch_dtype=bf)
    with torch.inference_mode():
        for z in a:
            if not os.path.exists(dat(z['prompt'])):
                q=p.encode_prompt(z['prompt'],device='cpu',num_images_per_prompt=1,do_classifier_free_guidance=False); torch.save((q[0].clone(),q[2].clone()),dat(z['prompt']))
    sys.exit()
from PIL import Image
if any(not os.path.exists(dat(z['prompt'])) for z in a): subprocess.run([sys.executable,'-I',__file__,sys.argv[1],aus,'texte'],check=True)
t=time.time(); u=U.from_pretrained(M+'/ani/'+os.environ.get('NETZ','unet_dmd')+'',torch_dtype=bf,low_cpu_mem_usage=True)
p=P.from_pretrained(M+'/ani',unet=u,text_encoder=None,text_encoder_2=None,tokenizer=None,tokenizer_2=None,torch_dtype=bf)
from diffusers import LCMScheduler; p.scheduler=LCMScheduler.from_config(p.scheduler.config,original_inference_steps=50,timestep_spacing='trailing')
p.vae.enable_tiling(); p.set_progress_bar_config(disable=True)
i2i=PI(**p.components,requires_aesthetics_score=False); i2i.set_progress_bar_config(disable=True)
print('geladen %.0f s'%(time.time()-t),flush=True)
for z in a:
    f=f"{aus}/{z['name']}.png"
    if os.path.exists(f): continue
    t=time.time(); e=torch.load(dat(z['prompt'])); k=dict(prompt_embeds=e[0],pooled_prompt_embeds=e[1],guidance_scale=0.0,generator=torch.Generator().manual_seed(z.get('seed',1)))
    w,h=z.get('w',768),z.get('h',1344)
    with torch.inference_mode():
        if 'bild' in z:
            st=z.get('staerke',.5); b=Image.open(z['bild']).convert('RGB').resize((w,h),Image.LANCZOS)
            r=i2i(image=b,strength=st,num_inference_steps=max(4,round(3/st)),**k)
        else: r=p(width=w,height=h,num_inference_steps=z.get('schritte',4),**k)
    r.images[0].save(f+'.tmp','png'); os.replace(f+'.tmp',f); print(z['name'],'%.0f s'%(time.time()-t),flush=True)
