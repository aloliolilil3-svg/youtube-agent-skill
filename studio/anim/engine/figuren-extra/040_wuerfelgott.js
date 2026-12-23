// Körper „wuerfelgott“ (Film 040, für alle eigenen Götter nutzbar – „The Sky Twelve“, gehirn/kraefte-baukasten.md §7):
// ein etwa 4 m großer, freundlicher Riese aus abgerundeten Würfeln. Zwischen den Würfeln leuchtet ein Kern in eigener
// Farbe, der Kopf ist ein großer Würfel mit normalem Gesicht (alle Ausdrücke), dicke Arme mit Fäusten, kurze Beine oder
// ein Gewand aus Würfel-Ringen. Haar: „flammen“ (flackernde Würfel-Flammen, dazu Flammenbart), „kristalle“ (Eiszapfen-
// Haar), „wolken“ oder „keins“. Krone: „schnee“, „eis“, „gold“ oder „keine“.
//   Feuergott:  { "koerper": "wuerfelgott" }  (Standard: dunkler Fels, Lava-Kern, Flammen, Bart)
//   Eisgöttin:  { "koerper": "wuerfelgott", "stein": "#cdeeff", "glut": "#4fc3ff", "haar": "kristalle", "bart": false,
//                 "gewand": true, "glas": 0.35, "augenfarbe": "#0d3b66" }
// Ursprung zwischen den Füßen, Blick nach +Z, rechte Seite ist −X. Alle Gesten für Arme, Kopf und Körper funktionieren,
// Sitzen = auf dem Boden (im See) mit den Beinen nach vorn. Flammen sind eine reine Funktion der Filmzeit.

import { registriereKoerper } from '../registry.js';
import { hex, hellig, mische } from '../farben.js';
import { THREE, kiste, material } from '../bau.js';
import { gesichtsEbene } from './gesicht_extra.js';
import { symbolGruppe, masseObjekt, anker, zahlAus } from './koerper_werkzeug.js';

const PI = Math.PI;
// Grundmaße (groesse 1, Meter)
const M = { H: 1.05, beinX: 0.44, rumpfH: 1.62, hals: 1.62, kopfB: 1.22, kopfH: 1.08, kopfT: 1.1, schulterX: 1.14, schulterY: 1.36, armL: 1.34 };

function masse(a) {
  const g = a.groesse ?? 1;
  return masseObjekt({
    art: 'zweibeiner', skala: (3.8 / 1.95) * g, kopfSkala: (M.kopfH / 0.52) * g,
    bein_b: 0.6 * g, bein_l: M.H * g, bein_t: 0.66 * g, bein_x: M.beinX * g, huefte: M.H * g,
    torso_b: 1.72 * g, torso_h: M.rumpfH * g, torso_t: 1.0 * g, arm_b: 0.56 * g, arm_l: M.armL * g, arm_x: M.schulterX * g, arm_y: M.schulterY * g,
    kopf_b: M.kopfB * g, kopf_h: M.kopfH * g, kopf_t: M.kopfT * g, hals: M.hals * g,
    kopfMitte: (M.H + M.hals + M.kopfH / 2) * g, augen: (M.H + M.hals + M.kopfH / 2 + 0.04) * g,
    hoehe: 4.05 * g, brust: (M.H + 1.0) * g, breite: 3.0 * g, schritt: 0.8 * g, reichweite: 1.4 * g,
  });
}

