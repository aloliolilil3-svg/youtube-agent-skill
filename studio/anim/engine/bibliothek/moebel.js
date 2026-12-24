// Möbel und Haushaltsgeräte der Bibliothek – von Orten (fest eingebaut) und Requisiten
// (einzeln platzierbar) gemeinsam benutzt. Jede Funktion: (ctx, o) → THREE.Group,
// Ursprung unten Mitte, Vorderseite +Z, Meter. Öffnende Teile (Türen, Deckel) bekommen
// g.userData.oeffnen(k) mit k = 0 (zu) … 1 (offen); Requisiten setzen den Grundzustand in
// animiere() jedes Bild neu, der Effekt „oeffnen“ überschreibt ihn danach (deterministisch).
// Registriert nichts, kein DOM beim Import.

import { GRAD, TX, ton, instanzen, boxGeo, leuchtMaterial, keineVerdeckung } from './teile.js';

const G = (ctx) => new ctx.THREE.Group();

// ---------------------------------------------------------------- Küche
/** Kühlschrank (rund, Retro). o: { farbe, griff, b, h, t, inhalt: 'essen'|'eis'|'leer', offen } */
export function kuehlschrank(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const b = o.b ?? 0.82, h = o.h ?? 1.78, t = o.t ?? 0.74;
  const farbe = o.farbe || '#e9f1f4';
  const g = G(ctx);
  // Korpus: Rückwand, Seiten, Boden, Deckel (innen hohl, damit die offene Tür etwas zeigt)
  const wand = 0.06;
  g.add(bau.klotz(b, wand, t, farbe, [0, 0.08, 0], { rund: 0.02, rau: 0.35 }));
  g.add(bau.klotz(b, 0.12, t, farbe, [0, h - 0.12, 0], { rund: 0.05, rau: 0.35 }));
  for (const s of [-1, 1]) g.add(bau.klotz(wand, h - 0.08, t, farbe, [s * (b / 2 - wand / 2), 0.08, 0], { rund: 0.02, rau: 0.35 }));
  g.add(bau.klotz(b, h - 0.08, wand, farbe, [0, 0.08, -t / 2 + wand / 2], { rau: 0.35 }));
  g.add(bau.klotz(b - 0.04, 0.08, t - 0.06, '#2f3238', [0, 0, -0.02], { rau: 0.7 }));   // Sockel
  // Innenraum: helles Licht, Fächer, Inhalt
  const innen = leuchtMaterial(ctx, '#f4fbff', { tag: 0.55, nacht: 0.9, leucht: '#dff3ff', rau: 0.5 });
  const iw = new THREE.Mesh(new THREE.PlaneGeometry(b - 2 * wand, h - 0.3), innen);
  iw.position.set(0, h / 2, -t / 2 + wand + 0.005); g.add(iw);
  const faecher = [0.45, 0.85, 1.22];
  for (const y of faecher) g.add(bau.klotz(b - 2 * wand - 0.01, 0.02, t - 0.18, '#d6eef7', [0, y, -0.04], { material: bau.material('#d6eef7', { rau: 0.15, deckkraft: 0.7 }), schatten: false }));
  const r = ctx.zufall;
  const inhalt = o.inhalt || 'essen';
  if (inhalt !== 'leer') {
    const farben = inhalt === 'eis' ? ['#f6a5c0', '#fff3c4', '#8b5a3c', '#9fe8c8', '#ffd23f', '#c3a6ec', '#ffffff'] : ['#f7cf2d', '#e0403a', '#46a83a', '#ffffff', '#ff8a1f', '#7ec8f2'];
    const liste = [];
    for (let f = 0; f < (inhalt === 'eis' ? 5 : 4); f++) {
      const y0 = f === 0 ? 0.15 : f === 1 ? 0.47 : f === 2 ? 0.87 : f === 3 ? 1.24 : 1.5;
      let x = -b / 2 + wand + 0.06;
      while (x < b / 2 - wand - 0.08) {
        const w = inhalt === 'eis' ? 0.16 : 0.08 + r() * 0.1, hh = inhalt === 'eis' ? 0.12 : 0.1 + r() * 0.18;
        liste.push({ pos: [x + w / 2, y0 + hh / 2, -0.1 + (r() - 0.5) * 0.12], s: [w, hh, inhalt === 'eis' ? 0.16 : 0.09 + r() * 0.06], farbe: farben[Math.floor(r() * farben.length)] });
        x += w + 0.012;
      }
    }
    const m = instanzen(ctx, boxGeo(ctx, 1, 1, 1), bau.material('#ffffff', { rau: 0.5 }), liste, { schatten: false, farben: true });
    m.userData.keine_verdeckung = true;
    g.add(m);
  }
  // Tür (Scharnier links von vorn gesehen, bei x = −b/2)
  const tuer = G(ctx);
  const tk = bau.klotz(b, h - 0.12, 0.09, farbe, [b / 2, 0.08, 0.045], { rund: 0.04, rau: 0.3 });
  tuer.add(tk);
  const griffF = o.griff || '#c8ccd4';
  tuer.add(bau.klotz(0.06, 0.55, 0.06, griffF, [b - 0.12, h * 0.48, 0.12], { rund: 0.025, metall: 0.38, rau: 0.2 }));
  tuer.add(bau.klotz(b - 0.12, 0.03, 0.02, ton(farbe.startsWith('#') ? farbe : '#e9f1f4', -0.1), [b / 2, h * 0.73, 0.095], { rau: 0.4, schatten: false }));
  // Türfächer innen
  for (const y of [0.4, 0.85, 1.25]) tuer.add(bau.klotz(b - 0.16, 0.12, 0.08, '#d6eef7', [b / 2, y, -0.04], { rau: 0.3, schatten: false }));
  tuer.position.set(-b / 2, 0, t / 2);
  g.add(tuer);
  g.userData.tuer = tuer;
  g.userData.oeffnen = (k) => { tuer.rotation.y = -k * 105 * GRAD; iw.visible = k > 0.02; };
  g.userData.oeffnen(o.offen ?? 0);
  return g;
}

