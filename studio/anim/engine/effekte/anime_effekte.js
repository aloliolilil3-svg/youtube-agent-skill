// Anime-Kampf-Effekte für Duelle (studio/anime/, z. B. „Kleiner Funke gegen riesigen Berg“):
//   anime_blitze      knisternde Zickzack-Blitze um ein Ziel (Funkenfaust, Spulen)
//   anime_aura        leuchtende Energie-Aura, die an einer Figur hochsteigt
//   anime_aufprall    Aufprall-Bild: greller Blitz, Strahlen-Zacken, Ring und Funken
//   anime_druckwelle  ringförmige Druckwelle über den Boden mit Staubwalze
//   anime_kuppel      kuppelförmige Energie-Explosion (zwei Farben) mit Staubkuppel
//   anime_risse       leuchtende Sechseck-Risse breiten sich im Boden aus (bleiben liegen)
//   anime_bodenring   leuchtender Ring am Boden, der sich im Kreis aufbaut (Aufladen beim Rennen)
//   anime_tempolinien Anime-Fokuslinien am Bildrand (um die Kamera, flackern)
//   anime_dreisprung  Signatur-Attacke: Lichtbogen springt dreimal über den Boden, jeder Aufsetzer
//                     ein leuchtender Ring, der dritte endet in einer Funkenkuppel
// Familienfreundlich: reine Licht- und Staubeffekte, niemand wird getroffen oder verletzt.
// Alles ist eine reine Funktion der Zeit (Zufall nur aus ctx.zufall bzw. einem festen Hash).

import { registriereEffekt, registriereLicht } from '../registry.js';
import { clamp, EASING } from '../zeit.js';
import { hex } from '../farben.js';

const PI = Math.PI;
const FARBE = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });
const STAERKE = { typ: 'zahl', min: 0.1, max: 6, standard: 1, beschreibung: 'Größe/Stärke (1 = normal)' };
const BODEN = { typ: 'bool', standard: true, beschreibung: 'am Boden (y = 0) statt in Körpermitte' };

/** Kleiner deterministischer Zufallsgenerator aus Zahlen (für Flackern pro Zeitschritt). */
function rng(...zahlen) {
  let h = 2166136261 >>> 0;
  for (const z of zahlen) { h ^= Math.floor(z * 1000) >>> 0; h = Math.imul(h, 16777619) >>> 0; h ^= h >>> 13; }
  let s = (h % 2147483646) + 1;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
function seedAus(ctx) { return Math.floor(ctx.zufall() * 1e6); }

const TEX = {};
function glanzTex(THREE) {
  if (TEX.glanz) return TEX.glanz;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.7)'); g.addColorStop(0.6, 'rgba(255,255,255,0.18)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  TEX.glanz = new THREE.CanvasTexture(c);
  return TEX.glanz;
}
function ringTex(THREE) {
  if (TEX.ring) return TEX.ring;
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.62, 'rgba(255,255,255,0)'); g.addColorStop(0.82, 'rgba(255,255,255,0.55)'); g.addColorStop(0.9, 'rgba(255,255,255,1)'); g.addColorStop(0.96, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  TEX.ring = new THREE.CanvasTexture(c);
  return TEX.ring;
}
function wandTex(THREE) {
  if (TEX.wand) return TEX.wand;
  const c = document.createElement('canvas'); c.width = 8; c.height = 128;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.6, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0.95)');
  x.fillStyle = g; x.fillRect(0, 0, 8, 128);
  TEX.wand = new THREE.CanvasTexture(c);
  return TEX.wand;
}
function risseTex(THREE) {
  if (TEX.risse) return TEX.risse;
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const x = c.getContext('2d');
  const r = rng(77, 3);
  x.lineCap = 'round'; x.lineJoin = 'round';
  const s = 46, h = s * Math.sqrt(3);
  const zacke = (ax, ay, bx, by, w) => {
    x.lineWidth = w; x.beginPath(); x.moveTo(ax, ay);
    for (let k = 1; k < 4; k++) { const u = k / 4; x.lineTo(ax + (bx - ax) * u + (r() - 0.5) * 9, ay + (by - ay) * u + (r() - 0.5) * 9); }
    x.lineTo(bx, by); x.stroke();
  };
  for (let row = -1; row < 8; row++) {
    for (let col = -1; col < 8; col++) {
      const cx = col * s * 1.5 + 30, cy = row * h + (col % 2 ? h / 2 : 0) + 20;
      const d = Math.hypot(cx - 256, cy - 256) / 256;
      if (d > 1.02) continue;
      const a = Math.max(0, 1 - d * d);
      x.strokeStyle = `rgba(255,255,255,${0.35 + 0.65 * a})`;
      for (let k = 0; k < 6; k++) {
        if (r() < 0.18 * d) continue;
        const w1 = (k * PI) / 3, w2 = ((k + 1) * PI) / 3;
        zacke(cx + Math.cos(w1) * s, cy + Math.sin(w1) * s, cx + Math.cos(w2) * s, cy + Math.sin(w2) * s, 2 + 6 * a);
      }
    }
  }
  // Hauptrisse vom Zentrum
  x.strokeStyle = 'rgba(255,255,255,1)';
  for (let k = 0; k < 7; k++) { const w = (k / 7) * PI * 2 + r() * 0.4; zacke(256, 256, 256 + Math.cos(w) * 230, 256 + Math.sin(w) * 230, 7); }
  TEX.risse = new THREE.CanvasTexture(c);
  return TEX.risse;
}

