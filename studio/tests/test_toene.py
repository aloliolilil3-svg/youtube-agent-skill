#!/usr/bin/env python3
"""Test für die Geräusch-Zeitpläne: studio/anim/toene.cjs (Drehbuch → Geräusche, Teppiche, Musik-Stimmung) und
die Zuordnung studio/ton/zuordnung.json.

Aufruf (im Repository-Ordner):  python3 studio/tests/test_toene.py

Geprüft wird: Die Zuordnung deckt jeden Effekt und Übergang aus studio/anim/KATALOG.md ab (und entscheidet jede
Aktion), nutzt nur die vereinbarten Geräusch-Namen, und ihr Vorlauf passt zum Treffpunkt der Geräusche aus
studio/ton/geraeusche.py; für die echten Drehbücher 008 und 009 (mit den echten Satzzeiten der Stimme) sind die
Zeiten sortiert, im Film, halten die Abstände ein und sitzen auf den Ankern (auch „S17~wort“) oder dem Schnitt,
der das Ereignis erst zeigt; jedes Drehbuch in studio/drehbuecher/ läuft; die Korrektur-Datei
<Drehbuch>.toene.json wirkt. Drehbücher laufen als Kopie in einem Temp-Ordner – die echten Dateien bleiben
unberührt. Ohne node oder ohne studio/anim/node_modules (npm ci) werden die Film-Tests übersprungen.
"""
import json
import math
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from itertools import pairwise
from pathlib import Path

STUDIO = Path(__file__).resolve().parents[1]
ROOT = STUDIO.parent
ANIM = STUDIO / "anim"
TOENE = ANIM / "toene.cjs"
ZUORDNUNG = STUDIO / "ton" / "zuordnung.json"
KATALOG = ANIM / "KATALOG.md"
DREHBUECHER = STUDIO / "drehbuecher"
HAVE_NODE = bool(shutil.which("node")) and (ANIM / "node_modules" / "three").is_dir()

# Fester Vertrag (gilt für geraeusche.py, musik.py, Mischer und toene.cjs)
GERAEUSCHE = {"wusch", "wusch_lang", "pling", "muenze", "glitzer", "schimmer", "magie", "blitz_zing", "puff", "plopp",
              "blasen", "platsch", "tropfen", "klirr", "kaelte", "rauch", "wind", "noten", "feuerwerk", "regenbogen",
              "boing", "fallen", "plumps", "knall", "donner", "aufladen", "schockwelle", "strahl", "stein", "schweben",
              "tuer", "tada", "hui", "wackeln", "herz", "zisch", "papier",   # papier: dazu am 20.12.2026
              "ticken", "uhrschlag",   # ticken, uhrschlag: dazu am 20.12.2026 (Film 012, die Zauberuhr)
              "gackern", "scheppern", "trippeln",   # dazu am 20.12.2026 (Film 013: Riesenhuhn, Hundenapf, Comic-Rennen)
              "schnauben",   # dazu am 23.12.2026 (Film 081: der Wolkenstier)
              "kratzen", "schnurren", "bellen",   # dazu am 23.12.2026 (Film 076: der Mond am Schornstein; Hunde)
              "knusper",   # dazu am 23.12.2026 (Film 085: der Biss in die Gurke)
              "bonk", "bumm", "fehler", "gong", "affe", "bruellen",   # Sagen-Serien 093/094, 23.12.2026
              "kichern",   # Serien 093, 094 und 104, 24.12.2026
              "pfiff", "pfiff_echo", "pfiff_leise", "pfiff_welle", "pfiff_luft", "herzschlag", "knarren", "licht_aus", "tiefdroehn",   # Film 095, 23.12.2026
              "muenzregen", "muenze_dreht", "kasse", "klingeln",
              "silbon", "silbon_fern", "silbon_nah", "knurren", "winseln", "knochen", "riegel", "koerner", "absatz", "schrecken", "klopfen", "hauch", "weinen", "schere", "fluestern", "stuhl_rueckt", "hexenhaus", "eisenzaehne", "altern", "nasse_schritte", "weinen_nah", "kobold", "krallen", "banshee", "kamm", "riesenkatze", "riesenschnurren", "stricknadeln"}   # Film 096, 23.12.2026
TEPPICHE = {"regen_teppich", "wind_teppich", "weltraum_teppich", "schnee_teppich", "grusel_teppich", "grillen_teppich", "indien_teppich", "karibik_teppich", "brasilien_teppich", "italien_teppich", "china_teppich", "frankreich_teppich", "aegypten_teppich", "polen_teppich", "ungarn_teppich", "deutschland_teppich", "rumaenien_teppich", "albanien_teppich", "galicien_teppich", "tuerkei_teppich", "norwegen_teppich", "schottland_teppich", "korea_teppich", "vietnam_teppich"}
STIMMUNGEN = {"froehlich", "gemuetlich", "spannend", "geheimnisvoll", "weltraum", "festlich", "kampf"}
SPEKTAKEL = ("aura", "aufladen", "schockwelle", "strahl", "zahlen", "plus_eins", "zeitlupe", "explosion",
             "verwandlung", "eis_zacken", "feuerstrahl", "tropfen_platzt")
QUELLEN = re.compile(r"^(effekt|auto|aktion|uebergang|ortswechsel|kamera|licht|dazu|schnitt):[a-z0-9_:]+@\S+$")

