// Weitere Frisuren für „haare“ (Körper „mensch“ und alle Körper, die Frisuren benutzen).
// baue(ctx, {farbe, kopf}) → Object3D in Kopf-Koordinaten (Ursprung = Hals, Kopfmitte bei
// y = kopf.mitte, Gesicht nach +Z). Das Gesicht (Brauen ab ≈ 30 % unter der Kopfoberkante) frei lassen.

import { registriereFrisur } from '../registry.js';
import { kiste, kugel, zylinder, material, gruppe } from '../bau.js';
import { hellig } from '../farben.js';

const haarMat = (f) => material(f, { rau: 0.7 });
const oben = (k) => k.mitte + k.h / 2;
function deckel(k, f, dicke = 0.12) {
  const d = kiste(k.b + 0.045, dicke, k.t + 0.045, f, { rund: 0.05, material: haarMat(f) });
  d.position.set(0, oben(k) + dicke / 2 - 0.035, -0.005); return d;
}
function hinten(k, f, laenge = 0.55) {
  const h = kiste(k.b + 0.045, k.h * laenge, 0.09, f, { rund: 0.04, material: haarMat(f) });
  h.position.set(0, oben(k) - (k.h * laenge) / 2 + 0.02, -k.t / 2 - 0.01); return h;
}
function seiten(k, f, laenge = 0.38, tiefe = 0.6) {
  const out = [];
  for (const s of [-1, 1]) {
    const x = kiste(0.06, k.h * laenge, k.t * tiefe, f, { rund: 0.025, material: haarMat(f) });
    x.position.set(s * (k.b / 2 + 0.012), oben(k) - (k.h * laenge) / 2 + 0.01, -k.t * (1 - tiefe) / 2 - 0.01); out.push(x);
  }
  return out;
}
function pony(k, f, breite = 0.92) {
  const p = kiste(k.b * breite, 0.085, 0.09, f, { rund: 0.035, material: haarMat(f) });
  p.position.set(0, oben(k) - 0.035, k.t / 2 - 0.025); return p;
}
const fr = (name, beschreibung, baue) => registriereFrisur({ name, beschreibung, baue });

fr('afro', 'Großer runder Afro aus vielen Locken.', (c, o) => {
  const k = o.kopf, f = o.farbe, r = c.zufall;
  const out = [deckel(k, f, 0.14), hinten(k, f, 0.7), ...seiten(k, f, 0.5, 0.7)];
  const n = 22;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + r() * 0.2;
    const hoehe = r();
    const rr = 0.15 + r() * 0.05;
    let x = Math.cos(a) * (k.b / 2 + 0.06), z = Math.sin(a) * (k.t / 2 + 0.06);
    let y = oben(k) - 0.05 + hoehe * 0.16;
    if (z > k.t / 2 - 0.12) { z = k.t / 2 - 0.14; y = Math.max(y, oben(k) + 0.04); }
    const s = kugel(rr, f, { material: haarMat(f), detail: 1 }); s.position.set(x, y, z - 0.03); out.push(s);
  }
  const top = kugel(0.26, f, { material: haarMat(f), detail: 2 }); top.position.set(0, oben(k) + 0.1, -0.06); out.push(top);
  return gruppe(out);
});

fr('topfschnitt', 'Topfschnitt: glatter Helm mit geradem Pony knapp über den Brauen.', (c, o) => {
  const k = o.kopf, f = o.farbe;
  const kappe = kiste(k.b + 0.07, 0.2, k.t + 0.07, f, { rund: 0.06, material: haarMat(f) }); kappe.position.set(0, oben(k) + 0.02, -0.005);
  const p = kiste(k.b + 0.06, 0.12, 0.08, f, { rund: 0.03, material: haarMat(f) }); p.position.set(0, oben(k) - 0.06, k.t / 2 - 0.005);
  return gruppe(kappe, p, hinten(k, f, 0.62), ...seiten(k, f, 0.55, 0.8));
});

fr('tolle', 'Schwungvolle Tolle vorne, kurze Seiten (Rock ’n’ Roll, cool).', (c, o) => {
  const k = o.kopf, f = o.farbe;
  const t = kiste(k.b * 0.72, 0.2, 0.3, f, { rund: 0.08, material: haarMat(f) }); t.position.set(0, oben(k) + 0.1, k.t / 2 - 0.1); t.rotation.x = -0.45;
  return gruppe(deckel(k, f, 0.1), hinten(k, f, 0.45), ...seiten(k, f, 0.3, 0.55), t);
});

fr('zwei_dutts', 'Zwei Haarknoten oben links und rechts.', (c, o) => {
  const k = o.kopf, f = o.farbe;
  const out = [deckel(k, f), hinten(k, f), ...seiten(k, f), pony(k, f)];
  for (const s of [-1, 1]) {
    const d = kugel(0.12, f, { material: haarMat(f), detail: 2 }); d.position.set(s * k.b * 0.33, oben(k) + 0.08, -0.03); out.push(d);
    const b = zylinder(0.07, 0.07, 0.04, '#f6a5c0', { segmente: 14 }); b.position.set(s * k.b * 0.33, oben(k) + 0.0, -0.03); out.push(b);
  }
  return gruppe(out);
});

