// Requisiten für „The Wind Took My Brother“ (077): Wind-Riese aus kreisenden Klötzen, Meer-Riese. Eigene Entwürfe.
import { registriereRequisit } from '../registry.js';
import { grundzustand } from '../bibliothek/teile.js';
import { wuerfel, PI } from '../bibliothek/sagen.js';
const Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung });
const W = (werte, standard, beschreibung) => ({ typ: 'wahl', werte, standard, beschreibung });
const F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });
const klemm = (x) => Math.max(0, Math.min(1, x)), sanft = (k) => { const x = klemm(k); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;

/** Ein Ring aus Klötzen um die Y-Achse (Mitte = Ursprung). */
function ring(ctx, r, farben, o = {}) {
  const z = ctx.zufall, n = Math.max(5, Math.round((2 * PI * r) / (o.weite ?? 0.74))), L = [];
  for (let i = 0; i < n; i++) {
    const w = (i / n) * 2 * PI; if (z() < (o.luecke ?? 0.16) || (o.vorn && Math.cos(w) > o.vorn)) continue;
    const s = (o.s ?? 1) * (0.8 + z() * 0.45), q = r * (0.93 + z() * 0.16);
    L.push({ pos: [Math.sin(w) * q, (z() - 0.5) * 0.16, Math.cos(w) * q], s: [0.66 * s, 0.4 * s, 0.34 * s], farbe: farben[Math.floor(z() * farben.length) % farben.length], rot: (w * 180) / PI });
  }
  return wuerfel(ctx, L, { rau: 0.85, rund: 0.09, leuchten: o.leuchten ?? 0.1, leucht_farbe: '#bfe4ff' });
}

// ---------------------------------------------------------------- der Wind als Riese
registriereRequisit({
  name: 'windriese', aliase: ['wind_giant', 'the_wind'], groesse: 10,
  beschreibung: 'Der Wind als Riese (10 m hoch): Wirbelsturm-Körper aus kreisenden Klotz-Ringen mit Kopf, glühenden Augen und zwei Wirbel-Armen, blickt nach +Z, Ursprung = Fuß. Effekt „oeffnen“ je nach „wirkung“: maul = Mund geht auf | kinder = im Sturm werden rennende Kinder sichtbar | zerfall = die Ringe fliegen auseinander und lösen sich auf. „laune“ boese | lachen | schock | traurig.',
  parameter: {
    laune: W(['boese', 'lachen', 'schock', 'traurig'], 'boese', 'Gesicht'), wirkung: W(['maul', 'kinder', 'zerfall'], 'maul', 'was „oeffnen“ steuert'),
    arme: W(['haengen', 'greifen', 'offen', 'hoch'], 'haengen', 'Haltung der Arme'), offen: Z(0, 1, 0, 'Grundzustand von „oeffnen“'), kinder: Z(0, 1, 0, 'rennende Kinder im Sturm fest sichtbar (0 = keine)'),
    tempo: Z(0, 4, 1, 'wie schnell er kreist (0 = steht still)'), farbe: F('#cfe3f2', 'Klötze hell'), farbe2: F('#8fb4d0', 'Klötze dunkel'), augen: F('#ffffff', 'Augenlicht'),
  },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), T = [], N = 14, farben = [o.farbe, o.farbe, o.farbe2, '#f4fbff'];
    const rad = (u) => (u < 0.72 ? mix(0.45, 2.7, Math.pow(u / 0.72, 1.25)) : mix(2.7, 1.5, sanft((u - 0.72) / 0.28)));
    for (let i = 0; i < N; i++) { const u = i / (N - 1), q = new THREE.Group(); q.add(ring(ctx, rad(u), farben)); g.add(q); T.push({ q, u, y: 0.25 + u * 6.7, v: mix(5.2, 2.2, u), ph: r() * 6, r: rad(u) }); }
    // Kopf
    const kopf = new THREE.Group(), kr = []; g.add(kopf);
    for (let i = 0; i < 5; i++) { const q = new THREE.Group(); q.add(ring(ctx, [1.0, 1.38, 1.5, 1.38, 0.9][i], farben, { luecke: 0.05, weite: 0.62, vorn: 0.62 })); q.position.y = -0.85 + i * 0.44; kopf.add(q); kr.push(q); }
    const dunkel = bau.material('#22384e', { rau: 0.95 }), kern = bau.kiste(2.25, 1.95, 1.9, '#22384e', { material: dunkel, rund: 0.5 }); kopf.add(kern);
    const maske = bau.kiste(2.1, 1.7, 0.3, '#1d3348', { rund: 0.3, rau: 0.95 }); maske.position.set(0, 0.0, 1.4); kopf.add(maske);
    const rand = new THREE.Group(), RL = []; for (let i = 0; i < 18; i++) { const w = (i / 18) * 2 * PI, s = 0.85 + r() * 0.4; RL.push({ pos: [Math.sin(w) * 1.32, Math.cos(w) * 1.12 + 0.02, 1.36 + r() * 0.2], s: [0.56 * s, 0.38 * s, 0.6], farbe: farben[Math.floor(r() * 4) % 4], rot: [0, 0, (-w * 180) / PI] }); } rand.add(wuerfel(ctx, RL, { rau: 0.85, rund: 0.09, leuchten: 0.1, leucht_farbe: '#bfe4ff' })); kopf.add(rand);
    const am = bau.material(o.augen, { leuchten: 1.5, leucht_farbe: o.augen, eigen: true }), brm = bau.material('#f4fbff', { rau: 0.8 }), au = [], br = [];
    for (const s of [-1, 1]) { const a = bau.kiste(0.5, 0.52, 0.1, o.augen, { material: am, rund: 0.06, schatten: false }); a.position.set(s * 0.5, 0.26, 1.6); kopf.add(a); au.push([a, s]); const b = bau.kiste(0.78, 0.17, 0.16, '#f4fbff', { material: brm, rund: 0.04 }); b.position.set(s * 0.5, 0.72, 1.72); kopf.add(b); br.push([b, s]); }
    const mund = bau.kiste(1.0, 0.5, 0.1, '#081420', { rund: 0.08, rau: 1, schatten: false }); kopf.add(mund);
    const zaehne = new THREE.Group(); for (const o2 of [1, -1]) for (let i = -2; i <= 2; i++) { const e = bau.kiste(0.22, 0.34 - Math.abs(i) * 0.05, 0.1, '#eef8ff', { rund: 0.04, leuchten: 0.35, leucht_farbe: '#d8f0ff', schatten: false }); e.position.set(i * 0.28, 0, 1.68); e.userData.o2 = o2; zaehne.add(e); } kopf.add(zaehne);
    const zunge = bau.kiste(0.5, 0.16, 0.06, '#8fd0ff', { rund: 0.05, leuchten: 0.5, leucht_farbe: '#8fd0ff', schatten: false }); kopf.add(zunge);
    // Arme: Kette kleiner Wirbel, am Ende eine Hand aus fünf Klötzen
    const arme = [-1, 1].map((s) => { const G = []; for (let i = 0; i < 7; i++) { const q = new THREE.Group(); q.add(ring(ctx, mix(0.62, 0.36, i / 6), farben, { luecke: 0.08, weite: 0.5, s: 0.75 })); g.add(q); G.push(q); } const h = new THREE.Group(); for (let f = -2; f <= 2; f++) { const k = bau.kiste(0.24, 0.8 - Math.abs(f) * 0.1, 0.26, o.farbe, { rund: 0.06, leuchten: 0.1, leucht_farbe: '#bfe4ff' }); k.position.set(f * 0.28, -0.72, 0); k.rotation.z = f * 0.14; h.add(k); } h.add(bau.kiste(1.25, 0.6, 0.5, o.farbe2, { rund: 0.1 })); g.add(h); return { s, G, h }; });
    // Kinder im Sturm
    const KF = ['#ff7a5a', '#ffd24a', '#5ac88a', '#6aa8ff', '#d98aff', '#ff9ac0'], HF = ['#2a1c14', '#7a4a24', '#e8c060', '#4a2a1a'], HA = ['#f0c8a0', '#c98a5a', '#8a5a3a', '#ffe0c0'], kinder = [];
    for (const [i0, n] of [[4, 4], [7, 6], [10, 7], [12, 5]]) for (let j = 0; j < n; j++) {
      const q = new THREE.Group(), kl = (z, b, h, t, x, y, c, f) => { const e = bau.kiste(b, h, t, f, { rund: 0.05, leuchten: 0.28, leucht_farbe: f }); e.position.set(x, y, c); z.add(e); return e; }, w = (a) => a[Math.floor(r() * a.length) % a.length], hemd = w(KF), haut = w(HA);
      kl(q, 0.5, 0.52, 0.28, 0, 0.78, 0, hemd); kl(q, 0.46, 0.42, 0.42, 0, 1.28, 0, haut); kl(q, 0.5, 0.16, 0.46, 0, 1.5, -0.02, w(HF));
      for (const s of [-1, 1]) { kl(q, 0.06, 0.09, 0.03, 0.22 * 0 + s * 0.1, 1.3, 0.22, '#1d1410'); }
      const gl = [[-0.13, 0.52, 0.2, 0.5, '#2f4a78', 1], [0.13, 0.52, 0.2, 0.5, '#2f4a78', -1], [-0.33, 1.0, 0.16, 0.48, haut, -1], [0.33, 1.0, 0.16, 0.48, haut, 1]].map(([x, y, b, h, f, v]) => { const p = new THREE.Group(); p.position.set(x, y, 0); kl(p, b, h, b, 0, -h / 2, 0, f); q.add(p); return [p, v]; });
      q.visible = false; g.add(q); kinder.push({ q, gl, i: i0, w: (j / n) * 2 * PI + i0, ph: r() * 6, warte: r() * 0.4 });
    }
    const V = THREE.Vector3, a = new V(), b = new V(), c = new V(), d = new V(), hoch = new V(0, 1, 0);
    Object.assign(g.userData, { k: o.offen, offen_standard: o.offen, zt: 0 });
    const stell = () => {
      const k = klemm(g.userData.k), t = g.userData.zt * o.tempo, maul = o.wirkung === 'maul' ? sanft(k) : 0, ki = Math.max(o.kinder, o.wirkung === 'kinder' ? k : 0), zf = o.wirkung === 'zerfall' ? k : 0;
      const wieg = (y) => Math.sin(t * 1.3 + y * 0.45) * 0.045 * y;
      T.forEach((e) => { const x = klemm(zf * 1.7 - (1 - e.u) * 0.5); e.q.position.set(wieg(e.y), e.y + Math.sin(t * 2.4 + e.ph) * 0.06 + x * 6, 0); e.q.rotation.y = t * e.v + e.ph; const s = 1 + x * 0.8; e.q.scale.set(s, Math.max(0.001, 1 - x) * mix(1, 0.6, ki), s); e.q.visible = x < 0.985; });
      const kz = klemm(zf * 2.2); kopf.position.set(wieg(8.2), 8.1 + Math.sin(t * 1.7) * 0.08 + kz * 2, 0.35); kopf.scale.setScalar(Math.max(0.001, 1 - kz)); kopf.visible = kz < 0.98; kr.forEach((q, i) => { q.rotation.y = Math.sin(t * 3.1 + i * 1.3) * 0.16; }); rand.rotation.z = Math.sin(t * 2.6) * 0.09;
      const L = o.laune, lach = L === 'lachen' ? Math.abs(Math.sin(t * 7)) : 0;
      kopf.rotation.set(L === 'traurig' ? 0.28 : L === 'lachen' ? -0.12 - lach * 0.06 : 0.12, Math.sin(t * 0.8) * 0.08, L === 'lachen' ? Math.sin(t * 7) * 0.05 : 0);
      for (const [e, s] of br) { e.rotation.z = s * (L === 'boese' ? 0.42 : L === 'traurig' ? -0.42 : 0); e.position.y = (L === 'schock' ? 0.92 : L === 'boese' ? 0.64 : 0.76) + lach * 0.05; }
      for (const [e] of au) { e.scale.set(L === 'schock' ? 1.15 : 1, L === 'boese' ? 0.62 : L === 'lachen' ? 0.32 : L === 'traurig' ? 0.75 : 1.25, 1); }
      const mh = L === 'lachen' ? 0.7 + lach * 0.5 : L === 'schock' ? 0.9 : L === 'traurig' ? 0.2 : 0.24, mb = L === 'schock' ? 0.55 : L === 'lachen' ? 1.25 : 0.9; mund.scale.set(mix(mb, 1.7, maul), mix(mh, 2.5, maul), 1); mund.position.set(0, mix(-0.42, -0.45, maul), 1.58); zaehne.visible = maul > 0.15; for (const e of zaehne.children) e.position.y = e.userData.o2 > 0 ? mix(-0.4, -0.12, maul) : mix(-0.5, -1.0, maul); zunge.visible = maul > 0.35 || L === 'lachen'; zunge.position.set(0, mix(-0.55, -0.9, maul), 1.64);
      for (const { s, G, h } of arme) {
        a.set(s * 2.15 + wieg(5.8), 5.9, 0.2); const w = Math.sin(t * 1.9 + s) * 0.25;
        if (o.arme === 'greifen') c.set(s * 1.5, 2.1 + w, 4.4); else if (o.arme === 'offen') c.set(s * 5.2, 5.0 + w, 1.4); else if (o.arme === 'hoch') c.set(s * 3.6, 9.4 + w, 0.8); else c.set(s * 3.3, 2.5 + w, 1.0);
        b.set(s * 3.9, mix(a.y, c.y, 0.45), mix(a.z, c.z, 0.4)); const p = (u, z) => z.set(0, 0, 0).addScaledVector(a, (1 - u) * (1 - u)).addScaledVector(b, 2 * u * (1 - u)).addScaledVector(c, u * u);
        G.forEach((q, i) => { p(i / 6.4, d); q.position.copy(d); p(i / 6.4 + 0.02, q.userData.v || (q.userData.v = new V())); q.userData.v.sub(d).normalize(); q.quaternion.setFromUnitVectors(hoch, q.userData.v); q.rotateY(t * 5 * s + i); q.scale.setScalar(Math.max(0.001, 1 - kz)); q.visible = kz < 0.98; });
        h.position.copy(c); p(0.93, d); d.sub(c).normalize(); h.quaternion.setFromUnitVectors(hoch, d); h.scale.setScalar(Math.max(0.001, 1 - kz)); h.visible = kz < 0.98;
      }
      for (const e of kinder) { const x = sanft((ki * 1.4 - e.warte) / 1), R = T[e.i], z = klemm(zf * 1.6 - 0.1); e.q.visible = x > 0.02 && z < 0.98; if (!e.q.visible) continue; const w = e.w + t * 1.15, rr = R.r + 0.35 + z * 3; e.q.position.set(Math.sin(w) * rr + wieg(R.y), R.y - 0.6 + Math.abs(Math.sin(t * 9 + e.ph)) * 0.12, Math.cos(w) * rr); e.q.rotation.y = w + PI / 2 - 0.5; e.q.scale.setScalar(x * 0.95 * (1 - z)); for (const [p, v] of e.gl) p.rotation.x = Math.sin(t * 9 + e.ph) * 0.95 * v; }
    };
    g.userData.stell = stell; g.userData.oeffnen = (k) => { g.userData.k = klemm(k); stell(); }; stell(); return g;
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.zt = t; g.userData.stell(); },
});

