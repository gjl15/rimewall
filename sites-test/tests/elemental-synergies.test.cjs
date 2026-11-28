const {test} = require('node:test');
const assert = require('node:assert/strict');
const {boot} = require('../audit/runtime.cjs');

function scenario(source) {
  return boot().value(`(() => {
    rng=()=>1;
    const t={};
    for (const race of ELEMENTAL_BUILDERS) t[race]=testTower(race,TOWERS[race][0].name);
    const {r,c}=t.wind;
    const mob=testCreep(c-.5,r+.5);
    const rear=testCreep(c-1.5,r+.5);
    const flank=testCreep(c-.5,r+1.5);
    const route=[{r:r-2,c:c-3},{r:r-2,c:c-2},{r:r-1,c:c-2},{r,c:c-2},{r,c:c-1}];
    const hit=(race,target=mob)=>testHit(t[race],target);
    const chill=()=>hit('ice');
    const freeze=()=>{for(let i=0;i<12;i++) hit('ice');};
    const burn=()=>{hit('fire');hit('fire');};
    const tunnel=()=>{
      windRouteVersion=towersVersion;
      windRoutes.set(mob.half+':'+mob.side,route);
      towers.set(idx(r-1,c-1),makeTower(r-1,c-1,'ice',0,'player'));
      hit('wind');
    };
    const tremor=()=>{
      t.earth.earthStyle='tremor';hit('earth');
      updateProjectile(projectiles.pop(),.6);
    };
    const tick=()=>{simTime+=.26;tickElementFields();};
    const cues=name=>effects.filter(effect=>effect.text===name).length;
    ${source}
  })()`);
}

const reactions = [
  ['Thermal Shock', "chill();hit('fire');"],
  ['Combustion', "hit('poison');hit('fire');"],
  ['Plasma', "burn();hit('electricity');"],
  ['Firestorm', "tunnel();hit('fire');"],
  ['Lava Fissure', "t.earth.earthStyle='fault';hit('earth');hit('fire');"],
  ['Molten Shrapnel', "burn();hit('stone');"],
  ['Solar Core', "burn();hit('gravity');tick();"],
  ['Cold Venom', "chill();hit('poison');"],
  ['Conduction', "chill();hit('electricity');"],
  ['Shatterstorm', "freeze();hit('wind');"],
  ['Permafrost', "chill();tremor();"],
  ['Brittle Armor', "chill();hit('stone');"],
  ['Absolute Zero', "chill();hit('gravity');tick();"],
  ['Venom Surge', "hit('poison');hit('electricity');"],
  ['Toxic Current', "tunnel();hit('poison');hit('wind');"],
  ['Toxic Soil', "hit('poison');hit('earth');"],
  ['Corrosion', "hit('poison');hit('stone');"],
  ['Concentrated Venom', "hit('poison');hit('gravity');tick();"],
  ['Thunderstorm', "tunnel();hit('electricity');"],
  ['Fault Current', "t.earth.earthStyle='fault';hit('earth');hit('electricity');"],
  ['Charged Impact', "hit('electricity');hit('stone');"],
  ['Arc Well', "hit('gravity');hit('electricity');"],
  ['Dust Storm', "tunnel();hit('earth');"],
  ['Shrapnel Gale', "tunnel();hit('stone');"],
  ['Cyclone', "tunnel();hit('gravity');tick();"],
  ['Fault Breaker', "hit('earth');hit('stone');"],
  ['Seismic Collapse', "hit('gravity');tremor();"],
  ['Meteor Impact', "hit('gravity');hit('stone');"],
];
for (const [name,setup] of reactions) {
  test(name+' triggers through the elemental attacks',()=>{
    assert.ok(scenario(setup+'return cues('+JSON.stringify(name)+');')>0);
  });
}

test('Shatterstorm deals area damage once, keeps freeze immunity, and leaves a slow after thaw',()=>{
  assert.deepEqual(scenario(`
    freeze();
    const freezeEnd=mob.frozenUntil,immune=mob.freezeImmuneUntil,before=flank.hp;
    hit('wind');hit('wind');hit('wind');
    const damage=flank.hp<before;
    const credited=t.wind.landedHits;
    simTime=freezeEnd+.1;
    hit('ice');hit('wind');
    return [damage,cues('Shatterstorm'),mob.freezeImmuneUntil===immune,mob.frostStacks,
      mob.windSlows.some(s=>s.pct===35&&s.until>simTime),credited];
  `),[true,1,true,0,true,6]);
});

test('Firestorm follows the tunnel and burns only occupants, whichever element hits first',()=>{
  for (const setup of ["tunnel();hit('fire');","hit('fire');tunnel();"]) {
    assert.deepEqual(scenario(setup+`
      const before=rear.hp,outside=flank.hp;
      tick();
      const burned=rear.hp<before;
      const after=rear.hp;
      rear.x=flank.x;rear.y=flank.y;
      tick();
      return [burned,rear.hp===after,flank.hp===outside,cues('Firestorm')];
    `),[true,true,true,1]);
  }
});

test('synergies require both native elements and ownership by the same seat',()=>{
  assert.deepEqual(scenario(`
    chill();
    t.fire.mapSeatKey='other-seat';
    hit('fire');
    const mixed=cues('Thermal Shock');
    t.fire.mapSeatKey=null;
    const tech=testTower('tech',TOWERS.tech[0].name);tech.bolt='fire';
    testHit(tech,mob);
    const imbued=cues('Thermal Shock');
    hit('fire');
    return [mixed,imbued,cues('Thermal Shock')];
  `),[0,0,1]);
});

test('Gravity cannot reset the cooldown or refreeze a thawed immune mob',()=>{
  assert.deepEqual(scenario(`
    freeze();
    const until=mob.freezeImmuneUntil,end=mob.frozenUntil;
    simTime=end+.1;hit('ice');hit('gravity');tick();
    return [mob.frozenUntil===end,mob.freezeImmuneUntil===until,mob.frostStacks,mob.frostPct];
  `),[true,true,0,40]);
});
