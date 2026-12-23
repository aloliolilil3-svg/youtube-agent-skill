// Effekt für Film 081 Teil 2 „The Gods Made My Match“ (auch sonst nutzbar):
//   baum_faellt – fällt ein Requisit „waldbaum“ (oder jedes Requisit mit userData.faellen): erst neigt es sich langsam
//                 (es knackt), dann kippt es immer schneller um den Stumpf in seine „fallrichtung“, kracht nach
//                 „aufprall“ Sekunden ins Gras, federt einmal nach und bleibt liegen. Staub, Druckwelle und Ton beim
//                 Aufschlag als eigene Effekte/Geräusche zur selben Zeit (von + aufprall) dazulegen.
// Rein zeitabhängig: das Requisit stellt sich jedes Bild auf seinen Grundzustand, danach setzt der Effekt den Winkel.

import { registriereEffekt } from '../registry.js';
import { clamp } from '../zeit.js';

const BLEIBT = 1e6;   // Nachlauf: Ergebnis bleibt bis zum Szenenende
const ID = { typ: 'text', muster: '^[a-z][a-z0-9_]{0,23}$', muster_text: 'Requisit-ID wie im Drehbuch (z. B. "baum1").', beschreibung: 'ID eines Requisits „waldbaum“ dieser Szene', pflicht: true };

/** Hülle des Requisits mit dieser ID in der Szene (oder Fehler mit klarer Meldung). */
function huelle(objekt, id) {
  let g = objekt.parent;
  while (g && !(g.name || '').startsWith('szene:')) g = g.parent;
  const h = g ? g.getObjectByName(`requisit:${id}`) : null;
  if (!h) throw new Error(`Effekt „baum_faellt“: Requisit „${id}“ gibt es in dieser Szene nicht (unter "requisiten" der Szene anlegen).`);
  return h;
}

registriereEffekt({
  name: 'baum_faellt', aliase: ['baum_faellen', 'umstuerzen', 'tree_fall', 'timber'],
  beschreibung: 'Fällt ein Requisit „waldbaum“: neigt sich erst langsam (knackt), kippt dann immer schneller um den Stumpf in seine „fallrichtung“, kracht nach „aufprall“ Sekunden ins Gras, federt einmal nach und bleibt liegen (Staub und Ton beim Aufschlag als eigene Effekte dazulegen).',
  standard_dauer: 1.6, welt: true, nachlauf: BLEIBT,
  parameter: {
    requisit: ID,
    aufprall: { typ: 'zahl', min: 0.2, max: 6, standard: 1.2, beschreibung: 'Sekunden nach „von“ bis zum Aufschlag im Gras (der Rest der Dauer ist Nachfedern)' },
    federn: { typ: 'zahl', min: 0, max: 20, standard: 6, beschreibung: 'so viele Grad hüpft die Krone nach dem Aufschlag wieder hoch' },
    knacken: { typ: 'zahl', min: 0, max: 0.6, standard: 0.3, beschreibung: 'Anteil der Fallzeit, in dem er sich erst nur ein wenig neigt (zögerndes Knacken)' },
  },
  erzeuge(ctx, o) {
    const objekt = new ctx.THREE.Group();
    let inner = null;
    return {
      objekt,
      update(l, info) {
        if (!inner) {
          inner = huelle(objekt, o.requisit).children[0];
          if (!inner || typeof inner.userData.faellen !== 'function') throw new Error(`Effekt „baum_faellt“: Requisit „${o.requisit}“ kann nicht gefällt werden (geht mit „waldbaum“).`);
        }
        const T = Math.max(0.05, Math.min(o.aufprall, Math.max(info.dauer, 0.06) - 0.01));
        let w;
        if (l < T) {
          const u = clamp(l / T), k = o.knacken;
          // zögerndes Neigen (bis 7 %), dann beschleunigt wie im freien Fall
          w = u < k ? 0.07 * Math.sin((u / Math.max(k, 1e-3)) * Math.PI / 2) : 0.07 + 0.93 * Math.pow((u - k) / Math.max(1 - k, 1e-3), 2.1);
        } else {
          const v = clamp((l - T) / Math.max(info.dauer - T, 0.05));
          w = 1 - (o.federn / 90) * Math.sin(Math.PI * Math.min(1, v * 1.6)) * (1 - v);
        }
        inner.userData.faellen(Math.min(1, w));
      },
    };
  },
});
