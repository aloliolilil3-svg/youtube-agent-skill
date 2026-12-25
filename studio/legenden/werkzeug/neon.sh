#!/bin/bash
# neon.sh NR NAME -> stumme Neon-Musik-Geschichte in zwei Fassungen: NAME-en.mp4 (mit Wörtern) und NAME-frei-en.mp4 (ohne Wörter, Platz für Songtext), dazu Prüfbogen
S=/tmp/claude-0/s/640443428508/scratchpad; NR=$1; N=$2; V=$S/filme/$NR/1; mkdir -p $V; cd $S/gh-check
[ -f studio/legenden/filme/neon/$NR-frei.js ] || printf "import F from './$NR.js'; F.ohneText = true; export default F;\n" > studio/legenden/filme/neon/$NR-frei.js
node studio/legenden/werkzeug/neonzeiten.mjs neon/$NR $S/neu/${NR}n.json || exit 1
for f in "" -frei; do node studio/legenden/render.cjs --film neon/$NR$f --zeiten $S/neu/${NR}n.json --nachlauf 0.5 --out $V/n$f.mp4 --worker 2 > $V/neon$f.log 2>&1 & done; wait
for f in "" -frei; do ffmpeg -v error -y -i $V/n$f.mp4 -an -c:v copy -movflags +faststart $V/$N$f-en.mp4 && rm $V/n$f.mp4; done
ffmpeg -v error -y -i $V/$N-en.mp4 -vf "fps=1.5,scale=150:-2,tile=16x4" -frames:v 1 $S/blick/nw$NR.jpg; ffmpeg -v error -y -t 3 -i $V/$N-en.mp4 -vf "fps=6,scale=200:-2,tile=9x2" -frames:v 1 $S/blick/nw${NR}a.jpg
ls -la $V/$N-en.mp4 $V/$N-frei-en.mp4 | awk '{print $5,$9}'; ffprobe -v error -show_entries format=duration -of csv=p=0 $V/$N-en.mp4
