// Run: node test/synergy-pair-signatures.test.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
function cut(a,b){const i=html.indexOf(a),j=html.indexOf(b,i);assert(i>=0&&j>i);return html.slice(i,j);}
const rules=new Function(cut('const SYN_PAIR_RULES =','const SYNERGY = new Map();')+'return SYN_PAIR_RULES;')();
const state=`let simTime=10; const waterTrail=new Map(); const idx=(r,c)=>r*100+c; const waterTerrain=(r,c,h)=>r>=0&&c>=0; const waterPuddleCell=(r,c,h)=>r===2; const waterMistActive=c=>!!c.misted; const windTunnel=(t,c)=>c.tunnel?[1]:[]; const synControlled=c=>!!c.controlled; const synSlow=(c,p,d)=>{c.slowPct=p;c.slowUntil=simTime+d}; const tryHold=(c,u)=>{if(c.boss||c.holdGate>simTime)return false;c.stunUntil=u;c.holdGate=u+1;return true;};`;
const {synPairCondition:cond,synPairControl:control,waterTrail,setTime}=new Function(state+cut('function synPairCondition(','/* One synergy hit on a list of creeps:')+'return {synPairCondition,synPairControl,waterTrail,setTime:t=>simTime=t};')();
const base={hp:75,maxHp:100,x:3,y:4,half:0,marks:{}};
const examples={electric:{marks:{electricity:12}},wet:{marks:{water:12}},burn:{marks:{fire:12}},tunnelBurn:{marks:{fire:12},tunnel:true},wind:{windSlows:[{until:11}]},chilled:{frostUntil:12},frozen:{frozenUntil:12},stone:{marks:{stone:12}},gravity:{marks:{gravity:12}},controlled:{controlled:true},healthy:{},wounded:{hp:40},darkHealthy:{marks:{dark:12}},lightWounded:{hp:40,marks:{light:12}}};
assert.equal(Object.keys(rules).length,20);
for(const [key,r] of Object.entries(rules)){
  setTime(10); const c={...base,...examples[r.when]},t={};
  assert.equal(cond(c,t,r),1,key);
  if(r.action){
    assert(control(c,t,r,1),key);
    assert(!control(c,t,r,1),'cooldown '+key);
    if(r.action==='hold'){
      assert(!control({...c,boss:true},{},r,1));
      assert(!control({...c,air:true},{},r,1));
      assert(!control({...c,holdGate:11},{},r,1));
    }
    if(r.action==='puddle') assert.equal(waterTrail.get(403),12.5);
  }
}
assert.equal(cond({...base,marks:{fire:12}},{},{when:'tunnelBurn'}),.5);
assert.equal(cond({...base,frostUntil:12},{},{when:'frozen'}),.5);
assert.equal(cond({...base,y:2},{},{when:'wet'}),1);
assert.equal(cond({...base,y:2,air:true},{},{when:'wet'}),0);
assert.equal(cond({...base,marks:{water:9}},{},{when:'wet'}),0);
assert.equal(cond({...base,marks:{wind:9}},{},{when:'wind'}),0);
console.log('PASS: 20 pair signatures; conditional bonuses, control cooldown and immunity guards (mocked engine).');
