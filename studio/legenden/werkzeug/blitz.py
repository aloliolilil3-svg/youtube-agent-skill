# sucht Einzelbild-Blitze (Kopf kurz durchsichtig, wenn eine Träne endet) in fertigen Filmen
import sys,subprocess,numpy as np,glob,re
H=[n for n in range(2,1830) if any(((n/30*.55+d)%1)>.9945 for d in(0,.5))]
W,h=270,480
for f in sys.argv[1:]:
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-an','-vf',f'scale={W}:{h}','-pix_fmt','gray','-f','rawvideo','-'],capture_output=True).stdout
    A=np.frombuffer(raw,np.uint8).reshape(-1,h,W).astype(np.int16); r=[]
    def s(n):
        if n<1 or n>len(A)-2: return 0
        a=np.abs(A[n]-A[n-1]); b=np.abs(A[n+1]-A[n-1]); c=np.abs(A[n]-A[n+1]); return int(((a>28)&(c>28)&(b<12)).sum())
    for n in H:
        m=s(n); u=max(s(n-2),s(n-1),s(n+1),s(n+2))
        if m>120 and m>1.6*u: r.append((n,round(n/30,2),m,u))
    print(f.split('/')[-1][:40],r,flush=True)
