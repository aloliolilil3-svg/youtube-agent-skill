#!/usr/bin/env python3
"""Baut das Drehbuch zu Film 040 „There's Only One Drop of Water in Space“ (englisch). Ausgabe: DATEI (1. Argument)."""
import json, re, sys

JORI = {"name": "Jori", "alter": "kind", "haut": "hell", "haare": "kurz", "haarfarbe": "#9a5a2e", "oberteil": "gelb", "aermel": "lang",
        "motiv": "blitz", "motivfarbe": "#e0403a", "hose": "dunkelblau", "schuhe": "rot"}
FEUER = {"name": "Fire God", "koerper": "wuerfelgott"}
EIS = {"name": "Ice Goddess", "koerper": "wuerfelgott", "stein": "#86c4ee", "glut": "#3fb4ff", "haar": "kristalle", "bart": False, "gewand": True, "glas": 0.3, "leuchten": 0.6, "gesicht": "#c6e4f8", "augenfarbe": "#0d3b66"}
FIGUREN = {
    "jori": {**JORI, "extras": ["waschmaschinenrakete", "glashelm"]},
    "jori_erde": JORI,
    "oma": {"name": "Grandma Bolzen", "alter": "senior", "haut": "hell", "haare": "dutt", "oberteil": "#2f6fdb", "aermel": "lang", "unterteil": "rock", "hose": "#6d4c8a", "schuhe": "braun", "extras": ["schwimmbrille_stirn", "schuerze"], "extra_farbe": "#8a5a33"},
    "feuer": FEUER, "eis": EIS, "eis_krone": {**EIS, "krone": "schnee"},
    "ente": {"name": "Duck", "koerper": "ente", "gefieder": "#ffd23f", "schnabel": "#ff8a1f"},
}
GARTEN = {"name": "garten_haus", "hausfarbe": "#ffe9c2", "dachfarbe": "#c94f3a", "tuerfarbe": "#3f8f6b", "hundehuette": False}
TROPFEN = {"id": "tropfen", "typ": "riesentropfen", "groesse": 2.4, "pos": [0, 4.8, 0]}
GESICHT = {"id": "gesicht", "typ": "weltallgesicht", "groesse": 7, "pos": [0, 38, -60]}
BLUME = {"id": "blume", "typ": "topfblume", "form": "stern", "farbe": "#ffc21a", "mitte": "#fff6d0", "leuchten": 0.7, "gefaessfarbe": "#e8574a", "offen": 0}

def kam(pos, blick, fov, pos_ende=None, blick_ende=None, **k):
    d = {"pos": pos, "blick": blick, "fov": fov}
    if pos_ende: d["pos_ende"] = pos_ende
    if pos_ende or not isinstance(blick, str): d["bewegung"] = "statisch"      # eigene Fahrt; sonst fährt die Engine 6 % des Blickabstands heran (bei fernen Zielen viele Meter)
    if blick_ende: d["blick_ende"] = blick_ende
    d.update(k); return d
def ein(k, von=None, notiz=None, **x):
    d = {}
    if von is not None: d["von"] = von
    d["kamera"] = k; d.update(x)
    if notiz: d["notiz"] = notiz
    return d
def tr(von, bis=None, **z):
    d = {"typ": "riesentropfen", "requisit": "tropfen", "von": von}
    if bis is not None: d["bis"] = bis
    d.update(z); return d
def ge(was, von, **z): return {"typ": "weltallgesicht", "requisit": "gesicht", "was": was, "von": von, **z}

SZ = []
def zeit(e, von):
    """Zahlen in von/bis zählen ab Szenenbeginn (das Drehbuch selbst rechnet in Filmsekunden)."""
    e = dict(e)
    for f in ("von", "bis"):
        if isinstance(e.get(f), (int, float)) and von is not None:
            m = re.fullmatch(r"(.*?)([+-][0-9.]+)?", von); o = float(m.group(2) or 0) + e[f]
            e[f] = m.group(1) + (f"{o:+.2f}" if abs(o) > 1e-6 else "")
    return e
def szene(id, ort, von, figuren, einstellungen, requisiten=(), aktionen=(), effekte=(), licht=None, notiz=None):
    s = {"id": id, "ort": ort}
    if von is not None: s["von"] = von
    if licht: s["licht"] = licht
    s["figuren"] = figuren
    if requisiten: s["requisiten"] = list(requisiten)
    if aktionen: s["aktionen"] = [zeit(a, von) for a in aktionen]
    if effekte: s["effekte"] = [zeit(e, von) for e in effekte]
    s["einstellungen"] = einstellungen
    if notiz: s["notiz"] = notiz
    SZ.append(s)

