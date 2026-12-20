// Lichtstimmung für Film 011 „Schau dieses Geschenk nicht zu lange an“ (auch sonst nutzbar):
// weihnachtsnacht – drinnen mitten in der Nacht, die Lampen sind fast aus, nur Lichterketten und der
// Weihnachtsbaum glühen. Warmes Fülllicht von vorn hält die Gesichter lesbar, draußen ist tiefe Nacht.

import { registriereLicht, hole } from '../registry.js';

if (!hole('licht', 'weihnachtsnacht')) registriereLicht({
  name: 'weihnachtsnacht', aliase: ['baumlicht', 'lichterglanz'],
  beschreibung: 'Drinnen mitten in der Nacht: Lampen fast aus, nur Weihnachtsbaum und Lichterketten glühen warm, draußen tiefe Nacht.',
  werte: {
    himmel_oben: '#05081a', himmel_horizont: '#16204a', himmel_unten: '#0a0d1c',
    sonne_farbe: '#8ea4ff', sonne_staerke: 0.45, sonne_hoehe: 38, sonne_richtung: 20, sonne_glanz: 0.1,
    hemi_himmel: '#5b5a8f', hemi_boden: '#1c130d', hemi_staerke: 0.32,
    fuell_farbe: '#ffc58a', fuell_staerke: 0.62,
    nebel_farbe: '#0d0a10', nebel_nah: 40, nebel_fern: 200,
    belichtung: 1.08, bloom_staerke: 0.8, bloom_schwelle: 0.6,
    lampen: 0.22, sterne: 0, saettigung: 1.08, waerme: 0.28, kontrast: 1.06, vignette: 0.48,
    fenster_himmel: '#141d45',
  },
});
