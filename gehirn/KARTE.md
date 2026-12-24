# Gedankenkarte – vom Großen zum Kleinen

Die Mitte ist der Kanal. Jeder Ast wird nach außen kleiner; am Ende jedes Astes steht, **wo** das Wissen liegt.
Für jeden Arbeitsschritt gibt es viele **Varianten**: [varianten.md](varianten.md).
Dieselbe Karte zum Anfassen in Obsidian: `python3 studio/obsidian.py` (baut Ordner und Paket in `work/`).

```mermaid
mindmap
  root((Rryum))
    Ziel
      Kanal selbstständig führen
      Götter und besondere Fähigkeiten auf Englisch
      So gut wie Video 012
      Immer ein Plot-Twist
    Inhalte
      Ideen-Liste
      Geschichtentypen
      Hook-Formeln
      Aufbau
      Enden
      Serie Eckhausen
      Anime-Kämpfe geplant
      Spektakel-Momente
      Prompt-Vorlagen Klötzchen und Wissenschaft
      Sieben Kategorien des Besitzers
    Produktion
      Geschichte schreiben
      Stimme
      Drehbuch
      Animation
      Eigene Geräusche ohne Musik
      Schnitt und Untertitel
      Kontrolle
    Veröffentlichung
      Übergabe an den Besitzer
      Upload nach Google-Verbindung
      Titel Beschreibung Hashtags
    Lernen
      Zahlen aus YouTube Studio
      Varianten bewerten
      Gedankenkarte pflegen
    Betrieb
      Täglicher Lauf
      Sicherung
      Nutzungslimit
      Tests
    Besitzer
      Einfache Sprache
      Ein Schritt auf einmal
      Google später gemeinsam
```

## 1. Ziel
- **Kanal selbstständig führen** – so viel wie möglich ohne den Besitzer, selbst mitdenken und besser werden → [stand.md](stand.md), `CLAUDE.md`
- **Götter und besondere Fähigkeiten** – englische Klötzchen-Geschichten, eigene Figuren → [goetter-top5.md](goetter-top5.md)
- **So gut wie Video 012** – vom Besitzer „perfekt“ genannt, das ist der Maßstab → `studio/FORMAT.md` Regel 12
- **Immer ein echter Plot-Twist** mit fairem Hinweis am Anfang → `studio/FORMAT.md` Regel 13
- **Nichts kopieren**, ehrliche Angaben → [entscheidungen.md](entscheidungen.md)

## 2. Inhalte
- **Ideen**
  - Ideen-Liste, neue Richtung ab Idee 73 → `studio/ideen.md`
  - Rangliste der Götter-Geschichten → [goetter-top5.md](goetter-top5.md)
  - Mythen-Baukasten → [mythen-baukasten.md](mythen-baukasten.md)
  - Kräfte-Baukasten → [kraefte-baukasten.md](kraefte-baukasten.md)
  - Neue Ideen erfinden aus Geschichtentyp × Hook × Ende → [varianten.md](varianten.md) G, H, E
- **Geschichte**
  - Länge und Wortbudget → `studio/FORMAT.md` §2, Englisch `studio/ENGLISCH.md` §2
  - Beats mit Sekunden → `studio/FORMAT.md` §3
  - Hook-Formeln → `studio/FORMAT.md` §4, [varianten.md](varianten.md) H
  - Enden (Wendung, Loop, ehrlicher Teil 2) → `studio/FORMAT.md` §8, [varianten.md](varianten.md) E
- **Serie Eckhausen** – Stadt, Figuren, Running Gags → `studio/FORMAT.md` §9, [varianten.md](varianten.md) F
- **Serien und Figuren** – Steckbriefe mit genauem Aussehen, Regeln, Folgen, offene Fäden → `studio/serien/`,
  `python3 studio/serien.py liste` (Jack/Emma, Finn/Buddy, Max/Fern/Wolkenstier, Eckhausen)
- **Anime-Kämpfe** (geplant, mit Higgsfield; nur eigene Kämpfer) → [anime-kaempfe.md](anime-kaempfe.md),
  Kämpfer + Duelle `studio/anime/`, Werkzeug [higgsfield.md](higgsfield.md)
