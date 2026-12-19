// Kern-Requisiten (Beispiele für die Requisit-Schnittstelle).
// baue(ctx, o) → Object3D, Ursprung = Mitte unten, vorne = +Z, Maße in Metern.
// groesse: ungefähre Größe (für Kamera „detail“), griff: 'hand' | 'beide' (zum Halten),
// halte_versatz: [x, y, z] relativ zur Hand (optional), animiere(objekt, t): optional, rein zeitabhängig.

import { registriereRequisit } from '../registry.js';
import { hellig } from '../farben.js';

registriereRequisit({
  name: 'kuchen', aliase: ['torte', 'cake'],
  beschreibung: 'Geburtstagskuchen mit Zuckerguss und brennenden Kerzen.',
  groesse: 0.5, griff: 'beide',
  parameter: {
    farbe: { typ: 'farbe', standard: 'rosa', beschreibung: 'Zuckerguss' },
    teig: { typ: 'farbe', standard: '#f3d9a4' },
    kerzen: { typ: 'ganzzahl', min: 0, max: 9, standard: 3 },
    stockwerke: { typ: 'ganzzahl', min: 1, max: 3, standard: 2 },
  },
  baue(ctx, o) {
    const { bau, THREE } = ctx;
    const g = new THREE.Group();
    let y = 0;
    const flammen = [];
    for (let i = 0; i < o.stockwerke; i++) {
      const r = 0.26 - i * 0.07, h = 0.14;
      const teig = bau.zylinder(r, r, h, o.teig, { segmente: 28, rau: 0.85 }); teig.position.y = y + h / 2; g.add(teig);
      const guss = bau.zylinder(r + 0.012, r + 0.012, 0.045, o.farbe, { segmente: 28, rau: 0.35 }); guss.position.y = y + h; g.add(guss);
      for (let k = 0; k < 10; k++) {
        const a = (k / 10) * Math.PI * 2;
        const tropfen = bau.kugel(0.026, o.farbe, { detail: 1, rau: 0.35 }); tropfen.position.set(Math.cos(a) * (r + 0.01), y + h - 0.03, Math.sin(a) * (r + 0.01)); g.add(tropfen);
      }
      y += h + 0.02;
    }
    const rTop = 0.26 - (o.stockwerke - 1) * 0.07;
    for (let k = 0; k < o.kerzen; k++) {
      const a = (k / Math.max(1, o.kerzen)) * Math.PI * 2 + 0.3;
      const rr = o.kerzen === 1 ? 0 : rTop * 0.55;
      const kerze = bau.zylinder(0.013, 0.013, 0.1, k % 2 ? '#7ec8f2' : '#fff3a0', { segmente: 8 }); kerze.position.set(Math.cos(a) * rr, y + 0.05, Math.sin(a) * rr); g.add(kerze);
      const fl = bau.kugel(0.022, '#ffcc4d', { detail: 1, leuchten: 4, leucht_farbe: '#ffb84d' }); fl.scale.set(0.8, 1.5, 0.8); fl.position.set(Math.cos(a) * rr, y + 0.125, Math.sin(a) * rr); fl.castShadow = false; g.add(fl);
      flammen.push(fl);
    }
    // schwaches Kerzenlicht (nah am Gesicht sonst überstrahlt)
    if (o.kerzen > 0) { const l = new THREE.PointLight('#ffb35c', 0.35, 1.6, 2); l.position.y = y + 0.2; g.add(l); }
    g.userData.flammen = flammen;
    return g;
  },
  animiere(obj, t) {
    (obj.userData.flammen || []).forEach((f, i) => { const s = 1 + 0.18 * Math.sin(t * 17 + i * 1.7) + 0.1 * Math.sin(t * 29 + i); f.scale.set(0.8 * s, 1.5 * s, 0.8 * s); });
  },
});

registriereRequisit({
  name: 'geschenk', aliase: ['gift', 'paket'],
  beschreibung: 'Geschenkpaket mit Schleife.',
  groesse: 0.45, griff: 'beide',
  parameter: {
    farbe: { typ: 'farbe', standard: 'blau' },
    band: { typ: 'farbe', standard: 'gelb', beschreibung: 'Geschenkband und Schleife' },
    masse: { typ: 'vec3', standard: [0.4, 0.32, 0.4], beschreibung: 'Breite, Höhe, Tiefe in Metern' },
  },
  baue(ctx, o) {
    const { bau, THREE } = ctx;
    const [b, h, t] = o.masse;
    const g = new THREE.Group();
    g.add(bau.klotz(b, h, t, o.farbe, [0, 0, 0], { rund: 0.02, rau: 0.5 }));
    g.add(bau.klotz(b + 0.01, h + 0.006, 0.06, o.band, [0, -0.003, 0], { rau: 0.35 }));
    g.add(bau.klotz(0.06, h + 0.006, t + 0.01, o.band, [0, -0.003, 0], { rau: 0.35 }));
    for (const s of [-1, 1]) {
      const sch = bau.kiste(0.12, 0.08, 0.05, o.band, { rund: 0.025, rau: 0.35 }); sch.position.set(s * 0.07, h + 0.045, 0); sch.rotation.z = s * 0.45; g.add(sch);
    }
    const kn = bau.kiste(0.05, 0.05, 0.06, hellig(o.band, -0.15), { rund: 0.02 }); kn.position.set(0, h + 0.03, 0); g.add(kn);
    return g;
  },
});

