// Sprechende Dinge, Teil 2 (Lebenstipps 099 ff.): ding_schuh, ding_milch, ding_brot, ding_tomate, ding_auto, ding_router, ding_pfanne.
// Bauweise wie lebens_dinge.js (Gesicht, Handschuh-Arme, Beine bzw. Hüpfen). Eigene Entwürfe, keine Marken.
import { hex, hellig } from '../farben.js';
import { kiste, kugel, zylinder, torus, material, canvasTextur, dach } from '../bau.js';
import { ding, F, Z, J, rnd } from './lebens_dinge.js';
const PI = Math.PI, W = (werte, standard, beschreibung) => ({ typ: 'wahl', werte, standard, beschreibung });
const rohr = (THREE, punkte, r, mat, zu = false, n = 40) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(punkte.map((p) => new THREE.Vector3(...p)), zu), n, r, 8, zu), mat); m.castShadow = m.receiveShadow = true; return m; };

/** Schleife in der XY-Ebene (Normale +Z): zwei Schlaufen links/rechts, Knoten, zwei Enden. locker 0..1 = Schlaufen werden kleiner, Enden länger. */
export function schleife(THREE, g, mat, locker = 0) {
  const q = new THREE.Group(), k = 1 - 0.45 * locker;
  for (const s of [-1, 1]) {
    q.add(rohr(THREE, [[0, 0, 0.02], [0.13 * s * k, 0.1 * k, 0.05], [0.34 * s * k, 0.17 * k, 0.1], [0.5 * s * k, 0.03, 0.07], [0.37 * s * k, -0.13 * k, 0.07], [0.14 * s * k, -0.08 * k, 0.04]].map((p) => p.map((v) => v * g)), 0.042 * g, mat, true, 36));
    q.add(rohr(THREE, [[0, 0, 0.02], [0.1 * s, -0.14, 0.05], [0.2 * s, -0.27 - 0.16 * locker, 0.04], [0.29 * s, -0.36 - 0.3 * locker, -0.02]].map((p) => p.map((v) => v * g)), 0.034 * g, mat, false, 20));
  }
  const kn = kiste(0.15 * g, 0.15 * g, 0.12 * g, '#fff', { rund: 0.05 * g, material: mat }); kn.position.z = 0.05 * g; q.add(kn); return q;
}
ding('ding_schuh', ['talking_shoe'], 'Sprechender Turnschuh (Zehen zeigen zur Kamera, Gesicht auf der Kappe, Schleife gut sichtbar). „schleife“ quer = richtig (liegt von Seite zu Seite), laengs = Oma-Knoten (Zehe–Ferse), offen = aufgegangen; „bein“ = Hosenbein des Trägers.', {
  farbe: F('#e0403a', 'Oberteil'), kappe: F('#fff3dc', 'Zehenkappe'), sohle: F('#ffffff', 'Sohle'), senkel: F('#ffffff', 'Schnürsenkel'), schleife: W(['quer', 'laengs', 'offen', 'keine'], 'quer', 'Lage der Schleife'), schief: Z(-90, 90, 0, 'Schleife zusätzlich drehen (Grad)'), locker: Z(0, 1, 0, 'Schleife geht auf'),
  bein: J(false, 'Socke und Hosenbein nach oben'), hose: F('#2b4a8c', 'Hosenbein'), socke: F('#ffffff', 'Socke'),
}, {
  ohneBeine: true, hopp: 0.2,
  geometrie: (g) => ({ b: 0.8 * g, h: 1.05 * g, t: 1.5 * g, gb: 0.7 * g, gh: 0.52 * g, gy: 0.42 * g, gz: 0.79 * g, armY: 0.5 * g, armZ: 0.4 * g, armL: 0.4 * g }),
  baue({ THREE, g, a, add, gr, koerper, eigen }) {
    const f = hex(a.farbe, '#e0403a'), mo = eigen(f, { rau: 0.75 }), mk = eigen(hex(a.kappe, '#fff3dc'), { rau: 0.5 }), ms = material(hex(a.senkel, '#ffffff'), { rau: 0.85 }), K = (b, h, t, m, x, y, z, r = 0.06) => add(kiste(b * g, h * g, t * g, '#fff', { rund: r * g, material: m }), x * g, y * g, z * g);
    K(0.84, 0.18, 1.6, material(hex(a.sohle, '#ffffff'), { rau: 0.6 }), 0, 0.09, 0, 0.08); K(0.85, 0.045, 1.61, mo, 0, 0.12, 0, 0.02); for (let i = 0; i < 7; i++) K(0.86, 0.03, 0.06, material('#2b2f3a', { rau: 0.8 }), 0, 0.02, -0.66 + i * 0.22, 0.01);
    K(0.78, 0.52, 0.56, mk, 0, 0.42, 0.5, 0.15); K(0.74, 0.44, 1.0, mo, 0, 0.38, -0.02, 0.1); K(0.72, 0.66, 0.62, mo, 0, 0.66, -0.42, 0.12); K(0.2, 0.3, 0.06, mk, 0, 0.86, -0.735, 0.03);
    const oe = zylinder(0.27 * g, 0.27 * g, 0.03 * g, '#2a1d1a', { segmente: 24, rau: 1 }); add(oe, 0, 0.985 * g, -0.42 * g); const pol = torus(0.29 * g, 0.055 * g, '#fff', { material: material(hellig(f, 0.14), { rau: 0.95 }) }); pol.rotation.x = PI / 2; add(pol, 0, 0.99 * g, -0.42 * g);
    // Zunge und Schnürung auf der Schräge (Vorderkante y .66 z .42 → oben y 1.02 z .02)
    const sl = gr(koerper, 0, 0.84 * g, 0.2 * g); sl.rotation.x = -0.84; const zu = kiste(0.44 * g, 0.62 * g, 0.1 * g, '#fff', { rund: 0.045 * g, material: material(hellig(f, 0.14), { rau: 0.95 }) }); zu.position.set(0, 0.03 * g, 0); sl.add(zu);
    for (const s of [-1, 1]) { const st = kiste(0.15 * g, 0.56 * g, 0.12 * g, '#fff', { rund: 0.04 * g, material: mo }); st.position.set(s * 0.27 * g, -0.01 * g, 0); sl.add(st); for (let i = 0; i < 4; i++) { const o = torus(0.03 * g, 0.012 * g, '#c8ced8', { metall: 0.6, rau: 0.3 }); o.position.set(s * 0.27 * g, (-0.21 + i * 0.14) * g, 0.062 * g); sl.add(o); } }
    for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const c = kiste(0.58 * g, 0.055 * g, 0.045 * g, '#fff', { rund: 0.02 * g, material: ms }); c.position.set(0, (-0.14 + i * 0.14) * g, (0.075 + (s > 0 ? 0.018 : 0)) * g); c.rotation.z = s * 0.245; sl.add(c); }
    let bow = null, frei = [];
    if (a.schleife === 'quer' || a.schleife === 'laengs') { bow = gr(sl, 0, 0.27 * g, 0.1 * g); const b = schleife(THREE, g * 1.12, ms, a.locker || 0); b.rotation.z = (a.schleife === 'laengs' ? 1.28 : 0) + (a.schief || 0) * PI / 180; bow.add(b); }
    else if (a.schleife === 'offen') for (const s of [-1, 1]) { const q = gr(sl, s * 0.27 * g, 0.24 * g, 0.08 * g); let el = q; for (let i = 0; i < 9; i++) { const e = gr(el, i ? s * 0.105 * g : 0, 0, 0); const c = kiste(0.13 * g, 0.05 * g, 0.04 * g, '#fff', { rund: 0.018 * g, material: ms }); c.position.x = s * 0.052 * g; e.add(c); el = e; frei.push([e, i, s]); } }
    if (a.bein) { const so = zylinder(0.235 * g, 0.25 * g, 0.62 * g, hex(a.socke, '#ffffff'), { segmente: 22, rau: 1 }); add(so, 0, 1.24 * g, -0.42 * g); for (const y of [1.34, 1.43]) { const r = zylinder(0.243 * g, 0.243 * g, 0.04 * g, f, { segmente: 22, rau: 1 }); add(r, 0, y * g, -0.42 * g); } add(kiste(0.68 * g, 5 * g, 0.68 * g, hex(a.hose, '#2b4a8c'), { rund: 0.1 * g, rau: 0.95 }), 0, 4.05 * g, -0.42 * g); add(kiste(0.72 * g, 0.16 * g, 0.72 * g, hellig(hex(a.hose, '#2b4a8c'), 0.12), { rund: 0.05 * g, rau: 0.95 }), 0, 1.6 * g, -0.42 * g); }
    return { zeit(t) { if (bow) bow.rotation.set(0.05 * Math.sin(t * 3.1), 0.05 * Math.sin(t * 2.3), 0.025 * Math.sin(t * 4)); for (const [e, i, s] of frei) { e.rotation.z = s * (i === 0 ? -0.5 : -0.19) + 0.1 * Math.sin(t * 5 - i * 0.5) * (i > 1 ? 1 : 0.3); e.rotation.y = s * 0.08; } } };
  },
});

