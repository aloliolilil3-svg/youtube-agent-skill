// Figur-Optionen für Jaro Funkenfaust (Anime-Duell „Kleiner Funke gegen riesigen Berg“, studio/anime/,
// Kämpfer: studio/anime/kaempfer.md) – für den Körper „mensch“:
//   - Frisur „anime_antenne“: kurze, strubbelige Haare mit EINER senkrecht hochstehenden Strähne
//   - Accessoire „anime_langschal“: sehr langer Strickschal ohne Streifen, ein Ende weht weit nach hinten
//     (Farbe: extra_farbe, für Jaro kornblumenblau #4F7BE8)
//   - Accessoire „anime_kupferspulen“: dicke Kupferdraht-Spulen um beide Unterarme mit magenta Glimmen,
//     dazu schwarze fingerlose Handschuhe
// Im Drehbuch: {"haare": "anime_antenne", "extras": ["anime_langschal", "anime_kupferspulen"], "extra_farbe": "#4F7BE8"}.

import { registriereFrisur, registriereAccessoire } from '../registry.js';
import { hellig } from '../farben.js';
import { kiste, material, gruppe, canvasTextur } from '../bau.js';

const PI = Math.PI;
const oben = (k) => k.mitte + k.h / 2;

// ---------------------------------------------------------------- Frisur
registriereFrisur({
  name: 'anime_antenne',
  beschreibung: 'Kurze, strubbelige Haare mit einer einzelnen senkrecht hochstehenden Strähne („Antenne“) – Jaro Funkenfaust.',
  baue: (c, o) => {
    const k = o.kopf, f = o.farbe;
    const mat = material(f, { rau: 0.7 });
    const mat2 = material(hellig(f, 0.12), { rau: 0.7 });
    const teile = [];
    const d = kiste(k.b + 0.05, 0.13, k.t + 0.05, f, { rund: 0.05, material: mat }); d.position.set(0, oben(k) + 0.03, -0.005); teile.push(d);
    const h = kiste(k.b + 0.05, k.h * 0.6, 0.09, f, { rund: 0.04, material: mat }); h.position.set(0, oben(k) - k.h * 0.3 + 0.02, -k.t / 2 - 0.012); teile.push(h);
    for (const s of [-1, 1]) {
      const x = kiste(0.065, k.h * 0.42, k.t * 0.62, f, { rund: 0.025, material: mat });
      x.position.set(s * (k.b / 2 + 0.014), oben(k) - k.h * 0.21 + 0.01, -k.t * 0.19 - 0.01); teile.push(x);
    }
    // strubbelige Büschel oben und Stirnfransen (Zacken)
    const zacken = [[-0.2, 0.06, 0.12, -0.5, 0.35], [-0.07, 0.09, 0.16, -0.15, 0.5], [0.08, 0.08, 0.15, 0.2, 0.45], [0.2, 0.05, 0.11, 0.55, 0.3], [-0.14, 0.07, -0.1, -0.35, -0.3], [0.14, 0.07, -0.12, 0.4, -0.35], [0, 0.1, -0.02, 0, -0.1]];
    for (const [x, y, z, rz, rx] of zacken) {
      const t = kiste(0.12, 0.16, 0.12, f, { rund: 0.035, material: mat }); t.position.set(x * k.b * 1.8, oben(k) + y, z * k.t * 1.8); t.rotation.set(rx, 0.4 * x, rz); teile.push(t);
    }
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * k.b * 0.2;
      const p = kiste(0.1, 0.15, 0.07, f, { rund: 0.03, material: i % 2 ? mat2 : mat }); p.position.set(x, oben(k) - 0.06 - (i % 2) * 0.03, k.t / 2 - 0.01); p.rotation.set(0.25, 0, (i - 2) * -0.22); teile.push(p);
    }
    // die Antenne: eine einzelne, leicht gebogene Strähne senkrecht nach oben
    const a1 = kiste(0.075, 0.2, 0.06, f, { rund: 0.025, material: mat }); a1.position.set(0.02, oben(k) + 0.18, 0.04); a1.rotation.z = -0.08; teile.push(a1);
    const a2 = kiste(0.06, 0.17, 0.05, f, { rund: 0.022, material: mat }); a2.position.set(0.045, oben(k) + 0.34, 0.035); a2.rotation.z = -0.22; teile.push(a2);
    const a3 = kiste(0.045, 0.1, 0.04, f, { rund: 0.018, material: mat2 }); a3.position.set(0.085, oben(k) + 0.45, 0.03); a3.rotation.z = -0.45; teile.push(a3);
    return gruppe(teile);
  },
});

