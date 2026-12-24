// Figuren, Tiere, Möbel-Haustiere, Kleidung, Ausdrücke und die zusätzlichen Aktionen
// (engine/figuren-extra/*, engine/aktionen/*): Registrierung, Prüfer, reine Funktionen, Determinismus.
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { render, json, DATEN, ANIM, pruefe } from './hilfe.mjs';

const mod = await render.ladeEngine();
const R = mod.registry;
const FIG = path.join(DATEN, 'figuren.json'), FIG_Z = path.join(DATEN, 'figuren.zeiten.json');

test('Körper, Ausdrücke, Aktionen und Figur-Optionen sind registriert', () => {
  for (const k of ['mensch', 'hund', 'katze', 'hamster', 'vogel', 'ente', 'kuehlschrank', 'sofa', 'stehlampe', 'toaster']) assert.ok(R.hole('koerper', k), `Körper ${k}`);
  const pflicht = ['freude', 'lachen', 'wow', 'traurig', 'weinen', 'wuetend', 'angst', 'schlafen', 'zwinkern', 'nachdenklich', 'verliebt', 'ekel', 'ueberrascht', 'stolz', 'verwirrt', 'schuechtern', 'schreck', 'sternchenaugen', 'schwindelig', 'muede'];
  for (const a of pflicht) assert.ok(R.hole('ausdruecke', a), `Ausdruck ${a}`);
  assert.ok(R.namen('ausdruecke').length >= 45);
  const aktionen = ['gehen_zu', 'rennen_zu', 'springen', 'hopsen', 'winken', 'zeigen', 'hinsetzen', 'aufstehen', 'hinlegen', 'schlafen', 'tanzen', 'roboter_tanz', 'ententanz', 'jubeln', 'klatschen', 'schulterzucken', 'facepalm',
    'nicken', 'kopfschuetteln', 'anschauen', 'drehen', 'umfallen', 'ausrutschen', 'umarmen', 'abklatschen', 'aufheben', 'halten', 'geben', 'essen', 'trinken', 'denken', 'angstsprung', 'schleichen_zu', 'knopf_druecken',
    'tuer_oeffnen', 'freudendrehung', 'lesen', 'treten', 'schwimmen_zu', 'paddeln_zu', 'schweben', 'schweben_zu', 'landen', 'gleiten_zu', 'jagen', 'im_kreis_rennen', 'huepfen_zu', 'fliegen_zu', 'flattern', 'wedeln', 'warten',
    'gaehnen', 'strecken', 'kopf_kratzen', 'fuss_tippen', 'umschauen', 'zappeln'];
  for (const a of aktionen) assert.ok(R.hole('aktionen', a), `Aktion ${a}`);
  // englische Namen aus dem Auftrag als Aliase
  for (const a of ['walk_to', 'run_to', 'jump', 'hop', 'wave', 'point', 'sit', 'stand_up', 'lie_down', 'sleep', 'dance', 'cheer', 'clap', 'shrug', 'nod', 'shake_head', 'look_at', 'turn', 'fall_over', 'slip', 'hug', 'high_five',
    'pick_up', 'hold', 'give', 'eat', 'drink', 'think', 'scared_jump', 'tiptoe', 'push_button', 'open_door', 'celebrate_spin', 'read', 'kick', 'swim', 'paddle', 'float', 'skate', 'chase', 'idle', 'wag', 'flap', 'fly']) {
    assert.ok(R.hole('aktionen', a), `Alias ${a}`);
  }
  assert.ok(R.namen('frisuren').length >= 20);
  for (const a of ['brille', 'kappe', 'schleife', 'kopfhoerer', 'rucksack', 'krone', 'schal', 'schuerze', 'laborkittel', 'umhang', 'schwimmbrille']) assert.ok(R.hole('accessoires', a), a);
  for (const m of ['stern', 'herz', 'streifen', 'blitz', 'zahl']) assert.ok(R.hole('motive', m), m);
  const P = R.hole('koerper', 'mensch').parameter;
  for (const w of ['senior', 'kleinkind']) assert.ok(P.alter.werte.includes(w));
  for (const w of ['hose', 'shorts', 'rock', 'kleid', 'badehose', 'badeanzug']) assert.ok(P.unterteil.werte.includes(w));
  assert.ok(R.hole('requisiten', 'menge') && R.hole('effekte', 'leine'));
});

