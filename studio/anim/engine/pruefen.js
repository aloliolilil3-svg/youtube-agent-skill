// Drehbuch prüfen und normalisieren: Schema (Felder, Typen, Namen), Anker → Sekunden,
// Bezüge (Figuren, Requisiten, Spots), Zeitachse (Szenen/Einstellungen in Reihenfolge),
// danach der Ablauf jeder Szene (Überschneidungen, Reichweiten …).
// Ergebnis: { fehler: [...], warnungen: [...], plan } – plan ist reines JSON für den Browser.
// Läuft in Node (render.cjs --pruefen) und im Browser.

import { hole, kanonisch, namen, spotsVon, ansichtenVon, textflaechenVon, ARTEN } from './registry.js';
import { pruefeWert, pruefeObjekt, mitStandards, vorschlag, liste } from './schema.js';
import { loeseAnker, hash32, zeitText } from './zeit.js';
import { hex, HAUT } from './farben.js';
import { zeileVon } from './json.js';
import { kompiliereSzene } from './ablauf.js';
import { planeZeitlupe } from './zeitlupe.js';
import { GRAD } from './pose.js';

export const FORMAT = 'rryum-drehbuch/1';
export const STANDARD_NACHLAUF = 0.6;
export const MIN_EINSTELLUNG = 0.3;
export const TEILE = ['kopf', 'gesicht', 'augen', 'brust', 'ruecken', 'hand_rechts', 'hand_links', 'fuesse', 'oben'];
const ID_MUSTER = '^[a-z][a-z0-9_]{0,23}$';
const ID_TEXT = 'IDs: Kleinbuchstaben a-z, Ziffern, _ (max. 24 Zeichen), beginnend mit einem Buchstaben – z. B. "mia", "opa_otto", "kuchen1".';

// ---------------------------------------------------------------- Schema des Drehbuchs
const ZEIT = { typ: 'zeit' };
const TEXT = { typ: 'text' };

function figurFelder(wert) {
  const k = hole('koerper', (wert && wert.koerper) || 'mensch');
  return { name: TEXT, koerper: { typ: 'name', art: 'koerper' }, notiz: TEXT, ...(k ? k.parameter || {} : {}) };
}
const FIGUR = { typ: 'objekt', felder: figurFelder, wo: 'einer Figur' };

const PLATZIERUNG = {
  typ: 'objekt', wo: 'der Platzierung einer Figur',
  felder: {
    spot: TEXT, pos: { typ: 'vec3' }, richtung: { typ: 'richtung' },
    haltung: { typ: 'wahl', werte: ['stehen', 'sitzen', 'liegen'] },
    ausdruck: { typ: 'name', art: 'ausdruecke' },
    blick: { typ: 'ziel' }, sichtbar: { typ: 'bool' }, notiz: TEXT,
  },
};

const ORT_OBJ = {
  typ: 'objekt', wo: '„ort“', pflicht: ['name'],
  felder: (w) => {
    const o = w && typeof w.name === 'string' ? hole('orte', w.name) : null;
    return { name: { typ: 'name', art: 'orte' }, ...(o ? o.parameter || {} : {}) };
  },
};
const ORT = { typ: 'eins_von', text: '„ort“ muss ein Ortsname ("wohnzimmer") oder ein Objekt {"name": "…", …} sein.', varianten: [
  { wenn: (w) => typeof w === 'string', spec: { typ: 'name', art: 'orte' } },
  { wenn: (w) => w && typeof w === 'object' && !Array.isArray(w), spec: ORT_OBJ },
] };

const LICHT = { typ: 'eins_von', text: '„licht“ muss ein Name ("goldene_stunde") oder {"stimmung": …, "wechsel": [...]} sein.', varianten: [
  { wenn: (w) => typeof w === 'string', spec: { typ: 'name', art: 'licht' } },
  { wenn: (w) => w && typeof w === 'object' && !Array.isArray(w), spec: { typ: 'objekt', wo: '„licht“', felder: {
    stimmung: { typ: 'name', art: 'licht' },
    wechsel: { typ: 'liste', element: { typ: 'objekt', wo: 'einem Lichtwechsel', pflicht: ['zu', 'von'], felder: { zu: { typ: 'name', art: 'licht' }, von: ZEIT, dauer: { typ: 'dauer', max: 30 } } } },
  } } },
] };

function requisitFelder(w) {
  const e = w && typeof w.typ === 'string' ? hole('requisiten', w.typ) : null;
  return {
    id: { typ: 'text', muster: ID_MUSTER, muster_text: ID_TEXT }, typ: { typ: 'name', art: 'requisiten' },
    spot: TEXT, pos: { typ: 'vec3' }, richtung: { typ: 'winkel' }, groesse: { typ: 'zahl', min: 0.05, max: 20 },
    an: TEXT, von: ZEIT, bis: ZEIT, notiz: TEXT,
    ...(e ? e.parameter || {} : {}),
  };
}
const REQUISIT = { typ: 'objekt', felder: requisitFelder, pflicht: ['id', 'typ'], wo: 'einem Requisit' };

const TEXT_EINTRAG = { typ: 'objekt', pflicht: ['flaeche', 'text'], wo: 'einem Text', felder: {
  flaeche: TEXT, text: { typ: 'text', max_laenge: 120 }, von: ZEIT, bis: ZEIT,
  farbe: { typ: 'farbe' }, hintergrund: { typ: 'farbe' }, schrift: { typ: 'wahl', werte: ['fredoka', 'lilita', 'hand'] }, notiz: TEXT,
} };

function aktionFelder(w) {
  const e = w && typeof w.was === 'string' ? hole('aktionen', w.was) : null;
  return {
    wer: { typ: 'text', muster: ID_MUSTER, muster_text: ID_TEXT }, was: { typ: 'name', art: 'aktionen' },
    von: ZEIT, bis: ZEIT, dauer: { typ: 'dauer', max: 120 }, ausdruck: { typ: 'name', art: 'ausdruecke' }, notiz: TEXT,
    ...(e ? e.parameter || {} : {}),
  };
}
const AKTION = { typ: 'objekt', felder: aktionFelder, pflicht: ['wer'], wo: 'einer Aktion' };

