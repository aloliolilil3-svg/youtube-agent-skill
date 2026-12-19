#!/usr/bin/env node
'use strict';
// Katalog-Bilder und Messung der Orte (Sets).
//
//   node studio/anim/ortsbilder.cjs                     → katalog/<ort>.jpg für alle Orte (360 × 640, ≤ 60 KB)
//   node studio/anim/ortsbilder.cjs park kueche         → nur diese Orte
//   node studio/anim/ortsbilder.cjs --messen [park …]   → ms pro Bild je Ort bei 1080 × 1920 (ein Browser)
//   node studio/anim/ortsbilder.cjs --requisiten DATEI.jpg   → Kontaktbogen aller Requisiten
//   node studio/anim/ortsbilder.cjs --effekte DATEI.jpg      → Kontaktbogen aller Effekte
//   Optionen: --ausgabe ORDNER (Standard: studio/anim/katalog), --bilder N (Messung, Standard 12)
//
// Jedes Bild zeigt die Ansicht „totale“ des Orts (oder die in `vorschau.ansicht` genannte) mit
// zwei Figuren für den Maßstab (Spots aus `vorschau.spots`). Die Messung rendert abwechselnd
// die Totale und eine Halbtotale auf eine Figur – mit Kantenglättung, Schatten und Bloom wie beim
// echten Video – und misst die Zeit pro Bild inklusive JPEG-Kodierung.

const fs = require('fs');
const path = require('path');
const render = require('./render.cjs');

const ANIM = __dirname;
const ZEITEN = { saetze: [{ nr: 1, text: 'Eins.', start: 0, ende: 1 }, { nr: 2, text: 'Zwei.', start: 1, ende: 2 }], dauer: 2 };
const FIGUREN = {
  kind: { alter: 'kind', haare: 'zoepfe', haarfarbe: 'dunkelbraun', oberteil: 'gelb', motiv: 'stern', motivfarbe: 'rot', hose: 'blau', schuhe: 'rot' },
  papa: { alter: 'erwachsen', haare: 'kurz', haarfarbe: 'braun', oberteil: '#5b8c5a', hose: 'dunkelgrau', schuhe: 'braun' },
};

function argumente(argv) {
  const a = { orte: [], ausgabe: path.join(ANIM, 'katalog'), bilder: 12 };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === '--messen') a.messen = true;
    else if (k === '--ausgabe') a.ausgabe = path.resolve(argv[++i]);
    else if (k === '--bilder') a.bilder = Math.max(2, Number(argv[++i]) || 12);
    else if (k === '--requisiten') a.requisiten = path.resolve(argv[++i]);
    else if (k === '--effekte') a.effekte = path.resolve(argv[++i]);
    else if (k === '--hilfe' || k === '-h') a.hilfe = true;
    else if (k.startsWith('--')) throw new render.NutzerFehler(`Unbekannte Option „${k}“.`);
    else a.orte.push(k);
  }
  return a;
}

/** Zwei Spots für die Maßstabs-Figuren: aus vorschau.spots, sonst die ersten Steh-Spots. */
function figurSpots(ort, spots) {
  const v = ort.vorschau || {};
  if (Array.isArray(v.spots) && v.spots.length) return v.spots.filter((s) => spots[s]).slice(0, 2);
  const steh = Object.entries(spots).filter(([, s]) => (s.art || 'stehen') === 'stehen').map(([n]) => n);
  const bevorzugt = ['mitte', 'gehweg_mitte', 'gehweg_links'].filter((n) => spots[n]);
  return [...new Set([...bevorzugt, ...steh])].slice(0, 2);
}

