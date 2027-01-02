# Unity port: tasks

Each task: **Depends**, **Reference** (JS functions in `test/index.html` and spec files), **Deliver**, **Accept** (how the reviewer decides). Claude refines later tasks as earlier ones land; anything below U3 is deliberately coarse until Gate A.

Tasks marked *(Claude)* are the orchestrator's: usually a new golden file or spec export that a later Astra task tests against. Astra skips them.

---

## U0: Foundations

### U0.1 Core library, test project, CI green
- **Depends:** none
- **Deliver:**
  - `unity/Core/` with only `.cs` files, a Unity asmdef (`Rimewall.Core`, `noEngineReferences: true`) and a UPM `package.json` (`com.rimewall.core`).
  - `unity/Core.Build/Rimewall.Core.csproj` (`netstandard2.1`, C# 9) that compiles `../Core/**/*.cs`. Build output stays out of `unity/Core`, so Unity never imports a `bin/` or `obj/`.
  - `unity/Core.Tests/Rimewall.Core.Tests.csproj` (`net8.0`, NUnit 3, Newtonsoft.Json) referencing it.
  - `unity/Rimewall.Port.sln`.
  - `SpecPaths.Root`, which finds `unity/spec` by walking up from the test assembly.
- **Accept:**
  - CI `unity-port` workflow runs `dotnet test unity/Core.Tests` and it passes.
  - A smoke test loads `unity/spec/manifest.json` and asserts `synergy == 760`, `sends == 46`, `waves == 25`, `reactions == 190`. (46 since the Siege Drake, `45e3df1`; it was 45 when U0.1 was written. 760 and 190 since Kraken joined the combo system on 2027-01-02; they were 684 and 171 from 2026-12-19, when Light and Dark became Twilight.)

### U0.2 Unity project skeleton
- **Depends:** U0.1
- **Deliver:**
  - `unity/Rimewall/`: a Unity 6 LTS, URP, portrait-only project.
  - `Packages/manifest.json` references Core as `"com.rimewall.core": "file:../../Core"`, plus `com.unity.nuget.newtonsoft-json`.
  - An editor menu **Rimewall ▸ Sync spec** that copies `unity/spec/data/*.json` into `Assets/StreamingAssets/spec/`.
  - One empty scene `Arena.unity` that loads the spec through Core at startup and logs the counts.
- **Accept:**
  - Screenshot of the Console showing the counts.
  - The project opens with no compile errors.
  - No `Library/`, `Temp/` or `UserSettings/` committed (`.gitignore` already covers them).

---

## U1: Core parity (pure functions, golden-tested)

### U1.1 Deterministic RNG
- **Reference:** `seedRng`, `rng` (mulberry32)
- **Golden:** `spec/golden/rng.json`
- **Deliver:** `Rng` class: `Seed(uint)`, `Next() → double`.
- **Accept:** every value in the golden matches exactly (`==` on doubles), for all four seeds.

### U1.2 Spec model and loader
- **Reference:** `spec/data/*.json`
- **Deliver:**
  - Typed models for races, tower defs (including `special` and its parameters as a raw `JObject` where the shape varies), sends, waves, reactions, armour, economy, board and synergy.
  - `Spec.Load(path)`.
- **Accept:**
  - Counts match the manifest.
  - Spot checks: Ice tier 0 cost and damage, the `scout` send cost and income, wave 25 HP, `ice|101` named "Steam Vent".
  - A test that round-trips every tower def without losing a field the JS uses (list the ignored fields explicitly in the test).

### U1.3 Armour and the element matrix
- **Reference:** `armorReduction`, `ATTACK_PROFILE`, `ARMOR_RULES`; the armour part of `applyDamage`
- **Golden:** `armorReduction.json`, `elementVsClass.json`
- **Deliver:** `Damage.ArmorReduction(double)`, `Damage.ClassMultiplier(element, armorClass)`.
- **Accept:** goldens match. Chaos and Crystal always give 1.

### U1.4 Economy and scaling
- **Reference:** `incomePayout`, `incomePayoutExact`, `goldIncomePerCycle`, `sendRoi`, `waveHpMult`, `waveDefFor`, `towerMaxHp`
- **Golden:** `incomePayout.json`, `sendRoi.json`, `waveHpMult.json`, `waveDefFor.json`, `towerMaxHp.json`
- **Accept:** every golden entry matches: integers exactly, doubles to 1e-9 relative.

### U1.5 Board
- **Reference:** `deriveBoard`, `buildBaseTerrain`, `isBuildableCell`, `BOARD_SIZES`, `ROUTES`, `SPAWNS`
- **Deliver:** `Board.Create(sizeKey)`, which derives the grid exactly as the JS does. Port the logic; do not load the exported grid.
- **Accept:**
  - The derived terrain rows equal `spec/data/board.json` `terrain`.
  - The buildable masks equal `buildable.south` and `buildable.north`.
  - Spawns and routes are equal.

### U1.6 Pathfinding and the seal rule
- **Reference:** `findPath`, `routeLength`. Note its neighbour order and diagonal rules: shortest *lengths* must match exactly, though the cells may differ on ties.
- **Golden:** `routes.json`
- **Deliver:** `Pathing.FindPath`, `Pathing.RouteLength(half, side)`.
- **Accept:**
  - The empty board lengths match.
  - For each seeded maze, place the `placed` cells in order (a Stone tier-0 tower each) and the four lengths match exactly.
  - Placing any `refusedBecauseSealed` cell after its predecessors makes a route `null`.
  - Pathing 250 towers' worth of routes stays under 2 ms (Release build, CI machine).

---

## U2: Headless simulation slice (two elements, one board)

### U2.0 *(Claude)* Scenario goldens from the web game
Claude adds `spec/golden/sim-*.json`: fixed seed, fixed build script, fixed send script. Each records the per-second state of the web game, with creeps alive, leaks, kills, gold, income and lives, for an empty board, an Ice/Fire maze, and a maze plus sends. Astra's U2.6 tests against these.

### U2.1 Match, clock and creeps
- **Depends:** U1.*
- **Reference:** `simulate` (tick order), `queueWaveSpawns`, `launchNextWave`, `updateCreep` (walking, path following, leaking), `creepGoals`, `ensurePath`, `WAVE_PERIOD`
- **Deliver:**
  - `Match` with `Step()` at 1/30 s.
  - Waves spawn and walk the routes; a leak costs lives.
- **Accept:** on an empty board, every wave-1 creep leaks, and the leak times are within 0.2 s of `sim-empty.json`.

### U2.2 Ice and Fire towers
- **Reference:** `updateTower` (targeting, cooldown), `resolveProjectileHit`, `applyDamage` (no shields or painter yet), bounty on kill, `towerLiveStats`
- **Deliver:** every tier of Ice and Fire, with their specials as the spec defines them: slow, burn, splash.
- **Accept:** unit tests per special, and kill counts on `sim-icefire.json` within ±5%.

### U2.3 Placement, selling and the trap rule
- **Reference:** `buildAt`, `probeTowerPlacement`, `towerTrapsCreep`, `creepOverlapsCell`, `creepUnstick`
- **Accept:** tests for each refusal reason (sealed lane, trapped creep, creep on cell), and a refund test.

### U2.4 Income and sends
- **Reference:** `deriveEconomy`, `payIncome`, `INCOME_PERIOD`, `spawnSend`, `SEND_LIVE_CAP` and the send queue
- **Accept:** gold, income and lives curves within ±2% of `sim-sends.json`.

### U2.5 Marks and the first reaction (SHATTER)
- **Reference:** element marks in `applyDamage` and `updateTower`, `runReaction`, `runReactionParts`, the `shatter` entry of `REACTIONS`
- **Accept:** a unit test where Ice marks and Fire triggers: 2.5× bonus damage, a slow on up to 5 nearby, the mark spent, and at most once per second per creep.

### U2.6 Scenario parity
- **Accept:** all `sim-*.json` scenarios are within the stated tolerances in CI. Core `Step()` takes under 4 ms with 360 creeps and 250 towers (benchmark test, Release).

---

## U3: Unity vertical slice (one board, Ice and Fire, playable on iPhone)

### U3.1 Board view
- **Deliver:**
  - Board meshes from Core's grid: floor, cliff, river, gate, shrine.
  - A portrait camera that fits the board at 390×844, with pinch zoom, pan and reset.
- **Accept:**
  - Screenshots at 390×844 and 430×932.
  - 60 fps on the empty board.
  - The look follows `ART-DIRECTION.md`. 3D is welcome; readability at board scale is not optional.

### U3.2 Creeps, towers and projectiles
- **Deliver:**
  - Pooled views interpolated between Core steps.
  - HP bars, a slow tint, a burn effect and the Shatter effect.
- **Accept:** a profiler capture showing 360 creeps and 250 towers at 60 fps on an iPhone 12-class device, or the closest device Abdy has. Mark it **NEEDS ABDY** for the device run.

### U3.3 Build and sell input
- **Deliver:**
  - Tap a tier, see a ghost, tap a cell to build.
  - An illegal cell shows why (seals a lane, traps a creep, occupied).
  - Tap a tower to sell.
- **Accept:** a video of building a maze on a phone viewport.

### U3.4 HUD and sends
- **Deliver:**
  - Top bar: gold, lives, wave and timer, income.
  - A sends panel with the first six sends.
  - Respects iOS safe areas.
  - All text at least 11 pt, tap targets at least 44 pt.
- **Accept:** screenshots, and the HUD never covers the board's play area.

### U3.5 Rival AI (minimal)
- **Reference:** `updateComputer`, as a build plus send loop only
- **Accept:** a 10-minute headless match against it ends, and the AI never seals its lanes.

### U3.6 iOS device build: **NEEDS ABDY**
- **Deliver:** an Xcode build from Unity that Abdy installs on his phone.
- **Accept:** Abdy plays one match and reports fps, feel and bugs on the queue issue.

### **GATE A:** Gene and Abdy compare the Unity slice with the web build on a phone. The queue stops here until Gene posts `GATE A: go` (or a change of direction).

---

## U4: Content breadth *(refined after Gate A)*
- U4.1 All 20 elements' tower lines (Dark is retired into Twilight: it keeps its index, nothing else) and specials (`TOWERS`, `towerLiveStats`, per-element traits in `TRAIT`; Earth, Wood and Metal in the `trio` module; Kraken, added 2027-01-01, in the `kraken` module: arms that lie along the lane beside them, `special:'krakenslap'`)
- U4.2 Levels, upgrades, attunement and the Bulwark
- U4.3 All 46 sends, shrines, lumber, attackers
- U4.4 Creep roles: air, runner, regen, shield, warden, swarm, juggernaut, deathheal, boss
- U4.5 All 190 reactions, data-driven where the JS is. Kraken's 19 are all built from the shared parts (`fx`); an arm marks as Kraken through `elementHit` like any other tower
- U4.6 Synergy: all 760 towers from `synergy.json` (kits, partner touches, pair signatures, rally, setup, follow-through). The 38 Kraken-led ones are arms: shape `lane`, `special:'krakenslap'`, driven by the `kraken` module, and a slam is one strike (`synergyStrike`) on everything under the arm with the creep at the tip as its mark. Kraken's partner touch is a toss (`tossEvery`, `toss`)
- U4.7 Full rival AI (difficulties)

## U5: Game shell *(refined after Gate A)*
Home, lobby, modes, game menu and pause, Coach tutorial, Learn and the Elements chart, settings, saving and progression (element unlocks), audio and haptics, accessibility.

## U6: Multiplayer, **GATE B** first
Transport choice: Unity Netcode with a relay, Photon, or a custom WebSocket service. Lockstep on Core's deterministic `Step()` is the intended model.

## U7: Store, **GATE C** first
Icons, launch screen, privacy manifest and policy, TestFlight, App Store metadata, crash reporting.
