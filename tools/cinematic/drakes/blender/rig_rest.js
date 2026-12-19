// Prints the v8 bind pose as JSON for build_dragon.py: bone frames, joint points and the rest spine.
// Usage: node rig_rest.js > rig_rest.json
const fs = require('fs'), path = require('path');
const D = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(D, 'drakes.dragon.js'), 'utf8');
const pick = (re) => { const m = src.match(re); if (!m) throw new Error('missing ' + re); return m[0]; };
const V = {
  add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]], sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],
  dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
  len:(a)=>Math.hypot(a[0],a[1],a[2]), norm:(a)=>{const l=Math.hypot(a[0],a[1],a[2])||1;return [a[0]/l,a[1]/l,a[2]/l];},
  lerp:(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],
};
const clamp = (x,a,b)=>Math.min(b,Math.max(a,x));
const code = pick(/const DL = [^\n]*\n/) + pick(/function spineAt[\s\S]*?\n  return \[x, y, z\]; \}\n/) + fs.readFileSync(path.join(D, 'drakes.rig8.js'), 'utf8') + '\nRIG8;';
const RIG8 = eval(code);
const rp = Object.assign(RIG8.REST_POSE(), { tailK:RIG8.REST_B.tailK });
const spine = []; for (let i = 0; i <= 400; i++) { const s = i / 400; spine.push([s, ...RIG8.spine(s, rp)]); }
const F = RIG8.REST.F.map((f) => ({ o:f.o, x:f.x, y:f.y, z:f.z }));
// finger curves at rest, sampled densely, for the membranes
const fingers = { L:[], R:[] };
for (const [side, sd] of [['L', -1], ['R', 1]]) { const w = RIG8.REST.out[side].wrist;
  RIG8.BETAS.forEach((b, f) => { const dir = V.norm([sd * Math.cos(b), 0, -Math.sin(b)]); fingers[side].push([w, V.add(w, V.mul(dir, RIG8.FLEN[f]))]); }); }
console.log(JSON.stringify({ names:RIG8.names, SK:RIG8.SK, SP0:RIG8.SP0, SIDE0:RIG8.SIDE0, PER:RIG8.PER, PH:RIG8.PH, BETAS:RIG8.BETAS, FLEN:RIG8.FLEN, JAW:RIG8.JAW, HORNS:RIG8.HORNS,
  frames:F, out:RIG8.REST.out, spine, fingers }));