function drehbuchFuer(mod, name, { messen = false } = {}) {
  const R = mod.registry;
  const ort = R.hole('orte', name);
  const spots = R.spotsVon(ort, {});
  const fs2 = figurSpots(ort, spots);
  const figuren = {};
  if (fs2[0]) figuren.kind = { spot: fs2[0], ausdruck: 'freude' };
  if (fs2[1]) figuren.papa = { spot: fs2[1] };
  const ansicht = (ort.vorschau && ort.vorschau.ansicht) || 'totale';
  const einstellungen = [{ kamera: { ansicht } }];
  if (messen && fs2[0]) einstellungen.push({ von: 'S02', kamera: { preset: 'halbtotale', ziel: 'kind' } });
  return {
    format: 'rryum-drehbuch/1', titel: `Katalog ${name}`, zufall: 3,
    figuren: Object.fromEntries(Object.keys(figuren).map((k) => [k, FIGUREN[k]])),
    szenen: [{ ort: name, figuren, einstellungen }],
  };
}

async function planFuer(mod, db) {
  const erg = mod.pruefen.pruefeDrehbuch(db, { zeiten: ZEITEN, nachlauf: 0.6, name: 'katalog' });
  if (erg.fehler.length) throw new render.NutzerFehler(`Drehbuch für ${db.titel}: ${erg.fehler.map((f) => mod.pruefen.formatiere(f)).join(' | ')}`);
  return erg.plan;
}

async function bildAusSeite(page, t, zielB, zielH, maxBytes) {
  return page.evaluate(async ([tt, b, h, max]) => {
    window.__anim.film.renderAt(tt);
    const c = document.createElement('canvas'); c.width = b; c.height = h;
    const x = c.getContext('2d');
    x.imageSmoothingQuality = 'high';
    x.drawImage(window.__anim.welt.canvas, 0, 0, b, h);
    let q = 0.86, url;
    for (;;) {
      url = c.toDataURL('image/jpeg', q);
      const bytes = Math.floor((url.length - 23) * 3 / 4);
      if (bytes <= max || q < 0.4) break;
      q -= 0.06;
    }
    return { url, q };
  }, [t, zielB, zielH, maxBytes]);
}

async function stills(a, mod) {
  const R = mod.registry;
  const namen = a.orte.length ? a.orte.map((n) => R.kanonisch('orte', n) || n) : R.namen('orte');
  for (const n of namen) if (!R.hole('orte', n)) throw new render.NutzerFehler(`Ort „${n}“ unbekannt. Orte: ${R.namen('orte').join(', ')}`);
  fs.mkdirSync(a.ausgabe, { recursive: true });
  const pw = render.ladePlaywright();
  const { srv, port } = await render.starteServer();
  try {
    for (const n of namen) {
      const plan = await planFuer(mod, drehbuchFuer(mod, n));
      const s = await render.oeffneSeite(pw, port, { breite: 720, hoehe: 1280, aufwaermen: false, msaa: 4 }, plan, mod);
      try {
        const { url, q } = await bildAusSeite(s.page, 0.5, 360, 640, 60000);
        const buf = Buffer.from(url.split(',')[1], 'base64');
        const ziel = path.join(a.ausgabe, `${n}.jpg`);
        fs.writeFileSync(ziel, buf);
        console.log(`${n}: ${path.relative(process.cwd(), ziel)} (${Math.round(buf.length / 1024)} KB, Qualität ${q.toFixed(2)})${s.fehlerListe.length ? ' · Browser: ' + s.fehlerListe.join(' | ') : ''}`);
      } finally { await s.browser.close(); }
    }
  } finally { srv.close(); }
}

