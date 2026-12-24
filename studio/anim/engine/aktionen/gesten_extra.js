// Weitere Gesten (überlagern die Haltung, dürfen sich überlappen): Essen, Trinken, Lesen, Schreiben,
// Melden, Streicheln, Knopf drücken, Tür öffnen, Treten, Freudendrehung, Salto, Hopsen, Angstsprung,
// Tänze, Leerlauf-Varianten (gähnen, strecken, kratzen, Fuß tippen, umschauen, spähen, zappeln),
// Zittern/Brummen, Tier-Gesten (wedeln, flattern, schnappen, bellen, schnüffeln) u. a.
// Alles reine Funktionen der Zeit (lokal = Sekunden seit Beginn der Geste) → deterministisch.
// Gelenk-Konventionen: siehe engine/pose.js und DREHBUCH.md („Für Entwickler: Aktionen“).

import { registriereAktion } from '../registry.js';
import { spiegel, keyframes } from '../pose.js';
import { clamp, EASING } from '../zeit.js';

const PI = Math.PI;
const sanft = EASING.sanft;
const HAND = { typ: 'wahl', werte: ['rechts', 'links', 'beide'], standard: 'rechts', beschreibung: 'welche Hand' };
const HAND1 = { typ: 'wahl', werte: ['rechts', 'links'], standard: 'rechts', beschreibung: 'welche Hand' };
const TEMPO = { typ: 'zahl', min: 0.25, max: 4, standard: 1, beschreibung: 'Geschwindigkeit der Bewegung (1 = normal)' };
const ZIEL = (b) => ({ typ: 'ziel', beschreibung: b });

/** Teilpose für die rechte Seite entwerfen; „links“ spiegelt, „beide“ legt die gespiegelte linke Seite dazu. */
function seitig(p, rechts, feld = 'hand') {
  const h = p[feld] || 'rechts';
  if (h === 'rechts') return rechts;
  const gesp = spiegel(rechts);
  if (h === 'links') return gesp;
  const out = { ...rechts };
  if (gesp.arm_l) out.arm_l = gesp.arm_l;
  if (gesp.bein_l && rechts.bein_r) out.bein_l = gesp.bein_l;
  return out;
}
/** 0→1→0 über [a, b] (sanft), außerhalb 0. */
function buckel(u, a, b) { if (u <= a || u >= b) return 0; return Math.sin(PI * (u - a) / (b - a)); }
/** 0..1 sanft zwischen a und b. */
const rampe = (u, a, b) => sanft(clamp((u - a) / Math.max(b - a, 1e-6)));

function geste(e) { return registriereAktion({ art: 'geste', modus: 'ersetzen', ein: 0.22, aus: 0.28, ...e }); }

// ---------------------------------------------------------------- Essen, Trinken, Lesen, Schreiben
geste({
  name: 'essen', aliase: ['eat', 'futtern', 'abbeissen'],
  beschreibung: 'Isst: führt die Hand (mit dem gehaltenen Essen) immer wieder zum Mund und kaut.',
  standard_dauer: 2.4, ausdruck: 'lecker', mund: true,
  parameter: { hand: HAND1, tempo: TEMPO },
  maske: ['arm_r', 'arm_l', 'kopf'],
  pose(l, d, p) {
    const z = 0.5 - 0.5 * Math.cos(2 * PI * 0.9 * p.tempo * l);
    return seitig(p, { arm_r: [-1.55 - 0.75 * z, 0.45 + 0.25 * z, 0.08], kopf: [0.08 - 0.06 * z, 0, 0.04 * Math.sin(l * 9)] });
  },
});

geste({
  name: 'trinken', aliase: ['drink', 'schluerfen'],
  beschreibung: 'Trinkt: Hand (mit Becher/Flasche) zum Mund, Kopf in den Nacken.',
  standard_dauer: 2, ein: 0.3, aus: 0.3,
  parameter: { hand: HAND1 },
  maske: ['arm_r', 'arm_l', 'kopf', 'koerper'],
  pose(l, d, p) {
    const u = clamp(l / Math.max(d, 0.4));
    const kipp = rampe(u, 0.15, 0.45) * (1 - rampe(u, 0.85, 1));
    return seitig(p, { arm_r: [-2.15 - 0.35 * kipp, 0.62, 0.12], kopf: [-0.1 - 0.32 * kipp, 0, 0], koerper: [-0.06 * kipp, 0, 0] });
  },
});

geste({
  name: 'lesen', aliase: ['read', 'zeitung_lesen'],
  beschreibung: 'Liest: hält etwas (Zeitung, Buch – vorher „halten“ mit beiden Händen) vor sich, Kopf leicht gesenkt, blättert ab und zu um.',
  standard_dauer: 3, ein: 0.35, aus: 0.35,
  parameter: { blaettern: { typ: 'bool', standard: true, beschreibung: 'zwischendurch umblättern' } },
  maske: ['arm_r', 'arm_l', 'kopf'],
  pose(l, d, p) {
    const bl = p.blaettern ? buckel((l % 2.6) / 2.6, 0.7, 0.95) : 0;
    return { arm_r: [-1.12, 0.36, 0.05], arm_l: [-1.12 + 0.25 * bl, -0.36 - 0.5 * bl, -0.05], kopf: [0.18, 0.12 * Math.sin(l * 0.9), 0.03] };
  },
});

