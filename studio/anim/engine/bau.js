// Bau-Helfer für Orte, Requisiten, Figuren und Effekte: Materialien (gecacht), Klötze mit
// runden Kanten, Zylinder, Kugeln, prozedurale Texturen (Holz, Ziegel, Tapete …).
// Nur im Browser aufrufen (Canvas/WebGL) – der Import selbst ist DOM-frei.

import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { hex, hellig } from './farben.js';
import { zufall, hash32 } from './zeit.js';

const geoCache = new Map();
const matCache = new Map();
const texCache = new Map();

/** Farbe (Name/Hex) → THREE.Color (Arbeitsfarbraum linear, aus sRGB umgerechnet). */
export function farbe(w) { return new THREE.Color(hex(w)); }

/**
 * Material (gecacht). opts: rau (Rauheit 0..1, Standard 0.75), metall, glanz (0..1 → weniger rau),
 * leuchten (Emission 0..∞), leucht_farbe, map, transparent, deckkraft, seite ('vorne'|'hinten'|'beide'),
 * flach (flatShading), nebel (false = ignoriert Nebel), tonemap (false für Himmel/Overlays).
 */
export function material(f, opts = {}) {
  const key = JSON.stringify([hex(f), opts.rau, opts.metall, opts.glanz, opts.leuchten, opts.leucht_farbe, opts.map ? opts.map.uuid : null, opts.transparent, opts.deckkraft, opts.seite, opts.flach, opts.nebel, opts.alphaTest, opts.eigen]);
  if (!opts.eigen && matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({
    color: farbe(f),
    roughness: opts.rau ?? (opts.glanz != null ? 1 - opts.glanz : 0.75),
    metalness: opts.metall ?? 0,
    map: opts.map || null,
    transparent: !!opts.transparent || opts.deckkraft != null,
    opacity: opts.deckkraft ?? 1,
    side: opts.seite === 'hinten' ? THREE.BackSide : opts.seite === 'beide' ? THREE.DoubleSide : THREE.FrontSide,
    flatShading: !!opts.flach,
    fog: opts.nebel !== false,
    alphaTest: opts.alphaTest ?? 0,
  });
  if (opts.leuchten) {
    m.emissive = farbe(opts.leucht_farbe || f);
    m.emissiveIntensity = opts.leuchten;
  }
  if (!opts.eigen) matCache.set(key, m);
  return m;
}

function geo(key, fn) {
  if (!geoCache.has(key)) geoCache.set(key, fn());
  return geoCache.get(key);
}

function netz(g, m, opts = {}) {
  const mesh = new THREE.Mesh(g, m);
  mesh.castShadow = opts.schatten !== false;
  mesh.receiveShadow = opts.empfaengt !== false;
  if (opts.pos) mesh.position.set(...opts.pos);
  if (opts.rot) mesh.rotation.set(...opts.rot);
  if (opts.name) mesh.name = opts.name;
  return mesh;
}

/** Klotz b×h×t (Meter), Mitte bei pos. opts.rund = Kantenradius (0 = scharfe Kanten). */
export function kiste(b, h, t, f, opts = {}) {
  const r = opts.rund ?? 0;
  const g = r > 0
    ? geo(`rb|${b}|${h}|${t}|${r}`, () => new RoundedBoxGeometry(b, h, t, 3, Math.min(r, b / 2, h / 2, t / 2)))
    : geo(`b|${b}|${h}|${t}`, () => new THREE.BoxGeometry(b, h, t));
  return netz(g, opts.material || material(f, opts), opts);
}

/** Klotz, der mit der Unterseite auf y steht: pos = [x, y_unten, z]. */
export function klotz(b, h, t, f, pos = [0, 0, 0], opts = {}) {
  return kiste(b, h, t, f, { ...opts, pos: [pos[0], pos[1] + h / 2, pos[2]] });
}

export function zylinder(rOben, rUnten, h, f, opts = {}) {
  const seg = opts.segmente ?? 20;
  const g = geo(`zy|${rOben}|${rUnten}|${h}|${seg}`, () => new THREE.CylinderGeometry(rOben, rUnten, h, seg));
  return netz(g, opts.material || material(f, opts), opts);
}

export function kugel(r, f, opts = {}) {
  const d = opts.detail ?? 1;
  const g = opts.ikosaeder !== false
    ? geo(`ik|${r}|${d}`, () => new THREE.IcosahedronGeometry(r, d))
    : geo(`ku|${r}`, () => new THREE.SphereGeometry(r, 24, 16));
  return netz(g, opts.material || material(f, { flach: opts.ikosaeder !== false && opts.flach !== false, ...opts }), opts);
}

export function ebene(b, h, f, opts = {}) {
  const g = geo(`pl|${b}|${h}`, () => new THREE.PlaneGeometry(b, h));
  return netz(g, opts.material || material(f, opts), { schatten: false, ...opts });
}

export function torus(r, dicke, f, opts = {}) {
  const g = geo(`to|${r}|${dicke}`, () => new THREE.TorusGeometry(r, dicke, 10, 28));
  return netz(g, opts.material || material(f, opts), opts);
}

/** Satteldach (Prisma) b (quer) × t (tief) × h, Unterkante bei y=0. */
export function dach(b, t, h, f, opts = {}) {
  const g = geo(`dach|${b}|${t}|${h}|${opts.ueberstand ?? 0}`, () => {
    const s = new THREE.Shape();
    s.moveTo(-b / 2, 0); s.lineTo(b / 2, 0); s.lineTo(0, h); s.lineTo(-b / 2, 0);
    const e = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false });
    e.translate(0, 0, -t / 2);
    return e;
  });
  return netz(g, opts.material || material(f, { rau: 0.85, ...opts }), opts);
}

