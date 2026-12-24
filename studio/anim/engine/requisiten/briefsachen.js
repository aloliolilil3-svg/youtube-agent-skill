// Requisiten der Serie „Red Letter“ (107): Dornenwand, Zahnblume, Sternenkanne, Wiege, Wickelbaby, Sternengötter, Flugkatze. Eigene Entwürfe.
import { registriereRequisit } from '../registry.js';
import { grundzustand } from '../bibliothek/teile.js';
import { hellig } from '../farben.js';
const Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung });
const GZ = (min, max, standard, beschreibung) => ({ typ: 'ganzzahl', min, max, standard, beschreibung });
const W = (werte, standard, beschreibung) => ({ typ: 'wahl', werte, standard, beschreibung });
const B = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung });
const F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });
const PI = Math.PI, klemm = (x) => Math.max(0, Math.min(1, x)), sanft = (k) => { const x = klemm(k); return x * x * (3 - 2 * x); };
const feder = (k) => { const x = klemm(k); return x >= 1 ? 1 : 1 - Math.exp(-5 * x) * Math.cos(x * 9); };
const leg = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const kasten = (ctx) => (b, h, t, f, r = 0.04, e = {}) => ctx.bau.kiste(b, h, t, f, { rund: Math.min(r, b / 2.2, h / 2.2, t / 2.2), rau: 0.85, ...e });
const merke = (g, o, stell) => { Object.assign(g.userData, { k: o.offen ?? 0, offen_standard: o.offen ?? 0, zt: 0, stell }); g.userData.oeffnen = (k) => { g.userData.k = klemm(k); stell(); }; stell(); return g; };
const lauf = (g, t) => { grundzustand(g, t); g.userData.zt = t; g.userData.stell(); };

/** Blütenkopf mit Gesicht (Blick +Z), Durchmesser ≈ 0,9. laune: lieb | bissig | schlaf */
function blueten(ctx, f, laune) {
  const { THREE } = ctx, k = kasten(ctx), g = new THREE.Group(), r = {};
  for (let i = 0; i < 10; i++) { const a = (i / 10) * 2 * PI; g.add(leg(k(0.25, 0.34, 0.1, i % 2 ? hellig(f, 0.08) : f, 0.05), Math.sin(a) * 0.36, Math.cos(a) * 0.36, -0.02 + (i % 2) * 0.03, 0, 0, -a)); }
  g.add(leg(k(0.56, 0.56, 0.16, laune === 'bissig' ? hellig(f, -0.22) : '#ffd23f', 0.1), 0, 0, 0.05));
  const S = '#1d1410', zu = laune === 'schlaf'; r.auge = []; for (const v of [-1, 1]) { const a = leg(zu ? k(0.13, 0.03, 0.02, S, 0.01) : k(0.11, 0.13, 0.03, '#ffffff', 0.03), v * 0.13, 0.1, 0.14); g.add(a); r.auge.push(a); if (!zu) g.add(leg(k(0.05, 0.07, 0.02, S, 0.01), v * 0.115, 0.09, 0.163)); if (laune === 'bissig') g.add(leg(k(0.17, 0.045, 0.03, S, 0.01), v * 0.13, 0.2, 0.15, 0, 0, v * 0.45)); }
  const u = new THREE.Group(), ob = new THREE.Group(); if (laune === 'bissig') { g.add(leg(k(0.42, 0.26, 0.04, '#3a0a14', 0.05), 0, -0.12, 0.125)); for (let i = 0; i < 4; i++) { ob.add(leg(k(0.07, 0.1, 0.05, '#ffffff', 0.012), (i - 1.5) * 0.095, -0.03, 0.17, 0, 0, PI / 4)); u.add(leg(k(0.07, 0.1, 0.05, '#ffffff', 0.012), (i - 1.5) * 0.095, -0.23, 0.17, 0, 0, PI / 4)); } } else g.add(leg(k(zu ? 0.08 : 0.18, 0.045, 0.02, S, 0.015), 0, -0.1, 0.14));
  g.add(u, ob); r.u = u; r.ob = ob; g.userData.r = r; return g;
}
const beiss = (g, t, p) => { const { u, ob } = g.userData.r, q = Math.max(0, Math.sin(t * 7 + p)); u.position.y = q * 0.075; ob.position.y = -q * 0.05; };

