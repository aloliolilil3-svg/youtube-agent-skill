// Accessoire für Film 010 „Bei uns malt man mit Atemwolken“ (auch sonst nutzbar):
// Schal bis über den Mund hochgezogen – zusammen mit „schal“ (um den Hals) sieht es aus wie ein
// dicker Winterschal, der Mund und Kinn bedeckt. Die Augen bleiben frei (Gefühle lesbar).
// Farbe: extra_farbe (wie Schal und Mütze derselben Figur).

import { registriereAccessoire } from '../registry.js';
import { kiste, gruppe } from '../bau.js';
import { hellig } from '../farben.js';

registriereAccessoire({
  name: 'schal_mund', aliase: ['schal_hoch', 'schal_vor_dem_mund'],
  ort: 'kopf',
  beschreibung: 'Schal bis über den Mund hochgezogen (Mund und Kinn verdeckt, Augen frei) – mit „schal“ zusammen ein dicker Winterschal (Farbe: extra_farbe).',
  baue: (c, o) => {
    const k = o.kopf, f = o.farbe;
    const s = k.h / 0.52;                       // 1 beim Erwachsenen
    const unten = k.mitte - k.h / 2 - 0.035 * s; // etwas unter dem Kinn (geht in den Halsschal über)
    const oben = k.mitte - 0.075 * k.h;          // knapp unter den Augen
    const h = oben - unten;
    // Hauptband rund um den unteren Kopf
    const band = kiste(k.b + 0.06 * s, h, k.t + 0.06 * s, f, { rund: 0.045 * s, rau: 0.95 });
    band.position.set(0, unten + h / 2, 0);
    // dicker Wulst an der Oberkante (umgeschlagener Rand)
    const wulst = kiste(k.b + 0.085 * s, 0.065 * s, k.t + 0.085 * s, hellig(f, -0.08), { rund: 0.03 * s, rau: 0.95 });
    wulst.position.set(0, oben - 0.02 * s, 0);
    // zwei helle Strickstreifen vorne
    const teile = [band, wulst];
    for (let i = 0; i < 2; i++) {
      const st = kiste(k.b + 0.062 * s, 0.022 * s, k.t + 0.062 * s, hellig(f, 0.45), { rau: 0.95 });
      st.position.set(0, unten + h * (0.3 + 0.26 * i), 0);
      teile.push(st);
    }
    // kurzer Zipfel seitlich (links der Figur), damit man sieht: ein Schal
    const zipfel = kiste(0.07 * s, 0.2 * s, 0.13 * s, f, { rund: 0.025 * s, rau: 0.95 });
    zipfel.position.set(k.b / 2 + 0.05 * s, unten + 0.02 * s, 0.03 * s); zipfel.rotation.z = -0.25;
    teile.push(zipfel);
    return gruppe(...teile);
  },
});