geste({
  name: 'schreiben', aliase: ['write', 'kritzeln'],
  beschreibung: 'Schreibt (am Tisch/Pult oder in der Luft): Hand kritzelt, Kopf gesenkt, konzentriert.',
  standard_dauer: 2.5, ausdruck: 'konzentriert',
  parameter: { hand: HAND1, tempo: TEMPO },
  maske: ['arm_r', 'arm_l', 'kopf', 'koerper'],
  pose(l, d, p) {
    const f = p.tempo;
    return seitig(p, { arm_r: [-0.95 + 0.05 * Math.sin(2 * PI * 4.7 * f * l), 0.48 + 0.09 * Math.sin(2 * PI * 2.9 * f * l), 0.02], arm_l: [-0.7, -0.35, 0], kopf: [0.36, 0.05 * Math.sin(l * 1.7), 0.04], koerper: [0.14, 0, 0] });
  },
});

geste({
  name: 'telefonieren', aliase: ['phone', 'anrufen'],
  beschreibung: 'Hält die Hand (mit Handy) ans Ohr und redet.',
  standard_dauer: 2.5, mund: true,
  parameter: { hand: HAND1 },
  maske: ['arm_r', 'arm_l', 'kopf'],
  pose(l, d, p) {
    return seitig(p, { arm_r: [-2.45, 0.95, -0.1], kopf: [0.03 * Math.sin(l * 3), 0.1, -0.12], arm_l: [-0.5 - 0.25 * Math.max(0, Math.sin(l * 2.1)), -0.25, 0.1] });
  },
});

// ---------------------------------------------------------------- Schule, Alltag
geste({
  name: 'melden', aliase: ['raise_hand', 'aufzeigen', 'finger_hoch'],
  beschreibung: 'Meldet sich (Schule): reckt einen Arm gerade nach oben und wippt eifrig.',
  standard_dauer: 1.8, ein: 0.18,
  parameter: { hand: HAND1 },
  maske: ['arm_r', 'arm_l', 'kopf', 'wurzel'],
  pose(l, d, p) {
    const w = Math.sin(2 * PI * 2.3 * l);
    return seitig(p, { arm_r: [-0.12 + 0.05 * w, 0, -2.95 + 0.06 * w], kopf: [-0.12, 0, -0.08], wurzel: [0, 0.03 + 0.015 * Math.abs(w), 0] });
  },
});

geste({
  name: 'streicheln', aliase: ['pet', 'kraulen', 'stroke'],
  beschreibung: 'Streichelt/krault (Tier, Möbel-Haustier): beugt sich hin, die Hand streicht hin und her, schaut hin.',
  standard_dauer: 2.2, ausdruck: 'freude', blick: true,
  parameter: { ziel: ZIEL('wen/was (schaut hin)'), hoehe: { typ: 'wahl', werte: ['tief', 'mittel', 'hoch'], standard: 'tief', beschreibung: 'tief = Hund/Katze am Boden, mittel = Tischhöhe/Kühlschranktür, hoch = Kopfhöhe' }, hand: HAND, tempo: TEMPO },
  maske: ['arm_r', 'arm_l', 'koerper', 'kopf', 'wurzel'],
  pose(l, d, p) {
    const s = Math.sin(2 * PI * 1.4 * p.tempo * l);
    const tief = p.hoehe === 'tief', hoch = p.hoehe === 'hoch';
    const arm = tief ? [-0.95 + 0.14 * s, 0.22, 0] : hoch ? [-2.0 + 0.14 * s, 0.25, 0] : [-1.35 + 0.14 * s, 0.22, 0];
    return seitig(p, { arm_r: arm, koerper: [tief ? 0.62 : hoch ? -0.05 : 0.18, 0, 0], kopf: [tief ? 0.2 : 0.05, 0, 0.06], wurzel: [0, tief ? -0.06 : 0, 0] });
  },
});

geste({
  name: 'knopf_druecken', aliase: ['push_button', 'druecken', 'klingeln'],
  beschreibung: 'Drückt einen Knopf/eine Klingel: Arm nach vorn (zum Ziel), kurzer Stoß.',
  standard_dauer: 1.1, ein: 0.18, blick: true,
  parameter: { ziel: ZIEL('wo der Knopf ist (sonst nach vorn)'), hand: HAND1, anzahl: { typ: 'ganzzahl', min: 1, max: 6, standard: 1, beschreibung: 'wie oft gedrückt wird' } },
  maske: ['arm_r', 'arm_l', 'koerper'],
  pose(l, d, p, info) {
    const r = p.ziel != null && info.zielRichtung ? info.zielRichtung(p.ziel) : null;
    const gier = r ? clamp(r.gier, -1.2, 1.2) : 0, nick = r ? clamp(r.nick, -0.9, 0.9) : 0;
    const u = clamp((l - 0.25) / Math.max(d - 0.4, 0.2));
    const stoss = u > 0 && u < 1 ? Math.max(0, Math.sin(PI * u * p.anzahl)) : 0;
    const arm = [-PI / 2 + nick - 0.12 * stoss, gier + 0.12, 0];
    return p.hand === 'links' ? { arm_l: [arm[0], gier - 0.12, 0], koerper: [0.08 * stoss, 0, 0] } : { arm_r: arm, koerper: [0.08 * stoss, 0, 0] };
  },
});

