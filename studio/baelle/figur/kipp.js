// Kipp (328): gleicher Takt und gleiche einfache Art wie gebiss.js (1. Beispiel des Besitzers). Jeder Treffer dreht die Schwerkraft um: alle Krümel im Kreis rieseln auf die andere Seite.
// Der zerbissene Ball wird zu Krümeln in seiner Farbe. Beim letzten Biss schwebt alles, dann saugt das Maul die Krümel ein (Schleife). Nichts lenkt den Ball.
import * as K from './kern.js';
import { TAKT, schlagzeit, kiefer, koerper, echt } from './biss.js';
const { MX, MY, R, TAU, klemm, lerp, glatt, raus, zwischen, rgba, mix, ell, fuell, zieh, schein } = K;
export const VOLL = 10, CY = MY, M = 0.74, BR = 236, HO = 196, R0 = 25, RG = 25, AB = 0.42, rest = 2 * TAKT + 0.45, FA = ['#ff4a5a', '#ff8a2a', '#ffd23a', '#a8f04a', '#3ae08a', '#3ae0e0', '#4aa0ff', '#8a7aff', '#d070ff', '#ff70c0'], KR = 17, G = 230, KG = 1250, tempo = [240, 420], spaet = 40, lang = 58;
export const eigen = true; export let WURF = [1, 2, 585, 181], dauer = 41.8; export const setze = (s) => { WURF = s; };
// Der erste Ball springt AB Sekunden vor dem Anfang aus dem Mundwinkel: [Seite, Höhe, Tempo x, Tempo y]. So passt das Ende genau an den Anfang.
const bahn = (u) => [WURF[0] * (BR * M + 12) + WURF[2] * u, WURF[1] + WURF[3] * u + (G / 2) * u * u];
const kuppel = (() => { const p = []; for (let i = 0; i <= 28; i++) { const a = Math.PI + Math.PI * i / 28, x = Math.cos(a), y = Math.sin(a); p.push([Math.sign(x) * Math.abs(x) ** 0.97 * BR, -30 + Math.sign(y) * Math.abs(y) ** 0.97 * (HO - 30)]); } return [[-BR + 8, 0], ...p, [BR - 8, 0]]; })();
const spalt = (k) => lerp(140, 1.2, k), AU = [80, -152, 54], FU = [96, 158, 40], kreis = (r) => Array.from({ length: 14 }, (_, i) => [r * Math.cos(TAU * i / 14), r * Math.sin(TAU * i / 14)]); // Augen und Füße sind auch hart
export function neu() {
  const w = K.neueWelt({ farben: FA, samen: Math.abs(Math.round(WURF[2] * 31 + WURF[3] * 7 + WURF[1])) + 3, g: G, kru: [], ri: 1, leicht: 0, prallRing: 0.98, prallMaul: 0.94, fr: 0, radius: R0, voll: null, raus: [], zahl: VOLL, hell: 0, zorn: 1, mass: M, schwer: 1 });
  for (const [k, e] of [['oben', 1], ['unten', -1]]) { w[k] = koerper(kuppel.map(([x, y]) => [e * x * M, e * y * M])); w[k].weit = 300 * M; }
  w.buckel = [[-AU[0], AU[1], AU[2], 'oben'], [AU[0], AU[1], AU[2], 'oben'], [-FU[0], FU[1], FU[2], 'unten'], [FU[0], FU[1], FU[2], 'unten']].map(([x, y, r, k]) => ({ y0: y, k, ...koerper(kreis(r * M)), weit: r * M + 2, x: MX + x * M }));
  w.k = kiefer(0); w.oben.y = CY - spalt(w.k); w.unten.y = CY + spalt(w.k);
  const [x, y] = bahn(AB), q = w.neu(MX + x, MY + y, WURF[2], WURF[3] + G * AB, 0); q.dreh = 0; for (let i = 24; i > 0; i--) { const [a, b] = bahn(AB - i / 60); q.spur.push(MX + a, MY + b); } return w;
}
export function schritt(w, dt) {
  const t = w.t, t1 = t + dt, um = (x) => t <= x && x < t1, V = w.voll ?? 1e9, L = w.leer ?? 1e9, E = L + rest, g = w.ring; // V Zähler auf 0, L Kreis platzt, E Ende
  const offen = t1 > V + 0.55 && t1 < V + 2 * TAKT - 0.37, s0 = w.sp ?? spalt(kiefer(t)), s1 = spalt(offen ? 0 : kiefer(t1)); w.sp = s1; w.k = offen ? 0 : kiefer(t1); w.oben.y = CY - s1; w.unten.y = CY + s1; w.oben.vy = -(s1 - s0) / dt; w.unten.vy = (s1 - s0) / dt;
  const kk = Math.round((t - 0.65) / TAKT), q0 = w.b[0], zu = s1 < s0 && t < V;
  // Gefangen: der Ball ist zwischen den Zähnen, wenn sie ihn beim Zubeißen von oben und unten berühren
  if (zu && q0 && !q0.fest && s1 < q0.r + 34 && Math.abs(q0.x - MX) < M * BR + 6 && Math.abs(q0.y - CY) < Math.max(26, s1 * 0.8)) { q0.fest = 1; q0.drin = 1; q0.vx = q0.vy = 0; if (w.zahl === 1) w.voll = schlagzeit(Math.ceil((t - 0.65) / TAKT)); }
  if (q0?.drin) { const u = Math.min(1, dt * 14); q0.x += (MX - q0.x) * u; q0.y += (CY - q0.y) * u; }
  if (kk >= 0 && um(schlagzeit(kk))) {
    const satt = w.voll !== null && w.leer === undefined && t > w.voll + 1.5 * TAKT, still = w.voll !== null && w.leer === undefined && t > w.voll + 0.5; if (!still && t < L) (w.bisse ||= []).push([+t.toFixed(2), q0?.drin ? 1 : 0, w.kru.length]);
    if (satt) { w.leer = +schlagzeit(kk).toFixed(4); w.laut('mampf', 1, MX, 300); w.laut('akkord', 0.9, MX, 100); g.puls = 1; w.hell = 1; w.beben = 7; w.welle(MX, CY, '#ffd8cc', 620, 0.7, 8); w.spritz(MX, CY, 34, '#ffe27a', 900, 300); w.kru = []; }
    else if (still) { /* das Maul bleibt offen und schlürft */ }
    else if (q0?.drin) { w.hell = 1; w.beben = 4.5; g.puls = 1; g.pulsfarbe = '#ffd8cc'; const n = w.zahl - 1; w.setz(n); w.welle(MX, CY, '#fff6d8', 300, 0.45, 5); w.b = []; w.laut('treffer', 1, MX, VOLL + 1 - n); w.laut('happs', 0.6);
      w.ri = -w.ri; w.g = G * w.ri; w.kipp = t; for (let i = 0; i < KR; i++) { const e = i % 2 ? 1 : -1; w.kru.push({ x: MX + e * (BR * M + 14 + 20 * w.rnd()), y: CY + 26 * (w.rnd() - 0.5), vx: e * (120 + 420 * w.rnd()), vy: 500 * (w.rnd() - 0.5), r: 9 + 4.5 * w.rnd(), f: q0.f }); }
      if (n === 0) { w.g = 0; w.ri = 0; w.kru.forEach((p) => { p.vx += 160 * (w.rnd() - 0.5); p.vy += 160 * (w.rnd() - 0.5) - p.vy * 0.4; }); } else w.laut('rieseln', 0.8, MX, 900);
      if (n > 0) w.raus.push([t + 0.16, w.rnd() < 0.5 ? -1 : 1, w.rnd(), w.rnd()]); }
    else if (t > L) { w.laut('mampf', 0.45, MX, 60); w.beben = 1.5; } else { w.laut('biss', 1); w.beben = 3; }
  }
  if (um(V + 0.62)) w.laut('sog', 1, MX, 1000 * 1.2);
  if (!w.ohne) kruemel(w, dt, t > V + 0.62 ? t1 - V - 0.62 : 0);
  while (w.raus.length && w.raus[0][0] <= t1) { const [, e, a, b] = w.raus.shift(), rr = R0, q = w.neu(MX + e * (BR * M + rr * 0.8), CY + (a - 0.5) * 40, e * (230 + 330 * b), (a - 0.5) * 900, VOLL - w.zahl); w.radius = rr; q.r = rr * 0.55; w.laut('spuck', 0.7, q.x); }
  if (t > L) { if (um(L + 0.6)) w.setz(VOLL); }
  w.rot = 0; w.zorn = lerp(w.zorn, t > V && t < E - 0.5 ? 0 : 1, Math.min(1, dt * 8)); w.hell *= Math.exp(-dt * 6);
  if (L < 1e8) { if (dauer !== E) dauer = +E.toFixed(3); if (um(E - AB)) { w.b = []; const q = w.neu(0, 0, 0, 0, 0); q.fest = 1; q.dreh = 0; w.laut('plopp', 1); } const q = w.b.find((p) => p.fest); if (q) { const [x, y] = bahn(t1 - E + AB); q.x = MX + x; q.y = MY + y; q.vx = WURF[2]; q.vy = WURF[3]; q.r = R0 * lerp(0.5, 1, glatt(zwischen(t1, E - AB, E - AB + 0.2))); } }
  for (const b of w.buckel) { b.y = w[b.k].y + b.y0 * M; b.vy = w[b.k].vy; }
  if (t < L) echt(w, dt, [w.oben, w.unten, ...w.buckel]);
}
// Krümel: kleine Kugeln mit eigenem, trägem Rieseln. Der große Ball schiebt sie zur Seite und wird selbst nicht gebremst.
const netz = new Map();
function kruemel(w, dt, sog) {
  const l = w.kru, g = KG * w.ri, q = w.b[0], s = w.sp; if (!l.length) return; netz.clear();
  for (let i = 0; i < l.length; i++) { const p = l[i]; p.vy += g * dt; p.vx *= 1 - 0.35 * dt; p.vy *= 1 - 0.35 * dt;
    if (sog) { const dx = MX - p.x, dy = CY - p.y, d = Math.hypot(dx, dy) || 1, z = 900 + 3600 * sog; p.vx += (dx / d * z - p.vx * 5 - dy / d * 900) * dt; p.vy += (dy / d * z - p.vy * 5 + dx / d * 900) * dt; if (d < 70 || (sog > 1.02 && d < 260)) { p.weg = 1; if (i % 4 === 0) w.laut('tapp', 0.4, p.x, i % 12); } }
    p.x += p.vx * dt; p.y += p.vy * dt; if (sog) continue;
    for (const k of [w.oben, w.unten]) { const px = p.x - MX, py = p.y - k.y; if (px * px + py * py > (300 * M + 14) ** 2) continue; let bd = 1e9, bx = 0, by = 0, innen = true; for (const [ax, ay, dx, dy, le] of k.s) { const ux = px - ax, uy = py - ay, u = klemm(ux * dx + uy * dy, 0, le), ex = ux - dx * u, ey = uy - dy * u, d = ex * ex + ey * ey; if (ux * dy - uy * dx > 0) innen = false; if (d < bd) { bd = d; bx = ex; by = ey; } } let d = Math.sqrt(bd) || 1e-6, nx = bx / d, ny = by / d; if (innen) { nx = -nx; ny = -ny; d = -d; } if (d < p.r) { const h = Math.min(p.r - d, 30), vn = p.vx * nx + (p.vy - k.vy) * ny; p.x += nx * h; p.y += ny * h; if (vn < 0) { p.vx -= 1.25 * vn * nx; p.vy -= 1.25 * vn * ny; } } }
    for (const k of w.buckel) { const dx = p.x - k.x, dy = p.y - k.y, m = k.weit + p.r - 2, d2 = dx * dx + dy * dy; if (d2 < m * m && d2 > 1e-6) { const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, vn = p.vx * nx + (p.vy - k.vy) * ny; p.x += nx * (m - d); p.y += ny * (m - d); if (vn < 0) { p.vx -= 1.25 * vn * nx; p.vy -= 1.25 * vn * ny; } } }
    if (Math.abs(p.x - MX) < BR * M - 6 && Math.abs(p.y - CY) < 16 && s < 9) p.weg = 1; // zwischen den Zähnen: aufgegessen
    if (q && !q.drin) { const dx = p.x - q.x, dy = p.y - q.y, m = q.r + p.r, d2 = dx * dx + dy * dy; if (d2 < m * m && d2 > 1e-6) { const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, vn = (p.vx - q.vx) * nx + (p.vy - q.vy) * ny; p.x += nx * (m - d); p.y += ny * (m - d); if (vn < 0) { p.vx -= 1.4 * vn * nx; p.vy -= 1.4 * vn * ny; } } }
    { const dx = p.x - MX, dy = p.y - MY, d = Math.hypot(dx, dy) || 1, m = R + w.ring.dehn - p.r - 4; if (d > m) { const nx = dx / d, ny = dy / d, vn = p.vx * nx + p.vy * ny; p.x = MX + nx * m; p.y = MY + ny * m; if (vn > 0) { const e = w.ri ? 1.32 : 1.8, tx = -ny, ty = nx, vt = p.vx * tx + p.vy * ty; p.vx -= e * vn * nx + tx * vt * Math.min(1, 1.6 * dt); p.vy -= e * vn * ny + ty * vt * Math.min(1, 1.6 * dt); } } }
    const k = (Math.floor(p.x / 28) + 400) * 4096 + Math.floor(p.y / 28) + 400, z = netz.get(k); p.k = k; if (z) z.push(i); else netz.set(k, [i]); }
  if (!sog) for (let i = 0; i < l.length; i++) { const p = l[i]; for (const o of [-4097, -4096, -4095, -1, 0, 1, 4095, 4096, 4097]) { const z = netz.get(p.k + o); if (z) for (const j of z) { if (j <= i) continue; const b = l[j], dx = b.x - p.x, dy = b.y - p.y, m = p.r + b.r, d2 = dx * dx + dy * dy; if (d2 >= m * m || d2 < 1e-6) continue; const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, h = (m - d) * 0.4, vn = (b.vx - p.vx) * nx + (b.vy - p.vy) * ny; p.x -= nx * h; p.y -= ny * h; b.x += nx * h; b.y += ny * h; if (vn < 0) { const v = 0.6 * vn; p.vx += v * nx; p.vy += v * ny; b.vx -= v * nx; b.vy -= v * ny; } } } }
  if (l.some((p) => p.weg)) w.kru = l.filter((p) => !p.weg);
}
// ---- Zeichnen ----
const zaehne = (() => { const b = [40, 52, 60, 66, 66, 60, 52, 40], l = []; let x = -b.reduce((a, c) => a + c, 0) / 2; b.forEach((q) => { l.push([x + q / 2, q, 54 + (q - 42) * 1.35]); x += q; }); return l; })();
const zahnform = (b, h, e) => { const p = new Path2D(), r = b * 0.42, y = -e * h; p.moveTo(-b / 2 + 3, -e * 3); p.lineTo(-b / 2 + 2, y + e * r); p.quadraticCurveTo(-b / 2 + 4, y, 0, y); p.quadraticCurveTo(b / 2 - 4, y, b / 2 - 2, y + e * r); p.lineTo(b / 2 - 3, -e * 3); p.quadraticCurveTo(0, e * 1, -b / 2 + 3, -e * 3); p.closePath(); return p; };
function zahn(c, b, h, e, gold, hell) { const p = zahnform(b, h, e), g = c.createLinearGradient(-b / 2, 0, b / 2, 0); (gold ? [[0, '#b87a14'], [0.35, '#ffd860'], [0.7, '#f0a828'], [1, '#a86a10']] : [[0, '#d8d4de'], [0.25, '#ffffff'], [0.75, '#fbf8f6'], [1, '#d4ccd6']]).forEach(([s, f]) => g.addColorStop(s, mix(f, '#ffffff', hell))); fuell(c, p, g); zieh(c, p, 'rgba(40,14,80,.5)', 3); if (gold) { c.save(); c.globalAlpha *= 0.8; zieh(c, new Path2D(`M${-b * 0.2},${-e * h * 0.35} L${b * 0.02},${-e * h * 0.72}`), '#fff6c8', 6); c.restore(); } }
const form = [1, -1].map((e) => { const p = new Path2D(); kuppel.forEach(([x, y], i) => (i ? p.lineTo(x * e, y * e) : p.moveTo(x * e, y * e))); p.closePath(); return p; });
function kieferMalen(c, w, e) { const p = form[e > 0 ? 0 : 1], g = c.createLinearGradient(0, -e * HO, 0, 0); g.addColorStop(0, e > 0 ? '#ffb09a' : '#b84a34'); g.addColorStop(0.35, '#ffd0c0'); g.addColorStop(0.75, '#f0785e'); g.addColorStop(1, '#7a2a1c'); fuell(c, p, g); c.save(); c.clip(p); const s = c.createRadialGradient(-110, -e * HO * 0.62, 10, -110, -e * HO * 0.62, 260); s.addColorStop(0, 'rgba(255,252,226,.7)'); s.addColorStop(1, 'rgba(255,220,120,0)'); c.fillStyle = s; c.fillRect(-BR, -HO, 2 * BR, 2 * HO);
  for (const [x, b, h] of zaehne) fuell(c, ell(x, -e * (h * 0.72), b * 0.6, h * 0.46), 'rgba(255,130,160,.75)'); c.restore(); if (e > 0) { c.lineCap = 'round'; zieh(c, new Path2D(`M${-BR + 30},-72 Q${-BR + 58},${-HO + 62} ${-BR + 118},${-HO + 32}`), 'rgba(255,254,236,.7)', 9); } else { c.lineCap = 'round'; zieh(c, new Path2D(`M${-BR + 70},92 Q${-BR + 110},${HO - 46} ${-BR + 190},${HO - 32}`), 'rgba(255,244,190,.4)', 8); }
  zaehne.forEach(([x, b, h], i) => { c.save(); c.translate(x, 0); zahn(c, b, h, e, false, 0.9 * w.hell); c.restore(); }); }
