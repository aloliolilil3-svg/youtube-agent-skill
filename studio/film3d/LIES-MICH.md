# film3d – Block-Filme in Film-Grafik (Blender, kostenlos)

Python-Umgebung: `python3 -m venv v; v/bin/pip install bpy pillow numpy` (ungefähr 1 GB). Alles rechnet auf dem Prozessor.

- `kern.py` Stoffe, Formen, Licht, Himmel, Kamera · `gesicht.py` gemalte Gesichter · `figur.py` Figuren mit Gelenken · `natur.py` Rasen, Bäume, Büsche · `bauten.py` Häuser, Pflaster, Türen, Laternen · `sachen.py` Brief, Torte, Tisch, Ziege, Bett, Zimmer, Lampe
- `bahn.py` Bahnhof im Schnee, Dampflok mit Wagen, Tannen, Uhr, Lichterkette, Schneefall (`zieh(T - Einstellungs-Anfang)`, nie umspringen lassen, sonst Streifen), Feuerwerk, `Flausch` (Fell-Wesen), `Robo`, `Kaefig` (Film 508 `filme/zug.py`)
- `spiel.py` Schauspiel: `steh`, `lauf`, `hocke`, `fahrt` (Kamera), `augen` (Blick durch die Augen), `plopp`, `nur` (was ist zu sehen)
- `film.py` Ablauf: `Einst` je Einstellung, `Zeit('S03~duck')` = Wortzeit, rechnet nur fehlende Bilder (kann jederzeit weitermachen); Untertitel und Farbe
- `ton.py` + `filme/NAME_ton.py` Geräusche-Liste · Vorlage: `filme/letter.py` (Geschichte 500)

Ablauf: Geschichte → Stimme und Wortzeiten → `filme/NAME.py` → Vorschau `vor.sh ZIEL --mitte .5 --br 360` → kleine Bewegungsprobe `--schritt 4 --br 216 --proben 3` (4 Minuten) → `film.sh NR NAME` (720×1280, 5 Proben, etwa 5–6 s je Bild, 2–3 Stunden je Film) → `schnitt.sh NR TEIL NAME TONPLAN`.

Gelernt:
- Zwei Figuren nebeneinander brauchen Kamera-Abstand 9–11 bei Öffnung 46–50 (Hochformat ist schmal).
- Über die Schulter geht nicht (Kopf verdeckt alles): Blick durch die Augen mit `augen(F)` nehmen.
- Jeder Brief braucht ein eigenes Bild (Stoffe werden nach Namen gemerkt).
- Kamera im Zimmer unter der Decke lassen (sonst schwarzes Bild).
- Innen und nachts kräftig aufhellen; Gesichter müssen immer lesbar sein.
- 5 Lichtproben sehen aus wie 8 und sparen ein Drittel Zeit.

## Neu seit 27.12. abends
- `tinte.py`: Bausteine für Tinte und Bücher (Tintenmann mit Blatt-Gesicht, Feder, Buch mit Maul, Häuserstraße, Flur). `L(en, de)` wählt Texte im Bild (Umgebung `SPR=de`).
- `filme/inkwelt.py` + `inkman1.py`, `inkman2.py`: Film 510 in zwei Teilen.
- `film.py`: Umgebung `TIEF="39.1-44.0"` setzt die Untertitel in diesen Zeiten tiefer, wenn Text im Bild steht.
- Fertige Dateien nie anfassen, solange noch geschnitten wird: erst unter anderem Namen fertig schreiben, dann umbenennen.