function effektFelder(w) {
  const e = w && typeof w.typ === 'string' ? hole('effekte', w.typ) : null;
  return {
    typ: { typ: 'name', art: 'effekte' }, id: TEXT, von: ZEIT, bis: ZEIT, dauer: { typ: 'dauer', max: 120 },
    an: { typ: 'ziel' }, pos: { typ: 'vec3' }, notiz: TEXT,
    ...(e ? e.parameter || {} : {}),
  };
}
const EFFEKT = { typ: 'objekt', felder: effektFelder, pflicht: ['typ'], wo: 'einem Effekt' };

const KAMERA_OBJ = { typ: 'objekt', wo: '„kamera“', felder: {
  preset: { typ: 'name', art: 'kamera_presets' }, ansicht: TEXT,
  ziel: { typ: 'ziel', mehrere: true }, ziel2: { typ: 'ziel' },
  winkel: { typ: 'winkel', min: -360, max: 360 }, hoehe: { typ: 'zahl', min: -5, max: 40 },
  abstand: { typ: 'zahl', min: 0.2, max: 6 }, bild_y: { typ: 'zahl', min: 0.15, max: 0.85 },
  bewegung: { typ: 'name', art: 'kamera_bewegungen' }, staerke: { typ: 'zahl', min: 0, max: 4 },
  folgen: { typ: 'bool' }, wackeln: { typ: 'zahl', min: 0, max: 1 }, freie_sicht: { typ: 'bool' },
  fov: { typ: 'zahl', min: 8, max: 110 }, unschaerfe: { typ: 'eins_von', text: '„unschaerfe“: true/false oder Stärke 0..1.', varianten: [
    { wenn: (w) => typeof w === 'boolean', spec: { typ: 'bool' } }, { wenn: (w) => typeof w === 'number', spec: { typ: 'zahl', min: 0, max: 1 } }] },
  pos: { typ: 'vec3' }, blick: { typ: 'ziel' }, pos_ende: { typ: 'vec3' }, blick_ende: { typ: 'ziel' },
  easing: { typ: 'wahl', werte: ['linear', 'rein', 'raus', 'reinraus', 'sanft'] },
  notiz: TEXT,
} };
const KAMERA = { typ: 'eins_von', text: '„kamera“ muss ein Preset-Name ("nah") oder ein Objekt {"preset": …} sein.', varianten: [
  { wenn: (w) => typeof w === 'string', spec: { typ: 'text' } },
  { wenn: (w) => w && typeof w === 'object' && !Array.isArray(w), spec: KAMERA_OBJ },
] };

const UEBERGANG = { typ: 'eins_von', text: '„uebergang“ muss ein Name ("weissblitz") oder {"art": …, "dauer": …} sein.', varianten: [
  { wenn: (w) => typeof w === 'string', spec: { typ: 'name', art: 'uebergaenge' } },
  { wenn: (w) => w && typeof w === 'object' && !Array.isArray(w), spec: { typ: 'objekt', pflicht: ['art'], wo: '„uebergang“', felder: { art: { typ: 'name', art: 'uebergaenge' }, dauer: { typ: 'dauer', max: 3 } } } },
] };

const ZEITLUPE = { typ: 'eins_von', text: '„zeitlupe“ muss true oder {"bei": "S12~fängt", "dauer": 1.2, "tempo": 0.3} sein.', varianten: [
  { wenn: (w) => typeof w === 'boolean', spec: { typ: 'bool' } },
  { wenn: (w) => w && typeof w === 'object' && !Array.isArray(w), spec: { typ: 'objekt', wo: '„zeitlupe“', felder: {
    bei: ZEIT, dauer: { typ: 'dauer', min: 0.4, max: 3 }, tempo: { typ: 'zahl', min: 0.1, max: 0.8 }, notiz: TEXT } } },
] };

const EINSTELLUNG = { typ: 'objekt', wo: 'einer Einstellung', pflicht: ['kamera'], felder: {
  von: ZEIT, kamera: KAMERA, uebergang: UEBERGANG, zeitlupe: ZEITLUPE, notiz: TEXT,
} };

const SZENE = { typ: 'objekt', wo: 'einer Szene', pflicht: ['ort', 'einstellungen'], felder: {
  id: TEXT, von: ZEIT, ort: ORT, licht: LICHT,
  figuren: { typ: 'woerterbuch', schluessel_muster: ID_MUSTER, schluessel_text: ID_TEXT, wert: PLATZIERUNG },
  requisiten: { typ: 'liste', element: REQUISIT },
  texte: { typ: 'liste', element: TEXT_EINTRAG },
  aktionen: { typ: 'liste', element: AKTION },
  effekte: { typ: 'liste', element: EFFEKT },
  einstellungen: { typ: 'liste', element: EINSTELLUNG, min: 1 },
  notiz: TEXT,
} };

export const DREHBUCH_SCHEMA = { typ: 'objekt', wo: 'der obersten Ebene', pflicht: ['figuren', 'szenen'], felder: {
  format: { typ: 'wahl', werte: [FORMAT] }, titel: TEXT, geschichte: TEXT, sprechtext: TEXT,
  zufall: { typ: 'ganzzahl', min: 0, max: 4294967295 },
  figuren: { typ: 'woerterbuch', schluessel_muster: ID_MUSTER, schluessel_text: ID_TEXT, wert: FIGUR },
  szenen: { typ: 'liste', element: SZENE, min: 1 },
  ende: { typ: 'objekt', wo: '„ende“', felder: { uebergang: { typ: 'name', art: 'uebergaenge' }, dauer: { typ: 'dauer', max: 3 } } },
  notizen: { typ: 'beliebig' },
} };

