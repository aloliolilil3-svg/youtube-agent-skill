// Zwölf Bälle hüpfen auf zwölf geraden Bahnen (376). Alle haben dieselbe Schwerkraft, nur verschiedene Sprunghöhen: In 45 s springt der höchste genau 14-mal, der niedrigste 25-mal (Höhe wie in echt: 1/Anzahl²).
// Darum laufen sie auseinander, bilden von selbst Wellen und Reihen und landen erst ganz am Ende wieder gemeinsam (= Anfang). Nichts wird nachgeholfen, jeder Ton ist eine Landung.
import * as K from './kern.js';
const { MX, TAU, klemm, lerp, glatt, zwischen, rgba, mix, zieh, ell, schein } = K;
export const eigen = true, dauer = 45; const N = 12, N0 = 14, Y0 = 1440, HMAX = 1000, RB = 27, VOR = 1.4; // der Film beginnt 1,4 s nach dem gemeinsamen Start: Bild 1 ist schon in der Luft, die gemeinsame Landung kommt kurz vor Schluss
const FA = ['#ff4a6a', '#ff6e3a', '#ffa02e', '#ffd83a', '#b8f04a', '#4ae87a', '#2ee6c0', '#38c8ff', '#4a8cff', '#7a6cff', '#b45cff', '#ff5cd0'];
const nk = (i) => N0 + i, hoch = (i) => HMAX * (N0 / nk(i)) ** 2, px = (i) => MX + (i - (N - 1) / 2) * 80;
const ph = (i, t) => { const p = nk(i) * (((t % dauer) + dauer) % dauer) / dauer; return p - Math.floor(p); };
const ho = (i, t) => { const u = ph(i, t); return 4 * hoch(i) * u * (1 - u); }; // Wurfbahn: Parabel über der Zeit
const seit = (i, t) => ph(i, t) * dauer / nk(i); // Zeit seit der letzten Landung
const TREFF = [[1 / 4, 0.75, 3], [1 / 3, 0.8, 5], [1 / 2, 1.05, 8], [2 / 3, 0.8, 6], [3 / 4, 0.75, 9]].map(([u, v, k]) => [u * dauer, v, k]);
export function neu() { return K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }); }
export function schritt(w, dt) { const t = w.t + VOR, um = (x) => t <= x && x < t + dt;
  for (let i = 0; i < N; i++) { const a = Math.floor(nk(i) * t / dauer), b = Math.floor(nk(i) * (t + dt) / dauer); if (b > a && b < nk(i)) { w.laut('harfe', 0.85, px(i), i + 1); w.welle(px(i), Y0, FA[i], 74, 0.55, 5); } }
  TREFF.forEach(([x, v, k]) => { if (um(x)) { w.laut('akkord', v, MX, k); w.puls2 = 0.7; } });
  if (um(dauer)) { w.laut('akkord', 1.15, MX, 100); w.puls2 = 1; for (let i = 0; i < N; i++) w.welle(px(i), Y0, FA[i], 130, 0.9, 7); }
  if (um(dauer + 0.05)) w.laut('ring', 0.45);
  w.puls2 = (w.puls2 || 0) * Math.exp(-dt * 2);
}
export function male(c, w) {
  const t = w.t + VOR, P = FA.map((_, i) => [px(i), Y0 - RB - ho(i, t)]), pu = w.puls2 || 0; K.grund(c, w, '#10143a');
  const s = t < 6 ? 'SAME GRAVITY. DIFFERENT HEIGHTS.' : t > 7.5 && t < 12 ? 'WHEN WILL THEY LAND TOGETHER?' : t > dauer / 2 - 0.1 && t < dauer / 2 + 2.6 ? 'HALF OF THEM!' : t > dauer - 0.05 ? 'TOGETHER!' : t > dauer - 5 ? 'WAIT FOR IT...' : '';
  const [a, b] = t < 6 ? [0, 6] : t < 12 ? [7.5, 12] : t < 30 ? [dauer / 2 - 0.1, dauer / 2 + 2.6] : t > dauer - 0.05 ? [dauer - 0.4, dauer + 1.4] : [dauer - 5, dauer + 1], al = klemm((t - a) / 0.35) * klemm((b - t) / 0.35);
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 40px Zahl'; c.letterSpacing = '4px'; c.fillStyle = `rgba(216,222,255,${0.95 * al})`; if (s) c.fillText(s, MX + 2, 300); c.restore();
  c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
  // gerade Bahnen, genau so lang wie der Sprung hoch ist
  for (let i = 0; i < N; i++) { const h = Math.exp(-seit(i, t) * 3.5), o = Y0 - RB - hoch(i); zieh(c, new Path2D(`M${px(i)},${Y0} L${px(i)},${o}`), rgba(FA[i], 0.2 + 0.4 * h), 2.4 + 2 * h); zieh(c, new Path2D(`M${px(i) - 15},${o} L${px(i) + 15},${o}`), rgba(FA[i], 0.5), 3); }
  // Boden
  zieh(c, new Path2D(`M70,${Y0} L1010,${Y0}`), `rgba(200,214,255,${0.14 + 0.3 * pu})`, 26); zieh(c, new Path2D(`M70,${Y0} L1010,${Y0}`), '#dfe8ff', 5);
  for (let i = 0; i < N; i++) { const h = Math.exp(-seit(i, t) * 4.5); zieh(c, new Path2D(`M${px(i) - 34},${Y0} L${px(i) + 34},${Y0}`), rgba(FA[i], 0.95 * h), 9 + 8 * h); schein(c, px(i), Y0, 95, FA[i], 0.55 * h); }
  // feine Lichtschnur von Ball zu Ball
  { const p = new Path2D(); P.forEach(([x, y], i) => p[i ? 'lineTo' : 'moveTo'](x, y)); c.lineJoin = 'round'; zieh(c, p, `rgba(255,255,255,${0.09 + 0.22 * pu})`, 12); zieh(c, p, `rgba(255,255,255,${0.3 + 0.45 * pu})`, 3); }
  // Schweif nur auf der eigenen Bahn
  for (let i = 0; i < N; i++) for (let n = 0; n < 14; n++) { const y1 = Y0 - RB - ho(i, t - n * 0.02), y2 = Y0 - RB - ho(i, t - (n + 1) * 0.02); if (Math.abs(y1 - y2) > 0.1) zieh(c, new Path2D(`M${px(i)},${y1} L${px(i)},${y2}`), rgba(FA[i], 0.4 * (1 - n / 14) ** 1.6), lerp(44, 8, n / 14)); }
  c.restore();
  // Spiegelbild im Boden
  c.save(); c.beginPath(); c.rect(0, Y0 + 6, 1080, 480); c.clip(); P.forEach(([x, y], i) => { const d = Y0 - y, yy = Y0 + d * 0.42, q = klemm(1 - d * 0.42 / 330); if (q > 0) { c.globalAlpha = 0.34 * q; K.maleKugel(c, x, yy, RB, FA[i]); } }); c.restore();
  P.forEach(([x, y], i) => { const h = Math.exp(-seit(i, t) * 7), g = klemm(1 - (Y0 - RB - y) / 26) * 0.2; schein(c, x, y, RB * 3, FA[i], 0.42 + 0.5 * h); c.save(); c.translate(x, y + RB * g); c.scale(1 + g, 1 - g); K.maleKugel(c, 0, 0, RB, mix(FA[i], '#ffffff', 0.08 + 0.45 * h)); c.restore(); });
  K.davor(c, w);
}
