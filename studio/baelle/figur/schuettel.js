// Schüttelkiste (482): Eine große Kugel liegt unter 619 kleinen. Die Kiste wird jede Sekunde einmal geschüttelt – die große wandert von selbst nach oben (Paranuss-Effekt).
// Bewegung vorher echt gerechnet (../werkzeug/schuettel.c: weiche Kontakte, Reibung, Drehung). Daten neu erzeugen (Ordner daten482, nicht im Repo):
//   gcc -O3 -march=native -ffast-math ../werkzeug/schuettel.c -o /tmp/sch -lm; /tmp/sch o.bin 620 80 34 1.0 48 0.45 16 0.3 → als int16 (x20) in k.bin, Radien in r.bin
import * as K from './kern.js';
const { klemm, lerp, glatt, TAU } = K, PI = Math.PI; export const eigen = true;
const [P, R] = await Promise.all([fetch('./daten482/k.bin').then((r) => r.arrayBuffer()).then((b) => new Int16Array(b)), fetch('./daten482/r.bin').then((r) => r.arrayBuffer()).then((b) => new Float32Array(b))]);
const N = R.length, Z = 2 + 2 * N, FR = P.length / Z, ST = 0.3, SCH = 33, RAUS = ST + SCH, X0 = 140, W = 800, BO = 1690, OBEN = 905;
const VOR = 0.24; export const dauer = 40.6 - VOR;
const WEISS = '#ffffff', GELB = '#ffe04a', DU = '#1a0a3e';
const F = ['#ff3d6a', '#ff7a2a', '#ffc21a', '#6ad83a', '#12c8a8', '#2a9aff', '#8a5cff', '#ff5ac0'];
const FA = Array.from({ length: N }, (_, i) => F[Math.min(7, Math.floor(P[2 + 2 * i + 1] / 20 / 930 * 8))]);
const hoch = (t) => P[Math.min(FR - 1, Math.max(0, Math.round(t * 60))) * Z + 3] / 20, H0 = hoch(0), pro = (t) => klemm((hoch(t) - H0) / (OBEN - H0));
const H = Array.from({ length: SCH + 1 }, (_, k) => hoch(ST + k)); let mx = 0; const PR = H.map((h) => (mx = Math.max(mx, klemm((h - H0) / (OBEN - H0)))));
export const stand = { bilder: FR, n: N, PR: PR.map((p) => +p.toFixed(2)) };
const M50 = ST + PR.findIndex((p) => p >= 0.5), M75 = ST + PR.findIndex((p) => p >= 0.78);
const TON = []; { const p = (t, ...a) => TON.push([t, ...a]), M = [57, 60, 64, 69, 53, 57, 60, 65, 48, 55, 60, 64, 55, 59, 62, 67];
  for (let k = 0; k < SCH; k++) { const t = ST + k; p(t, 'dumpf', 0.85, 540); p(t + 0.03, 'rieseln', 0.6, 540); p(t + 0.2, 'sand', 0.5, 540); p(t, 'harfe', 0.8, 540, Math.round(PR[k] * 14)); p(t + 0.5, 'marimba', 0.32, 420, M[k % 16]); p(t + 0.75, 'marimba', 0.24, 660, M[k % 16] + 12); if (PR[k] > 0.5) p(t + 0.25, 'marimba', 0.26, 540, M[k % 16] + 7); }
  p(M50, 'akkord', 0.7, 540, 4); p(M75, 'akkord', 0.8, 540, 7); p(RAUS, 'knall', 0.7, 540); p(RAUS + 0.03, 'akkord', 1, 540, 100); for (let i = 0; i < 12; i++) p(RAUS + 0.15 + 0.09 * i, 'harfe', 0.6, 200 + 60 * i, i); p(RAUS + 3.3, 'plopp', 1, 540); p(RAUS + 4.3, 'plopp', 1, 540); for (let i = 0; i < 16; i++) p(RAUS + 1.5 + 0.5 * i, 'marimba', 0.32, 420 + 240 * (i % 2), M[i % 16]); }
