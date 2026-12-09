const {test}=require('node:test');
const assert=require('node:assert/strict');
const {boot,fundedArena,arenaCells}=require('../audit/runtime.cjs');

test('each landed Fist combo strike counts toward hits and ranks while preserving every fire proc',()=>{
 for(const name of ['Initiate','Fist Master'])for(const [roll,hits] of name==='Fist Master'?[[.75,1],[.499,2],[.5,3]]:[[.5,1],[.499,2]]){
  const {value}=boot();
  const out=value(`(()=>{const t=testTower('ninja',${JSON.stringify(name)});t.bolt='fire';
   const c=testCreep(t.c+1,t.r+.5),damage=towerLiveStats(t).dmg;rng=()=>${roll};
   testHit(t,c);return {damage:1e6-c.hp,base:damage,hits:t.landedHits,bank:t.rankBank,burns:c.dots.length};})()`);
  assert.equal(out.damage,out.base*hits);assert.equal(out.hits,hits);assert.equal(out.bank,hits);assert.equal(out.burns,hits);
 }
});

test('Fist combo earns a free promotion and carries both landed strikes through the rank boundary',()=>{
 const {value}=boot();
 assert.deepEqual(value(`(()=>{const t=testTower('ninja','Fist Master'),c=testCreep(t.c+1,t.r+.5);
  player.gold=0;player.lumber=0;grantTowerXp(t,4);rng=()=>0;testHit(t,c);
  return [t.landedHits,towerTotalRank(t),t.rankBank,player.gold,player.lumber];})()`),[6,1,1,0,0]);
});

test('Fist counts real shield and body strikes without extra imbuement, DOT or killing-blow credits',()=>{
 for(const [bolt,hp,shield,want] of [['chaos',1e6,0,2],['fire',1e6,30,2],['fire',10,0,1],['fire',0,0,0]]){
  const {value}=boot();
  const out=value(`(()=>{const t=testTower('ninja','Fist Master');t.bolt=${JSON.stringify(bolt)};
   const c=testCreep(t.c+1,t.r+.5,{hp:${hp},maxHp:1e6,shield:${shield},shieldMax:${shield}});rng=()=>0;
   testHit(t,c);const hits=t.landedHits||0;if(c.hp>0){c.stunUntil=simTime+10;simTime+=.1;updateCreep(c,.1);}
   return [hits,t.landedHits||0];})()`);
  assert.deepEqual(out,[want,want]);
 }
});

test('shared snapshots preserve Fist combo hit credit, rank and carried progress on both clients',async()=>{
 for(const [roll,hits] of [[0,2],[.5,3]]){
 const {host,guest,flush}=await fundedArena();const [cell]=arenaCells(host);
 host.run("for(const p of Object.values(mp.arenaPlayers))p.races=['ninja'];arenaBroadcast(true);");flush();
 guest.run('buildAt('+JSON.stringify(cell)+')');flush();
 host.run(`const fist=[...towers.values()][0];fist.tier=TOWERS.ninja.findIndex(d=>d.name==='Fist Master');fist.buildUntil=0;fist.bolt='fire';
  grantTowerXp(fist,4);const target=testCreep(fist.c+1,fist.r+.5);rng=()=>${roll};testHit(fist,target);arenaBroadcast(true);`);flush();
 for(const client of [host,guest])assert.deepEqual(client.value("(()=>{const t=[...towers.values()][0];return [t.landedHits,towerTotalRank(t),t.rankBank];})()"),[4+hits,1,hits-1]);
 }
});

