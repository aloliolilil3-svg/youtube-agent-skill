import subprocess,sys,json,os,glob
os.environ['P']='.003,.98,.9,.105,.085,10,16'
def lauf(nr):
    r=subprocess.run(['./pool','r',str(nr)],capture_output=True,text=True); F=[list(map(int,z.split())) for z in r.stdout.strip().split('\n')]; P=[];K=[];B=[]
    for l in r.stderr.split('\n'):
        a=l.split()
        if not a: continue
        if a[0]=='P': P.append([float(a[1]),int(a[2]),int(a[3]),int(a[4])])
        elif a[0]=='K': K.append([float(a[1]),float(a[2]),int(a[3])])
        elif a[0]=='B': B.append([float(a[1]),float(a[2]),int(a[3])])
        elif a[0]=='E': E=a[1:]
    return F,P,K,B,E
if sys.argv[1]=='zeig':
    for nr in sys.argv[2:]:
        F,P,K,B,E=lauf(int(nr)); print(nr,E,'Taschen',[(p[0],p[1]) for p in P])
else:
    V=[]
    for nr in sys.argv[2:]:
        F,P,K,B,E=lauf(int(nr)); K2=[];le=-1
        for k in K:
            if k[0]-le>.012 and k[1]>.25: K2.append([k[0],round(k[1],2)]);le=k[0]
        V.append({'nr':int(nr),'n':len([p for p in P if p[1]]),'F':[[ -1 if v<0 and row[j//2*2]==-1 and row[j//2*2+1]==-1 else v for j,v in enumerate(row)] for row in F],'P':P,'K':K2})
    G=[]
    for nr in range(2,37): 
        F=lauf(nr)[0]; G.append([F[min(i,len(F)-1)] for i in range(0,60*5,4)])
    open(sys.argv[1],'w').write('// gerechnet mit studio/baelle/werkzeug/billard.c – jede Zahl nr ist die Nummer des echten Versuchs\nexport const D = '+json.dumps({'V':V,'G':G},separators=(',',':'))+';\n'); print(os.path.getsize(sys.argv[1]),[(v['nr'],v['n'],len(v['F'])/60) for v in V])
