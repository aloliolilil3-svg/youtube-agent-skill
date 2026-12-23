# YouTube Agent Skill 🎬

12 Skills, mit denen Claude dir hilft, einen YouTube-Kanal zu betreiben – von der Idee bis zum fertigen Upload-Text.
**Die Skills brauchen keinen API-Key und veröffentlichen nichts:** Jeder YouTube-Skill (`yt-…`) endet mit einem Kopier-Block und der Frage „Veröffentlichen oder ändern?“.

> **Autopilot im Ordner [`studio/`](studio/README.md):** Er macht jeden Tag automatisch ein animiertes
> Story-Short für den Kanal „Rryum“ – eine eigene englische Klötzchen-Geschichte über Götter und
> besondere Fähigkeiten mit gefühlvoller Erzählstimme, Animation und Untertiteln Wort für Wort, alles in der Cloud
> (Geschichte → Stimme → Drehbuch → Animation → Schnitt → Kontrolle).
> **Ohne Schlüssel:** Das fertige Video kommt in die Claude-App, du lädst es mit der YouTube-App hoch.
> **Freiwillig:** Google verbinden ([studio/GOOGLE-VERBINDEN.md](studio/GOOGLE-VERBINDEN.md)) – dann lädt
> er selbst hoch und liest die Zahlen des Kanals. Einrichtung: [studio/SETUP.md](studio/SETUP.md) ·
> Tagesablauf: [studio/DAILY.md](studio/DAILY.md) · Arbeitsgehirn: [gehirn/](gehirn/README.md).
>
> **Studio-Szenen (optional):** Statt der Animation kann ein Video eine eigene Szene aus Roblox Studio
> zeigen. Claude Desktop baut sie mit dem Skill `roblox-szenen`, du nimmst sie nur auf und lädst sie
> hoch – Anleitung: [studio/szenen/ANLEITUNG.md](studio/szenen/ANLEITUNG.md).

| Skill | Was er macht |
|---|---|
| `yt-video-ideas` | Video-Ideen & Content-Strategie für deine Nische |
| `yt-script` | Komplettes Video-Skript mit Hook, Struktur, Call-to-Action |
| `yt-hook-score` | Bewertet die ersten 30 Sekunden (0–100) und verbessert sie |
| `yt-title-lint` | Prüft Titel auf Länge, Klarheit, Neugier – mit Alternativen |
| `yt-thumbnail-lint` | Prüft Thumbnail-Konzept/-Bild auf Lesbarkeit & Klickstärke |
| `yt-retention-check` | Findet Stellen im Skript, an denen Zuschauer abspringen |
| `yt-shorts-cutter` | Schneidet aus einem langen Video/Transkript Shorts-Clips heraus |
| `yt-seo-pack` | Beschreibung, Tags, Hashtags, Keywords |
| `yt-chapters` | Kapitel-Zeitstempel aus Transkript, YouTube-konform |
| `yt-channel-audit` | Komplett-Check deines Kanals mit Maßnahmenplan |
| `yt-repurpose` | Macht aus einem Video Community-Post, Shorts-Texte, Social Posts |
| `roblox-szenen` | Baut in Roblox Studio (über Claude Desktop) die Szene zu einer Autopilot-Geschichte und erklärt Aufnahme & Upload |

---

## Installation

### A) Claude.ai / Claude App (am einfachsten)
1. Öffne **claude.ai → Einstellungen → Fähigkeiten (Capabilities) → Skills**.
2. Klicke **„Skill hochladen“** und wähle eine ZIP-Datei aus dem Ordner `dist/` (z. B. `yt-script.zip`).
3. Wiederhole das für jeden Skill, den du willst.

### B) Claude Code (Terminal)
```bash
git clone https://github.com/aloliolilil3-svg/youtube-agent-skill
mkdir -p ~/.claude/skills
cp -r youtube-agent-skill/skills/* ~/.claude/skills/
```

### C) Claude Code als Plugin
```
/plugin marketplace add aloliolilil3-svg/youtube-agent-skill
/plugin install youtube-agent-skill@youtube-agent-skill
```

## Benutzung
Schreib Claude einfach normal, z. B.:
- „Gib mir 10 Videoideen für meinen Kanal über Fitness für Anfänger“
- „Schreib mir ein Skript für ein 8-Minuten-Video über …“
- „Bewerte diesen Titel: …“
- „Mach mir Kapitel aus diesem Transkript: …“
- „Mach ein Audit von meinem Kanal: Name, Nische, letzte 10 Titel + Aufrufe …“

Tipp: Sag Claude einmal am Anfang deinen **Kanalnamen, deine Nische und deine Zielgruppe** – alle Skills nutzen das.

## Lizenz
MIT
