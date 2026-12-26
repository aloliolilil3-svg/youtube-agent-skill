// Zacken (382): gleicher Takt und gleiche einfache Art wie gebiss.js (1. Beispiel des Besitzers). Jeder Biss in den Ball zieht genau eine gerade Linie von Punkt zu Punkt (immer drei weiter);
// nach acht Bissen ist der Stern mit acht Zacken fertig. Er dreht sich einmal, das Maul spuckt 40 Bälle aus, schnappt sich welche und saugt dann alles ein (Schleife).
import * as K from './kern.js';
import { TAKT, schlagzeit, kiefer, koerper, echt } from './biss.js';
const { MX, MY, R, TAU, klemm, lerp, glatt, raus, zwischen, rgba, mix, ell, fuell, zieh, schein } = K;
const LF = ['#fff04a', '#ffcf3a', '#ffa83a', '#ff7f4a', '#ff5c6e', '#ff4a9a', '#e85ad0', '#b46aff'], MF = '#2fc0a8', GRAU = MF;
const AG = [[-78, -205, 54], [78, -205, 54]];
export const VOLL = 8, CY = MY, M = 0.66, BR = 236, HO = 196, R0 = 25, AB = 0.42, rest = 9 * TAKT + 0.45, FA = LF, G = 240, tempo = [290, 500], spaet = 46, lang = 58, mindest = 40;
const SPUCK = 1.0, SAUG = 8.2, SCHLUCK = 9 * TAKT, ZAHL = 40, RK = 20; export const eigen = true; export let WURF = [1, 13, 312, -67], dauer = 40.7; export const setze = (s) => { WURF = s; };
const bahn = (u) => [WURF[0] * (BR * M + 12) + WURF[2] * u, WURF[1] + WURF[3] * u + (G / 2) * u * u];
const kuppel = (() => { const p = []; for (let i = 0; i <= 28; i++) { const a = Math.PI + Math.PI * i / 28, x = Math.cos(a), y = Math.sin(a); p.push([Math.sign(x) * Math.abs(x) ** 0.97 * BR, -30 + Math.sign(y) * Math.abs(y) ** 0.97 * (HO - 30)]); } return [[-BR + 8, 0], ...p, [BR - 8, 0]]; })();
const spalt = (k, m) => m * lerp(280, 2.4, k), FU = [96, 158, 40], kreis = (r) => Array.from({ length: 14 }, (_, i) => [r * Math.cos(TAU * i / 14), r * Math.sin(TAU * i / 14)]);
const maul = (x, y, m, f, geb) => { const o = koerper(kuppel.map(([a, b]) => [a * m, b * m])), u = koerper(kuppel.map(([a, b]) => [-a * m, -b * m])); o.weit = u.weit = 300 * m; o.x = u.x = MX + x; return { x: MX + x, y: CY + y, m, f, geb, o, u }; };
// Stern: Punkt k liegt bei -90° + k·45°, die Linie n geht von Punkt 3n nach Punkt 3n + 3
const RS = R - 5, punkt = (k) => { const a = -Math.PI / 2 + k * TAU / 8; return [RS * Math.cos(a), RS * Math.sin(a)]; }, drehung = (d) => { const u = klemm((d - 1.3) / 6.2); return TAU * u * u * (3 - 2 * u); };
export function neu() {
  const w = K.neueWelt({ farben: FA, samen: Math.abs(Math.round(WURF[2] * 31 + WURF[3] * 7 + WURF[1])) + 3, g: G, neuring: 1, prallRing: 0.98, prallMaul: 0.94, fr: 0, radius: R0, voll: null, raus: [], tick: [], zahl: 0, e: 0, hell: 0, zorn: 1, mass: M, schwer: 1, wi: 0, gx: 0, lauf: 0 });
  w.m = [maul(0, 0, M, GRAU, -9)]; w.buckel = [...AG.map((a) => [...a, 'o']), [-FU[0], FU[1], FU[2], 'u'], [FU[0], FU[1], FU[2], 'u']].map(buckel);
  w.k = kiefer(0); stell(w, w.k, w.k, 1);
  const [x, y] = bahn(AB), q = w.neu(MX + x, MY + y, WURF[2], WURF[3] + G * AB, 0); q.dreh = 0; for (let i = 24; i > 0; i--) { const [a, b] = bahn(AB - i / 60); q.spur.push(MX + a, MY + b); } return w;
}
const buckel = ([x, y, r, k]) => ({ y0: y, k, ...koerper(kreis(r * M)), weit: r * M + 2, x: MX + x * M });
function stell(w, k0, k1, dt) { for (const p of w.m) { const s0 = spalt(k0, p.m), s1 = spalt(k1, p.m); p.s = s1; p.o.y = p.y - s1; p.u.y = p.y + s1; p.o.vy = -(s1 - s0) / dt; p.u.vy = (s1 - s0) / dt; } for (const b of w.buckel) { b.y = w.m[0][b.k].y + b.y0 * M; b.vy = w.m[0][b.k].vy; } }
export function schritt(w, dt) {
  const t = w.t, t1 = t + dt, um = (x) => t <= x && x < t1, L = w.leer ?? 1e9, E = L + rest, g = w.ring, d = t - L, d1 = t1 - L, p = w.m[0], kante = (BR - 8) * M; // L: 4XL steckt fest, E Ende
  const q0 = d < 0 ? w.b[0] : null, k0 = w.k, k1 = d1 < 0.02 ? kiefer(t1) : d1 < SPUCK + 0.2 ? lerp(1, -0.12, glatt((d1 - 0.08) / 0.2)) : d1 < 1.7 ? lerp(-0.12, 0, (d1 - SPUCK - 0.2) / 0.5) : d1 > SAUG && d1 < SCHLUCK - 0.37 ? 0 : kiefer(t1); w.k = k1; stell(w, k0, k1, dt);
  w.sd = drehung(d1); w.gx = 0; w.g = d > 0.9 && d < SAUG ? 40 : G; if (w.lin === undefined) w.lin = 0; w.lin = d > SCHLUCK ? 0 : Math.min(w.zahl / 2, w.lin + dt / 0.36); w.weg = d > SCHLUCK - 0.6 ? klemm((d1 - SCHLUCK + 0.6) / 0.6) : 0;
  // Gefangen: der Ball ist zwischen den Zähnen, wenn sie ihn beim Zubeißen von oben und unten berühren
  if (k1 > k0 && (d < 0 || d > 1.7) && !(d > SAUG)) for (const q of w.b) { if (q.fest) continue; if (p.s < q.r + 30 && Math.abs(q.x - p.x) < BR * M + 5 && Math.abs(q.y - p.y) < Math.max(22, p.s * 0.8)) { q.fest = 1; q.drin = p; q.vx = q.vy = 0; } }
  for (const q of w.b) if (q.drin) { const u = Math.min(1, dt * 14); q.x += (p.x - q.x) * u; q.y += (p.y - q.y) * u; }
  const kk = Math.round((t - 0.65) / TAKT);
  if (kk >= 0 && um(schlagzeit(kk))) {
    if (t < L) (w.bisse ||= []).push([+t.toFixed(2), q0?.drin ? 1 : 0, w.zahl]);
    if (q0?.drin && t < L) { const n = w.zahl / 2 + 1, f = LF[n - 1]; w.hell = 1; p.hell = 0.7; g.puls = 1; g.pulsfarbe = f;
      w.b = []; w.setz(n * 2); w.welle(p.x, p.y, '#fff6d8', 90 + 500 * M, 0.45, 5); w.laut('biss', 0.9); w.laut('happs', 0.6); w.laut('taste', 1.1, MX, n - 1); w.laut('taste', 0.7, MX, n - 8); w.beben = 4.5; w.laut('klick', 0.8);
      if (n === VOLL) { w.voll = w.leer = +schlagzeit(kk).toFixed(4); w.beben = 8; w.laut('akkord', 1, MX, 4); }
      else w.raus.push([t + 0.2, w.rnd() < 0.5 ? -1 : 1, w.rnd(), w.rnd()]); }
    else if (t < L) { w.laut('biss', 1); w.beben = 3; }
    else if (d > 1.7 && d < SAUG) { const v = w.b.length; w.b = w.b.filter((q) => !q.drin); const n = v - w.b.length; w.laut('biss', 0.9); w.beben = 4; if (n) { w.laut('happs', 0.7); p.hell = 0.7; w.zpop = 1; for (let i = 0; i < Math.min(n, 5); i++) w.tick.push([t + 0.05 + 0.06 * i, i]); } }
  }
  while (w.raus.length && w.raus[0][0] <= t1) { const [, f, a, b] = w.raus.shift(), q = w.neu(p.x + f * (BR * M + R0 * 0.8), p.y + (a - 0.5) * 30, f * (280 + 360 * b), (a - 0.5) * 1050, (w.zahl / 2) % 8); w.radius = R0; q.r = R0 * 0.55; w.laut('spuck', 0.7, q.x); }
  if (d1 > 0) { if (um(L + 0.25)) w.radius = RK; for (let i = 0; i < ZAHL; i++) if (um(L + 0.3 + (SPUCK - 0.3) * i / ZAHL)) { const f = i % 2 ? 1 : -1, q = w.neu(MX + f * (BR * M + RK), CY + (w.rnd() - 0.5) * 60, f * (250 + 420 * w.rnd()), (w.rnd() - 0.5) * 900, i % 8); q.r = 8; if (i % 3 === 0) w.laut('spuck', 0.45, q.x); if (i % 5 === 0) w.laut('taste', 0.6, q.x, i / 5); }
    if (um(L + 1.3)) w.laut('sog', 0.7, MX, 1800); if (d > 1.3 && d < 7.5) { const a = Math.floor(w.sd / (TAU / 8)), c = Math.floor(drehung(d) / (TAU / 8)); if (a > c) { w.laut('taste', 0.7, MX, a % 8); g.puls = 0.5; g.pulsfarbe = LF[a % 8]; } }
    if (um(L + SAUG)) { w.laut('sog', 1.2, MX, 1300); w.b.forEach((q, i) => { q.fest = 1; q.spur = []; const x = q.x - MX, y = q.y - CY; q.po = [Math.hypot(x, y), Math.atan2(y, x), 0.4 * i / Math.max(1, w.b.length)]; }); }
    if (d > SAUG && d < SCHLUCK) w.b = w.b.filter((q) => { if (!q.po) return true; const [r, a, v] = q.po, u = klemm((d1 - SAUG - v) / 0.85), z = Math.abs(a) < Math.PI / 2 ? 0 : Math.sign(a || 1) * Math.PI, b = lerp(a, z, glatt(u * 1.6)), s = r * (1 - u * u); q.x = MX + s * Math.cos(b); q.y = CY + s * Math.sin(b); q.r = RK * lerp(1, 0.75, u); if (u >= 1) { if (w.rnd() < 0.45) w.laut('blase', 0.7, MX, w.b.length); w.zpop = Math.max(w.zpop, 0.35); p.hell = 0.3; } return u < 1; });
    if (um(L + SCHLUCK)) { w.b = []; w.setz(0); w.laut('biss', 1); w.laut('happs', 1); w.beben = 7; w.radius = R0; g.puls = 1; g.pulsfarbe = LF[0]; } }
  w.e += (w.zahl / 16 - w.e) * Math.min(1, dt * 7);
  w.rot = 0; w.hell *= Math.exp(-dt * 6); p.hell = (p.hell || 0) * Math.exp(-dt * 6);
  if (L < 1e8) { if (dauer !== E) dauer = +E.toFixed(3); if (um(E - AB)) { w.b = []; const q = w.neu(0, 0, 0, 0, 0); q.fest = 1; q.dreh = 0; w.laut('spuck', 1); } const q = d > SCHLUCK && w.b.find((p) => p.fest); if (q && t > E - AB - 0.1) { const [x, y] = bahn(t1 - E + AB); q.x = MX + x; q.y = MY + y; q.vx = WURF[2]; q.vy = WURF[3]; q.r = R0 * lerp(0.5, 1, glatt(zwischen(t1, E - AB, E - AB + 0.2))); } }
  if (d < SAUG) { echt(w, dt, [...w.buckel, p.o, p.u]); for (const q of w.b) { const s = Math.hypot(q.vx, q.vy), m = 1100; if (s > m) { q.vx *= m / s; q.vy *= m / s; } } }
  while (w.tick.length && w.tick[0][0] <= t1) { const [, i] = w.tick.shift(); w.laut('taste', 0.6, MX, 4 + i); }
}
// ---- Zeichnen ----
const zaehne = Array.from({ length: 8 }, (_, i) => [(i - 3.5) * 54, 54, i === 0 || i === 7 ? 88 : 104]);
const zahnform = (b, h, e) => { const p = new Path2D(), r = b * 0.42, y = -e * h; const q = 9; p.moveTo(-b / 2 + 2, y); p.lineTo(-b / 2 + 2, -e * (2 + q)); p.quadraticCurveTo(-b / 2 + 2, -e * 2, -b / 2 + 2 + q, -e * 2); p.lineTo(b / 2 - 2 - q, -e * 2); p.quadraticCurveTo(b / 2 - 2, -e * 2, b / 2 - 2, -e * (2 + q)); p.lineTo(b / 2 - 2, y); p.closePath(); return p; };
function zahn(c, b, h, e) { const p = zahnform(b, h, e), g = c.createLinearGradient(0, -e * h, 0, 0); g.addColorStop(0, '#d8cfd2'); g.addColorStop(0.5, '#ffffff'); g.addColorStop(1, '#ffffff'); fuell(c, p, g); zieh(c, p, 'rgba(40,20,50,.5)', 3); }
const form = [1, -1].map((e) => { const p = new Path2D(); kuppel.forEach(([x, y], i) => (i ? p.lineTo(x * e, y * e) : p.moveTo(x * e, y * e))); p.closePath(); return p; });
function kieferMalen(c, w, e, f, hell) { const p = form[e > 0 ? 0 : 1], g = c.createLinearGradient(0, -e * HO, 0, 0); g.addColorStop(0, e > 0 ? f : mix(f, '#000000', 0.55)); g.addColorStop(0.35, mix(f, '#ffffff', 0.28)); g.addColorStop(0.75, mix(f, '#000000', 0.1)); g.addColorStop(1, mix(f, '#000000', 0.62)); fuell(c, p, g); c.save(); c.clip(p); const s = c.createRadialGradient(-110, -e * HO * 0.62, 10, -110, -e * HO * 0.62, 260); s.addColorStop(0, 'rgba(255,255,255,.6)'); s.addColorStop(1, rgba(f, 0)); c.fillStyle = s; c.fillRect(-BR, -HO, 2 * BR, 2 * HO);
  for (const [x, b, h] of zaehne) fuell(c, ell(x, -e * h, b * 0.62, 20), 'rgba(30,16,60,.8)'); c.restore(); if (e > 0) { c.lineCap = 'round'; zieh(c, new Path2D(`M${-BR + 30},-72 Q${-BR + 58},${-HO + 62} ${-BR + 118},${-HO + 32}`), 'rgba(255,254,236,.7)', 9); } else { c.lineCap = 'round'; zieh(c, new Path2D(`M${-BR + 70},92 Q${-BR + 110},${HO - 46} ${-BR + 190},${HO - 32}`), 'rgba(255,244,190,.4)', 8); }
  zaehne.forEach(([x, b, h]) => { c.save(); c.translate(x, 0); zahn(c, b, h, e); c.restore(); }); }
