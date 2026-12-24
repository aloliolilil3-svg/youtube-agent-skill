// Texte in der Welt (Schilder, Bildschirme, Plakate): Canvas-Text in einer OFL-Schrift
// (aus node_modules/@fontsource, vom Render-Server ausgeliefert) als Textur.

import * as THREE from 'three';
import { hex } from './farben.js';

export const SCHRIFTEN = {
  fredoka: { familie: 'Fredoka', dateien: [['400', 'fredoka/files/fredoka-latin-400-normal.woff2'], ['600', 'fredoka/files/fredoka-latin-600-normal.woff2'], ['700', 'fredoka/files/fredoka-latin-700-normal.woff2']], gewicht: '700' },
  lilita: { familie: 'Lilita One', dateien: [['400', 'lilita-one/files/lilita-one-latin-400-normal.woff2']], gewicht: '400' },
  hand: { familie: 'Patrick Hand', dateien: [['400', 'patrick-hand/files/patrick-hand-latin-400-normal.woff2']], gewicht: '400' },
};

let geladen = false;
/** Lädt alle Schriften (einmal, vor dem ersten Bild). basis = URL zu node_modules/@fontsource/. */
export async function ladeSchriften(basis = '/node_modules/@fontsource/') {
  if (geladen) return;
  const alle = [];
  for (const s of Object.values(SCHRIFTEN)) {
    for (const [gewicht, datei] of s.dateien) {
      const ff = new FontFace(s.familie, `url(${basis}${datei})`, { weight: gewicht });
      alle.push(ff.load().then((f) => document.fonts.add(f)));
    }
  }
  await Promise.all(alle);
  geladen = true;
}

/**
 * Zeichnet Text passend in ein Canvas (Zeilenumbruch, größtmögliche Schrift).
 * o: { text, schrift ('fredoka'|'lilita'|'hand'), farbe, hintergrund (null = transparent),
 *      rand (Rahmenfarbe), kontur (Umrissfarbe der Schrift), breite, hoehe (px), polster (0..0.4),
 *      zeilen_max, ausrichtung ('mitte'|'links'), radius (Ecken des Hintergrunds, px) }
 */
export function zeichneText(c, o) {
  const b = o.breite || 1024, h = o.hoehe || 512;
  c.width = b; c.height = h;
  const x = c.getContext('2d');
  x.clearRect(0, 0, b, h);
  if (o.hintergrund) {
    x.fillStyle = hex(o.hintergrund);
    const r = o.radius ?? Math.min(b, h) * 0.08;
    x.beginPath(); x.roundRect(0, 0, b, h, r); x.fill();
    if (o.rand) { x.strokeStyle = hex(o.rand); x.lineWidth = Math.min(b, h) * 0.05; x.beginPath(); x.roundRect(x.lineWidth / 2, x.lineWidth / 2, b - x.lineWidth, h - x.lineWidth, r); x.stroke(); }
  }
  const s = SCHRIFTEN[o.schrift] || SCHRIFTEN.fredoka;
  const pol = (o.polster ?? 0.1) * Math.min(b, h);
  const maxB = b - 2 * pol, maxH = h - 2 * pol;
  const worte = String(o.text || '').split(/\s+/).filter(Boolean);
  const zeilenMax = o.zeilen_max || 4;
  let best = null;
  for (let gr = Math.floor(maxH); gr >= 10; gr = Math.floor(gr * 0.92)) {
    x.font = `${s.gewicht} ${gr}px "${s.familie}"`;
    const zeilen = [];
    let z = '';
    let ok = true;
    for (const w of worte) {
      const probe = z ? z + ' ' + w : w;
      if (x.measureText(probe).width <= maxB) z = probe;
      else {
        if (!z) { ok = false; break; }
        zeilen.push(z); z = w;
        if (x.measureText(w).width > maxB) { ok = false; break; }
      }
    }
    if (z) zeilen.push(z);
    if (!ok || zeilen.length > zeilenMax) continue;
    const lh = gr * 1.12;
    if (zeilen.length * lh <= maxH) { best = { gr, zeilen, lh }; break; }
  }
  if (!best) best = { gr: 10, zeilen: [worte.join(' ')], lh: 11 };
  x.font = `${s.gewicht} ${best.gr}px "${s.familie}"`;
  x.textBaseline = 'middle';
  x.textAlign = o.ausrichtung === 'links' ? 'left' : 'center';
  const gesamt = best.zeilen.length * best.lh;
  const x0 = o.ausrichtung === 'links' ? pol : b / 2;
  best.zeilen.forEach((z, i) => {
    const y = h / 2 - gesamt / 2 + best.lh * (i + 0.5) + best.gr * 0.04;
    if (o.kontur) { x.lineJoin = 'round'; x.strokeStyle = hex(o.kontur); x.lineWidth = best.gr * 0.16; x.strokeText(z, x0, y); }
    x.fillStyle = hex(o.farbe || '#1d1d22');
    x.fillText(z, x0, y);
  });
  return c;
}

/** Text-Textur (CanvasTexture, sRGB). */
export function textTextur(o) {
  const c = document.createElement('canvas');
  zeichneText(c, o);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
