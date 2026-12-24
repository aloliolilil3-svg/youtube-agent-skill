// Bühnen-Teile für Lebenstipp 111: lebens_spruecharm (Sprüharm mit Wasserstrahlen) und lebens_tellerstapel (Korb mit Tellern).
import { registriereRequisit } from '../registry.js';
import * as THREE from 'three';
import { stoff, weich, ball, kapsel, dreh } from '../bibliothek/lebens_studio.js';
const PI = Math.PI;
registriereRequisit({
  name: 'lebens_spruecharm', aliase: ['spray_arm'], beschreibung: 'Sprüharm der Spülmaschine (3.2 m breit, Nabe unten) mit Düsen. oeffnen = er dreht sich und sprüht Wasser nach oben; „klemmt“ = er zuckt nur hin und her und sprüht kaum.', art: 'deko', grundflaeche: [3.2, 3.2], blockiert: false,
  parameter: { farbe: { typ: 'farbe', standard: '#5a6d8c', beschreibung: 'Arm' }, klemmt: { typ: 'bool', standard: false, beschreibung: 'blockiert' }, tempo: { typ: 'zahl', min: 0.2, max: 12, standard: 4, beschreibung: 'Drehtempo' }, offen: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: '0 steht, 1 sprüht voll' } },
  baue(ctx, o) {
    const g = new THREE.Group(), a = new THREE.Group(), m = stoff(o.farbe || '#5a6d8c', { rau: 0.2, lack: 1 }), me = stoff('#c9d2de', { rau: 0.2, metall: 0.7 }), wa = stoff('#8fdcff', { rau: 0.05, lack: 1, deck: 0.7, leuchten: 0.12 }); g.add(a);
    const n = dreh([[0.001, 0.62], [0.22, 0.6], [0.3, 0.5], [0.24, 0.2], [0.34, 0]].reverse(), me, 40); g.add(n); a.position.y = 0.5; const b = weich(3.2, 0.24, 0.5, m, 0.9, 0.6, 44); a.add(b); const k = ball(0.32, m, 30); k.scale.y = 0.6; a.add(k); const J = [], T = [];
    for (let i = 0; i < 8; i++) { const x = (i - 3.5) * 0.4, d = ball(0.055, stoff('#1b2433', { rau: 0.8 }), 14); d.position.set(x, 0.12, 0.06); d.scale.y = 0.4; a.add(d); const s = kapsel(0.035, 1, wa); s.castShadow = false; s.position.set(x, 0.65, 0.06); a.add(s); J.push([s, i]); }
    for (let i = 0; i < 30; i++) { const q = ball(0.05, wa, 12); q.castShadow = false; g.add(q); T.push([q, i]); }
    let off = o.offen || 0, zt = 0; g.userData.offen_standard = off; const st = () => { const t = zt, z = o.klemmt; a.rotation.y = z ? 0.5 + 0.1 * Math.sin(t * 22) * off : t * (o.tempo ?? 4) * off; J.forEach(([s, i]) => { const h = off * (z ? 0.25 : 1) * (1.2 + 0.25 * Math.sin(t * 13 + i * 2)); s.visible = off > 0.05; s.scale.y = Math.max(0.01, h); s.position.y = 0.14 + h * 0.55; }); T.forEach(([q, i]) => { const u = (t * 1.3 + i * 0.137) % 1, w = i * 2.4 + a.rotation.y, r = 0.3 + 1.3 * ((i * 0.37) % 1); q.visible = off > 0.1 && (!z || i % 4 === 0); q.position.set(Math.cos(w) * r * (1 + u * 0.4), 0.6 + (z ? 0.7 : 2.6) * u * (1.6 - u) , Math.sin(w) * r * (1 + u * 0.4)); q.scale.setScalar((0.5 + ((i * 7) % 3) * 0.35) * off + 0.01); }); };
    g.userData.oeffnen = (x) => { off = x; st(); }; g.userData.animiere = (t) => { zt = t; st(); }; g.userData.animiere(0); return g;
  },
});
registriereRequisit({
  name: 'lebens_tellerstapel', aliase: ['plate_rack'], beschreibung: 'Unterer Korb mit Tellern (3.4 m breit). „richtung“ mitte = die Teller schauen zur Mitte, sonst alle durcheinander. oeffnen = Teller drehen sich zur Mitte. „schmutz“ = Reste auf den Tellern.', art: 'deko', grundflaeche: [3.6, 2.2], blockiert: false,
  parameter: { schmutz: { typ: 'bool', standard: false, beschreibung: 'Reste auf den Tellern' }, offen: { typ: 'zahl', min: 0, max: 1, standard: 1, beschreibung: '0 durcheinander, 1 zur Mitte' } },
  baue(ctx, o) {
    const g = new THREE.Group(), d = stoff('#7f93b0', { rau: 0.3, lack: 0.8 }), w = stoff('#ffffff', { rau: 0.08, lack: 1, lackrau: 0.04 }), r = ['#4f9df0', '#ff7f6a', '#ffc53d'].map((c) => stoff(c, { rau: 0.15, lack: 1 })), so = stoff('#d8431f', { rau: 0.12, lack: 1 }), er = stoff('#6fc04a', { rau: 0.3 }), P = [];
    for (const z of [-1, 1]) for (const y of [0.1, 0.7]) { const q = kapsel(0.04, 3.5, d); q.rotation.z = PI / 2; q.position.set(0, y, z); g.add(q); } for (let i = -6; i <= 6; i++) { const q = kapsel(0.028, 1.95, d); q.rotation.x = PI / 2; q.position.set(i * 0.28, 0.1, 0); g.add(q); for (const z of [-1, 1]) { const v = kapsel(0.028, 0.55, d); v.position.set(i * 0.28, 0.4, z); g.add(v); } } for (const s of [-1, 1]) for (const y of [0.1, 0.7]) { const q = kapsel(0.04, 1.95, d); q.rotation.x = PI / 2; q.position.set(s * 1.78, y, 0); g.add(q); }
    for (let i = 0; i < 6; i++) { const s = i < 3 ? -1 : 1, n = i % 3, p = new THREE.Group(), t = dreh([[0.001, -0.06], [0.5, -0.05], [0.8, 0.07], [0.82, 0.1], [0.79, 0.115], [0.5, 0.015], [0.001, 0.012]].map((q) => q), w, 56); t.rotation.x = PI / 2; p.add(t); const k = new THREE.Mesh(new THREE.TorusGeometry(0.71, 0.018, 10, 56), r[n]); k.position.z = 0.075; p.add(k); if (o.schmutz) for (let j = 0; j < 7; j++) { const b = ball(0.07 + 0.03 * (j % 3), j % 3 ? so : er, 16), u = j * 2.2 + i; b.position.set(Math.cos(u) * 0.35, Math.sin(u) * 0.35, 0.04); b.scale.z = 0.4; p.add(b); } p.position.set(s * (0.62 + n * 0.46), 0.92, 0); g.add(p); P.push([p, s, n, i]); }
    let off = o.offen ?? 1; const st = () => P.forEach(([p, s, n, i]) => { const soll = -s * 1.15, wirr = [2.2, -0.4, 1.4, -2.0, 0.5, -1.2][i]; p.rotation.y = wirr + (soll - wirr) * off; }); g.userData.offen_standard = off; g.userData.oeffnen = (x) => { off = x; st(); }; st(); return g;
  },
});
