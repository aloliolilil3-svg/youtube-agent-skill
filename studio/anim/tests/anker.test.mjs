// Satz-Anker → Sekunden, Satztrennung wie studio/queue.py, Prüfung der Zeiten-Datei.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loeseAnker, parseAnker, teileSaetze, pruefeZeiten, schaetzeZeiten, wortZeit } from '../engine/zeit.js';
import { DEMO_ZEITEN, json } from './hilfe.mjs';

const Z = json(DEMO_ZEITEN);

test('Sekunden als Zahl oder Text', () => {
  assert.equal(loeseAnker(3.5, Z), 3.5);
  assert.equal(loeseAnker('3.5', Z), 3.5);
  assert.equal(loeseAnker(0, Z), 0);
});

test('Satzanfang, -ende, -mitte und Versatz', () => {
  assert.equal(loeseAnker('S03', Z), 3.55);
  assert.equal(loeseAnker('S3', Z), 3.55);
  assert.equal(loeseAnker('s03', Z), 3.55);
  assert.equal(loeseAnker('S03+0.5', Z), 4.05);
  assert.equal(loeseAnker('S03-0.3', Z), 3.25);
  assert.equal(loeseAnker('S03 + 1', Z), 4.55);
  assert.equal(loeseAnker('S03.ende', Z), 6.55);
  assert.equal(loeseAnker('S03.mitte', Z), 5.05);
  assert.equal(loeseAnker('S03.ende+0.2', Z), 6.75);
});

test('Filmanfang und Sprachende', () => {
  assert.equal(loeseAnker('start', Z), 0);
  assert.equal(loeseAnker('start+0.2', Z), 0.2);
  assert.equal(loeseAnker('ende', Z), 11.9);
  assert.equal(loeseAnker('ende-1', Z), 10.9);
});

test('Wort im Satz (geschätzt, anteilig nach Zeichen)', () => {
  const t = loeseAnker('S03~Kuchen', Z);
  assert.ok(t > 3.55 && t < 6.55, `Wortzeit ${t} liegt nicht im Satz`);
  assert.ok(loeseAnker('S03~Fenster', Z) > t, 'späteres Wort muss später kommen');
  assert.equal(loeseAnker('S04~draussen', Z), 6.75, 'Umlaute dürfen als ae/oe/ue/ss geschrieben werden');
  assert.equal(wortZeit({ text: 'Hallo Welt', start: 1, ende: 2 }, 'Banane'), null);
});

test('Fehler: deutsche Meldungen', () => {
  assert.throws(() => loeseAnker('S07', Z), /Satz 7 gibt es nicht – der Text hat 6 Sätze \(S01 bis S06\)/);
  assert.throws(() => loeseAnker('S03~Banane', Z), /Das Wort „Banane“ kommt in Satz 3 nicht vor/);
  assert.throws(() => loeseAnker('quatsch', Z), /kein gültiger Zeitpunkt/);
  assert.throws(() => loeseAnker('S00', Z), /Sätze beginnen bei S01/);
  assert.ok(parseAnker({}).fehler.includes('Zahl (Sekunden) oder ein Anker'));
});

test('Sätze werden wie in studio/queue.py getrennt (nach . ! ? :)', () => {
  assert.deepEqual(teileSaetze('Hallo. Wie geht es? Gut: ja! Ende'), ['Hallo.', 'Wie geht es?', 'Gut:', 'ja!', 'Ende']);
  assert.deepEqual(teileSaetze('  Eins.  Zwei.  '), ['Eins.', 'Zwei.']);
  assert.deepEqual(teileSaetze('Es sind 3.5 Meter.'), ['Es sind 3.5 Meter.'], 'ohne Leerzeichen nach dem Punkt kein Schnitt');
  assert.deepEqual(teileSaetze('Das ist z.B. so.'), ['Das ist z.B.', 'so.'], 'wie Python: nach „z.B. “ wird geschnitten');
});

test('geschätzte Zeiten: lückenlos, Format der Stimme', () => {
  const g = schaetzeZeiten('Opas Kuchen kann fliegen. Mia staunt! Und dann?');
  assert.equal(g.saetze.length, 3);
  assert.deepEqual(pruefeZeiten(g), []);
  assert.ok(g.saetze.every((s, i) => s.nr === i + 1 && s.ende > s.start));
  assert.equal(g.dauer, g.saetze[2].ende);
});

test('Zeiten-Datei prüfen', () => {
  assert.deepEqual(pruefeZeiten(Z), []);
  assert.match(pruefeZeiten([]).join(' '), /JSON-Objekt/);
  assert.match(pruefeZeiten({ saetze: [], dauer: 1 }).join(' '), /„saetze“ fehlt oder ist leer/);
  assert.match(pruefeZeiten({ saetze: [{ start: 2, ende: 1 }], dauer: 3 }).join(' '), /liegt vor „start“/);
  assert.match(pruefeZeiten({ saetze: [{ start: 0, ende: 1 }], dauer: 0.5 }).join(' '), /nach „dauer“/);
});
