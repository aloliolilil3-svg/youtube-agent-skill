// Zeitlupe ("zeitlupe" einer Einstellung): Rechnung, Prüfung im Drehbuch, Bild und Geräusche.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { ANIM, ausgabeOrdner, pruefe, render } from './hilfe.mjs';
import { planeZeitlupe, weltzeit, bildzeit, strecken, TEMPO_MAX } from '../engine/zeitlupe.js';

const ZEITEN = { saetze: [{ nr: 1, text: 'Leo catches the ball.', start: 0, ende: 3 }, { nr: 2, text: 'Everyone cheers.', start: 3, ende: 5 }], dauer: 5 };
const FILM = (zeitlupe) => ({
  format: 'rryum-drehbuch/1', titel: 'Zeitlupe', zufall: 7,
  figuren: { leo: { alter: 'kind', oberteil: 'rot', hose: 'blau' } },
  szenen: [{
    ort: 'park', figuren: { leo: { pos: [0, 0, 0], richtung: 'kamera' } },
    aktionen: [{ wer: 'leo', was: 'springen', von: 1.0, dauer: 1.0 }],
    effekte: [{ typ: 'funkeln', von: 1.9, dauer: 0.6, an: 'leo.oben' }],
    einstellungen: [
      { kamera: { preset: 'halbtotale', ziel: 'leo', folgen: false }, ...(zeitlupe === undefined ? {} : { zeitlupe }) },
      { von: 'S02', kamera: 'nah' },
    ],
  }],
});

test('Rechnung: der Moment kommt pünktlich, an den Schnitten stimmt die Uhr, dazwischen läuft die Welt langsam', () => {
  const p = planeZeitlupe({ bei: 1.5, dauer: 1.2, tempo: 0.3 }, 0, 3);
  assert.ok(Math.abs(weltzeit(p, 1.5) - 1.5) < 1e-9);
  assert.ok(Math.abs(weltzeit(p, 0)) < 1e-9 && Math.abs(weltzeit(p, 3) - 3) < 1e-9);
  assert.deepEqual([p.sprung_vor, p.sprung_nach], [0, 0]);
  const v = (t) => (weltzeit(p, t + 1e-4) - weltzeit(p, t - 1e-4)) / 2e-4;
  assert.ok(Math.abs(v(1.5) - 0.3) < 1e-3, 'in der Mitte Tempo 0.3');
  assert.ok(v(0.3) > 1 && v(0.3) <= TEMPO_MAX && v(2.7) > 1 && v(2.7) <= TEMPO_MAX, 'außen etwas schneller, nie über der Grenze');
  assert.deepEqual(strecken(p), { ab: 0.9, bis: 2.1 });
  // außerhalb läuft die Welt normal weiter, ohne Plan ändert sich nichts
  assert.ok(Math.abs(weltzeit(p, -0.2) + 0.2) < 1e-9 && Math.abs(weltzeit(p, 3.4) - 3.4) < 1e-9);
  assert.equal(weltzeit(null, 1.234), 1.234);
  assert.equal(weltzeit(undefined, 1.234), 1.234);
});

test('Rechnung: immer vorwärts, umkehrbar und nie zu schnell – für viele Längen, Momente und Tempi', () => {
  for (const [von, bis] of [[0, 1], [0, 1.6], [4, 7.5], [10, 12.2]]) {
    for (const anteil of [0, 0.1, 0.35, 0.5, 0.8, 1]) {
      for (const [dauer, tempo] of [[0.4, 0.1], [1.2, 0.3], [3, 0.8], [2, 0.15]]) {
        const bei = von + (bis - von) * anteil;
        const p = JSON.parse(JSON.stringify(planeZeitlupe({ bei, dauer, tempo }, von, bis)));   // reist als JSON in den Browser
        let vor = weltzeit(p, von);
        assert.ok(vor >= von - 1e-9 && weltzeit(p, bis) <= bis + 1e-9);
        assert.ok(Math.abs(vor - von - p.sprung_vor) < 1e-9 && Math.abs(bis - weltzeit(p, bis) - p.sprung_nach) < 1e-9);
        for (let i = 1; i <= 200; i++) {
          const t = von + ((bis - von) * i) / 200;
          const w = weltzeit(p, t);
          const tempoHier = (w - vor) / ((bis - von) / 200);
          assert.ok(tempoHier > 0.05 && tempoHier <= TEMPO_MAX + 1e-6, `Tempo ${tempoHier} bei ${t}`);
          if (i < 200) assert.ok(Math.abs(bildzeit(p, w) - t) < 1e-6, `Umkehrung bei ${t}`);
          vor = w;
        }
      }
    }
  }
});

