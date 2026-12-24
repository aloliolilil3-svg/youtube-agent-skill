// Weitere Requisiten für 077: Rennschnecke, Hausbriefkasten, Ziellinie, Haus mit fliegendem Dach, zerbrechendes Segelschiff.
import { registriereRequisit } from '../registry.js';
import { grundzustand } from '../bibliothek/teile.js';
import { PI } from '../bibliothek/sagen.js';
const Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung });
const F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });
const klemm = (x) => Math.max(0, Math.min(1, x)), sanft = (k) => { const x = klemm(k); return x * x * (3 - 2 * x); };
const leg = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const kasten = (ctx) => (b, h, t, f, r = 0.04, e = {}) => ctx.bau.kiste(b, h, t, f, { rund: Math.min(r, b / 2.2, h / 2.2, t / 2.2), rau: 0.85, ...e });
const merke = (g, o, stell) => { Object.assign(g.userData, { k: o.offen ?? 0, offen_standard: o.offen ?? 0, zt: 0, stell }); g.userData.oeffnen = (k) => { g.userData.k = klemm(k); stell(); }; stell(); return g; };
const lauf = (g, t) => { grundzustand(g, t); g.userData.zt = t; g.userData.stell(); };

registriereRequisit({
  name: 'rennschnecke', aliase: ['snail'], groesse: 0.7, griff: 'beide',
  beschreibung: 'Kleine Block-Schnecke mit Stielaugen, Lächeln und Startnummer am Haus, kriecht (streckt und staucht sich); schaut nach +X. Effekt „oeffnen“ 0→1 = sie winkt mit einem Fühler.',
  parameter: { haus: F('#e0703a', 'Schneckenhaus'), farbe: F('#f2d08a', 'Körper'), offen: Z(0, 1, 0, 'winkt') },
  baue(ctx, o) {
    const g = new ctx.THREE.Group(), k = kasten(ctx), q = new ctx.THREE.Group(); g.add(q);
    q.add(leg(k(0.86, 0.14, 0.3, o.farbe, 0.06), 0, 0.08, 0), leg(k(0.2, 0.34, 0.24, o.farbe, 0.08), 0.36, 0.24, 0), leg(k(0.3, 0.26, 0.28, o.farbe, 0.09), 0.42, 0.46, 0));
    const h = new ctx.THREE.Group(); h.position.set(-0.08, 0.38, 0); [[0.54, 0.34, o.haus], [0.38, 0.4, '#f29a5a'], [0.22, 0.46, o.haus], [0.1, 0.5, '#fff0d0']].forEach(([s, t, f], i) => h.add(leg(k(s, s, t, f, 0.1), 0.02 * i, 0.02 * i, 0, 0, 0, i * 0.35))); q.add(h);
    const fu = [-1, 1].map((s) => { const p = new ctx.THREE.Group(); p.position.set(0.46, 0.56, s * 0.09); p.add(leg(k(0.05, 0.24, 0.05, o.farbe, 0.02), 0, 0.12, 0), leg(k(0.15, 0.15, 0.13, '#ffffff', 0.05), 0, 0.29, 0), leg(k(0.03, 0.08, 0.07, '#1d1410', 0.01), 0.075, 0.29, 0), leg(k(0.07, 0.08, 0.03, '#1d1410', 0.01), 0.02, 0.29, s * 0.066)); q.add(p); return p; });
    q.add(leg(k(0.03, 0.04, 0.16, '#7a3a2a', 0.01), 0.575, 0.42, 0), leg(k(0.14, 0.035, 0.02, '#7a3a2a', 0.01), 0.47, 0.41, 0.145, 0, 0, 0.2));
    const stell = () => { const t = g.userData.zt || 0, s = Math.sin(t * 5); q.scale.set(1 + s * 0.09, 1 - s * 0.05, 1); h.rotation.z = s * 0.06; fu[0].rotation.z = s * 0.12; fu[1].rotation.z = -s * 0.12 - (g.userData.k || 0) * (0.5 + Math.sin(t * 14) * 0.5); };
    return merke(g, o, stell);
  },
  animiere: lauf,
});

