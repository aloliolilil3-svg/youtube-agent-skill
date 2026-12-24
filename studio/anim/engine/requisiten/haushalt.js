// Requisiten: Möbel und Haushaltsgeräte (Bibliothek). Bauteile in ../bibliothek/moebel.js.
// Öffnende Requisiten (Kühlschrank, Toaster, Schrank, Waschmaschine, Tiefkühltruhe) haben
// den Parameter „offen“ (Grundzustand) und lassen sich mit dem Effekt „oeffnen“ animieren.

import { registriereRequisit } from '../registry.js';
import * as M from '../bibliothek/moebel.js';
import { grundzustand } from '../bibliothek/teile.js';

const FARBE = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });
const OFFEN = { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'Grundzustand: 0 = zu, 1 = ganz offen (animiert öffnen: Effekt „oeffnen“)' };

const mitOffen = (fn) => (ctx, o) => { const g = fn(ctx, o); g.userData.offen_standard = o.offen ?? 0; return g; };

registriereRequisit({
  name: 'kuehlschrank', aliase: ['fridge', 'kuehli'],
  beschreibung: 'Runder Retro-Kühlschrank mit Tür, Fächern und Licht innen – Inhalt Essen, Eis oder leer; Tür öffnet mit dem Effekt „oeffnen“.',
  groesse: 1.8, griff: 'beide',
  parameter: {
    farbe: FARBE('#e9f1f4', 'Gehäuse'), griff: FARBE('#c8ccd4', 'Griff'),
    inhalt: { typ: 'wahl', werte: ['essen', 'eis', 'leer'], standard: 'essen', beschreibung: 'was drin ist' },
    offen: OFFEN,
  },
  baue: mitOffen((ctx, o) => M.kuehlschrank(ctx, o)),
  animiere: grundzustand,
});

registriereRequisit({
  name: 'toaster',
  beschreibung: 'Roter Toaster mit zwei Toastscheiben – mit „oeffnen“ springt der Toast heraus.',
  groesse: 0.35, griff: 'beide',
  parameter: { farbe: FARBE('#d9534f', 'Gehäuse'), offen: OFFEN },
  baue: mitOffen((ctx, o) => M.toaster(ctx, o)),
  animiere: grundzustand,
});

registriereRequisit({
  name: 'sofa', aliase: ['couch'],
  beschreibung: 'Gemütliches Sofa mit Kissen (Sitzhöhe ≈ 0.46 m) – auch als Möbel-Haustier.',
  groesse: 2.9, griff: 'beide',
  parameter: { farbe: FARBE('#3f6fb5', 'Bezug'), plaetze: { typ: 'ganzzahl', min: 2, max: 3, standard: 3, beschreibung: 'Sitzplätze' }, kissenfarbe: FARBE('#f2c14e', 'Kissen') },
  baue: (ctx, o) => M.sofa(ctx, o),
});

registriereRequisit({
  name: 'sessel', aliase: ['armchair'],
  beschreibung: 'Dicker Ohrensessel.',
  groesse: 1.0, griff: 'beide',
  parameter: { farbe: FARBE('#8f4f8f', 'Bezug') },
  baue: (ctx, o) => M.sessel(ctx, o),
});

registriereRequisit({
  name: 'stehlampe', aliase: ['lampe', 'floor_lamp'],
  beschreibung: 'Stehlampe mit warm leuchtendem Schirm (optional mit eigenem Licht).',
  groesse: 1.85, griff: 'hand', halte_versatz: [0, -0.55, 0.05],
  parameter: { farbe: FARBE('#fff0d0', 'Lampenschirm'), leuchtet: { typ: 'bool', standard: true, beschreibung: 'Schirm leuchtet' }, licht: { typ: 'bool', standard: false, beschreibung: 'zusätzlich echtes Licht (kostet Rechenzeit)' } },
  baue: (ctx, o) => M.stehlampe(ctx, o),
});

