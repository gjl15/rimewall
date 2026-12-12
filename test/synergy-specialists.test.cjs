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
  'const TOWERS = Object.fromEntries(races.map(r => [r.id, []]));' +
  'const REACTION_BY_PAIR = new Map(); const reactionPairKey = (a,b) => [a,b].sort().join("|");' +
  catalog + gate + '\nreturn { races, SYNERGY, synergyListFor, comboLocked };')();
const { races, SYNERGY, synergyListFor, comboLocked } = context;
assert.equal(races.length, 18);
assert.equal(SYNERGY.size, 612);
assert.equal(new Set([...SYNERGY.values()].map(d => d.name)).size, 612);
for (let i = 0; i < races.length; i++) {
  const a = races[i].id;
  const available = synergyListFor(a);
  assert.equal(available.length, 34);
  assert.equal(available.filter(({def}) => !comboLocked(def, {races:[a]})).length, 0);
  for (let j = 0; j < races.length; j++) {
    if (i === j) continue;
    const b = races[j].id;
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
console.log('PASS: 612 unique towers; 153 pairs; opposite roles, partner gating, stable IDs, Water Polo preserved.');
