// Requisiten der Serie „Kratos“ Teil 2 (104): neunköpfige Schlange, dreiköpfiger Hund, Felsgang, Totenthron, Fackel, Riesenschatten. Eigene Entwürfe.
import { registriereRequisit } from '../registry.js';
import { grundzustand } from '../bibliothek/teile.js';
import { K, wuerfel, PI } from '../bibliothek/sagen.js';
const Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung });
const N = (min, max, standard, beschreibung) => ({ typ: 'ganzzahl', min, max, standard, beschreibung });
const B = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung });
const F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });
const klemm = (x) => Math.max(0, Math.min(1, x)), sanft = (k) => { const x = klemm(k); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
const licht = (ctx, g, pos, farbe, staerke, weite) => { const l = new ctx.THREE.PointLight(farbe, staerke, weite, 1.2); l.position.set(...pos); g.add(l); return l; };

// ---------------------------------------------------------------- Schlange mit vielen Köpfen
registriereRequisit({
  name: 'vielkopf', aliase: ['hydra', 'many_heads'], groesse: 5,
  beschreibung: 'Riesenschlange mit „koepfe“ Block-Hälsen (5 m hoch), die sich wiegen und zuschnappen. „oeffnen“ 0 = frei, 1 = alle Hälse zu einem dicken Knoten mit Schleife verknotet, die Köpfe gucken verdutzt. „neu“ = so viele Köpfe (die letzten) sind frisch nachgewachsen (heller). Ursprung = Boden (Wasserlinie), blickt nach +Z.',
  parameter: { koepfe: N(1, 13, 9, 'Zahl der Köpfe'), neu: N(0, 6, 0, 'frisch gewachsene, hellere Köpfe'), farbe: F('#2f7d5a', 'Schuppen'), bauch: F('#d9c98a', 'Bauch'), augen: F('#ffd23a', 'Augen'), offen: Z(0, 1, 0, 'verknotet'), wut: Z(0, 2, 1, 'wie wild sie schnappt') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), T = [], n = o.koepfe, SEG = 9, L = [];
    for (const [b, h, t, x, y, z] of [[2.6, 1.2, 2.2, 0, -0.5, -0.4], [1.9, 0.7, 1.7, 0, 0.6, -0.3], [1.2, 0.9, 1.6, -1.5, -0.6, -1.4], [1.1, 0.8, 1.4, 1.6, -0.5, -1.3]]) L.push(K(b, h, t, x, y, z, o.farbe)); for (let i = 0; i < 5; i++) L.push(K(0.26, 0.36, 0.26, (i - 2) * 0.5, 0.6 + (i % 2) * 0.1 + (Math.abs(i - 2) < 2 ? 0.62 : 0.1), -0.9, '#1d5a48', PI / 4));
    g.add(wuerfel(ctx, L, { rau: 0.7 }));
    for (let i = 0; i < n; i++) {
      const u = n === 1 ? 0 : (i / (n - 1)) * 2 - 1, jung = i >= n - o.neu, f = jung ? '#7fd46a' : o.farbe, hals = [], m = bau.material(f, { rau: 0.65 }), mb = bau.material(o.bauch, { rau: 0.75 });
      for (let k = 0; k < SEG; k++) { const w = mix(0.46, 0.3, k / SEG), q = new THREE.Group(); q.add(bau.kiste(w, 0.5, w, f, { rund: 0.06, material: m })); const bb = bau.kiste(w * 0.66, 0.44, 0.06, o.bauch, { rund: 0.02, material: mb }); bb.position.z = w / 2; q.add(bb); g.add(q); hals.push(q); }
      const kopf = new THREE.Group(), kl = (z, b, h, t, x, y, q, c, e) => { const w = bau.kiste(b, h, t, c, { rund: Math.min(b, h, t) * 0.2, ...e }); w.position.set(x, y, q); z.add(w); return w; };
      kl(kopf, 0.56, 0.36, 0.62, 0, 0.14, 0.14, f, { material: m }); const kiefer = new THREE.Group(); kiefer.position.set(0, -0.02, -0.1); kl(kiefer, 0.5, 0.12, 0.62, 0, -0.06, 0.26, o.bauch, { material: mb }); kl(kiefer, 0.36, 0.03, 0.46, 0, 0.01, 0.26, '#c8324a'); kopf.add(kiefer);
      for (const s of [-1, 1]) { kl(kopf, 0.07, 0.13, 0.07, s * 0.17, -0.06, 0.4, '#fff8e6'); kl(kopf, 0.12, 0.14, 0.05, s * 0.16, 0.2, 0.455, o.augen, { leuchten: 0.55, leucht_farbe: o.augen }); kl(kopf, 0.035, 0.12, 0.03, s * 0.16, 0.2, 0.49, '#120a08'); const br = kl(kopf, 0.2, 0.06, 0.1, s * 0.16, 0.31, 0.44, '#1d5a48'); br.rotation.z = s * 0.38; kl(kopf, 0.1, 0.24, 0.1, s * 0.2, 0.4, -0.05, '#1d5a48'); }
      g.add(kopf); T.push({ hals, kopf, kiefer, u, ph: r() * 6, hoch: 3.0 + r() * 0.5 + (1 - Math.abs(u)) * 1.2 + (i % 2) * 0.35, vor: 0.7 + r() * 0.8 + (i % 2) * 0.4, i });
    }
    const kn = new THREE.Group(); for (let i = 0; i < 8; i++) { const w = (i / 8) * PI * 2, e = bau.kiste(0.62, 0.52, 0.52, i % 2 ? o.farbe : '#3f9a70', { rund: 0.1, rau: 0.65 }); e.position.set(Math.cos(w) * 0.55, Math.sin(w) * 0.38, 0.1 + Math.sin(w * 2) * 0.2); e.rotation.z = w; kn.add(e); } for (const s of [-1, 1]) { const e = bau.kiste(1.25, 0.95, 0.4, '#5fc48c', { rund: 0.16, rau: 0.6 }); e.position.set(s * 1.05, 0.3, 0.35); e.rotation.z = s * 0.35; kn.add(e); } kn.position.set(0, 2.1, 0.75); g.add(kn);
    Object.assign(g.userData, { T, kn, k: o.offen, offen_standard: o.offen, o, zt: 0 });
    const V = THREE.Vector3, P = [new V(), new V(), new V(), new V()], a = new V(), b = new V(), hoch = new V(0, 1, 0), bz = (p, q, z) => { const s = 1 - z; q.set(0, 0, 0).addScaledVector(p[0], s * s * s).addScaledVector(p[1], 3 * s * s * z).addScaledVector(p[2], 3 * s * z * z).addScaledVector(p[3], z * z * z); return q; };
    const stell = () => {
      const k = sanft(g.userData.k), t = g.userData.zt, W = o.wut * (1 - k); kn.visible = k > 0.55; kn.scale.setScalar(Math.max(0.05, klemm((k - 0.55) / 0.35) * (1.35 + 0.05 * Math.sin(t * 5))));
      for (const e of T) {
        const sw = Math.sin(t * 1.5 + e.ph), schnapp = Math.max(0, Math.sin(t * 2.3 + e.ph * 1.7) - 0.6) * 2.5 * W, x = e.u * 2.5 + sw * 0.28, y = e.hoch + Math.cos(t * 1.9 + e.ph) * 0.16 - schnapp * 0.5, z = e.vor + schnapp * 1.0;
        const kw = e.u * 2.0 + sw * 0.05, kx = Math.sin(kw) * 1.9, ky = 2.45 + Math.cos(kw) * 1.5 + (e.i % 2) * 0.55, kz = 0.75 + (e.i % 3) * 0.2;
        P[0].set(e.u * 0.7, 0.9, -0.2); P[1].set(mix(e.u * 1.9, -e.u * 0.5, k), mix(2.2, 1.9, k), mix(-0.9, 0.2, k)); P[2].set(mix(x * 0.95, e.u * 0.5, k), mix(y + 0.5, 2.6, k), mix(z - 1.6, 0.3, k)); P[3].set(mix(x, kx, k), mix(y, ky, k), mix(z - 0.25, kz, k));
        e.hals.forEach((q, i) => { bz(P, a, i / e.hals.length); bz(P, b, (i + 1) / e.hals.length); q.position.copy(a).add(b).multiplyScalar(0.5); b.sub(a); const l = b.length(); q.quaternion.setFromUnitVectors(hoch, b.normalize()); q.scale.set(1, Math.max(0.3, l / 0.44), 1); });
        e.kopf.position.copy(P[3]); e.kopf.rotation.set(mix(0.12 + schnapp * 0.2, 0, k), mix(-e.u * 0.35, -e.u * 0.5 + Math.sin(t * 3 + e.ph) * 0.25, k), mix(sw * 0.1, -e.u * 0.7, k)); e.kiefer.rotation.x = mix(0.25 + schnapp * 0.4, 0.12, k);
      }
    }; g.userData.stell = stell; g.userData.oeffnen = (k) => { g.userData.k = klemm(k); stell(); }; stell(); return g;
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.zt = t; g.userData.stell(); },
});

