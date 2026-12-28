#!/bin/bash
# film4.sh NR TEIL FILM → rechnet alle fehlenden Bilder, zwei Prozesse teilen sich die Bilder (einer von vorn, einer von hinten)
S=/tmp/claude-0/s/640443428508/scratchpad; NR=$1; T=$2; F=$3; O=$S/filme/$NR/$T; M=$O/merk; mkdir -p $O/bilder $M; find $M -type f -delete; cd $S/blender
for r in "" 1; do RUECK=$r MERK=$M RAUSCH=BALANCED v/bin/python $S/gh-check/studio/film3d/filme/$F.py $O/zeiten.json $O/bilder 2>&1 | grep --line-buffered "BILD\|Bilder,\|rror" | grep -v --line-buffered CUEW > $O/render-${r:-0}.log & done; wait; find $M -type f -delete; echo "BILDER $NR $T: $(ls $O/bilder | grep -c 'jpg$')"
