# ersetzt doppelte Kopien im Ordner durch harte Verknüpfungen auf den gleichen fertigen Film (nur bei gleicher Prüfsumme)
import os,hashlib,glob,collections
S='/tmp/claude-0/s/640443428508/scratchpad'
def h(p):
    m=hashlib.sha256()
    with open(p,'rb') as f:
        while b:=f.read(1<<22): m.update(b)
    return m.digest()
q=collections.defaultdict(list)
for p in glob.glob(S+'/filme/**/*en.mp4',recursive=True):
    if os.path.isfile(p) and not os.path.islink(p): q[os.path.getsize(p)].append(p)
n=0;sp=0
for t in sorted(glob.glob(S+'/ordner/d/*/teil*.mp4')):
    st=os.stat(t)
    for p in q.get(st.st_size,[]):
        sp_=os.stat(p)
        if sp_.st_ino==st.st_ino: break
        if sp_.st_dev==st.st_dev and h(p)==h(t):
            os.link(p,t+'.neu'); os.replace(t+'.neu',t); n+=1; sp+=st.st_size if st.st_nlink==1 else 0; break
print(n,'verknüpft,',round(sp/1e9,2),'GB frei geworden')
