// Ort „schulhof“: Schulhof mit Fußballfeld – dreistöckiges Backstein-Schulhaus hinten (Eingang
// mit Schild, Uhr), Asphalt mit weißen Spielfeldlinien, zwei Tore mit Netz, Basketballkorb,
// Himmel-und-Hölle, Bänke, Bäume, Fahrradständer, Gitterzaun.
//
// Koordinaten: Spielfeld x −9…9, z −4…6 (Mitte (0, 1)); Tore bei x = ±9 (Öffnung zur Mitte);
// Schulhaus-Front z = −10; Eingang bei x = 0. Vorderseite +Z.

import { registriereOrt } from '../registry.js';
import { TX, baum, busch, gitterzaun, parkbank, wolke, huegel, bodenFlaeche, instanzen, boxGeo, glasMaterial, setze, spot, keineVerdeckung, gruppe } from '../bibliothek/teile.js';
import * as M from '../bibliothek/moebel.js';
import * as D from '../bibliothek/dinge.js';

const FELD = { x0: -9, x1: 9, z0: -4, z1: 6 };

registriereOrt({
  name: 'schulhof',
  aliase: ['pausenhof', 'schoolyard', 'bolzplatz'],
  beschreibung: 'Schulhof mit Fußballfeld und zwei Toren, Backstein-Schulhaus mit Schild und Uhr, Bänke, Bäume, Fahrräder, Zaun.',
  art: 'aussen',
  standard_licht: 'goldene_stunde',
  schatten_radius: 18,
  vorschau: { ansicht: 'totale', spots: ['anstoss', 'tor_rechts'] },
  parameter: {
    schulname: { typ: 'text', max_laenge: 30, standard: 'GRUNDSCHULE', beschreibung: 'Text des Schulschilds, wenn kein Text im Drehbuch steht' },
    uhrzeit: { typ: 'text', max_laenge: 5, standard: '10:00', muster: '^\\d{1,2}:\\d{2}$', muster_text: 'Uhrzeit als "HH:MM".' },
    wandfarbe: { typ: 'farbe', standard: '#c0674f', beschreibung: 'Backstein des Schulhauses' },
  },
  spots: {
    anstoss: spot([0, 0, 1], 0, 'stehen', 'Anstoßpunkt in der Feldmitte, Blick zur Kamera'),
    anstoss_ball: spot([0.45, 0.01, 1.2], 0, 'ablage', 'Ball am Anstoßpunkt'),
    tor_links: spot([-8.4, 0, 1], 90, 'stehen', 'im linken Tor (Torwart, Blick zum Feld)'),
    tor_rechts: spot([8.4, 0, 1], -90, 'stehen', 'im rechten Tor (Torwart, Blick zum Feld)'),
    elfmeter_links: spot([-5.5, 0, 1], -90, 'stehen', 'Elfmeterpunkt vor dem linken Tor (schießt nach links)'),
    elfmeter_rechts: spot([5.5, 0, 1], 90, 'stehen', 'Elfmeterpunkt vor dem rechten Tor (schießt nach rechts)'),
    feld_links: spot([-3.5, 0, 2.5], 60, 'stehen', 'linke Feldhälfte'),
    feld_rechts: spot([3.5, 0, 2.5], -60, 'stehen', 'rechte Feldhälfte'),
    seitenlinie: spot([0, 0, 7.3], 180, 'stehen', 'an der Seitenlinie vorn, schaut aufs Feld'),
    eingang: spot([0, 0, -8.4], 0, 'stehen', 'vor dem Schuleingang'),
    treppe: spot([1.2, 0.3, -9.35], 0, 'sitzen', 'auf der Eingangstreppe sitzen', 0.3),
    bank: spot([-12.9, 0, -2.6], 90, 'sitzen', 'Bank links am Rand (Blick aufs Feld)', 0.45),
    baum: spot([12.2, 0, -5.2], -120, 'stehen', 'unter dem Baum rechts'),
    fahrraeder: spot([-10.8, 0, -7.2], 180, 'stehen', 'am Fahrradständer'),
    basketball: spot([11.6, 0, 3.2], 90, 'stehen', 'unter dem Basketballkorb'),
    himmel_hoelle: spot([-5.8, 0, -6.6], 0, 'stehen', 'auf dem Himmel-und-Hölle-Feld'),
    links_aussen: spot([-26, 0, 2], 90, 'stehen', 'außerhalb des Bildes links'),
    rechts_aussen: spot([26, 0, 2], -90, 'stehen', 'außerhalb des Bildes rechts'),
  },
  ansichten: {
    totale: { pos: [10, 11, 19], blick: [-1, 0.5, -3], fov: 52, beschreibung: 'hoch über Feld und Schulhaus' },
    feld: { pos: [0, 1.6, 12], blick: [0, 1.0, -2], fov: 55, beschreibung: 'flach über das Spielfeld zur Schule' },
    tor: { pos: [12.5, 1.5, 1], blick: [0, 1.0, 1], fov: 45, beschreibung: 'hinter dem rechten Tor aufs Feld' },
    schule: { pos: [0, 1.8, 3], blick: [0, 5, -10], fov: 60, beschreibung: 'hinauf zum Schulhaus mit Schild und Uhr' },
    himmel: { pos: [0, 1.2, 4], blick: [0, 14, -6], fov: 60, beschreibung: 'steil nach oben in den Himmel (Ball fliegt davon)' },
  },
  textflaechen: {
    schulschild: { beschreibung: 'Schild über dem Eingang (5 × 0.8 m), ohne Text der Parameter „schulname“' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const T = bau.TEXTUREN;
    const r = ctx.zufall;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    add(bodenFlaeche(ctx, 320, bau.material('#ffffff', { map: T.gras('#5fae3e', [80, 80]), rau: 0.95 })));
    const asphalt = new THREE.Mesh(new THREE.PlaneGeometry(34, 24), bau.material('#ffffff', { map: T.asphalt('#5a5e66', [12, 8]), rau: 0.92 }));
    asphalt.rotation.x = -Math.PI / 2; asphalt.position.set(0, 0.008, -1); asphalt.receiveShadow = true; add(asphalt);
    // Spielfeld-Linien
    const lm = bau.material('#f4f4ee', { rau: 0.7 });
    const linie = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0); const m = new THREE.Mesh(boxGeo(ctx, 0.1, 0.004, L), lm); m.position.set((x0 + x1) / 2, 0.012, (z0 + z1) / 2); m.rotation.y = Math.atan2(x1 - x0, z1 - z0); m.receiveShadow = true; m.userData.keine_verdeckung = true; add(m); };
    const { x0, x1, z0, z1 } = FELD;
    linie(x0, z0, x1, z0); linie(x0, z1, x1, z1); linie(x0, z0, x0, z1); linie(x1, z0, x1, z1); linie(0, z0, 0, z1);
    const kreis = new THREE.Mesh(new THREE.RingGeometry(1.9, 2.0, 40), lm); kreis.rotation.x = -Math.PI / 2; kreis.position.set(0, 0.012, 1); add(kreis);
    for (const s of [-1, 1]) { linie(s * 9, -1.5, s * 6.2, -1.5); linie(s * 6.2, -1.5, s * 6.2, 3.5); linie(s * 6.2, 3.5, s * 9, 3.5); }
    // Tore mit Netz
    for (const s of [-1, 1]) add(setze(fussballtor(ctx), s * 9, 0, 1, s > 0 ? -90 : 90));
    // Himmel und Hölle
    const hh = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 4.2), new THREE.MeshStandardMaterial({ map: hinkelTextur(ctx), transparent: true, roughness: 0.9 }));
    hh.rotation.x = -Math.PI / 2; hh.position.set(-5.8, 0.013, -6.6); add(hh);
    // Schulhaus
    add(setze(schulhaus(ctx, o), 0, 0, -10));
    // Basketballkorb rechts
    const korb = new THREE.Group();
    korb.add(bau.klotz(0.16, 3.3, 0.16, '#2f3a45', [0, 0, 0], { rau: 0.5 }));
    korb.add(bau.klotz(1.2, 0.8, 0.05, '#ffffff', [0, 3.0, 0.3], { rau: 0.5 }));
    const ring = bau.torus(0.24, 0.02, '#ff8a1f', { rau: 0.4 }); ring.rotation.x = Math.PI / 2; ring.position.set(0, 3.1, 0.6); korb.add(ring);
    add(setze(korb, 13, 0, 3.2, -90));
    // Bänke, Bäume, Fahrradständer, Zaun
    add(setze(parkbank(ctx), -13, 0, -2.6, 90));
    add(setze(parkbank(ctx), -13, 0, 3.4, 90));
    for (const [x, z, s] of [[12.2, -6.4, 1.2], [-13.5, -8, 1.1], [15.5, 5, 1.0], [-16, 7, 1.2]]) add(baum(ctx, x, z, s));
    for (const [x, z] of [[14.5, -8.5], [-14.5, 0.4]]) add(busch(ctx, x, z, 1.1));
    const raeder = gruppe(ctx);
    for (let i = 0; i < 4; i++) { const f = D.fahrrad(ctx, { farbe: ['#e0403a', '#2ec4b6', '#f7cf2d', '#8a4fd6'][i] }); f.position.set(i * 0.7, 0, 0); raeder.add(f); }
    raeder.add(bau.klotz(3.2, 0.5, 0.06, '#8c939b', [1.05, 0.2, -0.75], { rau: 0.4 }));
    add(setze(raeder, -12, 0, -7.2));
    const zaun = gitterzaun(ctx, 44, { hoehe: 1.4 }); zaun.position.set(0, 0, 11.5); add(zaun);
    for (const s of [-1, 1]) { const z2 = gitterzaun(ctx, 22, { hoehe: 1.4 }); z2.position.set(s * 21.5, 0, 0.5); z2.rotation.y = Math.PI / 2; add(z2); }
    // Ball am Rand
    add(setze(D.fussball(ctx, {}), -8.6, 0.01, 5.2));
    // Hintergrund
    for (const [x, z, s] of [[-60, -70, 30], [10, -85, 40], [70, -65, 28], [-70, 80, 30], [60, 90, 35]]) add(huegel(ctx, x, z, s));
    for (let i = 0; i < 8; i++) add(wolke(ctx, -70 + i * 22 + r() * 8, 26 + r() * 10, -50 - r() * 40 + (i % 2) * 90, 1 + r() * 0.8));
    return welt;
  },
});

