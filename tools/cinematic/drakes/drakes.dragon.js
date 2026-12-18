
/* =====================================================================================================
   THE DRAGONS: one generator, rebuilt on the CPU each frame. A jaw that opens, horns, legs, finger-boned
   wings with scalloped membranes, a pouch. Topology is recorded on the first build and only the positions
   move after that, so the index buffer, colours and surface coordinates are uploaded once.
   ===================================================================================================== */
const PROG_D = {
  drg: program(`in vec3 aP; in vec3 aN; in vec4 aC; in vec2 aUV; uniform mat4 uVP; uniform mat4 uM; out vec3 vWP; out vec3 vN; out vec4 vC; out vec2 vUV;
    void main(){vec4 w=uM*vec4(aP,1.);vWP=w.xyz;vN=mat3(uM)*aN;vC=aC;vUV=aUV;gl_Position=uVP*w;}`,
    `in vec3 vWP; in vec3 vN; in vec4 vC; in vec2 vUV; out vec4 o; uniform vec3 uTint; uniform float uBrood; uniform float uMolten; uniform float uFrost; uniform float uBurn; uniform float uScaleK; uniform float uIsObs; uniform float uJaw;
    vec3 vorc(vec2 p){ vec2 i=floor(p), f=fract(p); float d1=8., d2=8., id=0.;
      for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(float(x),float(y)); vec2 c=i+g; vec2 q=vec2(hash(c),hash(c+17.3))*0.7+0.15; vec2 r=g+q-f; float d=dot(r,r);
        if(d<d1){d2=d1;d1=d;id=hash(c+5.1);} else if(d<d2) d2=d; }
      return vec3(sqrt(d1), sqrt(d2)-sqrt(d1), id); }
    void main(){
      vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; vec3 v=normalize(uCam-vWP); vec3 base=vC.rgb; float m=vC.a;
      if(m>6.5&&m<7.5&&uJaw<0.08){ m=6.; base=vec3(0.12,0.11,0.11); }   // a shut mouth is just more scales
      if(m>0.5&&m<1.5){ o=vec4(applyFog(base*4.0+uTint*0.3,vWP),1.); return; }
      float sh=shadowAt(vWP,n); vec3 hv=normalize(uSun+v);
      float spec=0.1, emi=0.;
      if(m>5.5&&m<6.5&&uTexOn>0.5){
        // Nano Banana scales with parallax occlusion: the plates have real depth and hide one another
        vec2 uv=vec2(vUV.x*0.15, vUV.y*1.6)*uScaleK;
        vec3 dp1=dFdx(vWP), dp2=dFdy(vWP); vec2 du1=dFdx(uv), du2=dFdy(uv);
        vec3 dp2p=cross(dp2,n), dp1p=cross(n,dp1); vec3 Tt=dp2p*du1.x+dp1p*du2.x, Bt=dp2p*du1.y+dp1p*du2.y;
        float iv=inversesqrt(max(max(dot(Tt,Tt),dot(Bt,Bt)),1e-12)); mat3 TBN=mat3(Tt*iv,Bt*iv,n);
        vec3 vt=normalize(v*TBN);
        const int ST=24; float ly=1./float(ST); vec2 dl=vt.xy/max(vt.z,0.3)*0.05*ly;
        vec2 c2=uv; float dep=0.; float hh=1.-textureGrad(uScH,c2,du1,du2).r;
        for(int i=0;i<ST;i++){ if(dep>=hh) break; c2-=dl; hh=1.-textureGrad(uScH,c2,du1,du2).r; dep+=ly; }
        vec2 pv=c2+dl; float af=hh-dep, bf=(1.-textureGrad(uScH,pv,du1,du2).r)-dep+ly; c2=mix(c2,pv,clamp(af/(af-bf),0.,1.));
        vec3 alb=textureGrad(uScA,c2,du1,du2).rgb; alb*=alb;
        vec3 tn=textureGrad(uScN,c2,du1,du2).rgb*2.-1.; n=normalize(TBN*vec3(tn.xy,max(tn.z,0.2)));
        float ht=textureGrad(uScH,c2,du1,du2).r, hot=clamp((alb.r-alb.b-0.02)*5.,0.,1.);
        float belly=smoothstep(0.56,0.63,vUV.y)*(1.-smoothstep(0.87,0.94,vUV.y));
        if(uIsObs>0.5){ base=alb*1.9; emi=uMolten*hot*1.4; }
        else { float l=dot(alb,vec3(.3,.59,.11)); base=base*(0.22+3.2*l)*(1.-hot*0.7); }
        base*=mix(1.,1.25,belly); spec=0.25+0.55*ht;
      } else if(m>5.5&&m<6.5){
        vec2 q=vec2(vUV.x*1.8, vUV.y*16.0)*uScaleK; q.x+=floor(q.y)*0.5;
        vec3 vr=vorc(q);
        float belly=smoothstep(0.56,0.63,vUV.y)*(1.-smoothstep(0.87,0.94,vUV.y));
        float pl=fract(vUV.x*1.3); float hPlate=smoothstep(0.,0.2,pl)*(1.-smoothstep(0.8,1.,pl));
        float hScale=sqrt(clamp(vr.y*2.8,0.,1.));
        float h=mix(hScale,hPlate,belly);
        vec3 dpx=dFdx(vWP), dpy=dFdy(vWP); float hx=dFdx(h), hy=dFdy(h);
        vec3 r1=cross(dpy,n), r2=cross(n,dpx); float det=dot(dpx,r1);
        vec3 grad=sign(det)*(hx*r1+hy*r2); n=normalize(abs(det)*n-grad*0.05*uScaleK);
        base*=mix(0.8+0.36*vr.z, 0.92+0.14*hash(vec2(floor(vUV.x*1.3),3.)), belly)*(0.5+0.5*h);
        spec=mix(0.6,0.3,belly)*h;
        emi=uMolten*(1.-smoothstep(0.,0.05,vr.y))*(1.-belly)*smoothstep(0.45,0.65,vnoise(vUV*vec2(0.5,5.)+uTime*0.2))*(1.-smoothstep(12.,17.,vUV.x));   // cracks on the throat, chest and wing roots; the tail runs cool
      } else if(m>1.5&&m<2.5){
        float e=abs(fract(vUV.y)-0.5); float vein=smoothstep(0.42,0.49,e);
        float vn=smoothstep(0.47,0.5,vnoise(vUV*vec2(10.,5.)+floor(vUV.y)*7.))*0.7; base*=1.-0.4*max(vein,vn);
        spec=0.1; base*=0.85+0.3*vnoise(vUV*vec2(23.,9.));
      } else if(m>6.5&&m<7.5){ spec=0.9; base*=0.5; emi=uMolten*0.12*uJaw; }
      else if(m>7.5){ base*=0.82+0.18*sin(vUV.x*30.); spec=0.8; }
      float dif=max(dot(n,uSun),0.)*sh;
      vec3 amb=mix(vec3(0.12,0.13,0.18),vec3(0.31,0.39,0.55),n.y*.5+.5);
      vec3 c=base*(amb+SUNC*dif);
      if(m>1.5&&m<2.5){ float tr=pow(max(dot(-v,uSun),0.),3.)*0.45+max(dot(-n,uSun),0.)*0.22; c+=base*SUNC*tr*(0.5+0.5*sh); }
      c+=SUNC*pow(max(dot(n,hv),0.),56.)*spec*sh*1.4;
      { vec3 pl=pointL(vWP,n); c+=base*pl/(1.+0.45*max(pl.r,max(pl.g,pl.b))); }   // fire light, with a soft knee so a blast beside him lights him, not bleaches him
      float rim=pow(1.-max(dot(n,v),0.),3.); c+=vec3(1.0,0.82,0.62)*rim*0.32*(0.3+dif);
      float fz=smoothstep(0.35,0.65,vnoise(vWP.xz*1.7+vWP.y*1.3));
      c=mix(c,vec3(0.78,0.9,1.0)*(amb*1.5+SUNC*dif)+vec3(0.6,0.85,1.)*pow(max(dot(n,hv),0.),90.)*sh*1.5,clamp(uFrost*(0.55+0.45*fz),0.,1.));
      c=mix(c,c*0.15,uBurn*0.85); emi+=uBurn*smoothstep(.72,.86,vnoise(vWP.xz*2.5+vWP.y*2.+uTime*.6))*.36;
      c+=vec3(1.0,0.34,0.06)*emi*3.2+uTint*(0.12+1.4*rim);   // a hit flashes the edges, it does not fill the body
      // Cold bounce under the gold pouch. Keep the teal even in deep shadow.
      c+=uBrood*(vC.rgb*.21+vec3(.035,.27,.29)*rim);
      // A degenerate scale UV can poison a whole tile of half-float bloom.
      if(any(isnan(c))||any(isinf(c))) c=vC.rgb*.5;
      o=vec4(applyFog(c,vWP),1.);}`, ['aP','aN','aC','aUV']),
};
function rotAround(p, c, axis, ang){ const v = V.sub(p, c), k = axis, cs = Math.cos(ang), sn = Math.sin(ang);
  const r = V.add(V.add(V.mul(v, cs), V.mul(V.cross(k, v), sn)), V.mul(k, V.dot(k, v) * (1 - cs))); return V.add(c, r); }
