const {test}=require('node:test');
const assert=require('node:assert/strict');
const {boot,runningMultiplayerRoom,arenaCells}=require('../audit/runtime.cjs');

function rosterApp(){
  const app=boot();
  app.run(`$('mode-select').value='roster';$('lives-select').value='100';resetMatchState();battleRunning=true;
    player.gold=100000;player.lumber=100;enemy.gold=100000;renderHud=()=>{};
    function spawnQueuedRosterWave(){while(pendingSpawns.length){const s=pendingSpawns.shift();spawningWaveIdx=s.waveIdx;
      spawnCreep(s.waveDef,s.half,s.side);spawningWaveIdx=null;}}`);
  return app;
}

test('every seat starts with one roster slot and buys slots two and three at the full two-currency price',()=>{
  const {value}=rosterApp();
  assert.deepEqual(value(`(()=>{
    roster=newRoster(3);resetMatchState();
    const seats=[player,enemy,...allies].map(p=>p.rosterSlots.length);
    const unlock=slot=>applyRosterAction(player,'unlock',{slot}).ok;
    player.gold=1e6-1;player.lumber=5e5;
    const poorGold=unlock(1); player.gold++; player.lumber--;
    const poorWood=unlock(1); const untouched=player.gold===1e6 && player.lumber===5e5-1;
    const locked=applyRosterAction(player,'recruit',{slot:1,id:'miner'}).ok;
    player.lumber++; const second=unlock(1),stale=unlock(1);
    const cost=[player.gold,player.lumber];player.gold=1e6;player.lumber=5e5;
    const third=unlock(2),fourth=unlock(3);
    player.gold=100;for(let slot=0;slot<3;slot++)applyRosterAction(player,'recruit',{slot,id:'miner'});
    const before=player.gold;payIncome();const paid=player.gold-before;
    const full=[player.income,player.woodIncome,paid===goldIncomePerCycle(0)+6,currentIncomePeriod()];
    const unit=player.rosterSlots[0];const gold=player.gold;
    applyRosterAction(player,'sell',{slot:0,unitId:unit.id});
    return [seats,poorGold,poorWood,untouched,locked,second,stale,cost,third,fourth,full,player.income,player.gold-gold,player.woodIncome,player.rosterSlots.length];
  })()`),[[1,1,1,1,1,1],false,false,true,false,true,false,[0,0],true,false,[6,.375,true,10],4,10,.25,3]);
});

test('all ten upgrades pass rank ten, spend only lumber, and grow retroactive Shrine lumber eco',()=>{
  const {value}=rosterApp();
  assert.deepEqual(value(`(()=>{
    player.lumber=1e9;
    applyRosterAction(player,'recruit',{slot:0,id:'miner'});const unit=player.rosterSlots[0];
    const gold=player.gold;let ok=true;
    for(const up of ROSTER_UPGRADES)for(let rank=1;rank<=16;rank++){
      const before=player.lumber,eco=player.woodIncome;
      const result=applyRosterAction(player,'upgrade',{slot:0,unitId:unit.id,id:up.id,rank});
      ok=ok&&result.ok&&before-player.lumber===Math.round(Math.round(up.price*1.5**(rank-1))*.82)&&player.woodIncome-eco===up.income;
    }
    const income=player.woodIncome;upgradeShrine();const delta=player.woodIncome-income;
    return [ok,Object.values(unit.ranks).every(r=>r===16),delta,player.gold===gold,player.income,
      rosterEffect(unit,'slow')<=1,Number.isFinite(rosterUpgradeCost(ROSTER_UPGRADES[0],2000))];
  })()`),[true,true,160,true,2,true,true]);
});