GOETTER = {"feuer": {"spot": "feuerplanet", "richtung": 40}, "eis": {"spot": "eisplanet", "richtung": -40}}
LEER = {"name": "weltall", "feuerplanet": False, "eisplanet": False}

# ------------------------------------------------------------------ 1 Auftakt (S01–S02)
szene("A_tropfen", "weltall", None,
      {"feuer": {"spot": "feuerplanet", "richtung": 40, "ausdruck": "stern_augen", "blick": "tropfen"}, "eis": {"spot": "eisplanet", "richtung": -40, "ausdruck": "stern_augen", "blick": "tropfen"}},
      [ein(kam([0, 5.0, 27], [0, 6.9, 0], 52, pos_ende=[0.5, 5.6, 11.2], blick_ende=[0, 7.7, 0], easing="raus"), notiz="E01 Hook: zwei Götter, ein riesiger Tropfen, darüber zwei stille Monde – schnelle Fahrt auf den Tropfen"),
       ein(kam([0, 2.6, 26], [0, 5.6, 0], 56, pos_ende=[0, 2.9, 24]), von="S02-0.1", notiz="E02 beide Götter greifen nach dem Tropfen")],
      [TROPFEN, GESICHT],
      [{"wer": "feuer", "was": "haende_hoch", "von": "S01.ende-0.1", "bis": "S03"}, {"wer": "eis", "was": "haende_hoch", "von": "S01.ende+0.1", "bis": "S03"}],
      [tr("S01+0.9", "S02", wackeln=0.05), tr("S02+0.1", "S03", dehnen=0.32, wackeln=0.12, ein=0.5, federn=True), {"typ": "funkeln", "an": "tropfen", "von": 0.6, "bis": "S02"}])

szene("A2_gierig", LEER, "S02~god-0.05",
      {"feuer": {"pos": [-1.46, 3.75, -0.2], "richtung": 26, "ausdruck": "stern_augen", "blick": "tropfen"}, "eis": {"pos": [1.50, 3.75, -0.9], "richtung": -26, "ausdruck": "stern_augen", "blick": "tropfen"}},
      [ein(kam([0, 6.9, 9.7], [0, 6.45, 0], 42, pos_ende=[0, 6.9, 8.9]), notiz="E03 Nase an Nase: zwei riesige Gesichter mit Sternchenaugen, der Tropfen dazwischen")],
      [{**TROPFEN, "groesse": 0.5, "pos": [0, 5.92, 0.9]}],
      [], [tr(0, "S03-0.05", dehnen=0.34, wackeln=0.16, ein=0.4, federn=True)])

# ------------------------------------------------------------------ 2 Feuergott (S03)
szene("B_feuer", "weltall", "S03-0.05", {"feuer": {"spot": "feuerplanet", "richtung": 12, "ausdruck": "heiss"}},
      [ein(kam([-3.9, 1.2, 7.6], [-5.4, 2.5, 0], 50, pos_ende=[-4.1, 1.3, 7.1]), notiz="E03 er hüpft auf seinem glühenden Planeten von einem Fuß auf den anderen"),
       ein(kam([-4.1, 3.4, 7.6], [-4.75, 2.95, 0], 42, pos_ende=[-4.2, 3.4, 7.2]), von="S03~cool-0.1", notiz="E04 Denkblase: ein kühler See mit Ente")],
      [], [{"wer": "feuer", "was": "hopsen", "von": 0, "bis": "S03~cool-0.1"}, {"wer": "feuer", "ausdruck": "vertraeumt", "von": "S03~cool+0.15"}],
      [{"typ": "gedankenbild", "an": "feuer.gesicht", "bild": "see", "von": "S03~cool+0.02", "bis": "S04-0.05", "min_bild": 0.44, "versatz": [1.0, 0.95]}])

