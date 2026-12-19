// Erweiterungs-Schnittstelle: Registrierung prüft Namen, Pflichtfelder, Parameter; neue
// Bausteine sind sofort im Prüfer und im Katalog verfügbar.
import test from 'node:test';
import assert from 'node:assert/strict';
import { render, pruefe, json, DEMO_ZEITEN } from './hilfe.mjs';

const mod = await render.ladeEngine();
const R = mod.registry;
const Z = json(DEMO_ZEITEN);

test('Fehler bei der Registrierung sind deutsch und eindeutig', () => {
  const ok = { name: 'test_wuerfel', beschreibung: 'Ein Würfel.', baue: () => null };
  assert.throws(() => R.registriereRequisit({ ...ok, name: 'Würfel!' }), /Name „Würfel!“ ungültig/);
  assert.throws(() => R.registriereRequisit({ ...ok, beschreibung: '' }), /„beschreibung“ \(deutsch, ein Satz\) fehlt/);
  assert.throws(() => R.registriereRequisit({ ...ok, baue: undefined }), /Funktion „baue“ fehlt/);
  assert.throws(() => R.registriereRequisit({ ...ok, parameter: { id: { typ: 'text' } } }), /Parametername „id“ ist reserviert/);
  assert.throws(() => R.registriereRequisit({ ...ok, parameter: { farbe: { typ: 'regenbogen' } } }), /„typ“ fehlt oder unbekannt/);
  assert.throws(() => R.registriereRequisit({ ...ok, name: 'kuchen' }), /ist schon registriert/);
  assert.throws(() => R.registriereRequisit({ ...ok, name: 'torte' }), /ist schon registriert/, 'Aliase zählen auch');
  assert.throws(() => R.registriereOrt({ ...ok, art: 'draussen', spots: {} }), /„art“ muss 'aussen' oder 'innen' sein/);
  assert.throws(() => R.registriereAktion({ ...ok, art: 'geste' }), /Funktion „pose“ fehlt/);
  assert.throws(() => R.registriereAusdruck({ name: 'test_x', beschreibung: 'x' }), /„werte“ fehlt/);
});

test('neues Requisit ist sofort im Prüfer benutzbar (mit Parametern und Standardwerten)', async () => {
  R.registriereRequisit({
    name: 'test_wuerfel', beschreibung: 'Ein bunter Testwürfel.', groesse: 0.3,
    parameter: { farbe: { typ: 'farbe', standard: 'rot' }, kanten: { typ: 'ganzzahl', min: 1, max: 4, standard: 2 } },
    baue: (ctx, o) => ctx.bau.klotz(0.3, 0.3, 0.3, o.farbe),
  });
  assert.ok(R.hole('requisiten', 'test_wuerfel'));
  const db = {
    figuren: { mia: {} },
    szenen: [{ ort: 'wohnzimmer', figuren: { mia: { spot: 'mitte' } }, requisiten: [{ id: 'w', typ: 'test_wuerfel', spot: 'tisch', farbe: 'blau' }], einstellungen: [{ kamera: { preset: 'detail', ziel: 'w' } }] }],
  };
  let e = await pruefe(db, Z);
  assert.deepEqual(e.fehler, []);
  assert.deepEqual(e.plan.szenen[0].requisiten[0].params, { farbe: '#2f6fdb', kanten: 2 }, 'Farbname → Hex, Standardwert eingesetzt');
  db.szenen[0].requisiten[0].kanten = 9;
  e = await pruefe(db, Z);
  assert.match(e.fehler.map((f) => f.text).join(' '), /Wert 9 ist zu groß \(höchstens 4\)/);
});

test('neue Geste ist sofort im Prüfer benutzbar', async () => {
  R.registriereAktion({ name: 'test_huepfer', art: 'geste', beschreibung: 'Kleiner Testhüpfer.', standard_dauer: 1, pose: (l) => ({ wurzel: [0, 0.1 * Math.sin(l * 6), 0] }) });
  const db = { figuren: { mia: {} }, szenen: [{ ort: 'strasse', figuren: { mia: { spot: 'gehweg_mitte' } }, aktionen: [{ wer: 'mia', was: 'test_huepfer', von: 'S01' }], einstellungen: [{ kamera: 'nah' }] }] };
  const e = await pruefe(db, Z);
  assert.deepEqual(e.fehler, []);
  assert.equal(e.plan.szenen[0].ort.name, 'strasse_vorstadt', 'Alias „strasse“ wird zum kanonischen Namen');
});

test('Spots, Ansichten und Textflächen der Start-Orte', () => {
  const s = R.spotsVon(R.hole('orte', 'wohnzimmer'), {});
  for (const n of ['sofa_links', 'sofa_mitte', 'sessel', 'mitte', 'tuer', 'tisch']) assert.ok(s[n], n);
  assert.equal(s.sofa_mitte.art, 'sitzen');
  assert.ok(R.ansichtenVon(R.hole('orte', 'strasse_vorstadt'), {}).totale);
  assert.ok(R.textflaechenVon(R.hole('orte', 'strasse_vorstadt'), {}).schild_haus2);
});
