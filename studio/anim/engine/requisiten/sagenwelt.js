// Requisiten der Sagen-Serien 093 „Monkey King“ und 094 „God of Wrath“: Steinei, Reitwolke, Goldstab, Sonnenball, Mondball,
// Blütenkranz, Affenhand (Bildrand), Affenschwanz, Wasserfall, Pfirsich, Heer, Floß. Eigene Entwürfe, rein zeitabhängig.
import { registriereRequisit } from '../registry.js';
import { grundzustand, keineVerdeckung, instanzen } from '../bibliothek/teile.js';
import { K, wuerfel, PI, pick } from '../bibliothek/sagen.js';
import { hellig } from '../farben.js';

const F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung }), Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung }), B = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung });
const klemm = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), sanft = (u) => { const x = klemm(u); return x * x * (3 - 2 * x); };
const leg = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };

// ---------------------------------------------------------------- Steinei
registriereRequisit({
  name: 'steinei', aliase: ['stone_egg'],
  beschreibung: 'Zauberstein in Ei-Form (1.7 m) aus Felswürfeln. Effekt „oeffnen“: erst glühen goldene Risse auf (0–0.5), dann fliegen die Schalen auseinander (0.5–1). „herz“ = kleines Herz vorn (Mama Stein).',
  groesse: 1.7, griff: 'beide', parameter: { offen: Z(0, 1, 0, 'Grundzustand (0 = heil, 0.5 = Risse, 1 = zersprungen)'), farbe: F('#8f97a6', 'Stein'), glut: F('#ffc93c', 'Farbe der Risse'), herz: B(false, 'rotes Herz vorn'), moos: B(true, 'Moos und Blümchen') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), T = [], H = 1.7, S = 11, L = [];
    const rad = (y) => { const u = y / H; return 0.62 * Math.sqrt(Math.max(0.02, 1 - Math.pow((u - 0.4) / (u < 0.4 ? 0.44 : 0.64), 2))); };
    const kern = bau.kugel(0.5, o.glut, { ikosaeder: false, leuchten: 1.6, leucht_farbe: o.glut }); kern.position.y = H * 0.45; kern.castShadow = false; g.add(kern);
    for (let j = 0; j < S; j++) { const y = 0.075 + (j * (H - 0.12)) / S, R = rad(y + 0.02), n = Math.max(3, Math.round((2 * PI * R) / 0.3)), q = 0.36 + 0.02 * j, dy = Math.min(0.32, Math.max(-0.9, (0.4 - y / H) * 1.1)); for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI + j * 0.44; T.push({ x: Math.sin(a) * (R - 0.08), y, z: Math.cos(a) * (R - 0.08), a, k: dy, s: [((2 * PI * R) / n) * 1.12, (H / S) * 1.2, 0.2], v: [Math.sin(a) * (1.9 + r() * 1.4), 1.1 + r() * 1.6 + y * 0.7, Math.cos(a) * (Math.cos(a) > 0 ? 0.35 : 1.6)], d: [r() * 7 - 3.5, r() * 7 - 3.5] }); L.push({ pos: [0, 0, 0], s: 1, farbe: hellig(o.farbe, (r() - 0.5) * 0.13) }); } void q; }
    const m = instanzen(ctx, bau.kiste(1, 1, 1, '#ffffff', { rund: 0.16 }).geometry, bau.material('#ffffff', { rau: 0.95 }), L, { farben: true }); g.add(m);
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, 'YXZ'), P = new THREE.Vector3(), Sk = new THREE.Vector3();
    // Risse: glühende Zickzack-Linien vorn auf der Schale
    const R2 = []; const linie = (pts, von) => { for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], mx = (x0 + x1) / 2, my = (y0 + y1) / 2, R = rad(my) + 0.03, z = Math.sqrt(Math.max(0.01, R * R - mx * mx)), k = bau.kiste(0.042, Math.hypot(x1 - x0, y1 - y0) * 1.2, 0.05, o.glut, { leuchten: 1.8, leucht_farbe: o.glut }); k.position.set(mx, my, z); k.rotation.set(0, Math.atan2(mx, z), -Math.atan2(x1 - x0, y1 - y0), 'YXZ'); k.castShadow = false; g.add(k); R2.push([k, von + (i / pts.length) * 0.5]); } };
    linie([[0.04, 1.64], [-0.1, 1.42], [0.09, 1.22], [-0.08, 1.02], [0.12, 0.82], [-0.03, 0.6], [0.09, 0.4], [0, 0.18]], 0); linie([[-0.08, 1.02], [-0.26, 1.1], [-0.36, 0.94], [-0.5, 1.0]], 0.22); linie([[0.12, 0.82], [0.27, 0.92], [0.36, 0.74], [0.52, 0.8]], 0.26); linie([[-0.03, 0.6], [-0.2, 0.5], [-0.28, 0.34], [-0.42, 0.36]], 0.34); linie([[0.09, 1.22], [0.24, 1.3], [0.32, 1.18]], 0.2);
    if (o.moos) { const N = []; for (let i = 0; i < 10; i++) { const a = i * 2.4, y = 1.32 + r() * 0.24, R = rad(y) * 0.98; N.push(K(0.2, 0.08, 0.18, Math.sin(a) * R, y + 0.05, Math.cos(a) * R, pick(r, ['#6fae48', '#83c257']), r() * 90)); } const q = wuerfel(ctx, N); g.add(q); g.userData.moos = q; }
    let herz = null; if (o.herz) { herz = new THREE.Group(); for (const [x, y, b] of [[-0.09, 0.05, 0.16], [0.09, 0.05, 0.16], [0, -0.05, 0.19]]) herz.add(leg(bau.kiste(b, b, 0.05, '#ff4a5e', { rund: 0.03 }), x, y, 0, 0, 0, PI / 4)); herz.position.set(0.27, 1.02, 0.585); herz.rotation.set(0, 0.42, 0.1); herz.scale.setScalar(0.85); g.add(herz); }
    g.userData.offen_standard = o.offen;
    g.userData.oeffnen = (k) => {
      const ri = sanft(k / 0.5), au = klemm((k - 0.5) / 0.5), w = 1 - Math.pow(1 - au, 2);
      kern.visible = k > 0.02 && w < 0.75; kern.scale.set(0.95 + w * 0.7, 1.3 + w * 0.6, 0.95 + w * 0.7); kern.material.emissiveIntensity = 1.8 * ri * (1 - 0.95 * w);
      for (const [q, v] of R2) { const u = klemm((ri - v * 0.75) / 0.3); q.visible = u > 0.02 && w < 0.12; q.scale.setScalar(Math.max(0.01, u)); }
      T.forEach((t, i) => { const sp = 0.05 * ri; P.set(t.x * (1 + sp) + t.v[0] * w * 1.5, Math.max(0.1, t.y + sp * 0.3 + t.v[1] * w * 1.7 - 3.4 * w * w), t.z * (1 + sp) + t.v[2] * w * 1.5); Q.setFromEuler(E.set(-t.k * (1 - w) + t.d[0] * w, t.a + t.d[1] * w, 0)); M.compose(P, Q, Sk.set(...t.s)); m.setMatrixAt(i, M); }); m.instanceMatrix.needsUpdate = true;
      if (herz) herz.visible = k < 0.5; if (g.userData.moos) g.userData.moos.visible = k < 0.52;
    };
    return g;
  },
  animiere: grundzustand,
});