// zwei Augen: schauen dem Ball nach; nach dem Biss zur neuen Linie, am Schluss staunen sie den Stern an
function augen(c, w, p) { const t = w.t, d = t - (w.leer ?? 1e9), E = (w.leer ?? 1e9) + rest, q = w.b[0], sp = d > 0 && d < 7.6, [zx, zy] = punkt(3 * Math.min(w.zahl / 2, w.lin ?? 0));
  AG.forEach(([x, y, r], n) => { const b = d < 0 || t > E - AB ? (q && !q.drin ? [(q.x - p.x) / p.m - x, (q.y - p.y) / p.m + p.s / p.m - y] : [zx, zy]) : sp ? [240 * Math.cos(w.sd * 2 - 1.6), 240 * Math.sin(w.sd * 2 - 1.6)] : [0, 200];
    const lid = Math.max(d < 0 ? K.blinzeln(t) : 0, d > SCHLUCK && d < SCHLUCK + 0.2 ? 0.96 : 0, 0.2 * (d < 0 ? w.k : 0)), gr = 1 + (sp ? 0.12 : 0); fuell(c, ell(x, y, r * gr * 1.16), mix(p.f, '#000000', 0.38)); fuell(c, ell(x, y - r * 0.05, r * gr * 1.09), mix(p.f, '#ffffff', 0.12)); K.auge(c, x, y, r * gr, [x + b[0], y + b[1]], { lid, lidfarbe: mix(p.f, '#000000', 0.1), seite: n ? 1 : -1, pupille: sp ? 0.62 : 0.5 }); }); }
