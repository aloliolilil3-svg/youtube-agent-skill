// Kamera: Presets für Hochformat 9:16 (totale … frosch, ueber_schulter), Ansichten der Orte,
// freie Positionen, Bewegungen (ranfahren, kreisen, kran …), Handkamera-Wackeln, Raumgrenzen
// für Innenräume und die automatische Suche nach freier Sicht (Hindernisse, andere Figuren).
//
// Alles ist eine Funktion der Zeit – keine Zustände zwischen Bildern. Die RICHTUNG einer
// Preset-Kamera wird pro Einstellung einmal geplant (planeKamera: Blickrichtung der Figur bzw.
// Laufrichtung, Seite zur Vorderseite des Orts, freie Sicht) und gilt für alle Bilder der
// Einstellung; die Kamera folgt dem Motiv dann nur noch in der Position.
//
// Koordinaten: Meter, y nach oben, Boden y = 0. „Vorne“ eines Orts ist +Z (Standard-Kameraseite,
// Orte können mit „vorne“ (Grad) eine andere Seite angeben). Richtungen (yaw): 0 = +Z, 90 = +X.
// Bildgrößen sind als SICHTBARE HÖHE am Motiv definiert (Hochformat, Erwachsener = 1.95 m):
// gross ≈ 1.3 m (Kopf ≈ ¾ der Bildbreite), nah ≈ 1.8 m, amerikanisch ≈ 2.7 m (ganze Figur),
// halbtotale ≈ 4.2 m, totale ≈ 15 m. bild_y = wo das Motiv senkrecht sitzt (0 = oben):
// Gesichter im mittleren Band (≈ 0.25–0.42), nicht auf Höhe der Ein-Wort-Untertitel (≈ 0.58).

import * as THREE from 'three';
import { registriereKameraPreset, registriereKameraBewegung, hole } from './registry.js';
import { EASING, clamp, rauschen, hash32 } from './zeit.js';

const GRAD = Math.PI / 180;
const Y = new THREE.Vector3(0, 1, 0);
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const normW = (a) => { let x = a % (2 * Math.PI); if (x > Math.PI) x -= 2 * Math.PI; if (x <= -Math.PI) x += 2 * Math.PI; return x; };

/** Rechts-Vektor einer Kamera, die aus Richtung yaw auf das Motiv schaut. */
function rechtsVon(yaw) { return V(-Math.cos(yaw), 0, Math.sin(yaw)); }

/**
 * Bildausschnitt: Motivpunkt S, Kamera steht in Richtung yaw (Rad) vom Motiv aus,
 * p = { hoehe (sichtbare Höhe am Motiv, m), elev (Grad), fov (vertikal, Grad), bild_y }.
 * Liefert {pos, blick, fov, abstand}.
 */
export function rahmen(S, yaw, p) {
  const vf = p.fov * GRAD;
  const d = p.hoehe / (2 * Math.tan(vf / 2));
  const e = p.elev * GRAD;
  const dir = V(Math.sin(yaw) * Math.cos(e), Math.sin(e), Math.cos(yaw) * Math.cos(e));
  const pos = S.clone().addScaledVector(dir, d);
  // Bildmitte senkrecht zur Blickrichtung verschieben, damit S auf Höhe bild_y sitzt
  const v = dir.clone().negate();
  const oben = Y.clone().addScaledVector(v, -Y.dot(v));
  if (oben.lengthSq() < 1e-8) oben.set(-Math.sin(yaw), 0, -Math.cos(yaw)); else oben.normalize();
  const blick = S.clone().addScaledVector(oben, -(0.5 - p.bild_y) * p.hoehe);
  return { pos, blick, fov: p.fov, abstand: d };
}

/** Ankerpunkt eines Ziels: 'kopf' | 'augen' | 'mitte' | 'fuesse'. */
export function anker(info, wo) {
  if (!info) return V(0, 1, 0);
  if ((wo === 'kopf' || wo === 'augen') && info.kopf) return (wo === 'augen' && info.augen ? info.augen : info.kopf).clone();
  if (wo === 'fuesse') return info.punkt.clone();
  return (info.mitte || info.punkt).clone();
}

// ---------------------------------------------------------------- Presets
// standard: { bildhoehe (m, Erwachsener), skala ('koerper' | 'kopf' – womit die Größe der Figur
// eingeht), anker, bild_y, elev, winkel, fov, gesicht (true = Gesicht soll zu sehen sein) }
function preset(name, beschreibung, standard, aliase, berechne) {
  registriereKameraPreset({ name, beschreibung, standard, aliase, berechne: berechne || ((i) => standardBerechnung(i)) });
}