function augen(c, w) { const t = w.t, n = w.b.length, V = w.voll ?? 1e9, L = w.leer ?? 1e9, E = L + rest, bang = t > V && t < L + 0.9, q = n < 8 ? w.b[0] : w.b[Math.floor(t * 0.9) * 37 % n], y = w.oben.y + AU[1] * M, x = AU[0] * M, r = AU[2] * M * (bang ? 1.12 : 1), b = t > L ? (t < E - AB ? [0, -40] : q ? [q.x - MX, q.y - y] : [0, 200]) : bang ? [300 * Math.sin(t * 9), -80] : q ? [q.x - MX, q.y - y] : [0, 200];
  for (const s of [-1, 1]) { c.save(); c.translate(MX + s * x, y); K.auge(c, 0, 0, r, [b[0] - s * x * 0.6, b[1]], { lidfarbe: '#ff9a82', lid: Math.max(bang ? 0 : K.blinzeln(t), 0.32 * w.zorn + 0.14 * w.k * w.zorn), wut: 0.62 * w.zorn, seite: s, pupille: bang ? 0.24 : 0.44 }); c.restore(); } }
function kruemelMalen(c, w) { for (const p of w.kru) { const f = FA[p.f % 10], g = c.createRadialGradient(p.x - p.r * 0.35, p.y - p.r * 0.4, 1, p.x, p.y, p.r); g.addColorStop(0, mix(f, '#ffffff', 0.75)); g.addColorStop(0.45, f); g.addColorStop(1, mix(f, '#05040a', 0.35)); fuell(c, ell(p.x, p.y, p.r), g); } }
function ringWeich(c, w) { const g = w.ring, r = R + g.dehn, f = mix('#ffffff', g.pulsfarbe, 0.8 * g.puls); const bogen = (b, al) => { c.strokeStyle = rgba(f, al); c.lineWidth = b; c.beginPath(); c.arc(MX, MY, r, 0, TAU); c.stroke(); }; c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 1; i <= 9; i++) bogen(6 + i * i * (0.9 + 0.5 * g.puls), 0.022 + 0.035 * g.puls); c.globalCompositeOperation = 'source-over'; bogen(5.5 + 2.5 * g.puls, 1); c.restore(); }
export function male(c, w) { const g = c.createRadialGradient(MX, MY, 60, MX, MY, 1100); g.addColorStop(0, '#120c0c'); g.addColorStop(1, '#040407'); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920); c.save(); K.ruettel(c, w); K.zaehler(c, w, w.zahl === 1 ? 'BITE LEFT' : 'BITES LEFT'); ringWeich(c, w); kruemelMalen(c, w); K.kugeln(c, w); if (w.hell > 0.02) schein(c, MX, CY, 460 * M, '#ffd8cc', 0.5 * w.hell);
  for (const e of [-1, 1]) { const k = e > 0 ? w.oben : w.unten; c.save(); c.translate(MX + (w.t > (w.voll ?? 1e9) + 0.6 && w.t < (w.leer ?? 1e9) ? 2.5 * Math.sin(w.t * 70) : 0), k.y); c.scale(M, M); if (e < 0) for (const s of [-1, 1]) { const g = c.createRadialGradient(s * FU[0] - 14, FU[1] - 6, 4, s * FU[0], FU[1], FU[2]); g.addColorStop(0, '#ffd0c0'); g.addColorStop(1, '#b84a34'); fuell(c, ell(s * FU[0], FU[1], FU[2]), g); } kieferMalen(c, w, e); c.restore(); } augen(c, w); K.davor(c, w); c.restore(); K.blitzen(c, w); }