// ---------------------------------------------------------------- Reitwolke
registriereRequisit({
  name: 'reitwolke', aliase: ['cloud_ride', 'zauberwolke'],
  beschreibung: 'Weiße Zauberwolke mit rosa-blauen Spiral-Locken zum Draufstehen (1.6 m breit, Oberkante = Ursprung); mit an: "figur.fuesse" fliegt sie unter der Figur mit. „schweif“ = wehende Wolkenfahne nach hinten.',
  groesse: 1.6, griff: 'beide', parameter: { farbe: F('#ffffff', 'Wolke'), locken: F('#ff9fc4', 'Spiral-Locken'), schweif: B(true, 'Wolkenfahne nach hinten (−Z)') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), m = bau.material(o.farbe, { rau: 1, leuchten: 0.28, leucht_farbe: '#fff2f6' }), T = [];
    for (const [x, y, z, s] of [[0, -0.2, 0, 0.5], [0.5, -0.17, 0.05, 0.38], [-0.5, -0.17, 0.05, 0.38], [0.24, -0.15, 0.42, 0.36], [-0.24, -0.15, 0.42, 0.36], [0.25, -0.2, -0.42, 0.4], [-0.25, -0.2, -0.42, 0.4], [0.82, -0.24, 0, 0.24], [-0.82, -0.24, 0, 0.24]]) { const k = new THREE.Mesh(bau.kugel(1, '#fff', { detail: 2 }).geometry, m); k.scale.set(s, s * 0.52, s); k.position.set(x, y, z); k.castShadow = true; g.add(k); T.push([k, y, x * 3 + z]); }
    if (o.schweif) for (let i = 0; i < 6; i++) { const s = 0.36 - i * 0.045, k = new THREE.Mesh(T[0][0].geometry, m); k.scale.set(s, s * 0.5, s * 1.25); k.position.set((i % 2 ? 0.16 : -0.16) * (1 - i * 0.1), -0.22, -0.75 - i * 0.36); g.add(k); T.push([k, -0.22, -i * 0.9]); }
    const lm = bau.material(o.locken, { rau: 0.8, leuchten: 0.15, leucht_farbe: o.locken }), lm2 = bau.material('#8fd0ff', { rau: 0.8, leuchten: 0.15, leucht_farbe: '#8fd0ff' });
    for (const [x, y, z, s, mm] of [[-0.42, -0.12, 0.66, 0.15, lm], [0.44, -0.14, 0.66, 0.13, lm2], [0.02, -0.2, 0.78, 0.12, lm]]) for (const [R, a] of [[s, 5.0], [s * 0.5, 5.2]]) { const t = new THREE.Mesh(new THREE.TorusGeometry(R, 0.026, 6, 18, a), mm); t.position.set(x, y, z); g.add(t); }
    g.userData.T = T; return keineVerdeckung(g);
  },
  animiere(g, t) { for (const [k, y, p] of g.userData.T || []) k.position.y = y + 0.028 * Math.sin(t * 3.1 + p); },
});

