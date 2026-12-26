// Nagelbrett (432): 1.000 Bälle, jeder springt an jedem Nagel zufällig links oder rechts vorbei – zusammen malen sie immer wieder dieselbe Linie.
// Echte Rechnung in galtonrechnung.js (Stöße, Schwerkraft, Reibung), nichts gesteuert. Die Linie ist der Mittelwert aus 40 Durchgängen.
// Der Film beginnt am ersten Nagel des ersten Balls; am Ende fällt derselbe Ball wieder (Schleife).
import * as K from './kern.js';
import { rechne, G, NAEGEL } from './galtonrechnung.js';
const { TAU, klemm, lerp, glatt, rgba, mix, zieh, fuell, ell } = K;
const PI = Math.PI, V0 = 0.3, AUF = 33.8, ENDE = 37.2, D0 = [0, 1, 0];
export const eigen = true, dauer = 36.8;
const E = rechne({ plan: [D0, [4.4, 9, 1.0], [7.6, 90, 2.6], [12.0, 900, 14]], ende: ENDE, auf: AUF, saat: 18 }), N = E.N, FR = E.FR;
const LINIE = [11, 18, 62, 135, 214, 320, 420, 474, 511, 474, 420, 320, 214, 135, 62, 18, 11];
const ort = (T, i) => { const f = klemm(T * 60, 0, E.schritte), a = Math.floor(f), b = Math.min(E.schritte, a + 1), u = f - a, A = (a * N + i) * 2, B = (b * N + i) * 2; if (FR[A] < 0) return FR[B] < 0 ? null : [FR[B], FR[B + 1]]; return [lerp(FR[A], FR[B], u), lerp(FR[A + 1], FR[B + 1], u)]; };
const PAL = ['#ff2f6d', '#ff5a3a', '#ff9a1f', '#ffc915', '#9bd325', '#25c26b', '#12b8c4', '#2a8cf2', '#5a5cf0', '#9a45e8', '#e23ac0'], farbeX = (x) => { const u = klemm((x - G.L) / (G.R - G.L)) * (PAL.length - 1), a = Math.min(PAL.length - 2, Math.floor(u)); return mix(PAL[a], PAL[a + 1], u - a); };
const FARB = Array.from({ length: 96 }, (_, i) => farbeX(G.L + (i + 0.5) * (G.R - G.L) / 96)), BI = {};
const kugelBild = (i, z) => { const k = i + '_' + z; if (BI[k]) return BI[k]; const r = G.r * z, cv = document.createElement('canvas'); cv.width = cv.height = Math.ceil(r * 2 + 4) * 2; const c = cv.getContext('2d'); c.scale(2, 2); const m = cv.width / 4, f = FARB[i], g = c.createRadialGradient(m - r * 0.35, m - r * 0.4, r * 0.05, m, m, r); g.addColorStop(0, mix(f, '#ffffff', 0.75)); g.addColorStop(0.45, f); g.addColorStop(1, mix(f, '#1a1040', 0.28)); fuell(c, ell(m, m, r), g); return (BI[k] = cv); };
// Treffer des ersten Balls: links oder rechts?
const ERST = E.ev.filter((e) => e[5] === 0 && e[3] === 0), PFEIL = []; { let l = -1; for (const e of ERST) { if (e[0] - l < 0.16) continue; const q = ort(e[0] + 0.12, 0); PFEIL.push([e[0], e[1], e[2], q[0] > e[1] ? 1 : -1]); l = e[0]; } }
const LAND = (() => { for (let f = 0; f < E.schritte; f++) if (FR[f * N * 2 + 1] > G.FU - G.r - 2) return f / 60; return 3; })();
const STARTS = (() => { const L = []; for (let i = 0; i < N; i++) { let a = 0, b = E.schritte; while (a < b) { const m = (a + b) >> 1; FR[(m * N + i) * 2] < 0 ? (a = m + 1) : (b = m); } L.push(a / 60); } return L; })();
const zahl = (T) => { let a = 0, b = N; while (a < b) { const m = (a + b) >> 1; STARTS[m] <= T ? (a = m + 1) : (b = m); } return a; };
export const zeiten = { dauer, land: +(LAND - V0).toFixed(2), pfeile: PFEIL.map((p) => +(p[0] - V0).toFixed(2)) };
export function neu() { return Object.assign(K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }), { ruck: 0 }); }
const LEI = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28, 31, 33, 36, 38], TON = []; { let l = -1, lb = -1; for (const e of E.ev.slice().sort((a, b) => a[0] - b[0])) { const T = e[0], ab = T < 4.3 ? 0 : T < 7.5 ? 0.03 : T < 11.9 ? 0.045 : 0.06; if (e[3] === 0) { if (T - l < ab) continue; l = T; } else { if (T - lb < 0.05) continue; lb = T; } TON.push(e); } }
export function schritt(w, dt) { const t = w.t % dauer, T = t + V0, um = (x) => T <= x && x < T + dt;
  for (const e of TON) { if (!um(e[0])) continue; const k = klemm(Math.round((e[1] - G.L) / G.W), 0, 16), n = zahl(T); if (e[3] === 0) w.laut(n === 1 ? 'marimba' : 'zupf', n === 1 ? 1 : n < 11 ? 0.6 : n < 101 ? 0.4 : 0.24, e[1], 48 + LEI[n === 1 ? klemm(e[6] + 2, 0, 16) : k]); else w.laut('tapp', n < 11 ? 0.8 : n < 101 ? 0.4 : 0.16, e[1]); }
  if (um(0.32)) w.laut('treffer', 0.35, 540); for (const p of PFEIL) if (um(p[0] + 0.01)) w.laut('ping', 0.35, p[1], p[3] > 0 ? 9 : 6);
  if (um(LAND)) { w.laut('dumpf', 0.8, 540, 1); w.laut('akkord', 0.4, 540, 2); } if (um(3.35)) w.laut('wisch', 0.5, 540);
  for (const [a, k] of [[4.4, 3], [7.6, 5], [12.0, 7]]) if (um(a)) w.laut('akkord', 0.4, 540, k);
  for (let a = 12.2; a < 27; a += 0.9) if (um(a)) w.laut('rieseln', 0.3, 540);
  for (let j = 0; j < 17; j++) if (um(29.2 + j * 0.055)) w.laut('harfe', 0.55, G.L + j * G.W, Math.min(14, j)); if (um(30.2)) { w.laut('akkord', 1, 540, 100); w.laut('dumpf', 0.7, 540, 1); w.ruck = 8; }
  if (um(AUF)) { w.laut('klick', 0.9, 540); w.laut('rutsch', 0.7, 540); w.laut('rieseln', 1, 540); w.ruck = 10; } if (um(AUF + 0.45)) w.laut('rieseln', 0.8, 540); if (um(AUF + 0.9)) w.laut('rieseln', 0.5, 540); if (um(35.7)) w.laut('wisch', 0.6, 540); if (um(36.8)) w.laut('plopp', 0.7, 540);
  w.ruck *= Math.exp(-dt * 7); }
