// Kleines Schema-System (JSON-Schema-ähnlich, ohne Abhängigkeiten) für Drehbuch und
// Registry-Parameter. Prüft Typen, Pflichtfelder, unbekannte Felder (mit „Meintest du …?“)
// und Registry-Namen. Läuft in Node und im Browser.

import { hole, namen, kanonisch, ARTEN } from './registry.js';
import { istFarbe, HAUT } from './farben.js';
import { parseAnker } from './zeit.js';

export function abstand(a, b) {
  const m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, (_, i) => [i, ...new Array(n).fill(0)]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return d[m][n];
}

/** „ Meintest du „x“?“ oder '' */
export function vorschlag(wert, kandidaten) {
  if (typeof wert !== 'string') return '';
  const w = wert.toLowerCase();
  let best = null, bestD = Infinity;
  for (const k of kandidaten) {
    const d = abstand(w, k.toLowerCase());
    if (d < bestD) { bestD = d; best = k; }
  }
  if (best && (bestD <= Math.max(2, Math.floor(w.length / 3)) || best.startsWith(w) || w.startsWith(best))) return ` Meintest du „${best}“?`;
  return '';
}

export function liste(werte, max = 40) {
  const w = [...werte];
  if (w.length > max) return w.slice(0, max).join(', ') + ', …';
  return w.join(', ');
}

/** Pfad eines Unterelements ("" + "szenen" → "szenen", nicht ".szenen"). */
export const unter = (pfad, key) => (pfad ? `${pfad}.${key}` : String(key));

const typName = (w) => (w === null ? 'null' : Array.isArray(w) ? 'Liste' : typeof w === 'object' ? 'Objekt' : typeof w === 'string' ? 'Text' : typeof w === 'number' ? 'Zahl' : typeof w === 'boolean' ? 'true/false' : typeof w);

/**
 * Prüft `wert` gegen `spec`. k.fehler(pfad, text) / k.warnung(pfad, text) sammeln Meldungen.
 * Liefert true, wenn der Wert strukturell brauchbar ist.
 */
