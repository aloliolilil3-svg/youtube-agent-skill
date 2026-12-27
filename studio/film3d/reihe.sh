#!/bin/bash
# rechnet der Reihe nach alle fehlenden Bilder der wartenden Filme; einfach neu starten, wenn es abgeschnitten wurde
S=/tmp/claude-0/s/640443428508/scratchpad
while read -r NR TEIL FILM; do [ -n "$NR" ] || continue; if [ "$TEIL" = 0 ]; then bash $S/blender/film.sh $NR $FILM; else TEIL=$TEIL bash $S/blender/film.sh $NR $FILM; fi </dev/null; done < $S/blender/reihe.txt
