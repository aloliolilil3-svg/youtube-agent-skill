// Möbel-Haustiere als eigene Körper: kuehlschrank, sofa, stehlampe, toaster. Sie haben ein Gesicht
// (alle Ausdrücke, Blinzeln, Reden), hüpfen beim Gehen wie ein Hund (gehen_zu, rennen_zu, jagen …),
// können sitzen (auch auf Sitz-Spots), umfallen/hinlegen (kippen nach hinten bzw. vorne um) und
// „wedeln“: der Kühlschrank mit der Tür, die anderen mit dem Kabel/der Quaste.
// Gesten mit erhobenen Armen (winken, jubeln …) öffnen die Kühlschranktür, lassen den Toast
// hochspringen bzw. kippen den Lampenschirm. Im Drehbuch:
//   "figuren": {"brummi": {"koerper": "kuehlschrank", "farbe": "#bfe6dd", "inhalt": "eis"}}
// (Nicht zu verwechseln mit den gleichnamigen Requisiten – die stehen nur herum.)

import { registriereKoerper } from '../registry.js';
import { hex, hellig } from '../farben.js';
import { kiste, kugel, zylinder, material } from '../bau.js';
import { gesichtsEbene } from './gesicht_extra.js';
import { symbolGruppe, masseObjekt, anker, clamp, zahlAus } from './koerper_werkzeug.js';

const PI = Math.PI;
const SITZ_BEIN = PI / 2 - 0.06;

export function moebelMasse(G) {
  // Breite Möbel (Sofa, Toaster) passen sonst nicht ins Hochformat: die Kamera rahmt nach der Höhe
  // (Höhe / 1.95 m = Bildgröße) – deshalb zählt die Breite mit.
  const rahmen = Math.max(G.hoehe, G.b * 1.6);
  return masseObjekt({
    art: 'moebel',
    skala: Math.max(0.35, rahmen / 1.95), kopfSkala: Math.max(0.45, G.gh / 0.47),
    bein_b: 0.08, bein_l: G.fuss, bein_t: 0.1, bein_x: G.b / 2 - 0.1,
    huefte: 0.05, torso_b: G.b, torso_h: G.hoehe, torso_t: 2 * 0.9 * G.t,
    arm_b: 0.08, arm_l: 0.3, arm_x: G.b / 2, arm_y: G.hoehe * 0.6,
    kopf_b: G.gb, kopf_h: G.gh, kopf_t: 0.1, hals: G.gy - G.gh / 2,
    kopfMitte: G.gy, augen: G.gy + 0.04 * G.gh / 0.47, hoehe: rahmen, brust: G.hoehe * 0.55,
    breite: G.b, schritt: Math.max(0.2, 0.28 * Math.sqrt(G.hoehe)), reichweite: 0.45,
    ruecken: [G.ruecken ?? G.hoehe * 0.55, G.t / 2],
  });
}

/**
 * Gemeinsamer Bau. S.geometrie(g, a) → { b, t, hoehe, fuss, gb, gh, gy, gz, gneigung, hop, leine: [x,y,z] };
 * S.baue(teile) baut das Möbel in teile.koerper und liefert { tuer?, toast?, schirm?, schwanz? }.
 */