export function pruefeWert(spec, wert, pfad, k) {
  const F = (t) => { k.fehler(pfad, t); return false; };
  switch (spec.typ) {
    case 'beliebig': return true;
    case 'zahl':
    case 'winkel':
    case 'dauer': {
      if (typeof wert !== 'number' || !Number.isFinite(wert)) return F(`Zahl erwartet, gefunden ${typName(wert)}${typeof wert === 'string' && /^-?\d+([.,]\d+)?$/.test(wert) ? ' (ohne Anführungszeichen schreiben)' : ''}.`);
      const min = spec.min ?? (spec.typ === 'dauer' ? 0.05 : undefined);
      if (min != null && wert < min) return F(`Wert ${wert} ist zu klein (mindestens ${min}).`);
      if (spec.max != null && wert > spec.max) return F(`Wert ${wert} ist zu groß (höchstens ${spec.max}).`);
      return true;
    }
    case 'ganzzahl':
      if (!Number.isInteger(wert)) return F(`Ganze Zahl erwartet, gefunden ${typName(wert)}.`);
      if (spec.min != null && wert < spec.min) return F(`Wert ${wert} ist zu klein (mindestens ${spec.min}).`);
      if (spec.max != null && wert > spec.max) return F(`Wert ${wert} ist zu groß (höchstens ${spec.max}).`);
      return true;
    case 'text':
      if (typeof wert !== 'string') return F(`Text erwartet, gefunden ${typName(wert)}.`);
      if (spec.max_laenge && wert.length > spec.max_laenge) return F(`Text ist zu lang (${wert.length} Zeichen, höchstens ${spec.max_laenge}).`);
      if (spec.muster && !new RegExp(spec.muster).test(wert)) return F(spec.muster_text || `„${wert}“ hat nicht das erwartete Format.`);
      return true;
    case 'bool':
      if (typeof wert !== 'boolean') return F(`true oder false erwartet, gefunden ${typName(wert)}.`);
      return true;
    case 'wahl':
      if (!spec.werte.includes(wert)) return F(`„${wert}“ ist nicht erlaubt. Erlaubt: ${liste(spec.werte)}.${vorschlag(wert, spec.werte)}`);
      return true;
    case 'farbe':
      if (!istFarbe(wert, spec.haut ? HAUT : {})) {
        return F(`„${typeof wert === 'string' ? wert : typName(wert)}“ ist keine Farbe. Erlaubt: "#rrggbb" oder ein Farbname (siehe KATALOG.md).${typeof wert === 'string' ? vorschlag(wert, [...Object.keys(HAUT), 'weiss', 'schwarz', 'rot', 'blau', 'gruen', 'gelb', 'orange', 'rosa', 'pink', 'lila', 'braun', 'grau']) : ''}`);
      }
      return true;
    case 'farben':
      if (!Array.isArray(wert) || wert.length === 0) return F('Liste von Farben erwartet, z. B. ["rot","#ffd000"].');
      return wert.map((w, i) => pruefeWert({ typ: 'farbe' }, w, unter(pfad, i), k)).every(Boolean);
    case 'vec3':
      if (!Array.isArray(wert) || wert.length !== 3 || !wert.every((x) => typeof x === 'number' && Number.isFinite(x))) {
        return F('Position [x, y, z] in Metern erwartet (drei Zahlen).');
      }
      return true;
    case 'zeit': {
      const a = parseAnker(wert);
      if (a.fehler) return F(a.fehler);
      return true;
    }
    case 'richtung':
      if (typeof wert === 'number' && Number.isFinite(wert)) return true;
      if (typeof wert === 'string' && wert.length) return true;   // "kamera" oder Ziel – semantisch geprüft
      return F('Richtung erwartet: Winkel in Grad (0 = zur Kamera/+Z, 90 = nach rechts/+X, 180 = weg, 270 = nach links) oder "kamera" oder ein Ziel.');
    case 'ziel':
      if (typeof wert === 'string' && wert.length) return true;
      if (Array.isArray(wert) && wert.length === 3 && wert.every((x) => typeof x === 'number')) return true;
      if (spec.mehrere && Array.isArray(wert) && wert.length >= 1 && wert.every((x) => typeof x === 'string')) return true;
      return F(`Ziel erwartet: Figur ("mia", "mia.kopf"), Requisit-ID, Spot-Name oder Position [x, y, z]${spec.mehrere ? ' oder Liste von Figuren ["mia","opa"]' : ''}.`);
    case 'name': {
      if (typeof wert !== 'string') return F(`${ARTEN[spec.art]}-Name (Text) erwartet, gefunden ${typName(wert)}.`);
      if (!hole(spec.art, wert)) {
        return F(`Unbekannte(r) ${ARTEN[spec.art]} „${wert}“. Erlaubt: ${liste(namen(spec.art))}.${vorschlag(wert, namen(spec.art))}`);
      }
      return true;
    }
    case 'liste': {
      if (!Array.isArray(wert)) return F(`Liste […] erwartet, gefunden ${typName(wert)}.`);
      if (spec.min != null && wert.length < spec.min) return F(`Liste braucht mindestens ${spec.min} Einträge.`);
      if (spec.max != null && wert.length > spec.max) return F(`Liste hat zu viele Einträge (höchstens ${spec.max}).`);
      let ok = true;
      wert.forEach((w, i) => { ok = pruefeWert(spec.element, w, unter(pfad, i), k) && ok; });
      return ok;
    }
    case 'objekt': return pruefeObjekt(spec, wert, pfad, k);
    case 'woerterbuch': {
      if (!wert || typeof wert !== 'object' || Array.isArray(wert)) return F(`Objekt {…} erwartet, gefunden ${typName(wert)}.`);
      let ok = true;
      for (const [key, w] of Object.entries(wert)) {
        if (spec.schluessel_muster && !new RegExp(spec.schluessel_muster).test(key)) {
          k.fehler(unter(pfad, key), spec.schluessel_text || `Name „${key}“ ungültig.`);
          ok = false;
          continue;
        }
        ok = pruefeWert(spec.wert, w, unter(pfad, key), k) && ok;
      }
      return ok;
    }
    case 'eins_von': {
      for (const v of spec.varianten) {
        if (v.wenn(wert)) return pruefeWert(v.spec, wert, pfad, k);
      }
      return F(spec.text || 'Ungültiger Wert.');
    }
    default:
      return F(`(intern) unbekannter Schema-Typ ${spec.typ}`);
  }
}

