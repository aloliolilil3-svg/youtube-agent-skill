// Requisiten für das Anime-Duell „Kleiner Funke gegen riesigen Berg“ (studio/anime/):
//   anime_basaltsaeule  sechseckige Basaltsäule (Grollos Säulenbeben) – mit leuchtender Spitze;
//                       mit dem Effekt „bewegen“ aus dem Boden schießen lassen (Start unter y = 0)
//   anime_kiesel        kleiner Kieselstein (schwebt mit dem Effekt „schweben“ hoch, wenn Grollo Kraft sammelt)

import { registriereRequisit } from '../registry.js';
import { hex } from '../farben.js';
import { canvasTextur } from '../bau.js';

const PI = Math.PI;

function basaltTex(f) {
  return canvasTextur(`anime_saeule|${f}`, 128, 512, (x, b, h, r) => {
    x.fillStyle = f; x.fillRect(0, 0, b, h);
    for (let i = 0; i < 40; i++) { x.fillStyle = r() < 0.5 ? 'rgba(0,0,0,0.13)' : 'rgba(150,170,200,0.10)'; x.fillRect(r() * b, 0, 2 + r() * 4, h); }
    x.strokeStyle = 'rgba(15,17,22,0.5)'; x.lineWidth = 2;
    for (let i = 0; i < 5; i++) { const y = r() * h; x.beginPath(); x.moveTo(0, y); x.lineTo(b, y + (r() - 0.5) * 8); x.stroke(); }
    for (let i = 0; i < 8; i++) { x.fillStyle = `rgba(214,220,190,${0.3 + r() * 0.3})`; x.beginPath(); x.ellipse(r() * b, r() * h, 3 + r() * 6, 2 + r() * 5, 0, 0, 7); x.fill(); }
  });
}

registriereRequisit({
  name: 'anime_basaltsaeule',
  beschreibung: 'Sechseckige Basaltsäule mit hellgrün leuchtender Spitze (Säulenbeben) – mit „bewegen“ aus dem Boden schießen lassen.',
  groesse: 2,
  parameter: {
    hoehe: { typ: 'zahl', min: 0.2, max: 12, standard: 2, beschreibung: 'Höhe (m)' },
    radius: { typ: 'zahl', min: 0.1, max: 3, standard: 0.5, beschreibung: 'Radius (m)' },
    farbe: { typ: 'farbe', standard: '#3b4049', beschreibung: 'Basaltgrau' },
    leuchten: { typ: 'farbe', standard: '#c8f56a', beschreibung: 'Farbe der leuchtenden Spitze' },
    glut: { typ: 'zahl', min: 0, max: 4, standard: 1.2, beschreibung: 'Leuchtkraft der Spitze (0 = aus)' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const g = new THREE.Group();
    const mat = bau.material('#ffffff', { map: basaltTex(hex(o.farbe)), rau: 0.85 });
    const geo = new THREE.CylinderGeometry(o.radius * 0.97, o.radius, o.hoehe, 6, 1);
    geo.rotateY(PI / 6); geo.translate(0, o.hoehe / 2, 0);
    const s = new THREE.Mesh(geo, mat); s.castShadow = true; s.receiveShadow = true; g.add(s);
    // Fugen (dunkle Kanten) und leuchtende Spitze
    const kappeGeo = new THREE.CylinderGeometry(o.radius * 0.9, o.radius * 0.97, 0.08, 6, 1); kappeGeo.rotateY(PI / 6);
    const kappe = new THREE.Mesh(kappeGeo, new THREE.MeshStandardMaterial({ color: new THREE.Color('#20261a'), emissive: new THREE.Color(hex(o.leuchten)), emissiveIntensity: o.glut, roughness: 0.6 }));
    kappe.position.y = o.hoehe + 0.035; g.add(kappe);
    if (o.glut > 0) {
      const fuge = new THREE.Mesh(new THREE.BoxGeometry(0.035, o.hoehe * 0.6, 0.03), new THREE.MeshStandardMaterial({ color: new THREE.Color('#20261a'), emissive: new THREE.Color(hex(o.leuchten)), emissiveIntensity: o.glut * 0.7 }));
      fuge.position.set(0, o.hoehe * 0.62, o.radius * Math.cos(PI / 6) + 0.005); g.add(fuge);
    }
    return g;
  },
});

registriereRequisit({
  name: 'anime_kiesel',
  beschreibung: 'Kleiner, kantiger Kieselstein (z. B. schwebend, wenn ein Riese Kraft sammelt).',
  groesse: 0.25,
  parameter: { farbe: { typ: 'farbe', standard: '#b8b0a2' }, groesse_m: { typ: 'zahl', min: 0.03, max: 1, standard: 0.16, beschreibung: 'Durchmesser (m)' } },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const k = bau.kugel(0.5, o.farbe, { detail: 0, rau: 0.95 });
    k.scale.set(o.groesse_m, o.groesse_m * 0.75, o.groesse_m * 0.9);
    k.position.y = o.groesse_m * 0.37; k.rotation.set(0.4, 0.7, 0.2);
    const g = new THREE.Group(); g.add(k);
    return g;
  },
});
