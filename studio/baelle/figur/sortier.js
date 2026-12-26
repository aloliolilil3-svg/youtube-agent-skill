// Sortier-Maschine (428): 182 gemischte Bälle rollen durch eine Schlangen-Bahn auf eine Rampe aus 7 farbigen Klappen. Jeder Ball fällt nur durch seine eigene Farbe. Null Fehler – bis eine goldene Kugel kommt, die keine Farbe hat und unten auf den roten Knopf rollt.
// Echte Physik (planck.js, Daten in sortierdaten.js, gerechnet mit werkzeug/sortieren-rechnen.mjs).
import * as K from './kern.js';
import { D } from './sortierdaten.js';
const { MX, TAU, klemm, lerp, raus, rgba, mix, zieh, fuell, ell, schein } = K, PI = Math.PI;
const FA = ['#ff3d4f', '#ff9322', '#ffd21f', '#2fc765', '#1fb6ee', '#5360f0', '#c94be3'], NM = 182, R = 19, RG = 28, AB = 2.5;
const roh = Uint8Array.from(atob(D.B), (c) => c.charCodeAt(0)), Z = new Int16Array(roh.buffer), NF = Z.length / 2 / D.n;
export const eigen = true, dauer = +(D.dauer - AB - 0.1).toFixed(3), zeiten = { dauer, gold: +(D.tg - AB).toFixed(2), knopf: +(D.tk - AB).toFixed(2) };
const ort = (z, k) => { const x = klemm(z * 30, 0, NF - 1.001), a = Math.floor(x), f = x - a, i = (a * D.n + k) * 2, j = i + D.n * 2; if (Z[i] <= -3999 && Z[i + 1] <= -3999) return null; return [lerp(Z[i], Z[j], f) / 8, lerp(Z[i + 1], Z[j + 1], f) / 8]; };
const RX = (i) => 50 + 130 * i, RY = (x) => 830 + 230 * Math.pow(klemm((x - 50) / 980), 0.8);
const FL = Array.from({ length: 8 }, (_, i) => { const re = (7 - i) % 2 === 1, y = 222 + i * 73; return re ? [50, y, 976, y + 30] : [1030, y, 104, y + 30]; });
const TON = [0, 2, 4, 7, 9, 12, 14];
const JE = FA.map((_, f) => D.DU.filter((d) => d[2] === f).map((d) => d[0]));
// Aufschläge am Schluss: Boden stößt siebenmal, die Maschine schwankt
const STOSS = Array.from({ length: 7 }, (_, i) => D.tk + 0.6 + i * 0.52);
export function neu() { return Object.assign(K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }), { ruck: 0 }); }
export function schritt(w, dt) { const t = w.t % dauer, z = t + AB, um = (q) => z <= q && q < z + dt;
  for (const [q, , f] of D.DU) if (um(q)) { w.laut('marimba', 0.85, RX(f) + 65, 60 + TON[f]); w.laut('tapp', 0.25, RX(f) + 65); }
  for (const [q, , f] of D.DU) if (um(q + 0.42)) w.laut('zupf', 0.16, RX(f) + 65, 72 + TON[f]);
  for (let k = 0; k < 40; k++) if (t <= k && k < t + dt && z < D.tg - 1) w.laut('rieseln', 0.18, MX);
  if (um(D.tg - 0.95)) w.laut('akkord', 0.7, MX, 100); if (um(D.tg + 0.02)) w.laut('wisch', 0.8, 150);
  D.GS.forEach(([q, k]) => { if (um(q)) { if (k < 7) { w.laut('ping', 0.8, RX(k) + 65, k); w.laut('dumpf', k ? 0.35 : 1, RX(k) + 65, 1); w.ruck = Math.max(w.ruck, k ? 6 : 24); } else w.laut('rutsch', 0.7, 990); } });
  if (um(D.tk - 0.25)) w.laut('stille', 0.6, MX); if (um(D.tk)) { w.laut('knall', 1, 990); w.laut('klick', 1, 990); w.ruck = 34; } if (um(D.tk + 0.12)) w.laut('rutsch', 1, MX);
  STOSS.forEach((q, i) => { if (um(q)) { w.laut('dumpf', 1, MX, 1); w.laut('plopp', 0.9, MX); for (let k = 0; k < 4; k++) w.laut('marimba', 0.5, 150 + 240 * k, 55 + TON[(i * 3 + k * 2) % 7]); w.ruck = 26; } });
  w.ruck *= Math.exp(-dt * 8); }