/** Kleines Fußballtor (3 m breit, 2 m hoch) mit Netz; Öffnung nach +Z. */
function fussballtor(ctx) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  const weiss = bau.material('#f7f7f2', { rau: 0.4 });
  const b = 3, h = 2, t = 1.2;
  for (const s of [-1, 1]) g.add(bau.zylinder(0.05, 0.05, h, '#f7f7f2', { material: weiss, pos: [s * b / 2, h / 2, 0], segmente: 8 }));
  g.add(bau.zylinder(0.05, 0.05, b + 0.1, '#f7f7f2', { material: weiss, pos: [0, h, 0], rot: [0, 0, Math.PI / 2], segmente: 8 }));
  for (const s of [-1, 1]) { const st = bau.kiste(0.04, 0.04, Math.hypot(t, h), '#f7f7f2', { material: weiss, pos: [s * b / 2, h / 2, -t / 2] }); st.rotation.x = -Math.atan2(h, t); g.add(st); }
  g.add(bau.zylinder(0.03, 0.03, b, '#f7f7f2', { material: weiss, pos: [0, 0.03, -t], rot: [0, 0, Math.PI / 2], segmente: 6 }));
  const netzTex = ctx.bau.canvasTextur('tor|netz', 128, 128, (x, w, hh) => { x.clearRect(0, 0, w, hh); x.strokeStyle = 'rgba(255,255,255,0.9)'; x.lineWidth = 3; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 16, 0); x.lineTo(i * 16, hh); x.stroke(); x.beginPath(); x.moveTo(0, i * 16); x.lineTo(w, i * 16); x.stroke(); } });
  const netz = (w, hh) => { const tx = netzTex.clone(); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(w * 2, hh * 2); tx.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: tx, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 0.9 }); };
  const ruecken = new THREE.Mesh(new THREE.PlaneGeometry(b, Math.hypot(t, h)), netz(b, Math.hypot(t, h))); ruecken.position.set(0, h / 2, -t / 2); ruecken.rotation.x = Math.atan2(t, h); ruecken.userData.keine_verdeckung = true; g.add(ruecken);
  for (const s of [-1, 1]) {
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, h, 0, 0, 0, -t], 3));
    sg.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 0, h * 2, t * 2, 0], 2));
    sg.computeVertexNormals();
    const m = new THREE.Mesh(sg, netz(1, 1)); m.material.map.repeat.set(1, 1); m.position.x = s * b / 2; m.userData.keine_verdeckung = true; g.add(m);
  }
  return g;
}