registriereRequisit({
  name: 'zahnblume', aliase: ['tooth_flower', 'angry_flower'], groesse: 1.2,
  beschreibung: 'Blume(n) mit Gesicht, Blick +Z: „laune“ lieb, bissig (schnappt mit Zähnen) oder schlaf (Augen zu). „anzahl“ auf „breite“ × „tiefe“ verteilt, „topf“ = eine Blume im Blumentopf. Effekt „oeffnen“ 0→1 = sie schießen aus dem Boden.',
  parameter: { laune: W(['lieb', 'bissig', 'schlaf'], 'bissig', 'Gesicht'), hoehe: Z(0.15, 6, 1.1, 'Höhe (m)'), farbe: F('#ff4f7a', 'Blüte'), bunt: B(false, 'jede Blüte in anderer Farbe'), anzahl: GZ(1, 40, 1, 'Anzahl'), breite: Z(0, 20, 0, 'Breite (m)'), tiefe: Z(0, 16, 0, 'Tiefe (m)'), topf: B(false, 'im Blumentopf'), offen: Z(0, 1, 1, 'gewachsen') },
  baue(ctx, o) {
    const { THREE } = ctx, z = ctx.zufall, g = new THREE.Group(), k = kasten(ctx), L = [], FA = ['#ff4f7a', '#ffb52a', '#a45cff', '#ff7a3c', '#4fb8ff', '#ffffff'];
    for (let i = 0; i < o.anzahl; i++) { const q = new THREE.Group(), h = o.hoehe * (o.anzahl > 1 ? 0.7 + z() * 0.6 : 1), s = Math.min(1.5, 0.28 + h * 0.52), st = new THREE.Group(); q.position.set(o.anzahl > 1 ? ((i + 0.5) / o.anzahl - 0.5) * o.breite + (z() - 0.5) * 0.3 : 0, o.topf ? 0.3 : 0, o.anzahl > 1 ? (((i * 0.618) % 1) - 0.5) * o.tiefe : 0);
      const n = 4; let p = st; const gl = []; for (let j = 0; j < n; j++) { const e = new THREE.Group(); e.position.y = j ? h / n : 0; p.add(e); e.add(leg(k(0.1 * s, h / n + 0.04, 0.1 * s, j % 2 ? '#2f8a3f' : '#3da04c', 0.03), 0, h / n / 2, 0)); if (j === 1 || j === 2) { const v = j === 1 ? 1 : -1; e.add(leg(k(0.34 * s, 0.05 * s, 0.17 * s, '#4fb85c', 0.02), v * 0.2 * s, h / n * 0.6, 0, 0, 0, v * 0.45)); } gl.push(e); p = e; }
      const ko = blueten(ctx, o.bunt ? FA[i % 6] : o.farbe, o.laune); ko.scale.setScalar(s); ko.position.set(0, h / n + 0.16 * s, 0.05); p.add(ko); q.add(st); g.add(q); L.push({ q, st, gl, ko, p: z() * 6, u: o.anzahl > 1 ? z() * 0.5 : 0 }); }
    if (o.topf) { g.add(leg(k(0.42, 0.3, 0.42, '#c96a3b', 0.05), 0, 0.15, 0), leg(k(0.5, 0.09, 0.5, '#d97f4c', 0.03), 0, 0.29, 0), leg(k(0.36, 0.04, 0.36, '#4a3020', 0.01), 0, 0.33, 0)); }
    const stell = () => { const t = g.userData.zt || 0, K = g.userData.k; for (const l of L) { const w = feder((K - l.u) / Math.max(0.01, 1 - l.u - 0.02)); l.st.visible = K > l.u + 0.004; l.st.scale.setScalar(Math.max(0.001, w)); l.gl.forEach((e, i) => { e.rotation.z = Math.sin(t * 1.8 + l.p - i * 0.5) * 0.05; e.rotation.x = Math.sin(t * 1.4 + l.p) * 0.03 + (o.laune === 'schlaf' && i === 3 ? 0.5 : 0); }); if (o.laune === 'bissig') { beiss(l.ko, t, l.p); l.ko.rotation.y = Math.sin(t * 2.3 + l.p) * 0.3; } } };
    return merke(g, o, stell);
  },
  animiere: lauf,
});

