#!/bin/bash
# film.sh FILM ZIEL.mp4 [SAAT] → fertiger Ball-Film (Bild + eigene Töne, −14 LUFS). Übersetzt baelle.c selbst.
set -e; D=$(cd "$(dirname "$0")" && pwd); A=$(mktemp -d); trap 'rm -rf "$A"' EXIT
gcc -O3 -march=native -ffast-math "$D/baelle.c" -o "$A/baelle" -lm; python3 "$D/schrift.py" "$A/s.bin"
# 1. Durchgang ohne Bild: wann schafft es der Ball? Danach läuft die Uhr genau darauf zu
ZIEL=0 "$A/baelle" "$1" "$A/s.bin" "$A/t0.txt" 999998 999999 1 ${3:-12345} 2>"$A/log0" >/dev/null; export ZIEL=$(awk '{print $NF}' "$A/log0")
"$A/baelle" "$1" "$A/s.bin" "$A/t.txt" 0 999999 1 ${3:-12345} 2>"$A/log" | nice ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s 1080x1920 -r 60 -i - -c:v libx264 -preset veryfast -crf 19 -maxrate 9M -bufsize 18M -pix_fmt yuv420p "$A/b.mp4"
if [ -n "$STUMM" ]; then ffmpeg -v error -y -i "$A/b.mp4" -c copy -an -movflags +faststart "$2"; [ -n "$TOENE" ] && cp "$A/t.txt" "$TOENE"; cat "$A/log"; ls -la "$2" | awk '{print $5}'; exit 0; fi
T=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$A/b.mp4"); python3 "$D/klang.py" "$A/t.txt" "$T" "$A/t.wav"
# leise Anfänge anheben (Filme, die erst am Ende voll werden)
if [ "$1" = laser ] || [ "$1" = seiten ]; then ffmpeg -v error -y -i "$A/t.wav" -af "dynaudnorm=f=500:g=11:p=0.7:m=2.5" "$A/u.wav"; mv "$A/u.wav" "$A/t.wav"; fi
G=$(ffmpeg -hide_banner -nostats -i "$A/t.wav" -af ebur128 -f null - 2>&1 | grep -E "^ +I:" | tail -1 | awk '{print -13.6-$2}')
ffmpeg -v error -y -i "$A/b.mp4" -i "$A/t.wav" -c:v copy -af "volume=${G}dB,aresample=192000,alimiter=limit=0.84:attack=1:release=60:level=false,aresample=48000" -c:a aac -b:a 256k -shortest -movflags +faststart "$2"
[ -n "$TOENE" ] && cp "$A/t.txt" "$TOENE"; cat "$A/log"; ffmpeg -hide_banner -nostats -i "$2" -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I:|Peak:)" | tr -s ' \n' ' '; ls -la "$2" | awk '{print $5}'
