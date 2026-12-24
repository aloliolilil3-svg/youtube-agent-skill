// Requisit „roter_brief“ (dazugekommen am 23.12.2026 für Film 081 „The Gods Made My Match“ – der Brief der Götter,
// unser Marken-Brief wie studio/marke/thumbnail-brief.png; nutzbar für alle Götter-Folgen):
//   dunkelroter Umschlag (Papier mit leichten Flecken) mit unregelmäßiger Goldkante und Faltlinien, die obere Klappe
//   als Scharnier, darauf ein großes Wachssiegel (gewellter, glänzender schwarz-roter Rand, schwarze Mitte, goldene
//   Krone mit Stern, leuchtet sanft) und innen eine Briefkarte mit eigenem Text (Lilita One).
//   Öffnen mit dem Effekt „oeffnen“: die Klappe schwingt über die Oberkante nach hinten, dann gleitet die Karte heraus
//   (Text zeigt nach vorn). "offen": 1 = schon offen. Die Rückseite mit Siegel ist die Vorderseite des Requisits (+Z),
//   wie im Vorschaubild.
//
// Alles rein zeitabhängig: grundzustand() stellt Klappe und Karte jedes Bild auf "offen" zurück, erst danach wirkt
// „oeffnen“; das Leuchten pulsiert nur mit der Filmzeit.

import { registriereRequisit } from '../registry.js';
import { grundzustand } from '../bibliothek/teile.js';
import { hellig } from '../farben.js';

const B = 0.36, H = 0.2, T = 0.012;           // Umschlag in m (Seitenverhältnis wie im Vorschaubild ≈ 1,8 : 1)
const KLAPPE = 0.56 * H;                       // Spitze der Klappe (= Mitte des Siegels) so weit unter der Oberkante
const SIEGEL_R = 0.33 * H;                     // großes Siegel wie im Vorschaubild
const KARTE_B = 0.9 * B, KARTE_H = 0.9 * H;
const KARTE_HUB = 0.86 * H;                    // so weit gleitet die Karte beim Öffnen heraus
const SCHRIFT_UNTEN = 0.16;                    // Text nur auf dem oberen Teil der Karte – der ist offen ganz zu sehen
const OFFEN_WINKEL = (-205 * Math.PI) / 180;   // Klappe schwingt über die Oberkante und lehnt sich nach hinten
const PX = 1024 / B;                           // Pixel pro Meter auf den Texturen

const glatt = (u) => { const x = u < 0 ? 0 : u > 1 ? 1 : u; return x * x * (3 - 2 * x); };

/** Papier mit weichen Flecken in farbe (innerhalb des aktuellen Clip-Pfads). */
function papier(x, b, h, farbe, rng, dichte = 1) {
  x.fillStyle = farbe; x.fillRect(0, 0, b, h);
  x.globalAlpha = 0.22;
  for (let i = 0; i < 700 * dichte; i++) {
    x.fillStyle = hellig(farbe, (rng() - 0.5) * 0.2);
    const s = 4 + rng() * 28;
    x.beginPath(); x.ellipse(rng() * b, rng() * h, s, s * (0.5 + rng() * 0.5), rng() * Math.PI, 0, 2 * Math.PI); x.fill();
  }
  x.globalAlpha = 0.18;
  x.strokeStyle = hellig(farbe, -0.3); x.lineWidth = 1.5;
  for (let i = 0; i < 40 * dichte; i++) {   // feine Knitter-Linien wie im Vorschaubild
    let px = rng() * b, py = rng() * h;
    x.beginPath(); x.moveTo(px, py);
    for (let k = 0; k < 4; k++) { px += (rng() - 0.5) * 60; py += (rng() - 0.5) * 40; x.lineTo(px, py); }
    x.stroke();
  }
  x.globalAlpha = 1;
}

