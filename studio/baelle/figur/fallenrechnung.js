// Rechnung zu fallen.js (434): 1.000 gespannte Federn, auf jeder liegt ein Ball. Ein einziger Ball fällt hinein.
// Echte Stöße (Ball gegen Ball, Boden, Glaswände), Schwerkraft, Reibung. Berührt ein freier Ball einen liegenden, springt dessen Feder los. Nur die Saat ist ausgesucht.
export const NX = 25, NZ = 40, N = NX * NZ + 1, R = 0.32, HB = NX / 2, HT = NZ / 2, FPS = 60;
export function rechne({ saat = 1, ende = 30, bilder = true, g = 16 }) {
  let q = (saat * 48271 + 11) % 2147483647; const zz = () => ((q = (q * 16807) % 2147483647) - 1) / 2147483646; for (let i = 0; i < 9; i++) zz();
  const X = new Float64Array(N), Y = new Float64Array(N), Z = new Float64Array(N), U = new Float64Array(N), V = new Float64Array(N), W = new Float64Array(N), frei = new Uint8Array(N), wann = new Float64Array(N).fill(1e9), wer = new Int32Array(N).fill(-1), schon = new Float64Array(N);
  for (let i = 1; i < N; i++) { const k = i - 1; X[i] = (k % NX) + 0.5 - HB; Z[i] = Math.floor(k / NX) + 0.5 - HT; Y[i] = R + 0.12; }
  X[0] = 0.12; Z[0] = -2.45; Y[0] = 3.1; V[0] = -6; frei[0] = 1; wann[0] = 0;
  const dt = 1 / 120, S = Math.round(ende * 120), F = Math.round(ende * FPS) + 1, FR = bilder ? new Float32Array(F * N * 3) : null, ev = [], GX = NX + 2, GZ = NZ + 2, kopf = new Int32Array(GX * GZ), naechst = new Int32Array(N); let los = 0;
  const loslassen = (i, von, t) => { frei[i] = 1; wann[i] = t; wer[i] = von; los++; const a = zz() * 6.28318, s = 0.6 + 2.6 * zz(); U[i] = Math.cos(a) * s; W[i] = Math.sin(a) * s; V[i] = 7.2 + 4.2 * zz(); schon[i] = t + 0.07; ev.push([t, i, los, X[i], Z[i]]); };
  for (let s = 0; s <= S; s++) { const t = s * dt;
    if (bilder && s % 2 === 0) { const o = (s / 2) * N * 3; if (s / 2 < F) for (let i = 0; i < N; i++) { FR[o + i * 3] = X[i]; FR[o + i * 3 + 1] = Y[i]; FR[o + i * 3 + 2] = Z[i]; } }
    kopf.fill(-1);
    for (let i = 0; i < N; i++) { if (frei[i]) { const luft = Y[i] > R + 0.004 || V[i] > 0.05; if (luft) V[i] -= g * dt; else { const v = Math.hypot(U[i], W[i]), m = v > 0 ? Math.max(0, v - 0.42 * dt) / v : 0; U[i] *= m; W[i] *= m; }
        X[i] += U[i] * dt; Y[i] += V[i] * dt; Z[i] += W[i] * dt;
        if (Y[i] < R) { Y[i] = R; if (V[i] < 0) { V[i] = V[i] < -0.7 ? -V[i] * 0.58 : 0; U[i] *= 0.9; W[i] *= 0.9; } }
        if (X[i] < R - HB) { X[i] = R - HB; U[i] = Math.abs(U[i]) * 0.7; } if (X[i] > HB - R) { X[i] = HB - R; U[i] = -Math.abs(U[i]) * 0.7; } if (Z[i] < R - HT) { Z[i] = R - HT; W[i] = Math.abs(W[i]) * 0.7; } if (Z[i] > HT - R) { Z[i] = HT - R; W[i] = -Math.abs(W[i]) * 0.7; } }
      const c = Math.floor(X[i] + HB) + 1 + GX * (Math.floor(Z[i] + HT) + 1); naechst[i] = kopf[c]; kopf[c] = i; }
    for (let i = 0; i < N; i++) { if (!frei[i]) continue; const cx = Math.floor(X[i] + HB) + 1, cz = Math.floor(Z[i] + HT) + 1;
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const gx = cx + a, gz = cz + b; if (gx < 0 || gz < 0 || gx >= GX || gz >= GZ) continue;
        for (let j = kopf[gx + GX * gz]; j >= 0; j = naechst[j]) { if (j === i || (frei[j] && j < i)) continue; const dx = X[j] - X[i], dy = Y[j] - Y[i], dz = Z[j] - Z[i], d2 = dx * dx + dy * dy + dz * dz; if (d2 >= 4 * R * R || d2 === 0) continue;
          const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, nz = dz / d, vn = (U[i] - U[j]) * nx + (V[i] - V[j]) * ny + (W[i] - W[j]) * nz;
          if (!frei[j]) { if (t < schon[i]) continue; if (vn > 0) { U[i] -= 1.5 * vn * nx; V[i] -= 1.5 * vn * ny; W[i] -= 1.5 * vn * nz; } loslassen(j, i, t); continue; }
          if (t < schon[i] || t < schon[j]) continue; const p = (2 * R - d) / 2; X[i] -= nx * p; Y[i] -= ny * p; Z[i] -= nz * p; X[j] += nx * p; Y[j] += ny * p; Z[j] += nz * p;
          if (vn > 0) { const w = 0.85 * vn; U[i] -= w * nx; V[i] -= w * ny; W[i] -= w * nz; U[j] += w * nx; V[j] += w * ny; W[j] += w * nz; } } } } }
  return { N, F, FR, ev, los, wann, wer };
}
