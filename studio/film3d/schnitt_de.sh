#!/bin/bash
# schnitt_de.sh FILMORDNER_EN BILDER_EN DE_ORDNER STORY_DE.json NAME TONPLAN_EN.py
# Deutsche Ausgabe eines Films: englische Bilder (deutsche Schrift-Bilder aus DE_ORDNER/bilder darüber),
# Geräusche nach den englischen Zeiten, Stimme und Untertitel deutsch. TIEF="a-b,c-d" = tiefe Untertitel.
set -e
E=$1; B=$2; G=$3; ST=$4; N=$5; TP=$6; W=$(cd "$(dirname "$0")/../.." && pwd); cd "$W"
if [ -f "$B" ]; then Q=$B; else Q=$G/alle  # B darf auch der textfreie Master (mp4) sein
rm -rf "$G/alle"; mkdir "$G/alle"
for f in "$B"/*.png; do n=$(basename "$f"); if [ -s "$G/bilder/$n" ]; then ln -s "$G/bilder/$n" "$G/alle/$n"; else ln -s "$f" "$G/alle/$n"; fi; done; fi
python3 studio/film3d/ton.py "$E/zeiten.json" "$TP" "$G/ton.json"
read D NL < <(python3 - "$G/ton.json" "$G/zeiten.json" <<'Q'
import json, sys
d = json.load(open(sys.argv[1]))['dauer']; z = json.load(open(sys.argv[2])); print(d, round(d - z['dauer'], 3))
Q
)
echo "Dauer $D, Nachlauf $NL"; python3 -c "import sys; sys.exit(float('$NL') < .4)" || { echo "FEHLER: deutsche Stimme zu lang"; exit 1; }
ffmpeg -v error -y -f lavfi -i color=c=gray:s=1080x1920:r=30 -t $D -c:v libx264 -preset ultrafast -pix_fmt yuv420p "$G/leer.mp4" </dev/null
python3 studio/make_video.py --story "$ST" --voice "$G/stimme.mp3" --zeiten "$G/zeiten.json" --film "$G/leer.mp4" --out "$G/tonfilm.mp4" --captions wort --ton-plan "$G/ton.json" --nachlauf $NL > "$G/schnitt.log" 2>&1 || { tail -5 "$G/schnitt.log"; exit 1; }
cd studio/film3d; "${PY3D:-python3}" -c "
import film; film.schneiden('$Q','$G/zeiten.json','$G/tonfilm.mp4','$G/gross.mp4',$D)"
nice ffmpeg -v error -y -i "$G/gross.mp4" -c:v libx264 -preset medium -crf 19 -maxrate 8.6M -bufsize 16M -pix_fmt yuv420p -c:a copy -movflags +faststart "$G/tmp.mp4" </dev/null && mv "$G/tmp.mp4" "$G/$N-klein.mp4" && rm "$G/gross.mp4"
ffmpeg -hide_banner -i "$G/$N-klein.mp4" -af ebur128=peak=true -vn -f null - </dev/null 2>&1 | tail -12 | grep -E "I:|Peak"; ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$G/$N-klein.mp4"; echo "DEUTSCH FERTIG"
