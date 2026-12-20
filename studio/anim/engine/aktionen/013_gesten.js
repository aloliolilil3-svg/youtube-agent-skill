// Gesten für Film 013 „In dieser Stadt wird alles lebendig, was du zeichnest“ (auch sonst nutzbar):
//   traene_kullert – eine einzelne 3D-Träne quillt unter einem Auge hervor und kullert die Wange hinunter
//                    (Posen-Schlüssel „traene“, gezeichnet von figuren-extra/013_gesicht.js; nur Körper „mensch“)
//   panikarme      – rudert in Panik mit beiden Armen über dem Kopf (beim Wegrennen)
//   grosser_bissen – führt das mit beiden Händen Gehaltene zum weit offenen Mund (die Hände bleiben dort, auch
//                    wenn das Essen verschwindet – der Mund bleibt offen, Gesicht selbst setzen)
//   auffangen      – fängt etwas Großes auf, das von oben in die Arme fällt (Arme hoch, Aufprall, federn)
//   zeichnen       – zeichnet in ein Skizzenbuch: eine Hand hält das Buch schräg vor die Brust, die andere zeichnet

import { registriereAktion } from '../registry.js';
import { clamp, EASING } from '../zeit.js';
import { spiegel } from '../pose.js';

const PI = Math.PI;
const sanft = EASING.sanft;

registriereAktion({
  art: 'geste', modus: 'addieren', ein: 0.12, aus: 0.3,
  name: 'traene_kullert', aliase: ['einzelne_traene', 'traene_rollt', 'tear_roll'],
  beschreibung: 'Eine einzelne glänzende Träne quillt unter einem Auge hervor, kullert langsam die Wange hinunter (nasse Spur) und tropft am Kinn ab; der Kopf sinkt leicht (Gesicht während der Geste: „traurig_traene“ – mit "ausdruck" an der Aktion dauerhaft ein anderes). Nur Körper „mensch“; für Großaufnahmen.',
  standard_dauer: 2.8, ausdruck: 'traurig_traene',
  parameter: {
    seite: { typ: 'wahl', werte: ['rechts', 'links'], standard: 'rechts', beschreibung: 'unter welchem Auge: rechts = rechtes Auge der Figur (im Bild links, wenn sie zur Kamera schaut)' },
    kopf_senken: { typ: 'zahl', min: 0, max: 1, standard: 0.5, beschreibung: 'wie weit der Kopf dabei sinkt (0 = gar nicht)' },
  },
  maske: ['traene', 'kopf'],
  pose(l, d, p) {
    const u = clamp(l / Math.max(d, 0.4));
    const s = p.seite === 'links' ? 1 : -1;
    return { traene: [1, u, s], kopf: [0.16 * (p.kopf_senken ?? 0.5) * sanft(clamp(l / 0.9)), 0, 0] };
  },
});

registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0.12, aus: 0.25,
  name: 'panikarme', aliase: ['arme_rudern', 'flail', 'panisch_rudern'],
  beschreibung: 'Rudert in Panik mit beiden Armen über dem Kopf und schaut sich dabei um (zusammen mit „rennen_zu“: Flucht vor dem Riesenhuhn); Gesicht während der Geste: „panik“.',
  standard_dauer: 2, ausdruck: 'panik',
  parameter: {
    tempo: { typ: 'zahl', min: 0.3, max: 3, standard: 1, beschreibung: 'Geschwindigkeit (1 = normal)' },
    zurueckschauen: { typ: 'bool', standard: true, beschreibung: 'Kopf dreht sich immer wieder nach hinten (zum Verfolger)' },
  },
  maske: ['arm_r', 'arm_l', 'kopf'],
  pose(l, d, p) {
    const f = 2 * PI * 3.1 * (p.tempo ?? 1);
    const a = Math.sin(f * l), b = Math.sin(f * l + 2.3);
    const kopfY = p.zurueckschauen === false ? 0 : 0.75 * Math.sin(2 * PI * 0.55 * (p.tempo ?? 1) * l);
    return {
      arm_r: [-0.35 + 0.4 * a, 0.15, -2.45 + 0.45 * a],
      arm_l: [-0.35 + 0.4 * b, -0.15, 2.45 - 0.45 * b],
      kopf: [-0.12, kopfY, 0.06 * a],
    };
  },
});

registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0.2, aus: 0.3,
  name: 'grosser_bissen', aliase: ['big_bite', 'reinbeissen', 'zum_mund'],
  beschreibung: 'Will kräftig abbeißen: führt das mit beiden Händen Gehaltene (vorher „halten“ mit "hand": "beide") zum Mund und beugt sich vor; die Hände bleiben dort, solange die Geste läuft – auch wenn das Essen verschwindet. Gesicht selbst setzen, z. B. "ausdruck": "bissbereit", danach „enttaeuscht“.',
  standard_dauer: 1.6,
  parameter: { vorbeugen: { typ: 'zahl', min: 0, max: 1.5, standard: 1, beschreibung: 'wie weit sich Kopf und Oberkörper zum Essen beugen' } },
  maske: ['arm_r', 'arm_l', 'kopf', 'koerper'],
  pose(l, d, p) {
    const hoch = sanft(clamp(l / 0.5));
    const v = p.vorbeugen ?? 1;
    const arm = -1.0 - 0.72 * hoch;
    return {
      arm_r: [arm, 0.3 + 0.12 * hoch, 0], arm_l: [arm, -0.3 - 0.12 * hoch, 0],
      koerper: [0.1 * hoch * v, 0, 0], kopf: [0.07 * hoch * v, 0, 0],
    };
  },
});

registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0.1, aus: 0.3,
  name: 'auffangen', aliase: ['catch_big', 'gross_auffangen'],
  beschreibung: 'Fängt etwas Großes auf, das von oben in die Arme fällt: Arme gehen hoch, beim Aufprall („fang“ Sekunden nach Beginn) sackt die Figur ein und federt nach, danach Arme vorn wie beim Halten mit beiden Händen (dazu „halten“ mit "hand": "beide" zur Fang-Zeit).',
  standard_dauer: 1.3,
  parameter: {
    fang: { typ: 'zahl', min: 0.1, max: 3, standard: 0.45, beschreibung: 'Sekunden nach Beginn, wann es in den Armen landet' },
    wucht: { typ: 'zahl', min: 0, max: 2, standard: 1, beschreibung: 'wie schwer es ist (wie tief die Figur einsackt)' },
  },
  maske: ['arm_r', 'arm_l', 'koerper', 'kopf', 'wurzel'],
  pose(l, d, p) {
    const tf = p.fang ?? 0.45, W = p.wucht ?? 1;
    const s = Math.max(0, l - tf);
    const dip = l >= tf ? Math.sin(PI * Math.min(1, s / 0.45)) * Math.exp(-1.8 * s) : 0;
    const hoch = l < tf ? sanft(clamp(l / Math.max(tf, 0.1))) : 1 - sanft(clamp(s / 0.28));
    const armX = -1.0 - 0.95 * hoch + 0.28 * dip * W;
    return {
      arm_r: [armX, 0.26, -0.12 * hoch], arm_l: [armX, -0.26, 0.12 * hoch],
      koerper: [0.14 * dip * W - 0.06 * hoch, 0, 0],
      kopf: [-0.28 * hoch + 0.12 * dip * W, 0, 0],
      wurzel: [0, -0.09 * dip * W, 0],
      skala: [1 + 0.04 * dip * W, 1 - 0.06 * dip * W, 1 + 0.04 * dip * W],
    };
  },
});

registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0.25, aus: 0.3,
  name: 'zeichnen', aliase: ['malen', 'draw', 'skizzieren'],
  beschreibung: 'Zeichnet in ein Skizzenbuch: eine Hand hält das Buch schräg vor die Brust (vorher „halten“ mit dieser Hand), die andere Hand (mit Stift) zeichnet in kleinen schnellen Strichen, Kopf gesenkt (Gesicht: „konzentriert“); „eifrig“ = große, schnelle Striche. Geht im Stehen und Sitzen.',
  standard_dauer: 2.5, ausdruck: 'konzentriert',
  parameter: {
    hand: { typ: 'wahl', werte: ['rechts', 'links'], standard: 'rechts', beschreibung: 'Hand mit dem Stift (die andere hält das Buch)' },
    tempo: { typ: 'zahl', min: 0.3, max: 3, standard: 1, beschreibung: 'Geschwindigkeit der Striche (1 = normal)' },
    eifrig: { typ: 'bool', standard: false, beschreibung: 'große, schnelle Striche (aufgeregt, „schnell, schnell!“)' },
  },
  maske: ['arm_r', 'arm_l', 'kopf', 'koerper'],
  pose(l, d, p) {
    const f = p.tempo ?? 1, g = p.eifrig ? 1.9 : 1;
    const s1 = Math.sin(2 * PI * 3.6 * f * g * l), s2 = Math.sin(2 * PI * 2.3 * f * g * l + 1);
    const teil = {
      arm_r: [-0.94 + 0.05 * g * s1, 0.62 + 0.07 * g * s2, 0.04],
      arm_l: [-1.02, -0.6, -0.08],
      kopf: [0.34, 0.04 * Math.sin(l * 1.3), 0.03],
      koerper: [0.1, 0.03 * g * s2, 0],
    };
    return p.hand === 'links' ? spiegel(teil) : teil;
  },
});