fr('flechtzopf', 'Langer geflochtener Zopf hinten mit Haargummi.', (c, o) => {
  const k = o.kopf, f = o.farbe;
  const out = [deckel(k, f), hinten(k, f, 0.6), ...seiten(k, f), pony(k, f)];
  for (let i = 0; i < 6; i++) {
    const s = kugel(0.075 - i * 0.004, i % 2 ? hellig(f, -0.1) : f, { material: haarMat(i % 2 ? hellig(f, -0.1) : f), detail: 1 });
    s.position.set((i % 2 ? 1 : -1) * 0.025, k.mitte - 0.05 - i * 0.1, -k.t / 2 - 0.1 - i * 0.012); out.push(s);
  }
  const gummi = zylinder(0.05, 0.05, 0.035, '#e9489e', { segmente: 12 }); gummi.position.set(0, k.mitte - 0.66, -k.t / 2 - 0.17); out.push(gummi);
  const ende = kiste(0.1, 0.12, 0.08, f, { rund: 0.035, material: haarMat(f) }); ende.position.set(0, k.mitte - 0.75, -k.t / 2 - 0.18); out.push(ende);
  return gruppe(out);
});

fr('wellen', 'Lange gewellte Haare bis über die Schultern.', (c, o) => {
  const k = o.kopf, f = o.farbe;
  const out = [deckel(k, f, 0.13), pony(k, f, 0.95)];
  for (let i = 0; i < 4; i++) {
    const w = kiste(k.b + 0.09 - i * 0.01, 0.17, 0.12, f, { rund: 0.06, material: haarMat(f) });
    w.position.set((i % 2 ? 1 : -1) * 0.025, oben(k) - 0.06 - i * 0.15, -k.t / 2 - 0.03); out.push(w);
  }
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    const w = kiste(0.085, 0.17, k.t * 0.55, f, { rund: 0.04, material: haarMat(f) });
    w.position.set(s * (k.b / 2 + 0.03 + (i % 2) * 0.02), oben(k) - 0.1 - i * 0.15, -k.t * 0.2); out.push(w);
  }
  return gruppe(out);
});

fr('hochzopf', 'Hoher Pferdeschwanz oben am Hinterkopf.', (c, o) => {
  const k = o.kopf, f = o.farbe;
  const z = kiste(0.14, 0.44, 0.14, f, { rund: 0.06, material: haarMat(f) }); z.position.set(0, oben(k) - 0.06, -k.t / 2 - 0.15); z.rotation.x = 0.75;
  const g = zylinder(0.07, 0.07, 0.05, '#2f6fdb', { segmente: 14 }); g.position.set(0, oben(k) + 0.06, -k.t / 2 + 0.02); g.rotation.x = 0.75;
  return gruppe(deckel(k, f), hinten(k, f, 0.45), ...seiten(k, f), pony(k, f), z, g);
});

fr('dauerwelle', 'Kurze, dicht gelockte Dauerwelle (typisch Oma).', (c, o) => {
  const k = o.kopf, f = o.farbe, r = c.zufall;
  const out = [deckel(k, f, 0.11)];
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * Math.PI * 2 + r() * 0.15;
    const lage = i % 3;
    let x = Math.cos(a) * (k.b / 2 + 0.005), z = Math.sin(a) * (k.t / 2 + 0.005);
    let y = oben(k) - 0.02 - lage * 0.08;
    if (z > k.t / 2 - 0.1) { y = oben(k) + 0.02; z = Math.min(z, k.t / 2 - 0.06); }
    const s = kugel(0.075 + r() * 0.02, f, { material: haarMat(f), detail: 1 }); s.position.set(x, y, z); out.push(s);
  }
  for (let i = 0; i < 6; i++) { const s = kugel(0.085, f, { material: haarMat(f), detail: 1 }); s.position.set((i - 2.5) * 0.09, oben(k) + 0.05, (i % 2) * 0.08 - 0.04); out.push(s); }
  return gruppe(out);
});

fr('stoppeln', 'Ganz kurzer Stoppelschnitt (Buzzcut).', (c, o) => {
  const k = o.kopf, f = o.farbe;
  const d = kiste(k.b + 0.02, 0.05, k.t + 0.02, f, { rund: 0.02, material: haarMat(f) }); d.position.set(0, oben(k) - 0.01, 0);
  const h = kiste(k.b + 0.02, k.h * 0.45, 0.03, f, { rund: 0.012, material: haarMat(f) }); h.position.set(0, oben(k) - k.h * 0.22, -k.t / 2 - 0.004);
  const out = [d, h];
  for (const s of [-1, 1]) { const x = kiste(0.03, k.h * 0.3, k.t * 0.6, f, { rund: 0.012, material: haarMat(f) }); x.position.set(s * (k.b / 2 + 0.004), oben(k) - k.h * 0.15, -k.t * 0.2); out.push(x); }
  return gruppe(out);
});

fr('seitenzopf', 'Seitlicher Pferdeschwanz über der Schulter.', (c, o) => {
  const k = o.kopf, f = o.farbe;
  const z = kiste(0.15, 0.4, 0.15, f, { rund: 0.065, material: haarMat(f) }); z.position.set(k.b / 2 + 0.1, k.mitte - 0.08, -0.02); z.rotation.z = 0.25;
  const g = zylinder(0.075, 0.075, 0.05, '#ff8a1f', { segmente: 14 }); g.position.set(k.b / 2 + 0.06, k.mitte + 0.12, -0.02); g.rotation.z = Math.PI / 2 + 0.3;
  return gruppe(deckel(k, f), hinten(k, f, 0.55), ...seiten(k, f), pony(k, f), z, g);
});
