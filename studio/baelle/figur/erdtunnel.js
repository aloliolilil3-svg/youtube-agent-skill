// Erdtunnel (524): Kugeln fallen durch gerade Tunnel durch die ganze Erde. Welche ist zuerst da? Alle gleichzeitig – egal wie lang der Tunnel ist.
// Echt gerechnet: In einer gleichmäßig dichten Kugel ohne Luft und Reibung zieht die Schwerkraft im Tunnel immer genau so stark zur Mitte, wie man davon entfernt ist → Schwingung mit fester Dauer (42 Minuten je Strecke).
// Darum liegen Kugeln in parallelen Tunneln zur Halbzeit auf einer Linie, und Kugeln aus EINEM Loch bilden immer einen perfekten Kreis. Nichts wird gelenkt. Schluss: In echt ist es in der Mitte über 5.000 °C heiß.
import * as K from './kern.js';
const { klemm, lerp, glatt, raus, TAU, mix, rgba } = K, PI = Math.PI; export const eigen = true;
const WEISS = '#ffffff', GELB = '#ffe04a', ROT = '#ff4a5e', BLAU = '#3ad8ff', DU = '#0a0f2c', X = 540, Y = 985, R = 455;
const hex = (h, s = 1, l = 0.6) => { const f = (n) => { const k = (n + h * 12) % 12, a = s * Math.min(l, 1 - l); return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }; return '#' + f(0) + f(8) + f(4); };
// Ein Tunnel: von Winkel a nach Winkel b auf dem Erdrand
const P = (a) => [X + R * Math.cos(a), Y + R * Math.sin(a)], tunnel = (a, b, f, r = 24) => { const [x1, y1] = P(a), [x2, y2] = P(b); return { x1, y1, x2, y2, f, r, l: Math.hypot(x2 - x1, y2 - y1) / (2 * R) }; };
const senkrecht = (q, f, r) => tunnel(-Math.acos(q), Math.acos(q), f, r); // q = seitlicher Abstand (−1 … 1), oben → unten
const weg = (p) => (1 - Math.cos(PI * p)) / 2; // p = Anteil der 42 Minuten; darf weiterlaufen (Rückweg)
// Zeitplan
const V = 0.19, A1 = 4.9, E1 = A1, S2 = E1 + 3.0, A2 = 4.6, E2 = S2 + A2, S3 = E2 + 2.5, T3 = 2.7, E3 = S3 + 3 * T3, S4 = E3 + 1.0, T4 = 3.4, E4 = S4 + 2 * T4, S5 = E4 + 0.15, T5 = 3.1, E5 = S5 + 2 * T5, S6 = E5 + 1.35, HEISS = S6 + 1.75, ENDE = HEISS + 2.6; export const dauer = ENDE;
const D1 = [senkrecht(-0.62, ROT, 34), senkrecht(0, GELB, 34), senkrecht(0.9, BLAU, 34)];
const D2 = [senkrecht(0, GELB, 34), tunnel(-0.13, 0.13, BLAU, 26)];
const N3 = 21, D3 = Array.from({ length: N3 }, (_, i) => senkrecht(lerp(-0.965, 0.965, i / (N3 - 1)), hex(i / N3 * 0.92), 17));
const N4 = 72, OBEN = -PI / 2, D4 = Array.from({ length: N4 }, (_, i) => tunnel(OBEN, OBEN + TAU * (i + 0.5) / N4, hex(i / N4), 12));
const M5 = 6, N5 = 48, D5 = Array.from({ length: M5 * N5 }, (_, i) => { const m = Math.floor(i / N5), a = OBEN + TAU * m / M5; return tunnel(a, a + TAU * ((i % N5) + 0.5) / N5, hex(m / M5), 8); });
const KM = (l) => Math.round(l * 12742 / 10) * 10, zahl = (n) => n.toLocaleString('en-US');
export const stand = { dauer, E1, S2, E2, S3, E3, S4, E4, S5, E5, S6, HEISS };
const p1 = (t) => klemm(V + (1 - V) * t / A1), p2 = (t) => klemm((t - S2) / A2), p3 = (t) => klemm((t - S3) / T3, 0, 3), p4 = (t) => klemm((t - S4) / T4, 0, 2), p5 = (t) => klemm((t - S5) / T5, 0, 2), p6 = (t) => 0.5 * klemm((t - S6) / (HEISS - S6));
const HALB1 = A1 * (0.5 - V) / (1 - V);
// Töne
const TON = []; { const p = (t, ...a) => { if (t >= 0 && t < dauer - 0.03) TON.push([t, ...a]); }, PE = [0, 2, 4, 7, 9], pen = (n, b) => b + 12 * Math.floor(n / 5) + PE[n % 5];
  p(0.02, 'wisch', 0.9, 540); p(0.02, 'treffer', 0.5, 540); for (let k = 0; k < 9; k++) p(0.35 + k * (HALB1 - 0.35) / 9, 'marimba', 0.32 + 0.03 * k, 300 + 60 * k, pen(k, 55)); p(HALB1, 'akkord', 0.7, 540, 4); p(HALB1, 'dumpf', 0.6, 540); for (let k = 0; k < 7; k++) p(HALB1 + 0.3 + k * (E1 - HALB1 - 0.5) / 7, 'herz', 0.5 + 0.06 * k, 540);
  [0, 1, 2].forEach((k) => p(E1 + 0.002 * k, 'treffer', 0.8, 300 + 240 * k)); p(E1, 'marimba', 0.9, 540, 72); p(E1 + 0.02, 'zu', 0.8, 540); p(E1 + 0.75, 'akkord', 1, 540, 7);
  p(S2 - 1.35, 'wisch', 0.8, 700); p(S2, 'klick', 0.9, 540); for (let k = 0; k < 8; k++) p(S2 + 0.4 + k * (A2 - 0.6) / 8, 'herz', 0.45 + 0.07 * k, 540); p(S2 + A2 / 2, 'taste', 0.6, 700, 6); p(E2, 'treffer', 1, 400); p(E2 + 0.003, 'treffer', 0.9, 900); p(E2, 'marimba', 0.9, 540, 79); p(E2 + 0.5, 'spuck', 0.6, 800); p(E2 + 0.55, 'akkord', 0.8, 540, 2);
  p(S3 - 1.1, 'wisch', 0.9, 540); for (let i = 0; i < N3; i++) p(S3 - 1.0 + i * 0.04, 'zupf', 0.34, 120 + 40 * i, pen(i, 52));
  for (let k = 0; k <= 3; k++) { if (k) { for (const i of [0, 5, 10, 15, 20]) p(S3 + k * T3 + 0.012 * i / 5, 'marimba', 0.55, 120 + 40 * i, pen(i / 2 | 0, 52 + 5 * (k % 2))); p(S3 + k * T3, 'treffer', 0.65, 540); } if (k < 3) { p(S3 + (k + 0.5) * T3, 'akkord', 0.55, 540, 3 + 2 * k); p(S3 + (k + 0.12) * T3, 'wisch', 0.35, 540); } }
  p(S4 - 0.75, 'sog', 0.6, 540, 700); p(S4, 'plopp', 1, 540, 2); for (let k = 0; k < 16; k++) p(S4 + 0.25 + k * (T4 - 0.4) / 16, 'harfe', 0.34 + 0.02 * k, 540 + 380 * Math.sin(k), k % 15); p(S4 + T4, 'treffer', 1, 540); p(S4 + T4, 'akkord', 0.9, 540, 9); for (let k = 0; k < 14; k++) p(S4 + T4 + 0.3 + k * (T4 - 0.5) / 14, 'harfe', 0.42 - 0.01 * k, 540 + 380 * Math.sin(k), 14 - k); p(E4, 'plopp', 1, 540, 5);
  for (let m = 0; m < M5; m++) p(S5 + 0.015 * m, 'plopp', 0.55, 200 + 130 * m, m); for (let q = 0; q < 2; q++) for (let k = 0; k < 20; k++) p(S5 + q * T5 + 0.2 + k * (T5 - 0.35) / 20, k % 2 ? 'zupf' : 'marimba', 0.4, 540 + 400 * Math.sin(k * 2.1), pen((q ? 19 - k : k) % 15, 55)); p(S5 + T5, 'treffer', 1, 540); p(S5 + T5, 'akkord', 1, 540, 11); p(E5, 'treffer', 1, 540); p(E5, 'akkord', 1, 540, 0);
  p(S6 - 0.95, 'wisch', 0.8, 540); p(S6, 'klick', 0.9, 540); p(S6 + 0.1, 'wisch', 0.8, 540); for (let k = 0; k < 6; k++) p(S6 + 0.3 + k * 0.24, 'marimba', 0.5 + 0.05 * k, 540, 60 - 0 + 2 * k); p(HEISS, 'zu', 0.6, 540); p(HEISS, 'knall', 0.8, 540); p(HEISS + 0.08, 'rieseln', 0.8, 540); p(HEISS + 0.95, 'spuck', 0.8, 540); p(ENDE - 0.6, 'wisch', 0.8, 540); }
