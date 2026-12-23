// Effekt „weltallgesicht“ (Film 040): steuert das Requisit „weltallgesicht“ – blinzeln (aus zwei Monden werden Augen),
// Zustand wechseln (monde, augen, traurig, froh, staunen, zu), zwinkern, Blick lenken. Mehrere Effekte in zeitlicher
// Reihenfolge eintragen; jeder baut auf dem Stand davor auf und bleibt bis zum Szenenende bestehen.

import { registriereEffekt } from '../registry.js';
import { huelleSuchen } from './012_bausteine.js';
import { BLEIBT, glatt, klemm } from './013_bausteine.js';

const ZU = ['', 'monde', 'augen', 'traurig', 'froh', 'staunen', 'zu'];

registriereEffekt({
  name: 'weltallgesicht', aliase: ['himmelsaugen', 'mond_augen'],
  beschreibung: 'Steuert das „weltallgesicht“ („requisit“): "was": "blinzeln" (die Monde gehen zu und als Augen wieder auf, „zu“ = Zustand danach), "zustand" (weicher Wechsel zu „zu“: traurig, froh, staunen …), "zwinkern" oder "blick" (schaut zu [x, y]).',
  standard_dauer: 0.9, welt: true, nachlauf: BLEIBT,
  parameter: {
    requisit: { typ: 'text', muster: '^[a-z][a-z0-9_]{0,23}$', muster_text: 'Requisit-ID wie im Drehbuch (z. B. "gesicht").', beschreibung: 'ID eines Requisits „weltallgesicht“ dieser Szene', pflicht: true },
    was: { typ: 'wahl', werte: ['blinzeln', 'zustand', 'zwinkern', 'blick'], standard: 'blinzeln', beschreibung: 'was passiert' },
    zu: { typ: 'wahl', werte: ZU, standard: '', beschreibung: 'Zustand danach (leer = wie vorher)' },
    seite: { typ: 'wahl', werte: ['links', 'rechts'], standard: 'rechts', beschreibung: 'Auge beim Zwinkern (im Bild)' },
    blick: { typ: 'liste', element: { typ: 'zahl', min: -1, max: 1 }, beschreibung: 'Blickrichtung [x, y] von −1 bis 1 (z. B. [0.4, -0.8] = nach rechts unten)' },
    schluss: { typ: 'zahl', min: 0.05, max: 0.9, standard: 0.42, beschreibung: 'beim Blinzeln: Anteil der Dauer, bis die Augen ganz zu sind' },
  },
  erzeuge(ctx, o) {
    const objekt = new ctx.THREE.Group();
    let huelle = null;
    return {
      objekt,
      update(l, info) {
        if (l < 0) return;
        if (!huelle) huelle = huelleSuchen(objekt, o.requisit, 'weltallgesicht');
        const u = huelle.children[0] && huelle.children[0].userData.weltallgesicht;
        if (!u) return;
        const D = Math.max(info.dauer, 0.05), x = l / D, z = u.stand;
        if (o.was === 'zustand') { if (o.zu) u.hin(o.zu, glatt(x)); }
        else if (o.was === 'blick') { const b = o.blick || [0, 0], k = glatt(x); u.setze({ bx: z.bx + ((b[0] || 0) - z.bx) * k, by: z.by + ((b[1] || 0) - z.by) * k }); }
        else if (o.was === 'zwinkern') { const k = Math.min(glatt(x / 0.35), 1 - glatt((x - 0.6) / 0.4)); u.setze(o.seite === 'links' ? { zl: Math.max(z.zl, k) } : { zr: Math.max(z.zr, k) }); }
        else {
          const s = o.schluss;
          if (o.zu && x >= s) u.hin(o.zu, 1);
          const k = x < s ? glatt(x / s) : 1 - glatt((x - s - 0.06) / Math.max(0.05, 0.94 - s));
          if (k > 0) u.setze({ oben: z.oben + (1 - z.oben) * klemm(k), unten: z.unten + (1 - z.unten) * klemm(k), bogen: z.bogen * (1 - klemm(k)) });
        }
        if (o.blick && o.was !== 'blick') { const k = glatt(x); u.setze({ bx: z.bx + ((o.blick[0] || 0) - z.bx) * k, by: z.by + ((o.blick[1] || 0) - z.by) * k }); }
      },
    };
  },
});
