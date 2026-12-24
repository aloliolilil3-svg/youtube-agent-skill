// Gemeinsame Helfer für die Tests (node --test). Kein Test selbst.
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const TESTS = path.dirname(fileURLToPath(import.meta.url));
export const ANIM = path.resolve(TESTS, '..');
export const DATEN = path.join(TESTS, 'daten');
export const AUSGABE = path.join(TESTS, 'ausgabe');            // in .gitignore
export const DEMO = path.resolve(ANIM, '..', 'drehbuecher', '000-demo.json');
export const DEMO_ZEITEN = path.join(DATEN, '000-demo.zeiten.json');

const require = createRequire(import.meta.url);
export const render = require(path.join(ANIM, 'render.cjs'));

export function json(datei) { return JSON.parse(fs.readFileSync(datei, 'utf8')); }

/** CLI aufrufen: {code, out, err} */
export function cli(...args) {
  const r = spawnSync(process.execPath, [path.join(ANIM, 'render.cjs'), ...args], { cwd: ANIM, encoding: 'utf8', timeout: 600000 });
  return { code: r.status, out: r.stdout || '', err: r.stderr || '' };
}

/** Enthält ein Text einen JavaScript-Stacktrace? */
export const hatStack = (t) => /\n\s+at .+:\d+:\d+/.test(t) || /node:internal/.test(t);

/** Drehbuch (Objekt) prüfen wie render.cjs – mit Zeilennummern aus dem JSON-Text. */
export async function pruefe(db, zeiten, nachlauf = 0.6) {
  const mod = await render.ladeEngine();
  const text = typeof db === 'string' ? db : JSON.stringify(db, null, 2);
  const { wert, zeilen } = mod.json.parseMitZeilen(text);
  return mod.pruefen.pruefeDrehbuch(wert, { zeilen, zeiten, nachlauf, name: 'test' });
}

export function ausgabeOrdner(name) {
  const d = path.join(AUSGABE, name);
  fs.rmSync(d, { recursive: true, force: true });
  fs.mkdirSync(d, { recursive: true });
  return d;
}
