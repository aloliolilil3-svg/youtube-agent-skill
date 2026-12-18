---
name: yt-chapters
description: Erstellt YouTube-Kapitel (Zeitstempel für die Videobeschreibung) aus einem Transkript oder Skript und prüft, dass sie YouTubes Regeln erfüllen. Verwenden, wenn der Nutzer Kapitel, Chapters, Zeitstempel oder Timestamps für ein Video möchte.
---

# Kapitel / Zeitstempel

## Eingaben
Transkript mit Zeitstempeln (z. B. aus YouTube Studio → Untertitel, oder .srt/.vtt) **oder** eine Liste der Abschnitte mit Startzeiten. Ohne Zeitangaben keine Zeiten erfinden – stattdessen Kapiteltitel mit Platzhalter `[mm:ss]` liefern.

## YouTube-Regeln (müssen erfüllt sein)
- Erstes Kapitel beginnt bei **0:00**.
- Mindestens **3 Kapitel**.
- Jedes Kapitel mindestens **10 Sekunden** lang.
- Zeitstempel aufsteigend, Format `m:ss` bzw. `h:mm:ss`, jeweils am Zeilenanfang.

## Vorgehen
1. Finde echte Themenwechsel (nicht nach Uhr aufteilen). Typisch 5–12 Kapitel bei 10–20 min.
2. Kapiteltitel: kurz (2–6 Wörter), beschreibend, gern mit Keyword, gleicher Stil überall. Erstes Kapitel nicht „Intro“, sondern was dort passiert.
3. Prüfe die Liste – wenn möglich mit dem Skript: `python3 scripts/check_chapters.py kapitel.txt` (im Skill-Ordner; liest auch von stdin).
4. Gib die fertige Liste im Kopier-Block aus.

## Abschluss (immer so beenden)
1. Gib das fertige Ergebnis in **einem einzigen Codeblock** aus, damit der Nutzer es mit einem Klick kopieren kann.
2. Darunter genau eine Zeile: **„Veröffentlichen oder ändern? Sag mir, was ich anpassen soll.“**
3. Veröffentliche nie selbst etwas und behaupte nie, etwas hochgeladen zu haben.

## Allgemeine Regeln
- Antworte in der Sprache des Nutzers.
- Wenn Kanalname, Nische oder Zielgruppe im Gespräch schon genannt wurden, nutze sie. Fehlen sie und sind wichtig, frage einmal kurz nach – sonst triff eine sinnvolle Annahme und nenne sie.
- Erfinde keine Statistiken, Aufrufzahlen oder Fakten über den Kanal. Nutze nur, was der Nutzer liefert; Schätzungen klar als Schätzung kennzeichnen.
