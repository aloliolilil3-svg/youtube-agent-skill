// Stapel (446): Bälle übereinander fallen lassen. Jeder ist 10-mal leichter als der darunter; der oberste bekommt fast das Doppelte an Tempo dazu.
// Echte Stoßgesetze (elastisch, ohne Luft) und echte Erdanziehung: 1 m, 7 m, 32 m … Bei 12 Bällen kommt er gerade noch zurück, bei 13 nie mehr. Alles im wahren Maßstab.
import * as K from './kern.js';
const { MX, TAU, klemm, lerp } = K, PI = Math.PI, GE = 9.81, RE = 6.371e6, YG = 1500, HO = 860;
export const eigen = true;
const sm = (a, b, x) => { const u = klemm((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const FARB = ['#ff2a5a', '#ff7a1a', '#ffc81a', '#8ae02a', '#1ac86a', '#1ad0c8', '#1a9af8', '#4a5af8', '#9a3af0', '#e83ad8', '#ff5a9a', '#ffa05a', '#fff06a'];
const rad = (k) => 0.17 * 0.93 ** k, mitte = []; { let y = 0; for (let k = 0; k < 13; k++) { mitte.push(y + rad(k)); y += 2 * rad(k); } }
const hoehe = (n) => mitte[n - 1] + rad(n - 1);
// Stöße von unten nach oben: q = 1/10 Masse
const stoesse = (n) => { const V = Math.sqrt(2 * GE), u = [1]; for (let k = 1; k < n; k++) { const a = u[k - 1]; u[k - 1] = (0.9 * a - 0.2) / 1.1; u[k] = (0.9 + 2 * a) / 1.1; } return u.map((x) => x * V); };
const flug = (n) => { const u = stoesse(n), y = u.map((_, k) => mitte[k]), v = u.slice(), T = [[0, ...y]]; let t = 0; for (let i = 0; i < 40000; i++) { const top = n - 1, h = Math.max(2e-4, 0.004 * Math.max(0.02, y[top] / Math.max(50, Math.abs(v[top])) + 0.02 * v[top] / GE * (y[top] > 1e5 ? 0.2 : 1))); 
    for (let k = 0; k < n; k++) { const g = -GE * (RE / (RE + y[k])) ** 2; v[k] += g * h / 2; y[k] += v[k] * h; if (y[k] < rad(k)) { y[k] = rad(k); v[k] = Math.abs(v[k]); } v[k] += -GE * (RE / (RE + y[k])) ** 2 * h / 2; }
    t += h; T.push([t, ...y]); if (v[top] <= 0 || y[top] > 2.2e9) break; } return T; };
const ZAHL = [1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 13], HOCH = [0.75, 1.1, 1.3, 1.4, 1.5, 1.6, 1.8, 2.0, 2.4, 3.0, 9.8], HALT = [0.3, 0.45, 0.5, 0.55, 0.6, 0.6, 0.7, 0.8, 0.9, 1.2, 0], VOR = 1.15, RUECK = 0.62, FALL = Math.sqrt(2 / GE), DT = 0.062;
const L = []; { let t = VOR; ZAHL.forEach((n, i) => { const T = flug(n), l = { n, T, Y: T[T.length - 1][n], von: t, los: t + (i ? 0.5 : 0.1) }; l.hit = l.los + FALL; l.ab = l.hit + DT * (n - 1); l.oben = l.ab + HOCH[i]; l.halt = l.oben + HALT[i]; l.ende = l.halt + (i < 10 ? RUECK : 0); t = l.ende; L.push(l); }); }
export const dauer = Math.floor(L[10].ende * 60) / 60, stand = L.map((l) => [l.n, +l.Y.toPrecision(5), +l.ab.toFixed(2), +l.oben.toFixed(2)]);
const NAME = ['', 'A HOUSE', '10 FLOORS', 'A FERRIS WHEEL', 'A SKYSCRAPER', 'ABOVE THE CLOUDS', 'A MOUNTAIN', 'HIGHER THAN PLANES', 'SPACE!!!', 'STILL FALLS BACK!'];
const suche = (l, y) => { const T = l.T, n = l.n; let a = 0, b = T.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (T[m][n] < y) a = m; else b = m; } const u = klemm((y - T[a][n]) / Math.max(1e-9, T[b][n] - T[a][n])); return T[a].map((v, i) => lerp(v, T[b][i], u)); };
const steig = (l, t) => { const s = klemm((t - l.ab) / (l.oben - l.ab)), e = l.n === 13 ? 1 - (1 - s) ** 1.35 : 1 - (1 - s) ** 2.1; return Math.exp(lerp(Math.log(l.T[0][l.n]), Math.log(l.Y), e)); };
const lage = (n) => Array.from({ length: n }, (_, k) => 1 + mitte[k]);
function zustand(t) { // Bälle + Sichthöhe
  let i = L.findIndex((l) => t < l.ende); if (i < 0) i = 10; const l = L[i], n = l.n, basis = Math.max(1.75, 1.12 + hoehe(n)); let y, sicht = basis;
  if (t < l.los) { y = lage(n); const alt = i ? L[i - 1].n : 0; for (let k = alt; k < n; k++) { const a = klemm((t - l.von - 0.06 * (k - alt)) / 0.32); y[k] += (1 - a * a) * 1.4; } if (i) sicht = lerp(Math.max(1.75, 1.12 + hoehe(L[i - 1].n)), basis, sm(l.von, l.los, t)); else if (t < VOR) sicht = Math.exp(lerp(Math.log(3e7), Math.log(basis), sm(-0.1, VOR, t))); }
  else if (t < l.hit) y = lage(n).map((q) => q - GE * (t - l.los) ** 2 / 2);
  else if (t < l.ab) y = l.T[0].slice(1).map((q, k) => { const a = t - l.hit - DT * k; return a > 0 ? q + Math.min(0.09, a * 0.5) : q; });
  else if (t < l.halt) { y = suche(l, steig(l, t)).slice(1); sicht = (basis ** 4 + (y[n - 1] * 1.0) ** 4) ** 0.25; }
  else { const u = sm(l.halt, l.ende, t), a = l.T[l.T.length - 1].slice(1), z = lage(n); y = a.map((q, k) => Math.exp(lerp(Math.log(q), Math.log(z[k]), u))); sicht = Math.exp(lerp(Math.log((basis ** 4 + a[n - 1] ** 4) ** 0.25), Math.log(basis), u)); }
  return { i, l, n, y, s: HO / sicht, sicht }; }
// Orientierung im wahren Maßstab: [Höhe über Boden, x, Breite, Höhe, Bild]
const TON = []; { const p = (t, ...a) => TON.push([t, ...a]), NO = [60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84, 86, 88]; p(0.1, 'wisch', 0.8, MX);
  L.forEach((l, i) => { if (i) p(l.von + 0.3, 'plopp', 0.7, MX, i); p(l.hit, 'dumpf', 0.85, MX, 1); for (let k = 0; k < l.n; k++) p(l.hit + DT * k, 'marimba', 0.45 + 0.03 * k, MX, NO[k]);
    let z = 0; for (let q = 0; q < HOCH[i]; q += i === 10 ? 0.24 : 0.13) p(l.ab + 0.05 + q, 'harfe', i === 10 ? 0.42 : 0.34, MX, i === 10 ? (z++ % 15) : Math.min(14, z++)); if (i < 10) { p(l.oben, 'akkord', 0.75, MX, Math.min(12, i + 1)); p(l.halt + 0.05, 'wisch', 0.55, MX); } });
  p(L[10].ab + 0.03, 'akkord', 1, MX, 100); p(L[9].halt - 0.5, 'herz', 0.9, MX); p(L[10].von + 0.2, 'herz', 1, MX); }
export function neu() { return Object.assign(K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }), { ruck: 0 }); }
export function schritt(w, dt) { const t = w.t; for (const [z, ...a] of TON) if (t <= z && z < t + dt) w.laut(...a); }
function text(c, s, x, y, p, f, z = 1, a = 1, r = '#1a0a4a') { if (a <= 0 || z <= 0) return; c.save(); c.globalAlpha *= klemm(a); c.translate(x, y); c.font = `900 ${p}px Zahl`; const q = Math.min(z, 1030 / (c.measureText(s).width + p * 0.2)); c.scale(q, q); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.strokeStyle = r; c.lineWidth = p * 0.2; c.strokeText(s, 0, 0); c.fillStyle = f; c.fillText(s, 0, 0); c.restore(); }
const auf = (s, d = 0.28) => (s < 0 ? 0 : s >= d ? 1 : 1 + 0.3 * Math.sin(PI * s / d) - (1 - s / d) ** 3);
const HIM = [[0, '#ffe2b0'], [900, '#a8ecff'], [6000, '#58c0ff'], [16000, '#2a78f0'], [36000, '#2a34b0'], [90000, '#1c1468'], [4e5, '#0e0834'], [1e7, '#080420']];
const himmel = (a) => { if (a <= 0) return HIM[0][1]; for (let i = 1; i < HIM.length; i++) if (a < HIM[i][0]) { const p = i > 1 ? Math.log(HIM[i - 1][0]) : Math.log(2), u = (Math.log(Math.max(2, a)) - p) / (Math.log(HIM[i][0]) - p); return K.mix(HIM[i - 1][1], HIM[i][1], u); } return HIM[HIM.length - 1][1]; };
const STERN = (() => { const z = K.zufall(77); return Array.from({ length: 170 }, () => [z() * 1080, z() * 1920, 1.2 + 2.8 * z() ** 3, z() * 6]); })();
const box = (c, x, y, b, h, f, r = 0) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, b, h, r); c.fill(); }, drei = (c, f, ...p) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); }, rund = (c, x, y, r, f, ry = r) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, r, ry, 0, 0, TAU); c.fill(); };
// Bilder in Einheiten der eigenen Höhe (1 = ganz oben), y nach oben negativ
const BILD = {
  kegel: (c) => { drei(c, '#ff6a1a', [-0.3, 0], [-0.07, -1], [0.07, -1], [0.3, 0]); drei(c, '#ffffff', [-0.21, -0.38], [-0.145, -0.66], [0.145, -0.66], [0.21, -0.38]); box(c, -0.42, -0.09, 0.84, 0.09, '#d84a0a', 0.03); },
  haus: (c) => { c.scale(0.42, 1); box(c, -0.5, -0.62, 1, 0.62, '#fff2d8'); drei(c, '#ff4a5a', [-0.62, -0.58], [0, -1], [0.62, -0.58]); box(c, -0.1, -0.36, 0.2, 0.36, '#8a3a5a', 0.03); for (const x of [-0.38, 0.2]) box(c, x, -0.46, 0.18, 0.18, '#58c0ff', 0.02); },
  baum: (c) => { box(c, -0.05, -0.45, 0.1, 0.45, '#8a4a2a'); rund(c, 0, -0.68, 0.32, '#2ab85a'); rund(c, -0.1, -0.76, 0.18, '#5ae07a'); },
  block: (c) => { box(c, -0.27, -1, 0.54, 1, '#5a6af0', 0.015); box(c, 0.16, -1, 0.11, 1, '#4048c8', 0.015); for (let r = 0; r < 10; r++) for (let s = 0; s < 4; s++) box(c, -0.225 + s * 0.095, -0.965 + r * 0.095, 0.06, 0.056, (r * 7 + s * 3) % 5 ? '#ffe88a' : '#a8c0ff', 0.006); },
  rad: (c, t) => { drei(c, '#ffffff', [-0.3, 0], [-0.02, -0.53], [0.02, -0.53], [-0.22, 0]); drei(c, '#ffffff', [0.3, 0], [0.02, -0.53], [-0.02, -0.53], [0.22, 0]); c.strokeStyle = '#ff4a9a'; c.lineWidth = 0.03; c.beginPath(); c.arc(0, -0.53, 0.43, 0, TAU); c.stroke(); c.lineWidth = 0.008; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + t * 0.25, x = 0.43 * Math.cos(a), y = -0.53 + 0.43 * Math.sin(a); c.beginPath(); c.moveTo(0, -0.53); c.lineTo(x, y); c.stroke(); rund(c, x, y, 0.036, FARB[i % 12]); } rund(c, 0, -0.53, 0.05, '#ffc81a'); },
  turm: (c) => { drei(c, '#c8f4ff', [-0.008, -0.86], [0, -1], [0.008, -0.86]); box(c, -0.05, -0.88, 0.1, 0.88, '#38b8e0', 0.01); box(c, -0.085, -0.68, 0.17, 0.68, '#2a90d0', 0.008); box(c, -0.12, -0.42, 0.24, 0.42, '#2070b8', 0.008); for (let i = 0; i < 26; i++) box(c, i < 8 ? -0.04 : i < 16 ? -0.074 : -0.108, -0.86 + i * 0.033, i < 8 ? 0.08 : i < 16 ? 0.148 : 0.216, 0.012, '#d8f8ff'); },
  berg: (c) => { drei(c, '#7a5ab8', [-1.0, 0], [-0.32, -0.66], [0.25, 0]); drei(c, '#9a78d8', [-0.72, 0], [0, -1], [0.8, 0]); drei(c, '#7a58c0', [0, -1], [0.8, 0], [0.16, 0], [0.1, -0.5]); drei(c, '#ffffff', [-0.2, -0.722], [0, -1], [0.22, -0.725], [0.1, -0.78], [0.02, -0.68], [-0.08, -0.78]); },
  wolke: (c) => { for (const [x, y, r] of [[-0.9, 0, 0.42], [-0.3, -0.28, 0.6], [0.4, -0.18, 0.52], [0.95, 0.05, 0.36]]) rund(c, x, y, r, '#ffffff'); box(c, -1.2, -0.05, 2.45, 0.46, '#ffffff', 0.22); },
  flieger: (c) => { box(c, -1, -0.16, 1.9, 0.32, '#ffffff', 0.16); drei(c, '#ff4a5a', [0.55, -0.1], [0.98, -0.62], [0.98, -0.05]); drei(c, '#c8d8f8', [-0.2, 0.02], [0.42, 0.55], [0.25, 0.02]); for (let i = 0; i < 7; i++) rund(c, -0.62 + i * 0.17, -0.03, 0.04, '#2a78f0'); },
  ballon: (c) => { c.strokeStyle = '#ffffff'; c.lineWidth = 0.03; c.beginPath(); c.moveTo(0, 0.2); c.lineTo(0, 1); c.stroke(); rund(c, 0, -0.35, 0.62, '#ffffff', 0.7); rund(c, -0.2, -0.55, 0.16, '#d8e4ff', 0.22); box(c, -0.14, 0.92, 0.28, 0.24, '#ff8a1a', 0.04); },
  station: (c) => { box(c, -1.1, -0.04, 2.2, 0.08, '#c8d0e8'); for (const x of [-1.15, -0.72, 0.42, 0.85]) { box(c, x, -0.6, 0.3, 1.2, '#ffb02a', 0.02); for (let i = 1; i < 6; i++) box(c, x, -0.6 + i * 0.2, 0.3, 0.02, '#a85a0a'); } box(c, -0.22, -0.14, 0.44, 0.28, '#ffffff', 0.1); box(c, -0.09, -0.42, 0.18, 0.84, '#e8ecf8', 0.08); },
  sat: (c) => { box(c, -1.1, -0.2, 0.8, 0.4, '#4a8af8', 0.03); box(c, 0.3, -0.2, 0.8, 0.4, '#4a8af8', 0.03); box(c, -0.3, -0.3, 0.6, 0.6, '#ffc81a', 0.08); rund(c, 0, 0.42, 0.24, '#ffffff', 0.12); },
  mond: (c) => { rund(c, 0, 0, 1, '#f0ecff'); for (const [x, y, r] of [[-0.35, -0.3, 0.24], [0.3, 0.1, 0.3], [-0.2, 0.5, 0.18], [0.35, -0.55, 0.14]]) rund(c, x, y, r, '#c8c0e8'); } };
