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
