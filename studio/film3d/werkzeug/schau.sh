#!/bin/bash
# schau.sh NR TEIL → Vorschau aller Szenen mit Schwung (Mitte und Ende), Bogen neu/NR-TEILs.jpg, meldet Fehler
S=/tmp/claude-0/s/640443428508/scratchpad; cd $S/blender; f=$(grep "^$1|$2|" reihe3.txt | cut -d'|' -f3); D=../neu/$1-$2s; mkdir -p $D
nice v/bin/python ../gh-check/studio/film3d/filme/$f.py ../filme/$1/$2/zeiten.json $D --mitte .6 --br 200 --proben 2 > $D/p.log 2>&1
grep "Error" $D/p.log | grep -v CUEW; v/bin/python ../blick/bogen.py $D 9 200
