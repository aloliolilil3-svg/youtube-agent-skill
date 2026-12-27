#!/bin/bash
# film.sh NR FILM [ARGS] → rechnet alle fehlenden Bilder nach filme/NR/bilder
S=/tmp/claude-0/s/640443428508/scratchpad; NR=$1; F=$2; shift 2; cd $S/blender; v/bin/python $S/gh-check/studio/film3d/filme/$F.py $S/filme/$NR/1/zeiten.json $S/filme/$NR/bilder "$@" 2>&1 | grep --line-buffered "BILD\|Bilder\|Error\|error" >> $S/filme/$NR/render.log; tail -2 $S/filme/$NR/render.log
