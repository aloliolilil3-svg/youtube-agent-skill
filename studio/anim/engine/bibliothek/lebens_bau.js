// Glatte Fassung der Bau-Helfer (gleiche Aufrufe wie bau.js) für die Lebenstipps: jede Kante rund, Kugeln und Zylinder
// fein, Materialien mit Studio-Spiegelung und Klarlack. Damit sieht nichts mehr nach Klötzchen aus.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import * as BAU from '../bau.js';
import { stoff } from './lebens_studio.js';
export * from '../bau.js';
const geos = new Map(), geo = (k, f) => { if (!geos.has(k)) geos.set(k, f()); return geos.get(k); };
export function material(f, o = {}) {
  if (o.nebel === false || o.tonemap === false || o.seite === 'hinten' || o.alphaTest) return BAU.material(f, o);
  const rau = o.rau ?? (o.glanz != null ? 1 - o.glanz : 0.6), m = stoff(o.leuchten && o.leucht_farbe ? f : f, { rau: Math.min(0.92, rau), metall: o.metall, lack: rau < 0.42 && !o.metall ? 0.7 : rau < 0.62 && !o.metall ? 0.3 : 0, samt: rau > 0.85 && !o.map ? 0.35 : 0, map: o.map, leuchten: o.leuchten, deck: o.deckkraft ?? (o.transparent ? 1 : null), seite: o.seite, spiegel: o.metall ? 1 : 0.5, eigen: o.eigen || !!o.leucht_farbe });
  if (o.leuchten && o.leucht_farbe) m.emissive = BAU.farbe(o.leucht_farbe); return m;
}
const netz = (g, m, o) => { const q = new THREE.Mesh(g, m); q.castShadow = o.schatten !== false; q.receiveShadow = o.empfaengt !== false; if (o.pos) q.position.set(...o.pos); if (o.rot) q.rotation.set(...o.rot); if (o.name) q.name = o.name; return q; };
export function kiste(b, h, t, f, o = {}) {
  const k = Math.min(b, h, t), r = Math.min(k * 0.499, o.scharf ? k * 0.08 : Math.max((o.rund ?? 0) * 1.7, k * 0.24)); return netz(geo(`k|${b}|${h}|${t}|${r}`, () => new RoundedBoxGeometry(b, h, t, Math.max(b, h, t) < 0.12 ? 2 : Math.max(b, h, t) < 0.6 ? 4 : 6, r)), o.material || material(f, o), o);
}
export const klotz = (b, h, t, f, pos = [0, 0, 0], o = {}) => kiste(b, h, t, f, { ...o, pos: [pos[0], pos[1] + h / 2, pos[2]] });
export function zylinder(ro, ru, h, f, o = {}) {
  const r = Math.min(h * 0.3, Math.max(ro, ru) * 0.14), n = Math.max(ro, ru) < 0.05 ? 20 : 56; return netz(geo(`z|${ro}|${ru}|${h}`, () => {
    const p = [[0, -h / 2]], ecke = (R, y, s) => { const q = Math.min(r, R); for (let i = 0; i <= 5; i++) { const w = i / 5 * PI / 2; p.push(s < 0 ? [R - q + q * Math.sin(w), y + r - r * Math.cos(w)] : [R - q + q * Math.cos(w), y - r + r * Math.sin(w)]); } }; ecke(ru, -h / 2, -1); ecke(ro, h / 2, 1); p.push([0, h / 2]); return new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(Math.max(0, x), y)), n);
  }), o.material || material(f, o), o);
}
const PI = Math.PI;
export function kugel(r, f, o = {}) { const n = r < 0.06 ? 16 : r < 0.3 ? 28 : 44; return netz(geo(`q|${r}`, () => new THREE.SphereGeometry(r, n, Math.round(n * 0.7))), o.material || material(f, o), o); }
export function torus(r, d, f, o = {}) { return netz(geo(`t|${r}|${d}`, () => new THREE.TorusGeometry(r, d, 16, 56)), o.material || material(f, o), o); }
export function ebene(b, h, f, o = {}) { return netz(geo(`e|${b}|${h}`, () => new THREE.PlaneGeometry(b, h)), o.material || material(f, o), { schatten: false, ...o }); }
export const BAU3 = { ...BAU, material, kiste, klotz, zylinder, kugel, torus, ebene };