- **Referenzen** – alles, was der Besitzer geschickt hat, und was wir daraus gelernt haben → [referenzen.md](referenzen.md)
- **Trends** (was gerade viral geht, als eigene Ideen) → [trends.md](trends.md)
- **Sieben Kategorien + Tagespakete** (Aufgabenliste des Besitzers, 23.12.): Roblox-Geschichten, Körper-Theorien,
  Götter/Mythen, Kämpfe (eigene Kämpfer, Götter, Gaming-/Cartoon-Archetypen), Motivation, Cartoon-Edit-Alternativen,
  eigene Manga-Geschichten; Viral-Recherche (72 h), Masterprompts → [aufgaben-besitzer.md](aufgaben-besitzer.md),
  Abgleich und Lösungen → [aufgaben-abgleich.md](aufgaben-abgleich.md)
- **Prompt-Vorlagen** (vom Besitzer, 20.12.): Klötzchen-Geschichte aus einem Prompt (unsere Maschine) und
  Wissenschafts-Video „Was wäre, wenn …?“ (Higgsfield) – Claude macht solche Videos selbstständig und schreibt
  neue Prompts derselben Art → [prompt-vorlagen.md](prompt-vorlagen.md)
- **Spektakel** (mindestens ein großer Effekt-Moment pro Video: Weltraum, krasse Kräfte, Verwandlung …) →
  [varianten.md](varianten.md) S

## 3. Produktion (ein Video, Schritt für Schritt)
1. **Geschichte schreiben** → `studio/DAILY.md`, `studio/FORMAT.md`; Varianten G, H, A, E, F
2. **Stimme** – englische Gefühls-Stimme „Hörprobe 1“, danach Wortzeiten messen → `studio/ENGLISCH.md`, `studio/tts.py`, `studio/wortzeiten.py`
3. **Drehbuch** (ein Satz = ein Bild) → `studio/anim/DREHBUCH.md`, `studio/anim/KATALOG.md`; Varianten O, L, K
4. **Animation rendern** → `node studio/anim/render.cjs`
5. **Schnitt + Untertitel Wort für Wort** → `studio/make_video.py`, `studio/FORMAT.md` §6
   - **Ton**: eigene Geräusche, keine Musik (die legt der Besitzer in der YouTube-App darüber), nie fremde Töne →
     `studio/ton/`, [varianten.md](varianten.md) X
6. **Kontrolle** (Bilder ansehen, Zeiten, Ton) → `studio/DAILY.md`, `studio/FORMAT.md` §15
- Wenn ein Schritt scheitert → [varianten.md](varianten.md) N (Notfall-Varianten)

## 4. Veröffentlichung
- **Übergabe** – Video, Vorschaubild und Texte an den Besitzer, er lädt per YouTube-App hoch → `studio/uebergabe.py`
- **Upload** (nach Google-Verbindung) → `studio/upload.py`, `studio/GOOGLE-VERBINDEN.md`
- **Titel, Beschreibung, Hashtags** → `studio/FORMAT.md` §10, [varianten.md](varianten.md) T, B, #
- **„Für Kinder“** entscheidet nur der Besitzer → `studio/FORMAT.md` §13

## 5. Lernen
- **Zahlen** (Screenshots aus YouTube Studio, später automatisch) → `studio/FORMAT.md` §14, `studio/reports/`
- **Varianten bewerten** (gut / mittel / schwach, immer nur eine Sache ändern) → [varianten.md](varianten.md)
- **Erfahrungen** festhalten → [gelernt.md](gelernt.md); Entscheidungen → [entscheidungen.md](entscheidungen.md)

## 6. Betrieb
- **Täglicher Lauf** in der festen Sitzung „Rryum Tageslauf“ → `studio/DAILY.md`, [anleitungen.md](anleitungen.md)
- **Sicherung** nach jedem Schritt → `studio/sicherung.sh`, [anleitungen.md](anleitungen.md)
- **Nutzungslimit** → vorher sichern, danach mit dem gesicherten Stand weitermachen → [gelernt.md](gelernt.md)
- **Tests** vor jedem Commit nach main → [anleitungen.md](anleitungen.md)

## 7. Besitzer
- Einfache Sprache, keine Fachbegriffe, ein Schritt auf einmal, wenig Diskussion → [gelernt.md](gelernt.md)
- Google verbinden **gemeinsam**, wenn er „Ich bin zuhause“ schreibt → [anleitungen.md](anleitungen.md)
- Schlüssel nie im Chat, nie im Repository → `CLAUDE.md`