registriereRequisit({
  name: 'dornenwand', aliase: ['thorn_wall', 'rose_wall'], groesse: 5,
  beschreibung: 'Riesige Wand aus Dornenranken mit wütenden Rosen, Blick +Z, Mitte = Ursprung. „wirkung“ steuert „oeffnen“ 0→1: wachsen (schießt aus dem Boden), gasse (teilt sich in der Mitte), staub (zerfällt und verschwindet), schlaf (Rosen schließen die Augen, Ranken senken sich).',
  parameter: { breite: Z(1, 40, 9, 'Breite (m)'), hoehe: Z(1, 20, 5, 'Höhe (m)'), wirkung: W(['wachsen', 'gasse', 'staub', 'schlaf'], 'wachsen', 'was „oeffnen“ macht'), spalt: Z(0.5, 6, 1.6, 'halbe Gassenbreite (m)'), farbe: F('#c81f3f', 'Rosen'), offen: Z(0, 1, 0, 'Grundzustand') },
  baue(ctx, o) {
    const { THREE } = ctx, z = ctx.zufall, g = new THREE.Group(), k = kasten(ctx), n = Math.max(3, Math.round(o.breite / 0.75)), L = [], gr = ['#1f4a2a', '#2a5f34', '#356f3c'];
    for (let i = 0; i < n; i++) { const q = new THREE.Group(), x = ((i + 0.5) / n - 0.5) * o.breite, h = o.hoehe * (0.75 + z() * 0.4), m = Math.max(4, Math.round(h / 0.62)), d = 0.34 + z() * 0.16; let px = 0; const zz = (i % 2 ? 0.35 : -0.25) + (z() - 0.5) * 0.3;
      for (let j = 0; j < m; j++) { const nx = Math.sin(j * 0.9 + i * 2.1) * 0.42, l = h / m, a = Math.atan2(nx - px, l); q.add(leg(k(d, l * 1.25, d, gr[(i + j) % 3], 0.07), (px + nx) / 2, (j + 0.5) * l, 0, 0, 0, -a)); const v = j % 2 ? 1 : -1; q.add(leg(k(0.12, 0.34, 0.12, '#d8c29a', 0.02), (px + nx) / 2 + v * d * 0.75, (j + 0.6) * l, 0.08, 0, 0, -v * 1.1), leg(k(0.1, 0.28, 0.1, '#d8c29a', 0.02), (px + nx) / 2, (j + 0.3) * l, d * 0.7, 1.2)); px = nx; }
      const R = []; for (let j = 0; j < Math.max(1, Math.round(h / 2.2)); j++) { const wach = blueten(ctx, j % 2 ? hellig(o.farbe, 0.08) : o.farbe, 'bissig'), zu = blueten(ctx, j % 2 ? hellig(o.farbe, 0.08) : o.farbe, 'schlaf'), s = 0.8 + z() * 0.45, y = Math.min(h - 0.3, 0.9 + j * 2.1 + z() * 0.7); for (const b of [wach, zu]) { b.scale.setScalar(s); b.position.set((z() - 0.5) * 0.1, y, 0.42); q.add(b); } zu.position.copy(wach.position); R.push([wach, zu, z() * 6]); }
      q.position.set(x, 0, zz); g.add(q); L.push({ q, x, z: zz, h, R, p: z() * 6, u: Math.min(0.5, Math.abs(x) / o.breite * 0.8 + z() * 0.12) }); }
    const stell = () => { const t = g.userData.zt || 0, K = g.userData.k, w = o.wirkung; for (const l of L) { const e = klemm((K - l.u) / (1 - l.u - 0.01)), s = sanft(K); l.q.visible = true; l.q.scale.set(1, 1, 1); l.q.position.set(l.x, 0, l.z); l.q.rotation.set(0, 0, Math.sin(t * 1.1 + l.p) * 0.025);
      if (w === 'wachsen') { const f = feder(e); l.q.scale.set(0.4 + 0.6 * sanft(e), Math.max(0.001, f), 0.4 + 0.6 * sanft(e)); l.q.visible = e > 0.004; }
      if (w === 'gasse') { const v = l.x >= 0 ? 1 : -1, a = Math.max(0, 1 - Math.abs(l.x) / (o.spalt * 3)); l.q.position.x += v * s * o.spalt * (0.35 + 0.65 * a); l.q.rotation.z += -v * s * 0.28 * a; }
      if (w === 'staub') { l.q.scale.set(1 - 0.5 * e, Math.max(0.001, 1 - sanft(e)), 1 - 0.5 * e); l.q.visible = e < 0.985; }
      if (w === 'schlaf') l.q.scale.y = 1 - 0.1 * s;
      const zu = (w === 'schlaf' && K > l.u) || (w === 'gasse' && K > 0.2); for (const [a, b, p] of l.R) { a.visible = !zu; b.visible = zu; beiss(a, t, p); a.rotation.y = Math.sin(t * 2 + p) * 0.25; b.rotation.x = 0.3; } } };
    return merke(g, o, stell);
  },
  animiere: lauf,
});

registriereRequisit({
  name: 'sternenkanne', aliase: ['star_watering_can'], groesse: 0.9,
  beschreibung: 'Alte Gießkanne aus Nachtblau und Gold mit kleinen Sternen (der Sammler). Tülle nach +X. Effekt „oeffnen“ 0→1 = sie kippt und Sternen-Tropfen fallen heraus; „leer“ = nichts kommt heraus.',
  parameter: { farbe: F('#3a3f8a', 'Kanne'), leer: B(false, 'leer'), offen: Z(0, 1, 0, 'gekippt') },
  baue(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), k = kasten(ctx), q = new THREE.Group(), G = '#f2b632', gm = { metall: 0.45, rau: 0.35 };
    q.add(leg(k(0.46, 0.42, 0.36, o.farbe, 0.08), 0, 0.21, 0), leg(k(0.5, 0.06, 0.4, G, 0.02, gm), 0, 0.42, 0), leg(k(0.5, 0.06, 0.4, G, 0.02, gm), 0, 0.03, 0), leg(k(0.1, 0.5, 0.1, hellig(o.farbe, 0.08), 0.03), 0.4, 0.3, 0, 0, 0, -0.75), leg(k(0.08, 0.24, 0.24, G, 0.03, gm), 0.58, 0.48, 0, 0, 0, -0.75), leg(k(0.06, 0.34, 0.08, G, 0.02, gm), -0.36, 0.26, 0), leg(k(0.18, 0.06, 0.08, G, 0.02, gm), -0.28, 0.42, 0), leg(k(0.18, 0.06, 0.08, G, 0.02, gm), -0.28, 0.1, 0));
    const sm = ctx.bau.material('#ffffff', { leuchten: 1.6, leucht_farbe: '#ffe9a8' }); for (let i = 0; i < 9; i++) q.add(leg(ctx.bau.kiste(0.04 + (i % 3) * 0.014, 0.04 + (i % 3) * 0.014, 0.014, '#ffffff', { material: sm, rund: 0.004 }), (((i * 0.618) % 1) - 0.5) * 0.38, 0.1 + ((i * 0.377) % 1) * 0.26, 0.186, 0, 0, PI / 4));
    const D = []; if (!o.leer) for (let i = 0; i < 16; i++) { const e = ctx.bau.kiste(0.045, 0.045, 0.045, '#ffffff', { material: sm, rund: 0.012 }); g.add(e); D.push([e, i / 16, ctx.zufall() - 0.5, ctx.zufall() - 0.5]); }
    g.add(q); const stell = () => { const t = g.userData.zt || 0, s = sanft(g.userData.k); q.rotation.z = -0.75 * s; for (const [e, p, a, b] of D) { const u = (t * 1.1 + p) % 1; e.visible = s > 0.6; e.position.set(0.62 + a * 0.16 + u * 0.1, 0.12 - u * u * 1.4, b * 0.16); e.rotation.set(u * 5, u * 3, 0); e.scale.setScalar(1 - u * 0.4); } }; return merke(g, o, stell);
  },
  animiere: lauf,
});

