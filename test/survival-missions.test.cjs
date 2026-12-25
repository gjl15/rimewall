/* Dependency-free behavioral regression checks. These run the actual shipped
 * inline script in a VM with a deliberately inert DOM, not a browser or a
 * replacement game implementation. Browser rendering QA is a separate step. */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const VM_TIMEOUT=Number(process.env.RIMEWALL_TEST_TIMEOUT_MS)||10000;

function boot(file = 'index.html') {
  const html = fs.readFileSync(path.join(__dirname, file), 'utf8');
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
  const elements = new Map();
  const noop = () => {};
  const classes = () => {
    const set = new Set();
    return { add:(...xs) => xs.forEach((x) => set.add(x)), remove:(...xs) => xs.forEach((x) => set.delete(x)),
      contains:(x) => set.has(x), toggle:(x, on) => { const yes = on ?? !set.has(x); yes ? set.add(x) : set.delete(x); return yes; } };
  };
  const canvas = new Proxy({}, { get:(target, key) => target[key] ?? (key === 'measureText'
    ? () => ({ width:20 }) : key === 'createLinearGradient' || key === 'createRadialGradient'
      ? () => ({ addColorStop:noop }) : noop), set:(target, key, value) => (target[key] = value, true) });
  function element(id = '') {
    if (elements.has(id)) return elements.get(id);
    const out = { id,options:[], innerHTML:'', textContent:'', value:id === 'mode-select' ? 'classic' : '1',
      checked:false, width:1280, height:900, clientWidth:1280, clientHeight:900, offsetWidth:1280,
      dataset:{}, style:{ setProperty:noop, removeProperty:noop }, classList:classes(),
      addEventListener:noop, removeEventListener:noop, setAttribute:noop, getAttribute:() => null,
      appendChild:noop, append:noop, add:noop, remove:noop, click:noop, focus:noop, scrollBy:noop, scrollTo:noop,
      scrollIntoView:noop, closest:() => null, contains:() => false,
      getContext:() => canvas, getBoundingClientRect:() => ({ x:0, y:0, left:0, top:0, width:1280, height:900, right:1280, bottom:900 }),
      querySelectorAll:() => [], querySelector:(selector) => element(selector),
    };
    elements.set(id, out); return out;
  }
  const documentEvents = new Map();
  const document = { body:element('body'), documentElement:element('html'), head:element('head'),
    getElementById:element, querySelector:element, querySelectorAll:() => [], createElement:element,
    addEventListener:(type,callback) => { const handlers=documentEvents.get(type)||[];handlers.push(callback);documentEvents.set(type,handlers); }, removeEventListener:noop, hidden:false };
  const data = new Map();
  const storage = { getItem:(key) => data.get(key) ?? null, setItem:(key, value) => data.set(key, String(value)), removeItem:(key) => data.delete(key) };
  const sandbox = { console, document, localStorage:storage, sessionStorage:storage,
    navigator:{}, location:{ search:'', origin:'https://rimewall.test', pathname:'/', protocol:'https:' },
    innerWidth:1280, innerHeight:900, devicePixelRatio:1, visualViewport:null,
    requestAnimationFrame:() => 1, cancelAnimationFrame:noop, setTimeout:() => 1, clearTimeout:noop,
    setInterval:() => 1, clearInterval:noop, addEventListener:noop, removeEventListener:noop,
    matchMedia:() => ({ matches:false, addEventListener:noop }), getComputedStyle:() => ({ getPropertyValue:() => '0', display:'block' }),
    Option:class { constructor(text = "", value = text) { this.text = this.textContent = text; this.value = value; } },
    Image:class { constructor() { this.complete = false; this.width = this.height = 0; } addEventListener() {} },
    performance:{ now:() => 0 }, URL, URLSearchParams, Blob, TextEncoder, TextDecoder,
    fetch:async () => ({ ok:false, json:async () => ({}) }),
    ResizeObserver:class { observe() {} disconnect() {} },
  };
  sandbox.window = sandbox; sandbox.self = sandbox;
  const context = vm.createContext(sandbox);
  for (const source of scripts) new vm.Script(source, { filename:file }).runInContext(context, { timeout:10000 });
  const run = (source) => vm.runInContext(source, context, { timeout:VM_TIMEOUT });
  run(`SFX.play=()=>{};
    function start(mode='survival', plan) {
      $('mode-select').value=mode;
      $('lives-select').value='100';
      profile.survivalMissions=plan;
      resetMatchState(); battleRunning=true;
    }
    function finish(n, leaked=0) {
      waveBoards[n]={spawned:1,gone:0,leaked};
      waveBoardRetire({waveIdx:n},false);
    }
    start();`);
  return code=>JSON.parse(JSON.stringify(run(code)));
}

test('each grade pays once, stacks income with no base or diminishing returns, and resets',()=>{
  const run=boot();
  assert.deepEqual(run(`player.gold=0;payIncome();[player.gold,player.income]`),[0,0]);
  assert.deepEqual(run(`[0,1,2,3,5,6].map((leaks,i)=>{
    player.gold=0;const n=10+i;
    finish(n,leaks);waveBoardRetire({waveIdx:n},false);
    return [matchGrades.at(-1),player.gold,player.income];
  })`),[['S',30,10],['A',24,20],['A',25,30],['B',18,40],['B',19,50],['C',10,60]]);
  assert.deepEqual(run(`for(let n=16;n<=50;n++)finish(n);
    player.gold=0;payIncome();renderHud();[player.gold,player.income,$('income-label').textContent]`),[410,410,'+410']);
  assert.deepEqual(run('start();[player.income,player.woodIncome,player.missionMarks.every(v=>v===null)]'),[0,0,true]);
});

