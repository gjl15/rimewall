const {test}=require('node:test');
const assert=require('node:assert/strict');
const {boot}=require('../audit/runtime.cjs');
const scenario=code=>boot().value(`(()=>{rng=()=>1; ${code}})()`);
test('Water is unlocked; seven ordered towers; no cross-element registration',()=>{
  assert.deepEqual(scenario("return [raceUnlocked('water'),TOWERS.water.map(t=>t.cost),ELEMENTAL_BUILDERS.has('water')]"),[true,[5,15,30,60,120,250,500],false]);
});
test('Whirlpool affects four orthogonal cells only; excludes air and disappears on sale',()=>{
  assert.deepEqual(scenario(`
    const t=testTower('water','Whirlpool'),r=t.r,c=t.c;
    const mob=testCreep(c+1.5,r+.5);
    const orth=waterMoveSlow(mob);mob.air=true;const air=waterMoveSlow(mob);mob.air=false;mob.y+=1;
    const diag=waterMoveSlow(mob);mob.y-=1;towers.delete(t.key);
    return [orth,air,diag,waterMoveSlow(mob)];
  `),[25,0,0,0]);
});
test('Rainfall damages all in-range air and ground targets, not outside range',()=>{
  assert.deepEqual(scenario(`
    const t=testTower('water','Rainfall'),r=t.r,c=t.c;
    const a=testCreep(c+1.5,r+.5),b=testCreep(c+2.5,r+.5,{air:true}),d=testCreep(c+9.5,r+.5);
    testHit(t,a);return [a.maxHp-a.hp,b.maxHp-b.hp,d.maxHp-d.hp];
  `),[30,30,0]);
});
test('Torrent retains 85 percent damage on each successive pierce',()=>{
  const v=scenario(`
    const t=testTower('water','Torrent'),r=t.r,c=t.c;
    const a=testCreep(c+1.5,r+.5),b=testCreep(c+2.5,r+.5),d=testCreep(c+2.5,r+1.5);
    testHit(t,a);return [a.maxHp-a.hp,b.maxHp-b.hp,d.maxHp-d.hp];
  `);assert.deepEqual(v,[100,85,0]);
});
test('Mist amplifies water critical chance for three seconds, not other elements',()=>{
  assert.deepEqual(scenario(`
    const t=testTower('water','Mist'),r=t.r,c=t.c;
    const a=testCreep(c+1.5,r+.5);testHit(t,a);
    const torrent=testTower('water','Torrent');rng=()=>.3;const before=a.hp;testHit(torrent,a);
    const crit=before-a.hp;simTime+=3.1;const after=a.hp;testHit(torrent,a);
    return [crit,after-a.hp,a.waterMistUntil<simTime,ELEMENTAL_BUILDERS.has('water')];
  `),[250,100,true,false]);
});
test('Geyser landing splashes and uses orthogonal puddle waves',()=>{
  assert.deepEqual(scenario(`
    const t=testTower('water','Geyser'),r=t.r,c=t.c;
    const w=makeTower(r+1,c+1,'water',1,'player');w.buildUntil=0;towers.set(w.key,w);
    const a=testCreep(c+1.5,r+.5,{aClass:'unarmored'}),b=testCreep(c+3.5,r+.5),d=testCreep(c+3.5,r+2.5);
    rng=()=>0;testHit(t,a);const lifted=!!a.waterLanding;simTime+=1.1;waterLand(a);
    return [lifted,b.maxHp-b.hp,d.maxHp-d.hp,!!a.waterLanding];
  `),[true,24,0,false]);
});
