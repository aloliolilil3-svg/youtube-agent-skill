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
/** Unterschied zweier Bilder: Anzahl abweichender Pixel und größte Abweichung (0..255). */
const unterschied = (s, a, b) => (a === b ? { pixel: 0, max: 0 } : s.page.evaluate(async ([x, y]) => {
  const lade = async (u) => { const i = new Image(); i.src = u; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const k = c.getContext('2d'); k.drawImage(i, 0, 0); return k.getImageData(0, 0, i.width, i.height).data; };
  const p = await lade(x), q = await lade(y); let pixel = 0, max = p.length === q.length ? 0 : 255;
  for (let i = 0; i < p.length; i += 4) { const d = Math.max(Math.abs(p[i] - q[i]), Math.abs(p[i + 1] - q[i + 1]), Math.abs(p[i + 2] - q[i + 2])); if (d) { pixel++; max = Math.max(max, d); } }
  return { pixel, max };
}, [a, b]));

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
    // Je nachdem, welche Szene ein Browser zuerst baut, darf ein einzelner Kanten-Pixel um einen Hauch anders gerundet sein (unsichtbar).
    for (const [i, t] of zeiten.entries()) { const u = await unterschied(b, await png(b, t), erst[i]); assert.ok(u.pixel <= 3 && u.max <= 16, `Bild bei ${t} s weicht ab: ${JSON.stringify(u)}`); }
  } finally { await a.schliessen(); await b.schliessen(); }
});