/** Sichtbare Höhe und Motivpunkt für ein Ziel bzw. eine Gruppe. */
function groesseUndMotiv(i) {
  const p = i.p;
  let H = p.bildhoehe;
  let S;
  if (i.gruppe) {
    const g = i.gruppe;
    const s = Math.max(...g.infos.map((x) => (p.skala === 'kopf' ? x.kopfSkala ?? 1 : x.skala ?? 1)));
    H *= s;
    const r = rechtsVon(i.yaw);
    const punkte = g.infos.map((x) => anker(x, p.anker === 'augen' ? 'kopf' : p.anker));
    S = punkte.reduce((a, b) => a.add(b), V()).multiplyScalar(1 / punkte.length);
    let lo = Infinity, hi = -Infinity, yLo = Infinity, yHi = -Infinity;
    for (const q of g.infos) {
      const x = anker(q, 'mitte').sub(S).dot(r);
      const halb = 0.42 * (q.skala ?? 1);
      lo = Math.min(lo, x - halb); hi = Math.max(hi, x + halb);
      yLo = Math.min(yLo, q.punkt.y); yHi = Math.max(yHi, q.kopf.y + 0.3 * (q.kopfSkala ?? 1));
    }
    // horizontal alle (mit Rand) ins Bild; Motivpunkt horizontal in die Mitte der Gruppe
    S.addScaledVector(r, (lo + hi) / 2);
    H = Math.max(H, ((hi - lo) * 1.18) / i.aspekt);
    if (p.anker === 'mitte') H = Math.max(H, (yHi - yLo) * 1.25);
  } else {
    const z = i.ziel;
    if (z.art === 'figur') {
      H *= p.skala === 'kopf' ? z.kopfSkala ?? 1 : z.skala ?? 1;
      S = anker(z, p.anker);
    } else if (z.art === 'figurteil') {
      H = Math.max(H * 0.6 * (z.kopfSkala ?? 1), 0.5);
      S = z.punkt.clone();
    } else {
      // Requisit, Spot, Punkt: groß genug, dass es ganz ins Bild passt
      H = Math.max(H, (z.groesse || 0.4) * 2.4);
      S = anker(z, 'mitte');
    }
  }
  return { H, S };
}

export function standardBerechnung(i) {
  const p = i.p;
  const { H, S } = groesseUndMotiv(i);
  let elev = p.elev;
  if (!i.gruppe && i.ziel.haltung === 'liegen' && p.gesicht) elev = Math.max(elev, 42);
  return rahmen(S, i.yaw, { hoehe: H, elev, fov: p.fov, bild_y: p.bild_y });
}

preset('totale', 'Weite Einstellung: ganzer Ort, Figuren klein – zum Orientieren (Szenenanfang). Ohne „ziel“ die Totale des Orts.',
  { bildhoehe: 15, skala: 'koerper', anker: 'mitte', bild_y: 0.55, elev: 16, winkel: 15, fov: 45 }, ['wide', 'establishing']);
preset('halbtotale', 'Ganze Figur mit viel Umgebung – Ankommen, Gehen, wo sind wir.',
  { bildhoehe: 4.2, skala: 'koerper', anker: 'mitte', bild_y: 0.5, elev: 7, winkel: 20, fov: 40, gesicht: true }, ['full_shot', 'full', 'medium_wide']);
preset('amerikanisch', 'Ganze Figur formatfüllend (Kopf bis Fuß) – Gesten mit dem ganzen Körper, zwei Figuren nebeneinander.',
  { bildhoehe: 2.7, skala: 'koerper', anker: 'kopf', bild_y: 0.21, elev: 5, winkel: 20, fov: 38, gesicht: true }, ['cowboy', 'medium']);
preset('nah', 'Kopf bis Knie – Reaktionen, Sprechen mit Händen (häufigste Einstellung).',
  { bildhoehe: 1.8, skala: 'koerper', anker: 'kopf', bild_y: 0.25, elev: 4, winkel: 18, fov: 35, gesicht: true }, ['close', 'medium_close']);
preset('gross', 'Großaufnahme: Kopf füllt ¾ der Bildbreite – starke Gefühle, Pointen.',
  { bildhoehe: 1.3, skala: 'kopf', anker: 'kopf', bild_y: 0.3, elev: 3, winkel: 15, fov: 32, gesicht: true }, ['close_up', 'closeup']);
preset('detail', 'Detail: die Augen oder ein Gegenstand ganz nah – Hinweis, Überraschung (Insert).',
  { bildhoehe: 0.5, skala: 'kopf', anker: 'augen', bild_y: 0.42, elev: 6, winkel: 10, fov: 28, gesicht: true }, ['extreme_close_up', 'insert']);
preset('vogel', 'Vogelperspektive: steil von oben – Überblick, Figur wirkt klein/verloren.',
  { bildhoehe: 6.5, skala: 'koerper', anker: 'mitte', bild_y: 0.5, elev: 76, winkel: 10, fov: 45 }, ['birds_eye', 'top']);
