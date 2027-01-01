# einfarbig.py FILM… → Stellen, an denen das Bild (ohne Untertitel) fast nur eine Farbe hat = Kamera in der Wand
import sys,subprocess,numpy as np
for f in sys.argv[1:]:
    r=subprocess.run(['ffmpeg','-nostdin','-v','error','-skip_frame','default','-i',f,'-vf','fps=6,scale=36:64','-f','rawvideo','-pix_fmt','gray','-'],capture_output=True).stdout
    a=np.frombuffer(r,np.uint8).reshape(-1,64,36).astype(float); b=np.concatenate([a[:,:42],a[:,50:]],1); s=b.reshape(len(b),-1).std(1)
    print(f.split('/')[-1][:-4],len(a),[(round(i/6,1),round(float(s[i]),1)) for i in np.where(s<6)[0]][:12],flush=True)