// ---------------------------------------------------------------- Meldungen
function ortText(pfad, db, nrVon) {
  const teile = pfad.split('.');
  const out = [];
  let i = 0;
  if (teile[0] === 'szenen' && teile.length > 1) {
    const si = +teile[1];
    const s = db.szenen && db.szenen[si];
    out.push(`Szene ${si + 1}${s && s.id ? ` „${s.id}“` : ''}`);
    i = 2;
    if (teile[2] === 'einstellungen' && teile.length > 3) {
      const ei = +teile[3];
      const nr = nrVon ? nrVon(si, ei) : null;
      out.push(`Einstellung ${ei + 1}${nr ? ` (Nr. ${nr})` : ''}`);
      i = 4;
    } else if (['aktionen', 'effekte', 'requisiten', 'texte'].includes(teile[2]) && teile.length > 3) {
      const ai = +teile[3];
      const e = s && s[teile[2]] && s[teile[2]][ai];
      const name = { aktionen: 'Aktion', effekte: 'Effekt', requisiten: 'Requisit', texte: 'Text' }[teile[2]];
      let zusatz = '';
      if (e && teile[2] === 'aktionen') zusatz = ` (${e.wer || '?'}${e.was ? ': ' + e.was : e.ausdruck ? ': ausdruck ' + e.ausdruck : ''})`;
      if (e && teile[2] === 'effekte') zusatz = e.typ ? ` (${e.typ})` : '';
      if (e && teile[2] === 'requisiten') zusatz = e.id ? ` („${e.id}“)` : '';
      out.push(`${name} ${ai + 1}${zusatz}`);
      i = 4;
    } else if (teile[2] === 'figuren' && teile.length > 3) {
      out.push(`Figur „${teile[3]}“`);
      i = 4;
    }
  } else if (teile[0] === 'figuren' && teile.length > 1) {
    out.push(`Besetzung „${teile[1]}“`);
    i = 2;
  }
  const rest = teile.slice(i).join('.');
  if (rest) out.push(rest);
  return out.join(' › ') || 'Drehbuch';
}

export function formatiere(m) {
  return `${m.zeile ? `Zeile ${m.zeile}` : 'Drehbuch'} · ${m.ort}: ${m.text}`;
}