test('Initiate offers all seven Master fittings at the same initial price and can swap back to Fist',()=>{
 const {value}=boot();
 const out=value(`(()=>{const t=testTower('ninja','Initiate');
  const starter={name:towerDef(t.raceId,t.tier).name,damage:towerLiveStats(t).dmg,gold:t.invested,builds:buildableListFor('ninja').map(x=>x.def.name)};
  const options=weaponsFor(t).map(({def,tier})=>[def.name,weaponCost(t,tier)]);
  selectedTowerKey=t.key;selectedGroupKeys=[t.key];player.gold=4;
  const fist=TOWERS.ninja.findIndex(d=>d.name==='Fist Master');towerAction('weapon:'+fist);
  const refused=[t.tier,player.gold];player.gold=10;t.level=2;t.rank=4;t.rankBank=7;t.bolt='fire';t.kills=9;
  towerAction('weapon:'+fist);const fitted=[towerDef(t.raceId,t.tier).name,player.gold,t.invested,t.level,t.rank,t.rankBank,t.bolt,t.kills];
  towerAction('weapon:1');towerAction('weapon:'+fist);
  return {starter,options,refused,fitted,swapped:[towerDef(t.raceId,t.tier).name,player.gold,t.invested,t.level,t.rank,t.rankBank,t.bolt,t.kills]};})()`);
 assert.deepEqual(out.starter,{name:'Initiate',damage:8,gold:5,builds:['Initiate',...out.options.map(([name])=>name),'Bulwark Stake']});
 assert.equal(out.options.length,7);assert.ok(out.options.every(([,cost])=>cost===5));
 assert.deepEqual(new Set(out.options.map(([name])=>name)),new Set(['Fist Master','Dagger Master','Sword Master','Mace Master','Spear Master','Shadow Master','Shuriken Master']));
 assert.deepEqual(out.refused,[0,4]);
 assert.deepEqual(out.fitted,['Fist Master',5,10,2,4,7,'fire',9]);
 assert.deepEqual(out.swapped,['Fist Master',3,12,2,4,7,'fire',9]);
});

test('Ninja fitting addition retains existing Master tier IDs and Bulwark durability',()=>{
 const {value}=boot();
 assert.deepEqual(value(`(()=>{const list=towerListFor('ninja'),wall=towerDef('ninja',list.findIndex(d=>d.special==='bulwark'));
  const dagger=testTower('ninja','Dagger Master'),c=testCreep(dagger.c+1,dagger.r+.5,{armor:8});testHit(dagger,c);
  return {existing:list.slice(1,7).map(d=>d.name),wall:[towerMaxHp(wall,wall.tier,0),wall.color,wall.symbol],daggerDamage:1e6-c.hp};})()`),
  {existing:['Dagger Master','Sword Master','Mace Master','Spear Master','Shadow Master','Shuriken Master'],wall:[1848,'#9aa7bd','⬛'],daggerDamage:30});
});

test('shared Initiate fitting and Fist swaps preserve progress and charge only their owner',async()=>{
 const {host,guest,flush}=await fundedArena();const [cell]=arenaCells(host);
 host.run("for(const p of Object.values(mp.arenaPlayers))p.races=['ninja'];arenaBroadcast(true);");flush();
 guest.run('buildAt('+JSON.stringify(cell)+')');flush();
 host.run("for(const t of towers.values()){t.buildUntil=0;t.level=2;t.rank=4;t.rankBank=7;t.bolt='fire';t.kills=9;}arenaBroadcast(true);");flush();
 guest.run("const mine=[...towers.values()].find(isMine);selectedTowerKey=mine.key;selectedGroupKeys=[mine.key];towerAction('weapon:'+TOWERS.ninja.findIndex(d=>d.name==='Fist Master'));");flush();
 for(const client of [host,guest])assert.deepEqual(client.value("(()=>{const t=[...towers.values()][0];return [towerDef(t.raceId,t.tier).name,towerDef(t.raceId,t.tier).dmg,t.level,t.rank,t.rankBank,t.bolt,t.kills];})()"),['Fist Master',20,2,4,7,'fire',9]);
 assert.equal(host.run('player.gold'),100000);assert.equal(guest.run('player.gold'),99990);
 guest.run("towerAction('weapon:1')");flush();
 guest.run("towerAction('weapon:'+TOWERS.ninja.findIndex(d=>d.name==='Fist Master'))");flush();
 assert.equal(guest.run('player.gold'),99988);assert.equal(host.run('player.gold'),100000);
 for(const client of [host,guest])assert.equal(client.run("towerDef('ninja',[...towers.values()][0].tier).name"),'Fist Master');
});

