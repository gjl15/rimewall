/* =====================================================================================================
   THE v8 DRAGONS: one sculpted mesh (tools/cinematic/drakes/blender/build_dragon.py), bound to RIG8 and
   skinned on the CPU every frame from the same pose channels as the procedural dragon. Variants differ
   by colour, bone scale (chest, head, horns, legs, wings, tail) and two morphs (spines, the mother's pouch).
   ?mesh=v7 brings back the procedural dragon for comparison.
   ===================================================================================================== */
// design only: &pose=<cast id>;flap=0.9;fold=0.5 pins pose channels on one dragon, to check the skinning at the extremes
const POSE_OVR = Q.get('pose') ? (() => { const [id, ...kv] = Q.get('pose').split(';'); const o = { id }; for (const p of kv) { const [k, v] = p.split('='); o[k] = Number(v); } return o; })() : null;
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
  elder:{ chest:1.0, girth:1.0, head:1.0, legs:1.0, tailK:0.936, wing:1.0, hang:0.1, horns:[1, 0.5, 0], spike:1.0, scale:1.0,
    dorsal:[0.07,0.19,0.15], flank:[0.16,0.40,0.30], belly:[0.78,0.70,0.48], mem:[0.24,0.17,0.07], mem2:[0.08,0.12,0.07], bone:[0.90,0.84,0.68], eye:[1.0,0.72,0.22] },
  mother:{ chest:1.12, girth:1.05, head:0.94, legs:0.95, tailK:0.988, wing:1.05, hang:0.08, horns:[0.85, 0.45, 0], spike:0.85, scale:1.0,
    dorsal:[0.06,0.24,0.13], flank:[0.15,0.46,0.24], belly:[0.80,0.66,0.34], mem:[0.30,0.22,0.08], mem2:[0.09,0.13,0.06], bone:[0.95,0.90,0.74], eye:[1.0,0.86,0.36] },
  siege:{ chest:1.15, girth:1.45, head:1.38, legs:1.32, tailK:0.858, wing:1.2, hang:0.15, horns:[1.75, 1.45, 1.35], spike:1.95, scale:1.15,
    dorsal:[0.036,0.032,0.034], flank:[0.072,0.061,0.057], belly:[0.15,0.10,0.07], mem:[0.24,0.045,0.025], mem2:[0.07,0.025,0.022], bone:[0.86,0.78,0.62], eye:[1.0,0.46,0.08] },
  whelp:{ chest:1.05, girth:1.1, head:1.38, legs:0.9, tailK:0.65, wing:1.0, hang:0.05, horns:[0.6, 0, 0], spike:0.6, scale:0.8,
    dorsal:[0.06,0.28,0.32], flank:[0.13,0.56,0.56], belly:[0.88,0.78,0.52], mem:[0.10,0.34,0.33], mem2:[0.04,0.18,0.21], bone:[0.96,0.92,0.80], eye:[1.0,0.85,0.35] },
};
PROG_D.drg8 = program(`in vec3 aP; in vec3 aN; in vec3 aR; in vec2 aUV; in vec4 aA; in vec3 aRN; in vec3 aQX; in vec3 aQZ; uniform mat4 uVP; uniform mat4 uM;
    out vec3 vWP; out vec3 vN; out vec3 vR; out vec2 vUV; out vec4 vA; out vec3 vRN; out vec3 vQX; out vec3 vQZ;
    void main(){vec4 w=uM*vec4(aP,1.);vWP=w.xyz;vN=mat3(uM)*aN;vR=aR;vUV=aUV;vA=aA;vRN=aRN;vQX=mat3(uM)*aQX;vQZ=mat3(uM)*aQZ;gl_Position=uVP*w;}`,
  `in vec3 vWP; in vec3 vN; in vec3 vR; in vec2 vUV; in vec4 vA; in vec3 vRN; in vec3 vQX; in vec3 vQZ; out vec4 o;
    uniform vec3 uTint; uniform float uBrood; uniform float uMolten; uniform float uFrost; uniform float uBurn; uniform float uScaleK; uniform float uIsObs; uniform float uJaw;
    uniform vec3 uDorsal; uniform vec3 uFlank; uniform vec3 uBelly; uniform vec3 uMem; uniform vec3 uMem2; uniform vec3 uBone; uniform vec3 uEye;
    float n3(vec3 p){ return vnoise(p.xy*1.0+p.z*0.71)*0.5+vnoise(p.zx*1.3-p.y*0.53)*0.5; }
    // triplanar scale sample in the bind pose: the tips point down the body (-z), on the sides, the back and the belly alike
    vec3 triNrm(vec3 p, vec3 rn, vec3 w, float k){ vec3 s=sign(rn+1e-5), r=vec3(0.);
      if(w.x>0.01){ vec3 t=texture(uScN,vec2(-s.x*p.y,-p.z)*k).xyz*2.-1.; r+=w.x*(t.x*vec3(0.,-s.x,0.)+t.y*vec3(0.,0.,-1.)+t.z*vec3(s.x,0.,0.)); }
      if(w.y>0.01){ vec3 t=texture(uScN,vec2(s.y*p.x,-p.z)*k).xyz*2.-1.; r+=w.y*(t.x*vec3(s.y,0.,0.)+t.y*vec3(0.,0.,-1.)+t.z*vec3(0.,s.y,0.)); }
      if(w.z>0.01){ vec3 t=texture(uScN,vec2(-s.z*p.x,-p.y)*k).xyz*2.-1.; r+=w.z*(t.x*vec3(-s.z,0.,0.)+t.y*vec3(0.,-1.,0.)+t.z*vec3(0.,0.,s.z)); }
      return r; }
    vec2 tri(sampler2D t, vec3 p, vec3 w, float k){ vec2 a=texture(t,vec2(p.y,-p.z)*k).rg, b=texture(t,vec2(p.x,-p.z)*k).rg, c=texture(t,vec2(p.x,-p.y)*k).rg; return a*w.x+b*w.y+c*w.z; }
    void main(){
      vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; vec3 v=normalize(uCam-vWP); float m=vA.x, zone=vA.y/255., fine=vA.z/255.;
      vec3 base; float spec=0.25, gloss=40., emi=0., trans=0., env=0.;
      vec3 rn=normalize(vRN); vec3 w=pow(abs(rn),vec3(12.)); w/=dot(w,vec3(1.));
      float px=length(fwidth(vR));   // rest units per pixel
      if(m<0.5){
        // skin: back, flank and belly tones, mottled; two sizes of scale; belly plates
        vec3 col=zone<0.5 ? mix(uDorsal,uFlank,smoothstep(0.1,0.5,zone)) : mix(uFlank,uBelly,smoothstep(0.62,0.86,zone));
        float mot=n3(vR*0.42)*0.6+n3(vR*1.3+7.)*0.4; col*=0.72+0.56*mot;
        float kL=0.34*uScaleK, kS=0.55*uScaleK, h=0.5, alb=1., gap=0.; float lit=max(dot(normalize(vN),uSun),0.), NSTR=mix(1.,0.6,lit);
        vec3 vR0=vR; vec3 vR=vR0+(vec3(n3(vR0*0.55),n3(vR0*0.55+11.),n3(vR0*0.55+23.))-0.5)*0.45;   // a warped lattice: no fishnet rows
        if(uTexOn>0.5){
          float fa=1.-smoothstep(0.2,0.5,px*kS*8.), fb=1.-smoothstep(0.2,0.5,px*kL*8.);   // fade a pattern finer than a few pixels
          float hL=mix(0.55,tri(uScH,vR,w,kL).r,fb), hS=mix(0.55,tri(uScH,vR,w,kS).r,fa);
          float fm=smoothstep(0.2,0.8,fine+0.55*(n3(vR*0.7)-0.5));
          h=mix(hL,hS,fm);
          vec3 aL=lin3(texture(uScA,vec2(vR.y,-vR.z)*kL).rgb)*w.x+lin3(texture(uScA,vec2(vR.x,-vR.z)*kL).rgb)*w.y+lin3(texture(uScA,vec2(vR.x,-vR.y)*kL).rgb)*w.z;
          float l=dot(aL,vec3(.3,.59,.11)); alb=mix(1.,0.6+6.0*l,fb*(1.-fm*0.7));
          float hot=clamp((aL.r-aL.b-0.02)*6.,0.,1.)*(1.-fm);
          gap=1.-smoothstep(0.08,0.3,h);
          // the scales' own normals, in the bind pose, carried to the world by the skinned frame
          vec3 nr=normalize(mix(triNrm(vR,rn,w,kL)*vec3(1.),triNrm(vR,rn,w,kS),fm)*vec3(1.)+rn*0.0);
          vec3 dn=(mix(rn,nr,mix(fb,fa,fm)*NSTR)-rn)*(1.-0.85*smoothstep(0.66,0.76,zone));   // the plates carry their own relief, not scales
          vec3 qx=normalize(vQX), qz=normalize(vQZ - qx*dot(vQZ,qx)), qy=cross(qz,qx);
          n=normalize(n+qx*dn.x+qy*dn.y+qz*dn.z);
          // the Siege Drake's fire shows through his hide in a deliberate pattern: the throat, rib lines down the chest and flank,
          // the wing's joints. Only in the seams up close; at a distance, where the seams are under a pixel, their average glow.
          if(uIsObs>0.5){ float far=smoothstep(0.012,0.05,px*kL), g=mix(max(gap,hot*0.6),0.04,far), mk=max(uMolten,0.4);
            float throatM=smoothstep(0.68,0.8,zone)*smoothstep(5.,6.8,vR0.z)*(1.-smoothstep(12.8,13.8,vR0.z)), mid=1.-smoothstep(0.05,0.05+fwidth(vR0.x)*1.5,abs(vR0.x));
            float rib=1.-smoothstep(0.05,0.14,abs(fract(vR0.z*0.38+0.22*vR0.y+0.1*sin(vR0.y*2.))-0.5));
            float flankM=smoothstep(0.28,0.42,zone)*(1.-smoothstep(0.66,0.76,zone))*smoothstep(-4.5,-2.,vR0.z)*(1.-smoothstep(6.5,8.5,vR0.z));
            vec3 ax=abs(vR0); float jm=exp(-dot(ax-vec3(7.05,1.5,4.34),ax-vec3(7.05,1.5,4.34))/0.35)+exp(-dot(ax-vec3(13.02,1.5,6.01),ax-vec3(13.02,1.5,6.01))/0.25)+exp(-dot(ax-vec3(1.6,1.5,4.9),ax-vec3(1.6,1.5,4.9))/0.35);
            emi+=mk*(throatM*(mid*0.9+g*1.2)+rib*flankM*(0.32+g*1.4)+min(jm,1.)*(0.06+g*1.0)); }
        } else {
          h=0.5+0.5*sin(vR.z*6.)*sin(vR.y*6.+vR.x*6.);
        }
        // belly plates: overlapping bands, the rear edge proud, the seam between them dark (molten on the siege drake)
        float plate=smoothstep(0.66,0.76,zone);   // wide transverse plates right across the underside
        if(plate>0.){ float pc=vUV.x*16.; float f=fract(pc); float hp=0.25+0.75*pow(f,0.6)*(1.-smoothstep(0.92,1.,f));
          h=mix(h,hp,plate); col=mix(col,uBelly*(0.86+0.24*hash(vec2(floor(pc),3.)))*(0.9+0.2*mot),plate);
          float fwp=fwidth(pc), seam=(1.-smoothstep(0.,0.06+fwp*1.5,f))/(1.+fwp*6.); emi+=uMolten*plate*seam*1.5*smoothstep(0.45,0.62,n3(vR0*vec3(1.4,1.4,0.35))+0.15); }
        // the plates are broad enough for a bump from screen derivatives
        if(plate>0.){ float hp=h*plate; vec3 dpx=dFdx(vWP), dpy=dFdy(vWP); float hx=dFdx(hp), hy=dFdy(hp); vec3 r1=cross(dpy,n), r2=cross(n,dpx); float det=dot(dpx,r1);
          vec3 g=sign(det)*(hx*r1+hy*r2); n=normalize(abs(det)*n-g*0.1); }
        base=col*alb*(0.5+0.7*h)*(1.-0.42*gap*(1.-0.65*lit));
        spec=mix(0.06,0.5,h)*(uIsObs>0.5?1.15:1.); gloss=mix(24.,90.,h); env=mix(0.06,0.22,h)*(uIsObs>0.5?0.55:1.)*(1.-plate*0.5);
      } else if(m<1.5){
        // the eye: a hot iris, darker at the rim, and a slit pupil
        vec3 ec=vec3(sign(vR.x)*0.5,0.33,15.5); vec3 d=normalize(vR-ec); float out_=abs(d.x);
        float pupil=(1.-smoothstep(0.07,0.13,abs(d.z)))*smoothstep(0.55,0.75,out_);
        vec3 c=uEye*(1.2+2.4*smoothstep(0.3,0.95,out_))*(1.-0.92*pupil)+uTint*0.3;
        c+=SUNC*pow(max(dot(reflect(-v,n),uSun),0.),60.)*1.5;
        o=vec4(applyFog(c,vWP),1.); return;
      } else if(m<2.5){
        // membrane: leathery, veined, creased along the span, light through it from behind
        float t=vUV.x, pv=fract(vUV.y), pan=floor(vUV.y);
        base=mix(uMem2,uMem,clamp(0.25+0.75*(1.-pv*0.5)*(1.-t*0.5),0.,1.));
        // veins run out along the span from the bones and fork toward the trailing edge
        vec2 q=vec2(pv*5.+pan*17.3, t*0.7);
        float f1=vnoise(q+vec2(vnoise(q*vec2(1.,3.))*0.35,0.)), f2=vnoise(q*vec2(2.4,1.8)+9.+vec2(vnoise(q*vec2(2.,5.))*0.3,0.));
        float l1=abs(f1-0.5), l2=abs(f2-0.5), fw1=fwidth(f1)+0.004, fw2=fwidth(f2)+0.003;
        float vein=max(1.-smoothstep(0.008,0.008+fw1,l1), (1.-smoothstep(0.005,0.005+fw2,l2))*0.45)*smoothstep(0.03,0.15,t);
        float crease=vnoise(vec2(pv*38.+pan*11.,t*3.))*0.6+vnoise(vec2(pv*90.,t*7.+pan))*0.4;
        float edge=smoothstep(0.08,0.0,pv)+smoothstep(0.92,1.,pv), thin=sin(3.1416*pv)*(0.6+0.4*vnoise(vec2(pv*3.+pan*5.,t*4.)));
        base*=(1.-0.22*vein)*(0.8+0.3*crease)*(1.-0.35*edge)*(0.75+0.5*vnoise(vec2(t*9.,pv*4.+pan*7.)));
        { float hh=crease*0.5+vein*0.6; vec3 dpx=dFdx(vWP), dpy=dFdy(vWP); float hx=dFdx(hh), hy=dFdy(hh); vec3 r1=cross(dpy,n), r2=cross(n,dpx); float det=dot(dpx,r1);
          n=normalize(abs(det)*n-sign(det)*(hx*r1+hy*r2)*0.02); }
        trans=(1.-0.8*vein)*(1.-0.6*edge)*(0.35+0.9*thin); spec=0.22; gloss=26.;
      } else if(m<3.5){
        float deep=smoothstep(16.8,14.0,vR.z), throat=smoothstep(15.3,13.9,vR.z); base=vec3(0.12,0.03,0.03)*(1.-0.85*deep); spec=0.7; gloss=40.; env=0.1;
        base*=0.85+0.3*vnoise(vR.xz*vec2(14.,6.)); emi=max(uMolten,uIsObs*0.6)*1.6*pow(throat,1.5)*smoothstep(0.,0.3,uJaw);
      } else if(m>5.5){
        float throat=smoothstep(15.6,14.1,vR.z), groove=1.-smoothstep(0.,0.03,abs(vR.x));
        base=vec3(0.26,0.07,0.08)*(1.-0.6*throat)*(1.-0.3*groove)*(0.85+0.3*vnoise(vR.xz*vec2(20.,9.))); spec=0.9; gloss=50.; env=0.12;
        emi=max(uMolten,uIsObs*0.6)*0.9*throat*throat*smoothstep(0.,0.3,uJaw);
      } else {
        // horn, claw, spine, tooth: dark at the root, pale toward the tip, with growth rings
        float u=vUV.x; float ring=0.88+0.12*sin(u*70.+vnoise(vR.xy*9.)*3.);
        base=m<4.5 ? mix(uDorsal*1.2+0.02,uBone,smoothstep(0.1,0.9,u))*ring : uBone*1.05;
        spec=0.6; gloss=60.; env=0.25;
      }
      float sh=shadowAt(vWP,n); vec3 hv=normalize(uSun+v);
      float ndl=dot(n,uSun), dif=max(ndl,0.)*sh, wrap=max(ndl*0.6+0.4,0.)*mix(0.35,1.,sh);
      vec3 amb=mix(vec3(0.12,0.13,0.18),vec3(0.33,0.41,0.58),n.y*.5+.5)*mix(0.75,1.,zone);   // the belly catches bounce from the snow
      amb+=vec3(0.16,0.15,0.14)*max(-n.y,0.)*0.8;
      vec3 c=base*(amb+SUNC*mix(dif,wrap,0.25));
      if(trans>0.){ float bl=max(dot(-n,uSun),0.)*mix(0.35,1.,sh); float fs=pow(max(dot(-v,uSun),0.),4.);
        vec3 tc=mix(vec3(dot(uMem,vec3(.3,.59,.11))),uMem,0.8)*vec3(1.05,0.95,0.8); c+=tc*SUNC*trans*(bl*0.38+fs*0.42); }
      float fr=0.04+0.96*pow(1.-max(dot(n,v),0.),5.);
      c+=SUNC*pow(max(dot(n,hv),0.),gloss)*spec*sh*(0.6+fr*2.);
      c+=skyCol(reflect(-v,n))*min(fr,0.6)*env*mix(0.45,1.,sh);   // the sky in the scales: what gives a black hide its form
      { vec3 pl=pointL(vWP,n); c+=base*pl/(1.+0.45*max(pl.r,max(pl.g,pl.b))); }
      float rim=pow(1.-max(dot(n,v),0.),3.), back=0.12+0.88*pow(max(dot(-v,uSun),0.),1.5); c+=vec3(1.0,0.84,0.66)*rim*back*(uIsObs>0.5?0.75:0.35)*mix(0.4,1.,sh)*(m>1.5&&m<2.5?0.4:1.);
      float fz=smoothstep(0.35,0.65,vnoise(vWP.xz*1.7+vWP.y*1.3));
      c=mix(c,vec3(0.78,0.9,1.0)*(amb*1.5+SUNC*dif)+vec3(0.6,0.85,1.)*pow(max(dot(n,hv),0.),90.)*sh*1.5,clamp(uFrost*(0.55+0.45*fz),0.,1.));
      c=mix(c,c*0.15,uBurn*0.85); emi+=uBurn*smoothstep(.72,.86,vnoise(vWP.xz*2.5+vWP.y*2.+uTime*.6))*.36;
      c+=vec3(1.0,0.34,0.06)*emi*3.2+uTint*(0.12+1.4*rim);
      c+=uBrood*(base*.21+vec3(.035,.27,.29)*rim);
      if(any(isnan(c))||any(isinf(c))) c=base*.5;
      o=vec4(applyFog(c,vWP),1.);}`, ['aP','aN','aR','aUV','aA','aRN','aQX','aQZ']);
