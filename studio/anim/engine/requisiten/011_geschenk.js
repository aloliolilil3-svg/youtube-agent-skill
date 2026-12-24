// Requisiten für Film 011 „Schau dieses Geschenk nicht zu lange an“ (auch sonst nutzbar):
//   auspack_geschenk – Geschenk, das sich Stück für Stück selbst auspackt: Parameter „offen“ (0 … 1) für den
//                      Zustand am Anfang der Szene, Effekt „oeffnen“ (mit „weit“) packt live weiter aus.
//   geduldsspiel     – kleines eckiges Labyrinth-Geduldsspiel mit Kugeln unter einer Glasscheibe.
//
// Auspack-Reihenfolge (k = offen): 0–0.2 Deckel-Papier mit Schleife klappt hoch · 0.2–0.4 Papier vorn klappt
// herunter · 0.38–0.55 links · 0.5–0.67 rechts · 0.65–0.85 hinten (liegt dann flach wie ein ausgeklappter Würfel)
// · 0.85–1 der Pappdeckel der Schachtel klappt auf (innen liegt auf Wunsch ein Geduldsspiel).
// Alles ist eine reine Funktion von k bzw. der Filmzeit (grundzustand setzt k jedes Bild neu).

import { registriereRequisit, hole } from '../registry.js';
import { grundzustand, TX } from '../bibliothek/teile.js';

const GRAD = Math.PI / 180;
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const glatt = (x) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
const abschnitt = (k, a, b) => glatt((k - a) / (b - a));

/** Geschenkpapier: Grundfarbe mit eckigen Sternchen (Rauten) und weißen Punkten im Versatz. */
function papierTextur(bau, farbe, muster) {
  return bau.canvasTextur(`011|papier|${farbe}|${muster}`, 256, 256, (x, b, h) => {
    x.fillStyle = farbe; x.fillRect(0, 0, b, h);
    const n = 4, d = b / n;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const cx = (i + 0.5) * d, cy = (j + 0.5) * d;
        const raute = (i + j) % 2 === 0;
        x.save(); x.translate(cx, cy);
        if (raute) { x.rotate(Math.PI / 4); x.fillStyle = muster; x.fillRect(-d * 0.14, -d * 0.14, d * 0.28, d * 0.28); }
        else { x.fillStyle = 'rgba(255,255,255,0.9)'; x.fillRect(-d * 0.07, -d * 0.07, d * 0.14, d * 0.14); }
        x.restore();
      }
    }
  });
}

