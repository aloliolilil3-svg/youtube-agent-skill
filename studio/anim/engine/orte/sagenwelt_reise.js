// Schauplätze für „Monkey King 4“ (093): das Berg-Gefängnis unter den fünf Gipfeln und die lange Straße nach Westen. Eigene Entwürfe.
import { registriereOrt } from '../registry.js';
import { spot, wasserMaterial, keineVerdeckung } from '../bibliothek/teile.js';
import { K, wuerfel, berg, pfirsichbaeume, wiesenzier, plateau, fernberge, PI, pick } from '../bibliothek/sagen.js';
import { hellig } from '../farben.js';

registriereOrt({
  name: 'fuenfgipfelberg', aliase: ['five_peak_mountain', 'berg_gefaengnis'],
  beschreibung: 'Berg-Gefängnis: riesiger Felsberg mit fünf Gipfeln wie Finger, unten ein Felsspalt, aus dem nur der Kopf des Affenkönigs schaut (Spot „kopf“: Figur mit y ≈ −1.12, der Körper steckt im Boden), rechts daneben ein Loch für die Hand. „wald“ lässt Pfirsichbäume wachsen, „schnee“ und „herbst“ wechseln die Jahreszeit, „gesprengt“ = nach der Befreiung.',
  art: 'aussen', standard_licht: 'sagentag', schatten_radius: 12, kamera_grenzen: { min: [-24, 0.12, -3], max: [24, 22, 30] },
  parameter: {
    wald: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'wie viele Pfirsichbäume stehen (0 = keine, 1 = Wald)' },
    schnee: { typ: 'bool', standard: false, beschreibung: 'Schnee auf Boden und Fels' }, herbst: { typ: 'bool', standard: false, beschreibung: 'trockenes, gelbes Gras' },
    gesprengt: { typ: 'bool', standard: false, beschreibung: 'Berg zerborsten: nur noch Trümmer am Boden' },
  },
  spots: { kopf: spot([0, -1.12, 1.0], 0, 'stehen', 'im Felsspalt – nur der Kopf schaut heraus'), hand: spot([1.05, 0.15, 1.75], 0, 'ablage', 'Loch für die Hand', 0), davor: spot([0, 0, 2.6], 180, 'stehen', 'direkt vor dem Kopf, Blick zum Berg'), siegel: spot([0, 2.35, 1.72], 0, 'ablage', 'Siegelzettel am Fels über dem Kopf', 0), weg: spot([0, 0, 9], 180, 'stehen', 'auf dem Weg zum Berg'), links: spot([-1.7, 0, 2.6], 140, 'stehen', 'links vor dem Berg') },
  ansichten: { totale: { pos: [0, 3.2, 21], blick: [0, 6.6, -4], fov: 50, beschreibung: 'der ganze Berg' }, nah: { pos: [0.3, 0.9, 5.2], blick: [0, 0.75, 1], fov: 42, beschreibung: 'der Kopf im Fels' } },
  baue(ctx, o) {
    const { THREE, zufall: r } = ctx, g = new THREE.Group(), sn = o.schnee, gr = sn ? '#eef3fa' : o.herbst ? '#b9a452' : '#6fae4c';
    g.add(plateau(ctx, 22, { gras: gr }), fernberge(ctx, { y: -3, R: 95, n: 13, h0: 10, h1: 26 }));
    const fels = sn ? ['#8d95a6', '#9aa3b5', '#808899'] : ['#8a7f78', '#978b82', '#7b716b', '#a0958b'], kappe = sn ? ['#ffffff', '#f1f6ff'] : o.herbst ? ['#a8924a', '#b89f55'] : ['#6a9c48', '#5c8c3e'], L = [];
    if (!o.gesprengt) {
      g.add(berg(ctx, { R: 10.5, h: 9, schichten: 5, p: 0.7, farben: fels, gras: kappe, z: -14.2, y: -0.4 }));
      for (const [x, h, R] of [[-8.4, 6.5, 1.35], [-4.4, 11.5, 1.55], [0, 14.5, 1.7], [4.4, 12, 1.55], [8.4, 7.5, 1.3]]) g.add(berg(ctx, { R, h, schichten: 7, p: 0.26, farben: fels, gras: kappe, x, z: -12.4, y: 5.4 }));
      // Felsnische: links, rechts, dahinter, Sturz darüber; kleine Brocken rund um den Kopf
      L.push(K(2.4, 2.6, 2.2, -2.05, -0.1, 0.35, fels[0], 6), K(2.3, 2.9, 2.2, 2.15, -0.1, 0.2, fels[1], -7), K(3.2, 2.2, 1.6, 0, -0.1, -0.7, fels[2], 0), K(3.3, 1.5, 2.3, 0, 1.5, 0.35, fels[1], 2), K(4.6, 1.7, 2.6, 0.2, 2.8, -0.5, fels[0], -4), K(6.2, 2.2, 3, -0.3, 4.2, -1.6, fels[2], 5), K(3, 1.6, 2, -4.2, -0.1, -0.2, fels[2], 16), K(3, 1.9, 2, 4.4, -0.1, -0.3, fels[0], -18), K(9, 6.4, 3.4, 0, -0.1, -3.6, fels[1], 0), K(5.4, 3.4, 3, -6.4, -0.1, -2.6, fels[0], 9), K(5.4, 3.8, 3, 6.6, -0.1, -2.8, fels[2], -8), K(4, 2.4, 2.4, -9.4, -0.1, -1.2, fels[1], 20), K(4, 2.2, 2.4, 9.6, -0.1, -1.4, fels[0], -20));
      for (const [x, z, s] of [[-0.72, 1.35, 0.5], [0.7, 1.3, 0.46], [-0.42, 1.72, 0.3], [0.38, 1.75, 0.28], [0.02, 1.82, 0.22], [-1.15, 1.75, 0.42], [1.62, 1.6, 0.44]]) L.push(K(s, s * 0.75, s, x, -0.06, z, pick(r, fels), r() * 90));
    } else for (let i = 0; i < 90; i++) { const a = r() * 2 * PI, d = 3 + r() * 13, s = 0.3 + r() * r() * 2.6; if (Math.abs(Math.sin(a) * d) < 3 && Math.cos(a) * d - 6 - (Math.cos(a) > 0 ? 3 : 0) > -4) continue; L.push(K(s, s * 0.8, s, Math.sin(a) * d, -0.1, Math.cos(a) * d - 6 - (Math.cos(a) > 0 ? 3 : 0), pick(r, fels), r() * 90)); }
    for (let i = 0; i < 26; i++) { const a = r() * 2 * PI, d = 5 + r() * 13, s = 0.15 + r() * 0.35, x = Math.sin(a) * d, z = 4 + Math.cos(a) * d; if (Math.abs(x) < 1.6) continue; L.push(K(s, s * 0.7, s, x, -0.05, z, pick(r, fels), r() * 90)); }
    g.add(wuerfel(ctx, L, { rau: 0.96 }));
    g.add(wiesenzier(ctx, { R: 17, r0: 3, n: sn ? 0.001 : 110, gras: o.herbst ? ['#c2ad5a', '#a8924a'] : undefined, blumen: o.herbst ? ['#c2ad5a'] : undefined }));
    // Pfirsichwald: feste Plätze, je mehr „wald“, desto mehr und größer
    const P = []; for (let i = 0; i < 46; i++) { const seite = i % 2 ? 1 : -1, z = 3 + (i / 46) * 21, x = seite * (2.6 + ((i * 7) % 5) * 1.75 + (i % 3) * 0.5); P.push({ x: x + (r() - 0.5) * 0.7, z: z + (r() - 0.5) * 1.2, k: ((i * 17) % 46) / 46, q: 0.8 + r() * 0.5 }); }
    const da = P.filter((p) => p.k < o.wald).map((p) => ({ x: p.x, z: p.z, s: p.q * (0.55 + 0.45 * Math.min(1, (o.wald - p.k) * 3)) }));
    if (da.length) g.add(pfirsichbaeume(ctx, da, { frucht: 0.2, fruechte: 4 }));
    return g;
  },
});