export function baueMoebel(ctx, a, S) {
  const THREE = ctx.THREE;
  const g = a.groesse ?? 1;
  const G = S.geometrie(g, a);
  const m = moebelMasse(G);
  const wurzel = new THREE.Group(); wurzel.name = `figur:${ctx.id}`;
  const dreh = new THREE.Group(); wurzel.add(dreh);
  const hop = new THREE.Group(); dreh.add(hop);
  const kippH = new THREE.Group(); kippH.position.z = -G.t / 2; hop.add(kippH);
  const i1 = new THREE.Group(); i1.position.z = G.t / 2; kippH.add(i1);
  const kippV = new THREE.Group(); kippV.position.z = G.t / 2; i1.add(kippV);
  const i2 = new THREE.Group(); i2.position.z = -G.t / 2; kippV.add(i2);
  const koerper = new THREE.Group(); koerper.rotation.order = 'YXZ'; i2.add(koerper);
  // Füße
  if (G.fuss > 0.001 && S.fuesse !== false) {
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const f = zylinder(0.045 * g, 0.035 * g, G.fuss + 0.02 * g, '#3a3a40', { segmente: 12, rau: 0.5 });
      f.position.set(sx * (G.b / 2 - 0.09 * g), G.fuss / 2, sz * (G.t / 2 - 0.09 * g)); koerper.add(f);
    }
  }
  const augenfarbe = hex(a.augenfarbe, '#2b1d14');
  const gesicht = gesichtsEbene(THREE, { breite: G.gb, hoehe: G.gh, augenfarbe, braue: hellig(augenfarbe, 0.1) });
  const teile = S.baue({ THREE, g, G, a, koerper, gesicht });
  const kopfG = teile.kopf || koerper;
  if (!teile.gesichtPlatziert) { gesicht.mesh.position.set(0, G.gy, G.gz + 0.003); if (G.gneigung) gesicht.mesh.rotation.x = -G.gneigung; koerper.add(gesicht.mesh); }
  // Anker
  const A = {};
  const ankerParent = teile.kopf ? teile.kopf : koerper;
  const kp = teile.kopfPunkt || [0, G.gy, G.gz - 0.1];
  A.kopf = anker(THREE, ankerParent, kp);
  A.gesicht = anker(THREE, ankerParent, [kp[0], kp[1], G.gz]);
  A.augen = anker(THREE, ankerParent, [kp[0], kp[1] + 0.04, G.gz]);
  A.oben = anker(THREE, koerper, [0, G.hoehe + 0.2, 0]);
  A.hand_rechts = anker(THREE, koerper, [-G.b / 2 - 0.02, G.hoehe * 0.55, G.t / 2 - 0.05]);
  A.hand_links = anker(THREE, koerper, [G.b / 2 + 0.02, G.hoehe * 0.55, G.t / 2 - 0.05]);
  A.brust = anker(THREE, koerper, [0, G.hoehe * 0.55, G.t / 2]);
  A.mitte = anker(THREE, koerper, [0, G.hoehe * 0.5, 0]);
  A.ruecken = anker(THREE, koerper, [0, m.ruecken[0], -m.ruecken[1]]);
  A.fuesse = anker(THREE, wurzel, [0, 0.03, 0]);
  wurzel.userData.leinen_punkt = anker(THREE, koerper, G.leine || [0, G.hoehe * 0.4, G.t / 2]);
  const sym = symbolGruppe(THREE, Math.max(0.7, m.kopfSkala));
  sym.gruppe.position.set(0, G.hoehe + 0.15, 0); koerper.add(sym.gruppe);

  let schwanzPose = [0, 0, 0], heb = 0, hopNorm = 0;
  const phase = zahlAus(`${ctx.seed}|${ctx.id}|wedeln`) * 2 * PI;
  return {
    id: ctx.id, masse: m, wurzel,
    gelenke: { koerper, kopf: kopfG, arm_r: koerper, arm_l: koerper, bein_r: koerper, bein_l: koerper },
    anker: A,
    setzePose(p) {
      const rb = p.bein_r[0], lb = p.bein_l[0];
      const s = clamp(-Math.max(rb, lb) / SITZ_BEIN);
      const kx = p.kippen[0];
      const q = clamp(Math.abs(kx) / (PI / 2));
      hopNorm = Math.min(1.7, Math.abs(rb - lb) / 1.1) * (1 - s) * (1 - q);
      const hy = G.hop * Math.pow(hopNorm, 0.8);
      dreh.position.set(p.wurzel[0], 0, p.wurzel[2]);
      dreh.rotation.set(0, p.kippen[1], 0);
      const sk = p.skala || [1, 1, 1]; dreh.scale.set(sk[0], sk[1], sk[2]);
      hop.position.y = hy + p.wurzel[1] - q * (m.torso.t / 2 - m.huefte) - s * 0.6 * G.fuss;
      kippH.rotation.x = kx < 0 ? -q * PI / 2 : 0;
      kippV.rotation.x = kx > 0 ? q * PI / 2 : 0;
      const kopfX = teile.kopf ? 0 : 0.35 * p.kopf[0], kopfY = teile.kopf ? 0 : 0.6 * p.kopf[1], kopfZ = teile.kopf ? 0 : 0.4 * p.kopf[2];
      koerper.rotation.set(0.3 * p.koerper[0] + kopfX - 0.1 * s - 0.07 * hopNorm, 0.5 * p.koerper[1] + kopfY, 0.4 * p.koerper[2] + kopfZ + p.kippen[2]);
      if (teile.kopf) teile.kopf.rotation.set(p.kopf[0], p.kopf[1], p.kopf[2]);
      const hebR = clamp(clamp((Math.abs(p.arm_r[2]) - 0.7) / 1.4) + clamp((-p.arm_r[0] - 1.0) / 1.0));
      const hebL = clamp(clamp((Math.abs(p.arm_l[2]) - 0.7) / 1.4) + clamp((-p.arm_l[0] - 1.0) / 1.0));
      heb = Math.max(hebR, hebL);
      schwanzPose = p.schwanz || [0, 0, 0];
      if (teile.pose) teile.pose({ heb, hebR, hebL, hop: hopNorm, schwanz: schwanzPose, sitzen: s, liegen: q, p });
    },
    setzeGesicht(P0, t) {
      const P = gesicht.setze(P0, t);
      const froh = clamp(P.mund_kurve * 0.9 + (P.augen === 'bogen' || P.augen === 'herz' ? 0.35 : 0));
      const wedel = (0.04 + 0.12 * froh) * Math.sin(t * 2 * PI * (1.2 + 2.5 * froh) + phase);
      if (teile.zeit) teile.zeit({ t, P, froh, wedel, schwanz: schwanzPose, heb, hop: hopNorm });
      sym.zeige(P, t);
    },
  };
}

