// Kleidung und mehr Figur-Optionen für den Körper „mensch“ (ohne Änderung am Kern):
//   - Alter „senior“ (Oma/Opa, automatisch graue Haare) und „kleinkind“ (kleine Geschwister)
//   - „unterteil“: hose (Standard), shorts, rock, kleid, latzhose, badehose, badeanzug
//   - „beine“: Farbe der Beine unter Rock/Shorts (Standard Haut, z. B. "weiss" = Strumpfhose)
//   - „aermel“: zusätzlich „keine“ (Trägershirt)
//   - Accessoires: schal, schuerze, laborkittel, schwimmbrille, schwimmbrille_stirn, badekappe,
//     schwimmring, schwimmfluegel, kochmuetze, partyhut, zauberhut, fliege, bart, stirnband, helm,
//     katzenohren, heiligenschein, pflaster, sonnenhut, kappe_rueckwaerts
//
// Technik: Die Datei ergänzt den registrierten Körper „mensch“ (hole('koerper', 'mensch')) um
// Parameter und legt einen Schritt hinter seinen Bau: Beine, Ärmel und Oberteil werden umgefärbt
// bzw. ersetzt, Röcke hängen am Becken und schwingen mit den Beinen. Accessoires können Teile mit
// userData.anheften = 'becken' | 'arm_r' | 'arm_l' | 'bein_r' | 'bein_l' an andere Gelenke hängen
// (in deren Koordinaten gebaut) und mit userData.rock = true mit den Beinen mitschwingen lassen.

import { hole, registriereAccessoire } from '../registry.js';
import { ALTER } from '../masse.js';
import { hex, hellig, HAUT } from '../farben.js';
import { kiste, kugel, zylinder, material, gruppe, torus, canvasTextur } from '../bau.js';

const mensch = hole('koerper', 'mensch');
if (!mensch || !mensch.parameter) throw new Error('kleidung.js: Körper „mensch“ fehlt (engine/figuren.js muss zuerst geladen sein).');

// ---------------------------------------------------------------- Parameter
ALTER.senior = { koerper: 0.94, kopf: 1.0 };
ALTER.kleinkind = { koerper: 0.5, kopf: 0.78 };
const P = mensch.parameter;
for (const w of ['senior', 'kleinkind']) if (!P.alter.werte.includes(w)) P.alter.werte.push(w);
P.alter.beschreibung = 'Körpergröße/Proportionen: erwachsen ≈ 1.95 m, teen ≈ 1.7 m, kind ≈ 1.4 m, kleinkind ≈ 1.1 m (großer Kopf), senior ≈ 1.85 m (graue Haare, wenn keine Haarfarbe angegeben)';
P.haarfarbe.standard = (w) => (w && w.alter === 'senior' ? 'hellgrau' : 'dunkelbraun');
P.haarfarbe.beschreibung = 'Haarfarbe (Standard: dunkelbraun, bei „senior“ hellgrau)';
if (!P.aermel.werte.includes('keine')) P.aermel.werte.push('keine');
P.aermel.beschreibung = 'kurz, lang oder keine (ärmellos)';
P.unterteil = { typ: 'wahl', werte: ['hose', 'shorts', 'rock', 'kleid', 'latzhose', 'badehose', 'badeanzug'], standard: 'hose', beschreibung: 'hose; shorts; rock (Farbe „hose“); kleid (Farbe „oberteil“); latzhose; badehose (Oberkörper frei, barfuß); badeanzug (Farbe „oberteil“, barfuß)' };
P.beine = { typ: 'farbe', haut: true, beschreibung: 'Farbe der Beine unter Rock/Shorts/Kleid (Standard: Hautfarbe; z. B. "weiss" = Strumpfhose)' };

// ---------------------------------------------------------------- Bau-Hilfen
const geoCache = new Map();
/** Pyramidenstumpf (Rock): oben bO × tO, unten bU × tU, Höhe h; Mitte im Ursprung. */
function trapezGeo(THREE, bO, tO, bU, tU, h) {
  const key = [bO, tO, bU, tU, h].map((v) => v.toFixed(4)).join('|');
  if (geoCache.has(key)) return geoCache.get(key);
  const g = new THREE.BoxGeometry(1, h, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const oben = p.getY(i) > 0;
    p.setX(i, p.getX(i) * (oben ? bO : bU));
    p.setZ(i, p.getZ(i) * (oben ? tO : tU));
  }
  p.needsUpdate = true;
  g.computeVertexNormals();
  geoCache.set(key, g);
  return g;
}
function trapez(THREE, bO, tO, bU, tU, h, farbe, opts = {}) {
  const m = new THREE.Mesh(trapezGeo(THREE, bO, tO, bU, tU, h), opts.material || material(farbe, { rau: opts.rau ?? 0.8 }));
  m.castShadow = m.receiveShadow = true;
  return m;
}
function haengen(o, wo, rock = false) { o.userData.anheften = wo; if (rock) o.userData.rock = true; return o; }
const oben = (k) => k.mitte + k.h / 2;

// ---------------------------------------------------------------- Bau hinter dem Kern-Bau
const baueOriginal = mensch.baue;
mensch.baue = (ctx, a) => {
  const extras = [...(a.extras || [])];
  if (!extras.includes('gesichts_extras')) extras.push('gesichts_extras');
  const fig = baueOriginal(ctx, { ...a, extras });
  kleide(ctx, a, fig);
  return fig;
};