registriereRequisit({
  name: 'hausbriefkasten', aliase: ['mailbox'], groesse: 1.35,
  beschreibung: 'Amerikanischer Briefkasten auf einem Pfosten mit roter Fahne, Öffnung nach +Z. Effekt „oeffnen“ 0→1 = Klappe fällt auf, Fahne geht hoch. „nass“ 1 = Wasser läuft heraus und tropft.',
  parameter: { farbe: F('#3f6fae', 'Kasten'), offen: Z(0, 1, 0, 'Klappe'), nass: Z(0, 1, 0, 'Wasser läuft heraus') },
  baue(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), k = kasten(ctx); g.add(leg(k(0.13, 0.95, 0.13, '#8a5a34', 0.02), 0, 0.47, -0.1), leg(k(0.5, 0.08, 0.7, '#8a5a34', 0.02), 0, 0.95, -0.05));
    for (const [b, h, x, y] of [[0.05, 0.36, -0.22, 1.17], [0.05, 0.36, 0.22, 1.17], [0.46, 0.05, 0, 1.01]]) g.add(leg(k(b, h, 0.74, o.farbe, 0.015), x, y, -0.05)); g.add(leg(k(0.4, 0.06, 0.74, o.farbe, 0.02), 0, 1.4, -0.05)); for (const s of [-1, 1]) g.add(leg(k(0.12, 0.05, 0.74, o.farbe, 0.02), s * 0.2, 1.365, -0.05, 0, 0, -s * 0.7));
    g.add(leg(k(0.42, 0.38, 0.04, '#1a2c44', 0.02), 0, 1.19, -0.38), leg(k(0.38, 0.34, 0.02, '#0e1a2a', 0.01), 0, 1.19, -0.35));
    const kl = new THREE.Group(); kl.position.set(0, 1.0, 0.32); kl.add(leg(k(0.46, 0.4, 0.04, '#5a8ad0', 0.03), 0, 0.2, 0.02), leg(k(0.1, 0.05, 0.05, '#e8eef6', 0.01), 0, 0.33, 0.06)); g.add(kl);
    const fa = new THREE.Group(); fa.position.set(0.27, 1.16, 0.0); fa.add(leg(k(0.03, 0.36, 0.05, '#d8322c', 0.01), 0, 0.18, 0), leg(k(0.03, 0.13, 0.2, '#d8322c', 0.01), 0, 0.32, 0.08)); g.add(fa);
    const T = []; if (o.nass > 0) { const wm = ctx.bau.material('#7fd0ff', { rau: 0.2, leuchten: 0.15, leucht_farbe: '#7fd0ff' }); for (let i = 0; i < 9; i++) { const e = ctx.bau.kiste(0.07, 0.11, 0.07, '#7fd0ff', { material: wm, rund: 0.03 }); g.add(e); T.push([e, (ctx.zufall() - 0.5) * 0.36, ctx.zufall()]); } g.add(leg(k(1.0, 0.02, 0.7, '#7fd0ff', 0.01, { material: wm }), 0, 0.012, 0.5)); }
    const stell = () => { const q = sanft(g.userData.k || 0), t = g.userData.zt || 0; kl.rotation.x = q * 1.75; fa.rotation.x = -(1 - q) * 1.5; for (const [e, x, p] of T) { const u = (t * 1.5 + p) % 1; e.position.set(x, 1.0 - u * u * 1.0, 0.38 + u * 0.12); } };
    return merke(g, o, stell);
  },
  animiere: lauf,
});

registriereRequisit({
  name: 'ziellinie', aliase: ['finish_line'], groesse: 3.6,
  beschreibung: 'Zielbogen: zwei rot-weiße Pfosten, Banner mit Text (Standard FINISH) und Schachbrett-Linie am Boden; steht quer (X), Banner schaut nach +Z.',
  parameter: { text: { typ: 'text', max_laenge: 16, standard: 'FINISH', beschreibung: 'Banner' }, breite: Z(1.5, 12, 4.2, 'Abstand der Pfosten (m)'), hoehe: Z(2, 8, 3.4, 'Höhe (m)'), farbe: F('#d8322c', 'Banner') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), k = kasten(ctx), n = 7;
    for (const s of [-1, 1]) for (let i = 0; i < n; i++) g.add(leg(k(0.22, o.hoehe / n, 0.22, i % 2 ? '#ffffff' : o.farbe, 0.02), (s * o.breite) / 2, (o.hoehe / n) * (i + 0.5), 0));
    const tex = bau.canvasTextur(`ziellinie|${o.text}|${o.farbe}|${o.breite}`, 1024, 256, (x, b, h) => { x.fillStyle = o.farbe; x.fillRect(0, 0, b, h); for (let i = 0; i < 32; i++) for (const y of [0, h - 28]) { x.fillStyle = (i + (y ? 1 : 0)) % 2 ? '#ffffff' : '#1a1a1a'; x.fillRect((i * b) / 32, y, b / 32, 28); } x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '150px "Lilita One", sans-serif'; x.fillText(o.text, b / 2, h / 2 + 8); });
    g.add(leg(bau.kiste(o.breite + 0.22, 0.86, 0.1, '#ffffff', { rund: 0.02, material: bau.material('#ffffff', { map: tex, rau: 0.8 }) }), 0, o.hoehe - 0.2, 0.08));
    const m = Math.round(o.breite / 0.35); for (let i = 0; i < m; i++) for (let j = 0; j < 2; j++) g.add(leg(k(o.breite / m, 0.02, 0.35, (i + j) % 2 ? '#1c1c1c' : '#ffffff', 0.004), (i + 0.5 - m / 2) * (o.breite / m), 0.012, (j - 0.5) * 0.35));
    return g;
  },
  animiere: grundzustand,
});

