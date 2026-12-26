// Laufzeit eines Drehbuchs im Browser: baut alle Szenen (Ort, Figuren, Requisiten, Effekte,
// Texte) einmal auf und zeichnet dann jedes Bild als reine Funktion der Zeit: renderAt(t).
// Gleiche Eingaben → gleiche Bilder, egal in welcher Reihenfolge die Bilder entstehen
// (mehrere Browser rendern verschachtelte Bildnummern parallel).

import * as THREE from 'three';
import { hole, spotsVon, ansichtenVon } from './registry.js';
import { kompiliereSzene, zustandBei, poseBei, ausdruckBei, blickBei, requisitZustand } from './ablauf.js';
import { blickWinkel } from './animationen.js';
import { ausdruckWerte, mischeGesicht } from './gesicht.js';
import { stimmungWerte, mischeStimmung } from './welt.js';
import { kameraBei, setzeKamera, planeKamera } from './kamera.js';
import { mitStandards } from './schema.js';
import * as bau from './bau.js';
import { textTextur } from './texte.js';
import { partikel } from './partikel.js';
import { zufall, hash32, rauschen, clamp, EASING } from './zeit.js';
import { weltzeit } from './zeitlupe.js';
import { GRAD, normWinkel } from './pose.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const EFFEKT_NACHLAUF = 1.6;

// ---------------------------------------------------------------- Langes Ding im Arm (Besen, Speer, Fahne)
const Q_AUF = new THREE.Quaternion(), Q_ARM = new THREE.Quaternion(), Q_WENDE = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI);
/**
 * Requisiten mit userData.folgt_hand (0…1): Hängt der Arm, stehen sie senkrecht neben der Figur; zeigt er nach vorn oder
 * oben, neigen sie sich in Armrichtung mit (ihre Oberseite zeigt dann vom Körper weg). Reine Funktion der Pose.
 */
function haltImArm(R, hand, versatz, richtung, folgt) {
  hand.getWorldQuaternion(Q_ARM);
  const armY = -new THREE.Vector3(0, 1, 0).applyQuaternion(Q_ARM).y;         // −1 = Arm hängt, 0 = waagrecht, 1 = oben
  Q_ARM.multiply(Q_WENDE);
  Q_AUF.setFromEuler(new THREE.Euler(0, richtung + (R.r.richtung || 0) * GRAD, 0));
  Q_AUF.slerp(Q_ARM, folgt * EASING.sanft(clamp((armY + 0.8) / 0.65)));
  versatz.y -= R.groesse * 0.25;
  hand.getWorldPosition(R.obj.position).add(versatz.applyQuaternion(Q_AUF));
  R.obj.quaternion.copy(Q_AUF);
}

// ---------------------------------------------------------------- Sichtprüfung (Kamera-Planung)
/** Kürzester Abstand² eines Punkts c zur Strecke a + dir·[0, L]. */
function abstand2ZurStrecke(a, dir, L, c) {
  const vx = c.x - a.x, vy = c.y - a.y, vz = c.z - a.z;
  const s = clamp(vx * dir.x + vy * dir.y + vz * dir.z, 0, L);
  const dx = vx - dir.x * s, dy = vy - dir.y * s, dz = vz - dir.z * s;
  return dx * dx + dy * dy + dz * dz;
}
/** Schneidet die Strecke a + dir·[0, L] den Quader [min, max]? */
function streckeQuader(a, dir, L, min, max) {
  let t0 = 0, t1 = L;
  for (const k of ['x', 'y', 'z']) {
    const d = dir[k];
    if (Math.abs(d) < 1e-9) { if (a[k] < min[k] || a[k] > max[k]) return false; continue; }
    let u0 = (min[k] - a[k]) / d, u1 = (max[k] - a[k]) / d;
    if (u0 > u1) { const x = u0; u0 = u1; u1 = x; }
    t0 = Math.max(t0, u0); t1 = Math.min(t1, u1);
    if (t0 > t1) return false;
  }
  return true;
}
/** Feste Teile eines Orts, die die Sicht versperren können (mit Hüllkugeln in Weltkoordinaten). */
function sammleVerdecker(wurzel) {
  wurzel.updateMatrixWorld(true);
  const out = [];
  const sichtbar = (o) => { for (let x = o; x && x !== wurzel.parent; x = x.parent) if (!x.visible) return false; return true; };
  wurzel.traverse((o) => {
    if (!o.isMesh || o.isSprite || o.userData.keine_verdeckung || !sichtbar(o)) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    if (mats.every((m) => !m || m.colorWrite === false || (m.transparent && (m.opacity ?? 1) < 0.6) || m.visible === false)) return;
    let kugel;
    if (o.isInstancedMesh) { o.computeBoundingSphere(); kugel = o.boundingSphere.clone(); }
    else { if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); kugel = o.geometry.boundingSphere.clone(); }
    kugel.applyMatrix4(o.matrixWorld);
    if (!(kugel.radius > 0) || kugel.radius > 40) return;   // Böden, Straßen, Hügel am Horizont
    const box = new THREE.Box3().setFromObject(o, false);
    if (box.max.y < 0.06) return;                             // Boden, Teppich, Gehwegplatten
    out.push({ mesh: o, c: kugel.center, r: kugel.radius });
  });
  return out;
}

const SZENEN_MAX = 6;   // so viele Szenen bleiben höchstens gleichzeitig aufgebaut (Überblendungen brauchen zwei)

