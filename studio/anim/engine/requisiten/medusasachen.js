// Requisiten der Serie „Medusa“ (106): Statuengarten, Vogelbad Greg, Schild mit Gesicht, Pegasus, Karte, Pfanne, Wundertropfen. Eigene Entwürfe.
import { registriereRequisit } from '../registry.js';
import { grundzustand } from '../bibliothek/teile.js';
import { hellig } from '../farben.js';
const Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung });
const GZ = (min, max, standard, beschreibung) => ({ typ: 'ganzzahl', min, max, standard, beschreibung });
const F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });
const klemm = (x) => Math.max(0, Math.min(1, x)), sanft = (k) => { const x = klemm(k); return x * x * (3 - 2 * x); };
const leg = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const kasten = (ctx) => (b, h, t, f, r = 0.04, e = {}) => ctx.bau.kiste(b, h, t, f, { rund: Math.min(r, b / 2.2, h / 2.2, t / 2.2), rau: 0.85, ...e });
const merke = (g, o, stell) => { Object.assign(g.userData, { k: o.offen ?? 0, offen_standard: o.offen ?? 0, zt: 0, stell }); g.userData.oeffnen = (k) => { g.userData.k = klemm(k); stell(); }; stell(); return g; };
const lauf = (g, t) => { grundzustand(g, t); g.userData.zt = t; g.userData.stell(); };
const STEIN = ['#a7abb0', '#999ea5', '#b2b5b8'];
const HAUT = ['#f0c090', '#8a5636', '#d39a68', '#5e3a26'], STOFF = ['#d8322c', '#3f7fd8', '#f0b83c', '#35a06a', '#8a5ad0', '#f2efe6', '#e0703a', '#2f9fae'], HAAR = ['#2a1c14', '#7a4a22', '#e0b050', '#b04a20'];

