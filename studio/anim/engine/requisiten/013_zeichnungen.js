// Zeichnungen im Buntstift-Stil für Film 013 „In dieser Stadt wird jede Zeichnung lebendig“ (auch sonst nutzbar).
// Diese Datei registriert NICHTS – sie wird von 013_skizzenbuch.js und 013_hundesachen.js importiert (und vom
// Lader harmlos mitgeladen). Beim Import kein DOM: alles läuft erst beim Zeichnen in ein Canvas.
//
//   ZEICHNUNG_NAMEN                     Namen der Bilder: leer, pizza, sportwagen, einhorn, huhn, buddy (Finns Bild) und
//                                       die Buddys des Jungen: buddy_krakelig, buddy_krakelig2, buddy_mittel, buddy_besser
//   zeichneSeite(x2d, b, h, name, p)    Papier + Bild bis Fortschritt p (0..1) in ein Canvas (b × h px, Hochformat
//                                       1000 × 1300 Entwurfseinheiten). Liefert die Stiftspitze {u, v} (0..1) oder null.
//   zeichneBuddyBild(x2d, x, y, b, h)   „Foto“ von Buddy (sauber gemalt, mit Hintergrund) – für Plakate und Fotos.
//   BUDDY_FARBEN                        Fellfarben usw. (gleich wie im Bild)
//
// Jedes Bild ist eine Liste von Strichen in Zeichen-Reihenfolge: erst die Umrisse (Grafit), dann das Ausmalen
// (Schraffur + Farbe). Der Fortschritt verteilt sich nach Strichlänge – ein Bild entsteht Strich für Strich.
// Alles ist eine reine Funktion von (Bild, Fortschritt): gleiche Werte → gleiche Pixel.

export const SEITE_B = 1000, SEITE_H = 1300;

/** So weit liegt ein umgeblättertes Blatt im Skizzenbuch links (Radiant, leicht aufgefächert über dem Deckel). */
export const BLATT_ENDE = Math.PI * 0.972;

export const BUDDY_FARBEN = {
  fell: '#c98a3a', fell_dunkel: '#a87028', ohren: '#5a3920', weiss: '#fff8ee', halsband: '#e0403a',
  marke: '#f2c230', nase: '#2a2220', zunge: '#ff8fa3', augen: '#1d1a1a',
};

const GRAFIT = '#3a3230';
const PI = Math.PI;

