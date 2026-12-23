// Lichtstimmung für Film 013 „In dieser Stadt wird jede Zeichnung lebendig“ (auch sonst nutzbar):
//   sonnenuntergang_innen – Zimmer bei Sonnenuntergang: tiefe orange Sonne fällt flach durchs Fenster (im Ort
//                           „kinderzimmer“ genau auf den Schreibtisch), die Lampen sind aus, der Raum ist warm und
//                           etwas dunkler, draußen glüht der Himmel orange – für traurige, stille Momente.

import { registriereLicht, hole } from '../registry.js';

if (!hole('licht', 'sonnenuntergang_innen')) registriereLicht({
  name: 'sonnenuntergang_innen', aliase: ['abendsonne_zimmer', 'zimmer_abendrot'],
  beschreibung: 'Zimmer bei Sonnenuntergang: tiefe orange Sonne fällt flach durchs Fenster (im Kinderzimmer auf den Schreibtisch), Lampen aus, warm und etwas dunkler, draußen orange glühender Himmel.',
  werte: {
    himmel_oben: '#5a4f98', himmel_horizont: '#ff9a52', himmel_unten: '#b0705a',
    sonne_farbe: '#ff8838', sonne_staerke: 3.3, sonne_hoehe: 14, sonne_richtung: 26, sonne_glanz: 1.0,
    hemi_himmel: '#ffb084', hemi_boden: '#5a4048', hemi_staerke: 0.72,
    fuell_farbe: '#ffb07a', fuell_staerke: 0.95,
    nebel_farbe: '#2a1a14', nebel_nah: 40, nebel_fern: 200,
    belichtung: 1.05, bloom_staerke: 0.55, bloom_schwelle: 0.74,
    lampen: 0.1, sterne: 0, saettigung: 1.15, waerme: 0.42, kontrast: 1.05, vignette: 0.4,
    fenster_himmel: '#ff9f5e',
  },
});