/** Baby im Strampelsack (Blick +Z, Ursprung = Po), Höhe ≈ 0,72 m. */
function baby(ctx, o) {
  const { THREE } = ctx, k = kasten(ctx), g = new THREE.Group(), H = o.haut, S = '#1d1410', ko = new THREE.Group(), r = {};
  g.add(leg(k(0.36, 0.34, 0.27, o.farbe, 0.1), 0, 0.17, 0), leg(k(0.38, 0.06, 0.29, hellig(o.farbe, 0.12), 0.02), 0, 0.31, 0)); ko.position.set(0, 0.34, 0); ko.add(leg(k(0.4, 0.37, 0.35, H, 0.09), 0, 0.18, 0), leg(k(0.13, 0.1, 0.1, o.haar, 0.03), 0, 0.4, 0.05, 0, 0, 0.3), leg(k(0.09, 0.09, 0.08, o.haar, 0.03), 0.08, 0.41, 0.02, 0, 0, -0.5));
  const ge = (b, h, f, x, y, d = 0.178) => { const e = leg(k(b, h, 0.018, f, 0.016), x, y, d); ko.add(e); return e; };
  r.auf = [-1, 1].flatMap((v) => [ge(0.09, 0.115, '#ffffff', v * 0.095, 0.2), ge(0.062, 0.085, '#5cb85a', v * 0.09, 0.195, 0.186), ge(0.032, 0.048, '#17120f', v * 0.088, 0.19, 0.194), ge(0.02, 0.022, '#ffffff', v * 0.088 + 0.012, 0.208, 0.2)]); r.zu = [-1, 1].map((v) => ge(0.095, 0.022, S, v * 0.095, 0.185)); for (const v of [-1, 1]) ge(0.06, 0.035, '#ffb3a8', v * 0.15, 0.115, 0.168);
  r.lach = ge(0.12, 0.06, '#8a2a34', 0, 0.075); r.schrei = ge(0.13, 0.1, '#8a2a34', 0, 0.075); r.klein = ge(0.05, 0.03, '#8a2a34', 0, 0.08); r.nase = ge(0.05, 0.04, hellig(H, -0.08), 0, 0.135, 0.19); g.add(ko);
  r.arme = [-1, 1].map((v) => { const a = new THREE.Group(); a.position.set(v * 0.19, 0.27, 0.04); a.add(leg(k(0.11, 0.2, 0.11, hellig(o.farbe, 0.05), 0.04), 0, -0.08, 0), leg(k(0.1, 0.09, 0.1, H, 0.04), 0, -0.2, 0)); g.add(a); return a; }); r.ko = ko; g.userData.r = r; return g;
}
const babyBild = (g, laune, wirkung, K, t) => { const r = g.userData.r, nies = wirkung === 'niesen', holt = nies && K > 0.02 && K < 0.6, los = nies && K >= 0.6; const l = los ? 'schrei' : holt ? 'klein' : laune === 'lachen' ? 'lach' : laune === 'weinen' ? 'schrei' : laune === 'schlaf' ? 'klein' : 'klein', zu = laune === 'schlaf' || laune === 'weinen' || (nies && K > 0.35 && K < 0.97) || ((t + 1.3) % 3.1) < 0.11;
  r.auf.forEach((e) => { e.visible = !zu; }); r.zu.forEach((e) => { e.visible = zu; }); r.lach.visible = l === 'lach'; r.schrei.visible = l === 'schrei'; r.klein.visible = l === 'klein'; r.ko.rotation.set(holt ? -0.45 * sanft(K / 0.6) + Math.sin(t * 40) * 0.03 : los ? 0.4 * (1 - sanft((K - 0.6) / 0.4)) : Math.sin(t * 1.6) * 0.04, Math.sin(t * 0.9) * 0.14, Math.sin(t * 1.2) * 0.06); r.nase.scale.setScalar(holt ? 1.25 + Math.sin(t * 30) * 0.25 : 1);
  const w = laune === 'weinen' || laune === 'lachen' ? 1 : 0.35; r.arme.forEach((a, i) => { const v = i ? 1 : -1, gr = wirkung === 'greifen' && i === 0 ? sanft(K) : 0; a.rotation.set(-0.7 - Math.sin(t * 6 * w + i * 2) * 0.35 * w - gr * 0.95, 0, v * (0.35 + 0.2 * w) * (1 - gr)); }); g.scale.setScalar(1 + Math.sin(t * 2.6) * 0.012); };
