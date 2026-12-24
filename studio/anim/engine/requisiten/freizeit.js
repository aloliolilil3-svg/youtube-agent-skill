// Requisiten: Schule, Spiel, Freizeit, Magie (Bibliothek). Bauteile in ../bibliothek/dinge.js.

import { registriereRequisit } from '../registry.js';
import * as D from '../bibliothek/dinge.js';
import { grundzustand } from '../bibliothek/teile.js';

const FARBE = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });
const OFFEN = { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'Grundzustand: 0 = zu, 1 = offen (animiert: Effekt „oeffnen“)' };
const mitOffen = (fn) => (ctx, o) => { const g = fn(ctx, o); g.userData.offen_standard = o.offen ?? 0; return g; };

registriereRequisit({
  name: 'fussball', aliase: ['ball', 'football', 'soccer_ball'],
  beschreibung: 'Fußball, weiß mit schwarzen Fünfecken.',
  groesse: 0.22, griff: 'hand',
  parameter: { radius: { typ: 'zahl', min: 0.05, max: 1.5, standard: 0.11 } },
  baue: (ctx, o) => D.fussball(ctx, o),
});

registriereRequisit({
  name: 'wasserball', aliase: ['beach_ball', 'strandball'],
  beschreibung: 'Bunter Wasserball.',
  groesse: 0.5, griff: 'beide',
  parameter: { radius: { typ: 'zahl', min: 0.1, max: 1.5, standard: 0.25 } },
  baue: (ctx, o) => D.wasserball(ctx, o),
});

registriereRequisit({
  name: 'rucksack', aliase: ['schulranzen', 'backpack'],
  beschreibung: 'Schulrucksack mit Vordertasche.',
  groesse: 0.45, griff: 'hand', halte_versatz: [0, -0.05, 0.05],
  parameter: { farbe: FARBE('#e0403a') },
  baue: (ctx, o) => D.rucksack(ctx, o),
});

registriereRequisit({
  name: 'buch', aliase: ['book'],
  beschreibung: 'Buch, zu oder aufgeschlagen.',
  groesse: 0.25, griff: 'beide', halte_versatz: [0, 0.06, 0.06],
  parameter: { farbe: FARBE('#2f6fdb', 'Einband'), offen: { typ: 'bool', standard: false, beschreibung: 'aufgeschlagen' } },
  baue: (ctx, o) => D.buch(ctx, o),
});

registriereRequisit({
  name: 'heft', aliase: ['schulheft', 'notebook'],
  beschreibung: 'Schulheft mit Namensschild.',
  groesse: 0.29, griff: 'hand',
  parameter: { farbe: FARBE('#f7cf2d', 'Umschlag') },
  baue: (ctx, o) => D.heft(ctx, o),
});

registriereRequisit({
  name: 'stift', aliase: ['bleistift', 'pencil'],
  beschreibung: 'Bleistift mit Radiergummi – liegend (Standard, z. B. auf dem Tisch) oder aufrecht mit der Spitze nach oben.',
  groesse: 0.19, griff: 'hand', halte_versatz: [0, 0.04, 0.03],
  parameter: { farbe: FARBE('#f7cf2d'), liegend: { typ: 'bool', standard: true, beschreibung: 'liegt flach (false = steht aufrecht)' } },
  baue(ctx, o) {
    const s = D.stift(ctx, o);
    if (!o.liegend) return s;
    const g = new ctx.THREE.Group();
    s.rotation.z = -Math.PI / 2; s.position.set(-0.095, 0.0085, 0);
    g.add(s);
    return g;
  },
});

registriereRequisit({
  name: 'schmetterlingsnetz', aliase: ['kescher', 'netz', 'butterfly_net'],
  beschreibung: 'Schmetterlingsnetz am langen Stiel.',
  groesse: 1.4, griff: 'hand', halte_versatz: [0, -0.25, 0.05],
  parameter: { farbe: FARBE('#ffffff', 'Netz'), stiel: FARBE('#b9834f') },
  baue: (ctx, o) => D.schmetterlingsnetz(ctx, o),
});

registriereRequisit({
  name: 'zeitung', aliase: ['newspaper'],
  beschreibung: 'Aufgeschlagene Zeitung mit Schlagzeile (mit beiden Händen halten).',
  groesse: 0.45, griff: 'beide', halte_versatz: [0, 0.12, 0.12],
  parameter: { titel: { typ: 'text', max_laenge: 18, standard: 'TAGESBLATT', beschreibung: 'Schlagzeile/Zeitungsname' } },
  baue: (ctx, o) => D.zeitung(ctx, o),
});

registriereRequisit({
  name: 'regenschirm', aliase: ['schirm', 'umbrella'],
  beschreibung: 'Aufgespannter Regenschirm in zwei Farben.',
  groesse: 1.25, griff: 'hand', halte_versatz: [0, -0.1, 0.02],
  parameter: { farbe: FARBE('#e0403a'), farbe2: FARBE('#ffffff') },
  baue: (ctx, o) => D.regenschirm(ctx, o),
});

