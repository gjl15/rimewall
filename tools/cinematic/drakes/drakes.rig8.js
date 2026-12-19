/* =====================================================================================================
   THE v8 RIG: bone frames from the same pose channels the procedural dragon reads.
   The sculpted mesh (blender/build_dragon.py) is bound to rig8Solve(REST) and skinned on the CPU to
   rig8Solve(pose). The spine follows spineAt; the wings follow flap/flap2/flap3, fold, curl; the legs
   follow dangle; jaw, limp, pouch and the rest keep their meaning. Node also loads this file, to hand
   the bind pose to Blender, so it must stay plain script with no DOM.
   ===================================================================================================== */
const RIG8 = (() => {
  // spine knots: bone i spans SK[i] -> SK[i+1]; the head is its own rigid bone in front of SK[0]
  const SK = [0.095, 0.125, 0.155, 0.185, 0.215, 0.245, 0.28, 0.315, 0.35, 0.385, 0.42, 0.455, 0.49, 0.525, 0.56, 0.595, 0.635, 0.675, 0.715, 0.755, 0.795, 0.835, 0.87, 0.905, 0.94, 0.97, 1.0];
  const BETAS = [0.12, 0.52, 0.95, 1.4], FLEN = [7.0, 7.8, 6.6, 5.2], PH = [0, 0.36, 0.7, 1];   // finger spread, length, phalanx joints along u
  const ARM = { sx:1.45, sy:1.5, s:0.31, hum:5.6, fore:6.2 }, LEG = { s:0.55, hx:1.35, hy:-0.6, thigh:2.7, shin:2.35, foot:1.2 };
  const JAW = { hinge:[0, -0.42, 0.55], k:0.72 };
  // horn roots and directions in head space (origin at the back of the skull, +z toward the snout)
  const HORNS = [
    { n:'hornA', p:[0.5, 0.78, 0.35], d:[0.28, 0.42, -1] },
    { n:'hornB', p:[0.92, -0.18, 0.55], d:[0.55, -0.12, -1] },
    { n:'hornC', p:[0.42, 0.72, 2.0], d:[0.5, 0.75, -0.55] },
  ];
  const names = ['head', 'jaw'];
  for (const h of HORNS) for (const sd of ['L', 'R']) names.push(h.n + sd);
  const SP0 = names.length; for (let i = 0; i < SK.length - 1; i++) names.push('spine' + i);
  const SIDE0 = names.length, PER = 18;
  for (const sd of ['L', 'R']) { names.push('hum' + sd, 'fore' + sd, 'hand' + sd); for (let f = 0; f < 4; f++) for (let j = 0; j < 3; j++) names.push('f' + f + j + sd); names.push('thigh' + sd, 'shin' + sd, 'foot' + sd); }
  const NB = names.length;
  const REST_B = { chest:1, head:1, legs:1, tailK:0.936, wing:1, hang:0.6, horns:[1, 1, 1] };
  const REST_POSE = () => ({ t:0, und:0, flap:0, fold:0, curl:0, jaw:0, yaw:0, pitch:0, limp:0, dangle:0.6, pouch:0, billow:0, hs:0, tb1:0, tb2:0, rest:true });

  const sub = V.sub, add = V.add, mul = V.mul, norm = V.norm, cross = V.cross;
  const fromTY = (o, T) => { const R = norm(cross([0, 1, 0], T)); return { o, x:R, y:cross(T, R), z:T }; };
  const fromAxis = (o, ax, up) => { const X = norm(ax), Z = norm(cross(X, up)); return { o, x:X, y:cross(Z, X), z:Z }; };
  const loc = (F, p) => add(F.o, add(mul(F.x, p[0]), add(mul(F.y, p[1]), mul(F.z, p[2]))));
  const rotX = (F, a) => { const c = Math.cos(a), s = Math.sin(a); return { o:F.o, x:F.x, y:add(mul(F.y, c), mul(F.z, -s)), z:add(mul(F.y, s), mul(F.z, c)) }; };
  // the rest spine is straight: spineAt without the undulation and the tail's resting curve
  function spine(s, pose){ if (!pose.rest) return spineAt(s, pose); const p = spineAt(s, Object.assign({}, pose, { und:0 }));
    const x = s > 0.58 ? Math.sin((s - 0.58) / 0.42 * Math.PI * 1.4 + 0.4) * 1.3 * Math.min(1, (s - 0.58) * 5) : 0; return [p[0] - x, p[1], p[2]]; }
  // body proportions per bone: wider and deeper through the chest for the heavy variants, the head on its own
  const chestW = (s, B) => (1 + (B.chest - 1) * Math.max(0, 1 - Math.abs(s - 0.42) / 0.26)) * (1 + ((B.girth || 1) - 1) * Math.min(1, s / 0.15) * (1 - 0.55 * clamp((s - 0.62) / 0.38, 0, 1)));   // girth eases off toward the tail tip
  function solve(pose, B){
    B = B || REST_B; pose.tailK = B.tailK;
    const F = new Array(NB), S = new Array(NB), L = new Array(NB).fill(0);
    const sp = (s) => spine(Math.min(1, Math.max(0, s)), pose);
    const sf = (s) => { const a = sp(s - 0.006), b = sp(s + 0.006); const f = fromTY(sp(s), norm(sub(a, b))); return f; };
    // spine bones
    for (let i = 0; i < SK.length - 1; i++) { const a = sp(SK[i]), b = sp(SK[i + 1]), T = norm(sub(a, b)), k = chestW((SK[i] + SK[i + 1]) / 2, B);
      F[SP0 + i] = fromTY(a, T); S[SP0 + i] = [k, k, 1]; L[SP0 + i] = -V.len(sub(a, b)); }   // negative: the length runs along z
    // head, jaw, horns
    const H = fromTY(sp(SK[0]), norm(sub(sp(0), sp(SK[0])))), hs = B.head;
    F[0] = H; S[0] = [hs, hs, hs];
    const hl = (p) => loc(H, mul(p, hs));
    F[1] = rotX(Object.assign({}, H, { o:hl(JAW.hinge) }), -(pose.jaw || 0) * JAW.k); S[1] = [hs, hs, hs];
    HORNS.forEach((h, k) => [-1, 1].forEach((sd, j) => { const p = [h.p[0] * sd, h.p[1], h.p[2]], d = [h.d[0] * sd, h.d[1], h.d[2]];
      const o = hl(p), ax = add(mul(H.x, d[0]), add(mul(H.y, d[1]), mul(H.z, d[2]))); const hk = hs * ((B.horns && B.horns[k]) || 0) + 1e-4;
      F[2 + k * 2 + j] = fromAxis(o, ax, H.y); S[2 + k * 2 + j] = [hk, hk, hk]; }));
    const out = { mouth:hl([0, -0.25, 4.9]), head:hl([0, 0.1, 2.2]), chest:sp(0.38) };
    // wings
    const wq = sf(ARM.s), cw = B.wing, wS = chestW(ARM.s, B), T = wq.z, back = mul(T, -1), fold = pose.fold || 0;
    [-1, 1].forEach((sd, side) => { const b0 = SIDE0 + side * PER, R = wq.x, U = wq.y;
      const S0 = add(wq.o, add(mul(R, sd * ARM.sx * wS), mul(U, ARM.sy * wS)));
      const dirAt = (a) => norm(add(mul(R, sd * Math.cos(a)), mul(U, Math.sin(a))));
      const D = dirAt(pose.flap), D2 = pose.flap2 === undefined ? D : dirAt(pose.flap2), D3 = pose.flap3 === undefined ? D : dirAt(pose.flap3);
      const elbow = add(S0, add(mul(D, ARM.hum * cw * (1 - fold * 0.35)), mul(back, (0.6 + fold * 2.2) * cw)));
      const wd = norm(add(mul(D2, 1 - fold * 0.7), mul(T, 0.28 - fold * 1.1)));
      const wrist = add(elbow, mul(wd, ARM.fore * cw * (1 - fold * 0.3)));
      const N1 = mul(norm(cross(D, T)), -sd), Nw = mul(norm(cross(D2, T)), -sd);
      F[b0] = fromAxis(S0, sub(elbow, S0), N1); F[b0 + 1] = fromAxis(elbow, sub(wrist, elbow), Nw); F[b0 + 2] = fromAxis(wrist, wd, Nw);
      S[b0] = S[b0 + 1] = S[b0 + 2] = [cw, cw, cw]; L[b0] = V.len(sub(elbow, S0)); L[b0 + 1] = V.len(sub(wrist, elbow));
      BETAS.forEach((b, f) => { let dir = norm(add(mul(D3, Math.cos(b)), mul(back, Math.sin(b)))); dir = norm(V.lerp(dir, back, fold * 0.75));
        const P = (u) => add(wrist, add(mul(dir, FLEN[f] * cw * u * (1 - fold * 0.5)), mul(Nw, (pose.curl || 0) * FLEN[f] * cw * u * u * 0.14)));
        for (let j = 0; j < 3; j++) { const a = P(PH[j]), c = P(PH[j + 1]); F[b0 + 3 + f * 3 + j] = fromAxis(a, sub(c, a), Nw); S[b0 + 3 + f * 3 + j] = [cw, cw, cw]; L[b0 + 3 + f * 3 + j] = V.len(sub(c, a)); } });
      // the leg: three hinged segments in the body's own plane, angles eased between the flight tuck and the reach
      const q = sf(LEG.s), lk = B.legs, lS = chestW(LEG.s, B);
      const hip = add(q.o, add(mul(q.x, sd * LEG.hx * lS), mul(q.y, LEG.hy * lS)));
      const dn = pose.rest ? B.hang : clamp(Math.max(pose.dangle || 0, B.hang || 0.15), 0, 1), ang = (a0, a1) => a0 + (a1 - a0) * dn;
      const seg = (a) => norm(add(mul(q.y, -Math.cos(a)), mul(q.z, Math.sin(a))));
      const knee = add(hip, mul(seg(ang(-1.1, 0.75)), LEG.thigh * lk)), ankle = add(knee, mul(seg(ang(-1.4, -0.5)), LEG.shin * lk)), toe = add(ankle, mul(seg(ang(-1.5, 0.9)), LEG.foot * lk));
      F[b0 + 15] = fromAxis(hip, sub(knee, hip), q.x); F[b0 + 16] = fromAxis(knee, sub(ankle, knee), q.x); F[b0 + 17] = fromAxis(ankle, sub(toe, ankle), q.x);
      S[b0 + 15] = S[b0 + 16] = S[b0 + 17] = [lk, lk, lk];
      if (pose.rest) Object.assign(out, side ? { R:{ S0, elbow, wrist, hip, knee, ankle, toe } } : { L:{ S0, elbow, wrist, hip, knee, ankle, toe } });
    });
    // a bone that carries a length is stretched along its own axis to fit it (x for the limbs, z for the spine)
    for (let b = 0; b < NB; b++) if (L[b] && REST) { const r = REST.L[b], a = L[b] < 0 ? 2 : 0; S[b] = S[b].slice(); S[b][a] = Math.abs(L[b]) / Math.abs(r); }
    return { F, S, L, out };
  }
  let REST = null;
  const r0 = solve(REST_POSE(), REST_B);
  REST = { F:r0.F, L:r0.L, out:r0.out };
  // skin matrices, 12 floats per bone (3x4, column-major rotation then translation), and 9 for the normal
  function skin(pose, B, M, N){ const { F, S, out } = solve(pose, B);
    for (let b = 0; b < NB; b++) { const c = F[b], r = REST.F[b], s = S[b];
      // M = C * diag(s) * R^-1 ; N = rot(C) * diag(1/s) * rot(R)^T
      const cx = [c.x, c.y, c.z], rx = [r.x, r.y, r.z];
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { let m = 0, n = 0; for (let k = 0; k < 3; k++) { m += cx[k][i] * s[k] * rx[k][j]; n += cx[k][i] / s[k] * rx[k][j]; } M[b * 12 + j * 3 + i] = m; N[b * 9 + j * 3 + i] = n; }
      for (let i = 0; i < 3; i++) { let t = c.o[i]; for (let j = 0; j < 3; j++) t -= M[b * 12 + j * 3 + i] * r.o[j]; M[b * 12 + 9 + i] = t; } }
    return out; }
  return { SK, BETAS, FLEN, PH, ARM, LEG, JAW, HORNS, names, NB, SP0, SIDE0, PER, REST_B, REST_POSE, REST, solve, skin, spine };
})();
