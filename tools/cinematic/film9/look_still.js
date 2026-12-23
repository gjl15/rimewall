// Single stills of the Siege Drake's head: the app icon and the game's title art. STILL=<n> picks the camera (the exporter passes ?still=).
window.LOOK = { smoke:.16, snow:.22, rays:0, jet:.42, tear:2.6, puff:1 };
(() => {
  const A = V.add, st0 = stateOf; stateOf = (c, t) => { const s = st0(c, t); if (c !== SIEGE) s.visible = false; return s; };
  const fx0 = fxFrame; fxFrame = (t, ...a) => { const f = fx0(t, ...a); f.shake = 0; return f; };
  const head = (t) => { const s = st0(SIEGE, t), m = mouthAt(t); return { m, F:s.F, R:s.R, U:[0, 1, 0] }; };
  const CAMS = [      // right, up and ahead of the snout, what to look at behind it, lens, and how far above or below
    [-10.5, -4.6, 6, 3.4, 40, 1.6], [-10.5, -4.6, 6, 2.6, 27, .55], [-9.5, -4.8, 8, 2.4, 28, .55] ];
  const at = (t) => { const h = head(t), q = CAMS[Math.round((t * 30) % 1 * 0) + (window.STILL || 0)], eye = A(h.m, A(A(V.mul(h.R, q[0]), V.mul(h.U, q[1])), V.mul(h.F, q[2]))), c = A(h.m, A(V.mul(h.F, -q[3]), [0, q[5], 0])); return { h, eye, c, fov:q[4] }; };
  camAt = (t) => { const q = at(t); return { eye:q.eye, at:q.c, fov:q.fov, aper:.35, focus:V.len(V.sub(q.eye, A(q.h.m, V.mul(q.h.F, -2.4)))), roll:0 }; };
  LOOK.soft = (t) => { const q = at(t), f = V.norm(V.sub(q.c, q.eye)), r = V.norm(V.cross(f, [0, 1, 0])), p = (a, u, b) => A(q.c, A(A(V.mul(r, a), [0, u, 0]), V.mul(f, b)));
    return [[p(-2, 11, -3), q.c, [.62, .78, 1], 2100, 22, 3], [p(8, -1, -9), q.c, [1, .74, .48], 1100, 9, 7], [p(6, 6, 11), q.c, [.40, .62, 1], 4200, 12, 6], [p(-9, 1, 7), q.c, [.30, .60, 1], 1800, 6, 9]]; };
  EL.hp.style.display = 'none';
})();