preset('frosch', 'Froschperspektive: vom Boden nach oben – Figur wirkt groß, mächtig, bedrohlich oder heldenhaft.',
  { bildhoehe: 2.9, skala: 'koerper', anker: 'kopf', bild_y: 0.24, elev: 0, winkel: 18, fov: 55, gesicht: true, kamerahoehe: 0.22 }, ['worms_eye', 'low_angle', 'untersicht'], (i) => {
    const p = i.p;
    const { H, S } = groesseUndMotiv(i);
    const s = i.gruppe ? 1 : i.ziel.skala ?? 1;
    const boden = i.gruppe ? Math.min(...i.gruppe.infos.map((x) => x.punkt.y)) : i.ziel.punkt.y;
    const d = H / (2 * Math.tan((p.fov * GRAD) / 2));
    const pos = V(S.x + Math.sin(i.yaw) * d, boden + (p.kamerahoehe ?? 0.22) * s + (p.hoehe0 || 0), S.z + Math.cos(i.yaw) * d);
    const blick = S.clone();
    const v = S.clone().sub(pos).normalize();
    const oben = Y.clone().addScaledVector(v, -Y.dot(v)).normalize();
    blick.addScaledVector(oben, -(0.5 - p.bild_y) * H);
    return { pos, blick, fov: p.fov };
  });
preset('ueber_schulter', 'Über die Schulter von „ziel“ auf „ziel2“ (oder "ziel": ["a","b"]) – Gespräche, Konfrontationen. A ragt an den Bildrand, B sitzt im anderen Bilddrittel.',
  { fov: 40, bild_y: 0.36, gesicht: true, hinten: 0.75, seitlich: 0.5, hoch: 0.12, versatz: 0.35 }, ['over_shoulder', 'ots'], (i) => {
    const p = i.p;
    const A = i.ziel;
    const kA = A.kopfSkala ?? 1;
    const kopfA = anker(A, 'kopf');
    let ziel;
    if (i.ziel2) ziel = anker(i.ziel2, i.ziel2.art === 'figur' ? 'kopf' : 'mitte');
    else ziel = kopfA.clone().add(V(Math.sin(A.richtung ?? 0) * 2.5, 0, Math.cos(A.richtung ?? 0) * 2.5));
    const dir = ziel.clone().sub(kopfA); dir.y = 0;
    if (dir.lengthSq() < 1e-6) dir.set(Math.sin(A.richtung ?? 0), 0, Math.cos(A.richtung ?? 0));
    dir.normalize();
    const seite = i.seite || 1;
    // rechte Schulter von A (seite = 1): rechts von A, wenn A zu B schaut
    const rechtsA = V(-dir.z, 0, dir.x).multiplyScalar(seite);   // Figur mit Blick +Z: rechte Seite = −X
    const seitlich = i.ots ? i.ots.seitlich : p.seitlich, hoch = i.ots ? i.ots.hoch : p.hoch;
    const pos = kopfA.clone().addScaledVector(dir, -p.hinten * kA).addScaledVector(rechtsA, seitlich * kA).addScaledVector(Y, hoch * kA);
    const fov = p.fov;
    // Bildachse etwas neben B (zu A hin): B rückt ins andere Bilddrittel, A ragt an den Rand
    const zuB = ziel.clone().sub(pos);
    const distB = zuB.length();
    const yawK = Math.atan2(-zuB.x, -zuB.z);
    const tH = Math.tan((fov * GRAD) / 2) * i.aspekt;
    const blick = ziel.clone().addScaledVector(rechtsVon(yawK), -seite * p.versatz * tH * distB);
    const v = blick.clone().sub(pos).normalize();
    const oben = Y.clone().addScaledVector(v, -Y.dot(v)).normalize();
    blick.addScaledVector(oben, -(0.5 - p.bild_y) * 2 * distB * Math.tan((fov * GRAD) / 2));
    return { pos, blick, fov };
  });

