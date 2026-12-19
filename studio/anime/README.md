# Anime-Kämpfe „Wer gewinnt?“ – Überblick

*Stand 19.12.2026 · alles vorbereitet, noch nichts erzeugt. Hergestellt wird später zu Hause, zusammen mit dem
Besitzer, mit dem KI-Video-Werkzeug **Higgsfield** (Funktionen, Preise, Rechte: [gehirn/higgsfield.md](../../gehirn/higgsfield.md)).*

**Das Format:** epische Kampf-Shorts im gezeichneten 2D-Anime-Stil, Hochformat 9:16, 35–45 Sekunden, etwa jede
Sekunde ein neues Bild. **Nur eigene Kämpfer.** Action wie im Superhelden-Zeichentrick: Wucht, Staub, Energie – kein
Blut, niemand stirbt, der Verlierer steht wieder auf, am Ende Respekt.

| Datei | Inhalt |
|---|---|
| [kaempfer.md](kaempfer.md) | die 8 Kämpfer: Aussehen, Farben, Kräfte, Signatur-Attacke, Schwäche, Spruch, Prompts für die Referenzbilder |
| [duelle/01-jaro-gegen-grollo.md](duelle/01-jaro-gegen-grollo.md) | Duell 1: Funke gegen Fels (Steinbruch) |
| [duelle/02-madame-nebel-gegen-enno.md](duelle/02-madame-nebel-gegen-enno.md) | Duell 2: Nebel gegen Licht (Küste bei Nacht) |
| [duelle/03-svea-gegen-professor-zahnrad.md](duelle/03-svea-gegen-professor-zahnrad.md) | Duell 3: Himmel gegen Maschine (Luftschiff) |
| [duelle/04-rasko-gegen-tante-tornado.md](duelle/04-rasko-gegen-tante-tornado.md) | Duell 4: Glut gegen Wirbelwind (Schrebergarten, lustig) |
| [gehirn/anime-kaempfe.md](../../gehirn/anime-kaempfe.md) | Idee, Analyse der drei Beispielvideos, offene Fragen |

Jede Duell-Datei hat: Ort-Prompt · Szenen-Kopf · 8 Szenen · 34–35 Einstellungen mit Zeit, Bild und Kamera, Handlung,
englischem Prompt und Geräusch · Texteinblendungen · Ton · Titel, Beschreibung, Hashtags.

## So entsteht ein Duell (Schritt für Schritt)

0. **Konto** (nur der Besitzer): bezahlter Plan, monatlich. Nur damit gibt es Videos **ohne Wasserzeichen**, und nur
   damit ist Werbegeld auf YouTube sicher erlaubt. Vorher ein Budget pro Short festlegen. Grobe Schätzung: 150–400
   Credits pro Short (siehe higgsfield.md).
1. **Kämpfer anlegen (einmalig):** In Higgsfield den **Referenzbild-Prompt** aus [kaempfer.md](kaempfer.md) einfügen
   (Anime Studio → Figur entwerfen; gibt es das nicht: Cinema Studio → Elements, oder ein Bild-Modell), 2–4
   Versionen erzeugen (kostet auch Credits) und die beste wählen: Stimmen die **3 Erkennungszeichen** und die
   **3 Farben**? Erinnert nichts an eine bekannte Figur? Dazu die **Signatur-Pose** erzeugen. Beide Bilder als **Element** speichern – mit genau dem Namen aus kaempfer.md (`@Jaro`, `@Grollo` …).
2. **Ort anlegen:** den Ort-Prompt oben in der Duell-Datei als Bild erzeugen und ebenfalls als Element speichern
   (`@Steinbruch`, `@Kueste`, `@Luftschiff`, `@Schrebergarten`).
3. **Szene für Szene erzeugen** (S1 bis S8): **Szenen-Kopf** + die Prompt-Zeilen der Szene, nummeriert mit Länge,
   zum Beispiel `Shot 1 (1.0 s): … Shot 2 (1.0 s): …`. Einstellungen: Hochformat 9:16, Genre „Fight“, erst **480p**
   zum Testen, Länge = Szenenlänge **plus 1 Sekunde Reserve** zum Schneiden, **1 Version** (nur wenn sie nicht
   passt, eine zweite – so bleibt es bei etwa 150–400 Credits pro Short).
4. **Auswählen:** pro Szene die beste Version. Ist etwas falsch (Farbe, Schal fehlt, Gesicht anders), nur diese Szene
   neu – mit genauerem Prompt, nicht „passt schon“.
