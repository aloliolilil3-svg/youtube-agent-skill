// Schafft es ein Ball, das Glas zu füllen? (402): Jeder Aufprall macht drei neue Bälle. Der schwarze Ball verliert keine Energie: Er steigt immer wieder bis zur selben Linie. Je voller das Glas, desto kürzer der Weg
// und desto schneller der Takt – die Spannung steigt von allein. Bei 100 klappt der Boden auf, alles fällt heraus (= erster Moment des Films, nahtlose Schleife). Heller Bonbon-Look, kein Mund, keine Figur.
// Die Physik wird einmal vorab gerechnet (Kreise, Schwerkraft, Stöße) und dann nur noch abgespielt.
import * as K from './kern.js';
const { MX, TAU, klemm, lerp, glatt, raus, rgba, mix, zieh, fuell, ell } = K;
const L = 150, RE = 930, BO = 1650, OB = 440, RA = 50, RM = 46, G = 2720, SUB = 1 / 600, BILD = 5, ZIEL = 100, ENDE = 0.95;
let zuf = K.zufall(20261226); const FARBE = (k) => { const h = (k * 31 + 338) % 360, f = (n) => { const q = (n + h / 30) % 12, a = 0.94 * Math.min(0.62, 0.38); return Math.round(255 * (0.62 - a * Math.max(-1, Math.min(q - 3, 9 - q, 1)))).toString(16).padStart(2, '0'); }; return '#' + f(0) + f(8) + f(4); };
// ---- Vorab-Rechnung ----
const B = [], M = { x: 470, y: -70, vx: 150, vy: 1000 }, SPUR = [], EV = []; let offen = -1, n = 0, stoss = 0, letzt = -1, schluss = -1, runde = 0, FILM = 0;
function lauf() { let s = 0, s0 = 0, start = 0, drin = true; const zellen = new Map();
  const neue = (x, y, t) => { stoss++; for (let i = 0; i < 3 && n < ZIEL - 1; i++) { n++; B.push({ x: klemm(x + (i - 1) * 34, L + 30, RE - 30), y: y - 6 - 12 * (i % 2), px: 0, py: 0, vx: (i - 1) * 260 + 120 * (zuf() - 0.5), vy: -330 - 160 * zuf(), r: 6, t, k: stoss, id: n }); } };
  for (; ;) { const t = (s - s0) * SUB, tg = s * SUB; // t zählt je Runde neu: jede Runde läuft exakt gleich
    // Bälle: Schwerkraft, dann Überlappungen auflösen, dann neue Geschwindigkeit
    for (const b of B) { b.r = RA * Math.min(1, 0.15 + (t - b.t) / 0.26); b.vy += G * SUB; b.px = b.x; b.py = b.y; b.x += b.vx * SUB; b.y += b.vy * SUB; }
    zellen.clear(); for (const b of B) { const k = Math.floor(b.x / 100) + 100 * Math.floor(b.y / 100 + 50); (zellen.get(k) || zellen.set(k, []).get(k)).push(b); }
    for (let it = 0; it < 3; it++) { for (const [k, z] of zellen) for (const d of [0, 1, 99, 100, 101]) { const q = d ? zellen.get(k + d) : z; if (!q) continue; for (let i = 0; i < z.length; i++) for (let j = d ? 0 : i + 1; j < q.length; j++) { const a = z[i], b = q[j], dx = b.x - a.x, dy = b.y - a.y, m = a.r + b.r, w = dx * dx + dy * dy; if (w >= m * m || w < 1e-6) continue; const l = Math.sqrt(w), e = 0.42 * (m - l) / l; a.x -= dx * e; a.y -= dy * e; b.x += dx * e; b.y += dy * e; } }
      for (const b of B) { if (b.x < L + b.r) b.x = L + b.r; if (b.x > RE - b.r) b.x = RE - b.r; if (offen < 0 && b.y > BO - b.r && b.y < BO + 60) b.y = BO - b.r; } }
    for (const b of B) { let vx = (b.x - b.px) / SUB, vy = (b.y - b.py) / SUB; const v = Math.hypot(vx, vy), max = 2600; if (v > max) { vx *= max / v; vy *= max / v; } const d = offen < 0 ? 0.9985 : 1; b.vx = vx * d; b.vy = vy * (offen < 0 && vy < 0 && b.vy > 0 ? 0.35 : 1) * d; }
    // der schwarze Ball: verlustfrei, seine Höhe bestimmt das Tempo
    if (drin) { M.vy += G * SUB; M.x += M.vx * SUB; M.y += M.vy * SUB; if (M.x < L + RM && M.vx < 0 || M.x > RE - RM && M.vx > 0) { M.vx *= -1; EV.push([tg, 'wand', M.x, 0]); }
      if (offen < 0) { let nx = 0, ny = 0; if (M.y > BO - RM) { ny = -1; M.y = BO - RM; } else for (const b of B) { const dx = M.x - b.x, dy = M.y - b.y, m = RM + b.r, w = dx * dx + dy * dy; if (w < m * m && t - b.t > 0.3) { const l = Math.sqrt(w) || 1; nx += dx / l; ny += dy / l; M.x = b.x + dx / l * m; M.y = b.y + dy / l * m; b.vx -= dx / l * 150; b.vy -= dy / l * 150; } }
        if (nx || ny) { ny -= 0.7; const l = Math.hypot(nx, ny); nx /= l; ny /= l; const vn = M.vx * nx + M.vy * ny; if (vn < 0) { M.vx -= 2 * vn * nx; M.vy -= 2 * vn * ny; const soll = Math.sqrt(2 * G * Math.max(18, M.y - OB)), q = Math.abs(M.vx) > 330 ? 330 * Math.sign(M.vx) : M.vx; M.vx = q; M.vy = -Math.sqrt(Math.max(900, soll * soll));
          if (n < ZIEL - 1 && t - letzt > 0.12) { letzt = t; neue(M.x, M.y + RM, t); EV.push([tg, 'auf', M.x, stoss, M.y + RM, n + 1]); if (n >= ZIEL - 1) schluss = t; } else if (t - letzt > 0.12) { letzt = t; EV.push([tg, 'nach', M.x, stoss, M.y + RM, n + 1]); } } } } }
    if (schluss > 0 && offen < 0 && t > schluss + ENDE) { offen = t; EV.push([tg, 'platz', MX, 0]); if (runde === 0) start = s; else { FILM = (s - start) * SUB; return start * SUB; } }
    if (offen > 0) { for (let i = B.length - 1; i >= 0; i--) if (B[i].y > 2060) B.splice(i, 1); if (drin && M.y > 2060) drin = false;
      if (t - offen > 1.16 - 1e-9 && !B.length) { offen = -1; runde++; schluss = -1; n = 0; stoss = 0; letzt = -1; drin = true; Object.assign(M, { x: 470, y: -70, vx: 150, vy: 1000 }); zuf = K.zufall(20261226); s0 = s + 1; } }
    if (s % BILD === 0) SPUR.push([tg, drin ? M.x : 0, drin ? M.y : 9999, offen < 0 ? -1 : offen + s0 * SUB, n + 1, B.map((b) => [b.x, b.y, b.r, b.k, b.id, t - b.t])]);
    if (++s > 90 / SUB) throw new Error('Glas wird nicht voll: ' + n); } }
