// Körper „einhorn“ für Film 013 (auch sonst nutzbar): riesiges rosa Klötzchen-Einhorn zum Reiten – goldenes
// Spiral-Horn, Regenbogen-Mähne und -Schweif, goldene Hufe, große Glitzeraugen mit Wimpern, Sattel. Mit
// "reiter": {…Aussehen eines Menschen…} sitzt eine Figur fest im Sattel und reitet mit (wippt im Galopp mit,
// jubelt/winkt/hält sich fest, eigener Gesichtsausdruck) – sie ist Teil des Einhorns und braucht keine Aktionen.
//
// Ursprung = Boden unter dem Sattel (Mitte des Körpers); Kopf ≈ 1 m davor. Mit Reiterin zielt die Kamera
// (nah/gross) auf deren Kopf, ohne auf den Kopf des Einhorns – für Großaufnahmen des Einhorn-Kopfs ohne
// Reiterin eine freie Kamera (pos/blick) nehmen. Gehen = Schritt, Rennen = Galopp wie ein Schaukelpferd.
//
// Beispiel: "einhorn": { "koerper": "einhorn", "reiter": { "alter": "kind", "haare": "hochzopf", "haarfarbe": "#f2c14e",
//           "oberteil": "tuerkis", "hose": "lila" }, "reiter_ausdruck": "jubel", "reiter_pose": "jubeln" }

import { registriereKoerper, hole } from '../registry.js';
import { hex, hellig, HAUT } from '../farben.js';
import { kiste, kugel, zylinder, torus, material, canvasTextur } from '../bau.js';
import { braueFarbe, ausdruckWerte, mischeGesicht } from '../gesicht.js';
import { mitStandards } from '../schema.js';
import { gesichtsEbene } from './gesicht_extra.js';
import { symbolGruppe, masseObjekt, anker, clamp, zahlAus } from './koerper_werkzeug.js';

const PI = Math.PI;
const REGENBOGEN = ['#ff5a7a', '#ff9f43', '#ffd84a', '#6fdc7a', '#5ec8ff', '#a77bff'];

// ---------------------------------------------------------------- Maße
const E = { L0: 1.0, B: 0.66, H: 0.64, L: 1.5, beinB: 0.2, beinT: 0.22 };
const HALS_L = 0.66, HALS_W = 0.62;     // Halslänge (bis zum Kopf) und Neigung nach vorn (rad)
const SATTEL_Z = -0.2;                // Sattel/Reiterin etwas hinter der Mitte
function geo(g) {
  const L0 = E.L0 * g, B = E.B * g, H = E.H * g, L = E.L * g;
  const rumpfY = L0 + H / 2 - 0.06 * g;               // Mitte des Rumpfs über dem Boden
  const sattel = rumpfY + H / 2 + 0.045 * g;           // Oberkante des Sattels
  // Hals: Drehpunkt vorn oben am Rumpf, 0.55 rad nach vorn gekippt, 0.9 m lang; Kopf oben drauf
  const halsY = rumpfY + H / 2 - 0.14 * g, halsZ = L / 2 - 0.1 * g;
  const kopfY = halsY + HALS_L * g * Math.cos(HALS_W), kopfZ = halsZ + HALS_L * g * Math.sin(HALS_W);
  return { L0, B, H, L, rumpfY, sattel, halsY, halsZ, kopfY: kopfY + 0.12 * g, kopfZ: kopfZ + 0.22 * g, hornTop: kopfY + 0.8 * g };
}

const mensch = () => hole('koerper', 'mensch');
/** Aussehen der Reiterin mit Standardwerten und Farben als Hex (wie die Besetzung im Prüfer). */
const reiterKoerper = (r) => hole('koerper', (r && r.koerper) || 'mensch');
function reiterAussehen(r) {
  const M = reiterKoerper(r);
  const P = M.parameter;
  const o = mitStandards(P, r || {});
  for (const [n, spec] of Object.entries(P)) {
    if (o[n] === undefined) continue;
    if (spec.typ === 'farbe') o[n] = hex(o[n], '#ff00ff', spec.haut ? HAUT : {});
  }
  return { ...o, koerper: (r && r.koerper) || 'mensch' };
}