test('Shadow full damage does not shrink with crowd size and keeps cross, range and half limits',()=>{
 for(const count of [1,2,4,10]){
  const {value}=boot();
  const out=value(`(()=>{const t=testTower('ninja','Shadow Master');t.bolt='fire';
   const group=Array.from({length:${count}},(_,i)=>testCreep(t.c+.5,t.r+.8+i*.05));
   const diagonal=testCreep(t.c+1.5,t.r+1.5),far=testCreep(t.c+.5,t.r+3),rival=testCreep(t.c+.5,t.r+1,{half:ENEMY_HALF});
   fireNinjaPulse(t,towerLiveStats(t));return {damage:group.map(c=>1e6-c.hp),burns:group.map(c=>c.dots.length),misses:[diagonal,far,rival].map(c=>1e6-c.hp),hits:t.landedHits,bank:t.rankBank};})()`);
  assert.deepEqual(out.damage,Array(count).fill(40));assert.ok(out.burns.every(n=>n===1));
  assert.deepEqual(out.misses,[0,0,0]);assert.equal(out.hits,count);assert.equal(out.bank,count);
 }
});

test('attacker cost ladder prices combat separately from recurring lumber income',()=>{
 const {value}=boot();
 assert.deepEqual(value("SENDS.filter(s=>s.attacker).map(s=>[s.id,s.lumber,s.woodIncome,s.cost,s.income])"),[
  ['sapper',10,.2,0,0],['breacher',20,.35,0,0],['breaker',30,.6,0,0],['ruiner',50,1.6,0,0]
 ]);
 const paybacks=value("SENDS.filter(s=>s.attacker).map(s=>sendRoi(s))");
 for(const [i,want] of [10/.2,20/.35,30/.6,50/1.6].entries())assert.ok(Math.abs(paybacks[i]-want)<1e-9);
});

test('shared human purchases preserve reduced attacker health, charge once and preserve teammate money',async()=>{
 for(const [id,price,income,hp] of [['sapper',10,.2,1120],['breacher',20,.35,2240],['breaker',30,.6,4160],['ruiner',50,1.6,10800]]){
  const {host,guest,flush}=await fundedArena();
  host.run("for(const p of Object.values(mp.arenaPlayers)){p.shrine=5;p.lumber=100;p.woodIncome=0;}arenaBroadcast(true);");flush();
  guest.run("buySend("+JSON.stringify(id)+")");
  const command=guest.value("outbox.find(m=>m.t==='arena-command')");flush();
  assert.equal(guest.run('player.lumber'),100-price);
  assert.equal(guest.run('player.woodIncome'),income);
  assert.equal(host.run('player.lumber'),100);
  assert.equal(host.run('creeps.filter(c=>c.attacker).length'),2);
  for(const client of [host,guest])assert.deepEqual(client.value('creeps.filter(c=>c.attacker).map(c=>[c.hp,c.maxHp])'),[[hp,hp],[hp,hp]]);
  host.run('mpOnMessage('+JSON.stringify(command)+')');flush();
  assert.equal(guest.run('player.lumber'),100-price);
  assert.equal(host.run('creeps.filter(c=>c.attacker).length'),2);
 }
});

test('all AI attacker purchases spawn reduced health, convert only missing lumber and charge the real purse',()=>{
 for(const [id,price,income,hp] of [['sapper',10,.2,1120],['breacher',20,.35,2240],['breaker',30,.6,4160],['ruiner',50,1.6,10800]]){
  const {value}=boot();
  assert.deepEqual(value("(()=>{const ai=makeAlly(PLAYER_HALF,1,'earth',2),s=SENDS.find(s=>s.id==="+JSON.stringify(id)+");Object.assign(ai,{shrine:5,gold:499,lumber:"+ (price-1)+",economyGold:0,pressureGold:499,budgetGold:499});const rejected=aiBuySend(ai,PLAYER_HALF,s,'pressure');ai.gold++;ai.pressureGold++;ai.budgetGold++;const bought=aiBuySend(ai,PLAYER_HALF,s,'pressure');return [rejected,bought,ai.gold,ai.lumber,ai.woodIncome,creeps.length,creeps.map(c=>[c.hp,c.maxHp])];})()"),[false,true,0,0,income,2,[[hp,hp],[hp,hp]]]);
 }
});

