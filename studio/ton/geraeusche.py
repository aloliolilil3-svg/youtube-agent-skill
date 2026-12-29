#!/usr/bin/env python3
"""Eigene Geräusche für die Rryum-Videos – alles selbst berechnet (numpy), nichts aufgenommen, nichts geladen.

Benutzung:
  python3 studio/ton/geraeusche.py --liste
  python3 studio/ton/geraeusche.py --alle ORDNER [--variante N] [--dauer S]
  python3 studio/ton/geraeusche.py --bild BILD.png [--variante N]
  python3 studio/ton/geraeusche.py --name pling --out pling.wav [--variante N] [--dauer S]

--liste  alle Namen mit kurzer Beschreibung (Einzelgeräusche und Teppiche)
--alle   jedes Geräusch als WAV (48 kHz, Stereo, 16 Bit) in ORDNER, dazu eine Tabelle mit Länge,
         Lautheit (LUFS: lautester 400-ms-Abschnitt und Mittel) und Treffpunkt; Teppiche werden --dauer
         Sekunden lang (Standard 10)
--bild   Spektrogramm-Übersicht aller Geräusche als PNG (zum Ansehen und Prüfen): Frequenz von unten
         nach oben (logarithmisch, 40 Hz – 16 kHz), Helligkeit = Lautstärke (0 bis -80 dB), darunter
         die Hüllkurve; das weiße Dreieck zeigt den Treffpunkt
--name   ein einzelnes Geräusch als WAV (mit --out)

Im Code (studio/ton im Suchpfad):
  from geraeusche import NAMEN, erzeuge, erzeuge_teppich, treffpunkt, lautheit, schreibe_wav
  x = erzeuge("pling", variante=2)               # numpy-Array (n, 2), float32, 48000 Hz
  bett = erzeuge_teppich("regen_teppich", 12.5)  # genau 12,5 s, sanft ein- und ausgeblendet
  t = treffpunkt("wusch")                        # so viele Sekunden nach dem Anfang liegt der Moment,
                                                 # der genau auf das Ereignis im Bild fallen soll

Regeln (Wunsch des Besitzers vom 20.12.2026): kein Ton aus fremden Videos, keine Samples, keine
Downloads, keine bekannten Melodien (auch keine alten Volks- oder Weihnachtslieder) – jedes Geräusch
entsteht hier aus Sinus, Rauschen, eigenen Filtern und Hüllkurven; die Spieluhr-Melodien erfindet der
Code selbst. Deterministisch: gleicher Name + gleiche Variante = bitgleiches Ergebnis. Kinderfreundlich:
weich, cartoonhaft, nie schrill oder gruselig; Bumm-Geräusche sind weich und begrenzt.

Jedes Geräusch: 48000 Hz, Stereo, Spitze genau -3 dBFS, beginnt und endet bei 0 (keine Knackser),
kein Gleichanteil. Einzelgeräusche dauern 0,08–2,5 s. Teppiche (…_teppich) sind Klangflächen in jeder
gewünschten Länge: in sich nahtlos (nahtlos=True: ohne Blenden, das Ende passt an den Anfang) und
standardmäßig sanft ein- und ausgeblendet. variante gibt kleine natürliche Unterschiede (Tonhöhe, Länge,
Timing), damit Wiederholungen nicht gleich klingen; variante 0 ist das Grundrezept. Musikalische Klänge
(MUSIKALISCH) bleiben dabei bis auf wenige Cent in der Stimmung A = 440 Hz; „noten“ erfindet je
Variante eine neue Melodie.
"""
from __future__ import annotations

import argparse
import functools
import itertools
import math
import operator
import sys
import time
import wave
import zlib
from dataclasses import dataclass
from pathlib import Path

import numpy as np

RATE = 48000                      # Abtastrate (Hz)
SPITZE_DB = -3.0                  # jedes Geräusch ist an seiner lautesten Stelle genau so laut
SPITZE = 10 ** (SPITZE_DB / 20)
MIN_DAUER, MAX_DAUER = 0.08, 2.5  # Länge der Einzelgeräusche (Sekunden)
LANGE = {"gebruell_lang": 4.5, "gebruell": 3.2, "monster_knurren": 2.9, "monster_lachen": 2.9, "silbon": 3.7, "silbon_fern": 3.7, "silbon_nah": 3.7}  # dürfen länger sein: der langsame Pfiff von El Silbón
TEPPICH_MIN, TEPPICH_MAX = 0.1, 600.0  # erlaubte Länge der Teppiche (Sekunden)
SCHLEIFE = 60.0                   # längere Teppiche: ein 60-s-Stück, nahtlos wiederholt
STILLE_DB = -55.0                 # so weit unter der Spitze zählt das Ende als Stille (wird abgeschnitten)
GRENZE = 9000.0                   # Teiltöne darüber fallen weg: nichts Schrilles, kein Aliasing
PENTA = (0, 2, 4, 7, 9)           # C-Dur-Pentatonik (Tonklassen)
SCHRIFT = Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf")  # nur für --bild (sonst Pillow-Schrift)

NAMEN = {
    "wusch": "kurzes Wusch – Schnitt, schnelle Bewegung",
    "wusch_lang": "langes Wusch – Fliegen, Davonsausen",
    "pling": "heller Pling-Ton – Sterne, Idee, +1",
    "muenze": "Münze einsammeln – Klink und zwei helle Töne",
    "glitzer": "Glitzern – viele winzige helle Glöckchen",
    "schimmer": "weiches, aufsteigendes Schimmern – Leuchten",
    "magie": "Zauberwirbel – aufsteigende Glöckchen und kreisender Hauch",
    "blitz_zing": "heller Blitz-Zing mit weichem, tiefem Tupfer",
    "puff": "weiches Puff – Rauchwölkchen",
    "plopp": "Plopp – kurzer, runder Ploppton",
    "blasen": "ein paar blubbernde, platzende Blasen",
    "platsch": "Platsch – Wasser spritzt",
    "tropfen": "einzelner Wassertropfen – Blubb mit Höhlenhall",
    "klirr": "leises Eis-Knistern und Klirren",
    "kaelte": "kalter, luftiger Hauch",
    "rauch": "weiches, grummelndes Rauschen – Rauch, Dampf",
    "wind": "Windstoß",
    "noten": "kurze Spieluhr-Melodie (vom Code selbst erfunden)",
    "feuerwerk": "Feuerwerk – Pfeifen nach oben, Knall, Knistern",
    "regenbogen": "Harfen-Glissando nach oben – Regenbogen",
    "boing": "Boing – Sprungfeder",
    "fallen": "Pfeife nach unten – Fallen",
    "plumps": "weicher, dumpfer Aufprall",
    "knall": "kräftiger Comic-Aufprall (kinderfreundlich)",
    "donner": "weicher, ferner Donner",
    "aufladen": "Aufladen – Kraft steigt an, oben ein Pling",
    "schockwelle": "weicher Bumm mit Wusch – Druckwelle",
    "strahl": "Energiestrahl – Zap und Summen",
    "stein": "Steine bröckeln",
    "schweben": "sanftes, aufsteigendes Summen – Schweben",
    "tuer": "Tür – Klick und kurzes Quietschen",
    "tada": "Tada! – kurzer fröhlicher Fanfaren-Akkord",
    "hui": "lustige Pfeife nach oben – Hui!",
    "wackeln": "wackeliges Boing – Wackelpudding",
    "herz": "weiches Blubb – Herzchen",
    "zisch": "Zischen – Dampf, Feuer",
    "papier": "Geschenkpapier raschelt und reißt auf",
    "ticken": "Uhr tickt – Tick und Tack, genau eine halbe Sekunde auseinander",
    "uhrschlag": "weicher Uhrschlag – ein warmer Glockenton wie von einer kleinen Standuhr",
    "gackern": "Huhn gackert – „Bok, bok, ba-GAAK!“ (lustig, kein Kreischen)",
    "scheppern": "Metallnapf fällt auf den Boden – Klong und Scheppern, bis er still liegt",
    "trippeln": "Comic-Rennen – schnelle, trippelnde Schritte",
    "schnauben": "Stier schnaubt – zwei tiefe, weiche Luftstöße durch die Nüstern",
    "kratzen": "Kratzen, Schrubben – drei kurze Bürstenstriche hin und her",
    "schnurren": "zufriedenes, tiefes Schnurren – einmal ein, einmal aus",
    "bellen": "kleiner Hund bellt freundlich – „Wuff, wuff!“",
    "knusper": "Biss in etwas Knackiges (Gurke, Apfel, Keks) – ein heller Knack und kurzes Kauen",
    "bonk": "Bonk! – hohler Holzstock auf den Kopf (Comic)",
    "bumm": "tiefer, satter Bumm mit langem Nachhall – die Pointe sitzt",
    "fehler": "Fehlermeldung – zwei kurze, runde Töne abwärts („da-dung“)",
    "gong": "großer Tempelgong – warm und langsam aufblühend",
    "affe": "kleiner Affe ruft – „Uh-uh-ah-AH!“ (lustig)",
    "bruellen": "Riese brüllt – tiefes, raues „Roaar!“ (kinderfreundlich)",
    "kichern": "Kind kichert – helles, luftiges „Hihihihi!“ (niedlich)",
    "pfiff": "kurzer, frecher Kinder-Pfiff nach oben",
    "pfiff_echo": "unheimlicher, langsamer Pfiff aus der Ferne mit Echo (der Pfeifer antwortet)",
    "pfiff_leise": "derselbe unheimliche Pfiff ganz nah: trocken, viel Atem, kein Hall",
    "pfiff_welle": "Kraft-Pfiff mit Druckwelle – Pfiff nach oben, Wusch und tiefer Bumm",
    "pfiff_luft": "Pfiff misslingt – nur Luft, „pfff“",
    "herzschlag": "zwei dumpfe Herzschläge – Spannung",
    "knarren": "altes Holz knarrt langsam (Dach, Tür, Dielen)",
    "licht_aus": "Licht geht aus – Klack und absterbendes Summen",
    "tiefdroehn": "tiefes, anschwellendes Dröhnen – etwas Riesiges ist da",
    "gebruell": "sehr tiefer Kino-Monsterschrei, 2,8 s (Wunsch des Besitzers, 27.12.)",
    "gebruell_lang": "langer Monsterschrei mit Knurren davor und Ausatmen, 4,2 s",
    "gebruell_kurz": "kurzer, wütender Monster-Aufschrei, 1,3 s",
    "monster_knurren": "ganz tiefes, drohendes Knurren, 2,2 s",
    "monster_lachen": "tiefes, langsames Monster-Lachen, 2,0 s",
    "monster_jaulen": "Riese hat Angst: Schrei kippt nach oben und bricht ab, 1,6 s",
    "klinge": "Klinge trifft auf Klinge oder Schild – harter Schlag, singender Stahl (Kino-Duell, 29.12.)",
    "riss": "Porzellan reißt: knackender Riss läuft durch, dahinter ein warmes Glühen (Film 560)",
    "muenzregen": "viele Münzen prasseln – ein heller Schauer aus Klimpern",
    "muenze_dreht": "große Münze dreht sich – singendes Metall, die Umdrehungen werden immer langsamer",
    "kasse": "alte Ladenkasse – „Ka-ching!“ mit Klingel und klimpernder Schublade",
    "klingeln": "altes Wählscheiben-Telefon klingelt – zwei Glocken, „Drrring – drrring“",
    "silbon": "El Silbón pfeift: sieben Töne aufwärts wie eine Tonleiter, der letzte kippt müde weg (Legende aus Venezuela)",
    "silbon_fern": "derselbe Tonleiter-Pfiff weit weg über dem Feld – leise, dunkel, viel Hall",
    "silbon_nah": "derselbe Tonleiter-Pfiff direkt am Ohr – trocken und voller Atem",
    "knurren": "Hund knurrt tief und lange",
    "winseln": "Hund winselt ängstlich",
    "knochen": "trockene Knochen klappern im Sack",
    "riegel": "schwerer Eisenriegel schiebt zu – „Schrrk-Klack!“",
    "koerner": "viele kleine Kerne fallen auf die Straße",
    "absatz": "zwei Absatz-Schritte auf nasser Straße – „Klack … Klack“",
    "schrecken": "Schreck-Schlag: kurzer Sog, dann dunkler Schlag mit schiefem Klang",
    "klopfen": "drei langsame Schläge an eine Holztür",
    "hauch": "jemand atmet direkt hinter dir",
    "weinen": "ferne Frau weint klagend – „Aaah … ah“ mit viel Hall",
    "schere": "große Schere schnappt zweimal zu – „Schnipp … Schnapp“ (Kennklang Kuchisake-onna)",
    "fluestern": "unverständliches Flüstern direkt am Ohr (Kennklang des Mannes hinter dir, Baba-Vanga-Folge)",
    "stuhl_rueckt": "Holzstuhl rückt ein Stück über den Boden – „Rrrrrt!“",
    "hexenhaus": "Riesen-Hühnerbein stampft, Krallen kratzen, das Haus ächzt (Kennklang Baba Yaga)",
    "eisenzaehne": "eiserne Zähne schleifen aufeinander und schnappen zu (Kennklang Baba Yaga)",
    "altern": "Zeit rast: Ticken wird immer schneller und endet in einem schiefen Glockenton",
    "nasse_schritte": "drei nasse Schritte kommen näher – „Patsch … Patsch … Patsch“ (Kennklang La Llorona)",
    "weinen_nah": "Frau schluchzt leise ganz nah – kurze, zitternde Atemzüge",
    "kobold": "kleiner Kobold kichert heiser – „Hähä-hähähä“ (Kennklang Kallikantzaroi)",
    "krallen": "viele kleine Krallen kratzen und trippeln an Holz (Kennklang Kallikantzaroi)",
    "banshee": "Banshee schreit: langer, kippender Klageschrei mit weitem Hall (Kennklang Banshee)",
    "kamm": "Finger streicht über Kammzinken – „Zrrrip“, silbern, einmal hoch, einmal runter (Kennklang Banshee)",
    "riesenkatze": "Haushohe Katze jault tief „Mrrraaauuu“ (Kennklang Yule Cat)",
    "riesenschnurren": "riesige Katze schnurrt tief und rau direkt hinter dir (Kennklang Yule Cat)",
    "stricknadeln": "Stricknadeln klicken eilig – „tick-tack“",
    "regen_teppich": "Regen (Teppich, beliebig lang)",
    "wind_teppich": "Wind (Teppich, beliebig lang)",
    "weltraum_teppich": "Weltraum-Klangfläche (Teppich, beliebig lang)",
    "schnee_teppich": "leiser Winter mit Schneeflocken-Funkeln (Teppich, beliebig lang)",
    "grusel_teppich": "eigene Gruselmusik: tiefes Dröhnen, schiefe Streicher, einzelne verstimmte Spieluhr-Töne (Teppich, beliebig lang)",
    "grillen_teppich": "warme Nacht mit Grillen (Teppich, beliebig lang)",
    "indien_teppich": "eigene Gruselmusik für Indien: schnarrender Bordun, gezogene Sitar-Töne, leise Tabla (Teppich, beliebig lang)",
    "karibik_teppich": "eigene Gruselmusik für die Karibik: Güira, Tambora und verstimmte Gitarre in Zeitlupe (Teppich, beliebig lang)",
    "brasilien_teppich": "eigene Gruselmusik für Brasilien: Berimbau, Caxixi-Rassel und ferne Surdo-Trommel (Teppich, beliebig lang)",
    "italien_teppich": "eigene Gruselmusik für Italien: Mandoline mit Zitter-Anschlag, Tamburello und atmendes Akkordeon (Teppich)",
    "china_teppich": "eigene Gruselmusik für China: Guzheng, gleitende Erhu, Holzblock und große Trommel (Teppich)",
    "frankreich_teppich": "eigene Gruselmusik für Frankreich: langsamer Walzer mit Drehleier, verstimmter Spieluhr und Akkordeon (Teppich)",
    "aegypten_teppich": "eigene Gruselmusik für Ägypten: Ney-Flöte, Oud und langsame Darbuka mit Schellen (Teppich)",
    "polen_teppich": "eigene Gruselmusik für Polen: schräge Dorfgeige im Mazurka-Takt, gestrichener Bass, Rahmentrommel und flirrende Hitze (Teppich)",
    "ungarn_teppich": "eigene Gruselmusik für Ungarn: Hackbrett in ungarischer Moll-Leiter, das wie ein Csárdás immer schneller wird, Bass und einsames Holzrohr",
    "deutschland_teppich": "eigene Gruselmusik für Deutschland: Jagdhorn-Rufe in Moll über einem Galopp aus Trommeln und tiefen Streichern, der immer näher kommt",
    "rumaenien_teppich": "eigene Gruselmusik für Rumänien: klagende Panflöte, flirrendes Hackbrett, tiefer Dauerton und dreimaliges Pochen an der Tür",
    "albanien_teppich": "eigene Gruselmusik für Albanien: Çifteli im 7/8-Takt wie ein Nachtritt, näselnde Lahuta, ferne Rahmentrommel, tiefer Dauerton",
    "galicien_teppich": "eigene Gruselmusik für Galicien: klagende Gaita (Sackpfeife) mit Bordun im langsamen 6/8-Takt, leise Schellen, Trommel wie Schritte",
    "tuerkei_teppich": "eigene Gruselmusik für die türkische Schwarzmeerküste: Kemençe (gestrichene Schwarzmeer-Geige) in Quarten im 7/8-Takt, tiefe Davul, Bordun wie Wind über dem Meer; für stetige Musik im Hintergrund",
    "norwegen_teppich": "eigene Gruselmusik für die norwegische Küste: einsames Bockshorn (weiche Rufe mit langem Nachhall), gezupfte Langeleik mit Bordun, dunkle Dünung und ein Nebelhorn-Grund; für stetige Musik im Hintergrund",
    "schottland_teppich": "eigene Gruselmusik für die schottischen Highlands: Sackpfeife mit durchgehenden Bordunen und langsamer Klage mit Vorschlägen, dazu eine tiefe Trommel in der Ferne; für stetige Musik im Hintergrund",
    "korea_teppich": "eigene Gruselmusik für Korea: tiefe gezupfte Zither mit gebogenen Tönen, eine hauchige Bambusflöte und eine ferne Sanduhrtrommel über dunklem Grund",
    "vietnam_teppich": "eigene Gruselmusik für Vietnam: einsaitige Zither (Đàn bầu) mit langen, gleitenden Klagetönen, Holzklapper, tiefe Trommel und Wasser unter dem Haus",
}
EINZEL = tuple(n for n in NAMEN if not n.endswith("_teppich"))
TEPPICHE = tuple(n for n in NAMEN if n.endswith("_teppich"))
# Klänge mit festen Tönen: Varianten verstimmen sie höchstens um ±6 Cent (passt weiter zur Musik)
MUSIKALISCH = frozenset({"pling", "muenze", "glitzer", "schimmer", "magie", "noten", "regenbogen", "tada",
                         "schweben", "aufladen", "uhrschlag", "gong", "fehler", "pfiff", "pfiff_echo", "pfiff_leise", "silbon", "silbon_fern", "silbon_nah"})

__all__ = ["EINZEL", "MUSIKALISCH", "NAMEN", "RATE", "SPITZE_DB", "TEPPICHE", "erzeuge",
           "erzeuge_teppich", "lautheit", "schreibe_wav", "treffpunkt", "zeichne_bild"]


# --------------------------------------------------------------------------- Zufall und Varianten
@dataclass
class _Kontext:
    """Zufall und kleine Abweichungen einer Variante (variante 0 = Grundrezept ohne Abweichung)."""
    rng: np.random.Generator
    variante: int
    ton: float = 1.0    # Faktor für die Tonhöhe
    zeit: float = 1.0   # Faktor für Längen
    seite: int = 1      # Bewegungsrichtung: 1 = links → rechts, -1 = rechts → links
    treff: float = 0.0  # Moment, der auf das Ereignis im Bild fallen soll (Sekunden ab Anfang)


def _samen(name: str, variante: int) -> list[int]:
    # zlib.crc32 statt hash(): hash() ändert sich bei jedem Python-Start
    return [zlib.crc32(name.encode("ascii")), abs(variante) * 2 + (variante < 0), 20261220]


def _kontext(name: str, variante: int) -> _Kontext:
    samen = _samen(name, variante)
    k = _Kontext(np.random.default_rng(samen), variante)
    if variante != 0:
        v = np.random.default_rng(samen + [1])  # eigene Zufallsfolge nur für die Abweichungen
        cent = 6.0 if name in MUSIKALISCH else 70.0
        k.ton = float(2.0 ** (v.uniform(-cent, cent) / 1200))
        k.zeit = float(v.uniform(0.9, 1.1))
        k.seite = 1 if v.random() < 0.5 else -1
    return k


# --------------------------------------------------------------------------- Grundbausteine
def _n(dauer: float) -> int:
    return max(1, round(dauer * RATE))


def _t(dauer: float) -> np.ndarray:
    return np.arange(_n(dauer)) / RATE


def _hz(midi: float) -> float:
    return 440.0 * 2.0 ** ((midi - 69) / 12)


def _leiter(von: int, bis: int) -> list[int]:
    """Töne der C-Dur-Pentatonik (MIDI-Nummern) von … bis einschließlich."""
    return [m for m in range(von, bis + 1) if m % 12 in PENTA]


def _rampe(x):
    """Weicher Übergang 0 → 1 (halbe Kosinuswelle) für x von 0 bis 1."""
    return 0.5 - 0.5 * np.cos(np.pi * np.clip(x, 0.0, 1.0))


def _aus(t, start: float, laenge: float):
    """1 bis start, dann weich auf 0 innerhalb von laenge Sekunden."""
    return 1.0 - _rampe((t - start) / max(laenge, 1e-9))


def _vorbei(x, p: float):
    """Vorbeiflug-Hüllkurve über x = 0 … 1: weich hoch bis p, dann weich runter bis 1."""
    x = np.clip(x, 0.0, 1.0)
    return np.where(x < p, _rampe(x / p), 1.0 - _rampe((x - p) / (1.0 - p)))


def _phase(f) -> np.ndarray:
    """Phase (Radiant) zu einem Frequenzverlauf f (Hz je Sample); beginnt bei 0."""
    ph = np.cumsum(np.asarray(f, dtype=float)) * (2 * np.pi / RATE)
    return ph - ph[0]


def _rund(x: np.ndarray, staerke: float = 2.0) -> np.ndarray:
    """Weiche Sättigung (tanh): gibt tiefen Körpern Obertöne, damit man sie auch auf Handy-Lautsprechern hört."""
    return np.tanh(staerke * x) / math.tanh(staerke)


def _norm(x: np.ndarray) -> np.ndarray:
    m = float(np.max(np.abs(x))) if x.size else 0.0
    return x / m if m > 0 else x


def _stereo(x: np.ndarray) -> np.ndarray:
    return x if x.ndim == 2 else np.stack([x, x], axis=1)


def _ende(x: np.ndarray, laenge: float = 0.02) -> np.ndarray:
    """Blendet die letzten laenge Sekunden weich aus – nichts wird hart abgeschnitten (kein Knacks)."""
    b = min(len(x), max(2, int(laenge * RATE)))
    w = 0.5 + 0.5 * np.cos(np.pi * np.arange(b) / (b - 1))
    x = x.copy()
    x[len(x) - b:] *= w if x.ndim == 1 else w[:, None]
    return x


def _pan(x: np.ndarray, pos=0.0) -> np.ndarray:
    """Mono → Stereo; pos -1 (links) … 1 (rechts), Zahl oder Verlauf. In der Mitte: beide Kanäle = x."""
    w = (np.clip(pos, -1.0, 1.0) + 1.0) * (np.pi / 4)
    return np.stack([x * np.cos(w), x * np.sin(w)], axis=1) * math.sqrt(2)


def _balance(x: np.ndarray, pos) -> np.ndarray:
    """Balance eines Stereo-Signals (pos -1 … 1, Zahl oder Verlauf je Sample)."""
    w = (np.clip(pos, -1.0, 1.0) + 1.0) * (np.pi / 4)
    return x * (np.stack([np.cos(w), np.sin(w)], axis=-1) * math.sqrt(2))


def _lege(ziel: np.ndarray, quelle: np.ndarray, start: float, pos=0.0, staerke: float = 1.0) -> None:
    """Mischt quelle (mono → an Platz pos, oder stereo) ab start Sekunden in ziel (n, 2); Überstehendes fällt weg."""
    i = round(start * RATE)
    if i >= len(ziel):
        return
    q = _pan(quelle, pos) if quelle.ndim == 1 else (_balance(quelle, pos) if pos else quelle)
    if i < 0:
        q, i = q[-i:], 0
    m = min(len(q), len(ziel) - i)
    ziel[i:i + m] += staerke * (q[:m] if m == len(q) else _ende(q[:m], 0.005))


# --------------------------------------------------------------------------- Filter (selbst gebaut, per FFT)
def _fft_laenge(n: int) -> int:
    return 1 << max(1, math.ceil(math.log2(max(n, 2))))


def _biquad(typ: str, f0: float, q: float = 0.7071, db: float = 0.0):
    """Koeffizienten (b, a) eines Biquads nach dem Audio-EQ-Kochbuch: tp, hp, bp, glocke."""
    f0 = min(max(float(f0), 1.0), 0.45 * RATE)
    w0 = 2 * math.pi * f0 / RATE
    c, s = math.cos(w0), math.sin(w0)
    al = s / (2 * q)
    A = 10 ** (db / 40)
    if typ == "tp":
        b, a = ((1 - c) / 2, 1 - c, (1 - c) / 2), (1 + al, -2 * c, 1 - al)
    elif typ == "hp":
        b, a = ((1 + c) / 2, -(1 + c), (1 + c) / 2), (1 + al, -2 * c, 1 - al)
    elif typ == "bp":
        b, a = (al, 0.0, -al), (1 + al, -2 * c, 1 - al)
    elif typ == "glocke":
        b, a = (1 + al * A, -2 * c, 1 - al * A), (1 + al / A, -2 * c, 1 - al / A)
    else:
        raise ValueError(f"unbekannter Filtertyp {typ}")
    return np.array(b) / a[0], np.array(a) / a[0]


