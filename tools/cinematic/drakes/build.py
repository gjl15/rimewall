import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
def read(name):
    return (HERE / name).read_text(encoding='utf-8')

src = read('whelp.src.html').split('\n')
def find(prefix):
    for i, l in enumerate(src):
        if l.startswith(prefix): return i
    raise SystemExit('missing ' + prefix)
a = find('/* ---------------- math ---------------- */'); b = find('/* ---------------- the whelp (the cinematic')
mid = '\n'.join(src[a:b])
def one(s, x, y):
    assert s.count(x) == 1, (s.count(x), x[:60]); return s.replace(x, y)
mid = one(mid, "function Mesh(){this.p=[];this.n=[];this.c=[];}", "function Mesh(){this.p=[];this.n=[];this.c=[];this.k=[];this.part=0;}")
mid = one(mid, "for(const v of [a,b,c]){this.p.push(...v);this.n.push(...n);this.c.push(...col);}};", "for(const v of [a,b,c]){this.p.push(...v);this.n.push(...n);this.c.push(...col);this.k.push(this.part);}};")
mid = one(mid, "attrib(0,buffer(new Float32Array(this.p)),3);attrib(1,buffer(new Float32Array(this.n)),3);attrib(2,buffer(new Float32Array(this.c)),4);\n  gl.bindVertexArray(null);return {vao,count:this.p.length/3};};",
  "attrib(0,buffer(new Float32Array(this.p)),3);attrib(1,buffer(new Float32Array(this.n)),3);attrib(2,buffer(new Float32Array(this.c)),4);attrib(3,buffer(new Float32Array(this.k)),1);\n  gl.bindVertexArray(null);return {vao,count:this.p.length/3};};")
# A near-plane flake can otherwise fill the lens on a tracking shot.
mid = one(mid, "float s=0.07+0.06*aI.w;", "float s=(0.07+0.06*aI.w)*smoothstep(1.5,6.,length(p-uCam));")
mid = one(mid, "   // 61 x 45: the river band and the player's half", "")
mid = one(mid, "const TOWERS = DATA.towers.map(([c, r, race, tier], i) => ({ c, r, race, tier, i, x:(c+0.5)*S, z:(r+0.5)*S, top:0 }));",
  read('drakes.maze.js'))
mid = one(mid, "for (const [fc, fr, col] of [[4, 23, [0.69,0.49,1.0,0]], [30, 36, [1.0,0.85,0.42,0]]]) {", "for (const [fc, fr, col] of [[4, 23, [0.69,0.49,1.0,0]]]) {   // the middle flag is built separately, to burn")
# ---- Nano Banana materials: triplanar stone and granite, a textured floor ----
TEXU = """
uniform sampler2D uScA; uniform sampler2D uScN; uniform sampler2D uScH; uniform sampler2D uStA; uniform sampler2D uStN; uniform sampler2D uClA; uniform sampler2D uClN; uniform sampler2D uGrA; uniform sampler2D uGrN; uniform float uTexOn; uniform float uStoneOn;
vec3 lin3(vec3 c){ return c*c; }
vec3 triA(sampler2D t, vec3 p, vec3 n, float k){ vec3 w=pow(abs(n),vec3(4.)); w/=dot(w,vec3(1.)); return lin3(texture(t,p.zy*k).rgb)*w.x+lin3(texture(t,p.xz*k).rgb)*w.y+lin3(texture(t,p.xy*k).rgb)*w.z; }
vec3 triN(sampler2D t, vec3 p, vec3 n, float k){ vec3 w=pow(abs(n),vec3(4.)); w/=dot(w,vec3(1.));
  vec3 tx=texture(t,p.zy*k).xyz*2.-1., ty=texture(t,p.xz*k).xyz*2.-1., tz=texture(t,p.xy*k).xyz*2.-1.;
  tx=vec3(tx.xy+n.zy, abs(tx.z)*n.x); ty=vec3(ty.xy+n.xz, abs(ty.z)*n.y); tz=vec3(tz.xy+n.xy, abs(tz.z)*n.z);
  return normalize(tx.zyx*w.x+ty.xzy*w.y+tz.xyz*w.z); }"""
