
/* =====================================================================================================
   FRAME: shadow map, scene, soft particles, depth of field, bloom, god rays, grade, and K sub-frames
   accumulated for motion blur and antialiasing
   ===================================================================================================== */
const PROG_X = {
  dof: program(FSQ_VS, `uniform sampler2D uScene; uniform highp sampler2D uDepth; uniform vec2 uNF; uniform float uFocus; uniform float uAper; uniform vec2 uPx; in vec2 vUV; out vec4 o;
    float lin(float d){float z=d*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x));}
    float coc(float z){ return clamp(uAper*abs(z-uFocus)/max(z,0.1),0.,1.)*13.; }
    void main(){ float zc=lin(texture(uDepth,vUV).r); float cc=coc(zc); vec3 c0=texture(uScene,vUV).rgb; if(cc<0.7){o=vec4(c0,1.);return;}
      vec3 acc=vec3(0); float ws=0.;
      for(int i=0;i<32;i++){ float a=float(i)*2.39996; float r=sqrt((float(i)+0.5)/32.)*cc; vec2 off=vec2(cos(a),sin(a))*r*uPx;
        float zs=lin(texture(uDepth,vUV+off).r); float cs=coc(zs); float w=zs<zc-0.5 ? clamp(cs/max(r,0.5),0.,1.) : 1.;
        acc+=texture(uScene,vUV+off).rgb*w; ws+=w; }
      o=vec4(acc/max(ws,1e-3),1.); }`),
  final: program(FSQ_VS, `uniform sampler2D uScene; uniform sampler2D uBloom; uniform sampler2D uRays; uniform float uFade; uniform float uWeight; uniform vec4 uFlash; uniform vec4 uHeat; in vec2 vUV; out vec4 o;
    vec3 aces(vec3 x){return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.,1.);}
    void main(){vec2 uv=vUV; if(uHeat.w>0.){ vec2 d=(vUV-uHeat.xy)*vec2(1.78,1.); float f=exp(-dot(d,d)/(uHeat.z*uHeat.z));   // heat shimmer over the breath
        uv+=vec2(sin(vUV.y*95.+uTime*31.)+sin(vUV.y*41.-uTime*17.),cos(vUV.x*83.+uTime*27.))*uHeat.w*f; }
      vec3 c=texture(uScene,uv).rgb;c+=texture(uBloom,uv).rgb*0.34;c+=texture(uRays,vUV).rgb*0.55;
      c=aces(c*1.08);float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.12);
      c=mix(c,c*vec3(1.04,0.99,0.92),smoothstep(0.35,0.9,l))+vec3(0.0,0.012,0.03)*(1.-l);   // warm highlights, cool shadows
      vec2 q=vUV-.5;float vg=dot(q,q);c*=1.-vg*0.85;
      c+=uFlash.rgb*uFlash.a*smoothstep(0.05,0.45,vg)*1.4;
      c+=(fract(sin(dot(gl_FragCoord.xy+uTime*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*0.025;
      o=vec4(c*uFade*uWeight,1.);}`),
  present: program(FSQ_VS, `uniform sampler2D uT; uniform vec4 uWhite; in vec2 vUV; out vec4 o; void main(){ vec3 c=texture(uT,vUV).rgb; o=vec4(mix(c,uWhite.rgb,uWhite.a),1.); }`),
};
let W = 0, Hh = 0, FB = null;
function tex(w, h, fmt, type, filter, internal){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,internal,w,h,0,fmt,type,null);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,filter);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,filter);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t;}
function colorTex(w,h){return FLOAT ? tex(w,h,gl.RGBA,gl.HALF_FLOAT,gl.LINEAR,gl.RGBA16F) : tex(w,h,gl.RGBA,gl.UNSIGNED_BYTE,gl.LINEAR,gl.RGBA8);}
function target(t, depth){const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);if(t)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
  if(depth)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,depth,0);return f;}
