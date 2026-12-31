// node --test test/line-build.test.cjs. Feed pointer events to the game itself.
// Positions below are offsets from an open cell on the west side of the map.
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { gameVM } = require('./game-vm.cjs');

function board() {
  const run = gameVM();
  run(`
    SFX.play = () => {};
    profile.uiMode = 'touch';
    $('mode-select').value = 'survival';
    resetMatchState(); battleRunning = true; player.gold = 1000;
    const vp = $('map-viewport'), x0 = 7, y0 = SOUTH_TOP + 6; let canvasLeft = 12;
    const timers = new Map();
    let serial = 0;
    window.setTimeout = (fn, ms) => { timers.set(++serial, { fn, ms }); return serial; };
    window.clearTimeout = id => timers.delete(id);
    function hold() { timers.get(vp._holdTimer)?.fn(); }
    vp.getBoundingClientRect = () => ({left:10, top:54, right:400, bottom:754, width:390, height:700});
    $('fx-canvas').getBoundingClientRect = () => ({left:canvasLeft, top:100-SOUTH_TOP*17, width:COLS*17, height:ROWS*17});
    function fire(type, x=0, y=0, opts={}) {
      vp.dispatchEvent({ type, target:vp, pointerId:1, pointerType:'touch', button:0, pressure:.5,
        clientX:canvasLeft+(x0+x+.5)*17, clientY:100+(y+6.5)*17, preventDefault(){}, ...opts });
    }
    const down = (x=0,y=0,opts) => fire('pointerdown',x,y,opts);
    const move = (x,y,opts) => fire('pointermove',x,y,opts);
    const up = (x,y,opts) => fire('pointerup',x,y,opts);
    const positions = () => [...towers.values()].map(t => [t.c-x0,t.r-y0]);
    const press = () => down(0,0,{pressure:.84});
    const report = () => [buildLine === null, player.gold, towers.size, $('line-readout').textContent];
  `);
  return run;
}

test('hold, redirect and release use the exact selected tower with no trail or double charge', () => {
  const run = board();
  assert.deepEqual(run(`selectedTowerTier=1; mapZoomScale=2; down(); move(.2,0);
    [timers.get(vp._holdTimer).ms,buildLine,mapOffsetX]`), [350,null,0]);
  assert.deepEqual(run(`hold(); move(6,0); move(0,-4); move(4,2);
    drawBuildLine($('fx-canvas').getContext('2d'));
    [buildLine.cells.length, player.gold, towers.size, mapOffsetX, mapOffsetY]`), [5,1000,0,0,0]);
  assert.deepEqual(run('up(4,2); positions()'), [[0,0],[1,1],[2,1],[3,2],[4,2]]);
  assert.equal(run(`[...towers.values()].every(t => t.tier === 1 && t.raceId === 'ice')
    && player.gold === 1000-5*towerDef('ice',1).cost && buildLine === null`), true);
});

test('firm press supports all directions, arbitrary slopes and a final point delivered only on release', () => {
  const run = board();
  for (const [dx,dy] of [[4,0],[-4,0],[0,4],[0,-4],[4,4],[-4,4],[4,-4],[-4,-4],[1,-5],[-5,2]]) {
    const points = run(`towers.clear(); player.gold=1000; down(); move(0,0,{pressure:.9}); up(${dx},${dy}); positions()`);
    assert.deepEqual(points[0], [0,0]);
    assert.deepEqual(points.at(-1), [dx,dy]);
    assert.equal(points.length, Math.max(Math.abs(dx), Math.abs(dy))+1);
    points.slice(1).forEach(([x,y],i) => assert.equal(Math.max(Math.abs(x-points[i][0]),Math.abs(y-points[i][1])),1));
  }
});

test('Precision stages one frozen selection, confirms on any highlighted cell and cancels elsewhere', () => {
  const run = board();
  assert.deepEqual(run(`profile.buildMode='confirm'; press(); up(3,0);
    [buildLine.staged,player.gold,towers.size]`), [true,1000,0]);
  assert.deepEqual(run('down(0,2); up(0,2); report()'), [true,1000,0,'']);
  assert.deepEqual(run('press(); up(3,0); down(2,0); up(2,0); positions()'), [[0,0],[1,0],[2,0],[3,0]]);
});

test('interruptions, backtracking, leaving the viewport, or switching builders spend nothing', () => {
  const run = board();
  for (const cancel of [
    "fire('pointercancel')", "fire('lostpointercapture')", "window.dispatchEvent({type:'blur'})",
    "document.dispatchEvent({type:'pointerdown',target:$('tower-strip')})",
    "document.dispatchEvent({type:'keydown',key:'Escape',preventDefault(){}})",
    'move(0,0); up(0,0)', 'up(20,0)', 'selectedTowerTier=2; up(4,0)',
    "player.races=['water']; up(4,0)", 'down(2,1,{pointerId:2}); up(2,1,{pointerId:2}); up(4,0)'
  ]) {
    assert.deepEqual(run(`press(); move(4,0); ${cancel}; up(4,0); report()`), [true,1000,0,''], cancel);
  }
});

test('fast pan, box select, a normal tap and holding an existing tower keep their own actions', () => {
  const run = board();
  assert.deepEqual(run(`mapZoomScale=2; down(); move(-2,0); hold(); up(-2,0); report()`), [true,1000,0,'']);
  assert.equal(run('mapOffsetX'), -34);
  assert.deepEqual(run(`selectMode='box'; press(); move(4,0); up(4,0); report()`), [true,1000,0,'']);
  assert.deepEqual(run(`selectMode=null; down(); up(); positions()`), [[0,0]]);
  assert.deepEqual(run(`down(); hold(); move(3,0); up(3,0);
    [towers.size,selectedTowerKey===idx(y0,x0),buildLine]`), [1,true,null]);
});

