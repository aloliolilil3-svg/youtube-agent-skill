import * as THREE from 'three';
import { stoff, weich, ball, kapsel, ring, dreh, tafel } from '../bibliothek/lebens_studio.js';
import { registriereOrt } from '../registry.js';
import { punktlicht } from '../bibliothek/teile.js';
// Ort „in der Spülmaschine“ (Lebenstipp 111).
registriereOrt({
  name: 'lebens_spuelraum', aliase: ['inside_dishwasher'], art: 'innen', standard_licht: 'lebens_studio', schatten_radius: 7, sonne_drehung: 0,
  beschreibung: 'Im Inneren der Spülmaschine (Ding-Welt): Edelstahl-Wände, oben ein Korb mit Gläsern, Boden mit Mulde; „filter“ = blauer Filter-Deckel mit Griff in der Mitte (Spot „filter“), „loch“ = Filter ist raus, dunkles Loch mit Schleim. „nass“ = Tropfen an den Wänden, „dunkel“ = Tür fast zu.',
  vorschau: { ansicht: 'totale', spots: ['mitte'] },
  parameter: { filter: { typ: 'bool', standard: false, beschreibung: 'Filter-Deckel sichtbar' }, loch: { typ: 'bool', standard: false, beschreibung: 'offenes Filter-Loch' }, nass: { typ: 'bool', standard: false, beschreibung: 'Tropfen' }, dunkel: { typ: 'bool', standard: false, beschreibung: 'dunkel' } },
  spots: { mitte: { pos: [0, 0, 0.6], richtung: 0, haltung: 'stehen', beschreibung: 'Mitte' }, filter: { pos: [0, 0, 0], richtung: 0, haltung: 'stehen', beschreibung: 'auf dem Filter' }, links: { pos: [-0.7, 0, 0.6], richtung: 10, haltung: 'stehen', beschreibung: 'links' }, rechts: { pos: [0.7, 0, 0.6], richtung: -10, haltung: 'stehen', beschreibung: 'rechts' } },
  ansichten: { totale: { pos: [0, 1.5, 6.4], blick: [0, 1.2, 0], fov: 46, beschreibung: 'von der Tür hinein' } },
  baue(ctx, o) {
    const w = new THREE.Group(), add = (m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); w.add(m); return m; }, n = o.dunkel ? 0.5 : 1, f = (c) => '#' + new THREE.Color(c).multiplyScalar(n).getHexString();
    const st = stoff(f('#b9c6d4'), { rau: 0.32, metall: 0.35, spiegel: 0.9 }), s2 = stoff(f('#a3b2c3'), { rau: 0.36, metall: 0.35 }), bl = stoff(f('#3f8fe0'), { rau: 0.2, lack: 1 }), dr = stoff(f('#7f93b0'), { rau: 0.3, lack: 0.8 }), gl = stoff('#dff4ff', { rau: 0.04, lack: 1, deck: 0.45, spiegel: 1.4 }), du = stoff('#10160c', { rau: 0.9 }), sl = stoff('#7f8f2f', { rau: 0.08, lack: 1 }), tr = stoff('#bfeaff', { rau: 0.03, lack: 1, deck: 0.8 });
    add(tafel(7.2, 6.4, 0.4, 0.15, st), 0, 2.8, -3.2); for (const s of [-1, 1]) { add(tafel(0.4, 6.4, 11, 0.15, st), s * 3.0, 2.8, 2.0); for (let i = 0; i < 3; i++) add(weich(0.24, 0.24, 10.5, s2, 0.8, 0.8, 24), s * 2.78, 1.2 + i * 1.4, 2.0); } for (let i = -2; i <= 2; i++) add(weich(0.2, 4.6, 0.2, s2, 0.8, 0.8, 24), i * 1.05, 2.8, -2.98); add(tafel(7, 0.4, 11, 0.15, st), 0, 6.0, 2.0);
    const bo = add(tafel(6.4, 0.3, 11, 0.1, s2), 0, -0.16, 2.0); void bo; for (const r of [1.5, 1.15]) { const q = add(ring(r, 0.05, st, 64, 12), 0, 0.0, 0); q.rotation.x = Math.PI / 2; }
    if (o.filter) { add(dreh([[0.001, 0.12], [0.7, 0.12], [0.85, 0.07], [0.9, 0]].reverse(), bl, 56), 0, 0, 0); add(weich(1.0, 0.36, 0.24, bl, 0.7, 0.7, 30), 0, 0.26, 0); for (let i = 0; i < 12; i++) { const u = i / 12 * 2 * Math.PI, q = add(ball(0.045, du, 12), Math.cos(u) * 0.72, 0.115, Math.sin(u) * 0.72); q.scale.y = 0.3; } }
    if (o.loch) { const q = add(weich(1.7, 0.08, 1.7, du, 1, 1, 48), 0, 0.02, 0); q.castShadow = false; for (let i = 0; i < 12; i++) { const u = i / 12 * 2 * Math.PI; add(ball(0.16 + 0.07 * ((i * 5) % 3), sl, 22), Math.cos(u) * 0.92, 0.02, Math.sin(u) * 0.92).scale.y = 0.5; } }
    for (const z of [-1.9, 0.4]) { const q = add(kapsel(0.045, 5.4, dr), 0, 3.6, z); q.rotation.z = Math.PI / 2; } for (let i = -6; i <= 6; i++) { const q = add(kapsel(0.03, 2.3, dr), i * 0.42, 3.6, -0.75); q.rotation.x = Math.PI / 2; } for (let i = 0; i < 5; i++) add(dreh([[0.3, 0], [0.27, 0.5], [0.24, 0.92], [0.001, 0.94]], gl, 36), -1.9 + i * 0.95, 3.66, -0.9).castShadow = false;
    if (o.nass) for (let i = 0; i < 46; i++) { const a = (i * 0.618) % 1, b = (i * 0.414) % 1; const q = add(ball(0.05 + 0.03 * (i % 3), tr, 14), i % 3 ? (i % 2 ? 1 : -1) * 2.77 : -2.6 + a * 5.2, 0.5 + b * 4.6, i % 3 ? -2.5 + a * 6 : -2.96); q.scale.y = 1.3; q.castShadow = false; }
    punktlicht(ctx, w, [0, 3.3, 3.8], { farbe: '#eef6ff', basis: o.dunkel ? 1.2 : 3.0, weite: 16, abfall: 1.0 }); return w;
  },
});