// ---------------------------------------------------------------- Goldstab
registriereRequisit({
  name: 'goldstab', aliase: ['golden_staff', 'wunschstab'],
  beschreibung: 'Zauberstab des Affenkönigs: dunkelroter Schaft, dicke goldene Enden mit Ringen (Länge 2 m bei „laenge“ 2). In der Hand steht er neben dem Körper und neigt sich mit dem Arm. Effekt „oeffnen“ lässt ihn von „klein“ auf volle Größe wachsen; „gluehen“ = leuchtet golden.',
  groesse: 2, griff: 'hand', halte_versatz: [0, -0.45, 0.06], halte_aussen: 0.1,
  parameter: { laenge: Z(0.05, 40, 2, 'Länge (m)'), dicke: Z(0.3, 24, 1, 'Dicke (1 = normal, 16 = Riesen-Säule)'), farbe: F('#7a1a1e', 'Schaft'), gluehen: Z(0, 3, 0.12, 'Leuchten'), klein: Z(0.02, 1, 1, 'Größe im Grundzustand für „oeffnen“ (1 = gleich voll)'), neigen: Z(0, 1, 0.9, 'wie stark er dem Arm folgt'), gross: B(false, 'mit „klein“: am Anfang groß („oeffnen“ mit zu: true lässt ihn schrumpfen)'), wirbel: Z(0, 12, 0, 'Runden pro Sekunde um die Mitte (0 = steht still)') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), q = new THREE.Group(), L = o.laenge, d = 0.036 * o.dicke, e = Math.min(0.26 * o.dicke, L * 0.17), gold = { metall: 0.45, rau: 0.3, leuchten: o.gluehen, leucht_farbe: '#ffb52a', segmente: 14 };
    q.add(leg(bau.zylinder(d, d, L * 0.98, o.farbe, { segmente: 14, rau: 0.35, leuchten: o.gluehen * 0.7, leucht_farbe: '#ff7a2a' }), 0, L / 2, 0));
    for (const s of [0, 1]) { const y = s ? L - e / 2 : e / 2; q.add(leg(bau.zylinder(d * 1.5, d * 1.5, e, '#ffc031', gold), 0, y, 0)); for (const k of [-0.5, 0.5]) q.add(leg(bau.zylinder(d * 1.85, d * 1.85, d * 0.9, '#ffd766', gold), 0, y + k * e * 0.92, 0)); }
    for (const u of [0.36, 0.64]) q.add(leg(bau.zylinder(d * 1.18, d * 1.18, d * 1.4, '#ffc031', gold), 0, L * u, 0));
    g.add(q); g.userData.wirbel = o.wirbel; g.userData.laenge = L; g.userData.folgt_hand = o.neigen; g.userData.offen_standard = o.klein >= 0.999 || o.gross ? 1 : 0; g.userData.oeffnen = (k) => { const s = o.klein + (1 - o.klein) * k; q.scale.setScalar(Math.max(0.01, s)); }; return g;
  },
  animiere(obj, t) { grundzustand(obj, t); const { wirbel, laenge: L } = obj.userData; if (wirbel > 0) { const w = 2 * PI * wirbel * t; obj.children[0].rotation.z = w; obj.children[0].position.set(Math.sin(w) * L / 2, L / 2 - Math.cos(w) * L / 2, 0); } },
});

