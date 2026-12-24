// Registries: alles, was ein Drehbuch beim Namen nennen kann (Orte, Requisiten, Effekte,
// Aktionen, Ausdrücke, Frisuren, Accessoires, Motive, Körper, Kamera-Presets,
// Kamera-Bewegungen, Lichtstimmungen, Übergänge).
//
// Erweiterungen liegen in eigenen Dateien (engine/orte/*.js, engine/requisiten/*.js,
// engine/effekte/*.js, engine/figuren-extra/*.js, engine/aktionen/*.js) und rufen beim
// Import nur registriere…() auf. Der Kern wird dafür nicht geändert.
//
// Regel für alle Module: beim Import KEIN DOM/Canvas/WebGL anfassen. Die Metadaten
// (Name, Beschreibung, Parameter, Spots …) liest auch Node (Prüfer, Katalog); nur die
// Bau-/Update-Funktionen laufen im Browser.

export const ARTEN = {
  orte: 'Ort',
  requisiten: 'Requisit',
  effekte: 'Effekt',
  aktionen: 'Aktion',
  ausdruecke: 'Ausdruck',
  frisuren: 'Frisur',
  accessoires: 'Accessoire',
  motive: 'Motiv',
  koerper: 'Körper',
  kamera_presets: 'Kamera-Preset',
  kamera_bewegungen: 'Kamera-Bewegung',
  licht: 'Lichtstimmung',
  uebergaenge: 'Übergang',
};

const REG = {};
const ALIAS = {};
for (const art of Object.keys(ARTEN)) { REG[art] = new Map(); ALIAS[art] = new Map(); }

const NAME_RE = /^[a-z][a-z0-9_]*$/;

// Parameter-Typen, die die Beschreibungen (Schema) verwenden dürfen – siehe schema.js.
export const PARAM_TYPEN = ['zahl', 'ganzzahl', 'text', 'bool', 'wahl', 'farbe', 'farben', 'vec3',
  'winkel', 'richtung', 'zeit', 'dauer', 'ziel', 'name', 'liste', 'objekt', 'beliebig'];

function pruefeParameterBeschreibung(art, name, parameter) {
  if (parameter == null) return;
  if (typeof parameter !== 'object' || Array.isArray(parameter)) {
    throw new Error(`${ARTEN[art]} „${name}“: „parameter“ muss ein Objekt sein`);
  }
  for (const [pn, spec] of Object.entries(parameter)) {
    if (!NAME_RE.test(pn)) throw new Error(`${ARTEN[art]} „${name}“: Parametername „${pn}“ ungültig (nur a-z, 0-9, _)`);
    if (!spec || typeof spec !== 'object' || !PARAM_TYPEN.includes(spec.typ)) {
      throw new Error(`${ARTEN[art]} „${name}“, Parameter „${pn}“: „typ“ fehlt oder unbekannt (erlaubt: ${PARAM_TYPEN.join(', ')})`);
    }
    if (spec.typ === 'wahl' && !Array.isArray(spec.werte)) {
      throw new Error(`${ARTEN[art]} „${name}“, Parameter „${pn}“: Typ „wahl“ braucht „werte“`);
    }
    if (spec.typ === 'name' && !REG[spec.art]) {
      throw new Error(`${ARTEN[art]} „${name}“, Parameter „${pn}“: Typ „name“ braucht „art“ (eine von ${Object.keys(ARTEN).join(', ')})`);
    }
  }
}

// Felder, die in Aktionen/Effekten/Requisiten schon belegt sind und nicht als Parameter
// verwendet werden dürfen (die Parameter stehen „flach“ im selben JSON-Objekt).
export const RESERVIERT = {
  aktionen: ['wer', 'was', 'von', 'bis', 'dauer', 'ausdruck', 'notiz'],
  effekte: ['typ', 'id', 'von', 'bis', 'dauer', 'an', 'pos', 'notiz'],
  requisiten: ['typ', 'id', 'spot', 'pos', 'richtung', 'groesse', 'an', 'von', 'bis', 'notiz'],
  orte: ['name'],
};

