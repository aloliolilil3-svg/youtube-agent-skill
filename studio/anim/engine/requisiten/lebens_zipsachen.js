// Bühnen-Teile für Lebenstipp 118 (Reißverschluss): lebens_reissbahn (riesiger Reißverschluss), lebens_futter (Stoffzipfel).
import { registriereRequisit } from '../registry.js';
import * as THREE from 'three';
import { stoff, weich } from '../bibliothek/lebens_studio.js';
const Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung }), B = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung }), F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });
const klemm = (x) => Math.max(0, Math.min(1, x)), sanft = (k) => { const x = klemm(k); return x * x * (3 - 2 * x); };
registriereRequisit({ name: 'lebens_reissbahn', aliase: ['giant_zipper'], art: 'deko', grundflaeche: [4, 1], blockiert: false,
  beschreibung: 'Riesiger Reißverschluss einer Daunenjacke (3.8 m breit, 5.4 m hoch, Vorderseite +Z): unter „stand“ sind die Zähne zu, darüber klafft die Jacke auf. oeffnen schiebt den Stand von „stand“ nach „ziel“. platzt = die Zähne gehen unter dem Schieber wieder auf. graphit = Zähne grau eingerieben. Der Schieber selbst ist die Figur ding_zipper.',
  parameter: { stand: Z(0, 4.4, 1.2, 'Höhe des Schiebers (m)'), ziel: Z(0, 4.4, 3.4, 'Höhe bei oeffnen 1'), platzt: B(false, 'geht hinten wieder auf'), graphit: B(false, 'Zähne mit Bleistift eingerieben'), farbe: F('#2f8fe0', 'Jacke'), futter: F('#e0363f', 'Futter dahinter'), zahnfarbe: F('#f6d06a', 'Zähne'), offen: Z(0, 1, 0, 'Grundstellung') },
  baue(ctx, o) {
    const g = new THREE.Group(), H = 5.4, N = 54, zm = new THREE.MeshPhysicalMaterial({ color: o.graphit ? '#8d94a3' : o.zahnfarbe, roughness: o.graphit ? 0.3 : 0.2, metalness: 0.25, clearcoat: 1 }), tm = new THREE.MeshPhysicalMaterial({ color: o.farbe, roughness: 0.42, clearcoat: 0.4, side: THREE.DoubleSide }), bm = stoff(o.futter, { rau: 0.9, samt: 0.7 });
    const hinten = weich(3.7, H, 0.2, bm, 0.08, 0.2, 20); hinten.position.set(0, H / 2, -0.42); g.add(hinten);
    const zg = weich(0.26, 0.062, 0.13, zm, 0.025, 0.2, 10).geometry, im = new THREE.InstancedMesh(zg, zm, N * 2); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; g.add(im);
    const nx = 14, ny = 80, P = [-1, 1].map((s) => { const ge = new THREE.PlaneGeometry(1, 1, nx, ny), q = new THREE.Mesh(ge, tm); q.castShadow = q.receiveShadow = true; q.frustumCulled = false; g.add(q); return [ge, s]; }), bd = [-1, 1].map((s) => { const ge = new THREE.PlaneGeometry(1, 1, 1, ny), q = new THREE.Mesh(ge, new THREE.MeshPhysicalMaterial({ color: '#1f3a66', roughness: 0.8, side: THREE.DoubleSide })); q.receiveShadow = true; q.frustumCulled = false; g.add(q); return [ge, s]; });
    const spalt = (y, st, auf) => { let x = 0.02; if (y > st + 0.35) x += 0.95 * (1 - Math.exp(-(y - st - 0.35) * 0.75)); else if (y > st - 0.1) x += 0.12 * (y - st + 0.1) / 0.45; if (o.platzt && y < st - 0.45) x += 0.42 * auf * Math.sin(Math.PI * klemm((st - 0.45 - y) / Math.max(0.6, st - 0.45))); return x; };
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), K = new THREE.Vector3(1, 1, 1);
    const stell = (k) => { const e = sanft(k), st = o.platzt ? o.stand : o.stand + (o.ziel - o.stand) * e, auf = o.platzt ? e : 0; let n = 0;
      for (const s of [-1, 1]) for (let i = 0; i < N; i++) { const y = 0.06 + i * 0.1 + (s > 0 ? 0.05 : 0), x = spalt(y, st, auf); V.set(s * (x + 0.045), y, 0.05); M.compose(V, Q, K); im.setMatrixAt(n++, M); } im.instanceMatrix.needsUpdate = true;
      for (const [ge, s] of P) { const p = ge.attributes.position; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, y = H * (1 - j / ny), a = spalt(y, st, auf) + 0.24, x = a + (1.95 - a) * u, w = Math.abs(Math.sin((y / 0.62) * Math.PI)); p.setXYZ(j * (nx + 1) + (s > 0 ? i : nx - i), s * x, y, -0.02 + 0.3 * Math.pow(w, 0.55) * Math.min(1, u * 6) * (1 - 0.25 * u)); } p.needsUpdate = true; ge.computeVertexNormals(); }
      for (const [ge, s] of bd) { const p = ge.attributes.position; for (let j = 0; j <= ny; j++) { const y = H * (1 - j / ny), a = spalt(y, st, auf); p.setXYZ(j * 2 + (s > 0 ? 0 : 1), s * (a + 0.05), y, -0.01); p.setXYZ(j * 2 + (s > 0 ? 1 : 0), s * (a + 0.3), y, -0.005); } p.needsUpdate = true; ge.computeVertexNormals(); } };
    g.userData.offen_standard = o.offen; g.userData.oeffnen = (k) => stell(k); stell(o.offen); return g;
  } });
registriereRequisit({ name: 'lebens_futter', aliase: ['stuck_lining'], art: 'deko', grundflaeche: [1.6, 0.3], blockiert: false,
  beschreibung: 'Roter Futterstoff-Zipfel, 1.6 m lang, hängt nach rechts (+X) aus dem Mund des Schiebers (Ursprung = Mund). oeffnen zieht ihn straff.',
  parameter: { farbe: F('#e0363f', 'Stoff'), offen: Z(0, 1, 0, '0 schlaff, 1 straff') },
  baue(ctx, o) {
    const g = new THREE.Group(), nx = 40, ge = new THREE.PlaneGeometry(1, 1, nx, 6), m = new THREE.MeshPhysicalMaterial({ color: o.farbe, roughness: 0.85, sheen: 0.7, side: THREE.DoubleSide }), q = new THREE.Mesh(ge, m); q.castShadow = q.receiveShadow = true; q.frustumCulled = false; g.add(q);
    const stell = (k, t = 0) => { const e = sanft(k), p = ge.attributes.position; for (let j = 0; j <= 6; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, v = j / 6 - 0.5, b = 0.16 + 0.5 * Math.pow(u, 0.7); p.setXYZ(j * (nx + 1) + i, u * (1.35 + 0.35 * e), -v * b - (1 - e) * 0.75 * u * u + 0.03 * Math.sin(u * 9 + t * 5) * (1 - 0.6 * e), 0.07 * Math.sin(u * 12 + v * 5 + t * 3) * (0.35 + u) * (1 - 0.5 * e)); } p.needsUpdate = true; ge.computeVertexNormals(); };
    Object.assign(g.userData, { offen_standard: o.offen, k: o.offen, t: 0 }); g.userData.oeffnen = (k) => { g.userData.k = k; stell(k, g.userData.t); }; g.userData.stell = stell; stell(o.offen); return g;
  }, animiere(g, t) { g.userData.t = t; g.userData.k = g.userData.offen_standard; g.userData.stell(g.userData.k, t); } });
