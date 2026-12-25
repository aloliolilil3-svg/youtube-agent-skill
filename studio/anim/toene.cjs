#!/usr/bin/env node
'use strict';
// Geräusche zum Film: liest ein Drehbuch genau wie render.cjs (dieselbe Engine löst die Satz-Anker
// auf und berechnet die Bewegungen) und schreibt, wann welches EIGENE Geräusch kommt – passend zu den
// Bildern des gerenderten Films. Die Klänge selbst erzeugt studio/ton/geraeusche.py (nichts Fremdes).
//
//   node studio/anim/toene.cjs --drehbuch D.json --zeiten Z.json --out work/NNN-name.ton.json [--nachlauf SEK]
//        [--fps N] [--zuordnung DATEI] [--ohne-korrektur] [--liste]
//
// Ausgabe (JSON, sortiert, Zeiten auf ms gerundet):
//   {"version": 1, "dauer": Länge des Films in s (mit Nachlauf, auf ganze Bilder wie render.cjs),
//    "cues": [{"t": s, "geraeusch": Name, "staerke": 0..1, "quelle": "effekt:funkeln@S03"}, …],
//    "teppiche": [{"von": s, "bis": s, "geraeusch": "regen_teppich", "staerke": 0..1, "quelle": …}, …],
//    "musik_vorschlag": "froehlich" | … | "aus"}
//   „t“ ist der Anfang der Geräusch-Datei: schon um den Treffpunkt des Geräuschs (geraeusche.py:
//   treffpunkt(name), höchstens 0.15 s) vor den sichtbaren Moment gelegt – der Mischer legt das Geräusch
//   genau bei t an und verschiebt NICHT noch einmal. Ein Wusch, der genau auf einen Satzanfang fiele
//   ("satzanfang" in der Zuordnung), kommt etwas früher: sein Höhepunkt liegt dann kurz vor dem ersten Wort
//   in der Sprechpause (sonst verschluckt ihn der Wort-Schutz des Mischers). Teppiche: von/bis = sichtbare
//   Strecke (ein-/ausblenden macht der Teppich selbst). Welche Geräusche wozu gehören und die Geschmacksregeln
//   (höchstens eins pro 0.6 s, dasselbe nicht zweimal in 1.2 s, im Schnitt eins alle 2–3 s, kein Geräusch über
//   den nächsten Schnitt hinaus verschoben, am Filmende nur, was noch ausklingen kann, in langen stillen
//   Strecken ein leiser Wusch auf einem Schnitt): studio/ton/zuordnung.json.
//   Sichtbarer Moment: Start des Effekts/der Aktion (oder ein Moment daraus, z. B. Abheben beim Sprung);
//   beginnt etwas höchstens 0.15 s vor einem Schnitt derselben Szene und läuft weiter, zählt der Schnitt;
//   beim Schuss/Wurf zählt, wann der Ball (Effekt „bewegen“) losfliegt („fang“ in der Zuordnung).
//   Schnitte (Start jeder Einstellung mit ihrem Übergang) zeigt --liste; ein normaler Schnitt bekommt kein
//   Geräusch, nur Blitz/Blende, ein Ortswechsel oder eine schnelle Kamerabewegung.
//   Regeln können auf das Ziel eines Effekts schauen: "wenn": {"requisit_typ": [...]} (Requisit aus "requisit"
//   oder "an") bzw. {"koerper": [...]} (Figur aus "an"); {"nicht": [...]} = keiner davon. "vorrang" (-3…3) setzt
//   ein Geräusch vor die Reihenfolge der Wichtigkeit (Schlüssel-Momente einer Geschichte).
//
// Korrektur-Datei (freiwillig) neben dem Drehbuch: <gleicher Name>.toene.json,
// z. B. studio/drehbuecher/008-moebel-haustier.toene.json:
//   {
//     "aus":  ["ortswechsel:*", "effekt:konfetti@S06", "wusch"],
//     "dazu": [{"zeit": "S05+0.3", "geraeusch": "pling", "staerke": 0.8},
//              {"von": "S12", "bis": "S14", "geraeusch": "regen_teppich", "staerke": 0.4}],
//     "musik": "gemuetlich"
//   }
//   aus   – Muster (* und ?) auf „quelle“ oder den Geräusch-Namen: diese Geräusche/Teppiche fallen weg.
//   dazu  – zusätzliche Geräusche ("zeit") oder Teppiche ("von"/"bis"); Zeiten als Anker wie im Drehbuch
//           ("S05", "S05+0.3", "S05~Wort", "ende-1", Sekunden). "zeit" ist der sichtbare Moment: das Geräusch
//           wird wie die automatischen um seinen Treffpunkt vorgezogen (und ein Wusch am Satzanfang wie oben).
//           Sie bleiben immer drin; automatische Geräusche halten Abstand zu ihnen. "staerke" 0..1 (Standard
//           0.7, Teppiche 0.4).
//   musik – Stimmung (froehlich, gemuetlich, spannend, geheimnisvoll, weltraum, festlich, kampf) oder "aus".
// Quellen (für "aus"; <von> steht wie im Drehbuch): effekt:<typ>@<von> · auto:<typ>:<figur>@<von>
// (z. B. Rauchwölkchen von „erscheinen“) · aktion:<was>:<figur>@<von> · uebergang:<art>@<von> ·
// ortswechsel:<ort>@<von> · kamera:<bewegung>@<von> · licht:<stimmung>@<von> · ort:<ort>@<von> · dazu:<geraeusch>@<zeit>
// · schnitt:luecke@<von> (leiser Wusch auf einem Schnitt in einer langen Strecke ohne Geräusch).
// Mit --liste zeigt das Programm alle Geräusche mit Quelle – auch die weggelassenen und warum – und die Schnitte.
//
// Exit-Code 0 = ok, 1 = Fehler (Drehbuch, Zeiten, Zuordnung oder Korrektur-Datei).

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const R = require('./render.cjs');

const ANIM = __dirname;
const STUDIO = path.resolve(ANIM, '..');
const ZUORDNUNG = path.join(STUDIO, 'ton', 'zuordnung.json');

// Fester Vertrag mit studio/ton/geraeusche.py, musik.py und dem Mischer – nur diese Namen.
const GERAEUSCHE = ['wusch', 'wusch_lang', 'pling', 'muenze', 'glitzer', 'schimmer', 'magie', 'blitz_zing', 'puff',
  'plopp', 'blasen', 'platsch', 'tropfen', 'klirr', 'kaelte', 'rauch', 'wind', 'noten', 'feuerwerk', 'regenbogen',
  'boing', 'fallen', 'plumps', 'knall', 'donner', 'aufladen', 'schockwelle', 'strahl', 'stein', 'schweben', 'tuer',
  'tada', 'hui', 'wackeln', 'herz', 'zisch', 'papier', 'ticken', 'uhrschlag', 'gackern', 'scheppern', 'trippeln',
  'schnauben', 'kratzen', 'schnurren', 'bellen', 'knusper'];
const TEPPICHE = ['regen_teppich', 'wind_teppich', 'weltraum_teppich', 'schnee_teppich', 'grusel_teppich', 'grillen_teppich', 'indien_teppich', 'karibik_teppich', 'brasilien_teppich', 'italien_teppich', 'china_teppich', 'frankreich_teppich', 'aegypten_teppich', 'polen_teppich', 'ungarn_teppich', 'deutschland_teppich', 'rumaenien_teppich', 'albanien_teppich', 'galicien_teppich', 'tuerkei_teppich', 'norwegen_teppich', 'schottland_teppich', 'korea_teppich'];
const STIMMUNGEN = ['froehlich', 'gemuetlich', 'spannend', 'geheimnisvoll', 'weltraum', 'festlich', 'kampf'];
const ZEITEN_MOMENT = /^(start|ende|mitte|abheben|aufsetzen|aufprall|blende_start|(anteil|plus):\d+(\.\d+)?|param:[a-z][a-z0-9_]*)$/;
const REGEL_FELDER = ['geraeusch', 'teppich', 'staerke', 'zeit', 'spielraum', 'wenn', 'staerke_param', 'fang', 'mindestens', 'vorrang', 'schicht', 'hinweis', 'warum'];

