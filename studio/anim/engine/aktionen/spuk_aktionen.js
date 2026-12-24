// Gesten für Gruselgeschichten (Film 095 „Never Whistle“, überall nutzbar): durch die Finger pfeifen, den Mantel zuhalten, jemanden mit
// beiden Armen abschirmen, mit langem Arm zugreifen. Reine Mathematik (deterministisch).
import { registriereAktion } from '../registry.js';
import { keyframes, spiegel } from '../pose.js';
const PI = Math.PI, sk = (info) => Math.min(3, Math.max(0.3, (info && info.masse && info.masse.skala) || 1));
const HAND1 = { typ: 'wahl', werte: ['rechts', 'links'], standard: 'rechts', beschreibung: 'welche Hand' };
const geste = (e) => registriereAktion({ art: 'geste', modus: 'ersetzen', ein: 0.1, aus: 0.2, ...e });
const seite = (p, k) => (p.hand === 'links' ? spiegel(k) : k);
const G01 = (x) => Math.min(1, Math.max(0, x)), weich = (x) => { const u = G01(x); return u * u * (3 - 2 * u); };

geste({
  name: 'pfiff', aliase: ['whistle', 'fingerpfiff'],
  beschreibung: 'Holt tief Luft (0–30 %), legt die Finger an den Mund und pfeift (ab 35 % bis zum Ende). Dazu den Effekt „pfeifwelle“ ab 35 % der Dauer. „kraft“ > 1 = mit ganzem Körper (Kampf).',
  standard_dauer: 1.1, ausdruck: 'pfeifen',
  parameter: { hand: HAND1, kraft: { typ: 'zahl', min: 0.3, max: 2, standard: 1, beschreibung: '1 = normal, 2 = der ganze Körper schnellt nach vorn' } },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l', 'bein_r', 'bein_l', 'wurzel'],
  pose(l, d, p, info) {
    const k = p.kraft, z = sk(info), mund = [-2.12, 0.6, 0.12], zit = 0.02 * Math.sin(l * 60) * (l > d * 0.36 ? 1 : 0), breit = 0.1 + 0.12 * (k - 0.3);
    const q = keyframes([
      [0, { arm_r: [-0.5, 0.2, -0.1], arm_l: [0.1, 0, 0.14], koerper: [0, 0, 0], kopf: [0, 0, 0], wurzel: [0, 0, 0] }],
      [d * 0.28, { arm_r: [-1.9, 0.5, 0.05], arm_l: [0.3 * k, 0, 0.3 * k], koerper: [-0.16 * k, 0.06, 0], kopf: [-0.2, 0, 0], wurzel: [0, 0.03 * z, -0.03 * z * k] }],
      [d * 0.38, { arm_r: mund, arm_l: [0.55 * k, 0, 0.4 * k], koerper: [0.2 * k, -0.05, 0], kopf: [0.02, 0, 0], wurzel: [0, -0.04 * z * k, 0.07 * z * k] }],
      [d * 0.86, { arm_r: [mund[0] - 0.04, mund[1], mund[2]], arm_l: [0.45 * k, 0, 0.34 * k], koerper: [0.15 * k, -0.04, 0], kopf: [-0.04, 0, 0], wurzel: [0, -0.03 * z * k, 0.05 * z * k] }],
      [d, { arm_r: [-1.6, 0.45, 0], arm_l: [0.2, 0, 0.2], koerper: [0.04, 0, 0], kopf: [0, 0, 0], wurzel: [0, 0, 0] }],
    ], l);
    q.kopf[2] += zit; q.bein_r = [0.1 * k, 0, -breit]; q.bein_l = [-0.16 * k, 0, breit]; return seite(p, q);
  },
});

geste({
  name: 'mantel_zuhalten', aliase: ['clutch_coat'],
  beschreibung: 'Hält sich mit beiden Armen den Mantel vor der Brust zu, beugt sich schützend darüber und zittert (verbirgt etwas).',
  standard_dauer: 2, ausdruck: 'besorgt',
  parameter: { zittern: { typ: 'zahl', min: 0, max: 1, standard: 0.4, beschreibung: 'wie stark das Zittern ist' }, beugen: { typ: 'zahl', min: 0, max: 1, standard: 0.5, beschreibung: 'wie weit vorgebeugt' } },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l'],
  pose(l, d, p) { const w = p.zittern * 0.035 * Math.sin(l * 41), v = 0.4 * p.beugen; return { arm_r: [-0.62 + w, 0, 0.5 + 0.4 * w], arm_l: [-0.5 - w, 0, -0.5 + 0.4 * w], koerper: [v + 0.4 * w, 0, w], kopf: [0.18 + 0.3 * p.beugen, 0.12 * Math.sin(l * 1.3), 0] }; },
});

geste({
  name: 'abschirmen', aliase: ['shield', 'beschuetzen'],
  beschreibung: 'Wölbt sich mit ausgebreiteten Armen schützend über etwas, das vor den Füßen ist (Mantel als Dach), stemmt sich gegen Druck von oben.',
  standard_dauer: 2, ausdruck: 'entschlossen',
  parameter: { druck: { typ: 'zahl', min: 0, max: 1, standard: 0.5, beschreibung: 'wie stark er zusammengedrückt wird' } },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l', 'bein_r', 'bein_l', 'wurzel'],
  pose(l, d, p, info) { const w = 0.03 * p.druck * Math.sin(l * 37), z = sk(info), e = weich(l / 0.3); return { arm_r: [-1.0 * e, 0, -0.95 * e + w], arm_l: [-1.0 * e, 0, 0.95 * e + w], koerper: [(0.42 + 0.2 * p.druck) * e, 0, w], kopf: [0.2 * e, 0, 0], bein_r: [-0.35 * e, 0, -0.2 * e], bein_l: [0.35 * e, 0, 0.2 * e], wurzel: [0, -0.1 * z * (0.6 + p.druck) * e, 0] }; },
});

geste({
  name: 'zugreifen', aliase: ['grab', 'langer_griff'],
  beschreibung: 'Streckt langsam einen (langen) Arm nach vorn, hält kurz still und zieht ihn ruckartig zu sich (Griff bei 60 % der Dauer).',
  standard_dauer: 1.6, ausdruck: 'neutral',
  parameter: { hand: HAND1, hoehe: { typ: 'zahl', min: -1, max: 1, standard: -0.2, beschreibung: '0 = waagerecht, − = nach unten, + = nach oben' } },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l'],
  pose(l, d, p) {
    const h = -PI / 2 - 0.7 * p.hoehe, q = keyframes([[0, { arm_r: [-0.2, 0, -0.05], koerper: [0, 0, 0] }], [d * 0.5, { arm_r: [h, 0.12, -0.02], koerper: [0.24, 0.12, 0] }], [d * 0.62, { arm_r: [h - 0.04, 0.12, -0.02], koerper: [0.28, 0.12, 0] }], [d * 0.76, { arm_r: [-0.9, 0.7, 0], koerper: [-0.05, -0.05, 0] }], [d, { arm_r: [-0.85, 0.75, 0], koerper: [0, 0, 0] }]], l);
    q.arm_l = [0.12, 0, 0.12]; q.kopf = [0.1, 0, 0]; return seite(p, q);
  },
});
