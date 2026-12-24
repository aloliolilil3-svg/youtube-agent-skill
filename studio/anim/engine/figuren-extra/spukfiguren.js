// (Dateiname mit „s“: muss nach kleidung.js geladen werden, damit „anheften“ mitkommt.)
// Figuren und Zubehör für Gruselgeschichten (Film 095 „Never Whistle“, überall nutzbar): der „Pfeifer“ (über drei Meter groß, dünn, langer
// Flickenmantel, Schlapphut, hohle Augen, lange Finger) – unheimlich, aber am Ende der Gute; dazu Mundpflaster, Zahnlücke, neue Zähne und
// Schlafmütze. Eigene Entwürfe, frei nach alten südamerikanischen Sagen vom nächtlichen Pfeifer – kein Film-/Spiel-Vorbild.
import { registriereAccessoire, registriereAusdruck, registriereKoerper, hole } from '../registry.js';
import { kiste, kugel, zylinder, material, torus } from '../bau.js';
import { hellig } from '../farben.js';

const PI = Math.PI, mensch = () => hole('koerper', 'mensch');
const acc = (name, ort, beschreibung, teile) => registriereAccessoire({ name, ort, beschreibung, ...teile });
const leg = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const G = (c, ...t) => { const g = new c.THREE.Group(); g.add(...t); return g; };
const heft = (o, wo, rock) => { o.userData.anheften = wo; if (rock) o.userData.rock = true; return o; };
const wurf = (n) => { let s = n * 7919 + 17; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };

// ---------------------------------------------------------------- Körper
function langMasse(a) {
  const g = typeof a.groesse === 'number' ? a.groesse : 1;
  const m = { skala: g, kopfSkala: 1.08 * g, bein: { b: 0.2 * g, l: 1.5 * g, t: 0.24 * g, x: 0.14 * g }, huefte: 1.5 * g, torso: { b: 0.64 * g, h: 1.02 * g, t: 0.36 * g }, arm: { b: 0.17 * g, l: 1.42 * g, t: 0.19 * g }, kopf: { b: 0.58 * g, h: 0.68 * g, t: 0.54 * g } };
  m.arm.x = m.torso.b / 2 + m.arm.b / 2 + 0.005 * g; m.arm.y = m.torso.h - 0.04 * g; m.kopf.hals = m.torso.h + 0.05 * g;
  m.kopfMitte = m.huefte + m.kopf.hals + m.kopf.h / 2 + 0.01 * g; m.hoehe = m.huefte + m.kopf.hals + m.kopf.h + 0.01 * g; m.augen = m.kopfMitte + 0.02 * g; m.brust = m.huefte + m.torso.h * 0.62;
  m.breite = m.torso.b + 2 * m.arm.b; m.schritt = 1.0 * g; m.reichweite = m.arm.l + 0.3 * g; return m;
}
registriereKoerper({
  name: 'pfeifer', aliase: ['whistler', 'langer_mann'],
  beschreibung: 'Über drei Meter große, dünne Gruselgestalt mit langen Beinen und Armen (Mensch-Gelenke: alle Aktionen, Ausdrücke, Kleider möglich). Dazu passen die Accessoires hohlaugen/hohlaugen_sanft, schlapphut, pfeifermantel/pfeifermantel_offen, langfinger.',
  parameter: { ...mensch().parameter }, masse: langMasse,
  baue: (ctx, a) => mensch().baue(ctx, { ...a, _masse: langMasse(a) }),
});