const T0 = lauf();
export const eigen = true, dauer = +FILM.toFixed(4); const VOR = 0.12, zeit = (w) => T0 + (w.t + VOR) % FILM;
const bei = (t) => { const i = klemm(Math.floor(t / (SUB * BILD)), 0, SPUR.length - 2), a = SPUR[i], b = SPUR[i + 1], u = klemm((t - a[0]) / (b[0] - a[0])); return { a, b, u }; };
export function neu() { return Object.assign(K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }), { zahl: 0 }); }
const MEL = [0, 4, 2, 4, 5, 4, 7, 4], GR = [0, -3, -2, -4];
export function schritt(w, dt) { const t = zeit(w); for (const e of EV) { let d = e[0] - t; if (d < 0 && e[0] < T0 + 0.5) d += FILM; if (d < 0 || d >= dt || e[0] > T0 + FILM - 1e-6) continue; const [, art, x, k] = e;
    if (art === 'wand') w.laut('tapp', 0.35, x); else if (art === 'platz') { w.laut('knall', 1, MX); w.laut('rieseln', 1, MX); w.laut('akkord', 1.1, MX, 100); w.wumm = 1; } else { const h = Math.floor(k / 4) % 4; w.laut('gummi', 0.6, x); w.laut('taste', 1, x, GR[h] + MEL[k % 8]); if (art === 'auf') { w.laut('harfe', 0.75, x, Math.min(14, Math.floor(k * 15 / 34))); w.laut('plopp', 0.7, x); } w.zpop = 1; } }
  w.zpop = (w.zpop || 0) * Math.exp(-dt * 7); w.wumm = (w.wumm || 0) * Math.exp(-dt * 5); }