// ---------------------------------------------------------------- Sonnenball, Mondball
registriereRequisit({
  name: 'sonnenball', aliase: ['mini_sun', 'sonne'],
  beschreibung: 'Die Sonne als leuchtender Ball mit drehenden Würfel-Strahlen (Durchmesser 1 m bei Größe 1, Ursprung Mitte unten), wahlweise mit Gesicht. „kraft“ 0–1 = Helligkeit (kleiner Wert = fast aus).',
  groesse: 1, griff: 'hand', parameter: { kraft: Z(0, 1.6, 1, 'Helligkeit'), strahlen: B(true, 'Würfel-Strahlen'), licht: Z(0, 40, 6, 'Lampe auf die Umgebung (0 = keine)'), gesicht: { typ: 'wahl', werte: ['keins', 'schlaeft', 'froh', 'schreck'], standard: 'keins', beschreibung: 'kleines Gesicht vorn' } },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), k = o.kraft, m = new THREE.Group(); m.position.y = 0.5; g.add(m);
    const b = bau.kugel(0.5, '#ffb52a', { ikosaeder: false, rau: 0.7, leuchten: 0.95 * k + 0.05, leucht_farbe: '#ff9a1a' }); b.castShadow = false; m.add(b);
    const s = new THREE.Group(); if (o.strahlen) for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * PI, L = i % 2 ? 0.2 : 0.3; s.add(leg(bau.kiste(0.12, L, 0.09, '#ffd23f', { rund: 0.03, leuchten: 1.0 * k, leucht_farbe: '#ffb52a' }), Math.sin(a) * (0.6 + L / 2), Math.cos(a) * (0.6 + L / 2), 0, 0, 0, -a)); } m.add(s); g.userData.s = s;
    if (o.gesicht !== 'keins') { const c = '#7a3a00', z = 0.485; for (const x of [-0.17, 0.17]) m.add(o.gesicht === 'froh' || o.gesicht === 'schlaeft' ? leg(new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.02, 6, 12, PI), bau.material(c, {})), x, 0.06, z, 0, 0, o.gesicht === 'schlaeft' ? PI : 0) : leg(bau.kugel(0.055, c, { detail: 2 }), x, 0.08, z - 0.02)); m.add(o.gesicht === 'schreck' ? leg(bau.kugel(0.07, c, { detail: 2 }), 0, -0.14, z - 0.03) : leg(new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.02, 6, 12, PI), bau.material(c, {})), 0, -0.1, z, 0, 0, PI)); }
    if (o.licht > 0) { const l = new THREE.PointLight('#ffc36a', o.licht * k, 14, 1.6); l.position.set(0, 0.5, 0.7); g.add(l); }
    return keineVerdeckung(g);
  },
  animiere(g, t) { if (g.userData.s) g.userData.s.rotation.z = t * 0.35; },
});
registriereRequisit({
  name: 'mondball', aliase: ['cracked_moon'],
  beschreibung: 'Großer heller Mond mit Kratern (Durchmesser 1 m × Größe, Ursprung Mitte unten). Effekt „oeffnen“: rot glühende Risse breiten sich aus (0–0.6), dann rutschen zwei Hälften auseinander (0.6–1).',
  groesse: 1, griff: 'beide', parameter: { offen: Z(0, 1, 0, 'Grundzustand'), farbe: F('#f6efd6', 'Mond'), glut: F('#ff5a2a', 'Risse') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), H = [], risse = [];
    for (const sx of [-1, 1]) { const q = new THREE.Group(); q.position.y = 0.5; const h = new THREE.Mesh(new THREE.SphereGeometry(0.5, 36, 28, sx < 0 ? PI / 2 : -PI / 2, PI), bau.material(o.farbe, { rau: 0.95, leuchten: 0.42, leucht_farbe: '#fff0c4', seite: 'beide' })); h.rotation.y = PI / 2 * 0; q.add(h); const in_ = new THREE.Mesh(new THREE.CircleGeometry(0.498, 36), bau.material(o.glut, { leuchten: 1.2, leucht_farbe: o.glut, seite: 'beide' })); in_.rotation.y = PI / 2; q.add(in_); g.add(q); H.push([q, sx]); }
    const lage = H[1][0]; void lage;
    for (let i = 0; i < 11; i++) { const a = r() * 2 * PI, d = Math.sqrt(r()) * 0.4, x = Math.sin(a) * d, y = Math.cos(a) * d, s = 0.03 + r() * 0.06, z = Math.sqrt(0.25 - d * d), k = new THREE.Mesh(new THREE.CylinderGeometry(s, s, 0.012, 16), bau.material(hellig(o.farbe, -0.13), { rau: 1 })); k.position.set(x, y, z); k.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(x, y, z).normalize()); (x < 0 ? H[0][0] : H[1][0]).add(k); }
    const zeig = (pts, von) => { for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], mx = (x0 + x1) / 2, my = (y0 + y1) / 2, d = Math.hypot(mx, my); if (d > 0.48) continue; const z = Math.sqrt(0.25 - d * d) + 0.004, L = Math.hypot(x1 - x0, y1 - y0), m = bau.kiste(0.017, L * 1.25, 0.017, o.glut, { leuchten: 1.6, leucht_farbe: o.glut }); m.position.set(mx, my, z); m.rotation.z = -Math.atan2(x1 - x0, y1 - y0); m.castShadow = false; (mx < 0 ? H[0][0] : H[1][0]).add(m); risse.push([m, von + (i / pts.length) * 0.35]); } };
    zeig([[0, 0.5], [-0.05, 0.36], [0.04, 0.24], [-0.04, 0.1], [0.05, -0.02], [-0.03, -0.16], [0.04, -0.3], [0, -0.48]], 0); zeig([[-0.04, 0.1], [-0.16, 0.14], [-0.24, 0.05], [-0.36, 0.1], [-0.45, 0.04]], 0.14); zeig([[0.05, -0.02], [0.17, 0.02], [0.25, -0.08], [0.38, -0.04], [0.46, -0.1]], 0.18); zeig([[0.04, 0.24], [0.14, 0.32], [0.22, 0.28], [0.3, 0.36]], 0.12); zeig([[-0.03, -0.16], [-0.15, -0.22], [-0.2, -0.34], [-0.3, -0.36]], 0.2);
    g.userData.offen_standard = o.offen;
    g.userData.oeffnen = (k) => { for (const [m, v] of risse) { const u = klemm((k / 0.6 - v) / 0.18); m.visible = u > 0.02; m.scale.setScalar(Math.max(0.01, u)); } const w = sanft((k - 0.6) / 0.4); for (const [q, sx] of H) { q.position.x = sx * (0.001 + 0.06 * w); q.rotation.z = -sx * 0.1 * w; } };
    return keineVerdeckung(g);
  },
  animiere: grundzustand,
});

