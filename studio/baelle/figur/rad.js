// Ewiges Rad? (442): Ein Rad mit 8 schiefen Kammern und 8 Kugeln. Rechts liegen die Kugeln weiter außen als links, darum „müsste“ es sich ewig drehen. Eine schwere Kugel stößt es einmal an – dann bremst die echte Reibung.
// Echte Physik (planck.js, Daten in raddaten.js), nach dem Stoß wird nichts gesteuert; der Stoß ist so gewählt, dass das Rad genau dort stehen bleibt, wo es angefangen hat (Ende = Anfang).
import * as K from './kern.js';
import { N, RI, RA, RB, STOSS, WAND, G, EV, D } from './raddaten.js';
const { MX, TAU, klemm, lerp, raus, rgba, mix, zieh, fuell, ell, schein } = K, PI = Math.PI;
const SK = 98, CX = 520, CY = 1130, HZ = 60, V = STOSS, FALL = 0.55; // Film beginnt genau beim Stoß; am Ende fällt die nächste Kugel
const RUHE = D.length / HZ - 1.1; export const eigen = true, dauer = +(RUHE - V + 1.5 + FALL).toFixed(3);
const RUND = D.map((d) => (D[0][0] - d[0]) / 1e4 / TAU), erst = (x) => { const i = RUND.findIndex((r) => r >= x); return i < 0 ? 1e9 : i / HZ - V; };
const TR = Array.from({ length: 9 }, (_, k) => erst(k + 1)), T10 = erst(9.995); export const zeiten = { dauer, TR: TR.map((x) => +x.toFixed(1)), T10 };
const BUNT = ['#ff4a6a', '#ff8a2a', '#ffc81c', '#3cc86a', '#1cc0d8', '#3a84ff', '#8a5aff', '#ff6ac8'];
const LEI = [55, 57, 60, 62, 64, 67, 69, 72], TON = []; { const p = (...a) => TON.push(a);
  p(0, 'knall', 0.75, 960); p(0, 'dumpf', 1, 960, 1); p(0.02, 'akkord', 0.8, MX, 3);
  let z = -1; for (const [t, j, k] of EV) { const f = t - V; if (f < 0.12 || f > dauer - 1.6) continue; if (f - z < 0.045) continue; z = f; const v = klemm(k / 6, 0.12, 0.95); p(f, 'marimba', v, CX, LEI[j]); if (k > 2.5) p(f, 'tapp', 0.35 * v, CX); }
  TR.forEach((t, k) => p(t, 'taste', 0.75, MX, k)); p(T10, 'akkord', 0.9, MX, 100); p(T10 + 0.05, 'harfe', 0.8, MX, 9);
  for (let q = erst(9.9), i = 0; q < T10 - 0.4; q += 1, i++) p(q, 'herz', 0.35 + 0.05 * i, MX); }
