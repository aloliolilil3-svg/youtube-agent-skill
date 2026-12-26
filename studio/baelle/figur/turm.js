// Schwerer Ball (424): Immer derselbe Ball, immer dieselbe Größe, immer derselbe Turm aus 128 Klötzen – aber jedes Mal zehnmal schwerer. Von 10 Gramm bis 100 Tonnen.
// Echte Physik (planck.js, Daten in turmdaten.js): Klötze, Reibung, Schwerkraft, nichts gesteuert. Nach jeder Stufe läuft die Zeit rückwärts, der Turm baut sich wieder auf.
// Der Film beginnt mitten im Rücklauf der größten Zerstörung; das Ende ist wieder der Anfang.
import * as K from './kern.js';
import { K as KLOTZ, STUFEN } from './turmdaten.js';
const { MX, TAU, klemm, lerp, glatt, raus, rgba, mix, zieh, fuell, ell, schein } = K;
const PI = Math.PI, SK = 98, YB = 1650, zf = (i, k = 0) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const ST = [
  { n: '10 g', f: ['#ffffff', '#e6ecf5', '#9fb0c8'], a: 'ping', g: ['#7fe3ff', '#2f8fe0'], t: 'PING PONG' },
  { n: '100 g', f: ['#eaff7a', '#b8ea1c', '#5c8a08'], a: 'tennis', g: ['#9affc0', '#17a86a'] },
  { n: '1 kg', f: ['#ffc98a', '#d98238', '#7c3f12'], a: 'holz', g: ['#ffe58a', '#f09a1c'] },
  { n: '10 kg', f: ['#ff8aa8', '#e2234f', '#7a0a2c'], a: 'bowling', g: ['#ffb39a', '#ef5a4a'] },
  { n: '100 kg', f: ['#c8d4e6', '#5e6c86', '#1c2436'], a: 'eisen', g: ['#c9a8ff', '#6a3fd8'] },
  { n: '1 TON', f: ['#fff3a0', '#ffc21a', '#a86400'], a: 'gold', g: ['#ff8ad0', '#b01c86'] },
  { n: '10 TONS', f: ['#ffd27a', '#ff5a1c', '#7a0a08'], a: 'lava', g: ['#4adfd0', '#0a5f7a'] },
  { n: '100 TONS', f: ['#6a5cff', '#140a3c', '#000008'], a: 'loch', g: ['#5a3ad0', '#12062e'] }];
