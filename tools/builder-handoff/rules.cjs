'use strict';

// Reference calculations for the web playtest. Inputs use cells and seconds.
// Damage is pre-mitigation. No DOM, match state, randomness or game imports.

// EARTH -------------------------------------------------------------------

function waveHit(dr, dc, state) {
  const d = Math.abs(dr) + Math.abs(dc);
  if (d > 2 || state === 'flying') return null;
  const landed = state === 'groundedFlier';
  return {
    damage: [1.5, 1, 0.5][d] * (landed ? 3 : 1),
    push: (d === 2 ? 0.5 : 1) * (landed ? 2 : 1),
    slowPct: landed ? 45 : 30,
    slowSeconds: landed ? 3 : 1.5,
    knockdown: landed ? 1 : 0.4,
    collisionStun: landed ? 2 : 1,
  };
}

// Give this one cell's intersecting cracks together after movement for this tick.
// Directions are the eight compass bearings in degrees. A tower may have fired
// more than one live crack. Track possible assignments, not just two set sizes.
function earthquake(cracks, now, readyAt = 0) {
  if (now < readyAt) return null;
  const byTower = new Map();
  for (const { tower, degrees, arrives, expires } of cracks) {
    if (!(arrives <= now && now < expires) || degrees % 45 !== 0) continue;
    const axis = ((degrees % 180) + 180) % 180;
    const bit = 1 << (axis / 45);
    byTower.set(tower, (byTower.get(tower) || 0) | bit);
  }

  const possible = new Set([0]);
  for (const axes of byTower.values()) {
    const prior = [...possible]; // choose at most one axis from this tower
    for (const mask of prior) {
      for (const bit of [1, 2, 4, 8]) {
        if (axes & bit) possible.add(mask | bit);
      }
    }
  }
  if (possible.has(15)) return 'major';
  if ([7, 11, 13, 14].some(mask => possible.has(mask))) return 'standard';
  return null;
}

// Time relative to earthquake end or eruption impact. Supply the local vent
// hit (40% of the primary hit) for each vent. Secondary origins have no chain.
function aftershocks(origin, hit) {
  const plan = {
    standard: [1, 0.25, 1],
    major: [2, 0.25, 2],
    eruption: [2, 0.20, 2],
    vent: [2, 0.20, 1],
  }[origin];
  if (!plan) return [];
  const [count, multiplier, radius] = plan;
  return Array.from({ length: count }, (_, i) => ({
    delay: i + 1, damage: hit * multiplier, radius,
  }));
}

// Pass the deepest continuous exposure across the union of patches, once on exit.
function sandGrace(seconds, liquefied = false) {
  return [0.5, 1, 2, 3][Math.min(3, Math.floor(seconds))] + (liquefied ? 2 : 0);
}

function canTakeOff(mob, now) {
  return mob.groundedFlier && !mob.inSand && mob.cellsLeft <= 0
    && now >= mob.timedUntil && now >= mob.graceUntil;
}

// WOOD --------------------------------------------------------------------

// Input is a list of Wood towers with {r, c, seat, name, building}.
// Flood out from every finished Worldtree. Return each reachable tower once.
function connectedWood(wood, seat) {
  const positions = new Map();
  const connected = [];
  for (const tower of wood) {
    if (tower.seat !== seat || tower.building) continue;
    if (tower.name === 'Worldtree') connected.push(tower);
    else positions.set(tower.r + ',' + tower.c, tower);
  }
  for (const tower of connected) {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const key = (tower.r + dr) + ',' + (tower.c + dc);
        if (!positions.has(key)) continue;
        connected.push(positions.get(key));
        positions.delete(key);
      }
    }
  }
  return connected;
}

// Call once per confirmed death for the seat. Infection is a separate bonus.
function territoryCredit(connected, mob) {
  return connected.some(t => t.name === 'Rootbinder'
    && Math.abs(t.r - mob.r) + Math.abs(t.c - mob.c) <= 4) ? 5 : 0;
}

function growth(nutrients, connected) {
  // Invert 50 * rank * (rank + 1) <= nutrients. Preserve rank while dormant.
  const rank = Math.floor((Math.sqrt(1 + 4 * nutrients / 50) - 1) / 2);
  return { rank, multiplier: connected ? 1 + 0.05 * rank : 1 };
}

// Call when the trap breaks on a living host. The external damage that broke
// the trap belongs to its own attacker and is excluded from this amount.
function rootDamage(base, secondsHeld) {
  return base * Math.min(3, secondsHeld) / 3 + base * 0.5;
}

// METAL -------------------------------------------------------------------

// Caller supplies movement segments during the active bleed window only.
// Repositions and other unrecognized movement types award no distance.
function bleed(stacks, perCell, segments, countForced = false) {
  let distance = 0;
  for (const { kind, cells } of segments) {
    const forced = kind === 'push' || kind === 'pull';
    if (kind === 'walk' || (forced && countForced)) distance += cells;
  }
  return stacks * perCell * distance;
}

// One bounded stock per seat. Move only eligible fragments from a host.
// Input lists contain unique fragment records in stable order.
function extract(host, stock, seat, capacity, maxCycles) {
  const remaining = [];
  const recovered = [...stock];
  for (const fragment of host) {
    if (fragment.seat !== seat || fragment.cycles >= maxCycles || recovered.length >= capacity) {
      remaining.push(fragment);
    } else {
      recovered.push({ ...fragment, cycles: fragment.cycles + 1 });
    }
  }
  return { host: remaining, stock: recovered };
}

const alloys = [
  ['Fe', 'Ag', 'Barbed Ricochet'],
  ['Fe', 'Au', 'Gilded Shrapnel'],
  ['Fe', 'Pt', 'Catalytic Extraction'],
  ['Ag', 'Au', 'Electrum'],
  ['Ag', 'Pt', 'Catalytic Reflection'],
  ['Au', 'Pt', 'Noble Catalyst'],
];

// Neighbors are the seat's active material symbols. Return null on failure.
// On success pass the returned stock to the next consumer. Both input
// fragments travel with the shot, including their ownership and cycle count.
function forge(selection, neighbors, stock, seat) {
  const recipe = alloys.find(([a, b]) => selection.length === 2
    && selection.includes(a) && selection.includes(b));
  if (!recipe) return null;
  const [a, b, name] = recipe;
  if (!neighbors.includes(a) || !neighbors.includes(b)) return null;
  const pick = material => stock.findIndex(f => f.seat === seat && f.material === material);
  const i = pick(a), j = pick(b);
  if (i < 0 || j < 0) return null;
  return {
    name,
    shot: [stock[i], stock[j]],
    stock: stock.filter((_, k) => k !== i && k !== j),
  };
}

module.exports = {
  waveHit, earthquake, aftershocks, sandGrace, canTakeOff,
  connectedWood, territoryCredit, growth, rootDamage,
  bleed, extract, forge,
};
