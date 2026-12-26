// Schloss (392): Acht Ringe mit Lücken drehen sich bei jedem Takt (1,2 s) ein Stück und rasten ein. Genau dann passt das Licht gerade durch die Lücke. Erst 1 Licht, dann 2, dann 4 bis in die Mitte;
// zum Schluss laufen 8 Lichter gleichzeitig wieder hinaus. Ende = Anfang.
import * as K from './kern.js';
const { MX, klemm, rgba, mix, zieh, schein, TAU } = K;
const TK = 1.2, MB = 40, MYY = 985, VOR = 0.42, RI = Array.from({ length: 8 }, (_, i) => 96 + 52 * i), OB = -Math.PI / 2;
export const eigen = true, dauer = TK * MB;
const FA = ['#ff4a6a', '#ff8a2e', '#ffd43a', '#5ae06a', '#2ad4d4', '#4a94ff', '#9a6cff', '#ff6ad0'], GOLD = '#ffe9a8';
const g4 = (u) => { const x = klemm(u); return x * x * (3 - 2 * x); };
// Runden: Anfangstakt, Zahl der Lichter; 4. Runde läuft nach außen
const RU = [[0, 1], [10, 2], [20, 4], [30, 8]], quert = (i, r) => (r < 3 ? RU[r][0] + 8 - i : 31 + i);
// Winkel je Ring und Takt: zwischen zwei Durchgängen gleich große Schritte, beim Durchgang liegt die Lücke genau richtig
const PO = RI.map((_, i) => { const d = i % 2 ? -1 : 1, c = [0, 1, 2, 3].map((r) => quert(i, r)), w = [0]; for (let r = 0; r < 3; r++) { const sp = TAU / RU[r + 1][1], n = c[r + 1] - c[r]; w.push(w[r] + Math.max(1, Math.round((n * 0.56) / sp)) * sp); } const n = c[0] + MB - c[3]; w.push(Math.ceil((w[3] + n * 0.42) / TAU) * TAU);
  const cc = [...c, c[0] + MB], P = []; for (let b = 0; b <= MB; b++) { const x = b < c[0] ? b + MB : b, k = [0, 1, 2, 3].find((q) => x >= cc[q] && x <= cc[q + 1]), u = (x - cc[k]) / (cc[k + 1] - cc[k]); P.push(d * (w[k] + (w[k + 1] - w[k]) * u - (b < c[0] ? w[4] : 0))); } return P; });
