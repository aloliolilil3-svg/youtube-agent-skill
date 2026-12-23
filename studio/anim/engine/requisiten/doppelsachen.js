// Requisiten für „Monkey King“ Teil 5 + 6 (093): Knochengerippe, Himmelsspiegel, Riesenschildkröte, Leckerbissen-Berg, leeres Buch. Eigene Entwürfe.
import { registriereRequisit } from '../registry.js';
import { grundzustand } from '../bibliothek/teile.js';
import { K, wuerfel, PI } from '../bibliothek/sagen.js';
const Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung });
const N = (min, max, standard, beschreibung) => ({ typ: 'ganzzahl', min, max, standard, beschreibung });
const B = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung });
const F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });
const klemm = (x) => Math.max(0, Math.min(1, x)), sanft = (k) => { const x = klemm(k); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
const licht = (ctx, g, pos, farbe, staerke, weite) => { const l = new ctx.THREE.PointLight(farbe, staerke, weite, 1.2); l.position.set(...pos); g.add(l); return l; };


// ---------------------------------------------------------------- Knochengerippe mit Verkleidung
registriereRequisit({
  name: 'knochengerippe', aliase: ['white_bone_spirit'], groesse: 1.8, griff: 'beide',
  beschreibung: 'Klotziges Gerippe (1.8 m) mit glühenden Augen, blickt nach +Z; trägt Haare/Tuch der Verkleidung. „oeffnen“ 0 = Kiefer zu, 1 = Kiefer weit auf und Arme greifen nach vorn. Klappert von selbst.',
  parameter: { haar: { typ: 'wahl', werte: ['lang', 'dutt', 'bart', 'keins'], standard: 'lang', beschreibung: 'Rest der Verkleidung' }, haarfarbe: F('#241c22', 'Haarfarbe'), tuch: F('#e58ab0', 'Rockfarbe'), augen: F('#b04aff', 'Augenglut'), offen: Z(0, 1, 0, 'greift zu'), tempo: Z(0, 4, 1, 'wie stark es klappert') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), KN = '#efe8d8', m = bau.material(KN, { rau: 0.8 }), dk = bau.material('#15101c', { rau: 1 }), q = new THREE.Group(); g.add(q);
    const k = (z, b, h, t, x, y, c, mm = m) => { const e = bau.kiste(b, h, t, KN, { rund: Math.min(b, h, t) * 0.2, material: mm }); e.position.set(x, y, c); z.add(e); return e; };
    for (const s of [-1, 1]) { k(q, 0.11, 0.42, 0.11, s * 0.16, 0.62, 0); k(q, 0.1, 0.38, 0.1, s * 0.16, 0.22, 0); k(q, 0.15, 0.09, 0.26, s * 0.16, 0.045, 0.05); }
    k(q, 0.46, 0.14, 0.2, 0, 0.87, 0); for (let i = 0; i < 4; i++) k(q, 0.1, 0.09, 0.1, 0, 0.98 + i * 0.1, -0.03); for (let i = 0; i < 4; i++) k(q, 0.54 - i * 0.05, 0.055, 0.26, 0, 1.3 - i * 0.095, 0); k(q, 0.62, 0.1, 0.16, 0, 1.39, 0);
    const rm = bau.material(o.tuch, { rau: 0.9 }); k(q, 0.56, 0.12, 0.34, 0, 0.8, 0, rm); for (let i = 0; i < 5; i++) k(q, 0.1, 0.22 + (i % 2) * 0.12, 0.04, (i - 2) * 0.115, 0.68 - (i % 2) * 0.05, 0.16, rm);
    const kopf = new THREE.Group(); kopf.position.set(0, 1.44, 0); q.add(kopf); k(kopf, 0.46, 0.36, 0.42, 0, 0.27, 0); k(kopf, 0.34, 0.08, 0.3, 0, 0.08, 0.05); const kiefer = new THREE.Group(); kiefer.position.set(0, 0.06, -0.08); kopf.add(kiefer); k(kiefer, 0.32, 0.08, 0.32, 0, -0.03, 0.14);
    for (let i = 0; i < 5; i++) { k(kopf, 0.045, 0.06, 0.03, (i - 2) * 0.06, 0.06, 0.2); k(kiefer, 0.045, 0.05, 0.03, (i - 2) * 0.06, 0.03, 0.29); }
    const am = bau.material(o.augen, { leuchten: 1.2, leucht_farbe: o.augen }); for (const s of [-1, 1]) { k(kopf, 0.13, 0.13, 0.02, s * 0.11, 0.28, 0.21, dk); k(kopf, 0.055, 0.055, 0.02, s * 0.11, 0.28, 0.225, am); } k(kopf, 0.05, 0.06, 0.02, 0, 0.17, 0.212, dk);
    const h = bau.material(o.haarfarbe, { rau: 0.95 }); if (o.haar !== 'keins') { k(kopf, 0.5, 0.09, 0.46, 0, 0.48, -0.01, h); k(kopf, 0.5, 0.3, 0.08, 0, 0.33, -0.21, h); } if (o.haar === 'lang') for (const s of [-1, 1]) k(kopf, 0.07, 0.62, 0.2, s * 0.26, 0.17, -0.08, h); if (o.haar === 'dutt') k(kopf, 0.22, 0.18, 0.22, 0, 0.6, -0.06, h); if (o.haar === 'bart') k(kiefer, 0.26, 0.3, 0.06, 0, -0.2, 0.28, h);
    const arme = [-1, 1].map((s) => { const a = new THREE.Group(); a.position.set(s * 0.35, 1.37, 0); q.add(a); k(a, 0.09, 0.34, 0.09, 0, -0.18, 0); k(a, 0.08, 0.32, 0.08, 0, -0.52, 0); for (let i = 0; i < 3; i++) k(a, 0.028, 0.15, 0.03, (i - 1) * 0.045, -0.75, 0); return [a, s]; });
    const l = licht(ctx, g, [0, 1.75, 0.6], o.augen, 1.4, 3); Object.assign(g.userData, { k: o.offen, offen_standard: o.offen, zt: 0 });
    const stell = () => { const t = g.userData.zt * o.tempo, z = sanft(g.userData.k); kopf.rotation.set(-0.12 * z + 0.03 * Math.sin(t * 9), 0.06 * Math.sin(t * 5), 0.07 * Math.sin(t * 6.3)); kiefer.rotation.x = 0.55 * z + 0.12 * Math.abs(Math.sin(t * 11)); for (const [a, s] of arme) a.rotation.set(-1.45 * z + 0.05 * Math.sin(t * 7 + s), 0, s * (0.14 - 0.3 * z) + 0.03 * Math.sin(t * 8 + s)); q.position.z = 0.12 * z; q.rotation.z = 0.02 * Math.sin(t * 7); l.intensity = 1.2 + 1.2 * z; };
    g.userData.stell = stell; g.userData.oeffnen = (x) => { g.userData.k = klemm(x); stell(); }; stell(); return g;
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.zt = t; g.userData.stell(); },
});