const BABY = { laune: W(['schlaf', 'wach', 'lachen', 'weinen'], 'wach', 'Gesicht'), wirkung: W(['greifen', 'niesen'], 'greifen', 'was „oeffnen“ macht'), haut: F('#f2c39a', 'Haut'), haar: F('#7a4a22', 'Haar'), farbe: F('#ffd98a', 'Strampler'), offen: Z(0, 1, 0, 'Grundzustand') };

registriereRequisit({
  name: 'wickelbaby', aliase: ['baby', 'baby_brother'], groesse: 0.75,
  beschreibung: 'Block-Baby im Strampelsack (0,75 m), Blick +Z, zum Halten („haende“) oder Hinsetzen. Effekt „oeffnen“ 0→1: wirkung greifen (rechtes Ärmchen streckt sich aus) oder niesen (holt Luft … hatschi).',
  parameter: BABY,
  baue(ctx, o) { const g = new ctx.THREE.Group(), b = baby(ctx, o); g.add(b); return merke(g, o, () => babyBild(b, o.laune, o.wirkung, g.userData.k, g.userData.zt || 0)); },
  animiere: lauf,
});

registriereRequisit({
  name: 'wiege', aliase: ['cradle', 'crib'], groesse: 1.3,
  beschreibung: 'Kleine Holzwiege mit Mond an der Seite, schaukelt sanft; „baby“ = das Baby sitzt darin (Blick +Z). „bau“ 0…1 = wie viel schon zusammengebaut ist (Papa schraubt). Effekt „oeffnen“ wie beim Wickelbaby.',
  parameter: { baby: B(false, 'mit Baby'), bau: Z(0, 1, 1, 'wie weit gebaut'), holz: F('#c98d55', 'Holz'), schaukeln: Z(0, 2, 1, 'Schaukeln'), ...BABY },
  baue(ctx, o) {
    const { THREE } = ctx, k = kasten(ctx), g = new THREE.Group(), q = new THREE.Group(), h = o.holz, d = hellig(h, -0.08), T = [], add = (u, ...t) => { for (const e of t) { e.visible = o.bau >= u; q.add(e); T.push(e); } };
    add(0, leg(k(1.0, 0.07, 0.58, h, 0.02), 0, 0.3, 0)); add(0.2, leg(k(0.08, 0.72, 0.62, d, 0.03), -0.52, 0.58, 0)); add(0.4, leg(k(1.0, 0.44, 0.06, h, 0.02), 0, 0.52, -0.28)); add(0.6, leg(k(1.0, 0.24, 0.06, h, 0.02), 0, 0.42, 0.28)); add(0.8, leg(k(0.08, 0.72, 0.62, d, 0.03), 0.52, 0.58, 0)); add(0.95, leg(k(0.88, 0.16, 0.48, '#ffffff', 0.05), 0, 0.42, 0), leg(k(0.2, 0.2, 0.02, '#ffd23f', 0.06), -0.2, 0.42, 0.32), leg(k(0.15, 0.17, 0.02, h, 0.05), -0.15, 0.45, 0.326), leg(k(0.08, 0.08, 0.02, '#ffd23f', 0.01), 0.2, 0.44, 0.32, 0, 0, PI / 4));
    for (const v of [-1, 1]) add(0, leg(k(0.07, 0.09, 0.8, d, 0.03), v * 0.4, 0.07, 0), leg(k(0.07, 0.24, 0.07, d, 0.02), v * 0.4, 0.19, 0)); const b = o.baby ? baby(ctx, o) : null; if (b) { b.position.set(0, 0.46, -0.02); q.add(b); } g.add(q);
    return merke(g, o, () => { const t = g.userData.zt || 0; q.rotation.z = Math.sin(t * 1.7) * 0.05 * o.schaukeln; if (b) babyBild(b, o.laune, o.wirkung, g.userData.k, t); });
  },
  animiere: lauf,
});