def _antwort(stufen, nfft: int) -> np.ndarray:
    """Frequenzgang hintereinander geschalteter Biquads auf dem rfft-Raster der Länge nfft."""
    z1 = np.exp(-2j * np.pi * np.arange(nfft // 2 + 1) / nfft)
    z2 = z1 * z1
    h = np.ones_like(z1)
    for st in stufen:
        b, a = st if isinstance(st[0], np.ndarray) else _biquad(*st)
        h *= (b[0] + b[1] * z1 + b[2] * z2) / (a[0] + a[1] * z1 + a[2] * z2)
    return h


def _filter(x: np.ndarray, *stufen, nachlauf: float = 0.3) -> np.ndarray:
    """Kausale Filter (Biquads, z. B. ("tp", 1000)) per FFT: klingt wie ein analoges Filter, ohne Python-Schleife."""
    n = x.shape[0]
    nfft = _fft_laenge(n + int(nachlauf * RATE))
    h = _antwort(stufen, nfft)
    spek = np.fft.rfft(x, nfft, axis=0)
    return np.fft.irfft(spek * (h[:, None] if x.ndim == 2 else h), nfft, axis=0)[:n]


def _band(f, mitte, breite):
    """Glocke über der Oktav-Achse: 1 bei mitte, breite = Streuung in Oktaven."""
    return np.exp(-0.5 * (np.log2(np.maximum(f, 1.0) / mitte) / breite) ** 2)


def _tp(f, fc, ordnung: int = 2):
    """Betrag eines Tiefpasses (Butterworth-Form)."""
    return 1.0 / np.sqrt(1.0 + (np.asarray(f) / fc) ** (2 * ordnung))


def _hp(f, fc, ordnung: int = 2):
    """Betrag eines Hochpasses (Butterworth-Form)."""
    r = (np.maximum(f, 1e-6) / fc) ** (2 * ordnung)
    return np.sqrt(r / (1.0 + r))


@functools.lru_cache(maxsize=8)
def _hann(n: int) -> np.ndarray:
    return 0.5 - 0.5 * np.cos(2 * np.pi * np.arange(n) / n)


def _malen(rng, dauer: float, verlauf, fenster: int = 1024, kanaele: int = 2, korrelation: float = 0.0) -> np.ndarray:
    """Rauschen mit zeitlich wanderndem Klang („gemaltes“ Spektrogramm): verlauf(t, f) gibt die Stärke je
    Zeit t (Sekunden, Spalte) und Frequenz f (Hz, Zeile). Zufällige Phasen, Hann-Fenster, 75 % Überlappung;
    Ergebnis (n, kanaele) mit Streuung ≈ 1 dort, wo verlauf = 1 ist."""
    n = _n(dauer)
    hop = fenster // 4
    rahmen_zahl = (n + fenster) // hop + 2
    t = (np.arange(rahmen_zahl) * hop / RATE)[:, None]
    f = np.fft.rfftfreq(fenster, 1 / RATE)[None, :]
    g = np.broadcast_to(np.asarray(verlauf(t, f), dtype=float), (rahmen_zahl, f.shape[1]))
    form = (kanaele, rahmen_zahl, f.shape[1])
    z = rng.standard_normal(form) + 1j * rng.standard_normal(form)
    if kanaele == 2 and korrelation:
        z[1] = korrelation * z[0] + math.sqrt(1 - korrelation ** 2) * z[1]
    rahmen = np.fft.irfft(z * g, fenster, axis=2) * _hann(fenster)
    puffer = np.zeros((kanaele, rahmen_zahl * hop + 2 * fenster))
    for r in range(4):  # jeder 4. Rahmen liegt lückenlos hintereinander → ohne Schleife über alle Rahmen
        teil = rahmen[:, r::4, :].reshape(kanaele, -1)
        puffer[:, r * hop:r * hop + teil.shape[1]] += teil
    return puffer[:, fenster // 2:fenster // 2 + n].T * math.sqrt(fenster / 3)


# --------------------------------------------------------------------------- Klangerzeuger
def _glocke(f: float, dauer: float, teile, anschlag: float = 0.0015) -> np.ndarray:
    """Glöckchen/Glocke: teile = [(Verhältnis, Stärke, Abklingzeit s), …]; Teiltöne über GRENZE fallen weg."""
    t = _t(dauer)
    ph = 2 * np.pi * f * t
    y = np.zeros(len(t))
    for r, a, tau in teile:
        if r * f < GRENZE:
            y += a * np.sin(r * ph) * np.exp(-t / tau)
    ausblende = min(0.1, 0.3 * dauer)
    return y * _rampe(t / anschlag) * _aus(t, dauer - ausblende, ausblende)


def _harmonisch(f: np.ndarray, gewicht, grenze: float = GRENZE) -> np.ndarray:
    """Obertonreicher Ton mit Frequenzverlauf f (Hz je Sample); gewicht(r, fr) = Stärke von Teilton r bei fr Hz.
    Teiltöne nahe der grenze werden weich ausgeblendet (kein Aliasing, nichts Schrilles)."""
    ph = _phase(f)
    y = np.zeros(len(f))
    for r in range(1, int(grenze / max(float(np.min(f)), 20.0)) + 1):
        fr = r * f
        a = gewicht(r, fr) * np.clip((grenze - fr) / (0.25 * grenze), 0.0, 1.0)
        if np.max(a) > 1e-4:
            y += a * np.sin(r * ph)
    return y


def _zupfen(rng, f: float, dauer: float, t60: float = 1.5, hell: float = 0.6) -> np.ndarray:
    """Gezupfte Saite (Karplus-Strong): Rauschimpuls läuft in einer Verzögerungsschleife mit Mittelwert-
    Filter um; blockweise mit numpy gerechnet, danach auf die genaue Tonhöhe gestreckt. Spitze 1."""
    n = _n(dauer)
    periode = RATE / f
    lang = max(2, int(periode - 0.5))
    strecken = periode / (lang + 0.5)          # Schleife klingt bei RATE/(lang+0.5) → so viel langsamer abspielen
    m = int(n / strecken) + lang + 2
    y = np.zeros(m + 1)                        # y[0] = Vorgänger des ersten Werts (fällt am Ende weg)
    impuls = rng.uniform(-1.0, 1.0, lang)
    # weich zupfen (Finger statt Plektrum): Impuls zyklisch mit einem Hann-Kern glätten – Obertöne über
    # etwa (1,5 + 6 · hell) kHz werden schwächer, darüber fast nichts mehr
    breite = round(RATE / (1500.0 + 6000.0 * hell))
    if breite > 1:
        kern = _hann(breite)
        impuls = np.convolve(np.tile(impuls, 3), kern / kern.sum(), mode="same")[lang:2 * lang]
    y[1:lang + 1] = impuls - impuls.mean()
    y[0] = y[lang]                             # zyklisch: sonst springt die Schleife beim ersten Umlauf (Knacks)
    g = 10 ** (-3 / (t60 * f))                 # Verlust pro Umlauf → nach t60 Sekunden -60 dB
    for s in range(lang + 1, m + 1, lang):
        e = min(s + lang, m + 1)
        y[s:e] = g * 0.5 * (y[s - lang:e - lang] + y[s - lang - 1:e - lang - 1])
    y = y[1:]
    out = np.interp(np.arange(n) / strecken, np.arange(len(y)), y)
    return _norm(out * _rampe(np.arange(n) / (0.0015 * RATE)))


def _klick(rng, tief: float = 1500.0, hoch: float = 7000.0, tau: float = 0.0008) -> np.ndarray:
    """Winziges Klicken (gefilterter Rauschstoß) für Anschläge, Knackser, Funken. Spitze 1. Tiefpass doppelt
    (steil): über hoch fällt es schnell ab – ein weicher Tick statt eines spitzen Digital-Knacks."""
    t = _t(max(8 * tau, 0.003))
    x = rng.standard_normal(len(t)) * np.exp(-t / tau) * _rampe(t / 0.0003)
    return _norm(_filter(x, ("hp", tief), ("tp", hoch), ("tp", hoch), nachlauf=0.02) * _aus(t, t[-1] - 0.0005, 0.0005))


def _blubb(f0: float, dauer: float, steigen: float = 0.8) -> np.ndarray:
    """Blubb wie eine Luftblase: Sinus, dessen Tonhöhe schnell um steigen (×) zunimmt, kurz und weich."""
    t = _t(3.5 * dauer)
    ph = _phase(f0 * (1.0 + steigen * (1.0 - np.exp(-t / (0.5 * dauer)))))
    return np.sin(ph) * _rampe(t / 0.0015) * np.exp(-t / (0.45 * dauer)) * _aus(t, 2.5 * dauer, dauer)


def _pfeife(rng, f: np.ndarray, huelle: np.ndarray) -> np.ndarray:
    """Lotospfeife: fast reiner Sinus (+ leiser 2. und 3. Oberton) mit Atemrauschen, das der Tonhöhe folgt."""
    ph = _phase(f)
    ton = np.sin(ph) + 0.12 * np.sin(2 * ph) + 0.04 * np.sin(3 * ph)
    tt = np.arange(len(f)) / RATE

    def verlauf(t, ff):
        mitte = np.interp(t, tt, f)
        return _band(ff, mitte, 0.12) + 0.3 * _band(ff, 2.0 * mitte, 0.3)
    atem = _malen(rng, len(f) / RATE, verlauf, fenster=1024, kanaele=1)[:, 0]
    return (ton + 0.06 * atem) * huelle


def _zinken(rng, f: float, dauer: float) -> np.ndarray:
    """Spieluhr-Zinken: Sinus mit leiser Schwebung (+1,2 Hz), kurzer hoher Eigenton (5,9×), leiser Stift-Klick."""
    tau = min(0.55 * (1046.5 / f) ** 0.4, dauer / 3.5)  # hohe Zinken klingen kürzer; bis zum Ende leise
    t = _t(dauer)
    ph = 2 * np.pi * f * t
    y = np.sin(ph) * np.exp(-t / tau) + 0.2 * np.sin(2 * np.pi * (f + 1.2) * t) * np.exp(-t / (0.8 * tau))
    y += 0.08 * np.sin(2 * ph) * np.exp(-t / (0.3 * tau))
    if 5.9 * f < GRENZE:
        y += 0.12 * np.sin(5.9 * ph) * np.exp(-t / 0.03)
    y *= _rampe(t / 0.001) * _aus(t, 0.7 * dauer, 0.3 * dauer)
    klick = _klick(rng, 2000.0, 7000.0)
    y[:len(klick)] += 0.03 * klick
    return y


# --------------------------------------------------------------------------- Raum (selbst gebaut)
@functools.lru_cache(maxsize=16)
def _hall_ir(rt60: float, hell: float, samen: int) -> np.ndarray:
    """Eigener Nachhall als Stereo-Impulsantwort: dichtes Rauschen, das exponentiell abklingt (Höhen schneller
    als Tiefen), 10 ms Vorverzögerung, links und rechts verschieden, unter 200 Hz schwach (Bumm-Geräusche
    dröhnen nicht nach); Energie 1 je Kanal."""
    rng = np.random.default_rng([samen, 777])
    vor = 0.010

    def verlauf(t, f):
        rt = rt60 * (0.4 + 0.6 / (1.0 + (f / (1200.0 + 4000.0 * hell)) ** 2)) * (0.3 + 0.7 * f / (f + 250.0))
        return (np.exp(-6.91 * np.maximum(t - vor, 0.0) / rt) * _rampe((t - vor) / 0.012)
                * _tp(f, 3000.0 + 9000.0 * hell, 1) * _hp(f, 180.0, 2))
    ir = _malen(rng, min(rt60, 3.5) + 0.03, verlauf, fenster=512)
    ir /= np.sqrt(np.sum(ir ** 2, axis=0, keepdims=True))
    ir.setflags(write=False)
    return ir


def _hall(x: np.ndarray, rt60: float = 1.0, nass: float = 0.2, hell: float = 0.5, samen: int = 1) -> np.ndarray:
    """Hall anhängen: trockenes x + nass × (x gefaltet mit _hall_ir). Das Ergebnis ist um den Nachhall länger."""
    ir = _hall_ir(round(float(rt60), 3), round(float(hell), 3), int(samen))
    x = _ende(_stereo(x))
    n, m = len(x), len(ir)
    nfft = _fft_laenge(n + m)
    y = nass * np.fft.irfft(np.fft.rfft(x, nfft, axis=0) * np.fft.rfft(ir, nfft, axis=0), nfft, axis=0)[:n + m]
    y[:n] += x
    return y


def _echo(x: np.ndarray, abstand: float, rueck: float = 0.35, anzahl: int = 3, tp: float = 2500.0) -> np.ndarray:
    """Echos im Abstand abstand (s), jedes rueck-mal so laut, dunkler, abwechselnd etwas links/rechts."""
    x = _ende(_stereo(x))
    d, n = int(abstand * RATE), len(x)
    y = np.zeros((n + d * anzahl, 2))
    y[:n] += x
    dunkel = _filter(x, ("tp", tp))
    for i in range(1, anzahl + 1):
        seite = np.array([1.2, 0.8]) if i % 2 else np.array([0.8, 1.2])
        y[i * d:i * d + n] += rueck ** i * dunkel * seite
    return y


# --------------------------------------------------------------------------- Bausteine für Teppiche (nahtlos)
def _kreis_hz(f: float, n: int) -> float:
    """Nächste Frequenz mit einer ganzen Zahl von Schwingungen in n Samples (Ton passt nahtlos ans Ende)."""
    return max(1, round(f * n / RATE)) * RATE / n


def _glatt(rng, n: int, hz: float, kanaele: int = 1) -> np.ndarray:
    """Glatte, periodische Zufallskurve (Mittel 0, Streuung 1) mit Schwankungen bis etwa hz."""
    hz = max(hz, 1.5 * RATE / n)
    m = n // 2 + 1
    k = min(m, int(6 * hz * n / RATE) + 2)
    f = np.arange(k) * RATE / n
    spek = np.zeros((m, kanaele), dtype=complex)
    spek[:k] = ((rng.standard_normal((k, kanaele)) + 1j * rng.standard_normal((k, kanaele)))
                * np.exp(-0.5 * (f / hz) ** 2)[:, None])
    spek[0] = 0
    x = np.fft.irfft(spek, n, axis=0)
    s = x.std(axis=0, keepdims=True)
    return x / np.where(s > 0, s, 1.0)


def _kreis_rauschen(rng, n: int, form, kanaele: int = 2) -> np.ndarray:
    """Periodisches Rauschen mit Klangfarbe form(f) (Betrag je Frequenz), Streuung 1 – nahtlos schleifbar."""
    f = np.fft.rfftfreq(n, 1 / RATE)
    g = np.asarray(form(f), dtype=float)
    spek = (rng.standard_normal((len(f), kanaele)) + 1j * rng.standard_normal((len(f), kanaele))) * g[:, None]
    spek[0] = 0
    x = np.fft.irfft(spek, n, axis=0)
    return x / (x.std() + 1e-12)


def _falten_kreis(x: np.ndarray, h: np.ndarray) -> np.ndarray:
    """Zyklische Faltung von x (n, k) mit h – was über das Ende hinaus klingt, kommt vorne wieder herein."""
    n = len(x)
    if len(h) > n:
        g = np.zeros((n,) + h.shape[1:])
        for s in range(0, len(h), n):
            teil = h[s:s + n]
            g[:len(teil)] += teil
        h = g
    spek = np.fft.rfft(h, n, axis=0)
    if spek.ndim == 1 and x.ndim == 2:
        spek = spek[:, None]
    return np.fft.irfft(np.fft.rfft(x, axis=0) * spek, n, axis=0)


def _hall_kreis(x: np.ndarray, rt60: float, nass: float, hell: float = 0.5, samen: int = 1) -> np.ndarray:
    return x + nass * _falten_kreis(x, _hall_ir(round(float(rt60), 3), round(float(hell), 3), int(samen)))


def _lege_kreis(ziel: np.ndarray, quelle: np.ndarray, i: int, pos=0.0, staerke: float = 1.0) -> None:
    """Wie _lege, aber zyklisch (ab Sample i; was hinten übersteht, kommt vorne wieder herein)."""
    n = len(ziel)
    q = _pan(quelle, pos) if quelle.ndim == 1 else quelle
    if len(q) > n:
        g = np.zeros((n, 2))
        for s in range(0, len(q), n):
            teil = q[s:s + n]
            g[:len(teil)] += teil
        q = g
    e = i + len(q)
    if e <= n:
        ziel[i:e] += staerke * q
    else:
        ziel[i:] += staerke * q[:n - i]
        ziel[:e - n] += staerke * q[n - i:]


def _streuen_kreis(rng, ziel: np.ndarray, vorrat: list, rate: float, staerke=(0.2, 1.0), breite: float = 0.9,
                   mindestens: int = 0) -> None:
    """Streut Klänge aus vorrat zyklisch in ziel: rate pro Sekunde, gleichmäßig verteilt mit Zufall (jeder in
    seinem eigenen Zeitfenster – keine langen Lücken), zufälliger Platz im Stereobild (±breite) und Stärke."""
    n = len(ziel)
    zahl = max(mindestens, round(rate * n / RATE))
    for j in range(zahl):
        q = vorrat[int(rng.integers(len(vorrat)))]
        i = int((j + rng.random()) * n / zahl) % n
        _lege_kreis(ziel, q, i, rng.uniform(-breite, breite), rng.uniform(*staerke) ** 2)


def _pegel(x: np.ndarray, db: float) -> np.ndarray:
    """Skaliert x auf einen Effektivwert (RMS) von db dBFS."""
    r = float(np.sqrt(np.mean(x ** 2)))
    return x * (10 ** (db / 20) / r) if r > 0 else x


# --------------------------------------------------------------------------- Rezepte: Einzelgeräusche
_REZEPTE: dict = {}
_TEPPICH_REZEPTE: dict = {}


def _rezept(name: str):
    def eintragen(f):
        _REZEPTE[name] = f
        return f
    return eintragen


def _teppich(name: str):
    def eintragen(f):
        _TEPPICH_REZEPTE[name] = f
        return f
    return eintragen


@_rezept("wusch")
def _wusch(k):
    # Rauschband (≈0,6 Oktaven breit) gleitet beim Vorbeiflug von 420 Hz auf ~1,6 kHz und zurück, die
    # Lautstärke folgt (Höhepunkt nach 0,15 s = Treffpunkt), dazu ein schmales „Swish“-Band 1,8 × höher;
    # unter 150 Hz nichts; wandert dabei von links nach rechts (Varianten auch umgekehrt).
    d = 0.36 * k.zeit
    p = 0.42
    def verlauf(t, f):
        a = _vorbei(t / d, p)
        mitte = 420.0 * k.ton * 2.0 ** (1.9 * a)
        return a ** 1.3 * (_band(f, mitte, 0.6) + 0.35 * _band(f, 1.8 * mitte, 0.25)) * _tp(f, 7000.0) * _hp(f, 150.0)
    x = _malen(k.rng, d + 0.02, verlauf, fenster=512, korrelation=0.7)
    t = _t(d + 0.02)
    k.treff = p * d
    return _balance(x, k.seite * 0.7 * (2.0 * _rampe(t / d) - 1.0))


@_rezept("wusch_lang")
def _wusch_lang(k):
    # Breites Luftrauschen (1 Oktave) plus schmales, leises Pfeifband (2,6 × Mitte): schnell da (Höhepunkt
    # 0,18 s, fast in der Mitte), dann lang auslaufend und dabei tiefer (~850 → 260 Hz), während es zur
    # Seite davonfliegt (rechts, Varianten auch links) – wie etwas, das davonsaust.
    d = 1.5 * k.zeit
    p = 0.12
    def verlauf(t, f):
        a = _vorbei(t / d, p)
        mitte = 260.0 * k.ton * 2.0 ** (1.7 * a)
        return a ** 1.2 * (_band(f, mitte, 1.0) + 0.35 * _band(f, 2.6 * mitte, 0.18)) * _tp(f, 6500.0) * _hp(f, 120.0)
    x = _malen(k.rng, d + 0.03, verlauf, fenster=1024, korrelation=0.5)
    t = _t(d + 0.03)
    k.treff = p * d
    return _balance(x, k.seite * (-0.25 + 1.05 * _rampe(t / d)))


@_rezept("pling")
def _pling(k):
    # Glöckchen auf D6 (1175 Hz) aus reinen Obertönen 1–5 (Stärke 1 / 0,38 / 0,16 / 0,07 / 0,03), höhere
    # klingen schneller ab (0,42 s … 0,05 s); weicher Anschlag (1,5 ms) mit winzigem Klick; etwas Hall.
    z = k.zeit
    y = _glocke(_hz(86) * k.ton, 1.7, [(1, 1.0, 0.42 * z), (2, 0.38, 0.2 * z), (3, 0.16, 0.11 * z),
                                       (4, 0.07, 0.07 * z), (5, 0.03, 0.05 * z)])
    klick = _klick(k.rng, 3000.0, 8000.0)
    y[:len(klick)] += 0.04 * klick
    return _hall(y, 0.9, 0.16, hell=0.6, samen=2)


@_rezept("muenze")
def _muenze(k):
    # Metallisches „Klink“ (unharmonische Teiltöne um 3,9 / 5,2 / 6,6 kHz, 12 ms), dann zwei helle
    # Glockentöne eine Quinte aufwärts: C6 kurz (70 ms), G6 mit Nachklang (Obertöne 1–3 + metallischer
    # Teilton 4,2×); kleiner Hall. Bewusst nicht die Tonfolge bekannter Spiele-Münzen (die enden auf E6).
    d = 1.3
    y = np.zeros(_n(d))
    t2 = 0.07 * k.zeit
    ton1 = _glocke(_hz(84) * k.ton, 0.09, [(1, 1.0, 0.08), (2, 0.2, 0.04), (3, 0.2, 0.03)], anschlag=0.001)
    ton1 *= _aus(_t(0.09), t2 - 0.004, 0.01)
    ton2 = _glocke(_hz(91) * k.ton, d - t2, [(1, 1.0, 0.26), (2, 0.18, 0.12), (3, 0.14, 0.07), (4.2, 0.05, 0.03)],
                   anschlag=0.001)
    klink = _glocke(3870.0 * k.ton, 0.05, [(1, 1.0, 0.012), (1.35, 0.7, 0.009), (1.7, 0.4, 0.007)], anschlag=0.0005)
    y[:len(ton1)] += 0.8 * ton1
    i = int(t2 * RATE)
    y[i:i + len(ton2)] += ton2[:len(y) - i]
    y[:len(klink)] += 0.18 * klink
    y[i:i + len(klink)] += 0.1 * klink
    return _hall(y, 0.6, 0.12, hell=0.6, samen=3)


@_rezept("glitzer")
def _glitzer(k):
    # 22 winzige Glöckchen (Sinus + leiser 2. Oberton, 35–90 ms) auf Tönen der C-Dur-Pentatonik D6–E7,
    # zufällig verteilt (anfangs dichter, das erste sofort), jedes an einem anderen Platz im Stereobild,
    # insgesamt leiser werdend; feiner Lufthauch um 7 kHz; luftiger Hall.
    rng = k.rng
    d = 1.15 * k.zeit
    leiter = _leiter(86, 100)
    y = np.zeros((_n(d + 0.3), 2))
    for i in range(22):
        t0 = 0.0 if i == 0 else 0.85 * d * rng.random() ** 1.5
        tau = rng.uniform(0.035, 0.09)
        blip = _glocke(_hz(rng.choice(leiter)) * k.ton, 6 * tau, [(1, 1.0, tau), (2, 0.12, tau / 2)], anschlag=0.001)
        _lege(y, blip, t0, rng.uniform(-0.8, 0.8), rng.uniform(0.35, 1.0) * (1.0 - 0.6 * t0 / d))
    hauch = _malen(rng, d, lambda t, f: _band(f, 7000.0, 0.5) * _rampe(t / 0.05) * np.exp(-t / 0.45), fenster=512)
    _lege(y, 0.04 * hauch, 0.0)
    return _hall(y, 0.9, 0.28, hell=0.7, samen=4)


@_rezept("schimmer")
def _schimmer(k):
    # Leuchten: Töne eines C-Dur-Akkords (C5 G5 C6 E6 G6) setzen nacheinander weich ein (alle 0,12 s, je
    # 0,45 s Anstieg) – der Klang steigt auf; jeder Ton dreifach (−7/0/+7 Cent, links/Mitte/rechts) für
    # Schweben und Breite, die oberen flirren leicht (6,5 Hz); dazu ein Lufthauch, der von 2 auf 6 kHz steigt.
    rng = k.rng
    d = 1.7 * k.zeit
    t = _t(d)
    y = np.zeros((len(t), 2))
    for i, m in enumerate((72, 79, 84, 88, 91)):
        huelle = _rampe((t - 0.12 * i * k.zeit) / 0.45) * _aus(t, d - 0.6, 0.6) * 0.9 ** i
        flirren = 1.0 - 0.18 * min(1.0, i / 2) * (0.5 + 0.5 * np.sin(2 * np.pi * 6.5 * t + i))
        for cent, pos in ((-7, -0.6), (0, 0.0), (7, 0.6)):
            f = _hz(m) * k.ton * 2 ** (cent / 1200)
            y += _pan(np.sin(2 * np.pi * f * t + rng.uniform(0, 2 * np.pi)) * huelle * flirren / 3, pos)
    hauch = _malen(rng, d, lambda tt, f: (_band(f, 2000.0 * 2 ** (1.6 * np.clip(tt / d, 0, 1)), 0.6)
                                          * _rampe(tt / 0.5) * _aus(tt, d - 0.6, 0.6)), fenster=1024)
    y += 0.05 * hauch
    k.treff = 0.05
    return _hall(y, 1.2, 0.25, hell=0.6, samen=5)


@_rezept("magie")
def _magie(k):
    # Zauberwirbel: Glöckchen-Arpeggio steigt die C-Dur-Pentatonik hinauf (C5 → C7, 11 Töne, Abstand 115 ms,
    # jedes Mal 12 % schneller) und pendelt links/rechts; darunter ein Rauschband, das von 600 Hz auf
    # 4,8 kHz steigt und immer schneller im Kreis wandert (Stereo); oben ein kleines Funkeln; Hall.
    rng = k.rng
    leiter = _leiter(72, 96)
    zeiten, t0, schritt = [], 0.0, 0.115 * k.zeit
    for _ in leiter:
        zeiten.append(t0)
        t0, schritt = t0 + schritt, schritt * 0.88
    ende = zeiten[-1]
    d = ende + 0.9
    y = np.zeros((_n(d), 2))
    for i, (m, tz) in enumerate(zip(leiter, zeiten)):
        ton = _glocke(_hz(m) * k.ton, 1.2, [(1, 1.0, 0.3), (2, 0.18, 0.12), (2.76, 0.08, 0.05)], anschlag=0.002)
        _lege(y, ton, tz, 0.65 * math.sin(2.1 * i), 0.5 + 0.3 * i / len(leiter))

    def verlauf(t, f):
        s = np.clip(t / (ende + 0.3), 0, 1)
        return _band(f, 600.0 * k.ton * 2 ** (3.0 * s), 0.45) * _rampe(t / (0.7 * ende)) * _aus(t, ende + 0.1, 0.5)
    wirbel = _malen(rng, d, verlauf, fenster=1024, korrelation=0.8)
    t = _t(d)
    y += 0.07 * _balance(wirbel, 0.8 * np.sin(_phase(1.2 + 3.8 * np.clip(t / ende, 0, 1))))
    oben = _leiter(96, 103)
    for j in range(6):
        tau = rng.uniform(0.04, 0.08)
        funke = _glocke(_hz(rng.choice(oben)) * k.ton, 6 * tau, [(1, 1.0, tau)], anschlag=0.001)
        _lege(y, funke, ende + 0.03 + 0.06 * j + rng.uniform(0, 0.03), rng.uniform(-0.8, 0.8), 0.25)
    return _hall(y, 1.4, 0.3, hell=0.7, samen=6)


@_rezept("blitz_zing")
def _blitz_zing(k):
    # Blitz: weicher tiefer Tupfer (Sinus 95 → 48 Hz, 0,1 s), kurzes gedämpftes Knistern (Rauschstoß
    # 1,5–5 kHz, 6 ms) und ein heller FM-„Zing“ (Träger 950 → 1900 Hz in 0,14 s, Modulator 1,5×, Index
    # 2,2 → 0,25: erst metallisch, dann klar, Abklingen 0,23 s); dazu ein paar Funken-Glöckchen; Hall.
    rng = k.rng
    t = _t(1.0)
    tupfer = np.sin(_phase(95.0 * k.ton * (48.0 / 95.0) ** np.clip(t / 0.12, 0, 1))) * _rampe(t / 0.004) * np.exp(-t / 0.1)
    ph = _phase(950.0 * k.ton * 2.0 ** _rampe(t / 0.14))
    index = 2.2 * np.exp(-t / 0.07) + 0.25
    zing = _filter(np.sin(ph + index * np.sin(1.5 * ph)) * _rampe(t / 0.004) * np.exp(-t / (0.23 * k.zeit)), ("tp", 6000.0))
    y = _stereo(0.55 * tupfer + 0.5 * zing)
    _lege(y, _klick(rng, 1500.0, 5000.0, tau=0.006), 0.0, 0.0, 0.3)
    for _ in range(5):
        tau = rng.uniform(0.03, 0.07)
        funke = _glocke(_hz(rng.choice(_leiter(91, 100))) * k.ton, 6 * tau, [(1, 1.0, tau)], anschlag=0.001)
        _lege(y, funke, 0.05 + 0.4 * rng.random(), rng.uniform(-0.8, 0.8), 0.15)
    return _hall(y, 0.9, 0.2, hell=0.6, samen=7)


@_rezept("puff")
def _puff(k):
    # Weicher Rauschstoß (8 ms an, Abklingen 85 ms), dessen Klang schnell dunkler wird (Tiefpass 950 → 300 Hz),
    # vorne ein kurzer Lufthauch um 1,8 kHz („pff“); breit im Stereobild; kleiner Raum.
    z = k.zeit
    def verlauf(t, f):
        huelle = _rampe(t / 0.008) * np.exp(-t / (0.085 * z))
        grenze = (300.0 + 650.0 * np.exp(-t / 0.05)) * k.ton
        return huelle * (_tp(f, grenze) * _hp(f, 120.0, 1) + 0.35 * _band(f, 1800.0, 0.8) * np.exp(-t / 0.025))
    x = _malen(k.rng, 0.5 * z, verlauf, fenster=512, korrelation=0.6)
    return _hall(x, 0.5, 0.12, hell=0.3, samen=8)


@_rezept("plopp")
def _plopp(k):
    # Sinus springt in ~20 ms von 260 auf 1100 Hz (schnelle Kurve) und ist nach ~0,1 s verklungen
    # (Abklingen 28 ms), leiser 2. Oberton; ein Hauch Klick am Anfang; winziger Raum.
    t = _t(0.16)
    ph = _phase((260.0 + 840.0 * (1.0 - np.exp(-t / 0.012))) * k.ton)
    y = (np.sin(ph) + 0.12 * np.sin(2 * ph)) * _rampe(t / 0.0008) * np.exp(-t / (0.028 * k.zeit))
    klick = _klick(k.rng, 2000.0, 6000.0)
    y[:len(klick)] += 0.1 * klick
    return _hall(y, 0.3, 0.08, hell=0.4, samen=9)


@_rezept("blasen")
def _blasen(k):
    # 6 Blasen (Varianten 5–7), jede ein „Blubb“: Sinus 480–1250 Hz, der in ~35 ms um 80 % steigt und in
    # 45–80 ms verklingt; zufällig in Zeit, Tonhöhe und Raum (die erste sofort), mindestens 70 ms Abstand;
    # jede zweite platzt mit einem winzigen Knack; kleiner Hall.
    rng = k.rng
    zahl = 6 if k.variante == 0 else int(rng.integers(5, 8))
    zeiten = np.sort(rng.uniform(0.0, 0.95 * k.zeit, zahl))
    zeiten[0] = 0.0
    for i in range(1, zahl):
        zeiten[i] = max(zeiten[i], zeiten[i - 1] + 0.07)
    y = np.zeros((_n(zeiten[-1] + 0.2), 2))
    for i, t0 in enumerate(zeiten):
        dauer = rng.uniform(0.045, 0.08)
        pos = rng.uniform(-0.6, 0.6)
        _lege(y, _blubb(rng.uniform(480.0, 1250.0) * k.ton, dauer), t0, pos, rng.uniform(0.6, 1.0))
        if i % 2 == 1:
            _lege(y, _klick(rng, 2500.0, 7000.0), t0 + dauer, pos, 0.12)
    return _hall(y, 0.5, 0.15, hell=0.5, samen=10)


@_rezept("platsch")
def _platsch(k):
    # Eintauchen = tiefes „Plunk“ (Sinus 150 → 70 Hz, 70 ms); Spritzer = Rauschen, das hell beginnt (Mitte
    # 2,8 kHz) und dunkler ausklingt (1,3 kHz; 0,12 s + Rest 0,4 s); danach 22 winzige Tropfen-Blubbs
    # (1,1–3 kHz) überall im Raum und 3 tiefe Gluckser; kleiner Hall.
    rng = k.rng
    d = 1.2 * k.zeit
    y = np.zeros((_n(d), 2))
    t = _t(0.3)
    plunk = _rund(np.sin(_phase(150.0 * k.ton * (70.0 / 150.0) ** np.clip(t / 0.06, 0, 1))) * _rampe(t / 0.003) * np.exp(-t / 0.07))
    _lege(y, plunk, 0.0, 0.0, 0.55)

    def verlauf(tt, f):
        huelle = _rampe(tt / 0.004) * (0.75 * np.exp(-tt / 0.12) + 0.25 * np.exp(-tt / (0.4 * k.zeit)))
        return huelle * _band(f, (1300.0 + 1500.0 * np.exp(-tt / 0.15)) * k.ton, 1.1) * _tp(f, 7000.0) * _hp(f, 250.0)
    _lege(y, _malen(rng, d, verlauf, fenster=512, korrelation=0.5), 0.0, 0.0, 0.28)
    for _ in range(22):
        t0 = 0.04 + 0.75 * d * rng.random() ** 1.7
        _lege(y, _blubb(rng.uniform(1100.0, 3000.0) * k.ton, rng.uniform(0.015, 0.035)), t0,
              rng.uniform(-0.9, 0.9), 0.25 * math.exp(-t0 / 0.5))
    for _ in range(3):
        _lege(y, _blubb(rng.uniform(280.0, 520.0) * k.ton, rng.uniform(0.05, 0.09)), rng.uniform(0.08, 0.35),
              rng.uniform(-0.4, 0.4), 0.35)
    return _hall(y, 0.6, 0.15, hell=0.5, samen=11)


@_rezept("tropfen")
def _tropfen(k):
    # Ein „Blubb“: Sinus steigt in 60 ms von 520 auf 1600 Hz (exponentiell) und verklingt in ~0,15 s;
    # winziger Aufschlag-Tick; zwei leise, dunklere Echos (0,15 s) und Hall wie in einer Höhle.
    t = _t(0.2)
    ph = _phase(520.0 * k.ton * (1600.0 / 520.0) ** np.clip(t / (0.06 * k.zeit), 0, 1))
    y = (np.sin(ph) + 0.08 * np.sin(2 * ph)) * _rampe(t / 0.0015) * np.exp(-t / 0.045)
    tick = _klick(k.rng, 3000.0, 8000.0)
    y[:len(tick)] += 0.05 * tick
    return _hall(_echo(y, 0.15, 0.3, 2, 2500.0), 1.0, 0.25, hell=0.5, samen=12)


@_rezept("klirr")
def _klirr(k):
    # Eis knistert: 45 winzige Knackser (gefilterte Rauschstöße 2–5 kHz, 1–2 ms), erst mehr, dann weniger,
    # über das ganze Stereobild; dazu 6 gläserne Klänge (unharmonische Teiltöne 1 / 2,32 / 4,25 um
    # 1,7–3 kHz, 60–150 ms); leiser Hall. Fein und weich, nicht spitz.
    rng = k.rng
    d = 1.0 * k.zeit
    y = np.zeros((_n(d + 0.2), 2))
    for i in range(45):
        t0 = 0.0 if i == 0 else 0.85 * d * rng.random() ** 1.3
        _lege(y, _klick(rng, 2000.0, 5000.0, tau=rng.uniform(0.0004, 0.001)), t0, rng.uniform(-0.8, 0.8),
              rng.uniform(0.15, 0.7) ** 1.5)
    for _ in range(6):
        tau = rng.uniform(0.06, 0.15)
        glas = _glocke(rng.uniform(1700.0, 3000.0) * k.ton, 5 * tau,
                       [(1, 1.0, tau), (2.32, 0.35, 0.6 * tau), (4.25, 0.08, 0.35 * tau)], anschlag=0.001)
        _lege(y, glas, 0.02 + 0.7 * d * rng.random(), rng.uniform(-0.7, 0.7), 0.35)
    return _hall(y, 0.8, 0.25, hell=0.6, samen=13)


@_rezept("kaelte")
def _kaelte(k):
    # Kalter Hauch („hhhh“ wie Atem in der Kälte): breites, luftiges Rauschen um 2,8 kHz (1,1 Oktaven; unter
    # 900 Hz weich weg, über 7 kHz steil weg – so bleibt es weich statt scharf), das leicht wabert, darunter
    # weicher Nebel um 600 Hz; schwillt in 0,35 s an und verweht; drei sehr leise, gläserne Töne (Eiskristalle
    # C7–G7); Hall.
    rng = k.rng
    d = 1.8 * k.zeit
    p = rng.uniform(0, 2 * np.pi)
    def verlauf(t, f):
        huelle = _rampe(t / 0.35) * _aus(t, d - 0.6, 0.6)
        mitte = 2800.0 * k.ton * (1.0 + 0.15 * np.sin(2 * np.pi * 0.9 * t + p))
        return huelle * (_band(f, mitte, 1.1) * _hp(f, 900.0) * _tp(f, 7000.0, 4) + 0.18 * _band(f, 600.0, 1.0))
    y = 0.25 * _malen(rng, d, verlauf, fenster=1024, korrelation=0.2)
    for _ in range(3):
        ton = _glocke(_hz(rng.choice(_leiter(96, 103))) * k.ton, 1.4, [(1, 1.0, 0.35), (2.32, 0.25, 0.15)], anschlag=0.03)
        _lege(y, ton, rng.uniform(0.15, 0.9 * d - 0.3), rng.uniform(-0.7, 0.7), 0.12)
    k.treff = 0.05
    return _hall(y, 1.0, 0.2, hell=0.6, samen=14)


@_rezept("rauch")
def _rauch(k):
    # Weiches, grummelndes Rauschen: tiefes Band um 180 Hz (1,2 Oktaven), das langsam wabert (1,3 und
    # 2,9 Hz), dazu leises Zischen um 1,8 kHz; schwillt in 0,3 s an, klingt in 0,7 s aus.
    rng = k.rng
    d = 2.0 * k.zeit
    p1, p2 = rng.uniform(0, 2 * np.pi, 2)
    def verlauf(t, f):
        huelle = _rampe(t / 0.3) * _aus(t, d - 0.7, 0.7)
        wabern = 1.0 + 0.35 * (0.6 * np.sin(2 * np.pi * 1.3 * t + p1) + 0.4 * np.sin(2 * np.pi * 2.9 * t + p2))
        return huelle * (wabern * _band(f, 180.0 * k.ton, 1.2) + 0.3 * _band(f, 1800.0 * k.ton, 1.0) * _tp(f, 6000.0))
    k.treff = 0.05
    return _malen(rng, d, verlauf, fenster=2048, korrelation=0.3)


@_rezept("wind")
def _wind(k):
    # Windstoß: Rauschen durch ein mitwanderndes Resonanzband (300 → 650 Hz an der stärksten Stelle = leises
    # Heulen) plus breites Luftrauschen und ein Hauch Blätterrascheln; schwillt an (Höhepunkt 0,9 s) und ab,
    # zieht von links nach rechts (Varianten auch umgekehrt).
    d = 2.3 * k.zeit
    p = 0.4
    def verlauf(t, f):
        a = _vorbei(t / d, p)
        heulen = _band(f, 300.0 * k.ton * 2.0 ** (1.1 * a), 0.22)
        return a * (heulen + 0.7 * _band(f, 500.0 * k.ton, 1.4) + 0.12 * a * _band(f, 3000.0, 0.8)) * _tp(f, 7000.0)
    x = _malen(k.rng, d, verlauf, fenster=2048, korrelation=0.5)
    k.treff = 0.1
    return _balance(x, k.seite * 0.6 * (2.0 * _rampe(_t(d) / d) - 1.0))


_RHYTHMEN = ((1, 1, 1, 1, 1), (1, 0.5, 0.5, 1, 1), (0.5, 0.5, 1, 0.5, 0.5), (1, 1, 0.5, 0.5, 1), (1.5, 0.5, 1, 0.5, 0.5))


def _gute_melodie(folge: list[int], n: int) -> bool:
    if min(folge) < 0 or max(folge) >= n:
        return False
    if any(a == b for a, b in itertools.pairwise(folge)):      # keine Tonwiederholung
        return False
    if any(a == c for a, c in zip(folge, folge[2:])):          # kein Hin-und-Her (A-B-A)
        return False
    if any(abs(b - a) > 3 for a, b in itertools.pairwise(folge)):  # keine großen Sprünge
        return False
    return len(set(folge)) >= 4


def _melodie(rng, laenge: int = 6) -> list[int]:
    """Erfindet eine kurze Melodie (MIDI) aus der C-Dur-Pentatonik C5–C7: Bogenform (erst eher aufwärts, dann
    abwärts), Schritte höchstens 3 Leitertöne, keine Tonwiederholung, kein Hin-und-Her, mindestens 4
    verschiedene Töne, Schluss auf einem C – so entsteht jedes Mal eine neue kleine Phrase statt eines
    bekannten Liedes (bekannte Kinder- und Weihnachtslieder beginnen mit Wiederholungen oder Hin-und-Her)."""
    leiter = _leiter(72, 96)
    grundtoene = [i for i, m in enumerate(leiter) if m % 12 == 0]
    for _ in range(500):
        folge = [int(rng.choice([2, 3, 4, 5]))]
        for s in range(1, laenge - 1):
            schritte = (1, 2, 3, -1, -2) if s <= (laenge - 1) // 2 else (-1, -2, -3, 1, 2)
            folge.append(folge[-1] + int(rng.choice(schritte, p=(0.4, 0.25, 0.1, 0.15, 0.1))))
        folge.append(min(grundtoene, key=lambda g: (abs(g - folge[-1]), g)))
        if _gute_melodie(folge, len(leiter)):
            return [leiter[i] for i in folge]
    return [76, 79, 84, 81, 74, 72]


@_rezept("noten")
def _noten(k):
    # Spieluhr: der Code erfindet je Variante eine neue Melodie (_melodie: 6 Töne, C-Dur-Pentatonik C5–C7,
    # Bogenform, endet auf C), Rhythmus aus einer kleinen Auswahl, Achtel ≈ 0,19 s. Jeder Ton ist ein
    # Spieluhr-Zinken (Sinus mit Schwebung, kurzer hoher Eigenton als „Ping“, Stift-Klick); erster und
    # letzter Ton bekommen einen tieferen Begleitton; kleiner Raum.
    rng = k.rng
    melodie = _melodie(rng)
    rhythmus = _RHYTHMEN[int(rng.integers(len(_RHYTHMEN)))] if k.variante else _RHYTHMEN[0]
    zeiten = np.concatenate([[0.0], np.cumsum(rhythmus)]) * 0.19 * k.zeit
    letzter = len(melodie) - 1
    y = np.zeros((_n(zeiten[-1] + 1.35), 2))
    for i, (m, tz) in enumerate(zip(melodie, zeiten)):
        _lege(y, _zinken(rng, _hz(m) * k.ton, 1.3 if i == letzter else 0.9), tz, 0.15 * math.sin(1.7 * i),
              1.0 if i in (0, letzter) else 0.85)
        if i in (0, letzter):
            begleit = 60 if i == 0 else max(60, m - 12)
            _lege(y, _zinken(rng, _hz(begleit) * k.ton, 1.3 if i == letzter else 0.9), tz, -0.2, 0.45)
    return _hall(y, 1.1, 0.25, hell=0.5, samen=15)


@_rezept("feuerwerk")
def _feuerwerk(k):
    # Wie die Animation (Rakete steigt 0,55 s, dann platzt sie): Pfeifen nach oben (Sinus 650 → 1500 Hz mit
    # Zittern + leises Zischen), weicher Knall (Sinus 110 → 55 Hz + dumpfes Rauschen < 1,1 kHz, Hall wie
    # draußen), danach Knistern aus vielen winzigen Funken überall im Stereobild; eine zweite, leisere
    # Rakete 0,6 s später.
    rng = k.rng
    steig = 0.55
    y = np.zeros((_n(2.45), 2))
    for nr, (start, laut) in enumerate(((0.0, 1.0), (0.6 * k.zeit, 0.6))):
        t = _t(steig)
        s = t / steig
        ph = _phase(650.0 * k.ton * (1500.0 / 650.0) ** (s ** 0.8) * (1.0 + 0.015 * np.sin(2 * np.pi * 9.0 * t)))
        pfeifen = (np.sin(ph) + 0.1 * np.sin(2 * ph)) * _rampe(t / 0.1) * (0.6 + 0.4 * s) * _aus(t, steig - 0.03, 0.03)
        zischen = _malen(rng, steig, lambda tt, ff: _band(ff, 3200.0, 0.7) * _rampe(tt / 0.1) * _aus(tt, steig - 0.06, 0.05),
                         fenster=512, korrelation=0.5)
        pos = -0.3 if nr == 0 else 0.35
        _lege(y, _balance(0.3 * _stereo(pfeifen) + 0.04 * zischen, pos), start, 0.0, laut)
        knall = start + steig
        t = _t(0.6)
        bumm = _rund(np.sin(_phase(110.0 * k.ton * 0.5 ** np.clip(t / 0.15, 0, 1))) * _rampe(t / 0.004) * np.exp(-t / 0.12))
        dumpf = _norm(_filter(rng.standard_normal(len(t)) * _rampe(t / 0.002) * np.exp(-t / 0.05), ("tp", 1100.0), ("tp", 1100.0)))
        _lege(y, 0.8 * bumm + 0.6 * dumpf, knall, pos, laut)
        for _ in range(int(70 * laut)):
            tz = knall + 0.05 + 1.2 * rng.random() ** 1.6
            _lege(y, _klick(rng, 2000.0, 6000.0, tau=rng.uniform(0.0004, 0.0012)), tz, pos + rng.uniform(-0.6, 0.6),
                  laut * rng.uniform(0.15, 0.5) * math.exp(-(tz - knall) / 0.7))
    return _hall(y, 1.5, 0.3, hell=0.5, samen=16)


@_rezept("regenbogen")
def _regenbogen(k):
    # Harfe: 11 gezupfte Saiten (Karplus-Strong) spielen ein Glissando die C-Dur-Pentatonik hinauf (C4 → C6,
    # alle ~85 ms), tiefe Saiten links, hohe rechts – wie der Bogen; oben ein leises Glöckchen (C7);
    # weicher Hall.
    rng = k.rng
    leiter = _leiter(60, 84)
    abstand = 0.085 * k.zeit
    y = np.zeros((_n(abstand * (len(leiter) - 1) + 1.5), 2))
    for i, m in enumerate(leiter):
        t0 = i * abstand + (rng.uniform(-0.008, 0.008) if i else 0.0)
        saite = _zupfen(rng, _hz(m) * k.ton, 1.5, t60=1.6 - 0.6 * i / len(leiter), hell=0.45)
        _lege(y, saite, t0, -0.6 + 1.2 * i / (len(leiter) - 1), 0.8 + 0.2 * i / len(leiter))
    oben = _glocke(_hz(96) * k.ton, 1.4, [(1, 1.0, 0.35), (2, 0.2, 0.15)], anschlag=0.002)
    _lege(y, oben, (len(leiter) - 1) * abstand, 0.6, 0.15)
    return _hall(y, 1.4, 0.3, hell=0.5, samen=17)


@_rezept("boing")
def _boing(k):
    # Sprungfeder: Ton schnellt in ~0,15 s von 170 auf ~420 Hz hoch und federt deutlich nach (14 Hz, ±10 %,
    # klingt in 0,4 s aus); obertonreich (Teiltöne 1/r) mit einem Formant, der stark mit der Feder wandert
    # („wah“ wie eine Maultrommel); kurzer Zupf-Anschlag; kaum Raum.
    d = 0.78 * k.zeit
    t = _t(d)
    feder = np.sin(2 * np.pi * 14.0 * t / k.zeit) * np.exp(-t / 0.4)
    f = 170.0 * k.ton * (1.0 + 1.45 * (1.0 - np.exp(-t / 0.05))) * (1.0 + 0.1 * feder)
    formant = 1300.0 * k.ton * (1.0 + 0.7 * feder)
    y = _harmonisch(f, lambda r, fr: (0.15 + _band(fr, formant, 0.55)) / r ** 1.1, grenze=6000.0)
    y *= _rampe(t / 0.003) * np.exp(-t / 0.22) * _aus(t, d - 0.15, 0.15)
    zupf = _klick(k.rng, 300.0, 3000.0, tau=0.002)
    y[:len(zupf)] += 0.12 * zupf
    return _hall(y, 0.4, 0.1, hell=0.4, samen=18)


@_rezept("fallen")
def _fallen(k):
    # Lotospfeife rutscht von 1450 auf 320 Hz – erst langsam, dann immer schneller (Kurve ^1,7), leichtes
    # Vibrato (6,5 Hz, ±1,2 %), etwas Atemrauschen; 40 ms Einsatz, am Ende weich aus.
    d = 1.3 * k.zeit
    t = _t(d)
    s = np.clip(t / (1.15 * k.zeit), 0, 1) ** 1.7
    f = 1450.0 * k.ton * (320.0 / 1450.0) ** s * (1.0 + 0.012 * np.sin(2 * np.pi * 6.5 * t))
    return _pfeife(k.rng, f, _rampe(t / 0.04) * (1.0 - 0.2 * t / d) * _aus(t, d - 0.15, 0.15))


@_rezept("plumps")
def _plumps(k):
    # Weicher Aufprall: Körper = Sinus fällt von 180 auf 70 Hz (mit leiser Oktave, Abklingen 60 ms, nach 0,3 s
    # vorbei), dumpfes Rauschen um 400 Hz (Aufschlag, 45 ms – trägt den Plumps auch auf dem Handy) und ein leiser
    # Stoff-Klaps um 800 Hz; über 2,5 kHz weich weg; kleiner Raum.
    rng = k.rng
    t = _t(0.5)
    ph = _phase(180.0 * k.ton * (70.0 / 180.0) ** np.clip(t / 0.07, 0, 1))
    koerper = ((np.sin(ph) + 0.3 * np.sin(2 * ph)) * _rampe(t / 0.0025) * np.exp(-t / (0.06 * k.zeit))
               * _aus(t, 0.15, 0.15))
    rauschen = rng.standard_normal(len(t)) * _rampe(t / 0.001)
    dumpf = _filter(rauschen * np.exp(-t / 0.045), ("bp", 400.0 * k.ton, 0.6), ("tp", 900.0))
    klaps = _filter(rauschen * np.exp(-t / 0.012), ("bp", 800.0, 0.8))
    y = _filter(0.6 * koerper + 1.0 * _norm(dumpf) + 0.45 * _norm(klaps), ("tp", 2500.0))
    return _hall(y, 0.35, 0.08, hell=0.2, samen=19)


@_rezept("knall")
def _knall(k):
    # Comic-„Bumm“: kurzer, gefilterter Rauschstoß als Anschlag (700 Hz – 4,5 kHz, steil, 6 ms), runder Körper
    # (Sinus 170 → 62 Hz mit leiser Oktave und Duodezime = warm, Abklingen 0,08 s, nach 0,45 s vorbei), ein
    # deutlicher „Bonk“ (Sinus 380 → 200 Hz, 55 ms) und ein kräftiger „Klatsch“ im Mittelton (950 Hz, 35 ms) –
    # Bonk und Klatsch tragen den Schlag auch auf dem Handy; kleiner Raum – knackig, ohne Nachdröhnen, nicht schrill.
    rng = k.rng
    t = _t(0.9)
    ph = _phase(170.0 * k.ton * (62.0 / 170.0) ** np.clip(t / 0.08, 0, 1))
    koerper = ((np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.12 * np.sin(3 * ph)) * _rampe(t / 0.001)
               * np.exp(-t / (0.08 * k.zeit)) * _aus(t, 0.25, 0.2))
    bonk = np.sin(_phase(380.0 * k.ton * (200.0 / 380.0) ** np.clip(t / 0.07, 0, 1))) * _rampe(t / 0.001) * np.exp(-t / 0.055)
    anschlag = _filter(rng.standard_normal(len(t)) * np.exp(-t / 0.006) * _rampe(t / 0.0004), ("hp", 700.0), ("tp", 4500.0),
                       ("tp", 4500.0))
    klatsch = _filter(rng.standard_normal(len(t)) * np.exp(-t / 0.035) * _rampe(t / 0.001), ("bp", 950.0, 0.7),
                      ("tp", 5000.0))
    y = 0.65 * koerper + 0.8 * bonk + 0.5 * _norm(anschlag) + 0.9 * _norm(klatsch)
    return _hall(y, 0.5, 0.14, hell=0.4, samen=20)


@_rezept("donner")
def _donner(k):
    # Ferner Donner: tiefes Rauschen (Mitte 90 Hz, 1,3 Oktaven, über 700 Hz weich weg, dazu Grollen um 300 Hz,
    # das man auch auf dem Handy hört) rollt in vier weichen Wellen (0,12 / 0,45 / 0,9 / 1,4 s) und klingt aus;
    # vorne ein gedämpftes Grollen um 500 Hz statt eines Krachens; breiter, langer Hall. Leise und rund, nie
    # erschreckend.
    rng = k.rng
    d = 2.3 * k.zeit
    wellen = [(0.12, 0.10, 0.55), (0.45, 0.18, 1.0), (0.9, 0.25, 0.75), (1.4, 0.3, 0.45)]
    if k.variante:
        wellen = [(m + rng.uniform(-0.06, 0.06), b, a * rng.uniform(0.8, 1.1)) for m, b, a in wellen]
    def verlauf(t, f):
        huelle = sum(a * np.exp(-0.5 * ((t - m * k.zeit) / b) ** 2) for m, b, a in wellen) * _rampe(t / 0.08) * _aus(t, d - 0.4, 0.4)
        return huelle * (_band(f, 90.0, 1.3) * _tp(f, 700.0) + 0.5 * _band(f, 300.0, 0.8))
    y = _malen(rng, d, verlauf, fenster=4096, korrelation=0.3)
    grollen = _malen(rng, 0.45, lambda t, f: _band(f, 500.0, 0.9) * _rampe(t / 0.02) * np.exp(-t / 0.12), fenster=1024, korrelation=0.4)
    _lege(y, grollen, 0.0, 0.0, 0.3)
    return _hall(y, 1.8, 0.3, hell=0.2, samen=21)


@_rezept("aufladen")
def _aufladen(k):
    # Aufladen: zwei Töne (Grundton + Quinte, Teiltöne 1/r^1,6) steigen in 1,4 s von 134 Hz bis E5 (659 Hz),
    # pulsieren dabei immer schneller (7 → 26 Hz) und werden lauter; ein Rauschband steigt mit (400 Hz →
    # 4 kHz); oben ein heller Pling (E6) = „voll“.
    rng = k.rng
    voll = 1.4 * k.zeit
    t = _t(voll + 0.6)
    s = np.clip(t / voll, 0, 1)
    f = _hz(76) * k.ton * 2.0 ** (2.3 * (s ** 1.3 - 1.0))
    puls = 1.0 - 0.35 * (0.5 + 0.5 * np.sin(_phase(7.0 + 19.0 * s ** 1.5)))
    ton = _harmonisch(f, lambda r, fr: r ** -1.6, grenze=6000.0) + 0.45 * _harmonisch(1.5 * f, lambda r, fr: r ** -1.8, grenze=6000.0)
    huelle = (0.25 + 0.75 * s ** 1.2) * _rampe(t / 0.02) * _aus(t, voll, 0.06)
    y = _stereo(ton * huelle * puls)
    rauschen = _malen(rng, voll + 0.6, lambda tt, ff: (_band(ff, 400.0 * 2 ** (3.3 * np.clip(tt / voll, 0, 1)), 0.6)
                                                       * (0.25 + 0.75 * np.clip(tt / voll, 0, 1)) * _aus(tt, voll, 0.06)), fenster=1024)
    y += 0.15 * rauschen
    _lege(y, _glocke(_hz(88) * k.ton, 1.2, [(1, 1.0, 0.3), (2, 0.3, 0.12), (3, 0.1, 0.07)]), voll, 0.0, 0.6)
    return _hall(y, 0.8, 0.15, hell=0.5, samen=22)


@_rezept("schockwelle")
def _schockwelle(k):
    # Druckwelle: kurzer, warmer Bumm – Sinus gleitet in 0,18 s von 120 auf 55 Hz, mit leiser Oktave und Duodezime
    # (warm, nicht brummig), 6 ms Einsatz, Abklingen 0,13 s, nach 0,65 s ganz vorbei (kein Nachdröhnen) – dazu
    # ein dumpfer Luftstoß (Rauschen um 260 Hz, 0,1 s), den man auch auf dem Handy hört. Darüber das Wusch der
    # Welle: ein breites Rauschband fällt von 2,4 kHz auf 300 Hz (1,1 s) und breitet sich dabei von der Mitte
    # über das ganze Stereobild aus; Hall.
    rng = k.rng
    d = 1.6 * k.zeit
    t = _t(d)
    ph = _phase(120.0 * k.ton * (55.0 / 120.0) ** np.clip(t / 0.18, 0, 1))
    bumm = (np.sin(ph) + 0.3 * np.sin(2 * ph) + 0.1 * np.sin(3 * ph)) * _rampe(t / 0.006) * np.exp(-t / 0.13) * _aus(t, 0.4, 0.25)
    luft = _norm(_filter(rng.standard_normal(len(t)) * _rampe(t / 0.004) * np.exp(-t / 0.1), ("bp", 260.0, 0.7),
                         ("tp", 700.0)))
    def verlauf(tt, f):
        mitte = 2400.0 * k.ton * (300.0 / 2400.0) ** np.clip(tt / (1.1 * k.zeit), 0, 1)
        return _rampe(tt / 0.03) * np.exp(-tt / (0.42 * k.zeit)) * _band(f, mitte, 0.85) * _tp(f, 6000.0) * _hp(f, 150.0)
    welle_mitte = _malen(rng, d, verlauf, fenster=1024, korrelation=1.0)
    welle_breit = _malen(rng, d, verlauf, fenster=1024, korrelation=0.0)
    s = _rampe(t / 0.45)[:, None]
    y = _stereo(0.7 * bumm + 0.5 * luft) + 0.85 * ((1.0 - s) * welle_mitte + s * welle_breit)
    k.treff = 0.02
    return _hall(y, 1.1, 0.22, hell=0.4, samen=23)


@_rezept("strahl")
def _strahl(k):
    # Energiestrahl: kurzer Zap (FM-Ton fällt in 80 ms von 2400 auf 500 Hz), dann ein warmes Summen (A2 mit
    # verstimmter Oktave und Quinte, Teiltöne bis 2,2 kHz), das pulsiert (11 Hz) und durch einen langsam
    # wandernden Kammfilter schimmert; leises Elektro-Knistern um 1,6 kHz; am Ende sinkt der Ton und verklingt.
    rng = k.rng
    d = 1.5 * k.zeit
    t = _t(d)
    tz = _t(0.12)
    phz = _phase(2400.0 * k.ton * (500.0 / 2400.0) ** np.clip(tz / 0.08, 0, 1))
    zap = np.sin(phz + 2.0 * np.exp(-tz / 0.04) * np.sin(0.5 * phz)) * _rampe(tz / 0.001) * np.exp(-tz / 0.04)
    aus = d - 0.3
    f0 = _hz(45) * k.ton * (1.0 - 0.12 * _rampe((t - aus) / 0.3))
    def weich(r, fr):
        return _tp(fr, 2200.0, 2) / r
    summen = (_harmonisch(f0, weich, grenze=4000.0) + 0.6 * _harmonisch(2.003 * f0, weich, grenze=4000.0)
              + 0.35 * _harmonisch(3.002 * f0, weich, grenze=4000.0))
    summen *= _rampe((t - 0.03) / 0.06) * _aus(t, aus, 0.3) * (1.0 - 0.25 * (0.5 + 0.5 * np.sin(2 * np.pi * 11.0 * t)))
    verz = (0.0015 + 0.001 * np.sin(2 * np.pi * 0.8 * t)) * RATE
    summen = summen + 0.7 * np.interp(np.arange(len(t)) - verz, np.arange(len(t)), summen)
    p = rng.uniform(0, 2 * np.pi, 2)
    def verlauf(tt, f):
        flackern = 0.6 + 0.4 * np.sin(2 * np.pi * 17.0 * tt + p[0]) * np.sin(2 * np.pi * 5.0 * tt + p[1])
        return _band(f, 1600.0, 0.5) * flackern * _rampe((tt - 0.03) / 0.06) * _aus(tt, aus, 0.3)
    y = _stereo(0.6 * _norm(summen))
    y += 0.06 * _malen(rng, d, verlauf, fenster=1024, korrelation=0.3)
    _lege(y, zap, 0.0, 0.0, 0.5)
    return _hall(y, 0.8, 0.15, hell=0.4, samen=24)


@_rezept("stein")
def _stein(k):
    # Steine bröckeln: 26 kurze Klopfer, jeder ein Rauschimpuls plus 2–3 gedämpfte Eigenschwingungen
    # (250–1400 Hz, 12–35 ms; große Brocken tiefer und länger, mit dumpfem Puls ~110 Hz), anfangs dicht und
    # groß, dann seltener und kleiner; darunter Geröll-Rauschen um 250 Hz; kleiner Raum.
    rng = k.rng
    d = 1.4 * k.zeit
    y = np.zeros((_n(d), 2))
    tt = _t(0.12)
    for i in range(26):
        t0 = 0.0 if i == 0 else 1.05 * k.zeit * rng.random() ** 1.8
        groesse = (1.0 if i == 0 else rng.random()) * (1.0 - 0.5 * t0 / d)
        klopf = np.zeros(len(tt))
        for _ in range(int(rng.integers(2, 4))):
            fm = rng.uniform(250.0, 1400.0) * (1.25 - 0.6 * groesse) * k.ton
            tau = rng.uniform(0.012, 0.035) * (0.7 + 0.8 * groesse)
            klopf += rng.uniform(0.5, 1.0) * np.sin(2 * np.pi * fm * tt) * np.exp(-tt / tau)
        if groesse > 0.6:
            klopf += 0.8 * groesse * np.sin(2 * np.pi * 110.0 * k.ton * tt) * np.exp(-tt / 0.05)
        klopf *= _rampe(tt / 0.0004)
        kl = _klick(rng, 600.0, 5000.0, tau=0.001)
        klopf[:len(kl)] += 0.5 * kl
        _lege(y, klopf, t0, rng.uniform(-0.6, 0.6), 0.3 + 0.7 * groesse)
    geroell = _malen(rng, d, lambda t, f: _band(f, 250.0, 1.2) * _rampe(t / 0.02) * np.exp(-np.maximum(t - 0.1, 0.0) / 0.4),
                     fenster=1024, korrelation=0.4)
    _lege(y, geroell, 0.0, 0.0, 0.12)
    return _hall(y, 0.7, 0.15, hell=0.4, samen=25)


@_rezept("schweben")
def _schweben(k):
    # Sanftes Summen: G-Dur-Akkord (G3 D4 G4 H4) aus weichen Tönen (Sinus + leiser 2. Oberton, je zwei
    # Stimmen ±5 Cent links/rechts), steigt langsam um 4 Halbtöne (weiche S-Kurve), 0,6 s Einsatz, leichtes
    # Vibrato; ein Lufthauch steigt mit (900 → 2200 Hz); Hall.
    rng = k.rng
    d = 2.1 * k.zeit
    t = _t(d)
    gleiten = 2.0 ** (4.0 / 12 * _rampe(t / d)) * (1.0 + 0.003 * np.sin(2 * np.pi * 5.0 * t))
    huelle = _rampe(t / 0.6) * _aus(t, d - 0.5, 0.5)
    y = np.zeros((len(t), 2))
    for m, a in ((55, 0.6), (62, 0.5), (67, 0.45), (71, 0.25)):
        for cent, pos in ((-5, -0.5), (5, 0.5)):
            ph = _phase(_hz(m) * k.ton * 2 ** (cent / 1200) * gleiten) + rng.uniform(0, 2 * np.pi)
            y += _pan(a * (np.sin(ph) + 0.1 * np.sin(2 * ph)) * huelle, pos)
    hauch = _malen(rng, d, lambda tt, f: (_band(f, 900.0 * 2 ** (1.3 * np.clip(tt / d, 0, 1)), 0.7)
                                          * _rampe(tt / 0.6) * _aus(tt, d - 0.5, 0.5)), fenster=1024)
    y += 0.06 * hauch
    k.treff = 0.05
    return _hall(y, 1.2, 0.25, hell=0.5, samen=26)


@_rezept("tuer")
def _tuer(k):
    # Tür: zuerst das Schloss – zwei kurze Klicks (Rauschimpuls + Metall-Klang 1,8 kHz, 25 ms auseinander)
    # mit kleinem Holz-Klopf (Sinus 180 Hz); dann ein kurzes, hohes Quietschen der Angel: Reib-Impulse
    # (300 → 520 → 380 pro Sekunde, leicht unregelmäßig) regen Resonanzen bei 1,1 / 2,3 / 3,4 kHz an.
    # Hoch und kurz = lustig, nicht gruselig.
    rng = k.rng
    y = np.zeros(_n(0.75 * k.zeit))
    tt = _t(0.08)
    for t0, laut in ((0.0, 1.0), (0.025, 0.7)):
        teil = 0.6 * np.sin(2 * np.pi * 1800.0 * k.ton * tt) * np.exp(-tt / 0.012) * _rampe(tt / 0.0005)
        kl = _klick(rng, 1500.0, 6000.0, tau=0.0012)
        teil[:len(kl)] += kl
        i = int(t0 * RATE)
        y[i:i + len(teil)] += laut * teil
    y[:len(tt)] += 0.5 * np.sin(2 * np.pi * 180.0 * k.ton * tt) * np.exp(-tt / 0.03) * _rampe(tt / 0.001)
    q = 0.3 * k.zeit
    t = _t(q)
    p = rng.uniform(0, 2 * np.pi, 2)
    rate = (300.0 + 220.0 * _rampe(t / (0.6 * q)) - 140.0 * _rampe((t - 0.6 * q) / (0.4 * q))) * k.ton
    rate *= 1.0 + 0.04 * np.sin(2 * np.pi * 23.0 * t + p[0]) + 0.03 * np.sin(2 * np.pi * 41.0 * t + p[1])
    stellen = np.flatnonzero(np.diff(np.floor(np.cumsum(rate) / RATE)) > 0) + 1
    impulse = np.zeros(len(t))
    impulse[stellen] = (_rampe(t / 0.03) * _aus(t, q - 0.05, 0.05))[stellen] * rng.uniform(0.7, 1.0, len(stellen))
    tr = _t(0.02)
    resonanz = (np.sin(2 * np.pi * 1100.0 * k.ton * tr) * np.exp(-tr / 0.006)
                + 0.6 * np.sin(2 * np.pi * 2300.0 * k.ton * tr) * np.exp(-tr / 0.004)
                + 0.3 * np.sin(2 * np.pi * 3400.0 * k.ton * tr) * np.exp(-tr / 0.003))
    quietschen = _norm(np.convolve(impulse, resonanz)[:len(t)])
    i = int(0.07 * RATE)
    y[i:i + len(quietschen)] += 0.5 * quietschen[:len(y) - i]
    return _hall(y, 0.4, 0.1, hell=0.5, samen=27)


@_rezept("tada")
def _tada(k):
    # „Ta-daa!“: zwei Blechbläser-Akkorde – kurzes „Ta“ (G-Dur: G3 H3 D4 G4) und langes „Daa“ (C-Dur: C3 C4
    # E4 G4 C5, ab 0,17 s, ~1 s gehalten). Jede Stimme: Obertöne 1/r, deren Klang sich beim Einsatz öffnet
    # (Tiefpass 700 → ~3000 → 1600 Hz), kleiner Anblas-Schleifer (−1,8 % → 0), später Vibrato 5,5 Hz;
    # Stimmen leicht verstimmt und verteilt; dazu ein Glöckchen (C7) und ein Hauch Becken.
    # Akkordfolge V → I (Kadenz), keine Melodie.
    rng = k.rng
    da = 0.17 * k.zeit
    halten = 1.0 * k.zeit
    y = np.zeros((_n(da + halten + 0.6), 2))

    def blech(f0, dauer, laenge, ausklang, vibrato):
        t = _t(dauer)
        f = f0 * (1.0 - 0.018 * np.exp(-t / 0.03))
        if vibrato:
            f = f * (1.0 + 0.003 * np.sin(2 * np.pi * 5.5 * t) * _rampe((t - 0.3) / 0.2))
        fc = 700.0 + 2300.0 * np.exp(-t / 0.06) * _rampe(t / 0.012) + 900.0 * _rampe(t / 0.03)
        ton = _harmonisch(f, lambda r, fr: _tp(fr, fc, 2) / r, grenze=5500.0)
        return ton * _rampe(t / 0.015) * (0.75 + 0.25 * np.exp(-t / 0.08)) * _aus(t, laenge, ausklang)
    for m, pos in zip((55, 59, 62, 67), (-0.3, 0.1, -0.1, 0.3)):
        f0 = _hz(m) * k.ton * 2 ** (rng.uniform(-4, 4) / 1200)
        _lege(y, blech(f0, 0.25, 0.1 * k.zeit, 0.06, False), 0.0, pos, 0.8)
    for m, pos in zip((48, 60, 64, 67, 72), (0.0, -0.3, 0.3, -0.15, 0.15)):
        f0 = _hz(m) * k.ton * 2 ** (rng.uniform(-4, 4) / 1200)
        _lege(y, blech(f0, halten + 0.45, halten, 0.4, True), da, pos, 0.7 if m == 48 else 1.0)
    _lege(y, _glocke(_hz(96) * k.ton, 1.6, [(1, 1.0, 0.4), (2, 0.25, 0.2), (3, 0.1, 0.1)], anschlag=0.002), da, 0.4, 0.12)
    becken = _malen(rng, 1.0, lambda t, f: _band(f, 7000.0, 0.7) * _rampe(t / 0.005) * np.exp(-t / 0.4), fenster=512)
    _lege(y, becken, da, 0.0, 0.03)
    return _hall(y, 1.2, 0.22, hell=0.5, samen=28)


@_rezept("hui")
def _hui(k):
    # Dieselbe Lotospfeife rutscht schnell nach oben (430 → 1350 Hz in 0,42 s, weich), schießt kurz 3,5 %
    # über und pendelt sich ein, dann leichtes Vibrato und weich aus – „Hui!“.
    d = 0.62 * k.zeit
    t = _t(d)
    s = _rampe(t / (0.42 * k.zeit))
    ueber = 0.035 * np.sin(np.pi * np.clip((t - 0.3 * k.zeit) / (0.25 * k.zeit), 0, 1))
    vibrato = 0.01 * np.sin(2 * np.pi * 7.0 * t) * _rampe((t - 0.35 * k.zeit) / 0.1)
    f = 430.0 * k.ton * (1350.0 / 430.0) ** s * (1.0 + ueber + vibrato)
    k.treff = 0.05
    return _pfeife(k.rng, f, _rampe(t / 0.03) * _aus(t, d - 0.12, 0.12))


@_rezept("wackeln")
def _wackeln(k):
    # Wackelpudding: Ton um 210 Hz eiert stark (±16 %, 8 → 5 Hz) und sinkt langsam, Lautstärke und
    # Klangfarbe („wah“, Formant 900 Hz ± 60 %) wackeln mit; langsamer und weicher als boing; kaum Raum.
    d = 0.95 * k.zeit
    t = _t(d)
    ph = _phase(8.0 - 3.0 * np.clip(t / d, 0, 1))
    f = 210.0 * k.ton * (1.0 - 0.12 * t / d) * (1.0 + 0.16 * np.sin(ph) * np.exp(-t / 0.9))
    formant = 900.0 * k.ton * (1.0 + 0.6 * np.sin(ph + 0.4))
    y = _harmonisch(f, lambda r, fr: (0.12 + _band(fr, formant, 0.6)) / r ** 1.2, grenze=6000.0)
    y *= _rampe(t / 0.008) * np.exp(-t / 0.35) * (0.65 + 0.35 * np.sin(ph + 1.2)) * _aus(t, d - 0.2, 0.2)
    return _hall(y, 0.4, 0.08, hell=0.4, samen=29)


@_rezept("herz")
def _herz(k):
    # Weiches „Blubb-blubb“: Sinus gleitet weich von 300 auf 560 Hz (~0,1 s), runder Einsatz (6 ms), leiser
    # 2. Oberton; ein zweiter, leiserer Blubb eine Quinte höher 0,16 s später; warmer Hall.
    y = np.zeros(_n(0.6))
    for t0, f0, laut, tau in ((0.0, 300.0, 1.0, 0.11), (0.16 * k.zeit, 450.0, 0.45, 0.09)):
        t = _t(0.4)
        ph = _phase(f0 * k.ton * (1.0 + 0.87 * (1.0 - np.exp(-t / 0.035))))
        blubb = (np.sin(ph) + 0.12 * np.sin(2 * ph)) * _rampe(t / 0.006) * np.exp(-t / tau) * _aus(t, 0.25, 0.15)
        i = int(t0 * RATE)
        m = min(len(blubb), len(y) - i)
        y[i:i + m] += laut * blubb[:m]
    return _hall(y, 0.7, 0.2, hell=0.4, samen=30)


@_rezept("zisch")
def _zisch(k):
    # Zischen (Dampf/Feuer): Rauschen um 2,5 → 3,5 kHz (0,9 Oktaven, unter 1,5 kHz weich und über 6,5 kHz steil
    # weg – zischt, ohne scharf zu sein), sofort da (12 ms), sinkt auf 55 % und verklingt nach 1,25 s; leises
    # Flackern (±25 %).
    rng = k.rng
    d = 1.25 * k.zeit
    p = rng.uniform(0, 2 * np.pi, 3)
    def verlauf(t, f):
        huelle = _rampe(t / 0.012) * (0.55 + 0.45 * np.exp(-t / 0.35)) * _aus(t, d - 0.45, 0.45)
        flackern = 1.0 + 0.25 * (0.5 * np.sin(2 * np.pi * 13.0 * t + p[0]) + 0.3 * np.sin(2 * np.pi * 23.0 * t + p[1])
                                 + 0.2 * np.sin(2 * np.pi * 37.0 * t + p[2]))
        mitte = (3500.0 - 1000.0 * np.exp(-t / 0.05)) * k.ton
        return huelle * flackern * _band(f, mitte, 0.9) * _hp(f, 1500.0) * _tp(f, 6500.0, 4)
    return _malen(rng, d, verlauf, fenster=1024, korrelation=0.4)


@_rezept("papier")
def _papier(k):
    # Geschenkpapier (dazugekommen am 20.12.2026 für 011, das Geschenk packt sich selbst aus): drei Griffe ins
    # Papier, jeder ein kurzes Rascheln (Rauschen um 2,6 kHz, 1,2 Oktaven, über 6 kHz steil weg) mit 14–22
    # winzigen Knistern (weiche Klicks 1,2–5,5 kHz); am Ende des zweiten ein kurzes, weiches Ratsch (Rauschen
    # um 1,8 kHz, mit 55 Hz zerhackt = das Reißen); darunter ein Hauch Pappe um 500 Hz. Kleiner Raum. Weich,
    # nicht spitz – kein Knall.
    rng = k.rng
    d = 0.9 * k.zeit
    y = np.zeros((_n(d + 0.15), 2))
    griffe = [(0.0, 0.22, 1.0), (0.26 * k.zeit, 0.3, 0.85), (0.6 * k.zeit, 0.22, 0.6)]
    for start, laenge, laut in griffe:
        p = rng.uniform(0, 2 * np.pi)
        def verlauf(t, f, laenge=laenge, p=p):
            flattern = 1.0 + 0.3 * np.sin(2 * np.pi * 17 * t + p)
            huelle = _rampe(t / 0.02) * _aus(t, 0.45 * laenge, 0.55 * laenge) * flattern
            return huelle * (_band(f, 2600.0 * k.ton, 1.2) * _hp(f, 900.0) * _tp(f, 6000.0, 4)
                             + 0.25 * _band(f, 500.0 * k.ton, 0.8))
        _lege(y, 0.22 * laut * _malen(rng, laenge, verlauf, fenster=512, korrelation=0.5), start, 0.0)
        for _ in range(int(rng.integers(14, 23))):
            _lege(y, _klick(rng, 1200.0, 5500.0, tau=rng.uniform(0.0004, 0.0012)),
                  start + laenge * rng.random() ** 1.2, rng.uniform(-0.6, 0.6), laut * rng.uniform(0.1, 0.45))
    ratsch_t = griffe[1][0] + 0.12 * k.zeit
    def ratsch(t, f):
        huelle = _rampe(t / 0.01) * _aus(t, 0.1, 0.08) * (0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 55.0 * t)))
        return huelle * _band(f, 1800.0 * k.ton, 1.0) * _tp(f, 5000.0, 4)
    _lege(y, 0.28 * _malen(rng, 0.2, ratsch, fenster=256, korrelation=0.6), ratsch_t, rng.uniform(-0.2, 0.2))
    return _hall(y, 0.5, 0.12, hell=0.4, samen=31)


TICK_ABSTAND = 0.5   # Sekunden von „Tick“ bis „Tack“ – in jeder Variante gleich (gleichmäßiger Takt)


@_rezept("ticken")
def _ticken(k):
    # Uhr tickt (dazugekommen am 20.12.2026 für 012, die Zauberuhr): genau zwei Schläge – „Tick“ nach 10 ms und
    # „Tack“ genau TICK_ABSTAND später. Der Abstand ändert sich in keiner Variante: mehrere Geräusche im Abstand von
    # 1 s ergeben einen gleichmäßigen Takt (2 Schläge pro Sekunde), passend zum Sekundenzeiger oder zum Klick.
    # Jeder Schlag klingt wie eine kleine Taschenuhr: zwei winzige Klicks der Hemmung (3 ms auseinander, weich
    # gefiltert 1,2–5,5 kHz) auf einem kurzen Metall-Klang (2,3 / 3,5 kHz, 6 / 4 ms) und einem kleinen Gehäuse-Körper
    # (850 Hz, 10 ms), nach 30 ms ausgeblendet – kurz und klar, damit das Ticken auch leise unter der Stimme als
    # „tick … tack“ hörbar bleibt; das Tack eine Quarte tiefer und etwas leiser. Ein Hauch Raum. Nichts Spitzes.
    rng = k.rng
    y = np.zeros((_n(0.7), 2))
    tt = _t(0.06)
    for t0, hoehe, laut in ((0.01, 1.0, 1.0), (0.01 + TICK_ABSTAND, 0.75, 0.8)):
        f = hoehe * k.ton
        teil = (0.55 * np.sin(2 * np.pi * 2300.0 * f * tt) * np.exp(-tt / 0.006)
                + 0.3 * np.sin(2 * np.pi * 3500.0 * f * tt) * np.exp(-tt / 0.004)
                + 0.8 * np.sin(2 * np.pi * 850.0 * f * tt) * np.exp(-tt / 0.010)) * _rampe(tt / 0.0008)
        for versatz, staerke in ((0.0, 1.0), (0.003, 0.55)):
            kl = _klick(rng, 1200.0, 5500.0, tau=rng.uniform(0.0005, 0.0008))
            i = int(versatz * RATE)
            teil[i:i + len(kl)] += 0.9 * staerke * kl[:len(teil) - i]
        _lege(y, laut * teil * _aus(tt, 0.03, 0.015), t0, rng.uniform(-0.08, 0.08))
    k.treff = 0.01
    return _hall(y, 0.25, 0.06, hell=0.35, samen=41)


@_rezept("uhrschlag")
def _uhrschlag(k):
    # Weicher Uhrschlag (dazugekommen am 20.12.2026 für 012 – das Herz auf der Uhr leuchtet): ein warmer Glockenton
    # auf G4 (392 Hz) wie von einer kleinen Standuhr – Grundton, „Summton“ eine Oktave tiefer, Oktave, Duodezime
    # und zwei leise unharmonische Glockenteiltöne (2,76× / 5,4×), die höheren klingen schneller ab (2,2 s … 0,15 s);
    # weicher Anschlag (4 ms) mit einem winzigen, tiefen Holz-Klopf (Hammer), langsames Schweben (+0,7 Hz) im
    # Grundton, etwas Raum. Warm und leise, kein Gong-Dröhnen (unter 150 Hz nichts).
    z = k.zeit
    f = _hz(67) * k.ton
    y = _glocke(f, 2.4, [(0.5, 0.28, 1.6 * z), (1.0, 1.0, 1.1 * z), (2.0, 0.42, 0.6 * z), (3.0, 0.16, 0.35 * z),
                         (2.76, 0.12, 0.3 * z), (5.4, 0.05, 0.15 * z)], anschlag=0.004)
    t = _t(2.4)
    y += 0.25 * np.sin(2 * np.pi * (f + 0.7) * t) * np.exp(-t / (0.9 * z)) * _rampe(t / 0.004)
    tt = _t(0.06)
    y[:len(tt)] += 0.12 * np.sin(2 * np.pi * 420.0 * tt) * np.exp(-tt / 0.012) * _rampe(tt / 0.001)
    y = _filter(y, ("hp", 150.0))
    k.treff = 0.004
    return _hall(y, 1.2, 0.14, hell=0.4, samen=43)


@_rezept("gackern")
def _gackern(k):
    # Huhn gackert (dazugekommen am 20.12.2026 für 013, das gezeichnete Riesenhuhn): „Bok – bok – ba-GAAK!“.
    # Jede Silbe ein obertonreicher Ton (Teiltöne 1/r^0,9) durch drei Formanten wie ein Vokal („o“ 600/1000/2500 Hz,
    # „a“ 800/1300/2600 Hz, das „GAAK“ heller 850/1650/2750 Hz); Tonhöhe 430–780 Hz mit kleinem Krächzen (30 Hz,
    # ±2,5 %); vorn ein weicher Lippen-Plopp (b), hinten ein kleiner Klick (k); das GAAK steigt und fällt, lauter.
    # Kleiner Raum. Lustig und weich – kein Kreischen (Formanten unter 3 kHz, nichts über 9 kHz).
    rng = k.rng
    z = k.zeit
    silben = [  # (Start s, Länge s, f0 Anfang, f0 Spitze, f0 Ende, Vokal, Stärke, k-Klick)
        (0.0, 0.085, 520.0, 520.0, 430.0, "o", 0.75, True),
        (0.2 * z, 0.08, 560.0, 560.0, 450.0, "o", 0.7, True),
        (0.42 * z, 0.06, 470.0, 500.0, 520.0, "a", 0.6, False),
        (0.5 * z, 0.27, 600.0, 780.0, 640.0, "ae", 1.0, True),
    ]
    formanten = {"o": ((600.0, 1.0), (1000.0, 0.75), (2500.0, 0.22)),
                 "a": ((800.0, 1.0), (1300.0, 0.8), (2600.0, 0.25)),
                 "ae": ((850.0, 1.0), (1650.0, 0.85), (2750.0, 0.3))}
    d = 0.5 * z + 0.27 + 0.35
    y = np.zeros((_n(d), 2))
    for start, laenge, fa, fs, fe, vokal, laut, kk in silben:
        t = _t(laenge)
        u = t / laenge
        f0 = np.where(u < 0.35, fa + (fs - fa) * _rampe(u / 0.35), fs + (fe - fs) * _rampe((u - 0.35) / 0.65))
        f0 = f0 * k.ton * (1.0 + 0.025 * np.sin(2 * np.pi * 30.0 * t + rng.uniform(0, 2 * np.pi)))
        fm = formanten[vokal]

        def gewicht(r, fr, fm=fm):
            return r ** -0.9 * sum(a * _band(fr, f, 0.22) for f, a in fm)
        ton = _harmonisch(f0, gewicht, grenze=6000.0)
        ton *= _rampe(t / 0.006) * _aus(t, laenge - 0.03, 0.03)
        b = _filter(rng.standard_normal(_n(0.012)) * np.exp(-_t(0.012) / 0.003), ("bp", 320.0, 0.8), ("tp", 1200.0),
                    nachlauf=0.02)
        silbe = np.zeros(len(t) + _n(0.03))
        silbe[:len(t)] += _norm(ton)
        silbe[:len(b)] += 0.35 * _norm(b)
        if kk:
            klick = _klick(rng, 1800.0, 4000.0, tau=0.0012)
            i = len(t) - _n(0.004)
            silbe[i:i + len(klick)] += 0.25 * klick
        _lege(y, silbe, start, rng.uniform(-0.12, 0.12), laut)
    k.treff = 0.006
    return _hall(y, 0.35, 0.1, hell=0.35, samen=44)


@_rezept("scheppern")
def _scheppern(k):
    # Metallnapf fällt (dazugekommen am 20.12.2026 für 013 – Finn lässt Buddys Napf fallen): ein Klong beim Aufprall,
    # dann springt er noch drei-, viermal immer schneller und kleiner auf und eiert scheppernd aus, bis er still liegt
    # (Abstände 0,16 → 0,012 s). Jeder Aufschlag regt die Eigentöne einer Stahlschüssel an (Verhältnisse 1 · 2,32 ·
    # 3,76 · 5,4 · 7,2 zu 520 Hz, je nach Stelle verschieden stark, Abklingen 0,9 … 0,15 s) plus ein kurzes, weiches
    # Klirren (Rauschen 1–5 kHz, 7 ms); dazu ein paar Futterbröckchen (winzige Klicks). Unter 6 kHz, kleiner Raum –
    # deutlich, aber nicht schrill.
    rng = k.rng
    z = k.zeit
    f1 = 520.0 * k.ton
    teile = [(1.0, 1.0, 0.9), (2.32, 0.7, 0.6), (3.76, 0.5, 0.4), (5.4, 0.3, 0.25), (7.2, 0.18, 0.15)]
    schlaege = [(0.0, 1.0)]
    t0, abstand, laut = 0.0, 0.16 * z, 0.62
    while abstand > 0.011 and t0 < 1.0:
        t0 += abstand
        schlaege.append((t0, laut))
        abstand *= 0.72 if abstand > 0.05 else 0.86
        laut *= 0.8 if abstand > 0.05 else 0.9
    d = t0 + 1.0
    y = np.zeros((_n(d), 2))
    for i, (t1, a) in enumerate(schlaege):
        tt = _t(min(1.0, d - t1))
        klang = np.zeros(len(tt))
        for r, s, tau in teile:
            if r * f1 < 6000.0:
                staerke = s * rng.uniform(0.45, 1.0)
                klang += staerke * np.sin(2 * np.pi * r * f1 * (1.0 + 0.002 * i) * tt + rng.uniform(0, 2 * np.pi)) \
                    * np.exp(-tt / (tau * (0.6 if i else 1.0)))
        klang *= _rampe(tt / 0.0008)
        klirr = _filter(rng.standard_normal(len(tt)) * np.exp(-tt / 0.007) * _rampe(tt / 0.0004), ("hp", 1000.0),
                        ("tp", 5000.0), ("tp", 5000.0), nachlauf=0.02)
        aufprall = 0.8 * _norm(klang) + 0.45 * _norm(klirr)
        if i == 0:   # dumpfer Körper beim ersten Aufschlag (man hört den Boden)
            plumps = np.sin(_phase(240.0 * (130.0 / 240.0) ** np.clip(tt / 0.05, 0, 1))) * _rampe(tt / 0.001) * np.exp(-tt / 0.04)
            aufprall += 0.35 * plumps
        _lege(y, aufprall * _aus(tt, len(tt) / RATE - 0.05, 0.05), t1, rng.uniform(-0.2, 0.2), a)
    for _ in range(9):   # Futterbröckchen
        _lege(y, _klick(rng, 1500.0, 5000.0, tau=rng.uniform(0.0005, 0.001)), rng.uniform(0.02, 0.3),
              rng.uniform(-0.7, 0.7), rng.uniform(0.04, 0.12))
    k.treff = 0.0
    return _hall(y, 0.5, 0.1, hell=0.35, samen=45)


@_rezept("klinge")
def _klinge(k):
    # Schwertschlag (29.12.2026, Kino-Duell): harter Anschlag (Rauschen 1,5-5 kHz, 6 ms), dumpfer Körper (150 -> 70 Hz) und der
    # singende Stahl: unharmonische Eigentöne einer Klinge, jeder doppelt mit kleiner Schwebung, die hohen klingen schnell ab.
    rng = k.rng
    d = 1.15
    tt = _t(d)
    y = np.zeros((len(tt), 2))
    f1 = 640.0 * k.ton * rng.uniform(0.90, 1.12)
    klang = np.zeros((len(tt), 2))
    for r, s, tau in ((1.0, 0.35, 0.40), (1.71, 0.5, 0.42), (2.93, 0.8, 0.34), (4.37, 0.8, 0.26), (6.10, 0.6, 0.18), (8.45, 0.4, 0.11), (11.2, 0.25, 0.07)):
        for q in (-1, 1):
            f = f1 * r * rng.uniform(0.985, 1.015)
            if f < 9500:
                klang[:, (q + 1) // 2] += s * rng.uniform(0.6, 1.0) * np.sin(2 * np.pi * f * tt + rng.uniform(0, 6.28)) * (1 + 0.35 * np.sin(2 * np.pi * rng.uniform(5, 11) * tt)) * np.exp(-tt / tau)
    klang *= _rampe(tt / 0.0006)[:, None]
    schlag = _filter(rng.standard_normal(len(tt)) * np.exp(-tt / 0.006) * _rampe(tt / 0.0002), ("hp", 1500.0), ("tp", 5000.0), ("tp", 5000.0), nachlauf=0.02)
    schab = _filter(rng.standard_normal(len(tt)) * np.exp(-tt / 0.09) * _rampe(tt / 0.01), ("hp", 2500.0), ("tp", 5500.0), ("tp", 5500.0), nachlauf=0.02)
    koerper = np.sin(_phase(150.0 * (70.0 / 150.0) ** np.clip(tt / 0.09, 0, 1))) * _rampe(tt / 0.001) * np.exp(-tt / 0.07)
    y += 0.62 * klang / np.max(np.abs(klang))
    y += (0.85 * _norm(schlag) + 0.18 * _norm(schab) + 0.30 * koerper)[:, None]
    y *= _aus(tt, d - 0.08, 0.08)[:, None]
    k.treff = 0.0
    return _hall(y, 0.6, 0.10, hell=0.5, samen=61)


@_rezept("riss")
def _riss(k):
    # Porzellan reißt (29.12.2026, Film 560): erst ein Knack, dann viele immer kleinere Knackser, die sich fortpflanzen,
    # darunter ein kurzes tiefes Ächzen und am Ende ein warmes, leises Glühen (330/495 Hz).
    rng = k.rng
    d = 1.0
    tt = _t(d)
    y = np.zeros((len(tt), 2))
    t1, laut = 0.0, 1.0
    while t1 < 0.62:
        _lege(y, _klick(rng, 1200.0, 6500.0, tau=rng.uniform(0.0012, 0.0035)), t1, rng.uniform(-0.6, 0.6), laut * rng.uniform(0.5, 1.0))
        t1 += rng.uniform(0.012, 0.055)
        laut *= 0.93
    aechz = np.sin(_phase(190.0 * (95.0 / 190.0) ** np.clip(tt / 0.25, 0, 1))) * _rampe(tt / 0.004) * np.exp(-tt / 0.09)
    glueh = (np.sin(2 * np.pi * 330 * k.ton * tt) + 0.6 * np.sin(2 * np.pi * 495 * k.ton * tt + 1)) * _rampe(tt / 0.18) * _aus(tt, 0.45, 0.5)
    y += (0.16 * aechz + 0.08 * glueh)[:, None]
    k.treff = 0.0
    return _hall(y, 0.5, 0.10, hell=0.4, samen=62)


@_rezept("trippeln")
def _trippeln(k):
    # Comic-Rennen (dazugekommen am 20.12.2026 für 013 – der Junge flieht vor dem Riesenhuhn): elf schnelle,
    # trippelnde Schritte in 1 s (am Anfang etwas schneller werdend), abwechselnd links/rechts und hoch/tief wie zwei
    # Holzklötzchen (Sinus 920 / 770 Hz mit leiser Duodezime, 14 ms), jeder mit einem kleinen Tapp (Rauschen um
    # 2 kHz, 3 ms) und einem weichen Tupfer (190 Hz, 25 ms); erst lauter, dann leiser (er rennt vorbei). Leicht und
    # lustig.
    rng = k.rng
    z = k.zeit
    schritte, t1 = [], 0.0
    for i in range(11):
        schritte.append(t1)
        t1 += (0.105 - 0.02 * max(0.0, 1.0 - i / 3.0)) * z
    d = schritte[-1] + 0.25
    y = np.zeros((_n(d), 2))
    tt = _t(0.12)
    for i, t0 in enumerate(schritte):
        hoch = i % 2 == 0
        f = (920.0 if hoch else 770.0) * k.ton * rng.uniform(0.98, 1.02)
        klotz = (np.sin(2 * np.pi * f * tt) + 0.18 * np.sin(2 * np.pi * 3.0 * f * tt)) * np.exp(-tt / 0.014) * _rampe(tt / 0.0006)
        tapp = _filter(rng.standard_normal(len(tt)) * np.exp(-tt / 0.003) * _rampe(tt / 0.0003), ("bp", 2000.0, 0.9),
                       ("tp", 5000.0), nachlauf=0.02)
        tupfer = np.sin(2 * np.pi * 190.0 * tt) * np.exp(-tt / 0.025) * _rampe(tt / 0.002)
        schritt = 0.8 * klotz + 0.3 * _norm(tapp) + 0.35 * tupfer
        u = i / (len(schritte) - 1)
        laut = (0.55 + 0.45 * np.sin(np.pi * min(1.0, u * 1.25))) * rng.uniform(0.9, 1.0)
        _lege(y, schritt * _aus(tt, 0.09, 0.03), t0, (-0.35 if hoch else 0.35) * k.seite, laut)
    k.treff = 0.0
    return _hall(y, 0.3, 0.08, hell=0.4, samen=46)


@_rezept("schnauben")
def _schnauben(k):
    # Stier schnaubt (dazugekommen am 23.12.2026 für Film 081 – der Wolkenstier): zwei Luftstöße durch die Nüstern,
    # „pfff – PFFFH“, der zweite später (0,3 s), länger und kräftiger. Jeder Stoß ist gemaltes Rauschen: tiefer Körper
    # um 210 Hz (über 400 Hz steil weg), Nasen-Resonanz um 620 Hz und leises Zischen um 2,2 kHz (trägt den Klang auch
    # auf dem Handy); schnell da (15 ms), dann ausatmend leiser und etwas tiefer. Die Nüstern flattern leicht (26 Hz).
    # Unter 70 Hz nichts, über 5 kHz fast nichts, kleiner Raum – tief, weich und freundlich, nie ein Brüllen.
    rng = k.rng
    z = k.zeit
    stoesse = [(0.0, 0.13 * z, 0.7), (0.3 * z, 0.22 * z, 1.0)]   # (Beginn s, Abklingzeit s, Stärke)
    d = stoesse[-1][0] + 4.5 * stoesse[-1][1] + 0.05

    def verlauf(t, f):
        y = 0.0
        for t0, tau, a in stoesse:
            x = np.maximum(t - t0, 0.0)
            huelle = (t >= t0) * _rampe(x / 0.015) * np.exp(-x / tau)
            fall = 2.0 ** (-0.3 * np.clip(x / (3.0 * tau), 0.0, 1.0))   # beim Ausatmen etwas tiefer
            koerper = _band(f, 210.0 * k.ton * fall, 0.8) * _tp(f, 400.0, 3)
            nase = 0.45 * _band(f, 620.0 * k.ton * fall, 0.45)
            zisch = 0.2 * _band(f, 2200.0 * k.ton, 0.7) * _tp(f, 5000.0, 2)
            y = y + a * huelle * (koerper + nase + zisch)
        return y * _hp(f, 70.0, 2)
    x = _malen(rng, d, verlauf, fenster=1024, korrelation=0.6)
    t = _t(d)
    flattern = 1.0 + 0.3 * np.sin(2 * np.pi * 26.0 * k.ton * t + rng.uniform(0, 2 * np.pi))
    k.treff = 0.01
    return _hall(x * flattern[:, None], 0.4, 0.1, hell=0.25, samen=47)


@_rezept("kratzen")
def _kratzen(k):
    # Bürste/Rücken an Backsteinen (dazugekommen am 23.12.2026 für Film 076 – der Mond reibt sich den Rücken, Besen
    # schrubben): drei Striche hin – her – hin (0,17 s, alle 0,235 s), jeder gemaltes Rauschen 600–2600 Hz, dessen Mitte
    # beim Hin steigt (900 → 1700 Hz) und beim Her fällt; darin rattern einzelne Borsten (62 → 88 Hz, unregelmäßig).
    # Darunter ein weicher Körper um 250 Hz, damit es rund und wohlig bleibt. Wandert links ↔ rechts mit. Über 5 kHz
    # fast nichts, kleiner Raum – ein gemütliches „krrz-krrz-krrz“, kein Kreischen.
    rng = k.rng
    z = k.zeit
    lang, takt = 0.17 * z, 0.235 * z
    d = 2 * takt + lang + 0.1
    y = np.zeros((_n(d), 2))
    for i, laut in enumerate((0.85, 0.8, 1.0)):
        hin = i % 2 == 0

        def verlauf(t, f, hin=hin):
            u = np.clip(t / lang, 0.0, 1.0)
            mitte = 900.0 * (1700.0 / 900.0) ** (u if hin else 1.0 - u) * k.ton
            huelle = _rampe(t / 0.018) * _rampe((lang - t) / 0.05) * (t <= lang)
            borsten = _band(f, mitte, 0.55) * _hp(f, 500.0, 2) * _tp(f, 3600.0, 3)
            return huelle * (borsten + 0.5 * _band(f, 250.0 * k.ton, 0.5) * _tp(f, 420.0, 2)) * _hp(f, 130.0, 3)
        strich = _malen(rng, lang + 0.04, verlauf, fenster=512, kanaele=1)[:, 0]
        t = _t(lang + 0.04)
        u = t / lang
        ph = _phase((62.0 + 26.0 * u) * k.ton * (1.0 + 0.10 * np.interp(t, np.linspace(0, t[-1], 12), rng.uniform(-1, 1, 12))))
        rattern = 0.32 + 0.68 * (0.5 + 0.5 * np.sin(ph + rng.uniform(0, 2 * np.pi))) ** 1.6
        x = strich[:len(t)] * rattern
        weg = np.clip(u, 0, 1) if hin else 1.0 - np.clip(u, 0, 1)
        _lege(y, _pan(x, (weg - 0.5) * 0.9 * k.seite), i * takt, 0.0, laut)
    k.treff = 0.02
    return _hall(y, 0.25, 0.06, hell=0.35, samen=48)


@_rezept("schnurren")
def _schnurren(k):
    # Zufriedenes Schnurren (dazugekommen am 23.12.2026 für Film 076 – der gekratzte Mond, auch Katze und Kühlschrank):
    # Kehlkopf-Impulse mit 25 Hz (jeder ein weicher Tupfer bei 82, 172 und 344 Hz – die höheren, damit man es auch auf
    # dem Handy hört), dazu im selben Takt ein leiser Atemhauch um 520 Hz. Erst einatmen (0,8 s, etwas höher und
    # leiser), kurze Pause, dann ausatmen (1,1 s, tiefer, voller). Tiefpass 900 Hz – ganz weich, warm und schläfrig.
    rng = k.rng
    z = k.zeit
    zuege = [(0.0, 0.80 * z, 27.0, 1.06, 0.75), (0.90 * z, 1.10 * z, 24.0, 0.96, 1.0)]   # (Beginn, Länge, Takt Hz, Ton, Stärke)
    d = zuege[-1][0] + zuege[-1][1] + 0.12
    y = np.zeros((_n(d), 2))
    tt = _t(0.085)
    for t0, lang, takt, ton, laut in zuege:
        f = ton * k.ton
        tupfer = (0.65 * np.sin(2 * np.pi * 82.0 * f * tt) * np.exp(-tt / 0.018) + np.sin(2 * np.pi * 172.0 * f * tt) * np.exp(-tt / 0.014)
                  + 0.8 * np.sin(2 * np.pi * 344.0 * f * tt) * np.exp(-tt / 0.010) + 0.25 * np.sin(2 * np.pi * 520.0 * f * tt) * np.exp(-tt / 0.007)) * _rampe(tt / 0.003)
        zeit = 0.0
        while zeit < lang - 0.03:
            u = zeit / lang
            huelle = _rampe(u / 0.16) * _rampe((1.0 - u) / 0.24)
            _lege(y, tupfer, t0 + zeit, 0.0, laut * float(huelle) * rng.uniform(0.86, 1.0))
            zeit += rng.uniform(0.97, 1.03) / takt
    t = _t(d)
    hauch = _filter(rng.standard_normal(len(t)), ("bp", 520.0 * k.ton, 0.9), ("tp", 900.0), nachlauf=0.0)[:len(t)]
    stark = np.zeros(len(t))
    for t0, lang, takt, _ton, laut in zuege:
        u = (t - t0) / lang
        innen = (u >= 0) & (u <= 1)
        puls = (0.5 + 0.5 * np.sin(2 * np.pi * takt * (t - t0))) ** 2
        stark += innen * laut * _rampe(np.clip(u, 0, 1) / 0.2) * _rampe((1.0 - np.clip(u, 0, 1)) / 0.3) * (0.25 + 0.75 * puls)
    y = _norm(y[:, 0]) + 0.16 * _norm(hauch) * stark
    y = _filter(y, ("tp", 900.0), ("hp", 45.0), nachlauf=0.05)
    k.treff = 0.05
    return _hall(y, 0.3, 0.06, hell=0.2, samen=49)


@_rezept("bellen")
def _bellen(k):
    # Kleiner, freundlicher Hund (dazugekommen am 23.12.2026 – Buddy und alle Hunde): „Wuff – wuff!“. Jeder Beller ein
    # obertonreicher Ton (Teiltöne 1/r^0,8), dessen Höhe schnell hoch- und wieder herunterspringt (330 → 560 → 300 Hz in
    # 0,13 s) und dessen Mund sich öffnet und schließt (Formanten „u“ 420/900 Hz → „a“ 850/1500 Hz → „u“); vorn ein
    # weicher Luftstoß (w), hinten ein Hauch (ff, 900 Hz). Der zweite Beller etwas höher und kräftiger. Kleiner Raum –
    # fröhlich, nie bedrohlich (kein Knurren, nichts über 5 kHz).
    rng = k.rng
    z = k.zeit
    beller = [(0.0, 0.135, 1.0, 0.85), (0.27 * z, 0.15, 1.07, 1.0)]   # (Beginn s, Länge s, Tonfaktor, Stärke)
    d = beller[-1][0] + 0.15 + 0.3
    y = np.zeros((_n(d), 2))
    for t0, lang, ton, laut in beller:
        t = _t(lang)
        u = t / lang
        f0 = np.where(u < 0.32, 330.0 * (560.0 / 330.0) ** _rampe(u / 0.32), 560.0 * (300.0 / 560.0) ** _rampe((u - 0.32) / 0.68))
        f0 = f0 * ton * k.ton * (1.0 + 0.018 * np.sin(2 * np.pi * 43.0 * t + rng.uniform(0, 2 * np.pi)))
        auf = _rampe(np.clip(u / 0.35, 0, 1)) * _rampe(np.clip((1.0 - u) / 0.5, 0, 1))
        f1, f2 = 420.0 + 430.0 * auf, 900.0 + 600.0 * auf

        def gewicht(r, fr, f1=f1, f2=f2):
            return r ** -0.8 * (_band(fr, f1, 0.30) + 0.65 * _band(fr, f2, 0.26) + 0.14 * _band(fr, 2500.0, 0.25))
        stimme = _norm(_harmonisch(f0, gewicht, grenze=5000.0) * _rampe(t / 0.010) * _aus(t, lang - 0.05, 0.05))
        th = _t(lang + 0.09)
        hauch = _filter(rng.standard_normal(len(th)), ("bp", 900.0 * k.ton, 0.7), ("tp", 3000.0), nachlauf=0.0)[:len(th)]
        hauch = _norm(hauch) * (0.30 * np.exp(-((th - 0.012) / 0.014) ** 2) + 0.17 * np.exp(-((th - lang) / 0.035) ** 2))
        wuff = np.zeros(len(th))
        wuff[:len(t)] += stimme
        wuff += hauch
        tupf = np.sin(2 * np.pi * 150.0 * ton * th) * np.exp(-th / 0.030) * _rampe(th / 0.004)
        _lege(y, wuff + 0.30 * tupf, t0, 0.10 * k.seite * (1 if t0 else -1), laut)
    k.treff = 0.03
    return _hall(y, 0.35, 0.09, hell=0.35, samen=50)


@_rezept("bonk")
def _bonk(k):
    # Bambusstock trifft Kopf (dazugekommen am 23.12.2026 für die Serie 093): hohler Holzklang aus drei Teiltönen
    # (Grundton rutscht in 25 ms von 560 auf 430 Hz; ×2,31 und ×3,9 klingen schneller ab), vorn ein trockener Klick,
    # darunter ein kleiner Körper um 190 Hz; winziger Raum. Kurz, komisch, tut niemandem weh.
    t = _t(0.42)
    z = k.zeit
    ph = _phase(430.0 * k.ton * (1.0 + 0.30 * np.exp(-t / 0.012)))
    y = (np.sin(ph) * np.exp(-t / (0.062 * z)) + 0.42 * np.sin(2.31 * ph) * np.exp(-t / (0.030 * z))
         + 0.16 * np.sin(3.9 * ph) * np.exp(-t / 0.014)) * _rampe(t / 0.0007)
    y += 0.35 * np.sin(2 * np.pi * 190.0 * k.ton * t) * np.exp(-t / 0.045) * _rampe(t / 0.002)
    klick = _klick(k.rng, 1200.0, 5000.0)
    y[:len(klick)] += 0.22 * klick
    return _hall(y * _aus(t, 0.34, 0.08), 0.35, 0.10, hell=0.45, samen=61)


@_rezept("bumm")
def _bumm(k):
    # Der tiefe „Bumm“ für Pointen (dazugekommen am 23.12.2026, eigenes Rezept): Sinus fällt in 90 ms von 150 auf 74 Hz
    # und schwingt lange nach (Abklingen 0,42 s), leicht gesättigt – die Obertöne 150–300 Hz tragen ihn auf dem Handy, unter 60 Hz dröhnt nichts;
    # vorn ein dumpfer Schlag (Rauschen um 260 Hz, 30 ms); großer, dunkler Hall.
    rng = k.rng
    t = _t(1.9)
    ph = _phase(k.ton * (74.0 + 76.0 * np.exp(-t / 0.04)))
    koerper = _rund(1.3 * np.sin(ph) + 0.6 * np.sin(2 * ph) + 0.26 * np.sin(3 * ph), 1.8) * _rampe(t / 0.002) * np.exp(-t / (0.42 * k.zeit)) * _aus(t, 1.4, 0.45)
    schlag = _filter(rng.standard_normal(len(t)) * np.exp(-t / 0.03) * _rampe(t / 0.001), ("bp", 260.0, 0.6), ("tp", 1200.0))
    return _hall(koerper + 0.55 * _norm(schlag), 2.0, 0.28, hell=0.12, samen=62)


@_rezept("fehler")
def _fehler(k):
    # Freundliche Fehlermeldung (dazugekommen am 23.12.2026, eigenes Motiv – nicht der Ton eines bekannten Programms):
    # zwei runde Marimba-Töne abwärts, A4 kurz, dann D4 mit Nachklang (Obertöne 1 / 3,9), 0,13 s auseinander.
    y = np.zeros(_n(0.95))
    for i, (m, laut, tau) in enumerate(((69, 0.85, 0.11), (62, 1.0, 0.24))):
        n = _glocke(_hz(m) * k.ton, 0.6, [(1, 1.0, tau * k.zeit), (2, 0.16, 0.07), (3.9, 0.20, 0.035)], anschlag=0.0015)
        a = int(i * 0.13 * k.zeit * RATE)
        y[a:a + len(n)] += laut * n[:len(y) - a]
    return _hall(y, 0.5, 0.12, hell=0.4, samen=63)


@_rezept("gong")
def _gong(k):
    # Großer Tempelgong (dazugekommen am 23.12.2026 für die Sagen-Serien): unharmonische Teiltöne über 98 Hz, die paarweise
    # leicht schweben; die hohen blühen erst nach 60–120 ms auf (so klingt Metallblech) und verschwinden zuerst; weicher
    # Schlägel; großer, dunkler Hall.
    t = _t(2.4)
    f0 = _hz(43) * k.ton
    y = np.zeros(len(t))
    for r, a, tau, auf in ((1.0, 0.8, 1.1, 0.004), (1.48, 0.7, 0.95, 0.012), (2.02, 0.75, 0.85, 0.02), (2.62, 0.6, 0.7, 0.05),
                           (3.17, 0.45, 0.55, 0.08), (4.2, 0.35, 0.42, 0.10), (5.43, 0.22, 0.3, 0.12), (6.9, 0.12, 0.2, 0.12)):
        for s in (-0.0016, 0.0016):
            y += 0.5 * a * np.sin(2 * np.pi * f0 * r * (1 + s) * t + k.rng.uniform(0, 6.28)) * _rampe(t / auf) * np.exp(-t / (tau * k.zeit))
    weich = _filter(k.rng.standard_normal(len(t)) * np.exp(-t / 0.02) * _rampe(t / 0.002), ("bp", 420.0, 0.7), ("tp", 1500.0))
    return _hall((y + 0.25 * _norm(weich)) * _aus(t, 1.8, 0.55), 1.8, 0.22, hell=0.25, samen=64)


@_rezept("affe")
def _affe(k):
    # Kleiner Affe ruft „Uh-uh-ah-AH!“ (dazugekommen am 23.12.2026 für die Serie 093): vier kurze, obertonreiche Rufe
    # (Teiltöne 1/r^0,9), jeder ein Tick höher (360 → 600 Hz) und lauter; der Mund geht von „u“ (360/820 Hz) zu „a“
    # (820/1350 Hz) auf; dazwischen ein Hauch Luft. Kleiner Raum – frech, nie schrill (nichts über 5 kHz).
    rng = k.rng
    z = k.zeit
    rufe = [(0.0, 0.10, 360.0, 0.0, 0.6), (0.16 * z, 0.10, 395.0, 0.15, 0.7), (0.32 * z, 0.13, 480.0, 0.8, 0.9), (0.51 * z, 0.21, 590.0, 1.0, 1.0)]
    y = np.zeros((_n(rufe[-1][0] + 0.21 + 0.25), 2))
    for i, (t0, lang, f, offen, laut) in enumerate(rufe):
        t = _t(lang)
        u = t / lang
        f0 = f * k.ton * (0.82 + 0.26 * np.sin(np.pi * np.clip(u * 0.95 + 0.08, 0, 1))) * (1 + 0.012 * np.sin(2 * np.pi * 37.0 * t + rng.uniform(0, 6.28)))
        auf = offen * _rampe(np.clip(u / 0.4, 0, 1))
        f1, f2 = 360.0 + 460.0 * auf, 820.0 + 530.0 * auf

        def gewicht(r, fr, f1=f1, f2=f2):
            return r ** -0.9 * (_band(fr, f1, 0.32) + 0.6 * _band(fr, f2, 0.26) + 0.10 * _band(fr, 2600.0, 0.25))
        ruf = _norm(_harmonisch(f0, gewicht, grenze=5000.0) * _rampe(t / 0.012) * _aus(t, lang - 0.045, 0.045))
        hauch = _filter(rng.standard_normal(len(t)), ("bp", 1100.0, 0.7), ("tp", 3000.0), nachlauf=0.0)[:len(t)]
        ruf = ruf + 0.10 * _norm(hauch) * _rampe(t / 0.01) * _aus(t, lang - 0.04, 0.04)
        _lege(y, ruf, t0, 0.12 * k.seite * (-1) ** i, laut)
    k.treff = 0.02
    return _hall(y, 0.4, 0.10, hell=0.35, samen=65)


@_rezept("kichern")
def _kichern(k):
    # Ein Kind kichert (dazugekommen am 24.12.2026 für die Serien 093, 094 und 104): „Hihihihi!“ – fünf kurze Silben,
    # jede mit etwas Hauch davor („h“), dann ein heller „i“-Klang (370/2300 Hz, Teiltöne 1/r^1,2). Der Ton steigt kurz an
    # und fällt dann ab (430 → 520 → 370 Hz), jede Silbe rutscht selbst ein wenig nach unten; die letzte ist leiser.
    rng = k.rng
    z = k.zeit
    silben = [(0.0, 430.0, 0.75), (0.13, 500.0, 0.95), (0.255, 520.0, 1.0), (0.385, 450.0, 0.8), (0.525, 375.0, 0.55)]
    lang = 0.115
    y = np.zeros((_n(silben[-1][0] * z + lang + 0.25), 2))
    for i, (t0, f, laut) in enumerate(silben):
        t = _t(lang)
        u = t / lang
        f0 = f * k.ton * rng.uniform(0.98, 1.02) * (1.05 - 0.14 * u)

        def gewicht(r, fr):
            return r ** -1.2 * (_band(fr, 370.0, 0.45) + 0.7 * _band(fr, 2300.0, 0.22) + 0.12 * _band(fr, 3100.0, 0.2))
        ton = _norm(_harmonisch(f0, gewicht, grenze=5000.0) * _rampe((t - 0.025) / 0.018) * _aus(t, lang - 0.045, 0.045))
        hauch = _filter(rng.standard_normal(len(t)), ("bp", 1900.0, 0.8), ("tp", 4000.0), nachlauf=0.0)[:len(t)]
        silbe = ton + 0.16 * _norm(hauch) * _rampe(t / 0.008) * _aus(t, 0.03, 0.05)
        _lege(y, silbe, t0 * z, 0.06 * k.seite * (-1) ** i, laut)
    k.treff = 0.02
    return _hall(y, 0.35, 0.08, hell=0.4, samen=66)


@_rezept("bruellen")
def _bruellen(k):
    # Ein Riese brüllt (dazugekommen am 23.12.2026 für die Serie 094): „Roaar!“ – drei leicht verstimmte, obertonreiche
    # Stimmen (die drei Gesichter), Grundton 92 → 138 → 84 Hz, rau durch 27-Hz-Zittern; der Mund geht von „o“ (430/820 Hz)
    # zu „a“ (720/1180 Hz) auf und wieder zu; dazu Luft um 700 Hz. Weich gesättigt, über 4 kHz nichts – groß, nicht gruselig.
    rng = k.rng
    d = 1.35 * k.zeit
    t = _t(d)
    u = t / d
    linie = np.where(u < 0.3, 92.0 + 46.0 * _rampe(u / 0.3), 138.0 - 54.0 * _rampe((u - 0.3) / 0.7))
    auf = _rampe(np.clip(u / 0.25, 0, 1)) * _rampe(np.clip((1 - u) / 0.45, 0, 1))
    f1, f2 = 430.0 + 290.0 * auf, 820.0 + 360.0 * auf

    def gewicht(r, fr, f1=f1, f2=f2):
        return r ** -0.55 * (_band(fr, f1, 0.42) + 0.7 * _band(fr, f2, 0.34) + 0.16 * _band(fr, 2300.0, 0.3))
    y = np.zeros((len(t), 2))
    for i, (v, pan) in enumerate(((1.0, 0.0), (1.19, -0.35), (0.84, 0.35))):
        rau = 1.0 + 0.035 * np.sin(2 * np.pi * (27.0 + 3.0 * i) * t + rng.uniform(0, 6.28))
        s = _norm(_harmonisch(linie * v * k.ton * rau, gewicht, grenze=4000.0)) * (1.0 + 0.28 * np.sin(2 * np.pi * (25.0 + 2 * i) * t))
        y += _pan(s * (1.0 if i == 0 else 0.55), pan)
    luft = _norm(_filter(rng.standard_normal(len(t)), ("bp", 700.0, 0.5), ("tp", 2500.0), nachlauf=0.0)[:len(t)])
    y = _rund(0.8 * y + 0.14 * luft[:, None], 1.6)
    y *= (_rampe(t / 0.06) * _aus(t, d - 0.5, 0.5))[:, None]
    k.treff = 0.05
    return _hall(y, 1.2, 0.18, hell=0.25, samen=66)


def _gleiten(t, punkte):
    """Tonhöhe (Hz) aus Stützpunkten (Sekunde, Hz), weich verbunden – für Pfiffe."""
    zeit = np.array([p[0] for p in punkte], dtype=float)
    hoehe = np.log2([p[1] for p in punkte])
    i = np.clip(np.searchsorted(zeit, t, side="right") - 1, 0, len(zeit) - 2)
    u = np.clip((t - zeit[i]) / (zeit[i + 1] - zeit[i]), 0.0, 1.0)
    return 2.0 ** (hoehe[i] + (hoehe[i + 1] - hoehe[i]) * u * u * (3 - 2 * u))


def _nachtpfiff(k, atem: float) -> np.ndarray:
    # Eigenes Motiv des Pfeifers (dazugekommen am 23.12.2026 für Film 095): langsam von A5 hoch zu D6, kurz stehen, dann
    # müde hinunter zu F5 – einsam, nicht schrill; leichtes Zittern (5 Hz), „atem“ = wie viel Luft man hört.
    t = _t(1.45 * k.zeit)
    d = t[-1]
    f = _gleiten(t, [(0.0, 830.0), (0.12, 880.0), (0.42 * d, 1174.7), (0.6 * d, 1174.7), (d, 698.5)]) * k.ton
    f = f * (1 + 0.010 * _rampe(t / 0.5) * np.sin(2 * np.pi * 5.0 * t + k.rng.uniform(0, 6.28)))
    h = _rampe(t / 0.09) * _aus(t, d - 0.42, 0.42) * (0.82 + 0.18 * np.sin(np.pi * t / d))
    luft = _malen(k.rng, len(t) / RATE + 0.01, lambda tt, ff: _band(ff, 1500.0, 0.9) * _tp(ff, 5000.0), kanaele=1)[:len(t), 0]
    return _pfeife(k.rng, f, h) + atem * luft * _rampe(t / 0.05) * _aus(t, d - 0.3, 0.3)


@_rezept("pfiff")
def _pfiff(k):
    # Kinder-Pfiff „fuit!“ (Film 095): A5 → E6 in 0,3 s mit kleinem Schwung über das Ziel hinaus, etwas Luft, kleiner Raum.
    t = _t(0.36 * k.zeit)
    d = t[-1]
    f = _gleiten(t, [(0.0, 880.0), (0.3 * d, 920.0), (0.78 * d, 1360.0), (d, 1318.5)]) * k.ton
    k.treff = 0.03
    return _hall(_pfeife(k.rng, f, _rampe(t / 0.03) * _aus(t, d - 0.09, 0.09)), 0.5, 0.12, hell=0.4, samen=71)


@_rezept("pfiff_echo")
def _pfiff_echo(k):
    # Der Pfeifer antwortet aus der Ferne: Nachtpfiff, dunkel gefiltert, zwei Echos zwischen den Häusern, weiter Hall.
    x = _filter(_nachtpfiff(k, 0.02), ("tp", 2600.0))
    k.treff = 0.12
    return (_hall(_echo(x, 0.31, 0.38, 2, tp=1700.0), 1.5, 0.34, hell=0.25, samen=72))[:_n(2.45)] * _aus(_t(2.45), 1.9, 0.55)[:, None]


@_rezept("pfiff_leise")
def _pfiff_leise(k):
    # Derselbe Pfiff direkt hinter dem Ohr: ganz trocken, viel Atem, leicht zur Seite – er ist nah.
    k.treff = 0.12
    return _pan(_nachtpfiff(k, 0.16), 0.45 * k.seite)


@_rezept("pfiff_welle")
def _pfiff_welle(k):
    # Pfeif-Kraft (Film 095): Pfiff schießt in 0,2 s von A5 auf A6 und kippt weg, dazu ein breites Wusch und nach 0,14 s
    # ein tiefer Bumm (150 → 78 Hz) – die Druckwelle trifft.
    t = _t(1.05 * k.zeit)
    f = _gleiten(t, [(0.0, 880.0), (0.2, 1760.0), (0.42, 1600.0), (1.05 * k.zeit, 900.0)]) * k.ton
    y = 0.62 * _pfeife(k.rng, f, _rampe(t / 0.02) * np.exp(-np.maximum(t - 0.16, 0) / 0.17))
    y = _stereo(y) + 0.5 * _malen(k.rng, len(t) / RATE + 0.01, lambda tt, ff: np.exp(-((tt - 0.17) / 0.13) ** 2) * _band(ff, 700.0 + 900.0 * np.clip(tt / 0.3, 0, 1), 0.8) * _tp(ff, 6000.0), korrelation=0.4)[:len(t)]
    b = np.maximum(t - 0.14, 0)
    bumm = np.sin(_phase(78.0 + 72.0 * np.exp(-b / 0.045))) * np.exp(-b / 0.2) * (t >= 0.14) * _rampe(b / 0.004)
    k.treff = 0.14
    return _hall(_rund(y + 0.95 * _stereo(bumm), 1.4) * _aus(t, len(t) / RATE - 0.2, 0.2)[:, None], 0.9, 0.2, hell=0.35, samen=73)


@_rezept("pfiff_luft")
def _pfiff_luft(k):
    # Es kommt nur Luft: weiches „pfff“ (Rauschen um 1,6 kHz, sinkt), ganz leise ein brüchiger Rest-Ton, der sofort abreißt.
    t = _t(0.62 * k.zeit)
    d = t[-1]
    luft = _malen(k.rng, len(t) / RATE + 0.01, lambda tt, ff: _band(ff, 1900.0 - 900.0 * np.clip(tt / d, 0, 1), 0.75) * _tp(ff, 5500.0), korrelation=0.6)[:len(t)]
    rest = _pfeife(k.rng, _gleiten(t, [(0.0, 760.0), (0.16, 830.0), (d, 640.0)]) * k.ton, _rampe(t / 0.02) * np.exp(-t / 0.05))
    return luft * (_rampe(t / 0.02) * np.exp(-t / 0.2) * _aus(t, d - 0.12, 0.12))[:, None] + 0.12 * _stereo(rest)


# ------------------------------------------------ Reihe „Legenden der Welt“ (24.12.2026): alles selbst erzeugt
def _leiterpfiff(k, atem: float) -> np.ndarray:
    # El Silbón: Die Sage erzählt, dass er wie eine Tonleiter pfeift (do re mi fa sol la si). Eigene Fassung: sieben kurze Töne
    # aufwärts (D6-Dur), jeder rutscht weich in den nächsten, der letzte bleibt stehen, zittert und kippt einen Viertelton ab.
    # Wunsch des Besitzers (24.12.2026): zweimal um 0,25 langsamer (halbes Tempo), gleiche Tonhöhe, gleiche Lautstärke.
    z = k.zeit / 0.5
    punkte, t0 = [], 0.0
    for i, st in enumerate((0, 2, 4, 5, 7, 9, 11)):
        f = 1174.7 * 2 ** (st / 12)
        lang = (0.17 if i < 6 else 0.72) * z
        punkte += [(t0 + 0.035, f), (t0 + lang - 0.02, f * (1.0 if i < 6 else 0.955))]
        t0 += lang
    t = _t(t0)
    d = t[-1]
    f = _gleiten(t, [(0.0, 1080.0)] + punkte) * k.ton
    f = f * (1 + 0.008 * _rampe((t - 1.0 * z) / 0.3) * np.sin(2 * np.pi * 5.4 * t + k.rng.uniform(0, 6.28)))
    stoss = np.ones(len(t))
    for i in range(1, 7):
        stoss -= 0.55 * np.exp(-((t - 0.17 * z * i) / 0.018) ** 2)
    h = _rampe(t / 0.04) * _aus(t, d - 0.35, 0.35) * stoss
    luft = _malen(k.rng, len(t) / RATE + 0.01, lambda tt, ff: _band(ff, 2100.0, 0.9) * _tp(ff, 5500.0), kanaele=1)[:len(t), 0]
    return _pfeife(k.rng, f, h) + atem * luft * _rampe(t / 0.05) * _aus(t, d - 0.3, 0.3)


@_rezept("silbon")
def _silbon(k):
    k.treff = 0.03
    y = _hall(_leiterpfiff(k, 0.05), 1.0, 0.22, hell=0.35, samen=81)[:_n(3.9)]
    return y * _aus(_t(4.0)[:len(y)], len(y) / RATE - 0.65, 0.65)[:, None]


@_rezept("silbon_fern")
def _silbon_fern(k):
    x = _filter(_leiterpfiff(k, 0.01), ("tp", 1900.0), ("hp", 500.0))
    k.treff = 0.06
    y = 0.45 * _hall(_echo(x, 0.37, 0.42, 2, tp=1500.0), 1.8, 0.75, hell=0.2, samen=82)[:_n(3.9)]
    return y * _aus(_t(4.0)[:len(y)], len(y) / RATE - 0.85, 0.85)[:, None]


@_rezept("silbon_nah")
def _silbon_nah(k):
    k.treff = 0.03
    return _pan(_leiterpfiff(k, 0.24), 0.55 * k.seite)


@_rezept("knurren")
def _knurren(k):
    # Hund: 78-Hz-Ton, der 26-mal pro Sekunde flattert, offene Schnauze (500/1100 Hz), schwillt an und ab.
    d = 1.7 * k.zeit
    t = _t(d)
    u = t / d
    fl = 1 + 0.06 * np.sin(2 * np.pi * 26.0 * t) + 0.03 * _glatt(k.rng, len(t), 12.0, 1)[:, 0]
    f0 = (74.0 + 16.0 * np.sin(np.pi * u)) * k.ton * fl
    y = _norm(_harmonisch(f0, lambda r, fr: r ** -0.7 * (_band(fr, 480.0, 0.5) + 0.6 * _band(fr, 1100.0, 0.35)), grenze=3500.0))
    y = y * (0.55 + 0.45 * np.sin(2 * np.pi * 26.0 * t)) + 0.12 * _norm(_filter(k.rng.standard_normal(len(t)), ("bp", 1300.0, 0.6), nachlauf=0.0)[:len(t)])
    k.treff = 0.15
    return _hall(_rund(y * _rampe(u / 0.25) * _aus(t, d - 0.5, 0.5), 1.8), 0.4, 0.1, hell=0.25, samen=83)


@_rezept("winseln")
def _winseln(k):
    t = _t(1.0 * k.zeit)
    d = t[-1]
    f = _gleiten(t, [(0.0, 620.0), (0.18, 930.0), (0.42, 700.0), (0.5, 760.0), (0.68, 1010.0), (d, 640.0)]) * k.ton
    h = _rampe(t / 0.05) * _aus(t, d - 0.2, 0.2) * (1 - 0.92 * np.exp(-((t - 0.47) / 0.035) ** 2))
    y = _harmonisch(f, lambda r, fr: r ** -1.6 * (0.3 + _band(fr, 1500.0, 0.6)), grenze=5000.0)
    k.treff = 0.05
    return _hall(_norm(y) * h, 0.4, 0.12, hell=0.3, samen=84)


@_rezept("knochen")
def _knochen(k):
    y = np.zeros((_n(1.0), 2))
    for i in range(11):
        f = k.rng.uniform(620.0, 1500.0) * k.ton
        t = _t(0.12)
        s = (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * 2.72 * f * t)) * np.exp(-t / 0.014) * _rampe(t / 0.0006)
        _lege(y, s, min(0.8, i * 0.062 + k.rng.uniform(0, 0.035)), k.rng.uniform(-0.5, 0.5), k.rng.uniform(0.4, 1.0))
    k.treff = 0.02
    return _hall(y, 0.6, 0.16, hell=0.35, samen=85)


@_rezept("riegel")
def _riegel(k):
    y = _malen(k.rng, 1.0, lambda tt, ff: np.where(tt < 0.32, _rampe(tt / 0.05) * (0.5 + 0.5 * np.sin(2 * np.pi * 31 * tt) ** 2), 0) * _band(ff, 1500.0 + 1500.0 * tt, 0.5), korrelation=0.6) * 0.35
    t = _t(0.62)
    s = sum(a * np.sin(2 * np.pi * f * k.ton * t) * np.exp(-t / q) for f, a, q in ((170.0, 1.0, 0.07), (412.0, 0.6, 0.06), (1130.0, 0.35, 0.09), (2210.0, 0.18, 0.05))) * _rampe(t / 0.001)
    _lege(y, s, 0.34, 0.0, 1.5)
    k.treff = 0.34
    return _hall(y, 0.8, 0.2, hell=0.3, samen=86)


@_rezept("koerner")
def _koerner(k):
    y = np.zeros((_n(1.1), 2))
    for i in range(70):
        t = _t(0.03)
        f = k.rng.uniform(1700.0, 3900.0)
        s = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.004) * _rampe(t / 0.0004)
        _lege(y, s, float(np.clip(abs(k.rng.normal(0.18, 0.24)), 0, 1.05)), k.rng.uniform(-0.7, 0.7), k.rng.uniform(0.2, 1.0))
    k.treff = 0.12
    return _hall(y, 0.35, 0.1, hell=0.4, samen=87)


