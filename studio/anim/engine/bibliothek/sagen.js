// Gemeinsame Bauteile der Sagenwelt (Serien 093 „Monkey King“ und 094 „God of Wrath“): Würfel-Berge, Pfirsichbäume,
// Wolkenmeer, Pagoden, Tore, Laternen, Säulen, schwebende Felsen. Registriert nichts, wird nur importiert.
// Alles aus Instanzen (ein Draw-Call je Sorte) und ohne eigene Lichter – die Orte setzen höchstens zwei Lampen.
import { instanzen, keineVerdeckung } from './teile.js';
import { hellig } from '../farben.js';

export const PI = Math.PI;
export const pick = (r, a) => a[Math.min(a.length - 1, Math.floor(r() * a.length))];
/** Viele Würfel auf einmal: Liste { pos, s: [b,h,t], rot?, farbe } (pos = Mitte). */
export function wuerfel(ctx, liste, o = {}) {
  const m = instanzen(ctx, ctx.bau.kiste(1, 1, 1, '#ffffff', { rund: o.rund ?? 0.07 }).geometry,
    ctx.bau.material('#ffffff', { rau: o.rau ?? 0.9, metall: o.metall ?? 0, ...(o.leuchten ? { leuchten: o.leuchten, leucht_farbe: o.leucht_farbe || '#ffffff' } : {}) }),
    liste, { farben: true, schatten: o.schatten !== false });
  return o.frei ? keineVerdeckung(m) : m;
}
/** Klotz-Eintrag: Unterkante y. */
export const K = (b, h, t, x, y, z, farbe, rot = 0) => ({ pos: [x, y + h / 2, z], s: [b, h, t], farbe, rot });

/**
 * Würfel-Berg aus Ringen: R (Fußradius), h (Höhe), schichten, p (Form: > 1 spitz), farben (Fels), gras (Farben der Kappen
 * oder null), luecke(a, u) → true lässt Steine weg (z. B. für einen Wasserfall). Fuß bei y = 0.
 */
export function berg(ctx, o) {
  const r = ctx.zufall, L = [], G = [];
  const { R = 8, h = 10, schichten = 7, p = 1.2, farben = ['#8b8f98', '#7b808b', '#9a9ea6'], gras = null, luecke = null, x: X = 0, z: Z = 0, y: Y = 0, dichte = 1, vorne = false } = o;
  const H = h / schichten;
  for (let k = 0; k < schichten; k++) {
    const u = k / schichten, rk = R * Math.pow(1 - u, p) + 0.35 * H, s = Math.max(H * 1.05, R * 0.2 * (1 - 0.45 * u));
    const n = Math.max(3, Math.round((2 * PI * rk * dichte) / (s * 0.86)));
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 2 * PI + k * 0.37 + (r() - 0.5) * 0.12;
      if (vorne && Math.cos(a) < -0.35) continue;                    // Rückseite weglassen (sieht niemand)
      if (luecke && luecke(a, u)) continue;
      const hh = H * (1.05 + r() * 0.75), d = rk - s * 0.35 + (r() - 0.5) * 0.3 * s, x = X + Math.sin(a) * d, z = Z + Math.cos(a) * d, y = Y + k * H - 0.1;
      const b = s * (0.95 + r() * 0.35), t = s * (0.95 + r() * 0.35), w = (a * 180) / PI + (r() - 0.5) * 16;
      L.push(K(b, hh, t, x, y, z, hellig(pick(r, farben), (r() - 0.5) * 0.1), w));
      if (gras && r() < 0.72) G.push(K(b * 1.04, 0.16 * H + 0.05, t * 1.04, x, y + hh - 0.04, z, hellig(pick(r, gras), (r() - 0.5) * 0.08), w));
    }
    L.push(K(rk * 1.5, H * 1.05, rk * 1.5, X, Y + k * H, Z, farben[0], 45 * (k % 2)));   // Kern
  }
  const g = new ctx.THREE.Group(); g.add(wuerfel(ctx, L, { rau: 0.95 }));
  if (G.length) g.add(wuerfel(ctx, G, { rau: 0.95 }));
  return g;
}

