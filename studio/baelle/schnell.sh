#!/bin/bash
# schnell.sh FILM ZIEL.mp4 [STÜCKE=3] → stummer Song-Film, in Stücken gleichzeitig gerechnet (je 150 Bilder Vorlauf, damit Schweif und Zoom nahtlos sind)
set -e; D=$(cd "$(dirname "$0")" && pwd); A=$(mktemp -d); trap 'rm -rf "$A"' EXIT; K=${3:-3}; V=150
gcc -O3 -march=native -ffast-math "$D/baelle.c" -o "$A/baelle" -lm; python3 "$D/schrift.py" "$A/s.bin"
ZIEL=0 "$A/baelle" "$1" "$A/s.bin" "$A/t0.txt" 999998 999999 1 2>"$A/log0" >/dev/null; export ZIEL=$(awk '{print $NF}' "$A/log0"); N=$(awk '{printf "%d", $2*60+.5}' "$A/log0")
for k in $(seq 0 $((K-1))); do a=$((N*k/K)); b=$((N*(k+1)/K-1)); v=$((a>V?a-V:0)); [ $k = $((K-1)) ] && b=999999
 (set -o pipefail; "$A/baelle" "$1" "$A/s.bin" "$A/t$k.x" $v $b 1 2>"$A/log$k.x" | nice ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s 1080x1920 -r 60 -i - -vf "trim=start_frame=$((a-v)),setpts=PTS-STARTPTS" -c:v libx264 -preset veryfast -crf 19 -maxrate 9M -bufsize 18M -threads 2 -pix_fmt yuv420p "$A/s$k.mp4" && touch "$A/ok$k") & done; wait
for k in $(seq 0 $((K-1))); do [ -f "$A/ok$k" ] || { echo "Stück $k fehlt"; exit 1; }; echo "file '$A/s$k.mp4'"; done > "$A/l.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$A/l.txt" -c copy -an -movflags +faststart "$A/f.mp4"; M=$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 "$A/f.mp4"); cat "$A/log0"; echo "Bilder $M, erwartet $N"; mv "$A/f.mp4" "$2"