const additiv = (THREE, farbe, o = {}) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex(farbe)).multiplyScalar(o.hell ?? 1.6), map: o.map || null, transparent: true, opacity: o.deckkraft ?? 1, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, toneMapped: o.tonemap ?? true });
const spriteAdd = (THREE, farbe, hell = 1.6) => new THREE.Sprite(new THREE.SpriteMaterial({ map: glanzTex(THREE), color: new THREE.Color(hex(farbe)).multiplyScalar(hell), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
/** Effekt am Boden: verschiebt die Kinder so, dass sie bei y = 0 liegen (egal, wo das Ziel ist). */
const amBoden = (objekt, inner, an) => { if (an) { const p = objekt.position; inner.position.y = -p.y + 0.04; } else inner.position.y = 0; };

// ---------------------------------------------------------------- Zickzack-Blitze (Bausteine)
/** Viele kurze Blitz-Segmente als zwei Instanz-Meshes (Hülle farbig, Kern weiß). */
function blitzNetz(THREE, n, farbe, kernFarbe) {
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const huelle = new THREE.InstancedMesh(geo, additiv(THREE, farbe, { hell: 2.2 }), n);
  const kern = new THREE.InstancedMesh(geo, additiv(THREE, kernFarbe, { hell: 2.0 }), n);
  for (const m of [huelle, kern]) { m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); }
  const g = new THREE.Group(); g.add(huelle); g.add(kern);
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), D = new THREE.Vector3();
  const null4 = new THREE.Matrix4().makeScale(0, 0, 0);
  let i = 0;
  return {
    objekt: g,
    start() { i = 0; },
    segment(a, b, breite) {
      if (i >= n) return;
      D.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
      const L = D.length(); if (L < 1e-5) return;
      Q.setFromUnitVectors(Y, D.multiplyScalar(1 / L));
      P.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
      S.set(breite, L, breite); M4.compose(P, Q, S); huelle.setMatrixAt(i, M4);
      S.set(breite * 0.38, L, breite * 0.38); M4.compose(P, Q, S); kern.setMatrixAt(i, M4);
      i++;
    },
    ende() {
      for (let k = i; k < n; k++) { huelle.setMatrixAt(k, null4); kern.setMatrixAt(k, null4); }
      huelle.instanceMatrix.needsUpdate = true; kern.instanceMatrix.needsUpdate = true;
      g.visible = i > 0;
    },
  };
}
/** Ein Zickzack-Blitz von a nach b (k Knicke) in das Blitz-Netz zeichnen. */
function zickzack(netz, r, a, b, k, zacke, breite) {
  let p = a;
  for (let j = 1; j <= k; j++) {
    const u = j / k;
    const q = j === k ? b : [a[0] + (b[0] - a[0]) * u + (r() - 0.5) * zacke, a[1] + (b[1] - a[1]) * u + (r() - 0.5) * zacke, a[2] + (b[2] - a[2]) * u + (r() - 0.5) * zacke];
    netz.segment(p, q, breite * (1 - 0.35 * u));
    p = q;
  }
}

registriereEffekt({
  name: 'anime_blitze', aliase: ['anime_funkenblitze', 'anime_sparks'],
  beschreibung: 'Knisternde Zickzack-Blitze (Funken) flackern um ein Ziel – Funkenfaust, geladene Spulen, Energie.',
  standard_dauer: 1.2, braucht_ort: true, nachlauf: 0.15,
  parameter: { farbe: FARBE('#ff2d95'), kern: FARBE('#ffffff', 'Farbe im Kern'), anzahl: { typ: 'ganzzahl', min: 1, max: 30, standard: 6, beschreibung: 'Anzahl Blitze gleichzeitig' }, radius: { typ: 'zahl', min: 0.05, max: 6, standard: 0.45, beschreibung: 'Radius der Blitzwolke (m)' }, staerke: STAERKE, takt: { typ: 'zahl', min: 0.03, max: 0.5, standard: 0.07, beschreibung: 'Sekunden pro Flackern' } },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const K = 5, n = o.anzahl * K;
    const netz = blitzNetz(THREE, n, o.farbe, o.kern);
    const g = new THREE.Group(); g.add(netz.objekt);
    const glanz = spriteAdd(THREE, o.farbe, 1.3); g.add(glanz);
    const licht = new THREE.PointLight(hex(o.farbe), 0, 3 * o.radius + 2, 2); g.add(licht);
    const seed = seedAus(ctx);
    return {
      objekt: g,
      update(l, info) {
        const ein = clamp(l / 0.08), aus = clamp((info.dauer + 0.12 - l) / 0.2);
        const k = Math.min(ein, aus);
        const slot = Math.floor(l / o.takt);
        netz.start();
        const R = o.radius;
        for (let b = 0; b < o.anzahl; b++) {
          const r = rng(seed, b, slot);
          if (r() > 0.8 * k + 0.05) continue;
          const u = r() * 2 - 1, w = r() * PI * 2, s = Math.sqrt(1 - u * u), rr = R * (0.15 + 0.6 * r());
          const a = [Math.cos(w) * s * rr, u * rr, Math.sin(w) * s * rr];
          const u2 = r() * 2 - 1, w2 = r() * PI * 2, s2 = Math.sqrt(1 - u2 * u2), L = R * (0.6 + 0.8 * r());
          const e = [a[0] + Math.cos(w2) * s2 * L, a[1] + u2 * L, a[2] + Math.sin(w2) * s2 * L];
          zickzack(netz, r, a, e, K, R * 0.45, 0.028 * o.staerke * (0.7 + 0.6 * r()));
        }
        netz.ende();
        const flimmer = 0.75 + 0.25 * rng(seed, 99, slot)();
        glanz.scale.setScalar(R * 2.6 * o.staerke * flimmer);
        glanz.material.opacity = 0.4 * k;
        licht.intensity = 0.8 * o.staerke * k * flimmer;
        g.visible = k > 0.01;
      },
    };
  },
});

