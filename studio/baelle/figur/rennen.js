// Rennen (384): fünf Lichter, fünf Wege aus lauter geraden Linien. Alle Wege sind genau gleich lang (155 Schritte), alle Lichter genau gleich schnell (ein Schritt = 0,27 s).
// Mal liegt der eine vorne, mal der andere – ins Ziel kommen alle im selben Augenblick. Danach verlöschen die Linien und oben geht es wieder los (Schleife).
import * as K from './kern.js';
const { MX, klemm, lerp, glatt, zwischen, rgba, mix, zieh, schein } = K;
const U = 30, REIHEN = 40, HOCH = 39, SCHRITTE = 155, TK = 0.27, OBEN = 392, ZIEL = OBEN + (HOCH + 2) * U, RB = 17, LAUF = SCHRITTE * TK, NACH = 2.0, VOR = 0.45;
export const eigen = true, dauer = +(LAUF + NACH).toFixed(3);
const zufall = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
// Jede Farbe hat ihren großen Moment (Mitte als Anteil des Weges): dort ist ihr Weg kurz fast gerade, davor und danach dicht gewickelt.
const PR = [['RED', '#ff4a5e', 0, 0.68], ['YELLOW', '#ffd83a', 2, 0.13], ['GREEN', '#3fe07a', 4, 0.87], ['BLUE', '#3aa8ff', 7, 0.31], ['PINK', '#ff6ad8', 9, 0.49]];
// Bester Weg mit genau der richtigen Länge (Schritt für Schritt über alle Reihen gerechnet)
const plan = (mitte, z) => { const soll = SCHRITTE - HOCH - 2, W0 = -2, NW = 6, NL = soll + 1; let A = new Float64Array(NW * NL).fill(1e18); A[-W0 * NL] = 0; const her = [];
  for (let r = 0; r < REIHEN; r++) { const u = (r + 1) / (REIHEN + 1), ziel = SCHRITTE * u - 13 * Math.exp(-(((u - mitte) / 0.1) ** 2)) - 1 - r, B = new Float64Array(NW * NL).fill(1e18), H = new Int8Array(NW * NL); const laune = Array.from({ length: NW }, () => z() * 9);
    for (let x = 0; x < NW; x++) for (let l = 0; l < NL; l++) { const e = A[x * NL + l]; if (e > 1e17) continue; for (let v = 0; v < NW; v++) { const m = l + Math.abs(v - x); if (m >= NL) continue; const f = e + (m - ziel) ** 2 + laune[v] + (v === x ? 4 : 0); if (f < B[v * NL + m]) { B[v * NL + m] = f; H[v * NL + m] = x; } } }
    A = B; her.push(H); }
  let v = 0, be = 1e18; for (let x = 0; x < NW; x++) { const l = soll - Math.abs(x + W0); if (l >= 0 && A[x * NL + l] < be) { be = A[x * NL + l]; v = x; } }
  if (be > 1e17) throw new Error('kein Weg'); let l = soll - Math.abs(v + W0); const xs = Array(REIHEN); for (let r = REIHEN - 1; r >= 0; r--) { xs[r] = v + W0; const x = her[r][v * NL + l]; l -= Math.abs(v - x); v = x; } return xs; };
