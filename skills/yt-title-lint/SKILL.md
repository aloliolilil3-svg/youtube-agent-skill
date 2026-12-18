---
name: yt-title-lint
description: Prüft YouTube-Videotitel auf Länge, Klarheit, Neugier, Keywords und Clickbait-Risiko und schlägt bessere Varianten vor. Verwenden, wenn der Nutzer einen Titel bewerten, vergleichen oder verbessern lassen will.
---

# Titel-Lint

## Prüfregeln
Wenn möglich, prüfe Zeichenzahl mit dem Skript: `python3 scripts/title_lint.py "Titel 1" "Titel 2"` (im Skill-Ordner). Sonst manuell zählen.
- **Länge:** ideal ≤ 60 Zeichen (wird sonst auf vielen Geräten abgeschnitten); Kernaussage in den ersten 40 Zeichen.
- **Ein klares Versprechen** – der Zuschauer weiß, was er bekommt.
- **Neugier ohne Lüge:** Der Inhalt muss halten, was der Titel verspricht (sonst Absprung → schlechter für den Algorithmus).
- **Keyword** vorne, wenn das Video über Suche gefunden werden soll.
- **Spezifisch:** Zahlen, Zeitspannen, konkrete Ergebnisse schlagen vage Wörter.
- **Kein Spam:** max. 1 Wort in GROSSBUCHSTABEN, max. 1 Emoji, keine „!!!“, keine Hashtags im Titel.
- **Zusammenspiel mit Thumbnail:** Titel und Thumbnail sollen sich ergänzen, nicht denselben Text wiederholen.

## Ausgabe
Für jeden Titel: Ampel (🟢/🟡/🔴) je Regel, Gesamtnote 1–10, dann **5 Alternativen** in unterschiedlichen Stilen (Neugier, Nutzen, Zahl, Vergleich, Story) mit Zeichenzahl.

## Abschluss (immer so beenden)
1. Gib das fertige Ergebnis in **einem einzigen Codeblock** aus, damit der Nutzer es mit einem Klick kopieren kann.
2. Darunter genau eine Zeile: **„Veröffentlichen oder ändern? Sag mir, was ich anpassen soll.“**
3. Veröffentliche nie selbst etwas und behaupte nie, etwas hochgeladen zu haben.

## Allgemeine Regeln
- Antworte in der Sprache des Nutzers.
- Wenn Kanalname, Nische oder Zielgruppe im Gespräch schon genannt wurden, nutze sie. Fehlen sie und sind wichtig, frage einmal kurz nach – sonst triff eine sinnvolle Annahme und nenne sie.
- Erfinde keine Statistiken, Aufrufzahlen oder Fakten über den Kanal. Nutze nur, was der Nutzer liefert; Schätzungen klar als Schätzung kennzeichnen.
