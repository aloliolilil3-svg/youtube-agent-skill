// Aktionen für Film 012 „Jack hält die Zeit an“ (auch sonst nutzbar):
//   altern       – altert mit goldenem Glitzer von „ab“ bis „stufe“ (0 jung … 1 uralter Opa mit Stock);
//                  dauer/bis = Dauer der Verwandlung, danach bleibt die Stufe bis zum Szenenende
//   verjuengen   – dasselbe rückwärts (Standard 1 → 0) mit stärkerem Goldwirbel
//   altersstufe  – hat ab „von“ sofort diese Stufe (ohne Verwandlung) – z. B. am Szenenanfang
//   erstarren    – Zeit steht still: Figur hält eine Pose ganz still (kein Atmen/Blinzeln, keine laufende Geste)
//   rutschen_zu  – rutscht steif wie eine Statue zu einem Ziel (ohne Schritte, ohne sich zu drehen)
//   uhr_druecken – hält die Taschenuhr vor die Brust und drückt mit dem Daumen auf die Krone („Klick!“)
//   fluestern    – beugt sich vor, hebt mahnend die Hand, flüstert („Nur im Notfall!“)
//
// Alterung und Erstarren wirken über zusätzliche Posen-Schlüssel („alterung“, „alterung2“, „erstarrt“), die der
// Körper „mensch“ liest (figuren-extra/012_alterung.js). Die Alterungs-Gesten bleiben nach ihrem Ende wirksam
// („aus“ ≈ unendlich) und ersetzen sich gegenseitig: die zuletzt begonnene gilt. Alles reine Funktionen der Zeit.

import { registriereAktion, hole } from '../registry.js';
import { clamp, EASING, huelle } from '../zeit.js';
import { gangPose } from '../animationen.js';
import { kopiere, mische, addiere, spiegel, winkelLerp, GRAD } from '../pose.js';
import { pfad, profil, richtungZu } from '../zustaende.js';
import { mitStandards } from '../schema.js';
import { IMMER, STARR, HALTUNG_CODE } from '../figuren-extra/012_alterung.js';

const PI = Math.PI;
const sanft = EASING.sanft;
const HAND1 = { typ: 'wahl', werte: ['rechts', 'links'], standard: 'rechts', beschreibung: 'welche Hand' };
const STUFEN_TEXT = '0 = jung · 0.25 graue Strähne · 0.5 grauer Bart · 0.75 alter Mann · 1 uralter Opa mit Stock';

// ---------------------------------------------------------------- Altern / Verjüngen / Altersstufe
function alternParameter(std) {
  return {
    stufe: { typ: 'zahl', min: 0, max: 1, standard: std.stufe, beschreibung: `Zielstufe (${STUFEN_TEXT})` },
    ab: std.ab != null
      ? { typ: 'zahl', min: 0, max: 1, standard: std.ab, beschreibung: 'Startstufe' }
      : { typ: 'zahl', min: 0, max: 1, beschreibung: 'Startstufe (Standard: „alterung“ der Besetzung, sonst 0) – angeben, wenn die Figur in der Szene schon gealtert ist' },
    schimmer: { typ: 'bool', standard: true, beschreibung: 'goldener Glitzer und Schein während der Verwandlung' },
    schritte: { typ: 'ganzzahl', min: 0, max: 12, standard: 0, beschreibung: '0 = fließend; n = in n Rucken („mit jedem Schritt älter“)' },
    stock: { typ: 'bool', standard: true, beschreibung: 'Gehstock in der rechten Hand ab Stufe ≈ 0.85' },
  };
}

/** Teilpose einer Verwandlung: alterung = [ab (−1 = Besetzung), ziel, Fortschritt], alterung2 = [Glanz, Art, Stock]. */
function alternPose(l, d, p, art) {
  const u0 = clamp(l / Math.max(d, 1e-3));
  const n = p.schritte | 0;
  let u, glanz;
  if (n > 0) {
    const x = u0 * n, i = Math.min(Math.floor(x), n), r = clamp((x - i) / 0.35);
    u = Math.min(1, (i + sanft(r)) / n);
    glanz = u0 < 1 ? 0.45 + 0.55 * Math.sin(PI * r) : 0;
  } else {
    u = sanft(u0);
    glanz = Math.pow(Math.sin(PI * u0), 0.6);
  }
  if (p.schimmer === false) glanz = 0;
  const ab = typeof p.ab === 'number' ? p.ab : -1;
  const ziel = typeof p.stufe === 'number' ? p.stufe : 1;
  return { alterung: [ab, ziel, u], alterung2: [glanz, art, p.stock === false ? 0 : 1] };
}

registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0, aus: IMMER,
  name: 'altern', aliase: ['aelter_werden', 'age'],
  beschreibung: 'Figur altert mit goldenem Glitzer von „ab“ bis „stufe“ (0 = jung … 1 = uralter Opa mit weißem Rauschebart, Falten, krummem Rücken und Stock); „dauer“/„bis“ = Dauer der Verwandlung, danach bleibt die Stufe bis zum Szenenende.',
  standard_dauer: 1.2,
  parameter: alternParameter({ stufe: 1 }),
  maske: ['alterung'],
  pose: (l, d, p) => alternPose(l, d, p, 0),
});

registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0, aus: IMMER,
  name: 'verjuengen', aliase: ['juenger_werden', 'rejuvenate'],
  beschreibung: 'Figur wird mit einem goldenen Wirbel wieder jung: von „ab“ (Standard 1) bis „stufe“ (Standard 0); „dauer“/„bis“ = Dauer der Verwandlung, danach bleibt die Stufe bis zum Szenenende.',
  standard_dauer: 1.6,
  parameter: alternParameter({ stufe: 0, ab: 1 }),
  maske: ['alterung'],
  pose: (l, d, p) => alternPose(l, d, p, 1),
});

registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0, aus: IMMER,
  name: 'altersstufe', aliase: ['alter_setzen'],
  beschreibung: 'Figur hat ab „von“ sofort diese Alterungsstufe (ohne Verwandlung, ohne Glitzer) – z. B. ohne „von“ am Szenenanfang: „Jack ist schon alt“; gilt bis zum Szenenende.',
  standard_dauer: 0.05,
  parameter: {
    stufe: { typ: 'zahl', min: 0, max: 1, pflicht: true, beschreibung: STUFEN_TEXT },
    stock: { typ: 'bool', standard: true, beschreibung: 'Gehstock in der rechten Hand ab Stufe ≈ 0.85' },
  },
  maske: ['alterung'],
  pose: (l, d, p) => { const s = typeof p.stufe === 'number' ? p.stufe : 0; return { alterung: [s, s, 1], alterung2: [0, 0, p.stock === false ? 0 : 1] }; },
});

// ---------------------------------------------------------------- Erstarren
const HALTUNGEN = {
  gehen: () => gangPose(PI / 2, 1, 'gehen'),
  rennen: () => gangPose(PI / 2, 1, 'rennen'),
  springen: () => ({ bein_r: [-0.8, 0, -0.06], bein_l: [0.6, 0, 0.06], arm_r: [-1.6, 0, -0.35], arm_l: [0.55, 0, 0.5], koerper: [0.18, 0, 0], kopf: [-0.16, 0, 0] }),
};

function teilAnwenden(pose, teil, modus, w) {
  if (!teil || w <= 0) return;
  if (modus === 'addieren') { addiere(pose, teil, w); return; }
  const { wurzel, skala, ...rest } = teil;
  mische(pose, rest, w);
  if (wurzel) addiere(pose, { wurzel }, w);
  if (skala) addiere(pose, { skala }, w);
}

registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0, aus: 0.15,
  name: 'erstarren', aliase: ['einfrieren', 'freeze', 'versteinern'],
  beschreibung: 'Figur erstarrt, weil die Zeit stillsteht: hält eine Pose ganz still – kein Atmen, kein Blinzeln, keine laufende Geste, Symbole über dem Kopf stehen; ohne „bis“/„dauer“ bis zum Szenenende. Bewegungen (gehen_zu …) vorher am Erstarr-Zeitpunkt enden lassen; erstarrte Figuren wegziehen mit „rutschen_zu“.',
  standard_dauer: 120,
  parameter: {
    haltung: { typ: 'wahl', werte: ['stehen', 'gehen', 'rennen', 'springen'], standard: 'stehen', beschreibung: 'eingefrorene Haltung im Stehen: still stehen, mitten im Schritt, im Rennen oder im Sprung (mit „hoehe“)' },
    geste: { typ: 'name', art: 'aktionen', beschreibung: 'diese Geste mitten in der Bewegung einfrieren, z. B. "winken", "jubeln", "erschrecken", "zeigen", "haende_hoch"' },
    moment: { typ: 'zahl', min: 0, max: 10, standard: 0.5, beschreibung: 'welcher Augenblick der Geste eingefroren wird (Sekunden ab ihrem Beginn)' },
    hand: { typ: 'wahl', werte: ['rechts', 'links', 'beide'], standard: 'rechts', beschreibung: 'Hand für die eingefrorene Geste' },
    hoehe: { typ: 'zahl', min: -1, max: 3, standard: (w) => (w && w.haltung === 'springen' ? 0.45 : 0), beschreibung: 'schwebt so hoch über dem Boden (m) – bei „springen“ Standard 0.45' },
    kippen: { typ: 'winkel', min: -60, max: 60, standard: 0, beschreibung: 'ganze Figur um die Füße kippen (Grad; − = nach hinten, wie eine weggezogene Statue)' },
  },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l', 'bein_r', 'bein_l', 'kippen', 'wurzel', 'erstarrt'],
  pose(l, d, p, info) {
    const h = info && info.haltung === 'sitzen' ? 'sitzen' : info && info.haltung === 'liegen' ? 'liegen' : 'stehen';
    const out = kopiere(STARR[h]);
    out.wurzel = [0, 0, 0];
    if (h === 'stehen' && HALTUNGEN[p.haltung]) teilAnwenden(out, HALTUNGEN[p.haltung](), 'ersetzen', 1);
    const g = p.geste ? hole('aktionen', p.geste) : null;
    if (g && g.art === 'geste' && typeof g.pose === 'function' && g.name !== 'erstarren' && !(g.maske || []).includes('alterung')) {
      const moment = typeof p.moment === 'number' ? p.moment : 0.5;
      const gd = Math.max(g.standard_dauer ?? 1.5, moment + 0.05);
      const teil = g.pose(moment, gd, mitStandards(g.parameter || {}, { hand: p.hand }), info || {});
      teilAnwenden(out, teil, g.modus || 'ersetzen', huelle(moment, gd, g.ein ?? 0.22, g.aus ?? 0.28));
    }
    const hoehe = typeof p.hoehe === 'number' ? p.hoehe : (p.haltung === 'springen' ? 0.45 : 0);
    out.wurzel[1] += hoehe;
    const kip = (typeof p.kippen === 'number' ? p.kippen : 0) * GRAD * sanft(clamp(l / 0.3));   // kippt in 0.3 s
    if (kip && h !== 'liegen') {
      const H = (info && info.masse && info.masse.huefte) || 0.74;
      const k0 = out.kippen || [0, 0, 0];
      out.kippen = [k0[0] + kip, k0[1], k0[2]];
      out.wurzel[1] -= H * (1 - Math.cos(kip));
      out.wurzel[2] += H * Math.sin(kip);
    }
    out.erstarrt = [1, l, HALTUNG_CODE[h]];
    return out;
  },
});

// ---------------------------------------------------------------- Steif rutschen (weggezogene Statue)
const fest = (z) => () => ({ x: z.x, y: z.y, z: z.z, richtung: z.richtung, haltung_von: z.haltung, haltung_zu: z.haltung, k: 0, sichtbar: z.sichtbar, skala: z.skala });

function endRichtung(wert, ctx, pos) {
  if (wert == null) return null;
  if (typeof wert === 'number') return wert * GRAD;
  if (wert === 'kamera') return 0;
  const q = ctx.punkt(wert);
  if (!q) return null;
  if (Math.hypot(q.x - pos.x, q.z - pos.z) < 0.05) return q.richtung ?? null;
  return richtungZu(pos, q);
}