# Echte Satzzeiten der Stimmen (tts.py) der fertigen Filme 008 und 009: (start, ende, text)
ZEITEN = {
    "008-moebel-haustier": {"dauer": 50.077, "saetze": [
        (0.03, 1.34, "Mein Haustier ist ein Kühlschrank."),
        (1.74, 4.523, "In dieser Stadt bekommt jedes Kind zum Geburtstag ein Haustier."),
        (4.923, 6.252, "Aber es ist immer ein Möbelstück."),
        (6.652, 8.745, "Mein bester Freund hat ein Sofa, das schnurrt."),
        (9.145, 11.503, "Die Oma von nebenan geht mit ihrer Stehlampe Gassi."),
        (11.903, 12.999, "Und ich habe Brummi bekommen."),
        (13.399, 15.323, "Brummi hüpft wie ein Hund und wedelt mit der Tür."),
        (15.723, 17.61, "Wenn ich ihn kraule, brummt er ganz zufrieden."),
        (18.01, 20.585, "Doch am heißesten Tag des Jahres ist Brummi abgehauen."),
        (20.985, 22.959, "Im Park ist er in den Ententeich gesprungen."),
        (23.359, 26.068, "Jetzt ist der Teich gefroren und die Enten fahren Schlittschuh."),
        (26.468, 28.002, "Im Supermarkt hat er sich verliebt."),
        (28.402, 29.814, "Und zwar in eine Tiefkühltruhe."),
        (30.214, 31.59, "Die hat leider nicht zurückgebrummt."),
        (31.99, 34.597, "Dann hat er den Eiswagen quer über den Marktplatz gejagt."),
        (34.997, 36.718, "Und alle Kinder mit ihren Möbeln hinterher."),
        (37.118, 39.118, "Am Abend stand Brummi plötzlich vor unserer Tür."),
        (39.518, 41.717, "Bis oben hin voller Eis, für die ganze Straße."),
        (42.117, 43.709, "Auf einmal war Brummi der Held der Stadt."),
        (44.109, 45.33, "Bezahlt hat natürlich Papa."),
        (45.73, 48.328, "Meine kleine Schwester hat übrigens einen Toaster bekommen."),
        (48.728, 49.977, "Und der ist gerade abgehauen."),
    ]},
    "009-schwerkraft-dienstag": {"dauer": 48.718, "saetze": [
        (0.03, 1.614, "Dienstag um zehn, alle schweben."),
        (2.014, 4.426, "In dieser Stadt fällt jeden Dienstag die Schwerkraft aus."),
        (4.826, 6.756, "Eine Stunde lang fällt einfach nichts mehr runter."),
        (7.156, 9.118, "Ich sitze gerade in Mathe, als es losgeht."),
        (9.518, 11.682, "Erst schweben die Stifte, dann die Hefte, dann wir."),
        (12.082, 14.808, "Unsere Lehrerin jagt die Hefte mit einem Schmetterlingsnetz."),
        (15.208, 16.597, "Denn Mathe fällt leider nicht aus."),
        (16.997, 19.454, "In der Pause schwebt mein Pausenbrot einfach davon."),
        (19.854, 22.19, "Unser Schulhund paddelt hinterher, mitten durch die Luft."),
        (22.59, 23.808, "Und natürlich hat er es geschnappt."),
        (24.208, 26.367, "Beim Fußball schießt mein Freund den Ball nach oben."),
        (26.767, 29.36, "Der Ball fliegt und fliegt und kommt einfach nicht mehr runter."),
        (29.76, 31.791, "Dann pustet der Wind uns alle aus dem Schulhof."),
        (32.191, 34.415, "Wie Seifenblasen treiben wir durch die ganze Stadt."),
        (34.815, 38.259, "Ein Opa schwebt im Liegestuhl vorbei und liest ganz entspannt Zeitung."),
        (38.659, 40.566, "Um Punkt elf ist die Schwerkraft wieder da."),
        (40.966, 42.317, "Wir landen alle gleichzeitig."),
        (42.717, 43.651, "Zum Glück im Schwimmbad."),
        (44.051, 46.253, "Sogar die Lehrerin und der Hund mit meinem Brot."),
        (46.653, 48.622, "Nächsten Dienstag komme ich gleich mit Schwimmbrille."),
    ]},
}


# Die neuen Filme (20.12.2026) mit ihren echten Satzzeiten: Drehbuch (relativ zu studio/) → Zeiten
NEUE = {
    "drehbuecher/010-atemwolken.json": {"dauer": 36.519, "saetze": [
        (0.03, 1.613, "Bei uns malt man mit Atem-Wolken."),
        (2.013, 2.287, "Alle."),
        (2.687, 3.289, "Außer mir."),
        (3.689, 5.21, "Meine Schwester Pia haucht Herzen."),
        (5.61, 6.882, "Papa haucht funkelnde Sterne."),
        (7.282, 9.531, "Bürgermeister Eckbert redet ganze Wolkenberge."),
        (9.931, 11.333, "Bei mir kommt nicht mal ein Wölkchen."),
        (11.733, 14.476, "Dabei ist am Samstag das Wolkenmalen auf dem Wintermarkt."),
        (14.876, 17.347, "Also übe ich jeden Abend, brav mit dem Schal vor dem Mund."),
        (17.747, 18.912, "Hah, hah, hah."),
        (19.312, 19.715, "Nichts."),
        (20.115, 21.534, "Bloß mein Schal dampft ein bisschen."),
        (21.934, 23.695, "Am Samstag ist der Himmel voller Bilder."),
        (24.095, 25.137, "Nur über mir ist nichts."),
        (25.537, 27.013, "Da zieht Pia mir den Schal vom Mund:"),
        (27.413, 28.226, "Jetzt, Jori!"),
        (28.626, 28.859, "Hah."),
        (29.259, 31.065, "Heraus kommt alles, was ich geübt habe."),
        (31.465, 33.414, "Eine Wolke, größer als das Rathaus."),
        (33.814, 35.035, "Und aus der Wolke fällt Schnee."),
        (35.435, 36.429, "Mein Schal hat geschneit."),
    ]},
    "drehbuecher/011-geschenk-nicht-anschauen.json": {"dauer": 43.546, "saetze": [
        (0.03, 1.608, "Dieses Geschenk packt sich selbst aus."),
        (2.008, 4.867, "In Eckhausen tut das jedes Geschenk, das man zu lange anschaut."),
        (5.267, 8.506, "Oma Bolzens Geschenk für Pia ist schon drei Tage vor Heiligabend da."),
        (8.906, 9.89, "Wie schaut man so lange weg?"),
        (10.29, 11.619, "Pia macht natürlich einen Plan."),
        (12.019, 13.382, "Alle tragen drinnen Sonnenbrillen."),
        (13.782, 16.071, "Die ganze Familie läuft rückwärts durchs Wohnzimmer."),
        (16.471, 18.803, "Papa hält sich sogar beim Essen die Zeitung vors Gesicht."),
        (19.203, 21.835, "Trotzdem ist das Papier jeden Morgen ein Stück weiter offen."),
        (22.235, 23.072, "Wer guckt da heimlich?"),
        (23.472, 25.963, "Alle verdächtigen Jori, den Neugierigsten der Familie."),
        (26.363, 27.799, "Also hält Pia jede Nacht Wache."),
        (28.199, 30.798, "Morgens gähnt sie, aber das Geschenk geht immer weiter auf."),
        (31.198, 33.701, "In der letzten Nacht versteckt sich Jori hinter dem Sessel."),
        (34.101, 35.777, "Wer sitzt da vor dem Geschenk und guckt?"),
        (36.177, 36.88, "Die Nachtwache."),
        (37.28, 39.151, "Pia hat jede Nacht nur ganz kurz geguckt."),
        (39.551, 41.268, "An Heiligabend packt sie den Rest aus."),
        (41.668, 43.47, "Drin ist ausgerechnet ein Geduldsspiel."),
    ]},
    "anime/test/blitz-gegen-stein.drehbuch.json": {"dauer": 43.233, "saetze": [
        (0.03, 1.557, "Kleiner Funke gegen riesigen Berg!"),
        (1.957, 3.734, "Im Steinbruch wartet Grollo der Berg."),
        (4.134, 6.071, "Erst bringt er seinen kleinen Vogel in Sicherheit."),
        (6.471, 8.204, "Gegen ihn kämpft Jaro Funkenfaust."),
        (8.604, 10.646, "Je mehr er rennt, desto mehr Funken sprühen."),
        (11.046, 11.563, "Wer gewinnt?"),
        (11.963, 14.696, "Faust trifft Faust, eine Druckwelle fegt durch den Steinbruch!"),
        (15.096, 16.967, "Jaro ist schneller, Grollo ist stärker."),
        (17.367, 18.356, "Dann das Säulenbeben!"),
        (18.756, 21.371, "Steinsäulen werfen Jaro hoch, er landet weich im Kies."),
        (21.771, 22.803, "Seine Funken sind aus."),
        (23.203, 24.125, "Ist der Kampf vorbei?"),
        (24.525, 27.139, "Nein, Jaro rennt im Kreis und lädt sich wieder auf!"),
        (27.539, 28.788, "Grollo dreht sich zu langsam."),
        (29.188, 30.955, "Jaro stürmt die Säulen hoch wie eine Treppe."),
        (31.355, 32.666, "Dreimal springt der Funke über!"),
        (33.066, 34.966, "Funke gegen Fels, ein riesiger Knall!"),
        (35.366, 35.895, "Dann Stille."),
        (36.295, 38.534, "Grollo setzt sich hin und lacht wie ein Steinschlag."),
        (38.934, 40.588, "Der Sieger heißt Jaro Funkenfaust!"),
        (40.988, 43.156, "Faustgruß, und der Vogel ist wieder zu Hause."),
    ]},
}


