# Stand

*Zuletzt aktualisiert: 23.12.2026, 12:50 UTC*

## Ziel des Besitzers
- Claude führt den Kanal „Rryum“ so selbstständig wie möglich, denkt selbst mit und verbessert sich ständig.
- Videos: **englische animierte Klötzchen-Geschichten über Götter und besondere Fähigkeiten**, eigene Figuren, eigene
  Geräusche, **keine Musik** (die legt er in der YouTube-App selbst darüber), Untertitel Wort für Wort.
- **Referenz: 012 EN „Jack Can Stop Time“** – vom Besitzer „perfekt“. Alle Videos genau so (FORMAT Regel 12) und
  immer mit echtem Plot-Twist (Regel 13).
- Kurz, einfach, ohne Fachbegriffe mit ihm reden (Deutsch); nur bei Geld, Rechten oder Geschmack fragen.

## Fertig
- **Geschickt:** 008–011 und der Anime-Test (Deutsch, 20.12.), 012 EN und 013 Teil 1 EN (23.12.).
- **Maschine:** Animation `studio/anim/`, Geräusche `studio/ton/`, englische Gefühls-Stimme (Chatterbox, „Hörprobe 1“)
  mit gemessenen Wortzeiten (`studio/wortzeiten.py`), Schnitt mit Teil-Karte (`make_video.py --teilkarte`).
- **Tageslauf auf Englisch** (`studio/DAILY.md`, Abschnitt „Englisch“), Warteschlange mit Serien-Teilen
  (`studio/queue.py`), Serien- und Figuren-Datenbank (`studio/serien/`, `studio/serien.py`), Freitagsbericht (1.3),
  tägliche 72-Stunden-Suche (1.1b), Vorschaubild-Anleitung bei jeder Übergabe (`uebergabe.py`, Schritt 7).
- **Marke:** Profilbild (Krone) und Vorschaubild für alle Videos (Brief mit Siegel) in `studio/marke/`.
- 11 YouTube-Skills + Plugin (`skills/`, `dist/`), Google-Anleitung + `DATENSCHUTZ.md`, Sicherung alle 10 Minuten.

## In Arbeit
- Aufgabenliste des Besitzers (23.12.): wörtlich in `gehirn/aufgaben-besitzer.md`, abgeglichen in
  `gehirn/aufgaben-abgleich.md` (7 Kategorien, Reihenfolge in Abschnitt 4).
- Prompt-Vorlagen des Besitzers: `gehirn/prompt-vorlagen.md`. Vorlage A (Klötzchen-Geschichte) läuft als Serie
  „Zauberuhr“. Vorlage B (Wissenschaft „Keine Schmerzen mehr?“) braucht die volle Higgsfield-Verbindung und eine
  Freigabe für Credits.
- Nach jedem Video kurzer Rückblick: was war gut, was schwach, eine Verbesserung umsetzen (`gehirn/gelernt.md`).

## Als Nächstes
**Richtung (Besitzer, 23.12.):** englische Götter- und Fähigkeiten-Geschichten in unserem Klötzchen-Stil, genau so gut
wie die Referenz 012 EN „Jack Can Stop Time“ (FORMAT Regel 12) und immer mit echtem Plot-Twist (Regel 13). Immer Short:
9:16, 1080 × 1920, 30 fps, 50–60 s (Finn-Teile 30 s). Alte Videos nicht neu machen.

1. **Läuft:** Film 081 Teil 1 + 2 (wf_e4fea93c-0c3) und Finn Teil 2 + 3 (wf_3842b8a3-db9). Danach schicken: Video +
   thumbnail-brief.png + Upload-Text.
2. **Läuft:** Pakete 076 „Moon“ und 085 „Bowing“ (wf_ff0de144-3b1). Danach beide als Filme – je ein ganzes Video wie 012.
3. Danach: 77 (Wettlauf gegen den Wind), dann 86/80/90; 73 (Riesenkraft) nur, wenn beide Teile bis 2.1. fertig sind.
4. Bausteine für die neuen Kategorien (Aufgabe 32): noch offen sind eigene Untertitel-Stile je
   Kategorie. Referenzen (`gehirn/referenzen.md`), Datenbank, 72-h-Suche, Freitagsbericht und Vorschaubild sind fertig.
5. Gesamtprüfung, alles nach `main`, neuer Tageslauf (2× am Tag), alten pausierten Auftrag löschen.
6. Wenn der Besitzer „Ich bin zuhause“ schreibt: Google verbinden, Higgsfield-Vollverbindung (Anatomie-Video,
   Anime-Kämpfe), Entscheidung „Für Kinder“.

## Offen / wartet auf den Besitzer
- Neue Animations-Ideen des Besitzers + das Werkzeug **Higgsfield** (KI-Video) gemeinsam anschauen, wenn er zu Hause
  ist: Konto, Kosten pro Video, Nutzungsrechte/kommerzielle Nutzung, gleichbleibende Figuren, ob es eine
  Schnittstelle für den Autopiloten gibt. Konzept, Analyse der 3 Beispiele und eigene Kämpfer: `gehirn/anime-kaempfe.md`.
- Google verbinden (zusammen, später).
- Higgsfield: volle Verbindung zusammen am PC hinzufügen (claude.ai/customize/connectors, Adresse https://mcp.higgsfield.ai/mcp), danach neue Sitzung.
- Entscheidung „Für Kinder“: ja oder nein (nur er entscheidet).

## Wo liegt der unfertige Stand?
- Sicherungszweig `arbeit/animation-wip` auf GitHub (alle 10 Minuten + nach jedem Schritt gesichert).
