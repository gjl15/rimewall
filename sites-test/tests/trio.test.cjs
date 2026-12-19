const {test}=require('node:test');
const assert=require('node:assert/strict');
const {boot,fundedArena}=require('../audit/runtime.cjs');
function play(code){
  return boot().value(`(()=>{
    const r=SOUTH_TOP+6,x=12.5,y=r+.5;
    function put(id,i,a=0,b=0,owner='player'){
      const t=makeTower(r+b,12+a,id,i,owner);t.buildUntil=0;towers.set(t.key,t);return t;
    }
    function fire(t){t.cooldown=0;updateTower(t,.01)}
    function tick(dt=.05){simTime+=dt;trio.tick(dt)}
    ${code}
  })()`);
}

test('All 20 towers register, attack and render in the real web simulation',()=>{
  const rows=play(`
    const out=[];
    for(const id of ['earth','wood','metal'])for(const [i,s] of TOWERS[id].entries()){
      towers.clear();trio.reset();creeps.length=0;effects.length=0;
      const t=put(id,i),c=testCreep(x+1,y),hp=c.hp;
      testCreep(x+2,y);tick();fire(t);
      for(let n=0;n<65;n++){tick();trio.grow(c,.05)}
      for(const e of effects)if(e.kind==='trio')drawEffect(document.createElement('canvas').getContext('2d'),e);
      if(c.hp<hp&&Number.isFinite(c.hp)&&raceUnlocked(id)&&buildTowerEmblem(towerDef(id,i)).includes('data-builder-icon'))out.push(s.name);
    }return out;`);
  assert.equal(rows.length,20,rows.join(' / '));
});
test('Seismic pulse bands, grounded flier multiplier, air immunity and both 9-cell radii',()=>{
 assert.deepEqual(play(`
 const t=put('earth',0),a=testCreep(x+2,y),b=testCreep(x+3,y),c=testCreep(x+3,y+1),f=testCreep(x+2,y,{air:true}),g=testCreep(x+2,y,{waterGroundUntil:20});
 fire(t);return [a,b,c,f,g].map(m=>1e6-m.hp).concat(TOWERS.water.at(-1).range,TOWERS.earth[3].range)`),[15,10,5,0,45,9,9]);
});
test('Two parallel fissures cannot substitute for a third axis. Major requires four.',()=>{
 for(const [n,label] of [[2,[]],[3,['EARTHQUAKE']],[4,['MAJOR QUAKE']]]){
  assert.deepEqual(play(`
   testCreep(x,y);
   for(const [i,j] of [[-2,0],[2,0],[0,-2],[-2,-2],[2,-2]].slice(0,${n+1}))fire(put('earth',1,i,j));
   for(let k=0;k<20;k++)tick();return effects.filter(e=>e.text?.includes('QUAKE')).map(e=>e.text)`),label);
 }
});
test('Sandstorm grounds after 15 hits. Sand holds takeoff until exit grace expires',()=>{
 assert.deepEqual(play(`
 const t=put('earth',3),m=testCreep(x+1,y,{air:true});
 for(let i=0;i<14;i++)fire(t);const before=m.air;fire(t);const landed=!m.air;
 fire(put('earth',2,-1));trio.sand(m,3);tick(1);waterRestoreFlight(m);const held=!m.air;
 trio.walk(m,3);m.x+=5;trio.sand(m,.1);waterRestoreFlight(m);const grace=!m.air;
 tick(3.1);waterRestoreFlight(m);return [before,landed,held,grace,m.air]`),[true,true,true,true,true]);
});
test('Worldtree links diagonally, overlap credits once, bridge sale suspends and reconnect restores',()=>{
 assert.deepEqual(play(`
 const tree=put('wood',6),bridge=put('wood',0,1,1),a=put('wood',1,2,2),b=put('wood',1,3,2);
 tick();for(let i=0;i<20;i++)applyDamage(testCreep(x+2,y+3,{hp:1}),5,tree);tick();
 const food=a.nutrients;const mult=towerLiveStats(b).dmg;
 towers.delete(bridge.key);tick();const off=a.linked;put('wood',0,1,1);tick();return [food,mult,off,a.growth]`),[100,57.75,false,1]);
});
test('Wood roots rupture on external damage, then grant immunity',()=>{
 assert.deepEqual(play(`
 const t=put('wood',1),m=testCreep(x+1,y,{hp:1000,maxHp:1000});fire(t);trio.grow(m,1.5);applyDamage(m,100,null);
 return [m.hp,m.rootUntil<=simTime,m.rootImmuneUntil>simTime]`),[845,true,true]);
});
test('Lodestone bleeds on movement, stops on roots and caps a lethal payout at one kill',()=>{
 assert.deepEqual(play(`
 const a=put('metal',0),t=put('metal',3,-1),m=testCreep(x+1,y);tick();fire(a);fire(t);
 const hp=m.hp;m.rootUntil=simTime+1;moveAlong(m,{r,c:17},.5);const idle=m.hp===hp;
 trio.walk(m,2);const loss=hp-m.hp;m.hp=1;trio.walk(m,2);trio.walk(m,2);return [idle,loss,m.hp,t.kills]`),[true,4,0,1]);
});
test('All six recipes consume both fragments once and lose access when an ingredient is sold',()=>{
 for(let i=0;i<6;i++)assert.deepEqual(play(`
 const t=put('metal',5),l=put('metal',3,-2),c=testCreep(x+2,y);
 const [a,b]=[[0,1],[0,2],[0,4],[1,2],[1,4],[2,4]][${i}];
 const left=put('metal',a,-1),right=put('metal',b,0,-1);
 tick();fire(left);fire(right);fire(l);tick();const first=t.recipe;fire(t);tick();
 const used=t.stockText;towers.delete(left.key);tick();return [first,used,t.recipe]`),[i,'Fe 0 · Ag 0 · Au 0 · Pt 0',-1]);
});
test('Guest can select only an available alloy and receives the authoritative selection',async()=>{
 const {host,guest,flush}=await fundedArena();
 host.run(`const forgeRow=SOUTH_TOP+6;
 for(const [tier,col,row] of [[5,12,0],[0,11,0],[1,13,0],[2,12,1]]){
 const t=makeTower(forgeRow+row,col,'metal',tier,'player');t.mapSeatKey='south:1';t.buildUntil=0;towers.set(t.key,t)}
 trio.tick(.1);arenaBroadcast(true)`);flush();
 guest.run("selectedGroupKeys=[idx(SOUTH_TOP+6,12)];towerAction('batch:alloy:3')");flush();
 for(const side of [host,guest])assert.equal(side.run('towers.get(idx(SOUTH_TOP+6,12)).recipe'),3);
});