function einhornMasse(a) {
  const g = a.groesse ?? 1;
  const G = geo(g);
  const hoehe = G.hornTop;
  let kopfMitte = G.kopfY, kopfSkala = 1.35 * g, kopfB = 0.44 * g, kopfH = 0.46 * g;
  if (a.reiter && typeof a.reiter === 'object') {
    const rm = reiterKoerper(a.reiter).masse(reiterAussehen(a.reiter));
    kopfMitte = G.sattel + 0.03 * g + (rm.kopfMitte - rm.huefte);
    kopfSkala = rm.kopfSkala; kopfB = rm.kopf.b; kopfH = rm.kopf.h;
  }
  return masseObjekt({
    art: 'einhorn',
    skala: 1.45 * g, kopfSkala,
    bein_b: E.beinB * g, bein_l: G.L0, bein_t: E.beinT * g, bein_x: G.B / 2 - 0.12 * g,
    huefte: G.rumpfY, torso_b: G.B, torso_h: G.H, torso_t: G.L,
    arm_b: E.beinB * g, arm_l: G.L0, arm_x: G.B / 2, arm_y: G.H / 2,
    kopf_b: kopfB, kopf_h: kopfH, kopf_t: kopfH, hals: G.halsY,
    kopfMitte, augen: kopfMitte + 0.03 * g, hoehe: Math.max(hoehe, kopfMitte + 0.35), brust: G.rumpfY,
    breite: G.B + 0.3 * g, schritt: 0.8 * g, reichweite: 0.6 * g,
  });
}

// ---------------------------------------------------------------- Texturen
function hornTextur() {
  return canvasTextur('013|einhorn_horn', 64, 256, (x, b, h) => {
    const gr = x.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#fff6c8'); gr.addColorStop(1, '#f2b830');
    x.fillStyle = gr; x.fillRect(0, 0, b, h);
    x.strokeStyle = 'rgba(176,112,10,0.75)'; x.lineWidth = 9;
    for (let i = -6; i < 14; i++) { x.beginPath(); x.moveTo(-10, i * 26); x.lineTo(b + 10, i * 26 + 34); x.stroke(); }
  });
}

/** Wimpern über offenen Augen (Zusatz-Zeichen fürs Gesicht). */
function wimpern(x, P) {
  const form = P.augen_b && (P.augen_k || 0) > 0.5 ? P.augen_b : P.augen;
  if (!['oval', 'kreis'].includes(form) || P.auge_offen < 0.35) return;
  x.save(); x.strokeStyle = '#3a1f4a'; x.lineCap = 'round'; x.lineWidth = 7;
  for (const s of [-1, 1]) {
    const cx = 256 + s * 92 + P.blick_x * 13, cy = 236 - P.blick_y * 11 - 36 * P.auge_groesse * Math.min(1, P.auge_offen);
    for (const [dx, l, w] of [[18, 20, 0.55], [30, 18, 0.95], [38, 14, 1.3]]) {
      const x0 = cx + s * dx * P.auge_groesse, y0 = cy + Math.abs(dx) * 0.28;
      x.beginPath(); x.moveTo(x0, y0); x.lineTo(x0 + s * Math.sin(w) * l, y0 - Math.cos(w) * l); x.stroke();
    }
  }
  x.restore();
}