registriereRequisit({
  name: 'ballon', aliase: ['luftballon', 'balloon'],
  beschreibung: 'Luftballon an einer Schnur, schwingt leicht.',
  groesse: 1.3, griff: 'hand', halte_versatz: [0, 0.05, 0],
  parameter: { farbe: FARBE('#e0403a'), schnur: { typ: 'zahl', min: 0.2, max: 3, standard: 1.0, beschreibung: 'Schnurlänge in m' } },
  baue: (ctx, o) => D.ballon(ctx, o),
  animiere(obj, t) {
    const u = obj.userData;
    const dx = Math.sin(t * 1.3 + u.phase) * 0.06, dz = Math.sin(t * 0.9 + u.phase * 1.7) * 0.04;
    const L = u.kopf.position.y;
    u.kopf.position.x = dx; u.kopf.position.z = dz; u.kopf.rotation.z = -dx * 1.5;
    u.schnur.position.set(dx / 2, L / 2, dz / 2); u.schnur.rotation.set(dz / L, 0, -dx / L);
  },
});

registriereRequisit({
  name: 'pokal', aliase: ['trophaee', 'trophy'],
  beschreibung: 'Goldener Pokal mit Henkeln und Stern.',
  groesse: 0.5, griff: 'beide', halte_versatz: [0, 0.05, 0.05],
  parameter: { farbe: FARBE('#e9b52b') },
  baue: (ctx, o) => D.pokal(ctx, o),
});

registriereRequisit({
  name: 'zauberstab', aliase: ['magic_wand'],
  beschreibung: 'Zauberstab mit leuchtendem Stern (passt zu den Effekten „magie“ und „funkeln“).',
  groesse: 0.45, griff: 'hand', halte_versatz: [0, 0.02, 0.04],
  parameter: { farbe: FARBE('#fff3a0', 'Stern') },
  baue: (ctx, o) => D.zauberstab(ctx, o),
  animiere(obj, t) { if (obj.userData.stern) obj.userData.stern.rotation.z = Math.sin(t * 3) * 0.2; },
});

registriereRequisit({
  name: 'leuchtkugel', aliase: ['orb', 'kristallkugel', 'zauberkugel'],
  beschreibung: 'Pulsierend leuchtende Kugel auf einem Sockel (mit schwachem eigenem Licht).',
  groesse: 0.35, griff: 'beide',
  parameter: { farbe: FARBE('#7fd8ff'), sockel: { typ: 'bool', standard: true }, licht: { typ: 'bool', standard: true, beschreibung: 'eigenes Licht (kostet etwas Rechenzeit)' } },
  baue: (ctx, o) => D.leuchtkugel(ctx, o),
  animiere(obj, t) {
    const u = obj.userData;
    const p = 1 + 0.06 * Math.sin(t * 4.2);
    u.kern.scale.setScalar(p); u.hof.scale.setScalar(1 + 0.18 * Math.sin(t * 4.2 + 0.6));
    if (u.licht) u.licht.intensity = 0.8 * (1 + 0.3 * Math.sin(t * 4.2));
  },
});

registriereRequisit({
  name: 'roboter', aliase: ['robot'],
  beschreibung: 'Klötzchen-Roboter mit leuchtenden Augen (≈ 1.2 m; kleiner über „groesse“).',
  groesse: 1.25, griff: 'beide',
  parameter: { farbe: FARBE('#9aa7b4') },
  baue: (ctx, o) => D.roboter(ctx, o),
});

registriereRequisit({
  name: 'rakete', aliase: ['rocket'],
  beschreibung: 'Rakete mit Flossen und Bullauge (optional mit Flamme).',
  groesse: 2.6, griff: 'beide',
  parameter: { farbe: FARBE('#f2f2ee'), farbe2: FARBE('#e0403a', 'Spitze und Flossen'), hoehe: { typ: 'zahl', min: 0.3, max: 30, standard: 2.6, beschreibung: 'Höhe in m (Spielzeug: 0.5)' }, flamme: { typ: 'bool', standard: false } },
  baue: (ctx, o) => D.rakete(ctx, o),
  animiere(obj, t) { const f = obj.userData.flamme; if (f) { const s = 1 + 0.12 * Math.sin(t * 31) + 0.08 * Math.sin(t * 17); f.scale.set(s, 1 + 0.2 * Math.sin(t * 23), s); } },
});

registriereRequisit({
  name: 'teddy', aliase: ['teddybaer', 'kuscheltier'],
  beschreibung: 'Teddybär mit Schleife.',
  groesse: 0.45, griff: 'beide',
  parameter: { farbe: FARBE('#b9834f', 'Fell'), schleife: FARBE('#e0403a') },
  baue: (ctx, o) => D.teddy(ctx, o),
});

registriereRequisit({
  name: 'karton', aliase: ['umzugskarton', 'box', 'pappkarton'],
  beschreibung: 'Pappkarton mit Klappen (öffnet mit „oeffnen“).',
  groesse: 0.5, griff: 'beide',
  parameter: { masse: { typ: 'vec3', standard: [0.5, 0.4, 0.4], beschreibung: 'Breite, Höhe, Tiefe in m' }, offen: OFFEN },
  baue: mitOffen((ctx, o) => D.karton(ctx, o)),
  animiere: grundzustand,
});

