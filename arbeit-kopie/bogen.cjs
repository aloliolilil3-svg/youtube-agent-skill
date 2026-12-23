// node bogen.cjs ANIM_ORDNER DREHBUCH ZEITEN AUS.jpg SPALTEN ZELLBREITE t1 t2 … – Kontaktbogen zu frei gewählten Zeiten
const path = require('path'), fs = require('fs');
const [anim, db, zeiten, aus, sp, zb, ...ts] = process.argv.slice(2);
const R = require(path.resolve(anim, 'render.cjs'));
(async () => {
  const p = await R.pruefeDatei({ drehbuch: db, zeiten, nachlauf: Number(process.env.NACHLAUF || 0.6) });
  if (p.erg.fehler.length) { console.error(p.erg.fehler.map((f) => f.text).join('\n')); process.exit(1); }
  const { srv, port, holeBild } = await R.starteServer();
  const s = await R.oeffneSeite(R.ladePlaywright(), port, { breite: 540, hoehe: 960, aufwaermen: false, msaa: 2 }, p.erg.plan, p.mod);
  const e = ts.map((t) => ({ t: Number(t), text: `${t} s` }));
  const warte = holeBild('blatt');
  await s.page.evaluate(([x, u, c, z]) => window.__anim.blatt(x, u, c, z), [e, '/__bild?nr=blatt', Number(sp), Number(zb)]);
  fs.writeFileSync(aus, await warte);
  await s.browser.close(); srv.close();
})().catch((e) => { console.error(e.message); process.exit(1); });
