#!/bin/bash
# vor.sh NR NAME SZENENZAHL [ZEICHEN] -> Vorschau in vier Teilen gleichzeitig: blick/<ZEICHEN>NRa..d.jpg
S=/tmp/claude-0/s/640443428508/scratchpad; cd $S/gh-check; Z=${4:-n}; n=$3; q=$(( (n+3)/4 )); i=0
for b in a b c d; do v=$((i*q+1)); e=$(((i+1)*q)); [ $e -gt $n ] && e=$n; i=$((i+1)); [ $v -gt $n ] && continue
node studio/legenden/render.cjs --film $2 --zeiten $S/neu/$1f.json --bogen $S/blick/$Z$1$b.jpg --anteil 0.3,0.88 --spalten 6 --breite 180 --nur $v-$e 2>&1 | grep -iv '^1:' | cut -c1-300 | head -4 & done; wait
python3 - $S/blick/$Z$1 <<'P'
import sys,os
from PIL import Image
L=[Image.open(sys.argv[1]+b+'.jpg') for b in 'abcd' if os.path.exists(sys.argv[1]+b+'.jpg')]
o=Image.new('RGB',(max(i.width for i in L),sum(i.height for i in L))); y=0
for i in L: o.paste(i,(0,y)); y+=i.height
o.save(sys.argv[1]+'.jpg',quality=88)
P
cd $S/neu; node s2.mjs | grep "^$1"; date -u +%H:%M
