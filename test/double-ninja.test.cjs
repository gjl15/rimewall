// Run with node test/double-ninja.test.cjs and Playwright Chromium.
// Exercise the game in place. No relay, CDN requests or saved commander data.
const fs = require('node:fs');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROME_PATH || undefined});
  try {
    const page = await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
    const errors = [];
    page.on('pageerror',err => errors.push(err.message));
    const url = 'https://rimewall.local/test/';
    const body = fs.readFileSync(__dirname+'/index.html','utf8');
    await page.route('**/*',r=> r.request().url()===url
      ? r.fulfill({body,contentType:'text/html; charset=utf-8'}) : r.abort());
    // Step the normal simulation synchronously, even when the page is in the background.
    await page.addInitScript(()=>{window.requestAnimationFrame=()=>0;});
    await page.goto(url);
    if(errors.length)throw Error(errors.join('\n'));
    const report = await page.evaluate(() => {
      let count=0;
      const check=(ok,what)=>{if(!ok)throw Error(what);count++;};
      const close=(a,b,label)=>check(Math.abs(a-b)<.00001,label+' '+a+' vs '+b);
      const choose=(id,v)=>document.getElementById(id).value=v;
      function begin(mode,seed=817) {
        choose('mode-select',mode);
        choose('builders-select','pick');
        choose('elements-select','std');
        selectedRace=races.find(r=>r.id==='ninja');
        pendingSeed=seed;
        startBattle();
        player.lumber=20;player.gold=10000;
        check(player.races.join()==='ninja' && matchMode===mode,'open '+mode);
      }
      const select=t=>{selectedGroupKeys=[t.key];selectedTowerKey=t.key;};
      function place(tier) {
        selectedTowerTier=tier;
        for(let r=SOUTH_TOP;r<=SOUTH_BOT;r++)for(let c=2;c<COLS-2;c++){
          const key=idx(r,c);
          if(towers.has(key)||terrainAt(r,c)!==T.FLOOR||protectedCells.has(key))continue;
          buildAt({r,c});
          if(towers.has(key))return towers.get(key);
        }
        throw Error('No placement '+tier);
      }
      begin('survival');
      const masters=()=>buildableListFor('ninja').filter(x=>x.def.weaponKind);
      check(masters().length===7 && svShop('ninja',0).cost===5,'ordinary Ninja prices and menu');
      const f=place(0),d=place(1),wall=place(TOWERS.ninja.length);
      check(!f.bolt && towerLiveStats(f).dmg===12 && towerLiveStats(d).dmg===20,'ordinary stats');
      check(!weaponsFor(f).some(w=>w.def.doubleOnly),'single rack');
      simTime+=7;
      select(f);towerAction('bolt:fire');
      select(d);towerAction('bolt:chaos');
      check(f.bolt==='fire' && d.bolt==='chaos','single paid fittings');
      const oldGold=player.gold,oldWood=player.lumber;
      player.lumber=1;check(!licenseSecondElement('ninja') && !f.ninjaState,'no early unlock');
      player.lumber=oldWood;
      choose('elements-select','one');check(!licenseSecondElement('ninja'),'one element lock');
      choose('elements-select','std');choose('builders-select','rotate');
      check(!licenseSecondElement('ninja'),'rotation lock');
      choose('builders-select','pick');
      applyUiMode();renderTowerList();
      document.querySelector('[data-builder-license]').click();
      check(mobileTacticalPanel==='econ' && $('econ-strip').getBoundingClientRect().height>0,'phone shortcut opens visible Upgrades');
      const option=document.querySelector('#econ-license option[value="ninja"]');
      check(option?.textContent.includes('Double Ninja'),'visible second pick');
      option.selected=true;document.querySelector('[data-econ="license"]').click();
      check(dojo.double(player) && player.lumber===oldWood-2,'license payment');
      check(player.gold===oldGold+10 && !!dojo.byId[d.bolt] && f.bolt==='fire','retirement refund');
      check(!boltEligible(f) && !wall.bolt && masters().length===9,'expanded roster, no refit');
      check(svShop('ninja',0).cost===10 && towerLiveStats(f).dmg===20 && towerLiveStats(d).dmg===30,'double values');
      const bow=place(7), jutsu=place(8), initial=jutsu.bolt;
      check(!!dojo.byId[initial] && !!dojo.byId[bow.bolt],'creation rolls');
      check(undoAction() && !towers.has(jutsu.key),'undo new tower');
      selectedTowerTier=8;buildAt(jutsu);
      const caster=towers.get(jutsu.key);
      check(caster.bolt===initial,'undo cannot fish for a new imbuement');
      const baseline=towerLiveStats(f);
      const remote=makeTower(f.r+2,0,'ninja',1,'player');remote.allySeat=1;
      dojo.train(remote);check(!dojo.active(remote),'allied tower ownership');
      for(let i=1;i<=19;i++){
        payIncome();
        if(i===1)check(bow.ninjaTicks===0,'unfinished tower');
        simTime+=4;
        const n=i<3?0:i<9?1:i<18?2:3,stats=towerLiveStats(f);
        check(stats.ninjaStage===n && stats.name.startsWith(dojo.forms[n]),'payout '+i);
        close(stats.dmg,baseline.dmg*(1+n*.13),'damage');
        close(stats.cd,baseline.cd/(1+n*.05),'attack interval');
        close(stats.range,baseline.range,'fixed reach');
      }
      check(wall.ninjaTicks==null && f.ninjaTicks===18,'stake excluded and Heroic capped');
      const row=mpSnapOf(t=>t===bow,false).towers[0];
      check(row[23]===19 && dojo.wire[row[6]-1].id===bow.bolt,'wire encoding');
      check(liveTowerAt(row[2],7).tier===TOWERS.ninja.length && liveTowerAt(row[2],7,row[23]).tier===7,'legacy Stake and Bow');
      const peer=makeTower(bow.r,bow.c,'ninja',7,'player');peer.bolt=bow.bolt;
      dojo.sync(peer,row[23]);check(dojo.stage(peer)===3 && dojo.active(peer),'peer training');
      select(caster);caster.level=2;caster.rank=1;caster.xp=14;caster.ninjaState.seals=2;
      const charged=caster.ninjaState;
      check(!towerTierUp(caster) && !towerTierUp(bow),'Masters cannot upgrade to a Stake');
      phoneInspect('tower');
      const display=$('tower-details');
      const button=display.querySelector('[data-weapon="0"]');
      check(button && display.innerText.includes('2/3 seals') && display.innerText.includes(dojo.byId[initial].cast),'phone shows equipped technique');
      charged.seals=1;renderTowerDetails();
      check(button===display.querySelector('[data-weapon="0"]') && display.innerText.includes('1/3 seals'),'seal count updates in place');
      towerAction('weapon:8');check(caster.ninjaTicks===18 && caster.ninjaState===charged,'same weapon');
      towerAction('weapon:0');
      check(caster.tier===0 && caster.ninjaTicks===0 && caster.ninjaState.seals===0,'restart');
      check(caster.level===2 && caster.rank===1 && caster.xp===14 && caster.bolt===initial,'preserve rank and fitting');
      towerAction('weapon:8');check(caster.tier===8 && caster.ninjaState!==charged,'fresh caster');
      check(dojo.arts.map(a=>a.id).join()==='fire,ice,toxic,storm,quake,crush,wind,water,wood,metal,pierce,warp','allowed draw');
      const r=SOUTH_TOP+6,col=7,x=col+.5,y=r+.5;
      const ctx=document.createElement('canvas').getContext('2d');
      ctx.canvas.width=BOARD_W;ctx.canvas.height=BOARD_H;
      function equip(tier,bolt='ice',ticks=18) {
        dojo.reset();waterReset();towers.clear();creeps.length=projectiles.length=effects.length=0;
        const t=makeTower(r,col,'ninja',tier,'player');
        addTower(t);t.bolt=bolt;t.buildUntil=0;dojo.restart(t,ticks);
        drawTower(ctx,t);
        return t;
      }
      function mob(dx=1,dy=0,air=false){
        spawnCreep({name:'Dummy',hp:100000,spd:1,armor:0,bounty:0,air},PLAYER_HALF,'west');
        const c=creeps.at(-1);
        return Object.assign(c,{x:x+dx,y:y+dy,hp:100000,maxHp:100000,armor:0});
      }
      function shoot(t,c,s=towerLiveStats(t)){
        const p={tower:t,target:c,stats:s,half:PLAYER_HALF,sx:x,sy:y,x,y,tx:c.x,ty:c.y,t:0,dur:.1};
        drawProjectile(ctx,p);resolveProjectileHit(p);
      }
      function flush(){
        let n=0;
        while(projectiles.length){
          const p=projectiles.shift();
          if(++n>40)throw Error('recursive projectile');
          updateProjectile(p,p.dur*.45);drawProjectile(ctx,p);
          updateProjectile(p,p.dur);
        }
        drawEffectsUnder(ctx);drawEffects(ctx);return n;
      }
      function wait(seconds){
        for(let i=0;i<Math.ceil(seconds*20);i++){
          simTime+=.05;dojo.tick();
          for(const c of creeps)if(c.hp>0)dojo.move(c,.05);
          if(i%4===0)drawEffects(ctx);
        }
      }
      function lowRoll(){
        for(let seed=1;seed<=500;seed++){
          seedRng(seed);if(rng()<.10){seedRng(seed);return;}
        }
        throw Error('no low seed');
      }
      let t=equip(0,'fire'),m=mob();
      for(let i=0;i<10;i++)shoot(t,m);
      check(t.ninjaState.until>simTime,'Thousand Strikes');
      const hits=t.ninjaState.hits;
      shoot(t,m);check(m.dojoDots.length===hits+3 && !t.ninjaState.seals,'triple strike passives');
      flush();
      t=equip(1);m=mob();m.hp=20000;t.cooldown=10;lowRoll();shoot(t,m);
      check(m.hp===0 && t.cooldown===0,'Assassination');
      m=mob();m.boss=true;m.armor=500;m.hp=20000;lowRoll();shoot(t,m);
      close(m.hp,20000-towerLiveStats(t).dmg,'boss armor bypass, no execution');
      flush();
      t=equip(2);m=mob();const behind=mob(2),outside=mob(3.1);
      lowRoll();shoot(t,m);
      close(behind.maxHp-behind.hp,(m.maxHp-m.hp)*.5,'Iaijutsu half damage');
      check(behind.hp<behind.maxHp && outside.hp===outside.maxHp,'crescent limit');
      flush();
      t=equip(3);m=mob();
      for(let i=0;i<5;i++){fireNinjaPulse(t,towerLiveStats(t));flush();}
      check(m.maceArmorShred===15 && m.fractureUntil>simTime,'Armor Shatter');
      const pre=m.hp;applyDamage(m,100,t);
      const buff=pre-m.hp;simTime+=4;const post=m.hp;applyDamage(m,100,t);
      close(buff,(post-m.hp)*1.1,'fracture expires');
      t=equip(4);m=mob();const line=[1.5,2,3,4,5,5.2].map(dx=>mob(dx));
      shoot(t,m);flush();
      [.45,.55,.65,.75,.85,0].forEach((v,i)=>close(line[i].maxHp-line[i].hp,(m.maxHp-m.hp)*v,'Dragon Lance '+i));
      t=equip(5);m=mob();const side=mob(-1),above=mob(0,1),off=mob(1,1);
      fireNinjaPulse(t,towerLiveStats(t));
      const hp=m.hp,before=side.hp,third=above.hp;
      m.armor=20;applyDamage(m,1000,t);
      close(before-side.hp,(hp-m.hp)*.01,'Shadow Legion after armor');
      close(third-above.hp,before-side.hp,'no recursive copies');
      check(off.hp===off.maxHp && before>side.hp,'only cross targets');
      const flank=makeTower(r-1,col+2,'ninja',1,'player');flank.bolt='ice';dojo.restart(flank);
      const bottom=makeTower(r+2,col+1,'ninja',1,'player');bottom.bolt='ice';dojo.restart(bottom);
      applyDamage(m,100,flank);applyDamage(m,100,bottom);simTime+=4.2;
      const extended=side.hp;applyDamage(m,100,t);
      check(side.hp<extended,'three sides extend the link');
      applyDamage(m,1e7,t);const transfer=off.hp;applyDamage(side,100,t);
      check(off.hp<transfer,'Dominion passes a shadow');
      simTime+=1;const released=off.hp;applyDamage(side,100,t);
      check(off.hp===released,'links expire');
      flush();
      t=equip(6);m=mob();const air=[1,1.3,1.6,1.9,2.2,2.5].map(a=>mob(a,0,true));
      shoot(t,m);check(flush()===0,'ground cannot bounce');
      shoot(t,air[0]);check(flush()===4,'Phantom Shuriken hops');
      air.forEach((a,i)=>close(a.maxHp-a.hp,i===5?0:(air[0].maxHp-air[0].hp)*.70**i,'chain victim '+i));
      t=equip(7,'fire');m=mob(1,0,true);const other=mob(1.6);
      lowRoll();shoot(t,m);check(flush()===3 && t.ninjaState.focus===1 && m.dojoDots.length===1,'volley does not proc');
      lowRoll();shoot(t,m);flush();
      const base=m.hp;lowRoll();shoot(t,m);
      check(flush()===6 && other.hp<other.maxHp && !other.dojoDots,'Rain of Arrows');
      close(base-m.hp,(m.maxHp-base)/2.05,'Long Draw');
      shoot(t,m);flush();shoot(t,other);flush();
      check(t.ninjaState.focus===1 && !t.ninjaState.seals,'focus resets on new target');
      for(const art of dojo.arts){
        t=equip(8,art.id);m=mob();
        const near=mob(1.7),fly=mob(2,0,true),boss=mob(1.5,.3);boss.boss=true;
        for(let i=1;i<=9;i++){
          shoot(t,m);wait(.1);
          check(t.ninjaState.seals===i%3 && t.ninjaState.casts===Math.floor(i/3)%3,art.id+' seal '+i);
        }
        wait(1.3);
        check(t.ninjaState.hits===9 && effects.some(e=>e.text===art.secret),'empowered '+art.id);
        check([m,near,fly,boss].every(c=>Number.isFinite(c.hp)) && !(boss.stunUntil>simTime),art.id+' boss rules');
        if(art.id==='water')check(waterTrail.size>0 && near.waterMistUntil>simTime,'puddles and mist');
        drawTower(ctx,t);flush();
      }
      t=equip(8,'wind');m=mob();
      shoot(t,m);shoot(t,m);shoot(t,m);lowRoll();dojo.tick();
      check(m.stunUntil>simTime && m.holdGate>m.stunUntil,'cyclone lift and cooldown');
      t=equip(8,'wind');m=mob(1,0,true);
      const land=[...Array(COLS).keys()].find(cc=>isBuildableCell(r,cc));
      m.x=land+.5;
      shoot(t,m);shoot(t,m);shoot(t,m);lowRoll();dojo.tick();
      check(!m.air && m.waterGroundReady>simTime,'cyclone lands on a valid cell');
      t=equip(1,'metal');m=mob();
      shoot(t,m);
      const hpMetal=m.hp,dmgMetal=towerLiveStats(t).dmg;
      m.walked=1;dojo.move(m,.1);close(hpMetal-m.hp,dmgMetal*.08,'metal splinter per cell');
      m.walked=5;dojo.move(m,.1);close(hpMetal-m.hp,dmgMetal*.16,'metal bleed caps at two cells');
      t=equip(1,'toxic');m=mob();
      for(let i=0;i<40;i++)shoot(t,m);
      check(m.dojoDots.length===40 && !t.ninjaState.casts,'stacking, only Jutsu may cast');
      m.hp=2;wait(4.2);check(m.hp===1 && !m.dojoVenom,'nonlethal poison');
      t=equip(8,'fire');m=mob();shoot(t,m);shoot(t,m);shoot(t,m);
      const old=towerLiveStats(t);dojo.restart(t);t.tier=1;
      const frozen=m.hp;shoot(t,m,old);dojo.tick();
      check(m.hp===frozen && !t.ninjaState.seals,'weapon change cancels old specials');
      // Mirrors and the co-op host decode the same state. No live relay needed.
      begin('classic',120);
      choose('elements-select','two');
      const startingWood=player.lumber;
      check(licenseSecondElement('ninja') && player.lumber===startingWood,'free second element');
      const copy=place(8);copy.bolt='water';dojo.restart(copy,18);
      const data=mpSnapOf(o=>o===copy,false);
      const oldMP={...mp};
      try {
        Object.assign(mp,{active:true,team:'south',role:'host',sid:'local',snap:data,
          matchRoster:{south:[{kind:'human',sid:'local'},{kind:'human',sid:'ally'}],north:[]}});
        rebuildMirrorEntities();
        check(mirrorTowers.length===1 && mirrorTowers[0].ninjaTicks===18 && mirrorTowers[0].bolt==='water','mirror wire');
        towers.delete(copy.key);
        mpSyncTeammateTowers('south:1',data.towers);
        const ally=towers.get(copy.key);
        check(ally?.ninjaTicks===18 && ally.bolt==='water','teammate wire');
        data.towers[0][3]=7;data.towers[0][23]=1;
        mpSyncTeammateTowers('south:1',data.towers);
        check(ally.tier===7 && ally.ninjaTicks===0 && !isMine(ally),'teammate swap restarts');
      }finally{Object.assign(mp,oldMP);}
      begin('skirmish',903);
      check(licenseSecondElement('tech'),'mixed builder');
      const mixed=place(0);
      check(!dojo.active(mixed) && boltEligible(mixed) && masters().length===7,'mixed Ninja untouched');
      buildRaceIdx=1;
      const tech=place(0);simTime+=5;select(tech);towerAction('bolt:fire');
      check(tech.raceId==='tech' && tech.bolt==='fire' && !dojo.active(tech),'Tech keeps its rack');
      const sims=[];
      for(const [mode,seed,seconds] of [['survival',123,240],['roster',91,40],['skirmish',134,60]]){
        begin(mode,seed);
        check(licenseSecondElement('ninja'),'second pick '+mode);
        selectMode=false;
        selectedTowerTier=0;
        let rowStart;
        for(let rr=SOUTH_TOP;rr<=SOUTH_BOT && !rowStart;rr++)for(let cc=2;cc<COLS-5;cc++){
          if([0,1,2].every(i=>isBuildableCell(rr,cc+i))){rowStart={r:rr,c:cc};break;}
        }
        buildLine={start:rowStart,raceId:'ninja',tier:0,def:svShop('ninja',0),mode:buildMode()};
        const seedBefore=rngState, balance=player.gold;
        previewBuildLine({r:rowStart.r,c:rowStart.c+2});
        check(buildLine.cells.length===3 && rngState===seedBefore,'preview without rolls');
        commitBuildLine();
        check([...towers.values()].filter(dojo.active).length===3 && balance-player.gold===30,'three Fists');
        const roster=Array.from({length:9},(_,i)=>place(i));
        for(const tower of roster)check(!!dojo.byId[tower.bolt],'eligible imbuement');
        player.lives=10000;enemy.lives=10000;
        // Keep the board running through late payouts even when waves leak.
        for(let i=0;i<seconds*30 && !matchOver;i++){
          simulate(1/30);
          if(i%180===0){
            for(const shot of projectiles)drawProjectile(ctx,shot);
            for(const tower of towers.values())drawTower(ctx,tower);
            drawEffectsUnder(ctx);drawEffects(ctx);
            renderTowerList();renderHud();
          }
        }
        const ticks=Math.max(...roster.map(o=>o.ninjaTicks));
        check(!matchOver && ticks>0 && Number.isFinite(player.gold) && creeps.every(c=>Number.isFinite(c.hp)),mode+' stability');
        sims.push({mode,seconds:Math.round(simTime),wave,kills:player.kills,ticks});
      }
      check(sims[0].ticks===18 && sims[0].kills>0,'Survival reaches Heroic in combat');
      check(sims.every(x=>x.kills>0),'towers fight in each simulation');
      // Two clients can enter with identical simulation state. Individual rolls
      // can match, but mirrored openers must not copy a whole sequence.
      const saved={active:mp.active,team:mp.team,seat:mp.seat};
      function opener(active,team,seat) {
        dojo.reset(); seedRng(1855741000);
        Object.assign(mp,{active,team,seat});
        const rolls=Array.from({length:12},(_,i)=>{
          const t=makeTower(SOUTH_TOP+4,i+2,'ninja',seat%2?8:7,'player');
          dojo.train(t);
          return t.bolt;
        });
        return {rolls:rolls.join(','),after:rng()};
      }
      try {
        const solo=opener(false,PLAYER_HALF,0);
        seedRng(1855741000);
        const expected=Array.from({length:12},()=>dojo.arts[Math.floor(rng()*dojo.arts.length)].id);
        check(solo.rolls===expected.join(',') && solo.after===rng(),'unchanged solo draws and stream');
        const sequences=new Set();
        for(const half of [PLAYER_HALF,ENEMY_HALF]) for(let seat=0;seat<3;seat++){
          const a=opener(true,half,seat);
          check(a.after===solo.after,'one RNG step per roll');
          check(a.rolls===opener(true,half,seat).rolls,'reproducible seat rolls');
          sequences.add(a.rolls);
        }
        check(sequences.size===6,'separate rolls for each multiplayer seat');
      } finally { Object.assign(mp,saved); }
      return {count,sims};
    });
    if(errors.length)throw Error(errors.join('\n'));
    console.log('Double Ninja OK', report);
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
