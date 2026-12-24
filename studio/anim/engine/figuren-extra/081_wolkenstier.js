// Körper „wolkenstier“ für Film 081 „I Lift Buses, So the Gods Made My Match“ (auch sonst nutzbar):
// ein riesiger, freundlicher Stier aus Gewitterwolken – Rumpf, Hals, Kopf, Beine und Schwanz sind dicke
// Wolkenkugeln um einen abgerundeten Kern (quellen ständig leicht), innen zucken weiße Blitze (die Wolken
// leuchten dabei von innen auf), zwei glänzende goldene Hörner mit Griff-Ringen, große runde, leuchtend weiße
// Kulleraugen mit dunklen Pupillen (nie schmal oder böse), dunkle Hufe mit knisterndem Lichtrand.
//
// Bau wie die Vierbeiner aus tiere.js, aber eigene Gelenke: Ursprung = Boden unter der Kopfmitte (so trifft die
// Kamera das Gesicht), der Körper reicht nach hinten (−Z). Gehen = Schritt, Rennen = Galopp mit gesenktem Kopf.
//   - Geste „schieben“ → Kopf tief, Vorderbeine gestemmt, Blitze flackern schneller (Kraftprobe an den Hörnern)
//   - Geste „stupsen“ (aktionen/081_aktionen.js) → senkt den Kopf und stupst sanft mit der Nase
//   - Geste „wolken_aufhellen“ → die Gewitterwolken werden hell und weich, die Blitze hören auf
//   - Hörner: Anker „hand_rechts“ = Griff am rechten Horn (−X), „hand_links“ = Griff am linken Horn (+X)
//     ("an": "stier.hand_rechts" für Effekte; die Hände der Kinder dorthin stellen)
//   - Parameter „sturm“ (1 = dunkles Gewittergrau … 0 = weiße Schönwetterwolke), „blitze“ an/aus
//
// Beispiel: "stier": { "koerper": "wolkenstier", "groesse": 1 }  (Schulter ≈ 4 m; 2 = 8 m)

import { registriereKoerper } from '../registry.js';
import { hex, hellig, mische } from '../farben.js';
import { THREE, kiste, zylinder, torus, material } from '../bau.js';
import { zeichneGesicht, gesichtsSchluessel } from '../gesicht.js';
import { gesichtsEbene, zeichneZusatz } from './gesicht_extra.js';
import { symbolGruppe, masseObjekt, anker, clamp, zahlAus } from './koerper_werkzeug.js';

const PI = Math.PI;

// ---------------------------------------------------------------- Maße (groesse 1, Meter)
const W = {
  beinL: 1.75,                       // Beingelenk über dem Boden (= Beinlänge)
  beinB: 0.8, beinT: 0.85,
  beinX: 0.82,
  vorneZ: -1.55, hintenZ: -4.75,     // Beingelenke (z relativ zum Ursprung unter dem Kopf)
  rumpf: { b: 2.5, h: 2.05, l: 4.5, y: 2.72, z: -3.1 },   // Kern des Rumpfs (Mitte)
  hals: { y: 2.95, z: -1.75 },       // Drehpunkt des Halses (vorn oben im Rumpf)
  kopfRel: [0, -0.05, 1.75],         // Kopfmitte relativ zum Halsdrehpunkt (Ruhe) → Kopfmitte (0, 2.9, 0)
  kopf: { b: 1.5, h: 1.3, t: 1.35 },
  schnauze: { b: 1.15, h: 0.62, t: 0.5, y: -0.32 },
  // Hornkurve im Kopf (rechte Seite = −X; links gespiegelt): Punkte von der Wurzel zur Spitze
  horn: [[-0.6, 0.4, -0.04], [-0.95, 0.44, -0.02], [-1.35, 0.47, 0.0], [-1.75, 0.5, 0.03], [-2.04, 0.62, 0.1], [-2.18, 0.86, 0.22], [-2.12, 1.1, 0.34]],
  hornR: [0.23, 0.19, 0.165, 0.14, 0.11, 0.07, 0.025],  // Radien entlang der Kurve (Wurzel … Spitze)
  griff: 0.39,                       // Griff-Mitte bei diesem Anteil der Hornlänge (0 = Wurzel, 1 = Spitze) – das gerade Stück quer
  griffBreite: 0.5,                  // Abstand der zwei Griff-Ringe (m, entlang des Horns) – die Kinderhände fassen knapp außen daneben
  schwanz: { y: 3.35, z: -5.35 },
};
const KOPF0 = [0, W.hals.y + W.kopfRel[1], W.hals.z + W.kopfRel[2]];   // Kopfmitte in Ruhe

// Druckhaltung (Geste „schieben“): Vorderteil sinkt, Hals senkt sich, Kopf hebt die Stirn etwas
const DRUCK = { senken: 0.3, hals: 0.94, kopf: -0.46, vorderbein: 0, hinterbein: 0.12 };

function wolkenstierMasse(a) {
  const g = a.groesse ?? 1;
  const kopfMitte = KOPF0[1] * g;
  return masseObjekt({
    art: 'vierbeiner',
    skala: (4.3 / 1.95) * g, kopfSkala: (W.kopf.h / 0.52) * g,
    bein_b: W.beinB * g, bein_l: W.beinL * g, bein_t: W.beinT * g, bein_x: W.beinX * g,
    huefte: W.rumpf.y * g, torso_b: W.rumpf.b * g, torso_h: W.rumpf.h * g, torso_t: W.rumpf.l * g,
    arm_b: W.beinB * g, arm_l: W.beinL * g, arm_x: W.beinX * g, arm_y: W.rumpf.h * g,
    kopf_b: W.kopf.b * g, kopf_h: W.kopf.h * g, kopf_t: W.kopf.t * g, hals: W.hals.y * g,
    kopfMitte, augen: kopfMitte + 0.25 * g, hoehe: 4.35 * g, brust: 2.7 * g,
    breite: 4.0 * g, schritt: 1.5 * g, reichweite: 0.9 * g,
  });
}

