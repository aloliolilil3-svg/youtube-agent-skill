// Ablauf einer Szene: übersetzt die Aktionen des Drehbuchs EINMAL in Spuren (Zustands-
// Segmente, Gesten, Ausdrücke, Blicke, Requisiten-Ereignisse) und wertet sie dann für jede
// Zeit t rein rechnerisch aus. Läuft in Node (Prüfen: Überschneidungen, Reichweiten …) und
// im Browser (Rendern) – identisch und deterministisch.

import { hole } from './registry.js';
import { spotsVon } from './registry.js';
import { menschMasse } from './masse.js';
import { rauschen, hash32, clamp, EASING, huelle } from './zeit.js';
import { leerePose, mische, addiere, winkelLerp, GRAD } from './pose.js';
import { basisPose, gangPose } from './animationen.js';
import './zustaende.js';

const sanft = EASING.sanft;
const AUSDRUCK_WECHSEL = 0.22;   // Sekunden für weiche Ausdruckswechsel
const HALTEN_WECHSEL = 0.25;

/** Teil-Höhen für Ziele wie "mia.kopf" (relativ zum Boden unter der Figur, stehend). */
export function teilHoehe(masse, teil) {
  switch (teil) {
    case 'kopf': case 'gesicht': return masse.kopfMitte;
    case 'augen': return masse.augen;
    case 'brust': return masse.brust;
    case 'ruecken': return masse.ruecken ? masse.ruecken[0] : masse.brust;
    case 'hand_rechts': case 'hand_links': case 'hand': return masse.huefte * 0.95;
    case 'fuesse': case 'boden': return 0.05;
    case 'oben': return masse.hoehe + 0.25;
    default: return masse.huefte * 1.1;
  }
}

/** Maße einer Figur (Körper aus der Registry, Standard „mensch“). */
export function figurMasse(aussehen) {
  const k = hole('koerper', aussehen.koerper || 'mensch');
  if (k && typeof k.masse === 'function') return k.masse(aussehen);
  return menschMasse(aussehen);
}

/**
 * Szene übersetzen. `szene` ist eine normalisierte Szene aus pruefen.js, `besetzung` das
 * normalisierte "figuren"-Objekt des Drehbuchs. meldung(stufe, pfad, text) sammelt Hinweise.
 */