/** Mini-Geduldsspiel (Rahmen, Labyrinth, Kugeln), aufrecht in der XY-Ebene, Vorderseite +Z, Mitte unten im Ursprung. */
function baueGeduldsspiel(ctx, o) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  const S = o.kante, D = 0.045, R = 0.026;            // Kante, Tiefe, Rahmenbreite
  const holz = bau.material('#ffffff', { map: bau.TEXTUREN.holz('#c58b4e'), rau: 0.7 });
  // Rahmen (vier Leisten) und Boden
  g.add(bau.kiste(S, R, D, '#c58b4e', { material: holz, pos: [0, R / 2, 0] }));
  g.add(bau.kiste(S, R, D, '#c58b4e', { material: holz, pos: [0, S - R / 2, 0] }));
  g.add(bau.kiste(R, S - 2 * R, D, '#c58b4e', { material: holz, pos: [-S / 2 + R / 2, S / 2, 0] }));
  g.add(bau.kiste(R, S - 2 * R, D, '#c58b4e', { material: holz, pos: [S / 2 - R / 2, S / 2, 0] }));
  const boden = bau.kiste(S - 2 * R, S - 2 * R, 0.01, o.farbe, { rau: 0.6, pos: [0, S / 2, -D / 2 + 0.008] });
  g.add(boden);
  // Labyrinth: eckige Ringe mit Lücken (Eckhausen: alles eckig) + Ziel-Loch in der Mitte
  const innen = S - 2 * R, w = 0.009, tiefe = 0.022, zW = -D / 2 + 0.013 + tiefe / 2;
  const wand = '#fff7e8';
  const ringe = [0.72, 0.44, 0.18];
  const luecke = [[1, 0.25], [0, -0.3], [1, 0.35]];      // [Seite 0 = oben/1 = unten, Versatz der Lücke]
  ringe.forEach((f, i) => {
    const a = innen * f / 2;                            // halbe Kantenlänge des Rings
    const L = 2 * a;
    const lx = luecke[i][1] * a, lueckeB = 0.045;
    for (const [seite, y] of [[0, a], [1, -a]]) {
      if (seite === luecke[i][0]) {
        const l1 = (lx - lueckeB / 2) + a, l2 = a - (lx + lueckeB / 2);
        if (l1 > 0.005) g.add(bau.kiste(l1, w, tiefe, wand, { rau: 0.5, pos: [-a + l1 / 2, S / 2 + y, zW] }));
        if (l2 > 0.005) g.add(bau.kiste(l2, w, tiefe, wand, { rau: 0.5, pos: [a - l2 / 2, S / 2 + y, zW] }));
      } else g.add(bau.kiste(L + w, w, tiefe, wand, { rau: 0.5, pos: [0, S / 2 + y, zW] }));
    }
    for (const x of [-a, a]) g.add(bau.kiste(w, L, tiefe, wand, { rau: 0.5, pos: [x, S / 2, zW] }));
  });
  const loch = bau.zylinder(0.016, 0.016, 0.004, '#1d1d22', { segmente: 16, rot: [Math.PI / 2, 0, 0], pos: [0, S / 2, -D / 2 + 0.0145] });
  g.add(loch);
  // Kugeln in den Gängen (wackeln leicht mit der Zeit, siehe animiere)
  const kugeln = [];
  const farben = ['#d8dde6', '#e0403a', '#f2c14e'];
  const plaetze = [[-0.6, 0.86], [0.5, -0.58], [-0.15, 0.31]];   // Anteile von innen/2 (Mitte der Gänge)
  plaetze.forEach(([fx, fy], i) => {
    const k = bau.kugel(0.0115 * o.kugel, farben[i], { ikosaeder: false, metall: i === 0 ? 0.8 : 0.2, rau: 0.25 });
    k.position.set(fx * innen / 2, S / 2 + fy * innen / 2, -D / 2 + 0.013 + 0.0115 * o.kugel);
    k.userData.basis = k.position.clone(); k.userData.phase = i * 2.1;
    g.add(k); kugeln.push(k);
  });
  // Glasscheibe vorne (nur ein Hauch, sonst verschwindet das Labyrinth)
  const glas = new THREE.Mesh(new THREE.PlaneGeometry(innen, innen), bau.material('#e8f6ff', { deckkraft: 0.16, rau: 0.05, eigen: true }));
  glas.material.depthWrite = false; glas.position.set(0, S / 2, D / 2 - 0.004); glas.renderOrder = 3; glas.userData.keine_verdeckung = true;
  g.add(glas);
  g.userData.kugeln = kugeln;
  return g;
}

function wackleKugeln(g, t) {
  for (const k of g.userData.kugeln || []) {
    const b = k.userData.basis, p = k.userData.phase;
    k.position.set(b.x + 0.006 * Math.sin(t * 2.3 + p), b.y + 0.003 * Math.sin(t * 3.1 + p * 1.7), b.z);
  }
}