// ---------------------------------------------------------------- Bewegungen
// anwenden(m, u, s, lokal): m = {abstand (Faktor), winkel (Grad), hoehe (m), seit (m), fov (Faktor),
// blick_seit (m), blick_hoch (m), roll (Grad), d (Kameraabstand in m)}, u = Fortschritt 0..1
// (geglättet), s = Stärke (1 = normal), lokal = Sekunden seit Beginn der Einstellung.
function bew(name, beschreibung, anwenden, aliase, roh = false) { registriereKameraBewegung({ name, beschreibung, anwenden, aliase, roh }); }
bew('statisch', 'Kamera steht völlig still (folgt aber dem Motiv, außer "folgen": false).', () => {}, ['static', 'keine']);
bew('leicht_ran', 'Kaum merkliches Heranfahren (≈ 6 %) – Standard, wenn keine Bewegung angegeben ist.', (m, u, s) => { m.abstand *= 1 + 0.03 * s - 0.06 * s * u; }, ['standard', 'atmen']);
bew('ranfahren', 'Heranfahren (≈ 25 %): Spannung, Gefühl wird stärker, Hinweis.', (m, u, s) => { m.abstand *= 1 + 0.12 * s - 0.25 * s * u; }, ['push_in', 'heran']);
bew('rausfahren', 'Wegfahren (≈ 30 %): Enthüllung, Einsamkeit, Ende.', (m, u, s) => { m.abstand *= 1 - 0.1 * s + 0.3 * s * u; }, ['pull_out', 'zurueck']);
bew('schnell_ran', 'Ruckartiger Zoom aufs Motiv in den ersten 0.3 s, danach langsam weiter heran (≈ 10 %, damit das Bild nie steht) – Comedy, Schreck.', (m, u, s, l) => { const k = EASING.raus(clamp(l / 0.3)); m.abstand *= (1 + 0.9 * s * (1 - k)) * (1 + 0.03 * s - 0.10 * s * u); m.fov *= 1 + 0.15 * s * (1 - k); }, ['crash_zoom'], true);
bew('fahrt_links', 'Seitliche Kamerafahrt nach links (Motiv bleibt im Bild).', (m, u, s) => { m.seit += -0.35 * s * (u - 0.5) * m.d; }, ['truck_left', 'dolly_left']);
bew('fahrt_rechts', 'Seitliche Kamerafahrt nach rechts.', (m, u, s) => { m.seit += 0.35 * s * (u - 0.5) * m.d; }, ['truck_right', 'dolly_right']);
bew('schwenk_links', 'Schwenk nach links (Kamera dreht sich, Motiv wandert nach rechts).', (m, u, s) => { m.blick_seit += -0.4 * s * (u - 0.5) * m.d; }, ['pan_left']);
bew('schwenk_rechts', 'Schwenk nach rechts.', (m, u, s) => { m.blick_seit += 0.4 * s * (u - 0.5) * m.d; }, ['pan_right']);
bew('kreisen_links', 'Kamera kreist um das Motiv (von oben gesehen im Uhrzeigersinn, ≈ 32°).', (m, u, s) => { m.winkel += -32 * s * (u - 0.5); }, ['orbit_left']);
bew('kreisen_rechts', 'Kamera kreist um das Motiv (gegen den Uhrzeigersinn, ≈ 32°).', (m, u, s) => { m.winkel += 32 * s * (u - 0.5); }, ['orbit_right', 'orbit']);
bew('kran_hoch', 'Kamera steigt nach oben (Überblick, Abschied).', (m, u, s) => { m.hoehe += 0.35 * s * (u - 0.3) * m.d; }, ['crane_up']);
bew('kran_runter', 'Kamera sinkt nach unten (Ankunft, Nähe).', (m, u, s) => { m.hoehe += -0.35 * s * (u - 0.7) * m.d; }, ['crane_down']);
bew('zoom_rein', 'Optischer Zoom hinein (Hintergrund rückt näher).', (m, u, s) => { m.fov *= 1.12 - 0.26 * s * u; }, ['zoom_in']);
bew('zoom_raus', 'Optischer Zoom hinaus.', (m, u, s) => { m.fov *= 0.88 + 0.26 * s * u; }, ['zoom_out']);
bew('kippen', 'Kamera kippt langsam schräg (Dutch Angle: Unsicherheit, Chaos).', (m, u, s) => { m.roll += 9 * s * u; }, ['dutch']);
bew('wackeln', 'Unruhige Handkamera (Gefahr, Erdbeben, Hektik) – kräftiges Wackeln.', (m) => { m.extra_wackeln = Math.max(m.extra_wackeln || 0, 0.9); }, ['handheld', 'shake']);

export const STANDARD_BEWEGUNG = 'leicht_ran';

// ---------------------------------------------------------------- Planung (einmal pro Einstellung)
/** Mittel mehrerer Winkel (Rad); null, wenn sie sich aufheben. */
function winkelMittel(liste, gewichte = null) {
  let sx = 0, sz = 0, sw = 0;
  liste.forEach((a, i) => { const w = gewichte ? gewichte[i] : 1; sx += w * Math.sin(a); sz += w * Math.cos(a); sw += w; });
  const r = Math.hypot(sx, sz) / Math.max(1e-9, sw);
  return r < 0.3 ? null : Math.atan2(sx, sz);
}
/** Anfang einer Einstellung zählt mehr (geschnitten wird meist auf den Beginn einer Handlung). */
const ANFANG_GEWICHTE = [2.0, 1.6, 1.0, 0.7, 0.5];

/** Ziel-Referenzen einer Kamera als Liste (Gruppe) oder einzeln. */
export function zielListe(spec) {
  if (Array.isArray(spec.ziel) && typeof spec.ziel[0] === 'string') return spec.ziel;
  return spec.ziel == null ? [] : [spec.ziel];
}

/**
 * Plant die Richtung einer Preset-Kamera für die ganze Einstellung.
 * ctx: { zielInfo(ref, t), vorne (Rad), grenzen, aspekt,
 *        sichtTest(pos, ziele[{punkt, gewicht}], ausser[], t) → Anteil der verdeckten Zielpunkte 0..1,
 *        vordergrund(kamera {pos, blick, fov}, motivPunkt, ausser[], t) → Anteil des Bilds, den Dinge
 *        VOR dem Motiv bedecken 0..1 }
 * Liefert { yaw, seite, versatz (Grad), geprueft }.
 */
