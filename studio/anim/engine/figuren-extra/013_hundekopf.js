// Kopf-Geometrie der Vierbeiner aus Film 013 (welpe, kritzelhund) – wo genau das Maul sitzt. Diese Datei registriert
// NICHTS; die Körper legen das Ergebnis ihren Maßen bei (masse.kopfgeo013), damit „aermel_zerren“ das Maul genau an
// den Ärmel setzen kann. Die Formeln sind dieselben wie in tiere.js (baueVierbeiner).

export const SITZ_NEIGUNG_013 = 0.5;   // wie tiere.js

/** S = Bauplan des Vierbeiners (wie WELPE), a = Aussehen (groesse). */
export function kopfGeo013(S, a) {
  const g = (a.groesse ?? 1) * (S.skala ?? 1);
  const L0 = S.beinL * g, bB = S.beinB * g, H = S.rumpf.h * g, L = S.rumpf.l * g;
  const zAbstand = L - 1.8 * bB;
  const hals = { y: H * 0.72, z: zAbstand + bB * 0.5 };
  const kopfG = { y: 0.03 * g, z: 0.04 * g };
  const kh = S.kopf.h * g, kt = S.kopf.t * g;
  const kc = { y: kh * 0.42, z: kt * 0.22 };
  const sh = S.schnauze.h * g, st = S.schnauze.t * g;
  const mund = { y: kc.y - kh * 0.24 - sh * 0.3, z: kc.z + kt / 2 + st - 0.01 * g };
  const rearH = bB / 2 + 0.015 * g;
  const kmY = hals.y + kopfG.y + kh * 0.42, kmZ = hals.z + kopfG.z + kt * 0.22;
  const kopfMitte = L0 + kmY;
  const sitzKopf = rearH + kmY * Math.cos(SITZ_NEIGUNG_013) + kmZ * Math.sin(SITZ_NEIGUNG_013);
  return { g, L0, zAbstand, hals, kopfG, mund, rearH, kopfMitte, sitzKopf };
}