if (!hole('requisiten', 'geduldsspiel')) registriereRequisit({
  name: 'geduldsspiel', aliase: ['labyrinthspiel'],
  beschreibung: 'Eckiges Geduldsspiel: Holzrahmen, Labyrinth aus Ringen, drei Kugeln unter Glas (aufrecht zum Zeigen oder flach liegend).',
  groesse: 0.3, griff: 'beide', halte_versatz: [0, 0.02, 0.1],
  parameter: {
    farbe: { typ: 'farbe', standard: '#3c8dde', beschreibung: 'Boden des Labyrinths' },
    kante: { typ: 'zahl', min: 0.12, max: 1, standard: 0.3, beschreibung: 'Kantenlänge in m' },
    kugel: { typ: 'zahl', min: 0.5, max: 1.4, standard: 1.3, beschreibung: 'Kugelgröße (1 = echt, größer = besser zu sehen)' },
    liegend: { typ: 'bool', standard: false, beschreibung: 'flach liegend (false = aufrecht, Vorderseite zur Kamera)' },
  },
  baue(ctx, o) {
    const inner = baueGeduldsspiel(ctx, o);
    const g = new ctx.THREE.Group();
    if (o.liegend) { inner.rotation.x = -Math.PI / 2; inner.position.set(0, 0.025, o.kante / 2); }
    g.add(inner);
    g.userData.spiel = inner;
    return g;
  },
  animiere(obj, t) { if (obj.userData.spiel) wackleKugeln(obj.userData.spiel, t); },
});

