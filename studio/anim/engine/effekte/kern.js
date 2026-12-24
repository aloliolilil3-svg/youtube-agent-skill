// Kern-Effekte (Beispiele für die Effekt-Schnittstelle – weitere in eigenen Dateien hier).
// erzeuge(ctx, o) → { objekt, update(lokal, info) }. Das Objekt wird automatisch an das Ziel
// („an“) bzw. „pos“ gesetzt, außer der Effekt hat welt: true (z. B. Regen um die Kamera).
// info: { dauer, u (0..1), kamera, zielGroesse, t }

import { registriereEffekt } from '../registry.js';

const FARBE = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });
const MENGE = (standard, max = 400) => ({ typ: 'ganzzahl', min: 1, max, standard, beschreibung: 'Anzahl Teilchen' });
const STAERKE = { typ: 'zahl', min: 0.1, max: 4, standard: 1, beschreibung: 'Größe/Stärke (1 = normal)' };

registriereEffekt({
  name: 'funkeln', aliase: ['sparkles', 'glitzer'],
  beschreibung: 'Glitzernde Sternchen um ein Ziel (Magie, etwas ist besonders).',
  standard_dauer: 1.6, braucht_ort: true,
  parameter: { farbe: FARBE('#fff3a0'), anzahl: MENGE(26), staerke: STAERKE },
  erzeuge(ctx, o) {
    const s = o.staerke;
    return ctx.partikel({ anzahl: o.anzahl, form: 'funke', farben: [o.farbe, '#ffffff'], leuchten: 2.4, groesse: [0.07 * s, 0.16 * s], lebensdauer: [0.45, 0.9], emission: 'dauer', quelle: { art: 'kugel', radius: 0.55 * s * ctx.zielGroesse }, richtung: [0, 1, 0], streuung: 0.6, tempo: [0.05, 0.3], drehung: [0.5, 2], kurve: 'puls', emissions_dauer: ctx.dauer });
  },
});

registriereEffekt({
  name: 'puff', aliase: ['rauchwolke', 'smoke_puff', 'plopp'],
  beschreibung: 'Rauchwölkchen „Plopp“ (Auftauchen, Verschwinden, Aufprall).',
  standard_dauer: 0.9, braucht_ort: true,
  parameter: { farbe: FARBE('#f4f1ea'), anzahl: MENGE(12, 60), staerke: STAERKE },
  erzeuge(ctx, o) {
    const s = o.staerke;
    return ctx.partikel({ anzahl: o.anzahl, form: 'wolke', beleuchtet: true, farben: [o.farbe, '#e3ded3'], groesse: [0.35 * s, 0.6 * s], lebensdauer: [0.55, 0.85], emission: 'stoss', quelle: { art: 'kugel', radius: 0.25 * s }, richtung: [0, 0.4, 0], streuung: 0.95, tempo: [1.2 * s, 2.4 * s], bremsen: 4, drehung: [0.5, 2], kurve: 'puff', billboard: false, versatz: [0, 0.6, 0] });
  },
  versatz_y: 0.6,
});

registriereEffekt({
  name: 'konfetti', aliase: ['confetti'],
  beschreibung: 'Bunter Konfetti-Regen (Party, Gewinn, Geburtstag).',
  standard_dauer: 3, braucht_ort: true,
  parameter: { farben: { typ: 'farben', standard: ['#ff4d6d', '#ffd23f', '#3ec1d3', '#7ad151', '#9b5de5', '#ff8a1f'] }, anzahl: MENGE(110, 400), staerke: STAERKE },
  erzeuge(ctx, o) {
    const s = o.staerke;
    return ctx.partikel({ anzahl: o.anzahl, form: 'konfetti', farben: o.farben, leuchten: 1.15, groesse: [0.07 * s, 0.11 * s], lebensdauer: [2.2, 3.0], emission: 'stoss', stoss_streuung: 0.12, quelle: { art: 'kugel', radius: 0.2 }, richtung: [0, 1, 0], streuung: 0.55, tempo: [4.5 * s, 7 * s], schwerkraft: -5.5, bremsen: 1.1, drehung: [3, 9], billboard: false, wackeln: 0.15 });
  },
  versatz_y: 1.2,
});

registriereEffekt({
  name: 'herzen', aliase: ['hearts'],
  beschreibung: 'Herzchen steigen auf (verliebt, Freude, Danke).',
  standard_dauer: 2, braucht_ort: true,
  parameter: { farbe: FARBE('#ff4f7b'), anzahl: MENGE(14, 80), staerke: STAERKE },
  erzeuge(ctx, o) {
    const s = o.staerke;
    return ctx.partikel({ anzahl: o.anzahl, form: 'herz', farben: [o.farbe, '#ff8fab', '#ff2e63'], leuchten: 1.5, groesse: [0.12 * s, 0.22 * s], lebensdauer: [1.1, 1.7], emission: 'dauer', quelle: { art: 'kugel', radius: 0.35 * s }, richtung: [0, 1, 0], streuung: 0.25, tempo: [0.5, 0.9], wackeln: 0.08, emissions_dauer: ctx.dauer });
  },
  versatz_y: 0.3,
});