// ---------------------------------------------------------------- deterministischer Zufall
function rng(text) {
  let s = Math.floor(zahlAus(text) * 2147483646) + 1;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

// ---------------------------------------------------------------- Wolkenkugeln (Instanzen)
const kugelGeo = new Map();
function wolkenGeo() {
  if (!kugelGeo.has('k')) kugelGeo.set('k', new THREE.IcosahedronGeometry(1, 2));
  return kugelGeo.get('k');
}

/** Kugeln auf der Oberfläche einer Kiste (b × h × t um mitte) verteilen; boden = false spart die Unterseite aus. */
function kugelnAufKiste(r, mitte, b, h, t, n, rMin, rMax, { boden = true, vorne = true, hinten = true, oben = true } = {}) {
  const out = [];
  const flaechen = [];
  if (oben) flaechen.push(['y', 1, b * t * 1.4]);
  if (boden) flaechen.push(['y', -1, b * t * 0.6]);
  flaechen.push(['x', 1, h * t], ['x', -1, h * t]);
  if (vorne) flaechen.push(['z', 1, b * h]);
  if (hinten) flaechen.push(['z', -1, b * h]);
  const summe = flaechen.reduce((s, f) => s + f[2], 0);
  for (let i = 0; i < n; i++) {
    let u = r() * summe, f = flaechen[0];
    for (const ff of flaechen) { if (u < ff[2]) { f = ff; break; } u -= ff[2]; }
    const rad = rMin + (rMax - rMin) * r();
    const p = [mitte[0] + (r() - 0.5) * b * 0.92, mitte[1] + (r() - 0.5) * h * 0.92, mitte[2] + (r() - 0.5) * t * 0.92];
    const ein = rad * 0.45;   // Kugel steckt etwa zur Hälfte im Kern
    if (f[0] === 'x') p[0] = mitte[0] + f[1] * (b / 2 - ein + rad * 0.5);
    if (f[0] === 'y') p[1] = mitte[1] + f[1] * (h / 2 - ein + rad * 0.5);
    if (f[0] === 'z') p[2] = mitte[2] + f[1] * (t / 2 - ein + rad * 0.5);
    out.push({ p, r: rad, ph: r() * PI * 2, f: 0.7 + r() * 0.8 });
  }
  return out;
}

/** InstancedMesh aus Kugeln; quellen(t, staerke) lässt sie atmen (reine Funktion der Zeit). */
function wolkenGruppe(kugeln, mat) {
  const m = new THREE.InstancedMesh(wolkenGeo(), mat, Math.max(1, kugeln.length));
  m.castShadow = true; m.receiveShadow = true;
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3();
  const setze = (t, staerke) => {
    kugeln.forEach((k, i) => {
      const s = k.r * (1 + staerke * 0.07 * Math.sin(t * k.f * 2.1 + k.ph));
      P.set(k.p[0], k.p[1] + staerke * 0.03 * k.r * Math.sin(t * k.f * 1.3 + k.ph * 2), k.p[2]);
      S.set(s, s * 0.94, s);
      M.compose(P, Q, S);
      m.setMatrixAt(i, M);
    });
    m.instanceMatrix.needsUpdate = true;
  };
  setze(0, 0);
  m.computeBoundingSphere();
  if (m.boundingSphere) m.boundingSphere.radius *= 1.1;
  m.userData.quellen = setze;
  return m;
}

// ---------------------------------------------------------------- Blitze
/** Zickzack-Blitz aus dünnen Kisten von a nach b (lokale Koordinaten), n Knicke. */
function blitz(r, a, b, n, dicke, mat) {
  const g = new THREE.Group();
  const pts = [a];
  for (let i = 1; i < n; i++) {
    const u = i / n;
    const quer = (i % 2 ? 1 : -1) * (0.18 + 0.2 * r());
    pts.push([a[0] + (b[0] - a[0]) * u + quer * 0.3, a[1] + (b[1] - a[1]) * u + quer * 0.5, a[2] + (b[2] - a[2]) * u + quer * 0.4]);
  }
  pts.push(b);
  const V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), M = new THREE.Matrix4();
  for (let i = 1; i < pts.length; i++) {
    V1.set(...pts[i - 1]); V2.set(...pts[i]);
    const l = V1.distanceTo(V2);
    const seg = new THREE.Mesh(new THREE.BoxGeometry(dicke, dicke, l + dicke), mat);
    M.lookAt(V1, V2, Math.abs(V2.clone().sub(V1).normalize().dot(UP)) > 0.95 ? new THREE.Vector3(1, 0, 0) : UP);
    seg.quaternion.setFromRotationMatrix(M);
    seg.position.copy(V1).add(V2).multiplyScalar(0.5);
    seg.castShadow = false; seg.receiveShadow = false;
    seg.userData.keine_verdeckung = true;
    g.add(seg);
  }
  return g;
}

/**
 * Blitz-Zeitplan (reine Funktion der Zeit): die Zeit ist in Abschnitte von T = 1.3 s / tempo geteilt; in drei von vier
 * Abschnitten zuckt an zufälliger Stelle ein Doppel-Blitz (0.05 s hell, kurz aus, 0.06 s hell, Nachglühen).
 * Liefert null oder { staerke 0..1, welche: [Nummern der sichtbaren Blitze] }.
 */
function blitzEreignis(t, saat, tempo, anzahl) {
  const T = 1.3 / tempo;
  const k = Math.floor(t / T);
  const z = rng(`${saat}|blitz|${k}`);
  if (z() < 0.25) return null;
  const start = z() * (T - 0.22);
  const lt = t - k * T - start;
  if (lt < 0 || lt > 0.2) return null;
  const staerke = lt < 0.05 ? 1 : lt < 0.08 ? 0.12 : lt < 0.14 ? 0.8 : 0.8 * (1 - (lt - 0.14) / 0.06);
  const welche = [Math.floor(z() * anzahl)];
  if (z() < 0.6) welche.push(Math.floor(z() * anzahl));
  if (z() < 0.25) welche.push(Math.floor(z() * anzahl));
  return { staerke, welche };
}

