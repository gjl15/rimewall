/* RIMEWALL PORT SPEC EXPORTER.
   The browser game (test/index.html) is the reference. This loads it in headless
   Chromium, reads its data tables and a handful of pure functions, and writes:
     unity/spec/data/*.json    every number a port needs (towers, synergy, sends,
                               waves, reactions, armour, economy, the board)
     unity/spec/golden/*.json  inputs and the outputs the reference produced, for
                               a port's unit tests to match exactly
   Re-run after any balance change in the web game, then commit the diff:
     node tools/port/export.js [path/to/index.html]
   `--check` exits 1 if the committed spec differs from what the game says now
   (numbers to 1e-12 relative). */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..', '..');
const SRC = path.resolve(process.argv.find((a, i) => i > 1 && !a.startsWith('--')) || path.join(ROOT, 'test', 'index.html'));
const CHECK = process.argv.includes('--check');
const OUT = path.join(ROOT, 'unity', 'spec');
const HTML = fs.readFileSync(SRC, 'utf8');

(async () => {
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport:{ width:390, height:844 } })).newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.route('**/*', (r) => r.request().url().startsWith('https://rimewall.local/')
    ? r.fulfill({ status:200, contentType:'text/html; charset=utf-8', body:HTML }) : r.abort());
  await page.goto('https://rimewall.local/index.html');
  await page.waitForTimeout(800);

  const spec = await page.evaluate(() => {
    const plain = (v) => JSON.parse(JSON.stringify(v, (k, x) => {
      if (x instanceof Map) return Object.fromEntries(x);
      if (x instanceof Set) return [...x];
      if (typeof x === 'function') return undefined;
      if (typeof x === 'number' && !Number.isFinite(x)) return String(x);
      return x;
    }));
    const data = {}, golden = {};

    /* ---------- data ---------- */
    data.races = plain(races);
    data.towers = plain({ byElement:TOWERS, bulwark:BULWARK_TOWER, waterPolo:WATER_POLO, water:WATER });
    data.synergy = plain({
      constants:SYN, specialistBase:SYN_SPECIALIST_BASE, primaryBase:SYN_BASE,
      controlScore:SYN_CONTROL_SCORE, kits:SYN_KIT, pairRules:SYN_PAIR_RULES,
      towers:[...SYNERGY].map(([key, def]) => ({ key, ...def })),
    });
    data.sends = plain({ sends:SENDS, shrineMax:SHRINE_MAX, lumberPrice:LUMBER_PRICE, lumberPayouts:LUMBER_PAYOUTS });
    data.waves = plain({ waves:WAVES, period:WAVE_PERIOD, loopMult:WAVE_LOOP_MULT, lateGrowth:WAVE_LATE_GROWTH, pressure:WAVE_PRESSURE });
    data.reactions = plain(REACTIONS);
    data.armor = plain({
      rules:ARMOR_RULES, strong:ARMOR_STRONG, weak:ARMOR_WEAK, colors:ARMOR_COLORS,
      attackLabels:ATTACK_LABELS, attackProfile:ATTACK_PROFILE,
      reductionFormula:'k = armor * 0.06; reduction = k / (1 + k); damage *= 1 - reduction',
    });
    data.economy = plain({ baseIncome:BASE_INCOME, trait:TRAIT, incomePeriod:INCOME_PERIOD, incomeSoft:INCOME_SOFT, incomeExp:INCOME_EXP, swingDmg:SWING_DMG });
    data.board = plain({
      sizes:BOARD_SIZES, current:boardSizeNow,
      dims:{ COLS, HALF_ROWS, ROWS, RIVER_ROWS, RIVER_TOP, RIVER_BOT, SOUTH_TOP, SOUTH_BOT, NORTH_TOP, NORTH_BOT,
        DOOR_C, DOOR_C0, DOOR_C1, S_DOOR_R, S_GATE_R, N_DOOR_R, N_GATE_R, LANE_W_C, LANE_E_C, S_TURN_R, N_TURN_R,
        S_MID_R, N_MID_R, SHRINE_R0, SHRINE_R1, SHRINE_C0, SHRINE_C1, CAVE_HALF, CAVE_D },
      terrainCodes:T,
      terrain:Array.from({ length:ROWS }, (_, r) => Array.from({ length:COLS }, (_, c) => terrain[r * COLS + c]).join('')),
      buildable:{
        south:Array.from({ length:ROWS }, (_, r) => Array.from({ length:COLS }, (_, c) => isBuildableCell(r, c, 'south') ? '#' : '.').join('')),
        north:Array.from({ length:ROWS }, (_, r) => Array.from({ length:COLS }, (_, c) => isBuildableCell(r, c, 'north') ? '#' : '.').join('')),
      },
      spawns:SPAWNS, routes:ROUTES, playerHalf:PLAYER_HALF, enemyHalf:ENEMY_HALF,
    });

    /* ---------- golden vectors ---------- */
    golden.rng = [1, 7, 12345, 4294967295].map((seed) => { seedRng(seed); return { seed, first20:Array.from({ length:20 }, () => rng()) }; });
    golden.armorReduction = [0, 1, 2, 3, 5, 7.5, 10, 15, 20, 30, 50, 100].map((armor) => ({ armor, reduction:armorReduction(armor) }));
    golden.waveHpMult = Array.from({ length:80 }, (_, i) => ({ wave:i + 1, mult:waveHpMult(i + 1) }));
    golden.elementVsClass = Object.keys(ATTACK_PROFILE).map((el) => ({ element:el, chaos:!!ATTACK_PROFILE[el].chaos,
      vs:Object.fromEntries(Object.keys(ARMOR_RULES).map((cls) => [cls, ATTACK_PROFILE[el].chaos ? 1 : (ATTACK_PROFILE[el].vs[cls] ?? 1)])) }));
    golden.towerMaxHp = [];
    for (const [el, list] of Object.entries(TOWERS)) list.forEach((def, tier) => [0, 1, 2, 5].forEach((level) =>
      golden.towerMaxHp.push({ element:el, tier, level, hp:towerMaxHp(def, tier, level) })));
    for (const [key, def] of SYNERGY) { const [el, t] = key.split('|'); golden.towerMaxHp.push({ element:el, tier:+t, level:0, hp:towerMaxHp(def, +t, 0) }); }
    golden.sendRoi = SENDS.map((s) => ({ id:s.id, roi:sendRoi(s) }));
    golden.incomePayout = [0, 1, 5, 50, 199, 200, 201, 500, 1000, 5000, 20000, 146000].map((raw) => ({ raw, payout:incomePayout(raw), exact:incomePayoutExact(raw), perCycle:goldIncomePerCycle(raw) }));
    golden.waveDefFor = Array.from({ length:75 }, (_, i) => ({ wave:i + 1, def:plain(waveDefFor(i + 1)) }));

    /* Routes: the empty board, then seeded random mazes. A tower may not seal a lane;
       a port that finds a different shortest length, or seals where this did not, is wrong. */
    for (const t of [...towers.values()]) removeTower(t.key);
    const lengths = () => Object.fromEntries(['south', 'north'].flatMap((h) => ['west', 'east'].map((s) => [h + ':' + s, routeLength(h, s)])));
    golden.routes = { empty:lengths(), mazes:[] };
    for (const seed of [11, 22, 33, 44, 55, 66]) {
      seedRng(seed);
      const half = 'south', cells = [];
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (isBuildableCell(r, c, half)) cells.push({ r, c });
      const placed = [], refused = [];
      for (let n = 0; n < 220 && cells.length; n++) {
        const i = Math.floor(rng() * cells.length), cell = cells.splice(i, 1)[0];
        const tw = makeTower(cell.r, cell.c, 'stone', 0, 'player');
        addTower(tw);
        if (routeLength(half, 'west') == null || routeLength(half, 'east') == null) { removeTower(tw.key); refused.push([cell.r, cell.c]); }
        else placed.push([cell.r, cell.c]);
      }
      golden.routes.mazes.push({ seed, half, placed, refusedBecauseSealed:refused, lengths:lengths() });
      for (const t of [...towers.values()]) removeTower(t.key);
    }
    return { data, golden, counts:{ synergy:SYNERGY.size, sends:SENDS.length, waves:WAVES.length, reactions:REACTIONS.length } };
  });
  await browser.close();
  if (errs.length) { console.error('page errors:', errs); process.exit(1); }

  /* Numbers compare to 1e-12 relative: Math.pow's last bit differs between Chromium
     builds (CI's and a laptop's), and that is not a change in the game. */
  const firstDiff = (a, b, at) => {
    if (typeof a === 'number' && typeof b === 'number')
      return a === b || Math.abs(a - b) <= 1e-12 * Math.max(Math.abs(a), Math.abs(b)) ? null : `${at}: ${a} -> ${b}`;
    if (typeof a !== typeof b || Array.isArray(a) !== Array.isArray(b) || (a === null) !== (b === null)) return `${at}: type changed`;
    if (a && typeof a === 'object') {
      const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
      for (const k of keys) { const d = firstDiff(a[k], b[k], at + '/' + k); if (d) return d; }
      return null;
    }
    return a === b ? null : `${at}: ${JSON.stringify(a)} -> ${JSON.stringify(b)}`;
  };
  const write = (dir, name, obj) => {
    const file = path.join(OUT, dir, name + '.json'), text = JSON.stringify(obj, null, 1) + '\n';
    if (CHECK) {
      const old = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : undefined;
      const diff = firstDiff(old, JSON.parse(text), '');
      if (diff) { console.error('stale:', path.relative(ROOT, file), diff); process.exitCode = 1; }
      return;
    }
    fs.mkdirSync(path.dirname(file), { recursive:true }); fs.writeFileSync(file, text);
  };
  for (const [k, v] of Object.entries(spec.data)) write('data', k, v);
  for (const [k, v] of Object.entries(spec.golden)) write('golden', k, v);
  write('', 'manifest', { source:path.relative(ROOT, SRC), counts:spec.counts,
    note:'Generated by tools/port/export.js from the web game. Do not edit by hand: change the game, then re-export.' });
  console.log(CHECK ? (process.exitCode ? 'spec is STALE' : 'spec is current') : 'wrote unity/spec', JSON.stringify(spec.counts));
})();
