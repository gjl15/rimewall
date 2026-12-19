
/* =====================================================================================================
   THE CAST
   ===================================================================================================== */
const CAST = [
  // a wide V, spaced for real wingspans (an Elder spans ~15 units, the Siege Drake ~29)
  { id:'mother', cfg:'mother', sc:0.6, form:[0, 0.5, 21], death:26.4, split:true, ph:0.3, fly:{ f:0.46, n:3, g:2.6, up:0.78, dn:-0.5 } },
  { id:'e1', cfg:'elder', sc:0.48, form:[-16, 1.2, 10], death:20.2, ph:1.1, fly:{ f:0.52, n:3, g:2.2, up:0.76, dn:-0.48 } },
  { id:'e2', cfg:'elder', sc:0.48, form:[36, 2.5, 3], death:21.6, ph:2.0, fly:{ f:0.5, n:3, g:2.4, up:0.76, dn:-0.48 } },
  { id:'e3', cfg:'elder', sc:0.48, form:[-30, -1.5, -3], death:23.0, ph:2.7, fly:{ f:0.54, n:3, g:2.0, up:0.76, dn:-0.48 } },
  { id:'e4', cfg:'elder', sc:0.48, form:[3, -2.5, -8], death:24.3, ph:3.6, fly:{ f:0.51, n:3, g:2.3, up:0.76, dn:-0.48 } },
  { id:'siege', cfg:'siege', sc:0.8, form:[20, 4.5, 14], ph:0, fly:{ f:0.34, n:2, g:3.2, up:0.82, dn:-0.52 } },
];
const WSLOT = [[-11, 1.5, -4], [11, 2.2, -3], [-6, -2.2, -12], [6, -1.6, -11]];
for (let i = 0; i < 4; i++) CAST.push({ id:'w' + i, cfg:'whelp', sc:0.24, born:26.4, slot:WSLOT[i], ph:i * 1.7 + 0.4, wi:i, fly:{ f:1.2, n:4, g:1.1, up:0.75, dn:-0.5 } });
/* ---------------- how they fly ----------------
   A slow, full downstroke (58% of the beat, wings spread and cupped against the air), then a quicker
   upstroke with the wrist and elbow folded and the span drawn in. A few beats, then a glide on held wings.
   The body lifts on each downstroke and settles on the upstroke. */
function wingbeatRaw(c, t, hover){
  const F = c.fly, ease = (x) => x * x * (3 - 2 * x);
  const f = hover ? 0.5 : F.f, n = hover ? 1e9 : F.n, g = hover ? 0 : F.g, up = hover ? 0.9 : F.up, dn = hover ? -0.62 : F.dn;
  const cyc = n / f + g, tau = ((t + c.ph * 1.7) % cyc + cyc) % cyc, flapping = tau < n / f;
  const u = (tau * f) % 1, D0 = 0.65, down = u < D0;   // a heavy animal: a long power stroke, a quick recovery
  const pm = down ? 0.5 * u / D0 : 0.5 + 0.5 * (u - D0) / (1 - D0), sw = Math.sin(2 * Math.PI * pm);
  const load = Math.max(0, sw), rec = Math.max(0, -sw);   // 0 at both turnarounds, so nothing snaps
  const flap = down ? up + (dn - up) * ease(u / D0) : dn + (up - dn) * ease((u - D0) / (1 - D0));
  const fold = 0.04 + 0.5 * rec, billow = -0.9 * load + 0.35 * rec, curl = 0.05 + 0.32 * load - 0.25 * rec;
  const bob = -Math.cos(2 * Math.PI * pm), pitch = 0.1 * load - 0.04 * rec;   // v6: pitch counter-motion about +6 / -2 degrees   // lifted by each downstroke, sinking on the recovery
  // into and out of the glide: settle the wings on a shallow dihedral, the tips lifted
  const gl = hover ? 0 : (flapping ? (tau > n / f - 0.6 ? smooth(n / f - 0.6, n / f, tau) : (tau < 0.6 ? 1 - smooth(0, 0.6, tau) : 0)) : 1);
  const G = { flap:0.2 + 0.03 * Math.sin(t * 1.3 + c.ph), fold:0.07, billow:-0.4, curl:0.15, bob:0, pitch:0 };
  const L = (a, b) => a + (b - a) * gl;
  return { flap:L(flap, G.flap), fold:L(fold, G.fold), billow:L(billow, G.billow), curl:L(curl, G.curl), bob:L(bob, G.bob), pitch:L(pitch, G.pitch) };
}
// hovering blends in over time instead of switching: a switch jumped the wing phase and the body by metres in one frame
function wingbeat(c, t, hover){ if (hover <= 0) return wingbeatRaw(c, t, false); if (hover >= 1) return wingbeatRaw(c, t, true);
  const a = wingbeatRaw(c, t, false), b = wingbeatRaw(c, t, true), o = {}; for (const k in a) o[k] = a[k] + (b[k] - a[k]) * hover; return o; }
