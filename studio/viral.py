#!/usr/bin/env python3
"""Tägliche Viral-Analyse ohne Schlüssel (Wunsch des Besitzers, 26.12.2026).

Liest die öffentlichen Seiten der YouTube-Suche: Welche Shorts der letzten 7 Tage laufen in unseren Bereichen am besten?
Dazu von den stärksten Videos: Titel, Länge, Alter, Aufrufe, Likes, Hashtags, Beschreibung. NUR Metadaten – es wird nie
ein Video, Ton oder Bild geladen.

  python3 studio/viral.py                 alle Bereiche, Bericht nach work/viral/DATUM.json + Übersicht
  python3 studio/viral.py --bereich tiere nur ein Bereich
"""
import argparse, json, re, sys, time, urllib.parse, urllib.request
from datetime import datetime, timezone
from pathlib import Path

ZIEL = Path(__file__).resolve().parent.parent / "work" / "viral"
BEREICHE = {
    "satisfying": ["satisfying ball bounce", "satisfying ball simulation", "bouncing ball every bounce", "marble satisfying animation"],
    "tiere": ["animal facts animation", "giant animal town animation", "weird animal facts 3d"],
    "bloecke": ["in this town animation", "blocky animation story", "everyone except me animation"],
    "legenden": ["scary legend animation", "scary folklore story animated"],
    "tipps": ["life hack 3d animation", "you are doing it wrong animation"],
    "kaempfe": ["battle animation", "power level animation"],
}
FILTER = "EgQIAxAJ"  # diese Woche, nur Shorts (nach Aufrufen sortieren wir selbst)
KOPF = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64)", "Accept-Language": "en-US,en;q=0.9", "Cookie": "SOCS=CAI; PREF=hl=en&gl=US"}


class Gesperrt(OSError):
    """YouTube bittet um eine Pause (Weiterleitung zur Kontrollseite) – dann hören wir auf, statt es weiter zu versuchen."""