/** Eine Block-Statue (1,75 m) in der Pose p; bunt = wieder lebendig. */
function statue(ctx, p, bunt, i) {
  const { THREE } = ctx, k = kasten(ctx), g = new THREE.Group(), st = STEIN[i % 3], c = (f, d = 0) => (bunt ? f : hellig(st, d)), H = c(HAUT[i % 4]), T = c(STOFF[(i * 3) % 8], -0.03), D = bunt ? '#1d1410' : '#565b63';
  const bein = (v, rx) => { const b = new THREE.Group(); b.position.set(v * 0.13, 0.66, 0); b.add(leg(k(0.22, 0.66, 0.24, H), 0, -0.33, 0)); b.rotation.x = rx; g.add(b); };
  const P = [[2.7, -2.7, 0.35, -0.35], [2.5, 0.3, 0.3, -0.45], [1.5, 1.5, 0, 0], [2.95, 2.95, 0.15, -0.15], [0.5, 2.6, 0.4, -0.3]][p % 5];
  bein(-1, P[2]); bein(1, P[3]); g.add(leg(k(0.54, 0.62, 0.3, T), 0, 0.95, 0), leg(k(0.6, 0.3, 0.36, T), 0, 0.68, 0), leg(k(0.58, 0.07, 0.34, c('#8a5a2a', -0.1), 0.02), 0, 0.84, 0));
  const kopf = new THREE.Group(); kopf.position.set(0, 1.27, 0); kopf.add(leg(k(0.46, 0.46, 0.42, H, 0.07), 0, 0.23, 0), leg(k(0.5, 0.16, 0.46, c(HAAR[i % 4], -0.08), 0.05), 0, 0.45, -0.01), leg(k(0.5, 0.36, 0.12, c(HAAR[i % 4], -0.08), 0.04), 0, 0.3, -0.2));
  for (const v of [-1, 1]) kopf.add(leg(k(0.1, bunt ? 0.12 : 0.14, 0.02, bunt ? '#ffffff' : hellig(st, 0.1), 0.02), v * 0.11, 0.26, 0.212), leg(k(0.05, 0.08, 0.02, D, 0.01), v * 0.11, 0.255, 0.222));
  kopf.add(bunt ? leg(k(0.2, 0.08, 0.02, '#7a2a26', 0.02), 0, 0.11, 0.213) : leg(k(0.12, 0.13, 0.02, D, 0.03), 0, 0.1, 0.213)); g.add(kopf);
  const A = []; for (const [v, rx] of [[-1, P[0]], [1, Math.abs(P[1])]]) { const a = new THREE.Group(); a.position.set(v * 0.36, 1.2, 0); a.add(leg(k(0.18, 0.62, 0.2, H), 0, -0.26, 0)); a.rotation.set(-rx, 0, v * (rx > 1.7 ? -0.24 : 0.2)); a.userData.x0 = -rx; g.add(a); A.push(a); }
  if (p % 5 === 0 || p % 5 === 4) { const e = c('#cfd8e6', 0.06); A[0].add(leg(k(0.07, 0.07, 0.95, e, 0.02), 0, -0.56, 0.42), leg(k(0.3, 0.08, 0.08, c('#f0b83c', -0.08), 0.02), 0, -0.56, 0.02)); }
  g.userData.kopf = kopf; g.userData.arme = A; return g;
}
registriereRequisit({
  name: 'statuengarten', aliase: ['stone_people', 'petrified_heroes'], groesse: 3,
  beschreibung: 'Versteinerte Helden im Garten: „anzahl“ graue Block-Statuen in erschrockenen Posen (Schwert hoch, Hände vor dem Gesicht, mitten im Laufen), Blick +Z. „traenen“ = glitzernde Tränen laufen über die Steingesichter, „puls“ = leises rotes Leuchten im Takt eines Herzschlags. Effekt „oeffnen“ 0→1 = einer nach dem anderen wird wieder bunt und lebendig, hebt den Kopf und jubelt.',
  parameter: { anzahl: GZ(1, 30, 9, 'Statuen'), breite: Z(0.2, 24, 6, 'Breite (m)'), tiefe: Z(0, 24, 4, 'Tiefe (m)'), traenen: Z(0, 1, 0, 'Tränen'), puls: Z(0, 1, 0, 'Herzschlag-Leuchten'), gasse: Z(0, 4, 0, 'freie Gasse in der Mitte (m)'), offen: Z(0, 1, 0, '0 = Stein, 1 = lebendig'), saat: GZ(0, 99, 0, 'andere Mischung der Posen') },
  baue(ctx, o) {
    const { THREE } = ctx, r = ctx.zufall, g = new THREE.Group(), S = [], n = o.anzahl, sp = Math.max(1, Math.round(Math.sqrt((n * o.breite) / Math.max(0.8, o.tiefe)))), re = Math.ceil(n / sp);
    const tm = ctx.bau.material('#8fe0ff', { rau: 0.12, leuchten: 0.55, leucht_farbe: '#5ac8ff' }), pm = ctx.bau.material('#ff4a5a', { eigen: true, leuchten: 1, leucht_farbe: '#ff3a4a' });
    for (let i = 0; i < n; i++) { const a = i % sp, b = Math.floor(i / sp); let x = sp > 1 ? ((a + 0.5) / sp - 0.5) * o.breite + (r() - 0.5) * 0.35 : 0; const z = re > 1 ? -((b + 0.5) / re - 0.5) * o.tiefe + (r() - 0.5) * 0.4 : 0; if (o.gasse && Math.abs(x) < o.gasse / 2) x = (x < 0 ? -1 : 1) * (o.gasse / 2 + r() * 0.3);
      const q = new THREE.Group(), p = (i * 2 + o.saat + (b % 2)) % 5, A = statue(ctx, p, false, i + o.saat), B = statue(ctx, p, true, i + o.saat); q.position.set(x, 0, z); q.rotation.y = n > 1 ? (r() - 0.5) * 0.9 : 0; q.scale.setScalar(0.92 + r() * 0.16); q.add(A, B); g.add(q);
      const T = []; if (o.traenen > 0) for (const v of [-1, 1]) for (let j = 0; j < 2; j++) { const e = ctx.bau.kiste(0.05, 0.075, 0.03, '#8fe0ff', { material: tm, rund: 0.015 }); A.userData.kopf.add(e); T.push([e, v, r() * 0.4 + j * 0.5]); }
      let h = null; if (o.puls > 0) { h = ctx.bau.kiste(0.2, 0.2, 0.03, '#ff4a5a', { material: pm, rund: 0.05 }); h.position.set(0.08, 1.05, 0.165); h.rotation.z = PI4; A.add(h); }
      S.push({ A, B, T, h, u: 0.05 + 0.6 * ((i * 0.618) % 1), p: r() * 6 }); }
    const stell = () => { const t = g.userData.zt || 0, k = g.userData.k || 0; for (const s of S) { const l = klemm((k - s.u) / 0.3), an = l > 0.35; s.A.visible = !an; s.B.visible = an; const z = an ? 0 : l > 0 ? Math.sin(t * 70 + s.p) * 0.02 : 0; s.A.position.x = z; if (an) { const m = sanft((l - 0.35) / 0.65); s.B.userData.kopf.rotation.set(-0.12 * m, Math.sin(t * 2 + s.p) * 0.35 * m, 0); s.B.position.y = m * Math.abs(Math.sin(t * 5 + s.p)) * 0.09; s.B.userData.arme.forEach((a, j) => { const x0 = a.userData.x0; a.rotation.x = x0 + (-2.7 + Math.sin(t * 7 + s.p + j) * 0.3 - x0) * m; }); }
      for (const [e, v, p] of s.T) { const u = (t * 0.55 + p) % 1; e.position.set(v * 0.115, 0.2 - u * u * 0.26, 0.232); e.scale.setScalar(o.traenen * (u < 0.12 ? u / 0.12 : 1)); }
      if (s.h) { const b = (t * 1.15) % 1, w = Math.max(Math.exp(-b * 9), b > 0.24 ? 0.75 * Math.exp(-(b - 0.24) * 9) : 0); s.h.scale.setScalar(0.55 + w * 0.75); } } if (o.puls > 0) { const b = (t * 1.15) % 1; pm.emissiveIntensity = o.puls * (0.25 + 1.6 * Math.max(Math.exp(-b * 9), b > 0.24 ? 0.75 * Math.exp(-(b - 0.24) * 9) : 0)); } };
    return merke(g, o, stell);
  },
  animiere: lauf,
});
const PI4 = Math.PI / 4;

