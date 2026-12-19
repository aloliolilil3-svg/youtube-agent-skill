// JSON-Parser mit Zeilennummern: liefert den Wert und zu jedem Pfad ("szenen.0.kamera")
// die Zeile, in der er beginnt. Fehlermeldungen auf Deutsch mit Zeile und Spalte.
// Strikt nach JSON (keine Kommentare, keine Kommas am Ende) – wie JSON.parse.

export class JsonFehler extends Error {
  constructor(text, zeile, spalte) { super(`Zeile ${zeile}, Spalte ${spalte}: ${text}`); this.zeile = zeile; this.spalte = spalte; this.kurz = text; }
}

export function parseMitZeilen(text) {
  const src = String(text).replace(/^\uFEFF/, '');
  let i = 0;
  let zeile = 1;
  let zeilenStart = 0;
  const zeilen = new Map();

  const fehler = (msg) => { throw new JsonFehler(msg, zeile, i - zeilenStart + 1); };
  const beschreibe = (c) => (c === undefined ? 'Dateiende' : c === '\n' ? 'Zeilenende' : `„${c}“`);

  function leer() {
    for (;;) {
      const c = src[i];
      if (c === '\n') { i++; zeile++; zeilenStart = i; }
      else if (c === ' ' || c === '\t' || c === '\r') i++;
      else if (c === '/' && (src[i + 1] === '/' || src[i + 1] === '*')) fehler('Kommentare sind in JSON nicht erlaubt.');
      else return;
    }
  }

  function wert(pfad) {
    leer();
    zeilen.set(pfad, zeile);
    const c = src[i];
    if (c === '{') return objekt(pfad);
    if (c === '[') return liste(pfad);
    if (c === '"') return zeichenkette();
    if (c === '-' || (c >= '0' && c <= '9')) return zahl();
    if (src.startsWith('true', i)) { i += 4; return true; }
    if (src.startsWith('false', i)) { i += 5; return false; }
    if (src.startsWith('null', i)) { i += 4; return null; }
    if (c === "'") fehler('Texte brauchen doppelte Anführungszeichen ("…"), keine einfachen.');
    return fehler(`Wert erwartet, gefunden ${beschreibe(c)}.`);
  }

  function objekt(pfad) {
    i++;
    const o = {};
    leer();
    if (src[i] === '}') { i++; return o; }
    for (;;) {
      leer();
      if (src[i] !== '"') {
        if (src[i] === '}') fehler('Komma vor „}“ ist in JSON nicht erlaubt.');
        if (src[i] === "'") fehler('Feldnamen brauchen doppelte Anführungszeichen ("…"), keine einfachen.');
        fehler(`Feldname in doppelten Anführungszeichen erwartet, gefunden ${beschreibe(src[i])}.`);
      }
      const schluesselZeile = zeile;
      const k = zeichenkette();
      if (Object.prototype.hasOwnProperty.call(o, k)) fehler(`Feld „${k}“ kommt doppelt vor.`);
      leer();
      if (src[i] !== ':') fehler(`„:“ nach dem Feldnamen „${k}“ erwartet.`);
      i++;
      const p = pfad ? `${pfad}.${k}` : k;
      o[k] = wert(p);
      if (!zeilen.has(p + '#feld')) zeilen.set(p + '#feld', schluesselZeile);
      leer();
      if (src[i] === ',') { i++; continue; }
      if (src[i] === '}') { i++; return o; }
      fehler(`„,“ oder „}“ erwartet, gefunden ${beschreibe(src[i])}.`);
    }
  }

  function liste(pfad) {
    i++;
    const a = [];
    leer();
    if (src[i] === ']') { i++; return a; }
    for (;;) {
      const p = pfad ? `${pfad}.${a.length}` : String(a.length);
      leer();
      if (src[i] === ']') fehler('Komma vor „]“ ist in JSON nicht erlaubt.');
      a.push(wert(p));
      leer();
      if (src[i] === ',') { i++; continue; }
      if (src[i] === ']') { i++; return a; }
      fehler(`„,“ oder „]“ erwartet, gefunden ${beschreibe(src[i])}.`);
    }
  }

  function zeichenkette() {
    i++;
    let s = '';
    for (;;) {
      const c = src[i];
      if (c === undefined) fehler('Text nicht abgeschlossen (fehlendes ").');
      if (c === '\n') fehler('Zeilenumbruch in einem Text – " fehlt oder \\n verwenden.');
      if (c === '"') { i++; return s; }
      if (c === '\\') {
        const e = src[i + 1];
        const map = { '"': '"', '\\': '\\', '/': '/', b: '\b', f: '\f', n: '\n', r: '\r', t: '\t' };
        if (e === 'u') {
          const h = src.slice(i + 2, i + 6);
          if (!/^[0-9a-fA-F]{4}$/.test(h)) fehler('Ungültige \\u-Sequenz.');
          s += String.fromCharCode(parseInt(h, 16));
          i += 6;
          continue;
        }
        if (!(e in map)) fehler(`Ungültige Escape-Sequenz \\${e}.`);
        s += map[e];
        i += 2;
        continue;
      }
      if (c < ' ') fehler('Steuerzeichen in einem Text.');
      s += c;
      i++;
    }
  }

  function zahl() {
    const m = /^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?/.exec(src.slice(i, i + 64));
    if (!m) fehler('Ungültige Zahl.');
    i += m[0].length;
    if (/[0-9a-zA-Z_.]/.test(src[i] || '')) fehler('Ungültige Zahl (Dezimalpunkt statt Komma verwenden, z. B. 0.5).');
    return Number(m[0]);
  }

  const w = wert('');
  leer();
  if (i < src.length) fehler(`Unerwarteter Inhalt nach dem Ende: ${beschreibe(src[i])}.`);
  return { wert: w, zeilen };
}

/** Zeile zu einem Pfad (oder dem nächsthöheren bekannten Pfad). */
export function zeileVon(zeilen, pfad) {
  if (!zeilen) return null;
  let p = pfad;
  for (;;) {
    if (zeilen.has(p + '#feld')) return zeilen.get(p + '#feld');
    if (zeilen.has(p)) return zeilen.get(p);
    if (!p) return null;
    const k = p.lastIndexOf('.');
    p = k < 0 ? '' : p.slice(0, k);
  }
}