test('Wood attacks have unique silhouettes, survive the arena wire and preserve combat RNG',()=>{
 const result=play(`
   profile.noParticles=false;
   const rows=[];
   for(let i=0;i<7;i++){
     trio.reset();towers.clear();effects.length=0;creeps.length=0;
     const t=put('wood',i);
     testCreep(x+2,y);testCreep(x+2,y+1);tick();fire(t);tick();
     const shots=effects.filter(e=>e.kind==='trio');
     const wire=arenaUnpack(JSON.parse(JSON.stringify(arenaPack(shots.map(e=>arenaEntity(e,true))))),100);
     const before=rngState;
     for(const mode of [true,false]){
       profile.reduceMotion=mode;
       for(const row of wire){
         const e=arenaEntity(row,false);
         for(const age of [.1,.5,.92])drawEffect(document.createElement('canvas').getContext('2d'),{...e,until:simTime+e.life*(1-age)});
       }
     }
     if(before!==rngState)throw Error('Drawing consumed a combat roll');
     rows.push([...new Set(wire.map(e=>e.shape))].sort());
   }
   return rows`);
 assert.deepEqual(result,[['woodBurst','woodThorn'],['woodRoots'],['woodSeed'],['woodVine'],['woodPetal','woodPollen'],['woodLeaf'],['woodCrown','woodStar']]);
});
test('Wood respects particles off without disabling damage',()=>{
 assert.equal(play(`profile.noParticles=true;const t=put('wood',2),m=testCreep(x+1,y);fire(t);
 return m.hp<1e6&&!effects.some(e=>e.kind==='trio')`),true);
});

