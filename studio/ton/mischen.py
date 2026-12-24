#!/usr/bin/env python3
"""Mischt den eigenen Ton eines Videos vor: Geräusche und Teppiche aus einem Ton-Plan (studio/anim/toene.cjs) und –
nur wenn gewünscht – eigene Musik (studio/ton/musik.py). Heraus kommen zwei Spuren, genau so lang wie das Video:
„geraeusche“ (jedes Geräusch an seiner Zeit) und „bett“ (Teppiche und Musik). Mit der Stimme gemischt wird in
studio/make_video.py (ffmpeg): beide Spuren gehen unter der Stimme zurück (Ducking), am Ende ein Begrenzer.

Benutzung (meist über python3 studio/make_video.py … --ton DREHBUCH):
  python3 studio/ton/mischen.py --plan work/008.ton.json --dauer 50.7 --ordner work/008-ton
      [--stimme-lufs -13.2] [--musik froehlich --seed 008-moebel-haustier] [--ohne-geraeusche]
  → work/008-ton/geraeusche.wav, bett.wav (24 Bit, Stereo, 48 kHz) und eine Liste, was wo liegt.

Im Code (studio/ton im Suchpfad):
  import mischen
  plan = mischen.lade_plan("work/008.ton.json")
  sp = mischen.baue_spuren(plan, 50.7, stimme_lufs=-13.2, musik="froehlich", seed="008-moebel-haustier")
  sp.geraeusche, sp.bett   # numpy (n, 2) float32, 48000 Hz, n = round(dauer · 48000)
  sp.liste                 # [{"t", "geraeusch", "variante", "pegel_db", "lufs"}, …] – alles, was liegt

Pegel (gemessen wie die Stimme im fertigen Video: ITU-R BS.1770, beide Kanäle): Jedes Geräusch wird einzeln
gemessen (lautester 400-ms-Abschnitt) und auf „Stimme − ABSTAND“ gebracht – normale Geräusche 7 LU unter der
Stimme, Akzente (Knall, Tada …) 5 LU, leise Flächen (Schimmer, Wind …) 10 LU; „staerke“ aus dem Ton-Plan schiebt
das um etwa ±3 dB. Die Spitze eines Geräuschs bleibt bei staerke 0,5 höchstens bei -6 dBFS, mit der staerke
wandert diese Grenze mit (stärkere Treffer klingen stärker), aber nie über -3 dBFS. Kurze, knackige Klänge (Knall,
Plopp, Puff, Plumps) erreichen ihr Lautheits-Ziel deshalb nicht ganz – mit Absicht: der 400-ms-Wert unterschätzt
kurze Schläge, lauter wären sie zu spitz. Teppiche 20 LU, Musik 13,5 LU unter der Stimme (integriert).
Wort-Schutz (wenn die Stimme mitgegeben wird): Wo sie spricht, wird der Sprachband-Anteil (300–4000 Hz) jedes
Geräuschs, Teppichs und der Musik so weit leiser, dass er mindestens 15 dB unter der Sprache ringsum bleibt
(Mittel ihrer Sprech-Rahmen über 0,5 s; das Geräusch gemittelt über 0,25 s). Mit diesem Abstand geht laut
Sprachverständlichkeits-Index (ANSI S3.5: Sprache reicht 15 dB unter ihr Mittel) nichts verloren; so viel Abstand
empfiehlt auch ANSI S12.60 für Kinder. An Wortanfängen (auch nach kurzen Pausen ab 50 ms) gilt zusätzlich: in den
ersten Lauten (50 ms davor bis 120 ms danach) mindestens 9 dB Abstand, und ein kurzer Schlag kommt einer deutlich
gesprochenen Silbe (50 ms) nie näher als 6 dB – vorausschauend, sofort runter, in 0,15 s wieder hoch. Glanz und
Tiefe des Geräuschs bleiben, in Sprechpausen klingt es voll. Geräusche gehen beim Mischen sonst nicht weiter zurück;
Teppiche und Musik dazu noch etwa 4–5 dB unter der Stimme (Ducking, Musik dann rund 20 LU unter der Stimme).

Alles ist eigener Ton: Die Klänge rechnet studio/ton/geraeusche.py aus, die Musik studio/ton/musik.py – nichts wird
geladen oder aufgenommen. Gleicher Plan + gleiche Dauer + gleiche Stimme = bitgleiche Spuren.
"""
from __future__ import annotations