test('sales refund each currency separately and preserve manual send and wave eco',()=>{
  const {value}=rosterApp();
  assert.deepEqual(value(`(()=>{
    player.lumber=2000;applyRosterAction(player,'recruit',{slot:0,id:'miner'});const u=player.rosterSlots[0];
    for(let rank=1;rank<=2;rank++)applyRosterAction(player,'upgrade',{slot:0,unitId:u.id,id:'health',rank});
    applyRosterAction(player,'upgrade',{slot:0,unitId:u.id,id:'armor',rank:1});
    const first=player.woodIncome;upgradeShrine();upgradeShrine();const grown=player.woodIncome;
    buySend('miner');buySend('sapper');awardRosterWave(PLAYER_HALF,1,0);
    const total=[player.income,player.woodIncome];const before=[player.gold,player.lumber];
    applyRosterAction(player,'sell',{slot:0,unitId:u.id});
    const result=[player.income,player.woodIncome,player.gold-before[0],player.lumber-before[1]];
    const wood=player.lumber,gold=player.gold;for(let i=0;i<5;i++)payIncome();
    return [first,grown,total,result,player.lumber-wood,player.gold-gold===5*goldIncomePerCycle(15)];
  })()`),[11.125,17.125,[17,17.325],[15,.2,10,471],1,true]);
});

test('each wave spawns 5 plus round land minions and exactly one dragon per defender',()=>{
  const {value}=rosterApp();
  assert.deepEqual(value(`(()=>{
    const counts=[];
    for(let round=1;round<=3;round++){
      pendingSpawns.length=0;launchNextWave();
      counts.push(['south','north'].map(half=>{
        const group=pendingSpawns.filter(s=>s.half===half);
        return [group.filter(s=>!s.waveDef.air).length,group.filter(s=>s.waveDef.air).length,
          group.every(s=>s.waveDef.rosterWaveTeam===(half==='south'?'red':'blue'))];
      }));
    }
    return [counts,levelPayDue,waveClock];
  })()`),[[[[6,1,true],[6,1,true]],[[7,1,true],[7,1,true]],[[8,1,true],[8,1,true]]],0,30]);
});

test('neutral wave HP armor speed shield and regeneration are 0.69 of mirrored-wave combat stats',()=>{
  const {value}=rosterApp();
  assert.equal(value(`(()=>{
    for(let n=1;n<=WAVES.length;n++){
      wave=n;const def=waveDefFor(n);matchMode='skirmish';
      const original=spawnCreep(def,PLAYER_HALF,'west');matchMode='roster';
      for(const dragon of [false,true]){
        const unit=spawnCreep({...def,air:dragon,rosterWaveKind:dragon?'dragon':'guard',rosterWaveTeam:'red'},PLAYER_HALF,'west');
        if(unit.maxHp!==Math.max(1,Math.round(original.maxHp*.69))||Math.abs(unit.armor-original.armor*.69)>1e-9||
          Math.abs(unit.spd-original.spd*.69)>1e-9||unit.shieldMax!==Math.round(original.shieldMax*.69)||
          Math.abs(unit.regen-original.regen*.69)>1e-9||unit.air!==dragon)return false;
      }
    }return true;
  })()`),true);
});

test('wave completion waits for every queued mob, excludes roster sends, pays once on both teams',()=>{
  const {value}=rosterApp();
  assert.deepEqual(value(`(()=>{
    launchNextWave();const next=pendingSpawns.shift();spawningWaveIdx=next.waveIdx;
    const early=spawnCreep(next.waveDef,next.half,next.side);spawningWaveIdx=null;
    applyDamage(early,1e9,null,true);const premature=player.rosterWaveIncome||0;
    spawnQueuedRosterWave();const send=spawnCreep(rosterCombatStats({sendId:'miner',ranks:{}}),PLAYER_HALF,'west',true);
    for(const c of [...creeps])if(c.rosterWaveKey&&c.hp>0){if(c.half===PLAYER_HALF)applyDamage(c,1e9,null,true);else resolveLeak(c);}
    const income=[player.income,enemy.income],bonuses=[player.rosterWaveResult.bonus,enemy.rosterWaveResult.bonus];
    const before=player.gold;waveBoardRetire(early,false);awardRosterWave(PLAYER_HALF,1,0);
    applyDamage(send,1e9,null,true);
    return [premature,income,bonuses,player.income,player.gold-before===send.bounty,Object.keys(rosterWaveBoards).length];
  })()`),[0,[10,10],[12,3],10,true,0]);
});

