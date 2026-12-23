// Orte Teil 3: lebens_schrank (dunkler Schrank, in dem der Router eingesperrt ist; auch von außen mit Brettertür), lebens_erde (Erdquerschnitt mit Wurm-Wohnzimmer), lebens_spuele (Spülbecken).
import { BAU3 } from '../bibliothek/lebens_bau.js';
import { registriereOrt } from '../registry.js';
import { spot, punktlicht } from '../bibliothek/teile.js';
import { rnd } from '../figuren-extra/lebens_dinge.js';
const PI = Math.PI, F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung }), J = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung });
registriereOrt({
  name: 'lebens_schrank', aliase: ['dark_cupboard'], art: 'innen', standard_licht: 'innen_gemuetlich', schatten_radius: 6, sonne_drehung: 0,
  beschreibung: 'Enger Holzschrank (x −1.7…1.7, Rückwand z −1.4, Decke y 2.7) mit Schuhkarton, Staubsauger-Schlauch und Kabeln; „tueren“ = geschlossene Türen von außen (Vorderseite z 1.3).', vorschau: { ansicht: 'totale', spots: ['mitte'] },
  parameter: { holz: F('#8a5a38', 'Holz'), tueren: J(false, 'Türen zu, Blick von außen') }, spots: { mitte: spot([0, 0, 0], 0, 'stehen', 'im Schrank') }, ansichten: { totale: { pos: [0, 1.2, 4.8], blick: [0, 1.1, 0], fov: 42, beschreibung: 'in den Schrank' } },
  baue(ctx, o) {
    const { THREE } = ctx, bau = BAU3, w = new THREE.Group(), add = (m, x, y, z) => { m.position.set(x, y, z); w.add(m); return m; }, h = bau.material(o.holz, { rau: 0.85 }), K = (b, hh, t, x, y, z, r = 0.03, m = h) => add(bau.kiste(b, hh, t, '#fff', { rund: r, material: m }), x, y, z);
    K(4, 0.2, 3.2, 0, -0.1, 0.1); K(4, 6, 0.2, 0, 1.4, -1.5); for (const s of [-1, 1]) K(0.24, 6, 3.2, s * 1.82, 1.4, 0.1); K(4, 0.2, 2.8, 0, 2.8, 0); const wand = bau.material('#ffe0b0', { rau: 0.9 }); K(30, 16, 0.3, 0, 4, -3.4, 0.02, wand); K(30, 0.2, 20, 0, -0.35, 4, 0.02, bau.material('#c98f55', { rau: 0.6 }));
    if (o.tueren) { const d = bau.material('#a86f45', { rau: 0.7 }); for (const s of [-1, 1]) { K(1.86, 2.95, 0.16, s * 0.95, 1.35, 1.72, 0.04, d); K(1.4, 2.35, 0.06, s * 0.95, 1.35, 1.82, 0.03); add(bau.kugel(0.1, '#e2b24a', { detail: 2, metall: 0.6, rau: 0.3 }), s * 0.18, 1.35, 1.92); } }
    else { K(1.1, 0.6, 0.8, -1.05, 0.3, -0.85, 0.03, bau.material('#d9a45a', { rau: 0.9 })); K(1.16, 0.14, 0.86, -1.05, 0.64, -0.85, 0.03, bau.material('#e0403a', { rau: 0.9 })); K(0.8, 0.5, 0.7, -1.1, 0.95, -0.9, 0.03, bau.material('#5b8def', { rau: 0.9 })); K(0.5, 1.7, 0.4, 1.35, 0.85, -0.95, 0.1, bau.material('#6cbf5a', { rau: 0.8 })); for (let i = 0; i < 4; i++) { const t = bau.torus(0.3 - i * 0.03, 0.03, ['#23252e', '#ffffff', '#ffd34d', '#23252e'][i], { rau: 0.8 }); t.rotation.x = PI / 2 - 0.1 * i; add(t, 1.0, 0.04 + i * 0.05, 0.75); } punktlicht(ctx, w, [0.8, 2.2, 1.6], { farbe: '#ffd9a0', basis: 3.2, weite: 7, abfall: 1.2 }); } return w; void THREE;
  },
});
registriereOrt({
  name: 'lebens_erde', aliase: ['underground_section'], art: 'innen', standard_licht: 'innen_gemuetlich', schatten_radius: 7, sonne_drehung: 0,
  beschreibung: 'Schnitt durch Fußboden und Erde: oben Zimmerboden bei y 3.6 (Platz für den Router), darunter Erde mit Steinen und eine Wurm-Höhle (Boden y 0, x −1.7…1.7).', vorschau: { ansicht: 'totale', spots: ['hoehle'] }, parameter: { erde: F('#6b4327', 'Erde') }, spots: { hoehle: spot([0, 0, 0.2], 0, 'stehen', 'in der Höhle'), oben: spot([0, 3.6, 0.2], 0, 'stehen', 'auf dem Zimmerboden') }, ansichten: { totale: { pos: [0, 2.4, 9], blick: [0, 2.3, 0], fov: 44, beschreibung: 'Schnitt' } },
  baue(ctx, o) {
    const { THREE } = ctx, bau = BAU3, w = new THREE.Group(), add = (m, x, y, z) => { m.position.set(x, y, z); w.add(m); return m; }, e = bau.material(o.erde, { rau: 1 }), d = bau.material('#4a2d1a', { rau: 1 }), K = (b, h, t, x, y, z, m, r = 0.08) => add(bau.kiste(b, h, t, '#fff', { rund: r, material: m }), x, y, z);
    K(16, 9, 0.4, 0, -1.2, -1.6, d); for (const s of [-1, 1]) K(6, 9, 2.6, s * 4.9, -1.2, -0.3, e, 0.3); K(16, 5, 2.6, 0, -2.5, -0.3, e, 0.2); K(16, 1.1, 2.6, 0, 2.85, -0.3, e, 0.2); K(16, 0.2, 3, 0, 3.5, -0.2, bau.material('#d79a5b', { rau: 0.6 }), 0.04); K(16, 9, 0.3, 0, 8, -1.7, bau.material('#ffe0b0', { rau: 0.9 })); K(16, 0.35, 0.1, 0, 3.75, -1.5, bau.material('#ffffff', { rau: 0.6 }));
    for (let i = 0; i < 26; i++) { const r = 0.08 + 0.16 * rnd(i), st = bau.kugel(r, i % 3 ? '#a08a72' : '#d9c6a8', { detail: 1, rau: 1 }), s = i % 2 ? 1 : -1; add(st, i < 16 ? s * (2.1 + 1.6 * rnd(i + 5)) : (rnd(i + 3) - 0.5) * 6, i < 16 ? -0.5 + 3.4 * rnd(i + 9) : 2.5 + 0.7 * rnd(i + 2), 1.0); }
    punktlicht(ctx, w, [0, 1.7, 1.6], { farbe: '#ffd9a0', basis: 4, weite: 9, abfall: 1.1 }); void THREE; return w;
  },
});
registriereOrt({
  name: 'lebens_spuele', aliase: ['giant_sink'], art: 'innen', standard_licht: 'innen_gemuetlich', schatten_radius: 7, sonne_drehung: 0,
  beschreibung: 'Riesiges Spülbecken (Beckenboden y 0, x −3…3, Rückwand z −2.2), Fliesen dahinter; „wasser“ = Becken voll mit warmem Wasser und Schaum (Oberfläche y 0.55).', vorschau: { ansicht: 'totale', spots: ['mitte'] }, parameter: { fliese: F('#bfe6dc', 'Fliesen'), wasser: J(false, 'Wasser und Schaum') }, spots: { mitte: spot([0, 0, 0], 0, 'stehen', 'im Becken') }, ansichten: { totale: { pos: [0, 2.2, 6], blick: [0, 1, 0], fov: 44, beschreibung: 'ins Becken' } },
  baue(ctx, o) {
    const { THREE } = ctx, bau = BAU3, w = new THREE.Group(), add = (m, x, y, z) => { m.position.set(x, y, z); w.add(m); return m; }, st = bau.material('#b9c3cf', { metall: 0.45, rau: 0.35 }), K = (b, h, t, x, y, z, m = st, r = 0.12) => add(bau.kiste(b, h, t, '#fff', { rund: r, material: m }), x, y, z);
    K(7, 0.3, 7, 0, -0.15, 1); K(7, 1.9, 0.4, 0, 0.85, -2.4); for (const s of [-1, 1]) K(0.4, 1.9, 7, s * 3.3, 0.85, 1); K(24, 0.3, 2, 0, 1.8, -3.5, bau.material('#c98f55', { rau: 0.6 }), 0.05); const f = bau.canvasTextur(`lebens_spuele|${o.fliese}`, 256, 256, (x, b, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, b, h); x.fillStyle = o.fliese; x.beginPath(); x.roundRect(8, 8, b - 16, h - 16, 18); x.fill(); }).clone(); f.wrapS = f.wrapT = THREE.RepeatWrapping; f.repeat.set(14, 8); f.needsUpdate = true; const p = new THREE.Mesh(new THREE.PlaneGeometry(24, 14), new THREE.MeshStandardMaterial({ map: f, roughness: 0.4 })); p.receiveShadow = true; add(p, 0, 7, -4.4);
    if (o.wasser) { const q = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 6.8), new THREE.MeshStandardMaterial({ color: '#7fcfe8', transparent: true, opacity: 0.72, roughness: 0.06 })); q.rotation.x = -PI / 2; add(q, 0, 0.55, 1); const m = bau.material('#ffffff', { rau: 0.35 }); for (let i = 0; i < 44; i++) { const r = 0.1 + 0.24 * rnd(i), k = bau.kugel(r, '#fff', { detail: 2, material: m }), u = i * 2.4, d = 1.0 + 1.7 * rnd(i + 7); add(k, Math.cos(u) * d, 0.58, 0.2 + Math.sin(u) * d * 0.9); } }
    punktlicht(ctx, w, [0, 4.5, 4], { farbe: '#fff3da', basis: 5, weite: 14, abfall: 1.1 }); return w;
  },
});