const SHADOW = (() => { const t = tex(SHADOW_N, SHADOW_N, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, gl.LINEAR, gl.DEPTH_COMPONENT24);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
  const f = target(null, t); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); return { t, f }; })();
function resize(w, h){
  if (w === W && h === Hh && FB) return; W = w; Hh = h; cv.width = w; cv.height = h;
  const hw = Math.max(1, w>>1), hh = Math.max(1, h>>1), qw = Math.max(1, w>>2), qh = Math.max(1, h>>2);
  const scene = colorTex(w,h), depth = tex(w,h,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,gl.NEAREST,gl.DEPTH_COMPONENT24), dof = colorTex(w,h);
  const accum = FLOAT ? tex(w,h,gl.RGBA,gl.HALF_FLOAT,gl.NEAREST,gl.RGBA16F) : tex(w,h,gl.RGBA,gl.UNSIGNED_BYTE,gl.NEAREST,gl.RGBA8);
  const bright = colorTex(hw,hh), rays = colorTex(hw,hh), b1 = colorTex(qw,qh), b2 = colorTex(qw,qh);
  FB = { scene, depth, dof, accum, bright, rays, b1, b2, hw, hh, qw, qh, fScene:target(scene, depth), fSceneC:target(scene), fDof:target(dof), fAccum:target(accum),
    fBright:target(bright), fRays:target(rays), fB1:target(b1), fB2:target(b2) };
}
const EMPTY = gl.createVertexArray();
function fsq(prog, setup){ gl.useProgram(prog.p); setup(prog.u); gl.bindVertexArray(EMPTY); gl.drawArrays(gl.TRIANGLES,0,3); }
function bindTex(unit, t, loc){ gl.activeTexture(gl.TEXTURE0+unit); gl.bindTexture(gl.TEXTURE_2D,t); gl.uniform1i(loc, unit); }
/* ---------------- the Nano Banana materials: loaded once, bound to units 6-14 for the whole film ---------------- */
let TEX_ON = 0;
const TEX_LIST = [['uScA','scales_albedo.jpg',true],['uScN','scales_normal.jpg',false],['uScH','scales_height.png',false],['uStA','stone_albedo.jpg',true],['uStN','stone_normal.jpg',false],
  ['uClA','cliff_albedo.jpg',true],['uClN','cliff_normal.jpg',false],['uGrA','ground_albedo.jpg',true],['uGrN','ground_normal.jpg',false]];
const TEX_READY = Q.has('notex') ? Promise.resolve() : Promise.all(TEX_LIST.map(([u, f], i) => new Promise((res) => { const im = new Image(); im.onload = () => {
    gl.activeTexture(gl.TEXTURE6 + i); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    const an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8); res(true); };
    im.onerror = () => res(false); im.src = 'tex/' + f; }))).then((ok) => { if (Array.isArray(ok) && ok.every(Boolean)) {
      TEX_ON = 1; for (const P of [PROG, PROG_D, PROG_P]) for (const k in P) { const pr = P[k]; gl.useProgram(pr.p); TEX_LIST.forEach(([u], i) => { if (pr.u[u]) gl.uniform1i(pr.u[u], 6 + i); }); if (pr.u.uTexOn) gl.uniform1f(pr.u.uTexOn, 1); } } });
const SUN = V.norm([-0.80, 0.36, 0.48]);
const NEAR = 0.3, FAR = 4000;
const LVP = (() => { const c = [BW/2, 0, BD/2 + 6], e = V.add(c, V.mul(SUN, 320)); return mat4mul(ortho(-190, 190, -150, 150, 10, 700), lookAt(e, c, [0,1,0])); })();
const IDENT = new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
const EL = Object.fromEntries(['cap','hp','lives','leak','title'].map((k) => [k, document.getElementById(k)]));
const HALTON = [[0.5,0.333],[0.25,0.667],[0.75,0.111],[0.125,0.444],[0.625,0.778],[0.375,0.222],[0.875,0.556],[0.0625,0.889]];