test('S A B C bonuses follow the wave maximum and completed waves each add ten recurring eco',()=>{
  const {value}=rosterApp();
  assert.deepEqual(value(`(()=>{
    const amounts=[0,1,3,6].map(leaks=>rosterWaveBonus(5,leaks));
    const before=player.gold;for(let n=1;n<=3;n++)awardRosterWave(PLAYER_HALF,n,0);
    const cash=player.gold-before;const at=player.gold;payIncome();
    return [amounts,cash,player.income,player.gold-at===goldIncomePerCycle(0)+30];
  })()`),[[20,15,10,5],42,30,true]);
});

test('Roster Wars keeps Classic builders, free hit promotions and elemental reactions',()=>{
  const {value}=rosterApp();
  assert.equal(value(`(()=>{
    const builders=races.map(r=>r.id);matchMode='classic';const classic=races.map(r=>r.id);matchMode='roster';
    const t=testTower('ninja','Initiate'),target=testCreep(t.c+.5,t.r+.5);player.gold=0;player.lumber=0;rng=()=>1;
    for(let i=0;i<5;i++)testHit(t,target);
    const ranked=towerTotalRank(t)>=1&&player.gold===0&&player.lumber===0;
    const ice=testTower('ice',TOWERS.ice[0].name),fire=testTower('fire',TOWERS.fire[0].name);
    testHit(ice,target);testHit(fire,target);
    return ranked&&JSON.stringify(builders)===JSON.stringify(classic)&&effects.some(e=>e.text==='Thermal Shock');
  })()`),true);
});

for(const hostTeam of ['south','north'])test('host/guest agree on Shrine eco and themed wave rewards with '+hostTeam+' host',async()=>{
  const {host,guest,flush}=await runningMultiplayerRoom(2,hostTeam,true,true,'roster');
  const key=JSON.stringify(guest.run('mpMySeatKey()'));
  host.run(`for(const p of Object.values(mp.arenaPlayers)){p.gold=10000;p.lumber=400;}arenaBroadcast(true);`);flush();
  guest.run(`rosterCommand('recruit',{slot:0,id:'miner'});`);flush();
  const id=guest.run('player.rosterSlots[0].id');
  guest.run(`rosterCommand('upgrade',{slot:0,unitId:${id},id:'health',rank:1});`);flush();
  guest.run('upgradeShrine()');flush();
  assert.deepEqual(guest.value('[player.income,player.woodIncome]'),[2,4.125]);
  assert.equal(host.run(`mp.arenaPlayers[${key}].woodIncome`),4.125);
  host.run(`launchNextWave();while(pendingSpawns.length){const s=pendingSpawns.shift();spawningWaveIdx=s.waveIdx;
    spawnCreep(s.waveDef,s.half,s.side);spawningWaveIdx=null;}arenaBroadcast(true);`);flush();
  assert.deepEqual(host.value('creeps.map(c=>[c.id,c.rosterWaveTeam,c.rosterWaveKind,c.maxHp])'),guest.value('creeps.map(c=>[c.id,c.rosterWaveTeam,c.rosterWaveKind,c.maxHp])'));
  host.run(`for(const c of [...creeps])if(c.rosterWaveKey)applyDamage(c,1e9,null,true);arenaBroadcast(true);`);flush();
  assert.equal(guest.run('player.income'),12);
  assert.equal(guest.run('player.rosterWaveIncome'),10);
  assert.equal(guest.run('player.rosterWaveResult.bonus'),12);
  assert.equal(host.run(`mp.arenaPlayers[${key}].gold`),guest.run('player.gold'));
  host.run('arenaBroadcast(true)');flush();
  assert.equal(guest.run('matchGrades.length'),1);
});