function text(c, s, x, y, p, f, z = 1, a = 1, m0 = 960, rand = '#ffffff') { if (a <= 0 || z <= 0) return; c.save(); c.globalAlpha *= klemm(a); c.translate(x, y); c.font = `900 ${p}px Zahl`; const m = Math.min(1, m0 / c.measureText(s).width); { const q = Math.min(z * m, 1030 / (c.measureText(s).width + p * 0.22)); c.scale(q, q); } c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.strokeStyle = rand; c.lineWidth = p * 0.22; c.strokeText(s, 0, 0); c.fillStyle = f; c.fillText(s, 0, 0); c.restore(); }
const auf = (s, d = 0.28) => (s < 0 ? 0 : s >= d ? 1 : 1 + 0.35 * Math.sin(PI * s / d) - (1 - s / d) ** 3), NAVY = '#1d2350', PINK = '#ff1f6b';
const lx = (k) => G.L + (k + 0.5) * G.W, kurve = (u) => { const p = new Path2D(), P = LINIE.map((h, k) => [lx(k), G.FU - h]); const n = 160, z = u * (P.length - 1); for (let i = 0; i <= n; i++) { const q = i / n * z, a = Math.min(P.length - 2, Math.floor(q)), v = q - a, g = (j) => P[klemm(j, 0, P.length - 1)], [p0, p1, p2, p3] = [g(a - 1), g(a), g(a + 1), g(a + 2)], c = (k) => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * v + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * v * v + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * v * v * v); p[i ? 'lineTo' : 'moveTo'](c(0), c(1)); } return p; }, VOLL = kurve(1);
let BRETT = null; function brett() { if (BRETT) return BRETT; const z = 3, cv = document.createElement('canvas'); cv.width = 1080 * z; cv.height = 1920 * z; const c = cv.getContext('2d'); c.scale(z, z); const g = c.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#fff3d9'); g.addColorStop(1, '#ffe3ea'); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920);
  c.save(); c.shadowColor = 'rgba(80,50,120,.22)'; c.shadowBlur = 40 * z; c.shadowOffsetY = 14 * z; const p = new Path2D(); p.roundRect(G.L - 26, 368, G.R - G.L + 52, 1318, 40); fuell(c, p, '#ffffff'); c.restore(); zieh(c, p, '#e6def2', 5);
  for (let k = 0; k < G.N; k++) { c.fillStyle = rgba(FARB[Math.floor((k + 0.5) / G.N * 96)], 0.1); c.fillRect(G.L + k * G.W, G.FO, G.W, G.FU - G.FO); }
  for (let k = 0; k <= G.N; k++) { const q = new Path2D(); q.roundRect(G.L + k * G.W - 2, G.FO, 4, G.FU - G.FO, 2); fuell(c, q, '#c9c4e2'); }
  for (const [x, y] of NAEGEL) { if (x < G.L || x > G.R) continue; fuell(c, ell(x + 2, y + 5, G.nr), 'rgba(60,40,110,.18)'); const h = c.createRadialGradient(x - 4, y - 5, 1, x, y, G.nr); h.addColorStop(0, '#8d97dd'); h.addColorStop(1, '#2b3272'); fuell(c, ell(x, y, G.nr), h); fuell(c, ell(x - 4, y - 5, 3.2), 'rgba(255,255,255,.75)'); }
  { const q = new Path2D(); q.moveTo(470, 300); q.lineTo(610, 300); q.lineTo(560, 352); q.lineTo(520, 352); q.closePath(); fuell(c, q, NAVY); const o = new Path2D(); o.roundRect(458, 282, 164, 24, 12); fuell(c, o, PINK); }
  return (BRETT = cv); }