function renderSub(t, jit, weight, first){
  const cam = camAt(t), aspect = W / Hh;
  const states = CAST.map((c) => stateOf(c, t)).filter((s) => s.visible && (!VIEW[0] || s.c.id === VIEW[0] || (VIEW[0] === 'mother' && s.c.born !== undefined && t < s.c.born)));
  const fx = fxFrame(t, cam.eye, states);
  if (fx.shake > 0.01 && t < OUTRO) cam.eye = V.add(cam.eye, V.mul(rnd3(Math.floor(t * 60)), fx.shake));
  const fwd = V.norm(V.sub(cam.at, cam.eye)), rgt = V.norm(V.cross(fwd, [0,1,0]));
  const sR = stateOf(SIEGE, t), up = V.norm(V.add([0,1,0], V.mul(rgt, -cam.roll * V.dot(sR.U, rgt))));
  const view = lookAt(cam.eye, cam.at, up), proj = perspective(cam.fov * Math.PI / 180 * (aspect < 1 ? 1.3 : 1), aspect, NEAR, FAR);
  proj[8] += jit[0] * 2 / W; proj[9] += jit[1] * 2 / Hh;
  const vp = mat4mul(proj, view);
  const portalOpen = smooth(T_GATE - 4, T_GATE, t) + smooth(T_GATE - 0.6, T_GATE, t) * 2;
  /* one point light, portal or breath: hand over through zero intensity so neither the colour nor the position jumps */
  const plw = fx.pl ? fx.pl[2] : 0, plIn = Math.max(0, 2 * plw - 1), plOut = Math.max(0, 1 - 2 * plw);
  const PL = plw >= 0.5 ? fx.pl[0] : PORTAL.center, PLc = plw >= 0.5 ? V.mul(fx.pl[1], plIn * (1.6 + 0.5 * Math.sin(t * 31) + 0.3 * Math.sin(t * 17))) : V.mul([0.45, 1.1, 1.6], plOut * (2.5 + portalOpen * 4));
  const common = (u) => { gl.uniform3fv(u.uSun, SUN); gl.uniform3fv(u.uCam, cam.eye); gl.uniform1f(u.uTime, t); if (u.uVP) gl.uniformMatrix4fv(u.uVP, false, vp);
    if (u.uLVP) gl.uniformMatrix4fv(u.uLVP, false, LVP); if (u.uShadow) { gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, SHADOW.t); gl.uniform1i(u.uShadow, 5); }
    if (u.uPL) { gl.uniform3fv(u.uPL, PL); gl.uniform3fv(u.uPLc, PLc); } if (u.uTint) gl.uniform3f(u.uTint, 0, 0, 0); };
  // pose every dragon once for this instant
  for (const s of states) s.c.mesh.update(s.pose);
  const poleM = poleMatrix(t); BANNER.update(t, poleM); MARCH.update(t);
  // shadow map
  gl.bindFramebuffer(gl.FRAMEBUFFER, SHADOW.f); gl.viewport(0, 0, SHADOW_N, SHADOW_N); gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND);
  gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, null);
  gl.useProgram(PROG.depth.p); gl.uniformMatrix4fv(PROG.depth.u.uLVP, false, LVP); gl.uniformMatrix4fv(PROG.depth.u.uM, false, IDENT);
  gl.bindVertexArray(TERR.vao); gl.drawElements(gl.TRIANGLES, TERR.count, gl.UNSIGNED_INT, 0);
  gl.bindVertexArray(STATIC.vao); gl.drawArrays(gl.TRIANGLES, 0, STATIC.count);
  gl.bindVertexArray(MARCH.vao); gl.drawArrays(gl.TRIANGLES, 0, MARCH.count());
  for (const s of states) { gl.uniformMatrix4fv(PROG.depth.u.uM, false, modelOf(s)); gl.bindVertexArray(s.c.mesh.vao); gl.drawElements(gl.TRIANGLES, s.c.mesh.count, s.c.mesh.itype || gl.UNSIGNED_SHORT, 0); }
  gl.useProgram(PROG_P.dparts.p); gl.uniformMatrix4fv(PROG_P.dparts.u.uLVP, false, LVP);
  for (const q of ICE) { const pr = buildProg(q, t); if (pr <= 0) continue; gl.uniformMatrix4fv(PROG_P.dparts.u.uParts, false, partsFor(q, t)); gl.uniform1f(PROG_P.dparts.u.uProg, pr); gl.uniform1f(PROG_P.dparts.u.uBaseY, q.y);
    gl.bindVertexArray(q.mesh.vao); gl.drawArrays(gl.TRIANGLES, 0, q.mesh.count); }
  gl.uniformMatrix4fv(PROG_P.dparts.u.uParts, false, poleM); gl.uniform1f(PROG_P.dparts.u.uProg, 1); gl.uniform1f(PROG_P.dparts.u.uBaseY, 0); gl.bindVertexArray(FLAGPOLE.vao); gl.drawArrays(gl.TRIANGLES, 0, FLAGPOLE.count);
  // scene
  gl.bindFramebuffer(gl.FRAMEBUFFER, FB.fScene); gl.viewport(0,0,W,Hh);
  gl.disable(gl.DEPTH_TEST); gl.depthMask(false);
  fsq(PROG.sky, (u)=>{ common(u); gl.uniformMatrix4fv(u.uInvVP, false, invert(vp)); });
  gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
  gl.useProgram(PROG.terrain.p); common(PROG.terrain.u); gl.uniform2f(PROG.terrain.u.uBoard, BW, BD); gl.bindVertexArray(TERR.vao); gl.drawElements(gl.TRIANGLES, TERR.count, gl.UNSIGNED_INT, 0);
  gl.disable(gl.CULL_FACE);
  gl.useProgram(PROG.water.p); common(PROG.water.u); gl.uniform3f(PROG.water.u.uSpawn, SPAWN.x, 0, SPAWN.z); gl.uniform1f(PROG.water.u.uRift, smooth(0, 1.5, t) * (1 - smooth(3, 6, t)));
  gl.bindVertexArray(TERR.wvao); gl.drawArrays(gl.TRIANGLES, 0, 6);
  gl.useProgram(PROG.lit.p); common(PROG.lit.u); gl.uniform1f(PROG.lit.u.uStoneOn, TEX_ON); gl.uniformMatrix4fv(PROG.lit.u.uM, false, IDENT); gl.bindVertexArray(STATIC.vao); gl.drawArrays(gl.TRIANGLES, 0, STATIC.count);
  gl.uniform1f(PROG.lit.u.uStoneOn, 0); gl.bindVertexArray(MARCH.vao); gl.drawArrays(gl.TRIANGLES, 0, MARCH.count());   // the Marauders: plain materials, no stone texture
  gl.useProgram(PROG_P.parts.p); common(PROG_P.parts.u); gl.uniform1f(PROG_P.parts.u.uStoneOn, TEX_ON);
  for (const q of ICE) { const pr = buildProg(q, t); if (pr <= 0) continue; gl.uniformMatrix4fv(PROG_P.parts.u.uParts, false, partsFor(q, t)); gl.uniform1f(PROG_P.parts.u.uProg, pr); gl.uniform1f(PROG_P.parts.u.uBaseY, q.y);
    const heat = q === TARGET ? smooth(39.5, T_BREAK, t) * (t < T_BREAK + 0.3 ? 1 : 0) : 0, build = pr < 1 ? 0.6 * (1 - pr) : 0;
    gl.uniform3f(PROG_P.parts.u.uTint, heat * 1.6 + build * 0.2, heat * 0.45 + build * 0.6, heat * 0.06 + build * 1.0); gl.bindVertexArray(q.mesh.vao); gl.drawArrays(gl.TRIANGLES, 0, q.mesh.count); }
  gl.uniform3f(PROG_P.parts.u.uTint, 0, 0, 0); gl.uniformMatrix4fv(PROG_P.parts.u.uParts, false, poleM); gl.uniform1f(PROG_P.parts.u.uProg, 1); gl.uniform1f(PROG_P.parts.u.uBaseY, 0);
  gl.bindVertexArray(FLAGPOLE.vao); gl.drawArrays(gl.TRIANGLES, 0, FLAGPOLE.count);
  gl.useProgram(PROG_P.cloth.p); common(PROG_P.cloth.u); gl.uniform1f(PROG_P.cloth.u.uBurn, FLAG_BURN(t)); gl.uniform3f(PROG_P.cloth.u.uCol, 1.0, 0.78, 0.30);
  gl.bindVertexArray(BANNER.vao); gl.drawElements(gl.TRIANGLES, BANNER.count, gl.UNSIGNED_SHORT, 0);
  let dp = null;
  for (const s of states) { const c = s.c, cf = CFG[c.cfg], hg = fx.hitGlow.get(c) || 0, P = c.mesh.v8 ? PROG_D.drg8 : PROG_D.drg;
    if (P !== dp) { dp = P; gl.useProgram(P.p); common(P.u); } const u = P.u;
    let molten = cf.molten; if (c === SIEGE) { molten = 0.3 + 0.35 * smooth(26.6, 30, t) + 0.55 * smooth(33, 34.6, t) + (breathAt(t) ? 0.3 : 0); }
    gl.uniform1f(u.uBrood,c.born===undefined ? 0 : 1-.65*smooth(27.7,30,t));
    const burn = s.dead ? smooth(c.death, c.death + 1.4, t) : 0;
    gl.uniformMatrix4fv(u.uM, false, modelOf(s)); gl.uniform1f(u.uMolten, molten); gl.uniform1f(u.uFrost, frostOf(c, t)); gl.uniform1f(u.uBurn, burn);
    gl.uniform1f(u.uScaleK, c.mesh.v8 ? c.mesh.c8.scale : cf.scaleK); gl.uniform1f(u.uIsObs, c === SIEGE ? 1 : 0); gl.uniform1f(u.uJaw, s.pose.jaw); { const hk = Math.min(hg, 1.2); gl.uniform3f(u.uTint, hk * 0.9, hk * 0.35, hk * 0.08); }
    if (c.mesh.v8) dragon8Uniforms(u, c.mesh.c8);
    gl.bindVertexArray(c.mesh.vao); gl.drawElements(gl.TRIANGLES, c.mesh.count, c.mesh.itype || gl.UNSIGNED_SHORT, 0); }
  gl.useProgram(PROG.tree.p); common(PROG.tree.u); gl.bindVertexArray(TREES.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, TREES.count, TREES.inst);
  gl.useProgram(PROG.portal.p); common(PROG.portal.u); gl.uniform1f(PROG.portal.u.uOpen, portalOpen * 0.4); gl.bindVertexArray(PORTAL.vao); gl.drawArrays(gl.TRIANGLES, 0, 6);
  // particles, soft against the depth just drawn
  const right = [view[0], view[4], view[8]], upv = [view[1], view[5], view[9]];
  gl.bindFramebuffer(gl.FRAMEBUFFER, FB.fSceneC); gl.disable(gl.DEPTH_TEST); gl.depthMask(false);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const np = FXB.upload();
  if (np) { gl.useProgram(PROG_F.fx.p); common(PROG_F.fx.u); gl.uniform3fv(PROG_F.fx.u.uR, right); gl.uniform3fv(PROG_F.fx.u.uU, upv);
    bindTex(0, FB.depth, PROG_F.fx.u.uDepth); gl.uniform2f(PROG_F.fx.u.uRes, W, Hh); gl.uniform2f(PROG_F.fx.u.uNF, NEAR, FAR);
    gl.bindVertexArray(FXB.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, np); }
  gl.bindFramebuffer(gl.FRAMEBUFFER, FB.fScene); gl.enable(gl.DEPTH_TEST);
  gl.useProgram(PROG.snow.p); common(PROG.snow.u); gl.uniform3fv(PROG.snow.u.uR, right); gl.uniform3fv(PROG.snow.u.uU, upv); gl.bindVertexArray(SNOW.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, SNOW.n);
  gl.disable(gl.BLEND); gl.depthMask(true); gl.disable(gl.DEPTH_TEST);
  // depth of field
  gl.bindFramebuffer(gl.FRAMEBUFFER, FB.fDof); gl.viewport(0,0,W,Hh);
  fsq(PROG_X.dof, (u)=>{ bindTex(0, FB.scene, u.uScene); bindTex(1, FB.depth, u.uDepth); gl.uniform2f(u.uNF, NEAR, FAR); gl.uniform1f(u.uFocus, cam.focus || 30); gl.uniform1f(u.uAper, (cam.aper || 0) * (W / 1280)); gl.uniform2f(u.uPx, 1/W, 1/Hh); });
  // god rays, bloom
  const sp = V.add(cam.eye, V.mul(SUN, 3000)), c4 = [0,1,2,3].map((r)=>vp[r]*sp[0]+vp[4+r]*sp[1]+vp[8+r]*sp[2]+vp[12+r]);
  const ndc = [c4[0]/c4[3], c4[1]/c4[3]], vis = c4[3] > 0 ? 1 - smooth(0.7, 1.6, Math.hypot(ndc[0], ndc[1])) : 0;
  gl.bindFramebuffer(gl.FRAMEBUFFER, FB.fRays); gl.viewport(0,0,FB.hw,FB.hh);
  fsq(PROG.rays, (u)=>{ bindTex(0, FB.dof, u.uScene); bindTex(1, FB.depth, u.uDepth); gl.uniform2f(u.uSunUV, ndc[0]*.5+.5, ndc[1]*.5+.5); gl.uniform1f(u.uVis, vis); });
  gl.bindFramebuffer(gl.FRAMEBUFFER, FB.fBright); gl.viewport(0,0,FB.hw,FB.hh);
  fsq(PROG.bright, (u)=>{ bindTex(0, FB.dof, u.uT); gl.uniform1f(u.uTh, FLOAT ? 1.4 : 0.8); });
  gl.bindFramebuffer(gl.FRAMEBUFFER, FB.fB1); gl.viewport(0,0,FB.qw,FB.qh);
  fsq(PROG.blur, (u)=>{ bindTex(0, FB.bright, u.uT); gl.uniform2f(u.uDir, 1/FB.qw, 0); });
  for (let k=0;k<2;k++){ gl.bindFramebuffer(gl.FRAMEBUFFER, FB.fB2); fsq(PROG.blur, (u)=>{ bindTex(0, FB.b1, u.uT); gl.uniform2f(u.uDir, 0, (1+k)/FB.qh); });
    gl.bindFramebuffer(gl.FRAMEBUFFER, FB.fB1); fsq(PROG.blur, (u)=>{ bindTex(0, FB.b2, u.uT); gl.uniform2f(u.uDir, (1+k)/FB.qw, 0); }); }
  // grade into the accumulator
  gl.bindFramebuffer(gl.FRAMEBUFFER, FB.fAccum); gl.viewport(0,0,W,Hh);
  if (first) { gl.clearColor(0,0,0,1); gl.clear(gl.COLOR_BUFFER_BIT); }
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
  const fade = Math.min(smooth(0, 0.8, t), 1 - smooth(DURATION - 1.2, DURATION, t));
  let hg = 0; fx.hitGlow.forEach((v, c) => { if (c === SIEGE) hg += v; });
  fsq(PROG_X.final, (u)=>{ bindTex(0, FB.dof, u.uScene); bindTex(1, FB.b1, u.uBloom); bindTex(2, FB.rays, u.uRays); gl.uniform1f(u.uTime, t); gl.uniform1f(u.uFade, fade); gl.uniform1f(u.uWeight, weight);
    gl.uniform4f(u.uFlash, 1.0, 0.45, 0.1, t < OUTRO ? Math.min(0.3, hg * 0.2) : 0);
    const br = breathAt(t); let hz = [0, 0, 0.2, 0]; if (br) { const mid = V.lerp(mouthAt(t), br.aim(), 0.55), c4 = [0,1,2,3].map((r) => vp[r]*mid[0] + vp[4+r]*mid[1] + vp[8+r]*mid[2] + vp[12+r]);
      if (c4[3] > 0) hz = [c4[0]/c4[3]*0.5+0.5, c4[1]/c4[3]*0.5+0.5, 0.22, 0.0035 * smooth(br.t0, br.t0 + 0.3, t)]; }
    gl.uniform4f(u.uHeat, hz[0], hz[1], hz[2], hz[3]); });
  gl.disable(gl.BLEND);
  return { cam, vp };
}
function project(vp, p){ const c = [0,1,2,3].map((r) => vp[r]*p[0] + vp[4+r]*p[1] + vp[8+r]*p[2] + vp[12+r]); if (c[3] <= 0) return null; return [(c[0]/c[3]*0.5+0.5) * innerWidth, (1 - (c[1]/c[3]*0.5+0.5)) * innerHeight]; }
function renderAt(t){
  t = Math.max(0, Math.min(DURATION, t));
  const shutter = 0.5 / 30; let last = null;
  // A shutter crossing a cut used to superimpose two unrelated angles.
  const shotStart=SH.reduce((a,s)=>s.t<=t?s.t:a,0), nextCut=SH.find(s=>s.t>t);
  for (let k = 0; k < K_SUB; k++) {
    const tk=clamp(t+((k+.5)/K_SUB-.5)*shutter,shotStart,nextCut ? nextCut.t-1e-6 : DURATION);
    const j = K_SUB > 1 ? [HALTON[k % 8][0] - 0.5, HALTON[k % 8][1] - 0.5] : [0, 0];
    const r = renderSub(tk, j, 1 / K_SUB, k === 0); if (k === K_SUB - 1 || last === null) last = r; }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0,0,W,Hh);
  const flash = .24*smooth(T_GATE-.13,T_GATE+.08,t)*(1-smooth(T_GATE+.08,OUTRO,t));
  fsq(PROG_X.present, (u)=>{ bindTex(0, FB.accum, u.uT); gl.uniform4f(u.uWhite, 0.86, 0.95, 1.0, flash); });
  // overlays
  const vp = last.vp;
  const cap = CAPS.find(([a, b]) => t >= a && t <= b); EL.cap.textContent = cap ? cap[2] : ''; EL.cap.style.opacity = cap ? (smooth(cap[0], cap[0] + 0.4, t) * (1 - smooth(cap[1] - 0.4, cap[1], t))).toFixed(3) : 0;
  let li = 0; for (const L of LABS) { if (t < L.t0 || t > L.t1) continue; const s = project(vp, L.at(t)); if (!s) continue; if (L.split) { s[0]=innerWidth*.5; s[1]=innerHeight*.85; }
    if (s[0]<.06*innerWidth || s[0]>.94*innerWidth) continue;
    const el = labEl(li++);
    el.innerHTML = L.text + (L.sub ? `<small>${L.sub}</small>` : ''); el.style.color = L.col; el.style.left = s[0] + 'px'; el.style.top = (s[1] - (L.split ? 0 : .035*innerHeight*smooth(L.t0, L.t0 + 0.4, t))) + 'px';
    el.style.opacity = (smooth(L.t0, L.t0 + 0.15, t) * (1 - smooth(L.t1 - 0.4, L.t1, t))).toFixed(3); el.style.transform = `translate(-50%,-50%) scale(${(1.35 - 0.35 * smooth(L.t0, L.t0 + 0.25, t)).toFixed(3)})`; }
  for (let i = li; i < labEls.length; i++) labEls[i].style.opacity = 0;
  const hpOn = t > 39.4 && t < T_BREAK + 0.3, hs = hpOn ? project(vp, [TARGET.x, TARGET.top + 2.2, TARGET.z]) : null;
  EL.hp.style.opacity = hs ? (smooth(39.4, 39.7, t) * (1 - smooth(T_BREAK, T_BREAK + 0.3, t))).toFixed(3) : 0;
  if (hs) { EL.hp.style.left = hs[0] + 'px'; EL.hp.style.top = hs[1] + 'px'; EL.hp.firstChild.style.width = (100 * (1 - smooth(39.4, T_BREAK, t))).toFixed(1) + '%'; }
  EL.lives.style.opacity = (smooth(45.4,46,t) * (1 - smooth(OUTRO + 4, OUTRO + 4.6, t))).toFixed(3);
  const leaked = t>=T_GATE;
  const pulse=smooth(T_GATE,T_GATE+.1,t)*(1-smooth(T_GATE+.1,T_GATE+.55,t));
  EL.lives.style.transform='scale('+(1+.28*pulse)+')'; EL.lives.textContent = leaked ? '♥ 24' : '♥ 25'; EL.lives.classList.toggle('hit', leaked && t < OUTRO + 2.2);
  EL.leak.style.opacity = (smooth(OUTRO + 0.2, OUTRO + 0.6, t) * (1 - smooth(OUTRO + 2.8, OUTRO + 3.4, t))).toFixed(3);
  EL.leak.style.transform = `scale(${(1.25 - 0.25 * smooth(OUTRO + 0.2, OUTRO + 0.8, t)).toFixed(3)})`;
  EL.title.style.opacity = (smooth(OUTRO + 3.4, OUTRO + 4.4, t) * (1 - smooth(DURATION - 1.2, DURATION, t))).toFixed(3);
}
window.renderAt = renderAt;
window.STORY = { shots:EVENTS.map((e) => [+e.launch.toFixed(3), +e.vt.toFixed(3), e.kind === 'ice' ? 0 : 1, e.miss, e.ch === SIEGE ? 1 : 0]),
  shatters:SHATTERS.map((s) => [s.t, s.lethal ? 1 : 0]), crashes:CAST.filter((c) => c.crashT).map((c) => [+c.death.toFixed(3), +c.crashT.toFixed(3), c.sc]),
  split:MOTHER.death, breath:BREATH.map((b) => [b.t0, b.t1]), roars:ROARS, towerBreak:T_BREAK, flagFall:T_FLAG_FALL, builds:ICE.map((q) => [q.build, q.build + q.dur]), gate:T_GATE, outro:OUTRO, duration:DURATION, eyes:EYE_SHOTS };
window.TIMES = { DURATION, OUTRO, T_GATE, EYE_SHOTS, ice:ICE.length, events:EVENTS.length, crash:CAST.filter((c) => c.crashT).map((c) => [c.id, +c.crashT.toFixed(2)]) };
function fit(){ const dpr = Math.min(window.devicePixelRatio || 1, SMALL ? 1.5 : 1.75);
  if (CAPTURE) resize(Number(Q.get('w')) || 1280, Number(Q.get('h')) || 720); else resize(Math.round(innerWidth*dpr), Math.round(innerHeight*dpr)); }
fit(); window.addEventListener('resize', fit);
if (!CAPTURE) { let start = performance.now(); document.getElementById('again').addEventListener('click', () => { start = performance.now(); });
  const loop = (now) => { renderAt(((now - start) / 1000) % DURATION); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
else { TEX_READY.then(() => { window.__ready = true; }); }
</script>
</body>
</html>
