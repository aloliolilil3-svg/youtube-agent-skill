// Trickfilm-Werkstatt der Lebenstipps (ab Film 099): glatte Körper statt Klötzchen, Studio-Umgebung zum Spiegeln,
// lackierte/samtige Materialien, Stoff-, Jeans-, Metall- und Holzstruktur, weicher Bodenkontakt. Alles im Code erzeugt.
import * as THREE from 'three';
import { hex } from '../farben.js';
import { canvasTextur } from '../bau.js';
import { registriereLicht } from '../registry.js';
const PI = Math.PI;
export const klemm = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), sanft = (x) => { const k = klemm(x); return k * k * (3 - 2 * k); }, misch = (a, b, k) => a + (b - a) * k;
export const spow = (x, e) => Math.sign(x) * Math.abs(x) ** e;

registriereLicht({ name: 'lebens_studio', aliase: ['studio_film'], beschreibung: 'Trickfilm-Studio: weiches warmes Hauptlicht von links vorn, kühle Kante von hinten, klare Farben (Lebenstipps in 3D).', werte: {
  himmel_oben: '#7fb4ec', himmel_horizont: '#ffeccd', himmel_unten: '#d8c4a4', sonne_farbe: '#ffdcb0', sonne_staerke: 2.5, sonne_hoehe: 44, sonne_richtung: -40, sonne_glanz: 0.3,
  hemi_himmel: '#fff0dc', hemi_boden: '#8a6a55', hemi_staerke: 0.36, fuell_farbe: '#ffe9d2', fuell_staerke: 0.4, nebel_farbe: '#d9c4a8', nebel_nah: 60, nebel_fern: 260,
  bloom_staerke: 0.14, bloom_radius: 0.6, bloom_schwelle: 0.96, lampen: 1, waerme: 0.08, saettigung: 1.12, kontrast: 1.06, vignette: 0.3, fenster_himmel: '#fff4dd' } });
registriereLicht({ name: 'lebens_studio_dunkel', aliase: ['studio_boese'], beschreibung: 'Trickfilm-Studio, dramatisch: dunkles Blauviolett, hartes Licht von unten rechts – für fiese Momente.', werte: {
  himmel_oben: '#1a1836', himmel_horizont: '#4b3a6e', himmel_unten: '#241a30', sonne_farbe: '#ff9a62', sonne_staerke: 2.6, sonne_hoehe: 20, sonne_richtung: 48, sonne_glanz: 0.2,
  hemi_himmel: '#8a86d8', hemi_boden: '#3a2036', hemi_staerke: 0.4, fuell_farbe: '#a9a4ff', fuell_staerke: 0.3, nebel_farbe: '#241d3a', nebel_nah: 20, nebel_fern: 90,
  bloom_staerke: 0.22, bloom_radius: 0.6, bloom_schwelle: 0.9, lampen: 0.35, waerme: -0.05, saettigung: 1.1, kontrast: 1.1, vignette: 0.45, fenster_himmel: '#5a5a9a' } });

registriereLicht({ name: 'lebens_nacht', aliase: ['studio_nacht'], beschreibung: 'Trickfilm-Studio, Nacht: Mondblau mit warmem Restlicht, Gesichter gut lesbar.', werte: {
  himmel_oben: '#0f1738', himmel_horizont: '#2a3a6e', himmel_unten: '#1a1c38', sonne_farbe: '#9fbcff', sonne_staerke: 1.5, sonne_hoehe: 40, sonne_richtung: -45, sonne_glanz: 0.2,
  hemi_himmel: '#7f97e0', hemi_boden: '#2c2440', hemi_staerke: 0.42, fuell_farbe: '#ffcf94', fuell_staerke: 0.55, nebel_farbe: '#1b2244', nebel_nah: 30, nebel_fern: 140,
  bloom_staerke: 0.16, bloom_radius: 0.6, bloom_schwelle: 0.95, lampen: 0.6, waerme: -0.04, saettigung: 1.12, kontrast: 1.06, vignette: 0.42, fenster_himmel: '#4a66b8' } });