// ---------------------------------------------------------------- Bau
function baueEinhorn(ctx, a) {
  const THREE = ctx.THREE;
  const g = a.groesse ?? 1;
  const G = geo(g);
  const m = einhornMasse(a);
  const fell = hex(a.fell, '#ff8fcb'), fell2 = hex(a.fell2, '#ffd3ea');
  const matF = material(fell, { rau: 0.72 }), matF2 = material(fell2, { rau: 0.72 });
  const gold = material('#f2c230', { rau: 0.28, metall: 0.7, leuchten: 0.1 });
  const maehneFarben = a.maehne === 'regenbogen' || !a.maehne ? REGENBOGEN : [hex(a.maehne), hellig(hex(a.maehne), 0.2), hellig(hex(a.maehne), -0.15)];
  const maehneMats = maehneFarben.map((f) => material(f, { rau: 0.6 }));

  const wurzel = new THREE.Group(); wurzel.name = `figur:${ctx.id}`;
  const dreh = new THREE.Group(); wurzel.add(dreh);
  const koerper = new THREE.Group(); koerper.rotation.order = 'YXZ'; koerper.position.set(0, G.rumpfY, 0); dreh.add(koerper);
  // Rumpf, Bauch, Sattel
  const rumpf = kiste(G.B, G.H, G.L, fell, { rund: 0.12 * g, material: matF }); koerper.add(rumpf);
  const bauch = kiste(G.B * 0.8, 0.05 * g, G.L * 0.7, fell2, { rund: 0.02 * g, material: matF2 }); bauch.position.y = -G.H / 2 - 0.005 * g; koerper.add(bauch);
  if (a.sattel !== false) {
    const sf = hex(a.sattelfarbe, '#8a4fd6');
    const decke = kiste(G.B + 0.06 * g, 0.05 * g, 0.62 * g, sf, { rund: 0.02 * g, rau: 0.7 }); decke.position.set(0, G.H / 2 + 0.005 * g, SATTEL_Z * g); koerper.add(decke);
    for (const sx of [-1, 1]) {
      const lasche = kiste(0.04 * g, 0.3 * g, 0.5 * g, sf, { rund: 0.015 * g, rau: 0.7 }); lasche.position.set(sx * (G.B / 2 + 0.03 * g), G.H / 2 - 0.13 * g, SATTEL_Z * g); koerper.add(lasche);
      const borte = kiste(0.045 * g, 0.035 * g, 0.5 * g, '#f2c230', { material: gold }); borte.position.set(sx * (G.B / 2 + 0.032 * g), G.H / 2 - 0.28 * g, SATTEL_Z * g); koerper.add(borte);
    }
    const sitz = kiste(G.B * 0.62, 0.06 * g, 0.42 * g, sf, { rund: 0.025 * g, material: material(hellig(sf, -0.15), { rau: 0.6 }) }); sitz.position.set(0, G.H / 2 + 0.04 * g, SATTEL_Z * g); koerper.add(sitz);
    const knauf = kiste(0.12 * g, 0.12 * g, 0.08 * g, '#f2c230', { rund: 0.03 * g, material: gold }); knauf.position.set(0, G.H / 2 + 0.09 * g, (SATTEL_Z + 0.22) * g); koerper.add(knauf);
  }
  // Beine (Gelenke unten am Rumpf; Huf golden)
  const bein = (x, z) => {
    const grp = new THREE.Group(); grp.rotation.order = 'YXZ'; grp.position.set(x, -G.H / 2 + 0.06 * g, z);
    const lang = G.L0;
    const b = kiste(E.beinB * g, lang - 0.12 * g, E.beinT * g, fell, { rund: 0.05 * g, material: matF }); b.position.y = -(lang - 0.12 * g) / 2; grp.add(b);
    const ft = kiste(E.beinB * g + 0.025 * g, 0.08 * g, E.beinT * g + 0.025 * g, fell2, { rund: 0.025 * g, material: matF2 }); ft.position.y = -lang + 0.18 * g; grp.add(ft);
    const huf = kiste(E.beinB * g + 0.05 * g, 0.13 * g, E.beinT * g + 0.07 * g, '#f2c230', { rund: 0.03 * g, material: gold }); huf.position.set(0, -lang + 0.065 * g, 0.015 * g); grp.add(huf);
    koerper.add(grp); return grp;
  };
  const bx = G.B / 2 - 0.12 * g, bz = G.L / 2 - 0.2 * g;
  const vR = bein(-bx, bz), vL = bein(bx, bz), hR = bein(-bx, -bz), hL = bein(bx, -bz);
  // Hals mit Mähne
  const hals = new THREE.Group(); hals.rotation.order = 'YXZ'; hals.position.set(0, G.H / 2 - 0.14 * g, G.L / 2 - 0.1 * g); koerper.add(hals);
  const halsM = kiste(0.44 * g, (HALS_L + 0.12) * g, 0.52 * g, fell, { rund: 0.12 * g, material: matF }); halsM.position.y = (HALS_L / 2 - 0.02) * g; hals.add(halsM);
  const maehne = [];
  for (let i = 0; i < 7; i++) {
    const u = i / 6;
    const t = kiste(0.2 * g, 0.24 * g, 0.2 * g, '#fff', { rund: 0.07 * g, material: maehneMats[i % maehneMats.length] });
    t.position.set((i % 2 ? 0.05 : -0.05) * g, 0.04 * g + u * (HALS_L - 0.02) * g, -0.28 * g - 0.03 * Math.sin(u * PI) * g); t.rotation.set(-0.35, 0, (i % 2 ? 0.2 : -0.2)); hals.add(t); maehne.push(t);
  }
  // Kopf
  const kopf = new THREE.Group(); kopf.rotation.order = 'YXZ'; kopf.position.set(0, HALS_L * g, 0.02 * g); hals.add(kopf);
  const KOPF_NEIGUNG = -0.45;                  // gegen die Halsneigung: Kopf schaut nach vorn, leicht nach unten
  const kb = 0.54 * g, kh = 0.54 * g, kt = 0.66 * g;
  const kc = { y: 0.13 * g, z: 0.2 * g };
  const kopfMat = material(fell, { rau: 0.72, eigen: true });
  const kopfFarbe = kopfMat.color.clone();
  const kopfM = kiste(kb, kh, kt, fell, { rund: 0.12 * g, material: kopfMat }); kopfM.position.set(0, kc.y, kc.z); kopf.add(kopfM);
  const vorn = kc.z + kt / 2;
  const sb = 0.48 * g, sh = 0.28 * g, st = 0.2 * g, sy = kc.y - kh * 0.27;
  const schn = kiste(sb, sh, st, fell2, { rund: 0.08 * g, material: matF2 }); schn.position.set(0, sy, vorn + st / 2 - 0.04 * g); kopf.add(schn);
  for (const sx of [-1, 1]) {
    const n = kugel(0.028 * g, '#c45c8e', { rau: 0.6 }); n.scale.set(1, 0.6, 0.4); n.position.set(sx * 0.08 * g, sy + 0.03 * g, vorn + st - 0.035 * g); kopf.add(n);
  }
  const augenfarbe = hex(a.augenfarbe, '#4b2266');
  const obenH = (kc.y + kh / 2 - 0.03 * g) - (sy + sh / 2);
  const gesicht = gesichtsEbene(THREE, { breite: kb * 0.92, hoehe: obenH, augenfarbe, braue: braueFarbe(hellig(fell, -0.35)), ausschnitt: [0, 70 / 512, 1, 316 / 512], zusatz: [wimpern] });
  gesicht.mesh.position.set(0, sy + sh / 2 + obenH / 2, vorn + 0.002); kopf.add(gesicht.mesh);
  const maul = gesicht.flaeche(sb * 0.95, sh * 0.95, [136 / 512, 300 / 512, 376 / 512, 450 / 512]);
  maul.position.set(0, sy - 0.01 * g, vorn + st - 0.04 * g + 0.002); kopf.add(maul);
  // Ohren
  const ohren = [];
  for (const sx of [-1, 1]) {
    const og = new THREE.Group(); og.rotation.order = 'ZXY'; og.position.set(sx * kb * 0.32, kc.y + kh / 2 - 0.02 * g, kc.z - kt * 0.28); kopf.add(og);
    const o = new THREE.Mesh(new THREE.ConeGeometry(0.075 * g, 0.2 * g, 4), matF); o.rotation.y = PI / 4; o.position.y = 0.08 * g; o.castShadow = true; og.add(o);
    const i = new THREE.Mesh(new THREE.ConeGeometry(0.04 * g, 0.11 * g, 4), material('#ffd3ea', { rau: 0.8 })); i.rotation.y = PI / 4; i.position.set(0, 0.06 * g, 0.03 * g); og.add(i);
    og.userData.seite = sx; ohren.push(og);
  }
  // Horn (goldene Spirale) und Stirnlocke
  const horn = new THREE.Group(); horn.position.set(0, kc.y + kh / 2 - 0.01 * g, kc.z + kt * 0.18); horn.rotation.x = 0.32; kopf.add(horn); if (a.horn === false) horn.visible = false;
  const hornM = new THREE.Mesh(new THREE.ConeGeometry(0.075 * g, 0.46 * g, 16, 1), material('#ffffff', { rau: 0.25, metall: 0.35, leuchten: 0.35, leucht_farbe: '#ffd76a', map: hornTextur() }));
  hornM.position.y = 0.23 * g; hornM.castShadow = true; horn.add(hornM);
  const ring = torus(0.08 * g, 0.018 * g, '#f2c230', { material: gold }); ring.rotation.x = PI / 2; ring.position.y = 0.01 * g; horn.add(ring);
  for (const [x, z, rz, f] of [[-0.1, 0.1, 0.5, 0], [0.11, 0.08, -0.55, 3], [0.0, -0.06, 0.1, 5]]) {
    const l = kiste(0.12 * g, 0.16 * g, 0.12 * g, '#fff', { rund: 0.05 * g, material: maehneMats[f % maehneMats.length] });
    l.position.set(x * g, kc.y + kh / 2 + 0.02 * g, kc.z + z * g); l.rotation.set(0.3, 0, rz); kopf.add(l);
  }
  // Schweif (Regenbogen-Strähnen)
  const schweifBasis = new THREE.Group(); schweifBasis.position.set(0, G.H / 2 - 0.12 * g, -G.L / 2 + 0.02 * g); koerper.add(schweifBasis);
  const schweif = new THREE.Group(); schweifBasis.add(schweif);
  maehneMats.forEach((mm, i) => {
    const sx = (i - (maehneMats.length - 1) / 2) * 0.045 * g;
    const s = kiste(0.12 * g, 0.62 * g, 0.12 * g, '#fff', { rund: 0.05 * g, material: mm });
    s.position.set(sx, -0.3 * g, -0.02 * g * i); s.rotation.z = sx * 1.6 / g; schweif.add(s);
  });
  // Reiterin
  let reiter = null, reiterP = null;
  if (a.reiter && typeof a.reiter === 'object') {
    const ra = reiterAussehen(a.reiter);
    reiter = reiterKoerper(a.reiter).baue({ ...ctx, id: `${ctx.id}_reiter`, zufall: ctx.zufall }, ra);
    reiter.wurzel.name = `figur:${ctx.id}_reiter`;
    reiter.wurzel.position.set(0, G.sattel - G.rumpfY - reiter.masse.huefte + 0.03 * g, (SATTEL_Z - 0.01) * g);
    koerper.add(reiter.wurzel);
    reiterP = { ausdruck: a.reiter_ausdruck || 'jubel', pose: a.reiter_pose || 'jubeln', blick: a.reiter_blick || 'vorne', seed: zahlAus(`${ctx.seed}|${ctx.id}|reiter`) };
  }
  // Anker
  const A = {};
  A.kopf = anker(THREE, kopf, [0, kc.y, kc.z]);
  A.gesicht = anker(THREE, kopf, [0, kc.y, vorn]);
  A.augen = anker(THREE, kopf, [0, kc.y + 0.06 * g, vorn]);
  A.oben = anker(THREE, kopf, [0, kc.y + kh / 2 + 0.55 * g, kc.z]);
  A.brust = anker(THREE, koerper, [0, 0, G.L / 2]);
  A.mitte = anker(THREE, koerper, [0, 0, 0]);
  A.fuesse = anker(THREE, wurzel, [0, 0.03, 0]);
  if (reiter) { A.hand_rechts = reiter.anker.hand_rechts; A.hand_links = reiter.anker.hand_links; A.kopf = reiter.anker.kopf; A.gesicht = reiter.anker.gesicht; A.augen = reiter.anker.augen; A.oben = reiter.anker.oben; }
  else { A.hand_rechts = anker(THREE, kopf, [0, sy - sh * 0.3, vorn + st - 0.02 * g]); A.hand_links = A.hand_rechts; }
  wurzel.userData.leinen_punkt = anker(THREE, kopf, [0, sy, vorn - 0.05 * g]);
  const sym = symbolGruppe(THREE, 1.4 * g);
  sym.gruppe.position.set(0, kc.y + kh / 2 + 0.3 * g, kc.z); kopf.add(sym.gruppe);

  const phase = zahlAus(`${ctx.seed}|${ctx.id}|schweif`) * 2 * PI;
  let gang = { sn: 0, run: 0, laeuft: 0 };
  return {
    id: ctx.id, masse: m, wurzel,
    gelenke: { koerper: hals, kopf, arm_r: vR, arm_l: vL, bein_r: hR, bein_l: hL },
    anker: A,
    setzePose(p) {
      // Gang aus der Beinbewegung: Schritt (diagonal) ↔ Galopp (Paare wie ein Schaukelpferd)
      const sRaw = 0.5 * ((p.bein_l[0] || 0) - (p.bein_r[0] || 0));
      const run = clamp(((p.koerper[0] || 0) - 0.03) / 0.2);
      const sn = clamp(sRaw / (0.55 + 0.4 * run), -1.2, 1.2);
      const laeuft = clamp(Math.abs(sRaw) * 4 + run);
      gang = { sn, run, laeuft };
      const A1 = 0.42 * (1 - run) + 0.62 * run;
      const vorneR = (sn * (1 - run) - 1.1 * sn * run) * A1, vorneL = (-sn * (1 - run) - 1.0 * sn * run) * A1;
      const hintenR = (-sn * (1 - run) + 0.85 * sn * run) * A1, hintenL = (sn * (1 - run) + 0.95 * sn * run) * A1;
      // Pfote heben (winken) / steigen: Vorderbeine hoch
      const hebR = clamp(clamp((Math.abs(p.arm_r[2]) - 0.7) / 1.4) + clamp((-p.arm_r[0] - 1.0) / 1.0));
      const hebL = clamp(clamp((Math.abs(p.arm_l[2]) - 0.7) / 1.4) + clamp((-p.arm_l[0] - 1.0) / 1.0));
      const hochR = hebR * clamp(-p.arm_r[0] * 0.7, 0.9, 1.75), hochL = hebL * clamp(-p.arm_l[0] * 0.7, 0.9, 1.75);   // strampeln beim Steigen
      vR.rotation.set(vorneR - hochR, 0, 0); vL.rotation.set(vorneL - hochL, 0, 0);
      hR.rotation.set(hintenR, 0, 0); hL.rotation.set(hintenL, 0, 0);
      // Rumpf: Wippen, Nicken, Kippen um die Hinterhufe (steigen: kippen x < 0)
      const sk = p.skala || [1, 1, 1]; dreh.scale.set(sk[0], sk[1], sk[2]);
      const kx = p.kippen[0] || 0;
      const pivotZ = kx < 0 ? -bz : bz, pivotY = 0;
      const c = Math.cos(kx), s = Math.sin(kx);
      // Drehung um die Hufe: Ursprung so verschieben, dass der Huf-Punkt stehen bleibt
      const dy = pivotY - (c * pivotY - s * pivotZ), dz = pivotZ - (s * pivotY + c * pivotZ);
      dreh.position.set(p.wurzel[0], dy, p.wurzel[2] + dz);
      dreh.rotation.set(kx, p.kippen[1], p.kippen[2]);
      const hub = (p.wurzel[1] || 0) * 2.2 * g;
      koerper.position.set(0, G.rumpfY + hub, 0);
      koerper.rotation.set(-0.11 * sn * run + 0.4 * (p.koerper[0] || 0) * (1 - run), 0.3 * (p.koerper[1] || 0), 0.4 * (p.koerper[2] || 0));
      hals.rotation.set(HALS_W + 0.1 * sn * run + 0.25 * (p.kopf[0] || 0), 0.5 * (p.koerper[1] || 0), 0);
      kopf.rotation.set(KOPF_NEIGUNG + 0.12 * sn * run + (p.kopf[0] || 0), p.kopf[1] || 0, p.kopf[2] || 0);
      for (let i = 0; i < maehne.length; i++) maehne[i].rotation.x = -0.35 - 0.35 * run - 0.08 * sn * run * Math.sin(i);
    },
    setzeGesicht(P0, t) {
      const P = gesicht.setze({ ...P0, auge_groesse: P0.auge_groesse * 1.12, glitzer: Math.max(P0.glitzer || 0, 0.35) }, t);
      for (const og of ohren) og.rotation.set(-0.1 + 0.2 * Math.sin(t * 1.7 + og.userData.seite), 0, og.userData.seite * (-0.15 + 0.05 * Math.sin(t * 2.3)));
      const { sn, run, laeuft } = gang;
      schweif.rotation.set(0.42 + 0.65 * run + 0.15 * sn * run, 0.35 * Math.sin(t * 2.1 + phase) * (1 - 0.6 * laeuft), 0.12 * Math.sin(t * 3.3 + phase));
      if (P.farbe_ton && P.farbe_ton_staerke > 0.001) kopfMat.color.copy(kopfFarbe).lerp(new THREE.Color(hex(P.farbe_ton)), Math.min(1, P.farbe_ton_staerke));
      else kopfMat.color.copy(kopfFarbe);
      sym.zeige(P, t);
      if (reiter) setzeReiter(reiter, reiterP, gang, t);
    },
  };
}