function kleide(ctx, a, fig) {
  const THREE = ctx.THREE;
  const m = fig.masse, s = m.skala;
  const G = fig.gelenke;
  const haut = hex(a.haut, '#f6d2b0', HAUT);
  const shirt = hex(a.oberteil, '#2f6fdb');
  const hose = hex(a.hose, '#22357a');
  const beine = a.beine ? hex(a.beine, haut, HAUT) : haut;
  const unterteil = a.unterteil || 'hose';
  const hautMat = material(haut, { rau: 0.6 });
  const folger = [];

  // Teile des Kern-Baus (Reihenfolge aus figuren.js: Rumpf, Gürtel, Arme, Kopf …; Bein: Hose, Schuh; Arm: Ärmel, Haut, Hand)
  const rumpf = G.koerper.children[0];
  const guertel = G.koerper.children[1];
  const ok = rumpf && rumpf.isMesh && Array.isArray(rumpf.material) && guertel && guertel.isMesh;
  if (!ok) throw new Error('kleidung.js: Aufbau des Körpers „mensch“ hat sich geändert (Rumpf/Gürtel nicht gefunden).');

  const bad = unterteil === 'badehose' || unterteil === 'badeanzug';
  // Ärmel
  if (a.aermel === 'keine' || bad) {
    for (const arm of [G.arm_r, G.arm_l]) { const aer = arm.children[0]; if (aer && aer.isMesh) aer.material = hautMat; }
  }
  // Oberkörper
  if (unterteil === 'badehose') rumpf.material = rumpf.material.map(() => hautMat);
  if (unterteil === 'badeanzug' || unterteil === 'kleid') guertel.material = material(shirt, { rau: 0.8 });
  // Beine: oberer Teil Stoff, unterer Teil Haut/Strumpf
  const Lb = m.bein.l - 0.1 * s;
  const anteil = { shorts: 0.42, badehose: 0.22, badeanzug: 0.14, rock: 0.0, kleid: 0.0 }[unterteil];
  if (anteil != null) {
    const stoff = unterteil === 'badeanzug' ? shirt : hose;
    for (const bein of [G.bein_r, G.bein_l]) {
      const alt = bein.children[0];
      if (!alt || !alt.isMesh) continue;
      bein.remove(alt);
      const Lo = Lb * anteil;
      if (Lo > 0.001) {
        const o = kiste(m.bein.b + 0.012, Lo, m.bein.t + 0.012, stoff, { rund: 0.04 * s, rau: 0.8 });
        o.position.y = -Lo / 2; bein.add(o);
      }
      const Lu = Lb - Lo + 0.01;
      const u = kiste(m.bein.b - 0.012, Lu, m.bein.t - 0.012, beine, { rund: 0.04 * s, material: beine === haut ? hautMat : undefined, rau: 0.7 });
      u.position.y = -Lo - Lu / 2 + 0.01; bein.add(u);
      if (bad) { const schuh = bein.children.find((c) => c.isMesh && c !== u && c.position.y < -m.bein.l * 0.8); if (schuh) schuh.material = hautMat; }
    }
  }
  // Rock / Kleid
  if (unterteil === 'rock' || unterteil === 'kleid') {
    const farbe = unterteil === 'kleid' ? shirt : hose;
    const h = (unterteil === 'kleid' ? 0.58 : 0.5) * m.bein.l;
    const bO = m.torso.b + 0.02 * s, tO = m.torso.t + 0.02 * s;
    const r = trapez(THREE, bO, tO, bO * 1.28, tO * 1.55, h, farbe);
    r.position.y = 0.07 * s - h / 2;
    fig.becken.add(r); folger.push(r);
  }
  // Latzhose: Latz vorne mit Trägern und Knöpfen
  if (unterteil === 'latzhose') {
    const latz = kiste(m.torso.b * 0.6, m.torso.h * 0.5, 0.03 * s, hose, { rund: 0.012 * s, rau: 0.85 });
    latz.position.set(0, m.torso.h * 0.27, m.torso.t / 2 + 0.01 * s); G.koerper.add(latz);
    for (const sx of [-1, 1]) {
      const tr = kiste(0.07 * s, m.torso.h * 0.48, 0.025 * s, hose, { rund: 0.01 * s });
      tr.position.set(sx * m.torso.b * 0.24, m.torso.h * 0.74, m.torso.t / 2 + 0.008 * s); G.koerper.add(tr);
      const tr2 = kiste(0.07 * s, m.torso.h * 0.85, 0.025 * s, hose, { rund: 0.01 * s });
      tr2.position.set(sx * m.torso.b * 0.24, m.torso.h * 0.55, -m.torso.t / 2 - 0.008 * s); G.koerper.add(tr2);
      const kn = kugel(0.028 * s, '#f2c94c', { detail: 1, metall: 0.4, rau: 0.4 });
      kn.position.set(sx * m.torso.b * 0.22, m.torso.h * 0.5, m.torso.t / 2 + 0.03 * s); G.koerper.add(kn);
    }
  }

  // Accessoire-Teile an andere Gelenke hängen
  const ziele = { becken: fig.becken, arm_r: G.arm_r, arm_l: G.arm_l, bein_r: G.bein_r, bein_l: G.bein_l, koerper: G.koerper, kopf: G.kopf };
  const umhaengen = [];
  fig.wurzel.traverse((o) => { if (o.userData && o.userData.anheften && ziele[o.userData.anheften] && o.parent !== ziele[o.userData.anheften]) umhaengen.push(o); });
  for (const o of umhaengen) { o.parent.remove(o); ziele[o.userData.anheften].add(o); }
  fig.wurzel.traverse((o) => { if (o.userData && o.userData.rock && !folger.includes(o)) folger.push(o); });

  if (folger.length) {
    for (const o of folger) { o.userData.basis_rx = o.rotation.x; o.userData.basis_sz = o.scale.z; }
    const setzePose = fig.setzePose;
    fig.setzePose = (p) => {
      setzePose(p);
      const r = p.bein_r[0], l = p.bein_l[0];
      const sitz = Math.max(0, Math.min(1, -Math.max(r, l) / 1.4));
      const vor = Math.min(0, Math.min(r, l));
      const spreiz = Math.min(1, Math.abs(r - l));
      for (const o of folger) {
        o.rotation.x = o.userData.basis_rx + vor * (0.62 + 0.3 * sitz);
        o.scale.z = o.userData.basis_sz * (1 + 0.3 * spreiz * (1 - sitz));
      }
    };
  }
}

