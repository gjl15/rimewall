// node tools/harness/watertest.js test/index.html : Abdy's Water regression cases (sites-test water-builder.test.cjs) run on this build, plus a live Water maze
const fs=require('fs');const {chromium}=require('playwright');const HTML=fs.readFileSync(process.argv[2],'utf8');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true})).newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.route('https://rimewall.local/**',r=>r.fulfill({status:200,contentType:'text/html; charset=utf-8',body:HTML}));
await p.goto('https://rimewall.local/index.html');await p.waitForTimeout(700);
const pick=await p.evaluate(()=>({unlocked:typeof raceUnlocked==='function'?raceUnlocked('water'):null,costs:TOWERS.water.map(t=>t.cost),inPicker:!!document.querySelector('[data-race="water"],[data-race-id="water"]'),chartRows:null}));
await p.click('#start-button');await p.waitForTimeout(300);
await p.evaluate(()=>{soloRules=false;document.getElementById('mode-select').value='survival';pendingSeed=7;});await p.click('#lb-ready').catch(()=>{});await p.waitForTimeout(1500);
const unit=await p.evaluate(()=>{document.querySelectorAll('.coach-card').forEach(c=>c.remove());battlePaused=true;player.races=['water'];buildRaceIdx=0;
 const out={};const W=n=>TOWERS.water.findIndex(d=>d.name===n);
 const clear=()=>{for(const t of [...towers.values()])removeTower(t.key);creeps.length=0;effects.length=0;projectiles.length=0;};
 const cells=mazeOrderSouth().filter(c=>isBuildableCell(c.r,c.c,PLAYER_HALF));
 const spot=()=>cells.find(c=>[[0,1],[0,2],[0,3],[1,0],[1,1],[1,2],[1,3]].every(([dr,dc])=>{const r=c.r+dr,cc=c.c+dc;return inBounds(r,cc)&&halfOfRow(r)===PLAYER_HALF&&terrainAt(r,cc)===T.FLOOR&&!towers.has(idx(r,cc));}));
 const tw=(name,r,c)=>{const t=makeTower(r,c,'water',W(name),'player');t.buildUntil=-1;towers.set(t.key,t);towersVersion++;return t;};
 const mob=(x,y,o={})=>{spawnSend({...SENDS[3]},PLAYER_HALF,'west');const m=creeps[creeps.length-1];Object.assign(m,{x,y,hp:1e6,maxHp:1e6,armor:0,shield:0,shieldMax:0,air:false,aClass:'medium',boss:false},o);return m;};
 const hit=(t,target)=>{const st=towerLiveStats(t);resolveProjectileHit({tower:t,stats:st,target,half:target.half,tx:target.x,ty:target.y});};
 const dmg=m=>Math.round(m.maxHp-m.hp);
 const saved=rng;
 // whirlpool: orthogonal 25, air 0, diagonal 0, gone on sale
 clear();let s=spot();let t=tw('Whirlpool',s.r,s.c);let m=mob(s.c+1.5,s.r+.5);
 const orth=waterMoveSlow(m);m.air=true;const air=waterMoveSlow(m);m.air=false;m.y+=1;const diag=waterMoveSlow(m);m.y-=1;removeTower(t.key);out.whirlpool=[orth,air,diag,waterMoveSlow(m)];
 // rainfall: ground + air in range, not outside
 clear();s=spot();t=tw('Rainfall',s.r,s.c);rng=()=>1;const a=mob(s.c+1.5,s.r+.5),bb=mob(s.c+2.5,s.r+.5,{air:true}),d=mob(s.c+9.5,s.r+.5);hit(t,a);out.rainfall=[dmg(a),dmg(bb),dmg(d)];
 // torrent: 100, 85, off-line 0
 clear();s=spot();t=tw('Torrent',s.r,s.c);const t1=mob(s.c+1.5,s.r+.5),t2=mob(s.c+2.5,s.r+.5),t3=mob(s.c+2.5,s.r+1.5);hit(t,t1);out.torrent=[dmg(t1),dmg(t2),dmg(t3)];
 // mist: crit chance up for 3 s
 clear();s=spot();const mist=tw('Mist',s.r,s.c);const mm=mob(s.c+1.5,s.r+.5);hit(mist,mm);const tor=tw('Torrent',s.r,s.c+2);rng=()=>.3;let h0=mm.hp;hit(tor,mm);const crit=Math.round(h0-mm.hp);simTime+=3.1;h0=mm.hp;hit(tor,mm);out.mist=[crit,Math.round(h0-mm.hp)];
 // geyser: lift then landing splash + puddle waves
 clear();s=spot();const g=tw('Geyser',s.r,s.c);tw('Whirlpool',s.r+1,s.c+1);const ga=mob(s.c+1.5,s.r+.5,{aClass:'unarmored'}),gb=mob(s.c+3.5,s.r+.5),gd=mob(s.c+3.5,s.r+2.5);
 rng=()=>0;hit(g,ga);const lifted=!!ga.waterLanding;simTime+=1.1;waterLand(ga);out.geyser=[lifted,dmg(gb),dmg(gd),!!ga.waterLanding];
 rng=saved;clear();return out;});
// live: a water maze plays 3 minutes of survival
const live=await p.evaluate(()=>{player.races=['water'];buildRaceIdx=0;player.gold=1e6;player.lives=1e6;
 const cells=mazeOrderSouth().filter(c=>isBuildableCell(c.r,c.c,PLAYER_HALF));let i=0;
 for(let k=0;k<70;k++){const c=cells[i++];if(!c)break;selectedTowerTier=k%7;buildAt(c);}
 battlePaused=false;const t0=performance.now();let kills0=0;for(let s=0;s<30*180;s++){simulate(1/30);}battlePaused=true;
 const ws=[...towers.values()].filter(t=>t.raceId==='water');
 return {towers:ws.length,byTier:[0,1,2,3,4,5,6].map(k=>ws.filter(t=>t.tier===k).length),kills:ws.reduce((s,t)=>s+(t.kills||0),0),hitsLanded:ws.reduce((s,t)=>s+(t.landedHits||0),0),wave,ms:Math.round(performance.now()-t0),fx:effects.filter(e=>/^water/.test(e.kind)).length};});
await p.click('[data-mobile-panel="build"]').catch(()=>{});await p.waitForTimeout(300);await p.screenshot({path:'water-build.png'});
await p.click('[data-mobile-panel="map"]').catch(()=>{});await p.evaluate(()=>{battlePaused=false;});await p.waitForTimeout(1200);await p.evaluate(()=>{battlePaused=true;});await p.screenshot({path:'water-board.png'});
console.log(JSON.stringify({pick,unit,live,errs},null,1));await b.close();})();
