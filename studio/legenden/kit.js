// Zeichen-Baukasten der Reihe „Legenden der Welt“: dunkle, flache Zeichentrick-Bilder (2D, 1080 × 1920). Alles selbst gezeichnet.
export const B = 1080, H = 1920, TAU = Math.PI * 2;
export const klemm = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const glatt = (x, a = 0, b = 1) => { const q = klemm((x - a) / (b - a)); return q * q * (3 - 2 * q); };
export const raus = (x) => 1 - (1 - klemm(x)) ** 3;
export const wurf = (n) => { let s = (n * 7919 + 17) % 2147483647; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };
const teile = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const mix = (a, b, t) => { const p = teile(a), q = teile(b); return '#' + p.map((v, i) => Math.round(lerp(v, q[i], klemm(t))).toString(16).padStart(2, '0')).join(''); };
export const dunkel = (f, t = 0.3) => mix(f, '#05070d', t), hell = (f, t = 0.3) => mix(f, '#fff2d8', t);
export const rgba = (h, a) => { const p = teile(h); return `rgba(${p[0]},${p[1]},${p[2]},${a})`; };

// ------------------------------------------------ Formen
/** weiche geschlossene Form durch Punkte (weich=false: Ecken) */
export function weg(pts, weich = true, zu = true) {
  const p = new Path2D(), n = pts.length;
  if (!weich) { pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); if (zu) p.closePath(); return p; }
  const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (zu) { let s = m(pts[n - 1], pts[0]); p.moveTo(...s); for (let i = 0; i < n; i++) p.quadraticCurveTo(...pts[i], ...m(pts[i], pts[(i + 1) % n])); p.closePath(); }
  else { p.moveTo(...pts[0]); for (let i = 1; i < n - 1; i++) p.quadraticCurveTo(...pts[i], ...(i === n - 2 ? pts[n - 1] : m(pts[i], pts[i + 1]))); }
  return p;
}
export const ell = (x, y, rx, ry = rx, w = 0) => { const p = new Path2D(); p.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), w, 0, TAU); return p; };
export const rund = (x, y, b, h, r = 10) => { const p = new Path2D(); p.roundRect(x, y, b, h, r); return p; };
export function voll(c, p, f) { c.fillStyle = f; c.fill(p); }
export function strich(c, p, f, b = 6, kappe = 'round') { c.strokeStyle = f; c.lineWidth = b; c.lineCap = kappe; c.lineJoin = 'round'; c.stroke(p); }
export const linie = (c, x1, y1, x2, y2, f, b = 6) => { const p = new Path2D(); p.moveTo(x1, y1); p.lineTo(x2, y2); strich(c, p, f, b); };
/** Form in zwei Tönen: Grundfarbe, dazu eine Schattenseite (Kante bei x, schräg) – das ist der Look der Reihe */
export function zwei(c, p, f, x, o = {}) {
  voll(c, p, f); c.save(); c.clip(p); const s = o.seite ?? 1, k = o.schraeg ?? 0.12; c.fillStyle = o.schatten || rgba('#04060c', o.tief ?? 0.32);
  c.beginPath(); c.moveTo(x - k * 2000, -500); c.lineTo(x + s * 4000, -500); c.lineTo(x + s * 4000, 3000); c.lineTo(x + k * 1500, 3000); c.closePath(); c.fill(); if (o.innen) o.innen(c); c.restore();
}
export function drehe(c, x, y, w, f, s = 1) { c.save(); c.translate(x, y); c.rotate(w); c.scale(s, s); f(c); c.restore(); }
export function schein(c, x, y, r, f, a = 0.5) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(f, a)); g.addColorStop(0.4, rgba(f, a * 0.42)); g.addColorStop(1, rgba(f, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
export function verlauf(c, oben, unten, y1 = 0, y2 = H, mitte) { const g = c.createLinearGradient(0, y1, 0, y2); g.addColorStop(0, oben); if (mitte) g.addColorStop(0.5, mitte); g.addColorStop(1, unten); c.fillStyle = g; c.fillRect(-400, y1 - (y1 === 0 ? 400 : 0), B + 800, y2 - y1 + 800); }

// ------------------------------------------------ Himmel und Landschaft
export function himmel(c, T, o = {}) {
  verlauf(c, o.oben || '#050914', o.unten || '#1d2c4c', 0, o.bis || 1250);
  const r = wurf(o.samen || 3); for (let i = 0; i < (o.sterne ?? 46); i++) { const x = r() * B, y = r() * 1000, q = r(); c.fillStyle = rgba('#dfe8ff', 0.15 + 0.4 * q * (0.6 + 0.4 * Math.sin(T * (1 + q * 2) + i))); c.fillRect(x, y, 2 + q * 3, 2 + q * 3); }
  if (o.mond) mond(c, ...o.mond);
}
export function mond(c, x, y, r, f = '#e6dfc4') { schein(c, x, y, r * 3.4, '#9db4e8', 0.34); voll(c, ell(x, y, r), f); c.save(); c.clip(ell(x, y, r)); for (const [a, b, q] of [[-0.35, -0.3, 0.2], [0.2, -0.45, 0.12], [0.36, 0.1, 0.17], [-0.12, 0.28, 0.24], [-0.55, 0.22, 0.1], [0.12, 0.62, 0.13]]) voll(c, ell(x + a * r, y + b * r, q * r), rgba('#b5ac8e', 0.5)); const g = c.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.2, x, y, r * 1.05); g.addColorStop(0, 'rgba(255,250,225,0.25)'); g.addColorStop(1, 'rgba(60,60,70,0.4)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
export function huegel(c, y, h, samen, f, welle = 5) { const r = wurf(samen), p = [[-300, H + 300], [-300, y]]; for (let i = 0; i <= welle * 2; i++) p.push([-200 + (i * (B + 400)) / (welle * 2), y - r() * h]); p.push([B + 300, y], [B + 300, H + 300]); voll(c, weg(p), f); }
export function kahl(c, x, y, h, samen, f, wind = 0) {
  const r = wurf(samen), ast = (x1, y1, w, l, b, n) => { const x2 = x1 + Math.cos(w) * l, y2 = y1 + Math.sin(w) * l; linie(c, x1, y1, x2, y2, f, b); if (n > 0) for (let i = 0; i < (n > 2 ? 2 : 3); i++) ast(x2, y2, w + (r() - 0.5) * 1.5 + wind * 0.02 * (5 - n), l * (0.6 + r() * 0.22), b * 0.62, n - 1); };
  ast(x, y, -Math.PI / 2 + (r() - 0.5) * 0.2, h * 0.36, h * 0.05, 5);
}
export function tanne(c, x, y, h, f) { for (let i = 0; i < 5; i++) { const q = i / 5, b = h * 0.27 * (1 - q * 0.8); voll(c, weg([[x - b, y - h * (0.08 + q * 0.78)], [x, y - h * (0.42 + q * 0.6)], [x + b, y - h * (0.08 + q * 0.78)]], false), f); } voll(c, rund(x - h * 0.02, y - h * 0.1, h * 0.04, h * 0.1, 0), f); }
export function gras(c, y, samen, f, T, o = {}) { const r = wurf(samen); c.strokeStyle = f; c.lineCap = 'round'; for (let i = 0; i < (o.zahl || 90); i++) { const x = r() * (B + 200) - 100, h = (o.h || 60) * (0.4 + r()), w = Math.sin(T * 1.3 + x * 0.01 + r()) * h * 0.18 + (r() - 0.5) * h * 0.3; c.lineWidth = 3 + r() * 4; c.beginPath(); c.moveTo(x, y + r() * 20); c.quadraticCurveTo(x + w * 0.3, y - h * 0.6, x + w, y - h); c.stroke(); } }
export function nebel(c, y, h, T, f = '#8fa4c8', a = 0.16, samen = 5) { const r = wurf(samen); for (let i = 0; i < 7; i++) { const b = 380 + r() * 420, x = ((r() * 2000 + T * (12 + r() * 26)) % (B + 1400)) - 700, yy = y + (r() - 0.5) * h, g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, rgba(f, a)); g.addColorStop(1, rgba(f, 0)); c.save(); c.translate(x, yy); c.scale(b, h * (0.4 + r() * 0.4)); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); } }
export function regen(c, T, o = {}) { const r = wurf(o.samen || 11), v = 2300; c.strokeStyle = rgba('#b8ccf0', o.a ?? 0.32); c.lineWidth = o.b || 3; c.beginPath(); for (let i = 0; i < (o.zahl || 130); i++) { const x0 = r() * (B + 400) - 100, y = (r() * 2200 + T * v * (0.8 + r() * 0.4)) % 2200 - 140, l = 40 + r() * 60, x = x0 - y * 0.09; c.moveTo(x, y); c.lineTo(x - l * 0.09, y + l); } c.stroke();
  if (o.boden) { const q = wurf(23); for (let i = 0; i < 26; i++) { const x = q() * B, y = o.boden + q() * (H - o.boden), p = (T * 2.1 + q()) % 1, s = 0.5 + (y - o.boden) / (H - o.boden); c.strokeStyle = rgba('#b8ccf0', 0.35 * (1 - p)); c.lineWidth = 3; c.beginPath(); c.ellipse(x, y, 34 * p * s, 10 * p * s, 0, 0, TAU); c.stroke(); } } }
/** Straße in Fluchtperspektive; lauf (m) schiebt Steine/Fugen auf den Zuschauer zu */
export function strasse(c, hy, o = {}) {
  const f = o.farbe || '#1b1e29', u = o.unten || 1500, v = o.oben || 46, x = o.x ?? B / 2; const g = c.createLinearGradient(0, hy, 0, H); g.addColorStop(0, dunkel(f, 0.25)); g.addColorStop(1, hell(f, 0.06)); c.fillStyle = g; c.fill(weg([[x - v, hy], [x + v, hy], [B / 2 + u, H + 200], [B / 2 - u, H + 200]], false));
  const r = wurf(o.samen || 7), lauf = o.lauf || 0; for (let i = 0; i < (o.steine ?? 70); i++) { const z = ((r() * 24 - lauf) % 24 + 24) % 24 + 0.55, q = 1 / z, y = hy + (H - hy) * q * 0.9, s = (r() - 0.5) * 1.9; if (y > H + 60) continue; const xx = lerp(x, B / 2, q) + s * lerp(v, u, q * 0.9); voll(c, ell(xx, y, 26 * q * (0.6 + r()), 8 * q), rgba(o.stein || '#5a6076', 0.12 + 0.3 * r())); }
  if (o.linie) { for (let i = 0; i < 14; i++) { const z = ((i * 1.8 - lauf) % 25.2 + 25.2) % 25.2 + 0.6, z2 = z + 0.8, y1 = hy + (H - hy) / z * 0.9, y2 = hy + (H - hy) / z2 * 0.9, m = (q) => lerp(x, B / 2, q); voll(c, weg([[m(1 / z) - 26 / z, y1], [m(1 / z) + 26 / z, y1], [m(1 / z2) + 26 / z2, y2], [m(1 / z2) - 26 / z2, y2]], false), rgba('#c9c3a4', 0.4)); } }
}
export function laterne(c, x, y, h, an = 1, o = {}) {
  const f = o.farbe || '#10131c', l = o.licht || '#ffd58a', k = o.seite || 1; voll(c, rund(x - h * 0.011, y - h, h * 0.022, h, 3), f); voll(c, rund(x - h * 0.03, y - h * 0.05, h * 0.06, h * 0.05, 3), f); const p = new Path2D(); p.moveTo(x, y - h); p.quadraticCurveTo(x + k * h * 0.02, y - h * 1.06, x + k * h * 0.13, y - h * 1.05); strich(c, p, f, h * 0.018);
  const lx = x + k * h * 0.15, ly = y - h * 1.035; if (an > 0) { const g = c.createLinearGradient(0, ly, 0, y); g.addColorStop(0, rgba(l, 0.42 * an)); g.addColorStop(1, rgba(l, 0.03 * an)); c.fillStyle = g; c.fill(weg([[lx - h * 0.04, ly], [lx + h * 0.04, ly], [lx + h * 0.34, y + 20], [lx - h * 0.34, y + 20]], false)); c.save(); c.translate(lx, y + 6); c.scale(1, 0.16); schein(c, 0, 0, h * 0.42, l, 0.5 * an); c.restore(); schein(c, lx, ly, h * 0.26, l, 0.75 * an); }
  voll(c, weg([[lx - h * 0.055, ly + h * 0.008], [lx - h * 0.03, ly - h * 0.03], [lx + h * 0.03, ly - h * 0.03], [lx + h * 0.055, ly + h * 0.008]], false), f); if (an > 0) voll(c, ell(lx, ly + h * 0.01, h * 0.036, h * 0.012), hell(l, 0.6)); return [lx, ly];
}
/** Hausreihe als dunkle Fläche mit wenigen warmen Fenstern */
export function haeuser(c, y, samen, f, o = {}) { const r = wurf(samen); let x = -80; while (x < B + 80) { const b = 130 + r() * 150, h = (o.h || 420) * (0.55 + r() * 0.6), d = r() < 0.6; voll(c, rund(x, y - h, b, h + 400, 0), f); if (d) voll(c, weg(o.japan ? [[x - 34, y - h + 8], [x + 10, y - h - 34], [x + b * 0.3, y - h - 74], [x + b * 0.7, y - h - 74], [x + b - 10, y - h - 34], [x + b + 34, y - h + 8]] : [[x - 14, y - h], [x + b / 2, y - h - 90], [x + b + 14, y - h]], false), dunkel(f, 0.25)); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) if (r() < (o.fenster ?? 0.16)) { const fx = x + 20 + i * (b - 40) / 3, fy = y - h + 40 + j * 88; schein(c, fx + 14, fy + 20, 70, '#ffbf6a', 0.22); voll(c, rund(fx, fy, 28, 40, 2), '#d99a4a'); } x += b + (r() < 0.3 ? 30 : 0); } }