registriereRequisit({
  name: 'vogelbad_greg', aliase: ['birdbath'], groesse: 1.9,
  beschreibung: 'Greg, das Vogelbad: versteinerter Mann mit Riesenschnurrbart, der eine Wasserschale auf dem Kopf trägt; darin badet und spritzt ein blauer Vogel. Effekt „oeffnen“ 0→1 = der Vogel erschrickt und fliegt weg. „traenen“ wie im Statuengarten, „puls“ = Herzleuchten.',
  parameter: { traenen: Z(0, 1, 0, 'Tränen'), puls: Z(0, 1, 0, 'Herzleuchten'), offen: Z(0, 1, 0, 'Vogel fliegt weg'), schnurrbart: F('#7d828a', 'Schnurrbart') },
  baue(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), k = kasten(ctx), s = '#a7abb0', d = '#8f949b';
    for (const v of [-1, 1]) g.add(leg(k(0.24, 0.6, 0.26, s), v * 0.14, 0.3, 0)); g.add(leg(k(0.62, 0.62, 0.36, d), 0, 0.88, 0), leg(k(0.7, 0.3, 0.42, d), 0, 0.62, 0), leg(k(0.5, 0.48, 0.44, s, 0.07), 0, 1.44, 0));
    for (const v of [-1, 1]) { g.add(leg(k(0.12, 0.14, 0.02, hellig(s, 0.12), 0.02), v * 0.12, 1.5, 0.222), leg(k(0.05, 0.08, 0.02, '#4a4f57', 0.01), v * 0.1, 1.5, 0.235), leg(k(0.22, 0.09, 0.08, o.schnurrbart, 0.02), v * 0.1, 1.37, 0.24, 0, 0, v * -0.15), leg(k(0.14, 0.08, 0.07, o.schnurrbart, 0.02), v * 0.25, 1.4, 0.23, 0, 0, v * 0.6), leg(k(0.18, 0.86, 0.2, s), v * 0.44, 1.46, 0, 0, 0, v * 0.12)); }
    g.add(leg(k(0.12, 0.07, 0.02, '#4a4f57', 0.02), 0, 1.27, 0.222), leg(k(1.0, 0.1, 0.8, d, 0.04), 0, 1.76, 0)); for (const v of [-1, 1]) g.add(leg(k(0.1, 0.18, 0.86, s, 0.03), v * 0.52, 1.86, 0), leg(k(1.1, 0.18, 0.1, s, 0.03), 0, 1.86, v * 0.42)); g.add(leg(k(0.96, 0.04, 0.76, '#5ac0f0', 0.01, { rau: 0.15 }), 0, 1.86, 0));
    const vo = new THREE.Group(); vo.add(leg(k(0.24, 0.2, 0.3, '#3f8fe8', 0.07), 0, 0.1, 0), leg(k(0.18, 0.17, 0.17, '#5aa8f8', 0.05), 0, 0.26, 0.1), leg(k(0.06, 0.05, 0.1, '#ffb52a', 0.01), 0, 0.25, 0.23)); for (const v of [-1, 1]) vo.add(leg(k(0.02, 0.05, 0.05, '#14202e', 0.01), v * 0.092, 0.29, 0.13)); const fl = [-1, 1].map((v) => { const w = new THREE.Group(); w.position.set(v * 0.12, 0.16, 0); w.add(leg(k(0.24, 0.03, 0.2, '#2f74c8', 0.01), v * 0.12, 0, 0)); vo.add(w); return [w, v]; }); g.add(vo);
    const wm = ctx.bau.material('#8fe0ff', { rau: 0.12, leuchten: 0.4, leucht_farbe: '#5ac8ff' }), W = []; for (let i = 0; i < 8; i++) { const e = ctx.bau.kiste(0.05, 0.05, 0.05, '#8fe0ff', { material: wm, rund: 0.015 }); g.add(e); W.push([e, i * 0.8, (i * 0.37) % 1]); } const T = []; if (o.traenen > 0) for (const v of [-1, 1]) for (let j = 0; j < 2; j++) { const e = ctx.bau.kiste(0.055, 0.08, 0.03, '#8fe0ff', { material: wm, rund: 0.015 }); g.add(e); T.push([e, v, j * 0.5 + (v > 0 ? 0.2 : 0)]); }
    let h = null; if (o.puls > 0) { h = ctx.bau.kiste(0.24, 0.24, 0.03, '#ff4a5a', { rund: 0.05, leuchten: 1.2, leucht_farbe: '#ff3a4a' }); leg(h, 0.09, 1.0, 0.2, 0, 0, PI4); g.add(h); }
    const stell = () => { const t = g.userData.zt || 0, q = g.userData.k || 0, f = q > 0 ? 1 : 0; vo.position.set(q * 2.2, 1.9 + q * 2.4 + (f ? 0 : Math.abs(Math.sin(t * 6)) * 0.05), q * -0.8); vo.rotation.y = f ? 1.3 : Math.sin(t * 1.7) * 0.7; for (const [w, v] of fl) w.rotation.z = v * (f ? Math.sin(t * 34) * 0.9 : 0.2 + Math.max(0, Math.sin(t * 13)) * 0.8); vo.visible = q < 0.98;
      for (const [e, a, p] of W) { const u = (t * 1.6 + p) % 1; e.position.set(Math.cos(a) * u * 0.55, 1.9 + u * 0.9 - u * u * 1.1, Math.sin(a) * u * 0.45); e.visible = !f; } for (const [e, v, p] of T) { const u = (t * 0.55 + p) % 1; e.position.set(v * 0.12, 1.43 - u * u * 0.24, 0.25); e.scale.setScalar(o.traenen); } if (h) { const b = (t * 1.15) % 1; h.scale.setScalar(0.6 + 0.75 * Math.max(Math.exp(-b * 9), b > 0.24 ? 0.75 * Math.exp(-(b - 0.24) * 9) : 0)); } };
    return merke(g, o, stell);
  },
  animiere: lauf,
});