test('Maße der Körper sind stimmig (Kamera, Wege, Sitzen, Liegen)', () => {
  for (const k of R.eintraege('koerper')) {
    for (const a of [{}, { groesse: 2 }, { alter: 'kind' }]) {
      const m = k.masse(a);
      for (const f of ['skala', 'kopfSkala', 'huefte', 'kopfMitte', 'hoehe', 'augen', 'breite', 'schritt']) assert.ok(Number.isFinite(m[f]) && m[f] > 0, `${k.name}.${f}`);
      assert.ok(m.kopfMitte < m.hoehe + 1e-9, `${k.name}: Kopf unter der Oberkante`);
      for (const f of ['b', 'l', 't']) assert.ok(m.bein[f] > 0 && m.torso.b > 0 && m.kopf.h > 0, `${k.name}.bein.${f}`);
    }
  }
  assert.ok(R.hole('koerper', 'mensch').masse({ alter: 'senior' }).hoehe < 1.95);
  assert.ok(R.hole('koerper', 'mensch').masse({ alter: 'kleinkind' }).hoehe < R.hole('koerper', 'mensch').masse({ alter: 'kind' }).hoehe);
  assert.ok(R.hole('koerper', 'hund').masse({ groesse: 2 }).hoehe > 1.5 * R.hole('koerper', 'hund').masse({}).hoehe);
});

test('Prüfer: Drehbuch mit Tieren, Möbeln, Kleidung, Menge und Leine ist fehlerfrei', async () => {
  const e = await pruefe(json(FIG), json(FIG_Z));
  assert.deepEqual(e.fehler, []);
  assert.equal(e.plan.figuren.opa.haarfarbe, '#c9ccd1', 'Senioren bekommen automatisch graue Haare');
  assert.equal(e.plan.figuren.mia.unterteil, 'rock');
  assert.equal(e.plan.figuren.bello.koerper, 'hund');
});

test('Prüfer: verständliche Fehler bei falschen Figur-Optionen', async () => {
  const db = json(FIG);
  db.figuren.mia.unterteil = 'rok';
  db.figuren.bello.fell = 'regenbogen';
  db.figuren.brummi.inhalt = 'pizza';
  const e = await pruefe(db, json(FIG_Z));
  const t = e.fehler.map((f) => f.text).join(' | ');
  assert.match(t, /„rok“ ist nicht erlaubt.*Meintest du „rock“\?/);
  assert.match(t, /„regenbogen“ ist keine Farbe/);
  assert.match(t, /„pizza“ ist nicht erlaubt\. Erlaubt: eis, essen, leer/);
});

test('Prüfer: Sitzende/Liegende dürfen nicht schleichen oder gleiten', async () => {
  const db = json(FIG);
  db.szenen[1].aktionen.push({ wer: 'opa', was: 'hinsetzen', von: 'S02' }, { wer: 'opa', was: 'gleiten_zu', ziel: 'tuer', von: 'S02+1' });
  db.szenen[1].aktionen = db.szenen[1].aktionen.filter((a) => a.was !== 'zittern');
  const e = await pruefe(db, json(FIG_Z));
  assert.match(e.fehler.map((f) => f.text).join(' '), /opa sitzt gerade – vor „gleiten_zu“ erst „aufstehen“/);
});

