
/* =====================================================================================================
   PARTICLES: premultiplied, soft against the scene's depth; smoke and steam are lit puffs
   ===================================================================================================== */
const PROG_F = {
  fx: program(`in vec2 aQ; in vec4 aI; in vec4 aC; in float aK; uniform mat4 uVP; uniform vec3 uR; uniform vec3 uU; out vec2 vUV; out vec4 vC; out float vK;
    void main(){ float a=fract(aK)*6.283; vec2 q=vec2(aQ.x*cos(a)-aQ.y*sin(a),aQ.x*sin(a)+aQ.y*cos(a)); vec3 wp=aI.xyz+(uR*q.x+uU*q.y)*aI.w; vUV=aQ; vC=aC; vK=aK; gl_Position=uVP*vec4(wp,1.);}`,
    `in vec2 vUV; in vec4 vC; in float vK; out vec4 o; uniform sampler2D uDepth; uniform vec2 uRes; uniform vec2 uNF;
    float lin(float d){float z=d*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x));}
    void main(){ float r=length(vUV); if(r>1.)discard;
      float sd=lin(texture(uDepth,gl_FragCoord.xy/uRes).r), fd=lin(gl_FragCoord.z); if(fd>sd+0.05)discard; float soft=clamp((sd-fd)/1.6,0.,1.); soft*=smoothstep(1.5,7.,fd);
      if(vK>=1.){ float n=fbm(vUV*1.5+fract(vK)*37.); float a=smoothstep(1.,0.2,r+(0.5-n)*0.9);
        float lit=0.5+0.6*clamp(0.55+vUV.y*0.5+(n-0.5)*0.6,0.,1.); a*=vC.a*soft; o=vec4(vC.rgb*lit*a,a); }
      else { float a=exp(-r*r*4.5)*soft*vC.a; o=vec4(vC.rgb*a,0.); } }`, ['aQ','aI','aC','aK']),
};
const MAXP = 36000;
const FXB = (() => { const inst = new Float32Array(MAXP*4), colr = new Float32Array(MAXP*4), kind = new Float32Array(MAXP);
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  attrib(0, buffer(new Float32Array([-1,-1, 1,-1, 1,1, -1,-1, 1,1, -1,1])), 2);
  const bi = buffer(inst, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); attrib(1, bi, 4, 1);
  const bc = buffer(colr, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); attrib(2, bc, 4, 1);
  const bk = buffer(kind, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); attrib(3, bk, 1, 1);
  gl.bindVertexArray(null); let n = 0;
  return { vao, reset(){ n = 0; },
    emit(p, size, r, g, b, a, smoke = 0){ if (n >= MAXP || a <= 0.003 || size <= 0) return; inst[n*4]=p[0]; inst[n*4+1]=p[1]; inst[n*4+2]=p[2]; inst[n*4+3]=size; colr[n*4]=r; colr[n*4+1]=g; colr[n*4+2]=b; colr[n*4+3]=Math.min(1, a); kind[n]=smoke; n++; },
    upload(){ gl.bindBuffer(gl.ARRAY_BUFFER, bi); gl.bufferSubData(gl.ARRAY_BUFFER, 0, inst, 0, n*4); gl.bindBuffer(gl.ARRAY_BUFFER, bc); gl.bufferSubData(gl.ARRAY_BUFFER, 0, colr, 0, n*4);
      gl.bindBuffer(gl.ARRAY_BUFFER, bk); gl.bufferSubData(gl.ARRAY_BUFFER, 0, kind, 0, n); return n; } };
})();
const rnd3 = (s) => [hash1(s) * 2 - 1, hash1(s + 17.3) * 2 - 1, hash1(s + 41.9) * 2 - 1];
const SMK = (s) => 1 + hash1(s) * 0.99;
const E = (p, sz, c, a, sm) => FXB.emit(p, sz, c[0], c[1], c[2], a, sm || 0);
function puffs(p, t0, t, n, seed, o){   // steam / smoke cloud: o = {col, size, grow, rise, life, spread, alpha}
  const a = t - t0; if (a < 0 || a > o.life) return;
  for (let i = 0; i < n; i++) { const j = rnd3(seed + i * 3.1), d = V.norm(j), u = smooth(0, o.life * 0.6, a);
    const q = V.add(p, V.add(V.mul(d, o.spread * (0.3 + 0.7 * Math.sqrt(u)) * (0.6 + 0.4 * Math.abs(j[1]))), [0, o.rise * a + j[1] * 0.5, 0]));
    const fade = 1 - smooth(o.life * 0.45, o.life, a);
    E(q, o.size * (0.5 + o.grow * u) * (0.8 + 0.4 * hash1(seed + i)), o.col, o.alpha * fade * smooth(0, 0.12, a), SMK(seed + i)); } }
