#!/bin/bash
# filme_alle.sh -> rechnet der Reihe nach alle Deep-Music-Filme aus reihe.txt fertig, sobald Stimme und Film-Datei da sind (neu startbar)
S=/tmp/claude-0/s/640443428508/scratchpad; exec 9>$S/neu/filme.lock; flock -n 9 || { echo läuft schon; exit 3; }
while read -r n; do nr=${n:0:3}
 [ -s $S/neu/fertig/$nr.txt ] && continue
 while :; do grep -q woerter $S/filme/$nr/1/zeiten.json 2>/dev/null && [ -s $S/gh-check/studio/legenden/filme/$n.js ] && break; sleep 6; done
 bash $S/neu/deepw.sh $nr $n </dev/null > $S/neu/fertig/$nr.tmp 2>&1; mv $S/neu/fertig/$nr.tmp $S/neu/fertig/$nr.txt; echo "$nr fertig"
done < $S/neu/reihe.txt
