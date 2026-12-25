// Spielt einen Film der Reihe: window.start({film, zeiten, nachlauf}) lädt ihn, window.bild(t) zeichnet das Bild bei t Sekunden (JPEG als Base64).
import * as K from './kit.js';
const { B, H, klemm, glatt } = K; const cv = document.getElementById('c'), c = cv.getContext('2d', { willReadFrequently: true }); let F, W, S, ende, anker;
const norm = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}'-]/gu, '');
window.start = async (o) => {
  await Promise.all([document.fonts.load('700 100px Titel'), document.fonts.load('700 40px Uhr')]);
  S = o.zeiten.saetze; ende = S.at(-1).ende; anker = (a) => { if (typeof a === 'number') return a; const m = /^S(\d+)(?:\.(ende)|~([^+-]+(?:-[a-z][^+-]*)*))?\s*([+-][\d.]+)?$/i.exec(a); if (!m) throw new Error('Anker? ' + a); const s = S[m[1] - 1]; if (!s) throw new Error('Satz fehlt: ' + a); let t = s.start; if (m[2]) t = s.ende; if (m[3]) { const w = s.woerter.find((q) => norm(q.wort) === norm(m[3])); if (!w) throw new Error('Wort fehlt: ' + a + ' in ' + s.text); t = w.start; } return t + (+m[4] || 0); };
  F = (await import('./filme/' + o.film + '.js')).default; for (const [f, probe] of F.schriften || []) await document.fonts.load('700 100px ' + f, probe); F.sz = F.szenen.map(([a, f, name], i) => ({ von: i ? anker(a) : 0, f, name })); F.sz.forEach((s, i) => { s.bis = i + 1 < F.sz.length ? F.sz[i + 1].von : ende + o.nachlauf; if (s.bis <= s.von) throw new Error(`Szene ${i + 1}: Zeit läuft rückwärts (${s.von} → ${s.bis})`); });
  // Untertitel: 1–2 Wörter, höchstens 13 Zeichen
  const NA = (F.namen || []).map((x) => x.split(' ').map(norm)); W = []; for (const s of S) { const w = s.woerter; let i = 0; while (i < w.length) { const na = NA.find((x) => x.every((q, j) => w[i + j] && norm(w[i + j].wort) === q)), vorNa = NA.some((x) => x.every((q, j) => w[i + 1 + j] && norm(w[i + 1 + j].wort) === q)); const n = na ? na.length : vorNa ? 1 : i + 1 < w.length && (w[i].wort + ' ' + w[i + 1].wort).length <= 13 && !/[,.!?]$/.test(w[i].wort) ? 2 : 1, a = w.slice(i, i + n); W.push({ von: a[0].start, bis: i + n < w.length ? w[i + n].start : s.ende + 0.25, name: !!na, w: a.map((q) => q.wort.replace(/[,.!;:]+$/, '')) }); i += n; } }
  return { szenen: F.sz.map((s) => [s.von, s.bis, s.name]), ende, toene: (F.toene || []).map(([a, g, st]) => [Math.max(0, anker(a)), g, st]), teppiche: (F.teppiche || []).map(([a, b, g, st]) => [anker(a), Math.min(anker(b), ende + o.nachlauf), g, st]) };
};
const FARBE = { gelb: '#f2bb3d', rot: '#ea4a3c' };
function untertitel(T) {
  const u = W.find((w) => T >= w.von - 0.03 && T < w.bis - 0.03); if (!u) return; const farbe = (w) => { const n = norm(w); for (const f of ['rot', 'gelb']) if ((F.schluessel[f] || []).includes(n)) return FARBE[f]; return '#f6ecd6'; };
  if (u.name) return nameGross(u, T);
  c.save(); c.font = '700 122px Titel'; c.textBaseline = 'middle'; const L = u.w.map((w) => w.toUpperCase()), br = L.map((w) => c.measureText(w).width), ab = 30, ges = br.reduce((a, b) => a + b, 0) + ab * (L.length - 1), s = Math.min(1, 960 / ges) * (0.9 + 0.1 * K.raus((T - u.von + 0.03) / 0.09)); c.translate(B / 2, 1312); c.scale(s, s); let x = -ges / 2; L.forEach((w, i) => { c.lineJoin = 'round'; c.shadowColor = 'rgba(0,0,0,0.85)'; c.shadowBlur = 22; c.lineWidth = 16; c.strokeStyle = '#0a0806'; c.strokeText(w, x, 0); c.shadowBlur = 0; c.fillStyle = farbe(u.w[i]); c.fillText(w, x, 0); x += br[i] + ab; }); c.restore();
}
/** Name der Figur: groß, blutrot glühend, zitternde Buchstaben, zwei Geisterbilder dahinter – jedes Mal, wenn er gesagt wird */
function nameGross(u, T) {
  const x = u.w.join(' ').toUpperCase(), L = [...x], t = T - u.von; c.save(); c.font = '700 176px Titel'; c.textBaseline = 'middle'; const br = L.map((q) => c.measureText(q).width + 10), ges = br.reduce((a, b) => a + b, 0), s = Math.min(1, 990 / ges) * (1.28 - 0.28 * K.raus((t + 0.03) / 0.16) + 0.05 * t); c.translate(B / 2, 1312); c.scale(s, s); c.lineJoin = 'round';
  const male = (dx, f, rand) => { let q = -ges / 2; L.forEach((z, i) => { const y = Math.sin(T * 23 + i * 2.1) * 5 + Math.sin(T * 41 + i) * 3, w = Math.sin(T * 17 + i * 1.7) * 0.03; c.save(); c.translate(q + dx, y); c.rotate(w); if (rand) { c.lineWidth = 20; c.strokeStyle = '#120204'; c.strokeText(z, 0, 0); } c.fillStyle = f; c.fillText(z, 0, 0); c.restore(); q += br[i]; }); };
  c.globalAlpha = 0.35; male(-26 - 14 * Math.sin(T * 7), '#ea2a2a'); male(26 + 14 * Math.sin(T * 7), '#7a1420'); c.globalAlpha = 1; c.shadowColor = 'rgba(255,30,20,0.95)'; c.shadowBlur = 50 + 20 * Math.sin(T * 12); male(0, '#ff4a36', true); c.shadowBlur = 0; male(0, '#ff5a44'); c.restore();
}
function uhr(T, s) { if (F.ohneUhr) return; c.save(); c.globalAlpha = 0.92; if (T % 1.2 < 0.8) K.voll(c, K.ell(78, 150, 11), '#e0392f'); c.font = '700 40px Uhr'; c.fillStyle = '#e9e2cf'; c.textBaseline = 'middle'; c.shadowColor = '#000'; c.shadowBlur = 8; c.fillText(typeof F.uhr === 'function' ? F.uhr(T, s, anker) : F.uhr, 102, 151); c.font = '700 25px Uhr'; c.fillStyle = '#a9a595'; c.fillText(F.land, 102, 193); c.restore(); }
window.male = (T) => {
  const i = Math.max(0, F.sz.findLastIndex((s) => T >= s.von - 1e-6)), s = F.sz[i], t = T - s.von, d = s.bis - s.von; c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.shadowBlur = 0; c.fillStyle = '#04060c'; c.fillRect(0, 0, B, H);
  c.save(); s.f(c, { t, T, d, u: klemm(t / d), seit: (a) => T - anker(a), an: (a, l = 0.3) => glatt(T - anker(a), 0, l) }); c.restore();
  K.vignette(c, F.vignette ?? 0.7); K.filmkorn(c, T, F.korn ?? 0.09); if (t < 0.1 && i && !F.hart) { c.fillStyle = `rgba(0,0,0,${0.55 * (1 - t / 0.1)})`; c.fillRect(0, 0, B, H); } uhr(T, s); if (F.untertitel) F.untertitel(c, T, S); else untertitel(T);
};
window.bild = (T) => { window.male(T); return cv.toDataURL('image/jpeg', 0.93).slice(23); };
