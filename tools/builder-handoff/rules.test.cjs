'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  waveHit, earthquake, aftershocks, sandGrace, canTakeOff,
  connectedWood, territoryCredit, growth, rootDamage,
  bleed, extract, forge,
} = require('./rules.cjs');

test('Earth / pulse covers 13 cells with three falloff bands', () => {
  const factors = [];
  for (let r = -3; r <= 3; r++) {
    for (let c = -3; c <= 3; c++) {
      const hit = waveHit(r, c, 'ground');
      if (hit) factors.push(hit.damage);
    }
  }
  assert.deepEqual(factors.sort((a, b) => b - a),
    [1.5, 1, 1, 1, 1, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]);
  assert.equal(waveHit(1, 1, 'ground').push, 0.5);
  assert.equal(waveHit(0, 2, 'ground').damage, 0.5);
  assert.equal(waveHit(-1, 2, 'ground'), null);
});

test('Earth / flight at impact controls immunity, damage, shove and stun', () => {
  assert.equal(waveHit(0, 0, 'flying'), null);
  assert.equal(waveHit(0, 0, 'ground').damage, 1.5);
  assert.deepEqual(waveHit(0, 0, 'groundedFlier'), {
    damage: 4.5, push: 2, slowPct: 45, slowSeconds: 3, knockdown: 1, collisionStun: 2,
  });
  assert.equal(waveHit(1, 1, 'groundedFlier').damage, 1.5);
});

const crack = (tower, degrees, arrives = 0, expires = 6) => ({ tower, degrees, arrives, expires });
const axes = [crack('A', 0), crack('B', 45), crack('C', 90), crack('D', 135)];

test('Earth / three axes produce one standard quake, four produce a major', () => {
  assert.equal(earthquake(axes.slice(0, 2), 1), null);
  assert.equal(earthquake(axes.slice(1), 1), 'standard');
  assert.equal(earthquake(axes, 1), 'major');
  assert.equal(earthquake([...axes].reverse(), 1), 'major');
  assert.equal(earthquake([axes[0], axes[1], crack('C', 180)], 1), null);
  assert.equal(earthquake([axes[0], axes[1], crack('C', 30)], 1), null);
});

test('Earth / a distinct tower must supply each selected axis', () => {
  // Three tower IDs and three axes, but only A can supply both diagonals.
  const conflict = [crack('A', 45), crack('A', 135), crack('B', 0), crack('C', 180)];
  assert.equal(earthquake(conflict, 1), null);
  assert.equal(earthquake([...conflict, crack('B', 45)], 1), 'standard');
  assert.equal(earthquake([...axes, crack('A', 90), crack('C', 45)], 1), 'major');
});

test('Earth / ignore future and expired crossings and respect cooldown', () => {
  const lines = [axes[0], axes[1], crack('C', 90, 1, 5)];
  assert.equal(earthquake(lines, 0.99), null);
  assert.equal(earthquake(lines, 1), 'standard');
  assert.equal(earthquake(lines, 4, 5), null);
  assert.equal(earthquake(lines, 5), null);
  assert.equal(earthquake(axes, 5, 5), 'major');
});

test('Earth / aftershocks use the local hit and cannot chain', () => {
  assert.deepEqual(aftershocks('standard', 100), [{ delay: 1, damage: 25, radius: 1 }]);
  assert.deepEqual(aftershocks('major', 200), [
    { delay: 1, damage: 50, radius: 2 }, { delay: 2, damage: 50, radius: 2 },
  ]);
  assert.deepEqual(aftershocks('eruption', 100).map(p => p.damage), [20, 20]);
  assert.deepEqual(aftershocks('vent', 40).map(p => p.damage), [8, 8]);
  assert.deepEqual(aftershocks('aftershock', 20), []);
});

test('Earth / Quicksand uses highest stage once, then respects both grounding sources', () => {
  assert.deepEqual([0, 0.99, 1, 2, 3, 5].map(s => sandGrace(s)), [0.5, 0.5, 1, 2, 3, 3]);
  const mob = { groundedFlier: true, inSand: true, cellsLeft: 0, timedUntil: 4, graceUntil: 0 };
  assert.equal(canTakeOff(mob, 6), false);
  mob.inSand = false;
  mob.graceUntil = 6 + sandGrace(3, true);
  assert.equal(mob.graceUntil, 11);
  assert.equal(canTakeOff(mob, 10.99), false);
  assert.equal(canTakeOff(mob, 11), true);
  assert.equal(canTakeOff({ ...mob, cellsLeft: 0.25 }, 11), false);
  assert.equal(canTakeOff({ ...mob, timedUntil: 12 }, 11), false);
  assert.equal(canTakeOff({ ...mob, groundedFlier: false }, 11), false);
});