/** Unregelmäßige Goldlinie entlang der Punkte (Goldkante wie gerissenes Blattgold). */
function goldLinie(x, punkte, breite, kante, rng) {
  x.lineJoin = 'round'; x.lineCap = 'round';
  for (const [w, f, a] of [[breite * 1.5, hellig(kante, -0.35), 0.55], [breite, kante, 1], [breite * 0.35, hellig(kante, 0.35), 0.9]]) {
    x.globalAlpha = a; x.strokeStyle = f; x.lineWidth = w;
    x.beginPath();
    for (let i = 0; i < punkte.length - 1; i++) {
      const [x0, y0] = punkte[i], [x1, y1] = punkte[i + 1];
      const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 14));
      for (let k = 0; k <= n; k++) {
        const u = k / n, j = (rng() - 0.5) * breite * 0.7;
        const px = x0 + (x1 - x0) * u + j * (y1 - y0) / Math.hypot(x1 - x0, y1 - y0 || 1);
        const py = y0 + (y1 - y0) * u - j * (x1 - x0) / Math.hypot(x1 - x0 || 1, y1 - y0);
        if (i === 0 && k === 0) x.moveTo(px, py); else x.lineTo(px, py);
      }
    }
    x.stroke();
  }
  x.globalAlpha = 1;
}

/** Krone (Einheit: Breite ≈ 1.04, Höhe −0.06 … 0.92) – drei Zacken, die mittlere als Speer, Band unten. */
function kronenFormen(THREE) {
  const s = new THREE.Shape();
  s.moveTo(-0.38, 0.05); s.lineTo(0.38, 0.05); s.lineTo(0.41, 0.17);
  s.quadraticCurveTo(0.53, 0.28, 0.53, 0.63);
  s.quadraticCurveTo(0.41, 0.37, 0.23, 0.31);
  s.quadraticCurveTo(0.12, 0.3, 0.075, 0.4);
  s.lineTo(0, 0.93);
  s.lineTo(-0.075, 0.4);
  s.quadraticCurveTo(-0.12, 0.3, -0.23, 0.31);
  s.quadraticCurveTo(-0.41, 0.37, -0.53, 0.63);
  s.quadraticCurveTo(-0.53, 0.28, -0.41, 0.17);
  s.lineTo(-0.38, 0.05);
  const band = new THREE.Shape();
  band.moveTo(-0.37, -0.06); band.lineTo(0.37, -0.06); band.lineTo(0.38, 0.0); band.lineTo(-0.38, 0.0); band.lineTo(-0.37, -0.06);
  const stern = new THREE.Shape();
  const arme = [[0, 0.24], [0.15, 0], [0, -0.19], [-0.15, 0]];
  const innen = 0.035;
  arme.forEach(([ax, ay], i) => {
    const [bx, by] = arme[(i + 1) % 4];
    const mx = (ax + bx) / 2, my = (ay + by) / 2, ml = Math.hypot(mx, my) || 1;
    if (i === 0) stern.moveTo(ax, ay);
    stern.lineTo((mx / ml) * innen, (my / ml) * innen);
    stern.lineTo(bx, by);
  });
  return { krone: s, band, stern };
}

/** Gewellter Siegelrand (Wachs) als Form mit Radius r. */
function siegelForm(THREE, r) {
  const s = new THREE.Shape();
  const n = 72;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * 2 * Math.PI;
    const rr = r * (1 + 0.05 * Math.sin(9 * a + 0.4) + 0.022 * Math.sin(17 * a + 1.1));
    const px = Math.cos(a) * rr, py = Math.sin(a) * rr;
    if (i === 0) s.moveTo(px, py); else s.lineTo(px, py);
  }
  return s;
}