export class Film {
  constructor(plan, welt) {
    this.plan = plan;
    this.welt = welt;
    this.szenen = plan.szenen.map(() => null);   // entstehen erst bei Bedarf (szene(i)) und werden wieder abgebaut
    this.zuletzt = [];                            // Nummern der aufgebauten Szenen, zuletzt gebrauchte am Ende
    this.aspekt = welt.breite / welt.hoehe;
    this.leer = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
    this.leer.needsUpdate = true;
    this.t = -1;
    this.kameraPlaene = new Map();
    this.raycaster = new THREE.Raycaster();
    this.treffer = [];
  }

  /**
   * Bereitet den Film vor. Szenen werden erst gebaut, wenn das erste Bild sie braucht: Ein Film von drei Minuten hat über
   * hundert Szenen – alle zugleich brauchten je Browser mehr als 2 GB Arbeitsspeicher. alle = true baut jede Szene einmal
   * zur Probe (findet Baufehler gleich am Anfang und nicht erst nach einer halben Stunde).
   */
  aufbauen(alle = false) {
    if (alle) for (let i = 0; i < this.szenen.length; i++) this.szene(i);
    if (this.plan.szenen.some((s) => s.einstellungen.some((e) => e.kamera.unschaerfe))) this.welt.aktiviereUnschaerfe();
  }

  /** Szene Nr. i (Index in plan.szenen): bei Bedarf bauen, die am längsten nicht gebrauchten abbauen. */
  szene(i) {
    if (!this.szenen[i]) this.szenen[i] = this.baueSzene(this.plan.szenen[i]);
    if (this.zuletzt[this.zuletzt.length - 1] !== i) {
      this.zuletzt = this.zuletzt.filter((x) => x !== i); this.zuletzt.push(i);
      while (this.zuletzt.length > SZENEN_MAX) this.baueSzeneAb(this.zuletzt.shift());
    }
    return this.szenen[i];
  }

  /** Szene abbauen: Speicher von Formen, Oberflächen, Bildern und Schatten freigeben. Geteiltes legt three.js bei Bedarf neu an. */
  baueSzeneAb(i) {
    const sz = this.szenen[i];
    if (!sz) return;
    this.szenen[i] = null;
    this.welt.szene.remove(sz.gruppe);
    const bilder = new Set();
    const merke = (x) => { if (x && x.isTexture && x !== this.leer) bilder.add(x); };
    const freiMaterial = (m) => {
      for (const w of Object.values(m)) merke(w);
      if (m.uniforms) for (const u of Object.values(m.uniforms)) { if (u && Array.isArray(u.value)) u.value.forEach(merke); else merke(u && u.value); }
      m.dispose();
    };
    sz.gruppe.traverse((o) => {
      if (o.geometry && o.geometry.dispose) o.geometry.dispose();
      for (const m of [].concat(o.material || [], o.customDepthMaterial || [], o.customDistanceMaterial || [])) freiMaterial(m);
      if (o.skeleton && o.skeleton.dispose) o.skeleton.dispose();
      if (typeof o.dispose === 'function') o.dispose();   // Lichter (Schattenbild), Spiegel, InstancedMesh
    });
    for (const liste of Object.values(sz.texte)) for (const t of liste) merke(t.tex);
    for (const e of sz.effekte) if (e.inst && typeof e.inst.dispose === 'function') e.inst.dispose();
    for (const b of bilder) b.dispose();
    sz.gruppe.clear();
  }

