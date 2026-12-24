// KATALOG.md muss dem aktuellen Stand der Registries entsprechen (Doku veraltet nie).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { ANIM, render } from './hilfe.mjs';

const require = createRequire(import.meta.url);

test('KATALOG.md ist aktuell (sonst: npm run katalog)', async () => {
  const { erzeuge } = require(path.join(ANIM, 'katalog.cjs'));
  const neu = await erzeuge();
  const alt = fs.readFileSync(path.join(ANIM, 'KATALOG.md'), 'utf8');
  assert.ok(alt === neu, 'KATALOG.md ist veraltet – in studio/anim ausführen: npm run katalog');
});

test('jeder registrierte Name steht im Katalog', async () => {
  const mod = await render.ladeEngine();
  const alt = fs.readFileSync(path.join(ANIM, 'KATALOG.md'), 'utf8');
  for (const art of Object.keys(mod.registry.ARTEN)) {
    for (const n of mod.registry.namen(art)) assert.ok(alt.includes(`\`${n}\``), `${art}: ${n} fehlt im Katalog`);
  }
});