registriereRequisit({
  name: 'holzkiste', aliase: ['kiste', 'crate'],
  beschreibung: 'Holzkiste mit Querlatten.',
  groesse: 0.6, griff: 'beide',
  parameter: { kante: { typ: 'zahl', min: 0.2, max: 2, standard: 0.6, beschreibung: 'Kantenlänge in m' } },
  baue: (ctx, o) => D.holzkiste(ctx, o),
});

registriereRequisit({
  name: 'koffer', aliase: ['suitcase'],
  beschreibung: 'Rollkoffer mit Griff.',
  groesse: 0.78, griff: 'hand', halte_versatz: [0, -0.5, 0.05],
  parameter: { farbe: FARBE('#2f6fdb') },
  baue: (ctx, o) => D.koffer(ctx, o),
});

registriereRequisit({
  name: 'schatztruhe', aliase: ['truhe', 'treasure_chest'],
  beschreibung: 'Schatztruhe voll leuchtendem Gold (Deckel öffnet mit „oeffnen“).',
  groesse: 0.8, griff: 'beide',
  parameter: { offen: OFFEN },
  baue: mitOffen((ctx, o) => D.schatztruhe(ctx, o)),
  animiere: grundzustand,
});

registriereRequisit({
  name: 'laptop', aliase: ['notebook_pc', 'computer'],
  beschreibung: 'Aufgeklappter Laptop mit eigenem Bildschirmtext.',
  groesse: 0.36, griff: 'beide', halte_versatz: [0, 0.02, 0.1],
  parameter: { text: { typ: 'text', max_laenge: 40, standard: '', beschreibung: 'Text auf dem Bildschirm' }, farbe: FARBE('#c8ccd4', 'Gehäuse'), bildschirm: FARBE('#3ec1d3') },
  baue(ctx, o) {
    const g = D.laptop(ctx, o);
    const m = g.userData.schirm.material;
    const tex = o.text ? ctx.textTextur({ text: o.text, farbe: '#ffffff', hintergrund: o.bildschirm, breite: 640, hoehe: 400, polster: 0.1, schrift: 'fredoka' }) : null;
    m.color.set(tex ? '#ffffff' : o.bildschirm); m.map = tex; m.emissive = new ctx.THREE.Color(o.bildschirm); m.emissiveMap = tex; m.emissiveIntensity = 0.5; m.needsUpdate = true;
    return g;
  },
});

registriereRequisit({
  name: 'kassenbon', aliase: ['quittung', 'rechnung', 'receipt'],
  beschreibung: 'Ellenlanger Kassenbon mit fetter Summe (Pointe: „Bezahlt hat Papa“).',
  groesse: 0.9, griff: 'hand', halte_versatz: [0, -0.6, 0.06],
  parameter: { summe: { typ: 'text', max_laenge: 14, standard: '999,99 €', beschreibung: 'Summe unten auf dem Bon' }, laenge: { typ: 'zahl', min: 0.2, max: 3, standard: 0.9, beschreibung: 'Länge in m' } },
  baue: (ctx, o) => D.kassenbon(ctx, o),
});

registriereRequisit({
  name: 'schwimmbrille', aliase: ['taucherbrille', 'goggles'],
  beschreibung: 'Schwimmbrille mit Band (zum Zeigen in der Hand).',
  groesse: 0.15, griff: 'hand',
  parameter: { farbe: FARBE('#2ec4b6') },
  baue: (ctx, o) => D.schwimmbrille(ctx, o),
});

registriereRequisit({
  name: 'schwimmring', aliase: ['schwimmreifen', 'rettungsring'],
  beschreibung: 'Rot-weiß gestreifter Schwimmring.',
  groesse: 0.7, griff: 'beide',
  parameter: { farbe: FARBE('#e0403a') },
  baue: (ctx, o) => D.schwimmring(ctx, o),
});

registriereRequisit({
  name: 'sandeimer', aliase: ['eimer'],
  beschreibung: 'Sandeimer mit Schaufel.',
  groesse: 0.3, griff: 'hand',
  parameter: { farbe: FARBE('#f7cf2d') },
  baue: (ctx, o) => D.sandeimer(ctx, o),
});

registriereRequisit({
  name: 'sandburg', aliase: ['sandschloss'],
  beschreibung: 'Sandburg mit vier Türmen und Fähnchen.',
  groesse: 0.9, griff: 'beide',
  parameter: {},
  baue: (ctx, o) => D.sandburg(ctx, o),
});

registriereRequisit({
  name: 'aufzugtuer', aliase: ['aufzugtueren', 'schiebetuer'],
  beschreibung: 'Zwei Aufzug-Schiebetüren im Rahmen (fahren mit „oeffnen“ auseinander).',
  groesse: 2.2, griff: 'beide',
  parameter: { farbe: FARBE('#b9c0c8', 'Stahl'), offen: OFFEN },
  baue: mitOffen((ctx, o) => D.aufzugtuer(ctx, o)),
  animiere: grundzustand,
});
