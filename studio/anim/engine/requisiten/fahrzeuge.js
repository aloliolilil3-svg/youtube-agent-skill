// Requisiten: Fahrzeuge (Bibliothek). Vorderseite = +Z (Fahrtrichtung); „richtung“ dreht wie
// bei Figuren (90 = fährt nach Bild rechts). Fahren: Effekt „bewegen“ mit "requisit": "<id>"
// und "nach": [x, y, z] – die Räder drehen sich dabei mit.

import { registriereRequisit } from '../registry.js';
import * as D from '../bibliothek/dinge.js';
import { grundzustand } from '../bibliothek/teile.js';

const FARBE = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });

registriereRequisit({
  name: 'eiswagen', aliase: ['ice_cream_van', 'eisauto'],
  beschreibung: 'Rosa Eiswagen mit Riesen-Eistüte auf dem Dach, Markise und Verkaufsfenster auf der rechten Seite.',
  groesse: 5.0, griff: 'beide',
  parameter: { farbe: FARBE('#f6a5c0', 'Aufbau'), farbe2: FARBE('#fff6e0', 'Unterteil'), text: { typ: 'text', max_laenge: 16, standard: 'EIS', beschreibung: 'Schild über dem Fenster' } },
  baue: (ctx, o) => D.eiswagen(ctx, o),
  animiere: grundzustand,
});

registriereRequisit({
  name: 'auto', aliase: ['car', 'pkw'],
  beschreibung: 'Kleines rundes Auto.',
  groesse: 3.8, griff: 'beide',
  parameter: { farbe: FARBE('#d64545') },
  baue: (ctx, o) => D.auto(ctx, o),
  animiere: grundzustand,
});

registriereRequisit({
  name: 'bus', aliase: ['schulbus', 'linienbus'],
  beschreibung: 'Gelber Stadtbus mit leuchtender Zielanzeige (Text) und Türen rechts.',
  groesse: 9.5, griff: 'beide',
  parameter: { farbe: FARBE('#f7c600'), ziel: { typ: 'text', max_laenge: 24, standard: 'Linie 3  Schule', beschreibung: 'Zielanzeige vorn' } },
  baue: (ctx, o) => D.bus(ctx, o),
  animiere: grundzustand,
});

registriereRequisit({
  name: 'fahrrad', aliase: ['rad', 'bike'],
  beschreibung: 'Fahrrad mit Korb.',
  groesse: 1.6, griff: 'beide',
  parameter: { farbe: FARBE('#2ec4b6', 'Rahmen') },
  baue: (ctx, o) => D.fahrrad(ctx, o),
  animiere: grundzustand,
});

registriereRequisit({
  name: 'zug', aliase: ['bahn', 'regionalzug', 'train'],
  beschreibung: 'Rot-weißer Regionalzug-Wagen (≈ 14 m) mit Zielanzeige – am Bahnsteig auf den Spot „gleis“ stellen und mit „bewegen“ einfahren lassen.',
  groesse: 14, griff: 'beide',
  parameter: { farbe: FARBE('#d23b30', 'Streifen'), ziel: { typ: 'text', max_laenge: 24, standard: 'RE 7  Klötzchenstadt', beschreibung: 'Zielanzeige vorn' } },
  baue: (ctx, o) => D.zug(ctx, o),
  animiere: grundzustand,
});
