#!/bin/bash
# trocken.sh NR TEIL FILM → geht jedes Bild ohne Rechnen durch und meldet Fehler (vor jedem langen Rechnen laufen lassen)
S=/tmp/claude-0/s/640443428508/scratchpad; cd $S/blender; Z=$(mktemp -d $S/neu/trocken.XXXX)
TROCKEN=1 OHNE_SCHWUNG=${GENAU:+}${GENAU:-1} nice -n 5 v/bin/python $S/gh-check/studio/film3d/filme/$3.py $S/filme/$1/$2/zeiten.json $Z 2>&1 | grep "FEHLER\|TROCKEN\|KAMERA\|rror" | grep -v CUEW | sed "s/^/$1-$2 /"; rmdir $Z