def zuordnung():
    return json.loads(ZUORDNUNG.read_text(encoding="utf-8"))


def regeln(eintrag):
    return [] if eintrag is None else eintrag if isinstance(eintrag, list) else [eintrag]


def schicht_quelle(z, quelle, geraeusch):
    """Kommt dieses Geräusch aus einer Regel mit "schicht" (darf auf ein anderes vom selben Moment)?"""
    m = re.match(r"^(effekt|auto|aktion):([a-z0-9_]+)", quelle)
    if not m:
        return False
    teil = "aktionen" if m.group(1) == "aktion" else "effekte"
    return any(r and r.get("schicht") and r.get("geraeusch") == geraeusch for r in regeln(z[teil].get(m.group(2))))


def satz_moment(z, geraeusch, moment, saetze):
    """Sichtbarer Moment → Treffpunkt: ein Geräusch mit "satzanfang" (Wusch) direkt an einem Satzanfang kommt so
    viel früher (sein Höhepunkt in der Sprechpause), sonst genau dort."""
    vor = z["geraeusche"][geraeusch].get("satzanfang")
    if vor is not None:
        fenster = z["regeln"].get("satzanfang_fenster", 0.06)
        for start, _ende, _text in saetze:
            if abs(start - moment) <= fenster + 1e-9:
                return min(moment, start - vor)
    return moment


def alle_regeln(z):
    """(Ort in der Zuordnung, Regel) für jede Regel der Zuordnung."""
    for teil in ("effekte", "aktionen", "uebergaenge", "kamera", "licht"):
        for name, eintrag in z[teil].items():
            for r in regeln(eintrag):
                yield f"{teil}.{name}", r
    yield "ortswechsel", z["ortswechsel"]
    for name, o in z.get("orte", {}).items():
        for k in ("wechsel", "teppich"):
            if k in o:
                yield f"orte.{name}.{k}", o[k]


def katalog_abschnitt(titel):
    text = KATALOG.read_text(encoding="utf-8")
    teil = text.split(f"\n## {titel}\n", 1)[1]
    return teil.split("\n## ", 1)[0]


def katalog_tabelle(titel):
    """Namen aus der ersten Tabelle eines KATALOG-Abschnitts (die Übersicht, nicht die Parameter-Tabellen)."""
    namen, drin = [], False
    for zeile in katalog_abschnitt(titel).splitlines():
        if zeile.startswith("|"):
            drin = True
            m = re.match(r"^\| `([a-z0-9_]+)` \|", zeile)
            if m:
                namen.append(m.group(1))
        elif drin:
            break
    return namen


ANKER = re.compile(r"^(?:[Ss](\d{1,3})(?:\.(ende|mitte|start|anfang)|~([^+\-]+))?|(ende|start|anfang))"
                   r"\s*(?:([+-])\s*(\d+(?:\.\d+)?)\s*s?)?$", re.IGNORECASE)


def wort_zeit(start, ende, text, wort):
    """Wie wortZeit in studio/anim/engine/zeit.js: Zeitpunkt eines Worts anteilig nach seiner Zeichenposition."""
    def norm(w):
        w = w.lower().replace("ä", "ae").replace("ö", "oe").replace("ü", "ue").replace("ß", "ss")
        return re.sub(r"[^a-z0-9]", "", w)
    ziel = norm(wort)
    for m in re.finditer(r"\S+", text):
        if ziel and norm(m.group(0)).startswith(ziel):
            return start + (ende - start) * m.start() / len(text)
    return None


def anker_zeit(anker, saetze, dauer=None):
    """Anker wie im Drehbuch (wie loeseAnker in engine/zeit.js: S03, S03+0.5, S03.ende, S03~wort-0.1, start, ende,
    Zahl) → Sekunden auf ms; None, wenn er sich so nicht auflösen lässt."""
    if re.fullmatch(r"-?\d+(\.\d+)?", anker):
        return float(anker)
    m = ANKER.match(anker)
    if not m:
        return None
    versatz = (-1 if m.group(5) == "-" else 1) * float(m.group(6)) if m.group(6) else 0.0
    if m.group(4):
        basis = 0.0 if m.group(4).lower() in ("start", "anfang") else dauer
    else:
        start, ende, text = saetze[int(m.group(1)) - 1]
        teil = (m.group(2) or "start").lower()
        if m.group(3):
            basis = wort_zeit(start, ende, text, m.group(3).strip())
        else:
            basis = ende if teil == "ende" else (start + ende) / 2 if teil == "mitte" else start
    return None if basis is None else round(basis + versatz, 3)


