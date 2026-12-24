#!/usr/bin/env python3
"""Offline-Test für studio/queue.py (Warteschlange, Studio-Reservierungen, Satz-Zeiten).

Aufruf (im Repository-Ordner):  python3 studio/tests/test_queue.py

queue.py läuft als Kopie in einem Temp-Ordner mit eigenen Geschichten, published.json,
config.json und aufnahmen/ – die echten Dateien im Repository bleiben unberührt.
Optional: STUDIO_TIMINGS_REF=<Datei> vergleicht `queue.py --timings alle` für die echten
Geschichten mit dieser älteren Ausgabe: gleiche Geschichten, Wortzahlen, Satznummern und Satztexte
(darauf bauen die Szenen-Pläne auf). Die Sekunden selbst werden nicht verglichen – die Schätzung
folgt seit 19.12.2026 der gemessenen kostenlosen Stimme mit Satzpause aus config.json.
"""
import importlib.util
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

STUDIO = Path(__file__).resolve().parents[1]
NOW = datetime.now(timezone.utc)

LIFT = ("Du steckst im Aufzug fest. Was jetzt? Erstens: Ruhig bleiben. Ein Aufzug ist nicht luftdicht, dir geht "
        "die Luft nicht aus. Und er stürzt auch nicht einfach ab, dafür gibt es mehrere Sicherheitsbremsen. "
        "Zweitens: Drück den Notruf-Knopf, meistens eine gelbe Glocke, und halte ihn ein paar Sekunden gedrückt. "
        "Darüber erreichst du jemanden, der Hilfe schickt. Drittens: Wenn das nicht geht, ruf die 112 an und sag "
        "genau, in welchem Gebäude du bist. Und ganz wichtig: Versuch niemals, die Türen aufzustemmen oder "
        "rauszuklettern. Genau dabei passieren die meisten Unfälle. Warte, bis Hilfe kommt. Speicher dir das "
        "Video für den Notfall.")
LIFT_TIMINGS = """\
=== studio/stories/006-lift-stecken.json | 99 Wörter | Sprechzeit ca. 33.9 s | Szene (nach der Klappe) ca. 34.5 s
Titel: Was tun, wenn du im Aufzug stecken bleibst? 🛗 | Hook (oben, 0–3 s): Du steckst im Aufzug fest
  S01   0.0–  1.2 s | Du steckst im Aufzug fest.
  S02   1.6–  2.1 s | Was jetzt?
  S03   2.5–  2.9 s | Erstens:
  S04   3.3–  3.9 s | Ruhig bleiben.
  S05   4.3–  7.0 s | Ein Aufzug ist nicht luftdicht, dir geht die Luft nicht aus.
  S06   7.4– 10.8 s | Und er stürzt auch nicht einfach ab, dafür gibt es mehrere Sicherheitsbremsen.
  S07  11.2– 11.7 s | Zweitens:
  S08  12.1– 16.3 s | Drück den Notruf-Knopf, meistens eine gelbe Glocke, und halte ihn ein paar Sekunden gedrückt.
  S09  16.7– 18.9 s | Darüber erreichst du jemanden, der Hilfe schickt.
  S10  19.3– 19.8 s | Drittens:
  S11  20.2– 23.7 s | Wenn das nicht geht, ruf die 112 an und sag genau, in welchem Gebäude du bist.
  S12  24.1– 24.9 s | Und ganz wichtig:
  S13  25.3– 28.0 s | Versuch niemals, die Türen aufzustemmen oder rauszuklettern.
  S14  28.4– 30.2 s | Genau dabei passieren die meisten Unfälle.
  S15  30.6– 31.8 s | Warte, bis Hilfe kommt.
  S16  32.2– 33.8 s | Speicher dir das Video für den Notfall.

"""


def story(title, studio=None, text="Ein Satz. Noch ein Satz."):
    data = {"title": title, "hook": "Hook", "text": text, "description": "Frage?",
            "hashtags": ["#roblox", "#a", "#b"]}
    if studio is not None:
        data["studio"] = studio
    return data


