// Ort „park“: Stadtpark mit Ententeich (Wasser oder gefroren), Holzsteg, Schilf, Seerosen,
// Kiesweg, Bänken, Bäumen, Laternen, Blumenbeeten und Spielplatz (Rutsche, Schaukel, Sandkasten).
//
// Koordinaten: Teich-Mitte (0, −4), Halbachsen 6 × 3.6 m (z −7.6…−0.4); Kiesweg entlang x bei
// z = 1.5…3.5; Bänke bei z ≈ 0.9 (Blick zur Kamera, Teich dahinter); Steg bei x = 2.6 in den
// Teich; Spielplatz rechts hinten um (10, −3). Vorderseite +Z.
// Gefrorener Teich: Parameter "teich": "eis" – oder live mit dem Effekt „frost“ auf "teich_mitte".

import { registriereOrt } from '../registry.js';
import { TX, baum, busch, blumen, hecke, parkbank, laterne, wolke, huegel, bodenFlaeche, wasserMaterial, eisMaterial, ellipse, instanzen, boxGeo, setze, spot, gruppe, keineVerdeckung } from '../bibliothek/teile.js';
import * as D from '../bibliothek/dinge.js';

const TEICH = { x: 0, z: -4, rx: 6, rz: 3.6 };

registriereOrt({
  name: 'park',
  aliase: ['stadtpark', 'ententeich', 'teich'],
  beschreibung: 'Stadtpark mit Ententeich (auch gefroren), Holzsteg, Bänken, Kiesweg, Bäumen und Spielplatz.',
  art: 'aussen',
  standard_licht: 'goldene_stunde',
  schatten_radius: 16,
  vorschau: { ansicht: 'totale', spots: ['bank_links', 'weg_mitte'] },
  parameter: {
    teich: { typ: 'wahl', werte: ['wasser', 'eis'], standard: 'wasser', beschreibung: 'Teich mit Wasser oder zugefroren (Eisfläche zum Schlittschuhfahren)' },
    enten: { typ: 'ganzzahl', min: 0, max: 6, standard: 3, beschreibung: 'feste Enten auf dem Teich (bewegte Enten: Requisit „ente“)' },
    seerosen: { typ: 'bool', standard: true, beschreibung: 'Seerosen auf dem Wasser (nicht bei Eis)' },
    wolken: { typ: 'bool', standard: true, beschreibung: 'Wolken am Himmel (nachts und bei rotem Himmel besser false)' },
    spielplatz: { typ: 'bool', standard: true },
  },
  spots: {
    weg_links: spot([-8, 0, 2.5], 90, 'stehen', 'Kiesweg links, Blick nach rechts'),
    weg_mitte: spot([0, 0, 2.5], 0, 'stehen', 'Kiesweg Mitte, Blick zur Kamera (Teich dahinter)'),
    weg_rechts: spot([8, 0, 2.5], -90, 'stehen', 'Kiesweg rechts, Blick nach links'),
    links_aussen: spot([-24, 0, 2.5], 90, 'stehen', 'außerhalb des Bildes links (zum Hereinlaufen)'),
    rechts_aussen: spot([24, 0, 2.5], -90, 'stehen', 'außerhalb des Bildes rechts (zum Hereinlaufen)'),
    bank_links: spot([-4, 0, 0.85], 0, 'sitzen', 'Bank links (Teich im Rücken, Blick zur Kamera)', 0.45),
    bank_links2: spot([-3.3, 0, 0.85], 0, 'sitzen', 'Bank links, zweiter Platz', 0.45),
    bank_rechts: spot([5.6, 0, 0.85], 0, 'sitzen', 'Bank rechts', 0.45),
    teich_ufer: spot([-2.2, 0, -0.1], 180, 'stehen', 'am Teichufer, schaut aufs Wasser'),
    teich_ufer_rechts: spot([5.2, 0, -2.6], -120, 'stehen', 'am rechten Teichufer'),
    teich_mitte: spot([TEICH.x, 0.03, TEICH.z], 0, 'ablage', 'Mitte des Teichs (für Effekte wie „frost“ oder Enten-Requisiten)'),
    auf_dem_eis: spot([-1.2, 0.04, -3.6], 0, 'stehen', 'auf dem Teich stehen – nur mit "teich": "eis"!'),
    auf_dem_eis2: spot([1.4, 0.04, -4.6], -30, 'stehen', 'auf dem Teich, zweiter Platz – nur mit "teich": "eis"!'),
    steg: spot([2.6, 0.22, -1.2], 180, 'stehen', 'auf dem Holzsteg'),
    steg_ende: spot([2.6, 0.22, -3.2], 180, 'stehen', 'am Ende des Stegs, Blick über den Teich'),
    steg_sitzen: spot([2.6, 0.22, -3.4], 180, 'sitzen', 'vorn auf der Stegkante sitzen, Beine über dem Wasser (Blick über den Teich)', 0.22),
    wiese: spot([-7.5, 0, -1.5], 30, 'stehen', 'auf der Wiese links vom Teich'),
    wiese_sitzen: spot([-7.8, 0, -0.8], 20, 'sitzen', 'im Gras sitzen', 0),
    baum: spot([-9.6, 0, 0.2], 60, 'stehen', 'unter dem großen Baum links'),
    rutsche_oben: spot([10.0, 1.5, -4.3], 0, 'stehen', 'oben auf der Rutsche'),
    rutsche_unten: spot([10.0, 0, -1.4], 0, 'stehen', 'am Ende der Rutsche'),
    schaukel: spot([12.5, 0, -1.95], 0, 'sitzen', 'auf der Schaukel (linker Sitz)', 0.48),
    sandkasten: spot([8.2, 0, -0.6], 20, 'sitzen', 'im Sandkasten sitzen', 0.08),
  },
  ansichten: {
    totale: { pos: [9.5, 10.5, 15.5], blick: [-0.5, 0, -3.2], fov: 50, beschreibung: 'hoch von vorn rechts über Weg, Bänke und Teich' },
    teich: { pos: [0, 2.3, 6.5], blick: [0, 0.2, -4.5], fov: 52, beschreibung: 'vom Weg über den ganzen Teich' },
    eis: { pos: [1.2, 1.7, 2.3], blick: [-0.3, 0.1, -4.6], fov: 54, beschreibung: 'flach über den (gefrorenen) Teich' },
    bank: { pos: [-4.4, 1.35, 4.6], blick: [-3.7, 0.8, 0.85], fov: 48, beschreibung: 'auf die linke Bank mit Teich dahinter' },
    steg: { pos: [5.5, 1.8, 1.6], blick: [2.6, 0.6, -3.0], fov: 50, beschreibung: 'auf den Steg' },
    spielplatz: { pos: [6.5, 2.2, 5.0], blick: [11, 0.9, -3], fov: 52, beschreibung: 'auf den Spielplatz' },
    von_oben: { pos: [0, 30, 6], blick: [0, 0, -2], fov: 45, beschreibung: 'senkrecht von oben' },
  },
  textflaechen: {
    schild: { beschreibung: 'Holzschild am Weg (1.2 × 0.6 m), ohne Text „ENTENTEICH“' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const T = bau.TEXTUREN;
    const X = TX(ctx);
    const r = ctx.zufall;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };

    add(bodenFlaeche(ctx, 320, bau.material('#ffffff', { map: T.gras('#5fae3e', [80, 80]), rau: 0.95 })));
    // Kiesweg entlang x, Abzweig zum Steg, Weg zum Spielplatz
    add(bau.klotz(70, 0.012, 2.0, '#ffffff', [0, 0, 2.5], { map: X.kies('#d8c9ac', [35, 1]), rau: 0.95, schatten: false }));
    for (const s of [-1, 1]) add(bau.klotz(70, 0.04, 0.12, '#bdb3a0', [0, 0, 2.5 + s * 1.05], { rau: 0.9, schatten: false }));
    // Teich: Wasser oder Eis, Steinrand
    const eis = o.teich === 'eis';
    const flaeche = new THREE.Mesh(ellipse(ctx, TEICH.rx, TEICH.rz, 56, 0.05), eis ? eisMaterial(ctx, [1, 1]) : wasserMaterial(ctx, '#3d8fc0', { deckkraft: 1, wiederholen: [1, 1] }));
    flaeche.position.set(TEICH.x, eis ? 0.03 : 0.02, TEICH.z); flaeche.receiveShadow = true; flaeche.name = 'teich';
    add(flaeche);
    const rand = new THREE.Mesh(ellipse(ctx, TEICH.rx + 0.55, TEICH.rz + 0.55, 56, 0.05), bau.material('#6f8a5a', { rau: 1 }));
    rand.position.set(TEICH.x, 0.01, TEICH.z); rand.receiveShadow = true; add(rand);
    const steine = [];
    for (let i = 0; i < 70; i++) {
      const a = (i / 70) * Math.PI * 2, k = 1 + 0.05 * Math.sin(a * 3 + 0.7) + 0.03 * Math.sin(a * 5 + 2.1);
      const x = TEICH.x + Math.cos(a) * (TEICH.rx + 0.15) * k, z = TEICH.z - Math.sin(a) * (TEICH.rz + 0.15) * k;
      if (x > 1.8 && x < 3.4 && z > -1.5) continue;   // Platz für den Steg
      steine.push({ pos: [x, 0.05, z], s: [0.32 + r() * 0.2, 0.16 + r() * 0.1, 0.3 + r() * 0.2], rot: r() * 360, farbe: ['#a9a49a', '#8f8a80', '#bab5aa'][i % 3] });
    }
    add(instanzen(ctx, new THREE.IcosahedronGeometry(0.5, 0), bau.material('#ffffff', { rau: 0.95, flach: true }), steine, { schatten: false, farben: true }));
    // Schilf am Ufer (Instanzen)
    const halme = [], kolben = [];
    for (const [cx, cz] of [[-5.2, -2.6], [-4.6, -6.8], [4.8, -6.6], [5.9, -4.6], [-6.2, -4.8]]) {
      for (let i = 0; i < 14; i++) { const x = cx + (r() - 0.5) * 1.0, z = cz + (r() - 0.5) * 0.7, h = 0.8 + r() * 0.7; halme.push({ pos: [x, h / 2, z], s: [1, h, 1], rot: [(r() - 0.5) * 12, 0, (r() - 0.5) * 12] }); if (i % 3 === 0) kolben.push({ pos: [x, h + 0.05, z] }); }
    }
    const sch = instanzen(ctx, new THREE.CylinderGeometry(0.018, 0.025, 1, 5), bau.material('#5f9a3a', { rau: 0.9 }), halme, { schatten: false });
    sch.userData.keine_verdeckung = true; add(sch);
    add(instanzen(ctx, new THREE.CylinderGeometry(0.045, 0.045, 0.22, 7), bau.material('#6b4426', { rau: 0.9 }), kolben, { schatten: false })).userData.keine_verdeckung = true;
    // Seerosen und Enten
    if (!eis && o.seerosen) {
      const blaetter = [], bluten = [];
      for (const [x, z] of [[-3.2, -5.2], [-2.4, -5.8], [3.8, -5.0], [4.4, -3.9], [-4.0, -3.6], [1.2, -6.4]]) { blaetter.push({ pos: [x, 0.035, z], rot: r() * 360 }); if (r() < 0.6) bluten.push({ pos: [x + 0.1, 0.08, z], farbe: '#ff9ccf' }); }
      const blatt = new THREE.CircleGeometry(0.28, 14, 0.3, Math.PI * 2 - 0.6); blatt.rotateX(-Math.PI / 2);
      add(instanzen(ctx, blatt, bau.material('#3f8f33', { rau: 0.7, seite: 'beide' }), blaetter, { schatten: false }));
      if (bluten.length) add(instanzen(ctx, new THREE.IcosahedronGeometry(0.08, 0), bau.material('#ffffff', { rau: 0.5, flach: true }), bluten, { schatten: false, farben: true }));
    }
    for (let i = 0; i < o.enten; i++) {
      const a = 0.6 + i * 1.35, d = 0.45 + 0.2 * ((i * 7) % 3);
      const ente = D.ente(ctx, { schlittschuhe: eis });
      setze(ente, TEICH.x + Math.cos(a) * TEICH.rx * d, eis ? 0.03 : -0.02, TEICH.z - Math.sin(a) * TEICH.rz * d, (a * 180) / Math.PI + 90, 1.0);
      keineVerdeckung(ente);
      add(ente);
    }
    // Holzsteg in den Teich
    const steg = new THREE.Group();
    const holz = bau.material('#ffffff', { map: T.holz('#a8774a'), rau: 0.8 });
    steg.add(bau.klotz(1.4, 0.08, 3.6, '#a8774a', [0, 0.14, 0], { material: holz }));
    for (const z of [-1.6, 0, 1.6]) for (const x of [-0.6, 0.6]) steg.add(bau.klotz(0.12, 0.3, 0.12, '#6b4426', [x, -0.1, z], { rau: 0.9 }));
    for (const x of [-0.66, 0.66]) { steg.add(bau.klotz(0.06, 0.7, 0.06, '#6b4426', [x, 0.22, -1.7], { rau: 0.9 })); steg.add(bau.klotz(0.06, 0.06, 1.5, '#6b4426', [x, 0.86, -1.0], { rau: 0.9 })); steg.add(bau.klotz(0.06, 0.7, 0.06, '#6b4426', [x, 0.22, -0.3], { rau: 0.9 })); }
    add(setze(steg, 2.6, 0, -1.9));
    // Bänke (Blick zur Kamera), Mülleimer, Laternen, Schild
    add(setze(parkbank(ctx), -3.65, 0, 0.75));
    add(setze(parkbank(ctx), 5.6, 0, 0.75));
    add(setze(D.muelltonne(ctx, { farbe: '#3f7a46' }), -1.9, 0, 0.6, 0, 0.6));
    for (const [x, z] of [[-11, 0.9], [11, 0.9]]) add(laterne(ctx, x, z, { licht: false, hoehe: 3.6 }));
    const schild = new THREE.Group();
    schild.add(bau.klotz(0.1, 1.2, 0.1, '#6b4426', [-0.5, 0, 0])); schild.add(bau.klotz(0.1, 1.2, 0.1, '#6b4426', [0.5, 0, 0]));
    schild.add(bau.klotz(1.36, 0.72, 0.06, '#8a5a33', [0, 0.9, 0], { rau: 0.85 }));
    const sf = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.6), new THREE.MeshStandardMaterial({ map: ctx.textTextur({ text: 'ENTENTEICH', farbe: '#2b1d14', hintergrund: '#f3e2bd', breite: 600, hoehe: 300, polster: 0.1, schrift: 'lilita' }), roughness: 0.85 }));
    sf.position.set(0, 1.26, 0.035); schild.add(sf);
    ctx.textflaeche('schild', sf, { breite: 600, hoehe: 300, hintergrund: '#f3e2bd', farbe: '#2b1d14', schrift: 'lilita', leer_sichtbar: true });
    add(setze(schild, -6.4, 0, 1.0, 15));
    // Bäume, Büsche, Blumen, Hecke hinten
    for (const [x, z, s, art] of [[-9.8, -0.6, 1.25, 'laub'], [-10.5, -7, 1.1, 'laub'], [7.2, -9.5, 1.2, 'laub'], [-4, -11.5, 1.3, 'laub'], [3, -12.5, 1.15, 'nadel'], [-15, -4, 1.4, 'nadel'], [15.5, -8, 1.3, 'laub'], [-18, 6, 1.2, 'laub'], [18, 6.5, 1.3, 'laub'], [-16, 13, 1.1, 'laub'], [-24, 9, 1.2, 'nadel'], [24, 12, 1.25, 'laub']]) add(baum(ctx, x, z, s, art));
    for (const [x, z, s] of [[-7.4, -6.6, 1.2], [6.8, -7.4, 1.1], [-1.5, -9.2, 1.3], [4, -9.8, 1], [-12.6, 1.0, 1.0], [12.6, 0.4, 1.0], [-8.5, -9.6, 1.1]]) add(busch(ctx, x, z, s));
    add(blumen(ctx, -8.2, 4.2, 4, 0.9, 40));
    add(blumen(ctx, 8.2, 4.2, 4, 0.9, 40));
    for (const [x, z, b] of [[-8.2, 4.2, 4.4], [8.2, 4.2, 4.4]]) add(bau.klotz(b, 0.1, 1.3, '#6b4a2a', [x, 0, z], { rau: 1, schatten: false }));
    const h = hecke(ctx, 50, 1.4, 1.0); h.position.set(0, 0, -15); add(h);
    // Spielplatz
    if (o.spielplatz) add(spielplatz(ctx));
    // Hintergrund
    for (const [x, z, s] of [[-60, -70, 30], [10, -85, 40], [70, -65, 28], [-70, 80, 30], [60, 90, 35]]) add(huegel(ctx, x, z, s));
    for (let i = 0; i < 8; i++) { const w = wolke(ctx, -70 + i * 22 + r() * 8, 26 + r() * 10, -50 - r() * 40 + (i % 2) * 90, 1 + r() * 0.8); if (o.wolken !== false) add(w); }
    return welt;
  },
});