registriereRequisit({
  name: 'dachlos_haus', aliase: ['flying_roof_house'], groesse: 5,
  beschreibung: 'Kleines Holzhaus (4 m breit) mit leuchtenden Fenstern, blickt nach +Z. Effekt „oeffnen“ 0→1 = das rote Dach hebt ab, dreht sich und fliegt nach rechts oben davon.',
  parameter: { farbe: F('#f2e2c0', 'Wand'), dach: F('#c8402e', 'Dach'), offen: Z(0, 1, 0, 'Dach weg') },
  baue(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), k = kasten(ctx); g.add(leg(k(4, 2.6, 3, o.farbe, 0.05), 0, 1.3, 0), leg(k(0.9, 1.7, 0.08, '#7a4a2a', 0.03), 0, 0.85, 1.52), leg(k(4.2, 0.2, 3.2, '#8a6a4a', 0.03), 0, 0.1, 0));
    for (const s of [-1, 1]) g.add(leg(k(0.85, 0.85, 0.08, '#ffffff', 0.02), s * 1.25, 1.55, 1.51), leg(k(0.7, 0.7, 0.1, '#ffd98a', 0.02, { leuchten: 0.7, leucht_farbe: '#ffc860' }), s * 1.25, 1.55, 1.52));
    const d = new THREE.Group(); g.add(d); for (let i = 0; i < 5; i++) d.add(leg(k(4.7, 0.36, 3.8 - i * 0.8, i % 2 ? '#a83224' : o.dach, 0.06), 0, 0.18 + i * 0.33, 0)); d.add(leg(k(0.5, 1.1, 0.5, '#9a5a44', 0.03), 1.2, 1.5, 0.3));
    const stell = () => { const u = g.userData.k || 0, t = g.userData.zt || 0, r = u < 0.02 ? Math.sin(t * 30) * 0.012 : 0; d.position.set(u * u * 13, 2.6 + sanft(u * 1.3) * 3 + u * u * 6, u * 2); d.rotation.set(u * 1.6, u * 2.4, r - u * 2.6); };
    return merke(g, o, stell);
  },
  animiere: lauf,
});

registriereRequisit({
  name: 'bruchschiff', aliase: ['breaking_ship'], groesse: 7,
  beschreibung: 'Holzsegelschiff (7 m lang) mit zwei weißen Segeln, schaukelt auf den Wellen, Bug nach +X. Effekt „oeffnen“ 0→1 = es bricht in der Mitte durch, die Hälften kippen, die Segel reißen ab.',
  parameter: { segel: F('#fff6e0', 'Segel'), holz: F('#8a5530', 'Rumpf'), offen: Z(0, 1, 0, 'zerbrochen') },
  baue(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), k = kasten(ctx), H = [-1, 1].map((s) => { const h = new THREE.Group(); for (let i = 0; i < 4; i++) h.add(leg(k(3.0 - i * 0.12 + (s > 0 ? i * 0.3 : 0), 0.42, 1.1 + i * 0.2, i % 2 ? '#7a4826' : o.holz, 0.05), s * (1.5 + (s > 0 ? i * 0.12 : 0)), -0.5 + i * 0.4, 0)); h.add(leg(k(0.16, 4.2, 0.16, '#5a3a20', 0.03), s * 1.5, 2.8, 0)); const w = new THREE.Group(); w.position.set(s * 1.5, 2.9, 0.12); for (let i = 0; i < 4; i++) w.add(leg(k(2.3 - i * 0.28, 0.66, 0.08, i % 2 ? '#f0e2c0' : o.segel, 0.03), 0, -0.9 + i * 0.68, Math.sin((i / 3) * PI) * 0.22)); h.add(w); h.userData.w = w; g.add(h); return [h, s]; });
    const stell = () => { const u = sanft(g.userData.k || 0), t = g.userData.zt || 0; g.children.forEach((c) => { c.visible = true; }); for (const [h, s] of H) { h.position.set(s * u * 1.1, Math.sin(t * 2) * 0.12 - u * 0.9, 0); h.rotation.z = Math.sin(t * 1.6) * 0.06 + s * u * 0.75; h.userData.w.position.y = 2.9 + u * 3.5; h.userData.w.position.z = 0.12 + u * 3; h.userData.w.rotation.set(u * 1.8, u * s, u * 2); } };
    return merke(g, o, stell);
  },
  animiere: lauf,
});