// ---------------------------------------------------------------- das Meer steht auf
registriereRequisit({
  name: 'meerriese', aliase: ['sea_giant', 'the_sea'], groesse: 13,
  beschreibung: 'Das Meer steht als Riese auf: Kopf und Schultern (13 m breit, 11 m hoch) aus Wasser-Klötzen mit weißem Schaum, blickt nach +Z. Effekt „oeffnen“ 0 = unter Wasser, 0→1 = steigt aus dem Meer, am Ende gehen zwei leuchtende Augen auf und er grinst. Ursprung = Wasserlinie.',
  parameter: { offen: Z(0, 1, 0, 'Grundzustand'), farbe: F('#1f6fae', 'Wasser dunkel'), farbe2: F('#3f9fdc', 'Wasser hell'), augen: F('#eafcff', 'Augenlicht') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), q = new THREE.Group(), S = []; g.add(q);
    const hoehe = (x) => { const a = Math.abs(x); return a <= 3 ? 10.6 - a * a * 0.16 : a <= 6.5 ? 6.2 - (a - 3) * 0.55 : 0; };
    for (let ix = -8; ix <= 8; ix++) { const x = ix * 0.8, H = hoehe(x), L = []; if (H < 0.6) continue; for (let y = -2; y < H; y += 0.8) for (let z = 0; z < 3; z++) { const oben = y + 0.8 >= H; if (z === 0 && !oben && y < H - 1.7) continue; const kopf = Math.abs(x) <= 3 && y > 6.2; L.push({ pos: [0, y + 0.4, (z - 1) * 0.85 + (kopf ? 0.25 : 0) + Math.cos((x / 6.5) * 1.4) * 0.8 - 0.8], s: [0.84, 0.84, 0.9], farbe: oben ? '#f2fcff' : r() < 0.45 ? o.farbe2 : r() < 0.12 ? '#8fd4f4' : o.farbe }); } const e = new THREE.Group(); e.position.x = x; e.add(wuerfel(ctx, L, { rau: 0.35, rund: 0.1, leuchten: 0.06, leucht_farbe: '#8fd4f4' })); q.add(e); S.push([e, x]); }
    const am = bau.material(o.augen, { leuchten: 1.6, leucht_farbe: o.augen, eigen: true }), au = [-1, 1].map((s) => { const e = bau.kiste(1.0, 0.95, 0.2, o.augen, { material: am, rund: 0.1, schatten: false }); e.position.set(s * 1.25, 8.5, 1.75); q.add(e); return e; });
    const mund = new THREE.Group(); for (let i = -3; i <= 3; i++) { const e = bau.kiste(0.44, 0.34, 0.2, '#eafcff', { material: am, rund: 0.05, schatten: false }); e.position.set(i * 0.46, 6.75 + Math.abs(i) * Math.abs(i) * 0.075, 1.78); mund.add(e); } q.add(mund);
    Object.assign(g.userData, { k: o.offen, offen_standard: o.offen, zt: 0 });
    const stell = () => { const k = g.userData.k, t = g.userData.zt, h = sanft(k / 0.75), a = sanft((k - 0.7) / 0.3); q.position.y = mix(-12.5, 0, h); q.visible = h > 0.01; for (const [e, x] of S) e.position.y = Math.sin(t * 2.2 + x * 0.9) * 0.22; for (const e of au) { e.visible = a > 0.03; e.scale.y = Math.max(0.05, a) * (Math.sin(t * 1.1) > 0.985 ? 0.1 : 1); } mund.visible = a > 0.5; mund.scale.x = klemm((a - 0.5) * 2) || 0.01; q.rotation.z = Math.sin(t * 0.9) * 0.015; };
    g.userData.stell = stell; g.userData.oeffnen = (k) => { g.userData.k = klemm(k); stell(); }; stell(); return g;
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.zt = t; g.userData.stell(); },
});