async function messen(a, mod) {
  const R = mod.registry;
  const namen = a.orte.length ? a.orte.map((n) => R.kanonisch('orte', n) || n) : R.namen('orte');
  const pw = render.ladePlaywright();
  const { srv, port, holeBild } = await render.starteServer();
  const zeilen = [];
  try {
    for (const n of namen) {
      const plan = await planFuer(mod, drehbuchFuer(mod, n, { messen: true }));
      const t0 = Date.now();
      const s = await render.oeffneSeite(pw, port, { breite: 1080, hoehe: 1920, aufwaermen: true }, plan, mod);
      const aufbau = Date.now() - t0;
      const info = await s.page.evaluate(() => {
        let meshes = 0, dreiecke = 0, lichter = 0, schattenwerfer = 0;
        const sz = window.__anim.film.szenen[0];
        sz.gruppe.traverse((o) => {
          if (o.isLight && o.type !== 'AmbientLight') lichter++;
          if (o.isMesh) { meshes++; if (o.castShadow) schattenwerfer++; const g = o.geometry; const n = g.index ? g.index.count / 3 : g.attributes.position.count / 3; dreiecke += n * (o.isInstancedMesh ? o.count : 1); }
        });
        return { meshes, dreiecke: Math.round(dreiecke), lichter, schattenwerfer };
      });
      const N = a.bilder;
      const zeiten = [];
      for (let i = 0; i < N; i++) {
        const t = (i % 2 ? 1.05 : 0.05) + (i / N) * 0.9;
        const p = holeBild(`m${i}`);
        const tt = Date.now();
        await s.page.evaluate(([x, url]) => window.__anim.bild(x, url), [t, `/__bild?nr=m${i}`]);
        await p;
        zeiten.push(Date.now() - tt);
      }
      const r = await s.page.evaluate(() => {
        const info = window.__anim.welt.renderer.info;
        info.autoReset = false; info.reset();
        window.__anim.film.renderAt(1.5);
        const x = { calls: info.render.calls, dreiecke: info.render.triangles };
        info.autoReset = true;
        return x;
      });
      await s.browser.close();
      zeiten.sort((x, y) => x - y);
      const median = zeiten[Math.floor(zeiten.length / 2)];
      const mittel = Math.round(zeiten.reduce((x, y) => x + y, 0) / zeiten.length);
      zeilen.push({ n, median, mittel, aufbau, ...info, calls: r.calls });
      console.log(`${n}: Median ${median} ms/Bild, Mittel ${mittel} ms (${N} Bilder 1080×1920, ein Browser) · Aufbau+Aufwärmen ${(aufbau / 1000).toFixed(1)} s · ${info.meshes} Meshes, ${info.dreiecke} Dreiecke, ${info.schattenwerfer} Schattenwerfer, ${info.lichter} Lichter · ${r.calls} Draw-Calls im letzten Bild`);
    }
  } finally { srv.close(); }
  console.log('\n| Ort | ms/Bild (Median) | Meshes | Draw-Calls | Dreiecke | Lichter |');
  console.log('|---|---|---|---|---|---|');
  for (const z of zeilen) console.log(`| \`${z.n}\` | ${z.median} | ${z.meshes} | ${z.calls} | ${z.dreiecke} | ${z.lichter} |`);
}