registriereRequisit({
  name: 'gorgonenschild', aliase: ['mirror_shield', 'aegis'], groesse: 1.1, griff: 'hand', halte_versatz: [0, -0.1, 0.16], halte_aussen: 0.02,
  beschreibung: 'Runder Bronzeschild, Vorderseite +Z. „bild“: spiegel = blank poliert mit wanderndem Glanz, medusa = Spiegelbild eines müden Mädchens mit Schlangenhaar, wappen = goldenes Relief ihres Gesichts. Effekt „oeffnen“ 0→1 = das Gesicht macht die Augen auf und lächelt.',
  parameter: { bild: { typ: 'wahl', werte: ['spiegel', 'medusa', 'wappen'], standard: 'spiegel', beschreibung: 'was man im Schild sieht' }, offen: Z(0, 1, 0, 'Augen auf, Lächeln') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), k = kasten(ctx), rand = bau.zylinder(0.56, 0.56, 0.08, '#b8742e', { segmente: 28, metall: 0.55, rau: 0.35 }); rand.rotation.x = Math.PI / 2; const blank = bau.zylinder(0.48, 0.48, 0.05, o.bild === 'wappen' ? '#d99a34' : '#9fc4dc', { segmente: 28, metall: 0.5, rau: 0.16 }); leg(blank, 0, 0, 0.03, Math.PI / 2); g.add(rand, blank);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.add(leg(k(0.07, 0.07, 0.05, '#f0b83c', 0.02, { metall: 0.4, rau: 0.4 }), Math.cos(a) * 0.52, Math.sin(a) * 0.52, 0.04, 0, 0, a)); }
    const gl = [0, 1].map((i) => { const e = k(0.07 - i * 0.035, 0.8, 0.012, '#ffffff', 0.005, { leuchten: 0.5, leucht_farbe: '#ffffff' }); g.add(e); return e; }); let S = [], au = null, mu = null, li = null;
    if (o.bild !== 'spiegel') { const w = o.bild === 'wappen', h = w ? '#f0b83c' : '#c9a07a', gr = w ? '#c98524' : '#4f9a52', D = w ? '#6a3f10' : '#2a1c18', e = w ? { metall: 0.45, rau: 0.4 } : {}; g.add(leg(k(0.36, 0.36, 0.09, h, 0.06, e), 0, -0.03, 0.085));
      au = [-1, 1].map((v) => { const q = new THREE.Group(); q.position.set(v * 0.09, 0.0, 0.133); q.add(leg(k(0.09, 0.08, 0.015, w ? '#fff0c0' : '#ffffff', 0.02), 0, 0, 0), leg(k(0.045, 0.06, 0.015, w ? D : '#3f9a4a', 0.01), 0, 0, 0.008)); g.add(q); return q; }); li = [-1, 1].map((v) => { const q = k(0.1, 0.018, 0.02, D, 0.006); leg(q, v * 0.09, -0.01, 0.135, 0, 0, v * -0.12); g.add(q); return q; });
      mu = [-1, 0, 1].map((v) => { const q = k(0.055, 0.022, 0.02, D, 0.006); g.add(q); return [q, v]; });
      for (let i = 0; i < 9; i++) { const a = Math.PI * (-0.12 + (i / 8) * 1.24), kev = i === 7 && !w, f = kev ? '#f08a24' : gr, q = new THREE.Group(), t = []; q.position.set(Math.cos(a) * 0.17, -0.0 + Math.sin(a) * 0.17, 0.08); q.rotation.z = a - Math.PI / 2; for (let j = 0; j < 4; j++) { const z = k(0.055, 0.062, 0.055, j % 2 ? hellig(f, 0.08) : f, 0.015, e); q.add(z); t.push(z); } const kp = k(0.08, 0.06, 0.07, f, 0.02, e); q.add(kp); t.push(kp); g.add(q); S.push([t, i * 1.3]); } }
    const stell = () => { const t = g.userData.zt || 0, q = sanft(g.userData.k || 0), u = ((t * 0.45) % 1.6) - 0.3; gl.forEach((e, i) => { const x = (u - 0.5) * 0.9 + i * 0.09; leg(e, x, 0, 0.062, 0, 0, -0.5); e.scale.y = Math.sqrt(Math.max(0.0001, 0.2 - x * x)) * 1.7; e.visible = o.bild !== 'wappen' && Math.abs(x) < 0.4; }); for (const [z, p] of S) z.forEach((e, j) => e.position.set(Math.sin(t * 2.6 + p - j) * 0.012 * (j + 1), 0.03 + j * 0.05, 0));
      if (au) { const bl = (t % 3.1) < 0.12 && q > 0.5 ? 0.1 : 1, off = o.bild === 'wappen' ? q : 0.55 + 0.45 * q; for (const e of au) { e.scale.y = Math.max(0.05, off * bl); e.visible = off > 0.05; } li.forEach((e) => { e.position.y = 0.0 + 0.05 * off; }); for (const [e, v] of mu) e.position.set(v * 0.05, -0.125 + Math.abs(v) * q * 0.026, 0.135), e.rotation.set(0, 0, v * (q * 0.95 - 0.08)); } };
    return merke(g, o, stell);
  },
  animiere: lauf,
});