// ---------------------------------------------------------------- Reiterin
function blinzeln(t, seed) {
  const T = 3.3 + seed * 1.4;
  const u = ((t + seed * 7) % T) / 0.16;
  return u < 1 ? Math.sin(PI * u) : 0;
}

function setzeReiter(f, R, gang, t) {
  const { sn, run } = gang;
  const blickY = R.blick === 'links' ? 0.7 : R.blick === 'rechts' ? -0.7 : 0;
  const wipp = 0.03 * Math.abs(sn) * run;
  const welle = Math.sin(t * 13);
  const halten = [-0.95, 0.16, -0.05];
  let arm_r = halten, arm_l = [-0.95, -0.16, 0.05];
  if (R.pose === 'jubeln') { arm_r = [-0.3, 0, -2.55 + 0.32 * welle]; arm_l = [-0.95, -0.16, 0.05]; }
  else if (R.pose === 'winken') { arm_r = [-0.25, 0.2, -2.4 + 0.42 * Math.sin(t * 9)]; }
  else if (R.pose === 'arme_hoch') { arm_r = [-0.25, 0, -2.7 + 0.15 * welle]; arm_l = [-0.25, 0, 2.7 - 0.15 * welle]; }
  f.setzePose({
    koerper: [0.06 + 0.08 * sn * run, 0, 0.03 * Math.sin(t * 1.3)],
    kopf: [-0.06 - 0.06 * sn * run, blickY, 0],
    arm_r, arm_l,
    bein_r: [-0.32, 0, -0.62], bein_l: [-0.32, 0, 0.62],
    wurzel: [0, wipp, 0], kippen: [0, 0, 0], skala: [1, 1, 1],
  });
  const P = mischeGesicht(ausdruckWerte(R.ausdruck), ausdruckWerte(R.ausdruck), 0);
  const bl = blinzeln(t, R.seed);
  if (bl > 0 && P.augen === 'oval') P.auge_offen *= 1 - bl;
  if (P.mund_offen > 0.5) P.mund_offen = clamp(P.mund_offen - 0.12 + 0.12 * Math.sin(t * 11));   // lacht
  f.setzeGesicht(P, t);
}

