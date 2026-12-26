// Labyrinth (438): Eine Kugel in einem runden Holz-Labyrinth, das sich gleichmäßig dreht. Sie malt ihren Weg bunt auf den Boden.
// Echte Rechnung (labyrinthrechnung.js): nur Schwerkraft, Stoß und Reibung. Am Ende fährt das Bild heraus: Das Labyrinth ist selbst die Kugel im nächsten Labyrinth. Ende = Anfang.
import * as K from './kern.js';
import { rechne, R0, W, RA, DICK, RB, RINGE, BZ } from './labyrinthrechnung.js';
const { MX, MY, TAU, klemm, lerp } = K, PI = Math.PI;
const G = rechne({ saat: 269, tempo: 0.55, locker: 0.3, max: 44 }), { M, X, Y, A, D, ev, ring } = G, TR = G.raus, TZ = TR + 0.75, ZD = 3.1, RD = RA + DICK + 6, F = RD / RB;
export const eigen = true, dauer = Math.round((TZ + ZD) * 60) / 60, zeiten = { TR, dauer };
const N = X.length, FA = ['#ff4a62', '#ff8a2a', '#ffc21c', '#3ac46a', '#1ea8e8', '#5a62f0', '#b44af0'], DU = ['#b81e3a', '#c85a0c', '#d0900a', '#1c8a44', '#0c74b0', '#3238b0', '#7c1eb8'];
const sm = (a, b, x) => { const u = klemm((x - a) / (b - a)); return u * u * (3 - 2 * u); };
// Weg im Labyrinth selbst (dreht mit)
const PX = X.map((x, i) => x * Math.cos(A[i]) + Y[i] * Math.sin(A[i])), PY = X.map((x, i) => -x * Math.sin(A[i]) + Y[i] * Math.cos(A[i])), LETZT = X.findIndex((x, i) => Math.hypot(x, Y[i]) > RD + 14);
const bei = (L, t) => { const z = klemm(t * BZ, 0, N - 1.001), i = Math.floor(z); return lerp(L[i], L[i + 1], z - i); };
const erste = (f, ab = 0) => { for (let i = Math.round(ab * BZ); i < N; i++) if (f(ring[i])) return i / BZ; return 99; };
const T6 = erste((k) => k === 6), TF = erste((k) => k <= 3, T6 + 4), T1 = erste((k) => k === 1, TF), TB = erste((k) => k >= 4, T1), TL = erste((k) => k === 6, TB);
Object.assign(zeiten, { T6, TF, T1, TB, TL });
// Töne: jeder Stoß ein Holzton, je weiter außen, desto höher; leises Ticken im gleichmäßigen Takt der Drehung
const TON = []; { const p = (t, ...a) => TON.push([t, ...a]), NO = [55, 60, 62, 64, 67, 69, 72]; for (const [t, , v, k, x] of ev) if (t < TR) { const s = klemm(v / 620, 0.14, 1); p(t, 'marimba', s, MX + x, NO[Math.min(6, k)]); if (v > 260) p(t, 'tapp', 0.35 * s, MX + x); }
  let q = 0; for (let i = 1; i < LETZT; i++) { const n = Math.floor(A[i] / (TAU / 24)); if (n > q) { q = n; p(i / BZ, 'klick', n % 4 ? 0.1 : 0.2, MX); } }
  let h = 0; for (let i = 0; i < LETZT; i++) if (ring[i] > h) { h = ring[i]; p(i / BZ, 'harfe', 0.5, MX, 2 * h); }
  p(T1, 'zupf', 0.8, MX, 43); p(TR, 'akkord', 1, MX, 100); p(TZ + 0.1, 'sog', 0.5, MX, 2600); p(TZ + ZD - 0.5, 'taste', 0.7, MX, 7); }
