# Stand

*Zuletzt aktualisiert: 20.12.2026, 03:50 UTC*

## Ziel des Besitzers
- Claude führt den Kanal „Rryum“ so selbstständig wie möglich.
- Videos: **animierte Klötzchen-Geschichten** (eigene Figuren, Orte, Kamerafahrten, warmes Licht,
  Erzählerstimme, Untertitel **Wort für Wort**) – vollautomatisch in der Cloud, ohne Gameplay, ohne PC.
- Geschichten: eigene, **verrückte, lustige**, kinderfreundliche Ideen. Nichts kopieren.
- Kurz, einfach, ohne Fachbegriffe mit ihm reden; nicht lange diskutieren.

## Fertig
- 11 YouTube-Skills + Plugin (`skills/`, `dist/`).
- Kostenlose Stimme: `studio/tts.py` + `studio/piper_sprechen.py` (Piper, de_DE-thorsten-medium, CC0).
- Regelbuch `studio/FORMAT.md`, Ideen-Liste `studio/ideen.md` (Idee 01 bis 23.12., Idee 07 28.–31.12.).
- Analyse des Beispielvideos und Recherche (Retention, Teil 2, Nische, Kinder) → in FORMAT.md.
- Google-Anleitung (Seite für den Besitzer) + `DATENSCHUTZ.md` auf main.
- Feste Tageslauf-Sitzung „Rryum Tageslauf“ (Repo-Zugriff + Push getestet).
- Optionaler Roblox-Studio-Weg: `studio/szenen/`, `skills/roblox-szenen/`.
- Sicherungs-Werkzeug `studio/sicherung.sh`, dieses Arbeitsgehirn und der Sitzungsstart-Hook
  `.claude/hooks/session-start.sh` (lädt das Gehirn automatisch) – auf main.
- Einbau-Code (geprüft, Tests grün): `tts.py --zeiten`, `make_video.py --film --captions wort`,
  `queue.py` (reihenfolge.json, „alt“), `uebergabe.py`, `google_check.py`, Schrift `studio/fonts/`.

## In Arbeit
- Animations-Maschine `studio/anim/`: Kern, Orte und Figuren fertig. Die Filme **008 „Möbel-Haustier“** und
  **009 „Schwerkraft-Dienstag“** entstehen jetzt mit den Produkt-Werkzeugen (Entwürfe der Drehbücher liegen in
  `studio/drehbuecher/`), danach Prüfung.
- Doku des Autopiloten (DAILY.md mit Gehirn, Varianten und Sichern nach jedem Schritt, CLAUDE.md, SETUP.md,
  READMEs), danach Prüfung.

- **GESCHICKT 20.12. ca. 14:40 UTC:** 008, 009, 010, 011 und der Anime-Test als Shorts mit eigenen Geräuschen
  (X1, keine Musik, 9:16) + Upload-Texte; 010/011 in published.json als übergeben. Eigener Ton fertig:
  `studio/ton/` (Geräusche, Mischen, Zuordnung), `studio/anim/toene.cjs`, `make_video.py --ton`.
  Offene Kleinigkeiten fürs Werkzeug: Schluss-Einstellung zu kurz (make_video endet 0,6 s nach der Stimme,
  FORMAT will 2,5–3 s + 1 s Abblende).
- **Ton & Spektakel** (Wunsch des Besitzers 20.12.): fremden Sound nicht übernehmen (Urheberrecht) →
  eigene Geräusche + eigene Musik bauen (`studio/ton/`, Workflow läuft), dann 008/009 mit Ton neu mischen.
  Danach (wenn die Film-Workflows fertig sind) Spektakel-Effekte in der Maschine: Aura, Druckwelle, Strahl,
  „+1“-Zahlen, Zeitlupe, Weltraum-Ort mit Riesen-Wassertropfen → Film zu Idee 40. Regeln: `gehirn/varianten.md` S, X.