5. **Endfassung:** die guten Szenen in **1080p** neu erzeugen und herunterladen.
6. **Schnitt** (macht Claude oder der Besitzer): auf die Zeiten der Tabelle schneiden; Ton von Higgsfield aus;
   Geräusche nach Spalte „Ton“ (YouTube-Audio-Mediathek → Soundeffekte); Texteinblendungen selbst setzen (KI schreibt
   Buchstaben oft falsch); keine fremde Musik; Lautstärke etwa −14 LUFS (so laut wie andere YouTube-Videos).
7. **Kontrolle** mit der Checkliste unten.
8. **Hochladen:** Titel, Beschreibung und Hashtags aus der Duell-Datei. „Für Kinder“ so, wie der Besitzer entschieden
   hat. Frage nach KI-Inhalten: **Nein** (gilt nur für echt aussehende Videos, nicht für Zeichentrick). Danach den
   Turnierbaum und `gehirn/verlauf.md` aktualisieren.

**Ohne Elemente** (anderes Werkzeug): statt `@Jaro` die **Prompt-Kurzform** des Kämpfers aus kaempfer.md wörtlich
einsetzen. **Mit Claude automatisch** (Konnektor) geht später auch, kostet aber immer Credits (higgsfield.md).

## So bleiben die Kämpfer gleich

- **Immer das gespeicherte Element** (`@Name`) – den Kämpfer im Prompt nie neu oder anders beschreiben. Prompts
  beschreiben nur, **was passiert**.
- Nach jeder Szene die **3 Erkennungszeichen** prüfen (z. B. Jaro: langer kornblumenblauer Schal ohne Streifen,
  Kupferspulen, hochstehende Strähne).
- **Ein Stil pro Duell:** denselben Szenen-Kopf in allen 8 Szenen, nie zwischendurch den Anime-Stil wechseln.
- **Größen** beachten (Tante Tornado 1,50 m … Grollo 4,5 m, Tabelle in kaempfer.md) – vor allem in Totalen.
- Pro Einstellung **eine** Handlung und **eine** Kamerabewegung; höchstens **zwei** Kämpfer im Bild.
- Wenn möglich das **letzte Bild einer Szene als Startbild** der nächsten nehmen – dann passen Licht und Ort zusammen.
- **Gute Bilder sammeln** (ein Ordner pro Kämpfer) und als weitere Vorlagenbilder ins Element legen (bis zu 5).
- Weicht ein Kämpfer ab: neu erzeugen, nicht im Schnitt verstecken. Ein falscher Kämpfer wirkt wie eine andere Figur.

## Wenn Higgsfield eine Szene blockiert

- **„Protected content“** (fremde Figur erkannt): **nicht** umschreiben, bis der Filter nichts mehr merkt. Dann sieht
  unser Kämpfer einer bekannten Figur zu ähnlich → Kämpfer in kaempfer.md umbauen und neu prüfen.
- **Gewalt-Filter** (zum Beispiel bei Schwertern): Wörter wie „sword fight“ durch „blades clash, sparks fly“
  ersetzen, Ennos Schwert als „blunt practice sword with a rounded tip“ beschreiben, bei Madame „sport fencing“ und
  „blunt button tip“ dazuschreiben. Mehr Licht, Nebel und Funken zeigen, weniger Klinge in Nahaufnahme. Nie auf
  Menschen zielen lassen – Waffen treffen Waffen.
- Hilft das nicht: die Szene ohne Waffe zeigen (Licht gegen Nebel) und es im Gehirn notieren
  (`gehirn/anime-kaempfe.md`, „Offen“).

## Serie: „Das große Turnier“ mit Rangliste

Die 8 Kämpfer treten im K.-o.-System an – 7 Shorts für ein ganzes Turnier. Die 4 Duelle hier sind das
**Viertelfinale**; die Sieger stehen im Drehbuch fest.

```
VIERTELFINALE                      HALBFINALE               FINALE
01 Jaro Funkenfaust   ─┐
                       ├─ Jaro ──────────┐
   Grollo der Berg    ─┘                 ├─ ? ──┐
02 Madame Nebel       ─┐                 │      │
                       ├─ Madame Nebel ──┘      │
   Enno Leuchtfeuer   ─┘                        ├─ Turniersieg: ?
03 Svea Sternpfeil    ─┐                        │
                       ├─ Svea ──────────┐      │
   Professor Zahnrad  ─┘                 ├─ ? ──┘
04 Tante Tornado      ─┐                 │
                       ├─ Tante Tornado ─┘
   Rasko Glutpfote    ─┘
```