registriereRequisit({
  name: 'handy', aliase: ['smartphone', 'phone', 'telefon'],
  beschreibung: 'Smartphone mit leuchtendem Bildschirm und eigenem Text (z. B. „1 neue Nachricht“).',
  groesse: 0.22, griff: 'hand', halte_versatz: [0, 0.08, 0.06],
  parameter: {
    farbe: { typ: 'farbe', standard: '#2a2a30', beschreibung: 'Hülle' },
    bildschirm: { typ: 'farbe', standard: '#3ec1d3', beschreibung: 'Bildschirmfarbe' },
    text: { typ: 'text', max_laenge: 40, standard: '', beschreibung: 'Text auf dem Bildschirm' },
    textfarbe: { typ: 'farbe', standard: 'weiss' },
    zeigt: { typ: 'wahl', werte: ['vorne', 'figur'], standard: 'vorne', beschreibung: 'Bildschirm zeigt nach vorne (zum Zuschauer) oder zur haltenden Figur' },
  },
  baue(ctx, o) {
    const { bau, THREE } = ctx;
    const g = new THREE.Group();
    const b = 0.13, h = 0.24, t = 0.025;
    g.add(bau.klotz(b, h, t, o.farbe, [0, 0, 0], { rund: 0.012, rau: 0.35 }));
    const tex = o.text ? ctx.textTextur({ text: o.text, farbe: o.textfarbe, hintergrund: o.bildschirm, breite: 260, hoehe: 480, polster: 0.12, schrift: 'fredoka', zeilen_max: 5, radius: 20 }) : null;
    const mat = new THREE.MeshStandardMaterial({ color: tex ? 0xffffff : new THREE.Color(o.bildschirm), map: tex, emissive: new THREE.Color(o.bildschirm), emissiveIntensity: 0.35, emissiveMap: tex, roughness: 0.25 });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(b * 0.86, h * 0.88), mat);
    screen.position.set(0, h / 2, t / 2 + 0.001); g.add(screen);
    if (o.zeigt === 'figur') g.rotation.y = Math.PI;
    return g;
  },
});

registriereRequisit({
  name: 'schild', aliase: ['sign', 'tafel'],
  beschreibung: 'Schild auf einem Pfosten mit eigenem Text (z. B. „Zu verkaufen“, „Achtung!“).',
  groesse: 1.6, griff: 'beide',
  parameter: {
    text: { typ: 'text', max_laenge: 60, standard: 'HALLO!', beschreibung: 'Text auf dem Schild' },
    farbe: { typ: 'farbe', standard: '#f6ecd4', beschreibung: 'Schildfarbe' },
    textfarbe: { typ: 'farbe', standard: '#2b1d14' },
    rand: { typ: 'farbe', standard: '#b9834f' },
    schrift: { typ: 'wahl', werte: ['fredoka', 'lilita', 'hand'], standard: 'lilita' },
    breite: { typ: 'zahl', min: 0.3, max: 4, standard: 1.1, beschreibung: 'Breite des Schilds in Metern' },
    hoehe: { typ: 'zahl', min: 0, max: 3, standard: 1.2, beschreibung: 'Höhe der Schildmitte über dem Boden (0 = ohne Pfosten, liegt am Boden)' },
  },
  baue(ctx, o) {
    const { bau, THREE } = ctx;
    const g = new THREE.Group();
    const bh = o.breite * 0.55;
    if (o.hoehe > 0) g.add(bau.klotz(0.08, o.hoehe, 0.08, '#8a5a33', [0, 0, -0.06], { rau: 0.9 }));
    const tafel = bau.kiste(o.breite + 0.06, bh + 0.06, 0.05, o.rand, { rund: 0.02, rau: 0.8 });
    tafel.position.set(0, Math.max(o.hoehe, bh / 2 + 0.03), 0); g.add(tafel);
    const tex = ctx.textTextur({ text: o.text, farbe: o.textfarbe, hintergrund: o.farbe, breite: 1024, hoehe: Math.round(1024 * bh / o.breite), polster: 0.09, schrift: o.schrift, radius: 24 });
    const front = new THREE.Mesh(new THREE.PlaneGeometry(o.breite, bh), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }));
    front.position.set(0, tafel.position.y, 0.027); front.receiveShadow = true; g.add(front);
    return g;
  },
});
