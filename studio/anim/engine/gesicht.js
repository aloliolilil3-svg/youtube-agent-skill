// Gesichter: eigene Zeichnung (keine fremden Vorlagen) auf ein transparentes Canvas, das als
// Ebene vor dem Kopf sitzt. Ein Ausdruck ist ein Satz Gesichtsparameter; Wechsel werden weich
// überblendet (Zahlen interpoliert, Formen überblendet). Zeichnen ist eine reine Funktion der
// Parameter → deterministisch (Cache über einen Schlüssel).

import { registriereAusdruck, hole } from './registry.js';
import { hex, hellig } from './farben.js';

/** Gesichtsparameter mit Standardwerten (= Ausdruck „neutral“). */
export const GESICHT_STANDARD = {
  augen: 'oval',        // oval | bogen (^^) | zu (‿) | kneifen (> <) | herz | stern | x | spirale | kreis | schlitz
  auge_offen: 1,        // 0..1.3 – Höhe der ovalen Augen (Blinzeln multipliziert)
  auge_groesse: 1,      // 0.6..1.5
  pupille: 1,           // nur 'kreis': Pupillengröße 0.3..1
  glanz: 1,             // Lichtpunkte in den Augen 0..1
  blick_x: 0,           // −1..1 Augen nach links/rechts (aus Sicht der Kamera)
  blick_y: 0,           // −1..1 Augen nach unten/oben
  seitenblick: 0,       // −1..1 ganzes Gesicht wandert zur Seite wie bei gedrehtem Kopf (Augen am weitesten, Mund am wenigsten)
  braue_winkel: 0,      // −1 böse (\ /) .. +1 traurig (/ \)
  braue_hoehe: 0,       // −1..1
  braue_schief: 0,      // −1..1 eine Braue höher
  braue_dicke: 1,
  mund_form: 'normal',  // normal | o | welle | zaehne | zunge
  mund_kurve: 0.35,     // −1 traurig .. +1 Lächeln
  mund_offen: 0,        // 0..1
  mund_breite: 1,       // 0.4..1.6
  mund_schief: 0,       // −1..1
  wangen: 0.25,         // Rötung 0..1
  traenen: 0,           // 0..1
  schweiss: 0,          // 0..1
  zwinkern: 0,          // 0..1 (ein Auge zu)
  farbe_ton: null,      // Gesichtsfarbe (z. B. rot vor Wut) …
  farbe_ton_staerke: 0, // … Stärke 0..1
  symbol: null,         // über dem Kopf: zzz | herzen | wut | fragezeichen | ausrufezeichen | gluehbirne | sterne
};
const FORMEN = ['augen', 'mund_form', 'symbol', 'farbe_ton'];
export const AUGEN_FORMEN = ['oval', 'bogen', 'zu', 'kneifen', 'herz', 'stern', 'x', 'spirale', 'kreis', 'schlitz'];
export const MUND_FORMEN = ['normal', 'o', 'welle', 'zaehne', 'zunge'];
export const SYMBOLE = ['zzz', 'herzen', 'wut', 'fragezeichen', 'ausrufezeichen', 'gluehbirne', 'sterne'];

function ausdruck(name, beschreibung, werte, aliase) { registriereAusdruck({ name, beschreibung, werte, aliase }); }