test('Fissure locks its off-axis aim, pierces once and ignores airborne mobs',()=>{
 assert.deepEqual(play(`
 const t=put('earth',1),m=testCreep(x+5,y+2);
 fire(t);m.y=y+4;
 const a=testCreep(x+5,y+2),b=testCreep(x+5,y),c=testCreep(x+7.5,y+3),f=testCreep(x+5,y+2,{air:true});
 tick(.6);const before=a.hp;tick(.1);const first=a.hp;tick(.6);
 return [before,first,a.hp,b.hp,c.hp,f.hp,m.hp].map(h=>1e6-h)`),[0,32,32,0,32,0,0]);
});
test('Rotated crossings use the acute angle between each pair of actual shots',()=>{
 for(const [coords,label] of [
  [[[-3,-1],[1,-3],[-2,-3]],[]],
  [[[-3,-1],[1,-3],[-1,-2]],['EARTHQUAKE']],
  [[[-3,-1],[1,-3],[-1,-2],[-2,1]],['MAJOR QUAKE']]
 ]){
  assert.deepEqual(play(`
   testCreep(x,y);
   for(const [i,j] of ${JSON.stringify(coords)})fire(put('earth',1,i,j));
   for(let k=0;k<20;k++)tick();
   return effects.filter(e=>e.text?.includes('QUAKE')).map(e=>e.text)`),label);
 }
});
test('A shot traveling away from the intersection cannot complete a quake',()=>{
 assert.deepEqual(play(`
   const m=testCreep(x,y);
   fire(put('earth',1,-3,0));fire(put('earth',1,0,-3));
   m.x=x+3;m.y=y+3;fire(put('earth',1,1,1));
   for(let k=0;k<20;k++)tick();
   return effects.filter(e=>e.text?.includes('QUAKE')).map(e=>e.text)`),[]);
});

test('Seismic Wave outlines the exact 1, 4, 8 cells with no fill, including on guests',()=>{
 assert.deepEqual(play(`
   const t=put('earth',0);testCreep(x+2.3,y-.2);fire(t);
   const shot=effects.find(e=>e.shape==='seismic');
   const e=arenaEntity(arenaUnpack(JSON.parse(JSON.stringify(arenaPack([arenaEntity(shot,true)]))),100)[0],false);
   function trace(k,still=false){
     profile.reduceMotion=still;
     const cells=new Set(),ctx={save(){},restore(){},beginPath(){},closePath(){},lineTo(){},
       moveTo(a,b){cells.add((Math.floor(a/CELL)-14)+','+(Math.floor(b/CELL)-r))},
       stroke(){if(!(this.globalAlpha>0&&this.globalAlpha<=.4))throw Error('Opacity') }};
     drawEffect(ctx,{...e,until:simTime+e.life*(1-k)});
     return [...cells].sort();
   }
   return [trace(.05).length,trace(.3).length,trace(.5),trace(.05,true).length,trace(.9).length]`),
   [1,5,['0,0','-1,0','1,0','0,-1','0,1','-2,0','2,0','0,-2','0,2','1,1','1,-1','-1,1','-1,-1'].sort(),13,8]);
});
test('Stacked seismic pulses share one cue while every hit still counts',()=>{
 assert.deepEqual(play(`
   const t=put('earth',0),u=put('earth',0,0,1),m=testCreep(x+2,y,{boss:true});
   fire(t);fire(u);const n=()=>effects.filter(e=>e.shape==='seismic').length;
   const initial=n();tick(.6);fire(t);profile.noParticles=true;tick(.6);fire(u);
   return [initial,n(),1e6-m.hp]`),[1,2,60]);
});
test('Overlapping Sandstorms paint one wind field and retain both hits across arena serialization',()=>{
 assert.deepEqual(play(`
   const m=testCreep(x+1,y,{air:true});fire(put('earth',3));fire(put('earth',3,2));
   const shots=effects.filter(e=>e.shape==='sandstorm');
   const wire=arenaUnpack(JSON.parse(JSON.stringify(arenaPack(shots.map(e=>arenaEntity(e,true))))),100).map(e=>arenaEntity(e,false));
   const before=rngState;
   function trace(group){
     let range=0,haze=0,curls=0;
     const ctx=new Proxy({arc(){range++},fillRect(a,b,w){if(w===COLS)haze++},bezierCurveTo(){curls++}},{get:(o,k)=>o[k]??(()=>{})});
     drawSandstorms(ctx,group);return [range,haze,curls];
   }
   const one=trace(wire.slice(0,1)),both=trace(wire);
   profile.noParticles=true;
   return [shots.length,wire[0].radius,m.stormHits,1e6-m.hp,one[2]>0,both[0],both[1],one[2]===both[2],trace(wire)[2],before===rngState]`),
   [2,9,2,12,true,2,1,true,0,true]);
});
test('Combat layer caps opacity and deduplicates matching pulses while preserving labels',()=>{
 assert.deepEqual(play(`
   const out=[],ctx={save(){},restore(){},drawImage(){out.push(this.globalAlpha)}};
   effects.length=0;
   for(let i=0;i<5;i++)effects.push({kind:'pulse',x,y,radius:2,until:simTime+.4,color:'red'});
   effects.push({kind:'num',x,y,until:simTime+.4});
   drawEffect=(c,e)=>out.push([e.kind,c===ctx]);
   drawCombatArt(ctx,null);return out`),[['pulse',false],.72,['num',true]]);
});

