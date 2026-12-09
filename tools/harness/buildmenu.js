// node tools/harness/buildmenu.js test/index.html [race] [shotprefix] : the build menu on a phone: tap selects, hold / F2 opens the stats card, it stays until closed
const fs=require('fs');const {chromium}=require('playwright');const HTML=fs.readFileSync(process.argv[2],'utf8');const RACE=process.argv[3]||'water';const OUT=process.argv[4]||'bm';
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2})).newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.route('https://rimewall.local/**',r=>r.fulfill({status:200,contentType:'text/html; charset=utf-8',body:HTML}));
await p.goto('https://rimewall.local/index.html');await p.waitForTimeout(700);await p.click('#start-button');await p.waitForTimeout(300);
await p.evaluate(()=>{soloRules=false;document.getElementById('mode-select').value='skirmish';pendingSeed=5;});await p.click('#lb-ready').catch(()=>{});await p.waitForTimeout(1500);
await p.evaluate(r=>{document.querySelectorAll('.coach-card,.toast').forEach(c=>c.remove());battlePaused=true;player.races=[r];buildRaceIdx=0;player.gold=400;renderTowerList();},RACE);
await p.click('[data-mobile-panel="build"]');await p.waitForTimeout(400);
await p.evaluate(()=>document.querySelectorAll('.coach-card,.toast').forEach(c=>c.remove()));
await p.screenshot({path:OUT+'-build.png'});
const o={};
o.cards=await p.evaluate(()=>[...document.querySelectorAll('#tower-list [data-tower]')].map(e=>{const r=e.getBoundingClientRect();return e.innerText.replace(/\s+/g,' ')+' @'+Math.round(r.x)+','+Math.round(r.y)+' '+Math.round(r.width)+'x'+Math.round(r.height)+(e.querySelector('img')?' img':'');}));
// tap the third card
const c3=await p.$('#tower-list [data-tower="2"]');await c3.tap();await p.waitForTimeout(250);
o.afterTap={tier:await p.evaluate(()=>selectedTowerTier),info:await p.evaluate(()=>!document.getElementById('tower-info')||document.getElementById('tower-info').classList.contains('hidden'))};
// hold the fifth card
const c5=(await p.$('#tower-list [data-tower="4"]'))||(await p.$('#tower-list [data-tower="1"]'));const bb=await c5.boundingBox();
await p.mouse.move(bb.x+bb.width/2,bb.y+bb.height/2);await p.mouse.down();await p.waitForTimeout(700);await p.mouse.up();await p.waitForTimeout(250);
o.afterHold={tier:await p.evaluate(()=>selectedTowerTier),open:await p.evaluate(()=>!document.getElementById('tower-info').classList.contains('hidden')),text:await p.evaluate(()=>document.getElementById('tower-info').innerText.replace(/\s+/g,' ').slice(0,300))};
await p.screenshot({path:OUT+'-hold.png'});
await p.waitForTimeout(3500);o.stillOpen=await p.evaluate(()=>!document.getElementById('tower-info').classList.contains('hidden'));
await p.click('[data-ti-close]');await p.waitForTimeout(200);o.closed=await p.evaluate(()=>document.getElementById('tower-info').classList.contains('hidden'));
// F2
await p.focus('#tower-list [data-tower="1"]');await p.keyboard.press('F2');await p.waitForTimeout(200);o.f2=await p.evaluate(()=>document.getElementById('tower-info').innerText.split('\n')[0]);
await p.keyboard.press('Escape');o.esc=await p.evaluate(()=>document.getElementById('tower-info').classList.contains('hidden'));
// place from the menu still works
o.place=await p.evaluate(()=>{const c=mazeOrderSouth().find(c=>isBuildableCell(c.r,c.c,PLAYER_HALF));const g=player.gold;buildAt(c);return g-player.gold;});
console.log(JSON.stringify({o,errs},null,1));await b.close();})();