/** Toaster mit zwei Toastscheiben (oeffnen = Toast springt heraus). */
export function toaster(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const farbe = o.farbe || '#d9534f';
  g.add(bau.klotz(0.34, 0.22, 0.2, farbe, [0, 0.02, 0], { rund: 0.06, rau: 0.25, metall: 0.2 }));
  g.add(bau.klotz(0.3, 0.02, 0.17, '#2f3238', [0, 0.235, 0], { rau: 0.6, schatten: false }));
  for (const s of [-1, 1]) g.add(bau.klotz(0.04, 0.03, 0.18, '#2f3238', [s * 0.08, 0.0, 0], { rau: 0.6 }));
  g.add(bau.klotz(0.03, 0.04, 0.05, '#2f3238', [0.19, 0.16, 0], { rau: 0.5 }));
  g.add(bau.zylinder(0.022, 0.022, 0.02, '#c8ccd4', { pos: [0.09, 0.08, 0.105], rot: [Math.PI / 2, 0, 0], segmente: 12, metall: 0.38, rau: 0.2 }));
  const toast = G(ctx);
  for (const s of [-1, 1]) {
    toast.add(bau.klotz(0.13, 0.13, 0.025, '#d9a05b', [0, 0, s * 0.045], { rund: 0.02, rau: 0.9 }));
    toast.add(bau.klotz(0.115, 0.115, 0.027, '#f1d08f', [0, 0.008, s * 0.045], { rund: 0.02, rau: 0.9, schatten: false }));
  }
  toast.position.y = 0.12;
  g.add(toast);
  g.userData.oeffnen = (k) => { toast.position.y = 0.12 + k * 0.17; toast.rotation.z = k * 0.15; };
  g.userData.oeffnen(o.offen ?? 0);
  return g;
}

/** Herd mit Backofen (Front +Z). */
export function herd(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const b = o.b ?? 0.62, farbe = o.farbe || '#f2f2ee';
  g.add(bau.klotz(b, 0.9, 0.6, farbe, [0, 0, 0], { rund: 0.02, rau: 0.4 }));
  g.add(bau.klotz(b, 0.03, 0.6, '#1d1d22', [0, 0.9, 0], { rau: 0.2 }));
  for (const [x, z] of [[-0.15, -0.13], [0.15, -0.13], [-0.15, 0.13], [0.15, 0.13]]) g.add(bau.zylinder(0.09, 0.09, 0.012, '#3a3a40', { pos: [x, 0.936, z], segmente: 16, rau: 0.5, schatten: false }));
  g.add(bau.klotz(b - 0.08, 0.45, 0.02, '#26262c', [0, 0.18, 0.3], { rau: 0.15 }));
  g.add(bau.klotz(b - 0.14, 0.03, 0.04, '#c8ccd4', [0, 0.68, 0.32], { metall: 0.38, rau: 0.2 }));
  for (let i = 0; i < 4; i++) g.add(bau.zylinder(0.025, 0.025, 0.03, '#2f3238', { pos: [-0.21 + i * 0.14, 0.8, 0.31], rot: [Math.PI / 2, 0, 0], segmente: 10, schatten: false }));
  return g;
}

/** Küchenzeile: Unterschränke mit Arbeitsplatte, Spüle, Herd, Oberschränke. o: { b, farbe, platte, herd_x, spuele_x, oben: true } */
export function kuechenzeile(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const b = o.b ?? 3.6, farbe = o.farbe || '#9fd3c7', platte = o.platte || '#e8e1d3';
  const herdX = o.herd_x ?? 0.6, spueleX = o.spuele_x ?? -0.8;
  const segmente = [];
  // Unterschränke um den Herd herum
  const links = -b / 2, rechts = b / 2;
  const hb = 0.62;
  const schrank = (x0, x1) => {
    const w = x1 - x0;
    if (w < 0.05) return;
    g.add(bau.klotz(w, 0.84, 0.58, farbe, [(x0 + x1) / 2, 0.06, -0.01], { rau: 0.55 }));
    const n = Math.max(1, Math.round(w / 0.6));
    for (let i = 0; i < n; i++) {
      const cx = x0 + (w / n) * (i + 0.5);
      g.add(bau.klotz(w / n - 0.03, 0.72, 0.02, ton(farbe, 0.08), [cx, 0.1, 0.29], { rund: 0.008, rau: 0.5, schatten: false }));
      g.add(bau.klotz(0.12, 0.025, 0.03, '#c8ccd4', [cx, 0.74, 0.31], { metall: 0.38, rau: 0.25, schatten: false }));
    }
    segmente.push([x0, x1]);
  };
  schrank(links, herdX - hb / 2);
  schrank(herdX + hb / 2, rechts);
  g.add(bau.klotz(b, 0.06, 0.62, '#2f3238', [0, 0, -0.02], { rau: 0.8, schatten: false }));
  const h = herd(ctx, { b: hb }); h.position.set(herdX, 0, -0.02); g.add(h);
  // Arbeitsplatte mit Spülbecken
  for (const [x0, x1] of segmente) g.add(bau.klotz(x1 - x0, 0.05, 0.64, platte, [(x0 + x1) / 2, 0.9, 0], { rau: 0.35 }));
  const becken = bau.klotz(0.62, 0.012, 0.42, '#c8ccd4', [spueleX, 0.945, 0], { metall: 0.32, rau: 0.2, schatten: false });
  g.add(becken);
  const hahn = G(ctx);
  hahn.add(bau.zylinder(0.02, 0.02, 0.3, '#c8ccd4', { pos: [0, 0.15, 0], segmente: 10, metall: 0.41, rau: 0.15 }));
  hahn.add(bau.zylinder(0.018, 0.018, 0.2, '#c8ccd4', { pos: [0, 0.3, 0.09], rot: [Math.PI / 2, 0, 0], segmente: 10, metall: 0.41, rau: 0.15 }));
  hahn.position.set(spueleX, 0.95, -0.24); g.add(hahn);
  if (o.oben !== false) {
    for (const [x0, x1] of [[links, spueleX - 0.45], [spueleX + 0.45, rechts]]) {
      const w = x1 - x0; if (w < 0.3) continue;
      g.add(bau.klotz(w, 0.7, 0.35, farbe, [(x0 + x1) / 2, 1.55, -0.13], { rau: 0.55 }));
      const n = Math.max(1, Math.round(w / 0.55));
      for (let i = 0; i < n; i++) {
        const cx = x0 + (w / n) * (i + 0.5);
        g.add(bau.klotz(w / n - 0.03, 0.62, 0.02, ton(farbe, 0.08), [cx, 1.59, 0.05], { rund: 0.008, rau: 0.5, schatten: false }));
        g.add(bau.klotz(0.025, 0.12, 0.03, '#c8ccd4', [cx + (i % 2 ? -1 : 1) * (w / n / 2 - 0.08), 1.65, 0.07], { metall: 0.38, rau: 0.25, schatten: false }));
      }
    }
    // Dunstabzug über dem Herd
    const d = bau.klotz(0.66, 0.16, 0.45, '#c8ccd4', [herdX, 1.62, -0.08], { metall: 0.26, rau: 0.3 }); g.add(d);
    g.add(bau.klotz(0.26, 0.6, 0.24, '#c8ccd4', [herdX, 1.78, -0.18], { metall: 0.26, rau: 0.3 }));
  }
  return g;
}