const NutzerFehler = R.NutzerFehler;
const fehler = (t) => { throw new NutzerFehler(t); };
const r3 = (x) => Math.round(x * 1000) / 1000;
const r2 = (x) => Math.round(x * 100) / 100;
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);

const HILFE = `Geräusche zum Film (Drehbuch → Zeitplan für eigene Geräusche, Teppiche und Musik-Stimmung)

Aufruf:
  node studio/anim/toene.cjs --drehbuch DATEI --zeiten DATEI --out work/NNN-name.ton.json [Optionen]

Optionen:
  --drehbuch DATEI   Drehbuch (studio/drehbuecher/NNN-name.json) – dasselbe wie beim Rendern
  --zeiten DATEI     Satzzeiten der Stimme (wie bei render.cjs; ohne: geschätzt – nur für Entwürfe)
  --out DATEI        Ziel (.json): {"version","dauer","cues","teppiche","musik_vorschlag"}
  --nachlauf S       wie bei render.cjs (Standard 0.6 s) – muss zum gerenderten Film passen
  --fps N            wie bei render.cjs (Standard 30) – für die genaue Filmlänge
  --zuordnung DATEI  andere Zuordnung (Standard: studio/ton/zuordnung.json)
  --ohne-korrektur   die Korrektur-Datei <Drehbuch>.toene.json nicht beachten
  --liste            alle Geräusche mit Zeit und Quelle zeigen (auch weggelassene, mit Grund) und die Schnitte
  --hilfe            diese Hilfe

Korrektur-Datei neben dem Drehbuch (<gleicher Name>.toene.json, freiwillig):
  {"aus": ["ortswechsel:*", "wusch"], "dazu": [{"zeit": "S05+0.3", "geraeusch": "pling", "staerke": 0.8}], "musik": "gemuetlich"}
Format und Quellen-Namen: Kopf dieser Datei (studio/anim/toene.cjs).
`;

function argumente(argv) {
  const a = { nachlauf: 0.6, fps: 30, zuordnung: ZUORDNUNG };
  const text = (k, w) => { if (w === undefined || w.startsWith('--')) fehler(`${k} braucht einen Wert.`); return w; };
  const zahl = (k, w, min, max, ganz = false) => {
    const n = Number(text(k, w));
    if (!Number.isFinite(n) || (ganz && !Number.isInteger(n))) fehler(`${k}: „${w}“ ist keine ${ganz ? 'ganze ' : ''}Zahl.`);
    if (n < min || n > max) fehler(`${k}: ${n} liegt nicht zwischen ${min} und ${max}.`);
    return n;
  };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    switch (k) {
      case '--drehbuch': a.drehbuch = text(k, argv[++i]); break;
      case '--zeiten': a.zeiten = text(k, argv[++i]); break;
      case '--out': a.out = text(k, argv[++i]); break;
      case '--nachlauf': a.nachlauf = zahl(k, argv[++i], 0, 10); break;
      case '--fps': a.fps = zahl(k, argv[++i], 1, 60, true); break;
      case '--zuordnung': a.zuordnung = text(k, argv[++i]); break;
      case '--ohne-korrektur': a.ohneKorrektur = true; break;
      case '--liste': a.liste = true; break;
      case '-h': case '--help': case '--hilfe': a.hilfe = true; break;
      default: fehler(`Unbekannte Option „${k}“. Hilfe: node studio/anim/toene.cjs --hilfe`);
    }
  }
  if (a.hilfe) return a;
  if (!a.drehbuch) fehler('--drehbuch fehlt. Hilfe: node studio/anim/toene.cjs --hilfe');
  if (!a.out && !a.liste) fehler('--out DATEI.json fehlt (oder --liste zum Anschauen).');
  if (a.out && !/\.json$/i.test(a.out)) fehler('--out muss auf .json enden.');
  if (a.out && [a.drehbuch, korrekturPfad(a.drehbuch)].some((p) => path.resolve(p) === path.resolve(a.out))) {
    fehler(`--out ${a.out} würde das Drehbuch oder seine Korrektur-Datei überschreiben – bitte einen anderen Namen wählen (z. B. work/NNN-name.ton.json).`);
  }
  return a;
}

// ---------------------------------------------------------------- Zuordnung laden und prüfen
function regelnVon(eintrag) { return eintrag == null ? [] : Array.isArray(eintrag) ? eintrag : [eintrag]; }

