// Zeit & Zufall: deterministischer Zufall (nur mit Seed), Rauschen, Easing, Satz-Anker
// ("S03", "S03+0.5", "S03-0.3", "S03.ende", "S03.mitte", "S03~wort", "ende", "start", Sekunden)
// und die Schätzung der Satzzeiten aus einem Text (wie studio/queue.py).
// Läuft in Node und im Browser (kein DOM).

// ---------------------------------------------------------------- Hash & Zufall
/** 32-Bit-Hash eines Textes (FNV-1a + Avalanche). */
export function hash32(text) {
  let h = 2166136261 >>> 0;
  const s = String(text);
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16;
  return h >>> 0;
}

/** Zufallsgenerator (mulberry32). Gleicher Seed → gleiche Folge. Liefert f() ∈ [0,1). */
export function zufall(seed) {
  let a = seed >>> 0;
  const f = () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  f.zwischen = (lo, hi) => lo + (hi - lo) * f();
  f.ganz = (lo, hi) => Math.floor(lo + (hi - lo + 1) * f());
  f.wahl = (liste) => liste[Math.floor(f() * liste.length)];
  f.vorzeichen = () => (f() < 0.5 ? -1 : 1);
  return f;
}

/** Eigener Zufallsstrom pro Zweck – neue Figuren/Effekte verändern andere Ströme nicht. */
export function zufallFuer(seed, zweck) { return zufall(hash32(`${seed}|${zweck}`)); }

/** Glattes 1D-Rauschen ∈ [-1,1] als Funktion der Zeit (deterministisch). */
export function rauschen(seed) {
  const s = hash32(`rauschen|${seed}`);
  const wert = (i) => (hash32(`${s}:${i}`) / 4294967295) * 2 - 1;
  return (x) => {
    const i = Math.floor(x);
    const f = x - i;
    const u = f * f * (3 - 2 * f);
    return wert(i) * (1 - u) + wert(i + 1) * u;
  };
}

// ---------------------------------------------------------------- Easing
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, k) => a + (b - a) * k;
export const EASING = {
  linear: (x) => x,
  rein: (x) => x * x * x,
  raus: (x) => 1 - Math.pow(1 - x, 3),
  reinraus: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  sanft: (x) => x * x * (3 - 2 * x),
  ueber: (x) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
  feder: (x) => (x === 0 || x === 1 ? x : Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * (2 * Math.PI) / 3) + 1),
  huepf: (x) => {
    const n1 = 7.5625, d1 = 2.75;
    if (x < 1 / d1) return n1 * x * x;
    if (x < 2 / d1) return n1 * (x -= 1.5 / d1) * x + 0.75;
    if (x < 2.5 / d1) return n1 * (x -= 2.25 / d1) * x + 0.9375;
    return n1 * (x -= 2.625 / d1) * x + 0.984375;
  },
};
export const ease = (name, x) => (EASING[name] || EASING.reinraus)(clamp(x));

/** Hüllkurve 0→1→0: ein = Einblendzeit, aus = Ausblendzeit (Sekunden), lokal = Zeit seit Start. */
export function huelle(lokal, dauer, ein = 0.2, aus = 0.2) {
  if (lokal < 0 || lokal > dauer + aus) return 0;
  const a = ein > 0 ? EASING.sanft(clamp(lokal / ein)) : 1;
  const b = aus > 0 ? EASING.sanft(clamp((dauer + aus - lokal) / aus)) : (lokal <= dauer ? 1 : 0);
  return Math.min(a, b);
}

// ---------------------------------------------------------------- Satz-Zeiten
export const SATZ_RE = /(?<=[.!?:])\s+/;
/** Sätze wie studio/queue.py: re.split(r"(?<=[.!?:])\s+", text). */
export function teileSaetze(text) {
  return String(text || '').trim().split(SATZ_RE).filter((s) => s);
}