registriereRequisit({
  name: 'fluegelpferd', aliase: ['pegasus', 'winged_horse'], groesse: 2.4,
  beschreibung: 'Weißes Block-Pferd mit großen Flügeln und goldener Mähne (Pegasus aus den alten Sagen), Blick +X. Effekt „oeffnen“ 0→1 = es steigt aus dem Boden auf, breitet die Flügel aus und bäumt sich.',
  parameter: { offen: Z(0, 1, 1, '0 = noch nicht da, 1 = steht mit offenen Flügeln'), galopp: Z(0, 2, 0, 'Beine laufen (0 = steht)') },
  baue(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), q = new THREE.Group(), k = kasten(ctx), w = '#f6f4ff', m = '#ffd76a'; g.add(q); q.add(leg(k(1.2, 0.62, 0.52, w, 0.12), 0, 1.16, 0), leg(k(0.36, 0.86, 0.36, w, 0.1), 0.66, 1.66, 0, 0, 0, -0.45), leg(k(0.6, 0.32, 0.32, w, 0.09), 1.02, 2.0, 0, 0, 0, -0.25), leg(k(0.16, 0.22, 0.3, '#e6dcf0', 0.05), 1.3, 1.92, 0, 0, 0, -0.25));
    for (const v of [-1, 1]) q.add(leg(k(0.08, 0.2, 0.08, w, 0.02), 0.86, 2.26, v * 0.1), leg(k(0.08, 0.1, 0.02, '#1d1830', 0.01), 1.02, 2.06, v * 0.165)); for (let i = 0; i < 6; i++) q.add(leg(k(0.2, 0.24, 0.16, i % 2 ? m : '#ffc23d', 0.04), 0.76 - i * 0.12, 2.24 - i * 0.17, 0, 0, 0, 0.5)); const sw = new THREE.Group(); sw.position.set(-0.6, 1.36, 0); for (let i = 0; i < 4; i++) sw.add(leg(k(0.2, 0.26, 0.18, i % 2 ? m : '#ffc23d', 0.05), -0.12 - i * 0.08, -i * 0.2, 0)); q.add(sw);
    const B = [[0.44, 1], [0.44, -1], [-0.44, 1], [-0.44, -1]].map(([x, v]) => { const b = new THREE.Group(); b.position.set(x, 0.92, v * 0.17); b.add(leg(k(0.2, 0.8, 0.2, w, 0.05), 0, -0.4, 0), leg(k(0.24, 0.16, 0.24, '#f0b83c', 0.04), 0, -0.84, 0)); q.add(b); return b; });
    const fl = [-1, 1].map((v) => { const f = new THREE.Group(); f.position.set(0.1, 1.44, v * 0.24); for (let i = 0; i < 6; i++) f.add(leg(k(0.24, 1.5 - i * 0.16, 0.06, i % 2 ? '#e4e8ff' : '#ffffff', 0.04), -0.1 - i * 0.2, (1.5 - i * 0.16) * 0.46, 0, 0, 0, 0.16 + i * 0.13)); q.add(f); return [f, v]; });
    const stell = () => { const t = g.userData.zt || 0, a = klemm(g.userData.k || 0), h = sanft(a / 0.55), fo = sanft((a - 0.35) / 0.65), st = a < 1 ? Math.sin(klemm((a - 0.4) / 0.6) * Math.PI) : 0; q.visible = a > 0.01; q.position.y = (1 - h) * -2.4 + Math.abs(st) * 0.25; q.scale.setScalar(0.4 + 0.6 * h); q.rotation.z = st * 0.45; for (const [f, v] of fl) f.rotation.x = v * (0.15 + fo * (0.75 + Math.sin(t * (o.galopp > 0 ? 9 : 3)) * 0.25)); B.forEach((b, i) => { b.rotation.z = o.galopp > 0 ? Math.sin(t * 9 + (i % 2) * 0.7 + (i > 1 ? 2.4 : 0)) * 0.7 : (i < 2 ? st * 1.1 * (i ? 1 : 0.7) : 0); }); sw.rotation.z = Math.sin(t * 3) * 0.2; };
    return merke(g, o, stell);
  },
  animiere: lauf,
});

