// Renders the Siege Drake film page (test/drakes.html) offline, frame by frame.
//
//   node render.js stills <page.html> <outdir> 12,26.5,38     one JPEG per time (s)
//   node render.js frames <page.html> <outdir>                the whole film, 30 fps, resumable
//   node render.js story  <page.html> <story.json>            the event list the score is placed on
//
// Env: W, H (default 1280x720), FPS (30), DUR (55), K (motion-blur sub-frames per frame, default 2),
//      SKIP (JSON [[a,b],...] seconds left out because the Blender eye shots cover them; default the
//      page's own EYE_SHOTS), START (first frame), GL=gpu to use the machine's GPU instead of SwiftShader.
// Textures are served from <dir of page.html>/tex/. Frames that already exist are skipped, so a run
// that dies can simply be started again.
const fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const [mode, SRC, OUT, LIST] = process.argv.slice(2);
if (!mode || !SRC || !OUT) { console.log('usage: node render.js stills|frames|story <page.html> <out> [times]'); process.exit(1); }
const W = +(process.env.W || 1280), H = +(process.env.H || 720), FPS = +(process.env.FPS || 30), DUR = +(process.env.DUR || 55), K = +(process.env.K || 2);
const TEX = path.join(path.dirname(path.resolve(SRC)), 'tex');
const GL = process.env.GL === 'gpu' ? ['--use-gl=angle', '--ignore-gpu-blocklist', '--enable-gpu']
  : ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
(async () => {
  const browser = await chromium.launch({ args: GL });
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const errs = []; page.on('pageerror', (e) => errs.push(String(e).slice(0, 800)));
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 800)); });
  await page.route('https://rimewall.local/**', (r) => {
    const u = new URL(r.request().url());
    if (u.pathname.startsWith('/tex/')) { const f = path.join(TEX, path.basename(u.pathname));
      return fs.existsSync(f) ? r.fulfill({ status: 200, contentType: f.endsWith('.png') ? 'image/png' : 'image/jpeg', body: fs.readFileSync(f) }) : r.fulfill({ status: 404, body: '' }); }
    return r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: fs.readFileSync(SRC, 'utf8') });
  });
  await page.goto(`https://rimewall.local/drakes.html?capture=1&k=${K}&w=${W}&h=${H}`);
  await page.waitForFunction(() => window.__ready, null, { timeout: 180000 });
  if (mode === 'story') {
    const s = await page.evaluate(() => window.STORY); fs.writeFileSync(OUT, JSON.stringify(s)); console.log('wrote', OUT, Object.keys(s).join(' '));
  } else if (mode === 'stills') {
    fs.mkdirSync(OUT, { recursive: true });
    for (const t of (LIST || '1').split(',').map(Number)) { await page.evaluate((t) => window.renderAt(t), t);
      const f = `${OUT}/t${String(t).replace('.', '_')}.jpg`; await page.screenshot({ path: f, type: 'jpeg', quality: 90 }); console.log(f); }
  } else {
    fs.mkdirSync(OUT, { recursive: true });
    const SKIP = process.env.SKIP ? JSON.parse(process.env.SKIP) : await page.evaluate(() => window.STORY.eyes);
    const n = Math.round(DUR * FPS), t0 = Date.now();
    for (let i = +(process.env.START || 0); i < n; i++) {
      const t = i / FPS, f = `${OUT}/${String(i).padStart(5, '0')}.jpg`;
      if (SKIP.some(([a, b]) => t >= a && t < b) || fs.existsSync(f)) continue;
      await page.evaluate((t) => window.renderAt(t), t); await page.screenshot({ path: f + '.part', type: 'jpeg', quality: 92 }); fs.renameSync(f + '.part', f);
      if (i % 150 === 0) console.log('frame', i, '/', n, Math.round((Date.now() - t0) / 1000) + 's');
    }
    console.log('done', n, 'frames in', Math.round((Date.now() - t0) / 1000) + 's');
  }
  if (errs.length) console.log('page errors:', errs.slice(0, 3));
  await browser.close();
})();