registriereEffekt({
  name: 'sterne', aliase: ['stars'],
  beschreibung: 'Sterne platzen heraus (Treffer, Erfolg, Aha-Moment).',
  standard_dauer: 1.2, braucht_ort: true,
  parameter: { farbe: FARBE('#ffd23f'), anzahl: MENGE(16, 80), staerke: STAERKE },
  erzeuge(ctx, o) {
    const s = o.staerke;
    return ctx.partikel({ anzahl: o.anzahl, form: 'stern', farben: [o.farbe, '#fff6c2'], leuchten: 2, groesse: [0.12 * s, 0.24 * s], lebensdauer: [0.6, 1.0], emission: 'stoss', quelle: { art: 'kugel', radius: 0.1 }, richtung: [0, 1, 0], streuung: 1, tempo: [2 * s, 3.6 * s], bremsen: 2.5, drehung: [2, 6] });
  },
});

registriereEffekt({
  name: 'leuchten', aliase: ['glow', 'gluehen'],
  beschreibung: 'Ziel strahlt in einer Farbe (pulsierendes Licht + Lichthof) – Magie, Erkenntnis, „rot leuchten“.',
  standard_dauer: 2, braucht_ort: true,
  parameter: { farbe: FARBE('#ffe08a'), staerke: STAERKE, pulsieren: { typ: 'bool', standard: true } },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const licht = new THREE.PointLight(o.farbe, 0, 6 * o.staerke, 2);
    g.add(licht);
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const x = c.getContext('2d');
    const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    const sm = new THREE.SpriteMaterial({ map: tex, color: new THREE.Color(o.farbe).multiplyScalar(1.15), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const sp = new THREE.Sprite(sm); g.add(sp);
    const basis = 1.15 * o.staerke * ctx.zielGroesse;
    return {
      objekt: g,
      update(l, info) {
        const ein = Math.min(1, l / 0.3), aus = Math.min(1, Math.max(0, (info.dauer - l) / 0.4));
        const puls = o.pulsieren ? 0.8 + 0.2 * Math.sin(l * 6) : 1;
        const k = Math.min(ein, aus) * puls;
        licht.intensity = 2.2 * o.staerke * k;
        sp.scale.setScalar(basis * (0.85 + 0.15 * puls));
        sm.opacity = 0.42 * k;
        g.visible = k > 0.01;
      },
    };
  },
  versatz_y: 0,
});

registriereEffekt({
  name: 'regen', aliase: ['rain'],
  beschreibung: 'Regen um die Kamera herum (traurig, Sturm). Am besten mit Licht „sturm“.',
  standard_dauer: 4, welt: true,
  parameter: { anzahl: MENGE(420, 1500), staerke: STAERKE },
  erzeuge(ctx, o) {
    const p = ctx.partikel({ anzahl: o.anzahl, form: 'strich', farben: ['#cfe3ff'], leuchten: 0.9, groesse: [0.5, 0.75], lebensdauer: [0.55, 0.55], emission: 'dauer', quelle: { art: 'box', groesse: [16, 0.1, 16] }, richtung: [0.08, -1, 0], streuung: 0.02, tempo: [14 * o.staerke, 16 * o.staerke], billboard: false, emissions_dauer: ctx.dauer + 1 });
    return { objekt: p.objekt, update(l, info) { const k = info.kamera; p.objekt.position.set(k.position.x, k.position.y + 6, k.position.z); p.update(l + 0.6, null); } };
  },
});

registriereEffekt({
  name: 'schnee', aliase: ['snow'],
  beschreibung: 'Leise fallender Schnee um die Kamera (Winter, Weihnachten, Stille).',
  standard_dauer: 4, welt: true,
  parameter: { anzahl: MENGE(300, 1200), staerke: STAERKE },
  erzeuge(ctx, o) {
    const p = ctx.partikel({ anzahl: o.anzahl, form: 'kreis', farben: ['#ffffff', '#eef6ff'], leuchten: 1.1, groesse: [0.04 * o.staerke, 0.08 * o.staerke], lebensdauer: [5, 5], emission: 'dauer', quelle: { art: 'box', groesse: [14, 0.1, 14] }, richtung: [0, -1, 0], streuung: 0.15, tempo: [0.8, 1.3], wackeln: 0.25, emissions_dauer: ctx.dauer + 6 });
    return { objekt: p.objekt, update(l, info) { const k = info.kamera; p.objekt.position.set(k.position.x, k.position.y + 4.5, k.position.z); p.update(l + 5, k); } };
  },
});

registriereEffekt({
  name: 'tempo_linien', aliase: ['speed_lines', 'speedlines'],
  beschreibung: 'Weiße Tempo-Linien hinter einer rennenden Figur (Comic-Geschwindigkeit).',
  standard_dauer: 1.5, braucht_ort: true,
  parameter: { anzahl: MENGE(18, 80), farbe: FARBE('#ffffff') },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    // Striche liegen längs der Laufrichtung (Gruppe dreht mit der Figur) und fliegen nach hinten:
    // im Partikel-Raum ist −Y „hinten“, die Drehung um X legt Y auf −Z der Figur.
    const p = ctx.partikel({ anzahl: o.anzahl, form: 'strich', farben: [o.farbe], leuchten: 1.6, groesse: [0.6, 1.1], lebensdauer: [0.22, 0.36], emission: 'dauer', quelle: { art: 'box', groesse: [0.9, 0.3, 1.4] }, richtung: [0, -1, 0], streuung: 0.02, tempo: [5, 7], billboard: false, emissions_dauer: ctx.dauer, versatz_hinten: 0.45 });
    p.objekt.rotation.x = Math.PI / 2;
    p.objekt.position.z = -0.45;
    g.add(p.objekt);
    return { objekt: g, folge_richtung: true, update(l) { p.update(l, null); } };
  },
});