/** Pfirsichbäume (alle zusammen instanziert): liste [{x, z, s, y?}], kronen-Farben, fruechte je Baum, Fruchtgröße. */
export function pfirsichbaeume(ctx, liste, o = {}) {
  const r = ctx.zufall, { bau, THREE } = ctx, S = [], B = [], F = [], Bl = [];
  const kr = o.kronen || ['#f7a8c4', '#f58fb2', '#fbc4d6', '#ee7fa6'], n = o.fruechte ?? 5, fs = o.frucht ?? 0.2;
  for (const { x, z, s = 1, y = 0 } of liste) {
    const dreh = r() * 360;
    S.push(K(0.42 * s, 1.5 * s, 0.42 * s, x, y - 0.1, z, '#6e4427', dreh), { pos: [x + 0.18 * s, y + 1.9 * s, z], s: [0.34 * s, 1.3 * s, 0.34 * s], rot: [0, dreh, 16], farbe: '#7a4d2d' }, { pos: [x - 0.42 * s, y + 1.95 * s, z + 0.1 * s], s: [0.24 * s, 1.0 * s, 0.24 * s], rot: [0, dreh, -38], farbe: '#6e4427' });
    const M = [[0, 3.1, 0, 1.25], [0.95, 2.75, 0.2, 0.95], [-0.95, 2.7, 0.1, 0.95], [0.25, 2.8, 0.9, 0.85], [-0.2, 2.85, -0.85, 0.9], [0.1, 3.85, 0, 0.8]];
    for (const [dx, dy, dz, k] of M) B.push({ pos: [x + dx * s, y + dy * s, z + dz * s], s: k * s * (0.92 + r() * 0.2), rot: [r() * 90, r() * 360, 0], farbe: hellig(pick(r, kr), (r() - 0.5) * 0.08) });
    for (let i = 0; i < n; i++) { const a = r() * 2 * PI, d = (0.75 + r() * 0.75) * s, hy = (2.05 + r() * 0.75) * s; F.push({ pos: [x + Math.sin(a) * d, y + hy, z + Math.abs(Math.cos(a)) * d * 0.9 + 0.35 * s], s: fs * (0.85 + r() * 0.3), rot: r() * 360, farbe: pick(r, ['#ffb36b', '#ff9a7a', '#ffc27a']) }); }
    for (let i = 0; i < 7; i++) Bl.push({ pos: [x + (r() - 0.5) * 3.4 * s, y + 0.03, z + (r() - 0.5) * 3 * s], s: [0.13, 0.03, 0.1], rot: r() * 360, farbe: pick(r, kr) });
  }
  const g = new THREE.Group();
  g.add(wuerfel(ctx, S, { rau: 0.95 }));
  g.add(keineVerdeckung(instanzen(ctx, bau.kugel(1, '#ffffff', { detail: 1 }).geometry, bau.material('#ffffff', { rau: 0.95, flach: true }), B, { farben: true })));
  if (F.length) g.add(keineVerdeckung(instanzen(ctx, bau.kugel(1, '#ffffff', { detail: 2 }).geometry, bau.material('#ffffff', { rau: 0.5, leuchten: o.glut ?? 0.12, leucht_farbe: '#ffb45a' }), F, { farben: true, schatten: false })));
  if (o.blueten !== false) g.add(keineVerdeckung(wuerfel(ctx, Bl, { schatten: false })));
  return g;
}