ausdruck('neutral', 'Ruhig, leichtes Lächeln (Standard).', {});
ausdruck('freude', 'Fröhlich, offenes Lächeln.', { auge_offen: 1.05, braue_hoehe: 0.3, mund_kurve: 0.9, mund_offen: 0.28, wangen: 0.45 }, ['happy', 'froh']);
ausdruck('lachen', 'Lacht herzhaft, Augen zu Bögen (^^), Mund weit offen.', { augen: 'bogen', braue_hoehe: 0.45, mund_kurve: 1, mund_offen: 0.8, mund_breite: 1.15, wangen: 0.6 }, ['laugh']);
ausdruck('wow', 'Staunt: große Augen, hochgezogene Brauen, Mund „O“.', { auge_groesse: 1.25, auge_offen: 1.2, braue_hoehe: 0.9, mund_form: 'o', mund_offen: 0.75 }, ['staunen', 'ueberrascht']);
ausdruck('traurig', 'Traurig: Brauen innen hoch, Mundwinkel runter, Blick gesenkt.', { auge_offen: 0.85, blick_y: -0.45, braue_winkel: 0.9, braue_hoehe: 0.1, mund_kurve: -0.75, wangen: 0.1 }, ['sad']);
ausdruck('weinen', 'Weint: zugekniffene Augen, Tränenbäche, offener Mund.', { augen: 'kneifen', braue_winkel: 1, braue_hoehe: 0.25, mund_kurve: -0.9, mund_offen: 0.55, traenen: 1, wangen: 0.35 }, ['cry']);
ausdruck('wuetend', 'Wütend: Brauen tief und schräg, Zähne zusammen, roter Kopf.', { auge_offen: 0.72, braue_winkel: -1, braue_hoehe: -0.45, braue_dicke: 1.3, mund_form: 'zaehne', mund_kurve: -0.5, mund_offen: 0.4, farbe_ton: '#ff3b30', farbe_ton_staerke: 0.33, symbol: 'wut', wangen: 0 }, ['angry', 'sauer']);
ausdruck('angst', 'Angst: Kulleraugen mit kleinen Pupillen, Wellenmund, Schweißtropfen.', { augen: 'kreis', auge_groesse: 1.12, pupille: 0.45, braue_winkel: 0.8, braue_hoehe: 0.7, mund_form: 'welle', mund_breite: 0.9, schweiss: 1, farbe_ton: '#d6e6ff', farbe_ton_staerke: 0.25, wangen: 0 }, ['scared', 'furcht']);
ausdruck('schlafen', 'Schläft: Augen zu, kleiner offener Mund, „Zzz“.', { augen: 'zu', braue_hoehe: -0.1, mund_form: 'o', mund_offen: 0.22, mund_breite: 0.55, wangen: 0.3, symbol: 'zzz' }, ['sleeping']);
ausdruck('zwinkern', 'Zwinkert verschmitzt mit einem Auge.', { zwinkern: 1, mund_kurve: 0.85, mund_schief: 0.35, braue_schief: 0.5, wangen: 0.35 }, ['wink']);
ausdruck('nachdenklich', 'Denkt nach: Blick nach oben zur Seite, schiefer Mund.', { blick_x: 0.65, blick_y: 0.6, braue_schief: 0.8, braue_winkel: 0.2, mund_kurve: -0.1, mund_breite: 0.6, mund_schief: 0.5, wangen: 0.15 }, ['thinking']);
ausdruck('verliebt', 'Verliebt: Herzaugen, rote Wangen, Herzchen über dem Kopf.', { augen: 'herz', auge_groesse: 1.15, mund_kurve: 0.9, mund_offen: 0.2, wangen: 1, symbol: 'herzen' }, ['in_love']);
ausdruck('ekel', 'Ekel: Augen zusammengekniffen, Zunge raus, grünlich.', { auge_offen: 0.45, braue_winkel: -0.4, braue_hoehe: -0.3, mund_form: 'zunge', mund_kurve: -0.4, mund_schief: -0.3, farbe_ton: '#7ed957', farbe_ton_staerke: 0.42, wangen: 0 }, ['disgust', 'igitt']);
ausdruck('schock', 'Schock: riesige Augen, winzige Pupillen, Mund weit auf, „!“.', { augen: 'kreis', auge_groesse: 1.35, pupille: 0.35, braue_hoehe: 1, mund_form: 'o', mund_offen: 1, mund_breite: 1.2, farbe_ton: '#eef4ff', farbe_ton_staerke: 0.15, symbol: 'ausrufezeichen', wangen: 0 }, ['shock', 'schreck']);
ausdruck('grinsen', 'Grinst schief und selbstzufrieden.', { auge_offen: 0.8, mund_kurve: 0.95, mund_schief: 0.6, mund_breite: 1.1, braue_schief: -0.4 }, ['grin', 'smirk']);
ausdruck('verwirrt', 'Verwirrt: eine Braue hoch, Wellenmund, „?“ über dem Kopf.', { braue_schief: 1, braue_winkel: 0.3, mund_form: 'welle', mund_breite: 0.7, blick_x: -0.3, symbol: 'fragezeichen' }, ['confused']);
ausdruck('stolz', 'Stolz und zufrieden: Augen zu Bögen, breites Lächeln.', { augen: 'bogen', mund_kurve: 0.9, braue_hoehe: 0.3, wangen: 0.4 }, ['proud']);
ausdruck('muede', 'Müde: halb geschlossene Augen, flacher Mund.', { auge_offen: 0.42, braue_winkel: 0.4, mund_kurve: 0, mund_breite: 0.7, wangen: 0.1 }, ['tired']);
ausdruck('schwindelig', 'Schwindelig: Spiralaugen, Wellenmund, Sterne kreisen.', { augen: 'spirale', mund_form: 'welle', symbol: 'sterne', wangen: 0.2 }, ['dizzy']);
ausdruck('schuechtern', 'Schüchtern: Blick zur Seite nach unten, knallrote Wangen.', { blick_y: -0.6, blick_x: 0.45, mund_kurve: 0.4, mund_breite: 0.6, wangen: 1, braue_winkel: 0.5 }, ['shy']);
ausdruck('genervt', 'Genervt: Augen halb zu, schiefer Mund.', { auge_offen: 0.5, braue_winkel: -0.2, braue_hoehe: -0.2, mund_kurve: -0.3, mund_breite: 0.8, mund_schief: -0.4, wangen: 0 }, ['annoyed']);
ausdruck('frech', 'Frech: zwinkert und streckt die Zunge raus.', { zwinkern: 1, mund_form: 'zunge', mund_kurve: 0.6, wangen: 0.3 }, ['cheeky']);
ausdruck('idee', 'Hat eine Idee: Augen auf, Lächeln, Glühbirne über dem Kopf.', { auge_offen: 1.15, braue_hoehe: 0.7, mund_kurve: 0.9, mund_offen: 0.35, wangen: 0.35, symbol: 'gluehbirne' }, ['idea']);
ausdruck('ko', 'K.o.: X-Augen, Wellenmund, Sterne kreisen.', { augen: 'x', mund_form: 'welle', symbol: 'sterne', wangen: 0 }, ['knocked_out']);
ausdruck('stern_augen', 'Begeistert: Sternchenaugen, breites Lachen.', { augen: 'stern', auge_groesse: 1.2, mund_kurve: 1, mund_offen: 0.6, wangen: 0.5 }, ['star_eyes', 'begeistert']);