// ---------------------------------------------------------------- Hund mit drei Köpfen
registriereRequisit({
  name: 'dreikopfhund', aliase: ['three_headed_dog'], groesse: 3.2,
  beschreibung: 'Riesiger dunkler Block-Hund mit drei Köpfen (3.2 m hoch), glühende Augen, Bronze-Halsbänder. „oeffnen“ 0 = böse (knurrt, Augen rot, Schwanz steif), 1 = fröhlich (Zungen raus, Schwanz wedelt, Augen gelb, hüpft). „tempo“ > 0 = läuft auf der Stelle (mit „bewegen“ kombinieren). „hammer“ = trägt einen Hammer im mittleren Maul. Ursprung = Boden, blickt nach +Z.',
  parameter: { offen: Z(0, 1, 0, 'fröhlich'), tempo: Z(0, 4, 0, 'Laufbewegung'), hammer: B(false, 'Hammer im Maul'), farbe: F('#443d5a', 'Fell') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), inn = new THREE.Group(), f = o.farbe, d = '#5a5274', kl = (z, b, h, t, x, y, q, c, e) => { const w = bau.kiste(b, h, t, c, { rund: Math.min(b, h, t) * 0.14, ...e }); w.position.set(x, y, q); z.add(w); return w; }; g.add(inn);
    kl(inn, 1.5, 1.1, 2.3, 0, 1.55, -0.5, f); kl(inn, 1.7, 1.2, 0.9, 0, 1.7, 0.3, f); for (let i = 0; i < 5; i++) kl(inn, 0.24, 0.26, 0.24, 0, 2.2, 0.2 - i * 0.42, d).rotation.y = PI / 4;
    const beine = []; for (const x of [-0.5, 0.5]) for (const z of [0.4, -1.35]) { const b = new THREE.Group(); b.position.set(x, 1.2, z); kl(b, 0.42, 1.1, 0.46, 0, -0.55, 0, f); kl(b, 0.5, 0.24, 0.62, 0, -1.08, 0.08, d); inn.add(b); beine.push([b, x * z > 0 ? 0 : PI]); }
    const schw = new THREE.Group(); schw.position.set(0, 1.95, -1.65); for (let i = 0; i < 4; i++) kl(schw, 0.24 - i * 0.03, 0.24 - i * 0.03, 0.4, 0, 0.12 + i * 0.16, -0.12 - i * 0.24, i > 2 ? '#7a7488' : f); inn.add(schw);
    const ab = bau.material('#ff2a14', { leuchten: 1.2, leucht_farbe: '#ff2a14', eigen: true }), al = bau.material('#ffd23a', { leuchten: 0.6, leucht_farbe: '#ffd23a', eigen: true }), K3 = [];
    for (const s of [-1, 0, 1]) {
      const h = new THREE.Group(); h.position.set(s * 0.82, 2.25 + (s ? 0 : 0.28), 0.6 + (s ? 0 : 0.2)); kl(h, 0.52, 0.8, 0.52, 0, -0.1, -0.12, f).rotation.x = 0.4; const br = kl(h, 0.62, 0.16, 0.62, 0, 0.06, -0.02, '#c4813a', { metall: 0.5, rau: 0.35 }); br.rotation.x = 0.4;
      const k = new THREE.Group(); k.position.set(0, 0.42, 0.1); kl(k, 0.78, 0.7, 0.66, 0, 0.12, 0, f); kl(k, 0.5, 0.28, 0.46, 0, 0.02, 0.5, d); kl(k, 0.2, 0.13, 0.1, 0, 0.13, 0.74, '#100c14'); const ki = new THREE.Group(); ki.position.set(0, -0.12, 0.2); kl(ki, 0.46, 0.12, 0.5, 0, -0.06, 0.24, d); const zu = kl(ki, 0.26, 0.05, 0.5, 0, 0.0, 0.42, '#f0607a'); k.add(ki);
      const za = []; for (const x of [-0.18, 0.18]) za.push(kl(k, 0.08, 0.15, 0.08, x, -0.16, 0.66, '#fff8e6')); const ohr = []; for (const x of [-1, 1]) { const e = new THREE.Group(); e.position.set(x * 0.3, 0.44, -0.08); kl(e, 0.2, 0.38, 0.12, 0, 0.14, 0, d); k.add(e); ohr.push([e, x]); }
      const br2 = [], a1 = [], a2 = []; for (const x of [-1, 1]) { a1.push(kl(k, 0.17, 0.12, 0.04, x * 0.2, 0.22, 0.335, '#ff2a14', { material: ab })); a2.push(kl(k, 0.17, 0.2, 0.04, x * 0.2, 0.22, 0.335, '#ffd23a', { material: al }), kl(k, 0.08, 0.13, 0.03, x * 0.19, 0.21, 0.36, '#120a08')); const q = kl(k, 0.26, 0.07, 0.08, x * 0.2, 0.34, 0.33, '#100c14'); br2.push([q, x]); }
      if (o.hammer && s === 0) { const st = kl(k, 2.0, 0.12, 0.12, 0, -0.1, 0.62, '#7a4a2c'); kl(k, 0.5, 0.62, 0.62, 1.05, -0.1, 0.62, '#8a8794', { metall: 0.4, rau: 0.4 }); st.name = 'stiel'; }
      h.add(k); inn.add(h); K3.push({ h, k, ki, zu, ohr, br2, a1, a2, za, s });
    }
    Object.assign(g.userData, { k: o.offen, offen_standard: o.offen, zt: 0 });
    const stell = () => {
      const k = sanft(g.userData.k), t = g.userData.zt, la = o.tempo; inn.position.y = la ? Math.abs(Math.sin(t * la * 5)) * 0.16 : k * Math.abs(Math.sin(t * 7)) * 0.14; schw.rotation.set(mix(-0.3, 0.1, k), Math.sin(t * 13) * 0.75 * k, 0);
      beine.forEach(([b, p]) => { b.rotation.x = la ? Math.sin(t * la * 5 + p) * 0.65 : 0; });
      for (const e of K3) { const v = t * (3 + k * 2) + e.s * 2.1; e.h.rotation.set(mix(0.12, -0.05, k) + Math.sin(v) * 0.05, e.s * 0.32 + Math.sin(v * 0.6) * 0.1, k * Math.sin(v * 0.8) * 0.22); e.ki.rotation.x = mix(0.16 + Math.max(0, Math.sin(v * 1.6)) * 0.25, 0.42 + Math.sin(t * 12 + e.s) * 0.07, k) * (o.hammer && e.s === 0 ? 0.3 : 1); e.zu.visible = k > 0.5; e.a1.forEach((a) => { a.visible = k < 0.5; }); e.a2.forEach((a) => { a.visible = k >= 0.5; }); e.br2.forEach(([q, x]) => { q.rotation.z = x * mix(0.45, -0.25, k); q.position.y = mix(0.31, 0.4, k); }); e.ohr.forEach(([q, x]) => { q.rotation.z = -x * mix(0.15, 0.7 + Math.sin(t * 9 + x) * 0.2, k); }); }
    }; g.userData.stell = stell; g.userData.oeffnen = (k) => { g.userData.k = klemm(k); stell(); }; stell(); return g;
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.zt = t; g.userData.stell(); },
});

