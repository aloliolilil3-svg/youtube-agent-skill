#!/bin/bash
# bash film.sh FIGUR ZIEL.mp4 – rechnet Bild (60 Bilder/s) und eigenen Ton, Ziel −14 LUFS
set -e; H=$(cd "$(dirname "$0")" && pwd); Z=$2; R=${Z%.mp4}.roh; mkdir -p "$(dirname "$Z")"
node "$H/render.cjs" --film "$1" --out "$R.mp4" --worker ${W:-4}; python3 "$H/ton.py" "$R.json" "$R.wav"
ffmpeg -v error -y -i "$R.mp4" -i "$R.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart "$Z"
ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$Z"; ffmpeg -hide_banner -nostats -i "$Z" -map 0:a -af ebur128=peak=true -f null - 2>&1 | tail -16 | grep -E "I:|Peak"; rm -f "$R".mp4 "$R".wav
