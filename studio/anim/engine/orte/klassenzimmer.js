// Ort „klassenzimmer“: Grundschul-Klasse – grüne Tafel (Textfläche) an der Rückwand, Uhr
// darüber, Lehrerpult, 3 × 3 Schultische mit Stühlen (die Kinder schauen zur Tafel, also nach −Z),
// drei Fenster links (Sonne fällt herein), Regal, Weltkarte, ABC-Leiste, Pflanze, Tür rechts.
//
// Raum: x = −4…4, z = −3.5…3.5, Decke 3.0 m. Tafel bei z = −3.5 (x −1.6…1.6, y 1.0…2.25).
// Schülerplätze: platz_1 … platz_9 (Reihe 1 vorn an der Tafel: 1–3 von links nach rechts).

import { registriereOrt } from '../registry.js';
import { raum, fenster, tuer, punktlicht, leuchtpaneel, wiederhole, TX, setze, spot, keineVerdeckung } from '../bibliothek/teile.js';
import * as M from '../bibliothek/moebel.js';
import * as D from '../bibliothek/dinge.js';

const W = 8, T = 7, H = 3.0;
const SPALTEN = [-2.2, 0, 2.2];
const REIHEN = [-1.0, 0.65, 2.3];   // z der Tische (Kind sitzt 0.42 dahinter, bei +Z)

const plaetze = {};
const tische = {};
REIHEN.forEach((z, r) => SPALTEN.forEach((x, s) => {
  const n = r * 3 + s + 1;
  plaetze[`platz_${n}`] = { pos: [x, 0, z + 0.45], richtung: 180, art: 'sitzen', hoehe: 0.36, beschreibung: `Schülerplatz ${n} (Reihe ${r + 1}, ${['links', 'Mitte', 'rechts'][s]}), Blick zur Tafel` };
  tische[`tisch_${n}`] = { pos: [x, 0.62, z - 0.05], richtung: 0, art: 'ablage', beschreibung: `auf Schultisch ${n} (Stifte, Hefte)` };
}));

