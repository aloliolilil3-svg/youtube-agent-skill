// Bibliothek (Orte, Requisiten, Effekte): Metadaten vollständig und stimmig, jeder Baustein baut
// und rendert im Browser ohne Fehler, die Bewegungs-Effekte (bewegen, oeffnen, schweben) sind
// deterministisch – egal in welcher Reihenfolge und in welchem Browser die Bilder entstehen.
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { render, pruefe, ANIM } from './hilfe.mjs';

const mod = await render.ladeEngine();
const R = mod.registry;
const schema = await import(pathToFileURL(path.join(ANIM, 'engine', 'schema.js')).href);
const endlich3 = (v) => Array.isArray(v) && v.length === 3 && v.every((x) => typeof x === 'number' && Number.isFinite(x));

test('Umfang: mindestens 14 Orte, 40 Requisiten, 12 Effekte', () => {
  assert.ok(R.namen('orte').length >= 14, `Orte: ${R.namen('orte').length}`);
  assert.ok(R.namen('requisiten').length >= 40, `Requisiten: ${R.namen('requisiten').length}`);
  assert.ok(R.namen('effekte').length >= 12, `Effekte: ${R.namen('effekte').length}`);
  for (const n of ['kueche', 'wohnzimmer', 'kinderzimmer', 'strasse_vorstadt', 'park', 'supermarkt', 'marktplatz', 'klassenzimmer', 'schulhof', 'freibad', 'stadt_luftbild']) assert.ok(R.hole('orte', n), `Ort ${n} fehlt`);
  for (const n of ['kuehlschrank', 'sofa', 'stehlampe', 'toaster', 'tiefkuehltruhe', 'eiswagen', 'liegestuhl', 'ente', 'schmetterlingsnetz', 'zeitung', 'pausenbrot', 'fussball', 'stift', 'heft', 'schwimmbrille']) assert.ok(R.hole('requisiten', n), `Requisit ${n} fehlt`);
  for (const n of ['funkeln', 'leuchten', 'konfetti', 'herzen', 'sterne', 'regen', 'schnee', 'puff', 'tempo_linien', 'magie', 'frost', 'platsch', 'blasen', 'bewegen', 'oeffnen', 'schweben']) assert.ok(R.hole('effekte', n), `Effekt ${n} fehlt`);
});

test('jeder Ort: Totale, gültige Spots, Ansichten im Raum, bekanntes Standardlicht', () => {
  const ARTEN = ['stehen', 'sitzen', 'liegen', 'ablage', 'schweben'];
  for (const o of R.eintraege('orte')) {
    const std = schema.mitStandards(o.parameter || {}, {});
    const spots = R.spotsVon(o, std), ans = R.ansichtenVon(o, std), tf = R.textflaechenVon(o, std);
    assert.ok(ans.totale, `${o.name}: Ansicht „totale“ fehlt`);
    assert.ok(Object.values(spots).some((s) => ['stehen', 'schweben'].includes(s.art || 'stehen')), `${o.name}: kein Platz für eine Figur`);   // Bühnen für freie Koordinaten haben oft nur 1–3 Spots
    assert.ok(R.hole('licht', o.standard_licht || 'goldene_stunde'), `${o.name}: Standardlicht unbekannt`);
    for (const [n, s] of Object.entries(spots)) {
      assert.ok(endlich3(s.pos), `${o.name}.${n}: pos`);
      assert.ok(ARTEN.includes(s.art || 'stehen'), `${o.name}.${n}: art`);
      assert.ok(s.richtung == null || Number.isFinite(s.richtung), `${o.name}.${n}: richtung`);
      if (s.art === 'sitzen' || s.art === 'liegen') assert.ok(Number.isFinite(s.hoehe) && s.hoehe >= 0, `${o.name}.${n}: Sitz-/Liegehöhe fehlt`);
      assert.ok(typeof s.beschreibung === 'string' && s.beschreibung.length > 3, `${o.name}.${n}: beschreibung`);
    }
    for (const [n, a] of Object.entries(ans)) {
      assert.ok(endlich3(a.pos) && endlich3(a.blick), `${o.name}: Ansicht ${n}`);
      assert.ok(a.fov >= 10 && a.fov <= 110, `${o.name}: Ansicht ${n} fov`);
      const g = o.kamera_grenzen;
      if (g) for (let k = 0; k < 3; k++) assert.ok(a.pos[k] >= g.min[k] - 0.01 && a.pos[k] <= g.max[k] + 0.01, `${o.name}: Ansicht ${n} liegt außerhalb des Raums`);
    }
    for (const [n, f] of Object.entries(tf)) assert.ok(f.beschreibung, `${o.name}: Textfläche ${n} ohne Beschreibung`);
    if (o.vorschau && o.vorschau.spots) for (const s of o.vorschau.spots) assert.ok(spots[s], `${o.name}: Vorschau-Spot ${s}`);
  }
});

