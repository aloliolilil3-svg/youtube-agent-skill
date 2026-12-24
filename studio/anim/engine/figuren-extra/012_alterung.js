// Figur-Technik für Film 012 „Jack hält die Zeit an“ (auch sonst nutzbar) – für den Körper „mensch“:
//
//   ALTERN – jeder Mensch kann im Film stufenlos altern und wieder jung werden (reine Funktion der Zeit):
//     0    = wie besetzt (jung)
//     0.25 = eine graue Strähne vorn (Frisur „strubbel“ hat eine eigene Strähne, sonst grauen alle Haare leicht)
//     0.5  = graue Haare, kurzer grauer Bart, Schnurrbart, erste Falten, buschigere Brauen
//     0.75 = alter Mann: grau-weiße Haare, langer Bart, Falten, krummer Rücken
//     1    = uralter Opa: weiße Haare, weißer Rauschebart, buschige weiße Brauen, Falten, krummer Rücken, Gehstock
//     Besetzung: "alterung": 0…1 = Grundstufe in allen Szenen (damit wird alles beim Aufbau vorbereitet –
//     für jede Figur empfohlen, die im Film altert). Aktionen dazu (aktionen/012_zeitaktionen.js):
//     „altern“, „verjuengen“, „altersstufe“ – mit goldenem Glitzer während der Verwandlung.
//   ERSTARREN – Figuren mit der Aktion „erstarren“ (Zeit steht still) blinzeln und atmen nicht, wackeln nicht,
//     Symbole über dem Kopf und Tränen stehen still.
//   Gesicht: Accessoires „falten“ (feste Falten für alte Leute) und „schnauzbart“ (Schnurrbart mit Kontur, auch
//     weiß gut sichtbar); „alterungs_gesicht“ bekommt jeder Mensch automatisch (zeichnet nur, wenn er altert).
//   Ausdrücke: „geruehrt“, „guetig“, „geheimnisvoll“.
//
// Technik (wie kleidung.js): die Datei legt einen Schritt hinter den Bau des Körpers „mensch“ und umhüllt
// setzePose()/setzeGesicht() der Figur. Die Aktionen liefern zusätzliche Posen-Schlüssel („alterung“,
// „alterung2“, „erstarrt“). setzePose() liest sie; setzeGesicht() läuft in jedem Bild danach (drehbuch.js,
// bereiteVor) und bekommt die Filmzeit t (Glitzer, Stock, eingefrorene Zeit). Ohne diese Schlüssel und ohne
// „alterung“ in der Besetzung ändert sich an keiner Figur etwas (kein Teil sichtbar, gleiche Materialien).

import { hole, kanonisch, registriereAccessoire, registriereAusdruck } from '../registry.js';
import { THREE, kiste, zylinder, material, canvasTextur } from '../bau.js';
import { hex, hellig, mische as farbMix } from '../farben.js';
import { clamp, EASING, hash32, rauschen, zufall } from '../zeit.js';
import { basisStehen } from '../animationen.js';
import { braueFarbe } from '../gesicht.js';

const PI = Math.PI;
const sanft = EASING.sanft;
/** 0 unterhalb a, 1 oberhalb b, dazwischen weich. */
export const rampe = (k, a, b) => sanft(clamp((k - a) / (b - a)));
/** So lange bleibt eine Alterungs-Geste nach ihrem Ende wirksam (= bis zum Ende jeder Szene). */
export const IMMER = 1e6;

// ---------------------------------------------------------------- Farben je Stufe (Körper und Gesicht)
const GRAU = '#97928c', WEISS = '#f3f1ec';
/** Haarfarbe bei Stufe k (aus der Farbe des Haarteils); frueh = Frisur ohne eigene Strähne (graut ab 0.12). */
export function alteHaarfarbe(basis, k, frueh = false) {
  const f = farbMix(basis, GRAU, rampe(k, frueh ? 0.12 : 0.3, 0.6));
  return farbMix(f, WEISS, rampe(k, 0.6, 0.95));
}
/** Die „graue Strähne“ wird schon früh weiß (fertig bei 0.25). */
export const straehnenfarbe = (basis, k) => farbMix(basis, WEISS, rampe(k, 0.05, 0.24));
/** Der Bart graut etwas schneller als die Haare (bei 0.5 schon grau, bei 1 weiß). */
export const bartfarbe = (basis, k) => alteHaarfarbe(basis, Math.min(1, k + 0.05));
/** Brauen: dunkel (aus der Haarfarbe) → hellgrau → fast weiß. */
export function brauenfarbe(haarfarbe, k) {
  return farbMix(farbMix(braueFarbe(haarfarbe), '#b8b2aa', rampe(k, 0.3, 0.7)), '#ebe7e0', rampe(k, 0.7, 1));
}