// ---------------------------------------------------------------- Accessoires
function augenPos(k) { return { x: (92 / 512) * k.gesicht.b, y: k.mitte + ((256 - 236) / 512) * k.gesicht.h, z: k.gesicht.z }; }
const acc = (e) => registriereAccessoire(e);

acc({ name: 'schal', ort: 'koerper', beschreibung: 'Dicker Schal um den Hals mit zwei Enden vorne (Farbe: extra_farbe).', baue: (c, o) => {
  const m = o.masse, s = m.skala, f = o.farbe;
  const ring = kiste(m.torso.b * 0.66, 0.13 * s, m.torso.t + 0.09 * s, f, { rund: 0.05 * s, rau: 0.95 });
  ring.position.set(0, m.torso.h - 0.012 * s, 0);
  const e1 = kiste(0.14 * s, 0.38 * s, 0.05 * s, f, { rund: 0.02 * s, rau: 0.95 });
  e1.position.set(0.1 * s, m.torso.h - 0.22 * s, m.torso.t / 2 + 0.045 * s); e1.rotation.z = 0.08;
  const e2 = kiste(0.13 * s, 0.28 * s, 0.045 * s, hellig(f, -0.12), { rund: 0.02 * s, rau: 0.95 });
  e2.position.set(0.19 * s, m.torso.h - 0.17 * s, m.torso.t / 2 + 0.03 * s); e2.rotation.z = 0.18;
  const teile = [ring, e1, e2];
  for (let i = 0; i < 3; i++) { const st = kiste(0.145 * s, 0.03 * s, 0.055 * s, hellig(f, 0.45), { rau: 0.95 }); st.position.set(0.1 * s + 0.006 * s * i, m.torso.h - 0.33 * s + i * 0.07 * s, m.torso.t / 2 + 0.046 * s); st.rotation.z = 0.08; teile.push(st); }
  return gruppe(teile);
} });

acc({ name: 'schuerze', ort: 'koerper', beschreibung: 'Schürze mit Latz, Bändern und Tasche (Farbe: extra_farbe – "weiss" für Köche).', baue: (c, o) => {
  const m = o.masse, s = m.skala, f = o.farbe;
  const latz = kiste(m.torso.b * 0.58, m.torso.h * 0.52, 0.024 * s, f, { rund: 0.01 * s, rau: 0.9 });
  latz.position.set(0, m.torso.h * 0.5, m.torso.t / 2 + 0.012 * s);
  const band = kiste(m.torso.b + 0.02 * s, 0.05 * s, m.torso.t + 0.02 * s, f, { rau: 0.9 });
  band.position.set(0, 0.12 * s, 0);
  const teile = [latz, band];
  for (const sx of [-1, 1]) { const h = kiste(0.035 * s, m.torso.h * 0.26, 0.02 * s, f, { rau: 0.9 }); h.position.set(sx * m.torso.b * 0.2, m.torso.h * 0.86, m.torso.t / 2 + 0.012 * s); h.rotation.z = sx * 0.25; teile.push(h); }
  const tasche = kiste(m.torso.b * 0.26, m.torso.h * 0.16, 0.03 * s, hellig(f, -0.15), { rund: 0.008 * s, rau: 0.9 });
  tasche.position.set(-m.torso.b * 0.12, m.torso.h * 0.42, m.torso.t / 2 + 0.022 * s); teile.push(tasche);
  const h = 0.55 * m.bein.l + 0.08 * s;
  const unten = trapez(c.THREE, m.torso.b * 0.72, 0.024 * s, m.torso.b * 0.82, 0.024 * s, h, f, { rau: 0.9 });
  unten.position.set(0, 0.1 * s - h / 2, m.torso.t / 2 + 0.03 * s);
  const unterG = new c.THREE.Group(); unterG.add(unten); haengen(unterG, 'becken', true); teile.push(unterG);
  return gruppe(teile);
} });

acc({ name: 'laborkittel', ort: 'koerper', beschreibung: 'Weißer Laborkittel (Forscher, Ärztin) mit langen Ärmeln, Kragen und Stift in der Brusttasche.', baue: (c, o) => {
  const m = o.masse, s = m.skala, W = '#f3f5f7';
  const mat = material(W, { rau: 0.85 });
  const spalt = 0.045 * s;
  const breite = m.torso.b / 2 + 0.01 * s - spalt;
  const teile = [];
  for (const sx of [-1, 1]) {
    const p = kiste(breite, m.torso.h + 0.014 * s, m.torso.t + 0.03 * s, W, { rund: 0.02 * s, material: mat });
    p.position.set(sx * (spalt + breite / 2), m.torso.h / 2, 0); teile.push(p);
    const k = kiste(0.1 * s, 0.17 * s, 0.025 * s, W, { material: mat }); k.position.set(sx * 0.075 * s, m.torso.h - 0.09 * s, m.torso.t / 2 + 0.022 * s); k.rotation.z = sx * 0.38; teile.push(k);
    // Ärmel
    const L = m.arm.l - 0.09 * s;
    const ae = kiste(m.arm.b + 0.026 * s, L, m.arm.t + 0.026 * s, W, { rund: 0.035 * s, material: mat });
    ae.position.set(0, 0.06 * s - L / 2, 0);
    const ag = new c.THREE.Group(); ag.add(ae); haengen(ag, sx < 0 ? 'arm_r' : 'arm_l'); teile.push(ag);
    // Kittel unten (zwei Bahnen, schwingen mit)
    const h = 0.56 * m.bein.l;
    const bahn = trapez(c.THREE, breite + 0.012 * s, m.torso.t + 0.04 * s, (breite + 0.012 * s) * 1.12, (m.torso.t + 0.04 * s) * 1.18, h, W, { material: mat });
    bahn.position.set(sx * (spalt + breite / 2), 0.02 * s - h / 2, 0);
    const bg = new c.THREE.Group(); bg.add(bahn); haengen(bg, 'becken', true); teile.push(bg);
  }
  const ruecken = kiste(2 * spalt + 0.02 * s, m.torso.h + 0.014 * s, 0.02 * s, W, { material: mat });
  ruecken.position.set(0, m.torso.h / 2, -m.torso.t / 2 - 0.012 * s); teile.push(ruecken);
  const tasche = kiste(0.13 * s, 0.1 * s, 0.02 * s, '#dfe3e8', { rau: 0.85 }); tasche.position.set(0.19 * s, m.torso.h * 0.62, m.torso.t / 2 + 0.022 * s); teile.push(tasche);
  const stift = kiste(0.022 * s, 0.1 * s, 0.022 * s, '#2f6fdb', { rau: 0.5 }); stift.position.set(0.22 * s, m.torso.h * 0.62 + 0.06 * s, m.torso.t / 2 + 0.02 * s); teile.push(stift);
  return gruppe(teile);
} });

