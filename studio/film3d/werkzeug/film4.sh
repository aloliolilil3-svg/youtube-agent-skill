#!/bin/bash
# film4.sh NR TEIL FILM → rechnet alle fehlenden Bilder, zwei Prozesse teilen sich die Bilder (einer von vorn, einer von hinten); stürzt einer ab, startet er selbst neu (höchstens 4×)
S=/tmp/claude-0/s/640443428508/scratchpad; NR=$1; T=$2; F=$3; O=$S/filme/$NR/$T; M=$O/merk; mkdir -p $O/bilder $M; find $M -type f -delete; rm -f $O/absturz; cd $S/blender
einer(){ for v in 1 2 3 4; do RUECK=$1 MERK=$M RAUSCH=BALANCED v/bin/python $S/gh-check/studio/film3d/filme/$F.py $O/zeiten.json $O/bilder 2>&1 | grep --line-buffered "BILD\|Bilder,\|rror" | grep -v --line-buffered CUEW >> $O/render-${1:-0}.log; [ ${PIPESTATUS[0]} = 0 ] && return; echo "ABSTURZ $v" >> $O/render-${1:-0}.log; echo "$(date -u +%H:%M) Prozess ${1:-0}" >> $O/absturz; sleep 5; done; }
: > $O/render-0.log; : > $O/render-1.log
einer "" & einer 1 & wait
[ -f $O/absturz ] && { find $M -type f -delete; einer ""; }  # beim Absturz angefangene Bilder nachholen
find $M -type f -delete; echo "BILDER $NR $T: $(ls $O/bilder | grep -c 'jpg$')"