function fireball(p, t0, t, seed, k){ const a = t - t0; if (a < 0 || a > 1.4) return;
  if (a < 0.16) E(p, (5 - a * 22) * k, [6, 3.6, 1.4], 1);
  for (let i = 0; i < 10; i++) { const d = V.norm(rnd3(seed + i)), u = smooth(0, 0.5, a), q = V.add(p, V.add(V.mul(d, u * 2.8 * k), [0, a * 1.8, 0])), f = 1 - smooth(0.12, 0.6, a);
    E(q, (1.4 + u * 1.4) * k, [3.4 * f + 0.25, 1.3 * f + 0.08, 0.22 * f], f); }
  puffs(V.add(p, [0, 0.5, 0]), t0 + 0.08, t, 7, seed + 50, { col:[0.16, 0.14, 0.13], size:1.6 * k, grow:2.2, rise:2.2, life:1.3, spread:2.4 * k, alpha:0.55 });
  for (let i = 0; i < 12; i++) { const d = V.norm(V.add(rnd3(seed + 90 + i), [0, 0.6, 0])), q = V.add(p, V.add(V.mul(d, a * 12 * k), [0, -a * a * 9, 0])); E(q, 0.22, [4.5, 2.2, 0.6], 1 - smooth(0.3, 0.8, a)); } }
function frostburst(p, t0, t, seed, k){ const a = t - t0; if (a < 0 || a > 1.1) return;
  if (a < 0.14) E(p, (3.4 - a * 20) * k, [2.2, 3.4, 4.6], 1);
  for (let i = 0; i < 12; i++) { const d = V.norm(rnd3(seed + i)), q = V.add(p, V.add(V.mul(d, a * 8 * k), [0, -a * a * 6, 0])); E(q, 0.28, [1.8, 2.8, 3.8], 1 - smooth(0.25, 0.75, a)); }
  puffs(p, t0, t, 5, seed + 30, { col:[0.86, 0.93, 1.0], size:1.1 * k, grow:1.6, rise:0.6, life:1.0, spread:1.8 * k, alpha:0.35 }); }
function shatter(p, t0, t, seed, big){ const a = t - t0; if (a < 0 || a > 4.5) return; const k = big ? 1 : 0.7;
  if (a < 0.2) { E(p, (9 - a * 40) * k, [5, 6.5, 8], 1); E(p, 16 * k * (1 - a * 5), [0.6, 0.9, 1.2], 0.6); }
  for (let i = 0; i < 90; i++) { const d = V.norm(rnd3(seed + i)), sp = 8 + 14 * hash1(seed + i * 2), q = V.add(p, V.add(V.mul(d, a * sp * k), [0, -a * a * 11, 0]));
    E(q, (0.3 + 0.45 * hash1(seed + i * 5)) * (1 - a * 0.35), [2.4, 3.4, 4.6], 1 - smooth(0.5, 1.5, a)); }
  if (a < 0.08) E(p, 11 * k, [3, 4, 5], 0.6 * (1 - a / 0.08));   // the instant it breaks
  // the scalding steam cloud that is the whole point of Shatter
  puffs(p, t0 + 0.03, t, 26, seed + 300, { col:[1.02, 1.04, 1.08], size:3.0 * k, grow:2.6, rise:2.6, life:4.4, spread:6.5 * k, alpha:0.62 });
  puffs(V.add(p, [0, -1.5, 0]), t0 + 0.25, t, 12, seed + 600, { col:[0.92, 0.95, 1.0], size:2.4 * k, grow:3, rise:3.6, life:4.2, spread:4 * k, alpha:0.4 }); }

/* ---------------- labels: the game's own words, floating where it happens ---------------- */
const LABS = [];
SHATTERS.forEach((s) => LABS.push({ t0:s.t + 0.05, t1:s.t + 1.5, text:'SHATTER', sub:s.lethal ? '' : 'ICE + FIRE', col:'#bff4ff', at:(t) => V.add(basePos(s.c, Math.min(t, s.t + 0.2)), [0, 4, 0]) }));
LABS.push({ t0:MOTHER.death + 0.25, t1:MOTHER.death + 2.6, text:'SPLIT ON DEATH', sub:'4 CHILDREN · ONE FAMILY', col:'#ffe08a', at:(t) => V.add(basePos(MOTHER, MOTHER.death), [0, 6, 0]) });
const labEls = []; const labRoot = document.getElementById('labs');
function labEl(i){ while (labEls.length <= i) { const d = document.createElement('div'); d.className = 'ov lab'; labRoot.appendChild(d); labEls.push(d); } return labEls[i]; }
const CAPS = [[12.4, 15.2, 'THE BUILDER ADDED ICE'], [36.5, 38.6, 'THE SIEGE DRAKE · A FLYING ATTACKER']];

