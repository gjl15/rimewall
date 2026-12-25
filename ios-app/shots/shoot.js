/* App Store pictures: the real store build, played at phone size, set in a phone frame at 1320 x 2868.
     node build-www.js && node shots/shoot.js [1 2 3 ...]
   Needs Playwright on NODE_PATH. Writes store/N-name.jpg. The matches are staged (a finished maze, a later wave),
   but everything on the screens is the game drawing itself. */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const WWW = path.join(__dirname, '..', 'www'), OUT = process.env.OUT || path.join(__dirname, '..', 'store');
const W = 390, H = 845;
const SHOTS = [
  { n:1, file:'1-hold-the-wall', title:'Hold the wall.', sub:'Tower defense where towers are the maze', tint:'#29557a', home:true },
  { n:2, file:'2-build-the-maze', title:'Build the maze.', sub:'Every tower you place bends their path', tint:'#1f5f86', races:['ice', 'fire'], want:'SHATTER', wave:8, left:true },
  { n:3, file:'3-reactions', title:'Mix fire and earth.', sub:'Two elements, one explosive reaction', tint:'#7a4128', races:['fire', 'earth'], want:'MAGMA', wave:11, lane:true, after:17000, zoom:3 },
  { n:4, file:'4-combine', title:'Focus the frost.', sub:'Every pair of elements opens its own towers', tint:'#1f6a66', races:['ice', 'beam'], want:'FROST LENS', wave:12, zoom:2.7 },
  // after: skip to a later moment (AFTER=steps on the command line to try others)
  { n:5, file:'5-fight-back', title:'Send your own army.', sub:'Attack your rival and grow your income', tint:'#6b5323', races:['poison', 'electricity'], wave:9, sends:true },
  { n:6, file:'6-learn', title:'Learn every trick.', sub:'A full guide to every element, inside the game', tint:'#3d3470', guide:'fire' },
];
SHOTS.forEach((s) => { if (s.races) s.walls = require('./maze.js')(); if (process.env.AFTER) s.after = +process.env.AFTER; });
const only = process.argv.slice(2).map(Number);

