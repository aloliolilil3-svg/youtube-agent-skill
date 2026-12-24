// Gesten für die gezeichneten Tiere aus Film 013 (auch sonst nutzbar):
//   gackern – Huhn gackert: Kopf ruckt vor und zurück, Schnabel geht auf und zu, Körper wippt
//   steigen – Einhorn bäumt sich auf: stellt sich auf die Hinterbeine, Vorderbeine strampeln in der Luft

import { registriereAktion } from '../registry.js';
import { clamp, EASING } from '../zeit.js';

const PI = Math.PI;
const sanft = EASING.sanft;

registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0.08, aus: 0.2,
  name: 'gackern', aliase: ['cluck', 'gack', 'gackgack'],
  beschreibung: 'Gackert wie ein Huhn: Kopf ruckt vor und zurück, Schnabel bzw. Mund geht auf und zu, der Körper wippt (Riesenhuhn – bei Menschen sieht es albern aus).',
  standard_dauer: 1.4, mund: true,
  parameter: { tempo: { typ: 'zahl', min: 0.3, max: 3, standard: 1, beschreibung: 'Geschwindigkeit (1 = drei Gackser pro Sekunde)' } },
  maske: ['kopf', 'koerper', 'wurzel'],
  pose(l, d, p) {
    const r = Math.sin(2 * PI * 3 * (p.tempo ?? 1) * l);
    return { kopf: [0.3 * Math.max(0, r) - 0.12 * Math.max(0, -r), 0, 0], koerper: [0.07 * r, 0, 0], wurzel: [0, 0.02 * Math.abs(r), 0.05 * r] };
  },
});

registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0.3, aus: 0.35,
  name: 'steigen', aliase: ['aufbaeumen', 'rear_up'],
  beschreibung: 'Bäumt sich auf (Körper „einhorn“): stellt sich auf die Hinterbeine, die Vorderbeine strampeln in der Luft – „Hüü!“ (gut beim Erscheinen oder vor dem Losgaloppieren).',
  standard_dauer: 1.5,
  parameter: { steil: { typ: 'zahl', min: 0.1, max: 1, standard: 0.55, beschreibung: 'wie steil (1 = senkrecht)' } },
  maske: ['kippen', 'arm_r', 'arm_l', 'kopf'],
  pose(l, d, p) {
    const u = clamp(l / Math.max(d, 0.5));
    const k = u < 0.35 ? sanft(u / 0.35) : u > 0.75 ? 1 - sanft((u - 0.75) / 0.25) : 1;
    const paddel = Math.sin(l * 13);
    const st = (p.steil ?? 0.55) * 1.25;
    return { kippen: [-st * k, 0, 0], arm_r: [(-1.5 - 0.6 * paddel) * k, 0, 0], arm_l: [(-1.5 + 0.6 * paddel) * k, 0, 0], kopf: [-0.25 * k, 0, 0] };
  },
});