// ---------------------------------------------------------------- Gesichts-Zusätze (512 × 512, Augen bei 256 ± 92 / 236, Mund bei 352)
const hohl = (gross, glanz, hoch = 1) => (x, P) => {
  const zu = ['bogen', 'zu', 'kneifen', 'herz', 'stern', 'x', 'spirale'].includes(P.augen);
  for (const s of [-1, 1]) {
    const cx = 256 + s * 92 + 36 * (P.seitenblick || 0), cy = 236, off = Math.max(0.08, Math.min(1.15, P.auge_offen)), g = x.createRadialGradient(cx, cy, 20, cx, cy, 92);
    g.addColorStop(0, 'rgba(38,24,60,0.62)'); g.addColorStop(1, 'rgba(38,24,60,0)'); x.fillStyle = g; x.beginPath(); x.ellipse(cx, cy, 88 * gross, 96 * gross * hoch, 0, 0, 7); x.fill(); if (zu) continue;
    x.fillStyle = '#08050f'; x.beginPath(); x.ellipse(cx, cy, 50 * gross, 62 * gross * hoch * (hoch > 1 ? 0.75 + 0.25 * off : off), 0, 0, 7); x.fill();
    const bx = cx + P.blick_x * 18, by = cy - P.blick_y * 18 * off; x.fillStyle = glanz > 0.6 ? '#ffe9b8' : '#ffffff'; x.globalAlpha = 0.95; x.beginPath(); x.arc(bx, by, (glanz > 0.6 ? 19 : 9) * Math.min(1, off * 1.2), 0, 7); x.fill();
    if (glanz > 0.6) { x.beginPath(); x.arc(bx - 17, by + 22 * off, 7, 0, 7); x.fill(); } x.globalAlpha = 1;
  }
};
acc('hohlaugen', 'gesicht', 'Tiefe schwarze Augenhöhlen mit winzigem Lichtpunkt (unheimlich).', { zeichne: hohl(1.22, 0.3, 1.24) });
acc('hohlaugen_sanft', 'gesicht', 'Große schwarze Augen mit warmem, großem Lichtpunkt (dieselbe Figur, aber gütig).', { zeichne: hohl(1.14, 1) });
acc('mundpflaster', 'gesicht', 'Zwei gekreuzte Pflaster über dem Mund (niemand darf pfeifen/reden).', { zeichne: (x) => {
  for (const w of [0.42, -0.42]) { x.save(); x.translate(256, 356); x.rotate(w); x.fillStyle = '#f3cf9e'; x.strokeStyle = '#b98455'; x.lineWidth = 6; x.beginPath(); x.roundRect(-98, -25, 196, 50, 22); x.fill(); x.stroke(); x.fillStyle = '#fbe6c6'; x.fillRect(-32, -20, 64, 40); x.fillStyle = '#c99a6a'; for (const X of [-78, -60, 60, 78]) for (const Y of [-9, 9]) { x.beginPath(); x.arc(X, Y, 3.6, 0, 7); x.fill(); } x.restore(); }
} });
const zahn = (x, P) => { const bw = Math.max(70, 118 * P.mund_breite * 0.95), h = 34 + 26 * P.mund_offen; return { cx: 256 + P.mund_schief * 22 + 20 * (P.seitenblick || 0), bw, h, y: 352 - h / 2 + 8 }; };
acc('zahnluecke', 'gesicht', 'Die zwei oberen Schneidezähne fehlen (sichtbar beim Lachen und beim Ausdruck „zahngrinsen“).', { zeichne: (x, P) => {
  if (P.mund_form === 'zaehne') { const z = zahn(x, P); x.fillStyle = '#5a1a24'; x.beginPath(); x.roundRect(z.cx - z.bw * 0.2, z.y + 2, z.bw * 0.4, z.h * 0.52, 5); x.fill(); x.lineWidth = 4; x.strokeStyle = '#2b1d14'; x.stroke(); }
  else if (P.mund_form === 'normal' && P.mund_offen > 0.24 && P.mund_kurve > 0.15) { const cy = 352, c = P.mund_kurve; x.fillStyle = '#5a1a24'; x.fillRect(238 + P.mund_schief * 22, cy + c * 5, 38, 17 + 5 * P.mund_offen); }
} });
acc('neue_zaehne', 'gesicht', 'Zwei riesige, blitzende neue Schneidezähne (Hasenzähne).', { zeichne: (x, P) => {
  const cx = 256, y = P.mund_form === 'zaehne' ? 340 : 352 + 8 * P.mund_kurve; x.fillStyle = '#ffffff'; x.strokeStyle = '#2b1d14'; x.lineWidth = 5; for (const s of [-1, 1]) { x.beginPath(); x.roundRect(cx + (s < 0 ? -39 : 1), y, 38, 58, 8); x.fill(); x.stroke(); }
  x.fillStyle = '#ffffff'; x.beginPath(); const X = cx + 58, Y = y + 4; for (let i = 0; i < 8; i++) { const r = i % 2 ? 6 : 24, a = (i * PI) / 4 - PI / 2; if (i) x.lineTo(X + Math.cos(a) * r, Y + Math.sin(a) * r); else x.moveTo(X + Math.cos(a) * r, Y + Math.sin(a) * r); } x.closePath(); x.fill();
} });