import argparse
import json
import math
import sys
from dataclasses import dataclass, field
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
import geraeusche  # noqa: E402  (eigene Klänge, gleicher Ordner)

RATE = geraeusche.RATE
STIMME_LUFS = -13.2        # Erzählstimme im fertigen Video (tts.py ≈ -16 LUFS mono, doppelt auf Stereo ≈ -13)
ABSTAND = -7.0             # normale Geräusche: so viele LU unter der Stimme (lautester 400-ms-Abschnitt)
ABSTAND_AKZENT = -5.0      # Höhepunkte
ABSTAND_LEISE = -10.0      # weiche Flächen und Hauche
AKZENT = frozenset({"knall", "tada", "feuerwerk", "schockwelle", "platsch"})
LEISE = frozenset({"schweben", "schimmer", "rauch", "wind", "kaelte", "glitzer", "wusch_lang"})
# verlieren auf Handy-Lautsprechern (unter 300 Hz) am meisten – etwas mehr Pegel (geraeusche.py, Messung 20.12.)
HANDY_DB = {"donner": 2.0, "schweben": 2.0, "strahl": 1.5, "knall": 1.5, "plumps": 1.5}
STAERKE_BEZUG = 0.5        # staerke aus dem Ton-Plan, bei der genau ABSTAND gilt
STAERKE_DB = 15.0          # dB je Zehnerpotenz: 0.35 → -2,3 dB, 0.7 → +2,2 dB, 0.85 → +3,5 dB
MAX_SPITZE_DB = -6.0       # lauteste Stelle eines einzelnen Geräuschs bei staerke STAERKE_BEZUG …
HART_SPITZE_DB = -3.0      # … mit der staerke höher, aber nie über diese Grenze (Endstufe: -1,5 dB)
KAUM_HOERBAR_LU = -24.0    # Geräusch nach dem Wort-Schutz so weit unter der Stimme: Hinweis „kaum hörbar“
TEPPICH_ABSTAND = -20.0    # Teppiche (integriert) unter der Stimme, bei staerke TEPPICH_BEZUG
TEPPICH_BEZUG = 0.4
MUSIK_ABSTAND = -13.5      # Musik (integriert) unter der Stimme, vor dem Ducking (beim Sprechen dann ≈ 20 LU)
ENDE_BLENDE = (0.4, 0.1)   # Spuren ab 0,4 s vor Schluss weich ausblenden, die letzten 0,1 s still
DAUER_MIN, DAUER_MAX = 0.5, 600.0
# Wort-Schutz: Wo die Stimme spricht, bleibt jedes Geräusch im Sprachband (300–4000 Hz) so weit unter ihr.
# Sonst wird sein Sprachband-Anteil leiser (Geräusche werden danach nicht noch einmal geduckt).
SCHUTZ_DB = 15.0           # so viele dB bleibt ein Geräusch im Sprachband unter der Sprache ringsum, wo sie spricht
SCHUTZ_BEZUG = 0.5         # Sekunden: „ringsum“ = Mittel der Sprech-Rahmen der Stimme (nicht jedes Silben-Tal)
SCHUTZ_GLAETTEN = 0.25     # Sekunden: so lange wird das Geräusch gemittelt (kurze Schläge zählen wie im Mittel)
SCHUTZ_FENSTER_DB = 6.0    # dazu je 50-ms-Fenster, in dem die Stimme deutlich spricht (höchstens SCHUTZ_TAL_DB unter
SCHUTZ_TAL_DB = 10.0       # der Sprache ringsum): ein kurzer Schlag bleibt dort so viele dB unter ihr
SCHUTZ_MAX_DB = 30.0       # höchstens so viel leiser (nur der Sprachband-Anteil – Glanz und Tiefe bleiben)
SCHUTZ_AUSNAHME = {"silbon": 7.0}  # Geräusche, von denen der Satz gerade spricht („this sound…“): höchstens so viel leiser
SCHUTZ_RUECK = 0.15        # Sekunden: so langsam wird es nach einem Wort wieder lauter (runter geht es sofort,
#                            vorausschauend – der Plan kennt die Stimme ja schon)
VORAUS = 0.03              # so viele Sekunden vorher wird es schon leiser
ANSATZ = (0.05, 0.12)      # Wortanfang: von 50 ms davor bis 120 ms danach …
ANSATZ_DB = 9.0            # … mindestens so viel Abstand (ohne Ducking – das greift dort noch kaum)
ANSATZ_MAX_DB = 30.0
ANSATZ_SCHWELLE_DB = -28.0  # Wortanfang = Stimme steigt über (laute Stellen − 28 dB) nach mindestens …
ANSATZ_STILLE = 0.05       # … so vielen Sekunden darunter (auch nach kurzen Pausen zwischen Wörtern)
GLAETTEN = 0.05            # Energie über 50 ms gemittelt (etwa ein Laut)
SPRACHBAND = (300.0, 4000.0)
FEIN = 0.01                # Raster (s)
AKTIV_DB = -30.0           # „spricht“: höchstens so weit unter den lauten Stellen der Stimme (auch leise Laute)