// ---------------------------------------------------------------- Langer Schal
registriereAccessoire({
  name: 'anime_langschal', ort: 'koerper',
  beschreibung: 'Sehr langer Strickschal ohne Streifen mit Fransen – ein Ende hängt vorn, das lange Ende weht wie eine Fahne nach hinten (Farbe: extra_farbe).',
  baue: (c, o) => {
    const m = o.masse, s = m.skala, f = o.farbe;
    const mat = material(f, { rau: 0.95 });
    const mat2 = material(hellig(f, -0.12), { rau: 0.95 });
    const matH = material(hellig(f, 0.18), { rau: 0.95 });
    const teile = [];
    const H = m.torso.h;
    // Ring um den Hals
    const ring = kiste(m.torso.b * 0.7, 0.14 * s, m.torso.t + 0.1 * s, f, { rund: 0.05 * s, material: mat }); ring.position.set(0, H - 0.005 * s, 0); teile.push(ring);
    const ring2 = kiste(m.torso.b * 0.6, 0.08 * s, m.torso.t + 0.13 * s, f, { rund: 0.035 * s, material: mat2 }); ring2.position.set(0.02 * s, H + 0.07 * s, -0.01 * s); teile.push(ring2);
    // kurzes Ende vorn rechts
    const e1 = kiste(0.15 * s, 0.4 * s, 0.05 * s, f, { rund: 0.02 * s, material: mat }); e1.position.set(-0.12 * s, H - 0.24 * s, m.torso.t / 2 + 0.05 * s); e1.rotation.z = -0.1; teile.push(e1);
    for (let i = 0; i < 4; i++) { const fr = kiste(0.025 * s, 0.07 * s, 0.03 * s, f, { material: mat2 }); fr.position.set(-0.12 * s - 0.05 * s + i * 0.033 * s, H - 0.47 * s, m.torso.t / 2 + 0.05 * s); teile.push(fr); }
    // langes Ende: weht von der linken Halsseite nach hinten links, leicht nach oben, in Wellen
    const n = 9;
    let px = 0.2 * s, py = H + 0.02 * s, pz = -m.torso.t / 2 - 0.02 * s;
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      const len = 0.26 * s;
      const dirx = 0.38 + 0.25 * u, diry = 0.1 * Math.sin(u * PI * 2.2) + 0.06, dirz = -1;
      const L = Math.hypot(dirx, diry, dirz);
      const vx = (dirx / L) * len, vy = (diry / L) * len, vz = (dirz / L) * len;
      const seg = kiste(0.17 * s, 0.05 * s, len + 0.04 * s, f, { rund: 0.02 * s, material: i % 2 ? mat2 : mat });
      seg.position.set(px + vx / 2, py + vy / 2, pz + vz / 2);
      seg.rotation.order = 'YXZ';
      seg.rotation.y = Math.atan2(vx, vz);
      seg.rotation.x = -Math.atan2(vy, Math.hypot(vx, vz));
      seg.rotation.z = 0.5 * Math.sin(u * PI * 3);
      teile.push(seg);
      px += vx; py += vy; pz += vz;
    }
    // Fransen am Ende
    for (let i = 0; i < 4; i++) { const fr = kiste(0.03 * s, 0.03 * s, 0.1 * s, f, { material: i % 2 ? matH : mat2 }); fr.position.set(px + (i - 1.5) * 0.04 * s, py, pz - 0.05 * s); fr.rotation.y = Math.atan2(0.6, -1); teile.push(fr); }
    return gruppe(teile);
  },
});

// ---------------------------------------------------------------- Kupferspulen + Handschuhe
function spulenTextur() {
  return canvasTextur('anime_jaro|spule', 128, 256, (x, b, h) => {
    for (let y = 0; y < h; y += 8) {
      const gr = x.createLinearGradient(0, y, 0, y + 8);
      gr.addColorStop(0, '#f2b27a'); gr.addColorStop(0.45, '#c8743a'); gr.addColorStop(1, '#7a3e1c');
      x.fillStyle = gr; x.fillRect(0, y, b, 8);
    }
  });
}
/** Spulen + Handschuhe bauen; glut = Leuchtkraft des magenta Glimmens (0 = Ladung leer, Spulen dunkel). */
function baueSpulen(o, glut) {
  const m = o.masse, s = m.skala;
  const tex = spulenTextur();
  const kupfer = material('#ffffff', { map: tex, metall: 0.55, rau: 0.35 });
  const rand = material('#8a4a22', { metall: 0.5, rau: 0.4 });
  const glimm = glut > 0 ? material('#ff2d95', { leuchten: glut, rau: 0.5 }) : material('#5a2a3c', { rau: 0.6 });
  const handschuh = material('#1d1d22', { rau: 0.7 });
  const teile = [];
  const b = m.arm.b, t = m.arm.t, L = m.arm.l;
  for (const wo of ['arm_r', 'arm_l']) {
    const lang = L * 0.4;
    const yM = -L * 0.66;
    const sp = kiste(b + 0.05 * s, lang, t + 0.05 * s, '#ffffff', { rund: 0.02 * s, material: kupfer }); sp.position.set(0, yM, 0); sp.userData.anheften = wo; teile.push(sp);
    for (const dy of [-lang / 2, lang / 2]) { const rr = kiste(b + 0.075 * s, 0.035 * s, t + 0.075 * s, '#8a4a22', { rund: 0.012 * s, material: rand }); rr.position.set(0, yM + dy, 0); rr.userData.anheften = wo; teile.push(rr); }
    const gl = kiste(b + 0.062 * s, 0.018 * s, t + 0.062 * s, '#ff2d95', { material: glimm }); gl.position.set(0, yM, 0); gl.userData.anheften = wo; teile.push(gl);
    const hs = kiste(b + 0.022 * s, 0.085 * s, t + 0.022 * s, '#1d1d22', { rund: 0.02 * s, material: handschuh }); hs.position.set(0, -L - 0.005 * s, 0.002); hs.userData.anheften = wo; teile.push(hs);
  }
  return gruppe(teile);
}
registriereAccessoire({
  name: 'anime_kupferspulen', ort: 'koerper',
  beschreibung: 'Dicke Spulen aus glänzendem Kupferdraht um beide Unterarme (mit magenta Glimmen) und schwarze fingerlose Handschuhe – Jaro Funkenfaust.',
  baue: (c, o) => baueSpulen(o, 1.6),
});
registriereAccessoire({
  name: 'anime_kupferspulen_leer', ort: 'koerper',
  beschreibung: 'Dieselben Kupferspulen ohne Glimmen – die Ladung ist leer (Tiefpunkt im Kampf); als zweite Besetzung derselben Figur benutzen.',
  baue: (c, o) => baueSpulen(o, 0),
});