// ---------------------------------------------------------------- kleine Helfer
function hash(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
}
function hexRgb(f) { const n = parseInt(f.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function rgba(f, a) { const [r, g, b] = hexRgb(f); return `rgba(${r},${g},${b},${a})`; }
function dunkler(f, k) { const [r, g, b] = hexRgb(f); const m = (x) => Math.max(0, Math.min(255, Math.round(x * (1 - k)))); return `rgb(${m(r)},${m(g)},${m(b)})`; }

/** Punkte eines Kreises/einer Ellipse als flache Liste [x, y, …]. */
function kreis(cx, cy, r, n = 16, ry = r, start = -PI / 2) {
  const p = [];
  for (let i = 0; i < n; i++) { const a = start + (i / n) * 2 * PI; p.push(cx + Math.cos(a) * r, cy + Math.sin(a) * ry); }
  return p;
}
/** Rechteck mit runden Ecken als Punktliste (im Uhrzeigersinn ab links oben). */
function rundrechteck(x0, y0, x1, y1, r, n = 4) {
  const p = [];
  const ecke = (cx, cy, a0) => { for (let i = 0; i <= n; i++) { const a = a0 + (i / n) * (PI / 2); p.push(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } };
  ecke(x1 - r, y0 + r, -PI / 2); ecke(x1 - r, y1 - r, 0); ecke(x0 + r, y1 - r, PI / 2); ecke(x0 + r, y0 + r, PI);
  return p;
}
/** Vierzackiger Glitzerstern als Linienzug. */
function glitzer(cx, cy, r) {
  const p = [];
  for (let i = 0; i <= 8; i++) { const a = -PI / 2 + (i / 8) * 2 * PI; const rr = i % 2 ? r * 0.28 : r; p.push(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
  return p;
}
function herz(cx, cy, s) {
  const p = [];
  for (let i = 0; i < 24; i++) { const t = (i / 24) * 2 * PI; const x = 16 * Math.pow(Math.sin(t), 3); const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t); p.push(cx + x * s, cy - y * s); }
  return p;
}

// Strich-Arten: L = Linie (Umriss), F = Fläche (Schraffur + Farbe), P = Punkt (sofort voll gefüllt)
const L = (pts, o = {}) => ({ art: 'linie', pts, farbe: GRAFIT, breite: 10, glatt: true, zu: false, ...o });
const Z = (pts, o = {}) => L(pts, { zu: true, ...o });
const F = (farbe, pts, o = {}) => ({ art: 'flaeche', farbe, pts, glatt: true, winkel: 38, abstand: 15, ...o });
const P = (farbe, pts, o = {}) => ({ art: 'punkt', farbe, pts, glatt: true, ebene: 1, ...o });

// ---------------------------------------------------------------- die Bilder (Entwurfsraum 1000 × 1300)
const BILDER = {};

BILDER.leer = () => [];

BILDER.pizza = () => {
  const kruste = [172, 352, 166, 312, 204, 270, 300, 234, 420, 212, 500, 208, 580, 212, 700, 234, 796, 270, 834, 312, 828, 352, 792, 374, 700, 346, 600, 326, 500, 319, 400, 326, 300, 346, 208, 374];
  const kaese = [212, 372, 300, 347, 400, 327, 500, 320, 600, 327, 700, 347, 788, 372, 742, 520, 690, 650, 640, 780, 585, 930, 535, 1060, 500, 1132, 465, 1060, 415, 930, 360, 780, 310, 650, 258, 520];
  const tropfen = [476, 1108, 470, 1150, 486, 1190, 514, 1190, 530, 1150, 524, 1108];
  const salami = [[405, 470, 62], [612, 455, 58], [505, 640, 60], [425, 805, 46], [565, 840, 44], [500, 1000, 30]];
  const s = [
    Z(kruste, { breite: 12 }),
    L([212, 372, 258, 520, 310, 650, 360, 780, 415, 930, 465, 1060, 500, 1132], { breite: 11 }),
    L([788, 372, 742, 520, 690, 650, 640, 780, 585, 930, 535, 1060, 500, 1132], { breite: 11 }),
    L(tropfen, { breite: 9 }),
  ];
  salami.forEach(([x, y, r], i) => s.push(Z(kreis(x, y, r, 14, r * (0.94 + 0.04 * (i % 2))), { breite: 9 })));
  for (const [x, y, r] of [[300, 440, 15], [705, 600, 13], [430, 930, 12], [600, 735, 11], [330, 560, 9]]) s.push(Z(kreis(x, y, r, 10), { breite: 6 }));
  for (const [a, b, c, d] of [[300, 282, 336, 292], [468, 246, 500, 250], [630, 256, 664, 266], [740, 300, 760, 318]]) s.push(L([a, b, c, d], { breite: 7, glatt: false }));
  for (const [x, y, r] of [[118, 210, 34], [890, 196, 28], [880, 560, 20], [130, 640, 18]]) s.push(L(glitzer(x, y, r), { farbe: '#e0a800', breite: 7, glatt: false }));
  // Ausmalen
  s.push(F('#e9a44c', kruste, { winkel: -20, abstand: 16 }));
  s.push(F('#ffd23f', kaese, { winkel: 52 }));
  s.push(F('#ffd23f', tropfen, { winkel: 52 }));
  salami.forEach(([x, y, r]) => s.push(F('#e2412f', kreis(x, y, r, 14), { winkel: -35, abstand: 13 })));
  salami.forEach(([x, y, r], i) => { for (let k = 0; k < 3; k++) { const a = i * 1.7 + k * 2.1; s.push(P('#9e2a2b', kreis(x + Math.cos(a) * r * 0.48, y + Math.sin(a) * r * 0.48, r * 0.13, 8), { ebene: 2 })); } });
  return s;
};

BILDER.sportwagen = () => {
  const koerper = [118, 792, 104, 716, 126, 666, 300, 650, 392, 600, 560, 584, 668, 642, 862, 676, 914, 712, 910, 772, 842, 794, 828, 730, 750, 700, 672, 730, 658, 794, 374, 794, 360, 730, 282, 700, 204, 730, 190, 794];
  const fenster = [410, 642, 428, 606, 552, 596, 642, 642];
  const spoiler = [74, 598, 240, 598, 240, 624, 74, 626];
  const licht = [872, 684, 912, 700, 898, 722, 866, 708];
  const streifen = [134, 712, 884, 730, 888, 752, 132, 736];
  const s = [
    Z(koerper, { breite: 12, glatt: false }),
    Z(fenster, { breite: 9, glatt: false }),
    L([520, 646, 518, 772], { breite: 8, glatt: false }),
    L([560, 676, 594, 676], { breite: 8, glatt: false }),
    Z(spoiler, { breite: 10, glatt: false }),
    L([128, 626, 132, 658], { breite: 9, glatt: false }), L([196, 626, 200, 654], { breite: 9, glatt: false }),
    Z(licht, { breite: 7, glatt: false }),
    Z(kreis(282, 794, 76, 18), { breite: 12 }),
    Z(kreis(750, 794, 76, 18), { breite: 12 }),
    Z(kreis(282, 794, 32, 12), { breite: 8 }),
    Z(kreis(750, 794, 32, 12), { breite: 8 }),
  ];
  for (const [a, b, c] of [[22, 650, 70], [8, 712, 64], [26, 774, 74]]) s.push(L([a, b, c, b], { breite: 8, glatt: false }));
  for (const [x, y, r] of [[560, 486, 30], [840, 574, 20], [240, 540, 18], [890, 900, 22], [110, 930, 16]]) s.push(L(glitzer(x, y, r), { farbe: '#e0a800', breite: 7, glatt: false }));
  s.push(F('#f5c330', koerper, { glatt: false, winkel: 25 }));
  s.push(F('#e2412f', streifen, { glatt: false, winkel: -30, abstand: 11 }));
  s.push(F('#f5c330', spoiler, { glatt: false, winkel: 25 }));
  s.push(F('#a6dcf7', fenster, { glatt: false, winkel: -40 }));
  s.push(F('#44403e', kreis(282, 794, 76, 18), { winkel: 60, abstand: 12 }));
  s.push(F('#44403e', kreis(750, 794, 76, 18), { winkel: 60, abstand: 12 }));
  s.push(F('#ffe07a', kreis(282, 794, 32, 12), { winkel: -30, abstand: 10 }));
  s.push(F('#ffe07a', kreis(750, 794, 32, 12), { winkel: -30, abstand: 10 }));
  s.push(F('#fff4b0', licht, { glatt: false, abstand: 10 }));
  return s;
};

BILDER.einhorn = () => {
  const koerper = [268, 700, 298, 622, 420, 588, 560, 594, 650, 632, 690, 704, 660, 792, 560, 832, 400, 832, 300, 800];
  const kopf = [598, 650, 612, 540, 640, 452, 694, 404, 772, 400, 850, 438, 884, 490, 866, 534, 806, 534, 752, 520, 722, 572, 690, 650];
  const horn = [736, 404, 792, 236, 784, 406];
  const ohr = [688, 410, 702, 334, 734, 396];
  const maehne = [694, 384, 640, 396, 598, 446, 584, 520, 556, 590, 600, 606, 618, 540, 646, 470, 694, 424];
  const schweif = [276, 652, 202, 640, 150, 692, 140, 772, 170, 852, 214, 884, 204, 822, 224, 762, 262, 732, 286, 700];
  const beine = [[330, 800, 376, 1002], [410, 818, 456, 1008], [560, 818, 606, 1008], [630, 790, 676, 998]];
  const kopfLinie = [602, 626, 612, 540, 640, 452, 694, 404, 772, 400, 850, 438, 884, 490, 866, 534, 806, 534, 752, 520, 722, 572, 694, 668];
  const s = [Z(koerper, { breite: 12 }), L(kopfLinie, { breite: 12 }), Z(horn, { breite: 10, glatt: false }), Z(ohr, { breite: 9, glatt: false }), Z(maehne, { breite: 10 })];
  for (const [y0, y1] of [[350, 372], [310, 336], [272, 298]]) s.push(L([748, y0 + 20, 786, y1 + 8], { breite: 6, glatt: false }));
  for (const [x0, y0, x1, y1] of beine) s.push(Z([x0, y0, x1, y0, x1 - 2, y1, x0 + 2, y1], { breite: 11, glatt: false }));
  for (const [x0, , x1, y1] of beine) s.push(L([x0 + 2, y1 - 40, x1 - 2, y1 - 40], { breite: 8, glatt: false }));
  s.push(Z(schweif, { breite: 11 }));
  s.push(P(GRAFIT, kreis(770, 462, 15, 12)));
  s.push(L([752, 446, 744, 432], { breite: 6, glatt: false }), L([766, 442, 764, 427], { breite: 6, glatt: false }));
  s.push(P(GRAFIT, kreis(852, 484, 6, 8)));
  s.push(L([812, 506, 836, 514, 852, 506], { breite: 7 }));
  s.push(L(herz(890, 300, 3.2), { farbe: '#e9489e', breite: 7 }));
  for (const [x, y, r] of [[160, 520, 28], [880, 720, 22], [520, 470, 18]]) s.push(L(glitzer(x, y, r), { farbe: '#c77dff', breite: 7, glatt: false }));
  s.push(F('#ffa6d5', koerper, { winkel: 30 }));
  s.push(F('#ffa6d5', kopf, { winkel: 30 }));
  for (const [x0, y0, x1, y1] of beine) s.push(F('#ffa6d5', [x0, y0, x1, y0, x1 - 2, y1 - 40, x0 + 2, y1 - 40], { glatt: false, abstand: 13 }));
  for (const [x0, , x1, y1] of beine) s.push(F('#b07bff', [x0 + 2, y1 - 40, x1 - 2, y1 - 40, x1 - 2, y1, x0 + 2, y1], { glatt: false, abstand: 11 }));
  s.push(F('#a66cff', maehne, { winkel: -50 }));
  s.push(F('#f5c330', horn, { glatt: false, abstand: 11 }));
  s.push(F('#7fd0ff', schweif, { winkel: -60 }));
  s.push(F('#ffd23f', [214, 884, 204, 822, 224, 762, 262, 732, 286, 700, 240, 700, 196, 760, 186, 830], { winkel: 20, abstand: 13 }));
  s.push(F('#ff8fc8', herz(890, 300, 3.2), { abstand: 11 }));
  return s;
};

BILDER.huhn = () => {
  const W = { wackel: 9, breite: 12 };
  const koerper = [296, 724, 330, 604, 418, 548, 520, 566, 604, 524, 664, 566, 694, 652, 680, 766, 598, 852, 470, 872, 356, 830];
  const kopf = kreis(642, 462, 88, 12, 80);
  const kamm = [588, 396, 604, 344, 626, 392, 646, 334, 662, 388, 684, 352, 694, 402];
  const schnabel = [722, 476, 806, 500, 716, 520];
  const s = [
    Z(koerper, W), Z(kopf, W), Z(kamm, { ...W, glatt: false }), Z(schnabel, { ...W, glatt: false }),
    Z(kreis(614, 452, 36, 12), { wackel: 5, breite: 9 }), Z(kreis(684, 440, 22, 10), { wackel: 4, breite: 8 }),
    L([414, 706, 468, 660, 432, 744, 502, 690, 462, 772, 534, 722], { wackel: 6, breite: 9, glatt: false }),
    L([302, 694, 222, 616, 270, 700], { wackel: 7, breite: 10 }), L([300, 724, 206, 700, 292, 748], { wackel: 7, breite: 10 }), L([312, 762, 230, 790, 318, 786], { wackel: 7, breite: 10 }),
    L([452, 868, 442, 1002], { farbe: '#e8781a', breite: 11, wackel: 5, glatt: false }), L([562, 860, 578, 1002], { farbe: '#e8781a', breite: 11, wackel: 5, glatt: false }),
    L([396, 1032, 442, 1002, 446, 1046], { farbe: '#e8781a', breite: 9, glatt: false }), L([442, 1002, 486, 1030], { farbe: '#e8781a', breite: 9, glatt: false }),
    L([534, 1030, 578, 1002, 582, 1048], { farbe: '#e8781a', breite: 9, glatt: false }), L([578, 1002, 624, 1028], { farbe: '#e8781a', breite: 9, glatt: false }),
    L([700, 520, 712, 562, 690, 566], { wackel: 4, breite: 8 }),
    L([588, 400, 646, 414], { wackel: 4, breite: 7, glatt: false }), L([668, 404, 706, 398], { wackel: 4, breite: 7, glatt: false }),
  ];
  s.push(P(GRAFIT, kreis(624, 462, 13, 10)), P(GRAFIT, kreis(678, 434, 8, 8)));
  for (const [x, y] of [[810, 390], [840, 430]]) s.push(L([x, y, x + 6, y + 50], { breite: 9, glatt: false }), P(GRAFIT, kreis(x + 9, y + 74, 7, 8)));
  // Ausmalen – absichtlich über den Rand
  const v = (pts, dx, dy, k = 1.06) => { let cx = 0, cy = 0; for (let i = 0; i < pts.length; i += 2) { cx += pts[i]; cy += pts[i + 1]; } cx /= pts.length / 2; cy /= pts.length / 2; return pts.map((w, i) => (i % 2 ? cy + (w - cy) * k + dy : cx + (w - cx) * k + dx)); };
  s.push(F('#fff09a', v(koerper, 22, -12), { winkel: 70, abstand: 22, wackel: 6 }));
  s.push(F('#fff09a', v(kopf, 16, 10, 1.05), { winkel: 70, abstand: 22, wackel: 6 }));
  s.push(F('#ff3b30', v(kamm, 10, 8, 1.15), { winkel: -10, abstand: 16, wackel: 5, glatt: false }));
  s.push(F('#ff9a1f', v(schnabel, 12, -6, 1.2), { winkel: 80, abstand: 14, wackel: 5, glatt: false }));
  return s;
};

BILDER.buddy = () => {
  const C = BUDDY_FARBEN;
  const kopf = rundrechteck(268, 330, 732, 800, 84, 4);
  const ohrL = [292, 350, 204, 370, 142, 452, 130, 600, 158, 720, 218, 764, 274, 704, 292, 560];
  const ohrR = ohrL.map((w, i) => (i % 2 ? w : 1000 - w));
  const schnauze = [395, 612, 440, 586, 500, 580, 560, 586, 605, 612, 626, 682, 600, 750, 500, 776, 400, 750, 374, 682];
  const nase = [452, 620, 548, 620, 538, 656, 500, 674, 462, 656];
  const zunge = [476, 722, 478, 762, 500, 780, 522, 762, 524, 722];
  const brust = [330, 800, 298, 880, 288, 1000, 296, 1124, 704, 1124, 712, 1000, 702, 880, 670, 800];
  const fleck = [430, 932, 500, 906, 570, 932, 592, 1040, 500, 1102, 408, 1040];
  const band = [296, 806, 704, 806, 708, 864, 292, 864];
  const marke = kreis(500, 928, 42, 16);
  const s = [
    Z(kopf, { breite: 12, glatt: false }),
    Z(ohrL, { breite: 12 }),
    Z(ohrR, { breite: 12 }),
    P(C.augen, kreis(396, 522, 44, 16)), P(C.augen, kreis(604, 522, 44, 16)),
    P('#ffffff', kreis(412, 502, 15, 10), { ebene: 2 }), P('#ffffff', kreis(620, 502, 15, 10), { ebene: 2 }),
    P('#ffffff', kreis(382, 544, 7, 8), { ebene: 2 }), P('#ffffff', kreis(590, 544, 7, 8), { ebene: 2 }),
    Z(schnauze, { breite: 9 }),
    P(C.nase, nase),
    P('#ffffff', kreis(482, 632, 9, 8), { ebene: 2 }),
    L([500, 674, 500, 702], { breite: 9, glatt: false }),
    L([438, 700, 468, 726, 500, 704, 532, 726, 562, 700], { breite: 9 }),
    Z(zunge, { breite: 8 }),
    L([350, 444, 396, 428, 442, 444], { breite: 8 }), L([558, 444, 604, 428, 650, 444], { breite: 8 }),
    L([330, 800, 298, 880, 288, 1000, 296, 1124], { breite: 11 }), L([670, 800, 702, 880, 712, 1000, 704, 1124], { breite: 11 }),
    Z(fleck, { breite: 8 }),
    Z(band, { breite: 10, glatt: false }),
    Z(kreis(500, 876, 13, 10), { breite: 6 }),
    Z(marke, { breite: 9 }),
    // Ausmalen: Kopf (Schnauze bleibt weiß), Brust, linkes Ohr, Halsband, Zunge, Wangen, Marke, rechtes Ohr (zuletzt)
    F(C.fell, kopf, { loecher: [schnauze], glatt: false, winkel: 35 }),
    F(C.fell, brust, { loecher: [fleck], winkel: 35 }),
    F(C.ohren, ohrL, { winkel: -55, abstand: 14 }),
    F(C.halsband, band, { glatt: false, winkel: 10, abstand: 12 }),
    F(C.zunge, zunge, { abstand: 10 }),
    F('#ff9fb2', kreis(318, 650, 30, 12, 20), { abstand: 9 }), F('#ff9fb2', kreis(682, 650, 30, 12, 20), { abstand: 9 }),
    F(C.marke, marke, { winkel: -30, abstand: 10 }),
    F(C.ohren, ohrR, { winkel: -55, abstand: 14 }),
  ];
  return s;
};

// ---------------------------------------------------------------- Buddy, vom Jungen „ohne Talent“ gezeichnet (Teile 2 + 3)
// Ganzer Hund von der Seite, wie Kinder Hunde malen: Kartoffel-Körper, runder Kopf, Strichbeine, Schwanz – und IMMER
// rotes Halsband mit großer runder Goldmarke (der Hinweis für die Wendung). q = Qualität 0 (schrecklich: krumm, ein
// Riesenohr, ungleiche Glubschaugen, über den Rand gemalt) … 1 (fast perfekt: wie Buddy, sauber ausgemalt).
// Wie beim Huhn des Jungen (BILDER.huhn): wackelige Linien, Farbe absichtlich über den Rand.

/** Verbeulte Ellipse (geschlossene Punktliste) – rau = Beulen (Anteil des Radius), key = fester Zufall. */
function beule(cx, cy, rx, ry, n, rau, key, dreh = 0) {
  const p = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 2 * PI;
    const k = 1 + rau * (0.6 * Math.sin(a * 2 + hash(`${key}a`) * 6.28) + 0.4 * Math.sin(a * 3 + hash(`${key}b`) * 6.28) + 0.3 * (hash(`${key}|${i}`) - 0.5));
    const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
    p.push(cx + x * Math.cos(dreh) - y * Math.sin(dreh), cy + x * Math.sin(dreh) + y * Math.cos(dreh));
  }
  return p;
}
const mix = (a, b, u) => a + (b - a) * u;

function buddyKind(q, key) {
  const C = BUDDY_FARBEN;
  const s = 1 - q;                                  // wie schlecht
  const R = (k) => hash(`${key}|${k}`) - 0.5;        // feste Zufallszahl −0.5 … 0.5
  const wack = mix(9, 2.5, q);                      // Zittern der Linien
  const W = { wackel: wack, breite: mix(12, 10, q) };
  const raus = (pts, dx, dy, k = 1) => {            // Farbe über den Rand (verschoben, etwas größer)
    let cx = 0, cy = 0; for (let i = 0; i < pts.length; i += 2) { cx += pts[i]; cy += pts[i + 1]; }
    cx /= pts.length / 2; cy /= pts.length / 2;
    return pts.map((w, i) => (i % 2 ? cy + (w - cy) * k + dy : cx + (w - cx) * k + dx));
  };
  const fx = (k) => 26 * s * R(k), fk = 1 + 0.07 * s;
  // Körper (Kartoffel), Kopf, Schnauze
  const koerper = beule(575 + 25 * s, 780, mix(250, 215, q), mix(165, 135, q), 18, mix(0.12, 0.025, q), `${key}k`, 0.12 * s * Math.sign(R(1) + 0.01));
  const kopfR = mix(150, 158, q);
  const kopf = beule(335, 545 - 12 * s, kopfR * (1 + 0.12 * s), kopfR * (1 - 0.06 * s), 16, mix(0.09, 0.02, q), `${key}h`, 0.15 * s);
  const schnauze = beule(318 - 14 * s, 628, mix(58, 78, q), mix(40, 54, q), 12, 0.05 * s, `${key}s`);
  const nase = beule(312 - 14 * s, 594, mix(22, 30, q), mix(16, 20, q), 10, 0.1 * s, `${key}n`);
  const zunge = [304, 664, 300, 700, 318, 722, 338, 702, 336, 664];
  // Ohren: bei schlechten Bildern eins riesig, eins winzig
  const ohrA = mix(1.85, 1.05, q), ohrB = mix(0.55, 1.0, q);
  const ohr = (x0, y0, k, sx) => [x0, y0, x0 - 60 * k * sx, y0 + 30 * k, x0 - 92 * k * sx, y0 + 120 * k, x0 - 70 * k * sx, y0 + 190 * k, x0 - 18 * k * sx, y0 + 168 * k, x0 + 8 * k * sx, y0 + 70 * k];
  const ohrL = ohr(222, 430, ohrA, 1), ohrR = ohr(448, 425, ohrB, -1);
  // Halsband (rot) + Marke (gold) – immer da
  const bandY = 692 - 6 * s;
  const band = [262, bandY + 10 * s * R(3), 470, bandY - 22 - 14 * s * R(4), 478, bandY + 26 - 14 * s * R(4), 270, bandY + 50 + 10 * s * R(3)];
  const marke = beule(378, bandY + 78, mix(52, 40, q), mix(50, 40, q), 14, 0.06 * s, `${key}m`);
  // Beine: schlecht = Striche (krumm, ungleich), gut = dicke Beine mit weißen Pfoten
  const beinX = [420, 495, 655, 730];
  const beine = beinX.map((x, i) => {
    const lang = mix(170 + 60 * R(10 + i), 170, q), schief = 60 * s * R(20 + i);
    return [x + 6 * s * R(30 + i), 880 + 14 * s * R(40 + i), x + schief, 880 + lang];
  });
  // Schwanz: Zickzack (schlecht) bis Bogen (gut)
  const schwanz = q < 0.5 ? [800, 730, 860, 690, 830, 650, 900, 600, 870, 560] : [805, 735, 860, 700, 900, 640, 905, 585];
  const st = [];
  st.push(Z(koerper, W), Z(kopf, W), Z(schnauze, { ...W, breite: 9 }));
  st.push(Z(ohrL, W), Z(ohrR, W));
  if (q < 0.5) beine.forEach(([x0, y0, x1, y1]) => st.push(L([x0, y0, (x0 + x1) / 2 + 10 * s, (y0 + y1) / 2, x1, y1], { ...W, glatt: true })));
  else beine.forEach(([x0, y0, x1, y1]) => st.push(Z([x0 - 26, y0, x0 + 26, y0, x1 + 24, y1 - 30, x1 + 26, y1, x1 - 26, y1, x1 - 24, y1 - 30], { ...W, glatt: false })));
  st.push(L(schwanz, { ...W, glatt: q >= 0.5 }));
  st.push(Z(band, { ...W, glatt: false }), Z(kreis(378, bandY + 26, 12, 8), { breite: 6, wackel: wack * 0.5 }), Z(marke, { ...W, breite: 9 }));
  // Augen: ungleich (groß/klein, schielend) oder dunkle Kulleraugen mit Glanz
  const augen = [[262, 508 - 18 * s, mix(46, 32, q)], [392, 500 + 14 * s, mix(22, 32, q)]];
  if (q < 0.7) {
    augen.forEach(([x, y, r], i) => {
      st.push(Z(kreis(x, y, r, 14), { breite: 8, wackel: wack * 0.6 }));
      st.push(P(C.augen, kreis(x + (i ? -1 : 1) * r * 0.35 * s + 4, y + (i ? 8 : -6) * s, r * mix(0.42, 0.55, q), 10)));
      st.push(P('#ffffff', kreis(x + r * 0.2, y - r * 0.25, r * 0.16, 8), { ebene: 2 }));
    });
  } else {
    augen.forEach(([x, y, r]) => {
      st.push(P(C.augen, kreis(x, y, r, 16)));
      st.push(P('#ffffff', kreis(x + r * 0.35, y - r * 0.38, r * 0.33, 10), { ebene: 2 }), P('#ffffff', kreis(x - r * 0.3, y + r * 0.35, r * 0.15, 8), { ebene: 2 }));
    });
  }
  st.push(P(C.nase, nase));
  st.push(L([318 - 14 * s, 610, 316 - 14 * s, 640], { breite: 8, wackel: wack * 0.5, glatt: false }));
  st.push(L([262 + 10 * s, 640 - 10 * s, 290, 662, 318, 646, 346, 664, 376, 640 + 12 * s], { breite: 8, wackel: wack * 0.6 }));
  st.push(Z(zunge, { breite: 7, wackel: wack * 0.5 }));
  st.push(L([224, 446 - 14 * s, 262, 430 - 10 * s, 300, 446], { breite: 8, wackel: wack * 0.6 }), L([360, 440 + 8 * s, 396, 426, 432, 442 + 10 * s], { breite: 8, wackel: wack * 0.6 }));
  // weißer Brustfleck und weiße Pfoten erst bei besseren Bildern
  const fleck = beule(470, 820, 70, 62, 10, 0.06 * s, `${key}f`);
  if (q >= 0.5) st.push(Z(fleck, { breite: 7, wackel: wack * 0.6 }));
  // Ausmalen – je schlechter, desto weiter über den Rand und grober schraffiert
  const ab = mix(22, 13, q);
  st.push(F('#d0903e', raus(koerper, fx(50), fx(51), fk), { winkel: 62, abstand: ab, wackel: 6 * s, loecher: q >= 0.5 ? [fleck] : [] }));
  st.push(F('#d0903e', raus(kopf, fx(52), fx(53), fk), { winkel: 62, abstand: ab, wackel: 6 * s, loecher: [schnauze] }));
  st.push(F(C.ohren, raus(ohrL, fx(54), fx(55), fk), { winkel: -50, abstand: ab * 0.8, wackel: 5 * s }));
  st.push(F(C.ohren, raus(ohrR, fx(56), fx(57), fk), { winkel: -50, abstand: ab * 0.8, wackel: 5 * s }));
  st.push(F(C.halsband, raus(band, fx(58) * 0.6, fx(59) * 0.6, 1 + 0.12 * s), { winkel: 8, abstand: 12, glatt: false }));
  st.push(F(C.marke, raus(marke, fx(60) * 0.5, fx(61) * 0.5, 1 + 0.1 * s), { winkel: -30, abstand: 10 }));
  st.push(F(C.zunge, zunge, { abstand: 10 }));
  if (q >= 0.5) beine.forEach(([x0, y0, x1, y1]) => st.push(F('#d0903e', [x0 - 26, y0, x0 + 26, y0, x1 + 24, y1 - 30, x1 - 24, y1 - 30], { glatt: false, winkel: 60, abstand: ab }), F('#fff8ee', [x1 - 24, y1 - 30, x1 + 24, y1 - 30, x1 + 26, y1, x1 - 26, y1], { glatt: false, abstand: 10 })));
  if (q >= 0.5) st.push(F('#fff8ee', fleck, { abstand: 11 }));
  return st;
}

BILDER.buddy_krakelig = () => buddyKind(0.04, 'k1');   // die allererste: schrecklich
BILDER.buddy_krakelig2 = () => buddyKind(0.3, 'k2');   // schon ein bisschen besser
BILDER.buddy_mittel = () => buddyKind(0.6, 'k3');      // geht so
BILDER.buddy_besser = () => buddyKind(0.92, 'k4');     // fast perfekt – die letzte Seite

export const ZEICHNUNG_NAMEN = Object.keys(BILDER);

// ---------------------------------------------------------------- Vorbereitung (einmal pro Bild, gecacht)
function glaetten(P, zu, schritte = 7) {
  const n = P.length;
  if (n < 3) return P.map((q) => q.slice());
  const out = [];
  const get = (i) => (zu ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]);
  const segs = zu ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    for (let s = 0; s < schritte; s++) {
      const t = s / schritte, t2 = t * t, t3 = t2 * t;
      out.push([
        0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      ]);
    }
  }
  out.push(zu ? P[0].slice() : P[n - 1].slice());
  return out;
}
function verdichten(P, zu, maxL = 10) {
  const out = [];
  const n = P.length, segs = zu ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const a = P[i], b = P[(i + 1) % n];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const k = Math.max(1, Math.ceil(l / maxL));
    for (let j = 0; j < k; j++) out.push([a[0] + ((b[0] - a[0]) * j) / k, a[1] + ((b[1] - a[1]) * j) / k]);
  }
  out.push(zu ? P[0].slice() : P[n - 1].slice());
  return out;
}
function wackeln(P, amp, seed) {
  if (!amp) return P;
  const ph1 = seed * 6.283, ph2 = hash(`w${seed}`) * 6.283;
  let s = 0;
  return P.map((q, i) => {
    if (i) s += Math.hypot(q[0] - P[i - 1][0], q[1] - P[i - 1][1]);
    const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)];
    let nx = -(b[1] - a[1]), ny = b[0] - a[0];
    const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
    const w = amp * (0.62 * Math.sin(s * 0.034 + ph1) + 0.38 * Math.sin(s * 0.11 + ph2));
    return [q[0] + nx * w, q[1] + ny * w];
  });
}
function laengen(P) { const c = [0]; for (let i = 1; i < P.length; i++) c.push(c[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return c; }
function paare(flach) { const P = []; for (let i = 0; i < flach.length; i += 2) P.push([flach[i], flach[i + 1]]); return P; }

/** Schraffur-Linien eines Polygons (mit Löchern, gerade-ungerade) im Winkel w und Abstand a. */
function schraffur(ringe, winkelGrad, abstand) {
  const w = (winkelGrad * PI) / 180;
  const d = [Math.cos(w), Math.sin(w)], n = [-Math.sin(w), Math.cos(w)];
  let lo = Infinity, hi = -Infinity;
  for (const r of ringe) for (const q of r) { const o = q[0] * n[0] + q[1] * n[1]; lo = Math.min(lo, o); hi = Math.max(hi, o); }
  const linien = [];
  let k = 0;
  for (let o = lo + abstand * 0.5; o < hi; o += abstand, k++) {
    const ts = [];
    for (const r of ringe) {
      for (let i = 0; i < r.length; i++) {
        const a = r[i], b = r[(i + 1) % r.length];
        const oa = a[0] * n[0] + a[1] * n[1], ob = b[0] * n[0] + b[1] * n[1];
        if ((oa < o) === (ob < o)) continue;
        const t = (o - oa) / (ob - oa);
        const px = a[0] + (b[0] - a[0]) * t, py = a[1] + (b[1] - a[1]) * t;
        ts.push(px * d[0] + py * d[1]);
      }
    }
    ts.sort((x, y) => x - y);
    const segs = [];
    for (let i = 0; i + 1 < ts.length; i += 2) if (ts[i + 1] - ts[i] > 2) segs.push([ts[i], ts[i + 1]]);
    if (k % 2) segs.reverse();
    for (const [t0, t1] of segs) {
      const A = [n[0] * o + d[0] * (k % 2 ? t1 : t0), n[1] * o + d[1] * (k % 2 ? t1 : t0)];
      const B = [n[0] * o + d[0] * (k % 2 ? t0 : t1), n[1] * o + d[1] * (k % 2 ? t0 : t1)];
      linien.push({ A, B, o, l: Math.abs(t1 - t0) });
    }
  }
  return { linien, n, d, lo, hi };
}

const CACHE = new Map();
function vorbereiten(name) {
  if (CACHE.has(name)) return CACHE.get(name);
  const roh = (BILDER[name] || BILDER.leer)();
  const striche = roh.map((s, i) => {
    const seed = hash(`${name}|${i}`);
    let P = paare(s.pts);
    if (s.glatt && P.length >= 3) P = glaetten(P, s.zu || s.art !== 'linie');
    P = verdichten(P, s.zu || s.art !== 'linie', 9);
    const amp = s.wackel ?? (s.art === 'linie' ? 2.2 : 0);
    if (s.art === 'linie') {
      P = wackeln(P, amp, seed);
      const c = laengen(P);
      return { ...s, P, c, kosten: c[c.length - 1], seed };
    }
    if (amp) P = wackeln(P, amp, seed);
    const loecher = (s.loecher || []).map((l) => verdichten(glaetten(paare(l), true), true, 9));
    if (s.art === 'punkt') {
      let u = 0; for (let k = 1; k < P.length; k++) u += Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]);
      return { ...s, P, loecher, kosten: Math.max(30, u * 0.5), seed };
    }
    const sch = schraffur([P, ...loecher], s.winkel, s.abstand);
    let summe = 0;
    const kum = sch.linien.map((l) => (summe += l.l));
    return { ...s, P, loecher, sch, kum, kosten: summe * 0.2 + 20, seed };
  });
  const gesamt = striche.reduce((a, s) => a + s.kosten, 0) || 1;
  const v = { striche, gesamt };
  CACHE.set(name, v);
  return v;
}