const FARBE = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });
const GROESSE = { typ: 'zahl', min: 0.3, max: 4, standard: 1, beschreibung: 'Skalierung (1 = normal)' };
const AUGEN = FARBE('#2b1d14', 'Augen- und Mundfarbe');

// ---------------------------------------------------------------- Kühlschrank
const INHALT = {
  eis: (THREE, g, b, t, y0) => {
    const out = [];
    const farben = ['#f6a5c0', '#9fe8c8', '#ffe08a', '#c3a6ec', '#ffb38a', '#7ec8f2'];
    for (let reihe = 0; reihe < 3; reihe++) for (let i = 0; i < 4; i++) {
      const f = farben[(reihe * 4 + i) % farben.length];
      const becher = zylinder(0.07 * g, 0.065 * g, 0.12 * g, f, { segmente: 14, rau: 0.5 });
      becher.position.set((i - 1.5) * (b / 4.6), y0[reihe] + 0.06 * g, t / 2 - 0.16 * g - (i % 2) * 0.1 * g); out.push(becher);
      const deckel = zylinder(0.072 * g, 0.072 * g, 0.02 * g, '#ffffff', { segmente: 14, rau: 0.5 }); deckel.position.set(becher.position.x, y0[reihe] + 0.13 * g, becher.position.z); out.push(deckel);
    }
    for (let i = 0; i < 3; i++) {
      const w = new THREE.Mesh(new THREE.ConeGeometry(0.04 * g, 0.14 * g, 10), material('#d9a35b', { rau: 0.8 })); w.rotation.x = PI; w.position.set((i - 1) * 0.12 * g, y0[3] + 0.07 * g, t / 2 - 0.12 * g); out.push(w);
      const k = kugel(0.05 * g, farben[i], { detail: 1, rau: 0.6 }); k.position.set((i - 1) * 0.12 * g, y0[3] + 0.16 * g, t / 2 - 0.12 * g); out.push(k);
    }
    return out;
  },
  essen: (THREE, g, b, t, y0) => {
    const out = [];
    const milch = kiste(0.1 * g, 0.22 * g, 0.1 * g, '#f7f7f2', { rund: 0.01 * g }); milch.position.set(-b / 4, y0[0] + 0.11 * g, t / 2 - 0.15 * g); out.push(milch);
    const blau = kiste(0.102 * g, 0.06 * g, 0.102 * g, '#2f6fdb', { rund: 0.01 * g }); blau.position.set(-b / 4, y0[0] + 0.16 * g, t / 2 - 0.15 * g); out.push(blau);
    const kaese = kiste(0.18 * g, 0.08 * g, 0.12 * g, '#f7cf2d', { rund: 0.01 * g }); kaese.position.set(b / 5, y0[1] + 0.04 * g, t / 2 - 0.16 * g); out.push(kaese);
    for (let i = 0; i < 3; i++) { const ap = kugel(0.055 * g, i === 1 ? '#8fd35a' : '#e0403a', { detail: 1, rau: 0.5 }); ap.position.set(-0.12 * g + i * 0.12 * g, y0[2] + 0.055 * g, t / 2 - 0.14 * g); out.push(ap); }
    const flasche = zylinder(0.04 * g, 0.045 * g, 0.24 * g, '#46a83a', { segmente: 12, rau: 0.3 }); flasche.position.set(b / 4, y0[0] + 0.12 * g, t / 2 - 0.15 * g); out.push(flasche);
    return out;
  },
  leer: () => [],
};