geste({
  name: 'tuer_oeffnen', aliase: ['open_door', 'oeffnen_geste'],
  beschreibung: 'Öffnet eine Tür (pantomimisch): greift nach vorn zur Klinke und zieht die Tür zur Seite auf.',
  standard_dauer: 1.4, ein: 0.18, blick: true,
  parameter: { ziel: ZIEL('die Tür (schaut hin)'), hand: HAND1 },
  maske: ['arm_r', 'arm_l', 'koerper'],
  pose(l, d, p) {
    const u = clamp(l / Math.max(d, 0.5));
    const zieh = rampe(u, 0.3, 0.75);
    return seitig(p, { arm_r: [-1.35 + 0.25 * zieh, 0.18 - 0.85 * zieh, -0.1 * zieh], koerper: [0.1 - 0.16 * zieh, -0.25 * zieh, 0] });
  },
});

geste({
  name: 'leine_fuehren', aliase: ['walk_dog', 'gassi'],
  beschreibung: 'Hält eine Leine (Gassi gehen): Arm leicht nach vorn unten, ab und zu ein Ruck. Zum Laufen mit gehen_zu kombinieren, die Leine selbst ist der Effekt „leine“.',
  standard_dauer: 4, ein: 0.25, aus: 0.3,
  parameter: { hand: HAND1 },
  maske: ['arm_r', 'arm_l'],
  pose(l, d, p) {
    const ruck = buckel((l % 2.3) / 2.3, 0.6, 0.75);
    return seitig(p, { arm_r: [-0.5 - 0.25 * ruck, 0.12, -0.14] });
  },
});

geste({
  name: 'netz_schwingen', aliase: ['swing_net', 'keschern', 'schwingen'],
  beschreibung: 'Schwingt etwas Gehaltenes in großen Bögen (Schmetterlingsnetz, Schläger, Fahne) und dreht sich dabei mit.',
  standard_dauer: 2, ausdruck: 'entschlossen',
  parameter: { hand: HAND1, tempo: TEMPO },
  maske: ['arm_r', 'arm_l', 'koerper', 'kopf', 'wurzel'],
  pose(l, d, p) {
    const w = 2 * PI * 0.9 * p.tempo * l;
    const s = Math.sin(w), c = Math.cos(w);
    return seitig(p, { arm_r: [-1.9 + 0.75 * s, 0.75 * c, -0.35], arm_l: [-0.6, -0.2, 0.3], koerper: [0.1, 0.42 * c, 0.05 * s], kopf: [-0.05, -0.2 * c, 0], wurzel: [0, 0.05 * Math.abs(s), 0] });
  },
});

geste({
  name: 'schieben', aliase: ['push', 'druecken_gegen'],
  beschreibung: 'Schiebt etwas Schweres: beide Arme nach vorn, weit vorgebeugt, Beine gestemmt, zittert vor Anstrengung.',
  standard_dauer: 2, ausdruck: 'entschlossen',
  maske: ['arm_r', 'arm_l', 'koerper', 'bein_r', 'bein_l', 'wurzel'],
  pose(l) {
    const z = 0.012 * Math.sin(2 * PI * 13 * l);
    return { arm_r: [-1.5, 0.22, 0], arm_l: [-1.5, -0.22, 0], koerper: [0.38 + z, 0, 0], bein_r: [0.4, 0, -0.05], bein_l: [-0.25, 0, 0.05], wurzel: [0, -0.05, -0.06] };
  },
});

geste({
  name: 'ziehen', aliase: ['pull', 'zerren'],
  beschreibung: 'Zieht mit aller Kraft (an Seil, Leine, Tür): Arme nach vorn, weit zurückgelehnt.',
  standard_dauer: 2, ausdruck: 'entschlossen',
  maske: ['arm_r', 'arm_l', 'koerper', 'bein_r', 'bein_l', 'wurzel'],
  pose(l) {
    const z = 0.02 * Math.sin(2 * PI * 2.2 * l);
    return { arm_r: [-1.3, 0.2, 0], arm_l: [-1.3, -0.2, 0], koerper: [-0.32 + z, 0, 0], bein_r: [-0.45, 0, -0.05], bein_l: [0.15, 0, 0.05], wurzel: [0, -0.07, 0.04] };
  },
});

// ---------------------------------------------------------------- Bewegung auf der Stelle
geste({
  name: 'hopsen', aliase: ['hop', 'hops', 'huepfer'],
  beschreibung: 'Hüpft ein paar Mal auf der Stelle (fröhlich, ungeduldig oder wie ein Hund).',
  standard_dauer: 1.6, ausdruck: 'freude', ein: 0.08, aus: 0.15,
  parameter: { hoehe: { typ: 'zahl', min: 0.03, max: 1.5, standard: 0.22, beschreibung: 'Sprunghöhe in Metern' }, tempo: { typ: 'zahl', min: 0.5, max: 5, standard: 2.2, beschreibung: 'Hüpfer pro Sekunde' } },
  maske: ['wurzel', 'bein_r', 'bein_l', 'arm_r', 'arm_l', 'skala'],
  pose(l, d, p) {
    const ph = (l * p.tempo) % 1;
    const luft = Math.sin(PI * ph);
    const land = Math.max(0, 1 - ph * 6) + Math.max(0, (ph - 0.85) * 6.6);
    return { wurzel: [0, p.hoehe * luft, 0], bein_r: [-0.3 * luft, 0, -0.05], bein_l: [-0.3 * luft, 0, 0.05], arm_r: [-0.35 * luft, 0, -0.35 - 0.4 * luft], arm_l: [-0.35 * luft, 0, 0.35 + 0.4 * luft], skala: [1 + 0.05 * land, 1 - 0.07 * land, 1 + 0.05 * land] };
  },
});