// ---------------------------------------------------------------- Blütenkranz, Pfirsich, Affenhand, Affenschwanz
registriereRequisit({
  name: 'bluetenkranz', aliase: ['garland', 'flower_wreath'], beschreibung: 'Kranz aus rosa und weißen Blüten (0.5 m) zum Werfen oder Umhängen.', groesse: 0.5, griff: 'hand',
  parameter: { farbe: F('#ff8fbf', 'Blüten') },
  baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(), q = new THREE.Group(); q.position.y = 0.25; q.add(bau.torus(0.21, 0.026, '#4a9a35', {})); for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * PI, f = i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? o.farbe : hellig(o.farbe, 0.16), b = new THREE.Group(); for (let k = 0; k < 5; k++) { const w = (k / 5) * 2 * PI; b.add(leg(bau.kiste(0.05, 0.05, 0.03, f, { rund: 0.012 }), Math.sin(w) * 0.034, Math.cos(w) * 0.034, 0)); } b.add(leg(bau.kugel(0.019, '#ffd23f', { detail: 1 }), 0, 0, 0.022)); b.position.set(Math.sin(a) * 0.21, Math.cos(a) * 0.21, 0.02 * (i % 2 ? 1 : -1)); q.add(b); } g.add(q); return g; },
});
registriereRequisit({
  name: 'pfirsich', aliase: ['peach'], beschreibung: 'Pfirsich mit Blatt (0.24 m); „zauber“ = goldenes Leuchten (Unsterblichkeits-Pfirsich).', groesse: 0.24, griff: 'hand',
  parameter: { zauber: B(false, 'leuchtet golden'), angebissen: B(false, 'mit Biss') },
  baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(), k = bau.kugel(0.115, '#ff9f6e', { ikosaeder: false, rau: 0.6, leuchten: o.zauber ? 0.55 : 0.05, leucht_farbe: '#ffb43a' }); k.position.y = 0.115; g.add(k, leg(bau.kugel(0.07, '#ff7f7a', { ikosaeder: false, rau: 0.6 }), -0.045, 0.13, 0.055), leg(bau.kiste(0.018, 0.05, 0.018, '#6e4427', {}), 0, 0.245, 0), leg(bau.kiste(0.1, 0.016, 0.055, '#5fb441', { rund: 0.006 }), 0.055, 0.25, 0, 0, 0, 0.35)); if (o.angebissen) g.add(leg(bau.kugel(0.062, '#fff0cf', { ikosaeder: false }), 0.075, 0.13, 0.055)); return g; },
});
registriereRequisit({
  name: 'affenhand', aliase: ['monkey_hand'], beschreibung: 'Kleiner Affenarm mit Hand, der vom Bildrand hereinragt (Ursprung = Schulterende, Arm zeigt nach oben); wackelt sachte. „haelt“ = Pfirsich, Plüschaffe oder nichts.', groesse: 0.6, griff: 'hand',
  parameter: { fell: F('#c98a45', 'Fell'), haelt: { typ: 'wahl', werte: ['nichts', 'pfirsich', 'pluesch'], standard: 'nichts', beschreibung: 'was die Hand hält' }, winken: Z(0, 1, 0.5, 'wie stark sie winkt') },
  baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(), q = new THREE.Group(); q.add(leg(bau.kiste(0.15, 0.5, 0.15, o.fell, { rund: 0.035, rau: 0.9 }), 0, 0.24, 0), leg(bau.kiste(0.165, 0.13, 0.17, '#ffdcae', { rund: 0.04, rau: 0.8 }), 0, 0.53, 0)); for (let i = 0; i < 3; i++) q.add(leg(bau.kiste(0.045, 0.1, 0.055, '#ffdcae', { rund: 0.018, rau: 0.8 }), (i - 1) * 0.052, 0.63, 0.01, o.haelt === 'nichts' ? 0 : 0.5)); q.add(leg(bau.kiste(0.045, 0.09, 0.05, '#ffdcae', { rund: 0.018 }), 0.1, 0.56, 0.02, 0, 0, -0.7)); if (o.haelt === 'pfirsich') q.add(leg(bau.kugel(0.1, '#ff9f6e', { ikosaeder: false }), 0, 0.7, 0.05)); if (o.haelt === 'pluesch') { const p = new THREE.Group(); p.add(leg(bau.kugel(0.1, '#e07a2c', { ikosaeder: false, rau: 1 }), 0, 0.2, 0), leg(bau.kugel(0.065, '#ffe3c0', { ikosaeder: false }), 0, 0.18, 0.055), leg(bau.kiste(0.15, 0.16, 0.11, '#e07a2c', { rund: 0.05, rau: 1 }), 0, 0.03, 0)); for (const s of [-1, 1]) p.add(leg(bau.kugel(0.035, '#e07a2c', { detail: 1 }), s * 0.1, 0.24, 0), leg(bau.kugel(0.013, '#2a1a10', { detail: 1 }), s * 0.03, 0.21, 0.1), leg(bau.kiste(0.05, 0.13, 0.05, '#e07a2c', { rund: 0.02 }), s * 0.11, 0.05, 0, 0, 0, s * 0.6)); p.position.set(0, 0.6, 0.06); q.add(p); } g.add(q); g.userData.q = q; g.userData.w = o.winken; return g; },
  animiere(g, t) { g.userData.q.rotation.set(0, 0, 0.16 * g.userData.w * Math.sin(t * 5.2)); },
});
registriereRequisit({
  name: 'affenschwanz', aliase: ['monkey_tail'], beschreibung: 'Verräterischer Affenschwanz, der hinter einem Ding hervorschaut und wedelt (für Verwandlungen; Ursprung = Ansatz).', groesse: 0.8, griff: 'hand', parameter: { fell: F('#b8732f', 'Fell') },
  baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(), Gl = []; let e = g; for (let i = 0; i < 8; i++) { const q = new THREE.Group(); q.position.y = i ? 0.13 : 0; const w = 0.09 * (1 - i * 0.045); q.add(leg(bau.kiste(w, 0.15, w, i > 6 ? hellig(o.fell, 0.14) : o.fell, { rund: 0.025, rau: 0.9 }), 0, 0.065, 0)); e.add(q); e = q; Gl.push(q); } g.userData.G = Gl; return g; },
  animiere(g, t) { g.userData.G.forEach((q, i) => { q.rotation.z = (i === 0 ? -0.9 : i < 5 ? 0.36 : 0.5) + 0.12 * Math.sin(t * 4.2 - i * 0.5); }); },
});