function ladeZuordnung(datei) {
  if (!fs.existsSync(datei)) fehler(`Zuordnung „${datei}“ nicht gefunden.`);
  let Z;
  try { Z = JSON.parse(fs.readFileSync(datei, 'utf8')); } catch (e) { fehler(`Zuordnung ${rel(datei)} ist kein gültiges JSON: ${e.message}`); }
  const F = [];
  // Die Listen der Zuordnung gelten – sie müssen aber mindestens den festen Vertrag enthalten.
  const enthaelt = (a, b) => Array.isArray(a) && b.every((x) => a.includes(x)) && new Set(a).size === a.length;
  if (!Z || typeof Z !== 'object' || !Z.geraeusche || typeof Z.geraeusche !== 'object') fehler(`Zuordnung ${rel(datei)}: muss ein JSON-Objekt mit „geraeusche“ sein.`);
  const G = Object.keys(Z.geraeusche);
  if (!enthaelt(G, GERAEUSCHE)) F.push(`„geraeusche“ muss alle vereinbarten Namen enthalten (${GERAEUSCHE.join(', ')}).`);
  if (!enthaelt(Z.teppiche, TEPPICHE)) F.push(`„teppiche“ muss ${TEPPICHE.join(', ')} enthalten.`);
  if (!enthaelt(Z.stimmungen, STIMMUNGEN)) F.push(`„stimmungen“ muss ${STIMMUNGEN.join(', ')} enthalten.`);
  if (!(Array.isArray(Z.wichtigkeit) && Z.wichtigkeit.length === G.length && enthaelt(Z.wichtigkeit, G))) F.push('„wichtigkeit“ muss jedes Geräusch aus „geraeusche“ genau einmal nennen (wichtigstes zuerst).');
  const T = Array.isArray(Z.teppiche) ? Z.teppiche : [];
  const S = Array.isArray(Z.stimmungen) ? Z.stimmungen : [];
  for (const [g, o] of Object.entries(Z.geraeusche || {})) {
    if (!o || typeof o.vorlauf !== 'number' || o.vorlauf < 0) F.push(`geraeusche.${g}.vorlauf fehlt (Sekunden ≥ 0).`);
    if (o && !(typeof o.laenge === 'number' && o.laenge > 0 && o.laenge <= 4)) F.push(`geraeusche.${g}.laenge fehlt (Sekunden, höchstens 4).`);
    for (const [k, max] of [['satzanfang', 0.2], ['ausklang', 3]]) {   // freiwillig
      if (o && o[k] !== undefined && !(typeof o[k] === 'number' && o[k] >= 0 && o[k] <= max)) F.push(`geraeusche.${g}.${k}: Sekunden 0–${max}.`);
    }
  }
  const rg = Z.regeln || {};
  for (const k of ['abstand', 'gleich_abstand', 'pro_sekunde', 'fenster', 'fenster_max', 'zusammen', 'vorlauf_max', 'ende_frei', 'dicht_rand', 'teppich_luecke', 'teppich_min']) {
    if (typeof rg[k] !== 'number' || rg[k] < 0) F.push(`regeln.${k} fehlt (Zahl ≥ 0).`);
  }
  if (rg.vorlauf_max > 0.15) F.push('regeln.vorlauf_max darf höchstens 0.15 s sein.');
  // freiwillig (Standard: schnitt_fang 0.15, fang_fenster 0.3, satzanfang_fenster 0.06, ausklang 0.6, schicht_fenster 0.15,
  // luecke_max 0 = keine Lücken füllen, luecke_staerke 0.3)
  for (const [k, max] of [['schnitt_fang', 0.5], ['fang_fenster', 1], ['satzanfang_fenster', 0.2], ['ausklang', 3], ['schicht_fenster', 0.3], ['luecke_max', 60], ['luecke_staerke', 1]]) {
    if (rg[k] !== undefined && !(typeof rg[k] === 'number' && rg[k] >= 0 && rg[k] <= max)) F.push(`regeln.${k}: Zahl 0–${max}.`);
  }
  if (rg.luecke_geraeusch !== undefined && !G.includes(rg.luecke_geraeusch)) F.push('regeln.luecke_geraeusch: ein vereinbartes Geräusch.');
  const pruefeRegel = (r, wo, { cue = true, teppich = true } = {}) => {
    if (r === null) return;
    if (!r || typeof r !== 'object' || Array.isArray(r)) { F.push(`${wo}: Regel muss ein Objekt sein.`); return; }
    for (const k of Object.keys(r)) if (!REGEL_FELDER.includes(k)) F.push(`${wo}: unbekanntes Feld „${k}“.`);
    if (r.geraeusch !== undefined && !(cue && G.includes(r.geraeusch))) F.push(`${wo}: „${r.geraeusch}“ ist kein vereinbartes Geräusch.`);
    if (r.teppich !== undefined && !(teppich && T.includes(r.teppich))) F.push(`${wo}: „${r.teppich}“ ist kein vereinbarter Teppich.`);
    if ((r.geraeusch === undefined) === (r.teppich === undefined)) F.push(`${wo}: genau eins von „geraeusch“ oder „teppich“ angeben.`);
    if (r.staerke !== undefined && !(typeof r.staerke === 'number' && r.staerke > 0 && r.staerke <= 1)) F.push(`${wo}.staerke: Zahl über 0 bis 1.`);
    if (r.zeit !== undefined && !(typeof r.zeit === 'string' && ZEITEN_MOMENT.test(r.zeit))) F.push(`${wo}.zeit: „${r.zeit}“ unbekannt.`);
    if (r.spielraum !== undefined && !(typeof r.spielraum === 'number' && r.spielraum >= 0 && r.spielraum <= 3)) F.push(`${wo}.spielraum: Sekunden 0–3.`);
    if (r.wenn !== undefined && (!r.wenn || typeof r.wenn !== 'object' || Array.isArray(r.wenn))) F.push(`${wo}.wenn: muss ein Objekt sein.`);
    if (r.staerke_param !== undefined && !(r.staerke_param && typeof r.staerke_param.param === 'string' && r.staerke_param.bezug > 0 && typeof r.staerke_param.anteil === 'number')) F.push(`${wo}.staerke_param: {"param", "bezug" > 0, "anteil"}.`);
    if (r.fang !== undefined && !(typeof r.fang === 'string' && Z.effekte && r.fang in Z.effekte)) F.push(`${wo}.fang: Name eines Effekts aus „effekte“ (z. B. "bewegen").`);
    if (r.vorrang !== undefined && !(typeof r.vorrang === 'number' && r.vorrang >= -3 && r.vorrang <= 3)) F.push(`${wo}.vorrang: Zahl von -3 bis 3.`);
    if (r.schicht !== undefined && typeof r.schicht !== 'boolean') F.push(`${wo}.schicht: true oder false.`);
    for (const [k, bed] of Object.entries(r.wenn || {})) {
      if (bed && typeof bed === 'object' && !Array.isArray(bed) && !(Object.keys(bed).length === 1 && Array.isArray(bed.nicht))) F.push(`${wo}.wenn.${k}: als Objekt nur {"nicht": [ … ]}.`);
    }
  };
  for (const teil of ['effekte', 'aktionen', 'uebergaenge', 'kamera', 'licht']) {
    if (!Z[teil] || typeof Z[teil] !== 'object') { F.push(`„${teil}“ fehlt.`); continue; }
    for (const [n, e] of Object.entries(Z[teil])) regelnVon(e).forEach((r, i) => pruefeRegel(r, `${teil}.${n}${Array.isArray(e) ? `[${i}]` : ''}`));
  }
  pruefeRegel(Z.ortswechsel, 'ortswechsel', { teppich: false });
  for (const [n, o] of Object.entries(Z.orte || {})) {
    if (o.wechsel !== undefined) pruefeRegel(o.wechsel, `orte.${n}.wechsel`, { teppich: false });
    if (o.teppich !== undefined) pruefeRegel(o.teppich, `orte.${n}.teppich`, { cue: false });
  }
  const M = Z.musik || {};
  if (!S.includes(M.standard)) F.push('musik.standard muss eine Stimmung sein.');
  if (F.length) fehler(`Zuordnung ${rel(datei)}: ${F.join(' ')}`);
  Z._rang = Object.fromEntries(Z.wichtigkeit.map((g, i) => [g, i]));
  Z._geraeusche = G; Z._teppiche = T; Z._stimmungen = S;
  return Z;
}

// ---------------------------------------------------------------- Hilfen
function rel(p) { return path.relative(process.cwd(), p) || p; }

/** Anker so, wie er im Drehbuch steht (für die Quelle): von des Eintrags, sonst Szenenbeginn. */
function ankerText(db, pfad) {
  const m = /^szenen\.(\d+)(?:\.(aktionen|effekte|einstellungen)\.(\d+))?/.exec(pfad || '');
  if (!m) return '?';
  const s = db.szenen[+m[1]] || {};
  const o = m[2] ? (s[m[2]] || [])[+m[3]] : null;
  let v = o && o.von != null ? o.von : s.von;
  if (v == null) v = 'start';
  return typeof v === 'number' ? String(v) : String(v).replace(/\s+/g, '');
}

/** Bedingungen ("wenn") prüfen: Zahlen-Vergleiche, Listen, {"nicht": [Liste]} oder Gleichheit. */
function passt(wenn, werte) {
  if (!wenn) return true;
  for (const [k, bed] of Object.entries(wenn)) {
    const w = werte[k];
    if (bed && typeof bed === 'object' && !Array.isArray(bed)) { if ((bed.nicht || []).includes(w)) return false; continue; }
    const m = typeof bed === 'string' ? /^(>=|<=|>|<|!=|=)\s*(-?\d+(?:\.\d+)?)$/.exec(bed.trim()) : null;
    if (m) {
      const x = typeof w === 'number' ? w : typeof w === 'boolean' ? Number(w) : 0;
      const y = Number(m[2]);
      const ok = { '>=': x >= y, '<=': x <= y, '>': x > y, '<': x < y, '!=': x !== y, '=': x === y }[m[1]];
      if (!ok) return false;
    } else if (Array.isArray(bed)) { if (!bed.includes(w)) return false; } else if (w !== bed) return false;
  }
  return true;
}

/** Stärke einer Regel – wächst mit dem Parameter „staerke“ (oder staerke_param) des Effekts/der Aktion. */
function staerkeVon(regel, werte) {
  let s = regel.staerke ?? 0.5;
  const sp = regel.staerke_param || { param: 'staerke', bezug: 1, anteil: 0.3 };
  const w = werte[sp.param];
  if (typeof w === 'number' && Number.isFinite(w)) s *= clamp(1 + sp.anteil * (w / sp.bezug - 1), 0.6, 1.4);
  return clamp(s, 0.05, 1);
}

/** Besondere Momente einer Zustands-Aktion aus ihrer Bewegung (rein rechnerisch, wie beim Rendern). */
function bewegungsMomente(seg) {
  const d = seg.bis - seg.von;
  if (!(d > 0) || !seg.plan || typeof seg.plan.wurzel !== 'function') return {};
  const n = Math.max(2, Math.ceil(d * 120));
  const ys = [], ks = [];
  for (let i = 0; i <= n; i++) {
    let w = null;
    try { w = seg.plan.wurzel((d * i) / n); } catch (_) { w = null; }
    ys.push(w && Number.isFinite(w.y) ? w.y : 0);
    ks.push(w ? { k: w.k ?? 0, zu: w.haltung_zu } : { k: 0, zu: null });
  }
  const zeit = (i) => seg.von + (d * i) / n;
  const y0 = ys[0], yE = ys[n];
  const out = {};
  for (let i = 1; i <= n; i++) if (ys[i] > y0 + 0.03) { out.abheben = zeit(i - 1); break; }
  let iMax = 0;
  for (let i = 1; i <= n; i++) if (ys[i] > ys[iMax]) iMax = i;
  if (ys[iMax] > yE + 0.05) for (let i = iMax; i <= n; i++) if (ys[i] <= yE + 0.03) { out.aufsetzen = zeit(i); break; }
  if (seg.ende && seg.ende.haltung === 'liegen' && seg.start && seg.start.haltung !== 'liegen') {
    for (let i = 0; i <= n; i++) if (ks[i].zu === 'liegen' && ks[i].k >= 0.97) { out.liegen = zeit(i); break; }
  }
  out.aufprall = out.aufsetzen ?? out.liegen;
  return out;
}

