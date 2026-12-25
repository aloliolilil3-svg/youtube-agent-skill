#!/bin/bash
# deepw.sh NR NAME: wartet auf die Stimme, rendert den Deep-Music-Film, mischt, Prüfbogen, hört nach
S=/tmp/claude-0/s/640443428508/scratchpad; NR=$1; N=$2; V=$S/filme/$NR/1
for i in $(seq 1 1200); do grep -q woerter $V/zeiten.json 2>/dev/null && break; sleep 5; done; sleep 3
grep -q woerter $V/zeiten.json || { echo "keine Wortzeiten"; exit 1; }
bash $S/filme/serien/legende.sh $NR $N
ffmpeg -v error -y -i $V/$N-en.mp4 -vf "fps=1/1.6,scale=170:-2,tile=12x3" -frames:v 1 $S/blick/w$NR.jpg
ffmpeg -v error -y -t 3 -i $V/$N-en.mp4 -vf "fps=5,scale=170:-2,tile=8x2" -frames:v 1 $S/blick/w${NR}a.jpg
export M=$(ls -d /root/.cache/rryum/whisper-small.en/* | head -1) OMP_NUM_THREADS=2
/root/.cache/rryum/chatterbox-venv/bin/python -I $S/filme/serien/hoer.py $V/$N-en.mp4 0-14 14-28 28-42 42-59 2>&1 | tail -4