// ---------------------------------------------------------------- Felsgang aus der Unterwelt
registriereRequisit({
  name: 'felsgang', aliase: ['rock_tunnel'], groesse: 26,
  beschreibung: 'Langer Gang aus dunklen Felsblöcken (4.4 m breit, 5 m hoch) entlang der Z-Achse, mit bläulichen Kristallen; „ausgang“ = helles Sonnenloch am hinteren Ende (−Z). Kamera und Figuren stehen im Gang (Boden y=0). Ursprung = Mitte des Bodens.',
  parameter: { laenge: Z(8, 60, 26, 'Länge'), ausgang: B(false, 'Licht am hinteren Ende (−Z)'), kristall: F('#4fd0e0', 'Farbe der Kristalle'), glut: Z(0, 3, 1, 'Leuchten der Kristalle') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), L = [], C = [], n = Math.ceil(o.laenge / 1.5), F0 = ['#3a3648', '#454056', '#322e40', '#4d4860'];
    for (let i = 0; i < n; i++) { const z = (i + 0.5) * 1.5 - o.laenge / 2, c = () => F0[Math.floor(r() * 4) % 4]; L.push(K(5.4, 0.5, 1.6, 0, -0.52 + r() * 0.03, z, i % 2 ? '#4a4458' : '#443e52')); for (const s of [-1, 1]) for (let j = 0; j < 4; j++) { const w = 1 + r() * 0.8; L.push(K(w, 1.5, 1.7, s * (2.55 + w / 2 - (j > 2 ? 0.7 : 0) - r() * 0.35), j * 1.35 - 0.1, z + (r() - 0.5) * 0.4, c(), (r() - 0.5) * 0.2)); } for (const x of [-1.2, 0, 1.2]) L.push(K(1.5, 1.2, 1.7, x, 4.7 + r() * 0.5 + (x ? 0 : 0.3), z, c())); if (i % 2) { const s = i % 4 < 2 ? -1 : 1, y = 0.4 + r() * 2.2; for (let q = 0; q < 3; q++) C.push([0.12 + r() * 0.08, 0.35 + r() * 0.35, s * (2.15 - q * 0.08), y + q * 0.16, z + (q - 1) * 0.2, s * (0.7 + r() * 0.4)]); } }
    g.add(wuerfel(ctx, L, { rau: 0.95 })); const km = bau.material(o.kristall, { leuchten: 0.9 * o.glut, leucht_farbe: o.kristall }); for (const [w, h, x, y, z, q] of C) { const e = bau.kiste(w, h, w, o.kristall, { material: km, rund: 0.02 }); e.position.set(x, y, z); e.rotation.z = q; g.add(e); }
    for (let i = -1; i <= 1; i++) licht(ctx, g, [i % 2 ? 1.4 : -1.4, 2.6, i * 5 + 1], o.kristall, 5 * o.glut, 10);
    if (o.ausgang) { const s = bau.kiste(4.6, 5.2, 0.1, '#fff4d0', { leuchten: 0.9, leucht_farbe: '#ffe9b0' }); s.position.set(0, 2.4, -o.laenge / 2 - 0.2); g.add(s); licht(ctx, g, [0, 2.4, -o.laenge / 2 + 1.5], '#ffe0a0', 14, 14); } return g;
  },
  animiere: (g, t) => { grundzustand(g, t); },
});