function text(c, s, x, y, p, f, z = 1, a = 1, m0 = 960, rand = '#2b1d52') { if (a <= 0 || z <= 0) return; c.save(); c.globalAlpha *= klemm(a); c.translate(x, y); c.font = `900 ${p}px Zahl`; const b = c.measureText(s).width, q = Math.min(z * Math.min(1, m0 / b), 1030 / (b + p * 0.22)); c.scale(q, q); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.strokeStyle = rand; c.lineWidth = p * 0.22; c.strokeText(s, 0, 0); c.fillStyle = f; c.fillText(s, 0, 0); c.restore(); }
const auf = (s, d = 0.28) => (s < 0 ? 0 : s >= d ? 1 : 1 + 0.35 * Math.sin(PI * s / d) - (1 - s / d) ** 3);
const BI = {}; function bild(f, r) { const key = f + '_' + r; if (BI[key]) return BI[key]; const S = Math.ceil(r + 6) * 4, cv = document.createElement('canvas'); cv.width = cv.height = S; const c = cv.getContext('2d'); c.scale(2, 2); c.translate(S / 4, S / 4); const g = c.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r * 1.05); g.addColorStop(0, mix(f, '#ffffff', 0.55)); g.addColorStop(0.45, f); g.addColorStop(1, mix(f, '#2b1d52', 0.38)); fuell(c, ell(0, 0, r), g); fuell(c, ell(-r * 0.36, -r * 0.45, r * 0.24, r * 0.14, -0.6), 'rgba(255,255,255,.92)'); zieh(c, ell(0, 0, r - 1), rgba(mix(f, '#2b1d52', 0.55), 0.55), 2); return (BI[key] = cv); }
const kugel = (c, x, y, f, r) => { const b = bild(f, r); c.drawImage(b, x - b.width / 4, y - b.height / 4, b.width / 2, b.height / 2); };
let HG = null; function hinten() { if (HG) return HG; HG = document.createElement('canvas'); HG.width = 1080; HG.height = 1920; const c = HG.getContext('2d'), g = c.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#d8f3ff'); g.addColorStop(0.5, '#f2ecff'); g.addColorStop(1, '#ffe3ef'); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920); for (let y = 0; y < 34; y++) for (let x = 0; x < 20; x++) fuell(c, ell(x * 58 + (y % 2) * 29, y * 58, 5), 'rgba(120,110,200,.13)');
  // Rückwand der Maschine
  const p = new Path2D(); p.roundRect(26, 186, 1028, 1634, 44); c.save(); c.shadowColor = 'rgba(60,40,120,.35)'; c.shadowBlur = 40; c.shadowOffsetY = 16; fuell(c, p, '#ffffff'); c.restore(); zieh(c, p, '#2b1d52', 10); return HG; }