registriereRequisit({
  name: 'bett', aliase: ['bed'],
  beschreibung: 'Kinderbett mit Kissen und Decke (Liegehöhe ≈ 0.52 m, Kopfende hinten).',
  groesse: 2.1, griff: 'beide',
  parameter: { farbe: FARBE('#7ec8f2', 'Bettdecke'), rahmen: FARBE('#c08a5a', 'Holzrahmen') },
  baue: (ctx, o) => M.bett(ctx, o),
});

registriereRequisit({
  name: 'regal', aliase: ['buecherregal', 'shelf'],
  beschreibung: 'Regal mit Büchern oder Spielzeug.',
  groesse: 1.9, griff: 'beide',
  parameter: {
    farbe: FARBE('#8a5a33', 'Holz'), inhalt: { typ: 'wahl', werte: ['buecher', 'spielzeug', 'leer'], standard: 'buecher' },
    breite: { typ: 'zahl', min: 0.5, max: 3, standard: 1.2, beschreibung: 'Breite in m' }, hoehe: { typ: 'zahl', min: 0.6, max: 2.6, standard: 1.9, beschreibung: 'Höhe in m' },
  },
  baue: (ctx, o) => M.regal(ctx, { ...o, b: o.breite, h: o.hoehe }),
});

registriereRequisit({
  name: 'schrank', aliase: ['kleiderschrank', 'wardrobe'],
  beschreibung: 'Kleiderschrank mit zwei Türen (öffnen mit „oeffnen“ – zum Verstecken!).',
  groesse: 2.0, griff: 'beide',
  parameter: { farbe: FARBE('#f2e6d0'), offen: OFFEN },
  baue: mitOffen((ctx, o) => M.schrank(ctx, o)),
  animiere: grundzustand,
});

registriereRequisit({
  name: 'kommode', aliase: ['nachttisch'],
  beschreibung: 'Kommode mit Schubladen (klein = Nachttisch über „groesse“).',
  groesse: 0.9, griff: 'beide',
  parameter: { farbe: FARBE('#f2e6d0') },
  baue: (ctx, o) => M.kommode(ctx, o),
});

registriereRequisit({
  name: 'fernseher', aliase: ['tv', 'fernsehen'],
  beschreibung: 'Fernseher auf einem Lowboard mit eigenem Bildschirmtext (z. B. „EILMELDUNG“).',
  groesse: 1.2, griff: 'beide',
  parameter: {
    text: { typ: 'text', max_laenge: 60, standard: '', beschreibung: 'Text auf dem Bildschirm (leer = aus)' },
    hintergrund: FARBE('#1f6fd1', 'Bildschirmfarbe bei Text'), textfarbe: FARBE('#ffffff'),
    lowboard: { typ: 'bool', standard: true, beschreibung: 'mit Möbel darunter' },
  },
  baue(ctx, o) {
    const g = M.fernseher(ctx, o);
    if (o.text) {
      const tex = ctx.textTextur({ text: o.text, farbe: o.textfarbe, hintergrund: o.hintergrund, breite: 960, hoehe: 540, polster: 0.1, schrift: 'lilita' });
      const m = g.userData.schirm.material;
      m.color.set(0xffffff); m.map = tex; m.emissive = new ctx.THREE.Color(1, 1, 1); m.emissiveMap = tex; m.emissiveIntensity = 0.85; m.needsUpdate = true;
    }
    return g;
  },
});

registriereRequisit({
  name: 'waschmaschine', aliase: ['washing_machine'],
  beschreibung: 'Waschmaschine mit Bullauge (Tür öffnet mit „oeffnen“).',
  groesse: 0.9, griff: 'beide',
  parameter: { farbe: FARBE('#f4f6f6'), offen: OFFEN },
  baue: mitOffen((ctx, o) => M.waschmaschine(ctx, o)),
  animiere: grundzustand,
});

