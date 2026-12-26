// Spiegel (396): Ein Licht läuft aus der Mitte gerade von Spiegel zu Spiegel, jeder Takt (1 s) ein Spiegel, ein Ton höher und eine neue Farbe, bis zur Lampe in der Ecke.
// Dann das nächste Licht, dann zwei gleichzeitig: 40 Spiegel, vier Lampen, Regenbogen-Wellen; am Schluss läuft alles zurück in die Mitte. Ende = Anfang.
import * as K from './kern.js';
const { MX, klemm, rgba, mix, zieh, schein, TAU } = K;
const TK = 1.0, MB = 47, MYY = 990, VOR = 5.45, FIN = 36, ZUR = 42;
export const eigen = true, dauer = TK * MB;
const FA = ['#ff4a6a', '#ff7a3a', '#ffb02e', '#ffe23a', '#9ae84a', '#3ad88a', '#2ad4d4', '#3aa0ff', '#6a7cff', '#a06cff', '#ff6ad0'], GOLD = '#ffe9a8';
const g4 = (u) => { const x = klemm(u); return x * x * (3 - 2 * x); };
const OF = [0, ...Array.from({ length: 11 }, (_, i) => 60 + 38 * i)], DI = [[1, 0], [0, 1], [-1, 0], [0, -1]];
// Punkte eines Weges: 0 Mitte, 1 bis 10 Spiegel, 11 Lampe; Arm k ist um k Viertel gedreht
const WEG = [0, 1, 2, 3].map((k) => Array.from({ length: 12 }, (_, n) => { if (!n) return [0, 0]; const i = n - 1, a = DI[(i + k + 3) % 4], b = DI[(i + k) % 4]; return [a[0] * OF[i] + b[0] * OF[n], a[1] * OF[i] + b[1] * OF[n]]; }));
const RU = [[0, [0]], [12, [2]], [24, [1, 3]]], START = [0, 24, 12, 24];
// wie weit ist das Licht auf Arm k: 0 bis 11 (nach außen), am Schluss zurück
const weit = (k, s) => (s >= ZUR ? 11 * (1 - g4((s - ZUR) / 4.4)) : klemm((s - START[k]) / 11) * 11);
const punkt = (k, x) => { const i = Math.min(10, Math.floor(x)), u = x - i, a = WEG[k][i], b = WEG[k][i + 1]; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; };
export function neu() { return Object.assign(K.neueWelt({ farben: [GOLD], fr: 0, stoss: false }), { an: [0, 1, 2, 3].map(() => Array(12).fill(0)), lampe: 0 }); }
export function schritt(w, dt) { const a = (w.t + VOR) / TK, e = (w.t + VOR + dt) / TK, um = Math.floor(a + 1e-9) < Math.floor(e + 1e-9), b = Math.floor(e + 1e-9) % MB;
  if (um) { const r = b < 12 ? 0 : b < 24 ? 1 : b < 36 ? 2 : 3;
    if (r < 3) { const q = b - RU[r][0]; if (q >= 1 && q <= 11) { RU[r][1].forEach((k, n) => { const [x, y] = WEG[k][q]; w.an[k][q] = 1; w.welle(MX + x, MYY + y, FA[q - 1], q === 11 ? 170 : 64, q === 11 ? 0.8 : 0.5, q === 11 ? 7 : 4); w.laut('harfe', n ? 0.6 : 1.0, MX + x * 0.7, n ? q + 2 : q); }); w.laut('tapp', 0.35, MX);
        if (q === 11) { w.laut('akkord', 0.75 + 0.1 * r, MX, 4 * r); w.laut('ring', 0.45, MX, 4 + r); } } else if (q === 0) { w.an.forEach((A) => { A[0] = 1; }); w.laut('druck', 0.4, MX); } }
    else if (b >= FIN + 1 && b < ZUR) { const n = b - FIN - 1; w.lampe = 1; w.laut('akkord', 0.8, MX, n === 4 ? 100 : 3 * n); w.welle(MX, MYY, '#ffffff', 330, 0.9, 5); [0, 1, 2, 3].forEach((k) => { w.an[k][11] = 1; const [x, y] = WEG[k][11]; w.welle(MX + x, MYY + y, FA[(n * 2) % 11], 120, 0.7, 5); }); } }
  if (b >= ZUR && b < MB) for (let k = 0; k < 4; k++) { const v = weit(k, a % MB), n = weit(k, e % MB); if (Math.ceil(v) > Math.ceil(n) && n < v) { const j = Math.ceil(n); if (j > 0 && j < 11) { w.an[k][j] = 0.8; if (k === 0) w.laut('harfe', 0.7, MX, j); } } }
  w.an.forEach((A) => { for (let i = 0; i < 12; i++) A[i] *= Math.exp(-dt * (i === 11 ? 1.8 : 3.2)); }); w.lampe *= Math.exp(-dt * 2);
}
export function male(c, w) {
  const s = ((w.t + VOR) / TK) % MB, r = s < 12 ? 0 : s < 24 ? 1 : s < 36 ? 2 : 3; K.grund(c, w, '#121633');
  // Zähler
  const zahl = s >= ZUR ? [0, 1, 2, 3].reduce((m, k) => m + Math.min(10, Math.floor(weit(k, s))), 0) : [0, 1, 2, 3].reduce((m, k) => m + Math.min(10, Math.floor(weit(k, s) + 1e-6)), 0);
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = mix(GOLD, '#ffffff', 0.35); c.font = '800 150px Zahl'; c.globalAlpha = klemm(0.35 + zahl); c.fillText(String(zahl), MX, 225); c.globalAlpha = 1; c.font = '800 40px Zahl'; c.letterSpacing = '4px';
  const T = [['ONE LIGHT. TEN MIRRORS.', -9, 11.4], ['ONE MORE LAMP', 12.1, 23.4], ['NOW TWO AT ONCE', 24.1, 35.4], ['40 MIRRORS!', 36.6, 41.8], ['AND BACK...', 42.2, 46.2]].find(([, a, b]) => s >= a && s < b);
  if (T) { c.fillStyle = `rgba(216,222,255,${0.95 * klemm((s - T[1]) / 0.25) * klemm((T[2] - s) / 0.25)})`; c.fillText(T[0], MX + 2, 345); } c.restore();
  c.save(); c.translate(MX, MYY); c.lineCap = 'round'; c.lineJoin = 'round';
  const wz = s > FIN + 1 && s < ZUR + 0.5 ? ((s - FIN - 1) % 1) * 15 - 2 : -9, hell = (i) => Math.exp(-((i - wz) ** 2) / 3);
  for (let k = 0; k < 4; k++) { const x = weit(k, s), W = WEG[k];
    // Lichtweg: gerade Stücke, jedes in seiner Farbe
    for (let i = 0; i < Math.min(11, Math.ceil(x)); i++) { const p = new Path2D(), e = x >= i + 1 ? W[i + 1] : punkt(k, x), h = Math.max(hell(i), 0.7 * w.an[k][i + 1]); p.moveTo(...W[i]); p.lineTo(...e); c.save(); c.globalCompositeOperation = 'lighter'; zieh(c, p, rgba(FA[i], 0.15 + 0.3 * h), 30); c.restore(); zieh(c, p, mix(FA[i], '#ffffff', 0.6 * h), 11 + 4 * h); zieh(c, p, rgba('#ffffff', 0.4 + 0.5 * h), 3); }
    // Spiegel
    for (let i = 1; i <= 10; i++) { const [mx, my] = W[i], u = DI[(i - 1 + k) % 4], v = DI[(i + k) % 4], tx = (u[0] + v[0]) / Math.SQRT2, ty = (u[1] + v[1]) / Math.SQRT2, nx = (u[0] - v[0]) / Math.SQRT2, ny = (u[1] - v[1]) / Math.SQRT2, h = w.an[k][i], da = x >= i - 1e-6 ? 1 : 0, p = new Path2D(), L = 17 + 4 * h, O = 7; p.moveTo(mx + nx * O - tx * L, my + ny * O - ty * L); p.lineTo(mx + nx * O + tx * L, my + ny * O + ty * L); if (h > 0.02) { c.save(); c.globalCompositeOperation = 'lighter'; zieh(c, p, rgba(FA[i - 1], 0.5 * h), 34); c.restore(); } zieh(c, p, mix(da ? '#c8d4ff' : '#4a568e', '#ffffff', h), 9); }
    // Lampe
    const [lx, ly] = W[11], an = klemm((x - 10.9) / 0.1), h = Math.max(w.an[k][11], 0); schein(c, lx, ly, 90 + 60 * h, GOLD, 0.55 * an + 0.35 * h); c.fillStyle = mix('#2a3262', GOLD, an); c.beginPath(); c.arc(lx, ly, 27 + 7 * h, 0, TAU); c.fill(); c.lineWidth = 7; c.strokeStyle = mix('#5a68a8', '#ffffff', an); c.stroke();
  }
  // Mitte und laufende Lichter
  schein(c, 0, 0, 80, GOLD, 0.4 + 0.3 * w.an[0][0]); c.fillStyle = GOLD; c.beginPath(); c.arc(0, 0, 19 + 6 * w.an[0][0], 0, TAU); c.fill();
  for (let k = 0; k < 4; k++) { const x = weit(k, s); if (x < 0.01 || (x > 10.995 && s < ZUR)) continue; const [px, py] = punkt(k, x); schein(c, px, py, 78, GOLD, 0.7); K.maleKugel(c, px, py, 20, GOLD); }
  c.restore(); K.davor(c, w);
}
