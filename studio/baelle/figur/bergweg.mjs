// Rechnet einmal den Weg des Balls für berg.js (416) und schreibt berg.json: node bergweg.mjs [Samen]
// Echte Schwerkraft zwischen den Platten. Jede Platte liegt genau dort, wo der Ball beim nächsten Ton wirklich ist; ihre Neigung wird gelost, der Abprall ist eine echte Spiegelung
// mit Verlust (Stoßzahl ≤ 1, kein Schub). Keine Platte darf irgendwo im Weg liegen. Der letzte lange Fall endet genau auf der ersten Platte der nächsten Runde (Schleife).
import { writeFileSync } from 'node:fs';
const G = 2600, R = 27, D = 13, XL = 175, XR = 905, STEP = 1 / 240, FALL = 1.35;
// „In der Halle des Bergkönigs“ (Edvard Grieg, 1875, gemeinfrei), Achtel als MIDI-Töne, 0 = Ton hält
const A = [59, 61, 62, 64, 66, 62, 66, 0, 65, 61, 65, 0, 64, 60, 64, 0, 59, 61, 62, 64, 66, 62, 66, 71, 69, 66, 62, 66, 69, 0, 0, 0], B = [66, 68, 70, 71, 73, 70, 73, 0, 74, 70, 74, 0, 73, 70, 73, 0, 66, 68, 70, 71, 73, 70, 73, 0, 74, 70, 74, 0, 73, 0, 0, 0];
const alle = [...A, ...A, ...B, ...B, ...A.map((n) => n && n + 12), ...A.map((n) => n && n + 12)], M = alle.length, d0 = 0.36, d1 = 0.125;
let t = 0; const T = [], N = [], TAKT = []; for (let i = 0; i < M; i++) { const d = d0 * (d1 / d0) ** (i / (M - 5)); if (alle[i]) { T.push(t); N.push(alle[i]); } if (i % 2 === 0 && i <= M - 4) TAKT.push(+t.toFixed(4)); t += d; }
const n = T.length, dt = T.map((x, i) => (i < n - 1 ? T[i + 1] - x : FALL)), P = T[n - 1] + FALL;
let s = +(process.argv[2] || 5); const z = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646, zg = () => (z() + z() + z() - 1.5) / 1.5;
const seg = (px, py, q) => { const dx = px - q.x, dy = py - q.y, u = Math.max(-q.l, Math.min(q.l, dx * q.tx + dy * q.ty)); return Math.hypot(dx - u * q.tx, dy - u * q.ty); };
const lang = (k) => 62 - (N[k] - 59) * 0.95;
const pl = (x, y, nx, ny, l) => ({ x: x - nx * (R + D), y: y - ny * (R + D), nx, ny, tx: -ny, ty: nx, l });
const flug = (x, y, vx, vy, d) => { const p = []; for (let u = 0; u <= d; u += STEP) p.push([x + vx * u, y + vy * u + G * u * u / 2]); return p; };
const S = Array.from({ length: n }), start = { x: 540, y: 0, vx: -470, vy: -230 }; let schritte = 0;
const frei = (platte, k, weg) => { // neue Platte k gegen alle alten Wege, neuer Weg gegen alle Platten
  for (let j = Math.max(0, k - 40); j < k; j++) { const w = S[j].weg, g = j === k - 1 ? R + D - 2 : R + D + 6; for (const [x, y] of w) if (Math.abs(y - platte.y) < 170 && seg(x, y, platte) < g) return false;
    const q = S[j].platte; if (q) for (const u of [-1, -0.5, 0, 0.5, 1]) if (seg(platte.x + u * platte.l * platte.tx, platte.y + u * platte.l * platte.ty, q) < 2 * D + 14) return false; }
  for (const [x, y] of weg) { if (seg(x, y, platte) < R + D - 2) return false; for (let j = Math.max(0, k - 40); j < k; j++) { const q = S[j].platte; if (q && Math.abs(y - q.y) < 170 && seg(x, y, q) < R + D + 6) return false; } } return true; };