const BUNT = [['#ff5a7a', '#d8284e'], ['#ffa23a', '#e07010'], ['#ffd93a', '#e0a80c'], ['#5fdc6a', '#2aa83e'], ['#3ad0e8', '#1496b4'], ['#5a8cff', '#2f5ad8'], ['#b06aff', '#7a34d0'], ['#ff7ad0', '#d63ca0']];
// Zeitplan: jede Stufe = Fall + Zeitlupe beim Aufprall (schwere Bälle) + Rest, danach Rücklauf
const RUECK = [0.4, 0.4, 0.4, 0.45, 0.9, 1.0, 1.0, 1.7], TI = 0.55; // TI = Aufprall-Zeit der Rechnung minus Hauch
const LUPE = [0, 0, 0, 0, 0.9, 1.4, 1.5, 1.7], LV = 0.22; // Filmsekunden in Zeitlupe, Tempo darin
const simZ = (i, s) => { const L = LUPE[i]; if (s < TI || !L) return s; if (s < TI + L) return TI + (s - TI) * LV; return TI + L * LV + (s - TI - L); };
const filmZ = (i, z) => { const L = LUPE[i]; if (z < TI || !L) return z; if (z < TI + L * LV) return TI + (z - TI) / LV; return TI + L + (z - TI - L * LV); };
let z0 = 0; const PLAN = STUFEN.map((s, i) => { const d = filmZ(i, s.sek), p = { i, a: z0, d, r: RUECK[i], sek: s.sek }; z0 += d + RUECK[i]; return p; });
export const eigen = true, LOOP = z0, V0 = LOOP - RUECK[7] * 0.5, dauer = +(LOOP + 0.0).toFixed(3), zeiten = { dauer, PLAN: PLAN.map((p) => +(p.a + RUECK[7] * 0.5).toFixed(2)) };
const lage = (t) => { let p = PLAN[0]; for (const q of PLAN) if (t >= q.a) p = q; const s = t - p.a; if (s < p.d) return [p.i, simZ(p.i, s), 0, s]; const u = klemm((s - p.d) / p.r), w = u * u * (3 - 2 * u); return [p.i, p.sek * (1 - w), u || 1e-6, s]; };
const holen = (F, hz, z, k) => { const x = klemm(z * hz, 0, F.length - 1), a = Math.floor(x), b = Math.min(F.length - 1, a + 1), f = x - a, A = F[a], B = F[b]; return [lerp(A[k * 3], B[k * 3], f) / 100, lerp(A[k * 3 + 1], B[k * 3 + 1], f) / 100, lerp(A[k * 3 + 2], B[k * 3 + 2], f) / 100]; };
const klotzW = KLOTZ.map(([r, i, h]) => (h ? 0.49 : 0.98));
const unten = STUFEN.map((s) => { const a = s.P[0], ab = KLOTZ.map(() => 0); return s.P.map((p) => { for (let k = 0; k < KLOTZ.length; k++) if (a[k * 3 + 1] - p[k * 3 + 1] > 40 || Math.abs(p[k * 3] - a[k * 3]) > 90) ab[k] = 1; return ab.reduce((x, y) => x + y, 0); }); });
export function neu() { return Object.assign(K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }), { ruck: 0 }); }
const px = (x) => MX + x * SK, py = (y) => YB - y * SK, KRAFT = [0.05, 0.12, 0.25, 0.42, 0.7, 0.9, 1.1, 1.3];
const EV = PLAN.flatMap((p) => { let n = 0, l = -1; return STUFEN[p.i].ev.map(([z, x, y, b, k]) => { const f = p.a + filmZ(p.i, z); if (b && f - l < 0.09) b = 2; if (b === 1) { n++; l = f; } return [f, x, y, b, k, p.i, n]; }).filter((e) => e[3] !== 2 && !(e[5] === 3 && e[3] !== 1)); }).sort((a, b) => a[0] - b[0]);
const EB = []; { let l = -1; for (const e of EV) { if (e[3] === 0) { if (e[0] - l < 0.05) continue; l = e[0]; } EB.push(e); } }
const LEI = [0, 2, 4, 5, 7, 9, 11, 12];
export function schritt(w, dt) { const t = (w.t % dauer + V0) % LOOP, um = (x) => t <= x && x < t + dt;
  for (const [f, x, y, b, k, i, n] of EB) { if (!um(f)) continue; const X = px(x), g = KRAFT[i];
    if (b) { if (n === 1) { if (i === 0) w.laut('ping', 0.9, X, 8); if (i === 1) w.laut('gummi', 0.8, X); if (i === 2) { w.laut('marimba', 1, X, 55); w.laut('tapp', 0.8, X); } if (i === 3) { w.laut('dumpf', 1, X, 1); w.laut('tapp', 0.6, X); } if (i >= 4) { w.laut('knall', 0.45 + 0.18 * (i - 3), X); w.laut('dumpf', 1, X, 1); w.laut('treffer', 0.5, X); } if (i < 7) w.laut('akkord', 0.35 + 0.08 * i, MX, i); else w.laut('akkord', 0.9, MX, 100); w.ruck = Math.max(w.ruck, 60 * g * g); }
      else { const v = klemm(k / 14); if (v > 0.03) { if (i === 0) w.laut('ping', 0.75 * v + 0.12, X, 8 + Math.min(n, 6)); else if (i === 1) w.laut('gummi', 0.75 * v + 0.12, X); else if (i === 2) w.laut('marimba', 0.8 * v + 0.12, X, 55 + LEI[Math.min(7, n)]); else if (i === 3) w.laut('dumpf', 0.6 * v + 0.05, X, 1); } if (i > 3 && k > 1 && n < 30) w.laut('dumpf', 0.35, X, 1); } }
    else { const v = klemm(k / 40, 0.05, 1); w.laut('marimba', 0.1 + 0.4 * v, X, 43 + LEI[Math.floor(zf(n + f * 97) * 8)] + 12 * Math.floor(zf(f * 31) * 2)); if (v > 0.25) w.laut('tapp', 0.4 * v, X); if (y < 0.6 && v > 0.4) { w.laut('dumpf', 0.4 * v, X, 1); w.ruck = Math.max(w.ruck, 10 * v); } } }
  for (const p of PLAN) { if (um(p.a)) { w.laut('klick', 0.7, MX); w.laut('zupf', 0.7, MX, 43 + LEI[p.i]); } if (p.i > 3) for (let j = 0; j < 14; j++) if (um(p.a + p.d + p.r * (0.12 + j * 0.058))) w.laut('tapp', 0.2 + 0.035 * j, px(zf(j, p.i) * 6 - 3)); if (um(p.a + p.d + 0.02)) w.laut('leiter', 0.35, MX); if (LUPE[p.i] && um(p.a + 0.18)) w.laut('stille', 0.4, MX); }
  if (um(PLAN[7].a + filmZ(7, STUFEN[7].loch))) { w.laut('knall', 1); w.laut('dumpf', 1, MX, 1); w.laut('rieseln', 0.8, MX); w.ruck = 70; }
  w.ruck *= Math.exp(-dt * 8); }
