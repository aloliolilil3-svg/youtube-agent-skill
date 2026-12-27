# Ereignisse aus reisst.c für den Ton ausdünnen: python3 ../werkzeug/reissdaten.py (im Ordner figur)
E=[l.split() for l in open('daten494/k.bin.e')]; out=[]; last={0:-1,1:-1,2:-1}
for t,x,v,a in E:
    t,x,v,a=float(t),int(x),int(v),int(a)
    if a>2: out.append([round(t,3),x,v,a]); continue
    if v<380 or t-last[a]<(.03 if a==1 else .05): continue
    last[a]=t; out.append([round(t,3),x,v,a])
open('reissdaten.js','w').write('// Ereignisse aus ../werkzeug/reisst.c: Zeit, x, Tempo, Art (0 Ball, 1 Schnur, 2 Boden, 3 Riss mit Ballzahl, 4 neuer Ball: x = Anzahl)\nexport const E = '+str(out).replace(' ','')+';\n'); print(len(out))