function registriere(art, eintrag, pflichtFunktionen = []) {
  if (!eintrag || typeof eintrag !== 'object') throw new Error(`${ARTEN[art]}: Eintrag fehlt`);
  const { name } = eintrag;
  if (typeof name !== 'string' || !NAME_RE.test(name)) {
    throw new Error(`${ARTEN[art]}: Name „${name}“ ungültig – nur Kleinbuchstaben a-z, Ziffern und _ (Umlaute als ae/oe/ue/ss)`);
  }
  if (REG[art].has(name) || ALIAS[art].has(name)) {
    throw new Error(`${ARTEN[art]} „${name}“ ist schon registriert (Namen müssen eindeutig sein)`);
  }
  if (typeof eintrag.beschreibung !== 'string' || !eintrag.beschreibung.trim()) {
    throw new Error(`${ARTEN[art]} „${name}“: „beschreibung“ (deutsch, ein Satz) fehlt`);
  }
  for (const f of pflichtFunktionen) {
    if (typeof eintrag[f] !== 'function') throw new Error(`${ARTEN[art]} „${name}“: Funktion „${f}“ fehlt`);
  }
  pruefeParameterBeschreibung(art, name, eintrag.parameter);
  for (const r of RESERVIERT[art] || []) {
    if (eintrag.parameter && Object.prototype.hasOwnProperty.call(eintrag.parameter, r)) {
      throw new Error(`${ARTEN[art]} „${name}“: Parametername „${r}“ ist reserviert`);
    }
  }
  REG[art].set(name, eintrag);
  for (const a of eintrag.aliase || []) {
    if (!NAME_RE.test(a)) throw new Error(`${ARTEN[art]} „${name}“: Alias „${a}“ ungültig`);
    if (REG[art].has(a) || ALIAS[art].has(a)) throw new Error(`${ARTEN[art]}: Alias „${a}“ ist schon vergeben`);
    ALIAS[art].set(a, name);
  }
  return eintrag;
}