# Ducking mit ffmpeg (sidechaincompress, Steuerung = Stimme) – nur noch für das Bett (Teppiche, Musik). Geräusche
# nicht: ihr Wort-Schutz rechnet genau, wie weit sie im Sprachband unter der Stimme bleiben.
DUCK_BETT = "threshold=0.05:ratio=2:attack=20:release=400:knee=2.5"
# Endstufe: Begrenzer bei -1,5 dB mit vierfacher Abtastrate (fängt auch Spitzen zwischen den Abtastwerten)
ENDSTUFE = ("aresample=192000,alimiter=limit=0.841:attack=1:release=60:level=false:latency=true,"
            "aresample=48000")

__all__ = ["ABSTAND", "DUCK_BETT", "ENDSTUFE", "KAUM_HOERBAR_LU", "PlanFehler", "Spuren", "baue_spuren",
           "filter_ton", "lade_plan", "pegel_fuer", "schreibe_wav24"]


class PlanFehler(ValueError):
    """Ton-Plan unbrauchbar (Meldung auf Deutsch, für den Besitzer/Tageslauf)."""


@dataclass
class Spuren:
    geraeusche: np.ndarray
    bett: np.ndarray
    liste: list = field(default_factory=list)
    teppiche: list = field(default_factory=list)
    musik: str | None = None


# --------------------------------------------------------------------------- Plan lesen
# Wunsch des Besitzers, 24.12.2026: „in Zukunft diese Nebengeräusche vermeiden von den anderen Kreaturen. Einfach ganz normal
# die Story so weiter erzählen.“ Stimmen und Laute von Wesen kommen deshalb in KEINEN Film mehr, auch wenn sie im Plan stehen.
KREATUREN = frozenset(("affe", "banshee", "bellen", "bruellen", "eisenzaehne", "fluestern", "gackern", "hauch", "hexenhaus", "kichern", "knurren", "kobold", "krallen",
                       "nasse_schritte", "riesenkatze", "riesenschnurren", "schnauben", "schnurren", "weinen", "weinen_nah", "winseln"))


def lade_plan(pfad) -> dict:
    """Ton-Plan von studio/anim/toene.cjs lesen und prüfen: {"version", "dauer", "cues", "teppiche",
    "musik_vorschlag"}. Unbekannte Geräusche oder kaputte Zeiten → PlanFehler (deutsche Meldung)."""
    pfad = Path(pfad)
    try:
        plan = json.loads(pfad.read_text(encoding="utf-8"))
    except FileNotFoundError:
        raise PlanFehler(f"Ton-Plan {pfad} nicht gefunden.") from None
    except (OSError, ValueError) as e:
        raise PlanFehler(f"Ton-Plan {pfad} ist kein gültiges JSON ({e}).") from None
    pruefe_plan(plan, pfad)
    plan["cues"] = [c for c in plan["cues"] if c["geraeusch"] not in KREATUREN]
    return plan


