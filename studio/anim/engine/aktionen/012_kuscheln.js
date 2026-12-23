// Geste für Film 012 „Jack Can Stop Time“ (auch sonst nutzbar):
//   kuscheln – umarmt eine Figur ganz fest und legt die Wange an: Arme um den anderen, Oberkörper angelehnt, der
//              Kopf dreht sich zur Seite (Wange an Brust/Schulter), leichtes Wiegen. Anders als bei „umarmen“
//              (Kopf schaut den anderen an) bleibt das Gesicht so auch in der Seitenansicht für die Kamera sichtbar –
//              bei Klötzchenköpfen sieht man in einer Umarmung im Profil sonst kein Gesicht.
// Reine Funktion der Zeit.

import { registriereAktion } from '../registry.js';
import { clamp, EASING } from '../zeit.js';

const sanft = EASING.sanft;

registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0.35, aus: 0.35,
  name: 'kuscheln', aliase: ['umarmen_wange', 'wange_anlegen', 'hug_cheek'],
  beschreibung: 'Umarmt eine Figur ganz fest und legt die Wange an: Arme um den anderen, Kopf zur Seite gedreht (so bleibt das Gesicht auch in der Seitenansicht sichtbar), sanftes Wiegen. Beide nah voreinander (ca. 0.55 m).',
  standard_dauer: 2, ausdruck: 'geruehrt',
  parameter: {
    ziel: { typ: 'ziel', beschreibung: 'wen (Figur) – nur zur Orientierung, der Kopf dreht zur Seite statt hinzuschauen' },
    seite: { typ: 'wahl', werte: ['links', 'rechts'], standard: 'links', beschreibung: 'wohin der Kopf sich dreht (dorthin zeigt das Gesicht: zur Kamera)' },
    drehung: { typ: 'zahl', min: 0, max: 1.4, standard: 1.0, beschreibung: 'wie weit der Kopf zur Seite dreht (Bogenmaß, 1.0 ≈ 57°)' },
  },
  maske: ['arm_r', 'arm_l', 'kopf', 'koerper'],
  pose(l, d, p) {
    const s = p.seite === 'rechts' ? -1 : 1;
    const ein = sanft(clamp(l / 0.45));
    const w = 0.05 * Math.sin(l * 2.2);
    return {
      arm_r: [-1.3, 0.66, 0.05], arm_l: [-1.3, -0.66, -0.05],
      koerper: [0.14, 0.05 * s * ein, w],
      kopf: [0.1, s * p.drehung * ein, s * 0.2 * ein],
    };
  },
});
