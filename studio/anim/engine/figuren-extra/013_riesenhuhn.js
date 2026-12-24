// Körper „riesenhuhn“ für Film 013 (auch sonst nutzbar): riesiges, lustig schief „gezeichnetes“ Klötzchen-Huhn –
// weißes Gefieder, wackeliger roter Kamm und Kehllappen, oranger Schnabel (öffnet sich beim Reden/Gackern),
// dünne Stelzenbeine, Schwanzfächer und Glubsch-Kulleraugen (verschieden groß, Pupillen wackeln). Beim Rennen
// (rennen_zu, jagen) lehnt es sich vor, schlägt wild mit den Flügeln statt sie wie Arme zu schwingen und nickt mit
// dem Kopf – der Verfolgungs-Lauf. Baut auf dem Zweibeiner aus tiere.js auf (alle Aktionen, Gesichter).
//
// Beispiel: "huhn": { "koerper": "riesenhuhn" }  (groesse 1 = Kammspitze ≈ 2.4 m – ein Kind reicht ihm bis zur Brust)

import { registriereKoerper } from '../registry.js';
import { hex, hellig } from '../farben.js';
import { kiste, material } from '../bau.js';
import { baueZweibeiner, zweibeinerMasse } from './tiere.js';
import { clamp, zahlAus } from './koerper_werkzeug.js';

const PI = Math.PI;

/** Glubschaugen über offene Augen malen: weiß mit Rand, verschieden groß, Pupillen wackeln (P.glotz = Zeit). */
function glotzaugen(x, P) {
  if (!P.glotzaugen) return;
  const form = P.augen_b && (P.augen_k || 0) > 0.5 ? P.augen_b : P.augen;
  if (!['oval', 'kreis'].includes(form) || P.auge_offen < 0.3) return;
  const t = P.glotz || 0;
  x.save();
  for (const s of [-1, 1]) {
    const r = (s < 0 ? 82 : 96) * P.auge_groesse;
    const cx = 256 + s * 112, cy = 238 + (s < 0 ? 8 : -6);
    const off = Math.min(1, P.auge_offen);
    x.fillStyle = '#ffffff'; x.strokeStyle = '#2b1d14'; x.lineWidth = 8;
    x.beginPath(); x.ellipse(cx, cy, r, r * off, 0, 0, 2 * PI); x.fill(); x.stroke();
    const w = t * (s < 0 ? 7.3 : 5.1) + s * 1.7;
    const pr = (form === 'kreis' ? 0.3 + 0.22 * P.pupille : 0.38) * r;
    const px = cx + (Math.cos(w) * 0.28 + P.blick_x * 0.3 + s * 0.1) * r, py = cy + (Math.sin(w * 1.3) * 0.24 - P.blick_y * 0.28) * r * off;
    x.fillStyle = '#1b1210';
    x.beginPath(); x.arc(px, py, pr * Math.min(1, off + 0.2), 0, 2 * PI); x.fill();
    x.fillStyle = '#ffffff';
    x.beginPath(); x.arc(px + pr * 0.35, py - pr * 0.35, pr * 0.28, 0, 2 * PI); x.fill();
    // Braue über dem Glubschauge (die normale Braue liegt darunter verdeckt)
    x.save(); x.translate(cx, cy - r * off - 16 - P.braue_hoehe * 14); x.rotate(0.5 * s * P.braue_winkel);
    x.strokeStyle = '#2b1d14'; x.lineCap = 'round'; x.lineWidth = 16 * P.braue_dicke;
    x.beginPath(); x.moveTo(-36, 4); x.quadraticCurveTo(0, -7, 36, 4); x.stroke();
    x.restore();
  }
  x.restore();
}