export function kompiliereSzene(szene, besetzung, seed, meldung = () => {}) {
  const ort = hole('orte', szene.ort.name);
  const spots = ort ? spotsVon(ort, szene.ort.optionen || {}) : {};
  const figuren = {};
  for (const [id, pl] of Object.entries(szene.figuren)) {
    const aussehen = besetzung[id] || {};
    const masse = figurMasse(aussehen);
    const s = hash32(`${seed}|figur|${id}`);
    figuren[id] = {
      id, masse, aussehen,
      seed: s,
      phase: (s % 1000) / 1000 * 2 * Math.PI,
      rauschen: Array.from({ length: 12 }, (_, i) => rauschen(`${s}:${i}`)),
      start: pl.start,
      segmente: [],
      gesten: [],
      ausdruecke: [{ von: -Infinity, name: pl.ausdruck || 'neutral' }],
      blick_standard: pl.blick || 'vorne',
      blicke: [],
      halten: [],      // {hand, id, von, bis}
      jetzt: pl.start, // Zustand nach dem letzten Segment (beim Kompilieren)
    };
  }
  const requisiten = {};
  for (const r of szene.requisiten) {
    const e = hole('requisiten', r.typ);
    requisiten[r.id] = {
      id: r.id, typ: r.typ, griff: (e && e.griff) || 'hand', groesse: r.groesse,
      ereignisse: [{ zeit: -Infinity, an: r.an || null, pos: r.pos, richtung: r.richtung || 0 }],
      von: r.von, bis: r.bis,
    };
    if (r.an) {
      const f = figuren[r.an.figur];
      if (f) {
        const h = { ...f.start.haende };
        if (r.an.hand === 'beide') { h.rechts = r.id; h.links = r.id; } else h[r.an.hand] = r.id;
        f.start = { ...f.start, haende: h };
        f.jetzt = f.start;
        for (const hand of r.an.hand === 'beide' ? ['rechts', 'links'] : [r.an.hand]) f.halten.push({ hand, id: r.id, von: -Infinity, bis: Infinity, beide: r.an.hand === 'beide' });
      }
    }
  }
  const effekte = [];

  // Position eines Ziels zur Zeit t (beim Kompilieren; nur bereits bekannte Segmente)
  function punkt(ref, t) {
    if (ref == null) return null;
    if (Array.isArray(ref)) return { art: 'punkt', x: ref[0], y: ref[1], z: ref[2], richtung: null };
    if (ref === 'kamera') return { art: 'kamera', x: 0, y: 1.6, z: 50, richtung: null };
    const [kopf, teil] = ref.split('.');
    if (figuren[kopf]) {
      const z = zustandBei(figuren[kopf], t);
      return { art: 'figur', x: z.x, y: z.y + (teil ? teilHoehe(figuren[kopf].masse, teil) : 0), z: z.z, richtung: z.richtung, id: kopf };
    }
    if (requisiten[kopf]) {
      const r = requisitZustand(requisiten[kopf], t);
      if (r.an && figuren[r.an.figur]) {
        const z = zustandBei(figuren[r.an.figur], t);
        return { art: 'requisit', x: z.x + Math.sin(z.richtung) * 0.35, y: z.y + 1.0, z: z.z + Math.cos(z.richtung) * 0.35, richtung: z.richtung, id: kopf };
      }
      const p = r.pos || [0, 0, 0];
      return { art: 'requisit', x: p[0], y: p[1], z: p[2], richtung: (r.richtung || 0) * GRAD, id: kopf };
    }
    if (spots[kopf]) {
      const s = spots[kopf];
      return { art: 'spot', x: s.pos[0], y: s.pos[1] || 0, z: s.pos[2], richtung: s.richtung != null ? s.richtung * GRAD : null, spot: s, name: kopf };
    }
    return null;
  }

  const aktionen = szene.aktionen.map((a, i) => ({ ...a, _i: i })).sort((a, b) => a.von - b.von || a._i - b._i);
  for (const a of aktionen) {
    const f = figuren[a.wer];
    const melde = (stufe) => (text) => meldung(stufe, a.pfad, text);
    if (!f) { if (a.was || a.ausdruck) melde('fehler')(`„${a.wer}“ ist in dieser Szene keine Figur (unter "figuren" der Szene eintragen).`); continue; }
    if (a.ausdruck) f.ausdruecke.push({ von: a.von, name: a.ausdruck });
    if (!a.was) continue;
    const e = hole('aktionen', a.was);
    if (e.art === 'geste') {
      const dauer = a.dauer ?? e.standard_dauer ?? 1.5;
      const g = { von: a.von, bis: a.von + dauer, aktion: e, name: e.name, params: a.params, ein: e.ein ?? 0.22, aus: e.aus ?? 0.28, ausdruck: a.ausdruck ? null : e.ausdruck || null, modus: e.modus || 'ersetzen', mund: !!e.mund, pfad: a.pfad };
      if (e.blick) f.blicke.push({ von: g.von, bis: g.bis, ein: g.ein, aus: g.aus, ziel: a.params.ziel, mit_koerper: !!a.params.mit_koerper });
      else if (a.params.ziel != null && ['umarmen', 'abklatschen', 'zeigen'].includes(e.name)) f.blicke.push({ von: g.von, bis: g.bis, ein: g.ein, aus: g.aus, ziel: a.params.ziel, mit_koerper: false });
      f.gesten.push(g);
      if (f.jetzt.haltung !== 'stehen' && ['tanzen', 'jubeln', 'erschrecken'].includes(e.name) && zustandBei(f, a.von).haltung_zu !== 'stehen') {
        melde('warnung')(`${a.wer} ${f.jetzt.haltung === 'sitzen' ? 'sitzt' : 'liegt'} – „${e.name}“ sieht im Stehen besser aus.`);
      }
      continue;
    }
    // Zustands-Aktion
    const letzte = f.segmente[f.segmente.length - 1];
    if (letzte && a.von < letzte.bis - 1e-6) {
      melde('fehler')(`„${e.name}“ von ${a.wer} beginnt bei ${a.von.toFixed(2)} s, aber „${letzte.name}“ läuft noch bis ${letzte.bis.toFixed(2)} s. Bewegungen derselben Figur dürfen sich nicht überschneiden (später beginnen oder vorher dauer/bis kürzen).`);
      continue;
    }
    const start = zustandBei(f, a.von, true);
    const ctx = {
      figur: a.wer, masse: f.masse, dauer: a.dauer, von: a.von,
      punkt: (ref) => {
        const p = punkt(ref, a.von);
        if (!p && ref != null) melde('fehler')(`Ziel „${Array.isArray(ref) ? ref.join(',') : ref}“ nicht gefunden.`);
        return p;
      },
      requisitGriff: (id) => (requisiten[id] ? requisiten[id].griff : 'hand'),
      warnung: melde('warnung'),
      fehler: melde('fehler'),
    };
    const plan = e.plane(start, a.params, ctx);
    const seg = { von: a.von, bis: a.von + plan.dauer, name: e.name, plan, start, ende: plan.ende, pfad: a.pfad };
    f.segmente.push(seg);
    f.jetzt = plan.ende;
    // gehaltene Dinge: Hand-Intervalle
    for (const hand of ['rechts', 'links']) {
      const vor = start.haende[hand], nach = plan.ende.haende[hand];
      if (vor === nach) continue;
      const ev = (plan.requisiten || []).find((r) => r.id === (nach || vor));
      const zeit = a.von + (ev ? ev.zeit : plan.dauer);
      if (vor) { const h = f.halten.find((x) => x.hand === hand && x.id === vor && x.bis === Infinity); if (h) h.bis = zeit; }
      if (nach) f.halten.push({ hand, id: nach, von: zeit, bis: Infinity, beide: plan.ende.haende.rechts === nach && plan.ende.haende.links === nach });
    }
    for (const r of plan.requisiten || []) {
      const rs = requisiten[r.id];
      if (!rs) { melde('fehler')(`Requisit „${r.id}“ gibt es in dieser Szene nicht.`); continue; }
      if (r.an && r.an.figur !== a.wer && figuren[r.an.figur]) {
        // Empfänger bekommt es in die Hand
        const g = figuren[r.an.figur];
        const zeit = a.von + r.zeit;
        for (const hand of r.an.hand === 'beide' ? ['rechts', 'links'] : [r.an.hand]) g.halten.push({ hand, id: r.id, von: zeit, bis: Infinity, beide: r.an.hand === 'beide' });
        const hh = { ...g.jetzt.haende };
        if (r.an.hand === 'beide') { hh.rechts = r.id; hh.links = r.id; } else hh[r.an.hand] = r.id;
        g.jetzt = { ...g.jetzt, haende: hh };
        if (g.segmente.length === 0) g.start = { ...g.start, haende: hh };
      }
      rs.ereignisse.push({ zeit: a.von + r.zeit, an: r.an || null, pos: r.pos, richtung: r.richtung != null ? r.richtung / GRAD : undefined, flug: r.flug || null, von_figur: a.wer });
    }
    for (const ef of plan.effekte || []) effekte.push({ typ: ef.typ, von: a.von + ef.zeit, bis: a.von + ef.zeit + (ef.dauer || 0.9), an: ef.an, pos: ef.pos, params: {}, implizit: true });
    for (const gf of plan.gesten_fuer || []) {
      const g = figuren[gf.figur];
      const ge = hole('aktionen', gf.aktion);
      if (!g || !ge) continue;
      g.gesten.push({ von: a.von + gf.von, bis: a.von + gf.von + gf.dauer, aktion: ge, name: ge.name, params: { ...gf.params }, ein: ge.ein ?? 0.22, aus: ge.aus ?? 0.28, ausdruck: null, modus: ge.modus || 'ersetzen', mund: false, pfad: a.pfad });
    }
  }
  for (const f of Object.values(figuren)) {
    f.gesten.sort((a, b) => a.von - b.von);
    f.ausdruecke.sort((a, b) => a.von - b.von);
  }
  for (const r of Object.values(requisiten)) r.ereignisse.sort((a, b) => a.zeit - b.zeit);
  return { figuren, requisiten, effekte, spots };
}