/* ---------------- the effects of one moment ---------------- */
function fxFrame(t, cam, states){
  FXB.reset(); let pl = null;
  // braziers and crystals
  for (const tw of FIRE_T) { const dc = Math.hypot(tw.x - cam[0], tw.z - cam[2]); if (dc > 170) continue;
    for (let k = 0; k < 5; k++) { const ph = (t * 1.5 + k / 5 + hash1(tw.i)) % 1, j = rnd3(tw.i * 11 + k);
      E([tw.x + j[0] * 0.5 * (1 - ph), tw.top - 0.6 + ph * 2.6, tw.z + j[2] * 0.5 * (1 - ph)], 1.1 * (1 - ph * 0.6), [3.0 * (1 - ph) + 0.6, 1.2 * (1 - ph) + 0.12, 0.2], 0.9 * (1 - ph)); }
    E([tw.x, tw.top - 0.4, tw.z], 1.9, [0.8, 0.28, 0.05], 0.4); }
  for (const q of ICE) { const b = buildProg(q, t); if (t < q.build - 0.3 || (q === TARGET && t > T_BREAK)) continue;
    if (b < 1) { const a = t - q.build;   // construction: a frost ring and motes spiralling up the rising tower
      for (let k = 0; k < 24; k++) { const ang = k / 24 * 6.283 + t * 2; E([q.x + Math.cos(ang) * 2.1, q.y + 0.2, q.z + Math.sin(ang) * 2.1], 0.45, [0.6, 1.4, 2.4], 0.8 * smooth(-0.3, 0.1, a)); }
      for (let k = 0; k < 18; k++) { const u = (k / 18 + t * 0.8) % 1, ang = u * 12 + k; E([q.x + Math.cos(ang) * 1.6 * (1 - u * 0.5), q.y + u * (q.top - q.y) * b, q.z + Math.sin(ang) * 1.6 * (1 - u * 0.5)], 0.3, [1.6, 2.6, 3.6], 1 - u); } }
    else { const a = t - (q.build + q.dur); if (a < 0.5) E([q.x, q.top - 1, q.z], 7 * (1 - a * 2), [1.2, 2.2, 3.4], 1 - a * 2);
      const pl2 = 0.65 + 0.35 * Math.sin(t * 2.3 + q.c); E([q.x, q.top, q.z], 1.3, [0.25 * pl2, 0.6 * pl2, 1.0 * pl2], 0.45); } }
  // shots
  let hitGlow = new Map(), shake = 0;
  for (const e of EVENTS) {
    if (t < e.launch - 0.02 || t > e.vt + 1.5) continue; if (!e.tw) continue;
    const from = [e.tw.x, e.tw.top, e.tw.z], seed = e.id * 31.7, c = e.ch, ice = e.kind === 'ice';
    if (t < e.launch + 0.12) E(from, 2.6 * (1 - (t - e.launch) / 0.12), ice ? [1.5, 2.6, 3.4] : [3.6, 1.6, 0.4], 1);
    const tgtAt = basePos(c, e.vt), target = e.miss ? V.add(tgtAt, V.mul(guideFrame(e.vt).R, e.miss * 3.5)) : V.add(tgtAt, V.mul(rnd3(seed), 0.8 * c.sc / 0.37));
    const arc = ice ? 1.0 : 4.0, end = e.miss ? 1.8 : 1;
    const posAt = (u) => { const q = V.add(from, V.mul(V.sub(target, from), u)); q[1] += Math.sin(Math.min(u, 1) * Math.PI) * arc - Math.max(0, u - 1) * 7; return q; };
    const u = (t - e.launch) / e.flight;
    if (u >= 0 && u < end) { const head = posAt(u);
      if (!ice) { E(head, 0.8, [5, 2.6, 0.8], 1); E(head, 1.8, [1.4, 0.45, 0.06], 0.6);
        for (let k = 1; k <= 12; k++) { const uu = u - k * 0.02; if (uu < 0) break; const f = 1 - k / 13; E(posAt(uu), 1.0 * f + 0.2, [2.8 * f, 1.0 * f, 0.15 * f], f); if (k % 3 === 0) E(V.add(posAt(uu), [0, k * 0.05, 0]), 0.7 + k * 0.12, [0.15, 0.14, 0.13], 0.35 * f, SMK(seed + k)); } }
      else { E(head, 0.6, [2.4, 3.6, 4.8], 1); E(head, 1.9, [0.3, 0.6, 1.1], 0.7);
        for (let k = 1; k <= 10; k++) { const uu = u - k * 0.02; if (uu < 0) break; const f = 1 - k / 11; E(posAt(uu), 0.5 * f + 0.12, [1.3 * f, 2.2 * f, 3.0 * f], f); } } }
    if (t >= e.vt && !e.miss) { const st = basePos(c, t), hp = V.add(st, V.mul(rnd3(seed + 2), 0.7 * c.sc / 0.37));
      if (!e.kill && !e.shatter) { if (ice) frostburst(hp, e.vt, t, seed, c.sc / 0.37); else fireball(hp, e.vt, t, seed, 0.55 * c.sc / 0.37); }
      if (t < e.vt + 0.2) { hitGlow.set(c, (hitGlow.get(c) || 0) + (1 - (t - e.vt) / 0.2)); shake += (c === SIEGE ? 0.05 : 0.02) * (1 - (t - e.vt) / 0.2); } }
    if (e.miss && t >= e.vt + (end - 1) * e.flight) { const pe = posAt(end); if (ice) frostburst(pe, e.vt + (end - 1) * e.flight, t, seed, 0.6); else fireball(pe, e.vt + (end - 1) * e.flight, t, seed, 0.5); }
  }
  // Shatter: the kills, and the one he survives
  for (const s of SHATTERS) { if (t < s.t || t > s.t + 4.5) continue; shatter(basePos(s.c, s.t), s.t, t, s.t * 97, s.lethal); if (t < s.t + 0.3) shake += 0.3 * (1 - (t - s.t) / 0.3); }
  // the dying: fire on the body, a smoke trail, the crash, the embers after
  for (const c of CAST) { if (c.death === undefined || t < c.death) continue; const a = t - c.death, seed = c.death * 53;
    if (t < c.crashT) { const p = basePos(c, t);
      for (let k = 0; k < 6; k++) { const j = rnd3(seed + k + Math.floor(t * 20) * 0.1); E(V.add(p, V.mul(j, 1.6 * c.sc / 0.37)), 1.6 * c.sc / 0.37, [3.2, 1.2, 0.2], 0.8); }
      for (let k = 1; k <= 18; k++) { const tb = t - k * 0.06; if (tb < c.death) break; const q = basePos(c, tb); E(V.add(q, [0, k * 0.08, 0]), (0.9 + k * 0.18) * c.sc / 0.37, [0.12, 0.11, 0.11], 0.55 * (1 - k / 19), SMK(seed + k + Math.floor(tb * 30))); } }
    else { const ac = t - c.crashT;
      if (ac < 0.2) E(c.crashP, 10 * (1 - ac * 5), [5, 3, 1.2], 1);
      puffs(c.crashP, c.crashT, t, 18, seed + 1, { col:[0.72, 0.70, 0.68], size:2.4, grow:2.4, rise:1.4, life:3.5, spread:7, alpha:0.55 });
      fireball(V.add(c.crashP, [0, 0.6, 0]), c.crashT, t, seed + 9, 1.2);
      for (let k = 0; k < 3; k++) { const ph = (t * 0.35 + k / 3 + hash1(seed + k)) % 1; E(V.add(c.crashP, [rnd3(seed + k)[0] * 1.5, 0.8 + ph * 9, rnd3(seed + k)[2] * 1.5]), 1.6 + ph * 4, [0.14, 0.13, 0.13], 0.4 * (1 - ph) * smooth(c.crashT + 0.5, c.crashT + 1.5, t), SMK(seed + k * 7 + Math.floor(t * 0.35 + k / 3))); }
      if (Math.hypot(c.crashP[0] - cam[0], c.crashP[2] - cam[2]) < 120) for (let k = 0; k < 4; k++) { const ph = (t * 1.2 + k / 4) % 1; E(V.add(c.crashP, [rnd3(seed + k * 3)[0], 0.4 + ph * 2, rnd3(seed + k * 3)[2]]), 0.9 * (1 - ph), [3, 1.1, 0.2], 1 - ph); } } }
  // the split: a burst of gold and four whelps tearing out of it
  { const a = t - MOTHER.death; if (a > 0 && a < 2.4) { const p = basePos(MOTHER, MOTHER.death); if (a < 0.25) { E(p, 14 * (1 - a * 4), [5, 4.2, 1.6], 1); E(p, 24 * (1 - a * 4), [0.8, 0.6, 0.2], 0.5); }
      for (let i = 0; i < 4; i++) { const w = BY['w' + i]; for (let k = 1; k <= 10; k++) { const tb = t - k * 0.04; if (tb < w.born) break; E(basePos(w, tb), 0.7 * (1 - k / 11), [3.6, 3.0, 1.2], (1 - k / 11) * (1 - smooth(1.2, 2.4, a))); } } } }
  // the breath
  for (const b of BREATH) { if (t < b.t0 || t > b.t1 + 0.8) continue;
    const aim = b.aim(), n = Math.floor((Math.min(t, b.t1) - b.t0) * 150);
    for (let i = Math.max(0, n - 120); i <= n; i++) { const tb = b.t0 + i / 150, a = t - tb; if (a < 0 || a > 0.8) continue;
      const o = mouthAt(tb), d = V.norm(V.sub(aim, o)), L = V.len(V.sub(aim, o)), j = rnd3(i * 1.7 + b.t0), sp = 34;
      let p = V.add(o, V.add(V.mul(d, Math.min(L, sp * a)), V.mul(j, a * 2.2 + 0.1)));
      if (sp * a > L) { const over = (sp * a - L) / sp; p = V.add(aim, V.add(V.mul([j[0], 0, j[2]], over * 14), [0, over * 9 + Math.abs(j[1]) * 2, 0])); }
      const f = 1 - smooth(0.15, 0.8, a);
      if (i % 2 === 0) E(p, 0.35 + a * 4.2, a < 0.07 ? [3.2, 2.4, 1.2] : [2.6 * f + 0.25, 0.95 * f + 0.06, 0.15 * f], (0.6 - a * 0.5));
      if (a > 0.35 && i % 3 === 0) E(V.add(p, [0, a * 2, 0]), 1.2 + a * 5, [0.14, 0.12, 0.11], 0.35 * (1 - a), SMK(i)); }
    /* v5.1: the breath light eases in and out; it used to switch on and off in one frame and flip the whole ground from blue to amber */
    const lw = smooth(b.t0, b.t0 + 0.4, t) * (1 - smooth(b.t1, b.t1 + 0.8, t)); if (lw > (pl ? pl[2] : 0)) pl = [aim, [5.5, 2.4, 0.7], lw]; }
  // the flag burning, the tower burning, the tower breaking
  const fb = FLAG_BURN(t); if (fb > 0 && t < 40.5) { const M = poleMatrix(t); for (let k = 0; k < 16; k++) { const u = hash1(k * 3.3), v = (t * 1.6 + hash1(k)) % 1;
      const lp = [FLAG.x + 0.3 + u * 4.2, FLAG.y + 6 + v * 3 * fb, FLAG.z], wp = [M[0]*lp[0] + M[4]*lp[1] + M[8]*lp[2] + M[12], M[1]*lp[0] + M[5]*lp[1] + M[9]*lp[2] + M[13], M[2]*lp[0] + M[6]*lp[1] + M[10]*lp[2] + M[14]];
      E(wp, 1.2 * (1 - v * 0.5), [3.6 * (1 - v) + 0.4, 1.3 * (1 - v), 0.2], (1 - v) * Math.min(1, fb * 3) * (1 - smooth(39.4, 40.5, t))); } }
  if (t > 39.6 && t < T_BREAK) { const h = smooth(39.6, T_BREAK, t); for (let k = 0; k < 14; k++) { const ph = (t * 1.7 + k / 14) % 1, ang = k * 2.4 + t;
      E([TARGET.x + Math.cos(ang) * 1.4, TARGET.y + 1 + ph * (TARGET.top - TARGET.y) * 1.1, TARGET.z + Math.sin(ang) * 1.4], (1.3 + h) * (1 - ph * 0.5), [3.8, 1.4, 0.25], (1 - ph) * h); }
    puffs([TARGET.x, TARGET.top - 1, TARGET.z], 40.2, t, 10, 777, { col:[0.95, 0.97, 1.0], size:2.0, grow:2, rise:3, life:3, spread:2, alpha:0.4 * h }); }
  if (t >= T_BREAK) { const p = [TARGET.x, TARGET.y + 3, TARGET.z]; fireball(p, T_BREAK, t, 4242, 2.4);
    shatter(V.add(p, [0, 1, 0]), T_BREAK, t, 5151, true); puffs(p, T_BREAK, t, 24, 6161, { col:[0.6, 0.58, 0.56], size:2.8, grow:2.8, rise:1.4, life:5, spread:10, alpha:0.55 }); if (t < T_BREAK + 0.6) shake += 0.9 * (1 - (t - T_BREAK) / 0.6); }
  // spray as the pack breaks the river's surface
  if (t < 6.5) for (let i = 0; i < 60; i++) { const tb = 0.9 + hash1(i) * 2.2, a = t - tb; if (a < 0 || a > 1.3) continue; const c0 = guideAt(tb), j = rnd3(i * 3.3);
    E([c0[0] + j[0] * 9, WATER + a * (9 + j[1] * 4) - a * a * 9, c0[2] + j[2] * 6], 0.7 + a * 1.8, [0.9, 0.95, 1.0], 0.5 * (1 - a / 1.3), SMK(i)); }
  return { hitGlow, shake:Math.min(shake, 0.6), pl };
}