@_rezept("absatz")
def _absatz(k):
    y = np.zeros((_n(1.25), 2))
    for t0, a in ((0.0, 1.0), (0.62 * k.zeit, 0.9)):
        t = _t(0.2)
        s = (np.sin(2 * np.pi * 980.0 * k.ton * t) * np.exp(-t / 0.012) + 0.7 * np.sin(2 * np.pi * 300.0 * t) * np.exp(-t / 0.03)) * _rampe(t / 0.0006)
        s[:_n(0.006)] += 0.4 * _klick(k.rng, 1500.0, 6000.0)[0]*0
        _lege(y, s, t0, 0.15 if t0 else -0.15, a)
    k.treff = 0.0
    return _hall(y, 1.3, 0.3, hell=0.4, samen=88)


@_rezept("schrecken")
def _schrecken(k):
    # 0,35 s Sog aufwärts, dann ein dunkler Schlag (136 → 74 Hz, am Handy hörbar) mit schiefem Streicher-Haufen (kleine Sekunden).
    y = _malen(k.rng, 2.4, lambda tt, ff: np.where(tt < 0.35, (tt / 0.35) ** 2.2, np.exp(-(tt - 0.35) / 0.12)) * _band(ff, 500.0 + 2600.0 * np.clip(tt / 0.35, 0, 1), 0.7) * _tp(ff, 6000.0), korrelation=0.3) * 0.5
    t = _t(2.0)
    s = 1.3 * np.sin(_phase(74.0 + 62.0 * np.exp(-t / 0.06))) * np.exp(-t / 0.5)
    for f in (311.1, 329.6, 466.2, 493.9, 698.5):
        s += 0.16 * _harmonisch(np.full(len(t), f * k.ton) * (1 + 0.004 * np.sin(2 * np.pi * 6 * t + f)), lambda r, fr: r ** -1.2, grenze=3500.0) * np.exp(-t / 0.55)
    _lege(y, s * _rampe(t / 0.004) * _aus(t, 1.5, 0.5), 0.35, 0.0, 1.0)
    k.treff = 0.35
    return (_hall(_rund(y, 1.3), 1.2, 0.2, hell=0.3, samen=89))[:_n(2.5)] * _aus(_t(2.5), 1.9, 0.6)[:, None]


