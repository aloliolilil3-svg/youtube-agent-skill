#!/usr/bin/env python3
"""Das Arbeitsgehirn als Obsidian-Ordner (Wunsch des Besitzers): Gedankenkarte vom Großen zum Kleinen + Notizen.

Aufruf:
  python3 studio/obsidian.py                       baut work/obsidian/Rryum-Gehirn/ und work/Rryum-Gehirn.zip
  python3 studio/obsidian.py --ziel ORDNER --zip DATEI

Das Original bleibt gehirn/ im Repository – der Obsidian-Ordner wird daraus immer neu gebaut (nie von Hand ändern):
- Gedankenkarte.canvas  Mitte „Rryum“, außen die Äste aus gehirn/KARTE.md, dazu alle Videos, Serien und Figuren
- Gehirn/               alle Notizen aus gehirn/ (Verweise als Obsidian-Links, damit die Graph-Ansicht sie verbindet)
- Regeln/               Regelbuch, Englisch-Anleitung, Ideen-Liste
- Videos/ Serien/ Figuren/  je eine Notiz pro Eintrag (aus studio/stories, published.json, studio/serien)

Exit-Codes: 0 = ok, 1 = Fehler (z. B. ein Text sieht aus wie ein Schlüssel), 2 = falscher Aufruf.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import shutil
import sys
import zipfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
import gehirn as gehirn_werkzeug  # noqa: E402  (Geheimnis-Muster)

NAME = "Rryum-Gehirn"
REGELN = {"studio/FORMAT.md": "Regeln/Regelbuch", "studio/ENGLISCH.md": "Regeln/Englisch",
          "studio/ideen.md": "Regeln/Ideen", "studio/serien/README.md": "Regeln/Serien-Datenbank"}
FARBEN = {"Videos": "#ff9f1a", "Serien": "#38bdf8", "Figuren": "#a78bfa", "Gehirn": "#ef4444", "Regeln": "#22c55e"}
AST_FARBEN = ["1", "2", "3", "4", "5", "6"]


def kennung(*teile: str) -> str:
    """Feste 16-stellige Kennung – bei jedem Bau gleich."""
    return hashlib.sha1("/".join(teile).encode("utf-8")).hexdigest()[:16]


def dateiname(titel: str) -> str:
    """Titel als Dateiname, den Windows, Mac, Handy und Obsidian mögen."""
    name = re.sub(r"(\d)/(\d)", r"\1 of \2" if "Part" in titel else r"\1 von \2", titel)  # (Part 1/2) → (Part 1 of 2)
    name = name.replace("–", "-").replace("’", "'").replace("…", "")
    name = re.sub(r"[\u2300-\u23ff\u2600-\u27bf\ufe0f\U0001f000-\U0001faff]", "", name)  # Emojis nur im Titel der Notiz
    name = re.sub(r'[\\/:*?"<>|#^\[\]„“]', "", name)
    return re.sub(r"\s+", " ", name).strip(" .")[:80].strip()


def lies(pfad: Path) -> dict | list:
    return json.loads(pfad.read_text(encoding="utf-8"))


# ------------------------------------------------------------------ Verweise
def verweise(text: str, quelle: Path, karte: dict[str, str], repo: Path) -> str:
    """[Text](datei.md) und `studio/FORMAT.md` werden zu [[Obsidian-Links]], wenn das Ziel im Ordner liegt.
    Verweise auf anderes (Code, Bilder) bleiben lesbarer Text. Code-Blöcke bleiben unverändert."""
    def ziel(pfad: str) -> str | None:
        pfad = pfad.split("#")[0].strip()
        if not pfad:
            return None
        for wurzel in (quelle.parent, repo):
            try:
                rel = (wurzel / pfad).resolve().relative_to(repo.resolve()).as_posix()
            except ValueError:
                continue
            if rel in karte:
                return karte[rel]
        return None

    zeilen, im_code = [], False
    for zeile in text.splitlines():
        if zeile.lstrip().startswith("```"):
            im_code = not im_code
        elif not im_code:
            strich = "\\|" if zeile.lstrip().startswith("|") else "|"

            def link(m: re.Match) -> str:
                beschriftung, pfad = m.group(1), m.group(2)
                if re.match(r"(https?:|mailto:)", pfad):
                    return m.group(0)
                z = ziel(pfad)
                return f"[[{z}{strich}{beschriftung}]]" if z else beschriftung

            zeile = re.sub(r"(?<!!)\[([^\]\[]+)\]\(([^()\s]+)\)", link, zeile)
            zeile = re.sub(r"`([\w./-]+\.md)`",
                           lambda m: f"[[{ziel(m.group(1))}{strich}{m.group(1)}]]" if ziel(m.group(1)) else m.group(0),
                           zeile)
        zeilen.append(zeile)
    return "\n".join(zeilen) + "\n"


# ------------------------------------------------------------------ Videos, Serien, Figuren
def videos(repo: Path) -> list[dict]:
    """Alle Geschichten der neuen Zeit (ohne „alt“): Englisch ersetzt Deutsch mit gleichem Dateinamen, außer die
    deutsche Fassung wurde selbst übergeben."""
    ordner = repo / "studio" / "stories"
    veroeffentlicht = {e["story"]: e for e in lies(repo / "studio" / "published.json")
                       if isinstance(e, dict) and e.get("story")}
    liste = []
    for pfad in sorted(ordner.glob("*.json")) + sorted((ordner / "en").glob("*.json")):
        d = lies(pfad)
        rel = pfad.relative_to(repo).as_posix()
        if d.get("alt") or not d.get("title"):
            continue
        if pfad.parent == ordner and (ordner / "en" / pfad.name).is_file() and rel not in veroeffentlicht:
            continue
        nr = pfad.name.split("-")[0]
        eintrag = veroeffentlicht.get(rel)
        liste.append({"pfad": rel, "nr": nr, "titel": d["title"], "daten": d, "datum": (eintrag or {}).get(
            "uploaded_at", "")[:10], "status": "geschickt" if eintrag else "in Arbeit",
            "notiz": f"Videos/{nr} {dateiname(d['title'])}"})
    return liste


def video_notiz(v: dict, serie: str | None) -> str:
    d = v["daten"]
    kopf = ["---", f'nummer: "{v["nr"]}"', f"status: {v['status']}"]
    if v["datum"]:
        kopf.append(f"geschickt_am: {v['datum']}")
    kopf.append(f"sprache: {'Englisch' if d.get('sprache') == 'en' else 'Deutsch'}")
    if serie:
        kopf.append(f'serie: "[[{serie}]]"')
    kopf += ["tags:", "  - video", "---", "", f"# {v['nr']} · {d['title']}", ""]
    if d.get("hook"):
        kopf += [f"> {d['hook']}", ""]
    saetze = re.split(r"(?<=[.!?…])\s+", str(d.get("text", "")).strip())
    teile = kopf + ["## Geschichte", ""] + [s for s in saetze if s] + [""]
    for feld, name in (("twist", "Plot-Twist"), ("hinweis", "Früher Hinweis"), ("musik_tipp", "Musik-Tipp")):
        if d.get(feld):
            teile += [f"## {name}", "", str(d[feld]), ""]
    teile += ["## Beschreibung", "", str(d.get("description", "")), "",
              " ".join("\\" + h for h in d.get("hashtags", [])), ""]
    return "\n".join(teile)


def serien_notizen(repo: Path, vids: list[dict]) -> tuple[dict[str, str], dict[str, str], dict[str, str]]:
    """Gibt (Notizen, Serie je Video-Pfad, Notizname je Serie) zurück."""
    serien = lies(repo / "studio" / "serien" / "serien.json")["serien"]
    figuren = lies(repo / "studio" / "serien" / "figuren.json")["figuren"]
    nach_pfad = {v["pfad"]: v for v in vids}
    serien_name = {sid: f"Serien/{dateiname(s['titel'])}" for sid, s in serien.items()}
    notizen, serie_je_video = {}, {}
    for sid, s in serien.items():
        teile = ["---", f"sprache: {'Englisch' if s.get('sprache') == 'en' else 'Deutsch'}",
                 f"kategorie: {json.dumps(s.get('kategorie', ''), ensure_ascii=False)}", "tags:", "  - serie", "---", "",
                 f"# {s['titel']}", ""]
        for feld, name in (("regel", "Regel"), ("ende", "Ende"), ("naechste", "Wie es weitergeht")):
            if s.get(feld):
                teile += [f"**{name}:** {s[feld]}", ""]
        teile += ["## Folgen", ""]
        for f in s.get("folgen", []):
            geschichten = f.get("geschichte")
            for g in ([geschichten] if isinstance(geschichten, str) else geschichten or []):
                v = nach_pfad.get(g)
                if v:
                    serie_je_video[g] = serien_name[sid]
                teile.append(f"- {f.get('nr', '')}: " + (f"[[{v['notiz']}|{v['titel']}]]" if v else Path(g).stem)
                             + (f" – {f['status']}" if f.get("status") else ""))
        teile += ["", "## Figuren", ""]
        teile += [f"- [[Figuren/{dateiname(f['name'])}]] – {f.get('rolle', '')}"
                  for f in figuren.values() if f.get("serie") == sid]
        notizen[serien_name[sid]] = "\n".join(teile) + "\n"
    for f in figuren.values():
        teile = ["---", "tags:", "  - figur", "---", "", f"# {f['name']}", ""]
        if f.get("serie") in serien_name:
            teile += [f"**Serie:** [[{serien_name[f['serie']]}|{serien[f['serie']]['titel']}]]", ""]
        for feld, name in (("rolle", "Rolle"), ("faehigkeit", "Fähigkeit"), ("schwaeche", "Schwäche"),
                           ("merkmale", "Merkmale")):
            if f.get(feld):
                teile += [f"**{name}:** {f[feld]}", ""]
        notizen[f"Figuren/{dateiname(f['name'])}"] = "\n".join(teile)
    return notizen, serie_je_video, serien_name


# ------------------------------------------------------------------ Gedankenkarte
def aeste_aus_karte(text: str) -> list[tuple[str, list[str]]]:
    """Äste aus gehirn/KARTE.md: jede Überschrift „## N. Name“ mit ihren Punkten der ersten Ebene."""
    aeste: list[tuple[str, list[str]]] = []
    for zeile in text.splitlines():
        kopf = re.match(r"## \d+\. (.+)", zeile)
        if kopf:
            aeste.append((re.sub(r"\s*\(.*\)$", "", kopf.group(1)).strip(), []))
        elif zeile.startswith("## "):
            aeste.append(("", []))
        elif aeste and re.match(r"(- |\d+\. )", zeile):
            aeste[-1][1].append(re.sub(r"^(- |\d+\. )", "", zeile).strip())
        elif aeste and aeste[-1][1] and re.match(r"  +- ", zeile):
            aeste[-1][1][-1] += "\n" + zeile.strip()[2:]
        elif aeste and aeste[-1][1] and re.match(r"  +\S", zeile):
            aeste[-1][1][-1] += " " + zeile.strip()
    return [(name, punkte) for name, punkte in aeste if name and punkte]


