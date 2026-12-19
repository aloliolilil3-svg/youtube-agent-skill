// Maße der Klötzchen-Menschen (Meter). Rein rechnerisch – von figuren.js (Bau),
// ablauf.js (Wege, Abstände) und kamera.js (Bildausschnitt) gemeinsam benutzt.
//
// Erwachsener (groesse 1): Kopfoberkante 1.95 m, Augen 1.70 m, Hüfte 0.74 m.
// Kind: ca. 1.38 m, Teen: ca. 1.72 m. Ursprung = Mitte zwischen den Füßen auf dem Boden.

export const ALTER = {
  erwachsen: { koerper: 1.0, kopf: 1.0 },
  teen: { koerper: 0.87, kopf: 0.95 },
  kind: { koerper: 0.66, kopf: 0.86 },
};

export function menschMasse(aussehen = {}) {
  const a = ALTER[aussehen.alter] || ALTER.erwachsen;
  const g = typeof aussehen.groesse === 'number' ? aussehen.groesse : 1;
  const k = a.koerper * g;
  const kk = a.kopf * g;
  const bein = { b: 0.31 * k, l: 0.74 * k, t: 0.34 * k, x: 0.165 * k };
  const huefte = bein.l;
  const torso = { b: 0.74 * k, h: 0.66 * k, t: 0.38 * k };
  const arm = { b: 0.27 * k, l: 0.66 * k, t: 0.29 * k };
  arm.x = torso.b / 2 + arm.b / 2 + 0.005 * k;
  arm.y = torso.h - 0.04 * k;                // Schultergelenk relativ zum Becken
  const kopf = { b: 0.56 * kk, h: 0.52 * kk, t: 0.52 * kk, hals: torso.h + 0.005 * k };
  const kopfMitte = huefte + kopf.hals + kopf.h / 2 + 0.01 * kk;
  return {
    skala: k, kopfSkala: kk, bein, huefte, torso, arm, kopf,
    kopfMitte,
    hoehe: huefte + kopf.hals + kopf.h + 0.01 * kk,
    augen: kopfMitte + 0.02 * kk,
    brust: huefte + torso.h * 0.62,
    breite: torso.b + 2 * arm.b,
    schritt: 0.62 * k,           // Schrittlänge beim Gehen (Meter pro halbem Zyklus)
    reichweite: arm.l + 0.25 * k, // wie weit eine Hand vor dem Körper greifen kann
  };
}
