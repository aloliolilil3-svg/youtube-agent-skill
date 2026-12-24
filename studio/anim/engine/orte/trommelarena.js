// Schauplatz der Geschichte 124: trommelarena (Kampfplatz im Bauch der Waschmaschine). Eigener Entwurf.
import { registriereOrt } from '../registry.js';
import { spot } from '../bibliothek/teile.js';
import { K, wuerfel, pick } from '../bibliothek/sagen.js';
const Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung });
registriereOrt({
  name: 'trommelarena', aliase: ['drum_arena'], art: 'aussen', standard_licht: 'neonnacht', schatten_radius: 18, kamera_grenzen: { min: [-9.5, 0.12, -9], max: [9.5, 15, 40] },
  beschreibung: 'Arena im Bauch der Waschmaschine (18 × 40 m frei): riesige gelochte Stahltrommel ringsum, hinten das runde Bullauge mit Licht von draußen (0,8,-17), bunter Kampfkreis bei (0,0,2), Zuschauer sitzen auf Wäschebergen links und rechts ab x ±8.5. glut = Helligkeit der Löcher, heiss = Löcher glühen orange statt blau.',
  parameter: { glut: Z(0, 1, 0.6, 'Leuchten der Trommellöcher'), heiss: { typ: 'bool', standard: false, beschreibung: 'Waschgang heiß: oranges Leuchten' } },
  spots: { mitte: spot([0, 0, 5], 0, 'stehen', 'Mitte'), vorn: spot([0, 0, 10], 0, 'stehen', 'vorn'), links: spot([-3, 0, 5], 20, 'stehen', 'links'), rechts: spot([3, 0, 5], -20, 'stehen', 'rechts') },
  ansichten: { totale: { pos: [0.4, 5, 32], blick: [0, 5, -4], fov: 54, beschreibung: 'Trommelarena' } },
  baue(ctx, o) {
    const { THREE, zufall: r } = ctx, g = new THREE.Group(), L = [], F = [], E = [], H = o.heiss ? '#ff8a3a' : '#5ac8ff';
    for (let x = -14; x <= 14; x += 2) for (let z = -18; z <= 42; z += 2) { const d = Math.hypot(x, z - 2); L.push(K(1.94, 1, 1.94, x, -1 - r() * 0.03, z, d < 3 ? '#ffd34d' : d < 5.2 ? '#e8568a' : d < 7.4 ? '#eef4ff' : pick(r, ['#7a88b8', '#8492c0', '#7080b0']))); }
    const R = 14, N = 26, V = new THREE.Group();
    for (let i = 0; i < N; i++) { const w = -0.62 + (i / (N - 1)) * (Math.PI + 1.24), x = R * Math.cos(w), y = 5 + R * Math.sin(w); for (let z = -17; z <= 40; z += 3.2) { const q = { pos: [x, y, z], s: [0.5, 3.0, 3.1], farbe: pick(r, ['#9aa8cc', '#8c9ac2', '#a6b4d6']), rot: 0 }; const m = V; (m.userData.l = m.userData.l || []).push({ ...q, w }); } }
    const je = V.userData.l, geo = new THREE.BoxGeometry(1, 1, 1), wand = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: '#ffffff', metalness: 0.35, roughness: 0.42 }), je.length), loch = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: new THREE.Color(H).multiplyScalar(0.35 + 0.75 * o.glut) }), je.length * 2), dum = new THREE.Object3D(), c = new THREE.Color();
    je.forEach((q, i) => { dum.position.set(...q.pos); dum.rotation.set(0, 0, q.w); dum.scale.set(q.s[0], 1.62 * 1.02 * (R * (Math.PI + 1.24) / N) / 1.62, q.s[2]); dum.updateMatrix(); wand.setMatrixAt(i, dum.matrix); wand.setColorAt(i, c.set(q.farbe)); for (const [n, s] of [[0, -0.75], [1, 0.75]]) { const e = (i + n) % 3 ? 0.42 : 0.6; dum.position.set(q.pos[0] - 0.24 * Math.cos(q.w), q.pos[1] - 0.24 * Math.sin(q.w), q.pos[2] + s); dum.scale.set(0.1, e, e); dum.updateMatrix(); loch.setMatrixAt(i * 2 + n, dum.matrix); } });
    wand.receiveShadow = true; wand.frustumCulled = loch.frustumCulled = false; g.add(wand, loch);
    for (let i = 0; i < 30; i++) { const w = i / 30 * 2 * Math.PI; for (const [rr, f, b] of [[8.2, '#e6eefc', 1.8], [6.9, '#5a68a0', 1.5]]) L.push({ pos: [rr * Math.cos(w), 8 + rr * Math.sin(w), -17.2 + (rr < 8 ? 0.4 : 0)], s: [b, b, 1], farbe: f, rot: 0 }); }
    const gl = new THREE.Mesh(new THREE.CircleGeometry(6.6, 28), new THREE.MeshBasicMaterial({ color: o.heiss ? '#ff9a5a' : '#2860b8' })); gl.position.set(0, 8, -17.3); g.add(gl); const g2 = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 9), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.35 })); g2.position.set(-2.4, 8.6, -17.2); g2.rotation.z = -0.5; g.add(g2); L.push(K(26, 26, 0.6, 0, -4, -18, '#6a78a8'));
    const C = ['#e8705a', '#f0b04a', '#4ac0b8', '#a878d8', '#7ad07a', '#f08ab8', '#5a9af0', '#fff0d8'];
    for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const z = 15 - i * 3.6; for (let j = 0; j < 7; j++) L.push(K(1.4 + r() * 1.3, 0.5 + r() * 0.5, 1.6 + r() * 1.4, s * (9.4 + r() * 2.4), j < 4 ? 0 : 0.55 + r() * 0.5, z + (r() - 0.5) * 3, pick(r, C), r() * 1.2)); for (let j = 0; j < 2; j++) { if (r() < 0.2) continue; const f = pick(r, C), y = 1.0 + j * 0.7, x = s * (9.3 + j * 1.3), q = z + (r() - 0.5) * 1.6; L.push(K(0.7, 0.8, 0.7, x, y, q, f), K(0.56, 0.56, 0.56, x, y + 0.82, q, pick(r, C))); E.push(K(0.06, 0.14, 0.1, x - s * 0.3, y + 1.04, q - 0.12, '#1a1428'), K(0.06, 0.14, 0.1, x - s * 0.3, y + 1.04, q + 0.12, '#1a1428')); } }
    for (let i = 0; i < 3; i++) for (let j = 0; j < 9; j++) F.push(K(0.7, 0.7, 0.7, -9 + j * 2.25, 13 + ((j * 3 + i) % 4) * 0.9, 12 - i * 11, pick(r, ['#d8f4ff', '#ffe0f4', '#e4dcff'])));
    g.add(wuerfel(ctx, L, { rau: 0.85, rund: 0.06 }), wuerfel(ctx, E, { rau: 0.3, rund: 0.03, schatten: false }), wuerfel(ctx, F, { rau: 0.2, rund: 0.2, leuchten: 0.35, leucht_farbe: '#c8e4ff', schatten: false }));
    return g;
  },
});
