const {test} = require('node:test');
const assert = require('node:assert/strict');
const {boot,runningMultiplayerRoom} = require('../audit/runtime.cjs');

function match(plan) {
  const app=boot();
  app.run(`$('mode-select').value='roster';$('lives-select').value='100';
    profile.missionPlan=${JSON.stringify(plan)};resetMatchState();battleRunning=true;`);
  return app;
}

test('six starter missions can all be earned with ordinary Roster Wars purchases and clean clears',()=>{
  const {value}=match();
  assert.deepEqual(value(`(()=>{
    const tower=makeTower(SOUTH_TOP+6,12,'ice',1,'player');
    selectedTowerTier=1;
    buildAt({r:tower.r,c:tower.c});
    const placed=towers.get(tower.key);
    const start=[player.gold,player.lumber,goldIncomePerCycle(0)];
    simTime=2;updateTower(placed,.1);
    payIncome();rosterCommand('recruit',{id:'miner',slot:0});
    for (let w=1;w<=10;w++){
      wave=w;
      for(let tick=0;tick<(w===1?2:3);tick++) payIncome();
      if (w<=2) buySend('miner','max');
      if (w===7) {upgradeShrine();upgradeShrine();}
      if (w===10) buyLumber(true);
      awardRosterWave(PLAYER_HALF,w,0);
    }
    return [start,player.missionMarks.map(x=>x!=null),Missions.button().includes('6/6'),player.rosterWaveIncome];
  })()`),[[4,2,23],[true,true,true,true,true,true],true,100]);
});

test('income uses the HUD tick, locks on reach, and tracks exact fractional wood even after a sale',()=>{
  const {value}=match([{kind:'income',target:35,wave:1},{kind:'woodIncome',target:.125,wave:1},{kind:'woodIncome',target:.13,wave:1}]);
  assert.deepEqual(value(`(()=>{
    rosterCommand('recruit',{slot:0,id:'miner'});
    const before=player.missionMarks.slice();
    awardRosterWave(PLAYER_HALF,1,0);
    rosterCommand('sell',{slot:0,unitId:player.rosterSlots[0].id});
    return [before,player.missionMarks,player.woodIncome,goldIncomePerCycle(player.income),Missions.button().includes('2/3')];
  })()`),[[null,.125,null],[35,.125,.125],0,33,true]);
});

test('reserves use spendable amounts at the exact team clear including the grade bonus, never a high-water mark',()=>{
  const {value}=match([{kind:'gold',target:500,wave:2},{kind:'lumber',target:5,wave:2},{kind:'gold',target:501,wave:2}]);
  assert.deepEqual(value(`(()=>{
    player.gold=1000;player.lumber=5;player.woodBank=.99;
    awardRosterWave(PLAYER_HALF,1,0);upgradeShrine();player.gold=490;wave=3;
    awardRosterWave(ENEMY_HALF,2,0);awardRosterWave(PLAYER_HALF,3,0);
    const waiting=player.missionMarks.slice();
    player.gold=490;awardRosterWave(PLAYER_HALF,2,2);
    const paid=[player.gold,player.lumber,player.income];
    player.gold=10000;player.lumber=20;awardRosterWave(PLAYER_HALF,2,0);
    return [waiting,paid,player.missionMarks,Missions.button().includes('1/3'),player.gold];
  })()`),[[null,null,null],[500,4,30],[500,4,500],true,10000]);
});

test('the opening builder determines the exact tower for every playable line, even on shorter lines',()=>{
  for (const target of [2,8]){
    const {run}=match([{kind:'tower',target,wave:1}]);
    assert.equal(run(`playableRaces.every(r=>{
      selectedRace=r;resetMatchState();
      const tier=Math.min(${target},TOWERS[r.id].length)-1;
      const t=testTower(r.id,TOWERS[r.id][tier].name);updateTower(t,.02);
      return player.missionMarks[0]===1;
    })`),true);
  }
});

test('reject allied, rival, wrong builder and unfinished towers, include construction ending on the exact deadline',()=>{
  const {value}=match([{kind:'tower',target:2,wave:1},{kind:'tower',target:3,wave:2}]);
  assert.deepEqual(value(`(()=>{
    const add=(c,race,tier,fields={})=>{
      const t=Object.assign(makeTower(SOUTH_TOP+5,c,race,tier,'player'),{buildUntil:0},fields);
      towers.set(t.key,t);updateTower(t,.02);return t;
    };
    add(4,'ice',1,{allySeat:1});add(5,'ice',1,{owner:'enemy'});add(6,'fire',1);
    add(7,'ice',0);add(8,'ice',1,{buildUntil:2});const late=add(9,'ice',2,{buildUntil:4.01});
    const before=player.missionMarks.slice();
    simTime=2;awardRosterWave(PLAYER_HALF,1,0);
    simTime=4;awardRosterWave(PLAYER_HALF,2,0);
    simTime=5;updateTower(late,.02);
    return [before,player.missionMarks,Missions.button().includes('1/2')];
  })()`),[[null,null],[1,0],true]);
});

test('tiering and weapon fitting count, and the completed objective survives sale',()=>{
  for(const [race,action] of [['ice','tier'],['ninja','weapon:1']]){
    const {value}=match([{kind:'tower',target:2,wave:3}]);
    assert.deepEqual(value(`(()=>{
      player.races=['${race}'];player.gold=1000;
      const t=testTower('${race}',TOWERS['${race}'][0].name);
      selectedTowerKey=t.key;selectedGroupKeys=[t.key];towerAction('${action}');
      const earned=player.missionMarks[0];towerAction('sell');
      awardRosterWave(PLAYER_HALF,3,0);
      return [earned,player.missionMarks[0],towers.has(t.key)];
    })()`),[1,1,false]);
  }
});

