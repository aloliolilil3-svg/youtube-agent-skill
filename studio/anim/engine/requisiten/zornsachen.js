// Requisiten der Serie „God of Wrath“ Teil 2 + 3 (094): Ameisen, Lotusblüte, Spiegel der drei Gesichter, Zornschatten, Kerze, Goldfesseln. Eigene Entwürfe.
import { registriereRequisit } from '../registry.js';
import { grundzustand } from '../bibliothek/teile.js';
import { K, wuerfel, PI } from '../bibliothek/sagen.js';
const Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung });
const B = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung });
const klemm = (x) => Math.max(0, Math.min(1, x)), sanft = (k) => { const x = klemm(k); return x * x * (3 - 2 * x); };
const licht = (ctx, g, pos, farbe, staerke, weite) => { const l = new ctx.THREE.PointLight(farbe, staerke, weite, 1.2); l.position.set(...pos); g.add(l); return l; };

// ---------------------------------------------------------------- Ameisen, die ihre Babys tragen
registriereRequisit({
  name: 'ameisenzug', aliase: ['ants', 'ant_parade'], groesse: 1,
  beschreibung: 'Winzige Block-Ameisen (0.16 m lang) laufen in einer Reihe von links nach rechts über den Weg und tragen weiße Babys über dem Kopf. „jubel“ = sie bleiben stehen und hüpfen. Ursprung = Boden, Mitte der Reihe.',
  parameter: { anzahl: { typ: 'ganzzahl', min: 1, max: 60, standard: 14, beschreibung: 'wie viele' }, laenge: Z(0.4, 14, 3, 'Länge der Reihe (m)'), tempo: Z(0, 2, 0.25, 'Laufgeschwindigkeit (m/s)'), jubel: B(false, 'stehen bleiben und hüpfen'), masse: Z(0.3, 6, 1, 'Größe jeder Ameise') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), T = [], c = '#9a3f22', d = '#c05a30', w = '#f6efdf';
    for (let i = 0; i < o.anzahl; i++) {
      const q = new THREE.Group(), kl = (b, h, t, x, y, z, f) => { const e = bau.kiste(b, h, t, f, { rund: Math.min(b, h, t) * 0.3 }); e.position.set(x, y, z); q.add(e); return e; };
      kl(0.07, 0.06, 0.06, -0.06, 0.055, 0, c); kl(0.045, 0.045, 0.045, 0, 0.055, 0, d); kl(0.065, 0.065, 0.07, 0.055, 0.07, 0, c);
      for (const s of [-1, 1]) { kl(0.018, 0.026, 0.02, 0.09, 0.082, s * 0.02, '#ffffff'); kl(0.01, 0.016, 0.016, 0.099, 0.082, s * 0.02, '#120a08'); kl(0.012, 0.05, 0.012, 0.075, 0.12, s * 0.022, d); }
      const beine = []; for (const x of [-0.035, 0, 0.035]) for (const s of [-1, 1]) beine.push([kl(0.012, 0.05, 0.012, x, 0.024, s * 0.034, d), x, s]);
      const baby = new THREE.Group(), bk = bau.kiste(0.08, 0.05, 0.055, w, { rund: 0.02 }); baby.add(bk); for (const s of [-1, 1]) { const a = bau.kiste(0.006, 0.012, 0.008, '#2a1a14', { rund: 0.002 }); a.position.set(0.041, 0.005, s * 0.012); baby.add(a); } baby.position.set(0.01, 0.145, 0); q.add(baby);
      q.scale.setScalar(o.masse); g.add(q); T.push({ q, beine, baby, i });
    }
    g.userData.T = T; g.userData.o = o; return g;
  },
  animiere(g, t) {
    grundzustand(g, t); const { T, o } = g.userData, L = o.laenge; for (const e of T) {
      const lauf = o.jubel ? 0 : t * o.tempo, x = ((((e.i + 0.5) / T.length) * L + lauf) % L) - L / 2; e.q.position.set(x, o.jubel ? Math.abs(Math.sin(t * 8 + e.i * 1.7)) * 0.07 * o.masse : 0, Math.sin(e.i * 2.4) * 0.05 * o.masse); e.q.rotation.y = o.jubel ? -PI / 2 + Math.sin(e.i * 3) * 0.4 : 0;
      for (const [b, bx, s] of e.beine) b.position.x = bx + Math.sin(t * 22 + bx * 90 + s * 1.5 + e.i) * 0.012; e.baby.rotation.z = Math.sin(t * 6 + e.i) * 0.12;
    }
  },
});

