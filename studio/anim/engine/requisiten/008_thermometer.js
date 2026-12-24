// Requisit für Film 008 „Mein Haustier ist ein Kühlschrank“ (auch sonst nutzbar):
// riesiges Straßen-Thermometer – die rote Säule steht am Anschlag und pulsiert vor Hitze.

import { registriereRequisit } from '../registry.js';

registriereRequisit({
  name: 'thermometer', aliase: ['hitze_thermometer', 'temperatur'],
  beschreibung: 'Großes Thermometer auf einem Pfosten mit Gradzahl oben; die rote Säule steht (fast) am Anschlag und pulsiert (Hitze, „heißester Tag des Jahres“).',
  groesse: 2.3, griff: 'beide',
  parameter: {
    grad: { typ: 'text', max_laenge: 6, standard: '40°', beschreibung: 'Gradzahl oben auf der Tafel' },
    fuellung: { typ: 'zahl', min: 0, max: 1, standard: 0.97, beschreibung: 'wie hoch die rote Säule steht (1 = ganz oben)' },
    farbe: { typ: 'farbe', standard: '#fff6e0', beschreibung: 'Tafel' },
    rand: { typ: 'farbe', standard: '#e0403a', beschreibung: 'Rahmen und Pfosten' },
    pfosten: { typ: 'zahl', min: 0, max: 2, standard: 0.5, beschreibung: 'Höhe des Pfostens unter der Tafel (m)' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const g = new THREE.Group();
    const B = 0.62, H = 1.75, y0 = o.pfosten;          // Tafel: Breite, Höhe, Unterkante
    if (y0 > 0) g.add(bau.klotz(0.09, y0 + 0.05, 0.09, o.rand, [0, 0, -0.05], { rau: 0.6 }));
    g.add(bau.klotz(B + 0.08, H + 0.08, 0.06, o.rand, [0, y0 - 0.04, -0.03], { rund: 0.03, rau: 0.5 }));
    g.add(bau.klotz(B, H, 0.02, o.farbe, [0, y0, 0.005], { rund: 0.01, rau: 0.8 }));
    // Gradzahl oben
    const tex = ctx.textTextur({ text: o.grad, farbe: '#e0403a', hintergrund: o.farbe, breite: 512, hoehe: 256, polster: 0.06, schrift: 'lilita', radius: 0 });
    const zahl = new THREE.Mesh(new THREE.PlaneGeometry(B * 0.92, B * 0.46), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }));
    zahl.position.set(0, y0 + H - 0.2, 0.02); g.add(zahl);
    // Skala: Striche links und rechts der Röhre
    const roehreUnten = y0 + 0.3, roehreOben = y0 + H - 0.42, L = roehreOben - roehreUnten;
    for (let i = 0; i <= 10; i++) {
      const lang = i % 5 === 0;
      for (const s of [-1, 1]) g.add(bau.klotz(lang ? 0.13 : 0.08, 0.016, 0.01, '#2b1d14', [s * (0.1 + (lang ? 0.065 : 0.04)), roehreUnten + (L * i) / 10 - 0.008, 0.02], { rau: 0.9 }));
    }
    // Glasröhre, Kugel und rote Säule (leuchtet leicht, damit sie in jedem Licht knallt)
    const glas = bau.zylinder(0.055, 0.055, L + 0.06, '#ffffff', { segmente: 16, rau: 0.15, deckkraft: 0.45 });
    glas.position.set(0, roehreUnten + L / 2, 0.06); g.add(glas);
    const rot = bau.material('#ff2a1f', { rau: 0.35, leuchten: 0.55, leucht_farbe: '#ff3b1f' });
    const kugel = bau.kugel(0.12, '#ff2a1f', { ikosaeder: false, material: rot }); kugel.position.set(0, roehreUnten - 0.08, 0.06); g.add(kugel);
    const saeule = new THREE.Group(); saeule.position.set(0, roehreUnten - 0.02, 0.06); g.add(saeule);
    const stab = bau.zylinder(0.034, 0.034, 1, '#ff2a1f', { segmente: 12, material: rot }); stab.position.y = 0.5; saeule.add(stab);
    saeule.scale.y = Math.max(0.02, o.fuellung * L);
    g.userData.therm = { saeule, kugel, voll: Math.max(0.02, o.fuellung * L), L };
    return g;
  },
  animiere(obj, t) {
    const u = obj.userData.therm;
    if (!u) return;
    // pulsiert vor Hitze (reine Funktion der Filmzeit)
    const p = Math.sin(t * 9.0) * 0.5 + Math.sin(t * 13.7) * 0.5;
    u.saeule.scale.y = Math.min(u.L + 0.03, u.voll * (1 + 0.025 * p));
    u.kugel.scale.setScalar(1 + 0.06 * Math.sin(t * 9.0 + 0.8));
  },
});
