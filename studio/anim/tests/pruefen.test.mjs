// Prüfer (--pruefen): Fehler mit Zeile, Ort im Drehbuch und „Meintest du …?“, Warnungen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { pruefe, json, DEMO, DEMO_ZEITEN, render } from './hilfe.mjs';

const Z = json(DEMO_ZEITEN);
const basis = () => ({
  format: 'rryum-drehbuch/1', titel: 'T',
  figuren: { mia: { alter: 'kind' }, opa: {} },
  szenen: [{ ort: 'wohnzimmer', figuren: { mia: { spot: 'mitte' }, opa: { spot: 'sessel' } }, aktionen: [], einstellungen: [{ kamera: 'nah' }, { von: 'S02', kamera: 'gross' }, { von: 'S04', kamera: 'totale' }] }],
});
const texte = (e) => e.fehler.map((f) => f.text).join('\n');

test('Demo-Drehbuch ist fehlerfrei und hat die richtige Länge', async () => {
  const e = await pruefe(json(DEMO), Z);
  assert.deepEqual(e.fehler, []);
  assert.equal(e.plan.dauer, 12.5);
  assert.equal(e.plan.einstellungen.length, 8);
  assert.equal(e.plan.szenen[1].von, 6.75, 'Szene 2 beginnt bei S04');
});

test('unbekannte Namen mit Vorschlag', async () => {
  const db = basis();
  db.szenen[0].ort = 'wohnzimer';
  let e = await pruefe(db, Z);
  assert.match(texte(e), /Ort „wohnzimer“.*Meintest du „wohnzimmer“\?/);
  const db2 = basis();
  db2.szenen[0].aktionen.push({ wer: 'mia', was: 'winkne', von: 'S01' });
  e = await pruefe(db2, Z);
  assert.match(texte(e), /Aktion „winkne“.*Meintest du „winken“\?/);
  const db3 = basis();
  db3.szenen[0].figuren.mia.spot = 'sofa_mite';
  e = await pruefe(db3, Z);
  assert.match(texte(e), /Spot „sofa_mite“ gibt es im Ort „wohnzimmer“ nicht.*Meintest du „sofa_mitte“\?/);
});

test('unbekanntes Feld und falscher Typ', async () => {
  const db = basis();
  db.szenen[0].einstellungen[0] = { kamera: { preset: 'nah', ziell: 'mia' } };
  let e = await pruefe(db, Z);
  assert.match(texte(e), /Unbekanntes Feld „ziell“.*Meintest du „ziel“\?/);
  const db2 = basis();
  db2.szenen[0].aktionen.push({ wer: 'mia', was: 'springen', hoehe: '2', von: 'S01' });
  e = await pruefe(db2, Z);
  assert.match(texte(e), /Zahl erwartet, gefunden Text \(ohne Anführungszeichen schreiben\)/);
});

test('Anker auf fehlenden Satz', async () => {
  const db = basis();
  db.szenen[0].einstellungen[2].von = 'S09';
  const e = await pruefe(db, Z);
  assert.match(texte(e), /Satz 9 gibt es nicht/);
});

test('Bewegungen derselben Figur dürfen sich nicht überschneiden', async () => {
  const db = basis();
  db.szenen[0].aktionen.push({ wer: 'mia', was: 'gehen_zu', ziel: 'tuer', von: 'S01' }, { wer: 'mia', was: 'hinsetzen', spot: 'sofa_links', von: 'S01+0.5' });
  const e = await pruefe(db, Z);
  assert.match(texte(e), /dürfen sich nicht überschneiden/);
});

test('Figur nicht in der Szene, Requisit ohne Platz, Kamera ohne Art', async () => {
  const db = basis();
  db.szenen[0].aktionen.push({ wer: 'tom', was: 'winken' });
  db.szenen[0].requisiten = [{ id: 'k1', typ: 'kuchen' }];
  db.szenen[0].einstellungen[1].kamera = { bewegung: 'ranfahren' };
  const e = await pruefe(db, Z);
  const t = texte(e);
  assert.match(t, /„tom“ ist keine Figur dieser Szene/);
  assert.match(t, /Requisit braucht „spot“, „pos“ oder „an“/);
  assert.match(t, /Kamera braucht „preset“/);
});

test('zu kurze Einstellung und Reihenfolge', async () => {
  const db = basis();
  db.szenen[0].einstellungen[1].von = 'S01+0.1';
  const e = await pruefe(db, Z);
  assert.match(texte(e), /Einstellung ist nur 0\.10 s lang/);
});

