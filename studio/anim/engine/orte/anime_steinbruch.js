// Ort „anime_steinbruch“ (Anime-Duell „Kleiner Funke gegen riesigen Berg“, studio/anime/): alter
// Kalkstein-Steinbruch mit hellen Terrassen wie riesige Stufen, Kiesboden, Kieshaufen, Felsbrocken,
// einem rostigen Förderband auf Stelzen, einer kleinen leeren Werkzeughütte und Löwenzahn.
//
// Koordinaten: Kampfplatz um (0, 0); die Terrassen steigen hinten (−Z) und links (−X) an, vorne
// rechts ist der Steinbruch offen (dort steht die Standard-Kamera). Vorderseite +Z.

import { registriereOrt } from '../registry.js';
import { TX, wolke, bodenFlaeche, instanzen, setze, spot, keineVerdeckung, huegel, ton } from '../bibliothek/teile.js';

const KALK = '#d9d2c4';

/** Kalkstein-Textur: waagrechte Schichten, Abbruchkanten, ein paar Risse (deterministisch). */
function kalkTextur(ctx, f) {
  return ctx.bau.canvasTextur(`anime_steinbruch|kalk|${f}`, 512, 512, (x, b, h, r) => {
    x.fillStyle = f; x.fillRect(0, 0, b, h);
    // Schichten
    let y = 0;
    while (y < h) {
      const d = 26 + r() * 48;
      x.fillStyle = ton(f, (r() - 0.55) * 0.16);
      x.fillRect(0, y, b, d);
      x.fillStyle = ton(f, -0.22 - r() * 0.1);
      x.fillRect(0, y + d - 3, b, 3);
      y += d;
    }
    // Flecken und Körnung
    for (let i = 0; i < 2600; i++) { x.fillStyle = ton(f, (r() - 0.5) * 0.18); x.fillRect(r() * b, r() * h, 2 + r() * 3, 2 + r() * 3); }
    // senkrechte Abbruchkanten und Risse
    x.strokeStyle = ton(f, -0.3); x.lineWidth = 2;
    for (let i = 0; i < 16; i++) {
      let px = r() * b, py = r() * h * 0.6;
      x.beginPath(); x.moveTo(px, py);
      for (let k = 0; k < 5; k++) { px += (r() - 0.5) * 18; py += 14 + r() * 26; x.lineTo(px, py); }
      x.stroke();
    }
    // helle Kanten (Licht)
    for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(255,255,255,0.10)'; x.fillRect(r() * b, r() * h, 30 + r() * 80, 3); }
  });
}

function wiederholt(ctx, tex, rx, ry) {
  const t = tex.clone();
  t.wrapS = t.wrapT = ctx.THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.needsUpdate = true;
  return t;
}