registriereOrt({
  name: 'weststrasse', aliase: ['road_west', 'journey_road'],
  beschreibung: 'Die endlos lange Straße nach Westen: heller Sandweg durch grüne Hügel bis zu den fernen Bergen, rechts ein breiter Fluss (Wasserkante bei x ≈ 3.4), links Bäume und ein Meilenstein.',
  art: 'aussen', standard_licht: 'sagentag', schatten_radius: 13, kamera_grenzen: { min: [-22, 0.15, -30], max: [22, 18, 26] },
  parameter: { stein: { typ: 'text', max_laenge: 24, standard: 'INDIA|108,000 LI', beschreibung: 'Text auf dem Meilenstein („|“ = neue Zeile, leer = ohne Stein)' } },
  spots: { weg: spot([0, 0, 2], 0, 'stehen', 'auf dem Weg'), weg_links: spot([-1.2, 0, 2], 0, 'stehen', 'auf dem Weg links'), weg_rechts: spot([1.2, 0, 2], 0, 'stehen', 'auf dem Weg rechts'), ufer: spot([2.7, 0, 1], 90, 'stehen', 'am Flussufer, Blick zum Wasser'), fluss: spot([6, -0.5, 0], -90, 'ablage', 'mitten im Fluss', 0), rast: spot([-3.2, 0, 1.6], 30, 'stehen', 'Rastplatz im Gras links') },
  ansichten: { totale: { pos: [0.6, 3.4, 12], blick: [0, 1.6, -8], fov: 50, beschreibung: 'Straße bis zum Horizont' } },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), L = [], G = [];
    // Boden links vom Fluss und rechts davon, Weg aus Platten
    for (let z = -60; z <= 26; z += 4) { for (let x = -47.4; x <= 1; x += 4) L.push(K(4.1, 1, 4.1, x, -1 + (Math.abs(x) > 14 ? 0.35 * Math.sin(x * 0.6 + z * 0.4) + 0.4 : 0), z, hellig(pick(r, ['#76b94f', '#6db048', '#80c158']), (r() - 0.5) * 0.05))); L.push(K(1.2, 1, 4.1, 2.75 + 0.35 * Math.sin(z * 0.5), -1.06, z, '#d9c490', 0)); for (let x = 11; x <= 47; x += 4) L.push(K(4.1, 1, 4.1, x, -0.95 + 0.25 * r(), z, hellig(pick(r, ['#76b94f', '#6db048']), (r() - 0.5) * 0.05))); }
    for (let z = -60; z <= 26; z += 1.4) L.push(K(2.5 + r() * 0.4, 0.12, 1.5, Math.sin(z * 0.09) * 0.7 * Math.min(1, Math.abs(z) / 14), -0.09, z, hellig('#e3c88f', (r() - 0.5) * 0.07), (r() - 0.5) * 7));
    for (let i = 0; i < 46; i++) { const z = -34 + r() * 56, s = 0.18 + r() * 0.4; G.push(K(s, s * 0.7, s, 3.0 + r() * 0.5, -0.2, z, pick(r, ['#9aa0a9', '#878d98', '#aab0b8']), r() * 90)); }
    g.add(wuerfel(ctx, L, { rau: 0.97, rund: 0.02 }), wuerfel(ctx, G, { rau: 0.95 }));
    const w = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 90), wasserMaterial(ctx, '#3fa6dc', { deckkraft: 0.94, wiederholen: [2, 18] })); w.rotation.x = -PI / 2; w.position.set(6.9, -0.3, -16); g.add(keineVerdeckung(w));
    g.add(fernberge(ctx, { y: -2, R: 80, n: 15, h0: 12, h1: 30 }));
    const B = []; for (let i = 0; i < 22; i++) B.push({ x: i % 4 === 3 ? 13 + r() * 9 : -(4.6 + r() * 13), z: 7 - i * 2.1 + r(), s: 0.8 + r() * 0.6 });
    g.add(pfirsichbaeume(ctx, B, { kronen: ['#4f9a3d', '#5fae48', '#468a38', '#72bb55'], fruechte: 0, blueten: false }), wiesenzier(ctx, { R: 12, r0: 2.2, n: 0.001 }));
    const zl = String(o.stein || '').split('|').filter(Boolean);
    if (zl.length) { const s = new THREE.Group(); s.add(bau.kiste(0.95, 1.35, 0.3, '#a6abb4', { rund: 0.09, pos: [0, 0.62, 0] })); const tex = bau.canvasTextur(`meilenstein|${o.stein}`, 512, 512, (x, b, h) => { x.clearRect(0, 0, b, h); x.fillStyle = '#33363d'; x.textAlign = 'center'; x.textBaseline = 'middle'; const zh = 200; zl.forEach((t, i) => { let fs = 170; x.font = `${fs}px "Lilita One", sans-serif`; const q = x.measureText(t).width; if (q > b * 0.92) { fs *= (b * 0.92) / q; x.font = `${fs}px "Lilita One", sans-serif`; } x.fillText(t, b / 2, h / 2 + (i - (zl.length - 1) / 2) * zh * 0.8); }); }); const t = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.88), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })); t.position.set(0, 0.72, 0.156); s.add(t); s.position.set(-2.1, 0, 0.2); s.rotation.y = 0.28; g.add(s); }
    return g;
  },
});
