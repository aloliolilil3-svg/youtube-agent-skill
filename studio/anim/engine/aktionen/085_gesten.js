// Film 085 (Teich-Monster/Kappa): tiefe Verbeugung mit einstellbarer Tiefe, Hände am Deckel, am Boden, am Hut …
// „gebeugt“ ist dieselbe Haltung ohne Ein- und Ausschwingen – für Schnitte mitten in der Bewegung.
import { registriereAktion } from '../registry.js';
const HAENDE = { typ: 'wahl', werte: ['seite', 'deckel', 'boden', 'ruecken', 'schale', 'tablett', 'stups'], standard: 'seite', beschreibung: 'wo die Hände sind' };
const HOCH = [0, 0, 3.04];
function arme(h, a) {
  if (h === 'deckel') return { arm_r: [0, 0, -3.08], arm_l: [-0.35 * a, 0, 0.12] };
  if (h === 'boden') return { arm_r: [-a, 0, -0.12], arm_l: [-a, 0, 0.12] };
  if (h === 'ruecken') return { arm_r: [0.75, 0.35, 0], arm_l: [0.75, -0.35, 0] };
  if (h === 'schale') return { arm_r: [0, 0, -2.75], arm_l: [0, 0, 2.75] };
  if (h === 'tablett') return { arm_r: [-1.62, 0.26, 0], arm_l: [-1.62, -0.26, 0] };
  if (h === 'stups') return { arm_r: [0, 0, -3.08], arm_l: [-1.25, -0.25, 0] };
  return { arm_r: [0.12, 0, -0.06], arm_l: [0.12, 0, 0.06] };
}
for (const [name, ein, aus, aliase] of [['verbeugen_tief', 0.3, 0.3, ['deep_bow']], ['gebeugt', 0, 0, ['bowed_already']]]) registriereAktion({ art: 'geste', modus: 'ersetzen', ein, aus, name, aliase,
  beschreibung: name === 'gebeugt' ? 'schon tief verbeugt (wie verbeugen_tief, aber ohne Ein- und Ausschwingen) – für Schnitte mitten in der Bewegung' : 'tiefe Verbeugung mit einstellbarer Tiefe; bleibt unten, bis die Aktion endet (haende: wo die Hände sind)', standard_dauer: 1.6,
  parameter: { tiefe: { typ: 'zahl', min: 0, max: 2.4, standard: 0.95, beschreibung: 'Oberkörper (rad)' }, nicken: { typ: 'zahl', min: -1.6, max: 1.2, standard: 0.15, beschreibung: 'Kopf (rad)' }, drehen: { typ: 'zahl', min: -1.2, max: 1.2, standard: 0, beschreibung: 'Kopf zur Seite (rad)' }, haende: HAENDE, zittern: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'zittern' } },
  maske: ['koerper', 'arm_r', 'arm_l', 'kopf'],
  pose(l, d, p) { const z = (p.zittern || 0) * 0.03 * Math.sin(l * 47); return { koerper: [p.tiefe + z, 0, z], kopf: [p.nicken, p.drehen || 0, 0], ...arme(p.haende, p.tiefe) }; } });
registriereAktion({ art: 'geste', modus: 'ersetzen', ein: 0.2, aus: 0.3, name: 'deckel_halten', aliase: [],
  beschreibung: 'rechte Hand hält den Deckel auf der Kopfschale (Accessoire kopfschale_deckel) fest', standard_dauer: 1.6, parameter: {}, maske: ['arm_r'], pose() { return { arm_r: [0, 0, -3.08] }; } });
