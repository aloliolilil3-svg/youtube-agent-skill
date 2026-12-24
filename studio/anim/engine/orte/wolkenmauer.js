// Schauplatz der Geschichte 126, Teil 2: wolkenmauer (Wehrgang hoch über den Wolken, dahinter Platz für den Riesen). Eigener Entwurf.
import { registriereOrt } from '../registry.js';
import { spot } from '../bibliothek/teile.js';
import { K, wuerfel, pick } from '../bibliothek/sagen.js';
registriereOrt({
  name: 'wolkenmauer', aliase: ['cloud_wall'], art: 'aussen', standard_licht: 'neonabend', schatten_radius: 20, kamera_grenzen: { min: [-14, 0.12, -12], max: [14, 26, 46] },
  beschreibung: 'Breiter Wehrgang einer Stadtmauer hoch über den Wolken (Boden y 0, x ±15, z −3 bis 40), Zinnen mit Neonlampen hinten bei z −4, dahinter Wolkenmeer und ferne Berge. Platz für den `seeriese` bei (0,−9,−17). mauer: false = nur Wolken, Wiesenhügel und Berge (Riese ganz sichtbar bei (0,0,−14)).',
  parameter: { mauer: { typ: 'bool', standard: true, beschreibung: 'Wehrgang mit Zinnen' } },
  spots: { mitte: spot([0, 0, 3], 0, 'stehen', 'Mitte des Wehrgangs'), zinne: spot([0, 0, -2], 180, 'stehen', 'an den Zinnen') },
  ansichten: { totale: { pos: [0.4, 3.4, 18], blick: [0, 5, -12], fov: 54, beschreibung: 'Wehrgang und Wolken' } },
  baue(ctx, o) {
    const { THREE, zufall: r } = ctx, g = new THREE.Group(), L = [], N = [], C = [];
    if (o.mauer !== false) {
      for (let x = -15; x <= 15; x += 2) for (let z = -3; z <= 41; z += 2) L.push(K(1.96, 1, 1.96, x, -1 - r() * 0.04, z, pick(r, ['#9a92c8', '#8f87be', '#a59dd2'])));
      for (let x = -15; x <= 15; x += 1) { L.push(K(0.98, 1.0, 0.9, x, 0, -4.2, pick(r, ['#7a72ac', '#857db6']))); if (((x + 30) % 4) < 2) L.push(K(0.98, 0.8, 0.9, x, 1.0, -4.2, '#a59dd2')); }
      for (let x = -14; x <= 14; x += 4) { N.push(K(0.36, 0.4, 0.36, x + 1.5, 1.0, -4.1, x % 8 ? '#3af0c8' : '#ff7ad8')); }
      for (const s of [-1, 1]) { L.push(K(4, 9, 4, s * 13.5, 0, -6, '#8a82bc'), K(4.8, 1, 4.8, s * 13.5, 9, -6, '#a59dd2')); for (let i = 0; i < 4; i++) L.push(K(4.4 - i * 1.1, 1.3, 4.4 - i * 1.1, s * 13.5, 10 + i * 1.3, -6, '#ff5a8a')); N.push(K(0.9, 1.8, 0.1, s * 13.5, 4.4, -3.95, '#ffe08a')); }
    } else for (let x = -30; x <= 30; x += 2.4) for (let z = -34; z <= 44; z += 2.4) L.push(K(2.36, 1, 2.36, x, -1 + 0.25 * r() - (Math.abs(x) < 9 ? 0.2 : 0), z, pick(r, ['#3f9a6a', '#48a874', '#378c60'])));
    for (let i = 0; i < 9; i++) { const x = -48 + i * 12, h = 9 + r() * 10; for (let j = 0; j < 4; j++) L.push(K(13 - j * 3, h / 4 + 0.1, 8 - j * 1.6, x, -9 + j * h / 4, -62 - (i % 2) * 6, j === 3 ? '#e8e6ff' : pick(r, ['#5a5aa8', '#6464b4']))); }
    for (let i = 0; i < (o.mauer !== false ? 90 : 14); i++) { const x = -40 + r() * 80, z = -52 + r() * 40, y = o.mauer !== false ? -9 + r() * 3 : 14 + r() * 8, b = 4 + r() * 6; if (o.mauer === false && Math.abs(x) < 16) continue; C.push(K(b, 1.6 + r() * 1.4, b * 0.7, x, y, z, pick(r, ['#c8b8f0', '#d8c8ff', '#e8d8ff'])), K(b * 0.6, 1.4, b * 0.5, x + r(), y + 1.6, z, '#efe4ff')); }
    g.add(wuerfel(ctx, L, { rau: 0.88, rund: 0.05 }), wuerfel(ctx, N, { rau: 0.3, rund: 0.05, leuchten: 0.6, leucht_farbe: '#ffffff', schatten: false })); if (C.length) g.add(wuerfel(ctx, C, { rau: 0.95, rund: 0.2, schatten: false })); return g;
  },
});