export function male(c, w) { const t = w.t % dauer, z = t + AB, ab = z > D.tk, e = z - D.tk, trz = ab ? D.TR[Math.min(D.TR.length - 1, Math.floor(e * 30))] : [0, 0], wy = -trz[0] * 100, sw = ab && e > 0.6 && e < 4.54 ? -34 * Math.sin(PI * (e - 0.6) / 0.52) : 0, by = -trz[1] * 100;
  c.save(); if (w.ruck > 0.3) c.translate(w.ruck * Math.sin(w.t * 91) * 0.4, w.ruck * Math.cos(w.t * 77) * 0.4); c.fillStyle = '#f2ecff'; c.fillRect(-90, -60, 1260, 2040); c.translate(sw, 0); c.drawImage(hinten(), 0, 0);
  // Gläser
  const drin = JE.map((a) => a.filter((q) => q <= z).length); for (let f = 0; f < 7; f++) { const x = RX(f), y0 = RY(x) + 14, y1 = RY(x + 130) + 14, p = new Path2D(`M${x} ${y0}L${x + 130} ${y1}V1790H${x}Z`); const l = JE[f].filter((q) => q <= z).pop() ?? -9, bl = klemm(1 - (z - l) / 0.3); fuell(c, p, rgba(ab ? '#ff3d4f' : FA[f], ab ? 0.1 : 0.13 + 0.22 * bl)); if (!ab || e < 0.15) text(c, String(drin[f]), x + 65, y1 + 62, 62, FA[f], 1 + 0.25 * bl, 0.9, 110, '#ffffff'); }
  { const p = new Path2D(`M960 ${RY(960) + 14}L1026 ${RY(1026) + 14}V1790H960Z`); fuell(c, p, 'rgba(43,29,82,.12)'); }
  // Bälle
  for (let k = 0; k < NM; k++) { const q = ort(z, k); if (q) kugel(c, q[0], q[1], FA[D.F[k]], R); }
  // Bahn
  for (const [a, b, x, y] of FL) { const p = new Path2D(`M${a} ${b + 5}L${x} ${y + 5}`); zieh(c, p, '#2b1d52', 13); zieh(c, p, '#a99cf0', 6); fuell(c, ell(x, y + 5, 8), '#2b1d52'); }
  for (const [a, b] of FL.slice(1)) { const v = a < 500 ? 1 : -1, y = b + 1.3; const p = new Path2D(`M${a} ${y - 40}Q${a} ${y} ${a + v * 40} ${y}L${a} ${y}Z`); fuell(c, p, '#a99cf0'); zieh(c, new Path2D(`M${a} ${y - 40}Q${a} ${y} ${a + v * 40} ${y}`), '#2b1d52', 5); }
  // Trennwände
  if (wy < 900) for (let i = 1; i < 7; i++) { const x = RX(i), y = RY(x) + 14 + wy; if (y < 1790) { c.save(); c.beginPath(); c.rect(0, 0, 1080, 1790 + Math.min(0, by)); c.clip(); zieh(c, new Path2D(`M${x} ${y}V1800`), '#2b1d52', 7); c.restore(); } } zieh(c, new Path2D(`M960 ${RY(960) + 14}V1790`), '#2b1d52', 7);
  // farbige Klappen
  for (let f = 0; f < 7; f++) { const x = RX(f), a = RY(x), b = RY(x + 130), l = JE[f].filter((q) => q <= z).pop() ?? -9, u = klemm(1 - (z - l) / 0.22), gk = D.GS.find((q) => q[1] === f), gl = gk && z >= gk[0] ? klemm(1 - (z - gk[0]) / 0.5) : 0, p = new Path2D(`M${x + 2} ${a}L${x + 128} ${b}V${b + 22}L${x + 2} ${a + 22}Z`); c.save(); if (u > 0) c.globalAlpha = 1 - 0.45 * u; fuell(c, p, mix(FA[f], '#ffffff', Math.max(0.5 * u, 0.7 * gl))); c.restore(); zieh(c, p, '#2b1d52', 5); if (u > 0) schein(c, x + 65, (a + b) / 2 + 10, 110, FA[f], 0.4 * u); }
  // Boden, Knopf
  { const p = new Path2D(); p.roundRect(40, 1790 + by, 924, 24, 8); fuell(c, p, '#a99cf0'); zieh(c, p, '#2b1d52', 5); if (by < -4) for (let i = 0; i < 6; i++) { const x = 120 + 152 * i, h = -by; const q = new Path2D(`M${x} ${1814 + by}`); for (let j = 1; j <= 6; j++) q.lineTo(x + (j % 2 ? 18 : -18), 1814 + by + h * j / 6); zieh(c, q, '#2b1d52', 6); } }
  { const dr = ab ? 14 : 0, pu = ab ? 0 : 0.5 + 0.5 * Math.sin(t * 5); if (pu) schein(c, 995, 1770, 70, '#ff3d4f', 0.35 * pu); const p = new Path2D(); p.roundRect(970, 1764 + dr, 50, 32, 10); fuell(c, p, '#ff1f3d'); zieh(c, p, '#2b1d52', 5); }
  // goldene Kugel mit Strahlen
  const G = z >= D.tg ? ort(z, NM) : null; if (G) { schein(c, G[0], G[1], 120, '#ffe27a', 0.5); c.save(); c.translate(G[0], G[1]); c.rotate(t * 1.6); for (let i = 0; i < 8; i++) { c.rotate(TAU / 8); fuell(c, new Path2D('M-5 -36L0 -58L5 -36Z'), '#ffc21a'); } c.restore(); kugel(c, G[0], G[1], '#ffc21a', RG); zieh(c, ell(G[0], G[1], RG), '#7a4a00', 4); }
  // Funken beim Aufprall und Knopf
  const spritz = (q, x, y, f, n, v) => { const s = z - q; if (s < 0 || s > 0.9) return; for (let i = 0; i < n; i++) { const a = -PI * ((i + 0.5) / n), g = v * (0.6 + 0.4 * ((i * 7) % 5) / 4); fuell(c, ell(x + g * s * Math.cos(a), y + g * s * Math.sin(a) + 900 * s * s, 9 * (1 - s / 0.9)), i % 2 ? f : '#ffffff'); } }; if (D.GS[0]) spritz(D.GS[0][0], 130, RY(130), '#ffc21a', 16, 700); spritz(D.tk, 990, 1750, '#ff3d4f', 20, 900);
  if (ab && e < 0.5) for (let k = 0; k < 2; k++) { const u = klemm((e - k * 0.08) / 0.42); if (u > 0 && u < 1) zieh(c, ell(990, 1760, 60 + 900 * raus(u)), rgba(k ? '#ffffff' : '#ff3d4f', 0.7 * (1 - u)), 26 * (1 - u) + 1); }
  c.restore();
  // Anzeige
  const n = drin.reduce((a, b) => a + b, 0), fertig = D.DU.at(-1)[0], y1 = 108;
  if (t < 3.4) { text(c, 'EACH BALL ONLY FALLS', MX, 58, 80, '#ffffff', 1, 1, 960); text(c, 'THROUGH ITS OWN COLOR', MX, 138, 80, '#ffd21f', 1, 1, 960); }
  else if (z < fertig + 0.35) { const l = D.DU.filter((d) => d[0] <= z).pop()[0]; text(c, `${n}`, 250, 74, 124, '#ffffff', z - l < 0.12 ? 1.07 : 1, 1, 400); text(c, 'SORTED', 250, 155, 36, '#ffd21f', 1, 1, 300); text(c, '0', 830, 74, 124, '#5af08a', 1, 1, 400); text(c, 'MISTAKES', 830, 155, 36, '#ffd21f', 1, 1, 300); }
  else if (z < D.tg + 0.1) text(c, 'PERFECT!', MX, y1 - 8, 150, '#5af08a', auf(z - fertig - 0.35), 1, 900);
  else if (z < D.tk - 0.35) { text(c, 'WAIT...', MX, 52, 72, '#ffffff', auf(z - D.tg - 0.1), 1, 900); text(c, 'WHAT COLOR IS THAT?', MX, 136, 84, '#ffd21f', auf(z - D.tg - 0.4), 1, 1000); }
  else if (z < D.tk + 0.45) text(c, ab ? 'OH NO!!!' : 'NOT THE BUTTON!', MX, y1 - 8, 130, '#ff3d4f', ab ? auf(e) : auf(z - D.tk + 0.35, 0.2), 1, 980);
  else if (z < D.tk + 4.6) text(c, 'EVERYBODY MIX!', MX, y1 - 8, 120, FA[Math.floor((e - 0.45) / 0.52) % 7], 1 + 0.1 * Math.abs(Math.cos((e - 0.6) * PI / 0.52)), 1, 900);
  else { text(c, '182 MISTAKES', MX, 60, 92, '#ff3d4f', auf(z - D.tk - 4.6), 1, 980); text(c, 'START AGAIN?', MX, 146, 66, '#ffffff', auf(z - D.tk - 5.1), 1, 900); } }
