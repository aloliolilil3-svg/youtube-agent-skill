#!/usr/bin/env node
'use strict';
// Erzeugt den Katalog aller registrierten Bausteine (Orte mit Spots/Ansichten/Textflächen,
// Requisiten, Effekte, Aktionen, Ausdrücke, Figur-Optionen, Kamera-Presets und -Bewegungen,
// Lichtstimmungen, Übergänge) direkt aus den Registries – die Doku veraltet so nie.
//
//   node studio/anim/katalog.cjs > studio/anim/KATALOG.md
//   (oder in studio/anim: npm run katalog)
//
// Der Test tests/katalog.test.mjs prüft, dass KATALOG.md dem aktuellen Stand entspricht.

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { ladeEngine } = require('./render.cjs');

const md = (t) => String(t ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const code = (t) => `\`${t}\``;
const wert = (w) => {
  if (w === undefined) return '';
  if (typeof w === 'function') return '(automatisch)';
  if (typeof w === 'string') return w === '' ? '""' : code(w);
  return code(JSON.stringify(w));
};
const zahl = (x) => (typeof x === 'number' ? String(Math.round(x * 1000) / 1000) : '');
const aliasText = (e) => (e.aliase && e.aliase.length ? e.aliase.map(code).join(', ') : '–');

async function erzeuge() {
  const mod = await ladeEngine();
  const R = mod.registry;
  const imp = (p) => import(pathToFileURL(path.join(__dirname, 'engine', p)).href);
  const schema = await imp('schema.js');
  const farben = await imp('farben.js');
  const pruefen = await imp('pruefen.js');
  const zeit = await imp('zeit.js');
  const kamera = await imp('kamera.js');
  const out = [];
  const z = (s = '') => out.push(s);

  const paramTabelle = (parameter, leer = 'keine Parameter') => {
    const eintr = Object.entries(parameter || {});
    if (!eintr.length) { z(`_${leer}_`); z(); return; }
    z('| Parameter | Typ / Werte | Standard | Bedeutung |');
    z('|---|---|---|---|');
    for (const [n, s] of eintr) z(`| ${code(n)}${s.pflicht ? ' **(Pflicht)**' : ''} | ${md(schema.paramText(s))} | ${md(wert(s.standard))} | ${md(s.beschreibung || '')} |`);
    z();
  };

  z('# KATALOG – alle Bausteine der Klötzchen-Animation');
  z();
  z('_Automatisch erzeugt mit `node studio/anim/katalog.cjs > studio/anim/KATALOG.md` (oder `npm run katalog` in `studio/anim`). Nicht von Hand bearbeiten – neue Orte, Requisiten, Effekte, Aktionen usw. erscheinen hier, sobald ihre Datei registriert ist. Wie man sie benutzt: `DREHBUCH.md`._');
  z();
  const anzahl = Object.keys(R.ARTEN).map((a) => `${R.ARTEN[a]}: ${R.namen(a).length}`).join(' · ');
  z(`Stand: ${anzahl}`);
  z();
  z('Inhalt: [Orte](#orte) · [Requisiten](#requisiten) · [Effekte](#effekte) · [Aktionen](#aktionen) · [Ausdrücke](#ausdrücke) · [Figuren](#figuren) · [Kamera-Presets](#kamera-presets) · [Kamera-Bewegungen](#kamera-bewegungen) · [Lichtstimmungen](#lichtstimmungen) · [Übergänge](#übergänge) · [Ziele und Körperteile](#ziele-und-körperteile) · [Farben](#farben)');
  z();

  // ---------------------------------------------------------------- Orte
  z('## Orte');
  z();
  z('Im Drehbuch: `"ort": "name"` oder `"ort": {"name": "…", <Parameter>}`. Spots sind feste Plätze (Stehen, Sitzen, Liegen, Ablage) – mit Name statt Koordinaten ansprechen. Richtung in Grad: 0 = schaut nach +Z (zur Standard-Kamera), 90 = nach +X (Bild rechts), 180 = weg, 270/−90 = nach −X.');
  z();
  for (const o of R.eintraege('orte')) {
    z(`### ${code(o.name)}`);
    z();
    z(`${md(o.beschreibung)}`);
    z();
    // Standbild der Totale (node ortsbilder.cjs → katalog/<ort>.jpg), falls vorhanden
    if (fs.existsSync(path.join(__dirname, 'katalog', `${o.name}.jpg`))) { z(`<img src="katalog/${o.name}.jpg" width="180" alt="${o.name}">`); z(); }
    z(`Art: **${o.art === 'innen' ? 'innen' : 'außen'}** · Standardlicht: ${code(o.standard_licht || 'goldene_stunde')} · Aliase: ${aliasText(o)}${o.kamera_grenzen ? ` · Kamera bleibt im Raum: x ${o.kamera_grenzen.min[0]}…${o.kamera_grenzen.max[0]}, y ${o.kamera_grenzen.min[1]}…${o.kamera_grenzen.max[1]}, z ${o.kamera_grenzen.min[2]}…${o.kamera_grenzen.max[2]}` : ''}${o.vorne ? ` · Vorderseite: ${o.vorne}°` : ''}`);
    z();
    z('**Parameter**');
    z();
    paramTabelle(o.parameter);
    const std = schema.mitStandards(o.parameter || {}, {});
    const spots = R.spotsVon(o, std);
    z('**Spots**');
    z();
    z('| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |');
    z('|---|---|---|---|---|---|');
    for (const [n, s] of Object.entries(spots).sort((a, b) => a[0].localeCompare(b[0]))) {
      z(`| ${code(n)} | ${code(JSON.stringify(s.pos))} | ${s.richtung != null ? `${s.richtung}°` : '–'} | ${s.art || 'stehen'} | ${s.hoehe != null ? zahl(s.hoehe) : '–'} | ${md(s.beschreibung || '')} |`);
    }
    z();
    const ans = R.ansichtenVon(o, std);
    z('**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)');
    z();
    if (Object.keys(ans).length) {
      z('| Ansicht | Beschreibung |');
      z('|---|---|');
      for (const [n, s] of Object.entries(ans).sort((a, b) => a[0].localeCompare(b[0]))) z(`| ${code(n)} | ${md(s.beschreibung || '')} |`);
    } else z('_keine_');
    z();
    const tf = R.textflaechenVon(o, std);
    z('**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)');
    z();
    if (Object.keys(tf).length) {
      z('| Fläche | Beschreibung |');
      z('|---|---|');
      for (const [n, s] of Object.entries(tf).sort((a, b) => a[0].localeCompare(b[0]))) z(`| ${code(n)} | ${md(s.beschreibung || '')} |`);
    } else z('_keine_');
    z();
  }

  // ---------------------------------------------------------------- Requisiten
  z('## Requisiten');
  z();
  z('Im Drehbuch unter `"requisiten"` einer Szene: `{"id": "kuchen1", "typ": "kuchen", "spot": "tisch"}` (oder `"pos"`, oder `"an": "mia.hand_rechts"`), dazu die Parameter flach im selben Objekt. Allgemeine Felder: `id`, `typ`, `spot`, `pos`, `richtung`, `groesse` (Faktor), `an`, `von`, `bis`, `notiz`.');
  z();
  for (const e of R.eintraege('requisiten')) {
    z(`### ${code(e.name)}`);
    z();
    z(`${md(e.beschreibung)} · Größe ≈ ${zahl(e.groesse ?? 0.4)} m · Halten: ${e.griff === 'beide' ? 'mit beiden Händen' : 'mit einer Hand'} · Aliase: ${aliasText(e)}`);
    z();
    paramTabelle(e.parameter);
  }

  // ---------------------------------------------------------------- Effekte
  z('## Effekte');
  z();
  z('Im Drehbuch unter `"effekte"`: `{"typ": "konfetti", "von": "S04", "an": "mia"}`. Allgemeine Felder: `typ`, `von`, `bis` **oder** `dauer`, `an` (Figur, Figur.teil, Requisit, Spot) **oder** `pos` [x, y, z], `id`, `notiz`.');
  z();
  z('| Effekt | Beschreibung | Standarddauer | braucht Ort | Aliase |');
  z('|---|---|---|---|---|');
  for (const e of R.eintraege('effekte')) z(`| ${code(e.name)} | ${md(e.beschreibung)} | ${zahl(e.standard_dauer ?? 1.5)} s | ${e.welt ? 'nein (um die Kamera)' : e.braucht_ort ? 'ja (`an`/`pos`)' : 'nein'} | ${aliasText(e)} |`);
  z();
  for (const e of R.eintraege('effekte')) {
    if (!Object.keys(e.parameter || {}).length) continue;
    z(`**${code(e.name)}** – Parameter`);
    z();
    paramTabelle(e.parameter);
  }

  // ---------------------------------------------------------------- Aktionen
  z('## Aktionen');
  z();
  z('Im Drehbuch unter `"aktionen"`: `{"wer": "mia", "was": "winken", "von": "S02"}` plus Parameter flach im selben Objekt. Allgemeine Felder: `wer`, `was`, `von` (Standard: Szenenbeginn), `bis` **oder** `dauer`, `ausdruck` (wechselt dauerhaft den Gesichtsausdruck), `notiz`.');
  z();
  z('**Gesten** überlagern die Haltung (mehrere gleichzeitig möglich, z. B. gehen + winken). **Zustände** ändern Ort, Richtung, Haltung oder was in der Hand ist – sie dürfen sich bei derselben Figur nicht überschneiden.');
  z();
  for (const art of ['geste', 'zustand']) {
    z(`### ${art === 'geste' ? 'Gesten' : 'Zustände (Bewegung, Haltung, Requisiten)'}`);
    z();
    for (const e of R.eintraege('aktionen').filter((x) => x.art === art)) {
      z(`#### ${code(e.name)}`);
      z();
      const teile = [md(e.beschreibung)];
      if (e.standard_dauer != null) teile.push(`Standarddauer ${zahl(e.standard_dauer)} s`);
      if (e.ausdruck) teile.push(`Gesicht dabei: ${code(e.ausdruck)}`);
      if (e.modus === 'addieren') teile.push('wird zur Haltung addiert');
      if (e.mund) teile.push('Mund bewegt sich');
      teile.push(`Aliase: ${aliasText(e)}`);
      z(teile.join(' · '));
      z();
      paramTabelle(e.parameter);
    }
  }

  // ---------------------------------------------------------------- Ausdrücke
  z('## Ausdrücke');
  z();
  z('Gesichtsausdrücke (weich überblendet, ≈ 0.22 s): in der Platzierung `"ausdruck": "freude"` oder als Aktion `{"wer": "mia", "ausdruck": "schock", "von": "S05"}`. Gesten wie `jubeln` bringen ihren eigenen Ausdruck mit (nur solange die Geste läuft).');
  z();
  z('| Ausdruck | Beschreibung | Aliase |');
  z('|---|---|---|');
  for (const e of R.eintraege('ausdruecke')) z(`| ${code(e.name)} | ${md(e.beschreibung)} | ${aliasText(e)} |`);
  z();

  // ---------------------------------------------------------------- Figuren
  z('## Figuren');
  z();
  z('Die Besetzung steht oben im Drehbuch: `"figuren": {"mia": {"alter": "kind", "haare": "zopf", …}}`. Felder je Körper:');
  z();
  for (const k of R.eintraege('koerper')) {
    z(`### Körper ${code(k.name)}`);
    z();
    z(`${md(k.beschreibung)} Zusätzlich immer erlaubt: ${code('name')} (Anzeigename), ${code('koerper')}, ${code('notiz')}.`);
    z();
    paramTabelle(k.parameter);
    if (typeof k.masse === 'function' && k.parameter && k.parameter.alter && Array.isArray(k.parameter.alter.werte)) {
      z('| Alter | Höhe (m) | Augenhöhe (m) | Hüfte (m) | Kopf-Skala |');
      z('|---|---|---|---|---|');
      for (const alter of k.parameter.alter.werte) { const m = k.masse({ alter }); z(`| ${code(alter)} | ${zahl(m.hoehe)} | ${zahl(m.augen)} | ${zahl(m.huefte)} | ${zahl(m.kopfSkala)} |`); }
      z();
    }
  }
  z('### Frisuren (`haare`)');
  z();
  z('| Frisur | Beschreibung |');
  z('|---|---|');
  for (const e of R.eintraege('frisuren')) z(`| ${code(e.name)} | ${md(e.beschreibung)} |`);
  z();
  z('### Accessoires (`extras`, Liste)');
  z();
  z('| Accessoire | Ort | Beschreibung |');
  z('|---|---|---|');
  for (const e of R.eintraege('accessoires')) z(`| ${code(e.name)} | ${e.ort} | ${md(e.beschreibung)} |`);
  z();
  z('### Motive (`motiv`, Aufdruck vorne auf dem Oberteil)');
  z();
  z('| Motiv | Beschreibung |');
  z('|---|---|');
  for (const e of R.eintraege('motive')) z(`| ${code(e.name)} | ${md(e.beschreibung)} |`);
  z();

  // ---------------------------------------------------------------- Kamera
  z('## Kamera-Presets');
  z();
  z('`"kamera": "nah"` oder `{"preset": "nah", "ziel": "mia", …}`. Sichtbare Höhe = wie viel Meter am Motiv senkrecht ins Hochformat passen (für einen Erwachsenen von 1.95 m; Kinder werden kleiner gerahmt). Bild-y = wo das Motiv senkrecht sitzt (0 = oben, 1 = unten); die Ein-Wort-Untertitel stehen bei ≈ 0.58. Die Richtung plant die Engine pro Einstellung: vor dem Gesicht bzw. vor der laufenden Figur, zur Vorderseite des Orts hin, mit freier Sicht (siehe DREHBUCH.md).');
  z();
  z('| Preset | Wofür | Sichtbare Höhe | Bild-y | Kamerahöhe (Grad) | Winkel | Brennweite (fov) | Aliase |');
  z('|---|---|---|---|---|---|---|---|');
  for (const e of R.eintraege('kamera_presets')) {
    const s = e.standard || {};
    z(`| ${code(e.name)} | ${md(e.beschreibung)} | ${s.bildhoehe != null ? `${zahl(s.bildhoehe)} m${s.skala === 'kopf' ? ' (nach Kopfgröße)' : ''}` : '–'} | ${s.bild_y != null ? zahl(s.bild_y) : '–'} | ${s.elev != null ? `${zahl(s.elev)}°` : '–'} | ${s.winkel != null ? `±${zahl(s.winkel)}°` : '–'} | ${s.fov != null ? `${zahl(s.fov)}°` : '–'} | ${aliasText(e)} |`);
  }
  z();
  z('## Kamera-Bewegungen');
  z();
  z(`\`"bewegung": "name"\` (Stärke mit \`"staerke"\`, 1 = normal; Verlauf mit \`"easing"\`: ${Object.keys(zeit.EASING).filter((x) => ['linear', 'rein', 'raus', 'reinraus', 'sanft'].includes(x)).map(code).join(', ')}). Ohne Angabe: ${code(kamera.STANDARD_BEWEGUNG)}.`);
  z();
  z('| Bewegung | Beschreibung | Aliase |');
  z('|---|---|---|');
  for (const e of R.eintraege('kamera_bewegungen')) z(`| ${code(e.name)} | ${md(e.beschreibung)} | ${aliasText(e)} |`);
  z();

  // ---------------------------------------------------------------- Licht, Übergänge
  z('## Lichtstimmungen');
  z();
  z('`"licht": "nacht"` oder `{"stimmung": "tag", "wechsel": [{"zu": "sonnenuntergang", "von": "S05", "dauer": 2}]}` je Szene. Ohne Angabe: das Standardlicht des Orts.');
  z();
  z('| Stimmung | Beschreibung | Aliase |');
  z('|---|---|---|');
  for (const e of R.eintraege('licht')) z(`| ${code(e.name)} | ${md(e.beschreibung)} | ${aliasText(e)} |`);
  z();
  z('## Übergänge');
  z();
  z('In einer Einstellung: `"uebergang": "weissblitz"` oder `{"art": "schwarzblende", "dauer": 0.8}` – gilt für den Schnitt **in** diese Einstellung. Am Filmende: `"ende": {"uebergang": "schwarzblende", "dauer": 0.6}`.');
  z();
  z('| Übergang | Beschreibung | Standarddauer | Aliase |');
  z('|---|---|---|---|');
  for (const e of R.eintraege('uebergaenge')) z(`| ${code(e.name)} | ${md(e.beschreibung)} | ${zahl(e.standard_dauer ?? 0)} s | ${aliasText(e)} |`);
  z();

  // ---------------------------------------------------------------- Ziele, Farben
  z('## Ziele und Körperteile');
  z();
  z(`Ein Ziel (für \`ziel\`, \`an\`, \`blick\`, \`zu\` …) ist: eine Figur der Szene (\`"mia"\`), ein Körperteil (\`"mia.kopf"\`), eine Requisit-ID, ein Spot des Orts oder ein Punkt \`[x, y, z]\` in Metern. Körperteile: ${pruefen.TEILE.map(code).join(', ')}. \`"kamera"\` ist bei \`anschauen\`, \`blick\` und Richtungen erlaubt.`);
  z();
  z('## Farben');
  z();
  z('Farben sind `"#rrggbb"`, `"#rgb"` oder ein Name:');
  z();
  z('| Name | Hex | | Name | Hex |');
  z('|---|---|---|---|---|');
  const f = Object.entries(farben.FARBEN);
  for (let i = 0; i < f.length; i += 2) z(`| ${code(f[i][0])} | ${code(f[i][1])} | | ${f[i + 1] ? code(f[i + 1][0]) : ''} | ${f[i + 1] ? code(f[i + 1][1]) : ''} |`);
  z();
  z(`Hautfarben (\`haut\`): ${Object.entries(farben.HAUT).map(([n, h]) => `${code(n)} ${code(h)}`).join(', ')}.`);
  z();
  return out.join('\n');
}

module.exports = { erzeuge };

if (require.main === module) {
  erzeuge().then((t) => process.stdout.write(t)).catch((e) => {
    console.error(`Fehler: ${e && e.message ? e.message : e}`);
    process.exitCode = 1;
  });
}