# ------------------------------------------------------------------ 3 Eisgöttin (S04)
szene("C_eis", "weltall", "S04-0.05", {"eis": {"spot": "eisplanet", "richtung": -12, "ausdruck": "hochnaesig"}},
      [ein(kam([4.0, 3.4, 8.0], [4.75, 2.95, 0], 42, pos_ende=[4.2, 3.4, 7.2]), notiz="E05 Denkblase: eine Krone aus Eis")],
      [], [{"wer": "eis", "ausdruck": "vertraeumt", "von": "S04~wants"}, {"wer": "eis", "was": "arme_verschraenken", "von": "S04+0.05", "bis": "S05"}],
      [{"typ": "gedankenbild", "an": "eis.gesicht", "bild": "eiskrone", "von": "S04~wants-0.1", "bis": "S05-0.05", "min_bild": 0.44, "versatz": [-1.0, 0.95]}])

# ------------------------------------------------------------------ 4 Oma und die Sternblume (S05)
szene("D_oma", GARTEN, "S05-0.05",
      {"oma": {"pos": [1.05, 0, -0.9], "richtung": -8, "ausdruck": "traurig"}, "jori_erde": {"pos": [0.05, 0, -0.35], "richtung": 14, "ausdruck": "besorgt"}},
      [ein(kam([0.35, 1.25, 2.1], [0.30, 0.92, -0.4], 40, pos_ende=[0.35, 1.25, 1.9]), notiz="E06 Jori: nur ein Schluck"),
       ein(kam([0.75, 1.3, 1.35], [1.0, 1.02, -0.9], 42, pos_ende=[0.8, 1.3, 1.1]), von="S05~Grandma's-0.05", notiz="E07 Omas verwelkte Sternblume in der Teekanne")],
      [{**BLUME, "an": "oma.haende"}],
      [{"wer": "jori_erde", "was": "reden", "von": 0, "bis": "S05~Grandma's"}, {"wer": "oma", "was": "anschauen", "ziel": "blume", "von": 0, "bis": "S06"}], licht="goldene_stunde")

# ------------------------------------------------------------------ 5 Start (S06)
szene("E_start", GARTEN, "S06-0.05",
      {"oma": {"pos": [1.25, 0, -1.7], "richtung": -30, "ausdruck": "freude", "blick": "jori"}, "jori": {"pos": [0.0, 0.12, -0.9], "richtung": 6, "ausdruck": "entschlossen"}},
      [ein(kam([-0.9, 0.55, 2.0], [0.12, 1.35, -0.9], 62, pos_ende=[-0.7, 0.45, 1.9], blick_ende=[0.12, 2.0, -0.9]), notiz="E08 die Waschmaschine hebt ab"),
       ein(kam([2.4, 35.0, 2.6], "jori", 54), von="S06~washing-0.1", notiz="E09 über den Dächern, sie schießt an der Kamera vorbei")],
      [{**BLUME, "an": "jori.hand_links", "groesse": 0.9}],
      [{"wer": "jori", "was": "schweben", "hoehe": 31, "aufstieg": 3.2, "drehen": 0, "taumeln": 0.12, "von": "S06+0.35", "bis": "S06.ende"}, {"wer": "oma", "was": "winken", "von": "S06+0.3", "bis": "S06.ende"},
       {"wer": "jori", "ausdruck": "freude", "von": "S06~flew+0.2"}],
      [{"typ": "staubwolke", "an": "jori.fuesse", "von": "S06+0.1", "staerke": 1.2}, {"typ": "puff", "pos": [0, 0.3, -0.9], "von": "S06+0.3", "staerke": 1.2}], licht="goldene_stunde")

# ------------------------------------------------------------------ 6 Ankunft unter den zwei Monden (S07)
szene("F0_flug", LEER, "S06.ende", {"jori": {"pos": [0.2, 2.6, 12.0], "richtung": 6, "ausdruck": "freude"}},
      [ein(kam([-0.7, 4.3, 18.8], "jori", 44), notiz="E11 Flug durchs All, das Gesicht wird immer größer vor Staunen")],
      [{**BLUME, "an": "jori.hand_links", "groesse": 0.9}],
      [{"wer": "jori", "was": "schweben_zu", "ziel": [0.0, 3.2, 15.6], "hoehe": 3.2, "drehen": 0, "taumeln": 0.25, "von": 0, "bis": "S07~floated"}, {"wer": "jori", "ausdruck": "wow", "von": 0.25}])