registriereEffekt({
  name: 'anime_aura', aliase: ['anime_energie_aura'],
  beschreibung: 'Leuchtende Energie-Aura: Lichtstreifen steigen rund um eine Figur auf, dazu ein pulsierender Lichthof.',
  standard_dauer: 1.5, braucht_ort: true, nachlauf: 0.5,
  parameter: { farbe: FARBE('#ff2d95'), farbe2: FARBE('#ffffff', 'zweite Farbe der Streifen'), staerke: STAERKE, anzahl: { typ: 'ganzzahl', min: 4, max: 200, standard: 30, beschreibung: 'Anzahl Lichtstreifen' } },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const zg = Math.max(0.3, ctx.zielGroesse);
    const g = new THREE.Group();
    const glanz = spriteAdd(THREE, o.farbe, 1.2); g.add(glanz);
    const p = ctx.partikel({ anzahl: o.anzahl, form: 'strich', farben: [o.farbe, o.farbe, o.farbe2], leuchten: 2.2, groesse: [0.22 * zg * o.staerke, 0.5 * zg * o.staerke], lebensdauer: [0.28, 0.5], emission: 'dauer', quelle: { art: 'ring', radius: 0.42 * zg * o.staerke }, richtung: [0, 1, 0], streuung: 0.06, tempo: [2.2 * zg, 3.6 * zg], billboard: false, emissions_dauer: ctx.dauer });
    p.objekt.position.y = -0.9 * zg;
    g.add(p.objekt);
    const funken = ctx.partikel({ anzahl: Math.round(o.anzahl / 2), form: 'funke', farben: [o.farbe, '#ffffff'], leuchten: 2.6, groesse: [0.06, 0.14], lebensdauer: [0.3, 0.6], emission: 'dauer', quelle: { art: 'kugel', radius: 0.7 * zg }, richtung: [0, 1, 0], streuung: 0.5, tempo: [0.6, 1.6], drehung: [2, 6], emissions_dauer: ctx.dauer });
    g.add(funken.objekt);
    const licht = new THREE.PointLight(hex(o.farbe), 0, 4 * zg + 2, 2); g.add(licht);
    return {
      objekt: g,
      update(l, info) {
        const k = Math.min(clamp(l / 0.25), clamp((info.dauer + 0.35 - l) / 0.35));
        const puls = 0.85 + 0.15 * Math.sin(l * 13);
        glanz.scale.set(1.5 * zg * o.staerke * puls, 2.3 * zg * o.staerke * puls, 1);
        glanz.material.opacity = 0.45 * k;
        p.update(l, info); funken.update(l, info);
        licht.intensity = 1.0 * o.staerke * k * puls;
        g.visible = k > 0.01 || l < info.dauer;
      },
    };
  },
});

registriereEffekt({
  name: 'anime_aufprall', aliase: ['anime_impact'],
  beschreibung: 'Anime-Aufprall: greller Blitz, Strahlen-Zacken nach allen Seiten, ein Druckring und Funken (zwei Farben).',
  standard_dauer: 0.6, braucht_ort: true, nachlauf: 0.3,
  parameter: { farbe: FARBE('#ff2d95'), farbe2: FARBE('#ffffff'), staerke: STAERKE, strahlen: { typ: 'ganzzahl', min: 4, max: 40, standard: 16, beschreibung: 'Anzahl Strahlen-Zacken' } },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const s = o.staerke;
    const g = new THREE.Group();
    const blitz = spriteAdd(THREE, '#ffffff', 2.2); g.add(blitz);
    const hof = spriteAdd(THREE, o.farbe, 1.8); g.add(hof);
    const plan = new THREE.Group(); g.add(plan);          // dreht sich zur Kamera
    // Strahlen-Zacken (spitze Dreiecke)
    const zacken = [];
    const r = ctx.zufall;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0, 1, 0], 3));
    for (let i = 0; i < o.strahlen; i++) {
      const m = new THREE.Mesh(geo, additiv(THREE, i % 3 === 0 ? o.farbe2 : o.farbe, { hell: 2 }));
      const w = (i / o.strahlen) * PI * 2 + (r() - 0.5) * 0.3;
      m.rotation.z = w - PI / 2;
      m.userData.laenge = (0.8 + r() * 1.1) * s; m.userData.breite = (0.05 + r() * 0.07) * s; m.userData.start = 0.12 * s + r() * 0.15 * s;
      plan.add(m); zacken.push(m);
    }
    const ring = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), additiv(THREE, o.farbe2, { map: ringTex(THREE), hell: 1.8 })); plan.add(ring);
    const funken = ctx.partikel({ anzahl: 40, form: 'funke', farben: [o.farbe, o.farbe2, '#ffffff'], leuchten: 2.8, groesse: [0.08 * s, 0.2 * s], lebensdauer: [0.3, 0.6], emission: 'stoss', quelle: { art: 'kugel', radius: 0.1 }, richtung: [0, 1, 0], streuung: 1, tempo: [3 * s, 7 * s], bremsen: 3, drehung: [2, 8] });
    g.add(funken.objekt);
    const licht = new THREE.PointLight(hex(o.farbe), 0, 10 * s, 2); g.add(licht);
    return {
      objekt: g,
      update(l, info) {
        if (info.kamera) plan.quaternion.copy(info.kamera.quaternion);
        const a = clamp(l / 0.06), f = 1 - clamp((l - 0.08) / 0.45);
        const k = a * f;
        blitz.scale.setScalar((0.6 + 2.6 * EASING.raus(clamp(l / 0.12))) * s); blitz.material.opacity = clamp(1 - l / 0.28);
        hof.scale.setScalar((1.2 + 2.2 * EASING.raus(clamp(l / 0.3))) * s); hof.material.opacity = 0.8 * k;
        const ausd = EASING.raus(clamp(l / 0.22));
        for (const m of zacken) {
          const L = m.userData.laenge * (0.3 + 0.7 * ausd);
          m.scale.set(m.userData.breite * (1 - 0.5 * clamp(l / 0.5)), L, 1);
          m.position.set(Math.cos(m.rotation.z + PI / 2) * m.userData.start * (1 + ausd), Math.sin(m.rotation.z + PI / 2) * m.userData.start * (1 + ausd), 0);
          m.material.opacity = k;
        }
        const rs = (0.3 + 3.2 * EASING.raus(clamp(l / 0.45))) * s;
        ring.scale.set(rs, rs, 1); ring.material.opacity = 0.9 * clamp(1 - l / 0.5);
        funken.update(l, info);
        licht.intensity = 8 * s * clamp(1 - l / 0.35);
      },
    };
  },
});