// ---------------------------------------------------------------- Wasserfall
registriereRequisit({
  name: 'wasserfall', aliase: ['waterfall'], beschreibung: 'Strömender Wasserfall (Vorhang aus fallenden Wasserstreifen, Gischt unten). Ursprung unten Mitte. Effekt „oeffnen“ teilt den Vorhang in der Mitte (jemand springt hindurch).', groesse: 6, griff: 'beide',
  parameter: { breite: Z(0.5, 14, 2.6, 'Breite (m)'), hoehe: Z(0.5, 24, 9, 'Höhe (m)'), farbe: F('#5cc3ee', 'Wasser'), gischt: B(true, 'Gischt-Bällchen unten') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), n = Math.max(6, Math.round(o.breite / 0.2)), b = o.breite / n, S = [];
    const hint = [-1, 1].map((s) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(o.breite / 2, o.hoehe), bau.material(o.farbe, { rau: 0.2, leuchten: 0.28, leucht_farbe: '#8fe0ff', seite: 'beide' })); m.position.set((s * o.breite) / 4, o.hoehe / 2, -0.06); m.receiveShadow = false; g.add(m); return [m, s]; });
    const L = [], je = Math.ceil(o.hoehe / 1.1); for (let i = 0; i < n; i++) for (let k = 0; k < je; k++) S.push({ x: (i + 0.5) * b - o.breite / 2, ph: r(), k, v: 3.6 + r() * 1.8, h: 0.5 + r() * 0.9, z: r() * 0.12 });
    for (const s of S) L.push({ pos: [s.x, 0, 0], s: [b * 0.82, s.h, 0.05], farbe: pick(r, ['#ffffff', '#c9f1ff', '#9fe2fb', '#7fd3f5']) });
    const st = instanzen(ctx, bau.kiste(1, 1, 1, '#fff', { rund: 0.3 }).geometry, bau.material('#ffffff', { rau: 0.3, leuchten: 0.25, leucht_farbe: '#bff0ff' }), L, { farben: true, schatten: false }); g.add(st);
    const Gi = []; if (o.gischt) for (let i = 0; i < 34; i++) Gi.push({ x: (r() - 0.5) * o.breite * 1.25, z: r() * 1.1, s: 0.14 + r() * 0.26, ph: r() }); let gi = null; if (Gi.length) { gi = instanzen(ctx, bau.kugel(1, '#fff', { detail: 1 }).geometry, bau.material('#ffffff', { rau: 1, leuchten: 0.3, leucht_farbe: '#e0f7ff', transparent: true, deckkraft: 0.85 }), Gi.map((q) => ({ pos: [q.x, 0, q.z], s: q.s })), { schatten: false }); g.add(gi); }
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), Sk = new THREE.Vector3(); let auf = 0;
    g.userData.oeffnen = (k) => { auf = k; }; g.userData.offen_standard = 0;
    g.userData.lauf = (t) => {
      const halb = o.breite / 2, sp = auf * halb * 0.72;
      S.forEach((s, i) => { const u = (s.ph + s.k / je + (t * s.v) / o.hoehe) % 1, y = o.hoehe * (1 - u); let x = s.x; if (auf > 0.001 && y < 4.2) { const w = sanft((4.2 - y) / 1.6); x = Math.sign(x || 1) * (Math.abs(x) * (1 - (sp / halb) * w) + sp * w); } P.set(x, y, s.z); Sk.set(b * 0.82, s.h * Math.min(1, y / 0.8 + 0.2), 0.05); M.compose(P, Q, Sk); st.setMatrixAt(i, M); }); st.instanceMatrix.needsUpdate = true;
      for (const [m, s] of hint) { m.scale.x = 1 - 0.72 * auf; m.position.x = s * (o.breite / 4) * (1 - 0.72 * auf) + s * sp; }
      if (gi) { Gi.forEach((q, i) => { const u = (q.ph + t * 0.9) % 1; P.set(q.x * (1 + u * 0.25), 0.08 + u * 0.75, q.z + u * 0.4); const s = q.s * Math.sin(PI * Math.min(1, u * 1.1 + 0.08)); M.compose(P, Q, Sk.set(Math.max(0.01, s), Math.max(0.01, s * 0.8), Math.max(0.01, s))); gi.setMatrixAt(i, M); }); gi.instanceMatrix.needsUpdate = true; }
    };
    g.userData.lauf(0); return keineVerdeckung(g);
  },
  animiere(g, t) { g.userData.oeffnen(0); g.userData.offen_jetzt = 0; g.userData.zeit = t; g.userData.lauf(t); const o = g.userData; if (!o.huelle) { const alt = o.oeffnen; o.huelle = true; o.oeffnen = (k) => { alt(k); if (k > 0) o.lauf(o.zeit || 0); }; } },
});