// ---------------------------------------------------------------- Himmelsspiegel mit zwei gleichen Affen
registriereRequisit({
  name: 'himmelsspiegel', aliase: ['heaven_mirror_two'], groesse: 3,
  beschreibung: 'Runder goldener Zauberspiegel auf einem Sockel (3 m hoch, blickt nach +Z). „oeffnen“ 0 = Nebel, 1 = zwei haargenau gleiche Affengesichter mit Reif erscheinen und gucken sich an.', parameter: { offen: Z(0, 1, 0, 'Bild klar'), fell: F('#b8732f', 'Fell'), helligkeit: Z(0, 4, 1, 'Licht') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), L = [], gold = '#f2b632'; for (const [b, h, y] of [[1.5, 0.16, 0.08], [1.1, 0.14, 0.23], [0.4, 0.34, 0.45]]) L.push(K(b, h, 0.7, 0, y, 0, '#d8942a'));
    for (let i = 0; i < 28; i++) { const w = (i / 28) * PI * 2; L.push(K(0.34, 0.2, 0.26, Math.sin(w) * 1.2, 1.8 + Math.cos(w) * 1.2, 0, i % 7 === 0 ? '#e8483a' : i % 2 ? gold : '#ffd768', -w)); } g.add(wuerfel(ctx, L, { metall: 0.35, rau: 0.4 }));
    const glas = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.06, 40), bau.material('#2c3f7a', { leuchten: 0.25, leucht_farbe: '#4a6ad0', eigen: true })); glas.rotation.x = PI / 2; glas.position.set(0, 1.8, 0); g.add(glas);
    const kl = (z, b, h, t, f, x, y, c, leu = 0) => { const e = bau.kiste(b, h, t, f, { rund: 0.02, schatten: false, ...(leu ? { leuchten: leu } : {}) }); e.position.set(x, y, c); z.add(e); return e; };
    const ges = [-1, 1].map((s) => { const a = new THREE.Group(); a.position.set(s * 0.48, 1.76, 0.06); g.add(a); kl(a, 0.62, 0.62, 0.06, o.fell, 0, 0, 0); kl(a, 0.46, 0.4, 0.04, '#f2d0a0', 0, -0.05, 0.04); for (const q of [-1, 1]) { kl(a, 0.12, 0.2, 0.05, '#f2d0a0', q * 0.36, 0, 0); kl(a, 0.09, 0.12, 0.03, '#ffffff', q * 0.11, 0.03, 0.07); } const p = [-1, 1].map((q) => kl(a, 0.045, 0.07, 0.02, '#2a1a08', q * 0.11, 0.03, 0.09)); kl(a, 0.16, 0.035, 0.02, '#5a2a18', 0, -0.15, 0.07); kl(a, 0.66, 0.08, 0.08, '#ffd23a', 0, 0.2, 0.03, 0.3); return [a, p, s]; });
    const nebel = []; for (let i = 0; i < 26; i++) { const w = r() * 6.3, R = Math.sqrt(r()) * 0.86, e = kl(g, 0.34, 0.22, 0.05, i % 2 ? '#a9bdf0' : '#7f98e0', Math.sin(w) * R, 1.8 + Math.cos(w) * R, 0.17 + r() * 0.05); nebel.push([e, w, R, r() * 6]); }
    const l = licht(ctx, g, [0, 1.9, 1.4], '#9fc0ff', 3 * o.helligkeit, 7); Object.assign(g.userData, { k: o.offen, offen_standard: o.offen, zt: 0 });
    const stell = () => { const z = sanft(g.userData.k), t = g.userData.zt; for (const [e, w, R, ph] of nebel) { const q = R + z * 0.9; e.visible = q < 1.0 || z < 0.05; e.position.x = Math.sin(w + t * 0.6 + ph * 0.1) * Math.min(q, 0.95); e.position.y = 1.8 + Math.cos(w + t * 0.6 + ph * 0.1) * Math.min(q, 0.95); e.scale.setScalar(Math.max(0.05, 1 - z)); } for (const [a, p, s] of ges) { a.scale.setScalar(Math.max(0.02, z)); a.rotation.z = 0.05 * Math.sin(t * 4); const blick = Math.sin(t * 2.4) > -0.2 ? -s * 0.022 : 0; p.forEach((e, i) => { e.position.x = (i ? 1 : -1) * 0.11 + blick; }); } l.intensity = (2 + 2.5 * z) * o.helligkeit; };
    g.userData.stell = stell; g.userData.oeffnen = (x) => { g.userData.k = klemm(x); stell(); }; stell(); return g;
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.zt = t; g.userData.stell(); },
});

