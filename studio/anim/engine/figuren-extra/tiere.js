// Klötzchen-Tiere als eigene Körper: hund, katze (Vierbeiner), hamster, vogel, ente (Zweibeiner).
// Im Drehbuch: "figuren": {"bello": {"koerper": "hund", "fell": "braun"}}. Alle Aktionen funktionieren
// (gehen_zu, rennen_zu, springen, hinsetzen, hinlegen, winken = Pfote heben …); Tiere haben dasselbe
// Gesicht wie die Menschen (alle Ausdrücke), Hund und Katze wedeln mit dem Schwanz (stärker, wenn sie
// sich freuen), Ohren stellen sich bei Staunen auf und hängen bei Traurigkeit. Was ein Tier „in der
// Hand“ hält, trägt es im Maul (Hund, Katze) bzw. im Schnabel.
//
// Vierbeiner: Ursprung zwischen den Vorderpfoten (der Kopf sitzt fast darüber – so trifft die Kamera
// das Gesicht), der Körper reicht nach hinten. Gangart: Trab (diagonale Beinpaare). Sitzen = auf den
// Hinterläufen mit gestreckten Vorderbeinen, Liegen = auf dem Bauch (Sphinx), „umfallen nach vorne“ =
// platt mit gespreizten Beinen.
// Zweibeiner: aufrecht wie Menschen (Flügel = Arme); die Ente watschelt.

import { registriereKoerper } from '../registry.js';
import { hex, hellig } from '../farben.js';
import { kiste, kugel, zylinder, material, canvasTextur } from '../bau.js';
import { braueFarbe } from '../gesicht.js';
import { gesichtsEbene } from './gesicht_extra.js';
import { symbolGruppe, masseObjekt, anker, clamp, zahlAus } from './koerper_werkzeug.js';

const PI = Math.PI;
const SITZ_BEIN = PI / 2 - 0.06;   // Beinwinkel der Grundhaltung „sitzen“ (animationen.js)
const SITZ_NEIGUNG = 0.5;          // Vierbeiner richten sich beim Sitzen so weit auf (Rad)

// ---------------------------------------------------------------- Stimmung aus dem Gesicht
function stimmung(P) {
  const froh = clamp(P.mund_kurve * 0.9 + (P.augen === 'bogen' || P.augen === 'herz' || P.augen === 'stern' ? 0.35 : 0) + P.mund_offen * 0.2);
  const traurig = clamp(P.braue_winkel * 0.7 - P.mund_kurve * 0.4 + P.traenen * 0.5);
  const wach = clamp((P.auge_groesse - 1) * 2.5 + P.braue_hoehe * 0.6 + (P.augen === 'kreis' ? 0.5 : 0));
  const muede = clamp((P.augen === 'zu' ? 0.8 : 0) + (1 - Math.min(1, P.auge_offen)) * 0.8);
  return { froh, traurig, wach, muede };
}

// ---------------------------------------------------------------- Vierbeiner
function vierbeinerGeometrie(S, g) {
  const L0 = S.beinL * g, bB = S.beinB * g;
  const B = S.rumpf.b * g, H = S.rumpf.h * g, L = S.rumpf.l * g;
  const zAbstand = L - 1.8 * bB;
  const hals = { y: H * 0.72, z: zAbstand + bB * 0.5 };
  const kopfG = { y: 0.03 * g, z: 0.04 * g };
  const kb = S.kopf.b * g, kh = S.kopf.h * g, kt = S.kopf.t * g;
  const kopfMitteRel = { y: hals.y + kopfG.y + kh * 0.42, z: hals.z + kopfG.z + kt * 0.22 };
  const rearH = bB / 2 + 0.015 * g;
  const lieH = bB / 2 + 0.01 * g;
  const kopfMitte = L0 + kopfMitteRel.y;
  const sitzKopf = rearH + kopfMitteRel.y * Math.cos(SITZ_NEIGUNG) + kopfMitteRel.z * Math.sin(SITZ_NEIGUNG);
  const liegeKopf = lieH + kopfMitteRel.y;
  const M_H = kopfMitte - 0.08 * g;
  return { L0, bB, B, H, L, zAbstand, hals, kopfG, kb, kh, kt, kopfMitteRel, rearH, lieH, kopfMitte, sitzKopf, liegeKopf, M_H,
    M_BT: 2 * (sitzKopf - (kopfMitte - M_H)), M_TT: 2 * liegeKopf, hoehe: kopfMitte + kh / 2 + (S.ohren === 'spitz' ? 0.1 * g : 0.02 * g) };
}

function vierbeinerMasse(S, a) {
  const g = (a.groesse ?? 1) * (S.skala ?? 1);
  const G = vierbeinerGeometrie(S, g);
  return masseObjekt({
    art: 'vierbeiner',
    skala: 0.45 * g, kopfSkala: (S.kopf.h / 0.52) * g,
    bein_b: G.bB, bein_l: G.L0, bein_t: G.M_BT, bein_x: G.B / 2 - G.bB / 2,
    huefte: G.M_H, torso_b: G.B, torso_h: G.H, torso_t: G.M_TT,
    arm_b: G.bB, arm_l: G.L0, arm_x: G.B / 2, arm_y: G.H,
    kopf_b: G.kb, kopf_h: G.kh, kopf_t: G.kt, hals: G.hals.y,
    kopfMitte: G.kopfMitte, augen: G.kopfMitte + 0.04 * g, hoehe: G.hoehe, brust: G.L0 + G.H * 0.5,
    breite: G.B + 0.1 * g, schritt: 0.8 * G.L0, reichweite: 0.35 * g,
  });
}