/** Drehbuch: eine Szene pro Ort, dann alle Requisiten auf der Straße, dann alle Effekte. */
function grossesDrehbuch() {
  const orte = R.namen('orte'), req = R.namen('requisiten'), eff = R.namen('effekte');
  const saetze = [];
  let t = 0;
  const satz = () => { saetze.push({ nr: saetze.length + 1, text: 'Satz.', start: t, ende: t + 1 }); t += 1; return `S${String(saetze.length).padStart(2, '0')}`; };
  const szenen = [];
  for (const n of orte) {
    const o = R.hole('orte', n);
    const spots = R.spotsVon(o, schema.mitStandards(o.parameter || {}, {}));
    const steh = Object.entries(spots).find(([, s]) => ['stehen', 'schweben'].includes(s.art || 'stehen'));
    const von = satz();
    szenen.push({ von, ort: n, figuren: { kind: { spot: steh[0] } }, einstellungen: [{ kamera: 'totale' }, { von: `${von}+0.5`, kamera: { preset: 'halbtotale', ziel: 'kind' } }] });
  }
  const von = satz();
  szenen.push({ von, ort: 'strasse_vorstadt', figuren: { kind: { spot: 'gehweg_mitte' } }, requisiten: req.map((n, i) => ({ id: `r${i}`, typ: n, pos: [-30 + (i % 15) * 4, 0.016, 2 + Math.floor(i / 15) * 6] })), einstellungen: [{ kamera: { pos: [0, 30, 40], blick: [0, 0, 8], fov: 70 } }] });
  const efSzenen = { ort: 'wohnzimmer', figuren: { kind: { spot: 'mitte' } }, requisiten: [{ id: 'k', typ: 'kuehlschrank', pos: [2.2, 0, -1.2] }, { id: 'h', typ: 'heft', spot: 'tisch' }, { id: 'tt', typ: 'toaster', pos: [-1.5, 0, 0.5] }], effekte: [], einstellungen: [{ kamera: { preset: 'halbtotale', ziel: 'kind' } }] };
  efSzenen.von = satz();
  for (const n of eff) {
    const e = R.hole('effekte', n);
    const s = satz();
    const ef = { typ: n, von: s, dauer: 0.8 };
    if (n === 'bewegen') Object.assign(ef, { requisit: 'tt', nach: [1, 0, 1], huepfer: 2 });
    else if (n === 'oeffnen') ef.requisit = 'k';
    else if (n === 'schweben') ef.requisiten = ['h'];
    else if (n === 'leine') Object.assign(ef, { an: 'kind.hand_rechts', zu: 'tt' });   // „zu“ ist Pflicht
    else if (!e.welt) ef.an = 'kind';
    // übrige Pflicht-Parameter (auch neuer Erweiterungen) mit einem passenden Beispielwert füllen,
    // sonst scheitert schon der Prüfer und der Effekt würde nie gebaut
    for (const [pn, spec] of Object.entries(e.parameter || {})) {
      if (!spec.pflicht || ef[pn] !== undefined) continue;
      const bsp = { ziel: 'tt', vec3: [0.6, 1.6, -0.8], farbe: '#ff8800', farben: ['#ff8800', '#ffffff'], bool: true,
        text: spec.muster ? 'tt' : 'Test', liste: spec.element?.typ === 'text' ? ['tt'] : undefined, wahl: spec.werte?.[0] }[spec.typ];   // 'tt' = Toaster dieser Szene
      ef[pn] = spec.standard ?? bsp ?? (['zahl', 'ganzzahl', 'dauer', 'winkel', 'richtung'].includes(spec.typ) ? (spec.min ?? 1) : undefined);
    }
    efSzenen.effekte.push(ef);
  }
  szenen.push(efSzenen);
  saetze.push({ nr: saetze.length + 1, text: 'Ende.', start: t, ende: t + 1 }); t += 1;
  return { db: { format: 'rryum-drehbuch/1', titel: 'Bibliothek-Test', zufall: 9, figuren: { kind: { alter: 'kind', oberteil: 'gelb' } }, szenen }, zeiten: { saetze, dauer: t } };
}

async function seiteMit(plan, opt = {}) {
  const pw = render.ladePlaywright();
  const { srv, port } = await render.starteServer();
  const s = await render.oeffneSeite(pw, port, { breite: 216, hoehe: 384, aufwaermen: false, ...opt }, plan, mod);
  return { ...s, schliessen: async () => { await s.browser.close(); srv.close(); } };
}
const png = (s, t) => s.page.evaluate((x) => window.__anim.png(x), t);

