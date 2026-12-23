// Gesten für die Sagen-Serien (093 Affenkönig, 094 Gott des Zorns): von oben draufhauen (Stock, Stab, Hammer), Stab
// wirbeln, Schneidersitz-Meditation, Brusttrommeln, sich vor Schmerz den Kopf halten, 6-7-Handwackeln.
// Reine Mathematik (deterministisch).
import { registriereAktion } from '../registry.js';
import { keyframes, spiegel } from '../pose.js';
import { clamp, EASING } from '../zeit.js';
const PI = Math.PI, sk = (info) => Math.min(3, Math.max(0.3, (info && info.masse && info.masse.skala) || 1));
const HAND1 = { typ: 'wahl', werte: ['rechts', 'links'], standard: 'rechts', beschreibung: 'welche Hand' };
const geste = (e) => registriereAktion({ art: 'geste', modus: 'ersetzen', ein: 0.12, aus: 0.22, ...e });
const seite = (p, k) => (p.hand === 'links' ? spiegel(k) : k);

geste({
  name: 'hau_drauf', aliase: ['bonk', 'overhead_strike'],
  beschreibung: 'Holt über dem Kopf aus und haut von oben nach vorn (Stock, Stab, Hammer in der Hand schwingt mit). Der Treffer liegt bei etwa 45 % der Dauer.',
  standard_dauer: 0.6, ausdruck: 'entschlossen', ein: 0.05, aus: 0.18,
  parameter: { hand: HAND1, tief: { typ: 'zahl', min: -1, max: 1, standard: 0, beschreibung: '0 = Treffer auf Kopfhöhe, + = tiefer (Boden), − = höher' }, beide: { typ: 'bool', standard: false, beschreibung: 'beide Hände am Stab' }, staerke: { typ: 'zahl', min: 0.3, max: 1.5, standard: 1, beschreibung: 'Wucht (Oberkörper geht mit)' } },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l', 'bein_r', 'bein_l', 'wurzel'],
  pose(l, d, p, info) {
    const s = p.staerke, z = -1.72 + 0.85 * p.tief, b = p.beide, L = (x, y, w) => [x, -y, -w];
    const auf = [-2.95, 0.05, -0.12], ab = [z, 0.1, -0.05], ruhe = [-0.95, 0.1, -0.12];
    const k = keyframes([
      [0, { arm_r: ruhe, arm_l: b ? L(...ruhe) : [0.1, 0, 0.12], koerper: [0, 0, 0], wurzel: [0, 0, 0] }],
      [d * 0.28, { arm_r: auf, arm_l: b ? L(...auf) : [0.3, 0, 0.3], koerper: [-0.14 * s, 0.1, 0], wurzel: [0, 0.03 * sk(info), -0.04 * sk(info)] }],
      [d * 0.45, { arm_r: ab, arm_l: b ? L(...ab) : [0.45, 0, 0.35], koerper: [0.26 * s, -0.08, 0], wurzel: [0, -0.05 * s * sk(info), 0.1 * s * sk(info)] }],
      [d * 0.56, { arm_r: [ab[0] - 0.16, ab[1], ab[2]], arm_l: b ? L(ab[0] - 0.16, ab[1], ab[2]) : [0.4, 0, 0.32], koerper: [0.2 * s, -0.06, 0], wurzel: [0, -0.03 * s * sk(info), 0.08 * s * sk(info)] }],
      [d, { arm_r: ruhe, arm_l: b ? L(...ruhe) : [0.1, 0, 0.12], koerper: [0.03, 0, 0], wurzel: [0, 0, 0] }],
    ], l);
    k.bein_r = [0.18 * s, 0, -0.08]; k.bein_l = [-0.24 * s, 0, 0.08]; k.kopf = [0.06, 0, 0];
    return seite(p, k);
  },
});

geste({
  name: 'stab_wirbeln', aliase: ['spin_staff'],
  beschreibung: 'Hält beide Arme nach vorn und kreist mit den Händen – mit einem Stab, dessen „wirbel“ > 0 ist, wirbelt er wie ein Propeller.',
  standard_dauer: 1.6, ausdruck: 'entschlossen',
  parameter: { hand: HAND1, tempo: { typ: 'zahl', min: 0.3, max: 6, standard: 2.4, beschreibung: 'Runden pro Sekunde' } },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l', 'bein_r', 'bein_l', 'wurzel'],
  pose(l, d, p, info) {
    const a = 2 * PI * p.tempo * l;
    return seite(p, { arm_r: [-1.6 + 0.16 * Math.sin(a), 0.45 + 0.12 * Math.cos(a), 0], arm_l: [-1.45 - 0.16 * Math.sin(a), -0.5 + 0.12 * Math.cos(a), 0], koerper: [0.05, 0.12 * Math.sin(a * 0.5), 0], kopf: [-0.05, -0.08 * Math.sin(a * 0.5), 0], bein_r: [0.2, 0, -0.14], bein_l: [-0.24, 0, 0.14], wurzel: [0, -0.05 * sk(info), 0] });
  },
});