// ---------------------------------------------------------------- Bau-Helfer (auch für 012_kleidung.js)
const trapezCache = new Map();
/** Pyramidenstumpf: oben bO × tO, unten bU × tU, Höhe h, Mitte im Ursprung (wie kleidung.js). */
export function trapezGeo(bO, tO, bU, tU, h) {
  const key = [bO, tO, bU, tU, h].map((v) => v.toFixed(4)).join('|');
  let g = trapezCache.get(key);
  if (!g) {
    g = new THREE.BoxGeometry(1, h, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const ob = p.getY(i) > 0; p.setX(i, p.getX(i) * (ob ? bO : bU)); p.setZ(i, p.getZ(i) * (ob ? tO : tU)); }
    p.needsUpdate = true; g.computeVertexNormals();
    trapezCache.set(key, g);
  }
  return g;
}
export function trapez(bO, tO, bU, tU, h, mat) {
  const m = new THREE.Mesh(trapezGeo(bO, tO, bU, tU, h), mat);
  m.castShadow = m.receiveShadow = true;
  return m;
}
/** Weiße Textur mit feinen, welligen Barthaar-Strähnen (wird mit der Bartfarbe eingefärbt). */
export function bartTextur() {
  return canvasTextur('012|bartstraehnen', 128, 256, (x, b, h) => {
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, b, h);
    x.lineCap = 'round';
    for (let i = 0; i < 11; i++) {
      const x0 = 6 + i * 11.6;
      x.strokeStyle = i % 2 ? 'rgba(60,45,35,0.16)' : 'rgba(60,45,35,0.1)'; x.lineWidth = i % 3 ? 3 : 4;
      x.beginPath(); x.moveTo(x0, -6);
      for (let y = 0; y <= h + 12; y += 12) x.lineTo(x0 + Math.sin(y * 0.06 + i * 1.7) * 3.5, y);
      x.stroke();
    }
  });
}

// ---------------------------------------------------------------- Gesicht: Falten, alte Brauen, Schnurrbart
const BRAUE_Y = 152, AUGE_X = 92, AUGE_Y = 236, MUND_Y = 352;

/** Falten in den 512×512-Gesichts-Canvas. s = {fuss, stirn, lach, saecke} je 0..1. */
export function zeichneFalten(x, P, s) {
  x.save();
  x.lineCap = 'round'; x.lineJoin = 'round';
  const ton = (a) => `rgba(146,82,56,${a.toFixed(3)})`;
  // Krähenfüße an den äußeren Augenwinkeln
  if (s.fuss > 0.01) {
    x.strokeStyle = ton(0.6 * s.fuss); x.lineWidth = 6;
    for (const sg of [-1, 1]) {
      const cx = 256 + sg * (AUGE_X + 58), cy = AUGE_Y - 4;
      for (const [a1, b1, a2, b2] of [[0, -16, 24, -30], [3, 0, 31, -1], [0, 16, 24, 30]]) {
        x.beginPath(); x.moveTo(cx + sg * a1, cy + b1); x.lineTo(cx + sg * a2, cy + b2); x.stroke();
      }
    }
  }
  // Stirnfalten: zwei sanfte Wellen über den Brauen (wandern mit hochgezogenen Brauen nach oben)
  if (s.stirn > 0.01) {
    x.strokeStyle = ton(0.5 * s.stirn); x.lineWidth = 6;
    const yb = BRAUE_Y - Math.max(0, P.braue_hoehe || 0) * 24 - 12;
    for (const [dy, w] of [[-24, 82], [-44, 64]]) {
      const y = yb + dy;
      x.beginPath(); x.moveTo(256 - w, y + 5);
      x.bezierCurveTo(256 - w * 0.55, y - 7, 256 - w * 0.2, y + 7, 256, y);
      x.bezierCurveTo(256 + w * 0.2, y - 7, 256 + w * 0.55, y + 7, 256 + w, y + 5);
      x.stroke();
    }
  }
  // Lachfalten: Klammern neben dem Mund
  if (s.lach > 0.01) {
    x.strokeStyle = ton(0.5 * s.lach); x.lineWidth = 7;
    for (const sg of [-1, 1]) {
      x.beginPath(); x.moveTo(256 + sg * 74, MUND_Y - 66); x.quadraticCurveTo(256 + sg * 104, MUND_Y - 22, 256 + sg * 88, MUND_Y + 26); x.stroke();
    }
  }
  // Tränensäcke: kleine Bögen unter den Augen
  if (s.saecke > 0.01) {
    x.strokeStyle = ton(0.42 * s.saecke); x.lineWidth = 5;
    for (const sg of [-1, 1]) { x.beginPath(); x.arc(256 + sg * AUGE_X, AUGE_Y + 14, 38, 0.3 * PI, 0.7 * PI); x.stroke(); }
  }
  x.restore();
}