async function screen(browser, s) {
  const page = await (await browser.newContext({ viewport:{ width:W, height:H }, deviceScaleFactor:3, hasTouch:true })).newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.route('**/*', (r) => {
    const u = new URL(r.request().url()), f = path.join(WWW, u.pathname);
    if (u.host !== 'app.local' || !fs.existsSync(f)) return r.abort();
    return r.fulfill({ path:f });
  });
  await page.addInitScript(() => { window.Capacitor = { isNativePlatform:() => true, Plugins:{} }; });
  await page.goto('https://app.local/index.html'); await page.waitForTimeout(900);
  await page.evaluate(() => { SFX.play = () => {}; Object.assign(profile, { onboarded:true, wins:7, matches:12, bestWave:27, xp:2600 }); ACHIEVEMENTS.filter((a) => a.unlocks).forEach((a) => { profile.achievements[a.id] = 1; }); saveProfile(); });
  await page.reload(); await page.waitForTimeout(1200);
  await page.evaluate(() => { SFX.play = () => {}; });
  if (s.guide) await page.evaluate((id) => { openElementGuide(id); }, s.guide);
  if (s.guide) await page.evaluate(() => { const t = [...document.querySelectorAll('#elements-modal button')].find((b) => b.textContent.trim() === 'Reactions'); t && t.click(); });
  if (s.races) {
    await page.evaluate((r) => {
      const m = document.getElementById('mode-select'); m.value = 'skirmish'; m.dispatchEvent(new Event('change', { bubbles:true })); setRoomSize('normal');
      selectedRace = races.find((x) => x.id === r) || selectedRace;
    }, s.races[0]);
    await page.click('#start-button'); await page.waitForTimeout(500); await page.click('#lb-ready'); await page.waitForTimeout(900);
    const r = await page.evaluate((s) => {
      try { Coach.finish(); } catch (e) {}
      document.querySelectorAll('.coach-card').forEach((c) => c.remove()); showToast = () => {}; awardToast = () => {};
      player.races = s.races.slice(); player.gold = 1e6; player.lumber = 3;
      const syn = synergyListFor(s.races[0]).filter(({ def }) => !comboLocked(def)); let n = 0;
      // each wall is one element, alternating, so the maze reads as walls; its ends carry the bigger towers
      s.walls.forEach((cells, w) => cells.forEach(([R, c], i) => {
        if (terrainAt(R, c) !== T.FLOOR || protectedCells.has(idx(R, c)) || towers.has(idx(R, c))) return;
        const end = i === 0 || i === cells.length - 1, special = end && syn.length && w % 2 ? syn[(w + i) % syn.length] : null;
        const t = makeTower(R, c, special ? s.races[0] : s.races[w % 2], special ? special.tier : end ? 5 : [0, 1, 0, 2][i % 4], 'player');
        const p = probeTowerPlacement(t, PLAYER_HALF); if (p.seals || p.traps) throw new Error('the maze is sealed at ' + R + ',' + c);
        t.buildUntil = 0; addTower(t); t.born = -1000; n += 1;
      }));
      const walk = ['west', 'east'].map((side) => routeLength(PLAYER_HALF, side));
      if (walk.some((x) => !(x > 200))) throw new Error('not a maze: the walk is ' + walk);
      return { towers:n, walk };
    }, s);
    // play on to the wave, with the creeps tough enough to reach the maze, and stop where the reaction shows best
    const got = await page.evaluate((s) => {
      const midX = COLS / 2, fresh = new WeakSet(); let best = null, steps = 0;
      const real = spawnCreep; spawnCreep = function (...a) { const r = real.apply(this, a), c = creeps[creeps.length - 1]; if (c && !c.air && !fresh.has(c)) { fresh.add(c); c.hp = c.maxHp = c.maxHp * (s.tough || 70); } return r; };
      while (steps < 30000 && !matchOver) {
        simulate(1 / 30); steps += 1; if (steps % 90 === 0) document.querySelectorAll('.wave-grade').forEach((e) => e.remove()); player.lives = 100; if (enemy) enemy.lives = 100; if (steps % 30 === 0) { effects.length > 400 && effects.splice(0, effects.length - 400); }
        if (wave < s.wave || steps < (s.after || 0) || creeps.some((c) => c.air && c.half === PLAYER_HALF) || /leak/.test(document.getElementById('arena-log').textContent) || [0, 1].some((k) => (WAVES[wave - 1 + k] || {}).air)) continue;   // a flying wave ignores the maze and badges the towers that cannot reach it
        const mine = creeps.filter((c) => c.half === PLAYER_HALF && c.hp > 0), inMaze = mine.filter((c) => s.lane ? c.y > RIVER_BOT + 3 : c.y > RIVER_BOT + 15 && Math.abs(c.x - midX) < 11).length;
        if (s.sends ? inMaze >= 5 && mine.length >= 14 : inMaze >= 5 && mine.length >= (s.zoom ? 8 : 18) && !document.querySelector('.wave-grade') && effects.some((e) => e.rx && e.text === s.want && e.until - simTime < .85 && e.until - simTime > .6 && (s.lane ? e.y > RIVER_BOT + 5 && e.y < RIVER_BOT + 20 : Math.abs(e.x - midX) < 8 && e.y > RIVER_BOT + 15))) { const e = effects.find((x) => x.rx && x.text === s.want && x.until - simTime > .6 && (s.lane ? x.y > RIVER_BOT + 5 && x.y < RIVER_BOT + 20 : Math.abs(x.x - midX) < 8)); best = { wave, inMaze, steps, at:e && [e.x, e.y] }; break; }
      }
      player.gold = 1840 + s.wave * 97; player.lumber = 3; if (s.sends) { player.shrine = 2; player.gold = 6200; }
      simulate = () => {}; renderHud(); renderFrame();
      for (const e of effects.slice()) if (/^R\d+$/.test(e.text || '')) effects.splice(effects.indexOf(e), 1);   // rank-up numbers left over from the fast-forward
      if (s.left) { const v = document.getElementById('map-viewport'); camAnim = null; mapZoomScale = 1.42; mapOffsetX = 2 - frameBase.left; mapOffsetY = v.clientHeight - 26 - frameBase.top - frameBase.height * 1.42; applyMapTransform(); renderFrame(); }   // one whole route, river to flag
      if (s.zoom && best && best.at) {   // closer on the reaction
        const v = document.getElementById('map-viewport'); camAnim = null; mapZoomScale = s.zoom;
        const cx = s.lane ? Math.max(best.at[0], 7) : best.at[0] < midX ? Math.min(best.at[0] + 3, midX) : Math.max(best.at[0] - 3, midX);
        mapOffsetX = v.clientWidth / 2 - frameBase.left - cx / COLS * frameBase.width * s.zoom;
        mapOffsetY = v.clientHeight * .5 - frameBase.top - (best.at[1] + 1) / ROWS * frameBase.height * s.zoom;
        applyMapTransform(); renderFrame();
      }
      if (s.sends) setMobileTacticalPanel('sends', true);
      return best || { failed:true, wave, steps, matchOver };
    }, s);
    console.log(s.file, r, got);
    await page.evaluate(() => { document.querySelectorAll('.toast, .wave-grade, .pause-pill').forEach((e) => { e.style.visibility = 'hidden'; }); });
  }
  await page.waitForTimeout(700);
  const png = await page.screenshot(); if (errs.length) console.log('page errors', errs.slice(0, 3));
  await page.context().close(); return png;
}