/** Kopf + Schultern eines Sternengottes, Höhe ≈ 1 (Kopfmitte y = 0,62). */
function gott(ctx, o) {
  const { THREE } = ctx, z = ctx.zufall, k = kasten(ctx), g = new THREE.Group(), f = o.farbe, L = [], e = { leuchten: 0.28, leucht_farbe: f, eigen: true, rau: 0.6 }, km = ctx.bau.material(f, e), kt = (b, h, t, r) => ctx.bau.kiste(b, h, t, f, { material: km, rund: r });
  g.add(leg(kt(1.25, 0.34, 0.5, 0.09), 0, 0.12, -0.04), leg(kt(0.3, 0.16, 0.3, 0.04), 0, 0.33, 0)); const ko = new THREE.Group(); ko.position.y = 0.38; ko.add(leg(kt(0.62, 0.56, 0.54, 0.09), 0, 0.28, 0));
  const lm = ctx.bau.material('#ffffff', { leuchten: 1.5, leucht_farbe: '#fff4d0', eigen: true }), st = (b, x, y, d, p) => { const q = ctx.bau.kiste(b, b, b * 0.5, '#ffffff', { material: lm, rund: b * 0.15 }); leg(q, x, y, d, 0, 0, PI / 4); p.add(q); L.push([q, z() * 6]); };
  for (let i = 0; i < 9; i++) st(0.022 + z() * 0.022, (z() - 0.5) * 1.1, 0.02 + z() * 0.22, 0.215, g); for (let i = 0; i < 7; i++) { const x = (z() - 0.5) * 0.54, y = i % 2 ? 0.45 + z() * 0.08 : 0.03 + z() * 0.05; st(0.018 + z() * 0.018, x, y, 0.275, ko); }
  const r = { am: ctx.bau.material('#ffffff', { leuchten: 1.1, leucht_farbe: '#ffffff', eigen: true }), br: [], tr: [], lo: [] }; for (const v of [-1, 1]) { const m = (b, h, x, y, d) => leg(ctx.bau.kiste(b, h, 0.02, '#ffffff', { material: r.am, rund: 0.02 }), x, y, d); ko.add(m(0.13, 0.13, v * 0.14, 0.3, 0.275), leg(k(0.055, 0.075, 0.02, '#0c1030', 0.015), v * 0.13, 0.29, 0.29)); const b = leg(k(0.17, 0.035, 0.03, hellig(f, 0.25), 0.012), v * 0.145, 0.405, 0.285); ko.add(b); r.br.push([b, v]); }
  r.mund = leg(k(0.17, 0.03, 0.02, '#0c1030', 0.012), 0, 0.13, 0.276); r.froh = new THREE.Group(); r.froh.add(leg(k(0.2, 0.075, 0.02, '#0c1030', 0.025), 0, 0.12, 0.276), leg(k(0.15, 0.022, 0.02, '#ffffff', 0.008), 0, 0.145, 0.282)); r.trau = new THREE.Group(); r.trau.add(leg(k(0.1, 0.028, 0.02, '#0c1030', 0.01), 0, 0.14, 0.276)); for (const v of [-1, 1]) r.trau.add(leg(k(0.07, 0.028, 0.02, '#0c1030', 0.01), v * 0.072, 0.122, 0.276, 0, 0, -v * 0.6)); ko.add(r.mund, r.froh, r.trau);
  const G = '#f2c14e', gm = { metall: 0.4, rau: 0.35, leuchten: 0.35, leucht_farbe: '#ffb52a' }; const pz = o.putz % 6; if (pz === 0) { ko.add(leg(k(0.66, 0.07, 0.58, G, 0.02, gm), 0, 0.58, 0)); for (let i = -2; i <= 2; i++) ko.add(leg(k(0.07, 0.17 - Math.abs(i) * 0.02, 0.07, G, 0.015, gm), i * 0.14, 0.68, 0.2)); }
  if (pz === 1) for (const v of [-1, 1]) ko.add(leg(k(0.1, 0.3, 0.1, G, 0.03, gm), v * 0.27, 0.66, 0, 0, 0, -v * 0.5)); if (pz === 2) for (let i = 0; i < 5; i++) ko.add(leg(k(0.12, 0.2 + (i % 2) * 0.12, 0.12, i % 2 ? '#ffb04a' : '#ff7a3c', 0.03, { leuchten: 0.9, leucht_farbe: '#ff8a3c' }), (i - 2) * 0.13, 0.66, 0)); if (pz === 3) { ko.add(leg(k(0.5, 0.07, 0.5, hellig(f, 0.2), 0.02), 0, 0.6, 0), leg(k(0.22, 0.22, 0.05, '#fff2b0', 0.06, { leuchten: 1, leucht_farbe: '#ffe08a' }), 0, 0.75, 0, 0, 0, PI / 4)); } if (pz === 4) for (let i = 0; i < 6; i++) ko.add(leg(k(0.2, 0.14, 0.2, '#e8eefc', 0.06), Math.cos(i) * 0.22, 0.6 + (i % 2) * 0.07, Math.sin(i) * 0.18)); if (pz === 5) for (let i = -1; i <= 1; i++) ko.add(leg(k(0.12, 0.22, 0.05, '#7de0a0', 0.03, { leuchten: 0.3, leucht_farbe: '#5ad08a' }), i * 0.16, 0.66, 0.05, 0, 0, -i * 0.5));
  if (o.loecher > 0) for (const [x, y, b, p] of [[-0.34, 0.14, 0.2, g], [0.12, 0.1, 0.15, g], [0.42, 0.2, 0.17, g], [0.23, 0.12, 0.12, ko], [-0.25, 0.42, 0.13, ko]]) { const q = new THREE.Group(), dd = p === g ? 0.222 : 0.282; q.add(k(b * 1.25, b * 1.1, 0.012, '#8a93b8', 0.03, {}), leg(k(b, b * 0.86, 0.02, '#03040c', 0.03, { rau: 1 }), 0, 0, 0.006), leg(k(b * 0.5, b * 0.45, 0.02, '#03040c', 0.02, { rau: 1 }), b * 0.5, b * 0.35, 0.004)); q.position.set(x, y, dd); q.rotation.z = x * 2; p.add(q); r.lo.push(q); }
  const wm = ctx.bau.material('#8fe0ff', { rau: 0.1, leuchten: 0.7, leucht_farbe: '#5ac8ff' }); for (let i = 0; i < 6; i++) { const q = ctx.bau.kiste(0.05, 0.075, 0.03, '#8fe0ff', { material: wm, rund: 0.015 }); ko.add(q); r.tr.push([q, i % 2 ? 1 : -1, i / 6]); } g.add(ko); r.ko = ko; r.L = L; r.km = km; r.lm = lm; r.f = new THREE.Color(f); r.gold = new THREE.Color('#ffc85a'); r.lh = o.loecher; g.userData.r = r; return g;
}
const gottBild = (g, laune, K, t, p) => { const r = g.userData.r, s = sanft(K), l = s > 0.6 ? 'froh' : laune; for (const [q, a] of r.L) q.scale.setScalar(0.6 + 0.6 * Math.abs(Math.sin(t * 1.5 + a))); r.mund.visible = l === 'ernst' || l === 'boese'; r.froh.visible = l === 'froh'; r.trau.visible = l === 'traurig'; for (const [b, v] of r.br) b.rotation.z = v * (l === 'boese' ? 0.42 : l === 'traurig' ? -0.42 : 0); for (const [q, v, a] of r.tr) { const u = (t * 0.5 + a) % 1; q.visible = l === 'traurig'; q.position.set(v * 0.14, 0.22 - u * u * 0.5, 0.3); q.scale.setScalar(u < 0.15 ? u / 0.15 + 0.01 : 1); } for (const q of r.lo) q.scale.setScalar(Math.max(0.001, r.lh * (1 - s))); r.km.emissive.copy(r.f).lerp(r.gold, s * 0.7); r.km.emissiveIntensity = 0.28 + s * 0.5; r.lm.emissiveIntensity = 1.5 + s * 1.5; r.ko.rotation.set(Math.sin(t * 0.8 + p) * 0.04, Math.sin(t * 0.55 + p) * 0.1, Math.sin(t * 0.7 + p) * 0.03); };
const GF = ['#3a4aa8', '#6a3f9e', '#2f6fa8', '#8a4a8a', '#3f8a8f', '#5a5ac8'];