/** Tisch (Esstisch). o: { b, t, h, farbe, rund: false } */
export function tisch(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const b = o.b ?? 1.4, t = o.t ?? 0.85, h = o.h ?? 0.75, farbe = o.farbe || '#b9834f';
  if (o.rund) {
    g.add(bau.zylinder(b / 2, b / 2, 0.05, farbe, { pos: [0, h - 0.025, 0], segmente: 32, map: bau.TEXTUREN.holz(farbe), rau: 0.55 }));
    g.add(bau.zylinder(0.06, 0.06, h - 0.05, ton(farbe, -0.25), { pos: [0, (h - 0.05) / 2, 0], segmente: 12 }));
    g.add(bau.zylinder(0.3, 0.34, 0.04, ton(farbe, -0.25), { pos: [0, 0.02, 0], segmente: 20 }));
    return g;
  }
  g.add(bau.klotz(b, 0.05, t, farbe, [0, h - 0.05, 0], { rund: 0.015, map: bau.TEXTUREN.holz(farbe), rau: 0.55 }));
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(bau.klotz(0.07, h - 0.05, 0.07, ton(farbe, -0.2), [x * (b / 2 - 0.08), 0, z * (t / 2 - 0.08)], { rau: 0.6 }));
  return g;
}

/** Stuhl (Vorderseite = Blickrichtung des Sitzenden, +Z). o: { farbe, sitz (Höhe), kind } */
export function stuhl(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const s = o.sitz ?? 0.45, farbe = o.farbe || '#a0683c', b = o.kind ? 0.4 : 0.46;
  g.add(bau.klotz(b, 0.05, b, farbe, [0, s - 0.05, 0], { rund: 0.015, rau: 0.6 }));
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(bau.klotz(0.045, s - 0.05, 0.045, ton(farbe, -0.15), [x * (b / 2 - 0.04), 0, z * (b / 2 - 0.04)], { rau: 0.6 }));
  for (const x of [-1, 1]) g.add(bau.klotz(0.045, 0.45, 0.045, ton(farbe, -0.15), [x * (b / 2 - 0.04), s, -b / 2 + 0.03], { rau: 0.6 }));
  g.add(bau.klotz(b, 0.16, 0.04, farbe, [0, s + 0.27, -b / 2 + 0.03], { rund: 0.015, rau: 0.6 }));
  return g;
}

// ---------------------------------------------------------------- Wohnen
/** Sofa (Sitzhöhe ≈ 0.46). o: { farbe, plaetze (2|3), kissen } */
export function sofa(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const n = o.plaetze ?? 3, sf = o.farbe || '#3f6fb5', sd = ton(sf, -0.15);
  const B = n * 0.92 + 0.14;
  g.add(bau.klotz(B, 0.42, 0.95, sd, [0, 0.08, 0], { rund: 0.08, rau: 0.95 }));
  for (let i = 0; i < n; i++) g.add(bau.klotz(0.88, 0.16, 0.85, sf, [(i - (n - 1) / 2) * 0.92, 0.42, 0.04], { rund: 0.07, rau: 0.95 }));
  g.add(bau.klotz(B, 0.7, 0.28, sd, [0, 0.4, -0.38], { rund: 0.1, rau: 0.95 }));
  for (let i = 0; i < n; i++) g.add(bau.klotz(0.86, 0.5, 0.2, sf, [(i - (n - 1) / 2) * 0.95, 0.58, -0.22], { rund: 0.08, rau: 0.95 }));
  for (const s of [-1, 1]) g.add(bau.klotz(0.26, 0.62, 0.95, sd, [s * B / 2, 0.08, 0], { rund: 0.09, rau: 0.95 }));
  for (const [x, z] of [[-1, 0.38], [1, 0.38], [-1, -0.4], [1, -0.4]]) g.add(bau.klotz(0.08, 0.08, 0.08, '#4a3020', [x * (B / 2 - 0.1), 0, z]));
  if (o.kissen !== false) {
    const k = bau.kiste(0.42, 0.36, 0.14, o.kissenfarbe || '#f2c14e', { rund: 0.06, rau: 1 }); k.position.set(-B / 2 + 0.38, 0.76, -0.12); k.rotation.set(-0.25, 0.3, 0.12); g.add(k);
  }
  return g;
}