test('Alle Gesten liefern endliche Teilposen (jede Zeit, Haltung, Körper)', () => {
  const rauschen = Array.from({ length: 12 }, (_, i) => (x) => Math.sin(x * (1.3 + i * 0.17) + i));
  for (const e of R.eintraege('aktionen').filter((x) => x.art === 'geste')) {
    const p = mod.registry.hole('aktionen', e.name);
    const params = {};
    for (const [n, s] of Object.entries(p.parameter || {})) params[n] = typeof s.standard === 'function' ? undefined : s.standard;
    if (p.parameter && p.parameter.ziel) params.ziel = undefined;
    for (const koerper of ['mensch', 'hund', 'kuehlschrank']) {
      const masse = R.hole('koerper', koerper).masse({});
      for (const haltung of ['stehen', 'sitzen', 'liegen']) {
        const info = { masse, rauschen, phase: 0.4, haltung, zielRichtung: () => ({ gier: 0.3, nick: -0.1 }) };
        const d = e.standard_dauer || 1.5;
        for (const l of [0, 0.01, d * 0.33, d * 0.5, d * 0.99, d, d + 0.2]) {
          const teil = e.pose(l, d, params, info) || {};
          for (const [k, v] of Object.entries(teil)) {
            if (!Array.isArray(v)) continue;
            assert.ok(v.length === 3 && v.every(Number.isFinite), `${e.name} (${koerper}, ${haltung}) bei ${l.toFixed(2)} s: ${k} = ${JSON.stringify(v)}`);
          }
        }
      }
    }
  }
});

test('Zustände sind reine Funktionen der Zeit und enden in ihrem Endzustand', async () => {
  const e = await pruefe(json(FIG), json(FIG_Z));
  const sz = e.plan.szenen[1];
  const { kompiliereSzene } = await import(pathToFileURL(path.join(ANIM, 'engine', 'ablauf.js')).href);
  const k = kompiliereSzene(sz, e.plan.figuren, e.plan.seed);
  for (const [id, f] of Object.entries(k.figuren)) {
    for (const seg of f.segmente) {
      const a = seg.plan.wurzel(0.3 * (seg.bis - seg.von)), b = seg.plan.wurzel(0.3 * (seg.bis - seg.von));
      assert.deepEqual(a, b, `${id}: ${seg.name} gleich bei gleicher Zeit`);
      const ende = seg.plan.wurzel(seg.bis - seg.von);
      assert.ok(Math.abs(ende.x - seg.ende.x) < 0.02 && Math.abs(ende.z - seg.ende.z) < 0.02, `${id}: ${seg.name} endet am Endpunkt`);
    }
  }
  const bello = k.figuren.bello;
  assert.equal(bello.segmente.map((s) => s.name).join(','), 'schweben,paddeln_zu');
  assert.ok(bello.segmente[1].ende.y > 0.4, 'paddelt in der Luft (bleibt auf der Schwebehöhe)');
});

test('Tiere, Möbel-Haustiere, Menge und Leine rendern deterministisch', { timeout: 300000 }, async () => {
  const { plan } = await pruefe(json(FIG), json(FIG_Z));
  const pw = render.ladePlaywright();
  const { srv, port } = await render.starteServer();
  const a = await render.oeffneSeite(pw, port, { breite: 216, hoehe: 384, aufwaermen: false }, plan, mod);
  const b = await render.oeffneSeite(pw, port, { breite: 216, hoehe: 384, aufwaermen: true }, plan, mod);
  const png = (s, t) => s.page.evaluate((x) => window.__anim.png(x), t);
  try {
    const zeiten = [0.5, 1.2, 2.0, 2.9, 3.5];
    const erst = [];
    for (const t of zeiten) erst.push(await png(a, t));
    for (const [i, t] of [...zeiten.entries()].reverse()) assert.equal(await png(a, t), erst[i], `Bild bei ${t} s weicht ab (Reihenfolge)`);
    for (const [i, t] of zeiten.entries()) assert.equal(await png(b, t), erst[i], `Bild bei ${t} s weicht ab (zweiter Browser)`);
  } finally { await a.browser.close(); await b.browser.close(); srv.close(); }
});