registriereLicht({ name: 'lebens_wintertag', aliase: ['studio_winter'], beschreibung: 'Trickfilm-Studio, Wintermorgen: tiefe warme Sonne, blaue Schatten, blauer Himmel.', werte: {
  himmel_oben: '#5f9fe6', himmel_horizont: '#ffe2c4', himmel_unten: '#c9dcf0', sonne_farbe: '#ffd9a6', sonne_staerke: 2.2, sonne_hoehe: 30, sonne_richtung: -42, sonne_glanz: 0.3,
  hemi_himmel: '#bcd8ff', hemi_boden: '#8fa6c8', hemi_staerke: 0.42, fuell_farbe: '#cfe2ff', fuell_staerke: 0.35, nebel_farbe: '#cfe0f2', nebel_nah: 14, nebel_fern: 60,
  bloom_staerke: 0.12, bloom_radius: 0.6, bloom_schwelle: 0.98, lampen: 0.5, waerme: 0.02, saettigung: 1.15, kontrast: 1.08, vignette: 0.3, fenster_himmel: '#ffe9c0' } });
registriereLicht({ name: 'lebens_hitze', aliase: ['studio_hitze'], beschreibung: 'Trickfilm-Studio, Hitze: tiefes Orange, starke warme Sonne.', werte: {
  himmel_oben: '#ff9a4a', himmel_horizont: '#ffc070', himmel_unten: '#c8602a', sonne_farbe: '#ff9440', sonne_staerke: 2.6, sonne_hoehe: 36, sonne_richtung: 38, sonne_glanz: 0.4,
  hemi_himmel: '#ffb070', hemi_boden: '#8a3a1a', hemi_staerke: 0.34, fuell_farbe: '#ff8040', fuell_staerke: 0.4, nebel_farbe: '#e0803a', nebel_nah: 30, nebel_fern: 160,
  bloom_staerke: 0.16, bloom_radius: 0.6, bloom_schwelle: 0.96, lampen: 0.35, waerme: 0.2, saettigung: 1.15, kontrast: 1.06, vignette: 0.36, fenster_himmel: '#ffcf90' } });

/** Platte mit runden Ecken (Mitte = Ursprung): Breite, Höhe, Dicke, Eckradius, Kantenrundung. */
export function tafel(b, h, t, r, m, k = Math.min(t * 0.45, r * 0.7)) { return netz(merke(`tafel|${b}|${h}|${t}|${r}|${k}`, () => { const S = new THREE.Shape(), B2 = b / 2 - k, H2 = h / 2 - k, q = Math.max(0.001, r - k); S.moveTo(-B2 + q, -H2); S.lineTo(B2 - q, -H2); S.absarc(B2 - q, -H2 + q, q, -PI / 2, 0); S.lineTo(B2, H2 - q); S.absarc(B2 - q, H2 - q, q, 0, PI / 2); S.lineTo(-B2 + q, H2); S.absarc(-B2 + q, H2 - q, q, PI / 2, PI); S.lineTo(-B2, -H2 + q); S.absarc(-B2 + q, -H2 + q, q, PI, 1.5 * PI); const g = new THREE.ExtrudeGeometry(S, { depth: Math.max(0.001, t - 2 * k), bevelEnabled: true, bevelThickness: k, bevelSize: k, bevelSegments: 8, curveSegments: 14 }); g.translate(0, 0, -(t - 2 * k) / 2); return g; }), m); }
/** Gesichtsfläche auf einem weichen Kasten (Superellipsoid wie weich(2a, 2b, 2c, …, e, e2)); y0 = Höhe der Gesichtsmitte über der Kastenmitte. */
export const weichflaeche = (a, b, c, e, e2 = e, y0 = 0) => (x, y) => { const v = Math.max(0, 1 - Math.abs((y + y0) / b) ** (2 / e)) ** (e / e2) - Math.abs(x / a) ** (2 / e2); return c * (Math.max(0.02, v) ** (e2 / 2) - 1); };
/** Gesichtsfläche auf einer Kugel (Radius r, Streckung sy/sz): z relativ zum vordersten Punkt. */
export const kugelflaeche = (r, sy = 1, sz = 1) => (x, y) => sz * (Math.sqrt(Math.max(r * r * 0.05, r * r - x * x - (y / sy) ** 2)) - r);