mid = one(mid, "vec3 pointL(vec3 wp, vec3 n){", TEXU + "\nvec3 pointL(vec3 wp, vec3 n){")
mid = one(mid, "    if(m>4.5){float pl=0.7+0.3*sin(uTime*3.1+vWP.x*0.7+vWP.z*0.9);o=vec4(applyFog(base*3.4*pl,vWP),1.);return;}\n    float sh=shadowAt(vWP,n);",
  "    if(m>4.5){float pl=0.7+0.3*sin(uTime*3.1+vWP.x*0.7+vWP.z*0.9);o=vec4(applyFog(base*3.4*pl,vWP),1.);return;}\n    if(uStoneOn>0.5&&m<0.5){ vec3 ta=triA(uStA,vWP,n,0.32); float l=dot(ta,vec3(.3,.59,.11)); base*=0.3+2.2*l; n=triN(uStN,vWP,n,0.32); }\n    float sh=shadowAt(vWP,n);")
mid = one(mid, "      vec3 c=mix(grassB,grassA,smoothstep(0.3,0.7,nz))*(0.88+0.24*nz3);",
  "      vec3 nn=n; vec3 c=mix(grassB,grassA,smoothstep(0.3,0.7,nz))*(0.88+0.24*nz3);\n      if(uTexOn>0.5){ c=lin3(texture(uGrA,vWP.xz*0.2).rgb)*1.15; vec3 tg=texture(uGrN,vWP.xz*0.2).xyz*2.-1.; nn=normalize(mix(n,normalize(vec3(tg.x,tg.z,tg.y)),0.6)); }")
mid = one(mid, "      c=mix(c,rock*(0.7+0.5*nz)*(0.85+0.3*vnoise(vec2(vWP.x+vWP.z,vWP.y)*0.6)),smoothstep(0.35,0.6,slope+nz*0.12));",
  "      float rk=smoothstep(0.35,0.6,slope+nz*0.12); vec3 rc=rock*(0.7+0.5*nz)*(0.85+0.3*vnoise(vec2(vWP.x+vWP.z,vWP.y)*0.6));\n      if(uTexOn>0.5){ rc=triA(uClA,vWP,n,0.07)*1.25; nn=normalize(mix(nn,triN(uClN,vWP,n,0.07),rk)); }\n      c=mix(c,rc,rk);")
mid = one(mid, "      float sh=shadowAt(vWP,n);float dif=max(dot(n,uSun),0.)*sh;vec3 amb=mix(vec3(0.15,0.15,0.19),vec3(0.32,0.40,0.56),n.y*.5+.5);\n      vec3 col=c*(amb*0.9+SUNC*dif*1.02)+c*pointL(vWP,n);",
  "      float sh=shadowAt(vWP,n);float dif=max(dot(nn,uSun),0.)*sh;vec3 amb=mix(vec3(0.15,0.15,0.19),vec3(0.32,0.40,0.56),nn.y*.5+.5);\n      vec3 col=c*(amb*0.9+SUNC*dif*1.02)+c*pointL(vWP,nn);")
head = read('drakes.head.html')
# The v8 dragon: the sculpted mesh from blender/build_dragon.py, base64 in the page (no fetch, still one file)
import base64
mesh8 = 'const DRG8_B64 = "' + base64.b64encode((HERE / 'blender' / 'dragon8.bin').read_bytes()).decode('ascii') + '";\n'
body = ''.join(read(f) for f in ['drakes.body.js', 'drakes.dragon.js']) + read('drakes.rig8.js') + mesh8 + ''.join(read(f) for f in ['drakes.dragon8.js', 'drakes.cast.js', 'drakes.world.js', 'drakes.render.js', 'drakes.frame.js'])
# Keep the recorded terrain and landmarks, without shipping the unrelated
# recorded hits and paths. Extend the level floor behind the fixed flag so
# the outer turn clears the south wall. Only the film uses this apron.
match = json.loads(read('whelpdata.js').split('=', 1)[1].strip().rstrip(';'))
rows = match['terr']
rows[-2:-2] = [rows[-3]] * 10
data = 'const DATA = ' + json.dumps({'cols': match['cols'], 'terr': rows}, separators=(',', ':')) + ';'
out = head.replace('/*DATA*/', data) + mid + '\n' + body
(HERE / '../../../test/drakes.html').write_text(out, encoding='utf-8')
print('ok', len(out))
