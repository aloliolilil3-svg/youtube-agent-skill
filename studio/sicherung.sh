#!/usr/bin/env bash
# Zwischenstand sichern, ohne am Arbeitsstand etwas zu ändern.
#
#   bash studio/sicherung.sh [ZWEIG] [NOTIZ.md]
#
# Legt den aktuellen Stand des Repositorys (alle Änderungen und neuen Dateien, ohne das, was
# .gitignore ausschließt) als Commit auf ZWEIG ab (Standard: arbeit/sicherung) und pusht ihn.
# Auch lokale Commits, die nicht nach GitHub kamen (z. B. Push auf main abgelehnt), werden so gesichert.
# HEAD, Index und Arbeitsverzeichnis bleiben unverändert. Immer fast-forward, nie force-push.
# Optional kommt NOTIZ.md als ARBEITSSTAND.md nur in diesen Sicherungs-Commit.
# Bricht ab, wenn eine Datei wie ein Google-Schlüssel oder -Token aussieht.
# Zurückholen: git fetch origin ZWEIG && git checkout FETCH_HEAD -- .   (oder einzelne Dateien)
set -euo pipefail
BR="${1:-arbeit/sicherung}"
NOTE="${2:-}"
cd "$(git rev-parse --show-toplevel)"
export GIT_AUTHOR_NAME="$(git log -1 --format=%an)" GIT_AUTHOR_EMAIL="$(git log -1 --format=%ae)"
export GIT_COMMITTER_NAME="$GIT_AUTHOR_NAME" GIT_COMMITTER_EMAIL="$GIT_AUTHOR_EMAIL"
IDX=$(mktemp)
trap 'rm -f "$IDX"' EXIT
export GIT_INDEX_FILE="$IDX"
git read-tree HEAD
git add -A
if [ -n "$NOTE" ] && [ -f "$NOTE" ]; then
  blob=$(git hash-object -w "$NOTE")
  git update-index --add --cacheinfo 100644 "$blob" ARBEITSSTAND.md
fi
found=$(git diff --cached HEAD --name-only | { grep -v '^ARBEITSSTAND.md$' || true; } | while read -r f; do
  [ -f "$f" ] && grep -IlE 'AIza[0-9A-Za-z_-]{30,}|GOCSPX-[0-9A-Za-z_-]{10,}|ya29\.[0-9A-Za-z_-]{20,}|1//0[0-9A-Za-z_-]{20,}' "$f" || true
done)
if [ -n "$found" ]; then
  echo "ABBRUCH: In diesen Dateien steht etwas, das wie ein Schlüssel aussieht: $found" >&2
  exit 1
fi
tree=$(git write-tree)
unset GIT_INDEX_FILE
parent=$(git rev-parse HEAD)
zweig=0
if git fetch -q origin "$BR" 2>/dev/null; then parent=$(git rev-parse FETCH_HEAD); zweig=1; fi
if [ "$(git rev-parse "$parent^{tree}")" = "$tree" ]; then
  # Gleicher Inhalt wie der Sicherungszweig – oder (ohne Zweig) wie HEAD: Ist HEAD schon auf GitHub
  # (in main enthalten), gibt es nichts zu sichern; sonst kommen die lokalen Commits selbst auf ZWEIG.
  if [ "$zweig" = 1 ] || { git fetch -q origin main 2>/dev/null && git merge-base --is-ancestor HEAD FETCH_HEAD; }; then
    echo "Nichts Neues zu sichern."
    exit 0
  fi
  commit=$(git rev-parse HEAD)
else
  msg="Sicherung Arbeitsstand $(date -u +%FT%H:%MZ)

Nur Zwischenstand, damit nach einem Abbruch direkt weitergemacht werden kann."
  # optionale Zusatzzeilen (z. B. Co-Authored-By) über die Umgebungsvariable SICHERUNG_TRAILER
  if [ -n "${SICHERUNG_TRAILER:-}" ]; then msg="$msg

$SICHERUNG_TRAILER"; fi
  commit=$(git commit-tree "$tree" -p "$parent" -m "$msg")
fi
for i in 1 2 3 4; do
  if git push -q origin "$commit:refs/heads/$BR" 2>/dev/null; then
    echo "Gesichert auf $BR: ${commit:0:7}"
    exit 0
  fi
  sleep $((2 ** i))
done
echo "Sichern fehlgeschlagen (Push nicht möglich)." >&2
exit 1