function fellTextur(name, f, f2, muster) {
  if (muster === 'einfarbig' || !muster) return null;
  return canvasTextur(`fell|${name}|${f}|${f2}|${muster}`, 256, 256, (x, b, h, r) => {
    x.fillStyle = f; x.fillRect(0, 0, b, h);
    x.fillStyle = f2;
    if (muster === 'streifen') { for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(i * 46 + 8, 0); x.quadraticCurveTo(i * 46 + 30, h / 2, i * 46 + 10, h); x.lineTo(i * 46 + 26, h); x.quadraticCurveTo(i * 46 + 46, h / 2, i * 46 + 24, 0); x.closePath(); x.fill(); } }
    else if (muster === 'flecken') { for (let i = 0; i < 7; i++) { x.beginPath(); x.ellipse(r() * b, r() * h, 22 + r() * 30, 16 + r() * 24, r() * 3, 0, 7); x.fill(); } }
  });
}

function baueVierbeiner(ctx, a, S) {
  const THREE = ctx.THREE;
  const g = (a.groesse ?? 1) * (S.skala ?? 1);
  const G = vierbeinerGeometrie(S, g);
  const m = vierbeinerMasse(S, a);
  const fell = hex(a.fell, S.fell), fell2 = hex(a.fell2, S.fell2);
  const tex = fellTextur(S.name, fell, hellig(fell, -0.28), a.muster);
  const fellMat = tex ? material('#ffffff', { map: tex, rau: 0.85 }) : material(fell, { rau: 0.85 });
  const fellMatGlatt = material(fell, { rau: 0.85 });
  const hellMat = material(fell2, { rau: 0.85 });
  const r = 0.035 * g;

  const wurzel = new THREE.Group(); wurzel.name = `figur:${ctx.id}`;
  const dreh = new THREE.Group(); wurzel.add(dreh);
  const huefte = new THREE.Group(); huefte.rotation.order = 'YXZ'; huefte.position.set(0, G.L0, -G.zAbstand); dreh.add(huefte);
  // Rumpf
  const rumpf = kiste(G.B, G.H, G.L, fell, { rund: 0.06 * g, material: fellMat });
  rumpf.position.set(0, G.H / 2 - 0.02 * g, G.zAbstand / 2); huefte.add(rumpf);
  const bauch = kiste(G.B * 0.7, 0.04 * g, G.L * 0.62, fell2, { rund: 0.015 * g, material: hellMat });
  bauch.position.set(0, -0.025 * g, G.zAbstand / 2 + 0.03 * g); huefte.add(bauch);
  // Beine (Gruppen am Gelenk, Bein hängt nach unten)
  const bein = (x, z, vorne) => {
    const grp = new THREE.Group(); grp.position.set(x, 0, z); grp.rotation.order = 'YXZ';
    const lg = kiste(G.bB, G.L0 + 0.02 * g, G.bB, fell, { rund: r, material: fellMatGlatt });
    lg.position.y = -(G.L0 + 0.02 * g) / 2 + 0.02 * g; grp.add(lg);
    const pfote = kiste(G.bB + 0.012 * g, 0.05 * g, G.bB + 0.03 * g, fell2, { rund: 0.02 * g, material: hellMat });
    pfote.position.set(0, -G.L0 + 0.025 * g, 0.012 * g); grp.add(pfote);
    huefte.add(grp); grp.userData.vorne = vorne; return grp;
  };
  const bx = G.B / 2 - G.bB / 2 - 0.005 * g;
  const hintenR = bein(-bx, 0, false), hintenL = bein(bx, 0, false);
  const vorneR = bein(-bx, G.zAbstand, true), vorneL = bein(bx, G.zAbstand, true);
  const sitzStreck = Math.max(1, (G.rearH + G.zAbstand * Math.sin(SITZ_NEIGUNG)) / G.L0);
  // Hals + Kopf
  const hals = new THREE.Group(); hals.rotation.order = 'YXZ'; hals.position.set(0, G.hals.y, G.hals.z); huefte.add(hals);
  const kopfG = new THREE.Group(); kopfG.rotation.order = 'YXZ'; kopfG.position.set(0, G.kopfG.y, G.kopfG.z); hals.add(kopfG);
  const kc = { y: G.kh * 0.42, z: G.kt * 0.22 };
  const kopfMat = material(fell, { rau: 0.85, eigen: true });
  const kopfFarbe = kopfMat.color.clone();
  const kopf = kiste(G.kb, G.kh, G.kt, fell, { rund: 0.07 * g, material: kopfMat }); kopf.position.set(0, kc.y, kc.z); kopfG.add(kopf);
  const vorn = kc.z + G.kt / 2;
  const augenfarbe = hex(a.augenfarbe, '#2b1d14');
  let gesicht;
  let mundPunkt;
  if (S.schnauze) {
    const sb = S.schnauze.b * g, sh = S.schnauze.h * g, st = S.schnauze.t * g;
    const sy = kc.y - G.kh * 0.24;
    const schn = kiste(sb, sh, st, fell2, { rund: 0.04 * g, material: hellMat }); schn.position.set(0, sy, vorn + st / 2 - 0.02 * g); kopfG.add(schn);
    const nase = kiste(0.1 * g, 0.065 * g, 0.06 * g, '#2a1e1a', { rund: 0.025 * g, rau: 0.35 }); nase.position.set(0, sy + sh / 2 - 0.01 * g, vorn + st - 0.035 * g); kopfG.add(nase);
    const obenH = (kc.y + G.kh / 2 - 0.02 * g) - (sy + sh / 2);
    gesicht = gesichtsEbene(THREE, { breite: G.kb * 0.9, hoehe: obenH, augenfarbe, braue: braueFarbe(a.fell2 || fell), ausschnitt: [0, 70 / 512, 1, 316 / 512] });
    gesicht.mesh.position.set(0, sy + sh / 2 + obenH / 2, vorn + 0.002); kopfG.add(gesicht.mesh);
    const maul = gesicht.flaeche(sb * 0.96, sh * 0.96, [136 / 512, 300 / 512, 376 / 512, 450 / 512]);
    maul.position.set(0, sy - 0.005 * g, vorn + st - 0.02 * g + 0.002); kopfG.add(maul);
    mundPunkt = [0, sy - sh * 0.3, vorn + st - 0.01 * g];
  } else {
    const zusatz = S.gesichtZusatz ? [S.gesichtZusatz] : [];
    gesicht = gesichtsEbene(THREE, { breite: G.kb * 0.88, hoehe: G.kh * 0.88, augenfarbe, braue: braueFarbe(fell), zusatz });
    gesicht.mesh.position.set(0, kc.y - 0.01 * g, vorn + 0.002); kopfG.add(gesicht.mesh);
    mundPunkt = [0, kc.y - G.kh * 0.32, vorn + 0.03 * g];
  }
  // Ohren
  const ohren = [];
  for (const sx of [-1, 1]) {
    const og = new THREE.Group(); og.rotation.order = 'ZXY';
    if (S.ohren === 'spitz') {
      og.position.set(sx * G.kb * 0.3, kc.y + G.kh / 2 - 0.01 * g, kc.z - 0.02 * g);
      const o = new THREE.Mesh(new THREE.ConeGeometry(0.085 * g, 0.15 * g, 4), fellMatGlatt); o.rotation.y = PI / 4; o.position.y = 0.06 * g; o.castShadow = true; og.add(o);
      const i = new THREE.Mesh(new THREE.ConeGeometry(0.042 * g, 0.075 * g, 4), material('#f6a5c0', { rau: 0.8 })); i.rotation.y = PI / 4; i.position.set(0, 0.045 * g, 0.045 * g); og.add(i);
    } else {
      og.position.set(sx * (G.kb / 2 + 0.01 * g), kc.y + G.kh / 2 - 0.05 * g, kc.z - 0.02 * g);
      const o = kiste(0.07 * g, 0.24 * g, 0.15 * g, fell, { rund: 0.03 * g, material: material(hellig(fell, -0.22), { rau: 0.85 }) }); o.position.set(sx * 0.03 * g, -0.1 * g, 0); og.add(o);
    }
    og.userData.seite = sx; kopfG.add(og); ohren.push(og);
  }
  // Halsband
  let halsband = null;
  if (a.halsband !== false && S.halsband !== false) {
    const hf = hex(a.halsbandfarbe, '#e0403a');
    halsband = kiste(G.kb * 0.82, 0.065 * g, G.kt * 0.75, hf, { rund: 0.02 * g, rau: 0.5 }); halsband.position.set(0, -0.005 * g, kc.z - 0.02 * g); kopfG.add(halsband);
    const marke = zylinder(0.04 * g, 0.04 * g, 0.015 * g, '#e9b52b', { segmente: 16, metall: 0.6, rau: 0.3 }); marke.rotation.x = PI / 2; marke.position.set(0, -0.05 * g, kc.z + G.kt * 0.38); kopfG.add(marke);
  }
  // Schwanz
  const schwanzBasis = new THREE.Group(); schwanzBasis.position.set(0, G.H * 0.78, -0.04 * g); huefte.add(schwanzBasis);
  const schwanz = new THREE.Group(); schwanzBasis.add(schwanz);
  const sl = S.schwanz.l * g, sd = S.schwanz.d * g;
  const s1 = kiste(sd, sl, sd, fell, { rund: sd * 0.45, material: fellMatGlatt }); s1.position.y = sl / 2; schwanz.add(s1);
  if (S.schwanz.spitze) { const sp = kiste(sd * 1.15, sl * 0.3, sd * 1.15, fell2, { rund: sd * 0.5, material: hellMat }); sp.position.y = sl * 0.92; schwanz.add(sp); }
  schwanzBasis.rotation.x = -S.schwanz.winkel;
  // Anker
  const A = {};
  A.kopf = anker(THREE, kopfG, [0, kc.y, kc.z]);
  A.gesicht = anker(THREE, kopfG, [0, kc.y, vorn]);
  A.augen = anker(THREE, kopfG, [0, kc.y + 0.04 * g, vorn]);
  A.oben = anker(THREE, kopfG, [0, kc.y + G.kh / 2 + 0.22 * g, kc.z]);
  A.hand_rechts = anker(THREE, kopfG, mundPunkt); A.hand_links = A.hand_rechts;
  A.brust = anker(THREE, huefte, [0, G.H * 0.5, G.zAbstand + 0.08 * g]);
  A.mitte = anker(THREE, huefte, [0, G.H * 0.5, G.zAbstand / 2]);
  A.fuesse = anker(THREE, wurzel, [0, 0.03, 0]);
  wurzel.userData.leinen_punkt = anker(THREE, kopfG, [0, -0.01 * g, kc.z + G.kt * 0.4]);
  // Symbole
  const sym = symbolGruppe(THREE, m.kopfSkala * 1.1);
  sym.gruppe.position.set(0, kc.y + G.kh / 2 + 0.12 * g, kc.z); kopfG.add(sym.gruppe);

  let schwanzPose = [0, 0, 0];
  const phase = zahlAus(`${ctx.seed}|${ctx.id}|schwanz`) * 2 * PI;
  return {
    id: ctx.id, masse: m, wurzel,
    gelenke: { koerper: hals, kopf: kopfG, arm_r: vorneR, arm_l: vorneL, bein_r: hintenR, bein_l: hintenL },
    anker: A,
    setzePose(p) {
      const rb = p.bein_r[0], lb = p.bein_l[0];
      const s = clamp(-Math.max(rb, lb) / SITZ_BEIN);
      const kx = p.kippen[0];
      const q = clamp(Math.abs(kx) / (PI / 2));
      const platsch = kx > 0 ? q : 0;
      const y = G.L0 + p.wurzel[1] - s * (m.bein.t / 2 - m.huefte + G.L0 - G.rearH) - q * (m.torso.t / 2 - m.huefte + G.L0 - G.lieH);
      dreh.position.set(p.wurzel[0], 0, p.wurzel[2]);
      dreh.rotation.set(0, p.kippen[1], 0);
      const sk = p.skala || [1, 1, 1]; dreh.scale.set(sk[0], sk[1], sk[2]);
      huefte.position.set(0, y, -G.zAbstand);
      huefte.rotation.set(-SITZ_NEIGUNG * s + 0.5 * p.koerper[0] * (1 - q), 0.3 * p.koerper[1], p.kippen[2] + 0.4 * p.koerper[2] + 0.12 * platsch);
      const hebR = clamp(clamp((Math.abs(p.arm_r[2]) - 0.7) / 1.4) + clamp((-p.arm_r[0] - 1.0) / 1.0));
      const hebL = clamp(clamp((Math.abs(p.arm_l[2]) - 0.7) / 1.4) + clamp((-p.arm_l[0] - 1.0) / 1.0));
      const gang = 1 - q;
      const lHinten = platsch > 0.5 ? 1.35 : -1.4;
      hintenR.rotation.set((rb + SITZ_NEIGUNG * s) * gang + lHinten * q, 0, p.bein_r[2] * 0.6 + 0.25 * platsch);
      hintenL.rotation.set((lb + SITZ_NEIGUNG * s) * gang + lHinten * q, 0, p.bein_l[2] * 0.6 - 0.25 * platsch);
      vorneR.rotation.set((lb * (1 - s) + SITZ_NEIGUNG * s - 1.35 * hebR) * gang - 1.4 * q, 0, -0.25 * hebR * gang - 0.2 * platsch);
      vorneL.rotation.set((rb * (1 - s) + SITZ_NEIGUNG * s - 1.35 * hebL) * gang - 1.4 * q, 0, 0.25 * hebL * gang + 0.2 * platsch);
      const st = 1 + (sitzStreck - 1) * s * (1 - q);
      vorneR.scale.y = st; vorneL.scale.y = st;
      hals.rotation.set(0, 0.5 * p.koerper[1], 0);
      kopfG.rotation.set(p.kopf[0] + 0.42 * s * (1 - q) - 0.15 * platsch, p.kopf[1], p.kopf[2]);
      schwanzPose = p.schwanz || [0, 0, 0];
    },
    setzeGesicht(P0, t) {
      const P = gesicht.setze(P0, t);
      const st = stimmung(P);
      for (const og of ohren) {
        const sx = og.userData.seite;
        if (S.ohren === 'spitz') og.rotation.set(-0.15 * st.traurig, 0, sx * (-0.1 + 0.55 * st.traurig - 0.2 * st.wach) + sx * 0.04 * Math.sin(t * 1.3 + sx));
        else og.rotation.set(-0.1 + 0.25 * st.wach, 0, sx * (0.12 + 0.45 * st.wach - 0.08 * st.traurig + 0.05 * Math.sin(t * 2.1 + sx)));
      }
      const amp = (0.12 + 0.55 * st.froh) * (1 - st.traurig * 0.8) * (1 - st.muede * 0.7);
      const freq = 1.4 + 4.5 * st.froh;
      schwanz.rotation.set(schwanzPose[0] + 0.8 * st.traurig + 0.4 * st.muede, schwanzPose[1], amp * Math.sin(t * 2 * PI * freq + phase) + schwanzPose[2]);
      if (P.farbe_ton && P.farbe_ton_staerke > 0.001) kopfMat.color.copy(kopfFarbe).lerp(new THREE.Color(hex(P.farbe_ton)), Math.min(1, P.farbe_ton_staerke));
      else kopfMat.color.copy(kopfFarbe);
      sym.zeige(P, t);
    },
  };
}