szene("F_ankunft", "weltall", "S07~floated", {"jori": {"pos": [0.9, 3.2, 10.5], "richtung": 180, "ausdruck": "wow"}},
      [ein(kam([1.5, 3.9, 17.6], [0.1, 8.0, 0], 54, pos_ende=[0.5, 4.1, 15.4], blick_ende=[0.05, 9.6, 0]), notiz="E10 ganz klein vor dem riesigen Tropfen, darüber zwei stille Monde (der Hinweis)")],
      [TROPFEN, GESICHT, {**BLUME, "an": "jori.hand_links", "groesse": 0.9}],
      [{"wer": "jori", "was": "schweben_zu", "ziel": [0.5, 5.0, 7.0], "hoehe": 5.0, "drehen": 0, "taumeln": 0.15, "von": 0, "bis": "S08"}],
      [tr(0, "S08", wackeln=0.03)])

# ------------------------------------------------------------------ 7 Ein Schluck, salzig (S08–S09)
szene("G_schluck", "weltall", "S08-0.05", {"jori": {"pos": [-0.29, 6.05, 3.31], "richtung": 155, "ausdruck": "pusten"}},
      [ein(kam([2.9, 7.5, 2.35], [0, 7.10, 2.78], 54, pos_ende=[2.7, 7.45, 2.35]), notiz="E11 ein Schluck mit dem Strohhalm")],
      [TROPFEN, {"id": "halm", "typ": "strohhalm", "laenge": 0.95, "pos": [-0.15, 7.11, 3.01], "richtung": 155}],
      [{"wer": "jori", "was": "schweben", "hoehe": 0, "drehen": 0, "taumeln": 0.0, "wippen": 0.0, "von": 0, "bis": "S09"}],
      [tr("S08+0.3", "S09", wackeln=0.07, klein=0.02)])
szene("G2_salzig", "weltall", "S09-0.05", {"jori": {"pos": [0, 6.0, 4.2], "richtung": 50, "ausdruck": "verwirrt"}},
      [ein(kam([2.0, 7.25, 5.75], [0, 6.98, 4.2], 38, pos_ende=[1.85, 7.2, 5.6]), notiz="E12 bäh, salzig! (der zweite Hinweis)")],
      [TROPFEN], [{"wer": "jori", "ausdruck": "ekel", "von": "S09~salty-0.05"}, {"wer": "jori", "was": "kopfschuetteln", "von": "S09~salty", "bis": "S10"}, {"wer": "jori", "was": "schweben", "hoehe": 0, "drehen": 0, "taumeln": 0.1, "von": 0, "bis": "S10"}])

# ------------------------------------------------------------------ 8 Der Feuergott greift an (S10)
szene("H_feuer", "weltall", "S10-0.05", {"feuer": {"spot": "feuerplanet", "richtung": 40, "ausdruck": "wuetend"}, "jori": {"pos": [0.3, 4.0, 5.0], "richtung": 20, "ausdruck": "schock", "sichtbar": True}},
      [ein(kam([-6.6, 2.4, 10.6], [-3.75, 4.7, 0], 56, pos_ende=[-6.3, 2.4, 10.0]), notiz="E13 der Feuergott schießt"),
       ein(kam([-1.4, 6.8, 13.4], [0.4, 6.7, 0], 50, pos_ende=[-1.1, 6.8, 12.4], wackeln=0.35), von="S10~and-0.05", notiz="E14 der Tropfen kocht, Jori wirbelt davon")],
      [TROPFEN],
      [{"wer": "feuer", "was": "zeigen", "ziel": "tropfen", "hand": "links", "von": 0, "bis": "S11"}, {"wer": "jori", "was": "schweben_zu", "ziel": [1.1, 3.5, 5.8], "hoehe": 3.5, "drehen": 190, "taumeln": 0.8, "von": "S10~and-0.05", "bis": "S11"}, {"wer": "jori", "ausdruck": "panik", "von": "S10~and"}],
      [{"typ": "strahl", "an": "feuer.hand_links", "zu": "tropfen", "farbe": "#ff7a1c", "dicke": 0.7, "von": "S10~God", "bis": "S11"},
       tr("S10~attacked", None, kochen=1, hitze=1, dampf=36, bleibt=True, ein=0.8)])

