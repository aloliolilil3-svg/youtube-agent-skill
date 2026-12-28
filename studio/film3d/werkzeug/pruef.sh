#!/bin/bash
# pruef.sh NR TEIL NAME → fertigen Film prüfen (Master, Ton, Blitze, Bogen), Rohbilder löschen, kleine Fassung = en.mp4
S=/tmp/claude-0/s/640443428508/scratchpad; D=$S/filme/$1/$2; N=$3; cd $D || exit 1; tail -n 12 ganz.log | cut -c1-200
n=$(ls bilder | grep -c jpg); m=$(ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 roh-ohne-text.mp4); k=$(ffprobe -v error -select_streams v -show_entries stream=r_frame_rate,nb_frames,width,height -of csv=p=0 $N-klein.mp4); echo "Bilder $n Master $m klein $k"
if ffmpeg -nostdin -v error -xerror -i roh-ohne-text.mp4 -f null - && [ "$m" = "$((2*n))" ]; then echo MASTER OK; rm -r bilder; mv $N-klein.mp4 $N-en.mp4; else echo "MASTER FEHLER"; exit 1; fi
python3 - $D/$N-en.mp4 $S/neu/bogen_$N.jpg <<'E'
import subprocess,sys
from PIL import Image
f,o=sys.argv[1:3]; d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
T=[0,.3,.6,.9,1.2,1.6,2.0]+[2.4+i*(d-2.6)/28 for i in range(29)]; B=Image.new('RGB',(216*9,384*4))
for i,t in enumerate(T):
    r=subprocess.run(['ffmpeg','-v','error','-ss',f'{t:.3f}','-i',f,'-frames:v','1','-vf','scale=216:384','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    if len(r)==216*384*3: B.paste(Image.frombytes('RGB',(216,384),r),(i%9*216,i//9*384))
B.save(o,quality=88)
E
df -h /tmp | tail -1
