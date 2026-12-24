// Nahaufnahme Handtuch (Lebenstipp 108): dicke Frottee-Schlaufen; „offen“ 0..1 = ein glänzender Mantel legt sich über jeden Faden, Tropfen perlen ab.
import { registriereRequisit } from '../registry.js';
import * as THREE from 'three';
import { stoff, schlauch, ball, weich, STRUKTUR } from '../bibliothek/lebens_studio.js';
const rnd = (n) => { const x = Math.sin(n * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
registriereRequisit({
  name: 'lebens_faeden', aliase: ['towel_threads'], beschreibung: 'Frottee ganz nah: Schlaufen wie ein weicher Wald. oeffnen = Weichspüler-Film überzieht die Fäden von links nach rechts, „tropfen“ = oben: mit Film perlen sie ab, ohne Film verschwinden sie.', art: 'deko', grundflaeche: [3.4, 1.4], blockiert: false,
  parameter: { farbe: { typ: 'farbe', standard: '#4fc3c8', beschreibung: 'Frottee' }, film: { typ: 'farbe', standard: '#ffc2de', beschreibung: 'Farbe des Films' }, tropfen: { typ: 'bool', standard: false, beschreibung: 'Wassertropfen fallen darauf' }, offen: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'wie weit der Film die Fäden bedeckt' } },
  baue(ctx, o) {
    const g = new THREE.Group(), m = stoff(o.farbe || '#4fc3c8', { rau: 0.95, samt: 0.9, bump: STRUKTUR.kordel(1, 14), bumpk: 2 }), f = stoff(o.film || '#ffc2de', { rau: 0.05, lack: 1, spiegel: 1.4 }), film = [];
    const boden = weich(3.5, 0.3, 1.5, m, 0.3, 0.3, 30); boden.position.y = 0.05; g.add(boden);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) { const x = (i - 3.5) * 0.41 + (r % 2) * 0.2, z = 0.45 - r * 0.42, h = 0.85 + 0.25 * rnd(i + r * 9) + r * 0.22, b = 0.13, p = [[-b, 0.1, 0], [-b * 1.25, h * 0.55, 0.02], [-b * 0.6, h * 0.95, 0.03], [b * 0.6, h * 0.95, 0.03], [b * 1.25, h * 0.55, 0.02], [b, 0.1, 0]];
      const q = schlauch(p, 0.075, m, { n: 36, s: 14 }); q.position.set(x, 0, z); q.rotation.y = (rnd(i + r * 5 + 3) - 0.5) * 0.9; g.add(q); const s = schlauch(p, 0.1, f, { n: 36, s: 14 }); s.position.copy(q.position); s.rotation.copy(q.rotation); s.visible = false; g.add(s); film.push([s, (x + 1.7) / 3.4]); }
    const tr = []; if (o.tropfen) { const w = stoff('#6fc6f5', { rau: 0.03, lack: 1, spiegel: 1.6 }); for (let i = 0; i < 6; i++) { const b = ball(0.12, w, 24); g.add(b); tr.push(b); } }
    let k = o.offen || 0; const stell = () => film.forEach(([s, u]) => { const v = Math.min(1, Math.max(0, k * 1.35 - u)) / 0.35; s.visible = v > 0.02; s.scale.set(1, Math.min(1, v), 1); });
    g.userData.offen_standard = k; g.userData.oeffnen = (x) => { k = x; stell(); };
    g.userData.animiere = (t) => tr.forEach((b, i) => { const p = (t * 0.55 + i / 6) % 1, x0 = (rnd(i) - 0.5) * 2.4, glatt = k > 0.5, f1 = Math.min(1, p / 0.4), y = 2.9 - 1.7 * f1 * f1; if (p < 0.4) { b.position.set(x0, y, 0.55); b.scale.set(0.9, 1.15, 0.9); } else { const e = (p - 0.4) / 0.6; if (glatt) { b.position.set(x0 + Math.sign(x0 || 1) * e * 1.5, 1.2 + Math.sin(Math.min(1, e * 2) * Math.PI) * 0.4 - e * e * 1.6, 0.6 + e * 0.5); b.scale.setScalar(1); } else { b.position.set(x0, 1.2 - e * 0.8, 0.5); b.scale.setScalar(Math.max(0.01, 1 - e * 1.6)); } } });
    stell(); g.userData.animiere(0); return g;
  },
});