registriereOrt({
  name: 'klassenzimmer',
  aliase: ['klasse', 'classroom', 'schulklasse'],
  beschreibung: 'Grundschul-Klassenzimmer: Tafel mit Kreidetext, Uhr, Lehrerpult, neun Schultische, Fenster mit Sonne, Weltkarte, Regal.',
  art: 'innen',
  standard_licht: 'innen_gemuetlich',
  schatten_radius: 7,
  sonne_drehung: -55,
  kamera_grenzen: { min: [-3.85, 0.25, -3.35], max: [3.85, 2.85, 3.35] },
  vorschau: { ansicht: 'totale', spots: ['platz_5', 'lehrer'] },
  parameter: {
    wandfarbe: { typ: 'farbe', standard: '#f3ead0' },
    uhrzeit: { typ: 'text', max_laenge: 5, standard: '10:00', muster: '^\\d{1,2}:\\d{2}$', muster_text: 'Uhrzeit als "HH:MM".', beschreibung: 'Uhrzeit der Wanduhr über der Tafel' },
    tischfarbe: { typ: 'farbe', standard: '#d9b27c' },
    stuhlfarbe: { typ: 'farbe', standard: '#e0703a' },
    hefte: { typ: 'bool', standard: true, beschreibung: 'Hefte und Stifte auf den Tischen (als Teil des Raums – schweben lassen geht nur mit Requisiten)' },
  },
  spots: {
    ...plaetze,
    ...tische,
    lehrer: spot([0.9, 0, -2.75], 0, 'stehen', 'vorn an der Tafel, Blick zur Klasse'),
    tafel: spot([-0.6, 0, -2.95], 180, 'stehen', 'direkt an der Tafel, schreibt/zeigt'),
    pult: spot([2.6, 0.75, -2.3], 0, 'ablage', 'auf dem Lehrerpult'),
    pult_stuhl: spot([2.6, 0, -2.95], 0, 'sitzen', 'Lehrerstuhl hinter dem Pult', 0.45),
    vorn_mitte: spot([0, 0, -1.9], 0, 'stehen', 'vorn vor der Klasse, Blick zu den Kindern'),
    gang_links: spot([-1.1, 0, 0.6], 180, 'stehen', 'im Gang zwischen den Tischreihen links'),
    gang_rechts: spot([1.1, 0, 0.6], 180, 'stehen', 'im Gang zwischen den Tischreihen rechts'),
    hinten: spot([0, 0, 3.05], 180, 'stehen', 'ganz hinten, Blick zur Tafel'),
    fenster: spot([-3.3, 0, 0.4], -90, 'stehen', 'am Fenster, schaut hinaus'),
    tuer: spot([3.4, 0, 2.6], -90, 'stehen', 'gerade zur Tür hereingekommen (rechts hinten)'),
    regal: spot([3.2, 0, 0.6], 90, 'stehen', 'am Regal an der rechten Wand'),
  },
  ansichten: {
    totale: { pos: [3.1, 2.65, 3.2], blick: [-0.8, 0.9, -2.2], fov: 64, beschreibung: 'von hinten rechts über die Klasse zur Tafel' },
    tafel: { pos: [0, 1.4, 1.2], blick: [0, 1.5, -3.5], fov: 50, beschreibung: 'aus der Klasse auf Tafel und Lehrkraft' },
    klasse: { pos: [-1.5, 1.8, -3.25], blick: [0.3, 0.7, 1.4], fov: 64, beschreibung: 'von der Tafelseite auf die Gesichter der Kinder' },
    fenster: { pos: [1.5, 1.6, -0.6], blick: [-4, 1.5, 0.4], fov: 55, beschreibung: 'zur Fensterseite (Gegenlicht)' },
    uhr: { pos: [0, 1.7, -1.0], blick: [0, 2.6, -3.5], fov: 40, beschreibung: 'auf die Uhr über der Tafel' },
    von_oben: { pos: [0, 2.85, 2.0], blick: [0, 0, -0.6], fov: 72, beschreibung: 'von der Decke herab auf die Tische' },
  },
  textflaechen: {
    tafel: { beschreibung: 'die grüne Tafel (3.2 × 1.25 m) – Kreideschrift, z. B. „2 + 2 = ?“' },
    plakat: { beschreibung: 'Plakat an der rechten Wand (1.0 × 0.7 m)' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const Tx = bau.TEXTUREN;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    const R = { b: W, t: T };
    const wand = bau.material(o.wandfarbe, { rau: 0.92 });
    const boden = bau.material('#ffffff', { map: wiederhole(ctx, TX(ctx).linoleum('#b8a582'), 1, 1), rau: 0.6 });
    const oeff = [-2.2, 0.2, 2.6].map((z) => ({ wand: 'links', u0: z - 0.75, u1: z + 0.75, y0: 0.95, y1: 2.45 }));
    add(raum(ctx, { b: W, t: T, h: H, wand, boden, bodenMeter: 2, oeffnungen: oeff }));
    // Wandsockel (Ölsockel) unten
    for (const [b, p, ry] of [[W, [0, 0.55, -T / 2 + 0.01], 0], [T, [W / 2 - 0.01, 0.55, 0], -Math.PI / 2]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(b, 1.1), bau.material('#a8cfc0', { rau: 0.6 })); m.position.set(...p); m.rotation.y = ry; m.receiveShadow = true; add(m); }
    for (const z of [-2.2, 0.2, 2.6]) fenster(ctx, welt, { wand: 'links', u: z, y: 1.7, b: 1.5, h: 1.5, raum: R, vorhang: null });
    // Tafel mit Textfläche
    const tafel = M.tafel(ctx, { b: 3.2, h: 1.25 });
    setze(tafel, 0, 1.625, -T / 2 + 0.01); add(tafel);
    ctx.textflaeche('tafel', tafel.userData.flaeche, { breite: 1280, hoehe: 500, hintergrund: '#2f4f3a', farbe: '#f4f4ec', schrift: 'hand', polster: 0.08, leer_sichtbar: true });
    // Uhr über der Tafel
    add(setze(M.wanduhr(ctx, { uhrzeit: o.uhrzeit, farbe: '#2f3238', radius: 0.24 }), 0, 2.36, -T / 2 + 0.01));
    // ABC-Leiste
    const abc = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 0.32), new THREE.MeshStandardMaterial({ map: abcTextur(ctx), roughness: 0.8 }));
    abc.position.set(W / 2 - 0.012, 2.62, 0.2); abc.rotation.y = -Math.PI / 2; add(abc);
    // Lehrerpult + Stuhl + Globus + Bücher
    const pult = new THREE.Group();
    pult.add(bau.klotz(1.4, 0.05, 0.7, '#a0683c', [0, 0.7, 0], { map: Tx.holz('#a0683c'), rau: 0.6 }));
    pult.add(bau.klotz(1.36, 0.68, 0.04, '#8a5a33', [0, 0.02, 0.32], { rau: 0.7 }));
    for (const s of [-1, 1]) pult.add(bau.klotz(0.04, 0.7, 0.66, '#8a5a33', [s * 0.66, 0, 0], { rau: 0.7 }));
    add(setze(pult, 2.6, 0, -2.3));
    add(setze(M.stuhl(ctx, { farbe: '#5b3a29' }), 2.6, 0, -2.95));
    const globus = new THREE.Group();
    globus.add(bau.zylinder(0.08, 0.1, 0.03, '#2f3238', { pos: [0, 0.015, 0], segmente: 12 }));
    globus.add(bau.zylinder(0.012, 0.012, 0.18, '#2f3238', { pos: [0, 0.1, 0], segmente: 6 }));
    const kugel = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 14), new THREE.MeshStandardMaterial({ map: globusTextur(ctx), roughness: 0.5 }));
    kugel.position.y = 0.32; kugel.rotation.z = 0.4; globus.add(kugel);
    add(setze(globus, 2.15, 0.75, -2.35));
    add(setze(D.buch(ctx, { farbe: '#e0403a' }), 2.95, 0.75, -2.3, 10));
    add(setze(D.buch(ctx, { farbe: '#2f6fdb' }), 2.95, 0.79, -2.3, -8));
    add(setze(D.pokal(ctx, {}), 3.6, 0, -3.1, -30, 0.8));
    // Schultische + Stühle (+ Hefte/Stifte)
    const heftFarben = ['#f7cf2d', '#2f6fdb', '#e0403a', '#46a83a', '#e9489e', '#ff8a1f', '#8a4fd6', '#2ec4b6', '#f7cf2d'];
    REIHEN.forEach((z, r) => SPALTEN.forEach((x, s) => {
      const n = r * 3 + s;
      add(setze(M.schulbank(ctx, { farbe: o.tischfarbe }), x, 0, z));
      add(setze(M.schulstuhl(ctx, { farbe: o.stuhlfarbe }), x, 0, z + 0.48, 180));
      if (o.hefte) {
        const h = D.heft(ctx, { farbe: heftFarben[n] }); setze(h, x - 0.12, 0.62, z - 0.02, 8 - n * 3); keineVerdeckung(h); add(h);
        const st = D.stift(ctx, { farbe: heftFarben[(n + 3) % 9] }); st.rotation.z = -Math.PI / 2; st.position.set(x + 0.18, 0.629, z - 0.1); st.rotation.y = 0.3; keineVerdeckung(st); add(st);
      }
    }));
    // Regal + Pflanze + Plakat (Textfläche) + Weltkarte an der rechten Wand
    add(setze(M.regal(ctx, { b: 1.6, h: 1.2, t: 0.4, farbe: '#d9b27c', inhalt: 'buecher', boeden: 3 }), W / 2 - 0.22, 0, 0.6, -90));
    add(setze(M.pflanze(ctx, { groesse: 1.1 }), W / 2 - 0.4, 0, -1.2));
    const karte = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.1), new THREE.MeshStandardMaterial({ map: karteTextur(ctx), roughness: 0.8 }));
    karte.position.set(W / 2 - 0.015, 1.75, 0.6); karte.rotation.y = -Math.PI / 2; add(karte);
    const plakat = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.7), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 }));
    plakat.position.set(W / 2 - 0.015, 1.8, -1.9); plakat.rotation.y = -Math.PI / 2; add(plakat);
    ctx.textflaeche('plakat', plakat, { breite: 700, hoehe: 490, hintergrund: '#fff6a8', farbe: '#2b1d14', schrift: 'hand', leer_sichtbar: true });
    // Licht
    for (const x of [-2, 2]) for (const z of [-1.5, 1.5]) { const p = leuchtpaneel(ctx, 1.2, 0.3); p.position.set(x, H - 0.03, z); add(p); }
    punktlicht(ctx, welt, [0, H - 0.35, 0], { farbe: '#fff4e0', basis: 2.0, weite: 10, abfall: 1 });
    tuer(ctx, welt, { wand: 'rechts', u: 2.6, raum: R, farbe: '#5b8c5a' });
    return welt;
  },
});