test('Quake stops at either bank, waits for land targets and keeps spreading inland',()=>{
 for(const north of [true,false]){
  assert.deepEqual(play(`
   const north=${north},half=north?'north':'south',sign=north?-1:1;
   const edge=north?RIVER_TOP:SOUTH_TOP, row=north?NORTH_BOT:SOUTH_TOP;
   const t=put('earth',5,0,row-r,north?'enemy':'player');
   const water=testCreep(x,edge-sign*.1,{half}),opponent=testCreep(x,north?SOUTH_TOP+.5:NORTH_BOT+.5,{half:north?'south':'north'});
   fire(t);
   const fronts=()=>effects.filter(e=>e.shape==='front').length;
   const pending=fronts();
   const near=testCreep(x+1,edge+sign*.1,{half}),inland=testCreep(x,edge+sign*8.5,{half});
   fire(t);for(let i=0;i<40;i++)tick();
   return [pending,fronts(),1e6-water.hp,1e6-opponent.hp,1e6-near.hp,1e6-inland.hp,!!water._front]
  `),[0,1,0,0,350,262.5,false]);
 }
});

test('Quake ring and interference pulse use the correct shoreline on opposing clients',async()=>{
 const {host,guest,flush}=await fundedArena('south',true);
 host.run(`
   effects.length=0;creeps.length=0;
   testCreep(9.5,SOUTH_TOP+.5);
   for(const c of [7,11]){
     const t=makeTower(SOUTH_TOP,c,'earth',5,'player');
     t.mapSeatKey='south:0';t.buildUntil=0;t.cooldown=0;towers.set(t.key,t);updateTower(t,.01);
   }
   for(let i=0;i<8;i++){simTime+=.05;trio.tick(.05)}
   arenaBroadcast(true)`);
 flush();
 for(const [client,north] of [[host,false],[guest,true]]){
  assert.deepEqual(client.value(`(()=>{
    const rows=[];
    for(const e of effects.filter(e=>['front','quakeImpact'].includes(e.shape))){
      let clip,rect,depth=0;
      const ctx=new Proxy({save(){depth++},restore(){depth--},rect(...r){rect=r},clip(){clip=rect},
        stroke(){if(!clip)throw Error('Unclipped wave')}},{get:(o,k)=>o[k]??(()=>{})});
      drawEffect(ctx,e);
      rows.push([e.shape,depth,clip[0]===0&&clip[1]===${north?'0':'SOUTH_TOP*CELL'}&&clip[2]===BOARD_W&&clip[3]===HALF_ROWS*CELL]);
    }return rows})()`),[['front',0,true],['front',0,true],['quakeImpact',0,true]]);
 }
});