  baueSzene(s) {
    const plan = this.plan;
    const gruppe = new THREE.Group(); gruppe.visible = false; gruppe.name = `szene:${s.index}`;
    this.welt.szene.add(gruppe);
    const ortE = hole('orte', s.ort.name);
    const reg = { lampen: [], leuchtend: [], fenster: [], flaechen: {} };
    const leer = this.leer;
    const ctx = {
      THREE, bau, zufall: zufall(hash32(`${plan.seed}|ort|${s.index}|${s.ort.name}`)), optionen: s.ort.optionen, textTextur,
      lampe: (licht, basis = 5) => { reg.lampen.push({ licht, basis }); },
      leuchtend: (material, { tag = 0, nacht = 1 } = {}) => { reg.leuchtend.push({ material, tag, nacht }); },
      fenster: (material, staerke = 1) => { reg.fenster.push({ material, staerke }); },
      textflaeche: (name, mesh, o = {}) => {
        const m = mesh.material;
        const orig = { map: m.map, sichtbar: mesh.visible };
        if (!m.map) { m.map = leer; m.needsUpdate = true; }
        if (o.leuchten && !m.emissiveMap) { m.emissiveMap = leer; m.emissive = new THREE.Color(1, 1, 1); m.emissiveIntensity = 0; m.needsUpdate = true; }
        reg.flaechen[name] = { mesh, o, orig };
      },
    };
    const ortObjekt = ortE.baue(ctx, s.ort.optionen);
    gruppe.add(ortObjekt);
    const k = kompiliereSzene(s, plan.figuren, plan.seed);
    const sz = {
      s, gruppe, reg, ort: ortE, k, ortObjekt,
      spots: spotsVon(ortE, s.ort.optionen), ansichten: ansichtenVon(ortE, s.ort.optionen),
      figuren: {}, requisiten: {}, effekte: [], texte: {},
      lichtA: stimmungWerte(s.licht.stimmung),
      wechsel: s.licht.wechsel.map((w) => ({ ...w, werte: stimmungWerte(w.zu) })),
      vorne: (ortE.vorne || 0) * GRAD,
    };
    sz.verdecker = sammleVerdecker(ortObjekt);
    // Figuren
    for (const id of Object.keys(s.figuren)) {
      const aussehen = plan.figuren[id];
      const koerper = hole('koerper', aussehen.koerper || 'mensch');
      const fig = koerper.baue({ THREE, bau, seed: plan.seed, id, zufall: zufall(hash32(`${plan.seed}|bau|${id}`)) }, aussehen);
      gruppe.add(fig.wurzel);
      const spur = k.figuren[id];
      sz.figuren[id] = { fig, spur, blinzeln: blinzelPlan(hash32(`${plan.seed}|blinzeln|${id}`), plan.dauer + 2), mund: rauschen(`${plan.seed}|mund|${id}`) };
    }
    // Requisiten
    for (const r of s.requisiten) {
      const e = hole('requisiten', r.typ);
      const inner = e.baue({ THREE, bau, textTextur, zufall: zufall(hash32(`${plan.seed}|req|${r.id}`)), leuchtend: ctx.leuchtend }, r.params);
      bau.schatten(inner, true, true);
      const huelle = new THREE.Group(); huelle.add(inner); huelle.scale.setScalar(r.groesse || 1); huelle.name = `requisit:${r.id}`;
      gruppe.add(huelle);
      sz.requisiten[r.id] = { obj: huelle, inner, e, r, spur: k.requisiten[r.id], groesse: (e.groesse || 0.4) * (r.groesse || 1) };
    }
    // Effekte (aus dem Drehbuch und automatisch erzeugte, z. B. „puff“ bei erscheinen)
    for (const ef of [...s.effekte, ...k.effekte]) {
      const e = hole('effekte', ef.typ);
      if (!e) continue;
      const params = ef.implizit ? mitStandards(e.parameter || {}, {}) : ef.params;
      const zg = this.zielGroesse(sz, ef.an);
      const seedE = hash32(`${plan.seed}|effekt|${s.index}|${ef.typ}|${ef.von}`);
      const ectx = {
        THREE, bau, textTextur, zielGroesse: zg, dauer: ef.bis - ef.von, zufall: zufall(seedE),
        partikel: (o) => partikel({ seed: seedE, ...o }),
      };
      const inst = e.erzeuge(ectx, params);
      inst.objekt.visible = false;
      gruppe.add(inst.objekt);
      sz.effekte.push({ ef, e, inst });
    }
    // Texte: Texturen vorab erzeugen
    for (const t of s.texte) {
      const f = reg.flaechen[t.flaeche];
      if (!f) continue;
      const o = f.o;
      const tex = textTextur({ text: t.text, breite: o.breite || 1024, hoehe: o.hoehe || 512, hintergrund: t.hintergrund || o.hintergrund, rand: o.rand, farbe: t.farbe || o.farbe, schrift: t.schrift || o.schrift, kontur: o.kontur, polster: o.polster ?? 0.1, radius: o.radius ?? 0 });
      (sz.texte[t.flaeche] = sz.texte[t.flaeche] || []).push({ ...t, tex });
    }
    return sz;
  }

  zielGroesse(sz, ref) {
    if (ref == null || Array.isArray(ref)) return 1;
    const [kopf, teil] = ref.split('.');
    if (sz.k.figuren[kopf]) return teil ? 0.45 * sz.k.figuren[kopf].masse.skala : sz.k.figuren[kopf].masse.hoehe / 2;
    const r = sz.s.requisiten.find((x) => x.id === kopf);
    if (r) { const e = hole('requisiten', r.typ); return Math.max(0.25, (e.groesse || 0.4) * (r.groesse || 1)); }
    return 1;
  }

  /** Körperpunkte einer Figur zur Zeit `zeit` (rein aus der Spur, ohne Gesten – stabil für die Kamera). */
  koerperPunkte(spur, zeit) {
    const z = zustandBei(spur, zeit);
    const m = spur.masse;
    const s = z.skala ?? 1;
    const dir = V(Math.sin(z.richtung), 0, Math.cos(z.richtung));
    const punkte = (h) => {
      // Höhe der Wurzel zählt mit (die Pose setzt Sitz/Liege-Höhe relativ zur Wurzel – z. B. sitzend schweben)
      if (h === 'sitzen') { const p = (z.y || 0) + (z.sitz_hoehe || 0) + m.bein.t / 2; return { kopf: V(z.x, p + (m.kopfMitte - m.huefte) * s, z.z), mitte: V(z.x, p + 0.35 * (m.hoehe - m.huefte) * s, z.z) }; }
      // Rückenlage: Kopf entgegen der Blickrichtung; Bauchlage (umfallen nach vorne): Kopf in Blickrichtung
      if (h === 'liegen') { const p = (z.y || 0) + (z.liege_hoehe || 0) + m.torso.t / 2; const d = (m.kopfMitte - m.huefte) * s * (z.liege_art === 'bauch' ? -1 : 1); return { kopf: V(z.x, p, z.z).addScaledVector(dir, -d), mitte: V(z.x, p, z.z).addScaledVector(dir, -0.3 * d) }; }
      return { kopf: V(z.x, z.y + m.kopfMitte * s, z.z), mitte: V(z.x, z.y + m.hoehe * 0.5 * s, z.z) };
    };
    let p = punkte(z.haltung_von);
    if (z.haltung_von !== z.haltung_zu && z.k > 0) { const q = punkte(z.haltung_zu); p = { kopf: p.kopf.lerp(q.kopf, z.k), mitte: p.mitte.lerp(q.mitte, z.k) }; }
    const augen = p.kopf.clone().add(V(0, 0.02 * m.kopfSkala * s, 0)).addScaledVector(dir, z.haltung === 'liegen' ? 0 : 0.2 * m.kopfSkala * s);
    if (z.haltung === 'liegen') augen.y += 0.2 * m.kopfSkala * s;
    return { z, dir, ...p, augen, punkt: V(z.x, z.y, z.z) };
  }

