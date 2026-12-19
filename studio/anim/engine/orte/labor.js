// Ort „labor“: Erfinderwerkstatt – Werkbank mit Werkzeug und Zahnrädern, Regal voller leuchtender
// Gläser, große Maschine mit Kessel, Rohren, Anzeigen, Leuchtröhren und Hebel, Tafel mit
// Formeln (Textfläche), Teslaspule mit Leuchtkugel, Hocker, Fenster, Backsteinwände.
//
// Raum: x = −4…4, z = −3…3, Decke 3.0 m. Maschine hinten rechts (2.2, −2.1), Werkbank hinten
// links (−1.8, −2.45), Tafel an der linken Wand, Fenster in der Rückwand (x −0.5…0.7).

import { registriereOrt } from '../registry.js';
import { raum, fenster, tuer, punktlicht, leuchtMaterial, wiederhole, TX, instanzen, boxGeo, setze, spot, keineVerdeckung, gruppe } from '../bibliothek/teile.js';
import * as M from '../bibliothek/moebel.js';
import * as D from '../bibliothek/dinge.js';

const W = 8, T = 6, H = 3.0;

registriereOrt({
  name: 'labor',
  aliase: ['erfinderwerkstatt', 'werkstatt', 'lab'],
  beschreibung: 'Erfinderwerkstatt: Werkbank mit Werkzeug, Regal mit leuchtenden Gläsern, große Maschine mit Hebel und Leuchtröhren, Tafel mit Formeln, Teslaspule.',
  art: 'innen',
  standard_licht: 'innen_gemuetlich',
  schatten_radius: 7,
  sonne_drehung: 180,
  kamera_grenzen: { min: [-3.85, 0.25, -2.85], max: [3.85, 2.85, 2.85] },
  vorschau: { ansicht: 'totale', spots: ['maschine', 'werkbank'] },
  parameter: {
    leuchtfarbe: { typ: 'farbe', standard: '#7ad151', beschreibung: 'Farbe der Leuchtröhren und Gläser' },
  },
  spots: {
    werkbank: spot([-1.8, 0, -1.55], 180, 'stehen', 'an der Werkbank, arbeitet'),
    werkbank_ablage: spot([-1.5, 0.9, -2.45], 0, 'ablage', 'auf der Werkbank'),
    maschine: spot([1.0, 0, -1.0], -150, 'stehen', 'vor der großen Maschine'),
    hebel: spot([3.0, 0, -0.9], 180, 'stehen', 'am großen Hebel der Maschine'),
    tafel: spot([-3.0, 0, 0.6], -90, 'stehen', 'an der Tafel, erklärt'),
    hocker: spot([-0.6, 0, -1.3], 180, 'sitzen', 'auf dem Hocker vor der Werkbank', 0.62),
    mitte: spot([0.2, 0, 0.9], 0, 'stehen', 'Raummitte, Blick zur Kamera'),
    tesla: spot([2.9, 0, 1.6], -120, 'stehen', 'neben der Teslaspule'),
    tuer: spot([3.3, 0, 2.2], -90, 'stehen', 'gerade hereingekommen (rechts vorn)'),
    fenster: spot([0.1, 0, -2.3], 180, 'stehen', 'am Fenster'),
  },
  ansichten: {
    totale: { pos: [-3.1, 2.4, 2.7], blick: [0.9, 1.0, -1.7], fov: 64, beschreibung: 'aus der vorderen linken Ecke über die Werkstatt' },
    maschine: { pos: [-0.2, 1.6, 0.8], blick: [2.3, 1.4, -2.2], fov: 55, beschreibung: 'auf die große Maschine' },
    werkbank: { pos: [-1.6, 1.6, -0.2], blick: [-1.8, 0.9, -2.8], fov: 52, beschreibung: 'auf die Werkbank' },
    tafel: { pos: [0.4, 1.6, 0.4], blick: [-4, 1.6, 0.4], fov: 52, beschreibung: 'auf die Formeltafel' },
    tesla: { pos: [0.8, 1.5, 2.2], blick: [3.0, 1.6, 1.4], fov: 50, beschreibung: 'auf die Teslaspule' },
  },
  textflaechen: {
    tafel: { beschreibung: 'Tafel an der linken Wand (2.4 × 1.2 m) – Formeln, Pläne, „E = Eis²“' },
    schild: { beschreibung: 'Warnschild an der Maschine (0.6 × 0.4 m), ohne Text „VORSICHT!“' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const Tx = bau.TEXTUREN;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    const R = { b: W, t: T };
    const wand = bau.material('#ffffff', { map: wiederhole(ctx, Tx.ziegel('#b06a4f'), 1, 1), rau: 0.95 });
    const boden = bau.material('#ffffff', { map: wiederhole(ctx, Tx.holz('#8a6a4a'), 1, 1), rau: 0.8 });
    add(raum(ctx, { b: W, t: T, h: H, wand, boden, texturMeter: 2.0, bodenMeter: 2.6, decke: '#5a4a3c', oeffnungen: [{ wand: 'hinten', u0: -0.5, u1: 0.7, y0: 1.2, y1: 2.4 }] }));
    fenster(ctx, welt, { wand: 'hinten', u: 0.1, y: 1.8, b: 1.2, h: 1.2, raum: R, rahmen: '#5b3a29' });
    // Werkbank mit Werkzeug, Zahnrädern, Schraubstock
    const bank = new THREE.Group();
    bank.add(bau.klotz(2.4, 0.08, 0.8, '#a0683c', [0, 0.82, 0], { map: Tx.holz('#a0683c'), rau: 0.7 }));
    for (const [x, z] of [[-1.1, -0.32], [1.1, -0.32], [-1.1, 0.32], [1.1, 0.32]]) bank.add(bau.klotz(0.1, 0.82, 0.1, '#6b4426', [x, 0, z], { rau: 0.8 }));
    bank.add(bau.klotz(2.3, 0.05, 0.7, '#6b4426', [0, 0.25, 0], { rau: 0.8 }));
    bank.add(bau.klotz(2.4, 1.1, 0.05, '#8a5a33', [0, 0.9, -0.42], { rau: 0.8 }));
    for (let i = 0; i < 6; i++) { const wz = bau.kiste(0.04, 0.3 + (i % 3) * 0.06, 0.02, ['#c8ccd4', '#e0403a', '#2f6fdb', '#f7cf2d'][i % 4], { pos: [-0.9 + i * 0.32, 1.45, -0.38], metall: 0.3 }); bank.add(wz); }
    const zahn = (rr, f) => { const z = new THREE.Group(); z.add(bau.zylinder(rr, rr, 0.04, f, { segmente: 18, metall: 0.35, rau: 0.4 })); for (let k = 0; k < 10; k++) { const zz = bau.kiste(0.05, 0.04, 0.05, f, { pos: [Math.cos(k * 0.628) * (rr + 0.02), 0, Math.sin(k * 0.628) * (rr + 0.02)], metall: 0.35 }); z.add(zz); } return z; };
    const z1 = zahn(0.14, '#c8a24a'); z1.position.set(0.5, 0.88, 0.1); bank.add(z1);
    const z2 = zahn(0.09, '#8c939b'); z2.position.set(0.72, 0.88, -0.05); bank.add(z2);
    bank.add(bau.klotz(0.2, 0.18, 0.14, '#2f6fdb', [-0.8, 0.86, 0.15], { rau: 0.4 }));
    add(setze(bank, -1.8, 0, -2.45));
    const lampe = gruppe(ctx, bau.zylinder(0.012, 0.012, 0.5, '#2f3238', { pos: [0, 0.25, 0], segmente: 6 }));
    const lm = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.16, 14, 1, true), leuchtMaterial(ctx, '#ffd23f', { tag: 0.6, nacht: 1.4, leucht: '#ffe7a8', seite: 'beide' })); lm.position.set(0, 0.52, 0.06); lm.rotation.x = 0.6; lampe.add(lm);
    add(setze(lampe, -0.9, 0.86, -2.6));
    // Hocker
    const hocker = gruppe(ctx, bau.zylinder(0.2, 0.2, 0.06, '#e0403a', { pos: [0, 0.6, 0], segmente: 16 }), bau.zylinder(0.03, 0.03, 0.58, '#2f3238', { pos: [0, 0.29, 0], segmente: 8 }), bau.zylinder(0.18, 0.2, 0.03, '#2f3238', { pos: [0, 0.015, 0], segmente: 14 }));
    add(setze(hocker, -0.6, 0, -1.4));
    // Regal mit leuchtenden Gläsern
    const regal = new THREE.Group();
    regal.add(bau.klotz(1.2, 2.2, 0.36, '#6b4426', [0, 0, 0], { rau: 0.8 }));
    const glaeser = [];
    for (let f = 0; f < 4; f++) { regal.add(bau.klotz(1.14, 0.03, 0.32, '#8a5a33', [0, 0.2 + f * 0.5, 0.03])); for (let i = 0; i < 4; i++) glaeser.push({ pos: [-0.42 + i * 0.28, 0.33 + f * 0.5, 0.06], s: [0.09, 0.22, 0.09], farbe: [o.leuchtfarbe, '#ff4d6d', '#3ec1d3', '#ffd23f', '#9b5de5'][(f + i) % 5] }); }
    const gl = instanzen(ctx, new THREE.CylinderGeometry(1, 1, 1, 12), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.55, roughness: 0.2 }), glaeser, { schatten: false, farben: true });
    gl.userData.keine_verdeckung = true; regal.add(gl);
    add(setze(regal, -3.7, 0, -1.6, 90));
    // große Maschine: Kessel, Rohre, Anzeigen, Leuchtröhren, Hebel
    const ma = new THREE.Group();
    ma.add(bau.klotz(1.8, 1.0, 1.2, '#5a6472', [0, 0, 0], { rund: 0.05, rau: 0.5, metall: 0.25 }));
    ma.add(bau.zylinder(0.55, 0.55, 1.3, '#c8a24a', { pos: [-0.3, 1.65, 0], segmente: 20, metall: 0.35, rau: 0.35 }));
    ma.add(bau.kugel(0.55, '#c8a24a', { ikosaeder: false, pos: [-0.3, 2.3, 0], metall: 0.35, rau: 0.35 }));
    for (const y of [1.2, 2.0]) ma.add(bau.torus(0.56, 0.04, '#8a5a33', { rot: [Math.PI / 2, 0, 0], pos: [-0.3, y, 0], metall: 0.3 }));
    const rohr = bau.material('#b87333', { metall: 0.35, rau: 0.35 });
    for (const [x, y, z, l, rx, rz] of [[0.6, 1.6, 0, 1.2, 0, 0], [0.6, 2.2, -0.2, 0.9, 0, Math.PI / 2], [0.2, 2.6, -0.3, 1.0, Math.PI / 2, 0]]) { const p = bau.zylinder(0.07, 0.07, l, '#b87333', { material: rohr, segmente: 10, pos: [x, y, z] }); p.rotation.set(rx, 0, rz); ma.add(p); }
    const roehre = leuchtMaterial(ctx, o.leuchtfarbe, { tag: 1.4, nacht: 2.0, leucht: o.leuchtfarbe, rau: 0.2 });
    for (const x of [0.35, 0.55, 0.75]) { const t = bau.zylinder(0.06, 0.06, 0.7, '#ffffff', { material: roehre, segmente: 12, pos: [x, 1.35, 0.45] }); t.userData.keine_verdeckung = true; ma.add(t); ma.add(bau.zylinder(0.075, 0.075, 0.06, '#2f3238', { pos: [x, 1.0, 0.45], segmente: 12 })); ma.add(bau.zylinder(0.075, 0.075, 0.06, '#2f3238', { pos: [x, 1.7, 0.45], segmente: 12 })); }
    for (const [x, y] of [[-0.6, 0.65], [-0.2, 0.65]]) { const a = M.wanduhr(ctx, { uhrzeit: x < -0.4 ? '2:40' : '9:10', farbe: '#2f3238', radius: 0.14 }); a.position.set(x, y - 0.14, 0.6); ma.add(a); }
    const hebel = new THREE.Group();
    hebel.add(bau.klotz(0.2, 0.3, 0.2, '#2f3238', [0, 0, 0]));
    const stange = bau.zylinder(0.03, 0.03, 0.7, '#c8ccd4', { pos: [0, 0.5, 0], segmente: 8, metall: 0.35 }); hebel.add(stange);
    hebel.add(bau.kugel(0.08, '#e0403a', { ikosaeder: false, pos: [0, 0.86, 0] }));
    hebel.rotation.z = -0.4; hebel.position.set(0.95, 0.6, 0.35); ma.add(hebel);
    const warn = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.4), new THREE.MeshStandardMaterial({ map: ctx.textTextur({ text: 'VORSICHT!', farbe: '#1d1d22', hintergrund: '#f7cf2d', breite: 300, hoehe: 200, polster: 0.1, schrift: 'lilita', radius: 10 }), roughness: 0.6 }));
    warn.position.set(0.3, 0.55, 0.605); ma.add(warn);
    ctx.textflaeche('schild', warn, { breite: 300, hoehe: 200, hintergrund: '#f7cf2d', farbe: '#1d1d22', schrift: 'lilita', leer_sichtbar: true });
    add(setze(ma, 2.3, 0, -2.2));
    const glimmer = new THREE.PointLight(o.leuchtfarbe, 0, 5, 1.5); glimmer.position.set(2.8, 1.4, -1.4); add(glimmer); ctx.lampe(glimmer, 1.2);
    // Tafel links (Textfläche)
    const tafel = M.tafel(ctx, { b: 2.4, h: 1.2, farbe: '#2a3b4a' });
    setze(tafel, -W / 2 + 0.01, 1.6, 0.6, 90); add(tafel);
    const formel = ctx.bau.canvasTextur('labor|formeln', 1024, 512, (x, b, h) => { x.fillStyle = '#2a3b4a'; x.fillRect(0, 0, b, h); x.fillStyle = '#f4f4ec'; x.font = '400 74px "Patrick Hand", sans-serif'; x.fillText('E = Eis²', 60, 130); x.fillText('Toast + Rakete = ?', 60, 260); x.font = '400 54px "Patrick Hand", sans-serif'; x.fillText('Schwerkraft: AUS (Dienstag)', 60, 390); x.strokeStyle = '#f4f4ec'; x.lineWidth = 4; x.beginPath(); x.arc(830, 160, 80, 0, 7); x.stroke(); x.beginPath(); x.moveTo(750, 160); x.lineTo(910, 160); x.stroke(); });
    tafel.userData.flaeche.material.map = formel; tafel.userData.flaeche.material.needsUpdate = true;
    ctx.textflaeche('tafel', tafel.userData.flaeche, { breite: 1024, hoehe: 512, hintergrund: '#2a3b4a', farbe: '#f4f4ec', schrift: 'hand', leer_sichtbar: true });
    // Teslaspule
    const tes = new THREE.Group();
    tes.add(bau.zylinder(0.3, 0.35, 0.2, '#2f3238', { pos: [0, 0.1, 0], segmente: 16 }));
    tes.add(bau.zylinder(0.14, 0.14, 1.1, '#b87333', { pos: [0, 0.75, 0], segmente: 16, metall: 0.35, rau: 0.3 }));
    tes.add(bau.torus(0.3, 0.1, '#c8ccd4', { rot: [Math.PI / 2, 0, 0], pos: [0, 1.4, 0], metall: 0.35 }));
    const kugel = D.leuchtkugel(ctx, { farbe: '#b78cff', sockel: false, licht: false }); kugel.position.y = 1.35; tes.add(kugel);
    add(setze(tes, 3.1, 0, 0.9));
    // Kisten, Roboter in Arbeit
    add(setze(D.holzkiste(ctx, { kante: 0.55 }), -3.2, 0, 2.2, 15));
    add(setze(D.roboter(ctx, { farbe: '#9aa7b4' }), 1.2, 0, 1.9, -30, 0.7));
    punktlicht(ctx, welt, [0, H - 0.4, 0], { farbe: '#ffd49a', basis: 2.2, weite: 9, abfall: 1 });
    tuer(ctx, welt, { wand: 'rechts', u: 2.2, raum: R, farbe: '#5b3a29' });
    return welt;
  },
});
