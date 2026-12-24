// Ort „wohnzimmer“: gemütliches Wohnzimmer – Sofa an der Rückwand, Couchtisch, Teppich,
// Sessel, Stehlampe, Fenster mit Vorhängen (Sonne fällt herein), Fernseher an der rechten Wand,
// Bücherregal, Pflanze, Bild an der Wand, Tür rechts vorn.
//
// Raum: x = −3.5…3.5, z = −3…3, Decke 2.9 m. Rückwand bei z = −3 (Fenster links), rechte Wand
// x = 3.5 (Fernseher, Tür), linke Wand x = −3.5 (Regal). Wände/Decke sind nur von innen sichtbar
// (Puppenhaus-Prinzip): Kameras außerhalb sehen hinein. Die Kamera wird in den Raum geholt
// (kamera_grenzen) und der Bildwinkel ausgeglichen.

import { registriereOrt } from '../registry.js';
import { hellig } from '../farben.js';

registriereOrt({
  name: 'wohnzimmer',
  aliase: ['living_room', 'stube'],
  beschreibung: 'Gemütliches Wohnzimmer: Sofa, Couchtisch, Sessel, Stehlampe, Fenster mit Sonne, Fernseher, Regal, Tür.',
  art: 'innen',
  standard_licht: 'innen_gemuetlich',
  schatten_radius: 6,
  sonne_drehung: 180,
  kamera_grenzen: { min: [-3.35, 0.25, -2.85], max: [3.35, 2.75, 2.85] },
  parameter: {
    wandfarbe: { typ: 'farbe', standard: '#e9d9b8' },
    tapete: { typ: 'wahl', werte: ['streifen', 'punkte', 'karo', 'keins'], standard: 'streifen' },
    sofafarbe: { typ: 'farbe', standard: '#3f6fb5' },
    teppichfarbe: { typ: 'farbe', standard: '#c0504d' },
    bodenfarbe: { typ: 'farbe', standard: '#b9834f' },
  },
  spots: {
    sofa_links: { pos: [-0.5, 0, -2.2], richtung: 0, art: 'sitzen', hoehe: 0.46, beschreibung: 'Sofa, linker Platz' },
    sofa_mitte: { pos: [0.4, 0, -2.2], richtung: 0, art: 'sitzen', hoehe: 0.46, beschreibung: 'Sofa, Mitte' },
    sofa_rechts: { pos: [1.3, 0, -2.2], richtung: 0, art: 'sitzen', hoehe: 0.46, beschreibung: 'Sofa, rechter Platz' },
    sofa_liegen: { pos: [0.4, 0, -2.25], richtung: 90, art: 'liegen', hoehe: 0.46, beschreibung: 'auf dem Sofa liegen (Kopf links)' },
    sessel: { pos: [-2.35, 0, -0.55], richtung: 60, art: 'sitzen', hoehe: 0.44, beschreibung: 'Sessel links, schräg zum Sofa' },
    mitte: { pos: [0.3, 0, 0.7], richtung: 0, art: 'stehen', beschreibung: 'Raummitte vor dem Couchtisch, Blick zur Kamera' },
    vor_sofa: { pos: [0.4, 0, -1.35], richtung: 0, art: 'stehen', beschreibung: 'direkt vor dem Sofa stehen' },
    teppich: { pos: [0.4, 0, -0.2], richtung: 0, art: 'sitzen', hoehe: 0.0, beschreibung: 'auf dem Teppich (Boden) sitzen' },
    tuer: { pos: [2.75, 0, 1.9], richtung: -90, art: 'stehen', beschreibung: 'gerade zur Tür hereingekommen (rechts vorn)' },
    fenster: { pos: [-1.65, 0, -2.25], richtung: 180, art: 'stehen', beschreibung: 'am Fenster, schaut hinaus' },
    vor_fernseher: { pos: [2.1, 0, -0.6], richtung: 90, art: 'stehen', beschreibung: 'vor dem Fernseher, schaut hin' },
    regal: { pos: [-2.6, 0, 1.4], richtung: -90, art: 'stehen', beschreibung: 'am Bücherregal (linke Wand)' },
    tisch: { pos: [0.4, 0.43, -0.95], richtung: 0, art: 'ablage', beschreibung: 'auf dem Couchtisch (für Requisiten)' },
    fernseher: { pos: [3.32, 1.35, -0.6], richtung: -90, art: 'ablage', beschreibung: 'der Fernseher selbst (Ziel für Blicke/Zeigen)' },
  },
  ansichten: {
    totale: { pos: [-2.9, 2.35, 2.6], blick: [0.8, 0.85, -1.6], fov: 60, beschreibung: 'aus der vorderen linken Ecke über den ganzen Raum' },
    sofa: { pos: [0.4, 1.15, 1.5], blick: [0.4, 1.0, -2.2], fov: 52, beschreibung: 'frontal aufs Sofa' },
    fernseher: { pos: [-0.4, 1.45, -1.7], blick: [3.4, 1.25, -0.6], fov: 45, beschreibung: 'vom Sofa auf den Fernseher' },
    tuer: { pos: [-1.6, 1.6, -1.2], blick: [3.4, 1.2, 1.9], fov: 52, beschreibung: 'auf die Tür' },
    fenster: { pos: [0.8, 1.5, 0.2], blick: [-1.65, 1.4, -3], fov: 50, beschreibung: 'Richtung Fenster (Gegenlicht)' },
    von_oben: { pos: [0.3, 2.75, 1.2], blick: [0.3, 0, -1.2], fov: 70, beschreibung: 'von der Decke herab' },
  },
  textflaechen: {
    fernseher: { beschreibung: 'Bildschirm des Fernsehers (1.2 × 0.68 m), z. B. „EILMELDUNG“' },
    bild: { beschreibung: 'Bilderrahmen an der Rückwand (0.8 × 0.6 m)' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const T = bau.TEXTUREN;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    const W = 7, D = 6, H = 2.9;

    // Boden, Decke, Wände (Wände/Decke nur von innen sichtbar)
    const boden = add(bau.ebene(W, D, '#ffffff', { map: T.holz(o.bodenfarbe, [2.2, 2]), rau: 0.7, rot: [-Math.PI / 2, 0, 0] })); boden.receiveShadow = true;
    add(bau.ebene(W, D, '#f7f2e8', { rau: 0.95, rot: [Math.PI / 2, 0, 0], pos: [0, H, 0] }));
    const wm = o.tapete === 'keins' ? bau.material(o.wandfarbe, { rau: 0.92 }) : bau.material('#ffffff', { map: T.tapete(o.wandfarbe, o.tapete, [3, 1.3]), rau: 0.92 });
    const wand = (b, h, pos, rotY) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(b, h), wm); m.position.set(...pos); m.rotation.y = rotY; m.receiveShadow = true; m.castShadow = false; add(m); return m; };
    // Rückwand mit Fensteröffnung (x −2.6…−0.7, y 0.9…2.3)
    const fx0 = -2.6, fx1 = -0.7, fy0 = 0.9, fy1 = 2.3;
    wand(fx0 + W / 2, H, [(-W / 2 + fx0) / 2, H / 2, -D / 2], 0);
    wand(W / 2 - fx1, H, [(fx1 + W / 2) / 2, H / 2, -D / 2], 0);
    wand(fx1 - fx0, fy0, [(fx0 + fx1) / 2, fy0 / 2, -D / 2], 0);
    wand(fx1 - fx0, H - fy1, [(fx0 + fx1) / 2, (fy1 + H) / 2, -D / 2], 0);
    wand(D, H, [-W / 2, H / 2, 0], Math.PI / 2);
    wand(D, H, [W / 2, H / 2, 0], -Math.PI / 2);
    wand(W, H, [0, H / 2, D / 2], Math.PI);
    // Außenhaut: wirft nur Schatten (unsichtbar), damit Sonnenlicht nur durchs Fenster fällt
    const schattenMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
    const huelle = [
      [fx0 + W / 2 + 0.3, H + 0.4, 0.1, [(-W / 2 - 0.3 + fx0) / 2, H / 2, -D / 2 - 0.12]],
      [W / 2 + 0.3 - fx1, H + 0.4, 0.1, [(fx1 + W / 2 + 0.3) / 2, H / 2, -D / 2 - 0.12]],
      [fx1 - fx0, fy0, 0.1, [(fx0 + fx1) / 2, fy0 / 2, -D / 2 - 0.12]],
      [fx1 - fx0, H + 0.2 - fy1, 0.1, [(fx0 + fx1) / 2, (fy1 + H + 0.2) / 2, -D / 2 - 0.12]],
      [0.1, H + 0.4, D + 0.4, [-W / 2 - 0.12, H / 2, 0]],
      [0.1, H + 0.4, D + 0.4, [W / 2 + 0.12, H / 2, 0]],
      [W + 0.4, 0.1, D + 0.4, [0, H + 0.12, 0]],
      [W + 0.4, H + 0.4, 0.1, [0, H / 2, D / 2 + 0.12]],
    ];
    for (const [b, h, t, p] of huelle) { const m = new THREE.Mesh(new THREE.BoxGeometry(b, h, t), schattenMat); m.position.set(...p); m.castShadow = true; m.receiveShadow = false; add(m); }
    // Sockelleisten
    for (const [b, p, r] of [[W, [0, 0.05, -D / 2 + 0.02], 0], [D, [-W / 2 + 0.02, 0.05, 0], Math.PI / 2], [D, [W / 2 - 0.02, 0.05, 0], Math.PI / 2], [W, [0, 0.05, D / 2 - 0.02], 0]]) {
      const l = bau.kiste(b, 0.1, 0.03, '#f7f2e8', { pos: p, rau: 0.6 }); l.rotation.y = r; add(l);
    }
    // Fenster: Himmel dahinter, Rahmen, Vorhänge
    const himmel = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), new THREE.MeshBasicMaterial({ color: 0xfff4d8, fog: false }));
    himmel.position.set((fx0 + fx1) / 2, 1.6, -D / 2 - 1.2); add(himmel);
    ctx.fenster(himmel.material, 1.15);
    const rahmen = '#f7f5ef';
    add(bau.kiste(fx1 - fx0 + 0.16, 0.1, 0.16, rahmen, { pos: [(fx0 + fx1) / 2, fy1 + 0.05, -D / 2], rau: 0.6 }));
    add(bau.kiste(fx1 - fx0 + 0.3, 0.08, 0.3, rahmen, { pos: [(fx0 + fx1) / 2, fy0 - 0.04, -D / 2 + 0.08], rau: 0.6 }));
    for (const x of [fx0, (fx0 + fx1) / 2, fx1]) add(bau.kiste(0.08, fy1 - fy0, 0.12, rahmen, { pos: [x, (fy0 + fy1) / 2, -D / 2], rau: 0.6 }));
    add(bau.kiste(fx1 - fx0, 0.06, 0.1, rahmen, { pos: [(fx0 + fx1) / 2, (fy0 + fy1) / 2 + 0.15, -D / 2], rau: 0.6 }));
    for (const s of [-1, 1]) {
      const v = bau.kiste(0.45, 2.35, 0.08, '#d9534f', { rund: 0.03, rau: 0.95, pos: [(s < 0 ? fx0 : fx1) + s * 0.2, 1.42, -D / 2 + 0.12] });
      add(v);
    }
    add(bau.zylinder(0.025, 0.025, fx1 - fx0 + 1.2, '#8a5a33', { pos: [(fx0 + fx1) / 2, 2.62, -D / 2 + 0.12], rot: [0, 0, Math.PI / 2], segmente: 8 }));

    // Teppich
    const tep = add(bau.ebene(3.6, 2.5, '#ffffff', { map: T.teppich(o.teppichfarbe, '#f3d9a4'), rau: 1, rot: [-Math.PI / 2, 0, 0], pos: [0.4, 0.008, -0.9] })); tep.receiveShadow = true;
    // Sofa
    const sofa = new THREE.Group();
    const sf = o.sofafarbe, sd = hellig(sf, -0.15);
    sofa.add(bau.klotz(2.9, 0.42, 0.95, sd, [0, 0.08, 0], { rund: 0.08, rau: 0.95 }));
    for (const x of [-0.9, 0, 0.9]) sofa.add(bau.klotz(0.88, 0.16, 0.85, sf, [x, 0.42, 0.04], { rund: 0.07, rau: 0.95 }));
    sofa.add(bau.klotz(2.9, 0.7, 0.28, sd, [0, 0.4, -0.38], { rund: 0.1, rau: 0.95 }));
    for (const x of [-0.95, 0, 0.95]) sofa.add(bau.klotz(0.86, 0.5, 0.2, sf, [x, 0.58, -0.22], { rund: 0.08, rau: 0.95 }));
    for (const s of [-1, 1]) sofa.add(bau.klotz(0.26, 0.62, 0.95, sd, [s * 1.45, 0.08, 0], { rund: 0.09, rau: 0.95 }));
    for (const [x, z] of [[-1.35, 0.38], [1.35, 0.38], [-1.35, -0.4], [1.35, -0.4]]) sofa.add(bau.klotz(0.08, 0.08, 0.08, '#4a3020', [x, 0, z]));
    const kissen = bau.kiste(0.42, 0.36, 0.14, '#f2c14e', { rund: 0.06, rau: 1 }); kissen.position.set(-1.08, 0.76, -0.12); kissen.rotation.set(-0.25, 0.3, 0.12); sofa.add(kissen);
    sofa.position.set(0.4, 0, -2.42); add(sofa);
    // Couchtisch
    const tisch = new THREE.Group();
    tisch.add(bau.klotz(1.5, 0.06, 0.8, '#8a5a33', [0, 0.36, 0], { rund: 0.02, map: T.holz('#9a6a3f'), rau: 0.6 }));
    for (const [x, z] of [[-0.68, 0.33], [0.68, 0.33], [-0.68, -0.33], [0.68, -0.33]]) tisch.add(bau.klotz(0.07, 0.36, 0.07, '#6b4426', [x, 0, z]));
    tisch.position.set(0.4, 0, -0.95); add(tisch);
    const tasse = bau.zylinder(0.045, 0.04, 0.1, '#f7f7f2', { segmente: 14 }); tasse.position.set(0.85, 0.47, -0.85); add(tasse);
    // Sessel
    const sessel = new THREE.Group();
    sessel.add(bau.klotz(1.0, 0.44, 0.9, '#8f4f8f', [0, 0.06, 0], { rund: 0.08, rau: 0.95 }));
    sessel.add(bau.klotz(1.0, 0.65, 0.24, '#7a417a', [0, 0.4, -0.36], { rund: 0.09, rau: 0.95 }));
    for (const s of [-1, 1]) sessel.add(bau.klotz(0.22, 0.55, 0.9, '#7a417a', [s * 0.5, 0.06, 0], { rund: 0.08, rau: 0.95 }));
    sessel.position.set(-2.45, 0, -0.62); sessel.rotation.y = (60 * Math.PI) / 180; add(sessel);
    // Stehlampe (warmes Licht)
    const lampe = new THREE.Group();
    lampe.add(bau.zylinder(0.18, 0.2, 0.04, '#2f3238', { segmente: 18, pos: [0, 0.02, 0] }));
    lampe.add(bau.zylinder(0.02, 0.02, 1.55, '#2f3238', { segmente: 8, pos: [0, 0.8, 0] }));
    const schirmMat = new THREE.MeshStandardMaterial({ color: 0xfff0d0, emissive: new THREE.Color('#ffcf8a'), emissiveIntensity: 0.6, roughness: 0.9, side: THREE.DoubleSide });
    ctx.leuchtend(schirmMat, { tag: 0.25, nacht: 1.6 });
    const schirm = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 0.35, 20, 1, true), schirmMat); schirm.position.y = 1.65; lampe.add(schirm);
    const ll = new THREE.PointLight('#ffc27a', 0, 7, 1); ll.position.y = 1.6; lampe.add(ll); ctx.lampe(ll, 2.6);
    lampe.position.set(2.25, 0, -2.5); add(lampe);
    // Deckenlampe
    const dl = new THREE.Group();
    dl.add(bau.zylinder(0.01, 0.01, 0.5, '#2f3238', { pos: [0, -0.25, 0], segmente: 6 }));
    const dmat = new THREE.MeshStandardMaterial({ color: 0xfff3d6, emissive: new THREE.Color('#ffd9a0'), emissiveIntensity: 0.4, roughness: 0.6, side: THREE.DoubleSide });
    ctx.leuchtend(dmat, { tag: 0.2, nacht: 1.4 });
    const dk = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), dmat); dk.position.y = -0.5; dk.rotation.x = Math.PI; dk.scale.y = 0.7; dl.add(dk);
    // Deckenlicht weich (lineare Abnahme), sonst glühen Köpfe direkt darunter aus
    const dlicht = new THREE.PointLight('#ffd49a', 0, 8, 1); dlicht.position.y = -0.55; dl.add(dlicht); ctx.lampe(dlicht, 2.4);
    dl.position.set(0.4, H, -0.6); add(dl);
    // Fernseher an der rechten Wand + Lowboard
    const tv = new THREE.Group();
    tv.add(bau.klotz(1.9, 0.5, 0.45, '#efe7da', [0, 0, 0], { rund: 0.03, rau: 0.6 }));
    tv.add(bau.klotz(1.32, 0.8, 0.07, '#1d1d22', [0, 0.95, -0.1], { rund: 0.02, rau: 0.3 }));
    const schirmTv = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.68), new THREE.MeshStandardMaterial({ color: 0x0b0d12, roughness: 0.2, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0 }));
    schirmTv.position.set(0, 1.35, -0.06); tv.add(schirmTv);
    ctx.textflaeche('fernseher', schirmTv, { breite: 960, hoehe: 544, hintergrund: '#1f6fd1', farbe: '#ffffff', schrift: 'lilita', leuchten: 0.85, leer_sichtbar: true });
    tv.position.set(3.25, 0, -0.6); tv.rotation.y = -Math.PI / 2; add(tv);
    // Bilderrahmen (Textfläche)
    const rahmenB = bau.kiste(0.92, 0.72, 0.05, '#8a5a33', { pos: [1.6, 1.75, -D / 2 + 0.03], rau: 0.6 }); add(rahmenB);
    const bildF = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.6), new THREE.MeshStandardMaterial({ map: bildTextur(ctx), roughness: 0.8 }));
    bildF.position.set(1.6, 1.75, -D / 2 + 0.06); add(bildF);
    ctx.textflaeche('bild', bildF, { breite: 800, hoehe: 600, hintergrund: '#fff6e0', farbe: '#5b3a29', schrift: 'hand', leer_sichtbar: true, ersetzt_karte: true });
    // Bücherregal links
    const regal = new THREE.Group();
    regal.add(bau.klotz(0.4, 2.0, 1.4, '#8a5a33', [0, 0, 0], { rau: 0.8 }));
    const buchFarben = ['#e0403a', '#2f6fdb', '#f7cf2d', '#46a83a', '#8a4fd6', '#ff8a1f', '#2ec4b6'];
    const r = ctx.zufall;
    for (let f = 0; f < 4; f++) {
      regal.add(bau.klotz(0.36, 0.04, 1.32, '#6b4426', [0.03, 0.12 + f * 0.48, 0]));
      let z = -0.6;
      while (z < 0.55) { const bb = 0.06 + r() * 0.06, bh = 0.26 + r() * 0.12; regal.add(bau.klotz(0.26, bh, bb, buchFarben[Math.floor(r() * buchFarben.length)], [0.05, 0.16 + f * 0.48, z + bb / 2], { rau: 0.7 })); z += bb + 0.01; }
    }
    regal.position.set(-W / 2 + 0.22, 0, 1.4); add(regal);
    // Pflanze
    const pfl = new THREE.Group();
    pfl.add(bau.zylinder(0.22, 0.17, 0.42, '#c96a3b', { segmente: 16, pos: [0, 0.21, 0] }));
    for (let i = 0; i < 6; i++) { const b = bau.kugel(0.24, ['#3f9b2f', '#4cae36'][i % 2], { detail: 1 }); b.scale.set(0.7, 1.4, 0.7); b.position.set(Math.cos(i) * 0.16, 0.75 + (i % 3) * 0.12, Math.sin(i) * 0.16); b.rotation.z = Math.cos(i * 2) * 0.4; pfl.add(b); }
    pfl.position.set(-3.0, 0, -2.6); add(pfl);
    // Tür rechts vorn
    add(bau.kiste(0.08, 2.25, 1.05, '#f7f5ef', { pos: [W / 2 - 0.03, 1.12, 1.9], rau: 0.6 }));
    add(bau.kiste(0.06, 2.12, 0.92, '#b9834f', { pos: [W / 2 - 0.06, 1.07, 1.9], map: T.holz('#b9834f'), rau: 0.6 }));
    const knauf = bau.kugel(0.04, '#e9b52b', { detail: 1, metall: 0.6, rau: 0.3 }); knauf.position.set(W / 2 - 0.12, 1.05, 1.55); add(knauf);
    return welt;
  },
});

function bildTextur(ctx) {
  return ctx.bau.canvasTextur('wohnzimmer|bild', 512, 384, (x, b, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#8fd0ff'); g.addColorStop(1, '#fff3c4');
    x.fillStyle = g; x.fillRect(0, 0, b, h);
    x.fillStyle = '#ffd23f'; x.beginPath(); x.arc(390, 90, 46, 0, 7); x.fill();
    x.fillStyle = '#5fae3e'; x.beginPath(); x.moveTo(0, h); x.quadraticCurveTo(140, 180, 300, h); x.fill();
    x.fillStyle = '#46a83a'; x.beginPath(); x.moveTo(180, h); x.quadraticCurveTo(360, 160, b, h); x.fill();
  });
}
