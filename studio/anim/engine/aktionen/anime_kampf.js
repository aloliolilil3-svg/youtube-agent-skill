// Kampf-Gesten für Anime-Duelle (studio/anime/, z. B. „Kleiner Funke gegen riesigen Berg“) – familien-
// freundlich wie im Superhelden-Zeichentrick: Kampfstellung, Faustschlag, großes Ausholen, Stampfen,
// Aufladen, Drehschlag, Siegerpose, Faustgruß, Keuchen. Reine Mathematik (deterministisch); jede
// Geste funktioniert mit jedem Körper (Mensch, Tier, Riese).

import { registriereAktion } from '../registry.js';
import { keyframes, spiegel } from '../pose.js';
import { clamp, EASING } from '../zeit.js';

const PI = Math.PI;
const HAND1 = { typ: 'wahl', werte: ['rechts', 'links'], standard: 'rechts', beschreibung: 'welche Hand' };
const BEIN1 = { typ: 'wahl', werte: ['rechts', 'links'], standard: 'rechts', beschreibung: 'welches Bein' };
const sk = (info) => Math.min(3, Math.max(0.3, (info && info.masse && info.masse.skala) || 1));
const geste = (e) => registriereAktion({ art: 'geste', modus: 'ersetzen', ein: 0.15, aus: 0.25, ...e });
const seite = (p, k, schluessel = 'hand') => (p[schluessel] === 'links' ? spiegel(k) : k);

geste({
  name: 'anime_kampfstellung', aliase: ['anime_stance'],
  beschreibung: 'Anime-Kampfstellung: leicht geduckt, ein Bein vorn, Fäuste oben, federt auf den Fußballen (beliebig lang).',
  standard_dauer: 2, ausdruck: 'entschlossen',
  parameter: { tempo: { typ: 'zahl', min: 0.3, max: 4, standard: 1, beschreibung: 'Tempo des Federns' }, seite: { typ: 'wahl', werte: ['rechts', 'links'], standard: 'rechts', beschreibung: 'welche Faust vorn ist' } },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l', 'bein_r', 'bein_l', 'wurzel'],
  pose(l, d, p, info) {
    const f = Math.sin(2 * PI * 2.1 * p.tempo * l);
    const k = {
      koerper: [0.16 + 0.02 * f, 0.28, 0], kopf: [-0.12, -0.24, 0],
      arm_r: [-1.45 + 0.05 * f, 0.38, -0.12], arm_l: [-1.0 + 0.04 * f, -0.3, 0.2],
      bein_r: [0.22, 0, -0.12], bein_l: [-0.32, 0, 0.12],
      wurzel: [0, (-0.07 + 0.025 * Math.abs(f)) * sk(info), 0],
    };
    return p.seite === 'links' ? spiegel(k) : k;
  },
});

geste({
  name: 'anime_schlag', aliase: ['anime_punch'],
  beschreibung: 'Kräftiger Faustschlag nach vorn: kurz ausholen, zustoßen (Oberkörper dreht mit, Ausfallschritt), kurz halten.',
  standard_dauer: 0.8, ausdruck: 'entschlossen', ein: 0.06, aus: 0.22,
  parameter: { hand: HAND1, hoehe: { typ: 'zahl', min: -1, max: 1, standard: 0, beschreibung: 'Richtung des Schlags: 0 = gerade, + = nach oben, − = nach unten' }, staerke: { typ: 'zahl', min: 0.3, max: 1.5, standard: 1 } },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l', 'bein_r', 'bein_l', 'wurzel'],
  pose(l, d, p, info) {
    const s = p.staerke, z = -PI / 2 - 0.55 * p.hoehe;
    const k = keyframes([
      [0, { arm_r: [-0.7, 0.25, -0.2], arm_l: [-1.0, -0.3, 0.2], koerper: [0.05, 0, 0], wurzel: [0, 0, 0] }],
      [d * 0.28, { arm_r: [0.35 * s, 0.35, -0.4], arm_l: [-1.1, -0.35, 0.2], koerper: [0.0, -0.4 * s, 0], wurzel: [0, -0.03 * sk(info), -0.04 * sk(info)] }],
      [d * 0.42, { arm_r: [z, -0.05, -0.04], arm_l: [-0.5, -0.2, 0.25], koerper: [0.2 * s, 0.4 * s, 0], wurzel: [0, -0.06 * sk(info), 0.12 * s * sk(info)] }],
      [d * 0.8, { arm_r: [z, -0.05, -0.04], arm_l: [-0.5, -0.2, 0.25], koerper: [0.18 * s, 0.36 * s, 0], wurzel: [0, -0.06 * sk(info), 0.12 * s * sk(info)] }],
      [d, { arm_r: [-1.1, 0.2, -0.15], arm_l: [-0.9, -0.3, 0.2], koerper: [0.1, 0.1, 0], wurzel: [0, -0.03 * sk(info), 0.04 * sk(info)] }],
    ], l);
    k.bein_r = [0.25 * s, 0, -0.12]; k.bein_l = [-0.4 * s, 0, 0.12]; k.kopf = [-0.08, -0.15 * s, 0];
    return seite(p, k);
  },
});