# ------------------------------------------------------------------ 9 Die Eisgöttin schlägt zurück (S11)
szene("I_eis", "weltall", "S11-0.05", {"eis": {"spot": "eisplanet", "richtung": -40, "ausdruck": "wuetend"}},
      [ein(kam([6.6, 2.4, 10.6], [3.75, 4.7, 0], 56, pos_ende=[6.3, 2.4, 10.0]), notiz="E15 die Eisgöttin schießt Kälte")],
      [TROPFEN], [{"wer": "eis", "was": "zeigen", "ziel": "tropfen", "hand": "rechts", "von": 0, "bis": "S11~back"}],
      [{"typ": "strahl", "an": "eis.hand_rechts", "zu": "tropfen", "farbe": "#7fd6ff", "dicke": 0.7, "von": "S11~Goddess", "bis": "S11~back"}, tr(0, None, kochen=0.6, hitze=1, bleibt=True, ein=0.05)])
szene("I2_zacken", "weltall", "S11~back", {"jori": {"pos": [5.35, 5.95, 1.7], "richtung": -62, "ausdruck": "schock"}},
      [ein(kam([4.5, 7.4, 9.4], [4.15, 6.95, 0.9], 46, pos_ende=[4.8, 7.3, 8.2]), notiz="E16 riesige Eiszacken – eine stoppt genau vor Joris Helm",
           zeitlupe={"bei": "S11~giant+0.18", "dauer": 0.9, "tempo": 0.3})],
      [TROPFEN],
      [{"wer": "jori", "was": "schweben", "hoehe": 0, "drehen": 0, "taumeln": 0.25, "von": 0, "bis": "S12"}, {"wer": "jori", "was": "haende_hoch", "von": "S11~giant+0.1", "bis": "S12"}],
      [tr(0, None, kochen=0.6, hitze=1, bleibt=True, ein=0.03), tr("S11~giant-0.05", None, eis=1.25, frost=1, federn=True, bleibt=True, ein=0.4)])

# ------------------------------------------------------------------ 10 Die Monde blinzeln (S12)
szene("J_blinzeln", "weltall", "S12-0.05", {**{k: {**v, "ausdruck": "wuetend"} for k, v in GOETTER.items()}, "jori": {"pos": [1.2, 4.2, 8.5], "richtung": 15, "ausdruck": "schock"}},
      [ein(kam([0, 4.4, 30], [0, 9.2, 0], 52, pos_ende=[0, 4.8, 28]), notiz="E17 mitten im Kampf"),
       ein(kam([0, 13, 14], [0, 36.4, -60], 54, pos_ende=[0, 14, 9]), von="S12~both-0.1", notiz="E18 beide Monde gehen zu – und wieder auf")],
      [TROPFEN, GESICHT],
      [{"wer": "feuer", "was": "zeigen", "ziel": "tropfen", "hand": "links", "von": 0, "bis": "S13"}, {"wer": "eis", "was": "zeigen", "ziel": "tropfen", "hand": "rechts", "von": 0, "bis": "S13"}, {"wer": "jori", "was": "schweben", "hoehe": 0, "drehen": 0, "taumeln": 0.2, "von": 0, "bis": "S13"}],
      [{"typ": "strahl", "an": "feuer.hand_links", "zu": "tropfen", "farbe": "#ff7a1c", "dicke": 0.7, "von": 0, "bis": "S12~both-0.15"}, {"typ": "strahl", "an": "eis.hand_rechts", "zu": "tropfen", "farbe": "#7fd6ff", "dicke": 0.7, "von": 0, "bis": "S12~both-0.15"},
       tr(0, None, eis=1.25, frost=1, kochen=0.7, hitze=1, bleibt=True, ein=0.03),
       ge("blinzeln", "S12~blinked+0.05", dauer=0.75, schluss=0.32)])

# ------------------------------------------------------------------ 11 Es sind Augen (S13–S15)
szene("K_augen", "weltall", "S13-0.05", {**{k: {**v, "ausdruck": "schock"} for k, v in GOETTER.items()}, "jori": {"pos": [0.4, 4.2, 6.0], "richtung": 200, "ausdruck": "schock"}},
      [ein(kam([-8.5, 34.5, -30], [-12.6, 36.2, -60], 40, pos_ende=[-9.2, 34.8, -31]), notiz="E19 ein Mond von ganz nah: das Lid hebt sich, darunter eine Iris"),
       ein(kam([0, 26, 16], [0, 37.0, -60], 54, pos_ende=[0, 27, 13]), von="S14-0.05", notiz="E20 zwei Augen schauen uns an"),
       ein(kam([-1.5, -4, 44], [0, 16.8, -60], 50, pos_ende=[-9.5, -4, 44]), von="S15-0.05", notiz="E21 die Kamera gleitet zur Seite: der Tropfen sitzt wie eine Träne unter dem Auge")],
      [TROPFEN, GESICHT], [{"wer": "jori", "was": "schweben", "hoehe": 0, "drehen": 0, "taumeln": 0.1, "von": 0, "bis": "S16"}],
      [ge("blinzeln", 0, dauer=1.05, schluss=0.12, zu="augen"), ge("blick", "S14+0.1", dauer=0.3, blick=[0, -0.35]), ge("zustand", "S15-0.05", dauer=1.0, zu="traurig"),
       tr("S14", None, traene=1, bleibt=True, ein=1.4)])

