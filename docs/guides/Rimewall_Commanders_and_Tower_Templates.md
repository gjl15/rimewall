# Rimewall | Commander profiles and tower templates

**Review handoff · December 21, 2026**

A player can sketch a maze, build from it one tower at a time, then compare the results of different layouts and builder pairs. The private prototype extends [the test game at 7e17197](https://github.com/gjl15/rimewall/blob/7e171975f87f54ac8a87ad8420e8c10100cfe3fe/test/index.html). This document includes the complete West layout and expected results. The GitHub change adds documentation only. The public game and its hosting are unchanged.

**For Gene’s review** — Can the map controls fit the current build flow? Which service should own profile saves and validate ranked results? The [integration notes](#integration-notes) and [playtest checklist](#playtest-checklist) describe what a port needs. The [West map](#wood-and-water-in-the-west) and [importable JSON](#importable-west-layout) can be reviewed without access to the private game.

## From plan to tower

1. From home, select **Try west template**. A solo match opens paused with Wood. Water uses the usual two starting lumber. The overlay spends no gold and places no towers.
2. Double-tap **column 4, row 11** to open Thorn Tree. On desktop, double-click. A single tap identifies the marker. Two taps on the same marker less than 450 ms apart open its menu.
3. Choose **Inspect** to see damage, speed, range, targeting and special effects. Choose **Create tower** to spend 5 gold on this Thorn Tree. The real tower now handles normal taps.
4. To try another layout, open **Build → Templates**. Choose **West**, **Centre**, **East** or **Your half**. Select **New plan**, pick a tower and tap cells. In Edit, tapping one of your own towers copies it to the plan. **Capture** instead copies all your towers inside the chosen zone. Capture is also available after a match.
5. Use **Save** to name the layout. **Load overlay** opens a working copy. Use **Update saved** to keep changes or **Save as new** to keep both versions. Use **Hide** and **Show** to toggle the overlay.

| Marker action | What changes |
| --- | --- |
| Inspect | Opens the tower details, including requirements. Previewing a locked builder is free. |
| Create tower | Checks the builder, partner, resources, terrain, occupancy, moving creeps and both routes. A failed build spends nothing. |
| Replace | Changes the planned tower on that cell. The new choice costs gold only when built. |
| Remove from overlay | Removes the marker from the working plan. The real tower stays. **Undo** restores the edit. Save to keep it. |

In solo play the window restores the previous pause state when closed. Online play continues while the window is open. Check the cell again on confirmation because another player or a creep may have moved into it.

## Commander and saved plans

Open **Commander** before the match. Choose a unique name of 2–16 characters, starting with a letter or digit. Spaces, hyphens and underscores are allowed after the first character. **Guest** is reserved. Enter the same four letters or digits twice. Both the name and the code ignore case.

| Situation | What the player should do |
| --- | --- |
| Already have a guest layout | Tap the commander name → **Bring over a guest plan**. Copy the layout. The original stays in that browser. |
| Switch devices | Sign into the same hosting account, open **Commander → I already have a commander** and unlock with the same name and game code. |
| Edit on two devices | Check the save status. If both devices changed the same plan, look for a separate local copy before removing either version. |
| Share or back up a layout | **Export** produces JSON with tower choices and positions. On the other device use **Import JSON**, review the working copy and save it. Resources, ranks and upgrades stay with the match. |
| Finish on a shared device | Use **Lock & switch**. A tab can remain unlocked for up to 24 hours. |

Guest plans and results live in that browser. Clearing site data can erase them. Only completed commander games enter the private standings. Earlier guest results and unfinished games stay out of the rankings.

## Reading the results

Use **Match stats** in the game menu, **Match report & career** at the end or **Stats** at home. Filter by mode before comparing strategies.

| View | Counting rule |
| --- | --- |
| Career | Wins, losses, win and loss rates, active playtime excluding pauses, lives lost, mob kills, best wave, HP damage, gold and lumber earned. Losing three lives to one mob counts as three lives lost. |
| Builders | The starter is recorded at game time zero. Record the first partner’s time and wave. Count picks, wins, losses and rates separately for starters, partners and ordered pairs. Wood → Water differs from Water → Wood. Later rotations add no picks. |
| Towers | Count each successful placement once, including towers later sold. Show the top five and the full list by tower. Markers, upgrades and allied towers add no placements. |
| Templates | Assign the match to the last named overlay loaded or saved. Compare games and win rate by name. The label records which plan was used, even if the player built only part of it. Name variations separately. |
| Income | Track gold and lumber earned, income per minute, peak total income and peak income from regular sends. Exclude opening funds, sale refunds and purchased lumber from earnings. |
| Sends | Separate orders, units ordered and units confirmed through. One purchase can cover both lanes. Group breakthroughs by unit and arrival wave, with the first hit time. Classic Wars uses time. **Roster sends** has a reserved section with tracking off. |

### Economy and damage

- **Actual DPS** = credited HP removed ÷ elapsed game seconds. Apply armor first and cap credit at remaining HP. A 100-damage hit on a target with 13 HP earns at most 13 damage.
- **Gold per DPS** = tower and upgrade gold spent ÷ actual DPS. A 1,200-gold defense that removes 36,000 HP in 120 seconds delivers 300 DPS at 4 gold per DPS. Across games, divide combined spending by the sum of each match’s DPS. Compare like modes at similar game times.
- **Send income** isolates the additional payout after diminishing returns. For gold, subtract the payout without ordinary sends from the payout with them. Queued orders count immediately. Queued gold income begins when the units launch. Keep fractional lumber credit.
- **Recovery** = income already paid from sends ÷ resources spent on those sends, shown separately for gold and lumber. Spending 200 gold and collecting 150 gives 75% gold recovery. At 100% that resource has paid for itself.
- **Milestones** capture income, send contribution, cumulative gold, DPS, cost per DPS, lives lost, kills and orders at wave starts, elapsed minutes and the finish. Classic Wars uses the game clock.

**Ranks** lists up to 100 commanders. Compare wins, win rate, best wave, kills, best score or peak send gold or lumber per minute. Check games played alongside win rate. Match reports retain the payout interval. Rankings use `peak per payout × 60 ÷ payout seconds`. Classic Wars pays every 15 seconds. Waves vs rival, Roster Wars and Survival use 10 seconds. For example, 15 gold every 15 seconds and 10 gold every 10 seconds both give 60 gold per minute.

## Integration notes

The prototype uses a buildless game client and a private service for saved profiles. The service binds each commander to a signed-in account. The short code unlocks a profile within that account. A public port needs its own trusted identity and storage service. Static hosting alone can support local plans and JSON exchange.

| Boundary | Behavior to preserve |
| --- | --- |
| Map and build checks | Draw markers separately from real towers and pathfinding. Call the game’s normal `buildAt` path on confirmation. Avoid triggering quick-build on the neighboring cell after a missed second tap. |
| Ownership | Keep guest storage separate. Require the signed-in owner and an active unlock for private records. Rate-limit code attempts. Share only aggregate standings with other players. |
| Plan sync | Load a revision with each collection. Reject stale saves, merge independent edits and preserve conflicting changes as separate copies. Allow retry after a failed sync. |
| Results | Use one match ID per commander and completed game. Retrying an upload must leave a single result. Read all history pages before calculating lifetime rates. |
| Multiplayer | Match a breakthrough to the sending player, destination seat, match, order, unit and individual body. Ignore repeats. Missing receipts leave the count unconfirmed. Shared life loss cannot identify the sender. |

**Decision before public rankings.** The prototype accepts game-reported results. Decide which results the server can verify and whether unverified matches belong on a separate board. Both multiplayer clients need compatible receipt handling.

## Playtest checklist

The private build passed 28 automated checks, including 21 template, profile and stats checks and seven Survival and synergy regression checks. Two simulated clients exercised profile sync. Live multiplayer on two physical devices remains open.

- [ ] Start West, inspect C4/R11, then build it. Expect one Thorn Tree, 5 gold spent and no unrelated placements.
- [ ] Try an unaffordable tower, a locked pair, an occupied cell and a route-closing placement. Each refusal must preserve the balance and the marker.
- [ ] Capture West beside an ally. Reload on a second device. Check that allied and out-of-zone towers are absent, then edit the same saved plan on both devices.
- [ ] Play Wood → Water and Water → Wood. Confirm two distinct pair records. Retry one completed upload and confirm there are still two games.
- [ ] Send one Scout order with two units. Let one through on wave 7. Expect one order, two units and one confirmed breakthrough on wave 7, even if the receipt arrives twice. Repeat on two devices with the host and guest roles reversed.
- [ ] Launch a roster unit and let it through. Ordinary orders and breakthrough counts should stay unchanged.

## Wood and Water in the West

The starter reconstructs only the West zone of the Wave 45 game. Count columns from the left edge of the playable floor and rows down from the river. Rows 1–8 are empty. A dot means no planned tower. Keep the flag at **C4/R19** open. **RF? at C4/R14** is the one estimate because a combat effect obscured the cell. The gold dot in the game marks it for replacement.

| Row | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
| ---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 9 | · | MI | RF | WH | IS | IA | MA | SS | VW | BL | RB | WT | CA |
| 10 | · | GE | · | · | · | · | · | · | · | · | · | · | WH |
| 11 | · | TS | · | TT | RB | MI | TO | WH | RF | RF | SS | · | RF |
| 12 | · | WH | · | WT | · | · | · | TS | RF | TT | · | · | TS |
| 13 | · | TO | · | · | · | TT | · | GE | RB | · | · | WH | · |
| 14 | · | MI | TO | RF? | RB | · | · | · | · | · | MI | · | · |
| 15 | · | VW | WH | CA | · | · | VW | · | · | WH | · | · | · |
| 16 | · | RB | WT | · | · | RB | · | · | RF | · | · | · | · |
| 17 | · | · | · | · | BL | · | · | MI | · | · | SS | · | · |
| 18 | · | · | CA | WT | · | · | TS | · | · | MW | · | · | · |
| 19 | · | · | MI | · | · | WH | · | · | RB | · | · | · | · |
| 20 | · | · | WH | TO | RF | · | · | TT | · | · | · | · | · |
| 21 | · | · | · | · | · | · | VW | · | · | · | · | · | · |
| 22 | · | · | · | · | · | RB | · | · | · | · | · | · | · |
| 23 | · | · | · | · | BL | · | · | · | · | · | · | · | · |
| 24 | · | · | CA | WT | · | · | · | · | · | · | · | · | · |

| Wood (31) | Water (33) | Wood + Water (4) |
| --- | --- | --- |
| **TT** Thorn Tree × 4 | **WH** Whirlpool × 9 | **IS** Irrigation Sluice × 1 |
| **RB** Rootbinder × 8 | **MI** Mist × 6 | **IA** Irrigation Sluice Assault × 1 |
| **SS** Seedspitter × 3 | **GE** Geyser × 2 | **MA** Mangrove × 1 |
| **VW** Vineweaver × 4 | **TO** Torrent × 4 | **MW** Mangrove Ward × 1 |
| **BL** Blossom × 3 | **TS** Tsunami × 4 |  |
| **CA** Canopy × 4 | **RF** Rainfall × 8 |  |
| **WT** Worldtree × 5 |  |  |

**Replay check.** On an otherwise empty standard board with enough test gold, the 68 markers cost **13,040 gold** at base prices. West increased from **62 to 108 steps**. East stayed at **62**. Both paths remained open. The layout shows the finished maze. Choose a purchase order that fits the available gold.

## Importable West layout

Expand the block and copy the JSON into `Wood_Water_West.json`. Use **Build → Templates → Import JSON** on the standard board, then save a personal copy. Survival uses a different board size.

The format uses one-based columns (`x`) and zero-based row offsets from the river (`y`). C4/R14 is `x = 4, y = 13`. Numeric `kind` values are zero-based tower indices. Pair and specialist strings name the partner. Reject unknown towers, invalid coordinates, duplicate cells, protected ground and mismatched board dimensions.

<details>
<summary>Wood + Water · West — 68 markers, format v1</summary>

```json
{
  "v": 1,
  "name": "Wood + Water · West",
  "zone": "west",
  "width": 41,
  "depth": 26,
  "marks": [
    {"x":2,"y":8,"id":"water","kind":2},
    {"x":3,"y":8,"id":"water","kind":7},
    {"x":4,"y":8,"id":"water","kind":1},
    {"x":5,"y":8,"id":"water","kind":"pair-wood"},
    {"x":6,"y":8,"id":"water","kind":"specialist-wood"},
    {"x":7,"y":8,"id":"wood","kind":"pair-water"},
    {"x":8,"y":8,"id":"wood","kind":2},
    {"x":9,"y":8,"id":"wood","kind":3},
    {"x":10,"y":8,"id":"wood","kind":4},
    {"x":11,"y":8,"id":"wood","kind":1},
    {"x":12,"y":8,"id":"wood","kind":6},
    {"x":13,"y":8,"id":"wood","kind":5},
    {"x":2,"y":9,"id":"water","kind":4},
    {"x":13,"y":9,"id":"water","kind":1},
    {"x":2,"y":10,"id":"water","kind":6},
    {"x":4,"y":10,"id":"wood","kind":0},
    {"x":5,"y":10,"id":"wood","kind":1},
    {"x":6,"y":10,"id":"water","kind":2},
    {"x":7,"y":10,"id":"water","kind":5},
    {"x":8,"y":10,"id":"water","kind":1},
    {"x":9,"y":10,"id":"water","kind":7},
    {"x":10,"y":10,"id":"water","kind":7},
    {"x":11,"y":10,"id":"wood","kind":2},
    {"x":13,"y":10,"id":"water","kind":7},
    {"x":2,"y":11,"id":"water","kind":1},
    {"x":4,"y":11,"id":"wood","kind":6},
    {"x":8,"y":11,"id":"water","kind":6},
    {"x":9,"y":11,"id":"water","kind":7},
    {"x":10,"y":11,"id":"wood","kind":0},
    {"x":13,"y":11,"id":"water","kind":6},
    {"x":2,"y":12,"id":"water","kind":5},
    {"x":6,"y":12,"id":"wood","kind":0},
    {"x":8,"y":12,"id":"water","kind":4},
    {"x":9,"y":12,"id":"wood","kind":1},
    {"x":12,"y":12,"id":"water","kind":1},
    {"x":2,"y":13,"id":"water","kind":2},
    {"x":3,"y":13,"id":"water","kind":5},
    {"x":4,"y":13,"id":"water","kind":7,"estimate":true},
    {"x":5,"y":13,"id":"wood","kind":1},
    {"x":11,"y":13,"id":"water","kind":2},
    {"x":2,"y":14,"id":"wood","kind":3},
    {"x":3,"y":14,"id":"water","kind":1},
    {"x":4,"y":14,"id":"wood","kind":5},
    {"x":7,"y":14,"id":"wood","kind":3},
    {"x":10,"y":14,"id":"water","kind":1},
    {"x":2,"y":15,"id":"wood","kind":1},
    {"x":3,"y":15,"id":"wood","kind":6},
    {"x":6,"y":15,"id":"wood","kind":1},
    {"x":9,"y":15,"id":"water","kind":7},
    {"x":5,"y":16,"id":"wood","kind":4},
    {"x":8,"y":16,"id":"water","kind":2},
    {"x":11,"y":16,"id":"wood","kind":2},
    {"x":3,"y":17,"id":"wood","kind":5},
    {"x":4,"y":17,"id":"wood","kind":6},
    {"x":7,"y":17,"id":"water","kind":6},
    {"x":10,"y":17,"id":"wood","kind":"specialist-water"},
    {"x":3,"y":18,"id":"water","kind":2},
    {"x":6,"y":18,"id":"water","kind":1},
    {"x":9,"y":18,"id":"wood","kind":1},
    {"x":3,"y":19,"id":"water","kind":1},
    {"x":4,"y":19,"id":"water","kind":5},
    {"x":5,"y":19,"id":"water","kind":7},
    {"x":8,"y":19,"id":"wood","kind":0},
    {"x":7,"y":20,"id":"wood","kind":3},
    {"x":6,"y":21,"id":"wood","kind":1},
    {"x":5,"y":22,"id":"wood","kind":4},
    {"x":3,"y":23,"id":"wood","kind":5},
    {"x":4,"y":23,"id":"wood","kind":6}
  ]
}
```

</details>