// ---------------------------------------------------------------- Thron des Totenkönigs
registriereRequisit({
  name: 'totenthron', aliase: ['throne_of_the_dead'], groesse: 5,
  beschreibung: 'Thron aus schwarzem Stein (4.6 m hoch) mit Goldrand, zwei Säulen mit violetten Flammenschalen und Stufen. Sitzfläche bei y=1.35, z=0.1. Ursprung = Boden.', parameter: { glut: Z(0, 3, 1, 'Flammen') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), S = '#2a2636', G = '#c99a3a', L = [K(5.4, 0.28, 3.4, 0, 0, 0.3, '#3a3448'), K(4.2, 0.28, 2.6, 0, 0.28, 0.1, '#453e54'), K(2.0, 0.82, 1.5, 0, 0.55, 0, S), K(2.2, 3.4, 0.4, 0, 1.2, -0.75, S), K(1.5, 0.5, 0.42, 0, 4.5, -0.75, S), K(0.3, 0.75, 1.5, -1.02, 1.3, 0, S), K(0.3, 0.75, 1.5, 1.02, 1.3, 0, S)], M = [K(2.3, 0.1, 0.5, 0, 4.55, -0.75, G), K(1.6, 0.1, 0.5, 0, 4.98, -0.75, G), K(0.36, 0.1, 1.56, -1.02, 2.05, 0, G), K(0.36, 0.1, 1.56, 1.02, 2.05, 0, G), K(0.5, 0.5, 0.46, 0, 3.7, -0.72, G, 0)];
    for (const s of [-1, 1]) { L.push(K(0.7, 0.3, 0.7, s * 2.3, 0.28, 0.3, S), K(0.48, 2.5, 0.48, s * 2.3, 0.5, 0.3, '#383246'), K(0.86, 0.24, 0.86, s * 2.3, 3.0, 0.3, S)); M.push(K(0.9, 0.08, 0.9, s * 2.3, 3.2, 0.3, G)); } g.add(wuerfel(ctx, L, { rau: 0.55 }), wuerfel(ctx, M, { metall: 0.5, rau: 0.35 })); const fl = [];
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const e = bau.kiste(0.28, 0.5, 0.28, i % 2 ? '#b07aff' : '#e0a0ff', { leuchten: 1.4 * o.glut, leucht_farbe: '#a860ff', rund: 0.05 }); e.position.set(s * 2.3 + (i - 2) * 0.13, 3.5, 0.3 + (i % 2) * 0.12); g.add(e); fl.push([e, i * 1.3 + s]); } for (const s of [-1, 1]) licht(ctx, g, [s * 2.2, 3.8, 1.2], '#a860ff', 9 * o.glut, 9); g.userData.fl = fl; return g;
  },
  animiere: (g, t) => { grundzustand(g, t); for (const [e, p] of g.userData.fl) { e.scale.y = 0.8 + 0.5 * Math.abs(Math.sin(t * 6 + p)); e.position.y = 3.35 + 0.25 * e.scale.y; e.rotation.y = t * 2 + p; } },
});

