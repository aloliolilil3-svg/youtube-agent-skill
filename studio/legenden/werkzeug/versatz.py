import wave,numpy as np
def l(p):
    w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),'<i2').astype('f4')
a,b=l(__import__('sys').argv[1]),l(__import__('sys').argv[2]);sr=22050
print('alt',len(a)/sr,'neu',len(b)/sr)
# wo liegt jedes 2-s-Stück des neuen Clips im alten?
n=2**20
A=np.fft.rfft(a,n);cs=np.concatenate([[0],np.cumsum(a.astype('f8')**2)])
for s in np.arange(0,len(b)/sr-1.9,1.0):
    q=b[int(s*sr):int((s+2)*sr)];c=np.fft.irfft(A*np.conj(np.fft.rfft(q,n)),n)[:max(1,len(a)-len(q))]
    nn=np.sqrt((cs[len(q):len(q)+len(c)]-cs[:len(c)])*(q.astype('f8')**2).sum())+1;r=np.where(nn>0.05*nn.max(),c/nn,0);i=int(np.argmax(r));print(f"neu {s:.0f}s = alt {i/sr:.3f}s  Versatz {i/sr-s:.3f}  Ähnlichkeit {r[i]:.2f}")