registriereKoerper({
  name: 'kuehlschrank', aliase: ['fridge_pet', 'kuehlschrank_tier'],
  beschreibung: 'Kühlschrank als Haustier: Gesicht auf der Gefrierfachtür, hüpft beim Gehen, wedelt mit der großen Tür (innen beleuchtet, voll Eis oder Essen).',
  parameter: {
    groesse: GROESSE, farbe: FARBE('#dff3ff', 'Gehäuse'), akzent: FARBE('#7ec8f2', 'Griffe und Kanten'),
    inhalt: { typ: 'wahl', werte: ['eis', 'essen', 'leer'], standard: 'essen', beschreibung: 'was man bei offener Tür sieht' },
    tuer: { typ: 'zahl', min: 0, max: 120, standard: 0, beschreibung: 'Tür dauerhaft so weit offen (Grad); wedeln/winken öffnen sie zusätzlich' },
    magnete: { typ: 'bool', standard: true, beschreibung: 'bunte Magnete an der Tür' },
    augenfarbe: AUGEN,
  },
  masse: (a) => moebelMasse(KUEHL.geometrie(a.groesse ?? 1, a)),
  baue: (ctx, a) => baueMoebel(ctx, a, KUEHL),
});
const KUEHL = {
  geometrie(g) {
    const b = 0.74 * g, h = 1.42 * g, t = 0.66 * g, fuss = 0.07 * g;
    const gefrier = 0.34 * h;
    return { b, t, h, hoehe: fuss + h, fuss, gb: 0.6 * b, gh: gefrier * 0.86, gy: fuss + h - gefrier / 2 - 0.01 * g, gz: t / 2 + 0.035 * g, hop: 0.13 * g, gefrier, leine: [0, fuss + 0.3 * h, t / 2 + 0.05 * g] };
  },
  baue({ THREE, g, G, a, koerper }) {
    const f = hex(a.farbe, '#dff3ff'), ak = hex(a.akzent, '#7ec8f2');
    const mat = material(f, { rau: 0.35 });
    const w = 0.04 * g, y0 = G.fuss;
    const unten = G.h - G.gefrier;
    const add = (o, x, y, z) => { o.position.set(x, y, z); koerper.add(o); return o; };
    // Gefrierteil (voll) und Kühlteil (hohl: Rückwand, Seiten, Boden, Zwischenboden)
    add(kiste(G.b, G.gefrier, G.t, f, { rund: 0.05 * g, material: mat }), 0, y0 + unten + G.gefrier / 2, 0);
    add(kiste(G.b, w, G.t, f, { material: mat }), 0, y0 + w / 2, 0);
    add(kiste(G.b, unten, w, f, { material: mat }), 0, y0 + unten / 2, -G.t / 2 + w / 2);
    for (const sx of [-1, 1]) add(kiste(w, unten, G.t, f, { rund: 0.015 * g, material: mat }), sx * (G.b / 2 - w / 2), y0 + unten / 2, 0);
    const innen = material('#eef9ff', { rau: 0.6, leuchten: 0.35, leucht_farbe: '#dff4ff' });
    add(kiste(G.b - 2 * w, unten - w, 0.01, '#eef9ff', { material: innen }), 0, y0 + unten / 2, -G.t / 2 + w + 0.006);
    const boeden = [y0 + w, y0 + unten * 0.36, y0 + unten * 0.66, y0 + unten - 0.18 * g];
    for (const yb of boeden.slice(1, 3)) add(kiste(G.b - 2 * w, 0.02 * g, G.t - w - 0.05 * g, '#cfefff', { deckkraft: 0.8, rau: 0.2 }), 0, yb, 0.0);
    for (const o of (INHALT[a.inhalt] || INHALT.leer)(THREE, g, G.b, G.t, boeden)) koerper.add(o);
    // Gefrierfachtür mit Griff
    const gt = kiste(G.b - 0.02 * g, G.gefrier - 0.03 * g, 0.04 * g, f, { rund: 0.03 * g, material: mat });
    add(gt, 0, y0 + unten + G.gefrier / 2 + 0.005 * g, G.t / 2 + 0.015 * g);
    add(kiste(G.b * 0.5, 0.035 * g, 0.04 * g, ak, { rund: 0.015 * g, rau: 0.3 }), 0, y0 + unten + 0.035 * g, G.t / 2 + 0.05 * g);
    // Große Tür (Scharnier rechts der Figur = −X)
    const tuer = new THREE.Group(); tuer.position.set(-G.b / 2, y0 + 0.01 * g, G.t / 2 + 0.005 * g); koerper.add(tuer);
    const blatt = kiste(G.b, unten - 0.02 * g, 0.045 * g, f, { rund: 0.03 * g, material: mat }); blatt.position.set(G.b / 2, (unten - 0.02 * g) / 2, 0.022 * g); tuer.add(blatt);
    const griff = kiste(0.035 * g, unten * 0.4, 0.04 * g, ak, { rund: 0.015 * g, rau: 0.3 }); griff.position.set(G.b - 0.08 * g, unten * 0.72, 0.06 * g); tuer.add(griff);
    const fach = kiste(G.b - 0.12 * g, 0.03 * g, 0.08 * g, '#cfefff', { rau: 0.3 }); fach.position.set(G.b / 2, unten * 0.45, -0.04 * g); tuer.add(fach);
    for (let i = 0; i < 3; i++) { const fl = zylinder(0.03 * g, 0.03 * g, 0.16 * g, ['#e0403a', '#46a83a', '#f7cf2d'][i], { segmente: 10, rau: 0.3 }); fl.position.set(G.b / 2 + (i - 1) * 0.1 * g, unten * 0.45 + 0.09 * g, -0.045 * g); tuer.add(fl); }
    if (a.magnete !== false) {
      const farben = ['#e0403a', '#f7cf2d', '#46a83a', '#8a4fd6'];
      const r = [[0.25, 0.75], [0.62, 0.62], [0.4, 0.35], [0.7, 0.2]];
      r.forEach(([u, v], i) => { const mg = kiste(0.07 * g, 0.07 * g, 0.02 * g, farben[i], { rund: 0.015 * g, rau: 0.4 }); mg.position.set(G.b * u, (unten - 0.02 * g) * v, 0.05 * g); mg.rotation.z = (i - 1.5) * 0.3; tuer.add(mg); });
    }
    const basis = ((a.tuer ?? 0) * PI) / 180;
    return {
      zeit({ wedel, schwanz, heb, froh }) {
        const auf = basis + Math.max(0, Math.abs(schwanz[1]) * 1.6 + heb * 1.1) + (Math.abs(schwanz[1]) > 0.01 ? 0 : Math.max(0, wedel) * 0.4 * froh);
        tuer.rotation.y = -Math.min(2.1, auf);
      },
    };
  },
};