@_rezept("klopfen")
def _klopfen(k):
    y = np.zeros((_n(1.7), 2))
    for i in range(3):
        t = _t(0.25)
        s = (np.sin(2 * np.pi * 118.0 * k.ton * t) * np.exp(-t / 0.055) + 0.5 * np.sin(2 * np.pi * 263.0 * t) * np.exp(-t / 0.03) + 0.2 * np.sin(2 * np.pi * 610.0 * t) * np.exp(-t / 0.012)) * _rampe(t / 0.001)
        _lege(y, s, 0.5 * i * k.zeit, 0.0, 0.85 + 0.08 * i)
    k.treff = 0.0
    return _hall(y, 1.0, 0.22, hell=0.2, samen=90)


@_rezept("hauch")
def _hauch_nah(k):
    y = _malen(k.rng, 1.7, lambda tt, ff: (np.exp(-((tt - 0.4) / 0.2) ** 2) * _band(ff, 1500.0, 0.6) + 0.9 * np.exp(-((tt - 1.1) / 0.28) ** 2) * _band(ff, 800.0, 0.6)) * _tp(ff, 5000.0), korrelation=0.7)
    k.treff = 0.3
    return _balance(y, 0.5 * k.seite)


@_rezept("weinen")
def _weinen(k):
    t = _t(1.9)
    d = t[-1]
    f = _gleiten(t, [(0.0, 420.0), (0.35, 640.0), (0.9, 590.0), (1.15, 470.0), (1.3, 560.0), (d, 380.0)]) * k.ton * (1 + 0.017 * np.sin(2 * np.pi * 5.6 * t))
    y = _norm(_harmonisch(f, lambda r, fr: r ** -1.0 * (_band(fr, 780.0, 0.35) + 0.5 * _band(fr, 1250.0, 0.25) + 0.12 * _band(fr, 2900.0, 0.2)), grenze=5000.0))
    luft = _norm(_filter(k.rng.standard_normal(len(t)), ("bp", 1400.0, 0.6), nachlauf=0.0)[:len(t)])
    y = (y + 0.13 * luft) * _rampe(t / 0.22) * _aus(t, d - 0.6, 0.6) * (1 - 0.7 * np.exp(-((t - 1.18) / 0.05) ** 2))
    k.treff = 0.2
    return _hall(_filter(y, ("tp", 2600.0))[:len(t)], 1.6, 0.6, hell=0.25, samen=92)[:_n(2.5)] * _aus(_t(2.5), 1.8, 0.7)[:, None]