registriereRequisit({
  name: 'uhr', aliase: ['wanduhr', 'clock'],
  beschreibung: 'Runde Uhr mit Zeigern auf einer festen Uhrzeit (an die Wand: richtung und pos, Vorderseite +Z).',
  groesse: 0.45, griff: 'beide',
  parameter: {
    uhrzeit: { typ: 'text', max_laenge: 5, standard: '10:00', muster: '^\\d{1,2}:\\d{2}$', muster_text: 'Uhrzeit als "HH:MM", z. B. "10:00".', beschreibung: 'gezeigte Uhrzeit' },
    farbe: FARBE('#e0403a', 'Rand'), radius: { typ: 'zahl', min: 0.08, max: 1.5, standard: 0.22, beschreibung: 'Radius in m' },
  },
  baue: (ctx, o) => M.wanduhr(ctx, o),
});

registriereRequisit({
  name: 'pflanze', aliase: ['topfpflanze', 'plant'],
  beschreibung: 'Grüne Topfpflanze.',
  groesse: 1.0, griff: 'beide',
  parameter: { topf: FARBE('#c96a3b', 'Topf') },
  baue: (ctx, o) => M.pflanze(ctx, o),
});

registriereRequisit({
  name: 'tisch', aliase: ['esstisch', 'table'],
  beschreibung: 'Holztisch (eckig oder rund, Höhe 0.75 m).',
  groesse: 1.4, griff: 'beide',
  parameter: { farbe: FARBE('#b9834f', 'Holz'), rund: { typ: 'bool', standard: false }, breite: { typ: 'zahl', min: 0.4, max: 4, standard: 1.4, beschreibung: 'Breite (bzw. Durchmesser) in m' }, tiefe: { typ: 'zahl', min: 0.4, max: 3, standard: 0.85 } },
  baue: (ctx, o) => M.tisch(ctx, { ...o, b: o.breite, t: o.tiefe }),
});

registriereRequisit({
  name: 'stuhl', aliase: ['chair'],
  beschreibung: 'Holzstuhl (Sitzhöhe 0.45 m; Figur mit "pos" und "haltung": "sitzen" daraufsetzen).',
  groesse: 0.9, griff: 'beide',
  parameter: { farbe: FARBE('#a0683c') },
  baue: (ctx, o) => M.stuhl(ctx, o),
});

registriereRequisit({
  name: 'schulbank', aliase: ['schultisch', 'pult'],
  beschreibung: 'Schultisch für Kinder mit Ablagefach (Platte 0.62 m hoch).',
  groesse: 0.8, griff: 'beide',
  parameter: { farbe: FARBE('#d9b27c', 'Tischplatte'), gestell: FARBE('#4a6fa5') },
  baue: (ctx, o) => M.schulbank(ctx, o),
});

registriereRequisit({
  name: 'schulstuhl',
  beschreibung: 'Kleiner Schulstuhl (Sitzhöhe 0.36 m).',
  groesse: 0.75, griff: 'beide',
  parameter: { farbe: FARBE('#e0703a') },
  baue: (ctx, o) => M.schulstuhl(ctx, o),
});

registriereRequisit({
  name: 'tiefkuehltruhe', aliase: ['gefriertruhe', 'kuehltruhe', 'freezer'],
  beschreibung: 'Tiefkühltruhe aus dem Supermarkt mit Glasschiebedeckel und buntem Eis darin (Deckel gleitet mit „oeffnen“).',
  groesse: 1.8, griff: 'beide',
  parameter: { farbe: FARBE('#f2f6f8'), breite: { typ: 'zahl', min: 0.8, max: 4, standard: 1.8, beschreibung: 'Länge in m' }, offen: OFFEN },
  baue: mitOffen((ctx, o) => M.tiefkuehltruhe(ctx, { ...o, b: o.breite })),
  animiere: grundzustand,
});

registriereRequisit({
  name: 'einkaufswagen', aliase: ['shopping_cart'],
  beschreibung: 'Einkaufswagen aus Draht mit rotem Griff.',
  groesse: 1.05, griff: 'beide',
  parameter: { farbe: FARBE('#c8ccd4', 'Draht'), griff: FARBE('#e0403a', 'Griff') },
  baue: (ctx, o) => M.einkaufswagen(ctx, o),
});