/* =====================================================================================================
   THE CAMERA
   ===================================================================================================== */
// v5: a dragon leaves the average over a second after it dies, instead of popping out of it (the camera jumped at every death)
function packCenter(t){ let s = [0,0,0], wsum = 0; for (const c of CAST) { if (c.born !== undefined) continue; const w = c.death === undefined ? 1 : 1 - smooth(c.death - 0.2, c.death + 1.0, t); if (w <= 0) continue;
  s = V.add(s, V.mul(basePos(c, c.death === undefined ? t : Math.min(t, c.death - 0.01)), w)); wsum += w; } return wsum > 0 ? V.mul(s, 1 / wsum) : basePos(SIEGE, t); }
// a camera spot on clear ground: turn away from the preferred bearing until no tower stands close and none blocks the view
const ALLT = () => [...TOWERS.map((q) => [q.x, q.z]), ...ICE.map((q) => [q.x, q.z])];
function clearOf(x, z, r){ for (const [a, b] of ALLT()) if (Math.hypot(a - x, b - z) < r) return false; return true; }
function sightClear(e, p){ for (let k = 1; k < 12; k++) { const q = V.lerp(e, p, k / 12); for (const [a, b] of ALLT()) if (Math.hypot(a - q[0], b - q[2]) < 2.2 && q[1] < 11) return false; } return true; }
function pickEye(target, pref, dist, height, r){ for (let k = 0; k < 24; k++) { const ang = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 0.26, d = [pref[0] * Math.cos(ang) - pref[2] * Math.sin(ang), 0, pref[0] * Math.sin(ang) + pref[2] * Math.cos(ang)];
    const e = V.add(target, V.mul(d, dist)); e[1] = H(e[0], e[2]) + height; if (clearOf(e[0], e[2], r) && sightClear(e, target)) return e; }
  const e = V.add(target, V.mul(pref, dist)); e[1] = H(e[0], e[2]) + height + 10; return e; }
