
/* =====================================================================================================
   THE STORY ON TOP OF THE MATCH
   ===================================================================================================== */
const K_SUB = CAPTURE ? Math.max(1, Number(Q.get('k')) || 1) : 1;
const EYE_SHOTS = [[2.6, 4.4], [15.5, 18], [30, 33]];   // cut away to the path-traced eye here
const GT_END = DATA.gtEnd;
// the route's own time, mapped onto the film (it stalls while the Siege Drake has business at the flag)
const GK = [[0, 0], [4.5, 3], [12, 31], [15.5, 38], [19, 42], [30, 56.2], [44, 57.4], [48.8, GT_END]];
function gtOfT(t){ if (t <= GK[0][0]) return 0; for (let i = 0; i < GK.length - 1; i++) { const [a, ga] = GK[i], [b, gb] = GK[i+1]; if (t <= b) return ga + (gb - ga) * (t - a) / (b - a); } return GT_END; }
const T_GATE = 48.8, OUTRO = 49.5;
const TRK = DATA.track;
function trackAt(gt){ if (gt <= TRK[0][0]) return [TRK[0][1], TRK[0][2]]; const n = TRK.length; if (gt >= TRK[n-1][0]) return [TRK[n-1][1], TRK[n-1][2]];
  let lo = 0, hi = n - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (TRK[m][0] <= gt) lo = m; else hi = m; }
  const a = TRK[lo], b = TRK[hi], f = (gt - a[0]) / (b[0] - a[0]); return [a[1] + (b[1]-a[1])*f, a[2] + (b[2]-a[2])*f]; }
function smoothTrack(gt){ const sg = 1.6; let sx = 0, sy = 0, sw = 0;
  for (let k = -6; k <= 6; k++) { const o = k / 6 * 2.2 * sg, w = Math.exp(-(o*o) / (2*sg*sg)), p = trackAt(clamp(gt + o, 0, GT_END)); sx += p[0]*w; sy += p[1]*w; sw += w; }
  return [sx / sw, sy / sw]; }
// the guide: the pack's centre line, one sample per 1/120 s of film, bent a little for the camera
const GUIDE = (() => {
  const n = Math.ceil(T_GATE * 120) + 2, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const t = i / 120, gt = gtOfT(t), [cx, cy] = smoothTrack(gt); let x = cx * S, z = (cy - DATA.rt) * S;
    let alt = 15 + 1.2 * Math.sin(t * 0.6);
    alt += (9.5 - alt) * smooth(18, 21, t) * (1 - smooth(28, 31, t));          // down among the towers for the gauntlet
    alt = -3 + (alt + 3) * smooth(0.3, 5.5, t);                                 // up out of the river
    const near = Math.abs(x - DOOR.x) < 22 ? 1 : 0;
    alt += (11.2 - alt) * smooth(98, 76, z) * near; alt += (6.4 - alt) * smooth(64, 55, z) * near;
    a[i*3] = x; a[i*3+1] = alt; a[i*3+2] = z; }
  // the bend: swing the pack wide over the thickest fire on the diagonal
  for (let i = 0; i < n; i++) { const t = i / 120, k = smooth(18.5, 21, t) * (1 - smooth(26.5, 29.5, t)); if (k <= 0) continue;
    const j = Math.min(n - 2, i + 1), dx = a[j*3] - a[i*3], dz = a[j*3+2] - a[i*3+2], l = Math.hypot(dx, dz) || 1;
    a[i*3] += (-dz / l) * 6 * k * Math.sin((t - 18.5) * 0.55); a[i*3+2] += (dx / l) * 6 * k * Math.sin((t - 18.5) * 0.55); }
  return { n, a };
})();
function guideAt(t){ const f = clamp(t * 120, 0, GUIDE.n - 1.001), i = Math.floor(f), u = f - i, a = GUIDE.a;
  return [a[i*3] + (a[i*3+3]-a[i*3])*u, a[i*3+1] + (a[i*3+4]-a[i*3+1])*u, a[i*3+2] + (a[i*3+5]-a[i*3+2])*u]; }
