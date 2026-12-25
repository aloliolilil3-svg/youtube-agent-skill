#!/bin/bash
S=/tmp/claude-0/s/640443428508/scratchpad; mkdir -p $S/neu/heil # vorher: python3 blitz.py FILME… und Bildnummern in heil/liste.txt (NR DATEI n,n)
while read nr datei b; do f=$S/filme/$nr/1/$datei; z=$S/neu/heil/$datei; [ -s $z ] && continue
e=$(echo $b | sed 's/\([0-9][0-9]*\)/eq(n\\,\1)/g;s/),eq/)+eq/g')
nice -n 12 ffmpeg -v error -y -i $f -vf "select='not($e)',fps=30" -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a copy -movflags +faststart $z.tmp.mp4 </dev/null && mv $z.tmp.mp4 $z && echo "$nr $b $(stat -c%s $f) $(stat -c%s $z) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $z)"
done < $S/neu/heil/liste.txt
