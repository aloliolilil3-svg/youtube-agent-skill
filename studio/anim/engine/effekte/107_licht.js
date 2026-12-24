// Lichtstimmung für die Serie 107 „Red Letter“: der Himmel wird golden, Gesichter und Häuser bleiben klar.
import { registriereLicht, hole } from '../registry.js';
if (!hole('licht', 'goldhimmel')) registriereLicht({ name: 'goldhimmel', beschreibung: 'Goldener Wunder-Himmel: sattes Gold von oben bis zum Horizont, warmes helles Licht, klare Gesichter.', werte: {
  himmel_oben: '#e88a12', himmel_horizont: '#ffe48a', himmel_unten: '#ffd676', sonne_farbe: '#fff0c8', sonne_staerke: 2.3, sonne_hoehe: 40, sonne_richtung: -32, sonne_glanz: 0.4,
  hemi_himmel: '#fff0d0', hemi_boden: '#a88a50', hemi_staerke: 1.15, fuell_farbe: '#ffe8cc', fuell_staerke: 0.6, nebel_farbe: '#ffdc80', nebel_nah: 40, nebel_fern: 200,
  belichtung: 0.92, bloom_staerke: 0.26, bloom_schwelle: 0.92, saettigung: 1.2, waerme: 0.1, fenster_himmel: '#ffe48a', vignette: 0.24, kontrast: 1.05, lampen: 0.4 } });