test('bad or stale settings fall back to six missions, rematches clear results and other modes stay untouched',()=>{
  const {value}=match();
  assert.deepEqual(value(`(()=>{
    const bad=[[],[{kind:'toString',target:1,wave:1}],[{kind:'tower',target:9,wave:2}],
      [{kind:'gold',target:0,wave:1}],[{kind:'income',target:Infinity,wave:1}],[{kind:'shrine',target:9,wave:1}],
      [{kind:'lumber',target:1,wave:1.5}],[{kind:'woodIncome',target:.0001,wave:3}]];
    const defaults=bad.every(x=>{profile.missionPlan=x;return Missions.wire().length===6});
    profile.missionPlan=[{kind:'lumber',target:5,wave:8},{kind:'woodIncome',target:.125,wave:1}];
    resetMatchState();awardRosterWave(PLAYER_HALF,1,0);const frozen=player.missionMarks.slice();
    resetMatchState();const fresh=player.missionMarks.slice();
    const other=['classic','skirmish','survival'].map(mode=>{
      $('mode-select').value=mode;resetMatchState();
      return !player.missionMarks && !Missions.button() && !Missions.wire() && !rosterPanelMarkup().includes('data-missions');
    });
    return [defaults,frozen,fresh,other];
  })()`),[true,[0,null],[null,null],[true,true,true]]);
});

test('the lobby locks the custom plan with Ready, never overwrites guest settings and does not change a running match',()=>{
  const {value}=match();
  assert.deepEqual(value(`(()=>{
    mp.active=true;mp.role='host';mp.started=false;mp.sid='host';
    lobbyResetIfChanged();mp.lobbyReadyPlayers.host=true;const old=mp.lobbyRevision;
    profile.missionPlan=[{kind:'lumber',target:4,wave:3}];lobbyResetIfChanged();
    const changed=!mp.lobbyReadyPlayers.host && mp.lobbyRevision===old+1;
    const msg=lobbyReadyState();mp.role='guest';mp.started=false;delete profile.missionPlan;
    Missions.accept(msg.missions);resetMatchState();
    const len=player.missionMarks.length;
    Missions.accept([{kind:'gold',target:1,wave:1}]);
    awardRosterWave(PLAYER_HALF,3,0);
    return [changed,len,profile.missionPlan==null,player.missionMarks,Missions.button().includes('0/1')];
  })()`),[true,1,true,[2],true]);
});

for (const side of ['north','south']) test('personal tower and economy goals survive redundant snapshots with a '+side+' host',async()=>{
  const {host,guest,flush}=await runningMultiplayerRoom(2,side,true,false,'roster');
  const key=JSON.stringify(guest.run('mpMySeatKey()'));
  host.run(`const guestPurse=mp.arenaPlayers[${key}];
    guestPurse.gold=40;arenaBroadcast(true);`);flush();
  guest.run(`rosterCommand('recruit',{slot:0,id:'miner'})`);flush();
  host.run(`const guestTower=makeTower(SOUTH_TOP+5,12,guestPurse.races[0],1,'player');
    guestTower.buildUntil=0;guestTower.mapSeatKey=${key};towers.set(guestTower.key,guestTower);
    updateTower(guestTower,.01);player.gold=500;awardRosterWave(PLAYER_HALF,2,0);
    awardRosterWave(PLAYER_HALF,5,0);arenaBroadcast(true);`);flush();
  assert.deepEqual(host.value('player.missionMarks'),[0,null,null,534,null,null]);
  assert.deepEqual(guest.value('player.missionMarks'),[1,null,.125,54,null,null]);
  guest.run(`player.gold=1e9;player.woodIncome=4;Missions.clear(player,5);Missions.income(player);`);
  assert.deepEqual(guest.value('player.missionMarks'),[1,null,.125,54,null,null]);
  host.run('arenaBroadcast(true);arenaBroadcast(true)');flush();
  assert.deepEqual(guest.value('player.missionMarks'),host.value('guestPurse.missionMarks'));
  assert.equal(guest.run("Missions.button().includes('2/6')"),true);
});

test('mission and HUD ticks keep fractional income that changes whether a target is met',()=>{
  const {value}=match([{kind:'income',target:23.4,wave:1},{kind:'woodIncome',target:.13,wave:1}]);
  assert.deepEqual(value(`(()=>{
    rosterCommand('recruit',{slot:0,id:'scout'});renderHud();
    return [$('income-label').textContent,$('wood-income-label').textContent,player.missionMarks];
  })()`),['+23.4','+0.125',[23.4,null]]);
});

test('a Bulwark objective requires a finished Stake, independent of the number of builder tiers',()=>{
  const {value}=match([{kind:'tower',target:0,wave:3}]);
  assert.deepEqual(value(`(()=>{
    const attack=testTower('ice',TOWERS.ice.at(-1).name);updateTower(attack,.02);
    const early=player.missionMarks[0];
    const stake=testTower('ice','Bulwark Stake');updateTower(stake,.02);
    return [early,player.missionMarks[0]];
  })()`),[null,1]);
});