/** Alte, buschige Brauen über die normalen zeichnen (gleiche Form und Lage wie in gesicht.js). */
function zeichneAlteBrauen(x, P, farbe, busch) {
  const rand = farbMix(farbe, '#6e5c4e', 0.5);
  const dicke = 15 * (P.braue_dicke || 1);
  for (const sg of [-1, 1]) {
    const bx = 256 + sg * AUGE_X, by = BRAUE_Y - (P.braue_hoehe || 0) * 24 - (P.braue_schief || 0) * sg * 13;
    x.save(); x.translate(bx, by); x.rotate(0.48 * sg * (P.braue_winkel || 0));
    x.lineCap = 'round';
    const bogen = () => { x.beginPath(); x.moveTo(-31, 3); x.quadraticCurveTo(0, -6, 31, 3); };
    x.strokeStyle = rand; x.lineWidth = dicke + 7; bogen(); x.stroke();
    x.strokeStyle = farbe; x.lineWidth = dicke + 1; bogen(); x.stroke();
    if (busch > 0.05) {
      // buschige Zipfel: außen nach oben-außen, dazu zwei kleine Härchen oben
      x.lineWidth = 7 + 3 * busch;
      for (const [a1, b1, a2, b2] of [[24, -4, 24 + 20 * busch, -9 - 12 * busch], [8, -7, 12 + 6 * busch, -12 - 10 * busch], [-10, -7, -12 - 6 * busch, -12 - 9 * busch]]) {
        x.strokeStyle = rand; x.lineWidth = 9 + 3 * busch; x.beginPath(); x.moveTo(sg * a1, b1); x.lineTo(sg * a2, b2); x.stroke();
        x.strokeStyle = farbe; x.lineWidth = 6 + 3 * busch; x.beginPath(); x.moveTo(sg * a1, b1); x.lineTo(sg * a2, b2); x.stroke();
      }
    }
    x.restore();
  }
}

/** Schnurrbart in Bartfarbe (mit dunklerem Rand, damit er auf heller Haut lesbar ist). */
export function zeichneAltenSchnurrbart(x, P, farbe, g) {
  const cy = MUND_Y - 30 - (P.mund_kurve || 0) * 6 - (P.mund_offen || 0) * 6;
  const pfad = () => {
    x.beginPath();
    for (const sg of [-1, 1]) x.ellipse(256 + sg * 40 * g, cy, 50 * g, 21 * g, sg * -0.3, 0, 2 * PI);
  };
  x.fillStyle = farbe; pfad(); x.fill();
  x.strokeStyle = farbMix(farbe, '#6e5c4e', 0.55); x.lineWidth = 5; pfad(); x.stroke();
  x.fillStyle = farbe;
  for (const sg of [-1, 1]) { x.beginPath(); x.ellipse(256 + sg * 40 * g, cy, 50 * g - 2.5, 21 * g - 2.5, sg * -0.3, 0, 2 * PI); x.fill(); }
}

/** Faltenstärken je Stufe. */
export function faltenBei(k) {
  return { fuss: rampe(k, 0.35, 0.6), stirn: rampe(k, 0.5, 0.8), lach: rampe(k, 0.6, 0.9), saecke: rampe(k, 0.72, 1) };
}

registriereAccessoire({
  name: 'falten', aliase: ['runzeln'], ort: 'gesicht',
  beschreibung: 'Freundliche Falten für alte Leute: Krähenfüße, zwei Stirnfalten, Lachfalten, kleine Tränensäcke (bei „alterung“ nicht nötig – das macht die Alterung selbst).',
  zeichne: (x, P) => zeichneFalten(x, P, { fuss: 0.9, stirn: 0.85, lach: 0.8, saecke: 0.7 }),
});

registriereAccessoire({
  name: 'schnauzbart', aliase: ['walrossbart'], ort: 'gesicht',
  beschreibung: 'Buschiger Schnurrbart in Haarfarbe mit feiner dunkler Kontur – auch weiß/grau gut sichtbar (Opa, Uhrmacher).',
  zeichne: (x, P, o) => zeichneAltenSchnurrbart(x, P, o.haarfarbe || '#8c8f96', 1),
});

