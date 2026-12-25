# macht mit einer freien Piper-Stimme (Computer-Stimme, CC0-Datensatz) eine kurze Vorlage in der Landessprache
import sys, wave
from piper import PiperVoice
modell, text, out = sys.argv[1:4]
v = PiperVoice.load(modell)
with wave.open(out, 'wb') as w: v.synthesize_wav(text, w)
print(out)
