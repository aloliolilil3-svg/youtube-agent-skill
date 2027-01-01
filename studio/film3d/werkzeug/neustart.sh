#!/bin/bash
# neustart.sh → nach Zeitgrenze/Abbruch: eigene Reste der Rechen-Schlange beenden (erst die Hüllen, dann Blender), dann Schlange weiter
S=/tmp/claude-0/s/640443428508/scratchpad; sleep 2
pkill -f "$S/blender/reihe4.sh"; pkill -f "$S/blender/film4.sh"; sleep 1
pkill -f "gh-check/studio/film3d/filme/[a-z0-9]*.py $S/filme/[0-9]*/[0-9]*/zeiten.json $S/filme/[0-9]*/[0-9]*/bilder"; sleep 3
exec bash $S/blender/reihe4.sh