registriereAccessoire({
  name: 'alterungs_gesicht', ort: 'gesicht',
  beschreibung: 'Bekommt jeder Mensch automatisch (nicht eintragen): zeichnet beim Altern Falten, buschige graue/weiße Brauen und den Schnurrbart.',
  zeichne: (x, P, o) => {
    const k = P.alterung;
    if (!(k > 0.001)) return;
    const haar = o.haarfarbe || '#5a3920';
    if (rampe(k, 0.3, 1) > 0.01) zeichneAlteBrauen(x, P, brauenfarbe(haar, k), rampe(k, 0.55, 1));
    zeichneFalten(x, P, faltenBei(k));
    const g = rampe(k, 0.42, 0.56);
    if (g > 0.01) zeichneAltenSchnurrbart(x, P, bartfarbe(haar, k), (0.35 + 0.65 * g) * (1 + 0.18 * rampe(k, 0.7, 1)));
  },
});

// ---------------------------------------------------------------- Ausdrücke
registriereAusdruck({
  name: 'geruehrt', aliase: ['freudentraenen', 'touched'],
  beschreibung: 'Gerührt: große glänzende Augen mit Freudentränen, weiche Brauen, sanftes Lächeln, rote Wangen.',
  werte: { auge_groesse: 1.14, auge_offen: 1.05, blick_y: 0.12, braue_winkel: 0.75, braue_hoehe: 0.35, mund_kurve: 0.8, mund_offen: 0.14, mund_breite: 0.8, glitzer: 1, tropfen: 1, wangen: 0.85 },
});
registriereAusdruck({
  name: 'guetig', aliase: ['warmherzig', 'gutmuetig'],
  beschreibung: 'Gütiges, warmes Lächeln: Augen zu sanften Bögen, weiche Brauen, rote Wangen (Opa, Uhrmacher).',
  werte: { augen: 'bogen', braue_winkel: 0.45, braue_hoehe: 0.15, mund_kurve: 0.8, mund_offen: 0.1, mund_breite: 0.85, wangen: 0.7 },
});
registriereAusdruck({
  name: 'geheimnisvoll', aliase: ['mysterioes', 'wissend'],
  beschreibung: 'Geheimnisvoll: halb gesenkte Lider, eine Braue hoch, Blick zur Seite, wissendes schiefes Lächeln.',
  werte: { auge_offen: 0.62, blick_x: 0.35, braue_schief: 0.7, braue_winkel: -0.15, mund_kurve: 0.6, mund_breite: 0.72, mund_schief: 0.45, wangen: 0.2 },
});

// ---------------------------------------------------------------- Erstarren: Grundhaltungen ohne Leerlauf
/** Haltung „wie eingefroren“ (Grundpose ohne Atmen/Pendeln) – die Aktion „erstarren“ setzt sie. */
export const STARR = {
  stehen: { koerper: [0, 0, 0], kopf: [0, 0, 0], arm_r: [0, 0, -0.07], arm_l: [0, 0, 0.07], bein_r: [0, 0, -0.025], bein_l: [0, 0, 0.025], kippen: [0, 0, 0] },
  sitzen: { koerper: [-0.06, 0, 0], kopf: [0.04, 0, 0], arm_r: [-0.42, 0.12, -0.04], arm_l: [-0.42, -0.12, 0.04], bein_r: [-PI / 2 + 0.06, 0, -0.04], bein_l: [-PI / 2 + 0.06, 0, 0.04], kippen: [0, 0, 0] },
  liegen: { koerper: [0, 0, 0], arm_r: [0, 0, -0.18], arm_l: [0, 0, 0.18], bein_r: [0, 0, -0.06], bein_l: [0, 0, 0.06] },
};
export const HALTUNG_CODE = { stehen: 0, sitzen: 1, liegen: 2 };

/** Blinzel-Zeitplan genau wie drehbuch.js (gleicher Startwert, gleiche Folge) – zum Anhalten der Lider. */
function blinzelPlan(seed, bis = 3600) {
  const r = zufall(seed);
  const zeiten = [];
  let t = 0.6 + r() * 2.5;
  while (t < bis) { zeiten.push(t); t += 2.2 + r() * 3.4; if (r() < 0.12) zeiten.push(t - 0.32); }
  zeiten.sort((a, b) => a - b);
  const D = 0.16;
  return (x) => {
    let lo = 0, hi = zeiten.length - 1, k = -1;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (zeiten[m] <= x) { k = m; lo = m + 1; } else hi = m - 1; }
    if (k < 0) return 0;
    const u = (x - zeiten[k]) / D;
    if (u < 0 || u > 1) return 0;
    return Math.sin(PI * u);
  };
}

/** Leerlauf-Bewegung (Atmen, Pendeln) einer Figur genau wie ablauf.js – Startwert aus Film-Seed und Figur-ID. */
export function leerlaufInfo(seed, id, masse) {
  const s = hash32(`${seed}|figur|${id}`);
  return { masse, phase: ((s % 1000) / 1000) * 2 * PI, rauschen: Array.from({ length: 12 }, (_, i) => rauschen(`${s}:${i}`)) };
}