registriereAktion({
  art: 'zustand',
  name: 'rutschen_zu', aliase: ['starr_rutschen_zu', 'weggezogen_werden'],
  beschreibung: 'Rutscht steif wie eine Statue zu einem Ziel – ohne Schritte und ohne sich zu drehen (z. B. eine erstarrte Figur wird weggezogen), auf Wunsch mit kleinen Holper-Hüpfern.',
  parameter: {
    ziel: { typ: 'ziel', pflicht: true, beschreibung: 'wohin: Spot, Figur, Requisit oder [x, y, z]' },
    tempo: { typ: 'zahl', min: 0.2, max: 8, standard: 1.5, beschreibung: 'Meter pro Sekunde (nur ohne dauer/bis)' },
    weg: { typ: 'liste', element: { typ: 'ziel' }, beschreibung: 'Zwischenpunkte (Spots/Punkte) auf dem Weg' },
    abstand: { typ: 'zahl', min: 0, max: 3, standard: 0, beschreibung: 'so viele Meter vor dem Ziel anhalten' },
    ende_richtung: { typ: 'richtung', beschreibung: 'Blickrichtung am Ende (Standard: bleibt wie am Anfang)' },
    huepfer: { typ: 'ganzzahl', min: 0, max: 30, standard: 0, beschreibung: 'kleine Holper-Hüpfer unterwegs' },
    huepfhoehe: { typ: 'zahl', min: 0, max: 0.5, standard: 0.05, beschreibung: 'Höhe der Holper-Hüpfer (m)' },
  },
  plane(start, p, ctx) {
    const punkte = [{ x: start.x, z: start.z }];
    for (const w of p.weg || []) { const q = ctx.punkt(w); if (q) punkte.push({ x: q.x, z: q.z }); }
    const zp = ctx.punkt(p.ziel);
    if (!zp) return { dauer: 0.1, ende: { ...start, haende: { ...start.haende } }, wurzel: fest(start) };
    let ende = { x: zp.x, z: zp.z };
    if (p.abstand > 0) {
      const vor = punkte[punkte.length - 1];
      const dx = ende.x - vor.x, dz = ende.z - vor.z, L0 = Math.hypot(dx, dz);
      ende = L0 > p.abstand ? { x: ende.x - (dx / L0) * p.abstand, z: ende.z - (dz / L0) * p.abstand } : { x: vor.x, z: vor.z };
    }
    punkte.push(ende);
    const weg = pfad(punkte);
    const L = weg.laenge;
    const dauer = ctx.dauer ?? Math.max(0.2, L / (p.tempo ?? 1.5) + 0.2);
    const pr = profil(L, Math.max(dauer, 1e-3), Math.min(0.25, dauer / 3));
    if (L / Math.max(dauer, 1e-3) > 8) ctx.warnung(`${ctx.figur} müsste mit ${(L / dauer).toFixed(1)} m/s rutschen – mehr Zeit geben.`);
    const r0 = start.richtung;
    let rE = endRichtung(p.ende_richtung, ctx, ende);
    if (rE == null) rE = r0;
    const n = p.huepfer | 0, hh = p.huepfhoehe ?? 0.05;
    const y0 = start.y || 0;
    return {
      dauer,
      ende: { ...start, haende: { ...start.haende }, x: ende.x, z: ende.z, y: y0, richtung: rE },
      wurzel(l) {
        const q = weg.bei(pr.s(l));
        const u = clamp(l / Math.max(dauer, 1e-3));
        return {
          x: q.x, y: y0 + (n > 0 ? hh * Math.abs(Math.sin(PI * n * u)) : 0), z: q.z,
          richtung: winkelLerp(r0, rE, sanft(u)),
          haltung_von: start.haltung, haltung_zu: start.haltung, k: 0, sichtbar: start.sichtbar, skala: start.skala,
        };
      },
    };
  },
});

// ---------------------------------------------------------------- Taschenuhr drücken
registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0.25, aus: 0.3,
  name: 'uhr_druecken', aliase: ['taschenuhr_druecken', 'uhr_klicken'],
  beschreibung: 'Hält eine Taschenuhr (vorher „halten“ in derselben Hand) vor die Brust, schaut drauf und drückt mit dem Daumen auf die Krone – „Klick!“; mit „hoch“ vors Gesicht (Nahaufnahme).',
  standard_dauer: 1.2,
  parameter: {
    hand: HAND1,
    anzahl: { typ: 'ganzzahl', min: 1, max: 6, standard: 1, beschreibung: 'wie oft gedrückt wird' },
    hoch: { typ: 'bool', standard: false, beschreibung: 'Uhr hoch vors Gesicht halten statt vor die Brust' },
  },
  maske: ['arm_r', 'arm_l', 'kopf', 'koerper'],
  pose(l, d, p) {
    const u = clamp((l - 0.3) / Math.max(d - 0.5, 0.2));
    const n = p.anzahl || 1;
    const druck = u > 0 && u < 1 ? Math.pow(Math.max(0, Math.sin(PI * u * n)), 3) : 0;
    const hoch = !!p.hoch;
    const r = {
      arm_r: [(hoch ? -1.85 : -1.3) + 0.09 * druck, 0.52, 0.02],
      kopf: [(hoch ? 0.02 : 0.22) + 0.05 * druck, -0.12, 0],
      koerper: [0.04, 0.06, 0],
    };
    return p.hand === 'links' ? spiegel(r) : r;
  },
});

// ---------------------------------------------------------------- Geheimnisvoll flüstern
registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0.3, aus: 0.35, mund: true,
  name: 'fluestern', aliase: ['whisper', 'mahnend_fluestern'],
  beschreibung: 'Flüstert geheimnisvoll: beugt sich vor, hebt mahnend die Hand neben das Gesicht und wippt mit ihr, der Mund bewegt sich („Nur im Notfall!“).',
  standard_dauer: 1.8,
  parameter: { hand: HAND1 },
  maske: ['arm_r', 'arm_l', 'koerper', 'kopf'],
  pose(l, d, p) {
    const w = Math.sin(2 * PI * 2.4 * l);
    const r = { arm_r: [-0.45, 0.1, -2.45 + 0.07 * w], koerper: [0.12, 0.1, 0.04], kopf: [0.06, 0.14, 0.12] };
    return p.hand === 'links' ? spiegel(r) : r;
  },
});
