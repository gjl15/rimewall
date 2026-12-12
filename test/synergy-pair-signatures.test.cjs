// Run: node test/synergy-pair-signatures.test.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
function cut(a,b){const i=html.indexOf(a),j=html.indexOf(b,i);assert(i>=0&&j>i);return html.slice(i,j);}
const rules=new Function(cut('const SYN_PAIR_RULES =','const SYNERGY = new Map();')+'return SYN_PAIR_RULES;')();
const state=`let simTime=10; const TRAIT={frostFreezeImmune:3.5}; const neighbors=[]; const synNear=(x,y,r,h,skip,groundOnly)=>neighbors.filter(c=>c.hp>0&&c.half===h&&!skip.has(c)&&(!groundOnly||!c.air)&&Math.hypot(c.x-x,c.y-y)<=r); const synShove=(c,n)=>{c.pushed=n}; const waterMistMark=(c,t)=>{c.misted=true}; const waterTrail=new Map(); const idx=(r,c)=>r*100+c; const waterTerrain=(r,c,h)=>r>=0&&c>=0; const waterPuddleCell=(r,c,h)=>r===2; const waterMistActive=c=>!!c.misted; const windTunnel=(t,c)=>c.tunnel?[1]:[]; const synControlled=c=>!!c.controlled; const synSlow=(c,p,d)=>{c.slowPct=p;c.slowUntil=simTime+d}; const tryStasis=(c,u)=>{if(c.holdGate>simTime)return false;c.stasisUntil=u;c.holdGate=u+1;return true;}; const tryHold=(c,u)=>{if(c.boss||c.holdGate>simTime)return false;c.stunUntil=u;c.holdGate=u+1;return true;};`;
const {synPairCondition:cond,synPairControl:control,waterTrail,neighbors,setTime}=new Function(state+cut('function synPairCondition(','/* One synergy hit on a list of creeps:')+'return {synPairCondition,synPairControl,waterTrail,neighbors,setTime:t=>simTime=t};')();
const base={hp:75,maxHp:100,x:3,y:4,half:0,marks:{}};
const examples={electric:{marks:{electricity:12}},wet:{marks:{water:12}},burn:{marks:{fire:12}},tunnelBurn:{marks:{fire:12},tunnel:true},wind:{windSlows:[{until:11}]},chilled:{frostUntil:12},frozen:{frozenUntil:12},stone:{marks:{stone:12}},gravity:{marks:{gravity:12}},controlled:{controlled:true},healthy:{},wounded:{hp:40},darkHealthy:{marks:{dark:12}},lightWounded:{hp:40,marks:{light:12}}};
Object.assign(examples,{marked:{},wetFrozen:{marks:{water:12},frozenUntil:12},wetWind:{marks:{water:12,wind:12}},wetAir:{marks:{water:12},air:true},poisoned:{venom:10,venomUntil:12},wetPoison:{marks:{water:12,poison:12}},earth:{marks:{earth:12}},armoredWet:{marks:{water:12},armor:5},electricAir:{marks:{electricity:12},air:true},shielded:{shield:10},electricArmor:{marks:{electricity:12},armor:5},earthArmor:{marks:{earth:12},armor:5},ninjaWounded:{marks:{ninja:12},hp:40},exposed:{exposedUntil:12},gemShield:{marks:{gem:12},shield:10}});
Object.assign(examples,{gravityControlled:{marks:{gravity:12},controlled:true},gravityAir:{marks:{gravity:12},air:true},burnFrozen:{marks:{fire:12},frozenUntil:12},electricFrozen:{marks:{electricity:12},frozenUntil:12},stoneArmor:{marks:{stone:12},armor:5},poisonFrozen:{marks:{poison:12},frozenUntil:12},electricShield:{marks:{electricity:12},shield:10},burnArmor:{marks:{fire:12},armor:5},burnWounded:{marks:{fire:12},hp:40},ninjaAir:{marks:{ninja:12},air:true},poisonAir:{marks:{poison:12},air:true},lightHealthy:{marks:{light:12}},electricHealthy:{marks:{electricity:12}},darkWounded:{marks:{dark:12},hp:40},poisonWounded:{marks:{poison:12},hp:40},sportWet:{marks:{sports:12,water:12}}});
const qualifiers={armored:{armor:5},air:{air:true},shielded:{shield:10},wounded:{hp:40},exposed:{exposedUntil:12},frozen:{frozenUntil:12},wet:{misted:true},controlled:{controlled:true},healthy:{hp:75},shredded:{bulwarkArmorShredUntil:12,bulwarkArmorShredPct:.15},mortal:{synMortalUntil:12,synMortalPct:.5},dazzled:{synRadiantUntil:12},precision:{synPrecisionUntil:12},momentum:{},focus:{id:41},chilled:{frostUntil:12}};
assert.equal(Object.keys(rules).length,544);
for(const [key,r] of Object.entries(rules)){
  setTime(10); waterTrail.clear(); const c={...base,...examples[r.when]},t={r:3,c:0}; if(r.when==='marked') c.marks={[r.mark]:12}; if(r.when==='pairMarked'){Object.assign(c,qualifiers[r.qualifier]);c.marks={[r.mark]:12};assert.equal(cond({...base,...(r.qualifier==='healthy'?{hp:40}:{}),marks:{[r.mark]:12}},t,r),.5,key+' half bonus');assert.equal(cond({...c,marks:{[r.mark]:9}},t,r),0,key+' expired mark'); if(r.qualifier==='momentum')t.synStreak=3; if(r.qualifier==='focus'){t.synFocusId=c.id;t.synFocus=3;}}
  if(r.healthBand==='wounded') c.hp=40; if(r.healthBand==='healthy') c.hp=75;
  assert.equal(cond(c,t,r),1,key);
  if(r.healthBand) assert.equal(cond({...c,hp:r.healthBand==='wounded'?75:40},t,r),0,key+' health gate');
  if(r.action){
    assert(control(c,t,r,1),key);
    assert(!control(c,t,r,1),'cooldown '+key);
    if(r.action==='hold'){
      assert(!control({...c,boss:true},{},r,1));
      assert.equal(control({...c,air:true,holdGate:0},{},r,1),!!r.airAllowed);
      assert(!control({...c,holdGate:11},{},r,1));
    }
    if(r.action==='puddle') assert.equal(waterTrail.get(403),10+r.duration);
    if(r.action==='freeze'){
      assert.equal(c.frozenUntil,10+r.duration);
      const immune={...base,freezeImmuneUntil:15}; assert(control(immune,{},r,1)); assert.equal(immune.slowPct,50); assert.equal(immune.frozenUntil,undefined);
      const boss={...base,boss:true}; assert(control(boss,{},r,1)); assert.equal(boss.slowPct,50);
      assert(!control({...base,air:true},{},r,1));
    }
    if(r.action==='shove'){assert.equal(c.pushed,r.cells); assert(!control(c,{},r,1)); assert(!control({...base,boss:true},{},r,1)); assert(!control({...base,air:true},{},r,1));}
    if(r.action==='mist') assert(c.misted);
    if(r.action==='stasis'){
      assert.equal(c.stasisUntil,10+r.duration);
      assert(!control({...base,boss:true},{},r,1));
      assert(!control({...base,holdGate:11},{},r,1));
      assert(!control({...base,freezeImmuneUntil:14,frozenUntil:11},{},r,1));
      assert.equal(control({...base,air:true},{},r,1),!!r.airAllowed);
    }
    if(r.action==='holdArea') assert.equal(c.stunUntil,10+r.duration);
    if(r.action==='shredArea') assert.equal(c.bulwarkArmorShredPct,r.pct);
    if(r.action==='exposeArea') assert.equal(c.exposedPct,r.pct);
    if(r.action==='fracture'){
      assert.equal(c.slowPct,r.slowPct); assert.equal(c.bulwarkArmorShredPct,r.pct);
      const strong={...base,bulwarkArmorShredPct:.5,bulwarkArmorShredUntil:11};
      assert(control(strong,{},r,1));assert.equal(strong.bulwarkArmorShredPct,.5);assert.equal(strong.bulwarkArmorShredUntil,11);
      assert(!control({...base,air:true},{},r,1));
    }
    if(r.action==='stagger'){
      assert.equal(c.stunUntil,10+r.duration);
      const boss={...base,boss:true};assert(control(boss,{},r,1));assert.equal(boss.slowPct,r.pct);assert.equal(boss.stunUntil,undefined);
      const immune={...base,holdGate:12};assert(control(immune,{},r,1));assert.equal(immune.slowPct,r.pct);assert.equal(immune.stunUntil,undefined);
      assert(!control({...base,air:true},{},r,1));
    }
    if(r.action==='faultLine') assert.equal(c.slowPct,r.pct);
    if(r.action==='precision'){
      assert.equal(c.exposedPct,r.pct);assert.equal(c.synPrecisionUntil,10+r.duration);
      const strong={...base,exposedPct:.5,exposedUntil:11};
      assert(control(strong,{},r,1));assert.equal(strong.exposedPct,.5);assert.equal(strong.exposedUntil,11);
    }
    if(r.action==='hamstring'){
      assert.equal(c.slowPct,r.pct);assert.equal(c.stunUntil,undefined);
      const wounded={...base,hp:40};assert(control(wounded,{},r,1));assert.equal(wounded.stunUntil,10+r.hold);
      const boss={...base,hp:40,boss:true};assert(control(boss,{},r,1));assert.equal(boss.stunUntil,undefined);
      const immune={...base,hp:40,holdGate:12};assert(control(immune,{},r,1));assert.equal(immune.stunUntil,undefined);
      const crossed={...base,hp:40};assert(control(crossed,{},r,1,false));assert.equal(crossed.stunUntil,undefined);
      assert(!control({...base,air:true},{},r,1));
    }
    if(r.action==='rebound'){
      assert.equal(c.slowPct,r.pct);assert.equal(c.pushed,r.cells);
      const immune={...base,synPairShoveUntil:12};assert(control(immune,{},r,1));assert.equal(immune.pushed,undefined);assert.equal(immune.slowPct,r.pct);
      const boss={...base,boss:true};assert(control(boss,{},r,1));assert.equal(boss.pushed,undefined);
      assert(!control({...base,air:true},{},r,1));
    }
    if(r.action==='radiantSeal'){
      assert.equal(c.slowPct,r.slowPct); assert.equal(c.exposedPct,r.pct); assert.equal(c.synRadiantUntil,10+r.duration);
      const strong={...base,exposedPct:.4,exposedUntil:11};
      assert(control(strong,{},r,1));assert.equal(strong.exposedPct,.4);assert.equal(strong.exposedUntil,11);
      assert(control({...base,air:true},{},r,1));
    }
    if(r.action==='mortal'){
      assert.equal(c.synMortalPct,r.pct); assert.equal(c.synMortalUntil,10+r.duration);
      const strong={...base,synMortalPct:.5,synMortalUntil:11};
      assert(control(strong,{}, {...r,pct:.25},1));assert.equal(strong.synMortalPct,.5);assert.equal(strong.synMortalUntil,11);
      assert.equal(c.hp,r.healthBand==='wounded'?40:75);
    }
  }
}
assert.equal(cond({...base,marks:{fire:12}},{},{when:'tunnelBurn'}),.5);
assert.equal(cond({...base,frostUntil:12},{},{when:'frozen'}),.5);
assert.equal(cond({...base,y:2},{},{when:'wet'}),1);
assert.equal(cond({...base,y:2,air:true},{},{when:'wet'}),0);
assert.equal(cond({...base,marks:{water:9}},{},{when:'wet'}),0);
assert.equal(cond({...base,marks:{wind:9}},{},{when:'wind'}),0);
assert.equal(cond({...base,marks:{water:12,ice:12}},{},{when:'wetFrozen'}),.5);
assert.equal(cond({...base,marks:{water:12}},{},{when:'wetAir'}),.5);
assert.equal(cond({...base,marks:{water:12}},{},{when:'wetPoison'}),.5);
assert.equal(cond({...base,marks:{electricity:12}},{},{when:'electricArmor'}),.5);
assert.equal(cond({...base,marks:{gem:12}},{},{when:'gemShield'}),.5);
assert.equal(cond({...base,marks:{gem:9}},{},{when:'marked',mark:'gem'}),0);
neighbors.push(...Array.from({length:6},()=>({...base,x:3.5})),{...base,x:3.5,air:true},{...base,x:3.5,half:1},{...base,x:9});
const center={...base}; assert(control(center,{}, {action:'slowArea',pct:40,duration:2,radius:1.5,max:3},1));
assert.equal(neighbors.filter(c=>c.slowPct===40).length,3);
assert.equal(neighbors[6].slowPct,undefined); assert.equal(neighbors[7].slowPct,undefined); assert.equal(neighbors[8].slowPct,undefined);
assert.equal(cond({...base,marks:{gravity:12}},{},{when:'gravityControlled'}),.5);
assert.equal(cond({...base,marks:{fire:12,ice:12}},{},{when:'burnFrozen'}),.5);
assert.equal(cond({...base,marks:{electricity:12}},{},{when:'electricShield'}),.5);
assert.equal(cond({...base,marks:{sports:12}},{},{when:'sportWet'}),.5);
assert.equal(cond({...base,marks:{dark:12}},{},{when:'darkWounded'}),0);
const polo=rules['sports>water:damage'];
assert.equal(polo.bonus,.15);
assert.equal(cond({...base,marks:{water:12}},{},polo),1);
assert.equal(cond(base,{},polo),0);
assert(html.includes("stats.pairRule.bonus * synPairCondition(target,tower,stats.pairRule)"),'Water Polo resolver wiring');
neighbors.length=0;
neighbors.push(...Array.from({length:5},()=>({...base,x:3.5})),{...base,x:3.5,half:1},{...base,x:3.5,air:true});
const anchor={...base};
assert(control(anchor,{}, {action:'holdArea',duration:.35,radius:1.3,max:2},1));
assert.equal(neighbors.filter(c=>c.stunUntil>10).length,2);
assert.equal(neighbors[5].stunUntil,undefined); assert.equal(neighbors[6].stunUntil,undefined);
const stronger={...base,exposedPct:.25,exposedUntil:11};
assert(control(stronger,{}, {action:'exposeArea',pct:.12,duration:3,radius:1.3,max:2},1));
assert.equal(stronger.exposedPct,.25);assert.equal(stronger.exposedUntil,11);
assert.equal(neighbors.filter(c=>c.exposedPct===.12).length,2);
neighbors.length=0;
const origin={...base,x:3.5,y:4.5};
neighbors.push(...Array.from({length:4},(_,i)=>({...base,x:4+i*.5,y:4.5})),{...base,x:2.5,y:4.5},{...base,x:4.5,y:5.5},{...base,x:4.5,y:4.5,air:true},{...base,x:4.5,y:4.5,half:1});
assert(control(origin,{r:4,c:0},{action:'faultLine',pct:45,duration:2,reach:3,max:3},1));
assert.equal(neighbors.filter(c=>c.slowPct===45).length,3);
for(let i=4;i<neighbors.length;i++)assert.equal(neighbors[i].slowPct,undefined);
assert.equal(cond({...base,marks:{stone:12},bulwarkArmorShredPct:.2,bulwarkArmorShredUntil:9},{},{when:'pairMarked',mark:'stone',qualifier:'shredded'}),.5);
const healing=new Function('const simTime=10;'+cut('function synHealingMult(','function rosterHealingPaused(')+'return synHealingMult;')();
assert.equal(healing({synMortalPct:.5,synMortalUntil:11}),.5);
assert.equal(healing({synMortalPct:.9,synMortalUntil:11}),.5);
assert.equal(healing({synMortalPct:.5,synMortalUntil:9}),1);
assert.equal(healing({}),1);
for(const wiring of ['healing * dt * synHealingMult(creep)','creep.regen * dt * synHealingMult(creep,now)','.008 * dt * synHealingMult(o,now)','TRAIT.deathHealPct * synHealingMult(other)']) assert(html.includes(wiring),wiring);
neighbors.length=0;
neighbors.push(...Array.from({length:5},()=>({...base,x:3.5})),{...base,x:3.5,half:1},{...base,x:3.5,air:true});
assert(control({...base},{},{action:'rebound',pct:35,duration:2,radius:1.5,max:2,cells:.6},1));
assert.equal(neighbors.filter(c=>c.slowPct===35).length,2);
assert.equal(neighbors[5].slowPct,undefined);assert.equal(neighbors[6].slowPct,undefined);
assert.equal(cond({...base,id:42,marks:{ice:12}},{synFocusId:41,synFocus:5},{when:'pairMarked',mark:'ice',qualifier:'focus'}),.5);
assert.equal(cond({...base,marks:{ice:12}},{synStreak:2},{when:'pairMarked',mark:'ice',qualifier:'momentum'}),.5);
assert(html.includes('new Set(projectile.synSeen||[])'),'bounce retarget excludes previous hits');
assert(html.includes('synPairControl(c,tower,pairRule,pairStrength,preWounded)'),'pre-hit health wiring');
assert(html.includes("pairRule?.action==='rebound' && (c.synPairShoveUntil||0)>simTime"),'native pushback guard');
console.log('PASS: 544 signatures; precision, hamstring, rebound, focus, momentum, bounded effects and immunity (mocked engine); resolver wiring.');