// ---------------------------------------------------------------- Fackel für die Hand
registriereRequisit({
  name: 'sternfackel', aliase: ['torch'], groesse: 0.7,
  beschreibung: 'Kleine Fackel (0.6 m) mit warmer Block-Flamme für die Hand eines Kindes; „oeffnen“ 0 = brennt, 1 = erloschen (nur Rauchkohle). Ursprung = Griffmitte.', parameter: { offen: Z(0, 1, 0, 'erloschen'), helligkeit: Z(0, 4, 1, 'Licht') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), s = bau.kiste(0.055, 0.46, 0.055, '#6a452a', { rund: 0.015 }); s.position.y = 0.06; g.add(s); const b = bau.kiste(0.11, 0.1, 0.11, '#2a1c18', { rund: 0.02 }); b.position.y = 0.31; g.add(b); const fl = new THREE.Group(); fl.position.y = 0.36; for (const [w, h, f] of [[0.17, 0.22, '#ff8a2a'], [0.11, 0.3, '#ffd23a'], [0.06, 0.18, '#fff6d0']]) { const e = bau.kiste(w, h, w, f, { leuchten: 1.3, leucht_farbe: f, rund: 0.03 }); e.position.y = h / 2; fl.add(e); } g.add(fl);
    const l = licht(ctx, g, [0, 0.55, 0.15], '#ffb04a', 2.2 * o.helligkeit, 5); Object.assign(g.userData, { k: o.offen, offen_standard: o.offen, zt: 0 }); const stell = () => { const k = 1 - klemm(g.userData.k), t = g.userData.zt; fl.visible = k > 0.03; fl.scale.set(Math.max(0.05, k), Math.max(0.05, k * (0.9 + 0.2 * Math.sin(t * 11))), Math.max(0.05, k)); fl.rotation.y = t * 3; l.intensity = 2.2 * o.helligkeit * k * (0.9 + 0.12 * Math.sin(t * 14)); }; g.userData.stell = stell; g.userData.oeffnen = (k) => { g.userData.k = klemm(k); stell(); }; stell(); return g;
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.zt = t; g.userData.stell(); },
});

