// node werkzeug/neonzeiten.mjs NAME ZIEL.json -> Zeiten einer stummen Neon-Geschichte aus den Sekunden je Zeile (Wörter gleichmäßig in den ersten ~60 %)
import fs from 'fs'; const [, , name, ziel] = process.argv; const F = (await import('../filme/' + name + '.js')).default, N = await import('../neon.js'); let t = 0;
const saetze = F.zeilen.map(([text, d], i) => { const W = N.worte(text), sch = Math.min(0.3, d * 0.6 / W.length), s = { nr: i + 1, text: W.map((w) => w.w).join(' '), start: t, ende: +(t + d).toFixed(3), woerter: W.map((w, k) => ({ wort: w.w, start: +(t + 0.04 + k * sch).toFixed(3), ende: +(t + 0.04 + (k + 1) * sch).toFixed(3) })) }; t = s.ende; return s; });
fs.writeFileSync(ziel, JSON.stringify({ saetze })); console.log(name, t.toFixed(1), 's', saetze.length, 'Zeilen');
