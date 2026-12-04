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

test('all five ground-only Water towers can acquire and damage Mist-marked air for three seconds',()=>{
  for(const name of ['Ripple','Whirlpool','Tidal','Geyser','Torrent']){
    assert.deepEqual(scenario(`
      const t=testTower('water',${JSON.stringify(name)}),r=t.r,c=t.c;
      const a=testCreep(c+1.5,r+.5,{air:true,aClass:'unarmored'});
      const stats=towerLiveStats(t);
      const before=pickTarget(t,stats)===null && t.airBlocked;
      const mist=testTower('water','Mist');
      testHit(mist,a);
      const acquired=pickTarget(t,stats)===a&&!t.airBlocked;
      const hp=a.hp;testHit(t,a);
      const damaged=a.hp<hp;
      const groundedEffect=!!a.waterLanding||a.waterTidalUntil>simTime||waterMoveSlow(a)>0;
      simTime+=3.01;
      const expired=pickTarget(t,stats)===null&&t.airBlocked;
      const after=a.hp;testHit(t,a);
      return [before,acquired,damaged,groundedEffect,expired,a.hp===after,a.air];
    `),[true,true,true,false,true,true,true],name);
  }
});
test('Mist air access is refreshed by Mist, does not transfer between seats or enable non-Water ground-only weapons',()=>{
  assert.deepEqual(scenario(`
    const mist=testTower('water','Mist'),r=mist.r,c=mist.c;
    const a=testCreep(c+1.5,r+.5,{air:true});
    testHit(mist,a);simTime+=2.5;testHit(mist,a);simTime+=1;
    const t=testTower('water','Torrent'),stats=towerLiveStats(t);
    const refreshed=pickTarget(t,stats)===a;
    t.allySeat=2;const other=pickTarget(t,stats)===null;
    const tech=testTower('tech','Siege Tank');
    const techBlocked=pickTarget(tech,towerLiveStats(tech))===null;
    return [refreshed,other,techBlocked];
  `),[true,true,true]);
});
test('Water piercing skips an unmarked air target but hits marked air and ground targets on the same line',()=>{
  assert.deepEqual(scenario(`
    const t=testTower('water','Torrent'),r=t.r,c=t.c;
    const a=testCreep(c+1.5,r+.5,{air:true}),b=testCreep(c+2.5,r+.5,{air:true}),d=testCreep(c+3.5,r+.5);
    waterMistMark(b,t);
    testHit(t,b);
    return [a.maxHp-a.hp,b.maxHp-b.hp,d.maxHp-d.hp];
  `),[0,100,85]);
});