test('alle Orte, Requisiten und Effekte bauen und rendern ohne Fehler', { timeout: 600000 }, async () => {
  const { db, zeiten } = grossesDrehbuch();
  const erg = await pruefe(db, zeiten);
  assert.deepEqual(erg.fehler.map((f) => f.text), [], 'Drehbuch prüft fehlerfrei');
  const s = await seiteMit(erg.plan);
  try {
    for (let t = 0.25; t < zeiten.dauer - 0.5; t += 0.5) await png(s, t);
    assert.deepEqual(s.fehlerListe, [], 'keine Fehler im Browser');
  } finally { await s.schliessen(); }
});

test('bewegen, oeffnen und schweben sind deterministisch (Reihenfolge, zweiter Browser)', { timeout: 300000 }, async () => {
  const db = {
    format: 'rryum-drehbuch/1', titel: 'Bewegung', zufall: 2,
    figuren: { mia: { alter: 'kind', oberteil: 'pink' } },
    szenen: [{
      ort: 'marktplatz', figuren: { mia: { spot: 'platz_mitte' } },
      requisiten: [{ id: 'eis1', typ: 'eiswagen', spot: 'eiswagen_platz' }, { id: 'kuehl', typ: 'kuehlschrank', pos: [-3, 0, 3] }, { id: 'heft1', typ: 'heft', pos: [1.5, 0.02, 4] }, { id: 'ente1', typ: 'ente', pos: [-1.5, 0, 5], kreisen: 1.2, schlittschuhe: true }],
      effekte: [
        { typ: 'bewegen', requisit: 'eis1', nach: [-9, 0, 0.5], von: 'S01', bis: 'S02', huepfer: 3 },
        { typ: 'oeffnen', requisit: 'kuehl', von: 'S01+0.3', dauer: 0.6 },
        { typ: 'schweben', requisiten: ['heft1'], von: 'S01', dauer: 1 },
        { typ: 'frost', pos: [2, 0.02, 2], radius: 2, von: 'S01', dauer: 1 },
      ],
      einstellungen: [{ kamera: { pos: [0, 6, 16], blick: [-2, 0.5, 1], fov: 60 } }],
    }],
  };
  const zeiten = { saetze: [{ nr: 1, text: 'Eins.', start: 0, ende: 1.5 }, { nr: 2, text: 'Zwei.', start: 1.5, ende: 3 }], dauer: 3 };
  const { fehler, plan } = await pruefe(db, zeiten);
  assert.deepEqual(fehler, []);
  const a = await seiteMit(plan);
  const b = await seiteMit(plan, { aufwaermen: true });
  try {
    const zeitenT = [2.6, 0.2, 1.1, 0.7, 1.9];
    const erst = [];
    for (const t of zeitenT) erst.push(await png(a, t));
    for (const [i, t] of [...zeitenT.entries()].reverse()) assert.equal(await png(a, t), erst[i], `Bild bei ${t} s weicht ab (Reihenfolge)`);
    for (const [i, t] of zeitenT.entries()) assert.equal(await png(b, t), erst[i], `Bild bei ${t} s weicht ab (zweiter Browser)`);
    assert.notEqual(erst[1], erst[0], 'Bewegung verändert das Bild');
    assert.deepEqual([...a.fehlerListe, ...b.fehlerListe], []);
  } finally { await a.schliessen(); await b.schliessen(); }
});

test('Effekt „bewegen“ mit unbekanntem Requisit meldet sich verständlich', { timeout: 120000 }, async () => {
  const db = { titel: 'x', figuren: { mia: {} }, szenen: [{ ort: 'park', figuren: { mia: { spot: 'weg_mitte' } }, effekte: [{ typ: 'bewegen', requisit: 'gibtsnicht', nach: [0, 0, 0], von: 'S01' }], einstellungen: [{ kamera: 'totale' }] }] };
  const zeiten = { saetze: [{ nr: 1, text: 'Eins.', start: 0, ende: 1 }], dauer: 1 };
  // 1) Schon der Prüfer (--pruefen) meldet die falsche ID – mit Zeile, nicht erst beim Rendern.
  const geprueft = await pruefe(db, zeiten);
  assert.match(geprueft.fehler.map((f) => f.text).join('\n'), /Requisit „gibtsnicht“ gibt es in dieser Szene nicht/);
  // 2) Der Browser bleibt das Sicherheitsnetz: gültigen Plan bauen und darin die ID verbiegen.
  db.szenen[0].requisiten = [{ id: 'kiste1', typ: 'holzkiste', pos: [0, 0, 0] }];
  db.szenen[0].effekte[0].requisit = 'kiste1';
  const { plan, fehler } = await pruefe(db, zeiten);
  assert.deepEqual(fehler, []);
  plan.szenen[0].effekte[0].params.requisit = 'gibtsnicht';
  const s = await seiteMit(plan);
  try {
    await assert.rejects(() => png(s, 0.5), /Requisit „gibtsnicht“ gibt es in dieser Szene nicht/);
  } finally { await s.schliessen(); }
});