function baue(ctx, a) {
  const g = a.groesse ?? 1, m = masse(a);
  const steinF = hex(a.stein, '#4a3432'), glutF = hex(a.glut, '#ff7a1c');
  let sd = Math.floor(zahlAus(`${ctx.seed}|${ctx.id}|gott`) * 1e9) || 1; const r = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; };
  const glas = a.glas ?? 0;
  const kernMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(glutF), emissive: new THREE.Color(glutF), emissiveIntensity: 1.5 * (a.leuchten ?? 1), roughness: 0.6 });
  const steinMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: glas > 0 ? 0.16 : 0.82, metalness: glas > 0 ? 0.05 : 0, emissive: new THREE.Color(glutF), emissiveIntensity: glas > 0 ? 0.10 : 0.025, transparent: glas > 0, opacity: 1 - glas * 0.45 });
  const einheit = kiste(1, 1, 1, '#ffffff', { rund: 0.11 }).geometry;
  /** Viele Würfel als eine Instanz-Gruppe: liste [{ p, s, dreh? }]. */
  const wuerfel = (eltern, liste) => {
    const im = new THREE.InstancedMesh(einheit, steinMat, liste.length); im.castShadow = im.receiveShadow = true;
    const MM = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), C = new THREE.Color();
    liste.forEach((w, i) => { Q.setFromEuler(E.set(...(w.dreh || [0, 0, 0]))); im.setMatrixAt(i, MM.compose(new THREE.Vector3(...w.p), Q, new THREE.Vector3(...w.s))); im.setColorAt(i, C.set(hellig(steinF, (r() - 0.5) * 0.22))); });
    eltern.add(im); return im;
  };
  const kern = (eltern, b, h, t, x, y, z) => { const k = kiste(b, h, t, glutF, { rund: 0.08, material: kernMat, schatten: false }); k.position.set(x, y, z); eltern.add(k); return k; };

  const wurzel = new THREE.Group(); wurzel.name = `figur:${ctx.id}`;
  const kipp = new THREE.Group(); kipp.position.y = M.H * g; wurzel.add(kipp);
  const becken = new THREE.Group(); kipp.add(becken);
  const koerper = new THREE.Group(); koerper.rotation.order = 'YXZ'; becken.add(koerper);
  const inhalt = new THREE.Group(); inhalt.scale.setScalar(g); koerper.add(inhalt);

  // ------------------------------------------------ Rumpf: 3 × 3 × 2 Würfel um einen glühenden Kern (Schultern breiter)
  kern(inhalt, 1.34, 1.42, 0.66, 0, 0.8, 0);
  const L = [];
  const reihen = [[0.46, 0.27, 0.46], [0.53, 0.80, 0.50], [0.60, 1.35, 0.54]];
  for (const [b, y, h] of reihen) for (const ix of [-1, 0, 1]) for (const iz of [-1, 1]) L.push({ p: [ix * (b + 0.055), y + (r() - 0.5) * 0.03, iz * 0.26 + (r() - 0.5) * 0.04], s: [b, h, 0.5 + (iz > 0 && ix === 0 ? 0.05 : 0)] });
  wuerfel(inhalt, L);

  // ------------------------------------------------ Beine oder Gewand
  const bein = (sx) => {
    const grp = new THREE.Group(); grp.position.set(-sx * M.beinX * g, 0, 0); grp.rotation.order = 'YXZ';
    const inner = new THREE.Group(); inner.scale.setScalar(g); grp.add(inner);
    if (!a.gewand) { kern(inner, 0.4, 0.86, 0.42, 0, -0.46, 0); wuerfel(inner, [{ p: [0, -0.24, 0], s: [0.58, 0.44, 0.6] }, { p: [0, -0.70, 0], s: [0.56, 0.40, 0.58] }, { p: [0, -0.94, 0.12], s: [0.66, 0.24, 0.86] }]); }
    becken.add(grp); return grp;
  };
  const bein_r = bein(1), bein_l = bein(-1);
  if (a.gewand) {
    const rock = new THREE.Group(); rock.scale.setScalar(g); becken.add(rock);
    kern(rock, 1.1, 0.95, 0.9, 0, -0.5, 0);
    const R = [];
    for (const [y, rad, n, h, b] of [[-0.12, 0.62, 8, 0.36, 0.46], [-0.48, 0.80, 10, 0.36, 0.48], [-0.86, 0.98, 12, 0.38, 0.50]]) for (let i = 0; i < n; i++) { const w = ((i + 0.5) / n) * 2 * PI; R.push({ p: [Math.sin(w) * rad, y, Math.cos(w) * rad * 0.82], s: [b, h, 0.3], dreh: [0.12, w, 0] }); }
    wuerfel(rock, R);
  } else wuerfel(inhalt, [{ p: [0, 0.0, 0], s: [1.36, 0.26, 0.8] }]);

  // ------------------------------------------------ Arme: Schulterwürfel, Ober-, Unterarm, Faust mit Daumen
  const arm = (sx) => {
    const grp = new THREE.Group(); grp.position.set(-sx * M.schulterX * g, M.schulterY * g, 0); grp.rotation.order = 'YXZ';
    const inner = new THREE.Group(); inner.scale.setScalar(g); grp.add(inner);
    kern(inner, 0.34, 1.0, 0.36, 0, -0.42, 0);
    wuerfel(inner, [{ p: [0, 0.03, 0], s: [0.66, 0.58, 0.70] }, { p: [0, -0.46, 0], s: [0.50, 0.34, 0.52] }, { p: [0, -0.84, 0], s: [0.54, 0.34, 0.56] }, { p: [0, -1.30, 0.02], s: [0.68, 0.50, 0.68] }, { p: [sx * 0.36, -1.22, 0.16], s: [0.18, 0.30, 0.22] }]);
    const hand = new THREE.Object3D(); hand.position.set(0, -1.40 * g, 0.16 * g); grp.add(hand);
    koerper.add(grp); return { grp, hand };
  };
  const ar = arm(1), al = arm(-1);

  // ------------------------------------------------ Kopf: ein großer Würfel mit Gesicht
  const kopfG = new THREE.Group(); kopfG.rotation.order = 'YXZ'; kopfG.position.y = M.hals * g; koerper.add(kopfG);
  const kopfI = new THREE.Group(); kopfI.scale.setScalar(g); kopfG.add(kopfI);
  const gesichtF = hex(a.gesicht, glas > 0 ? mische(steinF, '#ffffff', 0.55) : mische(steinF, hellig(glutF, 0.45), 0.34));
  const kopfMat = material(gesichtF, { rau: glas > 0 ? 0.35 : 0.7, eigen: true }); kopfMat.emissive = new THREE.Color(glutF); kopfMat.emissiveIntensity = 0.10;
  const kopfFarbe = kopfMat.color.clone();
  const kopf = kiste(M.kopfB, M.kopfH, M.kopfT, gesichtF, { rund: 0.15, material: kopfMat }); kopf.position.y = M.kopfH / 2 + 0.03; kopfI.add(kopf);
  const vorn = M.kopfT / 2, ym = M.kopfH / 2 + 0.03;
  const gesicht = gesichtsEbene(THREE, { breite: M.kopfB * 1.22, hoehe: M.kopfH * 1.25, augenfarbe: hex(a.augenfarbe, '#2a0f08'), braue: hex(a.brauenfarbe, glas > 0 ? '#5aa9d6' : '#ff9a2e') });
  gesicht.mesh.position.set(0, ym + (a.bart ? 0.07 : 0), vorn + 0.004);
  gesicht.mesh.material.emissive = new THREE.Color('#ffffff'); gesicht.mesh.material.emissiveMap = gesicht.textur; gesicht.mesh.material.emissiveIntensity = 0.28;
  kopfI.add(gesicht.mesh);

  // ------------------------------------------------ Haar und Bart
  const zeitlich = [];
  const top = ym + M.kopfH / 2;
  const flammen = (stellen, gr) => {
    // jede Stelle: Säule aus 4 Würfeln, die aufsteigen, kleiner werden und von Gelb nach Rot wechseln
    const K = 5, n = stellen.length * K;
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const im = new THREE.InstancedMesh(einheit, mat, n); im.frustumCulled = false; im.castShadow = false; im.receiveShadow = false; im.userData.keine_verdeckung = true;
    const F = ['#ffcf4a', '#ffa722', '#ff7a12', '#f2470f', '#b8230c'].map((f) => new THREE.Color(hex(a.flamme) && a.flamme ? mische(f, hex(a.flamme), 0.75) : f).multiplyScalar(1.12)), C = new THREE.Color();
    const S = stellen.map((s) => ({ ...s, ph: r(), f: 1.1 + 0.5 * r(), d: r() * 6.28 }));
    const MM = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), Sk = new THREE.Vector3();
    kopfI.add(im);
    zeitlich.push((t) => {
      S.forEach((s, j) => {
        for (let k = 0; k < K; k++) {
          const u = ((t * s.f + s.ph + k / K) % 1 + 1) % 1;
          const w = gr * s.s * (1.05 - 0.92 * u) * Math.min(1, u / 0.10);
          const hoch = s.h * u, seit = 0.13 * Math.sin(t * 5.2 + s.d + u * 4.5) * u;
          P.set(s.x + s.rx * hoch + seit, s.y + s.ry * hoch, s.z + s.rz * hoch); Q.setFromEuler(E.set(0.3 * u, s.d + u * 1.3, 0.25 * Math.sin(s.d) * u));
          im.setMatrixAt(j * K + k, MM.compose(P, Q, Sk.setScalar(Math.max(1e-4, w))));
          const q = u * 4, i0 = Math.min(3, Math.floor(q)); im.setColorAt(j * K + k, C.copy(F[i0]).lerp(F[i0 + 1], q - i0));
        }
      });
      im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
    });
  };
  if (a.haar === 'flammen') {
    const st = [];
    for (const [x, z, s, h] of [[0, 0.1, 0.5, 1.05], [-0.36, 0.12, 0.44, 0.85], [0.36, 0.12, 0.44, 0.85], [0, -0.3, 0.5, 0.9], [-0.42, -0.28, 0.42, 0.75], [0.42, -0.28, 0.42, 0.75], [0, 0.42, 0.3, 0.6], [-0.3, 0.44, 0.26, 0.48], [0.3, 0.44, 0.26, 0.48]]) st.push({ x, y: top - 0.04, z, rx: 0.25 * x, ry: 1, rz: -0.12, s, h });
    flammen(st, 1);
  }
  if (a.bart) {
    const st = [];
    for (const [x, y, s, h] of [[-0.54, 0.26, 0.17, 0.30], [-0.52, 0.10, 0.22, 0.38], [-0.28, 0.02, 0.25, 0.50], [0, -0.01, 0.27, 0.60], [0.28, 0.02, 0.25, 0.50], [0.52, 0.10, 0.22, 0.38], [0.54, 0.26, 0.17, 0.30]]) st.push({ x, y: y + 0.03, z: vorn - 0.02, rx: 0.2 * x, ry: -0.75, rz: 0.42, s, h });
    flammen(st, 1);
  }
  if (a.haar === 'kristalle' || a.krone === 'eis') {
    const eis = new THREE.MeshStandardMaterial({ color: new THREE.Color(mische(steinF, glutF, 0.55)), emissive: new THREE.Color(glutF), emissiveIntensity: 0.30, roughness: 0.08, flatShading: true, transparent: true, opacity: 0.93 });
    const geo = new THREE.CylinderGeometry(0.0, 0.5, 1, 6); geo.translate(0, 0.5, 0);
    const Z = [];
    if (a.haar === 'kristalle') {
      // hängende Eiszapfen an Seiten und Rückseite (langes Haar), kurze Stirnfransen, Scheitel aus flachen Kristallen
      for (const sei of [-1, 1]) for (let i = 0; i < 5; i++) Z.push({ p: [sei * (M.kopfB / 2 + 0.06), top - 0.06, 0.34 - i * 0.2], l: 1.25 + 0.35 * r() + 0.08 * i, b: 0.30, n: [sei * 0.13, -1, 0.02 - 0.03 * i] });
      for (let i = 0; i < 6; i++) Z.push({ p: [-0.5 + i * 0.2, top - 0.06, -M.kopfT / 2 - 0.08], l: 1.6 + 0.3 * r(), b: 0.32, n: [0.04 * (i - 2.5), -1, -0.10] });
      for (let i = 0; i < 6; i++) Z.push({ p: [-0.5 + i * 0.2, top + 0.04, vorn + 0.02], l: 0.24 + 0.14 * r() + 0.08 * Math.abs(i - 2.5), b: 0.2, n: [0.05 * (i - 2.5), -1, 0.12] });
      const deck = kiste(M.kopfB + 0.2, 0.16, M.kopfT + 0.2, '#ffffff', { rund: 0.06, material: eis }); deck.position.y = top + 0.02; kopfI.add(deck);
    }
    if (a.krone === 'eis') for (let i = 0; i < 11; i++) { const w = (i / 11) * 2 * PI; Z.push({ p: [Math.sin(w) * 0.54, top + 0.06, Math.cos(w) * 0.50], l: 0.42 + 0.28 * (i % 2 ? 0.2 : 1) + (i === 0 ? 0.22 : 0), b: 0.22, n: [0.16 * Math.sin(w), 1, 0.16 * Math.cos(w)] }); }
    const im = new THREE.InstancedMesh(geo, eis, Math.max(1, Z.length)); im.castShadow = true; im.userData.keine_verdeckung = true;
    const MM = new THREE.Matrix4(), Q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), n = new THREE.Vector3();
    Z.forEach((z, i) => { n.set(...z.n).normalize(); im.setMatrixAt(i, MM.compose(new THREE.Vector3(...z.p), Q.setFromUnitVectors(up, n), new THREE.Vector3(z.b, z.l, z.b))); });
    kopfI.add(im);
  }
  if (a.krone === 'schnee' || a.krone === 'gold') {
    const gold = a.krone === 'gold', mat = gold ? material('#f2c14e', { rau: 0.25, metall: 0.6, leuchten: 0.25 }) : material('#ffffff', { rau: 0.85, leuchten: 0.25 });
    for (let i = 0; i < 10; i++) { const w = (i / 10) * 2 * PI, s = 0.24, h = gold ? (i % 2 ? 0.26 : 0.46) : (i % 2 ? 0.24 : 0.42); const k = kiste(s, h, s, '#ffffff', { rund: gold ? 0.03 : 0.09, material: mat }); k.position.set(Math.sin(w) * 0.5, top + 0.08 + h / 2, Math.cos(w) * 0.47); k.rotation.y = w; kopfI.add(k); }
  }
  if (a.haar === 'wolken') for (let i = 0; i < 12; i++) { const k = kiste(0.5, 0.42, 0.5, '#ffffff', { rund: 0.18, material: material(hellig(steinF, 0.4), { rau: 1, leuchten: 0.1 }) }); k.position.set((r() - 0.5) * 1.1, top + 0.08 + 0.26 * r(), (r() - 0.5) * 1.0); k.scale.setScalar(0.8 + 0.5 * r()); kopfI.add(k); }

  // ------------------------------------------------ Anker, Symbole
  const A = {}, kc = ym * g;
  A.kopf = anker(THREE, kopfG, [0, kc, 0]); A.gesicht = anker(THREE, kopfG, [0, kc, vorn * g]); A.augen = anker(THREE, kopfG, [0, kc + 0.04 * g, vorn * g]); A.oben = anker(THREE, kopfG, [0, (top + 0.5) * g, 0]);
  A.brust = anker(THREE, koerper, [0, 1.0 * g, 0.55 * g]); A.mitte = anker(THREE, koerper, [0, 0.6 * g, 0]); A.fuesse = anker(THREE, wurzel, [0, 0.05, 0]); A.hand_rechts = ar.hand; A.hand_links = al.hand;
  const sym = symbolGruppe(THREE, m.kopfSkala * 0.9); sym.gruppe.position.set(0, (top + 0.35) * g, 0); kopfG.add(sym.gruppe);

  return {
    id: ctx.id, masse: m, wurzel, kipp, becken, gelenke: { koerper, kopf: kopfG, arm_r: ar.grp, arm_l: al.grp, bein_r, bein_l }, anker: A,
    setzePose(p) {
      kipp.position.set(p.wurzel[0], M.H * g + p.wurzel[1], p.wurzel[2]); kipp.rotation.set(p.kippen[0], p.kippen[1], p.kippen[2]);
      const sk = p.skala || [1, 1, 1]; kipp.scale.set(sk[0], sk[1], sk[2]);
      koerper.rotation.set(p.koerper[0] * 0.7, p.koerper[1] * 0.85, p.koerper[2] * 0.7);
      kopfG.rotation.set(p.kopf[0] * 0.85, p.kopf[1] * 0.9, p.kopf[2] * 0.85);
      ar.grp.rotation.set(p.arm_r[0], p.arm_r[1], p.arm_r[2] - 0.10); al.grp.rotation.set(p.arm_l[0], p.arm_l[1], p.arm_l[2] + 0.10);
      bein_r.rotation.set(p.bein_r[0], p.bein_r[1], p.bein_r[2]); bein_l.rotation.set(p.bein_l[0], p.bein_l[1], p.bein_l[2]);
    },
    setzeGesicht(P0, t) {
      const P = gesicht.setze(P0, t);
      if (P.farbe_ton && P.farbe_ton_staerke > 0.001) kopfMat.color.copy(kopfFarbe).lerp(new THREE.Color(hex(P.farbe_ton)), Math.min(1, P.farbe_ton_staerke * 0.6)); else kopfMat.color.copy(kopfFarbe);
      kernMat.emissiveIntensity = (a.leuchten ?? 1) * (1.45 + 0.22 * Math.sin(t * 3.3) + 0.1 * Math.sin(t * 7.1));
      for (const f of zeitlich) f(t);
      sym.zeige(P, t);
    },
  };
}