const SH = (() => {
  const site0 = ICE[0], dir0 = V.norm(V.sub(packCenter(14.5), [site0.x, site0.y, site0.z]).map((v, i) => i === 1 ? 0 : v)), perp0 = V.cross([0,1,0], dir0);
  const e3 = BY.e3, sk = SIEGE_KEYS, dirS = V.norm([sk.atTower[0] - TARGET.x, 0, sk.atTower[2] - TARGET.z]), perpS = V.cross([0,1,0], dirS);
  const eyeFlag = pickEye([FLAG.x, FLAG.y + 6, FLAG.z], V.mul(sk.toward, 1), 15, 6, 6), eyeTower = pickEye([TARGET.x, TARGET.y + 3, TARGET.z], perpS, 24, 9, 6), eyeLow = pickEye([TARGET.x, TARGET.y, TARGET.z], V.mul(perpS, -1), 12, 2.2, 5.5);
  const gH = guideFrame(2.8), eyeH = V.add(guideAt(2.6), V.add(V.mul(gH.F, 17), V.mul(gH.R, 5))); eyeH[1] = WATER + 6.5;
  const eyeA = [1.8, 0, 96]; eyeA[1] = H(eyeA[0], eyeA[2]) + 3.5;   // on the west wall, the pack coming down the lane at us
  return [
    // the hook: out of the river, through the flak, straight at the lens
    { t:0, f:(t) => ({ eye:eyeH, at:V.add(packCenter(t), [0, 1, 0]), fov:40, focus:V.len(V.sub(packCenter(t), eyeH)), aper:0.4 }) },
    // v6: the Marauders march down the lane at us first, then the focus racks up to the pack coming over their heads
    { t:4.4, f:(t) => { const v = MARCH.VAN[2], s = v.s0 + v.v * t, c = MARCH.at(s), van = [c[0], H(c[0], c[1]) + 1.6, c[1]], pc = V.add(packCenter(t), [0, 1, 0]), k = smooth(5.6, 7.6, t);
        const e = LANE_EYE(); return { eye:e, at:V.lerp(V.lerp(van, pc, 0.04), pc, k), fov:36 + 6 * k, focus:V.len(V.sub(van, e)) + (V.len(V.sub(pc, e)) - V.len(V.sub(van, e))) * k, aper:0.7 }; } },
    // the family: the mother, the whelps riding under her, and the Siege Drake keeping station beside her
    { t:8.6, f:(t) => { const m = stateOf(MOTHER, t), e = V.add(m.p, V.add(V.mul(m.F, 15), V.add(V.mul(m.R, -11), [0, -6.5, 0])));   // low, so the whelps under her read against the sky
        return { eye:e, at:V.add(m.p, V.add(V.mul(m.F, 1.5), V.add(V.mul(m.R, 1.5), [0, -1.8, 0]))), fov:40, focus:V.len(V.sub(m.p, e)), aper:0.9 }; } },
    { t:12.0, f:(t) => { const base = [site0.x, site0.y, site0.z], eye = V.add(base, V.add(V.mul(dir0, -9.5), V.add(V.mul(perp0, 3.2), [0, 2.0, 0])));
        return { eye, at:V.add(V.lerp([site0.x, site0.y + 3.2, site0.z], packCenter(t), 0.12 * smooth(12.5, 15.5, t)), [0, 0.5, 0]), fov:62, focus:9.5, aper:1.0 }; } },
    { t:15.5, f:(t) => { const s = stateOf(SIEGE, t); return { eye:V.add(s.p, V.add(V.mul(s.F, -14), V.add(V.mul(s.R, -3), [0, 4, 0]))), at:V.add(s.p, V.add(V.mul(s.F, 30), [0, -3, 0])), fov:56, focus:24, aper:0.35, roll:0.25 }; } },
    { t:18.0, f:(t) => { const pc = packCenter(t), g = guideFrame(20.5); /* one bearing for the whole shot: a 72-unit lever off a turning frame swung the camera */ return { eye:V.add(pc, V.add(V.mul(g.R, 72), V.add(V.mul(g.F, -6), [0, 3, 0]))), at:V.add(pc, [0, -1, 0]), fov:36, focus:72, aper:0.45 }; } },
    // she is frosted, hit, and shatters; the camera stays on her
    { t:23.6, f:(t) => { const tt = Math.min(t, MOTHER.death - 0.02), s = stateOf(MOTHER, tt), p = s.p; return { eye:V.add(p, V.add(V.mul(s.F, 11 + (t - 23.6) * 1.2), V.add(V.mul(s.R, -6.5), [0, -2.2, 0]))), at:V.add(p, [0, 0.6, 0]), fov:50, focus:12, aper:0.9 }; } },
    // her whelps tearing free of her
    { t:26.45, f:(t) => { const p0 = basePos(MOTHER, MOTHER.death), g = guideFrame(MOTHER.death); return { eye:V.add(p0, V.add(V.mul(g.R, -12), V.add(V.mul(g.F, 6), [0, -1, 0]))), at:V.add(p0, [0, 0.5, 0]), fov:50, focus:13, aper:0.9 }; } },
    // and follows her down
    { t:27.3, f:(t) => { const c = MOTHER, fp = basePos(c, Math.min(t, c.crashT)), side = V.cross([0,1,0], c.fallDir);
        /* v6: 15 units back put her tumbling wing through the lens for half a second (an orange smear in v5); hold off past her span */
        /* one bearing for the fall and the landing (a switch at impact swung the camera 123 degrees in a frame), easing in from 24 out to 18 */
        const d = crashCam(), k = smooth(c.crashT - 0.2, c.crashT + 0.5, t), e = V.add(fp, V.add(V.mul(d, 24 - 6 * k), [0, 12 - 4 * k, 0]));
        return { eye:e, at:fp, fov:46, focus:V.len(V.sub(e, fp)), aper:0.8 }; } },
    // he looks down at where she fell
    { t:28.7, f:(t) => { const s = stateOf(SIEGE, t), h = probeAt(SIEGE, t).head; return { eye:V.add(h, V.add(V.mul(s.F, 8), V.add(V.mul(s.R, -6), [0, 1, 0]))), at:h, fov:44, focus:9.5, aper:1.3 }; } },
    { t:30.0, f:(t) => { const s = stateOf(SIEGE, t); return { eye:V.add(s.p, V.add(V.mul(sk.toward, -26), [6, 6, 0])), at:V.add(s.p, [0, 1, 0]), fov:46, focus:27, aper:0.6 }; } },
    { t:34.5, f:(t) => { const s = stateOf(SIEGE, t), e = V.add(s.p, V.add(V.mul(s.F, 15 - (t - 34.5) * 1.5), V.add(V.mul(s.R, 9), [0, -5.5, 0]))); return { eye:e, at:V.add(s.p, V.add(V.mul(s.F, 2.5), [0, 1.5, 0])), fov:50, focus:V.len(V.sub(s.p, e)), aper:0.9 }; } },
    { t:36.4, f:(t) => ({ eye:eyeFlag, at:V.lerp([FLAG.x, FLAG.y + 7, FLAG.z], stateOf(SIEGE, t).p, 0.3), fov:56, focus:V.len(V.sub([FLAG.x, FLAG.y + 7, FLAG.z], eyeFlag)), aper:0.7 }) },
    { t:38.6, f:(t) => { const base = [TARGET.x, TARGET.y + 3, TARGET.z]; return { eye:eyeTower, at:V.lerp(V.add(base, [0, 1, 0]), stateOf(SIEGE, t).p, 0.42), fov:52, focus:V.len(V.sub(base, eyeTower)), aper:0.4 }; } },
    { t:42.3, f:(t) => { const s = stateOf(SIEGE, t); return { eye:eyeLow, at:V.add(s.p, [0, 1, 0]), fov:62, focus:V.len(V.sub(s.p, eyeLow)), aper:0.5 }; } },
    { t:44.4, f:(t) => { const t1 = Math.min(t, T_GATE - 0.05), s0 = stateOf(SIEGE, t1), dF = V.sub(basePos(SIEGE, Math.min(t1 + 0.5, T_GATE - 0.05)), basePos(SIEGE, t1 - 0.5)); dF[1] *= 0.3; const s = { p:s0.p, F:V.norm(dF) }, k = inCaveK(s.p); return { eye:V.add(s.p, V.add(V.mul(s.F, -13 + 4 * k), [0, 3.8 - 1.2 * k, 0])), at:V.add(s.p, V.add(V.mul(s.F, 20), [0, -2, 0])), fov:60, focus:12, aper:0.3, roll:0.3 }; } },
    { t:OUTRO, f:(t) => { const k = smooth(OUTRO, DURATION, t); return { eye:V.lerp([DOOR.x - 46, 38, 36], [DOOR.x - 34, 54, 16], k), at:V.lerp([DOOR.x - 6, 2, 132], [DOOR.x, 0, 118], k), fov:58, focus:80, aper:0.15 }; } },
  ];
})();
// model viewer for design work: ?view=<cast id>:<side|front|top|q|back>[:dist] puts the camera on one dragon (never used by the film)
const VIEW = (Q.get('view') || '').split(':');
function viewCam(t){ const s0 = stateOf(BY[VIEW[0]], t), s = VIEW[3] === 'head' ? Object.assign({}, s0, { p:probeAt(BY[VIEW[0]], t).head }) : s0, d = Number(VIEW[2]) || 24 * s.c.sc / 0.37, k = VIEW[1] || 'side';
  const dir = k === 'front' ? V.add(s.F, V.mul(s.U, 0.12)) : k === 'top' ? V.add(s.U, V.mul(s.F, -0.02)) : k === 'back' ? V.add(V.mul(s.F, -1), V.mul(s.U, 0.3)) : k === 'q' ? V.add(V.add(s.F, s.R), V.mul(s.U, 0.6)) : V.add(s.R, V.mul(s.U, 0.3));
  const eye = V.add(s.p, V.mul(V.norm(dir), d)); return { eye, at:s.p, fov:32, focus:d, aper:0.05, roll:0 }; }