const ziel = (k) => 700 * T[k]; // so schnell sinkt der Ball im Mittel (Punkte je Sekunde)
let tief = 0;
// ein Schritt: sucht für Aufprall k eine Platte; true = gefunden, der nächste Punkt steht in S[k+1]
function setze(k) { const { x, y, ix, iy } = S[k], C = [], last = k === n - 1;
  for (let i = 0; i < 260; i++) { let vx, vy; if (last) { vx = (start.x - x) / FALL; vy = -900 + 1100 * z(); } else { const a = zg() * 1.7, nx = Math.sin(a), ny = -Math.cos(a), vn = ix * nx + iy * ny; if (vn > -120) continue; const e = 0.6 + 0.4 * z(); vx = ix - (1 + e) * vn * nx; vy = iy - (1 + e) * vn * ny; }
    const ax = vx - ix, ay = vy - iy, m = Math.hypot(ax, ay), nx = ax / m, ny = ay / m, vi = ix * nx + iy * ny, e = -(vx * nx + vy * ny) / vi; if (!(vi < 0 && e > 0.3 && e <= 1.0001)) continue;
    const d = dt[k], xe = x + vx * d, ye = y + vy * d + G * d * d / 2, ve = Math.hypot(vx, vy + G * d); if (!last && (xe < XL || xe > XR || ve < 560 || ve > 1900 || Math.hypot(xe - x, ye - y) < 125)) continue;
    const platte = pl(x, y, nx, ny, lang(k)); if (platte.x - Math.abs(platte.tx) * platte.l < 90 || platte.x + Math.abs(platte.tx) * platte.l > 990) continue;
    C.push({ kost: last ? z() : Math.abs(ye - ziel(k + 1)) / 300 + Math.max(0, 900 - ve) / 500 + 0.9 * z() + (ny > 0.2 ? 0.8 : 0) + 0.4 * Math.abs(xe - 540) / 365, platte, vx, vy, xe, ye }); }
  C.sort((p, q) => p.kost - q.kost); for (const c of C) { const weg = flug(x, y, c.vx, c.vy, dt[k]); if (weg.some(([a]) => a < 130 || a > 950) || !frei(c.platte, k, weg)) continue;
    Object.assign(S[k], { platte: c.platte, weg, vx: c.vx, vy: c.vy }); if (last) S.ende = { y: c.ye, vx: c.vx, vy: c.vy + G * dt[k] }; else S[k + 1] = { x: c.xe, y: c.ye, ix: c.vx, iy: c.vy + G * dt[k] }; return true; } return false; }
function suche() { let k = 1, best = 1, fehl = 0; schritte = 0; while (k < n) { if (++schritte > 12000) return false; if (setze(k)) { k++; if (k > best) { best = k; fehl = 0; } tief = Math.max(tief, k); } else { fehl++; k = Math.max(1, k - 1 - Math.floor(z() * Math.min(14, 2 + fehl / 12))); } } return true; }
// erste Platte: Ausgang ist vorgegeben, ihre Neigung folgt am Schluss aus dem Einfall der Schleife
let ok = false; for (let v = 0; v < 25 && !ok; v++) { S[0] = { x: start.x, y: 0, vx: start.vx, vy: start.vy, weg: flug(start.x, 0, start.vx, start.vy, dt[0]), platte: (() => { const m = Math.hypot(start.vx, start.vy - 3000); return pl(start.x, 0, start.vx / m, (start.vy - 3000) / m, lang(0) + 16); })() }; S[1] = { x: start.x + start.vx * dt[0], y: start.vy * dt[0] + G * dt[0] ** 2 / 2, ix: start.vx, iy: start.vy + G * dt[0] };
  if (!suche()) continue; const { vx: ix, vy: iy } = S.ende, ax = start.vx - ix, ay = start.vy - iy, m = Math.hypot(ax, ay), p0 = pl(start.x, 0, ax / m, ay / m, lang(0) + 16); S[0].platte = p0; ok = true;
  for (let j = 1; j < 20; j++) for (const [x, y] of S[j].weg) if (seg(x, y, p0) < R + D + 6) ok = false; for (const [x, y] of S[0].weg) if (seg(x, y, p0) < R + D - 2) ok = false; for (let j = 1; j < 20; j++) if (seg(S[j].platte.x, S[j].platte.y, p0) < 90) ok = false; }
if (!ok) { console.log("kein Weg gefunden, tiefste", tief, "von", n); process.exit(1); }
const r2 = (q) => +q.toFixed(3); writeFileSync(new URL("./bergdaten.js", import.meta.url), "// gerechnet von bergweg.mjs\nexport default " + JSON.stringify({ P, HOCH: S.ende.y, G, R, D, d0, takt: TAKT, h: S.map((q, k) => ({ t: +T[k].toFixed(5), n: N[k], x: r2(q.x), y: r2(q.y), vx: r2(q.vx), vy: r2(q.vy), px: r2(q.platte.x), py: r2(q.platte.y), w: +Math.atan2(q.platte.ty, q.platte.tx).toFixed(5), l: r2(q.platte.l) })) }));
console.log('Töne', n, 'Länge', P.toFixed(2), 's, Höhe', Math.round(S.ende.y), 'Schritte', schritte);