/** Werte eines Ausdrucks (mit Standardwerten). */
export function ausdruckWerte(name) {
  const e = hole('ausdruecke', name) || hole('ausdruecke', 'neutral');
  return { ...GESICHT_STANDARD, ...e.werte };
}

/** Zwei Parametersätze mischen. Formen werden als (a, b, k) gemerkt und überblendet. */
export function mischeGesicht(A, B, k) {
  if (k <= 0) return { ...A };
  if (k >= 1) return { ...B };
  const o = {};
  for (const key of Object.keys(GESICHT_STANDARD)) {
    const a = A[key], b = B[key];
    if (FORMEN.includes(key)) {
      o[key] = a; if (a !== b) { o[key + '_b'] = b; o[key + '_k'] = k; }
    } else o[key] = a + (b - a) * k;
  }
  if (A.farbe_ton !== B.farbe_ton) {
    // Farbton: Stärke über die Mitte ein-/ausblenden
    o.farbe_ton = k < 0.5 ? A.farbe_ton : B.farbe_ton;
    o.farbe_ton_staerke = k < 0.5 ? A.farbe_ton_staerke * (1 - 2 * k) : B.farbe_ton_staerke * (2 * k - 1);
    delete o.farbe_ton_b; delete o.farbe_ton_k;
  }
  return o;
}