// ---------------------------------------------------------------- große Lotusblüte zum Verstecken
registriereRequisit({
  name: 'lotusbluete', aliase: ['lotus_flower', 'giant_lotus'], groesse: 1.6,
  beschreibung: 'Große rosa Lotusblüte auf einem Seerosenblatt (Ø etwa 1.6 m). „offen“ 0 = Knospe, 1 = weit offen (mit „oeffnen“ animiert); in der Mitte ist Platz für eine kleine Figur (Boden der Mitte y = 0.22). Ursprung = Boden.',
  parameter: { offen: Z(0, 1, 1, 'wie weit offen'), blatt: B(true, 'grünes Seerosenblatt darunter') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), T = []; if (o.blatt) { const b = bau.zylinder(1.05, 1.05, 0.05, '#2f8f5a', { segmente: 12, rau: 0.8 }); b.position.y = 0.03; g.add(b); }
    const m = bau.zylinder(0.3, 0.24, 0.16, '#f2c53c', { segmente: 10, rau: 0.7 }); m.position.y = 0.14; g.add(m);
    [[8, 0.74, 0.4, '#f07fb4', 0.24, 1.25], [7, 0.66, 0.34, '#f79ac6', 0.2, 0.92], [6, 0.52, 0.28, '#ffc1dd', 0.16, 0.6]].forEach(([n, h, b, f, r, weit], ring) => {
      for (let i = 0; i < n; i++) { const a = new THREE.Group(), k = new THREE.Group(); a.rotation.y = ((i + ring * 0.5) / n) * PI * 2; k.position.set(0, 0.1, r); const p = bau.kiste(b, h, 0.05, f, { rund: 0.025, rau: 0.6 }); p.position.y = h / 2; const s = bau.kiste(b * 0.55, h * 0.2, 0.052, '#fff0f8', { rund: 0.025, rau: 0.6 }); s.position.y = h * 1.04; k.add(p, s); a.add(k); g.add(a); T.push([k, weit, i + ring]); }
    });
    g.userData.offen_standard = o.offen; g.userData.oeffnen = (k) => { g.userData.k = klemm(k); }; g.userData.k = o.offen; g.userData.T = T; return g;
  },
  animiere(g, t) { grundzustand(g, t); const stell = () => { for (const [k, w, i] of g.userData.T) k.rotation.x = -0.12 + g.userData.k * w + Math.sin(g.userData.zt * 1.3 + i) * 0.02; }; g.userData.zt = t; if (!g.userData.fest) { g.userData.fest = true; const alt = g.userData.oeffnen; g.userData.oeffnen = (k) => { alt(k); stell(); }; } stell(); },
});

