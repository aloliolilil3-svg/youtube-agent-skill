#!/bin/bash
# vor2.sh FILM NR TEIL ZIELORDNER [ARGS] → Vorschau in zwei Prozessen (Orte "rk" und "f" getrennt), dann Bogen ZIEL.jpg
S=/tmp/claude-0/s/640443428508/scratchpad; F=$1; NR=$2; T=$3; Z=$4; shift 4; mkdir -p $Z; cd $S/blender
for o in $(echo ${ORTE:-rk f}); do v/bin/python $S/gh-check/studio/film3d/filme/$F.py $S/filme/$NR/$T/zeiten.json $Z --ort $o "$@" > $Z-$o.log 2>&1 & done; wait
grep -h -B3 "Error\|SystemExit" $Z-*.log | cut -c1-300 | tail -12; for o in $(echo ${ORTE:-rk f}); do grep "BILD" $Z-$o.log | tail -1; done
v/bin/python - $Z ${SP:-10} ${BR:-190} <<'Q'
import sys,glob; from PIL import Image,ImageDraw
z,sp,b=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); F=sorted(f for f in glob.glob(z+'/*.png') if '.t.' not in f); h=b*16//9; n=len(F); im=Image.new('RGB',(sp*b,((n+sp-1)//sp)*h))
for i,f in enumerate(F): x=Image.open(f).convert('RGB').resize((b,h),3); ImageDraw.Draw(x).text((4,4),f"{int(f.split('/')[-1][:5])/30:.2f}",fill=(255,255,0)); im.paste(x,((i%sp)*b,(i//sp)*h))
im.save(z+'.jpg',quality=90); print(n,im.size)
Q