// ---------------------------------------------------------------- Sofa
const SOFA = {
  geometrie(g) {
    const b = 1.5 * g, t = 0.8 * g, fuss = 0.08 * g;
    const sitz = fuss + 0.34 * g, lehneT = 0.22 * g, hoehe = fuss + 0.82 * g;
    return { b, t, fuss, hoehe, sitz, lehneT, gb: 0.52 * g, gh: 0.32 * g, gy: sitz + 0.25 * g, gz: -t / 2 + lehneT + 0.003, hop: 0.09 * g, leine: [0, fuss + 0.2 * g, t / 2] };
  },
  baue({ THREE, g, G, a, koerper }) {
    const f = hex(a.farbe, '#3f6fb5'), kf = hex(a.kissen, '#f2c14e');
    const mat = material(f, { rau: 0.9 });
    const add = (o, x, y, z) => { o.position.set(x, y, z); koerper.add(o); return o; };
    const arm = 0.17 * g;
    add(kiste(G.b, 0.22 * g, G.t, f, { rund: 0.05 * g, material: mat }), 0, G.fuss + 0.11 * g, 0);
    const kb = (G.b - 2 * arm) / 2 - 0.015 * g;
    for (const sx of [-1, 1]) add(kiste(kb, 0.13 * g, G.t - G.lehneT - 0.02 * g, f, { rund: 0.05 * g, material: material(hellig(f, 0.08), { rau: 0.95 }) }), sx * (kb / 2 + 0.008 * g), G.fuss + 0.27 * g, G.lehneT / 2);
    add(kiste(G.b, 0.62 * g, G.lehneT, f, { rund: 0.06 * g, material: mat }), 0, G.fuss + 0.51 * g, -G.t / 2 + G.lehneT / 2);
    for (const sx of [-1, 1]) add(kiste(arm, 0.42 * g, G.t, f, { rund: 0.07 * g, material: material(hellig(f, -0.06), { rau: 0.9 }) }), sx * (G.b / 2 - arm / 2), G.fuss + 0.27 * g, 0);
    for (const sx of [-1, 1]) { const k = kiste(0.28 * g, 0.26 * g, 0.12 * g, kf, { rund: 0.06 * g, rau: 0.95 }); k.rotation.set(-0.2, sx * 0.25, sx * 0.15); add(k, sx * (G.b / 2 - arm - 0.15 * g), G.sitz + 0.15 * g, -G.t / 2 + G.lehneT + 0.08 * g); }
    // Quaste als Schwanz hinten
    const schwanz = new THREE.Group(); schwanz.position.set(0, G.fuss + 0.3 * g, -G.t / 2); koerper.add(schwanz);
    const kordel = kiste(0.025 * g, 0.025 * g, 0.22 * g, kf, { rau: 0.8 }); kordel.position.z = -0.11 * g; schwanz.add(kordel);
    const quaste = kugel(0.06 * g, kf, { detail: 1, rau: 0.9 }); quaste.position.z = -0.24 * g; schwanz.add(quaste);
    return {
      zeit({ wedel, schwanz: sp }) { schwanz.rotation.set(0.3 + sp[0], wedel * 4 + sp[1] * 1.5, 0); },
    };
  },
};
registriereKoerper({
  name: 'sofa', aliase: ['sofa_tier', 'couch_pet'],
  beschreibung: 'Sofa als Haustier: Gesicht auf der Rückenlehne, hüpft auf kurzen Beinen, schnurrt (Geste „brummen“), wedelt mit der Quaste.',
  parameter: { groesse: GROESSE, farbe: FARBE('#3f6fb5', 'Bezug'), kissen: FARBE('#f2c14e', 'Kissen und Quaste'), augenfarbe: AUGEN },
  masse: (a) => moebelMasse(SOFA.geometrie(a.groesse ?? 1, a)),
  baue: (ctx, a) => baueMoebel(ctx, a, SOFA),
});