// ---------------------------------------------------------------- Spiegel der drei Gesichter
registriereRequisit({
  name: 'dreispiegel', aliase: ['truth_mirror'], groesse: 1.4,
  beschreibung: 'Goldener Handspiegel aus drei Feldern: links ein blaues trauriges, in der Mitte ein rotes wütendes, rechts ein violettes ängstliches Gesicht. „zeigt“ = welche Felder leuchten (0 = keins, 1 = wütend, 2 = + traurig, 3 = alle), „licht“ = Leuchten. Ursprung = Unterkante des Griffs; Vorderseite +Z.',
  parameter: { zeigt: { typ: 'ganzzahl', min: 0, max: 3, standard: 3, beschreibung: '0–3 Felder leuchten' }, licht: Z(0, 2, 0.5, 'Leuchten') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), gold = '#f0b83c', kl = (b, h, t, x, y, z, f, x2 = {}) => { const e = bau.kiste(b, h, t, f, { rund: 0.02, ...x2 }); e.position.set(x, y, z); g.add(e); return e; };
    kl(0.1, 0.4, 0.08, 0, 0.2, 0, '#8a4a1e'); kl(1.36, 0.1, 0.09, 0, 0.42, 0, gold, { metall: 0.5, rau: 0.35 }); kl(1.36, 0.1, 0.09, 0, 1.12, 0, gold, { metall: 0.5, rau: 0.35 }); kl(0.3, 0.2, 0.1, 0, 1.22, 0, gold, { metall: 0.5, rau: 0.35 }); for (const x of [-0.64, -0.215, 0.215, 0.64]) kl(0.07, 0.7, 0.09, x, 0.77, 0, gold, { metall: 0.5, rau: 0.35 });
    const D = '#1a0d14', W = '#ffffff'; [[0, '#e0382a', 1], [-0.43, '#4a78d8', 2], [0.43, '#8a58c8', 3]].forEach(([x, f, nr]) => {
      const an = o.zeigt >= nr, ff = an ? f : '#28303e'; kl(0.38, 0.62, 0.05, x, 0.77, 0, ff, an ? { leuchten: 0.35 * o.licht, leucht_farbe: f } : { rau: 0.2, metall: 0.4 }); if (!an) return;
      for (const s of [-1, 1]) { kl(0.085, nr === 3 ? 0.12 : 0.075, 0.02, x + s * 0.085, 0.82, 0.03, W); kl(0.035, 0.045, 0.02, x + s * 0.085, 0.82, 0.042, D); const br = kl(0.12, 0.026, 0.02, x + s * 0.085, 0.915, 0.035, D); br.rotation.z = s * (nr === 1 ? 0.45 : -0.45); }
      if (nr === 1) { kl(0.2, 0.09, 0.02, x, 0.62, 0.03, D); kl(0.17, 0.03, 0.02, x, 0.64, 0.04, W); } else if (nr === 2) { kl(0.13, 0.028, 0.02, x, 0.6, 0.03, D); for (const s of [-1, 1]) { kl(0.03, 0.05, 0.02, x + s * 0.075, 0.585, 0.03, D); } kl(0.045, 0.09, 0.02, x + 0.1, 0.71, 0.045, '#9fe0ff'); } else { for (let i = 0; i < 4; i++) kl(0.045, 0.028, 0.02, x - 0.068 + i * 0.045, 0.61 + (i % 2) * 0.026, 0.03, D); }
    });
    if (o.licht > 0) licht(ctx, g, [0, 0.8, 0.7], '#ffe0b0', o.licht * 1.6, 4); return g;
  },
  animiere: (g, t) => { grundzustand(g, t); },
});

