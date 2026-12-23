// Film v9, step 3: the path-traced frame gets its fire, smoke, snow, bloom, sun rays, grade and the game's labels.
//   node comp.js <page.html> <frames dir (.npy)> <outdir> <frame,frame|a-b>
// The page still draws its own scene, but only for depth: particles sit behind and in front of the right things.
const fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const [SRC, IN, OUT, LIST] = process.argv.slice(2); const W = 1280, H = 720, K = +(process.env.K || 4); const TEX = path.join(path.dirname(path.resolve(SRC)), 'tex');
const inPage = (CADSET) => {
  const HP = 'precision highp float;';
  const put = program(FSQ_VS, `uniform sampler2D uT; in vec2 vUV; out vec4 o; void main(){ o=vec4(texture(uT,vec2(vUV.x,1.-vUV.y)).rgb*1.18,1.); }`);
  // particles again, now with lens blur of their own, and fire that licks instead of glowing balls
  const fx9 = program(`in vec2 aQ; in vec4 aI; in vec4 aC; in float aK; uniform mat4 uVP; uniform vec3 uR; uniform vec3 uU; uniform vec3 uF; uniform vec3 uLens; out vec2 vUV; out vec4 vC; out float vK; out float vB;
    void main(){ float a=fract(aK)*6.283; vec2 q=vec2(aQ.x*cos(a)-aQ.y*sin(a),aQ.x*sin(a)+aQ.y*cos(a)); float z=dot(aI.xyz-uCam,uF); float coc=min(uLens.x*abs(z-uLens.y)/uLens.y,z*.06); float s=sqrt(aI.w*aI.w+coc*coc); vB=coc/max(s,1e-3);
      vec3 wp=aI.xyz+(uR*q.x+uU*q.y)*s; vUV=aQ; vC=vec4(aC.rgb,aC.a*pow(aI.w/s,aK>=1.?1.:1.6)); vK=aK; gl_Position=uVP*vec4(wp,1.); }`,
    `in vec2 vUV; in vec4 vC; in float vK; in float vB; out vec4 o; uniform highp sampler2D uDepth; uniform vec2 uRes; uniform vec2 uNF; float lin(float d){float z=d*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x));}
    void main(){ float r=length(vUV); if(r>1.)discard; float sd=lin(texture(uDepth,gl_FragCoord.xy/uRes).r), fd=lin(gl_FragCoord.z); float soft=clamp((sd-fd)/1.8,0.,1.); soft*=soft*smoothstep(1.5,7.,fd); if(soft<=0.)discard;
      if(vK>=1.){ vec2 q=vUV*1.5+fract(vK)*37.; float n=fbm(q+fbm(q*1.7+uTime*.35)*.9); float a=smoothstep(1.,0.1,r+(0.5-n)*1.25); float n2=fbm(q+vec2(.22,-.22)); float lit=clamp(.55+(n-n2)*3.2+vUV.y*.25,.12,1.25); a*=vC.a*soft; o=vec4(vC.rgb*(vec3(.36,.42,.55)+vec3(1.05,.82,.6)*lit)*a,a); }
      else if(vK<0.){ vec2 q=vUV*1.15+fract(vK*7.3)*53.; float n=fbm(q*1.3+fbm(q*2.1-uTime*1.6)*1.3); float a=smoothstep(1.,.05,r+(.5-n)*1.5); a*=a*vC.a*mix(1.,soft,.8); o=vec4(vC.rgb*a*(.35+1.5*n*n*2.),0.); }      // the breath: torn, not round
      else { float a=exp(-r*r*4.5)*soft*vC.a; o=vec4(vC.rgb*a,0.); } }`, ['aQ','aI','aC','aK']);
  // the Siege Drake's breath, from the back of the throat, over the tongue, to what it burns, where it splashes and climbs
  const jet = (t) => { for (const b of BREATH) { if (t < b.t0 || t > b.t1 + .75) continue; const aim = b.aim(), R = 300, T = .36;
    for (let i = Math.max(0, Math.floor((t - .75 - b.t0) * R)); i <= Math.floor((Math.min(t, b.t1) - b.t0) * R); i++) { const tb = b.t0 + i / R, a = t - tb; if (a < 0 || a > .75) continue;
      const F = stateOf(SIEGE, tb).F, fx_ = (window.JAWFIX || {})[Math.round(tb * 30)], tip = V.add(mouthAt(tb), fx_ || [0, 0, 0]), p0 = V.add(tip, V.add(V.mul(F, -2.5), [0, -.15, 0])), p1 = V.add(tip, V.mul(F, 2.2)), j = rnd3(i * 1.37 + b.t0), h = hash1(i * 2.9), pow = smooth(b.t0, b.t0 + .25, tb) * (1 - .6 * smooth(b.t1 - .3, b.t1, tb)), u = Math.min(1, a / T), v = 1 - u;
      let p = [0,1,2].map((k) => v*v*p0[k] + 2*u*v*p1[k] + u*u*aim[k] + j[k] * (.10 + .95 * u * u)), size = (.42 + 1.15 * u) * (.75 + .5 * h);
      if (a > T) { const o = a - T; p = V.add(p, [j[0] * o * 9, o * (4 + 7 * h) + Math.abs(j[1]) * o * 3, j[2] * o * 9]); size += o * 3.2; }
      const f = a / .75, hot = Math.max(0, 1 - f * 1.5); JET(p, size, [2.2 + 3.4 * hot, .42 + 2.3 * hot * hot, .04 + .85 * hot * hot * hot], .30 * pow * Math.min(1, a * 25) * (1 - f) , -.01 - .98 * h); } } };
  // one flame per brazier: a tongue of rising noise on a camera-facing card
  const flame = program(`in vec2 aQ; in vec4 aI; in vec2 aS; uniform mat4 uVP; uniform vec3 uR; uniform vec3 uF; uniform vec3 uLens; out vec2 vUV; out vec2 vS; out float vB; out float vZ;
    void main(){ float z=dot(aI.xyz-uCam,uF); float coc=min(uLens.x*abs(z-uLens.y)/uLens.y,z*.06); vB=coc; vS=aS; vec2 half_=vec2(1.55,2.05)*aI.w; vec2 e=half_+coc; vUV=aQ*e/half_; vec3 up=normalize(mix(vec3(0,1,0),cross(uR,uF),.35)); vec3 wp=aI.xyz+uR*aQ.x*e.x+up*(aQ.y*e.y+half_.y*.80); vZ=z; gl_Position=uVP*vec4(wp,1.); }`,
    `in vec2 vUV; in vec2 vS; in float vB; in float vZ; out vec4 o; uniform highp sampler2D uDepth; uniform vec2 uRes; uniform vec2 uNF; float lin(float d){float z=d*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x));}
    float n4(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.07+vec2(1.7,9.2); a*=.5; } return s/.94; }
    vec3 fl(vec2 uv){ float sd=vS.x*41.+vS.y*13., t=uTime*(1.5+.5*vS.y); float y=uv.y*.5+.5; float gust=.78+.34*vnoise(vec2(t*.9,sd)); y/=gust;            // each fire has its own height, lean and breath
      vec2 p=vec2(uv.x*1.25+sd,uv.y*1.05-t*1.45); vec2 w=vec2(n4(p*1.1),n4(p*1.1+5.2))-.5; float x=uv.x+w.x*1.5*y+(vnoise(vec2(t*.7,sd+3.))-.5)*.9*y*y;
      float n=n4(vec2(x*2.1+sd,uv.y*1.5-t*2.2)+w*1.3), wide=mix(.95,.16,smoothstep(.0,1.,y)); float core=1.-abs(x)/wide; float f=core*1.25+(n-.5)*2.3*(.25+y)-y*y*.95; float body=smoothstep(.0,.55,f)*smoothstep(-.02,.12,y)*(1.-smoothstep(.82,1.08,y));
      float hot=clamp(f*.95-y*.55,0.,1.); vec3 c=mix(vec3(.85,.09,.008),vec3(1.,.30,.035),smoothstep(.0,.42,hot)); c=mix(c,vec3(1.,.62,.20),smoothstep(.38,.95,hot)); return c*body*(1.1+4.2*hot*hot); }
    void main(){ float sd=lin(texture(uDepth,gl_FragCoord.xy/uRes).r); float oc=smoothstep(1.0,-.4,vZ-sd-.2); if(oc<=0.)discard; vec3 c=vec3(0.); vec2 e=vB/(vec2(1.55,2.05)); if(vB<.03) c=fl(vUV); else { for(int i=0;i<10;i++){ float a=float(i)*2.39996, r=sqrt((float(i)+.5)/10.); c+=fl(vUV+vec2(cos(a),sin(a))*r*e); } c/=10.; } o=vec4(c*oc*smoothstep(1.5,7.,vZ),0.); }`, ['aQ','aI','aS']);
  const FI = new Float32Array(FIRE_T.length * 4), FS2 = new Float32Array(FIRE_T.length * 2), SP = F9buf(STATIC.vao, 0); FIRE_T.forEach((q, i) => { let y = -9; for (let k = 0; k < SP.length; k += 3) if (Math.hypot(SP[k] - q.x, SP[k+2] - q.z) < 1.7) y = Math.max(y, SP[k+1]); if (CADSET) y = q.top - 1.4 + .40; FI.set([q.x, y + .30, q.z, .92 + .22 * hash1(i * 3.3)], i * 4); FS2.set([hash1(i), hash1(i + 50)], i * 2); });
  const fvao = gl.createVertexArray(); gl.bindVertexArray(fvao); attrib(0, buffer(new Float32Array([-1,-1, 1,-1, 1,1, -1,-1, 1,1, -1,1])), 2); attrib(1, buffer(FI), 4, 1); attrib(2, buffer(FS2), 2, 1); gl.bindVertexArray(null);
  function F9buf(vao, loc) { gl.bindVertexArray(vao); const b = gl.getVertexAttrib(loc, gl.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING); gl.bindVertexArray(null); gl.bindBuffer(gl.COPY_READ_BUFFER, b); const a = new Float32Array(gl.getBufferParameter(gl.COPY_READ_BUFFER, gl.BUFFER_SIZE) / 4); gl.getBufferSubData(gl.COPY_READ_BUFFER, 0, a); return a; }
  // the page's own fire bowls had iron teeth where the new ones have none: press them flat in the depth
  if (CADSET) { for (let k = 0; k < SP.length; k += 3) for (const q of FIRE_T) if (SP[k+1] > q.top - .55 && Math.hypot(SP[k] - q.x, SP[k+2] - q.z) < 1.8) { SP[k+1] = q.top - .55; break; }
    gl.bindVertexArray(STATIC.vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.getVertexAttrib(0, gl.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING)); gl.bufferSubData(gl.ARRAY_BUFFER, 0, SP); gl.bindVertexArray(null); }
  // the gate's foot stands clear in the path-traced set (cadset.open_cliff), so the depth here has to agree
  if (CADSET) { const T = F9buf(TERR.vao, 0), dx = PORTAL.center[0], dz = PORTAL.center[2] - .5; for (let i = 0; i < T.length; i += 3) { const z = T[i+2] - dz; T[i+2] -= 3.4 * (1 - smooth(9.8, 12.6, Math.abs(T[i] - dx))) * (1 - smooth(3.4, 9.5, z)) * smooth(-9, -2, z); }
    gl.bindVertexArray(TERR.vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.getVertexAttrib(0, gl.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING)); gl.bufferSubData(gl.ARRAY_BUFFER, 0, T); gl.bindVertexArray(null); }
  const BT = gl.createTexture();
  window.F9beauty = async (u) => { const b = await (await fetch(u)).arrayBuffer(), dv = new DataView(b), hl = dv.getUint16(8, true), src = new Uint16Array(b.slice(10 + hl)), n = W * Hh, d = new Uint16Array(n * 4); for (let i = 0; i < n; i++) { d[i*4] = src[i*3]; d[i*4+1] = src[i*3+1]; d[i*4+2] = src[i*3+2]; d[i*4+3] = 15360; }
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, BT); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, W, Hh, 0, gl.RGBA, gl.HALF_FLOAT, d); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); };
  // no particle glow where a real flame now stands
  const E0 = FXB.emit, near = (p) => { for (let i = 0; i < FIRE_T.length; i++) { const q = FIRE_T[i]; if (Math.abs(p[0] - q.x) < .62 && Math.abs(p[2] - q.z) < .62 && p[1] > q.top - 1 && p[1] < q.top + 2.4) return true; } return false; };
  const JET = (p, s, c, a, k) => E0(p, s, c[0], c[1], c[2], a, k);
  FXB.emit = (p, s, r, g, b, a, k) => { if (!k && r > g && s <= 2.4 && near(p)) return; E0(p, s, r, g, b, a, k); };
  const depthOnly = { p:PROG.depth.p, u:PROG.depth.u };
  window.renderSub = function (t, jit, weight, first) {
    const cam = camAt(t), states = CAST.map((c) => stateOf(c, t)).filter((s) => s.visible), fx = fxFrame(t, cam.eye, states); if (fx.shake > 0.01 && t < OUTRO) cam.eye = V.add(cam.eye, V.mul(rnd3(Math.floor(t * 60)), fx.shake));
    jet(t); const fwd = V.norm(V.sub(cam.at, cam.eye)), view = lookAt(cam.eye, cam.at, [0,1,0]), proj = perspective(cam.fov * Math.PI / 180, W / Hh, NEAR, FAR), vp = mat4mul(proj, view), right = [view[0], view[4], view[8]], upv = [view[1], view[5], view[9]];
    for (const s of states) s.c.mesh.update(s.pose); const poleM = poleMatrix(t); BANNER.update(t, poleM); MARCH.update(t);
    gl.bindFramebuffer(gl.FRAMEBUFFER, FB.fScene); gl.viewport(0, 0, W, Hh); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.colorMask(false, false, false, false); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.clear(gl.DEPTH_BUFFER_BIT);
    const u = depthOnly.u; gl.useProgram(depthOnly.p); gl.uniformMatrix4fv(u.uLVP, false, vp); gl.uniformMatrix4fv(u.uM, false, IDENT);
    gl.bindVertexArray(TERR.vao); gl.drawElements(gl.TRIANGLES, TERR.count, gl.UNSIGNED_INT, 0); gl.bindVertexArray(TERR.wvao); gl.drawArrays(gl.TRIANGLES, 0, 6); gl.bindVertexArray(STATIC.vao); gl.drawArrays(gl.TRIANGLES, 0, STATIC.count); gl.bindVertexArray(MARCH.vao); gl.drawArrays(gl.TRIANGLES, 0, MARCH.count());
    for (const s of states) { gl.uniformMatrix4fv(u.uM, false, modelOf(s)); gl.bindVertexArray(s.c.mesh.vao); gl.drawElements(gl.TRIANGLES, s.c.mesh.count, s.c.mesh.itype || gl.UNSIGNED_SHORT, 0); }
    const dp = PROG_P.dparts; gl.useProgram(dp.p); gl.uniformMatrix4fv(dp.u.uLVP, false, vp); for (const q of ICE) { const pr = buildProg(q, t); if (pr <= 0) continue; gl.uniformMatrix4fv(dp.u.uParts, false, partsFor(q, t)); gl.uniform1f(dp.u.uProg, pr); gl.uniform1f(dp.u.uBaseY, q.y); gl.bindVertexArray(q.mesh.vao); gl.drawArrays(gl.TRIANGLES, 0, q.mesh.count); }
    gl.useProgram(PROG.tree.p); gl.uniformMatrix4fv(PROG.tree.u.uVP, false, vp); gl.bindVertexArray(TREES.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, TREES.count, TREES.inst); gl.colorMask(true, true, true, true);
    gl.bindFramebuffer(gl.FRAMEBUFFER, FB.fSceneC); gl.disable(gl.DEPTH_TEST); gl.depthMask(false); fsq(put, (v) => bindTex(0, BT, v.uT));
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); const Fpx = Hh / 2 / Math.tan(cam.fov * Math.PI / 360), fo = cam.focus || 30, lens = [(cam.aper || 0) * 13 * fo / Fpx, fo, 0];
    const com = (q) => { gl.uniform3fv(q.uCam, cam.eye); gl.uniform1f(q.uTime, t); gl.uniformMatrix4fv(q.uVP, false, vp); if (q.uR) gl.uniform3fv(q.uR, right); if (q.uU) gl.uniform3fv(q.uU, upv); if (q.uF) gl.uniform3fv(q.uF, fwd); if (q.uLens) gl.uniform3fv(q.uLens, lens); if (q.uDepth) { bindTex(1, FB.depth, q.uDepth); gl.uniform2f(q.uRes, W, Hh); gl.uniform2f(q.uNF, NEAR, FAR); } };
    gl.useProgram(flame.p); com(flame.u); gl.bindVertexArray(fvao); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, FIRE_T.length);
    const np = FXB.upload(); if (np) { gl.useProgram(fx9.p); com(fx9.u); gl.bindVertexArray(FXB.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, np); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, FB.fScene); gl.enable(gl.DEPTH_TEST); gl.useProgram(PROG.snow.p); com(PROG.snow.u); gl.bindVertexArray(SNOW.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, SNOW.n); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
    const sp = V.add(cam.eye, V.mul(SUN, 3000)), c4 = [0,1,2,3].map((r) => vp[r]*sp[0]+vp[4+r]*sp[1]+vp[8+r]*sp[2]+vp[12+r]), ndc = [c4[0]/c4[3], c4[1]/c4[3]], vis = c4[3] > 0 ? 1 - smooth(0.7, 1.6, Math.hypot(ndc[0], ndc[1])) : 0;
    gl.bindFramebuffer(gl.FRAMEBUFFER, FB.fRays); gl.viewport(0, 0, FB.hw, FB.hh); fsq(PROG.rays, (v) => { bindTex(0, FB.scene, v.uScene); bindTex(1, FB.depth, v.uDepth); gl.uniform2f(v.uSunUV, ndc[0]*.5+.5, ndc[1]*.5+.5); gl.uniform1f(v.uVis, vis); });
    gl.bindFramebuffer(gl.FRAMEBUFFER, FB.fBright); fsq(PROG.bright, (v) => { bindTex(0, FB.scene, v.uT); gl.uniform1f(v.uTh, 1.3); });
    gl.bindFramebuffer(gl.FRAMEBUFFER, FB.fB1); gl.viewport(0, 0, FB.qw, FB.qh); fsq(PROG.blur, (v) => { bindTex(0, FB.bright, v.uT); gl.uniform2f(v.uDir, 1/FB.qw, 0); });
    for (let k = 0; k < 3; k++) { gl.bindFramebuffer(gl.FRAMEBUFFER, FB.fB2); fsq(PROG.blur, (v) => { bindTex(0, FB.b1, v.uT); gl.uniform2f(v.uDir, 0, (1+k*1.6)/FB.qh); }); gl.bindFramebuffer(gl.FRAMEBUFFER, FB.fB1); fsq(PROG.blur, (v) => { bindTex(0, FB.b2, v.uT); gl.uniform2f(v.uDir, (1+k*1.6)/FB.qw, 0); }); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, FB.fAccum); gl.viewport(0, 0, W, Hh); if (first) { gl.clearColor(0,0,0,1); gl.clear(gl.COLOR_BUFFER_BIT); } gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    const fade = Math.min(smooth(0, 0.8, t), 1 - smooth(DURATION - 1.2, DURATION, t)); let hg = 0; fx.hitGlow.forEach((v, c) => { if (c === SIEGE) hg += v; });
    fsq(PROG_X.final, (v) => { bindTex(0, FB.scene, v.uScene); bindTex(1, FB.b1, v.uBloom); bindTex(2, FB.rays, v.uRays); gl.uniform1f(v.uTime, t); gl.uniform1f(v.uFade, fade); gl.uniform1f(v.uWeight, weight); gl.uniform4f(v.uFlash, 1.0, 0.45, 0.1, t < OUTRO ? Math.min(0.3, hg * 0.2) : 0);
      const br = breathAt(t); let hz = [0, 0, 0.2, 0]; if (br) { const mid = V.lerp(mouthAt(t), br.aim(), 0.55), c = [0,1,2,3].map((r) => vp[r]*mid[0] + vp[4+r]*mid[1] + vp[8+r]*mid[2] + vp[12+r]); if (c[3] > 0) hz = [c[0]/c[3]*0.5+0.5, c[1]/c[3]*0.5+0.5, 0.22, 0.0035 * smooth(br.t0, br.t0 + 0.3, t)]; } gl.uniform4f(v.uHeat, hz[0], hz[1], hz[2], hz[3]); });
    gl.disable(gl.BLEND); return { cam, vp }; };
};
(async () => {
  const b = await chromium.launch({ args:['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport:{ width:W, height:H } }); p.on('pageerror', (e) => console.log('PAGE ERROR', String(e).slice(0, 400)));
  await p.route('https://rimewall.local/**', (r) => { const u = new URL(r.request().url()); if (u.pathname.startsWith('/npy/')) return r.fulfill({ status:200, body:fs.readFileSync(path.join(IN, path.basename(u.pathname))) }); if (u.pathname.startsWith('/tex/')) return r.fulfill({ status:200, body:fs.readFileSync(path.join(TEX, path.basename(u.pathname))) }); return r.fulfill({ status:200, contentType:'text/html; charset=utf-8', body:fs.readFileSync(SRC, 'utf8') }); });
  await p.goto(`https://rimewall.local/drakes.html?capture=1&k=${K}&w=${W}&h=${H}&notex=1`); await p.waitForFunction(() => window.__ready, null, { timeout:180000 }); if (process.env.JAW) await p.evaluate((j) => { window.JAWFIX = j; }, JSON.parse(fs.readFileSync(process.env.JAW, 'utf8'))); await p.evaluate(inPage, process.env.CADSET !== '0');      // JAW: settle.py's jaw.json fs.mkdirSync(OUT, { recursive:true });
  const L = LIST.split(',').flatMap((s) => { const [a, z] = s.split('-').map(Number); return z === undefined ? [a] : Array.from({ length:z - a + 1 }, (_, i) => a + i); }); let n = 0; const t0 = Date.now();
  for (const i of L) { const f = path.join(OUT, String(i).padStart(5, '0') + '.jpg'), s = String(i).padStart(5, '0') + '.npy'; if (fs.existsSync(f)) continue; while (!fs.existsSync(path.join(IN, s))) { if (process.env.NOWAIT) break; await new Promise((r) => setTimeout(r, 4000)); } if (!fs.existsSync(path.join(IN, s))) continue;
    await p.evaluate(async ([u, t]) => { await F9beauty(u); renderAt(t); }, ['https://rimewall.local/npy/' + s, i / 30]); await p.screenshot({ path:f + '.part', type:'jpeg', quality:94 }); fs.renameSync(f + '.part', f); n++; }
  console.log('comp', n, ((Date.now() - t0) / 1000 / Math.max(n, 1)).toFixed(2) + ' s each'); await b.close();
})();
