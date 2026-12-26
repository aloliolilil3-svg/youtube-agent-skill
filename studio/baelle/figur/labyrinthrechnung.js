// Rechnung zum Labyrinth (438): eine Kugel in einem runden Labyrinth, das sich gleichmäßig dreht. Nur Schwerkraft, Stoß und Reibung.
export const R0 = 74, RINGE = 6, W = 61, RA = R0 + RINGE * W, DICK = 5, RB = 17, ZELL = [6, 12, 12, 24, 24, 24], BZ = 60;
const TAU = Math.PI * 2, wm = (a) => ((a % TAU) + TAU) % TAU;
const zufall = (s) => { s = (s * 7919 + 13) % 2147483647 || 1; for (let i = 0; i < 5; i++) s = (s * 16807) % 2147483647; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; };
// Labyrinth: jede Zelle ist genau auf einem Weg erreichbar. Rückgabe: Bögen [Halbmesser, a, b, ring] und Speichen [Winkel, r1, r2, ring]
export function baue(saat, locker = 0) {
  const z = zufall(saat), id = (k, i) => k * 100 + ((i % ZELL[k]) + ZELL[k]) % ZELL[k], auf = new Set(), da = new Map(), key = (a, b) => (a < b ? a + '|' + b : b + '|' + a);
  const nach = (c) => { if (c < 0) return Array.from({ length: ZELL[0] }, (_, i) => id(0, i)); const k = Math.floor(c / 100), i = c % 100, L = [id(k, i - 1), id(k, i + 1)]; if (k > 0) L.push(id(k - 1, Math.floor(i * ZELL[k - 1] / ZELL[k]))); if (k < RINGE - 1) { const m = ZELL[k + 1] / ZELL[k]; for (let j = 0; j < m; j++) L.push(id(k + 1, i * m + j)); } return L; };
  const st = [-1]; da.set(-1, 0); while (st.length) { const c = st.at(-1), f = c < 0 && da.size > 1 ? [] : nach(c).filter((n) => !da.has(n)); if (!f.length) { st.pop(); continue; } const n = f[Math.floor(z() * f.length)]; da.set(n, da.get(c) + 1); auf.add(key(c, n)); st.push(n); }
  // ein paar Wände weniger: mehr als ein Weg
  for (let k = 0; k < RINGE; k++) for (let i = 0; i < ZELL[k]; i++) for (const n of nach(id(k, i))) if (n > id(k, i) && z() < locker) auf.add(key(id(k, i), n));
  let ziel = 500; for (let i = 0; i < ZELL[5]; i++) if (da.get(500 + i) > da.get(ziel)) ziel = 500 + i;
  const B = [], S = [], bogen = (r, n, offen, ring) => { const w = TAU / n; for (let i = 0; i < n; i++) if (!offen(i)) { const l = B.at(-1); if (l && l[0] === r && Math.abs(l[2] - i * w) < 1e-6) l[2] = (i + 1) * w; else B.push([r, i * w, (i + 1) * w, ring]); } };
  bogen(R0, ZELL[0], (i) => auf.has(key(-1, id(0, i))), 0);
  for (let k = 1; k < RINGE; k++) bogen(R0 + k * W, ZELL[k], (i) => auf.has(key(id(k, i), id(k - 1, Math.floor(i * ZELL[k - 1] / ZELL[k])))), k);
  bogen(RA, ZELL[5], (i) => 500 + i === ziel, RINGE);
  for (let k = 0; k < RINGE; k++) for (let i = 0; i < ZELL[k]; i++) if (!auf.has(key(id(k, i), id(k, i - 1)))) S.push([i * TAU / ZELL[k], R0 + k * W, R0 + (k + 1) * W, k]);
  return { B, S, ziel, weg: da.get(ziel) };
}
export const ringVon = (r) => (r < R0 ? 0 : Math.min(RINGE + 1, 1 + Math.floor((r - R0) / W)));
// dreht ab T0 weich los, danach gleichmäßig
export function rechne({ saat, tempo = 0.55, max = 60, g = 1500, prall = 0.36, start = 0.35, locker = 0.12, wende = 0 }) {
  const M = baue(saat, locker), h = 1 / 960, n = 16, X = [], Y = [], A = [], D = [], ev = []; let x = 0, y = 0, vx = 0, vy = 0, a = 0, dr = 0, wd = 0, t = 0, raus = -1, aR = 0; const letzt = new Map();
  for (let f = 0; f < max * BZ; f++) { X.push(x); Y.push(y); A.push(a); D.push(dr);
    for (let s = 0; s < n; s++) { t += h; const u = Math.min(1, Math.max(0, (t - start) / 0.9)); let om = tempo * u * u * (3 - 2 * u); if (wende) { const ph = Math.sin((t - start) * Math.PI / wende); om *= Math.max(-1, Math.min(1, ph * 5)); } if (raus > 0) { const q = Math.min(1, (t - raus) / 1.2); om *= 1 - q * q * (3 - 2 * q); } a += om * h; vy += g * h; x += vx * h; y += vy * h; dr += wd * h;
      const r = Math.hypot(x, y); if (r > RA + 120) { if (raus < 0) raus = t; continue; }
      const p = wm(Math.atan2(y, x) - a), stoss = (px, py, ring, wer) => { const dx = x - px, dy = y - py, d = Math.hypot(dx, dy), e = RB + DICK - d; if (e <= 0 || d < 1e-6) return; const nx = dx / d, ny = dy / d; x += nx * e; y += ny * e; const wx = -om * py, wy = om * px, rx = vx - wx, ry = vy - wy, vn = rx * nx + ry * ny; if (vn >= 0) return; const pr = vn < -60 ? prall : 0, tx = -ny, ty = nx, vt = rx * tx + ry * ty, surf = vt - wd * RB, jt = Math.max(-0.35 * -vn * (1 + pr) - 0.6, Math.min(0.35 * -vn * (1 + pr) + 0.6, -surf / 3)); vx += -(1 + pr) * vn * nx + jt * tx; vy += -(1 + pr) * vn * ny + jt * ty; wd -= 2 * jt / RB; if (vn < -70 && t - (letzt.get(wer) ?? -9) > 0.09) { letzt.set(wer, t); ev.push([t, 'stoss', -vn, ring, x, y]); } };
      const punkt = (q, rr) => [rr * Math.cos(q + a), rr * Math.sin(q + a)];
      for (let i = 0; i < M.B.length; i++) { const [br, b1, b2, k] = M.B[i]; if (Math.abs(r - br) > 24) continue; const o = wm(p - b1); if (o <= b2 - b1) stoss(...punkt(p, br), k, i); else for (const b of [b1, b2]) stoss(...punkt(b, br), k, 'e' + i); }
      for (let i = 0; i < M.S.length; i++) { const [w, r1, r2, k] = M.S[i]; if (r < r1 - 24 || r > r2 + 24) continue; const c = Math.cos(w + a), s2 = Math.sin(w + a), l = x * c + y * s2; if (l < 0 || Math.abs(-x * s2 + y * c) > 24) continue; const q = Math.min(r2, Math.max(r1, l)); stoss(q * c, q * s2, k, 's' + i); } }
    if (raus > 0 && t > raus + 1.6) break; }
  // Ringe über die Zeit (ruhig gezählt)
  const ring = X.map((q, i) => ringVon(Math.hypot(q, Y[i]))); return { M, X, Y, A, D, ev, raus, ring, ende: aR };
}