function prof(s, B){ const k = (a, b, x) => clamp((x - a) / (b - a), 0, 1), ch = ((B && B.chest) || 1) * 1.05, hd = ((B && B.head) || 1) * 1.45; let w, h;
  // v4: a long wedge head, a long neck, a keel-deep torso (taller than wide), haunches, a tail thick at the root.
  if (s < 0.07) { w = (0.22 + 1.13 * Math.pow(s / 0.07, 0.8)) * hd; h = 0.66; }   // a wedge, not a ball
  else if (s < 0.12) { w = 1.35 * hd - (1.35 * hd - 0.98) * k(0.07, 0.12, s); h = 0.8 + 0.2 * k(0.07, 0.12, s); }
  else if (s < 0.28) { w = 0.98 + (0.45 * ch) * Math.pow(k(0.12, 0.28, s), 1.6); h = 1.1; }   // a slender throat that thickens into the shoulders
  else if (s < 0.36) { w = 0.85 + 0.45 * ch + 1.0 * ch * Math.sin(k(0.28, 0.36, s) * Math.PI / 2); h = 1.05 + 0.35 * k(0.28, 0.36, s); }
  else if (s < 0.50) { w = 0.85 + 1.45 * ch - 0.35 * ch * k(0.36, 0.50, s); h = 1.4 - 0.15 * k(0.36, 0.50, s); }
  else if (s < 0.58) { w = 0.85 + 1.1 * ch + 0.15 * ch * Math.sin(k(0.50, 0.58, s) * Math.PI); h = 1.25 - 0.2 * k(0.50, 0.58, s); }
  else { w = (0.85 + 1.1 * ch) * Math.pow(1 - k(0.58, 1, s), 0.95) + 0.06; h = 1.05; }   // thick at the root
  return [w * 1.35, w * 1.35 * h]; }