class KeineUmleitung(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        if urllib.parse.urlparse(newurl).hostname not in ("www.youtube.com", "youtube.com"):
            raise Gesperrt("YouTube möchte eine Pause")
        return super().redirect_request(req, fp, code, msg, headers, newurl)


OEFFNER = urllib.request.build_opener(KeineUmleitung)


def hole(url):
    with OEFFNER.open(urllib.request.Request(url, headers=KOPF), timeout=30) as r:
        return r.read().decode("utf-8", "replace")


def daten(seite, name):
    m = re.search(r"(?:var |window\[\")" + name + r"(?:\"\])?\s*=\s*(\{.*?\});(?:</script>|var )", seite, re.S)
    return json.loads(m.group(1)) if m else {}


def alle(o, schluessel):
    if isinstance(o, dict):
        for k, v in o.items():
            if k == schluessel:
                yield v
            else:
                yield from alle(v, schluessel)
    elif isinstance(o, list):
        for v in o:
            yield from alle(v, schluessel)


def zahl(text):
    m = re.search(r"([\d.,]+)\s*(K|M|B|thousand|million|billion)?", text or "", re.I)
    if not m:
        return 0
    f = {"k": 1e3, "t": 1e3, "m": 1e6, "b": 1e9}.get((m.group(2) or " ")[0].lower(), 1)
    try:
        return int(float(m.group(1).replace(",", "")) * f)
    except ValueError:
        return 0


def suche(wort):
    d = daten(hole("https://www.youtube.com/results?" + urllib.parse.urlencode({"search_query": wort, "sp": FILTER})), "ytInitialData")
    aus = {}
    for s in alle(d, "shortsLockupViewModel"):
        i = next((x.get("videoId") for x in alle(s, "reelWatchEndpoint")), None)
        o = s.get("overlayMetadata", {})
        if i:
            vor = re.search(r"([\d.,]+\s*(?:thousand|million|billion|K|M|B)?)\s+views", s.get("accessibilityText", ""), re.I)
            aus[i] = {"id": i, "titel": o.get("primaryText", {}).get("content") or s.get("accessibilityText", "").split(", ")[0], "aufrufe": zahl(o.get("secondaryText", {}).get("content", "")) or zahl(vor.group(1) if vor else "")}
    for s in alle(d, "videoRenderer"):
        i, l = s.get("videoId"), s.get("lengthText", {}).get("simpleText", "")
        if i and re.fullmatch(r"[0-3]:\d\d", l):
            aus.setdefault(i, {"id": i, "titel": "".join(r.get("text", "") for r in s.get("title", {}).get("runs", [])), "aufrufe": zahl(s.get("viewCountText", {}).get("simpleText", ""))})
    return list(aus.values())


def genau(v):
    p = daten(hole("https://www.youtube.com/watch?v=" + v["id"]), "ytInitialPlayerResponse")
    d, m = p.get("videoDetails", {}), p.get("microformat", {}).get("playerMicroformatRenderer", {})
    text = d.get("shortDescription", "")
    v.update(sekunden=int(d.get("lengthSeconds") or 0), aufrufe=int(d.get("viewCount") or v["aufrufe"]), datum=m.get("publishDate", ""), likes=int(m.get("likeCount") or 0),
             stichworte=d.get("keywords", [])[:15], hashtags=list(dict.fromkeys(re.findall(r"#\w+", v["titel"] + " " + text)))[:15], beschreibung=text[:400])
    if v["datum"]:
        h = (datetime.now(timezone.utc) - datetime.fromisoformat(v["datum"]).astimezone(timezone.utc)).total_seconds() / 3600
        v["pro_stunde"] = round(v["aufrufe"] / max(1, h))
    return v


def main():
    a = argparse.ArgumentParser(); a.add_argument("--bereich", choices=BEREICHE); a.add_argument("--anzahl", type=int, default=10); a.add_argument("--genau", type=int, default=2, help="von so vielen je Bereich auch Länge, Alter und Hashtags lesen"); a = a.parse_args()
    bericht, leer, pause = {}, 0, False
    for b, worte in BEREICHE.items():
        if a.bereich and b != a.bereich:
            continue
        f = {}
        for w in worte:
            try:
                if pause:
                    break
                for v in suche(w):
                    f.setdefault(v["id"], v)
            except Gesperrt as e:
                pause = True; print(f"{e} – Rest heute nicht mehr.", file=sys.stderr)
            except (OSError, ValueError) as e:
                print(f"Suche „{w}“ ging nicht: {e}", file=sys.stderr)
            time.sleep(4)
        top = []
        top = sorted(f.values(), key=lambda v: -v["aufrufe"])[: a.anzahl]
        for v in top:
            v["hashtags"] = re.findall(r"#\w+", v["titel"])
        bericht[b] = top; leer += not top
        print(f"{b}: {len(f)} gefunden")
    # erst wenn alle Suchen fertig sind: Länge, Alter, Likes, Hashtags der stärksten Videos (höchstens so viele, wie YouTube zulässt)
    for i in range(a.genau):
        for top in bericht.values():
            if pause or i >= len(top):
                continue
            try:
                genau(top[i])
            except Gesperrt as e:
                pause = True; print(f"{e} – nur noch Titel und Aufrufe.", file=sys.stderr)
            except (OSError, ValueError) as e:
                print(f"Video {top[i]['id']} ging nicht: {e}", file=sys.stderr)
            time.sleep(4)
    for b, top in bericht.items():
        print(f"\n== {b}")
        for v in top:
            print(f"{v['aufrufe']:>11,} | {v.get('pro_stunde', 0):>7,}/h | {v.get('sekunden', 0):>3} s | {v.get('datum', '')[:10]} | {v['titel'][:80]} | {' '.join(v.get('hashtags', [])[:6])} | {v['id']}")
    ZIEL.mkdir(parents=True, exist_ok=True)
    (ZIEL / f"{datetime.now():%Y-%m-%d}.json").write_text(json.dumps(bericht, ensure_ascii=False, indent=1), encoding="utf-8")
    return 1 if leer == len(bericht) else 0


if __name__ == "__main__":
    sys.exit(main())