// ---------------------------------------------------------------- Lebensmittel: Milch, Brot, Tomate
ding('ding_milch', ['talking_milk'], 'Milchtüte mit Giebel, Aufdruck MILK und Gesicht; „schwitzt“ = Schweißperlen.', { farbe: F('#ffffff', 'Karton'), akzent: F('#2f7fe0', 'Band und Giebel'), schwitzt: J(false, 'Schweißperlen') }, {
  geometrie: (g) => ({ b: 0.62 * g, h: 1.02 * g, t: 0.62 * g, gb: 0.56 * g, gh: 0.46 * g, gy: 0.5 * g, gz: 0.311 * g, armY: 0.42 * g }),
  baue({ THREE, g, a, add, eigen }) {
    const m = eigen(hex(a.farbe, '#ffffff'), { rau: 0.45 }), ma = material(hex(a.akzent, '#2f7fe0'), { rau: 0.45 });
    add(kiste(0.62 * g, 0.76 * g, 0.62 * g, '#fff', { rund: 0.025 * g, material: m }), 0, 0.38 * g, 0); add(kiste(0.626 * g, 0.2 * g, 0.626 * g, '#fff', { rund: 0.025 * g, material: ma }), 0, 0.12 * g, 0);
    const d = dach(0.62 * g, 0.62 * g, 0.2 * g, '#fff', { material: ma }); d.rotation.y = PI / 2; add(d, 0, 0.755 * g, 0); add(kiste(0.62 * g, 0.1 * g, 0.045 * g, '#fff', { rund: 0.012 * g, material: m }), 0, 0.98 * g, 0);
    const tx = canvasTextur('ding_milch|MILK', 512, 160, (x, b, h) => { x.clearRect(0, 0, b, h); x.font = '400 140px "Lilita One", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#ffffff'; x.fillText('MILK', b / 2, h / 2 + 6); }); add(new THREE.Mesh(new THREE.PlaneGeometry(0.5 * g, 0.156 * g), new THREE.MeshStandardMaterial({ map: tx, transparent: true, roughness: 0.5 })), 0, 0.12 * g, 0.316 * g);
    const tr = []; if (a.schwitzt) for (let i = 0; i < 9; i++) { const o = kugel(0.022 * g, '#7cc6ff', { detail: 2, rau: 0.1, flach: false, leuchten: 0.2 }); o.scale.y = 1.5; tr.push(add(o)); }
    return { zeit(t) { tr.forEach((o, i) => { const u = (t * 0.7 + rnd(i)) % 1; o.position.set((rnd(i + 8) - 0.5) * 0.56 * g, (0.74 - 0.62 * u) * g, 0.318 * g); o.scale.setScalar(Math.sin(PI * u)); o.scale.y *= 1.6; }); } };
  },
});
ding('ding_brot', ['talking_bread'], 'Toastbrot-Scheibe mit Gesicht; „alt“ = grauer Opa mit weißem Bart, buschigen Brauen, Brille und Krückstock (Brot aus dem Kühlschrank).', { farbe: F('#f3d59b', 'Krume'), kruste: F('#b06a2c', 'Kruste'), alt: J(false, 'altbacken: Opa-Brot') }, {
  geometrie: (g) => ({ b: 0.92 * g, h: 1.0 * g, t: 0.34 * g, gb: 0.66 * g, gh: 0.5 * g, gy: 0.52 * g, gz: 0.182 * g, armY: 0.46 * g, beinX: 0.17 * g }),
  baue({ g, a, add, gr, koerper, eigen }) {
    const alt = !!a.alt, mk = material(alt ? '#8b8178' : hex(a.kruste, '#b06a2c'), { rau: 0.95 }), mi = eigen(alt ? '#cfc6b4' : hex(a.farbe, '#f3d59b'), { rau: 1 });
    for (const [m, d, t, z] of [[mk, 0, 0.34, 0], [mi, 0.07, 0.35, 0.005]]) { add(kiste((0.8 - d) * g, (0.8 - d) * g, t * g, '#fff', { rund: 0.07 * g, material: m }), 0, 0.42 * g, z * g); add(kiste((0.94 - d) * g, (0.42 - d) * g, t * g, '#fff', { rund: 0.15 * g, material: m }), 0, 0.78 * g, z * g); }
    if (alt) { const w = material('#ffffff', { rau: 1 }); for (let i = 0; i < 15; i++) { const u = (i / 14 - 0.5) * 2, o = kugel((0.09 + 0.03 * rnd(i)) * g, '#fff', { detail: 1, material: w }); add(o, u * 0.32 * g, (0.24 - 0.13 * (1 - u * u) + 0.06 * (i % 2)) * g, 0.2 * g); } for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) add(kugel(0.05 * g, '#fff', { detail: 1, material: w }), s * (0.08 + i * 0.065) * g, (0.76 - 0.012 * i * i) * g, 0.2 * g); const br = torus(0.115 * g, 0.014 * g, '#3a3a44', { metall: 0.4, rau: 0.4 }); add(br, s * 0.135 * g, 0.555 * g, 0.205 * g); } add(kiste(0.07 * g, 0.018 * g, 0.018 * g, '#3a3a44'), 0, 0.57 * g, 0.21 * g);
      for (let i = 0; i < 8; i++) add(kiste(0.012 * g, (0.05 + 0.06 * rnd(i)) * g, 0.004 * g, '#8b8178'), (rnd(i + 5) - 0.5) * 0.6 * g, (0.3 + 0.55 * rnd(i + 9)) * g, 0.183 * g); const st = gr(koerper, 0.62 * g, -0.2 * g, 0.12 * g); const s1 = zylinder(0.03 * g, 0.03 * g, 0.72 * g, '#7a4a2a', { segmente: 10, rau: 0.8 }); s1.position.y = 0.36 * g; st.add(s1); const kr = torus(0.09 * g, 0.03 * g, '#7a4a2a', { rau: 0.8 }); kr.position.set(-0.08 * g, 0.72 * g, 0); st.add(kr); }
  },
});
ding('ding_tomate', ['talking_tomato'], 'Tomate mit gewölbtem Gesicht und grünem Stern.', { farbe: F('#e5352b', 'Farbe'), blaetter: F('#3f9a3f', 'Blätter') }, {
  geometrie: (g) => ({ b: 0.86 * g, h: 0.8 * g, t: 0.84 * g, gb: 0.6 * g, gh: 0.46 * g, gy: 0.4 * g, gz: 0.42 * g, armY: 0.4 * g, armL: 0.32 * g }),
  baue({ THREE, g, a, add, gr, koerper, eigen, gesicht }) {
    const r = 0.43 * g, m = eigen(hex(a.farbe, '#e5352b'), { rau: 0.28 }), k = add(new THREE.Mesh(new THREE.SphereGeometry(r, 36, 26), m), 0, 0.4 * g, 0); k.scale.y = 0.92; k.castShadow = k.receiveShadow = true;
    const p = new THREE.Mesh(new THREE.SphereGeometry(r * 1.012, 24, 20, PI / 2 - 0.78, 1.56, PI / 2 - 0.62, 1.24), gesicht.mesh.material); p.renderOrder = 2; p.scale.y = 0.92; add(p, 0, 0.4 * g, 0);
    const bl = gr(koerper, 0, 0.78 * g, 0), mb = material(hex(a.blaetter, '#3f9a3f'), { rau: 0.8 }); for (let i = 0; i < 6; i++) { const q = gr(bl); q.rotation.y = i * PI / 3; const b = kiste(0.09 * g, 0.022 * g, 0.26 * g, '#fff', { rund: 0.01 * g, material: mb }); b.position.set(0, 0.01 * g, 0.13 * g); b.rotation.x = 0.35; q.add(b); } const st = zylinder(0.03 * g, 0.04 * g, 0.16 * g, '#fff', { segmente: 8, material: mb }); st.position.y = 0.07 * g; bl.add(st);
    return { gesichtPlatziert: true };
  },
});
ding('ding_flasche', ['talking_bottle'], 'Flasche mit Gesicht: „form“ ketchup (rot, weiße Kappe), gel (durchsichtige Handgel-Flasche mit Pumpe), spray (Sprühkopf). „text“ = Etikett unter dem Gesicht.', { form: W(['ketchup', 'gel', 'spray'], 'ketchup', 'Art der Flasche'), farbe: F('#d9342b', 'Farbe'), text: { typ: 'text', max_laenge: 14, standard: 'KETCHUP', beschreibung: 'Etikett' } }, {
  geometrie: (g, a) => ({ b: 0.56 * g, h: (a.form === 'gel' ? 1.12 : 1.16) * g, t: 0.44 * g, gb: 0.52 * g, gh: 0.42 * g, gy: 0.52 * g, gz: 0.222 * g, armY: 0.44 * g }),
  baue({ THREE, g, a, add, eigen }) {
    const f = hex(a.farbe, '#d9342b'), m = eigen(f, { rau: a.form === 'gel' ? 0.12 : 0.3 }), w = material('#ffffff', { rau: 0.4 }), K = (b, h, t, mm, x, y, z, r = 0.05) => add(kiste(b * g, h * g, t * g, '#fff', { rund: r * g, material: mm }), x * g, y * g, z * g);
    K(0.56, 0.78, 0.44, m, 0, 0.39, 0, 0.1); K(0.4, 0.12, 0.32, m, 0, 0.8, 0, 0.05);
    if (a.form === 'gel') { K(0.2, 0.1, 0.2, w, 0, 0.89, 0, 0.03); K(0.06, 0.12, 0.06, w, 0, 0.98, 0, 0.01); K(0.34, 0.08, 0.14, w, 0.07, 1.06, 0, 0.03); } else if (a.form === 'spray') { K(0.18, 0.12, 0.18, w, 0, 0.9, 0, 0.03); K(0.4, 0.13, 0.16, material('#e0403a', { rau: 0.4 }), -0.08, 1.01, 0, 0.04); } else { K(0.3, 0.1, 0.28, w, 0, 0.9, 0, 0.03); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.03 * g, 0.11 * g, 0.22 * g, 18), w); c.castShadow = true; add(c, 0, 1.05 * g, 0); }
    const tx = canvasTextur(`ding_flasche|${a.text}|${f}`, 512, 130, (x, b, h) => { x.fillStyle = '#fff6e0'; x.beginPath(); x.roundRect(0, 0, b, h, 30); x.fill(); x.font = '400 92px "Lilita One", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = a.form === 'ketchup' ? f : '#12304e'; x.fillText(a.text, b / 2, h / 2 + 6, b * 0.9); }); add(new THREE.Mesh(new THREE.PlaneGeometry(0.5 * g, 0.127 * g), new THREE.MeshStandardMaterial({ map: tx, transparent: true, roughness: 0.5 })), 0, 0.15 * g, 0.2225 * g);
  },
});
