"""einzeln.py H.WAV ZEITEN.json NR… → hört einzelne Sätze allein ab (mit Stille davor), zeigt auch Pegel der ersten 40 ms"""
import sys,wave,json,numpy as np; from faster_whisper import WhisperModel
m=WhisperModel('/root/.cache/rryum/whisper-turbo',device='cpu',compute_type='int8',cpu_threads=2); a=np.frombuffer(wave.open(sys.argv[1]).readframes(10**9),np.int16).astype(np.float32)/32768
z={q['nr']:q for q in json.load(open(sys.argv[2]))['saetze']}
for n in map(int,sys.argv[3:]):
    q=z[n]; s=a[max(0,int((q['start']-.04)*16000)):int((q['ende']+.12)*16000)]; e=np.sqrt((s[640:1920]**2).mean())/np.sqrt((s**2).mean()+1e-9)
    x=np.concatenate([np.zeros(8000,np.float32),s,np.zeros(8000,np.float32)]); print(n,f'Ansatz {e:.2f}',' '.join(t.text for t in m.transcribe(x,language='de',beam_size=3)[0]),flush=True)