/** Studio-Umgebung (Panorama, HDR) nur zum Spiegeln: Fenster links vorn, Leuchtband oben, kühle Kante hinten rechts. */
let ENV = null;
export function umgebung() {
  if (ENV) return ENV; const B = 512, H = 256, d = new Uint16Array(B * H * 4), v = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  const box = (c, b, h, f, s, weich = 0.12, kreuz = false) => { const n = new THREE.Vector3(...c).normalize(), r = new THREE.Vector3().crossVectors(Y, n).normalize(), o = new THREE.Vector3().crossVectors(n, r); return { n, r, o, b, h, f, s, weich, kreuz }; };
  const L = [box([-0.75, 0.62, 0.75], 0.42, 0.5, [1, 0.93, 0.82], 6.5, 0.08, true), box([0.95, 0.35, 0.75], 0.5, 0.75, [0.9, 0.95, 1], 0.6, 0.4), box([0.75, 0.42, -0.75], 0.22, 0.95, [0.72, 0.86, 1], 5, 0.12), box([-0.85, 0.3, -0.7], 0.2, 0.8, [1, 0.85, 0.7], 2, 0.15), box([0.05, 1, 0.1], 0.9, 0.3, [1, 0.97, 0.92], 1.5, 0.2)];
  for (let j = 0; j < H; j++) for (let i = 0; i < B; i++) {
    const w = ((i + 0.5) / B - 0.5) * 2 * PI, e = ((j + 0.5) / H - 0.5) * PI; v.set(Math.cos(e) * Math.cos(w), Math.sin(e), Math.cos(e) * Math.sin(w));
    const k = v.y, oben = sanft(k * 1.6), unten = sanft(-k * 2.2); let c = [0.24, 0.2, 0.17].map((x, q) => misch(misch(x, [0.27, 0.28, 0.32][q], oben), [0.1, 0.07, 0.055][q], unten));
    for (const l of L) { const z = v.dot(l.n); if (z <= 0.05) continue; const a = Math.abs(v.dot(l.r) / z), b = Math.abs(v.dot(l.o) / z); let m = sanft((l.b - a) / l.weich + 0.5) * sanft((l.h - b) / l.weich + 0.5); if (l.kreuz) m *= 1 - 0.85 * Math.max(sanft((0.05 - a) / 0.03), sanft((0.05 - b) / 0.03)); for (let q = 0; q < 3; q++) c[q] += l.f[q] * l.s * m; }
    const p = (j * B + i) * 4; for (let q = 0; q < 3; q++) d[p + q] = THREE.DataUtils.toHalfFloat(c[q]); d[p + 3] = THREE.DataUtils.toHalfFloat(1);
  }
  ENV = new THREE.DataTexture(d, B, H, THREE.RGBAFormat, THREE.HalfFloatType); ENV.mapping = THREE.EquirectangularReflectionMapping; ENV.colorSpace = THREE.LinearSRGBColorSpace; ENV.magFilter = ENV.minFilter = THREE.LinearFilter; ENV.wrapS = THREE.RepeatWrapping; ENV.needsUpdate = true; return ENV;
}
const stoffe = new Map();
/** Trickfilm-Material. lack 0..1 (Klarlack), samt 0..1 (Stoffschimmer), metall, rau, map, bump+bumpk, spiegel (Umgebung), deck (Deckkraft), leuchten, eigen. */
export function stoff(f, o = {}) {
  const farbe = hex(f), key = JSON.stringify([farbe, o.rau, o.metall, o.lack, o.lackrau, o.samt, o.samtfarbe, o.map && o.map.uuid, o.bump && o.bump.uuid, o.bumpk, o.raumap && o.raumap.uuid, o.spiegel, o.deck, o.leuchten, o.seite, o.vfarben]); if (!o.eigen && stoffe.has(key)) return stoffe.get(key);
  const w = { color: new THREE.Color(farbe), roughness: o.rau ?? 0.5, metalness: o.metall ?? 0, map: o.map || null, bumpMap: o.bump || null, bumpScale: o.bumpk ?? 1, roughnessMap: o.raumap || null, envMap: umgebung(), envMapIntensity: o.spiegel ?? 0.6, transparent: o.deck != null, opacity: o.deck ?? 1, side: o.seite === 'beide' ? THREE.DoubleSide : THREE.FrontSide, vertexColors: !!o.vfarben };
  const m = o.lack || o.samt ? new THREE.MeshPhysicalMaterial({ ...w, clearcoat: o.lack || 0, clearcoatRoughness: o.lackrau ?? 0.12, sheen: o.samt || 0, sheenRoughness: 0.55, sheenColor: new THREE.Color(hex(o.samtfarbe || '#ffffff')) }) : new THREE.MeshStandardMaterial(w);
  if (o.leuchten) { m.emissive = new THREE.Color(farbe); m.emissiveIntensity = o.leuchten; } if (o.deck != null) m.depthWrite = false; if (!o.eigen) stoffe.set(key, m); return m;
}
export const netz = (g, m, s = true) => { const q = new THREE.Mesh(g, m); q.castShadow = s; q.receiveShadow = true; return q; };
/** Fläche aus fn(u, v) → [x, y, z]; rund = u schließt sich (ohne Naht im Licht). */
export function flaeche(nu, nv, fn, { rund = false, um = false, uv = [1, 1] } = {}) {
  const p = new Float32Array((nu + 1) * (nv + 1) * 3), t = new Float32Array((nu + 1) * (nv + 1) * 2), ix = []; let k = 0;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++, k++) { const a = fn(rund && i === nu ? 0 : i / nu, j / nv, i, j); p.set(a, k * 3); t[k * 2] = i / nu * uv[0]; t[k * 2 + 1] = j / nv * uv[1]; }
  const Z = nu + 1; for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * Z + i, b = a + 1, c = a + Z, d = c + 1; if (um) ix.push(a, c, b, b, c, d); else ix.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.BufferAttribute(t, 2)); g.setIndex(ix); g.computeVertexNormals();
  if (rund) naht(g, nu, nv); return g;
}
export function naht(g, nu, nv) { const n = g.attributes.normal, Z = nu + 1; for (let j = 0; j <= nv; j++) { const a = j * Z, b = a + nu; const x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1; n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l); } }
const geos = new Map(), merke = (k, f) => { if (!geos.has(k)) geos.set(k, f()); return geos.get(k); };
/** Weicher Körper b×h×t (Superellipsoid): e = 1 Kugel, 0.3 fast kantig mit runden Ecken; e2 = Rundung von oben gesehen. */
export const weichGeo = (b, h, t, e = 0.6, e2 = e, n = 40) => merke(`w|${b}|${h}|${t}|${e}|${e2}|${n}`, () => {
  const m = Math.round(n * 0.6), g = flaeche(n, m, (u, v) => { const a = (v - 0.5) * PI, w = u * 2 * PI, c = spow(Math.cos(a), e); return [b / 2 * c * spow(Math.sin(w), e2), h / 2 * spow(Math.sin(a), e), t / 2 * c * spow(Math.cos(w), e2)]; }, { rund: true });
  const N = g.attributes.normal, P = g.attributes.position; for (let i = 0; i < N.count; i++) { const f = (x, r, q) => Math.sign(x) * Math.abs(x / r) ** (2 / q - 1) / r, xz = (Math.abs(P.getX(i) / (b / 2)) ** (2 / e2) + Math.abs(P.getZ(i) / (t / 2)) ** (2 / e2)) ** (e2 / e - 1) || 0; let x = f(P.getX(i), b / 2, e2) * xz, y = f(P.getY(i), h / 2, e), z = f(P.getZ(i), t / 2, e2) * xz; const l = Math.hypot(x, y, z); if (l > 1e-6 && Number.isFinite(l)) N.setXYZ(i, x / l, y / l, z / l); else N.setXYZ(i, 0, Math.sign(P.getY(i)) || 1, 0); } return g;
});
export const weich = (b, h, t, m, e = 0.6, e2 = e, n = 40) => netz(weichGeo(b, h, t, e, e2, n), m);
export const kapsel = (r, l, m) => netz(merke(`k|${r}|${l}`, () => new THREE.CapsuleGeometry(r, l, 10, 22)), m);
export const ball = (r, m, n = 36) => netz(merke(`b|${r}|${n}`, () => new THREE.SphereGeometry(r, n, Math.round(n * 0.7))), m);
export const ring = (r, d, m, s = 48, k = 14) => netz(merke(`r|${r}|${d}|${s}`, () => new THREE.TorusGeometry(r, d, k, s)), m);
/** Drehkörper aus [radius, y] mit geglättetem Profil. */
export const dreh = (pts, m, n = 48, glatt = 28) => { const c = new THREE.SplineCurve(pts.map(([r, y]) => new THREE.Vector2(r, y))), g = new THREE.LatheGeometry(glatt ? c.getPoints(glatt).map((p) => new THREE.Vector2(Math.max(0, p.x), p.y)) : c.points, n); return netz(g, m); };
/** Schlauch durch Punkte mit runden Enden. r = Zahl oder fn(u); platt = Dicke quer (0..1); zu = geschlossen. */
export function schlauchGeo(pts, r, { zu = false, n = 48, s = 14, platt = 1, uv = [1, 1] } = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => (p.isVector3 ? p : new THREE.Vector3(...p))), zu, 'centripetal'), R = typeof r === 'function' ? r : () => r, L = c.getLength(), us = [];
  if (zu) for (let i = 0; i <= n; i++) us.push([i / n, 1]); else { const e0 = R(0) / L, e1 = R(1) / L; for (let i = 0; i < 6; i++) { const w = i / 6 * PI / 2; us.push([e0 * (1 - Math.cos(w)), Math.max(0.001, Math.sin(w))]); } for (let i = 0; i <= n; i++) us.push([e0 + (1 - e0 - e1) * i / n, 1]); for (let i = 5; i >= 0; i--) { const w = i / 6 * PI / 2; us.push([1 - e1 * (1 - Math.cos(w)), Math.max(0.001, Math.sin(w))]); } }
  const M = us.length - 1, F = c.computeFrenetFrames(200, zu), P = new THREE.Vector3();
  return flaeche(s, M, (u, v, i, j) => { const [q, k] = us[j], a = u * 2 * PI, f = Math.min(200, Math.round(klemm(q) * 200)); c.getPointAt(zu && j === M ? 0 : klemm(q), P); const N = F.normals[f], B = F.binormals[f], x = Math.cos(a) * R(q) * k, y = Math.sin(a) * R(q) * k * platt; return [P.x + N.x * x + B.x * y, P.y + N.y * x + B.y * y, P.z + N.z * x + B.z * y]; }, { rund: true, uv });
}
export const schlauch = (pts, r, m, o) => netz(schlauchGeo(pts, r, o), m);