// ---------------------------------------------------------------- Kleidung des Pfeifers
const STOFF = '#41365a', DUNKEL = '#2b2340', FLICK = ['#5f3f72', '#2a6466', '#94682c', '#7a3146', '#41592f', '#3b4c80'], NAHT = '#a99a7e';
function flicken(c, r, b, h, d, x, y, z, ry = 0) { const f = FLICK[Math.floor(r() * FLICK.length)], w = (r() - 0.5) * 0.4, t = [leg(kiste(b, h, d, f, { rund: 0.012, rau: 0.95 }), 0, 0, 0)]; for (const s of [-1, 1]) { t.push(leg(kiste(b * 0.86, 0.014, d + 0.006, NAHT, { rau: 0.9 }), 0, s * h * 0.42, 0), leg(kiste(0.014, h * 0.86, d + 0.006, NAHT, { rau: 0.9 }), s * b * 0.42, 0, 0)); } return leg(G(c, ...t), x, y, z, 0, ry, w); }
function mantelRest(c, o, r) {
  const m = o.masse, s = m.skala, T = m.torso, a = m.arm, st = material(STOFF, { rau: 0.95 }), du = material(DUNKEL, { rau: 0.95 }), t = [];
  t.push(leg(kiste(T.b + 0.12 * s, T.h + 0.02 * s, T.t * 0.62, STOFF, { rund: 0.05 * s, material: st }), 0, T.h * 0.5, -T.t * 0.24));
  // hoher Kragen
  t.push(leg(kiste(T.b * 1.04, 0.42 * s, 0.07 * s, DUNKEL, { rund: 0.03 * s, material: du }), 0, T.h + 0.13 * s, -T.t * 0.6, -0.16)); for (const x of [-1, 1]) t.push(leg(kiste(0.07 * s, 0.36 * s, 0.34 * s, DUNKEL, { rund: 0.03 * s, material: du }), x * T.b * 0.53, T.h + 0.1 * s, -T.t * 0.2, 0, 0, x * -0.2));
  // Ärmel mit zerfransten Aufschlägen
  for (const [x, wo] of [[-1, 'arm_r'], [1, 'arm_l']]) { const L = a.l * 0.8, A = [leg(kiste(a.b + 0.1 * s, L, a.t + 0.1 * s, STOFF, { rund: 0.04 * s, material: st }), 0, 0.05 * s - L / 2, 0), leg(kiste(a.b + 0.2 * s, 0.22 * s, a.t + 0.2 * s, DUNKEL, { rund: 0.04 * s, material: du }), 0, 0.08 * s - L, 0)]; for (let i = 0; i < 5; i++) A.push(leg(kiste(0.07 * s, (0.1 + r() * 0.12) * s, 0.03 * s, DUNKEL, { material: du }), (i - 2) * 0.08 * s, -0.05 * s - L, (a.t / 2 + 0.09 * s) * (i % 2 ? 1 : -1))); A.push(flicken(c, r, 0.17 * s, 0.19 * s, 0.02 * s, x * 0.02 * s, -L * (0.35 + r() * 0.25), a.t / 2 + 0.055 * s)); t.push(heft(G(c, ...A), wo)); }
  return t;
}
function schoesse(c, o, r, vorne) {
  const m = o.masse, s = m.skala, T = m.torso, st = material(STOFF, { rau: 0.95 }), du = material(DUNKEL, { rau: 0.95 }), t = [], n = 12;
  for (let i = 0; i < n; i++) { const w = (i / n) * 2 * PI, cz = Math.cos(w); if (!vorne && cz > 0.35) continue; const L = m.bein.l * (0.8 + r() * 0.14), X = Math.sin(w) * (T.b / 2 + 0.05 * s), Z = cz * (T.t / 2 + 0.05 * s), b = Math.abs(cz) > 0.7 ? 0.27 * s : 0.25 * s; const q = leg(kiste(b, L, 0.055 * s, STOFF, { rund: 0.015 * s, material: i % 3 === 1 ? du : st }), X, 0.06 * s - L / 2, Z, cz * -0.085, w, Math.sin(w) * 0.085); t.push(q); if (vorne && cz > 0.2 && r() < 0.75) t.push(flicken(c, r, 0.17 * s, 0.2 * s, 0.02 * s, X * 1.12, -L * (0.25 + r() * 0.45), Z + 0.12 * s, w)); }
  return heft(G(c, ...t), 'becken', true);
}
acc('pfeifermantel', 'koerper', 'Langer, geschlossener Flickenmantel des Pfeifers: hoher Kragen, Knöpfe, bunte Flicken, zerfranste Säume, vorn eine rätselhafte Beule.', { baue: (c, o) => {
  const r = wurf(5), m = o.masse, s = m.skala, T = m.torso, t = mantelRest(c, o, r), st = material(STOFF, { rau: 0.95 });
  t.push(leg(kiste(T.b + 0.12 * s, T.h * 0.98, T.t * 0.62, STOFF, { rund: 0.06 * s, material: st }), 0, T.h * 0.49, T.t * 0.3), leg(kiste(T.b * 0.86, T.h * 0.56, 0.16 * s, STOFF, { rund: 0.07 * s, material: st }), 0, T.h * 0.42, T.t * 0.62), leg(kiste(0.025 * s, T.h * 0.96, 0.02 * s, DUNKEL), 0, T.h * 0.49, T.t * 0.64 + 0.085 * s));
  for (let i = 0; i < 5; i++) t.push(leg(zylinder(0.034 * s, 0.034 * s, 0.03 * s, '#d9a53a', { segmente: 14, metall: 0.5, rau: 0.35 }), 0.055 * s, T.h * (0.88 - i * 0.18), T.t * 0.64 + (i > 0 && i < 4 ? 0.09 : 0.02) * s, PI / 2));
  t.push(flicken(c, r, 0.2 * s, 0.22 * s, 0.02 * s, -0.19 * s, T.h * 0.68, T.t * 0.62 + 0.04 * s), flicken(c, r, 0.17 * s, 0.17 * s, 0.02 * s, 0.2 * s, T.h * 0.4, T.t * 0.64 + 0.085 * s), flicken(c, r, 0.16 * s, 0.2 * s, 0.02 * s, -0.2 * s, T.h * 0.2, T.t * 0.64 + 0.085 * s), schoesse(c, o, r, true));
  return G(c, ...t);
} });
/** schlafendes Mini-Kind in einer Innentasche: Tasche, Decke, Kopf mit geschlossenen Augen, Schlafmütze oder Haare, Ringelsocken. */
function taschenkind(c, r, s, i) {
  const { THREE } = c, haut = ['#f6d2b0', '#8a5a3a', '#d9a274', '#f3c6a0', '#5f3d28', '#e8b98e'][i % 6], muetze = ['#e0403a', '#2f8ad0', '#54a83f', '#c55ad0', '#f0a42e', '#3ec1b0'][i % 6], haar = ['#5a3920', '#1f1a18', '#d9a53a', '#a2401f', '#2b2018', '#e8c46a'][i % 6], t = [];
  t.push(leg(kiste(0.27 * s, 0.25 * s, 0.2 * s, haut, { rund: 0.05 * s, rau: 0.6 }), 0, 0.2 * s, 0.05 * s, 0, 0, (r() - 0.5) * 0.35));
  const k = t[0], w = document.createElement('canvas'); w.width = w.height = 128; const x = w.getContext('2d'); x.strokeStyle = '#2b1d14'; x.lineWidth = 7; x.lineCap = 'round'; for (const q of [-1, 1]) { x.beginPath(); x.arc(64 + q * 27, 54, 14, 0.4, PI - 0.4); x.stroke(); } x.lineWidth = 6; x.beginPath(); if (i % 3) x.arc(64, 82, 10, 0.3, PI - 0.3); else x.arc(64, 90, 7, 0, 7); x.stroke(); x.fillStyle = 'rgba(255,110,110,0.45)'; for (const q of [-1, 1]) { x.beginPath(); x.arc(64 + q * 42, 78, 11, 0, 7); x.fill(); }
  const tx = new THREE.CanvasTexture(w); tx.colorSpace = THREE.SRGBColorSpace; const ge = new THREE.Mesh(new THREE.PlaneGeometry(0.24 * s, 0.23 * s), new THREE.MeshStandardMaterial({ map: tx, transparent: true, roughness: 0.7, depthWrite: false })); ge.position.z = 0.102 * s; ge.renderOrder = 2; k.add(ge);
  if (i % 2) { k.add(leg(kiste(0.3 * s, 0.09 * s, 0.23 * s, muetze, { rund: 0.03 * s }), 0, 0.12 * s, 0), leg(kiste(0.2 * s, 0.1 * s, 0.16 * s, muetze, { rund: 0.03 * s }), 0.03 * s, 0.19 * s, 0, 0, 0, -0.3), leg(kiste(0.11 * s, 0.1 * s, 0.1 * s, muetze, { rund: 0.03 * s }), 0.12 * s, 0.22 * s, 0, 0, 0, -0.9), leg(kugel(0.045 * s, '#ffffff', { detail: 1 }), 0.19 * s, 0.19 * s, 0)); } else k.add(leg(kiste(0.3 * s, 0.1 * s, 0.23 * s, haar, { rund: 0.03 * s }), 0, 0.11 * s, -0.005 * s), leg(kiste(0.3 * s, 0.2 * s, 0.07 * s, haar, { rund: 0.02 * s }), 0, 0.04 * s, -0.1 * s));
  const f = ['#7f4f96', '#2f8a8a', '#c98a2e', '#a23a55', '#54783f', '#4a63a8'][(i * 5 + 2) % 6]; t.push(leg(kiste(0.38 * s, 0.3 * s, 0.13 * s, f, { rund: 0.03 * s, rau: 0.95 }), 0, -0.04 * s, 0.07 * s), leg(kiste(0.4 * s, 0.05 * s, 0.15 * s, hellig(f, 0.18), { rund: 0.02 * s, rau: 0.95 }), 0, 0.1 * s, 0.07 * s));
  for (const q of [-1, 1]) for (let j = 0; j < 3; j++) t.push(leg(kiste(0.08 * s, 0.045 * s, (j === 2 ? 0.13 : 0.08) * s, j % 2 ? '#ffffff' : muetze, { rund: 0.012 * s }), q * 0.075 * s, (-0.21 - j * 0.042) * s, (0.06 + (j === 2 ? 0.03 : 0)) * s));
  return G(c, ...t);
}
acc('pfeifermantel_offen', 'koerper', 'Der Flickenmantel weit geöffnet: innen warmes, goldenes Futter mit vielen Taschen, in jeder schläft ein vermisstes Kind (Schlafmützen, Ringelsocken). Passt nur zum Körper „pfeifer“.', { baue: (c, o) => {
  const r = wurf(11), m = o.masse, s = m.skala, T = m.torso, t = mantelRest(c, o, r), H = T.h + m.bein.l * 0.72, futter = material('#d98f3c', { rau: 0.9, leuchten: 0.28, leucht_farbe: '#ffb04a' }), st = material(STOFF, { rau: 0.95 }); let n = 0;
  t.push(leg(kiste(T.b + 0.04 * s, T.h, 0.05 * s, '#d98f3c', { rund: 0.02 * s, material: futter }), 0, T.h * 0.5, T.t * 0.5 + 0.02 * s));
  for (const x of [-1, 1]) {
    const B = 1.08 * s, fl = [leg(kiste(B, H, 0.05 * s, '#d98f3c', { rund: 0.02 * s, material: futter }), 0, 0, 0), leg(kiste(B + 0.09 * s, H + 0.09 * s, 0.05 * s, STOFF, { rund: 0.02 * s, material: st }), 0, 0, -0.045 * s)];
    for (let i = 0; i < 7; i++) fl.push(leg(kiste(0.13 * s, (0.1 + r() * 0.14) * s, 0.04 * s, STOFF, { material: st }), (i - 3) * 0.16 * s, -H / 2 - 0.08 * s, -0.045 * s));
    for (let i = 1; i < 6; i++) fl.push(leg(kiste(B * 0.96, 0.014 * s, 0.056 * s, '#ffd58a'), 0, -H / 2 + (H * i) / 6, 0.002)); fl.push(leg(kiste(0.014 * s, H * 0.96, 0.056 * s, '#ffd58a'), 0, 0, 0.002));
    for (let ze = 0; ze < 3; ze++) for (const sp of [-1, 1]) fl.push(leg(taschenkind(c, r, s * 1.12, n++), sp * 0.27 * s, H / 2 - (0.42 + ze * 0.66) * s, 0.03 * s));
    const fg = G(c, ...fl); leg(fg, x * (T.b / 2 + B / 2 + 0.0 * s), T.h - H / 2 + 0.02 * s, T.t * 0.42, 0, x * -0.2, x * 0.05); t.push(fg);
  }
  t.push(leg(taschenkind(c, r, s * 1.15, 14), 0, T.h * 0.24, T.t * 0.5 + 0.05 * s)); t.push(schoesse(c, o, r, false)); return G(c, ...t);
} });
acc('schlapphut', 'kopf', 'Riesiger Schlapphut mit breiter, hängender Krempe und eingedrückter Krone (der Pfeifer).', { baue: (c, o) => {
  const k = o.kopf, s = c.skala, y = k.mitte + k.h / 2, f = '#2a2040', m = material(f, { rau: 0.95 }), t = [];
  t.push(leg(zylinder(k.b * 0.98, k.b * 1.06, 0.05 * s, f, { segmente: 28, material: m }), 0, 0, 0), leg(zylinder(k.b * 1.05, k.b * 1.36, 0.1 * s, f, { segmente: 28, material: m }), 0, -0.05 * s, 0), leg(zylinder(k.b * 0.6, k.b * 0.68, 0.3 * s, f, { segmente: 20, material: m }), 0, 0.15 * s, 0));
  t.push(leg(kiste(k.b * 0.42, 0.14 * s, k.b * 0.98, f, { rund: 0.06 * s, material: m }), -k.b * 0.29, 0.31 * s, 0, 0.05, 0, 0.2), leg(kiste(k.b * 0.42, 0.14 * s, k.b * 0.94, f, { rund: 0.06 * s, material: m }), k.b * 0.29, 0.29 * s, 0, 0.05, 0, -0.24), leg(zylinder(k.b * 0.695, k.b * 0.7, 0.085 * s, '#7d2f49', { segmente: 20, rau: 0.9 }), 0, 0.075 * s, 0), flicken(c, wurf(3), 0.15 * s, 0.13 * s, 0.03 * s, -0.13 * s, 0.2 * s, k.b * 0.635));
  return leg(G(c, ...t), 0, y - 0.02 * s, 0.01, -0.07, 0, 0.08);
} });
acc('langfinger', 'koerper', 'Sehr lange, dünne Finger an beiden Händen (Gruselgestalten).', { baue: (c, o) => {
  const m = o.masse, s = m.skala, a = m.arm, f = '#cbc4bb', t = []; for (const [x, wo] of [[-1, 'arm_r'], [1, 'arm_l']]) { const F = [leg(kiste(a.b + 0.03 * s, 0.17 * s, a.t + 0.01 * s, f, { rund: 0.03 * s }), 0, -a.l + 0.06 * s, 0)]; for (let i = 0; i < 4; i++) { const w = (i - 1.5) * 0.1; F.push(leg(kiste(0.036 * s, 0.24 * s, 0.042 * s, f, { rund: 0.012 * s }), (i - 1.5) * 0.05 * s, -a.l - 0.13 * s, 0.01 * s, 0, 0, w), leg(kiste(0.03 * s, 0.2 * s, 0.036 * s, hellig(f, -0.08), { rund: 0.01 * s }), (i - 1.5) * 0.083 * s, -a.l - 0.33 * s, 0.03 * s, -0.22, 0, w)); } F.push(leg(kiste(0.04 * s, 0.2 * s, 0.045 * s, f, { rund: 0.012 * s }), -x * 0.12 * s, -a.l - 0.03 * s, 0.04 * s, 0, 0, -x * 0.5)); t.push(heft(G(c, ...F), wo)); } return G(c, ...t);
} });
acc('nachtmuetze', 'kopf', 'Schlafmütze mit Bommel, hängt zur Seite (Farbe: extra_farbe).', { baue: (c, o) => {
  const k = o.kopf, s = c.skala, y = k.mitte + k.h / 2, f = o.farbe, m = material(f, { rau: 0.95 });
  return G(c, leg(kiste(k.b + 0.08 * s, 0.13 * s, k.t + 0.08 * s, '#ffffff', { rund: 0.05 * s, rau: 1 }), 0, y - 0.05 * s, 0), leg(kiste(k.b * 0.92, 0.16 * s, k.t * 0.92, f, { rund: 0.05 * s, material: m }), 0, y + 0.07 * s, 0), leg(kiste(k.b * 0.66, 0.16 * s, k.t * 0.66, f, { rund: 0.05 * s, material: m }), 0.05 * s, y + 0.2 * s, 0, 0, 0, -0.35), leg(kiste(k.b * 0.42, 0.18 * s, k.t * 0.42, f, { rund: 0.04 * s, material: m }), 0.17 * s, y + 0.27 * s, 0, 0, 0, -1.1), leg(kiste(k.b * 0.26, 0.2 * s, k.t * 0.28, f, { rund: 0.03 * s, material: m }), 0.31 * s, y + 0.2 * s, 0, 0, 0, -2.4), leg(kugel(0.07 * s, '#ffffff', { detail: 2, rau: 1 }), 0.38 * s, y + 0.08 * s, 0));
} });

