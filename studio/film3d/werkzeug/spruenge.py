# findet Mischbilder (60-Bilder-Zwischenbild über einen harten Schnitt): gerade n-1 und n+1 sehr verschieden
import sys,subprocess,numpy as np
W,h=90,160
raw=subprocess.run(['ffmpeg','-nostdin','-v','error','-i',sys.argv[1],'-an','-vf',f'scale={W}:{h}','-pix_fmt','gray','-f','rawvideo','-'],capture_output=True).stdout
A=np.frombuffer(raw,np.uint8).reshape(-1,h,W).astype(np.float32)
d1=np.abs(A[1:]-A[:-1]).mean((1,2)); d2=np.abs(A[2:]-A[:-2]).mean((1,2))
print(len(A))
for n in range(1,len(A)-1,2):
    s=d2[n-1]; nach=np.median(d2[max(0,n-12):n+12])
    if s>12 and s>4*nach: print(n,round(n/60,2),'sprung',round(float(s),1),'umfeld',round(float(nach),1),'links',round(float(d1[n-1]),1),'rechts',round(float(d1[n]),1), 'MISCHBILD' if min(d1[n-1],d1[n])>.2*s else 'sauber')
