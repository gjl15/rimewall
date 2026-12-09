const { test } = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('../audit/runtime.cjs');

test('Tornado charges, pierces once along its locked line and temporarily grounds air', () => {
  const result = boot().value(`(() => {
    const t=testTower('wind','Tornado'), x=t.c+.5, y=t.r+.5;
    const first=testCreep(x+1,y), air=testCreep(x+4,y,{air:true}), side=testCreep(x+3,y+1);
    t.cooldown=0; rng=()=>0;
    updateTower(t,.1);
    simTime+=1.99;updateTower(t,.1);
    const charging=first.hp===first.maxHp;
    simTime+=.21;updateTower(t,.21);
    const firstHit=first.hp, launched=first.knockKind==='up';
    simTime+=.6;updateTower(t,.6);
    const grounded=!air.air;
    simTime+=2;waterRestoreFlight(air);
    return [charging,firstHit<first.maxHp,launched,first.hp===firstHit,air.hp<air.maxHp,
      grounded,air.air,side.hp===side.maxHp];
  })()`);
  assert.deepEqual(result, Array(8).fill(true));
});

test('open tornado stays in flight for two seconds after its charge',()=>{
  const result=boot().value(`(()=>{
    const t=testTower('wind','Tornado'),x=t.c+.5,y=t.r+.5;
    testCreep(x+2,y);const far=testCreep(x+15,y);
    t.cooldown=0;updateTower(t,.01);
    simTime=t.tornado.launch+1.99;updateTower(t,1.99);
    const flying=!!t.tornado, hit=far.hp<far.maxHp;
    simTime=t.tornado.launch+2;updateTower(t,.01);
    return [flying,hit,t.tornado===null];
  })()`);
  assert.deepEqual(result,[true,true,true]);
});

test('maze launch expires two seconds after crossing into open ground before a distant spawn',()=>{
  const result=boot().value(`(()=>{
    const t=testTower('wind','Tornado'),r=t.r,c=t.c;
    for(let row=r-1;row<=r+1;row++)for(let col=c+1;col<COLS;col++)terrain[idx(row,col)]=T.FLOOR;
    SPAWNS.south.west={r,c:COLS-1};ROUTES.south.west=[{r,c:c+1}];
    for(let col=c+1;col<=c+4;col++)for(const row of [r-1,r+1]){
      const wall=makeTower(row,col,'wind',0,'player');towers.set(wall.key,wall);
    }
    towersVersion++;testCreep(c+1.5,r+.5);
    const within=testCreep(c+20,r+.5),beyond=testCreep(c+23,r+.5);
    t.cooldown=0;updateTower(t,.01);simTime=t.tornado.launch;updateTower(t,0);
    const shot=t.tornado,exit=shot.exitTime;
    simTime=shot.launch+exit+1.99;updateTower(t,2);
    const flying=!!t.tornado;
    simTime+=.1;updateTower(t,.1);
    return [exit>0,flying,t.tornado===null,within.hp<within.maxHp,beyond.hp===beyond.maxHp];
  })()`);
  assert.deepEqual(result,[true,true,true,true,true]);
});
