// Geste für Film 010 „Bei uns malt man mit Atemwolken“ (auch sonst nutzbar):
// tief Luft holen und mit aller Kraft hauchen – erst zurücklehnen und Schultern hoch, dann nach vorn
// beugen, Fäuste nach hinten, kleines Zittern vor Anstrengung. Gesicht dabei: „hauchen_kraft“.
// Reine Funktion der Zeit (lokal = Sekunden seit Beginn der Geste).

import { registriereAktion } from '../registry.js';
import { clamp, EASING } from '../zeit.js';

const PI = Math.PI;
const rampe = (u, a, b) => EASING.sanft(clamp((u - a) / Math.max(b - a, 1e-6)));

registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0.15, aus: 0.25,
  name: 'kraft_hauchen', aliase: ['hauchen_mit_kraft', 'atem_pressen'],
  beschreibung: 'Holt tief Luft und haucht mit aller Kraft: zurücklehnen, dann nach vorn beugen, Fäuste nach hinten, Zittern (Gesicht: hauchen_kraft).',
  standard_dauer: 1.0, ausdruck: 'hauchen_kraft',
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l', 'wurzel'],
  pose(l, d) {
    const u = clamp(l / Math.max(d, 1e-3));
    const ein = rampe(u, 0, 0.3) * (1 - rampe(u, 0.3, 0.45));   // Luft holen
    const aus = rampe(u, 0.3, 0.5);                                // hauchen
    const zit = 0.025 * Math.sin(2 * PI * 9 * l) * aus;
    return {
      koerper: [-0.14 * ein + 0.24 * aus + zit, 0, 0],
      kopf: [-0.16 * ein - 0.05 * aus, 0, 0],
      arm_r: [-0.1 * ein + 0.45 * aus, 0, -0.35 * ein - 0.12 * aus],
      arm_l: [-0.1 * ein + 0.45 * aus, 0, 0.35 * ein + 0.12 * aus],
      wurzel: [0, 0.03 * ein, 0],
    };
  },
});
