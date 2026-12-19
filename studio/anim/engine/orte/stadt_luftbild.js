// Ort „stadt_luftbild“: die ganze Klötzchenstadt von oben – Straßenraster, rund 180 bunte
// Häuser (Instanzen), Bäume, Park mit Teich, Schule mit Sportplatz, Marktplatz mit Brunnen,
// Kirche mit Turm, Fluss mit Brücke, Felder am Stadtrand, Autos, Wolken auf Flughöhe.
// Für Figuren, die über der Stadt schweben: Spots „luft_…“ liegen 30 m hoch.
//
// Koordinaten: Stadt x, z −90…90; Straßen alle 24 m; Fluss bei x ≈ 70; Flughöhe y = 30.

import { registriereOrt } from '../registry.js';
import { TX, wolke, huegel, bodenFlaeche, wasserMaterial, ellipse, instanzen, boxGeo, setze, spot, keineVerdeckung, glasMaterial } from '../bibliothek/teile.js';

const RASTER = 24, N = 3;          // Blöcke −3…2 → Straßen bei −72 … 72
const FLUG = 30;

registriereOrt({
  name: 'stadt_luftbild',
  aliase: ['luftbild', 'stadt_von_oben', 'ueber_der_stadt', 'aerial'],
  beschreibung: 'Die ganze Klötzchenstadt aus der Luft: Straßenraster, bunte Häuser, Park mit Teich, Schule, Marktplatz, Kirche, Fluss – mit Spots in 30 m Höhe für schwebende Figuren.',
  art: 'aussen',
  standard_licht: 'goldene_stunde',
  schatten_radius: 40,
  vorschau: { ansicht: 'schweben', spots: ['luft_1', 'luft_2'] },
  parameter: {
    wolken: { typ: 'bool', standard: true, beschreibung: 'Wolken auf Flughöhe' },
    autos: { typ: 'bool', standard: true },
  },
  spots: {
    luft_1: spot([0, FLUG, 0], 0, 'stehen', 'in 30 m Höhe über der Stadtmitte, Blick zur Kamera'),
    luft_2: spot([2.6, FLUG + 0.6, -1.6], -20, 'stehen', 'in der Luft rechts daneben'),
    luft_3: spot([-2.6, FLUG - 0.5, -1.2], 25, 'stehen', 'in der Luft links daneben'),
    luft_4: spot([5.2, FLUG - 0.2, 1.4], -40, 'stehen', 'in der Luft weiter rechts'),
    luft_5: spot([-5.0, FLUG + 0.4, 1.0], 40, 'stehen', 'in der Luft weiter links'),
    luft_weit_links: spot([-30, FLUG, 0], 90, 'stehen', 'in der Luft weit links (zum Hereinschweben)'),
    luft_weit_rechts: spot([30, FLUG, 0], -90, 'stehen', 'in der Luft weit rechts (zum Hereinschweben)'),
    liegestuhl_luft: spot([8.5, FLUG, -2.5], -30, 'sitzen', 'im schwebenden Liegestuhl (Requisit „liegestuhl“ mit "pos": [8.5, 30, -2.5], "richtung": -30)', FLUG + 0.38),
    liegestuhl_platz: spot([8.5, FLUG, -2.5], -30, 'ablage', 'Platz für den schwebenden Liegestuhl (Requisit)'),
    marktplatz: spot([12, 0, 15], 0, 'stehen', 'unten auf dem Marktplatz in der Stadtmitte'),
    schulhof: spot([-36, 0, -31], 0, 'stehen', 'unten auf dem Schulhof'),
    freibad: spot([36, 0, 41], 0, 'stehen', 'unten am Freibad'),
  },
  ansichten: {
    totale: { pos: [34, 62, 70], blick: [0, 6, 0], fov: 50, beschreibung: 'die ganze Stadt schräg von oben' },
    schweben: { pos: [7, FLUG + 1.8, 10], blick: [0, FLUG - 1.5, 0], fov: 52, beschreibung: 'neben den Schwebenden, die Stadt tief unten' },
    unten: { pos: [3, FLUG - 6, 8], blick: [0, FLUG + 1, 0], fov: 55, beschreibung: 'von unten zu den Schwebenden hinauf (Himmel dahinter)' },
    horizont: { pos: [-40, FLUG + 2, 40], blick: [20, FLUG - 8, -20], fov: 55, beschreibung: 'flach über die Stadt bis zum Horizont' },
    von_oben: { pos: [0, 150, 1], blick: [0, 0, 0], fov: 50, beschreibung: 'senkrecht von oben wie eine Landkarte' },
  },
  textflaechen: {},
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const T = bau.TEXTUREN;
    const X = TX(ctx);
    const r = ctx.zufall;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    add(bodenFlaeche(ctx, 700, bau.material('#ffffff', { map: T.gras('#68b04a', [120, 120]), rau: 0.95 })));
    // Felder am Stadtrand (Flicken)
    const felder = [];
    const feldFarben = ['#d9c46b', '#9bc45a', '#c9a35e', '#7fb04a', '#e0c878'];
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2, d = 120 + r() * 70;
      felder.push({ pos: [Math.cos(a) * d, 0.02, Math.sin(a) * d], rot: (a * 180) / Math.PI + r() * 30, s: [30 + r() * 20, 1, 18 + r() * 14], farbe: feldFarben[i % feldFarben.length] });
    }
    add(instanzen(ctx, boxGeo(ctx, 1, 0.02, 1), bau.material('#ffffff', { rau: 1 }), felder, { schatten: false, empfangen: true, farben: true }));
    // Straßen
    const asphalt = bau.material('#ffffff', { map: T.asphalt('#4f535b', [1, 1]), rau: 0.92 });
    const L = RASTER * N * 2 + 8;
    for (let i = -N; i <= N; i++) {
      const p = i * RASTER;
      const a = new THREE.Mesh(new THREE.PlaneGeometry(L, 6), asphalt); a.rotation.x = -Math.PI / 2; a.position.set(0, 0.03, p); a.receiveShadow = true; add(a);
      const b = new THREE.Mesh(new THREE.PlaneGeometry(6, L), asphalt); b.rotation.x = -Math.PI / 2; b.position.set(p, 0.032, 0); b.receiveShadow = true; add(b);
    }
    // Blöcke: Häuser, Bäume, Sonderflächen
    const hausListe = [], dachListe = [], baumStamm = [], baumKrone = [];
    const wand = ['#f2c14e', '#e2574c', '#7fb3d5', '#a8d5c2', '#f4a259', '#c5a3d6', '#e9d8a6', '#94d2bd', '#f6a5c0', '#ffffff'];
    const dach = ['#8c2f2f', '#3a3a3a', '#5b3a29', '#9e3b2f', '#3e5b7a'];
    const sonder = new Map([['0,0', 'markt'], ['-2,-2', 'schule'], ['1,1', 'freibad'], ['-1,1', 'park'], ['1,-2', 'kirche']]);
    for (let bx = -N; bx < N; bx++) for (let bz = -N; bz < N; bz++) {
      const cx = bx * RASTER + RASTER / 2, cz = bz * RASTER + RASTER / 2;
      const art = sonder.get(`${bx},${bz}`) || sonder.get(`${bx + 0},${bz + 0}`);
      // Gehwegfläche
      const gw = new THREE.Mesh(new THREE.PlaneGeometry(RASTER - 6, RASTER - 6), bau.material('#c9cbce', { rau: 0.9 })); gw.rotation.x = -Math.PI / 2; gw.position.set(cx, 0.02, cz); gw.receiveShadow = true; add(gw);
      if (art) { add(sonderflaeche(ctx, art, cx, cz)); continue; }
      const gruen = new THREE.Mesh(new THREE.PlaneGeometry(RASTER - 9, RASTER - 9), bau.material('#6fb34f', { rau: 0.95 })); gruen.rotation.x = -Math.PI / 2; gruen.position.set(cx, 0.025, cz); gruen.receiveShadow = true; add(gruen);
      // Häuser am Blockrand (zur Straße gewandt)
      const plaetze = [[-6, -9, 180], [2, -9, 180], [9, -2, 90], [9, 6, 90], [2, 9, 0], [-6, 9, 0], [-9, 2, -90], [-9, -6, -90]];
      for (const [dx, dz, rot] of plaetze) {
        if (r() < 0.15) continue;
        const b = 5 + r() * 2, h = 4.5 + r() * 3.5, t = 5 + r() * 1.5;
        const x = cx + dx * 0.95, z = cz + dz * 0.95;
        const fi = Math.floor(r() * wand.length);
        hausListe.push({ pos: [x, h / 2, z], rot, s: [b, h, t], farbe: wand[fi] });
        dachListe.push({ pos: [x, h, z], rot: rot + (rot % 180 === 0 ? 0 : 0), s: [b + 0.6, Math.min(2.6, b * 0.42), t + 0.6], farbe: dach[Math.floor(r() * dach.length)] });
      }
      for (let k = 0; k < 4; k++) { const x = cx + (r() - 0.5) * 9, z = cz + (r() - 0.5) * 9, s = 0.8 + r() * 0.6; baumStamm.push({ pos: [x, 1.2 * s, z], s: [0.5 * s, 2.4 * s, 0.5 * s] }); baumKrone.push({ pos: [x, 3.4 * s, z], s: 1.7 * s, farbe: ['#3f9b2f', '#4cae36', '#368a2a'][k % 3] }); }
    }
    const fensterTex = ctx.bau.canvasTextur('luft|fassade', 128, 128, (x, b, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, b, h); x.fillStyle = '#7f95ad'; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) x.fillRect(14 + i * 40, 18 + j * 58, 22, 30); });
    const hausMat = new THREE.MeshStandardMaterial({ map: fensterTex, roughness: 0.85 });
    add(instanzen(ctx, new THREE.BoxGeometry(1, 1, 1), hausMat, hausListe, { farben: true }));
    // Satteldach-Prisma (Grundfläche 1 × 1, Höhe 1, First entlang z)
    const prisma = new THREE.BufferGeometry();
    const P = [-0.5, 0, -0.5, 0.5, 0, -0.5, 0, 1, -0.5, -0.5, 0, 0.5, 0.5, 0, 0.5, 0, 1, 0.5];
    const idx = [0, 2, 1, 3, 4, 5, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 4];
    prisma.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); prisma.setIndex(idx);
    const flach = prisma.toNonIndexed(); flach.computeVertexNormals();
    add(instanzen(ctx, flach, bau.material('#ffffff', { rau: 0.8, flach: true }), dachListe, { farben: true }));
    add(instanzen(ctx, boxGeo(ctx, 1, 1, 1), bau.material('#6b4426', { rau: 0.95 }), baumStamm, { schatten: false }));
    add(instanzen(ctx, new THREE.IcosahedronGeometry(1, 1), bau.material('#ffffff', { rau: 0.9, flach: true }), baumKrone, { farben: true }));
    // Fluss mit Brücke
    const fluss = new THREE.Mesh(new THREE.PlaneGeometry(14, 600), wasserMaterial(ctx, '#3d8fc0', { deckkraft: 1, wiederholen: [2, 60] }));
    fluss.rotation.x = -Math.PI / 2; fluss.position.set(84, 0.04, 0); add(fluss);
    for (const z of [-24, 24]) { const br = bau.klotz(18, 0.8, 7, '#b8a17a', [84, 0.3, z], { rau: 0.85 }); add(br); }
    // Autos auf den Straßen
    if (o.autos) {
      const autos = [];
      const fa = ['#d64545', '#3a7bd5', '#f7cf2d', '#ffffff', '#46a83a', '#ff8a1f'];
      for (let i = 0; i < 40; i++) {
        const quer = r() < 0.5, linie = (Math.floor(r() * (2 * N + 1)) - N) * RASTER, entlang = (r() - 0.5) * L * 0.95;
        autos.push({ pos: quer ? [entlang, 0.65, linie + (r() < 0.5 ? 1.4 : -1.4)] : [linie + (r() < 0.5 ? 1.4 : -1.4), 0.65, entlang], rot: quer ? 90 : 0, s: [1.7, 1.2, 3.8], farbe: fa[i % fa.length] });
      }
      add(instanzen(ctx, boxGeo(ctx, 1, 1, 1), bau.material('#ffffff', { rau: 0.35 }), autos, { farben: true }));
    }
    // Wolken auf Flughöhe (ohne Sichtprüfung), Hügel
    if (o.wolken) for (const [x, y, z, s] of [[-24, FLUG - 4, -22, 1.6], [28, FLUG + 3, -30, 1.8], [-34, FLUG + 2, 18, 1.4], [20, FLUG - 6, 22, 1.2], [-8, FLUG + 8, -45, 2.0], [45, FLUG - 2, 5, 1.5], [-50, FLUG - 1, -10, 1.7]]) add(wolke(ctx, x, y, z, s));
    for (const [x, z, s] of [[-200, -220, 60], [60, -260, 80], [240, -180, 60], [-240, 160, 70], [200, 230, 70]]) add(huegel(ctx, x, z, s, '#6fa856'));
    return welt;
  },
});

