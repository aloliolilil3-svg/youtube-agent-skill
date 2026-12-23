// Kommandozeile: Exit-Codes (0 = ok, 1 = Fehler), deutsche Meldungen, nie ein Stacktrace.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { cli, hatStack, DEMO, DEMO_ZEITEN, DATEN, ausgabeOrdner } from './hilfe.mjs';

test('--hilfe → 0', () => {
  const r = cli('--hilfe');
  assert.equal(r.code, 0);
  assert.match(r.out, /Aufruf:/);
});

test('ohne Argumente / unbekannte Option / zwei Modi → 1 mit Erklärung', () => {
  for (const [args, muster] of [
    [[], /--drehbuch fehlt/],
    [['--drehbuch', DEMO, '--quatsch'], /Unbekannte Option „--quatsch“/],
    [['--drehbuch', DEMO], /Was soll passieren\?/],
    [['--drehbuch', DEMO, '--pruefen', '--out', 'x.mp4'], /nur eines von/],
    [['--drehbuch', DEMO, '--out', 'x.mov'], /muss auf \.mp4 enden/],
    [['--drehbuch', DEMO, '--fps', 'viele', '--pruefen'], /keine ganze Zahl/],
    [['--drehbuch', DEMO, '--breite', '1081', '--pruefen'], /gerade Zahlen/],
  ]) {
    const r = cli(...args);
    assert.equal(r.code, 1, args.join(' '));
    assert.match(r.err, muster);
    assert.ok(!hatStack(r.err + r.out), `Stacktrace bei ${args.join(' ')}:\n${r.err}`);
  }
});

test('--pruefen: gültig → 0, Datei fehlt → 1, JSON kaputt → 1, Drehbuchfehler → 1', () => {
  let r = cli('--drehbuch', DEMO, '--zeiten', DEMO_ZEITEN, '--pruefen');
  assert.equal(r.code, 0, r.err);
  assert.match(r.out, /^OK: .*8 Einstellungen · Film 12\.50 s/m);

  r = cli('--drehbuch', 'gibt/es/nicht.json', '--pruefen');
  assert.equal(r.code, 1);
  assert.match(r.err, /Drehbuch „gibt\/es\/nicht\.json“ nicht gefunden/);

  const d = ausgabeOrdner('cli');
  const kaputt = path.join(d, 'kaputt.json');
  fs.writeFileSync(kaputt, '{\n  "figuren": {},\n  "szenen": [\n    { "ort": "wohnzimmer", },\n  ]\n}\n');
  r = cli('--drehbuch', kaputt, '--zeiten', DEMO_ZEITEN, '--pruefen');
  assert.equal(r.code, 1);
  assert.match(r.err, /JSON-Fehler in Zeile 4, Spalte \d+: Komma vor „}“ ist in JSON nicht erlaubt/);

  const falsch = path.join(d, 'falsch.json');
  fs.writeFileSync(falsch, JSON.stringify({ figuren: { mia: {} }, szenen: [{ ort: 'wohnzimmer', figuren: { mia: { spot: 'mitte' } }, einstellungen: [{ kamera: 'nha' }] }] }, null, 2));
  r = cli('--drehbuch', falsch, '--zeiten', DEMO_ZEITEN, '--pruefen');
  assert.equal(r.code, 1);
  assert.match(r.err, /Fehler: .*falsch\.json, Zeile \d+ · Szene 1 › Einstellung 1 \(Nr\. 1\) › kamera: „nha“ ist weder Kamera-Preset noch Ansicht des Orts\..*Meintest du „nah“\?/);
  assert.match(r.err, /1 Fehler – bitte im Drehbuch korrigieren/);
  for (const t of [r.err, r.out]) assert.ok(!hatStack(t));
});

test('Zeiten-Datei fehlerhaft → 1', () => {
  const d = ausgabeOrdner('cli-zeiten');
  const z = path.join(d, 'z.json');
  fs.writeFileSync(z, JSON.stringify({ saetze: [{ nr: 1, text: 'x', start: 2, ende: 1 }], dauer: 3 }));
  const r = cli('--drehbuch', DEMO, '--zeiten', z, '--pruefen');
  assert.equal(r.code, 1);
  assert.match(r.err, /Zeiten-Datei .*„ende“ \(1\) liegt vor „start“ \(2\)/);
});

test('ohne --zeiten: geschätzt aus "sprechtext" (Hinweis), Exit 0', () => {
  const r = cli('--drehbuch', DEMO, '--pruefen');
  assert.equal(r.code, 0, r.err);
  assert.match(r.out, /Hinweis: Satzzeiten geschätzt aus "sprechtext"/);
});

test('--bild außerhalb des Films / falscher Anker → 1', () => {
  let r = cli('--drehbuch', DEMO, '--zeiten', DEMO_ZEITEN, '--bild', '99', path.join(DATEN, '..', 'ausgabe', 'x.jpg'));
  assert.equal(r.code, 1);
  assert.match(r.err, /99 s liegt außerhalb des Films \(0–12\.50 s\)/);
  r = cli('--drehbuch', DEMO, '--zeiten', DEMO_ZEITEN, '--bild', 'S12', path.join(DATEN, '..', 'ausgabe', 'x.jpg'));
  assert.equal(r.code, 1);
  assert.match(r.err, /Satz 12 gibt es nicht/);
});

test('Browser stürzt mitten im Film ab → Neustart, Film wird trotzdem Bild für Bild gleich fertig', () => {
  const d = ausgabeOrdner('absturz');
  const mini = ['--drehbuch', path.join(DATEN, 'mini.json'), '--zeiten', path.join(DATEN, 'mini.zeiten.json'), '--breite', '108', '--hoehe', '192', '--fps', '5', '--worker', '1'];
  const ganz = path.join(d, 'ganz.mp4'); const geflickt = path.join(d, 'geflickt.mp4');
  let r = cli(...mini, '--out', ganz);
  assert.equal(r.code, 0, r.err);
  assert.ok(!/abgestürzt/.test(r.out));
  process.env.ANIM_TEST_ABSTURZ = '4'; process.env.ANIM_NEUSTART_PAUSE_MS = '50';
  try { r = cli(...mini, '--out', geflickt); } finally { delete process.env.ANIM_TEST_ABSTURZ; delete process.env.ANIM_NEUSTART_PAUSE_MS; }
  assert.equal(r.code, 0, r.err);
  assert.match(r.out, /Browser abgestürzt bei Bild 4 .* – Neustart 1 von höchstens 12/);
  assert.deepEqual(fs.readFileSync(geflickt), fs.readFileSync(ganz), 'Film nach dem Neustart muss gleich sein');
});
