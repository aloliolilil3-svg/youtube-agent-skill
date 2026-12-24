#!/usr/bin/env python3
"""Serien- und Figuren-Datenbank des Kanals (studio/serien/figuren.json + serien.json).

Damit jede Figur in jedem Video gleich aussieht und offene Fäden nicht verloren gehen:
  python3 studio/serien.py liste            alle Serien mit Folgen und Figuren
  python3 studio/serien.py figur finn       Steckbrief + fertiger Block für „figuren“ im Drehbuch
  python3 studio/serien.py serie ID         Regel, Folgen, offene Fäden einer Serie
  python3 studio/serien.py pruefen          Dateien stimmig? Weicht ein Drehbuch vom Aussehen ab?
                           [--strikt]       Abweichungen zählen als Fehler (Ende mit Code 1)
Nach jedem Film: neue Figuren und Folgen eintragen (studio/serien/README.md).
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
# Daran erkennt man eine Figur wieder – das muss in jedem Drehbuch gleich sein
IDENTITAET = ("koerper", "alter", "haut", "haare", "haarfarbe", "augenfarbe", "oberteil", "aermel", "motiv",
              "motiv_text", "motivfarbe", "unterteil", "hose", "schuhe", "fell", "ohren", "halsbandfarbe",
              "farbe", "akzent", "kissen", "muster")
PFLICHT_FIGUR = ("name", "serie", "rolle", "aussehen")
PFLICHT_SERIE = ("titel", "sprache", "regel", "folgen")


class SerienFehler(Exception):
    pass


def lade(ordner: Path) -> tuple[dict, dict]:
    """figuren.json und serien.json lesen; klare Meldung statt Traceback, wenn etwas fehlt."""
    teile = []
    for name, feld in (("figuren.json", "figuren"), ("serien.json", "serien")):
        datei = ordner / name
        try:
            inhalt = json.loads(datei.read_text(encoding="utf-8"))
        except FileNotFoundError:
            raise SerienFehler(f"{datei} fehlt.") from None
        except json.JSONDecodeError as e:
            raise SerienFehler(f"{datei} ist kein gültiges JSON: Zeile {e.lineno}: {e.msg}") from None
        if not isinstance(inhalt.get(feld), dict):
            raise SerienFehler(f'{datei}: Feld "{feld}" fehlt oder ist kein Objekt.')
        teile.append(inhalt[feld])
    return teile[0], teile[1]


def schluessel(fid: str, figur: dict) -> str:
    """Name der Figur im Drehbuch (Standard: die ID selbst)."""
    return str(figur.get("schluessel") or fid)


def struktur_pruefen(figuren: dict, serien: dict, repo: Path) -> list[str]:
    fehler = []
    for sid, serie in serien.items():
        for k in PFLICHT_SERIE:
            if k not in serie:
                fehler.append(f'Serie „{sid}“: Feld "{k}" fehlt.')
        for folge in serie.get("folgen", []):
            geschichte = folge.get("geschichte")
            if not geschichte or not (repo / geschichte).is_file():
                fehler.append(f"Serie „{sid}“, Folge {folge.get('nr', '?')}: Geschichte {geschichte!r} gibt es nicht.")
    for fid, figur in figuren.items():
        for k in PFLICHT_FIGUR:
            if k not in figur:
                fehler.append(f'Figur „{fid}“: Feld "{k}" fehlt.')
        if figur.get("serie") not in serien:
            fehler.append(f"Figur „{fid}“: Serie {figur.get('serie')!r} steht nicht in serien.json.")
        if not isinstance(figur.get("aussehen", {}), dict):
            fehler.append(f'Figur „{fid}“: "aussehen" muss ein Objekt sein (Block aus dem Drehbuch).')
    return fehler


def drehbuecher(serie: dict, repo: Path) -> list[Path]:
    """Alle vorhandenen Drehbücher zu den Geschichten einer Serie (deutsch und englisch)."""
    gefunden = []
    for folge in serie.get("folgen", []):
        name = Path(str(folge.get("geschichte", ""))).name
        for ordner in ("studio/drehbuecher", "studio/drehbuecher/en"):
            datei = repo / ordner / name
            if name and datei.is_file() and datei not in gefunden:
                gefunden.append(datei)
    return gefunden


def aussehen_vergleichen(figuren: dict, serien: dict, repo: Path) -> tuple[list[str], list[str], int]:
    """Abweichungen (Aussehen einer Figur) und Hinweise (nicht lesbar, andere Extras) je Drehbuch."""
    abweichung, hinweis, anzahl = [], [], 0
    for sid, serie in serien.items():
        eigene = {fid: f for fid, f in figuren.items() if f.get("serie") == sid}
        for datei in drehbuecher(serie, repo):
            try:
                besetzung = json.loads(datei.read_text(encoding="utf-8")).get("figuren") or {}
            except (OSError, json.JSONDecodeError) as e:
                hinweis.append(f"{datei.name}: gerade nicht lesbar ({e}) – später noch einmal prüfen.")
                continue
            anzahl += 1
            for fid, figur in eigene.items():
                if figur.get("drehbuecher") and datei.name not in figur["drehbuecher"]:
                    continue  # gleicher Name, andere Person (z. B. „papa“ in einer anderen Familie)
                key, soll, varianten = schluessel(fid, figur), figur["aussehen"], figur.get("varianten", {})
                for name, ist in besetzung.items():
                    if name in varianten or not (name == key or name.startswith(key + "_")):
                        continue
                    if not isinstance(ist, dict):
                        continue
                    unterschied = [f"{k}: {soll.get(k)!r} → {ist.get(k)!r}" for k in IDENTITAET
                                   if soll.get(k) != ist.get(k)]
                    if unterschied:
                        abweichung.append(f"{datei.name} · {name}: " + "; ".join(unterschied))
                    elif name == key and sorted(soll.get("extras", [])) != sorted(ist.get("extras", [])):
                        hinweis.append(f"{datei.name} · {name}: andere Extras {ist.get('extras', [])}"
                                       f" (sonst {soll.get('extras', [])})")
    return abweichung, hinweis, anzahl


def zeige_liste(figuren: dict, serien: dict) -> None:
    for sid, serie in serien.items():
        print(f"{sid} – {serie['titel']} [{serie['sprache']}]")
        for folge in serie.get("folgen", []):
            print(f"  Folge {folge.get('nr', '–')}: {folge.get('titel', folge['geschichte'])} · {folge.get('status', '?')}")
        eigene = [f"{fid} ({f['name']})" for fid, f in figuren.items() if f.get("serie") == sid]
        print("  Figuren: " + (", ".join(eigene) or "–"))


def zeige_figur(fid: str, figuren: dict) -> None:
    if fid not in figuren:
        raise SerienFehler(f"Figur „{fid}“ gibt es nicht. Vorhanden: {', '.join(sorted(figuren))}")
    f = figuren[fid]
    print(f"{f['name']} · Serie {f['serie']}")
    for k, titel in (("rolle", "Rolle"), ("faehigkeit", "Fähigkeit"), ("schwaeche", "Schwäche"),
                     ("merkmale", "Merkmale"), ("englisch", "Englischer Name")):
        if f.get(k):
            print(f"{titel}: {f[k]}")
    for name, notiz in f.get("varianten", {}).items():
        print(f"Variante {name}: {notiz}")
    print("\nBlock für „figuren“ im Drehbuch (genau so übernehmen):")
    print(json.dumps({schluessel(fid, f): f["aussehen"]}, ensure_ascii=False, indent=2))


def zeige_serie(sid: str, figuren: dict, serien: dict) -> None:
    if sid not in serien:
        raise SerienFehler(f"Serie „{sid}“ gibt es nicht. Vorhanden: {', '.join(sorted(serien))}")
    s = serien[sid]
    print(f"{s['titel']} [{s['sprache']}] · {s.get('kategorie', '–')}\nRegel: {s['regel']}")
    zeige_liste(figuren, {sid: s})
    for k, titel in (("ende", "Ende"), ("offen", "Offene Fäden"), ("naechste", "Nächste Folge")):
        wert = s.get(k)
        if wert:
            print(f"{titel}: " + ("; ".join(wert) if isinstance(wert, list) else wert))


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="Serien- und Figuren-Datenbank des Kanals")
    ap.add_argument("--ordner", type=Path, default=REPO / "studio" / "serien", help=argparse.SUPPRESS)
    ap.add_argument("--repo", type=Path, default=REPO, help=argparse.SUPPRESS)
    sub = ap.add_subparsers(dest="befehl", required=True)
    sub.add_parser("liste", help="alle Serien mit Folgen und Figuren")
    p = sub.add_parser("figur", help="Steckbrief und Drehbuch-Block einer Figur")
    p.add_argument("id")
    p = sub.add_parser("serie", help="eine Serie mit Regel, Folgen und offenen Fäden")
    p.add_argument("id")
    p = sub.add_parser("pruefen", help="Dateien und Aussehen in den Drehbüchern prüfen")
    p.add_argument("--strikt", action="store_true", help="Abweichungen im Aussehen zählen als Fehler")
    a = ap.parse_args(argv)
    try:
        figuren, serien = lade(a.ordner)
        if a.befehl == "liste":
            zeige_liste(figuren, serien)
        elif a.befehl == "figur":
            zeige_figur(a.id, figuren)
        elif a.befehl == "serie":
            zeige_serie(a.id, figuren, serien)
        else:
            fehler = struktur_pruefen(figuren, serien, a.repo)
            if fehler:
                print("\n".join(f"FEHLER: {x}" for x in fehler))
                return 1
            abweichung, hinweis, anzahl = aussehen_vergleichen(figuren, serien, a.repo)
            for x in hinweis:
                print(f"Hinweis: {x}")
            for x in abweichung:
                print(f"ABWEICHUNG: {x}")
            print(f"{len(figuren)} Figuren, {len(serien)} Serien, {anzahl} Drehbücher geprüft – "
                  + ("alles stimmig." if not abweichung else f"{len(abweichung)} Abweichung(en)."))
            return 1 if abweichung and a.strikt else 0
    except SerienFehler as e:
        print(f"Fehler: {e}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