function abcTextur(ctx) {
  return ctx.bau.canvasTextur('klasse|abc', 2048, 104, (x, b, h) => {
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, b, h);
    const f = ['#e0403a', '#2f6fdb', '#46a83a', '#ff8a1f', '#8a4fd6', '#e9489e'];
    const t = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    x.font = '400 78px "Lilita One", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    [...t].forEach((c, i) => { x.fillStyle = f[i % f.length]; x.fillText(c + c.toLowerCase(), 40 + i * 76.5, h / 2 + 4); });
  });
}
function globusTextur(ctx) {
  return ctx.bau.canvasTextur('klasse|globus', 256, 128, (x, b, h, r) => {
    x.fillStyle = '#3f8fd6'; x.fillRect(0, 0, b, h);
    x.fillStyle = '#6cc24a';
    for (let i = 0; i < 9; i++) { x.beginPath(); x.ellipse(r() * b, 20 + r() * (h - 40), 12 + r() * 30, 8 + r() * 20, r() * 3, 0, 7); x.fill(); }
  });
}
function karteTextur(ctx) {
  return ctx.bau.canvasTextur('klasse|karte', 512, 320, (x, b, h, r) => {
    x.fillStyle = '#9fd3f2'; x.fillRect(0, 0, b, h);
    const land = ['#f7cf2d', '#8fd35a', '#ff8a1f', '#e9a7a0', '#c3a6ec', '#6cc24a'];
    for (let i = 0; i < 7; i++) { x.fillStyle = land[i % land.length]; x.beginPath(); const cx = 40 + r() * (b - 80), cy = 40 + r() * (h - 80); x.moveTo(cx, cy); for (let k = 0; k < 9; k++) { const a = (k / 9) * Math.PI * 2; const rr = 25 + r() * 45; x.lineTo(cx + Math.cos(a) * rr * 1.4, cy + Math.sin(a) * rr); } x.closePath(); x.fill(); }
    x.strokeStyle = '#5b3a29'; x.lineWidth = 12; x.strokeRect(0, 0, b, h);
  });
}