// ---------------------------------------------------------------- Riesenschildkröte (Fähre)
registriereRequisit({
  name: 'riesenschildkroete', aliase: ['giant_turtle', 'turtle_taxi'], groesse: 5,
  beschreibung: 'Riesige uralte Schildkröte (Panzer 4.4 m lang, Oberseite begehbar auf 1.2 m Höhe), schwimmt mit Blick nach +Z. „oeffnen“ 0 = freundlich, 1 = beleidigt: Lider halb zu, Mund nach unten, schaut nach hinten. „taxi“ = gelbes Schild auf dem Panzer. Ursprung = Wasserlinie Mitte.', parameter: { offen: Z(0, 1, 0, 'beleidigt'), taxi: B(true, 'Taxi-Schild'), farbe: F('#5f9a4a', 'Haut'), panzer: F('#6a4a2c', 'Panzer') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), q = new THREE.Group(), L = []; g.add(q);
    for (const [b, h, t, y] of [[3.4, 0.5, 4.4, 0.25], [2.9, 0.4, 3.8, 0.7], [2.2, 0.3, 3.0, 1.05]]) L.push(K(b, h, t, 0, y, 0, o.panzer)); for (let x = -1; x <= 1; x++) for (let z = -2; z <= 2; z++) L.push(K(0.62, 0.1, 0.56, x * 0.7, 1.17, z * 0.6, (x + z) % 2 ? '#8a6238' : '#7a5430')); for (let i = 0; i < 14; i++) L.push(K(0.3, 0.12, 0.3, (r() - 0.5) * 3, 0.93, (r() < 0.5 ? -1 : 1) * (1.6 + r() * 0.3), '#4f8a3a')); q.add(wuerfel(ctx, L, { rau: 0.9 }));
    const m = bau.material(o.farbe, { rau: 0.85 }), kl = (z, b, h, t, f, x, y, c, mm) => { const e = bau.kiste(b, h, t, f, { rund: 0.05, ...(mm ? { material: mm } : {}) }); e.position.set(x, y, c); z.add(e); return e; };
    const fl = [[-1, 1.5], [1, 1.5], [-1, -1.6], [1, -1.6]].map(([s, z], i) => { const a = new THREE.Group(); a.position.set(s * 1.6, 0.15, z); q.add(a); kl(a, 1.2, 0.2, 0.7, o.farbe, s * 0.6, 0, 0, m); return [a, s, i]; });
    const kopf = new THREE.Group(); kopf.position.set(0, 0.55, 2.2); q.add(kopf); kl(kopf, 0.7, 0.6, 1.0, o.farbe, 0, 0.1, 0.3, m); const k = new THREE.Group(); k.position.set(0, 0.45, 0.9); kopf.add(k); kl(k, 1.2, 1.0, 1.1, o.farbe, 0, 0.2, 0.2, m);
    const au = [-1, 1].map((s) => { kl(k, 0.32, 0.36, 0.05, '#fffdf4', s * 0.32, 0.36, 0.77); const p = kl(k, 0.15, 0.2, 0.04, '#1d2a16', s * 0.32, 0.34, 0.81), li = kl(k, 0.38, 0.3, 0.1, '#4f8440', s * 0.32, 0.6, 0.77), br = kl(k, 0.44, 0.09, 0.12, '#e9efe0', s * 0.32, 0.72, 0.8); return [p, li, br, s]; }); const mu = kl(k, 0.5, 0.06, 0.04, '#2c4a22', 0, -0.06, 0.77), ec = [-1, 1].map((s) => [kl(k, 0.08, 0.14, 0.04, '#2c4a22', s * 0.27, 0, 0.77), s]); for (const s of [-1, 1]) kl(k, 0.1, 0.5, 0.1, '#e9efe0', s * 0.3, -0.42, 0.68);
    if (o.taxi) { const s = new THREE.Group(); s.position.set(0, 1.2, -1.55); q.add(s); kl(s, 0.08, 0.5, 0.08, '#5a4a3a', 0, 0.25, 0); kl(s, 1.1, 0.36, 0.14, '#ffd23a', 0, 0.66, 0); for (let i = 0; i < 10; i++) kl(s, 0.1, 0.09, 0.15, i % 2 ? '#1d1a16' : '#fff6d8', -0.45 + i * 0.1, 0.52, 0.005); }
    Object.assign(g.userData, { k: o.offen, offen_standard: o.offen, zt: 0 }); const stell = () => { const t = g.userData.zt, z = sanft(g.userData.k); q.position.y = 0.07 * Math.sin(t * 1.8); q.rotation.z = 0.02 * Math.sin(t * 1.3); for (const [a, s, i] of fl) a.rotation.set(0, s * 0.45 * Math.sin(t * 2.6 + i) * (1 - z), s * 0.12 * Math.sin(t * 2.6 + i)); k.rotation.set(0.04 * Math.sin(t * 1.6) - 0.06 * z, 0.1 * Math.sin(t * 0.9) * (1 - z) + 0.25 * z, 0); for (const [p, li, br, s] of au) { li.position.y = 0.66 - 0.17 * z; br.rotation.z = s * 0.3 * z; br.position.y = 0.76 - 0.14 * z; p.position.x = s * 0.32 + 0.06 * z; } mu.position.y = -0.06 + 0.04 * z; for (const [e, s] of ec) e.position.set(s * 0.27, 0.02 - 0.14 * z, 0.77); }; g.userData.stell = stell; g.userData.oeffnen = (x) => { g.userData.k = klemm(x); stell(); }; stell(); return g;
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.zt = t; g.userData.stell(); },
});