test('gold, lumber, occupied tiles and moving creeps cap the line without gaps', () => {
  const run = board();
  assert.deepEqual(run(`const price=towerDef('ice',0).cost; player.gold=2*price;
    press(); move(5,0); up(5,0); [player.gold,positions()]`), [0,[[0,0],[1,0]]]);
  assert.deepEqual(run(`towers.clear(); player.gold=1000; TOWERS.ice[0].lumber=1; player.lumber=2;
    press(); up(5,0); [player.lumber,positions()]`), [0,[[0,0],[1,0]]]);
  assert.deepEqual(run(`towers.clear(); delete TOWERS.ice[0].lumber;
    down(2,0); up(2,0); press(); up(5,0); positions()`), [[2,0],[0,0],[1,0]]);
  assert.deepEqual(run(`towers.clear(); press(); move(5,0);
    creeps.push({x:x0+2.5,y:y0+.5,air:false,hp:10}); up(5,0); positions()`), [[0,0],[1,0]]);
});

test('a line across the cave stops one tile short of sealing both lanes, including in preview', () => {
  const run = board();
  assert.deepEqual(run(`canvasLeft=-140; const x=DOOR_C-x0, y=S_GATE_R-y0;
    down(x-3,y); hold(); move(x+3,y);
    [buildLine.cells.length,buildLine.blocked.c,towers.size,player.gold]`), [6,23,0,1000]);
  assert.deepEqual(run(`up(x+3,y); [towers.size,routesAreOpen(),towers.has(idx(S_GATE_R,DOOR_C+3))]`), [6,true,false]);
});

test('preview and purchase both stop immediately before a line would trap a creep', () => {
  const run = board();
  assert.deepEqual(run(`
    for (const [dc,dr] of [[0,1],[2,1],[1,2]]) addTower(makeTower(y0+dr,x0+dc,'water',0,'player'));
    spawnCreep(waveDefFor(1),PLAYER_HALF,'west');
    Object.assign(creeps.at(-1),{x:x0+1.5,y:y0+1.5,cpIndex:1,air:false});
    down(-1,0); hold(); move(4,0);
    [buildLine.cells.length,buildLine.gold,buildLine.blocked?.c-x0,towers.size,player.gold]
  `), [2,20,1,3,1000]);
  assert.deepEqual(run('up(4,0); [positions().slice(3),player.gold,routesAreOpen()]'), [[[-1,0],[0,0]],980,true]);
});

test('rotation before the hold timer expires cannot buy a tower from another builder', () => {
  const run = board();
  assert.deepEqual(run("down(); player.races=['water']; hold(); up(); report()"), [true,1000,0,'']);
});

test('a second touch on a map control cancels a pending hold or active drag', () => {
  const run = board();
  for (const begin of ['down()', 'press(); move(3,0)']) {
    assert.deepEqual(run(`${begin};
      down(2,-2,{pointerId:2,target:{closest:selector=>selector.includes('#rival-strip')}});
      hold(); up(3,0); report()`), [true,1000,0,'']);
  }
});

test('a protected flag stops the line and cannot start a line of its own', () => {
  const run = board();
  assert.deepEqual(run(`const flag=ROUTES.south.west[1], x=flag.c-x0, y=flag.r-y0;
    down(x,y); hold(); move(x+4,y); up(x+4,y); report()`), [true,1000,0,'']);
  assert.deepEqual(run(`down(x+2,y); hold(); move(x-2,y); up(x-2,y);
    [...towers.values()].map(t=>t.c-flag.c)`), [2,1]);
});

test('a teammate can change a route after staging without losing their tower or closing the exit', () => {
  const run = board();
  assert.deepEqual(run(`profile.buildMode='confirm'; canvasLeft=-140; const x=DOOR_C-x0, y=S_GATE_R-y0;
    down(x-3,y); hold(); up(x+2,y);
    [buildLine.cells.length,towers.size]`), [6,0]);
  assert.deepEqual(run(`
    const teammate=makeTower(S_GATE_R,DOOR_C+3,'water',0,'player');
    teammate.allySeat=1; addTower(teammate);
    down(x,y); up(x,y);
    [towers.get(teammate.key)===teammate,towers.size,routesAreOpen(),player.gold]`), [true,6,true,950]);
});

test('large map, second builder and weapon choice persist across modes', () => {
  for (const mode of ['skirmish','classic','roster','survival']) {
    const run = board();
    assert.deepEqual(run(`
      $('mode-select').value='${mode}'; setRoomSize('large'); rebuildBoard(wantedBoardSize());
      resetMatchState(); player.gold=100000; player.races=['ice','ninja']; buildRaceIdx=1; selectedTowerTier=2;
      const offset=SOUTH_TOP+6-y0;
      down(0,offset,{pointerType:'mouse'}); hold(); up(3,offset+1,{pointerType:'mouse'});
      [matchMode,COLS,towers.size,[...towers.values()].every(t=>t.raceId==='ninja' && t.tier===2)]
    `), [mode,61,4,true]);
  }
});

test('a stationary pen press still follows single-tile Precision and cancelling a pending hold is free', () => {
  const run = board();
  assert.deepEqual(run(`down(); fire('pointercancel'); hold(); up(); report()`), [true,1000,0,'']);
  assert.deepEqual(run(`profile.buildMode='confirm';
    const pen = {pointerType:'pen',pressure:1};
    down(0,0,pen); up(0,0,pen); [!!ghost,buildLine,towers.size]`), [true,null,0]);
  assert.deepEqual(run('down(0,0,pen); up(0,0,pen); positions()'), [[0,0]]);
});