# ------------------------------------------------------------------ 12 Der Weltraum weint (S16)
szene("L_weint", LEER, "S16-0.05", {"jori": {"pos": [-5.1, 1.85, 20.3], "richtung": 184, "ausdruck": "traurig"}},
      [ein(kam([-5.6, 3.6, 25.4], [0, 23.0, -60], 56, pos_ende=[-5.6, 3.6, 28.2]), notiz="E22 Jori ganz klein vor dem riesigen traurigen Gesicht")],
      [{**TROPFEN}, {**GESICHT, "zustand": "traurig"}], [{"wer": "jori", "was": "schweben", "hoehe": 0, "drehen": 0, "taumeln": 0.1, "von": 0, "bis": "S17"}],
      [tr(0, None, traene=1, bleibt=True, ein=0.03), tr("S16", "S17-0.05", wackeln=0.05)])

# ------------------------------------------------------------------ 13 Niemand hat gefragt (S17)
szene("M_goetter", "weltall", "S17-0.05", {"feuer": {"spot": "feuerplanet", "richtung": 20, "ausdruck": "besorgt"}, "eis": {"spot": "eisplanet", "richtung": -20, "ausdruck": "traurig"}},
      [ein(kam([-3.4, 5.4, 6.4], [-5.3, 2.75, 0], 44, pos_ende=[-3.6, 5.2, 6.0]), notiz="E23 der Feuergott lässt die Hand sinken"),
       ein(kam([3.4, 5.4, 6.4], [5.3, 2.75, 0], 44, pos_ende=[3.6, 5.2, 6.0]), von="S17~his", notiz="E24 die Eisgöttin schämt sich")],
      [], [{"wer": "feuer", "was": "kopf_kratzen", "von": "S17+0.1", "bis": "S17~his"}, {"wer": "feuer", "ausdruck": "peinlich", "von": "S17+0.5"}, {"wer": "eis", "ausdruck": "peinlich", "von": "S17~his+0.4"}])
szene("M2_jori", "weltall", "S17~but-0.05", {"jori": {"pos": [0, 5.6, 6.0], "richtung": 0, "ausdruck": "traurig"}},
      [ein(kam([0.7, 7.0, 8.9], [0, 6.62, 6.0], 42, pos_ende=[0.5, 7.0, 8.4]), notiz="E25 Jori schaut auf die Blume – und hat eine Idee")],
      [{**BLUME, "pos": [0, 6.20, 6.24], "groesse": 0.85}], [{"wer": "jori", "was": "schweben", "hoehe": 0, "drehen": 0, "taumeln": 0.0, "wippen": 0.0, "von": 0, "bis": "S18"}, {"wer": "jori", "was": "anschauen", "ziel": "blume", "von": "S17~but+0.1", "bis": "S17~wrong"}, {"wer": "jori", "ausdruck": "guetig", "von": "S17~wrong"}])

# ------------------------------------------------------------------ 14 Die Blume (S18)
szene("N_blume", "weltall", "S18-0.05", {"jori": {"pos": [8.2, 33.5, -46.2], "richtung": 160, "ausdruck": "guetig"}},
      [ein(kam([5.5, 35.1, -42.0], [9.1, 35.6, -50], 52, pos_ende=[5.8, 35.1, -42.6]), notiz="E26 winzig vor dem riesigen Auge hält er ihm die Blume hin")],
      [{**GESICHT, "zustand": "traurig"}, {**BLUME, "an": "jori.hand_links", "groesse": 1.6}],
      [{"wer": "jori", "was": "schweben_zu", "ziel": [8.8, 34.2, -47.6], "hoehe": 34.2, "drehen": 0, "taumeln": 0.05, "von": 0, "bis": "S19"}, {"wer": "jori", "was": "zeigen", "ziel": [12.6, 39.5, -58], "hand": "links", "von": "S18+0.15", "bis": "S19"}],
      [ge("blick", 0, dauer=0.7, blick=[-0.28, -0.32]), ge("zustand", "S18~flower-0.1", dauer=0.6, zu="staunen"), {"typ": "oeffnen", "requisit": "blume", "von": "S18~flower-0.05", "dauer": 0.5}])

