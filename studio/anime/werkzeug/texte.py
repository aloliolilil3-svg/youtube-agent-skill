"""Bewegungs-Texte für das Video-Modell vorbereiten: holt jede Schicht des Sprachteils einzeln aus dem Netz (kein Plattenplatz nötig).
Aufruf: texte.py AUFTRAG.json ZIEL   (Feld „bewegung“)"""
import sys,json,os,hashlib,struct,subprocess,torch,time
from concurrent.futures import ThreadPoolExecutor
R='https://huggingface.co/yetter-ai/Wan2.2-TI2V-5B-Turbo-Diffusers/resolve/main/text_encoder/'
W='/tmp/claude-0/s/640443428508/scratchpad/malen/m/wan/'; torch.set_num_threads(int(os.environ.get('KERNE','3')))
def hol(f,a,b):
    for _ in range(5):
        r=subprocess.run(['curl','-sfL','-r',f'{a}-{b-1}',R+f],capture_output=True).stdout
        if len(r)==b-a: return r
        time.sleep(1)
    raise SystemExit('Laden fehlgeschlagen')
wm=json.load(open(W+'text_encoder/model.safetensors.index.json'))['weight_map']; kopf={}
for f in set(wm.values()):
    n=struct.unpack('<Q',hol(f,0,8))[0]; h=json.loads(hol(f,8,8+n)); kopf[f]=(8+n,h)
DT={'BF16':torch.bfloat16,'F16':torch.float16,'F32':torch.float32}
def ort(k): f=wm[k]; b,h=kopf[f]; return f,b,h[k]
def ten(k):
    f,b,i=ort(k); a,e=i['data_offsets']; return torch.frombuffer(bytearray(hol(f,b+a,b+e)),dtype=DT[i['dtype']]).view(i['shape'])
from transformers import AutoTokenizer,UMT5EncoderModel,UMT5Config
z=json.load(open(sys.argv[1])); aus=sys.argv[2]; os.makedirs(aus,exist_ok=True); dat=lambda s:aus+'/'+hashlib.md5(s.encode()).hexdigest()+'.pt'
P=[p for p in dict.fromkeys(q['bewegung'] for q in z if 'bewegung' in q) if not os.path.exists(dat(p))]
if not P: sys.exit()
tk=AutoTokenizer.from_pretrained(W+'tokenizer'); t=tk(P,padding='longest',truncation=True,max_length=512,return_tensors='pt'); ids,ma=t.input_ids,t.attention_mask
c=UMT5Config.from_pretrained(W+'text_encoder'); 
ek='shared.weight' if 'shared.weight' in wm else 'encoder.embed_tokens.weight'
f,b,i=ort(ek); a,_=i['data_offsets']; D=i['shape'][1]; bp=2 if i['dtype']!='F32' else 4; u=ids.unique().tolist()
with ThreadPoolExecutor(8) as ex: rows=list(ex.map(lambda r:hol(f,b+a+r*D*bp,b+a+(r+1)*D*bp),u))
E=torch.stack([torch.frombuffer(bytearray(r),dtype=DT[i['dtype']]) for r in rows]).to(torch.bfloat16); pos={r:n for n,r in enumerate(u)}
x=E[torch.tensor([[pos[q] for q in r] for r in ids.tolist()])]
with torch.device('meta'): m=UMT5EncoderModel(c)
m.eval(); enc=m.encoder; mask=(1.0-ma[:,None,None,:].to(torch.bfloat16))*torch.finfo(torch.bfloat16).min
def schicht(n): p=f'encoder.block.{n}.'; ks=[k for k in wm if k.startswith(p)]; 
def lade(n):
    p=f'encoder.block.{n}.'; ks=[k for k in wm if k.startswith(p)]
    with ThreadPoolExecutor(5) as ex: return {k[len(p):]:v.to(torch.bfloat16) for k,v in zip(ks,ex.map(ten,ks))}
t0=time.time(); L=c.num_layers
with torch.inference_mode(), ThreadPoolExecutor(1) as v:
    nx=v.submit(lade,0)
    for n in range(L):
        sd=nx.result(); nx=v.submit(lade,n+1) if n+1<L else None
        bl=enc.block[n]; bl.load_state_dict(sd,assign=True); r=bl(x,attention_mask=mask); x=r[0] if isinstance(r,tuple) else r; enc.block[n]=None if False else torch.nn.Identity(); del sd,bl
        print(n,'%.0f s'%(time.time()-t0),float(x.float().std()),flush=True)
    fn=ten('encoder.final_layer_norm.weight').float(); y=x.float(); y=y*torch.rsqrt(y.pow(2).mean(-1,keepdim=True)+c.layer_norm_epsilon)*fn
for p,q,mm in zip(P,y,ma): torch.save(q[:int(mm.sum())].to(torch.bfloat16).clone(),dat(p))
print('fertig',len(P))
