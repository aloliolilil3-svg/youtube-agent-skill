// Werkzeug für eigene Körper (Tiere, Möbel-Haustiere): Symbole über dem Kopf (Zzz, Herzen, „!“ …)
// wie beim Menschen, Anker, Maße. Registriert selbst nichts. Nur die Bau-Funktionen fassen
// Canvas/WebGL an (im Browser), der Import ist DOM-frei.

const PI = Math.PI;
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);

// ---------------------------------------------------------------- Symbole über dem Kopf
const SYMBOL_TEX = {};
function symbolTextur(THREE, name) {
  if (SYMBOL_TEX[name]) return SYMBOL_TEX[name];
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d');
  x.lineJoin = 'round'; x.lineCap = 'round';
  const zeichen = (z, f, rand) => {
    x.font = '700 210px "Fredoka", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.lineWidth = 26; x.strokeStyle = rand; x.strokeText(z, 128, 136); x.fillStyle = f; x.fillText(z, 128, 136);
  };
  if (name === 'zzz') zeichen('Z', '#bfe3ff', '#2a5aa8');
  else if (name === 'fragezeichen') zeichen('?', '#ffd84a', '#8a5a00');
  else if (name === 'ausrufezeichen') zeichen('!', '#ff4a3d', '#7a1010');
  else if (name === 'herz') {
    x.fillStyle = '#ff3d6e'; x.strokeStyle = '#8a1030'; x.lineWidth = 14;
    x.beginPath(); x.moveTo(128, 214); x.bezierCurveTo(-10, 120, 40, 20, 128, 78); x.bezierCurveTo(216, 20, 266, 120, 128, 214); x.closePath(); x.fill(); x.stroke();
  } else if (name === 'stern') {
    x.fillStyle = '#ffd23f'; x.strokeStyle = '#a86e00'; x.lineWidth = 12; x.beginPath();
    for (let i = 0; i < 10; i++) { const rr = i % 2 ? 48 : 112; const a = -PI / 2 + (i * PI) / 5; const px = 128 + Math.cos(a) * rr, py = 132 + Math.sin(a) * rr; if (i) x.lineTo(px, py); else x.moveTo(px, py); }
    x.closePath(); x.fill(); x.stroke();
  } else if (name === 'wut') {
    x.strokeStyle = '#ff2d2d'; x.lineWidth = 30;
    for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { x.beginPath(); x.moveTo(128 + dx * 26, 128 + dy * 86); x.quadraticCurveTo(128 + dx * 34, 128 + dy * 34, 128 + dx * 86, 128 + dy * 26); x.stroke(); }
  } else if (name === 'gluehbirne') {
    x.fillStyle = '#fff7a8'; x.strokeStyle = '#a88a00'; x.lineWidth = 10;
    x.beginPath(); x.arc(128, 100, 70, PI * 0.8, PI * 2.2); x.lineTo(160, 190); x.lineTo(96, 190); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#9aa0a8'; x.fillRect(96, 192, 64, 34); x.strokeRect(96, 192, 64, 34);
    x.strokeStyle = '#ffffff'; x.lineWidth = 9; x.beginPath(); x.arc(110, 90, 30, PI, PI * 1.5); x.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  SYMBOL_TEX[name] = t;
  return t;
}
function sprite(THREE, name, groesse, hell = 1.6) {
  const mat = new THREE.SpriteMaterial({ map: symbolTextur(THREE, name), transparent: true, depthWrite: false, fog: false });
  mat.color.setScalar(hell);
  const s = new THREE.Sprite(mat); s.scale.setScalar(groesse); s.renderOrder = 5;
  return s;
}
function baueSymbol(THREE, name, k) {
  const g = new THREE.Group();
  const teile = [];
  const n = name === 'zzz' || name === 'herzen' ? 3 : name === 'sterne' ? 4 : 1;
  for (let i = 0; i < n; i++) {
    const s = name === 'zzz' ? sprite(THREE, 'zzz', 0.2 * k, 1.3) : name === 'herzen' ? sprite(THREE, 'herz', 0.17 * k, 1.5) : name === 'sterne' ? sprite(THREE, 'stern', 0.15 * k, 1.8)
      : sprite(THREE, name, (name === 'gluehbirne' ? 0.34 : 0.3) * k, name === 'gluehbirne' ? 2.6 : 1.5);
    g.add(s); teile.push(s);
  }
  return { g, teile, name };
}
function animiereSymbol(sym, t, deckkraft, k) {
  const { name, teile } = sym;
  teile.forEach((s, i) => {
    let a = deckkraft;
    if (name === 'zzz') {
      const u = ((t * 0.55 + i / 3) % 1);
      s.position.set(0.12 * k + u * 0.28 * k, u * 0.45 * k, 0); s.scale.setScalar((0.12 + 0.12 * u) * k); a *= Math.sin(PI * u);
    } else if (name === 'herzen') {
      const w = t * 2.2 + (i * 2 * PI) / 3;
      s.position.set(Math.cos(w) * 0.32 * k, 0.05 * k + 0.06 * Math.sin(t * 5 + i) * k, Math.sin(w) * 0.32 * k); s.scale.setScalar((0.15 + 0.03 * Math.sin(t * 8 + i)) * k);
    } else if (name === 'sterne') {
      const w = t * 4 + (i * PI) / 2; s.position.set(Math.cos(w) * 0.36 * k, -0.12 * k, Math.sin(w) * 0.36 * k);
    } else if (name === 'wut') {
      s.position.set(0.24 * k, 0.02 * k, 0.12 * k); s.scale.setScalar((0.2 + 0.05 * Math.abs(Math.sin(t * 9))) * k);
    } else if (name === 'ausrufezeichen') s.position.set(0, 0.05 * k + 0.03 * Math.sin(t * 12) * k, 0);
    else s.position.set(0, 0.05 * k + 0.04 * Math.sin(t * 3) * k, 0);
    s.material.opacity = Math.max(0, Math.min(1, a));
    s.visible = s.material.opacity > 0.01;
  });
}
/** Gruppe für Symbole über dem Kopf; zeige(P, t) blendet je nach Ausdruck ein/aus. k = Größe. */
export function symbolGruppe(THREE, k = 1) {
  const gruppe = new THREE.Group();
  const cache = {};
  return {
    gruppe,
    zeige(P, t) {
      const aktiv = {};
      if (P.symbol) aktiv[P.symbol] = P.symbol_b ? 1 - (P.symbol_k || 0) : 1;
      if (P.symbol_b) aktiv[P.symbol_b] = (aktiv[P.symbol_b] || 0) + (P.symbol_k || 0);
      for (const name of Object.keys(aktiv)) if (!cache[name]) { cache[name] = baueSymbol(THREE, name, k); gruppe.add(cache[name].g); }
      for (const [name, sym] of Object.entries(cache)) {
        const a = aktiv[name] || 0;
        sym.g.visible = a > 0.01;
        if (sym.g.visible) animiereSymbol(sym, t, a, k);
      }
    },
  };
}

// ---------------------------------------------------------------- Maße
/**
 * Maße im Format von menschMasse() (masse.js). Die Kamera rechnet mit kopfMitte, hoehe,
 * kopfSkala; Sitzen/Liegen mit huefte, bein.t, torso.t – eigene Körper wählen diese Werte so,
 * dass die geschätzte Kopfposition auch im Sitzen/Liegen stimmt, und rechnen in setzePose() um.
 */
export function masseObjekt(o) {
  const m = {
    skala: o.skala, kopfSkala: o.kopfSkala,
    bein: { b: o.bein_b, l: o.bein_l, t: o.bein_t, x: o.bein_x },
    huefte: o.huefte,
    torso: { b: o.torso_b, h: o.torso_h, t: o.torso_t },
    arm: { b: o.arm_b ?? 0.1, l: o.arm_l ?? 0.2, t: o.arm_b ?? 0.1, x: o.arm_x ?? 0.15, y: o.arm_y ?? 0.2 },
    kopf: { b: o.kopf_b, h: o.kopf_h, t: o.kopf_t, hals: o.hals ?? 0 },
    kopfMitte: o.kopfMitte,
    hoehe: o.hoehe,
    augen: o.augen ?? o.kopfMitte + 0.02,
    brust: o.brust ?? o.hoehe * 0.55,
    breite: o.breite,
    schritt: o.schritt,
    reichweite: o.reichweite ?? 0.4,
    art: o.art,
  };
  if (o.ruecken) m.ruecken = o.ruecken;   // [Höhe, Abstand nach hinten] für das Ziel „figur.ruecken“
  return m;
}

/** Leerer Anker an parent (Weltpositionen für Kamera, Effekte, Requisiten). */
export function anker(THREE, parent, pos) { const o = new THREE.Object3D(); o.position.set(pos[0], pos[1], pos[2]); parent.add(o); return o; }

/** Glatter, deterministischer Zufallswert 0..1 aus einem Text. */
export function zahlAus(text) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 10000) / 10000;
}
