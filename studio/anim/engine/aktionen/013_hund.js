// Aktionen für Film 013 (Finn und sein Welpe Buddy; auch sonst nutzbar):
//   zuwerfen      – wirft ein gehaltenes Requisit (Ball) im Bogen einer Figur zu; die springt hoch und fängt es
//                   genau im höchsten Punkt (bekommt die Geste „fangsprung“ automatisch; Tiere fangen mit dem Maul)
//   fangsprung    – Sprung mit Schnappen/Greifen in die Luft (Tiere: Vorderpfoten hoch; Menschen: Arme hoch)
//   in_die_arme   – ein Tier (oder kleines Kind) springt einer stehenden Figur in die Arme und wird gehalten
//                   (Wange an Wange, schaut zur Kamera); die Figur bekommt „im_arm_halten“ automatisch
//   im_arm_halten – Arme halten etwas Knuddeliges vor der Brust, Kopf schmiegt sich an, sanftes Wiegen
//   welpenfreude  – fröhliches Herumhopsen auf der Stelle: kleine Hüpfer, Kopf schief, Pfote, Schwanz wedelt
// Alles reine Funktionen der Zeit (Pläne einmal beim Laden).

import { registriereAktion } from '../registry.js';
import { richtungZu } from '../zustaende.js';
import { winkelLerp, normWinkel, GRAD } from '../pose.js';
import { clamp, EASING } from '../zeit.js';

const PI = Math.PI;
const sanft = EASING.sanft;
const zustand = (z, aend) => ({ ...z, haende: { ...z.haende }, ...aend });
const ZIEL_FIGUR = (b) => ({ typ: 'ziel', pflicht: true, beschreibung: b });
const BRUST_ERWACHSEN = 0.74 + 0.66 * 0.62;     // Brusthöhe eines Erwachsenen (masse.js) → Größe der Figur

function handVon(z, id) { return z.haende.rechts === id ? 'rechts' : z.haende.links === id ? 'links' : null; }
function ohne(z, id) { const h = { ...z.haende }; if (h.rechts === id) h.rechts = null; if (h.links === id) h.links = null; return h; }
const istVierbeiner = (info) => !!(info && info.masse && info.masse.art === 'vierbeiner');

// ---------------------------------------------------------------- fangsprung (Geste)
const FANG_APEX = 0.42;     // Sekunden vom Beginn bis zum höchsten Punkt (Standard)

function fangPose(l, d, p, info) {
  const apex = clamp(p.apex ?? FANG_APEX, 0.25, Math.max(0.26, d - 0.2));
  const tA = Math.min(0.16, apex * 0.4);            // Ducken
  const tF = 2 * (apex - tA);                       // Flug
  const h = p.hoehe ?? 0.35;
  const tier = istVierbeiner(info);
  let y = 0, k = 0, duck = 0, land = 0;
  if (l < tA) duck = sanft(l / tA);
  else if (l < tA + tF) { const u = (l - tA) / tF; y = h * 4 * u * (1 - u); k = Math.sin(PI * Math.min(1, u * 1.15)); duck = 1 - sanft(clamp(u / 0.25)); }
  else land = Math.max(0, 1 - (l - tA - tF) / 0.22);
  const vor = 0.08 * k;
  if (tier) {
    return {
      wurzel: [0, y - 0.035 * duck - 0.03 * land, vor],
      koerper: [0.25 * duck - 0.6 * k + 0.15 * land, 0, 0],
      kopf: [-0.3 * k, 0, 0],
      arm_r: [-2.05 * k, 0, 0], arm_l: [-2.05 * k, 0, 0],
      bein_r: [0.65 * k, 0, 0], bein_l: [0.65 * k, 0, 0],
      schwanz: [-0.35 * k, 0.5 * Math.sin(l * 25), 0],
    };
  }
  return {
    wurzel: [0, y - 0.1 * duck - 0.08 * land, 0.5 * vor],
    koerper: [0.25 * duck - 0.12 * k + 0.15 * land, 0, 0],
    kopf: [-0.3 * k, 0, 0],
    arm_r: [-2.75 * k - 0.3 * duck, 0, -0.25 * k], arm_l: [-2.75 * k - 0.3 * duck, 0, 0.25 * k],
    bein_r: [-0.45 * k, 0, -0.06], bein_l: [0.25 * k, 0, 0.06],
    skala: [1 + 0.04 * (duck + land) - 0.03 * k, 1 - 0.07 * (duck + land) + 0.05 * k, 1 + 0.04 * (duck + land) - 0.03 * k],
  };
}

registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0.08, aus: 0.2,
  name: 'fangsprung', aliase: ['jump_catch', 'hochspringen_fangen', 'schnappsprung'],
  beschreibung: 'Springt hoch und fängt etwas in der Luft – Tiere schnappen mit dem Maul (Vorderpfoten hoch, Schwanz fliegt), Menschen greifen mit beiden Armen; der höchste Punkt kommt nach „apex“ Sekunden (kommt bei „zuwerfen“ automatisch).',
  standard_dauer: 0.95, ausdruck: 'freude', blick: true,
  parameter: {
    hoehe: { typ: 'zahl', min: 0, max: 2, standard: 0.35, beschreibung: 'Sprunghöhe (m)' },
    apex: { typ: 'zahl', min: 0.25, max: 2, standard: FANG_APEX, beschreibung: 'Sekunden bis zum höchsten Punkt (dort wird gefangen)' },
    ziel: { typ: 'ziel', beschreibung: 'wohin geschaut wird (Ball, Werfer)' },
  },
  maske: ['wurzel', 'koerper', 'kopf', 'arm_r', 'arm_l', 'bein_r', 'bein_l', 'schwanz'],
  pose: fangPose,
});

// ---------------------------------------------------------------- zuwerfen (Zustand)
registriereAktion({
  art: 'zustand',
  name: 'zuwerfen', aliase: ['ball_zuwerfen', 'throw_to', 'zum_fangen_werfen'],
  beschreibung: 'Wirft ein gehaltenes Requisit (Ball) im Bogen einer Figur zu, die hochspringt und es im höchsten Punkt fängt (Tiere mit dem Maul) – die Fängerin bekommt „fangsprung“ automatisch, das Requisit landet in ihrer Hand bzw. im Maul.',
  standard_dauer: 0.8,
  parameter: {
    requisit: { typ: 'ziel', pflicht: true, beschreibung: 'Requisit-ID (muss gehalten werden)' },
    ziel: ZIEL_FIGUR('wer fängt (Figur)'),
    bogen: { typ: 'zahl', min: 0, max: 6, standard: 0.9, beschreibung: 'Bogenhöhe des Wurfs (m)' },
    sprunghoehe: { typ: 'zahl', min: 0, max: 2, beschreibung: 'wie hoch die Fängerin springt (m; Standard: Tiere 0.3 × ihre Kopfhöhe + 0.15, Menschen 0.25)' },
    flug: { typ: 'zahl', min: 0.35, max: 3, beschreibung: 'Flugzeit des Balls in s (Standard aus der Entfernung)' },
  },
  plane(start, p, ctx) {
    const hand = handVon(start, p.requisit);
    if (!hand) ctx.fehler(`${ctx.figur} hält „${p.requisit}“ nicht (vorher „halten“ oder „aufheben“).`);
    const ziel = typeof p.ziel === 'string' ? p.ziel.split('.')[0] : null;
    const q = ziel ? ctx.punkt(ziel) : null;
    const dauer0 = ctx.dauer ?? 0.8;
    const tLos = Math.min(0.32, dauer0 * 0.45);
    const fest = () => ({ x: start.x, y: start.y, z: start.z, richtung: start.richtung, haltung_von: start.haltung, haltung_zu: start.haltung, k: 0, sichtbar: start.sichtbar, skala: start.skala });
    if (!q || q.art !== 'figur') {
      if (q) ctx.fehler(`„zuwerfen“ braucht als Ziel eine Figur (hier „${p.ziel}“) – für Punkte „werfen“ benutzen.`);
      return { dauer: dauer0, ende: zustand(start, {}), wurzel: fest };
    }
    const qk = ctx.punkt(`${ziel}.kopf`), qh = ctx.punkt(`${ziel}.hand_rechts`);
    const kopfH = Math.max(0.1, (qk ? qk.y : q.y + 1) - q.y);
    const tier = qh && (qh.y - q.y) / kopfH > 0.65;
    const sprung = p.sprunghoehe ?? (tier ? 0.3 * kopfH + 0.15 : 0.25);
    const rf = q.richtung ?? richtungZu(q, start);
    const vor = tier ? 0.75 * kopfH + 0.04 : 0.22;
    const hoch = tier ? 0.79 * kopfH : 1.12 * kopfH;
    const nach = [q.x + Math.sin(rf) * vor, q.y + hoch + sprung, q.z + Math.cos(rf) * vor];
    const weite = Math.hypot(nach[0] - start.x, nach[2] - start.z);
    const flug = p.flug ?? clamp(0.45 + weite * 0.1, 0.55, 1.4);
    const dauer = Math.max(dauer0, tLos + 0.35);
    const ankunft = tLos + flug;
    const apex = Math.min(FANG_APEX, ankunft);
    const richtung = Math.hypot(q.x - start.x, q.z - start.z) > 0.1 ? richtungZu(start, q) : start.richtung;
    const armR = hand === 'links' ? -1 : 1;
    return {
      dauer,
      ende: zustand(start, { richtung, haende: ohne(start, p.requisit) }),
      wurzel(l) { return { ...fest(), richtung: winkelLerp(start.richtung, richtung, sanft(clamp(l / 0.2))) }; },
      pose(l) {
        const u = clamp(l / Math.max(tLos + 0.3, 1e-3));
        const aus = u < 0.5 ? sanft(u / 0.5) : 0;
        const wurf = u >= 0.5 ? Math.sin(PI * clamp((u - 0.5) / 0.5)) : 0;
        const k = Math.max(aus, wurf);
        const arm = u < 0.5 ? [0.9, 0, -0.3 * armR] : [-2.0, 0.1 * armR, -0.1 * armR];
        const teil = { koerper: [u < 0.5 ? -0.1 : 0.14, (u < 0.5 ? -0.22 : 0.18) * armR, 0] };
        teil[armR > 0 ? 'arm_r' : 'arm_l'] = arm;
        return { modus: 'ersetzen', gewicht: k, teil };
      },
      requisiten: [
        { zeit: tLos, id: p.requisit, an: null, flug: { nach, dauer: flug, bogen: p.bogen ?? 0.9, drehen: true } },
        { zeit: ankunft, id: p.requisit, an: { figur: ziel, hand: 'rechts' } },
      ],
      gesten_fuer: [{ figur: ziel, aktion: 'fangsprung', von: ankunft - apex, dauer: apex + 0.55, params: { hoehe: sprung, apex, ziel: p.requisit } }],
    };
  },
});

