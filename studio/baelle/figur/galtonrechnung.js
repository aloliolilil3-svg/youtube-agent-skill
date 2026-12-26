// Rechnung für „Nagelbrett“ (432): Bälle fallen durch Nagelreihen in Fächer. Echte Stöße (Ball–Nagel, Ball–Ball, Ball–Wand), Schwerkraft, Reibung – gesteuert wird nichts.
// Der einzige Zufall ist der winzige Unterschied beim Loslassen. Ruhende Bälle schlafen, bis der Boden aufgeht.
export const G = { L: 64, R: 1016, N: 17, W: 56, REIHEN: 9, PY: 430, DY: 62, FO: 1010, FU: 1650, r: 6.9, nr: 11, e: 0.42, X: 540, Y: 330 };
export const NAEGEL = []; for (let k = 0; k < G.REIHEN; k++) { const n = k % 2 ? 16 : 17; for (let i = 0; i < n; i++) NAEGEL.push([G.X + (i - (n - 1) / 2) * G.W, G.PY + k * G.DY, k]); }
// PLAN: [Zeit, Anzahl, Dauer] = Schübe; auf = Boden öffnet sich; hz = Bilder je Sekunde im Speicher
export function rechne({ plan, ende, auf = 1e9, saat = 1, hz = 60, von = 0, bilder = true }) {
  let s = saat * 7919 + 11; const zf = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  const ST = []; for (const [t, n, d] of plan) for (let i = 0; i < n; i++) ST.push([t + (n > 1 ? d * (i + 0.8 * zf()) / n : 0), G.X + (n > 1 ? 13 : 1.2) * (zf() * 2 - 1), (n > 1 ? 40 : 8) * (zf() * 2 - 1)]); ST.sort((a, b) => a[0] - b[0]);
  const N = ST.length, x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N), ruhe = new Float32Array(N), wach = new Uint8Array(N), SUB = 10, dt = 1 / (60 * SUB), g = 1900, { r, nr } = G, D = 2 * r;
  const CW = 16, GX = 70, GY = 114, kopf = new Int32Array(GX * GY), naechst = new Int32Array(N), schritte = Math.round((ende - von) * 60), FR = bilder ? new Float32Array((schritte + 1) * N * 2) : null, ST0 = [], fach = new Int32Array(N).fill(-1), ev = []; let n = 0, offen = false;
  const zelle = (i) => { const a = Math.max(0, Math.min(GX - 1, x[i] / CW | 0)), b = Math.max(0, Math.min(GY - 1, (y[i] - 260) / CW | 0)); return b * GX + a; };
  const linien = []; for (let i = 0; i <= G.N; i++) linien.push(G.L + i * G.W);
  for (let f = 0; f <= schritte; f++) { const t0 = von + f / 60; if (FR) for (let i = 0; i < N; i++) { FR[(f * N + i) * 2] = i < n ? x[i] : -999; FR[(f * N + i) * 2 + 1] = y[i]; }
    for (let q = 0; q < SUB; q++) { const t = t0 + q * dt; while (n < N && ST[n][0] <= t) { x[n] = ST[n][1]; y[n] = G.Y; vx[n] = ST[n][2]; vy[n] = 120; wach[n] = 1; n++; }
      if (!offen && t >= auf) { offen = true; for (let i = 0; i < n; i++) { wach[i] = 1; ruhe[i] = 0; } }
      kopf.fill(-1); for (let i = 0; i < n; i++) { if (y[i] > 2050) continue; const c = zelle(i); naechst[i] = kopf[c]; kopf[c] = i; }
      for (let i = 0; i < n; i++) { if (!wach[i]) continue; vy[i] += g * dt; x[i] += vx[i] * dt; y[i] += vy[i] * dt; }
      for (let i = 0; i < n; i++) { if (!wach[i] || y[i] > 2050) continue;
        // Nägel
        if (y[i] < G.PY + G.REIHEN * G.DY) { const k0 = Math.round((y[i] - G.PY) / G.DY); if (k0 >= 0 && k0 < G.REIHEN) { const m = k0 % 2 ? 16 : 17, j = Math.round((x[i] - G.X) / G.W + (m - 1) / 2); if (j >= 0 && j < m) { const px = G.X + (j - (m - 1) / 2) * G.W, py = G.PY + k0 * G.DY, dx = x[i] - px, dy = y[i] - py, d = Math.hypot(dx, dy); if (d < r + nr && d > 0) { const a = dx / d, b = dy / d, vn = vx[i] * a + vy[i] * b; x[i] = px + a * (r + nr); y[i] = py + b * (r + nr); if (vn < 0) { const vt = -vx[i] * b + vy[i] * a, e = G.e; vx[i] = -e * vn * a - 0.94 * vt * b; vy[i] = -e * vn * b + 0.94 * vt * a; if (-vn > 60) ev.push([t, x[i], y[i], 0, -vn, i, k0]); } } } } }
        // Wände und Fächer
        if (x[i] < G.L + r) { x[i] = G.L + r; vx[i] = Math.abs(vx[i]) * 0.4; } if (x[i] > G.R - r) { x[i] = G.R - r; vx[i] = -Math.abs(vx[i]) * 0.4; }
        if (y[i] > G.FO - 6 && y[i] < G.FU + 30) { const j = Math.round((x[i] - G.L) / G.W), lx = G.L + j * G.W, h = r + 2; if (y[i] >= G.FO) { if (Math.abs(x[i] - lx) < h) { const v = x[i] < lx ? -1 : 1; x[i] = lx + v * h; if (vx[i] * v < 0) vx[i] *= -0.3; } } else { const dx = x[i] - lx, dy = y[i] - G.FO, d = Math.hypot(dx, dy); if (d < h && d > 0) { const a = dx / d, b = dy / d, vn = vx[i] * a + vy[i] * b; x[i] = lx + a * h; y[i] = G.FO + b * h; if (vn < 0) { vx[i] -= 1.35 * vn * a; vy[i] -= 1.35 * vn * b; } } } }
        if (!offen && y[i] > G.FU - r) { y[i] = G.FU - r; if (vy[i] > 60 && ruhe[i] === 0 && fach[i] < 0) ev.push([t, x[i], y[i], 1, vy[i], i, 0]); vy[i] = vy[i] > 60 ? -0.3 * vy[i] : 0; vx[i] *= 0.9; }
        // Bälle
        const cx = Math.max(0, Math.min(GX - 1, x[i] / CW | 0)), cy = Math.max(0, Math.min(GY - 1, (y[i] - 260) / CW | 0));
        for (let b = Math.max(0, cy - 1); b <= Math.min(GY - 1, cy + 1); b++) for (let a = Math.max(0, cx - 1); a <= Math.min(GX - 1, cx + 1); a++) for (let j = kopf[b * GX + a]; j >= 0; j = naechst[j]) { if (j === i || (wach[j] && j < i)) continue; const dx = x[j] - x[i], dy = y[j] - y[i], d2 = dx * dx + dy * dy; if (d2 >= D * D || d2 === 0) continue; const d = Math.sqrt(d2), u = dx / d, v = dy / d, tief = D - d, vn = (vx[j] - vx[i]) * u + (vy[j] - vy[i]) * v;
          if (wach[j]) { x[i] -= u * tief * 0.5; y[i] -= v * tief * 0.5; x[j] += u * tief * 0.5; y[j] += v * tief * 0.5; if (vn < 0) { const e = -vn > 80 ? 0.3 : 0, p = -(1 + e) * vn / 2; vx[i] -= p * u; vy[i] -= p * v; vx[j] += p * u; vy[j] += p * v; } }
          else { x[i] -= u * tief; y[i] -= v * tief; if (vn < 0) { const e = -vn > 80 ? 0.25 : 0, p = -(1 + e) * vn; vx[i] -= p * u; vy[i] -= p * v; if (fach[i] < 0 && -vn > 120) ev.push([t, x[i], y[i], 1, -vn, i, 0]); } const vt = -vx[i] * v + vy[i] * u; vx[i] += vt * v * 0.02; vy[i] -= vt * u * 0.02; } }
        if (y[i] > G.FO + 10 && fach[i] < 0) fach[i] = (x[i] - G.L) / G.W | 0;
        if (!offen && y[i] > G.FO) { if (Math.hypot(vx[i], vy[i]) < 26) { ruhe[i] += dt; if (ruhe[i] > 0.12) { wach[i] = 0; vx[i] = vy[i] = 0; } } else ruhe[i] = Math.max(1e-9, ruhe[i] - dt); }
      } } }
  // Höhe je Fach (Oberkante der ruhenden Bälle, vor dem Öffnen)
  const zahl = Array(G.N).fill(0); for (let i = 0; i < n; i++) if (fach[i] >= 0) zahl[fach[i]]++;
  return { N, FR, ev, zahl, fach, schritte, von }; }
