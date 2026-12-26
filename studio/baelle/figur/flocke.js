// Sechs Lichter zeichnen zusammen eine Schneeflocke: nur gerade Linien, jeder Schritt gleich lang (0,75 s), alle Winkel 60/120 Grad, alle 3,00 s ein Akkord. Nach 36 s trifft jedes Licht genau den Startpunkt des Nachbarn.
import * as K from './kern.js';
const { MX, MY, TAU, klemm, lerp, glatt, zwischen, rgba, mix, zieh, ell, schein } = K;
export const eigen = true, dauer = 42; const SCHRITT = 0.75, U = 38.6;
// halber Arm im Sechseck-Gitter (a, b), von der Spitze bis zur Kerbe; gespiegelt ergibt er den ganzen Arm
const HALB = [[11,0],[10,1],[9,1],[9,2],[8,3],[8,2],[8,1],[7,1],[7,2],[7,3],[7,4],[6,5],[6,4],[6,3],[6,2],[6,1],[5,1],[5,2],[5,3],[4,3],[4,2],[4,1],[3,1],[3,2],[2,2]];
const pol = ([a, b], s) => { const x = a + b / 2, y = b * Math.sqrt(3) / 2 * s; return [Math.hypot(x, y) * U, Math.atan2(y, x)]; };
const WEG = [...HALB.slice(1).reverse().map((q) => pol(q, -1)), ...HALB.map((q) => pol(q, 1))], N = WEG.length - 1, FERTIG = N * SCHRITT;
const BUNT = ['#5ae8ff', '#7ab0ff', '#b08aff', '#ff9ae8', '#b08aff', '#7ab0ff'];
const dreh = (t) => TAU / 6 * glatt(zwischen(t, FERTIG + 0.3, FERTIG + 4.6));
const pkt = (i, arm, w = 0) => { const [r, a] = WEG[Math.min(N, i)], g = a - Math.PI / 2 + arm * TAU / 6 + w; return [MX + r * Math.cos(g), MY + r * Math.sin(g)]; };
const wo = (t, arm, w) => { const x = klemm(t / SCHRITT, 0, N), i = Math.min(N - 1, Math.floor(x)), a = pkt(i, arm, w), b = pkt(i + 1, arm, w); return [lerp(a[0], b[0], x - i), lerp(a[1], b[1], x - i)]; };
export function neu() { return K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }); }
export function schritt(w, dt) { const t = w.t, um = (x) => t <= x && x < t + dt;
  for (let i = 1; i <= N; i++) if (um(i * SCHRITT)) { const r = WEG[i][0] / U, ziel = i === N; if (!ziel) w.laut('harfe', i % 4 ? 0.8 : 1.1, MX, Math.round(klemm((r - 3) / 8) * 11));
    if (i % 4 === 0) { w.laut('akkord', 1, MX, ziel ? 100 : i / 4 - 1); w.ring.puls = ziel ? 1 : 0.5; w.ring.pulsfarbe = BUNT[(i / 4) % 6]; for (let k = 0; k < 6; k++) { const p = pkt(i, k); w.welle(p[0], p[1], BUNT[k], ziel ? 150 : 60, ziel ? 1.1 : 0.6, ziel ? 8 : 4); } }
    if (ziel) { w.laut('ring', 0.5); w.welle(MX, MY, '#ffffff', 460, 1.3, 10); } }
}
const faden = (c, p, f, al) => { c.lineCap = c.lineJoin = 'round'; for (const [b, x] of [[17, 0.1], [8, 0.28], [3.6, 1]]) zieh(c, p, rgba(b < 4 ? mix(f, '#ffffff', 0.45) : f, x * al), b); };
export function male(c, w) {
  const t = w.t, fertig = t >= FERTIG, voll = glatt(zwischen(t, FERTIG, FERTIG + 0.9)), alt = 1 - glatt(zwischen(t, 0, 1.1)), dr = dreh(t), ruhe = glatt(zwischen(t, dauer - 1.1, dauer)), F = (k) => mix(BUNT[k], BUNT[(k + 1) % 6], ruhe); K.grund(c, w, '#0b1a38');
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 44px Zahl'; c.letterSpacing = '6px'; c.fillStyle = 'rgba(205,225,245,.92)'; c.fillText('6 LIGHTS, 1 SNOWFLAKE', MX + 3, 350); c.restore();
  const arm = (k, bis, dw) => { const p = new Path2D(), n = Math.min(N, Math.floor(bis / SCHRITT)); for (let i = 0; i <= n; i++) p[i ? 'lineTo' : 'moveTo'](...pkt(i, k, dw)); if (n < N) p.lineTo(...wo(bis, k, dw)); return p; };
  const flaeche = (al, dw) => { if (al <= 0) return; const p = new Path2D(); for (let k = 0; k < 6; k++) for (let i = 0; i < N; i++) p[k + i ? 'lineTo' : 'moveTo'](...pkt(i, k, dw)); p.closePath(); const g = c.createRadialGradient(MX, MY, 20, MX, MY, 430); g.addColorStop(0, rgba('#ffffff', 0.85 * al)); g.addColorStop(0.45, rgba('#8ae0ff', 0.6 * al)); g.addColorStop(1, rgba('#b08aff', 0.5 * al)); c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.fill(p); c.restore(); };
  flaeche(fertig ? voll : alt, dr); c.save(); c.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 6; k++) { if (alt > 0 && !fertig) faden(c, arm(k, FERTIG, 0), BUNT[k], alt); faden(c, arm(k, t, dr), F(k), 1); } c.restore();
  K.ringMalen(c, w);
  for (let k = 0; k < 6; k++) { const z = pkt(0, k, dr); zieh(c, ell(z[0], z[1], 15), rgba('#ffffff', fertig ? 0.65 * (1 - voll) + 0.35 * ruhe : 0.35 + 0.3 * glatt(zwischen(t, 24, FERTIG))), 3); const p = fertig ? pkt(N, k, dr) : wo(t, k, 0); schein(c, p[0], p[1], 70, F(k), 0.8); K.maleKugel(c, p[0], p[1], 13, mix(F(k), '#ffffff', 0.35)); }
  K.davor(c, w);
}