function spielplatz(ctx) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  // Sandkasten
  g.add(bau.klotz(3.0, 0.06, 2.4, '#ffffff', [8.4, 0, -0.9], { map: TX(ctx).sand('#ead39c', [2, 2]), rau: 1, schatten: false }));
  for (const [b, t, x, z] of [[3.2, 0.15, 8.4, 0.35], [3.2, 0.15, 8.4, -2.15], [0.15, 2.4, 6.9, -0.9], [0.15, 2.4, 9.9, -0.9]]) g.add(bau.klotz(b, 0.22, t, '#c08a5a', [x, 0, z], { rau: 0.8 }));
  const eimer = D.sandeimer(ctx, { farbe: '#2f6fdb' }); eimer.position.set(9.0, 0.06, -1.3); g.add(eimer);
  // Rutsche: Turm + Leiter + Rutschbahn
  const rot = '#e0403a', gelb = '#f7cf2d', blau = '#2f6fdb';
  for (const [x, z] of [[-0.55, -0.55], [0.55, -0.55], [-0.55, 0.55], [0.55, 0.55]]) g.add(bau.klotz(0.12, 2.6, 0.12, blau, [10 + x, 0, -4.3 + z], { rau: 0.5 }));
  g.add(bau.klotz(1.3, 0.1, 1.3, '#c08a5a', [10, 1.4, -4.3], { rau: 0.8 }));
  const dach = bau.dach(1.6, 1.6, 0.8, rot, { rau: 0.6 }); dach.position.set(10, 2.6, -4.3); g.add(dach);
  for (let i = 0; i < 5; i++) g.add(bau.klotz(0.9, 0.05, 0.08, gelb, [10, 0.25 + i * 0.27, -5.2 - i * 0.05], { rau: 0.5 }));
  for (const x of [-0.45, 0.45]) { const h = bau.kiste(0.06, 1.7, 0.06, gelb, { pos: [10 + x, 0.75, -5.25] }); h.rotation.x = -0.12; g.add(h); }
  const bahn = bau.kiste(0.75, 0.05, 3.4, gelb, { pos: [10, 0.82, -2.2], rau: 0.25 }); bahn.rotation.x = -0.46; g.add(bahn);
  for (const s of [-1, 1]) { const w = bau.kiste(0.06, 0.18, 3.4, rot, { pos: [10 + s * 0.4, 0.9, -2.2], rau: 0.4 }); w.rotation.x = -0.46; g.add(w); }
  // Schaukel
  for (const x of [11.8, 14.2]) for (const z of [-2.6, -1.4]) { const p = bau.kiste(0.1, 2.5, 0.1, '#c08a5a', { pos: [x, 1.2, z + (z < -2 ? 0.3 : -0.3)] }); p.rotation.x = z < -2 ? 0.25 : -0.25; g.add(p); }
  g.add(bau.zylinder(0.06, 0.06, 2.6, '#c08a5a', { pos: [13, 2.4, -2.0], rot: [0, 0, Math.PI / 2], segmente: 10 }));
  for (const x of [12.5, 13.5]) {
    for (const dx of [-0.22, 0.22]) g.add(bau.kiste(0.015, 1.9, 0.015, '#8c939b', { pos: [x + dx, 1.45, -2.0], schatten: false }));
    g.add(bau.klotz(0.55, 0.05, 0.25, x < 13 ? rot : blau, [x, 0.48, -2.0], { rau: 0.5 }));
  }
  keineVerdeckung(g.children[g.children.length - 1]);
  return g;
}