export function neu() { return K.neueWelt({ farben: [WEISS], fr: 0, stoss: false }); }
export function schritt(w, dt) { const t = w.t; for (const [q, ...a] of TON) if (t <= q && q < t + dt) w.laut(...a); }
// Malen
function text(c, s, x, y, p, f, z = 1, a = 1, mb = 1000) { if (a <= 0 || z <= 0) return; c.save(); c.globalAlpha *= klemm(a); c.translate(x, y); c.font = `900 ${p}px Zahl`; const q = Math.min(z, mb / (c.measureText(s).width + p * 0.2)); c.scale(q, q); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.strokeStyle = DU; c.lineWidth = p * 0.2; c.strokeText(s, 0, 0); c.fillStyle = f; c.fillText(s, 0, 0); c.restore(); }
const auf = (s, d = 0.28) => (s < 0 ? 0 : s >= d ? 1 : 1 + 0.3 * Math.sin(PI * s / d) - (1 - s / d) ** 3);
const zwei = (c, a, b, u, v = u - 0.12, f = GELB) => { text(c, a, X, 170, 138, WEISS, auf(u)); text(c, b, X, 325, 118, f, auf(v)); };
const kreis = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, TAU); }, strich = (c, f, b) => { c.strokeStyle = f; c.lineWidth = b; c.stroke(); };
const ZF = K.zufall(77), STERNE = Array.from({ length: 150 }, () => [ZF() * 1080, ZF() * 1920, 1 + 2.4 * ZF(), ZF()]);
const LAND = Array.from({ length: 26 }, (_, i) => { const a = i / 26 * TAU, g = Math.sin(a * 3 + 0.8) + 0.6 * Math.sin(a * 5 + 2); return [a, g]; });
function erde(c, glut) { // Querschnitt: Ozean- und Landrand, Mantel, Kern
  for (const [x, y, r, a] of STERNE) { c.fillStyle = `rgba(200,220,255,${0.25 + 0.5 * a})`; c.fillRect(x, y, r, r); }
  let g = c.createRadialGradient(X, Y, R, X, Y, R + 70); g.addColorStop(0, 'rgba(90,190,255,.55)'); g.addColorStop(1, 'rgba(90,190,255,0)'); c.fillStyle = g; kreis(c, X, Y, R + 70); c.fill();
  g = c.createRadialGradient(X, Y, 0, X, Y, R); const M = (a, b) => mix(a, b, glut); [[0, M('#ffb45a', '#fff6c8')], [0.19, M('#e8783a', '#ffd24a')], [0.2, M('#a03c34', '#ff9a2a')], [0.53, M('#6e2a48', '#f0501e')], [0.54, M('#44245c', '#8a2424')], [0.95, M('#262056', '#4a1a30')], [1, '#141230']].forEach(([s, f]) => g.addColorStop(s, f)); c.fillStyle = g; kreis(c, X, Y, R); c.fill();
  for (const s of [0.2, 0.54]) { kreis(c, X, Y, R * s); strich(c, `rgba(255,190,140,${0.1 + 0.25 * glut})`, 3); }
  kreis(c, X, Y, R + 5); strich(c, '#2f86e8', 20); LAND.forEach(([a, h]) => { if (h > 0.25) { c.beginPath(); c.arc(X, Y, R + 7, a - 0.125, a + 0.125); strich(c, h > 1.05 ? '#e8d9a0' : '#48c064', 24); } }); kreis(c, X, Y, R - 5); strich(c, 'rgba(255,255,255,.35)', 3); }
