// Zu groß (324): gleicher Takt und gleiche einfache Art wie gebiss.js (1. Beispiel des Besitzers). Ein einziger Ball; mit jedem Treffer kommt er ein Stück größer wieder heraus, der Zähler läuft auf 0.
// Beim letzten Biss ist er zu groß: das Maul klemmt offen, zittert einen Takt, der Ball platzt in viele kleine, und ein neuer kleiner Ball springt heraus (Schleife). Nichts lenkt den Ball.
import * as K from './kern.js';
import { TAKT, schlagzeit, kiefer, koerper, echt } from './biss.js';
const { MX, MY, R, TAU, klemm, lerp, glatt, raus, zwischen, rgba, mix, ell, fuell, zieh, schein } = K;
export const VOLL = 12, CY = MY, M = 0.74, BR = 236, HO = 196, R0 = 20, RG = 78, AB = 0.42, rest = 2 * TAKT + 0.45, tempo = [220, 380], spaet = 40, lang = 58;
export const eigen = true; export let WURF = [-1, 11, -387, -102], dauer = 42.9; export const setze = (s) => { WURF = s; };
// Der erste Ball springt AB Sekunden vor dem Anfang aus dem Mundwinkel: [Seite, Höhe, Tempo x, Tempo y]. So passt das Ende genau an den Anfang.
const bahn = (u) => [WURF[0] * (BR * M + 12) + WURF[2] * u, WURF[1] + WURF[3] * u + 85 * u * u];
const kuppel = (() => { const p = []; for (let i = 0; i <= 28; i++) { const a = Math.PI + Math.PI * i / 28, x = Math.cos(a), y = Math.sin(a); p.push([Math.sign(x) * Math.abs(x) ** 0.97 * BR, -30 + Math.sign(y) * Math.abs(y) ** 0.97 * (HO - 30)]); } return [[-BR + 8, 0], ...p, [BR - 8, 0]]; })();
const spalt = (k) => lerp(140, 1.2, k), AU = [80, -152, 54], FU = [96, 158, 40], kreis = (r) => Array.from({ length: 14 }, (_, i) => [r * Math.cos(TAU * i / 14), r * Math.sin(TAU * i / 14)]); // Augen und Füße sind auch hart
const gross = (n) => lerp(R0, RG, ((VOLL - n) / (VOLL - 1)) ** 0.85); // n = Bisse, die noch fehlen
export function neu() {
  const w = K.neueWelt({ farben: ['#4ad8ff', '#ffd84a', '#ff8a3a', '#7af07a', '#b58aff'], samen: Math.abs(Math.round(WURF[2] * 31 + WURF[3] * 7 + WURF[1])) + 3, g: 170, prallRing: 0.98, prallMaul: 0.94, fr: 0, radius: R0, voll: null, raus: [], zahl: VOLL, hell: 0, zorn: 1, mass: M, schwer: 1 });
  for (const [k, e] of [['oben', 1], ['unten', -1]]) { w[k] = koerper(kuppel.map(([x, y]) => [e * x * M, e * y * M])); w[k].weit = 300 * M; }
  w.buckel = [[-AU[0], AU[1], AU[2], 'oben'], [AU[0], AU[1], AU[2], 'oben'], [-FU[0], FU[1], FU[2], 'unten'], [FU[0], FU[1], FU[2], 'unten']].map(([x, y, r, k]) => ({ y0: y, k, ...koerper(kreis(r * M)), weit: r * M + 2, x: MX + x * M }));
  w.k = kiefer(0); w.oben.y = CY - spalt(w.k); w.unten.y = CY + spalt(w.k);
  const [x, y] = bahn(AB), q = w.neu(MX + x, MY + y, WURF[2], WURF[3] + 170 * AB, 0); q.dreh = 0; for (let i = 24; i > 0; i--) { const [a, b] = bahn(AB - i / 60); q.spur.push(MX + a, MY + b); } return w;
}
export function schritt(w, dt) {
  const t = w.t, t1 = t + dt, um = (x) => t <= x && x < t1, V = w.voll ?? 1e9, L = w.leer ?? 1e9, E = L + rest, g = w.ring; // V Zähler auf 0, L Kreis platzt, E Ende
  const klemmt = t1 > V - 0.2 && t1 < L ? RG * 0.93 : 0, s0 = w.sp ?? spalt(kiefer(t)), s1 = Math.max(klemmt, spalt(t1 >= V && t1 < L ? 1 : kiefer(t1))); w.sp = s1; w.k = kiefer(t1); w.oben.y = CY - s1; w.unten.y = CY + s1; w.oben.vy = -(s1 - s0) / dt; w.unten.vy = (s1 - s0) / dt;
  const kk = Math.round((t - 0.65) / TAKT), q0 = w.b[0], zu = s1 < s0 && t < V;
  // Gefangen: der Ball ist zwischen den Zähnen, wenn sie ihn beim Zubeißen von oben und unten berühren
  if (zu && q0 && !q0.fest && s1 < q0.r + 34 && Math.abs(q0.x - MX) < M * BR + 6 && Math.abs(q0.y - CY) < Math.max(26, s1 * 0.8)) { q0.fest = 1; q0.drin = 1; q0.vx = q0.vy = 0; if (w.zahl === 1) w.voll = schlagzeit(Math.ceil((t - 0.65) / TAKT)); }
  if (q0?.drin) { const u = Math.min(1, dt * 14); q0.x += (MX - q0.x) * u; q0.y += (CY - q0.y) * u; }
  if (kk >= 0 && um(schlagzeit(kk))) {
    const platzt = w.voll !== null && w.leer === undefined && t > w.voll + 0.5; if (!platzt && t < L) (w.bisse ||= []).push([+t.toFixed(2), q0?.drin ? 1 : 0, w.b.length]);
    if (platzt) { w.leer = +schlagzeit(kk).toFixed(4); w.laut('knall', 1); w.laut('akkord', 0.9, MX, 100); g.puls = 1; w.hell = 1; w.beben = 9; w.welle(MX, CY, '#c0f4ff', 700, 0.7, 9); w.spritz(MX, CY, 40, '#a0ecff', 1100, 300); w.b = [];
      for (let i = 0; i < 44; i++) { const a = TAU * (i + w.rnd()) / 44, v = 500 + 900 * w.rnd(), q = w.neu(MX + 40 * Math.cos(a), CY + 40 * Math.sin(a), v * Math.cos(a), v * Math.sin(a), i % 5); q.r = 8 + 7 * w.rnd(); q.frei = 1; } }
    else if (q0?.drin) { w.hell = 1; w.beben = 4.5; g.puls = 1; g.pulsfarbe = '#ffa0d0'; const n = w.zahl - 1; w.setz(n); w.welle(MX, CY, '#ffd8ec', 300, 0.45, 5);
      if (n === 0) { w.laut('druck', 1); w.laut('klick', 0.8); } else { w.laut('treffer', 1, MX, VOLL + 1 - n); w.laut('happs', 0.6); w.b = []; w.raus.push([t + 0.16, w.rnd() < 0.5 ? -1 : 1, w.rnd(), w.rnd()]); } }
    else if (t > L) { w.laut('gummi', 0.6); w.beben = 1.5; } else { w.laut('biss', 1); w.beben = 3; }
  }
  while (w.raus.length && w.raus[0][0] <= t1) { const [, e, a, b] = w.raus.shift(), rr = gross(w.zahl), q = w.neu(MX + e * (BR * M + rr * 0.8), CY + (a - 0.5) * 40, e * (230 + 330 * b), (a - 0.5) * 900); w.radius = rr; q.r = rr * 0.55; w.laut('spuck', 0.7, q.x); }
  if (t > L) { w.b = w.b.filter((q) => !q.frei || Math.hypot(q.x - MX, q.y - MY) < 1300); if (um(L + 0.6)) { w.setz(VOLL); w.radius = R0; } }
  w.rot = t < V ? 0 : t < L ? glatt((t - V) / 0.5) : 1 - glatt(zwischen(t, L + 0.3, L + 0.6)); w.zorn = lerp(w.zorn, t > V && t < E - 0.5 ? 0 : 1, Math.min(1, dt * 8)); w.hell *= Math.exp(-dt * 6);
  if (L < 1e8) { if (dauer !== E) dauer = +E.toFixed(3); if (um(E - AB)) { w.b = []; const q = w.neu(0, 0, 0, 0, 0); q.fest = 1; q.dreh = 0; w.laut('plopp', 1); } const q = w.b.find((p) => p.fest); if (q) { const [x, y] = bahn(t1 - E + AB); q.x = MX + x; q.y = MY + y; q.vx = WURF[2]; q.vy = WURF[3]; q.r = R0 * lerp(0.5, 1, glatt(zwischen(t1, E - AB, E - AB + 0.2))); } }
  for (const b of w.buckel) { b.y = w[b.k].y + b.y0 * M; b.vy = w[b.k].vy; }
  if (t > L) { for (const q of w.b) if (!q.fest) { q.alt += dt; q.x += q.vx * dt; q.y += q.vy * dt; } } else echt(w, dt, [w.oben, w.unten, ...w.buckel]);
}
// ---- Zeichnen ----
const zaehne = (() => { const b = [40, 52, 60, 66, 66, 60, 52, 40], l = []; let x = -b.reduce((a, c) => a + c, 0) / 2; b.forEach((q) => { l.push([x + q / 2, q, 54 + (q - 42) * 1.35]); x += q; }); return l; })();
const zahnform = (b, h, e) => { const p = new Path2D(), r = b * 0.42, y = -e * h; p.moveTo(-b / 2 + 3, -e * 3); p.lineTo(-b / 2 + 2, y + e * r); p.quadraticCurveTo(-b / 2 + 4, y, 0, y); p.quadraticCurveTo(b / 2 - 4, y, b / 2 - 2, y + e * r); p.lineTo(b / 2 - 3, -e * 3); p.quadraticCurveTo(0, e * 1, -b / 2 + 3, -e * 3); p.closePath(); return p; };
function zahn(c, b, h, e, gold, hell) { const p = zahnform(b, h, e), g = c.createLinearGradient(-b / 2, 0, b / 2, 0); (gold ? [[0, '#b87a14'], [0.35, '#ffd860'], [0.7, '#f0a828'], [1, '#a86a10']] : [[0, '#d8d4de'], [0.25, '#ffffff'], [0.75, '#fbf8f6'], [1, '#d4ccd6']]).forEach(([s, f]) => g.addColorStop(s, mix(f, '#ffffff', hell))); fuell(c, p, g); zieh(c, p, 'rgba(40,14,80,.5)', 3); if (gold) { c.save(); c.globalAlpha *= 0.8; zieh(c, new Path2D(`M${-b * 0.2},${-e * h * 0.35} L${b * 0.02},${-e * h * 0.72}`), '#fff6c8', 6); c.restore(); } }
const form = [1, -1].map((e) => { const p = new Path2D(); kuppel.forEach(([x, y], i) => (i ? p.lineTo(x * e, y * e) : p.moveTo(x * e, y * e))); p.closePath(); return p; });
function kieferMalen(c, w, e) { const p = form[e > 0 ? 0 : 1], g = c.createLinearGradient(0, -e * HO, 0, 0); g.addColorStop(0, e > 0 ? '#ff6ab8' : '#b01e74'); g.addColorStop(0.35, '#ff8ccc'); g.addColorStop(0.75, '#e83e98'); g.addColorStop(1, '#7a1252'); fuell(c, p, g); c.save(); c.clip(p); const s = c.createRadialGradient(-110, -e * HO * 0.62, 10, -110, -e * HO * 0.62, 260); s.addColorStop(0, 'rgba(255,230,244,.6)'); s.addColorStop(1, 'rgba(255,120,200,0)'); c.fillStyle = s; c.fillRect(-BR, -HO, 2 * BR, 2 * HO);
  for (const [x, b, h] of zaehne) fuell(c, ell(x, -e * (h * 0.72), b * 0.6, h * 0.46), 'rgba(255,130,160,.75)'); c.restore(); if (e > 0) { c.lineCap = 'round'; zieh(c, new Path2D(`M${-BR + 30},-72 Q${-BR + 58},${-HO + 62} ${-BR + 118},${-HO + 32}`), 'rgba(255,240,250,.65)', 9); } else { c.lineCap = 'round'; zieh(c, new Path2D(`M${-BR + 70},92 Q${-BR + 110},${HO - 46} ${-BR + 190},${HO - 32}`), 'rgba(255,200,232,.35)', 8); }
  zaehne.forEach(([x, b, h], i) => { c.save(); c.translate(x, 0); zahn(c, b, h, e, false, 0.9 * w.hell); c.restore(); }); }