CAST.forEach((c) => { c.mesh = MESH8 ? makeDragon8(CFG[c.cfg], c.cfg) : makeDragon(CFG[c.cfg]); });
const BY = Object.fromEntries(CAST.map((c) => [c.id, c]));
const MOTHER = BY.mother, SIEGE = BY.siege;
// The river also runs beneath the door's x coordinate. Only fold on the way out.
function inCaveK(p,t){ return t>44 ? smooth(108,76,p[2]) : 0; }
function formPos(c,t){
  const g=guideFrame(t);
  if (c===SIEGE && t>=SCRIPT_START_EXIT) {
    // Come off the destroyed tower on axis and lead the last pair through the portal.
    const k=smooth(44,47,t), a=Math.max(0,t-T_GATE);
    return [DOOR.x,g.p[1]+2*(1-k),g.p[2]-k*5-a*21];
  }
  // Keep him beyond the falling mother, braking into the look down. The
  // old outside slot cut right across the lens as the spiral tightened.
  if (c===SIEGE && t>25.4) {
    const a=t-26.4;
    const p=[FLAG.x+34-2*a,FLAG.y+17-.55*a,FLAG.z-2+4.2*a];
    return V.lerp(formation(c,t,g),p,smooth(25.4,27,t));
  }
  return formation(c,t,g);
}
function formation(c,t,g){
  const f=c.form;
  const river=1-smooth(2.6,4.4,t), coil=smooth(6,9,t);
  const width=1-.67*river-.5*coil, length=1-.54*coil;
  const side=f[0]*width+0.6*Math.sin(t*.9+c.ph)-(c.split ? 3.6*smooth(21,24,t) : 0);
  const lift=f[1]+.5*Math.sin(t*1.3+c.ph*2);
  return V.add(g.p,V.add(V.mul(g.R,side),V.add([0,lift,0],V.mul(g.F,f[2]*length))));
}
const SCRIPT_START_EXIT=43;

/* ---------------- the Siege Drake's business at the flag ---------------- */
const SIEGE_KEYS = (() => {
  const g = guideFrame(29.5), toward = V.norm([FLAG.x - g.p[0], 0, FLAG.z - g.p[2]]), side = V.norm(V.cross([0,1,0], toward));
  const hoverA = V.add([FLAG.x, FLAG.y, FLAG.z], V.add(V.mul(toward, -21), [0, 19, 0]));
  const atFlag = V.add([FLAG.x, FLAG.y, FLAG.z], V.add(V.mul(toward, -16), V.add(V.mul(side, 8), [0, 12, 0])));
  const tgt = [TARGET.x, TARGET.y + 3, TARGET.z], away = V.norm([atFlag[0] - tgt[0], 0, atFlag[2] - tgt[2]]);
  const atTower = V.add(tgt, V.add(V.mul(away, 17), [0, 10, 0]));
  const flagTop = [FLAG.x, FLAG.y + 7.5, FLAG.z];
  return { hoverA, atFlag, atTower, flagTop, tgt, toward, side, keys:[
    [30.0, null, null], [32.6, hoverA, flagTop], [34.4, V.add(hoverA, [0, 1.4, 0]), flagTop], [35.7, V.add(hoverA, [0, 3.2, 0]), V.add(flagTop, [0, 30, 0])],
    [36.7, atFlag, flagTop], [38.2, V.add(atFlag, [0, 0.8, 0]), flagTop], [39.4, atTower, tgt], [41.9, V.add(atTower, [0, 0.8, 0]), tgt],
    [43.0, V.add(atTower, [0, 3.5, 0]), V.add(tgt, [0, 40, 0])], [44.6, null, null] ] };
})();
const BREATH = [ { t0:36.35, t1:38.15, aim:() => SIEGE_KEYS.flagTop, kind:'flag' }, { t0:39.35, t1:41.9, aim:() => SIEGE_KEYS.tgt, kind:'tower' } ];
const ROARS = [[34.7, 35.9], [42.0, 43.1]];
function breathAt(t){ return BREATH.find((b) => t >= b.t0 && t <= b.t1) || null; }
function siegeScripted(t){ const K = SIEGE_KEYS.keys; const pos = (k) => k[1] || formPos(SIEGE, k[0]);
  let i = 0; while (i < K.length - 2 && t > K[i+1][0]) i++;
  const a = K[i], b = K[i+1], u = smooth(0, 1, (t - a[0]) / (b[0] - a[0]));
  const p = V.lerp(pos(a), pos(b), u);
  const la = a[2] || V.add(pos(a), V.mul(guideFrame(t).F, 20)), lb = b[2] || V.add(pos(b), V.mul(guideFrame(t).F, 20));
  return { p, look:V.lerp(la, lb, u) }; }