// ---------------------------------------------------------------- Auswertung
/** Zustand (Wurzel) einer Figur zur Zeit t. */
export function zustandBei(f, t, nurEnde = false) {
  const segs = f.segmente;
  let s = null;
  for (let i = segs.length - 1; i >= 0; i--) { if (segs[i].von <= t) { s = segs[i]; break; } }
  const basis = (z) => ({
    x: z.x, y: z.y || 0, z: z.z, richtung: z.richtung, haltung_von: z.haltung, haltung_zu: z.haltung, k: 0,
    sitz_hoehe: z.sitz_hoehe, liege_hoehe: z.liege_hoehe, liege_art: z.liege_art, sichtbar: z.sichtbar !== false, skala: z.skala ?? 1,
    haltung: z.haltung, haende: z.haende, segment: null, lokal: 0,
  });
  if (!s) return basis(f.start);
  if (t >= s.bis || s.bis - s.von <= 0) {
    const b = basis(s.ende);
    return nurEnde ? { ...s.ende, ...b } : b;
  }
  const lokal = t - s.von;
  const w = s.plan.wurzel(lokal);
  return {
    x: w.x, y: w.y || 0, z: w.z, richtung: w.richtung,
    haltung_von: w.haltung_von ?? s.start.haltung, haltung_zu: w.haltung_zu ?? s.ende.haltung, k: w.k ?? 0,
    sitz_hoehe: w.sitz_hoehe ?? s.ende.sitz_hoehe ?? s.start.sitz_hoehe, liege_hoehe: w.liege_hoehe ?? s.ende.liege_hoehe ?? s.start.liege_hoehe,
    liege_art: w.liege_art ?? s.ende.liege_art ?? s.start.liege_art,
    sichtbar: w.sichtbar !== false, skala: w.skala ?? 1,
    haltung: (w.k ?? 0) >= 0.5 ? (w.haltung_zu ?? s.ende.haltung) : (w.haltung_von ?? s.start.haltung),
    haende: s.start.haende, segment: s, lokal,
  };
}