export function neu() { return Object.assign(K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }), { ruck: 0 }); }
export function schritt(w, dt) { const t = w.t + VOR; for (const [z, ...a] of TON) if (z < dauer + VOR - 0.05 && t <= z && z < t + dt) w.laut(...a); }
function text(c, s, x, y, p, f, z = 1, a = 1, r = DU, mb = 960, al = 'center') { if (a <= 0 || z <= 0) return; c.save(); c.globalAlpha *= klemm(a); c.translate(x, y); c.font = `900 ${p}px Zahl`; const q = Math.min(z, mb / (c.measureText(s).width + p * 0.2)); c.scale(q, q); c.textAlign = al; c.textBaseline = 'middle'; c.lineJoin = 'round'; if (r) { c.strokeStyle = r; c.lineWidth = p * 0.2; c.strokeText(s, 0, 0); } c.fillStyle = f; c.fillText(s, 0, 0); c.restore(); }
const auf = (s, d = 0.28) => (s < 0 ? 0 : s >= d ? 1 : 1 + 0.3 * Math.sin(PI * s / d) - (1 - s / d) ** 3);
const stern = (c, x, y, r, w, f) => { c.save(); c.translate(x, y); c.rotate(w); c.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - PI / 2, q = i % 2 ? r * 0.48 : r; c.lineTo(q * Math.cos(a), q * Math.sin(a)); } c.closePath(); c.fillStyle = f; c.lineJoin = 'round'; c.strokeStyle = f; c.lineWidth = r * 0.16; c.fill(); c.stroke(); c.restore(); };
export function male(c, w) { const t = w.t + VOR, fr = Math.min(FR - 1, Math.max(0, Math.round(t * 60))), o = fr * Z, yb = P[o] / 20, n = t < ST ? 0 : Math.min(SCH, Math.floor(t - ST) + 1), p = pro(t), raus = t - RAUS, sieg = raus >= 0, by = BO - yb;
  const G = c.createLinearGradient(0, 0, 0, 1920); G.addColorStop(0, '#3a1ab0'); G.addColorStop(0.55, '#7a2ad0'); G.addColorStop(1, '#c03aa8'); c.fillStyle = G; c.fillRect(0, 0, 1080, 1920);
  if (sieg) { c.save(); c.translate(X0 + P[o + 2] / 20, BO - P[o + 3] / 20); c.rotate(t * 0.12); c.globalAlpha = 0.22 * glatt(klemm(raus / 0.5)); c.fillStyle = GELB; for (let i = 0; i < 14; i++) { c.rotate(TAU / 14); c.beginPath(); c.moveTo(0, 0); c.lineTo(1900, -190); c.lineTo(1900, 190); c.fill(); } c.restore(); }
  // Kiste
  c.fillStyle = 'rgba(20,4,60,0.55)'; c.fillRect(X0, by - 1030, W, 1030);
  const pu = t >= ST && t < RAUS ? Math.max(0, 1 - (t - ST) % 1 / 0.4) : 0;
  for (let i = 1; i < N; i++) { const x = X0 + P[o + 2 + 2 * i] / 20, y = BO - P[o + 3 + 2 * i] / 20; K.maleKugel(c, x, y, R[i] + 0.4, FA[i]); }
  // große Kugel
  const x = X0 + P[o + 2] / 20, y = BO - P[o + 3] / 20, a = -P[o + 1] / 1000, r = R[0]; K.schein(c, x, y, r * (2.2 + 0.4 * pu + (sieg ? 0.6 : 0)), '#ffd21a', 0.55 + 0.25 * pu); K.maleKugel(c, x, y, r, '#ffc21a', 0); stern(c, x, y, r * 0.56, a, '#ffffff'); K.zieh(c, K.ell(x, y, r + 3), WEISS, 9);
  // Wände: gerade, weiß
  c.fillStyle = WEISS; c.fillRect(X0 - 16, by - 1030, 16, 1046); c.fillRect(X0 + W, by - 1030, 16, 1046); c.fillRect(X0 - 16, by, W + 32, 18); c.fillStyle = 'rgba(20,0,60,0.35)'; c.fillRect(X0 - 16 + 20, 1716, W - 8, 10);
  // Messlinie rechts: bei jedem Schütteln ein Strich
  const LX = 978, yy = (h) => BO - h; for (let k = 0; k <= Math.min(n, SCH); k++) { if (k > 0 && t < ST + k - 0.6) break; const h = H0 + PR[k] * (OBEN - H0); c.fillStyle = k % 5 ? 'rgba(255,255,255,0.75)' : GELB; c.fillRect(LX, yy(h) - 3, k % 5 ? 34 : 56, 6); }
  const ym = yy(H0 + p * (OBEN - H0)); c.fillStyle = GELB; c.beginPath(); c.moveTo(LX - 8, ym); c.lineTo(LX - 8 + 74, ym - 34); c.lineTo(LX - 8 + 74, ym + 34); c.closePath(); c.fill(); 
  text(c, `${Math.round((sieg ? 1 : p) * 100)}%`, 1008, ym - 62, 50, WEISS, 1, 1, DU, 122);
  // Texte oben
  const ein = (s, y0, g, f, a0, b0) => { if (t >= a0 && t < b0) text(c, s, 540, y0, g, f, auf(t - a0), klemm((b0 - t) / 0.2)); };
  if (t < 3.2) { text(c, 'CAN THE BIG BALL', 540, 190, 108, WEISS, 1, klemm((3.2 - t) / 0.2)); text(c, 'GET OUT?', 540, 335, 150, GELB, 1 + 0.06 * pu, klemm((3.2 - t) / 0.2)); }
  else if (!sieg) { const z = (t - ST) % 1; text(c, `${n}`, 540, 230, 270, GELB, z < 0.25 ? 1 + 0.22 * Math.sin(PI * z / 0.25) : 1, klemm((t - 3.2) / 0.15)); text(c, n === 1 ? 'SHAKE' : 'SHAKES', 540, 400, 74, WEISS, 1, klemm((t - 3.2) / 0.15)); }
  ein('NOBODY PUSHES IT', 510, 76, '#8af0ff', 7.3, 11.1); ein('SMALL BALLS SLIP UNDER IT', 510, 76, '#8af0ff', 14.3, 18.6); ein('HALFWAY!', 510, 100, '#a8ff6a', M50, M50 + 2); ein('ALMOST...', 510, 100, '#ffa0d8', M75, ST + 30.9);
  if (sieg && raus < 3.3) { text(c, 'IT IS OUT!', 540, 190, 160, GELB, auf(raus)); text(c, `${SCH} SHAKES`, 540, 350, 120, WEISS, auf(raus - 0.45)); }
  if (raus >= 3.3) { text(c, 'THAT IS WHY CRUMBS', 540, 160, 110, WEISS, auf(raus - 3.3)); text(c, 'ARE ALWAYS', 540, 285, 110, WEISS, auf(raus - 3.3)); text(c, 'AT THE BOTTOM!', 540, 425, 150, GELB, auf(raus - 4.3)); }
  if (sieg) { const e = klemm(raus / 0.7); if (e < 1) { c.save(); c.globalAlpha = 1 - e; K.zieh(c, K.ell(x, y, 90 + 900 * glatt(e)), WEISS, 26 * (1 - e) + 1); c.restore(); }
    for (let i = 0; i < 70; i++) { const a = -PI / 2 + (i / 70 - 0.5) * 2.6, v = 700 + 900 * ((i * 0.618) % 1), s = raus - 0.02 * (i % 5); if (s < 0 || s > 4) continue; const px = x + v * Math.cos(a) * s * 0.9, py = y + v * Math.sin(a) * s + 900 * s * s; if (py > 1960) continue; c.save(); c.translate(px, py); c.rotate(s * (3 + i % 4)); c.fillStyle = F[i % 8]; c.fillRect(-13, -9 * Math.cos(s * 7 + i), 26, 18 * Math.cos(s * 7 + i)); c.restore(); } } }
