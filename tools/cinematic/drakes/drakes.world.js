
/* =====================================================================================================
   THE ICE TOWERS (built mid-film), THE FLAG, AND THE PART-SHADER THAT MOVES AND BREAKS THEM
   ===================================================================================================== */
const PROG_P = {
  parts: program(`in vec3 aP; in vec3 aN; in vec4 aC; in float aK; uniform mat4 uVP; uniform mat4 uParts[12]; uniform float uProg; uniform float uBaseY; out vec3 vWP; out vec3 vN; out vec4 vC;
    void main(){ mat4 M=uParts[int(aK+0.5)]; vec4 w=M*vec4(aP,1.); float k=clamp(uProg,0.002,1.); w.y=uBaseY+(w.y-uBaseY)*k; vWP=w.xyz; vN=mat3(M)*aN; vC=aC; gl_Position=uVP*w; }`, LIT_FS(), ['aP','aN','aC','aK']),
  dparts: program(`in vec3 aP; in vec3 aN; in vec4 aC; in float aK; uniform mat4 uParts[12]; uniform float uProg; uniform float uBaseY;
    void main(){ mat4 M=uParts[int(aK+0.5)]; vec4 w=M*vec4(aP,1.); float k=clamp(uProg,0.002,1.); w.y=uBaseY+(w.y-uBaseY)*k; gl_Position=uLVP*w; }`, `out vec4 o; void main(){o=vec4(1);}`, ['aP','aN','aC','aK']),
  cloth: program(`in vec3 aP; in vec2 aUV; uniform mat4 uVP; out vec3 vWP; out vec2 vUV; void main(){vWP=aP;vUV=aUV;gl_Position=uVP*vec4(aP,1.);}`,
    `in vec3 vWP; in vec2 vUV; out vec4 o; uniform float uBurn; uniform vec3 uCol;
    void main(){ float n=fbm(vUV*vec2(5.,3.))*0.65+(1.-vUV.x)*0.2+(1.-vUV.y)*0.25; float b=uBurn*1.35-0.12;
      if(n<b) discard; float edge=1.-smoothstep(0.,0.07,n-b), ch=1.-smoothstep(0.,0.2,n-b);
      vec3 nn=vec3(0,0,1); float sh=shadowAt(vWP,vec3(0,1,0)); float dif=0.45+0.55*sh;
      vec3 c=uCol*(vec3(0.3,0.33,0.42)+SUNC*dif*0.7)*(0.85+0.15*sin(vUV.x*40.));
      c=mix(c,c*0.12,ch*step(0.001,uBurn)); c+=vec3(1.,0.4,0.06)*edge*6.*step(0.001,uBurn);
      o=vec4(applyFog(c,vWP),1.);}`, ['aP','aUV']),
};
const IDM = () => new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
function iceTowerMesh(q){
  const m = new Mesh(), { x, z } = q, y = q.y, k = q.tier, rot = hash1(q.c * 7 + q.r) * Math.PI, centers = [];
  const stone = [0.52,0.53,0.57,0], stone2 = [0.42,0.43,0.48,0], ice = [0.45,0.78,0.98,3], iceDeep = [0.25,0.55,0.95,3], glow = [0.35,0.75,1.0,5];
  m.part = 0; m.cyl(x, y, z, 1.75, 0.55, 8, stone2, 1.6, rot); centers.push([x, y + 0.3, z]);
  m.part = 1; m.cyl(x, y + 0.55, z, 1.45, 0.35, 8, stone, 1.35, rot); centers.push([x, y + 0.7, z]);
  const bh = 1.4 + k * 0.85, b0 = y + 0.9;
  m.part = 2; m.cyl(x, b0, z, 1.05, bh * 0.5, 6, stone, 0.95, rot); centers.push([x, b0 + bh * 0.25, z]);
  m.part = 3; m.cyl(x, b0 + bh * 0.5, z, 0.95, bh * 0.5, 6, stone, 0.85, rot); centers.push([x, b0 + bh * 0.75, z]);
  m.part = 4; m.cyl(x, b0 + bh, z, 1.2, 0.35, 6, stone2, 1.25, rot); centers.push([x, b0 + bh + 0.2, z]);
  const cy = b0 + bh + 0.35, ch = 1.6 + k * 0.45;
  m.part = 5; m.crystal(x, cy, z, 0.5 + k * 0.04, ch, k >= 4 ? iceDeep : ice, 0, 0, rot); centers.push([x, cy + ch * 0.5, z]);
  for (let i = 0; i < 2 + (k >> 1); i++) { m.part = 6 + i; const a = rot + i * 2.1, l = 0.28; m.crystal(x + Math.cos(a) * 0.55, cy, z + Math.sin(a) * 0.55, 0.25 + 0.05 * k, ch * 0.55, ice, Math.cos(a) * l, Math.sin(a) * l, a); centers.push([x + Math.cos(a) * 0.8, cy + ch * 0.3, z + Math.sin(a) * 0.8]); }
  m.part = 10; m.crystal(x, cy + ch + 1.4, z, 0.22, 0.5, glow, 0, 0, rot); centers.push([x, cy + ch + 1.6, z]);
  q.top = cy + ch + 1.0; q.centers = centers; q.mesh = m.upload(); return q;
}
ICE.forEach(iceTowerMesh);
function buildProg(q, t){ return smooth(q.build, q.build + q.dur, t); }
const T_BREAK = 41.9;
function partsFor(q, t){ const M = new Float32Array(16 * 12); for (let i = 0; i < 12; i++) M.set(IDM(), i * 16);
  if (q === TARGET && t > T_BREAK) { const a = t - T_BREAK;
    q.centers.forEach((c, i) => { const j = rnd3(i * 7.7 + 3), v = V.add(V.mul(V.norm([j[0], 0, j[2]]), 5 + 7 * Math.abs(j[1])), [0, 6 + 8 * hash1(i * 3.1), 0]);
      let p = V.add(c, V.add(V.mul(v, a), [0, -9 * a * a, 0])); const gy = H(p[0], p[2]) + 0.4; let aa = a; if (p[1] < gy) { p[1] = gy; aa = Math.min(a, 0.9); }
      const ang = aa * (3 + 5 * hash1(i)), ax = V.norm(rnd3(i * 2.2 + 1)), cs = Math.cos(ang), sn = Math.sin(ang), [x, y, z] = ax, C1 = 1 - cs;
      const R = [cs + x*x*C1, y*x*C1 + z*sn, z*x*C1 - y*sn, x*y*C1 - z*sn, cs + y*y*C1, z*y*C1 + x*sn, x*z*C1 + y*sn, y*z*C1 - x*sn, cs + z*z*C1];
      const tr = V.sub(p, [R[0]*c[0] + R[3]*c[1] + R[6]*c[2], R[1]*c[0] + R[4]*c[1] + R[7]*c[2], R[2]*c[0] + R[5]*c[1] + R[8]*c[2]]);
      M.set([R[0],R[1],R[2],0, R[3],R[4],R[5],0, R[6],R[7],R[8],0, tr[0],tr[1],tr[2],1], i * 16); }); }
  return M; }