function augen(c, w) { const t = w.t, n = w.b.length, V = w.voll ?? 1e9, L = w.leer ?? 1e9, E = L + rest, bang = t > V && t < L + 0.9, q = n < 8 ? w.b[0] : w.b[Math.floor(t * 0.9) * 37 % n], y = w.oben.y + AU[1] * M, x = AU[0] * M, r = AU[2] * M * (bang ? 1.12 : 1), b = t > L ? (t < E - AB ? [0, -40] : q ? [q.x - MX, q.y - y] : [0, 200]) : bang ? [300 * Math.sin(t * 9), -80] : q ? [q.x - MX, q.y - y] : [0, 200];
  for (const s of [-1, 1]) { c.save(); c.translate(MX + s * x, y); K.auge(c, 0, 0, r, [b[0] - s * x * 0.6, b[1]], { lidfarbe: '#ff78c0', lid: Math.max(bang ? 0 : K.blinzeln(t), 0.32 * w.zorn + 0.14 * w.k * w.zorn), wut: 0.62 * w.zorn, seite: s, pupille: bang ? 0.24 : 0.44 }); c.restore(); } }
function ringWeich(c, w) { const g = w.ring, r = R + g.dehn, f = mix('#ffffff', g.pulsfarbe, 0.8 * g.puls); const bogen = (b, al) => { c.strokeStyle = rgba(f, al); c.lineWidth = b; c.beginPath(); c.arc(MX, MY, r, 0, TAU); c.stroke(); }; c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 1; i <= 9; i++) bogen(6 + i * i * (0.9 + 0.5 * g.puls), 0.022 + 0.035 * g.puls); c.globalCompositeOperation = 'source-over'; bogen(5.5 + 2.5 * g.puls, 1); c.restore(); }
export function male(c, w) { const g = c.createRadialGradient(MX, MY, 60, MX, MY, 1100); g.addColorStop(0, '#140a14'); g.addColorStop(1, '#040407'); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920); c.save(); K.ruettel(c, w); K.zaehler(c, w, w.zahl === 1 ? 'BITE LEFT' : 'BITES LEFT'); ringWeich(c, w); K.kugeln(c, w); if (w.hell > 0.02) schein(c, MX, CY, 460 * M, '#ffb0dc', 0.5 * w.hell);
  for (const e of [-1, 1]) { const k = e > 0 ? w.oben : w.unten; c.save(); c.translate(MX + (w.t > (w.voll ?? 1e9) && w.t < (w.leer ?? 1e9) ? 4 * Math.sin(w.t * 95) : 0), k.y); c.scale(M, M); if (e < 0) for (const s of [-1, 1]) { const g = c.createRadialGradient(s * FU[0] - 14, FU[1] - 6, 4, s * FU[0], FU[1], FU[2]); g.addColorStop(0, '#ff9ad2'); g.addColorStop(1, '#a81c6c'); fuell(c, ell(s * FU[0], FU[1], FU[2]), g); } kieferMalen(c, w, e); c.restore(); } augen(c, w); K.davor(c, w); c.restore(); K.blitzen(c, w); }