const HALTEN_POSE = { rechts: { arm_r: [-0.82, 0.08, -0.05] }, links: { arm_l: [-0.82, -0.08, 0.05] } };
const HALTEN_BEIDE = { arm_r: [-1.0, 0.26, 0], arm_l: [-1.0, -0.26, 0] };

/**
 * Pose einer Figur zur Zeit t. info.zielRichtung(ref) → {gier, nick} (vom Browser; in Node
 * null). Der Blick (anschauen/„blick“) wird NICHT hier, sondern in der Szene angewandt.
 */
export function poseBei(f, t, z, info = {}) {
  const ii = { masse: f.masse, rauschen: f.rauschen, phase: f.phase, haltung: z.haltung, zielRichtung: info.zielRichtung || null };
  let pose;
  const zA = { ...z, sitz_hoehe: z.sitz_hoehe, liege_hoehe: z.liege_hoehe, liege_art: z.liege_art };
  if (z.haltung_von !== z.haltung_zu && z.k > 0) {
    pose = basisPose(z.haltung_von, t, ii, zA);
    mische(pose, basisPose(z.haltung_zu, t, ii, zA), z.k);
  } else pose = basisPose(z.haltung_zu, t, ii, zA);

  // Gang
  const seg = z.segment;
  if (seg && seg.plan.gang) {
    const g = seg.plan.gang(z.lokal);
    if (g && g.staerke > 0.001) {
      const phase = (g.distanz / (g.schritt || f.masse.schritt)) * Math.PI;
      const gp = gangPose(phase, 1, g.art);
      mische(pose, gp, clamp(g.staerke));
    }
  }
  // Halten (vor den Gesten, damit Gesten den Arm übernehmen können)
  for (const h of f.halten) {
    const w = Math.min(sanft(clamp((t - h.von) / HALTEN_WECHSEL)), 1 - sanft(clamp((t - h.bis) / HALTEN_WECHSEL)));
    if (w <= 0) continue;
    const p = h.beide ? { [h.hand === 'rechts' ? 'arm_r' : 'arm_l']: HALTEN_BEIDE[h.hand === 'rechts' ? 'arm_r' : 'arm_l'] } : HALTEN_POSE[h.hand];
    if (z.haltung === 'liegen') continue;
    mische(pose, p, w);
  }
  // Überlagerung aus dem Zustands-Plan (springen, aufheben …)
  if (seg && seg.plan.pose && z.lokal != null && t < seg.bis) {
    const o = seg.plan.pose(z.lokal, ii);
    if (o && o.teil) anwenden(pose, o.teil, o.modus || 'ersetzen', clamp(o.gewicht ?? 1));
  }
  // Gesten (in Startreihenfolge: spätere liegen oben)
  for (const g of f.gesten) {
    if (t < g.von - 1e-9 || t > g.bis + g.aus) continue;
    const w = huelle(t - g.von, g.bis - g.von, g.ein, g.aus);
    if (w <= 0) continue;
    const teil = g.aktion.pose(Math.max(0, t - g.von), g.bis - g.von, g.params, ii);
    if (teil) anwenden(pose, teil, g.modus, w);
  }
  return pose;
}

