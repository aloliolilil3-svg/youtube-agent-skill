#!/usr/bin/env python3
"""Eigene Hintergrundmusik für Rryum – komplett hier im Code erzeugt: Noten, Instrumente, Hall, Lautheit.

Benutzung (im Hauptordner des Repositorys):
  python3 studio/ton/musik.py --liste                       die 7 Stimmungen
  python3 studio/ton/musik.py --stimmung froehlich --dauer 45.2 --seed 008-moebel-haustier --out work/008-musik.wav
  python3 studio/ton/musik.py --stimmung weltraum --dauer 30 --seed test --bild work/musik.png
      --bild: Spektrogramm + Notenbild (Klavierrolle) + Lautheit zum Prüfen; geht auch zusammen mit --out.
      --seed: beliebiger Text (Standard „rryum“), am besten die Geschichte, z. B. 008-moebel-haustier.

Im Programm (Ordner studio/ton in sys.path):
  import musik
  ton = musik.erzeuge_musik("froehlich", 45.2, "008-moebel-haustier")  # numpy (n, 2) float32, 48000 Hz
  musik.schreibe_wav("work/008-musik.wav", ton)                       # 16 Bit, Stereo, 48000 Hz
  musik.noten(...)  → Liste von Note(zeit, ton, laenge, instrument, staerke, rolle, pan, hall)
                      (zeit/laenge in Sekunden, ton = MIDI-Nummer, 60 = c'; Schlagzeug: GM-Nummer, z. B. 36 = Kick)
  musik.plan(...)   → Tempo, Tonart, Takte (Teil, Akkorde, Ausbau-Stufe), Melodie im Raster und alle Noten
  musik.bekanntes_lied([67, 69, 67, 65, 64, 65, 67])  → "London Bridge" (Tonfolge klingt wie ein bekanntes Lied)

Eigener Ton (Regel 6, gehirn/varianten.md, Bereich X): Hier wird nichts geladen, nichts gesampelt und keine fremde
Datei benutzt. Die Melodien erfindet der Code aus dem Seed – ein kurzes Motiv (1–2 Takte), variiert wiederholt,
Phrasen von 4 Takten, Perioden von 8 Takten, Schlusswendung am Phrasenende; auf Zählzeit 1 und 3 Akkordtöne, meist
Schritte, nie dreimal derselbe Ton hintereinander. Keine bekannten Lieder, auch keine alten Volks- oder
Weihnachtslieder: Zur Sicherheit wird jede Melodie mit den Anfängen von gut 20 sehr bekannten Liedern verglichen
(BEKANNTE_LIEDER – nur die Tonschritte, in jeder Tonart); passen 6 bzw. 7 Töne am Stück, erfindet der Code die
Melodie neu (fest pro Seed). Dazu ein paar bekannte Figuren, die nur als Ganzes zählen (BEKANNTE_FIGUREN, z. B. der
Anfang von Griegs „Morgenstimmung“). Die Instrumente sind Rechenformeln: Zupfen (Karplus-Strong), Fläche (verstimmte,
weiche Wellen), Glocke/Celesta (FM), Bass, Marimba, leises Schlagzeug aus gefiltertem Rauschen; der Hall ist
ebenfalls berechnet. Gleiche Stimmung + Dauer + Seed = genau dieselbe Musik. Der Seed wird mit SHA-256 zur Zahl
(nie Pythons hash()).

Für die Erzählstimme gemacht: weiche Klänge, Melodie in der Mittellage, der Sprachbereich 1–4 kHz wird leicht
abgesenkt, mäßige Stereobreite, leiser Anfang (Vorspiel meist 2 Takte; je nach Dauer 1, bei schnellem Tempo auch 3
Takte, nie länger als 6,5 s außer 2 langsamen Takten), danach wird es nach und nach etwas voller. Die Datei hat
etwa -20 LUFS (integriert, gemessen wie ffmpeg ebur128), Spitzen höchstens
-3 dBFS (auch zwischen den Abtastwerten). Sie ist genau `dauer` Sekunden lang (0,1 bis 300 s): Tempo (im Bereich
der Stimmung) und Taktzahl passen sich der Dauer an, damit die Musik mit dem Schlussakkord endet; der klingt aus
und wird in den letzten 1,5 s ausgeblendet. Unter etwa 6 s gibt es nur eine Kurzform (1–2 Takte + Schlussakkord).

Exit-Codes: 0 = fertig, 1 = Datei nicht schreibbar, 2 = Eingabe falsch.
"""
from __future__ import annotations

import argparse
import hashlib
import math
import random
import sys
import time
import wave
from dataclasses import dataclass
from pathlib import Path
from typing import NamedTuple

import numpy as np

RATE = 48000                 # Abtastrate (Hz)
ZIEL_LUFS = -20.0            # Lautheit der fertigen Musik (integriert)
SPITZE_DB = -3.4             # Grenze für Spitzen inkl. Zwischenwerte (Reserve zu -3 dBFS)
AUSBLENDEN = 1.5             # Sekunden Ausblende am Ende
MIN_AUSKLANG = 1.6           # so lange klingt der Schlussakkord mindestens
LANGES_VORSPIEL = 6.5        # Sekunden: ein längeres Vorspiel (3 Takte) wird möglichst vermieden
MIN_DAUER, MAX_DAUER = 0.1, 300.0  # Sekunden (ein Short hat höchstens 180 s)
STANDARD_SEED = "rryum"
NOTENNAMEN = ("C", "Cis", "D", "Es", "E", "F", "Fis", "G", "As", "A", "B", "H")
MODI = {  # Tonleitern (Halbtöne über dem Grundton)
    "dur": (0, 2, 4, 5, 7, 9, 11),
    "moll": (0, 2, 3, 5, 7, 8, 10),      # natürliches Moll (ohne Leitton)
    "dorisch": (0, 2, 3, 5, 7, 9, 10),
    "lydisch": (0, 2, 4, 6, 7, 9, 11),
}
STUFEN = {"i": 0, "ii": 1, "iii": 2, "iv": 3, "v": 4, "vi": 5, "vii": 6}
TROMMELN = {"kick": 36, "schnips": 37, "klatsch": 39, "tom": 45, "shaker": 70, "tick": 76, "schellen": 83}
SCHLAG_STAERKE = {"X": 1.0, "x": 0.78, "o": 0.5}
MELODIE_PEGEL = {"glocke": 0.62, "glas": 0.62}  # Glocken klingen lange nach und wirken sonst zu laut

# Nur zum VERMEIDEN: Anfänge sehr bekannter Lieder (Töne in C-Dur bzw. a-Moll; ' = Oktave höher, , = tiefer).
# Verglichen werden nur die Tonschritte (Halbtöne), also in jeder Tonart und ohne Rhythmus. Enthält eine erfundene
# Melodie die ersten 6 Töne eines Lieds oder 7 Töne am Stück aus einem dieser Anfänge, erfindet der Code sie neu.
BEKANNTE_LIEDER = {
    "Ode an die Freude": "E E F G G F E D C C D E",
    "Bruder Jakob": "C D E C C D E C E F G",
    "Alle meine Entchen": "C D E F G G A A",
    "Hänschen klein": "G E E F D D C D E F G G",
    "Morgen kommt der Weihnachtsmann": "C C G G A A G F F E E",
    "Zum Geburtstag viel Glück": "G G A G C' H G G A G D' C'",
    "Stille Nacht": "G A G E G A G E D' D' H",
    "Jingle Bells": "E E E E E E E G C D E",
    "O Tannenbaum": "G, C C C D E E E",
    "Mary Had a Little Lamb": "E D C D E E E",
    "London Bridge": "G A G F E F G",
    "Guten Abend, gut' Nacht": "E E G E E G E G C' H A A G",
    "Korobeiniki": "E' H C' D' C' H A A C' E' D' C' H",
    "In der Halle des Bergkönigs": "A H C D E C E",
    "We Wish You a Merry Christmas": "G, C C D C H, A, A,",
    "Joy to the World": "C' H A G F E D C",
    "Deck the Halls": "G F E D C D E C",
    "Rudolph": "G A G E C' A G",
    "Yankee Doodle": "C C D E C E D",
    "Eine kleine Nachtmusik": "G D G D G D G H D'",
    "Frosty": "G E F G C' H C' D'",
}
# Bekannte Figuren, die nur als Ganzes gesperrt sind (SPERR_FENSTER Töne): ihr Anfang allein ist zu allgemein
# (Grieg: „G E D C“ und zurück kommt in Pentatonik-Melodien oft vor – erst mit dem G am Ende klingt es nach ihm)
BEKANNTE_FIGUREN = {
    "Morgenstimmung": "G E D C D E G",
}
SPERR_ANFANG, SPERR_FENSTER = 6, 7  # Töne: Liedanfang bzw. beliebiges Stück daraus