/**
 * Gesichtsparameter auf 1/200 runden. Gezeichnet wird IMMER der gerundete Satz – so ist das
 * Bild eine reine Funktion des Cache-Schlüssels (sonst hinge es davon ab, welches Bild vorher
 * gezeichnet wurde, und parallele Browser lieferten minimal andere Pixel).
 */
export function quantisiereGesicht(P) {
  const o = {};
  for (const k of Object.keys(P)) { const v = P[k]; o[k] = typeof v === 'number' ? Math.round(v * 200) / 200 : v; }
  return o;
}

/** Schlüssel für den Zeichen-Cache (aus dem gerundeten Parametersatz). */
export function gesichtsSchluessel(P, extra = '') {
  return Object.keys(P).sort().map((k) => `${k}:${P[k]}`).join('|') + '#' + extra;
}

// ---------------------------------------------------------------- Zeichnen
const AUGE_X = 92, AUGE_Y = 236, MUND_Y = 352, BRAUE_Y = 152;

function pfadHerz(x, cx, cy, s) {
  x.beginPath();
  x.moveTo(cx, cy + s * 0.9);
  x.bezierCurveTo(cx - s * 1.5, cy - s * 0.1, cx - s * 0.7, cy - s * 1.25, cx, cy - s * 0.45);
  x.bezierCurveTo(cx + s * 0.7, cy - s * 1.25, cx + s * 1.5, cy - s * 0.1, cx, cy + s * 0.9);
  x.closePath();
}
function pfadStern(x, cx, cy, r1, r2, n = 5, dreh = -Math.PI / 2) {
  x.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? r2 : r1;
    const a = dreh + (i * Math.PI) / n;
    const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
    if (i) x.lineTo(px, py); else x.moveTo(px, py);
  }
  x.closePath();
}

