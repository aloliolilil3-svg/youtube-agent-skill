// Passt er durch? (408): Ein großer weicher Wackelpudding-Ball muss durch immer engere Lücken. Echte Weichkörper-Rechnung: Rand aus 90 Punkten, Fläche bleibt gleich, Schwerkraft zieht ihn durch.
// Je enger, desto länger hängt er – durch die letzte Lücke fließt er fast wie Honig, dann fällt er unten heraus und oben wieder herein (nahtlos). Heller Pastell-Look, kein Mund, keine Figur.
import * as K from './kern.js';
const { MX, TAU, klemm, lerp, glatt, raus, rgba, mix, zieh, fuell, ell } = K;
// Haut (STR), Glättung (GLA) und Reibung je Lücke (REI): je enger, desto zäher
const P = globalThis.WEICH || { STR: 0.0006, GLA: 0.0006, REI: [0.0005, 0.0005, 0.0005, 0.0005, 0.0005, 0.0005] }, { STR, GLA, REI } = P;
const N = 90, R = 104, G = 1500, SUB = 1 / 900, WD = 17, BILD = 60;
// Lücken: [Mitte x, Mitte y, Weite, Farbe]; die Böden sind schräg und führen zur Lücke
export const LU = [[330, 560, 150, '#ff4f8a'], [735, 790, 104, '#ff8a2e'], [345, 1020, 70, '#ffc21e'], [735, 1250, 42, '#3ecf6a'], [345, 1480, 22, '#2fa8f0'], [650, 1712, 9, '#8a5cf0']];
const WA = []; for (const [x, y, w] of LU) for (const v of [-1, 1]) { const a = x + v * (w / 2 + WD), b = v < 0 ? -40 : 1120; WA.push([a, y, b, y - Math.abs(b - a) * 0.2, WD]); }
// ---- Vorab-Rechnung ----
export const SPUR = [], EV = []; export const DU = LU.map(() => [0, 0]); let ENDE = 0;
{ const X = new Float64Array(N), Y = new Float64Array(N), PX = new Float64Array(N), PY = new Float64Array(N), VX = new Float64Array(N), VY = new Float64Array(N), gx = new Float64Array(N), gy = new Float64Array(N); for (let i = 0; i < N; i++) { const a = TAU * i / N; X[i] = 470 + R * Math.cos(a); Y[i] = -260 + R * Math.sin(a); VX[i] = -40; VY[i] = 420; } const L0 = TAU * R / N * 0.995, A0 = Math.PI * R * R * 0.998; let hit = -9;
  for (let s = 0; s < 900 * 75; s++) { const t = s * SUB; let mx = 0, my = 0, my0 = 1e9; for (let i = 0; i < N; i++) { VY[i] += G * SUB; PX[i] = X[i]; PY[i] = Y[i]; X[i] += VX[i] * SUB; Y[i] += VY[i] * SUB; }
    for (let it = 0; it < 2; it++) { for (let i = 0; i < N; i++) { const j = (i + 1) % N, dx = X[j] - X[i], dy = Y[j] - Y[i], l = Math.hypot(dx, dy) || 1e-6, k = l > L0 ? STR : 0.2, e = 0.5 * k * (l - L0) / l; X[i] += dx * e; Y[i] += dy * e; X[j] -= dx * e; Y[j] -= dy * e; }
      for (let i = 0; i < N; i++) { const a = (i + N - 1) % N, b = (i + 1) % N, dx = (X[a] + X[b]) / 2 - X[i], dy = (Y[a] + Y[b]) / 2 - Y[i]; X[i] += dx * GLA; Y[i] += dy * GLA; }
      let A = 0, q = 0; for (let i = 0; i < N; i++) { const a = (i + N - 1) % N, b = (i + 1) % N; A += X[i] * Y[b] - X[b] * Y[i]; gx[i] = (Y[b] - Y[a]) / 2; gy[i] = (X[a] - X[b]) / 2; q += gx[i] ** 2 + gy[i] ** 2; } A /= 2; const l = 0.85 * (A0 - A) / q; for (let i = 0; i < N; i++) { X[i] += l * gx[i]; Y[i] += l * gy[i]; }
      for (let i = 0; i < N; i++) for (let q2 = 0; q2 < WA.length; q2++) { const w = WA[q2]; if (Y[i] > w[1] + 18 || Y[i] < w[3] - 18) continue; const rb = REI[q2 >> 1], ex = w[2] - w[0], ey = w[3] - w[1], u = klemm(((X[i] - w[0]) * ex + (Y[i] - w[1]) * ey) / (ex * ex + ey * ey)), dx = X[i] - w[0] - u * ex, dy = Y[i] - w[1] - u * ey, d = Math.hypot(dx, dy) || 1e-6; if (d < w[4]) { X[i] += dx / d * (w[4] - d); Y[i] += dy / d * (w[4] - d); PX[i] += (X[i] - PX[i]) * rb; PY[i] += (Y[i] - PY[i]) * rb; } } }
    let vm = 0; for (let i = 0; i < N; i++) { VX[i] = (X[i] - PX[i]) / SUB * 0.9994; VY[i] = (Y[i] - PY[i]) / SUB * 0.9994; mx += X[i] / N; my += Y[i] / N; my0 = Math.min(my0, Y[i]); vm += VY[i] / N; } // innere Zähigkeit
    for (let i = 0; i < N; i++) { const b = (i + 1) % N, dx = (VX[b] - VX[i]) * 0.04, dy = (VY[b] - VY[i]) * 0.04; VX[i] += dx; VY[i] += dy; VX[b] -= dx; VY[b] -= dy; }
    LU.forEach(([x, y], k) => { let hi = -1e9; for (let i = 0; i < N; i++) hi = Math.max(hi, Y[i]); if (!DU[k][0] && hi > y + 4) { DU[k][0] = t; EV.push([t, 'rein', k]); } if (!DU[k][1] && my0 > y - 2) { DU[k][1] = t; EV.push([t, 'raus', k]); } });
    if (s % (900 / BILD) === 0) SPUR.push(Float32Array.from({ length: 2 * N + 2 }, (_, i) => i === 2 * N ? mx : i === 2 * N + 1 ? my : i % 2 ? Y[i >> 1] : X[i >> 1])); if (vm > 300 && t - hit > 0.4) hit = -1; if (hit === -1 && vm < 60) { hit = t; EV.push([t, 'auf', 0]); }
    if (my0 > 1960) { ENDE = t; break; } if (!Number.isFinite(mx)) { ENDE = -t; break; } } }
export const eigen = true; export const info = { ENDE, DU: DU.map(([a, b]) => [+a.toFixed(2), +b.toFixed(2), +(b - a).toFixed(2)]), EV: EV.length };
