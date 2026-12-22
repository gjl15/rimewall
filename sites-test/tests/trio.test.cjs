const {test}=require('node:test');
const assert=require('node:assert/strict');
const {boot,fundedArena}=require('../audit/runtime.cjs');
function play(code){
  return boot().value(`(()=>{
    const r=SOUTH_TOP+6,x=12.5,y=r+.5;
    function put(id,i,a=0,b=0,owner='player'){
      const t=makeTower(r+b,12+a,id,i,owner);t.buildUntil=0;towers.set(t.key,t);return t;
    }
    function fire(...line){
      for(const t of line){t.cooldown=0;updateTower(t,.01)}
      trio.fireQuakes();
    }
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
test('Sandstorms share floating dust without wind lines and retain both hits across arena serialization',()=>{
 assert.deepEqual(play(`
   const m=testCreep(x+1,y,{air:true});fire(put('earth',3));fire(put('earth',3,2));
   const shots=effects.filter(e=>e.shape==='sandstorm');
   const wire=arenaUnpack(JSON.parse(JSON.stringify(arenaPack(shots.map(e=>arenaEntity(e,true))))),100).map(e=>arenaEntity(e,false));
   const before=rngState;
   function trace(group){
     let range=0,haze=0,clips=0;
     const grains=[];
     const ctx={
       save(){},restore(){},scale(){},rect(){},beginPath(){},moveTo(){},clip(){clips++},
       arc(){range++},
       fillRect(a,b,w,h){
         if(clips!==2)throw Error('Dust drawn outside the storm clip');
         if(w===COLS)haze++;
         else grains.push([a,b,w,h]);
       }
     };
     drawSandstorms(ctx,group);
     return {range,haze,grains:grains.length,first:grains[0]?.[0]};
   }
   profile.reduceMotion=false;
   const one=trace(wire.slice(0,1)),both=trace(wire);
   simTime+=.1;const moved=trace(wire).first!==both.first;
   profile.reduceMotion=true;const still=trace(wire);simTime+=.1;
   const steady=still.grains>0&&trace(wire).first===still.first;
   profile.noParticles=true;
   return [shots.length,wire[0].radius,m.stormHits,1e6-m.hp,one.grains>0,both.range,both.haze,
     one.grains===both.grains,moved,steady,trace(wire).grains,before===rngState]`),
   [2,9,2,12,true,2,1,true,true,true,0,true]);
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
   const pending=fronts();tick(.1);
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
   trio.fireQuakes();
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

test('Quake bands use the true angle, including both sides of every threshold',()=>{
 const result=play(`
   const rows=[];
   for(const angle of [44.99,45,89.99,90,134.99,135,149.99,150,180]){
     simTime=0;trio.reset();creeps.length=effects.length=0;towers.clear();
     const offset=4/Math.tan(angle*Math.PI/360),d=Math.hypot(4,offset);
     const c=testCreep(x,y+offset);
     fire(put('earth',5,-4),put('earth',5,4));
     while(simTime+1e-7<d/5)tick(.01);
     const slow=c.windSlows?.[0];
     rows.push([Math.round((1e6-c.hp)/(700*(d>=10?.5:d>=5?.75:1))*100),
       Math.max(0,Math.round((c.stunUntil-simTime)*100)),slow?.pct||0,slow?Math.round((slow.until-simTime)*100):0]);
   }return rows`);
 assert.deepEqual(result,[[115,0,0,0],[120,0,30,150],[120,0,30,150],[125,75,0,0],
   [125,75,0,0],[125,100,0,0],[125,100,0,0],[125,125,0,0],[125,125,0,0]]);
});

test('Empty collision removes the inward arcs, weakens the shoulders and leaves the outer ring intact',()=>{
 for(const dt of [.01,.05,.1])assert.deepEqual(play(`
   const outer=testCreep(x-9,y);
   fire(put('earth',5,-4),put('earth',5,4));
   for(let i=0;i<Math.round(.9/${dt});i++)tick(${dt});
   const burst=effects.find(e=>e.shape==='quakeImpact');
   const [gap,shoulder,clear]=[0,19,27].map(deg=>testCreep(x-4+7*Math.cos(deg*Math.PI/180),y+7*Math.sin(deg*Math.PI/180)));
   for(let i=0;i<Math.round(.7/${dt});i++)tick(${dt});
   return [burst.x-x,burst.y-y,burst.radius,...[outer,gap,shoulder,clear].map(c=>1e6-c.hp),
     effects.some(e=>e.shape==='front'&&e.peaks?.length>0)]`),[0,0,1,262.5,0,131.25,262.5,true]);
});

test('Two to four Quakes cause one midpoint burst, with post-falloff damage and no boss stun',()=>{
 for(const [n,damage,duration] of [[2,875,1.25],[3,1575,1.75],[4,2450,2]]){
  for(const reverse of [true,false]){
   assert.deepEqual(play(`
     const c=testCreep(x,y),boss=testCreep(x,y,{boss:true}),air=testCreep(x,y,{air:true});
     const points=[[-4,0],[4,0],[0,4],[0,-4]].slice(0,${n});
     fire(...(${reverse}?points.reverse():points).map(([a,b])=>put('earth',5,a,b)));
     for(let i=0;i<16;i++)tick();
     const bursts=effects.filter(e=>e.shape==='quakeImpact'&&e.x===x&&e.y===y);
     return [1e6-c.hp,1e6-boss.hp,1e6-air.hp,boss.stunUntil,Math.round(100*(c.stunUntil-simTime)),bursts.map(e=>e.radius)]
   `),[damage,damage,0,0,duration*100,[n-1]]);
  }
 }
 assert.equal(play(`
   const m=testCreep(x,y);
   fire(put('earth',5,-6),put('earth',5,6));for(let n=0;n<24;n++)tick();
   return 1e6-m.hp`),656.25);
});

test('A late Quake waits for the next volley and hits the midpoint even with particles off',()=>{
 for(const off of [false,true])assert.deepEqual(play(`
   profile.noParticles=${off};
   const m=testCreep(x,y),a=put('earth',5,-4);
   fire(a);for(let i=0;i<8;i++)tick();
   const b=put('earth',5,4);
   for(let i=0;i<92;i++){fire(a,b);tick()}
   const before=1e6-m.hp;
   fire(a,b);for(let i=0;i<16;i++)tick();
   const burst=effects.find(e=>e.shape==='quakeImpact');
   return [before,1e6-m.hp,burst?burst.x-x:null,Math.round(100*(m.stunUntil-simTime))]`),[350,1225,off?null:0,125]);
});

test('A one-cell west lane keeps the same impact cell across construction and automatic ranks',()=>{
 const [open,path,shots,bursts,ranks]=play(`
   matchMode='survival';waveClock=incomeClock=100;
   const a=put('earth',5,-9),b=put('earth',5,-7);
   b.buildUntil=simTime+b.buildTime;b.level=3;
   for(let j=-3;j<=3;j++)if(j)for(const i of [-9,-7])put('earth',TOWERS.earth.length,i,j);
   const m=testCreep(4.5,y,{cpIndex:1,spd:0});
   const shots=[],bursts=[],seen=new Set();
   for(let frame=0;frame<440;frame++){
     simulate(.05);
     const fronts=[];
     for(const e of effects)if(!seen.has(e)){
       seen.add(e);
       if(e.shape==='front')fronts.push(e.x);
       if(e.shape==='quakeImpact')bursts.push([e.x,e.y-y]);
     }
     if(fronts.length)shots.push([frame,fronts,towerLiveStats(a).cd,towerLiveStats(b).cd]);
   }
   return [routesAreOpen(),m.path.slice(0,4).map(p=>p.c),shots,bursts,[a.level,b.level]]`);
 assert.ok(open);
 assert.deepEqual(path,[4,4,4,4]);
 assert.deepEqual(shots[0].slice(0,2),[0,[3.5]]);
 assert.equal(shots[1][0],100);
 assert.equal(shots.length,8);
 for(const [,xs,left,right] of shots.slice(1)){
   assert.deepEqual(xs,[3.5,5.5]);
   assert.equal(left,right);
 }
 assert.ok(Math.abs(shots[1][2]-(350+455)/(350/5+455/2))<1e-9);
 assert.ok(shots.at(-1)[2]<shots[1][2]);
 assert.deepEqual(ranks,[1,3]);
 assert.deepEqual(bursts,Array(7).fill([4.5,0]));
});

test('Staggered builds join two, three and four-way bursts on the same cell with uneven frame times',()=>{
 assert.deepEqual(play(`
   matchMode='survival';waveClock=incomeClock=100;
   const t=[[-9,0],[-1,0],[-5,4],[-5,-4]].map(([i,j])=>put('earth',5,i,j));
   t[2].buildUntil=simTime+2;t[3].buildUntil=simTime+6;
   testCreep(7.5,y,{cpIndex:1,spd:0});
   const volleys=[],hits=[],seen=new Set(),end=simTime+12;
   for(let frame=0;simTime<end;frame++){
     simulate([.013,.05,.027,.03][frame%4]);
     let count=0;
     for(const e of effects)if(!seen.has(e)){
       seen.add(e);
       if(e.shape==='front')count++;
       if(e.shape==='quakeImpact'&&e.x===7.5&&e.y===y)hits.push(e.bend);
     }
     if(count)volleys.push(count);
   }
   return [volleys,hits]`),[[2,3,4],[2,3,4]]);
});

test('Air-only waves hold fire, banks run independently and empty banks forget their old deadline',()=>{
 assert.deepEqual(play(`
   const a=put('earth',5,-7),b=put('earth',5,-5),n=put('earth',5,-6,NORTH_BOT-r,'enemy');
   const f=testCreep(6.5,y,{air:true});
   testCreep(6.5,NORTH_BOT+.5,{half:'north'});
   const step=()=>{
     effects.length=0;fire(...towers.values());
     return effects.filter(e=>e.shape==='front').map(e=>e.x);
   };
   const north=step(),blocked=a.airBlocked&&b.airBlocked;
   tick(.1);f.air=false;const south=step();
   tick(.1);towers.delete(a.key);const alone=step();
   tick(.1);towers.delete(b.key);step();
   tick(.1);put('earth',5,-4);const fresh=step();
   trio.reset();tick(.1);return [north,blocked,south,alone,fresh,step()]
 `),[[6.5],true,[5.5,7.5],[],[8.5],[6.5,8.5]]);
});

test('A temporary speed bonus changes the next interval once, without feeding the shared rate back',()=>{
 assert.deepEqual(play(`
   testCreep(6.5,y);
   const a=put('earth',5,-7),b=put('earth',5,-5);
   a.pollenUntil=simTime+1;
   fire(a,b);const period=towerLiveStats(a).cd;
   tick(period-.01);fire(a,b);
   const count=()=>effects.filter(e=>e.shape==='front').length;
   const early=count();tick(.01);fire(a,b);
   return [Math.abs(period-700/(70*1.05+70))<1e-9,early,count(),towerLiveStats(a).cd,towerLiveStats(b).cd]
 `),[true,2,4,5,5]);
});

test('Allied seats share the volley and both inspectors receive its actual interval',async()=>{
 const {host,guest,flush}=await fundedArena();
 host.run(`
   effects.length=0;creeps.length=0;testCreep(6.5,SOUTH_TOP+5.5);
   const pair=[5,7].map((c,i)=>{
     const t=makeTower(SOUTH_TOP+5,c,'earth',5,'player');
     t.mapSeatKey='south:'+i;t.buildUntil=simTime+i;t.level=3*i;towers.set(t.key,t);return t;
   });
   function launch(){for(const t of pair)updateTower(t,.05);trio.fireQuakes()}
   launch();simTime+=1;launch();simTime+=4;launch();arenaBroadcast(true)`);
 flush();
 for(const client of [host,guest]){
   assert.deepEqual(client.value(`(()=>{
     const rings=effects.filter(e=>e.shape==='front');
     const cds=[5,7].map(c=>towerLiveStats(towers.get(idx(SOUTH_TOP+5,c))).cd);
     return [rings.map(e=>e.mapSeatKey),rings[1].until===rings[2].until,cds.map(cd=>cd.toFixed(3))];
   })()`),[['south:0','south:0','south:1'],true,['2.706','2.706']]);
 }
});

test('Two seconds of immunity after a Quake stun block repeat control, not damage',()=>{
 assert.deepEqual(play(`
   const start=simTime,m=testCreep(x,y),a=put('earth',5,-2),b=put('earth',5,2);
   a.level=b.level=3; // two-second shared cooldown
   function volley(){
     fire(a,b);for(let i=0;i<8;i++)tick();
     return [Math.round((m.stunUntil-start)*100),1e6-m.hp];
   }
   const first=volley();for(let i=0;i<32;i++)tick();
   const second=volley();for(let i=0;i<32;i++)tick();
   return [first,second,volley()]`),[[165,1137.5],[165,2275],[565,3412.5]]);
});

test('A busy shared arena preserves missing arcs, moving peaks and the home direction on the opponent screen',async()=>{
 const {host,guest,flush}=await fundedArena('south',true);
 host.run(`
   effects.length=0;creeps.length=0;
   testCreep(7.5,SOUTH_TOP+8.5);
   for(const row of [SOUTH_TOP+4,SOUTH_TOP+12]){
     const t=makeTower(row,7,'earth',5,'player');
     t.mapSeatKey='south:0';t.buildUntil=0;t.cooldown=0;towers.set(t.key,t);updateTower(t,.01);
   }
   trio.fireQuakes();
   for(let i=0;i<24;i++){simTime+=.05;trio.tick(.05)}
   for(let i=0;i<200;i++)pushFx({kind:'impact',x:7,y:SOUTH_TOP+5,until:simTime+.2});
   trimCombatEffects();arenaBroadcast(true)`);
 flush();
 const trace=`(()=>{
   const fronts=effects.filter(e=>e.shape==='front');
   const flips=[];
   for(const e of fronts){
     const ctx=new Proxy({scale(x,y){flips.push(y)}},{get:(o,k)=>o[k]??(()=>{})});
     drawEffect(ctx,e);
   }
   return [fronts.map(e=>[e.bands,e.peaks]),flips]
 })()`;
 const [local,localFlips]=host.value(trace),[remote,remoteFlips]=guest.value(trace);
 assert.equal(local.length,2);
 assert.deepEqual(remote,local);
 assert.ok(local.every(([bands])=>bands.includes(.5)));
 assert.ok(local.some(([,peaks])=>peaks.length===2));
 assert.deepEqual(localFlips,[1,1]);assert.deepEqual(remoteFlips,[-1,-1]);
});

test('One Quake readout includes both actual hits and bonus without granting bonus rank credit',()=>{
 for(const armor of [0,10])assert.deepEqual(play(`
   const m=testCreep(x,y,{armor:${armor}}),a=put('earth',5,-4),b=put('earth',5,4);
   fire(a,b);for(let i=0;i<16;i++)tick();
   const nums=effects.filter(e=>e.kind==='num'&&e.serif);
   return [nums.length,Number(nums[0].text)===Math.round(1e6-m.hp),a.landedHits,b.landedHits]
 `),[1,true,1,1]);
});