# ------------------------------------------------------------------ 15 Der Himmel lächelt (S19)
szene("O_laecheln", "weltall", "S19-0.05", {**{k: {**v, "ausdruck": "wow"} for k, v in GOETTER.items()}},
      [ein(kam([-6.2, 0.5, 50], [0, 17.5, -40], 52, pos_ende=[-6.6, 0.5, 45]), notiz="E27 das ganze Gesicht lächelt")],
      [TROPFEN, {**GESICHT, "zustand": "staunen"}], [], [ge("zustand", "S19~whole-0.15", dauer=0.8, zu="froh"), tr(0, None, traene=1, bleibt=True, ein=0.03), tr("S19~smiled", "S20-0.05", wackeln=0.12)])

# ------------------------------------------------------------------ 16 Der erste Regen im Weltraum (S20)
szene("P_regen", "weltall", "S20-0.05", {**{k: {**v, "ausdruck": "jubel"} for k, v in GOETTER.items()}},
      [ein(kam([-1.0, 4.6, 31], [0, 10.4, 0], 52, pos_ende=[0.6, 4.6, 29]), notiz="E28 die Träne platzt – Zeitlupe", zeitlupe={"bei": "S20~burst+0.22", "dauer": 0.8, "tempo": 0.3})],
      [TROPFEN, {**GESICHT, "zustand": "froh"}], [{"wer": "feuer", "was": "jubeln", "von": "S20~burst+0.2", "bis": "S20~first-0.05"}, {"wer": "eis", "was": "jubeln", "von": "S20~burst+0.3", "bis": "S20~first-0.05"}],
      [tr(0, None, traene=1, bleibt=True, ein=0.03), tr(0, "S20~burst", wackeln=0.22, ein=0.5), {"typ": "tropfen_platzt", "requisit": "tropfen", "von": "S20~burst", "bis": "S20~first-0.05", "blitz": 0.45}])
szene("P2_jori", "weltall", "S20~first-0.05", {"jori": {"pos": [0, 5.3, 8.0], "richtung": 5, "ausdruck": "jubel"}},
      [ein(kam([0.6, 6.0, 12.2], [0, 6.4, 8.0], 46, pos_ende=[0.4, 6.0, 11.6]), notiz="E29 Jori mitten im ersten Regen im Weltraum")],
      [TROPFEN, {**GESICHT, "zustand": "froh"}, {**BLUME, "an": "jori.hand_links", "offen": 1}],
      [{"wer": "jori", "was": "schweben", "hoehe": 0.3, "drehen": 0, "taumeln": 0.3, "von": 0, "bis": "S21-0.05"}, {"wer": "jori", "was": "haende_hoch", "von": 0.1, "bis": "S21-0.05"}],
      [{"typ": "tropfen_platzt", "requisit": "tropfen", "von": 0, "bis": "S21-0.05", "blitz": 0, "tempo": 9, "bremsen": 1.4}])

# ------------------------------------------------------------------ 17 Jeder bekommt, was er sich wünscht (S21)
szene("Q_see", {"name": "weltall", "see": 1}, "S21-0.05", {"feuer": {"spot": "see", "richtung": 10, "ausdruck": "jubel"}, "ente": {"pos": [-4.45, 0.05, 1.05], "richtung": 25, "ausdruck": "freude"}},
      [ein(kam([-3.7, 3.7, 6.9], [-5.3, 1.35, 0], 50, pos_ende=[-3.9, 3.5, 6.4]), notiz="E30 der Feuergott badet mit Ente")],
      [], [{"wer": "feuer", "was": "haende_hoch", "von": 0.1, "bis": "S21~ice-0.05"}], [{"typ": "platsch", "pos": [-5.6, 0.1, -0.6], "von": 0.05, "staerke": 0.8}])
szene("Q2_schnee", {"name": "weltall", "schnee": 1}, "S21~ice-0.05", {"eis_krone": {"spot": "eisplanet", "richtung": -12, "ausdruck": "stolz"}},
      [ein(kam([3.4, 3.3, 8.0], [5.3, 3.0, 0], 46, pos_ende=[3.6, 3.4, 7.4]), notiz="E31 die Eisgöttin mit Krone aus Schnee")],
      [], [{"wer": "eis_krone", "was": "arme_ausbreiten", "von": 0.05, "bis": "S21~and-0.05"}], [{"typ": "schnee", "von": 0, "bis": "S21~and-0.05"}])