// ---------------------------------------------------------------- Zweibeiner
function zweibeinerGeometrie(S, g) {
  const huefte = S.beinL * g;
  const rh = S.rumpf.h * g, rb = S.rumpf.b * g, rt = S.rumpf.t * g;
  const kb = S.kopf.b * g, kh = S.kopf.h * g, kt = S.kopf.t * g;
  const hals = (S.halsY ?? 0.85) * rh;
  const kopfZ = (S.kopfZ ?? 0) * g;
  const kopfMitte = huefte + hals + kh / 2;
  return { huefte, rh, rb, rt, kb, kh, kt, hals, kopfZ, kopfMitte, hoehe: kopfMitte + kh / 2 + (S.extraHoehe ?? 0) * g };
}
function zweibeinerMasse(S, a) {
  const g = (a.groesse ?? 1) * (S.skala ?? 1);
  const G = zweibeinerGeometrie(S, g);
  return masseObjekt({
    art: 'zweibeiner',
    skala: Math.max(0.3, G.hoehe / 1.95), kopfSkala: (S.kopf.h / 0.52) * g,
    bein_b: S.beinB * g, bein_l: G.huefte, bein_t: Math.max(S.beinB * g, 0.06 * g), bein_x: S.beinX * g,
    huefte: G.huefte, torso_b: G.rb, torso_h: G.rh, torso_t: G.rt,
    arm_b: 0.06 * g, arm_l: G.rh * 0.6, arm_x: G.rb / 2, arm_y: G.rh * 0.75,
    kopf_b: G.kb, kopf_h: G.kh, kopf_t: G.kt, hals: G.hals,
    kopfMitte: G.kopfMitte, augen: G.kopfMitte + 0.03 * g, hoehe: G.hoehe, brust: G.huefte + G.rh * 0.6,
    breite: G.rb + 0.12 * g, schritt: Math.max(0.12, 0.9 * G.huefte + 0.05 * g), reichweite: 0.25 * g,
  });
}

