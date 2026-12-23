// Erweiterung des Körpers „anime_grollo“ (dazugekommen am 23.12.2026 für Film 081 Teil 2, allgemein nutzbar):
// Grollo kann seine Säulen-Fäuste öffnen.
//   Posen-Schlüssel „faust_offen“ = [rechts, links, 0]: 0 = Faust wie gebaut … 1 = Hand flach offen. Ist der Wert
//   größer als 0, wird die Faust gegen eine Hand aus Handfläche, vier zweigliedrigen Säulen-Fingern und einem
//   Daumen getauscht; die Finger rollen sich mit dem Wert auf bzw. strecken sich. Die Handfläche zeigt nach vorn
//   (+Z des hängenden Arms) – mit dem Arm nach vorn gestreckt also nach oben (etwas darauf legen/zeigen).
//   Posen-Schlüssel „faust_glut“ = [rechts, links, 0] (0..1, Farbe „leuchten“ des Körpers): in der fast geschlossenen
//   Faust leuchtet etwas – das Licht scheint zwischen Fingern und Handfläche heraus (nur mit „faust_offen“ > 0).
//   Gesten dafür: „hand_oeffnen“, „faust_an_brust“, „faust_heben“ (aktionen/081_teil2.js).
// Ohne den Schlüssel bleibt alles genau wie gebaut (die neue Hand ist unsichtbar).
// Technik wie figuren-extra/081_figuren.js: umhüllt baue() und setzePose() des registrierten Körpers. Diese Datei
// muss nach anime_grollo.js geladen werden (alphabetisch: „anime_grollo.js“ < „anime_grollo_hand.js“).

import { hole } from '../registry.js';
import { kiste } from '../bau.js';

const grollo = hole('koerper', 'anime_grollo');
if (!grollo) throw new Error('anime_grollo_hand.js: Körper „anime_grollo“ fehlt (anime_grollo.js muss zuerst geladen sein).');

// Maße in Grollo-Einheiten (groesse 1, Arm hängt entlang −Y, vorn = +Z); Faustmitte bei y = −1.36
const FINGER = [[-0.3, 0.3, 0.24], [-0.1, 0.33, 0.27], [0.1, 0.32, 0.26], [0.3, 0.27, 0.22]];   // x, Grundglied, Endglied
const ZU = { c1: 1.55, c2: 1.75, dx: -1.25, dz: 0.55 };      // Faust: Finger eingerollt, Daumen quer davor
const AUF = { c1: 0.1, c2: 0.06, dx: -0.15, dz: -0.6 };      // offen: Finger fast gestreckt, Daumen abgespreizt
const glatt = (u) => { const x = u < 0 ? 0 : u > 1 ? 1 : u; return x * x * (3 - 2 * x); };

function saeulenGeo(THREE, r, laenge) {
  const g = new THREE.CylinderGeometry(r * 0.95, r, laenge, 6, 1);
  g.rotateY(Math.PI / 6);
  g.translate(0, -laenge / 2, 0);            // Oberkante am Gelenk
  return g;
}

/** Offene Hand am Arm-Gelenk „arm“ (sx = 1 rechter Arm, −1 linker Arm) – gibt { setze(k) } zurück. */
function baueHand(THREE, arm, sx, glutFarbe) {
  const inner = arm.children.find((c) => c.isGroup);
  if (!inner) return { setze() {} };
  const faust = inner.children.filter((m) => m.isMesh && m.position.y < -1.2);
  const block = faust.find((m) => m.geometry && m.geometry.type !== 'CylinderGeometry') || faust[0];
  const saeule = faust.find((m) => m.geometry && m.geometry.type === 'CylinderGeometry') || block;
  if (!block) return { setze() {} };
  const mat = block.material, mat2 = saeule.material;

  const hand = new THREE.Group(); hand.visible = false; hand.name = 'offene_hand'; inner.add(hand);
  const flaeche = kiste(0.84, 0.6, 0.34, '#ffffff', { rund: 0.1, material: mat, pos: [0, -1.31, -0.05] });
  hand.add(flaeche);
  const finger = [];
  for (const [x, l1, l2] of FINGER) {
    const f1 = new THREE.Group(); f1.position.set(x * sx, -1.58, 0.0); hand.add(f1);
    f1.add(new THREE.Mesh(saeulenGeo(THREE, 0.105, l1), mat2));
    const f2 = new THREE.Group(); f2.position.set(0, -l1 + 0.02, 0); f1.add(f2);
    f2.add(new THREE.Mesh(saeulenGeo(THREE, 0.098, l2), mat2));
    finger.push([f1, f2]);
  }
  // Daumen an der Außenseite (rechter Arm: −X), zwei Glieder
  const d1 = new THREE.Group(); d1.rotation.order = 'ZXY'; d1.position.set(-sx * 0.4, -1.2, 0.04); hand.add(d1);
  d1.add(new THREE.Mesh(saeulenGeo(THREE, 0.105, 0.26), mat2));
  const d2 = new THREE.Group(); d2.position.set(0, -0.24, 0); d1.add(d2);
  d2.add(new THREE.Mesh(saeulenGeo(THREE, 0.095, 0.22), mat2));
  hand.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  // Glut in der Faust (etwas Leuchtendes liegt darin): heller Kern vor der Handfläche, wirft keinen Schatten
  const glutMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(glutFarbe || '#c8f56a'), transparent: true, opacity: 1, depthWrite: false });
  const glut = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.46, 0.26), glutMat);
  glut.position.set(0, -1.38, 0.2); glut.visible = false; glut.castShadow = false; glut.userData.keine_verdeckung = true;
  hand.add(glut);

  let offen = false;
  return {
    setze(k0, g0 = 0) {
      const k = k0 > 1 ? 1 : k0;
      if (!(k > 0.001)) {
        if (offen) { for (const m of faust) m.visible = true; hand.visible = false; glut.visible = false; offen = false; }
        return;
      }
      glut.visible = g0 > 0.01;
      glutMat.opacity = Math.min(1, Math.max(0, g0));
      if (!offen) { for (const m of faust) m.visible = false; hand.visible = true; offen = true; }
      const u = glatt(k);
      const c1 = ZU.c1 + (AUF.c1 - ZU.c1) * u, c2 = ZU.c2 + (AUF.c2 - ZU.c2) * u;
      finger.forEach(([f1, f2], i) => { f1.rotation.x = -c1 * (1 - 0.04 * i); f2.rotation.x = -c2; });
      d1.rotation.x = ZU.dx + (AUF.dx - ZU.dx) * u;
      d1.rotation.z = sx * (ZU.dz + (AUF.dz - ZU.dz) * u);
      d2.rotation.x = -0.5 * (1 - u);
    },
  };
}

const baueVorher = grollo.baue;
grollo.baue = (ctx, a) => {
  const fig = baueVorher(ctx, a);
  const THREE = ctx.THREE;
  const glutFarbe = typeof a.leuchten === 'string' ? a.leuchten : '#c8f56a';
  const haende = [baueHand(THREE, fig.gelenke.arm_r, 1, glutFarbe), baueHand(THREE, fig.gelenke.arm_l, -1, glutFarbe)];
  const setzePose = fig.setzePose;
  fig.setzePose = (p) => {
    setzePose(p);
    const f = p.faust_offen, g = p.faust_glut;
    haende[0].setze(Array.isArray(f) ? f[0] : 0, Array.isArray(g) ? g[0] : 0);
    haende[1].setze(Array.isArray(f) ? f[1] : 0, Array.isArray(g) ? g[1] : 0);
  };
  return fig;
};
