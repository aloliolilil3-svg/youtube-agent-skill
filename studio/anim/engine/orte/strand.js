// Ort „strand“: Sandstrand am Meer – Wasser bis zum Horizont mit Schaumkante, Palmen,
// Sonnenschirme, Liegestühle, Handtücher, Sandburg, Rettungsschwimmer-Turm, Holzsteg ins Meer,
// Felsen, Möwen, Strandkiosk.
//
// Koordinaten: Wasserlinie bei z = −6 (Meer z < −6, Oberfläche y = −0.05), Strand z −6…14,
// Steg bei x = 9 bis z = −22. Vorderseite +Z (Meer im Hintergrund).

import { registriereOrt } from '../registry.js';
import { TX, baum, wolke, bodenFlaeche, wasserMaterial, instanzen, boxGeo, setze, spot, keineVerdeckung, leuchtMaterial } from '../bibliothek/teile.js';
import * as D from '../bibliothek/dinge.js';

registriereOrt({
  name: 'strand',
  aliase: ['beach', 'meer', 'kueste'],
  beschreibung: 'Sandstrand am Meer mit Palmen, Sonnenschirmen, Liegestühlen, Sandburg, Rettungsturm, Holzsteg und Möwen.',
  art: 'aussen',
  standard_licht: 'goldene_stunde',
  schatten_radius: 16,
  vorschau: { ansicht: 'totale', spots: ['strand_mitte', 'liegestuhl'] },
  parameter: {
    meerfarbe: { typ: 'farbe', standard: '#2f8fc8' },
    sandfarbe: { typ: 'farbe', standard: '#ead39c' },
  },
  spots: {
    strand_mitte: spot([0, 0, 2], 0, 'stehen', 'mitten am Strand, Blick zur Kamera (Meer im Rücken)'),
    wasserkante: spot([-1.5, 0, -5.2], 180, 'stehen', 'an der Wasserkante, schaut aufs Meer'),
    im_wasser: spot([-1.0, -0.65, -9.0], 0, 'stehen', 'im Meer bis zur Hüfte, Blick zur Kamera'),
    tief_im_wasser: spot([2.0, -1.2, -12.0], 0, 'stehen', 'weit draußen im Meer (nur Kopf und Schultern)'),
    handtuch: spot([-3.6, 0, 3.4], 90, 'liegen', 'auf dem Handtuch liegen (Kopf links)', 0.02),
    liegestuhl: spot([3.0, 0, 3.15], 0, 'sitzen', 'im Liegestuhl', 0.38),
    liegestuhl2: spot([4.5, 0, 3.15], 0, 'sitzen', 'im zweiten Liegestuhl', 0.38),
    sandburg: spot([-1.2, 0, 0.0], 160, 'sitzen', 'im Sand vor der Sandburg sitzen', 0.02),
    steg: spot([9.0, 0.55, -10.0], 180, 'stehen', 'auf dem Holzsteg'),
    steg_ende: spot([9.0, 0.55, -20.5], 180, 'stehen', 'am Ende des Stegs, Blick aufs Meer'),
    rettungsturm: spot([-8.5, 2.2, 1.0], 0, 'stehen', 'oben auf dem Rettungsturm'),
    kiosk: spot([-12.5, 0, 6.5], 180, 'stehen', 'vor dem Strandkiosk'),
    palme: spot([9.6, 0, 7.6], -40, 'stehen', 'unter der Palme rechts'),
    links_aussen: spot([-26, 0, 3], 90, 'stehen', 'außerhalb des Bildes links'),
    rechts_aussen: spot([26, 0, 3], -90, 'stehen', 'außerhalb des Bildes rechts'),
  },
  ansichten: {
    totale: { pos: [7, 7.5, 16], blick: [-1, 0.2, -4], fov: 55, beschreibung: 'über Strand und Meer bis zum Horizont' },
    meer: { pos: [0, 1.5, 6], blick: [0, 0.8, -40], fov: 55, beschreibung: 'flach aufs Meer hinaus' },
    steg: { pos: [12.5, 2.0, -6], blick: [9, 0.8, -18], fov: 50, beschreibung: 'den Steg entlang' },
    liegestuehle: { pos: [3.8, 1.4, 8.0], blick: [3.8, 0.7, 3.2], fov: 48, beschreibung: 'frontal auf die Liegestühle' },
    sandburg: { pos: [-0.2, 1.0, 2.2], blick: [-1.2, 0.3, -0.6], fov: 48, beschreibung: 'auf die Sandburg' },
  },
  textflaechen: {
    kiosk_schild: { beschreibung: 'Schild am Strandkiosk (2.4 × 0.6 m), ohne Text „STRANDBAR“' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const X = TX(ctx);
    const r = ctx.zufall;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    // Sand (Strand) und Meer bis zum Horizont
    const sand = new THREE.Mesh(new THREE.PlaneGeometry(240, 120), bau.material('#ffffff', { map: X.sand(o.sandfarbe, [60, 30]), rau: 1 }));
    sand.rotation.x = -Math.PI / 2; sand.position.set(0, 0, 54); sand.receiveShadow = true; add(sand);
    const nass = new THREE.Mesh(new THREE.PlaneGeometry(240, 3), bau.material('#c9ae78', { rau: 0.5 })); nass.rotation.x = -Math.PI / 2; nass.position.set(0, 0.002, -4.5); nass.receiveShadow = true; add(nass);
    const meer = new THREE.Mesh(new THREE.PlaneGeometry(900, 450), wasserMaterial(ctx, o.meerfarbe, { deckkraft: 1, wiederholen: [120, 60] }));
    meer.rotation.x = -Math.PI / 2; meer.position.set(0, -0.05, -231); meer.receiveShadow = true; meer.userData.keine_verdeckung = true; add(meer);
    const ufer = new THREE.Mesh(new THREE.PlaneGeometry(240, 6), bau.material('#b89a64', { rau: 0.8 })); ufer.rotation.x = -Math.PI / 2; ufer.position.set(0, -0.3, -9); add(ufer);
    // Schaumkante (wellige weiße Bänder)
    const schaum = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, roughness: 0.6, transparent: true, opacity: 0.85 });
    for (const [z, w] of [[-6.0, 0.35], [-8.5, 0.22], [-12, 0.18]]) {
      const pts = [];
      for (let i = 0; i <= 80; i++) { const x = -120 + i * 3; pts.push(new THREE.Vector3(x, 0, z + Math.sin(i * 0.9) * 0.35)); }
      const geo = new THREE.BufferGeometry();
      const pos = [];
      for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; pos.push(a.x, -0.02, a.z - w, b.x, -0.02, b.z - w, a.x, -0.02, a.z + w, b.x, -0.02, b.z - w, b.x, -0.02, b.z + w, a.x, -0.02, a.z + w); }
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, schaum); m.userData.keine_verdeckung = true; add(m);
    }
    // Holzsteg ins Meer
    const holz = bau.material('#ffffff', { map: bau.TEXTUREN.holz('#a8774a'), rau: 0.8 });
    add(bau.klotz(1.8, 0.12, 18, '#a8774a', [9, 0.45, -13], { material: holz }));
    for (let z = -5; z >= -21; z -= 2.6) for (const x of [8.2, 9.8]) add(bau.klotz(0.18, 2.2, 0.18, '#6b4426', [x, -1.7, z], { rau: 0.9 }));
    add(bau.klotz(1.8, 0.45, 1.2, '#a8774a', [9, 0, -4.4], { material: holz }));
    // Palmen
    for (const [x, z, s] of [[10.5, 8.5, 1.2], [-15, 4, 1.4], [15, 2, 1.1], [-6, 12, 1.3], [19, 11, 1.3]]) { const p = baum(ctx, x, z, s, 'palme'); keineVerdeckung(p); add(p); }
    // Sonnenschirme, Liegestühle, Handtücher, Sandburg, Wasserball, Eimer
    for (const [x, f] of [[3.0, '#2f6fdb'], [4.5, '#e0403a']]) add(setze(D.liegestuhl(ctx, { farbe: f }), x, 0, 3.0));
    add(setze(D.sonnenschirm(ctx, { farbe: '#f7cf2d', radius: 1.4 }), 3.75, 0, 4.6));
    add(setze(D.sonnenschirm(ctx, { farbe: '#2ec4b6', radius: 1.3 }), -4.8, 0, 5.4));
    for (const [x, z, f] of [[-3.6, 3.4, '#e9489e'], [-6.2, 3.0, '#2f6fdb']]) { const h = bau.ebene(1.0, 2.0, '#ffffff', { map: X.streifen(f, '#ffffff', 6, false), rau: 1, rot: [-Math.PI / 2, 0, Math.PI / 2], pos: [x, 0.006, z] }); add(h); }
    add(setze(D.sandburg(ctx, {}), -1.3, 0, -1.0));
    add(setze(D.sandeimer(ctx, { farbe: '#e0403a' }), -0.4, 0, -0.6));
    add(setze(D.wasserball(ctx, {}), 1.4, 0, 0.8));
    // Rettungsschwimmer-Turm
    const turm = new THREE.Group();
    for (const [x, z] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) turm.add(bau.klotz(0.14, 2.2, 0.14, '#ffffff', [x, 0, z], { rau: 0.6 }));
    turm.add(bau.klotz(2.0, 0.12, 2.0, '#c08a5a', [0, 2.1, 0], { rau: 0.8 }));
    turm.add(bau.klotz(1.8, 1.6, 1.6, '#e0403a', [0, 2.22, -0.2], { rau: 0.6 }));
    turm.add(bau.klotz(1.4, 0.7, 0.05, '#25303f', [0, 3.0, 0.62], { rau: 0.2, schatten: false }));
    const dach = bau.dach(2.2, 2.0, 0.6, '#ffffff', { rau: 0.6 }); dach.position.set(0, 3.82, -0.2); turm.add(dach);
    for (let i = 0; i < 7; i++) turm.add(bau.klotz(0.8, 0.05, 0.1, '#ffffff', [0, 0.3 * i, 1.25 + i * 0.12], { rau: 0.6 }));
    const fahne = bau.kiste(0.6, 0.4, 0.02, '#e0403a', { pos: [0.3, 4.9, -0.2] }); turm.add(fahne); turm.add(bau.zylinder(0.025, 0.025, 1.5, '#ffffff', { pos: [0, 4.6, -0.2], segmente: 6 }));
    add(setze(turm, -8.5, 0, 0));
    // Felsen am Rand
    const felsen = [];
    for (let i = 0; i < 14; i++) felsen.push({ pos: [-20 + (r() - 0.5) * 6, 0.3, -5 + (r() - 0.5) * 6], s: [0.8 + r(), 0.6 + r() * 0.6, 0.8 + r()], rot: r() * 360, farbe: ['#8f8a80', '#a9a49a', '#7d786f'][i % 3] });
    add(instanzen(ctx, new THREE.IcosahedronGeometry(1, 0), bau.material('#ffffff', { rau: 0.95, flach: true }), felsen, { farben: true }));
    // Möwen (V-Formen) am Himmel
    const moewen = [];
    for (let i = 0; i < 9; i++) moewen.push({ pos: [-14 + r() * 28, 7 + r() * 6, -10 - r() * 18], rot: [0, r() * 40 - 20, 0], s: 0.6 + r() * 0.4 });
    const mg = new THREE.BufferGeometry();
    mg.setAttribute('position', new THREE.Float32BufferAttribute([-0.6, 0.15, 0, 0, 0, 0.05, 0, 0.06, 0, 0, 0, 0.05, 0.6, 0.15, 0, 0, 0.06, 0], 3)); mg.computeVertexNormals();
    const mm = instanzen(ctx, mg, bau.material('#ffffff', { rau: 0.8, seite: 'beide' }), moewen, { schatten: false }); mm.userData.keine_verdeckung = true; add(mm);
    // Strandkiosk
    const k = new THREE.Group();
    k.add(bau.klotz(3.2, 2.6, 2.4, '#ffffff', [0, 0, 0], { map: bau.TEXTUREN.verkleidung('#7fd0e8', [2, 2]), rau: 0.8 }));
    k.add(bau.klotz(3.8, 0.2, 3.0, '#f7cf2d', [0, 2.6, 0], { rau: 0.6 }));
    const fen = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.9), leuchtMaterial(ctx, '#fff3d9', { tag: 0.45, nacht: 1.3, leucht: '#ffd9a0' })); fen.position.set(0, 1.55, 1.21); k.add(fen);
    k.add(bau.klotz(2.8, 0.08, 0.5, '#ffffff', [0, 1.0, 1.4], { rau: 0.5 }));
    const sf = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.6), new THREE.MeshStandardMaterial({ map: ctx.textTextur({ text: 'STRANDBAR', farbe: '#ffffff', hintergrund: '#e9489e', breite: 800, hoehe: 200, polster: 0.08, schrift: 'lilita', radius: 16 }), roughness: 0.6 }));
    sf.position.set(0, 3.05, 1.25); k.add(sf);
    ctx.textflaeche('kiosk_schild', sf, { breite: 800, hoehe: 200, hintergrund: '#e9489e', farbe: '#ffffff', schrift: 'lilita', leer_sichtbar: true });
    add(setze(k, -12.5, 0, 9.5, 180));
    // Wolken und Segelboote am Horizont
    for (let i = 0; i < 7; i++) add(wolke(ctx, -80 + i * 26 + r() * 8, 22 + r() * 10, -90 - r() * 40, 1.2 + r() * 0.8));
    for (const [x, z, f] of [[-30, -70, '#ffffff'], [25, -95, '#e0403a']]) {
      const b = new THREE.Group();
      b.add(bau.klotz(3, 0.6, 1, '#f4f4ee', [0, -0.3, 0]));
      const segel = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0, 0.3, 0, 0, 4, 0, 1.6, 0.3, 0], 3)), bau.material(f, { seite: 'beide' }));
      segel.geometry.computeVertexNormals(); b.add(segel);
      b.position.set(x, 0, z); keineVerdeckung(b); add(b);
    }
    return welt;
  },
});