const SCRIPT = [30.0, 44.6];

/* ---------------- deaths: the fall, precomputed ---------------- */
function aliveFormState(c, t){ const p = formPos(c, t), h = 1/30, pa = formPos(c, t - h), pb = formPos(c, t + h);
  return { p, v:V.mul(V.sub(pb, pa), 1 / (2 * h)) }; }
CAST.forEach((c) => { if (c.death === undefined) return;
  const s = aliveFormState(c, c.death); let p = s.p.slice(), v = V.add(V.mul(s.v, 0.55), [0, 3.5, 0]); const dt = 1/120; let a = 0; const path = [];
  while (a < 6) { path.push([a, p.slice()]); v[1] -= 15 * dt; p = V.add(p, V.mul(v, dt)); a += dt; if (p[1] <= H(p[0], p[2]) + 1.0 * c.sc / 0.37) break; }
  c.fall = path; c.crashT = c.death + a; c.crashP = p; c.fallDir = V.norm([v[0], 0, v[2]]); });
function fallPos(c, t){ const a = t - c.death, f = c.fall; const i = Math.min(f.length - 1, Math.max(0, Math.floor(a * 120))); return f[i][1]; }

/* ---------------- each character's state at a moment ---------------- */
function basePos(c, t){
  if (c.death !== undefined && t >= c.death) return fallPos(c, t);
  if (c === SIEGE && t >= SCRIPT[0] && t <= SCRIPT[1]) return siegeScripted(t).p;
  if (c.born !== undefined) {
    if (t < c.born) { const m = pouchFrame(t); return V.add(m.p, V.add(V.mul(m.R, (c.wi - 1.5) * 0.75), V.add(V.mul(m.U, -2.75 + 0.1 * Math.sin(t * 3 + c.wi)), V.mul(m.F, 1.4 + 0.3 * (c.wi % 2))))); }
    const a=t-c.born, start=aliveFormState(MOTHER,c.born);
    // Separate first across the frame, then gain height as the mother falls.
    // Each starts at its own seat instead of popping to the centre of her body.
    const seat=basePos(c,c.born-1e-5), side=c.wi-1.5;
    const spread=[side*5, (c.wi%2 ? 6.2 : 2.2)+Math.abs(side), side*.9];
    const fan=1-Math.pow(1-clamp(a/.95,0,1),3);
    const burst=V.add(seat,V.add(V.mul(start.v,.45*a),V.mul(spread,fan)));
    const sp=basePos(SIEGE,t), sf=guideFrame(t), cave=inCaveK(sp,t), k=1-.61*cave;
    const tail=c.slot[2]*(1-.51*cave);
    let slot=V.add(sp,V.add(V.mul(sf.R,c.slot[0]*k),V.add([0,c.slot[1]*k+.6*Math.sin(t*2.1+c.ph),0],V.mul(sf.F,tail))));
    if (t>30 && t<45.6) {
      const ang=t*.9+c.wi*Math.PI/2;
      const orbit=V.add(sp,[Math.cos(ang)*15,8+Math.sin(t*1.7+c.wi)*1.5,Math.sin(ang)*15]);
      slot=V.lerp(slot,orbit,smooth(30,32.5,t)*(1-smooth(43,45.6,t)));
    }
    return V.lerp(burst,slot,smooth(.85,3.2,a));
  }
  return formPos(c, t);
}
function pouchFrame(t){ const p = formPos(MOTHER, t), h = 1/30, v = V.sub(formPos(MOTHER, t + h), formPos(MOTHER, t - h)); const F = V.norm(v), R = V.norm(V.cross([0,1,0], F));
  const s = MOTHER.sc / 0.46; return { p, F, R, U:V.cross(F, R), s }; }
