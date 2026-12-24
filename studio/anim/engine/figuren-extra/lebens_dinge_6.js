// Sprechende Dinge, Teil 6 (Lebenstipp 105 „Obst-Krimi“): ding_banane (mit Detektiv-Hut) und ding_frucht (Avocado, Kiwi, Apfel, Tomate, frisch oder matschig).
import { hex, hellig } from '../farben.js';
import { stoff, weich, ball, ring, schlauch, netz, flaeche, naht, kugelflaeche, sanft } from '../bibliothek/lebens_studio.js';
import { ding, F, Z, J, rnd } from './lebens_dinge.js';
import * as THREE from 'three';
const PI = Math.PI, W = (werte, standard, beschreibung) => ({ typ: 'wahl', werte, standard, beschreibung });
const mische = (a, b, k) => `#${new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString()}`;

// ---------------------------------------------------------------- Banane: Sichel im Stehen, Spitzen nach rechts gebogen
const BH = 1.24, mitteX = (v) => 0.36 * (2 * v - 1) ** 2 - 0.03, radius = (v) => 0.235 * (0.2 + 0.8 * Math.max(0, Math.sin(PI * Math.min(1, Math.max(0, v)))) ** 0.55);
const punkt = (u, v, plus = 0) => { const w = u * 2 * PI, r = (radius(v) + plus) * (1 + 0.028 * Math.cos(5 * w)), nx = 0.36 * 4 * (2 * v - 1) / BH, l = Math.hypot(1, nx); return [mitteX(v) + Math.sin(w) * r / l, 0.02 + v * BH - Math.sin(w) * r * nx / l, Math.cos(w) * r]; };
ding('ding_banane', ['talking_banana'], 'Sprechende Banane (steht als Sichel, 1.25 m), Gesicht vorne in der Mitte. „hut“ = Detektiv-Hut, „flecken“ 0..1 = reif mit braunen Punkten, „schwarz“ 0..1 = Schale dunkel (aus dem Kühlschrank), „mantel“ = Detektiv-Kragen.', {
  farbe: F('#ffd62e', 'Schale'), hut: J(false, 'Detektiv-Hut'), hutfarbe: F('#7a5230', 'Farbe des Huts'), flecken: Z(0, 1, 0, 'braune Punkte'), schwarz: Z(0, 1, 0, 'dunkle Schale'), kragen: J(false, 'hochgestellter Mantelkragen'),
}, {
  ton: 0.35,
  gesicht: ({ a, g }) => { const f = mische(hex(a.farbe, '#ffd62e'), '#4a3018', 0.85 * (a.schwarz || 0)); return { haut: f, lid: hellig(f, -0.07), iris: '#3f8f4a', flaeche: (x) => (Math.sqrt(Math.max(0.0064, 0.0552 - (x / g) ** 2)) - 0.235) * g, augen: { x: 0.098 * g, y: 0.075 * g, r: 0.082 * g }, mund: { y: -0.095 * g, g: 1.1 } }; },
  geometrie: (g) => ({ b: 0.5 * g, h: BH * g, t: 0.47 * g, gb: 0.42 * g, gh: 0.42 * g, gy: 0.7 * g, gz: 0.236 * g, armY: 0.5 * g, armL: 0.38 * g, beinX: 0.1 * g }),
  baue({ g, a, add, gr, koerper, eigen }) {
    const f = mische(hex(a.farbe, '#ffd62e'), '#4a3018', 0.85 * (a.schwarz || 0)), m = eigen(f, { rau: 0.42, lack: 0.35, spiegel: 0.55 });
    const q = netz(flaeche(60, 70, (u, v) => punkt(u, v), { rund: true }), m); q.scale.setScalar(g); koerper.add(q);
    const dk = stoff('#5a3c1c', { rau: 0.8 }), gn = stoff(mische('#b9c23a', '#4a3018', a.schwarz || 0), { rau: 0.6 });
    const st = schlauch([[mitteX(0.985), 1.21, 0], [mitteX(1) + 0.05, 1.3, 0], [mitteX(1) + 0.12, 1.41, 0.01]].map((p) => p.map((x) => x * g)), 0.05 * g, gn, { n: 18, s: 14 }); koerper.add(st); add(weich(0.12 * g, 0.045 * g, 0.12 * g, dk, 0.6, 0.9, 20), (mitteX(1) + 0.122) * g, 1.42 * g, 0.01 * g).rotation.z = -0.5;
    add(ball(0.052 * g, dk, 16), mitteX(0) * g, 0.03 * g, 0);
    if (a.flecken > 0.01) for (let i = 0; i < 34; i++) { const u = rnd(i) , v = 0.1 + 0.8 * rnd(i + 40), w = u * 2 * PI; if (Math.cos(w) > 0.2 && v > 0.36 && v < 0.74 && Math.abs(Math.sin(w)) < 0.86) continue; const r = (0.012 + 0.03 * rnd(i + 80)) * a.flecken, o = add(weich(r * 2 * g, r * 2.6 * g, 0.012 * g, stoff('#6b431c', { rau: 0.7 }), 1, 1, 14)), p = punkt(u, v, 0.001); o.position.set(p[0] * g, p[1] * g, p[2] * g); o.rotation.y = w; }
    if (a.hut) { const hf = hex(a.hutfarbe, '#7a5230'), hm = stoff(hf, { rau: 0.85, samt: 0.6, samtfarbe: hellig(hf, 0.3), spiegel: 0.3 }), hu = gr(koerper, 0.13 * g, 1.09 * g, 0.02 * g); hu.rotation.z = -0.2; const kr = weich(0.86 * g, 0.05 * g, 0.74 * g, hm, 0.9, 1, 48); hu.add(kr); add(weich(0.5 * g, 0.36 * g, 0.46 * g, hm, 0.5, 0.9, 44), 0, 0.15 * g, 0, hu); add(weich(0.525 * g, 0.075 * g, 0.485 * g, stoff('#2b1c12', { rau: 0.5 }), 0.3, 0.9, 40), 0, 0.06 * g, 0, hu); const de = add(weich(0.13 * g, 0.05 * g, 0.36 * g, stoff(hellig(hf, -0.16), { rau: 0.9 }), 0.9, 0.9, 24), 0, 0.325 * g, 0.02 * g, hu); void de; }
    if (a.kragen) { const mk = stoff('#c9a26a', { rau: 0.85, samt: 0.4, seite: 'beide' }), geo2 = flaeche(48, 8, (u, v) => { const w = 0.55 + u * (2 * PI - 1.1), r = 0.27 + 0.07 * v, y = 0.36 + 0.2 * v * (0.75 + 0.25 * Math.abs(Math.sin(w / 2))); return [Math.sin(w) * r, y, Math.cos(w) * r]; }), k = netz(geo2, mk); k.scale.setScalar(g); koerper.add(k); }
    return {};
  },
});

