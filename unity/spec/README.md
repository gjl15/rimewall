# unity/spec: generated, do not edit

Exported from the web game (`test/index.html`) by `node tools/port/export.js`. CI's `unity-port` workflow fails a PR if this folder no longer matches the game (`--check`).

## data/
Every number the port needs, as the game holds it at load time.

| File | Contents |
|---|---|
| `races.json` | 21 entries in wire order (a race's index is in multiplayer rows and synergy tier codes): 20 elements in play, and Dark, `retired:true` with `mergedInto:'light'` and a `tierMap` for its old rungs, since Light and Dark became Twilight (2026-12-19). A port shows and builds only the unretired ones. Kraken (the 21st entry, 2027-01-01) carries `noCombos:true`: it has no synergy towers and no reactions of its own |
| `towers.json` | Every element's tower line (`byElement`), the Bulwark Stake, Water Polo, Water's constants. Earth (6), Wood (7) and Metal (7) towers carry `fieldSkill:true` and `special:'<element>Skill<slot>'`: their behaviour is code, the `trio` module (Abdy's Bulwark 65). Kraken's six towers carry `special:'krakenslap'` and their own fields (`reach`, `windup`, `tipLen`, `tipMult`, `up`, `upH`, `halfW`, and on some rungs `grip`, `sweep`, `ink`, `goo`, `shockR`, `shockMult`, `call`, `hitStop`, `groundOnly`): an arm lies along the lane beside it for `reach` cells, and its behaviour is code, the `kraken` module. `eyes`, `tint` and `belly` are drawing only |
| `synergy.json` | All 684 synergy towers (four for each of the 171 pairs) (`towers[].key` is `lead\|tier`: 100+ primary, 200+ specialist), `kits`, `pairRules` (308 signatures), constants |
| `sends.json` | 46 sends, shrine and lumber constants |
| `waves.json` | 25 base waves, period, loop and late-growth constants |
| `reactions.json` | 171 reactions, one for every pair of the 19 elements that combine (every element in play but Kraken): primer, trigger, description. Behaviour is code: see `runReaction` |
| `armor.json` | Armour classes, the element-vs-class matrix, the reduction formula |
| `economy.json` | `TRAIT` and the income constants |
| `board.json` | The default board: dimensions, terrain rows (codes in `terrainCodes`), buildable masks per half, spawns, routes |

## golden/
Inputs and the exact outputs the web game produced. Core's tests must reproduce them (see `unity/AGENT-BRIEF.md` for tolerances).

| File | Function |
|---|---|
| `rng.json` | `seedRng` + `rng`, the first 20 values for 4 seeds |
| `armorReduction.json` | `armorReduction(armor)` |
| `elementVsClass.json` | `ATTACK_PROFILE` resolved to a multiplier per element and class |
| `waveHpMult.json`, `waveDefFor.json` | Wave scaling 1–80 and the resolved wave definitions 1–75 |
| `towerMaxHp.json` | `towerMaxHp(def, tier, level)` for every tower line and synergy tower |
| `sendRoi.json`, `incomePayout.json` | Send payback and the income payout curve |
| `routes.json` | `routeLength` on the empty board and on six seeded random mazes, with the cells refused because they would seal a lane |