// ---------------------------------------------------------------- Hauptfunktion
export function pruefeDrehbuch(db, { zeilen = null, zeiten, nachlauf = STANDARD_NACHLAUF, name = '' } = {}) {
  const fehler = [], warnungen = [];
  const nrTabelle = [];
  const nrVon = (si, ei) => (nrTabelle[si] ? nrTabelle[si][ei] : null);
  if (db && Array.isArray(db.szenen)) {
    let n = 0;
    db.szenen.forEach((s, si) => { nrTabelle[si] = []; (s && Array.isArray(s.einstellungen) ? s.einstellungen : []).forEach((_, ei) => { nrTabelle[si][ei] = ++n; }); });
  }
  const melde = (liste) => (pfad, text) => {
    const zeile = zeileVon(zeilen, pfad);
    const m = { pfad, zeile, ort: ortText(pfad, db || {}, nrVon), text };
    if (!liste.some((x) => x.pfad === m.pfad && x.text === m.text)) liste.push(m);
  };
  const F = melde(fehler), W = melde(warnungen);
  const k = { fehler: F, warnung: W };
  const ergebnis = () => ({ fehler, warnungen, plan: fehler.length ? null : plan });
  let plan = null;

  // 1) Struktur
  pruefeObjekt(DREHBUCH_SCHEMA, db, '', k);
  if (fehler.length) return ergebnis();

  // 2) Zeiten
  const filmDauer = Math.round((zeiten.dauer + nachlauf) * 1000) / 1000;
  const zeit = (wert, pfad) => {
    try { return loeseAnker(wert, zeiten); } catch (e) { F(pfad, e.message); return null; }
  };

  // 3) Besetzung
  const besetzung = {};
  for (const [id, f] of Object.entries(db.figuren)) {
    const kname = kanonisch('koerper', f.koerper || 'mensch');
    const ke = hole('koerper', kname);
    const p = mitStandards(ke.parameter || {}, f);
    farbenNormalisieren(ke.parameter || {}, p);
    besetzung[id] = { ...p, koerper: kname, name: f.name || id };
  }

  // 4) Szenen
  const szenen = [];
  const einstellungen = [];
  let nr = 0;
  db.szenen.forEach((s, si) => {
    const P = `szenen.${si}`;
    let von = s.von === undefined ? (si === 0 ? 0 : null) : zeit(s.von, `${P}.von`);
    if (s.von === undefined && si > 0) F(P, 'Pflichtfeld „von“ fehlt (jede Szene außer der ersten braucht einen Startzeitpunkt).');
    if (si === 0 && von != null && von > 0.05) F(`${P}.von`, `Die erste Szene muss bei 0 beginnen (hier ${zeitText(von)}) – sonst ist der Anfang schwarz.`);
    if (si === 0 && von != null) von = 0;
    const ortName = typeof s.ort === 'string' ? s.ort : s.ort.name;
    const ort = hole('orte', ortName);
    const ortOpt = typeof s.ort === 'object' ? (({ name: _n, ...r }) => r)(s.ort) : {};
    const optionen = mitStandards(ort.parameter || {}, ortOpt);
    farbenNormalisieren(ort.parameter || {}, optionen);
    const spots = spotsVon(ort, optionen);
    const ansichten = ansichtenVon(ort, optionen);
    const flaechen = textflaechenVon(ort, optionen);
    szenen.push({
      index: si, id: s.id || `szene${si + 1}`, von, bis: null, pfad: P,
      ort: { name: kanonisch('orte', ortName), optionen },
      _roh: s, _spots: spots, _ansichten: ansichten, _flaechen: flaechen,
    });
  });
  if (fehler.length) return ergebnis();
  for (let i = 0; i < szenen.length; i++) {
    const s = szenen[i];
    s.bis = i + 1 < szenen.length ? szenen[i + 1].von : filmDauer;
    if (s.von >= filmDauer - 0.05) F(`${s.pfad}.von`, `Szene beginnt bei ${zeitText(s.von)}, der Film ist aber nur ${zeitText(filmDauer)} lang (Sprache ${zeitText(zeiten.dauer)} + Nachlauf ${nachlauf} s).`);
    if (s.bis - s.von < MIN_EINSTELLUNG) F(`${s.pfad}.von`, `Szene ist nur ${zeitText(Math.max(0, s.bis - s.von))} lang (die Szenen müssen zeitlich aufeinander folgen, mindestens ${MIN_EINSTELLUNG} s).`);
  }
  if (fehler.length) return ergebnis();

  for (const s of szenen) {
    const roh = s._roh;
    const P = s.pfad;
    const ort = hole('orte', s.ort.name);
    // Licht
    let lichtName = ort.standard_licht || 'goldene_stunde';
    const wechsel = [];
    if (typeof roh.licht === 'string') lichtName = roh.licht;
    else if (roh.licht) {
      if (roh.licht.stimmung) lichtName = roh.licht.stimmung;
      (roh.licht.wechsel || []).forEach((w, wi) => {
        const t = zeit(w.von, `${P}.licht.wechsel.${wi}.von`);
        if (t != null && (t < s.von || t >= s.bis)) W(`${P}.licht.wechsel.${wi}.von`, `Lichtwechsel bei ${zeitText(t)} liegt außerhalb der Szene (${zeitText(s.von)}–${zeitText(s.bis)}).`);
        wechsel.push({ zu: kanonisch('licht', w.zu), von: t ?? s.von, dauer: w.dauer ?? 2 });
      });
    }
    s.licht = { stimmung: kanonisch('licht', lichtName), wechsel };

    // Requisiten (vor den Figuren, damit Bezüge geprüft werden können)
    const reqIds = new Set();
    s.requisiten = [];
    (roh.requisiten || []).forEach((r, ri) => {
      const RP = `${P}.requisiten.${ri}`;
      if (reqIds.has(r.id)) F(`${RP}.id`, `Requisit-ID „${r.id}“ gibt es in dieser Szene zweimal.`);
      if (db.figuren[r.id]) F(`${RP}.id`, `Requisit-ID „${r.id}“ ist schon der Name einer Figur – bitte eindeutig benennen.`);
      if (s._spots[r.id]) F(`${RP}.id`, `Requisit-ID „${r.id}“ ist schon ein Spot dieses Orts – bitte eindeutig benennen.`);
      reqIds.add(r.id);
      const e = hole('requisiten', r.typ);
      const { id, typ, spot, pos, richtung, groesse, an, von, bis, notiz: _no, ...rest } = r;
      const params = mitStandards(e.parameter || {}, rest);
      farbenNormalisieren(e.parameter || {}, params);
      let p = pos ? pos.slice() : null;
      let rr = richtung ?? 0;
      if (spot != null) {
        const sp = s._spots[spot];
        if (!sp) F(`${RP}.spot`, `Spot „${spot}“ gibt es im Ort „${s.ort.name}“ nicht. Spots: ${liste(Object.keys(s._spots))}.${vorschlag(spot, Object.keys(s._spots))}`);
        else { p = [sp.pos[0], sp.pos[1] || 0, sp.pos[2]]; if (richtung == null && sp.richtung != null) rr = sp.richtung; }
      }
      let anObj = null;
      if (an != null) {
        const m = /^([a-z][a-z0-9_]*)\.(hand_rechts|hand_links|haende|kopf|fuesse)$/.exec(an);
        if (!m) F(`${RP}.an`, `„an“ muss "figur.hand_rechts", "figur.hand_links", "figur.haende", "figur.kopf" oder "figur.fuesse" sein (z. B. "mia.hand_rechts").`);
        else if (!roh.figuren || !roh.figuren[m[1]]) F(`${RP}.an`, `Figur „${m[1]}“ ist nicht in dieser Szene (unter "figuren" der Szene eintragen).`);
        else anObj = { figur: m[1], hand: m[2] === 'hand_rechts' ? 'rechts' : m[2] === 'hand_links' ? 'links' : m[2] === 'haende' ? 'beide' : m[2] };
      }
      if (!p && !anObj) F(RP, 'Requisit braucht „spot“, „pos“ oder „an“ (z. B. "an": "mia.hand_rechts").');
      const t0 = von != null ? zeit(von, `${RP}.von`) : null;
      const t1 = bis != null ? zeit(bis, `${RP}.bis`) : null;
      s.requisiten.push({ id, typ: kanonisch('requisiten', typ), pos: p || [0, 0, 0], richtung: rr, groesse: groesse ?? 1, an: anObj, von: t0, bis: t1, params, pfad: RP });
    });

    // Figuren der Szene
    s.figuren = {};
    const figIds = new Set(Object.keys(roh.figuren || {}));
    for (const [fid, pl] of Object.entries(roh.figuren || {})) {
      const FP = `${P}.figuren.${fid}`;
      if (!db.figuren[fid]) { F(FP, `Figur „${fid}“ steht nicht in der Besetzung (oberstes "figuren").${vorschlag(fid, Object.keys(db.figuren))}`); continue; }
      let pos = null, richtung = null, haltung = pl.haltung || null, hoehe = 0;
      if (pl.spot != null) {
        const sp = s._spots[pl.spot];
        if (!sp) F(`${FP}.spot`, `Spot „${pl.spot}“ gibt es im Ort „${s.ort.name}“ nicht. Spots: ${liste(Object.keys(s._spots))}.${vorschlag(pl.spot, Object.keys(s._spots))}`);
        else {
          pos = [sp.pos[0], sp.pos[1] || 0, sp.pos[2]];
          if (sp.richtung != null) richtung = sp.richtung * GRAD;
          if (!haltung && (sp.art === 'sitzen' || sp.art === 'liegen')) haltung = sp.art;
          hoehe = sp.hoehe ?? (sp.pos[1] || 0);
        }
      } else if (pl.pos) { pos = pl.pos.slice(); hoehe = pos[1] || 0; }
      else F(FP, 'Platzierung braucht „spot“ (Name aus dem Ort) oder „pos“ [x, y, z].');
      haltung = haltung || 'stehen';
      s.figuren[fid] = {
        start: {
          x: pos ? pos[0] : 0, y: haltung === 'stehen' && pos ? pos[1] || 0 : 0, z: pos ? pos[2] : 0,
          richtung: richtung ?? 0, haltung, sitz_hoehe: hoehe, liege_hoehe: hoehe, liege_art: 'ruecken',
          sichtbar: pl.sichtbar !== false, skala: 1, haende: { rechts: null, links: null },
        },
        _richtungRoh: pl.richtung,
        ausdruck: pl.ausdruck ? kanonisch('ausdruecke', pl.ausdruck) : 'neutral',
        blick: pl.blick == null ? 'vorne' : pl.blick,
        pfad: FP,
      };
    }
    // Bezüge prüfen
    const bezug = (ref, pfad, { kamera = true, teile = true } = {}) => {
      if (ref == null) return true;
      if (Array.isArray(ref)) {
        if (ref.length === 3 && ref.every((x) => typeof x === 'number')) return true;
        return ref.every((r, i) => bezug(r, `${pfad}.${i}`, { kamera: false, teile: false }));
      }
      if (ref === 'kamera') { if (!kamera) F(pfad, '"kamera" ist hier nicht erlaubt.'); return kamera; }
      if (ref === 'vorne') return true;
      const [kopf, teil, zuviel] = ref.split('.');
      if (zuviel !== undefined) { F(pfad, `Ziel „${ref}“ ungültig (höchstens ein Punkt: "mia.kopf").`); return false; }
      if (figIds.has(kopf)) {
        if (teil != null && !TEILE.includes(teil)) { F(pfad, `„${teil}“ ist kein Körperteil. Erlaubt: ${TEILE.join(', ')}.${vorschlag(teil, TEILE)}`); return false; }
        if (teil != null && !teile) { F(pfad, `Hier nur die Figur „${kopf}“ ohne Körperteil angeben.`); return false; }
        return true;
      }
      if (teil == null && reqIds.has(kopf)) return true;
      if (teil == null && s._spots[kopf]) return true;
      if (db.figuren[kopf]) { F(pfad, `Figur „${kopf}“ ist nicht in dieser Szene (unter "figuren" der Szene eintragen).`); return false; }
      const kand = [...figIds, ...reqIds, ...Object.keys(s._spots)];
      F(pfad, `Ziel „${ref}“ unbekannt – weder Figur dieser Szene, Requisit noch Spot von „${s.ort.name}“.${vorschlag(kopf, kand)} Spots: ${liste(Object.keys(s._spots), 25)}.`);
      return false;
    };
    for (const [fid, f] of Object.entries(s.figuren)) {
      if (f.blick !== 'vorne') bezug(f.blick, `${f.pfad}.blick`);
      const r = f._richtungRoh;
      if (typeof r === 'number') f.start.richtung = r * GRAD;
      else if (r === 'kamera') f.start.richtung = 0;
      else if (typeof r === 'string' && bezug(r, `${f.pfad}.richtung`, { kamera: true })) {
        const q = statischerPunkt(r, s, fid);
        if (q && Math.hypot(q[0] - f.start.x, q[2] - f.start.z) > 0.01) f.start.richtung = Math.atan2(q[0] - f.start.x, q[2] - f.start.z);
      }
      delete f._richtungRoh;
    }

    // Texte
    s.texte = [];
    (roh.texte || []).forEach((t, ti) => {
      const TP = `${P}.texte.${ti}`;
      if (!s._flaechen[t.flaeche]) F(`${TP}.flaeche`, `Textfläche „${t.flaeche}“ gibt es im Ort „${s.ort.name}“ nicht. Textflächen: ${liste(Object.keys(s._flaechen)) || 'keine'}.${vorschlag(t.flaeche, Object.keys(s._flaechen))}`);
      s.texte.push({
        flaeche: t.flaeche, text: t.text,
        von: t.von != null ? zeit(t.von, `${TP}.von`) : null, bis: t.bis != null ? zeit(t.bis, `${TP}.bis`) : null,
        farbe: t.farbe ? hex(t.farbe) : null, hintergrund: t.hintergrund ? hex(t.hintergrund) : null, schrift: t.schrift || null,
      });
    });

    // Aktionen
    s.aktionen = [];
    (roh.aktionen || []).forEach((a, ai) => {
      const AP = `${P}.aktionen.${ai}`;
      if (!a.was && !a.ausdruck) { F(AP, 'Aktion braucht „was“ (z. B. "winken") oder „ausdruck“.'); return; }
      if (!figIds.has(a.wer)) {
        if (reqIds.has(a.wer)) F(`${AP}.wer`, `„${a.wer}“ ist ein Requisit – Aktionen gibt es nur für Figuren (Requisiten bewegen sich mit Effekten oder in der Hand).`);
        else F(`${AP}.wer`, `„${a.wer}“ ist keine Figur dieser Szene.${vorschlag(a.wer, [...figIds])} Figuren hier: ${[...figIds].join(', ') || 'keine'}.`);
        return;
      }
      const von = a.von != null ? zeit(a.von, `${AP}.von`) : s.von;
      let dauer = null;
      if (a.bis != null && a.dauer != null) F(AP, 'Entweder „bis“ oder „dauer“ angeben, nicht beides.');
      if (a.bis != null) { const b = zeit(a.bis, `${AP}.bis`); if (b != null && von != null) { dauer = b - von; if (dauer <= 0) F(`${AP}.bis`, `„bis“ (${zeitText(b)}) liegt nicht nach „von“ (${zeitText(von)}).`); } }
      if (a.dauer != null) dauer = a.dauer;
      if (von != null && (von < s.von - 0.001 || von >= s.bis)) F(`${AP}.von`, `Aktion beginnt bei ${zeitText(von)} – außerhalb ihrer Szene (${zeitText(s.von)}–${zeitText(s.bis)}).`);
      let was = null, params = {};
      if (a.was) {
        was = kanonisch('aktionen', a.was);
        const e = hole('aktionen', was);
        const { wer: _w, was: _x, von: _v, bis: _b, dauer: _d, ausdruck: _a, notiz: _n, ...rest } = a;
        for (const [pn, spec] of Object.entries(e.parameter || {})) {
          if (spec.pflicht && rest[pn] === undefined) F(AP, `„${e.name}“ braucht „${pn}“${spec.beschreibung ? ` (${spec.beschreibung})` : ''}.`);
          if (rest[pn] !== undefined && (spec.typ === 'ziel' || spec.typ === 'richtung') && typeof rest[pn] === 'string' && !(spec.typ === 'richtung' && rest[pn] === 'kamera')) bezug(rest[pn], `${AP}.${pn}`, { kamera: e.name === 'anschauen' || spec.typ === 'richtung' });
          if (rest[pn] !== undefined && spec.typ === 'liste' && spec.element && spec.element.typ === 'ziel') rest[pn].forEach((x, xi) => { if (typeof x === 'string') bezug(x, `${AP}.${pn}.${xi}`, { kamera: false }); });
        }
        params = mitStandards(e.parameter || {}, rest);
        farbenNormalisieren(e.parameter || {}, params);
      }
      if (von == null) return;
      s.aktionen.push({ wer: a.wer, was, von, dauer, params, ausdruck: a.ausdruck ? kanonisch('ausdruecke', a.ausdruck) : null, pfad: AP });
    });

    // Effekte
    s.effekte = [];
    (roh.effekte || []).forEach((ef, ei) => {
      const EP = `${P}.effekte.${ei}`;
      const e = hole('effekte', ef.typ);
      const von = ef.von != null ? zeit(ef.von, `${EP}.von`) : s.von;
      let bis = null;
      if (ef.bis != null && ef.dauer != null) F(EP, 'Entweder „bis“ oder „dauer“ angeben, nicht beides.');
      if (ef.bis != null) bis = zeit(ef.bis, `${EP}.bis`);
      if (ef.dauer != null && von != null) bis = von + ef.dauer;
      if (bis == null && von != null) bis = von + (e.standard_dauer ?? 1.5);
      if (von != null && (von < s.von - 0.001 || von >= s.bis)) F(`${EP}.von`, `Effekt beginnt bei ${zeitText(von)} – außerhalb seiner Szene (${zeitText(s.von)}–${zeitText(s.bis)}).`);
      if (von != null && bis != null && bis <= von) F(EP, 'Effekt endet nicht nach seinem Beginn.');
      else if (von != null && bis != null && (ef.bis != null || ef.dauer != null) && bis > s.bis + 0.05) W(EP, `Effekt läuft bis ${zeitText(bis)}, die Szene endet aber bei ${zeitText(s.bis)} – er wird abgeschnitten.`);
      if (ef.an != null) bezug(ef.an, `${EP}.an`, { kamera: false });
      if (e.braucht_ort && ef.an == null && ef.pos == null && !e.ohne_ort_ok) F(EP, `Effekt „${e.name}“ braucht „an“ (Figur/Requisit/Spot) oder „pos“.`);
      const { typ: _t, id: _i, von: _v, bis: _b, dauer: _d, an, pos, notiz: _n, ...rest } = ef;
      // Parameter des Effekts schon hier prüfen (wie bei Aktionen) – sonst scheitert erst das Rendern:
      // Pflichtfelder, Ziele (Figur/Requisit/Spot) und Requisit-IDs (Parameter „requisit“ bzw. „requisiten“).
      for (const [pn, spec] of Object.entries(e.parameter || {})) {
        const wert = rest[pn];
        if (wert === undefined) {
          if (spec.pflicht) F(EP, `„${e.name}“ braucht „${pn}“${spec.beschreibung ? ` (${spec.beschreibung})` : ''}.`);
          continue;
        }
        if (spec.typ === 'ziel' && typeof wert === 'string') bezug(wert, `${EP}.${pn}`, { kamera: false });
        const ids = pn === 'requisit' && typeof wert === 'string' ? [[wert, `${EP}.${pn}`]]
          : pn === 'requisiten' && Array.isArray(wert) ? wert.map((x, xi) => [x, `${EP}.${pn}.${xi}`]) : [];
        for (const [rid, rpfad] of ids) {
          if (typeof rid === 'string' && !reqIds.has(rid)) F(rpfad, `Requisit „${rid}“ gibt es in dieser Szene nicht (unter "requisiten" der Szene anlegen).${vorschlag(rid, [...reqIds])} Requisiten hier: ${[...reqIds].join(', ') || 'keine'}.`);
        }
      }
      const params = mitStandards(e.parameter || {}, rest);
      farbenNormalisieren(e.parameter || {}, params);
      s.effekte.push({ typ: kanonisch('effekte', ef.typ), id: ef.id || null, von, bis, an: an ?? null, pos: pos || null, params, pfad: EP });
    });

    // Einstellungen
    s.einstellungen = [];
    roh.einstellungen.forEach((e, ei) => {
      const EP = `${P}.einstellungen.${ei}`;
      nr += 1;
      let von = e.von != null ? zeit(e.von, `${EP}.von`) : (ei === 0 ? s.von : null);
      if (e.von == null && ei > 0) F(EP, 'Pflichtfeld „von“ fehlt (nur die erste Einstellung einer Szene darf es weglassen).');
      if (ei === 0 && von != null && Math.abs(von - s.von) > 0.05) F(`${EP}.von`, `Die erste Einstellung muss mit der Szene beginnen (${zeitText(s.von)}), nicht bei ${zeitText(von)} – „von“ weglassen.`);
      if (ei === 0 && von != null) von = s.von;
      const kamera = normKamera(e.kamera, `${EP}.kamera`, s, F, bezug, W);
      let ueb = { art: 'schnitt', dauer: 0 };
      if (e.uebergang != null) {
        const art = kanonisch('uebergaenge', typeof e.uebergang === 'string' ? e.uebergang : e.uebergang.art);
        const ue = hole('uebergaenge', art);
        ueb = { art, dauer: (typeof e.uebergang === 'object' && e.uebergang.dauer) || ue.standard_dauer || 0 };
        if (nr === 1 && art !== 'schnitt') W(`${EP}.uebergang`, 'Die allererste Einstellung braucht keinen Übergang – der Hook soll ab dem ersten Bild wirken.');
      }
      let zeitlupe = null;
      if (e.zeitlupe) {
        const z = e.zeitlupe === true ? {} : e.zeitlupe;
        zeitlupe = { bei: z.bei != null ? zeit(z.bei, `${EP}.zeitlupe.bei`) : null, dauer: z.dauer, tempo: z.tempo };
      }
      s.einstellungen.push({ nr, von, bis: null, kamera, uebergang: ueb, pfad: EP, ...(zeitlupe ? { zeitlupe } : {}) });
    });
  }
  if (fehler.length) return ergebnis();

  // 5) Zeitachse der Einstellungen
  for (const s of szenen) {
    const E = s.einstellungen;
    for (let i = 0; i < E.length; i++) {
      const e = E[i];
      e.bis = i + 1 < E.length ? E[i + 1].von : s.bis;
      if (e.von < s.von - 0.001 || e.von >= s.bis) F(`${e.pfad}.von`, `Einstellung beginnt bei ${zeitText(e.von)} – außerhalb ihrer Szene (${zeitText(s.von)}–${zeitText(s.bis)}).`);
      else if (e.bis - e.von < MIN_EINSTELLUNG - 1e-6) F(`${e.pfad}.von`, `Einstellung ist nur ${zeitText(Math.max(0, e.bis - e.von))} lang (mindestens ${MIN_EINSTELLUNG} s; Einstellungen müssen zeitlich aufeinander folgen).`);
      else if (e.bis - e.von > 4.0 + 1e-6) W(`${e.pfad}.von`, `Einstellung dauert ${zeitText(e.bis - e.von)} – länger als 4 s. Faustregel: alle 1,5–3 s ein neuer Blickwinkel (Schnitt am Satzende).`);
      einstellungen.push({ nr: e.nr, szene: s.index, von: e.von, bis: e.bis });
      if (e.zeitlupe && e.bis - e.von >= MIN_EINSTELLUNG - 1e-6) {
        const z = e.zeitlupe, ZP = `${e.pfad}.zeitlupe`;
        const bei = z.bei ?? (e.von + e.bis) / 2;
        if (bei < e.von - 1e-6 || bei > e.bis + 1e-6) {
          F(ZP, `Die Zeitlupe liegt bei ${zeitText(bei)} – außerhalb ihrer Einstellung (${zeitText(e.von)}–${zeitText(e.bis)}).`);
          delete e.zeitlupe;
          continue;
        }
        e.zeitlupe = planeZeitlupe({ bei, dauer: z.dauer, tempo: z.tempo }, e.von, e.bis);
        const sprung = Math.max(e.zeitlupe.sprung_vor, e.zeitlupe.sprung_nach);
        if (sprung > 0.4) W(ZP, `Die Einstellung ist zu kurz für diese Zeitlupe: Am Schnitt springt die Welt um ${zeitText(sprung)}. Einstellung länger machen, „dauer“ kürzer oder „bei“ weiter in die Mitte legen.`);
      }
    }
  }
  const zeitlupen = szenen.flatMap((s) => s.einstellungen).filter((e) => e.zeitlupe);
  if (zeitlupen.length > 3) W(zeitlupen[3].pfad, `${zeitlupen.length} Zeitlupen – höchstens 3 pro Video, nur für die größten Momente (sonst nutzt sich der Effekt ab).`);
  const blitze = szenen.flatMap((s) => s.einstellungen).filter((e) => ['weissblitz', 'weissblende'].includes(e.uebergang.art));
  if (blitze.length > 4) W(blitze[4].pfad, `${blitze.length} weiße Blitze/Blenden – höchstens 4 pro Video, nur für Wunder-Momente (sonst nutzt sich der Effekt ab).`);
  if (einstellungen.length && einstellungen[0].bis - einstellungen[0].von > 2.6) {
    W(szenen[0].einstellungen[0].pfad, `Die erste Einstellung dauert ${zeitText(einstellungen[0].bis - einstellungen[0].von)} – der Hook wirkt stärker mit einem Schnitt nach 1–2 s.`);
  }
  if (fehler.length) return ergebnis();

  // 6) Ablauf jeder Szene (Wege, Überschneidungen, Reichweiten)
  const seed = db.zufall ?? hash32(db.titel || name || 'rryum');
  for (const s of szenen) {
    const meld = (stufe, pfad, text) => (stufe === 'fehler' ? F : W)(pfad, text);
    try {
      kompiliereSzene(s, besetzung, seed, meld);
    } catch (e) {
      F(s.pfad, `Ablauf der Szene konnte nicht berechnet werden: ${e.message}`);
    }
    for (const a of s.aktionen) {
      const e = a.was ? hole('aktionen', a.was) : null;
      const ende = a.von + (a.dauer ?? (e && e.standard_dauer) ?? 0);
      if (e && a.dauer != null && ende > s.bis + 0.05) W(a.pfad, `Aktion läuft bis ${zeitText(ende)}, die Szene endet aber bei ${zeitText(s.bis)} – sie wird abgeschnitten.`);
    }
  }

  // Übrige Warnungen
  if (!db.titel) W('', 'Kein „titel“ angegeben (hilft beim Wiederfinden).');
  const ende = db.ende ? { uebergang: kanonisch('uebergaenge', db.ende.uebergang || 'schnitt'), dauer: db.ende.dauer ?? 0.6 } : { uebergang: 'schnitt', dauer: 0 };

  plan = {
    format: FORMAT, titel: db.titel || name || '', seed, nachlauf, sprechdauer: zeiten.dauer, dauer: filmDauer,
    zeiten: { saetze: zeiten.saetze.map((x, i) => ({ nr: i + 1, text: x.text || '', start: x.start, ende: x.ende })), dauer: zeiten.dauer, geschaetzt: !!zeiten.geschaetzt },
    figuren: besetzung,
    szenen: szenen.map((s) => ({
      index: s.index, id: s.id, von: s.von, bis: s.bis, ort: s.ort, licht: s.licht,
      figuren: Object.fromEntries(Object.entries(s.figuren).map(([id, f]) => [id, { start: f.start, ausdruck: f.ausdruck, blick: f.blick }])),
      requisiten: s.requisiten, texte: s.texte, aktionen: s.aktionen, effekte: s.effekte, einstellungen: s.einstellungen,
    })),
    einstellungen, ende,
  };
  return ergebnis();
}