test('shared Crystal groups and free bonus changes cannot cross human ownership',async()=>{
 const {host,guest,flush}=await fundedArena();const [a,b,c,d]=arenaCells(host);
 host.run("for(const p of Object.values(mp.arenaPlayers))p.races=['crystal'];arenaBroadcast(true);");flush();
 host.run('buildAt('+JSON.stringify(a)+');buildAt('+JSON.stringify(b)+');');flush();
 guest.run('buildAt('+JSON.stringify(c)+');buildAt('+JSON.stringify(d)+');');flush();
 assert.deepEqual(host.value("[...towers.values()].map(t=>crystalFormation(t).members.length)"),[2,2,2,2]);
 host.run("batchAction([...towers.values()].filter(isMine),'crystal:range');arenaBroadcast(true);");flush();
 assert.deepEqual(host.value("[...towers.values()].map(t=>[mpTowerSeatKey(t),t.crystalBonus||'damage'])"),[
  ['south:0','range'],['south:0','range'],['south:1','damage'],['south:1','damage']
 ]);
 assert.deepEqual(guest.value("[...towers.values()].map(t=>crystalFormation(t).members.length)"),[2,2,2,2]);
});

test('single player Crystal groups stay separate from friendly computer tower owners',()=>{
 const {value}=boot();
 assert.deepEqual(value("(()=>{const a=testTower('crystal',TOWERS.crystal[0].name);const b=makeTower(a.r,a.c+1,'crystal',0,'player');b.buildUntil=0;b.allySeat=1;b.allyHalf=PLAYER_HALF;addTower(b);return [crystalFormation(a).members.length,crystalFormation(b).members.length];})()"),[1,1]);
});

test('unaffordable attacker turns yield to regular pressure after the deadline or in finish mode',()=>{
 for(const finish of [false,true]){
  const {value}=boot();
  const row=value("(()=>{const ai=makeAlly(PLAYER_HALF,1,'tech',2);matchMode='classic';enemy.lives=100;simTime="+(finish?1:20)+";Object.assign(ai,{gold:4000,lumber:0,economyGold:0,pressureGold:4000,budgetGold:4000,shrine:5,towersBuilt:12,pressureTurn:5,preparingSince:0,preparingAttack:{id:'sapper'}});ai.attackPlan={mode:'"+(finish?"finish":"pressure")+"',opening:false,blocked:false,finish:"+finish+",burst:1,shrine:5,economyShare:.2,pressureShare:.45};aiSendPressure(ai,PLAYER_HALF);const waited=creeps.length===0&&ai.pressureTurn===5;if(!"+finish+"){simTime=41;aiSendPressure(ai,PLAYER_HALF);}return {waited,spent:4000-ai.gold,regular:creeps.filter(c=>!c.attacker).length,attackers:creeps.filter(c=>c.attacker).length,turn:ai.pressureTurn,gold:ai.gold};})()");
  if(!finish)assert.equal(row.waited,true);
  assert.ok(row.spent>0);assert.ok(row.regular>0);assert.equal(row.attackers,0);assert.ok(row.turn>5);assert.ok(row.gold>=0);
 }
});


test('Fire and Toxic imbuements retain more than 30 mixed stacks on Ninja and Tech',()=>{
 for(const race of ['ninja','tech']){
 const {value}=boot();const out=value(`(()=>{const t=testTower('${race}',TOWERS['${race}'][0].name),c=testCreep(t.c+.5,t.r+1);
  c.stunUntil=simTime+10;for(let i=0;i<100;i++){applyBoltEffects(c,t,{dmg:30,bolt:'fire'});applyBoltEffects(c,t,{dmg:30,bolt:'toxic'});}
  const n=c.dots.length;updateCreep(c,.2);return [n,1e6-c.hp,t.landedHits||0,c.slowPct];})()`);
 assert.equal(out[0],200);assert.ok(Math.abs(out[1]-55)<1e-7);assert.equal(out[2],0);assert.equal(out[3],60);
 }
});

test('uncapped Toxic stops at one HP while Fire can kill',()=>{
 const {value}=boot();assert.deepEqual(value(`(()=>{const t=testTower('ninja','Fist Master'),c=testCreep(t.c+.5,t.r+1,{hp:100,maxHp:100});
 c.stunUntil=simTime+10;for(let i=0;i<100;i++)applyBoltEffects(c,t,{dmg:30,bolt:'toxic'});updateCreep(c,2);
 const hp=c.hp;applyBoltEffects(c,t,{dmg:30,bolt:'fire'});updateCreep(c,1);return [hp,c.hp,t.landedHits||0];})()`),[1,0,0]);
});