# ------------------------------------------------------------------------------------------------ Stimmungen
# Akkordfolgen: ein Takt pro Wort, zwei Akkorde in einem Takt mit „/“ (z. B. „IV/V“ = IV auf 1, V auf 3).
# perioden/teil_b: (Vordersatz mit Halbschluss, Nachsatz mit Ganzschluss) – Teil A bzw. Teil B.
# Rhythmus-Zellen: ein halber Takt in Sechzehnteln, x = Ton, . = weiter klingen.
# Begleit-Spuren: muster {Ausbau-Stufe: Muster} – ab dieser Stufe gilt das Muster (Stufe 0 = Vorspiel).
#   bass: R Grundton, F Quinte, O Oktave · akkord/schlag: x Anschlag (X betont, o leise) · arpeggio: Ziffer = Akkordton
STIMMUNGEN = {
    "froehlich": dict(
        text="fröhlich und hüpfend: Marimba-Melodie, gezupfte Nachschläge, leises Klatschen (Dur)",
        tempo=(108, 126), modus="dur", grundtoene=(0, 2, 5, 7), bereich=(62, 81), hell=0.5,
        perioden=(("I vi IV V", "I vi IV/V I"), ("I IV I V", "I IV V I"),
                  ("I vi ii V", "I vi ii/V I"), ("I iii IV V", "I iii IV/V I")),
        teil_b=(("IV I IV V", "IV I ii/V I"), ("vi IV I V", "vi IV ii/V I"), ("IV V vi V", "IV V IV/V I")),
        intro=("I V", "IV V", "I I"), zwischen=("IV V", "ii V"),
        zellen={"x.x.x...": 3, "x...x.x.": 3, "x.x.x.x.": 2, "x.....x.": 2, "x...x...": 2, "x.xxx...": 1},
        lange_zellen={"x.......": 2, "x...x...": 2, "x.....x.": 1},
        form={"satz": 3, "periode": 2}, konturen={"bogen": 3, "auf": 2, "welle": 2, "tal": 1, "ab": 1},
        schritte=(0.08, 0.62, 0.20, 0.06, 0.04), kadenz={8: 2, 12: 2, 16: 1}, auftakt=0.6, swing=0.5,
        melodie={"holz": 1}, doppel=("zupf", 0.4, 3), glanz="glocke", hall=(1.1, 0.22), bogen=0.12,
        spuren=(
            dict(art="bass", instrument="bass", laut=0.44,
                 muster={0: "R.......R.......", 1: "R.......F.......", 2: "R.....R.F.....F."}),
            dict(art="akkord", instrument="zupf", laut=0.3, pan=0.28, hall=0.3, lage=(55, 72), stimmen=3, laenge=2,
                 muster={0: "x.......x.......", 1: "..x...x...x...x."}),
            dict(art="flaeche", instrument="flaeche", laut=0.2, lage=(48, 67), stimmen=3, hall=0.45,
                 muster={2: "x"}),
            dict(art="arpeggio", instrument="glas", laut=0.16, pan=-0.3, hall=0.5, lage=(72, 88),
                 muster={3: "....2.......1..."}),
            dict(art="schlag", instrument="kick", laut=0.51, muster={1: "x.......x.......", 2: "x.......x.....x."}),
            dict(art="schlag", instrument="klatsch", laut=0.32, pan=-0.12, hall=0.3, muster={2: "....x.......x..."}),
            dict(art="schlag", instrument="shaker", laut=0.3, pan=0.3, hall=0.15,
                 muster={1: "..o...o...o...o.", 3: "o.x.o.x.o.x.o.x."}),
        ),
    ),
    "gemuetlich": dict(
        text="gemütlich und warm: weiche Marimba oder Celesta, gezupfte Begleitung, Fläche, leiser Shaker "
             "(leicht swingend)",
        tempo=(84, 98), modus="dur", grundtoene=(0, 5, 7, 2), bereich=(60, 79), hell=0.3,
        perioden=(("I vi ii V", "I vi ii/V I"), ("I IV I V", "I IV ii/V I"), ("I iii IV V", "I iii ii/V I"),
                  ("I IV vi V", "I IV V I")),
        teil_b=(("IV I ii V", "IV I IV/V I"), ("vi iii IV V", "vi iii ii/V I"), ("ii V I vi", "ii V IV/V I")),
        intro=("I IV", "I V", "I I"), zwischen=("IV V", "ii V"),
        zellen={"x...x...": 3, "x.....x.": 3, "x.x.x...": 2, "x...x.x.": 2, "x.......": 1},
        lange_zellen={"x.......": 3, "x...x...": 1},
        form={"satz": 2, "periode": 3}, konturen={"bogen": 3, "tal": 2, "ab": 2, "welle": 1, "auf": 1},
        schritte=(0.06, 0.64, 0.20, 0.06, 0.04), kadenz={12: 2, 16: 2, 8: 1}, auftakt=0.4, swing=0.58,
        melodie={"holz": 2, "glocke": 1}, doppel=None, glanz="glocke", hall=(1.4, 0.26), bogen=0.1,
        spuren=(
            dict(art="bass", instrument="bass", laut=0.41, muster={0: "R.......F.......", 2: "R.......F...R..."}),
            dict(art="arpeggio", instrument="zupf", laut=0.3, pan=0.25, hall=0.35, lage=(52, 74),
                 muster={0: "0...1...2...1...", 1: "0.1.2.1.3.1.2.1."}),
            dict(art="flaeche", instrument="flaeche", laut=0.2, lage=(48, 67), stimmen=3, hall=0.5,
                 muster={1: "x"}),
            dict(art="schlag", instrument="shaker", laut=0.45, pan=0.3, hall=0.15, muster={1: "x.o.x.o.x.o.x.o."}),
            dict(art="schlag", instrument="schnips", laut=0.45, pan=-0.2, hall=0.3, muster={2: "....x.......x..."}),
            dict(art="schlag", instrument="kick", laut=0.38, muster={2: "x.......x......."}),
        ),
    ),
    "spannend": dict(
        text="spannend: pulsierender Bass, dunkle Fläche, leises Ticken, baut sich langsam auf (Moll)",
        tempo=(100, 116), modus="moll", grundtoene=(2, 4, 9, 0), bereich=(60, 79), hell=0.55,
        perioden=(("i VI III VII", "i VI VII i"), ("i iv VI VII", "i iv VI/VII i"),
                  ("i VII VI VII", "i VII VI/VII i"), ("i VI iv v", "i VI iv/v i")),
        teil_b=(("VI VII VI VII", "VI VII iv/VII i"), ("iv i VI VII", "iv i VI/VII i"),
                ("VI III iv VII", "VI III iv/VII i")),
        intro=("i i", "i VI"), zwischen=("VI VII", "iv VII"),
        zellen={"x.x.x.x.": 3, "x..x..x.": 3, "x.x.x...": 2, "xxx.x...": 1, "x...x.x.": 1},
        lange_zellen={"x...x...": 2, "x.......": 1, "x.x.x...": 1},
        form={"satz": 3, "periode": 1}, konturen={"auf": 3, "welle": 2, "bogen": 2, "tal": 1, "ab": 1},
        schritte=(0.2, 0.52, 0.18, 0.06, 0.04), kadenz={8: 2, 12: 1, 16: 1}, auftakt=0.3, swing=0.5,
        melodie={"zupf": 2, "holz": 1}, doppel=("glas", 0.22, 3), glanz="glocke", hall=(1.3, 0.24), bogen=0.25,
        spuren=(
            dict(art="bass", instrument="bass", laut=0.3, laenge=1.6,
                 muster={0: "R.R.R.R.R.R.R.R.", 2: "R.R.O.R.R.R.O.R."}),
            dict(art="flaeche", instrument="flaeche", laut=0.26, lage=(50, 69), stimmen=3, hall=0.5,
                 muster={0: "x"}),
            dict(art="akkord", instrument="zupf", laut=0.15, pan=0.3, hall=0.3, lage=(57, 74), stimmen=2, laenge=1,
                 muster={2: "x.x.x.x.x.x.x.x."}),
            dict(art="schlag", instrument="tick", laut=0.24, pan=-0.25, hall=0.25, muster={1: "..x...x...x...x."}),
            dict(art="schlag", instrument="kick", laut=0.47,
                 muster={1: "x.......x.......", 2: "x...x...x...x...", 3: "x...x...x...x.x."}),
            dict(art="schlag", instrument="shaker", laut=0.3, pan=0.3, hall=0.15,
                 muster={2: "o.o.o.o.o.o.o.o.", 3: "xoooxoooxoooxooo"}),
        ),
    ),
    "geheimnisvoll": dict(
        text="geheimnisvoll: Celesta-Töne, dunkle Fläche, tiefe Harfe, leises Uhr-Ticken (dorisch)",
        tempo=(72, 84), modus="dorisch", grundtoene=(2, 4, 9, 7), bereich=(60, 79), hell=0.35,
        perioden=(("i IV i VII", "i IV VII i"), ("i III IV VII", "i III IV/VII i"),
                  ("i ii III IV", "i ii IV/VII i"), ("i VII IV VII", "i VII IV i")),
        teil_b=(("III IV i VII", "III IV VII i"), ("IV i ii VII", "IV i IV/VII i"), ("VII IV i IV", "VII IV VII i")),
        intro=("i i", "i IV"), zwischen=("IV VII", "VII IV"),
        zellen={"x.......": 3, "x...x...": 3, "x.....x.": 2, "x.x.x...": 1},
        lange_zellen={"x.......": 3, "x...x...": 1},
        form={"periode": 3, "satz": 1}, konturen={"tal": 2, "welle": 2, "bogen": 2, "ab": 2, "auf": 1},
        schritte=(0.06, 0.52, 0.26, 0.10, 0.06), kadenz={16: 3, 12: 1}, auftakt=0.25, swing=0.5,
        melodie={"glocke": 2, "holz": 1}, doppel=None, glanz="glas", hall=(1.9, 0.32), bogen=0.12,
        spuren=(
            dict(art="flaeche", instrument="flaeche", laut=0.3, lage=(50, 69), stimmen=3, hall=0.55, angriff=0.7,
                 muster={0: "x"}),
            dict(art="arpeggio", instrument="zupf", laut=0.26, pan=0.22, hall=0.45, lage=(45, 64),
                 muster={1: "0...1...2...1..."}),
            dict(art="bass", instrument="bass", laut=0.33, muster={0: "R...............", 2: "R.......R......."}),
            dict(art="schlag", instrument="tick", laut=0.4, pan=-0.3, hall=0.3, muster={1: "x...x...x...x..."}),
            dict(art="schlag", instrument="kick", laut=0.4, muster={2: "x..............."}),
            dict(art="arpeggio", instrument="glas", laut=0.12, pan=0.35, hall=0.6, lage=(72, 91),
                 muster={3: "......2.......1."}),
        ),
    ),
    "weltraum": dict(
        text="Weltraum: langsame Flächen, schimmernde Glas-Arpeggios, weiche Glockenmelodie (lydisch)",
        tempo=(64, 76), modus="lydisch", grundtoene=(0, 2, 5, 7), bereich=(60, 81), hell=0.4,
        perioden=(("I II vi V", "I II V I"), ("I II I V", "I II V I"), ("I iii II V", "I iii II/V I"),
                  ("I vi II V", "I vi II/V I")),
        teil_b=(("vi II I V", "vi II V I"), ("II I vi V", "II I II/V I"), ("vi vii II V", "vi vii II/V I")),
        intro=("I II", "I I"), zwischen=("II V", "vi II"),
        zellen={"x.......": 4, "x...x...": 2, "x.....x.": 1},
        lange_zellen={"x.......": 4},
        form={"periode": 3, "satz": 1}, konturen={"bogen": 2, "auf": 2, "welle": 2, "tal": 1, "ab": 1},
        schritte=(0.05, 0.50, 0.28, 0.10, 0.07), kadenz={16: 4}, auftakt=0.0, swing=0.5,
        melodie={"glocke": 1}, doppel=None, glanz="glas", hall=(2.6, 0.38), bogen=0.12,
        spuren=(
            dict(art="flaeche", instrument="flaeche", laut=0.34, lage=(50, 72), stimmen=4, hall=0.6, angriff=1.2,
                 freigabe=1.6, muster={0: "x"}),
            dict(art="arpeggio", instrument="glas", laut=0.13, pan=0.35, hall=0.6, lage=(67, 88), wechsel=True,
                 muster={1: "0.1.2.3.4.3.2.1.", 3: "0123432101234321"}),
            dict(art="bass", instrument="bass", laut=0.3, muster={0: "R..............."}),
            dict(art="schlag", instrument="shaker", laut=0.12, pan=0.3, hall=0.4, muster={3: "........x......."}),
        ),
    ),
    "festlich": dict(
        text="festlich: Glocken-Melodie, Pizzicato im Wechsel mit dem Bass, Schellen – eigene Melodie, "
             "kein Weihnachtslied",
        tempo=(100, 118), modus="dur", grundtoene=(0, 2, 5, 7, 10), bereich=(62, 81), hell=0.45,
        perioden=(("I IV I V", "I IV V I"), ("I vi IV V", "I vi IV/V I"), ("I ii V V", "I ii V I"),
                  ("I V vi V", "I V IV/V I")),
        teil_b=(("IV I IV V", "IV I ii/V I"), ("vi ii V V", "vi ii V I"), ("IV V I vi", "IV V IV/V I")),
        intro=("I V", "IV V"), zwischen=("IV V",),
        zellen={"x.x.x...": 3, "x...x.x.": 3, "x.....x.": 2, "x...x...": 2, "x.x.x.x.": 1},
        lange_zellen={"x.......": 2, "x...x...": 2},
        form={"satz": 2, "periode": 2}, konturen={"bogen": 3, "auf": 2, "ab": 2, "welle": 1, "tal": 1},
        schritte=(0.08, 0.60, 0.20, 0.08, 0.04), kadenz={8: 1, 12: 2, 16: 2}, auftakt=0.5, swing=0.5,
        melodie={"glocke": 2, "holz": 1}, doppel=("holz", 0.35, 3), glanz="glas", hall=(1.5, 0.28), bogen=0.12,
        spuren=(
            dict(art="bass", instrument="bass", laut=0.41, muster={0: "R.......F......."}),
            dict(art="akkord", instrument="zupf", laut=0.3, pan=0.25, hall=0.35, lage=(55, 72), stimmen=3, laenge=2,
                 muster={0: "....x.......x..."}),
            dict(art="flaeche", instrument="flaeche", laut=0.18, lage=(48, 67), stimmen=3, hall=0.5,
                 muster={0: "x"}),
            dict(art="schlag", instrument="schellen", laut=0.45, pan=-0.28, hall=0.3,
                 muster={1: "x...x...x...x...", 2: "x.x.x.x.x.x.x.x.", 3: "x.oxx.oxx.oxx.ox"}),
            dict(art="schlag", instrument="kick", laut=0.42, muster={2: "x.......x......."}),
        ),
    ),
    "kampf": dict(
        text="Kampf/Action, aber kindgerecht: treibender Bass, Zupf-Stöße, weiche Trommeln, Klatschen "
             "(Moll, ohne Verzerrung)",
        tempo=(128, 144), modus="moll", grundtoene=(2, 4, 9, 0), bereich=(62, 81), hell=0.65,
        perioden=(("i VI III VII", "i VI VII i"), ("i VII VI VII", "i VII VI/VII i"),
                  ("i VI iv VII", "i VI iv/VII i"), ("i iv VII III", "i iv VI/VII i")),
        teil_b=(("VI VII VI VII", "VI VII iv/VII i"), ("iv VI VII VII", "iv VI VII i"),
                ("VI III VII i", "VI III VII i")),
        intro=("i i", "i VII"), zwischen=("VI VII",),
        zellen={"x..x..x.": 3, "x.x.x.x.": 2, "x.x.x...": 2, "xxx.x...": 1, "x...x.x.": 1},
        lange_zellen={"x...x...": 2, "x..x..x.": 1, "x.......": 1},
        form={"satz": 3, "periode": 1}, konturen={"auf": 3, "welle": 2, "bogen": 2, "ab": 1, "tal": 1},
        schritte=(0.18, 0.52, 0.20, 0.06, 0.04), kadenz={8: 3, 12: 1}, auftakt=0.5, swing=0.5,
        melodie={"zupf": 2, "holz": 1}, doppel=("holz", 0.35, 3), glanz="glocke", hall=(0.9, 0.18), bogen=0.15,
        spuren=(
            dict(art="bass", instrument="bass", laut=0.34, laenge=1.6,
                 muster={0: "R.R.R.R.R.R.R.R.", 2: "R.R.O.R.R.R.O.R."}),
            dict(art="akkord", instrument="zupf", laut=0.28, pan=0.25, hall=0.25, lage=(55, 72), stimmen=3,
                 laenge=1.5, muster={1: "x..x..x...x..x.."}),
            dict(art="flaeche", instrument="flaeche", laut=0.2, lage=(50, 69), stimmen=3, hall=0.4, muster={0: "x"}),
            dict(art="schlag", instrument="kick", laut=0.51,
                 muster={1: "x.......x.......", 2: "x...x...x...x...", 3: "x...x...x...x.x."}),
            dict(art="schlag", instrument="tom", laut=0.42, pan=-0.15, hall=0.25, muster={3: "......x.......xx"}),
            dict(art="schlag", instrument="klatsch", laut=0.32, pan=0.1, hall=0.3, muster={2: "....x.......x..."}),
            dict(art="schlag", instrument="shaker", laut=0.3, pan=0.3, hall=0.15,
                 muster={1: "x.x.x.x.x.x.x.x.", 3: "xoxoxoxoxoxoxoxo"}),
        ),
    ),
}
NAMEN = tuple(STIMMUNGEN)


class Note(NamedTuple):
    zeit: float            # Start (Sekunden)
    ton: int               # MIDI-Tonhöhe (60 = c'), beim Schlagzeug die GM-Nummer
    laenge: float          # Sekunden (so lange wird der Ton gehalten; Ausklingen kommt dazu)
    instrument: str        # zupf, holz, glocke, glas, flaeche, bass – Schlagzeug: kick, klatsch, schnips, shaker,
    #                        schellen, tick, tom
    staerke: float = 0.8   # Lautstärke 0..1 (Spur-Lautstärke schon eingerechnet)
    rolle: str = "melodie"  # melodie, doppel, bass, akkord, flaeche, arpeggio, glanz, schlagzeug
    pan: float = 0.0       # -1 links … 1 rechts
    hall: float = 0.2      # Anteil in den Hall


@dataclass
class Takt:
    nr: int
    start: float           # Sekunden
    laenge: float          # Sekunden (der Schlusstakt ist so lang wie der Ausklang)
    akkorde: list          # [(schritt, stufe)]: schritt 0..15 (Sechzehntel), stufe 0..6 (I..VII)
    teil: str              # intro, A, B, zwischen, anhang, kurz, schluss
    phrase: int            # Nummer der Phrase (-1 = keine)
    ausbau: int            # 0..3: wie voll das Arrangement ist (0 = Vorspiel)


@dataclass
class Plan:
    stimmung: str
    seed: str
    dauer: float
    tempo: float           # Viertel pro Minute
    grundton: int          # Tonhöhenklasse 0..11 (0 = C)
    modus: str
    takte: list
    melodie: list          # [(takt, schritt, dauer_schritte, ton)] – die Melodie im Raster
    noten: list            # alle Noten (Note), nach Zeit sortiert
    ausklang: float        # Länge des Schlussakkords (Sekunden)
    melodie_instrument: str

    @property
    def schritt(self) -> float:  # Länge einer Sechzehntel (Sekunden)
        return 15.0 / self.tempo

    @property
    def tonleiter(self) -> tuple:  # Tonhöhenklassen der Tonleiter
        return tuple(sorted((self.grundton + s) % 12 for s in MODI[self.modus]))

    @property
    def tonart(self) -> str:
        name = NOTENNAMEN[self.grundton]
        if self.modus == "dur":
            return f"{name}-Dur"
        return f"{name.lower()}-{'Moll' if self.modus == 'moll' else self.modus}"

    def akkord_toene(self, stufe: int) -> frozenset:
        skala = MODI[self.modus]
        return frozenset((self.grundton + skala[(stufe + k) % 7]) % 12 for k in (0, 2, 4))

    def akkord_bei(self, takt: int, schritt: float) -> int:
        stufe = self.takte[takt].akkorde[0][1]
        for s, st in self.takte[takt].akkorde:
            if s <= schritt:
                stufe = st
        return stufe


# ------------------------------------------------------------------------------------------------ Hilfen
def _zahl(*teile) -> int:
    """Fester Zufallsstart aus Text (SHA-256 – nie hash(), das ist bei jedem Start anders)."""
    text = "|".join(str(t) for t in teile)
    return int.from_bytes(hashlib.sha256(text.encode("utf-8")).digest()[:8], "big")


def _wahl(rng: random.Random, gewichte: dict):
    keys = list(gewichte)
    return rng.choices(keys, weights=[gewichte[k] for k in keys])[0]


def _hz(midi: float) -> float:
    return 440.0 * 2.0 ** ((midi - 69) / 12.0)


def _akkordton(grad: int, stufe: int) -> bool:
    return (grad - stufe) % 7 in (0, 2, 4)


def _vz(x: float) -> int:
    return (x > 0) - (x < 0)