export function pruefeObjekt(spec, wert, pfad, k) {
  if (!wert || typeof wert !== 'object' || Array.isArray(wert)) { k.fehler(pfad, `Objekt {…} erwartet, gefunden ${typName(wert)}.`); return false; }
  let ok = true;
  const felder = typeof spec.felder === 'function' ? spec.felder(wert) : spec.felder;
  for (const p of spec.pflicht || []) {
    if (wert[p] === undefined) { k.fehler(pfad, `Pflichtfeld „${p}“ fehlt.`); ok = false; }
  }
  for (const [key, w] of Object.entries(wert)) {
    const f = felder[key];
    if (!f) {
      if (spec.frei) continue;
      const erlaubt = Object.keys(felder);
      k.fehler(unter(pfad, key), `Unbekanntes Feld „${key}“${spec.wo ? ` in ${spec.wo}` : ''}.${vorschlag(key, erlaubt)} Erlaubt: ${liste(erlaubt)}.`);
      ok = false;
      continue;
    }
    if (w === null && !f.null_ok) { k.fehler(unter(pfad, key), `„${key}“ darf nicht null sein (Feld weglassen statt null).`); ok = false; continue; }
    ok = pruefeWert(f, w, unter(pfad, key), k) && ok;
  }
  if (spec.extra) ok = spec.extra(wert, pfad, k) !== false && ok;
  return ok;
}

/** Standardwerte aus einer Parameter-Beschreibung einsetzen + Namen kanonisieren. */
export function mitStandards(parameter, werte) {
  const out = {};
  for (const [n, spec] of Object.entries(parameter || {})) {
    let w = werte[n];
    if (w === undefined) w = typeof spec.standard === 'function' ? spec.standard(werte) : spec.standard;
    if (w !== undefined && spec.typ === 'name') w = kanonisch(spec.art, w) || w;
    if (w !== undefined) out[n] = w;
  }
  return out;
}

/** Lesbare Kurzbeschreibung eines Parameters (für KATALOG.md). */
export function paramText(spec) {
  switch (spec.typ) {
    case 'wahl': return spec.werte.map((w) => `\`${w}\``).join(' \\| ');
    case 'name': return `${ARTEN[spec.art]}-Name`;
    case 'zahl': case 'winkel': case 'dauer': case 'ganzzahl': {
      const r = [];
      if (spec.min != null) r.push(`≥ ${spec.min}`);
      if (spec.max != null) r.push(`≤ ${spec.max}`);
      const t = { zahl: 'Zahl', winkel: 'Grad', dauer: 'Sekunden', ganzzahl: 'ganze Zahl' }[spec.typ];
      return r.length ? `${t} (${r.join(', ')})` : t;
    }
    case 'farbe': return 'Farbe';
    case 'farben': return 'Liste von Farben';
    case 'vec3': return '[x, y, z]';
    case 'ziel': return spec.mehrere ? 'Ziel oder Liste von Figuren' : 'Ziel';
    case 'richtung': return 'Grad / "kamera" / Ziel';
    case 'zeit': return 'Zeitpunkt';
    case 'bool': return 'true/false';
    case 'text': return spec.max_laenge ? `Text (≤ ${spec.max_laenge} Zeichen)` : 'Text';
    case 'liste': return 'Liste';
    default: return spec.typ;
  }
}