/** Zeitpunkt einer Regel ("zeit") für ein Ereignis {von, bis, momente, werte}. */
function momentZeit(zeit, ev) {
  const z = zeit || 'start';
  const d = Math.max(0, ev.bis - ev.von);
  if (z === 'start') return ev.von;
  if (z === 'ende') return ev.bis;
  if (z === 'mitte') return ev.von + d / 2;
  if (z === 'blende_start') return ev.blende_start ?? ev.von;
  if (z.startsWith('anteil:')) return ev.von + clamp(Number(z.slice(7)), 0, 1) * d;
  if (z.startsWith('plus:')) return ev.von + Math.min(Number(z.slice(5)), d);
  if (z.startsWith('param:')) { const w = ev.werte[z.slice(6)]; return ev.von + (typeof w === 'number' ? clamp(w, 0, d) : 0); }
  const m = ev.momente || {};
  if (z === 'abheben') return m.abheben ?? ev.von;
  if (z === 'aufsetzen') return m.aufsetzen ?? ev.bis;
  if (z === 'aufprall') return m.aufprall ?? ev.bis;
  return ev.von;
}

// ---------------------------------------------------------------- Kandidaten aus dem Drehbuch
function sammle(plan, db, Z, ablauf, mod) {
  const kand = [];      // {sichtbar, grenze, g, staerke, quelle}
  const teppiche = [];  // {von, bis, g, staerke, quelle, mindestens}
  const fehlt = new Set();
  const regs = mod.registry;
  const still = new Set(((Z.ohne_geraeusch || {}).aktionen) || []);
  const aktionBekannt = (name) => { if (!(name in Z.aktionen) && !still.has(name)) fehlt.add(`Aktion „${name}“`); return name in Z.aktionen; };

  const neu = (regel, sichtbar, grenze, werte, quelle, s, bis = sichtbar) => {
    if (regel.teppich) return;
    if (!(sichtbar >= s.von - 1e-6) || sichtbar >= s.bis - 0.05) return;   // nach dem Schnitt sieht man es nicht mehr
    // Spielraum nie über den nächsten Schnitt hinaus (sonst klingt es schon zum nächsten Bild) – außer das
    // Ereignis läuft danach noch weiter (bis mindestens 0.2 s nach dem Schnitt), wie beim Schnitt-Fang
    let naechster = s.bis;
    for (const e of s.einstellungen) if (e.von > sichtbar + 1e-6 && e.von < naechster && bis < e.von + 0.2) naechster = e.von;
    kand.push({ sichtbar, grenze: Math.max(sichtbar, Math.min(grenze, naechster - 0.1)), g: regel.geraeusch, staerke: staerkeVon(regel, werte), quelle, vorrang: regel.vorrang || 0, schicht: !!regel.schicht });
  };
  const teppich = (regel, von, bis, werte, quelle) => {
    if (!regel.teppich || !(bis > von)) return;
    teppiche.push({ von, bis, g: regel.teppich, staerke: staerkeVon(regel, werte), quelle, mindestens: regel.mindestens || 0 });
  };
  // Zeitlupe einer Einstellung: Ereignisse der Welt sieht man früher oder später als im Drehbuch (engine/zeitlupe.js)
  const bild = (s, w) => {
    for (const e of s.einstellungen) if (e.zeitlupe && w >= e.von && w < e.bis) return mod.zeitlupe.bildzeit(e.zeitlupe, w);
    return w;
  };
  // Wann sieht man den Moment? „fang“: ein Effekt dieser Art beginnt gleich daneben (Schuss → der Ball
  // fliegt los). Sonst beim Start eines Ereignisses: kommt kurz danach ein Schnitt derselben Szene und läuft
  // es weiter, sieht man es erst ab dem Schnitt (z. B. Brummi erscheint 0.1 s vor dem Schnitt auf ihn).
  const rg = Z.regeln;
  const sichtbarAb = (regel, t, ev, s) => {
    if (regel.fang) {
      let best = null;
      for (const ef of s.effekte) {
        if (regs.kanonisch('effekte', ef.typ) !== regel.fang) continue;
        const ab = bild(s, ef.von);
        if (Math.abs(ab - t) <= (rg.fang_fenster ?? 0.3) + 1e-9 && (best === null || Math.abs(ab - t) < Math.abs(best - t))) best = ab;
      }
      if (best !== null) return best;
    }
    if (regel.zeit && regel.zeit !== 'start') return t;
    let schnitt = Infinity;
    for (const e of s.einstellungen) if (e.von > t + 1e-6 && e.von < schnitt) schnitt = e.von;
    return schnitt - t <= (rg.schnitt_fang ?? 0.15) + 1e-6 && ev.bis >= schnitt + 0.2 ? schnitt : t;
  };
  // Regeln eines Eintrags auf ein Ereignis anwenden
  const anwenden = (eintrag, ev, quelle, s) => {
    const gesehen = { von: bild(s, ev.von), bis: bild(s, ev.bis) };   // wie lange man es im Film sieht
    for (const regel of regelnVon(eintrag)) {
      if (!regel || !passt(regel.wenn, ev.werte)) continue;
      if (regel.teppich) { teppich(regel, Math.max(gesehen.von, s.von), Math.min(gesehen.bis, s.bis), ev.werte, quelle); continue; }
      const t = sichtbarAb(regel, bild(s, momentZeit(regel.zeit, ev)), gesehen, s);
      neu(regel, t, t + (regel.spielraum || 0), ev.werte, quelle, s, gesehen.bis);
    }
  };
  const schnitte = [];   // nur zum Anschauen (--liste): Start jeder Einstellung mit ihrem Übergang

  let vorher = null;   // vorige Szene
  for (const s of plan.szenen) {
    const k = ablauf.kompiliereSzene(s, plan.figuren, plan.seed);

    // Effekte aus dem Drehbuch
    const reqPos = {};   // wo ein Requisit gerade ist (für „bewegen“: Weg und Tempo; Folgebewegungen starten am Ziel)
    for (const r of s.requisiten) {
      const f = r.an && s.figuren[r.an.figur];
      reqPos[r.id] = f ? [f.start.x, (f.start.y || 0) + 1, f.start.z] : (r.pos || [0, 0, 0]).slice();
    }
    const effekte = s.effekte.slice().sort((a, b) => a.von - b.von);
    const reqTyp = Object.fromEntries(s.requisiten.map((r) => [r.id, regs.kanonisch('requisiten', r.typ) || r.typ]));
    for (const ef of effekte) {
      const werte = { ...ef.params };
      // Woran hängt der Effekt? requisit_typ (Requisit) bzw. koerper (Figur) – für "wenn" in der Zuordnung
      const ziel = String(ef.params.requisit || ef.an || '').split('.')[0];
      if (ziel && reqTyp[ziel]) werte.requisit_typ = reqTyp[ziel];
      else if (ziel && plan.figuren[ziel]) werte.koerper = plan.figuren[ziel].koerper || 'mensch';
      if (ef.typ === 'bewegen' && ef.params.requisit && ef.params.nach) {
        const a = reqPos[ef.params.requisit] || [0, 0, 0], b = ef.params.nach;
        werte.weg = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
        werte.tempo = werte.weg / Math.max(0.05, ef.bis - ef.von);
        werte.umdrehungen = Math.abs(ef.params.drehen || 0) + Math.abs(ef.params.kreiseln || 0);
        werte.steigen = b[1] - a[1];
        reqPos[ef.params.requisit] = b.slice();
      }
      if (!(ef.typ in Z.effekte)) { fehlt.add(`Effekt „${ef.typ}“`); continue; }
      anwenden(Z.effekte[ef.typ], { von: ef.von, bis: ef.bis, werte }, `effekt:${ef.typ}@${ankerText(db, ef.pfad)}`, s);
    }

    // Aktionen: Zustände (mit ihren automatischen Effekten) und Gesten
    for (const [wer, f] of Object.entries(k.figuren)) {
      const koerper = (plan.figuren[wer] || {}).koerper || 'mensch';
      const aktionRoh = (pfad) => { const m = /aktionen\.(\d+)$/.exec(pfad || ''); return m ? (db.szenen[s.index].aktionen || [])[+m[1]] || {} : {}; };
      for (const seg of f.segmente) {
        const roh = aktionRoh(seg.pfad);
        const params = { ...(s.aktionen.find((a) => a.pfad === seg.pfad) || {}).params };
        const st = seg.start || {}, en = seg.ende || {};
        const weg = Math.hypot((en.x ?? 0) - (st.x ?? 0), (en.y ?? 0) - (st.y ?? 0), (en.z ?? 0) - (st.z ?? 0));
        const werte = { ...params, koerper, weg, tempo: weg / Math.max(0.05, seg.bis - seg.von), fallhoehe: Math.max(0, (st.y || 0) - (en.y || 0)), steigen: (en.y || 0) - (st.y || 0) };
        const anker = ankerText(db, seg.pfad);
        if (roh.was && aktionBekannt(seg.name)) {
          anwenden(Z.aktionen[seg.name], { von: seg.von, bis: seg.bis, werte, momente: bewegungsMomente(seg) }, `aktion:${seg.name}:${wer}@${anker}`, s);
        }
        for (const ef of (seg.plan && seg.plan.effekte) || []) {
          const e = regs.hole('effekte', ef.typ);
          if (!e) continue;
          const typ = regs.kanonisch('effekte', ef.typ);
          if (!(typ in Z.effekte)) { fehlt.add(`Effekt „${typ}“`); continue; }
          const von = seg.von + ef.zeit;
          anwenden(Z.effekte[typ], { von, bis: von + (ef.dauer || 0.9), werte: standardWerte(e) }, `auto:${typ}:${wer}@${anker}`, s);
        }
      }
      for (const g of f.gesten) {
        const roh = aktionRoh(g.pfad);
        if (roh.was == null || regs.kanonisch('aktionen', roh.was) !== g.name) continue;   // z. B. „nehmen“ beim Empfänger
        if (!aktionBekannt(g.name)) continue;
        anwenden(Z.aktionen[g.name], { von: g.von, bis: g.bis, werte: { ...g.params, koerper } }, `aktion:${g.name}:${wer}@${ankerText(db, g.pfad)}`, s);
      }
    }

    // Schnitte: Übergang, Ortswechsel, schnelle Kamerabewegung
    s.einstellungen.forEach((e, i) => {
      const anker = ankerText(db, e.pfad);
      const kam = e.kamera || {};
      if (kam.bewegung && Z.kamera[kam.bewegung]) {
        for (const regel of regelnVon(Z.kamera[kam.bewegung])) neu(regel, e.von, e.von, {}, `kamera:${kam.bewegung}@${anker}`, s);
      }
      if (e.zeitlupe) {   // die Zeit wird langsam: ein tiefer, langer Wusch, wenn das Tempo fällt
        const ab = mod.zeitlupe.strecken(e.zeitlupe).ab;
        for (const regel of regelnVon(Z.effekte.zeitlupe)) if (regel) neu(regel, ab, ab + (regel.spielraum ?? 0.15), {}, `effekt:zeitlupe@${anker}`, s, e.bis);
      }
      if (e.nr === 1) return;
      const art = (e.uebergang && e.uebergang.art) || 'schnitt';
      schnitte.push({ t: e.von, art, wo: `${s.id ?? s.index}#${e.nr}`, anker, ort: i === 0 && vorher && vorher.ort.name !== s.ort.name ? s.ort.name : null });
      const ue = regelnVon(Z.uebergaenge[art]).filter((r) => r && r.geraeusch);
      if (!(art in Z.uebergaenge)) fehlt.add(`Übergang „${art}“`);
      const d = (e.uebergang && e.uebergang.dauer) || 0;
      for (const regel of ue) {
        const t = momentZeit(regel.zeit, { von: e.von, bis: e.von + d, blende_start: e.von - d / 2, werte: {} });
        neu(regel, Math.max(t, vorher && i === 0 ? vorher.von : s.von), e.von + (regel.spielraum || 0), {}, `uebergang:${art}@${anker}`, i === 0 && vorher && t < s.von ? vorher : s);
      }
      if (!ue.length && i === 0 && vorher && vorher.ort.name !== s.ort.name) {
        const o = Z.orte && Z.orte[s.ort.name];
        for (const regel of regelnVon((o && o.wechsel) || Z.ortswechsel)) neu(regel, s.von, s.von, {}, `ortswechsel:${s.ort.name}@${anker}`, s);
      }
    });

    // Ort: Teppich über die ganze Szene
    const o = Z.orte && Z.orte[s.ort.name];
    if (o && o.teppich) teppich(o.teppich, s.von, s.bis, {}, `ort:${s.ort.name}@${ankerText(db, `szenen.${s.index}`)}`);

    // Licht: Stimmung am Szenenbeginn (falls neu) und Lichtwechsel
    const lichtStrecken = [{ zu: s.licht.stimmung, von: s.von, neu: !vorher || lichtAmEnde(vorher) !== s.licht.stimmung, anker: ankerText(db, `szenen.${s.index}`) }];
    const rohLicht = (db.szenen[s.index] || {}).licht;
    (s.licht.wechsel || []).forEach((w, wi) => {
      const roh = rohLicht && rohLicht.wechsel && rohLicht.wechsel[wi];
      lichtStrecken.push({ zu: w.zu, von: bild(s, w.von), neu: true, anker: roh && roh.von != null ? String(roh.von).replace(/\s+/g, '') : String(r3(w.von)) });
    });
    lichtStrecken.sort((a, b) => a.von - b.von);
    lichtStrecken.forEach((l, li) => {
      const eintrag = Z.licht[l.zu];
      if (!eintrag) return;
      const bis = li + 1 < lichtStrecken.length ? lichtStrecken[li + 1].von : s.bis;
      for (const regel of regelnVon(eintrag)) {
        if (regel.teppich) teppich(regel, Math.max(l.von, s.von), bis, {}, `licht:${l.zu}@${l.anker}`);
        else if (l.neu) neu(regel, Math.max(l.von, s.von), Math.max(l.von, s.von) + (regel.spielraum || 0), {}, `licht:${l.zu}@${l.anker}`, s);
      }
    });
    vorher = s;
  }
  return { kand, teppiche, fehlt: [...fehlt], schnitte: schnitte.sort((a, b) => a.t - b.t) };
}