def _folge(text: str) -> list:
    """„I vi IV/V I“ → [[(0, 0)], [(0, 5)], [(0, 3), (8, 4)], [(0, 0)]]"""
    takte = []
    for wort in text.split():
        teile = wort.split("/")
        takte.append([(i * 16 // len(teile), STUFEN[t.lower()]) for i, t in enumerate(teile)])
    return takte


def _anschlaege(muster: str) -> list:
    """„x.x.x...“ → [(0, 2), (2, 2), (4, 4)]: Anschläge (Schritt, Dauer in Schritten)."""
    starts = [i for i, c in enumerate(muster) if c not in ".-"]
    out = []
    for i in starts:
        j = i + 1
        while j < len(muster) and muster[j] == ".":
            j += 1
        out.append((i, j - i))
    return out


def _muster(spur: dict, ausbau: int):
    stufen = [k for k in spur["muster"] if k <= ausbau]
    return spur["muster"][max(stufen)] if stufen else None


def _liedtoene(text: str) -> list:
    """„G, C C D' H“ → MIDI-Töne (C = 60; ' eine Oktave höher, , eine tiefer; H = h wie im Deutschen)."""
    stufe = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "H": 11}
    return [60 + stufe[w.strip("',")] + 12 * (w.count("'") - w.count(",")) for w in text.split()]


_SPERRE = {}


def _sperrliste() -> dict:
    """{Tonschritte (Halbtöne): Lied}: Liedanfang (SPERR_ANFANG Töne) und jedes Stück aus SPERR_FENSTER Tönen;
    dazu jede Figur aus BEKANNTE_FIGUREN als Ganzes (genau SPERR_FENSTER Töne)."""
    if not _SPERRE:
        for name, text in BEKANNTE_LIEDER.items():
            toene = _liedtoene(text)
            iv = tuple(b - a for a, b in zip(toene, toene[1:]))
            _SPERRE.setdefault(iv[:SPERR_ANFANG - 1], name)
            for i in range(len(iv) - SPERR_FENSTER + 2):
                _SPERRE.setdefault(iv[i:i + SPERR_FENSTER - 1], name)
        for name, text in BEKANNTE_FIGUREN.items():
            toene = _liedtoene(text)
            assert len(toene) == SPERR_FENSTER, name
            _SPERRE.setdefault(tuple(b - a for a, b in zip(toene, toene[1:])), name)
    return _SPERRE


def bekanntes_lied(toene) -> str | None:
    """Name des bekannten Lieds, wenn die Tonfolge (MIDI-Töne, beliebige Tonart) ein gesperrtes Stück enthält."""
    sperre = _sperrliste()
    iv = tuple(b - a for a, b in zip(toene, toene[1:]))
    for k in (SPERR_ANFANG - 1, SPERR_FENSTER - 1):
        for i in range(len(iv) - k + 1):
            if iv[i:i + k] in sperre:
                return sperre[iv[i:i + k]]
    return None


def _fft_laenge(n: int) -> int:
    """Kleinste Länge >= n mit Faktoren 2, 3, 5 (schnelle FFT)."""
    best = 1 << max(0, (n - 1).bit_length())
    p5 = 1
    while p5 < best:
        p35 = p5
        while p35 < best:
            p = p35
            while p < n:
                p *= 2
            best = min(best, p)
            p35 *= 3
        p5 *= 5
    return best


# ------------------------------------------------------------------------------------------------ Form
def _form_finden(st: dict, dauer: float, wunsch_bpm: float) -> tuple:
    """Taktzahl m (Takte vor dem Schlussakkord) und Taktlänge so, dass m Takte + Ausklang = dauer."""
    lo, hi = st["tempo"]
    b_wunsch = 240.0 / wunsch_bpm
    best = None
    for m in range(0, int(dauer / (240.0 / (hi * 1.12))) + 2):
        for faktor, strafe in ((1.0, 0.0), (1.12, 1.5)):  # erst im Tempobereich, sonst knapp daneben
            bmin, bmax = 240.0 / (hi * faktor), 240.0 / (lo / faktor)
            if m == 0:
                if dauer > max(3.2, 1.3 * bmax):
                    continue
                b, r = b_wunsch, dauer
            else:
                b_hoch = min(bmax, (dauer - MIN_AUSKLANG) / m)
                b_tief = max(bmin, min((dauer - 3.2) / m, dauer / (m + 1.3)))
                if b_tief > b_hoch:
                    continue
                b = min(max(b_wunsch, b_tief), b_hoch)
                r = dauer - m * b
            if m == 0:
                form = 3.0
            elif m >= 5:
                form = 0.0 if m % 2 else 0.35
            else:
                form = (0.8, 0.8, 0.5, 0.35)[m - 1]
            r_ideal = min(max(b, 2.0), 3.5)
            punkte = abs(math.log(b / b_wunsch)) * 10 + strafe + form + abs(r - r_ideal) * 0.1
            if best is None or punkte < best[0]:
                best = (punkte, m, b, r)
            break
    if best is None:  # sehr kurz: nur der Schlussakkord
        return 0, b_wunsch, dauer
    return best[1], best[2], best[3]


def _form_bauen(m: int, takt_s: float = 2.0) -> dict:
    """Form zur Taktzahl m (Takte vor dem Schlussakkord): Vorspiel (meist 2 Takte), 4-Takt-Phrasen,
    Zwischenspiel/Anhang (2 Takte), Atemtakt (1 Takt nach dem ersten Ganzschluss – bei nur einer Periode und langen
    Takten nach dem Halbschluss; luft = Nummer der Phrase davor) oder die Kurzform für ganz kurze Stücke."""
    form = dict(vorspiel=0, phrasen=0, zwischen=False, anhang=False, luft=None, kurz=False)
    if m == 0:
        return form
    if m <= 2:
        return dict(form, vorspiel=m - 1, kurz=True)
    if m == 3:
        return dict(form, phrasen=1)
    if m == 4:
        return dict(form, vorspiel=1, phrasen=1)
    rest = m - 1  # Takte für Phrasen (inkl. Schlusstakt) und Einschübe nach 2 Takten Vorspiel
    phrasen, extra = rest // 4, rest % 4
    form.update(vorspiel=2, phrasen=phrasen)
    if extra >= 2:
        form["zwischen" if phrasen >= 3 else "anhang"] = True
    if extra % 2:  # ein Takt übrig: Atemtakt zwischen zwei Teilen, sonst 3 Takte Vorspiel (wenn nicht zu lang)
        lang = 3 * takt_s > LANGES_VORSPIEL
        if phrasen >= 3:
            form["luft"] = 1                       # nach dem ersten Ganzschluss
        elif lang and (phrasen == 2 or form["anhang"]):
            form["luft"] = 0                       # nach dem Halbschluss bzw. vor dem Schlussanhang
        elif lang:
            form.update(vorspiel=1, anhang=True)   # kurzes Vorspiel, dafür ein Schlussanhang
        else:
            form["vorspiel"] = 3
    return form


# ------------------------------------------------------------------------------------------------ Melodie
def _richtung(kontur: str, i: int, n: int) -> int:
    u = i / max(1, n - 1)
    return {"auf": 1, "ab": -1, "bogen": 1 if u <= 0.55 else -1, "tal": -1 if u <= 0.55 else 1,
            "welle": 1 if (i // 2) % 2 == 0 else -1}[kontur]


class _Melodie:
    """Erfindet die Melodie: Motiv (1–2 Takte) → Phrase (4 Takte) → Periode (8 Takte), Schlusswendungen.
    Töne sind Tonleiter-Stufen (0 = Grundton, 7 = eine Oktave höher); Noten: (takt, schritt, dauer, stufe).
    Von jedem Motiv und jeder Fortspinnung werden mehrere Fassungen gebaut; die mit den wenigsten Fehlern
    (Tritonus, Hin-und-her, Reibungen auf langen Tönen, Sprünge ohne Gegenschritt …) gewinnt."""

    VERSUCHE = 10

    def __init__(self, rng: random.Random, st: dict, grund_midi: int, skala: tuple):
        self.rng, self.st, self.grund, self.skala = rng, st, grund_midi, skala
        lo, hi = st["bereich"]
        self.lo = min(g for g in range(-21, 35) if self.midi(g) >= lo)
        self.hi = max(g for g in range(-21, 35) if self.midi(g) <= hi)
        self.mitte = (self.lo + self.hi) / 2

    def midi(self, g: int) -> int:
        return self.grund + 12 * (g // 7) + self.skala[g % 7]

    def tritonus(self, a: int, b: int) -> bool:
        return abs(self.midi(a) - self.midi(b)) == 6

    def im_bereich(self, g: int) -> bool:
        return self.lo <= g <= self.hi

    def reibung(self, g: int, stufe: int) -> bool:
        """Fremdton, der auf längeren Tönen reibt: Halbton über einem Akkordton oder Tritonus zum Grundton."""
        if _akkordton(g, stufe):
            return False
        pc = self.midi(g) % 12
        akk = [self.midi(stufe + k) % 12 for k in (0, 2, 4)]
        return any((pc - a) % 12 == 1 for a in akk) or (pc - akk[0]) % 12 == 6

    # ---- Rhythmus
    def rhythmus(self, takte: int, lang_am_ende=False, mindestens=2) -> list:
        for _ in range(20):
            teile = [_wahl(self.rng, self.st["zellen"]) for _ in range(2 * takte)]
            if lang_am_ende:
                teile[-1] = _wahl(self.rng, self.st["lange_zellen"])
            r = _anschlaege("".join(teile))
            if len(r) >= mindestens:
                return r
        return _anschlaege("x.x.x..." * (2 * takte))

    # ---- Bewertung
    def fehler(self, noten: list, akk) -> float:
        """Strafpunkte für eine Tonfolge [(takt, schritt, dauer, stufe)]; akk(takt, schritt) → Akkordstufe."""
        g = [n[3] for n in noten]
        p, n = 0.0, len(g)
        for i in range(1, n):
            iv = g[i] - g[i - 1]
            if self.tritonus(g[i], g[i - 1]):
                p += 4
            if abs(iv) >= 3:
                p += 0.4
                if i + 1 < n and not 0 < -_vz(iv) * (g[i + 1] - g[i]) <= 2:
                    p += 1.2
            if abs(iv) > 4:
                p += 3
            if i >= 3 and g[i] == g[i - 2] and g[i - 1] == g[i - 3] and g[i] != g[i - 1]:
                p += 3
            if i >= 2 and g[i] == g[i - 1] == g[i - 2]:
                p += 2
        for t, s, d, x in noten:
            stufe = akk(t, s)
            if not _akkordton(x, stufe):
                if s % 8 == 0:
                    p += 6
                if d >= 3 and self.reibung(x, stufe):
                    p += 2.5
                elif d == 2 and self.reibung(x, stufe):
                    p += 0.6
                elif d >= 6:
                    p += 0.8
        if n >= 4:
            if len(set(g)) < 3:
                p += 3
            spanne = max(g) - min(g)
            p += 2 if spanne < 2 else 0
            p += 1.5 * max(0, spanne - 7)
            if g.count(max(g)) > 1 and n >= 5:
                p += 0.4
            if n >= 5:
                haeufig = max(g.count(x) for x in set(g))
                p += 2.0 if haeufig / n > 0.5 else 0.0
                p += 1.5 if spanne < 3 else 0.0
                ivs = [b - a for a, b in zip(g, g[1:])]
                bewegung = sum(abs(x) for x in ivs) / len(ivs)
                p += max(0.0, 0.9 - bewegung) * 4          # tritt auf der Stelle
                wechsel = sum(1 for a, b in zip(ivs, ivs[1:]) if a * b < 0)
                p += 1.5 if wechsel / max(1, len(ivs) - 1) > 0.7 else 0.0  # Zickzack ohne Linie
        return p

    def beste(self, bauen, akk, vorher=()) -> list:
        """Mehrere Fassungen bauen, die beste (wenigste Strafpunkte, inkl. Übergang von `vorher`) nehmen."""
        best = None
        for _ in range(self.VERSUCHE):
            noten = bauen()
            p = self.fehler(list(vorher) + noten, akk) if vorher else self.fehler(noten, akk)
            if best is None or p < best[0] - 1e-9:
                best = (p, noten)
        return best[1]

    # ---- Töne
    def startton(self, stufe: int) -> int:
        ziel = self.mitte + self.rng.uniform(-2.0, 2.0)
        kand = [g for g in range(self.lo + 1, self.hi) if _akkordton(g, stufe)]
        return min(kand, key=lambda g: abs(g - ziel))

    def naechster(self, prev: int, schritt: int, dauer: int, stufe: int, richt: int, bisher: list) -> int:
        stark, mittel = schritt % 8 == 0, schritt % 4 == 0 and schritt % 8
        sprung = bisher[-1] - bisher[-2] if len(bisher) >= 2 else 0
        w_iv = self.st["schritte"]
        kand = []
        for g in range(prev - 4, prev + 5):
            if not self.im_bereich(g):
                continue
            iv = abs(g - prev)
            w = w_iv[iv]
            ist_akk = _akkordton(g, stufe)
            if stark:
                if not ist_akk:
                    continue
                w = max(w, 0.12) if iv else w
            elif mittel and ist_akk:
                w *= 1.6
            if not ist_akk:
                if dauer >= 3 and self.reibung(g, stufe):
                    w *= 0.06
                elif dauer == 2 and self.reibung(g, stufe):
                    w *= 0.3
                elif dauer >= 6:
                    w *= 0.35
            d = _vz(g - prev)
            if d:
                w *= 1.6 if d == richt else 0.55
            if abs(sprung) >= 2 and d:      # nach einem Sprung: Schritt zurück
                if d == -_vz(sprung) and iv == 1:
                    w *= 6.0 if abs(sprung) >= 3 else 2.5
                elif d == _vz(sprung) and iv >= 2:
                    w *= 0.1
            if iv == 0:
                w *= 0.05 if len(bisher) >= 2 and bisher[-2] == prev else 0.6
            if len(bisher) >= 3 and g == bisher[-2] and prev == bisher[-3] and g != prev:
                w *= 0.05                    # kein Hin und Her (a-b-a-b)
            if self.tritonus(g, prev):
                w *= 0.02
            w *= math.exp(-max(0.0, abs(g - self.mitte) - 4) * 0.6)
            kand.append((g, w))
        if not kand:
            return self.naechster_akkordton(prev, stufe)
        return self.rng.choices([g for g, _ in kand], weights=[w for _, w in kand])[0]

    def naechster_akkordton(self, g: int, stufe: int, richt: int = 0) -> int:
        kand = [x for x in range(self.lo, self.hi + 1) if _akkordton(x, stufe)]
        return min(kand, key=lambda x: (abs(x - g), 0 if _vz(x - g) == richt else 1))

    def motiv(self, rhythmus: list, akk, kontur=None) -> tuple:
        """Motiv-Töne zum Rhythmus [(schritt, dauer)] – Schritte ab Motivanfang; akk(takt, schritt) → Stufe."""
        kontur = kontur or _wahl(self.rng, self.st["konturen"])

        def bauen():
            toene = []
            for i, (s, d) in enumerate(rhythmus):
                t, ss = divmod(s, 16)
                if i == 0:
                    toene.append(self.startton(akk(t, ss)))
                else:
                    toene.append(self.naechster(toene[-1], ss, d, akk(t, ss), _richtung(kontur, i, len(rhythmus)),
                                                toene))
            return [(s // 16, s % 16, d, g) for (s, d), g in zip(rhythmus, toene)]
        return self.beste(bauen, akk), kontur

    def verschieben(self, noten: list, delta: int) -> list:
        return [(t, s, d, g + delta) for t, s, d, g in noten]

    def anpassen(self, noten: list, akk) -> list:
        """Starke Zeiten (1 und 3) auf Akkordtöne setzen, danach schwache Töne glätten."""
        out = []
        for t, s, d, g in noten:
            stufe = akk(t, s)
            if s % 8 == 0 and not _akkordton(g, stufe):
                prev = out[-1][3] if out else g
                kand = [g + k for k in (-1, 1, -2, 2) if _akkordton(g + k, stufe) and self.im_bereich(g + k)
                        and not self.tritonus(g + k, prev)]
                if kand:
                    g = min(kand, key=lambda x: (abs(x - prev) + abs(x - g), abs(x - g)))
                else:
                    g = self.naechster_akkordton(g, stufe)
            out.append((t, s, d, g))
        return self.glaetten(out, akk)

    def glaetten(self, noten: list, akk) -> list:
        """Schwache Töne: keine Sprünge über eine Quinte, kein Tritonus, keine Reibung auf langen Tönen."""
        noten = list(noten)
        for i in range(1, len(noten)):
            t, s, d, g = noten[i]
            if s % 8 == 0:
                continue
            prev = noten[i - 1][3]
            nach = noten[i + 1][3] if i + 1 < len(noten) else None
            stufe = akk(t, s)
            schlecht = abs(g - prev) > 4 or self.tritonus(g, prev) or (d >= 3 and self.reibung(g, stufe))
            if nach is not None:
                schlecht = schlecht or abs(nach - g) > 4 or self.tritonus(nach, g) \
                    or (abs(g - prev) >= 3 and abs(nach - g) >= 3)
            if schlecht:
                ziel = prev if nach is None else (prev + nach) / 2
                kand = [x for x in range(prev - 2, prev + 3) if self.im_bereich(x) and not self.tritonus(x, prev)
                        and (nach is None or (abs(nach - x) <= 4 and not self.tritonus(nach, x)))
                        and not (d >= 3 and self.reibung(x, stufe))]
                if kand:
                    g = min(kand, key=lambda x: (abs(x - ziel) - (0.4 if _akkordton(x, stufe) else 0), abs(x - prev)))
                noten[i] = (t, s, d, g)
        return noten

    def variation(self, motiv: list, akk_a: list, akk_b: list) -> list:
        """Takt 2 einer Phrase: das Motiv (1 Takt) über dem neuen Akkord – versetzt (Sequenz), gehalten oder am
        Ende bzw. in der zweiten Hälfte verändert."""
        akk = lambda t, s: _akk_bei(akk_b, s)  # noqa: E731
        letzter = motiv[-1][3]

        def bauen():
            art = _wahl(self.rng, {"sequenz": 4, "halten": 3, "ende": 2, "rhythmus": 1})
            noten = [(0, s, d, g) for _t, s, d, g in motiv]
            if art == "sequenz":  # um den Abstand der Akkord-Grundtöne versetzen, Richtung mit dem kleinsten Sprung
                d0 = (akk_b[0][1] - akk_a[0][1]) % 7
                kand = [self.verschieben(noten, x) for x in (d0, d0 - 7)
                        if all(self.im_bereich(n[3] + x) for n in noten)]
                if kand:
                    noten = min(kand, key=lambda v: abs(v[0][3] - letzter))
            if art == "rhythmus":  # zweite Takthälfte mit neuem Rhythmus weiterspinnen
                erste = [n for n in noten if n[1] < 8] or noten[:1]
                toene = [n[3] for n in erste]
                for s, d in _anschlaege(_wahl(self.rng, self.st["zellen"])):
                    toene.append(self.naechster(toene[-1], s + 8, d, _akk_bei(akk_b, s + 8),
                                                self.rng.choice((-1, 1)), toene))
                    erste.append((0, s + 8, d, toene[-1]))
                noten = erste
            noten = self.anpassen(noten, akk)
            if art == "ende" and len(noten) >= 3:  # die letzten 1–2 Töne neu
                k = 2 if len(noten) >= 4 and noten[-2][1] % 8 else 1
                toene = [n[3] for n in noten[:-k]]
                for _t, s, d, _g in noten[-k:]:
                    toene.append(self.naechster(toene[-1], s, d, _akk_bei(akk_b, s), self.rng.choice((-1, 1)), toene))
                noten = [(t, s, d, g) for (t, s, d, _), g in zip(noten, toene)]
            return noten
        return self.beste(bauen, akk, vorher=[(-1, 15, 1, letzter)])

    def ziel(self, art: str, stufe: int, prev: int) -> int:
        """Schlusston: Ganzschluss = Grundton, Halbschluss = Akkordton des Schlussakkords (nicht der Grundton)."""
        if art == "ganz":
            kand = [g for g in range(self.lo, self.hi + 1) if g % 7 == 0]
            return min(kand, key=lambda g: (abs(g - prev) + 0.3 * abs(g - self.mitte)))
        kand = [g for g in range(self.lo, self.hi + 1) if _akkordton(g, stufe) and g % 7]
        return min(kand, key=lambda g: abs(g - prev) + self.rng.random() * 1.5)

    def weg(self, rhythmus: list, start: int, an: int, akk: list) -> list:
        """Töne zum Rhythmus eines Takts: erster = start, letzter = an, dazwischen vor allem Schritte – mit einem
        kleinen Bogen nach oben oder unten, damit die Linie nicht auf der Stelle tritt."""
        n = len(rhythmus)
        bogen = self.rng.choice((-2.0, 2.0, 2.5, -1.5)) if n >= 4 else 0.0
        # rückwärts: welche Töne führen noch zum Ziel, mit Akkordtönen auf allen späteren starken Zeiten?
        moeglich = [set() for _ in range(n)]
        moeglich[-1] = {an}
        for i in range(n - 2, 0, -1):
            s = rhythmus[i][0]
            moeglich[i] = {g for g in range(self.lo, self.hi + 1)
                           if (s % 8 or _akkordton(g, _akk_bei(akk, s)))
                           and any(abs(x - g) <= 2 for x in moeglich[i + 1])}
        toene = [start]
        for i in range(1, n):
            s, dauer = rhythmus[i]
            rest = n - 1 - i
            prev = toene[-1]
            if rest == 0:
                toene.append(an)
                break
            u = i / (n - 1)
            ideal = start + (an - start) * u + bogen * math.sin(math.pi * u)
            stufe = _akk_bei(akk, s)
            kand = []
            for g in range(prev - 2, prev + 3):
                if not self.im_bereich(g) or abs(an - g) > 2 * rest:
                    continue
                iv = abs(g - prev)
                w = (0.12, 1.0, 0.45)[iv] * math.exp(-abs(g - ideal) * 0.8)
                if moeglich[i] and g not in moeglich[i]:
                    w *= 1e-4  # führt in eine Sackgasse (später kein Akkordton auf der starken Zeit)
                ist_akk = _akkordton(g, stufe)
                if s % 8 == 0:
                    w *= 2.5 if ist_akk else 0.01
                elif s % 4 == 0 and ist_akk:
                    w *= 1.4
                if not ist_akk and dauer >= 3 and self.reibung(g, stufe):
                    w *= 0.06
                if self.tritonus(g, prev) or (rest == 1 and self.tritonus(an, g)):
                    w *= 0.02
                if iv == 0 and len(toene) >= 2 and toene[-2] == prev:
                    w *= 0.1
                if len(toene) >= 3 and g == toene[-2] and prev == toene[-3] and g != prev:
                    w *= 0.05
                kand.append((g, w))
            if not kand:
                toene.append(prev + _vz(an - prev) * min(2, abs(an - prev)))
            else:
                toene.append(self.rng.choices([g for g, _ in kand], weights=[w for _, w in kand])[0])
        return [(0, s, d, g) for (s, d), g in zip(rhythmus, toene)]

    def kadenz(self, prev: int, akk3: list, akk4: list, art: str, rhythmus=None) -> tuple:
        """Takt 3 (zum Schluss hinführen) und Takt 4 (Schlusston, lang). → (noten, rhythmus von Takt 3)"""
        ziel = self.ziel(art, akk4[0][1], prev)
        r3 = rhythmus or self.rhythmus(1, mindestens=3)
        s_last, d_last = r3[-1]
        stufe_last = _akk_bei(akk3, s_last)
        an = None
        reihe = [1, -1] if self.rng.random() < 0.6 else [-1, 1]
        for k in reihe + [2, -2, 3, -3]:
            g = ziel + k
            if self.im_bereich(g) and (s_last % 8 or _akkordton(g, stufe_last)) and not self.tritonus(g, ziel) \
                    and not (d_last >= 3 and self.reibung(g, stufe_last)):
                an = g
                break
        if an is None:
            an = self.naechster_akkordton(ziel, stufe_last)
        stufe0 = _akk_bei(akk3, 0)
        kand = [g for g in range(prev - 3, prev + 4) if self.im_bereich(g) and _akkordton(g, stufe0)
                and not self.tritonus(g, prev)]
        if len(r3) == 1:
            start = an
        elif kand:
            start = min(kand, key=lambda g: abs(g - prev) * 1.0 + abs(g - an) * 0.35 + (0.6 if g == prev else 0))
        else:
            start = self.naechster_akkordton(prev, stufe0)
        akk = lambda t, s: _akk_bei(akk3 if t == 2 else akk4, s)  # noqa: E731
        dauer4 = _wahl(self.rng, self.st["kadenz"])
        schluss = [(3, 0, dauer4, ziel)]
        takt3 = self.beste(lambda: [(2, s, d, g) for _t, s, d, g in self.weg(r3, start, an, akk3)], akk,
                           vorher=[(1, 15, 1, prev)])
        return takt3 + schluss, r3

    def periode(self, akk_v: list, akk_n: list, form: str, kontur=None, nicht_rhythmus=None) -> tuple:
        """Vordersatz (Halbschluss) und Nachsatz (Ganzschluss) – je 4 Takte."""
        akk_vf = lambda t, s: _akk_bei(akk_v[t], s)  # noqa: E731
        akk_nf = lambda t, s: _akk_bei(akk_n[t], s)  # noqa: E731
        if form == "satz":
            for _ in range(8):
                r = self.rhythmus(1, mindestens=3)
                if r != nicht_rhythmus:
                    break
            motiv, kontur = self.motiv(r, akk_vf, kontur)
            kopf = motiv + [(1, s, d, g) for _t, s, d, g in self.variation(motiv, akk_v[0], akk_v[1])]
        else:
            for _ in range(8):
                r = self.rhythmus(2, lang_am_ende=True, mindestens=4)
                if r != nicht_rhythmus:
                    break
            motiv, kontur = self.motiv(r, akk_vf, kontur)
            kopf = self.anpassen(motiv, akk_vf)
        schluss_v, r3 = self.kadenz(kopf[-1][3], akk_v[2], akk_v[3], "halb")
        vorder = kopf + schluss_v
        # Nachsatz: gleicher Anfang (über den eigenen Akkorden), neuer Schluss zum Grundton
        kopf_n = self.anpassen(kopf, akk_nf)
        if self.rng.random() < 0.35 and len(kopf_n) >= 3:
            t, s, d, g = kopf_n[-1]
            if s % 8:
                neu = self.naechster(kopf_n[-2][3], s, d, _akk_bei(akk_n[t], s), self.rng.choice((-1, 1)),
                                     [n[3] for n in kopf_n[:-1]])
                kopf_n[-1] = (t, s, d, neu)
        schluss_n, _ = self.kadenz(kopf_n[-1][3], akk_n[2], akk_n[3], "ganz", rhythmus=r3)
        return vorder, kopf_n + schluss_n, kontur, r

    def kurz(self, akk3: list, akk4: list) -> list:
        """Ganz kurze Stücke: ein Takt hin zum Grundton, dann der Schlusston."""
        start = self.startton(akk3[0][1])
        noten, _ = self.kadenz(start, akk3, akk4, "ganz")
        return [(t - 2, s, d, g) for t, s, d, g in noten]


def _akk_bei(akk: list, schritt: int) -> int:
    stufe = akk[0][1]
    for s, st in akk:
        if s <= schritt:
            stufe = st
    return stufe


# ------------------------------------------------------------------------------------------------ Plan
def _seed_text(seed) -> str:
    return STANDARD_SEED if seed is None else str(seed)


def _pruefen(stimmung: str, dauer: float):
    if stimmung not in STIMMUNGEN:
        raise ValueError(f"Unbekannte Stimmung „{stimmung}“. Möglich: {', '.join(NAMEN)}")
    if not isinstance(dauer, (int, float)) or not math.isfinite(dauer) or not MIN_DAUER <= dauer <= MAX_DAUER:
        raise ValueError(f"Dauer {dauer!r} geht nicht – erlaubt sind {zahl_de(MIN_DAUER)} bis {MAX_DAUER:g} Sekunden.")


def plan(stimmung: str, dauer: float, seed=STANDARD_SEED) -> Plan:
    """Der ganze Bauplan (ohne Klang): Tempo, Tonart, Form, Akkorde, Melodie und alle Noten."""
    _pruefen(stimmung, dauer)
    st = STIMMUNGEN[stimmung]
    seed = _seed_text(seed)
    r_form = random.Random(_zahl("musik", stimmung, seed, "form"))
    r_mensch = random.Random(_zahl("musik", stimmung, seed, "mensch"))

    grundton = r_form.choice(st["grundtoene"])
    skala = MODI[st["modus"]]
    wunsch = st["tempo"][0] + (st["tempo"][1] - st["tempo"][0]) * r_form.random()
    per_a = r_form.choice(st["perioden"])
    per_b = r_form.choice(st["teil_b"])
    intro_folge = _folge(r_form.choice(st["intro"]))
    zwischen_folge = _folge(r_form.choice(st["zwischen"]))
    form_a, form_b = _wahl(r_form, st["form"]), _wahl(r_form, st["form"])
    mel_instrument = _wahl(r_form, st["melodie"])

    m, takt_s, ausklang = _form_finden(st, float(dauer), wunsch)
    tempo = 240.0 / takt_s
    form = _form_bauen(m, takt_s)
    akk = {("A", "v"): _folge(per_a[0]), ("A", "n"): _folge(per_a[1]),
           ("B", "v"): _folge(per_b[0]), ("B", "n"): _folge(per_b[1])}

    # Melodie erfinden; klingt ein Stück davon wie ein bekanntes Lied (BEKANNTE_LIEDER), neu erfinden
    for versuch in range(40):
        teile = ("musik", stimmung, seed, "melodie") + ((versuch,) if versuch else ())
        r_mel = random.Random(_zahl(*teile))
        mel, takte, melodie = _melodie_und_takte(st, form, akk, intro_folge, zwischen_folge, form_a, form_b,
                                                 grundton, skala, takt_s, ausklang, m, r_mel)
        if bekanntes_lied([mel.midi(g) for _i, _s, _d, g in melodie]) is None:
            break

    ctx = _Kontext(st, takte, grundton, skala, tempo, ausklang, float(dauer))
    noten = []
    instr_m = mel_instrument
    for i, s, d, g in melodie:
        t0 = ctx.zeit(i, s)
        if takte[i].teil == "schluss":
            laenge = max(0.2, ausklang - (t0 - takte[i].start))
        else:
            laenge = (ctx.zeit(i, s + d) - t0) * (1.0 if instr_m in ("glocke", "glas") else 0.9)
        bogen = 1.0 + 0.06 * (s == 0) - 0.05 * (takte[i].teil == "schluss")
        noten.append(Note(t0, mel.midi(g), laenge, instr_m, 0.82 * MELODIE_PEGEL.get(instr_m, 1.0) * bogen
                          * ctx.lautbogen(i), "melodie", 0.0, 0.25))
        dop = st["doppel"]
        if dop and takte[i].ausbau >= dop[2] and takte[i].teil != "schluss":
            noten.append(Note(t0, mel.midi(g), laenge, dop[0], 0.82 * dop[1] * ctx.lautbogen(i), "doppel",
                              -0.15, 0.3))
    noten += _begleitung(ctx)
    noten += _schluss(ctx)
    noten = _menschlich(noten, takte, r_mensch)
    noten.sort(key=lambda n: (n.zeit, n.rolle, n.ton))
    melodie_raster = [(i, s, d, mel.midi(g)) for i, s, d, g in melodie]
    return Plan(stimmung, seed, float(dauer), tempo, grundton, st["modus"], takte, melodie_raster, noten, ausklang,
                instr_m)


def _melodie_und_takte(st, form, akk, intro_folge, zwischen_folge, form_a, form_b, grundton, skala, takt_s,
                       ausklang, m, r_mel) -> tuple:
    """Melodie-Material (Teil A und B), Takte (Form, Akkorde, Ausbau) und die Melodie im Raster mit Auftakten."""
    vorspiel, n_phrasen = form["vorspiel"], form["phrasen"]
    # --- Melodie-Material (unabhängig von der Dauer: gleicher Seed = gleiches Thema)
    mel = _Melodie(r_mel, st, 60 + grundton, skala)
    a_v, a_n, kontur_a, rhythmus_a = mel.periode(akk["A", "v"], akk["A", "n"], form_a)
    gegen = {"auf": "ab", "bogen": "tal", "ab": "auf", "tal": "bogen", "welle": "bogen"}[kontur_a]
    mel.mitte += 1.0  # Teil B etwas höher
    b_v, b_n, _k, _r = mel.periode(akk["B", "v"], akk["B", "n"], form_b, kontur=gegen, nicht_rhythmus=rhythmus_a)
    mel.mitte -= 1.0
    phrasen_mel = {("A", "v"): a_v, ("A", "n"): a_n, ("B", "v"): b_v, ("B", "n"): b_n}

    # --- Takte: (akkorde, teil, phrase, melodie-noten dieses Takts)
    takte_roh = []  # [akkorde, teil, phrase, [(schritt, dauer, stufe)]]
    for i in range(vorspiel):
        folge = intro_folge if vorspiel == 2 else ([intro_folge[0]] + intro_folge)[-vorspiel:]
        takte_roh.append([folge[i], "intro", -1, []])
    if form["kurz"]:
        a3, a4 = akk["A", "n"][2], akk["A", "n"][3]
        noten_k = mel.kurz(a3, a4)
        takte_roh.append([a3, "kurz", 0, [(s, d, g) for t, s, d, g in noten_k if t == 0]])
        takte_roh.append([a4, "kurz", 0, [(s, d, g) for t, s, d, g in noten_k if t == 1]])
    perioden = n_phrasen // 2
    for p in range(n_phrasen):
        if p < 2 * perioden:  # Perioden A, B, A, B …: Vordersatz + Nachsatz
            teil, rolle = ("A" if (p // 2) % 2 == 0 else "B"), ("v" if p % 2 == 0 else "n")
        else:  # einzelne letzte Phrase: nach A kommt der Abgesang aus B (Barform A A B), sonst A
            teil, rolle = ("B" if perioden % 2 == 1 else "A"), "n"
        for k in range(4):
            takte_roh.append([akk[teil, rolle][k], teil, p,
                              [(s, d, g) for t, s, d, g in phrasen_mel[teil, rolle] if t == k]])
        if form["luft"] == p:  # ein Takt zum Atmen (gleicher Akkord) nach dem Ganz- bzw. Halbschluss
            takte_roh.append([akk[teil, rolle][3], "zwischen", -1, []])
        if form["zwischen"] and p == 1:
            for k in range(2):
                takte_roh.append([zwischen_folge[k], "zwischen", -1, []])
    if form["anhang"]:  # die letzten zwei Takte der letzten Phrase noch einmal (Schlussanhang)
        for vor in [t for t in takte_roh if t[1] in ("A", "B")][-2:]:
            takte_roh.append([vor[0], "anhang", vor[2], list(vor[3])])
    if not takte_roh:  # nur Schlussakkord
        ziel = mel.ziel("ganz", 0, int(mel.mitte))
        takte_roh.append([[(0, 0)], "schluss", -1, [(0, 16, ziel)]])
    takte_roh[-1][1] = "schluss"
    assert len(takte_roh) == m + 1, (len(takte_roh), m)

    # --- Ausbau-Stufen: Vorspiel 0, dann wird es über die Phrasen voller (1 → 3)
    takte = []
    for i, (akkorde, teil, phrase, _mn) in enumerate(takte_roh):
        if teil == "intro":
            ausbau = 0
        elif phrase >= 0 and n_phrasen:
            ausbau = 1 + (3 * phrase) // max(1, n_phrasen) if n_phrasen > 1 else 1
        elif teil == "zwischen":
            ausbau = takte[-1].ausbau if takte else 1
        else:
            ausbau = 1
        if teil == "schluss" and takte:
            ausbau = max(ausbau, takte[-1].ausbau)
        start = i * takt_s
        laenge = ausklang if i == len(takte_roh) - 1 else takt_s
        takte.append(Takt(i, start, laenge, akkorde, teil, phrase, min(3, ausbau)))

    # --- Melodie mit Auftakten
    melodie = []
    for i, (_a, _teil, _p, mnoten) in enumerate(takte_roh):
        for s, d, g in mnoten:
            melodie.append([i, s, d, g])
    _auftakte(melodie, takte, mel, r_mel, st)
    _keine_tonketten(melodie, takte, mel)
    return mel, takte, melodie


def _auftakte(melodie: list, takte: list, mel: _Melodie, rng: random.Random, st: dict):
    """Vor manchen Phrasen 1–2 Achtel Auftakt, die stufenweise zum ersten Ton der Phrase führen."""
    erste = {}
    for idx, (i, s, _d, _g) in enumerate(melodie):
        if s == 0 and takte[i].phrase >= 0 and (i == 0 or takte[i - 1].phrase != takte[i].phrase) \
                and takte[i].teil in ("A", "B"):
            erste.setdefault(i, idx)
    neu = []
    for i, idx in sorted(erste.items()):
        if i == 0 or rng.random() >= st["auftakt"]:
            continue
        vor = [n for n in melodie if n[0] == i - 1]
        if vor and max(n[1] + n[2] for n in vor) > 12:
            lang = [n for n in vor if n[1] + n[2] > 12]
            if any(n[1] >= 12 for n in lang):
                continue
            for n in lang:  # Schlusston kürzen, damit Platz für den Auftakt ist
                n[2] = 12 - n[1]
        g = melodie[idx][3]
        davor = [n[3] for n in melodie if n[0] == i - 1 and n[1] < 12]
        prev = davor[-1] if davor else None
        if prev is not None and abs(prev - g) > 4:
            continue  # großer Abstand: lieber neu ansetzen als hinüberspringen
        richt = _vz(prev - g) if prev is not None and prev != g else rng.choice((-1, 1))
        if rng.random() < 0.5 and (prev is None or abs(prev - g) >= 2):
            toene = [(12, g + 2 * richt), (14, g + richt)]
        else:
            toene = [(14, g + richt)]
        kette = ([prev] if prev is not None else []) + [x for _s, x in toene] + [g]
        if all(mel.im_bereich(x) for _s, x in toene) and \
                not any(mel.tritonus(a, b) or abs(a - b) > 4 for a, b in zip(kette, kette[1:])):
            neu += [[i - 1, s, 2, x] for s, x in toene]
    melodie.extend(neu)
    melodie.sort(key=lambda n: (n[0], n[1]))


def _keine_tonketten(melodie: list, takte: list, mel: _Melodie):
    """Nie dreimal derselbe Ton hintereinander (so beginnen viele bekannte Lieder) – der mittlere bzw. ein
    schwacher Ton wird zum Nachbarton (Akkordton bevorzugt; starke Zeiten bleiben Akkordtöne)."""
    for i in range(2, len(melodie)):
        a, b, c = melodie[i - 2], melodie[i - 1], melodie[i]
        if not a[3] == b[3] == c[3]:
            continue
        for n, links, rechts in ((b, a, c), (c, b, melodie[i + 1] if i + 1 < len(melodie) else None), (a, None, b)):
            if n[1] % 8 == 0 and takte[n[0]].teil != "schluss" and n is not a:
                continue  # starke Zeit nur ändern, wenn es nicht anders geht
            if takte[n[0]].teil == "schluss":
                continue
            stufe = _akk_bei(takte[n[0]].akkorde, n[1])
            kand = [n[3] + k for k in (1, -1, 2, -2) if mel.im_bereich(n[3] + k)
                    and (n[1] % 8 or _akkordton(n[3] + k, stufe))
                    and all(x is None or (not mel.tritonus(n[3] + k, x[3]) and abs(n[3] + k - x[3]) <= 4)
                            for x in (links, rechts))]
            if kand:
                n[3] = max(kand, key=lambda g: (_akkordton(g, stufe), -abs(g - n[3])))
                break


class _Kontext:
    """Zeitraster, Akkorde und Lautstärkebogen für die Begleitung."""

    def __init__(self, st, takte, grundton, skala, tempo, ausklang, dauer):
        self.st, self.takte, self.grundton, self.skala = st, takte, grundton, skala
        self.tempo, self.ausklang, self.dauer = tempo, ausklang, dauer
        self.schritt = 15.0 / tempo
        self.swing = st["swing"]

    def zeit(self, takt: int, schritt: float) -> float:
        if schritt >= 16 and takt + 1 < len(self.takte) and self.takte[takt + 1].teil != "schluss":
            return self.zeit(takt + 1, schritt - 16)
        if schritt >= 16:
            return self.takte[takt].start + schritt * self.schritt
        schlag, rest = divmod(schritt, 4)
        u = rest / 4
        if self.swing != 0.5:
            u = u * 2 * self.swing if u < 0.5 else self.swing + (u - 0.5) * 2 * (1 - self.swing)
        return self.takte[takt].start + (schlag + u) * 4 * self.schritt

    def pcs(self, stufe: int) -> list:
        return [(self.grundton + self.skala[(stufe + k) % 7]) % 12 for k in (0, 2, 4)]

    def lautbogen(self, takt: int) -> float:
        """Sanfter Bogen über das Stück: leiser Anfang, etwas lauter zum Ende (keine Sprünge)."""
        n = max(1, len(self.takte) - 1)
        u = min(1.0, takt / n)
        b = self.st.get("bogen", 0.12)
        return (1.0 - b) + b * u


def _voicing(pcs: list, lage: tuple, stimmen: int, vorher) -> list:
    """Akkord in enger Lage im Bereich `lage`; mit Vorgänger: so wenig Bewegung wie möglich."""
    kand = []
    for basis in range(lage[0], lage[1] + 1):
        if basis % 12 not in pcs:
            continue
        v, p = [basis], basis
        while len(v) < stimmen:
            p += 1
            if p % 12 in pcs:
                v.append(p)
        if v[-1] <= lage[1] and (stimmen < 3 or set(x % 12 for x in v) >= set(pcs)):
            kand.append(v)
    if not kand:
        kand = [[lage[0] + (pc - lage[0]) % 12 for pc in pcs][:stimmen]]
    if vorher is None or len(vorher) != stimmen:
        mitte = (lage[0] + lage[1]) / 2
        return min(kand, key=lambda v: abs(sum(v) / len(v) - mitte))
    return min(kand, key=lambda v: sum(abs(a - b) for a, b in zip(v, vorher)))


def _bass_ton(pc: int) -> int:
    m = 36 + pc
    return m + 12 if m < 38 else m


def _begleitung(ctx: _Kontext) -> list:
    st, takte = ctx.st, ctx.takte
    noten = []
    dichte = (1.35, 1.0, 0.93, 0.87)  # Vorspiel allein etwas kräftiger, volle Teile etwas zurück
    for spur in st["spuren"]:
        art, inst = spur["art"], spur["instrument"]
        laut, pan, hall = spur.get("laut", 0.5), spur.get("pan", 0.0), spur.get("hall", 0.2)
        vorher, aktiv_seit, zaehler = None, None, 0
        flaechen = []  # (start_zeit, ende_zeit, pcs, ausbau-faktor)
        for takt in takte:
            if takt.teil == "schluss":
                break
            muster = _muster(spur, takt.ausbau)
            if muster is None:
                aktiv_seit = None
                continue
            if aktiv_seit is None:
                aktiv_seit = takt.nr
            seit = takt.nr - aktiv_seit
            einblenden = 0.7 if seit == 0 and takt.nr > 0 else (0.85 if seit == 1 and takt.nr > 1 else 1.0)
            faktor = laut * einblenden * dichte[takt.ausbau] * ctx.lautbogen(takt.nr)
            if art == "flaeche":
                for k, (s, stufe) in enumerate(takt.akkorde):
                    ende = takt.akkorde[k + 1][0] if k + 1 < len(takt.akkorde) else 16
                    flaechen.append([ctx.zeit(takt.nr, s), ctx.zeit(takt.nr, ende), tuple(ctx.pcs(stufe)), faktor])
                continue
            for s, d in _anschlaege(muster):
                zeichen = muster[s]
                stufe = _akk_bei(takt.akkorde, s)
                pcs = ctx.pcs(stufe)
                t0 = ctx.zeit(takt.nr, s)
                bis = ctx.zeit(takt.nr, s + (spur.get("laenge") or d)) - t0
                laenge = bis * 0.92
                if art == "schlag":
                    nr = TROMMELN[inst]
                    if inst == "tick" and zaehler % 2:
                        nr += 1
                    zaehler += 1
                    noten.append(Note(t0, nr, 0.1, inst, faktor * SCHLAG_STAERKE.get(zeichen, 0.78), "schlagzeug",
                                      pan, hall))
                elif art == "bass":
                    wurzel = _bass_ton(pcs[0])
                    neu_akkord = any(a == s for a, _ in takt.akkorde)
                    ton = {"R": wurzel, "F": wurzel + 7, "O": wurzel + 12}.get(zeichen, wurzel)
                    if neu_akkord:
                        ton = wurzel
                    if ton > 55:
                        ton -= 12
                    if not spur.get("laenge"):  # gebunden: klingt aus, während der nächste Ton kommt (kein Loch)
                        laenge = max(laenge, bis - 0.03)
                    noten.append(Note(t0, ton, laenge, inst, faktor * (0.9 if s % 8 else 1.0), "bass", 0.0, 0.05))
                elif art == "akkord":
                    v = _voicing(pcs, spur["lage"], spur.get("stimmen", 3), vorher)
                    vorher = v
                    for ton in v:
                        noten.append(Note(t0, ton, laenge, inst, faktor * (0.85 if zeichen == "o" else 1.0),
                                          "akkord", pan, hall))
                elif art == "arpeggio":
                    toene = [x for x in range(spur["lage"][0], spur["lage"][1] + 1) if x % 12 in pcs]
                    ton = toene[min(int(zeichen), len(toene) - 1)]
                    p = pan * (1 if zaehler % 2 == 0 else -1) if spur.get("wechsel") else pan
                    zaehler += 1
                    lang = (ctx.zeit(takt.nr, s + d) - t0) * (1.0 if inst in ("glocke", "glas") else 0.95)
                    noten.append(Note(t0, ton, lang, inst, faktor * (0.9 if s % 4 else 1.0), "arpeggio", p, hall))
        if art == "flaeche" and flaechen:
            zusammen = [flaechen[0]]
            for f in flaechen[1:]:  # gleicher Akkord weiter: ein langer Ton
                letzte = zusammen[-1]
                if f[2] == letzte[2] and abs(f[0] - letzte[1]) < 1e-6:
                    letzte[1] = f[1]
                else:
                    zusammen.append(f)
            vorher = None
            for t0, t1, pcs, faktor in zusammen:
                v = _voicing(list(pcs), spur["lage"], spur.get("stimmen", 3), vorher)
                vorher = v
                for ton in v:
                    noten.append(Note(t0, ton, t1 - t0 + 0.04, inst, faktor, "flaeche", 0.0, hall))
    return noten


def _schluss(ctx: _Kontext) -> list:
    """Schlussakkord: Fläche, Bass, gebrochener Akkord (Glanz), ein weicher Schlag."""
    st, letzter = ctx.st, ctx.takte[-1]
    t0, lang = letzter.start, ctx.ausklang
    pcs = ctx.pcs(0)
    noten = []
    flaeche = next((s for s in st["spuren"] if s["art"] == "flaeche"), None)
    lage = flaeche["lage"] if flaeche else (52, 71)
    laut_f = (flaeche or {}).get("laut", 0.2)
    for ton in _voicing(pcs, lage, 4, None):
        noten.append(Note(t0, ton, lang, "flaeche", laut_f * 0.8, "flaeche", 0.0, 0.5))
    bass = next((s for s in st["spuren"] if s["art"] == "bass"), {"laut": 0.4})
    noten.append(Note(t0, _bass_ton(pcs[0]), lang, "bass", bass["laut"] * 0.9, "bass", 0.0, 0.05))
    glanz = st["glanz"]
    toene = [x for x in range(67, 90) if x % 12 in pcs][:4]
    for k, ton in enumerate(toene):
        dt = 0.07 * k
        if t0 + dt >= ctx.dauer - 0.02:  # ganz kurze Stücke: nichts nach dem Ende
            break
        noten.append(Note(t0 + dt, ton, max(0.2, lang - dt), glanz, 0.16 - 0.015 * k, "glanz",
                          (-0.25, -0.08, 0.08, 0.25)[k], 0.55))
    for spur in st["spuren"]:
        if spur["art"] == "schlag" and spur["instrument"] in ("kick", "schellen") and _muster(spur, letzter.ausbau):
            noten.append(Note(t0, TROMMELN[spur["instrument"]], 0.1, spur["instrument"], spur["laut"] * 0.85,
                              "schlagzeug", spur.get("pan", 0.0), spur.get("hall", 0.2)))
    return noten


def _menschlich(noten: list, takte: list, rng: random.Random) -> list:
    """Ganz kleine Schwankungen in Zeit und Stärke – klingt weniger nach Maschine (bleibt fest pro Seed)."""
    ende_letzter = takte[-1].start
    out = []
    for n in noten:
        if n.zeit >= ende_letzter - 1e-6:
            out.append(n)
            continue
        streu = 0.0015 if n.rolle == "schlagzeug" else 0.003
        dt = max(-2 * streu, min(2 * streu, rng.gauss(0.0, streu)))
        st = n.staerke * max(0.9, min(1.1, 1.0 + rng.gauss(0.0, 0.04)))
        out.append(n._replace(zeit=max(0.0, n.zeit + dt), staerke=st))
    return out


def noten(stimmung: str, dauer: float, seed=STANDARD_SEED) -> list:
    """Alle Noten: [Note(zeit, ton, laenge, instrument, staerke, rolle, pan, hall)], nach Zeit sortiert."""
    return plan(stimmung, dauer, seed).noten


# ------------------------------------------------------------------------------------------------ Klang
def _huelle(n: int, angriff: int, halten: int, freigabe: int) -> np.ndarray:
    """Weicher Anstieg (Kosinus), halten bis `halten`, dann Ausklingen (Kosinus) über `freigabe` Samples."""
    e = np.ones(n)
    a = max(1, min(angriff, n))
    e[:a] = 0.5 - 0.5 * np.cos(np.pi * np.arange(a) / a)
    if halten < n:
        r = max(1, freigabe)
        k = min(r, n - halten)
        e[halten:halten + k] *= 0.5 + 0.5 * np.cos(np.pi * np.arange(k) / r)
        e[halten + k:] = 0.0
    return e


def _band_rauschen(n: int, seed: int, mitte: float, breite_okt: float) -> np.ndarray:
    """Rauschen, auf ein Frequenzband um `mitte` (Hz) gefiltert (Gauß-Glocke über Oktaven)."""
    rs = np.random.RandomState(seed)
    x = rs.standard_normal(n)
    spek = np.fft.rfft(x)
    f = np.fft.rfftfreq(n, 1.0 / RATE)
    okt = np.log2(np.maximum(f, 1.0) / mitte)
    spek *= np.exp(-0.5 * (okt / breite_okt) ** 2)
    y = np.fft.irfft(spek, n)
    return y / max(1e-9, np.abs(y).max())


class _Synth:
    """Die Instrumente. Jeder Klang wird einmal berechnet und dann wiederverwendet (gleiche Note = gleicher Klang)."""

    def __init__(self, st: dict):
        self.st = st
        self.cache = {}
        self.tabellen = {}

    def klang(self, inst: str, ton: int, laenge: float) -> np.ndarray:
        n_ton = max(16, int(round(laenge * RATE)))
        if inst in TROMMELN:
            n_ton = 0
        key = (inst, ton, n_ton)
        if key not in self.cache:
            self.cache[key] = getattr(self, "_" + inst)(ton, n_ton).astype(np.float32)
        return self.cache[key]

    # --- Zupfen: Karplus-Strong (Saite = Verzögerung + Dämpfung), im Frequenzbereich gelöst
    def _zupf(self, midi: int, n_ton: int) -> np.ndarray:
        hell = self.st.get("hell", 0.45)
        key = ("zupf_roh", midi)
        if key not in self.cache:
            f = _hz(midi)
            t60 = min(2.6, max(0.35, 1.5 * (196.0 / f) ** 0.45))
            n = int(min(3.0, 1.25 * t60) * RATE)
            p = RATE / f
            m = int(math.ceil(p))
            u = np.arange(m) / p
            beta = 0.27
            dreieck = np.where(u < beta, u / beta, (1 - u) / (1 - beta))
            rs = np.random.RandomState(1000 + midi)
            x = np.zeros(n)
            x[:m] = dreieck - dreieck.mean() + 0.12 * rs.standard_normal(m)
            spek = np.fft.rfft(x)
            w = 2 * np.pi * np.arange(len(spek)) / n
            a = 0.1 + 0.12 * (1 - hell)
            g = (1 - 2 * a) + 2 * a * np.cos(w)
            rho = 10 ** (-3.0 / (f * t60))
            fc = 1400 + 3000 * hell
            weich = 1.0 / (1.0 + (w * RATE / (2 * np.pi) / fc) ** 2)
            y_spek = spek * weich / (1.0 - rho * g * np.exp(-1j * w * p))
            y_spek[0] = 0
            y = np.fft.irfft(y_spek, n)
            y[: int(0.0015 * RATE)] *= np.linspace(0, 1, int(0.0015 * RATE))
            self.cache[key] = y / max(1e-9, np.abs(y).max())
        roh = self.cache[key]
        n = min(len(roh), n_ton + int(0.08 * RATE))
        return roh[:n] * _huelle(n, 1, n_ton, int(0.08 * RATE))

    # --- Marimba: Grundton + 4-facher Oberton (schnell weg) + kurzer Anschlag
    def _holz(self, midi: int, n_ton: int) -> np.ndarray:
        f = _hz(midi)
        tau = min(0.8, max(0.14, 0.5 * (262.0 / f) ** 0.7))
        n = int(min(3.5, 5 * tau) * RATE)
        t = np.arange(n) / RATE
        y = np.sin(2 * np.pi * f * t) * np.exp(-t / tau)
        y += 0.2 * np.sin(2 * np.pi * 3.93 * f * t + 0.3) * np.exp(-t / (0.18 * tau))
        if 9.2 * f < 9000:
            y += 0.05 * np.sin(2 * np.pi * 9.2 * f * t) * np.exp(-t / 0.012)
        y *= _huelle(n, int(0.0015 * RATE), n, 1)
        if n_ton + int(0.25 * RATE) < n:  # lange Pause danach: nach dem Ton sanft abdämpfen
            y *= _huelle(n, 1, n_ton + int(0.25 * RATE), int(0.15 * RATE))
        return y / max(1e-9, np.abs(y).max())

    # --- Glocke / Celesta (FM): Modulator 4:1, Index klingt schnell ab → weiches „Ding“
    def _fm(self, midi, n_ton, verh, index, t_index, t_ampl, nach):
        f = _hz(midi)
        n = int(min(n_ton / RATE + nach, 5 * t_ampl, 6.0) * RATE)
        n = max(n, int(0.05 * RATE))
        t = np.arange(n) / RATE
        mod = index * np.exp(-t / t_index) * np.sin(2 * np.pi * verh * f * t)
        y = np.sin(2 * np.pi * f * t + mod) * np.exp(-t / t_ampl)
        y += 0.12 * np.sin(4 * np.pi * f * t) * np.exp(-t / (0.4 * t_ampl))
        y *= _huelle(n, int(0.002 * RATE), max(1, n - int(0.25 * RATE)), int(0.25 * RATE))
        return y / max(1e-9, np.abs(y).max())

    def _glocke(self, midi: int, n_ton: int) -> np.ndarray:
        f = _hz(midi)
        return self._fm(midi, n_ton, 4.0, 0.9, 0.09, min(2.2, max(0.45, 1.1 * (523.0 / f) ** 0.5)), 0.5)

    def _glas(self, midi: int, n_ton: int) -> np.ndarray:
        f = _hz(midi)
        return self._fm(midi, n_ton, 2.0, 0.55, 0.2, min(3.0, max(0.6, 1.6 * (523.0 / f) ** 0.5)), 0.8)

    # --- Bass: weicher Grundton mit etwas 2. und 3. Teilton am Anfang
    def _bass(self, midi: int, n_ton: int) -> np.ndarray:
        f = _hz(midi)
        n = n_ton + int(0.09 * RATE)
        t = np.arange(n) / RATE
        ph = 2 * np.pi * f * t
        y = np.sin(ph) + (0.16 + 0.16 * np.exp(-t / 0.35)) * np.sin(2 * ph) \
            + (0.07 + 0.08 * np.exp(-t / 0.15)) * np.sin(3 * ph) + 0.03 * np.sin(4 * ph)
        y *= 0.78 + 0.22 * np.exp(-t / 0.3)
        y *= _huelle(n, int(0.007 * RATE), n_ton, int(0.08 * RATE))
        return y / max(1e-9, np.abs(y).max())

    # --- Fläche: zwei leicht verstimmte, weiche Sägezähne (Wellentabelle) → links/rechts
    def _tabelle(self, midi: int) -> np.ndarray:
        if midi not in self.tabellen:
            f = _hz(midi)
            fc = 900 + 900 * self.st.get("hell", 0.45)
            ph = 2 * np.pi * np.arange(4096) / 4096
            tab = np.zeros(4096)
            k = 1
            while k * f < 8000:
                tab += np.sin(k * ph) / k ** 1.15 / math.sqrt(1 + (k * f / fc) ** 4)
                k += 1
            self.tabellen[midi] = np.append(tab / np.abs(tab).max(), tab[0] / np.abs(tab).max())
        return self.tabellen[midi]

    def _flaeche(self, midi: int, n_ton: int) -> np.ndarray:
        spur = next((s for s in self.st["spuren"] if s["art"] == "flaeche"), {})
        angriff, freigabe = spur.get("angriff", 0.35), spur.get("freigabe", 0.9)
        n = n_ton + int(freigabe * RATE)
        tab = self._tabelle(midi)
        f = _hz(midi)
        out = np.zeros((n, 2))
        rs = np.random.RandomState(500 + midi)
        for k, cent in enumerate((-6.0, 6.0)):
            phase = (rs.random_sample() + np.arange(n) * (f * 2 ** (cent / 1200) / RATE)) % 1.0
            idx = phase * 4096
            i0 = idx.astype(np.int64)
            frac = idx - i0
            v = tab[i0] * (1 - frac) + tab[i0 + 1] * frac
            out[:, k] += 0.65 * v
            out[:, 1 - k] += 0.35 * v
        e = _huelle(n, int(min(angriff, max(0.05, n_ton / RATE * 0.5)) * RATE), n_ton, int(freigabe * RATE))
        t = np.arange(n) / RATE
        e *= 1.0 + 0.04 * np.sin(2 * np.pi * 0.23 * t + midi)
        return out * e[:, None] / 2.0

    # --- Schlagzeug (alles weich, kurz, ohne harte Spitzen)
    def _kick(self, _ton, _n) -> np.ndarray:
        n = int(0.42 * RATE)
        t = np.arange(n) / RATE
        phase = 2 * np.pi * (46 * t + 64 * 0.035 * (1 - np.exp(-t / 0.035)))
        y = np.sin(phase) * np.exp(-t / 0.2)
        y += 0.06 * _band_rauschen(n, 36, 1200, 0.8) * np.exp(-t / 0.004)
        y *= _huelle(n, int(0.002 * RATE), n, 1)
        return y / np.abs(y).max()

    def _klatsch(self, _ton, _n) -> np.ndarray:
        n = int(0.25 * RATE)
        t = np.arange(n) / RATE
        r = _band_rauschen(n, 39, 1100, 0.6)
        e = np.zeros(n)
        for k, (dt, a) in enumerate(((0.0, 0.8), (0.009, 0.9), (0.018, 1.0))):
            tt = np.maximum(0.0, t - dt)
            e += a * (t >= dt) * np.exp(-tt / (0.007 if k < 2 else 0.05))
        y = r * e * _huelle(n, int(0.001 * RATE), n, 1)
        return y / np.abs(y).max()

    def _schnips(self, _ton, _n) -> np.ndarray:
        n = int(0.12 * RATE)
        t = np.arange(n) / RATE
        y = _band_rauschen(n, 37, 2200, 0.5) * np.exp(-t / 0.012)
        y += 0.35 * np.sin(2 * np.pi * 1750 * t) * np.exp(-t / 0.018)
        y *= _huelle(n, int(0.0018 * RATE), n, 1)
        return y / np.abs(y).max()

    def _shaker(self, _ton, _n) -> np.ndarray:
        n = int(0.14 * RATE)
        t = np.arange(n) / RATE
        y = _band_rauschen(n, 70, 6500, 0.55) * np.exp(-t / 0.035)
        y *= _huelle(n, int(0.008 * RATE), n, 1)
        return y / np.abs(y).max()

    def _schellen(self, _ton, _n) -> np.ndarray:
        n = int(0.3 * RATE)
        t = np.arange(n) / RATE
        y = np.zeros(n)
        for dt, a in ((0.0, 1.0), (0.007, 0.6), (0.015, 0.35)):
            tt = np.maximum(0.0, t - dt)
            an = t >= dt
            for k, fr in enumerate((4100, 5300, 6700, 7900, 9200)):
                y += an * a * np.sin(2 * np.pi * fr * tt + k) * np.exp(-tt / 0.07) / (1 + 0.3 * k)
        y += 0.4 * _band_rauschen(n, 83, 7000, 0.5) * np.exp(-t / 0.02)
        y *= _huelle(n, int(0.001 * RATE), n, 1)
        return y / np.abs(y).max()

    def _tick(self, ton, _n) -> np.ndarray:
        n = int(0.1 * RATE)
        t = np.arange(n) / RATE
        fr = 1250.0 if ton == TROMMELN["tick"] else 950.0
        y = np.sin(2 * np.pi * fr * t) * np.exp(-t / 0.018)
        y += 0.2 * np.sin(2 * np.pi * 2.7 * fr * t) * np.exp(-t / 0.006)
        y *= _huelle(n, int(0.0015 * RATE), n, 1)
        return y / np.abs(y).max()

    def _tom(self, _ton, _n) -> np.ndarray:
        n = int(0.6 * RATE)
        t = np.arange(n) / RATE
        phase = 2 * np.pi * (92 * t + 92 * 0.25 * 0.06 * (1 - np.exp(-t / 0.06)))
        y = np.sin(phase) * np.exp(-t / 0.28) + 0.15 * _band_rauschen(n, 45, 400, 0.7) * np.exp(-t / 0.03)
        y *= _huelle(n, int(0.002 * RATE), n, 1)
        return y / np.abs(y).max()


def _hall_ir(nachhall: float, seed: int) -> np.ndarray:
    """Eigene, berechnete Raumantwort (Stereo): Rauschen, das ausklingt – Höhen schneller als Tiefen."""
    n = int(min(3.2, 1.15 * nachhall) * RATE)
    rs = np.random.RandomState(seed)
    t = np.arange(n) / RATE
    lang = rs.standard_normal((n, 2)) * (10 ** (-3 * t / nachhall))[:, None]
    kurz = rs.standard_normal((n, 2)) * (10 ** (-3 * t / (0.45 * nachhall)))[:, None]
    f = np.fft.rfftfreq(n, 1.0 / RATE)
    tief = 1.0 / np.sqrt(1 + (f / 2500.0) ** 4)
    hoch = np.sqrt(np.maximum(0.0, 1 - tief ** 2)) / np.sqrt(1 + (f / 9000.0) ** 2)
    ir = np.fft.irfft(np.fft.rfft(lang, axis=0) * tief[:, None] + np.fft.rfft(kurz, axis=0) * hoch[:, None], n, axis=0)
    a = int(0.006 * RATE)
    ir[:a] *= np.linspace(0, 1, a)[:, None]
    ir = np.vstack([np.zeros((int(0.016 * RATE), 2)), ir])
    ir = ir @ np.array([[0.8, 0.3], [0.3, 0.8]])  # Kanäle teilweise gemeinsam: mäßige Breite, gut in Mono
    return ir / np.sqrt((ir ** 2).sum(axis=0) + 1e-12)


def _eq_kurve(f: np.ndarray) -> np.ndarray:
    """Platz für die Stimme: Tiefstes weg, 1–4 kHz leicht abgesenkt (Mitte -4 dB bei 2 kHz), Höhen weicher."""
    x = f / 35.0
    g = x ** 2 / np.sqrt(1 + x ** 4)
    okt = np.log2(np.maximum(f, 1.0) / 2000.0)
    g_db = -4.0 * np.exp(-0.5 * (okt / 0.9) ** 2)
    g_db += -5.0 / (1 + np.exp(-4 * np.log2(np.maximum(f, 1.0) / 9000.0)))
    return g * 10 ** (g_db / 20)


# ------------------------------------------------------------------------------------------------ Lautheit, Spitzen
_K1 = ((1.53512485958697, -2.69169618940638, 1.19839281085285), (1.0, -1.69065929318241, 0.73248077421585))
_K2 = ((1.0, -2.0, 1.0), (1.0, -1.99004745483398, 0.99007225036621))


def _k_energie(x: np.ndarray, block: int, hop: int) -> np.ndarray:
    """Mittlere Energie nach K-Bewertung (ITU-R BS.1770, 48 kHz) in Blöcken, über die Kanäle summiert.
    Das K-Filter wirkt als Frequenzgang auf das ganze Signal (Kanal für Kanal, spart Speicher)."""
    x = np.asarray(x)
    x = x[:, None] if x.ndim == 1 else x
    n = len(x)
    if n == 0:
        return np.zeros(0)
    nfft = _fft_laenge(n + RATE // 2)
    z = np.exp(-2j * np.pi * np.arange(nfft // 2 + 1) / nfft)
    h = np.ones_like(z)
    for b, a in (_K1, _K2):
        h *= (b[0] + b[1] * z + b[2] * z * z) / (a[0] + a[1] * z + a[2] * z * z)
    block = min(block, n)
    starts = np.arange(0, n - block + 1, hop)
    summe = np.zeros(len(starts))
    for k in range(x.shape[1]):
        y = np.fft.irfft(np.fft.rfft(x[:, k].astype(np.float64), nfft) * h, nfft)[:n]
        y *= y
        cs = np.concatenate([[0.0], np.cumsum(y)])
        summe += (cs[starts + block] - cs[starts]) / block
    return summe


def lautheit(x) -> float:
    """Integrierte Lautheit in LUFS (ITU-R BS.1770-4: K-Filter, 400-ms-Blöcke, absolutes + relatives Gate)."""
    z = _k_energie(x, int(0.4 * RATE), int(0.1 * RATE))
    lk = -0.691 + 10 * np.log10(np.maximum(z, 1e-30))
    z = z[lk > -70]
    if not len(z):
        return -math.inf
    rel = -0.691 + 10 * math.log10(z.mean()) - 10
    z = z[-0.691 + 10 * np.log10(z) > rel]
    return -0.691 + 10 * math.log10(z.mean())


def kurzzeit_lautheit(x, fenster: float = 3.0, schritt: float = 0.5) -> np.ndarray:
    """Lautheit (LUFS) in gleitenden Fenstern (Standard 3 s wie „short-term“), alle `schritt` Sekunden."""
    if len(x) < int(fenster * RATE):
        return np.array([])
    return -0.691 + 10 * np.log10(np.maximum(_k_energie(x, int(fenster * RATE), int(schritt * RATE)), 1e-30))


def _spitzen_huelle(x: np.ndarray) -> np.ndarray:
    """Betrag je Abtastpunkt inkl. der Werte dazwischen (4-fach überabgetastet, Fenster-sinc mit 16 Stützstellen),
    Maximum über die Kanäle."""
    x = np.asarray(x)
    x = x[:, None] if x.ndim == 1 else x
    huelle = np.abs(x).max(axis=1).astype(np.float64)
    j = np.arange(-7, 9)
    for phi in (0.25, 0.5, 0.75):
        c = np.sinc(phi - j) * (0.5 + 0.5 * np.cos(np.pi * (phi - j) / 8.5))
        c /= c.sum()
        for k in range(x.shape[1]):
            np.maximum(huelle, np.abs(np.convolve(x[:, k], c[::-1], mode="full")[8:8 + len(x)]), out=huelle)
    return huelle


def echte_spitze(x) -> float:
    """Höchste Spitze in dBFS inkl. Zwischenwerten (wie „true peak“)."""
    return 20 * math.log10(max(float(_spitzen_huelle(x).max()), 1e-12))


def _gleit_min(x: np.ndarray, w: int) -> np.ndarray:
    """Minimum über ein zentriertes Fenster der Breite w (ungerade) in O(n) (van Herk / Gil-Werman)."""
    h = w // 2
    n = len(x)
    p = np.concatenate([np.full(h, np.inf), x, np.full(h, np.inf)])
    m = -(-len(p) // w) * w
    p = np.concatenate([p, np.full(m - len(p) + w, np.inf)])
    bl = p.reshape(-1, w)
    vor = np.minimum.accumulate(bl, axis=1).ravel()
    rueck = np.minimum.accumulate(bl[:, ::-1], axis=1)[:, ::-1].ravel()
    i = np.arange(n)
    return np.minimum(rueck[i], vor[i + w - 1])


def _begrenzer(x: np.ndarray, grenze: float) -> np.ndarray:
    """Weicher Spitzenbegrenzer mit Vorausschau: senkt nur kurz um die seltenen Spitzen herum ab."""
    huelle = _spitzen_huelle(x)
    if huelle.max() <= grenze:
        return x
    noetig = np.minimum(0.0, 20 * np.log10(grenze / np.maximum(huelle, 1e-12)))
    if noetig.min() >= 0:
        return x
    h = int(0.002 * RATE)
    g = _gleit_min(noetig, 2 * h + 1)
    idx = np.arange(len(g), dtype=np.float64)
    a = 6.0 / (0.004 * RATE)       # vorausschauend: 6 dB in 4 ms
    g = np.minimum.accumulate((g + a * idx)[::-1])[::-1] - a * idx
    r = 6.0 / (0.15 * RATE)        # zurück: 6 dB in 150 ms
    g = np.minimum.accumulate(g - r * idx) + r * idx
    k = np.ones(h + 1) / (h + 1)   # Ecken runden (bleibt unter dem Nötigen, dank Halten)
    g = np.convolve(np.concatenate([np.full(h, g[0]), g, np.full(h, g[-1])]), k, mode="same")[h:h + len(g)]
    x *= (10 ** (g / 20))[:, None]  # an Ort und Stelle (spart Speicher)
    return x


def _normalisieren(y: np.ndarray) -> np.ndarray:
    """Auf ZIEL_LUFS bringen, Spitzen (inkl. Zwischenwerte) unter SPITZE_DB halten. Ändert y an Ort und Stelle."""
    lk = lautheit(y)
    if not math.isfinite(lk):
        return y
    y *= 10 ** ((ZIEL_LUFS - lk) / 20)
    grenze = 10 ** (SPITZE_DB / 20)
    lauter = True
    for _ in range(4):
        y = _begrenzer(y, grenze)
        korr = ZIEL_LUFS - lautheit(y)
        lauter = False
        if abs(korr) < 0.05:
            break
        y *= 10 ** (korr / 20)
        lauter = korr > 0
        if not lauter:
            break
    if lauter:
        y = _begrenzer(y, grenze)
    return y


# ------------------------------------------------------------------------------------------------ Erzeugen
def _rendern(p: Plan) -> np.ndarray:
    st = STIMMUNGEN[p.stimmung]
    n = int(round(p.dauer * RATE))
    synth = _Synth(st)
    trocken = np.zeros((n, 2), dtype=np.float32)  # float32 reicht zum Summieren (Rauschen um -140 dB)
    hall = np.zeros((n, 2), dtype=np.float32)
    for note in p.noten:
        sig = synth.klang(note.instrument, note.ton, note.laenge)
        s0 = int(round(note.zeit * RATE))
        if s0 >= n:
            continue
        e0 = min(n, s0 + len(sig))
        teil = sig[: e0 - s0]
        winkel = (max(-1.0, min(1.0, note.pan)) + 1) * math.pi / 4
        gl, gr = math.cos(winkel) * math.sqrt(2) * note.staerke, math.sin(winkel) * math.sqrt(2) * note.staerke
        if teil.ndim == 2:
            trocken[s0:e0, 0] += teil[:, 0] * gl
            trocken[s0:e0, 1] += teil[:, 1] * gr
            if note.hall:
                hall[s0:e0, 0] += teil[:, 0] * (gl * note.hall)
                hall[s0:e0, 1] += teil[:, 1] * (gr * note.hall)
        else:
            trocken[s0:e0, 0] += teil * gl
            trocken[s0:e0, 1] += teil * gr
            if note.hall:
                hall[s0:e0, 0] += teil * (gl * note.hall)
                hall[s0:e0, 1] += teil * (gr * note.hall)
    nachhall, nass = st["hall"]
    ir = _hall_ir(nachhall, _zahl("hall", p.stimmung) % (2 ** 32))
    nfft = _fft_laenge(n + len(ir))
    eq = _eq_kurve(np.fft.rfftfreq(nfft, 1.0 / RATE))
    y = np.empty((n, 2))
    for k in range(2):  # Kanal für Kanal: Hall falten, Klang-EQ, zurück (spart Speicher)
        nass_spek = np.fft.rfft(hall[:, k].astype(np.float64), nfft)
        nass_spek *= np.fft.rfft(ir[:, k], nfft)
        nass_spek *= nass * 4.0
        nass_spek += np.fft.rfft(trocken[:, k].astype(np.float64), nfft)
        nass_spek *= eq
        y[:, k] = np.fft.irfft(nass_spek, nfft)[:n]
        del nass_spek
    del trocken, hall
    # Ausblenden am Ende, ganz kurz einblenden am Anfang (kein Knacken)
    aus = min(int(AUSBLENDEN * RATE), int(0.6 * n))
    if aus > 1:
        y[n - aus:] *= (0.5 + 0.5 * np.cos(np.pi * np.arange(aus) / (aus - 1)))[:, None]
    ein = min(int(0.003 * RATE), n)
    y[:ein] *= np.linspace(0, 1, ein)[:, None]
    return _normalisieren(y)


def erzeuge_musik(stimmung: str, dauer: float, seed=STANDARD_SEED) -> np.ndarray:
    """Musik als numpy-Array (n, 2) float32, 48000 Hz, n = round(dauer * 48000); etwa -20 LUFS, Spitzen <= -3 dBFS."""
    p = plan(stimmung, dauer, seed)
    y = _rendern(p)
    return np.ascontiguousarray(y, dtype=np.float32)


def schreibe_wav(pfad, ton: np.ndarray):
    """WAV, 16 Bit, Stereo, 48000 Hz (nur Standardbibliothek)."""
    ton = np.asarray(ton)
    ton = ton[:, None] if ton.ndim == 1 else ton
    pcm = np.clip(np.round(ton * 32767.0), -32768, 32767).astype("<i2")
    with wave.open(str(pfad), "wb") as w:
        w.setnchannels(ton.shape[1])
        w.setsampwidth(2)
        w.setframerate(RATE)
        w.writeframes(pcm.tobytes())


def zahl_de(x: float, stellen: int = 1) -> str:
    return f"{x:.{stellen}f}".replace(".", ",")


# ------------------------------------------------------------------------------------------------ Bild zum Prüfen
FARBEN = {"melodie": (235, 92, 70), "doppel": (245, 170, 140), "bass": (70, 125, 225), "flaeche": (110, 190, 120),
          "akkord": (80, 175, 165), "arpeggio": (175, 125, 215), "glanz": (235, 200, 80)}
TEIL_NAMEN = {"intro": "Vorspiel", "A": "A", "B": "B", "zwischen": "Zwischen", "anhang": "Anhang", "kurz": "kurz",
              "schluss": "Schluss"}
TEIL_KURZ = {"intro": "V", "A": "A", "B": "B", "zwischen": "Z", "anhang": "+", "kurz": "K", "schluss": "S"}


def _akkord_name(p: Plan, stufe: int) -> str:
    skala = MODI[p.modus]
    terz = (skala[(stufe + 2) % 7] - skala[stufe]) % 12
    quinte = (skala[(stufe + 4) % 7] - skala[stufe]) % 12
    roem = ("I", "II", "III", "IV", "V", "VI", "VII")[stufe]
    return roem.lower() + "°" if quinte == 6 else (roem if terz == 4 else roem.lower())


def _farbskala(u: np.ndarray) -> np.ndarray:
    stops = np.array([0.0, 0.25, 0.5, 0.75, 1.0])
    farben = np.array([(8, 8, 16), (45, 18, 95), (175, 45, 100), (250, 140, 45), (255, 248, 190)], dtype=float)
    u = np.clip(u, 0, 1)
    return np.stack([np.interp(u, stops, farben[:, k]) for k in range(3)], axis=-1).astype(np.uint8)


def zeichne_bild(pfad, p: Plan, ton: np.ndarray):
    """PNG zum Prüfen: Spektrogramm (mit Sprachbereich 1–4 kHz), Klavierrolle mit Takten/Akkorden, Schlagzeug,
    Lautheit (3 s und 0,4 s) und Spitzen."""
    from PIL import Image, ImageDraw, ImageFont

    def schrift(groesse):
        for name in ("DejaVuSans.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"):
            try:
                return ImageFont.truetype(name, groesse)
            except OSError:
                pass
        try:
            return ImageFont.load_default(size=groesse)
        except TypeError:  # altes Pillow
            return ImageFont.load_default()

    f_klein, f_mittel = schrift(12), schrift(15)
    breite, links, rechts = 1500, 64, 16
    w = breite - links - rechts
    h_kopf, h_spek, h_rolle, h_trommel, h_laut = 54, 260, 380, 96, 150
    hoehe = h_kopf + h_spek + h_rolle + h_trommel + h_laut + 5 * 10
    img = Image.new("RGB", (breite, hoehe), (250, 250, 247))
    d = ImageDraw.Draw(img, "RGBA")
    dauer = len(ton) / RATE

    def x_von(t):
        return links + w * t / dauer

    # Kopf
    lk, sp = lautheit(ton), echte_spitze(ton)
    d.text((links, 8), f"Musik „{p.stimmung}“ · Seed „{p.seed}“ · {zahl_de(dauer, 2)} s", fill=(20, 20, 20),
           font=f_mittel)
    teile = " ".join(TEIL_KURZ[t.teil] for t in p.takte)
    d.text((links, 30), f"{zahl_de(p.tempo)} BPM · {p.tonart} · {len(p.takte)} Takte ({teile}) · Melodie: "
                        f"{p.melodie_instrument} · {zahl_de(lk)} LUFS · Spitze {zahl_de(sp)} dBFS · Ausklang "
                        f"{zahl_de(p.ausklang)} s", fill=(60, 60, 60), font=f_klein)

    # Spektrogramm (log. Frequenz 40 Hz – 16 kHz)
    y0 = h_kopf + 10
    mono = ton.astype(np.float64).mean(axis=1)
    fen = 4096
    mitte = ((np.arange(w) + 0.5) * len(mono) / w).astype(int)
    pad = np.concatenate([np.zeros(fen // 2), mono, np.zeros(fen // 2)])
    rahmen = np.stack([pad[m:m + fen] for m in mitte]) * np.hanning(fen)
    mag = 20 * np.log10(np.abs(np.fft.rfft(rahmen, axis=1)) / (fen / 4) + 1e-9)
    fmin, fmax = 40.0, 16000.0
    zeilen = fmin * (fmax / fmin) ** (1 - np.arange(h_spek) / (h_spek - 1))
    bins = zeilen * fen / RATE
    lo_bin = np.floor(bins).astype(int)
    frac = bins - lo_bin
    spek = mag[:, lo_bin] * (1 - frac) + mag[:, np.minimum(lo_bin + 1, mag.shape[1] - 1)] * frac  # (w, h)
    oben = spek.max()
    farben = _farbskala((spek.T - (oben - 80)) / 80)
    img.paste(Image.fromarray(farben, "RGB"), (links, y0))
    for fr, name in ((100, "100"), (1000, "1k"), (4000, "4k"), (10000, "10k")):
        yy = y0 + (h_spek - 1) * (1 - math.log(fr / fmin) / math.log(fmax / fmin))
        d.line([(links, yy), (links + w, yy)], fill=(255, 255, 255, 90 if fr in (1000, 4000) else 40),
               width=1)
        d.text((8, yy - 7), f"{name} Hz", fill=(60, 60, 60), font=f_klein)
    d.text((links + 6, y0 + 4), "Spektrogramm (Linien bei 1 und 4 kHz: Sprachbereich)", fill=(255, 255, 255),
           font=f_klein)

    # Klavierrolle
    y1 = y0 + h_spek + 10
    d.rectangle([links, y1, links + w, y1 + h_rolle], fill=(255, 255, 255), outline=(200, 200, 200))
    tonhoehen = [n.ton for n in p.noten if n.rolle != "schlagzeug"]
    t_lo, t_hi = min(tonhoehen) - 2, max(tonhoehen) + 2
    oben_rand = 22

    def y_ton(m):
        return y1 + oben_rand + (h_rolle - oben_rand - 4) * (1 - (m - t_lo) / (t_hi - t_lo))

    for m in range(t_lo, t_hi + 1):
        if m % 12 == 0:
            d.line([(links, y_ton(m)), (links + w, y_ton(m))], fill=(225, 225, 235), width=1)
            d.text((8, y_ton(m) - 7), f"C{m // 12 - 1}", fill=(90, 90, 90), font=f_klein)
    teil_vor = None
    for t in p.takte:
        x = x_von(t.start)
        neu_teil = t.teil != teil_vor or (t.phrase >= 0 and t.nr and p.takte[t.nr - 1].phrase != t.phrase)
        d.line([(x, y1), (x, y1 + h_rolle)], fill=(120, 120, 140) if neu_teil else (215, 215, 222),
               width=2 if neu_teil else 1)
        namen = "/".join(_akkord_name(p, s) for _s, s in t.akkorde)
        d.text((x + 3, y1 + 4), namen, fill=(40, 40, 90), font=f_klein)
        if t.teil != teil_vor:
            d.text((x + 3, y1 + h_rolle - 16), TEIL_NAMEN[t.teil], fill=(120, 60, 60), font=f_klein)
        teil_vor = t.teil
    for rolle in ("flaeche", "akkord", "bass", "arpeggio", "glanz", "doppel", "melodie"):  # Melodie zuoberst
        for n in p.noten:
            if n.rolle != rolle:
                continue
            xa, xb = x_von(n.zeit), x_von(min(dauer, n.zeit + n.laenge))
            yy = y_ton(n.ton)
            dicke = 3 if rolle in ("melodie", "doppel") else 2
            alpha = 110 if rolle in ("flaeche", "akkord") else 230
            d.rectangle([xa, yy - dicke, max(xa + 2, xb), yy + dicke], fill=FARBEN[rolle] + (alpha,))
    lx = links + w - 7 * 82
    for k, rolle in enumerate(("melodie", "doppel", "bass", "flaeche", "akkord", "arpeggio", "glanz")):
        d.rectangle([lx + k * 82, 12, lx + k * 82 + 10, 22], fill=FARBEN[rolle])
        d.text((lx + k * 82 + 14, 9), rolle, fill=(60, 60, 60), font=f_klein)

    # Schlagzeug
    y2 = y1 + h_rolle + 10
    d.rectangle([links, y2, links + w, y2 + h_trommel], fill=(255, 255, 255), outline=(200, 200, 200))
    instr = [i for i in TROMMELN if any(n.instrument == i for n in p.noten)]
    for k, inst in enumerate(instr):
        yy = y2 + 8 + k * ((h_trommel - 16) / max(1, len(instr) - 1) if len(instr) > 1 else 0)
        d.text((8, yy - 7), inst, fill=(90, 90, 90), font=f_klein)
        for n in p.noten:
            if n.instrument == inst:
                x = x_von(n.zeit)
                a = 0.3 + 0.7 * min(1.0, n.staerke / 0.6)
                d.line([(x, yy - 5), (x, yy + 5)], fill=(60, 60, 60, int(255 * min(1.0, a))), width=2)
    for t in p.takte:
        d.line([(x_von(t.start), y2), (x_von(t.start), y2 + h_trommel)], fill=(200, 200, 215, 120), width=1)

    # Lautheit und Spitzen
    y3 = y2 + h_trommel + 10
    d.rectangle([links, y3, links + w, y3 + h_laut], fill=(255, 255, 255), outline=(200, 200, 200))
    db_lo, db_hi = -45.0, 0.0

    def y_db(v):
        return y3 + h_laut * (1 - (min(db_hi, max(db_lo, v)) - db_lo) / (db_hi - db_lo))

    for v, name, farbe in ((-3, "-3 dBFS", (220, 60, 60)), (-20, "-20 LUFS", (60, 120, 60)),
                           (-30, "-30", (190, 190, 190))):
        d.line([(links, y_db(v)), (links + w, y_db(v))], fill=farbe + (160,), width=1)
        d.text((8, y_db(v) - 7), name, fill=farbe, font=f_klein)
    blk = int(0.05 * RATE)
    nb = len(ton) // blk
    if nb:
        spitzen = 20 * np.log10(np.abs(ton[:nb * blk]).reshape(nb, blk, 2).max(axis=(1, 2)) + 1e-9)
        d.line([(x_von((i + 0.5) * 0.05), y_db(v)) for i, v in enumerate(spitzen)], fill=(220, 120, 120), width=1)
    for fenster, farbe in ((0.4, (120, 170, 230)), (3.0, (30, 90, 30))):
        werte = kurzzeit_lautheit(ton, fenster, 0.1)
        if len(werte) > 1:
            d.line([(x_von(fenster + i * 0.1), y_db(v)) for i, v in enumerate(werte)], fill=farbe,
                   width=2 if fenster > 1 else 1)
    d.text((links + 6, y3 + 4), "Lautheit 3 s (dunkelgrün), 0,4 s (blau), Spitzen je 50 ms (rot)",
           fill=(60, 60, 60), font=f_klein)
    for s in range(0, int(dauer) + 1, 5 if dauer > 20 else 1):
        d.text((x_von(s) - 6, y3 + h_laut + 2), f"{s} s", fill=(90, 90, 90), font=f_klein)
    img = img.crop((0, 0, breite, y3 + h_laut + 18))
    img.save(str(pfad))


# ------------------------------------------------------------------------------------------------ Aufruf
class Parser(argparse.ArgumentParser):
    def format_usage(self) -> str:
        return super().format_usage().replace("usage:", "Aufruf:", 1)

    def format_help(self) -> str:
        text = super().format_help().replace("usage:", "Aufruf:", 1)
        return text.replace("\noptions:\n", "\nOptionen:\n").replace("\noptional arguments:\n", "\nOptionen:\n")

    def error(self, message: str) -> None:
        self.print_usage(sys.stderr)
        print(f"Fehler: {message}", file=sys.stderr)
        sys.exit(2)


def main(argv=None) -> int:
    ap = Parser(description="Erzeugt eigene Hintergrundmusik (kein fremder Ton): Noten, Instrumente und Mischung "
                            "kommen aus diesem Code. Gleiche Stimmung + Dauer + Seed = gleiche Musik.",
                formatter_class=argparse.RawDescriptionHelpFormatter, add_help=False,
                epilog="Beispiele:\n"
                       "  python3 studio/ton/musik.py --liste\n"
                       "  python3 studio/ton/musik.py --stimmung froehlich --dauer 45.2 --seed 008-moebel-haustier "
                       "--out work/008-musik.wav\n"
                       "  python3 studio/ton/musik.py --stimmung weltraum --dauer 30 --seed test --bild musik.png\n"
                       "Ergebnis: WAV 16 Bit, Stereo, 48000 Hz, genau --dauer Sekunden, etwa -20 LUFS, Spitzen "
                       "höchstens -3 dBFS;\nam Ende klingt der Schlussakkord aus (in den letzten 1,5 s "
                       "ausgeblendet).")
    ap.add_argument("-h", "--help", action="help", help="diese Hilfe anzeigen und beenden")
    ap.add_argument("--liste", action="store_true", help="alle Stimmungen zeigen")
    ap.add_argument("--stimmung", metavar="NAME", help="eine von: " + ", ".join(NAMEN))
    ap.add_argument("--dauer", type=float, metavar="SEK",
                    help=f"Länge in Sekunden ({zahl_de(MIN_DAUER)} bis {MAX_DAUER:g}), genau so lang wird die Musik")
    ap.add_argument("--seed", default=STANDARD_SEED, metavar="TEXT",
                    help=f"beliebiger Text, z. B. die Geschichte (Standard: {STANDARD_SEED})")
    ap.add_argument("--out", type=Path, metavar="X.wav", help="Musik als WAV speichern")
    ap.add_argument("--bild", type=Path, metavar="OUT.png",
                    help="Prüfbild: Spektrogramm, Noten (Klavierrolle), Schlagzeug, Lautheit")
    a = ap.parse_args(argv)
    if a.liste:
        for name, st in STIMMUNGEN.items():
            print(f"{name:14s} {st['tempo'][0]:>3}–{st['tempo'][1]:<3} BPM  {st['text']}")
        return 0
    if not a.stimmung or a.dauer is None or not (a.out or a.bild):
        ap.error("bitte --stimmung, --dauer und --out und/oder --bild angeben (oder --liste)")
    if a.stimmung not in STIMMUNGEN:
        ap.error(f"unbekannte Stimmung „{a.stimmung}“ – möglich: {', '.join(NAMEN)}")
    if not math.isfinite(a.dauer) or not MIN_DAUER <= a.dauer <= MAX_DAUER:
        ap.error(f"--dauer {a.dauer:g} geht nicht – erlaubt: {zahl_de(MIN_DAUER)} bis {MAX_DAUER:g} Sekunden")
    if a.out and a.out.suffix.lower() != ".wav":
        ap.error(f"--out {a.out}: bitte eine .wav-Datei angeben")
    if a.bild and a.bild.suffix.lower() != ".png":
        ap.error(f"--bild {a.bild}: bitte eine .png-Datei angeben")
    start = time.time()
    p = plan(a.stimmung, a.dauer, a.seed)
    ton = np.ascontiguousarray(_rendern(p), dtype=np.float32)
    try:
        if a.out:
            a.out.parent.mkdir(parents=True, exist_ok=True)
            schreibe_wav(a.out, ton)
        if a.bild:
            a.bild.parent.mkdir(parents=True, exist_ok=True)
            zeichne_bild(a.bild, p, ton)
    except OSError as e:
        print(f"Fehler: Datei nicht schreibbar ({e}).", file=sys.stderr)
        return 1
    ziele = " + ".join(str(x) for x in (a.out, a.bild) if x)
    print(f"Fertig: {ziele} ({zahl_de(len(ton) / RATE, 2)} s, {a.stimmung}, {zahl_de(p.tempo)} BPM, {p.tonart}, "
          f"{len(p.takte)} Takte, {zahl_de(lautheit(ton))} LUFS, Spitze {zahl_de(echte_spitze(ton))} dBFS, "
          f"{zahl_de(time.time() - start)} s gerechnet)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
