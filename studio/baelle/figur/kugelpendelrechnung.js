// Rechnung zum Kugelpendel (Film 470): jede Kugel ist ein echtes Fadenpendel, Stöße nur bei Berührung, mit Masse r³ und etwas Verlust. Nichts wird gelenkt.
export const HALB = 0.9; // eine halbe Schwingung = ein Schlag, in jeder Szene gleich
const PI = Math.PI, GRAD = PI / 180;
const agm = (a, b) => { for (let i = 0; i < 12; i++) [a, b] = [(a + b) / 2, Math.sqrt(a * b)]; return a; };
// g so, dass die halbe Schwingung bei diesem Winkel genau HALB dauert
export const gFuer = (L, grad) => L * (PI / (HALB * agm(1, Math.cos(grad * GRAD / 2)))) ** 2;
// z: { L, grad, r:[…], links, rechts, los, dauer, e, mitte } → { x0:[…], bilder:[[winkel…]…], hits:[[t,i,v]…] }
export function rechne(z, fps = 60, fein = 48) {
  const n = z.r.length, L = z.L, g = gFuer(L, z.grad), e = z.e ?? 0.995, m = z.r.map((r) => r ** 3), x0 = [0]; for (let i = 1; i < n; i++) x0.push(x0[i - 1] + z.r[i - 1] + z.r[i] + 0.25);
  const sh = (z.mitte ?? 540) - (x0[0] - z.r[0] + x0[n - 1] + z.r[n - 1]) / 2; x0.forEach((_, i) => { x0[i] += sh; });
  const th = z.r.map((_, i) => (i < (z.links || 0) ? -1 : i >= n - (z.rechts || 0) ? 1 : 0) * z.grad * GRAD), om = th.map(() => 0), dt = 1 / fps / fein, bilder = [], hits = [], N = Math.round(z.dauer * fps) + 2;
  for (let f = 0; f < N; f++) { bilder.push(th.slice()); for (let q = 0; q < fein; q++) { const t = (f + q / fein) / fps; if (t < z.los) continue;
      for (let i = 0; i < n; i++) { om[i] -= g / L * Math.sin(th[i]) * dt; om[i] *= 1 - 0.012 * dt; th[i] += om[i] * dt; }
      for (let runde = 0; runde < 400; runde++) { let hit = false; for (let i = 0; i < n - 1; i++) { const j = i + 1, dx = x0[j] - x0[i] + L * (Math.sin(th[j]) - Math.sin(th[i])), dy = L * (Math.cos(th[j]) - Math.cos(th[i])), d = Math.hypot(dx, dy); if (d >= z.r[i] + z.r[j]) continue; const nx = dx / d, ny = dy / d, a = nx * Math.cos(th[i]) - ny * Math.sin(th[i]), b = nx * Math.cos(th[j]) - ny * Math.sin(th[j]), v = L * (om[i] * a - om[j] * b); if (v <= 0.5) continue; const p = (1 + (v > 20 ? e : 0)) * v / (a * a / m[i] + b * b / m[j]); om[i] -= p * a / m[i] / L; om[j] += p * b / m[j] / L; if (v > 20) hits.push([t, i, v]); hit = true; } if (!hit) break; } } }
  return { x0, bilder, hits, L };
}