class ZuordnungTest(unittest.TestCase):
    """Reine Datei-Prüfungen – laufen immer."""

    def setUp(self):
        self.z = zuordnung()

    def test_jeder_effekt_aus_dem_katalog_ist_zugeordnet(self):
        effekte = katalog_tabelle("Effekte")
        self.assertGreater(len(effekte), 20, "Effekt-Tabelle in KATALOG.md nicht gefunden")
        self.assertTrue({"bewegen", "funkeln", "platsch", "wind"} <= set(effekte))
        self.assertNotIn("farbe", effekte, "nur die Übersicht, nicht die Parameter-Tabellen")
        fehlen = [e for e in effekte if e not in self.z["effekte"]]
        self.assertEqual(fehlen, [], f"Effekte ohne Eintrag in studio/ton/zuordnung.json: {fehlen}")

    def test_jeder_uebergang_aus_dem_katalog_ist_zugeordnet(self):
        uebergaenge = katalog_tabelle("Übergänge")
        self.assertIn("weissblitz", uebergaenge)
        self.assertEqual([u for u in uebergaenge if u not in self.z["uebergaenge"]], [])
        self.assertIsNone(self.z["uebergaenge"]["schnitt"], "ein normaler Schnitt bekommt kein Geräusch")

    def test_jede_aktion_aus_dem_katalog_ist_entschieden(self):
        aktionen = re.findall(r"^#### `([a-z0-9_]+)`", katalog_abschnitt("Aktionen"), re.MULTILINE)
        self.assertGreater(len(aktionen), 50)
        still = set(self.z["ohne_geraeusch"]["aktionen"])
        offen = [a for a in aktionen if a not in self.z["aktionen"] and a not in still]
        self.assertEqual(offen, [], f"Aktionen weder mit Geräusch noch in ohne_geraeusch: {offen}")
        self.assertEqual(sorted(still & set(self.z["aktionen"])), [], "Aktion steht doppelt (mit und ohne Geräusch)")
        for a in ("springen", "landen", "umfallen", "erscheinen", "schweben"):
            self.assertIn(a, self.z["aktionen"])
        for a in ("gehen_zu", "reden", "warten"):
            self.assertIn(a, still)

    def test_nur_vereinbarte_namen(self):
        z = self.z
        self.assertEqual(set(z["geraeusche"]), GERAEUSCHE)
        self.assertEqual(set(z["teppiche"]), TEPPICHE)
        self.assertEqual(set(z["stimmungen"]), STIMMUNGEN)
        self.assertEqual(sorted(z["wichtigkeit"]), sorted(GERAEUSCHE), "wichtigkeit: jedes Geräusch genau einmal")
        self.assertIn(z["musik"]["standard"], STIMMUNGEN)
        rg = z["regeln"]   # Geschmacksregeln des Besitzers: nie lockerer als so
        self.assertGreaterEqual(rg["abstand"], 0.6)
        self.assertGreaterEqual(rg["gleich_abstand"], 1.2)
        self.assertLessEqual(rg["vorlauf_max"], 0.15)
        self.assertTrue(1 / 3.0 <= rg["pro_sekunde"] <= 1 / 2.0, "im Schnitt eins alle 2–3 s")
        for g, o in z["geraeusche"].items():
            self.assertTrue(0 <= o["vorlauf"] <= 0.15, f"{g}: vorlauf höchstens 0.15 s")
            self.assertGreaterEqual(o.get("pause", 1.2), 1.2, f"{g}: pause mindestens 1.2 s")
        anzahl = 0
        for wo, r in alle_regeln(z):
            if r is None:
                continue
            anzahl += 1
            self.assertTrue(("geraeusch" in r) != ("teppich" in r), wo)
            if "geraeusch" in r:
                self.assertIn(r["geraeusch"], GERAEUSCHE, wo)
            else:
                self.assertIn(r["teppich"], TEPPICHE, wo)
            self.assertTrue(0 < r.get("staerke", 0.5) <= 1, f"{wo}: staerke 0..1")
            self.assertLessEqual(r.get("spielraum", 0), 1.0, wo)
        self.assertGreater(anzahl, 80)

    def test_vorlauf_passt_zum_treffpunkt_der_geraeusche(self):
        """„t“ ist der Anfang der Geräusch-Datei: vorlauf = Treffpunkt aus studio/ton/geraeusche.py (höchstens
        0.15 s) – sonst käme der Klang zu früh oder zu spät zum Bild."""
        sys.dont_write_bytecode = True
        sys.path.insert(0, str(STUDIO / "ton"))
        try:
            import geraeusche
        except Exception as e:  # numpy fehlt oder die Datei wird gerade umgebaut
            self.skipTest(f"studio/ton/geraeusche.py nicht ladbar: {e}")
        finally:
            sys.path.remove(str(STUDIO / "ton"))
        self.assertEqual(set(geraeusche.EINZEL), GERAEUSCHE)
        self.assertEqual(set(geraeusche.TEPPICHE), TEPPICHE)
        for g, o in self.z["geraeusche"].items():
            soll = min(geraeusche.treffpunkt(g), self.z["regeln"]["vorlauf_max"])
            self.assertAlmostEqual(o["vorlauf"], soll, delta=0.011,
                                   msg=f"{g}: vorlauf {o['vorlauf']} s, Treffpunkt sagt {soll:.3f} s")

    def test_wetter_wird_teppich_und_spektakel_ist_vorbereitet(self):
        e = self.z["effekte"]
        for effekt, teppich in (("regen", "regen_teppich"), ("schnee", "schnee_teppich"), ("wind", "wind_teppich")):
            self.assertIn(teppich, [r.get("teppich") for r in regeln(e[effekt])], effekt)
        for name in SPEKTAKEL:
            self.assertTrue([r for r in regeln(e.get(name)) if r.get("geraeusch") in GERAEUSCHE], name)