registriereRequisit({
  name: 'roter_brief', aliase: ['goetterbrief', 'brief_der_goetter', 'red_letter'],
  beschreibung: 'Roter Brief der Götter wie unser Vorschaubild: dunkelroter Umschlag mit Goldkante, großes Wachssiegel mit goldener Krone und Stern (leuchtet), innen eine Karte mit Text – öffnet sich mit dem Effekt „oeffnen“ (Klappe schwingt nach hinten, die Karte gleitet heraus) oder gleich mit "offen": 1; Siegel-Seite = vorne.',
  groesse: 0.36, griff: 'beide', halte_versatz: [0, 0.02, 0.07],
  parameter: {
    text: { typ: 'text', max_laenge: 60, standard: '', beschreibung: 'Text auf der Karte im Brief (Großbuchstaben, z. B. "YOU ARE TOO STRONG.")' },
    offen: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'Grundzustand: 0 = zu (Siegel vorn), 1 = offen, Karte herausgezogen' },
    leuchten: { typ: 'zahl', min: 0, max: 3, standard: 1, beschreibung: 'wie stark Krone und Siegel golden glühen (0 = gar nicht)' },
    neigung: { typ: 'winkel', standard: 0, beschreibung: 'nach hinten kippen (Grad): 0 = aufrecht, 90 = liegt flach mit dem Siegel nach oben' },
    versatz: { typ: 'vec3', standard: [0, 0, 0], beschreibung: 'Verschiebung [seitlich, hoch, vorn] in m – mit "an": "max.kopf", [0, -0.3, 0.28], "groesse": 1.25 und "offen": 1 klebt der offene Brief vor dem Gesicht eines Kindes, die Karte mit Text darüber' },
    farbe: { typ: 'farbe', standard: '#a3161c', beschreibung: 'Umschlag (dunkelrot)' },
    kante: { typ: 'farbe', standard: '#d9a441', beschreibung: 'Goldkante' },
    siegel: { typ: 'farbe', standard: '#2b0609', beschreibung: 'Wachs (schwarz-rot)' },
    gold: { typ: 'farbe', standard: '#f2c14e', beschreibung: 'Krone und Stern' },
    papier: { typ: 'farbe', standard: '#f6e7c6', beschreibung: 'Karte im Brief' },
    textfarbe: { typ: 'farbe', standard: '#7d0f15', beschreibung: 'Schrift auf der Karte' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const g = new THREE.Group();
    const lage = new THREE.Group();
    lage.position.set(...(o.versatz || [0, 0, 0]));
    lage.rotation.x = -((o.neigung || 0) * Math.PI) / 180;
    g.add(lage);
    const schluessel = `${o.farbe}|${o.kante}`;
    const bh = Math.round(H * PX), kh = Math.round(KLAPPE * PX);
    const futter = hellig(o.farbe, -0.55);

    // ------------------------------------------------ Umschlag (Rückseite = +Z mit Faltlinien, Vorderseite schlicht)
    const hinten = bau.canvasTextur(`roter_brief|hinten|${schluessel}`, 1024, bh, (x, b, h, rng) => {
      papier(x, b, h, o.farbe, rng);
      // Tasche unter der Klappe (sieht man erst, wenn sie offen ist): dunkles Futter, oben am Schlitz am dunkelsten
      x.save(); x.beginPath(); x.moveTo(0, 0); x.lineTo(b, 0); x.lineTo(b / 2, kh); x.closePath(); x.clip();
      const gr = x.createLinearGradient(0, 0, 0, kh);
      gr.addColorStop(0, '#0d0204'); gr.addColorStop(0.25, futter); gr.addColorStop(1, hellig(o.farbe, -0.3));
      x.fillStyle = gr; x.fillRect(0, 0, b, kh); x.restore();
      // Faltlinien der unteren Lasche (von den unteren Ecken zur Mitte)
      for (const [w, f] of [[5, hellig(o.farbe, -0.42)], [2, hellig(o.farbe, 0.2)]]) {
        x.strokeStyle = f; x.lineWidth = w; x.globalAlpha = 0.8;
        x.beginPath(); x.moveTo(6, h - 4); x.lineTo(b / 2, kh * 1.02); x.lineTo(b - 6, h - 4); x.stroke();
      }
      x.globalAlpha = 1;
      goldLinie(x, [[4, 4], [b - 4, 4], [b - 4, h - 4], [4, h - 4], [4, 4]], 9, o.kante, rng);
    });
    const vorne = bau.canvasTextur(`roter_brief|vorne|${schluessel}`, 1024, bh, (x, b, h, rng) => {
      papier(x, b, h, o.farbe, rng);
      goldLinie(x, [[4, 4], [b - 4, 4], [b - 4, h - 4], [4, h - 4], [4, 4]], 9, o.kante, rng);
    });
    const goldMat = bau.material(o.kante, { metall: 0.45, rau: 0.3, leuchten: 0.25, leucht_farbe: o.kante });
    const koerper = new THREE.Mesh(new THREE.BoxGeometry(B, H, T), [
      goldMat, goldMat, goldMat, goldMat,
      // leichtes Eigenleuchten: der Brief bleibt auch nachts im Lichtstrahl rot (wie im Vorschaubild)
      new THREE.MeshStandardMaterial({ map: hinten, roughness: 0.82, emissive: new THREE.Color('#ffffff'), emissiveMap: hinten, emissiveIntensity: 0.16 }),
      new THREE.MeshStandardMaterial({ map: vorne, roughness: 0.82, emissive: new THREE.Color('#ffffff'), emissiveMap: vorne, emissiveIntensity: 0.16 }),
    ]);
    koerper.position.y = H / 2; koerper.castShadow = true; koerper.receiveShadow = true;
    lage.add(koerper);

    // ------------------------------------------------ Klappe (Scharnier an der Oberkante der Rückseite)
    const klappeTex = (innenSeite) => bau.canvasTextur(`roter_brief|klappe|${innenSeite ? 'innen' : 'aussen'}|${schluessel}`, 1024, kh, (x, b, h, rng) => {
      x.clearRect(0, 0, b, h);
      x.save(); x.beginPath(); x.moveTo(0, 0); x.lineTo(b, 0); x.lineTo(b / 2, h); x.closePath(); x.clip();
      if (innenSeite) {
        papier(x, b, h, futter, rng, 0.5);
      } else {
        papier(x, b, h, hellig(o.farbe, 0.04), rng);
        const gr = x.createLinearGradient(0, 0, 0, h);        // leichter Schatten zur Spitze hin (Klappe wölbt sich)
        gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.22)');
        x.fillStyle = gr; x.fillRect(0, 0, b, h);
      }
      x.restore();
      goldLinie(x, [[6, 3], [b / 2, h - 5], [b - 6, 3]], 8, o.kante, rng);
    });
    const klappenGeo = new THREE.PlaneGeometry(B, KLAPPE);
    klappenGeo.translate(0, -KLAPPE / 2, 0);
    const aussenTex = klappeTex(false);
    const klappeAussen = new THREE.Mesh(klappenGeo, new THREE.MeshStandardMaterial({ map: aussenTex, roughness: 0.82, alphaTest: 0.5, emissive: new THREE.Color('#ffffff'), emissiveMap: aussenTex, emissiveIntensity: 0.16 }));
    const klappeInnen = new THREE.Mesh(klappenGeo, new THREE.MeshStandardMaterial({ map: klappeTex(true), roughness: 0.9, alphaTest: 0.5 }));
    klappeInnen.rotation.y = Math.PI; klappeInnen.position.z = -0.0005;
    for (const m of [klappeAussen, klappeInnen]) { m.castShadow = true; m.receiveShadow = true; }
    const scharnier = new THREE.Group();
    scharnier.position.set(0, H, T / 2 + 0.001);
    scharnier.add(klappeAussen, klappeInnen);
    lage.add(scharnier);

    // ------------------------------------------------ Wachssiegel an der Spitze der Klappe
    const siegel = new THREE.Group();
    siegel.position.set(0, -KLAPPE + 0.004, 0.002);
    scharnier.add(siegel);
    const wachsGeo = new THREE.ExtrudeGeometry(siegelForm(THREE, SIEGEL_R), { depth: 0.004, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.0045, bevelSegments: 3, curveSegments: 12 });
    const wachsMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(o.siegel), roughness: 0.18, metalness: 0.1, emissive: new THREE.Color('#6a0b16'), emissiveIntensity: 0.22 + 0.12 * o.leuchten });
    const wachs = new THREE.Mesh(wachsGeo, wachsMat); wachs.castShadow = true; siegel.add(wachs);
    const mitte = new THREE.Mesh(new THREE.CylinderGeometry(0.76 * SIEGEL_R, 0.76 * SIEGEL_R, 0.003, 48), new THREE.MeshStandardMaterial({ color: new THREE.Color('#0c0607'), roughness: 0.55 }));
    mitte.rotation.x = Math.PI / 2; mitte.position.z = 0.0085; siegel.add(mitte);
    const formen = kronenFormen(THREE);
    const kronenMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(o.gold), metalness: 0.45, roughness: 0.28, emissive: new THREE.Color(o.gold), emissiveIntensity: 0.35 * o.leuchten });
    const S = 1.22 * SIEGEL_R;
    const extr = { depth: 0.0018, bevelEnabled: true, bevelThickness: 0.0012, bevelSize: 0.0012, bevelSegments: 2, curveSegments: 10 };
    const krone = new THREE.Group();
    for (const f of [formen.krone, formen.band]) krone.add(new THREE.Mesh(new THREE.ExtrudeGeometry(f, extr), kronenMat));
    const sternFarbe = new THREE.Color(hellig(o.gold, 0.3));
    const sternMat = new THREE.MeshStandardMaterial({ color: sternFarbe, metalness: 0.3, roughness: 0.25, emissive: sternFarbe, emissiveIntensity: 0.6 * o.leuchten });
    const stern = new THREE.Mesh(new THREE.ExtrudeGeometry(formen.stern, extr), sternMat);
    stern.position.set(0, 0.5, 0.0024); stern.scale.setScalar(1.15); krone.add(stern);
    krone.scale.set(S, S, 1); krone.position.set(0, -0.43 * S, 0.0098);
    siegel.add(krone);
    // weicher goldener Lichthof um die Krone (additiv, zur Kamera gedreht)
    let hof = null;
    if (o.leuchten > 0) {
      // Ring-Schein um den Rand des Siegels (innen leer: die schwarze Mitte bleibt schwarz)
      const hofTex = bau.canvasTextur('roter_brief|hof', 128, 128, (x) => {
        const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
        gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.36, 'rgba(255,255,255,0)'); gr.addColorStop(0.44, 'rgba(255,255,255,0.55)');
        gr.addColorStop(0.6, 'rgba(255,255,255,0.18)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
      });
      hof = new THREE.Sprite(new THREE.SpriteMaterial({ map: hofTex, color: new THREE.Color(o.gold), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
      hof.scale.setScalar(2.6 * SIEGEL_R); hof.position.z = 0.012; hof.userData.keine_verdeckung = true;
      siegel.add(hof);
    }

    // ------------------------------------------------ Karte im Brief (Papier mit Goldrand; Text oben, nach vorn)
    const karteTex = ctx.textTextur({ text: '', hintergrund: o.papier, rand: o.kante, breite: 1024,
      hoehe: Math.round((1024 * KARTE_H) / KARTE_B), radius: 18 });
    const papierMat = new THREE.MeshStandardMaterial({ map: karteTex, roughness: 0.75, emissive: new THREE.Color('#ffffff'), emissiveMap: karteTex, emissiveIntensity: 0.12, side: THREE.DoubleSide });
    const karte = new THREE.Mesh(new THREE.PlaneGeometry(KARTE_B, KARTE_H), papierMat);
    karte.castShadow = true; karte.receiveShadow = true;
    const text = String(o.text || '').trim();
    if (text) {
      const th = KARTE_H * (1 - SCHRIFT_UNTEN);
      const schriftTex = ctx.textTextur({ text, farbe: o.textfarbe, breite: 1024, hoehe: Math.round((1024 * th) / KARTE_B), polster: 0.12, schrift: 'lilita', zeilen_max: 3 });
      const schrift = new THREE.Mesh(new THREE.PlaneGeometry(KARTE_B, th), new THREE.MeshStandardMaterial({ map: schriftTex, transparent: true, roughness: 0.75, emissive: new THREE.Color('#ffffff'), emissiveMap: schriftTex, emissiveIntensity: 0.12, depthWrite: false }));
      schrift.position.set(0, KARTE_H / 2 - th / 2, 0.0008);
      schrift.castShadow = false;
      karte.add(schrift);
    }
    const karteUnten = 0.05 * H;
    karte.position.set(0, karteUnten + KARTE_H / 2, 0);
    lage.add(karte);

    g.userData.oeffnen = (k) => {
      const kk = Math.max(-0.08, Math.min(1.08, k));
      scharnier.rotation.x = OFFEN_WINKEL * glatt(kk / 0.55) + (kk > 1 ? (kk - 1) * -0.6 : 0) + (kk < 0 ? kk * -0.6 : 0);
      karte.position.y = karteUnten + KARTE_H / 2 + KARTE_HUB * glatt((kk - 0.42) / 0.58);
    };
    g.userData.offen_standard = o.offen;
    g.userData.oeffnen(o.offen);
    g.userData.gluehen = (t) => {
      const p = 0.82 + 0.18 * Math.sin(t * 2.3);
      kronenMat.emissiveIntensity = 0.35 * o.leuchten * p;
      sternMat.emissiveIntensity = 0.6 * o.leuchten * p;
      if (hof) hof.material.opacity = Math.min(1, 0.32 * o.leuchten * p);
    };
    g.userData.gluehen(0);
    return g;
  },
  animiere(obj, t) {
    grundzustand(obj);
    if (obj.userData.gluehen) obj.userData.gluehen(t);
  },
});
