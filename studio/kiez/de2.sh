#!/bin/bash
# de2.sh NR TEIL STORYNAME → einzelne Sätze neu (de/auftrag2.json), dann fügen (de/zeiten_en.json, falls Sätze zusammengelegt sind)
S=/tmp/claude-0/s/640443428508/scratchpad; cd $S/gh-check; G=$S/filme/$1/$2/de; Z=$G/zeiten_en.json; [ -f $Z ] || Z=$S/filme/$1/$2/zeiten.json
[ -f $G/auftrag2.json ] && nice -n 12 /root/.cache/rryum/chatterbox-venv/bin/python studio/deutsch_sprechen.py $G/auftrag2.json 2>&1 | grep "|"
python3 studio/deutsch_fuegen.py $G/saetze $Z studio/stories/de/$3-de.json $G && RRYUM_ASR_SPRACHE=de nice -n 12 /root/.cache/rryum/chatterbox-venv/bin/python -I studio/wortzeiten.py --innen --stimme $G/stimme.mp3 --zeiten $G/zeiten.json --modell /root/.cache/rryum/whisper-turbo
echo "DEUTSCH $3 STIMME FERTIG"