test('queued creeps delay payout, a late wave resolves independently, leaks survive board cleanup',()=>{
  const run=boot();
  assert.deepEqual(run(`launchNextWave();player.gold=0;
    const spawn=()=>{const s=pendingSpawns.shift();spawningWaveIdx=s.waveIdx;spawnCreep(s.waveDef,s.half,s.side);spawningWaveIdx=null;return creeps.pop()};
    waveBoardRetire(spawn(),true); [player.income,player.gold,pendingSpawns.length>0]`),[0,0,true]);
  assert.deepEqual(run(`while(pendingSpawns.length)waveBoardRetire(spawn(),false);
    const clearGold=player.gold; launchNextWave();
    [clearGold,player.gold-clearGold===survivalWavePay(1,1),player.income]`),[9,true,10]);
  assert.deepEqual(run(`finish(3);waveBoardRetire({sent:true},false);
    while(pendingSpawns.length)waveBoardRetire(spawn(),false);
    [matchGrades,player.income]`),[['A','S','S'],30]);
});

test('all six goals can be earned, including exact construction and fractional lumber',()=>{
  const run=boot();
  assert.deepEqual(run(`const t=makeTower(SOUTH_TOP+6,12,player.races[0],1,'player');
    towers.set(t.key,t);t.buildUntil=2;simTime=1;finish(1);
    upgradeShrine();for(let i=0;i<8;i++)payIncome();
    [player.lumber,player.woodIncome,player.missionMarks[0],player.missionMarks[2]]`),[2,.125,null,.125]);
  assert.deepEqual(run(`simTime=2;finish(2);removeTower(t.key);finish(3);finish(4);
    player.gold=480;finish(5);upgradeShrine();
    for(let i=0;i<16;i++)payIncome();
    for(let i=6;i<=10;i++)finish(i);
    player.missionMarks`),[1,30,.125,500,3,5]);
});

test('custom deadlines lock failures, allies and incomplete towers never count',()=>{
  const run=boot();
  assert.deepEqual(run(`start('survival',[{kind:'gold',wave:1,target:500},{kind:'tower',wave:1,target:2},{kind:'income',wave:1,target:20}]);
    player.gold=999;renderHud();player.gold=487;
    const t=makeTower(SOUTH_TOP+6,12,player.races[0],1,'player');t.buildUntil=0;t.allySeat=1;Missions.built(t);
    t.allySeat=null;t.buildUntil=1;towers.set(t.key,t);finish(1);
    simTime=3;Missions.built(t);finish(2);[player.missionMarks,Missions.button().includes('0/3')]`),[[499,0,10],true]);
});

test('other modes retain their ordinary payout and shrine',()=>{
  const run=boot();
  assert.equal(run(`['skirmish','roster','classic'].every(mode=>{
    start(mode);player.gold=0;upgradeShrine();finish(1);payIncome();
    return player.gold===goldIncomePerCycle(0)&&player.woodIncome===0&&!Missions.button();
  })`),true);
});

test('the summary separates actual wave leaks by lane from the maze tip',()=>{
  const run=boot();
  for (const [west,east,tip] of [[19,31,'the east lane'],[31,19,'the west lane'],
      [2,3,'both lanes'],[4,4,'both lanes'],[1,0,'the west lane'],[0,1,'the east lane']]) {
    const total=west+east;
    const summary=run(`start();
      wave=1; waveBoards[wave]={spawned:${total},gone:0,leaked:0};
      for (let i=0;i<${total};i++) waveBoardRetire({waveIdx:wave,side:i<${west}?'west':'east'},true);
      showMatchSummary('defeat',0);
      $('match-summary').innerHTML`);
    assert.ok(summary.includes(`${total} creep${total===1?'':'s'} leaked · West ${west} · East ${east}`));
    assert.ok(summary.includes(`Lengthen the maze in ${tip}.`));
  }
  assert.equal(run(`start(); showMatchSummary('victory',0); $('match-summary').innerHTML.includes('summary-diag')`),false);
});

for (const file of ['index.html', '../survival.html', '../index.html']) {
  test(`${file} mirrors Large flags and restores Small after a size switch`, () => {
    const run = boot(file);
    const small = [[5,19], [21,18], [37,19]];
    const large = [[3,36], [31,28], [59,36]];
    for (const [size, expected] of [['normal',small], ['large',large], ['normal',small]]) {
      const lanes = run(`
        setRoomSize('${size}');
        rebuildBoard(wantedBoardSize());
        ['south','north'].map(half => {
          const {west, east} = ROUTES[half];
          const flags = [west[1], west[2], east[1]];
          return {
            positions: flags.map(({r,c}) => [c+1, half === 'south' ? r-RIVER_BOT : RIVER_TOP-r]),
            shared: west[2].r === east[2].r && west[2].c === east[2].c,
            protected: flags.every(({r,c}) => terrainAt(r,c) === T.FLOOR && !isBuildableCell(r,c,half)),
            west: routeLength(half,'west'), east: routeLength(half,'east')
          };
        })`);
      for (const lane of lanes) {
        assert.deepEqual(lane.positions, expected);
        assert.ok(lane.shared && lane.protected);
        assert.ok(lane.west > 0);
        assert.equal(lane.west, lane.east);
      }
      assert.equal(lanes[0].west, lanes[1].west);
    }
  });
}
