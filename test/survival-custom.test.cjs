// Run with node test/survival-custom.test.cjs. No packages required.
const assert = require('node:assert/strict');
const source = require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0];
new Function(source); // Parse the complete game, including templates.
const core = source.slice(source.indexOf('/* Custom Survival.'),source.indexOf('function svOpen('));
const functions = ['sendUpgradesMarkup','spawnCreep','upgradeShrine','payWoodIncome','playerTickGold','waveDefFor','queueWaveSpawns','coopCreeps','coopFollowCreeps','launchNextWave'].map(name=>{
  const start=source.indexOf('function '+name+'(');
  assert.ok(start>=0,name);
  return source.slice(start,source.indexOf('\n}',start)+2);
});
const test = new Function('assert', [core,...functions,`
let matchMode='survival', pendingDaily=false, battleRunning=true, matchOver=false, simTime=0;
let coop=false, mpCoop=()=>coop, coopGuest=()=>false, START_LUMBER=2;
let player={lumber:200,gold:100,income:10,shrine:1,lumberSpent:0};
const noop=()=>{},renderTowerList=noop,renderSendPanel=noop,renderHud=noop,log=noop,award=noop,Missions={income:noop};
const towerDefRaw=(id,tier)=>({cost:100,special:id==='stake'?'bulwark':''});
const towerDef=towerDefRaw;\nconst left=()=>0,hasNeutralWaves=()=>true,questEvent=noop,autoSend={on:false},escapeHTML=s=>s;
let incomeClock=30,waveClock=30;
${source.split("\n").find(line=>line.startsWith('function currentIncomePeriod('))}
const PLAYER_HALF='south',pendingSpawns=[],creeps=[],waveBoards={};
const WAVES=Array(25).fill({hp:100,armor:3,spd:2,count:5}),WAVE_LADDER_TOP_LOAD=500;
let wave=1,creepSerial=0,spawningWaveIdx=null,boardSizeNow='normal';
const SPAWNS={south:{west:{c:1,r:1},east:{c:5,r:1}}},TRAIT={hpScaleNeutral:1,armorBonus:0};
const survivalDifficulty=()=>({hp:1,armor:0}),waveHpMult=n=>n>13?2:1,CREEP_HP_SCALE=1,overtimeHpMult=()=>1,relaxedMatch=()=>false;
svLobby={army:'Roster Wars',inflate:true,hp:100};svReset();
assert.equal(svClean({period:12}).period,30);
for(const period of [10,25,30])for(const eco of [10,15,25,30]){
  wave=0;
  svPending={...sv,period,eco};
  launchNextWave();
  assert.equal(waveClock,period);
  assert.equal(currentIncomePeriod(),eco);
  assert.equal(svPending,null);
}
for(wave=1;wave<=100;wave++){
  pendingSpawns.length=0;
  queueWaveSpawns(waveDefFor(wave));
  const guards=pendingSpawns.filter(s=>!s.waveDef.air),dragons=pendingSpawns.filter(s=>s.waveDef.air);
  assert.equal(guards.length,wave+5);
  assert.equal(dragons.length,2+2*Math.floor((wave-1)/10));
  for(const group of [guards,dragons])for(let i=1;i<group.length;i+=2){
    assert.equal(group[i-1].at,group[i].at);
    assert.notEqual(group[i-1].side,group[i].side);
  }
}
for(let i=0;i<12;i++){
  assert.equal(svShop('ice',0).cost,100+10*i);
  svBought({raceId:'ice',tier:0},100+10*i);
}
assert.equal(svShop('ice',1).cost,100);
assert.equal(svShop('stake',0).cost,100);
for(let rank=2;rank<=15;rank++){
  const before=player.lumber;
  upgradeShrine();
  assert.equal(before-player.lumber,Math.max(1,rank-4));
  assert.equal(player.woodIncome,(rank-1)*.125);
}
const initial=player.lumber;
for(let i=0;i<5;i++)svBuy('H');
svBuy('A');svBuy('V');svBuy('S');
assert.equal(initial-player.lumber,18);
assert.equal(playerTickGold(),player.income+player.lumber+40);
assert.equal(svEffect('S'),.005);
wave=14;
const spawn=()=>spawnCreep(waveDefFor(wave),PLAYER_HALF,'west');
assert.equal(spawn().hp,190);
assert.equal(spawn().armor,3);
assert.equal(spawn().spd,1.9999);
sv.base=false;
assert.equal(spawn().hp,195);
boardSizeNow='survival';
assert.equal(spawn().hp,215);
creeps.length=0;
spawningWaveIdx=wave;
for(const entry of svFormation(wave,waveDefFor(wave)))spawnCreep(entry.waveDef,entry.half,entry.side);
const rows=coopCreeps();
assert.equal(rows.length,23);
creeps.length=0;
coopFollowCreeps(rows);
assert.equal(creeps.filter(c=>c.air).length,4);
assert.equal(creeps[0].name,'Goldguard');
assert.equal(creeps[0].spd,rows[0][16]);
coop=true;
const msg={...svWire(),ranks:{H:2,A:0,V:0,S:0},held:6,shrine:3};
svReceive(msg);
assert.equal(svEffect('H'),7);
assert.equal(svGold(true),26);
const total=svGold()+svGold(true);
sv.pool='Shared Eco';sv.share=50;
assert.equal(svGold()+svGold(true),total);
sv.wood=true;
for(let i=0;i<8;i++)payWoodIncome(player);
assert.equal(player.lumber,initial-18+8);
sv.pool='Shared Bank';
assert.equal(svGold(),svGold(true));
svReceive({...msg,ask:1});svReceive({...msg,ask:1});
assert.equal(player.svSent,100);
assert.equal(player.gold,0);
svReceive({...msg,ask:1,sent:20});svReceive({...msg,ask:1,sent:20});
assert.equal(player.gold,20);
const LUMBER_ICON='L';
coop=false;svLobby=null;svReset();wave=1;boardSizeNow='normal';
player.lumber=11;player.lumberSpent=0;
const wallet=player.gold;
assert.equal(sv,null);
assert.equal(spawn().hp,100);
assert.equal(playerTickGold(),10);
for(const label of ['Withering','Corrosion','Hindrance','Synergy Effect']){
  assert.ok(sendUpgradesMarkup().includes(label));
}
assert.ok(!sendUpgradesMarkup().includes('data-send-up'));
svBuy('H',true);
assert.equal(player.svRanks.H,4);
assert.equal(player.lumber,1);
assert.equal(player.lumberSpent,10);
assert.equal(svRankPrice('H'),5);
assert.equal(spawn().hp,96);
assert.equal(playerTickGold(),30);
assert.ok(sendUpgradesMarkup().includes('Rank 4'));
svBuy('H');assert.equal(player.svRanks.H,4);
svBuy('A');assert.equal(spawn().armor,2);
assert.equal(player.lumber,0);assert.equal(player.gold,wallet);
svLobby={price:0,income:7,base:false,H:2};svReset();player.lumber=4;
svBuy('H',true);assert.equal(player.svRanks.H,4);
assert.equal(spawn().hp,117);assert.equal(playerTickGold(),38);
assert.equal(player.lumber,0);
pendingDaily=true;svReset();player={lumber:8};
svBuy('H');assert.equal(player.lumber,8);
pendingDaily=false;

matchMode='classic';svReset();assert.equal(sv,null);
assert.equal(svShop('ice',0).cost,100);
`].join('\n'));
test(assert);
console.log('Custom Survival checks passed');