const DL = 26;
function spineAt(s, pose){ const t = pose.t, u = pose.und;
  const xz = 0.7 * DL * (0.12 - Math.min(s, 0.12)) + 0.55 * DL * (0.28 - clamp(s, 0.12, 0.28));   // a longer head and neck in front of the shoulders
  /* v6 (benchmark): the tail is a whip, not a rod: a slow side sway about ten times larger, and a vertical lag behind the body's heave (base 0.2 s, tip 0.45 s) */
  const q = s > 0.58 ? (s - 0.58) / 0.42 : 0, tw = q * q;
  let x = Math.sin(t*1.6 - s*4.4)*0.32*s*s*u + Math.sin(t*1.1 - s*3.2)*2.6*tw*u + (s > 0.58 ? Math.sin((s - 0.58) / 0.42 * Math.PI * 1.4 + 0.4) * 1.3 * Math.min(1, (s - 0.58) * 5) : 0), y = Math.sin(t*2.4 - s*6.2)*0.3*s*u + Math.sin(t*2.0)*0.1*(1-s)*u, z = xz + (s < 0.58 ? (0.5 - s) * DL : (0.5 - 0.58) * DL - (s - 0.58) * DL * (pose.tailK || 0.95));
  y -= ((pose.tb1 || 0) * (1 - q) + (pose.tb2 || 0) * q) * 1.7 * Math.pow(q, 1.4) * u;
  if (s < 0.34) { const w = Math.pow((0.34 - s) / 0.34, 1.5); x += pose.yaw*w*DL*0.3; y += pose.pitch*w*DL*0.3 + (pose.hs || 0) * w; z -= (Math.abs(pose.yaw) + Math.abs(pose.pitch))*w*DL*0.07; }
  if (pose.limp) { y -= pose.limp * Math.sin(s * Math.PI) * 2.2; x += pose.limp * Math.sin(s * 5 + t * 2) * 0.8; }
  return [x, y, z]; }