// ---------------------------------------------------------------- in die Arme springen (Zustand)
/** Lage des gehaltenen Tiers relativ zur haltenden Figur (deren Koordinaten: +X = ihre linke Seite, +Z = vorn). */
function tragePunkt(q, qBrust, m, p) {
  const k = clamp((qBrust.y - q.y) / BRUST_ERWACHSEN, 0.3, 2.5);   // Größe der Halterin (1 = erwachsen)
  const sd = p.seite === 'rechts' ? -1 : 1;
  const B = m.torso.b;                                                // Rumpfbreite des Tiers
  // Kopf des Tiers (sitzt ≈ eine halbe Kopflänge vor dem Ursprung) gleich neben dem Kopf der Halterin
  const lx = sd * (0.28 * (0.6 + 0.4 * k) + 0.085);
  const lz = 0.19 * k + B / 2 + 0.06 + (p.abstand ?? 0);
  const bauch = q.y + 1.36 * k - 0.19 * k + (p.hoehe ?? 0);          // Schulterhöhe − Unterarm
  const r = q.richtung ?? 0;
  return {
    x: q.x + Math.cos(r) * lx + Math.sin(r) * lz,
    z: q.z - Math.sin(r) * lx + Math.cos(r) * lz,
    y: bauch - m.bein.l + 0.02 * m.skala,
    richtung: r + sd * (PI / 2 - 0.4),                                // halb zur Kamera gedreht
    sd, k,
  };
}

function tragePose(sd, l) {
  // hängende Hinterbeine, Vorderpfoten auf dem Arm, Kopf schaut über die Schulter zur Kamera
  const atmen = Math.sin(l * 2.2);
  return {
    koerper: [-0.08 + 0.02 * atmen, 0, 0],
    kopf: [-0.05 + 0.03 * Math.sin(l * 1.3), -sd * 0.95, sd * 0.1],
    arm_r: [-1.5, 0, 0], arm_l: [-1.5, 0, 0],
    bein_r: [0.18, 0, -0.05], bein_l: [0.18, 0, 0.05],
  };
}