export function gruppe(...kinder) {
  const g = new THREE.Group();
  for (const k of kinder.flat()) if (k) g.add(k);
  return g;
}

/** Schatten an/aus für ein ganzes Objekt. */
export function schatten(obj, werfen = true, empfangen = true) {
  obj.traverse((o) => { if (o.isMesh) { o.castShadow = werfen; o.receiveShadow = empfangen; } });
  return obj;
}

// ---------------------------------------------------------------- Texturen
/** Canvas-Textur (gecacht über schluessel). zeichne(ctx2d, b, h, rng). */
export function canvasTextur(schluessel, b, h, zeichne, opts = {}) {
  if (schluessel && texCache.has(schluessel)) return texCache.get(schluessel);
  const c = document.createElement('canvas');
  c.width = b; c.height = h;
  const x = c.getContext('2d');
  zeichne(x, b, h, zufall(hash32(schluessel || 'tex')));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (opts.wiederholen) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...opts.wiederholen); }
  if (schluessel) texCache.set(schluessel, t);
  return t;
}

function wiederhol(t, w) {
  if (!w) return t;
  const k = t.clone();
  k.wrapS = k.wrapT = THREE.RepeatWrapping;
  k.repeat.set(w[0], w[1]);
  k.needsUpdate = true;
  return k;
}