geste({
  name: 'angstsprung', aliase: ['scared_jump', 'schrecksprung'],
  beschreibung: 'Springt vor Schreck hoch in die Luft, strampelt dort wie im Comic und landet wieder.',
  standard_dauer: 1.3, ausdruck: 'schock', ein: 0.05, aus: 0.2,
  parameter: { hoehe: { typ: 'zahl', min: 0.1, max: 4, standard: 0.55, beschreibung: 'Sprunghöhe in Metern (bei einem Erwachsenen; Kinder springen anteilig niedriger)' } },
  maske: ['wurzel', 'bein_r', 'bein_l', 'arm_r', 'arm_l', 'koerper', 'kopf', 'skala'],
  pose(l, d, p, info) {
    const H = p.hoehe * Math.min(1.2, Math.max(0.3, info.masse.skala));
    const u = clamp(l / Math.max(d, 0.6));
    const hoch = u < 0.08 ? -0.06 * (u / 0.08) : u < 0.35 ? EASING.raus((u - 0.08) / 0.27) : u < 0.55 ? 1 : u < 0.85 ? 1 - EASING.rein((u - 0.55) / 0.3) : 0;
    const luft = u > 0.08 && u < 0.85 ? 1 : 0;
    const st = Math.sin(2 * PI * 7 * l) * luft;
    const land = u >= 0.85 ? Math.sin(PI * (u - 0.85) / 0.15) : u < 0.08 ? u / 0.08 : 0;
    return {
      wurzel: [0, hoch > 0 ? H * hoch : hoch, 0],
      bein_r: [-0.9 * st * luft - 0.1, 0, -0.08], bein_l: [0.9 * st * luft - 0.1, 0, 0.08],
      arm_r: [-0.3, 0, -2.3 - 0.35 * Math.sin(2 * PI * 5 * l) * luft], arm_l: [-0.3, 0, 2.3 + 0.35 * Math.sin(2 * PI * 5 * l + 1) * luft],
      koerper: [-0.1 * luft, 0, 0], kopf: [-0.18 * luft, 0, 0],
      skala: [1 + 0.07 * land, 1 - 0.1 * land, 1 + 0.07 * land],
    };
  },
});

geste({
  name: 'freudendrehung', aliase: ['celebrate_spin', 'drehung', 'spin'],
  beschreibung: 'Dreht sich vor Freude einmal (oder mehrmals) um sich selbst, Arme weit ausgebreitet, kleiner Hüpfer.',
  standard_dauer: 1.3, ausdruck: 'jubel', ein: 0.12, aus: 0.25,
  parameter: { umdrehungen: { typ: 'ganzzahl', min: 1, max: 6, standard: 1 }, richtung: { typ: 'wahl', werte: ['links', 'rechts'], standard: 'links' } },
  maske: ['kippen', 'arm_r', 'arm_l', 'wurzel', 'kopf'],
  pose(l, d, p) {
    const u = clamp(l / Math.max(d, 0.3));
    const w = l < d ? (p.richtung === 'rechts' ? -1 : 1) * 2 * PI * p.umdrehungen * EASING.reinraus(u) : 0;
    const auf = rampe(u, 0.75, 1);
    return { kippen: [0, w, 0], arm_r: [-0.2, 0, -1.45 - 1.15 * auf], arm_l: [-0.2, 0, 1.45 + 1.15 * auf], wurzel: [0, 0.12 * Math.sin(PI * u), 0], kopf: [-0.12, 0, 0] };
  },
});

geste({
  name: 'pirouette', aliase: ['eis_pirouette'],
  beschreibung: 'Eiskunstlauf-Pirouette: schnelle Drehungen auf einem Bein, Arme über dem Kopf.',
  standard_dauer: 1.6, ausdruck: 'stolz', ein: 0.15, aus: 0.25,
  parameter: { umdrehungen: { typ: 'ganzzahl', min: 1, max: 8, standard: 3 } },
  maske: ['kippen', 'arm_r', 'arm_l', 'bein_l', 'kopf'],
  pose(l, d, p) {
    const u = clamp(l / Math.max(d, 0.3));
    const w = l < d ? 2 * PI * p.umdrehungen * EASING.reinraus(u) : 0;
    return { kippen: [0, w, 0], arm_r: [-0.1, 0.35, -2.85], arm_l: [-0.1, -0.35, 2.85], bein_l: [-0.55, 0, 0.32], kopf: [-0.15, 0, 0] };
  },
});

geste({
  name: 'salto', aliase: ['somersault', 'flip', 'purzelbaum'],
  beschreibung: 'Schlägt einen Salto (vorwärts oder rückwärts) – mit Sprung, oder in der Schwerelosigkeit auf der Stelle (hoehe 0).',
  standard_dauer: 1.1, ausdruck: 'jubel', ein: 0.05, aus: 0.2,
  parameter: { richtung: { typ: 'wahl', werte: ['vorwaerts', 'rueckwaerts'], standard: 'rueckwaerts' }, hoehe: { typ: 'zahl', min: 0, max: 4, standard: 0.45, beschreibung: 'Sprunghöhe (0 = schwebend, z. B. in der Schwerelosigkeit)' } },
  maske: ['kippen', 'wurzel', 'bein_r', 'bein_l', 'arm_r', 'arm_l'],
  pose(l, d, p, info) {
    const H = p.hoehe * Math.min(1.2, Math.max(0.3, info.masse.skala));
    const u = clamp(l / Math.max(d, 0.3));
    const dreh = l < d ? (p.richtung === 'vorwaerts' ? 1 : -1) * 2 * PI * EASING.reinraus(clamp((u - 0.1) / 0.8)) : 0;
    const tuck = buckel(u, 0.08, 0.92);
    return { kippen: [dreh, 0, 0], wurzel: [0, H * 4 * u * (1 - u) + 0.22 * tuck * (p.hoehe > 0 ? 1 : 0.3) * info.masse.skala, 0], bein_r: [-1.3 * tuck, 0, -0.05], bein_l: [-1.3 * tuck, 0, 0.05], arm_r: [-1.2 * tuck, 0.3 * tuck, -0.2], arm_l: [-1.2 * tuck, -0.3 * tuck, 0.2] };
  },
});