function baueZweibeiner(ctx, a, S) {
  const THREE = ctx.THREE;
  const g = (a.groesse ?? 1) * (S.skala ?? 1);
  const G = zweibeinerGeometrie(S, g);
  const m = zweibeinerMasse(S, a);
  const farbe = hex(a.fell ?? a.gefieder, S.farbe), farbe2 = hex(a.fell2 ?? a.bauch, S.farbe2), akzent = hex(a.schnabel, S.akzent);
  const mat = material(farbe, { rau: 0.8 }), mat2 = material(farbe2, { rau: 0.8 }), matA = material(akzent, { rau: 0.55 });

  const wurzel = new THREE.Group(); wurzel.name = `figur:${ctx.id}`;
  const kipp = new THREE.Group(); kipp.position.y = G.huefte; wurzel.add(kipp);
  const becken = new THREE.Group(); kipp.add(becken);
  const koerper = new THREE.Group(); koerper.rotation.order = 'YXZ'; becken.add(koerper);
  // Beine
  const bein = (sx) => {
    const grp = new THREE.Group(); grp.position.set(sx * -S.beinX * g, 0, 0); grp.rotation.order = 'YXZ';
    const lg = kiste(S.beinB * g, G.huefte + 0.03 * g, S.beinB * g, S.beinFarbe ? akzent : farbe, { rund: Math.min(0.02, S.beinB * 0.4) * g, material: S.beinFarbe ? matA : mat });
    lg.position.y = -(G.huefte + 0.03 * g) / 2 + 0.03 * g; grp.add(lg);
    const fb = S.fuss || { b: S.beinB * 1.4, t: S.beinB * 1.8 };
    const fuss = kiste(fb.b * g, 0.035 * g, fb.t * g, akzent, { rund: 0.012 * g, material: S.fussFarbe2 ? mat2 : matA });
    fuss.position.set(0, -G.huefte + 0.018 * g, (fb.t * g) * 0.3); grp.add(fuss);
    becken.add(grp); return grp;
  };
  const bein_r = bein(1), bein_l = bein(-1);
  // Rumpf
  const rumpf = kiste(G.rb, G.rh, G.rt, farbe, { rund: Math.min(0.1, S.rumpfRund ?? 0.08) * g, material: mat });
  rumpf.position.set(0, G.rh / 2 - 0.03 * g, (S.rumpfZ ?? 0) * g); koerper.add(rumpf);
  if (S.bauch !== false) {
    const bauch = kiste(G.rb * 0.56, G.rh * 0.5, 0.024 * g, farbe2, { rund: 0.011 * g, material: mat2 });
    bauch.position.set(0, G.rh * 0.36, (S.rumpfZ ?? 0) * g + G.rt / 2 - 0.004 * g); koerper.add(bauch);
  }
  // Arme / Flügel
  const arm = (sx) => {
    const grp = new THREE.Group(); grp.position.set(sx * -(G.rb / 2 + 0.005 * g), G.rh * 0.72, (S.rumpfZ ?? 0) * g); grp.rotation.order = 'YXZ';
    if (S.fluegel) {
      const f = kiste(0.045 * g, G.rh * 0.62, G.rt * 0.62, farbe, { rund: 0.02 * g, material: material(hellig(farbe, -0.12), { rau: 0.8 }) });
      f.position.set(sx * -0.02 * g, -G.rh * 0.27, -0.02 * g); grp.add(f);
    } else {
      const f = kiste(0.07 * g, G.rh * 0.42, 0.07 * g, farbe, { rund: 0.03 * g, material: mat });
      f.position.set(0, -G.rh * 0.17, 0); grp.add(f);
      const p = kugel(0.04 * g, akzent, { material: matA, detail: 1 }); p.position.set(0, -G.rh * 0.38, 0.01 * g); grp.add(p);
    }
    const hand = new THREE.Object3D(); hand.position.set(0, -G.rh * 0.4, 0.03 * g); grp.add(hand);
    koerper.add(grp); return { grp, hand };
  };
  const ar = arm(1), al = arm(-1);
  // Schwanz
  const schwanz = new THREE.Group(); schwanz.position.set(0, G.rh * 0.15, (S.rumpfZ ?? 0) * g - G.rt / 2); koerper.add(schwanz);
  if (S.schwanz) {
    const s = kiste(S.schwanz.b * g, S.schwanz.h * g, S.schwanz.l * g, farbe, { rund: 0.02 * g, material: material(hellig(farbe, -0.1), { rau: 0.8 }) });
    s.position.set(0, S.schwanz.h * g * 0.3, -S.schwanz.l * g * 0.4); s.rotation.x = -(S.schwanz.winkel ?? 0.5); schwanz.add(s);
  }
  // Kopf
  const kopfG = new THREE.Group(); kopfG.rotation.order = 'YXZ'; kopfG.position.set(0, G.hals, G.kopfZ); koerper.add(kopfG);
  const kc = G.kh / 2;
  const kopfMat = material(farbe, { rau: 0.8, eigen: true });
  const kopfFarbe = kopfMat.color.clone();
  const kopf = kiste(G.kb, G.kh, G.kt, farbe, { rund: Math.min(0.08, S.kopfRund ?? 0.07) * g, material: kopfMat }); kopf.position.set(0, kc, 0); kopfG.add(kopf);
  const vorn = G.kt / 2;
  const augenfarbe = hex(a.augenfarbe, '#1d1410');
  const gesicht = gesichtsEbene(THREE, { breite: G.kb * 0.88, hoehe: G.kh * 0.88, augenfarbe, braue: braueFarbe(hellig(farbe, -0.3)), ohne_mund: !!S.schnabel, zusatz: S.gesichtZusatz ? [S.gesichtZusatz] : [] });
  gesicht.mesh.position.set(0, kc, vorn + 0.002); kopfG.add(gesicht.mesh);
  let schnabelO = null, schnabelU = null;
  let mundPunkt = [0, kc - G.kh * 0.28, vorn + 0.03 * g];
  if (S.schnabel) {
    const sb = S.schnabel.b * g, sh = S.schnabel.h * g, st = S.schnabel.t * g;
    const sy = kc - G.kh * (S.schnabel.y ?? 0.18);
    schnabelO = new THREE.Group(); schnabelO.position.set(0, sy, vorn - 0.01 * g); kopfG.add(schnabelO);
    const o = kiste(sb, sh * 0.55, st, akzent, { rund: Math.min(sh * 0.25, 0.02 * g), material: matA }); o.position.set(0, sh * 0.27, st / 2); schnabelO.add(o);
    schnabelU = new THREE.Group(); schnabelU.position.set(0, sy, vorn - 0.01 * g); kopfG.add(schnabelU);
    const u = kiste(sb * 0.92, sh * 0.45, st * 0.9, akzent, { rund: Math.min(sh * 0.2, 0.02 * g), material: material(hellig(akzent, -0.12), { rau: 0.55 }) }); u.position.set(0, -sh * 0.22, st * 0.45); schnabelU.add(u);
    mundPunkt = [0, sy, vorn + st * 0.9];
  }
  if (S.extras) S.extras({ THREE, g, G, kopfG, koerper, kc, vorn, farbe, farbe2, akzent, mat, mat2, matA });
  // Anker
  const A = {};
  A.kopf = anker(THREE, kopfG, [0, kc, 0]);
  A.gesicht = anker(THREE, kopfG, [0, kc, vorn]);
  A.augen = anker(THREE, kopfG, [0, kc + 0.03 * g, vorn]);
  A.oben = anker(THREE, kopfG, [0, G.kh + 0.22 * g, 0]);
  A.brust = anker(THREE, koerper, [0, G.rh * 0.6, G.rt / 2]);
  A.mitte = anker(THREE, koerper, [0, G.rh * 0.35, 0]);
  A.fuesse = anker(THREE, wurzel, [0, 0.03, 0]);
  if (S.schnabel || S.maulHalten) { A.hand_rechts = anker(THREE, kopfG, mundPunkt); A.hand_links = A.hand_rechts; }
  else { A.hand_rechts = ar.hand; A.hand_links = al.hand; }
  wurzel.userData.leinen_punkt = anker(THREE, koerper, [0, G.rh * 0.85, G.rt / 2]);
  const sym = symbolGruppe(THREE, m.kopfSkala * 1.1);
  sym.gruppe.position.set(0, G.kh + 0.12 * g, 0); kopfG.add(sym.gruppe);

  let schwanzPose = [0, 0, 0];
  return {
    id: ctx.id, masse: m, wurzel, kipp, becken,
    gelenke: { koerper, kopf: kopfG, arm_r: ar.grp, arm_l: al.grp, bein_r, bein_l },
    anker: A,
    setzePose(p) {
      const wackel = S.watscheln ? 0.22 * (p.bein_r[0] - p.bein_l[0]) : 0;
      kipp.position.set(p.wurzel[0], G.huefte + p.wurzel[1], p.wurzel[2]);
      kipp.rotation.set(p.kippen[0], p.kippen[1], p.kippen[2] + wackel);
      const sk = p.skala || [1, 1, 1]; kipp.scale.set(sk[0], sk[1], sk[2]);
      koerper.rotation.set(p.koerper[0] * 0.8, p.koerper[1], p.koerper[2]);
      kopfG.rotation.set(p.kopf[0], p.kopf[1], p.kopf[2] - wackel * 0.5);
      const fl = S.fluegel ? 1.15 : 1;
      ar.grp.rotation.set(p.arm_r[0], p.arm_r[1], p.arm_r[2] * fl);
      al.grp.rotation.set(p.arm_l[0], p.arm_l[1], p.arm_l[2] * fl);
      bein_r.rotation.set(p.bein_r[0] * 0.85, p.bein_r[1], p.bein_r[2]);
      bein_l.rotation.set(p.bein_l[0] * 0.85, p.bein_l[1], p.bein_l[2]);
      schwanzPose = p.schwanz || [0, 0, 0];
    },
    setzeGesicht(P0, t) {
      const P = gesicht.setze(P0, t);
      if (schnabelO) {
        const auf = clamp(P.mund_offen * 0.9 + (P.mund_form === 'o' ? 0.25 : 0) + (P.mund_form_b === 'o' ? 0.25 * (P.mund_form_k || 0) : 0) - (P.mund_form === 'zaehne' ? 0.2 : 0));
        schnabelO.rotation.x = -0.25 * auf; schnabelU.rotation.x = 0.55 * auf;
      }
      const st = stimmung(P);
      schwanz.rotation.set(schwanzPose[0] - 0.2 * st.froh * Math.abs(Math.sin(t * 9)), schwanzPose[1] + 0.25 * st.froh * Math.sin(t * 9), schwanzPose[2]);
      if (P.farbe_ton && P.farbe_ton_staerke > 0.001) kopfMat.color.copy(kopfFarbe).lerp(new THREE.Color(hex(P.farbe_ton)), Math.min(1, P.farbe_ton_staerke));
      else kopfMat.color.copy(kopfFarbe);
      sym.zeige(P, t);
    },
  };
}