export const WPS = 2.6;      // Wörter pro Sekunde (wie queue.py)
/** Geschätzte Satzzeiten aus einem Sprechtext (Format wie die Zeiten-Datei der Stimme). */
export function schaetzeZeiten(text) {
  const t0 = String(text || '').trim();
  const saetze = teileSaetze(t0);
  const woerter = t0.split(/\s+/).filter(Boolean).length;
  const gesamt = woerter / WPS;
  const gewichte = saetze.map((s) => s.length + 6 + 2 * (s.split(',').length - 1));
  const summe = gewichte.reduce((a, b) => a + b, 0);
  const skala = summe ? gesamt / summe : 0;
  let t = 0.15;
  const out = saetze.map((s, i) => {
    const d = gewichte[i] * skala;
    const e = { nr: i + 1, text: s, start: round3(t), ende: round3(t + d) };
    t += d;
    return e;
  });
  return { saetze: out, dauer: round3(t), geschaetzt: true };
}
const round3 = (x) => Math.round(x * 1000) / 1000;

/** Zeiten-Datei prüfen. Liefert Liste von Fehlertexten (leer = ok). */
export function pruefeZeiten(z) {
  const f = [];
  if (!z || typeof z !== 'object' || Array.isArray(z)) return ['Die Zeiten-Datei muss ein JSON-Objekt {"saetze":[…],"dauer":…} sein.'];
  if (!Array.isArray(z.saetze) || z.saetze.length === 0) f.push('„saetze“ fehlt oder ist leer.');
  if (typeof z.dauer !== 'number' || !(z.dauer > 0)) f.push('„dauer“ (Sekunden, > 0) fehlt.');
  if (Array.isArray(z.saetze)) {
    let vorher = -Infinity;
    z.saetze.forEach((s, i) => {
      const wo = `Satz ${i + 1}`;
      if (!s || typeof s !== 'object') { f.push(`${wo}: muss ein Objekt sein.`); return; }
      if (typeof s.start !== 'number' || typeof s.ende !== 'number') { f.push(`${wo}: „start“ und „ende“ (Sekunden) fehlen.`); return; }
      if (s.ende < s.start) f.push(`${wo}: „ende“ (${s.ende}) liegt vor „start“ (${s.start}).`);
      if (s.start < vorher - 0.001) f.push(`${wo}: beginnt vor dem Ende des vorigen Satzes.`);
      if (s.nr != null && s.nr !== i + 1) f.push(`${wo}: „nr“ ist ${s.nr}, erwartet ${i + 1}.`);
      if (typeof z.dauer === 'number' && s.ende > z.dauer + 0.05) f.push(`${wo}: endet (${s.ende} s) nach „dauer“ (${z.dauer} s).`);
      if (s.woerter !== undefined && gemesseneWoerter(s) === null) f.push(`${wo}: „woerter“ passt nicht zum Satz (je Wort des Texts ein {"wort", "start"}, im Satz, in Reihenfolge) – python3 studio/wortzeiten.py neu ausführen.`);
      vorher = s.ende;
    });
  }
  return f;
}

// ---------------------------------------------------------------- Anker
// Grammatik (Groß/Klein egal, Leerzeichen erlaubt):
//   zahl                      → Sekunden ab Filmanfang, z. B. 3.5 oder "3.5"
//   S<n>[.ende|.mitte][±x]    → Satzanfang / -ende / -mitte (+ Versatz in Sekunden)
//   S<n>~wort[±x]             → Zeitpunkt dieses Worts im Satz: gemessen, wenn die Zeiten-Datei „woerter“ hat
//                               (studio/wortzeiten.py), sonst geschätzt (anteilig nach Zeichenposition)
//   start[±x] / ende[±x]      → Filmanfang (0) / Ende der Sprache (zeiten.dauer)
const ANKER_RE = /^(?:(s)(\d{1,3})(?:\.(ende|mitte|start|anfang)|~([^+\-]+))?|(ende|start|anfang))\s*(?:([+-])\s*(\d+(?:\.\d+)?)\s*s?)?$/i;