registriereEffekt({
  name: 'anime_druckwelle', aliase: ['anime_shockwave', 'schockwelle', 'druckwelle'],
  beschreibung: 'Ringförmige Druckwelle fegt über den Boden: heller Ring, durchsichtige Wand und eine Staubwalze nach außen.',
  standard_dauer: 1.2, braucht_ort: true, nachlauf: 0.4,
  parameter: { farbe: FARBE('#ffffff'), staub: FARBE('#d8ccb4', 'Farbe der Staubwalze'), radius: { typ: 'zahl', min: 0.5, max: 60, standard: 8, beschreibung: 'Radius am Ende (m)' }, hoehe: { typ: 'zahl', min: 0, max: 10, standard: 1.1, beschreibung: 'Höhe der Druckwand (m)' }, staerke: STAERKE, boden: BODEN },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const inner = new THREE.Group(); g.add(inner);
    const ring = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), additiv(THREE, o.farbe, { map: ringTex(THREE), hell: 1.6 })); ring.rotation.x = -PI / 2; inner.add(ring);
    const wand = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 64, 1, true), additiv(THREE, o.farbe, { map: wandTex(THREE), hell: 1.2 })); wand.position.y = 0.5; inner.add(wand);
    const N = 34;
    const puffGeo = new THREE.IcosahedronGeometry(0.5, 1);
    const puffMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(hex(o.staub)), roughness: 1, emissive: new THREE.Color(hex(o.staub)), emissiveIntensity: 0.15, transparent: true, opacity: 0.6, depthWrite: false });
    const puffs = new THREE.InstancedMesh(puffGeo, puffMat, N); puffs.frustumCulled = false; inner.add(puffs);
    const r = ctx.zufall;
    const zuf = Array.from({ length: N }, () => [r(), r(), r(), r()]);
    const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), E = new THREE.Euler();
    return {
      objekt: g,
      update(l, info) {
        if (o.boden) amBoden(g, inner, true); else inner.position.y = 0;
        const D = Math.max(0.2, info.dauer);
        const u = clamp(l / D), e = EASING.raus(u);
        const R = 0.3 + (o.radius - 0.3) * e;
        const k = 1 - clamp((l - D * 0.55) / (D * 0.45 + 0.4));
        ring.scale.setScalar(R); ring.material.opacity = 0.95 * k;
        wand.scale.set(R * 0.98, o.hoehe * o.staerke * (1 - 0.6 * u), R * 0.98); wand.position.y = (o.hoehe * o.staerke * (1 - 0.6 * u)) / 2; wand.material.opacity = 0.4 * k;
        for (let i = 0; i < N; i++) {
          const z = zuf[i];
          const w = (i / N) * PI * 2 + z[0] * 0.3;
          const rr = R * (0.86 + 0.12 * z[1]);
          P.set(Math.cos(w) * rr, 0.25 * o.staerke + z[2] * 0.3, Math.sin(w) * rr);
          const sz = (0.28 + 0.5 * z[3]) * o.staerke * (0.4 + 1.0 * e) * Math.max(0, 1 - clamp((l - D * 0.6) / (D * 0.6 + 0.4)));
          E.set(z[0] * 3, z[1] * 3, 0); Q.setFromEuler(E); S.set(sz * 1.4, sz, sz * 1.4);
          M4.compose(P, Q, S); puffs.setMatrixAt(i, M4);
        }
        puffs.instanceMatrix.needsUpdate = true;
        puffMat.opacity = 0.6 * k;
        g.visible = k > 0.01;
      },
    };
  },
});