registriereAktion({
  art: 'zustand',
  name: 'in_die_arme', aliase: ['auf_den_arm', 'jump_into_arms', 'in_die_arme_springen'],
  beschreibung: 'Ein Tier (oder kleines Kind) springt einer stehenden Figur in die Arme und wird gehalten – Wange an Wange, schaut zur Kamera; die Figur hebt die Arme und bekommt „im_arm_halten“ automatisch. Gilt bis „bis“/„dauer“ (Standard 3.5 s); die haltende Figur bewegt sich solange nicht.',
  standard_dauer: 3.5,
  parameter: {
    ziel: ZIEL_FIGUR('wer hält (Figur, steht still)'),
    seite: { typ: 'wahl', werte: ['links', 'rechts'], standard: 'links', beschreibung: 'auf welcher Seite der haltenden Figur der Kopf des Tiers ist (links = im Bild rechts, wenn sie zur Kamera schaut)' },
    sprung: { typ: 'zahl', min: 0.25, max: 1.5, standard: 0.55, beschreibung: 'Flugzeit des Sprungs (s)' },
    hoehe: { typ: 'zahl', min: -0.6, max: 0.6, standard: 0, beschreibung: 'im Arm höher/tiefer (m)' },
    abstand: { typ: 'zahl', min: -0.3, max: 0.6, standard: 0, beschreibung: 'weiter vor/zurück (m)' },
    kuscheln: { typ: 'bool', standard: true, beschreibung: 'die haltende Figur schmiegt den Kopf an und wiegt sanft' },
  },
  plane(start, p, ctx) {
    if (start.haltung !== 'stehen') ctx.fehler(`${ctx.figur} ${start.haltung === 'sitzen' ? 'sitzt' : 'liegt'} gerade – vorher „aufstehen“.`);
    const ziel = typeof p.ziel === 'string' ? p.ziel.split('.')[0] : null;
    const q = ziel ? ctx.punkt(ziel) : null;
    const dauer = Math.max(ctx.dauer ?? 3.5, (p.sprung ?? 0.55) + 0.3);
    if (!q || q.art !== 'figur') {
      if (q) ctx.fehler(`„in_die_arme“ braucht als Ziel eine Figur (hier „${p.ziel}“).`);
      return { dauer, ende: zustand(start, {}), wurzel: () => ({ x: start.x, y: start.y, z: start.z, richtung: start.richtung, haltung_von: 'stehen', haltung_zu: 'stehen', k: 0, sichtbar: start.sichtbar, skala: start.skala }) };
    }
    const qb = ctx.punkt(`${ziel}.brust`) || { y: q.y + 0.76 };
    const T = tragePunkt(q, qb, ctx.masse, p);
    const tA = 0.13, tF = p.sprung ?? 0.55, tL = tA + tF;
    const d0 = Math.hypot(T.x - start.x, T.z - start.z);
    if (d0 > 3) ctx.warnung(`${ctx.figur} ist ${d0.toFixed(1)} m von ${ziel} entfernt – für „in_die_arme“ vorher näher heran (≈ 0.8–1.5 m).`);
    const bogen = 0.22 + 0.12 * d0;
    const r0 = start.richtung, rT = T.richtung;
    const rSprung = d0 > 0.15 ? richtungZu(start, T) : rT;
    return {
      dauer,
      ende: zustand(start, { x: T.x, y: T.y, z: T.z, richtung: rT }),
      wurzel(l) {
        let x = start.x, y = start.y, z = start.z, richtung = r0;
        if (l < tA) richtung = winkelLerp(r0, rSprung, sanft(l / tA));
        else if (l < tL) {
          const u = (l - tA) / tF;
          x = start.x + (T.x - start.x) * u; z = start.z + (T.z - start.z) * u;
          y = start.y + (T.y - start.y) * u + bogen * 4 * u * (1 - u);
          richtung = winkelLerp(rSprung, rT, sanft(clamp((u - 0.35) / 0.65)));
        } else { x = T.x; y = T.y; z = T.z; richtung = rT; }
        return { x, y, z, richtung, haltung_von: 'stehen', haltung_zu: 'stehen', k: 0, sichtbar: start.sichtbar, skala: start.skala };
      },
      pose(l) {
        const sprungPose = { koerper: [-0.45, 0, 0], kopf: [-0.2, 0, 0], arm_r: [-2.0, 0, 0], arm_l: [-2.0, 0, 0], bein_r: [0.7, 0, 0], bein_l: [0.7, 0, 0] };
        const duck = { wurzel: [0, -0.035, 0], koerper: [0.3, 0, 0], kopf: [0.1, 0, 0] };
        if (l < tA) return { modus: 'ersetzen', gewicht: sanft(l / tA), teil: duck };
        if (l < tL) {
          const u = (l - tA) / tF;
          const a = sanft(clamp(u / 0.3)), b = sanft(clamp((u - 0.7) / 0.3));
          const halt = tragePose(T.sd, l);
          const teil = {};
          for (const key of Object.keys(sprungPose)) teil[key] = sprungPose[key].map((v, i) => v * (1 - b) + ((halt[key] || [0, 0, 0])[i]) * b);
          return { modus: 'ersetzen', gewicht: Math.max(a, b), teil };
        }
        return { modus: 'ersetzen', gewicht: 1, teil: tragePose(T.sd, l) };
      },
      gesten_fuer: [{ figur: ziel, aktion: 'im_arm_halten', von: tA + tF * 0.45, dauer: Math.max(0.3, dauer - tA - tF * 0.45), params: { seite: p.seite || 'links', kuscheln: p.kuscheln !== false } }],
    };
  },
});

