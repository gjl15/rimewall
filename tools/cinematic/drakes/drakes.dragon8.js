/* =====================================================================================================
   THE v8 DRAGONS: one sculpted mesh (tools/cinematic/drakes/blender/build_dragon.py), bound to RIG8 and
   skinned on the CPU every frame from the same pose channels as the procedural dragon. Variants differ
   by colour, bone scale (chest, head, horns, legs, wings, tail) and two morphs (spines, the mother's pouch).
   ?mesh=v7 brings back the procedural dragon for comparison.
   ===================================================================================================== */
const MESH8 = Q.get('mesh') !== 'v7' && typeof DRG8_B64 !== 'undefined';
const DRG8 = (() => { if (!MESH8) return null;
  const bin = atob(DRG8_B64), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  const buf = u8.buffer, dv = new DataView(buf);
  if (String.fromCharCode(u8[0], u8[1], u8[2], u8[3]) !== 'DRG8') throw new Error('dragon8: bad magic');
  const nV = dv.getUint32(8, true), nI = dv.getUint32(12, true), nB = dv.getUint32(16, true), nP = dv.getUint32(20, true), nS = dv.getUint32(24, true);
  if (nB !== RIG8.NB) throw new Error('dragon8: mesh has ' + nB + ' bones, rig has ' + RIG8.NB);
  const lo = [0, 1, 2].map((i) => dv.getFloat32(28 + i * 4, true)), hi = [0, 1, 2].map((i) => dv.getFloat32(40 + i * 4, true));
  let o = 52; const take = (T, n) => { while (o % 4) o++; const a = new T(buf, o, n); o += a.byteLength; return a; };
  const q = take(Int16Array, nV * 3), n8 = take(Int8Array, nV * 3), uv = take(Uint16Array, nV * 2), bi = take(Uint8Array, nV * 4), bw = take(Uint8Array, nV * 4), at = take(Uint8Array, nV * 4);
  const big = nV > 65535, idx = take(big ? Uint32Array : Uint16Array, nI);
  const pi = take(Uint32Array, nP), pd = take(Int16Array, nP * 3), si = take(Uint32Array, nS), sdl = take(Int16Array, nS * 3);
  const P = new Float32Array(nV * 3), N = new Float32Array(nV * 3), UV = new Float32Array(nV * 2), W = new Float32Array(nV * 4), A = new Float32Array(nV * 4);
  for (let i = 0; i < nV * 3; i++) { const a = i % 3; P[i] = lo[a] + (q[i] + 32768) / 65535 * (hi[a] - lo[a]); N[i] = n8[i] / 127; }
  for (let i = 0; i < nV * 2; i++) UV[i] = uv[i] / 4096;
  for (let i = 0; i < nV * 4; i++) { W[i] = bw[i] / 255; A[i] = at[i]; }
  for (let i = 0; i < nV; i++) { const l = Math.hypot(N[i*3], N[i*3+1], N[i*3+2]) || 1; N[i*3] /= l; N[i*3+1] /= l; N[i*3+2] /= l; }
  const PD = new Float32Array(nP * 3), SD = new Float32Array(nS * 3); for (let i = 0; i < nP * 3; i++) PD[i] = pd[i] / 1000; for (let i = 0; i < nS * 3; i++) SD[i] = sdl[i] / 1000;
  // static buffers, shared by every dragon in the cast
  const gb = { rest:buffer(P), uv:buffer(UV), attr:buffer(A), rn:buffer(N), idx:null };
  return { nV, nI, big, idx, P, N, UV, BI:bi, W, A, PI:pi, PD, SI:si, SD, gb };
})();
// per-variant build: body proportions for the rig, horn sizes, spine size, and the material colours
const CFG8 = {
  elder:{ chest:1.0, head:1.0, legs:1.0, tailK:0.936, wing:1.0, hang:0.3, horns:[1, 0.5, 0], spike:1.0, scale:1.0,
    dorsal:[0.07,0.19,0.15], flank:[0.16,0.40,0.30], belly:[0.78,0.70,0.48], mem:[0.46,0.36,0.16], mem2:[0.16,0.26,0.13], bone:[0.90,0.84,0.68], eye:[1.0,0.72,0.22] },
  mother:{ chest:1.1, head:0.94, legs:0.95, tailK:0.988, wing:1.05, hang:0.25, horns:[0.85, 0.45, 0], spike:0.85, scale:1.0,
    dorsal:[0.06,0.24,0.13], flank:[0.15,0.46,0.24], belly:[0.80,0.66,0.34], mem:[0.74,0.58,0.24], mem2:[0.24,0.36,0.14], bone:[0.95,0.90,0.74], eye:[1.0,0.86,0.36] },
  siege:{ chest:1.28, head:1.15, legs:1.15, tailK:0.858, wing:1.12, hang:0.4, horns:[1.35, 1.1, 1.0], spike:1.45, scale:1.15,
    dorsal:[0.045,0.04,0.045], flank:[0.075,0.064,0.062], belly:[0.40,0.25,0.15], mem:[0.42,0.09,0.04], mem2:[0.11,0.04,0.03], bone:[0.86,0.78,0.62], eye:[1.0,0.46,0.08] },
  whelp:{ chest:1.05, head:1.38, legs:0.9, tailK:0.65, wing:1.0, hang:0.1, horns:[0.6, 0, 0], spike:0.6, scale:0.8,
    dorsal:[0.06,0.28,0.32], flank:[0.13,0.56,0.56], belly:[0.88,0.78,0.52], mem:[0.16,0.62,0.58], mem2:[0.07,0.33,0.38], bone:[0.96,0.92,0.80], eye:[1.0,0.85,0.35] },
};
PROG_D.drg8 = program(`in vec3 aP; in vec3 aN; in vec3 aR; in vec2 aUV; in vec4 aA; in vec3 aRN; uniform mat4 uVP; uniform mat4 uM;
    out vec3 vWP; out vec3 vN; out vec3 vR; out vec2 vUV; out vec4 vA; out vec3 vRN;
    void main(){vec4 w=uM*vec4(aP,1.);vWP=w.xyz;vN=mat3(uM)*aN;vR=aR;vUV=aUV;vA=aA;vRN=aRN;gl_Position=uVP*w;}`,
  `in vec3 vWP; in vec3 vN; in vec3 vR; in vec2 vUV; in vec4 vA; in vec3 vRN; out vec4 o;
    uniform vec3 uTint; uniform float uBrood; uniform float uMolten; uniform float uFrost; uniform float uBurn; uniform float uScaleK; uniform float uIsObs; uniform float uJaw;
    uniform vec3 uDorsal; uniform vec3 uFlank; uniform vec3 uBelly; uniform vec3 uMem; uniform vec3 uMem2; uniform vec3 uBone; uniform vec3 uEye;
    float n3(vec3 p){ return vnoise(p.xy*1.0+p.z*0.71)*0.5+vnoise(p.zx*1.3-p.y*0.53)*0.5; }
    // triplanar scale sample in the bind pose: the tips point down the body (-z), on the sides, the back and the belly alike
    vec2 tri(sampler2D t, vec3 p, vec3 w, float k){ vec2 a=texture(t,vec2(p.y,-p.z)*k).rg, b=texture(t,vec2(p.x,-p.z)*k).rg, c=texture(t,vec2(p.x,-p.y)*k).rg; return a*w.x+b*w.y+c*w.z; }
    void main(){
      vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; vec3 v=normalize(uCam-vWP); float m=vA.x, zone=vA.y/255., fine=vA.z/255.;
      vec3 base; float spec=0.25, gloss=40., emi=0., trans=0.;
      vec3 rn=normalize(vRN); vec3 w=pow(abs(rn),vec3(4.)); w/=dot(w,vec3(1.));
      float px=length(fwidth(vR));   // rest units per pixel
      if(m<0.5){
        // skin: back, flank and belly tones, two sizes of scale, belly plates
        vec3 col=zone<0.5 ? mix(uDorsal,uFlank,smoothstep(0.08,0.5,zone)) : mix(uFlank,uBelly,smoothstep(0.62,0.86,zone));
        float kL=0.42*uScaleK, kS=1.05*uScaleK, h=0.5, alb=1.;
        if(uTexOn>0.5){
          vec2 sL=tri(uScH,vR,w,kL), sS=tri(uScH,vR,w,kS);
          float fa=1.-smoothstep(0.25,0.6,px*kS*8.), fb=1.-smoothstep(0.25,0.6,px*kL*8.);   // fade a pattern finer than a few pixels
          float hL=mix(0.5,sL.r,fb), hS=mix(0.5,sS.r,fa);
          h=mix(hL,hS,fine);
          vec3 aL=lin3(texture(uScA,vec2(vR.y,-vR.z)*kL).rgb)*w.x+lin3(texture(uScA,vec2(vR.x,-vR.z)*kL).rgb)*w.y+lin3(texture(uScA,vec2(vR.x,-vR.y)*kL).rgb)*w.z;
          float l=dot(aL,vec3(.3,.59,.11)); alb=mix(1.,0.55+7.0*l,fb*(1.-fine*0.6));
          float hot=clamp((aL.r-aL.b-0.02)*6.,0.,1.);
          // molten seams only where the scales part: a few crack runs on the flank and chest, never the whole hide
          float crack=smoothstep(0.62,0.78,n3(vR*0.55))*smoothstep(0.25,0.55,zone)*(1.-smoothstep(0.75,0.85,zone));
          emi+=uMolten*hot*crack*1.6;
        } else {
          h=0.5+0.5*sin(vR.z*6.)*sin(vR.y*6.+vR.x*6.);
        }
        // belly plates: overlapping bands, the rear edge proud
        float plate=smoothstep(0.76,0.84,zone);
        if(plate>0.){ float pc=vUV.x*16.; float f=fract(pc); float hp=pow(f,0.55)*(1.-smoothstep(0.9,1.,f));
          float side=smoothstep(0.76,0.8,zone); h=mix(h,hp,plate);
          col=mix(col,uBelly*(0.88+0.22*hash(vec2(floor(pc),3.))),plate);
          float seam=(1.-smoothstep(0.,0.08,f))+(1.-smoothstep(0.9,1.,f))*0.4; emi+=uMolten*seam*plate*1.3; spec=mix(spec,0.35,plate); }
        // bump from the height field (surface gradient), faded where it would alias
        { vec3 dpx=dFdx(vWP), dpy=dFdy(vWP); float hx=dFdx(h), hy=dFdy(h); vec3 r1=cross(dpy,n), r2=cross(n,dpx); float det=dot(dpx,r1);
          vec3 g=sign(det)*(hx*r1+hy*r2); n=normalize(abs(det)*n-g*0.045*mix(1.,1.6,plate)); }
        base=col*alb*(0.55+0.65*h);
        spec=mix(0.18,0.5,h)*(uIsObs>0.5?1.6:1.); gloss=mix(24.,60.,h);
      } else if(m<1.5){
        // the eye: a hot iris and a slit
        vec3 c=uEye*3.2+uTint*0.3; o=vec4(applyFog(c,vWP),1.); return;
      } else if(m<2.5){
        // membrane: veins, thicker skin at the bones and the trailing edge, light through it
        float t=vUV.x, pv=fract(vUV.y), pan=floor(vUV.y);
        base=mix(uMem2,uMem,clamp(0.3+0.7*(1.-pv*0.6)*(1.-t*0.45),0.,1.));
        float vein=0.;
        for(int i=0;i<3;i++){ float c=0.25+0.25*float(i)+0.04*sin(t*9.+pan*3.+float(i)); float d=abs(pv-c-0.05*t*t*sin(t*5.+float(i)*2.)); float wv=mix(0.012,0.004,t)+fwidth(pv)*0.8; vein=max(vein,1.-smoothstep(wv*0.4,wv,d)); }
        float xv=abs(fract(t*7.+pv*1.7+pan*0.37)-0.5); vein=max(vein,(1.-smoothstep(0.0,0.03+fwidth(t*7.),xv))*0.45*smoothstep(0.1,0.3,t));
        float edge=smoothstep(0.04,0.0,pv)+smoothstep(0.96,1.,pv);
        base*=(1.-0.35*vein)*(0.9+0.2*vnoise(vec2(t*40.,pv*12.+pan*7.)))*(1.-0.25*edge);
        trans=1.-0.65*vein; spec=0.12; gloss=18.;
      } else if(m<3.5){
        base=vec3(0.32,0.06,0.06); spec=0.6; gloss=30.; emi=uMolten*0.35*smoothstep(0.,0.4,uJaw);
      } else {
        // horn, claw, spine, tooth: dark at the root, pale toward the tip, with growth rings
        float u=vUV.x; float ring=0.9+0.1*sin(u*60.);
        base=m<4.5 ? mix(uDorsal*1.4+0.03,uBone,smoothstep(0.05,0.85,u))*ring : uBone*1.05;
        spec=0.55; gloss=50.;
      }
      float sh=shadowAt(vWP,n); vec3 hv=normalize(uSun+v);
      float ndl=dot(n,uSun), dif=max(ndl,0.)*sh, wrap=max(ndl*0.6+0.4,0.)*mix(0.35,1.,sh);
      vec3 amb=mix(vec3(0.12,0.13,0.18),vec3(0.33,0.41,0.58),n.y*.5+.5)*mix(0.75,1.,zone);   // the belly catches bounce from the snow
      amb+=vec3(0.16,0.15,0.14)*max(-n.y,0.)*0.8;
      vec3 c=base*(amb+SUNC*mix(dif,wrap,0.25));
      if(trans>0.){ float bl=max(dot(-n,uSun),0.)*mix(0.4,1.,sh); float fs=pow(max(dot(-v,uSun),0.),3.);
        c+=normalize(uMem+0.02)*length(uMem)*SUNC*trans*(bl*1.05+fs*0.9); }
      float fr=0.04+0.96*pow(1.-max(dot(n,v),0.),5.);
      c+=SUNC*pow(max(dot(n,hv),0.),gloss)*spec*sh*(0.6+fr*2.);
      { vec3 pl=pointL(vWP,n); c+=base*pl/(1.+0.45*max(pl.r,max(pl.g,pl.b))); }
      float rim=pow(1.-max(dot(n,v),0.),3.); c+=vec3(1.0,0.84,0.66)*rim*(uIsObs>0.5?0.55:0.3)*(0.35+dif)*(m>1.5&&m<2.5?0.4:1.);
      float fz=smoothstep(0.35,0.65,vnoise(vWP.xz*1.7+vWP.y*1.3));
      c=mix(c,vec3(0.78,0.9,1.0)*(amb*1.5+SUNC*dif)+vec3(0.6,0.85,1.)*pow(max(dot(n,hv),0.),90.)*sh*1.5,clamp(uFrost*(0.55+0.45*fz),0.,1.));
      c=mix(c,c*0.15,uBurn*0.85); emi+=uBurn*smoothstep(.72,.86,vnoise(vWP.xz*2.5+vWP.y*2.+uTime*.6))*.36;
      c+=vec3(1.0,0.34,0.06)*emi*3.2+uTint*(0.12+1.4*rim);
      c+=uBrood*(base*.21+vec3(.035,.27,.29)*rim);
      if(any(isnan(c))||any(isinf(c))) c=base*.5;
      o=vec4(applyFog(c,vWP),1.);}`, ['aP','aN','aR','aUV','aA','aRN']);