function schulhaus(ctx, o) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  const B = 30, Hh = 10.5, Tt = 10;
  g.add(bau.klotz(B, Hh, Tt, o.wandfarbe, [0, 0, -Tt / 2], { map: bau.TEXTUREN.ziegel(o.wandfarbe, [10, 4]), rau: 0.9 }));
  g.add(bau.klotz(B + 0.4, 0.6, Tt + 0.4, '#d8d4cc', [0, Hh, -Tt / 2], { rau: 0.9 }));
  g.add(bau.klotz(B + 0.1, 0.9, Tt + 0.1, '#8c8577', [0, 0, -Tt / 2], { rau: 0.9 }));
  // Fensterreihen (Instanzen)
  const glas = glasMaterial(ctx, { nacht: 1.5 });
  const fenster = [], rahmen = [];
  for (const y of [2.2, 5.4, 8.6]) for (let i = 0; i < 10; i++) { const x = -13.5 + i * 3; if (Math.abs(x) < 2 && y < 3) continue; fenster.push({ pos: [x, y, 0.03], s: [1.9, 1.7, 1] }); rahmen.push({ pos: [x, y, 0.015], s: [2.15, 1.95, 1] }); }
  g.add(instanzen(ctx, boxGeo(ctx, 1, 1, 0.03), bau.material('#f4f4ee', { rau: 0.6 }), rahmen, { schatten: false }));
  g.add(instanzen(ctx, new THREE.PlaneGeometry(1, 1), glas, fenster, { schatten: false }));
  // Eingang mit Vordach und Treppe
  g.add(bau.klotz(3.2, 2.8, 0.1, '#5b8c5a', [0, 0.6, 0.03], { rau: 0.5 }));
  const tuerglas = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.0), glas); for (const x of [-0.75, 0.75]) { const m = tuerglas.clone(); m.position.set(x, 1.75, 0.09); g.add(m); }
  g.add(bau.klotz(4.4, 0.18, 2.2, '#d8d4cc', [0, 3.6, 1.0], { rau: 0.8 }));
  for (let i = 0; i < 3; i++) g.add(bau.klotz(4.6 - i * 0.3, 0.2, 1.6 - i * 0.4, '#bdb6aa', [0, i * 0.2, 0.9 - i * 0.2], { rau: 0.9 }));
  // Schild (Textfläche) und Uhr
  const sf = new THREE.Mesh(new THREE.PlaneGeometry(5, 0.8), new THREE.MeshStandardMaterial({ map: ctx.textTextur({ text: o.schulname, farbe: '#2b1d14', hintergrund: '#fff6e0', breite: 1000, hoehe: 160, polster: 0.08, schrift: 'lilita', radius: 10 }), roughness: 0.7 }));
  sf.position.set(0, 4.25, 0.06); g.add(sf);
  ctx.textflaeche('schulschild', sf, { breite: 1000, hoehe: 160, hintergrund: '#fff6e0', farbe: '#2b1d14', schrift: 'lilita', leer_sichtbar: true });
  const uhr = M.wanduhr(ctx, { uhrzeit: o.uhrzeit, farbe: '#2f3a45', radius: 0.7 }); uhr.position.set(0, 9.0, 0.02); g.add(uhr);
  return g;
}

function hinkelTextur(ctx) {
  return ctx.bau.canvasTextur('schulhof|hinkel', 160, 420, (x, b, h) => {
    x.clearRect(0, 0, b, h);
    x.strokeStyle = '#ffffff'; x.lineWidth = 6; x.fillStyle = '#ffffff'; x.font = '400 34px "Patrick Hand", sans-serif'; x.textAlign = 'center';
    const felder = [[40, 340, 80, 70, '1'], [40, 270, 80, 70, '2'], [0, 200, 80, 70, '3'], [80, 200, 80, 70, '4'], [40, 130, 80, 70, '5'], [0, 60, 80, 70, '6'], [80, 60, 80, 70, '7']];
    for (const [px, py, w, hh, t] of felder) { x.strokeRect(px + 3, py, w - 6, hh); x.fillText(t, px + w / 2, py + hh / 2 + 12); }
    x.beginPath(); x.arc(80, 50, 40, Math.PI, 0); x.stroke();
  });
}
