#!/bin/bash
# reihe3.sh → rechnet den nächsten unfertigen Film der Liste fertig (nur fehlende Bilder), schneidet ihn und endet; danach einfach wieder starten
S=/tmp/claude-0/s/640443428508/scratchpad
while IFS='|' read -r NR T F N TON O ZAHL; do [ -z "$NR" ] && continue; D=$S/filme/$NR/$T; [ -f $D/GANZ ] && continue
  ORTE="$O" bash $S/blender/film2.sh $NR $T $F; n=$(ls $D/bilder | grep -c '^[0-9]*\.jpg$'); echo "$NR-$T: $n von $ZAHL"; [ $n -ge $ZAHL ] || exit 1
  BILDER=$D/bilder bash $S/blender/ganz.sh $NR $T $N studio/film3d/filme/$TON.py > $D/ganz.log 2>&1; tail -n 8 $D/ganz.log; grep -q "GANZ FERTIG" $D/ganz.log && touch $D/GANZ; exit 0
done < $S/blender/reihe3.txt; echo "ALLES FERTIG"