geste({
  name: 'treten', aliase: ['kick', 'kicken'],
  beschreibung: 'Tritt mit einem Bein kräftig nach vorn (Ball, Dose, Luft) – Arme zum Ausbalancieren.',
  standard_dauer: 0.9, ausdruck: 'entschlossen', ein: 0.1, aus: 0.25,
  parameter: { bein: { typ: 'wahl', werte: ['rechts', 'links'], standard: 'rechts' }, staerke: { typ: 'zahl', min: 0.3, max: 1.5, standard: 1 } },
  maske: ['bein_r', 'bein_l', 'arm_r', 'arm_l', 'koerper'],
  pose(l, d, p) {
    const k = keyframes([
      [0, { bein_r: [0, 0, 0], koerper: [0, 0, 0] }],
      [d * 0.32, { bein_r: [0.55, 0, 0], koerper: [0.08, 0, 0] }],
      [d * 0.48, { bein_r: [-1.45, 0, 0], koerper: [-0.2, 0, 0] }],
      [d * 0.7, { bein_r: [-1.2, 0, 0], koerper: [-0.15, 0, 0] }],
      [d, { bein_r: [-0.2, 0, 0], koerper: [-0.02, 0, 0] }],
    ], l);
    k.bein_r = k.bein_r.map((v) => v * p.staerke);
    k.arm_r = [0.45, 0, -0.35]; k.arm_l = [-0.8, 0, 0.55]; k.bein_l = [0.05, 0, 0.05];
    return p.bein === 'links' ? spiegel(k) : k;
  },
});

geste({
  name: 'verbeugen', aliase: ['bow', 'verneigen', 'diener'],
  beschreibung: 'Verbeugt sich tief (Danke, Applaus, Begrüßung).',
  standard_dauer: 1.6, ausdruck: 'stolz', ein: 0.35, aus: 0.4,
  maske: ['koerper', 'arm_r', 'arm_l', 'kopf'],
  pose() { return { koerper: [0.95, 0, 0], arm_r: [-0.85, 0.95, 0], arm_l: [0.45, -0.2, 0.1], kopf: [0.15, 0, 0] }; },
});

geste({
  name: 'luftkuss', aliase: ['blow_kiss', 'kusshand'],
  beschreibung: 'Wirft eine Kusshand: Hand zum Mund, dann schwungvoll nach vorn (Herzchen).',
  standard_dauer: 1.3, ausdruck: 'kuss', ein: 0.15,
  parameter: { hand: HAND1 },
  maske: ['arm_r', 'arm_l', 'kopf'],
  pose(l, d, p) {
    const u = rampe(clamp(l / Math.max(d, 0.4)), 0.35, 0.65);
    return seitig(p, { arm_r: [-2.3 + 0.6 * u, 0.62 - 0.75 * u, 0.1 - 0.5 * u], kopf: [0.05 - 0.15 * u, 0, 0.1] });
  },
});

geste({
  name: 'pusten', aliase: ['blow', 'auspusten'],
  beschreibung: 'Pustet kräftig (Kerzen, Pusteblume, Wind machen): dicke Backen, beugt sich nach vorn.',
  standard_dauer: 1.5, ausdruck: 'pusten',
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l'],
  pose(l) {
    const s = 0.04 * Math.sin(2 * PI * 3 * l);
    return { koerper: [0.18 + s, 0, 0], kopf: [-0.08, 0, 0], arm_r: [0.25, 0, -0.15], arm_l: [0.25, 0, 0.15] };
  },
});

// ---------------------------------------------------------------- Tänze
geste({
  name: 'roboter_tanz', aliase: ['robot_dance', 'roboter'],
  beschreibung: 'Roboter-Tanz: ruckartige, eckige Posen im Takt.',
  standard_dauer: 3, ausdruck: 'grinsen', ein: 0.1, aus: 0.2,
  parameter: { tempo: TEMPO },
  maske: ['arm_r', 'arm_l', 'kopf', 'koerper', 'wurzel', 'bein_r', 'bein_l'],
  pose(l, d, p) {
    const POSEN = [
      { arm_r: [-PI / 2, 0, 0], arm_l: [0, 0, 1.57], kopf: [0, 0.6, 0], koerper: [0, 0.25, 0] },
      { arm_r: [0, 0, -1.57], arm_l: [-PI / 2, 0, 0], kopf: [0, -0.6, 0], koerper: [0, -0.25, 0] },
      { arm_r: [-PI, 0, 0], arm_l: [0, 0, 0.2], kopf: [0.25, 0, 0], koerper: [0, 0, 0.1] },
      { arm_r: [-PI / 2, 0.8, 0], arm_l: [-PI / 2, -0.8, 0], kopf: [-0.2, 0, 0], koerper: [0, 0, -0.1] },
    ];
    const t = l * 2.2 * p.tempo;
    const i = Math.floor(t) % 4, j = (i + 1) % 4;
    const f = t % 1;
    const k = f > 0.8 ? sanft((f - 0.8) / 0.2) : 0;   // am Ende jedes Takts ruckartig in die nächste Pose
    const a = POSEN[i], b = POSEN[j];
    const out = {};
    for (const key of Object.keys(a)) out[key] = a[key].map((v, n) => v + (b[key][n] - v) * k);
    out.wurzel = [0, -0.04 * (i % 2), 0];
    out.bein_r = [0, 0, -0.12]; out.bein_l = [0, 0, 0.12];
    return out;
  },
});