const winkel = (i, s) => { const b = Math.floor(s), u = g4((s - b - 0.26) / 0.46), P = PO[i]; return P[b] + (P[b + 1] - P[b]) * u; };
// Öffnung der Lücken: welche Lücke k (von 8) ist wie weit offen
const offen = (k, s) => { const ab = k === 0 ? -9 : k === 4 ? 10 : k % 2 === 0 ? 20 : 30; return k === 0 ? 1 : g4((s - ab + 0.75) / 0.6) * (1 - g4((s - 39.05) / 0.6)); };
const breit = (i, s) => { const v = g4((s - 29.25) / 0.6) * (1 - g4((s - 39.05) / 0.6)), a = 66 / RI[i]; return a + (Math.min(a, 0.45) - a) * v; };
const ST = [RI[7] + 42, ...RI.slice(1).map((r, i) => (r + RI[i]) / 2).reverse(), 54, 0], ort = (q) => { const k = Math.floor(q + 0.5), u = g4((q - k + 0.2) / 0.4); return k < 1 ? ST[0] : k > 9 ? 0 : ST[k - 1] + (ST[k] - ST[k - 1]) * u; };
// Lichter zur Zeit s (in Takten): [Winkel, Abstand, Deckkraft, Startabstand]
const lichter = (s) => { const r = Math.min(3, Math.floor(s / 10)), [b, n] = RU[r], q = s - b, a = Array.from({ length: n }, (_, k) => OB + k * TAU / n); return r < 3 ? a.map((w, k) => [w, ort(q), (r === 0 && k === 0 ? 1 : g4((q + 0.05) / 0.5)) * (1 - g4((q - 9.1) / 0.3)), ST[0]]) : a.map((w, k) => [w, ort(9 - q + 0), g4((q - 0.6) / 0.3) * (k ? 1 - g4((q - 9.0) / 0.7) : 1), 0]); };
export function neu() { return Object.assign(K.neueWelt({ farben: [GOLD], fr: 0, stoss: false, an: Array(8).fill(0), kern: 0 }), { an: Array(8).fill(0), kern: 0 }); }
export function schritt(w, dt) { const t = w.t + VOR, a = t / TK, e = (t + dt) / TK, um = (o) => Math.floor(a + o + 1e-9) < Math.floor(e + o + 1e-9), b = Math.floor(e + 1e-9) % MB, r = Math.min(3, Math.floor(b / 10)), q = b - RU[r][0], n = RU[r][1];
  if (um(0)) { const f = r < 3 ? 8 - q : q - 1, x = f >= 0 && f < 8 && (r < 3 ? q >= 1 : q <= 8);
    if (x) { w.an[f] = 1; const h = r < 3 ? q : 9 - q; w.laut('harfe', 1.0, MX, h + (r < 3 ? 0 : 1)); if (r > 0) w.laut('harfe', 0.6, MX - 150, Math.max(0, h - 2)); if (r > 1) w.laut('harfe', 0.55, MX + 150, h + 2); if (r === 3) w.laut('akkord', 0.4, MX, h); lichter(b).forEach(([z]) => w.welle(MX + RI[f] * Math.cos(z), MYY + RI[f] * Math.sin(z), FA[f], 60, 0.5, 4)); }
    else if (r < 3 && q === 9) { w.kern = 1; w.laut('akkord', 0.8 + 0.12 * r, MX, r === 2 ? 100 : 4 * r); w.laut('ring', 0.5, MX, 4 + r); w.welle(MX, MYY, '#ffffff', 200 + 130 * r, 0.8, 7); w.an.fill(0.7); }
    else if (b === 30) { w.laut('druck', 0.5, MX); } else if (b === 39) { w.laut('akkord', 0.9, MX, 0); w.an.fill(0.6); } }
  if (um(0.28)) w.laut('tapp', 0.42, MX); // Einrasten
  for (let i = 0; i < 8; i++) w.an[i] *= Math.exp(-dt * 3.4); w.kern = (w.kern || 0) * Math.exp(-dt * 2.6);
}
export function male(c, w) {
  const t = w.t + VOR, s = (t / TK) % MB, r = Math.min(3, Math.floor(s / 10)), q = s - RU[r][0], L = lichter(s); K.grund(c, w, '#121838');
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = mix(GOLD, '#ffffff', 0.35); c.font = '800 92px Zahl'; const z = RU[r][1], al = r === 0 ? 1 : g4((q + 0.1) / 0.4); c.globalAlpha = Math.max(0.0, r === 3 ? al * (1 - g4((q - 9) / 0.5)) : al * (q > 9.6 ? 1 - g4((q - 9.6) / 0.35) : 1)); if (r === 3 && q > 9.5) { c.globalAlpha = g4((q - 9.5) / 0.45); c.fillText('1 LIGHT', MX, 230); } else c.fillText(z === 1 ? '1 LIGHT' : z + ' LIGHTS', MX, 230); c.globalAlpha = 1;
  const T = [['ONE GAP. ONE SECOND.', -1, 9.5], ['NOW TWO AT ONCE', 10.2, 18.5], ['FOUR?!', 20.2, 28.5], ['EVERYBODY OUT!', 30.2, 38.8]].find(([, a, b]) => s >= a && s < b);
  if (T) { c.font = '800 40px Zahl'; c.letterSpacing = '4px'; c.fillStyle = `rgba(216,222,255,${0.95 * klemm((s - T[1]) / 0.25) * klemm((T[2] - s) / 0.25)})`; c.fillText(T[0], MX + 2, 325); } c.restore();
  c.save(); c.translate(MX, MYY); c.lineCap = 'round';
  // gerade Lichtspuren
  c.save(); c.globalCompositeOperation = 'lighter'; for (const [a, d, o, v] of L) { if (o < 0.01) continue; const p = new Path2D(), x = Math.cos(a), y = Math.sin(a), e = r === 3 ? Math.max(0, d) : d; p.moveTo(x * v, y * v); p.lineTo(x * e, y * e); zieh(c, p, rgba(GOLD, 0.16 * o * (r === 3 ? 1 - g4((q - 9) / 0.6) : 1)), 22); zieh(c, p, rgba(GOLD, 0.6 * o * (r === 3 ? 1 - g4((q - 9) / 0.6) : 1)), 5); } c.restore();
  // Ringe
  RI.forEach((R, i) => { const h = w.an[i], a0 = winkel(i, s) + OB, b = breit(i, s), p = new Path2D(), ka = 8 / R, G = Array.from({ length: 8 }, (_, k) => [k * TAU / 8, offen(k, s) * b]).filter(([, m]) => m > 0.004); G.forEach(([m, l], k) => { const [n, l2] = k + 1 < G.length ? G[k + 1] : [G[0][0] + TAU, G[0][1]], A = a0 + m + l / 2 + Math.min(ka, l / 2), B = a0 + n - l2 / 2 - Math.min(ka, l2 / 2); if (B > A) { p.moveTo(R * Math.cos(A), R * Math.sin(A)); p.arc(0, 0, R, A, B); } });
    c.save(); c.globalCompositeOperation = 'lighter'; zieh(c, p, rgba(FA[i], 0.14 + 0.3 * h), 34 + 14 * h); c.restore(); zieh(c, p, mix(FA[i], '#ffffff', 0.55 * h), 15 + 4 * h); zieh(c, p, rgba('#ffffff', 0.35 + 0.5 * h), 3.5); });
  // Mitte
  const fu = [0, 1, 2, 3].reduce((m, k) => m + (k < 3 ? g4((s - RU[k][0] - 9) / 0.25) : 0), 0) * (1 - g4((s - 30.6) / 0.5)), kr = 13 + 9 * fu + 12 * w.kern; schein(c, 0, 0, kr * 4, GOLD, 0.15 + 0.2 * fu + 0.5 * w.kern); c.fillStyle = mix('#3a4478', GOLD, klemm(fu / 1.2)); c.beginPath(); c.arc(0, 0, kr, 0, TAU); c.fill();
  for (const [a, d, o] of L) { if (o < 0.01) continue; const x = d * Math.cos(a), y = d * Math.sin(a), k = (r === 3 ? 14 + 5 * klemm((d - 90) / 120) : 19) * (0.6 + 0.4 * o); c.globalAlpha = o; schein(c, x, y, k * 4, GOLD, 0.65); K.maleKugel(c, x, y, k, GOLD); c.globalAlpha = 1; }
  c.restore(); K.davor(c, w);
}