function text(c, s, x, y, p, f, z = 1, a = 1, m0 = 960, rand = '#1c1030') { if (a <= 0 || z <= 0) return; c.save(); c.globalAlpha *= klemm(a); c.translate(x, y); c.font = `900 ${p}px Zahl`; const m = Math.min(1, m0 / c.measureText(s).width); { const q = Math.min(z * m, 1030 / (c.measureText(s).width + p * 0.22)); c.scale(q, q); } c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.strokeStyle = rand; c.lineWidth = p * 0.22; c.strokeText(s, 0, 0); c.fillStyle = f; c.fillText(s, 0, 0); c.restore(); }
const auf = (s, d = 0.28) => (s < 0 ? 0 : s >= d ? 1 : 1 + 0.35 * Math.sin(PI * s / d) - (1 - s / d) ** 3);
const BI = {}; function klotz(f, w) { const k = f + '_' + w; if (BI[k]) return BI[k]; const W = Math.round(w * SK) - 1, H = Math.round(0.56 * SK) - 1, cv = document.createElement('canvas'); cv.width = W * 2; cv.height = H * 2; const c = cv.getContext('2d'); c.scale(2, 2); const [h, d] = BUNT[f], p = new Path2D(); p.roundRect(1.5, 1.5, W - 3, H - 3, 8); fuell(c, p, d); c.save(); c.clip(p); const q = new Path2D(); q.roundRect(1.5, 1.5, W - 3, H - 11, 8); const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, mix(h, '#ffffff', 0.22)); g.addColorStop(1, h); c.fillStyle = g; c.fill(q); const l = new Path2D(); l.roundRect(8, 7, W - 16, 6, 3); fuell(c, l, 'rgba(255,255,255,.55)'); c.restore(); zieh(c, p, mix(d, '#200830', 0.55), 3); return (BI[k] = cv); }
function ball(c, i, x, y, r, a) { const S = ST[i], g = c.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.06, 0, 0, r * 1.05); g.addColorStop(0, S.f[0]); g.addColorStop(0.5, S.f[1]); g.addColorStop(1, S.f[2]); if (i === 7) schein(c, x, y, r * 3, '#b07aff', 0.8); if (i === 5) schein(c, x, y, r * 2, '#ffe27a', 0.55); if (i === 6) schein(c, x, y, r * 2.4, '#ff8a3a', 0.7);
  c.save(); c.translate(x, y); fuell(c, ell(0, 0, r + 7), '#ffffff'); fuell(c, ell(0, 0, r), g); c.save(); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.clip(); c.rotate(-a);
  if (S.a === 'ping') zieh(c, ell(0, 0, r * 0.62, r * 0.98), 'rgba(110,135,170,.45)', 4);
  if (S.a === 'tennis') for (const v of [-1, 1]) zieh(c, ell(v * r * 1.15, 0, r * 0.85), '#ffffff', 8);
  if (S.a === 'holz') for (let k = 0; k < 5; k++) zieh(c, ell(r * 0.2, -r * 0.1, r * (0.2 + k * 0.24), r * (0.14 + k * 0.2)), 'rgba(110,50,10,.5)', 5);
  if (S.a === 'bowling') for (const [q, v] of [[-0.2, -0.3], [0.2, -0.34], [0.02, 0.05]]) fuell(c, ell(q * r, v * r, r * 0.12), '#3a0416');
  if (S.a === 'eisen') { for (let k = 0; k < 8; k++) fuell(c, ell(0.76 * r * Math.cos(k * TAU / 8), 0.76 * r * Math.sin(k * TAU / 8), r * 0.09), '#dbe4f2'); zieh(c, ell(0, 0, r * 0.52), 'rgba(220,230,245,.6)', 6); }
  if (S.a === 'gold') { c.beginPath(); for (let k = 0; k < 10; k++) { const q = k * PI / 5 - PI / 2, z = r * (k % 2 ? 0.27 : 0.6); c.lineTo(z * Math.cos(q), z * Math.sin(q)); } c.closePath(); c.fillStyle = '#fffbe0'; c.fill(); }
  if (S.a === 'lava') for (let k = 0; k < 6; k++) { const q = k * TAU / 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(r * 0.5 * Math.cos(q + 0.2), r * 0.5 * Math.sin(q + 0.2)); c.lineTo(r * Math.cos(q - 0.15), r * Math.sin(q - 0.15)); c.strokeStyle = '#ffe45a'; c.lineWidth = 7; c.lineJoin = 'round'; c.stroke(); }
  if (S.a === 'loch') { for (let k = 0; k < 3; k++) zieh(c, ell(0, 0, r * (0.86 - k * 0.2), r * (0.34 - k * 0.06), k * 0.9), rgba(['#c9a0ff', '#6ae0ff', '#ff8af0'][k], 0.9), 5); }
  c.restore(); fuell(c, ell(-r * 0.38, -r * 0.48, r * 0.2, r * 0.12, -0.6), i === 7 ? 'rgba(255,255,255,.5)' : 'rgba(255,255,255,.92)'); c.restore(); }