geste({
  name: 'ententanz', aliase: ['chicken_dance', 'vogeltanz'],
  beschreibung: 'Ententanz: Schnabel mit den Händen, Flügel schlagen, wackelnd in die Knie, klatschen.',
  standard_dauer: 4, ausdruck: 'lachen', ein: 0.15, aus: 0.25,
  parameter: { tempo: TEMPO },
  maske: ['arm_r', 'arm_l', 'kopf', 'koerper', 'wurzel', 'bein_r', 'bein_l'],
  pose(l, d, p) {
    const t = (l * 0.5 * p.tempo) % 1;
    const s = Math.sin(2 * PI * 4 * l * p.tempo);
    if (t < 0.25) return { arm_r: [-1.45, 0.3, 0.05 * s], arm_l: [-1.45, -0.3, -0.05 * s], kopf: [0.05, 0, 0.05 * s] };
    if (t < 0.5) { const f = 0.5 + 0.5 * s; return { arm_r: [-0.1, 0.4, -0.35 - 0.55 * f], arm_l: [-0.1, -0.4, 0.35 + 0.55 * f], kopf: [0, 0, 0.08 * s] }; }
    if (t < 0.75) return { wurzel: [0.05 * s, -0.12, 0], koerper: [0.1, 0.15 * s, 0.08 * s], arm_r: [-0.2, 0, -0.6], arm_l: [-0.2, 0, 0.6], bein_r: [-0.25, 0, -0.15], bein_l: [-0.25, 0, 0.15] };
    const k = 0.5 + 0.5 * Math.cos(2 * PI * 4 * l * p.tempo);
    return { arm_r: [-1.25, 0.32 + 0.33 * (1 - k), 0], arm_l: [-1.25, -0.32 - 0.33 * (1 - k), 0], kopf: [-0.1, 0, 0] };
  },
});

// ---------------------------------------------------------------- Leerlauf-Varianten
geste({
  name: 'gaehnen', aliase: ['yawn'],
  beschreibung: 'Gähnt herzhaft und reckt die Arme.',
  standard_dauer: 2.2, ausdruck: 'gaehnen', ein: 0.4, aus: 0.4,
  maske: ['arm_r', 'arm_l', 'koerper', 'kopf'],
  pose(l, d) {
    const u = clamp(l / Math.max(d, 0.5));
    const hoch = rampe(u, 0, 0.4);
    return { arm_r: [-0.4 * hoch, 0, -0.2 - 2.0 * hoch], arm_l: [-0.4 * hoch, 0, 0.2 + 2.0 * hoch], koerper: [-0.12 * hoch, 0, 0], kopf: [-0.25 * hoch, 0, 0] };
  },
});

geste({
  name: 'strecken', aliase: ['stretch', 'recken'],
  beschreibung: 'Streckt sich: Arme gerade hoch, auf Zehenspitzen, ein bisschen nach links und rechts.',
  standard_dauer: 2, ausdruck: 'erleichtert', ein: 0.35, aus: 0.35,
  maske: ['arm_r', 'arm_l', 'koerper', 'wurzel', 'kopf'],
  pose(l) {
    const s = Math.sin(l * 2.2);
    return { arm_r: [-0.1, 0, -2.95], arm_l: [-0.1, 0, 2.95], koerper: [-0.06, 0, 0.12 * s], wurzel: [0, 0.035, 0], kopf: [-0.15, 0, -0.06 * s] };
  },
});

geste({
  name: 'kopf_kratzen', aliase: ['scratch_head', 'kratzen'],
  beschreibung: 'Kratzt sich ratlos am Kopf.',
  standard_dauer: 1.8, ausdruck: 'verwirrt',
  parameter: { hand: HAND1 },
  maske: ['arm_r', 'arm_l', 'kopf'],
  pose(l, d, p) {
    const s = Math.sin(2 * PI * 4.5 * l);
    return seitig(p, { arm_r: [-2.8 + 0.06 * s, 0.4 + 0.08 * s, -0.55], kopf: [0.05, -0.1, 0.16] });
  },
});

geste({
  name: 'fuss_tippen', aliase: ['tap_foot', 'ungeduldig'],
  beschreibung: 'Wartet ungeduldig: Arme verschränkt, ein Fuß tippt auf den Boden.',
  standard_dauer: 2.5, ausdruck: 'genervt',
  maske: ['arm_r', 'arm_l', 'bein_r', 'kopf'],
  pose(l) {
    const tipp = Math.abs(Math.sin(2 * PI * 1.6 * l));
    return { arm_r: [-1.32, 0.78, 0.05], arm_l: [-1.22, -0.78, -0.05], bein_r: [-0.18 * tipp, 0, -0.06], kopf: [0, 0, 0.1] };
  },
});