// ---------------------------------------------------------------- Ausdrücke
const A = (name, beschreibung, werte, aliase) => registriereAusdruck({ name, beschreibung, werte, aliase });
A('pfeifen', 'Pfeift: gespitzter kleiner Mund, Backen aufgeblasen, Augen offen.', { auge_offen: 1.0, braue_hoehe: 0.45, mund_form: 'o', mund_offen: 0.12, mund_breite: 0.35, wangen: 0.75 }, ['whistling']);
A('pfeifen_stark', 'Pfeift mit ganzer Kraft: Brauen böse, gespitzter Mund, rote Backen.', { auge_offen: 0.8, braue_winkel: -0.9, braue_hoehe: -0.25, braue_dicke: 1.3, mund_form: 'o', mund_offen: 0.2, mund_breite: 0.4, wangen: 0.9 }, ['power_whistle']);
A('zahngrinsen', 'Breites Grinsen mit allen Zähnen (zeigt die Zahnlücke).', { auge_offen: 1.1, auge_groesse: 1.08, braue_hoehe: 0.55, mund_form: 'zaehne', mund_kurve: 0.8, mund_offen: 0.62, mund_breite: 1.3, wangen: 0.65 }, ['toothy_grin']);
A('leer', 'Starrt ausdruckslos (unheimlich): kleiner, runder, dunkler Mund wie beim Pfeifen, keine Wangen, Blick geradeaus.', { auge_offen: 1.1, glanz: 0.2, mund_form: 'o', mund_offen: 0.14, mund_breite: 0.34, wangen: 0 }, ['blank_stare']);
void torus;
