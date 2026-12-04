/* towershot.js <index.html> <outdir> <race> [frames] : film every tower of one element firing at a passing pack.
   One tower at a time beside the west band, levelled, a slowed pack walked past it; the board + effects
   canvases are read back and cropped to the tower. Writes <outdir>/<race>-<tier>-NN.png and prints how many
   projectiles/effects each tower put on screen. Assemble a contact sheet with ImageMagick montage. */
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const HTML=fs.readFileSync(process.argv[2],'utf8');const DIR=path.dirname(process.argv[2]);const OUT=process.argv[3]||'shots';const RACE=process.argv[4]||'wind';const NF=+(process.argv[5]||6);
(async()=>{const b=await chromium.launch({headless:true,args:['--no-sandbox']});fs.mkdirSync(OUT,{recursive:true});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.route('https://rimewall.local/**',r=>{const f=new URL(r.request().url()).pathname.slice(1);if(f&&f!=='index.html'&&fs.existsSync(path.join(DIR,f)))return r.fulfill({status:200,body:fs.readFileSync(path.join(DIR,f))});r.fulfill({status:200,contentType:'text/html; charset=utf-8',body:HTML});});
await p.route('https://fonts.googleapis.com/**',r=>r.fulfill({status:200,contentType:'text/css',body:''}));
await p.goto('https://rimewall.local/index.html');await p.waitForTimeout(900);await p.click('#start-button');await p.waitForTimeout(300);
await p.evaluate(()=>{soloRules=false;document.getElementById('mode-select').value='survival';pendingSeed=9;});await p.click('#lb-ready').catch(()=>{});await p.waitForTimeout(1500);
const n=await p.evaluate(r=>{document.querySelectorAll('.coach-card').forEach(c=>c.remove());battlePaused=true;SFX.play=()=>{};return TOWERS[r].length;},RACE);
const out=[];
for(let tier=0;tier<n;tier++){
  const info=await p.evaluate(({RACE,tier})=>{
    for(const t of [...towers.values()])removeTower(t.key);creeps.length=0;projectiles.length=0;effects.length=0;
    waveClock=1e9;pendingSpawns.length=0;player.lives=1e6;
    const R=S_MID_R,C0=7;let t=null;
    for(const [dr,dc] of [[-3,4],[-3,3],[-3,5],[3,4],[-2,4],[-1,4]]){const r=R+dr,c=C0+dc;if(isBuildableCell(r,c,PLAYER_HALF)){t=makeTower(r,c,RACE,tier,'player');addTower(t);t.buildUntil=-1;t.level=MAX_LEVEL;break;}}
    towersVersion++;redrawBoard&&redrawBoard();
    for(let i=0;i<5;i++)spawnSend({...SENDS[3],hp:1e7,aClass:'medium'},PLAYER_HALF,'west');
    const pack=creeps.slice();pack.forEach((c,i)=>{c.x=C0+3.5-i*.9;c.y=R+.5;c.cpIndex=2;c.path=null;c.spd=.55;c.shield=0;c.shieldMax=0;c.hp=c.maxHp=1e9;c.state='walk';});
    for(let s=0;s<20;s++)simulate(1/30);
    return {name:TOWERS[RACE][tier].name,special:TOWERS[RACE][tier].special,placed:!!t};},{RACE,tier});
  let shots=0,fxs=0,k=0;
  for(let step=0;step<60&&k<NF;step++){
    const r=await p.evaluate((grab)=>{simulate(1/30);const np=projectiles.length,ne=effects.filter(e=>e.kind!=='num').length;
      if(!grab)return {np,ne};renderFrame();
      const bc=document.getElementById('board-canvas'),fc=document.getElementById('fx-canvas');
      const kf=fc.width/BOARD_W,kb=bc.width/BOARD_W;const y0=(S_MID_R-4.5)*CELL,x0=6*CELL,w=9*CELL,h=6*CELL;
      const o=document.createElement('canvas');o.width=w*3;o.height=h*3;const g=o.getContext('2d');g.imageSmoothingQuality='high';
      g.drawImage(bc,x0*kb,y0*kb,w*kb,h*kb,0,0,o.width,o.height);g.drawImage(fc,x0*kf,y0*kf,w*kf,h*kf,0,0,o.width,o.height);
      return {np,ne,png:(np||ne)?o.toDataURL('image/png'):null};},step%2===1);
    shots=Math.max(shots,r.np);fxs=Math.max(fxs,r.ne);
    if(r.png){fs.writeFileSync(path.join(OUT,`${RACE}-${tier}-${String(k++).padStart(2,'0')}.png`),Buffer.from(r.png.split(',')[1],'base64'));}
  }
  out.push({tier,...info,shots,fxs,frames:k});
}
console.log(JSON.stringify({race:RACE,out,errs}));await b.close();})();