// ---------------------------------------------------------------- Schatten am Boden oder als Riese
registriereRequisit({
  name: 'titanschatten', aliase: ['titan_shadow'], groesse: 10,
  beschreibung: 'Flacher schwarzer Umriss eines Titanen mit Hörnern (10 m hoch, 5 m breit), blickt nach +Z; „oeffnen“ 0 = Augen zu, 1 = zwei glühende rote Augen offen. „liegen“ = liegt als Schatten auf dem Boden (Füße am Ursprung, Kopf nach −Z). Ursprung = Füße.', parameter: { offen: Z(0, 1, 0, 'Augen offen'), liegen: B(false, 'liegt am Boden'), augen: F('#ff2a14', 'Augen') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), q = new THREE.Group(), m = bau.material('#0a0710', { rau: 1 }), kl = (b, h, x, y, z = 0, rot = 0) => { const e = bau.kiste(b, h, 0.05, '#0a0710', { material: m, rund: 0.02, schatten: false }); e.position.set(x, y, z); e.rotation.z = rot; q.add(e); return e; };
    kl(1.1, 3.4, -0.75, 1.7); kl(1.1, 3.4, 0.75, 1.7); kl(3.0, 3.4, 0, 5.0, 0.006); kl(2.0, 1.9, 0, 7.6, 0.012); for (const s of [-1, 1]) { kl(0.85, 3.6, s * 2.05, 4.9, -0.006, s * 0.22); kl(0.42, 1.3, s * 1.1, 8.8, 0.018, -s * 0.5); kl(0.3, 0.9, s * 1.2, 9.6, 0.02, s * 0.25); } for (let i = 0; i < 5; i++) kl(0.4, 0.8 + (i % 2) * 0.4, (i - 2) * 0.42, 8.7, 0.004, (i - 2) * -0.15);
    const am = bau.material(o.augen, { leuchten: 1.6, leucht_farbe: o.augen, eigen: true }), au = [-1, 1].map((s) => { const e = bau.kiste(0.5, 0.42, 0.05, o.augen, { material: am, rund: 0.03, schatten: false }); e.position.set(s * 0.48, 7.7, 0.06); e.rotation.z = s * 0.28; q.add(e); return e; }); if (o.liegen) { q.rotation.x = -PI / 2; q.position.y = 0.03; } g.add(q);
    Object.assign(g.userData, { k: o.offen, offen_standard: o.offen, zt: 0 }); const stell = () => { const k = sanft(g.userData.k); for (const e of au) { e.visible = k > 0.02; e.scale.y = Math.max(0.03, k); } }; g.userData.oeffnen = (k) => { g.userData.k = klemm(k); stell(); }; stell(); return g;
  },
  animiere: (g, t) => { grundzustand(g, t); },
});