// ---------------------------------------------------------------- Zeichnen
const PAPIER = new Map();
function papier(b, h) {
  const key = `${b}x${h}`;
  if (PAPIER.has(key)) return PAPIER.get(key);
  const c = document.createElement('canvas'); c.width = b; c.height = h;
  const x = c.getContext('2d');
  x.fillStyle = '#fffaf0'; x.fillRect(0, 0, b, h);
  // feine Papierstruktur (deterministisch)
  let a = 12345;
  const r = () => { a = (Math.imul(a ^ (a >>> 15), 2246822519) + 0x9e3779b9) >>> 0; return a / 4294967296; };
  for (let i = 0; i < (b * h) / 90; i++) { x.fillStyle = r() < 0.5 ? 'rgba(160,140,110,0.045)' : 'rgba(255,255,255,0.5)'; x.fillRect(r() * b, r() * h, 1 + r() * 2, 1 + r() * 2); }
  const g = x.createRadialGradient(b / 2, h / 2, Math.min(b, h) * 0.35, b / 2, h / 2, Math.max(b, h) * 0.75);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(120,90,40,0.10)');
  x.fillStyle = g; x.fillRect(0, 0, b, h);
  PAPIER.set(key, c);
  return c;
}

function pfad(x, P, k, bis = P.length) {
  x.beginPath();
  x.moveTo(P[0][0] * k.x, P[0][1] * k.y);
  for (let i = 1; i < bis; i++) x.lineTo(P[i][0] * k.x, P[i][1] * k.y);
}
function ringPfad(x, ringe, k) {
  x.beginPath();
  for (const R of ringe) { x.moveTo(R[0][0] * k.x, R[0][1] * k.y); for (let i = 1; i < R.length; i++) x.lineTo(R[i][0] * k.x, R[i][1] * k.y); x.closePath(); }
}