registriereOrt({
  name: 'anime_steinbruch',
  aliase: ['anime_quarry'],
  beschreibung: 'Alter Kalkstein-Steinbruch für Anime-Duelle: helle Terrassen wie riesige Stufen, Kiesboden mit Kieshaufen und Felsbrocken, rostiges Förderband auf Stelzen, leere Werkzeughütte, Löwenzahn.',
  art: 'aussen',
  standard_licht: 'goldene_stunde',
  schatten_radius: 22,
  sonne_drehung: 40,                   // Sonne kommt über die offene Vorderseite (nicht hinter den Terrassen)
  vorschau: { ansicht: 'totale', spots: ['jaro_start', 'grollo_start'] },
  parameter: {
    loewenzahn: { typ: 'bool', standard: true, beschreibung: 'Löwenzahn am Rand' },
    kieshaufen: { typ: 'bool', standard: true, beschreibung: 'Kieshaufen (einer davon am Spot „kies“ zum weichen Landen)' },
  },
  spots: {
    mitte: spot([0, 0, 0], 0, 'stehen', 'Mitte des Kampfplatzes'),
    jaro_start: spot([1.5, 0, 5], 180, 'stehen', 'vorne auf dem Kies, Blick nach hinten zum Gegner'),
    grollo_start: spot([-0.5, 0, -3], 0, 'stehen', 'hinten auf dem Kampfplatz, Blick nach vorn'),
    kies: spot([8.8, 0.62, 4.6], -60, 'stehen', 'oben auf dem weichen Kieshaufen rechts'),
    fels_sicher: spot([-4.2, 1.62, -2.4], 30, 'stehen', 'oben auf dem sicheren Felsblock links (für einen kleinen Vogel)'),
    terrasse: spot([0, 3, -13.5], 0, 'stehen', 'auf der ersten Terrasse hinten'),
    huette: spot([8.6, 0, -5.2], 200, 'stehen', 'vor der Werkzeughütte rechts hinten'),
    foerderband: spot([-9, 0, 2.5], 90, 'stehen', 'unter dem alten Förderband links'),
    rand_links: spot([-14, 0, 9], 120, 'stehen', 'vorne links am Rand'),
    rand_rechts: spot([14, 0, 9], -120, 'stehen', 'vorne rechts am Rand'),
  },
  ansichten: {
    totale: { pos: [10, 7.5, 17], blick: [-1, 2, -4], fov: 50, beschreibung: 'schräg von oben über den ganzen Steinbruch' },
    seite: { pos: [16, 2.2, -0.5], blick: [0, 2, -0.5], fov: 40, beschreibung: 'von der Seite quer über den Kampfplatz' },
    oben: { pos: [0.5, 26, 6], blick: [0, 0, -1], fov: 55, beschreibung: 'steil von oben auf den Kampfplatz' },
    frosch: { pos: [2.5, 0.3, 9], blick: [-0.5, 3.5, -3], fov: 60, beschreibung: 'vom Boden schräg nach oben' },
    terrassen: { pos: [4, 3, 12], blick: [-2, 6, -18], fov: 55, beschreibung: 'auf die Terrassen hinten' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const X = TX(ctx);
    const r = ctx.zufall;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };

    // Boden: heller Kies
    const kiesTex = X.kies('#cfc8b8');
    add(bodenFlaeche(ctx, 400, bau.material('#ffffff', { map: wiederholt(ctx, kiesTex, 90, 90), rau: 1 })));
    // Terrassen (Kalkstein-Stufen) hinten und links
    const kalk = kalkTextur(ctx, KALK);
    const terrasse = (x0, x1, z0, z1, h, farbe = KALK) => {
      const b = x1 - x0, t = z1 - z0;
      const mat = bau.material(farbe, { rau: 0.95, map: wiederholt(ctx, kalk, Math.max(1, b / 7), Math.max(1, h / 4)), eigen: true });
      const m = new THREE.Mesh(new THREE.BoxGeometry(b, h, t), mat);
      m.position.set((x0 + x1) / 2, h / 2, (z0 + z1) / 2); m.castShadow = true; m.receiveShadow = true;
      add(m);
      // Grasbüschel an der Oberkante
      const gras = [];
      const n = Math.round(b / 2.2);
      for (let i = 0; i < n; i++) gras.push({ pos: [x0 + r() * b, h + 0.05, z1 - 0.4 - r() * Math.min(2, t * 0.4)], s: [0.5 + r() * 0.6, 0.25 + r() * 0.2, 0.5 + r() * 0.6], farbe: ['#7fa64a', '#6f9a3f', '#93b55a'][i % 3] });
      if (gras.length) { const gm = instanzen(ctx, new THREE.IcosahedronGeometry(0.6, 0), bau.material('#ffffff', { rau: 1, flach: true }), gras, { farben: true, schatten: false }); keineVerdeckung(gm); add(gm); }
      return m;
    };
    // hinten (−Z)
    terrasse(-40, 40, -17, -11, 3);
    terrasse(-40, 40, -23, -17, 6.5, '#d2cbbd');
    terrasse(-40, 40, -31, -23, 10, '#dcd5c8');
    terrasse(-60, 60, -50, -31, 14, '#d5cebf');
    // links (−X)
    terrasse(-23, -17, -11, 30, 3);
    terrasse(-29, -23, -17, 30, 6.5, '#d2cbbd');
    terrasse(-37, -29, -23, 30, 10, '#dcd5c8');
    terrasse(-60, -37, -31, 40, 14, '#d5cebf');
    // rechts hinten eine flache Stufe
    terrasse(22, 40, -11, 6, 2.2, '#d4cdbf');

    // Bäume und Büsche oben am Rand (Größe zeigt, wie tief der Steinbruch ist)
    const kronen = [], staemme = [];
    for (let i = 0; i < 34; i++) {
      const hinten = i < 22;
      const x = hinten ? -55 + r() * 110 : -48 - r() * 8;
      const z = hinten ? -34 - r() * 12 : -25 + r() * 60;
      const s = 0.9 + r() * 0.8;
      staemme.push({ pos: [x, 14 + 1.2 * s, z], s: [0.45 * s, 2.4 * s, 0.45 * s], farbe: '#6b4426' });
      kronen.push({ pos: [x, 14 + 3.2 * s, z], s: 1.8 * s, farbe: ['#4f9a36', '#5aa83c', '#3f8a2f'][i % 3] });
    }
    add(keineVerdeckung(instanzen(ctx, new THREE.BoxGeometry(1, 1, 1), bau.material('#ffffff', { rau: 0.95 }), staemme, { farben: true })));
    add(keineVerdeckung(instanzen(ctx, new THREE.IcosahedronGeometry(1, 1), bau.material('#ffffff', { rau: 0.9, flach: true }), kronen, { farben: true })));

    // Felsbrocken (nicht mitten auf dem Kampfplatz)
    const brocken = [];
    const plaetze = [[-11, 0, 6, 1.3], [-12.5, 0, -6, 1.7], [-8, 0, -9, 1.1], [12, 0, -9.5, 1.4], [15.5, 0, 1, 1.0], [-15, 0, -1, 1.2], [10.5, 0, 9, 0.8], [-6.5, 0, 9.5, 0.7], [4.5, 0, -9.5, 0.9], [-3, 0, -10, 1.3], [18, 0, -4, 1.6], [-18, 3, -3, 1.3]];
    for (const [x, y, z, s] of plaetze) brocken.push({ pos: [x, y + 0.45 * s, z], s: [s * (0.9 + r() * 0.4), s * (0.7 + r() * 0.3), s * (0.9 + r() * 0.4)], rot: [r() * 40, r() * 360, r() * 30], farbe: ['#c8c1b3', '#b8b0a2', '#d1cabd'][Math.floor(r() * 3)] });
    add(instanzen(ctx, new THREE.IcosahedronGeometry(1, 0), bau.material('#ffffff', { rau: 0.95, flach: true }), brocken, { farben: true }));
    // kleine Steine überall
    const steine = [];
    for (let i = 0; i < 70; i++) {
      const a = r() * Math.PI * 2, d = 4.5 + r() * 16;
      steine.push({ pos: [Math.cos(a) * d, 0.08, Math.sin(a) * d - 1], s: [0.15 + r() * 0.22, 0.1 + r() * 0.12, 0.15 + r() * 0.22], rot: r() * 360, farbe: ['#bdb5a6', '#a9a192', '#cfc8ba'][i % 3] });
    }
    add(keineVerdeckung(instanzen(ctx, new THREE.IcosahedronGeometry(1, 0), bau.material('#ffffff', { rau: 0.95, flach: true }), steine, { farben: true, schatten: false })));

    // sicherer Felsblock (flache Oberseite) für den kleinen Vogel
    const fels = new THREE.Group();
    fels.add(bau.kiste(1.5, 1.62, 1.25, '#bdb5a6', { rund: 0.12, pos: [0, 0.81, 0], rau: 0.95, map: wiederholt(ctx, kalk, 0.4, 0.5) }));
    fels.add(bau.kiste(0.9, 0.5, 0.8, '#c9c1b2', { rund: 0.1, pos: [0.75, 0.25, 0.45], rau: 0.95 }));
    const moos = bau.kugel(0.42, '#6f9a3f', { detail: 1, rau: 1 }); moos.scale.set(1.3, 0.22, 1.0); moos.position.set(-0.2, 1.64, -0.15); fels.add(moos);
    add(setze(fels, -4.2, 0, -2.4, 20));

    // Kieshaufen (einer am Spot „kies“ – weich zum Landen)
    if (o.kieshaufen) {
      const kiesMat = bau.material('#ffffff', { map: wiederholt(ctx, X.kies('#c9b99a'), 3, 2), rau: 1 });
      for (const [x, z, rad, h] of [[8.8, 4.6, 2.6, 0.62], [-9.5, 7, 2.2, 1.1], [13, -6.5, 3, 1.6], [-13, -9, 2.4, 1.3]]) {
        const g = new THREE.ConeGeometry(rad, h, 14, 1, false);
        const m = new THREE.Mesh(g, kiesMat); m.position.set(x, h / 2, z); m.receiveShadow = true; m.castShadow = true; m.userData.keine_verdeckung = true;
        add(m);
      }
    }

    // rostiges Förderband auf Stelzen (links, schräg nach hinten oben)
    const band = new THREE.Group();
    const L = 17, neigung = 0.36;
    const rost = bau.material('#8a4b2a', { rau: 0.85, metall: 0.3 });
    const gummi = bau.material('#2f2d2b', { rau: 0.9 });
    const traeger = new THREE.Group(); traeger.rotation.x = neigung;
    const rahmen = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.22, L), rost); traeger.add(rahmen);
    const gurt = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.06, L), gummi); gurt.position.y = 0.14; traeger.add(gurt);
    for (const sx of [-1, 1]) { const schiene = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.32, L), rost); schiene.position.set(sx * 0.52, 0.12, 0); traeger.add(schiene); }
    for (let i = 0; i < 9; i++) { const rolle = bau.zylinder(0.09, 0.09, 0.96, '#6f6a64', { segmente: 10, metall: 0.5, rau: 0.5 }); rolle.rotation.z = Math.PI / 2; rolle.position.set(0, -0.12, -L / 2 + 1 + i * ((L - 2) / 8)); traeger.add(rolle); }
    traeger.position.set(0, 0, 0);
    band.add(traeger);
    // Stelzen: Höhe der Bandunterseite an der Stelle z (lokal)
    for (let i = 0; i < 5; i++) {
      const zl = -L / 2 + 1.5 + i * ((L - 3) / 4);
      const yl = -Math.sin(neigung) * zl;     // Drehung um X: y = −sin(a)·z (+Z nach unten)
      const zw = Math.cos(neigung) * zl;
      const hoehe = 3.4 + yl - 0.15;
      for (const sx of [-1, 1]) {
        const st = new THREE.Mesh(new THREE.BoxGeometry(0.14, hoehe, 0.14), rost);
        st.position.set(sx * 0.45, -3.4 + hoehe / 2, zw); st.castShadow = true; band.add(st);
      }
      const quer = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.1, 0.12), rost); quer.position.set(0, -3.4 + hoehe * 0.45, zw); band.add(quer);
    }
    band.position.set(-10.5, 3.4, -2.5);
    band.rotation.y = 0.25;
    band.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    add(band);

    // kleine leere Werkzeughütte (rechts hinten)
    const huette = new THREE.Group();
    const holz = bau.material('#ffffff', { map: bau.TEXTUREN.holz('#9a6a3e', [1, 1]), rau: 0.9 });
    const wand = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.3, 2.4), holz); wand.position.y = 1.15; huette.add(wand);
    const tuerM = bau.material('#5f3d22', { rau: 0.85 });
    const tuer = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.85, 0.06), tuerM); tuer.position.set(-0.6, 0.93, 1.22); huette.add(tuer);
    const fenster = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.55, 0.05), bau.material('#3b4a5a', { rau: 0.3 })); fenster.position.set(0.75, 1.45, 1.22); huette.add(fenster);
    const fr = bau.material('#e8dcc4', { rau: 0.8 });
    for (const [px, py, bw, bh] of [[0.75, 1.75, 0.82, 0.07], [0.75, 1.15, 0.82, 0.07], [0.37, 1.45, 0.07, 0.62], [1.13, 1.45, 0.07, 0.62]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.07), fr); l.position.set(px, py, 1.24); huette.add(l); }
    const dachM = bau.dach(3.5, 2.9, 1.1, '#6d6f74', { rau: 0.7, metall: 0.2 }); dachM.position.y = 2.3; huette.add(dachM);
    huette.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    add(setze(huette, 9.5, 0, -7.6, -18));
    // Schubkarre neben der Hütte (alt, leer)
    const karre = new THREE.Group();
    karre.add(bau.kiste(0.75, 0.32, 1.0, '#3f6e8a', { rund: 0.04, pos: [0, 0.55, 0], rau: 0.6 }));
    const rad = bau.zylinder(0.22, 0.22, 0.1, '#2f2d2b', { segmente: 14 }); rad.rotation.z = Math.PI / 2; rad.position.set(0, 0.22, 0.62); karre.add(rad);
    for (const sx of [-1, 1]) karre.add(bau.kiste(0.05, 0.05, 1.3, '#6b4426', { pos: [sx * 0.3, 0.45, -0.25] }));
    add(setze(karre, 11.8, 0, -5.4, 30));

    // Löwenzahn (gelb und Pusteblumen) am Rand
    if (o.loewenzahn) {
      const bl = [], st = [];
      for (let i = 0; i < 90; i++) {
        const a = r() * Math.PI * 2, d = 7 + r() * 10;
        const x = Math.cos(a) * d * 1.3, z = Math.sin(a) * d - 2;
        if (z < -10.5 || x < -16.5) continue;
        const h = 0.16 + r() * 0.14;
        st.push({ pos: [x, h / 2, z], s: [0.02, h, 0.02], farbe: '#5f9a35' });
        bl.push({ pos: [x, h + 0.03, z], s: 0.055 + r() * 0.03, farbe: r() < 0.8 ? '#f7c51e' : '#f4f1ea' });
      }
      add(keineVerdeckung(instanzen(ctx, new THREE.BoxGeometry(1, 1, 1), bau.material('#ffffff', { rau: 0.9 }), st, { farben: true, schatten: false })));
      add(keineVerdeckung(instanzen(ctx, new THREE.IcosahedronGeometry(1, 1), bau.material('#ffffff', { rau: 0.7, flach: true }), bl, { farben: true, schatten: false })));
    }

    // Horizont: Hügel und hohe weiße Wolken
    for (const [x, z, s] of [[-80, -110, 40], [10, -130, 55], [90, -100, 38], [140, -20, 40]]) add(huegel(ctx, x, z, s, '#7fa86a'));
    for (let i = 0; i < 6; i++) add(wolke(ctx, -90 + i * 36 + r() * 12, 46 + r() * 14, -95 - r() * 40, 1.8 + r() * 0.8));
    return welt;
  },
});