def pruefe_plan(plan, pfad="Ton-Plan") -> None:
    wo = f"Ton-Plan {pfad}"
    if not isinstance(plan, dict) or not isinstance(plan.get("cues"), list):
        raise PlanFehler(f"{wo}: muss ein Objekt mit „cues“ sein (von node studio/anim/toene.cjs).")
    if plan.get("version") != 1:
        raise PlanFehler(f"{wo}: unbekannte Version {plan.get('version')!r} (erwartet 1).")
    dauer = plan.get("dauer")
    if not (isinstance(dauer, (int, float)) and math.isfinite(dauer) and dauer > 0):
        raise PlanFehler(f"{wo}: „dauer“ fehlt oder ist keine Zahl.")
    for i, c in enumerate(plan["cues"]):
        if not isinstance(c, dict):
            raise PlanFehler(f"{wo}: cues[{i}] ist kein Objekt.")
        if c.get("geraeusch") not in geraeusche.EINZEL:
            raise PlanFehler(f"{wo}: cues[{i}]: „{c.get('geraeusch')}“ ist kein eigenes Geräusch "
                             f"(erlaubt: {', '.join(geraeusche.EINZEL)}).")
        t, s = c.get("t"), c.get("staerke", 0.5)
        if not (isinstance(t, (int, float)) and math.isfinite(t) and t >= 0):
            raise PlanFehler(f"{wo}: cues[{i}].t muss eine Zahl ≥ 0 sein.")
        if not (isinstance(s, (int, float)) and 0 < s <= 1):
            raise PlanFehler(f"{wo}: cues[{i}].staerke muss eine Zahl über 0 bis 1 sein.")
    for i, b in enumerate(plan.get("teppiche") or []):
        if not isinstance(b, dict) or b.get("geraeusch") not in geraeusche.TEPPICHE:
            raise PlanFehler(f"{wo}: teppiche[{i}]: kein eigener Teppich (erlaubt: {', '.join(geraeusche.TEPPICHE)}).")
        von, bis = b.get("von"), b.get("bis")
        if not all(isinstance(x, (int, float)) and math.isfinite(x) for x in (von, bis)) or not 0 <= von < bis:
            raise PlanFehler(f"{wo}: teppiche[{i}]: „von“/„bis“ müssen Zahlen mit 0 ≤ von < bis sein.")
        if not (isinstance(b.get("staerke", 0.4), (int, float)) and 0 < b.get("staerke", 0.4) <= 1):
            raise PlanFehler(f"{wo}: teppiche[{i}].staerke muss eine Zahl über 0 bis 1 sein.")


# --------------------------------------------------------------------------- Pegel
def pegel_fuer(name: str, staerke: float, lufs: float, spitze: float, stimme_lufs: float = STIMME_LUFS) -> float:
    """Verstärkung (dB) für ein Geräusch mit Lautheit lufs (lautester 400-ms-Abschnitt) und Spitze (linear).
    Ziel: Stimme + Abstand (+ Handy-Zugabe) + staerke. Grenze für die Spitze: MAX_SPITZE_DB bei STAERKE_BEZUG, mit
    der staerke verschoben (so bleiben stärkere Treffer hörbar stärker), höchstens HART_SPITZE_DB."""
    abstand = ABSTAND_AKZENT if name in AKZENT else ABSTAND_LEISE if name in LEISE else ABSTAND
    mehr = STAERKE_DB * math.log10(staerke / STAERKE_BEZUG)
    ziel = stimme_lufs + abstand + HANDY_DB.get(name, 0.0) + mehr
    spitze_db = 20 * math.log10(max(spitze, 1e-9))
    return min(ziel - lufs, MAX_SPITZE_DB + mehr - spitze_db, HART_SPITZE_DB - spitze_db)


def _lege(ziel: np.ndarray, x: np.ndarray, i: int) -> None:
    if i >= len(ziel):
        return
    m = min(len(x), len(ziel) - i)
    ziel[i:i + m] += x[:m]


def _ausblenden(x: np.ndarray, von: float, still: float) -> None:
    """Ab von Sekunden vor Schluss weich auf 0, die letzten still Sekunden ganz still."""
    s = min(len(x), round(still * RATE))
    b = min(len(x) - s, max(2, round((von - still) * RATE)))
    e = len(x) - s
    x[e - b:e] *= (0.5 + 0.5 * np.cos(np.pi * np.arange(b) / (b - 1)))[:, None]
    x[e:] = 0.0


def _gewicht(n: int, innen: bool) -> np.ndarray:
    """Sprachband-Gewichte für eine rfft der Länge n: 1 im ganzen SPRACHBAND, außerhalb weich auf 0 (Kosinus über
    log f). innen=True: zum Messen – fast scharf (1/12 Oktave), damit die Grundtöne der Stimme unter 300 Hz kaum
    mitzählen; innen=False: zum Aufteilen – eine halbe Oktave weich, damit nichts klingelt (Sprachband-Anteil +
    Rest = wieder genau das Geräusch)."""
    f = np.maximum(np.fft.rfftfreq(n, 1 / RATE), 1e-9)
    lo, hi = SPRACHBAND
    breite = 1 / 12 if innen else 0.5
    u = np.clip(np.log2(f / (lo * 2 ** -breite)) / breite, 0.0, 1.0)     # unten: lo·2^-breite … lo
    o = np.clip(np.log2((hi * 2 ** breite) / f) / breite, 0.0, 1.0)       # oben: hi … hi·2^breite
    return (0.5 - 0.5 * np.cos(np.pi * u)) * (0.5 - 0.5 * np.cos(np.pi * o))


