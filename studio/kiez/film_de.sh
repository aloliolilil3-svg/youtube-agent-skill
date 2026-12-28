#!/bin/bash
# film_de.sh NR TEIL STORYNAME TONPLAN → Sätze neu, fügen, schneiden (Master roh-ohne-text.mp4), lauter machen, anhören
S=/tmp/claude-0/s/640443428508/scratchpad; F=$S/filme/$1/$2; G=$F/de; N=$3-de; bash $S/kiez/de2.sh $1 $2 $3
PY3D=$S/blender/v/bin/python bash $S/gh-check/studio/film3d/schnitt_de.sh $F $F/roh-ohne-text.mp4 $G $S/gh-check/studio/stories/de/$N.json $N $S/gh-check/studio/film3d/filme/$4.py || exit 1
I=$(ffmpeg -hide_banner -nostats -i $G/$N-klein.mp4 -vn -af ebur128 -f null - 2>&1 </dev/null | grep "I:" | tail -n 1 | awk '{print $2}'); DB=$(python3 -c "print(round(-13.6-($I)+.4,1))"); echo "war $I, +$DB dB"
ffmpeg -nostdin -v error -y -i $G/$N-klein.mp4 -c:v copy -af "aresample=192000,volume=${DB}dB,alimiter=limit=0.72:attack=1:release=60:level=false,aresample=48000" -c:a aac -b:a 256k -movflags +faststart $G/$N-en.mp4
ffmpeg -hide_banner -nostats -i $G/$N-en.mp4 -vn -af ebur128=peak=true -f null - 2>&1 </dev/null | tail -16 | grep -E "I:|Peak"; ffmpeg -nostdin -v error -y -i $G/$N-en.mp4 -vn -ac 1 -ar 16000 $G/probe.wav
/root/.cache/rryum/chatterbox-venv/bin/python -I $S/neu/hoer_de.py $G/probe.wav; echo "FILM DE FERTIG"
