#!/usr/bin/env node
'use strict';
// Klötzchen-Animation: Drehbuch (JSON) + Satzzeiten → Hochformat-Video (H.264), vollautomatisch
// im Cloud-Container: Three.js in Headless-Chromium (SwiftShader), Bilder direkt in ffmpeg.
//
//   node studio/anim/render.cjs --drehbuch F --zeiten F --out F.mp4 [--fps N] [--breite W --hoehe H] [--nachlauf S] [--worker N]
//   node studio/anim/render.cjs --drehbuch F [--zeiten F] --pruefen
//   node studio/anim/render.cjs --drehbuch F [--zeiten F] --vorschau OUT.jpg
//   node studio/anim/render.cjs --drehbuch F [--zeiten F] --bild SEKUNDE OUT.jpg
//
// Ohne --zeiten werden die Satzzeiten aus studio/stories/<gleicher Name>.json (oder "sprechtext"
// im Drehbuch) geschätzt – gut für Entwürfe; für das fertige Video die echten Zeiten der Stimme
// angeben. Exit-Code 0 = ok, 1 = Fehler. Format des Drehbuchs: studio/anim/DREHBUCH.md.
//
// Als Modul (Tests): require('./render.cjs') liefert { ladeEngine, pruefeDatei, starteServer,
// oeffneSeite, ladePlaywright, NutzerFehler, … } – main() läuft nur beim direkten Aufruf.

const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');
const { spawn, spawnSync } = require('child_process');
const { pathToFileURL } = require('url');

const ANIM = __dirname;
const ENGINE = path.join(ANIM, 'engine');
const STUDIO = path.resolve(ANIM, '..');
const STORIES = path.join(STUDIO, 'stories');
const BROWSER_ARGS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const ABSTURZ = /crash|has been closed|Target closed|disconnected|Grafik verloren/i;   // so meldet sich ein abgestürzter Browser
const NEUSTARTS = 12;             // so oft darf ein Film insgesamt einen Browser neu starten
const NEUSTART_PAUSE_MS = Number(process.env.ANIM_NEUSTART_PAUSE_MS || 5000);
const FENSTER = 48;   // so viele Bilder dürfen die Browser dem Encoder höchstens voraus sein

class NutzerFehler extends Error {}
const fehler = (t) => { throw new NutzerFehler(t); };

const HILFE = `Klötzchen-Animation rendern (Drehbuch → Video)

Aufruf:
  node studio/anim/render.cjs --drehbuch DATEI --zeiten DATEI --out VIDEO.mp4 [Optionen]
  node studio/anim/render.cjs --drehbuch DATEI [--zeiten DATEI] --pruefen
  node studio/anim/render.cjs --drehbuch DATEI [--zeiten DATEI] --vorschau BOGEN.jpg
  node studio/anim/render.cjs --drehbuch DATEI [--zeiten DATEI] --bild SEKUNDE BILD.jpg

Optionen:
  --drehbuch DATEI   Drehbuch (studio/drehbuecher/NNN-name.json, Format: studio/anim/DREHBUCH.md)
  --zeiten DATEI     Satzzeiten der Stimme {"saetze":[{"nr","text","start","ende"}],"dauer"}.
                     Ohne: geschätzt aus studio/stories/<gleicher Name>.json bzw. "sprechtext".
  --out DATEI        Ziel-Video (.mp4, H.264 yuv420p, ohne Ton)
  --fps N            Bilder pro Sekunde (Standard 30)
  --breite W --hoehe H   Größe (Standard 1080 × 1920)
  --nachlauf S       so lange läuft das Bild nach der Sprache weiter (Standard 0.6 s)
  --pruefen          nur prüfen (Fehler mit Zeile und Einstellung), nichts rendern
  --vorschau DATEI   Kontaktbogen: je Einstellung ein Bild aus der Mitte (mit Nr., Zeit, Satz)
  --bild SEKUNDE DATEI   ein Einzelbild (Sekunden oder Anker wie S03+0.5); .png oder .jpg
  --worker N         parallele Browser (Standard: Anzahl CPU-Kerne, höchstens 4)
  --alt VIDEO.mp4 --neu LISTE   nur Geändertes neu rechnen: LISTE = Szenen-Namen und/oder Sekunden, mit Komma
                     ("E05_strahl,E18_himmel" oder "3.4-10.3,25.6-43"); alle anderen Bilder kommen aus dem alten
                     Video (gleiche Stimme, gleicher --nachlauf, gleiche Größe). Spart bei kleinen Korrekturen viel Zeit.
  --hilfe            diese Hilfe

Videolänge = (Sprechdauer + Nachlauf), auf ganze Bilder aufgerundet (nie kürzer als die Stimme).
`;