// ---------------------------------------------------------------- Registrierung
const FARBE = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });
const GROESSE = { typ: 'zahl', min: 0.3, max: 4, standard: 1, beschreibung: 'Skalierung (1 = normal; 3 = Riesentier)' };
const AUGEN = FARBE('#2b1d14', 'Augenfarbe');

const HUND = {
  name: 'hund', fell: '#b9834f', fell2: '#f3dcb5',
  beinL: 0.3, beinB: 0.12, rumpf: { b: 0.36, h: 0.3, l: 0.66 }, kopf: { b: 0.42, h: 0.36, t: 0.34 },
  schnauze: { b: 0.24, h: 0.15, t: 0.15 }, ohren: 'schlapp', schwanz: { l: 0.3, d: 0.075, winkel: 0.65, spitze: true },
};
registriereKoerper({
  name: 'hund', aliase: ['dog'],
  beschreibung: 'Klötzchen-Hund mit Schlappohren, Schnauze, Halsband und Wedelschwanz (wedelt mehr, wenn er sich freut).',
  parameter: {
    groesse: GROESSE, fell: FARBE('#b9834f', 'Fellfarbe'), fell2: FARBE('#f3dcb5', 'Schnauze, Bauch, Pfoten'),
    muster: { typ: 'wahl', werte: ['einfarbig', 'flecken', 'streifen'], standard: 'einfarbig', beschreibung: 'Fellmuster am Rumpf' },
    halsband: { typ: 'bool', standard: true }, halsbandfarbe: FARBE('rot', 'Halsband'), augenfarbe: AUGEN,
  },
  masse: (a) => vierbeinerMasse(HUND, a),
  baue: (ctx, a) => baueVierbeiner(ctx, a, HUND),
});