/** Wolkenmeer: viele weiche Kugeln. liste [{pos, s}] oder n zufällige im Ring [r0, r1] (vorn frei bis z0). */
export function wolkenmeer(ctx, o = {}) {
  const r = ctx.zufall, { bau } = ctx, L = [];
  const { n = 60, r0 = 0, r1 = 30, y = -1.4, dy = 0.7, s0 = 1.4, s1 = 3.2, farbe = '#ffffff', glut = 0.35, leucht = '#fff0e4', flach = 0.62, z0 = 99, hoch = 0 } = o;
  for (let i = 0; i < n; i++) {
    const a = i * 2.39996, d = r0 + (r1 - r0) * Math.sqrt((i + 0.5) / n), z = Math.cos(a) * d;
    if (z > z0) continue;
    const s = s0 + r() * (s1 - s0);
    L.push({ pos: [Math.sin(a) * d, y + (r() - 0.5) * dy + hoch * Math.max(0, d - r1 * 0.55) * 0.2, z], s: [s, s * flach, s], rot: r() * 360, farbe: hellig(farbe, (r() - 0.6) * 0.05) });
  }
  if (o.liste) L.push(...o.liste.map((e) => ({ rot: r() * 360, farbe, ...e })));
  const m = instanzen(ctx, bau.kugel(1, '#ffffff', { detail: 2 }).geometry, bau.material('#ffffff', { rau: 1, leuchten: glut, leucht_farbe: leucht }), L, { farben: true, schatten: false });
  m.receiveShadow = !!o.schatten;
  return keineVerdeckung(m);
}

/** Säule mit goldenen Ringen. */
export function saeule(ctx, h, rad = 0.28, farbe = '#c8322b', gold = '#f0b93a', x = 0, z = 0, y = 0) {
  const { bau } = ctx;
  const g = bau.gruppe(
    bau.zylinder(rad, rad, h, farbe, { segmente: 14, rau: 0.45, pos: [0, h / 2, 0] }),
    bau.kiste(rad * 2.9, 0.24, rad * 2.9, '#e9e2d4', { rund: 0.05, pos: [0, 0.12, 0] }),
    bau.zylinder(rad * 1.12, rad * 1.12, 0.14, gold, { segmente: 14, metall: 0.5, rau: 0.35, pos: [0, 0.36, 0] }),
    bau.zylinder(rad * 1.14, rad * 1.14, 0.2, gold, { segmente: 14, metall: 0.5, rau: 0.35, pos: [0, h - 0.18, 0] }));
  g.position.set(x, y, z); return g;
}

/** Geschwungenes Dach (vier Schrägen, hochgezogene Ecken, Goldfirst). Unterkante y = 0. */
export function schwungdach(ctx, b, t, h, farbe = '#1f8a86', gold = '#f0b93a') {
  const { bau, THREE } = ctx, g = new THREE.Group();
  const lage = (bb, tt, hh, y, f) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1, 1, 4, 1), bau.material(f, { rau: 0.6, flach: true })); m.rotation.y = PI / 4; m.scale.set(bb / Math.SQRT2, hh, tt / Math.SQRT2); const q = new THREE.Group(); q.add(m); m.position.y = hh / 2; q.position.y = y; m.castShadow = m.receiveShadow = true; g.add(q); return q; };
  // Skalierung vor der Drehung: Hülle in eine Gruppe, damit b und t stimmen
  const flach = (bb, tt, hh, y, f) => { const geo = new THREE.BufferGeometry(); const B = bb / 2, T = tt / 2, k = 0.55; const v = [[-B, 0, -T], [B, 0, -T], [B, 0, T], [-B, 0, T], [-B * k, hh, -T * k], [B * k, hh, -T * k], [B * k, hh, T * k], [-B * k, hh, T * k]]; const idx = [[3, 2, 6, 7], [2, 1, 5, 6], [1, 0, 4, 5], [0, 3, 7, 4], [7, 6, 5, 4], [0, 1, 2, 3]]; const P = []; for (const q of idx) for (const i of [0, 1, 2, 0, 2, 3]) P.push(...v[q[i]]); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.computeVertexNormals(); const m = new THREE.Mesh(geo, bau.material(f, { rau: 0.6 })); m.position.y = y; m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  void lage;
  flach(b, t, h * 0.55, 0, farbe); flach(b * 0.6, t * 0.6, h * 0.5, h * 0.52, hellig(farbe, 0.05));
  g.add(bau.kiste(b * 1.01, 0.1, t * 1.01, gold, { rund: 0.03, metall: 0.4, rau: 0.4, pos: [0, 0.0, 0] }));
  g.add(bau.kiste(b * 0.38, 0.16, 0.2, gold, { rund: 0.05, metall: 0.4, rau: 0.4, pos: [0, h * 1.03, 0] }));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const e = bau.kiste(0.13, 0.62, 0.13, gold, { rund: 0.04, metall: 0.4, rau: 0.4 }); e.position.set(sx * b * 0.5, 0.2, sz * t * 0.5); e.rotation.set(sz * 0.7, 0, -sx * 0.7); g.add(e); }
  return g;
}