TON.sort((a, b) => a[0] - b[0]);
export function neu() { return Object.assign(K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }), { ruck: 0 }); }
export function schritt(w, dt) { const t = w.t % dauer; for (const [z, ...a] of TON) if (t <= z && z < t + dt) w.laut(...a); }
const lage = (s) => { const q = klemm(s * HZ, 0, D.length - 1.001), i = Math.floor(q), u = q - i; return D[i].map((x, k) => lerp(x, D[i + 1][k], u)); };
const px = (x) => CX + x * SK, py = (y) => CY - y * SK;
function kugel(c, x, y, q, f) { const g = c.createRadialGradient(x - q * 0.36, y - q * 0.42, q * 0.05, x, y, q * 1.05); g.addColorStop(0, mix(f, '#ffffff', 0.75)); g.addColorStop(0.4, f); g.addColorStop(1, mix(f, '#1a0a3a', 0.45)); fuell(c, ell(x, y, q + 4), '#ffffff'); fuell(c, ell(x, y, q), g); fuell(c, ell(x - q * 0.36, y - q * 0.46, q * 0.22, q * 0.13, -0.7), 'rgba(255,255,255,.92)'); }
function text(c, s, x, y, p, f, z = 1, a = 1, br = 980, rand = '#22124a') { if (a <= 0 || z <= 0) return; c.save(); c.globalAlpha *= klemm(a); c.translate(x, y); c.font = `900 ${p}px Zahl`; const m = c.measureText(s).width + p * 0.2, q = Math.min(z * Math.min(1, br / m), 1050 / m); c.scale(q, q); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.strokeStyle = rand; c.lineWidth = p * 0.22; c.strokeText(s, 0, 0); c.fillStyle = f; c.fillText(s, 0, 0); c.restore(); }
const auf = (s, d = 0.3) => (s < 0 ? 0 : s >= d ? 1 : 1 + 0.3 * Math.sin(PI * s / d) - (1 - s / d) ** 3), sm = (a, b, x) => { const u = klemm((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const linie = (c, P, f, b) => { c.beginPath(); P.forEach(([x, y], i) => (i ? c.lineTo(x * SK, -y * SK) : c.moveTo(x * SK, -y * SK))); c.strokeStyle = f; c.lineWidth = b; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); };
// Rad einmal zeichnen (Winkel 0), danach nur drehen
let RAD = null; function rad() { if (RAD) return RAD; const g = 1040, cv = document.createElement('canvas'); cv.width = cv.height = g; const c = cv.getContext('2d'); c.translate(g / 2, g / 2);
  for (let k = 0; k < N; k++) { c.save(); c.rotate(-(k * TAU / N + 0.2)); fuell(c, (() => { const p = new Path2D(); p.roundRect(RA * SK - 10, -13, 0.85 * SK + 12, 26, 9); return p; })(), '#ff8a1c'); fuell(c, (() => { const p = new Path2D(); p.roundRect(RA * SK - 10, -13, 0.85 * SK + 12, 13, 7); return p; })(), '#ffd84a'); c.restore(); }
  const drehe = (P, a) => P.map(([x, y]) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]);
  for (let k = 0; k < N; k++) { const A = drehe(WAND, k * TAU / N), a1 = Math.atan2(A.at(-1)[1], A.at(-1)[0]), B = drehe(WAND, (k + 1) * TAU / N), bo = Array.from({ length: 9 }, (_, i) => { const a = a1 + i / 8 * TAU / N; return [RA * Math.cos(a), RA * Math.sin(a)]; }); c.beginPath(); [...A, ...bo, ...B.slice().reverse()].forEach(([x, y], i) => (i ? c.lineTo(x * SK, -y * SK) : c.moveTo(x * SK, -y * SK))); c.closePath(); c.fillStyle = mix(BUNT[k], '#ffffff', 0.7); c.fill(); }
  for (let k = 0; k < N; k++) { const A = drehe(WAND, k * TAU / N); linie(c, A, '#3a1a9a', 20); linie(c, A, '#8a5aff', 12); }
  zieh(c, ell(0, 0, RA * SK + 11), '#5a24b8', 24); zieh(c, ell(0, 0, RA * SK + 11), '#9a62ff', 15); zieh(c, ell(0, 0, RA * SK + 7), 'rgba(255,255,255,.5)', 3);
  { const q = c.createRadialGradient(-30, -36, 8, 0, 0, RI * SK); q.addColorStop(0, '#ffe88a'); q.addColorStop(0.6, '#ffb81c'); q.addColorStop(1, '#d87a08'); fuell(c, ell(0, 0, RI * SK), q); zieh(c, ell(0, 0, RI * SK - 4), '#ffffff', 7); }
  // Stern als Merkzeichen für ganze Runden
  c.save(); c.rotate(-(PI / 2 - D[0][0] / 1e4)); c.translate(RA * SK * 0.0 + RI * SK * 0.58, 0); c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * PI / 5, r = i % 2 ? 13 : 30; c.lineTo(r * Math.cos(a), r * Math.sin(a)); } c.closePath(); c.fillStyle = '#ff3a6a'; c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.lineJoin = 'round'; c.stroke(); c.restore();
  return (RAD = cv); }
