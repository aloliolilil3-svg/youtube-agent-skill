#!/bin/bash
# bild_neu.sh NR TEIL STORYNAME → deutsche Ausgabe nur neu schneiden (Bild + Untertitel), Ton bleibt gleich
S=/tmp/claude-0/s/640443428508/scratchpad; F=$S/filme/$1/$2; G=$F/de; N=$3-de; cd $S/gh-check/studio/film3d || exit 1
D=$(python3 -c "import json;print(json.load(open('$G/ton.json'))['dauer'])")
$S/blender/v/bin/python -c "
import film; film.schneiden('$F/roh-ohne-text.mp4','$G/zeiten.json','$G/tonfilm.mp4','$G/gross.mp4',$D)" || exit 1
ffmpeg -nostdin -v error -y -i "$G/gross.mp4" -c:v libx264 -preset medium -crf 19 -maxrate 8.6M -bufsize 16M -pix_fmt yuv420p -c:a copy -movflags +faststart "$G/tmp.mp4" && mv "$G/tmp.mp4" "$G/$N-klein.mp4" && rm "$G/gross.mp4"
I=$(ffmpeg -hide_banner -nostats -i $G/$N-klein.mp4 -vn -af ebur128 -f null - 2>&1 </dev/null | grep "I:" | tail -n 1 | awk '{print $2}'); DB=$(python3 -c "print(round(-13.6-($I)+.4,1))"); echo "war $I, +$DB dB"
ffmpeg -nostdin -v error -y -i $G/$N-klein.mp4 -c:v copy -af "aresample=192000,volume=${DB}dB,alimiter=limit=0.72:attack=1:release=60:level=false,aresample=48000" -c:a aac -b:a 256k -movflags +faststart $G/$N-en.mp4 && echo "BILD NEU FERTIG"