const tree = (r, c, name, seat = 1) => ({ r, c, name, seat });
const maze = [
  tree(2, 2, 'Worldtree'), tree(3, 3, 'Thorn Tree'), tree(4, 4, 'Rootbinder'),
  tree(5, 5, 'Seedspitter'), tree(4, 6, 'Rootbinder'),
];

test('Wood / link diagonally, credit both overlapping zones only once', () => {
  const grove = connectedWood(maze, 1);
  assert.equal(grove.length, 5);
  assert.equal(territoryCredit(grove, { r: 4, c: 5 }), 5);
  assert.equal(territoryCredit(grove, { r: 6, c: 2 }), 5);
  assert.equal(territoryCredit(grove, { r: 7, c: 2 }), 0);
  assert.equal(connectedWood([...maze, tree(5, 6, 'Worldtree')], 1).length, 6);
});

test('Wood / sale, new build, other seats and last Worldtree', () => {
  const broken = maze.filter(t => t.name !== 'Thorn Tree');
  assert.equal(connectedWood(broken, 1).length, 1);
  assert.equal(connectedWood([...broken, { ...maze[1], building: true }], 1).length, 1);
  assert.equal(connectedWood([...broken, { ...maze[1], seat: 2 }], 1).length, 1);
  assert.equal(connectedWood([...broken, maze[1]], 1).length, 5);
  assert.equal(territoryCredit(connectedWood(maze.slice(1), 1), { r: 4, c: 5 }), 0);
});

test('Wood / cumulative thresholds and dormant rank retention', () => {
  for (const rank of [1, 5, 10, 20, 50, 100]) {
    const n = 50 * rank * (rank + 1);
    assert.equal(growth(n - 1, true).rank, rank - 1);
    assert.deepEqual(growth(n, true), { rank, multiplier: 1 + 0.05 * rank });
    assert.deepEqual(growth(n, false), { rank, multiplier: 1 });
  }
});

test('Wood / one rupture follows a partial or full hold', () => {
  assert.equal(rootDamage(100, 1.5), 100);
  assert.equal(rootDamage(100, 3), 150);
  assert.equal(rootDamage(100, 3.1), 150);
});

const travel = (kind, cells) => ({ kind, cells });
test('Metal / distance damage is invariant to step length and excludes corrections', () => {
  const steps = Array.from({ length: 48 }, () => travel('walk', 0.25));
  assert.equal(bleed(5, 2, steps), 120);
  assert.equal(bleed(5, 2, [travel('walk', 12)]), 120);
  assert.equal(bleed(5, 2, []), 0);
  const moves = [travel('teleport', 4), travel('repath', 1), travel('land', 2),
    travel('push', 1), travel('pull', 0.5)];
  assert.equal(bleed(5, 2, moves), 0);
  assert.equal(bleed(5, 2, moves, true), 15);
});

const piece = (material, seat = 1, cycles = 0) => ({ material, seat, cycles });
test('Metal / two magnets respect ownership, capacity and recycling limit', () => {
  const host = [piece('Ag', 2), piece('Fe'), piece('Pt'), piece('Au', 1, 2)];
  const first = extract(host, [], 1, 1, 2);
  assert.deepEqual(first.stock, [piece('Fe', 1, 1)]);
  const next = extract(first.host, first.stock, 1, 3, 2);
  assert.deepEqual(next.stock, [piece('Fe', 1, 1), piece('Pt', 1, 1)]);
  assert.deepEqual(next.host, [piece('Ag', 2), piece('Au', 1, 2)]);
});

const recipes = [
  ['Fe', 'Ag', 'Barbed Ricochet'], ['Fe', 'Au', 'Gilded Shrapnel'],
  ['Fe', 'Pt', 'Catalytic Extraction'], ['Ag', 'Au', 'Electrum'],
  ['Ag', 'Pt', 'Catalytic Reflection'], ['Au', 'Pt', 'Noble Catalyst'],
];
for (const [a, b, name] of recipes) {
  test('Metal / ' + name + ' consumes one pair in either order', () => {
    const stock = [piece(a, 1, 1), piece(b), piece(a, 2)];
    for (const pair of [[a, b], [b, a]]) {
      const result = forge(pair, [a, b], stock, 1);
      assert.equal(result.name, name);
      assert.deepEqual(result.shot, stock.slice(0, 2));
      assert.deepEqual(result.stock, [piece(a, 2)]);
      assert.equal(forge(pair, [a, b], result.stock, 1), null);
    }
    assert.equal(forge([a, b], [a], stock, 1), null);
    assert.equal(forge([a, b], [a, b], stock.slice(1), 1), null);
  });
}

test('Metal / reject duplicate ingredients and leave partial stock intact', () => {
  const stock = [piece('Fe'), piece('Fe')];
  assert.equal(forge(['Fe', 'Fe'], ['Fe', 'Fe'], stock, 1), null);
  assert.equal(forge(['Fe', 'Ag'], ['Fe', 'Ag'], stock, 1), null);
  assert.deepEqual(stock, [piece('Fe'), piece('Fe')]);
});
