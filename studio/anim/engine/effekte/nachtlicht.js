// Ruhigere Nacht für die Vorstadt: Fenster leuchten nur sanft, Gesichter und Schrift bleiben klar (Serie 107).
import { registriereLicht, hole } from '../registry.js';
if (!hole('licht', 'vorstadtnacht')) registriereLicht({
  name: 'vorstadtnacht', aliase: ['suburb_night'], beschreibung: 'Klare tiefblaue Nacht vor Häusern: Fenster leuchten sanft statt zu überstrahlen, Gesichter hell und farbig.',
  werte: { himmel_oben: '#0a1238', himmel_horizont: '#3a55a8', himmel_unten: '#18204a', sonne_farbe: '#dbe4ff', sonne_staerke: 2.0, sonne_hoehe: 38, sonne_richtung: -25, sonne_glanz: 0, hemi_himmel: '#9fb0ff', hemi_boden: '#3a4068', hemi_staerke: 1.0, fuell_farbe: '#ffe6cf', fuell_staerke: 0.95, nebel_farbe: '#1c2a63', nebel_nah: 26, nebel_fern: 130, belichtung: 1.05, bloom_staerke: 0.3, bloom_schwelle: 0.92, lampen: 0.32, sterne: 1, saettigung: 1.15, waerme: -0.02, vignette: 0.28, fenster_himmel: '#24346e' },
});