geste({
  name: 'kopf_halten', aliase: ['headache', 'hold_head'],
  beschreibung: 'Hält sich mit beiden Händen den Kopf und krümmt sich (Kopfschmerz, Stirnreif drückt, Verzweiflung).',
  standard_dauer: 1.8, ausdruck: 'ko', ein: 0.18, aus: 0.3,
  parameter: { staerke: { typ: 'zahl', min: 0.2, max: 2, standard: 1, beschreibung: 'wie stark er sich krümmt' } },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l', 'wurzel', 'bein_r', 'bein_l'],
  pose(l, d, p, info) {
    const s = p.staerke, z = Math.sin(2 * PI * 7 * l) * 0.03 * s, w = Math.sin(2 * PI * 1.3 * l);
    return { arm_r: [-2.55 + z, 0.5, 0.42], arm_l: [-2.55 - z, -0.5, -0.42], koerper: [0.24 * s + 0.05 * w, 0.14 * s * w, 0.05 * s * w], kopf: [0.2 * s, 0.1 * w, z * 2], bein_r: [-0.18 * s, 0, -0.1], bein_l: [-0.12 * s, 0, 0.1], wurzel: [0.02 * w * s, -0.06 * s * sk(info), 0] };
  },
});

geste({
  name: 'schneidersitz', aliase: ['meditate', 'lotus'],
  beschreibung: 'Sitzt im Schneidersitz mit den Händen auf den Knien (Meditation, brav warten). „hoehe“ > 0 = schwebt dabei.',
  standard_dauer: 3, ausdruck: 'neutral', ein: 0.3, aus: 0.3,
  parameter: { hoehe: { typ: 'zahl', min: 0, max: 5, standard: 0, beschreibung: 'Schwebehöhe (m)' } },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l', 'bein_r', 'bein_l', 'wurzel'],
  pose(l, d, p, info) {
    const a = Math.sin(2 * PI * 0.4 * l);
    return { bein_r: [-1.45, 0.62, -0.5], bein_l: [-1.45, -0.62, 0.5], arm_r: [-0.75, -0.18, -0.2], arm_l: [-0.75, 0.18, 0.2], koerper: [0.02 + 0.015 * a, 0, 0], kopf: [0.02, 0, 0], wurzel: [0, (-0.5 + (p.hoehe ? 0.05 * a : 0)) * sk(info) + p.hoehe, 0] };
  },
});

geste({
  name: 'sechs_sieben', aliase: ['six_seven', 'waage'],
  beschreibung: 'Wackelt mit beiden offenen Händen abwechselnd auf und ab, als wöge er etwas ab (der „6-7“-Witz).',
  standard_dauer: 1.6, ausdruck: 'grinsen',
  parameter: { tempo: { typ: 'zahl', min: 0.3, max: 4, standard: 1.6, beschreibung: 'Wackler pro Sekunde' } },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l'],
  pose(l, d, p) {
    const a = Math.sin(2 * PI * p.tempo * l);
    return { arm_r: [-1.2 + 0.32 * a, -0.1, -0.22], arm_l: [-1.2 - 0.32 * a, 0.1, 0.22], koerper: [0, 0, 0.05 * a], kopf: [0, 0, -0.08 * a] };
  },
});

geste({
  name: 'brust_trommeln', aliase: ['chest_beat'],
  beschreibung: 'Trommelt sich stolz oder wütend auf die Brust.',
  standard_dauer: 1.4, ausdruck: 'rasend',
  parameter: { tempo: { typ: 'zahl', min: 0.5, max: 6, standard: 3, beschreibung: 'Schläge pro Sekunde' } },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l', 'bein_r', 'bein_l'],
  pose(l, d, p) {
    const a = Math.sin(2 * PI * p.tempo * l), u = Math.max(0, a), v = Math.max(0, -a);
    return { arm_r: [-1.25 - 0.25 * u, 0.75 + 0.35 * u, -0.35 * v], arm_l: [-1.25 - 0.25 * v, -0.75 - 0.35 * v, 0.35 * u], koerper: [-0.1, 0.05 * a, 0], kopf: [-0.15, 0, 0], bein_r: [0, 0, -0.14], bein_l: [0, 0, 0.14] };
  },
});
void clamp; void EASING;