// ---------------------------------------------------------------- Kreis aus Lehmmenschen mit Feuern
registriereRequisit({
  name: 'feuerkreis', aliase: ['circle_of_fires'], groesse: 1,
  beschreibung: 'Viele kleine Lehmmenschen (0.45 m) stehen in zwei Ringen (Radius „radius“) und halten kleine Feuer hoch; „oeffnen“ 0 = weit außen und dunkel, 1 = der Kreis ist geschlossen, alle Feuer brennen hell. Vorn (+Z) ist eine Lücke für die Kamera. Ursprung = Mitte am Boden.',
  parameter: { radius: Z(0.8, 8, 2.2, 'Radius (m)'), anzahl: N(6, 60, 26, 'wie viele'), offen: Z(0, 1, 1, 'Kreis geschlossen'), helligkeit: Z(0, 4, 1, 'Licht') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), T = [], ms = ['#a8683f', '#b87a50', '#96592f'].map((f) => bau.material(f, { rau: 0.95 })), fm = [['#ff8a2a', 0.13, 0.15], ['#ffe08a', 0.07, 0.2]].map(([f, w, h]) => [bau.material(f, { leuchten: 1.3, leucht_farbe: f }), w, h, f]);
    for (let i = 0; i < o.anzahl; i++) {
      const q = new THREE.Group(), m = ms[Math.floor(r() * 3) % 3], kl = (z, b, h, t, x, y, c) => { const e = bau.kiste(b, h, t, '#a8683f', { rund: 0.03, material: m }); e.position.set(x, y, c); z.add(e); return e; };
      kl(q, 0.16, 0.17, 0.12, 0, 0.19, 0); kl(q, 0.06, 0.12, 0.07, -0.045, 0.06, 0); kl(q, 0.06, 0.12, 0.07, 0.045, 0.06, 0); kl(q, 0.2, 0.18, 0.18, 0, 0.37, 0); kl(q, 0.05, 0.15, 0.06, -0.11, 0.2, 0); const arm = kl(q, 0.05, 0.2, 0.06, 0.12, 0.36, 0.02);
      for (const s of [-1, 1]) { const a = bau.kiste(0.028, 0.044, 0.012, '#1d1410', { rund: 0.005 }); a.position.set(s * 0.045, 0.385, 0.092); q.add(a); } const mu = bau.kiste(0.06, 0.02, 0.012, '#1d1410', { rund: 0.004 }); mu.position.set(0, 0.325, 0.092); q.add(mu);
      const fl = new THREE.Group(); fl.position.set(0.12, 0.47, 0.02); for (const [mm, w, h, f] of fm) { const e = bau.kiste(w, h, w, f, { material: mm, rund: 0.02, schatten: false }); e.position.y = h / 2; fl.add(e); } q.add(fl);
      const ring = i % 2, w = PI * 0.24 + ((i + 0.5) / o.anzahl) * PI * 1.52, R = o.radius * (ring ? 1.28 : 1); q.scale.setScalar(0.95 + r() * 0.25); g.add(q); T.push({ q, fl, w, R, ph: r() * 6, warte: r() * 0.35, arm });
    }
    const L = [[-1, 0.2], [1, 0.2], [0, -1]].map(([x, z]) => licht(ctx, g, [x * o.radius, 1.0, z * o.radius], '#ffb04a', 0, o.radius * 4)); Object.assign(g.userData, { k: o.offen, offen_standard: o.offen, zt: 0 });
    const stell = () => { const t = g.userData.zt; for (const e of T) { const k = sanft((g.userData.k - e.warte) / 0.65), R = mix(e.R * 3.2, e.R, k), lauf = k > 0.02 && k < 0.98; e.q.position.set(Math.sin(e.w) * R, Math.abs(Math.sin(t * (lauf ? 14 : 5) + e.ph)) * (lauf ? 0.09 : 0.035), Math.cos(e.w) * R); e.q.rotation.y = e.w + PI; e.q.rotation.z = Math.sin(t * 4 + e.ph) * 0.05; const f = 0.55 + 0.6 * k; e.fl.scale.set(f, f * (0.9 + 0.25 * Math.sin(t * 12 + e.ph)), f); e.fl.rotation.y = t * 3 + e.ph; } for (const l of L) l.intensity = 1.6 * o.helligkeit * sanft(g.userData.k) * (0.92 + 0.08 * Math.sin(t * 13)); };
    g.userData.stell = stell; g.userData.oeffnen = (k) => { g.userData.k = klemm(k); stell(); }; stell(); return g;
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.zt = t; g.userData.stell(); },
});