// am Boden: Höhe, x | schwebend: Höhe über Boden, x, halbe Größe (Sinnbild)
const BODEN = [['berg', 4800, -3300], ['turm', 430, 185], ['rad', 121, -62], ['block', 31, 15.5], ['baum', 12, -7.4], ['haus', 7, 3.7], ['baum', 5.5, -4.1], ['kegel', 0.6, -0.62], ['kegel', 0.6, 0.66]];
const LUFT = [['wolke', 1150, -420, 130], ['wolke', 1000, 480, 110], ['wolke', 2600, 900, 260], ['flieger', 11000, 4600, 1500], ['ballon', 34000, -13500, 3600], ['station', 4.1e5, 1.75e5, 5e4], ['sat', 3.58e7, -1.4e7, 3.2e6], ['mond', 3.6e8, 1.3e8, 2.6e7]];
const SCHILD = [['PLANE', 11000, 4600], ['SPACE STATION', 4.1e5, 1.75e5], ['SATELLITE', 3.58e7, -1.4e7], ['MOON', 3.6e8, 1.3e8]];
export function male(c, w) { const t = Math.min(w.t, dauer - 1e-6), Q = zustand(t), { l, n, y, s, i } = Q; c.save();
  { const g = c.createLinearGradient(0, 0, 0, YG); for (let k = 0; k <= 12; k++) g.addColorStop(k / 12, himmel(Math.max((YG - YG * k / 12) / s, 1200 * (Q.sicht / 5e5) ** 3))); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920); }
  { const a = sm(3e4, 2e5, 1200 / s); if (a > 0) for (const [x, z, r, p] of STERN) { c.globalAlpha = a * (0.55 + 0.35 * Math.sin(t * 1.6 + p)); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x, z, r, 0, TAU); c.fill(); } c.globalAlpha = 1; }
  const px = (x) => MX + x * s, py = (h) => YG - h * s, RP = RE * s;
  // Erde
  { const u = sm(3e4, 6e5, 1200 / s), f = K.mix('#5ad86a', '#2a8af8', u), my = YG + RP; if (RP < 26000) { const g = 1 + 0.035 + 24 / RP; c.save(); c.globalAlpha = u; const q = c.createRadialGradient(MX, my, RP * 0.985, MX, my, RP * g + 8); q.addColorStop(0, '#a8f0ff'); q.addColorStop(0.35, 'rgba(90,190,255,.55)'); q.addColorStop(1, 'rgba(90,120,255,0)'); c.fillStyle = q; c.beginPath(); c.arc(MX, my, RP * g + 8, 0, TAU); c.fill(); c.restore(); }
    c.beginPath(); if (RP < 9000) c.arc(MX, my, Math.max(5, RP), 0, TAU); else { c.moveTo(-20, 1940); for (let x = -20; x <= 1100; x += 20) { const d = x - MX; c.lineTo(x, YG + d * d / (RP + Math.sqrt(Math.max(0, RP * RP - d * d)))); } c.lineTo(1100, 1940); } c.closePath(); c.fillStyle = f; c.fill(); c.save(); c.clip();
    if (RP < 26000) { c.globalAlpha = u; for (const [x, z, a, b] of [[-0.03, 0.07, 0.17, 0.055], [0.3, 0.35, 0.24, 0.17], [-0.42, 0.5, 0.26, 0.3], [0.1, 0.95, 0.3, 0.2], [-0.35, 1.35, 0.2, 0.28], [0.5, 1.2, 0.2, 0.3], [0.05, 1.85, 0.4, 0.1]]) { rund(c, MX + x * RP, YG + z * RP, a * RP, '#4ad070', b * RP); rund(c, MX + (x + a * 0.55) * RP, YG + (z + b * 0.4) * RP, a * RP * 0.6, '#4ad070', b * RP * 0.7); } for (const [x, z, a] of [[-0.2, 0.22, 0.2], [0.28, 0.12, 0.13], [0.2, 0.7, 0.24], [-0.3, 1.05, 0.22]]) { c.globalAlpha = 0.6 * u; rund(c, MX + x * RP, YG + z * RP, a * RP, '#ffffff', a * RP * 0.16); } c.globalAlpha = 1; }
    else { c.globalAlpha = 1 - u; c.fillStyle = '#3ab858'; c.fillRect(0, YG + 90, 1080, 500); c.fillStyle = '#2a9a50'; c.fillRect(0, YG + 230, 1080, 500); c.globalAlpha = 1; } c.restore(); }
  if (RP > 40000) { c.save(); c.globalAlpha = sm(40000, 90000, RP); c.fillStyle = '#a0f080'; c.fillRect(0, YG, 1080, 12); c.restore(); }
  // Weltraum-Grenze
  { const a = sm(1.3e5, 2e5, Q.sicht) * (1 - sm(9e5, 2e6, Q.sicht)); if (a > 0) { c.save(); c.globalAlpha = a; c.setLineDash([26, 20]); c.strokeStyle = '#8af0ff'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, py(1e5)); c.lineTo(1080, py(1e5)); c.stroke(); c.restore(); text(c, 'SPACE STARTS HERE', 260, py(1e5) - 38, 40, '#8af0ff', 1, a); } }
  // Mondbahn
  { const a = sm(3e7, 2e8, Q.sicht); if (a > 0) { c.save(); c.globalAlpha = 0.4 * a; c.setLineDash([10, 16]); c.strokeStyle = '#c8c0ff'; c.lineWidth = 4; c.beginPath(); c.arc(MX, YG + RP, Math.hypot(3.6e8 + RE, 1.3e8) * s, 0, TAU); c.stroke(); c.restore(); } }
  const sicht = (h) => sm(5, 22, h) * (1 - sm(3400, 5200, h));
  for (const [b, h, x] of BODEN) { const p = h * s, a = sicht(p); if (a <= 0 || px(x) < -1.2 * p || px(x) > 1080 + 1.2 * p) continue; c.save(); c.globalAlpha = a; c.translate(px(x), YG + 5); c.scale(p, p); BILD[b](c, t); c.restore(); }
  for (const [b, h, x, g] of LUFT) { if (t < VOR && b === 'sat') continue; const p = g * s, a = sm(5, 14, p) * (1 - sm(500, 900, p)); if (a <= 0 || py(h) < -2 * p) continue; c.save(); c.globalAlpha = a * (b === 'wolke' ? 0.92 : 1); c.translate(px(x), py(h)); c.scale(p, p); BILD[b](c, t); c.restore(); }
  for (const [T, h, x] of SCHILD) { if (t < VOR) continue; const p = h * s; const a = sm(430, 640, p) * (1 - sm(1500, 1800, p)); if (a > 0) text(c, T, klemm(px(x), 170, 910), py(h) + 0.2 * p * 0.8, 42, '#ffffff', 1, a); }
  // Klappe, auf der der Stapel wartet
  { const a = t < l.los ? 1 : 1 - sm(l.los, l.los + 0.16, t), z = i < 10 || t < l.los + 1 ? a : 0, u = t < VOR ? sm(VOR - 0.3, VOR, t) : 1, off = t >= l.los ? sm(l.los, l.los + 0.16, t) * 260 : 0; const da = t < l.halt || t > l.ende - 0.12; if (z * u > 0 && s > 60) for (const v of [-1, 1]) { c.globalAlpha = z * u; box(c, MX + (v > 0 ? off : -170 - off), py(1), 170, 18, '#5a2ad0', 9); c.globalAlpha = 1; } void da; }
  // Bälle
  const fliegt = t > l.ab && t < l.halt, oben = n - 1, mind = (k) => (k === oben ? 30 : 13) * sm(0.5, 6, Q.sicht / (1.12 + hoehe(n)) - 1), im = t >= VOR - 0.35 || i > 0;
  if (fliegt || (t >= l.halt && i < 10)) { const a = fliegt ? 0.9 : 0.9 * (1 - sm(l.halt, l.ende, t)), g = c.createLinearGradient(0, py(y[oben]), 0, YG); g.addColorStop(0, K.rgba(FARB[oben], a)); g.addColorStop(1, K.rgba(FARB[oben], 0)); c.fillStyle = g; const r = Math.max(rad(oben) * s, mind(oben)); c.beginPath(); c.moveTo(MX - r * 0.8, py(y[oben])); c.lineTo(MX - 2, YG); c.lineTo(MX + 2, YG); c.lineTo(MX + r * 0.8, py(y[oben])); c.fill(); }
  if (im) for (let k = 0; k < n; k++) { const r = Math.max(rad(k) * s, mind(k)), Y = py(y[k]); if (Y < -60 || (k < oben && Q.sicht > 60 && YG - Y < 12 && fliegt)) continue; if (k === oben && fliegt) K.schein(c, MX, Y, r * 3, FARB[k], 0.55); c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(MX, Y, r + 3, 0, TAU); c.fill(); K.maleKugel(c, MX, Y, r, FARB[k]); }
  // Stöße
  for (let k = 0; k < n; k++) { const a = t - l.hit - DT * k; if (a < 0 || a > 0.4) continue; const u = a / 0.4, Y = py(k ? 2 * mitte[k - 1] - (mitte[k - 1] - rad(k - 1)) : 0), g = 40 + 330 * K.raus(u); c.save(); c.globalAlpha = 1 - u; c.strokeStyle = k ? '#ffffff' : '#ffc81a'; c.lineWidth = 16 * (1 - u) + 2; c.beginPath(); c.ellipse(MX, Y, g, g * 0.2, 0, 0, TAU); c.stroke(); c.restore(); }
  // Schrift
  const m = Math.max(0, y[oben] - rad(oben)), za = m < 1000 ? `${Math.round(m)} m` : m < 9950 ? `${(m / 1000).toFixed(1)} km` : `${Math.round(m / 1000).toLocaleString('en-US')} km`;
  if (t < VOR + 0.55) text(c, 'HOW MANY BALLS', MX, 250, 118, '#ffffff', 1, 1 - sm(VOR + 0.4, VOR + 0.55, t)), text(c, 'TO LEAVE EARTH?', MX, 385, 118, '#ffd83a', 1, 1 - sm(VOR + 0.4, VOR + 0.55, t));
  else if (t < l.halt + 0.25 || i === 10) { const v = t - Math.max(l.von + 0.12, VOR + 0.55), e = i < 10 ? 1 - sm(l.halt + 0.05, l.halt + 0.25, t) : 1; text(c, n === 1 ? '1 BALL' : `${n} BALLS`, MX, 215, 128, '#ffd83a', auf(v), e); if (t > l.ab) { const p = t > l.oben && i < 10 ? 1 + 0.12 * Math.sin(PI * klemm((t - l.oben) / 0.25)) : 1; text(c, za, MX, 372, 150, '#ffffff', p, e); if (i < 10 && NAME[i]) text(c, NAME[i], MX, 1690, 104, i === 9 ? '#ff6a7a' : '#ffffff', auf(t - l.oben), e); } else if (i === 2 && t > l.von) text(c, 'GUESS NOW!', MX, 1690, 104, '#ffffff', auf(v), 1); else if (i === 10) text(c, 'ONE MORE...', MX, 372, 110, '#ffffff', auf(v), 1 - sm(l.los + 0.3, l.los + 0.45, t)); }
  if (i === 10) { const v = t - l.oben + 2.3; text(c, 'IT NEVER', MX, 1655, 140, '#ffffff', auf(v)); text(c, 'COMES BACK', MX, 1795, 140, '#ff6a7a', auf(v - 0.25)); }
  if (t < 5 && t > VOR + 0.5) text(c, 'no air, each ball 10x lighter', MX, 1770, 50, '#ffffff', 1, sm(VOR + 0.5, VOR + 0.7, t) * (1 - sm(4.7, 5, t)));
  c.restore(); }