  /**
   * Zielinformation für Kamera, Blicke, Effekte. exakt = true nur für das gerade gezeichnete Bild
   * (dann zählen die posierten Hände und die tatsächliche Lage der Requisiten).
   */
  zielInfo(sz, ref, zeit, exakt = false) {
    if (ref == null) return null;
    if (Array.isArray(ref)) { const p = V(...ref); return { art: 'punkt', punkt: p, mitte: p.clone(), kopf: p.clone(), richtung: null, groesse: 1 }; }
    if (ref === 'kamera') { const p = this.welt.kamera.position.clone(); return { art: 'kamera', punkt: p, mitte: p, kopf: p, richtung: 0 }; }
    const [kopf, teil] = ref.split('.');
    const F = sz.figuren[kopf];
    if (F) {
      const k = this.koerperPunkte(F.spur, zeit);
      const m = F.spur.masse;
      const s = k.z.skala ?? 1;
      const info = { art: 'figur', id: kopf, punkt: k.punkt, kopf: k.kopf, augen: k.augen, mitte: k.mitte, richtung: k.z.richtung, skala: (m.hoehe / 1.95) * s, kopfSkala: m.kopfSkala * s, groesse: m.hoehe * s, haltung: k.z.haltung, sichtbar: k.z.sichtbar };
      if (teil) {
        let p;
        if (teil === 'kopf' || teil === 'gesicht') p = k.kopf.clone();
        else if (teil === 'augen') p = k.augen.clone();
        else if (teil === 'brust') p = k.mitte.clone().lerp(k.kopf, 0.45);
        else if (teil === 'ruecken') { const [rh, rt] = m.ruecken || [m.brust, m.torso.t / 2]; p = k.punkt.clone().addScaledVector(k.dir, -rt * s).add(V(0, rh * s, 0)); }
        else if (teil === 'fuesse') p = k.punkt.clone();
        else if (teil === 'oben') p = k.kopf.clone().add(V(0, 0.45 * m.kopfSkala * s, 0));
        else if ((teil === 'hand_rechts' || teil === 'hand_links') && exakt) p = F.fig.anker[teil].getWorldPosition(V());
        else p = k.punkt.clone().addScaledVector(k.dir, 0.3).add(V(0, m.huefte * 1.1 * s, 0));
        return { ...info, art: 'figurteil', punkt: p, mitte: p.clone(), kopf: p.clone(), augen: p.clone(), groesse: 0.5 * m.skala };
      }
      return info;
    }
    const R = sz.requisiten[kopf];
    if (R) {
      let p, richtung = (R.r.richtung || 0) * GRAD;
      const rz = requisitZustand(R.spur, zeit);
      if (exakt) p = R.obj.getWorldPosition(V());
      else if (rz.an && sz.figuren[rz.an.figur]) {
        const k = this.koerperPunkte(sz.figuren[rz.an.figur].spur, zeit);
        p = k.punkt.clone().addScaledVector(k.dir, 0.35).add(V(0, 0.95 * (k.z.skala ?? 1) * sz.figuren[rz.an.figur].spur.masse.skala, 0));
        richtung = k.z.richtung;
      } else p = V(...(rz.pos || R.r.pos));
      if (!exakt && rz.richtung != null && !rz.an) richtung = rz.richtung * GRAD;
      const mitte = p.clone().add(V(0, R.groesse * 0.4, 0));
      return { art: 'requisit', punkt: p, mitte, kopf: mitte.clone(), richtung, groesse: R.groesse };
    }
    const S = sz.spots[kopf];
    if (S) {
      const p = V(S.pos[0], S.pos[1] || 0, S.pos[2]);
      const ab = S.art === 'ablage';
      return { art: 'spot', punkt: p, mitte: p.clone().add(V(0, ab ? 0.15 : 0.95, 0)), kopf: p.clone().add(V(0, ab ? 0.2 : 1.65, 0)), richtung: S.richtung != null ? S.richtung * GRAD : null, groesse: ab ? 0.4 : 1.2 };
    }
    return null;
  }

  /** Trifft die Strecke a + dir·[0, L] die Figur F (zur Zeit zeit)? */
  figurImWeg(F, a, dir, L, zeit) {
    const k = this.koerperPunkte(F.spur, zeit);
    if (!k.z.sichtbar) return false;
    const m = F.spur.masse, s = k.z.skala ?? 1;
    const rk = 0.34 * m.kopfSkala * s;
    if (abstand2ZurStrecke(a, dir, L, k.kopf) < rk * rk) return true;
    if (k.z.haltung === 'liegen' || (k.z.haltung_von !== k.z.haltung_zu && k.z.k > 0)) {
      const r = 0.5 * m.breite * s;
      const min = V(Math.min(k.kopf.x, k.punkt.x, k.mitte.x) - r, Math.min(k.punkt.y, k.kopf.y) - 0.05, Math.min(k.kopf.z, k.punkt.z, k.mitte.z) - r);
      const max = V(Math.max(k.kopf.x, k.punkt.x, k.mitte.x) + r, Math.max(k.kopf.y, k.mitte.y) + rk, Math.max(k.kopf.z, k.punkt.z, k.mitte.z) + r);
      return streckeQuader(a, dir, L, min, max);
    }
    // in Figur-Koordinaten drehen (Figur schaut nach +Z)
    const c = Math.cos(k.z.richtung), sn = Math.sin(k.z.richtung);
    const rx = a.x - k.punkt.x, rz = a.z - k.punkt.z;
    const al = V(rx * c - rz * sn, a.y, rx * sn + rz * c);
    const dl = V(dir.x * c - dir.z * sn, dir.y, dir.x * sn + dir.z * c);
    const hals = k.kopf.y - rk;
    const sitzt = k.z.haltung === 'sitzen';
    const unten = sitzt ? k.mitte.y - 0.45 * m.skala * s : k.punkt.y;
    const min = V(-0.5 * m.breite * s, unten, -0.24 * m.skala * s);
    const max = V(0.5 * m.breite * s, hals, (sitzt ? 0.75 : 0.24) * m.skala * s);
    return streckeQuader(al, dl, L, min, max);
  }