/** Teil eines Linienzugs bis Länge len zeichnen; liefert den Endpunkt. */
function linieBis(x, s, len, k) {
  const { P, c } = s;
  let i = 1;
  while (i < P.length && c[i] <= len) i++;
  const pts = P.slice(0, i);
  let ende = P[i - 1];
  if (i < P.length && len > c[i - 1]) {
    const f = (len - c[i - 1]) / (c[i] - c[i - 1]);
    ende = [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f];
    pts.push(ende);
  }
  if (pts.length < 2) return ende;
  const sk = (k.x + k.y) / 2;
  x.lineCap = 'round'; x.lineJoin = 'round';
  x.strokeStyle = s.farbe; x.lineWidth = s.breite * sk;
  pfad(x, pts, k); x.stroke();
  // zweiter, feiner Strich: Bleistift-Körnung
  x.save(); x.globalAlpha = 0.28; x.lineWidth = s.breite * 0.45 * sk; x.translate(1.6 * sk, 1.2 * sk);
  x.strokeStyle = '#ffffff'; pfad(x, pts, k); x.stroke(); x.restore();
  return ende;
}

/** Fläche bis Anteil f (0..1) ausmalen; liefert die Stiftspitze. */
function flaecheBis(x, s, f, k) {
  const sk = (k.x + k.y) / 2;
  const { sch, kum } = s;
  const ziel = f * (kum.length ? kum[kum.length - 1] : 0);
  let ende = null, oJetzt = sch.lo;
  x.save();
  ringPfad(x, [s.P, ...s.loecher], k);
  x.clip('evenodd');
  // Farbschicht nur im schon überstrichenen Teil (Streifen bis zur aktuellen Schraffur-Linie)
  let n = 0;
  while (n < kum.length && kum[n] <= ziel) n++;
  const teil = n < kum.length ? (ziel - (n ? kum[n - 1] : 0)) / sch.linien[n].l : 0;
  oJetzt = n < kum.length ? sch.linien[n].o + (teil > 0 ? 0 : -1) : sch.hi + 20;
  if (f >= 0.999) oJetzt = sch.hi + 20;
  const { d: D, n: N } = sch;
  const ecke = (o, t) => [(N[0] * o + D[0] * t) * k.x, (N[1] * o + D[1] * t) * k.y];
  x.beginPath();
  const e1 = ecke(sch.lo - 40, -4000), e2 = ecke(sch.lo - 40, 4000), e3 = ecke(oJetzt, 4000), e4 = ecke(oJetzt, -4000);
  x.moveTo(...e1); x.lineTo(...e2); x.lineTo(...e3); x.lineTo(...e4); x.closePath();
  x.clip();
  x.fillStyle = rgba(s.farbe, 0.78); x.fillRect(0, 0, 4000, 4000);
  x.restore();
  // Schraffur obenauf (etwas dunkler, Buntstift-Struktur)
  x.save();
  ringPfad(x, [s.P, ...s.loecher], k); x.clip('evenodd');
  x.strokeStyle = dunkler(s.farbe, 0.16); x.globalAlpha = 0.5; x.lineWidth = s.abstand * 0.55 * sk; x.lineCap = 'round';
  x.beginPath();
  for (let i = 0; i < Math.min(n + 1, sch.linien.length); i++) {
    const l = sch.linien[i];
    let B = l.B;
    if (i === n) { if (teil <= 0) break; B = [l.A[0] + (l.B[0] - l.A[0]) * teil, l.A[1] + (l.B[1] - l.A[1]) * teil]; }
    x.moveTo(l.A[0] * k.x, l.A[1] * k.y); x.lineTo(B[0] * k.x, B[1] * k.y);
    ende = B;
  }
  x.stroke();
  x.restore();
  return f >= 0.999 ? null : ende;
}