registriereRequisit({
  name: 'inselkarte', aliase: ['island_map'], groesse: 0.7, griff: 'beide',
  beschreibung: 'Alte Pergament-Karte mit Meer, Insel, roter Punktlinie und großem rotem X, Vorderseite +Z. Effekt „oeffnen“ 0→1 = sie rollt sich auf und das X erscheint.',
  parameter: { offen: Z(0, 1, 1, 'aufgerollt') },
  baue(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), k = kasten(ctx), bl = new THREE.Group(); g.add(bl); bl.add(k(0.86, 0.62, 0.02, '#ecd9a8', 0.02), leg(k(0.76, 0.52, 0.01, '#9fd0d8', 0.01), 0, 0, 0.012), leg(k(0.3, 0.2, 0.012, '#8ab85a', 0.04), 0.17, 0.05, 0.02), leg(k(0.18, 0.12, 0.012, '#8ab85a', 0.03), 0.24, 0.14, 0.02), leg(k(0.12, 0.09, 0.012, '#c8a05a', 0.02), -0.3, -0.18, 0.02)); for (let i = 0; i < 6; i++) bl.add(leg(k(0.035, 0.022, 0.012, '#d8322c', 0.004), -0.24 + i * 0.062, -0.14 + i * 0.03 + Math.sin(i) * 0.02, 0.026, 0, 0, 0.4)); const X = new THREE.Group(); X.position.set(0.18, 0.07, 0.034); for (const v of [-1, 1]) X.add(leg(k(0.2, 0.045, 0.014, '#d8322c', 0.008), 0, 0, 0, 0, 0, v * 0.8)); bl.add(X); const ro = [-1, 1].map((v) => { const e = k(0.07, 0.7, 0.07, '#d8bf86', 0.03); g.add(e); return [e, v]; });
    return merke(g, o, () => { const q = sanft(klemm((g.userData.k || 0) / 0.7)); bl.scale.x = Math.max(0.04, q); for (const [e, v] of ro) e.position.set(v * (0.04 + 0.41 * q), 0, 0.01); X.scale.setScalar(Math.max(0.001, sanft(((g.userData.k || 0) - 0.65) / 0.35))); });
  },
  animiere: lauf,
});