/** Besondere Blöcke: Marktplatz, Schule, Freibad, Park, Kirche. */
function sonderflaeche(ctx, art, cx, cz) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  const flaeche = (b, t, f, y = 0.03) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(b, t), bau.material(f, { rau: 0.9 })); m.rotation.x = -Math.PI / 2; m.position.set(cx, y, cz); m.receiveShadow = true; g.add(m); return m; };
  if (art === 'markt') {
    const m = flaeche(17, 17, '#ffffff'); m.material = bau.material('#ffffff', { map: TX(ctx).kopfstein('#b3a690', [6, 6]), rau: 0.85 });
    g.add(bau.zylinder(2, 2.1, 0.5, '#cfc6b4', { segmente: 8, pos: [cx, 0.25, cz] }));
    g.add(bau.zylinder(0.3, 0.4, 2.2, '#cfc6b4', { segmente: 8, pos: [cx, 1.1, cz] }));
    g.add(bau.klotz(14, 9, 6, '#f1dcb2', [cx, 0, cz - 8.2], { rau: 0.9 }));
    const d = bau.dach(14.6, 6.6, 3, '#3e5b7a'); d.position.set(cx, 9, cz - 8.2); g.add(d);
    g.add(bau.klotz(3, 15, 3, '#f1dcb2', [cx, 0, cz - 8.2], { rau: 0.9 }));
    g.add(bau.zylinder(0.05, 2.2, 3.5, '#3e5b7a', { segmente: 4, pos: [cx, 16.75, cz - 8.2] }));
    for (let i = 0; i < 6; i++) g.add(bau.zylinder(0.03, 1.0, 2.3, ['#e0403a', '#2f6fdb', '#f7cf2d'][i % 3], { segmente: 8, pos: [cx - 6 + i * 2.4, 1.6, cz + 4], schatten: false }));
  } else if (art === 'schule') {
    flaeche(17, 17, '#5a5e66');
    g.add(bau.klotz(16, 9, 6, '#c0674f', [cx, 0, cz - 6], { map: bau.TEXTUREN.ziegel('#c0674f', [6, 4]), rau: 0.9 }));
    const f = new THREE.Mesh(new THREE.PlaneGeometry(12, 7), bau.material('#46a83a', { rau: 0.9 })); f.rotation.x = -Math.PI / 2; f.position.set(cx, 0.035, cz + 3.5); g.add(f);
    for (const s of [-1, 1]) g.add(bau.klotz(0.2, 1.5, 2.4, '#ffffff', [cx + s * 5.8, 0, cz + 3.5]));
  } else if (art === 'freibad') {
    flaeche(17, 17, '#e8e2d4');
    const w = new THREE.Mesh(new THREE.PlaneGeometry(12, 6), wasserMaterial(ctx, '#38b6e8', { deckkraft: 1, wiederholen: [3, 2] })); w.rotation.x = -Math.PI / 2; w.position.set(cx, 0.05, cz - 2); g.add(w);
    for (let i = 0; i < 6; i++) g.add(bau.zylinder(0.03, 0.9, 1.8, ['#e0403a', '#f7cf2d', '#2f6fdb'][i % 3], { segmente: 8, pos: [cx - 6 + i * 2.4, 1.6, cz + 5.5], schatten: false }));
  } else if (art === 'park') {
    flaeche(17, 17, '#5fae3e');
    const t = new THREE.Mesh(ellipse(ctx, 5, 3.5, 36, 0.05), wasserMaterial(ctx, '#3d8fc0', { deckkraft: 1, wiederholen: [1, 1] })); t.position.set(cx, 0.05, cz); g.add(t);
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; const k = bau.kugel(1.6, '#3f9b2f', { detail: 1, pos: [cx + Math.cos(a) * 7.2, 3.2, cz + Math.sin(a) * 7.2] }); g.add(k); g.add(bau.klotz(0.4, 2.2, 0.4, '#6b4426', [cx + Math.cos(a) * 7.2, 0, cz + Math.sin(a) * 7.2])); }
  } else if (art === 'kirche') {
    flaeche(17, 17, '#d8cfbd');
    g.add(bau.klotz(7, 8, 14, '#efe3c8', [cx, 0, cz], { rau: 0.9 }));
    const d = bau.dach(14.6, 7.6, 4, '#8c2f2f'); d.rotation.y = Math.PI / 2; d.position.set(cx, 8, cz); g.add(d);
    g.add(bau.klotz(3.4, 18, 3.4, '#efe3c8', [cx, 0, cz + 8], { rau: 0.9 }));
    g.add(bau.zylinder(0.05, 2.4, 7, '#3e5b7a', { segmente: 4, pos: [cx, 21.5, cz + 8] }));
  }
  return g;
}
