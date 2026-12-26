# findet einzelne kaputte Bilder auch in einem Teil des Bildes: ein Feld weicht von beiden Nachbarn stark ab, die Nachbarn sind dort aber gleich
import sys,subprocess,numpy as np
for f in sys.argv[1:]:
    W,H=72,128; r=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf',f'scale={W}:{H}:flags=area','-f','rawvideo','-pix_fmt','rgb24','-'],stdin=subprocess.DEVNULL,capture_output=True).stdout
    a=np.frombuffer(r,np.uint8).reshape(-1,H,W,3).astype(np.float32); d=np.abs(np.diff(a,axis=0)).mean(3); e=np.abs(a[2:]-a[:-2]).mean(3); t=[]
    for i in range(1,len(a)-1):
        b=((d[i-1]>26)&(d[i]>26)&(e[i-1]<9)).mean()
        if b>.035: t.append((i,round(float(b),3)))
    print(f.split('/')[-1],t)