(async () => {
  const browser = await chromium.launch(); fs.mkdirSync(OUT, { recursive:true });
  for (const s of SHOTS.filter((x) => !only.length || only.includes(x.n))) {
    const png = await screen(browser, s);
    const page = await (await browser.newContext({ viewport:{ width:440, height:956 }, deviceScaleFactor:3 })).newPage();
    await page.route('**/*', (r) => { const u = new URL(r.request().url()); return u.pathname === '/frame' ? r.fulfill({ contentType:'text/html', body:frame(s, png) }) : r.fulfill({ path:path.join(WWW, u.pathname) }); });
    await page.goto('https://app.local/frame'); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(200);
    await page.screenshot({ path:path.join(OUT, s.file + '.jpg'), type:'jpeg', quality:92 }); await page.context().close();
  }
  await browser.close();
})();
function frame(s, png) {
  return `<!doctype html><link rel="stylesheet" href="/fonts.css"><style>
    *{box-sizing:border-box;margin:0} body{width:440px;height:956px;overflow:hidden;font-family:Manrope,sans-serif;text-align:center;color:#f4f8ff;background:radial-gradient(120% 55% at 50% 12%,${s.tint},#0a101d 78%)}
    h1{font-size:43px;font-weight:800;letter-spacing:-.045em;padding-top:44px;line-height:1.1;white-space:nowrap} p{font-size:17px;font-weight:500;color:#c3d0e6;margin-top:9px;letter-spacing:-.01em}
    .ph{position:absolute;left:36px;top:158px;width:368px;height:782px;padding:8px;border-radius:44px;background:linear-gradient(160deg,#46507a,#242c4a);box-shadow:0 30px 70px #000b,inset 0 0 0 1.5px #6a76a4}
    .ph img{display:block;width:352px;height:766px;object-fit:cover;object-position:top;border-radius:34px}</style>
    <h1>${s.title}</h1><p>${s.sub}</p><div class="ph"><img src="data:image/png;base64,${png.toString('base64')}"></div>`;
}