@unittest.skipUnless(HAVE_NODE, "node oder studio/anim/node_modules fehlen (cd studio/anim && npm ci)")
class ToeneTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.z = zuordnung()
        cls.max_spielraum = max(r.get("spielraum", 0) for _, r in alle_regeln(cls.z) if r)
        cls.tmp = Path(tempfile.mkdtemp(prefix="toene-test-"))
        cls.ergebnis = {}
        for name in ZEITEN:
            db, zeiten = cls.kopie(name)
            r = cls.lauf(db, zeiten, cls.tmp / f"{name}.plan.json")
            if r.returncode != 0:
                raise AssertionError(f"toene.cjs {name}: {r.stdout}{r.stderr}")
            cls.ergebnis[name] = json.loads((cls.tmp / f"{name}.plan.json").read_text(encoding="utf-8"))

    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(cls.tmp, ignore_errors=True)

    @classmethod
    def kopie(cls, name, ordner=None, aendern=None):
        """Drehbuch + Satzzeiten als Kopie in einen (neuen) Ordner – ohne eine echte Korrektur-Datei."""
        ordner = ordner or cls.tmp
        ordner.mkdir(parents=True, exist_ok=True)
        db = json.loads((DREHBUECHER / f"{name}.json").read_text(encoding="utf-8"))
        if aendern:
            aendern(db)
        (ordner / f"{name}.json").write_text(json.dumps(db, ensure_ascii=False, indent=1), encoding="utf-8")
        z = ZEITEN[name]
        zeiten = {"saetze": [{"nr": i + 1, "text": t, "start": s, "ende": e} for i, (s, e, t) in enumerate(z["saetze"])],
                  "dauer": z["dauer"]}
        (ordner / f"{name}.zeiten.json").write_text(json.dumps(zeiten, ensure_ascii=False), encoding="utf-8")
        return ordner / f"{name}.json", ordner / f"{name}.zeiten.json"

    @staticmethod
    def lauf(db, zeiten, out=None, *extra):
        args = ["node", str(TOENE), "--drehbuch", str(db), "--zeiten", str(zeiten)]
        args += ["--out", str(out)] if out else ["--liste"]
        return subprocess.run(args + list(extra), cwd=ROOT, capture_output=True, text=True, encoding="utf-8",
                              timeout=180, check=False)

    def pruefe_regeln(self, e, name=None):
        """Format und Geschmacksregeln einer Ausgabe; mit name (008/009) auch die genaue Filmlänge."""
        z, rg = self.z, self.z["regeln"]
        cues = e["cues"]
        self.assertEqual(e["version"], 1)
        self.assertEqual(list(e), ["version", "dauer", "cues", "teppiche", "musik_vorschlag"])
        if name:
            dauer = math.ceil((ZEITEN[name]["dauer"] + 0.6) * 30 - 1e-6) / 30
            self.assertAlmostEqual(e["dauer"], round(dauer, 3), places=3, msg="dauer = Filmlänge auf ganze Bilder")
        self.assertIn(e["musik_vorschlag"], STIMMUNGEN | {"aus"})
        self.assertLessEqual(len(cues), max(1, math.floor(e["dauer"] * rg["pro_sekunde"])), "zu viele Geräusche")
        zeiten = [c["t"] for c in cues]
        self.assertEqual(zeiten, sorted(zeiten), "nicht sortiert")
        for c in cues:
            self.assertEqual(set(c), {"t", "geraeusch", "staerke", "quelle"})
            self.assertIn(c["geraeusch"], GERAEUSCHE)
            self.assertTrue(0 < c["staerke"] <= 1, c)
            self.assertTrue(0 <= c["t"] <= e["dauer"] - rg["ende_frei"] + 1e-9, f"außerhalb des Films: {c}")
            self.assertEqual(c["t"], round(c["t"], 3))
            self.assertRegex(c["quelle"], QUELLEN)
        for a, b in pairwise(cues):
            if b["t"] - a["t"] < max(0.6, rg["abstand"]) - 1e-6:   # nur erlaubt: Tada & Co. auf demselben Moment
                self.assertTrue(schicht_quelle(z, a["quelle"], a["geraeusch"]) or
                                schicht_quelle(z, b["quelle"], b["geraeusch"]), f"zu dicht: {a} / {b}")
                self.assertLessEqual(b["t"] - a["t"], rg.get("schicht_fenster", 0.15) + 0.15 + 1e-6, f"{a} / {b}")
        for c in cues:   # am Filmende nur, was vor der Schluss-Blende noch ausklingen kann
            if not c["quelle"].startswith("dazu:"):
                o = z["geraeusche"][c["geraeusch"]]
                ausklang = o.get("ausklang", min(o["laenge"], rg.get("ausklang", 0.6)))
                self.assertLessEqual(c["t"] + ausklang, e["dauer"] - rg["ende_frei"] + 1e-6, f"klingt nicht aus: {c}")
        for i, a in enumerate(cues):
            pause = max(1.2, rg["gleich_abstand"], z["geraeusche"][a["geraeusch"]].get("pause", 0))
            for b in cues[i + 1:]:
                if b["geraeusch"] == a["geraeusch"]:
                    self.assertGreaterEqual(b["t"] - a["t"], pause - 1e-6, f"gleiches Geräusch zu nah: {a} / {b}")
        n = rg["fenster_max"]
        for i in range(len(zeiten) - n):
            self.assertGreaterEqual(zeiten[i + n] - zeiten[i], rg["fenster"] - 1e-6, f"mehr als {n} in {rg['fenster']} s")
        for t in e["teppiche"]:
            self.assertEqual(set(t), {"von", "bis", "geraeusch", "staerke", "quelle"})
            self.assertIn(t["geraeusch"], TEPPICHE)
            self.assertTrue(0 <= t["von"] < t["bis"] <= e["dauer"], t)
            self.assertTrue(0 < t["staerke"] <= 1, t)

    def test_echte_filme_halten_die_regeln_ein(self):
        for name, e in self.ergebnis.items():
            with self.subTest(film=name):
                self.pruefe_regeln(e, name)
                schnitt = e["dauer"] / len(e["cues"])
                self.assertTrue(2.0 <= schnitt <= 3.0, f"{name}: im Schnitt eins alle {schnitt:.2f} s (soll 2–3 s)")

    def test_zeiten_sitzen_auf_den_ankern_des_drehbuchs(self):
        """Geräusche von Effekten (und von Aktionen, deren Geräusch beim Start kommt): genau Anker minus Vorlauf
        des Geräuschs – oder etwas später (Spielraum, wenn es eng war; Schnitt kurz danach, der es erst zeigt)."""
        rg = self.z["regeln"]
        for name, e in self.ergebnis.items():
            saetze = ZEITEN[name]["saetze"]
            geprueft = 0
            for c in e["cues"]:
                m = re.fullmatch(r"(effekt|aktion):([a-z_]+)(?::[a-z0-9_]+)?@(.+)", c["quelle"])
                if not m:
                    continue
                if m.group(1) == "aktion":   # nur Aktionen, deren Regel für dieses Geräusch beim Start greift
                    r = [x for x in regeln(self.z["aktionen"].get(m.group(2))) if x.get("geraeusch") == c["geraeusch"]]
                    if not r or any(x.get("zeit", "start") != "start" or "fang" in x for x in r):
                        continue
                soll = anker_zeit(m.group(3), saetze, ZEITEN[name]["dauer"])
                if soll is None:
                    continue
                geprueft += 1
                moment = satz_moment(self.z, c["geraeusch"], soll, saetze)
                frueh = round(moment - self.z["geraeusche"][c["geraeusch"]]["vorlauf"], 3)
                self.assertGreaterEqual(c["t"], frueh - 0.0011, f"{name}: zu früh {c} (Anker {soll:.3f} s)")
                self.assertLessEqual(c["t"], frueh + self.max_spielraum + rg["schnitt_fang"] + 0.0011, f"{name}: zu spät {c}")
            self.assertGreaterEqual(geprueft, 10, name)
        # genau: Platsch in 008 bei S10+1.9 (20.985 + 1.9) minus Vorlauf
        platsch = [c for c in self.ergebnis["008-moebel-haustier"]["cues"] if c["quelle"] == "effekt:platsch@S10+1.9"]
        self.assertEqual(len(platsch), 1)
        self.assertAlmostEqual(platsch[0]["t"], 20.985 + 1.9 - self.z["geraeusche"]["platsch"]["vorlauf"], places=3)

    def test_geraeusch_kommt_wenn_man_es_sieht(self):
        """008: Brummi erscheint 0.1 s vor dem Schnitt auf ihn (vorher Großaufnahme von Lotta) → Plopp auf dem
        Schnitt bei S17~ploetzlich. 009: Der Ball fliegt bei S11~schiesst los, die Tritt-Geste beginnt 0.2 s
        früher → Plopp, wenn der Ball losfliegt (fang: bewegen)."""
        faelle = (("008-moebel-haustier", "aktion:erscheinen:brummi@S17~ploetzlich-0.1", "S17~ploetzlich"),
                  ("009-schwerkraft-dienstag", "aktion:treten:freund@S11~schiesst-0.2", "S11~schiesst"))
        for name, quelle, sichtbar in faelle:
            with self.subTest(film=name):
                c = [x for x in self.ergebnis[name]["cues"] if x["quelle"] == quelle]
                self.assertEqual(len(c), 1, f"{quelle} fehlt")
                soll = anker_zeit(sichtbar, ZEITEN[name]["saetze"]) - self.z["geraeusche"][c[0]["geraeusch"]]["vorlauf"]
                self.assertAlmostEqual(c[0]["t"], soll, delta=0.0011, msg=c[0])
        # Die Schnitte zeigt --liste: der Schnitt auf Brummi liegt genau dort
        name = "008-moebel-haustier"
        r = self.lauf(self.tmp / f"{name}.json", self.tmp / f"{name}.zeiten.json")
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertRegex(r.stdout, r"\n\s+38\.035 s  schnitt\s+abend#27 @S17~ploetzlich\n")
        self.assertRegex(r.stdout, r"\n\s+4\.923 s  weissblitz\s+geburtstag_ben#4 @S03\n")

    def test_wichtige_momente_sind_drin(self):
        cues008 = {(c["geraeusch"], c["quelle"]) for c in self.ergebnis["008-moebel-haustier"]["cues"]}
        self.assertIn(("feuerwerk", "effekt:feuerwerk@S19"), cues008)
        self.assertIn(("blitz_zing", "uebergang:weissblitz@S03"), cues008)
        g009 = [c["geraeusch"] for c in self.ergebnis["009-schwerkraft-dienstag"]["cues"]]
        self.assertIn("platsch", g009)   # alle landen gleichzeitig im Schwimmbad
        self.assertIn("hui", g009)       # die Kinder schweben los
        self.assertLess(self.ergebnis["009-schwerkraft-dienstag"]["cues"][0]["t"], 1.0, "Hook ohne Geräusch")
        self.assertNotIn("uebergang:schnitt", " ".join(c["quelle"] for c in self.ergebnis["008-moebel-haustier"]["cues"]))

    def lauf_neu(self, rel):
        """Ein neues Drehbuch (Kopie) mit seinen echten Satzzeiten – oder überspringen, wenn es fehlt oder gerade
        Fehler hat (es wird woanders bearbeitet)."""
        quelle = STUDIO / rel
        if not quelle.is_file():
            self.skipTest(f"{rel} fehlt")
        ordner = self.tmp / "neu" / Path(rel).stem
        ordner.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(quelle, ordner / quelle.name)
        z = NEUE[rel]
        zeiten = {"saetze": [{"nr": i + 1, "text": t, "start": s, "ende": e} for i, (s, e, t) in enumerate(z["saetze"])],
                  "dauer": z["dauer"]}
        (ordner / "zeiten.json").write_text(json.dumps(zeiten, ensure_ascii=False), encoding="utf-8")
        r = self.lauf(ordner / quelle.name, ordner / "zeiten.json", ordner / "plan.json")
        if r.returncode != 0 and "Fehler im Drehbuch" in r.stderr:
            self.skipTest(f"{rel} hat gerade Fehler im Drehbuch")
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        self.assertNotIn("steht nicht in der Zuordnung", r.stdout)
        e = json.loads((ordner / "plan.json").read_text(encoding="utf-8"))
        self.pruefe_regeln(e)
        return e

    def test_neue_filme_schluesselmomente(self):
        """010, 011 und der Anime-Test: Ihre Schlüsselmomente haben einen passenden eigenen Klang – Atembilder,
        das Geschenk packt sich aus (papier, nicht die Tür), Schläge, Aufladen, Signatur-Attacke, Steinsäulen,
        Landung im Kies, Siegerpose, Faustgruß."""
        faelle = {
            "drehbuecher/010-atemwolken.json": [
                ("schimmer", "effekt:atembild@S04"), ("glitzer", "effekt:atembild@S05"),
                ("magie", "effekt:atembild@S06"), ("kaelte", "effekt:atemstrahl@S17"),
                ("magie", "effekt:atembild@S17"), ("kaelte", "aktion:kraft_hauchen:")],
            "drehbuecher/011-geschenk-nicht-anschauen.json": [
                ("papier", "effekt:oeffnen@0.5"), ("papier", "effekt:oeffnen@S09~Stück"),
                ("papier", "effekt:oeffnen@S18"), ("tada", "effekt:konfetti@S02")],
            "anime/test/blitz-gegen-stein.drehbuch.json": [
                ("knall", "aktion:anime_schlag:grollo@S07"), ("schockwelle", "effekt:anime_druckwelle@S07"),
                ("aufladen", "@S13"), ("strahl", "effekt:anime_dreisprung@S16"), ("stein", "effekt:bewegen@S10"),
                ("plumps", "aktion:umfallen:jaro@S10"), ("tada", "aktion:anime_siegerpose:jaro@S20"),
                ("pling", "effekt:lichtblitz@S21"), ("stein", "effekt:puff@S19")],
        }
        for rel, soll in faelle.items():
            with self.subTest(drehbuch=rel):
                cues = self.lauf_neu(rel)["cues"]
                for geraeusch, quelle in soll:
                    gefunden = [(c["geraeusch"], c["quelle"]) for c in cues]
                    self.assertTrue(any(g == geraeusch and quelle in q for g, q in gefunden),
                                    f"{rel}: {geraeusch} für {quelle} fehlt: {gefunden}")
                if "011" in rel:   # das Geschenk raschelt – kein Tür-Klicken
                    self.assertNotIn("tuer", [c["geraeusch"] for c in cues])
                    self.assertGreaterEqual(sum(c["geraeusch"] == "papier" for c in cues), 5)
                    # Jori wechselt unsichtbar das Kostüm (erscheinen mit "puff": false) – kein Plopp
                    self.assertFalse([c for c in cues if c["quelle"].startswith("aktion:erscheinen:")])

    def test_wusch_am_satzanfang_kommt_in_der_pause(self):
        """Ein Wusch, der genau auf einen Satzanfang fiele (Ortswechsel S05 in 008: Schnitt = erstes Wort), liegt mit
        seinem Höhepunkt 0.08 s vor dem Satz – in der Sprechpause, nicht auf der ersten Silbe. Mitten im Satz
        bleibt er genau auf dem Bild."""
        z = self.z
        cues = {c["quelle"]: c for c in self.ergebnis["008-moebel-haustier"]["cues"]}
        # der Ortswechsel ist ein leises Geräusch und weicht im vollen Film wichtigeren – hier ohne die Nachbarn
        ordner = self.tmp / "ortswechsel"
        db, zeiten = self.kopie("008-moebel-haustier", ordner)
        (ordner / "008-moebel-haustier.toene.json").write_text(json.dumps({"aus": ["aktion:*", "uebergang:*"]}), encoding="utf-8")
        r = self.lauf(db, zeiten, ordner / "plan.json")
        self.assertEqual(r.returncode, 0, r.stderr)
        plan = json.loads((ordner / "plan.json").read_text(encoding="utf-8"))
        cues.update({c["quelle"]: c for c in plan["cues"] if c["quelle"].startswith("ortswechsel:")})
        w = z["geraeusche"]["wusch"]
        self.assertAlmostEqual(cues["ortswechsel:strasse_vorstadt@S05"]["t"], 9.145 - w["satzanfang"] - w["vorlauf"],
                               places=3)
        mitten = cues["effekt:staubwolke@S09~Brummi+0.1"]
        soll = anker_zeit("S09~Brummi+0.1", ZEITEN["008-moebel-haustier"]["saetze"])
        self.assertAlmostEqual(mitten["t"], soll - w["vorlauf"], places=3)
        for g in ("wusch", "wusch_lang", "hui"):
            self.assertTrue(0 < z["geraeusche"][g].get("satzanfang", 0) <= 0.12, g)
        self.assertNotIn("satzanfang", z["geraeusche"]["knall"], "Schläge bleiben genau auf dem Bild")

    def test_laenge_passt_zu_den_geraeuschen(self):
        """laenge in der Zuordnung = längste der ersten Varianten aus studio/ton/geraeusche.py (für „ausklang“)."""
        sys.dont_write_bytecode = True
        sys.path.insert(0, str(STUDIO / "ton"))
        try:
            import geraeusche
        except Exception as e:  # numpy fehlt oder die Datei wird gerade umgebaut
            self.skipTest(f"studio/ton/geraeusche.py nicht ladbar: {e}")
        finally:
            sys.path.remove(str(STUDIO / "ton"))
        for g, o in self.z["geraeusche"].items():
            laengen = [len(geraeusche.erzeuge(g, v)) / geraeusche.RATE for v in range(4)]
            self.assertGreaterEqual(o["laenge"] + 0.01, max(laengen), g)
            self.assertLess(o["laenge"], max(laengen) + 0.3, g)
            self.assertLessEqual(o.get("ausklang", 0), o["laenge"], g)

    def test_ende_schicht_und_luecke_in_den_neuen_filmen(self):
        """Anime: die Spieluhr 1.9 s nach dem letzten Satz klänge nur noch 0.5 s – sie fällt weg (statt nach zwei Tönen
        abgeschnitten zu werden). 011: das Tada liegt genau auf dem Konfetti (zusammen mit dem Papier-Reißen),
        nicht 0.5 s später schon im Bild von Oma; die lange stille Strecke (Sonnenbrillen, rückwärts laufen)
        bekommt einen leisen Wusch auf einem Schnitt."""
        anime = self.lauf_neu("anime/test/blitz-gegen-stein.drehbuch.json")
        self.assertNotIn("effekt:noten@S21+1.9", [c["quelle"] for c in anime["cues"]])
        e = self.lauf_neu("drehbuecher/011-geschenk-nicht-anschauen.json")
        saetze = NEUE["drehbuecher/011-geschenk-nicht-anschauen.json"]["saetze"]
        tada = [c for c in e["cues"] if c["quelle"] == "effekt:konfetti@S02~anschaut"]
        self.assertEqual(len(tada), 1)
        self.assertAlmostEqual(tada[0]["t"], anker_zeit("S02~anschaut", saetze), places=3)
        self.assertIn("effekt:oeffnen@S02~anschaut-0.1", [c["quelle"] for c in e["cues"]], "Papier bleibt dabei")
        self.assertLess(tada[0]["t"] + 0.3, 5.217, "vor dem Schnitt zu Oma")
        luecke = [c for c in e["cues"] if c["quelle"].startswith("schnitt:luecke@")]
        self.assertEqual([c["geraeusch"] for c in luecke], ["wusch"])
        self.assertLessEqual(luecke[0]["staerke"], 0.35)
        zeiten = [0.0] + [c["t"] for c in e["cues"]] + [e["dauer"]]
        self.assertLess(max(b - a for a, b in pairwise(zeiten)), 7.0, "keine lange Strecke ohne Geräusch")

    def test_ziel_vorrang_und_nicht_in_der_zuordnung(self):
        """Regeln sehen das Ziel eines Effekts (requisit_typ, koerper), {"nicht": […]} und "vorrang" – und eine
        falsche Angabe gibt eine klare Meldung."""
        z = self.z
        oeffnen = regeln(z["effekte"]["oeffnen"])
        self.assertLessEqual({"papier", "tuer"}, {r["geraeusch"] for r in oeffnen})
        # 008: die Tiefkühltruhe geht mit der Tür-Regel auf, nicht mit Papier
        self.assertIn(("tuer", "effekt:oeffnen@S13+0.1"),
                      {(c["geraeusch"], c["quelle"]) for c in self.ergebnis["008-moebel-haustier"]["cues"]})
        for kaputt, meldung in (({"wenn": {"requisit_typ": {"nur": ["x"]}}, "geraeusch": "pling"}, "als Objekt nur"),
                                ({"geraeusch": "pling", "vorrang": 9}, "vorrang: Zahl von -3 bis 3")):
            with self.subTest(regel=kaputt):
                z2 = json.loads(json.dumps(z))
                z2["effekte"]["sterne"] = kaputt
                datei = self.tmp / "zuordnung-kaputt.json"
                datei.write_text(json.dumps(z2, ensure_ascii=False), encoding="utf-8")
                name = "008-moebel-haustier"
                r = self.lauf(self.tmp / f"{name}.json", self.tmp / f"{name}.zeiten.json", None,
                              "--zuordnung", str(datei))
                self.assertEqual(r.returncode, 1)
                self.assertIn(meldung, r.stderr)

    def test_alle_drehbuecher(self):
        """Jedes Drehbuch in studio/drehbuecher/ (als Kopie, Satzzeiten geschätzt): läuft, hält die Regeln ein, und
        jeder benutzte Effekt und jede Aktion ist in der Zuordnung entschieden. Hat ein Drehbuch gerade Fehler
        (es wird woanders bearbeitet), wird es übersprungen."""
        ordner = self.tmp / "alle"
        ordner.mkdir(exist_ok=True)
        dateien = sorted(p for p in DREHBUECHER.glob("*.json") if not p.name.endswith(".toene.json"))
        self.assertGreaterEqual(len(dateien), 3)
        for p in dateien:
            with self.subTest(drehbuch=p.name):
                shutil.copyfile(p, ordner / p.name)
                r = subprocess.run(["node", str(TOENE), "--drehbuch", str(ordner / p.name), "--out", str(ordner / "plan.json")],
                                   cwd=ROOT, capture_output=True, text=True, encoding="utf-8", timeout=180, check=False)
                if r.returncode != 0 and "Fehler im Drehbuch" in r.stderr:
                    self.skipTest(f"{p.name} hat gerade Fehler im Drehbuch")
                self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
                self.assertNotIn("steht nicht in der Zuordnung", r.stdout)
                self.pruefe_regeln(json.loads((ordner / "plan.json").read_text(encoding="utf-8")))

    def test_gleiches_ergebnis_bei_jedem_lauf(self):
        name = "009-schwerkraft-dienstag"
        db, zeiten = self.tmp / f"{name}.json", self.tmp / f"{name}.zeiten.json"
        r = self.lauf(db, zeiten, self.tmp / "nochmal.json")
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertEqual((self.tmp / "nochmal.json").read_bytes(), (self.tmp / f"{name}.plan.json").read_bytes())

    def test_korrektur_datei(self):
        name = "008-moebel-haustier"
        ordner = self.tmp / "korrektur"
        db, zeiten = self.kopie(name, ordner)
        korrektur = {"aus": ["effekt:platsch@S10+1.9", "wusch*"],
                     "dazu": [{"zeit": "S05+0.3", "geraeusch": "pling", "staerke": 0.8},
                              {"von": "S12", "bis": "S14", "geraeusch": "regen_teppich", "staerke": 0.4},
                              {"von": "S03", "bis": "S03+0.5", "geraeusch": "weltraum_teppich"}],
                     "musik": "gemuetlich"}
        (ordner / f"{name}.toene.json").write_text(json.dumps(korrektur), encoding="utf-8")
        r = self.lauf(db, zeiten, ordner / "plan.json")
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        self.assertIn("Korrektur:", r.stdout)
        e = json.loads((ordner / "plan.json").read_text(encoding="utf-8"))
        self.pruefe_regeln(e, name)
        self.assertNotIn("effekt:platsch@S10+1.9", [c["quelle"] for c in e["cues"]])
        self.assertEqual([c for c in e["cues"] if c["geraeusch"].startswith("wusch")], [])
        dazu = [c for c in e["cues"] if c["quelle"].startswith("dazu:")]
        self.assertEqual(dazu, [{"t": 9.445, "geraeusch": "pling", "staerke": 0.8, "quelle": "dazu:pling@S05+0.3"}])
        # „zeit“ ist der sichtbare Moment: ein Wusch von Hand wird wie die automatischen vorgezogen (Treffpunkt;
        # am Satzanfang liegt sein Höhepunkt in der Sprechpause)
        (ordner / f"{name}.toene.json").write_text(json.dumps({"dazu": [
            {"zeit": "S05", "geraeusch": "wusch"}, {"zeit": "S03+1.15", "geraeusch": "wusch_lang"}],
            "aus": ["ortswechsel:*", "kamera:*"]}), encoding="utf-8")
        self.assertEqual(self.lauf(db, zeiten, ordner / "plan-wusch.json").returncode, 0)
        plan_wusch = json.loads((ordner / "plan-wusch.json").read_text(encoding="utf-8"))
        hand = {c["quelle"]: c["t"] for c in plan_wusch["cues"] if c["quelle"].startswith("dazu:")}
        w, wl = self.z["geraeusche"]["wusch"], self.z["geraeusche"]["wusch_lang"]
        self.assertAlmostEqual(hand["dazu:wusch@S05"], 9.145 - w["satzanfang"] - w["vorlauf"], places=3)
        self.assertAlmostEqual(hand["dazu:wusch_lang@S03+1.15"], 4.923 + 1.15 - wl["vorlauf"], places=3)
        self.assertIn({"von": 26.468, "bis": 30.214, "geraeusch": "regen_teppich", "staerke": 0.4,
                       "quelle": "dazu:regen_teppich@S12"}, e["teppiche"])
        self.assertIn({"von": 4.923, "bis": 5.423, "geraeusch": "weltraum_teppich", "staerke": 0.4,
                       "quelle": "dazu:weltraum_teppich@S03"}, e["teppiche"], "kurzer Teppich von Hand bleibt drin")
        self.assertEqual(e["musik_vorschlag"], "gemuetlich")
        # ohne Korrektur: wie das normale Ergebnis
        r = self.lauf(db, zeiten, ordner / "ohne.json", "--ohne-korrektur")
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertEqual(json.loads((ordner / "ohne.json").read_text(encoding="utf-8")), self.ergebnis[name])
        # Musik ganz aus
        (ordner / f"{name}.toene.json").write_text(json.dumps({"musik": "aus"}), encoding="utf-8")
        self.assertEqual(self.lauf(db, zeiten, ordner / "aus.json").returncode, 0)
        self.assertEqual(json.loads((ordner / "aus.json").read_text(encoding="utf-8"))["musik_vorschlag"], "aus")

    def test_falsche_korrektur_gibt_klare_fehler(self):
        name = "008-moebel-haustier"
        ordner = self.tmp / "falsch"
        db, zeiten = self.kopie(name, ordner)
        faelle = [({"dazu": [{"zeit": "S05", "geraeusch": "quietschente"}]}, "kein vereinbartes Geräusch"),
                  ({"dazu": [{"zeit": "S99", "geraeusch": "pling"}]}, "Satz 99 gibt es nicht"),
                  ({"musik": "rock"}, "Stimmung"),
                  ({"aus": "wusch"}, "Liste von Mustern"),
                  ({"lauter": 2}, "unbekanntes Feld"),
                  ({"dazu": [{"von": "S03", "geraeusch": "regen_teppich"}]}, "braucht \"von\" und \"bis\"")]
        for inhalt, text in faelle:
            with self.subTest(korrektur=inhalt):
                (ordner / f"{name}.toene.json").write_text(json.dumps(inhalt), encoding="utf-8")
                r = self.lauf(db, zeiten, ordner / "plan.json")
                self.assertEqual(r.returncode, 1, r.stdout)
                self.assertIn("Korrektur-Datei", r.stderr)
                self.assertIn(text, r.stderr)

    def test_wetter_wird_teppich_ueber_von_bis(self):
        name = "008-moebel-haustier"

        def wetter(db):
            szenen = {s["id"]: s for s in db["szenen"]}
            szenen["hitze"].setdefault("effekte", []).append({"typ": "regen", "von": "S09", "bis": "S10"})
            szenen["held"].setdefault("effekte", []).append({"typ": "schnee", "von": "S19"})   # länger als die Szene

        db, zeiten = self.kopie(name, self.tmp / "wetter", wetter)
        r = self.lauf(db, zeiten, self.tmp / "wetter" / "plan.json")
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        e = json.loads((self.tmp / "wetter" / "plan.json").read_text(encoding="utf-8"))
        self.pruefe_regeln(e, name)
        teppiche = {(t["geraeusch"], t["von"], t["bis"]) for t in e["teppiche"]}
        self.assertIn(("regen_teppich", 18.01, 20.985), teppiche)
        self.assertIn(("schnee_teppich", 42.117, 44.109), teppiche, "Schnee endet mit seiner Szene (S20)")

    def test_aufruf(self):
        r = subprocess.run(["node", str(TOENE), "--hilfe"], cwd=ROOT, capture_output=True, text=True, timeout=60,
                           check=False)
        self.assertEqual(r.returncode, 0)
        self.assertIn("--drehbuch", r.stdout)
        r = subprocess.run(["node", str(TOENE), "--drehbuch", "x.json"], cwd=ROOT, capture_output=True, text=True,
                           timeout=60, check=False)
        self.assertEqual(r.returncode, 1)
        self.assertIn("--out", r.stderr)
        name = "008-moebel-haustier"
        r = self.lauf(self.tmp / f"{name}.json", self.tmp / f"{name}.zeiten.json")
        self.assertEqual(r.returncode, 0, r.stderr)
        for teil in ("Schnitte (", "Geräusche (", "Weggelassen (", "Teppiche (", "Musik: "):
            self.assertIn(teil, r.stdout)


if __name__ == "__main__":
    unittest.main(verbosity=2)