// ---------------------------------------------------------------- Bau hinter dem Körper „mensch“
const mensch = hole('koerper', 'mensch');
if (!mensch || !mensch.parameter) throw new Error('012_alterung.js: Körper „mensch“ fehlt (engine/figuren.js muss zuerst geladen sein).');

mensch.parameter.alterung = {
  typ: 'zahl', min: 0, max: 1,
  beschreibung: 'Alterung (Grundstufe in allen Szenen, für die Aktionen „altern“/„verjuengen“/„altersstufe“): 0 = wie besetzt · 0.25 graue Strähne · 0.5 grauer Bart · 0.75 alter Mann · 1 uralter Opa mit Rauschebart, Falten, krummem Rücken und Stock',
};

const baueVorher = mensch.baue;
mensch.baue = (ctx, a) => {
  const extras = [...(a.extras || [])];
  const hat = (name) => extras.some((n) => kanonisch('accessoires', n) === name);
  const altert = typeof a.alterung === 'number';
  if (altert) for (let i = extras.length - 1; i >= 0; i--) if (kanonisch('accessoires', extras[i]) === 'falten') extras.splice(i, 1);   // macht die Alterung selbst
  if (!hat('alterungs_gesicht')) {
    const i = extras.indexOf('gesichts_extras');                                          // vor Tränen/Glitzer zeichnen
    extras.splice(i < 0 ? extras.length : i, 0, 'alterungs_gesicht');
  }
  const a2 = { ...a, extras };
  // Kapuzenpullis haben immer lange Ärmel
  if (hat('kapuzenpulli') && a.aermel !== 'keine') a2.aermel = 'lang';
  const fig = markiereHaare(a2, () => baueVorher(ctx, a2));
  faerbeOberteilteile(fig, a2);
  zeitTechnik(ctx, a2, fig);
  return fig;
};

/** Baut die Figur und markiert dabei alle Teile der Frisur (und eines Barts) mit userData.haar. */
function markiereHaare(a, bau) {
  const alt = [];
  const markiere = (e) => {
    if (!e || typeof e.baue !== 'function') return;
    const f = e.baue;
    alt.push([e, f]);
    e.baue = (c, o) => { const g = f(c, o); if (g) g.traverse((x) => { if (x.isMesh) x.userData.haar = true; }); return g; };
  };
  markiere(hole('frisuren', a.haare || 'kurz'));
  if ((a.extras || []).some((n) => kanonisch('accessoires', n) === 'bart')) markiere(hole('accessoires', 'bart'));
  try { return bau(); } finally { for (const [e, f] of alt.reverse()) e.baue = f; }
}

/** Teile mit userData.oberteil_ton (z. B. Kapuzenpulli) bekommen die Farbe des Oberteils (ton = heller/dunkler). */
function faerbeOberteilteile(fig, a) {
  const shirt = hex(a.oberteil, '#2f6fdb');
  fig.wurzel.traverse((o) => {
    if (!o.isMesh || o.userData.oberteil_ton == null) return;
    const ton = o.userData.oberteil_ton;
    o.material = material(ton ? hellig(shirt, ton) : shirt, { rau: 0.78 });
  });
}

function zeitTechnik(ctx, a, fig) {
  const m = fig.masse, G = fig.gelenke;
  const haarHex = hex(a.haarfarbe, '#5a3920');
  const basis = typeof a.alterung === 'number' ? clamp(a.alterung) : null;
  let teile = basis != null ? baueAlterteile(a, fig, haarHex) : null;
  const leer = leerlaufInfo(ctx.seed, ctx.id, m);
  const blinzeln = blinzelPlan(hash32(`${ctx.seed}|blinzeln|${ctx.id}`));
  let bild = null;                 // Werte aus setzePose() für setzeGesicht() im selben Bild
  const setzePose = fig.setzePose, setzeGesicht = fig.setzeGesicht;

  fig.setzePose = (p) => {
    setzePose(p);
    const al = p.alterung, al2 = p.alterung2, st = p.erstarrt;
    let k = basis ?? 0, glanz = 0, art = 0, stock = 1;
    if (Array.isArray(al)) {
      const ab = al[0] < -0.5 ? (basis ?? 0) : al[0];
      k = ab + (al[1] - ab) * clamp(al[2]);
    }
    if (Array.isArray(al2)) { glanz = clamp(al2[0]); art = al2[1] > 0.5 ? 1 : 0; stock = al2[2]; }
    k = clamp(k);
    if ((k > 1e-4 || glanz > 1e-3) && !teile) teile = baueAlterteile(a, fig, haarHex);
    if (teile) teile.setze(k, glanz, art, stock, p);
    const frozen = Array.isArray(st) && st[0] > 0.5 ? { lokal: st[1] / st[0], code: Math.round(st[2] / st[0]) } : null;
    bild = { k, frozen, p };
  };

  fig.setzeGesicht = (P0, t) => {
    let P = P0, tz = t;
    const b = bild;
    if (b && b.k > 1e-4) {
      P = { ...P0, alterung: b.k, wangen: Math.max(P0.wangen || 0, 0.42 * rampe(b.k, 0.5, 1)), braue_dicke: (P0.braue_dicke || 1) * (1 + 0.55 * rampe(b.k, 0.45, 1)) };
    }
    if (b && b.frozen) {
      // Zeit steht still: Lider wie ohne Blinzeln, Symbole/Tränen auf dem Stand des Erstarrens
      if (P === P0) P = { ...P0 };
      const bl = blinzeln(t);
      if (bl > 0) P.auge_offen = 1 - bl > 1e-9 ? P0.auge_offen / (1 - bl) : 1;
      tz = t - b.frozen.lokal;
      friereLeerlaufEin(fig, b.p, leer, t, tz, b.frozen.code);
    }
    setzeGesicht(P, tz);
    if (teile) teile.nachGesicht(t);
  };
}