registriereKoerper({
  name: 'einhorn', aliase: ['unicorn', 'riesen_einhorn'],
  beschreibung: 'Riesiges rosa Klötzchen-Einhorn zum Reiten: goldenes Spiral-Horn, Regenbogen-Mähne und -Schweif, goldene Hufe, große Glitzeraugen mit Wimpern, Sattel; galoppiert beim Rennen wie ein Schaukelpferd. Mit „reiter“ sitzt eine Figur im Sattel und reitet mit (jubelt, winkt oder hält sich fest).',
  parameter: {
    groesse: { typ: 'zahl', min: 0.3, max: 3, standard: 1, beschreibung: 'Skalierung (1 = Rücken 1.6 m, Hornspitze ≈ 3 m)' },
    fell: { typ: 'farbe', standard: '#ff8fcb', beschreibung: 'Fell (rosa)' },
    fell2: { typ: 'farbe', standard: '#ffd3ea', beschreibung: 'Schnauze, Bauch, Fesseln' },
    maehne: { typ: 'text', standard: 'regenbogen', beschreibung: '"regenbogen" oder eine Farbe für Mähne und Schweif' },
    augenfarbe: { typ: 'farbe', standard: '#4b2266', beschreibung: 'Augen (dunkellila)' },
    sattel: { typ: 'bool', standard: true },
    horn: { typ: 'bool', standard: true, beschreibung: 'goldenes Horn (aus = ein Pferd, z. B. die Himmelspferde in Monkey King 3)' },
    sattelfarbe: { typ: 'farbe', standard: '#8a4fd6', beschreibung: 'Sattel und Decke' },
    reiter: { typ: 'objekt', felder: (w) => ({ ...reiterKoerper(w).parameter, koerper: { typ: 'wahl', werte: ['mensch', 'affe'], standard: 'mensch' } }), beschreibung: 'Aussehen der Reiterin/des Reiters wie eine Menschen-Figur (oder koerper affe) ({"alter": "kind", "haare": …}) – sitzt im Sattel und reitet mit' },
    reiter_ausdruck: { typ: 'name', art: 'ausdruecke', standard: 'jubel', beschreibung: 'Gesichtsausdruck der Reiterin (lacht beim Reiten)' },
    reiter_pose: { typ: 'wahl', werte: ['jubeln', 'winken', 'festhalten', 'arme_hoch'], standard: 'jubeln', beschreibung: 'jubeln = rechter Arm hoch, links an der Mähne; winken; festhalten = beide Hände an der Mähne; arme_hoch = beide Arme hoch' },
    reiter_blick: { typ: 'wahl', werte: ['vorne', 'links', 'rechts'], standard: 'vorne', beschreibung: 'Kopf der Reiterin: geradeaus oder zur linken/rechten Seite (zur Kamera drehen)' },
  },
  masse: (a) => einhornMasse(a),
  baue: (ctx, a) => baueEinhorn(ctx, a),
});