function randMaterial(THREE, farbe) {
  return new THREE.ShaderMaterial({
    uniforms: { farbe: { value: new THREE.Color(hex(farbe)).multiplyScalar(1.5) }, deckkraft: { value: 1 } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform vec3 farbe; uniform float deckkraft; varying vec3 vN; varying vec3 vV; void main(){ float rand = 1.0 - abs(dot(normalize(vN), normalize(vV))); float a = deckkraft * (0.18 + 0.82 * pow(rand, 1.6)); gl_FragColor = vec4(farbe * a, a); }',
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
}

registriereEffekt({
  name: 'anime_kuppel', aliase: ['anime_dome'],
  beschreibung: 'Kuppelförmige Energie-Explosion: zwei leuchtende Halbkugeln (zwei Farben) wachsen über den Ort, dazu Staubkuppel und Funken.',
  standard_dauer: 1.6, braucht_ort: true, nachlauf: 0.6,
  parameter: { farbe: FARBE('#ff2d95'), farbe2: FARBE('#c8f56a'), staub: FARBE('#d8ccb4'), radius: { typ: 'zahl', min: 0.5, max: 80, standard: 9, beschreibung: 'Radius am Ende (m)' }, staerke: STAERKE, boden: BODEN },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const inner = new THREE.Group(); g.add(inner);
    const halb = new THREE.SphereGeometry(1, 40, 20, 0, PI * 2, 0, PI / 2);
    const k1 = new THREE.Mesh(halb, randMaterial(THREE, o.farbe)); inner.add(k1);
    const k2 = new THREE.Mesh(halb, randMaterial(THREE, o.farbe2)); k2.rotation.y = 0.7; inner.add(k2);
    const kern = spriteAdd(THREE, '#ffffff', 2.4); inner.add(kern);
    const N = 46;
    const puffMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(hex(o.staub)), roughness: 1, emissive: new THREE.Color(hex(o.staub)), emissiveIntensity: 0.4, transparent: true, opacity: 0.85, depthWrite: false });
    const puffs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.5, 1), puffMat, N); puffs.frustumCulled = false; inner.add(puffs);
    const r = ctx.zufall;
    const zuf = Array.from({ length: N }, () => [r(), r(), r(), r()]);
    const funken = ctx.partikel({ anzahl: 90, form: 'funke', farben: [o.farbe, o.farbe2, '#ffffff'], leuchten: 2.8, groesse: [0.15 * o.staerke, 0.4 * o.staerke], lebensdauer: [0.6, 1.3], emission: 'stoss', quelle: { art: 'kugel', radius: 0.4 }, richtung: [0, 1, 0], streuung: 0.85, tempo: [5 * o.staerke, 13 * o.staerke], bremsen: 1.5, schwerkraft: -3, drehung: [2, 7] });
    inner.add(funken.objekt);
    const licht = new THREE.PointLight(hex(o.farbe), 0, 30 * o.staerke, 1.5); licht.position.y = 2; inner.add(licht);
    const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), E = new THREE.Euler();
    return {
      objekt: g,
      update(l, info) {
        if (o.boden) amBoden(g, inner, true); else inner.position.y = 0;
        const D = Math.max(0.3, info.dauer);
        const e = EASING.raus(clamp(l / (D * 0.75)));
        const R = 0.4 + (o.radius - 0.4) * e;
        const k = 1 - clamp((l - D * 0.45) / (D * 0.55 + 0.5));
        k1.scale.set(R, R * 0.85, R); k1.material.uniforms.deckkraft.value = 0.95 * k;
        k2.scale.set(R * 0.82, R * 0.75, R * 0.82); k2.material.uniforms.deckkraft.value = 0.8 * k;
        kern.scale.setScalar((2 + 6 * e) * o.staerke); kern.material.opacity = clamp(1 - l / 0.6);
        for (let i = 0; i < N; i++) {
          const z = zuf[i];
          const w = z[0] * PI * 2, h = Math.pow(z[1], 1.6) * 0.75;
          const rr = R * (0.9 + 0.1 * z[2]) * 1.02;
          P.set(Math.cos(w) * rr * Math.cos(h), rr * Math.sin(h) * 0.85 + 0.2, Math.sin(w) * rr * Math.cos(h));
          const sz = (1.0 + 1.6 * z[3]) * o.staerke * (0.3 + 0.9 * e) * Math.max(0, 1 - clamp((l - D * 0.5) / (D + 0.6)));
          E.set(z[0] * 4, z[2] * 4, 0); Q.setFromEuler(E); S.set(sz, sz * 0.8, sz);
          M4.compose(P, Q, S); puffs.setMatrixAt(i, M4);
        }
        puffs.instanceMatrix.needsUpdate = true;
        puffMat.opacity = 0.8 * k;
        funken.update(l, info);
        licht.intensity = 14 * o.staerke * clamp(1 - l / (D * 0.6));
        g.visible = k > 0.01;
      },
    };
  },
});

