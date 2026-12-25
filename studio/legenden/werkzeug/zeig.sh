#!/bin/bash
# zeig.sh NR NAME -> Messzeile, gehörter Text und Soll-Text eines fertigen Films
S=/tmp/claude-0/s/640443428508/scratchpad; tail -6 $S/neu/fertig/$1.txt | cut -c1-600; echo SOLL; python3 -c "import json;print(json.load(open('$S/gh-check/studio/stories/en/$2.json'))['text'])"
