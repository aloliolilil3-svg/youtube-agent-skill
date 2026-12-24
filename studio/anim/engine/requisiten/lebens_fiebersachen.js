// Bühnen-Teile für Lebenstipp 120 (Handy mit Fieber): lebens_thermometer, lebens_eisbeutel, lebens_autositz, lebens_messwand.
import { registriereRequisit } from '../registry.js';
import * as THREE from 'three';
import { stoff, weich, ball, kapsel, ring } from '../bibliothek/lebens_studio.js';
const Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung }), B = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung }), F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });
const klemm = (x) => Math.max(0, Math.min(1, x)), sanft = (k) => { const x = klemm(k); return x * x * (3 - 2 * x); };
const setz = (g, m, x, y, z) => { m.position.set(x, y, z); g.add(m); return m; };
registriereRequisit({ name: 'lebens_thermometer', aliase: ['fever_thermometer'], art: 'deko', grundflaeche: [0.6, 0.4], blockiert: false,
  beschreibung: 'Großes rundes Thermometer, 2.4 m hoch, Vorderseite +Z. oeffnen lässt die rote Säule steigen (0 blau/kalt, 1 rot bis oben).',
  parameter: { offen: Z(0, 1, 0, 'Stand am Anfang') },
  baue(ctx, o) {
    const g = new THREE.Group(), w = stoff('#ffffff', { rau: 0.3, lack: 0.8 }), d = stoff('#3b4256', { rau: 0.5 }), r = new THREE.MeshPhysicalMaterial({ color: '#ff3b30', emissive: '#ff3b30', emissiveIntensity: 0.25, roughness: 0.25, clearcoat: 1 }); setz(g, weich(0.56, 2.3, 0.24, w, 0.27, 0.2, 40), 0, 1.25, 0); setz(g, ball(0.4, w, 36), 0, 0.4, 0).scale.z = 0.62; setz(g, ball(0.28, r, 36), 0, 0.4, 0.12).scale.z = 0.7;
    setz(g, weich(0.2, 1.72, 0.06, stoff('#dfe5f0', { rau: 0.4 }), 0.09, 0.2, 20), 0, 1.36, 0.11); const s = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 1, 24), r); g.add(s); const k = ball(0.075, r, 20); g.add(k);
    for (let i = 0; i < 7; i++) setz(g, weich(i % 2 ? 0.07 : 0.12, 0.025, 0.03, d, 0.01, 0.1, 8), 0.19, 0.85 + i * 0.2, 0.12); const kalt = new THREE.Color('#3f9bff'), heiss = new THREE.Color('#ff2a20');
    const st = (v) => { const e = klemm(v), h = 0.2 + 1.45 * e; s.scale.y = h; s.position.set(0, 0.5 + h / 2, 0.14); k.position.set(0, 0.5 + h, 0.14); r.color.copy(kalt).lerp(heiss, sanft(e * 1.6)); r.emissive.copy(r.color); r.emissiveIntensity = 0.15 + 0.5 * e; }; g.userData.offen_standard = o.offen; g.userData.oeffnen = st; st(o.offen); return g; } });
registriereRequisit({ name: 'lebens_eisbeutel', aliase: ['ice_bag'], art: 'deko', grundflaeche: [1, 0.8], blockiert: false,
  beschreibung: 'Hellblauer Eisbeutel mit Schraubdeckel und Eiswürfeln darunter, etwa 1 m breit (Ursprung = Unterkante).',
  parameter: { farbe: F('#7cc8ff', 'Beutel') },
  baue(ctx, o) {
    const g = new THREE.Group(), m = stoff(o.farbe, { rau: 0.55, samt: 0.3 }), e = new THREE.MeshPhysicalMaterial({ color: '#e6f6ff', roughness: 0.08, transparent: true, opacity: 0.8, clearcoat: 1 }), w = stoff('#ffffff', { rau: 0.3, lack: 0.7 }); setz(g, ball(0.5, m, 40), 0, 0.3, 0).scale.set(1.05, 0.6, 0.85);
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, q = setz(g, ball(0.14, m, 20), Math.cos(a) * 0.36, 0.45, Math.sin(a) * 0.28); q.scale.set(1, 0.8, 1); } setz(g, new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.16, 30), w), 0, 0.64, 0); for (let i = 0; i < 5; i++) { const q = setz(g, weich(0.2, 0.2, 0.2, e, 0.04, 0.1, 14), -0.44 + i * 0.22, 0.08 + 0.05 * (i % 2), 0.36 + 0.05 * (i % 3)); q.rotation.set(i, i * 0.7, 0.3 * i); q.castShadow = false; } return g; } });
registriereRequisit({ name: 'lebens_autositz', aliase: ['hot_car_seat'], art: 'deko', grundflaeche: [5, 2.4], blockiert: false,
  beschreibung: 'Autositz von vorn (Sitzfläche y 0.72, z 0.2) mit Gurt, dahinter Rückfenster mit greller Sonne und Dachhimmel; breit genug als ganzer Hintergrund (7 m).',
  parameter: { farbe: F('#2f9fb0', 'Sitz'), innen: F('#e8c79a', 'Verkleidung'), gurt: B(true, 'Gurt') },
  baue(ctx, o) {
    const g = new THREE.Group(), m = stoff(o.farbe, { rau: 0.8, samt: 0.4 }), n = stoff('#e8a24a', { rau: 0.6 }), i = stoff(o.innen, { rau: 0.8 }), d = stoff('#2a2d38', { rau: 0.5 }), hi = new THREE.MeshBasicMaterial({ color: '#ffe9a8' }), so = new THREE.MeshBasicMaterial({ color: '#fffbe6' });
    setz(g, weich(9, 6.4, 0.2, i, 0.1, 0.05, 8), 0, 3, -1.7); setz(g, new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.5), hi), 0, 3.35, -1.56); const s = setz(g, new THREE.Mesh(new THREE.CircleGeometry(0.46, 40), so), 1.0, 3.5, -1.54); for (const y of [2.56, 4.14]) setz(g, weich(4.9, 0.16, 0.16, d, 0.07, 0.1, 14), 0, y, -1.5); for (const x of [-1, 1]) setz(g, weich(0.16, 1.7, 0.16, d, 0.07, 0.1, 14), x * 2.36, 3.35, -1.5);
    setz(g, weich(2.6, 0.72, 2.0, m, 0.3, 0.3, 40), 0, 0.36, -0.1); setz(g, weich(2.5, 2.1, 0.7, m, 0.32, 0.3, 44), 0, 1.6, -0.95); setz(g, weich(1.2, 0.62, 0.42, m, 0.24, 0.35, 34), 0, 2.86, -0.98); for (const x of [-0.72, 0.72]) setz(g, kapsel(0.03, 1.5, n), x, 1.6, -0.59); for (const x of [-1, 1]) setz(g, weich(1.9, 0.7, 2.0, m, 0.28, 0.3, 30), x * 2.45, 0.35, -0.1);
    if (o.gurt) { const q = setz(g, weich(0.17, 2.5, 0.05, d, 0.02, 0.05, 16), -0.95, 1.7, -0.52); q.rotation.z = -0.24; setz(g, weich(0.26, 0.32, 0.16, stoff('#d8392e', { rau: 0.4, lack: 0.6 }), 0.06, 0.2, 18), 1.12, 0.8, 0.25); } g.userData.s = s; return g; }, animiere(g, t) { g.userData.s.scale.setScalar(1 + 0.05 * Math.sin(t * 4)); } });
registriereRequisit({ name: 'lebens_messwand', aliase: ['lineup_wall'], art: 'deko', grundflaeche: [6, 0.3], blockiert: false,
  beschreibung: 'Wand für die Gegenüberstellung: helle Wand mit Größen-Strichen (alle 0.5 m) und einem Lichtkegel-Kreis am Boden; 7 m breit, Vorderseite z 0.',
  parameter: { farbe: F('#e9e2d2', 'Wand'), strich: F('#7c879e', 'Striche') },
  baue(ctx, o) {
    const g = new THREE.Group(), w = stoff(o.farbe, { rau: 0.85 }), d = stoff(o.strich, { rau: 0.7 }); setz(g, weich(9, 6, 0.2, w, 0.05, 0.05, 8), 0, 3, -0.12); for (let i = 1; i < 11; i++) { setz(g, weich(9, i % 2 ? 0.025 : 0.05, 0.03, d, 0.01, 0.05, 6), 0, i * 0.4, 0); }
    const k = new THREE.Mesh(new THREE.CircleGeometry(1.15, 48), new THREE.MeshPhysicalMaterial({ color: '#fff3cf', roughness: 0.7 })); k.rotation.x = -Math.PI / 2; k.position.set(0, 0.012, 1.5); k.receiveShadow = true; g.add(k); return g; } });