const WEGE = PR.map(([name, f, ton, pf], n) => {
  const xs = plan(pf, zufall(977 + 131 * n)); // Zielspalte je Reihe (−2 … 3)
  const mx = MX + (n - 2) * 200 - U / 2, P = [[mx, OBEN]], S = [0]; let s = 0, x = 0, y = 1; const nach = (gx, gy) => { const q = [mx + gx * U, OBEN + gy * U], p = P[P.length - 1], l = (Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1])) / U; if (l < 0.01) return; s += l; const o = P[P.length - 2]; if (o && ((o[0] === p[0] && p[0] === q[0]) || (o[1] === p[1] && p[1] === q[1]))) { P[P.length - 1] = q; S[S.length - 1] = s; } else { P.push(q); S.push(s); } };
  nach(0, 1); xs.forEach((v, r) => { nach(v, y); x = v; if (r < REIHEN - 1) nach(x, ++y); }); nach(0, y); nach(0, HOCH + 2);
  const p = new Path2D(); P.forEach(([a, b], i) => p[i ? 'lineTo' : 'moveTo'](a, b)); return { name, f, ton, P, S, p, s, mx };
});
if (WEGE.some((w) => Math.abs(w.s - SCHRITTE) > 0.001)) throw new Error('ungleich: ' + WEGE.map((w) => w.s));
const ort = (W, s) => { s = klemm(s, 0, SCHRITTE); let i = 1; while (i < W.S.length - 1 && W.S[i] < s) i++; const u = (s - W.S[i - 1]) / (W.S[i] - W.S[i - 1]); return [lerp(W.P[i - 1][0], W.P[i][0], u), lerp(W.P[i - 1][1], W.P[i][1], u), i]; };
export function neu() { const w = K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }); w.vorn = -1; w.wechsel = -9; return w; }
const zeit = (w) => w.t + VOR;
export function schritt(w, dt) { const t = zeit(w), s0 = t / TK, s1 = (t + dt) / TK, um = (x) => t <= x && x < t + dt;
  if (t < LAUF) { for (const W of WEGE) for (let i = 1; i < W.S.length - 1; i++) if (W.S[i] > s0 && W.S[i] <= s1 && W.S[i] - W.S[i - 1] >= 3) w.laut('harfe', 0.3 + 0.03 * (W.S[i] - W.S[i - 1]), W.P[i][0], W.ton);
    const b0 = Math.floor(s0 / 8), b1 = Math.floor(s1 / 8); if (b1 > b0) w.laut('tapp', 0.35, MX);
    if (t > 4) { let b = w.vorn, y = b < 0 ? -1 : ort(WEGE[b], s0)[1] + 34; WEGE.forEach((W, n) => { const v = ort(W, s0)[1]; if (v > y) { y = v; b = n; } }); if (b !== w.vorn) { w.vorn = b; w.wechsel = t; w.laut('taste', 0.75, WEGE[b].mx, 7); } } }
  if (um(LAUF)) { w.laut('akkord', 1.2, MX, 100); w.laut('herz', 0.6); w.beben = 5; w.puls2 = 1; for (const W of WEGE) { w.welle(W.mx, ZIEL, W.f, 190, 0.7, 8); w.spritz(W.mx, ZIEL, 14, W.f, 620, 300); } }
  if (um(LAUF + NACH)) w.laut('tapp', 0.5, MX);
  w.puls2 = (w.puls2 || 0) * Math.exp(-dt * 1.6);
}
export function male(c, w) {
  const t = zeit(w), pu = w.puls2 || 0, nach = t - LAUF, neuS = Math.max(0, nach - NACH) / TK, weg = klemm((nach - 1.1) / 0.8), s = nach < 0 ? t / TK : SCHRITTE; K.grund(c, w, '#0f1a38'); c.save(); K.ruettel(c, w);
  const V = w.vorn >= 0 && nach < 0 ? WEGE[w.vorn] : null, T = nach > NACH - 0.1 || t < 3.8 ? ['PICK A COLOR!', '#ffffff', t < 3.8 ? klemm((3.8 - t) / 0.3) : klemm((nach - NACH + 0.1) / 0.2)] : nach >= 0 ? ['EVERYBODY WINS!', '#fff2a8', klemm((1.8 - nach) / 0.2)] : V ? [V.name + ' LEADS', V.f, 1] : null;
  if (T) { const z = 1 + 0.16 * Math.exp(-(t - (nach >= 0 ? LAUF : w.wechsel)) * 6) * (t > 3.8 ? 1 : 0); c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.translate(MX, 276); c.scale(z, z); c.font = '900 66px Zahl'; c.letterSpacing = '3px'; c.shadowColor = rgba(T[1], 0.6); c.shadowBlur = 28; c.globalAlpha = klemm(T[2]); c.fillStyle = mix(T[1], '#ffffff', 0.3); c.fillText(T[0], 0, 0); c.restore(); }
  c.lineJoin = 'round'; c.lineCap = 'round'; const hell = 0.2 + 0.3 * Math.exp(-w.t * 1.2) + (nach > 1 ? 0.3 * klemm((nach - 1) / (NACH - 0.55)) : 0);
  // Ziellinie
  { const p = new Path2D(`M90,${ZIEL} L990,${ZIEL}`); c.globalCompositeOperation = 'lighter'; zieh(c, p, `rgba(255,255,255,${0.1 + 0.5 * pu})`, 26); c.globalCompositeOperation = 'source-over'; zieh(c, p, `rgba(255,255,255,${0.55 + 0.45 * pu})`, 5); }
  for (const W of WEGE) { zieh(c, W.p, rgba(W.f, hell), 5); if (weg < 1) { const [x, y, i] = ort(W, s), q = new Path2D(); W.P.slice(0, i).forEach(([a, b], k) => q[k ? 'lineTo' : 'moveTo'](a, b)); q.lineTo(x, y); const al = 1 - weg; c.globalCompositeOperation = 'lighter'; zieh(c, q, rgba(W.f, (0.13 + 0.2 * pu) * al), 17); c.globalCompositeOperation = 'source-over'; zieh(c, q, rgba(mix(W.f, '#ffffff', 0.12 + 0.6 * pu), 0.95 * al), 7); } }
  for (const W of WEGE) { if (nach > NACH - 0.35) { const u = klemm((nach - NACH + 0.35) / 0.3), [x, y, i] = ort(W, neuS); if (neuS > 0) { const q = new Path2D(); W.P.slice(0, i).forEach(([a, b], k) => q[k ? 'lineTo' : 'moveTo'](a, b)); q.lineTo(x, y); zieh(c, q, W.f, 7); } schein(c, x, y, RB * 4.2 * u, W.f, 0.7); K.maleKugel(c, x, y, RB * u, mix(W.f, '#ffffff', 0.2)); }
    if (weg < 1) { const [x, y] = ort(W, s), r = RB * (1 - weg) * (1 + (V === W ? 0.18 : 0) + 0.5 * pu); schein(c, x, y, r * 4.2, W.f, 0.7); K.maleKugel(c, x, y, r, mix(W.f, '#ffffff', 0.2)); } }
  K.davor(c, w); c.restore();
}