registriereEffekt({
  name: 'anime_risse', aliase: ['anime_cracks'],
  beschreibung: 'Leuchtende Sechseck-Risse breiten sich vom Ziel im Boden aus, glühen auf und bleiben liegen (Stampfen, Säulenbeben).',
  standard_dauer: 1.5, braucht_ort: true, nachlauf: 0.4,
  parameter: { farbe: FARBE('#c8f56a'), radius: { typ: 'zahl', min: 0.3, max: 30, standard: 3.5, beschreibung: 'Radius der Risse (m)' }, staerke: STAERKE, boden: BODEN },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const inner = new THREE.Group(); g.add(inner);
    const mat = new THREE.MeshBasicMaterial({ map: risseTex(THREE), color: new THREE.Color(hex(o.farbe)).multiplyScalar(1.15), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, polygonOffset: true, polygonOffsetFactor: -4 });
    const flaeche = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); flaeche.rotation.x = -PI / 2; flaeche.rotation.z = ctx.zufall() * PI; inner.add(flaeche);
    const dunkel = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: risseTex(THREE), color: new THREE.Color('#1d1a14'), transparent: true, opacity: 0.5, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3 }));
    dunkel.rotation.copy(flaeche.rotation); dunkel.position.y = -0.005; inner.add(dunkel);
    const glanz = spriteAdd(THREE, o.farbe, 1.4); glanz.position.y = 0.2; inner.add(glanz);
    return {
      objekt: g,
      update(l, info) {
        if (o.boden) amBoden(g, inner, true); else inner.position.y = 0;
        const e = EASING.raus(clamp(l / 0.35));
        const R = o.radius * (0.15 + 0.85 * e);
        flaeche.scale.set(R, R, 1); dunkel.scale.set(R * 1.01, R * 1.01, 1);
        const aus = clamp((info.dauer + 0.35 - l) / 0.4);
        const puls = 1 + 0.9 * Math.exp(-l * 5);
        mat.opacity = Math.min(1, 0.75 * puls) * aus * o.staerke;
        dunkel.material.opacity = 0.45 * aus;
        glanz.scale.set(R * 1.8, R * 0.6, 1); glanz.material.opacity = 0.5 * Math.exp(-l * 3) * aus;
      },
    };
  },
});

registriereEffekt({
  name: 'anime_bodenring', aliase: ['anime_ladering'],
  beschreibung: 'Leuchtender Ring am Boden, der sich im Kreis aufbaut und immer heller wird (jemand rennt im Kreis und lädt sich auf).',
  standard_dauer: 2, braucht_ort: true, nachlauf: 0.5,
  parameter: { farbe: FARBE('#ff2d95'), radius: { typ: 'zahl', min: 0.3, max: 30, standard: 4, beschreibung: 'Radius (m)' }, breite: { typ: 'zahl', min: 0.05, max: 3, standard: 0.32, beschreibung: 'Breite des Rings (m)' }, start: { typ: 'winkel', standard: 0, beschreibung: 'Startwinkel (Grad, 0 = +Z-Seite)' }, drehsinn: { typ: 'wahl', werte: ['links', 'rechts'], standard: 'links' }, boden: BODEN },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const inner = new THREE.Group(); g.add(inner);
    const N = 72;
    const mat = additiv(THREE, o.farbe, { hell: 2.4 });
    const segs = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, N); segs.frustumCulled = false; inner.add(segs);
    const glanzMat = additiv(THREE, o.farbe, { map: ringTex(THREE), hell: 1.2 });
    const glanz = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), glanzMat); glanz.rotation.x = -PI / 2; glanz.scale.setScalar(o.radius * 1.12); glanz.position.y = 0.02; inner.add(glanz);
    const funken = ctx.partikel({ anzahl: 60, form: 'funke', farben: [o.farbe, '#ffffff'], leuchten: 2.6, groesse: [0.06, 0.16], lebensdauer: [0.3, 0.6], emission: 'dauer', quelle: { art: 'ring', radius: o.radius }, richtung: [0, 1, 0], streuung: 0.3, tempo: [1, 2.6], drehung: [2, 6], emissions_dauer: ctx.dauer });
    inner.add(funken.objekt);
    const start = ((typeof o.start === 'number' ? o.start : 0) * PI) / 180;
    const sinn = o.drehsinn === 'rechts' ? -1 : 1;
    const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
    const null4 = new THREE.Matrix4().makeScale(0, 0, 0);
    return {
      objekt: g,
      update(l, info) {
        if (o.boden) amBoden(g, inner, true); else inner.position.y = 0;
        const D = Math.max(0.2, info.dauer);
        const u = clamp(l / (D * 0.7));
        const aus = clamp((D + 0.45 - l) / 0.45);
        const L = (2 * PI * o.radius) / N;
        for (let i = 0; i < N; i++) {
          if (i / N > u) { segs.setMatrixAt(i, null4); continue; }
          const w = start + sinn * (i / N) * PI * 2;
          P.set(Math.sin(w) * o.radius, 0.03, Math.cos(w) * o.radius);
          Q.setFromAxisAngle(Y, w + PI / 2);
          S.set(L * 1.15, 0.03, o.breite);
          M4.compose(P, Q, S); segs.setMatrixAt(i, M4);
        }
        segs.instanceMatrix.needsUpdate = true;
        mat.opacity = (0.55 + 0.45 * clamp(l / D)) * aus;
        glanzMat.opacity = 0.7 * clamp((l - D * 0.5) / (D * 0.4)) * aus;
        funken.update(l, info);
      },
    };
  },
});

