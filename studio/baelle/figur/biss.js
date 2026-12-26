// Echte Physik für „Figur beißt im Takt“ (gemessen am Beispiel des Besitzers, 25.12.2026):
// Die Figur beißt stur alle 1,10 s. Der Ball ist frei: Schwerkraft, Abprall, Reibung, Drall. Nichts lenkt ihn; ob er im Maul ist, entscheidet der Zufall.
import * as K from './kern.js';
const { MX, MY, R, klemm, lerp } = K;
export const TAKT = 1.1, ERST = 0.65, schlagzeit = (k) => ERST + TAKT * k;
// Kiefer: 0 offen … 1 zu. Zu in 0,37 s (immer schneller), 0,1 s geschlossen, auf in 0,47 s, dann Ruhe.
export const kiefer = (t) => { const p = (((t - ERST) % TAKT) + TAKT) % TAKT; if (p < 0.1) return 1; if (p < 0.57) { const x = (p - 0.1) / 0.47; return 1 - x * x * (3 - 2 * x); } if (p > TAKT - 0.37) { const x = (p - TAKT + 0.37) / 0.37; return x * x; } return 0; };
/** Körper = Vieleck (im Uhrzeigersinn, lokale Punkte) + Lage y + Tempo vy */
export const koerper = (pkt) => { const n = pkt.length, s = []; for (let i = 0; i < n; i++) { const a = pkt[i], b = pkt[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); s.push([a[0], a[1], dx / l, dy / l, l]); } return { s, x: MX, y: MY, vy: 0, an: true }; };
function stoss(w, q, nx, ny, tief, vk, e, mu) { // Kugel gegen etwas Schweres, das sich mit vk (nur senkrecht) bewegt
  q.x += nx * tief; q.y += ny * tief; const rx = q.vx, ry = q.vy - vk, vn = rx * nx + ry * ny; if (vn >= 0) return 0;
  const tx = -ny, ty = nx, vt = rx * tx + ry * ty + (q.w || 0) * q.r, j = -(1 + e) * vn, jt = klemm(-vt * 2 / 7, -mu * j, mu * j); // rollende Vollkugel
  q.vx += nx * j + tx * jt; q.vy += ny * j + ty * jt; q.w = (q.w || 0) + 2.5 * jt / q.r; return -vn;
}
const raster = new Map();
export function echt(w, dt, teile) {
  const b = w.b, n = b.length, einzeln = n < 12;
  for (const q of b) { q.alt += dt; q.r += ((q.ziel ?? w.radius) - q.r) * Math.min(1, dt * 9); if (q.fest) continue; q.vy += w.g * dt; if (w.gx) q.vx += w.gx * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.dreh += (q.w || 0) * dt;
    for (const k of teile) { if (!k.an) continue; const px = q.x - k.x, py = q.y - k.y; if (px * px + py * py > (k.weit + q.r) ** 2) continue; let bd = 1e9, bx = 0, by = 0, innen = true; for (const [ax, ay, dx, dy, l] of k.s) { const ux = px - ax, uy = py - ay, u = klemm(ux * dx + uy * dy, 0, l), ex = ux - dx * u, ey = uy - dy * u, d = ex * ex + ey * ey; if (ux * dy - uy * dx > 0) innen = false; if (d < bd) { bd = d; bx = ex; by = ey; } } let d = Math.sqrt(bd) || 1e-6, nx = bx / d, ny = by / d; if (innen) { nx = -nx; ny = -ny; d = -d; } if (d < q.r) { const v = stoss(w, q, nx, ny, Math.min(q.r - d, n > 60 ? 9 : 40), k.vy, w.prallMaul ?? 0.86, 0.12); if (v > 60 && (einzeln || w.t - (w.letzt || 0) > 0.06)) { w.letzt = w.t; w.laut('dumpf', klemm(v / 700, 0.15, 0.9) * (einzeln ? 1 : 0.35), q.x, n); } } }
    if (w.ring.an > 0.99 && !w.ring.offen) { const dx = q.x - MX, dy = q.y - MY, d = Math.hypot(dx, dy) || 1, m = R + w.ring.dehn - q.r - 4; if (d > m) { const nx = -dx / d, ny = -dy / d, v = stoss(w, q, nx, ny, d - m, 0, w.prallRing ?? 0.94, 0.1); if (v > 50) { w.ring.puls = Math.max(w.ring.puls, einzeln ? klemm(v / 600, 0.2, 1) : 0.3); w.ring.pulsfarbe = w.farben[q.f]; if (w.t - w.zuletzt > (einzeln ? 0.03 : 0.05)) { w.zuletzt = w.t; w.laut('ping', klemm(v / 700, 0.12, 1) * (einzeln ? 1 : 0.5), q.x, n); } } } } }
  if (n > 1) { const z = Math.max(8, w.radius * 2.1); raster.clear(); for (let i = 0; i < n; i++) { const q = b[i], k = (Math.floor(q.x / z) + 400) * 4096 + Math.floor(q.y / z) + 400, l = raster.get(k); if (l) l.push(i); else raster.set(k, [i]); q.k = k; }
    for (let i = 0; i < n; i++) { const p = b[i]; for (const o of [-4097, -4096, -4095, -1, 0, 1, 4095, 4096, 4097]) { const l = raster.get(p.k + o); if (l) for (const j of l) { if (j <= i) continue; const q = b[j], dx = q.x - p.x, dy = q.y - p.y, m = p.r + q.r, d2 = dx * dx + dy * dy; if (d2 >= m * m || d2 < 1e-6) continue; const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, h = (m - d) * 0.45; if (w.schwer) { const mp = p.r * p.r, mq = q.r * q.r, u = 2 * mq / (mp + mq), v = 2 - u; p.x -= nx * h * u; p.y -= ny * h * u; q.x += nx * h * v; q.y += ny * h * v; const vn = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny; if (vn < 0) { const s = vn * 0.97; p.vx += s * nx * u; p.vy += s * ny * u; q.vx -= s * nx * v; q.vy -= s * ny * v; } continue; } p.x -= nx * h; p.y -= ny * h; q.x += nx * h; q.y += ny * h; const vn = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny; if (vn < 0) { const s = vn * 0.97; p.vx += s * nx; p.vy += s * ny; q.vx -= s * nx; q.vy -= s * ny; } } } } }
}