/** Sessel. */
export function sessel(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#8f4f8f', d = ton(f, -0.12);
  g.add(bau.klotz(1.0, 0.44, 0.9, f, [0, 0.06, 0], { rund: 0.08, rau: 0.95 }));
  g.add(bau.klotz(1.0, 0.65, 0.24, d, [0, 0.4, -0.36], { rund: 0.09, rau: 0.95 }));
  for (const s of [-1, 1]) g.add(bau.klotz(0.22, 0.55, 0.9, d, [s * 0.5, 0.06, 0], { rund: 0.08, rau: 0.95 }));
  return g;
}

/** Stehlampe mit leuchtendem Schirm; licht = schwaches eigenes Punktlicht. */
export function stehlampe(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  g.add(bau.zylinder(0.18, 0.2, 0.04, '#2f3238', { segmente: 18, pos: [0, 0.02, 0] }));
  g.add(bau.zylinder(0.02, 0.02, 1.55, o.stange || '#2f3238', { segmente: 8, pos: [0, 0.8, 0] }));
  const m = leuchtMaterial(ctx, o.farbe || '#fff0d0', { tag: o.leuchtet === false ? 0 : 0.55, nacht: o.leuchtet === false ? 0 : 1.6, leucht: '#ffcf8a', seite: 'beide', rau: 0.9 });
  const schirm = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 0.35, 20, 1, true), m); schirm.position.y = 1.65; g.add(schirm);
  if (o.licht) { const l = new THREE.PointLight('#ffc27a', 0.9, 4, 1.5); l.position.y = 1.6; g.add(l); }
  g.userData.schirm = schirm;
  return g;
}

/** Bett (Liegehöhe ≈ 0.52). o: { farbe (Decke), rahmen, b, l } – Kopfende bei −Z. */
export function bett(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const b = o.b ?? 1.05, l = o.l ?? 2.05, rahmen = o.rahmen || '#c08a5a';
  g.add(bau.klotz(b + 0.08, 0.3, l + 0.08, rahmen, [0, 0.08, 0], { rund: 0.03, map: bau.TEXTUREN.holz(rahmen), rau: 0.6 }));
  g.add(bau.klotz(b, 0.16, l, '#fbf8f1', [0, 0.36, 0], { rund: 0.06, rau: 0.95 }));
  g.add(bau.klotz(b + 0.1, 0.95, 0.08, rahmen, [0, 0.08, -l / 2 - 0.04], { rund: 0.04, map: bau.TEXTUREN.holz(rahmen), rau: 0.6 }));
  g.add(bau.klotz(b + 0.1, 0.55, 0.08, rahmen, [0, 0.08, l / 2 + 0.04], { rund: 0.04, map: bau.TEXTUREN.holz(rahmen), rau: 0.6 }));
  const kissen = bau.kiste(b * 0.7, 0.14, 0.4, '#ffffff', { rund: 0.06, rau: 1 }); kissen.position.set(0, 0.58, -l / 2 + 0.3); kissen.rotation.x = 0.12; g.add(kissen);
  const decke = o.farbe || '#7ec8f2';
  g.add(bau.klotz(b + 0.04, 0.09, l * 0.62, decke, [0, 0.47, l * 0.17], { rund: 0.04, rau: 1 }));
  g.add(bau.klotz(b + 0.04, 0.02, l * 0.12, ton(decke, 0.35), [0, 0.555, l * 0.17 - l * 0.25], { rund: 0.01, rau: 1, schatten: false }));
  for (const s of [-1, 1]) g.add(bau.klotz(0.04, 0.3, l * 0.62, decke, [s * (b / 2 + 0.03), 0.26, l * 0.17], { rau: 1 }));
  return g;
}

/** Regal (Bücher/Spielzeug als Instanzen). o: { b, h, t, farbe, inhalt: 'buecher'|'spielzeug'|'leer', boeden } */
export function regal(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const b = o.b ?? 1.2, h = o.h ?? 1.9, t = o.t ?? 0.36, f = o.farbe || '#8a5a33', n = o.boeden ?? 4;
  for (const s of [-1, 1]) g.add(bau.klotz(0.04, h, t, f, [s * (b / 2 - 0.02), 0, 0], { rau: 0.7 }));
  g.add(bau.klotz(b, h, 0.02, ton(f, -0.15), [0, 0, -t / 2 + 0.01], { rau: 0.8, schatten: false }));
  const ys = [];
  for (let i = 0; i <= n; i++) { const y = 0.05 + (i * (h - 0.09)) / n; ys.push(y); g.add(bau.klotz(b - 0.06, 0.035, t - 0.02, f, [0, y, 0], { rau: 0.7, schatten: i === n })); }
  const r = ctx.zufall;
  if (o.inhalt !== 'leer') {
    const liste = [], kugeln = [];
    const farben = ['#e0403a', '#2f6fdb', '#f7cf2d', '#46a83a', '#8a4fd6', '#ff8a1f', '#2ec4b6', '#f6a5c0'];
    for (let i = 0; i < n; i++) {
      const y0 = ys[i] + 0.0175, frei = ys[i + 1] - ys[i] - 0.05;
      let x = -b / 2 + 0.06;
      while (x < b / 2 - 0.1) {
        if (o.inhalt === 'spielzeug' && r() < 0.35) {
          const rr = Math.min(frei * 0.4, 0.09 + r() * 0.05);
          kugeln.push({ pos: [x + rr, y0 + rr, 0.02], s: rr, farbe: farben[Math.floor(r() * farben.length)] });
          x += rr * 2 + 0.03; continue;
        }
        const bb = o.inhalt === 'spielzeug' ? 0.12 + r() * 0.1 : 0.035 + r() * 0.04, bh = Math.min(frei, (o.inhalt === 'spielzeug' ? 0.12 : 0.22) + r() * 0.1);
        if (r() < 0.07 && o.inhalt !== 'spielzeug') { x += 0.12; continue; }
        liste.push({ pos: [x + bb / 2, y0 + bh / 2, 0.01], s: [bb, bh, t * (o.inhalt === 'spielzeug' ? 0.6 : 0.75)], farbe: farben[Math.floor(r() * farben.length)], rot: r() < 0.06 ? [0, 0, 8] : 0 });
        x += bb + 0.006;
      }
    }
    g.add(instanzen(ctx, boxGeo(ctx, 1, 1, 1), bau.material('#ffffff', { rau: 0.7 }), liste, { schatten: false, farben: true }));
    if (kugeln.length) g.add(instanzen(ctx, new THREE.IcosahedronGeometry(1, 1), bau.material('#ffffff', { rau: 0.5, flach: true }), kugeln, { schatten: false, farben: true }));
  }
  return g;
}

