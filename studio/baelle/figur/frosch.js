// Frosch im Kreis: Er will nur EINE leuchtende Fliege. Dreimal knapp daneben, dann teilt jeder Zungenschlag die Kugeln. Schluss: Alles platzt – und die eine fällt ihm auf die Nase.
import * as K from './kern.js';
const { MX, MY, R, TAU, klemm, lerp, glatt, raus, zwischen, feder, rgba, mix, ell, fuell, zieh, kugel, schein } = K;
export const dauer = 22, max = 'MAX 1,000';
const DANEBEN = [0.22, 1.2, 2.15], TREFFER = [[3.15, 3], [4.25, 7], [5.2, 16], [6.05, 38], [6.85, 85], [7.6, 170], [8.3, 300], [8.95, 460], [9.55, 640], [10.1, 830], [10.6, 1000]], LETZTER = 12.95, KNALL = 13.3, P0 = [250, 760], V0 = [330, -420];
const MUND = [MX, MY + 6], ZU = 0.13, WEG = 0.16;                       // Zunge: Hinweg, Rückweg
export function neu() {
  const w = K.neueWelt({ farben: ['#ffe14a', '#8dff5a', '#4ae8ff', '#ff7ad8', '#ffa23a'], samen: 11, fr: 178, frx: MX, fry: MY + 20 });
  w.neu(...P0, ...V0, 0); w.zunge = null; w.gier = 0; return w;
}
const naechste = (w) => { let z = w.b[0], d0 = 1e9; for (const q of w.b) { const d = Math.hypot(q.x - MX, q.y - MY); if (d < d0) { d0 = d; z = q; } } return z; };
export function schritt(w, dt, unter) {
  const t = w.t, t1 = t + dt, um = (x) => t <= x && x < t1;
  w.radius = Math.min(30, Math.sqrt(0.75 * (R * R - w.fr * w.fr) / w.b.length)); w.tempo = lerp(700, 300, klemm(Math.log10(w.b.length) / 3));
  // Zungenschläge
  for (const [i, x] of DANEBEN.entries()) if (um(x)) { const q = w.b[0], s = i % 2 ? 1 : -1; w.zunge = { von: x, ziel: [q.x + q.vx * 0.05, q.y + q.vy * 0.05] }; const a = Math.atan2(q.y - MY, q.x - MX) + s * Math.PI / 2; w.nach = [x + 0.07, Math.cos(a) * 980, Math.sin(a) * 980]; w.laut('zunge', 0.9, q.x); }
  if (w.nach && t >= w.nach[0]) { const q = w.b[0]; q.vx = w.nach[1]; q.vy = w.nach[2]; w.nach = null; w.spritz(q.x, q.y, 10, '#ffffff', 300, 0); w.laut('knapp', 0.7, q.x); }
  for (const [x, n] of TREFFER) { if (um(x - ZU)) { w.zunge = { von: x - ZU, folgt: w.b.length < 30 ? w.b[Math.floor(w.rnd() * w.b.length)] : w.b.reduce((a, q) => (Math.abs(Math.hypot(q.x - MX, q.y - MY) - 330) + 200 * w.rnd() < a[1] ? [q, Math.abs(Math.hypot(q.x - MX, q.y - MY) - 330)] : a), [w.b[0], 1e9])[0] }; w.laut('zunge', 0.8, w.zunge.folgt.x); }
    if (um(x)) { const q = w.zunge.folgt, plus = n - w.b.length, f = w.farben[q.f]; w.zunge.ziel = [q.x, q.y]; w.zunge.folgt = null; for (let i = 0; i < plus; i++) { const a = w.rnd() * TAU, s = 60 * Math.sqrt(w.rnd()) * (plus > 60 ? 2.2 : 0.4), v = 500 + 500 * w.rnd(); const z = w.neu(q.x + Math.cos(a) * s, q.y + Math.sin(a) * s, Math.cos(a) * v, Math.sin(a) * v); z.r = w.radius * 0.4; } for (const z of w.b) { const dx = z.x - q.x, dy = z.y - q.y, d = Math.hypot(dx, dy) + 1; if (d < 260 && z !== q) { z.vx += dx / d * 520 * (1 - d / 260); z.vy += dy / d * 520 * (1 - d / 260); } } w.setz(n); w.beben = 8 + 10 * n / 1000; w.welle(q.x, q.y, f, 240 + 0.25 * n, 0.45); w.spritz(q.x, q.y, 22, f, 700); w.ring.puls = 1; w.ring.pulsfarbe = f; w.laut('teilen', 1, q.x, n); } }
  // Druck, letzter Schlag, Knall
  if (um(10.75)) w.laut('druck', 1); w.rot = t < 10.7 ? 0 : t < KNALL + 0.5 ? glatt(zwischen(t, 10.9, 12.8)) : 0;
  if (t > 10.7 && t < KNALL) { w.ring.dehn = 26 * w.rot + 5 * w.rot * Math.sin(t * 60); w.beben = Math.max(w.beben, 7 * w.rot); }
  if (um(LETZTER - ZU)) { w.zunge = { von: LETZTER - ZU, ziel: [MX, MY - 330] }; w.laut('zunge', 1); }
  if (um(LETZTER)) { w.setz(1001); w.zeit = 0.12; w.laut('stille', 1); w.welle(MX, MY - 330, '#ffffff', 200, 0.4); }
  if (um(KNALL)) { w.zeit = 1; w.zunge = null; w.laut('knall', 1); w.blitz = 0.75; w.beben = 46; w.ring.offen = true; w.ring.an = 0; w.stoss = false; w.fr = 0; w.g = 500; w.radius = 11; for (const q of w.b) { const dx = q.x - MX, dy = q.y - MY, d = Math.hypot(dx, dy) + 1, v = 1500 + 1500 * w.rnd(); q.vx = dx / d * v + 300 * (w.rnd() - 0.5); q.vy = dy / d * v; } for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; w.teile.push({ x: MX + Math.cos(a) * R, y: MY + Math.sin(a) * R, vx: Math.cos(a) * (700 + 500 * w.rnd()), vy: Math.sin(a) * (700 + 500 * w.rnd()) - 200, w: a, vw: 14 * (w.rnd() - 0.5), a: 0, l: 1.4 }); } for (let i = 0; i < 3; i++) w.welle(MX, MY, ['#ffffff', '#ffb040', '#ff5a80'][i], 900 + 300 * i, 0.6 + 0.2 * i, 40); w.spritz(MX, MY, 160, '#ffd070', 1800, 500); }
  if (w.ring.offen && w.b.length > 1) w.b = w.b.filter((q) => q.x > -80 && q.x < 1160 && q.y > -80 && q.y < 2000);
  // eine kommt zurück
  if (um(15.0)) { w.b = []; w.radius = 30; const q = w.neu(MX + 120, -60, 0, 0, 0); q.fest = q.r = 30; w.laut('feder', 0.8); }
  const e = w.b[0]; if (t >= 15.0 && t < 18.75 && e) { const u = zwischen(t, 15.0, 17.2), nase = MY - 78; e.x = MX + 150 * Math.sin(u * 9) * (1 - u); e.y = lerp(-60, nase, u * (1.35 - 0.35 * u)) ; if (u >= 1) e.y = nase - 70 * Math.abs(Math.sin((t - 17.2) * 9)) * Math.exp(-(t - 17.2) * 4); }
  if (um(17.2)) { w.setz(1); w.laut('nase', 1); w.spritz(MX, MY - 78, 12, '#ffe14a', 260, 0); }
  if (um(18.62)) { w.zunge = { von: 18.62, ziel: [MX, MY - 70], kurz: 1 }; w.laut('zunge', 0.6); }
  if (um(18.75)) { w.b = []; w.setz(0); w.laut('happs', 1); w.gier = 1; }
  if (um(20.45)) { w.laut('spuck', 1); const q = w.neu(MX, MY, 0, 0, 0); q.fest = 1; q.r = 30; w.setz(1); w.beben = 8; w.spritz(MX, MY, 20, '#ffe14a', 600); }
  if (t > 19.9) { const an = zwischen(t, 20.5, 21.3); if (an > 0 && w.ring.an < 1) { if (!w.rington) { w.rington = 1; w.laut('ring', 0.8); } w.ring.an = Math.max(0.001, glatt(an)); w.ring.dehn = 0; w.ring.puls = 0.5 * (1 - an); } }
  if (t >= 20.45 && w.b[0]) { const T = dauer - 20.45, u = klemm((t1 - 20.45) / T), h00 = 2 * u ** 3 - 3 * u * u + 1, h10 = u ** 3 - 2 * u * u + u, h01 = 1 - h00, h11 = u ** 3 - u * u; for (const [a, i] of [['x', 0], ['y', 1]]) w.b[0][a] = h00 * [MX, MY][i] + h10 * T * [-900, -1500][i] + h01 * P0[i] + h11 * T * V0[i]; }
}
export function male(c, w) {
  const t = w.t; K.grund(c, w, mix('#10241c', '#3a1010', w.rot)); c.save(); K.ruettel(c, w);
  K.zaehler(c, w, max, t < 13.7 ? 1 : t < 17.2 ? 1 - zwischen(t, 13.7, 14.2) : zwischen(t, 17.2, 17.4)); K.ringMalen(c, w);
  for (const f of w.teile) if (f.a < f.l) { c.save(); c.translate(f.x, f.y); c.rotate(f.w); zieh(c, K.pfad('M0,-50 Q14,0 0,50'), rgba('#ffd0a0', 1 - f.a / f.l), 9); c.restore(); }
  const vorn = t >= 15.0 && t < 20.4; if (!vorn) K.kugeln(c, w); frosch(c, w); if (vorn) K.kugeln(c, w); K.davor(c, w); c.restore(); K.blitzen(c, w);
}
function frosch(c, w) {
  const t = w.t, z = w.zunge; let zl = 0, zx = MX, zy = MY; if (z) { const hin = z.kurz ? 0.12 : ZU, u = t - z.von; zl = u < hin ? raus(u / hin) : 1 - glatt((u - hin) / WEG); const p = z.folgt ? [z.folgt.x, z.folgt.y] : z.ziel; zx = lerp(MUND[0], p[0], zl); zy = lerp(MUND[1], p[1], zl); if (u > hin + WEG) w.zunge = null; }
  const druck = w.rot, nachknall = t > KNALL && t < 15.6, satt = t > 18.75 && t < 19.9, rumpel = t >= 19.9 && t < 20.45 ? zwischen(t, 19.9, 20.4) : 0, spuck = t >= 20.45 ? 1 - zwischen(t, 20.45, 20.8) : 0;
  const kau = satt ? Math.max(0, Math.sin((t - 18.75) * 16)) * (1 - zwischen(t, 19.2, 19.5)) : 0, atem = 0.012 * Math.sin(t * TAU * 6 / dauer * 2), offen = Math.max(klemm(zl * 1.6), spuck, druck * 0.25);
  const sx = 1 + atem + 0.05 * druck * Math.sin(t * 50) - 0.1 * druck + 0.14 * rumpel + 0.05 * zl, sy = 1 - atem + 0.1 * druck - 0.06 * zl + 0.02 * kau - 0.05 * rumpel, b = MY + 170;
  const liegt = nachknall ? 1 - feder(zwischen(t, 14.6, 15.4)) : 0, hoch = t > KNALL && t < 14.6 ? -260 * Math.sin(Math.PI * zwischen(t, KNALL, 14.2)) : 0, dreh = t > KNALL && t < 14.2 ? TAU * raus(zwischen(t, KNALL, 14.2)) : 0;
  c.save(); c.translate(MX, b + hoch); c.translate(0, -150); c.rotate(dreh); c.translate(0, 150); c.scale(sx * (1 + 0.25 * liegt), sy * (1 - 0.4 * liegt)); c.translate(-MX, -b); c.lineJoin = c.lineCap = 'round';
  const G1 = '#b8ff6a', G2 = '#4ed04a', G3 = '#1c7a3a', LI = '#0c3a22'; schein(c, MX, MY + 20, 380, '#4aff8a', 0.16); fuell(c, ell(MX, b + 14, 210, 26), 'rgba(0,0,0,.5)');
  const form = (p, x, y, r) => { fuell(c, p, kugel(c, x, y, r, [[0, G1], [0.5, G2], [1, G3]])); zieh(c, p, LI, 7); };
  for (const e of [-1, 1]) { form(ell(MX + e * 138, MY + 112, 74, 60, e * 0.4), MX + e * 138, MY + 100, 90); for (let i = 0; i < 3; i++) form(ell(MX + e * (120 + i * 40), MY + 164 + (i === 1 ? 8 : 0), 24, 15), MX + e * (120 + i * 40), MY + 158, 26); }
  form(ell(MX, MY + 66, 150, 112), MX, MY + 30, 190); fuell(c, ell(MX, MY + 92, 100, 78), kugel(c, MX, MY + 80, 110, [[0, '#fffbd0'], [1, '#c8e87a']]));
  if (w.gier && t < 20.5) { schein(c, MX, MY + 92, 150, '#ffe14a', 0.5 + 0.25 * Math.sin(t * 14)); fuell(c, ell(MX + 14 * Math.sin(t * 9) * (satt ? 1 : 2), MY + 92 + 10 * Math.cos(t * 11), 30), rgba('#fff0a0', 0.75)); }
  for (const e of [-1, 1]) { form(ell(MX + e * 62, MY + 158, 22, 34, e * 0.3), MX + e * 62, MY + 140, 40); }
  const ba = 30 * druck + 70 * rumpel; form(ell(MX, MY - 14, 176 + ba, 116 + ba * 0.3), MX, MY - 60, 230);
  for (const e of [-1, 1]) form(ell(MX + e * 92, MY - 112, 70, 68), MX + e * 92, MY - 130, 88); fuell(c, ell(MX, MY - 34, 160, 84), G2); fuell(c, ell(MX, MY - 60, 120, 40), rgba(G1, 0.45));
  for (const e of [-1, 1]) { fuell(c, ell(MX + e * 134, MY + 14, 28, 18), rgba('#ff7aa0', 0.55 + 0.4 * druck)); fuell(c, ell(MX + e * 16, MY - 46, 6, 8), LI); }
  // Mund
  const my = MY + 6; if (offen > 0.04 || kau > 0.05) { const h = 14 + 66 * offen + 16 * kau, p = ell(MX, my + h * 0.42, 96 - 14 * offen - 40 * kau, h); fuell(c, p, '#5a0a24'); c.save(); c.clip(p); fuell(c, ell(MX, my + h * 1.1, 64, h * 0.62), '#e8486e'); c.restore(); zieh(c, p, LI, 7); } else { const s = nachknall ? -0.5 : t > 17.2 && t < 18.7 ? 0.2 : 1; zieh(c, K.pfad(`M${MX - 118},${my - 8 * s} Q${MX},${my + 54 * s} ${MX + 118},${my - 8 * s}`), LI, 9); }
  // Augen
  const ziel = z ? [zx, zy] : w.b.length && t < KNALL ? (() => { const q = w.b.length < 12 ? w.b[0] : naechste(w); return [q.x, q.y]; })() : t > 15.2 && t < 18.75 && w.b[0] ? [w.b[0].x, w.b[0].y] : satt ? [MX, MY + 300] : w.b[0] ? [w.b[0].x, w.b[0].y] : [MX, MY - 60];
  for (const e of [-1, 1]) K.auge(c, MX + e * 92, MY - 118, 54 + 7 * druck + 6 * zl, ziel, { lidfarbe: G2, seite: e, lid: satt ? 0.96 : Math.max(K.blinzeln(t), rumpel * 0.0), wut: t < 10.7 && !satt && !nachknall ? -0.3 : 0.35 * druck, pupille: druck > 0.2 || rumpel ? 0.26 : t > 17.2 && t < 18.7 ? 0.66 : 0.5, schwindel: nachknall && t < 15.1 ? t * 9 : 0 });
  c.restore();
  if (zl > 0.02) { const dx = zx - MUND[0], dy = zy - MUND[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, s = 30 * Math.sin(zl * 5) * (1 - zl); c.save(); c.lineCap = 'round'; const p = new Path2D(); p.moveTo(...MUND); p.quadraticCurveTo(MUND[0] + dx / 2 + nx * s, MUND[1] + dy / 2 + ny * s, zx, zy); zieh(c, p, '#8a1238', 38); zieh(c, p, '#ff5a86', 28); zieh(c, p, rgba('#ffc0d4', 0.7), 7); fuell(c, ell(zx, zy, 30), kugel(c, zx, zy, 30, [[0, '#ffc0d4'], [0.5, '#ff5a86'], [1, '#c02858']])); zieh(c, ell(zx, zy, 30), '#8a1238', 5); c.restore(); }
}