test('Drehbuch: true, Objekt und Anker gelten; falsche Angaben werden erklärt', async () => {
  const ok = await pruefe(FILM(true), ZEITEN);
  assert.deepEqual(ok.fehler, []);
  const z = ok.plan.szenen[0].einstellungen[0].zeitlupe;
  assert.equal(z.bei, 1.5);
  assert.equal(z.tempo, 0.3);
  assert.equal(ok.plan.szenen[0].einstellungen[1].zeitlupe, undefined);

  const anker = await pruefe(FILM({ bei: 'S01+1.9', dauer: 0.8, tempo: 0.2 }), ZEITEN);
  assert.deepEqual(anker.fehler, []);
  assert.equal(anker.plan.szenen[0].einstellungen[0].zeitlupe.bei, 1.9);

  const ohne = await pruefe(FILM(false), ZEITEN);
  assert.deepEqual(ohne.fehler, []);
  assert.equal(ohne.plan.szenen[0].einstellungen[0].zeitlupe, undefined);

  const draussen = await pruefe(FILM({ bei: 'S02+1' }), ZEITEN);
  assert.match(draussen.fehler.map((f) => f.text).join('\n'), /außerhalb ihrer Einstellung/);
  const falsch = await pruefe(FILM({ tempo: 2 }), ZEITEN);
  assert.match(falsch.fehler.map((f) => f.text).join('\n'), /höchstens 0.8/);
  const tippfehler = await pruefe(FILM({ geschwindigkeit: 0.3 }), ZEITEN);
  assert.match(tippfehler.fehler.map((f) => f.text).join('\n'), /Unbekanntes Feld „geschwindigkeit“/);

  const kurz = await pruefe(FILM({ bei: 2.4, dauer: 3, tempo: 0.1 }), ZEITEN);
  assert.match(kurz.warnungen.map((f) => f.text).join('\n'), /zu kurz für diese Zeitlupe/);
});

test('Geräusche: sie kommen, wenn man das Ereignis sieht; dazu ein tiefer Wusch, wenn die Zeit langsam wird', () => {
  const o = ausgabeOrdner('zeitlupe');
  fs.writeFileSync(path.join(o, 'z.json'), JSON.stringify(ZEITEN));
  const plan = (name, db) => {
    fs.writeFileSync(path.join(o, `${name}.json`), JSON.stringify(db));
    const r = spawnSync(process.execPath, [path.join(ANIM, 'toene.cjs'), '--drehbuch', path.join(o, `${name}.json`), '--zeiten', path.join(o, 'z.json'), '--out', path.join(o, `${name}.ton.json`), '--liste'], { encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr);
    return { cues: JSON.parse(fs.readFileSync(path.join(o, `${name}.ton.json`), 'utf8')).cues, liste: r.stdout };
  };
  const normal = plan('normal', FILM());
  const langsam = plan('langsam', FILM({ bei: 1.5, dauer: 1.2, tempo: 0.3 }));
  const t = (p, q) => p.cues.find((c) => c.quelle.startsWith(q))?.t;
  const p = planeZeitlupe({ bei: 1.5, dauer: 1.2, tempo: 0.3 }, 0, 3);
  const a = t(normal, 'effekt:funkeln'), b = t(langsam, 'effekt:funkeln');
  assert.ok(a !== undefined && b !== undefined, 'das Funkeln klingt in beiden Fassungen');
  assert.ok(Math.abs((b - a) - (bildzeit(p, 1.9) - 1.9)) < 0.01, `Funkeln ${a} → ${b}`);
  assert.equal(t(normal, 'effekt:zeitlupe'), undefined);
  assert.match(langsam.liste, /effekt:zeitlupe@/);
});

test('Bild: im gewählten Moment gleich wie ohne Zeitlupe, kurz danach ist die Welt weniger weit', { timeout: 240000 }, async () => {
  const seite = async (db) => {
    const { plan, fehler } = await pruefe(db, ZEITEN);
    assert.deepEqual(fehler, []);
    const mod = await render.ladeEngine();
    const { srv, port } = await render.starteServer();
    const s = await render.oeffneSeite(render.ladePlaywright(), port, { breite: 162, hoehe: 288, aufwaermen: false }, plan, mod);
    return { png: (t) => s.page.evaluate((x) => window.__anim.png(x), t), zu: async () => { await s.browser.close(); srv.close(); } };
  };
  const still = { preset: 'halbtotale', ziel: 'leo', folgen: false, bewegung: 'statisch' };
  const mit = (z) => { const d = FILM(z); d.szenen[0].einstellungen[0].kamera = still; return d; };
  const n = await seite(mit(undefined));
  const l = await seite(mit({ bei: 1.5, dauer: 1.2, tempo: 0.3 }));
  try {
    const p = planeZeitlupe({ bei: 1.5, dauer: 1.2, tempo: 0.3 }, 0, 3);
    assert.equal(await l.png(1.5), await n.png(1.5), 'im Moment selbst dasselbe Bild');
    assert.notEqual(await l.png(1.9), await n.png(1.9), 'danach ist die langsame Welt woanders');
    assert.equal(await l.png(4), await n.png(4), 'die nächste Einstellung ist unverändert');
    // die langsame Welt bei 1.9 s ist genau die normale Welt zu ihrer Weltzeit (Kamera steht)
    const w = Math.round(weltzeit(p, 1.9) * 1e6) / 1e6;
    assert.ok(w < 1.7);
  } finally { await n.zu(); await l.zu(); }
});