test('bulk Classic sends apply both prices, training, swarm sizes and Classic bounties independently of the roster',()=>{
  const {value}=rosterApp();
  assert.deepEqual(value(`(()=>{
    player.gold=205;player.lumber=0; const base=ROSTER_SENDS_BY_ID.get('miner');
    const ten=buySend('miner',10);const result=[player.gold,player.income,creeps.length,creeps.every(c=>c.bounty===5)];
    const empty=buySend('miner','max'),locked=buySend('hornetflight',1),invalid=buySend('miner',2);
    player.gold=45;buySend('miner',10);const partial=[player.gold,player.income];
    player.shrine=8;player.lumber=9;player.gold=1e7;const mixed=buySend('amberguardian','max');
    const mixedPaid=[player.gold,player.lumber,player.woodIncome];
    player.lumber=50;const wood=buySend('heartwoodgiant','max');
    const woodPaid=[player.gold,player.lumber,player.woodIncome];creeps.length=0;
    player.lumber=100;buySendTraining();player.gold=200;
    const trained=trainedSend(base);buySend('miner','max');
    const training=[player.gold,creeps.length,creeps[0].maxHp===sendShownHp(base),trained.cost];
    creeps.length=0;player.gold=1e6;buySend('hornetflight',1);
    return [ten,result,empty,locked,invalid,partial,mixed,mixedPaid,wood,woodPaid,training,creeps.length,
      player.rosterSlots.every(v=>v===null),creeps.filter(c=>c.side==='west').length];
  })()`),[true,[5,50,20,true],false,false,false,[5,60],true,[9962000,4,.05],true,[9962000,0,1.55],[2,18,true,22],10,true,5]);
});

test('Max charges every affordable order once and delivers both lanes as board capacity opens',()=>{
  const {value}=rosterApp();
  assert.deepEqual(value(`(()=>{
    player.gold=20007;player.lumber=0;buySend('miner','max');
    const initially=[player.gold,player.income,creeps.length,pendingSendBatches.length];
    let west=0,east=0,iterations=0;
    while(pendingSendBatches.length && iterations++<1000){
      for(const c of creeps)c.side==='west'?west++:east++;
      creeps.length=0;drainSendBatches();
    }
    for(const c of creeps)c.side==='west'?west++:east++;
    const cash=player.gold;payIncome();
    player.gold=1e6;buySend('miner','max');const compact=pendingSendBatches.length===1&&creeps.length<=224;
    resetMatchState();return [initially,west,east,cash,compact,pendingSendBatches.length,player.income];
  })()`),[[7,5000,40,1],1000,1000,7,true,0,0]);
});

test('Rank up all quotes the complete cost and grants one rank to each eligible owned tower',()=>{
  const {value}=rosterApp();
  assert.deepEqual(value(`(()=>{
    const r=SOUTH_TOP+5;
    function place(c,race,tier,extra={}){
      const t=makeTower(r,c,race,tier,'player');Object.assign(t,{buildUntil:0},extra);towers.set(t.key,t);return t;
    }
    const bulTier=towerListFor('ice').findIndex(d=>d.special==='bulwark');
    const first=place(5,'ice',0),veteran=place(6,'ninja',0,{level:MAX_LEVEL}),ward=place(7,'ice',bulTier,{ward:'banner',bulwarkRank:1});
    const scaffold=place(8,'ice',0,{buildUntil:100}),ally=place(9,'ice',0,{allySeat:1}),rival=place(10,'ninja',0,{owner:'enemy'}),bare=place(11,'ice',bulTier);
    const {gold,lumber,group}=rankAllPlan();player.gold=gold;player.lumber=lumber-1;
    const poor=rankAllTowers();const intact=player.gold===gold&&towerTotalRank(first)===0;player.lumber++;
    const paid=rankAllTowers();
    return [group.length,poor,intact,paid,player.gold,player.lumber,towerTotalRank(first),towerTotalRank(veteran)-MAX_LEVEL,
      bulwarkRank(ward),[scaffold,ally,rival,bare].map(t=>towerTotalRank(t)+bulwarkRank(t)),selectedGroupKeys.length];
  })()`),[3,false,true,true,0,0,1,1,2,[0,0,0,0],0]);
});