test('native ignite cannot evict uncapped imbuements and mass expiry retains live effects',()=>{
 const {value}=boot();assert.deepEqual(value(`(()=>{const c=testCreep(12,30);c.stunUntil=simTime+20;
 for(let i=0;i<1000;i++){pushDot(c,1,3,'boltfire');pushDot(c,1,4,'bolttoxic',true);}
 for(let i=0;i<50;i++)pushDot(c,1,3);
 const counts=[c.dots.filter(d=>d.tag==='boltfire').length,c.dots.filter(d=>d.tag==='bolttoxic').length,c.dots.filter(d=>!d.tag).length];
 simTime+=3;updateCreep(c,.1);const remaining=c.dots.length;simTime++;updateCreep(c,.1);return [counts,remaining,c.dots.length];})()`),[[1000,1000,30],1000,0]);
});

test('shared host applies uncapped burns while guest receives health and only a DOT indicator',async()=>{
 const {host,guest,flush}=await fundedArena();
 host.run("const burning=testCreep(12,30);burning.stunUntil=simTime+10;for(let i=0;i<200;i++)pushDot(burning,10,3,'boltfire');updateCreep(burning,.2);arenaBroadcast(true);");flush();
 assert.equal(host.run('burning.dots.length'),200);
 assert.equal(host.run('burning.hp'),999600);
 assert.deepEqual(guest.value('creeps.map(c=>[c.hp,c.dots.length])'),[[999600,1]]);
});

test('attackers take priority across targeting modes, then ordinary creeps resume',()=>{
 const {value}=boot();
 assert.deepEqual(value(`(()=>{const t=testTower('ice',TOWERS.ice[0].name),s={...towerLiveStats(t),range:5};
  const ordinary=testCreep(t.c+.6,t.r+.5,{cpIndex:8,hp:1});
  const a=testCreep(t.c+2,t.r+.5,{attacker:true,cpIndex:1,hp:100});
  const b=testCreep(t.c+3,t.r+.5,{attacker:true,cpIndex:2,hp:200});
  const picks=['first','last','strong','weak','near'].map(p=>{t.priority=p;return pickTarget(t,s).id===({'first':b,'last':a,'strong':b,'weak':a,'near':a}[p]).id;});
  a.hp=0;b.x=t.c+20;const fallback=pickTarget(t,s)===ordinary;
  ordinary.hp=0;return [picks,fallback,pickTarget(t,s)===null];})()`),[[true,true,true,true,true],true,true]);
});

test('attacker focus respects range, board half and air restrictions before prioritizing',()=>{
 const {value}=boot();
 assert.deepEqual(value(`(()=>{const t=testTower('ice',TOWERS.ice[0].name),s={...towerLiveStats(t),range:5};
  const ordinary=testCreep(t.c+1,t.r+.5);
  testCreep(t.c+20,t.r+.5,{attacker:true});testCreep(t.c+1,t.r+.5,{attacker:true,half:ENEMY_HALF});
  testCreep(t.c+1,t.r+.5,{attacker:true,hp:0});
  const air=testCreep(t.c+2,t.r+.5,{attacker:true,air:true});
  const groundOnly=pickTarget(t,{...s,groundOnly:true})===ordinary;
  const both=pickTarget(t,s)===air;
  air.hp=0;ordinary.air=true;const ground=testCreep(t.c+2,t.r+.5,{attacker:true});
  return [groundOnly,both,pickTarget(t,{...s,airOnly:true})===ordinary,pickTarget(t,s)===ground];})()`),[true,true,true,true]);
});

test('attacker focus overrides ordinary held marks and Entangle bosses',()=>{
 const {value}=boot();
 assert.deepEqual(value(`(()=>{const t=testTower('tech',TOWERS.tech[0].name),s={...towerLiveStats(t),range:5};
  const ordinary=testCreep(t.c+1,t.r+.5,{boss:true,cpIndex:8});
  const a=testCreep(t.c+2,t.r+.5,{attacker:true});t.paintedId=ordinary.id;
  const held=pickTarget(t,{...s,special:'targetpainter'})===a;
  const entangle=pickTarget(t,{...s,special:'entangle'})===a;
  a.hp=0;return [held,entangle,pickTarget(t,{...s,special:'targetpainter'})===ordinary];})()`),[true,true,true]);
});