def kurz(text: str, laenge: int) -> str:
    text = re.sub(r"[`*]", "", re.sub(r"\[\[[^\]]*\]\]", "", text).split("→")[0]).strip(" –:,.;")
    return text if len(text) <= laenge else text[:laenge].rsplit(" ", 1)[0].rstrip(" ,;:–(") + " …"


def erster_link(text: str) -> str | None:
    treffer = re.search(r"\[\[([^\]|\\]+)", text)
    return treffer.group(1) if treffer else None


def blatt(punkt: str) -> str:
    """Ein Punkt der Karte als Kärtchen: fetter Titel, ein Satz, ein Link – Unterpunkte als kleine Liste."""
    haupt, *unter = punkt.split("\n")
    fett = re.match(r"\*\*(.+?)\*\*", haupt)
    titel = fett.group(1).strip(" .") if fett else kurz(haupt, 100)
    rest = kurz(haupt[fett.end():], 100) if fett else ""
    zeilen = [f"**{titel}**"] + ([rest] if rest else [])
    for u in unter:
        name, link = kurz(re.sub(r"\s*\([^)]*\)", "", u), 42), erster_link(u)
        zeilen.append(f"· [[{link}|{name}]]" if link else f"· {name}")
    if erster_link(haupt):
        zeilen.append(f"[[{erster_link(haupt)}|öffnen]]")
    return "\n".join(zeilen)