function katzenGesicht(x) {
  x.save();
  x.fillStyle = '#f08aa6'; x.strokeStyle = '#b04a68'; x.lineWidth = 4;
  x.beginPath(); x.moveTo(236, 288); x.lineTo(276, 288); x.lineTo(256, 310); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(40,25,20,0.75)'; x.lineWidth = 5; x.lineCap = 'round';
  for (const s of [-1, 1]) for (const [dy, ey] of [[-6, -22], [6, 4], [16, 28]]) { x.beginPath(); x.moveTo(256 + s * 62, 312 + dy); x.lineTo(256 + s * 188, 300 + ey); x.stroke(); }
  x.restore();
}
const KATZE = {
  name: 'katze', fell: '#f0a24a', fell2: '#fff4e2',
  beinL: 0.22, beinB: 0.085, rumpf: { b: 0.27, h: 0.23, l: 0.54 }, kopf: { b: 0.38, h: 0.32, t: 0.28 },
  schnauze: null, ohren: 'spitz', schwanz: { l: 0.42, d: 0.055, winkel: 0.35, spitze: false }, halsband: true,
  gesichtZusatz: katzenGesicht,
};
registriereKoerper({
  name: 'katze', aliase: ['cat'],
  beschreibung: 'Klötzchen-Katze mit Spitzohren, Schnurrhaaren und langem Schwanz.',
  parameter: {
    groesse: GROESSE, fell: FARBE('#f0a24a', 'Fellfarbe'), fell2: FARBE('#fff4e2', 'Bauch und Pfoten'),
    muster: { typ: 'wahl', werte: ['einfarbig', 'flecken', 'streifen'], standard: 'streifen', beschreibung: 'Fellmuster am Rumpf' },
    halsband: { typ: 'bool', standard: false }, halsbandfarbe: FARBE('blau', 'Halsband'), augenfarbe: AUGEN,
  },
  masse: (a) => vierbeinerMasse(KATZE, a),
  baue: (ctx, a) => baueVierbeiner(ctx, a, KATZE),
});