/**
 * Atmen/Pendeln einer erstarrten Figur anhalten: Gelenke bekommen den Leerlauf des Erstarr-Moments tv
 * (die Geste „erstarren“ hat sie ohne Leerlauf gesetzt), das Becken den Leerlauf von tv statt von t.
 */
function friereLeerlaufEin(fig, p, leer, t, tv, code) {
  const G = fig.gelenke, m = fig.masse;
  if (code === 0) {
    const it = basisStehen(t, leer), iv = basisStehen(tv, leer), n = STARR.stehen;
    for (const j of ['koerper', 'kopf', 'arm_r', 'arm_l']) {
      G[j].rotation.x += iv[j][0] - n[j][0]; G[j].rotation.y += iv[j][1] - n[j][1]; G[j].rotation.z += iv[j][2] - n[j][2];
    }
    fig.kipp.position.set(p.wurzel[0] - it.wurzel[0] + iv.wurzel[0], m.huefte + p.wurzel[1] - it.wurzel[1] + iv.wurzel[1], p.wurzel[2]);
  } else if (code === 2) {
    // Liegen: Kopf atmet (z) und der Körper hebt sich minimal (skala y) – beides auf tv festhalten
    const a = (x) => Math.sin(x * 1.4 + leer.phase);
    G.kopf.rotation.z += 0.02 * (a(tv) - a(t));
    fig.kipp.scale.y *= (1 + 0.01 * a(tv)) / (1 + 0.01 * a(t));
  }
}

// ---------------------------------------------------------------- Alterungs-Teile (Haare, Bart, Rücken, Stock, Glitzer)
const V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), UNTEN = new THREE.Vector3(0, -1, 0);

function sternTextur() {
  return canvasTextur('012|glanzstern', 64, 64, (x, b, h) => {
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,240,190,0.85)'); g.addColorStop(1, 'rgba(255,200,80,0)');
    x.fillStyle = g; x.fillRect(0, 0, b, h);
    x.fillStyle = '#ffffff';
    x.beginPath();
    for (let i = 0; i < 8; i++) { const r = i % 2 ? 4 : 31; const w = -PI / 2 + (i * PI) / 4; const px = 32 + Math.cos(w) * r, py = 32 + Math.sin(w) * r; if (i) x.lineTo(px, py); else x.moveTo(px, py); }
    x.closePath(); x.fill();
  });
}
function bodenTextur() {
  return canvasTextur('012|bodenglanz', 128, 128, (x, b, h) => {
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 63);
    g.addColorStop(0, 'rgba(255,255,255,0.3)'); g.addColorStop(0.45, 'rgba(255,255,255,0.22)');
    g.addColorStop(0.72, 'rgba(255,255,255,0.95)'); g.addColorStop(0.8, 'rgba(255,255,255,0.4)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, b, h);
  });
}