export function parseAnker(wert) {
  if (typeof wert === 'number') {
    if (!Number.isFinite(wert)) return { fehler: 'Zeit ist keine gültige Zahl.' };
    return { art: 'zahl', sekunden: wert, versatz: 0 };
  }
  if (typeof wert !== 'string') return { fehler: 'Zeit muss eine Zahl (Sekunden) oder ein Anker wie "S03+0.5" sein.' };
  const s = wert.trim();
  if (/^-?\d+(\.\d+)?$/.test(s)) return { art: 'zahl', sekunden: parseFloat(s), versatz: 0 };
  const m = ANKER_RE.exec(s);
  if (!m) {
    return { fehler: `„${wert}“ ist kein gültiger Zeitpunkt. Erlaubt: Sekunden (3.5) oder Anker wie "S03", "S03+0.5", "S03-0.3", "S03.ende", "S03.mitte", "S03~wort", "ende-1".` };
  }
  const versatz = m[7] ? (m[6] === '-' ? -1 : 1) * parseFloat(m[7]) : 0;
  if (m[5]) return { art: m[5].toLowerCase() === 'ende' ? 'ende' : 'start', versatz };
  const satz = parseInt(m[2], 10);
  if (satz < 1) return { fehler: `„${wert}“: Sätze beginnen bei S01.` };
  let teil = 'start';
  if (m[3]) teil = m[3].toLowerCase() === 'anfang' ? 'start' : m[3].toLowerCase();
  if (m[4]) return { art: 'satz', satz, teil: 'wort', wort: m[4].trim(), versatz };
  return { art: 'satz', satz, teil, versatz };
}

const norm = (w) => w.toLowerCase()
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .replace(/[^a-z0-9]/g, '');

/** Gemessene Wortanfänge eines Satzes („woerter“ von studio/wortzeiten.py: ein {wort, start} je Wort des
 *  Satztexts, im Satz, in Reihenfolge – wie make_video.py measured_word_starts) oder null (dann gilt die Schätzung). */
export function gemesseneWoerter(satz) {
  const w = satz && satz.woerter;
  const woerter = String((satz && satz.text) || '').match(/\S+/g) || [];
  if (!Array.isArray(w) || w.length !== woerter.length) return null;
  const t = [];
  for (let i = 0; i < w.length; i++) {
    const e = w[i];
    if (!e || typeof e !== 'object' || typeof e.start !== 'number' || !Number.isFinite(e.start) || e.wort !== woerter[i]) return null;
    if (e.start < satz.start - 0.001 || e.start > satz.ende + 0.001 || (i > 0 && e.start < t[i - 1] - 0.001)) return null;
    t.push(e.start);
  }
  return t;
}

/** Zeitpunkt eines Worts im Satz: gemessen („woerter“), sonst geschätzt (anteilig nach Zeichenposition). */
export function wortZeit(satz, wort) {
  const text = satz.text || '';
  const ziel = norm(wort);
  if (!ziel) return null;
  const gemessen = gemesseneWoerter(satz);
  const re = /\S+/g;
  let m;
  let k = 0;
  while ((m = re.exec(text))) {
    if (norm(m[0]).startsWith(ziel) || norm(m[0]) === ziel) {
      if (gemessen) return gemessen[k];
      const anteil = text.length ? m.index / text.length : 0;
      return satz.start + (satz.ende - satz.start) * anteil;
    }
    k++;
  }
  return null;
}

/** Anker → Sekunden. Wirft Error mit deutschem Text, wenn der Satz/das Wort fehlt. */
export function loeseAnker(wert, zeiten) {
  const a = parseAnker(wert);
  if (a.fehler) throw new Error(a.fehler);
  let basis;
  if (a.art === 'zahl') basis = a.sekunden;
  else if (a.art === 'start') basis = 0;
  else if (a.art === 'ende') basis = zeiten.dauer;
  else {
    const n = zeiten.saetze.length;
    if (a.satz > n) throw new Error(`„${wert}“: Satz ${a.satz} gibt es nicht – der Text hat ${n} Sätze (S01 bis S${String(n).padStart(2, '0')}).`);
    const s = zeiten.saetze[a.satz - 1];
    if (a.teil === 'start') basis = s.start;
    else if (a.teil === 'ende') basis = s.ende;
    else if (a.teil === 'mitte') basis = (s.start + s.ende) / 2;
    else {
      const t = wortZeit(s, a.wort);
      if (t == null) throw new Error(`„${wert}“: Das Wort „${a.wort}“ kommt in Satz ${a.satz} nicht vor („${s.text}“).`);
      basis = t;
    }
  }
  return Math.round((basis + a.versatz) * 1000) / 1000;
}

/** Zeit für die Anzeige: 12.3 → "12.3 s", mit Satz falls bekannt. */
export function zeitText(t) { return `${(Math.round(t * 100) / 100).toFixed(2)} s`; }