// ---------------------------------------------------------------- Heer
registriereRequisit({
  name: 'heer', aliase: ['army', 'armee'], beschreibung: 'Ganze Armee als leichte Menge (bis 400 Kämpfer, marschiert auf der Stelle, Blick +Z): „art“ himmel (Silber/Gold mit Speeren), riesen (rote Hörner-Riesen mit Keulen), affen (Affen mit Stäben, z. B. Haar-Doppelgänger), daemonen. Bogenform mit „bogen“.', groesse: 6, griff: 'beide',
  parameter: { art: { typ: 'wahl', werte: ['himmel', 'riesen', 'affen', 'daemonen'], standard: 'himmel', beschreibung: 'wer marschiert' }, reihen: { typ: 'ganzzahl', min: 1, max: 20, standard: 6, beschreibung: 'Reihen nach hinten' }, spalten: { typ: 'ganzzahl', min: 1, max: 30, standard: 12, beschreibung: 'Kämpfer je Reihe' }, abstand: Z(0.5, 6, 1.3, 'Abstand (m)'), hoehe: Z(0.2, 6, 1.7, 'Größe eines Kämpfers (m)'), bogen: Z(0, 20, 0, 'Reihen biegen sich nach vorn (m am Rand)'), fahnen: B(true, 'Fahnen in den Reihen'), tempo: Z(0, 6, 1, 'Marsch-Tempo (0 = steht)'), gang: Z(0, 1, 1, 'wie stark sie hüpfen') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), s = o.hoehe / 1.7, W = { himmel: { haut: ['#f6d2b0', '#e6b98a', '#c98f62'], ruest: ['#cfd8e6', '#bcc8da'], kopf: '#f2b632', bein: '#2b5fb0', waffe: '#8a5a34', spitze: '#e8f2ff', fahne: '#ffce54' }, riesen: { haut: ['#c9483a', '#b53b35', '#d85a44'], ruest: ['#4a2a3c', '#5c3346'], kopf: '#f3e6cf', bein: '#33202c', waffe: '#5a3a22', spitze: '#8d8a92', fahne: '#c8261e' }, affen: { haut: ['#b8732f', '#c07d38', '#a9672a'], ruest: ['#f5b52e', '#eaa824'], kopf: '#d62f28', bein: '#7a1f1c', waffe: '#7a1a1e', spitze: '#ffc031', fahne: '#ff9a2e' }, daemonen: { haut: ['#7a5cb0', '#5f8f5a', '#8f4a7a'], ruest: ['#2f2a3a', '#3a3044'], kopf: '#e8dcc0', bein: '#241f2e', waffe: '#4a3326', spitze: '#9aa0ad', fahne: '#5a2a8a' } }[o.art];
    const T = { torso: [], kopf: [], hut: [], bein: [], arm: [], waffe: [], spitze: [], auge: [] }, E = [];
    for (let j = 0; j < o.reihen; j++) for (let i = 0; i < o.spalten; i++) { const u = o.spalten > 1 ? (i / (o.spalten - 1)) * 2 - 1 : 0, x = (i - (o.spalten - 1) / 2 + (j % 2) * 0.5) * o.abstand + (r() - 0.5) * 0.18 * o.abstand, z = -j * o.abstand * 1.05 + o.bogen * u * u + (r() - 0.5) * 0.2; E.push({ x, z, ph: r() * 6.28, h: 0.94 + r() * 0.14 }); }
    const add = (k, ii, x, y, z, b, h, t, farbe, rot) => T[k].push({ pos: [x, y, z], s: [b, h, t], farbe, rot, ii });
    E.forEach((e, ii) => { const q = s * e.h, hf = pick(r, W.haut), rf = pick(r, W.ruest); add('torso', ii, e.x, 0.93 * q, e.z, 0.6 * q, 0.56 * q, 0.34 * q, rf); add('kopf', ii, e.x, 1.43 * q, e.z, 0.46 * q, 0.42 * q, 0.42 * q, hf); for (const sx of [-1, 1]) { add('auge', ii, e.x + sx * 0.1 * q, 1.46 * q, e.z + 0.215 * q, 0.055 * q, 0.085 * q, 0.02 * q, o.art === 'daemonen' ? '#ffe04a' : '#23160f'); add('bein', ii, e.x + sx * 0.15 * q, 0.33 * q, e.z, 0.24 * q, 0.66 * q, 0.27 * q, W.bein); add('arm', ii, e.x + sx * 0.4 * q, 0.95 * q, e.z + 0.03 * q, 0.2 * q, 0.54 * q, 0.22 * q, sx < 0 ? hf : rf); if (o.art === 'riesen' || o.art === 'daemonen') { add('hut', ii, e.x + sx * 0.22 * q, 1.7 * q, e.z, 0.1 * q, 0.26 * q, 0.1 * q, W.kopf, [0, 0, -sx * 28]); } else if (o.art === 'affen') add('hut', ii, e.x + sx * 0.27 * q, 1.46 * q, e.z, 0.13 * q, 0.2 * q, 0.07 * q, hellig(hf, -0.05)); } if (o.art === 'himmel') add('hut', ii, e.x, 1.68 * q, e.z, 0.5 * q, 0.16 * q, 0.46 * q, W.kopf); if (o.art === 'affen') add('kopf', ii, e.x, 1.4 * q, e.z + 0.05 * q, 0.36 * q, 0.32 * q, 0.35 * q, '#ffdcae'); const wl = (o.art === 'riesen' ? 1.35 : 1.75) * q; add('waffe', ii, e.x - 0.42 * q, 0.75 * q + wl * 0.3, e.z + 0.2 * q, 0.06 * q, wl, 0.06 * q, W.waffe); add('spitze', ii, e.x - 0.42 * q, 0.75 * q + wl * 0.8, e.z + 0.2 * q, (o.art === 'riesen' ? 0.26 : 0.1) * q, (o.art === 'riesen' ? 0.42 : 0.24) * q, (o.art === 'riesen' ? 0.26 : 0.1) * q, W.spitze); if (o.fahnen && ii % 9 === 4) add('spitze', ii, e.x - 0.42 * q + 0.32 * q, 0.75 * q + wl * 0.8 + 0.18 * q, e.z + 0.2 * q, 0.6 * q, 0.42 * q, 0.03 * q, W.fahne); });
    const I = []; for (const [k, L] of Object.entries(T)) { if (!L.length) continue; const m = instanzen(ctx, bau.kiste(1, 1, 1, '#fff', { rund: 0.1 }).geometry, bau.material('#ffffff', { rau: k === 'torso' || k === 'hut' ? 0.5 : 0.85, metall: o.art === 'himmel' && (k === 'torso' || k === 'hut') ? 0.3 : 0 }), L, { farben: true, schatten: true }); I.push([m, L]); g.add(m); }
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S3 = new THREE.Vector3(), Eu = new THREE.Euler(); let letzt = null;
    g.userData.lauf = (t) => { if (letzt === t) return; letzt = t; for (const [m, L] of I) { L.forEach((q, i) => { const e = E[q.ii], w = Math.abs(Math.sin(t * o.tempo * 4.4 + e.ph * 0.25)) * 0.075 * s * o.gang; P.set(q.pos[0], q.pos[1] + w, q.pos[2]); if (q.rot) Q.setFromEuler(Eu.set(0, 0, (q.rot[2] * PI) / 180)); else Q.identity(); M.compose(P, Q, S3.set(...q.s)); m.setMatrixAt(i, M); }); m.instanceMatrix.needsUpdate = true; } };
    g.userData.lauf(0); return g;
  },
  animiere(g, t) { g.userData.lauf(t); },
});

