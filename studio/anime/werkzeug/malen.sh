#!/bin/bash
# malen.sh AUFTRAG ZIEL  – bei Speichermangel stirbt nur dieses Programm, nie die Videos
cd /tmp/claude-0/s/640443428508/scratchpad/malen; echo 900 > /proc/self/oom_score_adj
export OMP_NUM_THREADS=4 MALLOC_ARENA_MAX=2; exec env/bin/python -I "${SKRIPT:-malen.py}" "$@"