function schwimmbrille(c, o, stirn) {
  const k = o.kopf, p = augenPos(k), kk = c.skala || 1;
  const g = new c.THREE.Group();
  const rahmenMat = material(o.farbe, { rau: 0.35 });
  const glasMat = material(stirn ? hellig(o.farbe, 0.3) : '#9fe0ff', { deckkraft: stirn ? 0.75 : 0.3, rau: 0.1, eigen: true });
  glasMat.depthWrite = false;
  for (const sx of [-1, 1]) {
    const ring = torus(0.064 * kk, 0.017 * kk, o.farbe, { material: rahmenMat }); ring.scale.set(1.18, 1, 1.6); ring.position.set(sx * p.x, p.y, p.z + 0.035); g.add(ring);
    const glas = new c.THREE.Mesh(new c.THREE.CircleGeometry(0.064 * kk, 24), glasMat);
    glas.scale.set(1.18, 1, 1); glas.position.set(sx * p.x, p.y, p.z + 0.04); glas.renderOrder = 3; glas.userData.keine_verdeckung = true; g.add(glas);
  }
  const steg = kiste(2 * p.x - 0.15 * kk, 0.022 * kk, 0.022 * kk, o.farbe, { material: rahmenMat }); steg.position.set(0, p.y, p.z + 0.035); g.add(steg);
  const band = '#2a2d36';
  for (const sx of [-1, 1]) {
    const v = kiste(k.b / 2 - p.x - 0.05 * kk, 0.03 * kk, 0.02, band, { rau: 0.6 }); v.position.set(sx * (p.x + 0.07 * kk + (k.b / 2 - p.x - 0.05 * kk) / 2), p.y, p.z + 0.02); g.add(v);
    const sd = kiste(0.02, 0.03 * kk, k.t * 0.98, band, { rau: 0.6 }); sd.position.set(sx * (k.b / 2 + 0.012), p.y, 0); g.add(sd);
  }
  const hi = kiste(k.b + 0.044, 0.03 * kk, 0.02, band, { rau: 0.6 }); hi.position.set(0, p.y, -k.t / 2 - 0.012); g.add(hi);
  if (stirn) { g.position.set(0, 0.17 * kk, 0.012); g.rotation.x = -0.12; }
  return g;
}
acc({ name: 'schwimmbrille', ort: 'kopf', beschreibung: 'Schwimmbrille über den Augen mit Gummiband (Rahmenfarbe: extra_farbe, Gläser getönt).', baue: (c, o) => schwimmbrille(c, o, false) });
acc({ name: 'schwimmbrille_stirn', ort: 'kopf', beschreibung: 'Schwimmbrille hochgeschoben auf der Stirn – lässig, Augen frei (Farbe: extra_farbe).', baue: (c, o) => schwimmbrille(c, o, true) });

acc({ name: 'badekappe', ort: 'kopf', beschreibung: 'Glatte Badekappe mit Streifen (Farbe: extra_farbe).', baue: (c, o) => {
  const k = o.kopf, kk = c.skala || 1, f = o.farbe;
  const mat = material(f, { rau: 0.3 });
  const a = kiste(k.b + 0.05, 0.15 * kk, k.t + 0.05, f, { rund: 0.065 * kk, material: mat }); a.position.set(0, oben(k) - 0.005, 0);
  const b = kiste(k.b + 0.05, 0.17 * kk, k.t * 0.62, f, { rund: 0.05 * kk, material: mat }); b.position.set(0, oben(k) - 0.15 * kk, -k.t * 0.2);
  const st = kiste(0.07 * kk, 0.152 * kk, k.t + 0.056, '#f7f7f2', { rund: 0.02 * kk, rau: 0.3 }); st.position.set(0, oben(k) - 0.004, 0);
  return gruppe(a, b, st);
} });