- **Videos ohne Hintergrundmusik** (Wunsch des Besitzers 20.12.: „mit allem außer der Hintergrundmusik“):
  Stimme, Untertitel, eigene Geräusche und Effekte – Variante X1. Die Musik legt er beim Hochladen selbst darüber.
  Nach dem Workflow ton-werkstatt: Standard in `studio/config.json` auf „Musik aus, Geräusche an“, dann 008–011
  und den Anime-Test mit Geräuschen neu mischen und schicken. Fremde Lieder baut Claude nie selbst ein.

- **Prompt-Vorlagen des Besitzers** (20.12.) → `gehirn/prompt-vorlagen.md`. Wunsch: „mache mir diese Sachen in
  Zukunft alleine“. Vorlage A (Klötzchen-Geschichte aus Prompt): erstes Video **012 „Zauberuhr“** (Jack, Emma,
  Uhrmacher) entsteht gerade (Workflow film-012-zeituhr). Vorlage B (Wissenschaft „Keine Schmerzen mehr?“,
  realistische Anatomie): braucht die volle Higgsfield-Verbindung – bis dahin vorbereiten (Stimme, Szenen-Prompts,
  Schnitt-Werkzeug mit 2–5-Wort-Untertiteln). Credits erst nach Freigabe des Besitzers (Budget pro Video erfragen).

- **Seit 23.12. 06:00 UTC wieder in Arbeit:** englische Stimme + 008–011/Anime auf Englisch, 012 und 013 auf Englisch;
  danach die neuen Kategorien (`gehirn/aufgaben-abgleich.md` Abschnitt 4).

- **Aufgabenliste des Besitzers (23.12.)** wörtlich in `gehirn/aufgaben-besitzer.md`, abgeglichen in
  `gehirn/aufgaben-abgleich.md`: 7 Kategorien, tägliche Viral-Recherche (72 h), Masterprompts + 30-s-Prompts,
  Serien-/Figuren-Datenbank, Freitagsbericht. Reihenfolge ab 25.12.: dort Abschnitt 4.

- **Arbeitsweise (Besitzer, 23.12.):** selbst mitdenken und sich ständig verbessern – nach jedem Video kurzer Rückblick
  (was war gut, was schwach, eine Verbesserung umsetzen, in `gehirn/gelernt.md`); nur bei Geld, Rechten oder
  Geschmack fragen. Kommt auch als fester Schritt in `studio/DAILY.md` (Rückblick nach jedem Video).

- **Referenz-Video: 012 EN „Jack Can Stop Time“** – vom Besitzer „perfekt“. Alle Videos genau so (FORMAT Regel 12)
  und immer mit echtem Plot-Twist (Regel 13).

## Als Nächstes
**Richtung (Besitzer, 23.12.):** englische Götter- und Fähigkeiten-Geschichten in unserem Klötzchen-Stil, genau so gut
wie die Referenz 012 EN „Jack Can Stop Time“ (FORMAT Regel 12) und immer mit echtem Plot-Twist (Regel 13). Immer Short:
9:16, 1080 × 1920, 30 fps, 50–60 s (Finn-Teile 30 s). Alte Videos nicht neu machen.

1. **Läuft:** Film 081 Teil 1 + 2 (wf_e4fea93c-0c3) und Finn Teil 2 + 3 (wf_3842b8a3-db9). Danach schicken: Video +
   thumbnail-brief.png + Upload-Text; bei 081 prüfen: Hashtag #animation fehlt noch in beiden Geschichten.
2. **Läuft:** Pakete 076 „Moon“ und 085 „Bowing“ (wf_ff0de144-3b1). Danach beide als Filme – je ein ganzes Video wie 012.
3. Danach: 77 (Wettlauf gegen den Wind), dann 86/80/90; 73 (Riesenkraft) nur, wenn beide Teile bis 2.1. fertig sind.
4. Bausteine für die neuen Kategorien (Aufgabe 32): Serien- und Figuren-Datenbank, 72-h-Recherche jeden Tag,
   Freitags-Bericht, Thumbnail bei jeder Übergabe.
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