/** Kleiderschrank mit zwei Türen (oeffnen). */
export function schrank(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const b = o.b ?? 1.2, h = o.h ?? 2.0, t = o.t ?? 0.6, f = o.farbe || '#f2e6d0';
  g.add(bau.klotz(b, h, t - 0.04, f, [0, 0, -0.02], { rau: 0.6 }));
  g.add(bau.klotz(b + 0.06, 0.06, t + 0.04, ton(f, -0.1), [0, h, 0], { rau: 0.6 }));
  const tueren = [];
  for (const s of [-1, 1]) {
    const p = G(ctx);
    const tk = bau.klotz(b / 2 - 0.02, h - 0.1, 0.035, f, [-s * (b / 2 - 0.02) / 2, 0.05, 0.0175], { rund: 0.01, rau: 0.55 });
    p.add(tk);
    p.add(bau.klotz(0.03, 0.25, 0.03, '#c8a24a', [-s * (b / 2 - 0.1), h * 0.5, 0.05], { metall: 0.32, rau: 0.3 }));
    p.position.set(s * (b / 2 - 0.01), 0, t / 2 - 0.02);
    g.add(p); tueren.push([p, s]);
  }
  g.add(bau.klotz(b - 0.06, h - 0.12, 0.02, ton(f, -0.3), [0, 0.06, -t / 2 + 0.04], { rau: 0.9, schatten: false }));
  g.userData.oeffnen = (k) => { for (const [p, s] of tueren) p.rotation.y = s * k * 100 * GRAD; };
  g.userData.oeffnen(o.offen ?? 0);
  return g;
}

/** Kommode / Nachttisch. */
export function kommode(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const b = o.b ?? 0.9, h = o.h ?? 0.8, t = o.t ?? 0.45, f = o.farbe || '#f2e6d0';
  g.add(bau.klotz(b, h, t, f, [0, 0.04, 0], { rund: 0.015, rau: 0.6 }));
  const n = Math.max(1, Math.round(h / 0.26));
  for (let i = 0; i < n; i++) {
    const y = 0.08 + ((h - 0.08) / n) * (i + 0.5);
    g.add(bau.klotz(b - 0.06, (h - 0.1) / n - 0.03, 0.02, ton(f, 0.06), [0, y - ((h - 0.1) / n - 0.03) / 2, t / 2], { rau: 0.55, schatten: false }));
    g.add(bau.kugel(0.025, '#c8a24a', { detail: 1, metall: 0.26, rau: 0.3, pos: [0, y, t / 2 + 0.03] }));
  }
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(bau.klotz(0.05, 0.05, 0.05, ton(f, -0.4), [x * (b / 2 - 0.05), 0, z * (t / 2 - 0.05)]));
  return g;
}

/** Fernseher auf Lowboard; Bildschirm-Mesh in userData.schirm. */
export function fernseher(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  if (o.lowboard !== false) g.add(bau.klotz(1.6, 0.45, 0.42, o.farbe || '#efe7da', [0, 0, 0], { rund: 0.03, rau: 0.6 }));
  const y = o.lowboard !== false ? 0.45 : 0;
  g.add(bau.klotz(0.3, 0.05, 0.2, '#1d1d22', [0, y, -0.05], { rau: 0.3 }));
  g.add(bau.klotz(0.06, 0.18, 0.04, '#1d1d22', [0, y + 0.05, -0.08], { rau: 0.3 }));
  g.add(bau.klotz(1.22, 0.72, 0.06, '#1d1d22', [0, y + 0.2, -0.08], { rund: 0.02, rau: 0.3 }));
  const schirm = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 0.63), new THREE.MeshStandardMaterial({ color: 0x0b0d12, roughness: 0.2 }));
  schirm.position.set(0, y + 0.56, -0.045); g.add(schirm);
  g.userData.schirm = schirm;
  return g;
}

/** Waschmaschine (Bullauge öffnet). */
export function waschmaschine(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#f4f6f6';
  g.add(bau.klotz(0.6, 0.85, 0.58, f, [0, 0, 0], { rund: 0.03, rau: 0.35 }));
  g.add(bau.klotz(0.56, 0.12, 0.02, '#dfe3e6', [0, 0.7, 0.29], { rau: 0.4, schatten: false }));
  g.add(bau.zylinder(0.035, 0.035, 0.03, '#8c8f96', { pos: [0.18, 0.76, 0.31], rot: [Math.PI / 2, 0, 0], segmente: 14, schatten: false }));
  const tuer = G(ctx);
  const ring = bau.torus(0.17, 0.035, '#c8ccd4', { metall: 0.32, rau: 0.2 }); ring.position.set(0.19, 0, 0); tuer.add(ring);
  const glas = new THREE.Mesh(new THREE.CircleGeometry(0.17, 24), new THREE.MeshStandardMaterial({ color: 0x6fa8c9, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.75 }));
  glas.position.set(0.19, 0, 0.01); tuer.add(glas);
  tuer.position.set(-0.19, 0.36, 0.31);
  g.add(tuer);
  const trommel = new THREE.Mesh(new THREE.CircleGeometry(0.17, 24), bau.material('#5b7f9a', { rau: 0.5 }));
  trommel.position.set(0, 0.36, 0.292); g.add(trommel);
  g.userData.oeffnen = (k) => { tuer.rotation.y = -k * 110 * GRAD; };
  g.userData.oeffnen(o.offen ?? 0);
  return g;
}

