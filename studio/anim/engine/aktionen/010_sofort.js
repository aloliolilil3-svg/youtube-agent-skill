// Zustände für Film 010 „Bei uns malt man mit Atemwolken“ (auch sonst nutzbar):
// eine Figur ab „von“ SOFORT unsichtbar bzw. sichtbar machen – ohne Schrumpfen, ohne Plopp.
// Gedacht für unsichtbare Wechsel genau auf einem Schnitt (z. B. Jori mit Schal vor dem Mund →
// Jori mit Schal um den Hals): beide Aktionen mit demselben „von“ wie die neue Einstellung.

import { registriereAktion } from '../registry.js';

const stillstand = (z, sichtbar) => () => ({
  x: z.x, y: z.y, z: z.z, richtung: z.richtung, haltung_von: z.haltung, haltung_zu: z.haltung, k: 0, sichtbar, skala: 1,
});

registriereAktion({
  art: 'zustand', name: 'sofort_weg', aliase: ['schlagartig_weg'],
  beschreibung: 'Figur ist ab „von“ sofort unsichtbar (kein Schrumpfen, kein Plopp) – für unsichtbare Wechsel genau auf einem Schnitt.',
  standard_dauer: 0.05,
  plane(start, p, ctx) {
    return {
      dauer: ctx.dauer ?? 0.05,
      ende: { ...start, haende: { ...start.haende }, sichtbar: false },
      wurzel: stillstand(start, false),
    };
  },
});

registriereAktion({
  art: 'zustand', name: 'sofort_da', aliase: ['schlagartig_da'],
  beschreibung: 'Figur ist ab „von“ sofort sichtbar (kein Wachsen, kein Plopp; vorher "sichtbar": false) – Gegenstück zu „sofort_weg“.',
  standard_dauer: 0.05,
  plane(start, p, ctx) {
    return {
      dauer: ctx.dauer ?? 0.05,
      ende: { ...start, haende: { ...start.haende }, sichtbar: true, skala: 1 },
      wurzel: stillstand(start, true),
    };
  },
});
