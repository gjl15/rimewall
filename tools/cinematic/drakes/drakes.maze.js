/* The film's set. One centreline for the march, the flight and the camera.
   The wall runs half a pitch outside the lane. All distances after sampling
   are world units, so a soldier's stride stays the same on the inner turn. */
const FLAG = { c:30, r:36 };
FLAG.x = (FLAG.c+.5)*S;
FLAG.z = (FLAG.r+.5)*S;
FLAG.y = H(FLAG.x, FLAG.z);
const MAZE = (() => {
  const pitch = 3.6, turns = 2.5, radius = 13, tau = 2*Math.PI;
  const spiral = (u, offset = 0) => {
    const r = (radius - pitch*u + offset)*S;
    return [FLAG.x + r*Math.sin(tau*u), FLAG.z - r*Math.cos(tau*u)];
  };
  const points = [], lengths = [];
  function push(p) {
    const last = points[points.length-1];
    lengths.push(last ? lengths[lengths.length-1] + Math.hypot(p[0]-last[0],p[1]-last[1]) : 0);
    points.push(p);
  }
  const length = () => lengths[lengths.length-1];
  const [x0,z0] = spiral(0);
  // Out of the river, round the west side of the massif, then east along the entry.
  push([SPAWN.x, SPAWN.z]);
  const bend = (z0-SPAWN.z)/2, west = 68;
  for (let i=0; i<=160; i++) {
    const a = Math.PI*i/160;
    push([west-bend*Math.sin(a), SPAWN.z+bend*(1-Math.cos(a))]);
  }
  push([x0,z0]);
  const entry = length(), dist = [entry];
  for (let i=1; i<=turns*360; i++) { push(spiral(i/360)); dist.push(length()); }
  const court = length();
  // Round the foot of the flag, then head straight for the gate along the breach.
  // The weak ice tower blocks the exit until the Siege Drake burns it down.
  for (let i=1; i<=80; i++) {
    const a = i*Math.PI/80;
    push([FLAG.x-2*S*Math.sin(a), FLAG.z+2*S*(1+Math.cos(a))]);
  }
  const exit = length();
  push([DOOR.x, DOOR.z]);
  function at(s) {
    let lo=0, hi=lengths.length-1;
    while (hi-lo>1) { const m=(lo+hi)>>1; if (lengths[m]<=s) lo=m; else hi=m; }
    const f=clamp((s-lengths[lo])/(lengths[hi]-lengths[lo]),0,1);
    return points[lo].map((v,i)=>v+(points[hi][i]-v)*f);
  }
  // Snap to real cells, omitting duplicates at shallow angles. Leave a clear
  // northbound lane and an open mouth on the river side of the outer turn.
  const cells = new Map();
  for (let i=0; i<=(turns+.25)*360; i++) {
    const u=i/360, [x,z]=spiral(u,pitch/2), c=Math.floor(x/S), r=Math.floor(z/S);
    if (cellT(c,r)!==0 || (r<FLAG.r && Math.abs(c-FLAG.c)<2)) continue;
    const id=r*NC+c;
    if (!cells.has(id)) cells.set(id,{ c,r,x:(c+.5)*S,z:(r+.5)*S,u });
  }
  const ice=[];
  // Replace wall cells, so even the last frost shot comes from a visible tower.
  for (const turn of [1.26,1.33,1.40,1.56,1.80,2.08,2.34]) {
    let best;
    for (const q of cells.values()) if (!best || Math.abs(q.u-turn)<Math.abs(best.u-turn)) best=q;
    cells.delete(best.r*NC+best.c);
    ice.push(best);
  }
  ice.push({c:FLAG.c,r:FLAG.r-4,x:FLAG.x,z:FLAG.z-4*S});
  ice.forEach((q,i)=>{
    q.i=i; q.tier=i===7 ? 2 : 2+i%3;
    q.build=12.2+i*.32; q.dur=1.2+q.tier*.4; q.y=H(q.x,q.z)-.2;
  });
  const fire=Array.from(cells.values(),(q,i)=>({
    ...q,i,race:1,tier:i%6===0 ? 3 : 1+i%2,top:0
  }));
  return {fire,ice,entry,court,exit,at,length:length(),dist};
})();
const TOWERS = MAZE.fire, ICE = MAZE.ice, TARGET = ICE[ICE.length-1];