function makeDragon8(cfg, cname){
  const D = DRG8, C8 = CFG8[cname], nV = D.nV, B = { chest:C8.chest, head:C8.head, legs:C8.legs, tailK:C8.tailK, wing:C8.wing, hang:C8.hang, horns:C8.horns };
  // the variant's bind pose: the spines grown or shrunk about their roots
  const R0 = new Float32Array(D.P); for (let i = 0; i < D.SI.length; i++) { const v = D.SI[i] * 3; for (let a = 0; a < 3; a++) R0[v + a] += (C8.spike - 1) * D.SD[i * 3 + a]; }
  const R = cfg.pouch ? new Float32Array(R0) : R0;
  const PA = new Float32Array(nV * 3), NA = new Float32Array(nV * 3), M = new Float32Array(RIG8.NB * 12), NM = new Float32Array(RIG8.NB * 9);
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  const pb = buffer(PA, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); attrib(0, pb, 3);
  const nb = buffer(NA, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); attrib(1, nb, 3);
  attrib(2, D.gb.rest, 3); attrib(3, D.gb.uv, 2); attrib(4, D.gb.attr, 4); attrib(5, D.gb.rn, 3);
  if (!D.gb.idx) D.gb.idx = buffer(D.idx, gl.ELEMENT_ARRAY_BUFFER); else gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, D.gb.idx);
  gl.bindVertexArray(null);
  const out = {}; let lastPouch = -1;
  function update(pose){
    const o = RIG8.skin(pose, B, M, NM); Object.assign(out, o);
    if (cfg.pouch && pose.pouch !== lastPouch) { lastPouch = pose.pouch; R.set(R0); for (let i = 0; i < D.PI.length; i++) { const v = D.PI[i] * 3; for (let a = 0; a < 3; a++) R[v + a] += pose.pouch * D.PD[i * 3 + a]; } }
    const BI = D.BI, W = D.W, N0 = D.N, A = D.A, bill = (0.7 * -(pose.billow || 0) - 0.45) * C8.wing;
    for (let i = 0; i < nV; i++) { const i3 = i * 3, i4 = i * 4, x = R[i3], y = R[i3+1], z = R[i3+2], nx = N0[i3], ny = N0[i3+1], nz = N0[i3+2];
      let px = 0, py = 0, pz = 0, qx = 0, qy = 0, qz = 0;
      for (let k = 0; k < 4; k++) { const w = W[i4 + k]; if (w === 0) continue; const b = BI[i4 + k], m = b * 12, q = b * 9;
        px += w * (M[m]*x + M[m+3]*y + M[m+6]*z + M[m+9]); py += w * (M[m+1]*x + M[m+4]*y + M[m+7]*z + M[m+10]); pz += w * (M[m+2]*x + M[m+5]*y + M[m+8]*z + M[m+11]);
        qx += w * (NM[q]*nx + NM[q+3]*ny + NM[q+6]*nz); qy += w * (NM[q+1]*nx + NM[q+4]*ny + NM[q+7]*nz); qz += w * (NM[q+2]*nx + NM[q+5]*ny + NM[q+8]*nz); }
      const l = 1 / (Math.sqrt(qx*qx + qy*qy + qz*qz) || 1); qx *= l; qy *= l; qz *= l;
      const bw = A[i4 + 3]; if (bw > 0) { const d = bw / 255 * bill; px += qx * d; py += qy * d; pz += qz * d; }   // the membrane cups against the air
      PA[i3] = px; PA[i3+1] = py; PA[i3+2] = pz; NA[i3] = qx; NA[i3+1] = qy; NA[i3+2] = qz; }
    gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, PA); gl.bindBuffer(gl.ARRAY_BUFFER, nb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, NA);
  }
  const probe = (pose) => { const o = RIG8.solve(pose, B).out; return { mouth:o.mouth.slice(), head:o.head.slice(), chest:o.chest.slice() }; };
  Object.assign(out, RIG8.solve(defaultPose(), B).out);
  return { v8:true, vao, count:D.nI, itype:D.big ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, out, probe, update, c8:C8 };
}
// the dragon material's per-variant uniforms
function dragon8Uniforms(u, C8){ gl.uniform3fv(u.uDorsal, C8.dorsal); gl.uniform3fv(u.uFlank, C8.flank); gl.uniform3fv(u.uBelly, C8.belly); gl.uniform3fv(u.uMem, C8.mem); gl.uniform3fv(u.uMem2, C8.mem2);
  gl.uniform3fv(u.uBone, C8.bone); gl.uniform3fv(u.uEye, C8.eye); }