function makeDragon8(cfg, cname){
  const D = DRG8, C8 = CFG8[cname], nV = D.nV, B = { chest:C8.chest, girth:C8.girth, head:C8.head, legs:C8.legs, tailK:C8.tailK, wing:C8.wing, hang:C8.hang, horns:C8.horns };
  // the variant's bind pose: the spines grown or shrunk about their roots
  const R0 = new Float32Array(D.P); for (let i = 0; i < D.SI.length; i++) { const v = D.SI[i] * 3; for (let a = 0; a < 3; a++) R0[v + a] += (C8.spike - 1) * D.SD[i * 3 + a]; }
  const R = cfg.pouch ? new Float32Array(R0) : R0;
  const PA = new Float32Array(nV * 3), NA = new Float32Array(nV * 3), XA = new Float32Array(nV * 3), ZA = new Float32Array(nV * 3), M = new Float32Array(RIG8.NB * 12), NM = new Float32Array(RIG8.NB * 9);
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  const pb = buffer(PA, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); attrib(0, pb, 3);
  const nb = buffer(NA, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); attrib(1, nb, 3);
  attrib(2, D.gb.rest, 3); attrib(3, D.gb.uv, 2); attrib(4, D.gb.attr, 4); attrib(5, D.gb.rn, 3);
  const xb = buffer(XA, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); attrib(6, xb, 3); const zb = buffer(ZA, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); attrib(7, zb, 3);
  if (!D.gb.idx) D.gb.idx = buffer(D.idx, gl.ELEMENT_ARRAY_BUFFER); else gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, D.gb.idx);
  gl.bindVertexArray(null);
  const out = {}; let lastPouch = -1;
  function update(pose){
    const o = RIG8.skin(pose, B, M, NM); Object.assign(out, o);
    if (cfg.pouch && pose.pouch !== lastPouch) { lastPouch = pose.pouch; R.set(R0); for (let i = 0; i < D.PI.length; i++) { const v = D.PI[i] * 3; for (let a = 0; a < 3; a++) R[v + a] += pose.pouch * D.PD[i * 3 + a]; } }
    const BI = D.BI, W = D.W, N0 = D.N, A = D.A, bill = (0.7 * -(pose.billow || 0) - 0.45) * C8.wing;
    for (let i = 0; i < nV; i++) { const i3 = i * 3, i4 = i * 4, x = R[i3], y = R[i3+1], z = R[i3+2], nx = N0[i3], ny = N0[i3+1], nz = N0[i3+2];
      let px = 0, py = 0, pz = 0, qx = 0, qy = 0, qz = 0, ax = 0, ay = 0, az = 0, cx = 0, cy = 0, cz = 0;
      for (let k = 0; k < 4; k++) { const w = W[i4 + k]; if (w === 0) continue; const b = BI[i4 + k], m = b * 12, q = b * 9;
        px += w * (M[m]*x + M[m+3]*y + M[m+6]*z + M[m+9]); py += w * (M[m+1]*x + M[m+4]*y + M[m+7]*z + M[m+10]); pz += w * (M[m+2]*x + M[m+5]*y + M[m+8]*z + M[m+11]);
        qx += w * (NM[q]*nx + NM[q+3]*ny + NM[q+6]*nz); qy += w * (NM[q+1]*nx + NM[q+4]*ny + NM[q+7]*nz); qz += w * (NM[q+2]*nx + NM[q+5]*ny + NM[q+8]*nz);
        ax += w * M[m]; ay += w * M[m+1]; az += w * M[m+2]; cx += w * M[m+6]; cy += w * M[m+7]; cz += w * M[m+8]; }
      const l = 1 / (Math.sqrt(qx*qx + qy*qy + qz*qz) || 1); qx *= l; qy *= l; qz *= l;
      const bw = A[i4 + 3]; if (bw > 0) { const d = bw / 255 * bill; px += qx * d; py += qy * d; pz += qz * d; }   // the membrane cups against the air
      PA[i3] = px; PA[i3+1] = py; PA[i3+2] = pz; NA[i3] = qx; NA[i3+1] = qy; NA[i3+2] = qz; XA[i3] = ax; XA[i3+1] = ay; XA[i3+2] = az; ZA[i3] = cx; ZA[i3+1] = cy; ZA[i3+2] = cz; }
    gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, PA); gl.bindBuffer(gl.ARRAY_BUFFER, nb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, NA);
    gl.bindBuffer(gl.ARRAY_BUFFER, xb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, XA); gl.bindBuffer(gl.ARRAY_BUFFER, zb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, ZA);
  }
  const probe = (pose) => { const o = RIG8.solve(pose, B).out; return { mouth:o.mouth.slice(), head:o.head.slice(), chest:o.chest.slice() }; };
  Object.assign(out, RIG8.solve(defaultPose(), B).out);
  return { v8:true, vao, count:D.nI, itype:D.big ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, out, probe, update, c8:C8 };
}
// the dragon material's per-variant uniforms
function dragon8Uniforms(u, C8){ gl.uniform3fv(u.uDorsal, C8.dorsal); gl.uniform3fv(u.uFlank, C8.flank); gl.uniform3fv(u.uBelly, C8.belly); gl.uniform3fv(u.uMem, C8.mem); gl.uniform3fv(u.uMem2, C8.mem2);
  gl.uniform3fv(u.uBone, C8.bone); gl.uniform3fv(u.uEye, C8.eye); }