/** Pagode / Palast: stufen Stockwerke mit geschwungenen Dächern. Ursprung unten Mitte. */
export function pagode(ctx, o = {}) {
  const { bau, THREE } = ctx, g = new THREE.Group();
  const { b = 6, t = 4, stufen = 2, h = 2.6, wand = '#f4e6cf', rot = '#c8322b', dach = '#1f8a86', gold = '#f0b93a', sockel = true, tuer = true } = o;
  let y = 0, B = b, T = t;
  if (sockel) { g.add(bau.kiste(b * 1.35, 0.5, t * 1.35, '#e9e2d4', { rund: 0.08, pos: [0, 0.25, 0] })); y = 0.5; }
  for (let i = 0; i < stufen; i++) {
    const H = h * (1 - 0.14 * i);
    g.add(bau.kiste(B, H, T, wand, { rund: 0.04, pos: [0, y + H / 2, 0] }));
    for (const sx of [-1, -0.36, 0.36, 1]) g.add(bau.kiste(0.24, H, 0.24, rot, { rund: 0.05, pos: [sx * B * 0.49, y + H / 2, T / 2 + 0.05] }));
    if (i === 0 && tuer) g.add(bau.kiste(B * 0.3, H * 0.74, 0.12, '#8f1f1c', { rund: 0.04, pos: [0, y + H * 0.37, T / 2 + 0.04] }), bau.kiste(0.07, H * 0.74, 0.14, gold, { metall: 0.4, pos: [0, y + H * 0.37, T / 2 + 0.06] }));
    else g.add(bau.kiste(B * 0.52, H * 0.4, 0.1, '#ffd98a', { rund: 0.03, leuchten: 0.7, leucht_farbe: '#ffc45a', pos: [0, y + H * 0.52, T / 2 + 0.03] }));
    const d = schwungdach(ctx, B * 1.42, T * 1.5, H * 0.52, dach, gold); d.position.y = y + H - 0.02; g.add(d);
    y += H + H * 0.36; B *= 0.72; T *= 0.72;
  }
  return g;
}

/** Himmelstor (Paifang): Säulen, zwei Querbalken, Dach; schild = Mesh für eine Textfläche (oder null). */
export function himmelstor(ctx, o = {}) {
  const { bau, THREE } = ctx, g = new THREE.Group();
  const { b = 7, h = 6, farbe = '#c8322b', dach = '#e2a92b', gold = '#ffce54', schild = true } = o;
  for (const s of [-1, 1]) { g.add(saeule(ctx, h, 0.36, farbe, gold, s * b / 2, 0)); g.add(saeule(ctx, h * 0.72, 0.28, farbe, gold, s * (b / 2 + 2.3), 0)); }
  g.add(bau.kiste(b + 1.0, 0.5, 0.5, farbe, { rund: 0.08, pos: [0, h - 0.5, 0] }), bau.kiste(b + 0.4, 0.34, 0.42, '#1f6f9a', { rund: 0.06, pos: [0, h - 1.75, 0] }));
  const d = schwungdach(ctx, b + 2.2, 2.6, 1.35, dach, gold); d.position.y = h - 0.2; g.add(d);
  for (const s of [-1, 1]) { const q = schwungdach(ctx, 3.4, 2.1, 0.95, dach, gold); q.position.set(s * (b / 2 + 1.5), h * 0.72 - 0.1, 0); g.add(q); g.add(bau.kiste(2.5, 0.34, 0.4, farbe, { rund: 0.06, pos: [s * (b / 2 + 1.2), h * 0.72 - 0.4, 0] })); }
  let tafel = null;
  if (schild) { g.add(bau.kiste(b * 0.5, 1.02, 0.2, gold, { rund: 0.05, metall: 0.4, rau: 0.4, pos: [0, h - 1.12, 0.26] })); tafel = bau.ebene(b * 0.47, 0.86, '#12325a', { pos: [0, h - 1.12, 0.37] }); g.add(tafel); }
  g.userData.tafel = tafel;
  return g;
}