function argumente(argv) {
  const a = { fps: 30, breite: 1080, hoehe: 1920, nachlauf: 0.6, worker: Math.max(1, Math.min(4, os.cpus().length)) };
  const zahl = (name, wert, min, max, ganz = false) => {
    if (wert === undefined || wert.startsWith('--')) fehler(`${name} braucht einen Wert.`);
    const n = Number(wert);
    if (!Number.isFinite(n) || (ganz && !Number.isInteger(n))) fehler(`${name}: „${wert}“ ist keine ${ganz ? 'ganze ' : ''}Zahl.`);
    if (n < min || n > max) fehler(`${name}: ${n} liegt nicht zwischen ${min} und ${max}.`);
    return n;
  };
  const text = (name, wert) => { if (wert === undefined || wert.startsWith('--')) fehler(`${name} braucht einen Wert.`); return wert; };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    switch (k) {
      case '--drehbuch': a.drehbuch = text(k, argv[++i]); break;
      case '--zeiten': a.zeiten = text(k, argv[++i]); break;
      case '--out': a.out = text(k, argv[++i]); break;
      case '--fps': a.fps = zahl(k, argv[++i], 1, 60, true); break;
      case '--breite': a.breite = zahl(k, argv[++i], 64, 4096, true); a.breiteGesetzt = true; break;
      case '--hoehe': a.hoehe = zahl(k, argv[++i], 64, 4096, true); a.hoeheGesetzt = true; break;
      case '--nachlauf': a.nachlauf = zahl(k, argv[++i], 0, 10); break;
      case '--pruefen': a.pruefen = true; break;
      case '--vorschau': a.vorschau = text(k, argv[++i]); break;
      case '--bild': a.bild = { zeit: text(k, argv[++i]), datei: text(k, argv[++i]) }; break;
      case '--worker': a.worker = zahl(k, argv[++i], 1, 16, true); break;
      case '--alt': a.alt = text(k, argv[++i]); break;
      case '--neu': a.neu = text(k, argv[++i]); break;
      case '--qualitaet': a.qualitaet = zahl(k, argv[++i], 0.5, 1); break;
      case '--msaa': a.msaa = zahl(k, argv[++i], 0, 8, true); break;
      case '-h': case '--help': case '--hilfe': a.hilfe = true; break;
      default: fehler(`Unbekannte Option „${k}“. Hilfe: node studio/anim/render.cjs --hilfe`);
    }
  }
  if (a.hilfe) return a;
  if (!a.drehbuch) fehler('--drehbuch fehlt. Hilfe: node studio/anim/render.cjs --hilfe');
  const modi = [a.pruefen, a.vorschau, a.bild, a.out].filter(Boolean).length;
  if (modi === 0) fehler('Was soll passieren? --out VIDEO.mp4, --pruefen, --vorschau BOGEN.jpg oder --bild SEKUNDE BILD.jpg angeben.');
  if (modi > 1) fehler('Bitte nur eines von --out, --pruefen, --vorschau, --bild angeben.');
  if (a.breite % 2 || a.hoehe % 2) fehler('--breite und --hoehe müssen gerade Zahlen sein (H.264).');
  if (a.out && !/\.mp4$/i.test(a.out)) fehler('--out muss auf .mp4 enden.');
  if (Boolean(a.alt) !== Boolean(a.neu)) fehler('--alt VIDEO.mp4 und --neu LISTE gehören zusammen.');
  if (a.alt && !a.out) fehler('--alt/--neu gehen nur zusammen mit --out VIDEO.mp4.');
  if (a.alt && !fs.existsSync(a.alt)) fehler(`--alt: ${a.alt} gibt es nicht.`);
  if (a.alt && path.resolve(a.alt) === path.resolve(a.out)) fehler('--alt und --out dürfen nicht dieselbe Datei sein.');
  if (a.bild && !/\.(jpe?g|png)$/i.test(a.bild.datei)) fehler('--bild: Zieldatei muss auf .jpg oder .png enden.');
  if (a.vorschau && !/\.jpe?g$/i.test(a.vorschau)) fehler('--vorschau: Zieldatei muss auf .jpg enden.');
  return a;
}

