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

## ★ Der neue dunkle Look (27.12. nachts, Pflicht für alle neuen Block-Filme)
- `held.py` (Figuren mit gemalter Kleidung, wehendem Stoff), `scharf.py` (scharfe Gesichter), `bestie.py` (Monster), `festung.py` (Mauern, Türme, Ketten, Käfige, Asche). Vorlage: `filme/kettenwelt.py` + `chain1.py` + `chain2.py` (Geschichte 544).
- `rechne_film(..., scharf=True)`: 1080×1920, 3 Proben, JPEG, keine Bewegungsunschärfe. Zwei Prozesse nach Orten getrennt (`--ort rk` und `--ort f`) = etwa 9 s je Bild, 4–5 Stunden je Teil.
- Schreie: `gebruell`, `gebruell_lang` (Schlag bei 1,0 s), `gebruell_kurz`, `monster_knurren`, `monster_lachen`, `monster_jaulen`. Für den größten Schrei eine Sprechpause einbauen (`pause_rein.py ORDNER NR=SEK`).
- Gesichtslicht `ges(D, wo, ziel, watt)` in jeder Einstellung, sonst saufen Gesichter ab. Riese und kleine Figur zugleich im Bild: `zwischen(kamera, a, b)`.
- Riesen sind viel höher als gedacht (Größe 3,4 = etwa 33 hoch): Kamera weit weg oder Blick steil nach oben. Für Szenen mit einem Menschen daneben den Riesen kleiner machen (`M.w.scale`).
- Kamera nie in die Menge stellen (Köpfe verdecken alles).

## Kino-Duell (duell.py, Muster: filme/risswelt.py, riss1.py, riss2.py – Film 560)
- Figuren sprechen selbst (studio/filmstimmen.py), Erzähler nur Regel und letzter Satz. Geräusche `klinge` (Schwertschlag) und `riss` genau auf `TREFFER` (`--schnitte` druckt die Zeiten).
- Kampf von der Seite: Kamera 11–13 weit weg, auf der Achse quer zu beiden. Nie hinter einer Figur, die näher als 6 steht. Der Schlagarm ist der von der Kamera entfernte, die Brust dreht sich zur Kamera.
- Redende Verletzte knien zur Kamera gedreht, nie mit dem Rücken. Gold höchstens Stärke 2,6 (sonst gelb-weiß), Sternlicht 330 W.
- Vor dem Rechnen: 0/0,1/0,3/0,6/0,9/1,2/1,6/2,0 s und ein Treffer in 6 Schritten ansehen; alte Probebilder vorher aus dem Ordner nehmen, `make_video.py` nie mit kurzer Zeitgrenze (abgeschnittener Ton).
- **Lehren aus 562 (Salzküste):** Eigene Welt immer NACH dem Import einer anderen Welt anmelden (`ORTE.clear()` und `mund.MUND.wer` erst danach). `nur()` blendet Kinder mit aus: im `reset` keine Waffe oder Laterne wieder einschalten, sonst schwebt sie allein im Bild. Verschwindet etwas mitten in der Szene, immer beide Fälle setzen (`zeig(M.w, t < z)`), weil die Feder-Rechnung die Szene auch zu späteren Zeiten aufruft. Lange Waffe im Stehen senkrecht tragen (`aufrecht`), sonst verdeckt sie Gesichter. Stoß waagrecht: Neigung = w − aR + rumpf ≈ 0. Bart: `vollbart()` in `filme/salzwelt.py`.
- **Spiegelbild einer Figur (Film 566):** Figur unter einen leeren Punkt mit Maßstab (-1, 1, 1) hängen (`gespiegelt(F)` in `filme/spiegelwelt.py`) – Narbe, Schwerthand und Haar sind dann echt seitenverkehrt, dieselbe Haltungsliste gibt einen genau spiegelgleichen Kampf (`paar`, `beide`). x und Drehung gelten gespiegelt.
- **Monstergesicht aus Platten** (`spiegelgesicht`): schräge Leuchtaugen + große Zahnreihe wirken stärker als eine Knochennase; Kopf bei tiefer Kamera leicht nach unten neigen (+0,26), Kiefer mit POSITIVEM Wert öffnen.
- Seitenkamera auf dem Regenplatz höchstens 14,6 weit weg (dahinter stehen Häuser → schwarzes Bild).

## Trockenlauf vor jedem Rechnen (seit 01.01.2027)
- `werkzeug/trocken.sh NR TEIL FILM` stellt jedes Bild eines Films, ohne zu rechnen (≈1–2 Minuten), und meldet den ersten Fehler je Einstellung. Immer laufen lassen, bevor ein Film in die Rechen-Schlange kommt. Meldet seit 01.01.2027 auch **KAMERA** (`kamerablick.py`): Die Kamera steckt in einer Wand, einem Haus oder ganz nah an einer Fläche, das Bild wäre schwarz oder einfarbig (Fund in 584, S16). Jede KAMERA-Zeile vor dem Rechnen reparieren oder mit einem Probebild entkräften.
- `spruenge.py FILM.mp4` – findet Mischbilder: Wechselt die Kamera mitten in einer Einstellung hart, darf `sechzig.py` dort nicht mischen (erkennt es seit 01.01.2027 selbst, Meldung „SPRUNG“).
- Grund: `q ** 1.6` mit `q = t / d` – im ersten Bild einer Einstellung kann `t` minimal negativ sein. Python macht daraus eine komplexe Zahl, Blender meldet „MemoryError: couldn't create BPy_rna object“. Immer `max(0.0, …)` oder `klemm(…)` nehmen.
- `werkzeug/film4.sh` startet einen abgestürzten Rechen-Prozess selbst neu; `werkzeug/neustart.sh` setzt die Schlange nach der Zeitgrenze sauber fort.

**Gelernt (568-2):** Glatzköpfe nie von hinten zeigen. Die offene Weste sieht hinten aus wie vorn, dadurch wirkt die Figur gesichtslos. Zuschauer im Vordergrund brauchen Haare oder einen Hut.
