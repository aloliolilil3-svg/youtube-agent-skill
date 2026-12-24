// Zeitlupe einer Einstellung ("zeitlupe" im Drehbuch): Um einen Moment herum läuft die WELT langsam (Figuren, Dinge,
// Effekte, Licht), davor und danach etwas schneller. Am Schnitt ist die Uhr wieder richtig – darum bleiben alle
// Satz-Anker außerhalb gültig, und der gewählte Moment kommt genau zu seiner Zeit. Kamera, Schnitte, Blenden und
// Untertitel laufen normal weiter (die Kamera gleitet ruhig um die langsame Welt).
//
//   weltzeit(plan, t)  Bildzeit → Weltzeit (für das Zeichnen)
//   bildzeit(plan, w)  Weltzeit → Bildzeit (für die Geräusche: wann sieht man das Ereignis?)
//
// Rein rechnerisch, läuft in Node und im Browser. Der Plan ist ein einfaches Objekt aus Zahlen (JSON).

export const STANDARD = { dauer: 1.2, tempo: 0.3 };
const RAMPE = 0.22;        // s: so weich wechselt das Tempo
export const TEMPO_MAX = 2;  // schneller läuft die Welt vor und nach der Zeitlupe nie (sonst wirkt es wie Vorspulen)

/** ∫₀ᵘ smoothstep */
const S = (u) => u * u * u - (u * u * u * u) / 2;

/** Strecke der Weltzeit vom Rand der Zeitlupe (Abstand `L` zum Moment) bis `x` Sekunden vom Moment entfernt. */
function strecke(x, L, R, tempo, aussen) {
  // x = Abstand zum Moment (≥ 0): langsam bis L − R, Rampe bis L, dann Tempo „aussen“
  if (x <= L - R) return tempo * x;
  const langsam = tempo * (L - R);
  if (x <= L) { const u = (x - (L - R)) / R; return langsam + tempo * (x - (L - R)) + (aussen - tempo) * R * S(u); }
  return langsam + (R * (tempo + aussen)) / 2 + aussen * (x - L);
}

/** Eine Seite (vor oder nach dem Moment): {L, R, aussen, rest} – rest = Sekunden, die die Welt am Schnitt springt. */
function seite(platz, halb, tempo) {
  if (platz <= halb + 1e-9) return { L: platz, R: 0, aussen: tempo, rest: platz * (1 - tempo) };
  const L = halb, R = Math.min(RAMPE, halb / 2);
  // aussen so, dass die Welt am Schnitt wieder genau stimmt: strecke(platz) = platz
  const aussen = (platz - tempo * (L - R / 2)) / (platz - L + R / 2);
  if (aussen <= TEMPO_MAX) return { L, R, aussen, rest: 0 };
  return { L, R, aussen: TEMPO_MAX, rest: platz - strecke(platz, L, R, tempo, TEMPO_MAX) };
}

/** Plan der Zeitlupe für eine Einstellung [von, bis]: {von, bis, bei, tempo, vor, nach, sprung_vor, sprung_nach}. */
export function planeZeitlupe({ bei, dauer = STANDARD.dauer, tempo = STANDARD.tempo }, von, bis) {
  const vor = seite(bei - von, dauer / 2, tempo);
  const nach = seite(bis - bei, dauer / 2, tempo);
  return { von, bis, bei, tempo, vor: { L: vor.L, R: vor.R, aussen: vor.aussen }, nach: { L: nach.L, R: nach.R, aussen: nach.aussen }, sprung_vor: vor.rest, sprung_nach: nach.rest };
}

/** Beginn und Ende der langsamen Strecke auf dem Bildschirm. */
export function strecken(p) { return { ab: p.bei - p.vor.L, bis: p.bei + p.nach.L }; }

/** Bildzeit → Weltzeit. Außerhalb der Einstellung läuft die Welt ab dem jeweiligen Rand normal weiter. */
export function weltzeit(p, t) {
  if (!p) return t;
  if (t < p.von) return weltzeit(p, p.von) - (p.von - t);
  if (t > p.bis) return weltzeit(p, p.bis) + (t - p.bis);
  if (t <= p.bei) { const v = p.vor; return p.bei - strecke(p.bei - t, v.L, v.R, p.tempo, v.aussen); }
  const n = p.nach;
  return p.bei + strecke(t - p.bei, n.L, n.R, p.tempo, n.aussen);
}

/** Weltzeit → Bildzeit innerhalb der Einstellung (was am Schnitt übersprungen wird, liegt genau auf dem Schnitt). */
export function bildzeit(p, w) {
  if (!p || w < p.von || w > p.bis) return w;
  let a = p.von, b = p.bis;
  if (w <= weltzeit(p, a)) return a;
  if (w >= weltzeit(p, b)) return b;
  for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (weltzeit(p, m) < w) a = m; else b = m; }
  return (a + b) / 2;
}