function baueAlterteile(a, fig, haarHex) {
  const m = fig.masse, G = fig.gelenke, s = m.skala, kk = m.kopfSkala;
  const K = { b: m.kopf.b, h: m.kopf.h, t: m.kopf.t, mitte: m.kopf.h / 2 + 0.01 * kk };   // wie figuren.js

  // 1) Haare: jedes Haarteil bekommt ein eigenes Material (nur benutzt, wenn sich die Farbe ändert)
  const eigene = new Map();
  const haare = [];
  const haarMeshes = [];
  G.kopf.traverse((o) => { if (o.isMesh && o.userData.haar) haarMeshes.push(o); });
  // Frisuren ohne eigene Strähne (nur „strubbel“ hat eine) grauen dafür früher und gleichmäßig
  const frueh = !haarMeshes.some((o) => o.userData.straehne);
  for (const o of haarMeshes) {
    const straehne = !!o.userData.straehne;
    const key = `${o.material.uuid}|${straehne}`;
    if (!eigene.has(key)) eigene.set(key, { eigen: o.material.clone(), farbe: '#' + o.material.color.getHexString(), straehne });
    haare.push({ mesh: o, orig: o.material, e: eigene.get(key) });
  }

  // 2) Bart (am Kopf, Barthaar-Textur): Kinnbart + Wangen (0.34–0.46), Koteletten (0.38–0.5), Rauschebart wächst gleichmäßig (0.36–0.88)
  const bartMat = material('#ffffff', { rau: 0.95, eigen: true, map: bartTextur() });
  const bart = new THREE.Group(); bart.visible = false; G.kopf.add(bart);
  const zv = K.t / 2;
  const haenge = (mesh, h, x, y, z) => { const g = new THREE.Group(); mesh.position.y = -h / 2; g.add(mesh); g.position.set(x, y, z); bart.add(g); return g; };
  const kasten = (b, h, t, rund) => kiste(b, h, t, '#ffffff', { rund: Math.min(rund, b / 2 - 0.001, h / 2 - 0.001, t / 2 - 0.001), material: bartMat });
  const hK = 0.25 * K.h;
  const kinn = haenge(kasten(K.b * 0.8, hK, 0.15 * kk, 0.05 * kk), hK, 0, K.mitte - 0.33 * K.h, zv - 0.03 * kk);
  const hW = 0.4 * K.h;
  const wangen = [-1, 1].map((sg) => haenge(kasten(0.15 * K.b, hW, 0.17 * kk, 0.04 * kk), hW, sg * (K.b / 2 - 0.07 * K.b), K.mitte - 0.06 * K.h, zv - 0.055 * kk));
  const hKo = 0.3 * K.h;
  const kot = [-1, 1].map((sg) => haenge(kasten(0.075 * kk, hKo, K.t * 0.42, 0.025 * kk), hKo, sg * (K.b / 2 + 0.004), K.mitte + 0.14 * K.h, K.t * 0.17));
  const hL = 0.42 * kk;
  const lang = haenge(trapez(K.b * 0.74, 0.14 * kk, K.b * 0.2, 0.09 * kk, hL, bartMat), hL, 0, K.mitte - 0.33 * K.h - hK + 0.04 * kk, zv - 0.035 * kk);

  // 3) Gehstock (am Körper-Ursprung): Griff in der rechten Hand, Spitze neben dem rechten Fuß auf dem Boden –
  //    hängt der Arm, steht er senkrecht; hebt die Figur den Arm (Umarmung, Rennen), lehnt er schräg.
  const holz = material('#7a4a26', { rau: 0.55 });
  const stock = new THREE.Group(); stock.visible = false; fig.wurzel.add(stock);
  const schaftG = new THREE.Group(); stock.add(schaftG);
  const schaft = zylinder(0.022 * s, 0.022 * s, 1, '#7a4a26', { material: holz, segmente: 10 }); schaft.position.y = -0.5; schaftG.add(schaft);
  const r = 0.055 * s;
  const griff = new THREE.Mesh(new THREE.TorusGeometry(r, 0.022 * s, 8, 18, PI), holz);
  griff.castShadow = griff.receiveShadow = true;
  griff.rotation.y = -PI / 2; griff.position.set(0, 0, r); stock.add(griff);
  const spitze = zylinder(0.022 * s, 0.022 * s, 0.05 * s, '#7a4a26', { material: holz, segmente: 10 }); spitze.position.set(0, -0.025 * s, 2 * r); stock.add(spitze);
  const fuss = zylinder(0.027 * s, 0.027 * s, 0.035 * s, '#2a2a2e', { segmente: 10, rau: 0.8 }); stock.add(fuss);

  // 4) Goldener Glitzer + Schein während der Verwandlung
  const glanzG = new THREE.Group(); glanzG.visible = false; fig.wurzel.add(glanzG);
  const sternMat = new THREE.SpriteMaterial({ map: sternTextur(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  sternMat.color.set('#ffd36a').multiplyScalar(2.2);
  const sterne = [];
  for (let i = 0; i < 42; i++) { const sp = new THREE.Sprite(sternMat); sp.renderOrder = 6; glanzG.add(sp); sterne.push(sp); }
  // Glanzkreis auf dem Boden (flach, schneidet die Figur nicht)
  const bodenMat = new THREE.MeshBasicMaterial({ map: bodenTextur(), transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  bodenMat.color.set('#ffcc3a').multiplyScalar(1.5);
  const boden = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), bodenMat);
  boden.rotation.x = -PI / 2; boden.position.y = 0.02; boden.renderOrder = 4; boden.userData.keine_verdeckung = true; glanzG.add(boden);

  let stockK = 0, glanzW = 0, glanzArt = 0;
  return {
    setze(k, glanz, art, stockFlag, p) {
      // Haare
      for (const h of haare) {
        const ziel = h.e.straehne ? straehnenfarbe(h.e.farbe, k) : alteHaarfarbe(h.e.farbe, k, frueh);
        if (ziel === h.e.farbe) { h.mesh.material = h.orig; continue; }
        h.e.eigen.color.set(ziel);
        h.mesh.material = h.e.eigen;
      }
      // Bart
      const fK = rampe(k, 0.34, 0.46), fKo = rampe(k, 0.38, 0.5), fL = clamp((k - 0.36) / 0.52);
      bart.visible = fK > 0.06;                                  // ab 6 % (keine hauchdünnen Streifen)
      if (bart.visible) {
        bartMat.color.set(bartfarbe(haarHex, k));
        kinn.scale.set(0.6 + 0.4 * fK, fK, 0.6 + 0.4 * fK);
        for (const g of wangen) { g.visible = fK > 0.25; g.scale.set(0.6 + 0.4 * fK, fK, 0.6 + 0.4 * fK); }
        for (const g of kot) { g.visible = fKo > 0.25; g.scale.set(1, Math.max(fKo, 0.001), 1); }
        lang.visible = fL > 0.06; lang.scale.set(0.7 + 0.3 * fL, Math.max(fL, 0.001), 0.75 + 0.25 * fL);
      }
      // krummer Rücken (nicht im Liegen)
      const liegt = Math.min(1, Math.abs((p.kippen && p.kippen[0]) || 0) / (PI / 2));
      const bu = rampe(k, 0.6, 1) * (1 - liegt);
      if (bu > 0) {
        G.koerper.rotation.x += 0.3 * bu;
        G.kopf.rotation.x -= 0.24 * bu;
        G.arm_r.rotation.x -= 0.3 * bu;
        G.arm_l.rotation.x -= 0.3 * bu;
      }
      // Gehstock ab ≈ 0.85
      stockK = rampe(k, 0.84, 0.94) * (stockFlag > 0.5 ? 1 : 0) * (1 - liegt);
      stock.visible = stockK > 0.01;
      if (stockK > 0) G.arm_r.rotation.x -= 0.14 * stockK;     // Hand etwas nach vorn – Stock vor dem Fuß
      glanzW = glanz; glanzArt = art;
      glanzG.visible = glanz > 0.01;
    },
    nachGesicht(t) {
      if (stock.visible) {
        fig.wurzel.updateMatrixWorld(true);
        const hw = fig.anker.hand_rechts.getWorldPosition(V1);
        fig.wurzel.worldToLocal(hw);
        hw.z += 0.05 * s;                                             // vor der Faust
        const fussPunkt = V2.set(-m.arm.x, 0, 0.14 * s);               // Boden neben dem rechten Fuß
        const dir = fussPunkt.sub(hw);
        const L = Math.max(0.1, dir.length());
        stock.position.copy(hw);
        stock.quaternion.setFromUnitVectors(UNTEN, dir.multiplyScalar(1 / L));
        stock.scale.setScalar(stockK);
        schaftG.scale.y = L;
        fuss.position.y = -L + 0.0175 * s;
      }
      if (glanzG.visible) {
        const H = m.hoehe, R = 0.42 * m.breite + 0.1;
        const N = sterne.length;
        for (let i = 0; i < N; i++) {
          const sp = sterne[i];
          const u = (i * 0.6180339 + t * (glanzArt ? 0.55 : 0.38)) % 1;
          const w = i * 2.39996 + t * (glanzArt ? 5.2 : 2.3) * (i % 2 ? 1 : -0.8);
          const rr = R * (glanzArt ? 1.2 - 0.6 * u : 0.85 + 0.25 * Math.sin(i * 1.3 + t * 1.7));
          sp.position.set(Math.cos(w) * rr, 0.05 + u * H * 1.12, Math.sin(w) * rr);
          const funkeln = 0.55 + 0.45 * Math.sin(t * 11 + i * 2.1);
          sp.scale.setScalar(((0.05 + 0.08 * ((i * 7) % 5) / 4) * s * 1.7 * Math.sin(PI * u) * funkeln) + 1e-4);
        }
        sternMat.opacity = glanzW;
        boden.scale.setScalar(m.breite * (1.7 + 0.12 * Math.sin(t * 6)) * (glanzArt ? 1.15 : 1));
        bodenMat.opacity = Math.min(1, (glanzArt ? 0.75 : 0.55) * glanzW);
      }
    },
  };
}
