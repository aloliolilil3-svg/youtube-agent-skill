// Ausdruck für Film 010 „Bei uns malt man mit Atemwolken“ (auch sonst nutzbar):
// mit aller Kraft hauchen/pressen – zugekniffene Augen, tiefe Brauen, knallrote Backen.
// Liest sich auch, wenn ein Schal Mund und Kinn verdeckt (die Augen erzählen alles).

import { registriereAusdruck } from '../registry.js';

registriereAusdruck({
  name: 'hauchen_kraft', aliase: ['anstrengen', 'pressen', 'mit_aller_kraft'],
  beschreibung: 'Haucht mit aller Kraft: zugekniffene Augen, tiefe Brauen, dicke rote Backen, Kopf leicht rot.',
  werte: { augen: 'kneifen', braue_winkel: -0.55, braue_hoehe: 0.3, mund_form: 'o', mund_offen: 0.25, mund_breite: 0.45, wangen: 1, farbe_ton: '#ff5a4a', farbe_ton_staerke: 0.22 },
});
