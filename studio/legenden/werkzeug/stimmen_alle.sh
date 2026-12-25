#!/bin/bash
# stimmen_alle.sh -> spricht der Reihe nach alle Deep-Music-Storys aus reihe.txt, denen die Wortzeiten noch fehlen (neu startbar)
S=/tmp/claude-0/s/640443428508/scratchpad; exec 9>$S/neu/stimmen.lock; flock -n 9 || { echo läuft schon; exit 3; }
while read -r n; do nr=${n:0:3}
 for i in $(seq 1 90); do pgrep -f "tts.py --story|wortzeiten.py --stimme" >/dev/null || break; sleep 8; done
 grep -q woerter $S/filme/$nr/1/zeiten.json 2>/dev/null && continue
 bash $S/filme/serien/stimme1.sh $n $nr 1 2>&1 | tail -1 | cut -c1-160
done < $S/neu/reihe.txt
