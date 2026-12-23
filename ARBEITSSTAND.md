# Arbeitsstand (Sicherung, nicht für main)

Dieser Zweig `arbeit/animation-wip` ist nur eine Sicherung des unfertigen Stands, damit nach einem Nutzungslimit oder in einem
neuen Container direkt weitergearbeitet werden kann. Nicht nach main mergen, ohne vorher alles zu prüfen (Tests, Geheimnis-Scan).
Diese Datei gehört nicht nach main. Ausführlicher Stand: `gehirn/stand.md`.

*Stand: 23.12.2026, 14:58 UTC (vor dem Nutzungslimit gespeichert)*

## Wünsche des Besitzers (gelten weiter)
- Englische Klötzchen-Geschichten über GÖTTER und FÄHIGKEITEN mit unserer eigenen Maschine, 9:16, 50–60 s (Finn-Teile 30 s).
- Gefühlvolle Stimme (Hörprobe 1), eigene Geräusche, KEINE Musik. Vorbild ist Film 012 EN. Jedes Video mit echtem Plot-Twist.
- „mach weiter und schick mir die videos wenn sie fertig sind“.

## Schon geschickt (23.12.)
012 EN · 013 Teil 1 EN (erst hochladen, wenn Teil 2 da ist) · 040 EN · Obsidian-Gehirn.

## Als Nächstes (in dieser Reihenfolge)
1. **Film 076 Mond** – Rendern war um 14:57 bei 90 % (`filme/076/bild.mp4`, 1761 Bilder). Danach nur die Szenen E06, E35, E39 neu
   rechnen (Drehbuch `arbeit-kopie/076-film/drehbuch_v2.json`), mit dem neuen Schnell-Modus:
   `render.cjs … --nachlauf 2.4 --alt bild.mp4 --neu E06_…,E35_…,E39_… --out bild_v2.mp4` (Szenen heißen im Drehbuch genau E06, E35, E39).
   Dann Ton-Plan (`toene.cjs --out ton.json`), Schnitt (`make_video.py … --captions wort --nachlauf 2.4 --ton-plan ton.json`), prüfen, schicken.
   Text, Titel, Beschreibung: Paket `studio/pakete/076-one-more-day-from-the-moon/paket.md` §6.2 (geprüft, 90 von 100 Punkten).
2. **Film 081 Teil 1 + 2** – beide Filme sind fertig geschnitten, aber Nacht, Dämmerung und Sturm sind fürs Handy zu dunkel.
   Lösung liegt bereit: `arbeit-kopie/081-hell/` (Lichtdatei + `hell_machen.py`, ändert beide Drehbücher). Erst ausführen, wenn der
   Film-Agent fertig ist. Danach mit dem Schnell-Modus nur die geänderten Szenen neu rechnen, neu schneiden, zusammen schicken.
3. **Finn Teil 2 + 3** – Teil 2 ist fertig, Teil 3 wird gerade noch einmal gerechnet. Nach der Prüfung zusammen schicken.
4. **Film 085 Teich-Monster/Verbeugung** – Paket geschrieben, Prüfung läuft; danach Stimme, Rendern, Schnitt.
5. Danach Bauteile aus der Arbeitskopie übernehmen (`arbeit-kopie/*.patch`, `arbeit-kopie/uebernahme.py`), alle Tests, Stand auffrischen,
   alles nach main, Tageslauf 2× am Tag einrichten.

## Laufende Workflows (nach einem Limit mit resumeFromRunId fortsetzen, nicht neu starten)
- film-081-goetter `wf_e4fea93c-0c3` · film-013-teil2-3 `wf_3842b8a3-db9` · pakete-mond-und-verbeugung `wf_ff0de144-3b1`

## Ordner arbeit-kopie/ (nur Sicherung)
- `zeitlupe-und-kraefte.patch`, `geraeusche-076.patch`: Bauteile und Geräusche für 040 und 076.
- `film085-und-schnellmodus.patch`: kommt danach (Bauteile 085, Geräusch `knusper`, Schnell-Modus `--alt/--neu` in render.cjs).
- `076-film/`: Drehbuch, Ton-Regie, Wortzeiten, Text. `081-hell/`: helles Licht. `uebernahme.py`, `bogen.cjs`: Werkzeuge.

## Noch offen mit dem Besitzer (zu Hause)
Google verbinden · Higgsfield ganz verbinden · „Für Kinder“ ja oder nein.