/** Prozedurale Texturen. Alle deterministisch (Seed aus dem Schlüssel). */
export const TEXTUREN = {
  holz(f = '#b9834f', w) {
    return wiederhol(canvasTextur(`holz|${f}`, 512, 512, (x, b, h, r) => {
      const dielen = 6;
      for (let i = 0; i < dielen; i++) {
        x.fillStyle = hellig(f, (r() - 0.5) * 0.18);
        x.fillRect(0, (i * h) / dielen, b, h / dielen);
        x.globalAlpha = 0.12;
        for (let j = 0; j < 14; j++) {
          x.strokeStyle = hellig(f, -0.35);
          x.lineWidth = 1 + r() * 2;
          const y = (i * h) / dielen + r() * (h / dielen);
          x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(b * 0.3, y + (r() - 0.5) * 8, b * 0.6, y + (r() - 0.5) * 8, b, y + (r() - 0.5) * 6); x.stroke();
        }
        x.globalAlpha = 1;
        x.fillStyle = hellig(f, -0.45);
        x.fillRect(0, (i * h) / dielen, b, 3);
        const fuge = r() * b;
        x.fillRect(fuge, (i * h) / dielen, 3, h / dielen);
      }
    }), w);
  },
  ziegel(f = '#b5523b', w) {
    return wiederhol(canvasTextur(`ziegel|${f}`, 512, 512, (x, b, h, r) => {
      x.fillStyle = '#d9cfc0'; x.fillRect(0, 0, b, h);
      const rh = h / 8, rb = b / 4;
      for (let row = 0; row < 8; row++) {
        for (let col = -1; col < 5; col++) {
          const off = row % 2 ? rb / 2 : 0;
          x.fillStyle = hellig(f, (r() - 0.5) * 0.25);
          x.fillRect(col * rb + off + 3, row * rh + 3, rb - 6, rh - 6);
        }
      }
    }), w);
  },
  tapete(f = '#e9d9b8', muster = 'streifen', w) {
    return wiederhol(canvasTextur(`tapete|${f}|${muster}`, 512, 512, (x, b, h) => {
      x.fillStyle = f; x.fillRect(0, 0, b, h);
      x.fillStyle = hellig(f, -0.08);
      if (muster === 'streifen') { for (let i = 0; i < 8; i++) x.fillRect(i * 64, 0, 26, h); }
      else if (muster === 'punkte') { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.beginPath(); x.arc(i * 64 + (j % 2) * 32 + 16, j * 64 + 32, 7, 0, 7); x.fill(); } }
      else if (muster === 'karo') { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) x.fillRect(i * 64, j * 64, 64, 64); }
    }), w);
  },
  fliesen(f = '#e8e4da', w) {
    return wiederhol(canvasTextur(`fliesen|${f}`, 512, 512, (x, b, h, r) => {
      x.fillStyle = hellig(f, -0.25); x.fillRect(0, 0, b, h);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = hellig(f, (r() - 0.5) * 0.06); x.fillRect(i * 128 + 3, j * 128 + 3, 122, 122); }
    }), w);
  },
  gras(f = '#5fae3e', w) {
    return wiederhol(canvasTextur(`gras|${f}`, 512, 512, (x, b, h, r) => {
      x.fillStyle = f; x.fillRect(0, 0, b, h);
      for (let i = 0; i < 2600; i++) {
        x.fillStyle = hellig(f, (r() - 0.5) * 0.22);
        x.fillRect(r() * b, r() * h, 2 + r() * 4, 2 + r() * 4);
      }
    }), w);
  },
  asphalt(f = '#45484f', w) {
    return wiederhol(canvasTextur(`asphalt|${f}`, 512, 512, (x, b, h, r) => {
      x.fillStyle = f; x.fillRect(0, 0, b, h);
      for (let i = 0; i < 5000; i++) { x.fillStyle = hellig(f, (r() - 0.5) * 0.25); x.fillRect(r() * b, r() * h, 2, 2); }
    }), w);
  },
  platten(f = '#c4c6c9', w) {
    return wiederhol(canvasTextur(`platten|${f}`, 512, 512, (x, b, h, r) => {
      x.fillStyle = hellig(f, -0.2); x.fillRect(0, 0, b, h);
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { x.fillStyle = hellig(f, (r() - 0.5) * 0.08); x.fillRect(i * 256 + 4, j * 256 + 4, 248, 248); }
    }), w);
  },
  verkleidung(f = '#e8c25a', w) {
    return wiederhol(canvasTextur(`verkleidung|${f}`, 256, 256, (x, b, h) => {
      x.fillStyle = f; x.fillRect(0, 0, b, h);
      for (let i = 0; i < 8; i++) { x.fillStyle = hellig(f, -0.12); x.fillRect(0, i * 32 + 27, b, 5); x.fillStyle = hellig(f, 0.06); x.fillRect(0, i * 32, b, 4); }
    }), w);
  },
  teppich(f = '#c0504d', f2 = '#f3d9a4', w) {
    return wiederhol(canvasTextur(`teppich|${f}|${f2}`, 512, 512, (x, b, h) => {
      x.fillStyle = f; x.fillRect(0, 0, b, h);
      x.strokeStyle = f2; x.lineWidth = 18; x.strokeRect(30, 30, b - 60, h - 60);
      x.lineWidth = 6; x.strokeRect(70, 70, b - 140, h - 140);
      x.fillStyle = f2; x.beginPath(); x.moveTo(b / 2, h / 2 - 90); x.lineTo(b / 2 + 90, h / 2); x.lineTo(b / 2, h / 2 + 90); x.lineTo(b / 2 - 90, h / 2); x.closePath(); x.fill();
    }), w);
  },
};

export { THREE };