  /** Ist die Strecke a→b (bis kurz vor b) durch Ort, andere Figuren oder Requisiten versperrt? */
  strahlVersperrt(sz, a, b, ausser, zeit) {
    const dir = b.clone().sub(a);
    const L0 = dir.length();
    if (L0 < 0.3) return false;
    dir.divideScalar(L0);
    const L = L0 - 0.25;
    // andere Figuren: Kopf als Kugel, Rumpf mit Armen als gedrehter Quader (liegend: Quader um alles)
    for (const [id, F] of Object.entries(sz.figuren)) {
      if (ausser.includes(id)) continue;
      if (this.figurImWeg(F, a, dir, L, zeit)) return true;
    }
    // freie Requisiten (Kugel)
    for (const [id, R] of Object.entries(sz.requisiten)) {
      if (ausser.includes(id)) continue;
      const rz = requisitZustand(R.spur, zeit);
      if (rz.an || rz.flug || !rz.sichtbar) continue;
      const p = rz.pos || R.r.pos;
      const c = V(p[0], p[1] + R.groesse * 0.5, p[2]);
      const rr = R.groesse * 0.45;
      if (abstand2ZurStrecke(a, dir, L, c) < rr * rr) return true;
    }
    // der Ort selbst (Raycast nur bei Kandidaten, deren Hüllkugel die Strecke berührt)
    const rc = this.raycaster;
    rc.set(a, dir); rc.near = 0; rc.far = L;
    for (const o of sz.verdecker) {
      if (abstand2ZurStrecke(a, dir, L, o.c) > o.r * o.r) continue;
      this.treffer.length = 0;
      o.mesh.raycast(rc, this.treffer);
      if (this.treffer.some((h) => h.distance <= L)) return true;
    }
    return false;
  }

