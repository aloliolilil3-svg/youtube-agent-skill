#!/bin/bash
# de.sh NR TEIL STORYNAME → deutsche Kiez-Stimme für einen Film: sprechen, an die englischen Zeiten fügen, Wortzeiten
S=/tmp/claude-0/s/640443428508/scratchpad; cd $S/gh-check; G=$S/filme/$1/$2/de; mkdir -p $G/saetze
python3 - $S/kiez/500de.json studio/stories/de/$3-de.json $G <<'Q'
import json, sys
a = json.load(open(sys.argv[1])); s = json.load(open(sys.argv[2])); a['saetze'] = s['saetze']; a['ordner'] = sys.argv[3] + '/saetze'; a['runden'] = 2; a.pop('nur', None); json.dump(a, open(sys.argv[3] + '/auftrag.json', 'w'), ensure_ascii=False, indent=1)
Q
/root/.cache/rryum/chatterbox-venv/bin/python studio/deutsch_sprechen.py $G/auftrag.json 2>&1 | tail -40
python3 studio/deutsch_fuegen.py $G/saetze $S/filme/$1/$2/zeiten.json studio/stories/de/$3-de.json $G && RRYUM_ASR_SPRACHE=de /root/.cache/rryum/chatterbox-venv/bin/python -I studio/wortzeiten.py --innen --stimme $G/stimme.mp3 --zeiten $G/zeiten.json --modell /root/.cache/rryum/whisper-turbo
echo "DEUTSCH $3 STIMME FERTIG"