function maulMalen(c, w, p) { const d = w.t - (w.leer ?? 1e9);
  c.save(); c.translate(p.x, p.y); const gr = 1 + 0.12 * klemm((d - SAUG) / 0.3) * klemm((SCHLUCK + 0.15 - d) / 0.15); c.scale(p.m * gr, p.m * gr); if (p.hell > 0.02) schein(c, 0, 0, 460, '#fff4d0', 0.6 * p.hell);
  for (const e of [-1, 1]) { c.save(); c.translate(0, -e * p.s / p.m); if (e < 0) for (const s of [-1, 1]) { const g = c.createRadialGradient(s * FU[0] - 14, FU[1] - 6, 4, s * FU[0], FU[1], FU[2]); g.addColorStop(0, mix(p.f, '#ffffff', 0.45)); g.addColorStop(1, mix(p.f, '#000000', 0.5)); fuell(c, ell(s * FU[0], FU[1], FU[2]), g); } kieferMalen(c, w, e, p.f, p.hell || 0); if (e > 0) augen(c, w, p); c.restore(); } c.restore(); }
// der Stern: acht Punkte am Kreis, eine gerade Linie pro Biss
function stern(c, w) { const d = w.t - (w.leer ?? 1e9), m = w.lin ?? 0, voll = d > 0 ? Math.exp(-d * 1.6) : 0, weg = w.weg || 0; c.save(); c.translate(MX, MY); c.rotate(w.sd || 0); c.lineCap = 'round';
  const li = (x1, y1, x2, y2, b, f) => { c.strokeStyle = f; c.lineWidth = b; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
  for (let i = 0; i < 8; i++) { const [x1, y1] = punkt(3 * i), [x2, y2] = punkt(3 * i + 3), u = glatt(klemm(m - i)); li(x1, y1, x2, y2, 2, 'rgba(255,255,255,.07)'); if (u <= 0 || weg >= 1) continue; const f = LF[i], a = [lerp(x1, x2, weg), lerp(y1, y2, weg)], z = [lerp(x1, x2, u), lerp(y1, y2, u)], neu = 1 - klemm((m - i - 1) / 1.5) * (m - i > 1 ? 1 : 0);
    c.globalCompositeOperation = 'lighter'; for (const [b, al] of [[34, 0.07], [22, 0.12], [14, 0.2]]) li(...a, ...z, b * (1 + voll), rgba(f, al * (1 + 1.2 * voll))); c.globalCompositeOperation = 'source-over'; li(...a, ...z, 6 + 4 * voll, mix(f, '#ffffff', 0.35 + 0.5 * voll)); if (u < 1) { schein(c, z[0], z[1], 70, f, 0.9); fuell(c, ell(z[0], z[1], 11), '#ffffff'); } }
  for (let k = 0; k < 8; k++) { const [x, y] = punkt(k); let f = '#8fa0c8', an = 0; for (let i = 0; i < 8; i++) if ((3 * i) % 8 === k && m > i || (3 * i + 3) % 8 === k && m >= i + 1) { f = LF[i]; an = 1 - weg; } schein(c, x, y, 26 + 34 * an, f, 0.35 + 0.45 * an); fuell(c, ell(x, y, 9 + 6 * an), mix(f, '#ffffff', 0.3 + 0.4 * an)); }
  c.restore(); }
const lf = (w) => LF[Math.max(0, Math.min(7, w.zahl / 2 - 1))];
function zahl(c, w) { const d = w.t - (w.leer ?? 1e9), n = w.zahl / 2, viel = d > 1.3 && d < SCHLUCK, s = 1 + 0.2 * w.zpop, f = lf(w); c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.translate(MX, 200); c.scale(s, s); c.font = '900 170px Zahl'; c.shadowColor = rgba(f, 0.6); c.shadowBlur = 34; c.fillStyle = mix(f, '#ffffff', 0.45); c.fillText(viel ? String(w.b.length) : String(n), 0, 0); c.restore(); }
function wort(c, w) { const d = w.t - (w.leer ?? 1e9), n = w.zahl / 2, s = d > SCHLUCK ? 'AGAIN!' : d > SAUG ? 'COME HERE!' : d > 1.3 ? 'SNACK TIME' : d > 0 ? 'A STAR!' : n === 7 ? 'ONE MORE BITE...' : 'EVERY BITE DRAWS A LINE', f = lf(w), z = 1 + 0.1 * w.zpop; c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.translate(MX, 340); c.scale(z, z); c.font = '900 50px Zahl'; c.letterSpacing = '3px'; c.shadowColor = rgba(f, 0.6); c.shadowBlur = 26; c.fillStyle = mix(f, '#ffffff', 0.3); c.fillText(s, 0, 0); c.restore(); }
function ringWeich(c, w) { const g = w.ring, r = R, f = mix(mix('#ffffff', lf(w), 0.45), g.pulsfarbe, 0.8 * g.puls); const bogen = (b, al) => { c.strokeStyle = rgba(f, al); c.lineWidth = b; c.beginPath(); c.arc(MX, MY, r, 0, TAU); c.stroke(); }; c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 1; i <= 9; i++) bogen(6 + i * i * (0.9 + 0.5 * g.puls), 0.022 + 0.035 * g.puls); c.globalCompositeOperation = 'source-over'; bogen(5.5 + 2.5 * g.puls, 0.55 + 0.45 * Math.max(g.puls, w.e)); c.restore(); }
export function male(c, w) { const g = c.createRadialGradient(MX, MY, 60, MX, MY, 1100), p = w.m[0]; g.addColorStop(0, mix('#101a36', p.f, 0.12)); g.addColorStop(1, '#05070f'); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920); c.save(); K.ruettel(c, w); zahl(c, w); ringWeich(c, w); stern(c, w); K.kugeln(c, w); maulMalen(c, w, p); K.davor(c, w);
  wort(c, w); c.restore(); K.blitzen(c, w); }