// ---------------------------------------------------------------- Buch mit leeren Seiten
registriereRequisit({
  name: 'leerbuch', aliase: ['empty_book'], groesse: 1.2, griff: 'beide',
  beschreibung: 'Goldenes heiliges Buch (1.2 m breit), zum Betrachter geneigt; „oeffnen“ blättert durch: 0 = zu und glänzend, 1 = offen, alle Seiten schneeweiß und leer, eine kleine Motte fliegt heraus.', parameter: { offen: Z(0, 1, 0, 'offen'), farbe: F('#c8352c', 'Einband') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), q = new THREE.Group(); q.rotation.x = 0.95; g.add(q); const kl = (z, b, h, t, f, x, y, c, x2 = {}) => { const e = bau.kiste(b, h, t, f, { rund: 0.015, ...x2 }); e.position.set(x, y, c); z.add(e); return e; };
    const s = [-1, 1].map((a) => { const h = new THREE.Group(); q.add(h); kl(h, 0.6, 0.04, 0.8, o.farbe, a * 0.3, 0, 0); kl(h, 0.55, 0.08, 0.74, '#fffdf6', a * 0.29, 0.06, 0); for (const z of [-0.37, 0.37]) kl(h, 0.1, 0.05, 0.08, '#ffc93c', a * 0.55, 0.002, z, { leuchten: 0.2 }); return [h, a]; }), bl = [0, 1, 2, 3].map(() => { const h = new THREE.Group(); q.add(h); kl(h, 0.54, 0.008, 0.72, '#ffffff', 0.28, 0.1, 0); return h; });
    const mo = new THREE.Group(); g.add(mo); const f = [-1, 1].map((a) => { const w = new THREE.Group(); mo.add(w); kl(w, 0.09, 0.012, 0.08, '#c9b28a', a * 0.05, 0, 0); return [w, a]; }); Object.assign(g.userData, { k: o.offen, offen_standard: o.offen, zt: 0 });
    const stell = () => { const k = klemm(g.userData.k), t = g.userData.zt, a = sanft(k / 0.5); s[0][0].rotation.z = -PI * 0.98 * (1 - a); bl.forEach((h, i) => { const u = sanft((k - 0.35 - i * 0.13) / 0.25); h.visible = k > 0.3; h.rotation.z = u * PI * 0.97; }); mo.visible = k > 0.6; mo.position.set(0.25 * Math.sin(t * 3), 0.25 + (k - 0.6) * 1.1 + 0.05 * Math.sin(t * 7), 0.2 * Math.cos(t * 2.3)); for (const [w, b] of f) w.rotation.z = b * 0.9 * Math.sin(t * 26); }; g.userData.stell = stell; g.userData.oeffnen = (x) => { g.userData.k = klemm(x); stell(); }; stell(); return g;
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.zt = t; g.userData.stell(); },
});