test('Fehler tragen Zeilennummer und Ort (Szene › Einstellung)', async () => {
  const text = `{
  "figuren": { "mia": {} },
  "szenen": [
    {
      "ort": "strasse_vorstadt",
      "figuren": { "mia": { "spot": "gehweg_mitte" } },
      "einstellungen": [
        { "kamera": "nah" },
        { "von": "S02", "kamera": { "preset": "grooss" } }
      ]
    }
  ]
}`;
  const e = await pruefe(text, Z);
  const f = e.fehler.find((x) => /grooss/.test(x.text));
  assert.ok(f, texte(e));
  assert.equal(f.zeile, 9);
  assert.equal(f.ort, 'Szene 1 › Einstellung 2 (Nr. 2) › kamera.preset');
  const mod = await render.ladeEngine();
  assert.match(mod.pruefen.formatiere(f), /^Zeile 9 · Szene 1 › Einstellung 2 \(Nr\. 2\) › kamera\.preset: .*Meintest du „gross“\?/);
});

test('JSON-Syntaxfehler mit Zeile und Spalte', async () => {
  const mod = await render.ladeEngine();
  assert.throws(() => mod.json.parseMitZeilen('{\n  "a": 1,\n}'), (e) => e.zeile === 3 && /Komma vor „}“/.test(e.message));
  assert.throws(() => mod.json.parseMitZeilen("{'a': 1}"), /doppelte Anführungszeichen/);
  assert.throws(() => mod.json.parseMitZeilen('{"a": 0,5}'), /Feldname in doppelten Anführungszeichen erwartet/);
  assert.throws(() => mod.json.parseMitZeilen('{"a": 1, "a": 2}'), /kommt doppelt vor/);
});

test('Warnungen: lange Einstellung, Gesicht hinter dem Untertitel, viele Blitze', async () => {
  const db = basis();
  db.szenen[0].einstellungen = [{ kamera: 'nah' }, { von: 'S02', kamera: { preset: 'gross', bild_y: 0.58 } }];
  let e = await pruefe(db, Z);
  assert.deepEqual(e.fehler, []);
  const w = e.warnungen.map((x) => x.text).join('\n');
  assert.match(w, /länger als 4 s/);
  assert.match(w, /hinter dem Ein-Wort-Untertitel/);
  const db2 = basis();
  db2.szenen[0].einstellungen = [{ kamera: 'nah' }, ...[2, 3, 4, 5, 6].map((n) => ({ von: `S0${n}`, kamera: 'gross', uebergang: 'weissblitz' }))];
  e = await pruefe(db2, Z);
  assert.match(e.warnungen.map((x) => x.text).join('\n'), /5 weiße Blitze/);
  // Effekt über das Szenen-/Filmende hinaus: wird abgeschnitten (wie bei Aktionen) – Warnung statt Stille
  const db3 = basis();
  db3.szenen[0].effekte = [{ typ: 'funkeln', an: 'mia', von: 'S01', dauer: 60 }, { typ: 'konfetti', an: 'opa', von: 'S02', bis: 'S04' }];
  e = await pruefe(db3, Z);
  assert.deepEqual(e.fehler, []);
  const w3 = e.warnungen.filter((x) => /Effekt läuft bis/.test(x.text));
  assert.equal(w3.length, 1, 'nur der Effekt, der wirklich über das Ende läuft');
  assert.match(w3[0].text, /die Szene endet aber bei 12\.50 s – er wird abgeschnitten/);
});

test('Effekte: Pflicht-Parameter, Requisit-IDs und Ziele meldet schon der Prüfer', async () => {
  const db = basis();
  db.szenen[0].requisiten = [{ id: 'paket', typ: 'geschenk', pos: [0, 0, 1] }];
  db.szenen[0].effekte = [
    { typ: 'bewegen', nach: [0, 0, 2], von: 'S01' },                       // requisit fehlt
    { typ: 'oeffnen', requisit: 'pakett', von: 'S02' },                    // Tippfehler
    { typ: 'schweben', requisiten: ['paket', 'xyz'], von: 'S03' },          // ein Eintrag unbekannt
    { typ: 'leine', an: 'mia.hand_rechts', zu: 'hundi', von: 'S01' },      // Ziel unbekannt
    { typ: 'bewegen', requisit: 'paket', nach: [0, 0, 2], von: 'S04' },    // richtig
  ];
  const e = await pruefe(db, Z);
  const t = texte(e);
  assert.match(t, /„bewegen“ braucht „requisit“/);
  assert.match(t, /Requisit „pakett“ gibt es in dieser Szene nicht.*Meintest du „paket“\?/);
  assert.match(t, /Requisit „xyz“ gibt es in dieser Szene nicht/);
  assert.match(t, /Ziel „hundi“ unbekannt/);
  assert.equal(e.fehler.length, 4, 'der richtige Effekt erzeugt keinen Fehler');
  assert.ok(e.fehler.every((f) => f.zeile > 0 && /Effekt/.test(f.ort)), 'Zeile und Ort (Szene › Effekt) sind angegeben');
});

test('Plan ist reines JSON (geht unverändert an den Browser)', async () => {
  const e = await pruefe(json(DEMO), Z);
  assert.deepEqual(JSON.parse(JSON.stringify(e.plan)), e.plan);
});