  /**
   * Welcher Anteil des Bilds ist von Dingen VOR dem Motiv bedeckt? 5 × 8 Strahlen durchs Bild,
   * jeweils bis kurz vor die Ebene des Motivs (Boden, Teppich zählen nicht).
   */
  vordergrund(sz, kam, motiv, ausser, zeit) {
    const f = kam.blick.clone().sub(kam.pos).normalize();
    const r = new THREE.Vector3().crossVectors(f, V(0, 1, 0));
    if (r.lengthSq() < 1e-8) r.set(1, 0, 0); else r.normalize();
    const u = new THREE.Vector3().crossVectors(r, f).normalize();
    const tv = Math.tan((kam.fov * GRAD) / 2), th = tv * this.aspekt;
    const dS = motiv.clone().sub(kam.pos).dot(f);
    if (dS < 0.6) return 0;
    let n = 0, zu = 0;
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < 8; j++) {
        const a = -0.88 + (1.76 * i) / 4, b = -0.9 + (1.8 * j) / 7;
        const dir = f.clone().addScaledVector(r, a * th).addScaledVector(u, b * tv).normalize();
        const len = (dS - 0.35) / Math.max(dir.dot(f), 0.2);
        n++;
        if (len > 0.3 && this.strahlVersperrt(sz, kam.pos, kam.pos.clone().addScaledVector(dir, len + 0.25), ausser, zeit)) zu++;
      }
    }
    return zu / n;
  }

  /** Plan (Richtung) der Kamera einer Einstellung – einmal berechnet, für alle Bilder gleich. */
  kameraPlan(sz, spec) {
    if (this.kameraPlaene.has(spec.nr)) return this.kameraPlaene.get(spec.nr);
    let plan = null;
    const k = spec.kamera;
    const welt = (zeit) => weltzeit(spec.zeitlupe, zeit);   // Kamera fragt in Bildzeit, die Welt lebt in Weltzeit
    const totaleDesOrts = k.preset === 'totale' && k.ziel == null && sz.ansichten.totale;
    if (k.preset && !totaleDesOrts) {
      const ctx = {
        zielInfo: (ref, zeit) => this.zielInfo(sz, ref, welt(zeit), false),
        ansicht: (name, optional) => { const a = sz.ansichten[name]; if (!a && !optional) throw new Error(`Ansicht ${name} fehlt`); return a || null; },
        grenzen: sz.ort.kamera_grenzen || null, aspekt: this.aspekt, seed: this.plan.seed, vorne: sz.vorne,
        figurenIds: Object.keys(sz.figuren),
        sichtTest: (pos, ziele, ausser, zeit) => {
          let summe = 0, zu = 0;
          for (const z of ziele) { summe += z.gewicht; if (this.strahlVersperrt(sz, pos, z.punkt, ausser, welt(zeit))) zu += z.gewicht; }
          return summe ? zu / summe : 0;
        },
        vordergrund: (kam, motiv, ausser, zeit) => this.vordergrund(sz, kam, motiv, ausser, welt(zeit)),
      };
      if (globalThis.__ANIM_DEBUG) ctx.protokoll = [];
      plan = planeKamera(k, spec, ctx);
      if (ctx.protokoll) console.log(`[kamera] Nr. ${spec.nr} ${k.preset} ${JSON.stringify(k.ziel)} → Versatz ${plan.versatz}° · ${JSON.stringify(ctx.protokoll)}`);
    }
    this.kameraPlaene.set(spec.nr, plan);
    return plan;
  }

  einstellungsIndex(t) {
    const E = this.plan.einstellungen;
    let lo = 0, hi = E.length - 1;
    if (t >= E[hi].von) return hi;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (E[mid].von <= t) lo = mid; else hi = mid - 1; }
    return lo;
  }

  /** Gehaltene und freie Requisiten an ihren Platz setzen. */
  setzeRequisiten(sz, t) {
    if (sz.ortObjekt?.userData?.animiere) sz.ortObjekt.userData.animiere(t);   // bewegte Orte (Fahrt, Wolken, Drehung): reine Funktion der Zeit
    for (const R of Object.values(sz.requisiten)) {
      const rz = requisitZustand(R.spur, t);
      R.obj.visible = rz.sichtbar;
      const halte = R.e.halte_versatz || [0, 0, 0];
      if (rz.an && sz.figuren[rz.an.figur]) {
        const F = sz.figuren[rz.an.figur];
        const a = F.fig.anker;
        let p;
        if (rz.an.hand === 'beide') p = a.hand_rechts.getWorldPosition(V()).add(a.hand_links.getWorldPosition(V())).multiplyScalar(0.5).add(V(0, -R.groesse * 0.35, 0));
        else if (rz.an.hand === 'kopf') p = a.oben.getWorldPosition(V()).add(V(0, -0.3 * F.spur.masse.kopfSkala, 0));
        else if (rz.an.hand === 'fuesse') p = V(F.z.x, F.z.y, F.z.z);   // unter den Füßen (Reitwolke, Brett): bewegt und dreht sich mit
        else p = a[rz.an.hand === 'links' ? 'hand_links' : 'hand_rechts'].getWorldPosition(V()).add(V(0, -R.groesse * 0.25, 0));
        const rr = F.z.richtung;
        // „halte_aussen“: so weit neben der Hand (vom Körper weg), damit z. B. ein Besenkopf nicht vor dem Gesicht steht
        const seite = rz.an.hand === 'links' ? 1 : rz.an.hand === 'rechts' ? -1 : 0;
        const ver = V(halte[0] + seite * (R.e.halte_aussen || 0), halte[1], halte[2]);
        const folgt = seite ? R.inner?.userData?.folgt_hand || 0 : 0;
        if (folgt > 0) haltImArm(R, a[seite > 0 ? 'hand_links' : 'hand_rechts'], ver, rr, folgt);
        else {
          p.add(ver.applyAxisAngle(V(0, 1, 0), rr));
          R.obj.position.copy(p);
          R.obj.rotation.set(0, rr + (R.r.richtung || 0) * GRAD, 0);
        }
        R.obj.visible = rz.sichtbar && F.z.sichtbar;
      } else if (rz.flug) {
        const f = rz.flug;
        const werfer = rz.flug_von_figur && sz.figuren[rz.flug_von_figur] ? this.koerperPunkte(sz.figuren[rz.flug_von_figur].spur, rz.flug_start) : null;
        const p0 = werfer ? werfer.punkt.clone().addScaledVector(werfer.dir, 0.35).add(V(0, 1.25 * sz.figuren[rz.flug_von_figur].spur.masse.skala, 0)) : V(...(R.r.pos));
        const p1 = V(...f.nach);
        const u = clamp(rz.flug_u);
        const p = p0.clone().lerp(p1, u); p.y += f.bogen * 4 * u * (1 - u);
        R.obj.position.copy(p);
        R.obj.rotation.set(f.drehen ? u * 6 : 0, (rz.richtung || 0) * GRAD, f.drehen ? u * 3 : 0);
      } else {
        const p = rz.pos || R.r.pos;
        R.obj.position.set(p[0], p[1], p[2]);
        R.obj.rotation.set(0, ((rz.richtung ?? R.r.richtung) || 0) * GRAD, 0);
      }
      if (R.e.animiere) R.e.animiere(R.inner, t);
    }
  }

  /**
   * Einstellung (Index in plan.einstellungen) zur Bildzeit vorbereiten (Szene, Figuren, Kamera, Licht …).
   * t = Weltzeit: gleich der Bildzeit – außer in einer Zeitlupe (zeitlupe.js); nur die Kamera bleibt in Bildzeit.
   */
  bereiteVor(index, tBild) {
    const E = this.plan.einstellungen[index];
    const sz = this.szene(E.szene);
    const spec = sz.s.einstellungen.find((x) => x.nr === E.nr);
    const t = weltzeit(spec.zeitlupe, tBild);
    for (const x of this.szenen) if (x) x.gruppe.visible = x === sz;
    this.t = t;
    const welt = this.welt;

    // 1) Figuren: Wurzel + Pose
    for (const F of Object.values(sz.figuren)) {
      const z = zustandBei(F.spur, t);
      F.z = z;
      const w = F.fig.wurzel;
      w.visible = z.sichtbar;
      w.position.set(z.x, z.y, z.z);
      w.rotation.set(0, z.richtung, 0);
      w.scale.setScalar(Math.max(z.skala ?? 1, 0.0001));
      const zr = (ref) => {
        const info = this.zielInfo(sz, ref, t, false);
        if (!info) return null;
        const schulter = V(z.x, z.y + F.spur.masse.huefte + F.spur.masse.arm.y, z.z);
        const b = blickWinkel([schulter.x, schulter.y, schulter.z], z.richtung, [info.mitte.x, info.mitte.y, info.mitte.z]);
        return { gier: b.roh_gier, nick: b.nick + b.rest_nick };
      };
      F.pose = poseBei(F.spur, t, z, { zielRichtung: zr });
      F.fig.setzePose(F.pose);
    }
    sz.gruppe.updateMatrixWorld(true);

    // 2) Requisiten (vorläufig, für die Kamera)
    this.setzeRequisiten(sz, t);
    sz.gruppe.updateMatrixWorld(true);

    // 3) Kamera
    const plan = this.kameraPlan(sz, spec);
    const kam = kameraBei(spec.kamera, spec, tBild, {
      zielInfo: (ref, zeit) => this.zielInfo(sz, ref, weltzeit(spec.zeitlupe, zeit), Math.abs(zeit - tBild) < 1e-9),
      ansicht: (name, optional) => { const a = sz.ansichten[name]; if (!a && !optional) throw new Error(`Ansicht „${name}“ fehlt im Ort`); return a || null; },
      grenzen: sz.ort.kamera_grenzen || null, aspekt: this.aspekt, seed: this.plan.seed, figurenIds: Object.keys(sz.figuren),
    }, plan);
    setzeKamera(welt.kamera, kam);
    if (welt.bokeh) {
      const u = spec.kamera.unschaerfe;
      welt.bokeh.enabled = !!u;
      if (u) { const st = u === true ? 0.6 : u; welt.bokeh.uniforms.focus.value = kam.fokus; welt.bokeh.uniforms.aperture.value = 0.0002 + 0.004 * st; welt.bokeh.uniforms.maxblur.value = 0.012 * st; }
    }

    // 4) Blicke (inkl. „kamera“) + Gesichter
    for (const F of Object.values(sz.figuren)) {
      const b = blickBei(F.spur, t);
      let rest = null;
      const kp = F.fig.anker.kopf.getWorldPosition(V());
      if (b.ziel && b.gewicht > 0 && F.z.haltung !== 'liegen') {
        let ziel = null;
        if (b.ziel === 'kamera') ziel = welt.kamera.position.clone();
        else { const info = this.zielInfo(sz, b.ziel, t, true); if (info) ziel = (info.art === 'figur' ? info.kopf : info.mitte).clone(); }
        if (ziel) {
          const g = F.fig.gelenke;
          const basis = F.z.richtung + g.koerper.rotation.y;
          const w = blickWinkel([kp.x, kp.y, kp.z], basis, [ziel.x, ziel.y, ziel.z]);
          const k = b.gewicht;
          if (b.mit_koerper) {
            const anteil = clamp(w.roh_gier * 0.45, -0.6, 0.6);
            g.koerper.rotation.y += anteil * k;
            const w2 = blickWinkel([kp.x, kp.y, kp.z], basis + anteil * k, [ziel.x, ziel.y, ziel.z]);
            g.kopf.rotation.y += w2.gier * k; g.kopf.rotation.x += w2.nick * k; rest = w2;
          } else { g.kopf.rotation.y += w.gier * k; g.kopf.rotation.x += w.nick * k; rest = w; }
          rest = { x: rest.rest_gier * k, y: rest.rest_nick * k };
        }
      }
      const a = ausdruckBei(F.spur, t);
      const P = mischeGesicht(ausdruckWerte(a.a), ausdruckWerte(a.b), a.k);
      // Blinzeln (nur offene Augenformen)
      const bl = F.blinzeln(t);
      if (bl > 0) P.auge_offen *= 1 - bl;
      // Sprechen
      if (a.mund > 0) {
        const o = 0.12 + 0.55 * Math.abs(F.mund(t * 7.5));
        P.mund_offen = Math.max(P.mund_offen, o * a.mund);
      }
      // was der Kopf nicht schafft, machen die Augen (blick_x > 0 = zur linken Seite der Figur)
      if (rest) { P.blick_x = clamp(P.blick_x + rest.x / 0.6, -1, 1); P.blick_y = clamp(P.blick_y - rest.y / 0.5, -1, 1); }
      F.fig.setzeGesicht(P, t);
    }
    sz.gruppe.updateMatrixWorld(true);
    // gehaltene Requisiten folgen den Händen auch nach Blick-Drehungen des Oberkörpers
    this.setzeRequisiten(sz, t);
    sz.gruppe.updateMatrixWorld(true);

    // 5) Effekte
    for (const E2 of sz.effekte) {
      const { ef, e, inst } = E2;
      const nach = e.nachlauf ?? EFFEKT_NACHLAUF;
      const aktiv = t >= ef.von && t <= ef.bis + nach;
      inst.objekt.visible = aktiv;
      if (!aktiv) continue;
      if (!e.welt) {
        let p = null, richtung = 0;
        if (ef.an != null) {
          const info = this.zielInfo(sz, ef.an, t, true);
          if (info) { p = (info.art === 'spot' ? info.punkt.clone().add(V(0, e.versatz_y ?? 0, 0)) : info.mitte.clone()); richtung = info.richtung || 0; }
        } else if (ef.pos) p = V(...ef.pos);
        if (p) inst.objekt.position.copy(p);
        if (inst.folge_richtung) inst.objekt.rotation.set(0, richtung, 0);
      }
      // ziel(ref): Mitte eines zweiten Ziels (Figur, „figur.teil“, Requisit, Spot, [x, y, z]) in Weltkoordinaten – z. B. für „strahl“
      const ziel = (ref) => { const i = this.zielInfo(sz, ref, t, true); return i ? (i.art === 'spot' ? i.punkt : i.mitte).clone() : null; };
      inst.update(t - ef.von, { dauer: ef.bis - ef.von, u: clamp((t - ef.von) / Math.max(ef.bis - ef.von, 1e-3)), kamera: welt.kamera, t, zielGroesse: this.zielGroesse(sz, ef.an), ziel, bild: welt.finalPass.uniforms });
    }

    // 6) Texte in der Welt
    for (const [name, f] of Object.entries(sz.reg.flaechen)) {
      const liste = sz.texte[name] || [];
      let aktiv = null;
      for (const x of liste) if ((x.von == null || x.von <= t) && (x.bis == null || t < x.bis)) aktiv = x;
      const m = f.mesh.material;
      if (aktiv) {
        if (m.map !== aktiv.tex) { m.map = aktiv.tex; if (m.emissiveMap) m.emissiveMap = aktiv.tex; }
        if (f.o.leuchten) m.emissiveIntensity = f.o.leuchten;
        m.color.setRGB(1, 1, 1);
        f.mesh.visible = true;
      } else {
        const ziel = f.orig.map || this.leer;
        if (m.map !== ziel) { m.map = ziel; if (m.emissiveMap) m.emissiveMap = this.leer; }
        if (f.o.leuchten) m.emissiveIntensity = 0;
        f.mesh.visible = f.o.leer_sichtbar ? true : f.orig.sichtbar;
      }
    }

    // 7) Licht
    let w = sz.lichtA;
    for (const x of sz.wechsel) { if (t >= x.von) w = mischeStimmung(w, x.werte, EASING.sanft(clamp((t - x.von) / Math.max(x.dauer, 1e-3)))); }
    const ws = sz.ort.sonne_drehung ? { ...w, sonne_richtung: w.sonne_richtung + sz.ort.sonne_drehung } : w;
    welt.setzeStimmung(ws, sz.reg);
    const mitte = kam.blick.clone(); mitte.y = Math.max(0, Math.min(mitte.y, 2));
    welt.setzeSchatten(mitte, sz.ort.schatten_radius || 14);
    welt.setzeFuell(kam.pos, kam.blick);
    return { sz, spec, kam };
  }

  /** Overlay (Blitz/Blende) zur Zeit t. */
  overlay(i, t) {
    const E = this.plan.einstellungen;
    let best = null;
    for (const j of [i, i + 1]) {
      if (j <= 0 || j >= E.length) continue;
      const sp = this.plan.szenen[E[j].szene].einstellungen.find((x) => x.nr === E[j].nr);
      const ue = hole('uebergaenge', sp.uebergang.art);
      if (!ue || !ue.overlay) continue;
      const o = ue.overlay(t - E[j].von, sp.uebergang.dauer);
      if (o && (!best || o.staerke > best.staerke)) best = o;
    }
    const ende = this.plan.ende;
    if (ende && ende.uebergang && ende.uebergang !== 'schnitt') {
      const ue = hole('uebergaenge', ende.uebergang);
      const d = ende.dauer || 0.6;
      const start = this.plan.dauer - d;
      if (ue && t >= start) {
        const farbe = ue.overlay ? (ue.overlay(0, 1) || { farbe: '#000000' }).farbe : '#000000';
        const o = { farbe, staerke: EASING.sanft(clamp((t - start) / d)) };
        if (!best || o.staerke > best.staerke) best = o;
      }
    }
    return best;
  }

  /** Überblendung: {andere: index, gewicht} oder null. */
  ueberblendung(i, t) {
    const E = this.plan.einstellungen;
    for (const [j, alt, neu] of [[i + 1, i, i + 1], [i, i - 1, i]]) {
      if (j <= 0 || j >= E.length || alt < 0) continue;
      const sp = this.plan.szenen[E[j].szene].einstellungen.find((x) => x.nr === E[j].nr);
      const ue = hole('uebergaenge', sp.uebergang.art);
      if (!ue || !ue.ueberblenden) continue;
      const gAlt = ue.mischung(t - E[j].von, sp.uebergang.dauer);
      if (gAlt <= 0 || gAlt >= 1) continue;
      return i === alt ? { andere: neu, gewicht: 1 - gAlt } : { andere: alt, gewicht: gAlt };
    }
    return null;
  }

  renderAt(t) {
    const i = this.einstellungsIndex(t);
    const ub = this.ueberblendung(i, t);
    const F = this.welt.finalPass.uniforms;
    F.blend.value = 0; F.manga.value = 0; F.mangaInvers.value = 0;
    this.welt.setzeOverlay('#000000', 0);
    if (ub) {
      this.bereiteVor(ub.andere, t);
      this.welt.merkeBildFuerBlende();
    }
    this.bereiteVor(i, t);
    const o = this.overlay(i, t);
    this.welt.setzeOverlay(o ? o.farbe : '#000000', o ? o.staerke : 0);
    F.blend.value = ub ? ub.gewicht : 0;
    this.welt.render();
    return i;
  }
}

/** Blinzel-Zeitplan (deterministisch): Funktion t → 0..1 (1 = Augen zu). */
function blinzelPlan(seed, bis) {
  const r = zufall(seed);
  const zeiten = [];
  let t = 0.6 + r() * 2.5;
  while (t < bis) { zeiten.push(t); t += 2.2 + r() * 3.4; if (r() < 0.12) { zeiten.push(t - 0.32); } }
  zeiten.sort((a, b) => a - b);
  const D = 0.16;
  return (x) => {
    let lo = 0, hi = zeiten.length - 1, k = -1;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (zeiten[m] <= x) { k = m; lo = m + 1; } else hi = m - 1; }
    if (k < 0) return 0;
    const u = (x - zeiten[k]) / D;
    if (u < 0 || u > 1) return 0;
    return Math.sin(Math.PI * u);
  };
}

export { normWinkel };