def hoehe(text: str, breite: int) -> int:
    """Passende Höhe einer Karte in Obsidian (Schrift 16 px, etwa 8,2 px je Zeichen)."""
    je_zeile = max(10, int((breite - 48) / 8.2))
    sichtbar = [re.sub(r"\[\[[^\]|]*\|([^\]]*)\]\]", r"\1", z).replace("*", "").replace("#", "")
                for z in text.split("\n")]
    zeilen = sum(max(1, -(-len(z) // je_zeile)) for z in sichtbar)
    return 10 * round((zeilen * 26 + 40) / 10)


def gedankenkarte(aeste: list[tuple[str, str | None, list[str]]], bild: str | None = None) -> dict:
    """Baum mit der Mitte „Rryum“: Äste rechts und links, Blätter ganz außen – vom Großen zum Kleinen."""
    b_mitte, b_ast, b_blatt, luft_x, luft_y, luft_ast = 460, 320, 380, 160, 20, 80
    bloecke = []
    for i, (name, ziel, blaetter) in enumerate(aeste):
        ast_text = f"## {name}" + (f"\n[[{ziel}|öffnen]]" if ziel else "")
        hoehen = [hoehe(b, b_blatt) for b in blaetter]
        h_ast = max(100, hoehe(ast_text, b_ast) + 20)
        bloecke.append({"name": name, "text": ast_text, "h": h_ast, "blaetter": blaetter, "hoehen": hoehen,
                        "farbe": AST_FARBEN[i % len(AST_FARBEN)],
                        "gesamt": max(h_ast, sum(hoehen) + luft_y * (len(hoehen) - 1))})
    # Ausgewogen auf zwei Seiten verteilen (Reihenfolge bleibt auf jeder Seite erhalten)
    seiten: dict[str, list[dict]] = {"rechts": [], "links": []}
    summe = {"rechts": 0, "links": 0}
    for block in sorted(bloecke, key=lambda b: (-b["gesamt"], b["name"])):
        seite = min(summe, key=lambda s: (summe[s], s != "rechts"))
        seiten[seite].append(block)
        summe[seite] += block["gesamt"] + luft_ast
    knoten = [{"id": kennung("mitte"), "type": "text", "x": -b_mitte // 2, "y": -110, "width": b_mitte, "height": 220,
               "text": "# Rryum\nDas Arbeitsgehirn des Kanals.\nVon hier geht es vom Großen zum Kleinen.\n"
                       "[[START HIER|Start]]", "color": "1"}]
    if bild:
        knoten.append({"id": kennung("bild"), "type": "file", "x": -b_mitte // 2, "y": -110 - 30 - b_mitte,
                       "width": b_mitte, "height": b_mitte, "file": bild})
    kanten = []
    for seite, liste in seiten.items():
        liste.sort(key=lambda b: bloecke.index(b))
        y = -(sum(b["gesamt"] for b in liste) + luft_ast * max(0, len(liste) - 1)) // 2
        vorzeichen = 1 if seite == "rechts" else -1
        nah, fern = ("left", "right") if seite == "rechts" else ("right", "left")
        for b in liste:
            x_ast = b_mitte // 2 + luft_x if seite == "rechts" else -b_mitte // 2 - luft_x - b_ast
            x_blatt = x_ast + vorzeichen * (b_ast + luft_x if seite == "rechts" else b_blatt + luft_x)
            aid = kennung("ast", b["name"])
            knoten.append({"id": aid, "type": "text", "x": x_ast, "y": y + (b["gesamt"] - b["h"]) // 2,
                           "width": b_ast, "height": b["h"], "text": b["text"], "color": b["farbe"]})
            kanten.append({"id": kennung("kante", b["name"]), "fromNode": kennung("mitte"), "fromSide": fern,
                           "toNode": aid, "toSide": nah, "toEnd": "none", "color": b["farbe"]})
            yy = y + (b["gesamt"] - (sum(b["hoehen"]) + luft_y * (len(b["hoehen"]) - 1))) // 2
            for text, h in zip(b["blaetter"], b["hoehen"]):
                bid = kennung("blatt", b["name"], text)
                knoten.append({"id": bid, "type": "text", "x": x_blatt, "y": yy, "width": b_blatt, "height": h,
                               "text": text})
                kanten.append({"id": kennung("kante", b["name"], text), "fromNode": aid, "fromSide": fern,
                               "toNode": bid, "toSide": nah, "toEnd": "none", "color": b["farbe"]})
                yy += h + luft_y
            y += b["gesamt"] + luft_ast
    return {"nodes": knoten, "edges": kanten}


# ------------------------------------------------------------------ Einstellungen für Obsidian
def einstellungen() -> dict[str, dict | list]:
    def rgb(farbe: str) -> int:
        return int(farbe.lstrip("#"), 16)

    def blattfenster(name: str, art: str, zustand: dict, symbol: str, titel: str) -> dict:
        return {"id": kennung("fenster", name), "type": "leaf",
                "state": {"type": art, "state": zustand, "icon": symbol, "title": titel}}

    haupt = {"id": kennung("haupt"), "type": "split", "direction": "vertical", "children": [
        {"id": kennung("tabs"), "type": "tabs", "children": [
            blattfenster("karte", "canvas", {"file": "Gedankenkarte.canvas"}, "lucide-layout-dashboard",
                         "Gedankenkarte"),
            blattfenster("start", "markdown", {"file": "START HIER.md", "mode": "preview", "source": False},
                         "lucide-file", "START HIER"),
            blattfenster("graph", "graph", {}, "lucide-git-fork", "Graph")]}]}
    links = {"id": kennung("links"), "type": "split", "direction": "horizontal", "width": 280, "children": [
        {"id": kennung("links-tabs"), "type": "tabs", "children": [
            blattfenster("dateien", "file-explorer", {"sortOrder": "alphabetical"}, "lucide-folder-closed", "Dateien"),
            blattfenster("suche", "search", {"query": ""}, "lucide-search", "Suche")]}]}
    return {
        "app.json": {"defaultViewMode": "preview", "alwaysUpdateLinks": True},
        "graph.json": {"showTags": False, "showAttachments": False, "hideUnresolved": True, "showOrphans": True,
                       "collapse-color-groups": False, "colorGroups": [
                           {"query": f"path:{ordner}", "color": {"a": 1, "rgb": rgb(farbe)}}
                           for ordner, farbe in FARBEN.items()],
                       "nodeSizeMultiplier": 1.3, "repelStrength": 12, "linkDistance": 180, "close": False},
        "workspace.json": {"main": haupt, "left": links, "active": kennung("fenster", "karte"),
                           "lastOpenFiles": ["Gedankenkarte.canvas", "START HIER.md"]},
    }


START = """# Rryum – das Arbeitsgehirn

Hier steht alles, was Claude über deinen Kanal weiß: was du dir wünschst, wie die Videos entstehen, welche Figuren es
gibt und was als Nächstes kommt.

## Wo fange ich an?
- [[Gedankenkarte.canvas|Gedankenkarte]] – die große Übersicht. Mit zwei Fingern (oder Strg + Mausrad) vergrößern, dann
  auf „öffnen“ tippen.
- [[Gehirn/stand|Wo stehen wir gerade?]]
- [[Regeln/Ideen|Alle Ideen]] · [[Gehirn/goetter-top5|Die besten Götter-Geschichten]]
- [[Gehirn/varianten|Varianten für jeden Schritt]]

## Alle Videos
✅ = schon bei dir · 🎬 = in Arbeit

{videos}

## Gut zu wissen
- Die bunte **Graph-Ansicht** (Symbol mit den verbundenen Punkten) zeigt, wie alles zusammenhängt.
- Das hier ist eine **Kopie zum Anschauen**. Wenn du etwas ändern willst, schreib es einfach Claude im Chat – dann
  steht es in der nächsten Fassung.
"""


# ------------------------------------------------------------------ Bauen
def bauen(repo: Path, ziel: Path) -> dict[str, int]:
    """Baut den ganzen Obsidian-Ordner neu. Nur Ordner, die dieses Werkzeug selbst gebaut hat, werden ersetzt."""
    if ziel.exists():
        if not (ziel / ".obsidian" / "gebaut-von-claude.txt").is_file() and any(ziel.iterdir()):
            raise ValueError(f"{ziel} gibt es schon und wurde nicht von diesem Werkzeug gebaut – bitte anderen Ordner.")
        shutil.rmtree(ziel)
    karte = {p.relative_to(repo).as_posix(): "Gehirn/" + p.relative_to(repo / "gehirn").with_suffix("").as_posix()
             for p in sorted((repo / "gehirn").rglob("*.md"))}
    karte.update({k: v for k, v in REGELN.items() if (repo / k).is_file()})
    notizen: dict[str, str] = {v: verweise((repo / k).read_text(encoding="utf-8"), repo / k, karte, repo)
                               for k, v in karte.items()}
    vids = videos(repo)
    serien, serie_je_video, serien_name = serien_notizen(repo, vids)
    notizen.update(serien)
    notizen.update({v["notiz"]: video_notiz(v, serie_je_video.get(v["pfad"])) for v in vids})
    zeichen = {"geschickt": "✅", "in Arbeit": "🎬"}
    notizen["START HIER"] = START.replace("{videos}", "\n".join(
        f"- {zeichen[v['status']]} [[{v['notiz']}|{v['nr']} {v['titel']}]]" for v in vids))

    aeste: list[tuple[str, str | None, list[str]]] = []
    for name, punkte in aeste_aus_karte(notizen["Gehirn/KARTE"]):
        aeste.append((name, None, list(dict.fromkeys(blatt(p) for p in punkte))))
    figuren = lies(repo / "studio" / "serien" / "figuren.json")["figuren"]
    aeste.append(("Videos", None, [f"{zeichen[v['status']]} **{v['nr']}** {v['titel']}\n[[{v['notiz']}|öffnen]]"
                                   for v in vids]))
    serien_daten = lies(repo / "studio" / "serien" / "serien.json")["serien"]
    aeste.append(("Serien und Figuren", None, [
        f"**{s['titel']}**\n" + ", ".join(f["name"] for f in figuren.values() if f.get("serie") == sid)
        + f"\n[[{serien_name[sid]}|öffnen]]" for sid, s in serien_daten.items()]))

    ausgabe: dict[str, str] = {f"{name}.md": text for name, text in notizen.items()}
    krone = repo / "studio" / "marke" / "profilbild-krone.png"
    bild = f"Marke/{krone.name}" if krone.is_file() else None
    ausgabe["Gedankenkarte.canvas"] = json.dumps(gedankenkarte(aeste, bild), ensure_ascii=False, indent=1) + "\n"
    for name, daten in einstellungen().items():
        ausgabe[f".obsidian/{name}"] = json.dumps(daten, ensure_ascii=False, indent=2) + "\n"
    ausgabe[".obsidian/gebaut-von-claude.txt"] = "Gebaut mit studio/obsidian.py – wird bei jedem Bau ersetzt.\n"
    for name, text in ausgabe.items():
        if gehirn_werkzeug.GEHEIM.search(text):
            raise ValueError(f"{name} enthält etwas, das wie ein Schlüssel oder eine E-Mail-Adresse aussieht.")
    for name, text in ausgabe.items():
        pfad = ziel / name
        pfad.parent.mkdir(parents=True, exist_ok=True)
        pfad.write_text(text, encoding="utf-8")
    if bild:
        (ziel / bild).parent.mkdir(exist_ok=True)
        shutil.copyfile(krone, ziel / bild)
    return {"Notizen": len(notizen), "Videos": len(vids), "Figuren": len(figuren), "Serien": len(serien_daten)}


def packen(ordner: Path, datei: Path) -> None:
    datei.parent.mkdir(parents=True, exist_ok=True)
    neu = datei.with_suffix(".neu")
    with zipfile.ZipFile(neu, "w", zipfile.ZIP_DEFLATED) as z:
        for p in sorted(ordner.rglob("*")):
            if p.is_file():
                info = zipfile.ZipInfo(f"{NAME}/{p.relative_to(ordner).as_posix()}", (2026, 1, 1, 0, 0, 0))
                info.compress_type, info.external_attr = zipfile.ZIP_DEFLATED, 0o644 << 16
                z.writestr(info, p.read_bytes())
    neu.replace(datei)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Arbeitsgehirn als Obsidian-Ordner bauen")
    parser.add_argument("--ziel", type=Path, default=REPO / "work" / "obsidian" / NAME)
    parser.add_argument("--zip", type=Path, default=REPO / "work" / f"{NAME}.zip")
    args = parser.parse_args(argv)
    try:
        zahlen = bauen(REPO, args.ziel)
        packen(args.ziel, args.zip)
    except (OSError, ValueError, KeyError) as fehler:
        print(f"Fehler: {fehler}", file=sys.stderr)
        return 1
    print(" · ".join(f"{k}: {v}" for k, v in zahlen.items()))
    print(f"Ordner: {args.ziel}\nPaket: {args.zip} ({args.zip.stat().st_size // 1024} KB)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