- **Reihenfolge:** 01 → 02 → 03 → 04 → Halbfinale 1 → Halbfinale 2 → Finale. Höchstens ein Short pro Tag; besser 2–3
  Duelle pro Woche, dazwischen weiter Eckhausen-Geschichten. Eigene Playlist „Das große Turnier“.
- **Rangliste nach dem Turnier:** Platz 1 Turniersieg · Platz 2 Finale verloren · Platz 3–4 Halbfinale verloren ·
  Platz 5–8 Viertelfinale verloren. **Ewige Rangliste** über alle Turniere: Sieg 3 Punkte, Niederlage 1 Punkt (für Mut
  und Respekt); bei Gleichstand zählt das direkte Duell.
- **Turnierbaum** als kurze Tafel (1–1,5 s) am Ende eines Duells – bauen wir selbst, nicht mit KI (Schrift!). Ein
  Ausblick auf das nächste Duell nur, wenn das schon fertig ist (nie etwas versprechen, das es noch nicht gibt).
- **Zuschauer:** Wenn Kommentare an sind („Für Kinder“ = Nein), fragt die Beschreibung, auf wen man getippt hätte.
  Wir sagen **nie** „Ihr entscheidet“, solange wir die Sieger vorher festlegen. Erst wenn wir wirklich Stimmen
  zählen, darf das so dastehen.
- **Später:** Halbfinale und Finale schreiben (gleicher Aufbau, neue Orte, z. B. Vulkan, Wüstenruinen,
  Bibliothek, Eis-See bei Nordlicht) · Revanche-Duelle an neuen Orten · Team-Duelle 2 gegen 2 · neue Kämpfer, geprüft
  wie in kaempfer.md beschrieben.

## Regeln in Kürze

- **Nur eigene Kämpfer.** In Prompts, Titeln und Hashtags nie Namen von Serien, Figuren, Studios oder Zeichnern,
  auch nicht „im Stil von …“. Der Higgsfield-Filter ist kein Freibrief.
- **Kinderfreundliche Action:** in Prompts nie Wörter wie „blood“, „kill“, „die“, „wound“ – stattdessen „impact“,
  „shockwave“, „knocked back“, „dazed“. Waffen treffen Waffen, Wucht trifft Boden, Luft und Dinge (einzige
  Ausnahme: Madames leichter Fechter-Tipp mit stumpfer Spitze auf Ennos Schulter, wie beim Sportfechten).
- **Nichts zum Nachmachen:** kein echtes Feuerzeug, keine Mehlwolke am Feuer, keine Stunts aus dem Alltag.
- **Keine fremde Musik** – nur eigene Geräusche oder die YouTube-Audio-Mediathek („keine Namensnennung erforderlich“).
- **Ehrliche Angaben:** genau 3 Hashtags `#animation #anime #rryum`; in der Beschreibung immer „Die Animation ist
  computergeneriert. Alle Kämpfer sind eigene Figuren dieses Kanals.“
- **Jedes Duell anders** (Ort, Licht, Tageszeit, Kamera, Ende) – Schablonen-Videos bekommen bei YouTube kein Geld.
- **„Für Kinder“ entscheidet nur der Besitzer.** Bei „Ja“ sind die Kommentare aus – dann keine Frage in der
  Beschreibung, sondern der neugierig machende Satz aus der Duell-Datei. Wichtig für die Entscheidung: Die Angabe
  muss stimmen – ist ein Video vor allem für Kinder gemacht, ist „Ja“ Pflicht (Kinderschutz-Regeln). Und Kampf in
  Videos „für Kinder“ prüft YouTube strenger: Gewalt in Kinder-Inhalten kann auch als Zeichentrick ein Lösch-Grund
  sein (`studio/FORMAT.md` §12, Q16). Darum bleiben unsere Duelle so harmlos wie ein Superhelden-Zeichentrick.

## Checkliste vor dem Hochladen

- [ ] 9:16, 35–45 Sekunden, kein Wasserzeichen, keine KI-Schrift im Bild
- [ ] jeder Kämpfer erkennbar (3 Erkennungszeichen, 3 Farben), niemand sieht aus wie eine bekannte Figur
- [ ] kein Blut, keine Verletzung, niemand bleibt liegen, am Ende Respekt
- [ ] Ton: nur eigene Geräusche oder Audio-Mediathek (Titel notiert), keine Musik aus der App
- [ ] „WER GEWINNT?“ am Anfang, Sieger am Ende sichtbar
- [ ] Titel höchstens 50 Zeichen, Beschreibung 2 Zeilen, genau 3 Hashtags, „Für Kinder“ wie entschieden