acc({ name: 'schwimmring', ort: 'koerper', beschreibung: 'Rot-weißer Schwimmring um den Bauch (Farbe: extra_farbe).', baue: (c, o) => {
  const m = o.masse, s = m.skala;
  const tex = canvasTextur(`schwimmring|${o.farbe}`, 512, 64, (x, b, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#f7f7f2' : o.farbe; x.fillRect((i * b) / 8, 0, b / 8 + 1, h); } });
  const R = m.torso.b / 2 + 0.11 * s, r = 0.1 * s;
  const ring = new c.THREE.Mesh(new c.THREE.TorusGeometry(R, r, 14, 36), material('#ffffff', { map: tex, rau: 0.35 }));
  ring.castShadow = ring.receiveShadow = true;
  ring.rotation.x = Math.PI / 2; ring.scale.set(1, (m.torso.t / 2 + 0.11 * s) / R, 1); ring.position.y = 0.08 * s;
  const g = new c.THREE.Group(); g.add(ring); haengen(g, 'becken');
  return g;
} });

acc({ name: 'schwimmfluegel', ort: 'koerper', beschreibung: 'Aufblasbare Schwimmflügel an beiden Oberarmen (Farbe: extra_farbe, z. B. "orange").', baue: (c, o) => {
  const m = o.masse, s = m.skala;
  const teile = [];
  for (const wo of ['arm_r', 'arm_l']) {
    const z = zylinder(m.arm.b * 0.78, m.arm.b * 0.78, 0.17 * s, o.farbe, { segmente: 20, rau: 0.3 });
    z.position.set(0, -0.2 * s, 0);
    const r1 = zylinder(m.arm.b * 0.8, m.arm.b * 0.8, 0.03 * s, hellig(o.farbe, -0.2), { segmente: 20, rau: 0.3 }); r1.position.set(0, -0.2 * s, 0);
    const g = new c.THREE.Group(); g.add(z, r1); haengen(g, wo); teile.push(g);
  }
  return gruppe(teile);
} });

acc({ name: 'kochmuetze', ort: 'kopf', beschreibung: 'Weiße Kochmütze (Bäcker, Köchin).', baue: (c, o) => {
  const k = o.kopf, kk = c.skala || 1, W = '#f7f7f2';
  const band = zylinder(k.b * 0.5, k.b * 0.5, 0.13 * kk, W, { segmente: 24, rau: 0.9 }); band.position.set(0, oben(k) + 0.05 * kk, 0);
  const puff = zylinder(0.32 * kk, 0.27 * kk, 0.22 * kk, W, { segmente: 24, rau: 0.95 }); puff.position.set(0, oben(k) + 0.21 * kk, 0);
  const teile = [band, puff];
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const b = kugel(0.13 * kk, W, { detail: 2, rau: 0.95, flach: false }); b.position.set(Math.cos(a) * 0.16 * kk, oben(k) + 0.33 * kk, Math.sin(a) * 0.16 * kk); teile.push(b); }
  return gruppe(teile);
} });

acc({ name: 'partyhut', ort: 'kopf', beschreibung: 'Spitzer Partyhut mit Streifen und Bommel (Farbe: extra_farbe).', baue: (c, o) => {
  const k = o.kopf, kk = c.skala || 1;
  const tex = canvasTextur(`partyhut|${o.farbe}`, 256, 256, (x, b, h) => { x.fillStyle = o.farbe; x.fillRect(0, 0, b, h); x.fillStyle = '#ffe15a'; for (let i = -4; i < 8; i++) { x.beginPath(); x.moveTo(i * 40, h); x.lineTo(i * 40 + 18, h); x.lineTo(i * 40 + 98, 0); x.lineTo(i * 40 + 80, 0); x.closePath(); x.fill(); } });
  const kegel = new c.THREE.Mesh(new c.THREE.ConeGeometry(0.16 * kk, 0.38 * kk, 24), material('#ffffff', { map: tex, rau: 0.6 }));
  kegel.castShadow = true;
  const bommel = kugel(0.055 * kk, '#ffffff', { detail: 1, rau: 1 }); bommel.position.y = 0.2 * kk;
  const g = new c.THREE.Group(); g.add(kegel, bommel);
  g.position.set(0.05 * kk, oben(k) + 0.17 * kk, -0.02); g.rotation.z = -0.2;
  return g;
} });

acc({ name: 'zauberhut', ort: 'kopf', beschreibung: 'Spitzer Zauberhut mit breiter Krempe und Sternen (Farbe: extra_farbe, z. B. "lila").', baue: (c, o) => {
  const k = o.kopf, kk = c.skala || 1;
  const tex = canvasTextur(`zauberhut|${o.farbe}`, 256, 256, (x, b, h) => {
    x.fillStyle = o.farbe; x.fillRect(0, 0, b, h); x.fillStyle = '#ffd23f';
    for (const [sx, sy, r] of [[40, 200, 18], [150, 150, 14], [90, 80, 11], [210, 60, 12], [200, 220, 16]]) { x.beginPath(); for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * 0.45 : r; const a = -Math.PI / 2 + (i * Math.PI) / 5; if (i) x.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); else x.moveTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); } x.closePath(); x.fill(); }
  });
  const mat = material('#ffffff', { map: tex, rau: 0.7 });
  const krempe = zylinder(0.45 * kk, 0.45 * kk, 0.03 * kk, o.farbe, { segmente: 32, rau: 0.7 }); krempe.position.set(0, oben(k) + 0.012, 0);
  const kegel = new c.THREE.Mesh(new c.THREE.ConeGeometry(0.25 * kk, 0.58 * kk, 28), mat); kegel.castShadow = true;
  kegel.position.set(0, oben(k) + 0.3 * kk, -0.02); kegel.rotation.x = -0.1;
  return gruppe(krempe, kegel);
} });

acc({ name: 'riesenhut', ort: 'kopf', beschreibung: 'Übertrieben großer, hoher Hut mit breiter Krempe, gelbem Band und weißer Blume (Farbe: extra_farbe, z. B. "rot").', baue: (c, o) => {
  const k = o.kopf, kk = c.skala || 1, y = oben(k);
  const krempe = zylinder(0.6 * kk, 0.6 * kk, 0.045 * kk, o.farbe, { segmente: 40, rau: 0.6 }); krempe.position.set(0, y + 0.02 * kk, 0);
  const rohr = zylinder(0.36 * kk, 0.4 * kk, 0.56 * kk, o.farbe, { segmente: 36, rau: 0.6 }); rohr.position.set(0, y + 0.31 * kk, 0);
  const band = zylinder(0.41 * kk, 0.415 * kk, 0.12 * kk, '#ffd23a', { segmente: 36, rau: 0.6 }); band.position.set(0, y + 0.1 * kk, 0);
  const teile = [krempe, rohr, band];
  for (let i = 0; i < 5; i++) { const b = kugel(0.075 * kk, '#ffffff', { detail: 1, rau: 0.8 }); b.position.set((0.15 + 0.09 * Math.cos(i * 1.257)) * kk, y + (0.24 + 0.09 * Math.sin(i * 1.257)) * kk, 0.38 * kk); teile.push(b); }
  const m = kugel(0.06 * kk, '#ff9a3a', { detail: 1, rau: 0.8 }); m.position.set(0.15 * kk, y + 0.24 * kk, 0.42 * kk); teile.push(m);
  return gruppe(teile);
} });

