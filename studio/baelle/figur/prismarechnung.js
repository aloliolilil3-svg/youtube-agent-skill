// Rechnung für „Prisma“ (448): 1.000 Kugeln starten fast am gleichen Punkt in einem runden Käfig. Echte Schwerkraft, voller Abprall, keine Reibung.
// Die Kugeln berühren einander nicht. Der winzige Abstand am Anfang wächst mit jedem Aufprall, bis alle auseinanderfliegen.
export const N = 1000, MX = 540, MY = 960, R = 470, r = 11, G = 1500, BZ = 60;
export const METER = 6 / (2 * R); // Käfig 6 m breit → so viele Meter ist ein Punkt
export function rechne({ x0 = 210, y0 = -150, eps = 1e-10, dauer = 30, n = N } = {}) {
  const F = Math.round(dauer * BZ) + 1, X = new Float64Array(F * n), Y = new Float64Array(F * n), RR = R - r, st = [], W = new Float64Array(F);
  for (let k = 0; k < n; k++) { let x = x0 + (k - n / 2) * eps, y = y0, vx = 0, vy = 0, t = 0; const E = -G * y; // Energie je Masse (y nach unten)
    for (let f = 0; f < F; f++) { X[f * n + k] = x; Y[f * n + k] = y; let rest = 1 / BZ;
      while (rest > 0) { const nx = x + vx * rest, ny = y + vy * rest + 0.5 * G * rest * rest; if (nx * nx + ny * ny <= RR * RR) { x = nx; y = ny; vy += G * rest; break; }
        let a = 0, b = rest; for (let i = 0; i < 60; i++) { const m = (a + b) / 2, px = x + vx * m, py = y + vy * m + 0.5 * G * m * m; if (px * px + py * py > RR * RR) b = m; else a = m; }
        x += vx * a; y += vy * a + 0.5 * G * a * a; vy += G * a; const l = Math.hypot(x, y), ex = x / l, ey = y / l, s = vx * ex + vy * ey; if (s <= 1e-9) { rest -= Math.max(a, 1e-7); x -= ex * 1e-9; y -= ey * 1e-9; continue; } vx -= 2 * s * ex; vy -= 2 * s * ey; st.push([(f + (1 / BZ - rest + a) * BZ) / BZ, k, s, x, y]);
        const v2 = 2 * (E + G * y), q = Math.sqrt(Math.max(0, v2) / (vx * vx + vy * vy || 1)); vx *= q; vy *= q; rest -= a; } } }
  for (let f = 0; f < F; f++) { let m = 0; for (let i = 0; i < 16; i++) { const cx = Math.cos(i * Math.PI / 16), sx = Math.sin(i * Math.PI / 16); let a = 1e9, b = -1e9; for (let k = 0; k < n; k++) { const q = X[f * n + k] * cx + Y[f * n + k] * sx; if (q < a) a = q; if (q > b) b = q; } m = Math.max(m, b - a); } W[f] = m; }
  st.sort((a, b) => a[0] - b[0]); return { X, Y, W, st, F, n };
}
