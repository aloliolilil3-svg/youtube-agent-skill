// Chaos (472): viele Bälle starten fast genau am selben Ort (Unterschied `spanne` in Bildpunkten über alle zusammen).
// Flug = exakte Wurfparabel, Aufprall = genaue Zeit (Halbierung) + Spiegelung ohne Verlust. Nichts wird gelenkt.
export function rechne(z) { const { n, spanne, x0, y0, R = 452, mx = 540, my = 940, g = 1500, r = 15, steine = [], boden = null, wand = null, dauer, vx = 0 } = z, F = Math.ceil(dauer * 60) + 2, P = new Float32Array(n * F * 2), hits = [], erste = [];
  const drin = (x, y) => { if (boden !== null) { if (y > boden - r) return 1; if (wand && (x < wand[0] + r || x > wand[1] - r)) return 2; } else if ((x - mx) ** 2 + (y - my) ** 2 > (R - r) ** 2) return 3; for (let i = 0; i < steine.length; i++) { const s = steine[i]; if ((x - s[0]) ** 2 + (y - s[1]) ** 2 < (s[2] + r) ** 2) return 4 + i; } return 0; };
  for (let k = 0; k < n; k++) { let x = x0 + spanne * (n > 1 ? k / (n - 1) - 0.5 : 0), y = y0, u = vx, v = 0, t = 0; const dt = 1 / 480; let f = 0;
    for (let q = 0; f < F; q++) { if (q % 8 === 0) { P[(k * F + f) * 2] = x; P[(k * F + f) * 2 + 1] = y; f++; }
      let rest = dt; for (let m = 0; m < 6 && rest > 1e-9; m++) { const X = x + u * rest, Y = y + v * rest + g * rest * rest / 2; let h = drin(X, Y); if (!h) { x = X; y = Y; v += g * rest; break; }
        let a = 0, b = rest; for (let i = 0; i < 34; i++) { const c = (a + b) / 2, w = drin(x + u * c, y + v * c + g * c * c / 2); if (w) { b = c; h = w; } else a = c; }
        x += u * a; y += v * a + g * a * a / 2; v += g * a; rest -= a; let nx = 0, ny = 0; if (h === 1) ny = -1; else if (h === 2) nx = x < mx ? 1 : -1; else if (h === 3) { const l = Math.hypot(x - mx, y - my); nx = (mx - x) / l; ny = (my - y) / l; } else { const s = steine[h - 4], l = Math.hypot(x - s[0], y - s[1]); nx = (x - s[0]) / l; ny = (y - s[1]) / l; }
        const vn = u * nx + v * ny; if (vn < 0) { u -= 2 * vn * nx; v -= 2 * vn * ny; const T = t + dt - rest; hits.push([T, k, x, -vn]); if (k === (n >> 1)) erste.push([T, x, y, h]); } else { x += nx * 1e-7; y += ny * 1e-7; } }
      t += dt; } }
  hits.sort((a, b) => a[0] - b[0]); const breite = (f) => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let k = 0; k < n; k++) { const X = P[(k * F + f) * 2], Y = P[(k * F + f) * 2 + 1]; if (X < a) a = X; if (X > b) b = X; if (Y < c) c = Y; if (Y > d) d = Y; } return Math.hypot(b - a, d - c); };
  let auf = F; for (let f = 0; f < F; f++) if (breite(f) > 2 * r) { auf = f; break; } return { P, F, n, hits, erste, auf: auf / 60, breite, vorher: erste.filter((h) => h[0] < auf / 60).length }; }