/** Ort (Set) registrieren. Siehe DREHBUCH.md, Abschnitt „Für Entwickler: Orte“. Pflicht: name, beschreibung, art ('aussen'|'innen'), spots, baue(ctx, optionen). */
export function registriereOrt(e) {
  if (e && e.art !== 'aussen' && e.art !== 'innen') throw new Error(`Ort „${e && e.name}“: „art“ muss 'aussen' oder 'innen' sein`);
  if (e && (typeof e.spots !== 'object' && typeof e.spots !== 'function')) throw new Error(`Ort „${e.name}“: „spots“ fehlt`);
  return registriere('orte', e, ['baue']);
}
/** Requisit (Prop). Pflicht: name, beschreibung, baue(ctx, optionen) → THREE.Object3D (Ursprung unten Mitte, vorne = +Z). */
export const registriereRequisit = (e) => registriere('requisiten', e, ['baue']);
/** Effekt. Pflicht: name, beschreibung, erzeuge(ctx, optionen) → { objekt, update(lokaleZeit, info) }. */
export const registriereEffekt = (e) => registriere('effekte', e, ['erzeuge']);
/** Aktion. Pflicht: name, beschreibung, art ('geste'|'zustand'), und pose() (Geste) bzw. plane() (Zustand). */
export function registriereAktion(e) {
  if (e && e.art !== 'geste' && e.art !== 'zustand') throw new Error(`Aktion „${e && e.name}“: „art“ muss 'geste' oder 'zustand' sein`);
  return registriere('aktionen', e, e && e.art === 'zustand' ? ['plane'] : ['pose']);
}
/** Gesichtsausdruck. Pflicht: name, beschreibung, werte (Gesichtsparameter, siehe gesicht.js). */
export function registriereAusdruck(e) {
  if (e && (typeof e.werte !== 'object' || e.werte === null)) throw new Error(`Ausdruck „${e.name}“: „werte“ fehlt`);
  return registriere('ausdruecke', e);
}
/** Frisur. Pflicht: name, beschreibung, baue(ctx, {farbe, kopf}) → Object3D relativ zur Kopfmitte. */
export const registriereFrisur = (e) => registriere('frisuren', e, ['baue']);
/** Accessoire (Brille, Mütze …). Pflicht: name, beschreibung, ort ('kopf'|'gesicht'|'koerper'), baue() oder gesicht(). */
export function registriereAccessoire(e) {
  if (e && !['kopf', 'gesicht', 'koerper'].includes(e.ort)) throw new Error(`Accessoire „${e && e.name}“: „ort“ muss 'kopf', 'gesicht' oder 'koerper' sein`);
  if (e && typeof e.baue !== 'function' && typeof e.zeichne !== 'function') throw new Error(`Accessoire „${e.name}“: baue() oder zeichne() fehlt`);
  return registriere('accessoires', e);
}
/** Motiv auf dem Oberteil. Pflicht: name, beschreibung, zeichne(ctx2d, breite, hoehe, farbe). */
export const registriereMotiv = (e) => registriere('motive', e, ['zeichne']);
/** Körperbau (z. B. 'mensch'; Tiere als Erweiterung). Pflicht: name, beschreibung, baue(ctx, aussehen) → Figur-Objekt (siehe figuren.js). */
export const registriereKoerper = (e) => registriere('koerper', e, ['baue']);
/** Kamera-Preset. Pflicht: name, beschreibung und standard {bildhoehe, …} oder berechne(info) (siehe kamera.js). */
export function registriereKameraPreset(e) {
  if (e && typeof e.berechne !== 'function' && (!e.standard || typeof e.standard.bildhoehe !== 'number')) {
    throw new Error(`Kamera-Preset „${e && e.name}“: „berechne“ oder „standard.bildhoehe“ fehlt`);
  }
  return registriere('kamera_presets', e);
}
/** Kamera-Bewegung. Pflicht: name, beschreibung, anwenden(param, u, staerke). */
export const registriereKameraBewegung = (e) => registriere('kamera_bewegungen', e, ['anwenden']);
/** Lichtstimmung. Pflicht: name, beschreibung, werte (siehe welt.js, STIMMUNG_STANDARD). */
export function registriereLicht(e) {
  if (e && (typeof e.werte !== 'object' || e.werte === null)) throw new Error(`Lichtstimmung „${e.name}“: „werte“ fehlt`);
  return registriere('licht', e);
}
/** Übergang zwischen Einstellungen. Pflicht: name, beschreibung, standard_dauer, overlay(t, dauer) oder ueberblenden: true. */
export const registriereUebergang = (e) => registriere('uebergaenge', e);

/** Eintrag holen (Aliase werden aufgelöst). */
export function hole(art, name) {
  if (!REG[art]) throw new Error(`Unbekannte Registry „${art}“`);
  if (typeof name !== 'string') return undefined;
  return REG[art].get(name) || REG[art].get(ALIAS[art].get(name));
}
/** Kanonischen Namen holen (Alias → Name), sonst undefined. */
export function kanonisch(art, name) {
  if (typeof name !== 'string') return undefined;
  if (REG[art].has(name)) return name;
  return ALIAS[art].get(name);
}
export function namen(art) { return [...REG[art].keys()].sort(); }
export function aliase(art) { return [...ALIAS[art].entries()].sort((a, b) => a[0].localeCompare(b[0])); }
export function eintraege(art) { return namen(art).map((n) => REG[art].get(n)); }

/** Spots eines Orts (bei Funktions-Spots mit Optionen ausgewertet). */
export function spotsVon(ort, optionen = {}) {
  const s = typeof ort.spots === 'function' ? ort.spots(optionen) : ort.spots;
  return s || {};
}
export function ansichtenVon(ort, optionen = {}) {
  const s = typeof ort.ansichten === 'function' ? ort.ansichten(optionen) : ort.ansichten;
  return s || {};
}
export function textflaechenVon(ort, optionen = {}) {
  const s = typeof ort.textflaechen === 'function' ? ort.textflaechen(optionen) : ort.textflaechen;
  return s || {};
}