registriereEffekt({
  name: 'anime_tempolinien', aliase: ['anime_fokuslinien', 'anime_speedlines'],
  beschreibung: 'Anime-Fokuslinien: weiße Strahlen vom Bildrand zur Mitte, die schnell flackern (Tempo, Spannung, Aufprall) – um die Kamera.',
  standard_dauer: 1, welt: true, nachlauf: 0.05,
  parameter: { farbe: FARBE('#ffffff'), anzahl: { typ: 'ganzzahl', min: 8, max: 200, standard: 64, beschreibung: 'Anzahl Linien' }, innen: { typ: 'zahl', min: 0.05, max: 1.5, standard: 0.5, beschreibung: 'freie Mitte (Anteil der halben Bildhöhe)' }, deckkraft: { typ: 'zahl', min: 0.05, max: 1, standard: 0.6 }, takt: { typ: 'zahl', min: 0.02, max: 0.5, standard: 0.05, beschreibung: 'Sekunden pro Flackern' } },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const N = o.anzahl;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(N * 9);
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(hex(o.farbe)), transparent: true, opacity: o.deckkraft, depthTest: false, depthWrite: false, fog: false, side: THREE.DoubleSide, toneMapped: false });
    const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; mesh.renderOrder = 999;
    const g = new THREE.Group(); g.add(mesh);
    const seed = seedAus(ctx);
    const V = new THREE.Vector3();
    return {
      objekt: g,
      update(l, info) {
        const k = info.kamera;
        if (!k) return;
        const d = 1;
        V.set(0, 0, -d).applyQuaternion(k.quaternion);
        g.position.copy(k.position).add(V);
        g.quaternion.copy(k.quaternion);
        const H = 2 * d * Math.tan(((k.fov || 50) * PI) / 360);
        const W = H * (k.aspect || 0.5625);
        const aussen = Math.hypot(W, H) * 0.62;
        const slot = Math.floor(l / o.takt);
        const r = rng(seed, slot);
        for (let i = 0; i < N; i++) {
          const w = (i / N) * PI * 2 + (r() - 0.5) * (PI * 2 / N) * 0.9;
          const ri = (o.innen * (H / 2)) * (0.85 + 0.6 * r());
          const breite = H * (0.004 + 0.014 * r());
          const c = Math.cos(w), s = Math.sin(w);
          const px = -s, py = c;
          const j = i * 9;
          const sicht = r() < 0.85 ? 1 : 0;
          pos[j] = c * ri; pos[j + 1] = s * ri * 1.0; pos[j + 2] = 0;
          pos[j + 3] = (c * aussen + px * breite) * sicht; pos[j + 4] = (s * aussen + py * breite) * sicht; pos[j + 5] = 0;
          pos[j + 6] = (c * aussen - px * breite) * sicht; pos[j + 7] = (s * aussen - py * breite) * sicht; pos[j + 8] = 0;
          if (!sicht) { pos[j] = 0; pos[j + 1] = 0; }
        }
        geo.attributes.position.needsUpdate = true;
        const ein = clamp(l / 0.06), aus = clamp((info.dauer + 0.05 - l) / 0.1);
        mat.opacity = o.deckkraft * Math.min(ein, aus);
      },
    };
  },
});