function anwenden(pose, teil, modus, w) {
  if (modus === 'addieren') { addiere(pose, teil, w); return; }
  const { wurzel, skala, ...rest } = teil;
  mische(pose, rest, w);
  if (wurzel) addiere(pose, { wurzel }, w);
  if (skala) addiere(pose, { skala }, w);
}

/** Ausdruck zur Zeit t: {a, b, k, mund}. a→b wird mit k (0..1) überblendet. */
export function ausdruckBei(f, t) {
  const L = f.ausdruecke;
  let i = 0;
  for (let j = 0; j < L.length; j++) if (L[j].von <= t) i = j;
  let a = L[i].name, b = a, k = 0;
  if (i > 0 && t - L[i].von < AUSDRUCK_WECHSEL) { a = L[i - 1].name; b = L[i].name; k = sanft((t - L[i].von) / AUSDRUCK_WECHSEL); }
  // vorübergehende Ausdrücke aus Gesten (z. B. jubeln → lachen)
  let mund = 0;
  for (const g of f.gesten) {
    if (t < g.von || t > g.bis + g.aus) continue;
    const w = huelle(t - g.von, g.bis - g.von, Math.min(g.ein, AUSDRUCK_WECHSEL), Math.min(g.aus, AUSDRUCK_WECHSEL));
    if (g.mund) mund = Math.max(mund, w);
    if (g.ausdruck && w > 0) {
      const aktuell = k >= 0.5 ? b : a;
      if (w >= 1) { a = g.ausdruck; b = g.ausdruck; k = 0; }
      else { a = aktuell; b = g.ausdruck; k = w; }
    }
  }
  return { a, b, k, mund };
}

/** Blickziel zur Zeit t: {ziel, gewicht, mit_koerper}. */
export function blickBei(f, t) {
  let ziel = f.blick_standard === 'vorne' ? null : f.blick_standard;
  let gewicht = ziel ? 1 : 0;
  let mit = false;
  for (const b of f.blicke) {
    const w = huelle(t - b.von, b.bis - b.von, b.ein, b.aus);
    if (w <= 0) continue;
    if (w >= 0.5 || !ziel) { ziel = b.ziel; mit = b.mit_koerper; }
    gewicht = ziel === b.ziel ? Math.max(w, gewicht * (1 - w)) : w;
  }
  return { ziel, gewicht, mit_koerper: mit };
}

/** Zustand eines Requisits zur Zeit t: {an, pos, richtung, flug, flug_u, sichtbar}. */
export function requisitZustand(r, t) {
  let e = r.ereignisse[0];
  for (const x of r.ereignisse) if (x.zeit <= t) e = x;
  const sichtbar = (r.von == null || t >= r.von) && (r.bis == null || t < r.bis);
  if (e.flug && t < e.zeit + e.flug.dauer) {
    return { an: null, pos: null, richtung: e.richtung, flug: e.flug, flug_start: e.zeit, flug_von_figur: e.von_figur, flug_u: (t - e.zeit) / e.flug.dauer, sichtbar };
  }
  if (e.flug) {
    // Flug beendet, aber kein Folge-Ereignis bekannt: am Ziel liegen bleiben
    return { an: null, pos: e.flug.nach, richtung: e.richtung, flug: null, sichtbar };
  }
  return { an: e.an, pos: e.pos, richtung: e.richtung, flug: null, sichtbar };
}