export function neu() { return Object.assign(K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }), { ruck: 0 }); }
export function schritt(w, dt) { const t = w.t % dauer; for (const [z, ...a] of TON) if (t <= z && z < t + dt) w.laut(...a); }
const wand = new Path2D(); for (const [r, a, b] of M.B) { wand.moveTo(r * Math.cos(a), r * Math.sin(a)); wand.arc(0, 0, r, a, b); } for (const [q, a, b] of M.S) { wand.moveTo(a * Math.cos(q), a * Math.sin(q)); wand.lineTo(b * Math.cos(q), b * Math.sin(q)); }
const farbig = Array.from({ length: RINGE + 1 }, () => new Path2D()); for (const [r, a, b, k] of M.B) { farbig[k].moveTo(r * Math.cos(a), r * Math.sin(a)); farbig[k].arc(0, 0, r, a, b); } for (const [q, a, b, k] of M.S) { farbig[k].moveTo(a * Math.cos(q), a * Math.sin(q)); farbig[k].lineTo(b * Math.cos(q), b * Math.sin(q)); }
// Kugel: glänzend, mit weißem Ringmuster (ein winziges Labyrinth). R = Halbmesser
function kugel(c, r, w) { const g = c.createRadialGradient(-r * 0.36, -r * 0.42, r * 0.04, 0, 0, r); g.addColorStop(0, '#7c96ff'); g.addColorStop(0.32, '#2c42c0'); g.addColorStop(1, '#0c1450'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill();
  c.save(); c.rotate(w); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = r * 0.12; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, r * 0.62, 0.35, 2.7); c.moveTo(r * 0.62 * Math.cos(3.5), r * 0.62 * Math.sin(3.5)); c.arc(0, 0, r * 0.62, 3.5, 5.85); c.moveTo(r * 0.26, 0); c.arc(0, 0, r * 0.26, 0, 4.4); c.stroke(); c.restore();
  c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.ellipse(-r * 0.4, -r * 0.5, r * 0.2, r * 0.12, -0.7, 0, TAU); c.fill(); }
// Weg als bunte Farbspur, Farbe wandert mit der Zeit
function spur(c, bis) { c.lineCap = c.lineJoin = 'round'; const n = Math.min(LETZT, Math.floor(bis * BZ)), ST = 24; for (const [b, a] of [[25, 0.95]]) { c.lineWidth = b; c.globalAlpha = a; for (let i = 0; i < n; i += ST) { c.strokeStyle = `hsl(${(200 + 400 * i / LETZT) % 360} 95% ${i % (2 * ST) ? 73 : 74}%)`; c.beginPath(); c.moveTo(PX[i], PY[i]); for (let j = i + 1; j <= Math.min(n, i + ST); j++) c.lineTo(PX[j], PY[j]); if (i + ST >= n && n < LETZT) c.lineTo(...jetzt); c.stroke(); } } c.globalAlpha = 1; }
let jetzt = [0, 0];
// ein Labyrinth um (0,0), Winkel a, Spur bis Zeit t (0 = noch keine)
function scheibe(c, a, t, hell = 1) { c.save(); c.save(); c.globalAlpha *= hell; c.fillStyle = 'rgba(120,70,20,.16)'; c.beginPath(); c.arc(10, 18, RD + 7, 0, TAU); c.fill(); c.fillStyle = '#fffaf0'; c.beginPath(); c.arc(0, 0, RD, 0, TAU); c.fill();
  for (let k = 0; k < RINGE; k += 2) { c.strokeStyle = 'rgba(232,190,120,.26)'; c.lineWidth = W; c.beginPath(); c.arc(0, 0, R0 + (k + 0.5) * W, 0, TAU); c.stroke(); } c.restore();
  c.rotate(a); if (t > 0) spur(c, t); c.lineCap = 'round';
  const sx = 5 * Math.cos(a) + 9 * Math.sin(a), sy = -5 * Math.sin(a) + 9 * Math.cos(a); c.save(); c.translate(sx, sy); c.strokeStyle = 'rgba(90,50,20,.26)'; c.lineWidth = 11; c.stroke(wand); c.restore();
  const ux = 3 * Math.sin(a), uy = 3 * Math.cos(a); farbig.forEach((p, k) => { c.save(); c.translate(ux, uy); c.strokeStyle = DU[k]; c.lineWidth = 11; c.stroke(p); c.restore(); }); farbig.forEach((p, k) => { c.strokeStyle = FA[k]; c.lineWidth = 10; c.stroke(p); }); c.save(); c.translate(-ux * 0.6, -uy * 0.6); c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2.6; c.stroke(wand); c.restore(); c.restore(); }