geste({
  name: 'umschauen', aliase: ['look_around', 'suchen'],
  beschreibung: 'Schaut sich suchend nach links und rechts um (Kopf und Oberkörper).',
  standard_dauer: 2.4, modus: 'addieren', ein: 0.2, aus: 0.3,
  maske: ['kopf', 'koerper'],
  pose(l, d) {
    const u = clamp(l / Math.max(d, 0.6));
    const w = Math.sin(2 * PI * u * 1.0) * (1 - 0.3 * Math.abs(Math.sin(2 * PI * u * 2)));
    return { kopf: [0, 0.85 * w, 0], koerper: [0, 0.22 * w, 0] };
  },
});

geste({
  name: 'spaehen', aliase: ['look_out', 'ausschau'],
  beschreibung: 'Hält die Hand über die Augen und späht in die Ferne.',
  standard_dauer: 2.2, ausdruck: 'nachdenklich',
  parameter: { hand: HAND1 },
  maske: ['arm_r', 'arm_l', 'kopf', 'koerper'],
  pose(l, d, p) {
    return seitig(p, { arm_r: [-2.82, 0.6, 0.12], kopf: [-0.1, 0.4 * Math.sin(l * 1.1), 0], koerper: [0.08, 0, 0] });
  },
});

geste({
  name: 'zappeln', aliase: ['fidget', 'gewicht_verlagern'],
  beschreibung: 'Zappelt/verlagert das Gewicht hin und her (Leerlauf, nervös, aufgeregt).',
  standard_dauer: 2.5, modus: 'addieren', ein: 0.25, aus: 0.3,
  maske: ['wurzel', 'koerper', 'arm_r', 'arm_l', 'kopf'],
  pose(l, d, p, info) {
    const s = Math.sin(2 * PI * 1.3 * l), r = info.rauschen;
    return { wurzel: [0.04 * s, 0.01 * Math.abs(s), 0], koerper: [0, 0.08 * r[2](l * 1.7), -0.05 * s], arm_r: [0.1 * r[6](l * 2.3), 0, -0.05], arm_l: [0.1 * r[7](l * 2.1), 0, 0.05], kopf: [0, 0.12 * r[4](l * 1.4), 0.05 * s] };
  },
});

geste({
  name: 'zittern', aliase: ['shiver', 'bibbern', 'tremble'],
  beschreibung: 'Zittert (vor Kälte oder Angst): schnelles Beben, Arme um den Körper geschlungen.',
  standard_dauer: 2, ausdruck: 'frieren', ein: 0.15, aus: 0.25,
  parameter: { staerke: { typ: 'zahl', min: 0.2, max: 3, standard: 1 }, arme: { typ: 'bool', standard: true, beschreibung: 'Arme um den Körper' } },
  maske: ['wurzel', 'koerper', 'arm_r', 'arm_l', 'kopf'],
  pose(l, d, p) {
    const a = p.staerke;
    const z = Math.sin(2 * PI * 14 * l), z2 = Math.sin(2 * PI * 11 * l + 1);
    const o = { wurzel: [0.012 * a * z, 0, 0], koerper: [0.06, 0, 0.03 * a * z2], kopf: [0.05, 0.03 * a * z, 0] };
    if (p.arme) { o.arm_r = [-1.15, 0.85, 0.05]; o.arm_l = [-1.05, -0.85, -0.05]; }
    return o;
  },
});

geste({
  name: 'brummen', aliase: ['purr', 'schnurren', 'vibrieren'],
  beschreibung: 'Brummt/schnurrt zufrieden: feines, schnelles Vibrieren (Kühlschrank, Sofa, Katze), Augen glücklich zu.',
  standard_dauer: 2, ausdruck: 'kichern', modus: 'addieren', ein: 0.2, aus: 0.3,
  parameter: { staerke: { typ: 'zahl', min: 0.2, max: 3, standard: 1 } },
  maske: ['wurzel', 'koerper'],
  pose(l, d, p) {
    const z = Math.sin(2 * PI * 19 * l), z2 = Math.sin(2 * PI * 23 * l + 2);
    return { wurzel: [0.004 * p.staerke * z2, 0.006 * p.staerke * Math.abs(z), 0], koerper: [0, 0, 0.012 * p.staerke * z] };
  },
});

// ---------------------------------------------------------------- Tier-Gesten (gehen auch bei Menschen)
geste({
  name: 'wedeln', aliase: ['wag', 'schwanzwedeln'],
  beschreibung: 'Wedelt (Hund/Katze: Schwanz, Kühlschrank: Tür, Lampe/Toaster: Kabel; Menschen wackeln mit dem Po).',
  standard_dauer: 2, ausdruck: 'freude', ein: 0.15, aus: 0.25,
  parameter: { tempo: TEMPO },
  maske: ['schwanz', 'wurzel', 'koerper'],
  pose(l, d, p) {
    const s = Math.sin(2 * PI * 3.2 * p.tempo * l);
    return { schwanz: [-0.25, 0.75 * s, 0], wurzel: [0.025 * s, 0, 0], koerper: [0, 0, -0.05 * s] };
  },
});