/** Rote Papierlaterne (Mitte bei y = 0). */
export function rotlaterne(ctx, s = 1, farbe = '#ff4a3a') {
  const { bau } = ctx;
  const k = bau.kugel(0.3 * s, farbe, { ikosaeder: false, leuchten: 0.9, leucht_farbe: '#ff5a2a', rau: 0.6 }); k.scale.y = 0.85; k.castShadow = false;
  const g = bau.gruppe(k, bau.zylinder(0.13 * s, 0.13 * s, 0.09 * s, '#f0b93a', { metall: 0.4, pos: [0, 0.26 * s, 0] }), bau.zylinder(0.13 * s, 0.13 * s, 0.09 * s, '#f0b93a', { metall: 0.4, pos: [0, -0.26 * s, 0] }), bau.kiste(0.05 * s, 0.3 * s, 0.05 * s, '#f0b93a', { pos: [0, -0.45 * s, 0] }));
  return keineVerdeckung(g);
}

/** Schwebende Felsinseln mit Gras/Gold obendrauf: liste [{pos, s}] (s = Radius). */
export function schwebefelsen(ctx, liste, o = {}) {
  const r = ctx.zufall, L = [];
  const fels = o.fels || ['#9aa0ad', '#868c9a', '#a9aeb9'], kappe = o.kappe || ['#6cc24a', '#7ed05a'];
  for (const { pos: [x, y, z], s } of liste) {
    for (let i = 0; i < 7; i++) { const a = (i / 7) * 2 * PI, d = s * 0.55; L.push(K(s * 0.75, s * (0.7 + r() * 0.5), s * 0.75, x + Math.sin(a) * d, y - s * (0.75 + r() * 0.35), z + Math.cos(a) * d, pick(r, fels), r() * 90)); L.push(K(s * 0.8, s * 0.16, s * 0.8, x + Math.sin(a) * d, y - 0.02 * s, z + Math.cos(a) * d, pick(r, kappe), r() * 90)); }
    L.push(K(s * 1.1, s * 1.5, s * 1.1, x, y - s * 1.6, z, fels[0], 30), K(s * 0.55, s * 0.9, s * 0.55, x + 0.1 * s, y - s * 2.3, z, fels[1], 60), K(s * 1.3, s * 0.17, s * 1.3, x, y - 0.02 * s, z, kappe[0], 45));
  }
  return keineVerdeckung(wuerfel(ctx, L, { rau: 0.95, schatten: false }));
}

/** Grasbüschel und kleine Blumen auf einer Scheibe (Radius R, innen frei bis r0). */
export function wiesenzier(ctx, o = {}) {
  const r = ctx.zufall, L = [], { R = 12, r0 = 3, n = 70, gras = ['#5fb441', '#4fa338', '#73c551'], blumen = ['#ffffff', '#ffd23f', '#ff7aa8', '#8ec5ff'], y = 0, x = 0, z = 0 } = o;
  for (let i = 0; i < n; i++) {
    const a = r() * 2 * PI, d = r0 + (R - r0) * Math.sqrt(r()), X = x + Math.sin(a) * d, Z = z + Math.cos(a) * d;
    if (r() < 0.6) for (let k = 0; k < 3; k++) L.push({ pos: [X + (k - 1) * 0.08, y + 0.1, Z], s: [0.05, 0.24 + r() * 0.12, 0.05], rot: [0, r() * 90, (k - 1) * 16], farbe: pick(r, gras) });
    else { L.push({ pos: [X, y + 0.09, Z], s: [0.03, 0.2, 0.03], farbe: '#4fa338' }, { pos: [X, y + 0.21, Z], s: [0.13, 0.07, 0.13], rot: r() * 90, farbe: pick(r, blumen) }); }
  }
  return keineVerdeckung(wuerfel(ctx, L, { schatten: false }));
}