function farbenNormalisieren(parameter, werte) {
  for (const [n, spec] of Object.entries(parameter)) {
    if (werte[n] === undefined) continue;
    if (spec.typ === 'farbe') werte[n] = hex(werte[n], '#ff00ff', spec.haut ? HAUT : {});
    if (spec.typ === 'farben' && Array.isArray(werte[n])) werte[n] = werte[n].map((w) => hex(w));
    if (spec.typ === 'liste' && spec.element && spec.element.typ === 'objekt' && Array.isArray(werte[n])) {
      werte[n] = werte[n].map((o) => { if (o && typeof o === 'object') { const c = { ...o }; farbenNormalisieren(spec.element.felder || {}, c); return c; } return o; });
    }
  }
}

function statischerPunkt(ref, s, ausser) {
  if (Array.isArray(ref)) return ref;
  const [kopf] = ref.split('.');
  if (kopf !== ausser && s.figuren[kopf]) return [s.figuren[kopf].start.x, 0, s.figuren[kopf].start.z];
  const r = s.requisiten.find((x) => x.id === kopf);
  if (r) return r.pos;
  if (s._spots[kopf]) return s._spots[kopf].pos;
  return null;
}

function normKamera(k, pfad, s, F, bezug, W = () => {}) {
  let o = k;
  if (typeof k === 'string') {
    if (hole('kamera_presets', k)) o = { preset: k };
    else if (s._ansichten[k]) o = { ansicht: k };
    else {
      F(pfad, `„${k}“ ist weder Kamera-Preset noch Ansicht des Orts. Presets: ${liste(namen('kamera_presets'))}; Ansichten: ${liste(Object.keys(s._ansichten)) || 'keine'}.${vorschlag(k, [...namen('kamera_presets'), ...Object.keys(s._ansichten)])}`);
      return { preset: 'halbtotale' };
    }
  }
  const arten = ['preset', 'ansicht', 'pos'].filter((x) => o[x] != null);
  if (arten.length !== 1) {
    F(pfad, arten.length ? `Nur eines von „preset“, „ansicht“ oder „pos“ angeben (gefunden: ${arten.join(', ')}).` : 'Kamera braucht „preset“ (z. B. "nah"), „ansicht“ (des Orts) oder „pos“ [x, y, z].');
    return { preset: 'halbtotale' };
  }
  const out = { ...o };
  if (o.preset) out.preset = kanonisch('kamera_presets', o.preset);
  if (o.bewegung) out.bewegung = kanonisch('kamera_bewegungen', o.bewegung);
  if (o.ansicht != null && !s._ansichten[o.ansicht]) F(`${pfad}.ansicht`, `Ansicht „${o.ansicht}“ gibt es im Ort „${s.ort.name}“ nicht. Ansichten: ${liste(Object.keys(s._ansichten)) || 'keine'}.${vorschlag(o.ansicht, Object.keys(s._ansichten))}`);
  if (o.ziel != null) bezug(o.ziel, `${pfad}.ziel`, { kamera: false });
  if (o.ziel2 != null) bezug(o.ziel2, `${pfad}.ziel2`, { kamera: false });
  if (o.blick != null) bezug(o.blick, `${pfad}.blick`, { kamera: false });
  if (o.blick_ende != null) bezug(o.blick_ende, `${pfad}.blick_ende`, { kamera: false });
  if (o.pos && o.blick == null) F(pfad, 'Bei „pos“ auch „blick“ angeben (wohin die Kamera schaut: Ziel oder [x, y, z]).');
  if (o.bild_y != null && o.bild_y > 0.47 && o.bild_y < 0.7 && ['amerikanisch', 'nah', 'gross', 'detail', 'frosch', 'ueber_schulter'].includes(out.preset)) {
    W(`${pfad}.bild_y`, `Mit bild_y ${o.bild_y} säße das Gesicht hinter dem Ein-Wort-Untertitel (≈ 0.58). Gesichter ins mittlere Band: bild_y 0.25–0.42.`);
  }
  if (o.preset && o.ziel == null && Object.keys(s.figuren).length === 0 && !['totale', 'vogel'].includes(out.preset)) {
    F(`${pfad}`, `Preset „${out.preset}“ braucht ein „ziel“ – in dieser Szene sind keine Figuren.`);
  }
  if (o.preset && o.ziel == null && !(out.preset === 'totale' && s._ansichten.totale)) {
    // ohne Ziel: erste Figur der Szene („totale“ ohne Ziel zeigt die Totale des Orts)
    const erste = Object.keys(s.figuren)[0];
    if (erste) out.ziel = erste;
  }
  if (out.preset === 'ueber_schulter') {
    const zweiFiguren = Array.isArray(o.ziel) && o.ziel.length === 2 && o.ziel.every((x) => typeof x === 'string');
    if (o.ziel2 == null && !zweiFiguren) F(pfad, '„ueber_schulter“ braucht „ziel“ (über wessen Schulter) und „ziel2“ (wen man sieht) – oder "ziel": ["a", "b"].');
  }
  return out;
}

export { ARTEN };
