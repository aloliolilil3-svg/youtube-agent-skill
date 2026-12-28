#!/bin/bash
# nurschnitt.sh NR TEIL NAME TONPLAN → fertigen textfreien Film (roh-ohne-text.mp4) neu schneiden → NAME-en.mp4 (Versandfassung)
S=/tmp/claude-0/s/640443428508/scratchpad; F=$S/filme/$1/$2; cd $S/gh-check
BILDER=$F/roh-ohne-text.mp4 bash $S/blender/schnitt.sh $1 $2 $3 $4 || exit 1
nice ffmpeg -nostdin -v error -y -i $F/$3-en.mp4 -c:v libx264 -preset medium -crf 19 -maxrate 8.6M -bufsize 16M -pix_fmt yuv420p -c:a copy -movflags +faststart $F/tmp-klein.mp4 && mv $F/tmp-klein.mp4 $F/$3-en.mp4 || exit 1
ffprobe -v error -select_streams v -show_entries stream=nb_frames,r_frame_rate:format=duration,size -of csv=p=0 $F/$3-en.mp4; ffmpeg -nostdin -hide_banner -i $F/$3-en.mp4 -af ebur128=peak=true -vn -f null - 2>&1 | tail -12 | grep -E "I:|Peak"; python3 $S/neu/blitz.py $F/$3-en.mp4 | cut -c1-300 | tail -2; echo "SCHNITT FERTIG"
