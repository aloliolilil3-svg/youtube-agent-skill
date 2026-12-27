#!/bin/bash
# film2.sh NR TEIL FILM → rechnet alle fehlenden Bilder in voller Größe, zwei Prozesse nach Orten getrennt (ORTE="rk f")
S=/tmp/claude-0/s/640443428508/scratchpad; NR=$1; T=$2; F=$3; O=$S/filme/$NR/$T; mkdir -p $O/bilder; cd $S/blender
for o in $(echo ${ORTE:-rk f}); do RAUSCH=BALANCED v/bin/python $S/gh-check/studio/film3d/filme/$F.py $O/zeiten.json $O/bilder --ort $o 2>&1 | grep --line-buffered "BILD\|Bilder,\|rror" | grep -v --line-buffered CUEW > $O/render-$o.log & done; wait; echo "BILDER $NR $T: $(ls $O/bilder | grep -c 'jpg$')"