# ------------------------------------------------ Kennklänge der Legenden (24.12.2026, Wunsch des Besitzers: „spezielle Soundeffekte … wie bei El Silbón das Pfeifen“)
@_rezept("schere")
def _schere(k):
    # Zwei Klingen gleiten (Rauschen 2,5 → 6 kHz, 0,14 s) und treffen sich: heller Stahl-Klack mit schiefen Teiltönen.
    y = np.zeros((_n(1.35), 2))
    for i, t0 in enumerate((0.0, 0.55 * k.zeit)):
        g = _malen(k.rng, 0.2, lambda tt, ff: _rampe(tt / 0.02) * (tt < 0.15) * (0.3 + tt / 0.15) * _band(ff, 2500.0 + 20000.0 * tt, 0.35) * _tp(ff, 7000.0), fenster=512, korrelation=0.7)
        _lege(y, g, t0, 0.0, 0.3)
        t = _t(0.5)
        s = sum(a * np.sin(2 * np.pi * f * k.ton * (1 + 0.03 * i) * t + a) * np.exp(-t / q) for f, a, q in ((1730.0, 1.0, 0.05), (2870.0, 0.7, 0.08), (4310.0, 0.45, 0.06), (5630.0, 0.22, 0.03), (640.0, 0.4, 0.02))) * _rampe(t / 0.0008)
        _lege(y, s, t0 + 0.15, 0.2 - 0.4 * i, 0.8 + 0.2 * i)
    k.treff = 0.15
    return _hall(y, 0.9, 0.18, hell=0.45, samen=101)


@_rezept("fluestern")
def _fluestern(k):
    # Geflüsterte Silben ohne Sinn: Rauschen durch wandernde Vokal-Bänder (zwei Formanten je Silbe), dazwischen Zischlaute.
    d = 1.8 * k.zeit
    vok = [(720, 1250), (420, 2100), (520, 950), (380, 1900), (650, 1150), (450, 1700), (700, 1200)]
    plan, p = [], 0.05
    for i in range(7):
        l = k.rng.uniform(0.13, 0.24) * k.zeit
        plan.append((p, l, *vok[(i + int(k.rng.integers(7))) % 7], k.rng.random() < 0.55))
        p += l + k.rng.uniform(0.015, 0.05)

    def verlauf(tt, ff):
        a = 0.0
        for q, l, f1, f2, s in plan:
            h = np.exp(-((tt - q - l * 0.55) / (l * 0.33)) ** 2)
            a = a + h * (_band(ff, f1 * k.ton, 0.22) + 0.8 * _band(ff, f2 * k.ton, 0.2) + 0.14 * _band(ff, 3200.0, 0.4))
            if s:
                a = a + 0.4 * np.exp(-((tt - q) / 0.03) ** 2) * _band(ff, 5200.0, 0.25)
        return a * _hp(ff, 260.0) * _tp(ff, 7000.0)
    y = _malen(k.rng, min(2.2, p + 0.15), verlauf, korrelation=0.9)
    k.treff = 0.1
    return _hall(_balance(y, 0.6 * k.seite), 0.7, 0.12, hell=0.3, samen=102)


@_rezept("stuhl_rueckt")
def _stuhl_rueckt(k):
    # Stuhlbein rattert über Dielen: Haftreib-Impulse 95 → 60 je Sekunde auf Holz-Resonanzen, am Ende steht er mit einem Tock.
    d = 0.75 * k.zeit
    n = _n(1.1)
    t = _t(1.1)[:n]
    impuls = np.zeros(n)
    p = 0.01
    while p < d:
        impuls[int(p * RATE)] = _rampe(p / 0.06) * k.rng.uniform(0.6, 1.0)
        p += 1.0 / ((95.0 - 35.0 * p / d) * k.rng.uniform(0.85, 1.18))
    y = sum(g * _filter(impuls, ("bp", f * k.ton, q), ("tp", 3600.0), nachlauf=0.0)[:n] * RATE / f for f, q, g in ((240.0, 5.0, 0.8), (520.0, 7.0, 1.0), (980.0, 8.0, 0.7), (1900.0, 6.0, 0.35)))
    y = _norm(y)
    tock = _t(0.2)
    _s = (np.sin(2 * np.pi * 210.0 * k.ton * tock) * np.exp(-tock / 0.035) + 0.5 * np.sin(2 * np.pi * 560.0 * tock) * np.exp(-tock / 0.015)) * _rampe(tock / 0.001)
    aus = np.zeros((n, 2))
    _lege(aus, y * _aus(t, 1.0, 0.1), 0.0, 0.0, 0.8)
    _lege(aus, _s, d + 0.02, 0.0, 0.8)
    k.treff = 0.05
    return _hall(aus, 0.9, 0.2, hell=0.3, samen=103)


@_rezept("hexenhaus")
def _hexenhaus(k):
    # Schwerer Tritt (150 → 78 Hz) mit Erde, 60 ms später drei Krallen, danach ächzt das Gebälk.
    y = np.zeros((_n(1.9), 2))
    t = _t(0.5)
    s = _rund(np.sin(_phase(78.0 * k.ton + 85.0 * np.exp(-t / 0.035))) * np.exp(-t / 0.13) * _rampe(t / 0.003), 1.6)
    _lege(y, s, 0.0, 0.0, 1.0)
    _lege(y, _malen(k.rng, 0.4, lambda tt, ff: _rampe(tt / 0.004) * np.exp(-tt / 0.07) * _band(ff, 420.0, 0.8), korrelation=0.6), 0.0, 0.0, 0.3)
    for i in range(3):
        g = _malen(k.rng, 0.22, lambda tt, ff: _rampe(tt / 0.01) * np.exp(-tt / 0.06) * (0.5 + 0.5 * np.sin(2 * np.pi * 70 * tt)) * _band(ff, 2300.0 + 350.0 * i, 0.35), fenster=512, korrelation=0.4)
        _lege(y, g, 0.07 + 0.055 * i, -0.4 + 0.4 * i, 0.26)
    n = _n(1.1)
    impuls = np.zeros(n)
    p = 0.02
    while p < 0.95:
        impuls[int(p * RATE)] = np.sin(np.pi * p) * k.rng.uniform(0.6, 1.0)
        p += 1.0 / ((15.0 + 24.0 * np.sin(np.pi * p)) * k.rng.uniform(0.8, 1.25))
    h = sum(g * _filter(impuls, ("bp", f * k.ton, q), ("tp", 2500.0), nachlauf=0.0)[:n] * RATE / f for f, q, g in ((210.0, 9.0, 1.0), (470.0, 11.0, 0.8), (880.0, 9.0, 0.35)))
    _lege(y, _norm(h) * _aus(_t(1.1)[:n], 0.95, 0.15), 0.42, 0.25, 0.4)
    k.treff = 0.01
    return _hall(y, 1.1, 0.2, hell=0.25, samen=104)


@_rezept("eisenzaehne")
def _eisenzaehne(k):
    # Metall schleift auf Metall (flatternde, schiefe Teiltöne 1,1–4,6 kHz, 0,55 s), dann schnappt das Gebiss zu.
    d = 0.6 * k.zeit
    t = _t(d)
    fl = 0.35 + 0.65 * np.abs(np.sin(2 * np.pi * (21.0 + 9.0 * t / d) * t)) ** 1.5
    s = np.zeros(len(t))
    for f, a in ((1130.0, 0.7), (1490.0, 0.8), (2210.0, 1.0), (3170.0, 0.6), (4570.0, 0.3)):
        s += a * np.sin(_phase(f * k.ton * (1 + 0.05 * t / d) * (1 + 0.012 * _glatt(k.rng, len(t), 40.0, 1)[:, 0])))
    s = _norm(s) * fl * _rampe(t / 0.08) * _aus(t, d - 0.05, 0.05)
    y = np.zeros((_n(1.5), 2))
    _lege(y, s, 0.0, 0.0, 0.32)
    _lege(y, _malen(k.rng, d, lambda tt, ff: _rampe(tt / 0.08) * _band(ff, 3000.0, 0.4) * _tp(ff, 6500.0), korrelation=0.5), 0.0, 0.0, 0.12)
    q = _t(0.55)
    c = sum(a * np.sin(2 * np.pi * f * k.ton * q + a) * np.exp(-q / z) for f, a, z in ((390.0, 0.9, 0.05), (1210.0, 1.0, 0.09), (1990.0, 0.7, 0.11), (3140.0, 0.4, 0.07))) * _rampe(q / 0.0008)
    _lege(y, c, d + 0.03, 0.0, 1.0)
    k.treff = d + 0.03
    return _hall(y, 1.0, 0.2, hell=0.4, samen=105)


@_rezept("altern")
def _altern(k):
    # Uhr rast: 15 Ticks, Abstand 0,19 → 0,035 s, höher werdend; dann tiefe, schiefe Glocke (Tritonus).
    y = np.zeros((_n(2.5), 2))
    p, ab = 0.0, 0.19 * k.zeit
    for i in range(15):
        t = _t(0.07)
        f = (1250.0 if i % 2 else 1650.0) * (1 + 0.02 * i) * k.ton
        _lege(y, (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * 2.6 * f * t)) * np.exp(-t / 0.009) * _rampe(t / 0.0008), p, 0.3 if i % 2 else -0.3, 0.35 + 0.02 * i)
        p += ab
        ab *= 0.885
    for f, a in ((220.0, 1.0), (311.1, 0.7)):
        _lege(y, _glocke(f * k.ton, 1.2, [(1, 1.0, 0.6), (2.0, 0.5, 0.4), (2.76, 0.4, 0.25), (5.4, 0.12, 0.1)], anschlag=0.004), p + 0.02, 0.0, 0.55 * a)
    k.treff = p + 0.02
    return _hall(y, 1.3, 0.25, hell=0.3, samen=106)[:_n(2.5)] * _aus(_t(2.5), 2.0, 0.5)[:, None]


@_rezept("nasse_schritte")
def _nasse_schritte(k):
    # Nackte, nasse Füße: dumpfer Tritt (170 → 95 Hz), heller Patsch, danach zwei Tropfen; jeder Schritt etwas lauter (kommt näher).
    y = np.zeros((_n(2.3), 2))
    for i in range(3):
        t0 = 0.66 * i * k.zeit
        t = _t(0.2)
        _lege(y, np.sin(_phase(95.0 * k.ton + 75.0 * np.exp(-t / 0.02))) * np.exp(-t / 0.05) * _rampe(t / 0.002), t0, 0.0, 0.5 + 0.2 * i)
        _lege(y, _malen(k.rng, 0.3, lambda tt, ff: _rampe(tt / 0.004) * np.exp(-tt / 0.045) * _band(ff, 1500.0 + 900.0 * np.exp(-tt / 0.03), 0.8) * _tp(ff, 6500.0), fenster=512, korrelation=0.5), t0 + 0.005, (-0.25, 0.25, 0.0)[i], 0.32 + 0.12 * i)
        for _ in range(2):
            _lege(y, _blubb(k.rng.uniform(900.0, 1700.0) * k.ton, k.rng.uniform(0.02, 0.04)), t0 + k.rng.uniform(0.2, 0.45), k.rng.uniform(-0.6, 0.6), 0.16)
    k.treff = 0.01
    return _hall(y, 1.0, 0.24, hell=0.35, samen=107)


@_rezept("weinen_nah")
def _weinen_nah(k):
    # Leises Schluchzen: vier kurze Laute (520 → 380 Hz, zitternd), jeder mit einem ziehenden Atemzug davor.
    y = np.zeros((_n(2.3), 2))
    p = 0.0
    for i, (l, f0) in enumerate(((0.3, 560.0), (0.22, 500.0), (0.2, 530.0), (0.6, 470.0))):
        t = _t(l * k.zeit)
        d = t[-1]
        atem = _malen(k.rng, 0.16, lambda tt, ff: _rampe(tt / 0.12) * _band(ff, 1900.0, 0.5) * _tp(ff, 5000.0), korrelation=0.8)
        _lege(y, atem, p, 0.1, 0.13)
        f = _gleiten(t, [(0.0, f0 * 0.86), (0.25 * d, f0), (d, f0 * 0.72)]) * k.ton * (1 + 0.02 * np.sin(2 * np.pi * 7.0 * t))
        s = _norm(_harmonisch(f, lambda r, fr: r ** -1.0 * (_band(fr, 700.0, 0.35) + 0.45 * _band(fr, 1300.0, 0.25) + 0.12 * _band(fr, 2800.0, 0.2)), grenze=5000.0))
        s = s + 0.2 * _norm(_filter(k.rng.standard_normal(len(t)), ("bp", 1500.0, 0.6), nachlauf=0.0)[:len(t)])
        _lege(y, s * _rampe(t / 0.05) * _aus(t, 0.55 * d, 0.45 * d), p + 0.15, 0.1, 0.8 if i < 3 else 1.0)
        p += 0.15 + d + (0.05 if i < 2 else 0.12)
    k.treff = 0.16
    return _hall(y, 0.7, 0.16, hell=0.3, samen=108)


@_rezept("kobold")
def _kobold(k):
    # Heiseres Kichern: sieben kurze Laute (430 → 330 Hz, je 0,1 s), Kehle schnarrt mit halber Frequenz, viel Luft.
    y = np.zeros((_n(1.4), 2))
    p = 0.0
    for i in range(7):
        t = _t(0.12 * k.zeit)
        d = t[-1]
        f0 = (470.0, 400.0, 480.0, 440.0, 410.0, 380.0, 330.0)[i] * k.ton
        f = f0 * (1.08 - 0.25 * t / d) * (1 + 0.03 * _glatt(k.rng, len(t), 50.0, 1)[:, 0])
        s = _norm(_harmonisch(f, lambda r, fr: r ** -0.6 * (_band(fr, 900.0, 0.3) + 0.7 * _band(fr, 2300.0, 0.22)), grenze=6000.0)) * (0.55 + 0.45 * np.sign(np.sin(np.pi * np.cumsum(f) / RATE)))
        s = _filter(s, ("tp", 5000.0), nachlauf=0.0)[:len(t)] + 0.25 * _norm(_filter(k.rng.standard_normal(len(t)), ("bp", 2600.0, 0.6), ("tp", 6000.0), nachlauf=0.0)[:len(t)])
        _lege(y, s * _rampe(t / 0.012) * _aus(t, 0.5 * d, 0.5 * d), p, -0.25 + 0.08 * i, (0.7, 1.0, 0.9, 1.0, 0.85, 0.7, 0.6)[i])
        p += (0.17 if i != 1 else 0.3) * k.zeit
    k.treff = 0.02
    return _hall(y, 0.6, 0.14, hell=0.35, samen=111)


@_rezept("krallen")
def _krallen(k):
    y = np.zeros((_n(1.6), 2))
    for i in range(16):
        t = _t(0.05)
        f = k.rng.uniform(1500.0, 2900.0) * k.ton
        _lege(y, (np.sin(2 * np.pi * f * t) + 0.8 * np.sin(2 * np.pi * 0.31 * f * t)) * np.exp(-t / 0.006) * _rampe(t / 0.0007), 0.055 * i * k.zeit + k.rng.uniform(0, 0.02), -0.6 + 0.075 * i, k.rng.uniform(0.25, 0.55))
    for t0, l in ((0.92, 0.2), (1.18, 0.26)):
        g = _malen(k.rng, l + 0.05, lambda tt, ff: _rampe(tt / 0.02) * _aus(tt, l - 0.05, 0.05) * (0.45 + 0.55 * np.sin(2 * np.pi * 58 * tt) ** 2) * (_band(ff, 2300.0 + 2500.0 * tt, 0.4) + 0.5 * _band(ff, 700.0, 0.3)) * _tp(ff, 6500.0), fenster=512, korrelation=0.6)
        _lege(y, g, t0 * k.zeit, 0.2, 0.7)
    k.treff = 0.01
    return _hall(y, 0.6, 0.14, hell=0.35, samen=112)


@_rezept("banshee")
def _banshee(k):
    # Klageschrei: 520 → 1180 Hz hinauf, zittert, kippt zweimal um eine Terz, fällt klagend ab; zweite Stimme eine kleine Sekunde daneben.
    t = _t(2.0)
    d = t[-1]
    f = _gleiten(t, [(0.0, 520.0), (0.32, 1120.0), (0.75, 1180.0), (0.82, 940.0), (1.15, 1060.0), (1.24, 860.0), (d, 560.0)]) * k.ton * (1 + (0.012 + 0.02 * t / d) * np.sin(2 * np.pi * 6.3 * t)) * (1 + 0.006 * _glatt(k.rng, len(t), 30.0, 1)[:, 0])
    form = lambda r, fr: r ** -0.8 * (_band(fr, 1150.0, 0.35) + 0.55 * _band(fr, 2700.0, 0.22) + 0.15 * _band(fr, 600.0, 0.4))
    y = _norm(_harmonisch(f, form, grenze=6500.0)) + 0.35 * _norm(_harmonisch(f * 1.058, form, grenze=6500.0)) + 0.16 * _norm(_filter(k.rng.standard_normal(len(t)), ("bp", 2500.0, 0.6), ("tp", 6000.0), nachlauf=0.0)[:len(t)])
    y = _rund(_norm(y) * _rampe(t / 0.16) * _aus(t, d - 0.7, 0.7), 1.4)
    k.treff = 0.15
    return _hall(_filter(y, ("tp", 4800.0))[:len(t)], 1.9, 0.45, hell=0.35, samen=113)[:_n(2.5)] * _aus(_t(2.5), 1.8, 0.7)[:, None]


@_rezept("kamm")
def _kamm(k):
    y = np.zeros((_n(1.5), 2))
    for lauf, t0 in ((1, 0.0), (-1, 0.62 * k.zeit)):
        for i in range(17):
            q = i if lauf > 0 else 16 - i
            t = _t(0.3)
            f = 880.0 * 2 ** (q / 12) * k.ton * k.rng.uniform(0.995, 1.005)
            _lege(y, (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t / 0.02)) * np.exp(-t / 0.07) * _rampe(t / 0.001), t0 + 0.021 * i, -0.5 + q / 16, 0.5 + 0.03 * i)
    k.treff = 0.01
    return _hall(y, 1.3, 0.3, hell=0.45, samen=114)


@_rezept("riesenkatze")
def _riesenkatze(k):
    # Haushohe Katze jault tief „Mrrraaauuuu“: Grundton 95 → 210 → 80 Hz, Mund öffnet sich (m → a → u), Kehle rasselt mit 27 Hz, dazu Atem.
    t = _t(2.1)
    d = t[-1]
    u = t / d
    f = _gleiten(t, [(0.0, 95.0), (0.35, 120.0), (0.85, 212.0), (1.25, 196.0), (1.7, 120.0), (d, 82.0)]) * k.ton * (1 + 0.012 * _glatt(k.rng, len(t), 25.0, 1)[:, 0])
    auf = np.interp(u, [0.0, 0.16, 0.42, 0.62, 1.0], [0.0, 0.1, 1.0, 0.8, 0.1])
    mm = _norm(_harmonisch(f, lambda r, fr: r ** -0.9 * (_band(fr, 260.0, 0.5) + 0.25 * _band(fr, 900.0, 0.3)), grenze=5000.0))
    aa = _norm(_harmonisch(f, lambda r, fr: r ** -0.55 * (_band(fr, 780.0, 0.4) + 0.8 * _band(fr, 1450.0, 0.28) + 0.3 * _band(fr, 2900.0, 0.2)), grenze=6000.0))
    y = mm * (1 - auf) + aa * auf
    y = y * (1 - 0.6 * (1 - 0.6 * auf) * (0.5 + 0.5 * np.sin(2 * np.pi * 27.0 * t + 2.0 * np.sin(2 * np.pi * 3.0 * t))))
    y = y + 0.14 * auf * _norm(_filter(k.rng.standard_normal(len(t)), ("bp", 1700.0, 0.6), ("tp", 5000.0), nachlauf=0.0)[:len(t)])
    y = _rund(_norm(y) * _rampe(t / 0.12) * _aus(t, d - 0.6, 0.6), 1.7)
    k.treff = 0.5
    return _hall(_filter(y, ("tp", 4500.0), ("hp", 60.0))[:len(t)], 1.5, 0.3, hell=0.3, samen=115)[:_n(2.5)] * _aus(_t(2.5), 1.9, 0.6)[:, None]


@_rezept("riesenschnurren")
def _riesenschnurren(k):
    # Dasselbe Tier schnurrt direkt hinter dir: 19 Schläge je Sekunde, tief (62/124/248/496 Hz), rau, mit Atem – ein Zug ein, ein Zug aus.
    y = np.zeros((_n(2.4), 2))
    tt = _t(0.11)
    for t0, lang, takt, ton, laut in ((0.0, 0.95, 21.0, 1.1, 0.8), (1.05, 1.25, 18.0, 0.95, 1.0)):
        s = sum(a * np.sin(2 * np.pi * fr * ton * k.ton * tt) * np.exp(-tt / z) for fr, a, z in ((62.0, 0.6, 0.03), (124.0, 0.9, 0.024), (248.0, 1.0, 0.018), (496.0, 0.75, 0.012), (930.0, 0.35, 0.007)))
        s = s * _rampe(tt / 0.002) + 0.35 * _norm(_filter(k.rng.standard_normal(len(tt)), ("bp", 750.0, 0.7), ("tp", 2200.0), nachlauf=0.0)[:len(tt)]) * np.exp(-tt / 0.014)
        p = 0.0
        while p < lang - 0.04:
            q = p / lang
            _lege(y, s, t0 + p, -0.35 + 0.7 * q, laut * float(_rampe(q / 0.14) * _rampe((1 - q) / 0.22)) * k.rng.uniform(0.8, 1.0))
            p += k.rng.uniform(0.96, 1.04) / takt
    k.treff = 0.05
    return _hall(_rund(_norm(y), 1.4), 0.4, 0.08, hell=0.2, samen=116)


@_rezept("stricknadeln")
def _stricknadeln(k):
    # Zwei Metallnadeln klicken eilig aneinander: „tick-tack tick-tack“, dazwischen gleitet Wolle.
    y = np.zeros((_n(1.5), 2))
    for i in range(12):
        t = _t(0.12)
        f = (2350.0, 1880.0)[i % 2] * k.ton * k.rng.uniform(0.98, 1.02)
        p = (0.112 * i + (0.022 if i % 2 else 0.0)) * k.zeit
        _lege(y, (np.sin(2 * np.pi * f * t) * np.exp(-t / 0.016) + 0.5 * np.sin(2 * np.pi * 2.31 * f * t) * np.exp(-t / 0.007) + 0.4 * np.sin(2 * np.pi * 620.0 * t) * np.exp(-t / 0.006)) * _rampe(t / 0.0006), p, -0.2 + 0.4 * (i % 2), k.rng.uniform(0.6, 1.0))
    k.treff = 0.01
    return _hall(_filter(y, ("tp", 7500.0)), 0.3, 0.07, hell=0.4, samen=117)


@_rezept("herzschlag")
def _herzschlag(k):
    # Zwei Herzschläge „bu-bumm … bu-bumm“: weiche Sinus-Stöße 128 → 80 Hz mit dumpfem Klopfen, 0,62 s auseinander.
    y = np.zeros(_n(1.35))
    for i in range(2):
        for dt, laut in ((0.0, 0.72), (0.19, 1.0)):
            t = _t(0.3)
            s = np.sin(_phase(80.0 * k.ton + 48.0 * np.exp(-t / 0.03))) * np.exp(-t / 0.085) * _rampe(t / 0.006) * _aus(t, 0.2, 0.1)
            s = s + 0.22 * _norm(_filter(k.rng.standard_normal(len(t)) * np.exp(-t / 0.02), ("bp", 260.0, 0.8), ("tp", 700.0), nachlauf=0.0)[:len(t)])
            a = int((i * 0.66 * k.zeit + dt) * RATE)
            y[a:a + len(s)] += laut * s[:max(0, len(y) - a)]
    return _hall(_rund(y, 1.3), 0.4, 0.08, hell=0.2, samen=74)


@_rezept("knarren")
def _knarren(k):
    # Altes Holz knarrt: Haftreib-Impulse (18 → 46 je Sekunde, unregelmäßig) regen drei Holz-Resonanzen an (310, 640, 1150 Hz);
    # wird zur Mitte hin schneller und reißt mit einem kleinen Knack ab.
    d = 1.25 * k.zeit
    n = _n(d)
    t = _t(d)[:n]
    impuls = np.zeros(n)
    p = 0.02
    while p < d - 0.1:
        u = p / d
        impuls[int(p * RATE)] = (0.35 + 0.65 * np.sin(np.pi * min(1.0, u * 1.05))) * k.rng.uniform(0.6, 1.0)
        p += 1.0 / ((18.0 + 30.0 * np.sin(np.pi * u)) * k.rng.uniform(0.8, 1.25))
    y = sum(g * _filter(impuls, ("bp", f * k.ton, q), ("tp", 2800.0), nachlauf=0.0)[:n] * RATE / f for f, q, g in ((310.0, 9.0, 1.0), (640.0, 11.0, 0.7), (1150.0, 9.0, 0.35)))
    return _hall(_norm(y) * _aus(t, d - 0.12, 0.12), 0.8, 0.16, hell=0.25, samen=75)


@_rezept("licht_aus")
def _licht_aus(k):
    # Laterne geht aus: Relais-Klack (2 Klicks), darunter Summen 200 Hz (100-Hz-Netz) das in 0,35 s absackt und verstummt.
    t = _t(0.6 * k.zeit)
    f = 196.0 * k.ton * 2.0 ** (-1.1 * _rampe(t / 0.45))
    summen = (np.sin(_phase(f)) + 0.5 * np.sin(_phase(2 * f)) + 0.28 * np.sin(_phase(3 * f))) * np.exp(-t / 0.16) * _rampe(t / 0.01) * _aus(t, t[-1] - 0.12, 0.12)
    klack = np.zeros(len(t))
    for s, laut in ((0.0, 1.0), (0.028, 0.6)):
        a = int(s * RATE)
        m = min(_n(0.03), len(t) - a)
        klack[a:a + m] += laut * k.rng.standard_normal(m) * np.exp(-_t(0.03)[:m] / 0.004)
    klack = _norm(_filter(klack, ("bp", 1700.0, 1.2), ("tp", 5000.0), nachlauf=0.0)[:len(t)])
    k.treff = 0.0
    return _hall(0.8 * summen + 0.7 * klack, 0.7, 0.18, hell=0.3, samen=76)


@_rezept("tiefdroehn")
def _tiefdroehn(k):
    # Etwas Riesiges ist da: zwei tiefe, gegeneinander schwebende Töne (82 und 87 Hz, dazu Quinte und Oktave), schwellen in 1,2 s
    # an, sinken einen Halbton und reißen weich ab; darüber dunkles Atmen (um 300 Hz). Spannung ohne Schreck.
    d = 2.4
    t = _t(d)
    s = 2.0 ** (-_rampe((t - 0.9) / 1.2) / 12.0) * k.ton
    y = np.zeros((len(t), 2))
    for f0, laut, pan in ((82.4, 1.0, -0.3), (86.9, 0.9, 0.3), (123.5, 0.55, 0.0), (164.8, 0.42, -0.2), (174.0, 0.34, 0.2)):
        y += _pan(laut * np.sin(_phase(f0 * s) + k.rng.uniform(0, 6.28)), pan)
    atem = _malen(k.rng, d + 0.01, lambda tt, ff: _band(ff, 300.0, 0.6) * _tp(ff, 1200.0), korrelation=0.3)[:len(t)]
    y = _rund(0.5 * y + 0.35 * atem, 1.3) * (_rampe(t / 1.2) ** 1.4 * _aus(t, 1.75, 0.65))[:, None]
    k.treff = 0.35
    return y



def _kehle(k, d, hoehe, laut, offen, rau=1.0, kreisch=1.0, saat=0):
    """Riesen-Kehle: unregelmäßige Stimmlippen-Schläge (30-100 Hz) in drei Kehlen übereinander, wandernde Mundform,
    Reißen im Hals (Rauschen im Takt der Schläge), Verzerrung und ein Bauch aus Tiefbass. hoehe/laut/offen = Funktionen von u 0..1"""
    rng = np.random.default_rng(9100 + saat + int(k.rng.integers(0, 1000)))
    n = _n(d); t = np.arange(n) / RATE; u = t / d
    f = np.asarray(hoehe(u), float) * k.ton * np.ones(n); L = np.clip(np.asarray(laut(u), float) * np.ones(n), 0, 1); O = np.clip(np.asarray(offen(u), float) * np.ones(n), 0, 1)
    wack = lambda fr, st: 1 + st * np.interp(t, np.arange(0, d + 1.0 / fr, 1.0 / fr), rng.uniform(-1, 1, len(np.arange(0, d + 1.0 / fr, 1.0 / fr))))
    kehle = np.zeros((n, 2)); takt = np.zeros(n)
    for v, (r, g, pan) in enumerate(((1.0, 1.0, 0.0), (0.503, 0.9, -0.35), (1.327, 0.55, 0.4))):
        q = np.cumsum(f * r * wack(23, 0.10 * rau) * wack(7, 0.05) / RATE) + rng.random(); ph = q % 1.0; nr = q.astype(int); st = rng.uniform(1 - 0.55 * rau, 1.0, nr.max() + 2)[nr]
        puls = st * (np.exp(-ph / 0.10) - 0.55 * np.exp(-((ph - 0.42) / 0.16) ** 2)); takt += g * st * np.exp(-ph / 0.22); kehle += _pan(g * puls, pan)
    rausch = rng.standard_normal((n, 2)) * (0.12 + takt / 2.4)[:, None]
    roh = kehle - kehle.mean(0) + 0.55 * rau * rausch
    def mund(formen): return sum(g * _filter(roh, ("bp", fz * k.ton ** 0.5, q), nachlauf=0.0)[:n] for fz, q, g in formen)
    zu, auf = mund(((95, 2.2, 1.0), (235, 3.0, 0.8), (520, 3.5, 0.28), (1100, 3.0, 0.08))), mund(((120, 1.8, 0.75), (390, 2.6, 1.0), (760, 3.2, 0.85), (1450, 3.0, 0.42), (2500, 2.5, 0.20)))
    y = zu * (1 - O)[:, None] + auf * O[:, None]; y = np.tanh(3.2 * y / (np.abs(y).max() + 1e-9) * (0.6 + 0.9 * L)[:, None])
    fk = f * 5.03 * wack(31, 0.13) * wack(11, 0.09); kr = np.sin(2 * np.pi * np.cumsum(fk) / RATE + 2.6 * np.sin(2 * np.pi * np.cumsum(f * 0.5) / RATE)); kr = np.tanh(2.5 * kr * (0.35 + takt / 2.2)); kr = _filter(np.stack([kr, np.roll(kr, 190)], 1), ("bp", 900.0, 1.0), ("tp", 3600.0), nachlauf=0.0)[:n]
    y += 0.75 * kreisch * (O ** 2)[:, None] * kr / (np.abs(kr).max() + 1e-9)
    bass = np.sin(2 * np.pi * np.cumsum(f * 0.5 * wack(9, 0.03)) / RATE) * (0.7 + 0.3 * np.sin(2 * np.pi * 11 * t)); y += 0.45 * bass[:, None]
    biss = _filter(y, ("bp", 620.0, 0.7), ("tp", 4200.0), nachlauf=0.0)[:n]; tief = _filter(y, ("tp", 170.0), nachlauf=0.0)[:n]; y = y - 0.45 * tief + (0.7 + 1.5 * O)[:, None] * biss
    y = np.tanh(1.5 * y * L[:, None]) * (L > 0)[:, None]
    # kurzes, dunkles Nachgrollen wie zwischen Bergen
    z = np.zeros((n + _n(0.7), 2)); z[:n] += y
    for dt, g in ((0.043, 0.20), (0.091, 0.17), (0.157, 0.13), (0.241, 0.10), (0.36, 0.06), (0.50, 0.035)): m = _n(dt); z[m:m + n] += g * _filter(y[:, ::-1], ("tp", 1300.0 - 1500 * dt), nachlauf=0.0)[:n]
    return z


def _hk(*p):
    """Hüllkurve aus Stützpunkten (u, Wert), weich"""
    x, y = zip(*p); return lambda u: np.interp(u, x, y)


@_rezept("gebruell")
def _gebruell(k):
    k.treff = 0.10
    return _kehle(k, 2.4 * k.zeit, _hk((0, 52), (.14, 84), (.45, 92), (.75, 66), (1, 38)), _hk((0, 0), (.05, .75), (.16, 1), (.62, 1), (.84, .5), (1, 0)), _hk((0, .1), (.16, .95), (.6, 1), (.85, .4), (1, .1)), saat=1)


@_rezept("gebruell_lang")
def _gebruell_lang(k):
    k.treff = 1.0
    return _kehle(k, 3.8 * k.zeit, _hk((0, 34), (.20, 40), (.30, 74), (.55, 88), (.72, 78), (1, 30)), _hk((0, 0), (.06, .42), (.20, .5), (.28, 1), (.70, 1), (.86, .42), (1, 0)), _hk((0, 0), (.20, .08), (.31, .95), (.68, 1), (.86, .3), (1, 0)), saat=2)


@_rezept("gebruell_kurz")
def _gebruell_kurz(k):
    k.treff = 0.06
    return _kehle(k, 1.1 * k.zeit, _hk((0, 60), (.15, 98), (.5, 88), (1, 44)), _hk((0, 0), (.06, 1), (.6, 1), (1, 0)), _hk((0, .3), (.12, 1), (.6, .9), (1, .2)), saat=3)


@_rezept("monster_knurren")
def _monster_knurren(k):
    k.treff = 0.35
    return _kehle(k, 2.0 * k.zeit, _hk((0, 30), (.4, 38), (.8, 33), (1, 27)), _hk((0, 0), (.18, .6), (.5, .75), (.8, .5), (1, 0)), _hk((0, 0), (.5, .14), (1, 0)), rau=1.15, kreisch=0.0, saat=4)


@_rezept("monster_lachen")
def _monster_lachen(k):
    k.treff = 0.10
    h = lambda u: np.clip(sum(g * np.exp(-((u - c) / w) ** 2) for c, g, w in ((.07, .9, .045), (.24, 1, .05), (.41, .95, .05), (.58, .85, .05), (.78, .7, .08))), 0, 1)
    return _kehle(k, 2.1 * k.zeit, lambda u: 58 - 18 * u + 9 * h(u), h, lambda u: .15 + .7 * h(u), kreisch=0.25, saat=5)


@_rezept("monster_jaulen")
def _monster_jaulen(k):
    k.treff = 0.12
    return _kehle(k, 1.5 * k.zeit, _hk((0, 70), (.2, 104), (.5, 150), (.8, 118), (1, 80)), _hk((0, 0), (.08, .9), (.6, 1), (1, 0)), _hk((0, .3), (.2, .8), (.6, 1), (1, .4)), saat=6)


def _muenzklang(rng, f, tau):
    # ein kleiner Münz-Klick: drei unharmonische Teiltöne, sehr kurz, nichts über 9 kHz
    return _glocke(f, 6 * tau, [(1, 1.0, tau), (1.37, 0.55, 0.7 * tau), (1.73, 0.3, 0.5 * tau)], anschlag=0.0008)