export function planeKamera(spec, e, ctx) {
  const pr = hole('kamera_presets', spec.preset || 'halbtotale');
  const std = pr.standard || {};
  const refs = zielListe(spec);
  const dauer = Math.max(e.bis - e.von, 1e-3);
  const N = spec.folgen === false ? 1 : 5;
  const zeiten = Array.from({ length: N }, (_, k) => (N === 1 ? e.von : e.von + ((k + 0.5) / N) * dauer));
  const vorne = ctx.vorne || 0;

  // ueber_schulter: Seite und Abstand neben der Schulter so wählen, dass B frei zu sehen ist
  if (pr.name === 'ueber_schulter') {
    let A = refs[0], B = spec.ziel2;
    if (refs.length >= 2) { A = refs[0]; B = refs[1]; }
    const seiten = spec.winkel != null ? [spec.winkel >= 0 ? 1 : -1] : [1, -1];
    const nurB = typeof B === 'string' ? [B.split('.')[0]] : [];
    let best = null;
    // Varianten: neben der Schulter (seitlich) und über/unter Kopfhöhe von A (hoch); ist B kleiner,
    // schaut die Kamera eher von oben an Kopf und Schulter vorbei
    const iA0 = ctx.zielInfo(A, zeiten[0]), iB0 = B != null ? ctx.zielInfo(B, zeiten[0]) : null;
    const unterschied = iA0 && iB0 ? anker(iB0, 'kopf').y - anker(iA0, 'kopf').y : 0;
    const varianten = [];
    for (const seitlich of [0.55, 0.7, 0.85, 1.0]) for (const hoch of [0.12, 0.26, -0.04, 0.4, -0.2]) varianten.push({ seitlich, hoch });
    for (const v of varianten) {
      for (const seite of seiten) {
        let verdeckt = 0, vorneWert = 0;
        for (const t of zeiten) {
          const k = grundKamera({ ...spec, ziel: A, ziel2: B }, e, t, ctx, { seite, yaw: 0, ots: v });
          const iB = B != null ? ctx.zielInfo(B, t) : null;
          const iA = ctx.zielInfo(A, t);
          if (iB && iA && ctx.sichtTest) {
            // Kopf von B plus Sicherheitsrand zur Seite von A hin (A bewegt den Kopf beim Blick)
            const kb = anker(iB, iB.art === 'figur' ? 'kopf' : 'mitte');
            const zuA = anker(iA, 'kopf').sub(kb); zuA.y = 0; if (zuA.lengthSq() > 1e-6) zuA.normalize();
            const rand = V(-zuA.z, 0, zuA.x).multiplyScalar(seite * 0.2);
            verdeckt += ctx.sichtTest(k.pos, [{ punkt: kb, gewicht: 2 }, { punkt: kb.clone().add(rand), gewicht: 1 }, { punkt: kb.clone().sub(rand).add(V(0, -0.12, 0)), gewicht: 1 }], nurB, t);
          }
          if (iA) vorneWert += Math.cos(Math.atan2(k.pos.x - iA.punkt.x, k.pos.z - iA.punkt.z) - vorne);
        }
        const wunschHoch = unterschied < -0.25 ? 0.26 : 0.12;
        const score = (verdeckt / zeiten.length) * 6 + (v.seitlich - 0.55) * 0.8 + Math.abs(v.hoch - wunschHoch) * 0.6 - (vorneWert / zeiten.length) * 0.15;
        if (ctx.protokoll) ctx.protokoll.push({ seite, ...v, score: +score.toFixed(3) });
        if (!best || score < best.score - 1e-9) best = { score, seite, ots: v };
      }
      if (best && best.score < 0.25) break;
    }
    if (best.score > 3 && B != null) {
      // keine freie Sicht über die Schulter: saubere Nahaufnahme von B (aus Richtung von A)
      const ersatzSpec = { ...spec, preset: 'nah', ziel: B, ziel2: undefined, winkel: undefined };
      return { ersatz: { spec: ersatzSpec, plan: planeKamera(ersatzSpec, e, ctx) }, yaw: 0, seite: 1, versatz: 0, geprueft: true };
    }
    return { yaw: 0, seite: best.seite, ots: best.ots, versatz: 0, geprueft: true };
  }

  // Grundrichtung aus dem Motiv
  const infos0 = refs.map((r) => ctx.zielInfo(r, zeiten[0])).filter(Boolean);
  let basis = vorne;
  let figur = null;
  if (refs.length >= 2 && infos0.length >= 2) {
    const mitte = Math.floor(zeiten.length / 2);
    const infos = refs.map((r) => ctx.zielInfo(r, zeiten[mitte])).filter(Boolean);
    const a = infos[0].punkt, b = infos[infos.length - 1].punkt;
    const senk = Math.atan2(b.x - a.x, b.z - a.z) + Math.PI / 2;
    const blick = winkelMittel(infos.filter((x) => x.richtung != null).map((x) => x.richtung));
    const wert = (w) => (blick != null ? Math.cos(w - blick) : 0) + 0.35 * Math.cos(w - vorne);
    basis = wert(senk) >= wert(senk + Math.PI) ? senk : senk + Math.PI;
  } else if (infos0.length === 1) {
    const i0 = infos0[0];
    if (i0.art === 'figur' || i0.art === 'figurteil') {
      figur = i0;
      const proben = zeiten.map((t) => ctx.zielInfo(refs[0], t)).filter(Boolean);
      const p0 = proben[0].punkt, p1 = proben[proben.length - 1].punkt;
      const weg = Math.hypot(p1.x - p0.x, p1.z - p0.z);
      if (weg > 0.6) basis = Math.atan2(p1.x - p0.x, p1.z - p0.z);     // Kamera vor der laufenden Figur
      else basis = winkelMittel(proben.map((x) => x.richtung ?? 0), proben.length === ANFANG_GEWICHTE.length ? ANFANG_GEWICHTE : null) ?? (i0.richtung ?? vorne);
    } else if (i0.art === 'requisit' || i0.art === 'spot') basis = i0.richtung ?? vorne;
    else basis = vorne;
  }

  // Standardwinkel: zur Vorderseite des Orts hin (Hintergrund = Ort statt leerer Raum)
  let w = spec.winkel;
  if (w == null) {
    const ww = std.winkel ?? 0;
    w = Math.cos(basis + ww * GRAD - vorne) >= Math.cos(basis - ww * GRAD - vorne) ? ww : -ww;
  }
  const ohneSuche = spec.freie_sicht === false || !ctx.sichtTest;
  const kandidaten = ohneSuche ? [0] : [0, 15, -15, 30, -30, 45, -45, 60, -60, 80, -80, 100, -100, 125, -125, 150, -150, 180];
  const ausser = refs.filter((r) => typeof r === 'string').map((r) => r.split('.')[0]);
  let best = null;
  for (const d of kandidaten) {
    const yaw = basis + (w + d) * GRAD;
    let score = Math.abs(d) / 180 * 0.5;
    let verdeckt = 0, kurz = 0, ruecken = 0, vorder = 0;
    for (const t of zeiten) {
      const k = grundKamera(spec, e, t, ctx, { yaw });
      if (k.verkuerzt != null) kurz = Math.max(kurz, 1 - k.verkuerzt);
      const ziele = [];
      for (const r of refs) {
        const info = ctx.zielInfo(r, t);
        if (!info) continue;
        if (info.art === 'figur') {
          ziele.push({ punkt: anker(info, 'kopf'), gewicht: 2 }, { punkt: anker(info, 'mitte'), gewicht: 1 });
          if (std.gesicht && info.haltung !== 'liegen' && info.richtung != null) {
            // Gesicht: bis 30° neben der Blickrichtung perfekt, bis 100° immer schlechter, dahinter Rücken
            const blickZurKamera = Math.atan2(k.pos.x - info.punkt.x, k.pos.z - info.punkt.z);
            const w = Math.abs(normW(blickZurKamera - info.richtung)) / GRAD;
            ruecken += (Math.max(0, Math.min(w, 100) - 30) / 70 * 2 + (w > 100 ? 2 : 0)) / zeiten.length;
          }
        } else ziele.push({ punkt: anker(info, 'mitte'), gewicht: 2 });
      }
      if (ziele.length) {
        verdeckt += ctx.sichtTest ? ctx.sichtTest(k.pos, ziele, ausser, t) / zeiten.length : 0;
        // Vordergrund: was steht zwischen Kamera und Motiv im Bild (andere Figuren, Möbel, Lampen)?
        if (ctx.vordergrund && (zeiten.length < 3 || t === zeiten[0] || t === zeiten[zeiten.length - 1] || t === zeiten[Math.floor(zeiten.length / 2)])) {
          vorder = Math.max(vorder, ctx.vordergrund(k, ziele[0].punkt, ausser, t));
        }
      }
    }
    score += verdeckt * 6 + Math.max(0, vorder - 0.15) * 4 + Math.max(0, kurz - 0.3) * 4 + ruecken / Math.max(1, refs.length);
    if (ctx.protokoll) ctx.protokoll.push({ d, score: +score.toFixed(3), verdeckt: +verdeckt.toFixed(2), vorder: +vorder.toFixed(2), kurz: +kurz.toFixed(2), ruecken: +ruecken.toFixed(2) });
    if (!best || score < best.score - 1e-9) best = { score, yaw, d };
    if (best.score < 0.05) break;
  }
  // Keine brauchbare Einzeleinstellung (eine andere Figur steht im Weg): Zweier-Einstellung mit ihr
  if (!ohneSuche && best.score > 2.5 && refs.length === 1 && figur && ctx.figurenIds) {
    const tm = zeiten[Math.floor(zeiten.length / 2)];
    const ich = ctx.zielInfo(refs[0], tm);
    let naechste = null;
    for (const id of ctx.figurenIds) {
      if (id === ausser[0]) continue;
      const o = ctx.zielInfo(id, tm);
      if (!o || o.sichtbar === false || !ich) continue;
      const d = Math.hypot(o.punkt.x - ich.punkt.x, o.punkt.z - ich.punkt.z);
      if (d < 3 && (!naechste || d < naechste.d)) naechste = { id, d };
    }
    if (naechste) {
      const ersatzSpec = { ...spec, ziel: [ausser[0], naechste.id], winkel: spec.winkel };
      const ersatzPlan = planeKamera(ersatzSpec, e, { ...ctx, protokoll: null });
      if (ctx.protokoll) ctx.protokoll.push({ ersatz: `Zweier mit ${naechste.id}` });
      return { ersatz: { spec: ersatzSpec, plan: ersatzPlan }, yaw: best.yaw, seite: 1, versatz: best.d, geprueft: true };
    }
  }
  return { yaw: best.yaw, seite: 1, versatz: best.d, geprueft: !ohneSuche, figur: figur ? figur.id : null };
}