acc({ name: 'stubenfliege', ort: 'kopf', beschreibung: 'Kleine Stubenfliege, die oben auf dem Kopf sitzt (versteckter Hinweis).', baue: (c, o) => {
  const k = o.kopf, kk = c.skala || 1, g = new c.THREE.Group();
  const leib = kugel(0.06 * kk, '#2a3050', { detail: 2, rau: 0.5 }); leib.scale.set(1.5, 0.9, 1); leib.position.set(0, 0.055 * kk, 0);
  const kopf = kugel(0.045 * kk, '#4a5480', { detail: 2, rau: 0.5 }); kopf.position.set(0.1 * kk, 0.065 * kk, 0);
  g.add(leib, kopf); for (const z of [-1, 1]) { const a = kugel(0.026 * kk, '#ff4a5a', { detail: 1 }); a.position.set(0.125 * kk, 0.085 * kk, z * 0.026 * kk); g.add(a); const f = kugel(0.06 * kk, '#d8f0ff', { detail: 1, rau: 0.3 }); f.scale.set(1.4, 0.12, 0.6); f.position.set(-0.06 * kk, 0.115 * kk, z * 0.05 * kk); f.rotation.y = z * 0.4; g.add(f); }
  g.position.set(0.06 * kk, oben(k), 0.12 * kk); return g;
} });

acc({ name: 'waescheklammer', ort: 'kopf', beschreibung: 'Wäscheklammer auf der Nase (gelb).', baue: (c, o) => {
  const k = o.kopf, kk = c.skala || 1, g = new c.THREE.Group(), f = '#ffc93a';
  for (const v of [-1, 1]) { const a = kiste(0.045 * kk, 0.17 * kk, 0.09 * kk, f, { rund: 0.012 * kk, rau: 0.5 }); a.position.set(v * 0.03 * kk, 0, 0); a.rotation.z = v * -0.16; g.add(a); }
  const r = kiste(0.1 * kk, 0.028 * kk, 0.1 * kk, '#8a94a4', { rund: 0.01 * kk, rau: 0.4 }); r.position.set(0, 0.02 * kk, 0); g.add(r);
  g.position.set(0, oben(k) - k.h * 0.47, k.t / 2 + 0.06 * kk); return g;
} });

acc({ name: 'lampenschirm', ort: 'kopf', beschreibung: 'Lampenschirm als Hut, gelb mit pinken Fransen.', baue: (c, o) => {
  const k = o.kopf, kk = c.skala || 1, y = oben(k), teile = [];
  const s = zylinder(0.24 * kk, 0.46 * kk, 0.5 * kk, '#ffe48a', { segmente: 36, rau: 0.8 }); s.position.set(0, y + 0.2 * kk, 0); teile.push(s);
  for (const [r, h] of [[0.47, -0.04], [0.25, 0.44]]) { const b = zylinder(r * kk, r * kk, 0.05 * kk, '#ff4aa0', { segmente: 36, rau: 0.8 }); b.position.set(0, y + h * kk, 0); teile.push(b); }
  for (let i = 0; i < 18; i++) { const a = i * 0.349, b = kugel(0.035 * kk, '#ff4aa0', { detail: 1, rau: 0.8 }); b.position.set(0.46 * kk * Math.cos(a), y - 0.1 * kk, 0.46 * kk * Math.sin(a)); teile.push(b); }
  return gruppe(teile);
} });

acc({ name: 'wuerfelkette', ort: 'koerper', beschreibung: 'Kette aus braunen Würfeln um den Hals.', baue: (c, o) => {
  const m = o.masse, s = m.skala, teile = [], n = 9, B = m.torso.b * 0.36;
  for (let i = 0; i < n; i++) { const a = -1.35 + 2.7 * i / (n - 1), gr = i === 4 ? 0.17 : 0.11, q = kiste(gr * s, gr * s, gr * s, ['#8a5a34', '#a87448', '#7c4e2c'][i % 3], { rund: 0.012 * s, rau: 0.6 }); q.position.set(B * Math.sin(a), m.torso.h - 0.03 * s - 0.26 * s * Math.cos(a), m.torso.t / 2 + 0.06 * s); q.rotation.z = a * 0.5; teile.push(q); }
  return gruppe(teile);
} });

acc({ name: 'fliege', ort: 'koerper', beschreibung: 'Fliege am Kragen (Farbe: extra_farbe).', baue: (c, o) => {
  const m = o.masse, s = m.skala, f = o.farbe;
  const teile = [];
  for (const sx of [-1, 1]) { const f1 = kiste(0.1 * s, 0.085 * s, 0.035 * s, f, { rund: 0.015 * s }); f1.position.set(sx * 0.055 * s, m.torso.h - 0.06 * s, m.torso.t / 2 + 0.02 * s); f1.rotation.z = sx * 0.3; teile.push(f1); }
  const kn = kiste(0.04 * s, 0.05 * s, 0.045 * s, hellig(f, -0.2), { rund: 0.01 * s }); kn.position.set(0, m.torso.h - 0.06 * s, m.torso.t / 2 + 0.026 * s); teile.push(kn);
  return gruppe(teile);
} });