@_rezept("muenzregen")
def _muenzregen(k):
    # Münzen prasseln (Film 096: der Münzsturm): 70 kleine Klimper-Klänge (2,2–4,6 kHz, 20–70 ms), erst dicht, dann dünner, quer über
    # das Stereobild; dazwischen 6 schwerere, die aufs Pflaster schlagen (900–1500 Hz). Tiefpass 7,5 kHz – hell, aber nicht spitz.
    rng = k.rng
    d = 1.25 * k.zeit
    y = np.zeros((_n(d + 0.35), 2))
    for i in range(70):
        t0 = 0.0 if i == 0 else d * rng.random() ** 1.5
        _lege(y, _muenzklang(rng, rng.uniform(2200.0, 4600.0) * k.ton, rng.uniform(0.02, 0.07)), t0, rng.uniform(-0.85, 0.85),
              rng.uniform(0.15, 0.55) * (1.0 - 0.6 * t0 / d))
    for i in range(6):
        _lege(y, _muenzklang(rng, rng.uniform(900.0, 1500.0) * k.ton, rng.uniform(0.06, 0.12)), 0.05 + 0.75 * d * rng.random(), rng.uniform(-0.5, 0.5), 0.5)
    k.treff = 0.0
    y = np.stack([_filter(y[:, i], ("tp", 7500.0), nachlauf=0.0)[:len(y)] for i in (0, 1)], axis=1)
    return _hall(y, 0.7, 0.16, hell=0.45, samen=81)


@_rezept("muenze_dreht")
def _muenze_dreht(k):
    # Riesen-Münze dreht sich (Film 096: der eine Schlag): erst ein satter Klong (Teiltöne über 262 Hz), dann singt das Metall
    # (524 + 1090 + 1830 Hz) und jede halbe Umdrehung zieht als „wup“ vorbei – am Anfang 13 je Sekunde, am Ende nur noch 1,6.
    t = _t(2.3 * k.zeit)
    d = t[-1]
    takt = 1.6 + 11.4 * np.exp(-t / (0.62 * k.zeit))
    phase = np.cumsum(takt) / RATE
    wup = 0.18 + 0.82 * (0.5 + 0.5 * np.cos(2 * np.pi * phase)) ** 2.2
    singen = sum(a * np.sin(2 * np.pi * f * k.ton * (1 + 0.0012 * np.sin(2 * np.pi * 5.1 * t)) * t + k.rng.uniform(0, 6.28))
                 for f, a in ((524.0, 0.6), (1090.0, 0.42), (1830.0, 0.2), (2790.0, 0.08)))
    luft = _malen(k.rng, d + 0.02, lambda tt, ff: _band(ff, 620.0, 0.8) * _tp(ff, 2600.0), korrelation=0.4)[:len(t)]
    seite = 0.6 * np.sin(np.pi * phase)
    y = np.stack([(0.75 * singen) * (1 - 0.5 * seite), (0.75 * singen) * (1 + 0.5 * seite)], axis=1) + 0.55 * luft
    y *= (wup * _rampe(t / 0.03) * (0.35 + 0.65 * np.exp(-t / (1.4 * k.zeit))) * _aus(t, d - 0.5, 0.5))[:, None]
    klong = _glocke(262.0 * k.ton, 1.3, [(1, 1.0, 0.5), (2.32, 0.6, 0.34), (3.76, 0.35, 0.2), (5.4, 0.18, 0.12)], anschlag=0.0015)
    y[:len(klong)] += 1.1 * _stereo(klong)[:len(y)]
    k.treff = 0.0
    return _hall(y, 1.2, 0.2, hell=0.35, samen=82)


@_rezept("kasse")
def _kasse(k):
    # „Ka-ching!“ (Film 096: die Rechnung kommt): zwei mechanische Klacks (Taste, Schublade), dann eine helle Klingel (2093 + 2637 Hz,
    # 0,7 s) und ein paar klimpernde Münzen in der Schublade.
    rng = k.rng
    z = k.zeit
    y = np.zeros((_n(1.5 * z), 2))
    for s, laut, mitte in ((0.0, 0.8, 900.0), (0.11 * z, 1.0, 650.0)):
        klack = _filter(rng.standard_normal(_n(0.05)) * np.exp(-_t(0.05) / 0.007), ("bp", mitte * k.ton, 1.0), ("tp", 4200.0), nachlauf=0.0)[:_n(0.05)]
        _lege(y, _norm(klack), s, 0.1, 0.55 * laut)
    for f, a, pan in ((2093.0, 0.62, -0.12), (2637.0, 0.42, 0.14)):
        _lege(y, _glocke(f * k.ton, 1.2, [(1, 1.0, 0.34), (2.01, 0.16, 0.12), (2.76, 0.08, 0.06)], anschlag=0.0012), 0.16 * z, pan, a)
    for i in range(12):
        _lege(y, _muenzklang(rng, rng.uniform(2300.0, 4200.0) * k.ton, rng.uniform(0.02, 0.05)), (0.24 + 0.5 * rng.random() ** 1.4) * z, rng.uniform(-0.5, 0.5), rng.uniform(0.1, 0.28))
    k.treff = 0.16 * z
    return _hall(y, 0.6, 0.12, hell=0.5, samen=83)


@_rezept("klingeln")
def _klingeln(k):
    # Altes Wählscheiben-Telefon (dazugekommen am 25.12.2026 für Film 181): ein Klöppel schlägt mit 22 Hz abwechselnd
    # an zwei kleine Metallglocken (1180 und 1490 Hz mit je drei unharmonischen Teiltönen); zwei Läuter zu 0,42 s mit
    # 0,2 s Pause, dann klingen die Glocken kurz aus. Oben gedämpft, damit es nicht sticht.
    rng = k.rng
    y = np.zeros((_n(1.55), 2))
    for start in (0.0, 0.62 * k.zeit):
        for i in range(9):
            f = (1180.0, 1490.0)[i % 2] * k.ton
            g = _glocke(f, 0.4, [(1.0, 1.0, 0.13), (2.32, 0.42, 0.07), (3.85, 0.16, 0.035)], anschlag=0.001)
            _lege(y, g, start + i * 0.0455, 0.18 * (1 if i % 2 else -1), 0.55 * (0.92 + 0.16 * rng.random()))
            _lege(y, _klick(rng, 1500.0, 4200.0, tau=0.0009), start + i * 0.0455, 0.0, 0.22)
    y = _filter(y, ("hp", 350.0), ("tp", 6500.0))
    k.treff = 0.002
    return _hall(y, 0.5, 0.08, hell=0.4, samen=81)


@_rezept("knusper")
def _knusper(k):
    # Biss in eine Gurke (dazugekommen am 23.12.2026 für Film 085 – gilt für alles Knackige): ein kräftiger, heller Knack
    # (drei Klicks in 12 ms über Rauschen um 2,4 kHz, darunter ein kurzer Körper um 620 Hz = der Biss), sofort danach
    # 12–16 kleine Knackser, die in 0,17 s verklingen; 0,3 s später einmal Kauen: dasselbe weicher und tiefer. Über
    # 6 kHz fast nichts, winziger Raum – ein saftiges „Knack-krsch … krsch“, nicht spitz.
    rng = k.rng
    z = k.zeit
    y = np.zeros((_n(0.30 * z + 0.26), 2))
    for start, laut, mitte, zahl in ((0.0, 1.0, 2400.0, int(rng.integers(12, 17))), (0.30 * z, 0.42, 1700.0, int(rng.integers(9, 13)))):
        def biss(t, f, mitte=mitte):
            huelle = _rampe(t / 0.0015) * np.exp(-t / 0.016)
            return huelle * (_band(f, mitte * k.ton, 0.8) * _hp(f, 700.0) + 0.7 * _band(f, 620.0 * k.ton, 0.5)) * _tp(f, 5500.0, 4)

        def krsch(t, f, mitte=mitte):
            huelle = _rampe((t - 0.012) / 0.02) * np.exp(-np.maximum(t - 0.02, 0.0) / 0.055)
            return 0.30 * huelle * _band(f, 0.9 * mitte * k.ton, 0.9) * _hp(f, 700.0) * _tp(f, 5000.0, 4)
        seite = 0.12 * k.seite * (1 if start else -1)
        _lege(y, _malen(rng, 0.09, biss, fenster=128, kanaele=1)[:, 0], start, seite, laut)
        _lege(y, _malen(rng, 0.22, krsch, fenster=256, kanaele=1)[:, 0], start, -seite, laut)
        for versatz in (0.0, 0.005, 0.012):
            _lege(y, _klick(rng, 1500.0, 4200.0, tau=0.0011), start + versatz, seite, 0.9 * laut)
        for _ in range(zahl):
            u = rng.random() ** 1.5
            _lege(y, _klick(rng, 1100.0, 3900.0, tau=rng.uniform(0.0007, 0.0016)), start + 0.02 + 0.17 * u,
                  rng.uniform(-0.35, 0.35), laut * (1.0 - 0.75 * u) * rng.uniform(0.25, 0.6))
    k.treff = 0.004
    return _hall(y, 0.22, 0.05, hell=0.4, samen=52)


# --------------------------------------------------------------------------- Rezepte: Teppiche (nahtlos)
@_teppich("regen_teppich")
def _regen_teppich(k, n):
    # Regen, gemütlich wie von drinnen gehört: rosa Rauschen 250 Hz – 5 kHz mit Buckel bei 1,5 kHz als „Schhh“
    # (Effektivwert -22 dB), das ganz langsam schwankt; darüber Tropfen: ~70/s winzige Klicks (0,8–4 kHz) als
    # Prasseln, ~5/s kleine Blubbs (1,2–2,8 kHz) und ~1/s dickere Tropfen (0,6–1,3 kHz), jeder an einem eigenen
    # Platz im Stereobild; ganz leise ein tiefes Rauschen (Regen in der Ferne).
    rng = k.rng
    schhh = _kreis_rauschen(rng, n, lambda f: (_hp(f, 250.0) * _tp(f, 5000.0) * (1.0 + _band(f, 1500.0, 1.2))
                                               / np.sqrt(np.maximum(f, 50.0) / 1000.0)))
    schhh *= 1.0 + 0.12 * _glatt(rng, n, 0.15, 2)
    ferne = _kreis_rauschen(rng, n, lambda f: _band(f, 180.0, 0.8))
    tropfen = np.zeros((n, 2))
    klicks = [_klick(rng, 800.0, 4000.0, tau=rng.uniform(0.0005, 0.0012)) for _ in range(16)]
    blubbs = [_blubb(rng.uniform(1200.0, 2800.0) * k.ton, rng.uniform(0.01, 0.022), 0.6) for _ in range(12)]
    dicke = [_blubb(rng.uniform(600.0, 1300.0) * k.ton, rng.uniform(0.025, 0.045)) for _ in range(6)]
    _streuen_kreis(rng, tropfen, klicks, 70.0, (0.2, 0.6), 0.9)
    _streuen_kreis(rng, tropfen, blubbs, 5.0, (0.3, 0.7), 0.9)
    _streuen_kreis(rng, tropfen, dicke, 1.0, (0.4, 0.8), 0.8)
    return _pegel(schhh, -22.0) + _pegel(ferne, -36.0) + 0.5 * tropfen


@_teppich("wind_teppich")
def _wind_teppich(k, n):
    # Wind: breites, rosa Luftrauschen 90 Hz – 1,2 kHz (darunter steil weg: kein Dröhnen unter der Stimme) in
    # langsamen Böen (links und rechts etwas versetzt), drei schmale Bänder (330 / 470 / 640 Hz) mit eigener,
    # langsamer Lautstärke als ganz dezentes Heulen und Blätterrascheln (2,5–6 kHz) nur bei starken Böen.
    # Gemütlich, nicht unheimlich.
    rng = k.rng
    boeen = 0.62 + 0.38 * np.tanh(_glatt(rng, n, 0.12, 1))
    boeen = np.clip(boeen + 0.08 * _glatt(rng, n, 0.2, 2), 0.05, 1.2)
    luft = _kreis_rauschen(rng, n, lambda f: _hp(f, 90.0, 2) * _tp(f, 1200.0) / np.sqrt(np.maximum(f, 30.0) / 100.0))
    heulen = np.zeros((n, 2))
    for mitte in (330.0, 470.0, 640.0):
        band = _kreis_rauschen(rng, n, lambda f, m=mitte: _band(f, m * k.ton, 0.1))
        heulen += band * (0.5 + 0.5 * np.tanh(1.5 * _glatt(rng, n, 0.1, 1)))
    rascheln = _kreis_rauschen(rng, n, lambda f: _band(f, 3800.0, 0.6) * _tp(f, 8000.0))
    return luft * boeen + 0.25 * heulen * boeen ** 1.5 + 0.12 * rascheln * boeen ** 3


@_teppich("weltraum_teppich")
def _weltraum_teppich(k, n):
    # Weltraum: warmer, tiefer Dur-Akkord (C2 G2 C3 E3 G3) aus Sinus-Paaren, je ±4 Cent verstimmt (langsame
    # Schwebung, links/rechts) mit leisem 2. Oberton, atmet ganz langsam; darüber ein luftiger „Nebel“ aus
    # schmalen Rauschbändern auf G4 C5 E5 G5 C6, der langsam auf- und abschwillt; ab und zu ein leises Funkeln
    # (hohe Glöckchen, Pentatonik C6–E7) mit sehr langem Hall. Staunend, nie unheimlich.
    rng = k.rng
    t = np.arange(n) / RATE
    klang = np.zeros((n, 2))
    for m, a in ((36, 0.8), (43, 0.6), (48, 0.5), (52, 0.3), (55, 0.3)):
        for cent, pos in ((-4, -0.5), (4, 0.5)):
            f = _kreis_hz(_hz(m) * k.ton * 2 ** (cent / 1200), n)
            welle = np.sin(2 * np.pi * f * t + rng.uniform(0, 2 * np.pi)) + 0.25 * np.sin(4 * np.pi * f * t + rng.uniform(0, 2 * np.pi))
            klang += _pan(a * welle, pos)
    klang *= 0.75 + 0.25 * np.tanh(_glatt(rng, n, 0.05, 1))
    nebel = np.zeros((n, 2))
    for m in (67, 72, 76, 79, 84):
        band = _kreis_rauschen(rng, n, lambda f, mm=m: _band(f, _hz(mm) * k.ton, 0.03))
        nebel += band * (0.5 + 0.5 * np.tanh(_glatt(rng, n, 0.07, 1)))
    funkeln = np.zeros((n, 2))
    vorrat = [_glocke(_hz(m) * k.ton, 1.6, [(1, 1.0, 0.45), (2, 0.15, 0.2)], anschlag=0.004) for m in _leiter(84, 100)]
    _streuen_kreis(rng, funkeln, vorrat, 0.6, (0.3, 1.0), 0.8, mindestens=1)
    luft = _hall_kreis(0.04 * nebel + 0.35 * funkeln, 3.0, 0.6, hell=0.5, samen=31)
    return 0.1 * klang + luft


@_teppich("schnee_teppich")
def _schnee_teppich(k, n):
    # Schnee: ganz leises, weiches Hauchen (rosa Rauschen um 2,5 kHz, Effektivwert -40 dB) über einem ruhigen,
    # tiefen Lüftchen (um 350 Hz, -33 dB, langsame Wellen); dazu ~0,35 pro Sekunde (mindestens eins) ein
    # winziges, gläsernes Glöckchen (Pentatonik G6–G7) mit langem Hall = Schneeflocken-Funkeln, gut hörbar, aber
    # sanft (~6 dB über dem Rauschen). Ruhig und gemütlich – keine Melodie, keine Schellen.
    rng = k.rng
    hauch = _kreis_rauschen(rng, n, lambda f: _band(f, 2500.0, 0.9) * _tp(f, 7000.0) / np.sqrt(np.maximum(f, 100.0) / 1000.0))
    hauch *= 0.8 + 0.2 * np.tanh(_glatt(rng, n, 0.1, 2))
    luft = _kreis_rauschen(rng, n, lambda f: _band(f, 350.0 * k.ton, 0.8))
    luft *= 0.55 + 0.45 * np.tanh(_glatt(rng, n, 0.08, 2))
    funkeln = np.zeros((n, 2))
    vorrat = [_glocke(_hz(m) * k.ton, 1.4, [(1, 1.0, 0.35), (2.32, 0.2, 0.12), (4.2, 0.05, 0.05)], anschlag=0.003)
              for m in _leiter(91, 103)]
    _streuen_kreis(rng, funkeln, vorrat, 0.35, (0.4, 1.0), 0.8, mindestens=1)
    return _pegel(hauch, -40.0) + _pegel(luft, -33.0) + 0.1 * _hall_kreis(funkeln, 2.5, 0.5, hell=0.6, samen=41)


@_teppich("grusel_teppich")
def _grusel_teppich(k, n):
    # Eigene Gruselmusik (24.12.2026, Reihe „Legenden der Welt“): tiefes D mit schiefer Schwebung, darüber leise Streicher in
    # kleinen Sekunden (D4/Es4, As4/A4), die nacheinander an- und abschwellen; alle ~3,5 s ein verstimmter Spieluhr-Ton aus
    # einer Moll-/Tritonus-Reihe (nie zweimal gleich, keine Melodie) und selten ein dumpfer Herzschlag. Dunkel, langsam, leer.
    rng = k.rng
    t = np.arange(n) / RATE
    bass = np.zeros((n, 2))
    for hz, a in ((55.2, 0.16), (73.4, 0.9), (77.9, 0.4), (110.0, 0.55), (146.8, 0.4), (155.6, 0.2)):
        for cent, pos in ((-9, -0.4), (9, 0.4)):
            f = _kreis_hz(hz * 2 ** (cent / 1200), n)
            bass += _pan(a * (np.sin(2 * np.pi * f * t + rng.uniform(0, 6.28)) + 0.35 * np.sin(4 * np.pi * f * t + rng.uniform(0, 6.28)) + 0.15 * np.sin(6 * np.pi * f * t)), pos)
    bass *= 0.7 + 0.3 * np.tanh(_glatt(rng, n, 0.09, 1))
    streicher = np.zeros((n, 2))
    for hz, pos in ((293.7, -0.6), (311.1, 0.6), (415.3, -0.3), (440.0, 0.3), (622.3, 0.0)):
        laut = np.clip(_glatt(rng, n, 0.11, 1)[:, 0], 0, 2) ** 1.3
        for r, a in ((1, 1.0), (2, 0.4), (3, 0.22), (4, 0.1)):
            f = _kreis_hz(hz * r, n)
            streicher += _pan(a * laut * np.sin(2 * np.pi * f * t + 0.05 * r * np.sin(2 * np.pi * _kreis_hz(4.6, n) * t) + rng.uniform(0, 6.28)), pos)
    uhr = np.zeros((n, 2))
    reihe = [587.3, 622.3, 698.5, 830.6, 880.0, 932.3, 1174.7]
    i, zuletzt = int(rng.uniform(0.6, 1.6) * RATE), -1
    while i < n - RATE:
        w = int(rng.integers(len(reihe)))
        w = (w + 1) % len(reihe) if w == zuletzt else w
        zuletzt = w
        g = _glocke(reihe[w] * 2 ** (rng.uniform(-22, 22) / 1200), 2.2, [(1, 1.0, 0.8), (2.76, 0.25, 0.25), (5.4, 0.07, 0.08)], anschlag=0.003)
        _lege_kreis(uhr, g, i, rng.uniform(-0.6, 0.6), rng.uniform(0.5, 1.0))
        i += int(rng.uniform(2.4, 4.6) * RATE)
    luft = _kreis_rauschen(rng, n, lambda f: _band(f, 260.0, 0.8))
    luft *= 0.5 + 0.5 * np.tanh(_glatt(rng, n, 0.1, 2))
    return 0.16 * bass + _hall_kreis(0.05 * streicher + 0.12 * uhr, 3.0, 0.7, hell=0.25, samen=93) + 0.05 * luft


def _gleitton(von, nach, dauer, teile, ab, tau, beben=0.0):
    """Gezupfter Ton, der nach ab Sekunden weich von → nach gleitet (Meend der Sitar); teile = Stärke je Oberton."""
    m = int(dauer * RATE)
    t = np.arange(m) / RATE
    g = np.clip((t - ab) / 0.34, 0, 1)
    g = g * g * (3 - 2 * g)
    f = von * (nach / von) ** g * (1 + beben * np.sin(2 * np.pi * 5.2 * t) * np.clip((t - ab - 0.4) / 0.5, 0, 1))
    ph = 2 * np.pi * np.cumsum(f) / RATE
    y = np.zeros(m)
    for r, a in enumerate(teile, 1):
        if r * max(von, nach) < 9000:
            # höhere Obertöne blühen erst auf und verklingen schneller: das typische Schnarren (Jawari)
            y += a * np.sin(r * ph) * np.exp(-t / (tau / (1 + 0.16 * r))) * (1 - 0.6 * np.exp(-t / (0.02 * r)))
    return y * np.clip(t / 0.003, 0, 1) * np.clip((dauer - t) / 0.12, 0, 1)


@_teppich("indien_teppich")
def _indien_teppich(k, n):
    # Eigene Gruselmusik für Indien (25.12.2026): Bordun wie von einer Tanpura (A – D – D – tiefes D, schnarrend), darüber ganz
    # selten ein gezogener Sitar-Ton aus D Es Fis G A B Cis und ein leiser, langsamer Tabla-Puls. Keine Melodie, nichts Bekanntes.
    rng = k.rng
    t = np.arange(n) / RATE
    bass = np.zeros((n, 2))
    for hz, a in ((36.7, 0.3), (73.4, 0.9), (77.8, 0.3), (146.8, 0.3)):
        for cent, pos in ((-8, -0.4), (8, 0.4)):
            f = _kreis_hz(hz * 2 ** (cent / 1200), n)
            bass += _pan(a * (np.sin(2 * np.pi * f * t + rng.uniform(0, 6.28)) + 0.3 * np.sin(4 * np.pi * f * t + rng.uniform(0, 6.28))), pos)
    bass *= 0.7 + 0.3 * np.tanh(_glatt(rng, n, 0.09, 1))
    tan = np.zeros((n, 2))
    jawari = [1.0, 0.75, 0.62, 0.55, 0.5, 0.42, 0.4, 0.3, 0.26, 0.2, 0.17, 0.13, 0.1, 0.08]
    runden = max(1, round(n / RATE / 4.6))
    for q in range(runden):
        for j, (hz, pos) in enumerate(((110.0, -0.5), (146.8, -0.1), (147.1, 0.25), (73.4, 0.5))):
            i = int((q + (j + rng.uniform(-0.04, 0.04)) / 4) % runden * n / runden) % n
            _lege_kreis(tan, _gleitton(hz, hz, 4.4, jawari, 9.0, 2.6), i, pos, rng.uniform(0.8, 1.0))
    sitar = np.zeros((n, 2))
    reihe = [293.7, 311.1, 370.0, 392.0, 440.0, 466.2, 554.4]
    hell = [1.0, 0.8, 0.7, 0.45, 0.4, 0.3, 0.22, 0.16, 0.1, 0.07]
    i, w = int(rng.uniform(0.9, 1.8) * RATE), 4
    while i < n - 2 * RATE:
        z = int(np.clip(w + rng.choice([-2, -1, 1, 2]), 0, len(reihe) - 1))
        z = z if z != w else (w + 1) % len(reihe)
        _lege_kreis(sitar, _gleitton(reihe[w], reihe[z], 2.6, hell, rng.uniform(0.16, 0.4), 1.0, 0.006), i, rng.uniform(-0.5, 0.5), rng.uniform(0.6, 1.0))
        w = z
        i += int(rng.uniform(2.6, 4.8) * RATE)
    tabla = np.zeros((n, 2))
    takte = max(1, round(n / RATE / 2.3))
    for q in range(takte):
        for ab, art, a in ((0.0, 0, 1.0), (0.375, 1, 0.45), (0.5, 0, 0.55), (0.875, 1, 0.3)):
            m = int(0.7 * RATE)
            u = np.arange(m) / RATE
            if art:                                        # rechte Trommel: kurzer, singender Ton
                s = np.sin(2 * np.pi * 293.7 * u) * np.exp(-u / 0.16) + 0.5 * np.sin(2 * np.pi * 587.4 * u) * np.exp(-u / 0.08)
            else:                                          # linke Trommel: tiefer Ton, der nach unten rutscht
                s = 1.3 * np.sin(2 * np.pi * np.cumsum(62 + 46 * np.exp(-u / 0.09)) / RATE) * np.exp(-u / 0.24)
            _lege_kreis(tabla, s * np.clip(u / 0.002, 0, 1), int((q + ab) * n / takte) % n, 0.25 if art else -0.15, a)
    return 0.09 * bass + _hall_kreis(0.075 * tan + 0.17 * sitar + 0.10 * tabla, 2.6, 0.45, hell=0.3, samen=95)


@_teppich("karibik_teppich")
def _karibik_teppich(k, n):
    # Eigene Gruselmusik für die Karibik (25.12.2026, Dominikanische Republik): der Merengue-Klang in Zeitlupe – Güira (Metall-Reibe),
    # Tambora (Fell und Rand) und verstimmte Gitarren-Töne in Moll über tiefem, schiefem Bass. Kein fremdes Stück.
    rng = k.rng
    t = np.arange(n) / RATE
    bass = np.zeros((n, 2))
    for hz, a in ((41.2, 0.3), (82.4, 0.9), (87.3, 0.35), (123.5, 0.4), (164.8, 0.25)):
        for cent, pos in ((-9, -0.4), (9, 0.4)):
            f = _kreis_hz(hz * 2 ** (cent / 1200), n)
            bass += _pan(a * (np.sin(2 * np.pi * f * t + rng.uniform(0, 6.28)) + 0.3 * np.sin(4 * np.pi * f * t + rng.uniform(0, 6.28))), pos)
    bass *= 0.7 + 0.3 * np.tanh(_glatt(rng, n, 0.09, 1))
    guira, trommel, git = np.zeros((n, 2)), np.zeros((n, 2)), np.zeros((n, 2))
    takte = max(1, round(n / RATE / 1.9))
    for q in range(takte):
        for ab, lang, a in ((0.0, 0.17, 0.8), (0.25, 0.07, 0.4), (0.375, 0.07, 0.5), (0.5, 0.17, 0.8), (0.75, 0.07, 0.4), (0.875, 0.07, 0.5)):
            m = int(lang * RATE)
            u = np.arange(m) / RATE
            x = np.diff(rng.standard_normal(m + 1)) * (0.45 + 0.55 * (np.sin(2 * np.pi * 95 * u) > 0)) * np.sin(np.pi * u / lang) ** 0.7
            _lege_kreis(guira, 0.16 * x, int((q + ab) * n / takte) % n, 0.45, a)
        for ab, art, a in ((0.0, 0, 1.0), (0.5, 1, 0.5), (0.75, 0, 0.6), (0.875, 0, 0.7)):
            m = int(0.5 * RATE)
            u = np.arange(m) / RATE
            s = np.sin(2 * np.pi * 820 * u) * np.exp(-u / 0.018) if art else 1.2 * np.sin(2 * np.pi * np.cumsum(92 + 40 * np.exp(-u / 0.04)) / RATE) * np.exp(-u / 0.17)
            _lege_kreis(trommel, s * np.clip(u / 0.0015, 0, 1), int((q + ab) * n / takte) % n, -0.35, a)
    reihe = [329.6, 349.2, 392.0, 466.2, 493.9, 587.3, 659.3]
    i, alt = int(rng.uniform(0.6, 1.4) * RATE), -1
    while i < n - RATE:
        w = int(rng.integers(len(reihe)))
        w = (w + 1) % len(reihe) if w == alt else w
        alt = w
        for d, a in ((0.0, 1.0), (0.24, 0.6)):
            _lege_kreis(git, _zupfen(rng, reihe[w] / (2 if d else 1) * 2 ** (rng.uniform(-18, 18) / 1200), 2.2, 1.8, 0.5), (i + int(d * RATE)) % n, rng.uniform(-0.5, 0.5), a)
        i += int(rng.uniform(1.9, 3.8) * RATE)
    return 0.075 * bass + _hall_kreis(0.17 * guira + 0.085 * trommel + 0.30 * git, 2.6, 0.45, hell=0.3, samen=97)


@_teppich("brasilien_teppich")
def _brasilien_teppich(k, n):
    # Eigene Gruselmusik für Brasilien (25.12.2026): Berimbau (Stahlsaite mit Kürbis: zwei Töne, die zum Schnarren hin aufgehen),
    # Caxixi-Rassel und eine ferne, langsame Surdo-Trommel über schiefem Bass. Eigener Rhythmus, kein fremdes Stück.
    rng = k.rng
    t = np.arange(n) / RATE
    bass = np.zeros((n, 2))
    for hz, a in ((55.0, 0.5), (110.0, 0.8), (116.5, 0.4), (164.8, 0.4), (220.0, 0.25)):
        for cent, pos in ((-8, -0.4), (8, 0.4)):
            f = _kreis_hz(hz * 2 ** (cent / 1200), n)
            bass += _pan(a * (np.sin(2 * np.pi * f * t + rng.uniform(0, 6.28)) + 0.3 * np.sin(4 * np.pi * f * t + rng.uniform(0, 6.28))), pos)
    bass *= 0.7 + 0.3 * np.tanh(_glatt(rng, n, 0.09, 1))
    bogen, rassel, surdo = np.zeros((n, 2)), np.zeros((n, 2)), np.zeros((n, 2))
    takte = max(1, round(n / RATE / 2.4))
    for q in range(takte):
        pause = q % 4 == 3  # jeder vierte Takt fast leer: da horcht man
        for ab, hz, a in ((0.0, 220.0, 1.0), (0.1875, 220.0, 0.55), (0.375, 246.9, 0.9), (0.625, 233.1, 0.7), (0.8125, 246.9, 0.5)):
            if pause and ab:
                continue
            m = int(1.5 * RATE)
            u = np.arange(m) / RATE
            y = np.zeros(m)
            ph = 2 * np.pi * np.cumsum(hz * (1 + 0.006 * np.exp(-u / 0.05))) / RATE
            auf = 0.5 + 0.5 * np.sin(2 * np.pi * (0.9 if a > 0.6 else 1.6) * u - 1.2)  # Kürbis am Bauch: auf und zu (Wah)
            for r in range(1, 13):
                y += (0.9 / r ** 0.7) * np.sin(r * ph * (1 + 0.0004 * r)) * np.exp(-u / (0.75 / (1 + 0.11 * r))) * (1 if r < 3 else 0.25 + 0.75 * auf)
            _lege_kreis(bogen, 0.3 * y * np.clip(u / 0.002, 0, 1) * np.clip((1.5 - u) / 0.1, 0, 1), int((q + ab) * n / takte) % n, 0.2, a * rng.uniform(0.85, 1.1))
        for ab, a in ((0.0, 0.8), (0.1875, 0.5), (0.25, 0.35), (0.375, 0.8), (0.625, 0.7), (0.875, 0.4)):
            if pause and ab < 0.8:
                continue
            m = int(0.1 * RATE)
            u = np.arange(m) / RATE
            _lege_kreis(rassel, 0.16 * np.diff(rng.standard_normal(m + 1)) * np.sin(np.pi * u / 0.1) ** 1.6, int((q + ab) * n / takte) % n, -0.5, a)
        for ab, a in ((0.5, 1.0), (0.9375, 0.5)):
            m = int(0.8 * RATE)
            u = np.arange(m) / RATE
            _lege_kreis(surdo, np.sin(2 * np.pi * np.cumsum(66 + 26 * np.exp(-u / 0.05)) / RATE) * np.exp(-u / 0.26) * np.clip(u / 0.002, 0, 1), int((q + ab) * n / takte) % n, 0.0, a)
    return 0.035 * bass + _hall_kreis(0.34 * bogen + 0.34 * rassel + 0.085 * surdo, 2.8, 0.45, hell=0.3, samen=98)


@_teppich("italien_teppich")
def _italien_teppich(k, n):
    # Eigene Gruselmusik für Italien (25.12.2026): Mandoline mit Zitter-Anschlag (Moll, sehr langsam), Tamburello mit Schellen im
    # taumelnden 6/8-Schritt und ein tiefes Akkordeon, das atmet. Eigene Töne und eigener Rhythmus, kein fremdes Stück.
    rng = k.rng
    t = np.arange(n) / RATE
    atem = np.zeros((n, 2))
    for hz, a in ((110.0, 0.7), (130.8, 0.5), (164.8, 0.5), (174.6, 0.22), (220.0, 0.3)):
        for cent, pos in ((-9, -0.4), (9, 0.4)):
            f = _kreis_hz(hz * 2 ** (cent / 1200), n)
            ph = 2 * np.pi * f * t + rng.uniform(0, 6.28)
            atem += _pan(a * sum(np.sin(r * ph) / r ** 1.3 for r in (1, 2, 3, 4, 5)), pos)
    fa = _kreis_hz(0.21, n)
    atem *= (0.55 + 0.45 * np.sin(2 * np.pi * fa * t))[:, None]
    mando, trommel, schelle = np.zeros((n, 2)), np.zeros((n, 2)), np.zeros((n, 2))
    takte = max(1, round(n / RATE / 2.6))
    weise = ((0.0, 440.0, 1.0, 0.5), (0.5, 415.3, 0.8, 0.16), (0.6667, 440.0, 0.8, 0.3), (0.0, 523.3, 1.0, 0.5), (0.5, 493.9, 0.8, 0.16),
             (0.6667, 415.3, 0.9, 0.3), (0.0, 349.2, 1.0, 0.45), (0.5, 329.6, 0.9, 0.45), (0.0, 329.6, 0.7, 0.2))
    gruppen = (weise[0:3], weise[3:6], weise[6:8], weise[8:9])  # jeder vierte Takt fast leer: da horcht man
    for q in range(takte):
        for ab, hz, a, lang in gruppen[q % 4]:
            schlaege = max(2, int(lang * 2.6 * 11))  # Tremolo: schneller Anschlag auf und ab
            for s in range(schlaege):
                m = int(0.42 * RATE)
                u = np.arange(m) / RATE
                y = np.zeros(m)
                for r in range(1, 10):
                    for schief in (0.9985, 1.0015):  # Doppelsaite, leicht verstimmt
                        y += np.sin(2 * np.pi * hz * schief * r * u) / r ** 0.95 * np.exp(-u / (0.2 / (1 + 0.22 * r)))
                huelle = 0.45 + 0.55 * np.sin(np.pi * (s + 0.5) / schlaege)
                start = int((q + ab) * n / takte + s * RATE / 11.0 + rng.uniform(0, 0.006) * RATE)
                _lege_kreis(mando, 0.2 * y * np.clip(u / 0.0015, 0, 1) * np.clip((0.42 - u) / 0.05, 0, 1), start % n, 0.25, a * huelle * (1.0 if s % 2 == 0 else 0.7))
        for i, a in enumerate((1.0, 0.0, 0.35, 0.7, 0.0, 0.45)):
            if q % 4 == 3 and i:
                continue
            if a:
                m = int(0.45 * RATE)
                u = np.arange(m) / RATE
                fell = np.sin(2 * np.pi * np.cumsum(118 + 50 * np.exp(-u / 0.03)) / RATE) * np.exp(-u / 0.12) * np.clip(u / 0.0015, 0, 1)
                _lege_kreis(trommel, fell, int((q + i / 6) * n / takte) % n, -0.15, a)
            m = int(0.22 * RATE)
            u = np.arange(m) / RATE
            blech = sum(np.sin(2 * np.pi * hz * u + rng.uniform(0, 6.28)) for hz in (3150.0, 4230.0, 5480.0, 6710.0)) * np.exp(-u / 0.06) * np.clip(u / 0.002, 0, 1)
            _lege_kreis(schelle, 0.22 * blech, int((q + i / 6) * n / takte) % n, -0.45, 0.35 + 0.4 * a)
    return 0.03 * atem + _hall_kreis(0.3 * mando + 0.13 * trommel + 0.1 * schelle, 2.6, 0.42, hell=0.35, samen=99)


