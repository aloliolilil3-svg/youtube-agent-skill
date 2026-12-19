// Gemeinsame Bauteile der Bibliothek (Orte, Requisiten, Effekte): Innenräume im Puppenhaus-
// Prinzip mit Fenster-/Türöffnungen, zusätzliche prozedurale Texturen, Instanzen, Lampen,
// Bäume, Büsche, Bänke, Zäune, Laternen, Häuser, Wolken, Hügel, Wasser.
//
// Diese Datei registriert nichts und fasst beim Import weder DOM noch WebGL an – THREE und die
// Bau-Helfer kommen immer über ctx ({ THREE, bau, zufall, … }). Sie liegt bewusst NICHT in einem
// Erweiterungsordner (orte/, requisiten/ …), damit sie nicht selbst als Erweiterung geladen wird.

export const GRAD = Math.PI / 180;

/** Gruppe aus Kindern (null wird übersprungen). */
export function gruppe(ctx, ...kinder) {
  const g = new ctx.THREE.Group();
  for (const k of kinder.flat()) if (k) g.add(k);
  return g;
}

/** Position, Drehung um Y (Grad) und Skalierung setzen; gibt das Objekt zurück. */
export function setze(obj, x = 0, y = 0, z = 0, drehGrad = 0, s = 1) {
  obj.position.set(x, y, z);
  obj.rotation.y = drehGrad * GRAD;
  if (s !== 1) obj.scale.setScalar(s);
  return obj;
}

/** Schatten für ein ganzes Objekt setzen. */
export function schatten(obj, werfen = true, empfangen = true) {
  obj.traverse((o) => { if (o.isMesh) { o.castShadow = werfen; o.receiveShadow = empfangen; } });
  return obj;
}

/** Objekt (und Kinder) aus der Sichtprüfung der Kamera nehmen (Zierrat, Blätter, Lampen). */
export function keineVerdeckung(obj) {
  obj.traverse((o) => { if (o.isMesh) o.userData.keine_verdeckung = true; });
  return obj;
}

// ---------------------------------------------------------------- Texturen
const wiederholCache = new Map();
/** Kopie einer Textur mit Wiederholung (gecacht). */
export function wiederhole(ctx, tex, rx = 1, ry = 1) {
  const k = `${tex.uuid}|${rx}|${ry}`;
  if (wiederholCache.has(k)) return wiederholCache.get(k);
  const c = tex.clone();
  c.wrapS = c.wrapT = ctx.THREE.RepeatWrapping;
  c.repeat.set(rx, ry);
  c.needsUpdate = true;
  wiederholCache.set(k, c);
  return c;
}

const hx = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
/** "#rrggbb" heller (k > 0) oder dunkler (k < 0), ohne Import von farben.js-Namen. */
export function ton(f, k) {
  const h = f.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  const z = k >= 0 ? 255 : 0, a = Math.abs(k);
  return `#${hx(r + (z - r) * a)}${hx(g + (z - g) * a)}${hx(b + (z - b) * a)}`;
}

