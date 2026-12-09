const {test}=require('node:test');
const assert=require('node:assert/strict');
const {boot}=require('../audit/runtime.cjs');

test('Survival roster and income clocks fire independently on the defended half',()=>{
  const result=boot().value(`(()=>{
    $('mode-select').value='survival';resetMatchState();
    player.gold=1000;applyRosterAction(player,'recruit',{slot:0,id:'miner'});
    rosterSendClock=.01;incomeClock=5;const before=player.gold;
    simulate(.02);const first=[player.gold===before,creeps.filter(c=>c.sent && c.half===PLAYER_HALF).length];
    incomeClock=.01;simulate(.02);
    queueRosterWave(waveDefFor(1));
    return [...first,player.gold>before,creeps.filter(c=>c.sent).length,pendingSpawns.every(s=>s.half===PLAYER_HALF)];
  })()`);
  assert.deepEqual(result,[true,1,true,1,true]);
});

test('adjacent same-owner gems mix splash, slow and critical damage',()=>{
  const result=boot().value(`(()=>{
    rng=()=>0;const t=testTower('gem','Ruby');
    for(const [dc,tier] of [[1,1],[-1,2]]){
      const n=makeTower(t.r,t.c+dc,'gem',tier,'player');n.buildUntil=0;towers.set(n.key,n);
    }
    const a=testCreep(t.c+2,t.r),b=testCreep(t.c+2.5,t.r);
    testHit(t,a);return [a.hp<a.maxHp,b.hp<b.maxHp,a.slowPct,a.maxHp-a.hp>b.maxHp-b.hp];
  })()`);
  assert.deepEqual(result,[true,true,20,true]);
});

test('Tornado follows a winding tunnel beyond its normal range',()=>{
  const result=boot().value(`(()=>{
    const t=testTower('wind','Tornado'),x=t.c+.5,y=t.r+.5;
    const near=testCreep(x+1,y),far=testCreep(x+8,y+2),off=testCreep(x+4,y);
    const route=[...Array.from({length:8},(_,i)=>({c:t.c+8-i,r:t.r+2})),{c:t.c+1,r:t.r+1},{c:t.c+1,r:t.r}];
    SPAWNS.south.west=route[0];ROUTES.south.west=[route[7],route[route.length-1]];
    for(const cell of route)terrain[idx(cell.r,cell.c)]=T.FLOOR;
    for(const [dr,dc] of [[0,2],[1,2],[1,0]]){
      const wall=makeTower(t.r+dr,t.c+dc,'wind',0,'player');towers.set(wall.key,wall);
    }
    towersVersion++;
    t.cooldown=0;updateTower(t,.01);simTime+=3.5;updateTower(t,1.5);
    return [near.hp<near.maxHp,far.hp<far.maxHp,off.hp===off.maxHp,t.tornado===null];
  })()`);
  assert.deepEqual(result,[true,true,true,true]);
});

test('open Tornado aims at the pack when the charge ends',()=>{
  const result=boot().value(`(()=>{
    const t=testTower('wind','Tornado'),x=t.c+.5,y=t.r+.5;
    const mob=testCreep(x+2,y);t.cooldown=0;updateTower(t,.01);
    mob.x=x;mob.y=y+2;mob.path=[{r:t.r+2,c:t.c+1}];mob.pathStep=0;
    simTime+=2.3;updateTower(t,.3);
    const shot=t.tornado,last=shot.points.at(-1);
    return [mob.hp<mob.maxHp,!shot.tunnel,last.x>x,last.y>y+5];
  })()`);
  assert.deepEqual(result,[true,true,true,true]);
});