// ---------------------------------------------------------------- Sonne, aus der jemand abbeißt
registriereRequisit({
  name: 'bisssonne', aliase: ['bitten_sun'], groesse: 5,
  beschreibung: 'Große Block-Sonne (Ø 5 m) aus leuchtenden Würfeln; „oeffnen“ 0 = ganz, 1 = rechts oben fehlt ein großer Biss mit Zahnspuren, das Licht wird schwächer. Ursprung = Mitte.', parameter: { offen: Z(0, 1, 0, 'abgebissen'), helligkeit: Z(0, 4, 1, 'Licht') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), W = [], m = ['#ffd23a', '#ffb52a', '#ffe88a'].map((f) => bau.material(f, { leuchten: 0.28, leucht_farbe: f }));
    for (let x = -5; x <= 5; x++) for (let y = -5; y <= 5; y++) { const d = Math.hypot(x, y); if (d > 5.2) continue; const t = 0.5 + Math.sqrt(Math.max(0, 27 - d * d)) * 0.32, e = bau.kiste(0.5, 0.5, t, '#ffd23a', { material: m[Math.floor(r() * 3) % 3], rund: 0.05, schatten: false }); e.position.set(x * 0.49, y * 0.49, 0); g.add(e); const b = Math.min(Math.hypot(x - 4.6, y - 3.4), Math.hypot(x - 2.6, y - 5), Math.hypot(x - 5.4, y - 1.2)); if (b < 2.3) W.push([e, x, y, r()]); }
    const st = []; for (let i = 0; i < 12; i++) { const w = (i / 12) * PI * 2, e = bau.kiste(0.3, 0.9, 0.3, '#ffc83a', { material: m[1], rund: 0.05, schatten: false }); e.position.set(Math.sin(w) * 3.3, Math.cos(w) * 3.3, 0); e.rotation.z = -w; g.add(e); st.push([e, w]); } const l = licht(ctx, g, [0, 0, 3], '#ffd88a', 7 * o.helligkeit, 26);
    Object.assign(g.userData, { k: o.offen, offen_standard: o.offen, zt: 0 }); const stell = () => { const k = klemm(g.userData.k), t = g.userData.zt; for (const [e, x, y, q] of W) { const z = klemm(k * 1.6 - q * 0.6); e.visible = z < 0.98; e.position.set(x * 0.49 + z * 2.4, y * 0.49 + z * (1.4 - z * 2.5 * q), z * 1.5); e.scale.setScalar(Math.max(0.05, 1 - z)); } st.forEach(([e, w], i) => { e.visible = !(k > 0.5 && i > 0 && i < 4); e.position.set(Math.sin(w) * (3.3 + 0.12 * Math.sin(t * 4 + i)), Math.cos(w) * (3.3 + 0.12 * Math.sin(t * 4 + i)), 0); }); l.intensity = 7 * o.helligkeit * (1 - 0.55 * k); }; g.userData.stell = stell; g.userData.oeffnen = (k) => { g.userData.k = klemm(k); stell(); }; stell(); return g;
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.zt = t; g.userData.stell(); },
});
