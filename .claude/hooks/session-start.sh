#!/bin/bash
# Läuft bei jedem Start einer Claude-Sitzung in diesem Repository.
# 1) Lädt das Arbeitsgehirn (gehirn/stand.md) und meldet neuere Sicherungszweige arbeit/* von GitHub.
# 2) In Cloud-Sitzungen: richtet die Werkzeuge ein, aber nur wenn sie fehlen
#    (npm-Pakete der Animations-Maschine, kostenlose Stimme, numpy für den eigenen Ton,
#    englische Stimme im Hintergrund).
# Darf die Sitzung nie blockieren oder scheitern lassen: kein "set -e", überall Zeitlimits, immer Exit 0.
set -uo pipefail
cd "${CLAUDE_PROJECT_DIR:-.}" 2>/dev/null || exit 0

# --- Werkzeuge (nur Cloud, nur wenn nötig; der Container-Stand wird danach zwischengespeichert)
if [ "${CLAUDE_CODE_REMOTE:-}" = "true" ]; then
  if [ -f studio/anim/package-lock.json ]; then
    hashes=studio/anim/node_modules/.session-start.sha256
    if ! sha256sum --check --status "$hashes" 2>/dev/null; then
      rm -f "$hashes"
      if (cd studio/anim && timeout 300 npm install --no-audit --no-fund --loglevel=error >/dev/null 2>&1); then
        sha256sum .claude/hooks/session-start.sh studio/anim/package.json studio/anim/package-lock.json \
          > "$hashes" 2>/dev/null || rm -f "$hashes"
      else
        echo "Hinweis: 'npm install' in studio/anim ist fehlgeschlagen – vor dem Rendern dort nochmal ausführen."
      fi
    fi
  fi
  # numpy für den eigenen Ton (studio/ton/: Geräusche, Mischung) – nur wenn python3 es nicht laden kann
  if ! timeout 20 python3 -c "import numpy" >/dev/null 2>&1; then
    timeout 180 python3 -m pip install --quiet --disable-pip-version-check numpy >/dev/null 2>&1 \
      || timeout 180 python3 -m pip install --quiet --disable-pip-version-check --break-system-packages numpy >/dev/null 2>&1 \
      || echo "Hinweis: numpy fehlt – der eigene Ton (make_video.py --ton) geht erst nach 'python3 -m pip install numpy'."
  fi
  cache="${HOME:-/root}/.cache/rryum"
  if [ -f studio/tts.py ] && { [ ! -f "$cache/piper-venv/rryum-piper.txt" ] || [ ! -f "$cache/de_DE-thorsten-medium.onnx" ]; }; then
    timeout 300 python3 studio/tts.py --vorbereiten >/dev/null 2>&1 \
      || echo "Hinweis: Die kostenlose Stimme ist noch nicht bereit – 'python3 studio/tts.py --vorbereiten' ausführen."
  fi
  # Englische Stimme (studio/ENGLISCH.md) – nur wenn sie fehlt. Beim ersten Mal ca. 4 GB laden, einige Minuten,
  # darum im Hintergrund (eigene Prozessgruppe, höchstens 1 h). tts.py sperrt die Einrichtung: Ein Lauf, der
  # die Stimme braucht, wartet auf diese Einrichtung und richtet sonst selbst ein, was noch fehlt.
  if [ -f studio/tts.py ] && [ -f studio/chatterbox_sprechen.py ] && [ ! -f "$cache/englisch-bereit.txt" ]; then
    mkdir -p "$cache" 2>/dev/null
    log="$cache/englisch-vorbereiten.log"
    if command -v setsid >/dev/null 2>&1; then
      setsid nohup timeout 3600 python3 studio/tts.py --vorbereiten --sprache en >"$log" 2>&1 </dev/null &
    else
      nohup timeout 3600 python3 studio/tts.py --vorbereiten --sprache en >"$log" 2>&1 </dev/null &
    fi
    echo "Hinweis: Die englische Stimme wird im Hintergrund eingerichtet (Protokoll: $log)."
  fi
fi

# --- Arbeitsgehirn laden
timeout 20 git fetch -q origin '+refs/heads/main:refs/remotes/origin/main' \
  '+refs/heads/arbeit/*:refs/remotes/origin/arbeit/*' 2>/dev/null || true
if [ -f gehirn/stand.md ]; then
  echo "=== Arbeitsgehirn: gehirn/stand.md (zuerst lesen; Gedankenkarte gehirn/KARTE.md, Varianten gehirn/varianten.md) ==="
  cat gehirn/stand.md
else
  echo "=== Arbeitsgehirn: gehirn/stand.md fehlt in diesem Stand ==="
fi
main_zeit=$(git log -1 --format=%ct origin/main 2>/dev/null || echo 0)
neuer=""
for ref in $(git for-each-ref --format='%(refname:short)' 'refs/remotes/origin/arbeit/' 2>/dev/null); do
  zeit=$(git log -1 --format=%ct "$ref" 2>/dev/null || echo 0)
  if [ "$zeit" -gt "$main_zeit" ] && ! git merge-base --is-ancestor "$ref" origin/main 2>/dev/null; then
    neuer="$neuer\n- ${ref#origin/} (zuletzt $(git log -1 --format='%cd' --date=format:'%d.%m.%Y %H:%M' "$ref")): holen mit  git fetch origin ${ref#origin/} && git checkout FETCH_HEAD -- .  (ARBEITSSTAND.md nicht nach main übernehmen)"
  fi
done
if [ -n "$neuer" ]; then
  echo
  echo "=== Achtung: Es gibt neuere, noch nicht übernommene Sicherungen (dort weitermachen, nichts doppelt machen) ==="
  printf "%b\n" "${neuer#\\n}"
fi
echo
echo "Regeln: nach jedem erfolgreichen Schritt sichern (CLAUDE.md, 'Working preferences'); Gehirn pflegen mit python3 studio/gehirn.py …"
exit 0