export function male(c, w) { const t = w.t % dauer, T = t + V0, n = zahl(T), wied = T > 36.8 ? T - 36.8 : -1; // wied: derselbe erste Ball fällt am Ende noch einmal
  // Kamera: nah am ersten Ball, dann ganzes Brett, am Ende wieder nah
  const nah = T < 5 ? 1 - glatt(klemm((T - 2.05) / 1.25)) : glatt(klemm((T - 35.6) / 1.2)), b0 = T < 5 ? ort(T, 0) : wied >= 0 ? ort(wied, 0) : [540, 335], z = 1 + 1.75 * nah, ry = w.ruck * Math.sin(t * 70), Q = b0 || [540, 335];
  c.fillStyle = '#fff3d9'; c.fillRect(0, 0, 1080, 1920); c.save(); const cx = lerp(540, 540 + (Q[0] - 540) * 0.75, nah), cy = lerp(960, Math.max(335, Q[1]) + 40, nah); c.translate(540, 960 + ry); c.scale(z, z); c.translate(-cx, -cy); c.drawImage(brett(), 0, 0, 1080, 1920);
  // Boden
  const bo = T < AUF ? 0 : glatt(klemm((T - AUF) / 0.18)) * (1 - glatt(klemm((T - 35.7) / 0.5))); for (let k = 0; k < G.N; k++) { c.save(); c.translate(G.L + k * G.W + 3, G.FU + 4); c.rotate(bo * PI * 0.48); const q = new Path2D(); q.roundRect(0, -4, G.W - 6, 8, 4); fuell(c, q, NAVY); c.restore(); }
  // Linie gestrichelt von Anfang an die Aufgabe
  const li = T < 5 ? glatt(klemm((T - 3.2) / 1.1)) : T > 34.5 ? 1 - klemm((T - 34.5) / 0.7) : 1, fert = klemm((T - 29.2) / 0.95) * (1 - klemm((T - AUF) / 0.4));
  // Bälle
  const kz = z > 1.05 ? 3 : 1; for (let i = 0; i < n; i++) { const p = ort(T, i); if (!p || p[1] > 1990) continue; const v = klemm(Math.floor((p[0] - G.L) / (G.R - G.L) * 96), 0, 95), m = G.r + 2, dick = i === 0 && T < 5 ? 1 + 0.35 * nah : 1; c.drawImage(kugelBild(v, kz), p[0] - m * dick, p[1] - m * dick, m * 2 * dick, m * 2 * dick); if (i === 0 && T < 5 && nah > 0) zieh(c, ell(p[0], p[1], G.r * dick + 3.5), rgba(PINK, nah), 3); }
  if (wied >= 0) { const p = ort(wied, 0), m = (G.r + 2) * 1.35; if (p) c.drawImage(kugelBild(48, 3), p[0] - m, p[1] - m, m * 2, m * 2), zieh(c, ell(p[0], p[1], G.r * 1.35 + 3.5), PINK, 3); }
  if (li > 0) { c.save(); c.globalAlpha = T > 34.5 ? li : 1; const p = T < 5 ? kurve(Math.max(0.01, li)) : VOLL; c.lineCap = 'round'; c.lineJoin = 'round'; zieh(c, p, 'rgba(255,255,255,.95)', 15); c.setLineDash([2, 17]); zieh(c, p, PINK, 9); c.setLineDash([]); if (fert > 0) { const f = kurve(Math.max(0.01, klemm((T - 29.2) / 0.95))); zieh(c, f, rgba('#ffffff', fert), 24); zieh(c, f, rgba(PINK, Math.min(1, fert * 3)), 12); } c.restore(); }
  // links / rechts
  if (T < 4) PFEIL.forEach(([a, x, y, v]) => { const s = T - a; if (s < 0 || s > 0.55) return; text(c, v < 0 ? 'LEFT' : 'RIGHT', x + v * (78 + 14 * glatt(klemm(s / 0.3))), y - 26, 28, v < 0 ? '#2a8cf2' : '#ff7a1f', auf(s, 0.16), 1 - klemm((s - 0.38) / 0.17)); });
  c.restore();
  // Schrift
  const kopf = 1 - klemm((T - 2.3) / 0.25); if (T < 2.6) text(c, 'LEFT OR RIGHT?', 540, 300, 128, NAVY, 1 + 0.03 * Math.sin(T * 9), kopf); if (T > 36.4) text(c, 'LEFT OR RIGHT?', 540, 300, 128, NAVY, auf(T - 36.4), 1);
  if (T > 3.3 && T < 4.4) text(c, 'CAN LUCK DRAW', 540, 118, 92, NAVY, auf(T - 3.3)), text(c, 'THIS LINE?', 540, 212, 92, PINK, auf(T - 3.55));
  else if (T >= 4.4 && T < 29.2) { const st = [[4.4, 'PURE CHAOS'], [7.6, 'STILL A MESS'], [12.0, 'WAIT...'], [19.0, 'NO WAY...']].filter((q) => T >= q[0]).pop(), zz = n.toLocaleString('en-US') + ' BALLS', pu = [4.4, 7.6, 12.0].reduce((a, q) => a + (T > q && T < q + 0.3 ? 0.12 * Math.sin(PI * (T - q) / 0.3) : 0), 1); text(c, zz, 540, 118, 118, NAVY, pu); text(c, st[1], 540, 222, 66, PINK, auf(T - st[0] - 0.1)); }
  else if (T >= 29.2 && T < 34.7) { const a = 1 - klemm((T - 34.4) / 0.3); if (T < 31.8) text(c, 'PURE LUCK', 540, 118, 118, NAVY, auf(T - 29.2), a), text(c, 'PERFECT LINE', 540, 222, 84, PINK, auf(T - 30.2), a); else ['EVERY', 'SINGLE', 'TIME.'].forEach((s, i) => text(c, s, [225, 540, 850][i], 168, 100, i === 2 ? PINK : NAVY, auf(T - 31.8 - i * 0.4), a, 300)); }
}
