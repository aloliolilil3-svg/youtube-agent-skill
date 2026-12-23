#!/bin/bash
# Mond-Film ohne weiteres Zutun fertig machen: warten → 3 Szenen nachrechnen → Ton-Plan → Schnitt
S=/tmp/claude-0/s/640443428508/scratchpad; F=$S/filme/076; ST=$S/gh-check/studio/stories/en/076-one-more-day-from-the-moon.json
until grep -q "^Fertig" $F/render.log || ! pgrep -f "drehbuch $F/drehbuch.json" >/dev/null; do sleep 5; done
sleep 3; [ -f $F/bild.mp4 ] || { echo "bild.mp4 fehlt"; exit 1; }
cd $S/zeitlupe || exit 1
echo "$(date -u +%H:%M:%S) nachrechnen"; nice -n 5 node studio/anim/render.cjs --drehbuch $F/drehbuch_v2.json --zeiten $F/zeiten.json --nachlauf 2.4 --alt $F/bild.mp4 --neu E06,E35,E39 --worker 2 --out $F/bild_v2.mp4 2>&1 | tail -2 || exit 1
[ -f $F/bild_v2.mp4 ] || { echo "bild_v2.mp4 fehlt"; exit 1; }
echo "$(date -u +%H:%M:%S) Ton-Plan"; node studio/anim/toene.cjs --drehbuch $F/drehbuch_v2.json --zeiten $F/zeiten.json --nachlauf 2.4 --out $F/ton.json 2>&1 | tail -2
echo "$(date -u +%H:%M:%S) Schnitt"; nice -n 5 python3 studio/make_video.py --story $ST --voice $F/stimme.mp3 --film $F/bild_v2.mp4 --zeiten $F/zeiten.json --out $F/076-one-more-day-from-the-moon-en.mp4 --captions wort --nachlauf 2.4 --ton-plan $F/ton.json 2>&1 | tail -8
echo "$(date -u +%H:%M:%S) fertig"; ls -la $F/*.mp4