test('computers use their own slot, two-currency expansion, uncapped lumber upgrades and ordinary sends',()=>{
  const {value}=rosterApp();
  assert.deepEqual(value(`(()=>{
    const ai=enemy;ai.shrine=1;ai.lumber=500000;ai.gold=1001000;ai.economyGold=1001000;ai.pressureGold=0;ai.budgetGold=ai.gold;
    applyRosterAction(ai,'recruit',{slot:0,id:'miner'});
    const before=[ai.gold,ai.lumber];updateRosterComputer(ai,ENEMY_HALF);
    const unlocked=[ai.rosterSlots.length,before[0]-ai.gold,before[1]-ai.lumber];
    ai.economyGold=100;ai.pressureGold=0;ai.gold=100;updateRosterComputer(ai,ENEMY_HALF);
    const filled=ai.rosterSlots.filter(Boolean).length;
    for(const u of ai.rosterSlots)for(const up of ROSTER_UPGRADES)u.ranks[up.id]=10;
    ai.gold=0;ai.economyGold=0;ai.pressureGold=0;ai.lumber=1e7;updateRosterComputer(ai,ENEMY_HALF);
    const up=ai.rosterSlots.some(u=>Object.values(u.ranks).includes(11));
    ai.gold=10000;ai.economyGold=10000;ai.budgetGold=10000;ai.shrine=3;
    const denied=aiBuySend(ai,ENEMY_HALF,ROSTER_SENDS_BY_ID.get('sapper'),'economy');
    aiSendEconomy(ai,ENEMY_HALF);const goldEco=ai.classicSendGoldEco;payIncome();
    return [unlocked,filled,up,denied,goldEco>0,ai.income>=goldEco,creeps.length>0,player.rosterSlots.length];
  })()`),[[2,1000000,500000],2,true,false,true,true,true,1]);
});

test('a guest can buy slots, place a bulk order and rank all their towers once across retransmissions',async()=>{
  const {host,guest,flush}=await runningMultiplayerRoom(2,'south',true,true,'roster');
  const key=JSON.stringify(guest.run('mpMySeatKey()'));
  host.run(`mp.arenaPlayers[${key}].gold=1001000;mp.arenaPlayers[${key}].lumber=500001;arenaBroadcast(true)`);flush();
  const hostStart=host.value('[player.gold,player.lumber,player.rosterSlots.length]');
  guest.run(`rosterCommand('unlock',{slot:1});buySend('miner',10);`);
  const commands=guest.value('outbox.splice(0)');
  for(const c of [commands[1],commands[0],...commands])host.run('mpOnMessage('+JSON.stringify(c)+')');
  flush();
  assert.deepEqual(guest.value('[player.gold,player.lumber,player.income,player.rosterSlots.length,creeps.length]'),[800,1,50,2,20]);
  assert.equal(guest.run('creeps.every(c=>c.half===ENEMY_HALF)'),true);
  const [spot]=arenaCells(guest);
  guest.run('buildAt('+JSON.stringify(spot)+')');flush();
  host.run(`for(const t of towers.values())t.buildUntil=0;arenaBroadcast(true);`);flush();
  guest.run('rankAllTowers()');
  const [rank]=guest.value('outbox.splice(0)');host.run('mpOnMessage('+JSON.stringify(rank)+')');flush();
  const after=guest.run('player.gold');host.run('mpOnMessage('+JSON.stringify(rank)+')');flush();
  assert.equal(guest.run('[...towers.values()].filter(isMine).map(towerTotalRank)[0]'),1);
  assert.equal(guest.run('player.gold'),after);
  assert.deepEqual(host.value('[player.gold,player.lumber,player.rosterSlots.length]'),hostStart);
});
