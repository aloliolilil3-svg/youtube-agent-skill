---
name: yt-retention-check
description: Analysiert ein YouTube-Skript oder Transkript auf Stellen, an denen Zuschauer wahrscheinlich abspringen, und gibt konkrete Fixes. Verwenden, wenn der Nutzer Zuschauerbindung, Watchtime, Absprünge oder 'warum schauen Leute nicht zu Ende' verbessern will, oder Retention-Daten aus YouTube Studio liefert.
---

# Retention-Check

## Eingaben
Skript oder Transkript (gern mit Zeitstempeln). Optional: Werte aus YouTube Studio (durchschnittliche Wiedergabedauer, Prozent nach 30 s, markante Einbrüche mit Zeitpunkt).

## Wonach suchen
- **Langsamer Start:** Begrüßung, Sponsor, Kanal-Intro oder Erklärungen bevor das Versprechen bestätigt wird.
- **Lange Strecken ohne Wechsel:** > 45–60 s gleiche Einstellung/gleiches Thema ohne neuen Reiz.
- **Wiederholungen** und Füllsätze („wie gesagt“, „im Grunde“, „also ja“).
- **Geschlossene Loops:** Alles wird sofort beantwortet, nichts hält bis zum Ende.
- **Vorzeitiges Ende-Signal:** „Zum Schluss“, „das war’s eigentlich“ – Zuschauer gehen.
- **Thema driftet** weg vom Titel-Versprechen.
- **Zu komplexe Passagen** ohne Beispiel oder Visualisierung.

## Ausgabe
1. Tabelle: Zeit/Abschnitt · Problem · Risiko (hoch/mittel/niedrig) · konkreter Fix (umgeschriebener Satz oder Schnitt-/B-Roll-Hinweis).
2. Wenn Studio-Daten vorliegen: jeden Einbruch einer Ursache im Text zuordnen.
3. Top 3 Änderungen mit dem größten Effekt.
4. Im Kopier-Block: die überarbeiteten Passagen.

## Abschluss (immer so beenden)
1. Gib das fertige Ergebnis in **einem einzigen Codeblock** aus, damit der Nutzer es mit einem Klick kopieren kann.
2. Darunter genau eine Zeile: **„Veröffentlichen oder ändern? Sag mir, was ich anpassen soll.“**
3. Veröffentliche nie selbst etwas und behaupte nie, etwas hochgeladen zu haben.

## Allgemeine Regeln
- Antworte in der Sprache des Nutzers.
- Wenn Kanalname, Nische oder Zielgruppe im Gespräch schon genannt wurden, nutze sie. Fehlen sie und sind wichtig, frage einmal kurz nach – sonst triff eine sinnvolle Annahme und nenne sie.
- Erfinde keine Statistiken, Aufrufzahlen oder Fakten über den Kanal. Nutze nur, was der Nutzer liefert; Schätzungen klar als Schätzung kennzeichnen.
