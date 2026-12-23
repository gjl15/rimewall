// A look (see README): the 30-second ad. Eight close shots of the film's own story, by night, lit by its fires.
// Every shot stays inside one of the page's own shots, so the shutter never crosses a cut. `hide` keeps each to one subject.
window.LOOK = { smoke:.16, snow:.22, rays:0, jet:.42, tear:2.6, puff:1 };
(() => {
  const A = V.add, base = camAt, P = (k, t) => basePos(BY[k], t), tg = SIEGE_KEYS.tgt, man = (i, t) => MARCH.at(MARCH.VAN[i].s0 + MARCH.VAN[i].v * t);
  const cam = (eye, at, fov, aper, f) => ({ eye, at, fov, aper, focus:V.len(V.sub(eye, f || at)), roll:0 });
  const calm = (t, lo = 0) => { let p = [0, 0, 0], w = 0; for (let k = -12; k <= 12; k++) { const g = Math.exp(-k * k / 50); p = A(p, V.mul(mouthAt(Math.max(lo, t + k * .04)), g)); w += g; } return V.mul(p, 1 / w); };
  // the mother, eased: her path bends sharply where she is hit
  const fall = (t) => { let p = [0, 0, 0], w = 0; for (let k = -8; k <= 8; k++) { const g = Math.exp(-k * k / 24); p = A(p, V.mul(stateOf0(MOTHER, t + k * .04).p, g)); w += g; } return V.mul(p, 1 / w); };
  const elder = (t) => { let p = [0, 0, 0], w = 0; for (let k = -8; k <= 8; k++) { const g = Math.exp(-k * k / 24); p = A(p, V.mul(stateOf0(BY.e1, t + k * .04).p, g)); w += g; } return V.mul(p, 1 / w); };
  const stateOf0 = stateOf;
  const SHOTS = LOOK.shots = [
    { n:'gate', a:.4, b:2.4, f:(t, k) => cam([64 - 4 * k, 2.4, 14], A(P('siege', t), [-10, -2, -3]), 52, .55, A(P('mother', t), [-8, 1, 0])),
      key:(t) => { const s = P('siege', t); return [[A(s, [15, -5, -2]), [.22, .68, 1], 15000, 2.5], [[60, 3, 24], [.36, .60, 1], 5200, 2], [A(s, [-14, -7, -4]), [1, .45, .14], 1500, 1]]; } },
    { n:'march', a:4.6, b:6.3, f:(t, k) => { const q = man(1, t); return cam([q[0] + 9.6 - 1.4 * k, 1.5, q[1] + 3.4], [q[0] - .6, 2.75 + .5 * k, q[1] - .3], 37, .7, [q[0] + .6, 1.6, q[1]]); },
      key:(t) => [0, 1, 2].map((i) => { const q = man(i, t); return [[q[0] + 1.8, 3.7, q[1] + 2.0], [1, .50, .18], 900 * (1 + .13 * Math.sin(t * 21 + i * 2)), .35]; }).concat([[A(P('mother', t), [9, -8, 2]), [1, .52, .20], 6500, 2]]) },
    { n:'maze', a:6.5, b:8, f:(t, k) => cam([112 + 8 * k, 45 - 3 * k, 57 + 5 * k], [122, 2, 138], 48, .3) },
    { n:'sea', a:9, b:11, f:(t, k) => { const m = P('mother', t); return cam(A(m, [17 - 3 * k, -2.5, -9]), A(m, [0, 0, 1]), 44, .9, A(m, [5, .5, 0])); },
      key:(t) => { const m = P('mother', t); return [[A(m, [9, -8, -4]), [1, .50, .18], 1300, 2], [A(m, [-9, 9, 9]), [.42, .64, 1], 5200, 2]]; } },
    { n:'shatter', a:19.6, b:21.1, hide:/^(mother|w\d|e[234])$/, f:(t, k) => { const e = elder(t); return cam([91 + 1 * k, 6.5, 142], A(e, [0, .4, 0]), 40, .85, e); },
      key:(t) => { const e = elder(t), w = 1 - .8 * smooth(20.2, 20.7, t); return [[A(e, [-7, 6, -6]), [.30, .70, 1], 5200 * w, 1.6], [A(e, [6, 5, 8]), [.30, .70, 1], 5200 * w, 1.6]]; } },
    { n:'fall', a:25.4, b:28.2, f:(t, k) => { const e = fall(t); return cam([126.4 + .8 * k, 5, 143.5], A(e, [0, 1.3 + .7 * k, 0]), 46, .85, e); },
      key:(t) => { const e = fall(t), w = 1 - .8 * smooth(26.4, 26.9, t); return [[A(e, [-12, 3, -7]), [.24, .62, 1], 6500 * w, 2], [A(e, [6, 7, 10]), [.28, .70, 1], 7000 * w, 1.6]]; } },
    { n:'roar', a:33.6, b:35.7, hide:/^w\d$/, f:(t, k) => { const m = calm(t); return cam([134 - 2 * k, 14, 142], A(m, [0, -1, 3.4 - k]), 38 - 2 * k, .55, A(m, [0, 0, 3])); } },
    { n:'burn', a:39.1, b:42.1, hide:/^w\d$/, f:(t, k) => { const m = calm(t, 39.45), up = smooth(41.6, 42.6, t); return cam([137.5 - 2 * k, 5.4 + .4 * k, 123.6], A(V.lerp([tg[0], 5, tg[2]], m, .56 + .1 * up), [0, 0, 2.2 - k]), 45 - 2 * k, .75, A(m, [0, 0, 3])); } },
  ];
  // lamps for a dragon's head at m, seen from the shot's own camera: a long cool strip over the brow, a warm face lamp, a blue rim from behind
  const lamps = (t, m, k = 1) => { const c = camAt(t), f = V.norm(V.sub(m, c.eye)), r = V.norm(V.cross(f, [0, 1, 0])), at = (a, u, b) => A(m, A(A(V.mul(r, a), [0, u, 0]), V.mul(f, b)));
    return [[at(-2, 11, -3), m, [.62, .78, 1], 1900 * k, 22, 3], [at(7, -1, -10), A(m, V.mul(r, -4)), [1, .74, .48], 1500 * k, 9, 7], [at(4, 7, 11), m, [.40, .62, 1], 3800 * k, 12, 6]]; };
  LOOK.soft = (t) => { const s = at(t); return !s ? null : s.soft ? s.soft(t) : /roar|burn/.test(s.n) ? lamps(t, A(calm(t, s.n === 'burn' ? 39.45 : 0), [0, 0, 4])) : s.n === 'gate' ? lamps(t, A(P('siege', t), [-9, 3, -2]), .9) : s.n === 'sea' ? lamps(t, A(P('mother', t), [3, 1, 0]), .6).filter((q, i) => i !== 1) : s.n === 'fall' ? lamps(t, fall(t), .16).slice(0, 1) : null; };
  LOOK.key = (t) => { const s = at(t); return s && s.key ? s.key(t) : null; };
  const at = (t) => SHOTS.find((s) => t >= s.a - .02 && t < s.b + .02);
  camAt = (t) => { const s = at(t); return s ? s.f(t, smooth(s.a - .6, s.b + .6, t)) : base(t); };
  stateOf = (c, t) => { const s = stateOf0(c, t), q = at(t); if (q && q.hide && q.hide.test(c.id)) s.visible = false; return s; };
  const fx0 = fxFrame; fxFrame = (t, ...a) => { const f = fx0(t, ...a); if (at(t)) f.shake = 0;      // this close, the film's shake is only a jitter
    if (t >= T_BREAK && t < 43) puffs([TARGET.x, TARGET.top - 1, TARGET.z], 40.2, t, 10, 777, { col:[.95, .97, 1], size:2, grow:2, rise:3, life:3, spread:2, alpha:.4 * (1 - smooth(T_BREAK, T_BREAK + 1.1, t)) });      // the steam thins out
    return f; };
  EL.hp.style.display = 'none';      // no health bar in close shots
})();