// ---------------------------------------------------------------- Obst: vier Sorten, frisch → matschig
const SORTEN = {
  avocado: { farbe: '#4f7a32', matschfarbe: '#4a3a20', prof: (v) => { const w = v * PI; return [0.36 * Math.sin(w) ** 0.8 * (1.12 - 0.46 * sanft((v - 0.35) / 0.65)), 0.96 * (1 - Math.cos(w)) / 2]; }, gy: 0.4, r: 0.39, bump: 'noppen', iris: '#7a4a2a', gb: 0.62 },
  kiwi: { farbe: '#8d6a3a', matschfarbe: '#54401f', prof: (v) => { const w = v * PI; return [0.335 * Math.sin(w) ** 0.9, 0.74 * (1 - Math.cos(w)) / 2]; }, gy: 0.38, r: 0.345, bump: 'haar', iris: '#4f9a3a', gb: 0.56 },
  apfel: { farbe: '#e23a30', matschfarbe: '#6b3a20', prof: (v) => { const w = v * PI, d = 0.1 * Math.exp(-(((v - 1) / 0.12) ** 2)); return [0.42 * Math.sin(w) ** 0.72 * (0.9 + 0.14 * v), 0.78 * (1 - Math.cos(w)) / 2 - d]; }, gy: 0.42, r: 0.43, bump: null, iris: '#3f8f4a', gb: 0.64 },
  tomate: { farbe: '#ea3b2a', matschfarbe: '#7a2a1a', prof: (v) => { const w = v * PI, d = 0.05 * Math.exp(-(((v - 1) / 0.12) ** 2)); return [0.43 * Math.sin(w) ** 0.75, 0.7 * (1 - Math.cos(w)) / 2 - d]; }, gy: 0.37, r: 0.43, bump: null, iris: '#4a9be0', gb: 0.64 },
};
ding('ding_frucht', ['talking_fruit'], 'Sprechendes Obst: Avocado, Kiwi, Apfel oder Tomate. „matsch“ 0..1 = zusammengesackt, braun, mit Pfütze (liegt „tot“ da).', {
  sorte: W(['avocado', 'kiwi', 'apfel', 'tomate'], 'avocado', 'welche Frucht'), matsch: Z(0, 1, 0, 'matschig'), farbe: { typ: 'farbe', optional: true, beschreibung: 'eigene Farbe' }, fliegen: J(false, 'zwei Fliegen kreisen'),
}, {
  ton: 0.35,
  gesicht: ({ a, g }) => { const S = SORTEN[a.sorte] || SORTEN.avocado, f = mische(hex(a.farbe || S.farbe, S.farbe), S.matschfarbe, 0.8 * (a.matsch || 0)), k = 1 + 0.22 * (a.matsch || 0); return { haut: f, lid: hellig(f, -0.07), iris: S.iris, flaeche: kugelflaeche(S.r * k * g, 1), augen: { x: 0.12 * g, y: 0.06 * g, r: 0.09 * g }, mund: { y: -0.105 * g, g: 1.2 } }; },
  geometrie: (g, a) => { const S = SORTEN[a.sorte] || SORTEN.avocado, k = a.matsch || 0, h = S.prof(0.94)[1] * (1 - 0.36 * k); return { b: 2 * S.r * (1 + 0.22 * k) * g, h: h * g, t: 2 * S.r * (1 + 0.22 * k) * g, gb: S.gb * g, gh: 0.46 * g, gy: S.gy * (1 - 0.3 * k) * g, gz: S.r * (1 + 0.22 * k) * g * 0.99, armY: 0.4 * h * g, armL: 0.32 * g }; },
  baue({ g, a, add, gr, koerper, eigen, wurzel }) {
    const S = SORTEN[a.sorte] || SORTEN.avocado, k = a.matsch || 0, f = mische(hex(a.farbe || S.farbe, S.farbe), S.matschfarbe, 0.8 * k), haar = S.bump === 'haar', nop = S.bump === 'noppen';
    const m = eigen(f, haar ? { rau: 0.95, samt: 1, samtfarbe: hellig(f, 0.35), spiegel: 0.2 } : nop ? { rau: 0.5, lack: 0.35, spiegel: 0.6 } : { rau: 0.18, lack: 1, spiegel: 0.8 });
    const n = netz(flaeche(72, 48, (u, v) => { const w = u * 2 * PI, [r0, y0] = S.prof(v); let r = r0 * (1 + 0.22 * k * (1 + 0.5 * (1 - v))), y = y0 * (1 - 0.36 * k); if (nop) r *= 1 + 0.012 * Math.sin(w * 19 + v * 9) * Math.sin(v * 41) * (Math.cos(w) > 0.55 ? 0 : 1); if (k > 0) r *= 1 + 0.05 * k * Math.sin(w * 3 + 1) * Math.sin(v * PI) * (Math.cos(w) > 0.4 ? 0 : 1); return [Math.sin(w) * r, y, Math.cos(w) * r]; }, { rund: true }), m); n.scale.setScalar(g); koerper.add(n);
    const top = (S.prof(1)[1] * (1 - 0.36 * k)) * g, braun = stoff('#5b3d20', { rau: 0.85 });
    if (a.sorte === 'apfel') { const s = schlauch([[0, -0.03, 0], [0.02, 0.09, 0], [0.07, 0.2, 0]].map((p) => p.map((x) => x * g)), 0.026 * g, braun, { n: 14, s: 10 }); s.position.y = top; koerper.add(s); const b = add(weich(0.27 * g, 0.03 * g, 0.13 * g, stoff(k > 0.4 ? '#7a6a2a' : '#5fae3a', { rau: 0.5 }), 0.9, 0.9, 24), 0.19 * g, top + 0.16 * g, 0); b.rotation.z = 0.35; }
    else if (a.sorte === 'tomate') { const mb = stoff(k > 0.4 ? '#6a6a2a' : '#3f9a3f', { rau: 0.8 }), bl = gr(koerper, 0, top + 0.03 * g, 0); for (let i = 0; i < 6; i++) { const q = gr(bl); q.rotation.y = i * PI / 3; const b = weich(0.1 * g, 0.026 * g, 0.28 * g, mb, 0.9, 1, 20); b.position.z = 0.13 * g; b.rotation.x = 0.3 + 0.5 * k; q.add(b); } add(weich(0.06 * g, 0.15 * g, 0.06 * g, mb, 0.5, 0.9, 16), 0, 0.06 * g, 0, bl); }
    else add(weich(0.09 * g, 0.05 * g, 0.09 * g, braun, 0.7, 0.9, 18), 0, top, 0);
    if (k > 0.05) { const pf = stoff(mische(S.matschfarbe, a.sorte === 'tomate' ? '#c0301c' : a.sorte === 'kiwi' ? '#7f9a2f' : '#8a9a3a', 0.55), { rau: 0.12, lack: 1 }); for (const [x, z, r] of [[0, 0.1, 0.95], [0.5, 0.3, 0.42], [-0.52, 0.2, 0.36], [0.2, 0.55, 0.34]]) { const o = weich(r * k * g, 0.045 * g, r * 0.8 * k * g, pf, 0.9, 1, 30); o.position.set(x * k * g, 0.012 * g, z * k * g); wurzel.add(o); } }
    const fl = []; if (a.fliegen) for (let i = 0; i < 2; i++) { const q = new THREE.Group(); q.add(ball(0.028 * g, stoff('#1c1c22', { rau: 0.4 }), 12)); for (const s of [-1, 1]) { const w = weich(0.07 * g, 0.006 * g, 0.035 * g, stoff('#dfeaf5', { deck: 0.6 }), 1, 1, 12); w.position.set(s * 0.04 * g, 0.022 * g, 0); q.add(w); } wurzel.add(q); fl.push(q); }
    return { zeit(t) { fl.forEach((q, i) => { const w = t * (3.4 + i) + i * 3; q.position.set(Math.cos(w) * 0.5 * g, (0.75 + 0.14 * Math.sin(t * 5.3 + i * 2)) * g, 0.25 * g + Math.sin(w) * 0.35 * g); q.rotation.y = -w; }); } };
  },
});
void ring; void naht;