acc({ name: 'bart', ort: 'kopf', beschreibung: 'Rauschebart unter dem Mund (Haarfarbe) – Opa, Zwerg, Weihnachtsmann.', baue: (c, o) => {
  const k = o.kopf, kk = c.skala || 1, f = o.haarfarbe || '#f2f2f2';
  const yTop = k.mitte - 0.37 * k.h, hb = 0.3 * kk;
  const b = kiste(k.b * 0.8, hb, 0.13 * kk, f, { rund: 0.05 * kk, rau: 0.95 }); b.position.set(0, yTop - hb / 2, k.t / 2 - 0.015);
  const spitze = kiste(k.b * 0.45, 0.12 * kk, 0.11 * kk, f, { rund: 0.04 * kk, rau: 0.95 }); spitze.position.set(0, yTop - hb - 0.04 * kk, k.t / 2 - 0.02);
  const teile = [b, spitze];
  for (const sx of [-1, 1]) { const sb = kiste(0.07 * kk, 0.3 * k.h, k.t * 0.42, f, { rund: 0.025 * kk, rau: 0.95 }); sb.position.set(sx * (k.b / 2 - 0.015), k.mitte - 0.12 * k.h, k.t * 0.18); teile.push(sb); }
  return gruppe(teile);
} });

acc({ name: 'stirnband', ort: 'kopf', beschreibung: 'Sport-Stirnband (Farbe: extra_farbe).', baue: (c, o) => {
  const k = o.kopf, kk = c.skala || 1, f = o.farbe;
  const y = k.mitte + 0.31 * k.h;
  const v = kiste(k.b + 0.03, 0.07 * kk, 0.035, f, { rund: 0.015, rau: 0.95 }); v.position.set(0, y, k.t / 2 + 0.006);
  const h = kiste(k.b + 0.03, 0.07 * kk, 0.035, f, { rund: 0.015, rau: 0.95 }); h.position.set(0, y, -k.t / 2 - 0.006);
  const teile = [v, h];
  for (const sx of [-1, 1]) { const sd = kiste(0.035, 0.07 * kk, k.t + 0.03, f, { rund: 0.015, rau: 0.95 }); sd.position.set(sx * (k.b / 2 + 0.006), y, 0); teile.push(sd); }
  const st = kiste(0.12 * kk, 0.072 * kk, 0.037, '#f7f7f2', { rund: 0.01 }); st.position.set(0, y, k.t / 2 + 0.008); teile.push(st);
  return gruppe(teile);
} });

acc({ name: 'helm', ort: 'kopf', beschreibung: 'Fahrradhelm mit Lüftungsschlitzen und Schirm (Farbe: extra_farbe).', baue: (c, o) => {
  const k = o.kopf, kk = c.skala || 1, f = o.farbe;
  const schale = kiste(k.b + 0.1 * kk, 0.2 * kk, k.t + 0.12 * kk, f, { rund: 0.08 * kk, rau: 0.35 }); schale.position.set(0, oben(k) + 0.025 * kk, -0.02);
  const teile = [schale];
  for (const sx of [-1, 0, 1]) { const sl = kiste(0.04 * kk, 0.03 * kk, k.t * 0.75, '#2a2d36', { rau: 0.6 }); sl.position.set(sx * 0.13 * kk, oben(k) + 0.122 * kk, -0.03); teile.push(sl); }
  const schirm = kiste(k.b * 0.72, 0.025 * kk, 0.09 * kk, hellig(f, -0.25), { rund: 0.01 }); schirm.position.set(0, oben(k) - 0.055 * kk, k.t / 2 + 0.07 * kk); schirm.rotation.x = 0.15; teile.push(schirm);
  return gruppe(teile);
} });

acc({ name: 'katzenohren', ort: 'kopf', beschreibung: 'Haarreif mit Katzenohren (Farbe: extra_farbe, innen rosa).', baue: (c, o) => {
  const k = o.kopf, kk = c.skala || 1, f = o.farbe;
  const band = kiste(k.b + 0.03, 0.03 * kk, 0.05 * kk, f, { rund: 0.012 }); band.position.set(0, oben(k) + 0.012, 0.04 * kk);
  const teile = [band];
  for (const sx of [-1, 1]) {
    const ohr = new c.THREE.Mesh(new c.THREE.ConeGeometry(0.1 * kk, 0.17 * kk, 4), material(f, { rau: 0.8 })); ohr.castShadow = true;
    ohr.position.set(sx * k.b * 0.3, oben(k) + 0.085 * kk, 0.03 * kk); ohr.rotation.set(0, Math.PI / 4, sx * -0.2); teile.push(ohr);
    const innen = new c.THREE.Mesh(new c.THREE.ConeGeometry(0.06 * kk, 0.11 * kk, 4), material('#f6a5c0', { rau: 0.8 }));
    innen.position.set(sx * k.b * 0.3, oben(k) + 0.075 * kk, 0.07 * kk); innen.rotation.set(0, Math.PI / 4, sx * -0.2); teile.push(innen);
  }
  return gruppe(teile);
} });

acc({ name: 'heiligenschein', ort: 'kopf', beschreibung: 'Leuchtender goldener Heiligenschein über dem Kopf („Ich war’s nicht!“).', baue: (c, o) => {
  const k = o.kopf, kk = c.skala || 1;
  const r = torus(0.2 * kk, 0.024 * kk, '#ffd75a', { material: material('#ffd75a', { leuchten: 1.4, rau: 0.3, metall: 0.3 }) });
  r.rotation.x = Math.PI / 2; r.position.set(0, oben(k) + 0.22 * kk, 0); r.castShadow = false;
  return r;
} });

