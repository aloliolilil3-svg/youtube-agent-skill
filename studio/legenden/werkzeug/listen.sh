#!/bin/bash
# listen.sh -> nach dem Hochladen: Liste neu, fehlende Teile, freie Vorschau-Kandidaten, Verknüpfungen
S=/tmp/claude-0/s/640443428508/scratchpad; cd $S/ordner; python3 liste.py | grep -E "UMZUG|Ordner 3:|BEREICH" | cut -c1-200; python3 liste.py | grep VORSCHAU | sed 's/.*: //' | tail -500 | sort | grep -vE "d/(0[0-9]{2}|1[012][0-9]|13[0-4])-" | head -0; python3 pub3.py | cut -c1-120 | tail -2 | head -1; python3 $S/neu/linken.py | tail -1; df -h /tmp | tail -1 | awk '{print $4}'
python3 -c "import json;print(\"ohne Vorschau:\",[v[\"id\"] for v in json.load(open(\"$S/ordner/seite3/videos.json\"))[\"videos\"] if not v[\"klein\"] and v[\"id\"][:3]>\"136\"])"
