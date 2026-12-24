// Ort „raumschiff“: Brücke eines Raumschiffs – großes Panoramafenster mit Sternen, Planet und
// Mond, Steuerpulte mit leuchtenden Knöpfen, Kapitänssessel, Bildschirm (Textfläche),
// Leuchtstreifen am Boden, runde Tür rechts.
//
// Raum: x = −4…4, z = −3…3, Decke 3.2 m. Fenster in der Rückwand (x −3…3, y 0.9…2.8).
// Kapitänssessel bei (0, 0.6), blickt zum Fenster (−Z).

import { registriereOrt } from '../registry.js';
import { raum, punktlicht, leuchtMaterial, TX, instanzen, boxGeo, setze, spot, keineVerdeckung, gruppe } from '../bibliothek/teile.js';

const W = 8, T = 6, H = 3.2;

registriereOrt({
  name: 'raumschiff',
  aliase: ['weltraum', 'raumschiff_bruecke', 'spaceship', 'cockpit'],
  beschreibung: 'Raumschiff-Brücke mit Panoramafenster ins All (Sterne, Planet, Mond), leuchtenden Steuerpulten, Kapitänssessel und Bildschirm.',
  art: 'innen',
  standard_licht: 'innen_nacht',
  schatten_radius: 7,
  kamera_grenzen: { min: [-3.85, 0.25, -2.85], max: [3.85, 3.0, 2.85] },
  vorschau: { ansicht: 'totale', spots: ['kapitaen', 'pult_rechts'] },
  parameter: {
    akzent: { typ: 'farbe', standard: '#3ec1d3', beschreibung: 'Leuchtfarbe der Pulte und Streifen' },
    planet: { typ: 'farbe', standard: '#e9a35a', beschreibung: 'Farbe des Planeten vor dem Fenster' },
  },
  spots: {
    kapitaen: spot([0, 0, 0.75], 180, 'sitzen', 'im Kapitänssessel, Blick zum Fenster', 0.55),
    kapitaen_vorn: spot([0, 0, 0.75], 0, 'sitzen', 'im Kapitänssessel umgedreht, Blick zur Kamera', 0.55),
    pult_links: spot([-2.2, 0, -1.45], 180, 'stehen', 'am linken Steuerpult'),
    pult_rechts: spot([2.2, 0, -1.45], 180, 'stehen', 'am rechten Steuerpult'),
    fenster: spot([0.9, 0, -2.25], 180, 'stehen', 'direkt am Panoramafenster, schaut hinaus'),
    mitte: spot([-0.9, 0, 1.4], 0, 'stehen', 'mitten auf der Brücke, Blick zur Kamera'),
    tuer: spot([3.2, 0, 1.6], -90, 'stehen', 'an der runden Tür rechts'),
    bildschirm: spot([-3.9, 1.8, 0.4], 90, 'ablage', 'der Bildschirm an der linken Wand (Ziel für Blicke)'),
  },
  ansichten: {
    totale: { pos: [2.6, 2.3, 2.7], blick: [-0.6, 1.2, -2.0], fov: 62, beschreibung: 'von hinten rechts über die Brücke zum Fenster' },
    fenster: { pos: [0, 1.5, 1.6], blick: [0, 1.7, -3.5], fov: 60, beschreibung: 'über den Sessel hinweg ins All' },
    kapitaen: { pos: [0.5, 1.35, -1.7], blick: [0, 1.05, 0.8], fov: 48, beschreibung: 'vom Fenster aufs Gesicht im Kapitänssessel' },
    pult: { pos: [1.2, 1.7, -0.6], blick: [2.2, 1.0, -2.0], fov: 45, beschreibung: 'auf das rechte Steuerpult mit den Knöpfen' },
    bildschirm: { pos: [0.8, 1.7, 0.6], blick: [-4, 1.8, 0.4], fov: 52, beschreibung: 'auf den großen Bildschirm links' },
  },
  textflaechen: {
    bildschirm: { beschreibung: 'großer Bildschirm an der linken Wand (2.2 × 1.2 m), leuchtend' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    const wandTex = ctx.bau.canvasTextur('raumschiff|wand', 256, 256, (x, b, h) => { x.fillStyle = '#dfe4ea'; x.fillRect(0, 0, b, h); x.strokeStyle = '#aeb6c0'; x.lineWidth = 3; x.strokeRect(4, 4, b - 8, h - 8); x.fillStyle = '#c3cad3'; for (const [px, py] of [[16, 16], [b - 24, 16], [16, h - 24], [b - 24, h - 24]]) { x.beginPath(); x.arc(px + 4, py + 4, 5, 0, 7); x.fill(); } });
    const wt = wandTex.clone(); wt.wrapS = wt.wrapT = THREE.RepeatWrapping; wt.needsUpdate = true;
    const wand = bau.material('#ffffff', { map: wt, rau: 0.5, metall: 0.15 });
    const bodenTex = ctx.bau.canvasTextur('raumschiff|boden', 256, 256, (x, b, h) => { x.fillStyle = '#4a5260'; x.fillRect(0, 0, b, h); x.fillStyle = '#56606f'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) x.fillRect(i * 64 + 3, j * 64 + 3, 58, 58); });
    const bt = bodenTex.clone(); bt.wrapS = bt.wrapT = THREE.RepeatWrapping; bt.needsUpdate = true;
    add(raum(ctx, { b: W, t: T, h: H, wand, boden: bau.material('#ffffff', { map: bt, rau: 0.5 }), decke: '#c3cad3', sockel: '#2f3540', texturMeter: 1.2, bodenMeter: 2, oeffnungen: [{ wand: 'hinten', u0: -3, u1: 3, y0: 0.9, y1: 2.8 }] }));
    // Weltall vor dem Fenster: Sterne, Planet mit Ring, Mond
    const all = new THREE.Mesh(new THREE.PlaneGeometry(26, 14), new THREE.MeshBasicMaterial({ map: TX(ctx).sterne('#05081a'), fog: false }));
    all.position.set(0, 1.8, -T / 2 - 6); all.userData.keine_verdeckung = true; add(all);
    const planetTex = ctx.bau.canvasTextur(`raumschiff|planet|${o.planet}`, 256, 128, (x, b, h, r) => { x.fillStyle = o.planet; x.fillRect(0, 0, b, h); for (let i = 0; i < 9; i++) { x.fillStyle = `rgba(255,255,255,${0.08 + r() * 0.15})`; x.fillRect(0, r() * h, b, 4 + r() * 10); } });
    const planet = new THREE.Mesh(new THREE.SphereGeometry(2.2, 32, 20), new THREE.MeshStandardMaterial({ map: planetTex, emissive: new THREE.Color(o.planet), emissiveIntensity: 0.35, roughness: 0.8, fog: false }));
    planet.position.set(-2.4, 2.3, -T / 2 - 5); planet.rotation.z = 0.35; planet.userData.keine_verdeckung = true; add(planet);
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.8, 3.6, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color('#f3d9a4'), transparent: true, opacity: 0.6, side: THREE.DoubleSide, fog: false }));
    ring.position.copy(planet.position); ring.rotation.set(1.25, 0, 0.35); ring.userData.keine_verdeckung = true; add(ring);
    const mond = new THREE.Mesh(new THREE.SphereGeometry(0.45, 20, 14), new THREE.MeshStandardMaterial({ color: 0xd9dde3, emissive: new THREE.Color('#9aa3b3'), emissiveIntensity: 0.5, roughness: 1, fog: false }));
    mond.position.set(2.6, 1.6, -T / 2 - 4); mond.userData.keine_verdeckung = true; add(mond);
    const sonne = new THREE.PointLight('#ffd9a8', 0, 12, 1); sonne.position.set(-2, 2, -T / 2 - 2); add(sonne); ctx.lampe(sonne, 1.5);
    // Fensterrahmen mit Streben
    for (const x of [-3, -1, 1, 3]) add(bau.klotz(0.16, 1.9, 0.2, '#2f3540', [x, 0.9, -T / 2 + 0.05], { rau: 0.4, metall: 0.3 }));
    for (const y of [0.85, 2.8]) add(bau.klotz(6.3, 0.14, 0.22, '#2f3540', [0, y, -T / 2 + 0.05], { rau: 0.4, metall: 0.3 }));
    const glas = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.9), new THREE.MeshStandardMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.08, roughness: 0.05, depthWrite: false }));
    glas.position.set(0, 1.85, -T / 2 + 0.02); glas.userData.keine_verdeckung = true; add(glas);
    // Steuerpulte (schräge Platten mit Leuchtknöpfen)
    const pultLeucht = leuchtMaterial(ctx, o.akzent, { tag: 1.2, nacht: 1.6, leucht: o.akzent, rau: 0.3 });
    const knopfListe = [];
    const farben = ['#ff4d6d', '#ffd23f', '#7ad151', o.akzent, '#ffffff'];
    const pult = (x) => {
      const g = new THREE.Group();
      g.add(bau.klotz(1.9, 0.85, 0.7, '#5a6472', [0, 0, 0], { rund: 0.05, rau: 0.4, metall: 0.2 }));
      const pl = bau.kiste(1.8, 0.06, 0.65, '#2f3540', { pos: [0, 0.92, 0.02], rau: 0.3 }); pl.rotation.x = 0.35; g.add(pl);
      const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.3), pultLeucht); sc.position.set(-0.4, 0.97, 0.06); sc.rotation.x = -Math.PI / 2 + 0.35; g.add(sc);
      for (let i = 0; i < 12; i++) knopfListe.push({ pos: [x + 0.15 + (i % 4) * 0.18, 0.99 - Math.floor(i / 4) * 0.06 * 0.35 + 0.0, -1.95 + 0.02 + (Math.floor(i / 4) - 1) * 0.17], s: 0.035, farbe: farben[i % farben.length] });
      g.position.set(x, 0, -1.95);
      return g;
    };
    add(pult(-2.2)); add(pult(2.2));
    const kn = instanzen(ctx, new THREE.SphereGeometry(1, 10, 6), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.9, roughness: 0.3 }), knopfListe, { schatten: false, farben: true });
    kn.userData.keine_verdeckung = true; add(kn);
    // Kapitänssessel (dreht zum Fenster)
    const sessel = new THREE.Group();
    sessel.add(bau.zylinder(0.32, 0.4, 0.3, '#2f3540', { pos: [0, 0.15, 0], segmente: 16, metall: 0.3 }));
    sessel.add(bau.klotz(0.75, 0.14, 0.7, '#e0403a', [0, 0.42, 0], { rund: 0.05, rau: 0.6 }));
    sessel.add(bau.klotz(0.75, 0.9, 0.16, '#e0403a', [0, 0.5, 0.33], { rund: 0.06, rau: 0.6 }));
    for (const s of [-1, 1]) { sessel.add(bau.klotz(0.12, 0.08, 0.6, '#2f3540', [s * 0.42, 0.72, 0.02], { rau: 0.4 })); sessel.add(bau.kugel(0.04, s < 0 ? '#ffd23f' : '#ff4d6d', { leuchten: 1.4, pos: [s * 0.42, 0.8, -0.2], schatten: false })); }
    add(setze(sessel, 0, 0, 0.75));
    // Bildschirm links (Textfläche)
    add(bau.klotz(0.1, 1.4, 2.4, '#2f3540', [-W / 2 + 0.05, 1.1, 0.4], { rau: 0.4 }));
    const bsTex = ctx.textTextur({ text: 'KURS: MOND', farbe: '#ffffff', hintergrund: '#13304f', breite: 880, hoehe: 480, polster: 0.1, schrift: 'lilita' });
    const bs = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.2), new THREE.MeshStandardMaterial({ map: bsTex, emissive: new THREE.Color('#ffffff'), emissiveMap: bsTex, emissiveIntensity: 0.8, roughness: 0.3 }));
    bs.position.set(-W / 2 + 0.11, 1.8, 0.4); bs.rotation.y = Math.PI / 2; add(bs);
    ctx.textflaeche('bildschirm', bs, { breite: 880, hoehe: 480, hintergrund: '#13304f', farbe: '#ffffff', schrift: 'lilita', leuchten: 0.85, leer_sichtbar: true });
    // runde Tür rechts
    const tuer = new THREE.Group();
    const tr = bau.torus(0.95, 0.12, '#2f3540', { rau: 0.4, metall: 0.3 }); tuer.add(tr);
    const tf = new THREE.Mesh(new THREE.CircleGeometry(0.92, 40), bau.material('#8c96a3', { rau: 0.4, metall: 0.3 })); tf.position.z = -0.02; tuer.add(tf);
    tuer.add(bau.kiste(0.08, 1.7, 0.03, '#5a6472', { pos: [0, 0, 0.01], schatten: false }));
    tuer.position.set(W / 2 - 0.05, 1.15, 1.6); tuer.rotation.y = -Math.PI / 2; add(tuer);
    // Leuchtstreifen am Boden und an der Decke
    for (const s of [-1, 1]) { const st = bau.kiste(0.08, 0.02, T - 0.4, '#ffffff', { material: pultLeucht, pos: [s * (W / 2 - 0.4), 0.012, 0], schatten: false }); st.userData.keine_verdeckung = true; add(st); }
    for (const z of [-1.2, 1.2]) { const st = bau.kiste(W - 1, 0.03, 0.12, '#ffffff', { material: leuchtMaterial(ctx, '#f0f8ff', { tag: 1.0, nacht: 1.4 }), pos: [0, H - 0.02, z], schatten: false }); st.userData.keine_verdeckung = true; add(st); }
    punktlicht(ctx, welt, [0, H - 0.4, 0.2], { farbe: '#cfe6ff', basis: 2.0, weite: 9, abfall: 1 });
    return welt;
  },
});
