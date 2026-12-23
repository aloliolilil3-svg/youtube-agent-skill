# Zwischenstand aus der Arbeitskopie (nur Sicherung, nicht nach main)

`zeitlupe-und-kraefte.patch` = neue Effekte (Zeitlupe, +1-Zahlen, Aura, Aufladen, Strahl, Eis-Zacken), gebaut in einer
getrennten Kopie, damit die laufenden Filme nicht gestört werden. Übernehmen, sobald keine Filme mehr rechnen:
`git apply arbeit-kopie/zeitlupe-und-kraefte.patch`, danach `node katalog.cjs > KATALOG.md` und `npm test` in
`studio/anim`, dann diesen Ordner löschen.

`geraeusche-076.patch` = neue Geräusche (kratzen, schnurren, bellen) mit Zuordnung und Tests für Film 076, dazu die Töne zu den
Effekten aus Film 040. Beide Dateien überschneiden sich mit Film 081 Teil 2 (`zuordnung.json`, `DREHBUCH.md`): beim Übernehmen
`git apply --3way` nehmen oder die wenigen Stellen von Hand zusammenführen.