registriereRequisit({
  name: 'heldenpfanne', aliase: ['frying_pan'], groesse: 0.8, griff: 'hand', halte_versatz: [0, 0.3, 0.05], halte_aussen: 0.05,
  beschreibung: 'Schwarze Bratpfanne mit Holzgriff und Spiegelei – die schlechteste Waffe der Sage. Griff unten, Pfanne oben.',
  parameter: { ei: { typ: 'bool', standard: true, beschreibung: 'Spiegelei' } },
  baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(), k = kasten(ctx), p = bau.zylinder(0.27, 0.23, 0.08, '#2c2c34', { segmente: 18, metall: 0.4, rau: 0.45 }); leg(p, 0, 0.3, 0, Math.PI / 2); g.add(p, leg(k(0.08, 0.44, 0.06, '#8a5228', 0.02), 0, -0.14, 0)); if (o.ei) g.add(leg(k(0.28, 0.24, 0.02, '#ffffff', 0.05), 0.01, 0.31, 0.05), leg(k(0.11, 0.11, 0.05, '#ffb52a', 0.03), 0.02, 0.32, 0.065)); return g; },
  animiere: (g, t) => { grundzustand(g, t); },
});

registriereRequisit({
  name: 'heldenschwert', aliase: ['gods_sword', 'sickle_sword'], groesse: 1.2, griff: 'hand', halte_versatz: [0, 0.34, 0.05], halte_aussen: 0.05,
  beschreibung: 'Kurzes, helles Schwert der Götter mit kleinem Sichelhaken und Goldgriff (Perseus). Klinge nach oben. „glut“ = Leuchten der Klinge.',
  parameter: { glut: Z(0, 2, 0.25, 'Leuchten') },
  baue(ctx, o) { const { THREE } = ctx, g = new THREE.Group(), k = kasten(ctx), kl = { metall: 0.45, rau: 0.25, leuchten: o.glut, leucht_farbe: '#9fe0ff' }; g.add(leg(k(0.08, 0.3, 0.08, '#6a3f1c', 0.02), 0, -0.2, 0), leg(k(0.34, 0.08, 0.1, '#f0b83c', 0.02, { metall: 0.5, rau: 0.35 }), 0, -0.02, 0), leg(k(0.13, 0.86, 0.045, '#e4eefa', 0.02, kl), 0, 0.45, 0), leg(k(0.09, 0.26, 0.04, '#e4eefa', 0.02, kl), 0.12, 0.7, 0, 0, 0, -0.75), leg(k(0.1, 0.1, 0.1, '#f0b83c', 0.03), 0, -0.38, 0)); return g; },
  animiere: (g, t) => { grundzustand(g, t); },
});