function rohr(c, d, b, f, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.lineCap = 'butt'; const ux = (d.x2 - d.x1), uy = (d.y2 - d.y1), l = Math.hypot(ux, uy) || 1, e = 18 / l; c.beginPath(); c.moveTo(d.x1 - ux * e, d.y1 - uy * e); c.lineTo(d.x2 + ux * e, d.y2 + uy * e); strich(c, rgba(f, 0.85), b + 7); c.beginPath(); c.moveTo(d.x1 - ux * e * 1.2, d.y1 - uy * e * 1.2); c.lineTo(d.x2 + ux * e * 1.2, d.y2 + uy * e * 1.2); strich(c, '#070918', b); c.restore(); }
const ort = (d, p) => { const s = weg(p); return [lerp(d.x1, d.x2, s), lerp(d.y1, d.y2, s)]; };
function lauf(c, d, p, a = 1) { // Leuchtspur (die letzten Augenblicke) + Kugel
  c.save(); c.globalCompositeOperation = 'lighter'; const n = 9; for (let i = n; i > 0; i--) { const q = p - i * 0.012; if (q < 0) continue; const [x, y] = ort(d, q); c.fillStyle = rgba(d.f, 0.2 * (1 - i / (n + 1)) * a); kreis(c, x, y, d.r * (1 - 0.05 * i)); c.fill(); } c.restore(); const [x, y] = ort(d, p); K.maleKugel(c, x, y, d.r, d.f, 0, a); }