// ---------------------------------------------------------------- Floß
registriereRequisit({
  name: 'floss', aliase: ['raft'], beschreibung: 'Kleines Holzfloß mit Mast und geflicktem Segel (2 m), schaukelt auf den Wellen.', groesse: 2.2, griff: 'beide', parameter: { segel: F('#ffe9c2', 'Segel') },
  baue(ctx, o) { const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), q = new THREE.Group(); for (let i = 0; i < 6; i++) q.add(leg(bau.zylinder(0.14, 0.14, 2.3 + (i % 2) * 0.2, hellig('#a5713f', (r() - 0.5) * 0.14), { segmente: 10, rau: 0.95 }), (i - 2.5) * 0.29, 0, 0, PI / 2)); for (const z of [-0.7, 0.7]) q.add(leg(bau.kiste(1.8, 0.09, 0.16, '#7c5230', { rund: 0.02 }), 0, 0.14, z)); q.add(leg(bau.zylinder(0.055, 0.065, 2.6, '#7c5230', { segmente: 10 }), 0, 1.4, -0.55), leg(bau.kiste(1.5, 1.35, 0.05, o.segel, { rund: 0.02, rau: 1 }), 0, 1.85, -0.44, 0.06), leg(bau.kiste(0.42, 0.36, 0.06, '#d9574a', { rund: 0.02 }), 0.38, 1.6, -0.42, 0.06, 0, 0.12)); g.add(q); g.userData.q = q; return g; },
  animiere(g, t) { g.userData.q.rotation.set(0.05 * Math.sin(t * 1.7), 0, 0.07 * Math.sin(t * 1.25 + 0.6)); g.userData.q.position.y = 0.07 * Math.sin(t * 1.9); },
});

registriereRequisit({
  name: 'klopfstock', aliase: ['bonk_stick', 'bambusstock'],
  beschreibung: 'Kurzer Bambusstock zum Kopfklopfen („BONK“): in der Hand steht er neben dem Körper und schwingt mit dem Arm mit (Aktion „hau_drauf“).',
  groesse: 1, griff: 'hand', halte_versatz: [0, 0.12, 0.05], halte_aussen: 0.05,
  parameter: { laenge: Z(0.2, 4, 0.95, 'Länge (m)'), dicke: Z(0.3, 5, 1, 'Dicke'), farbe: F('#c9a24a', 'Bambus') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), d = 0.036 * o.dicke, L = o.laenge;
    g.add(leg(bau.zylinder(d, d * 0.9, L, o.farbe, { segmente: 12, rau: 0.6 }), 0, L / 2, 0)); for (let i = 0; i <= 4; i++) g.add(leg(bau.zylinder(d * 1.22, d * 1.22, d * 0.55, '#a07a2e', { segmente: 12, rau: 0.6 }), 0, 0.02 + (L - 0.04) * i / 4, 0));
    g.userData.folgt_hand = 1; return g;
  },
});

registriereRequisit({
  name: 'falschbart', aliase: ['fake_beard'],
  beschreibung: 'Abgenommener falscher Bart mit Gummiband (in der Hand oder am Boden).',
  groesse: 0.45, griff: 'hand',
  baue(ctx) {
    const { THREE, bau } = ctx, g = new THREE.Group(), w = bau.material('#ddd8cc', { rau: 1 });
    for (const [x, y, r] of [[0, 0.3, 0.1], [-0.12, 0.31, 0.09], [0.12, 0.31, 0.09], [-0.065, 0.2, 0.085], [0.065, 0.2, 0.085], [0, 0.12, 0.066], [-0.19, 0.28, 0.065], [0.19, 0.28, 0.065], [0, 0.05, 0.045]]) g.add(leg(bau.kugel(r, '#ddd8cc', { material: w, detail: 1 }), x, y, 0));
    g.add(leg(bau.torus(0.2, 0.012, '#ff5a7a'), 0, 0.42, 0)); return g;
  },
});