registriereRequisit({
  name: 'wundertropfen', aliase: ['magic_drop'], groesse: 0.5,
  beschreibung: 'Ein einzelner leuchtender Tropfen (Rubin mit goldenem Rand), schwebt, dreht sich und funkelt. Effekt „oeffnen“ 0→1 = er zerspringt in goldene Lichtstückchen.',
  parameter: { farbe: F('#ff4a6a', 'Tropfen'), glut: Z(0, 3, 0.55, 'Leuchten'), offen: Z(0, 1, 0, 'zersprungen') },
  baue(ctx, o) { const { THREE } = ctx, g = new THREE.Group(), q = new THREE.Group(), k = kasten(ctx), e = { rau: 0.15, leuchten: o.glut, leucht_farbe: o.farbe }; g.add(q); [[0.17, 0.08, -0.17], [0.27, 0.1, -0.11], [0.32, 0.14, -0.01], [0.28, 0.09, 0.09], [0.21, 0.08, 0.17], [0.14, 0.08, 0.24], [0.07, 0.09, 0.31]].forEach(([b, h, y]) => q.add(leg(k(b, h, b, o.farbe, 0.05, e), 0, y, 0))); q.add(leg(k(0.05, 0.1, 0.02, '#ffffff', 0.01, { leuchten: 1, leucht_farbe: '#ffffff' }), -0.08, 0.08, 0.15)); const P = []; for (let i = 0; i < 22; i++) { const z = k(0.06, 0.06, 0.06, '#ffd76a', 0.015, { leuchten: 1.2, leucht_farbe: '#ffc23d' }); g.add(z); P.push([z, i * 2.4, 0.5 + ((i * 0.37) % 1) * 0.9]); }
    return merke(g, o, () => { const a = g.userData.k || 0, t = g.userData.zt || 0; q.visible = a < 0.08; q.rotation.y = t * 1.6; q.scale.setScalar(1 + Math.sin(t * 5) * 0.05); for (const [z, w, d] of P) { z.visible = a > 0.02 && a < 0.99; z.position.set(Math.cos(w) * d * a * 1.6, 0.1 + a * d * 1.2 - a * a * 1.1, Math.sin(w) * d * a * 1.6); z.scale.setScalar(1.2 * (1 - a) + 0.05); z.rotation.y = t * 4 + w; } }); },
  animiere: lauf,
});