// ---- Bild ----
const bild = {}; const ball = (c, x, y, r, f) => { const b = bild[f] ||= (() => { const q = document.createElement('canvas'); q.width = q.height = 220; const g = q.getContext('2d'), m = 110, R = 100, v = g.createRadialGradient(m - 34, m - 44, 8, m, m, R * 1.04); v.addColorStop(0, mix(f, '#ffffff', 0.62)); v.addColorStop(0.35, mix(f, '#ffffff', 0.12)); v.addColorStop(0.78, f); v.addColorStop(1, mix(f, '#3a0a4a', 0.32)); fuell(g, ell(m, m, R), v); fuell(g, ell(m - 34, m - 50, 30, 17, -0.6), 'rgba(255,255,255,.85)'); fuell(g, ell(m + 40, m + 56, 26, 9, -0.75), 'rgba(255,255,255,.28)'); return q; })(); c.drawImage(b, x - r * 1.1, y - r * 1.1, r * 2.2, r * 2.2); };
function text(c, s, x, y, px, f, rand, z = 1) { c.save(); c.translate(x, y); c.scale(z, z); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.font = `900 ${px}px Zahl`; c.strokeStyle = rand; c.lineWidth = px * 0.2; c.strokeText(s, 0, 0); c.fillStyle = f; c.fillText(s, 0, 0); c.restore(); }
export function male(c, w) { const t = zeit(w), { a, b, u } = bei(t), auf = a[3] > 0 ? t - a[3] : -1, voll = a[4];
  { const g = c.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#ffe9b8'); g.addColorStop(0.5, '#ffd0d8'); g.addColorStop(1, '#c9b8ff'); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 9; i++) fuell(c, ell((i * 397) % 1080, (i * 613 + 200) % 1920, 90 + 34 * (i % 4)), 'rgba(255,255,255,.16)'); }
  c.save(); if (w.wumm > 0.02) c.translate(0, 16 * w.wumm * Math.sin(w.t * 80));
  // Glas hinten
  { const g = c.createLinearGradient(L, 0, RE, 0); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(0.12, 'rgba(255,255,255,.22)'); g.addColorStop(0.9, 'rgba(255,255,255,.2)'); g.addColorStop(1, 'rgba(255,255,255,.5)'); c.fillStyle = g; c.fillRect(L, -20, RE - L, BO + 20); }
  // Ziel-Linie
  c.setLineDash([26, 18]); zieh(c, new Path2D(`M${L} ${OB + 60}H${RE}`), voll >= ZIEL ? '#19b86a' : '#ff3a6a', 7); c.setLineDash([]);
  // Bälle
  const m = new Map(b[5].map((q) => [q[4], q])); for (const q of a[5]) { const z = m.get(q[4]) || q, neu = q[5] < 0.45 ? 1 + 0.16 * Math.sin(q[5] / 0.45 * Math.PI) : 1; ball(c, lerp(q[0], z[0], u), lerp(q[1], z[1], u), lerp(q[2], z[2], u) * neu, FARBE(q[3])); }
  // Schweif, schwarzer Ball
  if (a[2] < 2100) { for (let i = 16; i > 0; i--) { const o = bei(t - i * 0.012); if (o.a[2] > 2100 || t - i * 0.012 < T0 || Math.abs(o.a[2] - a[2]) > 900) continue; fuell(c, ell(lerp(o.a[1], o.b[1], o.u), lerp(o.a[2], o.b[2], o.u), RM * (1 - i / 18)), rgba('#5a2aff', 0.13 * (1 - i / 17))); } const y2 = b[2] > 2100 ? a[2] : b[2], x = lerp(a[1], b[2] > 2100 ? a[1] : b[1], u), y = lerp(a[2], y2, u); let d = 9; for (const e of EV) if (e[1] !== 'wand' && e[1] !== 'platz' && t >= e[0]) d = Math.min(d, t - e[0]); const s = 0.24 * Math.exp(-d * 15); c.save(); c.translate(x, y + RM * s); c.scale(1 + s, 1 - s); ball(c, 0, 0, RM, '#241a4a'); zieh(c, ell(0, 0, RM - 2), '#ffd84a', 6); c.restore(); }
  // Ringe beim Aufprall
  for (const e of EV) { const d = t - e[0]; if (e[1] !== 'auf' || d < 0 || d > 0.55) continue; const k = d / 0.55; zieh(c, ell(e[2], e[4], 40 + 190 * raus(k)), rgba('#ffffff', 0.9 * (1 - k)), 12 * (1 - k) + 1); text(c, '+3', klemm(e[2], 260, 820), e[4] - 110 - 130 * raus(k), 74, '#ffffff', FARBE(e[3]), 0.7 + 0.4 * raus(k * 3)); }
  // Glas vorn: Wände, Glanz, Klappboden
  for (const [x, s] of [[L - 22, 1], [RE, -1]]) { const g = c.createLinearGradient(x, 0, x + 22, 0); g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#cfe4ff'); g.addColorStop(1, '#ffffff'); c.fillStyle = g; c.fillRect(x, -20, 22, BO + 46); void s; } c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(L + 26, 480, 16, BO - 560); c.fillRect(L + 52, 480, 7, BO - 700);
  { const w2 = (RE - L) / 2 + 22, wi = auf < 0 ? 0 : auf < 0.9 ? 1.45 * feder(auf / 0.32) : 1.45 * (1 - glatt((auf - 0.9) / 0.24)); for (const s of [1, -1]) { c.save(); c.translate(s > 0 ? L - 22 : RE + 22, BO + 13); c.rotate(s * wi); const g = c.createLinearGradient(0, -13, 0, 17); g.addColorStop(0, '#ff7aa8'); g.addColorStop(1, '#c42a6a'); c.fillStyle = g; c.beginPath(); c.roundRect(s > 0 ? 0 : -w2, -13, w2, 30, 10); c.fill(); fuell(c, ell(0, 2, 17), '#ffffff'); c.restore(); } }
  c.restore();
  // oben: Zahl und Frage
  { const g = c.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, 'rgba(255,238,205,1)'); g.addColorStop(0.7, 'rgba(255,232,205,.85)'); g.addColorStop(1, 'rgba(255,228,210,0)'); c.fillStyle = g; c.fillRect(0, 0, 1080, 420); }
  const z = auf >= 0 ? ZIEL : voll; text(c, String(z), MX, 200, 180, z >= ZIEL ? '#19b86a' : '#ffffff', '#4a1f7a', 1 + 0.16 * (w.zpop || 0) + (z >= ZIEL ? 0.1 : 0)); text(c, auf >= 0 || z >= ZIEL ? 'FULL!!!' : 'EVERY BOUNCE = +3 BALLS', MX, 335, z >= ZIEL ? 100 : 62, '#ffffff', '#e0286a');
}
const feder = K.feder;
export const info = { gleich: [...SPUR].reverse().find((q) => q[3] < 0)[5].reduce((m, q, i) => { const p = SPUR[SPUR.findIndex((z) => z[3] > 0) - 1][5][i]; return Math.max(m, Math.hypot(p[0] - q[0], p[1] - q[1])); }, 0), FILM, T0, auf: EV.filter((e) => e[1] === 'auf').length, zeiten: EV.filter((e) => e[1] !== 'wand' && e[0] >= T0).map((e) => +(e[0] - T0).toFixed(2)) };