function text(c, s, x, y, p, f, z = 1, a = 1, br = 960) { if (a <= 0 || z <= 0) return; c.save(); c.globalAlpha *= klemm(a); c.translate(x, y); c.font = `900 ${p}px Zahl`; const q = z * Math.min(1, br / (c.measureText(s).width + p * 0.2)); c.scale(q, q); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.strokeStyle = '#ffffff'; c.lineWidth = p * 0.26; c.strokeText(s, 0, 0); c.fillStyle = f; c.fillText(s, 0, 0); c.restore(); }
const auf = (s, d = 0.3) => (s < 0 ? 0 : s >= d ? 1 : 1 + 0.3 * Math.sin(PI * s / d) - (1 - s / d) ** 3);
export function male(c, w) { const t = w.t % dauer, e = sm(TZ, TZ + ZD, t), z = Math.pow(F, -e); c.save();
  { const g = c.createRadialGradient(MX, MY - 120, 200, MX, MY, 1150); g.addColorStop(0, '#fff6e2'); g.addColorStop(0.55, '#ffe6b8'); g.addColorStop(1, '#f7c98a'); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920); }
  // nächstes, größeres Labyrinth
  if (e > 0) { c.save(); c.translate(MX, MY); c.scale(z * F, z * F); scheibe(c, 0, 0, sm(0, 0.3, e)); c.restore(); }
  c.save(); c.translate(MX, MY); c.scale(z, z); const a = bei(A, t), x = bei(X, t), y0 = bei(Y, t); jetzt = [x * Math.cos(a) + y0 * Math.sin(a), -x * Math.sin(a) + y0 * Math.cos(a)]; const zu = sm(0.62, 0.94, e);
  // Schatten der Kugel, die das Labyrinth selbst ist
  if (e > 0) { c.fillStyle = `rgba(90,50,20,${0.28 * zu})`; c.beginPath(); c.ellipse(RD * 0.28, RD * 0.42, RD, RD, 0, 0, TAU); c.fill(); }
  if (zu < 1) scheibe(c, a, Math.max(0.001, t)); if (zu > 0) { c.save(); c.globalAlpha = zu; kugel(c, RD, 0); c.restore(); }
  // die Kugel
  if (e < 0.35) { const s = t - (N - 1) / BZ, i = N - 1, vy = (Y[i] - Y[i - 1]) * BZ, vx = (X[i] - X[i - 1]) * BZ, bx = s > 0 ? X[i] + vx * s : x, by = s > 0 ? Y[i] + vy * s + 750 * s * s : y0; c.save(); c.translate(bx, by); c.fillStyle = 'rgba(90,50,20,.28)'; c.beginPath(); c.arc(RB * 0.28, RB * 0.42, RB, 0, TAU); c.fill(); kugel(c, RB, bei(D, t)); c.restore(); }
  c.restore();
  // Ringzähler: sechs Punkte
  { const k = Math.min(6, ring[Math.min(N - 1, Math.floor(t * BZ))]), an = 1 - sm(TZ, TZ + 0.5, t) + sm(dauer - 0.5, dauer, t); if (an > 0) { c.save(); c.globalAlpha = an; for (let i = 1; i <= 6; i++) { const X0 = MX + (i - 3.5) * 74, da = i <= k && t < TZ + 1; c.fillStyle = '#ffffff'; c.beginPath(); c.arc(X0, 392, 27, 0, TAU); c.fill(); c.fillStyle = da ? FA[i] : '#ecd2a4'; c.beginPath(); c.arc(X0, 392, 20, 0, TAU); c.fill(); } c.restore(); } }
  const S = (s, von, bis, f, p = 124) => { const q = t - von; if (q < 0 || t > bis) return; text(c, s, MX, 262, p, f, von <= 0 ? 1 : auf(q), 1 - sm(bis - 0.22, bis, t)); }, NA = '#1c2470';
  S('CAN IT ESCAPE?', -1, T6 - 0.1, NA); S('SO CLOSE!', T6 + 0.1, T6 + 2.4, FA[6]); S('ALMOST...', TF - 8.2, TF - 5.6, FA[5]); S('OH NO!', TF, T1 - 0.05, FA[0], 150); S('ALL THE WAY BACK', T1, T1 + 2.2, FA[0]); S('ONE MORE TRY', TB, TB + 2.2, '#1c8a44'); S('GO! GO! GO!', TL, TR - 0.05, FA[1], 140); S('FREE!!!', TR, TZ + 0.75, '#1c8a44', 170); S('WAIT...', TZ + 0.95, TZ + 1.9, FA[0], 140); if (t > TZ + 2) S('CAN IT ESCAPE?', TZ + 2, dauer + 9, NA); c.restore(); }
