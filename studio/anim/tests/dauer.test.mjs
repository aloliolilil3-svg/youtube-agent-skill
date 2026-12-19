// Videolänge = Sprache + Nachlauf, auf ganze Bilder aufgerundet; H.264, yuv420p, ohne Ton.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { cli, DATEN, ausgabeOrdner, json, render, hatStack } from './hilfe.mjs';

function sonde(datei) {
  const r = spawnSync('ffprobe', ['-v', 'error', '-count_frames', '-show_entries', 'stream=codec_name,width,height,pix_fmt,r_frame_rate,nb_read_frames,codec_type', '-show_entries', 'format=duration', '-of', 'json', datei], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  return JSON.parse(r.stdout);
}

for (const [fps, nachlauf] of [[30, 0.6], [24, 0.25]]) {
  test(`Video ${fps} fps, Nachlauf ${nachlauf} s: exakte Länge und Format`, { timeout: 300000 }, () => {
    const d = ausgabeOrdner(`dauer-${fps}`);
    const out = path.join(d, 'mini.mp4');
    const r = cli('--drehbuch', path.join(DATEN, 'mini.json'), '--zeiten', path.join(DATEN, 'mini.zeiten.json'), '--out', out,
      '--fps', String(fps), '--nachlauf', String(nachlauf), '--breite', '144', '--hoehe', '256', '--worker', '2');
    assert.equal(r.code, 0, r.err + r.out);
    assert.ok(!hatStack(r.err));
    const fortschritt = r.out.split('\n').filter((z) => /^\s+\d+ % · Bild \d+\/\d+ · .* ms\/Bild$/.test(z));
    assert.ok(fortschritt.length >= 9 && fortschritt.length <= 11, `Fortschritt etwa alle 10 % (${fortschritt.length} Zeilen)`);
    assert.match(fortschritt[fortschritt.length - 1], /100 %/);
    const soll = json(path.join(DATEN, 'mini.zeiten.json')).dauer + nachlauf;
    const N = render.bildAnzahl(soll, fps);
    assert.equal(N, Math.ceil(soll * fps - 1e-6));
    const p = sonde(out);
    const v = p.streams.filter((s) => s.codec_type === 'video');
    assert.equal(v.length, 1);
    assert.equal(p.streams.length, 1, 'keine Tonspur');
    assert.equal(v[0].codec_name, 'h264');
    assert.equal(v[0].pix_fmt, 'yuv420p');
    assert.equal(v[0].width, 144);
    assert.equal(v[0].height, 256);
    assert.equal(v[0].r_frame_rate, `${fps}/1`);
    assert.equal(Number(v[0].nb_read_frames), N, 'Anzahl Bilder');
    const dauer = Number(p.format.duration);
    assert.ok(Math.abs(dauer - N / fps) < 0.002, `Dauer ${dauer} ≠ ${N / fps}`);
    assert.ok(dauer >= soll - 1e-6 && dauer < soll + 1 / fps, `Dauer ${dauer} nicht in [${soll}, ${soll + 1 / fps})`);
    assert.ok(!fs.existsSync(out.replace(/\.mp4$/, '.teil.mp4')), 'Zwischendatei aufgeräumt');
  });
}