registriereRequisit({
  name: 'sternengott', aliase: ['star_god'], groesse: 10,
  beschreibung: 'Ein riesiger Gott aus Nacht und Sternen: Kopf und Schultern (Höhe „hoehe“ m), Blick +Z, Ursprung = Brust unten. „loecher“ = schwarze Löcher in seinen Sternen, „laune“ boese/ernst/traurig (weint riesige Tropfen)/froh. Effekt „oeffnen“ 0→1 = die Löcher schließen sich, er leuchtet golden und lächelt.',
  parameter: { hoehe: Z(0.5, 40, 9, 'Höhe (m)'), farbe: F('#3a4aa8', 'Farbe'), putz: GZ(0, 5, 0, 'Kopfschmuck (0 Krone, 1 Hörner, 2 Flammen, 3 Mond, 4 Wolken, 5 Blätter)'), laune: W(['boese', 'ernst', 'traurig', 'froh'], 'ernst', 'Gesicht'), loecher: Z(0, 1, 0, 'Löcher'), neigung: Z(-90, 90, 0, 'nach vorn gebeugt (Grad)'), offen: Z(0, 1, 0, 'geheilt') },
  baue(ctx, o) { const g = new ctx.THREE.Group(), b = gott(ctx, o); b.scale.setScalar(o.hoehe / 1.05); b.rotation.x = (o.neigung * PI) / 180; g.add(b); return merke(g, o, () => gottBild(b, o.laune, g.userData.k, g.userData.zt || 0, 0)); },
  animiere: lauf,
});
registriereRequisit({
  name: 'himmelszwoelf', aliase: ['twelve_gods'], groesse: 20,
  beschreibung: 'Die zwölf Sternengötter schauen im Halbkreis vom Himmel herunter (Blick +Z und nach unten), jeder mit anderem Kopfschmuck. Ursprung = Mitte des Bogens. „oeffnen“ 0→1 = sie werden nacheinander geheilt und leuchten golden; „wirkung“ kommen = sie schieben sich ins Bild.',
  parameter: { anzahl: GZ(1, 12, 12, 'wie viele'), radius: Z(1, 60, 11, 'Radius des Bogens (m)'), hoehe: Z(0.5, 20, 5, 'Größe eines Gottes (m)'), laune: W(['boese', 'ernst', 'traurig', 'froh'], 'ernst', 'Gesicht'), loecher: Z(0, 1, 0, 'Löcher'), wirkung: W(['heilen', 'kommen'], 'heilen', 'was „oeffnen“ macht'), neigung: Z(-60, 90, 24, 'nach unten schauen (Grad)'), offen: Z(0, 1, 0, 'Grundzustand') },
  baue(ctx, o) {
    const g = new ctx.THREE.Group(), L = []; for (let i = 0; i < o.anzahl; i++) { const reihe = i % 2, m = o.anzahl > 1 ? i / (o.anzahl - 1) - 0.5 : 0, a = m * 2.5, b = gott(ctx, { farbe: GF[i % 6], putz: i, loecher: o.loecher }), r = o.radius * (reihe ? 1.12 : 0.86), s = (o.hoehe / 1.05) * (reihe ? 0.92 : 1.05), q = new ctx.THREE.Group(); b.scale.setScalar(s); b.rotation.x = (o.neigung * PI) / 180; q.add(b); q.position.set(Math.sin(a) * r, Math.cos(a) * r * 0.62, reihe ? -2.4 : 0); q.rotation.z = -a * 0.22; g.add(q); L.push([q, b, i, q.position.clone()]); }
    return merke(g, o, () => { const t = g.userData.zt || 0, K = g.userData.k; for (const [q, b, i, p] of L) { const u = ((i * 5) % 12) / 12 * 0.6, e = klemm((K - u) / 0.38), ko = o.wirkung === 'kommen'; gottBild(b, o.laune, ko ? 0 : e, t, i * 1.3); q.position.copy(p); q.position.y += Math.sin(t * 0.7 + i) * 0.12 + (ko ? (1 - feder(e)) * o.hoehe * 1.6 : 0); q.visible = !ko || e > 0.003; } });
  },
  animiere: lauf,
});

