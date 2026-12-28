#!/bin/bash
# ganz.sh NR TEIL NAME TONPLAN → 60 Bilder/s, schneiden, klein rechnen (NAME-klein.mp4), prüfen; erst bei "GANZ FERTIG" weiterverwenden
S=/tmp/claude-0/s/640443428508/scratchpad; F=$S/filme/$1/$2; bash $S/blender/sechzig.sh $1 $2 $(basename $4 _ton.py) || exit 1
BILDER=$F/roh-ohne-text.mp4 bash $S/blender/schnitt.sh $1 $2 $3 $4 || exit 1
nice ffmpeg -v error -y -i $F/$3-en.mp4 -c:v libx264 -preset medium -crf 19 -maxrate 8.6M -bufsize 16M -pix_fmt yuv420p -c:a copy -movflags +faststart $F/tmp-klein.mp4 </dev/null && mv $F/tmp-klein.mp4 $F/$3-klein.mp4 || exit 1
ffprobe -v error -show_entries format=duration,size -of csv=p=0 $F/$3-klein.mp4; ffmpeg -hide_banner -i $F/$3-klein.mp4 -af ebur128=peak=true -vn -f null - </dev/null 2>&1 | tail -12 | grep -E "I:|Peak"; cd $S/gh-check; python3 $S/neu/blitz.py $F/$3-klein.mp4 | cut -c1-300 | tail -2; echo "GANZ FERTIG"