function lichtAmEnde(s) {
  const w = (s.licht.wechsel || []).slice().sort((a, b) => a.von - b.von);
  return w.length ? w[w.length - 1].zu : s.licht.stimmung;
}

/** Standard-Parameter eines Effekts (automatische Effekte haben keine eigenen – wie im Browser). */
function standardWerte(e) {
  const out = {};
  for (const [n, spec] of Object.entries(e.parameter || {})) if (spec.standard !== undefined && typeof spec.standard !== 'function') out[n] = spec.standard;
  return out;
}

// ---------------------------------------------------------------- Auswahl nach den Geschmacksregeln
function zusammenfassen(kand, zus) {
  const out = [];
  const nachG = new Map();
  for (const c of kand) { if (!nachG.has(c.g)) nachG.set(c.g, []); nachG.get(c.g).push(c); }
  for (const liste of nachG.values()) {
    liste.sort((a, b) => a.t - b.t);
    let gruppe = [];
    const fertig = () => {
      if (!gruppe.length) return;
      // Zeit und Quelle vom ersten (da sieht man es zuerst), Stärke vom stärksten – etwas lauter, weil mehr passiert
      const best = Math.max(...gruppe.map((x) => x.staerke));
      out.push({ ...gruppe[0], grenze: Math.max(...gruppe.map((x) => x.grenze)), staerke: Math.min(1, best + 0.05 * (gruppe.length - 1)), anzahl: gruppe.length, vorrang: Math.max(...gruppe.map((x) => x.vorrang || 0)) });
      gruppe = [];
    };
    for (const c of liste) {
      if (gruppe.length && c.t - gruppe[0].t > zus + 1e-9) fertig();
      gruppe.push(c);
    }
    fertig();
  }
  return out;
}