function stateOf(c, t){
  const visible = true;
  if (c.born !== undefined && t < c.born) {   // riding in the pouch: tucked wings, looking out
    const m = pouchFrame(t), p = basePos(c, t), pose = defaultPose(); pose.t = t + c.ph; pose.flap = 0.35; pose.fold = 0.9; pose.curl = 0.4; pose.und = 0.5;
    pose.pitch = 0.25 + 0.15 * Math.sin(t * 1.7 + c.wi); pose.yaw = 0.35 * Math.sin(t * 0.9 + c.wi * 2);
    return { c, p, F:m.F, R:m.R, U:m.U, pose, visible:true, dead:false, crashed:false, bob:0, scale:0.17 }; }
  const dead = c.death !== undefined && t >= c.death, crashed = dead && t >= c.crashT;
  const p = basePos(c, t), h = 1/30;
  let F, R, U, bank = 0;
  const scripted = c === SIEGE && t >= SCRIPT[0] && t <= SCRIPT[1];
  if (dead) {
    const a = Math.min(t, c.crashT) - c.death, roll = a * 3.2 * (c.wi === undefined ? 1 : 1);
    let v = crashed ? c.fallDir : V.sub(fallPos(c, Math.min(t, c.crashT - 0.01) + h), fallPos(c, Math.min(t, c.crashT - 0.01) - h));
    F = V.norm(crashed ? c.fallDir : V.lerp(c.fallDir, V.norm(v), 0.6)); R = V.norm(V.cross([0,1,0], F)); U = V.cross(F, R);
    const rr = crashed ? 1.35 : roll; [R, U] = [V.add(V.mul(R, Math.cos(rr)), V.mul(U, Math.sin(rr))), V.add(V.mul(U, Math.cos(rr)), V.mul(R, -Math.sin(rr)))];
  } else {
    const pa = basePos(c, t - h), pb = basePos(c, t + h); let v = V.sub(basePos(c, t + 0.1), basePos(c, t - 0.1));
    if (scripted) { const s = siegeScripted(t), d = V.sub(s.look, p); d[1] = 0; F = V.len(v) > 0.4 ? V.norm(V.lerp(V.norm([v[0], 0, v[2]]), V.norm(d), 0.75)) : V.norm(d); }
    else F = V.norm(V.len(v) > 1e-4 ? v : guideFrame(t).F);
    R = V.norm(V.cross([0,1,0], F)); U = V.cross(F, R);
    const H2 = 0.3, acc = V.mul(V.sub(V.add(basePos(c, t - H2), basePos(c, t + H2)), V.mul(p, 2)), 1 / (H2 * H2));   // banking from the turn over 0.6 s, not frame noise
    bank = clamp(-V.dot(acc, R) * 0.03, -0.9, 0.9); const cb = Math.cos(bank), sb = Math.sin(bank);
    [R, U] = [V.add(V.mul(R, cb), V.mul(U, sb)), V.add(V.mul(U, cb), V.mul(R, -sb))];
    if (scripted) { const hp = 0.32 * smooth(SCRIPT[0], SCRIPT[0] + 2, t) * (1 - smooth(SCRIPT[1] - 1.2, SCRIPT[1], t)); [F, U] = [V.add(V.mul(F, Math.cos(hp)), V.mul(U, Math.sin(hp))), V.add(V.mul(U, Math.cos(hp)), V.mul(F, -Math.sin(hp)))]; }
  }
  // the pose
  const pose = defaultPose(); pose.t = t + c.ph;
  const hover = scripted ? smooth(SCRIPT[0], SCRIPT[0] + 2, t) * (1 - smooth(SCRIPT[1] - 1, SCRIPT[1], t)) : 0;
  const wb = wingbeat(c, t, hover);
  pose.flap = wb.flap; pose.billow = wb.billow; pose.curl = wb.curl; const bobAmt = wb.bob * 0.95 * c.sc / 0.37, pitchAmt = wb.pitch;
  // v6 (benchmark): the hand lags the shoulder and the fingers lag the hand, each swinging further; the tail answers the heave late; the neck keeps the head steady
  { const lag = 0.06 / c.fly.f, w2 = wingbeat(c, t - lag, hover), w3 = wingbeat(c, t - 2 * lag, hover);
    pose.flap2 = w2.flap * 1.3; pose.flap3 = w3.flap * 1.6;
    pose.tb1 = wingbeat(c, t - 0.2, hover).bob; pose.tb2 = wingbeat(c, t - 0.45, hover).bob;
    pose.hs = -(wb.bob * 0.95 / 0.37) * 0.6 - pitchAmt * 20 * 0.7; }
  pose.dangle = hover; pose.pouch = c.split ? (t < c.death ? 1 : 0) : 0;
  const cave = inCaveK(p,t); pose.fold = clamp(cave * 1.1 - 0.1, 0, 0.92); if (pose.fold > 0) for (const k of ['flap', 'flap2', 'flap3']) { pose[k] *= 1 - pose.fold * 0.8; pose[k] += pose.fold * 0.25; }
  if (dead) { const a = t - c.death; pose.flap = crashed ? -0.15 : 0.9 + 0.2 * Math.sin(t * 9); pose.curl = 0.7; pose.limp = Math.min(1, a * 2); pose.jaw = 0.5; pose.und = 0.3; pose.fold = crashed ? 0.35 : 0.1; pose.billow = 0.5; pose.flap2 = pose.flap3 = pose.flap; pose.hs = pose.tb1 = pose.tb2 = 0; }
  // where he looks, and the jaw
  let look = null;
  if (scripted) look = siegeScripted(t).look;
  else if (c === SIEGE) { if (t >= MOTHER.death - 0.4 && t < 31) look = t < MOTHER.crashT ? basePos(MOTHER, t) : MOTHER.crashP; else { const dying = CAST.find((o) => o.death !== undefined && t >= o.death - 0.3 && t < o.death + 1.6); if (dying) look = basePos(dying, t); } }
  if (look && !dead) { const d = V.norm(V.sub(look, p)); pose.yaw = clamp(Math.atan2(V.dot(d, R), V.dot(d, F)), -0.9, 0.9) * 0.9; pose.pitch = clamp(Math.asin(clamp(V.dot(d, U), -1, 1)), -0.7, 0.8) * 0.8; }
  if (c === SIEGE) { for (const [a, b] of ROARS) if (t > a && t < b) { pose.jaw = Math.max(pose.jaw, Math.sin(Math.PI * (t - a) / (b - a)) * 0.6); pose.pitch += 0.45 * Math.sin(Math.PI * (t - a) / (b - a)); }
    const br = breathAt(t); if (br) pose.jaw = Math.max(pose.jaw, 0.75 * smooth(br.t0 - 0.2, br.t0 + 0.1, t)); }
  if (POSE_OVR && POSE_OVR.id === c.id) for (const k in POSE_OVR) if (k !== 'id') pose[k] = POSE_OVR[k];
  let bob = 0; if (!dead) { bob = bobAmt; const cp = Math.cos(pitchAmt), sp2 = Math.sin(pitchAmt); [F, U] = [V.add(V.mul(F, cp), V.mul(U, sp2)), V.add(V.mul(U, cp), V.mul(F, -sp2))]; }
  return { c, p, F, R, U, pose, visible, dead, crashed, bob, t };
}
function modelOf(st){ const s = st.scale || (st.c.born !== undefined ? st.c.sc * (0.55 + 0.45 * smooth(st.c.born, st.c.born + 0.8, st.t || 0)) : st.c.sc), b = st.bob || 0; return new Float32Array([st.R[0]*s,st.R[1]*s,st.R[2]*s,0, st.U[0]*s,st.U[1]*s,st.U[2]*s,0, st.F[0]*s,st.F[1]*s,st.F[2]*s,0, st.p[0],st.p[1] + b,st.p[2],1]); }
function toWorld(st, l){ const s = st.c.sc; return V.add(V.add(st.p,[0,st.bob,0]), V.add(V.mul(st.R, l[0] * s), V.add(V.mul(st.U, l[1] * s), V.mul(st.F, l[2] * s)))); }
function probeAt(c, t){ const st = stateOf(c, t), o = c.mesh.probe(st.pose); return { mouth:toWorld(st, o.mouth), head:toWorld(st, o.head), chest:toWorld(st, o.chest) }; }
const MOUTH = (() => { const t0 = 34.4, t1 = 43.2, n = Math.ceil((t1 - t0) * 160) + 1, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const m = probeAt(SIEGE, t0 + i / 160).mouth; a[i*3] = m[0]; a[i*3+1] = m[1]; a[i*3+2] = m[2]; } return { t0, n, a }; })();
function mouthAt(t){ const f = clamp((t - MOUTH.t0) * 160, 0, MOUTH.n - 1.001), i = Math.floor(f), u = f - i, a = MOUTH.a;
  return [a[i*3] + (a[i*3+3]-a[i*3])*u, a[i*3+1] + (a[i*3+4]-a[i*3+1])*u, a[i*3+2] + (a[i*3+5]-a[i*3+2])*u]; }
const ALIVE_AT = (t) => CAST.filter((c) => !(c.born !== undefined && t < c.born) && !(c.death !== undefined && t >= c.death));