/** Zusätzliche Texturen (deterministisch, gecacht über den Schlüssel). w = [rx, ry] Wiederholung. */
export function TX(ctx) {
  const ct = (key, b, h, fn, w) => {
    const t = ctx.bau.canvasTextur(key, b, h, fn);
    return w ? wiederhole(ctx, t, w[0], w[1]) : t;
  };
  return {
    kopfstein(f = '#a89f91', w) {
      return ct(`bib|kopfstein|${f}`, 512, 512, (x, b, h, r) => {
        x.fillStyle = ton(f, -0.35); x.fillRect(0, 0, b, h);
        const n = 8, s = b / n;
        for (let j = 0; j < n; j++) for (let i = -1; i <= n; i++) {
          const off = j % 2 ? s / 2 : 0;
          x.fillStyle = ton(f, (r() - 0.5) * 0.32);
          const px = i * s + off + 4 + r() * 3, py = j * s + 4 + r() * 3, pw = s - 9, ph = s - 9;
          x.beginPath();
          if (x.roundRect) x.roundRect(px, py, pw, ph, 14); else x.rect(px, py, pw, ph);
          x.fill();
          x.fillStyle = 'rgba(255,255,255,0.10)'; x.fillRect(px + 6, py + 5, pw - 16, 6);
        }
      }, w);
    },
    sand(f = '#ead39c', w) {
      return ct(`bib|sand|${f}`, 512, 512, (x, b, h, r) => {
        x.fillStyle = f; x.fillRect(0, 0, b, h);
        for (let i = 0; i < 9000; i++) { x.fillStyle = ton(f, (r() - 0.5) * 0.25); x.fillRect(r() * b, r() * h, 2, 2); }
        x.strokeStyle = ton(f, -0.08); x.lineWidth = 3;
        for (let i = 0; i < 9; i++) { const y = r() * h; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(b * 0.3, y + 18, b * 0.6, y - 18, b, y); x.stroke(); }
      }, w);
    },
    kies(f = '#cdbfa6', w) {
      return ct(`bib|kies|${f}`, 512, 512, (x, b, h, r) => {
        x.fillStyle = f; x.fillRect(0, 0, b, h);
        for (let i = 0; i < 3500; i++) { x.fillStyle = ton(f, (r() - 0.5) * 0.4); x.beginPath(); x.arc(r() * b, r() * h, 1.5 + r() * 3, 0, 7); x.fill(); }
      }, w);
    },
    wasser(f = '#3d9fd6', w) {
      return ct(`bib|wasser|${f}`, 512, 512, (x, b, h, r) => {
        x.fillStyle = f; x.fillRect(0, 0, b, h);
        x.lineWidth = 3;
        for (let i = 0; i < 70; i++) {
          x.strokeStyle = i % 3 ? `rgba(255,255,255,${0.10 + r() * 0.18})` : ton(f, -0.15);
          const cx = r() * b, cy = r() * h, L = 20 + r() * 60;
          x.beginPath(); x.moveTo(cx - L, cy); x.quadraticCurveTo(cx, cy - 8, cx + L, cy); x.stroke();
        }
      }, w);
    },
    eis(f = '#d8f1ff', w) {
      return ct(`bib|eis|${f}`, 512, 512, (x, b, h, r) => {
        const g = x.createLinearGradient(0, 0, b, h); g.addColorStop(0, f); g.addColorStop(1, ton(f, -0.12));
        x.fillStyle = g; x.fillRect(0, 0, b, h);
        x.strokeStyle = 'rgba(255,255,255,0.75)'; x.lineWidth = 2;
        for (let i = 0; i < 26; i++) { const cx = r() * b, cy = r() * h, rr = 40 + r() * 160; x.beginPath(); x.arc(cx, cy, rr, r() * 6, r() * 6 + 1.2); x.stroke(); }
        x.strokeStyle = 'rgba(120,170,205,0.55)'; x.lineWidth = 1.5;
        for (let i = 0; i < 14; i++) { let px = r() * b, py = r() * h; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 5; k++) { px += (r() - 0.5) * 70; py += (r() - 0.5) * 70; x.lineTo(px, py); } x.stroke(); }
      }, w);
    },
    kacheln(f = '#7fd0e8', n = 8, w) {
      return ct(`bib|kacheln|${f}|${n}`, 512, 512, (x, b, h, r) => {
        x.fillStyle = '#f4fbff'; x.fillRect(0, 0, b, h);
        const s = b / n;
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { x.fillStyle = ton(f, (r() - 0.5) * 0.08); x.fillRect(i * s + 2, j * s + 2, s - 4, s - 4); }
      }, w);
    },
    linoleum(f = '#c8b48f', w) {
      return ct(`bib|linoleum|${f}`, 512, 512, (x, b, h, r) => {
        x.fillStyle = f; x.fillRect(0, 0, b, h);
        for (let i = 0; i < 1800; i++) { x.fillStyle = ton(f, (r() - 0.5) * 0.12); x.fillRect(r() * b, r() * h, 3 + r() * 6, 2 + r() * 3); }
        x.fillStyle = ton(f, -0.12); for (let i = 0; i < 4; i++) { x.fillRect(0, i * 128, b, 2); x.fillRect(i * 128, 0, 2, h); }
      }, w);
    },
    metall(f = '#b9c0c8', w) {
      return ct(`bib|metall|${f}`, 256, 256, (x, b, h, r) => {
        x.fillStyle = f; x.fillRect(0, 0, b, h);
        for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(255,255,255,${r() * 0.12})`; x.fillRect(0, r() * h, b, 1); }
        for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(0,0,0,${r() * 0.07})`; x.fillRect(0, r() * h, b, 1); }
      }, w);
    },
    streifen(f1 = '#e0403a', f2 = '#ffffff', n = 8, senkrecht = true, w) {
      return ct(`bib|streifen|${f1}|${f2}|${n}|${senkrecht}`, 256, 256, (x, b, h) => {
        for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? f2 : f1; if (senkrecht) x.fillRect((i * b) / n, 0, b / n + 1, h); else x.fillRect(0, (i * h) / n, b, h / n + 1); }
      }, w);
    },
    tafel(f = '#2f4f3a') {
      return ct(`bib|tafel|${f}`, 1024, 512, (x, b, h, r) => {
        x.fillStyle = f; x.fillRect(0, 0, b, h);
        for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(255,255,255,${0.02 + r() * 0.04})`; x.beginPath(); x.ellipse(r() * b, r() * h, 40 + r() * 140, 10 + r() * 40, r() * 3, 0, 7); x.fill(); }
      });
    },
    sterne(f = '#05081a') {
      return ct(`bib|sterne|${f}`, 1024, 1024, (x, b, h, r) => {
        const g = x.createRadialGradient(b * 0.7, h * 0.35, 10, b * 0.7, h * 0.35, b * 0.8); g.addColorStop(0, '#1d2a6b'); g.addColorStop(0.5, '#120f3a'); g.addColorStop(1, f);
        x.fillStyle = g; x.fillRect(0, 0, b, h);
        for (let i = 0; i < 900; i++) { const a = 0.4 + r() * 0.6; x.fillStyle = `rgba(255,255,${200 + Math.floor(r() * 55)},${a})`; const s = r() < 0.06 ? 3 : r() < 0.3 ? 2 : 1; x.fillRect(r() * b, r() * h, s, s); }
        for (let i = 0; i < 4; i++) { const g2 = x.createRadialGradient(r() * b, r() * h, 1, r() * b, r() * h, 140); g2.addColorStop(0, 'rgba(170,110,255,0.20)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g2; x.fillRect(0, 0, b, h); }
      });
    },
    karton(f = '#c9a06b', w) {
      return ct(`bib|karton|${f}`, 256, 256, (x, b, h, r) => {
        x.fillStyle = f; x.fillRect(0, 0, b, h);
        for (let i = 0; i < 600; i++) { x.fillStyle = ton(f, (r() - 0.5) * 0.12); x.fillRect(r() * b, r() * h, 2, 6); }
        x.fillStyle = ton(f, -0.18); x.fillRect(0, h / 2 - 6, b, 12);
      }, w);
    },
    rinde(f = '#6b4426', w) {
      return ct(`bib|rinde|${f}`, 256, 256, (x, b, h, r) => {
        x.fillStyle = f; x.fillRect(0, 0, b, h);
        for (let i = 0; i < 90; i++) { x.fillStyle = ton(f, -0.2 - r() * 0.2); x.fillRect(r() * b, 0, 2 + r() * 4, h); }
      }, w);
    },
  };
}

// ---------------------------------------------------------------- Geometrie-Hilfen
/** Rechteck-Fläche w×h mit UVs in Metern / s (für gekachelte Texturen ohne Verzerrung). */
export function weltFlaeche(ctx, w, h, u0 = 0, v0 = 0, s = 1) {
  const g = new ctx.THREE.PlaneGeometry(w, h);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (u0 + uv.getX(i) * w) / s, (v0 + uv.getY(i) * h) / s);
  uv.needsUpdate = true;
  return g;
}

/** Zieht Rechtecke (Öffnungen) aus einem Rechteck [u0,u1]×[y0,y1]; liefert Teilrechtecke. */
export function zerlegeWand(u0, u1, y0, y1, loecher) {
  const L = loecher.map((l) => ({ a: Math.max(u0, l.u0), b: Math.min(u1, l.u1), c: Math.max(y0, l.y0), d: Math.min(y1, l.y1) })).filter((l) => l.b > l.a + 1e-4 && l.d > l.c + 1e-4);
  const xs = [...new Set([u0, u1, ...L.flatMap((l) => [l.a, l.b])])].sort((p, q) => p - q);
  const teile = [];
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1];
    if (b - a < 1e-4) continue;
    const zu = L.filter((l) => l.a <= a + 1e-6 && l.b >= b - 1e-6).map((l) => [l.c, l.d]).sort((p, q) => p[0] - q[0]);
    let y = y0;
    for (const [c, d] of zu) { if (c > y + 1e-4) teile.push([a, b, y, c]); y = Math.max(y, d); }
    if (y1 > y + 1e-4) teile.push([a, b, y, y1]);
  }
  return teile;
}

/**
 * Innenraum (Puppenhaus-Prinzip): Boden, Decke, vier Wände – nur von innen sichtbar –, Sockelleisten,
 * unsichtbare Schattenhülle (Sonne fällt nur durch Öffnungen). Raum x = −b/2…b/2, z = −t/2…t/2.
 * o: { b, t, h, wand: Material | {hinten, links, rechts, vorne}, boden: Material, decke: Farbe,
 *      oeffnungen: [{ wand: 'hinten'|'vorne'|'links'|'rechts', u0, u1, y0, y1 }]  (u = Welt-x bzw. Welt-z),
 *      sockel: Farbe | null, texturMeter: Meter pro Kachel der Wandtextur (Standard 2.4),
 *      bodenMeter: Meter pro Kachel der Bodentextur (Standard 3) }
 */
export function raum(ctx, o) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  const { b, t, h } = o;
  const s = o.texturMeter ?? 2.4, sb = o.bodenMeter ?? 3;
  const boden = new THREE.Mesh(weltFlaeche(ctx, b, t, -b / 2, -t / 2, sb), o.boden);
  boden.rotation.x = -Math.PI / 2; boden.receiveShadow = true; boden.name = 'boden';
  g.add(boden);
  const deckeMat = o.decke && o.decke.isMaterial ? o.decke : bau.material(o.decke || '#f7f2e8', { rau: 0.95 });
  const decke = new THREE.Mesh(new THREE.PlaneGeometry(b, t), deckeMat);
  decke.rotation.x = Math.PI / 2; decke.position.y = h; decke.userData.keine_verdeckung = true;
  g.add(decke);
  const wandMat = (w) => (o.wand && o.wand.isMaterial ? o.wand : (o.wand && o.wand[w]) || bau.material('#e9d9b8', { rau: 0.92 }));
  const huelleMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  const W = {
    hinten: { L: b, setze: (m, u, y) => { m.position.set(u, y, -t / 2); }, rot: 0, hu: (u, y, du, dy) => [du, dy, 0.1, u, y, -t / 2 - 0.12] },
    vorne: { L: b, setze: (m, u, y) => { m.position.set(u, y, t / 2); }, rot: Math.PI, hu: (u, y, du, dy) => [du, dy, 0.1, u, y, t / 2 + 0.12] },
    links: { L: t, setze: (m, u, y) => { m.position.set(-b / 2, y, u); }, rot: Math.PI / 2, hu: (u, y, du, dy) => [0.1, dy, du, -b / 2 - 0.12, y, u] },
    rechts: { L: t, setze: (m, u, y) => { m.position.set(b / 2, y, u); }, rot: -Math.PI / 2, hu: (u, y, du, dy) => [0.1, dy, du, b / 2 + 0.12, y, u] },
  };
  for (const [name, w] of Object.entries(W)) {
    if (o.ohne && o.ohne.includes(name)) continue;
    const loecher = (o.oeffnungen || []).filter((x) => x.wand === name);
    const mat = wandMat(name);
    for (const [u0, u1, y0, y1] of zerlegeWand(-w.L / 2, w.L / 2, 0, h, loecher)) {
      const du = u1 - u0, dy = y1 - y0, uc = (u0 + u1) / 2, yc = (y0 + y1) / 2;
      // Textur-Koordinaten: von innen gesehen läuft u bei „vorne“/„rechts“ andersherum
      const uStart = name === 'vorne' || name === 'links' ? -u1 : u0;
      const m = new THREE.Mesh(weltFlaeche(ctx, du, dy, uStart, y0, s), mat);
      w.setze(m, uc, yc); m.rotation.y = w.rot; m.receiveShadow = true; m.castShadow = false; m.name = `wand_${name}`;
      g.add(m);
      if (o.huelle !== false) {
        const [bx, by, bz, px, py, pz] = w.hu(uc, yc, du + 0.3, dy + (y1 >= h - 1e-6 ? 0.4 : 0));
        const hm = new THREE.Mesh(new THREE.BoxGeometry(bx, by, bz), huelleMat);
        hm.position.set(px, py + (y1 >= h - 1e-6 ? 0.2 : 0), pz); hm.castShadow = true; hm.receiveShadow = false;
        g.add(hm);
      }
    }
  }
  if (o.huelle !== false) {
    const hm = new THREE.Mesh(new THREE.BoxGeometry(b + 0.5, 0.1, t + 0.5), huelleMat);
    hm.position.set(0, h + 0.12, 0); hm.castShadow = true; g.add(hm);
  }
  if (o.sockel !== null) {
    const f = o.sockel || '#f7f2e8';
    for (const [name, w] of Object.entries(W)) {
      if (o.ohne && o.ohne.includes(name)) continue;
      const loecher = (o.oeffnungen || []).filter((x) => x.wand === name && x.y0 < 0.1);
      for (const [u0, u1] of zerlegeWand(-w.L / 2, w.L / 2, 0, 0.1, loecher).map((q) => [q[0], q[1]])) {
        const l = bau.kiste(u1 - u0, 0.1, 0.03, f, { pos: [0, 0, 0], rau: 0.6, schatten: false });
        w.setze(l, (u0 + u1) / 2, 0.05); l.rotation.y = w.rot;
        // um 1.5 cm in den Raum rücken
        const n = new THREE.Vector3(0, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), w.rot);
        l.position.addScaledVector(n, 0.016);
        g.add(l);
      }
    }
  }
  return g;
}

/**
 * Fenster in einer Raumwand (Öffnung muss im raum() stehen): Himmel dahinter (Farbe folgt der
 * Lichtstimmung), Rahmen, Sprosse, Fensterbank, optional Vorhänge.
 * o: { wand, u, y (Mitte), b, h, raum: {b, t}, rahmen: Farbe, vorhang: Farbe|null, sprossen: true }
 */
export function fenster(ctx, g, o) {
  const { THREE, bau } = ctx;
  const R = o.raum;
  const f = new THREE.Group();
  const rahmen = o.rahmen || '#f7f5ef';
  const himmelMat = new THREE.MeshBasicMaterial({ color: 0xfff4d8, fog: false });
  ctx.fenster(himmelMat, o.himmel ?? 1.15);
  const him = new THREE.Mesh(new THREE.PlaneGeometry(o.b + 2.4, o.h + 2), himmelMat);
  him.position.set(0, 0, -1.1); him.userData.keine_verdeckung = true;
  f.add(him);
  const d = 0.14;
  f.add(bau.kiste(o.b + 0.16, 0.09, d, rahmen, { pos: [0, o.h / 2 + 0.045, 0], rau: 0.6 }));
  f.add(bau.kiste(o.b + 0.3, 0.07, 0.3, rahmen, { pos: [0, -o.h / 2 - 0.035, 0.08], rau: 0.6 }));
  for (const s of [-1, 1]) f.add(bau.kiste(0.08, o.h, d, rahmen, { pos: [s * (o.b / 2 + 0.04), 0, 0], rau: 0.6 }));
  if (o.sprossen !== false) {
    f.add(bau.kiste(0.06, o.h, 0.08, rahmen, { pos: [0, 0, 0], rau: 0.6, schatten: false }));
    f.add(bau.kiste(o.b, 0.05, 0.08, rahmen, { pos: [0, o.h * 0.12, 0], rau: 0.6, schatten: false }));
  }
  if (o.vorhang) {
    for (const s of [-1, 1]) {
      const v = bau.kiste(0.42, o.h + 0.95, 0.08, o.vorhang, { rund: 0.03, rau: 0.95, pos: [s * (o.b / 2 + 0.25), -0.05, 0.14] });
      f.add(v);
    }
    f.add(bau.zylinder(0.022, 0.022, o.b + 1.2, '#8a5a33', { pos: [0, o.h / 2 + 0.38, 0.14], rot: [0, 0, Math.PI / 2], segmente: 8, schatten: false }));
  }
  // in die Wand setzen
  if (o.wand === 'hinten') { f.position.set(o.u, o.y, -R.t / 2); }
  else if (o.wand === 'vorne') { f.position.set(o.u, o.y, R.t / 2); f.rotation.y = Math.PI; }
  else if (o.wand === 'links') { f.position.set(-R.b / 2, o.y, o.u); f.rotation.y = Math.PI / 2; }
  else { f.position.set(R.b / 2, o.y, o.u); f.rotation.y = -Math.PI / 2; }
  g.add(f);
  return f;
}

/** Tür (geschlossen) flach an einer Raumwand. o: { wand, u, raum, farbe, b, h, rahmen } */
export function tuer(ctx, g, o) {
  const { THREE, bau } = ctx;
  const R = o.raum, b = o.b ?? 0.95, h = o.h ?? 2.12;
  const t = new THREE.Group();
  t.add(bau.kiste(b + 0.16, h + 0.1, 0.06, o.rahmen || '#f7f5ef', { pos: [0, (h + 0.1) / 2, 0.03], rau: 0.6 }));
  t.add(bau.kiste(b, h, 0.05, '#ffffff', { pos: [0, h / 2, 0.06], map: o.map || bau.TEXTUREN.holz(o.farbe || '#b9834f'), rau: 0.6 }));
  const k = bau.kugel(0.04, '#e9b52b', { detail: 1, metall: 0.26, rau: 0.3 }); k.position.set(b / 2 - 0.12, 1.02, 0.11); t.add(k);
  if (o.wand === 'hinten') t.position.set(o.u, 0, -R.t / 2);
  else if (o.wand === 'vorne') { t.position.set(o.u, 0, R.t / 2); t.rotation.y = Math.PI; }
  else if (o.wand === 'links') { t.position.set(-R.b / 2, 0, o.u); t.rotation.y = Math.PI / 2; }
  else { t.position.set(R.b / 2, 0, o.u); t.rotation.y = -Math.PI / 2; }
  g.add(t);
  return t;
}

/** Warmes Punktlicht (wird nachts/drinnen über `lampen` der Lichtstimmung geregelt). */
export function punktlicht(ctx, g, pos, { farbe = '#ffd49a', basis = 2.4, weite = 8, abfall = 1 } = {}) {
  const l = new ctx.THREE.PointLight(farbe, 0, weite, abfall);
  l.position.set(...pos);
  g.add(l);
  ctx.lampe(l, basis);
  return l;
}

/** Leuchtendes Material (Lampenschirm, Leuchtreklame): tag/nacht-Stärke über ctx.leuchtend. */
export function leuchtMaterial(ctx, farbe, { tag = 0.4, nacht = 1.6, leucht = farbe, seite = 'vorne', rau = 0.6 } = {}) {
  const { THREE } = ctx;
  const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(farbe), emissive: new THREE.Color(leucht), emissiveIntensity: tag, roughness: rau, side: seite === 'beide' ? THREE.DoubleSide : THREE.FrontSide });
  if (ctx.leuchtend) ctx.leuchtend(m, { tag, nacht });
  return m;
}

/** Deckenlampe (Halbkugel) mit weichem Licht. */
export function deckenlampe(ctx, g, x, z, h, { licht = true, basis = 2.4, weite = 8, farbe = '#fff3d6' } = {}) {
  const { THREE, bau } = ctx;
  const dl = new THREE.Group();
  dl.add(bau.zylinder(0.01, 0.01, 0.5, '#2f3238', { pos: [0, -0.25, 0], segmente: 6, schatten: false }));
  const m = leuchtMaterial(ctx, farbe, { tag: 0.35, nacht: 1.4, leucht: '#ffd9a0', seite: 'beide' });
  const k = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), m);
  k.position.y = -0.5; k.rotation.x = Math.PI; k.scale.y = 0.7; dl.add(k);
  if (licht) punktlicht(ctx, dl, [0, -0.55, 0], { basis, weite });
  dl.position.set(x, h, z);
  keineVerdeckung(dl);
  g.add(dl);
  return dl;
}

/** Leuchtpaneel an der Decke (Supermarkt, Schule): nur Emission, kein eigenes Licht. */
export function leuchtpaneel(ctx, b, t) {
  const m = leuchtMaterial(ctx, '#fffdf5', { tag: 0.9, nacht: 1.3, leucht: '#fff6e2' });
  const p = ctx.bau.kiste(b, 0.05, t, '#ffffff', { material: m, schatten: false });
  p.userData.keine_verdeckung = true;
  return p;
}

// ---------------------------------------------------------------- Instanzen
/**
 * Viele gleiche Teile als ein InstancedMesh. liste: [{ pos: [x,y,z], rot?: Grad um Y | [x,y,z] Grad, s?: Zahl|[sx,sy,sz], farbe? }]
 */
export function instanzen(ctx, geo, mat, liste, { schatten: werfen = true, empfangen = true, farben = false } = {}) {
  const { THREE } = ctx;
  const m = new THREE.InstancedMesh(geo, mat, Math.max(1, liste.length));
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(), P = new THREE.Vector3();
  const C = new THREE.Color();
  liste.forEach((e, i) => {
    P.set(...e.pos);
    if (Array.isArray(e.rot)) E.set(e.rot[0] * GRAD, e.rot[1] * GRAD, e.rot[2] * GRAD, 'YXZ'); else E.set(0, (e.rot || 0) * GRAD, 0);
    Q.setFromEuler(E);
    if (Array.isArray(e.s)) S.set(...e.s); else S.setScalar(e.s ?? 1);
    M.compose(P, Q, S);
    m.setMatrixAt(i, M);
    if (farben) m.setColorAt(i, C.set(e.farbe || '#ffffff'));
  });
  if (!liste.length) m.count = 0;
  m.castShadow = werfen; m.receiveShadow = empfangen;
  m.instanceMatrix.needsUpdate = true;
  if (m.instanceColor) m.instanceColor.needsUpdate = true;
  m.computeBoundingSphere();
  return m;
}

/** Box-Geometrie (gecacht) – für Instanzen. rund = Kantenradius. */
const geoCache = new Map();
export function boxGeo(ctx, b, h, t, rund = 0) {
  const k = `box|${b}|${h}|${t}|${rund}`;
  if (geoCache.has(k)) return geoCache.get(k);
  let g;
  if (rund > 0) {
    // abgerundeter Klotz über bau.kiste (RoundedBoxGeometry) holen
    g = ctx.bau.kiste(b, h, t, '#ffffff', { rund }).geometry;
  } else g = new ctx.THREE.BoxGeometry(b, h, t);
  geoCache.set(k, g);
  return g;
}

// ---------------------------------------------------------------- Draußen
/** Großer Boden (Gras o. ä.), empfängt Schatten. */
export function bodenFlaeche(ctx, groesse, mat) {
  const m = new ctx.THREE.Mesh(new ctx.THREE.PlaneGeometry(groesse, groesse), mat);
  m.rotation.x = -Math.PI / 2; m.receiveShadow = true; m.name = 'boden';
  return m;
}

/** Laubbaum im Stil der Vorstadt (Stamm + drei Kugeln). art: 'laub' | 'nadel' | 'palme' | 'kugel' */
export function baum(ctx, x, z, s = 1, art = 'laub', r = ctx.zufall) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  if (art === 'nadel') {
    g.add(bau.klotz(0.35 * s, 1.3 * s, 0.35 * s, '#6b4426', [0, 0, 0], { rau: 0.95 }));
    const gruen = ['#2f7a3b', '#2a6e35', '#348a41'];
    for (let i = 0; i < 3; i++) {
      const k = bau.zylinder(0.01, (1.5 - i * 0.38) * s, 1.5 * s, gruen[i], { segmente: 7, rau: 0.9, flach: true });
      k.position.y = (1.6 + i * 0.95) * s; g.add(k);
    }
  } else if (art === 'palme') {
    let px = 0, py = 0;
    for (let i = 0; i < 7; i++) { const seg = bau.zylinder(0.16 * s, 0.19 * s, 0.62 * s, i % 2 ? '#8a6a45' : '#7a5c3a', { segmente: 8, rau: 0.95 }); px = Math.sin(i * 0.22) * 0.5 * s; py = (0.31 + i * 0.6) * s; seg.position.set(px, py, 0); seg.rotation.z = -0.08; g.add(seg); }
    for (let i = 0; i < 7; i++) {
      const b = bau.kiste(2.3 * s, 0.06 * s, 0.55 * s, i % 2 ? '#3f9b2f' : '#4cae36', { rau: 0.9 });
      const a = (i / 7) * Math.PI * 2;
      const h = new THREE.Group(); h.add(b); b.position.x = 1.05 * s; b.rotation.z = -0.45;
      h.position.set(px, py + 0.3 * s, 0); h.rotation.y = a; g.add(h);
    }
    for (let i = 0; i < 3; i++) { const n = bau.kugel(0.17 * s, '#6b4a2a', { detail: 1 }); n.position.set(px + Math.cos(i * 2) * 0.2 * s, py + 0.1 * s, Math.sin(i * 2) * 0.2 * s); g.add(n); }
  } else {
    g.add(bau.klotz(0.45 * s, 2.4 * s, 0.45 * s, '#6b4426', [0, 0, 0], { rau: 0.95 }));
    const gruen = art === 'kugel' ? ['#4cae36'] : ['#3f9b2f', '#4cae36', '#368a2a'];
    for (let i = 0; i < gruen.length; i++) {
      const k = bau.kugel(1.5 * s * (0.8 + 0.25 * r()), gruen[i], { detail: 1, rau: 0.9 });
      k.position.set((r() - 0.5) * 1.2 * s, (3.2 + r() * 0.9) * s, (r() - 0.5) * 1.0 * s);
      g.add(k);
    }
  }
  g.position.set(x, 0, z);
  return g;
}

/** Busch (abgeflachte Kugel). */
export function busch(ctx, x, z, s = 1, farbe = '#3f8f33') {
  const b = ctx.bau.kugel(0.55 * s, farbe, { detail: 1, rau: 0.9 });
  b.scale.set(1.3, 0.8, 1.0); b.position.set(x, 0.38 * s, z);
  return b;
}

/** Blumen (kleine bunte Kugeln) als Instanzen in einem Rechteck. */
export function blumen(ctx, x, z, b, t, n = 20, r = ctx.zufall) {
  const farben = ['#ff6b8b', '#ffd23f', '#ffffff', '#c77dff', '#ff8a1f'];
  const liste = [];
  for (let i = 0; i < n; i++) liste.push({ pos: [x + (r() - 0.5) * b, 0.12 + r() * 0.06, z + (r() - 0.5) * t], s: 0.8 + r() * 0.5, farbe: farben[i % farben.length] });
  const geo = new ctx.THREE.IcosahedronGeometry(0.09, 0);
  const m = instanzen(ctx, geo, ctx.bau.material('#ffffff', { rau: 0.6, flach: true }), liste, { schatten: false, farben: true });
  m.userData.keine_verdeckung = true;
  return m;
}

/** Hecke (abgerundeter Quader). */
export function hecke(ctx, b, h, t, farbe = '#3a8a32') {
  return ctx.bau.klotz(b, h, t, farbe, [0, 0, 0], { rund: Math.min(0.18, h / 3), rau: 0.95 });
}

/** Parkbank (Sitzhöhe 0.45 m, Vorderseite +Z). */
export function parkbank(ctx, farbe = '#a0522d', metall = '#2f3238') {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  for (let i = 0; i < 3; i++) g.add(bau.klotz(1.8, 0.05, 0.13, farbe, [0, 0.42, -0.2 + i * 0.15], { rau: 0.85 }));
  for (let i = 0; i < 2; i++) { const l = bau.kiste(1.8, 0.12, 0.04, farbe, { pos: [0, 0.68 + i * 0.17, -0.3], rau: 0.85 }); l.rotation.x = -0.18; g.add(l); }
  for (const s of [-0.75, 0.75]) {
    g.add(bau.klotz(0.06, 0.42, 0.42, metall, [s, 0, -0.05], { metall: 0.4, rau: 0.5 }));
    g.add(bau.klotz(0.06, 0.55, 0.06, metall, [s, 0.42, -0.3], { metall: 0.4, rau: 0.5 }));
  }
  return g;
}

/** Straßenlaterne; licht = echtes Punktlicht (nur wenige pro Ort!). */
export function laterne(ctx, x, z, { licht = false, dreh = 0, hoehe = 4.2 } = {}) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  g.add(bau.zylinder(0.08, 0.11, hoehe, '#2f3238', { pos: [0, hoehe / 2, 0], segmente: 10, rau: 0.5, metall: 0.4 }));
  g.add(bau.klotz(0.9, 0.08, 0.1, '#2f3238', [0.4, hoehe - 0.05, 0], { metall: 0.4 }));
  g.add(bau.klotz(0.42, 0.18, 0.42, '#2f3238', [0.85, hoehe - 0.2, 0], { rund: 0.04, metall: 0.4 }));
  const glas = leuchtMaterial(ctx, '#fff1c8', { tag: 0.1, nacht: 3.5, leucht: '#ffd27a', rau: 0.3 });
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.32), glas); b.position.set(0.85, hoehe - 0.32, 0); g.add(b);
  if (licht) punktlicht(ctx, g, [0.85, hoehe - 0.5, 0], { farbe: '#ffcf8a', basis: 18, weite: 14, abfall: 1.6 });
  g.position.set(x, 0, z); g.rotation.y = dreh * GRAD;
  return g;
}

/** Zaun aus Latten entlang x (Länge L) als Instanzen; Ursprung Mitte, Latten bei z = 0. */
export function lattenzaun(ctx, L, { farbe = '#f7f5ef', hoehe = 0.85, abstand = 0.42, luecken = [] } = {}) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  const xs = [];
  for (let x = -L / 2; x <= L / 2 + 1e-6; x += abstand) if (!luecken.some(([a, b]) => x > a && x < b)) xs.push(x);
  g.add(instanzen(ctx, boxGeo(ctx, 0.11, hoehe, 0.05), bau.material(farbe, { rau: 0.7 }), xs.map((x) => ({ pos: [x, hoehe / 2, 0] }))));
  const stuecke = [];
  let a = -L / 2;
  for (const [l0, l1] of [...luecken].sort((p, q) => p[0] - q[0])) { if (l0 > a) stuecke.push([a, l0]); a = Math.max(a, l1); }
  if (L / 2 > a) stuecke.push([a, L / 2]);
  for (const [p, q] of stuecke) for (const y of [0.22, 0.6]) g.add(bau.klotz(q - p, 0.08, 0.04, farbe, [(p + q) / 2, y * hoehe / 0.85, -0.03], { rau: 0.7 }));
  return g;
}

/** Gitterzaun (Metallstäbe) entlang x. */
export function gitterzaun(ctx, L, { farbe = '#2f3a45', hoehe = 1.3, abstand = 0.16 } = {}) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  const xs = [];
  for (let x = -L / 2; x <= L / 2 + 1e-6; x += abstand) xs.push(x);
  g.add(instanzen(ctx, boxGeo(ctx, 0.03, hoehe, 0.03), bau.material(farbe, { metall: 0.4, rau: 0.5 }), xs.map((x) => ({ pos: [x, hoehe / 2, 0] })), { schatten: false }));
  for (const y of [0.1, hoehe - 0.08]) g.add(bau.klotz(L, 0.05, 0.05, farbe, [0, y, 0], { metall: 0.4, rau: 0.5 }));
  for (let x = -L / 2; x <= L / 2 + 1e-6; x += 2.4) g.add(bau.klotz(0.08, hoehe + 0.1, 0.08, farbe, [x, 0, 0], { metall: 0.4, rau: 0.5 }));
  return g;
}

const wolkenMat = new Map();
/** Wolke (weiß, weich, ohne Nebel). */
export function wolke(ctx, x, y, z, s = 1) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  // weich und leicht selbstleuchtend, damit die Schattenseite nicht wie grauer Stein aussieht
  if (!wolkenMat.has(ctx.THREE)) wolkenMat.set(ctx.THREE, new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: new THREE.Color('#fff4e6'), emissiveIntensity: 0.55, roughness: 1, fog: false }));
  const mat = wolkenMat.get(ctx.THREE);
  for (const [dx, dy, r] of [[0, 0, 3], [3, -0.6, 2.3], [-3, -0.7, 2.2], [1.2, 1.2, 2.2], [-1.4, 0.9, 1.9]]) {
    const k = bau.kugel(r, '#ffffff', { material: mat, detail: 2, flach: false, schatten: false }); k.castShadow = false; k.receiveShadow = false; k.position.set(dx, dy, 0); g.add(k);
  }
  g.scale.setScalar(s); g.position.set(x, y, z);
  keineVerdeckung(g);
  return g;
}

/** Hügel am Horizont. */
export function huegel(ctx, x, z, s, farbe = '#6fa856') {
  const h = ctx.bau.kugel(1, farbe, { detail: 2, rau: 1, schatten: false });
  h.scale.set(s * 1.6, s * 0.45, s); h.position.set(x, -s * 0.1, z); h.receiveShadow = false; h.castShadow = false;
  h.userData.keine_verdeckung = true;
  return h;
}

/** Fensterscheibe, die nachts leuchtet. */
export function glasMaterial(ctx, { tag = 0.04, nacht = 1.6, farbe = '#bfd9ef' } = {}) {
  const { THREE } = ctx;
  const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(farbe), roughness: 0.15, metalness: 0.1, emissive: new THREE.Color('#ffc070'), emissiveIntensity: tag });
  ctx.leuchtend(m, { tag, nacht });
  return m;
}

/**
 * Haus mit Satteldach (Stil der Vorstadtstraße), Vorderseite +Z, Ursprung Mitte der Frontlinie.
 * o: { b, h, t, wand, dach, tuer, fenster: [[x, y, b, h], …], schild: name|null, stockwerke }
 */
export function haus(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const T = bau.TEXTUREN;
  const B = o.b ?? 7.2, H = o.h ?? 5.6, D = o.t ?? 7;
  const g = new THREE.Group();
  const wand = o.wand || '#f2c14e';
  const textur = o.ziegel ? T.ziegel(wand, [B / 2.4, H / 2.4]) : T.verkleidung(wand, [3, 3]);
  g.add(bau.klotz(B, H, D, wand, [0, 0, -D / 2], { material: bau.material('#ffffff', { map: textur, rau: 0.85 }) }));
  g.add(bau.klotz(B + 0.1, 0.35, D + 0.1, ton(wand.startsWith('#') ? wand : '#999999', -0.35), [0, 0, -D / 2], { rau: 0.9 }));
  if (o.flachdach) {
    g.add(bau.klotz(B + 0.3, 0.3, D + 0.3, o.dach || '#5a5a5a', [0, H, -D / 2], { rau: 0.9 }));
  } else {
    const d = bau.dach(B + 0.9, D + 0.9, o.dachhoehe ?? 2.6, o.dach || '#8c2f2f', { rau: 0.8 }); d.position.set(0, H, -D / 2); g.add(d);
    g.add(bau.klotz(B + 0.9, 0.18, D + 0.9, '#f7f5ef', [0, H - 0.06, -D / 2], { rau: 0.7 }));
  }
  const glas = glasMaterial(ctx);
  const rahmen = o.rahmen || '#f7f5ef';
  for (const [fx, fy, fb, fh] of o.fenster || [[-2.3, 1.75, 1.3, 1.25], [2.3, 1.75, 1.3, 1.25], [-2.3, 4.15, 1.2, 1.1], [2.3, 4.15, 1.2, 1.1]]) {
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(fb, fh), glas); gl.position.set(fx, fy, 0.012); g.add(gl);
    g.add(bau.kiste(fb + 0.2, 0.12, 0.1, rahmen, { pos: [fx, fy + fh / 2 + 0.05, 0.04], rau: 0.6 }));
    g.add(bau.kiste(fb + 0.3, 0.1, 0.2, rahmen, { pos: [fx, fy - fh / 2 - 0.05, 0.08], rau: 0.6 }));
    for (const s of [-1, 1]) g.add(bau.kiste(0.1, fh + 0.1, 0.1, rahmen, { pos: [fx + s * (fb / 2 + 0.05), fy, 0.04], rau: 0.6 }));
    g.add(bau.kiste(0.06, fh, 0.05, rahmen, { pos: [fx, fy, 0.04], rau: 0.6, schatten: false }));
  }
  if (o.tuer !== null) {
    const tf = o.tuer || '#2a5bd7';
    const tx = o.tuer_x ?? 0;
    g.add(bau.klotz(1.5, 2.55, 0.12, rahmen, [tx, 0.3, 0.02], { rau: 0.6 }));
    g.add(bau.klotz(1.18, 2.3, 0.1, tf, [tx, 0.3, 0.08], { rund: 0.02, rau: 0.45 }));
    const knauf = bau.kugel(0.05, '#e9b52b', { detail: 1, rau: 0.25, metall: 0.26 }); knauf.position.set(tx + 0.42, 1.35, 0.17); g.add(knauf);
    g.add(bau.klotz(2.2, 0.3, 1.2, '#d8d4cc', [tx, 0, 0.55], { rau: 0.85 }));
  }
  if (o.schild) {
    const sf = new THREE.Mesh(new THREE.PlaneGeometry(o.schild_b ?? 2.2, o.schild_h ?? 0.55), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 }));
    sf.position.set(o.schild_x ?? 0, o.schild_y ?? 3.3, 0.12); sf.visible = !!o.schild_sichtbar;
    g.add(sf);
    ctx.textflaeche(o.schild, sf, { breite: 1100, hoehe: Math.round(1100 * (o.schild_h ?? 0.55) / (o.schild_b ?? 2.2)), hintergrund: o.schild_farbe || '#fff6e0', rand: '#5b3a29', farbe: '#5b3a29', schrift: 'lilita', leer_sichtbar: !!o.schild_sichtbar });
  }
  return g;
}

/** Einfacher Hintergrund-Block (Haus ohne Details), Vorderseite +Z. */
export function hausEinfach(ctx, b, h, t, wand, dach, { flach = false, fensterReihen = 2 } = {}) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  g.add(bau.klotz(b, h, t, wand, [0, 0, -t / 2], { map: bau.TEXTUREN.verkleidung(wand, [3, 3]), rau: 0.85 }));
  if (flach) g.add(bau.klotz(b + 0.3, 0.3, t + 0.3, dach, [0, h, -t / 2], { rau: 0.9 }));
  else { const d = bau.dach(b + 0.8, t + 0.8, Math.min(2.4, b * 0.35), dach); d.position.set(0, h, -t / 2); g.add(d); }
  const glas = glasMaterial(ctx, { nacht: 1.4 });
  const n = Math.max(1, Math.floor(b / 2.6));
  for (let r = 0; r < fensterReihen; r++) for (let i = 0; i < n; i++) {
    const fx = -b / 2 + (b / n) * (i + 0.5), fy = 1.6 + r * 2.2;
    if (fy > h - 0.8) continue;
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.0), glas); gl.position.set(fx, fy, 0.03); g.add(gl);
    g.add(bau.kiste(1.3, 1.2, 0.05, '#f7f5ef', { pos: [fx, fy, 0.0], rau: 0.6, schatten: false }));
  }
  return g;
}

/** Wasserfläche (glänzend, leicht durchsichtig). */
export function wasserMaterial(ctx, farbe = '#3d9fd6', { deckkraft = 0.88, wiederholen = [4, 4] } = {}) {
  const { THREE } = ctx;
  const tex = TX(ctx).wasser(farbe, wiederholen);
  return new THREE.MeshStandardMaterial({ color: 0xffffff, map: tex, roughness: 0.12, metalness: 0.15, transparent: deckkraft < 1, opacity: deckkraft, emissive: new THREE.Color(farbe), emissiveIntensity: 0.08, depthWrite: deckkraft >= 1 });
}

/** Eisfläche (gefroren, glatt). */
export function eisMaterial(ctx, wiederholen = [3, 3]) {
  const { THREE } = ctx;
  return new THREE.MeshStandardMaterial({ color: 0xffffff, map: TX(ctx).eis('#d8f1ff', wiederholen), roughness: 0.18, metalness: 0.05, emissive: new THREE.Color('#bfe6ff'), emissiveIntensity: 0.12 });
}

/** Ellipse als ShapeGeometry (liegend in xz, Ursprung Mitte). */
export function ellipse(ctx, rx, rz, seg = 40, wellig = 0, r = null) {
  const { THREE } = ctx;
  const s = new THREE.Shape();
  for (let i = 0; i <= seg; i++) {
    const a = (i / seg) * Math.PI * 2;
    const k = 1 + (wellig ? wellig * Math.sin(a * 3 + 0.7) + wellig * 0.6 * Math.sin(a * 5 + 2.1) : 0);
    const x = Math.cos(a) * rx * k, z = Math.sin(a) * rz * k;
    if (i === 0) s.moveTo(x, -z); else s.lineTo(x, -z);
  }
  const g = new THREE.ShapeGeometry(s, 2);
  g.rotateX(-Math.PI / 2);
  // UVs in Metern
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 3, p.getZ(i) / 3);
  return g;
}

/** Ein Hilfsobjekt für Spots: { pos, richtung, art, hoehe?, beschreibung }. */
export const spot = (pos, richtung, art, beschreibung, hoehe) => (hoehe != null ? { pos, richtung, art, hoehe, beschreibung } : { pos, richtung, art, beschreibung });

/**
 * Grundzustand eines Requisits jedes Bild neu setzen (animiere): Tür/Deckel nach Parameter „offen“,
 * Räder still. Die Effekte „oeffnen“ und „bewegen“ überschreiben das danach im selben Bild –
 * so bleibt jedes Bild eine reine Funktion der Zeit.
 */
export function grundzustand(obj) {
  const u = obj.userData;
  if (u.oeffnen) { u.oeffnen(u.offen_standard ?? 0); u.offen_jetzt = u.offen_standard ?? 0; }
  if (u.raeder) for (const r of u.raeder) r.rotation.x = 0;
}