geste({
  name: 'anime_ausholen', aliase: ['anime_windup'],
  beschreibung: 'Holt mit ganzer Kraft weit aus (Faust hinten oben, Oberkörper gedreht) und hält die Spannung – vor einem Riesenschlag.',
  standard_dauer: 1.2, ausdruck: 'entschlossen', ein: 0.2, aus: 0.2,
  parameter: { hand: HAND1 },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l', 'bein_r', 'bein_l', 'wurzel'],
  pose(l, d, p, info) {
    const u = EASING.raus(clamp(l / Math.max(0.3, d * 0.45)));
    const zitter = 0.015 * Math.sin(l * 70) * u;
    const k = {
      arm_r: [0.95 * u - 0.1 * (1 - u), 0.4 * u, -0.75 * u - 0.1], arm_l: [-1.2 * u - 0.1, -0.3, 0.3 * u],
      koerper: [-0.08 * u, -0.5 * u + zitter, 0.05 * u], kopf: [-0.05, 0.42 * u, 0],
      bein_r: [0.3 * u, 0, -0.15 * u], bein_l: [-0.3 * u, 0, 0.15 * u],
      wurzel: [0, -0.05 * u * sk(info), -0.05 * u * sk(info)],
    };
    return seite(p, k);
  },
});

geste({
  name: 'anime_stampfen', aliase: ['anime_stomp'],
  beschreibung: 'Hebt langsam ein Bein hoch (Arme zum Ausbalancieren) und stampft dann mit Wucht auf (am Ende der Geste).',
  standard_dauer: 1.4, ausdruck: 'entschlossen', ein: 0.15, aus: 0.3,
  parameter: { bein: BEIN1, heben: { typ: 'zahl', min: 0.3, max: 0.9, standard: 0.65, beschreibung: 'Anteil der Dauer, in dem das Bein hochgeht' } },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l', 'bein_r', 'bein_l', 'wurzel', 'skala'],
  pose(l, d, p, info) {
    const h = p.heben, s = sk(info);
    const k = keyframes([
      [0, { bein_r: [0, 0, -0.05], koerper: [0, 0, 0], arm_r: [-0.2, 0, -0.2], arm_l: [-0.2, 0, 0.2], wurzel: [0, 0, 0], skala: [1, 1, 1] }],
      [d * h, { bein_r: [-1.15, 0, -0.18], koerper: [-0.14, 0, 0.14], arm_r: [-0.6, 0, -0.75], arm_l: [-0.6, 0, 0.75], wurzel: [0, 0.04 * s, 0], skala: [1, 1, 1] }],
      [d * (h + 0.08), { bein_r: [-1.2, 0, -0.18], koerper: [-0.16, 0, 0.15], arm_r: [-0.65, 0, -0.8], arm_l: [-0.65, 0, 0.8], wurzel: [0, 0.05 * s, 0], skala: [1, 1, 1] }],
      [d * (h + 0.17), { bein_r: [0.05, 0, -0.12], koerper: [0.18, 0, 0], arm_r: [-0.2, 0, -0.5], arm_l: [-0.2, 0, 0.5], wurzel: [0, -0.07 * s, 0], skala: [1.04, 0.95, 1.04] }],
      [d, { bein_r: [0, 0, -0.08], koerper: [0.08, 0, 0], arm_r: [-0.15, 0, -0.3], arm_l: [-0.15, 0, 0.3], wurzel: [0, -0.03 * s, 0], skala: [1, 1, 1] }],
    ], l);
    k.bein_l = [0.05, 0, 0.08]; k.kopf = [0.1, 0, 0];
    return p.bein === 'links' ? spiegel(k) : k;
  },
});

geste({
  name: 'anime_aufladen', aliase: ['anime_charge'],
  beschreibung: 'Lädt Kraft auf: breiter Stand, Fäuste nach unten-außen geballt, ganzer Körper zittert vor Energie.',
  standard_dauer: 1.5, ausdruck: 'entschlossen', ein: 0.2, aus: 0.25,
  parameter: { staerke: { typ: 'zahl', min: 0.2, max: 2, standard: 1, beschreibung: 'wie stark der Körper zittert' } },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l', 'bein_r', 'bein_l', 'wurzel'],
  pose(l, d, p, info) {
    const s = sk(info), v = p.staerke;
    const z1 = Math.sin(l * 97) * 0.5 + Math.sin(l * 61) * 0.5;
    const z2 = Math.sin(l * 83 + 1) * 0.5 + Math.sin(l * 47 + 2) * 0.5;
    return {
      koerper: [0.14 + 0.012 * v * z1, 0.01 * v * z2, 0], kopf: [-0.16, 0, 0.01 * v * z2],
      arm_r: [0.18, 0.1, -0.6 + 0.03 * v * z1], arm_l: [0.18, -0.1, 0.6 - 0.03 * v * z2],
      bein_r: [0.02, 0, -0.26], bein_l: [0.02, 0, 0.26],
      wurzel: [0.008 * v * s * z2, -0.1 * s, 0],
    };
  },
});