geste({
  name: 'flattern', aliase: ['flap', 'fluegelschlagen'],
  beschreibung: 'Schlägt mit den Flügeln bzw. Armen (Vogel, Ente – oder ein Kind, das fliegen will), hebt dabei leicht ab.',
  standard_dauer: 1.6, ein: 0.1, aus: 0.2,
  parameter: { tempo: { typ: 'zahl', min: 0.5, max: 4, standard: 1, beschreibung: '1 = 4 Schläge pro Sekunde' }, abheben: { typ: 'zahl', min: 0, max: 2, standard: 0.06, beschreibung: 'so hoch hebt es dabei ab (m)' } },
  maske: ['arm_r', 'arm_l', 'wurzel', 'koerper'],
  pose(l, d, p) {
    const w = 0.5 + 0.5 * Math.sin(2 * PI * 4 * p.tempo * l);
    const h = p.abheben * Math.min(1, l / 0.4) * (0.75 + 0.25 * w);
    return { arm_r: [-0.15, 0, -0.35 - 1.35 * w], arm_l: [-0.15, 0, 0.35 + 1.35 * w], wurzel: [0, h, 0], koerper: [0.08, 0, 0] };
  },
});

geste({
  name: 'schnappen', aliase: ['snap', 'zuschnappen', 'beissen'],
  beschreibung: 'Schnappt blitzschnell nach etwas (Kopf/Körper ruckt nach vorn, Maul auf).',
  standard_dauer: 0.7, ausdruck: 'entschlossen', mund: true, ein: 0.06, aus: 0.2, blick: true,
  parameter: { ziel: ZIEL('wonach geschnappt wird') },
  maske: ['koerper', 'kopf', 'wurzel'],
  pose(l, d) {
    const u = clamp(l / Math.max(d, 0.3));
    const vor = u < 0.3 ? EASING.raus(u / 0.3) : 1 - rampe(u, 0.45, 1);
    return { koerper: [0.35 * vor, 0, 0], kopf: [-0.15 * vor, 0, 0], wurzel: [0, 0.04 * vor, 0.12 * vor] };
  },
});

geste({
  name: 'bellen', aliase: ['bark', 'miauen', 'meow', 'quaken', 'quack', 'rufen'],
  beschreibung: 'Bellt/miaut/quakt (Menschen: rufen): Kopf ruckt bei jedem Laut nach oben, Maul geht auf.',
  standard_dauer: 1.2, mund: true, ein: 0.08, aus: 0.2,
  parameter: { anzahl: { typ: 'ganzzahl', min: 1, max: 8, standard: 2, beschreibung: 'wie viele Laute' } },
  maske: ['kopf', 'koerper', 'wurzel'],
  pose(l, d, p) {
    const ph = clamp(l / Math.max(d, 0.3)) * p.anzahl;
    const puls = Math.pow(Math.max(0, Math.sin(PI * (ph % 1))), 2);
    return { kopf: [-0.22 * puls, 0, 0], koerper: [-0.05 * puls, 0, 0], wurzel: [0, 0.025 * puls, 0] };
  },
});

geste({
  name: 'schnueffeln', aliase: ['sniff', 'riechen', 'schnuppern'],
  beschreibung: 'Schnüffelt neugierig (Tiere mit der Nase am Boden, Menschen schnuppern in der Luft).',
  standard_dauer: 2, ausdruck: 'nachdenklich',
  maske: ['koerper', 'kopf'],
  pose(l, d, p, info) {
    const s = Math.sin(2 * PI * 0.8 * l);
    return { koerper: [0.38, 0.15 * s, 0], kopf: [0.15 + 0.06 * Math.sin(2 * PI * 5 * l), 0.25 * s, 0] };
  },
});

geste({
  name: 'treiben', aliase: ['drift', 'schwerelos'],
  beschreibung: 'Schwerelos treiben (nur die Haltung): Arme und Beine schweben locker, der Körper taumelt sanft – für Figuren, die schon in der Luft sind.',
  standard_dauer: 4, ein: 0.5, aus: 0.5,
  parameter: { taumeln: { typ: 'zahl', min: 0, max: 1, standard: 0.5 } },
  maske: ['arm_r', 'arm_l', 'bein_r', 'bein_l', 'kippen', 'koerper', 'kopf'],
  pose(l, d, p, info) { return schwebePose(l, info, p.taumeln, info.haltung); },
});

/** Schwerelos-Haltung (auch von den Zustands-Aktionen „schweben“ benutzt): Funktion der Zeit t. */
export function schwebePose(t, info, taumeln = 0.5, haltung = 'stehen') {
  const r = info.rauschen;
  const n = (i, f) => r[i](t * f);
  const o = {
    arm_r: [-0.55 + 0.3 * n(6, 0.35), 0.15 + 0.15 * n(9, 0.3), -0.95 - 0.3 * n(7, 0.27)],
    arm_l: [-0.5 + 0.3 * n(8, 0.33), -0.15 + 0.15 * n(10, 0.29), 0.95 + 0.3 * n(11, 0.25)],
    kopf: [-0.08 + 0.08 * n(3, 0.3), 0.15 * n(4, 0.2), 0.06 * n(5, 0.25)],
  };
  if (haltung === 'liegen') return o;   // liegend: nur Arme und Kopf (die Lage selbst bleibt)
  o.koerper = [0.05 * n(0, 0.3), 0.08 * n(1, 0.25), 0.05 * n(2, 0.22)];
  o.kippen = [0.16 * taumeln * Math.sin(t * 0.55 + info.phase), 0, 0.13 * taumeln * Math.sin(t * 0.41 + 1.3 + info.phase)];
  if (haltung === 'stehen') {
    o.bein_r = [-0.28 + 0.22 * n(0, 0.31), 0, -0.2 - 0.08 * n(1, 0.37)];
    o.bein_l = [0.12 + 0.22 * n(2, 0.29), 0, 0.2 + 0.08 * n(3, 0.33)];
  }
  return o;
}
