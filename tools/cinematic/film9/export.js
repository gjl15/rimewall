// Film v9, step 1: take the film's real geometry out of the page, for the path tracer (film.py).
//   node export.js static <page.html> <outdir>
//   node export.js frames <page.html> <outdir> <from> <to> [step]     one .bin per 30 fps frame
// The page stays the single source of truth for staging, cameras and animation. Nothing is re-animated here.
// A .bin is [u32 json length][json][blob]; every array in the json is {o:byteOffset, n:count, t:'f4'|'i2'|'u4'|'u1'}.
const fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const [mode, SRC, OUT, A, B, STEP] = process.argv.slice(2);
const TEX = path.join(path.dirname(path.resolve(SRC)), 'tex');
const inPage = () => {
  const G = window.F9 = {};
  G.buf = (vao, loc, T = Float32Array) => { gl.bindVertexArray(vao); const b = loc === 'idx' ? gl.getParameter(gl.ELEMENT_ARRAY_BUFFER_BINDING) : gl.getVertexAttrib(loc, gl.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING); gl.bindVertexArray(null);
    gl.bindBuffer(gl.COPY_READ_BUFFER, b); const n = gl.getBufferParameter(gl.COPY_READ_BUFFER, gl.BUFFER_SIZE); const a = new T(n / T.BYTES_PER_ELEMENT); gl.getBufferSubData(gl.COPY_READ_BUFFER, 0, a); gl.bindBuffer(gl.COPY_READ_BUFFER, null); return a; };
  const TY = { Float32Array:'f4', Int16Array:'i2', Uint32Array:'u4', Uint16Array:'u2', Uint8Array:'u1' };
  G.pack = (obj) => { const parts = []; let o = 0;
    const walk = (v) => { if (ArrayBuffer.isView(v)) { const r = { o, n:v.length, t:TY[v.constructor.name] }; const u = new Uint8Array(v.buffer, v.byteOffset, v.byteLength); parts.push([o, u]); o += (u.length + 3) & ~3; return r; }
      if (Array.isArray(v)) return v.map(walk); if (v && typeof v === 'object') { const r = {}; for (const k in v) r[k] = walk(v[k]); return r; } return v; };
    const head = new TextEncoder().encode(JSON.stringify(walk(obj))), pad = (head.length + 3) & ~3, all = new Uint8Array(4 + pad + o); new DataView(all.buffer).setUint32(0, pad, true); all.fill(32, 4, 4 + pad); all.set(head, 4);
    for (const [k, u] of parts) all.set(u, 4 + pad + k); let s = ''; for (let i = 0; i < all.length; i += 32768) s += String.fromCharCode.apply(null, all.subarray(i, i + 32768)); return btoa(s); };
  const xf = (M, P) => { const n = P.length / 3, Q = new Float32Array(P.length); for (let i = 0; i < n; i++) { const x = P[i*3], y = P[i*3+1], z = P[i*3+2]; Q[i*3] = M[0]*x+M[4]*y+M[8]*z+M[12]; Q[i*3+1] = M[1]*x+M[5]*y+M[9]*z+M[13]; Q[i*3+2] = M[2]*x+M[6]*y+M[10]*z+M[14]; } return Q; };
  G.cam = (t) => { const c = camAt(t), st = CAST.map((k) => stateOf(k, t)).filter((s) => s.visible), fx = fxFrame(t, c.eye, st); if (fx.shake > 0.01 && t < OUTRO) c.eye = V.add(c.eye, V.mul(rnd3(Math.floor(t * 60)), fx.shake)); return { eye:c.eye, at:c.at, fov:c.fov, focus:c.focus || 30, aper:c.aper || 0, fx }; };
  // everything that moves, at one instant, in world space
  G.moment = (t) => { const cam = G.cam(t), st = CAST.map((k) => stateOf(k, t)).filter((s) => s.visible), D = [];
    for (const s of st) { const c = s.c; c.mesh.update(s.pose); D.push({ id:c.id, cfg:c.cfg, sc:c.sc, P:xf(modelOf(s), G.buf(c.mesh.vao, 0)),
      molten:c === SIEGE ? 0.3 + 0.35 * smooth(26.6, 30, t) + 0.55 * smooth(33, 34.6, t) + (breathAt(t) ? 0.3 : 0) : CFG[c.cfg].molten, frost:frostOf(c, t), burn:s.dead ? smooth(c.death, c.death + 1.4, t) : 0, jaw:s.pose.jaw, hit:cam.fx.hitGlow.get(c) || 0 }); }
    MARCH.update(t); const n = MARCH.count(), M = G.buf(MARCH.vao, 0).slice(0, n * 3); const pm = poleMatrix(t); BANNER.update(t, pm);
    return { cam, D, march:M, banner:G.buf(BANNER.vao, 0), pole:xf(pm, G.buf(FLAGPOLE.vao, 0)) }; };
  G.ice = (q, t) => { const pr = buildProg(q, t); if (pr <= 0) return null; const M = partsFor(q, t), P = G.buf(q.mesh.vao, 0), K = G.buf(q.mesh.vao, 3), Q = new Float32Array(P.length);
    for (let i = 0; i < K.length; i++) { const m = Math.round(K[i]) * 16, x = P[i*3], y = P[i*3+1], z = P[i*3+2]; Q[i*3] = M[m]*x+M[m+4]*y+M[m+8]*z+M[m+12]; Q[i*3+1] = q.y + (M[m+1]*x+M[m+5]*y+M[m+9]*z+M[m+13] - q.y) * Math.max(pr, .002); Q[i*3+2] = M[m+2]*x+M[m+6]*y+M[m+10]*z+M[m+14]; } return Q; };
  G.cut = (t) => { const a = SH.reduce((x, s) => s.t <= t ? s.t : x, 0), b = SH.find((s) => s.t > t); return [a, b ? b.t - 1e-6 : DURATION]; };
  G.frame = (i) => { const t = i / 30, h = 0.25 / 30, [c0, c1] = G.cut(t), t0 = clamp(t - h, c0, c1), t1 = clamp(t + h, c0, c1), mk = (c) => ({ eye:c.eye, at:c.at, fov:c.fov, focus:c.focus, aper:c.aper });
    const a = G.moment(t0), b = G.moment(t1), D = [];
    for (const d of b.D) { const e = a.D.find((x) => x.id === d.id) || d; D.push(Object.assign({}, d, { P:e.P, Q:d.P })); }
    const mid = G.cam(t), n = FXB.upload(), F = G.buf(FXB.vao, 1).slice(0, n * 4), C = G.buf(FXB.vao, 2).slice(0, n * 4), K = G.buf(FXB.vao, 3).slice(0, n), pl = mid.fx.pl;
    return G.pack({ i, t, shot:c0, cam0:mk(a.cam), cam1:mk(b.cam), D, march:[a.march, a.march.length === b.march.length ? b.march : a.march], banner:[a.banner, b.banner], pole:[a.pole, b.pole], burn:FLAG_BURN(t),
      key:window.LOOK && LOOK.key ? LOOK.key(t) : null, soft:window.LOOK && LOOK.soft ? LOOK.soft(t) : null, ice:ICE.map((q) => { const x = G.ice(q, t0), y = G.ice(q, t1); return y ? { P:x || y, Q:y, build:buildProg(q, t), heat:q === TARGET ? smooth(39.5, T_BREAK, t) * (t < T_BREAK + 0.3 ? 1 : 0) : 0 } : null; }),
      fx:{ F, C, K }, pl:pl ? { p:pl[0], c:pl[1], w:pl[2] } : null, portal:smooth(T_GATE - 4, T_GATE, t) + smooth(T_GATE - 0.6, T_GATE, t) * 2, rift:smooth(0, 1.5, t) * (1 - smooth(3, 6, t)), brood:1 - .65 * smooth(27.7, 30, t) }); };
  G.stat = () => { const mesh = (v) => ({ P:G.buf(v, 0), N:G.buf(v, 1), C:G.buf(v, 2) });
    const cfg = {}; for (const c of CAST) if (!cfg[c.cfg]) { const m = c.mesh; cfg[c.cfg] = { rest:G.buf(m.vao, 2), uv:G.buf(m.vao, 3), attr:G.buf(m.vao, 4), idx:G.buf(m.vao, 'idx', m.itype === gl.UNSIGNED_INT ? Uint32Array : Uint16Array), c8:m.c8 }; }
    MARCH.update(20); return G.pack({ terr:{ P:G.buf(TERR.vao, 0), I:G.buf(TERR.vao, 'idx', Uint32Array) }, water:G.buf(TERR.wvao, 0), stat:mesh(STATIC.vao), pole:mesh(FLAGPOLE.vao), portal:{ P:G.buf(PORTAL.vao, 0), UV:G.buf(PORTAL.vao, 1), c:PORTAL.center },
      trees:{ P:G.buf(TREES.vao, 0), C:G.buf(TREES.vao, 2), I:G.buf(TREES.vao, 3), T:G.buf(TREES.vao, 4) }, ice:ICE.map((q) => ({ R:G.buf(q.mesh.vao, 0), K:G.buf(q.mesh.vao, 3), C:G.buf(q.mesh.vao, 2), x:q.x, y:q.y, z:q.z, top:q.top, tier:q.tier })), bannerUV:G.buf(BANNER.vao, 1), bannerI:G.buf(BANNER.vao, 'idx', Uint16Array),
      marchC:G.buf(MARCH.vao, 2).slice(0, MARCH.count() * 4), fire:FIRE_T.map((q) => [q.x, q.top, q.z, q.tier]), cfg, sun:SUN, board:[BW, BD], S, WATER, flag:[FLAG.x, FLAG.y, FLAG.z], spawn:[SPAWN.x, SPAWN.z], cast:CAST.map((c) => [c.id, c.cfg, c.sc]), cuts:SH.map((s) => s.t), eyes:EYE_SHOTS, dur:DURATION }); };
};
(async () => {
  const b = await chromium.launch({ args:['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport:{ width:1280, height:720 } });
  p.on('pageerror', (e) => console.log('PAGE ERROR', String(e).slice(0, 300)));
  await p.route('https://rimewall.local/**', (r) => { const u = new URL(r.request().url()); if (u.pathname.startsWith('/tex/')) return r.fulfill({ status:200, body:fs.readFileSync(path.join(TEX, path.basename(u.pathname))) }); return r.fulfill({ status:200, contentType:'text/html; charset=utf-8', body:fs.readFileSync(SRC, 'utf8') }); });
  await p.goto('https://rimewall.local/drakes.html?capture=1&k=1&w=320&h=180&notex=1'); await p.waitForFunction(() => window.__ready, null, { timeout:180000 }); if (process.env.LOOK) await p.evaluate(fs.readFileSync(process.env.LOOK, 'utf8')); await p.evaluate(inPage);
  fs.mkdirSync(OUT, { recursive:true }); const save = (f, s) => { fs.writeFileSync(f + '.part', Buffer.from(s, 'base64')); fs.renameSync(f + '.part', f); };
  if (mode === 'static') { save(path.join(OUT, 'static.bin'), await p.evaluate(() => F9.stat())); console.log('static ok'); }
  else { const t0 = Date.now(); let k = 0; for (let i = +A; i < +B; i += +(STEP || 1)) { const f = path.join(OUT, String(i).padStart(5, '0') + '.bin'); if (fs.existsSync(f)) continue; save(f, await p.evaluate((i) => F9.frame(i), i)); k++; } console.log('frames', k, ((Date.now() - t0) / 1000 / Math.max(k, 1)).toFixed(2) + ' s each'); }
  await b.close();
})();