/** Wanduhr mit Zeigern (uhrzeit "HH:MM"); Vorderseite +Z, Ursprung unten Mitte (Rückseite). */
export function wanduhr(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const r = o.radius ?? 0.22;
  g.add(bau.zylinder(r, r, 0.05, o.farbe || '#e0403a', { pos: [0, 0, 0.025], rot: [Math.PI / 2, 0, 0], segmente: 32, rau: 0.4 }));
  const blatt = new THREE.Mesh(new THREE.CircleGeometry(r * 0.86, 32), bau.material('#fffdf5', { rau: 0.6 }));
  blatt.position.z = 0.052; g.add(blatt);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; const m = bau.kiste(i % 3 ? 0.012 : 0.022, r * (i % 3 ? 0.1 : 0.16), 0.006, '#1d1d22', { schatten: false }); m.position.set(Math.sin(a) * r * 0.72, Math.cos(a) * r * 0.72, 0.056); m.rotation.z = -a; g.add(m); }
  const [hh, mm] = String(o.uhrzeit || '10:00').split(':').map(Number);
  const zeiger = (laenge, dicke, winkel, z) => { const p = G(ctx); const m = bau.kiste(dicke, laenge, 0.008, '#1d1d22', { pos: [0, laenge / 2 - 0.02, 0], schatten: false }); p.add(m); p.position.z = z; p.rotation.z = -winkel; return p; };
  g.add(zeiger(r * 0.5, 0.025, (((hh % 12) + (mm || 0) / 60) / 12) * Math.PI * 2, 0.062));
  g.add(zeiger(r * 0.74, 0.016, ((mm || 0) / 60) * Math.PI * 2, 0.068));
  g.add(bau.zylinder(0.016, 0.016, 0.02, '#1d1d22', { pos: [0, 0, 0.07], rot: [Math.PI / 2, 0, 0], segmente: 10, schatten: false }));
  // Ursprung unten Mitte (wie alle Requisiten): an der Wand pos.y = Unterkante der Uhr
  const h = G(ctx); g.position.y = r; h.add(g);
  return h;
}

/** Topfpflanze. */
export function pflanze(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const s = o.groesse ?? 1;
  g.add(bau.zylinder(0.22 * s, 0.17 * s, 0.42 * s, o.topf || '#c96a3b', { segmente: 16, pos: [0, 0.21 * s, 0] }));
  for (let i = 0; i < 6; i++) { const b = bau.kugel(0.24 * s, ['#3f9b2f', '#4cae36'][i % 2], { detail: 1 }); b.scale.set(0.7, 1.4, 0.7); b.position.set(Math.cos(i) * 0.16 * s, (0.75 + (i % 3) * 0.12) * s, Math.sin(i) * 0.16 * s); b.rotation.z = Math.cos(i * 2) * 0.4; g.add(b); }
  return g;
}

/** Teppich (flach). */
export function teppich(ctx, b, t, f1 = '#c0504d', f2 = '#f3d9a4') {
  const { bau } = ctx;
  const m = bau.ebene(b, t, '#ffffff', { map: bau.TEXTUREN.teppich(f1, f2), rau: 1, rot: [-Math.PI / 2, 0, 0], pos: [0, 0.008, 0] });
  m.receiveShadow = true;
  return m;
}

// ---------------------------------------------------------------- Schule
/** Schultisch für Kinder (Platte 0.62 m) mit Ablagefach; Vorderseite (+Z) = Seite des Kindes. */
export function schulbank(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const b = o.b ?? 0.75, t = o.t ?? 0.52, h = o.h ?? 0.62;
  const platte = o.farbe || '#d9b27c', gestell = o.gestell || '#4a6fa5';
  g.add(bau.klotz(b, 0.035, t, platte, [0, h - 0.035, 0], { rund: 0.01, map: bau.TEXTUREN.holz(platte), rau: 0.55 }));
  g.add(bau.klotz(b - 0.08, 0.1, t - 0.12, gestell, [0, h - 0.16, -0.03], { rau: 0.5, metall: 0.2 }));
  for (const x of [-1, 1]) {
    g.add(bau.klotz(0.04, h - 0.04, 0.04, gestell, [x * (b / 2 - 0.05), 0, 0], { metall: 0.3, rau: 0.4 }));
    g.add(bau.klotz(0.05, 0.03, t - 0.06, gestell, [x * (b / 2 - 0.05), 0, 0], { metall: 0.3, rau: 0.4 }));
  }
  return g;
}

/** Schulstuhl für Kinder (Sitzhöhe 0.36). */
export function schulstuhl(ctx, o = {}) {
  return stuhl(ctx, { sitz: o.sitz ?? 0.36, farbe: o.farbe || '#e0703a', kind: true });
}

