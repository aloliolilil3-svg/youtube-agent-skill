import sys,numpy as np,wave
w=wave.open(sys.argv[1]);sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
h=256;n=1024;F=np.array([np.abs(np.fft.rfft(x[i:i+n]*np.hanning(n))) for i in range(0,len(x)-n,h)]);L=np.log1p(30*F)
fl=np.maximum(0,np.diff(L,axis=0));k=int(150*n/sr)+1;ges=fl.sum(1);tief=fl[:,:k].sum(1);fps=sr/h
def norm(a): a=a-np.convolve(a,np.ones(40)/40,'same');return np.maximum(a,0)
o=norm(ges)/norm(ges).max()+norm(tief)/norm(tief).max()
best=[]
for b in np.arange(60,180,.25):
    p=60/b*fps; ph=max(((o[np.clip((np.arange(q,len(o),p)).round().astype(int),0,len(o)-1)].mean()+.5*o[np.clip((np.arange(q,len(o),p)).round().astype(int)+1,0,len(o)-1)].mean()),q) for q in np.arange(0,p,1)); best.append((ph[0],b,ph[1]/fps))
best.sort(reverse=True);print('Tempo',[(round(a,3),b,round(c,3)) for a,b,c in best[:8]])
t=norm(tief);pk=[i for i in range(2,len(t)-2) if t[i]==t[max(0,i-8):i+9].max() and t[i]>.3*t.max()];print('Bass',[round((i+1)/fps,2) for i in pk])
e=[round(20*np.log10(np.sqrt((x[int(i*sr/2):int((i+1)*sr/2)]**2).mean())+1e-6),1) for i in range(int(len(x)/sr*2))];print('Lautstärke je 0,5 s',e)