function defaultPose(){ return { t:0, und:1, flap:0, fold:0, curl:0, jaw:0, yaw:0, pitch:0, limp:0, dangle:0, pouch:1, billow:0, hs:0, tb1:0, tb2:0 }; }
function makeDragon(cfg){
  const NS = 128, RS = 40;   // v7: twice the rings and sides, so the silhouette curves instead of faceting
  let rec = true, vi = 0, PA = null;
  const P = [], C = [], UV = [], I = [];
  const vtx = (p, col, mat, u, v) => { if (rec) { P.push(p[0], p[1], p[2]); C.push(col[0], col[1], col[2], mat); UV.push(u, v); } else { PA[vi*3] = p[0]; PA[vi*3+1] = p[1]; PA[vi*3+2] = p[2]; } return vi++; };
  const tri = (a, b, c) => { if (rec) I.push(a, b, c); };
  const quad = (a, b, c, d) => { tri(a, b, c); tri(a, c, d); };
  const WELD = [];   // v7: ring seams share a normal, so no lit crease runs down the body
  function tube(pts, radii, n, col, mat, ulen){
    let prev = -1; const uk = ulen === undefined ? 0.5 : ulen / Math.max(1, pts.length - 1);
    for (let i = 0; i < pts.length; i++) { const a = pts[Math.max(0, i-1)], b = pts[Math.min(pts.length-1, i+1)]; const T = V.norm(V.sub(b, a));
      const ref = Math.abs(T[1]) < 0.9 ? [0,1,0] : [1,0,0]; const R = V.norm(V.cross(ref, T)), U = V.cross(T, R); const base = vi;
      for (let k = 0; k < n; k++) { const ang = k / n * Math.PI * 2; vtx(V.add(pts[i], V.add(V.mul(R, Math.cos(ang) * radii[i]), V.mul(U, Math.sin(ang) * radii[i]))), col, mat, i * uk, k / n); }
      if (prev >= 0) for (let k = 0; k < n; k++) quad(prev + k, prev + (k+1) % n, base + (k+1) % n, base + k);
      prev = base; }
    const tip = vtx(V.add(pts[pts.length-1], V.mul(V.norm(V.sub(pts[pts.length-1], pts[pts.length-2])), radii[radii.length-1] * 3 + 0.1)), col, mat, pts.length * uk, 0);
    for (let k = 0; k < n; k++) tri(prev + k, prev + (k+1) % n, tip);
  }
  const octa = (c, r, col, mat) => { const b = vi; const d = [[r,0,0],[-r,0,0],[0,r,0],[0,-r,0],[0,0,r],[0,0,-r]]; for (const q of d) vtx(V.add(c, q), col, mat, 0, 0);
    [[0,2,4],[2,1,4],[1,3,4],[3,0,4],[2,0,5],[1,2,5],[3,1,5],[0,3,5]].forEach(([a, e, f]) => tri(b+a, b+e, b+f)); };
  const mix3 = (a, b, k) => [a[0] + (b[0]-a[0])*k, a[1] + (b[1]-a[1])*k, a[2] + (b[2]-a[2])*k];
  /* v7 detail helpers. Catmull-Rom through a few control points, so limbs and horns bend instead of kinking at each joint */
  const crPts = (pts, sub) => { const out = [], n = pts.length;
    for (let i = 0; i < n - 1; i++) { const p0 = pts[Math.max(0, i-1)], p1 = pts[i], p2 = pts[i+1], p3 = pts[Math.min(n-1, i+2)];
      for (let j = 0; j < sub; j++) { const t = j / sub, t2 = t * t, t3 = t2 * t;
        out.push([0, 1, 2].map((a) => 0.5 * (2*p1[a] + (-p0[a] + p2[a]) * t + (2*p0[a] - 5*p1[a] + 4*p2[a] - p3[a]) * t2 + (-p0[a] + 3*p1[a] - 3*p2[a] + p3[a]) * t3))); } }
    out.push(pts[n-1].slice()); return out; };
  const crRad = (r, sub) => { const out = []; for (let i = 0; i < r.length - 1; i++) for (let j = 0; j < sub; j++) out.push(r[i] + (r[i+1] - r[i]) * j / sub); out.push(r[r.length-1]); return out; };
  const stube = (pts, radii, n, col, mat, sub) => tube(crPts(pts, sub), crRad(radii, sub), n, col, mat, (pts.length - 1) * 0.5);   // same surface coordinates as the coarse tube, so the scales keep their size
  const sphere = (c, r, col, mat, la, lo) => { const b = vi;
    for (let i = 0; i <= la; i++) { const th = Math.PI * i / la; for (let j = 0; j < lo; j++) { const ph = 2 * Math.PI * j / lo; vtx([c[0] + r * Math.sin(th) * Math.cos(ph), c[1] + r * Math.cos(th), c[2] + r * Math.sin(th) * Math.sin(ph)], col, mat, i / la, j / lo); } }   // laid out like a tube's coordinates, so the scales match the limb they sit on
    for (let i = 0; i < la; i++) for (let j = 0; j < lo; j++) { const a = b + i * lo + j, a2 = b + i * lo + (j + 1) % lo; quad(a, a + lo, a2 + lo, a2); } };
  // a four-sided spike with a real base, not a flat card that vanishes edge-on
  const spike = (base, dA, dB, tip, col, colT, mat) => { const b = vi; vtx(V.add(base, dA), col, mat, 0, 0); vtx(V.add(base, dB), col, mat, 0, 0); vtx(V.sub(base, dA), col, mat, 0, 0); vtx(V.sub(base, dB), col, mat, 0, 0);
    const t = vtx(tip, colT, mat, 0, 1); for (let k = 0; k < 4; k++) tri(b + k, b + (k + 1) % 4, t); };
  let out = {};
  const prof0 = prof, B = cfg.body || {};
  function gen(pose){
    vi = 0; pose.tailK = (B.tail || 0.72) * 1.3; const prof = (s) => prof0(s, B);
    const ss = [], sp = [], fr = [];
    for (let i = 0; i < NS; i++) { const s = Math.pow(i / (NS - 1), 1.3); ss.push(s); sp.push(spineAt(s, pose)); }
    for (let i = 0; i < NS; i++) { const T = V.norm(V.sub(sp[Math.max(0, i-1)], sp[Math.min(NS-1, i+1)])); const R = V.norm(V.cross([0,1,0], T)); fr.push([T, R, V.cross(T, R)]); }
    const idxOf = (s) => { let i = 0; while (i < NS - 1 && ss[i] < s) i++; return i; };
    const hi = idxOf(0.10), hinge = V.add(sp[hi], V.mul(fr[hi][2], -0.25 * prof(0.10)[1])), jawAxis = fr[hi][1];
    const ringBase = vi;
    for (let i = 0; i < NS; i++) { const s = ss[i], [T, R, U] = fr[i], [w, h] = prof(s);
      for (let k = 0; k <= RS; k++) { const a = k / RS * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
        let rh = h; if (cfg.pouch && s > 0.36 && s < 0.52 && sa < 0) rh *= 1 + 0.6 * Math.sin(Math.PI * (s - 0.36) / 0.16) * (-sa) * pose.pouch;
        let p = V.add(sp[i], V.add(V.mul(R, ca * w), V.mul(U, sa * rh)));
        const mouth = s < 0.10 && Math.abs(sa) < 0.24;
        if (s < 0.10 && sa < -0.02 && pose.jaw > 0) p = rotAround(p, hinge, jawAxis, pose.jaw * (0.4 + 0.6 * (0.10 - s) / 0.10 + 0.4));
        const col = mouth ? [0.32, 0.04, 0.04] : sa > 0.3 ? mix3(cfg.flank, cfg.dorsal, Math.min(1, (sa - 0.3) / 0.4)) : sa < -0.4 ? mix3(cfg.flank, cfg.belly, Math.min(1, (-sa - 0.4) / 0.3)) : cfg.flank;
        vtx(p, col, mouth ? 7 : 6, s * DL, k / RS); }
      if (rec) WELD.push([ringBase + i * (RS + 1), ringBase + i * (RS + 1) + RS]);
      if (i > 0) { const a0 = ringBase + (i - 1) * (RS + 1), b0 = ringBase + i * (RS + 1); for (let k = 0; k < RS; k++) quad(a0 + k, b0 + k, b0 + k + 1, a0 + k + 1); } }
    // v7: a rounded muzzle, five rings closing over the nose, not a fan to a point
    { const [T0, R0, U0] = fr[0], [w0, h0] = prof(ss[0]), NC = 5, L = 1.5; let prev = ringBase;
      for (let c = 1; c <= NC; c++) { const th = c / NC * Math.PI / 2, base = vi, cs = Math.cos(th), sn = Math.sin(th);
        for (let k = 0; k <= RS; k++) { const a = k / RS * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
          let p = V.add(sp[0], V.add(V.mul(T0, L * sn), V.add(V.mul(R0, ca * w0 * cs), V.mul(U0, sa * h0 * cs - 0.25 * sn))));
          if (sa < -0.02 && pose.jaw > 0) p = rotAround(p, hinge, jawAxis, pose.jaw * 1.4);
          const mouth = Math.abs(sa) < 0.24 * cs + 0.02;
          const col = mouth ? [0.32, 0.04, 0.04] : sa > 0.3 ? mix3(cfg.flank, cfg.dorsal, Math.min(1, (sa - 0.3) / 0.4)) : sa < -0.4 ? mix3(cfg.flank, cfg.belly, Math.min(1, (-sa - 0.4) / 0.3)) : cfg.flank;
          vtx(p, col, mouth ? 7 : 6, -0.1 * c, k / RS); }
        if (rec) WELD.push([base, base + RS]);
        for (let k = 0; k < RS; k++) quad(base + k, prev + k, prev + k + 1, base + k + 1); prev = base; }
      for (const sd of [-1, 1]) { const th = 0.62, q = V.add(sp[0], V.add(V.mul(T0, L * Math.sin(th)), V.add(V.mul(R0, sd * w0 * Math.cos(th) * 0.5), V.mul(U0, h0 * Math.cos(th) * 0.72 - 0.25 * Math.sin(th))))); sphere(q, 0.1, [0.02, 0.02, 0.02], 7, 4, 8); } }   // nostrils, set into the top of the muzzle
    const tl = ringBase + (NS - 1) * (RS + 1), tip = vtx(V.add(sp[NS-1], V.mul(fr[NS-1][0], -0.8)), cfg.dorsal, 6, DL, 0.25); for (let k = 0; k < RS; k++) tri(tip, tl + k, tl + k + 1);
    const at = (s) => { const i = idxOf(s); return { p:sp[i], T:fr[i][0], R:fr[i][1], U:fr[i][2], w:prof(s)[0], h:prof(s)[1] }; };
    // teeth: an upper row hanging, a lower row that rides the jaw
    for (const side of [-1, 1]) for (let j = 0; j < 5; j++) { const q = at(0.012 + 0.017 * j), base = V.add(q.p, V.add(V.mul(q.R, side * q.w * 0.92), V.mul(q.U, -0.06 * q.h)));
      spike(base, V.mul(q.T, 0.16), V.mul(q.R, 0.1), V.add(base, V.mul(q.U, -0.5)), cfg.bone, cfg.bone, 8);
      let lb = V.add(q.p, V.add(V.mul(q.R, side * q.w * 0.85), V.mul(q.U, -0.3 * q.h))); let lt = V.add(lb, V.mul(q.U, 0.42));
      if (pose.jaw > 0) { const ang = pose.jaw * (0.4 + 0.6 * (0.10 - (0.012 + 0.017 * j)) / 0.10 + 0.4); lb = rotAround(lb, hinge, jawAxis, ang); lt = rotAround(lt, hinge, jawAxis, ang); }
      spike(lb, V.mul(q.T, 0.14), V.mul(q.R, 0.09), lt, cfg.bone, cfg.bone, 8); }
    // eyes and the brow over them
    for (const side of [-1, 1]) { const q = at(0.05); sphere(V.add(q.p, V.add(V.mul(q.R, side * q.w * 0.84), V.mul(q.U, q.h * 0.32))), 0.27, cfg.eye, 1, 8, 12);
      const b0 = V.add(q.p, V.add(V.mul(q.R, side * q.w * 0.86), V.mul(q.U, q.h * 0.62)));   // v7: a heavy brow ridge with a hooded edge, not one triangle
      stube([V.add(b0, V.mul(q.T, 0.7)), V.add(b0, V.add(V.mul(q.R, side * 0.2), V.mul(q.U, 0.12))), V.add(b0, V.add(V.mul(q.T, -0.75), V.mul(q.U, 0.08)))], [0.07, 0.2, 0.06], 8, cfg.dorsal, 6, 4);
      for (let j = 0; j < 3; j++) { const cb = V.add(q.p, V.add(V.mul(q.R, side * q.w * (0.95 - 0.04 * j)), V.add(V.mul(q.U, -q.h * 0.15), V.mul(q.T, -0.5 - 0.45 * j))));   // cheek spurs along the jaw line
        spike(cb, V.mul(q.T, 0.14), V.mul(q.U, 0.1), V.add(cb, V.add(V.mul(q.R, side * 0.22), V.mul(q.T, -0.55 - 0.1 * j))), cfg.dorsal, cfg.bone, 8); } }
    // horns
    for (const [s0, side, up, len, outK, r0] of cfg.horns) { const q = at(s0), root = V.add(q.p, V.add(V.mul(q.U, q.h * 0.55), V.mul(q.R, side * q.w * 0.5))); const pts = [], rad = [];
      for (let k = 0; k <= 5; k++) { const u = k / 5; pts.push(V.add(root, V.add(V.mul(q.T, -len * u), V.add(V.mul(q.U, up * len * u * (1 - 0.7 * u)), V.mul(q.R, side * outK * len * u))))); rad.push(r0 * (1 - u * 0.9)); }
      stube(pts, rad, 12, cfg.bone, 8, 3); }
    // the dorsal ridge
    for (let s = 0.11; s < 0.93; s += 0.03) { const q = at(s), hs = (0.35 + 1.0 * prof(s)[0] / 2.2) * cfg.spike, b = V.add(q.p, V.mul(q.U, q.h * 0.9));
      spike(b, V.mul(q.T, 0.38), V.mul(q.R, 0.1 + 0.06 * hs), V.add(b, V.add(V.mul(q.U, hs), V.mul(q.T, -0.6 * hs))), cfg.dorsal, cfg.bone, 8);
      const q2 = at(s + 0.015), b2 = V.add(q2.p, V.mul(q2.U, q2.h * 0.9)), h2 = hs * 0.45;   // a small spine between each pair of big ones
      spike(b2, V.mul(q2.T, 0.2), V.mul(q2.R, 0.07), V.add(b2, V.add(V.mul(q2.U, h2), V.mul(q2.T, -0.6 * h2))), cfg.dorsal, cfg.bone, 8); }
    // v4: two legs, not four. The wings ARE the arms (bat, pterosaur): six limbs is an insect's body plan.
    // Hind legs with heavy haunches, trailing back under the tail in flight like a bird's, swinging down and forward in a hover.
    const LEG = {};
    for (const side of [-1, 1]) { const q = at(0.55), lk = 2.6 * (B.legs || 1.5);
      const hip = V.add(q.p, V.add(V.mul(q.R, side * q.w * 0.62), V.mul(q.U, -q.h * 0.35)));
      const dn = clamp(Math.max(pose.dangle, B.hang || 0.15), 0, 1), L3 = (a, b) => V.add(V.mul(a, 1 - dn), V.mul(b, dn));
      const knee = V.add(hip, L3(V.add(V.mul(q.U, -0.9 * lk), V.mul(q.T, -1.3 * lk)), V.add(V.mul(q.U, -1.6 * lk), V.mul(q.T, 0.4 * lk))));
      const ankle = V.add(knee, L3(V.add(V.mul(q.U, -0.25 * lk), V.mul(q.T, -1.6 * lk)), V.add(V.mul(q.U, -1.3 * lk), V.mul(q.T, -0.5 * lk))));
      const toe = V.add(ankle, L3(V.add(V.mul(q.U, -0.1 * lk), V.mul(q.T, -0.9 * lk)), V.add(V.mul(q.U, -0.3 * lk), V.mul(q.T, 0.9 * lk))));
      LEG[side] = { hip, knee, ankle };
      stube([hip, V.lerp(hip, knee, 0.5), knee, ankle, toe], [1.05 * lk, 0.82 * lk, 0.55 * lk, 0.36 * lk, 0.2 * lk], 16, cfg.flank, 6, 4);
      for (let c = -1; c <= 1; c++) { const cb = V.add(toe, V.mul(q.R, c * 0.26 * lk)), tf = V.norm(V.sub(toe, ankle));
        const tip = V.add(cb, V.add(V.mul(tf, 0.7 * lk), V.mul(q.U, -0.35 * lk)));
        stube([cb, V.add(cb, V.add(V.mul(tf, 0.42 * lk), V.mul(q.U, -0.05 * lk))), tip], [0.11 * lk, 0.07 * lk, 0.015], 7, cfg.bone, 8, 3); } }   // hooked talons
    // the wings
    const wq = at(0.31), mouthLocal = V.add(at(0.0).p, V.add(V.mul(at(0.0).T, 1.0), V.mul(at(0.0).U, -0.35)));
    out.wingTips = [];
    for (const side of [-1, 1]) {
      const S0 = V.add(wq.p, V.add(V.mul(wq.R, side * wq.w * 0.5), V.mul(wq.U, wq.h * 0.55))), cw = cfg.wing;
      const phi = pose.flap, D = V.norm(V.add(V.mul(wq.R, side * Math.cos(phi)), V.mul(wq.U, Math.sin(phi)))), back = V.mul(wq.T, -1), fold = pose.fold;
      const elbow = V.add(S0, V.add(V.mul(D, 5.6 * cw * (1 - fold * 0.35)), V.mul(back, (0.6 + fold * 2.2) * cw)));
      /* v6 (benchmark): three segments, not one plane. The hand and the fingers follow the shoulder late and further, so the tip whips through a wider arc */
      const dirAt = (a) => V.norm(V.add(V.mul(wq.R, side * Math.cos(a)), V.mul(wq.U, Math.sin(a))));
      const D2 = pose.flap2 === undefined ? D : dirAt(pose.flap2), D3 = pose.flap3 === undefined ? D : dirAt(pose.flap3);
      const wd = V.norm(V.add(V.mul(D2, 1 - fold * 0.7), V.mul(wq.T, 0.28 - fold * 1.1)));
      const wrist = V.add(elbow, V.mul(wd, 6.2 * cw * (1 - fold * 0.3)));
      const Nw = V.mul(V.norm(V.cross(D2, wq.T)), -side);
      const betas = [0.12, 0.52, 0.95, 1.4], lens = [7.0, 7.8, 6.6, 5.2], K = 15, J = 10;   // v7: 2.5x the membrane grid
      const fingers = betas.map((b, f) => { let dir = V.norm(V.add(V.mul(D3, Math.cos(b)), V.mul(back, Math.sin(b)))); dir = V.norm(V.lerp(dir, back, fold * 0.75));
        const pts = []; for (let k = 0; k <= K; k++) { const u = k / K; pts.push(V.add(wrist, V.add(V.mul(dir, lens[f] * cw * u * (1 - fold * 0.5)), V.mul(Nw, pose.curl * lens[f] * cw * u * u * 0.14)))); } return pts; });
      out.wingTips.push(fingers[1][K]);
      const bill = -pose.billow;
      const panel = (A, B, pi) => { const base = vi;
        for (let k = 0; k <= K; k++) for (let j = 0; j <= J; j++) { const v = j / J, sc = 1 - 0.3 * Math.sin(Math.PI * v) * Math.pow(k / K, 1.5);   // v7: a deeper scallop between the fingers
          const kk = Math.min(K, k * sc); const k0 = Math.floor(kk), k1 = Math.min(K, k0 + 1), fk = kk - k0;
          const pa = V.lerp(A[k0], A[k1], fk), pb = V.lerp(B[k0], B[k1], fk);
          let p = V.lerp(pa, pb, v); p = V.add(p, V.mul(Nw, Math.sin(Math.PI * v) * Math.sin(Math.PI * k / K) * (0.7 * bill - 0.45) * cw));   // billow, and a constant sag between the fingers
          const dk = 1 - 0.5 * Math.pow(k / K, 2) * (0.6 + 0.4 * v); vtx(p, mix3(cfg.mem2, cfg.mem, Math.min(1, 0.35 + 0.65 * (1 - v) * (1 - k / K * 0.5))).map((x) => x * dk), 2, k / K, pi + v); }   // one skin: lighter at the root, darker at the trailing edge and tips
        for (let k = 0; k < K; k++) for (let j = 0; j < J; j++) { const a = base + k * (J + 1) + j; quad(a, a + J + 1, a + J + 2, a + 1); } };
      for (let f = 0; f < 3; f++) panel(fingers[f], fingers[f + 1], f);
      // the last sail runs from the shortest finger back along the flank and down the hind leg to the ankle: one skin, not insect panels
      const flank = []; for (let k = 0; k <= K; k++) { const u = k / K;
        if (u <= 0.6) { const q = at(0.30 + 0.23 * u / 0.6); flank.push(V.add(q.p, V.add(V.mul(q.R, side * q.w * 0.8), V.mul(q.U, q.h * 0.25)))); }
        else { const lg = LEG[side], f = (u - 0.6) / 0.4; flank.push(f < 0.5 ? V.lerp(lg.hip, lg.knee, f * 2) : V.lerp(lg.knee, lg.ankle, (f - 0.5) * 2)); } }
      const f3 = fingers[3].map((p, k) => V.lerp(k === 0 ? elbow : p, p, k === 0 ? 0 : 1)); f3[0] = wrist;
      const inner = []; for (let k = 0; k <= K; k++) inner.push(V.lerp(V.lerp(elbow, S0, 0.0), flank[k], 0));
      panel(fingers[3], flank.map((p, k) => k === 0 ? V.lerp(S0, wrist, 0.35) : p), 3);
      stube([S0, V.lerp(S0, elbow, 0.5), elbow, wrist], [1.6 * cw, 1.2 * cw, 0.88 * cw, 0.66 * cw], 16, cfg.dorsal, 6, 4);
      sphere(elbow, 0.9 * cw, cfg.dorsal, 6, 8, 14); sphere(wrist, 0.7 * cw, cfg.dorsal, 6, 8, 14);   // knuckles at the elbow and wrist
      for (let f = 0; f < 4; f++) stube(fingers[f].filter((_, k) => k % 5 === 0), [0.6, 0.42, 0.24, 0.07].map((r) => r * cw), 9, cfg.dorsal, 6, 4);
      stube([wrist, V.add(wrist, V.add(V.mul(wq.T, 1.1 * cw), V.mul(wq.U, 0.45 * cw))), V.add(wrist, V.add(V.mul(wq.T, 2.0 * cw), V.mul(wq.U, 0.25 * cw)))], [0.24 * cw, 0.14 * cw, 0.02], 7, cfg.bone, 8, 3);   // the thumb claw, hooked
    }
    // the tail's spade
    { const q = at(0.985), c0 = V.add(q.p, V.mul(q.T, -0.9)), ring = [q.p, V.add(q.p, V.add(V.mul(q.R, 1.4), V.mul(q.T, -0.6))), V.add(q.p, V.mul(q.T, -2.4)), V.add(q.p, V.add(V.mul(q.R, -1.4), V.mul(q.T, -0.6)))];   // v7: a spade with thickness
      const b = vi; ring.forEach((p, k) => vtx(p, k ? cfg.mem : cfg.dorsal, 8, 0, 0)); const up = vtx(V.add(c0, V.mul(q.U, 0.22)), cfg.dorsal, 8, 0, 0), dn = vtx(V.add(c0, V.mul(q.U, -0.22)), cfg.dorsal, 8, 0, 0);
      for (let k = 0; k < 4; k++) { tri(b + k, b + (k + 1) % 4, up); tri(b + (k + 1) % 4, b + k, dn); } }
    // the whelps riding in the pouch
    if (cfg.pouch) for (let k = 0; k < 4; k++) { const q = at(0.375 + 0.032 * k), r = 0.0001; /* the real whelps ride here now */ const hd = V.add(q.p, V.add(V.mul(q.U, -q.h * 1.62), V.add(V.mul(q.R, (k - 1.5) * 0.7), V.mul(q.T, 0.3))));
      octa(hd, r, [0.14, 0.62, 0.62], 6); octa(V.add(hd, V.mul(q.T, r * 1.1)), r * 0.55, [0.14, 0.62, 0.62], 6);
      for (const sd of [-1, 1]) octa(V.add(hd, V.add(V.mul(q.R, sd * r * 0.6), V.add(V.mul(q.T, r * 0.55), V.mul(q.U, r * 0.25)))), r * 0.2, [1, 0.8, 0.3], 1); }
    out.mouth = mouthLocal; out.head = at(0.05).p; out.chest = at(0.38).p;
  }
  gen(defaultPose()); rec = false; if (vi > 65535) throw new Error('dragon mesh too big for 16-bit indices: ' + vi);
  const nv = vi; PA = new Float32Array(P); const NA = new Float32Array(nv * 3);
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  const pb = buffer(PA, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); attrib(0, pb, 3);
  const nb = buffer(NA, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); attrib(1, nb, 3);
  attrib(2, buffer(new Float32Array(C)), 4); attrib(3, buffer(new Float32Array(UV)), 2);
  const IA = new Uint16Array(I); buffer(IA, gl.ELEMENT_ARRAY_BUFFER); gl.bindVertexArray(null);
  return { vao, count:IA.length, out,
    probe(pose){ gen(pose); return { mouth:out.mouth.slice(), head:out.head.slice(), chest:out.chest.slice() }; },
    update(pose){ gen(pose); NA.fill(0);
      for (let i = 0; i < IA.length; i += 3) { const a = IA[i]*3, b = IA[i+1]*3, c = IA[i+2]*3;
        const e1x = PA[b]-PA[a], e1y = PA[b+1]-PA[a+1], e1z = PA[b+2]-PA[a+2], e2x = PA[c]-PA[a], e2y = PA[c+1]-PA[a+1], e2z = PA[c+2]-PA[a+2];
        const nx = e1y*e2z - e1z*e2y, ny = e1z*e2x - e1x*e2z, nz = e1x*e2y - e1y*e2x;
        NA[a]+=nx; NA[a+1]+=ny; NA[a+2]+=nz; NA[b]+=nx; NA[b+1]+=ny; NA[b+2]+=nz; NA[c]+=nx; NA[c+1]+=ny; NA[c+2]+=nz; }
      for (const [a, b] of WELD) for (let j = 0; j < 3; j++) { const v = NA[a*3+j] + NA[b*3+j]; NA[a*3+j] = v; NA[b*3+j] = v; }
      gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, PA); gl.bindBuffer(gl.ARRAY_BUFFER, nb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, NA); } };
}
const CFG = {
  elder:{ dorsal:[0.10,0.24,0.20], flank:[0.20,0.46,0.36], belly:[0.86,0.74,0.48], mem:[0.40,0.33,0.15], mem2:[0.17,0.27,0.13], bone:[0.92,0.86,0.70], eye:[1.0,0.72,0.22], spike:1, wing:1,
    horns:[[0.07,-1,0.55,4.2,0.25,0.34],[0.07,1,0.55,4.2,0.25,0.34]], body:{ chest:1.0, head:1.05, tail:0.72, legs:1.5, hang:0.3 }, scaleK:1, molten:0 },
  mother:{ dorsal:[0.07,0.30,0.16], flank:[0.16,0.52,0.26], belly:[0.74,0.64,0.38], mem:[0.70,0.57,0.24], mem2:[0.26,0.38,0.15], bone:[0.95,0.90,0.74], eye:[1.0,0.86,0.36], spike:0.9, wing:1.05, pouch:true,
    horns:[[0.07,-1,0.8,3.4,0.35,0.3],[0.07,1,0.8,3.4,0.35,0.3]], body:{ chest:1.12, head:0.95, tail:0.76, legs:1.4, hang:0.25 }, scaleK:1, molten:0 },
  siege:{ dorsal:[0.05,0.045,0.05], flank:[0.085,0.072,0.07], belly:[0.30,0.15,0.09], mem:[0.36,0.075,0.035], mem2:[0.10,0.035,0.03], bone:[0.86,0.78,0.62], eye:[1.0,0.46,0.08], spike:1.5, wing:1.12,
    horns:[[0.07,-1,0.5,5.6,0.3,0.46],[0.07,1,0.5,5.6,0.3,0.46],[0.085,-1,0.15,3.4,0.6,0.28],[0.085,1,0.15,3.4,0.6,0.28],[0.03,-1,0.3,1.6,0.8,0.16],[0.03,1,0.3,1.6,0.8,0.16]], body:{ chest:1.45, head:1.2, tail:0.66, legs:1.8, hang:0.4 }, scaleK:1.3, molten:0.6 },
  whelp:{ dorsal:[0.08,0.32,0.36], flank:[0.14,0.62,0.62], belly:[0.92,0.80,0.52], mem:[0.14,0.60,0.58], mem2:[0.07,0.33,0.38], bone:[0.96,0.92,0.80], eye:[1.0,0.85,0.35], spike:0.7, wing:1,
    horns:[[0.07,-1,0.6,2.0,0.3,0.22],[0.07,1,0.6,2.0,0.3,0.22]], body:{ chest:1.1, head:1.45, tail:0.5, legs:1.3, hang:0.1 }, scaleK:0.8, molten:0 },
};