// ---------------------------------------------------------------- Augen (über das gezeichnete Gesicht gemalt)
const AUGE_X = 92, AUGE_Y = 236;
function stern4(x, cx, cy, r) {
  x.beginPath();
  for (let i = 0; i < 8; i++) {
    const w = (i * PI) / 4 - PI / 2, rr = i % 2 ? r * 0.28 : r;
    const px = cx + Math.cos(w) * rr, py = cy + Math.sin(w) * rr;
    if (i) x.lineTo(px, py); else x.moveTo(px, py);
  }
  x.closePath();
}
/** Große runde, leuchtend weiße Augen mit dunkler Pupille (offen) bzw. weiße Bögen (Augen zu, lachen). */
const BRAUE_Y = 152;
/** linie = Farbe für Brauen und geschlossene Augen (hell auf Gewittergrau, dunkel auf weißer Wolke). */
function maleStierAugen(x, P, pupillenFarbe, linie, rand) {
  const form = P.augen_b && (P.augen_k || 0) > 0.5 ? P.augen_b : P.augen;
  x.save();
  x.lineCap = 'round'; x.lineJoin = 'round';
  // Brauen in der passenden Farbe übermalen (etwas dicker, deckt die gezeichneten)
  for (const s of [-1, 1]) {
    const bx = 256 + s * AUGE_X, by = BRAUE_Y - P.braue_hoehe * 24 - P.braue_schief * s * 13;
    x.save(); x.translate(bx, by); x.rotate(0.48 * s * P.braue_winkel);
    x.strokeStyle = linie; x.lineWidth = 15 * P.braue_dicke + 4;
    x.beginPath(); x.moveTo(-31, 3); x.quadraticCurveTo(0, -6, 31, 3); x.stroke();
    x.restore();
  }
  // Standard-Augen löschen (die runden Augen sind größer)
  x.globalCompositeOperation = 'destination-out';
  for (const s of [-1, 1]) { x.beginPath(); x.ellipse(256 + s * AUGE_X, AUGE_Y, 56, 62, 0, 0, 2 * PI); x.fill(); }
  x.globalCompositeOperation = 'source-over';
  const gr = P.auge_groesse;
  for (const s of [-1, 1]) {
    const cx = 256 + s * AUGE_X, cy = AUGE_Y;
    const zu = s > 0 ? P.zwinkern > 0.5 : false;
    if (form === 'bogen' || zu) {           // ^^ lachen / zwinkern
      x.strokeStyle = linie; x.lineWidth = 15;
      x.beginPath(); x.arc(cx, cy + 14, 30 * gr, PI + 0.4, 2 * PI - 0.4); x.stroke();
      continue;
    }
    if (form === 'zu') {                    // friedlich geschlossen
      x.strokeStyle = linie; x.lineWidth = 14;
      x.beginPath(); x.arc(cx, cy - 16, 30 * gr, 0.4, PI - 0.4); x.stroke();
      continue;
    }
    if (form === 'kneifen') {
      x.strokeStyle = linie; x.lineWidth = 14; const d = s < 0 ? 1 : -1, w = 24 * gr;
      x.beginPath(); x.moveTo(cx - d * w, cy - w * 0.85); x.lineTo(cx + d * w * 0.75, cy); x.lineTo(cx - d * w, cy + w * 0.85); x.stroke();
      continue;
    }
    if (form !== 'oval' && form !== 'kreis') continue;   // Herz, Stern, X, Spirale: Standard-Zeichnung
    const off = Math.max(0.08, Math.min(1.12, P.auge_offen));
    const R = 46 * gr;
    x.save(); x.translate(cx, cy); x.scale(1, Math.min(1, off));
    // weißer, leicht bläulicher Augapfel mit hellem Rand
    const grad = x.createRadialGradient(-R * 0.25, -R * 0.3, R * 0.1, 0, 0, R);
    grad.addColorStop(0, '#ffffff'); grad.addColorStop(0.75, '#f2f8ff'); grad.addColorStop(1, '#cfe3ff');
    x.fillStyle = grad; x.beginPath(); x.arc(0, 0, R, 0, 2 * PI); x.fill();
    x.lineWidth = 6; x.strokeStyle = rand; x.stroke();
    // große dunkle Pupille (folgt dem Blick), kleiner bei Schreck
    const pr = R * (form === 'kreis' ? 0.35 * P.pupille + 0.12 : 0.56);
    const px = P.blick_x * R * 0.32, py = -P.blick_y * R * 0.32;
    x.fillStyle = pupillenFarbe; x.beginPath(); x.arc(px, py, pr, 0, 2 * PI); x.fill();
    if (P.glanz > 0) {
      x.fillStyle = `rgba(255,255,255,${0.98 * P.glanz})`;
      x.beginPath(); x.arc(px + pr * 0.38, py - pr * 0.42, pr * 0.36, 0, 2 * PI); x.fill();
      x.beginPath(); x.arc(px - pr * 0.36, py + pr * 0.4, pr * 0.15, 0, 2 * PI); x.fill();
    }
    if (P.glitzer > 0.01) { x.fillStyle = `rgba(255,255,255,${0.95 * P.glitzer})`; stern4(x, px + pr * 0.42, py - pr * 0.1, pr * 0.45); x.fill(); }
    x.restore();
    // Oberlid bei halb geschlossenen Augen (müde, genervt, entschlossen): Wolkenfarbe deckt oben ab
    if (P.auge_offen < 0.95) {
      const k = clamp((0.95 - P.auge_offen) / 0.95);
      x.fillStyle = 'rgba(0,0,0,0)';
      x.save(); x.globalCompositeOperation = 'destination-out';
      x.beginPath(); x.rect(cx - R - 4, cy - R - 4, 2 * R + 8, (2 * R + 8) * k * 0.55); x.fill();
      x.restore();
    }
  }
  x.restore();
}

