// Run: node test/synergy-specialists.test.cjs
// Catalog and unlock regression; no browser simulation.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
function section(start, end) {
  const a = html.indexOf(start), b = html.indexOf(end, a);
  assert(a >= 0 && b > a, 'missing source section: ' + start);
  return html.slice(a, b);
}
const raceCode = section('const races = [', '];') + '];';
const catalog = section('const SYN_BASE =', '/* RALLY, cached');
const gate = section('function comboLocked(def, who)', '/* The weapons a placed tower');
const polo = section('const WATER_POLO =', 'function buildableListFor');
const context = new Function(raceCode + '\n' + polo + '\n' +
  'const TOWERS = Object.fromEntries(races.filter(r => !r.retired).map(r => [r.id, []]));' +
  'const elementInPlay = (id) => races.some((r) => r.id === id && !r.retired);' +
  'const REACTION_BY_PAIR = new Map(); const reactionPairKey = (a,b) => [a,b].sort().join("|");' +
  catalog + gate + '\nreturn { races, SYNERGY, synergyListFor, comboLocked };')();
const { races, SYNERGY, synergyListFor, comboLocked } = context;
// races keeps 21 entries (it is the wire order); Dark is retired into Twilight (2026-12-19), so 20 play.
// Kraken (2027-01-01) joined the combo system on 2027-01-02, so all 20 hold combo towers: 190 pairs, 760 towers.
assert.equal(races.length, 21);
const live = races.map((r, i) => ({ id:r.id, i, retired:!!r.retired, noCombos:!!r.noCombos })).filter(r => !r.retired && !r.noCombos);
assert.equal(live.length, 20);
assert.deepEqual(races.filter(r => r.retired).map(r => r.id), ['dark']);
assert.equal(synergyListFor('dark').length, 0);
assert.deepEqual(races.filter(r => r.noCombos).map(r => r.id), []);
assert.equal(synergyListFor('kraken').length, 38);
for (const { def } of synergyListFor('kraken')) { assert.equal(def.special, 'krakenslap'); assert(def.syn && def.reach >= 4 && /^\d+,\d+,\d+$/.test(def.tint)); }   // a Kraken-led combo is an arm
assert.equal(SYNERGY.size, 760);
assert.equal(new Set([...SYNERGY.values()].map(d => d.name)).size, 760);
for (const { id:a, i } of live) {
  const available = synergyListFor(a);
  assert.equal(available.length, 38);
  assert.equal(available.filter(({def}) => !comboLocked(def, {races:[a]})).length, 0);
  for (const { id:b, i:j } of races.map((r, j) => ({ id:r.id, i:j, retired:r.retired }))) {
    if (i === j) continue;
    if (races[j].retired || races[j].noCombos) { assert.equal(SYNERGY.get(a + '|' + (100+j)), undefined); assert.equal(SYNERGY.get(a + '|' + (200+j)), undefined); continue; }
    const primary = SYNERGY.get(a + '|' + (100+j));
    const alt = SYNERGY.get(a + '|' + (200+j));
    assert(primary && alt);
    assert.equal(primary.specialist, undefined);
    assert.equal(alt.specialist, true);
    assert.notEqual(primary.role, alt.role);
    for (const d of [primary,alt]) {
      assert.equal(d.lead,a);
      assert.equal(d.needs,b);
      assert.equal(d.partner,b);
      assert(d.dmg > 0 && d.cd > 0 && d.range > 0);
      assert(comboLocked(d,{races:[a]}));
      assert(!comboLocked(d,{races:[a,b]}));
    }
    assert.equal(available.filter(({def}) => !comboLocked(def,{races:[a,b]})).length,2);
    assert.equal(SYNERGY.get(a+'|'+(100+i)),undefined);
    assert.equal(SYNERGY.get(a+'|'+(200+i)),undefined);
  }
}
const sports = races.findIndex(r=>r.id==='sports'), water = races.findIndex(r=>r.id==='water');
assert.equal(SYNERGY.get('sports|'+(100+water)).name,'Water Polo');
assert.equal(SYNERGY.get('sports|'+(100+water)).special,'waterpolo');
assert.equal(SYNERGY.get('water|'+(100+sports)).name,'Wave Pool');
assert.equal(SYNERGY.get('sports|'+(200+water)).special,'synergy');
console.log('PASS: 760 unique towers; 190 pairs; Dark retired; opposite roles, partner gating, stable IDs, Water Polo preserved.');