export function male(c, w) { const t = w.t % dauer, s = Math.min(t + V, RUHE), L = lage(s), a = L[0] / 1e4, n = (D[0][0] - L[0]) / 1e4 / TAU, ende = dauer - FALL; c.save();
  { const k = 26 * Math.exp(-t * 7); if (k > 0.4) c.translate(k * Math.sin(t * 90), k * 0.6 * Math.cos(t * 75)); }
  { const g = c.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#3a2ad0'); g.addColorStop(0.55, '#7a5aff'); g.addColorStop(1, '#ff8ac8'); c.fillStyle = g; c.fillRect(-60, -60, 1200, 2040); }
  for (let k = 0; k < 6; k++) { const q = ell(CX, CY, 620 + k * 150); zieh(c, q, 'rgba(255,255,255,.05)', 60); }
  // Ständer
  for (const v of [-1, 1]) { const p = new Path2D(`M${CX - v * 20} ${CY}L${CX + v * 250} 1800L${CX + v * 330} 1800L${CX + v * 44} ${CY}Z`); fuell(c, p, v < 0 ? '#2a1a8a' : '#3422a0'); } fuell(c, (() => { const p = new Path2D(); p.roundRect(CX - 390, 1780, 780, 50, 20); return p; })(), '#22146e'); fuell(c, (() => { const p = new Path2D(); p.roundRect(CX - 390, 1780, 780, 16, 8); return p; })(), '#5a48d8');
  // Schatten, Rad, Kugeln
  fuell(c, ell(CX + 16, CY + 20, RA * SK + 24), 'rgba(20,8,70,.28)'); const R = rad(); c.save(); c.translate(CX, CY); c.rotate(-a); c.drawImage(R, -520, -520); c.restore();
  for (let k = 0; k < N; k++) { const f = BUNT[k]; for (let q = 5; q > 0; q--) { const z = s - q * 0.022; if (z < 0) continue; const M = lage(z); fuell(c, ell(px(M[1 + k * 3] / 100), py(M[2 + k * 3] / 100), RB * SK * (1 - q * 0.1)), rgba(f, 0.16)); } kugel(c, px(L[1 + k * 3] / 100), py(L[2 + k * 3] / 100), RB * SK - 3, f); }
  fuell(c, ell(CX, CY, 20), '#ffffff'); fuell(c, ell(CX, CY, 11), '#5a24b8');
  // schwere Kugel: am Anfang prallt sie ab, am Ende kommt die nächste
  { let g = null; if (t < 0.7) { const q = Math.min(G.length - 1.001, (t + V) * HZ), i = Math.floor(q); g = [0, 1].map((k) => lerp(G[i][k], G[i + 1][k], q - i)); } else if (t > ende) { const u = (t - ende) / FALL, y1 = G[Math.round(V * HZ)][1]; g = [G[0][0], y1 + (1 - u) * 13]; } if (g) { const x = px(g[0]), y = py(g[1]), r = 0.62 * SK; schein(c, x, y, r * 2.4, '#ffffff', 0.35); kugel(c, x, y, r, '#2a2f4a'); text(c, '1 TON', x, y + 4, 34, '#ffffff', 1, 1, 100, '#11142a'); } }
  if (t < 0.5) { const u = t / 0.5; zieh(c, ell(px(4.45), py(0.2), 60 + 380 * raus(u)), rgba('#ffffff', 0.9 * (1 - u)), 26 * (1 - u) + 1); }
  c.restore();
  // Zähler
  const k = Math.floor(n + 0.005), l = k >= 1 && k < 10 ? TR[k - 1] : k >= 10 ? T10 : -9, fertig = t >= T10 && t < ende, F = fertig ? '#7affa0' : n > 9 ? '#ff8aa8' : '#ffe45a';
  const zA = 1 - sm(ende, ende + 0.25, t); text(c, Math.min(10, Math.max(0, n)).toFixed(2), MX, 436, 190, F, 1 + 0.16 * Math.exp(-Math.max(0, t - l) * 6) * (t >= l ? 1 : 0), t > ende ? zA : sm(0.5, 0.8, t)); text(c, 'TURNS', MX, 560, 62, '#ffffff', 1, t > ende ? zA : sm(0.5, 0.8, t));
  const S = (x, von, bis, f, p = 130) => { const v = t - von; if (v < 0 || t > bis) return; text(c, x, MX, 250, p, f, von <= 0 ? 1 : auf(v), 1 - sm(bis - 0.2, bis, t)); };
  S('SPINS FOREVER?', -1, 5.4, '#ffffff', 126); S('GUESS THE TURNS!', 6, 9, '#ffe45a'); S('STILL GOING...', TR[4] + 0.1, TR[4] + 3, '#ffffff'); S('GETTING SLOWER', TR[6] + 0.1, TR[6] + 3, '#ffb87a'); S('9 TURNS! ONE MORE?', TR[8] + 0.1, TR[8] + 3.4, '#ff8aa8'); S('COME ON...', erst(9.72), erst(9.72) + 2.6, '#ffe45a'); S('SO CLOSE!!!', erst(9.93), erst(9.965), '#ff8aa8', 150); S('STOP... OR 10?', erst(9.965) + 0.1, T10 - 0.1, '#ffffff', 150); S('EXACTLY 10!', T10 + 0.05, ende + 0.1, '#7affa0', 160); if (t > ende + 0.15) S('SPINS FOREVER?', ende + 0.15, dauer + 9, '#ffffff', 126); }