// ---------------------------------------------------------------- Horn: glatte, spitz zulaufende Röhre entlang einer Kurve
function radiusBei(radien, u) {
  const f = clamp(u) * (radien.length - 1), j = Math.min(radien.length - 2, Math.floor(f));
  return radien[j] + (radien[j + 1] - radien[j]) * (f - j);
}
const hornGeoCache = new Map();
function hornGeo(kurve, radien, seg = 28, rund = 14) {
  const key = kurve.points.map((p) => `${p.x.toFixed(3)},${p.y.toFixed(3)},${p.z.toFixed(3)}`).join('|') + '#' + radien.join(',');
  if (hornGeoCache.has(key)) return hornGeoCache.get(key);
  const fr = kurve.computeFrenetFrames(seg, false);
  const pos = [], idx = [];
  for (let i = 0; i <= seg; i++) {
    const u = i / seg, p = kurve.getPointAt(u), r = radiusBei(radien, u);
    const N = fr.normals[i], B = fr.binormals[i];
    for (let k = 0; k <= rund; k++) {
      const w = (k / rund) * 2 * PI, c = Math.cos(w), sn = Math.sin(w);
      pos.push(p.x + r * (c * N.x + sn * B.x), p.y + r * (c * N.y + sn * B.y), p.z + r * (c * N.z + sn * B.z));
    }
  }
  for (let i = 0; i < seg; i++) for (let k = 0; k < rund; k++) {
    const a = i * (rund + 1) + k, b = (i + 1) * (rund + 1) + k;
    idx.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  hornGeoCache.set(key, g);
  return g;
}

// ---------------------------------------------------------------- Bau
function baueWolkenstier(ctx, a) {
  const g = a.groesse ?? 1;
  const m = wolkenstierMasse(a);
  const r = rng(`${ctx.seed}|${ctx.id}|wolkenstier`);
  const sturm0 = clamp(a.sturm ?? 1);
  const mitBlitzen = a.blitze !== false;
  const hornFarbe = hex(a.hornfarbe, '#f2c230');
  const augenFarbe = hex(a.augenfarbe, '#1b2340');
  const DUNKEL = '#666f80', HELL = '#eef2f8';
  const wolkenFarbe = (s) => mische(HELL, DUNKEL, s);

  // Materialien (eigen: Farbe und Leuchten ändern sich je Bild)
  const wolke = material(wolkenFarbe(sturm0), { rau: 1, eigen: true });
  wolke.emissive = new THREE.Color('#323d52'); wolke.emissiveIntensity = 0.55;
  const schnauzeMat = material(hellig(wolkenFarbe(sturm0), 0.22), { rau: 0.95, eigen: true });
  schnauzeMat.emissive = new THREE.Color('#323d52'); schnauzeMat.emissiveIntensity = 0.5;
  const gold = material(hornFarbe, { rau: 0.25, metall: 0.65, leuchten: 0.42, leucht_farbe: '#ffcf4a' });
  const goldGriff = material(hellig(hornFarbe, -0.25), { rau: 0.35, metall: 0.6, leuchten: 0.25, leucht_farbe: '#e0a020' });
  const hufMat = material('#2a303c', { rau: 0.5, metall: 0.2 });
  const blitzMat = material('#ffffff', { rau: 1, leuchten: 3.2, leucht_farbe: '#d8efff', eigen: true });
  const funkenMat = material('#ffffff', { rau: 1, leuchten: 2.6, leucht_farbe: '#a8dcff', eigen: true });
  const randMat = material('#9fd8ff', { rau: 0.6, leuchten: 1.1, leucht_farbe: '#8fd0ff', eigen: true });

  const wurzel = new THREE.Group(); wurzel.name = `figur:${ctx.id}`;
  const dreh = new THREE.Group(); wurzel.add(dreh);
  const S = new THREE.Group(); S.scale.setScalar(g); dreh.add(S);   // alles in Metern für groesse 1

  // Rumpf: dreht sich um die Hinterbeine (Vorderteil sinkt beim Schieben)
  const rumpf = new THREE.Group(); rumpf.position.set(0, W.beinL, W.hintenZ); rumpf.rotation.order = 'YXZ'; S.add(rumpf);
  const R0 = [0, W.rumpf.y - W.beinL, W.rumpf.z - W.hintenZ];
  rumpf.add(kistePos(W.rumpf.b, W.rumpf.h, W.rumpf.l, wolke, R0, 0.6));
  const wolkenTeile = [];
  const rumpfK = kugelnAufKiste(r, R0, W.rumpf.b, W.rumpf.h, W.rumpf.l, 64, 0.42, 0.72, { boden: true });
  // Buckel über den Schultern und Brust vorn
  for (let i = 0; i < 9; i++) rumpfK.push({ p: [(r() - 0.5) * 1.9, R0[1] + W.rumpf.h / 2 + 0.15 + r() * 0.25, R0[2] + W.rumpf.l / 2 - 0.5 - r() * 1.4], r: 0.55 + r() * 0.3, ph: r() * 7, f: 0.7 + r() * 0.8 });
  for (let i = 0; i < 6; i++) rumpfK.push({ p: [(r() - 0.5) * 1.8, R0[1] - 0.4 + r() * 1.1, R0[2] + W.rumpf.l / 2 + 0.05 + r() * 0.2], r: 0.5 + r() * 0.25, ph: r() * 7, f: 0.7 + r() * 0.8 });
  const rumpfW = wolkenGruppe(rumpfK, wolke); rumpf.add(rumpfW); wolkenTeile.push(rumpfW);

  // Hals (Drehpunkt vorn oben im Rumpf)
  const hals = new THREE.Group(); hals.rotation.order = 'YXZ';
  hals.position.set(0, W.hals.y - W.beinL, W.hals.z - W.hintenZ); rumpf.add(hals);
  const HL = Math.hypot(W.kopfRel[1], W.kopfRel[2]);
  const halsKern = kistePos(1.35, 1.25, HL * 0.95, wolke, [0, W.kopfRel[1] / 2 + 0.05, W.kopfRel[2] / 2 - 0.1], 0.45);
  hals.add(halsKern);
  const halsK = kugelnAufKiste(r, [0, W.kopfRel[1] / 2 + 0.1, W.kopfRel[2] / 2 - 0.15], 1.35, 1.25, HL * 0.9, 16, 0.38, 0.56, { boden: true, vorne: false, hinten: false });
  const halsW = wolkenGruppe(halsK, wolke); hals.add(halsW); wolkenTeile.push(halsW);

  // Kopf
  const kopf = new THREE.Group(); kopf.rotation.order = 'YXZ'; kopf.position.set(...W.kopfRel); hals.add(kopf);
  const KB = W.kopf.b, KH = W.kopf.h, KT = W.kopf.t;
  kopf.add(kistePos(KB, KH, KT, wolke, [0, 0, 0], 0.32));
  const kopfK = [];
  // Wolkenschopf oben zwischen den Hörnern, Hinterkopf, Backen
  for (let i = 0; i < 7; i++) kopfK.push({ p: [(r() - 0.5) * 1.0, KH / 2 + 0.02 + r() * 0.12, -0.35 + r() * 0.55], r: 0.26 + r() * 0.12, ph: r() * 7, f: 0.8 + r() * 0.8 });
  for (let i = 0; i < 6; i++) kopfK.push({ p: [(r() - 0.5) * 1.2, (r() - 0.3) * 0.9, -KT / 2 - 0.02], r: 0.3 + r() * 0.12, ph: r() * 7, f: 0.8 + r() * 0.8 });
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) kopfK.push({ p: [s * (KB / 2 + 0.02), -0.25 + i * 0.28, -0.25 + r() * 0.3], r: 0.24 + r() * 0.08, ph: r() * 7, f: 0.8 + r() * 0.8 });
  const kopfW = wolkenGruppe(kopfK, wolke); kopf.add(kopfW); wolkenTeile.push(kopfW);
  // Schnauze (heller) mit Nüstern
  const SB = W.schnauze.b, SH = W.schnauze.h, ST = W.schnauze.t;
  const schnZ = KT / 2 + ST / 2 - 0.08;
  kopf.add(kistePos(SB, SH, ST, schnauzeMat, [0, W.schnauze.y, schnZ], 0.2));
  for (const s of [-1, 1]) {
    const n = zylinder(0.075, 0.075, 0.05, '#2a3140', { segmente: 16, rau: 0.6 });
    n.rotation.x = PI / 2; n.scale.set(1.15, 0.8, 1); n.position.set(s * 0.21, W.schnauze.y + SH / 2 - 0.12, schnZ + ST / 2 + 0.005); kopf.add(n);
  }
  // Gesicht: Augen und Brauen auf der Stirn, Mund auf der Schnauze
  const obenH = (KH / 2 - 0.04) - (W.schnauze.y + SH / 2);
  const gesicht = gesichtsEbene(THREE, { breite: KB * 0.9, hoehe: obenH, augenfarbe: '#1d2330', braue: '#e9eff8', ausschnitt: [0.04, 105 / 512, 0.96, 321 / 512] });
  gesicht.mesh.position.set(0, W.schnauze.y + SH / 2 + obenH / 2, KT / 2 + 0.004); kopf.add(gesicht.mesh);
  gesicht.mesh.material.emissive = new THREE.Color('#ffffff');
  gesicht.mesh.material.emissiveMap = gesicht.textur;
  gesicht.mesh.material.emissiveIntensity = 0.9;
  const maul = gesicht.flaeche(SB * 0.78, SH * 0.6, [146 / 512, 338 / 512, 366 / 512, 446 / 512]);
  maul.position.set(0, W.schnauze.y - 0.12, schnZ + ST / 2 + 0.004); kopf.add(maul);
  // Hörner (Gold, glatt gebogen, mit zwei Griff-Ringen) – Kurve aus W.horn, links gespiegelt
  const hornGriffe = {};
  for (const s of [-1, 1]) {
    const hg = new THREE.Group(); kopf.add(hg);
    const kurve = new THREE.CatmullRomCurve3(W.horn.map(([x, y, z]) => new THREE.Vector3(s < 0 ? x : -x, y, z)));
    const h = new THREE.Mesh(hornGeo(kurve, W.hornR), gold); h.castShadow = true; hg.add(h);
    const spitze = new THREE.Mesh(new THREE.SphereGeometry(W.hornR[W.hornR.length - 1], 10, 8), gold); spitze.position.copy(kurve.getPointAt(1)); hg.add(spitze);
    const mitte = kurve.getPointAt(W.griff);
    const rad = radiusBei(W.hornR, W.griff);
    const dl = W.griffBreite / 2 / kurve.getLength();
    for (const d of [-dl, dl]) {
      const u = W.griff + d;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(radiusBei(W.hornR, u) * 1.04, 0.035, 8, 22), goldGriff);
      ring.position.copy(kurve.getPointAt(u));
      ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), kurve.getTangentAt(u));
      hg.add(ring);
    }
    const wurzelPuff = wolkenGruppe([{ p: [(s < 0 ? W.horn[0][0] : -W.horn[0][0]) * 0.98, W.horn[0][1] - 0.04, W.horn[0][2]], r: 0.3, ph: s, f: 1 }], wolke);
    kopf.add(wurzelPuff); wolkenTeile.push(wurzelPuff);
    hornGriffe[s] = anker(THREE, kopf, [mitte.x, mitte.y, mitte.z]);
    hornGriffe[s].userData.radius = rad;
  }

  // Beine (am gedrehten Rahmen „S“, Gelenk oben; die Vorderbeine folgen dem sinkenden Vorderteil)
  const beine = {};
  const bein = (sx, vorne) => {
    const grp = new THREE.Group(); grp.rotation.order = 'YXZ'; S.add(grp);
    const L = W.beinL;
    grp.add(kistePos(W.beinB * 0.86, L - 0.25, W.beinT * 0.86, wolke, [0, -(L - 0.25) / 2 + 0.05, 0], 0.3));
    const bk = [];
    for (let i = 0; i < 4; i++) bk.push({ p: [(r() - 0.5) * 0.5, -0.05 - r() * 0.5, (r() - 0.5) * 0.5], r: 0.42 + r() * 0.12, ph: r() * 7, f: 0.8 + r() * 0.7 });
    for (let i = 0; i < 5; i++) { const w = (i / 5) * 2 * PI; bk.push({ p: [Math.cos(w) * 0.36, -L + 0.5, Math.sin(w) * 0.38], r: 0.2, ph: r() * 7, f: 1 + r() }); }
    const bw = wolkenGruppe(bk, wolke); grp.add(bw); wolkenTeile.push(bw);
    const huf = kistePos(W.beinB * 0.92, 0.32, W.beinT * 1.02, hufMat, [0, -L + 0.16, 0.04], 0.08); grp.add(huf);
    const rand = kistePos(W.beinB * 0.98, 0.06, W.beinT * 1.08, randMat, [0, -L + 0.06, 0.04], 0.03); grp.add(rand);
    // knisternde Funken am Huf
    const funken = [];
    for (let i = 0; i < 2; i++) {
      const w = r() * 2 * PI;
      const f = blitz(r, [Math.cos(w) * 0.42, -L + 0.05, Math.sin(w) * 0.42], [Math.cos(w) * 0.75, -L + 0.3 + r() * 0.25, Math.sin(w) * 0.75], 3, 0.035, funkenMat);
      grp.add(f); funken.push({ f, ph: r(), rate: 3 + r() * 3 });
    }
    grp.userData = { sx, vorne, funken };
    return grp;
  };
  beine.vR = bein(-1, true); beine.vL = bein(1, true); beine.hR = bein(-1, false); beine.hL = bein(1, false);

  // Schwanz (Wolkenkette mit dicker Quaste)
  const schwanzBasis = new THREE.Group(); schwanzBasis.position.set(0, W.schwanz.y - W.beinL, W.schwanz.z - W.hintenZ); rumpf.add(schwanzBasis);
  const schwanz = new THREE.Group(); schwanzBasis.add(schwanz);
  const sk = [];
  for (let i = 0; i < 5; i++) sk.push({ p: [0, -0.25 - i * 0.32, -0.1 - i * 0.06], r: 0.2 - i * 0.015, ph: i, f: 1.2 });
  for (let i = 0; i < 5; i++) sk.push({ p: [(r() - 0.5) * 0.3, -1.75 - r() * 0.3, -0.35 + (r() - 0.5) * 0.3], r: 0.22 + r() * 0.1, ph: r() * 7, f: 1.2 });
  const schwanzW = wolkenGruppe(sk, wolke); schwanz.add(schwanzW); wolkenTeile.push(schwanzW);

  // Blitze im Inneren (an der Oberfläche zwischen den Kugeln sichtbar)
  const blitze = [];
  if (mitBlitzen) {
    const orte = [
      [rumpf, [R0[0] + 1.35, R0[1] + 0.6, R0[2] + 1.2], [R0[0] + 1.4, R0[1] - 0.5, R0[2] - 0.3]],
      [rumpf, [R0[0] - 1.35, R0[1] + 0.7, R0[2] + 0.4], [R0[0] - 1.4, R0[1] - 0.4, R0[2] + 1.6]],
      [rumpf, [R0[0] + 1.35, R0[1] + 0.3, R0[2] - 0.8], [R0[0] + 1.4, R0[1] - 0.7, R0[2] - 1.9]],
      [rumpf, [R0[0] - 1.35, R0[1] + 0.4, R0[2] - 1.0], [R0[0] - 1.38, R0[1] - 0.6, R0[2] - 2.1]],
      [rumpf, [R0[0] - 0.6, R0[1] + 1.25, R0[2] + 1.6], [R0[0] + 0.7, R0[1] + 1.3, R0[2] + 0.2]],
      [rumpf, [R0[0] + 0.4, R0[1] + 1.25, R0[2] - 0.6], [R0[0] - 0.5, R0[1] + 1.25, R0[2] - 2.0]],
      [rumpf, [R0[0] + 0.5, R0[1] + 0.2, R0[2] + W.rumpf.l / 2 + 0.25], [R0[0] - 0.4, R0[1] - 0.8, R0[2] + W.rumpf.l / 2 + 0.2]],
      [hals, [0.7, 0.4, 0.4], [0.72, -0.4, 1.3]],
      [hals, [-0.7, 0.3, 0.3], [-0.72, -0.5, 1.2]],
    ];
    orte.forEach(([eltern, a0, b0], i) => {
      const b = blitz(r, a0, b0, 5, 0.07, blitzMat);
      eltern.add(b);
      blitze.push({ b, ph: r(), rate: 0.55 + r() * 0.6, nr: i });
    });
  }

  // Anker
  const A = {};
  const sb = W.schnauze;
  A.kopf = anker(THREE, kopf, [0, 0.1, 0]);
  A.gesicht = anker(THREE, kopf, [0, 0.05, KT / 2]);
  A.augen = anker(THREE, kopf, [0, 0.22, KT / 2]);
  A.oben = anker(THREE, kopf, [0, KH / 2 + 0.7, 0]);
  A.brust = anker(THREE, rumpf, [0, R0[1], R0[2] + W.rumpf.l / 2 + 0.3]);
  A.mitte = anker(THREE, rumpf, [0, R0[1], R0[2]]);
  A.fuesse = anker(THREE, wurzel, [0, 0.05, 0]);
  A.hand_rechts = hornGriffe[-1];
  A.hand_links = hornGriffe[1];
  A.nase = anker(THREE, kopf, [0, sb.y, schnZ + ST / 2 + 0.05]);
  wurzel.userData.leinen_punkt = A.nase;
  const sym = symbolGruppe(THREE, 2.2);
  sym.gruppe.position.set(0, KH / 2 + 0.55, 0); kopf.add(sym.gruppe);

  // ---------------------------------------------------------------- Pose
  const zustand = { druck: 0, tief: 0, run: 0, hell: 0, laeuft: 0 };
  function beinSetzen(grp, pos, winkel, spreiz) { grp.position.set(...pos); grp.rotation.set(winkel, 0, spreiz); }

  const fig = {
    id: ctx.id, masse: m, wurzel,
    gelenke: { koerper: hals, kopf, arm_r: beine.vR, arm_l: beine.vL, bein_r: beine.hR, bein_l: beine.hL },
    anker: A,
    setzePose(p) {
      const k0 = p.koerper || [0, 0, 0], kp = p.kopf || [0, 0, 0];
      const lean = k0[0] || 0;
      const armX = ((p.arm_r[0] || 0) + (p.arm_l[0] || 0)) / 2;
      const druck = clamp((-armX - 0.6) / 0.8) * clamp(lean / 0.25);      // schieben: Arme vor + vorgebeugt
      const tief = clamp(lean / 0.38);                                      // Kopf senken (schieben, stupsen, Galopp)
      const sRaw = 0.5 * ((p.bein_l[0] || 0) - (p.bein_r[0] || 0));
      const run = clamp((lean - 0.08) / 0.14) * (1 - druck);
      const laeuft = clamp(Math.abs(sRaw) * 3 + run);
      zustand.druck = druck; zustand.tief = tief; zustand.run = run; zustand.laeuft = laeuft;
      zustand.hell = clamp(Array.isArray(p.wolken_hell) ? p.wolken_hell[0] : 0);

      // ganzer Körper: Versatz (menschliche Gesten-Werte × Größe), Drehung, Squash
      const ms = m.skala;
      const sk = p.skala || [1, 1, 1];
      const kx = clamp(p.kippen[0] || 0, -0.6, 0.6), kz = clamp(p.kippen[2] || 0, -0.6, 0.6);
      dreh.position.set((p.wurzel[0] || 0) * ms, (p.wurzel[1] || 0) * ms * 0.6, (p.wurzel[2] || 0) * ms);
      dreh.rotation.set(kx, p.kippen[1] || 0, kz);
      dreh.scale.set(sk[0], sk[1], sk[2]);

      // Rumpf neigt sich um die Hinterbeine: das Vorderteil sinkt beim Schieben (und wippt im Galopp)
      const dz = W.vorneZ - W.hintenZ;
      const sn = clamp(sRaw / 0.6, -1.3, 1.3);
      const senken = DRUCK.senken * druck + 0.06 * run * sn;
      const beta = Math.asin(clamp(senken / dz, -0.3, 0.3));
      rumpf.rotation.set(beta, 0.25 * (k0[1] || 0), 0.3 * (k0[2] || 0));
      // Hals und Kopf
      const halsW = DRUCK.hals * tief;
      hals.rotation.set(halsW, 0.35 * (k0[1] || 0) + 0.3 * (kp[1] || 0), 0);
      kopf.rotation.set(DRUCK.kopf * tief + clamp(kp[0], -0.6, 0.7) * 0.9, clamp(kp[1], -0.9, 0.9) * 0.6, clamp(kp[2], -0.5, 0.5) * 0.7);

      // Beine: Hinterbeine stehen (Gang aus bein_r/bein_l), Vorderbeine folgen dem Rumpf und stemmen sich
      const L = W.beinL;
      const vy = L - Math.sin(beta) * dz, vz = W.hintenZ + Math.cos(beta) * dz;
      const ab = clamp(senken / L, -0.5, 0.5);
      const stemmW = Math.acos(clamp(1 - Math.max(0, ab), 0.5, 1));       // Vorderbeine schräg nach vorn
      const A1 = 0.55 * (1 - run) + 0.75 * run;
      const gH = (seite) => clamp((seite < 0 ? p.bein_r[0] : p.bein_l[0]) || 0, -1.2, 1.2);
      const galoppV = -1.0 * sn * run * 0.55, galoppH = 0.85 * sn * run * 0.55;
      beinSetzen(beine.hR, [-W.beinX, L, W.hintenZ], (gH(-1) * A1) * (1 - run) + galoppH + DRUCK.hinterbein * druck, 0);
      beinSetzen(beine.hL, [W.beinX, L, W.hintenZ], (gH(1) * A1) * (1 - run) + galoppH * 0.9 + DRUCK.hinterbein * druck, 0);
      beinSetzen(beine.vR, [-W.beinX, vy, vz], (gH(1) * A1) * (1 - run) + galoppV - stemmW, 0);
      beinSetzen(beine.vL, [W.beinX, vy, vz], (gH(-1) * A1) * (1 - run) + galoppV * 1.1 - stemmW, 0);
    },
    setzeGesicht(P0, t) {
      const P = gesicht.setze({ ...P0, auge_groesse: P0.auge_groesse * 1.15, wangen: 0, roetung: 0 }, t);
      maleWennNoetig(P, t);
      const { druck, tief, run, hell, laeuft } = zustand;
      // Sturm: Grundwert × (1 − aufhellen)
      const st = sturm0 * (1 - hell);
      // Blitze: ein Doppel-Blitz an 1–3 Stellen etwa alle 1.3 s (beim Schieben doppelt so oft)
      const aktiv = mitBlitzen && st > 0.25;
      const ereignis = aktiv ? blitzEreignis(t, `${ctx.seed}|${ctx.id}`, 1 + 1.4 * druck + 0.5 * run, blitze.length) : null;
      const blitzLicht = ereignis ? ereignis.staerke : 0;
      for (const b of blitze) b.b.visible = !!ereignis && ereignis.staerke > 0.3 && ereignis.welche.includes(b.nr);
      // Wolkenfarbe und inneres Leuchten
      wolke.color.set(wolkenFarbe(st));
      schnauzeMat.color.set(hellig(wolkenFarbe(st), 0.22));
      const glut = (aktiv ? 0.55 * blitzLicht : 0) * st;
      wolke.emissive.set(mische('#323d52', '#f2f6ff', 1 - st)).lerp(new THREE.Color('#9fc8ff'), clamp(glut * 1.2));
      wolke.emissiveIntensity = (0.55 + 0.15 * (1 - st)) + glut * 0.7;
      schnauzeMat.emissive.copy(wolke.emissive); schnauzeMat.emissiveIntensity = wolke.emissiveIntensity * 0.9;
      blitzMat.emissiveIntensity = 3.2 * (0.7 + 0.3 * Math.sin(t * 60));
      // Funken an den Hufen (knistern beim Laufen und Stemmen)
      const knister = aktiv ? clamp(0.35 + laeuft + druck) : 0;
      for (const grp of Object.values(beine)) {
        for (const f of grp.userData.funken) {
          const u = ((t * f.rate + f.ph) % 1 + 1) % 1;
          f.f.visible = knister > 0.01 && u < 0.18 * knister;
        }
      }
      randMat.emissiveIntensity = 0.6 + 1.2 * (aktiv ? 1 : 0.2) * (0.6 + 0.4 * Math.sin(t * 23));
      // Wolken quellen (stärker beim Laufen und Schieben); Schwanz pendelt
      const quell = 1 + 0.8 * laeuft + 0.6 * druck;
      for (const w of wolkenTeile) w.userData.quellen(t, quell);
      schwanz.rotation.set(0.35 + 0.5 * run + 0.15 * Math.sin(t * 1.7), 0.35 * Math.sin(t * 1.3), 0.12 * Math.sin(t * 2.1));
      sym.zeige(P, t);
    },
  };

  // runde Augen über das gezeichnete Gesicht malen (gleicher Schlüssel wie gesichtsEbene → deterministisch)
  const gx = gesicht.canvas.getContext('2d');
  let letzter = '';
  const LINIE = ['#f2f7ff', '#c9d3e2', '#8f9bb0', '#58647a', '#2c3444'];
  const RAND = ['rgba(120,150,200,0.9)', 'rgba(105,130,175,0.95)', '#6f7f9c', '#4f5d78', '#36405a'];
  function maleWennNoetig(P, t) {
    const stufe = Math.round(clamp((0.62 - sturm0 * (1 - zustand.hell)) / 0.4) * 4);   // 0 = Gewitter … 4 = weiße Wolke
    const key = gesichtsSchluessel(P, P.traenen > 0.01 ? Math.floor(t * 30) : 0) + '|' + stufe;
    if (key === letzter) return;
    letzter = key;
    // ganz neu zeichnen (reine Funktion von Ausdruck + Stufe – unabhängig davon, welches Bild vorher dran war)
    zeichneGesicht(gx, P, { augenfarbe: '#1d2330', braue_farbe: '#e9eff8', zusatz: [zeichneZusatz], t: (P.traenen > 0.01 ? Math.floor(t * 30) : 0) / 30 });
    maleStierAugen(gx, P, augenFarbe, LINIE[stufe], RAND[stufe]);
    gesicht.textur.needsUpdate = true;
  }
  return fig;
}

