import * as THREE from 'three';
import { stoff, weich, ball, ring, dreh, tafel } from '../bibliothek/lebens_studio.js';
import { registriereOrt } from '../registry.js';
import { punktlicht } from '../bibliothek/teile.js';
// Ort „in der Mikrowelle“ (Lebenstipp 116).
registriereOrt({
  name: 'lebens_mikrowelle_innen', aliase: ['inside_microwave'], art: 'innen', standard_licht: 'lebens_studio', schatten_radius: 7, sonne_drehung: 0,
  beschreibung: 'Im Inneren der Mikrowelle (Ding-Welt): helle runde Wände, rechts die Lampe hinter einem Lochgitter, unten ein großer Glas-Drehteller. „an“ = warmes Licht und der Teller dreht sich.',
  vorschau: { ansicht: 'totale', spots: ['mitte'] },
  parameter: { an: { typ: 'bool', standard: true, beschreibung: 'läuft (warmes Licht, Teller dreht)' } },
  spots: { mitte: { pos: [0, 0.12, 0.4], richtung: 0, haltung: 'stehen', beschreibung: 'Mitte des Drehtellers' }, links: { pos: [-0.8, 0.12, 0.6], richtung: 10, haltung: 'stehen', beschreibung: 'links' }, rechts: { pos: [0.8, 0.12, 0.6], richtung: -10, haltung: 'stehen', beschreibung: 'rechts' } },
  ansichten: { totale: { pos: [0, 1.7, 7], blick: [0, 1.3, 0], fov: 46, beschreibung: 'von der Tür hinein' } },
  baue(ctx, o) {
    const w = new THREE.Group(), add = (m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); w.add(m); return m; }, st = stoff(o.an ? '#f2dcc0' : '#8b98ad', { rau: 0.4, lack: 0.4 }), s2 = stoff(o.an ? '#e4c49c' : '#76849b', { rau: 0.5 }), gl = stoff('#dff4ff', { rau: 0.04, lack: 1, deck: 0.55, spiegel: 1.4 }), du = stoff(o.an ? '#b98a5a' : '#4a566c', { rau: 0.8 }), la = stoff('#fff0c0', { rau: 0.4, leuchten: o.an ? 1.1 : 0.05 });
    add(tafel(7.2, 6.4, 0.4, 0.4, st), 0, 2.8, -3.0); for (const s of [-1, 1]) add(tafel(0.4, 6.4, 11, 0.15, st), s * 3.0, 2.8, 2.0); add(tafel(7, 0.4, 11, 0.15, st), 0, 5.6, 2.0); add(tafel(6.4, 0.3, 11, 0.1, s2), 0, -0.16, 2.0); for (const s of [-1, 1]) add(weich(0.7, 6, 0.7, st, 0.9, 0.9, 30), s * 2.75, 2.8, -2.75);
    add(weich(1.9, 1.9, 0.1, la, 0.25, 0.3, 30), 1.3, 3.3, -2.8); for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) { const q = add(ball(0.075, du, 12), 1.3 + (i - 3) * 0.25, 3.3 + (j - 3) * 0.25, -2.74); q.scale.z = 0.3; }
    const T = new THREE.Group(); T.position.set(0, 0, 0.4); w.add(T); const te = dreh([[0.001, 0.0], [2.0, 0.0], [2.25, 0.12], [2.2, 0.15], [1.95, 0.06], [0.001, 0.06]], gl, 72); T.add(te); for (const r of [0.8, 1.5]) { const q = ring(r, 0.03, gl, 64, 8); q.rotation.x = Math.PI / 2; q.position.y = 0.07; T.add(q); } for (let i = 0; i < 10; i++) { const u = i / 10 * 2 * Math.PI, q = weich(0.5, 0.04, 0.09, gl, 0.8, 0.8, 16); q.position.set(Math.cos(u) * 1.75, 0.09, Math.sin(u) * 1.75); q.rotation.y = -u; T.add(q); }
    punktlicht(ctx, w, [1.0, 3.6, 2.6], { farbe: o.an ? '#ffd9a0' : '#a8c0e8', basis: o.an ? 3.0 : 1.4, weite: 16, abfall: 1.0 }); w.userData.animiere = (t) => { T.rotation.y = o.an ? t * 1.6 : 0; }; return w;
  },
});