// ---------------------------------------------------------------- Berechnung pro Bild
function presetParameter(spec, pr) {
  const p = { ...(pr.standard || {}) };
  if (spec.fov != null) p.fov = spec.fov;
  if (spec.bild_y != null) p.bild_y = spec.bild_y;
  return p;
}

/**
 * Kamera ohne Bewegung und Wackeln (aber mit Raumgrenzen) – für die Planung und als Basis.
 * plan = { yaw, seite } aus planeKamera.
 */
export function grundKamera(spec, e, t, ctx, plan, m = null) {
  // Ersatz-Planung (über die Schulter → Nahaufnahme → Zweier) ggf. mehrfach auflösen
  while (plan && plan.ersatz) { spec = { ...plan.ersatz.spec, bewegung: spec.bewegung }; plan = plan.ersatz.plan; }
  const tZiel = spec.folgen === false ? e.von : t;
  const zielPunkt = (v) => {
    if (Array.isArray(v) && typeof v[0] === 'number') return V(...v);
    const i = ctx.zielInfo(v, tZiel);
    return i ? anker(i, i.art === 'figur' ? 'kopf' : 'mitte') : V(0, 1, 0);
  };
  let pos, blick, fov;
  if (spec.pos) {
    const dauer = Math.max(e.bis - e.von, 1e-3);
    const u = (EASING[spec.easing || 'reinraus'] || EASING.reinraus)(clamp((t - e.von) / dauer));
    const p0 = V(...spec.pos), p1 = spec.pos_ende ? V(...spec.pos_ende) : p0;
    const b0 = zielPunkt(spec.blick), b1 = spec.blick_ende != null ? zielPunkt(spec.blick_ende) : b0;
    pos = p0.clone().lerp(p1, u); blick = b0.clone().lerp(b1, u); fov = spec.fov ?? 45;
  } else if (spec.ansicht || (spec.preset === 'totale' && spec.ziel == null && ctx.ansicht && ctx.ansicht('totale', true))) {
    const a = ctx.ansicht(spec.ansicht || 'totale');
    pos = V(...a.pos); blick = V(...a.blick); fov = spec.fov ?? a.fov ?? 45;
  } else {
    const pr = hole('kamera_presets', spec.preset || 'halbtotale');
    const p = presetParameter(spec, pr);
    const refs = zielListe(spec);
    let info = null, gruppe = null, ziel2 = null;
    if (pr.name === 'ueber_schulter') {
      const A = refs[0], B = refs.length >= 2 ? refs[1] : spec.ziel2;
      info = ctx.zielInfo(A, tZiel);
      ziel2 = B != null ? ctx.zielInfo(B, tZiel) : null;
    } else if (refs.length >= 2) {
      const infos = refs.map((r) => ctx.zielInfo(r, tZiel)).filter(Boolean);
      if (infos.length >= 2) gruppe = { infos }; else info = infos[0] || null;
    } else info = refs.length ? ctx.zielInfo(refs[0], tZiel) : null;
    if (!info && !gruppe) {
      // kein Ziel (z. B. „totale“ ohne Ansicht im Ort): alle Figuren oder Ortsmitte
      const alle = (ctx.figurenIds || []).map((id) => ctx.zielInfo(id, tZiel)).filter(Boolean);
      if (alle.length >= 2) gruppe = { infos: alle };
      else info = alle[0] || { art: 'punkt', punkt: V(0, 0, 0), mitte: V(0, 1, 0), kopf: V(0, 1.6, 0), richtung: 0, groesse: 2 };
    }
    const arg = { ziel: info, ziel2, gruppe, p, aspekt: ctx.aspekt, yaw: plan ? plan.yaw : 0, seite: plan ? plan.seite : 1, ots: plan ? plan.ots : null };
    const r = pr.berechne ? pr.berechne(arg) : standardBerechnung(arg);
    pos = r.pos; blick = r.blick; fov = r.fov;
  }

  // Bewegung (falls übergeben) vor den Raumgrenzen anwenden
  let rechts = rechtsVon(Math.atan2(pos.x - blick.x, pos.z - blick.z));
  if (m) {
    const v = pos.clone().sub(blick);
    if (m.winkel) v.applyAxisAngle(Y, m.winkel * GRAD);
    v.multiplyScalar(m.abstand);
    pos = blick.clone().add(v);
    pos.y += m.hoehe;
    const yawK = Math.atan2(v.x, v.z);
    rechts = rechtsVon(yawK);
    pos.addScaledVector(rechts, m.seit);
    blick.addScaledVector(rechts, m.blick_seit); blick.y += m.blick_hoch;
    fov *= m.fov;
  }
  fov = clamp(fov, 8, 110);

  // Raumgrenzen (Innenräume): Kamera in den Raum holen, Bildwinkel ausgleichen
  let verkuerzt = null;
  if (ctx.grenzen) {
    const g = ctx.grenzen;
    const innen = (p) => p.x >= g.min[0] && p.x <= g.max[0] && p.y >= g.min[1] && p.y <= g.max[1] && p.z >= g.min[2] && p.z <= g.max[2];
    if (!innen(pos)) {
      const d0 = pos.distanceTo(blick);
      let lo = 0, hi = 1;
      const q = V();
      if (innen(blick)) {
        for (let i = 0; i < 24; i++) { const mid = (lo + hi) / 2; q.copy(blick).lerp(pos, mid); if (innen(q)) lo = mid; else hi = mid; }
        pos = blick.clone().lerp(pos, lo * 0.98);   // (nicht pos.copy(blick).lerp(pos) – das wäre blick)
      } else {
        pos = V(clamp(pos.x, g.min[0], g.max[0]), clamp(pos.y, g.min[1], g.max[1]), clamp(pos.z, g.min[2], g.max[2]));
      }
      const d1 = Math.max(pos.distanceTo(blick), 0.05);
      verkuerzt = d1 / d0;
      fov = clamp((2 * Math.atan(Math.tan((fov * GRAD) / 2) * (d0 / d1))) / GRAD, 8, 88);
    }
  }
  return { pos, blick, fov, rechts, verkuerzt };
}

