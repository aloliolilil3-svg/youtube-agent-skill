// Ort „wald“: Waldlichtung – dichter Mischwald (Instanzen) um eine sonnige Lichtung, Waldweg,
// umgestürzter Baumstamm zum Sitzen, Baumstumpf, Fliegenpilze, Farne, Felsen, Wegweiser.
//
// Koordinaten: Lichtung um (0, 0) mit Radius ≈ 7 m, Weg von links vorn nach rechts hinten,
// Baumstamm bei (−2.5, −2.2). Vorderseite +Z.

import { registriereOrt } from '../registry.js';
import { TX, wolke, bodenFlaeche, instanzen, boxGeo, setze, spot, keineVerdeckung, gruppe } from '../bibliothek/teile.js';

registriereOrt({
  name: 'wald',
  aliase: ['forest', 'lichtung', 'waldlichtung'],
  beschreibung: 'Sonnige Waldlichtung im dichten Mischwald mit Waldweg, Baumstamm zum Sitzen, Baumstumpf, Fliegenpilzen, Farnen und Wegweiser.',
  art: 'aussen',
  standard_licht: 'goldene_stunde',
  schatten_radius: 14,
  vorschau: { ansicht: 'totale', spots: ['lichtung', 'baumstamm'] },
  parameter: {
    pilze: { typ: 'bool', standard: true, beschreibung: 'Fliegenpilze auf der Lichtung' },
    dichte: { typ: 'ganzzahl', min: 40, max: 400, standard: 170, beschreibung: 'Anzahl Bäume' },
  },
  spots: {
    lichtung: spot([0.5, 0, 1.2], 0, 'stehen', 'mitten auf der Lichtung, Blick zur Kamera'),
    baumstamm: spot([-2.4, 0, -1.75], 20, 'sitzen', 'auf dem umgestürzten Baumstamm sitzen', 0.48),
    baumstamm2: spot([-1.5, 0, -1.4], 20, 'sitzen', 'auf dem Baumstamm, zweiter Platz', 0.48),
    baumstumpf: spot([3.2, 0, -1.4], -30, 'sitzen', 'auf dem Baumstumpf sitzen', 0.45),
    pilze: spot([1.8, 0, 2.8], 150, 'stehen', 'bei den Fliegenpilzen, schaut hinunter'),
    weg_vorn: spot([-5.5, 0, 6.5], 140, 'stehen', 'auf dem Waldweg vorn links'),
    weg_hinten: spot([5.5, 0, -6.5], -40, 'stehen', 'auf dem Waldweg hinten rechts'),
    wegweiser: spot([-3.8, 0, 3.4], 30, 'stehen', 'am Wegweiser'),
    hinter_baum: spot([-6.2, 0, -4.0], 40, 'stehen', 'halb hinter einem dicken Baum versteckt'),
    links_aussen: spot([-20, 0, 9], 120, 'stehen', 'weit hinten im Wald links (zum Hereinlaufen über den Weg)'),
    rechts_aussen: spot([16, 0, -16], -40, 'stehen', 'weit hinten im Wald rechts'),
  },
  ansichten: {
    totale: { pos: [6, 6.5, 12], blick: [-0.5, 0.6, -1.5], fov: 55, beschreibung: 'schräg von oben über die Lichtung' },
    lichtung: { pos: [0.5, 1.4, 7.5], blick: [0, 1.2, -3], fov: 52, beschreibung: 'auf Augenhöhe über die Lichtung' },
    baumstamm: { pos: [-1.0, 1.2, 2.6], blick: [-2.2, 0.8, -1.8], fov: 50, beschreibung: 'frontal auf den Baumstamm' },
    wipfel: { pos: [0, 1.0, 0], blick: [0.5, 14, -3], fov: 75, beschreibung: 'steil nach oben in die Baumkronen' },
    weg: { pos: [-9, 1.6, 10], blick: [4, 1, -5], fov: 50, beschreibung: 'den Waldweg entlang' },
  },
  textflaechen: {
    wegweiser: { beschreibung: 'Brett am Wegweiser (1.0 × 0.3 m), ohne Text „ZUM SEE“' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const X = TX(ctx);
    const r = ctx.zufall;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    const boden = ctx.bau.canvasTextur('wald|boden', 512, 512, (x, b, h, rr) => { x.fillStyle = '#4f8a35'; x.fillRect(0, 0, b, h); for (let i = 0; i < 4000; i++) { x.fillStyle = ['#5a9a3c', '#3f7a2b', '#6b5a3a', '#7a6a42', '#4a8232'][i % 5]; x.fillRect(rr() * b, rr() * h, 2 + rr() * 5, 2 + rr() * 5); } });
    const bt = boden.clone(); bt.wrapS = bt.wrapT = THREE.RepeatWrapping; bt.repeat.set(60, 60); bt.needsUpdate = true;
    add(bodenFlaeche(ctx, 300, bau.material('#ffffff', { map: bt, rau: 1 })));
    const licht = new THREE.Mesh(new THREE.CircleGeometry(7.5, 40), bau.material('#ffffff', { map: bau.TEXTUREN.gras('#6cbf45', [6, 6]), rau: 0.95 }));
    licht.rotation.x = -Math.PI / 2; licht.position.y = 0.006; licht.receiveShadow = true; add(licht);
    // Waldweg (geschwungen, aus Segmenten)
    const weg = bau.material('#ffffff', { map: X.kies('#9b8463', [1, 4]), rau: 1 });
    for (let i = 0; i < 16; i++) { const u = i / 15; const x = -22 + u * 40, z = 11 - u * 26 + Math.sin(u * 5) * 1.5; const m = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 3.4), weg); m.rotation.x = -Math.PI / 2; m.rotation.z = Math.atan2(26, 40) - Math.PI / 2 + 0.3; m.position.set(x, 0.008 + i * 0.0002, z); m.receiveShadow = true; m.userData.keine_verdeckung = true; add(m); }
    // Bäume rund um die Lichtung (Instanzen: Stämme, Laubkronen, Nadelkegel)
    const staemme = [], kronen = [], kegel = [];
    for (let i = 0; i < o.dichte; i++) {
      const a = r() * Math.PI * 2, d = 8.5 + Math.pow(r(), 0.7) * 45;
      const x = Math.cos(a) * d, z = Math.sin(a) * d;
      if (Math.abs(z - (11 - ((x + 22) / 40) * 26)) < 2.2) continue;    // Weg frei lassen
      if (z > 6 && Math.abs(x - 6) < 9 && z < 16) continue;               // Blick der Totale frei
      const s = 0.8 + r() * 0.7, nadel = r() < 0.45;
      staemme.push({ pos: [x, (nadel ? 1.0 : 1.5) * s, z], s: [0.5 * s, (nadel ? 2.0 : 3.0) * s, 0.5 * s], farbe: r() < 0.5 ? '#ffffff' : '#e8dccb' });
      if (nadel) for (let k = 0; k < 3; k++) kegel.push({ pos: [x, (2.0 + k * 1.15) * s, z], s: [(1.9 - k * 0.45) * s, 1.9 * s, (1.9 - k * 0.45) * s], farbe: ['#2f7a3b', '#2a6e35', '#348a41'][k] });
      else for (let k = 0; k < 2; k++) kronen.push({ pos: [x + (r() - 0.5) * 1.2 * s, (3.6 + k * 0.9 + r() * 0.6) * s, z + (r() - 0.5) * s], s: (1.6 + r() * 0.5) * s, farbe: ['#3f9b2f', '#4cae36', '#368a2a', '#5aa83c'][Math.floor(r() * 4)] });
    }
    add(instanzen(ctx, boxGeo(ctx, 1, 1, 1), bau.material('#ffffff', { map: X.rinde('#6b4426', [1, 2]), rau: 0.95 }), staemme, { farben: true }));
    add(instanzen(ctx, new THREE.IcosahedronGeometry(1, 1), bau.material('#ffffff', { rau: 0.9, flach: true }), kronen, { farben: true }));
    const kg = new THREE.ConeGeometry(1, 1, 7); kg.translate(0, 0.5, 0);
    add(instanzen(ctx, kg, bau.material('#ffffff', { rau: 0.9, flach: true }), kegel, { farben: true }));
    // dicker Baum vorn links (Versteck)
    const dick = gruppe(ctx, bau.klotz(1.1, 4, 1.1, '#6b4426', [0, 0, 0], { map: X.rinde('#6b4426', [1, 3]), rau: 0.95 }), bau.kugel(2.4, '#3f9b2f', { detail: 1, pos: [0, 5.2, 0] }), bau.kugel(1.8, '#4cae36', { detail: 1, pos: [1.2, 4.6, 0.6] }));
    add(setze(dick, -7, 0, -4.8));
    // umgestürzter Baumstamm, Baumstumpf
    const stamm = bau.zylinder(0.32, 0.36, 3.6, '#7a5232', { segmente: 12, rau: 0.95, map: X.rinde('#7a5232', [3, 1]) });
    stamm.rotation.z = Math.PI / 2; stamm.rotation.y = -0.35; stamm.position.set(-2.0, 0.32, -2.05); add(stamm);
    for (const s of [-1, 1]) { const ring = new THREE.Mesh(new THREE.CircleGeometry(0.33, 12), bau.material('#d9b27c', { rau: 0.9 })); ring.position.set(-2.0 + s * Math.cos(0.35) * 1.8, 0.32, -2.05 + s * Math.sin(0.35) * 1.8); ring.rotation.y = -0.35 + s * Math.PI / 2; add(ring); }
    add(bau.zylinder(0.42, 0.5, 0.45, '#7a5232', { pos: [3.2, 0.225, -1.6], segmente: 12, rau: 0.95 }));
    add(bau.zylinder(0.41, 0.41, 0.01, '#d9b27c', { pos: [3.2, 0.455, -1.6], segmente: 12, rau: 0.9 }));
    // Fliegenpilze
    if (o.pilze) {
      const tex = ctx.bau.canvasTextur('wald|pilz', 128, 64, (x, b, h) => { x.fillStyle = '#e0302a'; x.fillRect(0, 0, b, h); x.fillStyle = '#ffffff'; for (const [px, py, pr] of [[20, 20, 6], [60, 14, 5], [100, 24, 7], [40, 42, 5], [85, 48, 6], [120, 10, 4]]) { x.beginPath(); x.arc(px, py, pr, 0, 7); x.fill(); } });
      const hut = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 });
      for (const [x, z, s] of [[1.6, 2.2, 1.2], [2.1, 2.6, 0.9], [1.3, 2.75, 0.7], [-4.5, 0.5, 1.0], [4.4, 1.2, 0.8]]) {
        const p = new THREE.Group();
        p.add(bau.zylinder(0.05, 0.06, 0.2, '#fbf6ea', { pos: [0, 0.1, 0], segmente: 10 }));
        const h = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), hut); h.position.y = 0.18; h.scale.y = 0.7; h.castShadow = true; p.add(h);
        p.position.set(x, 0, z); p.scale.setScalar(s); keineVerdeckung(p); add(p);
      }
    }
    // Farne und Büsche (Instanzen), Felsen
    const farne = [];
    for (let i = 0; i < 60; i++) { const a = r() * Math.PI * 2, d = 5 + r() * 6; if (Math.sin(a) > 0.5 && Math.cos(a) > 0) continue; farne.push({ pos: [Math.cos(a) * d, 0, Math.sin(a) * d], rot: [0, r() * 360, 0], s: [0.5 + r() * 0.4, 0.4 + r() * 0.3, 0.5 + r() * 0.4], farbe: ['#3f8f33', '#4a9a3a', '#5aa83c'][i % 3] }); }
    const fg = new THREE.ConeGeometry(0.9, 0.7, 6, 1, true); fg.translate(0, 0.35, 0);
    const fm = instanzen(ctx, fg, bau.material('#ffffff', { rau: 0.9, flach: true, seite: 'beide' }), farne, { schatten: false, farben: true }); fm.userData.keine_verdeckung = true; add(fm);
    const steine = [];
    for (let i = 0; i < 10; i++) { const a = Math.PI * (1.05 + r() * 0.9), d = 6 + r() * 3; steine.push({ pos: [Math.cos(a) * d, 0.15, Math.sin(a) * d], s: [0.4 + r() * 0.5, 0.3 + r() * 0.3, 0.4 + r() * 0.5], rot: r() * 360, farbe: ['#8f8a80', '#a9a49a'][i % 2] }); }
    add(instanzen(ctx, new THREE.IcosahedronGeometry(1, 0), bau.material('#ffffff', { rau: 0.95, flach: true }), steine, { farben: true }));
    // Wegweiser (Textfläche)
    const ww = new THREE.Group();
    ww.add(bau.klotz(0.1, 1.8, 0.1, '#8a5a33', [0, 0, 0], { rau: 0.9 }));
    const brett = new THREE.Group();
    brett.add(bau.klotz(1.1, 0.34, 0.05, '#a8774a', [0, 0, 0], { rau: 0.85 }));
    const sf = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.3), new THREE.MeshStandardMaterial({ map: ctx.textTextur({ text: 'ZUM SEE', farbe: '#2b1d14', hintergrund: '#e8cf9e', breite: 500, hoehe: 150, polster: 0.1, schrift: 'hand' }), roughness: 0.85 }));
    sf.position.set(0, 0.17, 0.03); brett.add(sf);
    brett.position.set(0.4, 1.35, 0.06); brett.rotation.z = 0.04; ww.add(brett);
    ctx.textflaeche('wegweiser', sf, { breite: 500, hoehe: 150, hintergrund: '#e8cf9e', farbe: '#2b1d14', schrift: 'hand', leer_sichtbar: true });
    add(setze(ww, -3.4, 0, 2.6, 25));
    for (let i = 0; i < 4; i++) add(wolke(ctx, -60 + i * 40 + r() * 10, 34 + r() * 8, -60 - r() * 30, 1.2));
    return welt;
  },
});
