import sys, wave, numpy as np; from faster_whisper import WhisperModel
m=WhisperModel('/root/.cache/rryum/whisper-turbo',device='cpu',compute_type='int8',cpu_threads=2)
for s in m.transcribe(np.frombuffer(wave.open(sys.argv[1]).readframes(10**9),np.int16).astype(np.float32)/32768,language='de',beam_size=2)[0]: print(round(s.start,1),s.text)