def iso(hours_ago):
    return (NOW - timedelta(hours=hours_ago)).replace(microsecond=0).isoformat().replace("+00:00", "Z")


class QueueTest(unittest.TestCase):
    def setUp(self):
        self.root = Path(tempfile.mkdtemp(prefix="studio-queue-test-"))
        self.studio = self.root / "studio"
        (self.studio / "stories").mkdir(parents=True)
        shutil.copy2(STUDIO / "queue.py", self.studio / "queue.py")
        self.write("studio/config.json", {"queue_min": 3, "max_seconds": 59})
        self.write("studio/published.json", [])

    def tearDown(self):
        shutil.rmtree(self.root, ignore_errors=True)

    def write(self, rel, data):
        path = self.root / rel
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(data if isinstance(data, str) else json.dumps(data, ensure_ascii=False), encoding="utf-8")
        return path

    def recording(self, name):
        path = self.root / "aufnahmen" / name
        path.parent.mkdir(exist_ok=True)
        path.write_bytes(b"\0" * 16)

    def run_queue(self, *args):
        return subprocess.run([sys.executable, "-B", str(self.studio / "queue.py"), *args],
                              capture_output=True, text=True, cwd=self.root)

    def state(self):
        r = self.run_queue("--json")
        self.assertEqual(r.returncode, 0, r.stderr)
        return json.loads(r.stdout)

    def standard_queue(self):
        self.write("studio/stories/001-eins.json", story("Eins", studio=True))
        self.write("studio/stories/002-zwei.json", story("Zwei"))
        self.write("studio/stories/003-drei.json", story("Drei", studio=True))
        self.write("studio/stories/004-vier.json", story("Vier"))
        self.write("studio/stories/005-fuenf.json", story("Fünf", studio=False))
        self.write("studio/published.json", [
            {"story": "studio/stories/004-vier.json", "video_id": "v4", "title": "Vier",
             "uploaded_at": iso(30), "privacy": "private"}])

    # ------------------------------------------------------------ Status und Reihenfolge
    def test_recording_has_priority(self):
        self.standard_queue()
        self.recording("003 Aufnahme.mp4")
        s = self.state()
        status = {e["nummer"]: e["status"] for e in s["unveroeffentlicht"]}
        self.assertEqual(status, {"001": "reserviert", "002": "bereit", "003": "aufnahme", "005": "bereit"})
        self.assertEqual(s["naechste"]["story"], "studio/stories/003-drei.json")
        self.assertEqual(s["naechste"]["aufnahme"], "aufnahmen/003 Aufnahme.mp4")
        self.assertEqual(s["nutzbar"], 3)
        self.assertEqual(s["neue_geschichten_noetig"], 0)
        self.assertEqual(s["wartend"], ["001"])
        self.assertEqual(s["naechste_freie_nummer"], "006")
        text = self.run_queue().stdout
        self.assertIn("  001  reserviert – wartet auf Aufnahme", text)
        self.assertIn("  003  Aufnahme vorhanden", text)
        self.assertIn("Nächste Geschichte: studio/stories/003-drei.json", text)
        self.assertIn("Aufnahme dafür: aufnahmen/003 Aufnahme.mp4", text)
        self.assertIn("Reserviert, warten auf Aufnahme: 001", text)
        self.assertNotIn("004-vier", text)

    def test_without_recordings_lowest_unreserved(self):
        self.standard_queue()
        s = self.state()
        self.assertEqual(s["naechste"]["story"], "studio/stories/002-zwei.json")
        self.assertIsNone(s["naechste"]["aufnahme"])
        self.assertEqual(s["nutzbar"], 2)                 # 002 und 005
        self.assertEqual(s["neue_geschichten_noetig"], 1)  # queue_min 3 − 2
        self.assertEqual(s["wartend"], ["001", "003"])
        self.assertIn("Aufnahme dafür: keine (Video mit Gameplay)", self.run_queue().stdout)

    def test_all_reserved_no_next(self):
        self.write("studio/stories/001-eins.json", story("Eins", studio=True))
        self.write("studio/stories/002-zwei.json", story("Zwei", studio=True))
        s = self.state()
        self.assertIsNone(s["naechste"])
        self.assertEqual(s["nutzbar"], 0)
        self.assertEqual(s["neue_geschichten_noetig"], 3)
        self.assertEqual(s["naechste_freie_nummer"], "003")
        self.assertIn("Nächste Geschichte: keine", self.run_queue().stdout)

    def test_unreserved_story_with_recording_comes_first(self):
        self.standard_queue()
        self.recording("005.mov")
        s = self.state()
        self.assertEqual(s["naechste"]["nummer"], "005")
        self.assertEqual(s["naechste"]["aufnahme"], "aufnahmen/005.mov")

    def test_queue_min_from_config(self):
        self.standard_queue()
        self.write("studio/config.json", {"queue_min": 5})
        self.assertEqual(self.state()["neue_geschichten_noetig"], 3)
        self.write("studio/config.json", {"queue_min": 1})
        self.assertEqual(self.state()["neue_geschichten_noetig"], 0)
        (self.studio / "config.json").unlink()
        self.assertEqual(self.state()["queue_min"], 3)

    def test_empty_repository(self):
        s = self.state()
        self.assertEqual((s["naechste"], s["naechste_freie_nummer"], s["neue_geschichten_noetig"]), (None, "001", 3))
        self.assertIn("Noch kein Upload.", self.run_queue().stdout)

    # ------------------------------------------------------------ Wunsch-Reihenfolge, alt, Drehbücher
    def alt_queue(self):
        old = dict(story("Eins"), alt=True)
        self.write("studio/stories/001-eins.json", old)
        self.write("studio/stories/002-zwei.json", dict(story("Zwei", studio=True), alt=True))
        self.write("studio/stories/003-drei.json", story("Drei"))
        self.write("studio/stories/004-vier.json", story("Vier"))
        self.write("studio/stories/005-fuenf.json", dict(story("Fünf"), alt=True))
        self.write("studio/stories/006-sechs.json", story("Sechs"))
        self.write("studio/published.json", [
            {"story": "studio/stories/006-sechs.json", "video_id": "v6", "title": "Sechs", "uploaded_at": iso(30)}])

    def test_order_file_then_new_then_alt(self):
        self.alt_queue()
        self.write("studio/reihenfolge.json", ["005-fuenf", "004", "006-sechs"])  # 006: schon veröffentlicht
        self.write("studio/drehbuecher/004-vier.json", {"titel": "x"})
        self.write("studio/drehbuecher/003-anders-benannt.json", {"titel": "x"})
        self.write("studio/drehbuecher/000-demo.json", {"titel": "x"})
        s = self.state()
        order = [e["nummer"] for e in s["unveroeffentlicht"]]
        self.assertEqual(order, ["005", "004", "003", "001", "002"])
        self.assertEqual([e["rang"] for e in s["unveroeffentlicht"]], [1, 2, 3, 4, 5])
        byn = {e["nummer"]: e for e in s["unveroeffentlicht"]}
        self.assertEqual((byn["005"]["wunsch"], byn["004"]["wunsch"], byn["003"]["wunsch"]), (1, 2, None))
        self.assertEqual([n for n in order if byn[n]["alt"]], ["005", "001", "002"])
        self.assertEqual(byn["004"]["drehbuch"], "studio/drehbuecher/004-vier.json")
        self.assertEqual(byn["003"]["drehbuch"], "studio/drehbuecher/003-anders-benannt.json")
        self.assertIsNone(byn["005"]["drehbuch"])
        self.assertEqual(s["naechste"]["nummer"], "005")  # Wunsch des Besitzers gilt auch für alte Geschichten
        self.assertEqual(s["naechste"]["drehbuch"], None)
        self.assertEqual((s["nutzbar"], s["nutzbar_ohne_alt"]), (4, 2))  # 002 wartet auf seine Aufnahme
        self.assertEqual(s["neue_geschichten_noetig"], 1)  # nur neue zählen: 3 − 2
        self.assertEqual(s["wartend"], ["002"])
        self.assertEqual(s["reihenfolge"], ["005-fuenf", "004", "006-sechs"])
        self.assertEqual(s["warnungen"], [])
        text = self.run_queue().stdout
        self.assertIn("davon nutzbar: 4 (ohne „alt“: 2)", text)
        self.assertIn("  005  bereit", text)
        self.assertIn("studio/stories/005-fuenf.json  · Drehbuch: fehlt · Wunsch 1 · alt", text)
        self.assertIn("studio/stories/004-vier.json  · Drehbuch: ja · Wunsch 2", text)
        self.assertIn("  002  reserviert – wartet auf Aufnahme", text)
        self.assertIn("Drehbuch dafür: fehlt – zuerst schreiben", text)
        self.assertLess(text.index("004-vier"), text.index("003-drei"))
        self.assertLess(text.index("003-drei"), text.index("001-eins"))

    def test_without_order_file_new_before_alt(self):
        self.alt_queue()
        s = self.state()
        self.assertEqual([e["nummer"] for e in s["unveroeffentlicht"]], ["003", "004", "001", "005", "002"])
        self.assertEqual(s["naechste"]["nummer"], "003")
        self.recording("005.mp4")  # Aufnahme: zuerst innerhalb der alten, aber nie vor neuen Geschichten
        s = self.state()
        self.assertEqual([e["nummer"] for e in s["unveroeffentlicht"]], ["003", "004", "005", "001", "002"])
        self.write("studio/stories/003-drei.json", dict(story("Drei"), alt=True))
        self.write("studio/stories/004-vier.json", dict(story("Vier"), alt=True))
        s = self.state()
        self.assertEqual(s["naechste"]["nummer"], "005")
        self.assertEqual((s["nutzbar_ohne_alt"], s["neue_geschichten_noetig"]), (0, 3))

    def test_paused_story_is_never_next(self):
        self.alt_queue()
        self.write("studio/stories/003-drei.json", dict(story("Drei"), pause=True))
        self.recording("003.mp4")  # auch mit Aufnahme bleibt sie angehalten
        s = self.state()
        self.assertEqual({e["nummer"]: e["status"] for e in s["unveroeffentlicht"]}["003"], "pause")
        self.assertEqual(s["naechste"]["nummer"], "004")
        self.assertEqual(s["nutzbar_ohne_alt"], 1)

    def test_wished_story_waiting_for_recording_is_skipped(self):
        self.alt_queue()
        self.write("studio/reihenfolge.json", ["002-zwei", "003-drei"])
        s = self.state()
        self.assertEqual([e["nummer"] for e in s["unveroeffentlicht"]][:2], ["002", "003"])
        self.assertEqual(s["naechste"]["nummer"], "003")  # 002 ist reserviert und hat keine Aufnahme
        self.recording("002.mp4")
        self.assertEqual(self.state()["naechste"]["nummer"], "002")

    def test_order_file_problems(self):
        self.alt_queue()
        for content, wanted in (("[kaputt", "kein gültiges JSON"), ('{"008": 1}', "muss eine Liste"),
                                ('["999-gibts-nicht", "003-drei.json", "studio/stories/004-vier.json"]',
                                 "„999-gibts-nicht“")):
            with self.subTest(content=content):
                self.write("studio/reihenfolge.json", content)
                s = self.state()
                self.assertTrue(any(wanted in w for w in s["warnungen"]), s["warnungen"])
        self.assertEqual(s["naechste"]["nummer"], "003")  # „…json“ und Pfade werden erkannt
        self.assertEqual([e["wunsch"] for e in s["unveroeffentlicht"]][:2], [1, 2])

    def test_bad_alt_flag_counts_as_alt(self):
        self.write("studio/stories/001-eins.json", dict(story("Eins"), alt="ja"))
        self.write("studio/stories/002-zwei.json", story("Zwei"))
        s = self.state()
        self.assertEqual(s["naechste"]["nummer"], "002")
        self.assertTrue(any("\"alt\" muss true oder false sein" in w for w in s["warnungen"]))

    def test_handed_over_story_counts_as_published(self):
        self.alt_queue()
        self.write("studio/published.json", [
            {"story": "studio/stories/006-sechs.json", "video_id": "v6", "title": "Sechs", "uploaded_at": iso(30)},
            {"story": "studio/stories/003-drei.json", "title": "Drei", "uploaded_at": iso(2), "video_id": None,
             "uebergeben": True}])
        s = self.state()
        self.assertNotIn("003", [e["nummer"] for e in s["unveroeffentlicht"]])
        self.assertEqual(s["letzter_upload"]["titel"], "Drei")
        self.assertTrue(s["letzter_upload"]["uebergeben"])
        self.assertIsNone(s["letzter_upload"]["video_id"])
        self.assertAlmostEqual(s["letzter_upload"]["vor_stunden"], 2.0, delta=0.15)
        self.assertEqual(s["uebergeben_ohne_video_id"], ["studio/stories/003-drei.json"])
        self.assertEqual(s["naechste"]["nummer"], "004")
        self.assertIn("Drei (dem Besitzer übergeben, noch ohne Video-ID)", self.run_queue().stdout)

    def test_animation_mode_wording(self):
        self.write("studio/config.json", {"queue_min": 3, "modus": "animation"})
        self.write("studio/stories/001-eins.json", story("Eins"))
        self.write("studio/drehbuecher/001-eins.json", {})
        text = self.run_queue().stdout
        self.assertIn("Aufnahme dafür: keine (Video als Animation)", text)
        self.assertIn("Drehbuch dafür: studio/drehbuecher/001-eins.json", text)

    def test_real_repository_flags(self):
        stories = {p.name[:3]: json.loads(p.read_text(encoding="utf-8")) for p in (STUDIO / "stories").glob("*.json")}
        for number in ("001", "002", "003", "004", "005", "006", "007"):
            if number in stories:
                with self.subTest(story=number):
                    self.assertIs(stories[number].get("alt"), True)
        for number in ("001", "006"):  # die Studio-Markierung bleibt, wie sie war
            if number in stories:
                self.assertIs(stories[number].get("studio"), True)
        for number in ("008", "009"):
            if number in stories:
                self.assertNotIn("alt", stories[number])
        path = STUDIO / "reihenfolge.json"
        if path.exists():  # der Besitzer darf die Liste jederzeit ändern – sie muss nur lesbar bleiben
            order = json.loads(path.read_text(encoding="utf-8"))
            self.assertIsInstance(order, list)
            self.assertTrue(all(isinstance(x, str) for x in order), order)
            r = subprocess.run([sys.executable, "-B", str(STUDIO / "queue.py"), "--json"],
                               capture_output=True, text=True, cwd=STUDIO.parent)
            self.assertEqual(r.returncode, 0, r.stderr)
            self.assertFalse([w for w in json.loads(r.stdout)["warnungen"] if "reihenfolge.json" in w])

    # ------------------------------------------------------------ Aufnahmen
    # ------------------------------------------------------------ Englisch und Serien-Teile
    def en_story(self, title, text="One sentence here. Another one follows."):
        return dict(story(title, text=text), sprache="en")

    def test_english_story_replaces_german_one(self):
        self.write("studio/stories/012-uhr.json", story("Uhr"))
        self.write("studio/stories/en/012-uhr.json", self.en_story("Watch"))
        self.write("studio/drehbuecher/012-uhr.json", {})
        self.write("studio/drehbuecher/en/012-uhr.json", {})
        state = self.state()
        self.assertEqual([e["story"] for e in state["unveroeffentlicht"]], ["studio/stories/en/012-uhr.json"])
        self.assertEqual(state["naechste"]["drehbuch"], "studio/drehbuecher/en/012-uhr.json")
        self.assertEqual(state["warnungen"], [])
        # Übergeben zählt, egal in welcher Sprache (gleicher Dateiname)
        self.write("studio/published.json", [{"story": "studio/stories/en/012-uhr.json", "uebergeben": True,
                                              "title": "Watch", "uploaded_at": iso(1)}])
        self.assertEqual(self.state()["unveroeffentlicht"], [])

    def test_series_parts_share_a_number(self):
        for teil in (1, 2, 3):
            self.write(f"studio/stories/en/013-malen-{teil}.json", self.en_story(f"Part {teil}"))
        self.write("studio/drehbuecher/en/013-malen-1.json", {})
        self.write("studio/published.json", [{"story": "studio/stories/en/013-malen-1.json", "uebergeben": True,
                                              "title": "Part 1", "uploaded_at": iso(1)}])
        state = self.state()
        self.assertEqual(state["warnungen"], [])
        self.assertEqual([e["story"][-8:] for e in state["unveroeffentlicht"]], ["n-2.json", "n-3.json"])
        self.assertIsNone(state["naechste"]["drehbuch"])  # nie das Drehbuch eines anderen Teils
        self.assertEqual(state["naechste_freie_nummer"], "014")
        self.write("studio/stories/en/013-anders.json", self.en_story("Other"))
        self.assertIn("Mehrere Geschichten mit der Nummer 013 – bitte umbenennen.", self.state()["warnungen"])

    def test_german_screenplay_fallback_skips_sound_files(self):
        self.write("studio/stories/009-alt.json", story("Alt"))
        self.write("studio/drehbuecher/009-neu.toene.json", {})
        self.assertIsNone(self.state()["naechste"]["drehbuch"])
        self.write("studio/drehbuecher/009-neuer.json", {})
        self.assertEqual(self.state()["naechste"]["drehbuch"], "studio/drehbuecher/009-neuer.json")

    def test_next_number_avoids_idea_numbers(self):
        self.write("studio/stories/013-dreizehn.json", story("A"))
        self.assertEqual(self.state()["naechste_freie_nummer"], "014")
        self.write("studio/stories/en/081-gods-1.json", self.en_story("Gods"))
        self.assertEqual(self.state()["naechste_freie_nummer"], "101")
        self.write("studio/stories/en/101-new.json", self.en_story("New"))
        self.assertEqual(self.state()["naechste_freie_nummer"], "102")

    def test_english_timings(self):
        self.write("studio/stories/en/081-gods-1.json", self.en_story("Gods", "One two three. Four five six seven."))
        out = self.run_queue("--timings", "81", "--json")
        self.assertEqual(out.returncode, 0, out.stderr)
        saetze = json.loads(out.stdout)[0]["saetze"]
        self.assertAlmostEqual(saetze[0]["bis"] - saetze[0]["von"], 3 / 3.3, places=1)
        self.assertAlmostEqual(saetze[1]["bis"] - saetze[1]["von"], 4 / 3.3, places=1)

    def test_recording_names(self):
        for name in ("006.mp4", "006 Aufnahme.MOV", "006-final.webm", "007_take2.mkv", "0061.mp4", "06.mp4",
                     "006.txt", ".006.mp4.5.part", "x006.mp4", "008.MP4"):
            self.recording(name)
        (self.root / "aufnahmen" / "009.mp4").mkdir()
        spec = importlib.util.spec_from_file_location("studio_queue", self.studio / "queue.py")
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        found = {n: sorted(p.name for p in files) for n, files in mod.find_recordings(self.root / "aufnahmen").items()}
        self.assertEqual(found, {"006": ["006 Aufnahme.MOV", "006-final.webm", "006.mp4"],
                                 "007": ["007_take2.mkv"], "008": ["008.MP4"]})

    def test_several_recordings_and_unused(self):
        self.standard_queue()
        self.recording("003.mp4")
        self.recording("003 neu.mp4")
        self.recording("004.mp4")   # schon hochgeladen
        self.recording("099.mp4")   # keine Geschichte
        s = self.state()
        self.assertEqual(s["naechste"]["aufnahme"], "aufnahmen/003.mp4")  # letzte nach Namen
        self.assertTrue(any("Mehrere Aufnahmen für 003" in w for w in s["warnungen"]), s["warnungen"])
        self.assertEqual(s["aufnahmen_ungenutzt"], [
            {"aufnahme": "aufnahmen/004.mp4", "grund": "schon hochgeladen"},
            {"aufnahme": "aufnahmen/099.mp4", "grund": "keine Geschichte mit dieser Nummer"}])

    def test_other_recordings_folder(self):
        self.standard_queue()
        (self.root / "anders").mkdir()
        (self.root / "anders" / "001.mp4").write_bytes(b"\0")
        r = self.run_queue("--json", "--aufnahmen", str(self.root / "anders"))
        self.assertEqual(json.loads(r.stdout)["naechste"]["nummer"], "001")

    # ------------------------------------------------------------ letzter Upload, Fehler
    def test_last_upload(self):
        self.standard_queue()
        self.write("studio/published.json", [
            {"story": "studio/stories/004-vier.json", "video_id": "v4", "title": "Vier", "uploaded_at": iso(30)},
            {"story": "studio/stories/002-zwei.json", "video_id": "v2", "title": "Zwei 😳", "uploaded_at": iso(5)}])
        s = self.state()
        self.assertEqual(s["letzter_upload"]["titel"], "Zwei 😳")
        self.assertAlmostEqual(s["letzter_upload"]["vor_stunden"], 5.0, delta=0.15)
        self.assertNotIn("002", [e["nummer"] for e in s["unveroeffentlicht"]])
        self.assertRegex(self.run_queue().stdout, r"Letzter Upload vor (4\.9|5\.0|5\.1) h: Zwei 😳")

    def test_broken_published_json_fails(self):
        self.standard_queue()
        self.write("studio/published.json", "[{kaputt")
        for args in ((), ("--json",)):
            r = self.run_queue(*args)
            self.assertEqual(r.returncode, 1)
            self.assertIn("Fehler:", r.stderr)
            self.assertIn("published.json", r.stderr)

    def test_broken_story_and_bad_flag(self):
        self.write("studio/stories/001-kaputt.json", "{nicht json")
        self.write("studio/stories/002-zwei.json", story("Zwei", studio="ja"))
        self.write("studio/stories/003-drei.json", story("Drei"))
        self.write("studio/stories/004-liste.json", ["kein", "Objekt"])
        s = self.state()
        status = {e["nummer"]: e["status"] for e in s["unveroeffentlicht"]}
        self.assertEqual(status, {"001": "fehler", "002": "reserviert", "003": "bereit", "004": "fehler"})
        self.assertEqual(s["naechste"]["nummer"], "003")
        self.assertEqual(len(s["warnungen"]), 3, s["warnungen"])

    # ------------------------------------------------------------ Satz-Zeiten
    def test_timings_exact(self):
        self.write("studio/stories/006-lift-stecken.json", {
            "title": "Was tun, wenn du im Aufzug stecken bleibst? 🛗", "hook": "Du steckst im Aufzug fest",
            "text": LIFT, "description": "x", "hashtags": ["#lifehacks", "#notfall", "#roblox"], "studio": True})
        for ref in ("studio/stories/006-lift-stecken.json", "6", "006", "alle"):
            r = self.run_queue("--timings", ref)
            self.assertEqual(r.returncode, 0, r.stderr)
            self.assertEqual(r.stdout, LIFT_TIMINGS, ref)
        r = self.run_queue("--timings", "6", "--json")
        data = json.loads(r.stdout)[0]
        self.assertEqual((data["woerter"], data["szene"], len(data["saetze"])), (99, 34.53, 16))
        self.assertEqual(data["saetze"][0],
                         {"nr": "S01", "von": 0.03, "bis": 1.18, "text": "Du steckst im Aufzug fest."})
        self.assertAlmostEqual(data["saetze"][1]["von"] - data["saetze"][0]["bis"], 0.4, delta=0.011)  # Satzpause
        r = self.run_queue("--timings", "7")
        self.assertEqual(r.returncode, 1)
        self.assertIn("Keine Geschichte mit der Nummer 007", r.stderr)

    def test_timings_follow_configured_pause(self):
        self.write("studio/config.json", {"queue_min": 3, "satzpause": 0.25})
        self.write("studio/stories/001-eins.json", story("Eins", text="Erster Satz, mit Komma. Zweiter Satz!"))
        data = json.loads(self.run_queue("--timings", "1", "--json").stdout)[0]
        first, second = data["saetze"]
        self.assertAlmostEqual(second["von"] - first["bis"], 0.25, delta=0.011)
        # 0,07 s + 0,0415 s pro Zeichen + 0,13 s pro Komma (gemessen mit der kostenlosen Stimme)
        self.assertAlmostEqual(first["bis"] - first["von"], 0.07 + 23 * 0.0415 + 0.13, delta=0.011)
        self.assertAlmostEqual(data["sprechzeit"], second["bis"] + 0.09, delta=0.011)

    @unittest.skipUnless(os.environ.get("STUDIO_TIMINGS_REF"), "STUDIO_TIMINGS_REF nicht gesetzt")
    def test_real_stories_match_reference(self):
        r = subprocess.run([sys.executable, "-B", str(STUDIO / "queue.py"), "--timings", "alle"],
                           capture_output=True, text=True, cwd=STUDIO.parent)
        self.assertEqual(r.returncode, 0, r.stderr)

        def structure(text):
            """{Geschichte: (Wörter, [(Satznummer, Satztext)])} – ohne Sekunden, ohne Titel-/Hook-Zeile."""
            out, current = {}, None
            for line in text.splitlines():
                head = re.match(r"=== (\S+) \| (\d+) Wörter", line)
                if head:
                    current = out.setdefault(head.group(1), (int(head.group(2)), []))
                    continue
                sentence = re.match(r"  (S\d\d) .*? s \| (.*)$", line)
                if sentence and current is not None:
                    current[1].append(sentence.groups())
            return out
        reference = structure(Path(os.environ["STUDIO_TIMINGS_REF"]).read_text(encoding="utf-8"))
        now = structure(r.stdout)
        self.assertTrue(reference, "Vergleichsdatei enthält keine Geschichten")
        for name, wanted in reference.items():
            with self.subTest(story=name):
                self.assertIn(name, now)
                self.assertEqual(now[name], wanted)

    # ------------------------------------------------------------ Kommandozeile
    def test_help_in_german(self):
        r = self.run_queue("--help")
        self.assertEqual(r.returncode, 0)
        self.assertIn("Aufruf:", r.stdout)
        self.assertIn("Optionen", r.stdout)
        self.assertIn("--timings", r.stdout)

    def test_does_not_hide_stdlib_queue(self):
        # studio/ vorne im Suchpfad (wie bei python3 studio/upload.py): „import queue“ bleibt das Standardmodul
        code = ("import sys; sys.path.insert(0, sys.argv[1]); import queue; "
                "from concurrent.futures import ThreadPoolExecutor; "
                "q = queue.Queue(); q.put(1); assert q.get() == 1 and hasattr(queue, 'SimpleQueue'); "
                "print(list(ThreadPoolExecutor(1).map(abs, [-3])))")
        r = subprocess.run([sys.executable, "-B", "-c", code, str(self.studio)], capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertEqual(r.stdout.strip(), "[3]")


if __name__ == "__main__":
    unittest.main(verbosity=2)