// ---------------------------------------------------------------- Stehlampe
const LAMPE = {
  geometrie(g) {
    const fuss = 0.05 * g, mast = 1.18 * g, schirmH = 0.34 * g;
    const sy = 0.05 * g + mast;
    return { b: 0.54 * g, t: 0.54 * g, fuss, hoehe: sy + schirmH * 0.82, gb: 0.3 * g, gh: 0.25 * g, gy: sy + schirmH * 0.42, gz: 0.215 * g, gneigung: 0.32, hop: 0.11 * g, schirmY: sy, schirmH, mast, leine: [0, 0.7 * g, 0.03 * g] };
  },
  fuesse: false,
  baue({ THREE, g, G, a, koerper, gesicht }) {
    const f = hex(a.farbe, '#fff0d0'), mf = hex(a.mast, '#c9a45c');
    const add = (o, x, y, z, p = koerper) => { o.position.set(x, y, z); p.add(o); return o; };
    add(zylinder(0.2 * g, 0.23 * g, 0.05 * g, '#3a3a40', { segmente: 28, rau: 0.5 }), 0, 0.025 * g, 0);
    add(zylinder(0.024 * g, 0.03 * g, G.mast, mf, { segmente: 12, metall: 0.5, rau: 0.35 }), 0, 0.05 * g + G.mast / 2, 0);
    const kopf = new THREE.Group(); kopf.rotation.order = 'YXZ'; kopf.position.set(0, G.schirmY, 0); koerper.add(kopf);
    const schirmMat = material(f, { rau: 0.85, leuchten: 0.45, leucht_farbe: '#ffd98a', seite: 'beide' });
    const schirm = new THREE.Mesh(new THREE.CylinderGeometry(0.165 * g, 0.27 * g, G.schirmH, 28, 1, true), schirmMat);
    schirm.castShadow = true; schirm.position.y = G.schirmH * 0.42; kopf.add(schirm);
    const rand = new THREE.Mesh(new THREE.TorusGeometry(0.27 * g, 0.012 * g, 6, 28), material(mf, { metall: 0.5, rau: 0.4 })); rand.rotation.x = PI / 2; rand.position.y = G.schirmH * 0.42 - G.schirmH / 2; kopf.add(rand);
    const birne = kugel(0.06 * g, '#fff7d6', { detail: 2, leuchten: 2.2, leucht_farbe: '#ffe8a8' }); birne.position.y = 0.06 * g; kopf.add(birne);
    gesicht.mesh.position.set(0, G.schirmH * 0.42, G.gz + 0.012 * g); gesicht.mesh.rotation.x = -G.gneigung; kopf.add(gesicht.mesh);
    // Kabel als Schwanz
    const schwanz = new THREE.Group(); schwanz.position.set(0, 0.03 * g, -0.2 * g); koerper.add(schwanz);
    const k1 = kiste(0.022 * g, 0.022 * g, 0.3 * g, '#2a2d36', { rau: 0.6 }); k1.position.z = -0.15 * g; schwanz.add(k1);
    const stecker = kiste(0.06 * g, 0.04 * g, 0.07 * g, '#f7f7f2', { rund: 0.01 * g, rau: 0.5 }); stecker.position.z = -0.32 * g; schwanz.add(stecker);
    return {
      kopf, gesichtPlatziert: true, kopfPunkt: [0, G.schirmH * 0.42, 0],
      pose({ heb }) { kopf.rotation.x += -0.35 * heb; },
      zeit({ wedel, schwanz: sp }) { schwanz.rotation.set(sp[0], wedel * 5 + sp[1] * 1.5, 0); },
    };
  },
};
registriereKoerper({
  name: 'stehlampe', aliase: ['lampe_tier', 'lamp_pet'],
  beschreibung: 'Stehlampe als Haustier: Gesicht auf dem leuchtenden Schirm (der Schirm schaut sich um), hüpft auf dem Standfuß, wedelt mit dem Kabel – Gassi gehen mit der Leine (Effekt „leine“).',
  parameter: { groesse: GROESSE, farbe: FARBE('#fff0d0', 'Lampenschirm'), mast: FARBE('#c9a45c', 'Stange'), augenfarbe: AUGEN },
  masse: (a) => moebelMasse(LAMPE.geometrie(a.groesse ?? 1, a)),
  baue: (ctx, a) => baueMoebel(ctx, a, LAMPE),
});

