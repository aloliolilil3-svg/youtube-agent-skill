// Requisiten: Draußen (Bibliothek) – Liegestuhl, Sonnenschirm, Parkbank, Mülltonne, Ente.

import { registriereRequisit } from '../registry.js';
import * as D from '../bibliothek/dinge.js';
import { parkbank } from '../bibliothek/teile.js';

const FARBE = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });

registriereRequisit({
  name: 'liegestuhl', aliase: ['deckchair', 'strandstuhl'],
  beschreibung: 'Liegestuhl mit gestreiftem Stoff (Sitzhöhe ≈ 0.38 m; Figur mit "haltung": "sitzen" und gleicher pos hineinsetzen).',
  groesse: 1.1, griff: 'beide',
  parameter: { farbe: FARBE('#2f6fdb', 'Streifen'), farbe2: FARBE('#ffffff', 'Streifen 2'), holz: FARBE('#c08a5a') },
  baue: (ctx, o) => D.liegestuhl(ctx, o),
});

registriereRequisit({
  name: 'sonnenschirm', aliase: ['parasol'],
  beschreibung: 'Großer gestreifter Sonnenschirm mit Ständer.',
  groesse: 2.5, griff: 'beide',
  parameter: { farbe: FARBE('#e0403a'), farbe2: FARBE('#ffffff'), radius: { typ: 'zahl', min: 0.5, max: 3, standard: 1.2 } },
  baue: (ctx, o) => D.sonnenschirm(ctx, o),
});

registriereRequisit({
  name: 'parkbank', aliase: ['bank', 'bench'],
  beschreibung: 'Parkbank aus Holzlatten (Sitzhöhe 0.45 m).',
  groesse: 1.8, griff: 'beide',
  parameter: { farbe: FARBE('#a0522d', 'Holz'), gestell: FARBE('#2f3238') },
  baue: (ctx, o) => parkbank(ctx, o.farbe, o.gestell),
});

registriereRequisit({
  name: 'muelltonne', aliase: ['tonne', 'trash_can'],
  beschreibung: 'Grüne Mülltonne mit Deckel und Rädern.',
  groesse: 1.05, griff: 'beide',
  parameter: { farbe: FARBE('#3f7a46') },
  baue: (ctx, o) => D.muelltonne(ctx, o),
});

registriereRequisit({
  name: 'ente', aliase: ['duck', 'quietscheente'],
  beschreibung: 'Gelbe Deko-Ente – schwimmt, watschelt oder fährt mit Schlittschuhen im Kreis (Parameter „kreisen“); eine Ente, die selbst spielt, ist der Körper „ente“.',
  groesse: 0.5, griff: 'beide',
  parameter: {
    farbe: FARBE('#f7d23e'),
    schlittschuhe: { typ: 'bool', standard: false, beschreibung: 'mit roten Schlittschuhen (für den gefrorenen Teich)' },
    schuhfarbe: FARBE('#e0403a', 'Schlittschuhe'),
    kreisen: { typ: 'zahl', min: 0, max: 20, standard: 0, beschreibung: 'Radius in m: dreht Runden um ihre Position (0 = bleibt am Platz)' },
    tempo: { typ: 'zahl', min: 0.1, max: 6, standard: 1.2, beschreibung: 'm/s beim Kreisen' },
    phase: { typ: 'winkel', standard: 0, beschreibung: 'Startpunkt auf dem Kreis (Grad) – für mehrere Enten verschieden wählen' },
    linksherum: { typ: 'bool', standard: true },
  },
  baue(ctx, o) {
    const g = D.ente(ctx, o);
    Object.assign(g.userData, { kreisen: o.kreisen, tempo: o.tempo, phase: (o.phase * Math.PI) / 180, links: o.linksherum, eis: o.schlittschuhe });
    return g;
  },
  animiere(obj, t) {
    const u = obj.userData;
    const k = u.koerper;
    const yBasis = u.eis ? 0.06 : 0;
    if (u.kreisen > 0) {
      const s = u.links ? 1 : -1;
      const a = u.phase + s * t * (u.tempo / u.kreisen);
      obj.position.set(Math.cos(a) * u.kreisen, 0, Math.sin(a) * u.kreisen);
      obj.rotation.y = Math.atan2(-Math.sin(a) * s, Math.cos(a) * s);
      k.rotation.z = -s * (u.eis ? 0.22 : 0.08);
    } else { obj.position.set(0, 0, 0); obj.rotation.y = 0; k.rotation.z = Math.sin(t * 2.1 + u.phase) * 0.06; }
    if (u.eis) {
      u.fuesse.forEach((f, i) => { f.position.z = 0.02 + Math.sin(t * 5 + i * Math.PI) * 0.05; f.rotation.x = Math.sin(t * 5 + i * Math.PI) * 0.25; });
      k.position.y = yBasis + Math.abs(Math.sin(t * 5)) * 0.015;
      k.rotation.x = 0.12;
    } else {
      u.fuesse.forEach((f) => { f.position.z = 0.02; f.rotation.x = 0; });
      k.position.y = yBasis + Math.sin(t * 2.4 + u.phase) * 0.012;
      k.rotation.x = Math.sin(t * 1.7 + u.phase) * 0.04;
    }
  },
});