@_teppich("china_teppich")
def _china_teppich(k, n):
    # Eigene Gruselmusik für China (25.12.2026): Guzheng (gezupfte Wölbbrettzither, fünf Töne, nachgezogene Saiten), eine ferne
    # Erhu (gestrichen, gleitend), Holzblock und große Trommel über leisem Regenrauschen. Eigene Töne, kein fremdes Stück.
    rng = k.rng
    t = np.arange(n) / RATE
    bass = np.zeros((n, 2))
    for hz, a in ((73.4, 0.35), (146.8, 0.8), (155.6, 0.3), (220.0, 0.4), (293.7, 0.2)):
        for cent, pos in ((-7, -0.45), (7, 0.45)):
            f = _kreis_hz(hz * 2 ** (cent / 1200), n)
            bass += _pan(a * np.sin(2 * np.pi * f * t + rng.uniform(0, 6.28)), pos)
    zither, geige, holz, trommel = (np.zeros((n, 2)) for _ in range(4))
    takte = max(1, round(n / RATE / 3.0))
    d4, f4, g4, a4, c5, d5 = 293.7, 349.2, 392.0, 440.0, 523.3, 587.3
    zupf = (((0.0, d5, 1.0, 0), (0.25, c5, 0.7, 0), (0.375, a4, 0.8, -1), (0.75, g4, 0.7, 0)),
            ((0.0, f4, 0.9, 1), (0.375, d4, 0.9, 0), (0.5, d4 / 2, 0.8, 0)),
            ((0.0, a4, 1.0, 0), (0.125, c5, 0.6, 0), (0.25, d5, 0.8, 1), (0.625, a4, 0.7, -1)),
            ((0.0, d4, 0.9, 0),))  # jeder vierte Takt fast leer: da horcht man
    for q in range(takte):
        for ab, hz, a, zug in zupf[q % 4]:
            m = int(2.2 * RATE)
            u = np.arange(m) / RATE
            biegung = hz * (1 + 0.059 * zug * np.clip((u - 0.16) / 0.14, 0, 1) + 0.006 * np.sin(2 * np.pi * 5.2 * u) * np.clip((u - 0.3) / 0.3, 0, 1))
            ph = 2 * np.pi * np.cumsum(biegung) / RATE
            y = np.zeros(m)
            for r in range(1, 13):
                y += np.sin(r * ph * (1 + 0.0003 * r)) * abs(np.sin(np.pi * r * 0.13)) / r ** 0.6 * np.exp(-u / (0.8 / (1 + 0.2 * r)))
            _lege_kreis(zither, 0.42 * y * np.clip(u / 0.0015, 0, 1) * np.clip((2.2 - u) / 0.2, 0, 1), int((q + ab) * n / takte) % n, 0.3 * np.sin(q + 5 * ab), a)
        if q % 2 == 1:
            m = int(2.7 * RATE)
            u = np.arange(m) / RATE
            von, nach = ((a4, g4), (f4, f4 * 0.944))[(q // 2) % 2]
            hz = von + (nach - von) * np.clip((u - 0.9) / 0.9, 0, 1)
            ph = 2 * np.pi * np.cumsum(hz * (1 + 0.009 * np.sin(2 * np.pi * 5.6 * u))) / RATE
            y = sum(np.sin(r * ph) * (1.0 if r in (1, 3) else 0.55) / r ** 0.9 for r in range(1, 9))
            _lege_kreis(geige, 0.18 * y * np.sin(np.pi * u / 2.7) ** 1.2, int((q + 0.05) * n / takte) % n, -0.35, 1.0)
        for ab, a in ((0.0, 0.8), (0.1875, 0.5), (0.3125, 0.4), (0.75, 0.7)):
            if q % 4 == 3 and ab:
                continue
            m = int(0.12 * RATE)
            u = np.arange(m) / RATE
            _lege_kreis(holz, (np.sin(2 * np.pi * 890 * u) + 0.6 * np.sin(2 * np.pi * 1420 * u)) * np.exp(-u / 0.022) * np.clip(u / 0.001, 0, 1), int((q + ab) * n / takte) % n, 0.5, a)
        m = int(1.0 * RATE)
        u = np.arange(m) / RATE
        _lege_kreis(trommel, np.sin(2 * np.pi * np.cumsum(82 + 40 * np.exp(-u / 0.04)) / RATE) * np.exp(-u / 0.24) * np.clip(u / 0.002, 0, 1), int((q + 0.5) * n / takte) % n, 0.0, 1.0)
    return 0.053 * bass + _hall_kreis(0.4 * zither + 0.35 * geige + 0.14 * holz + 0.14 * trommel, 3.0, 0.45, hell=0.3, samen=100)


@_teppich("frankreich_teppich")
def _frankreich_teppich(k, n):
    # Eigene Gruselmusik für Frankreich (25.12.2026): langsamer Walzer in Moll. Drehleier als Dauerton, verstimmte Spieluhr
    # mit der Weise, gezupfter Bass auf die Eins, zwei leise Akkordeon-Atemzüge. Eigene Töne, kein fremdes Stück.
    rng = k.rng
    t = np.arange(n) / RATE
    leier = np.zeros((n, 2))
    for hz, a in ((73.4, 0.8), (110.0, 0.6), (146.8, 0.45), (220.0, 0.16)):
        for cent, pos in ((-8, -0.35), (8, 0.35)):
            f = _kreis_hz(hz * 2 ** (cent / 1200), n)
            ph = 2 * np.pi * f * t + rng.uniform(0, 6.28)
            leier += _pan(a * sum(np.sin(r * ph) / r ** 1.15 for r in (1, 2, 3, 4, 5, 6)), pos)
    leier *= (0.7 + 0.3 * np.sin(2 * np.pi * _kreis_hz(0.35, n) * t))[:, None]
    uhr, bass, akk = np.zeros((n, 2)), np.zeros((n, 2)), np.zeros((n, 2))
    takte = max(1, round(n / RATE / 1.95))
    weise = (((0, 880.0), (2, 932.3)), ((0, 880.0), (1, 698.5), (2, 587.3)), ((0, 659.3), (2, 698.5)), ((0, 554.4),),
             ((0, 587.3), (1, 698.5), (2, 880.0)), ((0, 1174.7), (2, 1108.7)), ((0, 932.3), (1, 880.0), (2, 659.3)), ((0, 587.3),))
    grund = (73.4, 73.4, 110.0, 110.0, 73.4, 98.0, 110.0, 73.4)
    klang = ((293.7, 349.2, 440.0), (293.7, 349.2, 440.0), (277.2, 329.6, 440.0), (277.2, 329.6, 392.0),
             (293.7, 349.2, 440.0), (293.7, 392.0, 466.2), (277.2, 329.6, 392.0), (293.7, 349.2, 440.0))
    for q in range(takte):
        ab = q * n / takte
        for s, hz in weise[q % 8]:
            m = int(1.9 * RATE)
            u = np.arange(m) / RATE
            y = sum(np.sin(2 * np.pi * hz * v * u) * a * np.exp(-u / d) for v, a, d in ((1.0, 1.0, 0.55), (1.004, 0.5, 0.5), (2.76, 0.28, 0.16), (5.4, 0.12, 0.06)))
            _lege_kreis(uhr, y * np.clip(u / 0.001, 0, 1) * np.clip((1.9 - u) / 0.2, 0, 1), int(ab + (s / 3 + rng.uniform(0, 0.012)) * n / takte) % n, 0.25, 0.9 if s == 0 else 0.65)
        m = int(1.2 * RATE)
        u = np.arange(m) / RATE
        y = sum(np.sin(2 * np.pi * grund[q % 8] * r * u) / r ** 1.2 * np.exp(-u * r / 0.7) for r in range(1, 8))
        _lege_kreis(bass, y * np.clip(u / 0.004, 0, 1) * np.clip((1.2 - u) / 0.15, 0, 1), int(ab) % n, -0.1, 1.0)
        for s in (1, 2):
            m = int(0.42 * RATE)
            u = np.arange(m) / RATE
            y = sum(np.sin(2 * np.pi * hz * c * r * u) / r ** 1.3 for hz in klang[q % 8] for c in (0.996, 1.004) for r in (1, 2, 3, 4))
            _lege_kreis(akk, y * np.sin(np.pi * np.clip(u / 0.42, 0, 1)) ** 0.7, int(ab + s / 3 * n / takte) % n, -0.4, 0.5)
    return 0.026 * leier + _hall_kreis(0.2 * uhr + 0.16 * bass + 0.03 * akk, 2.8, 0.42, hell=0.4, samen=103)


@_teppich("aegypten_teppich")
def _aegypten_teppich(k, n):
    # Eigene Gruselmusik für Ägypten (25.12.2026): tiefer Rohrflöten-Atem (Ney), gezupfte Oud im Hidschas-Klang und eine langsame
    # Darbuka (Dum, Tek) mit Schellen. Eigene Töne und eigener Rhythmus, kein fremdes Stück.
    rng = k.rng
    t = np.arange(n) / RATE
    ney, oud, trommel, schelle = np.zeros((n, 2)), np.zeros((n, 2)), np.zeros((n, 2)), np.zeros((n, 2))
    grund = np.zeros((n, 2))
    for hz, a in ((73.4, 0.9), (110.0, 0.55), (146.8, 0.3)):
        for cent, pos in ((-7, -0.4), (7, 0.4)):
            f = _kreis_hz(hz * 2 ** (cent / 1200), n)
            ph = 2 * np.pi * f * t + rng.uniform(0, 6.28)
            grund += _pan(a * sum(np.sin(r * ph) / r ** 1.7 for r in (1, 2, 3, 4)), pos)
    grund *= (0.7 + 0.3 * np.sin(2 * np.pi * _kreis_hz(0.14, n) * t))[:, None]
    takte = max(1, round(n / RATE / 3.2))
    # Hidschas auf D: D Es Fis G A B C
    weise = (((0.0, 146.8), (0.25, 155.6), (0.375, 185.0), (0.5, 196.0), (0.75, 185.0)), ((0.0, 155.6), (0.25, 146.8), (0.625, 220.0), (0.75, 233.1)),
             ((0.0, 220.0), (0.125, 196.0), (0.25, 185.0), (0.5, 155.6), (0.75, 146.8)), ((0.0, 146.8), (0.5, 110.0)))
    lang = ((0, 293.7, 311.1), (2, 440.0, 392.0))
    for q in range(takte):
        ab = q * n / takte
        for s, hz in weise[q % 4]:
            for doppel in (0.0, 0.105) if s in (0.25, 0.75) else (0.0,):
                m = int(1.5 * RATE)
                u = np.arange(m) / RATE
                y = np.zeros(m)
                for r in range(1, 12):
                    for v in (0.9988, 1.0012):
                        y += np.sin(2 * np.pi * hz * v * r * u) * np.sin(np.pi * r * 0.17) / r ** 0.8 * np.exp(-u / (0.55 / (1 + 0.28 * r)))
                _lege_kreis(oud, y * np.clip(u / 0.002, 0, 1) * np.clip((1.5 - u) / 0.2, 0, 1), int(ab + (s + rng.uniform(0, 0.003)) * n / takte + doppel * RATE) % n, 0.2, 0.55 if doppel else 1.0)
        for g, a, b in lang:
            if q % 4 == g:
                m = int(2.9 * RATE)
                u = np.arange(m) / RATE
                gleit = a + (b - a) * np.clip((u - 1.1) / 0.5, 0, 1) ** 2 * (3 - 2 * np.clip((u - 1.1) / 0.5, 0, 1))
                ph = 2 * np.pi * np.cumsum(gleit * (1 + 0.006 * np.sin(2 * np.pi * 5 * u) * np.clip(u - 0.6, 0, 1))) / RATE
                luft = rng.standard_normal(m)
                luft = np.convolve(luft, np.ones(9) / 9, "same") - np.convolve(luft, np.ones(60) / 60, "same")
                y = (np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.16 * np.sin(3 * ph) + 0.8 * luft) * np.sin(np.pi * np.clip(u / 2.9, 0, 1)) ** 0.6
                _lege_kreis(ney, y, int(ab + 0.12 * n / takte) % n, -0.3, 1.0)
        for s, art, a in ((0.0, 0, 1.0), (0.125, 1, 0.5), (0.375, 1, 0.7), (0.5, 0, 0.85), (0.75, 1, 0.75), (0.875, 1, 0.35)):
            m = int(0.4 * RATE)
            u = np.arange(m) / RATE
            if art == 0:
                y = np.sin(2 * np.pi * np.cumsum(86 + 60 * np.exp(-u / 0.025)) / RATE) * np.exp(-u / 0.13)
            else:
                y = 0.6 * (np.sin(2 * np.pi * 410 * u) + 0.6 * np.sin(2 * np.pi * 655 * u)) * np.exp(-u / 0.035) + 0.3 * rng.standard_normal(m) * np.exp(-u / 0.018)
            _lege_kreis(trommel, y * np.clip(u / 0.001, 0, 1), int(ab + s * n / takte) % n, 0.1 if art else -0.1, a)
            if art:
                blech = sum(np.sin(2 * np.pi * hz * u + rng.uniform(0, 6.28)) for hz in (4120.0, 5370.0, 7010.0)) * np.exp(-u / 0.05)
                _lege_kreis(schelle, 0.2 * blech * np.clip(u / 0.002, 0, 1), int(ab + s * n / takte) % n, 0.45, a)
    return 0.035 * grund + _hall_kreis(0.16 * oud + 0.1 * ney + 0.24 * trommel + 0.07 * schelle, 2.6, 0.4, hell=0.38, samen=107)


@_teppich("polen_teppich")
def _polen_teppich(k, n):
    # Eigene Gruselmusik für Polen (25.12.2026): Dorfgeige mit leerer Saite im lydischen Klang (D mit Gis) und Mazurka-Betonung auf
    # der Zwei, gestrichener Dorfbass, Rahmentrommel, darüber ein hoher flirrender Hitze-Ton. Eigene Töne, kein fremdes Stück.
    rng = k.rng
    t = np.arange(n) / RATE
    hitze = np.zeros((n, 2))
    for hz, a in ((1174.7, 0.5), (1244.5, 0.4), (2349.3, 0.16)):
        for cent, pos in ((-9, -0.6), (9, 0.6)):
            hitze += _pan(a * np.sin(2 * np.pi * _kreis_hz(hz * 2 ** (cent / 1200), n) * t + rng.uniform(0, 6.28)), pos)
    hitze *= (0.55 + 0.45 * np.sin(2 * np.pi * _kreis_hz(0.21, n) * t))[:, None] * (0.75 + 0.25 * np.sin(2 * np.pi * _kreis_hz(11.0, n) * t))[:, None]
    grund = np.zeros((n, 2))
    for hz, a in ((73.4, 0.9), (110.0, 0.5)):
        for cent, pos in ((-6, -0.3), (6, 0.3)):
            ph = 2 * np.pi * _kreis_hz(hz * 2 ** (cent / 1200), n) * t + rng.uniform(0, 6.28)
            grund += _pan(a * sum(np.sin(r * ph) / r ** 1.6 for r in (1, 2, 3, 4)), pos)
    geige, bass, trommel = np.zeros((n, 2)), np.zeros((n, 2)), np.zeros((n, 2))

    def strich(hz, lang, hell):
        m = int(lang * RATE)
        u = np.arange(m) / RATE
        zittern = 1 + 0.006 * np.clip(u / 0.25, 0, 1) * np.sin(2 * np.pi * 5.6 * u + rng.uniform(0, 6.28))
        ph = 2 * np.pi * np.cumsum(hz * zittern) / RATE
        y = sum(np.sin(r * ph) * w / r ** hell for r, w in zip(range(1, 11), (1, 0.9, 1.1, 0.7, 0.8, 0.45, 0.35, 0.3, 0.2, 0.15)) if r * hz < 9000)
        kratz = np.convolve(rng.standard_normal(m), np.ones(5) / 5, "same") * 0.12 * np.exp(-u / 0.05)
        return (y + kratz) * np.clip(u / 0.035, 0, 1) * np.clip((lang - u) / 0.09, 0, 1)

    takte = max(1, round(n / RATE / 2.1))
    weise = (((0, 440.0, 0.4), (0.33, 415.3, 0.25), (1, 440.0, 1.1)), ((0, 370.0, 0.4), (0.33, 329.6, 0.25), (1, 293.7, 1.3)),
             ((0, 415.3, 0.6), (1, 493.9, 0.7), (2, 440.0, 0.6)), ((0, 370.0, 0.5), (1, 415.3, 1.4)),
             ((0, 587.3, 0.4), (0.33, 554.4, 0.25), (1, 493.9, 1.1)), ((0, 440.0, 0.6), (1, 415.3, 1.3)),
             ((0, 349.2, 0.5), (1, 370.0, 0.6), (2, 329.6, 0.6)), ((0, 293.7, 1.8),))
    schlag = 0.7
    for q in range(takte):
        ab = q * n / takte
        for s, hz, lang in weise[q % 8]:
            wo = int(ab + (s / 3 + rng.uniform(0, 0.01)) * n / takte) % n
            _lege_kreis(geige, strich(hz * 2 ** (rng.uniform(-9, 9) / 1200), lang + 0.12, 1.25), wo, 0.25, 0.95 if s == 1 else 0.7)
            if s == 1:
                _lege_kreis(geige, strich(293.7, lang + 0.12, 1.35), wo, 0.15, 0.35)
        for s, hz in ((0, 73.4 if q % 4 < 3 else 103.8), (1, 110.0), (2, 110.0)):
            _lege_kreis(bass, strich(hz, 0.42 if s else 0.62, 1.5), int(ab + s / 3 * n / takte) % n, -0.25, 0.9 if s == 1 else 0.6)
        for s, a in ((0, 0.5), (1, 1.0)) + (((2.5, 0.4),) if q % 2 else ()):
            m = int(schlag * RATE)
            u = np.arange(m) / RATE
            y = np.sin(2 * np.pi * (88 * u + 26 * 0.05 * (1 - np.exp(-u / 0.05)))) * np.exp(-u / 0.17) + 0.16 * rng.standard_normal(m) * np.exp(-u / 0.02)
            _lege_kreis(trommel, y * np.clip(u / 0.002, 0, 1) * np.clip((schlag - u) / 0.1, 0, 1), int(ab + s / 3 * n / takte) % n, 0.1, a)
    return 0.016 * hitze + 0.03 * grund + _hall_kreis(0.05 * geige + 0.055 * bass + 0.24 * trommel, 2.0, 0.34, hell=0.45, samen=107)


@_teppich("ungarn_teppich")
def _ungarn_teppich(k, n):
    # Eigene Gruselmusik für Ungarn (25.12.2026): Hackbrett (Cimbalom) in der ungarischen Moll-Leiter (A mit Dis und Gis). Wie beim Csárdás
    # beginnt es langsam und wird immer schneller – so wie das Huhn. Dazu gestrichener Bass und ein einsames Holzblasinstrument. Eigene Töne.
    rng = k.rng
    t = np.arange(n) / RATE
    grund = np.zeros((n, 2))
    for hz, a in ((55.0, 0.9), (82.4, 0.55), (110.0, 0.3)):
        for cent, pos in ((-6, -0.35), (6, 0.35)):
            ph = 2 * np.pi * _kreis_hz(hz * 2 ** (cent / 1200), n) * t + rng.uniform(0, 6.28)
            grund += _pan(a * sum(np.sin(r * ph) / r ** 1.7 for r in (1, 2, 3, 4)), pos)
    hack, bass, rohr = np.zeros((n, 2)), np.zeros((n, 2)), np.zeros((n, 2))

    def saite(hz, a):
        m = int(1.1 * RATE)
        u = np.arange(m) / RATE
        y = np.zeros(m)
        for cent in (-5, 1, 6):
            for r in range(1, 10):
                f = hz * 2 ** (cent / 1200) * r * (1 + 0.00035 * r * r)
                if f < 10000:
                    y += np.sin(2 * np.pi * f * u + rng.uniform(0, 0.6)) / r ** 0.95 * np.exp(-u * (2.6 + 1.5 * r))
        y += 0.5 * rng.standard_normal(m) * np.exp(-u / 0.004)
        return a * y * np.clip(u / 0.0015, 0, 1) * np.clip((1.1 - u) / 0.1, 0, 1)

    leiter = (220.0, 246.9, 261.6, 311.1, 329.6, 349.2, 415.3, 440.0, 493.9, 523.3, 622.3, 659.3)
    weise = (7, 4, 3, 4, 2, 4, 3, 4, 7, 6, 5, 4, 3, 2, 1, 2, 7, 9, 10, 9, 8, 7, 6, 7, 5, 4, 3, 1, 2, 1, 0, 0)
    bogen = max(1, round(n / RATE / 24.0))  # ein Bogen = etwa 24 s: von langsam bis rasend
    noten = 104
    for b in range(bogen):
        for i in range(noten):
            x = i / noten
            wo = int((b + 1.75 * x - 0.75 * x * x) * n / bogen) % n
            hz = leiter[weise[i % 32]]
            a = (1.0 if i % 4 == 0 else 0.62) * (0.7 + 0.3 * x)
            _lege_kreis(hack, saite(hz, a), wo, 0.35 - 0.1 * (i % 3), 1.0)
            if i % 4 == 0:
                _lege_kreis(hack, saite(hz / 2, 0.6 * a), wo, -0.35, 1.0)
            if i % 2 == 0:
                m = int(0.3 * RATE)
                u = np.arange(m) / RATE
                f = (110.0, 82.4, 110.0, 77.8)[(i // 8) % 4] * (1 if i % 4 == 0 else 1.5)
                y = sum(np.sin(2 * np.pi * r * f * u) / r ** 1.3 for r in range(1, 9)) * np.clip(u / 0.02, 0, 1) * np.exp(-u / 0.11)
                _lege_kreis(bass, y, wo, -0.15, 0.9 if i % 4 == 0 else 0.55)
        for x, hz, lang in ((0.04, 659.3, 2.6), (0.2, 622.3, 2.2), (0.36, 523.3, 1.8), (0.5, 622.3, 2.4), (0.72, 659.3, 1.4), (0.84, 830.6, 1.8)):
            m = int(lang * RATE)
            u = np.arange(m) / RATE
            ph = 2 * np.pi * np.cumsum(hz * (1 + 0.012 * np.clip(u / 0.6, 0, 1) * np.sin(2 * np.pi * 5.1 * u))) / RATE
            y = sum(np.sin(r * ph) * w for r, w in ((1, 1.0), (2, 0.35), (3, 0.5), (4, 0.15), (5, 0.2))) + 0.05 * rng.standard_normal(m)
            _lege_kreis(rohr, y * np.clip(u / 0.12, 0, 1) * np.clip((lang - u) / 0.5, 0, 1), int((b + x) * n / bogen) % n, 0.1, 0.5)
    return 0.03 * grund + _hall_kreis(0.075 * hack + 0.1 * bass + 0.045 * rohr, 2.2, 0.36, hell=0.5, samen=107)


@_teppich("deutschland_teppich")
def _deutschland_teppich(k, n):
    # Eigene Gruselmusik für Deutschland (25.12.2026): zwei Jagdhörner rufen sich in D-Moll zu, darunter ein Galopp (6/8) aus Trommel und
    # tiefen Streichern, der im Bogen leise beginnt, näher kommt und wieder verschwindet – die Wilde Jagd. Eigene Töne.
    rng = k.rng
    t = np.arange(n) / RATE
    grund, horn, galopp, streich = (np.zeros((n, 2)) for _ in range(4))
    for hz, a in ((36.7, 0.8), (73.4, 0.8), (110.0, 0.4), (146.8, 0.16)):
        for cent, pos in ((-7, -0.4), (7, 0.4)):
            ph = 2 * np.pi * _kreis_hz(hz * 2 ** (cent / 1200), n) * t + rng.uniform(0, 6.28)
            grund += _pan(a * sum(np.sin(r * ph) / r ** 1.6 for r in (1, 2, 3, 4, 5)), pos)

    def ruf(hz, lang, a):
        m = int(lang * RATE)
        u = np.arange(m) / RATE
        f = hz * (1 - 0.03 * np.exp(-u / 0.035)) * (1 + 0.004 * np.sin(2 * np.pi * 4.6 * u))
        ph = 2 * np.pi * np.cumsum(f) / RATE
        hell = np.clip(u / 0.12, 0, 1) * (0.7 + 0.3 * np.exp(-u / 0.4))
        y = sum(np.sin(r * ph) * np.exp(-0.42 * (r - 1) / (0.35 + hell)) for r in range(1, 11))
        return a * y * np.clip(u / 0.05, 0, 1) * np.clip((lang - u) / 0.22, 0, 1)

    def schlag(hz, a):
        m = int(0.34 * RATE)
        u = np.arange(m) / RATE
        return a * (np.sin(2 * np.pi * (hz * u + 9 * (1 - np.exp(-u / 0.03)) * 0.12)) * np.exp(-u / 0.09) + 0.22 * rng.standard_normal(m) * np.exp(-u / 0.012))

    def strich(hz, a):
        m = int(0.26 * RATE)
        u = np.arange(m) / RATE
        return a * sum(np.sin(2 * np.pi * r * hz * u + r) / r ** 1.1 for r in range(1, 12)) * np.clip(u / 0.015, 0, 1) * np.exp(-u / 0.09)

    bogen = max(1, round(n / RATE / 22.0))
    takte = max(1, round(n / bogen / RATE / 0.62))
    bass = (73.4, 73.4, 69.3, 73.4, 58.3, 58.3, 55.0, 69.3)
    for b in range(bogen):
        for i in range(takte):
            x = i / takte
            nah = 0.25 + 0.75 * np.sin(np.pi * min(1.0, x * 1.15 if x < 0.87 else 1.0 - (x - 0.87) * 3)) ** 2
            wo = (b + x) * n / bogen
            for z, a, hz in ((0.0, 1.0, 62.0), (0.36, 0.55, 84.0), (0.66, 0.75, 74.0)):
                _lege_kreis(galopp, schlag(hz, a * nah), int(wo + z * 0.62 * RATE) % n, 0.5 - x, 1.0)
                _lege_kreis(streich, strich(bass[(i // 2) % 8] * (2 if z == 0.36 else 1), a * nah), int(wo + z * 0.62 * RATE) % n, -0.25, 1.0)
        for x, noten, pos, a in ((0.03, ((220.0, 0.5), (293.7, 1.7)), -0.5, 0.6), (0.17, ((220.0, 0.4), (293.7, 0.4), (349.2, 1.9)), 0.5, 0.5),
                                 (0.38, ((293.7, 0.4), (349.2, 0.4), (440.0, 2.0)), -0.3, 0.9), (0.56, ((466.2, 0.5), (440.0, 0.5), (349.2, 0.5), (277.2, 1.9)), 0.3, 1.0),
                                 (0.8, ((220.0, 0.6), (207.7, 2.4)), 0.0, 0.5)):
            wo = (b + x) * n / bogen
            for hz, lang in noten:
                _lege_kreis(horn, ruf(hz, lang + 0.12, a), int(wo) % n, pos, 1.0)
                _lege_kreis(horn, ruf(hz * 0.749, lang + 0.12, 0.4 * a), int(wo + 0.02 * RATE) % n, -pos, 1.0)
                wo += lang * RATE
    return 0.03 * grund + _hall_kreis(0.05 * horn + 0.13 * galopp + 0.035 * streich, 2.8, 0.4, hell=0.45, samen=111)


@_teppich("rumaenien_teppich")
def _rumaenien_teppich(k, n):
    # Eigene Gruselmusik für Rumänien (25.12.2026): eine hauchige Panflöte klagt frei wie in einer Doina (E-Moll mit erhöhter Quarte),
    # darunter ein flirrendes Hackbrett-Tremolo, ein tiefer Bordun und dreimaliges dumpfes Pochen wie an einer Holztür. Eigene Töne.
    rng = k.rng
    t = np.arange(n) / RATE
    grund, nai, flirr, poch = (np.zeros((n, 2)) for _ in range(4))
    for hz, a in ((41.2, 0.9), (82.4, 0.75), (123.5, 0.35), (164.8, 0.12)):
        for cent, pos in ((-8, -0.45), (8, 0.45)):
            ph = 2 * np.pi * _kreis_hz(hz * 2 ** (cent / 1200), n) * t + rng.uniform(0, 6.28)
            grund += _pan(a * sum(np.sin(r * ph) / r ** 1.8 for r in (1, 2, 3, 4)), pos)

    def rohr(hz, lang, a, von=None):
        m = int((lang + 0.25) * RATE)
        u = np.arange(m) / RATE
        f = hz + ((von or hz * 0.97) - hz) * np.exp(-u / (0.09 if von else 0.03))
        f = f * (1 + 0.011 * np.clip((u - 0.35) / 0.6, 0, 1) * np.sin(2 * np.pi * 5.4 * u))
        ph = 2 * np.pi * np.cumsum(f) / RATE
        ton = np.sin(ph) + 0.1 * np.sin(2 * ph) + 0.2 * np.sin(3 * ph) + 0.05 * np.sin(5 * ph)
        luft = rng.standard_normal(m)
        luft = np.convolve(luft, np.ones(9) / 9, "same") * np.sin(ph * 0.5 + 0.3)
        huelle = np.clip(u / 0.07, 0, 1) * np.clip((lang + 0.25 - u) / 0.3, 0, 1)
        return a * (ton * (0.8 + 0.2 * np.exp(-u / 0.5)) + luft * (0.5 + 1.6 * np.exp(-u / 0.05))) * huelle

    def saite(hz, a):
        m = int(0.6 * RATE)
        u = np.arange(m) / RATE
        return a * sum(np.sin(2 * np.pi * hz * r * (1 + 0.0004 * r * r) * u + r) / r ** 1.1 * np.exp(-u * (5 + 2 * r)) for r in range(1, 8)) * np.clip(u / 0.002, 0, 1)

    bogen = max(1, round(n / RATE / 23.0))
    weise = ((0.02, ((659.3, 1.9, None), (740.0, 0.22, None), (659.3, 0.22, None), (622.3, 1.7, None))),
             (0.23, ((493.9, 0.4, None), (587.3, 0.3, None), (659.3, 0.3, None), (932.3, 1.5, 659.3), (784.0, 0.3, None), (740.0, 1.3, None))),
             (0.46, ((784.0, 0.25, None), (740.0, 0.25, None), (659.3, 0.25, None), (622.3, 0.25, None), (493.9, 2.3, None))),
             (0.66, ((493.9, 0.5, None), (987.8, 1.7, 493.9), (932.3, 0.35, None), (784.0, 0.35, None), (740.0, 0.35, None), (659.3, 2.2, None))))
    for b in range(bogen):
        for x, noten in weise:
            wo = (b + x) * n / bogen
            for hz, lang, von in noten:
                _lege_kreis(nai, rohr(hz, lang, 1.0, von), int(wo) % n, 0.18, 1.0)
                if lang > 1.2:
                    _lege_kreis(nai, rohr(hz / 2, lang, 0.35, None), int(wo + 0.3 * RATE) % n, -0.4, 1.0)
                wo += lang * RATE
        zahl = int(n / bogen / RATE / 0.105)
        akkord = ((164.8, 246.9, 329.6), (164.8, 233.1, 329.6), (130.8, 196.0, 329.6), (123.5, 185.0, 311.1))
        for i in range(zahl):
            x = i / zahl
            laut = 0.25 + 0.75 * np.sin(np.pi * ((x * 4) % 1.0)) ** 2
            _lege_kreis(flirr, saite(akkord[int(x * 4) % 4][i % 3] * (2 if i % 2 else 1), laut), int((b + x) * n / bogen) % n, 0.55 * (-1) ** i, 1.0)
        for x in (0.2, 0.63, 0.95):
            for i in range(3):
                m = int(0.4 * RATE)
                u = np.arange(m) / RATE
                y = np.sin(2 * np.pi * (58 * u + 1.1 * (1 - np.exp(-u / 0.02)))) * np.exp(-u / 0.1) + 0.2 * rng.standard_normal(m) * np.exp(-u / 0.008)
                _lege_kreis(poch, y, int(((b + x) * n / bogen) + i * 0.36 * RATE) % n, 0.0, 1.0)
    return 0.032 * grund + _hall_kreis(0.06 * nai + 0.028 * flirr + 0.13 * poch, 3.0, 0.42, hell=0.5, samen=113)


@_teppich("albanien_teppich")
def _albanien_teppich(k, n):
    # Eigene Gruselmusik für Albanien (25.12.2026): eine Çifteli (zwei Saiten: Bordun und Melodie) im 7/8-Takt wie ein Nachtritt,
    # darüber eine näselnde Lahuta (Streichlaute mit einer Saite), weit weg eine Rahmentrommel, darunter ein tiefer Dauerton. Eigene Töne.
    rng = k.rng
    t = np.arange(n) / RATE
    grund, zupf, streich, trommel = (np.zeros((n, 2)) for _ in range(4))
    for hz, a in ((41.2, 0.9), (61.7, 0.5), (82.4, 0.8), (164.8, 0.14)):
        for cent, pos in ((-7, -0.5), (7, 0.5)):
            ph = 2 * np.pi * _kreis_hz(hz * 2 ** (cent / 1200), n) * t + rng.uniform(0, 6.28)
            grund += _pan(a * sum(np.sin(r * ph) / r ** 1.7 for r in (1, 2, 3, 4)), pos)

    def saite(hz, a, d=0.45):
        m = int(d * RATE)
        u = np.arange(m) / RATE
        return a * sum(np.sin(2 * np.pi * hz * r * (1 + 0.0002 * r * r) * u + 0.7 * r) / r ** 0.9 * np.exp(-u * (6 + 2.4 * r)) for r in range(1, 10)) * np.clip(u / 0.0015, 0, 1)

    def bogenton(hz, lang, a, von):
        m = int((lang + 0.2) * RATE)
        u = np.arange(m) / RATE
        f = hz + (von - hz) * np.exp(-u / 0.07)
        f = f * (1 + 0.014 * np.clip((u - 0.15) / 0.4, 0, 1) * np.sin(2 * np.pi * 6.1 * u))
        ph = 2 * np.pi * np.cumsum(f) / RATE
        y = sum(np.sin(r * ph) * g for r, g in ((1, 0.5), (2, 0.9), (3, 1.0), (4, 0.7), (5, 0.45), (6, 0.2), (7, 0.12)))
        return a * y * np.clip(u / 0.06, 0, 1) * np.clip((lang + 0.2 - u) / 0.24, 0, 1) * (0.86 + 0.14 * np.sin(2 * np.pi * 6.1 * u + 1))

    def fell(hz, a):
        m = int(0.4 * RATE)
        u = np.arange(m) / RATE
        return a * (np.sin(2 * np.pi * (hz * u + 1.0 * (1 - np.exp(-u / 0.025)))) * np.exp(-u / 0.11) + 0.16 * rng.standard_normal(m) * np.exp(-u / 0.01))

    achtel = 0.176
    takte = max(4, round(n / RATE / (7 * achtel)))
    laeufe = ((329.6, 349.2, 392.0, 349.2, 329.6, 329.6, 293.7), (329.6, 392.0, 440.0, 392.0, 349.2, 329.6, 349.2),
              (440.0, 392.0, 349.2, 392.0, 349.2, 329.6, 329.6), (293.7, 329.6, 349.2, 329.6, 329.6, 246.9, 329.6))
    for i in range(takte):
        laut = 0.35 + 0.65 * np.sin(np.pi * ((i / 8.0) % 1.0)) ** 2
        for j, hz in enumerate(laeufe[(i + i // 4) % 4]):
            wo = int((i + j / 7.0) * n / takte) % n
            stark = 1.0 if j in (0, 3, 5) else 0.55
            _lege_kreis(zupf, saite(hz, laut * stark), wo, 0.3, 1.0)
            _lege_kreis(zupf, saite(164.8, 0.7 * laut * stark), (wo + 260) % n, -0.3, 1.0)
        for j, a, hz in ((0, 1.0, 66.0), (3, 0.5, 92.0), (5, 0.65, 84.0)):
            _lege_kreis(trommel, fell(hz, a * laut), int((i + j / 7.0) * n / takte) % n, 0.0, 1.0)
    bogen = max(1, round(n / RATE / 21.0))
    for b in range(bogen):
        for x, noten in ((0.04, ((329.6, 1.5), (349.2, 0.3), (329.6, 1.6))), (0.28, ((392.0, 0.5), (440.0, 1.6), (415.3, 0.3), (349.2, 1.4))),
                         (0.54, ((493.9, 1.9), (440.0, 0.35), (392.0, 0.35), (349.2, 1.5))), (0.8, ((349.2, 0.6), (329.6, 2.2)))):
            wo, vor = (b + x) * n / bogen, 293.7
            for hz, lang in noten:
                _lege_kreis(streich, bogenton(hz, lang, 1.0, vor), int(wo) % n, -0.15, 1.0)
                wo, vor = wo + lang * RATE, hz
    return 0.03 * grund + _hall_kreis(0.05 * zupf + 0.04 * streich + 0.13 * trommel, 2.6, 0.38, hell=0.5, samen=117)


@_teppich("galicien_teppich")
def _galicien_teppich(k, n):
    # Eigene Gruselmusik für Galicien (25.12.2026): Gaita (Sackpfeife) mit durchgehendem Bordun und einer langsamen, klagenden
    # Melodie im 6/8-Takt, dazu ganz leise Schellen einer Pandeireta und eine tiefe Trommel wie Schritte. Eigene Töne, eigene Melodie.
    rng = k.rng
    t = np.arange(n) / RATE
    grund, pfeife, schelle, trommel = (np.zeros((n, 2)) for _ in range(4))
    for hz, a in ((43.65, 0.9), (65.4, 0.45)):
        for cent, pos in ((-6, -0.6), (6, 0.6)):
            ph = 2 * np.pi * _kreis_hz(hz * 2 ** (cent / 1200), n) * t + rng.uniform(0, 6.28)
            grund += _pan(a * sum(np.sin(r * ph) / r ** 1.8 for r in (1, 2, 3)), pos)
    for hz, a, pos in ((130.8, 0.5, -0.35), (131.3, 0.4, 0.35), (65.4, 0.5, 0.0)):
        ph = 2 * np.pi * _kreis_hz(hz, n) * t
        welle = 1 + 0.12 * np.sin(2 * np.pi * _kreis_hz(0.23, n) * t + pos)
        grund += _pan(0.42 * a * welle * sum(np.sin(r * ph + 0.5 * r) / r ** 0.85 for r in range(1, 9)), pos)

    def rohr(hz, lang, a, von):
        m = int((lang + 0.12) * RATE)
        u = np.arange(m) / RATE
        f = hz + (von - hz) * np.exp(-u / 0.018)
        f = f * (1 + 0.007 * np.clip((u - 0.3) / 0.5, 0, 1) * np.sin(2 * np.pi * 4.6 * u))
        ph = 2 * np.pi * np.cumsum(f) / RATE
        y = sum(np.sin(r * ph + 0.3 * r) * g for r, g in ((1, 0.55), (2, 0.8), (3, 1.0), (4, 0.75), (5, 0.6), (6, 0.35), (7, 0.22), (8, 0.12)))
        return a * y * np.clip(u / 0.02, 0, 1) * np.clip((lang + 0.12 - u) / 0.14, 0, 1)

    def fell(hz, a):
        m = int(0.5 * RATE)
        u = np.arange(m) / RATE
        return a * np.sin(2 * np.pi * (hz * u + 1.1 * (1 - np.exp(-u / 0.03)))) * np.exp(-u / 0.14)

    def blech(a):
        m = int(0.22 * RATE)
        u = np.arange(m) / RATE
        return a * sum(np.sin(2 * np.pi * hz * u + i) for i, hz in enumerate((5230, 6110, 7340, 8020))) * np.exp(-u / 0.045) * np.clip(u / 0.003, 0, 1)

    phrasen = (((523.3, 3), (554.4, 1), (523.3, 2), (415.3, 6)), ((415.3, 2), (466.2, 1), (523.3, 3), (622.3, 4), (554.4, 2)),
               ((622.3, 3), (554.4, 1), (523.3, 2), (466.2, 2), (415.3, 1), (392.0, 3)), ((392.0, 2), (415.3, 1), (466.2, 3), (523.3, 6)))
    achtel = 0.36
    runden = max(1, round(n / RATE / (48 * achtel)))
    schritt = n / (runden * 48)
    for runde in range(runden):
        for p, noten in enumerate(phrasen):
            i, vor = 0, 392.0
            for hz, lang in noten:
                wo = int((runde * 48 + p * 12 + i) * schritt)
                dauer = lang * schritt / RATE
                if i:                                                    # kurzer Vorschlag wie bei der Sackpfeife
                    _lege_kreis(pfeife, rohr(hz * 1.122, 0.03, 0.6, hz * 1.122), (wo - int(0.05 * RATE)) % n, 0.12, 1.0)
                _lege_kreis(pfeife, rohr(hz, dauer * 0.94, 1.0 if p != 2 else 1.12, vor), wo % n, 0.12, 1.0)
                i, vor = i + lang, hz
        for s in range(48):
            wo = int((runde * 48 + s) * schritt) % n
            if s % 3 == 0:
                _lege_kreis(trommel, fell(58.0 if s % 6 == 0 else 74.0, 1.0 if s % 6 == 0 else 0.5), wo, -0.1, 1.0)
            if s % 6 in (2, 5):
                _lege_kreis(schelle, blech(0.5 if s % 6 == 2 else 0.8), wo, 0.5, 1.0)
    return 0.035 * grund + _hall_kreis(0.028 * pfeife + 0.012 * schelle + 0.13 * trommel, 3.0, 0.42, hell=0.45, samen=131)


@_teppich("tuerkei_teppich")
def _tuerkei_teppich(k, n):
    # Eigene Gruselmusik für die türkische Schwarzmeerküste (25.12.2026): Kemençe, zwei Saiten zugleich in Quarten gestrichen,
    # langsame Klage im 7/8-Takt (2+2+3) mit schnellen Trillern, dazu eine tiefe Davul und ein Bordun. Eigene Töne, eigene Melodie.
    rng = k.rng
    t = np.arange(n) / RATE
    grund, geige, trommel = (np.zeros((n, 2)) for _ in range(3))
    for hz, a in ((36.71, 0.9), (55.0, 0.5), (73.42, 0.3)):
        for cent, pos in ((-7, -0.6), (7, 0.6)):
            ph = 2 * np.pi * _kreis_hz(hz * 2 ** (cent / 1200), n) * t + rng.uniform(0, 6.28)
            grund += _pan(a * (1 + 0.25 * np.sin(2 * np.pi * _kreis_hz(0.13, n) * t + pos)) * sum(np.sin(r * ph) / r ** 1.7 for r in (1, 2, 3)), pos)

    def strich(hz, lang, a, triller):
        m = int((lang + 0.1) * RATE)
        u = np.arange(m) / RATE
        f = hz * (1 - 0.035 * np.exp(-u / 0.03)) * (1 + 0.006 * np.clip((u - 0.25) / 0.4, 0, 1) * np.sin(2 * np.pi * 5.8 * u))
        if triller:
            f = f * np.where((u * 11.0) % 1.0 < 0.5, 1.0, 1.0595)
        y = np.zeros(m)
        for faktor, b in ((1.0, 1.0), (0.75, 0.6)):
            ph = 2 * np.pi * np.cumsum(f * faktor) / RATE
            y += b * sum(np.sin(r * ph + 0.7 * r) * g for r, g in ((1, 0.7), (2, 1.0), (3, 0.65), (4, 0.55), (5, 0.42), (6, 0.2), (7, 0.16), (8, 0.08)))
        y = y * (1 + 0.05 * rng.standard_normal(m))
        return a * y * np.clip(u / 0.05, 0, 1) * np.clip((lang + 0.1 - u) / 0.12, 0, 1)

    def davul(hz, a):
        m = int(0.6 * RATE)
        u = np.arange(m) / RATE
        return a * np.sin(2 * np.pi * (hz * u + 1.3 * (1 - np.exp(-u / 0.035)))) * np.exp(-u / 0.17)

    phrasen = (((440.0, 4, 0), (466.2, 1, 0), (440.0, 2, 1), (392.0, 7, 0)), ((349.2, 2, 0), (392.0, 2, 0), (440.0, 3, 1), (523.3, 4, 0), (466.2, 3, 0)),
               ((587.3, 4, 0), (523.3, 1, 0), (466.2, 2, 1), (440.0, 4, 0), (392.0, 3, 0)), ((349.2, 2, 0), (311.1, 2, 1), (349.2, 3, 0), (293.7, 7, 0)))
    achtel = 0.33
    runden = max(1, round(n / RATE / (56 * achtel)))
    schritt = n / (runden * 56)
    for runde in range(runden):
        for p, noten in enumerate(phrasen):
            i = 0
            for hz, lang, triller in noten:
                wo = int((runde * 56 + p * 14 + i) * schritt) % n
                _lege_kreis(geige, strich(hz, lang * schritt / RATE * 0.95, 1.0, triller), wo, 0.15, 1.0)
                i += lang
        for s in range(56):
            if s % 7 in (0, 2, 4):
                _lege_kreis(trommel, davul(52.0 if s % 7 == 0 else 70.0, 1.0 if s % 7 == 0 else 0.45), int((runde * 56 + s) * schritt) % n, -0.12, 1.0)
    return 0.04 * grund + _hall_kreis(0.026 * geige + 0.13 * trommel, 3.2, 0.45, hell=0.4, samen=133)


@_teppich("norwegen_teppich")
def _norwegen_teppich(k, n):
    # Eigene Gruselmusik für die norwegische Küste (25.12.2026): Bockshorn ruft langsam über das Wasser, darunter eine
    # gezupfte Langeleik (Bordun a–e, eine Melodiesaite), schwere Dünung und ein sehr tiefer Grund. Eigene Töne, eigene Melodie.
    rng = k.rng
    t = np.arange(n) / RATE
    grund, horn, zither = (np.zeros((n, 2)) for _ in range(3))
    for hz, a in ((41.2, 0.9), (55.0, 0.7), (82.41, 0.35)):
        for cent, pos in ((-6, -0.7), (6, 0.7)):
            ph = 2 * np.pi * _kreis_hz(hz * 2 ** (cent / 1200), n) * t + rng.uniform(0, 6.28)
            grund += _pan(a * (1 + 0.3 * np.sin(2 * np.pi * _kreis_hz(0.11, n) * t + pos)) * sum(np.sin(r * ph) / r ** 1.8 for r in (1, 2, 3)), pos)

    def ruf(hz, lang, a):
        m = int((lang + 0.35) * RATE)
        u = np.arange(m) / RATE
        f = hz * (1 - 0.06 * np.exp(-u / 0.07)) * (1 + 0.007 * np.clip((u - 0.5) / 0.6, 0, 1) * np.sin(2 * np.pi * 4.6 * u))
        ph = 2 * np.pi * np.cumsum(f) / RATE
        druck = np.clip(u / 0.16, 0, 1) * np.clip((lang + 0.35 - u) / 0.4, 0, 1)
        y = sum(np.sin(r * ph + 0.4 * r) * g * druck ** (0.6 + 0.35 * r) for r, g in ((1, 1.0), (2, 0.55), (3, 0.36), (4, 0.16), (5, 0.08)))
        return a * (y + 0.05 * rng.standard_normal(m) * druck)

    def zupf(hz, a):
        m = int(1.7 * RATE)
        u = np.arange(m) / RATE
        return a * sum(np.sin(2 * np.pi * hz * r * (1 + 0.0004 * r * r) * u) * np.exp(-u * (1.6 + 1.1 * r)) / r ** 0.9 for r in range(1, 8)) * np.clip(u / 0.003, 0, 1)

    # (Schlag, Tonhöhe, Länge in Schlägen); 48 Schläge je Runde, Dreiertakt
    rufe = ((0, 220.0, 3), (3, 261.6, 2), (5, 246.9, 4), (12, 220.0, 2), (14, 329.6, 5), (24, 293.7, 2), (26, 261.6, 2), (28, 246.9, 5), (36, 207.7, 3), (39, 220.0, 6))
    melodie = (440.0, 0, 523.3, 493.9, 0, 440.0, 415.3, 0, 440.0, 659.3, 587.3, 0, 523.3, 0, 493.9, 440.0)
    schlag = 0.62
    runden = max(1, round(n / RATE / (48 * schlag)))
    schritt = n / (runden * 48)
    for runde in range(runden):
        for s, hz, lang in rufe:
            _lege_kreis(horn, ruf(hz, lang * schritt / RATE * 0.92, 1.0), int((runde * 48 + s) * schritt) % n, -0.25, 1.0)
        for s in range(48):
            wo = int((runde * 48 + s) * schritt)
            if s % 3 == 0:
                _lege_kreis(zither, zupf(110.0, 1.0) + zupf(164.8, 0.7), wo % n, 0.3, 1.0)
            hz = melodie[s % 16]
            if hz:
                _lege_kreis(zither, zupf(hz, 0.55), int(wo + 0.012 * RATE) % n, 0.4, 1.0)
    duenung = _kreis_rauschen(rng, n, lambda f: _band(f, 240.0, 1.0)) * ((0.5 + 0.5 * np.sin(2 * np.pi * _kreis_hz(0.14, n) * t)) ** 2)[:, None]
    return 0.04 * grund + 0.02 * duenung + _hall_kreis(0.05 * horn + 0.035 * zither, 3.6, 0.5, hell=0.4, samen=135)


@_teppich("schottland_teppich")
def _schottland_teppich(k, n):
    # Eigene Gruselmusik für die schottischen Highlands (25.12.2026): Sackpfeife – drei Bordune auf a, darüber eine
    # langsame, eigene Klage mit schnellen Vorschlägen (die Pfeife setzt nie ab) – und eine tiefe Trommel in der Ferne.
    rng = k.rng
    t = np.arange(n) / RATE
    bordun, pfeife, trommel = (np.zeros((n, 2)) for _ in range(3))
    for hz, a, pos in ((55.0, 0.8, -0.5), (110.0, 1.0, 0.4), (165.0, 0.35, 0.0), (220.0, 0.45, -0.3)):
        for cent in (-4, 5):
            ph = 2 * np.pi * _kreis_hz(hz * 2 ** (cent / 1200), n) * t + rng.uniform(0, 6.28)
            bordun += _pan(a * (1 + 0.12 * np.sin(2 * np.pi * _kreis_hz(0.23, n) * t + pos)) * sum(np.sin(r * ph + 0.7 * r) / r ** 1.15 for r in range(1, 10)), pos)

    def rohr(hz, lang, a):
        m = int((lang + 0.03) * RATE)
        u = np.arange(m) / RATE
        ph = 2 * np.pi * hz * u + 0.05 * np.sin(2 * np.pi * 5.1 * u) * np.clip((u - 0.35) / 0.4, 0, 1)
        huelle = np.clip(u / 0.012, 0, 1) * np.clip((lang + 0.03 - u) / 0.03, 0, 1)
        return a * huelle * sum(np.sin(r * ph + 0.9 * r) * g for r, g in ((1, 0.8), (2, 0.7), (3, 0.75), (4, 0.4), (5, 0.3), (6, 0.15), (7, 0.1)))

    # (Schlag, Tonhöhe, Länge in Schlägen); 32 Schläge je Runde
    klage = ((0, 440.0, 3), (3, 523.3, 1), (4, 587.3, 3), (7, 523.3, 1), (8, 440.0, 2), (10, 392.0, 2), (12, 440.0, 4),
             (16, 659.3, 3), (19, 587.3, 1), (20, 523.3, 2), (22, 587.3, 2), (24, 466.2, 3), (27, 440.0, 1), (28, 392.0, 1), (29, 440.0, 3))
    schlag = 0.72
    runden = max(1, round(n / RATE / (32 * schlag)))
    schritt = n / (runden * 32)
    for runde in range(runden):
        for s, hz, lang in klage:
            wo = int((runde * 32 + s) * schritt)
            for i, v in enumerate((783.99, 587.33)):  # Vorschläge: zwei kurze Fingertöne vor jeder Note
                _lege_kreis(pfeife, rohr(v, 0.035, 0.7), int(wo - (2 - i) * 0.05 * RATE) % n, 0.12, 1.0)
            _lege_kreis(pfeife, rohr(hz, lang * schritt / RATE - 0.1, 1.0), wo % n, 0.12, 1.0)
        for s in range(0, 32, 4):
            for ab, a in ((0, 1.0), (0.5, 0.55)):
                m = int(1.1 * RATE)
                u = np.arange(m) / RATE
                _lege_kreis(trommel, a * np.sin(2 * np.pi * (46 * u + 1.6 * (1 - np.exp(-u / 0.03)))) * np.exp(-u / 0.26), int((runde * 32 + s + ab) * schritt) % n, -0.15, 1.0)
    return 0.012 * bordun + _hall_kreis(0.026 * pfeife + 0.16 * trommel, 3.4, 0.5, hell=0.35, samen=136)


@_teppich("korea_teppich")
def _korea_teppich(k, n):
    # Eigene Gruselmusik für Korea (25.12.2026): tiefe Zither, deren Töne nach dem Zupfen gezogen werden, eine hauchige
    # Bambusflöte mit weitem Beben und eine Sanduhrtrommel in der Ferne. Eigene Melodie aus fünf Tönen auf d.
    rng = k.rng
    t = np.arange(n) / RATE
    grund, zither, floete, trommel = (np.zeros((n, 2)) for _ in range(4))
    for hz, a, pos in ((36.7, 1.0, 0.0), (73.4, 0.8, -0.4), (77.8, 0.3, 0.45)):
        ph = 2 * np.pi * _kreis_hz(hz, n) * t
        grund += _pan(a * (0.75 + 0.25 * np.sin(2 * np.pi * _kreis_hz(0.09, n) * t + 3 * pos)) * (np.sin(ph) + 0.35 * np.sin(2 * ph + 1)), pos)

    def saite(hz, zug, a):
        m = int(3.0 * RATE)
        u = np.arange(m) / RATE
        halb = zug * np.clip((u - 0.16) / 0.16, 0, 1) + 0.35 * np.sin(2 * np.pi * 4.6 * u) * np.clip((u - 0.4) / 0.4, 0, 1)
        ph = 2 * np.pi * np.cumsum(hz * 2 ** (halb / 12)) / RATE
        ton = sum(np.sin(r * ph) / r ** 1.1 * np.exp(-u * (0.9 + 0.55 * r)) for r in range(1, 9))
        return a * (ton * np.clip(u / 0.003, 0, 1) + 0.5 * rng.standard_normal(m) * np.exp(-u / 0.008)) * np.clip((3.0 - u) / 0.2, 0, 1)

    def rohr(hz, lang, a):
        m = int(lang * RATE)
        u = np.arange(m) / RATE
        beben = np.clip((u - 0.6) / 0.8, 0, 1)
        halb = -0.9 * np.exp(-u / 0.12) + 0.45 * beben * np.sin(2 * np.pi * 4.3 * u)
        ph = 2 * np.pi * np.cumsum(hz * 2 ** (halb / 12)) / RATE
        huelle = np.clip(u / 0.25, 0, 1) * np.clip((lang - u) / 0.5, 0, 1) * (1 + 0.25 * beben * np.sin(2 * np.pi * 4.3 * u))
        hauch = rng.standard_normal(m)
        hauch = np.diff(hauch, prepend=0.0) * 0.05
        return a * huelle * (np.sin(ph) + 0.3 * np.sin(2 * ph) + 0.12 * np.sin(3 * ph) + hauch)

    # 24 Schläge je Runde: (Schlag, Tonhöhe, Zug in Halbtönen) und (Schlag, Tonhöhe, Länge in Schlägen)
    zupf = ((0, 73.4, 0), (2, 110.0, 1), (3, 98.0, 0), (6, 130.8, -1), (8, 110.0, 0), (11, 87.3, 1), (12, 73.4, 0), (14, 146.8, -2), (15, 130.8, 0), (18, 110.0, 1), (20, 87.3, 0), (21, 98.0, -1))
    lied = ((4, 587.3, 4), (9, 523.3, 2.6), (16, 698.5, 3), (19, 587.3, 1.6), (21, 440.0, 3))
    schlag = 0.8
    runden = max(1, round(n / RATE / (24 * schlag)))
    schritt = n / (runden * 24)
    for runde in range(runden):
        for s, hz, zug in zupf:
            _lege_kreis(zither, saite(hz, zug, 1.0), int((runde * 24 + s) * schritt) % n, -0.25, 1.0)
        for s, hz, lang in lied:
            _lege_kreis(floete, rohr(hz, lang * schritt / RATE, 1.0), int((runde * 24 + s) * schritt) % n, 0.3, 1.0)
        for s, hz, a in ((0, 62, 1.0), (4, 150, 0.4), (6, 62, 0.7), (10, 150, 0.45), (11, 150, 0.35), (12, 62, 1.0), (16, 150, 0.4), (18, 62, 0.7), (22, 150, 0.5), (23, 150, 0.35)):
            m = int(0.8 * RATE)
            u = np.arange(m) / RATE
            _lege_kreis(trommel, a * np.sin(2 * np.pi * (hz * u + 1.4 * (1 - np.exp(-u / 0.02)))) * np.exp(-u / (0.2 if hz < 100 else 0.06)), int((runde * 24 + s) * schritt) % n, 0.1, 1.0)
    wind = _kreis_rauschen(rng, n, lambda f: _band(f, 420, 1.2))
    return 0.05 * grund + 0.012 * wind + _hall_kreis(0.075 * zither + 0.034 * floete + 0.12 * trommel, 3.2, 0.42, hell=0.4, samen=285)


@_teppich("vietnam_teppich")
def _vietnam_teppich(k, n):
    # Eigene Gruselmusik für Vietnam (27.12.2026): eine einzelne Saite, deren Töne mit dem Biegestab weit gezogen werden und
    # beben (wie eine Đàn bầu), dazu Holzklapper, ferne Trommel und Tropfen. Eigene Melodie aus fünf Tönen auf d.
    rng = k.rng
    t = np.arange(n) / RATE
    grund, saiten, holz, trommel, tropf = (np.zeros((n, 2)) for _ in range(5))
    for hz, a, pos in ((36.7, 1.0, 0.0), (55.0, 0.55, -0.4), (73.4, 0.6, 0.4)):
        ph = 2 * np.pi * _kreis_hz(hz, n) * t
        grund += _pan(a * (0.7 + 0.3 * np.sin(2 * np.pi * _kreis_hz(0.11, n) * t + 4 * pos)) * (np.sin(ph) + 0.3 * np.sin(2 * ph + 1)), pos)

    def saite(hz, zuege, lang, a):
        # zuege: (Zeitpunkt, Halbtöne) – der Ton gleitet weich von Stufe zu Stufe
        m = int(lang * RATE)
        u = np.arange(m) / RATE
        halb = np.interp(u, [z[0] * lang for z in zuege], [z[1] for z in zuege])
        w = int(0.09 * RATE)
        halb = np.convolve(np.pad(halb, (w, w), mode="edge"), np.ones(w) / w, "same")[w:-w]
        halb = halb + 0.42 * np.clip((u - 0.35) / 0.5, 0, 1) * np.sin(2 * np.pi * 5.4 * u)
        ph = 2 * np.pi * np.cumsum(hz * 2 ** (halb / 12)) / RATE
        ton = np.sin(ph) + 0.42 * np.sin(2 * ph) * np.exp(-u * 1.1) + 0.2 * np.sin(3 * ph) * np.exp(-u * 2.2) + 0.08 * np.sin(5 * ph) * np.exp(-u * 4)
        return a * (ton * np.exp(-u * 1.05 / (lang / 3)) * np.clip(u / 0.006, 0, 1) + 0.25 * rng.standard_normal(m) * np.exp(-u / 0.006)) * np.clip((lang - u) / 0.3, 0, 1)

    lied = ((0, 293.7, ((0, -2), (0.12, 0), (0.6, 0), (0.8, -3), (1, -3)), 4.2), (5, 349.2, ((0, 0), (0.3, 0), (0.5, 2), (1, 2)), 3.4), (9, 440.0, ((0, -5), (0.2, 0), (0.7, 0), (1, -5)), 4.6),
            (14, 392.0, ((0, 0), (0.4, 0), (0.55, -2), (1, -2)), 3.2), (18, 293.7, ((0, 0), (0.5, 0), (0.75, 3), (0.9, 0), (1, 0)), 4.6))
    schlag = 0.85
    runden = max(1, round(n / RATE / (24 * schlag)))
    schritt = n / (runden * 24)
    for runde in range(runden):
        for s, hz, zuege, lang in lied:
            _lege_kreis(saiten, saite(hz, zuege, lang, 1.0), int((runde * 24 + s) * schritt) % n, 0.15, 1.0)
        for s, a in ((3, 0.6), (3.5, 0.4), (7, 0.7), (12, 0.6), (12.5, 0.4), (17, 0.7), (22, 0.6), (22.25, 0.45), (22.5, 0.35)):
            m = int(0.25 * RATE)
            u = np.arange(m) / RATE
            _lege_kreis(holz, a * (np.sin(2 * np.pi * 1180 * u) + 0.5 * np.sin(2 * np.pi * 2710 * u)) * np.exp(-u / 0.022), int((runde * 24 + s) * schritt) % n, -0.45, 1.0)
        for s, a in ((0, 1.0), (1, 0.5), (8, 0.8), (16, 1.0), (17, 0.5)):
            m = int(1.0 * RATE)
            u = np.arange(m) / RATE
            _lege_kreis(trommel, a * np.sin(2 * np.pi * (52 * u + 1.6 * (1 - np.exp(-u / 0.025)))) * np.exp(-u / 0.24), int((runde * 24 + s) * schritt) % n, 0.0, 1.0)
        for s in (2.3, 6.1, 10.7, 13.4, 19.2, 20.9):
            m = int(0.3 * RATE)
            u = np.arange(m) / RATE
            hz = 700 + 500 * rng.random()
            _lege_kreis(tropf, np.sin(2 * np.pi * np.cumsum(hz * (1 + 2.2 * u)) / RATE) * np.exp(-u / 0.045), int((runde * 24 + s) * schritt) % n, rng.random() * 1.2 - 0.6, 1.0)
    wasser = _kreis_rauschen(rng, n, lambda f: _band(f, 260, 1.4))
    return 0.05 * grund + 0.02 * wasser + _hall_kreis(0.085 * saiten + 0.03 * holz + 0.13 * trommel + 0.028 * tropf, 3.4, 0.42, hell=0.4, samen=506)


@_teppich("grillen_teppich")
def _grillen_teppich(k, n):
    rng = k.rng
    t = np.arange(n) / RATE
    y = np.zeros((n, 2))
    for hz, takt, pos, a in ((3900.0, 2.1, -0.7, 0.8), (4300.0, 1.6, 0.6, 1.0), (4650.0, 2.7, 0.1, 0.5)):
        f, q, z = _kreis_hz(hz, n), _kreis_hz(takt, n), _kreis_hz(38.0, n)
        an = _rampe(np.clip((np.sin(2 * np.pi * q * t + rng.uniform(0, 6.28)) - 0.1) / 0.3, 0, 1))
        y += _pan(a * np.sin(2 * np.pi * f * t) * an * (0.5 + 0.5 * np.sin(2 * np.pi * z * t)) ** 2 * (0.7 + 0.3 * np.tanh(_glatt(rng, n, 0.15, 1)[:, 0])), pos)
    luft = _kreis_rauschen(rng, n, lambda f: _band(f, 300.0, 0.9))
    return 0.35 * y + 0.25 * luft


# --------------------------------------------------------------------------- öffentliche Schnittstelle
def _variante(variante) -> int:
    try:
        return operator.index(variante)
    except TypeError:
        raise TypeError(f"variante muss eine ganze Zahl sein (bekommen: {variante!r})") from None


def _pruefe(name: str, teppich: bool) -> None:
    if name not in NAMEN:
        raise ValueError(f"Unbekanntes Geräusch „{name}“. Erlaubt sind: {', '.join(NAMEN)}")
    if teppich and name not in TEPPICHE:
        raise ValueError(f"„{name}“ ist ein Einzelgeräusch – dafür erzeuge(name) benutzen "
                         f"(Teppiche: {', '.join(TEPPICHE)}).")
    if not teppich and name in TEPPICHE:
        raise ValueError(f"„{name}“ ist ein Teppich – dafür erzeuge_teppich(name, dauer) benutzen.")


def _fertig(x: np.ndarray, laengstens: float = MAX_DAUER) -> np.ndarray:
    """Letzter Schliff jedes Einzelgeräuschs: Stereo, kein Gleichanteil/Unterschall (Hochpass 22 Hz), Stille am
    Ende weg, Länge 0,08–2,5 s, weiche Ränder (2 ms an, 20 ms aus – bei Kürzung 0,25 s), Spitze -3 dBFS."""
    x = _filter(_stereo(np.asarray(x, dtype=float)), ("hp", 22.0), nachlauf=0.1)
    betrag = np.max(np.abs(x), axis=1)
    spitze = float(betrag.max())
    if not np.isfinite(spitze) or spitze <= 0:
        raise RuntimeError("Geräusch ist leer oder ungültig")
    laut = int(np.flatnonzero(betrag > spitze * 10 ** (STILLE_DB / 20))[-1])
    ende = laut + int(0.01 * RATE)
    ausblende = 0.25 if ende > _n(laengstens) else 0.02
    ende = min(max(ende, _n(MIN_DAUER)), _n(laengstens))
    if len(x) < ende:
        x = np.vstack([x, np.zeros((ende - len(x), 2))])
    x = x[:ende].copy()
    a, b = int(0.002 * RATE), int(ausblende * RATE)
    x[:a] *= (0.5 - 0.5 * np.cos(np.pi * np.arange(a) / (a - 1)))[:, None]
    x[-b:] *= (0.5 + 0.5 * np.cos(np.pi * np.arange(b) / (b - 1)))[:, None]
    return (x * (SPITZE / np.max(np.abs(x)))).astype(np.float32)


@functools.lru_cache(maxsize=96)
def _einzel(name: str, variante: int):
    k = _kontext(name, variante)
    x = _fertig(_REZEPTE[name](k), LANGE.get(name, MAX_DAUER))
    x.setflags(write=False)
    return x, float(min(max(k.treff, 0.0), len(x) / RATE))


def erzeuge(name: str, variante: int = 0) -> np.ndarray:
    """Einzelgeräusch name (siehe NAMEN, ohne …_teppich) als numpy-Array (n, 2), float32, 48000 Hz,
    0,08–2,5 s lang, Spitze -3 dBFS. Gleicher Name + gleiche Variante = bitgleich."""
    _pruefe(name, teppich=False)
    return _einzel(name, _variante(variante))[0].copy()


def treffpunkt(name: str, variante: int = 0) -> float:
    """Sekunden vom Anfang des Geräuschs bis zu dem Moment, der genau auf das Ereignis im Bild fallen soll
    (Höhepunkt eines Wuschs, Anschlag, Einsatz). Das Geräusch also so viel früher starten. Teppiche: 0."""
    if name in TEPPICHE:
        return 0.0
    _pruefe(name, teppich=False)
    return _einzel(name, _variante(variante))[1]


def erzeuge_teppich(name: str, dauer: float, variante: int = 0, *, nahtlos: bool = False) -> np.ndarray:
    """Teppich name (…_teppich) als numpy-Array (n, 2), float32, 48000 Hz, genau dauer Sekunden
    (n = round(dauer · 48000)), Spitze -3 dBFS. Standard: sanft ein- und ausgeblendet (je bis 1,5 s);
    nahtlos=True: ohne Blenden, das Ende passt genau an den Anfang (zum Schleifen). Über 60 s wiederholt
    sich ein Stück von höchstens 60 s (merkt man bei Regen, Wind & Co. nicht)."""
    _pruefe(name, teppich=True)
    variante = _variante(variante)
    dauer = float(dauer)
    if not (math.isfinite(dauer) and TEPPICH_MIN <= dauer <= TEPPICH_MAX):
        raise ValueError(f"Teppich-Dauer muss zwischen {TEPPICH_MIN:g} und {TEPPICH_MAX:g} s liegen (bekommen: {dauer}).")
    n = _n(dauer)
    stueck = min(n, _n(SCHLEIFE))
    if stueck < n:  # lang: ein Stück (≤ 60 s) wiederholen – möglichst eins, das genau aufgeht
        teile = math.ceil(n / stueck)
        stueck = next((n // z for z in range(teile, 4 * teile + 1) if n % z == 0), math.ceil(n / teile))
    x = _TEPPICH_REZEPTE[name](_kontext(name, variante), stueck)
    x = x - x.mean(axis=0, keepdims=True)
    if stueck < n:
        stueck_ende = x[-_n(0.05):]
        x = np.tile(x, (math.ceil(n / stueck), 1))[:n]
        if n % stueck:  # geht nicht auf: die letzten 50 ms weich ins Stück-Ende überblenden → Ende passt an den Anfang
            w = np.sin(0.5 * np.pi * np.arange(1, len(stueck_ende) + 1) / len(stueck_ende))[:, None]
            x[n - len(w):] = x[n - len(w):] * np.sqrt(1.0 - w ** 2) + stueck_ende * w
    if not nahtlos:
        b = min(_n(1.5), n // 4)
        w = 0.5 - 0.5 * np.cos(np.pi * np.arange(b) / (b - 1))
        x[:b] *= w[:, None]
        x[n - b:] *= w[::-1, None]
    return (x * (SPITZE / np.max(np.abs(x)))).astype(np.float32)


# ITU-R BS.1770: K-Filter bei 48 kHz (Vorfilter + RLB-Hochpass)
_K_FILTER = (
    (np.array([1.53512485958697, -2.69169618940638, 1.19839281085285]), np.array([1.0, -1.69065929318241, 0.73248077421585])),
    (np.array([1.0, -2.0, 1.0]), np.array([1.0, -1.99004745483398, 0.99007225036621])),
)


def lautheit(signal: np.ndarray, integriert: bool = False) -> float:
    """Lautheit in LUFS nach ITU-R BS.1770. Standard: der lauteste 400-ms-Abschnitt („momentan, Maximum“) –
    passt für Einzelgeräusche. integriert=True: Mittel über alles mit den Schwellen der Norm (-70 LUFS,
    -10 LU) – passt für Teppiche. Zum Abmischen: Stimme ≈ -16 LUFS."""
    x = np.asarray(signal, dtype=float)
    if x.ndim == 1:
        x = x[:, None]
    fenster = int(0.4 * RATE)
    if len(x) < fenster:
        x = np.vstack([x, np.zeros((fenster - len(x), x.shape[1]))])
    y = _filter(x, *_K_FILTER, nachlauf=0.5)
    energie = np.concatenate([[0.0], np.cumsum(np.sum(y ** 2, axis=1))])
    start = np.arange(0, len(x) - fenster + 1, fenster // 4 if integriert else int(0.01 * RATE))
    mittel = np.maximum((energie[start + fenster] - energie[start]) / fenster, 1e-20)
    if not integriert:
        return float(-0.691 + 10 * np.log10(mittel.max()))
    mittel = mittel[-0.691 + 10 * np.log10(mittel) > -70.0]
    if not len(mittel):
        return -70.0
    schwelle = -0.691 + 10 * np.log10(mittel.mean()) - 10.0
    mittel = mittel[-0.691 + 10 * np.log10(mittel) > schwelle]
    return float(-0.691 + 10 * np.log10(mittel.mean()))


def schreibe_wav(pfad, signal: np.ndarray) -> None:
    """Schreibt signal (n,) oder (n, 2), Werte -1 … 1, als 16-Bit-WAV mit 48000 Hz (Modul wave)."""
    x = np.asarray(signal, dtype=float)
    if x.ndim == 1:
        x = x[:, None]
    daten = np.clip(np.round(x * 32767.0), -32768, 32767).astype("<i2")
    with wave.open(str(pfad), "wb") as w:
        w.setnchannels(x.shape[1])
        w.setsampwidth(2)
        w.setframerate(RATE)
        w.writeframes(daten.tobytes())


# --------------------------------------------------------------------------- Spektrogramm-Übersicht
_FARBEN = np.array([(0, 0, 4), (28, 16, 68), (79, 18, 123), (129, 37, 129), (181, 54, 122), (229, 80, 100),
                    (251, 135, 97), (254, 194, 135), (252, 253, 191)], dtype=float)


def _farbe(w: np.ndarray) -> np.ndarray:
    """0 … 1 → RGB von dunkel nach hell."""
    x = np.clip(w, 0.0, 1.0) * (len(_FARBEN) - 1)
    i = np.minimum(x.astype(int), len(_FARBEN) - 2)
    f = (x - i)[..., None]
    return (_FARBEN[i] * (1 - f) + _FARBEN[i + 1] * f).astype(np.uint8)


def _spektrogramm(x: np.ndarray, px_pro_s: float, hoehe: int, fmin: float = 40.0, fmax: float = 16000.0) -> np.ndarray:
    """Spektrogramm als Werte 0 … 1 (0 dB = lautester Punkt, bis -80 dB), Zeilen = log. Frequenz (oben hoch),
    Spalten = Zeit; je Pixel das Maximum der darin liegenden Werte."""
    m = np.asarray(x, dtype=float).mean(axis=1)
    fenster, hop = 2048, 256
    pad = np.concatenate([np.zeros(fenster // 2), m, np.zeros(fenster)])
    rahmen = 1 + (len(pad) - fenster) // hop
    idx = np.arange(fenster)[None, :] + hop * np.arange(rahmen)[:, None]
    spek = np.abs(np.fft.rfft(pad[idx] * _hann(fenster), axis=1))
    oben = min(spek.shape[1], math.ceil(fmax * fenster / RATE) + 1)
    spek = spek[:, :oben]
    kanten = fmin * (fmax / fmin) ** (np.arange(hoehe) / hoehe) * fenster / RATE
    zeilen = np.maximum.reduceat(spek, np.minimum(kanten.astype(int), oben - 1), axis=1)
    breite = max(1, round(len(m) / RATE * px_pro_s))
    spalten = np.minimum((np.arange(breite) * RATE / px_pro_s / hop).astype(int), rahmen - 1)
    bild = np.maximum.reduceat(zeilen, spalten, axis=0)
    db = 20 * np.log10(bild + 1e-12)
    db -= db.max()
    return np.clip((db + 80.0) / 80.0, 0.0, 1.0).T[::-1]


def zeichne_bild(pfad, variante: int = 0, teppich_dauer: float = 8.0) -> None:
    """Spektrogramm-Übersicht aller Geräusche (Einzelgeräusche und Teppiche) als PNG."""
    from PIL import Image, ImageDraw, ImageFont
    spalten, kachel_b, spek_h, welle_h, kopf_h, rand = 6, 300, 150, 26, 18, 12
    px_s = kachel_b / 2.6
    try:
        schrift = ImageFont.truetype(str(SCHRIFT), 12)
        gross = ImageFont.truetype(str(SCHRIFT), 16)
    except OSError:
        schrift = gross = ImageFont.load_default()
    namen = list(NAMEN)
    reihen = math.ceil(len(namen) / spalten)
    zelle_h = kopf_h + spek_h + welle_h + rand
    breite = rand + spalten * (kachel_b + rand) + 34
    bild = Image.new("RGB", (breite, 40 + reihen * zelle_h), (24, 24, 30))
    mal = ImageDraw.Draw(bild)
    mal.text((rand, 10), f"Rryum – eigene Geräusche (Variante {variante}) · Spektrogramm 40 Hz – 16 kHz "
             f"(logarithmisch), hell = laut (0 bis -80 dB) · darunter Hüllkurve · ▲ Treffpunkt · Teppiche: "
             f"{teppich_dauer:g} s", fill=(230, 230, 230), font=gross)
    for nr, name in enumerate(namen):
        teppich = name in TEPPICHE
        x = erzeuge_teppich(name, teppich_dauer, variante) if teppich else erzeuge(name, variante)
        skala = kachel_b / teppich_dauer if teppich else px_s
        werte = _spektrogramm(x, skala, spek_h)
        x0 = 34 + rand + (nr % spalten) * (kachel_b + rand)
        y0 = 40 + (nr // spalten) * zelle_h
        dauer = len(x) / RATE
        mal.text((x0, y0 + 2), f"{name}  {dauer:.2f} s  {lautheit(x):.1f} LUFS", fill=(255, 255, 255), font=schrift)
        mal.rectangle([x0, y0 + kopf_h, x0 + kachel_b - 1, y0 + kopf_h + spek_h - 1], fill=(0, 0, 4))
        bild.paste(Image.fromarray(_farbe(werte[:, :kachel_b])), (x0, y0 + kopf_h))
        for fz, text in ((100.0, "100"), (1000.0, "1k"), (10000.0, "10k")):
            zy = y0 + kopf_h + round(spek_h * (1 - math.log(fz / 40.0) / math.log(16000.0 / 40.0)))
            mal.line([x0 - 4, zy, x0 - 1, zy], fill=(160, 160, 160))
            if nr % spalten == 0:
                mal.text((x0 - 33, zy - 7), text, fill=(160, 160, 160), font=schrift)
        betrag = np.abs(x).max(axis=1)
        wy = y0 + kopf_h + spek_h + 2
        spalte_n = len(x) / werte.shape[1]
        for i in range(min(werte.shape[1], kachel_b)):
            a = float(betrag[int(i * spalte_n):max(int((i + 1) * spalte_n), int(i * spalte_n) + 1)].max())
            h = round(a / SPITZE * (welle_h - 4) / 2)
            mitte = wy + (welle_h - 4) // 2
            mal.line([x0 + i, mitte - h, x0 + i, mitte + h], fill=(120, 200, 255))
        if not teppich:
            tx = x0 + round(treffpunkt(name, variante) * skala)
            mal.polygon([(tx - 5, y0 + kopf_h), (tx + 5, y0 + kopf_h), (tx, y0 + kopf_h + 8)], fill=(255, 255, 255))
    Path(pfad).parent.mkdir(parents=True, exist_ok=True)
    bild.save(str(pfad))


# --------------------------------------------------------------------------- Kommandozeile
class Parser(argparse.ArgumentParser):
    def format_usage(self) -> str:
        return super().format_usage().replace("usage:", "Aufruf:", 1)

    def format_help(self) -> str:
        text = super().format_help().replace("usage:", "Aufruf:", 1)
        text = text.replace("\noptions:\n", "\nOptionen:\n").replace("\noptional arguments:\n", "\nOptionen:\n")
        return text.replace("show this help message and exit", "diese Hilfe anzeigen und beenden")

    def error(self, message: str) -> None:
        if message.startswith("one of the arguments"):
            message = "genau eins von --liste, --alle, --bild oder --name angeben."
        self.print_usage(sys.stderr)
        print(f"Fehler: {message}", file=sys.stderr)
        sys.exit(1)


def main(argv=None) -> int:
    ap = Parser(description="Eigene Geräusche (selbst berechnet, ohne Aufnahmen): auflisten, als WAV schreiben, "
                            "Spektrogramm-Übersicht zeichnen.")
    was = ap.add_mutually_exclusive_group(required=True)
    was.add_argument("--liste", action="store_true", help="alle Geräuschnamen mit Beschreibung zeigen")
    was.add_argument("--alle", type=Path, metavar="ORDNER", help="alle Geräusche als WAV (48 kHz, Stereo, 16 Bit) in ORDNER")
    was.add_argument("--bild", type=Path, metavar="BILD.png", help="Spektrogramm-Übersicht aller Geräusche als PNG")
    was.add_argument("--name", metavar="NAME", help="nur dieses Geräusch als WAV (mit --out)")
    ap.add_argument("--out", type=Path, metavar="DATEI.wav", help="Ziel-Datei für --name")
    ap.add_argument("--variante", type=int, default=0, help="Variante (Standard 0 = Grundrezept)")
    ap.add_argument("--dauer", type=float, default=10.0, help="Länge der Teppiche in Sekunden (Standard 10)")
    a = ap.parse_args(argv)
    if a.liste:
        print(f"Einzelgeräusche ({len(EINZEL)}) – erzeuge(name, variante):")
        for name in EINZEL:
            print(f"  {name:<18} {NAMEN[name]}")
        print(f"Teppiche ({len(TEPPICHE)}) – erzeuge_teppich(name, dauer, variante):")
        for name in TEPPICHE:
            print(f"  {name:<18} {NAMEN[name]}")
        return 0
    if not (TEPPICH_MIN <= a.dauer <= TEPPICH_MAX):
        ap.error(f"--dauer muss zwischen {TEPPICH_MIN:g} und {TEPPICH_MAX:g} liegen.")
    beginn = time.monotonic()
    if a.name is not None:
        if a.name not in NAMEN:
            ap.error(f"unbekanntes Geräusch „{a.name}“ (alle Namen: --liste).")
        if a.out is None:
            ap.error("--name braucht --out DATEI.wav.")
        x = erzeuge_teppich(a.name, a.dauer, a.variante) if a.name in TEPPICHE else erzeuge(a.name, a.variante)
        a.out.parent.mkdir(parents=True, exist_ok=True)
        schreibe_wav(a.out, x)
        print(f"{a.out}: {len(x) / RATE:.2f} s, {lautheit(x):.1f} LUFS, Treffpunkt {treffpunkt(a.name, a.variante):.2f} s")
        return 0
    if a.bild is not None:
        zeichne_bild(a.bild, a.variante)
        print(f"Bild geschrieben: {a.bild} ({time.monotonic() - beginn:.1f} s)")
        return 0
    a.alle.mkdir(parents=True, exist_ok=True)
    print(f"{'Name':<18} {'Dauer':>8} {'LUFS max':>9} {'LUFS int.':>10} {'Treffpunkt':>11}")
    for name in NAMEN:
        x = erzeuge_teppich(name, a.dauer, a.variante) if name in TEPPICHE else erzeuge(name, a.variante)
        datei = a.alle / (f"{name}.wav" if a.variante == 0 else f"{name}-{a.variante}.wav")
        schreibe_wav(datei, x)
        print(f"{name:<18} {len(x) / RATE:>6.2f} s {lautheit(x):>9.1f} {lautheit(x, integriert=True):>10.1f} "
              f"{treffpunkt(name, a.variante):>9.2f} s")
    print(f"fertig: {len(NAMEN)} Dateien in {a.alle} ({time.monotonic() - beginn:.1f} s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
