#!/bin/bash
# ordn.sh NR NAME -> nach dem Schicken: eintragen, Rohbild weg, Ordner-Dateien bauen
S=/tmp/claude-0/s/640443428508/scratchpad
bash $S/raus.sh $1 1 $2 $1 > $S/raus$1.txt 2>&1; tail -1 $S/raus$1.txt | cut -c1-120
rm -f $S/filme/$1/1/bild.mp4; cd $S/ordner; python3 bauen.py 2>&1 | grep -v '^ *$' | tail -1 | cut -c1-120; ls d/$2