/** Tafel (Rahmen + Fläche); Fläche in userData.flaeche (für Textflächen). */
export function tafel(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const b = o.b ?? 3.2, h = o.h ?? 1.25;
  g.add(bau.kiste(b + 0.12, h + 0.12, 0.05, o.rahmen || '#8a5a33', { pos: [0, 0, 0.025], rau: 0.7 }));
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: TX(ctx).tafel(o.farbe || '#2f4f3a'), roughness: 0.92 });
  const f = new THREE.Mesh(new THREE.PlaneGeometry(b, h), mat); f.position.z = 0.052; f.receiveShadow = true; g.add(f);
  g.add(bau.kiste(b, 0.05, 0.1, o.rahmen || '#8a5a33', { pos: [0, -h / 2 - 0.05, 0.08], rau: 0.7 }));
  const kreide = bau.kiste(0.09, 0.02, 0.02, '#ffffff', { pos: [b * 0.3, -h / 2 - 0.015, 0.1], schatten: false }); g.add(kreide);
  const schwamm = bau.kiste(0.14, 0.05, 0.06, '#f7cf2d', { rund: 0.015, pos: [-b * 0.32, -h / 2 + 0.0, 0.1], schatten: false }); g.add(schwamm);
  g.userData.flaeche = f;
  return g;
}

// ---------------------------------------------------------------- Läden
/** Supermarktregal (doppelseitig nicht nötig: Vorderseite +Z) mit Waren als Instanzen. o: { b, h, t, ebenen, farbe, ware: 'bunt'|'dosen'|'flaschen'|'obst' } */
export function ladenregal(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const b = o.b ?? 3, h = o.h ?? 1.9, t = o.t ?? 0.55, n = o.ebenen ?? 5, f = o.farbe || '#e9edf0';
  g.add(bau.klotz(b, h, 0.06, f, [0, 0, -t / 2 + 0.03], { rau: 0.5 }));
  for (const s of [-1, 1]) g.add(bau.klotz(0.05, h, t, f, [s * (b / 2 - 0.025), 0, 0], { rau: 0.5 }));
  g.add(bau.klotz(b, 0.14, t, ton(f, -0.25), [0, 0, 0], { rau: 0.6 }));
  const ys = [];
  for (let i = 0; i < n; i++) { const y = 0.14 + (i * (h - 0.25)) / (n - 1 || 1); ys.push(y); if (i) g.add(bau.klotz(b - 0.1, 0.03, t - 0.06, f, [0, y - 0.03, 0.02], { rau: 0.5, schatten: false })); }
  // Preisleisten
  for (const y of ys) g.add(bau.klotz(b - 0.1, 0.04, 0.012, '#fff6a8', [0, y - 0.05, t / 2 - 0.005], { rau: 0.6, schatten: false }));
  const r = ctx.zufall;
  const farben = o.farben || ['#e0403a', '#2f6fdb', '#f7cf2d', '#46a83a', '#ff8a1f', '#ffffff', '#8a4fd6', '#2ec4b6', '#f6a5c0'];
  const kisten = [], dosen = [];
  ys.forEach((y0, i) => {
    const frei = (i + 1 < ys.length ? ys[i + 1] - y0 : 0.38) - 0.06;
    let x = -b / 2 + 0.08;
    const art = o.ware === 'bunt' ? (i % 2 ? 'dosen' : 'kisten') : o.ware || 'kisten';
    const fx = farben[Math.floor(r() * farben.length)];
    while (x < b / 2 - 0.12) {
      if (art === 'dosen' || art === 'flaschen') {
        const rr = art === 'flaschen' ? 0.045 : 0.05, hh = Math.min(frei, art === 'flaschen' ? 0.3 : 0.13);
        for (const z of [0.12, -0.02]) dosen.push({ pos: [x + rr, y0 + hh / 2, z], s: [rr, hh, rr], farbe: r() < 0.7 ? fx : farben[Math.floor(r() * farben.length)] });
        x += rr * 2 + 0.012;
      } else {
        const w = 0.12 + r() * 0.1, hh = Math.min(frei, 0.16 + r() * 0.12);
        kisten.push({ pos: [x + w / 2, y0 + hh / 2, 0.02], s: [w, hh, t - 0.18], farbe: r() < 0.6 ? fx : farben[Math.floor(r() * farben.length)] });
        x += w + 0.01;
      }
    }
  });
  if (kisten.length) g.add(instanzen(ctx, boxGeo(ctx, 1, 1, 1), bau.material('#ffffff', { rau: 0.55 }), kisten, { schatten: false, farben: true }));
  if (dosen.length) g.add(instanzen(ctx, new THREE.CylinderGeometry(1, 1, 1, 10), bau.material('#ffffff', { rau: 0.35, metall: 0.2 }), dosen, { schatten: false, farben: true }));
  return g;
}