szene("Q3_garten", GARTEN, "S21~and-0.05", {"oma": {"pos": [0.55, 0, -1.3], "richtung": 0, "ausdruck": "baff"}},
      [ein(kam([0.4, 1.7, 2.2], [0.5, 0.95, -1.4], 56, pos_ende=[0.4, 2.0, 2.4]), notiz="E32 der ganze Garten blüht auf")],
      [{"id": "garten", "typ": "blumenbeet", "pos": [0.5, 0, -0.9], "breite": 7, "tiefe": 4.4, "anzahl": 190, "form": "stern", "leuchten": 0.4, "farben": ["#ffc21a", "#ff6ab8", "#4db8ff", "#b58bff"], "freihalten": [[0.05, -0.4, 0.42]]}],
      [{"wer": "oma", "was": "jubeln", "von": "S21~whole", "bis": "S22-0.05"}, {"wer": "oma", "ausdruck": "jubel", "von": "S21~whole"}],
      [{"typ": "oeffnen", "requisit": "garten", "von": "S21~Grandma-0.1", "bis": "S21~garden+0.1", "federn": False}], licht="goldene_stunde")

# ------------------------------------------------------------------ 18 Winken (S22) – Schleife zum ersten Bild
BEET = {"id": "garten", "typ": "blumenbeet", "pos": [0.4, 0, 0.6], "breite": 8, "tiefe": 3.4, "anzahl": 150, "form": "stern", "leuchten": 0.5, "farben": ["#ffc21a", "#ff6ab8", "#4db8ff", "#b58bff"], "offen": 1, "freihalten": [[0.45, 0.35, 0.5], [-0.65, 0.5, 0.45]]}
HIMMEL = {"id": "gesicht", "typ": "weltallgesicht", "groesse": 6, "pos": [0.3, 48, 76], "richtung": 180, "glanz": 0.72, "hof": 0.35}
szene("R_winken", {**GARTEN, "wolken": 0, "nachbarn": False}, "S22-0.05", {"oma": {"pos": [0.85, 0, 0.95], "richtung": -4, "ausdruck": "guetig"}, "jori_erde": {"pos": [-0.25, 0, 1.1], "richtung": 4, "ausdruck": "freude"}},
      [ein(kam([0.3, 1.0, -3.0], [0.3, 2.65, 3.0], 60, pos_ende=[0.3, 1.05, -2.6]), notiz="E35 Jori und Oma winken dem Himmel – er lächelt zurück")],
      [{**HIMMEL, "zustand": "froh"}, BEET],
      [{"wer": "jori_erde", "was": "winken", "von": "S22+0.2", "bis": "S22.ende"}, {"wer": "oma", "was": "winken", "von": "S22~space", "bis": "S22.ende"}], licht="daemmerung")
szene("S_zwinkern", {**GARTEN, "wolken": 0, "nachbarn": False}, "S22.ende", {},
      [ein(kam([0.3, 0.55, -2.5], [0.3, 13.2, 28], 58, pos_ende=[0.3, 0.62, -2.35]), notiz="E36 ein Auge zwinkert – dann sind es wieder zwei stille Monde (Schleife zum ersten Bild)")],
      [{**HIMMEL, "zustand": "froh"}, {**BEET, "leuchten": 0.7}], [],
      [ge("zwinkern", "S22.ende+0.4", dauer=0.75, seite="rechts"), ge("zustand", "S22.ende+1.3", dauer=0.6, zu="monde")], licht="nacht")

D = {"format": "rryum-drehbuch/1", "titel": "There's Only One Drop of Water in Space", "geschichte": "en/040-only-one-drop", "zufall": 40,
     "notizen": "Film 040 (Idee des Besitzers): Der einzige Wassertropfen im Weltraum ist eine Träne – die zwei Monde sind die Augen des Weltalls. Hinweise: E01/E10 zwei stille Monde, S09 salzig.",
     "figuren": FIGUREN, "szenen": SZ}
json.dump(D, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("geschrieben:", sys.argv[1], len(SZ), "Szenen", sum(len(s["einstellungen"]) for s in SZ), "Einstellungen")
