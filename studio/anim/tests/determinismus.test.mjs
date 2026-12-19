// Determinismus: dasselbe Bild ist Byte für Byte gleich – egal in welcher Reihenfolge und in
// welchem Browser es entsteht (so rendern mehrere Browser parallel verschachtelte Bilder).
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { render, json, DATEN, DEMO, DEMO_ZEITEN, pruefe } from './hilfe.mjs';

async function seiteMit(plan, opt = {}) {
  const mod = await render.ladeEngine();
  const pw = render.ladePlaywright();
  const { srv, port } = await render.starteServer();
  const s = await render.oeffneSeite(pw, port, { breite: 216, hoehe: 384, aufwaermen: false, ...opt }, plan, mod);
  return { ...s, schliessen: async () => { await s.browser.close(); srv.close(); } };
}
const png = (s, t) => s.page.evaluate((x) => window.__anim.png(x), t);

test('Demo: gleiches Bild nach anderen Bildern und in einem frischen Browser', { timeout: 240000 }, async () => {
  const { plan } = await pruefe(json(DEMO), json(DEMO_ZEITEN));
  const a = await seiteMit(plan);
  const b = await seiteMit(plan, { aufwaermen: true });
  try {
    const zeiten = [4.3, 0.9, 11.4, 7.2, 2.6];    // Wohnzimmer, Effekte, Wurf, Straße, Text
    const erst = [];
    for (const t of zeiten) erst.push(await png(a, t));
    // andere Reihenfolge im selben Browser
    for (const [i, t] of [...zeiten.entries()].reverse()) assert.equal(await png(a, t), erst[i], `Bild bei ${t} s weicht ab (Reihenfolge)`);
    // anderer Browser (aufgewärmt = hat vorher jede Einstellung einmal gezeichnet)
    for (const [i, t] of zeiten.entries()) assert.equal(await png(b, t), erst[i], `Bild bei ${t} s weicht ab (zweiter Browser)`);
    assert.notEqual(erst[0], erst[1], 'verschiedene Zeiten müssen verschiedene Bilder geben');
  } finally { await a.schliessen(); await b.schliessen(); }
});

test('Überblendung, Weißblitz, Konfetti und gehaltenes Requisit sind deterministisch', { timeout: 240000 }, async () => {
  const { plan } = await pruefe(json(path.join(DATEN, 'mini.json')), json(path.join(DATEN, 'mini.zeiten.json')));
  const a = await seiteMit(plan);
  const b = await seiteMit(plan);
  try {
    const zeiten = [0.46, 0.5, 0.97, 1.3, 2.3, 2.8];   // mitten in der Überblendung, Blitz, Gehen, Konfetti
    const erst = [];
    for (const t of zeiten) erst.push(await png(a, t));
    for (const t of [2.8, 0.97, 0.5]) await png(b, t);
    for (const [i, t] of zeiten.entries()) assert.equal(await png(b, t), erst[i], `Bild bei ${t} s weicht ab`);
  } finally { await a.schliessen(); await b.schliessen(); }
});
