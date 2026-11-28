const {test}=require('node:test');
const assert=require('node:assert/strict');
const {boot}=require('../audit/runtime.cjs');

test('Ice slows thawed mobs during immunity without gaining stacks or refreezing',()=>{
  const {value}=boot();
  const out=value(`(()=>{
    const t=testTower('ice','Meltjet'),c=testCreep(t.c+1,t.r+.5);rng=()=>1;
    for(let i=0;i<4;i++)testHit(t,c);
    const started=simTime,immune=c.freezeImmuneUntil,frozen=c.frozenUntil;
    simTime=started+.5;for(let i=0;i<20;i++)testHit(t,c);
    const held=[c.frozenUntil===frozen,c.frostUntil===frozen,c.frostStacks];
    simTime=started+1.3;testHit(t,c);
    const before=c.x;moveAlong(c,{c:Math.floor(c.x)+5,r:Math.floor(c.y)},.1);
    const slowed=[c.frostPct,c.frostStacks,c.freezeImmuneUntil===immune,c.frozenUntil===frozen,
      c.x-before>0,c.x-before<c.spd*.1];
    simTime=started+2;testHit(t,c);const refreshed=c.frostUntil===simTime+1.6;
    simTime=immune;testHit(t,c);const resumed=[c.frostStacks,c.frostPct];
    for(let i=0;i<3;i++)testHit(t,c);
    return {held,slowed,refreshed,resumed,refrozen:c.frozenUntil===simTime+TRAIT.frostFreezeDur};
  })()`);
  assert.deepEqual(out,{held:[true,true,0],slowed:[40,0,true,true,true,true],
    refreshed:true,resumed:[3,50],refrozen:true});
});

test('boss deep chill expires normally before immune Ice hits refresh its base slow',()=>{
  const {value}=boot();
  const out=value(`(()=>{
    const t=testTower('ice','Meltjet'),c=testCreep(t.c+1,t.r+.5,{boss:true});rng=()=>1;
    for(let i=0;i<4;i++)testHit(t,c);
    const end=c.frostUntil,immune=c.freezeImmuneUntil;
    simTime+=.5;testHit(t,c);const deep=[c.frostPct,c.frostUntil===end,c.frozenUntil];
    simTime=end+.1;testHit(t,c);
    return {deep,base:[c.frostPct,c.frostStacks,c.frostUntil===simTime+1.6,c.freezeImmuneUntil===immune]};
  })()`);
  assert.deepEqual(out,{deep:[80,true,0],base:[40,0,true,true]});
});

test('ordinary frost still needs twelve fresh stacks after immunity',()=>{
  const {value}=boot();
  const out=value(`(()=>{
    const t=testTower('ice','Frostflick'),c=testCreep(t.c+1,t.r+.5);rng=()=>1;
    for(let i=0;i<12;i++)testHit(t,c);
    const freeze=c.frozenUntil,immune=c.freezeImmuneUntil;
    simTime+=1.3;for(let i=0;i<30;i++)testHit(t,c);
    const immuneState=[c.frostStacks,c.frozenUntil===freeze,c.freezeImmuneUntil===immune];
    simTime=immune;for(let i=0;i<11;i++)testHit(t,c);
    const eleven=[c.frostStacks,c.frozenUntil<=simTime];testHit(t,c);
    return {immuneState,eleven,last:[c.frostStacks,c.frozenUntil>simTime]};
  })()`);
  assert.deepEqual(out,{immuneState:[0,true,true],eleven:[11,true],last:[0,true]});
});
