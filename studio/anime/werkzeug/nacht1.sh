#!/bin/bash
# nach den Bildern: fünf bessere Bilder, Bewegungstexte, dann Clips
cd /tmp/claude-0/s/640443428508/scratchpad/malen
while pgrep -f "malen.py k06.json" >/dev/null; do sleep 10; done
bash malen.sh k06n.json k06n > k06n.log 2>&1
for i in 1 2 3; do SKRIPT=texte.py bash malen.sh w06.json wt > w06.log 2>&1 && break; sleep 30; done
for i in 1 2 3; do SKRIPT=film.py bash malen.sh c1.json c1 >> c1.log 2>&1 && break; sleep 60; done
tail -3 c1.log; ls c1