registriereKoerper({
  name: 'wuerfelgott', aliase: ['gott', 'goettin', 'wuerfelriese', 'cube_god'],
  beschreibung: 'Eigener Gott: etwa 4 m großer, freundlicher Riese aus Würfeln mit leuchtendem Kern; Haar aus Flammen, Eiskristallen oder Wolken, auf Wunsch Flammenbart, Gewand und Krone (Standard = Feuergott; Eisgöttin: "haar": "kristalle", "gewand": true, "bart": false, "stein": "#cdeeff", "glut": "#4fc3ff", "glas": 0.35).',
  parameter: {
    groesse: { typ: 'zahl', min: 0.2, max: 6, standard: 1, beschreibung: 'Skalierung (1 = etwa 4 m)' },
    stein: { typ: 'farbe', standard: '#4a3432', beschreibung: 'Farbe der Würfel (Fels, Eis, Wolke, Gold …)' },
    glut: { typ: 'farbe', standard: '#ff7a1c', beschreibung: 'leuchtender Kern zwischen den Würfeln' },
    leuchten: { typ: 'zahl', min: 0, max: 3, standard: 1, beschreibung: 'wie stark der Kern leuchtet' },
    glas: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'glasig und durchscheinend (Eis 0.35)' },
    gesicht: { typ: 'farbe', beschreibung: 'Farbe des Kopfs (Standard: hellere Mischung aus Würfel- und Kernfarbe)' },
    augenfarbe: { typ: 'farbe', standard: '#2a0f08', beschreibung: 'Augen- und Mundfarbe (dunkel wählen)' },
    brauenfarbe: { typ: 'farbe', beschreibung: 'Farbe der Augenbrauen' },
    haar: { typ: 'wahl', werte: ['flammen', 'kristalle', 'wolken', 'keins'], standard: 'flammen', beschreibung: 'Haar' },
    flamme: { typ: 'farbe', beschreibung: 'andere Flammenfarbe (z. B. "#4fc3ff" = blaues Feuer)' },
    bart: { typ: 'bool', standard: true, beschreibung: 'Flammenbart' },
    gewand: { typ: 'bool', standard: false, beschreibung: 'langes Gewand aus Würfel-Ringen statt Beinen' },
    krone: { typ: 'wahl', werte: ['keine', 'schnee', 'eis', 'gold'], standard: 'keine', beschreibung: 'Krone auf dem Kopf' },
  },
  masse: (a) => masse(a),
  baue: (ctx, a) => baue(ctx, a),
});
