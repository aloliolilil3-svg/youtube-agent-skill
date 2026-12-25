// Malt (320): gleicher Takt und gleiche einfache Art wie gebiss.js (1. Beispiel des Besitzers). Der Ring ist grau; jeder Treffer malt ein Stück in der Farbe des gefressenen Balls an.
// Ist der Ring ganz bunt, dreht er sich einen Takt lang, dann platzt er in seine bunten Stücke, ein neuer Ring zeichnet sich, und der erste Ball springt heraus (Schleife). Nichts lenkt die Bälle.
import * as K from './kern.js';
import { TAKT, schlagzeit, kiefer, koerper, echt } from './biss.js';
const { MX, MY, R, TAU, klemm, lerp, glatt, raus, zwischen, rgba, mix, ell, fuell, zieh, schein } = K;
export const VOLL = 18, CY = MY, M = 0.80, BR = 236, HO = 196, R0 = 21, KAP = 7, AB = 0.42, rest = 2 * TAKT + 0.45, tempo = [220, 380], spaet = 43, lang = 60;
export const eigen = true; export let WURF = [1, 0, 277, -278], dauer = 44; export const setze = (s) => { WURF = s; };
// Der erste Ball springt AB Sekunden vor dem Anfang aus dem Mundwinkel: [Seite, Höhe, Tempo x, Tempo y]. So passt das Ende genau an den Anfang.
const bahn = (u) => [WURF[0] * (BR * M + 12) + WURF[2] * u, WURF[1] + WURF[3] * u + 85 * u * u];
const kuppel = (() => { const p = []; for (let i = 0; i <= 28; i++) { const a = Math.PI + Math.PI * i / 28, x = Math.cos(a), y = Math.sin(a); p.push([Math.sign(x) * Math.abs(x) ** 0.97 * BR, -30 + Math.sign(y) * Math.abs(y) ** 0.97 * (HO - 30)]); } return [[-BR + 8, 0], ...p, [BR - 8, 0]]; })();
const spalt = (k) => lerp(140, 1.2, k), AU = [80, -152, 54], FU = [96, 158, 40], kreis = (r) => Array.from({ length: 14 }, (_, i) => [r * Math.cos(TAU * i / 14), r * Math.sin(TAU * i / 14)]); // Augen und Füße sind auch hart
export function neu() {
  const w = K.neueWelt({ farben: ['#ffd23a', '#ff7a2a', '#36c8ff', '#5aec6a', '#ff5aa8', '#b478ff'], bunt: [], samen: Math.abs(Math.round(WURF[2] * 31 + WURF[3] * 7 + WURF[1])) + 3, g: 170, prallRing: 0.98, prallMaul: 0.94, fr: 0, radius: R0, voll: null, raus: [], zahl: VOLL, hell: 0, zorn: 1, mass: M, neuring: 1});
  for (const [k, e] of [['oben', 1], ['unten', -1]]) { w[k] = koerper(kuppel.map(([x, y]) => [e * x * M, e * y * M])); w[k].weit = 300 * M; }
  w.buckel = [[-AU[0], AU[1], AU[2], 'oben'], [AU[0], AU[1], AU[2], 'oben'], [-FU[0], FU[1], FU[2], 'unten'], [FU[0], FU[1], FU[2], 'unten']].map(([x, y, r, k]) => ({ y0: y, k, ...koerper(kreis(r * M)), weit: r * M + 2, x: MX + x * M }));
  w.k = kiefer(0); w.oben.y = CY - spalt(w.k); w.unten.y = CY + spalt(w.k);
  const [x, y] = bahn(AB), q = w.neu(MX + x, MY + y, WURF[2], WURF[3] + 170 * AB, 0); q.dreh = 0; for (let i = 24; i > 0; i--) { const [a, b] = bahn(AB - i / 60); q.spur.push(MX + a, MY + b); } return w;
}
export function schritt(w, dt) {
  const t = w.t, t1 = t + dt, um = (x) => t <= x && x < t1, V = w.voll ?? 1e9, L = w.leer ?? 1e9, E = L + rest, g = w.ring; // V Zähler auf 0, L Kreis platzt, E Ende
  const s0 = spalt(kiefer(t)), s1 = spalt(kiefer(t1)); w.k = kiefer(t1); w.oben.y = CY - s1; w.unten.y = CY + s1; w.oben.vy = -(s1 - s0) / dt; w.unten.vy = (s1 - s0) / dt;
    const kk = Math.round((t - 0.65) / TAKT);
  if (kk >= 0 && um(schlagzeit(kk))) {
    const platzt = w.voll !== null && w.leer === undefined, drin = t > L ? [] : w.b.filter((q) => Math.abs(q.x - MX) < M * BR + 8 && Math.abs(q.y - CY) < q.r + 14); if (!platzt && t < L) (w.bisse ||= []).push([+t.toFixed(2), drin.length, w.b.length]);
    if (platzt) { w.leer = +schlagzeit(kk).toFixed(4); w.laut('knall', 1); w.laut('akkord', 0.9, MX, 100); g.offen = 1; w.neuring = 0; w.hell = 1; w.beben = 9; w.welle(MX, CY, '#ffe0c0', 700, 0.7, 9); w.spritz(MX, CY, 40, '#ffd0a0', 1100, 300);
      for (const q of w.b) { const dx = q.x - MX, dy = q.y - CY, d = Math.hypot(dx, dy) || 1; q.vx = dx / d * 1500; q.vy = dy / d * 1500; q.frei = 1; } }
    else if (drin.length) { w.b = w.b.filter((q) => !drin.includes(q)); w.hell = 1; w.beben = 4.5; g.puls = 1; g.pulsfarbe = w.farben[drin[0].f % w.farben.length]; const n = w.zahl - 1; w.setz(n); w.bunt.push([w.farben[drin[0].f % w.farben.length], t]); w.laut('treffer', 1, MX, VOLL + 1 - n); w.laut('plopp', 0.3); w.welle(MX, CY, '#ffe8d0', 300, 0.45, 5);
      const m = Math.max(1, Math.min(KAP - w.b.length, drin.length + 1)); for (let i = 0; i < m; i++) w.raus.push([t + 0.03 + 0.2 * i / m, i % 2 ? -1 : 1, w.rnd(), w.rnd()]); if (n === 0) { w.voll = schlagzeit(kk); w.laut('druck', 0.9); } }
    else if (t > L) { w.laut('gummi', 0.6); w.beben = 1.5; } else { w.laut('biss', 1); w.beben = 3; }
  }
  while (w.raus.length && w.raus[0][0] <= t1) { const [, e, a, b] = w.raus.shift(), q = w.neu(MX + e * (BR * M + 10), CY + (a - 0.5) * 40, e * (200 + 340 * b), (a - 0.5) * 900, w.nf = ((w.nf ?? 0) + 1) % 6); q.r = 9; }
  if (t > L) { w.b = w.b.filter((q) => !q.frei || Math.hypot(q.x - MX, q.y - MY) < 1300); if (um(L + 0.55)) w.laut('ring', 0.8); w.neuring = glatt(zwischen(t1, L + 0.55, L + 1.35)); if (t > L + 0.5) { g.dehn = 0; } if (um(L + 0.6)) { w.setz(VOLL); w.bunt = []; } }
  w.rot = 0; w.zorn = lerp(w.zorn, t > V && t < E - 0.5 ? 0 : 1, Math.min(1, dt * 8)); w.hell *= Math.exp(-dt * 6);
  if (L < 1e8) { if (dauer !== E) dauer = +E.toFixed(3); if (um(E - AB)) { w.b = []; const q = w.neu(0, 0, 0, 0, 0); q.fest = 1; q.dreh = 0; w.laut('plopp', 1); } const q = w.b.find((p) => p.fest); if (q) { const [x, y] = bahn(t1 - E + AB); q.x = MX + x; q.y = MY + y; q.vx = WURF[2]; q.vy = WURF[3]; q.r = R0 * lerp(0.5, 1, glatt(zwischen(t1, E - AB, E - AB + 0.2))); } }
  for (const b of w.buckel) { b.y = w[b.k].y + b.y0 * M; b.vy = w[b.k].vy; }
  if (t > L) { for (const q of w.b) if (!q.fest) { q.alt += dt; q.x += q.vx * dt; q.y += q.vy * dt; } } else echt(w, dt, [w.oben, w.unten, ...w.buckel]);
}
// ---- Zeichnen ----
const zaehne = (() => { const b = [40, 52, 60, 66, 66, 60, 52, 40], l = []; let x = -b.reduce((a, c) => a + c, 0) / 2; b.forEach((q) => { l.push([x + q / 2, q, 54 + (q - 42) * 1.35]); x += q; }); return l; })();
const zahnform = (b, h, e) => { const p = new Path2D(), r = b * 0.42, y = -e * h; p.moveTo(-b / 2 + 3, -e * 3); p.lineTo(-b / 2 + 2, y + e * r); p.quadraticCurveTo(-b / 2 + 4, y, 0, y); p.quadraticCurveTo(b / 2 - 4, y, b / 2 - 2, y + e * r); p.lineTo(b / 2 - 3, -e * 3); p.quadraticCurveTo(0, e * 1, -b / 2 + 3, -e * 3); p.closePath(); return p; };
function zahn(c, b, h, e, gold, hell) { const p = zahnform(b, h, e), g = c.createLinearGradient(-b / 2, 0, b / 2, 0); (gold ? [[0, '#b87a14'], [0.35, '#ffd860'], [0.7, '#f0a828'], [1, '#a86a10']] : [[0, '#d8d4de'], [0.25, '#ffffff'], [0.75, '#fbf8f6'], [1, '#d4ccd6']]).forEach(([s, f]) => g.addColorStop(s, mix(f, '#ffffff', hell))); fuell(c, p, g); zieh(c, p, 'rgba(40,14,80,.5)', 3); if (gold) { c.save(); c.globalAlpha *= 0.8; zieh(c, new Path2D(`M${-b * 0.2},${-e * h * 0.35} L${b * 0.02},${-e * h * 0.72}`), '#fff6c8', 6); c.restore(); } }
const form = [1, -1].map((e) => { const p = new Path2D(); kuppel.forEach(([x, y], i) => (i ? p.lineTo(x * e, y * e) : p.moveTo(x * e, y * e))); p.closePath(); return p; });
function kieferMalen(c, w, e) { const p = form[e > 0 ? 0 : 1], g = c.createLinearGradient(0, -e * HO, 0, 0); g.addColorStop(0, e > 0 ? '#18c4b0' : '#0a7a78'); g.addColorStop(0.35, '#4aeed4'); g.addColorStop(0.75, '#16a89c'); g.addColorStop(1, '#065450'); fuell(c, p, g); c.save(); c.clip(p); const s = c.createRadialGradient(-110, -e * HO * 0.62, 10, -110, -e * HO * 0.62, 260); s.addColorStop(0, 'rgba(216,255,248,.6)'); s.addColorStop(1, 'rgba(120,255,230,0)'); c.fillStyle = s; c.fillRect(-BR, -HO, 2 * BR, 2 * HO);
  for (const [x, b, h] of zaehne) fuell(c, ell(x, -e * (h * 0.72), b * 0.6, h * 0.46), 'rgba(255,130,160,.75)'); c.restore(); if (e > 0) { c.lineCap = 'round'; zieh(c, new Path2D(`M${-BR + 30},-72 Q${-BR + 58},${-HO + 62} ${-BR + 118},${-HO + 32}`), 'rgba(236,255,252,.65)', 9); } else { c.lineCap = 'round'; zieh(c, new Path2D(`M${-BR + 70},92 Q${-BR + 110},${HO - 46} ${-BR + 190},${HO - 32}`), 'rgba(190,255,244,.35)', 8); }
  zaehne.forEach(([x, b, h], i) => { c.save(); c.translate(x, 0); zahn(c, b, h, e, false, 0.9 * w.hell); c.restore(); }); }