registriereEffekt({
  name: 'anime_dreisprung', aliase: ['anime_dreisprung_funke'],
  beschreibung: 'Signatur-Attacke „Dreisprung-Funke“: ein dicker Lichtbogen springt dreimal über den Boden wie ein flacher Stein übers Wasser – jeder Aufsetzer ein leuchtender Ring, jeder Sprung größer, der dritte endet in einer Funkenkuppel.',
  standard_dauer: 1.4, braucht_ort: true, nachlauf: 0.6,
  parameter: { nach: { typ: 'vec3', beschreibung: 'Zielpunkt [x, y, z] in Metern (Standard: 8 m nach vorn)' }, farbe: FARBE('#ff2d95'), kern: FARBE('#ffffff'), hoehe: { typ: 'zahl', min: 0.2, max: 10, standard: 1.3, beschreibung: 'Höhe des ersten Sprungs (m)' }, staerke: STAERKE, von_hand: { typ: 'bool', standard: false, beschreibung: 'Bogen beginnt an der Effekt-Position (z. B. an der Faust oben auf einer Säule) statt am Boden darunter' } },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const T = 30;
    const spur = [];
    for (let i = 0; i < T; i++) { const s = spriteAdd(THREE, i < 3 ? o.kern : o.farbe, i < 3 ? 2.6 : 2.0); g.add(s); spur.push(s); }
    const netz = blitzNetz(THREE, 40, o.farbe, o.kern); g.add(netz.objekt);
    const ringe = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), additiv(THREE, o.farbe, { map: ringTex(THREE), hell: 2.2 })); m.rotation.x = -PI / 2; g.add(m); return m; });
    const flecken = [0, 1, 2].map(() => { const s = spriteAdd(THREE, o.farbe, 1.8); g.add(s); return s; });
    const halb = new THREE.SphereGeometry(1, 32, 16, 0, PI * 2, 0, PI / 2);
    const kuppel = new THREE.Mesh(halb, randMaterial(THREE, o.farbe)); g.add(kuppel);
    const kuppel2 = new THREE.Mesh(halb, randMaterial(THREE, o.kern)); g.add(kuppel2);
    const licht = new THREE.PointLight(hex(o.farbe), 0, 12 * o.staerke, 1.8); g.add(licht);
    const seed = seedAus(ctx);
    const A = new THREE.Vector3(), B = new THREE.Vector3(), V = new THREE.Vector3();
    const gew = [0.24, 0.33, 0.43], hoehen = [1, 1.35, 1.75];
    const anteil = [0.27, 0.33, 0.4];
    const S0 = new THREE.Vector3(), P0 = new THREE.Vector3(), P1 = new THREE.Vector3();
    function bahn(tt, D, out) {
      // Position des Funkens zur Zeit tt (0..D) in lokalen Koordinaten: drei Bögen zwischen den Aufsetzern
      // (mit „von_hand“ beginnt der erste Bogen oben an der Effekt-Position und fällt zum ersten Aufsetzer)
      let t0 = 0, x0 = 0;
      for (let i = 0; i < 3; i++) {
        const dt = D * anteil[i];
        if (tt <= t0 + dt || i === 2) {
          const u = clamp((tt - t0) / dt);
          if (i === 0 && o.von_hand) P0.copy(S0); else P0.copy(A).lerp(B, x0);
          P1.copy(A).lerp(B, x0 + gew[i]);
          const h = o.hoehe * o.staerke * hoehen[i] * 4 * u * (1 - u);
          out.copy(P0).lerp(P1, u); out.y += h;
          return { i, u };
        }
        t0 += dt; x0 += gew[i];
      }
      return { i: 2, u: 1 };
    }
    return {
      objekt: g,
      update(l, info) {
        const D = Math.max(0.3, info.dauer);
        // Start am Boden unter dem Objekt, Ziel (Welt) → lokal
        const p = g.position;
        A.set(0, -p.y + 0.15, 0);
        S0.set(0, 0, 0);
        if (Array.isArray(o.nach)) B.set(o.nach[0] - p.x, o.nach[1] - p.y + 0.15, o.nach[2] - p.z); else B.set(0, -p.y + 0.15, 8);
        const tt = Math.min(l, D);
        const kopf = bahn(tt, D, V);
        const laeuft = l <= D;
        // Spur
        for (let i = 0; i < T; i++) {
          const s = spur[i];
          const ti = tt - i * 0.012;
          if (!laeuft || ti < 0) { s.visible = false; continue; }
          bahn(ti, D, s.position);
          const k = 1 - i / T;
          const gr = (i < 3 ? 0.55 : 0.75) * o.staerke * (0.55 + 0.45 * hoehen[kopf.i]) * (0.35 + 0.65 * k);
          s.scale.setScalar(gr);
          s.material.opacity = Math.min(1, 1.2 * k);
          s.visible = true;
        }
        // Zickzack um den Kopf und entlang der Spur
        netz.start();
        if (laeuft) {
          const r = rng(seed, Math.floor(l / 0.045));
          for (let b = 0; b < 5; b++) {
            const a = [V.x, V.y, V.z];
            const len = (0.5 + 0.7 * r()) * o.staerke;
            const e = [V.x + (r() - 0.5) * len * 2, V.y + (r() - 0.3) * len, V.z + (r() - 0.5) * len * 2];
            zickzack(netz, r, a, e, 5, 0.25 * o.staerke, 0.05 * o.staerke);
          }
          const hinten = new THREE.Vector3();
          bahn(Math.max(0, tt - 0.1), D, hinten);
          zickzack(netz, r, [hinten.x, hinten.y, hinten.z], [V.x, V.y, V.z], 6, 0.3 * o.staerke, 0.08 * o.staerke);
        }
        netz.ende();
        // Ringe an den Aufsetzern
        let t0 = 0, x0 = 0;
        for (let i = 0; i < 3; i++) {
          t0 += D * anteil[i]; x0 += gew[i];
          const seit = l - t0;
          const m = ringe[i], f = flecken[i];
          if (seit < 0 || seit > 1.2) { m.visible = false; f.visible = false; continue; }
          m.visible = true; f.visible = true;
          m.position.copy(A).lerp(B, x0); m.position.y = A.y - 0.1;
          f.position.copy(m.position); f.position.y += 0.3;
          const gr = (0.9 + 0.55 * i) * o.staerke;
          const e = EASING.raus(clamp(seit / 0.35));
          m.scale.setScalar(gr * (0.3 + 1.2 * e)); m.material.opacity = 1 - clamp((seit - 0.25) / 0.9);
          f.scale.setScalar(gr * 2.2 * (1 - clamp(seit / 0.4))); f.material.opacity = 1 - clamp(seit / 0.45);
        }
        // Kuppel am Ende
        const nachEnde = l - D;
        if (nachEnde >= -0.02) {
          const e = EASING.raus(clamp(nachEnde / 0.4));
          const R = (0.4 + 2.4 * e) * o.staerke;
          kuppel.visible = kuppel2.visible = true;
          kuppel.position.copy(B); kuppel.position.y = A.y - 0.15; kuppel2.position.copy(kuppel.position);
          kuppel.scale.setScalar(R); kuppel2.scale.setScalar(R * 0.7);
          const k = 1 - clamp((nachEnde - 0.15) / 0.45);
          kuppel.material.uniforms.deckkraft.value = k; kuppel2.material.uniforms.deckkraft.value = 0.8 * k;
        } else { kuppel.visible = kuppel2.visible = false; }
        licht.position.copy(laeuft ? V : B);
        licht.intensity = (laeuft ? 4 : 8 * clamp(1 - nachEnde / 0.6)) * o.staerke;
      },
    };
  },
});

// ---------------------------------------------------------------- Lichtstimmung
registriereLicht({
  name: 'anime_abendrot', aliase: ['anime_sunset'],
  beschreibung: 'Helles Abendrot für Anime-Duelle: tiefe orange Sonne, pink-violetter Himmel, Gesichter bleiben gut sichtbar.',
  werte: {
    himmel_oben: '#5a4f98', himmel_horizont: '#ff9a6a', himmel_unten: '#b07a70', sonne_farbe: '#ff9a5a', sonne_staerke: 3.0, sonne_hoehe: 13, sonne_richtung: -55, sonne_glanz: 1.0,
    hemi_himmel: '#ffc2a2', hemi_boden: '#5a4a52', hemi_staerke: 1.05, fuell_farbe: '#ffcfb0', fuell_staerke: 0.6, nebel_farbe: '#eea085', nebel_nah: 30, nebel_fern: 140,
    belichtung: 1.08, bloom_staerke: 0.5, bloom_schwelle: 0.78, lampen: 0.3, waerme: 0.28, saettigung: 1.15, vignette: 0.3, fenster_himmel: '#ffc7a0',
  },
});