/**
 * Kamera einer Einstellung zur Zeit t.
 * spec: normalisierte Kamera (pruefen.js), e: {nr, von, bis}, ctx: {
 *   zielInfo(ref, zeit) → {art, punkt, kopf?, augen?, mitte?, richtung, skala?, kopfSkala?, groesse?, haltung?},
 *   ansicht(name, optional) → {pos, blick, fov}, grenzen: {min, max}|null, aspekt, seed, figurenIds },
 * plan: Ergebnis von planeKamera (für Presets).
 * Liefert {pos, blick, fov, roll, fokus}.
 */
export function kameraBei(spec, e, t, ctx, plan = null) {
  const dauer = Math.max(e.bis - e.von, 1e-3);
  const lokal = clamp(t - e.von, 0, dauer + 1);
  const ez = EASING[spec.easing || 'reinraus'] || EASING.reinraus;
  const u = ez(clamp(lokal / dauer));
  // Grundabstand für Bewegungen, die in Metern wirken
  const basis = grundKamera(spec, e, t, ctx, plan);
  const m = { abstand: spec.abstand ?? 1, winkel: 0, hoehe: spec.hoehe ?? 0, seit: 0, fov: 1, blick_seit: 0, blick_hoch: 0, roll: 0, d: basis.pos.distanceTo(basis.blick) * (spec.abstand ?? 1) };
  const bw = hole('kamera_bewegungen', spec.bewegung || STANDARD_BEWEGUNG);
  if (bw) bw.anwenden(m, u, spec.staerke ?? 1, lokal);
  const k = grundKamera(spec, e, t, ctx, plan, m);
  const { pos, blick } = k;
  let { fov } = k;

  // Handkamera
  const w = Math.max(spec.wackeln ?? 0, m.extra_wackeln || 0);
  let roll = m.roll;
  if (w > 0) {
    const s = hash32(`kamera|${ctx.seed}|${e.nr}`);
    const n = [0, 1, 2, 3, 4].map((i) => rauschen(`${s}:${i}`));
    const tt = t * (0.9 + 1.6 * w);
    const dist = pos.distanceTo(blick);
    pos.add(V(n[0](tt) * 0.025 * w, n[1](tt) * 0.02 * w, n[2](tt) * 0.025 * w));
    blick.addScaledVector(k.rechts, n[3](tt * 1.3) * 0.03 * w * dist).add(V(0, n[4](tt * 1.1) * 0.02 * w * dist, 0));
    roll += n[2](tt * 0.7) * 1.2 * w;
  }
  fov = clamp(fov, 8, 110);
  return { pos, blick, fov, roll, fokus: pos.distanceTo(blick) };
}

/** Kamera-Objekt setzen. */
export function setzeKamera(cam, k) {
  cam.position.copy(k.pos);
  cam.up.set(0, 1, 0);
  cam.lookAt(k.blick);
  if (k.roll) cam.rotateZ(k.roll * GRAD);
  if (cam.fov !== k.fov) { cam.fov = k.fov; cam.updateProjectionMatrix(); }
  cam.updateMatrixWorld();
}
