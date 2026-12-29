// render.mjs EPISODE_DIR stills T1,T2,...        -> build/stills/SECONDS.png
// render.mjs EPISODE_DIR video FFMPEG [WIDTH] [FPS] [WORKERS] -> build/picture.mp4
import puppeteer from 'puppeteer-core';
import fs from 'node:fs'; import path from 'node:path'; import { spawn, execFileSync } from 'node:child_process';
const [dir, mode, arg, W = '1280', FPS = '30', WORK = '5'] = process.argv.slice(2);
const root = path.resolve(import.meta.dirname, '..'), ep = path.resolve(dir), build = path.join(ep, 'build');
const tl = JSON.parse(fs.readFileSync(path.join(build, 'timeline.json'))), fps = +FPS;
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: true,
  userDataDir: path.join(root, '.cache', 'chrome'), args: ['--no-first-run', '--disable-gpu', '--disable-extensions', '--renderer-process-limit=6', '--font-render-hinting=none'] });
async function open(width) {
  const p = await browser.newPage(); p.on('pageerror', e => { console.error('PAGE', e.message); process.exitCode = 1; });
  await p.goto('file://' + path.join(root, 'lib', 'page.html')); await p.addScriptTag({ path: path.join(ep, 'scenes.js') });
  await p.evaluate((t, w) => setup(t, w), tl, width);
  return p;
}
const grab = (p, t, type, q) => p.evaluate((t, type, q) => { render(t); return document.getElementById('c').toDataURL(type, q).split(',')[1]; }, t, type, q).then(b => Buffer.from(b, 'base64'));
try {
  if (mode === 'stills') {
    const out = path.join(build, 'stills'); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
    const p = await open(1280);
    for (const t of arg.split(',').map(Number)) fs.writeFileSync(path.join(out, t.toFixed(1).padStart(6, '0') + '.png'), await grab(p, t, 'image/png'));
    console.log([...await p.evaluate(() => [...WARN])].join('\n') || 'no warnings');
  } else {
    const total = Math.ceil(tl.duration * fps), n = +WORK, seg = i => path.join(build, `seg${i}.mp4`);
    await Promise.all([...Array(n).keys()].map(async i => {
      const a = Math.floor(total * i / n), b = Math.floor(total * (i + 1) / n), p = await open(+W);
      const ff = spawn(arg, ['-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', FPS, '-i', '-', '-c:v', 'libx264', '-threads', '1', '-preset', 'medium', '-crf', '18',
        '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', seg(i)], { stdio: ['pipe', 'inherit', 'inherit'] });
      for (let f = a; f < b; f++) { if (!ff.stdin.write(await grab(p, f / fps, 'image/jpeg', 0.96))) await new Promise(r => ff.stdin.once('drain', r)); }
      ff.stdin.end(); const rc = await new Promise(r => ff.on('close', r)); if (rc) throw new Error('ffmpeg ' + rc);
    }));
    fs.writeFileSync(path.join(build, 'segs.txt'), [...Array(n).keys()].map(i => `file 'seg${i}.mp4'\n`).join(''));
    execFileSync(arg, ['-y', '-v', 'error', '-f', 'concat', '-i', path.join(build, 'segs.txt'), '-c', 'copy', path.join(build, 'picture.mp4')], { stdio: 'inherit' });
    for (let i = 0; i < n; i++) fs.rmSync(seg(i)); console.log(total, 'frames');
  }
} finally { await browser.close(); }