if (!hole('requisiten', 'auspack_geschenk')) registriereRequisit({
  name: 'auspack_geschenk', aliase: ['zaubergeschenk'],
  beschreibung: 'Geschenk, das sich Stück für Stück selbst auspackt: „offen“ (0–1) = Zustand am Szenenanfang, Effekt „oeffnen“ mit „weit“ packt live weiter aus (Papier klappt auf, zuletzt der Pappdeckel).',
  groesse: 0.55, griff: 'beide',
  parameter: {
    farbe: { typ: 'farbe', standard: '#d8323c', beschreibung: 'Geschenkpapier' },
    muster: { typ: 'farbe', standard: '#f6c945', beschreibung: 'eckige Sternchen auf dem Papier' },
    band: { typ: 'farbe', standard: '#f2c14e', beschreibung: 'Geschenkband und Schleife' },
    masse: { typ: 'vec3', standard: [0.56, 0.42, 0.46], beschreibung: 'Breite, Höhe, Tiefe in Metern' },
    offen: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'Grundzustand: 0 = eingepackt, 0.85 = Papier ganz ab, 1 = auch der Deckel offen (animiert: Effekt „oeffnen“)' },
    anhaenger: { typ: 'text', max_laenge: 14, standard: '', beschreibung: 'Text auf dem Geschenkanhänger vorne (leer = kein Anhänger), z. B. „Für Pia“' },
    inhalt: { typ: 'bool', standard: false, beschreibung: 'in der Schachtel liegt ein Geduldsspiel' },
    schachtel: { typ: 'farbe', standard: '#c9a06b', beschreibung: 'Farbe der Pappschachtel unter dem Papier' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const [b, h, t] = o.masse;
    const e = 0.008, dick = 0.008, y0 = 0.012;            // Papier-Abstand, Papierdicke, Scharnierhöhe
    const g = new THREE.Group();
    const papier = bau.material('#ffffff', { map: papierTextur(bau, o.farbe, o.muster), rau: 0.55 });
    const weiss = bau.material('#efdfc6', { rau: 0.9 });   // Papier-Rückseite: warmes Creme (blendet weniger als Weiß)
    const band = bau.material(o.band, { rau: 0.3, metall: 0.15 });
    const pappe = bau.material('#ffffff', { map: TX(ctx).karton(o.schachtel), rau: 0.95 });

    // --- Schachtel innen (hohl, damit man den Inhalt sieht, wenn der Deckel auf ist)
    const bi = b - 0.006, ti = t - 0.006, hi = h - 0.004, wd = 0.016;
    const kiste = new THREE.Group(); g.add(kiste);
    kiste.add(bau.kiste(bi, 0.016, ti, '#c9a06b', { material: pappe, pos: [0, 0.008, 0] }));
    kiste.add(bau.kiste(bi, hi - 0.06, wd, '#c9a06b', { material: pappe, pos: [0, (hi - 0.06) / 2, ti / 2 - wd / 2] }));
    kiste.add(bau.kiste(bi, hi - 0.06, wd, '#c9a06b', { material: pappe, pos: [0, (hi - 0.06) / 2, -ti / 2 + wd / 2] }));
    kiste.add(bau.kiste(wd, hi - 0.06, ti - 2 * wd, '#c9a06b', { material: pappe, pos: [-bi / 2 + wd / 2, (hi - 0.06) / 2, 0] }));
    kiste.add(bau.kiste(wd, hi - 0.06, ti - 2 * wd, '#c9a06b', { material: pappe, pos: [bi / 2 - wd / 2, (hi - 0.06) / 2, 0] }));
    // Seidenpapier + Inhalt
    for (let i = 0; i < 5; i++) {
      const s = bau.kiste(bi * 0.32, 0.05, ti * 0.3, '#fff3f6', { rund: 0.02, rau: 1, pos: [(-0.32 + (i % 3) * 0.32) * bi, hi - 0.17 + (i % 2) * 0.02, (i < 3 ? -0.18 : 0.2) * ti] });
      s.rotation.set(0.2 * (i % 2 ? 1 : -1), i * 0.7, 0.15); kiste.add(s);
    }
    if (o.inhalt) {
      const spiel = baueGeduldsspiel(ctx, { kante: Math.min(bi, ti) * 0.62, farbe: '#3c8dde', kugel: 1.3 });
      spiel.rotation.x = -Math.PI / 2 + 0.25; spiel.position.set(0, hi - 0.15, Math.min(bi, ti) * 0.31);
      kiste.add(spiel); g.userData.spiel = spiel;
    }
    // Pappdeckel mit Scharnier hinten
    const deckelPivot = new THREE.Group(); deckelPivot.position.set(0, hi, -ti / 2 - 0.004); kiste.add(deckelPivot);
    deckelPivot.add(bau.kiste(bi + 0.012, 0.065, ti + 0.012, '#c9a06b', { material: pappe, pos: [0, -0.0325, ti / 2 + 0.004] }));

    // --- Papier: 4 Seiten mit Scharnier unten, Deckel-Papier am oberen Rand der Rückseite
    const seite = (breite, hoehe) => {                   // aufrechtes Papierstück, Unterkante im Ursprung
      const p = new THREE.Group();
      p.add(bau.kiste(breite, hoehe, dick * 0.6, '#ffffff', { material: papier, pos: [0, hoehe / 2, dick * 0.2] }));
      p.add(bau.kiste(breite - 0.004, hoehe - 0.004, dick * 0.4, '#efdfc6', { material: weiss, pos: [0, hoehe / 2, -dick * 0.3] }));
      p.add(bau.kiste(0.07, hoehe + 0.002, dick * 0.5, o.band, { material: band, pos: [0, hoehe / 2, dick * 0.62] }));
      return p;
    };
    const H = h + e - y0;
    const vorne = new THREE.Group(); vorne.position.set(0, y0, t / 2 + e); g.add(vorne);
    const vs = seite(b + 2 * e, H); vorne.add(vs);
    const hinten = new THREE.Group(); hinten.position.set(0, y0, -t / 2 - e); hinten.rotation.y = Math.PI; g.add(hinten);
    hinten.add(seite(b + 2 * e, H));
    const links = new THREE.Group(); links.position.set(-b / 2 - e, y0, 0); links.rotation.y = -Math.PI / 2; g.add(links);
    links.add(seite(t + 2 * e, H));
    const rechts = new THREE.Group(); rechts.position.set(b / 2 + e, y0, 0); rechts.rotation.y = Math.PI / 2; g.add(rechts);
    rechts.add(seite(t + 2 * e, H));
    // Klappen: Gruppe je Seite, gedreht um ihre Unterkante (lokale x-Achse); + = nach außen
    const klappe = (gr) => { const k = new THREE.Group(); while (gr.children.length) k.add(gr.children[0]); gr.add(k); return k; };
    const kVorne = klappe(vorne), kHinten = klappe(hinten), kLinks = klappe(links), kRechts = klappe(rechts);
    // Deckel-Papier: hängt an der Oberkante der Rückseite (in deren Koordinaten zeigt +Z nach außen,
    // das Deckel-Papier liegt also bei −Z über der Schachtel)
    const deckel = new THREE.Group(); deckel.position.set(0, H, 0); kHinten.add(deckel);
    const T = t + 2 * e;
    deckel.add(bau.kiste(b + 2 * e, dick * 0.6, T, '#ffffff', { material: papier, pos: [0, dick * 0.2, -T / 2] }));
    deckel.add(bau.kiste(b + 2 * e - 0.004, dick * 0.4, T - 0.004, '#efdfc6', { material: weiss, pos: [0, -dick * 0.3, -T / 2] }));
    deckel.add(bau.kiste(0.07, dick * 0.5, T + 0.002, o.band, { material: band, pos: [0, dick * 0.62, -T / 2] }));
    deckel.add(bau.kiste(b + 2 * e + 0.002, dick * 0.5, 0.07, o.band, { material: band, pos: [0, dick * 0.62, -T / 2] }));
    // Schleife auf dem Deckel-Papier (mittig; die Enden zeigen nach vorn = −Z in diesen Koordinaten)
    const schleife = new THREE.Group(); schleife.position.set(0, dick, -T / 2); schleife.rotation.y = Math.PI; deckel.add(schleife);
    for (const s of [-1, 1]) {
      const lp = bau.kiste(0.17, 0.1, 0.07, o.band, { material: band, rund: 0.035, pos: [s * 0.088, 0.085, 0] }); lp.rotation.z = s * 0.5; schleife.add(lp);
      const en = bau.kiste(0.05, 0.012, 0.16, o.band, { material: band, pos: [s * 0.05, 0.006, 0.09] }); en.rotation.y = s * 0.45; schleife.add(en);
    }
    schleife.add(bau.kiste(0.065, 0.065, 0.075, o.band, { material: band, rund: 0.025, pos: [0, 0.035, 0] }));
    // Anhänger vorne links oben (klappt mit der Vorderseite)
    if (o.anhaenger) {
      const tex = ctx.textTextur({ text: o.anhaenger, farbe: '#9e2a2b', hintergrund: '#fffaf0', breite: 384, hoehe: 224, polster: 0.1, schrift: 'hand', radius: 0.12 });
      const karte = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.117), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }));
      karte.position.set(-b * 0.24, H * 0.72, dick * 0.95); karte.rotation.z = 0.12; kVorne.add(karte);
      const loch = bau.kugel(0.008, o.band, { ikosaeder: false }); loch.position.set(-b * 0.24 + 0.085, H * 0.72 + 0.04, dick * 1.1); kVorne.add(loch);
    }

    g.userData.oeffnen = (k) => {
      const a = (x) => x * 90 * GRAD;
      deckel.rotation.x = a(abschnitt(k, 0.0, 0.2));       // Deckel-Papier klappt hoch (steht dann senkrecht)
      kVorne.rotation.x = a(1.02 * abschnitt(k, 0.2, 0.4));
      kLinks.rotation.x = a(1.02 * abschnitt(k, 0.38, 0.55));
      kRechts.rotation.x = a(1.02 * abschnitt(k, 0.5, 0.67));
      kHinten.rotation.x = a(1.02 * abschnitt(k, 0.65, 0.85));
      deckelPivot.rotation.x = -115 * GRAD * abschnitt(k, 0.86, 1.0);
      deckelPivot.position.y = hi + 0.03 * Math.sin(Math.PI * abschnitt(k, 0.86, 1.0));
      // Schleife hüpft beim Aufspringen ein wenig
      const sp = abschnitt(k, 0.0, 0.12);
      schleife.position.y = dick + 0.05 * Math.sin(Math.PI * sp);
      schleife.rotation.z = 0.25 * Math.sin(Math.PI * sp);
    };
    g.userData.offen_standard = o.offen ?? 0;
    g.userData.oeffnen(o.offen ?? 0);
    return g;
  },
  animiere: grundzustand,
});
