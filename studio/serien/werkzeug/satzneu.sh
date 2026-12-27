# satzneu.sh ORDNER [FILMSTIMME] : spricht ORDNER/story.json (Kandidaten) und hört jeden Satz ab; danach hört es FILMSTIMME ganz
S=/tmp/claude-0/s/640443428508/scratchpad; F=$1; cd $S/gh-check
python3 studio/tts.py --story $F/story.json --out $F/stimme.mp3 --zeiten $F/zeiten.json --pause 0.35 > $F/log 2>&1 && python3 studio/wortzeiten.py --stimme $F/stimme.mp3 --zeiten $F/zeiten.json >> $F/log 2>&1
export M=$(ls -d /root/.cache/rryum/whisper-small.en/* | head -1) OMP_NUM_THREADS=2
/root/.cache/rryum/chatterbox-venv/bin/python -I $S/filme/serien/hoer.py $F/stimme.mp3 $(python3 -c "
import json
for x in json.load(open('$F/zeiten.json'))['saetze']: print('%.1f-%.1f'%(max(0,x['start']-.1),x['ende']+.1),end=' ')") | tail -n 12
[ -n "$2" ] && /root/.cache/rryum/chatterbox-venv/bin/python -I $S/filme/serien/hoer.py $2 0-14 14-28 28-42 42-60 | tail -n 4
