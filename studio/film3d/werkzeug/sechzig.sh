#!/bin/bash
# sechzig.sh NR TEIL FILM → aus den fertigen Bildern (30/s) den textfreien Film mit 60 Bildern/s: roh-ohne-text.mp4. Jede Einstellung einzeln (fertige bleiben liegen, nach Abbruch einfach neu starten)
S=/tmp/claude-0/s/640443428508/scratchpad; F=$S/filme/$1/$2; P=/root/.cache/rryum/chatterbox-venv/bin/python; mkdir -p $F/s60; cd $S/blender
[ -f $F/schnitte.json ] || v/bin/python $S/gh-check/studio/film3d/filme/$3.py $F/zeiten.json $F/schnitte.json --schnitte 2>&1 | tail -n 1
N=$(ls $F/bilder | grep -c 'jpg$'); python3 -c "
import json;L=sorted(set(json.load(open('$F/schnitte.json'))));L=[x for x in L if x<$N]
[print(a,b) for a,b in zip(L,L[1:]+[$N])]" > $F/s60/liste.txt
eins(){ f=$(printf '%05d' $1); [ -s $F/s60/$f.mp4 ] || { FAEDEN=2 nice $P -I $S/gh-check/studio/film3d/sechzig.py $F/bilder $F/s60/$f.neu.mp4 $F/schnitte.json $S/m/rife/rife49.onnx $1 $2 > $F/s60/$f.log 2>&1 && mv $F/s60/$f.neu.mp4 $F/s60/$f.mp4; }; }
export -f eins; export F P S; xargs -P 2 -L 1 bash -c 'eins $0 $1' < $F/s60/liste.txt
while read a b; do f=$(printf '%05d' $a); [ -s $F/s60/$f.mp4 ] || { echo "FEHLT $f"; exit 1; }; echo "file '$F/s60/$f.mp4'"; done < $F/s60/liste.txt > $F/s60/alle.txt || exit 1
ffmpeg -v error -y -f concat -safe 0 -i $F/s60/alle.txt -c copy -movflags +faststart $F/roh-neu.mp4 </dev/null || exit 1; G=$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $F/roh-neu.mp4); echo "60er: $G Bilder, soll $((2*N))"; [ "$G" = "$((2*N))" ] || exit 1
mv $F/roh-neu.mp4 $F/roh-ohne-text.mp4 && rm -f $F/s60/*.mp4
