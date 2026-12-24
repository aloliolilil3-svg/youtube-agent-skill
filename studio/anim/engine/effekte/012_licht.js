// Lichtstimmung für Film 012 „Jack Can Stop Time“ (auch sonst nutzbar):
//   regenwetter – Regentag mit grauem Himmel, aber freundlich: flaches, kühles Himmelslicht, dazu ein warmes
//                 Fülllicht von vorn, damit Hautfarben und Kleidung ihre Farbe behalten (bei „sturm“ werden
//                 Gesichter grau und ein gelber Pulli oliv). Gut für Regen, Wind und den Zeitstopp-Effekt, dessen
//                 kühle, blasse Farbstimmung sich davon deutlich absetzt.

import { registriereLicht, hole } from '../registry.js';

if (!hole('licht', 'regenwetter')) registriereLicht({
  name: 'regenwetter', aliase: ['regentag', 'regen_freundlich'],
  beschreibung: 'Regentag, aber freundlich: grauer Himmel und kühles, flaches Licht, dazu warmes Fülllicht von vorn – Gesichter und Kleidung behalten ihre Farben (anders als bei „sturm“).',
  werte: {
    himmel_oben: '#3b4352', himmel_horizont: '#7c8494', himmel_unten: '#474d57',
    sonne_farbe: '#e8ecf3', sonne_staerke: 1.05, sonne_hoehe: 45, sonne_richtung: -20, sonne_glanz: 0.05,
    hemi_himmel: '#b9c1cf', hemi_boden: '#3b3631', hemi_staerke: 1.05,
    fuell_farbe: '#ffe3c6', fuell_staerke: 0.58,
    nebel_farbe: '#58616d', nebel_nah: 14, nebel_fern: 80,
    belichtung: 1.04, bloom_staerke: 0.25, bloom_schwelle: 0.85,
    lampen: 0.6, sterne: 0, saettigung: 1.0, waerme: -0.05, kontrast: 1.06, vignette: 0.34,
    fenster_himmel: '#98a1b1',
  },
});
