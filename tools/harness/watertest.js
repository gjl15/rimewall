// node tools/harness/watertest.js test/index.html : Abdy's Water rework regression cases
// (sites-test/tests/water-builder.test.cjs at f9aa79e) run on this build, plus a live Water match.
const fs=require('fs');const {chromium}=require('playwright');const HTML=fs.readFileSync(process.argv[2],'utf8');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.route('https://rimewall.local/**',r=>r.fulfill({status:200,contentType:'text/html; charset=utf-8',body:HTML}));
await p.goto('https://rimewall.local/index.html');await p.waitForTimeout(700);await p.click('#start-button');await p.waitForTimeout(300);
await p.evaluate(()=>{soloRules=false;document.getElementById('mode-select').value='survival';pendingSeed=7;});await p.click('#lb-ready').catch(()=>{});await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{document.querySelectorAll('.coach-card').forEach(c=>c.remove());battlePaused=true;player.lives=1e6;
 const saved=rng;const cells=mazeOrderSouth().filter(c=>isBuildableCell(c.r,c.c,PLAYER_HALF));
 const reset=()=>{for(const t of [...towers.values()])removeTower(t.key);creeps.length=0;effects.length=0;projectiles.length=0;waterReset();rng=()=>1;};
 const spot=()=>cells.find(c=>{for(let dr=-3;dr<=3;dr++)for(let dc=-1;dc<=8;dc++){const r=c.r+dr,cc=c.c+dc;if(!inBounds(r,cc)||halfOfRow(r)!==PLAYER_HALF||terrainAt(r,cc)!==T.FLOOR||towers.has(idx(r,cc)))return false;}return true;});
 const W=n=>TOWERS.water.findIndex(d=>d.name===n);
 const testTower=(race,name,at)=>{const s=at||spot();const t=makeTower(s.r,s.c,race,TOWERS[race].findIndex(d=>d.name===name),'player');t.buildUntil=-1;towers.set(t.key,t);towersVersion++;return t;};
 const testCreep=(x,y,o={})=>{spawnSend({...SENDS[3]},PLAYER_HALF,'west');const m=creeps[creeps.length-1];Object.assign(m,{x,y,hp:1e6,maxHp:1e6,armor:0,shield:0,shieldMax:0,air:false,aClass:'medium',boss:false},o);return m;};
 const testHit=(t,target)=>{const st=towerLiveStats(t);resolveProjectileHit({tower:t,stats:st,target,half:target.half,tx:target.x,ty:target.y});};
 const out={};
 reset();out.costs=TOWERS.water.map(t=>t.cost);
 out.airRange={};
 for(const name of ['Ripple','Whirlpool','Tidal','Geyser','Torrent','Tsunami']){reset();
  const t=testTower('water',name),s=towerLiveStats(t),r=t.r,c=t.c;
  const a=testCreep(c+.5+s.range*.4,r+.5,{air:true}),bb=testCreep(c+.5+s.range*.8,r+.5,{air:true});
  buildCreepGrid();const before=[waterTargetRange(t,s,a),waterTargetRange(t,s,bb),pickTarget(t,s)===a];
  waterMistMark(bb,t);const marked=waterTargetRange(t,s,bb);a.hp=0;buildCreepGrid();
  const acquired=pickTarget(t,s)===bb,hp=bb.hp;testHit(t,bb);const hit=bb.hp<hp;
  simTime+=3.01;out.airRange[name]=[...before,marked,acquired,hit,pickTarget(t,s)===null].join(',');}
 reset();{const t=testTower('water','Whirlpool'),r=t.r,c=t.c;const u=makeTower(r+1,c+1,'water',0,'player');u.buildUntil=-1;towers.set(u.key,u);towersVersion++;
  const pos=WATER_PUDDLE_OFFSETS.find(([dr,dc])=>Math.abs(dr)+Math.abs(dc)===2&&waterTerrain(r+dr,c+dc,PLAYER_HALF));
  const a=testCreep(c+pos[1]+.5,r+pos[0]+.5);const slow=waterMoveSlow(a);a.air=true;
  const before=towerLiveStats(u);const count=WATER_PUDDLE_OFFSETS.length;removeTower(t.key);
  const after=towerLiveStats(u);out.whirlpool=[count,slow,waterMoveSlow(a),before.range,+before.cd.toFixed(4),after.range,after.cd];}
 reset();{const t=testTower('water','Mist'),a=testCreep(t.c+1.5,t.r+.5);testHit(t,a);
  const w=testTower('water','Ripple'),other=testTower('fire','Kindler');
  rng=()=>.15;let hp=a.hp;waterDamage(w,towerLiveStats(w),a,10);const water=Math.round(hp-a.hp);
  rng=()=>.09;hp=a.hp;applyDamage(a,10,other);const generic=Math.round(hp-a.hp);
  simTime+=3.1;hp=a.hp;applyDamage(a,10,other);out.mistCrit=[water,generic,Math.round(hp-a.hp)];}
 out.trails={};
 for(const name of ['Geyser','Tsunami']){reset();const t=testTower('water',name),r=t.r,c=t.c;
  const a=testCreep(c+1.5,r+.5),bb=testCreep(c+2.5,r+.5),outside=testCreep(c+2.5,r+2.5);
  testHit(t,a);const wet=waterPuddleCell(r,c+1,PLAYER_HALF);simTime+=3.01;
  out.trails[name]=[a.hp<a.maxHp,bb.hp<bb.maxHp,outside.hp===outside.maxHp,wet,waterPuddleCell(r,c+1,PLAYER_HALF)].join(',');}
 out.rain={};
 for(const mist of [false,true]){reset();const t=testTower('water','Rainfall'),r=t.r,c=t.c,s=towerLiveStats(t);
  const u=makeTower(r,c+1,'water',W('Rainfall'),'player');u.buildUntil=-1;towers.set(u.key,u);towersVersion++;
  const a=testCreep(c+1.5,r+.5,{air:true});if(mist)waterMistMark(a,t);const n=mist?25:50;
  let hp=a.hp;waterRainHit(t,s,a);const first=hp-a.hp;hp=a.hp;waterRainHit(u,towerLiveStats(u),a);const second=hp-a.hp;
  for(let i=2;i<n;i++)waterRainHit(t,s,a);
  const grounded=!a.air&&a.waterGroundUntil===simTime+4&&a.waterGroundReady===simTime+10;
  simTime+=4;waterRestoreFlight(a);const restored=a.air;
  for(let i=0;i<50;i++)waterRainHit(t,s,a);const cooldown=a.air;simTime+=6;
  for(let i=0;i<50;i++)waterRainHit(t,s,a);
  out.rain[mist?'mist':'plain']=[second>first,grounded,restored,cooldown,!a.air,a.waterRainStacks===100].join(',');}
 reset();{const t=testTower('water','Tsunami');testHit(t,testCreep(t.c+1.5,t.r+.5));const before=waterTrail.size>0;waterReset();out.trailReset=[before,waterTrail.size];}
 reset();{const t=testTower('water','Tsunami'),r=t.r,c=t.c;const a=testCreep(c+3.5,r+.5),bb=testCreep(c+3.5,r+.5),f=testCreep(c+3.5,r+.5,{air:true});
  const oldFind=findPath;findPath=(here,goal)=>[here,{r:here.r,c:here.c-1},{r:here.r,c:here.c-2},{r:here.r,c:here.c-3}];
  rng=()=>.2;const start=a.x;waterPush(a,.15,1);waterPush(bb,.4,2.5);waterPush(f,.4,2.5);findPath=oldFind;
  out.push=[+(start-a.x).toFixed(3),+(start-bb.x).toFixed(3),+(start-f.x).toFixed(3)];}
 rng=saved;reset();return out;});
const expect={costs:'5,15,30,60,120,250,350,500',airRange:'true,false,true,true,true,true,true',whirlpool:'12,25,0,4,0.9091,3,1',mistCrit:'20,20,10',trails:'true,true,true,true,false',
  rainPlain:'true,true,true,true,true,true',rainMist:'true,true,true,true,true,true',trailReset:'true,0',push:'0,2.5,0'};
const got={costs:r.costs.join(','),whirlpool:r.whirlpool.join(','),mistCrit:r.mistCrit.join(','),rainPlain:r.rain.plain,rainMist:r.rain.mist,trailReset:r.trailReset.join(','),push:r.push.join(',')};
const bad=[];for(const k of Object.keys(got))if(got[k]!==expect[k])bad.push(`${k}: got ${got[k]} want ${expect[k]}`);
for(const [n,v] of Object.entries(r.airRange))if(v!==expect.airRange)bad.push(`airRange ${n}: ${v}`);
for(const [n,v] of Object.entries(r.trails))if(v!==expect.trails)bad.push(`trails ${n}: ${v}`);
console.log(JSON.stringify({r,bad,errs},null,1));console.log('RESULT',!bad.length&&!errs.length?'PASS':'FAIL');await b.close();})();