function zeichneAuge(x, stil, cx, cy, P, o, seite) {
  const g = P.auge_groesse;
  const dunkel = o.augenfarbe || '#2b1d14';
  x.fillStyle = dunkel; x.strokeStyle = dunkel; x.lineCap = 'round'; x.lineJoin = 'round';
  const bx = cx + P.blick_x * 13, by = cy - P.blick_y * 11;
  switch (stil) {
    case 'bogen': x.lineWidth = 13; x.beginPath(); x.arc(cx, cy + 12, 25 * g, Math.PI + 0.42, 2 * Math.PI - 0.42); x.stroke(); return;
    case 'zu': x.lineWidth = 12; x.beginPath(); x.arc(cx, cy - 14, 25 * g, 0.42, Math.PI - 0.42); x.stroke(); return;
    case 'kneifen': {
      x.lineWidth = 12; const s = 20 * g; const d = seite < 0 ? 1 : -1;
      x.beginPath(); x.moveTo(cx - d * s, cy - s * 0.85); x.lineTo(cx + d * s * 0.75, cy); x.lineTo(cx - d * s, cy + s * 0.85); x.stroke(); return;
    }
    case 'herz': x.fillStyle = '#e8344e'; pfadHerz(x, cx, cy, 30 * g); x.fill(); x.fillStyle = 'rgba(255,255,255,0.85)'; x.beginPath(); x.arc(cx - 11 * g, cy - 12 * g, 7 * g, 0, 7); x.fill(); return;
    case 'stern': x.fillStyle = '#ffc928'; pfadStern(x, cx, cy, 38 * g, 17 * g); x.fill(); x.lineWidth = 5; x.strokeStyle = '#b77c00'; x.stroke(); x.fillStyle = '#fff'; x.beginPath(); x.arc(cx - 6, cy - 9, 6, 0, 7); x.fill(); return;
    case 'x': { x.lineWidth = 12; const s = 20 * g; x.beginPath(); x.moveTo(cx - s, cy - s); x.lineTo(cx + s, cy + s); x.moveTo(cx + s, cy - s); x.lineTo(cx - s, cy + s); x.stroke(); return; }
    case 'spirale': {
      x.lineWidth = 7; x.beginPath();
      for (let a = 0; a < Math.PI * 5; a += 0.15) { const r = 2 + a * 2.5 * g; const px = cx + Math.cos(a * seite) * r, py = cy + Math.sin(a * seite) * r; if (a) x.lineTo(px, py); else x.moveTo(px, py); }
      x.stroke(); return;
    }
    case 'kreis': {
      const r = 37 * g;
      const offen = Math.max(0.05, P.auge_offen);
      x.save(); x.translate(cx, cy); x.scale(1, Math.min(1, offen));
      x.fillStyle = '#ffffff'; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill();
      x.lineWidth = 6; x.strokeStyle = dunkel; x.stroke();
      x.fillStyle = dunkel; x.beginPath(); x.arc(P.blick_x * r * 0.4, -P.blick_y * r * 0.4, r * 0.42 * P.pupille + 4, 0, 7); x.fill();
      x.restore(); return;
    }
    case 'schlitz': x.lineWidth = 12; x.beginPath(); x.moveTo(cx - 24 * g, cy + 2); x.lineTo(cx + 24 * g, cy - 2); x.stroke(); return;
    default: {
      const rx = 28 * g, ry = 38 * g * Math.max(0, P.auge_offen);
      if (ry < 5) { x.lineWidth = 11; x.beginPath(); x.moveTo(bx - rx, by); x.lineTo(bx + rx, by); x.stroke(); return; }
      x.beginPath(); x.ellipse(bx, by, rx, ry, 0, 0, 7); x.fill();
      if (P.glanz > 0 && P.auge_offen > 0.35) {
        x.fillStyle = `rgba(255,255,255,${0.95 * P.glanz})`;
        x.beginPath(); x.arc(bx + 9 * g, by - 13 * g * Math.min(1, P.auge_offen), 10 * g, 0, 7); x.fill();
        x.beginPath(); x.arc(bx - 8 * g, by + 11 * g * Math.min(1, P.auge_offen), 4.5 * g, 0, 7); x.fill();
      }
    }
  }
}

