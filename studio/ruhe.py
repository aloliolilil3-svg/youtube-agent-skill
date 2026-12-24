#!/usr/bin/env python3
"""Vorprüfung ohne Rechnen: In welchen Sätzen passiert laut Drehbuch fast nichts?

    python3 studio/ruhe.py --drehbuch studio/drehbuecher/en/X.json --zeiten zeiten.json [--nachlauf 3.3]

Liest nur das Drehbuch und die Sprechzeiten (dauert unter einer Sekunde) und schätzt, wie viel
sich in jedem Satz bewegt. Das ist ein HINWEIS vor dem Rechnen. Endgültig entscheidet danach
studio/bewegung.py am fertigen Film. Ende-Code: 0 = nichts verdächtig, 1 = Sätze ansehen, 2 = Fehler.
"""
import argparse
import json
import re
import sys

STILL = ("erstarren", "sofort_da", "sofort_weg", "anschauen")   # Aktionen, bei denen kaum etwas zu sehen ist
FAHRT = ("schnell_ran", "ranfahren")                              # Kamerabewegungen, die man wirklich sieht


def norm(wort):
    return re.sub(r"[^a-z0-9äöüß]", "", wort.lower())


def anker(saetze, a, ersatz=0.0):
    """Anker → Sekunden: S03, S03.ende, S03~wort, jeweils mit ±Versatz, oder eine Zahl."""
    if a is None:
        return ersatz
    if isinstance(a, (int, float)):
        return float(a)
    m = re.fullmatch(r"S(\d+)(\.ende|~[^+\-]+)?([+\-][\d.]+)?", a)
    if not m or not 1 <= int(m[1]) <= len(saetze):
        raise ValueError(f"Anker unverstanden: {a}")
    s, w = saetze[int(m[1]) - 1], m[2]
    if not w:
        t = s["start"]
    elif w == ".ende":
        t = s["ende"]
    else:
        t = next((o["start"] for o in s.get("woerter", []) if norm(o["wort"]).startswith(norm(w[1:]))), s["start"])
    return t + float(m[3] or 0)


def bewegungen(drehbuch, zeiten, nachlauf=3.3):
    """Liste (von, bis, Gewicht 0–1) von allem, was sich laut Drehbuch bewegt."""
    q = zeiten["saetze"]
    t = lambda a, ersatz=0.0: anker(q, a, ersatz)
    sz, aus = drehbuch["szenen"], []
    ende = zeiten.get("dauer", q[-1]["ende"]) + nachlauf
    for i, s in enumerate(sz):
        a = t(s["von"])
        b = t(sz[i + 1]["von"]) if i + 1 < len(sz) else ende
        aus.append((a, a + 0.5, 1))                                # Schnitt
        for x in s.get("aktionen", []):
            v = t(x.get("von"), a)
            if "was" not in x:                                      # nur ein neuer Gesichtsausdruck
                aus.append((v, v + 0.4, 0.4))
            elif x["was"] not in STILL:
                aus.append((v, min(b, v + float(x.get("dauer") or 1)), 1))
        for x in s.get("effekte", []):
            v = t(x.get("von"), a)
            if x["typ"] == "meme":                                  # Schild: nur das Aufploppen zählt
                aus.append((v, v + 0.35, 0.5))
                continue
            e = t(x["bis"]) if x.get("bis") is not None else v + float(x.get("dauer") or 1)
            aus.append((v, min(b, e), 0.8))
        k = s.get("einstellungen", [])
        for j, e in enumerate(k):
            v = t(e.get("von"), a)
            w = t(k[j + 1].get("von")) if j + 1 < len(k) else b
            if j:
                aus.append((v, v + 0.5, 1))
            c = e.get("kamera") or {}
            if isinstance(c, dict):
                aus.append((v, w, 0.55 if c.get("pos_ende") else 0.3 if c.get("bewegung") in FAHRT else 0.12))
    return aus


def pruefe(drehbuch, zeiten, nachlauf=3.3, mindest=0.35, ruhe=1.2):
    """→ Liste der verdächtigen Sätze: dict(nr, start, wert, ruhe, text)."""
    iv, q, aus = bewegungen(drehbuch, zeiten, nachlauf), zeiten["saetze"], []
    for i, s in enumerate(q):
        a, b = s["start"], q[i + 1]["start"] if i + 1 < len(q) else s["ende"]
        n = max(1, int((b - a) * 20))
        w = [min(1, sum(g for v, e, g in iv if v <= x < e)) for x in (a + (k + 0.5) * (b - a) / n for k in range(n))]
        lauf = lang = 0
        for y in w:
            lauf = lauf + 1 if y < 0.2 else 0
            lang = max(lang, lauf)
        lang *= (b - a) / n
        if sum(w) / n < mindest or lang > ruhe:
            aus.append({"nr": s["nr"], "start": a, "wert": round(sum(w) / n, 2), "ruhe": round(lang, 1), "text": s["text"]})
    return aus


def main(argv=None):
    p = argparse.ArgumentParser(description="Sätze ohne Bewegung schon im Drehbuch finden (ohne Rechnen).")
    p.add_argument("--drehbuch", required=True)
    p.add_argument("--zeiten", required=True)
    p.add_argument("--nachlauf", type=float, default=3.3)
    a = p.parse_args(argv)
    try:
        with open(a.drehbuch, encoding="utf-8") as f:
            d = json.load(f)
        with open(a.zeiten, encoding="utf-8") as f:
            z = json.load(f)
        r = pruefe(d, z, a.nachlauf)
    except (OSError, ValueError, KeyError) as e:
        print(f"FEHLER: {e}", file=sys.stderr)
        return 2
    for s in r:
        print(f"still? Satz {s['nr']:>2} ({s['start']:6.1f} s): {s['wert']:.2f}, Ruhe {s['ruhe']:.1f} s – {s['text'][:60]}")
    print(f"{len(z['saetze'])} Sätze, {len(r)} verdächtig")
    return 1 if r else 0


if __name__ == "__main__":
    sys.exit(main())