// ---------------------------------------------------------------- Zornschatten: das Ding aus dem Dunkeln
registriereRequisit({
  name: 'zornschatten', aliase: ['wrath_shadow', 'faceless'], groesse: 4,
  beschreibung: 'Das Ding aus der Dunkelheit: schwarzer Schattenriese aus Klötzen (4 m) mit sechs langen Armen, OHNE Augen, aber mit drei glühenden Mündern übereinander, die auf- und zugehen. „oeffnen“ = es richtet sich vom Boden auf (0 = flacher Schatten, 1 = ganz groß). „laut“ = wie weit die Münder aufgehen, „nur_muender“ = man sieht nur die Münder im Dunkeln. Ursprung = Boden.',
  parameter: { offen: Z(0, 1, 1, 'aufgerichtet'), laut: Z(0, 1, 0.5, 'Münder'), nur_muender: B(false, 'Körper unsichtbar'), farbe: { typ: 'farbe', standard: '#f01c0c', beschreibung: 'Glut in den Mündern' }, grinsen: B(false, 'Münder bleiben als breites Grinsen offen') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), rumpf = new THREE.Group(), T = { arme: [], muender: [], flocken: [] }, S = '#0c0a12', S2 = '#171320', kl = (z, b, h, t, x, y, q, f, x2 = {}) => { const e = bau.kiste(b, h, t, f, { rund: 0.06, rau: 1, ...x2 }); e.position.set(x, y, q); z.add(e); return e; };
    if (!o.nur_muender) {
      kl(rumpf, 1.5, 0.9, 1.0, 0, 0.45, 0, S); kl(rumpf, 1.9, 1.0, 1.1, 0.05, 1.3, 0, S2); kl(rumpf, 2.3, 0.9, 1.1, -0.04, 2.15, 0, S); kl(rumpf, 1.45, 1.55, 1.2, 0, 3.3, 0, S2);
      for (let i = 0; i < 16; i++) { const b = 0.16 + r() * 0.3; T.flocken.push([kl(rumpf, b, b * (1 + r()), b, (r() - 0.5) * 2.2, 3.4 + (r() - 0.5) * 1.8, -0.4 - r() * 0.4, S), r() * 6]); }
      for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const a = new THREE.Group(), u = new THREE.Group(); a.position.set(s * 1.1, 2.4 - i * 0.55, 0); kl(a, 0.36, 1.25, 0.36, 0, -0.62, 0, S2); u.position.y = -1.2; kl(u, 0.3, 1.2, 0.3, 0, -0.55, 0, S); for (let f = -1; f < 2; f++) kl(u, 0.09, 0.4, 0.09, f * 0.12, -1.3, 0.03, S2); a.add(u); rumpf.add(a); T.arme.push([a, u, s, i]); }
    }
    [[3.78, 0.62], [3.32, 0.86], [2.82, 1.02]].forEach(([y, b], i) => {
      const m = new THREE.Group(); m.position.set(0, y, 0.62); const gl = kl(m, b, 0.3, 0.06, 0, 0, 0, o.farbe, { leuchten: 0.85, leucht_farbe: o.farbe, eigen: true }), n = 5 + i * 2, zo = [], zu = []; for (let k = 0; k < n; k++) { const x = ((k + 0.5) / n - 0.5) * b, w = (b / n) * 0.62; zo.push(kl(m, w, 0.13, 0.05, x, 0.12, 0.04, '#0c0a12')); zu.push(kl(m, w, 0.13, 0.05, x + (k % 2 ? 0.01 : -0.01), -0.12, 0.04, '#0c0a12')); } rumpf.add(m); T.muender.push([m, gl, zo, zu, i]);
    });
    T.l = licht(ctx, rumpf, [0, 3.3, 1.7], o.farbe, 5, 8); g.add(rumpf); g.userData.T = T; g.userData.rumpf = rumpf; g.userData.o = o; g.userData.offen_standard = o.offen; g.userData.k = o.offen; g.userData.oeffnen = (k) => { g.userData.k = klemm(k); }; return g;
  },
  animiere(g, t) {
    grundzustand(g, t); const { T, o, rumpf } = g.userData; const stell = () => { const k = sanft(g.userData.k), z = g.userData.zt; rumpf.scale.set(1.25 - 0.25 * k, Math.max(0.012, k), 1.6 - 0.6 * k); T.l.intensity = (4 + Math.sin(z * 9) * 1) * k; };
    g.userData.zt = t; if (!g.userData.fest) { g.userData.fest = true; const alt = g.userData.oeffnen; g.userData.oeffnen = (k) => { alt(k); stell(); }; } stell();
    rumpf.rotation.z = Math.sin(t * 1.1) * 0.03; for (const [e, p] of T.flocken) e.rotation.set(Math.sin(t * 1.7 + p) * 0.3, t * 0.4 + p, 0);
    for (const [a, u, s, i] of T.arme) { a.rotation.set(-0.25 - 0.3 * Math.sin(t * 1.3 + i * 1.2 + s), 0, s * (0.35 + i * 0.28 + 0.14 * Math.sin(t * 1.6 + i + s * 2))); u.rotation.x = -0.5 - 0.35 * Math.sin(t * 1.9 + i * 0.8); }
    for (const [, gl, zo, zu, i] of T.muender) { const w = o.grinsen ? 0.42 : klemm(0.12 + o.laut * (0.45 + 0.55 * Math.sin(t * 7.5 + i * 2.1))); gl.scale.y = 0.35 + w * 1.15; zo.forEach((e, k) => { e.position.y = 0.05 + w * 0.17 + (o.grinsen ? Math.abs(k / (zo.length - 1) - 0.5) * 0.12 : 0); }); zu.forEach((e, k) => { e.position.y = -0.05 - w * 0.17 + (o.grinsen ? Math.abs(k / (zu.length - 1) - 0.5) * 0.12 : 0); }); }
  },
});

