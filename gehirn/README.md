# Arbeitsgehirn – Rryum

Hier steht alles, was eine neue Claude-Sitzung wissen muss, um **sofort weiterzuarbeiten** – ohne etwas
neu herauszufinden oder doppelt zu machen. Es wird nach jedem erfolgreichen Schritt aktualisiert.

> Das Repository ist **öffentlich**: hier stehen nie Schlüssel, Passwörter, Tokens oder private Daten
> (keine E-Mail-Adressen, keine Namen außer dem Kanalnamen „Rryum“).

**Beim Start jeder Sitzung:** zuerst `gehirn/stand.md` lesen, dann über die Gedankenkarte `gehirn/KARTE.md`
(vom Großen zum Kleinen) genau den Ast öffnen, den die Aufgabe braucht.

| Datei | Inhalt | Wird … |
|---|---|---|
| [KARTE.md](KARTE.md) | **Gedankenkarte** vom Großen zum Kleinen – wo welches Wissen liegt | gepflegt |
| [varianten.md](varianten.md) | **Viele Varianten für jeden Schritt** (Typ, Hook, Aufbau, Ende, Figur, Ort, Licht, Kamera …) und Notfall-Varianten | ergänzt und bewertet |
| [anime-kaempfe.md](anime-kaempfe.md) | Geplantes Format „Anime-Kämpfe“: Analyse der Beispiele, eigene Kämpfer, Duelle, offene Fragen (Higgsfield) | gepflegt |
| [higgsfield.md](higgsfield.md) | KI-Video-Werkzeug Higgsfield: Funktionen, Kosten, Rechte, Anbindung (für die Anime-Kämpfe) | gepflegt |
| [trends.md](trends.md) | Was gerade viral geht und wie wir es mit eigenen Ideen nutzen | regelmäßig neu |
| [referenzen.md](referenzen.md) | Was der Besitzer geschickt hat (Videos, Prompts, Bilder) und was wir daraus übernehmen | bei jeder neuen Datei ergänzt |
| [stand.md](stand.md) | Wo wir gerade stehen, was als Nächstes kommt, was offen ist | nach jedem Schritt neu geschrieben |
| [entscheidungen.md](entscheidungen.md) | Was entschieden wurde und warum (mit Datum) | ergänzt |
| [gelernt.md](gelernt.md) | Erfahrungen, Fallen und ihre Lösungen | ergänzt |
| [anleitungen.md](anleitungen.md) | Kurzanleitungen für wiederkehrende Aufgaben | gepflegt |
| [verlauf.md](verlauf.md) | Was wann gemacht wurde (Videos, Läufe, Zahlen) | ergänzt |

**In Obsidian ansehen** (Wunsch des Besitzers): `python3 studio/obsidian.py` baut aus diesen Dateien einen Obsidian-Ordner
mit Gedankenkarte, Videos, Serien und Figuren (`work/Rryum-Gehirn.zip`). Das Original bleibt hier; die Obsidian-Fassung
ist eine Kopie zum Anschauen und kommt jeden Freitag neu (DAILY.md 1.3).

**Werkzeug** (trägt mit Datum ein und weist alles zurück, was wie ein Schlüssel aussieht):

```bash
python3 studio/gehirn.py entscheidung "Text"   # → entscheidungen.md
python3 studio/gehirn.py gelernt "Text"        # → gelernt.md
python3 studio/gehirn.py verlauf "Text"        # → verlauf.md
python3 studio/gehirn.py suchen WORT           # alles im Gehirn durchsuchen
python3 studio/gehirn.py zeigen [datei]        # stand.md (oder eine andere Datei) anzeigen
python3 studio/gehirn.py varianten G2 H-B E1   # letzte Varianten zeigen und neue Wahl prüfen
```

Weitere Wissensquellen im Repository: `studio/FORMAT.md` (Regelbuch für gute Videos),
`studio/ideen.md` (Ideen-Liste), `studio/DAILY.md` (täglicher Ablauf), `CLAUDE.md` (feste Regeln).