// 1) nach Wichtigkeit setzen: Abstand zu allen, Pause zum selben Geräusch; reicht der Platz nicht,
//    darf ein Geräusch innerhalb seines Spielraums etwas später kommen. Ein Geräusch mit "schicht" darf genau
//    auf ein anderes vom selben Moment (sichtbar höchstens schicht_fenster s auseinander) gelegt werden.
//    Am Filmende nur, was vor der Schluss-Blende noch ausklingen kann (ausklang).
// 2) lange Strecken ohne Geräusch (über luecke_max s): ein leiser Wusch auf einem Schnitt nahe der Mitte.
// 3) ausdünnen, bis höchstens fenster_max in jedem Fenster und im Schnitt höchstens pro_sekunde bleiben.
function waehle(kand, fest, Z, dauer, saetze, luecken = []) {
  const rg = Z.regeln;
  const genommen = fest.map((c) => ({ ...c, fest: true }));
  const weg = [];
  const budget = Math.max(fest.length, Math.floor(dauer * rg.pro_sekunde));
  // so viele Sekunden muss ein Geräusch vor der Schluss-Blende noch klingen dürfen
  const ausklang = (g) => { const o = Z.geraeusche[g] || {}; return o.ausklang ?? Math.min(o.laenge ?? 0, rg.ausklang ?? 0.6); };
  const letzte = (g) => dauer - rg.ende_frei - ausklang(g);
  const pause = (g) => Math.max(rg.gleich_abstand, (Z.geraeusche[g] && Z.geraeusche[g].pause) || 0);
  const schichtFenster = rg.schicht_fenster ?? 0.15;
  const frei = (c, t) => {
    for (const u of genommen) {
      const abst = Math.abs(t - u.t);
      const schicht = (c.schicht || u.schicht) && t === c.t && Math.abs((c.sichtbar ?? c.t) - (u.sichtbar ?? u.t)) <= schichtFenster + 1e-6;
      if (abst < rg.abstand - 1e-6 && !schicht) return 'zu dicht';
      if (u.g === c.g && abst < pause(c.g) - 1e-6) return 'gleiches Geräusch zu nah';
    }
    return null;
  };
  const reihe = kand.slice().sort((a, b) => (b.vorrang || 0) - (a.vorrang || 0) || Z._rang[a.g] - Z._rang[b.g] || b.staerke - a.staerke || a.t - b.t);
  for (const c of reihe) {
    if (c.t > letzte(c.g) + 1e-9) { weg.push({ ...c, grund: 'zu nah am Ende (klingt nicht mehr aus)' }); continue; }
    let grund = null, t = c.t;
    const bis = Math.min(c.grenze, letzte(c.g));
    for (let i = 0; ; i++) {
      t = r3(c.t + 0.05 * i);
      if (t > bis + 1e-9) { t = null; break; }
      grund = frei(c, t);
      if (!grund) break;
    }
    if (t == null || grund) { weg.push({ ...c, grund: grund || 'zu dicht' }); continue; }
    genommen.push({ ...c, t });
  }
  // Lücken füllen: leiser Wusch auf dem Schnitt, der der Mitte der Lücke am nächsten ist (vor dem Ausdünnen –
  // dort fällt er nur weg, wenn es gerade bei ihm am dichtesten ist)
  const offen = rg.luecke_max > 0 ? luecken.slice() : [];
  for (;;) {
    genommen.sort((a, b) => a.t - b.t);
    const punkte = [0, ...genommen.map((c) => c.t), dauer - rg.ende_frei];
    let bester = null;
    for (let k = 0; k + 1 < punkte.length; k++) {
      const a = punkte[k], b = punkte[k + 1];
      if (b - a <= rg.luecke_max + 1e-9) continue;
      for (const l of offen) {
        if (l.t <= a || l.t >= b || l.t > letzte(l.g) + 1e-9 || frei(l, l.t)) continue;
        const d = Math.abs(l.t - (a + b) / 2);
        if (!bester || d < bester.d - 1e-9) bester = { l, d };
      }
    }
    if (!bester) break;
    genommen.push({ ...bester.l });
    offen.splice(offen.indexOf(bester.l), 1);
  }
  // Ausdünnen. Wer fällt weg? Möglichst eins, dessen Satz noch ein anderes Geräusch hat (jeder Satz
  // wird bebildert und darf seinen Klang behalten), sonst das unwichtigste, sonst das leisere.
  //  a) mehr als fenster_max Geräusche in einem Fenster → eins aus diesem Fenster;
  //  b) mehr als im Schnitt erlaubt → an der dichtesten Stelle (kleinste Lücke, die beim Weglassen
  //     bliebe) eins der drei Nachbarn. Filmanfang und -ende zählen als offene Lücke (dicht_rand s),
  //     damit das erste Geräusch (Hook) möglichst drin bleibt.
  genommen.sort((a, b) => a.t - b.t);
  const rand = rg.dicht_rand ?? 6, N = rg.fenster_max;
  const satzVon = (t) => { let n = -1; (saetze || []).forEach((s, i) => { if (s.start <= t + 0.2) n = i; }); return n; };
  const allein = (c) => !genommen.some((u) => u !== c && satzVon(u.t) === satzVon(c.t));
  const streiche = (gruppe, grund) => {
    const c = gruppe.filter((x) => x && !x.fest)
      .sort((a, b) => (a.vorrang || 0) - (b.vorrang || 0) || allein(a) - allein(b) || Z._rang[b.g] - Z._rang[a.g] || a.staerke - b.staerke || b.t - a.t)[0];
    if (!c) return false;
    genommen.splice(genommen.indexOf(c), 1);
    weg.push({ ...c, grund });
    return true;
  };
  for (;;) {
    let fertig = true;
    for (let i = 0; i + N < genommen.length; i++) {
      if (genommen[i + N].t - genommen[i].t < rg.fenster - 1e-6 && streiche(genommen.slice(i, i + N + 1), `mehr als ${N} in ${rg.fenster} s`)) { fertig = false; break; }
    }
    if (!fertig) continue;
    if (genommen.length <= budget) break;
    let mitte = -1, luecke = Infinity;
    genommen.forEach((c, i) => {
      const vor = i > 0 ? genommen[i - 1].t : -rand, nach = i + 1 < genommen.length ? genommen[i + 1].t : dauer + rand;
      if (nach - vor < luecke && [i - 1, i, i + 1].some((j) => genommen[j] && !genommen[j].fest)) { luecke = nach - vor; mitte = i; }
    });
    if (mitte < 0 || !streiche([genommen[mitte - 1], genommen[mitte], genommen[mitte + 1]], 'zu viele (im Schnitt eins alle 2–3 s) – hier war es am dichtesten')) break;
  }
  return { genommen, weg };
}

function teppicheFertig(liste, Z, dauer) {
  const rg = Z.regeln;
  const nachG = new Map();
  for (const t of liste) {
    const x = { ...t, von: clamp(t.von, 0, dauer), bis: clamp(t.bis, 0, dauer) };
    if (!(x.bis > x.von)) continue;
    if (!nachG.has(x.g)) nachG.set(x.g, []);
    nachG.get(x.g).push(x);
  }
  const out = [];
  for (const l of nachG.values()) {
    l.sort((a, b) => a.von - b.von);
    let cur = null;
    for (const t of l) {
      if (cur && t.von <= cur.bis + rg.teppich_luecke) {
        cur.bis = Math.max(cur.bis, t.bis); cur.staerke = Math.max(cur.staerke, t.staerke); cur.mindestens = Math.max(cur.mindestens, t.mindestens);
        cur.fest = cur.fest || t.fest;
      } else { if (cur) out.push(cur); cur = { ...t }; }
    }
    if (cur) out.push(cur);
  }
  // zu kurze automatische Teppiche weglassen (die aus der Korrektur-Datei bleiben immer)
  return out.filter((t) => t.fest || t.bis - t.von >= Math.max(rg.teppich_min, t.mindestens || 0)).sort((a, b) => a.von - b.von || a.g.localeCompare(b.g));
}

