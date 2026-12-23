// A look: another camera and a dark scene for some of the film's frames. The staging and animation stay the page's own.
//   LOOK=look_ember.js node export.js frames ... ; film.py ... --night ; LOOK=look_ember.js node comp.js ...
// This one: 39-43 s, the Siege Drake burns the ice tower and roars, seen from beside the tower's foot, his eye in focus.
window.LOOK = { smoke:.16, snow:.22, rays:0, jet:.42, tear:2.6, puff:1 };
(() => {
  const T0 = 39, T1 = 43, base = camAt, calm = (t) => { let p = [0, 0, 0], w = 0; for (let k = -12; k <= 12; k++) { const g = Math.exp(-k * k / 50), m = mouthAt(clamp(t + k * .04, 39.45, 43.4)); p = V.add(p, V.mul(m, g)); w += g; } return V.mul(p, 1 / w); };
  // one subject: the whelps keep out of this shot
  const st0 = stateOf; stateOf = (c, t) => { const s = st0(c, t); if (t >= T0 && t < T1 && /^w\d/.test(c.id)) s.visible = false; return s; };
  // and the camera stands still when the tower bursts: this close, the film's shake is only a jitter
  const fx0 = fxFrame; fxFrame = (t, ...a) => { const f = fx0(t, ...a); if (t >= T0 && t < T1) f.shake = 0;
    if (t >= T_BREAK && t < T1) puffs([TARGET.x, TARGET.top - 1, TARGET.z], 40.2, t, 10, 777, { col:[.95, .97, 1], size:2, grow:2, rise:3, life:3, spread:2, alpha:.4 * (1 - smooth(T_BREAK, T_BREAK + 1.1, t)) });      // the steam thins out; in the film a cut hides that it stops
    return f; };
  const tg = SIEGE_KEYS.tgt;
  camAt = (t) => { if (t < T0 || t >= T1) return base(t); const k = smooth(T0 - .8, T1 + .8, t), m = calm(t), up = smooth(41.7, 43, t);
    const eye = [134.6 - 1.6 * k, 7.6 + .7 * k, 125.2 - 1.0 * k], F = stateOf(SIEGE, t).F, eyeball = V.add(m, V.mul(F, -2.6));
    const at = V.add(V.lerp([tg[0], 7.6, tg[2]], m, .74 - .10 * up), [0, -.6, 1.6 - .8 * k]);
    return { eye, at, fov:41 - 3 * k, aper:1.15, focus:V.len(V.sub(eye, eyeball)), roll:0 }; };
})();