/* v6: after she lands, the Siege Drake hovers over her and the whelps scatter; a fixed offset put his wing through the lens.
   Try twelve bearings around the crash and keep the one whose closest dragon stays furthest away for the rest of the shot. */
let CRASH_CAM = null;
function crashCam(){ if (CRASH_CAM) return CRASH_CAM; const c = MOTHER, side = V.cross([0,1,0], c.fallDir), d0 = V.norm(V.add(V.mul(c.fallDir, -16), V.mul(side, 8)));
  let best = null;
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6, d = [d0[0] * Math.cos(a) - d0[2] * Math.sin(a), 0, d0[0] * Math.sin(a) + d0[2] * Math.cos(a)];
    let m = 1e9;
    for (let t = 27.3; t <= 28.7; t += 0.05) { const kk = smooth(c.crashT - 0.2, c.crashT + 0.5, t), eye = V.add(basePos(c, Math.min(t, c.crashT)), V.add(V.mul(d, 24 - 6 * kk), [0, 12 - 4 * kk, 0]));
      if (eye[1] < H(eye[0], eye[2]) + 1.5) m = Math.min(m, 0);
      for (const o of CAST) { if (o === c) continue; const st = stateOf(o, t); if (!st.visible) continue; m = Math.min(m, V.len(V.sub(st.p, eye)) / (o.sc / 0.37)); } }
    const score = m - 0.8 * Math.min(a, 2 * Math.PI - a); if (!best || score > best.score) best = { score, d }; }
  return (CRASH_CAM = best.d); }