// ---------------------------------------------------------------- Strukturen (Graustufen = Relief)
const wdh = (t, x, y) => { const k = t.clone(); k.wrapS = k.wrapT = THREE.RepeatWrapping; k.repeat.set(x, y); k.anisotropy = 8; k.needsUpdate = true; return k; }, wCache = new Map();
const mal = (key, x, y, b, h, fn, daten = false) => { const k = `${key}|${x}|${y}`; if (!wCache.has(k)) { const t = wdh(canvasTextur(`studio|${key}`, b, h, fn), x, y); if (daten) t.colorSpace = THREE.NoColorSpace; wCache.set(k, t); } return wCache.get(k); };
const grau = (w, a = 1) => { const q = Math.round(klemm(w) * 255); return `rgba(${q},${q},${q},${a})`; };
export const STRUKTUR = {
  gewebe: (x = 8, y = 8) => mal('gewebe', x, y, 256, 256, (c) => { c.fillStyle = grau(0.25); c.fillRect(0, 0, 256, 256); for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { const g = (i + j) % 2, v = g ? c.createLinearGradient(i * 16, 0, i * 16 + 16, 0) : c.createLinearGradient(0, j * 16, 0, j * 16 + 16); v.addColorStop(0, grau(0.35)); v.addColorStop(0.5, grau(0.95)); v.addColorStop(1, grau(0.35)); c.fillStyle = v; c.beginPath(); c.roundRect(i * 16 + (g ? 1.5 : 0), j * 16 + (g ? 0 : 1.5), g ? 13 : 16, g ? 16 : 13, 4); c.fill(); } }, true),
  strick: (x = 10, y = 6) => mal('strick', x, y, 128, 128, (c) => { c.fillStyle = grau(0.2); c.fillRect(0, 0, 128, 128); c.lineCap = 'round'; for (let i = 0; i < 4; i++) for (let j = -1; j < 9; j++) for (const s of [-1, 1]) { c.strokeStyle = grau(0.9); c.lineWidth = 10; c.beginPath(); c.moveTo(i * 32 + 16 + s * 2, j * 16 + 14); c.lineTo(i * 32 + 16 + s * 11, j * 16); c.stroke(); } }, true),
  jeans: (x = 6, y = 12) => mal('jeans', x, y, 256, 256, (c, b, h, r) => { c.fillStyle = '#c3cbe0'; c.fillRect(0, 0, 256, 256); for (let i = -256; i < 256; i += 8) { c.strokeStyle = i % 16 ? 'rgba(255,255,255,0.35)' : 'rgba(40,50,90,0.28)'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(i, 0); c.lineTo(i + 256, 256); c.stroke(); } for (let i = 0; i < 900; i++) { c.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.16)' : 'rgba(20,30,70,0.14)'; c.fillRect(r() * 256, r() * 256, 1.6, 7 + 14 * r()); } }),
  kordel: (x = 1, y = 30) => mal('kordel', x, y, 64, 64, (c) => { c.fillStyle = grau(0.3); c.fillRect(0, 0, 64, 64); c.lineWidth = 13; for (let i = -64; i < 128; i += 21.333) { c.strokeStyle = grau(0.95); c.beginPath(); c.moveTo(i, -4); c.lineTo(i + 68, 68); c.stroke(); } }, true),
  buerste: (x = 1, y = 1) => mal('buerste', x, y, 256, 256, (c, b, h, r) => { c.fillStyle = grau(0.5); c.fillRect(0, 0, 256, 256); for (let i = 0; i < 700; i++) { c.fillStyle = grau(r(), 0.12); c.fillRect(0, r() * 256, 256, 1 + r()); } }, true),
  gummi: (x = 6, y = 6) => mal('gummi', x, y, 128, 128, (c, b, h, r) => { c.fillStyle = grau(0.5); c.fillRect(0, 0, 128, 128); for (let i = 0; i < 1500; i++) { c.fillStyle = grau(r(), 0.3); c.beginPath(); c.arc(r() * 128, r() * 128, 0.6 + r(), 0, 7); c.fill(); } }, true),
};
/** Weicher Kontaktschatten (liegt knapp über dem Boden). */
export function kontakt(b, t, staerke = 0.6) {
  const tx = canvasTextur('studio|kontakt', 128, 128, (c) => { const v = c.createRadialGradient(64, 64, 4, 64, 64, 63); v.addColorStop(0, 'rgba(0,0,0,1)'); v.addColorStop(0.45, 'rgba(0,0,0,0.72)'); v.addColorStop(0.75, 'rgba(0,0,0,0.22)'); v.addColorStop(1, 'rgba(0,0,0,0)'); c.clearRect(0, 0, 128, 128); c.fillStyle = v; c.fillRect(0, 0, 128, 128); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(b, t), new THREE.MeshBasicMaterial({ map: tx, color: '#2a160e', transparent: true, opacity: staerke, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 })); m.rotation.x = -PI / 2; m.position.y = 0.006; m.renderOrder = 1; m.userData.keine_verdeckung = true; return m;
}

/** Plastische Zeichen über dem Kopf (Wut, !, ?, Herzen, Sterne, Zzz, Glühbirne) – gleiche Bedienung wie symbolGruppe: { gruppe, zeige(P, t) }. */
export function symbole3d(k = 1) {
  const g = new THREE.Group(), fertig = new Map(), L = (f, o = {}) => stoff(f, { rau: 0.22, lack: 1, lackrau: 0.05, spiegel: 0.8, leuchten: 0.18, ...o });
  const platte = (pts, t, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); const e = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: true, bevelSize: 0.022, bevelThickness: 0.03, bevelSegments: 6 }); e.translate(0, 0, -t / 2); return netz(e, m, false); };
  const bau = { wut: () => { const q = new THREE.Group(); for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) q.add(schlauch([[x * 0.035, y * 0.125, 0], [x * 0.048, y * 0.048, 0.012], [x * 0.125, y * 0.035, 0]], 0.022, L('#ff3b30'), { n: 16, s: 12 })); return [q]; },
    ausrufezeichen: () => { const q = new THREE.Group(); q.add(schlauch([[0, -0.03, 0], [0, 0.08, 0], [0, 0.2, 0]], (u) => 0.026 + 0.024 * u, L('#ff4a3d'), { n: 14, s: 20 })); const b = ball(0.034, L('#ff4a3d'), 20); b.position.y = -0.105; q.add(b); return [q]; },
    fragezeichen: () => { const q = new THREE.Group(), m = L('#ffc928'); q.add(schlauch([[-0.075, 0.13, 0], [-0.05, 0.195, 0], [0.02, 0.215, 0], [0.078, 0.165, 0], [0.055, 0.1, 0], [0.004, 0.05, 0], [0, -0.01, 0]], 0.028, m, { n: 36, s: 16 })); const b = ball(0.034, m, 20); b.position.y = -0.09; q.add(b); return [q]; },
    herzen: () => [0, 1, 2].map(() => platte(Array.from({ length: 40 }, (_, i) => { const a = i / 40 * 2 * PI; return [0.0045 * 16 * Math.sin(a) ** 3, 0.0045 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))]; }), 0.035, L('#ff3565'))), sterne: () => [0, 1, 2, 3].map(() => platte(Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 0.034 : 0.07, a = PI / 2 + i * PI / 5; return [Math.cos(a) * r, Math.sin(a) * r]; }), 0.03, L('#ffcf33', { leuchten: 0.3 }))),
    zzz: () => [0, 1, 2].map(() => schlauch([[-0.06, 0.07, 0], [0.0, 0.07, 0], [0.058, 0.07, 0], [0.05, 0.055, 0], [-0.05, -0.055, 0], [-0.058, -0.07, 0], [0, -0.07, 0], [0.06, -0.07, 0]], 0.018, L('#a9d8ff'), { n: 50, s: 12 })), gluehbirne: () => { const q = new THREE.Group(); const b = dreh([[0, 0.2], [0.07, 0.185], [0.1, 0.12], [0.085, 0.05], [0.045, -0.01], [0.042, -0.04]], stoff('#fff0a0', { rau: 0.08, lack: 1, leuchten: 0.9 }), 32, 24); b.castShadow = false; q.add(b); const c = stoff('#c9ced8', { metall: 1, rau: 0.25, spiegel: 1.1 }); for (let i = 0; i < 3; i++) { const r = ring(0.04, 0.012, c, 28, 8); r.rotation.x = PI / 2; r.position.y = -0.05 - i * 0.02; q.add(r); } return [q]; } };
  const wege = { zzz: (s, i, t, a) => { const u = (t * 0.55 + i / 3) % 1; s.position.set(0.12 + u * 0.28, u * 0.45, 0); s.scale.setScalar(Math.max(0.01, (0.65 + 0.75 * u) * Math.min(1, Math.sin(PI * u) * 2.2) * a)); s.rotation.set(0, 0.35, 0.12 * Math.sin(t * 2 + i)); }, herzen: (s, i, t, a) => { const w = t * 2.2 + i * 2.094; s.position.set(Math.cos(w) * 0.32, 0.05 + 0.06 * Math.sin(t * 5 + i), Math.sin(w) * 0.32); s.scale.setScalar(Math.max(0.01, a * (1 + 0.14 * Math.sin(t * 8 + i)))); s.rotation.y = 0.5 * Math.sin(t * 2 + i); }, sterne: (s, i, t, a) => { const w = t * 4 + i * PI / 2; s.position.set(Math.cos(w) * 0.36, -0.12, Math.sin(w) * 0.36); s.scale.setScalar(Math.max(0.01, a)); s.rotation.set(0, t * 3 + i, 0); }, wut: (s, i, t, a) => { s.position.set(0.24, 0.02, 0.12); s.scale.setScalar(Math.max(0.01, a * (0.8 + 0.22 * Math.abs(Math.sin(t * 9))))); }, ausrufezeichen: (s, i, t, a) => { s.position.set(0, 0.05 + 0.03 * Math.sin(t * 12), 0); s.scale.setScalar(Math.max(0.01, a)); s.rotation.z = 0.08 * Math.sin(t * 9); }, sonst: (s, i, t, a) => { s.position.set(0, 0.05 + 0.04 * Math.sin(t * 3), 0); s.scale.setScalar(Math.max(0.01, a)); s.rotation.y = 0.4 * Math.sin(t * 2.4); } };
  g.scale.setScalar(k); return { gruppe: g, zeige(P, t) { const w = new Map(); if (P.symbol) w.set(P.symbol, 1 - (P.symbol_k || 0)); if (P.symbol_b) w.set(P.symbol_b, (w.get(P.symbol_b) || 0) + P.symbol_k); for (const [n, q] of fertig) if (!w.has(n)) q.forEach((s) => { s.visible = false; }); for (const [n, a] of w) { if (!bau[n]) continue; if (!fertig.has(n)) { const q = bau[n](); q.forEach((s) => { s.traverse((x) => { x.castShadow = false; }); g.add(s); }); fertig.set(n, q); } fertig.get(n).forEach((s, i) => { s.visible = a > 0.02; (wege[n] || wege.sonst)(s, i, t, a); }); } } };
}