// ---------------------------------------------------------------- Kerze für die Hand
registriereRequisit({
  name: 'handkerze', aliase: ['hand_candle'], groesse: 0.4,
  beschreibung: 'Kerze auf kleinem Goldteller mit flackernder Flamme und warmem Licht (für die Hand). Ursprung = Unterkante.',
  parameter: { licht: Z(0, 6, 2.2, 'Stärke des Lichts'), flamme: Z(0, 3, 1, 'Größe der Flamme') },
  baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(); g.add(wuerfel(ctx, [K(0.26, 0.03, 0.26, 0, 0, 0, '#f0b83c')], { metall: 0.5, rau: 0.4 }), wuerfel(ctx, [K(0.1, 0.24, 0.1, 0, 0.03, 0, '#fff3dc'), K(0.05, 0.06, 0.05, 0.05, 0.18, 0.02, '#ffe8bf')], { rund: 0.015 })); const f = new THREE.Group(); f.position.y = 0.29; if (o.flamme > 0) { const a = bau.kiste(0.08, 0.14, 0.08, '#ff9a2a', { rund: 0.03, leuchten: 1.2, leucht_farbe: '#ff8a1a' }), b = bau.kiste(0.045, 0.08, 0.09, '#fff0b0', { rund: 0.02, leuchten: 1.5, leucht_farbe: '#ffe08a' }); a.position.y = 0.06; b.position.y = 0.045; f.add(a, b); f.scale.setScalar(o.flamme); } g.add(f); g.userData.f = f; g.userData.o = o; g.userData.l = licht(ctx, g, [0, 0.45, 0.15], '#ffb45a', o.licht, 7); return g; },
  animiere(g, t) { grundzustand(g, t); const { f, l, o } = g.userData; f.scale.set(o.flamme, o.flamme * (1 + 0.16 * Math.sin(t * 17) + 0.08 * Math.sin(t * 31)), o.flamme); f.rotation.z = Math.sin(t * 6.3) * 0.12; l.intensity = o.licht * (1 + 0.12 * Math.sin(t * 13) + 0.07 * Math.sin(t * 29)); },
});

// ---------------------------------------------------------------- Grinsen im Schatten am Boden
registriereRequisit({
  name: 'schattengrinsen', aliase: ['shadow_grin'], groesse: 1.4,
  beschreibung: 'Schwarzer, zackiger Schatten flach auf dem Boden, in dem ein breiter roter Mund mit Zähnen aufgeht („oeffnen“ 0 = nur Schatten, 1 = Grinsen). Ursprung = Boden, Mund zeigt zur Kamera (+Z).',
  parameter: { offen: Z(0, 1, 0, 'Grinsen offen') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), m = new THREE.Group(), S = '#08060c'; for (let i = 0; i < 15; i++) { const b = 0.35 + r() * 0.5, e = bau.kiste(b, 0.012, b * 0.7, S, { rau: 1, schatten: false }); e.position.set((r() - 0.5) * 1.1, 0.004 + i * 0.0006, (r() - 0.5) * 0.8); g.add(e); }
    const n = 11; for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, y = u * u * 0.7, a = bau.kiste(0.125, 0.014, 0.17 - Math.abs(u) * 0.2, '#f02010', { leuchten: 0.8, leucht_farbe: '#ff2010', eigen: true }), z = bau.kiste(0.055, 0.018, 0.07, S, { rau: 1 }); a.position.set(u * 1.2, 0.022, 0.16 - y); z.position.set(u * 1.2, 0.026, 0.16 - y + (i % 2 ? 0.05 : -0.05)); m.add(a, z); }
    g.add(m); const l = licht(ctx, g, [0, 0.4, 0.3], '#ff3018', 0, 3.5); g.userData.offen_standard = o.offen; g.userData.k = o.offen; const stell = () => { const k = sanft(g.userData.k); m.visible = k > 0.01; m.scale.set(0.3 + 0.7 * k, 1, Math.max(0.02, k)); l.intensity = 2.4 * k; }; g.userData.oeffnen = (k) => { g.userData.k = klemm(k); stell(); }; g.userData.stell = stell; stell(); return g;
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.stell(); },
});

