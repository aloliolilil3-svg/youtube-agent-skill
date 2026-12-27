#!/bin/bash
# vor.sh ZIEL ARGS… → Vorschau rechnen + Bogen (ZIEL.jpg)
S=/tmp/claude-0/s/640443428508/scratchpad; Z=$1; shift; mkdir -p $Z; cd $S/blender; (time v/bin/python $S/gh-check/studio/film3d/filme/${FILM:-letter}.py $S/filme/${NR:-500}/${TEIL:-1}/zeiten.json $Z "$@") 2>&1 | grep -v "^[0-9][0-9]:\|INFO\|Saved\|^$\|user\|sys" | cut -c1-400 | tail -${N:-14}
v/bin/python - $Z ${SP:-8} ${BR:-250} <<'P'
import sys,glob; from PIL import Image,ImageDraw
z,sp,b=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); F=sorted(f for f in glob.glob(z+'/*.png') if '.t.' not in f); h=b*16//9; n=len(F); im=Image.new('RGB',(sp*b,((n+sp-1)//sp)*h))
for i,f in enumerate(F): x=Image.open(f).convert('RGB').resize((b,h),3); ImageDraw.Draw(x).text((4,4),f.split('/')[-1][:5]+f" {int(f.split('/')[-1][:5])/30:.2f}",fill=(255,255,0)); im.paste(x,((i%sp)*b,(i//sp)*h))
im.save(z+'.jpg',quality=88); print(n,im.size)
P
