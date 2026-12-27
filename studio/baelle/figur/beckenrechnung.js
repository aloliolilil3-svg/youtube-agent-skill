// Beckenrechnung: echtes Wasser aus Teilchen (Position-Based Fluids, nach Macklin/Müller 2013) und sechs Bälle, jeder größer.
// Kräfte wirken in beide Richtungen: Der Ball verdrängt Wasser, das Wasser bremst und trägt den Ball. Nichts ist gelenkt.
import { zufall } from './kern.js';
export const LX = 160, RX = 920, OY = 1060, BY = 1580, WT = 16, SP = 10; // Becken innen: links, rechts, Rand oben, Boden; Wandstärke; Teilchenabstand
export function rechne({ saat = 1, baelle, tiefe = 440, g = 1500, fps = 60, sub = 4, iter = 3, ende = 40, dichte = 1.6 }) {
  const z = zufall(saat), H = SP * 2.3, H2 = H * H, nx = Math.floor((RX - LX) / SP), ny = Math.floor(tiefe / SP), N = nx * ny, X = new Float32Array(N), Y = new Float32Array(N), PX = new Float32Array(N), PY = new Float32Array(N), VX = new Float32Array(N), VY = new Float32Array(N), LA = new Float32Array(N), DX = new Float32Array(N), DY = new Float32Array(N), RHO = new Float32Array(N), weg = new Uint8Array(N);
  let n = 0; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { X[n] = LX + (i + 0.5) * SP + (z() - 0.5) * 1.5; Y[n] = BY - (j + 0.5) * SP + (z() - 0.5) * 1.5; n++; }
  const poly = (r2) => { const a = 1 - r2 / H2; return a * a * a; }, kreis = []; let RN = 0; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { const r2 = (i * i + j * j) * SP * SP; if (r2 < H2) RN += poly(r2); } void kreis;
  const CB = Math.ceil(1400 / H) + 2, CH = Math.ceil(3400 / H) + 2, KOPF = new Int32Array(CB * CH), NXT = new Int32Array(N), NB = new Int32Array(N * 40), NZ = new Uint8Array(N), dt = 1 / fps / sub, zell = (x, y) => Math.max(0, Math.min(CB - 1, ((x + 160) / H) | 0)) + CB * Math.max(0, Math.min(CH - 1, ((y + 1400) / H) | 0));
  const bilder = [], ball = [], RAND = [], TR = []; let b = null, bi = 0, lebt = N; const nF = Math.round(ende * fps);
  const wand = (i, x0, y0) => { let x = PX[i], y = PY[i]; const r = SP * 0.45; // Beckenwände: innen, außen, oben auf der Kante
    if (y > OY && y < BY + WT + r) { const inn = x0 > LX && x0 < RX; if (inn || (x0 > LX - WT && x0 < RX + WT && y0 <= OY)) { if (inn && y0 > OY - 4 || x > LX && x < RX) { if (x < LX + r) x = LX + r; if (x > RX - r) x = RX - r; if (y > BY - r) y = BY - r; } else if (x > LX - WT && x < RX + WT) y = Math.min(y, OY - 0.5); } else { if (x0 <= LX - WT && x > LX - WT - r) x = LX - WT - r; if (x0 >= RX + WT && x < RX + WT + r) x = RX + WT + r; } }
    PX[i] = x; PY[i] = y; };
  for (let f = 0; f < nF; f++) { const tf = f / fps;
    // aktueller Ball
    if (bi < baelle.length && tf >= baelle[bi].t) { const q = baelle[bi]; b = { x: q.x, y: q.y ?? -q.r, vx: q.vx || 0, vy: q.vy || 0, r: q.r, m: (q.d ?? dichte) * Math.PI * q.r * q.r / (SP * SP), i: bi, nass: false, bis: q.bis ?? (baelle[bi + 1]?.t ?? 1e9) - 0.9 }; bi++; }
    if (b && tf > b.bis) b = null;
    for (let s = 0; s < sub; s++) {
      if (b) { b.vy += g * dt; b.px = b.x + b.vx * dt; b.py = b.y + b.vy * dt; }
      for (let i = 0; i < N; i++) { if (weg[i]) continue; VY[i] += g * dt; PX[i] = X[i] + VX[i] * dt; PY[i] = Y[i] + VY[i] * dt; wand(i, X[i], Y[i]); }
      KOPF.fill(-1); for (let i = 0; i < N; i++) { if (weg[i]) continue; const c = zell(PX[i], PY[i]); NXT[i] = KOPF[c]; KOPF[c] = i; }
      for (let i = 0; i < N; i++) { if (weg[i]) continue; const cx = Math.max(0, Math.min(CB - 1, ((PX[i] + 160) / H) | 0)), cy = Math.max(0, Math.min(CH - 1, ((PY[i] + 1400) / H) | 0)); let k = 0; for (let v = Math.max(0, cy - 1); v <= Math.min(CH - 1, cy + 1); v++) for (let u = Math.max(0, cx - 1); u <= Math.min(CB - 1, cx + 1); u++) for (let j = KOPF[u + CB * v]; j >= 0; j = NXT[j]) { if (j === i || k >= 40) continue; const dx = PX[i] - PX[j], dy = PY[i] - PY[j]; if (dx * dx + dy * dy < H2 * 1.1) NB[i * 40 + k++] = j; } NZ[i] = k; }
      for (let it = 0; it < iter; it++) {
        for (let i = 0; i < N; i++) { if (weg[i]) continue; let rho = 1, gx = 0, gy = 0, su = 0; for (let k = 0; k < NZ[i]; k++) { const j = NB[i * 40 + k], dx = PX[i] - PX[j], dy = PY[i] - PY[j], r2 = dx * dx + dy * dy; if (r2 >= H2) continue; const a = 1 - r2 / H2; rho += a * a * a; const w = -6 * a * a / H2; gx += w * dx; gy += w * dy; su += w * w * r2; } RHO[i] = rho; const C = rho / RN - 1; LA[i] = C > 0 ? -C / ((su + gx * gx + gy * gy) / (RN * RN) + 0.00002) : -0.04 * C / ((su + gx * gx + gy * gy) / (RN * RN) + 0.004) * (rho > RN * 0.62 ? -1 : 0); }
        for (let i = 0; i < N; i++) { if (weg[i]) continue; let ax = 0, ay = 0; for (let k = 0; k < NZ[i]; k++) { const j = NB[i * 40 + k], dx = PX[i] - PX[j], dy = PY[i] - PY[j], r2 = dx * dx + dy * dy; if (r2 >= H2) continue; const a = 1 - r2 / H2, w = -6 * a * a / H2 * (LA[i] + LA[j]) / RN; ax += w * dx; ay += w * dy; } const l = Math.hypot(ax, ay), m = SP * 0.4; if (l > m) { ax *= m / l; ay *= m / l; } DX[i] = ax; DY[i] = ay; }
        for (let i = 0; i < N; i++) { if (weg[i]) continue; PX[i] += DX[i]; PY[i] += DY[i]; if (b) { const dx = PX[i] - b.px, dy = PY[i] - b.py, R = b.r + SP * 0.45, d2 = dx * dx + dy * dy; if (d2 < R * R && d2 > 0) { const d = Math.sqrt(d2), u = R - d, mb = b.m / (b.m + 1); PX[i] += dx / d * u * mb; PY[i] += dy / d * u * mb; b.px -= dx / d * u * (1 - mb); b.py -= dy / d * u * (1 - mb); if (!b.nass && Y[i] > OY - 30) { b.nass = true; TR.push([tf, b.i, Math.hypot(b.vx, b.vy)]); } } } wand(i, X[i], Y[i]); }
        if (b) { const q = b; if (q.py + q.r > OY) { if (q.x > LX && q.x < RX) { if (q.px - q.r < LX) q.px = LX + q.r; if (q.px + q.r > RX) q.px = RX - q.r; if (q.py + q.r > BY) q.py = BY - q.r; } } }
      }
      for (let i = 0; i < N; i++) { if (weg[i]) continue; VX[i] = (PX[i] - X[i]) / dt; VY[i] = (PY[i] - Y[i]) / dt; }
      for (let i = 0; i < N; i++) { if (weg[i]) continue; let ax = 0, ay = 0; for (let k = 0; k < NZ[i]; k++) { const j = NB[i * 40 + k], dx = PX[i] - PX[j], dy = PY[i] - PY[j], r2 = dx * dx + dy * dy; if (r2 >= H2) continue; const w = poly(r2) / RN; ax += (VX[j] - VX[i]) * w; ay += (VY[j] - VY[i]) * w; } DX[i] = ax * 0.03; DY[i] = ay * 0.03; }
      for (let i = 0; i < N; i++) { if (weg[i]) continue; VX[i] += DX[i]; VY[i] += DY[i]; const v = Math.hypot(VX[i], VY[i]); if (v > 2600) { VX[i] *= 2600 / v; VY[i] *= 2600 / v; } X[i] = PX[i]; Y[i] = PY[i]; if (Y[i] > 2000) { weg[i] = 1; lebt--; } }
      if (b) { let vx = (b.px - b.x) / dt, vy = (b.py - b.y) / dt; if (b.py >= BY - b.r - 0.01 && b.vy > 60) { vy = -0.3 * b.vy; if (b.vy > 200) RAND.push([tf, b.i, b.vy]); } b.vx = vx; b.vy = vy; b.x = b.px; b.y = b.py; }
    }
    const P = new Int16Array(lebt * 3 + 1); let k = 0, inn = 0; for (let i = 0; i < N; i++) { if (weg[i]) continue; P[k++] = X[i] * 8; P[k++] = Math.max(-4000, Y[i]) * 8; P[k++] = Math.min(255, RHO[i] / RN * 128) | 0; if (X[i] > LX && X[i] < RX && Y[i] > OY - 40 && Y[i] < BY) inn++; } P[k] = 0;
    bilder.push(P); ball.push(b ? [b.x, b.y, b.r, b.i] : null); RAND.n = 0; (rechne.innen ||= []).length = f; rechne.innen.push(inn / N);
  }
  return { N, bilder, ball, boden: RAND, treffer: TR, innen: rechne.innen.slice() };
}
