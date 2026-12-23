// Run: node test/trio.test.cjs
// Earth, Wood and Metal (Abdy's Bulwark 65 lines, the `trio` module) in the real reference build.
// Ports the scenarios of his sites-test/tests/trio.test.cjs and the expectations of
// tools/builder-handoff/rules.test.cjs (branch handoff/earth-wood-metal) to this engine.
// Needs Playwright with Chromium, like tools/harness. The match is paused; every scenario drives
// updateTower / trio.tick / applyDamage directly with simTime under its own control.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const HTML = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

const PRELUDE = `
  battlePaused=true;SFX.play=()=>{};
  towers.clear();creeps.length=0;projectiles.length=0;effects.length=0;trio.reset();towersVersion++;
  simTime=10;profile.noParticles=false;profile.reduceMotion=false;
  const r=SOUTH_TOP+6,x=12.5,y=r+.5;
  function put(id,i,a=0,b=0,owner='player'){
    const t=makeTower(r+b,12+a,id,i,owner);t.buildUntil=0;towers.set(t.key,t);towersVersion++;return t;
  }
  // Quakes on a bank fire as one volley after the tower pass (2026-12-21): line them all up, then let the bank go.
  // The first call finds no Quake waiting and forgets the bank's clock, as cooldown=0 does for a single tower
  function fire(...ts){trio.fireQuakes();buildCreepGrid();for(const t of ts.flat()){t.cooldown=0;updateTower(t,.01)}trio.fireQuakes()}
  function tick(dt=.05){simTime+=dt;trio.tick(dt)}
  function testCreep(x,y,opts={}){
    spawnCreep(waveDefFor(4),PLAYER_HALF,'west');
    const c=creeps[creeps.length-1];
    Object.assign(c,{x,y,hp:1e6,maxHp:1e6,armor:0,aClass:'siege',shield:0,shieldMax:0,regen:0,air:false,boss:false,spd:2,cpIndex:0,marks:{}},opts);
    return c;
  }
`;