/** Abgerundete Kiste mit Material an Position p (Mitte). */
function kistePos(b, h, t, mat, p, rund) {
  const k = kiste(b, h, t, '#ffffff', { rund, material: mat });
  k.position.set(p[0], p[1], p[2]);
  k.castShadow = true; k.receiveShadow = true;
  return k;
}

registriereKoerper({
  name: 'wolkenstier', aliase: ['gewitterstier', 'himmelsstier', 'cloud_bull', 'thundercloud_bull'],
  beschreibung: 'Riesiger, freundlicher Stier aus Gewitterwolken (Film 081): Körper aus dicken, leicht quellenden Wolkenkugeln, innen zucken weiße Blitze (die Wolken leuchten auf), zwei glänzende goldene Hörner mit Griff-Ringen (Anker „hand_rechts“/„hand_links“ = Horngriffe), große runde, leuchtend weiße Kulleraugen, dunkle Hufe mit knisterndem Lichtrand; galoppiert mit gesenktem Kopf, „schieben“ = Kopf tief gegen die Hörner-Halter, „stupsen“ = Nase sanft anstupsen, „wolken_aufhellen“ = wird zur weißen Schönwetterwolke.',
  parameter: {
    groesse: { typ: 'zahl', min: 0.3, max: 3, standard: 1, beschreibung: 'Skalierung (1 = Schulter ≈ 4 m, Hörner 4.4 m breit; 2 = 8 m)' },
    sturm: { typ: 'zahl', min: 0, max: 1, standard: 1, beschreibung: '1 = dunkles Gewittergrau mit Blitzen … 0 = weiße Schönwetterwolke' },
    blitze: { typ: 'bool', standard: true, beschreibung: 'Blitze zucken im Inneren (nur bei sturm > 0.25)' },
    hornfarbe: { typ: 'farbe', standard: '#f2c230', beschreibung: 'Hörner (gold, leuchten leicht)' },
    augenfarbe: { typ: 'farbe', standard: '#1b2340', beschreibung: 'Pupillen (dunkles Nachtblau) in den weißen Augen' },
  },
  masse: (a) => wolkenstierMasse(a),
  baue: (ctx, a) => baueWolkenstier(ctx, a),
});

export { W as WOLKENSTIER_MASSE, DRUCK as WOLKENSTIER_DRUCK };
