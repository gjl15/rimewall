// Finds motion that snaps: per-frame jumps in each dragon's wing channels, and camera turns/moves per frame inside shots.
// node probe_motion.js ../../../test/drakes.html   (healthy: wing channels < ~0.25 per frame, camera median < 0.2 deg/frame)
// Measures discontinuities: wing pose channels per dragon, and the camera within shots.
const fs = require('fs'); const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); const p = await b.newPage({ viewport: { width: 320, height: 180 } });
  await p.route('https://rimewall.local/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: fs.readFileSync(process.argv[2] || 'drakes.html', 'utf8') }));
  await p.goto('https://rimewall.local/drakes.html?capture=1&w=320&h=180'); await p.waitForFunction(() => window.__ready);
  const out = await p.evaluate(() => {
    const dt = 1 / 30, res = {};
    for (const id of ['siege', 'mother', 'e1', 'w0']) { const c = BY[id]; const ch = { flap: [], billow: [], curl: [], fold: [], bob: [] };
      let prev = null; const jumps = {}; for (const k in ch) jumps[k] = 0;
      for (let t = 0; t < 48; t += dt) { if (c.death !== undefined && t > c.death - 0.1) break; if (c.born !== undefined && t < c.born + 1) continue;
        const s = stateOf(c, t), v = { flap: s.pose.flap, billow: s.pose.billow, curl: s.pose.curl, fold: s.pose.fold, bob: s.bob };
        if (prev) for (const k in v) { const d = Math.abs(v[k] - prev[k]); if (d > jumps[k]) jumps[k] = d; } prev = v; }
      res[id] = Object.fromEntries(Object.entries(jumps).map(([k, x]) => [k, +x.toFixed(3)])); }
    // camera: angular jump of the view direction per frame, excluding cuts
    const cuts = SH.map((s) => s.t); let worst = []; let pv = null;
    for (let t = 0; t < 55; t += dt) { const c = camAt(t), f = V.norm(V.sub(c.at, c.eye));
      if (pv && !cuts.some((x) => x > t - dt - 1e-6 && x <= t + 1e-6)) { const ang = Math.acos(Math.max(-1, Math.min(1, V.dot(f, pv.f)))) * 180 / Math.PI, mv = V.len(V.sub(c.eye, pv.e));
        worst.push([+t.toFixed(2), +ang.toFixed(2), +mv.toFixed(2)]); } pv = { f, e: c.eye }; }
    const byAng = worst.slice().sort((a, b) => b[1] - a[1]).slice(0, 8), med = worst.map((w) => w[1]).sort((a, b) => a - b)[Math.floor(worst.length / 2)];
    // jerk: change in angular speed frame to frame
    let jerk = []; for (let i = 1; i < worst.length; i++) if (Math.abs(worst[i][0] - worst[i-1][0] - dt) < 1e-3) jerk.push([worst[i][0], +Math.abs(worst[i][1] - worst[i-1][1]).toFixed(2)]);
    jerk.sort((a, b) => b[1] - a[1]);
    return { wings: res, camTurnDegPerFrame: { median: med, worst: byAng }, camJerk: jerk.slice(0, 8), fly: CAST.filter((c) => c.fly).slice(0, 7).map((c) => [c.id, c.fly.f]) };
  });
  console.log(JSON.stringify(out, null, 1)); await b.close(); })();
