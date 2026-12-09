const {test}=require('node:test');
const assert=require('node:assert/strict');
const {boot}=require('../audit/runtime.cjs');
const scenario=code=>boot().value(`(()=>{rng=()=>1; ${code}})()`);
test('eight Water towers sorted by cost and no new elemental registration',()=>assert.deepEqual(scenario("return [TOWERS.water.map(t=>t.cost),ELEMENTAL_BUILDERS.has('water')]"),[[5,15,30,60,120,250,350,500],false]));
test('every conditional anti-air Water tower has half range and full Mist range',()=>{
 for(const name of ['Ripple','Whirlpool','Tidal','Geyser','Torrent','Tsunami'])assert.deepEqual(scenario(`
  const t=testTower('water',${JSON.stringify(name)}),s=towerLiveStats(t),r=t.r,c=t.c;
  const a=testCreep(c+.5+s.range*.4,r+.5,{air:true}),b=testCreep(c+.5+s.range*.8,r+.5,{air:true});
  const before=[waterTargetRange(t,s,a),waterTargetRange(t,s,b),pickTarget(t,s)===a];
  waterMistMark(b,t);const marked=waterTargetRange(t,s,b);a.hp=0;
  const acquired=pickTarget(t,s)===b, hp=b.hp;testHit(t,b);const hit=b.hp<hp;
  simTime+=3.01;return [...before,marked,acquired,hit,pickTarget(t,s)===null];
 `),[true,false,true,true,true,true,true],name);
});
test('Whirlpool covers 12 cells including diagonal; Water buff expires on removal',()=>assert.deepEqual(scenario(`
 const t=testTower('water','Whirlpool'),r=t.r,c=t.c;
 const u=makeTower(r+1,c+1,'water',0,'player');u.buildUntil=0;towers.set(u.key,u);
 const pos=WATER_PUDDLE_OFFSETS.find(([dr,dc])=>Math.abs(dr)+Math.abs(dc)===2&&waterTerrain(r+dr,c+dc,PLAYER_HALF));
 const a=testCreep(c+pos[1]+.5,r+pos[0]+.5);const slow=waterMoveSlow(a);a.air=true;
 const before=towerLiveStats(u);const count=WATER_PUDDLE_OFFSETS.length;towers.delete(t.key);
 const after=towerLiveStats(u);return [count,slow,waterMoveSlow(a),before.range,before.cd,after.range,after.cd];
`),[12,25,0,4,1/1.1,3,1]));
test('Mist gives +20 Water and +10 non-Water critical chance, expires after three seconds',()=>assert.deepEqual(scenario(`
 const t=testTower('water','Mist'),a=testCreep(t.c+1.5,t.r+.5);testHit(t,a);
 const w=testTower('water','Ripple'),other=testTower('fire','Kindler');
 rng=()=>.15;let hp=a.hp;waterDamage(w,towerLiveStats(w),a,10);const water=hp-a.hp;
 rng=()=>.09;hp=a.hp;applyDamage(a,10,other);const generic=hp-a.hp;
 simTime+=3.1;hp=a.hp;applyDamage(a,10,other);return [water,generic,hp-a.hp];
`),[20,20,10]));
test('Geyser and Tsunami leave line puddles for three seconds and damage aligned targets',()=>{
 for(const name of ['Geyser','Tsunami'])assert.deepEqual(scenario(`
 const t=testTower('water',${JSON.stringify(name)}),r=t.r,c=t.c;
 const a=testCreep(c+1.5,r+.5),b=testCreep(c+2.5,r+.5),outside=testCreep(c+2.5,r+2.5);
 testHit(t,a);const wet=waterPuddleCell(r,c+1,PLAYER_HALF);
 simTime+=3.01;return [a.hp<a.maxHp,b.hp<b.maxHp,outside.hp===outside.maxHp,wet,waterPuddleCell(r,c+1,PLAYER_HALF)];
 `),[true,true,true,true,false],name);
});
test('Rainfall damage stacks across towers; 50 or 25 hits ground for 4s with a 10s cooldown',()=>{
 for(const mist of [false,true])assert.deepEqual(scenario(`
 const t=testTower('water','Rainfall'),r=t.r,c=t.c,s=towerLiveStats(t);
 const u=makeTower(r,c+1,'water',7,'player');u.buildUntil=0;towers.set(u.key,u);
 const a=testCreep(c+1.5,r+.5,{air:true});
 if(${mist})waterMistMark(a,t);
 const n=${mist?25:50};
 let hp=a.hp;waterRainHit(t,s,a);const first=hp-a.hp;hp=a.hp;waterRainHit(u,towerLiveStats(u),a);const second=hp-a.hp;
 for(let i=2;i<n;i++)waterRainHit(t,s,a);
 const grounded=!a.air&&a.waterGroundUntil===simTime+4&&a.waterGroundReady===simTime+10;
 simTime+=4;waterRestoreFlight(a);const restored=a.air;
 for(let i=0;i<50;i++)waterRainHit(t,s,a);
 const cooldown=a.air;simTime+=6;
 for(let i=0;i<50;i++)waterRainHit(t,s,a);
 return [second>first,grounded,restored,cooldown,!a.air,a.waterRainStacks===100];
 `),[true,true,true,true,true,true],String(mist));
});
test('temporary puddles clear on match reset',()=>assert.deepEqual(scenario(`
 const t=testTower('water','Tsunami');testHit(t,testCreep(t.c+1.5,t.r+.5));const before=waterTrail.size>0;
 waterReset();return [before,waterTrail.size];
`),[true,0]));

