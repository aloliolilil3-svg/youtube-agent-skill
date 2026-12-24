// Accessoire für Film 011 „Schau dieses Geschenk nicht zu lange an“ (auch sonst nutzbar):
// sonnenbrille_stirn – die dunkle Sonnenbrille ist auf die Stirn hochgeschoben, die Augen sind frei
// („Sie hat doch geguckt!“). Gleiche Form wie „sonnenbrille“, nur nach oben gekippt.

import { registriereAccessoire, hole } from '../registry.js';
import { kiste, torus, material } from '../bau.js';

/** Augenmitte auf der Gesichtsebene (wie in figuren.js: Auge bei x = 256 ± 92, y = 236 von 512). */
function augenPos(k) { return { x: (92 / 512) * k.gesicht.b, y: k.mitte + ((256 - 236) / 512) * k.gesicht.h, z: k.gesicht.z }; }

if (!hole('accessoires', 'sonnenbrille_stirn')) registriereAccessoire({
  name: 'sonnenbrille_stirn', ort: 'kopf',
  beschreibung: 'Dunkle Sonnenbrille, hochgeschoben auf die Stirn – Augen frei („Sie hat doch geguckt!“).',
  baue(c, o) {
    const k = o.kopf, p = augenPos(k);
    const g = new c.THREE.Group();
    const rahmen = material('#1d1d22', { rau: 0.4 });
    const glasMat = material('#15151b', { rau: 0.15 });
    for (const s of [-1, 1]) {
      const ring = torus(0.068, 0.012, '#1d1d22', { material: rahmen }); ring.position.set(s * p.x, p.y, p.z + 0.03); g.add(ring);
      const glas = new c.THREE.Mesh(new c.THREE.CircleGeometry(0.066, 24), glasMat);
      glas.position.set(s * p.x, p.y, p.z + 0.028); glas.renderOrder = 3; glas.castShadow = false; g.add(glas);
      const buegel = kiste(0.012, 0.012, k.t * 0.55, '#1d1d22', { material: rahmen }); buegel.position.set(s * (k.b / 2 + 0.006), p.y + 0.01, p.z - k.t * 0.25); g.add(buegel);
      const seite = kiste(k.b / 2 - p.x - 0.06, 0.012, 0.012, '#1d1d22', { material: rahmen }); seite.position.set(s * (p.x + 0.068 + (k.b / 2 - p.x - 0.06) / 2), p.y + 0.01, p.z + 0.03); g.add(seite);
    }
    const steg = kiste(2 * p.x - 0.14, 0.014, 0.014, '#1d1d22', { material: rahmen }); steg.position.set(0, p.y + 0.012, p.z + 0.03); g.add(steg);
    // hochgeschoben: um die Augenhöhe nach hinten gekippt und auf die Stirn gesetzt
    const dreh = new c.THREE.Group(); dreh.add(g);
    g.position.set(0, -p.y, -p.z); dreh.position.set(0, p.y + 0.165 * (c.skala || 1), p.z + 0.012); dreh.rotation.x = -0.38;
    return dreh;
  },
});
