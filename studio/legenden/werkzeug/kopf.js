import * as D from '../deep.js';
const { K, verlauf, text, marke, blase, herz, ebene, figur } = D;
const { B, H, klemm, lerp, glatt, raus, dunkel, hell, rgba, weg, ell, rund, voll, strich, linie, drehe, schein, kamera } = K;
const N_ = [['#fff0d0', -7], ['#8ae0ff', 5]];
const F = (g) => (c, x, y, s, T, o = {}) => ebene(c, { kanten: N_, ton: o.ton, tief: o.tief ?? 0.12 }, (q) => figur(q, x, y, s, T, { ...g, ...o }));
const ab = (k, t) => klemm((k.seit(t) + 0.12) / 0.2);
