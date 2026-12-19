// Ort „suessigkeitenladen“: Süßigkeitenladen – Wandregale voller bunter Bonbongläser, Theke mit
// Kasse und Riesen-Lutschern, Kaugummiautomat, Lutscher-Ständer, gestreifte Tapete, Ladenschild
// (Textfläche), Schaufenster mit Sonne.
//
// Raum: x = −4…4, z = −3…3, Decke 3.0 m. Theke rechts (2.2, −0.6), Regale an Rück- und linker
// Wand, Schaufenster in der Rückwand rechts (x 1.4…3.4), Tür vorn links.

import { registriereOrt } from '../registry.js';
import { raum, fenster, punktlicht, deckenlampe, wiederhole, TX, instanzen, boxGeo, setze, spot, keineVerdeckung, gruppe } from '../bibliothek/teile.js';
import * as D from '../bibliothek/dinge.js';

const W = 8, T = 6, H = 3.0;

registriereOrt({
  name: 'suessigkeitenladen',
  aliase: ['candy_shop', 'bonbonladen', 'suesswarenladen'],
  beschreibung: 'Süßigkeitenladen mit Regalen voller Bonbongläser, Theke mit Riesenlutschern, Kaugummiautomat, gestreifter Tapete und Schaufenster.',
  art: 'innen',
  standard_licht: 'innen_gemuetlich',
  schatten_radius: 7,
  sonne_drehung: 180,
  kamera_grenzen: { min: [-3.85, 0.25, -2.85], max: [3.85, 2.85, 2.85] },
  vorschau: { ansicht: 'totale', spots: ['vor_theke', 'verkaeufer'] },
  parameter: {
    tapete: { typ: 'farben', standard: ['#ffd1e8', '#ffffff'], beschreibung: 'zwei Streifenfarben der Tapete' },
    thekenfarbe: { typ: 'farbe', standard: '#9fe8c8' },
  },
  spots: {
    vor_theke: spot([1.0, 0, 0.6], -60, 'stehen', 'vor der Theke (Kundin/Kunde)'),
    verkaeufer: spot([2.9, 0, -1.25], -90, 'stehen', 'hinter der Theke (Verkäufer, Blick zur Kundschaft)'),
    theke: spot([2.2, 1.0, -0.4], 0, 'ablage', 'auf der Theke'),
    regal_hinten: spot([-1.2, 0, -2.0], 180, 'stehen', 'vor dem großen Regal, staunt'),
    regal_links: spot([-3.0, 0, 0.2], -90, 'stehen', 'vor dem linken Regal'),
    automat: spot([-1.4, 0, 1.4], -30, 'stehen', 'am Kaugummiautomaten'),
    mitte: spot([-0.6, 0, 0.6], 0, 'stehen', 'mitten im Laden, Blick zur Kamera'),
    tuer: spot([-3.0, 0, 2.3], 45, 'stehen', 'gerade hereingekommen (vorn links)'),
    schaufenster: spot([2.4, 0, -2.2], 180, 'stehen', 'am Schaufenster'),
  },
  ansichten: {
    totale: { pos: [-3.2, 2.35, 2.7], blick: [0.8, 1.0, -1.6], fov: 64, beschreibung: 'aus der vorderen linken Ecke über den ganzen Laden' },
    theke: { pos: [-0.4, 1.5, 1.6], blick: [2.6, 1.1, -0.8], fov: 50, beschreibung: 'auf Theke und Verkäufer' },
    regal: { pos: [-1.2, 1.6, 0.8], blick: [-1.2, 1.4, -3.0], fov: 55, beschreibung: 'frontal auf das Bonbonregal' },
    automat: { pos: [-0.6, 1.2, 2.4], blick: [-1.7, 0.8, 1.1], fov: 45, beschreibung: 'auf den Kaugummiautomaten' },
  },
  textflaechen: {
    ladenschild: { beschreibung: 'Schild über dem Regal (2.6 × 0.6 m), ohne Text „SÜSSES PARADIES“' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const r = ctx.zufall;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    const R = { b: W, t: T };
    const wand = bau.material('#ffffff', { map: wiederhole(ctx, TX(ctx).streifen(o.tapete[0], o.tapete[1] || '#ffffff', 8, true), 1, 1), rau: 0.9 });
    const boden = bau.material('#ffffff', { map: wiederhole(ctx, bau.TEXTUREN.tapete('#f3f0ea', 'karo'), 1, 1), rau: 0.5 });
    add(raum(ctx, { b: W, t: T, h: H, wand, boden, texturMeter: 1.6, bodenMeter: 1.6, decke: '#fff6ea', oeffnungen: [{ wand: 'hinten', u0: 1.4, u1: 3.4, y0: 0.8, y1: 2.4 }] }));
    fenster(ctx, welt, { wand: 'hinten', u: 2.4, y: 1.6, b: 2.0, h: 1.6, raum: R, rahmen: '#e9489e', sprossen: false });
    // Regale mit Bonbongläsern (Instanzen: Glas, Deckel, Bonbons)
    const glaeser = [], deckel = [], bonbons = [];
    const farben = ['#e0403a', '#f7cf2d', '#46a83a', '#2f6fdb', '#f6a5c0', '#ff8a1f', '#8a4fd6', '#2ec4b6', '#ffffff'];
    const regal = (x0, z0, dreh, laenge) => {
      const g = new THREE.Group();
      g.add(bau.klotz(laenge, 2.3, 0.04, '#ffffff', [0, 0, -0.2], { rau: 0.6 }));
      for (const sx of [-1, 1]) g.add(bau.klotz(0.04, 2.3, 0.4, '#ffffff', [sx * laenge / 2, 0, 0], { rau: 0.6 }));
      g.add(bau.klotz(laenge, 2.2, 0.02, '#ffd1e8', [0, 0.05, -0.19], { rau: 0.7, schatten: false }));
      for (let f = 0; f < 5; f++) g.add(bau.klotz(laenge, 0.03, 0.42, '#e9489e', [0, 0.25 + f * 0.42, 0.02], { rau: 0.5, schatten: false }));
      g.position.set(x0, 0, z0); g.rotation.y = dreh; add(g);
      g.updateMatrixWorld(true);
      const M = g.matrixWorld;
      const n = Math.floor(laenge / 0.3);
      for (let f = 0; f < 5; f++) for (let i = 0; i < n; i++) {
        const lx = -laenge / 2 + 0.15 + i * 0.3, ly = 0.265 + f * 0.42, lz = 0.12;
        const p = new THREE.Vector3(lx, ly, lz).applyMatrix4(M);
        const fa = farben[Math.floor(r() * farben.length)];
        glaeser.push({ pos: [p.x, p.y + 0.12, p.z], s: [0.1, 0.24, 0.1] });
        deckel.push({ pos: [p.x, p.y + 0.255, p.z], s: [0.085, 0.03, 0.085], farbe: ['#e0403a', '#2f6fdb', '#f7cf2d'][(f + i) % 3] });
        for (let k = 0; k < 4; k++) bonbons.push({ pos: [p.x + (r() - 0.5) * 0.08, p.y + 0.035 + k * 0.045, p.z + (r() - 0.5) * 0.08], s: 0.028, farbe: k % 2 ? fa : farben[Math.floor(r() * farben.length)] });
      }
    };
    regal(-1.2, -T / 2 + 0.22, 0, 3.6);
    regal(-W / 2 + 0.22, 0.2, Math.PI / 2, 3.6);
    add(instanzen(ctx, new THREE.IcosahedronGeometry(1, 1), bau.material('#ffffff', { rau: 0.25, flach: true }), bonbons, { schatten: false, farben: true }));
    add(instanzen(ctx, new THREE.CylinderGeometry(1, 1, 1, 12, 1, true), new THREE.MeshStandardMaterial({ color: 0xe8f6ff, roughness: 0.05, transparent: true, opacity: 0.28, depthWrite: false }), glaeser, { schatten: false }));
    add(instanzen(ctx, new THREE.CylinderGeometry(1, 1, 1, 12), bau.material('#ffffff', { rau: 0.4 }), deckel, { schatten: false, farben: true }));
    // Ladenschild über dem Rückregal
    const sf = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.6), new THREE.MeshStandardMaterial({ map: ctx.textTextur({ text: 'SÜSSES PARADIES', farbe: '#ffffff', hintergrund: '#e9489e', breite: 1040, hoehe: 240, polster: 0.08, schrift: 'lilita', radius: 30 }), roughness: 0.6, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.08 }));
    sf.position.set(-1.2, 2.62, -T / 2 + 0.03); add(sf);
    ctx.textflaeche('ladenschild', sf, { breite: 1040, hoehe: 240, hintergrund: '#e9489e', farbe: '#ffffff', schrift: 'lilita', leer_sichtbar: true });
    // Theke mit Kasse, großem Glas, Lutscherständer
    const theke = new THREE.Group();
    theke.add(bau.klotz(1.2, 1.0, 2.4, o.thekenfarbe, [0, 0, 0], { rund: 0.04, rau: 0.5 }));
    theke.add(bau.klotz(1.3, 0.06, 2.5, '#ffffff', [0, 1.0, 0], { rau: 0.3 }));
    for (let i = 0; i < 6; i++) theke.add(bau.klotz(0.02, 0.9, 0.3, ['#f6a5c0', '#ffffff'][i % 2], [-0.61, 0.05, -1.0 + i * 0.4], { rau: 0.5, schatten: false }));
    add(setze(theke, 2.4, 0, -0.6));
    const kasse = gruppe(ctx, bau.klotz(0.36, 0.2, 0.3, '#e0403a', [0, 0, 0], { rund: 0.03, rau: 0.4 }), bau.klotz(0.3, 0.14, 0.04, '#2f3238', [0, 0.2, -0.1]));
    add(setze(kasse, 2.5, 1.06, -1.4, -90));
    const glas = D.bonbonglas(ctx, { radius: 0.18, hoehe: 0.4 }); add(setze(glas, 2.3, 1.06, 0.15));
    const staender = new THREE.Group();
    staender.add(bau.zylinder(0.03, 0.03, 0.7, '#ffffff', { pos: [0, 0.35, 0], segmente: 8 }));
    staender.add(bau.zylinder(0.18, 0.18, 0.04, '#ffffff', { pos: [0, 0.02, 0], segmente: 14 }));
    for (let i = 0; i < 5; i++) { const l = D.lutscher(ctx, { farbe: ['#e9489e', '#2f6fdb', '#46a83a', '#ff8a1f', '#8a4fd6'][i] }); l.scale.setScalar(0.7); l.position.set(Math.cos(i * 1.25) * 0.12, 0.45, Math.sin(i * 1.25) * 0.12); l.rotation.y = i * 1.25; keineVerdeckung(l); staender.add(l); }
    add(setze(staender, 2.1, 1.06, -0.4));
    // Kaugummiautomat
    const ka = new THREE.Group();
    ka.add(bau.zylinder(0.12, 0.18, 0.7, '#e0403a', { pos: [0, 0.35, 0], segmente: 14, rau: 0.4 }));
    ka.add(bau.klotz(0.34, 0.25, 0.3, '#e0403a', [0, 0.7, 0], { rund: 0.04, rau: 0.4 }));
    ka.add(bau.zylinder(0.04, 0.04, 0.04, '#c8ccd4', { pos: [0, 0.82, 0.16], rot: [Math.PI / 2, 0, 0], segmente: 12, metall: 0.35 }));
    const kugelGlas = new THREE.Mesh(new THREE.SphereGeometry(0.26, 24, 16), new THREE.MeshStandardMaterial({ color: 0xe8f6ff, roughness: 0.05, transparent: true, opacity: 0.25, depthWrite: false }));
    kugelGlas.position.y = 1.18; kugelGlas.userData.keine_verdeckung = true; ka.add(kugelGlas);
    const kau = [];
    for (let i = 0; i < 40; i++) { const a = r() * 6.28, u = r() * 2 - 1, d = Math.cbrt(r()) * 0.2; const s2 = Math.sqrt(1 - u * u); kau.push({ pos: [Math.cos(a) * s2 * d, 1.14 + u * d * 0.8, Math.sin(a) * s2 * d], s: 0.035, farbe: farben[i % farben.length] }); }
    ka.add(instanzen(ctx, new THREE.IcosahedronGeometry(1, 1), bau.material('#ffffff', { rau: 0.3, flach: true }), kau, { schatten: false, farben: true }));
    ka.add(bau.zylinder(0.08, 0.08, 0.06, '#e0403a', { pos: [0, 1.45, 0], segmente: 12 }));
    add(setze(ka, -1.8, 0, 1.2, 30));
    // Riesenlutscher als Deko, Teppich, Licht
    for (const [x, z, f] of [[-3.3, -2.4, '#2f6fdb'], [3.4, 2.3, '#46a83a']]) { const l = D.lutscher(ctx, { farbe: f }); l.scale.setScalar(3.2); setze(l, x, 0, z, 20); keineVerdeckung(l); add(l); }
    add(bau.ebene(2.4, 1.6, '#ffffff', { map: bau.TEXTUREN.teppich('#e9489e', '#ffd1e8'), rau: 1, rot: [-Math.PI / 2, 0, 0], pos: [-0.6, 0.006, 0.7] })).receiveShadow = true;
    deckenlampe(ctx, welt, -0.6, 0.2, H, { basis: 2.4, weite: 9 });
    punktlicht(ctx, welt, [2.4, H - 0.4, -0.6], { farbe: '#ffd9b0', basis: 1.2, weite: 6, abfall: 1 });
    return welt;
  },
});