/** Rundes Inselplateau: Grasdeckel und Felskante (Oberkante y = 0). */
export function plateau(ctx, R, o = {}) {
  const r = ctx.zufall, { bau, THREE } = ctx, g = new THREE.Group();
  const gras = o.gras || '#67b84a', L = [], n = Math.round((2 * PI * R) / 1.5);
  const boden = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.5, 48), bau.material(gras, { rau: 0.95 })); boden.position.y = -0.25; boden.receiveShadow = true; g.add(boden);
  for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI, hh = 1.4 + r() * 2.6; L.push(K(1.7, hh, 1.5, Math.sin(a) * R, -hh - 0.04 + 0.0, Math.cos(a) * R, hellig(pick(r, o.fels || ['#8d7a63', '#7d6b56', '#9a876e']), (r() - 0.5) * 0.08), (a * 180) / PI)); L.push(K(1.6, 0.3, 1.2, Math.sin(a) * (R + 0.05), -0.27, Math.cos(a) * (R + 0.05), hellig(gras, (r() - 0.5) * 0.08), (a * 180) / PI)); }
  g.add(wuerfel(ctx, L, { rau: 0.95 }));
  return g;
}

/** Meer bis zum Horizont (y). */
export function meer(ctx, y = -4, farbe = '#2f8fc8', R = 220) {
  const { bau, THREE } = ctx;
  const m = new THREE.Mesh(new THREE.CircleGeometry(R, 48), bau.material(farbe, { rau: 0.25, metall: 0.1 })); m.rotation.x = -PI / 2; m.position.y = y; m.receiveShadow = false;
  return keineVerdeckung(m);
}
/** Ferne Zackenberge am Horizont im Halbkreis. */
export function fernberge(ctx, o = {}) {
  const r = ctx.zufall, { bau, THREE } = ctx, g = new THREE.Group(), { R = 70, n = 14, h0 = 8, h1 = 22, y = -4, farben = ['#7aa7c7', '#8fb6d0', '#6b98bb'], von = 100, bis = 260 } = o;
  for (let i = 0; i < n; i++) { const a = ((von + (bis - von) * ((i + 0.5) / n)) * PI) / 180, h = h0 + r() * (h1 - h0), m = new THREE.Mesh(new THREE.ConeGeometry(h * (0.35 + r() * 0.2), h, 5), bau.material(pick(r, farben), { rau: 1, flach: true })); m.position.set(Math.sin(a) * R, y + h / 2 - 0.5, Math.cos(a) * R); m.rotation.y = r() * 3; m.castShadow = false; g.add(m); }
  return keineVerdeckung(g);
}

/** Himmelswolken aus weichen Kugelhaufen, nie überstrahlt: liste [[x, y, z, s], …] (s = halbe Breite in m). */
export function himmelswolken(ctx, liste, farbe = '#e6edf7', glut = 0.1) {
  const r = ctx.zufall, L = [];
  for (const [x, y, z, s] of liste) for (const [dx, dy, k] of [[0, 0.1, 0.62], [-0.55, 0, 0.44], [0.55, 0, 0.46], [-0.95, -0.08, 0.28], [0.98, -0.08, 0.3], [0.2, 0.3, 0.4], [-0.25, 0.26, 0.36]]) L.push({ pos: [x + dx * s, y + dy * s, z + (r() - 0.5) * 0.4 * s], s: [k * s, k * s * 0.68, k * s * 0.8], farbe: hellig(farbe, (r() - 0.5) * 0.03) });
  return wolkenmeer(ctx, { n: 0, liste: L, glut, leucht: farbe });
}