const HUHN = {
  name: 'riesenhuhn', skala: 2.55, farbe: '#fbfaf6', farbe2: '#fff1d6', akzent: '#ff9a1f',
  beinL: 0.27, beinB: 0.048, beinX: 0.085, beinFarbe: true, fuss: { b: 0.17, t: 0.21 },
  rumpf: { b: 0.42, h: 0.37, t: 0.5 }, rumpfRund: 0.1, rumpfZ: -0.03,
  kopf: { b: 0.25, h: 0.27, t: 0.25 }, kopfRund: 0.07, halsY: 0.95, kopfZ: 0.12, extraHoehe: 0.08,
  fluegel: true, bauch: false, schnabel: { b: 0.12, h: 0.085, t: 0.13, y: 0.3 }, schwanz: { b: 0.12, h: 0.05, l: 0.1, winkel: -0.9 },
  gesichtZusatz: glotzaugen,
  extras: ({ g, G, kopfG, koerper, kc, vorn, farbe }) => {
    const kamm = material('#e8342e', { rau: 0.55 });
    // wackeliger Kamm: drei runde, ineinander geschobene Buckel von vorn nach hinten (etwas schief – „schlecht gezeichnet“)
    for (const [z, h, b, x, rz] of [[0.075, 0.1, 0.1, 0.006, 0.1], [0.005, 0.13, 0.11, -0.004, -0.06], [-0.065, 0.09, 0.095, 0.01, -0.2]]) {
      const k = kiste(0.06 * g, h * g, b * g, '#e8342e', { rund: 0.028 * g, material: kamm });
      k.position.set(x * g, G.kh + h * g * 0.3, z * g); k.rotation.set(0, 0, rz); kopfG.add(k);
    }
    // Kehllappen unter dem Schnabel
    const kl = kiste(0.06 * g, 0.1 * g, 0.05 * g, '#e8342e', { rund: 0.022 * g, material: kamm });
    kl.position.set(-0.012 * g, kc - G.kh * 0.28 - 0.08 * g, vorn + 0.035 * g); kl.rotation.z = 0.15; kopfG.add(kl);
    // Schwanzfächer (hoch und nach hinten)
    const fm = material(hellig(farbe, -0.04), { rau: 0.8 }), fm2 = material(hellig(farbe, -0.1), { rau: 0.8 });
    for (const [x, rz, l, i] of [[-0.09, 0.45, 0.24, 0], [-0.03, 0.15, 0.28, 1], [0.03, -0.12, 0.27, 0], [0.09, -0.42, 0.22, 1]]) {
      const f = kiste(0.07 * g, l * g, 0.05 * g, farbe, { rund: 0.025 * g, material: i ? fm2 : fm });
      f.position.set(x * g, G.rh * 0.7 + l * g * 0.35, (HUHN.rumpfZ * g) - G.rt / 2 - 0.02 * g); f.rotation.set(-0.55, 0, rz); koerper.add(f);
    }
  },
};

registriereKoerper({
  name: 'riesenhuhn', aliase: ['giant_chicken', 'huhn', 'chicken'],
  beschreibung: 'Riesiges, lustig schief „gezeichnetes“ Klötzchen-Huhn: weißes Gefieder, wackeliger roter Kamm, Glubsch-Kulleraugen (verschieden groß, Pupillen wackeln), Stelzenbeine; beim Rennen (rennen_zu, jagen) schlägt es wild mit den Flügeln und nickt mit dem Kopf – Verfolgungsjagd zum Lachen.',
  parameter: {
    groesse: { typ: 'zahl', min: 0.2, max: 3, standard: 1, beschreibung: 'Skalierung (1 = Kammspitze ≈ 2.4 m; 0.25 = normales Huhn)' },
    gefieder: { typ: 'farbe', standard: '#fbfaf6', beschreibung: 'Gefieder (weiß)' },
    schnabel: { typ: 'farbe', standard: '#ff9a1f', beschreibung: 'Schnabel und Beine (orange)' },
    glotzaugen: { typ: 'bool', standard: true, beschreibung: 'Glubsch-Kulleraugen (false = normale Augen)' },
    augenfarbe: { typ: 'farbe', standard: '#2b1d14', beschreibung: 'Augen- und Brauenfarbe' },
  },
  masse: (a) => zweibeinerMasse(HUHN, a),
  baue: (ctx, a) => baueHuhn(ctx, a),
});

function baueHuhn(ctx, a) {
  const fig = baueZweibeiner(ctx, a, HUHN);
  const G = fig.gelenke;
  const phase = zahlAus(`${ctx.seed}|${ctx.id}|flattern`) * 2 * PI;
  let lauf = { run: 0, sn: 0 };
  const setzePose = fig.setzePose, setzeGesicht = fig.setzeGesicht;
  fig.setzePose = (p) => {
    setzePose(p);
    const run = clamp(((p.koerper[0] || 0) - 0.03) / 0.2);
    const sn = clamp(0.5 * ((p.bein_l[0] || 0) - (p.bein_r[0] || 0)) / 0.95, -1.2, 1.2);
    lauf = { run, sn };
    // Flügel schwingen beim Rennen nicht wie Arme (das Flattern kommt in setzeGesicht dazu)
    G.arm_r.rotation.x *= 1 - run; G.arm_l.rotation.x *= 1 - run;
    // Kopf nickt vor und zurück (Hühner-Lauf), Beine heben höher
    G.koerper.rotation.x += 0.28 * run;                         // weit vorgelehnt
    G.kopf.rotation.x += 0.3 * Math.abs(sn) * run - 0.32 * run;
    G.bein_r.rotation.x *= 1 + 0.35 * run; G.bein_l.rotation.x *= 1 + 0.35 * run;
  };
  fig.setzeGesicht = (P0, t) => {
    setzeGesicht({ ...P0, farbe_ton_staerke: (P0.farbe_ton_staerke || 0) * 0.35, glotzaugen: a.glotzaugen === false ? 0 : 1, glotz: a.glotzaugen === false ? 0 : Math.round(t * 15) / 15 }, t);
    const { run } = lauf;
    if (run > 0.01) {
      const w = 0.5 + 0.5 * Math.sin(t * 2 * PI * 4.6 + phase);
      G.arm_r.rotation.z -= run * (0.55 + 1.35 * w);
      G.arm_l.rotation.z += run * (0.55 + 1.35 * w);
    }
  };
  return fig;
}
