// Requisiten: Essen und Trinken (Bibliothek). Bauteile in ../bibliothek/dinge.js.

import { registriereRequisit } from '../registry.js';
import * as D from '../bibliothek/dinge.js';

const FARBE = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });

registriereRequisit({
  name: 'pizza',
  beschreibung: 'Runde Pizza mit Käse und Salami (oder Margherita).',
  groesse: 0.4, griff: 'beide', halte_versatz: [0, 0.05, 0.05],
  parameter: { belag: { typ: 'wahl', werte: ['salami', 'margherita'], standard: 'salami' }, radius: { typ: 'zahl', min: 0.1, max: 1.5, standard: 0.2, beschreibung: 'Radius in m (Riesenpizza: 0.8)' } },
  baue: (ctx, o) => D.pizza(ctx, o),
});

registriereRequisit({
  name: 'eis', aliase: ['eistuete', 'ice_cream', 'eiscreme'],
  beschreibung: 'Eistüte mit ein bis drei bunten Kugeln.',
  groesse: 0.4, griff: 'hand', halte_versatz: [0, 0.05, 0.04],
  parameter: { kugeln: { typ: 'ganzzahl', min: 1, max: 3, standard: 2 }, farben: { typ: 'farben', standard: ['#f6a5c0', '#fff3c4', '#8b5a3c'], beschreibung: 'Farben der Kugeln (von unten)' }, waffel: { typ: 'bool', standard: true } },
  baue: (ctx, o) => D.eistuete(ctx, o),
});

registriereRequisit({
  name: 'pausenbrot', aliase: ['sandwich', 'brot'],
  beschreibung: 'Pausenbrot: Toast mit Salat, Käse und Schinken.',
  groesse: 0.17, griff: 'hand', halte_versatz: [0, 0.03, 0.04],
  parameter: {},
  baue: (ctx, o) => D.pausenbrot(ctx, o),
});

registriereRequisit({
  name: 'bonbonglas', aliase: ['suessigkeitenglas', 'candy_jar'],
  beschreibung: 'Glas voller bunter Bonbons mit Deckel.',
  groesse: 0.35, griff: 'beide',
  parameter: { deckel: FARBE('#e0403a'), radius: { typ: 'zahl', min: 0.06, max: 0.5, standard: 0.12 }, hoehe: { typ: 'zahl', min: 0.1, max: 1, standard: 0.3 } },
  baue: (ctx, o) => D.bonbonglas(ctx, o),
});

registriereRequisit({
  name: 'lutscher', aliase: ['lolli', 'lollipop'],
  beschreibung: 'Großer Spirallutscher am Stiel.',
  groesse: 0.55, griff: 'hand', halte_versatz: [0, 0.02, 0.03],
  parameter: { farbe: FARBE('#e9489e', 'Spirale'), farbe2: FARBE('#ffffff', 'Grund') },
  baue: (ctx, o) => D.lutscher(ctx, o),
});

registriereRequisit({
  name: 'donut', aliase: ['krapfen'],
  beschreibung: 'Donut mit Zuckerguss.',
  groesse: 0.15, griff: 'hand',
  parameter: { farbe: FARBE('#f6a5c0', 'Guss') },
  baue: (ctx, o) => D.donut(ctx, o),
});

registriereRequisit({
  name: 'apfel', aliase: ['apple'],
  beschreibung: 'Glänzender Apfel mit Blatt.',
  groesse: 0.12, griff: 'hand',
  parameter: { farbe: FARBE('#d9342b') },
  baue: (ctx, o) => D.apfel(ctx, o),
});

registriereRequisit({
  name: 'getraenk', aliase: ['limonade', 'glas', 'drink'],
  beschreibung: 'Glas Limonade mit Strohhalm.',
  groesse: 0.2, griff: 'hand',
  parameter: { farbe: FARBE('#ffd23f', 'Getränk') },
  baue: (ctx, o) => D.getraenk(ctx, o),
});
