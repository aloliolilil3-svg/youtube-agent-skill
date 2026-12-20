// Effekt für Film 012 „Jack hält die Zeit an“ (auch sonst nutzbar):
//   uhrwerk – steuert eine Taschenuhr (Requisit „taschenuhr“): die Zeiger bleiben stehen, laufen rückwärts
//             oder vorwärts, das Herz auf dem Deckel leuchtet auf, die Krone wird gedrückt („Klick“, kleine
//             Goldfunken). Nach „bis“ tickt die Uhr ohne Sprung weiter (der Versatz bleibt erhalten).
//
// Mehrere uhrwerk-Effekte auf dieselbe Uhr in zeitlicher Reihenfolge eintragen; jeder addiert seinen Zeiger-
// Versatz (das Requisit setzt ihn in animiere() jedes Bild auf 0 zurück) – so bleibt jedes Bild eine reine
// Funktion der Zeit, egal in welcher Reihenfolge die Bilder entstehen.

import { registriereEffekt } from '../registry.js';
import { clamp, EASING } from '../zeit.js';

const BLEIBT = 1e6;
const ID = { typ: 'text', muster: '^[a-z][a-z0-9_]{0,23}$', muster_text: 'Requisit-ID wie im Drehbuch (z. B. "uhr1").', beschreibung: 'ID einer Taschenuhr (Requisit „taschenuhr“) dieser Szene', pflicht: true };

/** Hülle des Requisits mit dieser ID in der Szene (oder Fehler mit klarer Meldung). */
function requisitHuelle(objekt, id) {
  let g = objekt.parent;
  while (g && !(g.name || '').startsWith('szene:')) g = g.parent;
  const h = g ? g.getObjectByName(`requisit:${id}`) : null;
  if (!h) throw new Error(`Effekt „uhrwerk“: Requisit „${id}“ gibt es in dieser Szene nicht (unter "requisiten" der Szene anlegen).`);
  return h;
}

/** Weg bei Trapez-Tempo (0 → 1 in r Sekunden, 1 halten, 1 → 0 in den letzten r Sekunden), Fläche bis l. */
function rampenWeg(l, D, r) {
  const rr = Math.max(1e-3, Math.min(r, D / 2));
  const x = clamp(l, 0, D);
  const auf = Math.min(x, rr), mitte = clamp(x - rr, 0, D - 2 * rr), ab = clamp(x - (D - rr), 0, rr);
  return (auf * auf) / (2 * rr) + mitte + (ab - (ab * ab) / (2 * rr));
}

registriereEffekt({
  name: 'uhrwerk', aliase: ['uhr_steuern', 'taschenuhr_zauber'],
  beschreibung: 'Steuert eine Taschenuhr (Requisit „taschenuhr“): Zeiger bleiben stehen, laufen rückwärts oder vorwärts, das Herz auf dem Deckel leuchtet, die Krone wird gedrückt („Klick“ mit Goldfunken) – danach tickt sie ohne Sprung weiter.',
  standard_dauer: 1.5, welt: true, nachlauf: BLEIBT,
  parameter: {
    requisit: ID,
    zeiger: { typ: 'wahl', werte: ['laufen', 'stehen', 'rueckwaerts', 'vorwaerts'], standard: 'laufen', beschreibung: 'was die Zeiger von „von“ bis „bis“ tun (laufen = normal weiterticken)' },
    tempo: { typ: 'zahl', min: 0.05, max: 12, standard: 1.5, beschreibung: 'bei rückwärts/vorwärts: Umdrehungen des Minutenzeigers pro Sekunde (Stunden 1/12, Sekunden doppelt)' },
    herz: { typ: 'zahl', min: 0, max: 4, standard: 0, beschreibung: 'Herz auf dem Deckel leuchtet von „von“ bis „bis“ so stark (0 = unverändert, 1.5 = kräftig, 3 = gleißend)' },
    knopf: { typ: 'bool', standard: false, beschreibung: 'Krone wird bei „von“ gedrückt (Klick) – mit kleinen Goldfunken' },
    funken: { typ: 'ganzzahl', min: 0, max: 80, standard: 14, beschreibung: 'Anzahl Goldfunken beim Klick (nur mit "knopf": true)' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const objekt = new THREE.Group();
    // Goldfunken an der Krone (nur bei knopf): kleiner Stoß, dann aus
    const funken = o.knopf && o.funken > 0 ? ctx.partikel({ anzahl: o.funken, form: 'funke', farben: ['#ffd76a', '#fff4c8'], leuchten: 2.6, groesse: [0.008, 0.02], lebensdauer: [0.3, 0.55], emission: 'stoss', quelle: { art: 'kugel', radius: 0.006 }, richtung: [0, 1, 0], streuung: 0.85, tempo: [0.12, 0.35], bremsen: 4, drehung: [2, 6] }) : null;
    if (funken) { funken.objekt.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5); objekt.add(funken.objekt); }
    let huelle = null;
    const pos = new THREE.Vector3();
    return {
      objekt,
      update(l, info) {
        if (!huelle) huelle = requisitHuelle(objekt, o.requisit);
        const inner = huelle.children[0];
        const u = inner && inner.userData;
        if (!u || !u.taschenuhr) { objekt.visible = false; return; }   // kein Taschenuhr-Requisit: nichts tun
        const D = Math.max(info.dauer, 1e-3);
        const von = info.t - l;
        const x = Math.min(l, D);
        // Zeiger: Versatz addieren (der Grundzustand kommt aus animiere des Requisits)
        const v = u.zeiger_versatz;
        if (o.zeiger === 'stehen') {
          const a = u.zeigerBei(von), b = u.zeigerBei(von + x);
          v.s += a.s - b.s; v.m += a.m - b.m; v.h += a.h - b.h;
        } else if (o.zeiger === 'rueckwaerts' || o.zeiger === 'vorwaerts') {
          const sg = o.zeiger === 'rueckwaerts' ? -1 : 1;
          const w = o.tempo * rampenWeg(l, D, 0.25) * sg;
          v.m += w; v.h += w / 12; v.s += 2 * w;
        }
        u.stelleZeiger(info.t);
        // Herz: 0.25 s einblenden, bis „bis“ halten (leicht pulsierend), 0.4 s ausblenden
        if (o.herz > 0) {
          const ein = EASING.sanft(clamp(l / 0.25)), aus = 1 - EASING.sanft(clamp((l - D) / 0.4));
          const k = o.herz * Math.min(ein, aus) * (0.9 + 0.1 * Math.sin(l * 9));
          u.herz_jetzt = Math.max(u.herz_jetzt ?? 0, k);
          u.herz(u.herz_jetzt);
        }
        // Krone: in 0.06 s hinein, 0.1 s halten, in 0.12 s zurück
        if (o.knopf) {
          const k = l < 0.06 ? l / 0.06 : l < 0.16 ? 1 : 1 - clamp((l - 0.16) / 0.12);
          u.knopf(k);
          if (funken) {
            u.krone.getWorldPosition(pos);
            objekt.position.copy(pos);
            funken.update(l, info);
          }
        }
      },
    };
  },
});
