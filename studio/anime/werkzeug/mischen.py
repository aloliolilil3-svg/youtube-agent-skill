import torch,json,re,os
from safetensors import safe_open
from safetensors.torch import save_file
M='m/'; torch.set_num_threads(2)
lo=safe_open(M+'dmd2.safetensors','pt'); lk=set(lo.keys()); print(len(lk),sorted(lk)[:3])
u=safe_open(M+'ani/unet/diffusion_pytorch_model.safetensors','pt'); aus=M+'ani/unet_dmd'; os.makedirs(aus,exist_ok=True)
teil={};gr=0;n=0;idx={};tr=0;ges=0
def weg():
    global teil,gr,n
    f=f'diffusion_pytorch_model-{n:05d}.safetensors'; save_file(teil,aus+'/'+f,metadata={'format':'pt'}); [idx.__setitem__(k,f) for k in teil]; teil={};gr=0;n+=1
for k in u.keys():
    w=u.get_tensor(k); m='lora_unet_'+k[:-7].replace('.','_') if k.endswith('.weight') else None
    if m and m+'.lora_down.weight' in lk:
        d=lo.get_tensor(m+'.lora_down.weight').float(); up=lo.get_tensor(m+'.lora_up.weight').float()
        al=float(lo.get_tensor(m+'.alpha')) if m+'.alpha' in lk else d.shape[0]; s=al/d.shape[0]
        if w.dim()==4: x=(up.flatten(1)@d.flatten(1)).view(w.shape) if d.shape[2]==1 or up.shape[2]==1 else None
        else: x=up@d
        w=w.float()+s*x; tr+=1
    w=w.to(torch.bfloat16).contiguous().clone(); teil[k]=w; gr+=w.numel()*2; ges+=w.numel()*2
    if gr>8e8: weg()
weg(); json.dump({'metadata':{'total_size':ges},'weight_map':idx},open(aus+'/diffusion_pytorch_model.safetensors.index.json','w')); 
import shutil; shutil.copy(M+'ani/unet/config.json',aus); print('Anpassungen',tr,'von',len([k for k in lk if k.endswith('down.weight')]),'Teile',n)