function grund(c, i, a) { const [h, d] = ST[i].g; c.save(); c.globalAlpha *= a; const g = c.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, d); g.addColorStop(0.62, h); g.addColorStop(1, mix(h, '#ffffff', 0.25)); c.fillStyle = g; c.fillRect(-100, -100, 1280, 2120); c.restore(); }
export function male(c, w) { const t = (w.t % dauer + V0) % LOOP, [i, z, rk, s] = lage(t), S = STUFEN[i], p = PLAN[i], hit = filmZ(i, 0.583), g = KRAFT[i];
  c.save(); if (w.ruck > 0.3) c.translate(w.ruck * Math.sin(w.t * 91) * 0.5, w.ruck * Math.cos(w.t * 77) * 0.5);
  { const n = (i + 1) % 8, u = rk ? klemm((rk - 0.55) / 0.45) : 0; grund(c, i, 1); if (u > 0) grund(c, n, u); }
  // ruhige Kreise im Hintergrund
  for (let k = 0; k < 7; k++) { const x = 90 + 900 * zf(k, 1), y = 420 + 1050 * zf(k, 2), r = 60 + 120 * zf(k, 3); fuell(c, ell(x + 14 * Math.sin(w.t * TAU / dauer * (1 + k % 3) + k), y, r), 'rgba(255,255,255,.07)'); }
  // Boden
  const loch = S.loch && z > S.loch, Y = YB;
  if (!loch) { fuell(c, new Path2D(`M-100 ${Y}H1180V2000H-100Z`), '#2b1b52'); fuell(c, new Path2D(`M-100 ${Y}H1180V${Y + 20}H-100Z`), '#ffffff'); fuell(c, new Path2D(`M-100 ${Y + 20}H1180V${Y + 34}H-100Z`), 'rgba(255,255,255,.25)'); }
  else { const q = c.createLinearGradient(0, Y, 0, 2000); q.addColorStop(0, '#05010f'); q.addColorStop(1, '#6a2cff'); fuell(c, new Path2D(`M-100 ${Y + 10}H1180V2000H-100Z`), q); }
  // Klötze (Schatten, dann Bild)
  const L = KLOTZ.map((_, k) => holen(S.P, 30, z, k)); const nah = (q) => q[1] > -5 && Math.abs(q[0]) < 6.6;
  for (let k = 0; k < L.length; k++) { const q = L[k]; if (!nah(q)) continue; c.save(); c.translate(px(q[0]) + 12, py(q[1]) + 12); c.rotate(-q[2]); const W = klotzW[k] * SK, H = 0.56 * SK; c.fillStyle = 'rgba(30,10,60,.16)'; c.fillRect(-W / 2, -H / 2, W, H); c.restore(); }
  for (let k = 0; k < L.length; k++) { const q = L[k]; if (!nah(q)) continue; const b = klotz(KLOTZ[k][0] % 8, klotzW[k]); c.save(); c.translate(px(q[0]), py(q[1])); c.rotate(-q[2]); c.drawImage(b, -b.width / 4, -b.height / 4, b.width / 2, b.height / 2); c.restore(); }
  if (loch) for (let k = 0; k < S.Q.at(-1).length / 3; k++) { const F = S.Q, a = Math.min(F.length - 1, Math.max(Math.ceil(S.loch * 30 + 0.01), 0)), x = Math.max(a, z * 30), q = holen(F, 1, x, k); if (q[1] < -5) continue; c.save(); c.translate(px(q[0]), py(q[1])); c.rotate(-q[2]); const m = new Path2D(); m.roundRect(-0.45 * SK, -0.35 * SK, 0.9 * SK, 0.7 * SK, 6); fuell(c, m, '#2b1b52'); c.fillStyle = '#ffffff'; c.fillRect(-0.45 * SK, -0.35 * SK, 0.9 * SK, 18); c.restore(); }
  // Ball mit Schweif
  const bz = (q) => holen(S.B, 60, q, 0), [bx, by, ba] = bz(z), R = 0.62 * SK; if (!rk) for (let k = 7; k > 0; k--) { const zz = z - k * 0.016; if (zz < 0) continue; const [x, y] = bz(zz); if (Math.hypot(x - bx, y - by) < 0.1 * k) continue; fuell(c, ell(px(x), py(y), R * (1 - k * 0.07)), rgba(ST[i].f[1], 0.22 * (1 - k / 8))); }
  if (by > -4) { const neuBall = !rk && s < 0.16 ? auf(s, 0.16) : 1; ball(c, rk > 0.93 ? (i + 1) % 8 : i, px(bx), py(by), R * (rk > 0.93 ? 1 : neuBall < 0.5 ? 1 : neuBall), ba); }
  // Aufprall-Ring
  if (!rk) { const e = s - hit, [x, y] = [px(holen(S.B, 60, 0.583, 0)[0]), py(9.0)]; if (e > 0 && e < 0.7) { for (let k = 0; k < 1 + Math.floor(g * 2.4); k++) { const u = klemm((e - k * 0.07) / 0.55); if (u > 0 && u < 1) zieh(c, ell(x, y, 50 + (140 + 900 * g) * raus(u), (50 + (140 + 900 * g) * raus(u)) * 0.55), rgba(k % 2 ? ST[i].f[1] : '#ffffff', 0.9 * (1 - u)), (8 + 26 * g) * (1 - u) + 1); } if (i > 3 && e < 0.25) schein(c, x, y, 300 + 700 * g, '#fff6d8', 0.7 * (1 - e / 0.25)); } }
  c.restore();
  // Rücklauf-Zeichen
  if (rk && i > 3) { const a = 0.8 * Math.sin(PI * klemm(rk * 1.02)); for (const v of [-1, 1]) { const x = MX - 26 + v * 44, q = new Path2D(`M${x + 34} ${1490 - 46}L${x - 34} 1490L${x + 34} ${1490 + 46}Z`); c.save(); c.globalAlpha *= a; fuell(c, q, '#ffffff'); zieh(c, q, '#1c1030', 8); c.restore(); } }
  // Schrift
  const erst = w.t < RUECK[7] * 0.5 + hit && (i === 7 || (i === 0 && s < hit)); if (erst || (rk && i === 7)) { text(c, '10x HEAVIER', MX, 178, 150, '#ffffff', 1, 1, 960); text(c, 'EVERY TIME', MX, 310, 120, '#ffe45a', 1, 1, 960); }
  else { const n = rk > 0.6 ? (i + 1) % 8 : i, q = rk > 0.6 ? 1 : !rk && i === 0 && w.t < 4 ? auf(s - hit, 0.3) : !rk && s < 0.35 ? auf(s, 0.35) : 1; if (rk < 0.6) { text(c, ST[n].n, MX, 215, 210, n === 7 ? '#ff7ae0' : n === 6 ? '#ffb03a' : n === 5 ? '#ffe45a' : '#ffffff', q, 1, 980); const u = unten[i], m = u.length < 2 ? 0 : u[klemm(Math.round(z * 30), 0, u.length - 1)]; if (s > hit) text(c, m ? `${m} BLOCK${m > 1 ? 'S' : ''} DOWN` : '0 BLOCKS DOWN', MX, 372, 74, m ? '#ffe45a' : '#ffffff', auf(s - hit, 0.25), 1, 900); } } }
