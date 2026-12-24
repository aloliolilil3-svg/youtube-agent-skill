// Einstieg im Browser (seite.html). render.cjs ruft window.__anim.* über Playwright auf.
import * as THREE from 'three';
import './kern.js';
import { Welt } from './welt.js';
import { Film } from './drehbuch.js';
import { ladeSchriften } from './texte.js';

const anim = {
  welt: null,
  film: null,
  qualitaet: 0.95,

  /** Lädt Erweiterungen, Schriften, baut Welt und Film. o: {plan, breite, hoehe, msaa, schatten, erweiterungen[], qualitaet} */
  async laden(o) {
    for (const url of o.erweiterungen || []) await import(url);
    await ladeSchriften('/node_modules/@fontsource/');
    const welt = new Welt({ breite: o.breite, hoehe: o.hoehe, msaa: o.msaa ?? 4, schatten: o.schatten ?? 2048, tonemapping: o.tonemapping || 'aces' });
    document.body.appendChild(welt.canvas);
    const film = new Film(o.plan, welt);
    film.aufbauen(!!o.probebau);
    this.welt = welt;
    this.film = film;
    this.qualitaet = o.qualitaet ?? 0.95;
    // Aufwärmen: das erste Bild einmal zeichnen (Shader, Texturen) – ändert keine späteren Bilder
    if (o.aufwaermen !== false && o.plan.einstellungen.length) film.renderAt(o.plan.einstellungen[0].von + 0.001);
    const gl = welt.renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    return { renderer: dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'unbekannt', three: THREE.REVISION };
  },

  /** Ein Bild zur Zeit t zeichnen und als JPEG/PNG an url schicken (POST). */
  async bild(t, url, typ = 'image/jpeg') {
    this.film.renderAt(t);
    if (this.welt.renderer.getContext().isContextLost()) throw new Error('Grafik verloren (WebGL-Kontext weg)');   // render.cjs startet dann den Browser neu
    const blob = await new Promise((r) => this.welt.canvas.toBlob(r, typ, this.qualitaet));
    const antwort = await fetch(url, { method: 'POST', body: blob });
    if (!antwort.ok) throw new Error(`Bild konnte nicht übertragen werden (${antwort.status})`);
    return blob.size;
  },

  /** Ein Bild zur Zeit t als PNG-Daten-URL (für Tests: Determinismus Bild für Bild). */
  png(t) {
    this.film.renderAt(t);
    return this.welt.canvas.toDataURL('image/png');
  },

  /** Kontaktbogen: je ein Bild pro Eintrag {t, text}; Spalten, Zellgröße; Ergebnis als JPEG an url. */
  async blatt(eintraege, url, spalten = 6, zellB = 270) {
    const zellH = Math.round((zellB * this.welt.hoehe) / this.welt.breite);
    const zeilen = Math.ceil(eintraege.length / spalten);
    const rand = 6;
    const c = document.createElement('canvas');
    c.width = spalten * zellB + (spalten + 1) * rand;
    c.height = zeilen * zellH + (zeilen + 1) * rand;
    const x = c.getContext('2d');
    x.fillStyle = '#7f7f7f'; x.fillRect(0, 0, c.width, c.height);
    for (let i = 0; i < eintraege.length; i++) {
      const e = eintraege[i];
      this.film.renderAt(e.t);
      const px = rand + (i % spalten) * (zellB + rand), py = rand + Math.floor(i / spalten) * (zellH + rand);
      x.drawImage(this.welt.canvas, px, py, zellB, zellH);
      x.font = '600 15px "Fredoka", sans-serif';
      const zeilenText = String(e.text).split('\n');
      const w = Math.max(...zeilenText.map((z) => x.measureText(z).width)) + 12;
      x.fillStyle = 'rgba(0,0,0,0.62)'; x.fillRect(px, py, w, 6 + 18 * zeilenText.length);
      x.fillStyle = '#ffe24a'; x.textBaseline = 'top';
      zeilenText.forEach((z, k) => x.fillText(z, px + 6, py + 4 + 18 * k));
    }
    const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.9));
    const antwort = await fetch(url, { method: 'POST', body: blob });
    if (!antwort.ok) throw new Error(`Kontaktbogen konnte nicht übertragen werden (${antwort.status})`);
    return { breite: c.width, hoehe: c.height };
  },
};

window.__anim = anim;
window.__bereit = true;
