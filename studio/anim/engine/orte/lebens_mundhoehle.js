import * as THREE from 'three';
import { stoff, weich, schlauch, ball, STRUKTUR } from '../bibliothek/lebens_studio.js';
import { registriereOrt } from '../registry.js';
import { punktlicht } from '../bibliothek/teile.js';
// Ort „im Mund“ (Lebenstipp 109).
registriereOrt({
  name: 'lebens_mundhoehle', aliase: ['inside_mouth'], art: 'innen', standard_licht: 'lebens_studio', schatten_radius: 7, sonne_drehung: 0,
  beschreibung: 'Im Mund (Ding-Welt): Zunge als weicher Boden (y 0), links, rechts und hinten Backenzähne auf Zahnfleisch, dahinter der dunkle Rachen mit Zäpfchen, oben die obere Zahnreihe. „schutz“ = Zähne tragen die schimmernde Zahnpasta-Schicht, „nacht“ = Mund fast zu, dunkel.',
  vorschau: { ansicht: 'totale', spots: ['mitte'] },
  parameter: { schutz: { typ: 'bool', standard: false, beschreibung: 'Schutzschicht auf den Zähnen' }, flecken: { typ: 'bool', standard: false, beschreibung: 'braune Flecken' }, nacht: { typ: 'bool', standard: false, beschreibung: 'dunkel' } },
  spots: { mitte: { pos: [0, 0, 0.6], richtung: 0, haltung: 'stehen', beschreibung: 'auf der Zunge' }, links: { pos: [-0.7, 0, 0.5], richtung: 10, haltung: 'stehen', beschreibung: 'links' }, rechts: { pos: [0.7, 0, 0.5], richtung: -10, haltung: 'stehen', beschreibung: 'rechts' } },
  ansichten: { totale: { pos: [0, 1.4, 6.0], blick: [0, 1.0, 0], fov: 44, beschreibung: 'von den Lippen hinein' } },
  baue(ctx, o) {
    const w = new THREE.Group(), add = (m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); w.add(m); return m; }, n = o.nacht ? 0.55 : 1, f = (c) => '#' + new THREE.Color(c).multiplyScalar(n).getHexString();
    const fl = stoff(f('#e2586f'), { rau: 0.35, lack: 0.6 }), za = stoff(f('#ff8fa3'), { rau: 0.2, lack: 1 }), zu = stoff(f('#f77f92'), { rau: 0.55, lack: 0.4, bump: STRUKTUR.buerste(5, 5), bumpk: 1.4 }), wz = stoff(f('#fbfaf4'), { rau: 0.1, lack: 1, lackrau: 0.05 }), dk = stoff(f('#7a1f36'), { rau: 0.8 }), s = stoff('#7fe9ff', { rau: 0.05, lack: 1, deck: 0.4, leuchten: 0.22 }), br = stoff('#6b4423', { rau: 0.8 });
    const hoehle = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), fl.clone()); hoehle.material.side = THREE.BackSide; hoehle.scale.set(5.2, 5.4, 6.6); hoehle.receiveShadow = true; add(hoehle, 0, 1.6, 1.4);
    add(weich(4.6, 1.0, 9, zu, 0.7, 0.6, 50), 0, -0.5, 1.4); add(schlauch([[0, 0.012, -2.6], [0, 0.012, 1], [0, 0.012, 5]], 0.03, stoff(f('#d95a72'), { rau: 0.6 }), { n: 20, s: 8 }));
    add(weich(3.4, 4.0, 0.8, dk, 0.9, 1, 40), 0, 1.7, -4.55); add(weich(0.42, 1.3, 0.42, za, 0.9, 0.9, 26), 0, 3.35, -3.7); add(ball(0.33, za, 26), 0, 2.75, -3.7);
    for (const q of [-1, 1]) add(weich(1.5, 4.2, 1.0, fl, 0.7, 0.8, 34), q * 1.95, 1.7, -4.0);
    const zahn = (x, y, z, dr, oben, i) => { const g = new THREE.Group(), q = weich(1.0, 1.35, 0.95, wz, 0.6, 0.7, 34); q.position.y = 0.62; g.add(q); for (const a of [-1, 1]) for (const b of [-1, 1]) { const k = ball(0.22, wz, 22); k.position.set(a * 0.22, 1.2, b * 0.2); k.scale.y = 0.7; g.add(k); } const zf = ball(0.62, za, 26); zf.scale.set(1.05, 0.62, 1.0); g.add(zf); if (o.schutz) { const u = weich(1.1, 1.62, 1.05, s, 0.65, 0.75, 30); u.castShadow = false; u.position.y = 0.7; g.add(u); } if (o.flecken && i % 2 === 0) { const b = ball(0.16, br, 18); b.position.set(0.12, 0.85, 0.44); b.scale.set(1.2, 0.8, 0.5); g.add(b); } g.position.set(x, y, z); g.rotation.y = dr; if (oben) g.rotation.x = Math.PI; w.add(g); };
    for (let i = 0; i < 5; i++) for (const q of [-1, 1]) { const z = -2.9 + i * 1.1, x = q * (1.75 + 0.33 * Math.sqrt(i)); zahn(x, 0.05, z, -q * 0.9, false, i + (q > 0 ? 1 : 0)); zahn(x, 4.7, z, q * 0.9, true, i + 1); }
    for (const q of [-1, 1]) { add(weich(0.9, 0.7, 7, za, 0.7, 0.7, 34), q * 2.55, 0.0, -0.4); add(weich(0.9, 0.7, 7, za, 0.7, 0.7, 34), q * 2.55, 4.85, -0.4); }
    punktlicht(ctx, w, [0, 3.4, 3.6], { farbe: '#fff0ea', basis: o.nacht ? 1.4 : 3.4, weite: 16, abfall: 1.0 }); return w;
  },
});