function hamsterGesicht(x) {
  x.save();
  x.fillStyle = '#f08aa6'; x.beginPath(); x.ellipse(256, 296, 20, 14, 0, 0, 7); x.fill();
  x.fillStyle = 'rgba(60,35,20,0.5)'; for (const s of [-1, 1]) for (const dy of [0, 16]) { x.beginPath(); x.arc(256 + s * 52, 310 + dy, 4, 0, 7); x.fill(); }
  x.restore();
}
const HAMSTER = {
  name: 'hamster', farbe: '#e7b26a', farbe2: '#fff3df', akzent: '#f4a6b8',
  beinL: 0.07, beinB: 0.075, beinX: 0.08, rumpf: { b: 0.32, h: 0.3, t: 0.28 }, rumpfRund: 0.1, kopf: { b: 0.34, h: 0.28, t: 0.27 }, kopfRund: 0.09,
  halsY: 0.82, fuss: { b: 0.09, t: 0.11 },
  gesichtZusatz: hamsterGesicht,
  extras: ({ THREE, g, G, kopfG, kc, vorn, farbe, farbe2 }) => {
    for (const sx of [-1, 1]) {
      const b = kiste(0.12 * g, 0.12 * g, 0.14 * g, farbe2, { rund: 0.05 * g, rau: 0.8 }); b.position.set(sx * (G.kb / 2 + 0.015 * g), kc - G.kh * 0.2, vorn - 0.09 * g); kopfG.add(b);
      const o = zylinder(0.06 * g, 0.06 * g, 0.03 * g, farbe, { segmente: 16, rau: 0.8 }); o.rotation.x = PI / 2; o.position.set(sx * G.kb * 0.34, G.kh + 0.02 * g, -0.02 * g); kopfG.add(o);
      const i = zylinder(0.035 * g, 0.035 * g, 0.032 * g, '#f4a6b8', { segmente: 16, rau: 0.8 }); i.rotation.x = PI / 2; i.position.set(sx * G.kb * 0.34, G.kh + 0.02 * g, -0.005 * g); kopfG.add(i);
    }
  },
};
registriereKoerper({
  name: 'hamster',
  beschreibung: 'Pummeliger Klötzchen-Hamster, steht aufrecht (Pfötchen wie Arme), mit dicken Backen und runden Ohren.',
  parameter: { groesse: GROESSE, fell: FARBE('#e7b26a', 'Fellfarbe'), fell2: FARBE('#fff3df', 'Bauch und Backen'), augenfarbe: AUGEN },
  masse: (a) => zweibeinerMasse(HAMSTER, a),
  baue: (ctx, a) => baueZweibeiner(ctx, a, HAMSTER),
});

