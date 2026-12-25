# macht mit einer freien Piper-Stimme (Computer-Stimme, CC0-Datensatz) eine kurze Vorlage in der Landessprache
import sys, wave
from piper import PiperVoice
modell, text, out = sys.argv[1:4]
v = PiperVoice.load(modell)
with wave.open(out, 'wb') as w: v.synthesize_wav(text, w)

# die Sprecher-Stimme braucht 24000 Hz
import os, subprocess
roh = out + '.roh.wav'; os.replace(out, roh)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', roh, '-ar', '24000', '-ac', '1', '-c:a', 'pcm_s16le', out], check=True); os.remove(roh)
print(out)