registriereRequisit({
  name: 'flugkatze', aliase: ['flying_cat'], groesse: 0.9,
  beschreibung: 'Graue Katze mit viel zu kleinen Flügeln und verwirrtem Gesicht, Blick +Z, schwebt auf der Stelle. Effekt „oeffnen“ 0→1 = sie hebt ab (bis „hoehe“ m).',
  parameter: { fell: F('#8f96a8', 'Fell'), hoehe: Z(0, 12, 2, 'Flughöhe (m)'), offen: Z(0, 1, 0, 'in der Luft') },
  baue(ctx, o) {
    const { THREE } = ctx, k = kasten(ctx), g = new THREE.Group(), q = new THREE.Group(), f = o.fell, h = hellig(f, 0.18), S = '#1d1410', Bn = [], Fl = []; q.add(leg(k(0.34, 0.3, 0.6, f, 0.09), 0, 0.36, -0.1), leg(k(0.24, 0.2, 0.05, h, 0.04), 0, 0.33, 0.2)); const ko = new THREE.Group(); ko.position.set(0, 0.58, 0.26); ko.add(leg(k(0.46, 0.38, 0.36, f, 0.09), 0, 0, 0), leg(k(0.2, 0.12, 0.05, h, 0.03), 0, -0.09, 0.185), leg(k(0.05, 0.04, 0.03, '#ff8a9a', 0.01), 0, -0.045, 0.21));
    for (const v of [-1, 1]) { ko.add(leg(k(0.13, 0.16, 0.08, f, 0.02), v * 0.16, 0.22, 0, 0, 0, v * -0.2), leg(k(0.12, 0.14, 0.02, '#ffffff', 0.03), v * 0.12, 0.05, 0.182), leg(k(0.04, 0.06, 0.02, S, 0.01), v * 0.12 + 0.012 * v, 0.055, 0.193)); for (const z of [0.08, -0.3]) { const b = leg(k(0.11, 0.24, 0.11, h, 0.04), v * 0.11, 0.12, z); q.add(b); Bn.push([b, v * z]); } const w = new THREE.Group(); w.position.set(v * 0.17, 0.5, -0.05); for (let i = 0; i < 3; i++) w.add(leg(k(0.11, 0.05, 0.22 - i * 0.04, '#ffffff', 0.02), v * (0.06 + i * 0.09), 0.02 * i, 0)); q.add(w); Fl.push([w, v]); }
    ko.add(leg(k(0.07, 0.05, 0.02, '#8a2a34', 0.02), 0, -0.13, 0.215)); const sw = leg(k(0.08, 0.42, 0.08, f, 0.03), 0, 0.55, -0.42, -0.4); q.add(ko, sw); g.add(q);
    return merke(g, o, () => { const t = g.userData.zt || 0, s = sanft(g.userData.k); q.position.y = s * (o.hoehe + Math.sin(t * 2.4) * 0.12); q.rotation.z = Math.sin(t * 1.9) * 0.12 * s; for (const [w, v] of Fl) w.rotation.z = v * (0.2 + Math.sin(t * (8 + s * 26)) * (0.15 + s * 0.55)); Bn.forEach(([b], i) => { b.rotation.x = s * Math.sin(t * 9 + i * 1.6) * 0.55; }); ko.rotation.z = Math.sin(t * 1.4) * 0.1; sw.rotation.z = Math.sin(t * 3) * 0.3; });
  },
  animiere: lauf,
});