// ---------------------------------------------------------------- Engine (ES-Module) in Node laden
let engineCache = null;
async function ladeEngine() {
  if (engineCache) return engineCache;
  const imp = (p) => import(pathToFileURL(p).href);
  const kern = await imp(path.join(ENGINE, 'kern.js'));
  const dateien = [];
  for (const ordner of kern.ERWEITERUNGS_ORDNER) {
    const dir = path.join(ENGINE, ordner);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js')).sort()) dateien.push(path.join(dir, f));
  }
  for (const d of dateien) {
    try { await imp(d); } catch (e) { fehler(`Erweiterung ${path.relative(ANIM, d)} konnte nicht geladen werden: ${e.message}`); }
  }
  const mod = {
    json: await imp(path.join(ENGINE, 'json.js')),
    zeit: await imp(path.join(ENGINE, 'zeit.js')),
    pruefen: await imp(path.join(ENGINE, 'pruefen.js')),
    registry: await imp(path.join(ENGINE, 'registry.js')),
    zeitlupe: await imp(path.join(ENGINE, 'zeitlupe.js')),
  };
  mod.erweiterungen = dateien.map((d) => '/' + path.relative(ANIM, d).split(path.sep).join('/'));
  engineCache = mod;
  return mod;
}

function rel(p) { return path.relative(process.cwd(), p) || p; }

function leseJson(datei, was, mod) {
  if (!fs.existsSync(datei)) fehler(`${was} „${datei}“ nicht gefunden.`);
  let text;
  try { text = fs.readFileSync(datei, 'utf8'); } catch (e) { fehler(`${was} „${datei}“ kann nicht gelesen werden: ${e.message}`); }
  try { return mod.json.parseMitZeilen(text); } catch (e) {
    if (e.zeile) fehler(`${was} ${rel(datei)}: JSON-Fehler in ${e.message}`);
    throw e;
  }
}

function findeGeschichte(db, dbDatei) {
  const kand = [];
  if (typeof db.geschichte === 'string' && db.geschichte) {
    if (db.geschichte.endsWith('.json')) kand.push(path.resolve(STUDIO, '..', db.geschichte), path.resolve(path.dirname(dbDatei), db.geschichte));
    else kand.push(path.join(STORIES, `${db.geschichte}.json`));
  }
  kand.push(path.join(STORIES, path.basename(dbDatei)));
  return kand.find((k) => fs.existsSync(k)) || null;
}

function ladeZeiten(a, db, mod) {
  if (a.zeiten) {
    const { wert } = leseJson(a.zeiten, 'Zeiten-Datei', mod);
    const f = mod.zeit.pruefeZeiten(wert);
    if (f.length) fehler(`Zeiten-Datei ${rel(a.zeiten)}: ${f.join(' ')}`);
    return { zeiten: wert, quelle: rel(a.zeiten) };
  }
  const g = findeGeschichte(db, a.drehbuch);
  if (g) {
    let story;
    try { story = JSON.parse(fs.readFileSync(g, 'utf8')); } catch (e) { fehler(`Geschichte ${rel(g)} ist kein gültiges JSON: ${e.message}`); }
    if (!story || typeof story.text !== 'string' || !story.text.trim()) fehler(`Geschichte ${rel(g)} hat keinen Sprechtext („text“).`);
    return { zeiten: mod.zeit.schaetzeZeiten(story.text), quelle: `geschätzt aus ${rel(g)}`, geschaetzt: true };
  }
  if (typeof db.sprechtext === 'string' && db.sprechtext.trim()) return { zeiten: mod.zeit.schaetzeZeiten(db.sprechtext), quelle: 'geschätzt aus "sprechtext" im Drehbuch', geschaetzt: true };
  fehler(`Keine Satzzeiten: --zeiten DATEI angeben (oder die Geschichte ${rel(path.join(STORIES, path.basename(a.drehbuch)))} anlegen).`);
}

/** Drehbuch-Datei lesen, Zeiten laden, prüfen. Liefert {erg, zeiten, quelle, geschaetzt, db, mod}. */
async function pruefeDatei(a) {
  const mod = await ladeEngine();
  const { wert: db, zeilen } = leseJson(a.drehbuch, 'Drehbuch', mod);
  const { zeiten, quelle, geschaetzt } = ladeZeiten(a, db, mod);
  const name = path.basename(a.drehbuch, '.json');
  const erg = mod.pruefen.pruefeDrehbuch(db, { zeilen, zeiten, nachlauf: a.nachlauf ?? 0.6, name });
  return { erg, zeiten, quelle, geschaetzt, db, mod };
}

