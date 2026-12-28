#!/bin/bash
# rein_de.sh DE_ORDNER NAME-de → deutsche Ausgabe als geschickt merken und für den Ordner bauen
S=/tmp/claude-0/s/640443428508/scratchpad; touch $1/geschickt; cd $S/ordner; python3 bauen.py 2>&1 | grep -E "Videos|$2"
python3 -c "
import json;f=json.load(open('fest.json'));f['$2']=3;json.dump(f,open('fest.json','w'),indent=0)"
cd d/$2; for f in *; do cp $f $f.neu && mv $f.neu $f; done; ls -la | cut -c24- | tail -n +4; for f in teil*; do head -c 8 $f | od -c | head -1; done