// ---------------------------------------------------------------- im Arm halten (Geste)
registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0.25, aus: 0.35,
  name: 'im_arm_halten', aliase: ['knuddeln', 'tier_halten', 'cuddle'],
  beschreibung: 'Hält etwas Knuddeliges (Welpe, Katze, Teddy) mit beiden Armen vor der Brust, schmiegt den Kopf an und wiegt sanft (kommt bei „in_die_arme“ automatisch; Gesicht dazu z. B. „lachen“).',
  standard_dauer: 3,
  parameter: {
    seite: { typ: 'wahl', werte: ['links', 'rechts'], standard: 'links', beschreibung: 'wo der Kopf des Gehaltenen ist (links = linke Seite der Figur)' },
    kuscheln: { typ: 'bool', standard: true, beschreibung: 'Kopf zum Gehaltenen neigen, sanft wiegen' },
  },
  maske: ['arm_r', 'arm_l', 'kopf', 'koerper'],
  pose(l, d, p) {
    const sd = p.seite === 'rechts' ? -1 : 1;
    const ku = p.kuscheln !== false;
    const wieg = ku ? 0.05 * Math.sin(l * 2.3) : 0;
    const unter = [-1.18, 0.78 * sd, 0];        // Arm auf der anderen Seite greift unter den Bauch
    const um = [-1.08, 0.08 * sd, 0.1 * sd];     // Arm auf der Kopfseite hält die Brust
    const teil = sd > 0 ? { arm_r: unter, arm_l: um } : { arm_l: unter, arm_r: um };
    teil.kopf = ku ? [0.06, 0.3 * sd + 0.04 * Math.sin(l * 1.7), -0.17 * sd] : [0.05, 0, 0];
    teil.koerper = [0.04, 0.08 * sd + wieg, -0.03 * sd];
    return teil;
  },
});

// ---------------------------------------------------------------- welpenfreude (Geste)
registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0.15, aus: 0.3,
  name: 'welpenfreude', aliase: ['happy_idle', 'freudig_warten', 'herumhopsen'],
  beschreibung: 'Fröhliches Warten auf der Stelle (für Hund/Welpe): kleine Hüpfer auf den Vorderpfoten, Kopf schief, ab und zu eine Pfote hoch, Schwanz wedelt wild (Gesicht: „hecheln“) – beliebig lang.',
  standard_dauer: 3, ausdruck: 'hecheln',
  parameter: { tempo: { typ: 'zahl', min: 0.3, max: 3, standard: 1, beschreibung: 'Geschwindigkeit (1 = normal)' } },
  maske: ['wurzel', 'koerper', 'kopf', 'arm_r', 'schwanz'],
  pose(l, d, p) {
    const f = p.tempo ?? 1;
    const hop = Math.abs(Math.sin(2 * PI * 1.7 * f * l));
    const neig = Math.sin(2 * PI * 0.45 * f * l);
    const pfote = Math.max(0, Math.sin(2 * PI * 0.35 * f * l - 1));
    return {
      wurzel: [0, 0.03 * hop, 0],
      koerper: [-0.16 * hop, 0, 0],
      kopf: [-0.06 * hop, 0.22 * neig, 0.24 * neig],
      arm_r: [-1.9 * pfote, 0, 0],
      schwanz: [-0.3, 0.85 * Math.sin(2 * PI * 4.4 * f * l), 0],
    };
  },
});
