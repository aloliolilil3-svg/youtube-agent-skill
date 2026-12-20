# Entscheidungen

Neueste unten. Format: `- JJJJ-MM-TT: Entscheidung – Grund`.

- 2026-12-18: Eigenes Skill-Plugin gebaut (11 YouTube-Skills) – das gewünschte fremde Repository gab es nicht.
- 2026-12-18: Nie fremde Videos herunterladen, kopieren oder hochladen; von anderen Kanälen nur Metadaten – Urheberrecht und Plattformregeln.
- 2026-12-18: Schlüssel nur in den Einstellungen der Cloud-Umgebung, nie im Chat oder im Repository – Sicherheit.
- 2026-12-19: Hauptformat sind animierte Klötzchen-Geschichten wie das Beispiel des Besitzers, kein Gameplay – ausdrücklicher Wunsch.
- 2026-12-19: Animationen entstehen vollautomatisch in der Cloud mit einer eigenen Three.js-Engine (Headless-Chromium) – kostenlos, ohne PC, gleiche Figuren in jedem Bild.
- 2026-12-19: Vorerst keine KI-Video-Apps – kosten pro Video, inkonsistente Figuren; erst das Ergebnis der eigenen Engine ansehen.
- 2026-12-19: Kostenlose Stimme Piper „de_DE-thorsten-medium“ – CC0 durchgehend; „thorsten-high“ baut auf einem nicht frei lizenzierten Modell auf; Google-Stimme bräuchte Kreditkarte.
- 2026-12-19: Standard-Stimme ist kostenlos (config „stimme“: „kostenlos“) – ein YouTube-Schlüssel allein darf die Stimme nicht auf Google umschalten.
- 2026-12-19: Bis Google verbunden ist, Übergabe-Modus: Video an den Besitzer, er lädt per YouTube-App hoch – die Google-Einrichtung war ihm zu schwer; später machen wir sie zusammen.
- 2026-12-19: Täglicher Lauf feuert in die feste Sitzung „Rryum Tageslauf“ – frische Sitzungen pro Lauf hatten keinen Repo-Zugriff.
- 2026-12-19: Geschichten eigen, verrückt, lustig, kinderfreundlich; Serie in der Stadt „Eckhausen“ (FORMAT.md) – Wunsch des Besitzers + Analyse.
- 2026-12-19: Ehrliche Hashtags (#animation …), kein #roblox – die Videos sind keine Roblox-Aufnahmen.
- 2026-12-19: „Für Kinder“ entscheidet nur der Besitzer – rechtliche Angabe; ändert Kommentare und Werbung.
- 2026-12-19: Erste Videos: 008 „Möbel-Haustier“, 009 „Schwerkraft-Dienstag“ – Wahl des Besitzers.
- 2026-12-19: Roblox-Studio-Szenen bleiben nur optional – der Besitzer will nichts am PC bauen.
- 2026-12-19: Nach jedem erfolgreichen Schritt sichern und dieses Arbeitsgehirn pflegen – Wunsch des Besitzers, damit nach Limits sofort weitergemacht werden kann.
- 2026-12-19: Das Arbeitsgehirn wird bei jedem Sitzungsstart automatisch von GitHub geladen (SessionStart-Hook) – Wunsch des Besitzers, damit jede Sitzung sofort den richtigen Stand hat.
- 2026-12-19: Nach Nutzungslimits geht es automatisch weiter: stündlicher Auftrag „Automatisch weitermachen (Rryum)“ während längerer Arbeiten; täglicher Lauf zweimal am Tag – Wunsch des Besitzers (ohne dass er etwas anfassen muss).
- 2026-12-19: Anime-Kämpfe nur mit eigenen Kämpfern, nie mit berühmten Anime-Figuren (Naruto, Dragon Ball usw.) – Urheberrecht, YouTube-Ansprüche und Verwarnungen; die Beispielvideos zeigen ebenfalls eigene Figuren.
- 2026-12-20: 20.12.2026: Fremden Hintergrund-Sound (Beispielvideo 4, Roblox-Trend) NICHT übernehmen – Urheberrecht/Content ID. Stattdessen: eigene Geräusche + eigene Musik (studio/ton/, im Bau) und – nur wenn das Video keine eigene Musik hat – Musik aus YouTubes eigener Sammlung, die der Besitzer in der App wählt (uebergabe.py Schritt 2 angepasst).
- 2026-12-20: 20.12.2026: Ab jetzt hat jedes Video mindestens einen Spektakel-Moment (Varianten S: Weltraum/Riesen-Maßstab, krasse Fähigkeit mit Aura/Strahl, Verwandlung, Elemente, Zeitlupe, +1-Regen, Massen-Chaos, Größenwechsel). Wunsch des Besitzers; Geschichte bleibt vorn.
- 2026-12-20: 20.12.2026: Auch den zweiten Sound-Wunsch (TikTok-Clip „Only legends know this background music“ von einem fremden Kanal, Lied unbekannt) NICHT einbauen. Wege: (1) eigene Musik in derselben Stimmung – neue Stimmung „traumhaft“ mit eigener Melodie und Abstands-Prüfung zum Vorbild; (2) nennt der Besitzer den Lied-Namen: Lizenz prüfen (z. B. frei mit Namensnennung) und nur dann von der offiziellen Quelle holen; (3) Besitzer sucht das Lied in der YouTube-App unter „Sound hinzufügen“.
- 2026-12-20: 20.12.2026: Besitzer meint, fremde Musik sei ok, „weil es jeder macht“. Erklärt (Content ID: Geld geht an den Lied-Besitzer oder Ton stumm; Verwarnungen, nach drei ist der Kanal weg) und dabei geblieben: Claude baut keine fremden Lieder ein. Lösung: jedes Video in zwei Fassungen – X2 (eigene Musik + Geräusche) und X1 (nur Stimme + Geräusche, ohne Musik); zur X1-Fassung kann der Besitzer in der YouTube-App unter „Sound hinzufügen“ ein dort freigegebenes Lied wählen. Dazu eigene Stimmung „traumhaft“ im Stil seines Beispiels.
- 2026-12-20: 20.12.2026: Wunsch des Besitzers: Videos „mit allem außer der Hintergrundmusik“ – Standard ist jetzt X1 (Stimme, Ein-Wort-Untertitel, eigene Geräusche, Effekte; KEINE Musik). Die Musik legt der Besitzer beim Hochladen selbst darüber. Eigene Musik (studio/ton/musik.py) bleibt nur als Möglichkeit (X2), ist aber aus. Probe-Workflow traumhaft-probe gestoppt.
- 2026-12-20: 20.12.2026: Neue Geschichten sollen spannender werden – Superkräfte, und laut Besitzer auch Gruselgeschichten „oder sonst was“. Erlaubt ist „Grusel light“: kribbelig, geheimnisvoll, Nacht/Nebel, harmlose Geister/Monster/Flüche, immer mit lustiger oder warmer Auflösung – nie Blut, Tod, Entführung, echter Horror oder Albtraum-Stoff. Dazu Rätsel und Abenteuer. Grundlage: Recherche der „In this world“-/„In this town“-Shorts (nur Titel, Aufrufe, Beschreibungen).
- 2026-12-20: 20.12.2026: Grundsatz des Besitzers für neue Geschichten: Die fremden Videos NUR analysieren und uns ihre Ideen als Muster merken (gehirn/in-this-world-merkliste.md, mit eigenen Worten), daraus EIGENE Geschichten machen, die in jeder Hinsicht besser sind: stärkerer Hook, bessere Wendung, mehr Spektakel, lustiger, mehr Herz, besser gemacht, kinderfreundlicher, Serien-Potenzial. Jede Idee bekommt die Zeile „Besser als das Vorbild:“ und muss vor einer Jury aus drei Blickwinkeln klar gewinnen.