function zeichneMund(x, form, P, o) {
  const w = 118 * P.mund_breite;
  const cx = 256 + P.mund_schief * 22 + 20 * (P.seitenblick || 0);
  const cy = MUND_Y;
  const c = P.mund_kurve, op = P.mund_offen;
  const dunkel = o.augenfarbe || '#2b1d14';
  x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = dunkel;
  const links = [cx - w / 2, cy - c * 10 - P.mund_schief * 10];
  const rechts = [cx + w / 2, cy - c * 10 + P.mund_schief * 10];
  if (form === 'o') {
    const rx = 18 + 22 * op * P.mund_breite, ry = 16 + 34 * op;
    x.fillStyle = '#6b2121'; x.beginPath(); x.ellipse(cx, cy + 10, rx, ry, 0, 0, 7); x.fill();
    x.lineWidth = 8; x.stroke();
    x.fillStyle = '#e86b7a'; x.beginPath(); x.ellipse(cx, cy + 10 + ry * 0.5, rx * 0.6, ry * 0.32, 0, 0, 7); x.fill();
    return;
  }
  if (form === 'welle') {
    x.lineWidth = 11; x.beginPath();
    for (let i = 0; i <= 40; i++) { const u = i / 40; const px = cx - w / 2 + u * w; const py = cy + 6 + Math.sin(u * Math.PI * 4) * 9 - c * 8; if (i) x.lineTo(px, py); else x.moveTo(px, py); }
    x.stroke(); return;
  }
  if (form === 'zaehne') {
    const h = 34 + 26 * op, bw = Math.max(70, w * 0.95);
    x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect(cx - bw / 2, cy - h / 2 + 8, bw, h, 14); x.fill();
    x.lineWidth = 7; x.stroke();
    x.lineWidth = 4; x.beginPath(); x.moveTo(cx - bw / 2, cy + 8); x.lineTo(cx + bw / 2, cy + 8);
    for (let i = 1; i < 5; i++) { const px = cx - bw / 2 + (i * bw) / 5; x.moveTo(px, cy - h / 2 + 8); x.lineTo(px, cy + h / 2 + 8); }
    x.stroke(); return;
  }
  if (form === 'zunge') {
    x.lineWidth = 12; x.beginPath(); x.moveTo(...links); x.quadraticCurveTo(cx, cy + c * 40, ...rechts); x.stroke();
    x.fillStyle = '#f0708a'; x.strokeStyle = '#b83a55'; x.lineWidth = 5;
    const tx = cx + 14, ty = cy + c * 18 + 2;
    x.beginPath(); x.moveTo(tx - 24, ty); x.lineTo(tx - 24, ty + 34); x.arc(tx, ty + 34, 24, Math.PI, 0, true); x.lineTo(tx + 24, ty); x.closePath(); x.fill(); x.stroke();
    x.beginPath(); x.moveTo(tx, ty + 6); x.lineTo(tx, ty + 36); x.stroke();
    return;
  }
  // normal
  if (op < 0.06) {
    x.lineWidth = 12; x.beginPath(); x.moveTo(...links); x.quadraticCurveTo(cx, cy + c * 46, ...rechts); x.stroke();
    return;
  }
  const oben = cy + c * 26 - op * 4;
  const unten = cy + c * 46 + op * 96;
  x.save();
  x.beginPath(); x.moveTo(...links); x.quadraticCurveTo(cx, oben, ...rechts); x.quadraticCurveTo(cx, unten, ...links); x.closePath();
  x.fillStyle = '#6b2121'; x.fill();
  x.clip();
  if (op > 0.25) {
    x.fillStyle = '#f07c8e'; x.beginPath(); x.ellipse(cx, (oben + unten) / 2 + (unten - oben) * 0.42, w * 0.32, (unten - oben) * 0.4, 0, 0, 7); x.fill();
  }
  if (op > 0.3 && c > 0.2) { x.fillStyle = '#ffffff'; x.fillRect(cx - w / 2, Math.min(links[1], rechts[1]) - 40, w, 40 + (oben - Math.min(links[1], rechts[1])) * 0.5 + 14); }
  x.restore();
  x.lineWidth = 8; x.beginPath(); x.moveTo(...links); x.quadraticCurveTo(cx, oben, ...rechts); x.quadraticCurveTo(cx, unten, ...links); x.closePath(); x.stroke();
}

/**
 * Zeichnet ein Gesicht in einen 512×512-Canvas (transparent).
 * o: { augenfarbe, braue_farbe, haut, zusatz: [fn(ctx2d, P)] (Accessoires wie Schnurrbart), t }
 */
