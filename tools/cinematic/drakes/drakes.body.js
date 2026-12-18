
/* =====================================================================================================
   THE STORY ON TOP OF THE MATCH
   ===================================================================================================== */
const K_SUB = CAPTURE ? Math.max(1, Number(Q.get('k')) || 1) : 1;
const EYE_SHOTS = [[2.6, 4.4], [15.5, 18], [30, 33]];   // cut away to the path-traced eye here
// The pack covers most ground out of shot during the eye inserts. Interpolate
// distance with matched entry/exit speeds (world units/s), never a heading.
const T_GATE = 48.8, OUTRO = 49.5;
const FLIGHT = [
  [0,0,13], [2.6,36,16], [4.4,MAZE.entry-72,27], [8.6,MAZE.entry+6,16],
  [12,MAZE.dist[62],18], [15.5,MAZE.dist[200],46], [18,MAZE.dist[470],29],
  [23.6,MAZE.dist[720],14], [26.4,MAZE.dist[801],10], [30,MAZE.court,0],
  [44,MAZE.exit,0], [45.3,MAZE.exit+5,11], [T_GATE,MAZE.length,22]
];
function flightDistance(t) {
  if (t>=T_GATE) return MAZE.length;
  let i=0;
  while (t>FLIGHT[i+1][0]) i++;
  const [ta,a,va]=FLIGHT[i], [tb,b,vb]=FLIGHT[i+1];
  const dt=tb-ta, u=clamp((t-ta)/dt,0,1);
  return a+(b-a)*u*u*(3-2*u)+dt*u*(1-u)*((1-u)*va-u*vb);
}
const GUIDE = (() => {
  const n=Math.ceil(T_GATE*120)+2, a=new Float32Array(n*3);
  for (let i=0; i<n; i++) {
    const t=i/120, [x,z]=MAZE.at(flightDistance(t));
    let alt=4.2+12*smooth(0,4.4,t)+1.1*Math.sin(t*.6);
    alt+=(11.8-alt)*smooth(18,21,t)*(1-smooth(28,31,t));
    alt+=(8-alt)*smooth(44,47.4,t);
    a.set([x,alt,z],i*3);
  }
  return {n,a};
})();
function guideAt(t){ const f = clamp(t * 120, 0, GUIDE.n - 1.001), i = Math.floor(f), u = f - i, a = GUIDE.a;
  return [a[i*3] + (a[i*3+3]-a[i*3])*u, a[i*3+1] + (a[i*3+4]-a[i*3+1])*u, a[i*3+2] + (a[i*3+5]-a[i*3+2])*u]; }
// Preserve the eased v5 heading. The outside wing travels a longer arc than the centre of the formation.
const GHEAD = (() => { const n = GUIDE.n, a = GUIDE.a, raw = new Float32Array(n * 2), out = new Float32Array(n * 2), W = 72, sg = 30;
  for (let i = 0; i < n; i++) { const i0 = Math.max(0, i - 30), i1 = Math.min(n - 1, i + 30); let dx = a[i1*3] - a[i0*3], dz = a[i1*3+2] - a[i0*3+2]; const l = Math.hypot(dx, dz);
    if (l > 1e-4) { raw[i*2] = dx / l; raw[i*2+1] = dz / l; } else if (i) { raw[i*2] = raw[i*2-2]; raw[i*2+1] = raw[i*2-1]; } else raw[1] = 1; }
  for (let i = 0; i < n; i++) { let x = 0, z = 0; for (let k = -W; k <= W; k++) { const j = Math.min(n - 1, Math.max(0, i + k)), w = Math.exp(-(k * k) / (2 * sg * sg)); x += raw[j*2] * w; z += raw[j*2+1] * w; }
    const l = Math.hypot(x, z) || 1; out[i*2] = x / l; out[i*2+1] = z / l; }
  return out; })();
function guideHeading(t){ const f = clamp(t * 120, 0, GUIDE.n - 1.001), i = Math.floor(f), u = f - i, h = GHEAD; const x = h[i*2] + (h[i*2+2] - h[i*2]) * u, z = h[i*2+1] + (h[i*2+3] - h[i*2+1]) * u, l = Math.hypot(x, z) || 1; return [x / l, 0, z / l]; }
function guideFrame(t){ const p = guideAt(t);
  const F = guideHeading(t), R = V.norm(V.cross([0,1,0], F)); return { p, F, R, U:[0,1,0] }; }