const results = [];
async function main() {
  const browser = await chromium.launch({ headless:true, args:['--no-sandbox'] });
  const page = await (await browser.newContext({ viewport:{ width:390, height:844 } })).newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 300)));
  await page.route('**/*', (r) => r.request().url().startsWith('https://rimewall.local/')
    ? r.fulfill({ status:200, contentType:'text/html; charset=utf-8', body:HTML }) : r.abort());
  await page.goto('https://rimewall.local/index.html');
  await page.waitForTimeout(600);
  await page.click('#start-button');
  await page.waitForTimeout(300);
  await page.evaluate(() => { const m = document.getElementById('mode-select'); if (m) m.value = 'survival'; document.getElementById('lobby')?.classList.add('hidden'); startBattle(); });
  await page.waitForTimeout(600);
  await page.evaluate(() => { battlePaused = true; document.querySelectorAll('.coach-card').forEach((e) => e.remove()); });
  const play = (code) => page.evaluate(new Function(PRELUDE + code));
  async function test(name, fn) {
    try { await fn(); results.push(['pass', name]); }
    catch (e) { results.push(['FAIL', name, String(e.message || e).slice(0, 900)]); }
  }

  await test('All 20 towers register, are buildable, attack and render', async () => {
    const rows = await play(`
      const out=[],ctx=document.createElement('canvas').getContext('2d');
      for(const id of ['earth','wood','metal'])for(const [i,s] of TOWERS[id].entries()){
        towers.clear();trio.reset();creeps.length=0;effects.length=0;
        const t=put(id,i),c=testCreep(x+1,y),hp=c.hp;
        testCreep(x+2,y);tick();fire(t);
        for(let n=0;n<65;n++){tick();trio.grow(c,.05)}
        for(const e of effects)drawEffect(ctx,e,new Set());
        const card=buildableListFor(id).some(({def,tier})=>tier===i&&def.name===s.name);
        if(c.hp<hp&&Number.isFinite(c.hp)&&card&&BUILDER_ICON_ART[s.name])out.push(s.name);
      }return out;`);
    assert.equal(rows.length, 20, rows.join(' / '));
  });
  await test('Ladders keep Abdy\'s slot order; a rung tiers up to the next for the difference', async () => {
    const r = await play(`return ['earth','wood','metal'].map(id=>TOWERS[id].map((d,i)=>{
      const t=makeTower(r,12,id,i,'player'),up=towerTierUp(t);return [d.name,d.cost,up?up.next.name+':'+up.cost:null]}))`);
    assert.deepEqual(r[0].map((x) => x[0]), ['Seismic Wave', 'Fissure', 'Quicksand', 'Sandstorm', 'Seismic Eruption', 'Quake']);
    assert.deepEqual(r[1].map((x) => x[0]), ['Thorn Tree', 'Rootbinder', 'Seedspitter', 'Vineweaver', 'Blossom', 'Canopy', 'Worldtree']);
    assert.deepEqual(r[2].map((x) => x[0]), ['Iron Needle', 'Silver Mirror', 'Gold Gilder', 'Lodestone', 'Platinum Crucible', 'Forge', 'Metalstorm']);
    assert.deepEqual(r[0][0], ['Seismic Wave', 10, 'Fissure:25']);
    assert.deepEqual(r[2][5], ['Forge', 270, 'Metalstorm:230']);
  });

  // ---------------- EARTH ----------------
  await test('Seismic Wave: 150/100/50 bands, 3x on a landed flier, flier immune; Rainfall and Sandstorm reach 9', async () => {
    assert.deepEqual(await play(`
      const t=put('earth',0),a=testCreep(x+2,y),b=testCreep(x+3,y),c=testCreep(x+3,y+1),f=testCreep(x+2,y,{air:true}),g=testCreep(x+2,y,{waterGroundUntil:20});
      fire(t);return [a,b,c,f,g].map(m=>1e6-m.hp).concat(TOWERS.water.at(-1).range,TOWERS.earth[3].range)`), [15, 10, 5, 0, 45, 9, 9]);
  });
  await test('Seismic Wave outlines 1, 4 then 8 cells (13 in all) once per centre', async () => {
    assert.deepEqual(await play(`
      const t=put('earth',0),u=put('earth',0,0,1),m=testCreep(x+2,y,{boss:true});
      fire(t);fire(u);const n=()=>effects.filter(e=>e.shape==='seismic').length;
      const shot=effects.find(e=>e.shape==='seismic');
      function trace(k){const cells=new Set(),ctx={save(){},restore(){},beginPath(){},closePath(){},lineTo(){},stroke(){},
        moveTo(a,b){cells.add(Math.floor(a/CELL)+','+Math.floor(b/CELL))}};drawEffect(ctx,{...shot,until:simTime+shot.life*(1-k)});return cells.size}
      return [n(),trace(.05),trace(.3),trace(.5),1e6-m.hp]`), [1, 1, 5, 13, 30]);   // two pulses on one centre: one cue, both hits (15 each)
  });
  for (const [n, label] of [[2, []], [3, ['EARTHQUAKE']], [4, ['MAJOR QUAKE']]]) {
    await test(`Fissure axes: ${n} crossing axes from separate towers -> ${label[0] || 'nothing'} (parallel never substitutes)`, async () => {
      assert.deepEqual(await play(`
        testCreep(x,y);
        for(const [i,j] of [[-2,0],[2,0],[0,-2],[-2,-2],[2,-2]].slice(0,${n + 1}))fire(put('earth',1,i,j));
        for(let k=0;k<20;k++)tick();return effects.filter(e=>e.text?.includes('QUAKE')).map(e=>e.text)`), label);
    });
  }
  await test('Fissure: rotated shots use the acute angle; a crack running away cannot complete a quake', async () => {
    for (const [coords, label] of [[[[-3, -1], [1, -3], [-2, -3]], []], [[[-3, -1], [1, -3], [-1, -2]], ['EARTHQUAKE']], [[[-3, -1], [1, -3], [-1, -2], [-2, 1]], ['MAJOR QUAKE']]]) {
      assert.deepEqual(await play(`testCreep(x,y);
        for(const [i,j] of ${JSON.stringify(coords)})fire(put('earth',1,i,j));
        for(let k=0;k<20;k++)tick();return effects.filter(e=>e.text?.includes('QUAKE')).map(e=>e.text)`), label);
    }
    assert.deepEqual(await play(`const m=testCreep(x,y);
      fire(put('earth',1,-3,0));fire(put('earth',1,0,-3));m.x=x+3;m.y=y+3;fire(put('earth',1,1,1));
      for(let k=0;k<20;k++)tick();return effects.filter(e=>e.text?.includes('QUAKE')).map(e=>e.text)`), []);
  });
  await test('Fissure locks its aim, pierces each ground mob once and ignores fliers', async () => {
    assert.deepEqual(await play(`
      const t=put('earth',1),m=testCreep(x+5,y+2);fire(t);m.y=y+4;
      const a=testCreep(x+5,y+2),b=testCreep(x+5,y),c=testCreep(x+7.5,y+3),f=testCreep(x+5,y+2,{air:true});
      tick(.6);const before=a.hp;tick(.1);const first=a.hp;tick(.6);
      return [before,first,a.hp,b.hp,c.hp,f.hp,m.hp].map(h=>1e6-h)`), [0, 32, 32, 0, 32, 0, 0]);
  });
  await test('Sandstorm grounds a flier on the 15th hit; quicksand holds it; it flies after 3 path cells and the exit grace', async () => {
    assert.deepEqual(await play(`
      const t=put('earth',3),m=testCreep(x+1,y,{air:true});
      for(let i=0;i<14;i++)fire(t);const before=m.air;fire(t);const landed=!m.air,walk=m.walkLeft;
      fire(put('earth',2,-1));trio.sand(m,3);tick(1);waterRestoreFlight(m);const held=!m.air;
      trio.walk(m,3);m.x+=5;trio.sand(m,.1);waterRestoreFlight(m);const grace=!m.air;
      tick(3.1);waterRestoreFlight(m);return [before,landed,walk,held,grace,m.air]`), [true, true, 3, true, true, true]);
  });
  await test('Sandstorm walk counts fractional path steps and a stopped mob makes no progress', async () => {
    assert.deepEqual(await play(`
      const m=testCreep(x+1,y,{air:true});groundFlyingMob(m,.01);m.walkLeft=3;tick(.1);
      for(let i=0;i<8;i++)trio.walk(m,.25);const half=m.walkLeft;
      m.rootUntil=simTime+5;moveAlong(m,{r:r,c:20},.5);const stopped=m.walkLeft;
      waterRestoreFlight(m);const still=!m.air;trio.walk(m,1);waterRestoreFlight(m);
      return [half,stopped,still,m.air]`), [1, 1, true, true]);
  });
  await test('Quicksand stages: 15/30/50% slow, trap at 3s, grace 0.5/1/2/3s (+2 liquefied) on exit', async () => {
    assert.deepEqual(await play(`
      const t=put('earth',2);const m=testCreep(x+1,y);fire(t);
      const pct=()=>Math.max(0,...(m.windSlows||[]).filter(s=>s.until>simTime).map(s=>s.pct));
      const out=[];for(const s of [.1,1,1,1]){trio.sand(m,s);out.push(pct())}
      out.push(m.stunUntil>simTime);
      const grace=[];for(const [s,liquid] of [[.5,0],[1.5,0],[2.5,0],[4,0],[1.5,1]]){
        const f=testCreep(x+1,y,{waterGroundUntil:simTime+.01});
        trio.sand(f,s);f.x+=6;if(liquid)f._liquid=true;trio.sand(f,.01);grace.push(Math.round((f.waterGroundUntil-simTime)*10)/10)}
      return [out,grace]`), [[15, 30, 50, 50, true], [0.5, 1, 2, 3, 3]]);
  });
  await test('Seismic Eruption: at most three vents along a crack and two non-recursive 20% pulses', async () => {
    assert.deepEqual(await play(`
      const f=put('earth',1,-3,0),e=put('earth',4,3,0),m=testCreep(x,y+3),n=testCreep(x,y+6.5);
      fire(f);for(let k=0;k<30;k++)tick();const h0=1e6-m.hp;
      fire(e);const main=1e6-m.hp-h0;const vents=effects.filter(e=>e.kind==='trio'&&e.color==='#f4934c').length;
      const h1=1e6-m.hp;tick(1.05);const echo1=1e6-m.hp-h1;tick(1);const echo2=1e6-m.hp-h1-echo1;tick(3);
      return [main,vents,echo1,echo2,1e6-m.hp-h1-echo1-echo2]`), [270, 4, 54, 54, 0]);
  });
  await test('Quake stops at the near bank and keeps spreading inland; no target in the river', async () => {
    for (const north of [true, false]) {
      assert.deepEqual(await play(`
        const north=${north},half=north?'north':'south',sign=north?-1:1;
        const edge=north?RIVER_TOP:SOUTH_TOP,row=north?NORTH_BOT:SOUTH_TOP;
        const t=put('earth',5,0,row-r,north?'enemy':'player');
        const water=testCreep(x,edge-sign*.1,{half}),opponent=testCreep(x,north?SOUTH_TOP+.5:NORTH_BOT+.5,{half:north?'south':'north'});
        fire(t);const fronts=()=>effects.filter(e=>e.shape==='front').length;const pending=fronts();
        const near=testCreep(x+1,edge+sign*.1,{half}),inland=testCreep(x,edge+sign*8.5,{half});
        fire(t);for(let i=0;i<40;i++)tick();
        return [pending,fronts(),1e6-water.hp,1e6-opponent.hp,1e6-near.hp,1e6-inland.hp]`), [0, 1, 0, 0, 350, 262.5]);
    }
  });
  await test('Quake crossings: bonus and control follow the true angle at every threshold', async () => {
    const result = await play(`const rows=[];
      for(const angle of [44.99,45,89.99,90,134.99,135,149.99,150,180]){
        simTime=10;trio.reset();creeps.length=effects.length=0;towers.clear();
        const offset=4/Math.tan(angle*Math.PI/360),d=Math.hypot(4,offset);
        const c=testCreep(x,y+offset);fire(put('earth',5,-4),put('earth',5,4));
        const t0=simTime;while(simTime-t0+1e-7<d/5)tick(.01);
        const slow=c.windSlows?.[0];
        rows.push([Math.round((1e6-c.hp)/(700*(d>=10?.5:d>=5?.75:1))*100),Math.max(0,Math.round((c.stunUntil-simTime)*100)),slow?.pct||0,slow?Math.round((slow.until-simTime)*100):0]);
      }return rows`);
    assert.deepEqual(result, [[115, 0, 0, 0], [120, 0, 30, 150], [120, 0, 30, 150], [125, 75, 0, 0], [125, 75, 0, 0], [125, 100, 0, 0], [125, 100, 0, 0], [125, 125, 0, 0], [125, 125, 0, 0]]);
  });
  await test('Two to four Quakes converge in one midpoint burst; bosses take the damage but no stun; fliers immune', async () => {
    for (const [n, damage, duration] of [[2, 875, 1.25], [3, 1575, 1.75], [4, 2450, 2]]) {
      assert.deepEqual(await play(`
        const c=testCreep(x,y),boss=testCreep(x,y,{boss:true}),air=testCreep(x,y,{air:true});
        fire([[-4,0],[4,0],[0,4],[0,-4]].slice(0,${n}).map(([a,b])=>put('earth',5,a,b)));
        for(let i=0;i<16;i++)tick();
        const bursts=effects.filter(e=>e.shape==='quakeImpact'&&e.x===x&&e.y===y);
        return [1e6-c.hp,1e6-boss.hp,1e6-air.hp,boss.stunUntil>simTime,Math.round(100*(c.stunUntil-simTime)),bursts.map(e=>e.radius)]`),
        [damage, damage, 0, false, duration * 100, [n - 1]]);
    }
  });
  await test('A Quake stun locks out repeat control for 2s, not damage; one readout sums each volley', async () => {
    assert.deepEqual(await play(`
      const start=simTime,m=testCreep(x,y),a=put('earth',5,-2),b=put('earth',5,2);
      function volley(){fire(a,b);for(let i=0;i<8;i++)tick();return [Math.round((m.stunUntil-start)*100),1e6-m.hp]}
      const first=volley();const nums=effects.filter(e=>e.kind==='num'&&e.serif);
      for(let i=0;i<48;i++)tick();const second=volley();for(let i=0;i<3;i++)tick();
      return [first,second,volley(),nums.length,Number(nums[0].text)===875]`), [[165, 875], [165, 1750], [500, 2625], 1, true]);
  });

  // ---------------- WOOD ----------------
  await test('Worldtree links by corners, one territory credit per kill, a sold bridge suspends and a rebuild restores', async () => {
    assert.deepEqual(await play(`
      const tree=put('wood',6),bridge=put('wood',0,1,1),a=put('wood',1,2,2),b=put('wood',1,3,2);
      tick();for(let i=0;i<20;i++)applyDamage(testCreep(x+2,y+3,{hp:1}),5,tree);tick();
      const food=a.nutrients,mult=towerLiveStats(b).dmg,ro=towerStatsRO(b).dmg;
      towers.delete(bridge.key);tick();const off=[a.linked,towerLiveStats(b).dmg];put('wood',0,1,1);tick();
      return [food,mult,ro,off,a.linked,a.growth]`), [100, 57.75, 57.75, [false, 55], true, 1]);
  });
  await test('Growth rank r starts at 50*r*(r+1) nutrients: +5% a rank, kept while no Worldtree stands', async () => {
    assert.deepEqual(await play(`
      const tree=put('wood',6),thorn=put('wood',0,1,1);const out=[];
      for(const n of [99,1,199,1,1199,1]){trio.tick(n);out.push(thorn.growth)}
      const dmg=towerLiveStats(thorn).dmg;towers.delete(tree.key);trio.tick(.05);const dormant=[thorn.growth,towerLiveStats(thorn).dmg];
      put('wood',6);trio.tick(.05);return [out,dmg,dormant,thorn.growth]`), [[0, 1, 1, 2, 4, 5], 12.5, [0, 10], 5]);   // 99,100,299,300,1499,1500
  });
  await test('Rootbinder: holds 3s, breaks early on 10% external damage, ruptures for 50%, then 3s immunity', async () => {
    assert.deepEqual(await play(`
      const t=put('wood',1),m=testCreep(x+1,y,{hp:1000,maxHp:1000});fire(t);trio.grow(m,1.5);applyDamage(m,100,null);
      const early=[m.hp,m.rootUntil<=simTime,m.rootImmuneUntil>simTime];
      m.hp=0;creeps.splice(creeps.indexOf(m),1);simTime+=3.1;
      const n=testCreep(x+1,y,{hp:1000,maxHp:1000});fire(t);for(let i=0;i<40;i++){simTime+=.1;trio.grow(n,.1)}
      const full=Math.round(n.hp*1e6)/1e6,free=n.rootUntil<=simTime;fire(t);return [early,full,free,Math.round(full-n.hp)]`), [[845, true, true], 917.5, true, 22]);   // 55 over 3s + 27.5, then an immune mob takes 40%
  });
  await test('Thorn Tree: 100/100/75/50% by Manhattan distance, the thorn pierces 2 more cells, no double hit', async () => {
    assert.deepEqual(await play(`
      const t=put('wood',0),ms=[1,2,3,4,5].map(k=>testCreep(x+k,y));fire(t);
      const lone=testCreep(x+5,y+4);towers.clear();trio.reset();creeps.length=0;const t2=put('wood',0);const far=testCreep(x+5,y);fire(t2);
      return [ms.map(m=>1e6-m.hp),1e6-far.hp]`), [[10, 7.5, 5, 5, 2.5], 0]);
  });
  await test('Seedspitter: three seeds a host at most, children spread once, nothing grows past generation 2', async () => {
    const r = await play(`
      const t=put('wood',2),m=testCreep(x+1,y);for(let i=0;i<5;i++)fire(t);const seeds=m._seeds.length;
      const kids=[testCreep(x+1.5,y),testCreep(x+2,y)];for(let i=0;i<70;i++){tick(.1);for(const c of creeps)if(c.hp>0)trio.grow(c,.1)}
      return [seeds,kids.map(k=>(k._seeds||[]).length),creeps.every(c=>(c._seeds||[]).every(s=>s.gen<=2))]`);
    assert.equal(r[0], 3); assert.ok(r[1].every((n) => n >= 1 && n <= 3), JSON.stringify(r)); assert.equal(r[2], true);
  });
  await test('Vineweaver: links 4, 10% of a direct hit to each other link once, no feedback; pace of the slowest', async () => {
    assert.deepEqual(await play(`
      const t=put('wood',3),ms=[0,1,2,3].map(k=>testCreep(x+2,y+k*.5));fire(t);
      const after=ms.map(m=>1e6-m.hp);applyDamage(ms[1],100,null);
      const share=ms.map((m,i)=>1e6-m.hp-after[i]);
      ms[3].slowUntil=simTime+5;ms[3].slowPct=50;const x0=ms[0].x;moveAlong(ms[0],{r:r,c:30},.5);
      return [after,share,Math.round((ms[0].x-x0)*100)/100]`), [[90, 9, 9, 9], [10, 100, 10, 10], 0.5]);
  });
  await test('Wood respects particles off without losing damage', async () => {
    assert.equal(await play(`profile.noParticles=true;const t=put('wood',2),m=testCreep(x+1,y);fire(t);
      return m.hp<1e6&&!effects.some(e=>e.kind==='trio')`), true);
  });

  // ---------------- METAL ----------------
  await test('Lodestone: bleed = stacks x damage-per-cell x cells walked, any step size; none while stationary; one kill', async () => {
    assert.deepEqual(await play(`
      const a=put('metal',0),t=put('metal',3,-1),m=testCreep(x+1,y);tick();for(let i=0;i<5;i++)fire(a);fire(t);
      const frags=(m._frags||[]).length,hp=m.hp;
      for(let i=0;i<48;i++)trio.walk(m,.25);const fine=hp-m.hp;const h2=m.hp;trio.walk(m,12);const coarse=h2-m.hp;
      m.rootUntil=simTime+1;const h3=m.hp;moveAlong(m,{r,c:30},.5);const idle=h3-m.hp;
      m.hp=1;trio.walk(m,2);trio.walk(m,2);return [frags,fine,coarse,idle,m.hp,t.kills]`), [0, 120, 120, 0, 0, 1]);
  });
  await test('Extraction: two Lodestones cannot take one fragment twice; restart empties the store', async () => {
    assert.deepEqual(await play(`
      const a=put('metal',0),l1=put('metal',3,-1),l2=put('metal',3,1),f=put('metal',5,0,1),m=testCreep(x+1,y);
      put('metal',1,-1,1);tick();for(let i=0;i<4;i++)fire(a);fire(l1);fire(l2);tick();
      const after=f.stockText;trio.reset();tick();return [after,f.stockText]`), ['Fe 4 · Ag 0 · Au 0 · Pt 0', 'Fe 0 · Ag 0 · Au 0 · Pt 0']);
  });
  for (let i = 0; i < 6; i++) {
    await test(`Forge recipe ${i}: consumes one pair once, fires, and is lost when an ingredient is sold`, async () => {
      assert.deepEqual(await play(`
        const t=put('metal',5),l=put('metal',3,-2),c=testCreep(x+2,y);
        const [a,b]=[[0,1],[0,2],[0,4],[1,2],[1,4],[2,4]][${i}];
        const left=put('metal',a,-1),right=put('metal',b,0,-1);
        tick();fire(left);fire(right);fire(l);tick();const first=t.recipe,stock=t.stockText;fire(t);tick();
        const label=effects.some(e=>e.text===['Barbed Ricochet','Gilded Shrapnel','Catalytic Extraction','Electrum','Catalytic Reflection','Noble Catalyst'][${i}]);
        const used=t.stockText;towers.delete(left.key);tick();return [first,label,used,t.recipe]`), [i, true, 'Fe 0 · Ag 0 · Au 0 · Pt 0', -1]);
    });
  }
  await test('Forge alloy is picked in Inspect, only among unlocked recipes, and travels in the teammate snapshot', async () => {
    assert.deepEqual(await play(`
      const f=put('metal',5),fe=put('metal',0,-1),ag=put('metal',1,1),au=put('metal',2,0,1);tick();
      const opts=f.alloys.slice();selectedGroupKeys=[f.key];batchAction([f],'alloy:3');const picked=f.recipe;batchAction([f],'alloy:2');
      const html=batchPanelHtml([f]);const row=mpSnapOf(t=>t===f,false).towers[0];
      return [opts,picked,f.recipe,html.includes('data-batch="alloy:3"'),html.includes('Catalytic Extraction (Iron + Platinum): needs a Platinum Crucible touching this Forge'),row[16]]`), [[0, 1, 3], 3, 3, true, true, 4]);
  });
  await test('Gilding (5 stacks) pays its capped +15% bounty once, through the death path', async () => {
    assert.deepEqual(await play(`
      const g=put('metal',2),m=testCreep(x+1,y,{hp:50,maxHp:50,bounty:100});m.gild=5;const gold=player.gold;
      applyDamage(m,60,null);return [Math.round((player.gold-gold)/BOUNTY_MULT),m.hp]`), [115, 0]);
  });

  // ---------------- engine glue ----------------
  await test('Earth, Wood and Metal set off element reactions with each other', async () => {
    const r = await play(`
      const w=put('wood',5),m=put('metal',6,2),c=testCreep(x+1,y);fire(w);fire(m);
      return effects.filter(e=>e.kind==='num'&&e.big).map(e=>e.text).filter(t=>REACTIONS.some(r=>r.name===t))`);
    assert.ok(r.includes('IRONWOOD'), JSON.stringify(r));
  });
  await test('Sandstorms share one sand field; drawing consumes no combat roll', async () => {
    assert.deepEqual(await play(`
      const m=testCreep(x+1,y,{air:true});fire(put('earth',3));fire(put('earth',3,2));
      const shots=effects.filter(e=>e.shape==='sandstorm');let fills=0,arcs=0;
      const ctx={save(){},restore(){},scale(){},rect(){},beginPath(){},moveTo(){},clip(){},arc(){arcs++},fillRect(){fills++}};
      const before=rngState;drawSandstorms(ctx,shots);return [shots.length,shots[0].radius,m.stormHits,1e6-m.hp,arcs,fills>0,before===rngState]`),
      [2, 9, 2, 12, 2, true, true]);
  });

  await browser.close();
  if (errors.length) results.push(['FAIL', 'page errors', errors.join(' | ')]);
  for (const [s, n, e] of results) console.log(s, n, e ? '\n   ' + e : '');
  const failed = results.filter((r) => r[0] === 'FAIL').length;
  console.log(`${results.length - failed}/${results.length} passed`);
  process.exit(failed ? 1 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });
