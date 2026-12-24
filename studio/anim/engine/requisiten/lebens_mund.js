// Bühnen für Lebenstipp 109: lebens_zahnreihe (rosa Zahnfleisch mit Zähnen) und lebens_abfluss (Waschbecken mit Strudel).
import { registriereRequisit } from '../registry.js';
import * as THREE from 'three';
import { stoff, weich, ball, ring, dreh, schlauch } from '../bibliothek/lebens_studio.js';
const PI = Math.PI;
registriereRequisit({
  name: 'lebens_zahnreihe', aliase: ['row_of_teeth'], beschreibung: 'Reihe riesiger Backenzähne auf rosa Zahnfleisch (Hintergrund „im Mund“, 5 m breit). oeffnen = Schutzschicht aus Zahnpasta legt sich über alle Zähne.', art: 'deko', grundflaeche: [5, 1], blockiert: false,
  parameter: { hoehe: { typ: 'zahl', min: 0.3, max: 4, standard: 1.7, beschreibung: 'Zahnhöhe' }, luecke: { typ: 'bool', standard: false, beschreibung: 'mittlerer Zahn fehlt (dort steht die Figur)' }, offen: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'Schutzschicht' } },
  baue(ctx, o) {
    const g = new THREE.Group(), h = o.hoehe || 1.7, z = stoff('#fbfaf4', { rau: 0.1, lack: 1, lackrau: 0.05 }), p = stoff('#ff8fa6', { rau: 0.18, lack: 1 }), s = stoff('#6fe3ff', { rau: 0.05, lack: 1, deck: 0.45, leuchten: 0.2 }), sch = [];
    for (let i = -3; i <= 3; i++) { if (o.luecke && i === 0) continue; const x = i * 0.98, q = weich(0.95, h, 0.8, z, 0.6, 0.7, 34); q.position.set(x, h / 2 + 0.1, 0); g.add(q); for (const a of [-1, 1]) { const b = ball(0.24, z, 24); b.position.set(x + a * 0.2, h + 0.02, 0.1); b.scale.y = 0.7; g.add(b); } const u = weich(1.03, h * 1.12, 0.9, s, 0.65, 0.75, 34); u.castShadow = false; u.position.set(x, h / 2 + 0.12, 0.02); g.add(u); sch.push([u, (i + 3) / 6]); const f = ball(0.56, p, 28); f.position.set(x, 0.1, 0.12); f.scale.set(1, 0.72, 0.95); g.add(f); }
    const b = weich(7.4, 0.62, 1.5, p, 0.5, 0.6, 40); b.position.set(0, 0.06, 0); g.add(b);
    let k = o.offen || 0; const st = () => sch.forEach(([u, v]) => { const w = Math.min(1, Math.max(0, (k * 1.4 - v) / 0.4)); u.visible = w > 0.02; u.scale.set(1, Math.max(0.02, w), 1); });
    g.userData.offen_standard = k; g.userData.oeffnen = (x) => { k = x; st(); }; st(); return g;
  },
});
registriereRequisit({
  name: 'lebens_abfluss', aliase: ['sink_drain'], beschreibung: 'Rundes Waschbecken (3.4 m) mit Abfluss, leicht zur Kamera geneigt; das Wasser strudelt, Schaum dreht sich hinein. oeffnen = Strudel wird stärker und der Schaum verschwindet.', art: 'deko', grundflaeche: [3.4, 3.4], blockiert: false,
  parameter: { wasser: { typ: 'farbe', standard: '#7fd4f7', beschreibung: 'Wasser' }, offen: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'wie viel Schaum schon weg ist' } },
  baue(ctx, o) {
    const g = new THREE.Group(), w = stoff('#fdfdfb', { rau: 0.08, lack: 1, lackrau: 0.04 }), wa = stoff(o.wasser || '#7fd4f7', { rau: 0.04, lack: 1, deck: 0.8, spiegel: 1.3 }), me = stoff('#c3ccd6', { rau: 0.2, metall: 0.8 }), du = stoff('#12161c', { rau: 0.9 }), we = stoff('#ffffff', { rau: 0.35 }), bl = stoff('#59b8ff', { rau: 0.3 }), ro = stoff('#ff6b7a', { rau: 0.3 });
    const k = new THREE.Group(); g.add(k);
    k.add(dreh([[0.001, 0.0], [0.22, 0.02], [0.7, 0.08], [1.25, 0.32], [1.6, 0.8], [1.78, 0.86], [1.84, 0.76], [1.7, 0.2], [1.2, -0.1]].reverse(), w, 72, 60));
    const l = weich(0.5, 0.05, 0.5, du, 1, 1, 24); l.position.y = 0.035; k.add(l); const r = ring(0.25, 0.035, me, 48, 14); r.rotation.x = PI / 2; r.position.y = 0.075; k.add(r);
    const sp = dreh([[0.24, 0.05], [0.7, 0.13], [1.2, 0.36], [1.36, 0.46]].reverse(), wa, 64, 30); sp.castShadow = false; k.add(sp); const st = new THREE.Group(); k.add(st);
    for (let i = 0; i < 3; i++) { const pt = []; for (let j = 0; j <= 22; j++) { const u = j / 22, a = i * 2 * PI / 3 + u * 5.2, rr = 1.36 - 1.15 * u; pt.push([Math.cos(a) * rr, 0.1 + 0.36 * ((rr - 0.2) / 1.16) ** 2, Math.sin(a) * rr]); } st.add(schlauch(pt, 0.085, wa, { n: 80, s: 12 })); }
    const sm = []; for (let i = 0; i < 20; i++) { const b = ball(0.1 + 0.05 * ((i * 7) % 3), i % 4 === 1 ? bl : i % 7 === 3 ? ro : we, 20); k.add(b); sm.push([b, i]); }
    let off = o.offen || 0; g.userData.offen_standard = off; g.userData.oeffnen = (x) => { off = x; };
    g.userData.animiere = (t) => { st.rotation.y = -t * 3.2; sm.forEach(([b, i]) => { const u = Math.min(1, ((t * 0.3 + i * 0.618) % 1) * (0.55 + off * 0.6)), rr = 1.3 - 1.22 * u, a = -t * (2.2 + 2.6 * u) - i * 2.4; b.position.set(Math.cos(a) * rr, 0.16 + 0.36 * Math.max(0, (rr - 0.2) / 1.16) ** 2 - (rr < 0.2 ? 0.2 : 0), Math.sin(a) * rr); b.scale.setScalar(Math.max(0.01, (1 - u * 0.5) * (1 - 0.9 * Math.max(0, off - 0.6) / 0.4 * (i % 2)))); }); };
    g.userData.animiere(0); return g;
  },
});
registriereRequisit({
  name: 'lebens_klodeckel', aliase: ['toilet_lid'], beschreibung: 'Riesiger Klodeckel zum Ort lebens_bad (mit deckel: false; hinstellen auf [0, 2.78, 0]). oeffnen: 1 = steht offen, 0 = zu.', art: 'deko', grundflaeche: [2.8, 3.4], blockiert: false,
  parameter: { farbe: { typ: 'farbe', standard: '#ffffff', beschreibung: 'Deckel' }, offen: { typ: 'zahl', min: 0, max: 1, standard: 1, beschreibung: '1 offen, 0 zu' } },
  baue(ctx, o) {
    const g = new THREE.Group(), a = new THREE.Group(), m = stoff(o.farbe || '#ffffff', { rau: 0.12, lack: 1 }); a.position.set(0, 0, -1.62); g.add(a);
    const d = weich(2.9, 0.26, 3.5, m, 0.5, 0.95, 46); d.position.set(0, 0.06, 1.68); a.add(d); for (const s of [-1, 1]) { const q = weich(0.3, 0.3, 0.3, stoff('#c8ced8', { rau: 0.25, metall: 0.6 }), 0.8, 0.8, 20); q.position.set(s * 0.6, 0, 0); a.add(q); }
    const st = (k) => { a.rotation.x = -k * 1.68; }; g.userData.offen_standard = o.offen ?? 1; g.userData.oeffnen = st; st(o.offen ?? 1); return g;
  },
});