// ---------------------------------------------------------------- Goldgefängnis: Plattform mit Säulenring
registriereRequisit({
  name: 'goldgefaengnis', aliase: ['golden_prison'], groesse: 9,
  beschreibung: 'Runde Steinplattform (Ø 9 m) mit goldenem Muster und einem Ring aus hohen goldenen Gitterstäben hinten und an den Seiten; vorn offen für die Kamera. „tuer“ = Lücke rechts hinten. „kaputt“ = umgeknickte Stäbe hinten. Ursprung = Oberkante des Bodens.',
  parameter: { tuer: B(false, 'Lücke als Tür'), kaputt: B(false, 'Loch in den Stäben'), hoehe: Z(2, 12, 6, 'Höhe der Stäbe (m)') },
  baue(ctx, o) {
    const { bau, zufall: r } = ctx, g = new ctx.THREE.Group(), L = [], G = []; const b = bau.zylinder(5.1, 4.4, 1.6, '#4a3f58', { segmente: 14, rau: 0.9 }); b.position.y = -0.82; g.add(b); const c = bau.zylinder(4.9, 4.9, 0.1, '#665878', { segmente: 14, rau: 0.9 }); c.position.y = -0.05; g.add(c);
    for (const rr of [3.6, 2.0]) for (let i = 0; i < 22; i++) { const w = (i / 22) * PI * 2; G.push(K(rr * 0.24, 0.03, 0.1, Math.sin(w) * rr, -0.004, Math.cos(w) * rr, '#f0b83c', w)); }
    for (let i = 0; i < 25; i++) { const w = (i / 24 - 0.5) * PI * 1.42 + PI, x = Math.sin(w) * 4.55, z = Math.cos(w) * 4.55; if (o.tuer && i > 16 && i < 21) continue; const k = o.kaputt && i > 9 && i < 15, h = k ? 0.6 + r() * 1.1 : o.hoehe; G.push(K(0.2, h, 0.2, x, 0, z, '#f0b83c')); if (!k) G.push(K(0.34, 0.34, 0.34, x, h, z, '#ffd76a')); if (!k) for (const y of [1.6, 3.6]) G.push(K(1.0, 0.13, 0.13, x, y, z, '#d99a26', w)); L.push(K(0.42, 0.2, 0.42, x, 0, z, '#5a4a6a')); }
    g.add(wuerfel(ctx, L, { rau: 0.9 }), wuerfel(ctx, G, { metall: 0.5, rau: 0.35 })); return g;
  },
  animiere: (g, t) => { grundzustand(g, t); },
});

// ---------------------------------------------------------------- Schatten an der Wand, der winkt
registriereRequisit({
  name: 'schattenwink', aliase: ['waving_shadow'], groesse: 3.4,
  beschreibung: 'Flacher schwarzer Schatten an einer Wand mit drei Köpfen und sechs Armen; „oeffnen“ 0 = starr wie die Statue, 1 = ein Arm geht hoch und winkt, dazu ein kleines rotes Lächeln. Ursprung = Unterkante Mitte, Vorderseite +Z.',
  parameter: { offen: Z(0, 1, 0, 'winkt') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), S = '#0a0810', kl = (z, b, h, x, y, q = 0) => { const e = bau.kiste(b, h, 0.02, S, { rau: 1, rund: 0.01, schatten: false }); e.position.set(x, y, q); z.add(e); return e; };
    kl(g, 0.42, 0.9, -0.24, 0.45); kl(g, 0.42, 0.9, 0.24, 0.45); kl(g, 1.05, 1.15, 0, 1.45); kl(g, 0.72, 0.72, 0, 2.4); kl(g, 0.5, 0.6, -0.55, 2.32); kl(g, 0.5, 0.6, 0.55, 2.32); kl(g, 0.3, 0.24, 0, 2.86); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { if (s > 0 && i === 0) continue; const a = kl(g, 0.24, 1.0, s * (0.78 + i * 0.05), 1.62 - i * 0.2); a.rotation.z = s * (0.3 + i * 0.36); }
    const arm = new THREE.Group(); arm.position.set(0.55, 1.95, 0); kl(arm, 0.24, 0.62, 0, -0.3); const u = new THREE.Group(); u.position.y = -0.58; kl(u, 0.22, 0.6, 0, -0.28); kl(u, 0.3, 0.24, 0, -0.62); arm.add(u); g.add(arm);
    const m = new THREE.Group(); m.position.set(0, 2.3, 0.02); for (let i = 0; i < 5; i++) { const e = bau.kiste(0.075, 0.05, 0.012, '#f02010', { leuchten: 0.8, leucht_farbe: '#ff2010' }); e.position.set((i - 2) * 0.072, Math.abs(i - 2) * 0.03, 0); m.add(e); } g.add(m);
    Object.assign(g.userData, { arm, u, m, k: o.offen, offen_standard: o.offen, zt: 0 }); const stell = () => { const k = sanft(g.userData.k), z = g.userData.zt; arm.rotation.z = 0.3 + k * 1.9; u.rotation.z = k * (0.7 + Math.sin(z * 8) * 0.45); m.visible = k > 0.4; }; g.userData.stell = stell; g.userData.oeffnen = (k) => { g.userData.k = klemm(k); stell(); }; stell(); return g;
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.zt = t; g.userData.stell(); },
});