// v6: down in the lane itself, a little above a man's head, looking back up it: from the wall the pillars hid the men
let LANE_EYE_P = null;
function LANE_EYE(){ if (LANE_EYE_P) return LANE_EYE_P; const sE = MARCH.sNear + 10, c = MARCH.at(sE), d = V.sub(MARCH.at(sE + 1), MARCH.at(sE - 1)), l = Math.hypot(d[0], d[1]) || 1, R = [-d[1] / l, 0, d[0] / l];
  const x = c[0], z = c[1]; return (LANE_EYE_P = [x, H(x, z) + 2.9, z]); }
function camAt(t){ if (VIEW[0] && BY[VIEW[0]]) { const c = viewCam(t); return c; } let i = 0; while (i + 1 < SH.length && t >= SH[i+1].t) i++; const c = SH[i].f(t);
    // v5: clear the ground along the shot's own path, eased, not under this frame's eye alone: the stepped terrain dropped the camera metres in a frame
  const t0 = SH[i].t, t1 = i + 1 < SH.length ? SH[i+1].t - 1e-3 : 1e9; let fl = H(c.eye[0], c.eye[2]) + 1.2, sw = 0, sm = 0;
  for (let k = -14; k <= 14; k++) { const tk = clamp(t + k * 0.05, t0, t1), e = k ? SH[i].f(tk).eye : c.eye, w = Math.exp(-(k * k) / (2 * 5.5 * 5.5)); sm += (Math.max(H(e[0], e[2]), WATER) + 2.6) * w; sw += w; }
  c.eye[1] = Math.max(c.eye[1], fl, sm / sw, WATER + 1.5); c.roll = c.roll || 0; return c; }
