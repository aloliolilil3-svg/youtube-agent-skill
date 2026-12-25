// YOU (Nobu Woods) – Part des Besitzers, Wort für Wort in Bildern (90 BPM, Bass bei 5,6 s)
import * as N from '../../neon.js';
const { K, nl, nf, ln, text, herz, grund, strahlen, staub, regen, stadt, boden, mond, kam, fig, augen, profil, hand, ring, handy, nachricht, uhr, foto, lampe, tisch, lied } = N;
const { B, H, klemm, lerp, glatt, raus, dunkel, hell, mix, rgba, wurf, ell, rund, voll, strich, weg, drehe, schein } = K;
const R = '#3fa2ff', G = '#ff4fb8', GR = '#7a86a8', O = '#060414', U = '#1a0e38';
// Neon-Fassung Wort für Wort: jedes gesungene Wort bekommt genau EIN Bild. Kein Songtext im Bild, nur der Titel, wenn er gesungen wird.
const er = (c, x, y, s, T, o = {}) => fig(c, x, y, s, T, { f: R, hf: '#5ac8ff', herz: 1, ...o }), sie = (c, x, y, s, T, o = {}) => fig(c, x, y, s, T, { f: G, typ: 'sie', hf: '#ff6ac8', herz: 1, auge: 'froh', ...o });
const stoss = (c, t, f, st = 0.12) => { const z = 1 + st * Math.exp(-t * 12); c.save(); c.translate(540, 1000); c.scale(z, z); c.translate(-540, -1000); f(c); c.restore(); };
const welle = (c, x1, x2, y, amp, T, f, eckig, w = 10, a = 1) => { const p = new Path2D(), n = 90; for (let i = 0; i <= n; i++) { const u = i / n, h = Math.sin(u * Math.PI) ** 0.6, x = lerp(x1, x2, u); let v; if (eckig) { const r = Math.sin(i * 12.9898 + Math.floor(T * 15) * 7.1) * 43758.5; v = ((r - Math.floor(r)) * 2 - 1) * (i % 2 ? 1 : -1); } else v = Math.sin(u * 15 - T * 9) * (0.65 + 0.35 * Math.sin(u * 5 + T * 3)); const yy = y + v * amp * h; i ? p.lineTo(x, yy) : p.moveTo(x, yy); } nl(c, p, f, w, a); };
// sein Kopf, und sie leuchtet darin
const kopf = (c, T, o = {}) => { const s = o.s ?? 1.42, x = o.x ?? 560, y = o.y ?? 1120; profil(c, x, y, s, T, { f: o.f || R, auge: o.auge, traene: o.traene }); c.save(); c.globalAlpha *= o.a ?? 1; voll(c, ell(x - 95 * s, y - 130 * s, 225 * s, 225 * s), '#12061c'); schein(c, x - 90 * s, y - 130 * s, 330 * s, G, 0.55 + 0.12 * Math.sin(T * 4)); nl(c, ell(x - 95 * s, y - 130 * s, 225 * s, 225 * s), '#ff9ad8', 6, 0.5); if (o.sie !== 0) sie(c, x - 95 * s, y + 62 * s, 380 * s, T, { schatten: false, herz: 1, ...(o.sieO || {}) }); c.restore(); };
const raum = (c, f1 = O, f2 = U) => { grund(c, f1, f2); };
const nahSie = (c, T, o = {}) => sie(c, o.x ?? 540, o.y ?? 3080, o.s ?? 2700, T, { schatten: false, auge: 'auf', ...o });
const andere = (c, T, t, o = {}) => { for (let i = 0; i < (o.n || 5); i++) fig(c, 130 + i * 205 + 10 * Math.sin(T * 2 + i), 1680 + (i % 2) * 90, 860 + (i % 2) * 80, T, { f: GR, typ: 'sie', auge: 'leer', mund: o.mund || 'o', ph: i, schatten: false, ...(o.o || {}) }); };
const finger = (c, x, y, s, f, w) => drehe(c, x, y, w, (q) => { const p = weg([[-100, 0], [-112, -120], [-84, -210], [0, -228], [90, -200], [112, -90], [92, 0], [80, 900], [-90, 900]]), z = new Path2D(); z.moveTo(-50, -190); z.lineTo(-54, -420); strich(q, p, f, 22); strich(q, z, f, 78); voll(q, p, '#07050f'); strich(q, z, '#07050f', 56); for (const k of [6, 56]) ln(q, k, -205, k, -120, f, 9); }, s);
// Umarmung; g = wie sichtbar sie ist
const paar = (c, T, g, allein = 0) => { er(c, 415, 1690, 1040, T, { dreh: 0.8, blick: [0.6, 0.4], auge: allein > 0.5 ? 'traurig' : 'zu', traene: allein > 0.7 ? 1 : 0, herz: 1 - 0.7 * allein, hr: [330, -470], hl: [250, -400] }); if (g > 0.02) sie(c, 660, 1690, 980, T, { spiegel: 1, dreh: 0.8, auge: 'zu', geist: g, schatten: false, hr: [300, -540], hl: [220, -420] }); };
const pink = (c, T, a = 0.13) => { grund(c, '#2a0628', '#0b0318'); strahlen(c, 540, 1000, G, a, T); };
export default N.film({
  takt: { bpm: 90, ab: 0.3, von: 5.55, kraft: 0.028 }, 
  // eigene Worte (kein Songtext), im Moment der gesungenen Stelle und mit derselben Bedeutung
  text: [
    [0, 1.54, 'SHE LIVES IN MY {HEAD|pink,pocht}', 160], [1.54, 2.5, 'MY WHOLE {HEART|pink,pocht}', 170],
    [2.5, 4.02, 'AWAKE AT {3 AM|blau}', 170], [4.02, 4.38, '{CALL ME|pink,zittert}', 190],
    [4.38, 4.98, 'ALL THE {OTHERS|grau,blass}', 160], [4.98, 5.6, 'ONLY {NOISE|weiss,zittert}', 180],
    [6.97, 8.97, 'YOUR VOICE IS MY {FAVORITE SONG|pink,pocht}', 140],
    [8.97, 10.3, 'SO MANY {HANDS|grau}', 170], [10.3, 10.56, '{COLD|eis}', 230], [10.56, 10.92, '{WARM|pink}', 230],
    [10.92, 11.72, 'JUST LIKE {THIS|pink,pocht}', 170], [11.72, 13.63, 'STAY A LITTLE {LONGER|pink}', 160],
    [13.63, 14.58, 'BUT YOU LEFT {LONG AGO|blau,sinkt}', 150], [14.58, 16.5, 'ONLY IN MY {HEAD|pink}', 170],
  ],
  farben: { blau: R, pink: G, grau: '#a8b2d0', weiss: '#ffffff', eis: '#a8e0ff' },
  zeilen: [
    // 1 wissen: sie leuchtet in seinem Kopf
    ['kopf', 0.6, (c, k) => { const T = k.T, t = k.t; raum(c); staub(c, T, G); kam(c, T, { z: 1 + 0.16 * t, cy: 930 }, (q) => kopf(q, T, { auge: 'zu' })); }, 'hart', { treffer: [0.02] }],
    // 2 dass: der Finger zeigt auf sie
    ['zeigen', 0.48, (c, k) => { const T = k.T, t = k.t; stoss(c, t, (q) => { raum(q); lampe(q, 660, 560, 1150, G, 1); sie(q, 660, 1680, 900, T, { auge: 'froh' }); finger(q, 60 + 80 * raus(t / 0.2), 1690, 1.15, R, 0.75); }); }, 'hart'],
    // 3 du bist: sie dreht sich um und schaut dich an
    ['du', 0.46, (c, k) => { const T = k.T, t = k.t; stoss(c, t, (q) => { pink(q, T, 0.08); nahSie(q, T, { mund: 'froh', dreh: 1 - raus(t / 0.3), blick: [0.8 * (1 - raus(t / 0.3)), 0] }); }, 0.2); }, 'hart'],
    // 4 mein: seine Hand am Herzen
    ['mein', 0.53, (c, k) => { const T = k.T, t = k.t; stoss(c, t, (q) => { raum(q, '#04122a', '#0a0620'); herz(q, 540, 980, 2.3 + 0.25 * Math.exp(-((t * 3) % 1) * 5), G, 1); for (const d of [-1, 1]) hand(q, 540 + d * lerp(620, 330, raus(t / 0.28)), 1420, 1.35, R, { w: -d * 0.55, zu: 0.3, spiegel: d > 0 }); }); }, 'hart'],
    // 5 Mädchen: sie, ganz
    ['sie', 0.43, (c, k) => { const T = k.T, t = k.t; stoss(c, t, (q) => { pink(q, T, 0.16); boden(q, 1690, G); sie(q, 540, 1690, 1130, T, { hl: [-190, -640], hr: [190, -640] }); for (let i = 0; i < 9; i++) { const w = i * 0.7, r = 420 + 260 * raus(t / 0.4); herz(q, 540 + Math.cos(w) * r, 1080 + Math.sin(w) * r, 0.3, G, 1); } }, 0.2); }, 'hart'],
    // 6 wissen (2): nachts wach, sie im Kopf
    ['wach', 0.78, (c, k) => { const T = k.T, t = k.t; raum(c, '#02030c', '#0a1232'); mond(c, 860, 560, 90, '#c8d8ff'); regen(c, T, '#a8c4ff', { zahl: 70 }); kam(c, T, { z: 1.3 - 0.1 * t, x: -30, cy: 1000 }, (q) => kopf(q, T, { auge: 'auf', y: 1160 })); }, 'x'],
    // 7 dass: Herz strahlt auf, er zeigt darauf
    ['sicher', 0.74, (c, k) => { const T = k.T, t = k.t; raum(c); er(c, 540, 1700, 1080, T, { auge: 'froh', hr: [40, -430], hl: [-150, -300], herz: 1 }); const u = raus(t / 0.5); for (let i = 0; i < 3; i++) nl(c, ell(540, 1240, (120 + 300 * i) * u + 40, (120 + 300 * i) * u + 40), '#5ac8ff', 9, (1 - i * 0.28) * (1 - t * 0.6)); }, 'zoom'],
    // 8 Kosename: zwei Handys, ein Herz fliegt
    ['kosename', 0.36, (c, k) => { const T = k.T, t = k.t; stoss(c, t, (q) => { raum(q, U, '#1a0828'); handy(q, 540, 1060, 1.18, G, (z) => { herz(z, 0, -60, 1.25 + 0.2 * Math.sin(T * 14), G, 1); voll(z, ell(-110, 270, 56), '#1fae5a'); voll(z, ell(110, 270, 56), '#b02a3a'); }, { w: 0.05 * Math.sin(T * 40) }); }, 0.18); }, 'hart'],
    // 9 sie (die anderen)
    ['andere', 0.22, (c, k) => { const T = k.T; stoss(c, k.t, (q) => { raum(q, '#0a0c16', '#161a2a'); andere(q, T, k.t, { mund: 'strich' }); }, 0.1); }, 'hart'],
    // 10 nicht: durchgestrichen
    ['nicht', 0.38, (c, k) => { const T = k.T, t = k.t; raum(c, '#0a0c16', '#161a2a'); c.save(); c.globalAlpha = 0.5; andere(c, T, t, { mund: 'strich' }); c.restore(); const u = raus(t / 0.1), v = raus((t - 0.1) / 0.1); ln(c, 150, 720, lerp(150, 930, u), lerp(720, 1560, u), '#ff3048', 54); if (v > 0) ln(c, 930, 720, lerp(930, 150, v), lerp(720, 1560, v), '#ff3048', 54); }, 'hart', { treffer: [0.1] }],
    // 11 klingen: schräge Welle aus fremdem Mund ins Ohr
    ['klang', 0.26, (c, k) => { const T = k.T, t = k.t; stoss(c, t, (q) => { raum(q, '#0a0c16', '#161a2a'); profil(q, 90, 1120, 0.98, T, { f: GR, haar: 1 }); er(q, 850, 1700, 980, T, { auge: 'zu', mund: 'traurig', hl: [-110, -760], hr: [110, -760], herz: 0.35, spiegel: 1 }); welle(q, 400, 780, 1190, 170, T, '#c8d0e8', 1, 12); }); }, 'hart'],
    // 12 wie: zwei Wellen im Vergleich
    ['vergleich', 0.36, (c, k) => { const T = k.T, t = k.t; raum(c, '#0a0c16', U); for (const [y, f] of [[820, GR], [1300, G]]) nl(c, rund(70, y - 200, 940, 400, 40), f, 8, 0.8); welle(c, 110, 970, 820, 165, T, '#c8d0e8', 1, 12); welle(c, 110, lerp(110, 970, raus(t / 0.25)), 1300, 130, T, G, 0, 16); }, 'hart'],
    // 13 DU: der Bass setzt ein, ihr Gesicht, der Titel
    ['DU', 1.37, (c, k) => { const T = k.T, t = k.t; stoss(c, t, (q) => { pink(q, T, 0.2); nahSie(q, T, { auge: t > 0.9 ? 'froh' : 'auf', y: 3240, s: 2700 }); for (let i = 0; i < 3; i++) { const u = klemm((t - i * 0.12) / 0.9); if (u > 0 && u < 1) nl(q, ell(540, 1050, 1100 * raus(u), 1100 * raus(u)), '#ff9ad8', 16, 1 - u); } lied(q, 'YOU', 'NOBU WOODS', 470, G, glatt(t, 0.0, 0.12), { g: 330 }); }, 0.3); if (t < 0.18) { c.fillStyle = rgba('#ffffff', 0.7 * (1 - t / 0.18)); c.fillRect(-100, -100, B + 200, H + 200); } }, 'hart', { treffer: [0, 0.68] }],
    // 14 DU (gehalten): ihre Stimme trägt ihn
    ['stimme', 2.0, (c, k) => { const T = k.T, t = k.t; grund(c, '#2a0628', '#0b0318'); staub(c, T, G, { zahl: 60 }); profil(c, 130, 1080, 1.02, T, { f: G, haar: 1 }); for (const [d, a] of [[-46, 0.35], [46, 0.35], [0, 1]]) welle(c, 420, lerp(420, 1140, raus(t / 0.5)), 1220 + d, 110, T, G, 0, a === 1 ? 18 : 9, a); const y = 1250 + 60 * Math.sin(T * 3.2); er(c, 830, y, 620, T, { auge: 'froh', w: -0.25 + 0.12 * Math.sin(T * 2.2), hl: [-210, -640], hr: [210, -640], schatten: false }); for (let i = 0; i < 5; i++) { const u = (t * 0.7 + i / 5) % 1; herz(c, 480 + 520 * u, 1120 - 300 * u + 50 * Math.sin(u * 9 + i), 0.24 + 0.1 * (i % 2), G, 1 - u); } }, 'x', { treffer: [1.33] }],
    // 15 sie (die anderen) greifen nach ihm
    ['andere2', 0.91, (c, k) => { const T = k.T, t = k.t; raum(c, '#0a0c16', '#161a2a'); er(c, 540, 1690, 960, T, { auge: 'schock', herz: 0.7, blick: [Math.sin(T * 8), 0] }); const u = raus(t / 0.7); [[-1, 900, 1.9], [1, 1050, -1.9], [-1, 1330, 1.35], [1, 1480, -1.35]].forEach(([d, y, w], i) => hand(c, 540 + d * (760 - 330 * u + 20 * Math.sin(T * 5 + i)), y, 0.95, GR, { w: -d * Math.abs(w) * -1, zu: 0.1, spiegel: d > 0 })); }, '-x'],
    // 16 nicht: er stößt sie weg
    ['nein', 0.42, (c, k) => { const T = k.T, t = k.t, u = raus(t / 0.3); raum(c, '#0a0c16', '#161a2a'); [[-1, 900, 1.9], [1, 1050, 1.9], [-1, 1330, 1.35], [1, 1480, 1.35]].forEach(([d, y, w]) => hand(c, 540 + d * (430 + 520 * u), y, 0.95, GR, { w: d * -w * -1 * (1 + u), spiegel: d > 0 })); er(c, 540, 1690, 960, T, { auge: 'wut', hl: [-330, -520], hr: [330, -520], herz: 0.8 }); nl(c, ell(540, 1200, 260 + 620 * u, 260 + 620 * u), '#ff3048', 18, 1 - u); }, 'hart', { treffer: [0.02] }],
    // 17 fühlen: kalte Hand, Eis
    ['kalt', 0.26, (c, k) => { const T = k.T, t = k.t; stoss(c, t, (q) => { raum(q, '#06121c', '#0e2032'); hand(q, 330, 1500, 1.5, R, { w: 0.42 }); hand(q, 760, 1500, 1.5, '#a8d8f0', { w: -0.42, spiegel: 1 }); for (let i = 0; i < 6; i++) drehe(q, 545, 960, i * Math.PI / 3 + 0.2, (z) => { ln(z, 0, 0, 0, -190, '#c8f0ff', 11); ln(z, 0, -120, 46, -166, '#c8f0ff', 9); ln(z, 0, -120, -46, -166, '#c8f0ff', 9); }); }); }, 'hart'],
    // 18 wie: jetzt ihre Hand, Funken
    ['warm', 0.36, (c, k) => { const T = k.T, t = k.t; stoss(c, t, (q) => { grund(q, '#2a0628', '#0b0318'); hand(q, 330, 1500, 1.5, R, { w: 0.42 }); hand(q, 760, 1500, 1.5, G, { w: -0.42, spiegel: 1 }); schein(q, 545, 960, 420, '#ffd0f0', 0.9); for (let i = 0; i < 16; i++) { const w = i * 0.393, r = 120 + 420 * raus(t / 0.4); ln(q, 545 + Math.cos(w) * r, 960 + Math.sin(w) * r, 545 + Math.cos(w) * (r + 70), 960 + Math.sin(w) * (r + 70), i % 2 ? '#ffffff' : G, 11); } }); }, 'hart', { treffer: [0] }],
    // 19 du: Umarmung
    ['du2', 0.8, (c, k) => { const T = k.T, t = k.t; stoss(c, t, (q) => { pink(q, T, 0.17); boden(q, 1690, G); paar(q, T, 1); }, 0.24); }, 'hart', { treffer: [0.02] }],
    // 20 Kosename: Stirn an Stirn
    ['nah', 1.91, (c, k) => { const T = k.T, t = k.t; pink(c, T, 0.08); const d = 60 * (1 - raus(t / 0.8)); profil(c, 215 - d, 1130, 1.02, T, { f: R, auge: 'zu' }); profil(c, 865 + d, 1130, 1.02, T, { f: G, haar: 1, spiegel: 1, auge: 'zu' }); for (let i = 0; i < 7; i++) { const u = (t * 0.55 + i / 7) % 1; herz(c, 540 + 120 * Math.sin(i * 2.1 + u * 4), 1000 - 620 * u, 0.24 + 0.16 * (i % 3) / 2, G, 1 - u); } }, 'zoom', { treffer: [0.58] }],
    // 21 ohne Gesang: sie war nur in seinem Kopf → gleiches Bild wie am Anfang (läuft endlos)
    ['leer', 1.87, (c, k) => { const T = k.T, t = k.t; if (t < 0.95) { raum(c, '#02030c', '#0a1232'); regen(c, T, '#a8c4ff', { zahl: 80 }); boden(c, 1690, R); const u = glatt(t, 0.05, 0.7); paar(c, T, 1 - u, u); for (let i = 0; i < 40; i++) { const w = i * 2.4; c.fillStyle = rgba(G, u * (1 - u) * 3); c.fillRect(640 + 170 * Math.sin(w * 3.1), 1500 - 640 * ((i / 40)) - 260 * u, 14, 14); } } else { raum(c); staub(c, T, G); const v = t - 0.95; kam(c, T, { z: 1.7 - 0.7 * raus(v / 1.2), cy: 930 }, (q) => kopf(q, T, { auge: 'zu', traene: v < 1.1 ? 1 : 0 })); } }, 'x'],
  ],
});