test('combat-to-Bulwark upgrades are rejected for every race while direct builds remain',()=>{
 const {value}=boot();
 assert.deepEqual(value(`(()=>{player.gold=100000;player.lumber=1000;
  return races.map(r=>{const list=towerListFor(r.id),tier=list.findIndex(d=>d.special==='bulwark')-1;
   const t=testTower(r.id,list[tier].name),before=[t.tier,t.blockHp,player.gold,player.lumber];
   selectedTowerKey=t.key;selectedGroupKeys=[t.key];const blocked=towerTierUp(t)===null;towerAction('tier');
   return blocked && JSON.stringify(before)===JSON.stringify([t.tier,t.blockHp,player.gold,player.lumber])
    && buildableListFor(r.id).some(({def})=>def.special==='bulwark');});})()`),Array(value('races.length')).fill(true));
});

test('host rejects a guest combat-to-Bulwark upgrade without charging or changing either client',async()=>{
 const {host,guest,flush}=await fundedArena();const [cell]=arenaCells(host);
 guest.run('buildAt('+JSON.stringify(cell)+')');flush();
 host.run("for(const t of towers.values()){t.buildUntil=0;t.tier=towerListFor(t.raceId).length-2;}arenaBroadcast(true);");flush();
 const before=guest.value('player.gold');
 guest.run("const t=[...towers.values()].find(isMine);selectedTowerKey=t.key;selectedGroupKeys=[t.key];towerAction('tier');");flush();
 assert.equal(guest.value('player.gold'),before);
 for(const client of [host,guest])assert.equal(client.value("[...towers.values()].every(t=>towerDef(t.raceId,t.tier).special!=='bulwark')"),true);
});

test('bounded Gravity pulses give their lead hit and victim slots to attackers first',()=>{
 const {value}=boot();
 assert.deepEqual(value(`(()=>{const def=TOWERS.gravity.find(d=>gravPulses(d.special)),t=testTower('gravity',def.name);
  const s=towerLiveStats(t);const normal=[];
  for(let i=0;i<TRAIT.gravPulseCap+2;i++)normal.push(testCreep(t.c+1,t.r+.5,{cpIndex:8}));
  const a=testCreep(t.c+2,t.r+.5,{attacker:true,cpIndex:0});rng=()=>.99;
  firePulse(t,s);return [a.hp<1e6,1e6-a.hp>1e6-normal[0].hp,normal.filter(c=>c.hp<1e6).length===TRAIT.gravPulseCap-1];})()`),[true,true,true]);
});

test('Multishot fills distinct target slots with attackers before ordinary creeps',()=>{
 const {value}=boot();
 assert.deepEqual(value(`(()=>{const t=testTower('tech','Multishot');
  for(let i=0;i<5;i++)testCreep(t.c+1,t.r+.5,{cpIndex:8});
  for(let i=0;i<3;i++)testCreep(t.c+2+i*.2,t.r+.5,{attacker:true,cpIndex:0});
  t.cooldown=0;updateTower(t,.01);return [projectiles.length,new Set(projectiles.map(p=>p.target.id)).size,projectiles.every(p=>p.target.attacker)];})()`),[3,3,true]);
});

test('Wind, Ninja and Tech specialists can be selected and built directly by a guest',async()=>{
 for(const [race,name,price] of [['wind','Tornado',350],['ninja','Fist Master',10],['tech','Ballista',135]]){
  const {host,guest,flush}=await fundedArena();
  const [cell]=arenaCells(host);
  host.run(`for(const p of Object.values(mp.arenaPlayers))p.races=['${race}'];arenaBroadcast(true);`);flush();
  const tier=guest.run(`buildableListFor('${race}').find(t=>t.def.name==='${name}').tier`);
  guest.run(`selectBuildTower({dataset:{buildRace:'${race}',buildTier:'${tier}'}});buildAt(${JSON.stringify(cell)});`);flush();
  for(const client of [host,guest])assert.deepEqual(client.value("Array.from(towers.values(),t=>[towerDef(t.raceId,t.tier).name,t.invested])"),[[name,price]]);
  assert.equal(guest.run('player.gold'),100000-price);
  assert.equal(host.run('player.gold'),100000);
 }
});