// the middle flag: a pole that falls, and a banner rebuilt each frame so it can wave and burn
const FLAGPOLE = (() => { const m = new Mesh(), x = FLAG.x, z = FLAG.z, y = FLAG.y; m.part = 0; m.cyl(x, y, z, 0.18, 9, 6, [0.26,0.17,0.10,0]); m.ico(x, y + 9.1, z, 0.3, [1.0,0.85,0.5,1]); return m.upload(); })();
const T_FLAG_FALL = 38.1;
function poleMatrix(t){ const M = new Float32Array(16 * 12); for (let i = 0; i < 12; i++) M.set(IDM(), i * 16);
  const a = clamp((t - T_FLAG_FALL) / 0.9, 0, 1), ang = a * a * 1.45; if (ang <= 0) return M;
  const ax = SIEGE_KEYS.side, cs = Math.cos(ang), sn = Math.sin(ang), [x, y, z] = ax, C1 = 1 - cs, c = [FLAG.x, FLAG.y, FLAG.z];
  const R = [cs + x*x*C1, y*x*C1 + z*sn, z*x*C1 - y*sn, x*y*C1 - z*sn, cs + y*y*C1, z*y*C1 + x*sn, x*z*C1 + y*sn, y*z*C1 - x*sn, cs + z*z*C1];
  const tr = V.sub(c, [R[0]*c[0] + R[3]*c[1] + R[6]*c[2], R[1]*c[0] + R[4]*c[1] + R[7]*c[2], R[2]*c[0] + R[5]*c[1] + R[8]*c[2]]);
  M.set([R[0],R[1],R[2],0, R[3],R[4],R[5],0, R[6],R[7],R[8],0, tr[0],tr[1],tr[2],1], 0); return M; }
const BANNER = (() => { const NX = 10, NY = 6, n = NX * NY, P = new Float32Array(n * 3), UV = new Float32Array(n * 2), I = [];
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { UV[(j*NX+i)*2] = i / (NX-1); UV[(j*NX+i)*2+1] = j / (NY-1); if (i < NX-1 && j < NY-1) { const a = j*NX+i; I.push(a, a+1, a+NX+1, a, a+NX+1, a+NX); } }
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao); const pb = buffer(P, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); attrib(0, pb, 3); attrib(1, buffer(UV), 2); buffer(new Uint16Array(I), gl.ELEMENT_ARRAY_BUFFER); gl.bindVertexArray(null);
  return { vao, count:I.length, update(t, M){ for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const u = i / (NX-1), v = j / (NY-1);
      const lx = 0.15 + u * 4.4, ly = 6.0 + v * 2.6 + u * 0.4 * (1 - v), lz = Math.sin(u * 3.8 - t * 5.5) * 0.45 * u + Math.sin(u * 7 - t * 9 + v * 2) * 0.12 * u;
      const lp = [FLAG.x + lx, FLAG.y + ly, FLAG.z + lz], wp = [M[0]*lp[0] + M[4]*lp[1] + M[8]*lp[2] + M[12], M[1]*lp[0] + M[5]*lp[1] + M[9]*lp[2] + M[13], M[2]*lp[0] + M[6]*lp[1] + M[10]*lp[2] + M[14]];
      P.set(wp, (j*NX+i)*3); }
    gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, P); } }; })();