/** Kontaktbogen: je Requisit bzw. Effekt eine Zelle (Detail-Kamera auf einem neutralen Ort). */
async function bogen(mod, art, datei) {
  const R = mod.registry;
  const namen = R.namen(art);
  const pro = 18;
  const pw = render.ladePlaywright();
  const { srv, port, holeBild } = await render.starteServer();
  try {
    for (let teil = 0; teil * pro < namen.length; teil++) {
      const liste = namen.slice(teil * pro, (teil + 1) * pro);
      const saetze = liste.map((n, i) => ({ nr: i + 1, text: `${n}.`, start: i * 2, ende: i * 2 + 2 }));
      const zeiten = { saetze, dauer: liste.length * 2 };
      const szenen = liste.map((n, i) => {
        const s = { von: i === 0 ? undefined : `S${String(i + 1).padStart(2, '0')}`, ort: art === 'requisiten' ? 'strasse_vorstadt' : 'wohnzimmer', figuren: {}, einstellungen: [] };
        if (art === 'requisiten') {
          const e = R.hole('requisiten', n);
          s.requisiten = [{ id: 'x', typ: n, pos: [0, 0.016, 2.6], richtung: 25 }];
          const g = e.groesse || 0.4;
          const d = 0.35 + g * 1.25;
          s.einstellungen.push({ kamera: { pos: [d * 0.45, g * 0.55 + 0.12 + d * 0.25, 2.6 + d], blick: [0, g * 0.4, 2.6], fov: 42 } });
        } else {
          const e = R.hole('effekte', n);
          s.figuren = { kind: { spot: 'mitte', ausdruck: 'wow' } };
          const von = `S${String(i + 1).padStart(2, '0')}`;
          const extra = {
            bewegen: { req: [{ id: 'x', typ: 'toaster', pos: [-0.9, 0, 0.9] }], p: { requisit: 'x', nach: [1.3, 0, 0.9], huepfer: 3 } },
            oeffnen: { req: [{ id: 'x', typ: 'kuehlschrank', pos: [1.3, 0, 0.2], richtung: -30 }], p: { requisit: 'x' } },
            schweben: { req: [{ id: 'x', typ: 'buch', pos: [0.9, 0, 1.0] }, { id: 'y', typ: 'heft', pos: [-0.3, 0, 1.0] }, { id: 'z', typ: 'stift', pos: [0.2, 0, 1.2] }], p: { requisiten: ['x', 'y', 'z'], hoehe: 1.0 } },
          }[n];
          if (extra) s.requisiten = extra.req;
          s.effekte = [{ typ: n, ...(e.welt ? {} : { an: n === 'frost' || n === 'platsch' || n === 'staubwolke' || n === 'regenbogen' || n === 'feuerwerk' ? 'geschenk_platz' : 'kind' }), ...(extra ? extra.p : {}), von, dauer: 1.6 }];
          if (n === 'frost' || n === 'platsch' || n === 'staubwolke' || n === 'regenbogen' || n === 'feuerwerk') { s.effekte[0].an = undefined; s.effekte[0].pos = [0.6, 0.01, 1.2]; delete s.effekte[0].an; }
          s.einstellungen.push({ kamera: n === 'feuerwerk' || n === 'regenbogen' ? { pos: [0.3, 1.2, 2.8], blick: [0.4, 2.0, -1], fov: 70 } : { preset: 'amerikanisch', ziel: 'kind' } });
        }
        if (i === 0) delete s.von;
        return s;
      });
      const db = { format: 'rryum-drehbuch/1', titel: `Bogen ${art}`, zufall: 5, figuren: art === 'effekte' ? { kind: FIGUREN.kind } : {}, szenen };
      const erg = mod.pruefen.pruefeDrehbuch(db, { zeiten, nachlauf: 0.6, name: 'bogen' });
      if (erg.fehler.length) throw new render.NutzerFehler(erg.fehler.map((f) => mod.pruefen.formatiere(f)).join(' | '));
      const s = await render.oeffneSeite(pw, port, { breite: 432, hoehe: 768, aufwaermen: false }, erg.plan, mod);
      try {
        const eintraege = liste.map((n, i) => ({ t: i * 2 + (art === 'effekte' ? 0.7 : 1), text: n }));
        const p = holeBild('bogen');
        await s.page.evaluate(([e, url]) => window.__anim.blatt(e, url, 6, 216), [eintraege, '/__bild?nr=bogen']);
        const buf = await p;
        const ziel = teil ? datei.replace(/\.jpe?g$/i, `_${teil + 1}.jpg`) : datei;
        fs.mkdirSync(path.dirname(ziel), { recursive: true });
        fs.writeFileSync(ziel, buf);
        console.log(`Bogen ${art} ${teil + 1}: ${ziel}${s.fehlerListe.length ? ' · Browser: ' + s.fehlerListe.join(' | ') : ''}`);
      } finally { await s.browser.close(); }
    }
  } finally { srv.close(); }
}

async function main() {
  const a = argumente(process.argv.slice(2));
  if (a.hilfe) { console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(2, 16).map((z) => z.replace(/^\/\/ ?/, '')).join('\n')); return; }
  const mod = await render.ladeEngine();
  if (a.requisiten) return bogen(mod, 'requisiten', a.requisiten);
  if (a.effekte) return bogen(mod, 'effekte', a.effekte);
  if (a.messen) return messen(a, mod);
  return stills(a, mod);
}

if (require.main === module) {
  main().catch((e) => {
    console.error(`Fehler: ${e && e.message ? e.message.split('\n')[0] : e}`);
    if (process.env.ANIM_DEBUG) console.error(e && e.stack);
    process.exitCode = 1;
  });
}

module.exports = { drehbuchFuer, figurSpots };
