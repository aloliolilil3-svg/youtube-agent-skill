// Requisit für Film 013 „In dieser Stadt wird jede Zeichnung lebendig“ (auch sonst nutzbar):
//   sportwagen – flacher, keilförmiger Sportwagen (≈ 4.3 m) in glänzendem Gold mit rotem Rennstreifen, großem
//                Heckspoiler und Goldfelgen – genau wie die Zeichnung im Skizzenbuch. Vorderseite = +Z (Fahrtrichtung);
//                fährt mit dem Effekt „bewegen“ (Räder drehen sich mit).
// animiere() setzt den Grundzustand (Räder still, Größe nach „zeichnung_lebt“) jedes Bild zurück.

import { registriereRequisit } from '../registry.js';
import { hellig } from '../farben.js';
import { grund013 } from './013_bauteile.js';

const PI = Math.PI;

registriereRequisit({
  name: 'sportwagen', aliase: ['goldener_sportwagen', 'sports_car'],
  beschreibung: 'Flacher Sportwagen (≈ 4.3 m) in glänzendem Gold mit rotem Rennstreifen, Heckspoiler und Goldfelgen – fährt mit „bewegen“ (Räder drehen sich).',
  groesse: 4.3, griff: 'beide',
  parameter: {
    farbe: { typ: 'farbe', standard: '#f2bf2a', beschreibung: 'Lack (Gold)' },
    streifen: { typ: 'farbe', standard: '#e2412f', beschreibung: 'Rennstreifen' },
    felgen: { typ: 'farbe', standard: '#ffe07a', beschreibung: 'Felgen' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const g = new THREE.Group();
    const lack = new THREE.MeshStandardMaterial({ color: new THREE.Color(o.farbe), metalness: 0.45, roughness: 0.26, emissive: new THREE.Color(o.farbe), emissiveIntensity: 0.06 });
    const glas = new THREE.MeshStandardMaterial({ color: 0x1f2a38, metalness: 0.3, roughness: 0.08 });
    const B = 1.9;
    // Karosserie: Seitenprofil (z, y), entlang x extrudiert
    const profil = [[-2.15, 0.3], [-2.2, 0.7], [-1.95, 0.84], [-0.95, 0.9], [0.45, 0.9], [1.55, 0.76], [2.16, 0.6], [2.22, 0.38], [2.06, 0.26]];
    const form = new THREE.Shape(profil.map(([z, y]) => new THREE.Vector2(z, y)));
    const kar = new THREE.Mesh(new THREE.ExtrudeGeometry(form, { depth: B - 0.12, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 3, curveSegments: 4 }), lack);
    // Profil-x = Länge → nach der Drehung um −90° entlang +Z; die Extrusion (Breite) läuft dann nach −X → mittig schieben
    kar.rotation.y = -PI / 2; kar.position.x = (B - 0.12) / 2; kar.castShadow = kar.receiveShadow = true; g.add(kar);
    // Kabine (dunkles Glas) mit goldenem Dachstreifen
    const kab = [[-0.98, 0.86], [-0.5, 1.2], [0.32, 1.22], [0.98, 0.86]];
    const kabine = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape(kab.map(([z, y]) => new THREE.Vector2(z, y))), { depth: 1.42, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 2 }), glas);
    kabine.rotation.y = -PI / 2; kabine.position.x = 1.42 / 2; kabine.castShadow = true; g.add(kabine);
    const dach = bau.kiste(1.36, 0.05, 0.86, o.farbe, { material: lack, pos: [0, 1.235, -0.09] }); g.add(dach);
    // Rennstreifen an beiden Seiten und über die Haube
    const rot = bau.material(o.streifen, { rau: 0.35 });
    for (const s of [-1, 1]) { const st = bau.kiste(0.02, 0.1, 4.0, o.streifen, { material: rot, pos: [s * (B / 2 + 0.005), 0.56, 0.02], schatten: false }); g.add(st); }
    // Spoiler hinten
    g.add(bau.kiste(1.86, 0.06, 0.36, o.farbe, { material: lack, pos: [0, 1.16, -1.98] }));
    for (const s of [-1, 1]) { g.add(bau.kiste(0.08, 0.3, 0.12, '#2a2a30', { pos: [s * 0.62, 0.99, -1.98] })); g.add(bau.kiste(0.04, 0.22, 0.4, o.streifen, { material: rot, pos: [s * 0.95, 1.14, -1.98] })); }
    // Lichter: vorn hell (leuchten nachts), hinten rot; Kühlergrill
    const licht = new THREE.MeshStandardMaterial({ color: 0xfff6d8, emissive: new THREE.Color('#fff1c0'), emissiveIntensity: 0.35 });
    if (ctx.leuchtend) ctx.leuchtend(licht, { tag: 0.35, nacht: 2.4 });
    for (const s of [-1, 1]) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.1, 0.08), licht); l.position.set(s * 0.62, 0.6, 2.17); l.rotation.x = -0.35; g.add(l);
      g.add(bau.kiste(0.46, 0.09, 0.05, '#ff2a22', { leuchten: 0.9, pos: [s * 0.6, 0.74, -2.19] }));
    }
    g.add(bau.kiste(1.0, 0.12, 0.05, '#1d1d22', { pos: [0, 0.4, 2.2] }));
    // Räder (Gruppen mit Drehachse x – „bewegen“ dreht sie)
    const R = 0.38, BR = 0.3;
    const raeder = [];
    const reifenMat = bau.material('#1d1d22', { rau: 0.85 });
    const felgeMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(o.felgen), metalness: 0.6, roughness: 0.25 });
    for (const [x, z] of [[-0.9, 1.38], [0.9, 1.38], [-0.9, -1.32], [0.9, -1.32]]) {
      const rad = new THREE.Group();
      const reifen = bau.zylinder(R, R, BR, '#1d1d22', { material: reifenMat, segmente: 20 }); reifen.rotation.z = PI / 2; rad.add(reifen);
      const felge = bau.zylinder(R * 0.6, R * 0.6, BR + 0.02, o.felgen, { material: felgeMat, segmente: 10 }); felge.rotation.z = PI / 2; rad.add(felge);
      for (let i = 0; i < 5; i++) { const sp = bau.kiste(BR + 0.04, R * 0.95, 0.06, hellig(o.felgen, -0.2), { material: felgeMat }); sp.rotation.x = (i / 5) * PI; rad.add(sp); }
      rad.position.set(x, R, z); g.add(rad); raeder.push(rad);
    }
    g.userData.raeder = raeder; g.userData.rad_radius = R;
    return g;
  },
  animiere: grund013,
});
