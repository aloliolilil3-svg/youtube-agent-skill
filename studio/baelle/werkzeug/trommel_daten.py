# Daten zu trommel.js (488): Farben nach dem Platz im fertigen Rad (Zeit 31.5 s), Zahl der noch fallenden Bälle
import sys,json,numpy as np
b,z=sys.argv[1:3]; e=json.load(open(b+'.e'));N=len(e['r']);P=np.fromfile(b,dtype=np.int16).reshape(-1,4+3*N).astype(float)
X=P[:,4::3]/16-540;Y=P[:,5::3]/16-1010;om=P[:,1]/1000;F=len(P)
rel=np.hypot(np.gradient(X,axis=0)*60+om[:,None]*Y,np.gradient(Y,axis=0)*60-om[:,None]*X)
c=np.cumsum(np.vstack([np.zeros((1,N)),rel>90]),axis=0);k=15
los=[int(N-((c[min(F,f+k)]-c[max(0,f-k)])==0).sum()) for f in range(F)]
f=int(31.5*60);an=np.arctan2(Y[f],X[f])-P[f,0]/1000;fa=np.floor((an/(2*np.pi)%1)*12).astype(int)%12
W=np.unwrap(P[:,0]/1000)
# Tempo der Bälle gegen die Trommel (für das Rauschen) und Deckenzahl
rausch=[int(rel[g].mean()) for g in range(0,F,6)]
open(z,'w').write('// Ereignisse zu trommel.js (488): Startwert 19, erzeugt mit ../werkzeug/trommel.c\nexport const E = '+json.dumps({'n':N,'r':e['r'],'farbe':fa.tolist(),'los':los[::6],'rausch':rausch},separators=(',',':'))+';\n')
print(N,los[17*60:34*60:30]);print(rausch[::10]);n0=[g/60 for g in range(F) if los[g]==0];print(n0[0],n0[-1],[g/60 for g in range(int(n0[0]*60),int(32.6*60)) if los[g]>0][:9]);print('Winkel',W[-1])