test('Tidal and Tsunami push distances and chance differ on ground, without affecting air',()=>assert.deepEqual(scenario(`
 const t=testTower('water','Tsunami'),r=t.r,c=t.c;
 const a=testCreep(c+3.5,r+.5),b=testCreep(c+3.5,r+.5),f=testCreep(c+3.5,r+.5,{air:true});
 const oldFind=findPath;findPath=(here,goal)=>[here,{r:here.r,c:here.c-1},{r:here.r,c:here.c-2},{r:here.r,c:here.c-3}];
 rng=()=>.2;const start=a.x;waterPush(a,.15,1);waterPush(b,.4,2.5);waterPush(f,.4,2.5);findPath=oldFind;
 return [start-a.x,start-b.x,start-f.x];
`),[0,2.5,0]));

test('Mist criticals on Wind projectiles leave finite HP and lethal hits retire the mob',()=>{
  for(const [weapon,multiplier] of [['Wind Needle',2],['Gale',2],['Tempest',2],['Razorwind',1.75]]){
    const result=scenario(`
      const wind=testTower('wind',${JSON.stringify(weapon)}),mist=testTower('water','Mist');
      const c=testCreep(wind.c+1.5,wind.r+.5);
      testHit(wind,c);const normal=c.maxHp-c.hp;
      waterMistMark(c,mist);rng=()=>0;
      const before=c.hp;testHit(wind,c);const ratio=(before-c.hp)/normal;
      c.hp=1;const kills=player.kills,lives=player.lives;
      testHit(wind,c);simulate(.02);
      return [ratio,creeps.includes(c),player.kills-kills,player.lives===lives];
    `);
    assert.deepEqual(result,[multiplier,false,1,true],weapon);
  }
});

test('invalid damage cannot corrupt a shield or prevent a later killing blow',()=>{
  assert.deepEqual(scenario(`
    const t=testTower('wind','Gale'),c=testCreep(t.c+1,t.r,{hp:10,shield:4});
    for(const amount of [NaN,Infinity,-Infinity])applyDamage(c,amount,t);
    const before=[c.hp,c.shield];applyDamage(c,100,t);return [...before,c.hp];
  `),[10,4,0]);
});