// ---------------------------------------------------------------- Musik-Vorschlag
function musikVorschlag(plan, Z, dauer) {
  const M = Z.musik;
  const anteil = (pruef) => plan.szenen.reduce((sum, s) => sum + (pruef(s) ? Math.max(0, Math.min(s.bis, dauer) - s.von) : 0), 0) / Math.max(dauer, 1e-3);
  const aktionen = (s) => s.aktionen.filter((a) => a.was).map((a) => a.was);
  const effekte = (s) => s.effekte.map((e) => e.typ);
  if (M.kampf) {
    const n = plan.szenen.reduce((sum, s) => sum + aktionen(s).filter((a) => M.kampf.aktionen.includes(a)).length + effekte(s).filter((e) => M.kampf.effekte.includes(e)).length, 0);
    if (n >= (M.kampf.mindestens || 3)) return 'kampf';
  }
  if (M.weltraum) {
    const all = anteil((s) => M.weltraum.orte.includes(s.ort.name));
    const nacht = anteil((s) => M.weltraum.nacht.includes(s.licht.stimmung));
    if (all >= M.weltraum.anteil || (all > 0 && nacht >= M.weltraum.nacht_anteil)) return 'weltraum';
  }
  if (M.festlich) {
    const fest = anteil((s) => effekte(s).some((e) => (M.festlich.effekte || []).includes(e)) || s.requisiten.some((r) => (M.festlich.requisiten || []).includes(r.typ))
      || (M.festlich.licht || []).includes(s.licht.stimmung) || (s.licht.wechsel || []).some((w) => (M.festlich.licht || []).includes(w.zu)));
    if (fest >= M.festlich.anteil) return 'festlich';
  }
  if (M.spannend && anteil((s) => M.spannend.licht.includes(s.licht.stimmung) || (s.licht.wechsel || []).some((w) => M.spannend.licht.includes(w.zu))) >= M.spannend.anteil) return 'spannend';
  return M.standard;
}

// ---------------------------------------------------------------- Korrektur-Datei
function korrekturPfad(drehbuch) { return drehbuch.replace(/\.json$/i, '') + '.toene.json'; }

function muster(m) {
  const re = '^' + String(m).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$';
  return new RegExp(re, 'i');
}

function ladeKorrektur(datei, mod, zeiten, dauer, Z) {
  let wert;
  try { wert = mod.json.parseMitZeilen(fs.readFileSync(datei, 'utf8')).wert; } catch (e) { fehler(`Korrektur-Datei ${rel(datei)}: JSON-Fehler ${e.zeile ? 'in ' : ''}${e.message}`); }
  const wo = `Korrektur-Datei ${rel(datei)}`;
  if (!wert || typeof wert !== 'object' || Array.isArray(wert)) fehler(`${wo}: muss ein JSON-Objekt sein ({"aus": [...], "dazu": [...], "musik": "..."}).`);
  for (const k of Object.keys(wert)) if (!['aus', 'dazu', 'musik', 'notiz', 'notizen'].includes(k)) fehler(`${wo}: unbekanntes Feld „${k}“ (erlaubt: aus, dazu, musik).`);
  const aus = wert.aus ?? [];
  if (!Array.isArray(aus) || !aus.every((x) => typeof x === 'string' && x.trim())) fehler(`${wo}: „aus“ muss eine Liste von Mustern sein, z. B. ["ortswechsel:*", "wusch"].`);
  const zeit = (w, feld) => {
    try {
      const t = mod.zeit.loeseAnker(typeof w === 'string' && /^-?\d+(\.\d+)?$/.test(w.trim()) ? Number(w) : w, zeiten);
      if (t < 0 || t > dauer) fehler(`${wo}: ${feld} = ${t} s liegt außerhalb des Films (0–${r3(dauer)} s).`);
      return t;
    } catch (e) { if (e instanceof NutzerFehler) throw e; fehler(`${wo}: ${feld}: ${e.message}`); }
  };
  const cues = [], teppiche = [];
  const dazu = wert.dazu ?? [];
  if (!Array.isArray(dazu)) fehler(`${wo}: „dazu“ muss eine Liste sein.`);
  dazu.forEach((d, i) => {
    const f = `dazu[${i}]`;
    if (!d || typeof d !== 'object' || Array.isArray(d)) fehler(`${wo}: ${f} muss ein Objekt sein, z. B. {"zeit": "S05+0.3", "geraeusch": "pling", "staerke": 0.8}.`);
    for (const k of Object.keys(d)) if (!['zeit', 'von', 'bis', 'geraeusch', 'staerke', 'notiz'].includes(k)) fehler(`${wo}: ${f}: unbekanntes Feld „${k}“.`);
    if (d.staerke !== undefined && !(typeof d.staerke === 'number' && d.staerke > 0 && d.staerke <= 1)) fehler(`${wo}: ${f}.staerke muss eine Zahl über 0 bis 1 sein.`);
    if (Z._teppiche.includes(d.geraeusch)) {
      if (d.von == null || d.bis == null) fehler(`${wo}: ${f}: Teppich „${d.geraeusch}“ braucht "von" und "bis".`);
      const von = zeit(d.von, `${f}.von`), bis = zeit(d.bis, `${f}.bis`);
      if (!(bis > von)) fehler(`${wo}: ${f}: "bis" muss nach "von" liegen.`);
      teppiche.push({ von, bis, g: d.geraeusch, staerke: d.staerke ?? 0.4, quelle: `dazu:${d.geraeusch}@${String(d.von).replace(/\s+/g, '')}`, mindestens: 0, fest: true });
    } else if (Z._geraeusche.includes(d.geraeusch)) {
      if (d.zeit == null) fehler(`${wo}: ${f}: "zeit" fehlt (Anker wie im Drehbuch, z. B. "S05+0.3").`);
      const t = zeit(d.zeit, `${f}.zeit`);
      cues.push({ t: r3(t), g: d.geraeusch, staerke: d.staerke ?? 0.7, quelle: `dazu:${d.geraeusch}@${String(d.zeit).replace(/\s+/g, '')}` });
    } else {
      fehler(`${wo}: ${f}: „${d.geraeusch}“ ist kein vereinbartes Geräusch. Erlaubt: ${Z._geraeusche.join(', ')}; Teppiche: ${Z._teppiche.join(', ')}.`);
    }
  });
  if (wert.musik !== undefined && !(wert.musik === 'aus' || Z._stimmungen.includes(wert.musik))) fehler(`${wo}: „musik“ muss eine Stimmung (${Z._stimmungen.join(', ')}) oder "aus" sein.`);
  return { datei, aus: aus.map((m) => ({ text: m, re: muster(m.trim()) })), cues, teppiche, musik: wert.musik };
}

// ---------------------------------------------------------------- Ausgabe
function alsJson(o) {
  const zeilen = (l) => (l.length ? `[\n${l.map((x) => '    ' + JSON.stringify(x)).join(',\n')}\n  ]` : '[]');
  return `{\n  "version": ${o.version},\n  "dauer": ${o.dauer},\n  "cues": ${zeilen(o.cues)},\n  "teppiche": ${zeilen(o.teppiche)},\n  "musik_vorschlag": ${JSON.stringify(o.musik_vorschlag)}\n}\n`;
}

