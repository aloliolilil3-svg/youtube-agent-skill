#!/bin/bash
# [TEIL=2] film.sh NR FILM [ARGS] → rechnet alle fehlenden Bilder nach filme/NR/bilder (mit TEIL: filme/NR/TEIL/bilder)
S=/tmp/claude-0/s/640443428508/scratchpad; NR=$1; F=$2; shift 2; cd $S/blender; O=$S/filme/$NR; [ -n "$TEIL" ] && O=$S/filme/$NR/$TEIL; mkdir -p $O/bilder; v/bin/python $S/gh-check/studio/film3d/filme/$F.py $S/filme/$NR/${TEIL:-1}/zeiten.json $O/bilder "$@" 2>&1 | grep --line-buffered "BILD\|Bilder\|Error\|error" >> $O/render.log; tail -2 $O/render.log
