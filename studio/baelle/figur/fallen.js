// Kettenreaktion (434): 1.000 gespannte Federn, auf jeder liegt ein weißer Ball. Ein einziger Ball fällt hinein – jeder berührte Ball springt los, bekommt Farbe und trifft die nächsten.
// Echte Rechnung in fallenrechnung.js (Stöße, Schwerkraft, Reibung), nichts gesteuert, nur die Saat ist ausgesucht. Der letzte Ball wird von einem fast stehenden Ball gerade noch berührt.
// Der Film beginnt kurz vor dem ersten Treffer; am Ende fliegen alle Bälle auf ihre Federn zurück (Schleife).
import * as K from './kern.js';
import { rechne, N, R, NX, NZ, HB, HT } from './fallenrechnung.js';
const { TAU, klemm, lerp, glatt, raus, rgba, mix, zieh, fuell, ell } = K, PI = Math.PI;
const E = rechne({ saat: 35, ende: 20.5 }), FR = E.FR, EV = E.ev, LETZT = EV[999], T1 = LETZT[0], T999 = EV[998][0], TA = EV[0][0] - 0.2;
// Filmzeit -> Rechenzeit: [Rechenzeit bis, Tempo]
const STUECK = [[EV[0][0] + 0.25, 0.42], [2.2, 0.6], [4.6, 0.62], [11, 0.42], [T999, 0.72], [T1 - 0.02, 0.62], [T1 + 0.75, 0.26], [T1 + 1.75, 0.8]];
const PLAN = []; { let a = 0, T = TA; for (const [b, v] of STUECK) { PLAN.push([a, T, v]); a += (b - T) / v; T = b; } PLAN.push([a, T, 0]); }
const RUECK = PLAN.at(-1)[0], TE = PLAN.at(-1)[1], DR = 2.5;
export const eigen = true, dauer = +(RUECK + DR).toFixed(3);
const rz = (t) => { let p = PLAN[0]; for (const q of PLAN) if (t >= q[0]) p = q; return p[1] + (t - p[0]) * p[2]; };
const fz = (T) => { let p = PLAN[0]; for (const q of PLAN) if (T >= q[1] && q[2]) p = q; return p[0] + (T - p[1]) / p[2]; };
export const zeiten = { dauer, T999: +fz(T999).toFixed(2), T1: +fz(T1).toFixed(2), rueck: +RUECK.toFixed(2), n: [10, 50, 100, 500, 900, 990].map((n) => +fz(EV[n - 1][0]).toFixed(2)) };
const roh = (T, i, o) => { const f = klemm(T * 60, 0, E.F - 1), a = Math.floor(f), b = Math.min(E.F - 1, a + 1), u = f - a, A = (a * N + i) * 3, B = (b * N + i) * 3; o[0] = lerp(FR[A], FR[B], u); o[1] = lerp(FR[A + 1], FR[B + 1], u); o[2] = lerp(FR[A + 2], FR[B + 2], u); return o; };
const PAL = ['#ffe23a', '#ffb01f', '#ff7a1f', '#ff4a4a', '#ff3d8b', '#d94bff', '#8a5cff', '#4a7dff', '#22b8ff', '#1fe0c8', '#4df06a'], farbe = (n) => { const u = klemm(n / 1000) * (PAL.length - 1), a = Math.min(PAL.length - 2, Math.floor(u)); return mix(PAL[a], PAL[a + 1], u - a); };
const NR = new Int32Array(N); for (const e of EV) NR[e[1]] = e[2]; const FARB = Array.from({ length: 65 }, (_, i) => farbe(i * 1000 / 64)), fi = (i) => (i === 0 ? 0 : Math.round(NR[i] * 64 / 1000));
const BI = {}; const bild = (k) => { if (BI[k]) return BI[k]; const f = k === 'weiss' ? '#f4f7ff' : k === 'rot' ? '#ff2348' : FARB[k], cv = document.createElement('canvas'); cv.width = cv.height = 256; const c = cv.getContext('2d'), g = c.createRadialGradient(88, 76, 6, 128, 128, 122); g.addColorStop(0, '#ffffff'); g.addColorStop(0.3, mix(f, '#ffffff', 0.35)); g.addColorStop(0.65, f); g.addColorStop(1, mix(f, '#12104a', k === 'weiss' ? 0.38 : 0.45)); fuell(c, ell(128, 128, 120), g); fuell(c, ell(90, 72, 26, 16, -0.6), 'rgba(255,255,255,.9)'); return (BI[k] = cv); };
// Kamera: Ziel x, z und Abstand, geführt über die Rechenzeit
const KP = [[0, 0.1, -2.4, 11], [1.2, 0.1, -2.4, 12], [3.4, 0, -2.2, 25], [5.4, 0, 0, 46], [12.2, 0, 0, 46], [T999 + 1.0, LETZT[3] - 0.8, LETZT[4] - 1.6, 12.5], [T1 - 0.6, LETZT[3] - 0.3, LETZT[4] - 1.1, 9], [T1 + 0.45, LETZT[3] - 0.3, LETZT[4] - 1.4, 10.5], [T1 + 1.7, 0, 0, 46]];
const kamT = (T) => { let a = KP[0], b = KP[0]; for (let i = 0; i < KP.length; i++) if (T >= KP[i][0]) { a = KP[i]; b = KP[Math.min(KP.length - 1, i + 1)]; } const u = a === b ? 0 : glatt((T - a[0]) / (b[0] - a[0])); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u), Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), u))]; };
const SP = Math.sin(1.1), CP = Math.cos(1.1), FO = 1560, CY = 1010;
export function neu() { return Object.assign(K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }), { ruck: 0 }); }
const LEI = [0, 2, 4, 7, 9], TON = []; { let l = -1; for (const e of EV) { const f = fz(e[0]); if (e[2] > 6 && e[2] < 990 && f - l < 0.05) continue; l = f; TON.push([f, e[2], e[3]]); } }
const HERZ = []; for (let t = fz(T999) + 0.9; t < fz(T1) - 0.15; t += 0.62) HERZ.push(t);
export function schritt(w, dt) { const t = w.t % dauer, um = (x) => t <= x && x < t + dt, sx = (x) => 540 + x * 36;
  for (const [f, n, x] of TON) { if (!um(f) || n === 1000) continue; const k = n < 40 ? n % 10 : Math.floor(n / 26) % 15; w.laut('marimba', n < 12 ? 1 : n < 60 ? 0.7 : 0.4, sx(x), 52 + LEI[k % 5] + 12 * Math.floor(k / 5) + (n > 500 ? 5 : 0)); if (n < 30 || n > 960) w.laut('gummi', n < 10 ? 0.7 : 0.35, sx(x)); if (n % 9 === 0) w.laut('tapp', 0.3, sx(x)); }
  if (um(fz(EV[0][0]))) { w.laut('dumpf', 1, 540, 1); w.laut('treffer', 0.5, 540); }
  for (const [n, k] of [[100, 2], [250, 3], [500, 5], [750, 7]]) if (um(fz(EV[n - 1][0]))) w.laut('akkord', 0.5, 540, k);
  if (um(fz(T999) + 0.25)) w.laut('stille', 0.7, 540); HERZ.forEach((h, i) => { if (um(h)) w.laut('herz', 0.7 + 0.05 * i, 540); });
  if (um(fz(T1))) { w.laut('plopp', 1, 700); w.laut('gummi', 1, 700); w.laut('akkord', 1, 540, 100); w.laut('dumpf', 0.9, 540, 1); w.ruck = 14; }
  for (let j = 0; j < 12; j++) if (um(fz(T1) + 0.35 + j * 0.09)) w.laut('harfe', 0.6, 300 + j * 45, j + 2);
  if (um(RUECK + 0.05)) w.laut('wisch', 0.9, 540); for (let j = 0; j < 14; j++) if (um(RUECK + 0.5 + j * 0.1)) w.laut('tapp', 0.35, 200 + j * 50); if (um(RUECK + 1.95)) w.laut('klick', 0.8, 540);
  w.ruck *= Math.exp(-dt * 7); }
