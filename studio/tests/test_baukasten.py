#!/usr/bin/env python3
"""Offline-Test für den Baukasten des Skills roblox-szenen (nur Python-Standardbibliothek, ohne Netzwerk).

Aufruf (im Repository-Ordner):  python3 studio/tests/test_baukasten.py

Der Baukasten (7 Roblox-Skripte) steckt dreimal im Skill – für die drei Wege der Installation:
  skills/roblox-szenen/luau/*.luau        Weg A „Laden“: das Snippet installieren holt sie von GitHub
  skills/roblox-szenen/Baukasten.rbxmx    Weg B „Datei“: Insert from File… und das Snippet einsortieren
  references/baukasten.md, Teil 3.1–3.7   Weg C „Abtippen“: das Snippet quelltext
Alle drei werden außerhalb des Repositorys aus einer Quelle erzeugt. Dieser Test prüft, dass sie gleich sind
und zu den Prüfsummen im Snippet kontrolle, zu den Tabellen der Snippets installieren, einsortieren und
kontrolle, zu den Download-Links und zum Inhaltsverzeichnis (Zeilennummern) von baukasten.md passen.
"""
import re
import shutil
import subprocess
import unittest
import xml.etree.ElementTree as ET
import zlib
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
SKILL = REPO / "skills" / "roblox-szenen"
LUAU = SKILL / "luau"
RBXMX = SKILL / "Baukasten.rbxmx"
DOKU = SKILL / "references" / "baukasten.md"
GITHUB = "aloliolilil3-svg/youtube-agent-skill"
PAKET = "Baukasten-Paket"

# Datei in luau/, Ort in Studio, Name, Klasse – dagegen wird alles geprüft
SKRIPTE = [
    ("Hilfen.luau", "ReplicatedStorage.Baukasten", "Hilfen", "ModuleScript"),
    ("Licht.luau", "ReplicatedStorage.Baukasten", "Licht", "ModuleScript"),
    ("Drehbuch.luau", "ReplicatedStorage.Baukasten", "Drehbuch", "ModuleScript"),
    ("Effekte.luau", "ReplicatedStorage.Baukasten", "Effekte", "ModuleScript"),
    ("Werkzeug.luau", "ReplicatedStorage.Baukasten", "Werkzeug", "ModuleScript"),
    ("Regie.server.luau", "ServerScriptService", "Regie", "Script"),
    ("Kamera.client.luau", "StarterPlayer.StarterPlayerScripts", "Kamera", "LocalScript"),
]
VIER_TEXTE = re.compile(r'\{ "([^"]*)", "([^"]*)", "([^"]*)", "([^"]*)" \}')


def pruefsumme(daten: bytes) -> int:
    """Wie im Snippet kontrolle: Adler-32 über alle Bytes außer Leerzeichen, Tab, LF und CR."""
    a, b = 1, 0
    for c in daten:
        if c not in (32, 9, 10, 13):
            a = (a + c) % 65521
            b = (b + a) % 65521
    return b * 65536 + a


def doku_bloecke(text: str) -> list:
    """(Überschrift davor, Code) für jeden ```lua-Block der Referenz."""
    bloecke, ueberschrift, code = [], None, None
    for zeile in text.split("\n"):
        if code is not None:
            if zeile.startswith("```"):
                bloecke.append((ueberschrift, "\n".join(code) + "\n"))
                code = None
            else:
                code.append(zeile)
        elif zeile.startswith("```lua"):
            code = []
        elif re.match(r"#{2,4} ", zeile):
            ueberschrift = zeile
    return bloecke


def ueberschriften(text: str) -> list:
    """(Zeilennummer, Titel) aller Überschriften ## bis #### außerhalb von Code-Blöcken."""
    ergebnis, drin = [], False
    for nr, zeile in enumerate(text.split("\n"), 1):
        if zeile.startswith("```"):
            drin = not drin
        elif not drin and re.match(r"#{2,4} ", zeile):
            ergebnis.append((nr, zeile.lstrip("#").strip()))
    return ergebnis


class BaukastenTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.doku = DOKU.read_text(encoding="utf-8")
        cls.bloecke = doku_bloecke(cls.doku)
        cls.dateien = {d: (LUAU / d).read_bytes() for d, *_ in SKRIPTE if (LUAU / d).is_file()}

    def snippet(self, name: str) -> str:
        treffer = [code for kopf, code in self.bloecke if kopf and re.match(r"#### 3\.8\.\d+ " + name + r"\b", kopf)]
        self.assertEqual(len(treffer), 1, f"Snippet {name} in baukasten.md")
        return treffer[0]

    def test_luau_ordner_hat_genau_die_sieben_dateien(self):
        self.assertEqual(sorted(p.name for p in LUAU.iterdir()), sorted(d for d, *_ in SKRIPTE))
        for datei, daten in self.dateien.items():
            with self.subTest(datei=datei):
                text = daten.decode("utf-8")
                self.assertNotIn("\r", text)
                self.assertTrue(text.endswith("\n"))
                self.assertNotIn("]===]", text, "passt sonst nicht in das Snippet quelltext (Weg C)")

    def test_luau_dateien_gleich_den_quelltexten_in_teil_3(self):
        for datei, ort, name, klasse in SKRIPTE:
            with self.subTest(datei=datei):
                kopf = re.compile(r"### 3\.\d+ " + re.escape(f"{ort}.{name} ({klasse}, ") + r"(\d+) Zeilen\)$")
                treffer = [(k, code) for k, code in self.bloecke if k and kopf.match(k)]
                self.assertEqual(len(treffer), 1, f"Abschnitt für {ort}.{name}")
                k, code = treffer[0]
                text = self.dateien[datei].decode("utf-8")
                self.assertEqual(code, text, f"{datei} weicht vom Block in baukasten.md ab")
                self.assertEqual(int(kopf.match(k).group(1)), text.count("\n"), "Zeilenzahl in der Überschrift")
                erste = text.split("\n", 1)[0]
                self.assertIn(f"{ort}.{name} ({klasse})", erste, "Kopfzeile (prüft installieren)")
                self.assertIn("Baukasten 1.0", erste)

    def test_pruefsummen_im_snippet_kontrolle(self):
        soll = {(o, n, k): int(s) for o, n, k, s in
                re.findall(r'\{ "([^"]+)", "([^"]+)", "([^"]+)", (\d+) \}', self.snippet("kontrolle"))}
        self.assertEqual(set(soll), {(o, n, k) for _, o, n, k in SKRIPTE}, "Tabelle SOLL in kontrolle")
        for datei, ort, name, klasse in SKRIPTE:
            with self.subTest(datei=datei):
                daten = self.dateien[datei]
                ohne_leerraum = bytes(c for c in daten if c not in (32, 9, 10, 13))
                self.assertEqual(pruefsumme(daten), zlib.adler32(ohne_leerraum))
                self.assertEqual(soll[(ort, name, klasse)], pruefsumme(daten), f"Prüfsumme von {datei}")

    def test_installieren_laedt_genau_diese_dateien(self):
        code = self.snippet("installieren")
        adresse = re.search(r'local ADRESSE = "([^"]+)"', code).group(1)
        pfad = LUAU.relative_to(REPO).as_posix()
        self.assertEqual(adresse, f"https://raw.githubusercontent.com/{GITHUB}/main/{pfad}/")
        for erwaehnt in re.findall(r"https://raw\.githubusercontent\.com/\S*?/luau/", self.doku):
            self.assertEqual(erwaehnt, adresse, "Adresse im Text von baukasten.md")
        tabelle = VIER_TEXTE.findall(code)
        self.assertEqual(tabelle, [tuple(s) for s in SKRIPTE], "Tabelle DATEIEN in installieren")
        for datei, *_ in tabelle:
            self.assertTrue((LUAU / datei).is_file(), datei)

    def test_rbxmx_baum_und_quelltexte(self):
        roh = RBXMX.read_bytes()
        self.assertNotIn(b"\r", roh)
        self.assertNotIn(b"AttributesSerialize", roh, "keine Attribute in der Datei")
        wurzel = ET.fromstring(roh)
        self.assertEqual((wurzel.tag, wurzel.get("version")), ("roblox", "4"))
        referenten = [el.get("referent") for el in wurzel.iter("Item")]
        self.assertEqual(len(referenten), len(set(referenten)), "Referenten eindeutig")

        def baum(el):
            props = {p.get("name"): p for p in el.find("Properties")}
            self.assertEqual(props["Name"].tag, "string")
            if "Source" in props:
                self.assertEqual(set(props), {"Name", "Source"})
                self.assertEqual(props["Source"].tag, "ProtectedString")
                inhalt = props["Source"].text or ""
            else:
                self.assertEqual(set(props), {"Name"})
                inhalt = None
            return (el.get("class"), props["Name"].text, inhalt, [baum(k) for k in el.findall("Item")])

        texte = {name: self.dateien[datei].decode("utf-8") for datei, _, name, _ in SKRIPTE}
        module = [("ModuleScript", n, texte[n], []) for _, o, n, _ in SKRIPTE if o == "ReplicatedStorage.Baukasten"]
        andere = [(k, n, texte[n], []) for _, o, n, k in SKRIPTE if o != "ReplicatedStorage.Baukasten"]
        erwartet = [("Folder", PAKET, None, [("Folder", "Baukasten", None, module)] + andere)]
        self.assertEqual([baum(el) for el in wurzel.findall("Item")], erwartet)
        self.assertEqual(roh.count(b'<ProtectedString name="Source"><![CDATA['), 7, "Quelltexte als CDATA")

    def test_einsortieren_passt_zur_datei(self):
        code = self.snippet("einsortieren")
        self.assertEqual(re.search(r'local PAKET = "([^"]+)"', code).group(1), PAKET)
        erwartet = [("Baukasten" if o == "ReplicatedStorage.Baukasten" else "", o, n, k) for _, o, n, k in SKRIPTE]
        self.assertEqual(VIER_TEXTE.findall(code), erwartet, "Tabelle TEILE in einsortieren")
        oben = ET.parse(RBXMX).getroot().find("Item")
        for ordner, _, name, klasse in erwartet:
            with self.subTest(name=name):
                el = oben
                for teil in ([ordner] if ordner else []) + [name]:
                    el = next(k for k in el.findall("Item") if k.find("Properties/string[@name='Name']").text == teil)
                self.assertEqual(el.get("class"), klasse)

    def test_inhaltsverzeichnis_zeilennummern(self):
        zeilen = self.doku.split("\n")
        start = zeilen.index("| Abschnitt | ab Zeile |")
        eintraege = []
        for zeile in zeilen[start + 2:]:
            m = re.fullmatch(r"\| (.+) \| (\d+) \|", zeile)
            if not m:
                break
            eintraege.append((int(m.group(2)), m.group(1).strip("*")))
        self.assertGreater(len(eintraege), 40)
        for nr, titel in eintraege:
            with self.subTest(abschnitt=titel):
                self.assertRegex(zeilen[nr - 1], r"^#{2,4} ")
                self.assertEqual(zeilen[nr - 1].lstrip("#").strip(), titel)
        self.assertEqual(eintraege, ueberschriften(self.doku), "jede Überschrift steht im Inhaltsverzeichnis")

    def test_download_links_zeigen_auf_die_datei(self):
        ziel = RBXMX.relative_to(REPO).as_posix()
        muster = re.compile(r"https://github\.com/" + re.escape(GITHUB) + r"/(?:blob|raw)/main/(\S+?\.rbxmx)")
        for datei in (SKILL / "SKILL.md", DOKU, REPO / "studio" / "szenen" / "ANLEITUNG.md"):
            with self.subTest(datei=datei.name):
                links = muster.findall(datei.read_text(encoding="utf-8"))
                self.assertTrue(links, "Link zur Baukasten-Datei fehlt")
                self.assertEqual(set(links), {ziel})

    def test_neue_dateien_nicht_in_gitignore(self):
        if shutil.which("git") is None or not (REPO / ".git").exists():
            self.skipTest("kein Git-Repository")
        pfade = [RBXMX] + [LUAU / d for d, *_ in SKRIPTE]
        r = subprocess.run(["git", "check-ignore", "-v", *map(str, pfade)], cwd=REPO, capture_output=True, text=True)
        self.assertEqual(r.returncode, 1, "ignoriert: " + r.stdout)


if __name__ == "__main__":
    unittest.main(verbosity=2)