// v5: the heading the formation hangs off, smoothed over ~1.5 s. The route turns 90 degrees at every maze corner, and a dragon
// flying 20-36 units off it was swung through those corners frame by frame: the jitter, and the banking it drove.
const GHEAD = (() => { const n = GUIDE.n, a = GUIDE.a, raw = new Float32Array(n * 2), out = new Float32Array(n * 2), W = 72, sg = 30;
  for (let i = 0; i < n; i++) { const i0 = Math.max(0, i - 30), i1 = Math.min(n - 1, i + 30); let dx = a[i1*3] - a[i0*3], dz = a[i1*3+2] - a[i0*3+2]; const l = Math.hypot(dx, dz);
    if (l > 1e-4) { raw[i*2] = dx / l; raw[i*2+1] = dz / l; } else if (i) { raw[i*2] = raw[i*2-2]; raw[i*2+1] = raw[i*2-1]; } else raw[1] = 1; }
  for (let i = 0; i < n; i++) { let x = 0, z = 0; for (let k = -W; k <= W; k++) { const j = Math.min(n - 1, Math.max(0, i + k)), w = Math.exp(-(k * k) / (2 * sg * sg)); x += raw[j*2] * w; z += raw[j*2+1] * w; }
    const l = Math.hypot(x, z) || 1; out[i*2] = x / l; out[i*2+1] = z / l; }
  return out; })();
function guideHeading(t){ const f = clamp(t * 120, 0, GUIDE.n - 1.001), i = Math.floor(f), u = f - i, h = GHEAD; const x = h[i*2] + (h[i*2+2] - h[i*2]) * u, z = h[i*2+1] + (h[i*2+3] - h[i*2+1]) * u, l = Math.hypot(x, z) || 1; return [x / l, 0, z / l]; }
function guideFrame(t){ const p = guideAt(t);
  const F = guideHeading(t), R = V.norm(V.cross([0,1,0], F)); return { p, F, R, U:[0,1,0] }; }

/* ---------------- the base: fire, and then ice ---------------- */
const FLAG = { c:30, r:36 }; FLAG.x = (FLAG.c + 0.5) * S; FLAG.z = (FLAG.r + 0.5) * S; FLAG.y = H(FLAG.x, FLAG.z);
const ICE = (() => {   // eight free cells beside the route over the maze, each a few cells off it, raised mid-film
  const occupied = new Set(DATA.towers.map(([c, r]) => c + ',' + r)); occupied.add(FLAG.c + ',' + FLAG.r);
  const pts = []; for (let t = 9; t < 30; t += 0.25) pts.push([t, guideAt(t)]);
  const cand = [];
  for (let r = 18; r < NR - 3; r++) for (let c = 3; c < NC - 3; c++) {
    if (cellT(c, r) !== 0 || occupied.has(c + ',' + r)) continue; if (r >= 12 && r <= 18 && c >= 26 && c <= 34) continue;
    const x = (c + .5) * S, z = (r + .5) * S; let best = 1e9, bt = 0; for (const [t, p] of pts) { const d = Math.hypot(p[0] - x, p[2] - z); if (d < best) { best = d; bt = t; } }
    if (best > 6 && best < 14 && bt > 13 && bt < 27) cand.push({ c, r, x, z, d:best, t:bt });
  }
  cand.sort((a, b) => a.t - b.t); const out = [];
  for (const q of cand) { if (out.every((o) => Math.hypot(o.c - q.c, o.r - q.r) > 4)) out.push(q); if (out.length >= 7) break; }
  // and one more, close to the flag: the weak tower the Siege Drake comes back for
  let tg = null, tb = 1e9;
  for (let r = 18; r < NR - 3; r++) for (let c = 3; c < NC - 3; c++) { if (cellT(c, r) !== 0 || occupied.has(c + ',' + r)) continue;
    const d = Math.hypot(c - FLAG.c, r - FLAG.r); if (d < 3.5 || d > 6) continue; const sc = Math.abs(d - 4.5) + (r > FLAG.r ? 0 : 1.5); if (sc < tb) { tb = sc; tg = { c, r, x:(c + .5) * S, z:(r + .5) * S, t:28 }; } }
  if (tg) out.push(tg);
  out.forEach((q, i) => { q.i = i; q.tier = 2 + (i % 3); q.build = 12.2 + i * 0.32; q.dur = 1.2 + q.tier * 0.4; q.y = H(q.x, q.z) - 0.2; });
  return out;
})();
const TARGET = ICE[ICE.length - 1]; TARGET.tier = 2;   // the weak one, by the flag
