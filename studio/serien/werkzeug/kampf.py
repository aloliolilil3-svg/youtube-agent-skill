# ★ KAMPF-LOOK für JEDEN Block-Film (Wunsch des Besitzers, 26.12.2026: „bei jeder Blockanimation die Qualität wie bei den Battles“)
# Aufruf im Drehbuch direkt vor f.fertig():  kampf(f, 'BAT…', tafeln={szene:(TEXT,klein)}, ohne=[…])
#  licht = ein Buchstabe je Szene: T Tag, A Abend, N Nacht, B Boss, G Gold (Wechsel genau auf die Wendung, mindestens drei Welten je Film)
#  Riesentiere und Gegner bekommen einen Neonrand in der Lichtfarbe, Wackel-Szenen Druckwelle + Tempolinien, Namen und Zahlen eine Spiel-Tafel, jede zweite ruhige Einstellung eine schnelle Kamera.
from bau124 import SW,TL,AP
LICHT={'T':('kampftag','#4ad0ff'),'A':('kampfabend','#ff4fb4'),'N':('kampfnacht','#38e0ff'),'B':('kampfboss','#ff2a50'),'G':('kampfgold','#ffb030')}
HELD=['heldenaugen','kampfjacke','neonstiefel']
def held(fig,farbe,kopf='neonkopfhoerer',**k):
    """Kind im Helden-Paket: große Augen, Jacke und Stiefel mit Leuchtkanten; Leuchtfarbe im ganzen Film gleich."""
    return {**fig,'extras':HELD+([kopf] if kopf else []),'extra_farbe':farbe,'aermel':'lang','groesse':1.12,**k}
def kampf(f,licht,tafeln={},ohne=(),rand=None,dicke=.07,schnell=True):
    Z=f.d['szenen']; licht=licht.replace(' ','')
    if len(licht)!=len(Z): raise SystemExit(f'kampf: {len(Z)} Szenen, aber {len(licht)} Lichter: '+' '.join(f"{i}{z['id']}" for i,z in enumerate(Z)))
    if len(set(licht))<3: raise SystemExit('kampf: mindestens drei Licht-Welten je Film')
    fehlt=set(tafeln)-{z['id'] for z in Z}
    if fehlt: raise SystemExit(f'kampf: Tafel ohne Szene {fehlt}')
    n=0
    for i,(z,b) in enumerate(zip(Z,licht)):
        z['licht'],c=LICHT[b]; E=z.setdefault('effekte',[]); von=z['von']; memes=[e for e in E if e.get('typ')=='meme']; kam=z['einstellungen'][0]['kamera']
        for r in z.get('requisiten',[]):
            if (rand(r) if rand else r['typ'].startswith('stadt')) and r['id'] not in ohne: E.append({'typ':'leuchtrand','von':von,'dauer':.3,'requisit':r['id'],'farbe':c,'dicke':dicke*(r.get('groesse',1)**.5)})
        if z['id'] in tafeln and memes:
            m=memes[-1]; t,u=tafeln[z['id']]; m.update(stil='system',text=t,text2=u,balkenfarbe=c,bild_y=.13,breite=max(.7,min(.9,m.get('breite',.7)+.1))); m['farbe']='#c4cadc'
        wack=kam.get('bewegung')=='wackeln' or (isinstance(kam.get('bewegung'),dict) and kam['bewegung'].get('typ')=='wackeln')
        if wack and memes and z['id'] not in ohne:
            a=memes[0]['von']; E.append(SW(a,(0,.3,1.5),9,c,.45))
            if n%2==0: E.append(TL(a,.7))
            n+=1
    return f