function punktZeichnen(x, s, f, k) {
  x.save();
  ringPfad(x, [s.P, ...s.loecher], k);
  x.globalAlpha = Math.min(1, f * 1.6);
  x.fillStyle = s.farbe; x.fill('evenodd');
  x.restore();
  let cx = 0, cy = 0; for (const q of s.P) { cx += q[0]; cy += q[1]; }
  return [cx / s.P.length, cy / s.P.length];
}

/** Welche Striche bis Fortschritt p (0..1) wie weit gezeichnet sind: [[strich, anteil], …]. */
function planBei(name, p) {
  const v = vorbereiten(name);
  let rest = Math.max(0, Math.min(1, p)) * v.gesamt;
  const plan = [];
  for (const s of v.striche) {
    if (rest <= 0) break;
    plan.push([s, Math.min(1, rest / s.kosten)]);
    rest -= s.kosten;
  }
  return plan;
}

/** Punkt (Entwurfseinheiten), an dem Strich s beim Anteil f gerade gezeichnet wird. */
function spitzeVon(s, f) {
  if (s.art === 'linie') {
    const len = f * s.kosten, { P, c } = s;
    let i = 1;
    while (i < P.length && c[i] <= len) i++;
    if (i >= P.length) return P[P.length - 1];
    const t = (len - c[i - 1]) / Math.max(1e-6, c[i] - c[i - 1]);
    return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t];
  }
  if (s.art === 'flaeche') {
    const { sch, kum } = s;
    if (!kum.length) return s.P[0];
    const ziel = f * kum[kum.length - 1];
    let n = 0;
    while (n < kum.length - 1 && kum[n] <= ziel) n++;
    const l = sch.linien[n];
    const t = Math.max(0, Math.min(1, (ziel - (n ? kum[n - 1] : 0)) / l.l));
    return [l.A[0] + (l.B[0] - l.A[0]) * t, l.A[1] + (l.B[1] - l.A[1]) * t];
  }
  let cx = 0, cy = 0; for (const q of s.P) { cx += q[0]; cy += q[1]; }
  return [cx / s.P.length, cy / s.P.length];
}

