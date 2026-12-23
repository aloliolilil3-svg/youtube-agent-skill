# Zwischenstand aus der Arbeitskopie (nur Sicherung, nicht nach main)

`zeitlupe-und-kraefte.patch` = neue Effekte (Zeitlupe, +1-Zahlen, Aura, Aufladen, Strahl, Eis-Zacken), gebaut in einer
getrennten Kopie, damit die laufenden Filme nicht gestört werden. Übernehmen, sobald keine Filme mehr rechnen:
`git apply arbeit-kopie/zeitlupe-und-kraefte.patch`, danach `node katalog.cjs > KATALOG.md` und `npm test` in
`studio/anim`, dann diesen Ordner löschen.

`geraeusche-076.patch` = neue Geräusche (kratzen, schnurren, bellen) mit Zuordnung und Tests für Film 076, dazu die Töne zu den
Effekten aus Film 040. Beide Dateien überschneiden sich mit Film 081 Teil 2 (`zuordnung.json`, `DREHBUCH.md`): beim Übernehmen
`git apply --3way` nehmen oder die wenigen Stellen von Hand zusammenführen.

`film085-und-schnellmodus.patch` = kommt nach den beiden anderen: Bauteile für Film 085, Geräusch `knusper` und der Schnell-Modus
`render.cjs --alt ALT.mp4 --neu E06,E35` (rechnet nur geänderte Szenen neu). `076-film/` = Drehbuch, Ton-Regie, Wortzeiten und Text
des Mond-Films (`drehbuch_v2.json` ist die neueste Fassung). `081-hell/` = helles Licht für beide Götter-Teile.