export function zeichneGesicht(ctx, P, o = {}) {
  const x = ctx;
  x.clearRect(0, 0, 512, 512);
  // Wangen
  if (P.wangen > 0.01) {
    for (const s of [-1, 1]) {
      const g = x.createRadialGradient(256 + s * 150, 318, 4, 256 + s * 150, 318, 52);
      g.addColorStop(0, `rgba(255,96,110,${0.5 * P.wangen})`);
      g.addColorStop(1, 'rgba(255,96,110,0)');
      x.fillStyle = g; x.beginPath(); x.ellipse(256 + s * 150, 318, 56, 34, 0, 0, 7); x.fill();
    }
  }
  // Brauen
  const seit = P.seitenblick || 0;
  const braue = o.braue_farbe || o.augenfarbe || '#2b1d14';
  for (const s of [-1, 1]) {
    const bx = 256 + s * AUGE_X + 27 * seit, by = BRAUE_Y - P.braue_hoehe * 24 - P.braue_schief * s * 13;
    const a = 0.48 * s * P.braue_winkel;
    x.save(); x.translate(bx, by); x.rotate(a);
    x.strokeStyle = braue; x.lineCap = 'round'; x.lineWidth = 15 * P.braue_dicke;
    x.beginPath(); x.moveTo(-31, 3); x.quadraticCurveTo(0, -6, 31, 3); x.stroke();
    x.restore();
  }
  // Augen (Formen ggf. überblenden)
  for (const s of [-1, 1]) {
    const cx = 256 + s * AUGE_X + 36 * seit;
    const zw = s > 0 ? P.zwinkern : 0;
    const alle = [[P.augen, 1 - (P.augen_k || 0)]];
    if (P.augen_b) alle.push([P.augen_b, P.augen_k]);
    for (const [stil, w] of alle) {
      if (w <= 0.001) continue;
      if (zw > 0.01) {
        x.globalAlpha = w * (1 - zw); zeichneAuge(x, stil, cx, AUGE_Y, P, o, s);
        x.globalAlpha = w * zw; zeichneAuge(x, 'bogen', cx, AUGE_Y, P, o, s);
      } else { x.globalAlpha = w; zeichneAuge(x, stil, cx, AUGE_Y, P, o, s); }
    }
    x.globalAlpha = 1;
  }
  // Tränen
  if (P.traenen > 0.01) {
    for (const s of [-1, 1]) {
      const cx = 256 + s * (AUGE_X + 8);
      const g = x.createLinearGradient(0, AUGE_Y + 20, 0, 512);
      g.addColorStop(0, `rgba(120,190,255,${0.95 * P.traenen})`);
      g.addColorStop(1, `rgba(120,190,255,${0.55 * P.traenen})`);
      x.fillStyle = g;
      x.beginPath(); x.roundRect(cx - 13, AUGE_Y + 22, 26, 512 - AUGE_Y - 22, 13); x.fill();
      x.fillStyle = `rgba(255,255,255,${0.7 * P.traenen})`; x.fillRect(cx - 6, AUGE_Y + 34, 5, 512 - AUGE_Y - 60);
      const tt = ((o.t || 0) * 1.4 + (s > 0 ? 0.5 : 0)) % 1;
      x.fillStyle = `rgba(150,205,255,${P.traenen})`;
      x.beginPath(); x.arc(cx + s * 22, AUGE_Y + 40 + tt * 200, 11, 0, 7); x.fill();
    }
  }
  // Mund
  const munde = [[P.mund_form, 1 - (P.mund_form_k || 0)]];
  if (P.mund_form_b) munde.push([P.mund_form_b, P.mund_form_k]);
  for (const [form, w] of munde) { if (w > 0.001) { x.globalAlpha = w; zeichneMund(x, form, P, o); } }
  x.globalAlpha = 1;
  // Schweiß
  if (P.schweiss > 0.01) {
    x.fillStyle = `rgba(140,200,255,${0.95 * P.schweiss})`; x.strokeStyle = `rgba(60,120,200,${P.schweiss})`; x.lineWidth = 4;
    x.beginPath(); x.moveTo(432, 92); x.quadraticCurveTo(462, 140, 446, 158); x.arc(432, 150, 16, 0.4, Math.PI + 0.9); x.closePath(); x.fill(); x.stroke();
  }
  for (const f of o.zusatz || []) f(x, P);
}

/** Augenbrauen-/Augenfarbe aus Haarfarbe ableiten. */
export function braueFarbe(haarfarbe) { return hellig(hex(haarfarbe || '#2b1d14'), -0.35); }