const VOGEL = {
  name: 'vogel', farbe: '#4d9de0', farbe2: '#ffe3b3', akzent: '#ffa62b',
  beinL: 0.09, beinB: 0.028, beinX: 0.06, beinFarbe: true, fuss: { b: 0.07, t: 0.1 },
  rumpf: { b: 0.28, h: 0.24, t: 0.3 }, kopf: { b: 0.26, h: 0.24, t: 0.24 }, halsY: 0.8, kopfZ: 0.02,
  fluegel: true, schnabel: { b: 0.08, h: 0.07, t: 0.1, y: 0.2 }, schwanz: { b: 0.14, h: 0.03, l: 0.18, winkel: -0.35 },
  extras: ({ THREE, g, kopfG, G, farbe }) => {
    const f = kiste(0.04 * g, 0.1 * g, 0.08 * g, farbe, { rund: 0.015 * g, rau: 0.8 }); f.position.set(0, G.kh + 0.03 * g, -0.02 * g); f.rotation.x = -0.4; kopfG.add(f);
  },
};
registriereKoerper({
  name: 'vogel', aliase: ['bird'],
  beschreibung: 'Kleiner Klötzchen-Vogel mit Flügeln (= Arme, zum Flattern), Schnabel (öffnet sich beim Reden) und Federschopf.',
  parameter: { groesse: GROESSE, gefieder: FARBE('#4d9de0', 'Gefieder'), bauch: FARBE('#ffe3b3', 'Bauch'), schnabel: FARBE('#ffa62b', 'Schnabel und Beine'), augenfarbe: AUGEN },
  masse: (a) => zweibeinerMasse(VOGEL, a),
  baue: (ctx, a) => baueZweibeiner(ctx, a, VOGEL),
});

const ENTE = {
  name: 'ente', farbe: '#f7f7f2', farbe2: '#ffffff', akzent: '#ff9a1f',
  beinL: 0.12, beinB: 0.035, beinX: 0.08, beinFarbe: true, fuss: { b: 0.12, t: 0.15 },
  rumpf: { b: 0.34, h: 0.28, t: 0.44 }, rumpfZ: -0.04, kopf: { b: 0.26, h: 0.25, t: 0.25 }, halsY: 0.9, kopfZ: 0.08,
  fluegel: true, watscheln: true, bauch: false, schnabel: { b: 0.17, h: 0.07, t: 0.14, y: 0.22 }, schwanz: { b: 0.1, h: 0.05, l: 0.12, winkel: -0.7 },
};
registriereKoerper({
  name: 'ente', aliase: ['duck'],
  beschreibung: 'Watschelnde Klötzchen-Ente mit breitem Schnabel und Schwimmfüßen (läuft auch Schlittschuh: gleiten_zu).',
  parameter: { groesse: GROESSE, gefieder: FARBE('#f7f7f2', 'Gefieder (z. B. "gelb" für Küken)'), schnabel: FARBE('#ff9a1f', 'Schnabel und Füße'), augenfarbe: AUGEN },
  masse: (a) => zweibeinerMasse(ENTE, a),
  baue: (ctx, a) => baueZweibeiner(ctx, a, ENTE),
});

export { baueVierbeiner, baueZweibeiner, vierbeinerMasse, zweibeinerMasse, stimmung };