/** Stiftspitze bei Fortschritt p: {u, v} (0..1 auf der Seite, v nach unten) oder null (fertig bzw. leer). */
export function spitzeBei(name, p) {
  if (!(p > 0) || p >= 0.999) return null;
  const plan = planBei(name, p);
  if (!plan.length) return null;
  const [s, f] = plan[plan.length - 1];
  const q = spitzeVon(s, Math.min(f, 0.9999));
  return { u: q[0] / SEITE_B, v: q[1] / SEITE_H };
}

/**
 * Seite zeichnen: Papier und Bild „name“ bis Fortschritt p (0..1). Liefert die Stiftspitze wie spitzeBei.
 */
export function zeichneSeite(x, b, h, name, p) {
  x.drawImage(papier(b, h), 0, 0);
  const k = { x: b / SEITE_B, y: h / SEITE_H };
  const plan = planBei(name, p);
  for (const ebene of [0, 1, 2]) {
    for (const [s, f] of plan) {
      const e = s.ebene ?? (s.art === 'flaeche' ? 0 : 1);
      if (e !== ebene) continue;
      if (s.art === 'linie') linieBis(x, s, f * s.kosten, k);
      else if (s.art === 'flaeche') flaecheBis(x, s, f, k);
      else punktZeichnen(x, s, f, k);
    }
  }
  return spitzeBei(name, p);
}