/** Tiefkühltruhe (Glasdeckel gleitet auf; Eis darin). o: { b, farbe, offen } */
export function tiefkuehltruhe(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const b = o.b ?? 1.8, t = 0.85, h = 0.85, f = o.farbe || '#f2f6f8';
  const w = 0.07;
  g.add(bau.klotz(b, 0.12, t, '#3a3d44', [0, 0, 0], { rau: 0.7 }));
  g.add(bau.klotz(b, h - 0.12, w, f, [0, 0.12, t / 2 - w / 2], { rund: 0.02, rau: 0.35 }));
  g.add(bau.klotz(b, h - 0.12, w, f, [0, 0.12, -t / 2 + w / 2], { rund: 0.02, rau: 0.35 }));
  for (const s of [-1, 1]) g.add(bau.klotz(w, h - 0.12, t, f, [s * (b / 2 - w / 2), 0.12, 0], { rund: 0.02, rau: 0.35 }));
  g.add(bau.klotz(b - 0.04, 0.04, 0.02, '#4aa3df', [0, 0.45, t / 2 + 0.002], { rau: 0.4, schatten: false }));
  // eisiges Inneres
  const innen = leuchtMaterial(ctx, '#e8f8ff', { tag: 0.6, nacht: 0.9, leucht: '#bfe9ff', rau: 0.6 });
  const boden = new THREE.Mesh(new THREE.PlaneGeometry(b - 2 * w, t - 2 * w), innen);
  boden.rotation.x = -Math.PI / 2; boden.position.y = 0.42; g.add(boden);
  const r = ctx.zufall;
  const liste = [];
  const farben = ['#f6a5c0', '#fff3c4', '#8b5a3c', '#9fe8c8', '#ffd23f', '#c3a6ec', '#7ec8f2', '#ff8a8a'];
  for (let i = 0; i < Math.floor((b - 0.2) / 0.19); i++) for (let j = 0; j < 3; j++) {
    const hh = 0.1 + r() * 0.12;
    liste.push({ pos: [-b / 2 + w + 0.12 + i * 0.19, 0.42 + hh / 2 + (r() < 0.3 ? 0.08 : 0), -0.22 + j * 0.22], s: [0.16, hh, 0.18], rot: (r() - 0.5) * 20, farbe: farben[Math.floor(r() * farben.length)] });
  }
  const eis = instanzen(ctx, boxGeo(ctx, 1, 1, 1), bau.material('#ffffff', { rau: 0.5 }), liste, { schatten: false, farben: true });
  eis.userData.keine_verdeckung = true;
  g.add(eis);
  // zwei Glasschiebedeckel
  const glas = new THREE.MeshStandardMaterial({ color: 0xdff6ff, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.38, depthWrite: false });
  const deckel = [];
  for (const s of [-1, 1]) {
    const d = G(ctx);
    const p = new THREE.Mesh(new THREE.BoxGeometry(b / 2 - 0.02, 0.02, t - 0.08), glas); p.userData.keine_verdeckung = true; d.add(p);
    d.add(bau.klotz(b / 2 - 0.02, 0.03, 0.04, '#c8ccd4', [0, -0.01, (t - 0.08) / 2], { metall: 0.26, rau: 0.3, schatten: false }));
    d.position.set(s * (b / 4), h + (s > 0 ? 0.03 : 0.01), 0);
    g.add(d); deckel.push([d, s]);
  }
  g.userData.oeffnen = (k) => { for (const [d, s] of deckel) if (s > 0) d.position.x = b / 4 - k * (b / 2 - 0.06); };
  g.userData.oeffnen(o.offen ?? 0);
  return g;
}

/** Kassentisch mit Band und Kasse; Kasse zeigt nach +Z. */
export function kasse(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  g.add(bau.klotz(2.2, 0.85, 0.7, o.farbe || '#3f6fb5', [0, 0, 0], { rund: 0.02, rau: 0.5 }));
  g.add(bau.klotz(1.5, 0.03, 0.42, '#26262c', [-0.3, 0.85, 0], { rau: 0.4 }));
  g.add(bau.klotz(0.6, 0.02, 0.5, '#c8ccd4', [0.75, 0.85, 0], { metall: 0.26, rau: 0.3 }));
  g.add(bau.klotz(0.34, 0.14, 0.3, '#2f3238', [0.75, 0.87, -0.12], { rund: 0.02, rau: 0.4 }));
  const s = bau.klotz(0.3, 0.22, 0.04, '#1d1d22', [0.75, 1.02, -0.2], { rau: 0.3 }); s.rotation.x = -0.35; g.add(s);
  const anzeige = bau.kiste(0.24, 0.12, 0.01, '#3ec1d3', { leuchten: 0.8, pos: [0.75, 1.12, -0.165], schatten: false }); anzeige.rotation.x = -0.35; g.add(anzeige);
  return g;
}

/** Einkaufswagen (Drahtkorb aus dünnen Stäben). */
export function einkaufswagen(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#c8ccd4';
  const m = bau.material(f, { metall: 0.32, rau: 0.3 });
  const stab = (x0, y0, z0, x1, y1, z1, d = 0.012) => {
    const a = new THREE.Vector3(x0, y0, z0), b = new THREE.Vector3(x1, y1, z1);
    const L = a.distanceTo(b);
    const c = new THREE.Mesh(boxGeo(ctx, d, L, d), m);
    c.position.copy(a).add(b).multiplyScalar(0.5);
    c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    c.castShadow = true;
    g.add(c);
  };
  const B = 0.52, y0 = 0.45, y1 = 0.85, zv = 0.4, zh = -0.42;
  for (let i = 0; i <= 6; i++) { const x = -B / 2 + (i * B) / 6; stab(x, y0, zv, x, y1, zv + 0.06); stab(x, y0, zh, x, y1, zh); stab(x, y0, zh, x, y0, zv); }
  for (let i = 0; i <= 5; i++) { const z = zh + (i * (zv - zh)) / 5; stab(-B / 2, y0, z, -B / 2, y1, z); stab(B / 2, y0, z, B / 2, y1, z); }
  for (const y of [y0, (y0 + y1) / 2, y1]) { stab(-B / 2, y, zh, B / 2, y, zh); stab(-B / 2, y, zv, B / 2, y, zv); stab(-B / 2, y, zh, -B / 2, y, zv); stab(B / 2, y, zh, B / 2, y, zv); }
  stab(-B / 2, y1, zh, -B / 2, 1.0, zh - 0.15, 0.02); stab(B / 2, y1, zh, B / 2, 1.0, zh - 0.15, 0.02);
  g.add(bau.zylinder(0.025, 0.025, B + 0.04, o.griff || '#e0403a', { pos: [0, 1.0, zh - 0.15], rot: [0, 0, Math.PI / 2], segmente: 10, rau: 0.4 }));
  for (const [x, z] of [[-1, 0.36], [1, 0.36], [-1, -0.38], [1, -0.38]]) { stab(x * 0.22, 0.1, z, x * B / 2, y0, z); const r = bau.zylinder(0.06, 0.06, 0.04, '#2f3238', { pos: [x * 0.22, 0.06, z], rot: [0, 0, Math.PI / 2], segmente: 12 }); g.add(r); }
  stab(-0.22, 0.12, -0.38, 0.22, 0.12, -0.38); stab(-0.22, 0.12, 0.36, 0.22, 0.12, 0.36);
  return g;
}

export { keineVerdeckung };