def _band(x: np.ndarray, innen: bool = False) -> np.ndarray:
    """Sprachband-Anteil (300–4000 Hz, weiche Ränder) – je Kanal bei (n, 2), sonst mono."""
    x = np.asarray(x, dtype=float)
    n = 1 << max(1, math.ceil(math.log2(max(len(x), 2))))
    w = _gewicht(n, innen)
    if x.ndim == 2:
        return np.fft.irfft(np.fft.rfft(x, n, axis=0) * w[:, None], n, axis=0)[:len(x)]
    return np.fft.irfft(np.fft.rfft(x, n) * w, n)[:len(x)]


def _rahmen(x: np.ndarray, start: int = 0, rahmen: float = FEIN) -> np.ndarray:
    """Energie je Rahmen (rahmen s) – Raster ab Sample 0 des Videos; x beginnt bei Sample start."""
    r = round(rahmen * RATE)
    y = np.concatenate([np.zeros(start % r), x])
    y = np.concatenate([y, np.zeros(-len(y) % r)])
    return (y.reshape(-1, r) ** 2).mean(axis=1)


def _glatt(e: np.ndarray, laenge: float) -> np.ndarray:
    """Gleitender Mittelwert über laenge Sekunden (mittig) auf dem FEIN-Raster."""
    k = max(1, round(laenge / FEIN))
    c = np.concatenate([[0.0], np.cumsum(np.concatenate([np.zeros(k // 2), e, np.zeros(k - k // 2)]))])
    return (c[k:k + len(e)] - c[:len(e)]) / k


class _Stimme:
    """Wo die Stimme spricht und wo Wörter anfangen – Sprachband-Energie (300–4000 Hz) auf einem 10-ms-Raster."""

    def __init__(self, stimme: np.ndarray):
        st = np.asarray(stimme, dtype=float)
        self.roh = _rahmen(_band(st.sum(axis=1) if st.ndim == 2 else st, innen=True))
        self.e = _glatt(self.roh, GLAETTEN)
        laut = np.percentile(self.e, 90) if len(self.e) else 0.0
        self.aktiv = self.e > laut * 10 ** (AKTIV_DB / 10)
        # Bezug: die Sprache ringsum – Mittel der Sprech-Rahmen über SCHUTZ_BEZUG s, nicht jedes Silben-Tal einzeln
        summe = _glatt(self.e * self.aktiv, SCHUTZ_BEZUG)
        anteil = _glatt(self.aktiv.astype(float), SCHUTZ_BEZUG)
        self.bezug = np.where(anteil > 1e-6, summe / np.maximum(anteil, 1e-6), self.e)
        # Wortanfang: die Stimme steigt über die Schwelle, nachdem sie mindestens ANSATZ_STILLE s darunter war
        ueber = self.roh > (np.percentile(self.roh, 90) if len(self.roh) else 0.0) * 10 ** (ANSATZ_SCHWELLE_DB / 10)
        still = round(ANSATZ_STILLE / FEIN)
        self.ansaetze = [k for k in range(1, len(ueber)) if ueber[k] and not ueber[max(0, k - still):k].any()]

    def huelle(self, x: np.ndarray, i: int, hoechstens: float = SCHUTZ_MAX_DB) -> np.ndarray:
        """Wort-Schutz für das Geräusch x ab Sample i: Faktor je Sample für seinen Sprachband-Anteil (1 = bleibt).
        Wo die Stimme spricht und das Geräusch (über SCHUTZ_GLAETTEN s gemittelt) im Sprachband näher als SCHUTZ_DB
        an die Sprache ringsum heranreicht, wird es so viel leiser (höchstens SCHUTZ_MAX_DB); an Wortanfängen gilt
        ANSATZ_DB. Vorausschauend und sofort runter, langsam wieder hoch."""
        r = round(FEIN * RATE)
        f0 = i // r
        roh = _rahmen(_band(x.sum(axis=1) if x.ndim == 2 else x, innen=True), i)
        k1 = min(len(self.e), f0 + len(roh))
        roh = roh[:max(0, k1 - f0)]
        if not len(roh):
            return np.ones(len(x))
        g = _glatt(roh, SCHUTZ_GLAETTEN)
        v, aktiv = self.bezug[f0:k1], self.aktiv[f0:k1] & (g > 0)
        fehlt = np.zeros(len(g))
        fehlt[aktiv] = SCHUTZ_DB - 10 * np.log10(v[aktiv] / g[aktiv])
        # kurze Schläge: in deutlich gesprochenen 50-ms-Fenstern nie bis an die Stimme heran
        e, g50 = self.e[f0:k1], _glatt(roh, GLAETTEN)
        deutlich = aktiv & (g50 > 0) & (e >= v * 10 ** (-SCHUTZ_TAL_DB / 10))
        fehlt[deutlich] = np.maximum(fehlt[deutlich], SCHUTZ_FENSTER_DB - 10 * np.log10(e[deutlich] / g50[deutlich]))
        fehlt = np.clip(fehlt, 0.0, SCHUTZ_MAX_DB)
        vor, nach = round(ANSATZ[0] / FEIN), round(ANSATZ[1] / FEIN)
        for k in self.ansaetze:   # die ersten Laute eines Worts: dort hilft das Ducking von ffmpeg noch kaum
            a, z = max(k - vor, f0), min(k + nach, k1)
            if a >= z:
                continue
            geraeusch = float(roh[a - f0:z - f0].sum())
            if geraeusch > 0:
                stimme = float(self.roh[k - vor if k >= vor else 0:k + nach].sum())
                d = min(ANSATZ_DB - 10 * math.log10(max(stimme, 1e-30) / geraeusch), ANSATZ_MAX_DB)
                fehlt[a - f0:z - f0] = np.maximum(fehlt[a - f0:z - f0], d)
        fehlt = np.minimum(fehlt, hoechstens)
        voraus = round(VORAUS / FEIN)   # schon etwas vorher leiser werden
        fehlt = np.max([np.concatenate([fehlt[j:], np.zeros(j)]) for j in range(voraus + 1)], axis=0)
        hoch = math.exp(-FEIN / SCHUTZ_RUECK)
        weich, z = np.empty(len(fehlt)), 0.0
        for k, f in enumerate(fehlt):
            z = f if f > z else f + (z - f) * hoch
            weich[k] = z
        mitte = (f0 + np.arange(len(weich)) + 0.5) * r - i      # Rahmen-Mitten in Samples des Geräuschs
        return np.interp(np.arange(len(x)), mitte, 10 ** (-weich / 20))


def baue_spuren(plan: dict, dauer: float, stimme_lufs: float = STIMME_LUFS, *, stimme: np.ndarray | None = None,
                geraeusche_an: bool = True, musik: str | None = None, seed: str = "rryum") -> Spuren:
    """Beide Spuren als numpy (n, 2) float32, n = round(dauer · 48000). musik = Stimmung oder None (aus).
    stimme: die Stimme so, wie sie im Video liegt (n, 2), 48 kHz, ab 0 s – dann gilt der Wort-Schutz.
    Geräusche, die erst in der Schluss-Blende (letzte ENDE_BLENDE[0] s) anfangen, fallen weg (auch aus der Liste)."""
    pruefe_plan(plan)
    schutz = _Stimme(stimme) if stimme is not None and len(stimme) else None
    if not (math.isfinite(dauer) and DAUER_MIN <= dauer <= DAUER_MAX):
        raise PlanFehler(f"Videolänge {dauer} s liegt nicht zwischen {DAUER_MIN:g} und {DAUER_MAX:g} s.")
    n = round(dauer * RATE)
    g = np.zeros((n, 2))
    bett = np.zeros((n, 2))
    sp = Spuren(g, bett, musik=musik)
    if geraeusche_an:
        zaehler: dict[str, int] = {}
        for c in sorted(plan["cues"], key=lambda c: (c["t"], c["geraeusch"])):
            name = c["geraeusch"]
            i = round(c["t"] * RATE)
            if i > n - round(ENDE_BLENDE[0] * RATE):
                continue   # fängt erst in der Schluss-Blende an (z. B. Video kürzer als der Film): weglassen
            variante = zaehler.get(name, 0)   # Wiederholungen klingen etwas anders
            zaehler[name] = variante + 1
            x = geraeusche.erzeuge(name, variante).astype(float)
            lufs = geraeusche.lautheit(x)
            db = pegel_fuer(name, float(c.get("staerke", 0.5)), lufs, float(np.max(np.abs(x))), stimme_lufs)
            x = x * 10 ** (db / 20)
            leiser, hoerbar = 0.0, lufs + db
            if schutz is not None:   # Wort-Schutz: nur der Sprachband-Anteil wird über einem Wort leiser
                h = schutz.huelle(x, i, SCHUTZ_AUSNAHME.get(name, SCHUTZ_MAX_DB))
                if h.min() < 1.0:
                    x = x - _band(x) * (1.0 - h)[:, None]
                    leiser = -20 * math.log10(max(float(h.min()), 1e-6))
                    hoerbar = geraeusche.lautheit(x[:n - i])
            _lege(g, x, i)
            sp.liste.append({"t": round(c["t"], 3), "geraeusch": name, "variante": variante,
                             "pegel_db": round(db, 2), "lufs": round(lufs + db, 2), "wortschutz_db": round(leiser, 2),
                             "hoerbar_lu": round(hoerbar - stimme_lufs, 1), "quelle": c.get("quelle", "")})
        zaehler = {}
        for b in plan.get("teppiche") or []:
            name = b["geraeusch"]
            von, bis = max(0.0, float(b["von"])), min(float(b["bis"]), dauer)
            if bis - von < geraeusche.TEPPICH_MIN:
                continue
            variante = zaehler.get(name, 0)
            zaehler[name] = variante + 1
            x = geraeusche.erzeuge_teppich(name, bis - von, variante).astype(float)
            lufs = geraeusche.lautheit(x, integriert=True)
            db = (stimme_lufs + TEPPICH_ABSTAND + STAERKE_DB * math.log10(float(b.get("staerke", 0.4)) / TEPPICH_BEZUG)
                  - lufs)
            x = x * 10 ** (db / 20)
            i = round(von * RATE)
            leiser = 0.0
            if schutz is not None:   # Wort-Schutz auch für Teppiche (z. B. das Funkeln im Schnee)
                h = schutz.huelle(x, i)
                x = x - _band(x) * (1.0 - h)[:, None]
                leiser = -20 * math.log10(max(float(h.min()), 1e-6))
            _lege(bett, x, i)
            sp.teppiche.append({"von": round(von, 3), "bis": round(bis, 3), "geraeusch": name, "variante": variante,
                                "pegel_db": round(db, 2), "lufs": round(lufs + db, 2),
                                "wortschutz_db": round(leiser, 2)})
    if musik:
        sys.path.insert(0, str(Path(__file__).resolve().parent))
        import musik as musik_modul  # erst hier: nur bei X2 nötig
        m = musik_modul.erzeuge_musik(musik, dauer, seed).astype(float)
        m = m[:n] if len(m) >= n else np.vstack([m, np.zeros((n - len(m), 2))])
        db = stimme_lufs + MUSIK_ABSTAND - musik_modul.lautheit(m)
        m = m * 10 ** (db / 20)
        if schutz is not None:   # Wort-Schutz auch für die Musik (Glocken, Schellen, Melodie im Sprachband)
            h = schutz.huelle(m, 0)
            if h.min() < 1.0:
                m = m - _band(m) * (1.0 - h)[:, None]
        bett += m
    for x in (g, bett):
        _ausblenden(x, *ENDE_BLENDE)
    sp.geraeusche, sp.bett = g.astype(np.float32), bett.astype(np.float32)
    return sp


# --------------------------------------------------------------------------- Dateien und ffmpeg
def schreibe_wav24(pfad, x: np.ndarray) -> float:
    """Schreibt x (n, 2) als 24-Bit-WAV (48 kHz). Ist x lauter als 0 dBFS, wird es leiser geschrieben; zurück kommt
    der Faktor, mit dem ffmpeg es wieder lauter machen muss (sonst 1.0)."""
    import wave
    x = np.asarray(x, dtype=float)
    spitze = float(np.max(np.abs(x))) if x.size else 0.0
    faktor = spitze / 0.98 if spitze > 0.98 else 1.0
    daten = np.clip(np.round(x / faktor * 8388607.0), -8388608, 8388607).astype("<i4")
    roh = daten.reshape(-1).view(np.uint8).reshape(-1, 4)[:, :3]   # little endian: die unteren 3 Bytes
    with wave.open(str(pfad), "wb") as w:
        w.setnchannels(x.shape[1])
        w.setsampwidth(3)
        w.setframerate(RATE)
        w.writeframes(roh.tobytes())
    return faktor


def filter_ton(stimme: str, geraeusche_eingang: str | None, bett_eingang: str | None,
               faktoren: tuple[float, float] = (1.0, 1.0)) -> str:
    """ffmpeg-Filter: stimme = Kette, die die Stimme liefert (ohne Ausgang), dazu die Eingänge der Spuren
    (z. B. "2:a"). Ergebnis endet mit [a]. Die Stimme bleibt unverändert; das Bett geht unter ihr zurück (Ducking),
    die Geräusche nicht (ihr Wort-Schutz ist schon eingerechnet)."""
    spuren = [(e, None, faktoren[0]) for e in [geraeusche_eingang] if e]
    spuren += [(e, DUCK_BETT, faktoren[1]) for e in [bett_eingang] if e]
    if not spuren:
        return f"{stimme},{ENDSTUFE}[a]"
    steuer = [i for i, (_e, duck, _f) in enumerate(spuren) if duck]
    teile = [f"{stimme},asplit={len(steuer) + 1}[st]" + "".join(f"[sc{i}]" for i in steuer)
             if steuer else f"{stimme}[st]"]
    namen = []
    for i, (eingang, duck, faktor) in enumerate(spuren):
        laut = f"volume={faktor:.6f}," if abs(faktor - 1.0) > 1e-9 else ""
        teile.append(f"[{eingang}]{laut}aformat=sample_rates=48000:channel_layouts=stereo[sp{i}]"
                     + (f";[sp{i}][sc{i}]sidechaincompress={duck}[du{i}]" if duck else ""))
        namen.append(f"[du{i}]" if duck else f"[sp{i}]")
    teile.append(f"[st]{''.join(namen)}amix=inputs={len(spuren) + 1}:duration=first:dropout_transition=0:"
                 f"normalize=0,{ENDSTUFE}[a]")
    return ";".join(teile)


# --------------------------------------------------------------------------- Kommandozeile
def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="Baut aus einem Ton-Plan (toene.cjs) die Geräusch- und die Bett-Spur "
                                             "(Teppiche, Musik) als WAV – eigener Ton, genau so lang wie das Video.")
    ap.add_argument("--plan", required=True, type=Path, help="Ton-Plan von node studio/anim/toene.cjs")
    ap.add_argument("--dauer", type=float, help="Videolänge in s (Standard: „dauer“ aus dem Plan)")
    ap.add_argument("--ordner", required=True, type=Path, help="Ziel-Ordner für geraeusche.wav und bett.wav")
    ap.add_argument("--stimme-lufs", type=float, default=STIMME_LUFS,
                    help=f"Lautheit der Stimme im Video (Standard {STIMME_LUFS})")
    ap.add_argument("--musik", help="Stimmung für eigene Musik (Standard: aus)")
    ap.add_argument("--seed", default="rryum", help="Seed der Musik (am besten der Name der Geschichte)")
    ap.add_argument("--ohne-geraeusche", action="store_true", help="keine Geräusche und Teppiche (nur Musik)")
    a = ap.parse_args(argv)
    try:
        plan = lade_plan(a.plan)
        sp = baue_spuren(plan, a.dauer or plan["dauer"], a.stimme_lufs, geraeusche_an=not a.ohne_geraeusche,
                         musik=a.musik, seed=a.seed)
    except (PlanFehler, ValueError) as e:
        print(f"Fehler: {e}", file=sys.stderr)
        return 2
    a.ordner.mkdir(parents=True, exist_ok=True)
    schreibe_wav24(a.ordner / "geraeusche.wav", sp.geraeusche)
    schreibe_wav24(a.ordner / "bett.wav", sp.bett)
    for c in sp.liste:
        print(f"{c['t']:8.3f} s  {c['geraeusch']:<11} V{c['variante']}  {c['pegel_db']:+6.1f} dB → "
              f"{c['lufs']:6.1f} LUFS  Wort-Schutz bis -{c['wortschutz_db']:.1f} dB → {c['hoerbar_lu']:+.1f} LU "
              f"zur Stimme{'  (kaum hörbar)' if c['hoerbar_lu'] < KAUM_HOERBAR_LU else ''}")
    for b in sp.teppiche:
        print(f"{b['von']:8.3f}–{b['bis']:.3f} s  {b['geraeusch']}  {b['pegel_db']:+6.1f} dB → {b['lufs']:6.1f} LUFS")
    print(f"Fertig: {a.ordner}/geraeusche.wav, bett.wav ({len(sp.liste)} Geräusche, {len(sp.teppiche)} Teppiche, "
          f"Musik: {sp.musik or 'aus'})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