function text(c, s, x, y, p, f, z = 1, a = 1, m0 = 960, rand = '#0c0a2e') { if (a <= 0 || z <= 0) return; c.save(); c.globalAlpha *= klemm(a); c.translate(x, y); c.font = `900 ${p}px Zahl`; const b = c.measureText(s).width, q = Math.min(z * Math.min(1, m0 / b), 1030 / (b + p * 0.22)); c.scale(q, q); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.strokeStyle = rand; c.lineWidth = p * 0.22; c.strokeText(s, 0, 0); c.fillStyle = f; c.fillText(s, 0, 0); c.restore(); }
const auf = (s, d = 0.28) => (s < 0 ? 0 : s >= d ? 1 : 1 + 0.35 * Math.sin(PI * s / d) - (1 - s / d) ** 3), P = [0, 0, 0], TT = (n) => n.toLocaleString('en-US');
const zahl = (T) => { let a = 0, b = 1000; while (a < b) { const m = (a + b) >> 1; EV[m][0] <= T ? (a = m + 1) : (b = m); } return a; };
export function male(c, w) { const t = w.t % dauer, rk = t >= RUECK ? klemm((t - RUECK) / DR) : 0, T = rk ? TE : rz(t), n = zahl(T);
  const g = c.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#1a1258'); g.addColorStop(0.5, '#2b1a7c'); g.addColorStop(1, '#0e0a34'); c.fillStyle = g; c.fillRect(-60, -60, 1200, 2040);
  c.save(); if (w.ruck > 0.3) c.translate(w.ruck * Math.sin(w.t * 91) * 0.5, w.ruck * Math.cos(w.t * 77) * 0.5);
  let [kx, kz, kd] = kamT(T); if (rk) { const u = glatt((rk - 0.3) / 0.7), A = kamT(TE), B = kamT(TA); kx = lerp(A[0], B[0], u); kz = lerp(A[1], B[1], u); kd = Math.exp(lerp(Math.log(A[2]), Math.log(B[2]), u)); }
  const pj = (x, y, z) => { const dx = x - kx, dz = z - kz, d = kd - (y * SP + dz * CP), s = FO / Math.max(0.5, d); return [540 + dx * s, CY + (dz * SP - y * CP) * s, s, d]; };
  const eck = (x0, z0, x1, z1, y = 0) => { const p = new Path2D(); [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].forEach(([x, z], i) => { const q = pj(x, y, z); p[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); p.closePath(); return p; };
  { const p = eck(-HB - 0.5, -HT - 0.5, HB + 0.5, HT + 0.5); c.save(); c.shadowColor = 'rgba(120,90,255,.55)'; c.shadowBlur = 60; fuell(c, p, '#0b0830'); c.restore(); const a = pj(-HB - 0.5, 0, HT + 0.5), b = pj(HB + 0.5, 0, HT + 0.5), d = pj(HB + 0.5, -1.1, HT + 0.5), e = pj(-HB - 0.5, -1.1, HT + 0.5), v = new Path2D(); v.moveTo(a[0], a[1]); v.lineTo(b[0], b[1]); v.lineTo(d[0], d[1]); v.lineTo(e[0], e[1]); v.closePath(); fuell(c, v, '#4a35b8'); zieh(c, p, '#8f7bff', 5); }
  const DA = []; for (let i = 0; i < N; i++) { roh(T, i, P); let x = P[0], y = P[1], z = P[2], k = 'weiss', u = 0; const los = E.wann[i] <= T;
    if (rk) { const hx = i ? ((i - 1) % NX) + 0.5 - HB : FR[Math.round(TA * 60) * N * 3], hz = i ? Math.floor((i - 1) / NX) + 0.5 - HT : FR[Math.round(TA * 60) * N * 3 + 2], hy = i ? R + 0.12 : FR[Math.round(TA * 60) * N * 3 + 1], v = (i * 0.61803) % 1; u = glatt((rk * DR - 0.15 - v * 1.1) / 0.8); x = lerp(x, hx, u); z = lerp(z, hz, u); y = lerp(y, hy, u) + Math.sin(PI * u) * 3; }
    if (i > 0) { const X = ((i - 1) % NX) + 0.5 - HB, Z = Math.floor((i - 1) / NX) + 0.5 - HT, q = pj(X, 0, Z); if (q[1] > -80 && q[1] < 2000 && q[0] > -90 && q[0] < 1170) { const al = T - E.wann[i], h = los ? klemm(1 - al / 0.7) : 0, f = los ? FARB[fi(i)] : '#2a2270', ff = los ? mix(mix(f, '#0b0830', 0.62), '#ffffff', h * 0.75) : (i === LETZT[1] && n === 999 ? mix('#ff2348', '#2a2270', 0.5 + 0.5 * Math.cos((t - fz(T999)) * TAU / 0.62)) : f); fuell(c, eck(X - 0.45, Z - 0.45, X + 0.45, Z + 0.45), rk ? mix(ff, '#2a2270', u) : ff);
      if (q[2] > 30) { const hh = los && u < 0.98 ? 0.42 + 0.35 * Math.exp(-al * 5) * Math.cos(al * 38) : 0.1, m = 5, p = new Path2D(); for (let j = 0; j <= m * 2; j++) { const o = pj(X + (j % 2 ? 0.15 : -0.15), hh * j / (m * 2), Z); p[j ? 'lineTo' : 'moveTo'](o[0], o[1]); } zieh(c, p, '#c9c2ff', Math.max(1, q[2] * 0.045)); } } }
    const o = pj(x, y, z); if (o[3] < 0.8 || o[1] < -200 || o[1] > 2150 || o[0] < -150 || o[0] > 1230) continue; DA.push([o[3], o[0], o[1], o[2] * R, los || i === 0 ? (u > 0.6 ? 'weiss' : fi(i)) : i === LETZT[1] && n === 999 ? 'rot' : 'weiss', x, y, z, i]); }
  for (const d of DA) { const q = pj(d[5], 0, d[7]), a = klemm(0.5 - d[6] * 0.07, 0.08, 0.5), r = q[2] * R * (1 + d[6] * 0.05); c.fillStyle = `rgba(4,2,28,${a})`; c.beginPath(); c.ellipse(q[0], q[1], r, r * SP, 0, 0, TAU); c.fill(); }
  DA.sort((a, b) => b[0] - a[0]); for (const d of DA) c.drawImage(bild(d[8] === 0 && (n < 12 || rk > 0.45) ? 'rot' : d[8] === LETZT[1] && n === 1000 && !rk ? 0 : d[4]), d[1] - d[3] * 1.067, d[2] - d[3] * 1.067, d[3] * 2.133, d[3] * 2.133);
  // Glaswand vorne und hinten: nur dünne Kanten
  for (const [a, b] of [[[-HB, 0, -HT], [-HB, 5, -HT]], [[HB, 0, -HT], [HB, 5, -HT]], [[-HB, 5, -HT], [HB, 5, -HT]], [[-HB, 5, -HT], [-HB, 5, HT]], [[HB, 5, -HT], [HB, 5, HT]]]) { if (kd < 24) break; const p = pj(...a), q = pj(...b), l = new Path2D(); l.moveTo(p[0], p[1]); l.lineTo(q[0], q[1]); zieh(c, l, `rgba(200,195,255,${0.35 * klemm((kd - 24) / 15)})`, 4); }
  if (n === 999 && !rk) { const q = pj(LETZT[3], R, LETZT[4]), s = klemm((t - fz(T999) - 0.3) / 0.4), r = (q[2] * 0.75) * (1 + 0.08 * Math.sin((t - fz(T999)) * TAU / 0.62)); zieh(c, ell(q[0], q[1], r), rgba('#ff2348', s), 10); }
  if (T > T1 && T < T1 + 0.7 && !rk) { const q = pj(LETZT[3], 0, LETZT[4]), v = (T - T1) / 0.7; zieh(c, ell(q[0], q[1], 900 * raus(v), 900 * raus(v) * SP), rgba('#ffffff', 0.8 * (1 - v)), 22 * (1 - v)); }
  c.restore();
  const t2 = fz(EV[1][0]);
  if (t < t2 + 0.9) { const a = klemm((t2 + 0.9 - t) / 0.25); text(c, '1 BALL', 540, 270, 170, '#ff4a68', 1, a); text(c, '1,000 TRAPS', 540, 420, 118, '#ffffff', 1, a); }
  else if (!rk) { const e = EV[Math.max(0, n - 1)], p = n < 1000 ? 1 + 0.1 * Math.exp(-(t - fz(e[0])) * 14) : 1.15 + 0.35 * Math.exp(-(t - fz(T1)) * 6) ; const a = klemm((t - t2 - 0.9) / 0.2); text(c, TT(n), 540, 330, n < 1000 ? 210 : 230, n < 999 ? '#ffffff' : n === 999 ? '#ff4a68' : '#ffe23a', p, a, 900);
    if (n === 999) { const s = t - fz(T999); text(c, s < 2.6 ? '1 LEFT' : 'WILL IT TOUCH?', 540, 500, 96, '#ffe23a', auf(s < 2.6 ? s - 0.3 : s - 2.6)); }
    if (n === 1000) text(c, 'ALL OF THEM!', 540, 510, 96, '#ffffff', auf(t - fz(T1) - 0.45)); }
  else { const a = klemm((rk * DR - 1.7) / 0.3); text(c, '1,000', 540, 330, 230, '#ffe23a', 1.15, klemm(1 - rk * DR / 0.4), 900); text(c, '1 BALL', 540, 270, 170, '#ff4a68', 1, a); text(c, '1,000 TRAPS', 540, 420, 118, '#ffffff', 1, a); }
}