/** Alles berechnen (ohne Dateien zu schreiben). Liefert {ergebnis, weg, fehlt, korrektur, plan}. */
async function berechneToene(a) {
  const Z = ladeZuordnung(path.resolve(a.zuordnung || ZUORDNUNG));
  const { erg, zeiten, quelle, geschaetzt, db, mod } = await R.pruefeDatei({ drehbuch: a.drehbuch, zeiten: a.zeiten, nachlauf: a.nachlauf ?? 0.6 });
  if (erg.fehler.length) {
    const datei = rel(a.drehbuch);
    fehler(`${erg.fehler.length} Fehler im Drehbuch – erst beheben (node studio/anim/render.cjs --drehbuch ${datei} --pruefen):\n  ${erg.fehler.map((f) => `${datei}, ${mod.pruefen.formatiere(f)}`).join('\n  ')}`);
  }
  const plan = erg.plan;
  const ablauf = await import(pathToFileURL(path.join(ANIM, 'engine', 'ablauf.js')).href);
  const fps = a.fps ?? 30;
  const dauer = r3(R.bildAnzahl(plan.dauer, fps) / fps);
  const kp = korrekturPfad(a.drehbuch);
  const korrektur = !a.ohneKorrektur && fs.existsSync(kp) ? ladeKorrektur(kp, mod, zeiten, dauer, Z) : null;

  const { kand, teppiche, fehlt, schnitte } = sammle(plan, db, Z, ablauf, mod);
  const vmax = Z.regeln.vorlauf_max;
  const saetze = plan.zeiten.saetze || [];
  const satzFenster = Z.regeln.satzanfang_fenster ?? 0.06;
  // Anfang der Geräusch-Datei für einen sichtbaren Moment: um den Treffpunkt vorgezogen; fällt ein Wusch
  // ("satzanfang") genau auf einen Satzanfang, liegt sein Höhepunkt so viel vor dem ersten Wort
  const zeitFuer = (g, sichtbar) => {
    const o = Z.geraeusche[g];
    let moment = sichtbar;
    if (o.satzanfang !== undefined) {
      const satz = saetze.find((st) => Math.abs(st.start - sichtbar) <= satzFenster + 1e-9);
      if (satz) moment = Math.min(moment, satz.start - o.satzanfang);
    }
    return r3(Math.max(0, moment - clamp(o.vorlauf, 0, vmax)));
  };
  const wegMit = (x) => korrektur && korrektur.aus.find((m) => m.re.test(x.quelle) || m.re.test(x.g));
  const gestrichen = [];
  let liste = [];
  for (const c of kand) {
    const t = zeitFuer(c.g, c.sichtbar);
    const x = { ...c, t, grenze: r3(Math.max(t, c.grenze - (c.sichtbar - t))) };
    const m = wegMit(x);
    if (m) gestrichen.push({ ...x, grund: `Korrektur „${m.text}“` }); else liste.push(x);
  }
  liste = zusammenfassen(liste, Z.regeln.zusammen);
  if (korrektur) korrektur.cues = korrektur.cues.map((c) => ({ ...c, sichtbar: c.t, t: zeitFuer(c.g, c.t) }));
  // leiser Wusch für lange stille Strecken: Kandidaten auf jedem Schnitt
  const lg = Z.regeln.luecke_geraeusch || 'wusch';
  const luecken = schnitte.filter((sn) => sn.art === 'schnitt').map((sn) => ({ sichtbar: sn.t, t: zeitFuer(lg, sn.t), g: lg, staerke: Z.regeln.luecke_staerke ?? 0.3, quelle: `schnitt:luecke@${sn.anker}`, vorrang: -1, schicht: false }))
    .filter((x) => !wegMit(x)).map((x) => ({ ...x, grenze: x.t }));
  const { genommen, weg } = waehle(liste, korrektur ? korrektur.cues : [], Z, dauer, saetze, luecken);
  const tep = teppicheFertig(teppiche.filter((t) => !wegMit(t)).concat(korrektur ? korrektur.teppiche : []), Z, dauer);
  let musik = musikVorschlag(plan, Z, dauer);
  if (korrektur && korrektur.musik) musik = korrektur.musik;
  const ergebnis = {
    version: 1,
    dauer,
    cues: genommen.map((c) => ({ t: r3(c.t), geraeusch: c.g, staerke: r2(c.staerke), quelle: c.quelle })),
    teppiche: tep.map((t) => ({ von: r3(t.von), bis: r3(t.bis), geraeusch: t.g, staerke: r2(t.staerke), quelle: t.quelle })),
    musik_vorschlag: musik,
  };
  // Geräusche aus der Korrektur-Datei bleiben immer drin – aber sagen, wenn sie die Abstände brechen
  const hinweise = [];
  const hand = (korrektur ? korrektur.cues : []).slice().sort((x, y) => x.t - y.t);
  for (let i = 1; i < hand.length; i++) {
    const d = r3(hand[i].t - hand[i - 1].t);
    if (d < Z.regeln.abstand - 1e-6) hinweise.push(`„${hand[i - 1].quelle}“ und „${hand[i].quelle}“ liegen nur ${d} s auseinander (Regel: mindestens ${Z.regeln.abstand} s) – sie bleiben trotzdem drin.`);
  }
  return { ergebnis, weg: weg.concat(gestrichen).sort((x, y) => x.t - y.t), fehlt, hinweise, schnitte, korrektur, plan, quelle, geschaetzt };
}

async function main(argv = process.argv.slice(2)) {
  const a = argumente(argv);
  if (a.hilfe) { process.stdout.write(HILFE); return 0; }
  const r = await berechneToene(a);
  const e = r.ergebnis;
  if (r.geschaetzt) console.log(`Hinweis: Satzzeiten ${r.quelle} – für den fertigen Film --zeiten mit den echten Zeiten der Stimme angeben.`);
  for (const f of r.fehlt) console.log(`Hinweis: ${f} steht nicht in der Zuordnung (studio/ton/zuordnung.json) – bekommt kein Geräusch.`);
  for (const h of r.hinweise) console.log(`Hinweis: Korrektur-Datei: ${h}`);
  if (a.liste) {
    console.log(`Schnitte (${r.schnitte.length}):`);
    for (const s of r.schnitte) console.log(`  ${s.t.toFixed(3).padStart(7)} s  ${s.art.padEnd(13)} ${s.wo} @${s.anker}${s.ort ? `  (neuer Ort: ${s.ort})` : ''}`);
    console.log(`Geräusche (${e.cues.length}):`);
    for (const c of e.cues) console.log(`  ${c.t.toFixed(3).padStart(7)} s  ${c.geraeusch.padEnd(11)} ${c.staerke.toFixed(2)}  ${c.quelle}`);
    console.log(`Weggelassen (${r.weg.length}):`);
    for (const c of r.weg) console.log(`  ${c.t.toFixed(3).padStart(7)} s  ${c.g.padEnd(11)} ${c.staerke.toFixed(2)}  ${c.quelle}  – ${c.grund}`);
    console.log(`Teppiche (${e.teppiche.length}):`);
    for (const t of e.teppiche) console.log(`  ${t.von.toFixed(3).padStart(7)}–${t.bis.toFixed(3)} s  ${t.geraeusch} ${t.staerke.toFixed(2)}  ${t.quelle}`);
    console.log(`Musik: ${e.musik_vorschlag}`);
  }
  if (a.out) {
    const out = path.resolve(a.out);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const tmp = `${out}.teil`;
    fs.writeFileSync(tmp, alsJson(e));
    fs.renameSync(tmp, out);
  }
  const schnitt = e.cues.length ? (e.dauer / e.cues.length).toFixed(1) : '–';
  console.log(`OK: ${rel(a.drehbuch)} · ${e.cues.length} Geräusche (im Schnitt eins alle ${schnitt} s), ${e.teppiche.length} Teppich(e), Musik: ${e.musik_vorschlag} · Film ${e.dauer} s${r.korrektur ? ` · Korrektur: ${rel(r.korrektur.datei)}` : ''}${a.out ? ` → ${rel(a.out)}` : ''}`);
  return 0;
}

function fehlerAusgabe(err) {
  if (err instanceof NutzerFehler) console.error(`Fehler: ${err.message}`);
  else {
    console.error(`Interner Fehler: ${err && err.message ? String(err.message).split('\n')[0] : err}`);
    if (process.env.ANIM_DEBUG) console.error(err && err.stack);
    else console.error('(Details mit ANIM_DEBUG=1)');
  }
}

if (require.main === module) {
  main().then((code) => { process.exitCode = code; }).catch((e) => { fehlerAusgabe(e); process.exitCode = 1; });
}

module.exports = { main, argumente, berechneToene, ladeZuordnung, GERAEUSCHE, TEPPICHE, STIMMUNGEN };