function dauerText(s) {
  s = Math.round(s);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** Anzahl Bilder eines Films: aufgerundet, damit das Video nie kürzer als Sprache + Nachlauf ist. */
function bildAnzahl(dauer, fps) { return Math.ceil(dauer * fps - 1e-6); }

// ---------------------------------------------------------------- Server + Browser
const TYPEN = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.woff2': 'font/woff2', '.woff': 'font/woff', '.png': 'image/png', '.jpg': 'image/jpeg' };

function starteServer() {
  const eingang = new Map();     // nr → Buffer
  const warten = new Map();      // nr → resolve
  const srv = http.createServer((req, res) => {
    const u = new URL(req.url, 'http://127.0.0.1');
    if (req.method === 'POST' && u.pathname === '/__bild') {
      const teile = [];
      req.on('data', (c) => teile.push(c));
      req.on('end', () => {
        const nr = u.searchParams.get('nr');
        const buf = Buffer.concat(teile);
        if (warten.has(nr)) { warten.get(nr)(buf); warten.delete(nr); } else eingang.set(nr, buf);
        res.writeHead(200); res.end('ok');
      });
      return;
    }
    if (req.method !== 'GET') { res.writeHead(405); res.end(); return; }
    let p;
    try { p = decodeURIComponent(u.pathname); } catch (_) { res.writeHead(400); res.end(); return; }
    if (p === '/' || p === '/index.html') p = '/engine/seite.html';
    const ziel = path.normalize(path.join(ANIM, p));
    const erlaubt = [path.join(ANIM, 'engine') + path.sep, path.join(ANIM, 'node_modules', 'three') + path.sep, path.join(ANIM, 'node_modules', '@fontsource') + path.sep];
    if (!erlaubt.some((e) => ziel.startsWith(e))) { res.writeHead(404); res.end(); return; }
    fs.readFile(ziel, (err, data) => {
      if (err) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { 'Content-Type': TYPEN[path.extname(ziel)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      res.end(data);
    });
  });
  const holeBild = (nr) => new Promise((resolve) => {
    const k = String(nr);
    if (eingang.has(k)) { const b = eingang.get(k); eingang.delete(k); resolve(b); } else warten.set(k, resolve);
  });
  return new Promise((resolve, reject) => {
    srv.on('error', (e) => reject(new NutzerFehler(`Interner Webserver startet nicht: ${e.message}`)));
    srv.listen(0, '127.0.0.1', () => resolve({ srv, port: srv.address().port, holeBild }));
  });
}

function ladePlaywright() {
  try { return require('playwright'); } catch (e) {
    fehler('Playwright ist nicht installiert (require("playwright") schlägt fehl). In der Cloud-Umgebung ist es vorinstalliert; lokal: npm i -g playwright.');
  }
}

function pruefeAbhaengigkeiten() {
  for (const p of ['three/build/three.module.js', '@fontsource/fredoka/files/fredoka-latin-700-normal.woff2']) {
    if (!fs.existsSync(path.join(ANIM, 'node_modules', p))) fehler(`Pakete fehlen (node_modules/${p.split('/')[0]}…). Einmal ausführen: cd studio/anim && npm ci`);
  }
}

function kurz(m) { return String(m).replace(/^page\.evaluate: /, '').replace(/^Error: /, '').split('\n')[0]; }

/** Seite öffnen und Film vorbereiten; stürzt der Browser dabei ab (Arbeitsspeicher kurz voll), noch höchstens dreimal versuchen. */
async function oeffneSeite(pw, port, o, plan, mod) {
  for (let versuch = 1; ; versuch++) {
    try { return await oeffneSeiteEinmal(pw, port, o, plan, mod); } catch (e) {
      if (!ABSTURZ.test(e.message) || versuch >= 4) throw e;
      console.log(`  Browser beim Start abgestürzt – neuer Versuch ${versuch} von 3`);
      await new Promise((r) => setTimeout(r, NEUSTART_PAUSE_MS * versuch));
    }
  }
}

async function oeffneSeiteEinmal(pw, port, o, plan, mod) {
  let browser;
  try { browser = await pw.chromium.launch({ args: BROWSER_ARGS }); } catch (e) { fehler(`Chromium startet nicht: ${kurz(e.message)}`); }
  const page = await browser.newPage({ viewport: { width: Math.min(o.breite, 1920), height: Math.min(o.hoehe, 1920) } });
  const fehlerListe = [];
  page.on('pageerror', (e) => fehlerListe.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') fehlerListe.push(m.text());
    else if (process.env.ANIM_DEBUG) console.error(`  [Browser] ${m.text()}`);
  });
  if (process.env.ANIM_DEBUG) await page.addInitScript(() => { globalThis.__ANIM_DEBUG = true; });
  await page.goto(`http://127.0.0.1:${port}/engine/seite.html`);
  try {
    await page.waitForFunction('window.__bereit === true', null, { timeout: 60000 });
  } catch (e) {
    await browser.close();
    fehler(`Die Animations-Seite startet nicht: ${fehlerListe.join(' | ') || kurz(e.message)}`);
  }
  let info;
  try {
    info = await page.evaluate((arg) => window.__anim.laden(arg), { plan, breite: o.breite, hoehe: o.hoehe, msaa: o.msaa ?? 4, schatten: 2048, tonemapping: process.env.ANIM_TONEMAP || 'aces', erweiterungen: mod.erweiterungen, qualitaet: o.qualitaet ?? 0.95, probebau: !!o.probebau, aufwaermen: o.aufwaermen });
  } catch (e) {
    await browser.close();
    fehler(`Fehler beim Aufbauen der Szenen im Browser: ${kurz(e.message)}${fehlerListe.length ? ' | ' + fehlerListe.join(' | ') : ''}`);
  }
  return { browser, page, info, fehlerListe };
}

// ---------------------------------------------------------------- nur Geändertes neu rechnen (--alt/--neu)
/** Welche Bilder neu gezeichnet werden: Uint8Array mit 1 = neu. Liste aus Szenen-Namen und "von-bis" in Sekunden. */
function neueBilder(liste, plan, N, fps) {
  const neu = new Uint8Array(N);
  // ein Bild Rand auf beiden Seiten (Rundung an Schnitten)
  const markiere = (von, bis) => { for (let i = Math.max(0, Math.floor(von * fps) - 1); i < Math.min(N, Math.ceil(bis * fps) + 1); i++) neu[i] = 1; };
  // Szenen-Namen dürfen mehrfach vorkommen: dann gelten alle Szenen mit diesem Namen
  const szenen = new Map(); for (const s of plan.szenen) szenen.set(s.id, [...(szenen.get(s.id) || []), s]);
  for (const teil of liste.split(',').map((x) => x.trim()).filter(Boolean)) {
    let von; let bis;
    const m = teil.match(/^(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)$/);
    if (m) { von = Number(m[1]); bis = Number(m[2]); if (bis <= von) fehler(`--neu: „${teil}“ – das Ende liegt nicht nach dem Anfang.`); }
    else if (szenen.has(teil)) { for (const s of szenen.get(teil)) markiere(s.von, s.bis); continue; }
    else fehler(`--neu: „${teil}“ ist weder eine Szene noch „von-bis“ in Sekunden. Szenen: ${[...szenen.keys()].join(', ')}`);
    markiere(von, bis);
  }
  // Überblendungen zeigen zwei Einstellungen zugleich: Ist eine davon neu, wird die ganze Blende neu gerechnet.
  for (const s of plan.szenen) for (const e of s.einstellungen) {
    const u = e.uebergang;
    if (!u || !['ueberblendung', 'dissolve', 'crossfade'].includes(u.art)) continue;
    const von = e.von - u.dauer / 2; const bis = e.von + u.dauer / 2;
    let betroffen = false;
    for (let i = Math.max(0, Math.floor(von * fps)); i < Math.min(N, Math.ceil(bis * fps)); i++) if (neu[i]) betroffen = true;
    if (betroffen) markiere(von, bis);
  }
  return neu;
}

/** Liest ein Video Bild für Bild als JPEG (der Reihe nach): naechstes() → Buffer oder null am Ende. */
function altesVideo(datei) {
  const p = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-i', datei, '-an', '-f', 'image2pipe', '-c:v', 'mjpeg', '-q:v', '1', '-qmin', '1', 'pipe:1'], { stdio: ['ignore', 'pipe', 'pipe'] });
  let err = ''; p.stderr.on('data', (d) => { err += d; });
  const fertig = []; let rest = Buffer.alloc(0); let ende = false; let warte = null;
  const melde = () => { if (warte) { const w = warte; warte = null; w(); } };
  const ENDE = Buffer.from([0xff, 0xd9]);
  p.stdout.on('data', (d) => {
    let ab = Math.max(0, rest.length - 1);
    rest = rest.length ? Buffer.concat([rest, d]) : d;
    for (;;) {
      const i = rest.indexOf(ENDE, ab);
      if (i < 0) break;
      fertig.push(rest.subarray(0, i + 2)); rest = rest.subarray(i + 2); ab = 0;
    }
    if (fertig.length > 24) p.stdout.pause();
    melde();
  });
  p.on('close', () => { ende = true; melde(); });
  return {
    async naechstes() {
      while (!fertig.length && !ende) await new Promise((r) => { warte = r; });
      const b = fertig.shift() || null;
      if (fertig.length < 8) p.stdout.resume();
      return b;
    },
    fehler: () => err.trim(),
    stop() { try { p.kill('SIGKILL'); } catch (_) { /* egal */ } },
  };
}

function pruefeAltesVideo(datei, a, N) {
  const r = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-count_packets', '-show_entries', 'stream=width,height,r_frame_rate,nb_read_packets', '-of', 'json', datei], { encoding: 'utf8' });
  let v = null; try { v = JSON.parse(r.stdout).streams[0]; } catch (_) { /* unten */ }
  if (!v) fehler(`--alt: ${datei} lässt sich nicht lesen.`);
  const [z, n] = v.r_frame_rate.split('/').map(Number);
  if (v.width !== a.breite || v.height !== a.hoehe) fehler(`--alt: ${v.width}×${v.height} statt ${a.breite}×${a.hoehe}.`);
  if (Math.abs(z / n - a.fps) > 1e-6) fehler(`--alt: ${z / n} fps statt ${a.fps}.`);
  if (Number(v.nb_read_packets) !== N) fehler(`--alt: ${v.nb_read_packets} Bilder statt ${N} – andere Stimme oder anderer --nachlauf? Dann den ganzen Film rendern.`);
}

// ---------------------------------------------------------------- Modi
async function rendereVideo(a, plan, mod) {
  const ff = spawnSync('ffmpeg', ['-version']);
  if (ff.error) fehler('ffmpeg ist nicht installiert (wird für das Video gebraucht).');
  const N = bildAnzahl(plan.dauer, a.fps);
  let neu = null; let alt = null; let zahlNeu = N;
  if (a.alt) {
    pruefeAltesVideo(a.alt, a, N);
    neu = neueBilder(a.neu, plan, N, a.fps);
    zahlNeu = neu.reduce((x, y) => x + y, 0);
    if (!zahlNeu) fehler('--neu: kein einziges Bild betroffen.');
    console.log(`Nur Geändertes: ${zahlNeu} von ${N} Bildern neu, der Rest aus ${rel(path.resolve(a.alt))}`);
  }
  const out = path.resolve(a.out);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const tmp = out.replace(/\.mp4$/i, '.teil.mp4');
  const pw = ladePlaywright();
  const { srv, port, holeBild } = await starteServer();
  const worker = Math.max(1, Math.min(a.worker, zahlNeu));
  console.log(`Rendere ${rel(out)}: ${N} Bilder, ${a.breite}×${a.hoehe}, ${a.fps} fps, ${(N / a.fps).toFixed(2)} s, ${worker} Browser parallel …`);
  const seiten = [];
  const t0 = Date.now();
  let ffmpeg = null;
  try {
    for (let w = 0; w < worker; w++) seiten.push(oeffneSeite(pw, port, { ...a, probebau: w === 0 }, plan, mod));   // der erste baut jede Szene einmal zur Probe
    const offen = await Promise.all(seiten);
    console.log(`Grafik: ${offen[0].info.renderer} · Szenen aufgebaut in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
    ffmpeg = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(a.fps), '-i', 'pipe:0',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(a.fps), '-frames:v', String(N), '-movflags', '+faststart', '-an', '-f', 'mp4', tmp], { stdio: ['pipe', 'ignore', 'pipe'] });
    let ffErr = '';
    ffmpeg.stderr.on('data', (d) => { ffErr += d; });
    const ffEnde = new Promise((resolve) => ffmpeg.on('close', resolve));
    ffmpeg.stdin.on('error', () => {});
    let naechstes = 0;
    let geschrieben = 0;
    let abbruch = null;
    const weiter = [];   // wartende Browser (Gegendruck: nicht mehr als FENSTER Bilder vorauslaufen)
    const wecke = () => { while (weiter.length) weiter.shift()(); };
    const tStart = Date.now();
    let neustarts = 0;
    let testAbsturz = Number(process.env.ANIM_TEST_ABSTURZ || -1);
    const neuerBrowser = async (alter) => {
      try { await Promise.race([alter.browser.close(), new Promise((r) => setTimeout(r, 5000))]); } catch (_) { /* egal */ }
      for (let versuch = 1; ; versuch++) {
        await new Promise((r) => setTimeout(r, NEUSTART_PAUSE_MS * versuch));   // dem Speicher Zeit geben
        try { const n = await oeffneSeite(pw, port, a, plan, mod); seiten.push(Promise.resolve(n)); return n; } catch (e) { if (versuch >= 4 || abbruch) throw e; }
      }
    };
    const arbeite = async (s) => {
      while (!abbruch) {
        while (!abbruch && naechstes - geschrieben >= FENSTER) await new Promise((r) => weiter.push(r));
        if (abbruch) return;
        while (neu && naechstes < N && !neu[naechstes]) naechstes++;
        const nr = naechstes++;
        if (nr >= N) return;
        try {
          for (;;) {
            try {
              if (nr === testAbsturz) { testAbsturz = -1; await s.browser.close(); }   // nur für den Test des Absturz-Schutzes
              await s.page.evaluate(([t, url]) => window.__anim.bild(t, url), [nr / a.fps, `/__bild?nr=${nr}`]);
              break;
            } catch (e) {
              // Browser abgestürzt (meist: Arbeitsspeicher kurz voll) → neuen Browser öffnen und dasselbe Bild noch einmal zeichnen
              if (abbruch || !ABSTURZ.test(e.message) || neustarts >= NEUSTARTS) throw e;
              neustarts++;
              console.log(`  Browser abgestürzt bei Bild ${nr} (${kurz(e.message)}) – Neustart ${neustarts} von höchstens ${NEUSTARTS}`);
              s = await neuerBrowser(s);
            }
          }
        } catch (e) {
          abbruch = `Bild ${nr} (${(nr / a.fps).toFixed(2)} s) konnte nicht gezeichnet werden: ${kurz(e.message)}${s.fehlerListe.length ? ' | ' + s.fehlerListe.join(' | ') : ''}`;
          wecke();
          return;
        }
      }
    };
    const arbeiter = offen.map((s) => arbeite(s));
    const alleFertig = Promise.all(arbeiter);
    let naechsteMeldung = 0.1;
    if (a.alt) alt = altesVideo(a.alt);
    for (let nr = 0; nr < N; nr++) {
      if (abbruch) break;
      const altesBild = alt ? await alt.naechstes() : null;
      if (alt && !altesBild) { abbruch = `--alt: Bild ${nr} fehlt im alten Video ${alt.fehler()}`; wecke(); break; }
      const buf = neu && !neu[nr] ? altesBild : await Promise.race([holeBild(nr), alleFertig.then(() => (abbruch ? null : holeBild(nr)))]);
      if (!buf) break;
      if (!ffmpeg.stdin.write(buf)) await new Promise((r) => ffmpeg.stdin.once('drain', r));
      geschrieben = nr + 1;
      wecke();
      const anteil = (nr + 1) / N;
      if (anteil >= naechsteMeldung - 1e-9 || nr === N - 1) {
        const vergangen = (Date.now() - tStart) / 1000;
        const rest = vergangen / anteil - vergangen;
        console.log(`  ${String(Math.round(anteil * 100)).padStart(3)} % · Bild ${nr + 1}/${N} · ${dauerText(vergangen)} vergangen · noch ca. ${dauerText(rest)} · ${Math.round((vergangen * 1000) / (nr + 1))} ms/Bild`);
        while (naechsteMeldung <= anteil + 1e-9) naechsteMeldung += 0.1;
      }
    }
    await alleFertig;
    if (abbruch) fehler(abbruch);
    ffmpeg.stdin.end();
    const code = await ffEnde;
    if (code !== 0) fehler(`ffmpeg ist fehlgeschlagen: ${ffErr.trim().split('\n').slice(-3).join(' ')}`);
    fs.renameSync(tmp, out);
    const gesamt = (Date.now() - t0) / 1000;
    console.log(`Fertig: ${rel(out)} · ${N} Bilder = ${(N / a.fps).toFixed(3)} s (Sprache ${plan.sprechdauer.toFixed(2)} s + Nachlauf ${plan.nachlauf} s) · ${a.breite}×${a.hoehe} · ${a.fps} fps · ${dauerText(gesamt)} gesamt (${Math.round(((Date.now() - tStart) / N))} ms/Bild, ${worker} Browser)`);
  } finally {
    if (alt) alt.stop();
    if (ffmpeg && ffmpeg.exitCode === null) { try { ffmpeg.stdin.end(); } catch (_) { /* egal */ } ffmpeg.kill('SIGKILL'); }
    for (const s of seiten) { try { const x = await s; await x.browser.close(); } catch (_) { /* egal */ } }
    srv.close();
    if (fs.existsSync(tmp)) fs.rmSync(tmp, { force: true });
  }
}

function loeseZeitpunkt(mod, wert, zeiten) {
  try { return mod.zeit.loeseAnker(/^-?\d+(\.\d+)?$/.test(wert) ? Number(wert) : wert, zeiten); } catch (e) { fehler(`--bild: ${e.message}`); }
}

async function rendereBild(a, plan, mod, zeiten) {
  const t = loeseZeitpunkt(mod, a.bild.zeit, zeiten);
  if (t < 0 || t > plan.dauer) fehler(`--bild: ${t} s liegt außerhalb des Films (0–${plan.dauer.toFixed(2)} s).`);
  const pw = ladePlaywright();
  const { srv, port, holeBild } = await starteServer();
  let s;
  try {
    s = await oeffneSeite(pw, port, { ...a, aufwaermen: false }, plan, mod);
    const typ = /\.png$/i.test(a.bild.datei) ? 'image/png' : 'image/jpeg';
    const p = holeBild('bild');
    try { await s.page.evaluate(([tt, url, ty]) => window.__anim.bild(tt, url, ty), [t, '/__bild?nr=bild', typ]); } catch (e) { fehler(`Bild bei ${t.toFixed(2)} s konnte nicht gezeichnet werden: ${kurz(e.message)}`); }
    const buf = await p;
    fs.mkdirSync(path.dirname(path.resolve(a.bild.datei)), { recursive: true });
    fs.writeFileSync(a.bild.datei, buf);
    console.log(`Bild bei ${t.toFixed(2)} s gespeichert: ${rel(a.bild.datei)} (${a.breite}×${a.hoehe})`);
  } finally {
    if (s) await s.browser.close();
    srv.close();
  }
}

async function rendereVorschau(a, plan, mod) {
  const pw = ladePlaywright();
  const { srv, port, holeBild } = await starteServer();
  const b = a.breiteGesetzt ? a.breite : 540, h = a.hoeheGesetzt ? a.hoehe : Math.round((540 * a.hoehe) / a.breite / 2) * 2;
  let s;
  try {
    s = await oeffneSeite(pw, port, { ...a, breite: b, hoehe: h, aufwaermen: false }, plan, mod);
    const eintraege = plan.einstellungen.map((e) => {
      const sz = plan.szenen[e.szene];
      const sp = sz.einstellungen.find((x) => x.nr === e.nr);
      const tm = (e.von + e.bis) / 2;
      const k = sp.kamera;
      const was = k.preset ? `${k.preset}${typeof k.ziel === 'string' ? ' ' + k.ziel : Array.isArray(k.ziel) && typeof k.ziel[0] === 'string' ? ' ' + k.ziel.join('+') : ''}` : k.ansicht ? `Ansicht ${k.ansicht}` : 'frei';
      const satz = plan.zeiten.saetze.findIndex((x) => tm >= x.start - 0.05 && tm < x.ende + 0.3);
      return { t: tm, text: `Nr. ${e.nr} · ${tm.toFixed(2)} s${satz >= 0 ? ` · S${String(satz + 1).padStart(2, '0')}` : ''}\n${was}` };
    });
    const p = holeBild('blatt');
    try { await s.page.evaluate(([e, url]) => window.__anim.blatt(e, url, 6, 270), [eintraege, '/__bild?nr=blatt']); } catch (e) { fehler(`Kontaktbogen konnte nicht gezeichnet werden: ${kurz(e.message)}`); }
    const buf = await p;
    fs.mkdirSync(path.dirname(path.resolve(a.vorschau)), { recursive: true });
    fs.writeFileSync(a.vorschau, buf);
    console.log(`Kontaktbogen gespeichert: ${rel(a.vorschau)} (${eintraege.length} Einstellungen)`);
  } finally {
    if (s) await s.browser.close();
    srv.close();
  }
}

// ---------------------------------------------------------------- Hauptprogramm
async function main(argv = process.argv.slice(2)) {
  const a = argumente(argv);
  if (a.hilfe) { process.stdout.write(HILFE); return 0; }
  pruefeAbhaengigkeiten();
  const { erg, quelle, geschaetzt, zeiten, mod } = await pruefeDatei(a);
  const datei = rel(a.drehbuch);
  for (const w of erg.warnungen) console.log(`Warnung: ${datei}, ${mod.pruefen.formatiere(w)}`);
  if (erg.fehler.length) {
    for (const f of erg.fehler) console.error(`Fehler: ${datei}, ${mod.pruefen.formatiere(f)}`);
    console.error(`${erg.fehler.length} Fehler – bitte im Drehbuch korrigieren (Format: studio/anim/DREHBUCH.md).`);
    return 1;
  }
  const plan = erg.plan;
  if (geschaetzt) console.log(`Hinweis: Satzzeiten ${quelle} – für das fertige Video --zeiten mit den echten Zeiten der Stimme angeben.`);
  if (a.pruefen) {
    console.log(`OK: ${datei} · ${plan.szenen.length} Szene(n), ${plan.einstellungen.length} Einstellungen · Film ${plan.dauer.toFixed(2)} s (Sprache ${plan.sprechdauer.toFixed(2)} s + Nachlauf ${a.nachlauf} s) · Zeiten: ${quelle}`);
    return 0;
  }
  if (a.bild) { await rendereBild(a, plan, mod, zeiten); return 0; }
  if (a.vorschau) { await rendereVorschau(a, plan, mod); return 0; }
  await rendereVideo(a, plan, mod);
  return 0;
}

function fehlerAusgabe(e) {
  if (e instanceof NutzerFehler) console.error(`Fehler: ${e.message}`);
  else {
    console.error(`Interner Fehler: ${e && e.message ? kurz(e.message) : e}`);
    if (process.env.ANIM_DEBUG) console.error(e && e.stack);
    else console.error('(Details mit ANIM_DEBUG=1)');
  }
}

if (require.main === module) {
  main().then((code) => { process.exitCode = code; }).catch((e) => { fehlerAusgabe(e); process.exitCode = 1; });
}

module.exports = { main, argumente, ladeEngine, pruefeDatei, starteServer, oeffneSeite, ladePlaywright, bildAnzahl, NutzerFehler, BROWSER_ARGS, ANIM };