// ------------------------------------------------ Licht, Schatten, Korn
let maske = null;
/** Dunkelheit mit Lichtlöchern: lichter = [[x,y,r,stärke],…] */
export function nacht(c, a, lichter = [], f = '#02040a') { maske = maske || new OffscreenCanvas(B, H); const m = maske.getContext('2d'); m.globalCompositeOperation = 'source-over'; m.clearRect(0, 0, B, H); m.fillStyle = f; m.fillRect(0, 0, B, H); m.globalCompositeOperation = 'destination-out'; for (const [x, y, r, s = 1] of lichter) { const g = m.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(0,0,0,${s})`); g.addColorStop(0.5, `rgba(0,0,0,${s * 0.6})`); g.addColorStop(1, 'rgba(0,0,0,0)'); m.fillStyle = g; m.fillRect(x - r, y - r, 2 * r, 2 * r); } c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = a; c.drawImage(maske, 0, 0); c.restore(); }
export function vignette(c, a = 0.75) { const g = c.createRadialGradient(B / 2, 860, 420, B / 2, 900, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); c.fillStyle = g; c.fillRect(0, 0, B, H); }
let korn = null;
export function filmkorn(c, T, a = 0.07) { if (!korn) { korn = new OffscreenCanvas(360, 360); const k = korn.getContext('2d'), d = k.createImageData(360, 360), r = wurf(99); for (let i = 0; i < d.data.length; i += 4) { const v = 90 + r() * 130; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } k.putImageData(d, 0, 0); } const r = wurf(Math.floor(T * 15) + 5), ox = -r() * 360, oy = -r() * 360; c.save(); c.globalAlpha = a; c.globalCompositeOperation = 'overlay'; for (let x = ox; x < B; x += 360) for (let y = oy; y < H; y += 360) c.drawImage(korn, x, y); c.restore(); }
/** Kamera: zoom um Punkt (x,y), schieben, leichtes Handwackeln */
export function kamera(c, T, o, f) { const w = o.wackeln ?? 5; c.save(); c.translate(B / 2 + (o.dx || 0) + Math.sin(T * 1.7) * w + Math.sin(T * 3.1 + 1) * w * 0.5 + (o.beben ? Math.sin(T * 71) * o.beben : 0), H / 2 + (o.dy || 0) + Math.cos(T * 1.3) * w + (o.beben ? Math.cos(T * 83) * o.beben : 0)); c.rotate((o.w || 0) + Math.sin(T * 0.9) * 0.0012 * w); const z = (o.z || 1) * (1 + 0.004 * w); c.scale(z, z); c.translate(-(o.x ?? B / 2), -(o.y ?? H / 2)); f(c); c.restore(); }

// ------------------------------------------------ Augen und Gesichter
/** ein Auge: o = {offen, blick:[x,y] −1…1, iris, weiss, lid, puls} */
export function auge(c, x, y, r, o = {}) {
  const f = klemm(o.offen ?? 1, 0, 1.3), lid = o.lid || '#3a2a26'; const p = (q) => { const a = new Path2D(); a.moveTo(x - r * 1.18, y + r * 0.06); a.quadraticCurveTo(x - r * 0.1, y - r * 1.25 * q, x + r * 1.18, y - r * 0.05); a.quadraticCurveTo(x + r * 0.1, y + r * 1.05 * q, x - r * 1.18, y + r * 0.06); a.closePath(); return a; };
  if (f < 0.08) { const a = new Path2D(); a.moveTo(x - r * 1.18, y); a.quadraticCurveTo(x, y + r * 0.5, x + r * 1.18, y); strich(c, a, lid, r * 0.16); return; }
  const w = p(f); voll(c, w, o.weiss || '#e9e2d2'); c.save(); c.clip(w); const [bx, by] = o.blick || [0, 0], ix = x + bx * r * 0.55, iy = y + by * r * 0.4, ir = r * (o.irisgroesse || 0.62); voll(c, ell(ix, iy, ir), o.iris || '#4a2f22'); voll(c, ell(ix, iy, ir * (o.pupille || 0.52)), '#07060a'); voll(c, ell(ix - ir * 0.32, iy - ir * 0.36, ir * 0.2), '#fffbe8'); c.fillStyle = 'rgba(0,0,0,0.28)'; c.fillRect(x - r * 2, y - r * 2, r * 4, r * (2 - 0.42 * f)); c.restore();
  const a = new Path2D(); a.moveTo(x - r * 1.24, y + r * 0.08); a.quadraticCurveTo(x - r * 0.1, y - r * 1.32 * f, x + r * 1.24, y - r * 0.07); strich(c, a, lid, r * 0.17);
}
/** Riesen-Auge (Fell oder Haut ringsum) mit Spiegelbild: spiegel(c) zeichnet um (0,0), Radius 300 */
export function augeNah(c, T, o) {
  verlauf(c, dunkel(o.haut, 0.25), dunkel(o.haut, 0.55)); const r = wurf(8); if (o.fell) for (let i = 0; i < 260; i++) { const w = r() * TAU, d = 470 + r() * 800, x = B / 2 + Math.cos(w) * d, y = 860 + Math.sin(w) * d; linie(c, x, y, x + Math.cos(w + 0.6) * 46, y + Math.sin(w + 0.6) * 46, rgba(dunkel(o.haut, 0.7), 0.6), 6); }
  const f = o.offen ?? 1, x = B / 2, y = 860, R = 520, p = new Path2D(); p.moveTo(x - R, y + 20); p.quadraticCurveTo(x, y - 620 * f, x + R, y - 10); p.quadraticCurveTo(x, y + 560 * f, x - R, y + 20); p.closePath(); voll(c, p, '#cfc6b6'); c.save(); c.clip(p);
  const [bx, by] = o.blick || [0, 0], ix = x + bx * 90, iy = y + by * 60; voll(c, ell(ix, iy, 312), dunkel(o.iris, 0.45)); const g = c.createRadialGradient(ix, iy, 110, ix, iy, 300); g.addColorStop(0, dunkel(o.iris, 0.5)); g.addColorStop(0.55, o.iris); g.addColorStop(1, dunkel(o.iris, 0.35)); voll(c, ell(ix, iy, 296), g); for (let i = 0; i < 90; i++) { const w = (i / 90) * TAU + r() * 0.04; linie(c, ix + Math.cos(w) * 165, iy + Math.sin(w) * 165, ix + Math.cos(w) * (225 + r() * 60), iy + Math.sin(w) * (225 + r() * 60), rgba(hell(o.iris, 0.35), 0.3), 4); }
  const pr = (o.pupille || 170) + Math.sin(T * 5) * 4; voll(c, ell(ix, iy, pr), '#06070c'); c.save(); c.clip(ell(ix, iy, 285)); c.translate(ix, iy); if (o.spiegel) o.spiegel(c); c.restore(); schein(c, ix - 130, iy - 150, 130, '#eef4ff', 0.9); voll(c, ell(ix - 130, iy - 150, 42), '#ffffff'); const g2 = c.createLinearGradient(0, y - 330, 0, y + 60); g2.addColorStop(0, 'rgba(0,0,0,0.75)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, y - 600, B, 700); c.restore();
  strich(c, p, dunkel(o.haut, 0.8), 30); if (!o.fell) for (let i = 0; i < 26; i++) { const q = i / 25, xx = lerp(x - R, x + R, q), yy = y - 310 * f * 4 * q * (1 - q) + lerp(20, -10, q) * 1; linie(c, xx, yy, xx + (q - 0.5) * 130, yy - 70 - 40 * Math.sin(q * Math.PI), '#0b0808', 9); }
}

// ------------------------------------------------ Mensch in flacher Zeichnung (von vorn), Ursprung = Füße Mitte, Höhe 1000 Einheiten
/** o: haut, kleid, hose, schuh, haar, haarform (kurz|lang|dutt|tuch|kapuze|glatze), rock (Länge 0…1), arme:[links,rechts] Winkel, gang (Phase), gesicht(c) */
export function mensch(c, x, y, s, o = {}) {
  const k = s / 1000; c.save(); c.translate(x, y); c.scale(k * (o.spiegel ? -1 : 1), k); const kl = o.kleid || '#3a4256', ha = o.haut || '#c89a7a', g = o.gang === undefined ? 0 : Math.sin(o.gang * TAU), rock = o.rock ?? 0;
  if (o.schatten !== false) { c.save(); c.scale(1, 0.13); schein(c, 0, 0, 260, '#000000', 0.7); c.restore(); }
  for (const q of [-1, 1]) { const h = q * g * 36, bx = q * 52; voll(c, rund(bx - 34, -470, 68, 440 - Math.max(0, h), 20), q > 0 ? dunkel(o.hose || '#23283a', 0.35) : o.hose || '#23283a'); voll(c, rund(bx - 44 + q * 6, -52 - Math.max(0, h), 88, 50, 22), o.schuh || '#14161e'); }
  if (o.haarform === 'lang' && !o.vonhinten) { c.save(); c.translate(0, -800); c.rotate(o.kopf || 0); haarHinten(c, o); c.restore(); }
  const ar = o.arme || [0.1, -0.1]; for (const q of [-1, 1]) if (!(o.armvorn && o.armvorn.includes(q))) arm(c, q, ar[q < 0 ? 0 : 1], o, kl, ha);
  const L = -430 + rock * 380, w = 1 + rock * 0.42, wh = (o.weht || 0) * 40; zwei(c, weg([[-92, -778], [-128, -700], [-118 * w * 0.94, -540], [-138 * w + wh, L], [-60 + wh, L + 18], [60 + wh, L + 18], [138 * w + wh, L], [118 * w * 0.94, -540], [128, -700], [92, -778], [0, -800]]), kl, 14, { innen: o.muster });
  if (o.vorn) o.vorn(c); for (const q of [-1, 1]) if (o.armvorn && o.armvorn.includes(q)) arm(c, q, ar[q < 0 ? 0 : 1], o, kl, ha);
  c.save(); c.translate(0, -800); c.rotate(o.kopf || 0); kopf(c, o, ha); c.restore(); c.restore();
}
function arm(c, q, w, o, kl, ha) { const kn = (o.knick || [0, 0])[q < 0 ? 0 : 1]; c.save(); c.translate(q * 108, -738); c.rotate(-w); voll(c, rund(-34, -22, 68, 220, 32), q > 0 ? dunkel(kl, 0.3) : dunkel(kl, 0.08)); c.translate(0, 180); c.rotate(-kn); voll(c, rund(-30, -22, 60, 190, 28), q > 0 ? dunkel(kl, 0.34) : dunkel(kl, 0.12)); voll(c, ell(0, 186, 30, 38), q > 0 ? dunkel(ha, 0.25) : ha); if (o.hand) o.hand(c, q); c.restore(); }
function haarHinten(c, o) { const l = o.haarlang || 0; zwei(c, weg([[-92, -176], [-118, -60], [-122, 120], [-104, 250 + l], [-30, 270 + l], [40, 262 + l], [104, 250 + l], [122, 120], [118, -60], [92, -176], [0, -236]]), o.haar || '#1a1518', 20, { tief: 0.25 }); }
function kopf(c, o, ha) {
  const hf = o.haar || '#1a1518', form = o.haarform || 'kurz', hinten = o.vonhinten;
  if (form === 'lang' && !hinten) for (const q of [-1, 1]) zwei(c, weg([[q * 74, -170], [q * 112, -60], [q * 116, 110], [q * 96, 236 + (o.haarlang || 0)], [q * 66, 210 + (o.haarlang || 0)], [q * 74, 60], [q * 84, -60]]), hf, q > 0 ? 60 : 200, { tief: 0.25 });
  if (form === 'dutt') voll(c, ell(10, -226, 56, 48), hf);
  voll(c, rund(-34, -40, 68, 70, 18), dunkel(ha, 0.35)); const g = weg([[-82, -170], [-92, -110], [-78, -34], [-30, 6], [30, 6], [78, -34], [92, -110], [82, -170], [0, -214]]); if (hinten) { voll(c, g, hf); if (form === 'lang') zwei(c, weg([[-96, -176], [-112, 0], [-108, 250], [0, 268], [108, 250], [112, 0], [96, -176], [0, -238]]), hf, 24, { tief: 0.25 }); } else { zwei(c, g, ha, 16, { tief: 0.24 }); if (o.gesicht) o.gesicht(c); else for (const q of [-1, 1]) voll(c, ell(q * 34, -96, 9, 12), '#0c0a0e'); }
  if (form === 'tuch') { zwei(c, weg([[-104, -60], [-112, -150], [-70, -232], [0, -252], [70, -232], [112, -150], [104, -60], [86, -120], [60, -180], [0, -200], [-60, -180], [-86, -120]]), hf, 14); }
  else if (form === 'kapuze') voll(c, weg([[-112, 10], [-126, -120], [-80, -236], [0, -262], [80, -236], [126, -120], [112, 10], [84, -30], [88, -120], [56, -190], [0, -206], [-56, -190], [-88, -120], [-84, -30]]), hf);
  else if (form !== 'glatze' && !hinten) voll(c, weg([[-98, -96], [-104, -180], [-50, -240], [30, -246], [100, -186], [98, -96], [78, -150], [20, -176], [-40, -160], [-80, -140]]), hf);
}
/** große, dunkle Schattengestalt (nur Umriss) mit zwei glimmenden Augen; auf = 0…1 */
export function schatten(c, x, y, s, auf = 1, o = {}) { const k = s / 1000; c.save(); c.globalAlpha *= auf; c.translate(x, y); c.scale(k, k); const T = o.T || 0, w = Math.sin(T * 2) * 6, f = o.farbe || '#04050a'; voll(c, weg([[-60, -1000], [-84, -930], [-52, -850], [-150, -800], [-190, -560 + w], [-206, -260], [-170, 0], [0, 20], [170, 0], [206, -260 - w], [190, -560], [150, -800], [52, -850], [84, -930], [60, -1000], [0, -1026]]), f); for (const q of [-1, 1]) { const p = weg([[q * 186, -700], [q * 236, -520], [q * 228, -330 + w], [q * 210, -250], [q * 196, -330], [q * 190, -520]]); voll(c, p, f); for (let i = 0; i < 4; i++) linie(c, q * 212 + (i - 1.5) * 12, -280 + w * 0.6, q * 216 + (i - 1.5) * 22, -170 + w, f, 9); } const a = o.augen ?? 1; if (a > 0) for (const q of [-1, 1]) { schein(c, q * 27, -930, 46, o.augenfarbe || '#f2e2b0', 0.55 * a); voll(c, ell(q * 27, -930, 9, 9 * klemm(a)), o.augenfarbe || '#fff3cf'); } c.restore(); }