// ---------------------------------------------------------------- Toaster
const TOASTER = {
  geometrie(g) {
    const b = 0.46 * g, t = 0.3 * g, h = 0.32 * g, fuss = 0.04 * g;
    return { b, t, h, fuss, hoehe: fuss + h, gb: 0.36 * g, gh: 0.22 * g, gy: fuss + h * 0.52, gz: t / 2, hop: 0.12 * g, leine: [0, fuss + h * 0.3, t / 2] };
  },
  baue({ THREE, g, G, a, koerper }) {
    const f = hex(a.farbe, '#d9534f');
    const add = (o, x, y, z, p = koerper) => { o.position.set(x, y, z); p.add(o); return o; };
    add(kiste(G.b, G.h, G.t, f, { rund: 0.07 * g, metall: 0.25, rau: 0.35 }), 0, G.fuss + G.h / 2, 0);
    add(kiste(G.b * 0.98, 0.04 * g, G.t * 0.98, '#c8ccd4', { rund: 0.015 * g, metall: 0.6, rau: 0.3 }), 0, G.fuss + 0.02 * g, 0);
    const toasts = [];
    for (const sx of [-1, 1]) {
      add(kiste(0.08 * g, 0.012 * g, G.t * 0.7, '#2a2d36', { rau: 0.6 }), sx * 0.1 * g, G.fuss + G.h + 0.001, 0);
      const toast = new THREE.Group(); toast.position.set(sx * 0.1 * g, G.fuss + G.h - 0.12 * g, 0); koerper.add(toast);
      const brot = kiste(0.05 * g, 0.2 * g, G.t * 0.62, '#e2b46b', { rund: 0.02 * g, rau: 0.9 }); toast.add(brot);
      const kruste = kiste(0.052 * g, 0.03 * g, G.t * 0.63, '#a8692c', { rund: 0.012 * g, rau: 0.9 }); kruste.position.y = 0.09 * g; toast.add(kruste);
      toasts.push(toast);
    }
    add(kiste(0.05 * g, 0.04 * g, 0.06 * g, '#2a2d36', { rund: 0.01 * g, rau: 0.5 }), G.b / 2 + 0.02 * g, G.fuss + G.h * 0.7, 0.04 * g);
    const knopf = zylinder(0.03 * g, 0.03 * g, 0.02 * g, '#f7f7f2', { segmente: 14 }); knopf.rotation.z = PI / 2; add(knopf, G.b / 2 + 0.01 * g, G.fuss + G.h * 0.35, 0.04 * g);
    const schwanz = new THREE.Group(); schwanz.position.set(0, G.fuss + 0.05 * g, -G.t / 2); koerper.add(schwanz);
    const k1 = kiste(0.02 * g, 0.02 * g, 0.26 * g, '#2a2d36', { rau: 0.6 }); k1.position.z = -0.13 * g; schwanz.add(k1);
    const st = kiste(0.05 * g, 0.035 * g, 0.06 * g, '#f7f7f2', { rund: 0.01 * g }); st.position.z = -0.28 * g; schwanz.add(st);
    let spring = 0;
    return {
      pose({ heb, hop }) { spring = Math.max(heb, hop > 0.9 ? (hop - 0.9) * 2 : 0); for (const t of toasts) t.position.y = G.fuss + G.h - 0.12 * g + 0.16 * g * clamp(spring); },
      zeit({ wedel, schwanz: sp }) { schwanz.rotation.set(sp[0], wedel * 5 + sp[1] * 1.5, 0); },
    };
  },
};
registriereKoerper({
  name: 'toaster', aliase: ['toaster_tier', 'toaster_pet'],
  beschreibung: 'Toaster als Haustier: Gesicht vorne, hüpft und rennt, bei Freude (Arme hoch, Sprünge) springt der Toast heraus, wedelt mit dem Kabel.',
  parameter: { groesse: GROESSE, farbe: FARBE('#d9534f', 'Gehäuse'), augenfarbe: AUGEN },
  masse: (a) => moebelMasse(TOASTER.geometrie(a.groesse ?? 1, a)),
  baue: (ctx, a) => baueMoebel(ctx, a, TOASTER),
});