function augen(c, w) { const t = w.t, n = w.b.length, V = w.voll ?? 1e9, L = w.leer ?? 1e9, E = L + rest, bang = t > V && t < L + 0.9, q = n < 8 ? w.b[0] : w.b[Math.floor(t * 0.9) * 37 % n], y = w.oben.y + AU[1] * M, x = AU[0] * M, r = AU[2] * M * (bang ? 1.12 : 1), b = t > L ? (t < E - AB ? [0, -40] : q ? [q.x - MX, q.y - y] : [0, 200]) : bang ? [300 * Math.sin(t * 9), -80] : q ? [q.x - MX, q.y - y] : [0, 200];
  for (const s of [-1, 1]) { c.save(); c.translate(MX + s * x, y); K.auge(c, 0, 0, r, [b[0] - s * x * 0.6, b[1]], { lidfarbe: '#2ed8c2', lid: Math.max(bang ? 0 : K.blinzeln(t), 0.32 * w.zorn + 0.14 * w.k * w.zorn), wut: 0.62 * w.zorn, seite: s, pupille: bang ? 0.24 : 0.44 }); c.restore(); } }
function ringBunt(c, w) { const g = w.ring, V = w.voll ?? 1e9, L = w.leer ?? 1e9, t = w.t, S = TAU / VOLL, dreh = t > V + 0.2 ? 5.2 * zwischen(t, V + 0.2, L) ** 2.4 * S * 4 : 0;
  const bogen = (r, a, b, f, al, br, dx = 0, dy = 0) => { c.strokeStyle = rgba(f, al); c.lineWidth = br; c.beginPath(); c.arc(MX + dx, MY + dy, r, a, b); c.stroke(); };
  c.save(); c.lineCap = 'butt'; if (t < L) { bogen(R, 0, TAU, '#8a90a4', 0.55, 4); w.bunt.forEach(([f, z], i) => { const u = raus(klemm((t - z) / 0.32)), a = -Math.PI / 2 + i * S + dreh, b = a + S * u, h = Math.exp(-(t - z) * 3.5); c.globalCompositeOperation = 'lighter'; for (let k = 1; k <= 6; k++) bogen(R, a, b, f, 0.03 + 0.05 * h + 0.02 * (t > V ? 1 : 0), 14 + k * k * 2.1); c.globalCompositeOperation = 'source-over'; bogen(R, a + 0.012, b - 0.012 * u, mix(f, '#ffffff', 0.7 * h), 1, 15 + 9 * h); }); }
  else { const u = zwischen(t, L, L + 0.55); if (u < 1) w.bunt.forEach(([f], i) => { const a = -Math.PI / 2 + i * S + dreh, m = a + S / 2, d = 950 * raus(u); bogen(R, a + 0.012, a + S - 0.012, f, 1 - u * u, 15, d * Math.cos(m), d * Math.sin(m)); });
    if (w.neuring > 0.002) { c.lineCap = 'round'; bogen(R, -Math.PI / 2, -Math.PI / 2 + TAU * w.neuring, '#8a90a4', 0.55, 4); } }
  c.restore(); }
export function male(c, w) { const g = c.createRadialGradient(MX, MY, 60, MX, MY, 1100); g.addColorStop(0, '#100c18'); g.addColorStop(1, '#040407'); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920); c.save(); K.ruettel(c, w); K.zaehler(c, w, w.zahl === 1 ? 'COLOR LEFT' : 'COLORS LEFT'); ringBunt(c, w); K.kugeln(c, w); if (w.hell > 0.02) schein(c, MX, CY, 460 * M, '#b0fff0', 0.5 * w.hell);
  for (const e of [-1, 1]) { const k = e > 0 ? w.oben : w.unten; c.save(); c.translate(MX, k.y); c.scale(M, M); if (e < 0) for (const s of [-1, 1]) { const g = c.createRadialGradient(s * FU[0] - 14, FU[1] - 6, 4, s * FU[0], FU[1], FU[2]); g.addColorStop(0, '#7af4e0'); g.addColorStop(1, '#0a7470'); fuell(c, ell(s * FU[0], FU[1], FU[2]), g); } kieferMalen(c, w, e); c.restore(); } augen(c, w); K.davor(c, w); c.restore(); K.blitzen(c, w); }