const deckel = (c, d, k, a = 1) => { if (k <= 0) return; const w = Math.atan2(d.y2 - d.y1, d.x2 - d.x1); c.save(); c.globalAlpha *= a; c.translate(d.x2, d.y2); c.rotate(w); c.fillStyle = WEISS; c.fillRect(d.r + 6, -d.r * 1.5 * k, 11, d.r * 3 * k); c.restore(); };
const blitz = (c, d, u) => { if (u < 0 || u > 0.5) return; kreis(c, d.x2, d.y2, d.r + 130 * raus(u / 0.5)); strich(c, rgba(d.f, 1 - u / 0.5), 12 * (1 - u / 0.5) + 1); };
const uhr = (c, m, u = 1, f = WEISS) => { text(c, `${Math.round(m)} MIN`, X, 1640, 128, f, u); };
const halb = (c, a) => { if (a <= 0) return; c.save(); c.setLineDash([26, 18]); c.beginPath(); c.moveTo(X - R - 40, Y); c.lineTo(X + R + 40, Y); strich(c, rgba(WEISS, 0.9 * a), 7); c.restore(); };
export function male(c, w) { const t = Math.min(w.t, dauer - 1e-4), g0 = c.createRadialGradient(X, Y, 100, X, Y, 1300); g0.addColorStop(0, '#1c2258'); g0.addColorStop(1, '#04050f'); c.fillStyle = g0; c.fillRect(0, 0, 1080, 1920);
  const heiss = t >= S6 - 0.9 ? glatt((t - S6 + 0.5) / 1.9) * (1 - glatt((t - ENDE + 0.65) / 0.55)) : 0; erde(c, heiss); const st = t > ENDE - 0.6;
  if (t < S2 - 1.3 || st) { // Runde 1: drei Tunnel
    const p = st ? V * glatt((t - ENDE + 0.45) / 0.45) : p1(t), a = st ? glatt((t - ENDE + 0.6) / 0.3) : 1 - glatt((t - S2 + 1.6) / 0.3); D1.forEach((d) => rohr(c, d, d.r * 2 + 10, d.f, a)); if (!st) halb(c, klemm(1 - Math.abs(t - HALB1 - 0.25) / 0.7)); D1.forEach((d) => { lauf(c, d, p, a); if (!st) { deckel(c, d, raus((t - E1 + 0.06) / 0.08), a); blitz(c, d, t - E1); } const bl = d.f === BLAU, mx = bl ? 955 : (d.x1 + d.x2) / 2 + 128, my = bl ? 165 : 0; if (a > 0.5 && (t < E1 || st)) { c.save(); c.globalAlpha = a; text(c, `${zahl(KM(d.l))}`, mx, Y + 150 + my, 58, d.f, 1, 1, 200); text(c, 'KM', mx, Y + 207 + my, 46, d.f); c.restore(); } });
    if (st) { zwei(c, 'WHICH BALL', 'ARRIVES FIRST?', 1, 1); if (a > 0) uhr(c, 42 * p); } else if (t < HALB1) { zwei(c, 'WHICH BALL', 'ARRIVES FIRST?', 1, 1); uhr(c, 42 * p); } else if (t < E1) { zwei(c, 'HALF WAY:', 'SAME LINE?!', t - HALB1); uhr(c, 42 * p); } else { zwei(c, 'ALL AT THE', 'SAME TIME!', t - E1 - 0.05, t - E1 - 0.7); uhr(c, 42, 1 + 0.25 * Math.max(0, 1 - (t - E1) / 0.3), GELB); } }
  else if (t < S3 - 1.0) { // Runde 2: durch die Mitte gegen winzig
    const a = glatt((t - S2 + 1.3) / 0.35) * (1 - glatt((t - S3 + 1.35) / 0.3)), p = p2(t); D2.forEach((d) => rohr(c, d, d.r * 2 + 10, d.f, a)); D2.forEach((d) => { lauf(c, d, p, a); deckel(c, d, raus((t - E2 + 0.06) / 0.08), a); blitz(c, d, t - E2); }); c.save(); c.globalAlpha = a; text(c, '12,740 KM', X - 200, Y + 130, 62, GELB, 1, 1, 300); text(c, `${zahl(KM(D2[1].l))} KM`, X + 268, Y + 8, 62, BLAU, 1, 1, 250); c.restore();
    if (t < E2) { zwei(c, 'OK, BUT', 'THIS TINY ONE?', t - S2 + 1.25); if (t > S2 - 0.6) uhr(c, 42 * p); } else { zwei(c, 'STILL', '42 MINUTES!', t - E2 - 0.1, t - E2 - 0.5); uhr(c, 42, 1 + 0.25 * Math.max(0, 1 - (t - E2) / 0.3), GELB); } }
  else if (t < S4 - 0.35) { // Runde 3: 21 Tunnel, hin, zurück, hin
    const a = 1 - glatt((t - S4 + 0.75) / 0.35), p = p3(t); D3.forEach((d, i) => rohr(c, d, 20, d.f, 0.5 * a * glatt((t - S3 + 1.0 - i * 0.04) / 0.15))); const q = p % 1; halb(c, p > 0 && p < 3 ? klemm(1 - Math.abs(q - 0.5) / 0.1) : 0); D3.forEach((d, i) => lauf(c, d, p, a * glatt((t - S3 + 1.0 - i * 0.04) / 0.15)));
    zwei(c, '21 TUNNELS', t < S3 + 0.5 * T3 ? 'WHO WINS NOW?' : t < E3 ? 'ONE PERFECT LINE' : 'NOBODY. EVER.', t - S3 + 0.95, t < S3 + 0.5 * T3 ? t - S3 + 0.5 : t < E3 ? t - S3 - 0.5 * T3 : t - E3); }
  else if (t < E4 + 0.02) { // Runde 4: ein Loch, 72 Tunnel → Kreis
    const p = p4(t); D4.forEach((d) => { c.beginPath(); c.moveTo(d.x1, d.y1); c.lineTo(d.x2, d.y2); strich(c, rgba(d.f, 0.2 * glatt((t - S4 + 0.35) / 0.3)), 3); }); D4.forEach((d) => lauf(c, d, p)); const [hx, hy] = P(OBEN); K.schein(c, hx, hy, 150, WEISS, p < 0.1 ? 0.8 : 0.25);
    if (t < S4 + 1.35) zwei(c, 'ONE HOLE', '72 TUNNELS', t - S4 + 0.32); else if (t < S4 + T4) zwei(c, 'WAIT...', 'IS THAT A CIRCLE?', t - S4 - 1.35, t - S4 - 1.75); else zwei(c, 'A PERFECT', 'CIRCLE!', t - S4 - T4); const u = t - S4 - T4; if (u > 0 && u < 0.6) { kreis(c, X, Y, R + 120 * raus(u / 0.6)); strich(c, rgba(WEISS, 1 - u / 0.6), 16 * (1 - u / 0.6) + 1); } }
  else if (t < S6 - 0.9) { // Runde 5: sechs Löcher, 288 Kugeln
    const p = p5(t); D5.forEach((d) => { c.beginPath(); c.moveTo(d.x1, d.y1); c.lineTo(d.x2, d.y2); strich(c, rgba(d.f, 0.05), 2); }); const a = 1 - glatt((t - S6 + 1.2) / 0.3); D5.forEach((d) => { const [x, y] = ort(d, p); K.maleKugel(c, x, y, d.r, d.f, 0, a); }); for (let m = 0; m < M5; m++) { const [x, y] = P(OBEN + TAU * m / M5); K.schein(c, x, y, 130, D5[m * N5].f, (p < 0.08 || p > 1.92 ? 0.8 : 0.2) * a); }
    const n = `${M5 * N5} BALLS`; if (t < S5 + T5) zwei(c, n, '6 HOLES', t - S5 + 0.02); else if (t < E5) zwei(c, n, 'NOT ONE IS LATE', 1, t - S5 - T5); else zwei(c, 'SO LET’S', 'BUILD IT!', t - E5 - 0.1, t - E5 - 0.35); }
  else { // Schluss: in echt
    const d = D1[1], p = p6(t), h = t >= HEISS, a = glatt((t - S6 + 0.9) / 0.3), z = glatt((t - S6 - 0.5) / 1.2), f = mix(GELB, '#ff3010', z); rohr(c, d, d.r * 2 + 10, h ? '#ff9a3a' : d.f, a); if (!h) { K.schein(c, ...ort(d, p), 60 + 160 * z, '#ff7a20', 0.9 * z); lauf(c, { ...d, f, r: d.r * (1 - 0.35 * glatt((t - HEISS + 0.4) / 0.4)) }, p, a); } else { const u = t - HEISS; for (let i = 0; i < 26; i++) { const q = i * 2.4, v = 60 + 170 * ((i * 37 % 100) / 100), r = (10 + 26 * ((i * 53 % 100) / 100)) * (0.5 + u) * klemm(1.7 - u); if (r > 0) { c.fillStyle = `rgba(${230 - i * 3},${225 - i * 4},${235 - i * 2},${0.55 * klemm(1.5 - u)})`; kreis(c, X + Math.cos(q) * v * raus(u / 0.9), Y + Math.sin(q) * v * 0.6 * raus(u / 0.9) - 120 * u, r); c.fill(); } } }
    if (!h) zwei(c, 'SO LET’S', 'BUILD IT!', 1, 1); else zwei(c, 'OH. THE CORE IS', '5,000°C HOT', t - HEISS - 0.35, t - HEISS - 0.75, '#ff8a3a'); }
  text(c, 'NO AIR • NO FRICTION • SOLID ROCK EARTH', X, 1790, 34, '#8a94c8', 1, t < S6 - 0.9 || st ? 0.9 : 0); }