geste({
  name: 'anime_drehschlag', aliase: ['anime_spin_punch'],
  beschreibung: 'Dreht sich einmal blitzschnell um sich selbst (Arme fliegen mit) und schlägt dann mit voller Wucht nach vorn.',
  standard_dauer: 0.9, ausdruck: 'entschlossen', ein: 0.05, aus: 0.2,
  parameter: { hand: HAND1, hoehe: { typ: 'zahl', min: -1, max: 1, standard: 0, beschreibung: 'Richtung des Schlags: 0 = gerade, − = nach unten' } },
  maske: ['kippen', 'koerper', 'kopf', 'arm_r', 'arm_l', 'bein_r', 'bein_l', 'wurzel'],
  pose(l, d, p, info) {
    const u = clamp(l / Math.max(d, 0.2));
    const dreh = 2 * PI * EASING.reinraus(clamp(u / 0.55));
    const schlag = EASING.raus(clamp((u - 0.55) / 0.15));
    const z = -PI / 2 - 0.55 * p.hoehe;
    const k = {
      kippen: [0, (p.hand === 'links' ? -1 : 1) * dreh, 0],
      arm_r: [z * schlag + (-0.3) * (1 - schlag), 0, -1.3 * (1 - schlag) - 0.05], arm_l: [-0.6 * schlag, 0, 1.2 * (1 - schlag) + 0.25 * schlag],
      koerper: [0.22 * schlag, 0.35 * schlag, 0], kopf: [-0.1, -0.2 * schlag, 0],
      bein_r: [0.25 * schlag, 0, -0.15], bein_l: [-0.35 * schlag, 0, 0.15],
      wurzel: [0, -0.05 * sk(info) * schlag, 0.1 * sk(info) * schlag],
    };
    return p.hand === 'links' ? spiegel(k) : k;
  },
});

geste({
  name: 'anime_siegerpose', aliase: ['anime_victory'],
  beschreibung: 'Siegerpose: reckt eine Faust hoch in den Himmel, die andere Hand in die Hüfte, kleiner Hüpfer am Anfang.',
  standard_dauer: 1.8, ausdruck: 'jubel', ein: 0.12, aus: 0.3,
  parameter: { hand: HAND1 },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l', 'wurzel'],
  pose(l, d, p, info) {
    const hops = 0.12 * sk(info) * Math.max(0, Math.sin(PI * clamp(l / 0.35)));
    const pump = 0.06 * Math.sin(l * 7);
    const k = { arm_r: [-0.25, 0.1, -2.85 + pump], arm_l: [0.35, 0, 0.55], koerper: [-0.1, 0.12, 0], kopf: [-0.22, 0.1, 0], wurzel: [0, hops, 0] };
    return seite(p, k);
  },
});

geste({
  name: 'anime_faustgruss', aliase: ['anime_fist_bump'],
  beschreibung: 'Faustgruß: streckt die Faust nach vorn (Neigung einstellbar – zu einem Riesen nach oben, zu einem Kind nach unten) und hält sie.',
  standard_dauer: 1.6, ausdruck: 'freude', ein: 0.25, aus: 0.3,
  parameter: { hand: HAND1, neigung: { typ: 'zahl', min: -60, max: 80, standard: 0, beschreibung: 'Grad: + = Faust nach oben, − = nach unten' } },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l'],
  pose(l, d, p) {
    const n = (p.neigung * PI) / 180;
    const k = { arm_r: [-PI / 2 - n, 0.12, -0.08], arm_l: [-0.1, 0, 0.12], koerper: [0.06, 0.12, 0], kopf: [-0.35 * Math.sin(n), -0.1, 0] };
    return seite(p, k);
  },
});

geste({
  name: 'anime_keuchen', aliase: ['anime_panting'],
  beschreibung: 'Keucht nach dem Kampf: vorgebeugt, Arme hängen nach vorn, Schultern heben und senken sich schnell.',
  standard_dauer: 2, ausdruck: 'erschoepft', ein: 0.25, aus: 0.3,
  parameter: {},
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l', 'wurzel'],
  pose(l, d, p, info) {
    const a = Math.sin(l * 2 * PI * 2.4);
    return { koerper: [0.34 + 0.05 * a, 0, 0], kopf: [-0.3 - 0.04 * a, 0, 0], arm_r: [-0.42, 0.15, -0.12], arm_l: [-0.42, -0.15, 0.12], wurzel: [0, (-0.04 + 0.012 * a) * sk(info), 0] };
  },
});