const FLAG_BURN = (t) => smooth(36.6, 38.0, t);

/* =====================================================================================================
   THE FIRE: every shot scheduled once, deterministically
   ===================================================================================================== */
const FIRE_T = TOWERS.filter((t) => t.tier < 6);
const EVENTS = (() => {
  const list = []; let id = 0;
  const pos = (c, t) => basePos(c, t);
  const nearestTower = (arr, p, ok) => { let b = null, bd = 1e9; for (const q of arr) { if (ok && !ok(q)) continue; const d = Math.hypot(q.x - p[0], q.z - p[2]); if (d < bd) { bd = d; b = q; } } return b; };
  const add = (e) => { e.id = id++; e.launch = e.vt - e.flight; list.push(e); };
  // the scripted kills: frost, frost, then fire = SHATTER
  for (const c of CAST) { if (c.death === undefined) continue; const td = c.death;
    for (const dt of [1.5, 0.95, 0.5]) { const p = pos(c, td - dt), q = nearestTower(ICE, p, (q) => buildProg(q, td - dt - 0.5) >= 1); if (q) add({ vt:td - dt, kind:'ice', tw:q, ch:c, miss:0, flight:0.45 }); }
    const p = pos(c, td), q = nearestTower(FIRE_T, p); add({ vt:td, kind:'fire', tw:q, ch:c, miss:0, flight:0.6, kill:true }); }
  // the Siege Drake takes one too, and lives
  for (const dt of [1.4, 0.8]) { const p = pos(SIEGE, 22.6 - dt), q = nearestTower(ICE, p, (q) => buildProg(q, 22.6 - dt - 0.5) >= 1); if (q) add({ vt:22.6 - dt, kind:'ice', tw:q, ch:SIEGE, miss:0, flight:0.45 }); }
  add({ vt:22.6, kind:'fire', tw:nearestTower(FIRE_T, pos(SIEGE, 22.6)), ch:SIEGE, miss:0, flight:0.6, shatter:true });
  // the rest of the fire: every tower in reach, on its own clock
  const next = new Map(); let recent = [];
  for (let t = 1.0; t < 46.5; t += 1/15) {
    recent = recent.filter((x) => t - x < 1); if (recent.length >= 6) continue;
    const alive = ALIVE_AT(t).filter((c) => c.born === undefined || t > c.born + 1.0);
    if (!alive.length) continue;
    for (const q of [...FIRE_T, ...ICE]) {
      const isIce = ICE.includes(q); if (isIce && buildProg(q, t) < 1) continue;
      if ((next.get(q) || 0) > t) continue;
      let best = null, bd = isIce ? 34 : 28;
      for (const c of alive) { const p = pos(c, t + 0.5); const d = Math.hypot(p[0] - q.x, p[1] - (q.top || 6), p[2] - q.z); if (d < bd) { bd = d; best = c; } }
      if (!best) continue;
      const h = hash1(id * 1.37 + t);
      add({ vt:t + (isIce ? 0.45 : 0.6), kind:isIce ? 'ice' : 'fire', tw:q, ch:best, miss:h < 0.42 ? (h < 0.21 ? 1 : -1) : 0, flight:isIce ? 0.45 : 0.6 });
      next.set(q, t + (isIce ? 1.3 : 2.4) + hash1(id * 0.77) * 1.6); recent.push(t); if (recent.length >= 6) break;
    }
  }
  return list.sort((a, b) => a.vt - b.vt);
})();
// how frosted each drake is: every frost bolt that lands adds to it, and it thaws
function frostOf(c, t){ let f = 0; for (const e of EVENTS) { if (e.vt > t) break; if (e.ch === c && e.kind === 'ice' && !e.miss) f += 0.55 * Math.exp(-(t - e.vt) / 4); }
  if (c.death !== undefined && t > c.death) f *= Math.exp(-(t - c.death) * 1.5); if (c === SIEGE && t > 22.6) f *= Math.exp(-(t - 22.6) * 1.2); if (c.death !== undefined && t > c.death - 0.6 && t < c.death) f = Math.max(f, smooth(c.death - 0.6, c.death - 0.1, t)); return clamp(f, 0, 1); }
const SHATTERS = [...CAST.filter((c) => c.death !== undefined).map((c) => ({ t:c.death, c, lethal:true })), { t:22.6, c:SIEGE, lethal:false }];