/**
 * Buddy als sauberes, farbiges Bild mit Hintergrund (Garten, Himmel) – für Vermisst-Plakate und das Foto.
 * (x, y, b, h) = Bildrechteck im Canvas.
 */
export function zeichneBuddyBild(x, X, Y, B, H, o = {}) {
  const C = BUDDY_FARBEN;
  x.save();
  x.beginPath(); x.rect(X, Y, B, H); x.clip();
  const hg = x.createLinearGradient(0, Y, 0, Y + H);
  hg.addColorStop(0, o.himmel || '#8fd0ff'); hg.addColorStop(0.62, '#d8f0ff'); hg.addColorStop(0.63, '#7cc55a'); hg.addColorStop(1, '#4f9e3a');
  x.fillStyle = hg; x.fillRect(X, Y, B, H);
  // Busch und Zaun im Hintergrund
  x.fillStyle = 'rgba(255,255,255,0.85)';
  for (let i = 0; i < 9; i++) x.fillRect(X + B * (0.02 + i * 0.115), Y + H * 0.5, B * 0.05, H * 0.14);
  x.fillRect(X, Y + H * 0.54, B, H * 0.025);
  x.fillStyle = '#3f8f33'; x.beginPath(); x.ellipse(X + B * 0.86, Y + H * 0.6, B * 0.2, H * 0.12, 0, 0, 2 * PI); x.fill();
  // Hund (Kopf groß, Körper darunter), Koordinaten relativ (0..1)
  const k = (u, v) => [X + u * B, Y + v * H];
  const rr = (u0, v0, u1, v1, r, f) => { const [a, b] = k(u0, v0), [c, d] = k(u1, v1); x.fillStyle = f; x.beginPath(); x.roundRect(a, b, c - a, d - b, r * Math.min(B, H)); x.fill(); };
  const schatten = (u0, v0, u1, v1, r) => { const [a, b] = k(u0, v0), [c, d] = k(u1, v1); const g = x.createLinearGradient(a, b, c, d); g.addColorStop(0, 'rgba(255,255,255,0.22)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(60,30,0,0.22)'); x.fillStyle = g; x.beginPath(); x.roundRect(a, b, c - a, d - b, r * Math.min(B, H)); x.fill(); };
  // Körper + Brustfleck
  rr(0.27, 0.6, 0.73, 1.05, 0.08, C.fell); schatten(0.27, 0.6, 0.73, 1.05, 0.08);
  x.fillStyle = C.weiss; x.beginPath(); x.ellipse(...k(0.5, 0.8), B * 0.1, H * 0.12, 0, 0, 2 * PI); x.fill();
  // Halsband + Marke
  rr(0.27, 0.6, 0.73, 0.65, 0.01, C.halsband);
  x.fillStyle = C.marke; x.beginPath(); x.arc(...k(0.5, 0.69), Math.min(B, H) * 0.045, 0, 2 * PI); x.fill();
  x.strokeStyle = 'rgba(120,80,0,0.6)'; x.lineWidth = Math.min(B, H) * 0.008; x.stroke();
  // Ohren
  for (const s of [-1, 1]) {
    const [ax, ay] = k(0.5 + s * 0.23, 0.18), [bx, by] = k(0.5 + s * 0.33, 0.24), [cx, cy] = k(0.5 + s * 0.34, 0.5), [dx, dy] = k(0.5 + s * 0.25, 0.54), [ex, ey] = k(0.5 + s * 0.21, 0.4);
    x.fillStyle = C.ohren; x.beginPath(); x.moveTo(ax, ay); x.quadraticCurveTo(bx, by, cx, cy); x.quadraticCurveTo((cx + dx) / 2, dy + H * 0.02, dx, dy); x.quadraticCurveTo(ex, ey, ax, ay); x.fill();
  }
  // Kopf
  rr(0.25, 0.14, 0.75, 0.6, 0.09, C.fell); schatten(0.25, 0.14, 0.75, 0.6, 0.09);
  x.fillStyle = C.weiss; x.beginPath(); x.ellipse(...k(0.5, 0.47), B * 0.13, H * 0.1, 0, 0, 2 * PI); x.fill();
  // Augen
  for (const s of [-1, 1]) {
    x.fillStyle = C.augen; x.beginPath(); x.arc(...k(0.5 + s * 0.11, 0.33), Math.min(B, H) * 0.048, 0, 2 * PI); x.fill();
    x.fillStyle = '#ffffff'; x.beginPath(); x.arc(...k(0.5 + s * 0.11 + 0.018, 0.315), Math.min(B, H) * 0.016, 0, 2 * PI); x.fill();
  }
  // Nase, Mund, Zunge
  x.fillStyle = C.nase; x.beginPath(); x.ellipse(...k(0.5, 0.425), B * 0.045, H * 0.026, 0, 0, 2 * PI); x.fill();
  x.fillStyle = C.zunge; x.beginPath(); x.ellipse(...k(0.5, 0.515), B * 0.03, H * 0.035, 0, 0, 2 * PI); x.fill();
  x.strokeStyle = C.nase; x.lineWidth = Math.min(B, H) * 0.012; x.lineCap = 'round';
  x.beginPath(); x.moveTo(...k(0.44, 0.475)); x.quadraticCurveTo(...k(0.47, 0.5), ...k(0.5, 0.48)); x.quadraticCurveTo(...k(0.53, 0.5), ...k(0.56, 0.475)); x.stroke();
  x.restore();
}