acc({ name: 'pflaster', ort: 'gesicht', beschreibung: 'Pflaster auf der Wange (nach einem Sturz).', zeichne: (x) => {
  x.save(); x.translate(380, 300); x.rotate(-0.55);
  x.fillStyle = '#f0c79b'; x.strokeStyle = '#c99a6b'; x.lineWidth = 3;
  x.beginPath(); x.roundRect(-46, -16, 92, 32, 14); x.fill(); x.stroke();
  x.fillStyle = '#e2b07d'; x.fillRect(-14, -14, 28, 28);
  x.fillStyle = '#c99a6b'; for (const [px, py] of [[-32, -6], [-24, 6], [24, -6], [32, 6]]) { x.beginPath(); x.arc(px, py, 2.5, 0, 7); x.fill(); }
  x.restore();
} });

acc({ name: 'sonnenhut', ort: 'kopf', beschreibung: 'Strohhut mit breiter Krempe und Band (Bandfarbe: extra_farbe) – Sommer, Strand, Garten.', baue: (c, o) => {
  const k = o.kopf, kk = c.skala || 1, stroh = '#e6c66e';
  const krempe = zylinder(0.52 * kk, 0.52 * kk, 0.025 * kk, stroh, { segmente: 36, rau: 0.95 }); krempe.position.set(0, oben(k) + 0.005, 0); krempe.castShadow = false;
  const krone = zylinder(0.3 * kk, 0.32 * kk, 0.17 * kk, stroh, { segmente: 32, rau: 0.95 }); krone.position.set(0, oben(k) + 0.09 * kk, 0);
  const band = zylinder(0.325 * kk, 0.33 * kk, 0.05 * kk, o.farbe, { segmente: 32 }); band.position.set(0, oben(k) + 0.04 * kk, 0);
  return gruppe(krempe, krone, band);
} });

acc({ name: 'kappe_rueckwaerts', ort: 'kopf', beschreibung: 'Baseballkappe verkehrt herum, Schirm hinten (Farbe: extra_farbe).', baue: (c, o) => {
  const k = o.kopf;
  const m = kiste(k.b + 0.05, 0.14, k.t + 0.05, o.farbe, { rund: 0.06, rau: 0.8 }); m.position.set(0, oben(k) + 0.03, 0);
  const sch = kiste(k.b * 0.85, 0.025, 0.2, hellig(o.farbe, -0.15), { rund: 0.01 }); sch.position.set(0, oben(k) - 0.025, -k.t / 2 - 0.09);
  return gruppe(m, sch);
} });
/** Dicker Schnauzer als Körper vor dem Gesicht: bleibt auch unter einer Brille gut sichtbar. */
acc({ name: 'dickbart', ort: 'gesicht', beschreibung: 'Dicker runder Schnauzer (3D, extra gut sichtbar, auch unter der Brille), Farbe = haarfarbe.', baue: (c, o) => {
  const k = o.kopf, y = k.mitte - k.h * 0.125, z = k.t / 2 + 0.03;
  return gruppe([-1, 1].map((v) => { const m = kugel(0.1, o.haarfarbe, {}); m.scale.set(k.b * 1.9, 0.62, 0.5); m.position.set(v * k.b * 0.15, y, z); m.rotation.z = -v * 0.28; return m; }));
} });
acc({ name: 'zwei_zaehne', ort: 'gesicht', beschreibung: 'Zwei große weiße Vorderzähne unter dem Bart.', baue: (c, o) => {
  const k = o.kopf; return gruppe([-1, 1].map((v) => { const m = kiste(k.b * 0.085, k.h * 0.15, 0.03, '#ffffff', { rund: 0.01 }); m.position.set(v * k.b * 0.05, k.mitte - k.h * 0.25, k.t / 2 + 0.02); return m; }));
} });

acc({ name: 'tomatenbauch', ort: 'koerper', beschreibung: 'Tomaten-Kostüm: große rote Kugel um den Bauch.', baue: (c, o) => {
  const m = o.masse, b = kugel(1, '#ff3a2e', { rau: 0.35, ikosaeder: false }), l = kugel(0.12, '#ffd0c8', { ikosaeder: false }); b.scale.set(m.torso.b * 0.92, m.torso.h * 0.74, m.torso.t * 1.35); b.position.set(0, m.torso.h * 0.42, 0); l.scale.set(1.2, 1.7, 0.4); l.position.set(-m.torso.b * 0.38, m.torso.h * 0.66, m.torso.t * 1.1); l.rotation.z = -0.5; return gruppe([b, l]);
} });
acc({ name: 'tomatenblatt', ort: 'kopf', beschreibung: 'Grüner Tomaten-Stern mit Stiel auf dem Kopf.', baue: (c, o) => {
  const k = o.kopf, y = oben(k), T = [zylinder(0.035, 0.05, 0.22, '#2a8a3a', { segmente: 12 })]; T[0].position.set(0, y + 0.12, 0); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, m = kugel(1, '#3cb84a', {}); m.scale.set(k.b * 0.42, 0.035, k.b * 0.13); m.position.set(Math.cos(a) * k.b * 0.33, y + 0.02, Math.sin(a) * k.b * 0.33); m.rotation.y = -a; T.push(m); } return gruppe(T);
} });
acc({ name: 'gurkenscheibe', ort: 'kopf', beschreibung: 'Gurken-Kostüm: große Gurkenscheibe hinter dem Kopf.', baue: (c, o) => {
  const k = o.kopf, r = k.b * 1.02, a = zylinder(r, r, 0.09, '#2a9a4a', { segmente: 44 }), b = zylinder(r * 0.88, r * 0.88, 0.1, '#d8f8a8', { segmente: 44 }), T = [a, b]; for (const m of T) { m.rotation.x = Math.PI / 2; m.position.set(0, k.mitte, -k.t * 0.3); } for (let i = 0; i < 10; i++) { const w = i * Math.PI / 5, q = kugel(1, '#f6ffe0', {}); q.scale.set(0.03, 0.06, 0.02); q.position.set(Math.cos(w) * r * 0.76, k.mitte + Math.sin(w) * r * 0.76, -k.t * 0.3 + 0.055); q.rotation.z = w - Math.PI / 2; T.push(q); } return gruppe(T);
} });
