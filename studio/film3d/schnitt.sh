#!/bin/bash
# schnitt.sh NR TEIL NAME TONPLAN.py → Ton mischen (Stimme + Geräusche) und mit Bildern + Untertiteln zusammensetzen
S=/tmp/claude-0/s/640443428508/scratchpad; NR=$1; T=$2; N=$3; F=$S/filme/$NR/$T; B=${BILDER:-$S/filme/$NR/bilder}; cd $S/gh-check
python3 studio/film3d/ton.py $F/zeiten.json $4 $F/ton.json || exit 1; D=$(python3 -c "import json;print(json.load(open('$F/ton.json'))['dauer'])"); NL=$(python3 -c "
g={};exec(open('$4').read(),g);print(g['DAUER_NACH'])")
ffmpeg -v error -y -f lavfi -i color=c=gray:s=1080x1920:r=30 -t $D -c:v libx264 -preset ultrafast -pix_fmt yuv420p $F/leer.mp4 </dev/null
python3 studio/make_video.py --story studio/stories/en/$N.json --voice $F/stimme.mp3 --zeiten $F/zeiten.json --film $F/leer.mp4 --out $F/tonfilm.mp4 --captions wort --ton-plan $F/ton.json --nachlauf $NL > $F/schnitt.log 2>&1; R=$?; echo "Ton: $R"; grep Hinweis $F/schnitt.log | cut -c1-140; tail -1 $F/schnitt.log | cut -c1-200; [ $R = 0 ] || exit 1
[ -n "$NURTON" ] && exit 0
cd $S/gh-check/studio/film3d; $S/blender/v/bin/python -c "
import film; film.schneiden('$B','$F/zeiten.json','$F/tonfilm.mp4','$F/$N-en.mp4',$D)" && bash $S/filme/serien/abnahme.sh $F/$N-en.mp4
