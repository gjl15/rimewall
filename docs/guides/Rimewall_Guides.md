# Rimewall guides

**Test build · 19 December 2026**

Choose a map to build from, look up an attack or compare the cost of sending units. The maps and combat results refer to the builds linked below.

This single-file edition includes searchable tables, placement coordinates and test results. The illustrated edition adds maps, tower galleries, attack effects and unit portraits.

| Guide | Start here | PDF reference |
| --- | --- | --- |
| [Maze playbook](#rimewall-maze-playbook) | 16 boards and 28 build orders for solo, 2v2, 3v3 and Survival | 62 pages |
| [Earth, Wood and Metal](#earth-wood-and-metal-field-guide) | Seven west-lane formations, tower effects and six alloy recipes | 12 pages |
| [Compendium](#rimewall-compendium) | 20 builders, 113 base towers, 190 pairings, 25 waves and 46 sends | 342 pages |

## Quick routes

- For a compact solo opening, try the [Wood and Ice diamond](#solo-diagonals-build). A 26-tower wall adds 42.4 cells to both ground routes.
- For 2v2, start with the [two spiral flanks](#2v2-spiral). Left builds row 13 in the shared cave. Right builds row 11.
- For 3v3, open the [double spiral](#3v3-double-spiral) or jump to the [left](#3v3-double-spiral-left-build), [center](#3v3-double-spiral-center-build) or [right](#3v3-double-spiral-right-build) build.
- For rules, compare [ranks](#tower-ranks-and-hit-costs), [element power](#element-power-and-attunement), [cooldowns](#control-cooldowns), [pairings](#pairing-index) and [proposed double picks](#preliminary-double-picks).
- For economy, compare the [neutral wave schedule](#neutral-wave-index), [send returns](#purchased-sends) and [Roster Wars](#roster-wars).

## Build references

The playbook and compendium use [db1be3122461](https://github.com/gjl15/rimewall/blob/db1be312246189af8944360c3a629a39e8d12df3/test/index.html). The Earth, Wood and Metal guide uses [a27f08e](https://github.com/gjl15/rimewall/blob/a27f08e57768dd2d82986593aa81394cfa3f5109/test/index.html#L2455-L3440). Keep each plan with its listed revision when comparing values. The 20 double picks are design proposals.

The playbook uses numeric column and row coordinates. In the west-lane diagrams, A1 corresponds to column 1, row 1. Numbers on those diagrams identify tower types. On the playbook grids they indicate build order.

The [test notes](#test-notes) explain the local simulations. Results exclude rival sends and multiplayer delay.

---

## Rimewall maze playbook

[All guides](#rimewall-guides) · [Compendium](#rimewall-compendium) · [Earth, Wood and Metal](#earth-wood-and-metal-field-guide)

**19 December 2026** · [Test build db1be3122461](https://github.com/gjl15/rimewall/blob/db1be312246189af8944360c3a629a39e8d12df3/test/index.html) · 16 maps · 28 builds · 20 builders

Choose your game mode and maze. Open the route to see the complete wall, or choose a position to get that player’s tower list and placement order.

[Build order](#how-to-build-a-plan) · [Coordinates](#board-coordinates) · [Cost and distance](#route-and-budget-comparison) · [Maze types](#four-ways-to-turn-a-pack) · [Synergy rules](#synergy-placement-and-timing)

**[Solo on the normal board](#solo-strategy)**

| Route | Solo |
| --- | --- |
| [Spiral](#solo-spiral) | [Ice + Fire](#solo-spiral-build) |
| [Double spiral](#solo-double-spiral) | [Water + Electricity](#solo-double-spiral-build) |
| [Box maze](#solo-box-maze) | [Earth + Metal](#solo-box-maze-build) |
| [Diagonals](#solo-diagonals) | [Wood + Ice](#solo-diagonals-build) |

**[2v2 with a shared center](#2v2-strategy)**

| Route | Left | Right |
| --- | --- | --- |
| [Spiral](#2v2-spiral) | [Wind + Fire](#2v2-spiral-left-build) | [Ice + Poison](#2v2-spiral-right-build) |
| [Double spiral](#2v2-double-spiral) | [Metal + Wind](#2v2-double-spiral-left-build) | [Water + Sports](#2v2-double-spiral-right-build) |
| [Box maze](#2v2-box-maze) | [Stone + Fire](#2v2-box-maze-left-build) | [Light + Dark](#2v2-box-maze-right-build) |
| [Diagonals](#2v2-diagonals) | [Wood + Metal](#2v2-diagonals-left-build) | [Water + Wind](#2v2-diagonals-right-build) |

**[3v3 with a center player](#3v3-strategy)**

| Route | Left | Center | Right |
| --- | --- | --- | --- |
| [Spiral](#3v3-spiral) | [Poison + Metal](#3v3-spiral-left-build) | [Ice + Wind](#3v3-spiral-center-build) | [Fire + Electricity](#3v3-spiral-right-build) |
| [Double spiral](#3v3-double-spiral) | [Water + Earth](#3v3-double-spiral-left-build) | [Beam + Chaos](#3v3-double-spiral-center-build) | [Wind + Electricity](#3v3-double-spiral-right-build) |
| [Box maze](#3v3-box-maze) | [Ninja + Ice](#3v3-box-maze-left-build) | [Wood + Earth](#3v3-box-maze-center-build) | [Stone + Gravity](#3v3-box-maze-right-build) |
| [Diagonals](#3v3-diagonals) | [Wood + Poison](#3v3-diagonals-left-build) | [Metal + Electricity](#3v3-diagonals-center-build) | [Water + Ice](#3v3-diagonals-right-build) |

**[Solo Survival](#survival-strategy)**

| Route | Solo |
| --- | --- |
| [Spiral](#survival-spiral) | [Crystal + Gem](#survival-spiral-build) |
| [Double spiral](#survival-double-spiral) | [Wind + Gravity](#survival-double-spiral-build) |
| [Box maze](#survival-box-maze) | [Tech + Beam](#survival-box-maze-build) |
| [Diagonals](#survival-diagonals) | [Wood + Water](#survival-diagonals-build) |

[Mix 2v2](#2v2-mixed-layouts) · [Mix 3v3](#3v3-mixed-layouts) · [Air defense](#air-defense) · [Isolated trials](#combat-trials) · [Waves 1–7](#seven-waves-from-an-empty-board) · [Repairs](#repair-priorities) · [Test notes](#test-notes)

### How to build a plan

Choose a game that lets you own both builders. Standard licensing uses your two starting lumber. A teammate’s license cannot unlock your synergy tower. Each player follows their own letters and numbers.

For the [solo Ice and Fire spiral](#solo-spiral-build), the center flag sits at **20,18**. Frostflick at A stands one square to its left and Kindler at B one square to its right.

| Stage | Placement order | Solo spiral total |
| --- | --- | --- |
| Opening | Buy A, B, C and D in order. The normal starting purse is 44g. | 40g |
| Core and early cells | Buy E and F. Buy all marked early numbers next. In this example E and F cost 85g together, then Skyfall Brazier at 12 costs 95g. | 220g |
| Full wall | Put a 4g Bulwark Stake at G. Fill the numbers in order with the repeat tower, skipping the early purchases. Fill late numbers with the repeat tower for now. | 372g |
| Late build | Replace G with the synergy tower. Replace the late numbers between packs. Sell one temporary tower at a time. | 1,750g |

All budgets are cumulative. The late price includes standard resale refunds. Never sell a turning tile while a pack crosses it.

### Board coordinates

Read each coordinate as **column, row** on your own side. Start with column 1 beside the left cliff and row 1 immediately below the river. Count right and down even when assigned north. Row 0 marks the river. Both approaches must reach their own side flag, the shared center flag and the crystal.

| Board | Floor | River exits | Side flags | Center | Crystal | Empty route |
| --- | --- | --- | --- | --- | --- | --- |
| Normal, 41 columns | 1–39 × 1–24 | 2,0 and 38,0 | 4,19 and 36,19 | 20,18 | 20,9 | 45.2 |
| Survival, 61 columns | 1–59 × 1–38 | 2,0 and 58,0 | 4,19 and 56,19 | 30,32 | 30,9 | 74.2 |

Leave the two cliff columns, bottom two rock rows, hatched rock, flags and the crystal’s three-cell harbor clear. Build only listed cells. In 2v2 each player owns a flank and part of the center. In 3v3 the columns are 1–13 for Left, 14–26 for Center and 27–39 for Right.

### Route and budget comparison

Compare the shorter lane first. Gain is the extra walking distance on that lane relative to the empty board. Distances use cells. Multiplayer prices cover the team.

| Plan | Tiles | Left | Right | Gain | Wall | Late |
| --- | --- | --- | --- | --- | --- | --- |
| [Solo spiral](#solo-spiral) | 45 | 121.7 | 105.1 | +59.9 | 372g | 1,750g |
| [Solo double spiral](#solo-double-spiral) | 48 | 80.3 | 72.3 | +27.1 | 319g | 1,218g |
| [Solo box maze](#solo-box-maze) | 64 | 84.9 | 84.9 | +39.7 | 579g | 1,905g |
| [Solo diagonals](#solo-diagonals) | 26 | 87.6 | 87.6 | +42.4 | 339g | 1,328g |
| [2v2 spiral](#2v2-spiral) | 68 | 94.2 | 94.2 | +49.0 | 489g | 1,752g |
| [2v2 double spiral](#2v2-double-spiral) | 82 | 76.6 | 76.6 | +31.3 | 713g | 2,020g |
| [2v2 box maze](#2v2-box-maze) | 90 | 94.8 | 105.1 | +49.6 | 864g | 3,197g |
| [2v2 diagonals](#2v2-diagonals) | 94 | 126.3 | 126.3 | +81.0 | 673g | 2,176g |
| [3v3 spiral](#3v3-spiral) | 121 | 175.4 | 153.1 | +107.9 | 863g | 2,199g |
| [3v3 double spiral](#3v3-double-spiral) | 192 | 151.1 | 143.1 | +97.9 | 1,476g | 4,122g |
| [3v3 box maze](#3v3-box-maze) | 154 | 111.4 | 111.4 | +66.1 | 1,069g | 3,630g |
| [3v3 diagonals](#3v3-diagonals) | 122 | 132.0 | 132.0 | +86.8 | 887g | 2,221g |
| [Survival spiral](#survival-spiral) | 79 | 187.8 | 206.2 | +113.6 | 905g | 4,167g |
| [Survival double spiral](#survival-double-spiral) | 96 | 140.9 | 140.9 | +66.7 | 915g | 2,662g |
| [Survival box maze](#survival-box-maze) | 69 | 135.2 | 135.2 | +61.0 | 753g | 4,741g |
| [Survival diagonals](#survival-diagonals) | 26 | 117.4 | 117.4 | +43.2 | 1,224g | 4,563g |

The 26-tower solo diamond holds walkers slightly longer than the 64-tower box. The 45-tower solo spiral buys another 17.5 cells on the shorter lane.

### Four ways to turn a pack

A walker can step diagonally only if both adjacent straight steps are open. A required flag lets you build a dead end that walkers must enter and leave again.

**[Spiral](#solo-spiral) · Wind around a flag**\
Start beside a required flag and grow a square hook. The pack walks into the coil, touches the flag and retraces the same corridor. Every gun along that corridor gets a second look. A single break near the inner turn can erase most of the detour.

**[Double spiral](#solo-double-spiral) · Thread two arms**\
One passage winds in and another carries the pack out. The two arms share a firing area but have separate mouths. Finish the outside rails before counting on the switchback. One missing end tile can turn a long coil into a straight walk.

**[Box maze](#solo-box-maze) · Stagger the doors**\
Each box has a deliberate opening. Offset the next gate so the pack has to turn along the wall. Splash works best when two adjacent corridors hold a pack at once. The solo box needs 38 more towers than the diamond. Watch for a straight line through several doors.

**[Diagonals](#solo-diagonals) · Join the corners**\
Towers touching at a corner block the squeeze between them. Alternating slanted walls force long runs. A diamond uses the same rule to wrap a flag with fewer towers. Leave enough space between parallel cuts for an orthogonal step at each bend.

### Solo strategy

**Defend both approaches**\
Start at the shared flag. A single tower there can hit walkers from either side, and the return toward the cave gives it another firing window.

**Start with diagonals**\
A 26-tower diamond buys 42.4 extra cells on both routes. Choose the spiral if you can build 45 towers and want more time against runners.

**One purse**\
Keep the opening below 44g. On the normal board, Waves pays 35g plus income every 10s. Spend the first two lumber on the second builder when standard licensing applies.

[Spiral](#solo-spiral) · [Double spiral](#solo-double-spiral) · [Box maze](#solo-box-maze) · [Diagonals](#solo-diagonals) · [All maps](#rimewall-maze-playbook)

#### Solo spiral

**Buy a second pass**\
The coil opens toward the right. West walkers travel farther to reach that opening, so the east pack is the useful warning that damage is falling behind.

**45 towers** · Left 121.7 cells · Right 105.1 cells · Full wall 372g · PDF p. 8

**Open cells and turns**\
Keep 16,14 open. The pack needs this turn on both the inward and outward passes. Protect the upper edge of the coil.

| Build | Pair | Tiles | A–D | Wall | Late |
| --- | --- | --- | --- | --- | --- |
| [Solo](#solo-spiral-build) | [Ice + Fire](#fire-and-ice) | 45 | 40g | 372g | 1,750g |

##### Solo spiral build

**[Ice + Fire](#fire-and-ice)** · 45 positions · PDF p. 9

Put Ice beside the flag and Fire opposite. On the return turn E splashes across the lane while F can ignite the same pack. Keep G between C and D.

**Shatter** spends the frost for a 2.5× bonus hit. Its steam slows up to five neighbors by 35% for 2s.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 40g | 220g | 372g | 1,750g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Frostflick | 19,18 | 10 | 5.5 | 1s |
| B | Kindler | 21,18 | 10 | 5.5 | 0.6s |
| C | Frostflick | 19,17 | 10 | 5.5 | 1s |
| D | Kindler | 21,17 | 10 | 5.5 | 0.6s |
| E | Snowball Launcher | 21,19 | 40 | 5.9 | 1s |
| F | Emberwhirl | 20,20 | 45 | 5.5 | 0.9s |
| G late | Frostfire Brazier | 20,17 | 340 | 5.5 | 0.9s |

**Early numbers** · 12 at 20,15 — Skyfall Brazier (95g)

**Wall** · Buy the 4g Stake at G (20,17). Fill numbers 1–38 with Bulwark Stake at 4g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 21,20 → 19,20 → 18,20 → 17,20 → 17,19 → 17,18 |
| 7–12 | 17,17 → 17,16 → 17,15 → 18,15 → 19,15 → 20,15 |
| 13–18 | 21,15 → 22,15 → 23,15 → 23,16 → 23,17 → 23,18 |
| 19–24 | 23,19 → 23,20 → 23,21 → 23,22 → 22,22 → 21,22 |
| 25–30 | 20,22 → 19,22 → 18,22 → 17,22 → 16,22 → 15,22 |
| 31–36 | 15,21 → 15,20 → 15,19 → 15,18 → 15,17 → 15,16 |
| 37–38 | 15,15 → 15,14 |

**Late replacements** · G takes Frostfire Brazier (Fire lead, damage). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 11 | 19,15 | Absolute Zero | 350 |
| 13 | 21,15 | Absolute Zero | 350 |
| 10 | 18,15 | Pyroclast Rod | 350 |

**Repair 10 first at 18,15.** Losing this tile can shorten one route by 43.4 cells.

[Route](#solo-spiral) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

#### Solo double spiral

**Split the approach and exit**\
Both packs enter at 24,21 and cross the flag horizontally. They return through 16,15 on the way to the crystal. The inner guns cover both directions.

**48 towers** · Left 80.3 cells · Right 72.3 cells · Full wall 319g · PDF p. 10

**Open cells and turns**\
The side rails at columns 15 and 25 stop a shortcut into the upper track. Check them before adding another damage tower.

| Build | Pair | Tiles | A–D | Wall | Late |
| --- | --- | --- | --- | --- | --- |
| [Solo](#solo-double-spiral-build) | [Water + Electricity](#electricity-and-water) | 48 | 40g | 319g | 1,218g |

##### Solo double spiral build

**[Water + Electricity](#electricity-and-water)** · 48 positions · PDF p. 11

A reaches C exactly two cells down. Place E on the opposite bend to mist the passing pack. F and both Static Posts fire across the inner straight.

**Electrocute** chains to four nearby creeps for 1.1× the hit and stuns the target for 0.3s.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 40g | 110g | 319g | 1,218g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Whirlpool | 19,17 | 15 | 3 | 1.2s |
| B | Static Post | 21,17 | 10 | 4.7 | 0.6s |
| C | Ripple | 19,19 | 5 | 3 | 1s |
| D | Static Post | 21,19 | 10 | 4.7 | 0.6s |
| E | Mist | 20,19 | 30 | 4 | 0.5s |
| F | Stormcrown | 22,17 | 40 | 4.5 | 0.8s |
| G late | Electric Eel | 20,17 | 340 | 4.8 | 0.7s |

**Early numbers** · None. Complete A–F first.

**Wall** · Buy the 4g Stake at G (20,17). Fill numbers 1–41 with Ripple at 5g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 17,15 → 18,15 → 19,15 → 20,15 → 21,15 → 22,15 |
| 7–12 | 23,15 → 24,15 → 17,16 → 17,17 → 23,17 → 17,18 |
| 13–18 | 23,18 → 17,19 → 18,19 → 23,19 → 23,20 → 16,21 |
| 19–24 | 17,21 → 18,21 → 19,21 → 20,21 → 21,21 → 22,21 |
| 25–30 | 23,21 → 15,14 → 15,15 → 15,16 → 15,17 → 15,18 |
| 31–36 | 15,19 → 15,20 → 15,21 → 25,14 → 25,15 → 25,16 |
| 37–41 | 25,17 → 25,18 → 25,19 → 25,20 → 25,21 |

**Late replacements** · G takes Electric Eel (Electricity lead, damage). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 3 | 19,15 | Coil Dynamo | 285 |
| 5 | 21,15 | Coil Dynamo | 285 |

**Repair 32 first at 15,20.** Losing this tile can shorten one route by 14.8 cells.

[Route](#solo-double-spiral) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

#### Solo box maze

**Use three staggered gates**\
The pack enters the outer box from below, turns through the west door at 17,18 and touches the center from the east. The upper opening leads back to the cave.

**64 towers** · Left 84.9 cells · Right 84.9 cells · Full wall 579g · PDF p. 12

**Open cells and turns**\
Keep the openings at 20,23 and 20,13. A door at each end lets the outer room serve the approach and the escape.

| Build | Pair | Tiles | A–D | Wall | Late |
| --- | --- | --- | --- | --- | --- |
| [Solo](#solo-box-maze-build) | [Earth + Metal](#earth-and-metal) | 64 | 40g | 579g | 1,905g |

##### Solo box maze build

**[Earth + Metal](#earth-and-metal)** · 64 positions · PDF p. 13

A and C plant iron. F pulls fragments as walkers turn through the east door. Let them walk the return path to pay bleed damage. E covers flyers over the boxes.

**Ore Deposit** splashes 60% to four nearby enemies and slows its target 25% for 2s.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 40g | 295g | 579g | 1,905g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Iron Needle | 19,18 | 5 | 5 | 0.8s |
| B | Seismic Wave | 21,19 | 10 | 7 | 1.15s |
| C | Iron Needle | 19,17 | 5 | 5 | 0.8s |
| D | Silver Mirror | 21,17 | 20 | 6 | 0.9s |
| E | Sandstorm | 20,19 | 125 | 9 | 0.3s |
| F | Lodestone | 23,18 | 85 | 6 | 1s |
| G late | Ore Crusher | 20,17 | 340 | 5 | 1s |

**Early numbers** · 10 at 20,15 — Gold Gilder (45g)

**Wall** · Buy the 4g Stake at G (20,17). Fill numbers 1–57 with Iron Needle at 5g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 19,19 → 17,21 → 17,20 → 17,19 → 17,17 → 17,16 |
| 7–12 | 17,15 → 18,15 → 19,15 → 20,15 → 21,15 → 22,15 |
| 13–18 | 23,15 → 23,16 → 23,17 → 23,19 → 23,20 → 23,21 |
| 19–24 | 22,21 → 21,21 → 20,21 → 19,21 → 18,21 → 25,23 |
| 25–30 | 24,23 → 23,23 → 22,23 → 21,23 → 19,23 → 18,23 |
| 31–36 | 17,23 → 16,23 → 15,23 → 15,22 → 15,21 → 15,20 |
| 37–42 | 15,19 → 15,18 → 15,17 → 15,16 → 15,15 → 15,14 |
| 43–48 | 17,13 → 18,13 → 19,13 → 21,13 → 22,13 → 23,13 |
| 49–54 | 25,14 → 25,15 → 25,16 → 25,17 → 25,18 → 25,19 |
| 55–57 | 25,20 → 25,21 → 25,22 |

**Late replacements** · G takes Ore Crusher (Metal lead, damage). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 9 | 19,15 | Forge | 270 |
| 11 | 21,15 | Forge | 270 |
| 12 | 22,15 | Sandstorm | 125 |
| 45 | 19,13 | Ore Crusher | 340 |

**Repair A first at 19,18.** Losing this tile can shorten one route by 16.0 cells.

[Route](#solo-box-maze) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

#### Solo diagonals

**Save gold with corner contact**\
Two diamonds leave a short staircase between them. Both packs enter from 20,23, circle to 20,16 and turn onto the flag. The return uses those openings again.

**26 towers** · Left 87.6 cells · Right 87.6 cells · Full wall 339g · PDF p. 14

**Open cells and turns**\
Keep the two diamonds three grid steps apart along their axes. Tightening them can remove the orthogonal step that a walker needs.

| Build | Pair | Tiles | A–D | Wall | Late |
| --- | --- | --- | --- | --- | --- |
| [Solo](#solo-diagonals-build) | [Wood + Ice](#ice-and-wood) | 26 | 30g | 339g | 1,328g |

##### Solo diagonals build

**[Wood + Ice](#ice-and-wood)** · 26 positions · PDF p. 15

E touches A and C diagonally. Its roots hold walkers on the west edge while B, D and F fire across the flag. The thorns cannot hit flyers. Buy both early numbers before extending the wall.

**Frostwood** slows the target and up to two neighbors by 40% for 2.5s.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 30g | 250g | 339g | 1,328g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Thorn Tree | 19,17 | 5 | 3 | 0.95s |
| B | Frostflick | 21,17 | 10 | 5.5 | 1s |
| C | Thorn Tree | 19,19 | 5 | 3 | 0.95s |
| D | Frostflick | 21,19 | 10 | 5.5 | 1s |
| E | Rootbinder | 18,18 | 25 | 4 | 1.6s |
| F | Snowball Launcher | 22,18 | 40 | 5.9 | 1s |
| G late | Hoarfrost Pine | 20,20 | 300 | 5.5 | 1s |

**Early numbers** · 9 at 19,14 — Whiteout Spire (100g) · 11 at 21,14 — Seedspitter (55g)

**Wall** · Buy the 4g Stake at G (20,20). Fill numbers 1–19 with Thorn Tree at 5g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 19,22 → 18,21 → 17,20 → 16,19 → 15,18 → 16,17 |
| 7–12 | 17,16 → 18,15 → 19,14 → 20,13 → 21,14 → 22,15 |
| 13–18 | 23,16 → 24,17 → 25,18 → 24,19 → 23,20 → 22,21 |
| 19 | 21,22 |

**Late replacements** · G takes Hoarfrost Pine (Ice lead, control). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 8 | 18,15 | Absolute Zero | 350 |
| 12 | 22,15 | Absolute Zero | 350 |

**Repair 8 first at 18,15.** Losing this tile can shorten one route by 36.5 cells.

[Route](#solo-diagonals) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

### 2v2 strategy

**Split the shared middle**\
Both players cover a flank. Agree on the center pieces before the first tap. Your extra center inset is part of your build even when your lane looks finished.

**Start with the spiral**\
It needs the lowest combined wall budget here. Left builds the lower cave strip, Right builds the upper strip. Both players buy their late anti-air towers in the cave.

**Call the handoff**\
Finish the side openings together. Confirm each partner can see the other’s towers before placing the final center cells. If a tile is occupied, wait for the board to sync.

[Spiral](#2v2-spiral) · [Double spiral](#2v2-double-spiral) · [Box maze](#2v2-box-maze) · [Diagonals](#2v2-diagonals) · [All maps](#rimewall-maze-playbook)

#### 2v2 spiral

**Give each flank its own coil**\
Both players start beside their own flag. The packs come back out along the bottom edge and then climb through two alternating cave bars.

**68 towers** · Left 94.2 cells · Right 94.2 cells · Full wall 489g · PDF p. 17

**Open cells and turns**\
Left owns row 13 in the cave. Right owns row 11. Keep 22,13 and 18,11 open to send the pack from one side to the other.

| Build | Pair | Tiles | A–D | Wall | Late |
| --- | --- | --- | --- | --- | --- |
| [Left](#2v2-spiral-left-build) | [Wind + Fire](#fire-and-wind) | 34 | 40g | 247g | 866g |
| [Right](#2v2-spiral-right-build) | [Ice + Poison](#ice-and-poison) | 34 | 40g | 242g | 886g |

##### 2v2 spiral left build

**[Wind + Fire](#fire-and-wind)** · 34 positions · PDF p. 18

A and C touch the flag approach. A tight passage lets Wind fire along the path. Put E near the inside turn and F just above G to overlap the next burst.

**Firestorm** puts a 3s burn on up to six neighbors within two cells and marks them with Fire.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 40g | 135g | 247g | 866g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Wind Needle | 3,19 | 10 | 5 | 0.95s |
| B | Kindler | 5,19 | 10 | 5.5 | 0.6s |
| C | Wind Needle | 4,18 | 10 | 5 | 0.95s |
| D | Kindler | 3,18 | 10 | 5.5 | 0.6s |
| E | Emberwhirl | 5,18 | 45 | 5.5 | 0.9s |
| F | Gale | 5,20 | 50 | 4.5 | 1.1s |
| G late | Fire Tornado | 4,21 | 340 | 5.5 | 0.9s |

**Early numbers** · None. Complete A–F first.

**Wall** · Buy the 4g Stake at G (4,21). Fill numbers 1–27 with Bulwark Stake at 4g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 5,21 → 3,21 → 2,21 → 1,21 → 1,20 → 1,19 |
| 7–12 | 1,18 → 1,17 → 1,16 → 2,16 → 3,16 → 4,16 |
| 13–18 | 5,16 → 6,16 → 7,16 → 7,17 → 7,18 → 7,19 |
| 19–24 | 7,20 → 7,21 → 7,22 → 7,23 → 17,13 → 18,13 |
| 25–27 | 19,13 → 20,13 → 21,13 |

**Late replacements** · G takes Fire Tornado (Fire lead, damage). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 25 | 19,13 | Tempest | 285 |

**Repair 10 first at 2,16.** Losing this tile can shorten one route by 28.7 cells.

[Route](#2v2-spiral) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

##### 2v2 spiral right build

**[Ice + Poison](#ice-and-poison)** · 34 positions · PDF p. 19

Use B and D to start poison before the pack settles into the hook. Ice on both sides buys time for the pool to tick. Save the late Absolute Zero for the shared cave.

**Cryotoxin** adds 60% of the hit as venom and slows the target by 30% for 3s.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 40g | 130g | 242g | 886g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Frostflick | 37,19 | 10 | 5.5 | 1s |
| B | Venom Barb | 35,19 | 10 | 6.8 | 1.25s |
| C | Frostflick | 36,18 | 10 | 5.5 | 1s |
| D | Venom Barb | 37,18 | 10 | 6.8 | 1.25s |
| E | Snowball Launcher | 35,18 | 40 | 5.9 | 1s |
| F | Blightspire | 35,20 | 50 | 6.8 | 1s |
| G late | Cold Venom Well | 36,21 | 300 | 5.5 | 1s |

**Early numbers** · None. Complete A–F first.

**Wall** · Buy the 4g Stake at G (36,21). Fill numbers 1–27 with Bulwark Stake at 4g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 35,21 → 37,21 → 38,21 → 39,21 → 39,20 → 39,19 |
| 7–12 | 39,18 → 39,17 → 39,16 → 38,16 → 37,16 → 36,16 |
| 13–18 | 35,16 → 34,16 → 33,16 → 33,17 → 33,18 → 33,19 |
| 19–24 | 33,20 → 33,21 → 33,22 → 33,23 → 19,11 → 20,11 |
| 25–27 | 21,11 → 22,11 → 23,11 |

**Late replacements** · G takes Cold Venom Well (Ice lead, control). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 25 | 21,11 | Absolute Zero | 350 |

**Repair 10 first at 38,16.** Losing this tile can shorten one route by 28.7 cells.

[Route](#2v2-spiral) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

#### 2v2 double spiral

**Meet the wave near the river**\
The first turns sit above the side flags. Each inlet hugs the outer cliff and the inside arm empties toward the lane. Put firepower on the first turn before extending the wall.

**82 towers** · Left 76.6 cells · Right 76.6 cells · Full wall 713g · PDF p. 20

**Open cells and turns**\
Left takes the center bar on row 12. Right takes row 14. Leave the ends at 22,12 and 18,14 open.

| Build | Pair | Tiles | A–D | Wall | Late |
| --- | --- | --- | --- | --- | --- |
| [Left](#2v2-double-spiral-left-build) | [Metal + Wind](#metal-and-wind) | 41 | 40g | 394g | 1,012g |
| [Right](#2v2-double-spiral-right-build) | [Water + Sports](#sports-and-water) | 41 | 40g | 319g | 1,008g |

##### 2v2 double spiral left build

**[Metal + Wind](#metal-and-wind)** · 41 positions · PDF p. 21

A and D plant iron before the turn. F can extract on the return, where E pushes gusts down the lane. Keep the space inside the coil free so bleed keeps ticking as the pack walks.

**Shrapnel Tunnel** throws the target back 0.6 cell and hits up to five neighbors for 55%.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 40g | 225g | 394g | 1,012g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Iron Needle | 2,7 | 5 | 5 | 0.8s |
| B | Wind Needle | 4,6 | 10 | 5 | 0.95s |
| C | Silver Mirror | 3,8 | 20 | 6 | 0.9s |
| D | Iron Needle | 2,5 | 5 | 5 | 0.8s |
| E | Gale | 6,6 | 50 | 4.5 | 1.1s |
| F | Lodestone | 5,8 | 85 | 6 | 1s |
| G late | Shrapnel Fan | 4,8 | 340 | 5 | 1s |

**Early numbers** · 32 at 19,12 — Gale (50g)

**Wall** · Buy the 4g Stake at G (4,8). Fill numbers 1–34 with Iron Needle at 5g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 2,4 → 3,4 → 4,4 → 5,4 → 6,4 → 7,4 |
| 7–12 | 8,4 → 9,4 → 2,6 → 5,6 → 7,6 → 8,6 |
| 13–18 | 8,7 → 2,8 → 6,8 → 8,8 → 8,9 → 1,10 |
| 19–24 | 2,10 → 3,10 → 4,10 → 5,10 → 6,10 → 7,10 |
| 25–30 | 8,10 → 10,4 → 11,4 → 12,4 → 13,4 → 17,12 |
| 31–34 | 18,12 → 19,12 → 20,12 → 21,12 |

**Late replacements** · G takes Shrapnel Fan (Metal lead, damage). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 31 | 18,12 | Tempest | 285 |

**Repair 18 first at 1,10.** Losing this tile can shorten one route by 24.8 cells.

[Route](#2v2-double-spiral) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

##### 2v2 double spiral right build

**[Water + Sports](#sports-and-water)** · 41 positions · PDF p. 22

A floods the outer approach. C sits diagonally in its puddle. Let the pack bunch up by G so Water Polo can pass the ball to three more targets within 2.5 cells per pass.

**Splash Zone** deals 50% to up to five nearby enemies and slows the group 30%.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 40g | 150g | 319g | 1,008g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Whirlpool | 38,7 | 15 | 3 | 1.2s |
| B | Tennis Ace | 36,6 | 10 | 5.5 | 1s |
| C | Ripple | 37,8 | 5 | 3 | 1s |
| D | Tennis Ace | 38,5 | 10 | 5.5 | 1s |
| E | Mist | 34,6 | 30 | 4 | 0.5s |
| F | Fastball Pitcher | 35,8 | 50 | 6 | 0.25s |
| G late | Water Polo | 36,8 | 320 | 5.5 | 1.1s |

**Early numbers** · 33 at 20,14 — Mist (30g)

**Wall** · Buy the 4g Stake at G (36,8). Fill numbers 1–34 with Ripple at 5g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 38,4 → 37,4 → 36,4 → 35,4 → 34,4 → 33,4 |
| 7–12 | 32,4 → 31,4 → 38,6 → 35,6 → 33,6 → 32,6 |
| 13–18 | 32,7 → 38,8 → 34,8 → 32,8 → 32,9 → 39,10 |
| 19–24 | 38,10 → 37,10 → 36,10 → 35,10 → 34,10 → 33,10 |
| 25–30 | 32,10 → 30,4 → 29,4 → 28,4 → 27,4 → 23,14 |
| 31–34 | 22,14 → 21,14 → 20,14 → 19,14 |

**Late replacements** · G takes Water Polo (Sports lead, damage). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 32 | 21,14 | Golf Pro | 260 |
| 34 | 19,14 | Striker | 120 |

**Repair 18 first at 39,10.** Losing this tile can shorten one route by 24.8 cells.

[Route](#2v2-double-spiral) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

#### 2v2 box maze

**Divide the final room**\
Each side wraps its flag in two boxes. The team builds the inner and middle boxes together. Their west-facing opening makes east walkers travel farther.

**90 towers** · Left 94.8 cells · Right 105.1 cells · Full wall 864g · PDF p. 23

**Open cells and turns**\
In the middle, Left takes x below 20 and Right takes x above 20. On column 20, Left builds above the flag and Right below it.

| Build | Pair | Tiles | A–D | Wall | Late |
| --- | --- | --- | --- | --- | --- |
| [Left](#2v2-box-maze-left-build) | [Stone + Fire](#fire-and-stone) | 45 | 40g | 372g | 1,597g |
| [Right](#2v2-box-maze-right-build) | [Light + Dark](#dark-and-light) | 45 | 40g | 492g | 1,600g |

##### 2v2 box maze left build

**[Stone + Fire](#fire-and-stone)** · 45 positions · PDF p. 24

A, C and E form the west side of the inner room. Keep B and F across the gate so Fire lands during the armor reduction. The late Monoliths provide splash. Their middle tile is occupied, so they get no pincer bonus.

**Slag** deals a 1.2× bonus hit and removes 30% of the target’s armor for 4s.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 40g | 220g | 372g | 1,597g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Pebble | 3,19 | 10 | 5.1 | 0.95s |
| B | Kindler | 5,20 | 10 | 5.5 | 0.6s |
| C | Pebble | 3,18 | 10 | 5.1 | 0.95s |
| D | Kindler | 4,18 | 10 | 5.5 | 0.6s |
| E | Boulder Maw | 3,20 | 40 | 5.3 | 0.95s |
| F | Emberwhirl | 5,18 | 45 | 5.5 | 0.9s |
| G late | Magma Hammer | 4,20 | 340 | 5.5 | 0.9s |

**Early numbers** · 35 at 19,15 — Skyfall Brazier (95g)

**Wall** · Buy the 4g Stake at G (4,20). Fill numbers 1–38 with Bulwark Stake at 4g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 7,22 → 6,22 → 5,22 → 3,22 → 2,22 → 1,22 |
| 7–12 | 1,21 → 1,20 → 1,19 → 1,18 → 1,17 → 1,16 |
| 13–18 | 2,16 → 3,16 → 4,16 → 5,16 → 6,16 → 7,16 |
| 19–24 | 7,17 → 7,18 → 7,19 → 7,20 → 7,21 → 19,19 |
| 25–30 | 19,18 → 19,17 → 20,17 → 17,21 → 17,20 → 17,19 |
| 31–36 | 17,17 → 17,16 → 17,15 → 18,15 → 19,15 → 20,15 |
| 37–38 | 19,21 → 18,21 |

**Late replacements** · G takes Magma Hammer (Fire lead, damage). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 34 | 18,15 | Monolith | 100 |
| 36 | 20,15 | Monolith | 100 |
| 26 | 19,17 | Pyroclast Rod | 350 |
| 27 | 20,17 | Pyroclast Rod | 350 |

**Repair 21 first at 7,19.** Losing this tile can shorten one route by 21.7 cells.

[Route](#2v2-box-maze) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

##### 2v2 box maze right build

**[Light + Dark](#dark-and-light)** · 45 positions · PDF p. 25

Light hits harder above half health. Place the shorter-ranged Grave Bell at F so Dark can catch survivors below half health as they round the inside door.

**Twilight** deals a 2× hit through armor and raises incoming damage by 20% for 3s.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 40g | 340g | 492g | 1,600g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Dawn Spark | 37,19 | 10 | 5 | 0.9s |
| B | Dusk Thorn | 35,20 | 10 | 5 | 0.9s |
| C | Dawn Spark | 37,18 | 10 | 5 | 0.9s |
| D | Dusk Thorn | 36,18 | 10 | 5 | 0.9s |
| E | Sun Lance | 37,20 | 100 | 5 | 1.25s |
| F | Grave Bell | 35,18 | 100 | 4 | 1.25s |
| G late | Eclipse Blade | 36,20 | 340 | 5.5 | 1s |

**Early numbers** · 27 at 21,15 — Sun Lance (100g)

**Wall** · Buy the 4g Stake at G (36,20). Fill numbers 1–38 with Bulwark Stake at 4g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 33,22 → 34,22 → 35,22 → 37,22 → 38,22 → 39,22 |
| 7–12 | 39,21 → 39,20 → 39,19 → 39,18 → 39,17 → 39,16 |
| 13–18 | 38,16 → 37,16 → 36,16 → 35,16 → 34,16 → 33,16 |
| 19–24 | 33,17 → 33,18 → 33,19 → 33,20 → 33,21 → 21,17 |
| 25–30 | 21,19 → 20,19 → 21,15 → 22,15 → 23,15 → 23,16 |
| 31–36 | 23,17 → 23,18 → 23,19 → 23,20 → 23,21 → 22,21 |
| 37–38 | 21,21 → 20,21 |

**Late replacements** · G takes Eclipse Blade (Dark lead, damage). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 28 | 22,15 | Eclipse Blade | 340 |
| 24 | 21,17 | Sun Lance | 100 |
| 25 | 21,19 | Eclipse Blade | 340 |

**Repair 32 first at 23,18.** Losing this tile can shorten one route by 26.3 cells.

[Route](#2v2-box-maze) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

#### 2v2 diagonals

**Stretch the lane on a budget**\
Three slanted walls turn the pack across each flank. The shared diamonds then make both packs climb through a common staircase. Give the last two center corners priority if income is tight.

**94 towers** · Left 126.3 cells · Right 126.3 cells · Full wall 673g · PDF p. 26

**Open cells and turns**\
Split the middle at column 20. Left takes the upper tip at 20,13 and Right takes 20,20. Both players leave 20,23 open.

| Build | Pair | Tiles | A–D | Wall | Late |
| --- | --- | --- | --- | --- | --- |
| [Left](#2v2-diagonals-left-build) | [Wood + Metal](#metal-and-wood) | 47 | 35g | 349g | 953g |
| [Right](#2v2-diagonals-right-build) | [Water + Wind](#water-and-wind) | 47 | 40g | 324g | 1,223g |

##### 2v2 diagonals left build

**[Wood + Metal](#metal-and-wood)** · 47 positions · PDF p. 27

Let A and C embed fragments before the second cut. E can catch a walker at the bend. F extracts at the lower turn, where the next stretch makes bleed valuable.

**Ironwood** adds a 1.2× hit, stuns for 0.5s and reduces armor by 20% for 3s.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 35g | 145g | 349g | 953g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Iron Needle | 2,8 | 5 | 5 | 0.8s |
| B | Thorn Tree | 3,9 | 5 | 3 | 0.95s |
| C | Silver Mirror | 3,6 | 20 | 6 | 0.9s |
| D | Thorn Tree | 4,9 | 5 | 3 | 0.95s |
| E | Rootbinder | 5,10 | 25 | 4 | 1.6s |
| F | Lodestone | 4,13 | 85 | 6 | 1s |
| G late | Ironwood Grove | 2,12 | 300 | 5 | 1.1s |

**Early numbers** · None. Complete A–F first.

**Wall** · Buy the 4g Stake at G (2,12). Fill numbers 1–40 with Thorn Tree at 5g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 1,5 → 2,6 → 4,7 → 5,7 → 6,8 → 7,8 |
| 7–12 | 8,9 → 9,9 → 10,10 → 11,10 → 12,11 → 13,14 |
| 13–18 | 12,13 → 11,13 → 10,12 → 9,12 → 8,11 → 7,11 |
| 19–24 | 6,10 → 1,11 → 3,12 → 5,13 → 6,14 → 7,14 |
| 25–30 | 8,15 → 9,15 → 10,16 → 19,19 → 18,18 → 19,17 |
| 31–36 | 19,22 → 18,21 → 17,20 → 16,19 → 15,18 → 16,17 |
| 37–40 | 17,16 → 18,15 → 19,14 → 20,13 |

**Late replacements** · G takes Ironwood Grove (Wood lead, control). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 38 | 18,15 | Forge | 270 |
| 30 | 19,17 | Gold Gilder | 45 |

**Repair 38 first at 18,15.** Losing this tile can shorten one route by 36.5 cells.

[Route](#2v2-diagonals) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

##### 2v2 diagonals right build

**[Water + Wind](#water-and-wind)** · 47 positions · PDF p. 28

Put A by the first cut and E across the return. F mists the pack just above the turn toward the flag. The two late Tempests belong in the center inset, where flyers converge.

**Typhoon** knocks the main target back 1.2 cells and deals 80% to up to four neighbors.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 40g | 120g | 324g | 1,223g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Whirlpool | 38,8 | 15 | 3 | 1.2s |
| B | Wind Needle | 37,9 | 10 | 5 | 0.95s |
| C | Ripple | 37,6 | 5 | 3 | 1s |
| D | Wind Needle | 36,9 | 10 | 5 | 0.95s |
| E | Gale | 35,10 | 50 | 4.5 | 1.1s |
| F | Mist | 36,13 | 30 | 4 | 0.5s |
| G late | Squall | 38,12 | 340 | 5.5 | 1s |

**Early numbers** · None. Complete A–F first.

**Wall** · Buy the 4g Stake at G (38,12). Fill numbers 1–40 with Ripple at 5g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 39,5 → 38,6 → 36,7 → 35,7 → 34,8 → 33,8 |
| 7–12 | 32,9 → 31,9 → 30,10 → 29,10 → 28,11 → 27,14 |
| 13–18 | 28,13 → 29,13 → 30,12 → 31,12 → 32,11 → 33,11 |
| 19–24 | 34,10 → 39,11 → 37,12 → 35,13 → 34,14 → 33,14 |
| 25–30 | 32,15 → 31,15 → 30,16 → 21,17 → 22,18 → 21,19 |
| 31–36 | 20,20 → 21,14 → 22,15 → 23,16 → 24,17 → 25,18 |
| 37–40 | 24,19 → 23,20 → 22,21 → 21,22 |

**Late replacements** · G takes Squall (Wind lead, damage). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 32 | 21,14 | Tempest | 285 |
| 33 | 22,15 | Tempest | 285 |

**Repair 32 first at 21,14.** Losing this tile can shorten one route by 36.5 cells.

[Route](#2v2-diagonals) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

### 3v3 strategy

**Assign a finisher**\
Left and Right attack the first bends. Center sees both lanes and buys the last line of anti-air. Give each player their own two builders so every listed synergy can be bought locally.

**Start with the spiral**\
It has the longest shorter route of the four matched 3v3 boards. If the flanks want early contact near the river, switch to the double spiral.

**Keep roles clear**\
Left uses columns 1–13. Center owns 14–26 and the cave. Right uses 27–39. Call out the side of the first leak so the correct player can spend the next income tick.

[Spiral](#3v3-spiral) · [Double spiral](#3v3-double-spiral) · [Box maze](#3v3-box-maze) · [Diagonals](#3v3-diagonals) · [All maps](#rimewall-maze-playbook)

#### 3v3 spiral

**Put the longest coil last**\
Side flags send walkers back up beside the long vertical rails. Center catches both groups on a larger spiral. The east side has less distance to work with.

**121 towers** · Left 175.4 cells · Right 153.1 cells · Full wall 863g · PDF p. 30

**Open cells and turns**\
The rails at columns 9 and 31 meet the bottom rock. Leave the adjacent return paths open and wait for both flanks before closing the center hook.

| Build | Pair | Tiles | A–D | Wall | Late |
| --- | --- | --- | --- | --- | --- |
| [Left](#3v3-spiral-left-build) | [Poison + Metal](#metal-and-poison) | 38 | 30g | 324g | 707g |
| [Center](#3v3-spiral-center-build) | [Ice + Wind](#ice-and-wind) | 45 | 40g | 286g | 905g |
| [Right](#3v3-spiral-right-build) | [Fire + Electricity](#electricity-and-fire) | 38 | 40g | 253g | 587g |

##### 3v3 spiral left build

**[Poison + Metal](#metal-and-poison)** · 38 positions · PDF p. 31

B and D leave fragments on targets crossing the hook. F pulls them near the turn. Poison keeps ticking as the pack turns back beside column 9.

**Contaminated Fragments** puts 50% of the hit into stacking venom on the target and up to two neighbors.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 30g | 165g | 324g | 707g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Venom Barb | 3,19 | 10 | 6.8 | 1.25s |
| B | Iron Needle | 5,19 | 5 | 5 | 0.8s |
| C | Venom Barb | 4,18 | 10 | 6.8 | 1.25s |
| D | Iron Needle | 3,18 | 5 | 5 | 0.8s |
| E | Blightspire | 5,18 | 50 | 6.8 | 1s |
| F | Lodestone | 5,20 | 85 | 6 | 1s |
| G late | Rust Needle | 4,21 | 340 | 5 | 1s |

**Early numbers** · None. Complete A–F first.

**Wall** · Buy the 4g Stake at G (4,21). Fill numbers 1–31 with Iron Needle at 5g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 5,21 → 3,21 → 2,21 → 1,21 → 1,20 → 1,19 |
| 7–12 | 1,18 → 1,17 → 1,16 → 2,16 → 3,16 → 4,16 |
| 13–18 | 5,16 → 6,16 → 7,16 → 7,17 → 7,18 → 7,19 |
| 19–24 | 7,20 → 7,21 → 7,22 → 7,23 → 9,24 → 9,23 |
| 25–30 | 9,22 → 9,21 → 9,20 → 9,19 → 9,18 → 9,17 |
| 31 | 9,16 |

**Late replacements** · G takes Rust Needle (Metal lead, damage). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 12 | 4,16 | Blightspire | 50 |

**Repair 10 first at 2,16.** Losing this tile can shorten one route by 36.5 cells.

[Route](#3v3-spiral) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

##### 3v3 spiral center build

**[Ice + Wind](#ice-and-wind)** · 45 positions · PDF p. 32

The small hook around the flag puts C and D on the same bend. Ice keeps the front pack near F while Wind hits back along the return corridor. Reserve the top wall for Tempest.

**Blizzard** slows up to eight nearby creeps by 40% for 2.5s and deals 30% of the hit.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 40g | 130g | 286g | 905g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Frostflick | 19,18 | 10 | 5.5 | 1s |
| B | Wind Needle | 21,18 | 10 | 5 | 0.95s |
| C | Frostflick | 19,17 | 10 | 5.5 | 1s |
| D | Wind Needle | 21,17 | 10 | 5 | 0.95s |
| E | Snowball Launcher | 21,19 | 40 | 5.9 | 1s |
| F | Gale | 20,20 | 50 | 4.5 | 1.1s |
| G late | Sleet Razor | 20,17 | 340 | 5.5 | 1s |

**Early numbers** · None. Complete A–F first.

**Wall** · Buy the 4g Stake at G (20,17). Fill numbers 1–38 with Bulwark Stake at 4g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 21,20 → 19,20 → 18,20 → 17,20 → 17,19 → 17,18 |
| 7–12 | 17,17 → 17,16 → 17,15 → 18,15 → 19,15 → 20,15 |
| 13–18 | 21,15 → 22,15 → 23,15 → 23,16 → 23,17 → 23,18 |
| 19–24 | 23,19 → 23,20 → 23,21 → 23,22 → 22,22 → 21,22 |
| 25–30 | 20,22 → 19,22 → 18,22 → 17,22 → 16,22 → 15,22 |
| 31–36 | 15,21 → 15,20 → 15,19 → 15,18 → 15,17 → 15,16 |
| 37–38 | 15,15 → 15,14 |

**Late replacements** · G takes Sleet Razor (Wind lead, damage). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 12 | 20,15 | Tempest | 285 |

**Repair 10 first at 18,15.** Losing this tile can shorten one route by 43.4 cells.

[Route](#3v3-spiral) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

##### 3v3 spiral right build

**[Fire + Electricity](#electricity-and-fire)** · 38 positions · PDF p. 33

Alternate Fire and Electricity along the inner wall. E can chain across the return bend while F splashes the same pack. Your pack has the shorter path, so finish your hook promptly.

**Overload** stuns for 0.3s and hits up to four neighbors within 1.5 cells for 1.2×.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 40g | 125g | 253g | 587g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Kindler | 37,19 | 10 | 5.5 | 0.6s |
| B | Static Post | 35,19 | 10 | 4.7 | 0.6s |
| C | Kindler | 36,18 | 10 | 5.5 | 0.6s |
| D | Static Post | 37,18 | 10 | 4.7 | 0.6s |
| E | Stormcrown | 35,18 | 40 | 4.5 | 0.8s |
| F | Emberwhirl | 35,20 | 45 | 5.5 | 0.9s |
| G late | Plasma Net | 36,21 | 300 | 4.8 | 0.7s |

**Early numbers** · None. Complete A–F first.

**Wall** · Buy the 4g Stake at G (36,21). Fill numbers 1–31 with Bulwark Stake at 4g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 35,21 → 37,21 → 38,21 → 39,21 → 39,20 → 39,19 |
| 7–12 | 39,18 → 39,17 → 39,16 → 38,16 → 37,16 → 36,16 |
| 13–18 | 35,16 → 34,16 → 33,16 → 33,17 → 33,18 → 33,19 |
| 19–24 | 33,20 → 33,21 → 33,22 → 33,23 → 31,24 → 31,23 |
| 25–30 | 31,22 → 31,21 → 31,20 → 31,19 → 31,18 → 31,17 |
| 31 | 31,16 |

**Late replacements** · G takes Plasma Net (Electricity lead, control). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 14 | 34,16 | Stormcrown | 40 |

**Repair 10 first at 38,16.** Losing this tile can shorten one route by 36.5 cells.

[Route](#3v3-spiral) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

#### 3v3 double spiral

**Build two full-width inlet mazes**\
Both flanks use all 13 columns. Center has a smaller double spiral with a separate entry and exit. Each player can complete their own section independently.

**192 towers** · Left 151.1 cells · Right 143.1 cells · Full wall 1,476g · PDF p. 34

**Open cells and turns**\
The west entrance is at 13,2 and the east entrance at 27,2. A hole beside either outer cliff can bypass almost an entire side maze.

| Build | Pair | Tiles | A–D | Wall | Late |
| --- | --- | --- | --- | --- | --- |
| [Left](#3v3-double-spiral-left-build) | [Water + Earth](#earth-and-water) | 72 | 40g | 524g | 1,343g |
| [Center](#3v3-double-spiral-center-build) | [Beam + Chaos](#beam-and-chaos) | 48 | 40g | 558g | 1,524g |
| [Right](#3v3-double-spiral-right-build) | [Wind + Electricity](#electricity-and-wind) | 72 | 40g | 394g | 1,255g |

##### 3v3 double spiral left build

**[Water + Earth](#earth-and-water)** · 72 positions · PDF p. 35

A floods C two cells above it. E and F cover the middle turn. Sandstorm can bring air down after 15 hits, opening those targets to B and D. Keep the upper edge armed.

**Mudslide** deals 0.8× bonus damage and slows up to six nearby enemies by 45% for 2.5s.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 40g | 195g | 524g | 1,343g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Whirlpool | 2,7 | 15 | 3 | 1.2s |
| B | Seismic Wave | 4,6 | 10 | 7 | 1.15s |
| C | Ripple | 2,5 | 5 | 3 | 1s |
| D | Seismic Wave | 4,8 | 10 | 7 | 1.15s |
| E | Mist | 6,6 | 30 | 4 | 0.5s |
| F | Sandstorm | 6,8 | 125 | 9 | 0.3s |
| G late | Mudslide | 4,7 | 300 | 5 | 1s |

**Early numbers** · None. Complete A–F first.

**Wall** · Buy the 4g Stake at G (4,7). Fill numbers 1–65 with Ripple at 5g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 1,2 → 2,2 → 3,2 → 4,2 → 5,2 → 6,2 |
| 7–12 | 7,2 → 8,2 → 9,2 → 10,2 → 11,2 → 12,2 |
| 13–18 | 12,3 → 2,4 → 3,4 → 4,4 → 5,4 → 6,4 |
| 19–24 | 7,4 → 8,4 → 9,4 → 10,4 → 12,4 → 10,5 |
| 25–30 | 12,5 → 2,6 → 5,6 → 7,6 → 8,6 → 10,6 |
| 31–36 | 12,6 → 10,7 → 12,7 → 2,8 → 7,8 → 8,8 |
| 37–42 | 9,8 → 10,8 → 12,8 → 2,9 → 4,9 → 12,9 |
| 43–48 | 2,10 → 4,10 → 5,10 → 6,10 → 7,10 → 8,10 |
| 49–54 | 9,10 → 10,10 → 11,10 → 12,10 → 2,11 → 2,12 |
| 55–60 | 3,12 → 4,12 → 5,12 → 6,12 → 7,12 → 8,12 |
| 61–65 | 9,12 → 10,12 → 11,12 → 12,12 → 13,12 |

**Late replacements** · G takes Mudslide (Water lead, control). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 4 | 4,2 | Mist | 30 |
| 5 | 5,2 | Rainfall | 500 |

**Repair 1 first at 1,2.** Losing this tile can shorten one route by 70.0 cells.

[Route](#3v3-double-spiral) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

##### 3v3 double spiral center build

**[Beam + Chaos](#beam-and-chaos)** · 48 positions · PDF p. 36

The beam at F looks across the central lane. E pulses within three cells of the bend. Let the flanks take the first pass and keep the late upper guns focused on escapees.

**Fractal Beam** sends 1.2× hits through armor to three enemies within three cells.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 40g | 390g | 558g | 1,524g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Spotlamp | 19,17 | 10 | 9 | 0.1s |
| B | Rift Shard | 21,17 | 10 | 5 | 1s |
| C | Spotlamp | 19,19 | 10 | 9 | 0.1s |
| D | Rift Shard | 21,19 | 10 | 5 | 1s |
| E | Rupture Core | 20,19 | 250 | 3 | 1.5s |
| F | Prism Lance | 22,17 | 100 | 9.8 | 0.028s |
| G late | Disintegrator | 20,17 | 340 | 6 | 0.9s |

**Early numbers** · None. Complete A–F first.

**Wall** · Buy the 4g Stake at G (20,17). Fill numbers 1–41 with Bulwark Stake at 4g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 17,15 → 18,15 → 19,15 → 20,15 → 21,15 → 22,15 |
| 7–12 | 23,15 → 24,15 → 17,16 → 17,17 → 23,17 → 17,18 |
| 13–18 | 23,18 → 17,19 → 18,19 → 23,19 → 23,20 → 16,21 |
| 19–24 | 17,21 → 18,21 → 19,21 → 20,21 → 21,21 → 22,21 |
| 25–30 | 23,21 → 15,14 → 15,15 → 15,16 → 15,17 → 15,18 |
| 31–36 | 15,19 → 15,20 → 15,21 → 25,14 → 25,15 → 25,16 |
| 37–41 | 25,17 → 25,18 → 25,19 → 25,20 → 25,21 |

**Late replacements** · G takes Disintegrator (Chaos lead, damage). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 4 | 20,15 | Starcutter | 285 |
| 5 | 21,15 | Aurora Lance | 350 |

**Repair 32 first at 15,20.** Losing this tile can shorten one route by 14.8 cells.

[Route](#3v3-double-spiral) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

##### 3v3 double spiral right build

**[Wind + Electricity](#electricity-and-wind)** · 72 positions · PDF p. 37

Place A and C on the same vertical return. B, D and F attack the pack as it folds back through the narrow section. The late Tempest and Coil Dynamo watch the air approach.

**Storm** jumps to three more creeps within three cells, each for 80% of the hit.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 40g | 130g | 394g | 1,255g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Wind Needle | 38,7 | 10 | 5 | 0.95s |
| B | Static Post | 36,6 | 10 | 4.7 | 0.6s |
| C | Wind Needle | 38,5 | 10 | 5 | 0.95s |
| D | Static Post | 36,8 | 10 | 4.7 | 0.6s |
| E | Gale | 34,6 | 50 | 4.5 | 1.1s |
| F | Stormcrown | 34,8 | 40 | 4.5 | 0.8s |
| G late | Thunderhead | 36,7 | 300 | 5.5 | 1s |

**Early numbers** · None. Complete A–F first.

**Wall** · Buy the 4g Stake at G (36,7). Fill numbers 1–65 with Bulwark Stake at 4g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 39,2 → 38,2 → 37,2 → 36,2 → 35,2 → 34,2 |
| 7–12 | 33,2 → 32,2 → 31,2 → 30,2 → 29,2 → 28,2 |
| 13–18 | 28,3 → 38,4 → 37,4 → 36,4 → 35,4 → 34,4 |
| 19–24 | 33,4 → 32,4 → 31,4 → 30,4 → 28,4 → 30,5 |
| 25–30 | 28,5 → 38,6 → 35,6 → 33,6 → 32,6 → 30,6 |
| 31–36 | 28,6 → 30,7 → 28,7 → 38,8 → 33,8 → 32,8 |
| 37–42 | 31,8 → 30,8 → 28,8 → 38,9 → 36,9 → 28,9 |
| 43–48 | 38,10 → 36,10 → 35,10 → 34,10 → 33,10 → 32,10 |
| 49–54 | 31,10 → 30,10 → 29,10 → 28,10 → 38,11 → 38,12 |
| 55–60 | 37,12 → 36,12 → 35,12 → 34,12 → 33,12 → 32,12 |
| 61–65 | 31,12 → 30,12 → 29,12 → 28,12 → 27,12 |

**Late replacements** · G takes Thunderhead (Wind lead, control). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 6 | 34,2 | Coil Dynamo | 285 |
| 5 | 35,2 | Tempest | 285 |

**Repair 1 first at 39,2.** Losing this tile can shorten one route by 70.0 cells.

[Route](#3v3-double-spiral) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

#### 3v3 box maze

**Hold three separate rooms**\
Side shelves on row 13 delay the first approach. Center controls the outer gate, the offset middle door and the final room under the crystal.

**154 towers** · Left 111.4 cells · Right 111.4 cells · Full wall 1,069g · PDF p. 38

**Open cells and turns**\
The side boxes enter from below at 4,22 and 36,22. Keep the tiles immediately below both openings empty.

| Build | Pair | Tiles | A–D | Wall | Late |
| --- | --- | --- | --- | --- | --- |
| [Left](#3v3-box-maze-left-build) | [Ninja + Ice](#ice-and-ninja) | 45 | 40g | 284g | 927g |
| [Center](#3v3-box-maze-center-build) | [Wood + Earth](#earth-and-wood) | 64 | 30g | 499g | 1,304g |
| [Right](#3v3-box-maze-right-build) | [Stone + Gravity](#gravity-and-stone) | 45 | 40g | 286g | 1,399g |

##### 3v3 box maze left build

**[Ninja + Ice](#ice-and-ninja)** · 45 positions · PDF p. 39

Mace and Sword sit a step from the flag. Freeze targets beside them. F covers the outside corner with a longer throw. Keep the inner room narrow for the Fist Masters.

**Cold Steel** adds 1.6× damage and a 0.5s freeze to the target.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 40g | 90g | 284g | 927g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Mace Master | 3,19 | 10 | 2.7 | 1.1s |
| B | Frostflick | 5,20 | 10 | 5.5 | 1s |
| C | Sword Master | 3,18 | 10 | 2.5 | 0.4s |
| D | Frostflick | 4,18 | 10 | 5.5 | 1s |
| E | Snowball Launcher | 3,20 | 40 | 5.9 | 1s |
| F | Shuriken Master | 5,18 | 10 | 4.4 | 0.55s |
| G late | Snowblind Dojo | 4,20 | 300 | 5.5 | 1s |

**Early numbers** · None. Complete A–F first.

**Wall** · Buy the 4g Stake at G (4,20). Fill numbers 1–38 with Fist Master at 5g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 7,22 → 6,22 → 5,22 → 3,22 → 2,22 → 1,22 |
| 7–12 | 1,21 → 1,20 → 1,19 → 1,18 → 1,17 → 1,16 |
| 13–18 | 2,16 → 3,16 → 4,16 → 5,16 → 6,16 → 7,16 |
| 19–24 | 7,17 → 7,18 → 7,19 → 7,20 → 7,21 → 1,13 |
| 25–30 | 2,13 → 3,13 → 4,13 → 5,13 → 6,13 → 7,13 |
| 31–36 | 8,13 → 9,13 → 10,13 → 10,14 → 10,15 → 10,16 |
| 37–38 | 10,17 → 10,18 |

**Late replacements** · G takes Snowblind Dojo (Ice lead, control). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 15 | 4,16 | Absolute Zero | 350 |

**Repair 21 first at 7,19.** Losing this tile can shorten one route by 16.6 cells.

[Route](#3v3-box-maze) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

##### 3v3 box maze center build

**[Wood + Earth](#earth-and-wood)** · 64 positions · PDF p. 40

E is the first priority against air. The Thorn Trees and Seismic Waves only engage grounded enemies. F fires across the east gate so seeds have time to sprout on the way back.

**Fertile Soil** adds a 0.8× hit and holds the target for 0.6s.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 30g | 210g | 499g | 1,304g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Thorn Tree | 19,18 | 5 | 3 | 0.95s |
| B | Seismic Wave | 21,19 | 10 | 7 | 1.15s |
| C | Thorn Tree | 19,17 | 5 | 3 | 0.95s |
| D | Seismic Wave | 21,17 | 10 | 7 | 1.15s |
| E | Sandstorm | 20,19 | 125 | 9 | 0.3s |
| F | Seedspitter | 23,18 | 55 | 6 | 0.8s |
| G late | Loam Mound | 20,17 | 300 | 4.2 | 1.2s |

**Early numbers** · None. Complete A–F first.

**Wall** · Buy the 4g Stake at G (20,17). Fill numbers 1–57 with Thorn Tree at 5g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 19,19 → 17,21 → 17,20 → 17,19 → 17,17 → 17,16 |
| 7–12 | 17,15 → 18,15 → 19,15 → 20,15 → 21,15 → 22,15 |
| 13–18 | 23,15 → 23,16 → 23,17 → 23,19 → 23,20 → 23,21 |
| 19–24 | 22,21 → 21,21 → 20,21 → 19,21 → 18,21 → 25,23 |
| 25–30 | 24,23 → 23,23 → 22,23 → 21,23 → 19,23 → 18,23 |
| 31–36 | 17,23 → 16,23 → 15,23 → 15,22 → 15,21 → 15,20 |
| 37–42 | 15,19 → 15,18 → 15,17 → 15,16 → 15,15 → 15,14 |
| 43–48 | 17,13 → 18,13 → 19,13 → 21,13 → 22,13 → 23,13 |
| 49–54 | 25,14 → 25,15 → 25,16 → 25,17 → 25,18 → 25,19 |
| 55–57 | 25,20 → 25,21 → 25,22 |

**Late replacements** · G takes Loam Mound (Earth lead, control). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 10 | 20,15 | Sandstorm | 125 |
| 11 | 21,15 | Seedspitter | 55 |
| 9 | 19,15 | Deep Root | 340 |

**Repair A first at 19,18.** Losing this tile can shorten one route by 16.0 cells.

[Route](#3v3-box-maze) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

##### 3v3 box maze right build

**[Stone + Gravity](#gravity-and-stone)** · 45 positions · PDF p. 41

Put the two Pebbles together on the far wall. Gravity pulls at the upper turn. F can cash in accumulated compression when the target reaches the opposite side.

**Crush** adds a 1.5× hit and briefly pins the target for 0.4s.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 40g | 130g | 286g | 1,399g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Pebble | 37,19 | 10 | 5.1 | 0.95s |
| B | Gravity Well | 35,20 | 10 | 5.5 | 0.95s |
| C | Pebble | 37,18 | 10 | 5.1 | 0.95s |
| D | Gravity Well | 36,18 | 10 | 5.5 | 0.95s |
| E | Gravity's Pull | 37,20 | 50 | 3.9 | 1s |
| F | Boulder Maw | 35,18 | 40 | 5.3 | 0.95s |
| G late | Asteroid Slinger | 36,20 | 340 | 4.5 | 1s |

**Early numbers** · None. Complete A–F first.

**Wall** · Buy the 4g Stake at G (36,20). Fill numbers 1–38 with Bulwark Stake at 4g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 33,22 → 34,22 → 35,22 → 37,22 → 38,22 → 39,22 |
| 7–12 | 39,21 → 39,20 → 39,19 → 39,18 → 39,17 → 39,16 |
| 13–18 | 38,16 → 37,16 → 36,16 → 35,16 → 34,16 → 33,16 |
| 19–24 | 33,17 → 33,18 → 33,19 → 33,20 → 33,21 → 39,13 |
| 25–30 | 38,13 → 37,13 → 36,13 → 35,13 → 34,13 → 33,13 |
| 31–36 | 32,13 → 31,13 → 30,13 → 30,14 → 30,15 → 30,16 |
| 37–38 | 30,17 → 30,18 |

**Late replacements** · G takes Asteroid Slinger (Stone lead, damage). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 17 | 34,16 | Psi Emitter | 150 |
| 18 | 33,16 | Titan Maul | 285 |
| 29 | 34,13 | Event Horizon | 350 |

**Repair 21 first at 33,19.** Losing this tile can shorten one route by 16.6 cells.

[Route](#3v3-box-maze) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

#### 3v3 diagonals

**Alternate four cuts**\
The pack sweeps across four short diagonal walls on each flank. Metal and Electricity catch the merged pack inside the diamonds. The two paths are equal in length.

**122 towers** · Left 132.0 cells · Right 132.0 cells · Full wall 887g · PDF p. 42

**Open cells and turns**\
The east and west cuts stop on opposite ends each time. Keep row 16 clear beyond the last tip so the side flag stays reachable.

| Build | Pair | Tiles | A–D | Wall | Late |
| --- | --- | --- | --- | --- | --- |
| [Left](#3v3-diagonals-left-build) | [Wood + Poison](#poison-and-wood) | 48 | 30g | 314g | 697g |
| [Center](#3v3-diagonals-center-build) | [Metal + Electricity](#electricity-and-metal) | 26 | 30g | 254g | 872g |
| [Right](#3v3-diagonals-right-build) | [Water + Ice](#ice-and-water) | 48 | 40g | 319g | 652g |

##### 3v3 diagonals left build

**[Wood + Poison](#poison-and-wood)** · 48 positions · PDF p. 43

Start poison high with C. E holds the middle turn where the two cuts nearly touch, giving B and F time to dose the pack again. Leave the bottom exit open toward the flag.

**Toxic Flora** applies 70% of the hit as stacking venom to the target and up to two neighbors.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 30g | 105g | 314g | 697g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Thorn Tree | 2,8 | 5 | 3 | 0.95s |
| B | Venom Barb | 3,9 | 10 | 6.8 | 1.25s |
| C | Venom Barb | 2,5 | 10 | 6.8 | 1.25s |
| D | Thorn Tree | 2,11 | 5 | 3 | 0.95s |
| E | Rootbinder | 5,10 | 25 | 4 | 1.6s |
| F | Blightspire | 5,12 | 50 | 6.8 | 1s |
| G late | Rotwood Bog | 3,11 | 340 | 7 | 1s |

**Early numbers** · None. Complete A–F first.

**Wall** · Buy the 4g Stake at G (3,11). Fill numbers 1–41 with Thorn Tree at 5g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 1,2 → 2,2 → 3,3 → 4,3 → 5,4 → 6,4 |
| 7–12 | 7,5 → 8,5 → 9,6 → 10,6 → 11,7 → 12,7 |
| 13–18 | 13,10 → 12,10 → 11,9 → 10,9 → 9,8 → 8,8 |
| 19–24 | 7,7 → 6,7 → 5,6 → 4,6 → 3,5 → 1,8 |
| 25–30 | 4,9 → 6,10 → 7,11 → 8,11 → 9,12 → 10,12 |
| 31–36 | 11,13 → 12,13 → 13,16 → 12,16 → 11,15 → 10,15 |
| 37–41 | 9,14 → 8,14 → 7,13 → 6,13 → 4,12 |

**Late replacements** · G takes Rotwood Bog (Poison lead, damage). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 4 | 4,3 | Blightspire | 50 |

**Repair 13 first at 13,10.** Losing this tile can shorten one route by 28.5 cells.

[Route](#3v3-diagonals) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

##### 3v3 diagonals center build

**[Metal + Electricity](#electricity-and-metal)** · 26 positions · PDF p. 44

A and C plant fragments on the west side of the diamond. E extracts between them. F and the Static Posts on the east edge reach across the returning line.

**Conductive Relay** arcs to three nearby creeps for 80% of the triggering hit.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 30g | 155g | 254g | 872g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Iron Needle | 19,17 | 5 | 5 | 0.8s |
| B | Static Post | 21,17 | 10 | 4.7 | 0.6s |
| C | Iron Needle | 19,19 | 5 | 5 | 0.8s |
| D | Static Post | 21,19 | 10 | 4.7 | 0.6s |
| E | Lodestone | 18,18 | 85 | 6 | 1s |
| F | Stormcrown | 22,18 | 40 | 4.5 | 0.8s |
| G late | Copper Coil | 20,20 | 340 | 5 | 1s |

**Early numbers** · None. Complete A–F first.

**Wall** · Buy the 4g Stake at G (20,20). Fill numbers 1–19 with Iron Needle at 5g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 19,22 → 18,21 → 17,20 → 16,19 → 15,18 → 16,17 |
| 7–12 | 17,16 → 18,15 → 19,14 → 20,13 → 21,14 → 22,15 |
| 13–18 | 23,16 → 24,17 → 25,18 → 24,19 → 23,20 → 22,21 |
| 19 | 21,22 |

**Late replacements** · G takes Copper Coil (Metal lead, damage). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 9 | 19,14 | Coil Dynamo | 285 |

**Repair 8 first at 18,15.** Losing this tile can shorten one route by 36.5 cells.

[Route](#3v3-diagonals) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

##### 3v3 diagonals right build

**[Water + Ice](#ice-and-water)** · 48 positions · PDF p. 45

A puts a puddle beside the second turn. D and F slow targets leaving the return cut while E restores Water’s full range against misted flyers.

**Ice Sheet** freezes for 0.8s and slows up to three nearby enemies by 30% for 2s.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 40g | 110g | 319g | 652g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Whirlpool | 38,8 | 15 | 3 | 1.2s |
| B | Frostflick | 37,9 | 10 | 5.5 | 1s |
| C | Ripple | 38,5 | 5 | 3 | 1s |
| D | Frostflick | 38,11 | 10 | 5.5 | 1s |
| E | Mist | 35,10 | 30 | 4 | 0.5s |
| F | Snowball Launcher | 35,12 | 40 | 5.9 | 1s |
| G late | Ice Floe | 37,11 | 300 | 5.5 | 1s |

**Early numbers** · None. Complete A–F first.

**Wall** · Buy the 4g Stake at G (37,11). Fill numbers 1–41 with Ripple at 5g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 39,2 → 38,2 → 37,3 → 36,3 → 35,4 → 34,4 |
| 7–12 | 33,5 → 32,5 → 31,6 → 30,6 → 29,7 → 28,7 |
| 13–18 | 27,10 → 28,10 → 29,9 → 30,9 → 31,8 → 32,8 |
| 19–24 | 33,7 → 34,7 → 35,6 → 36,6 → 37,5 → 39,8 |
| 25–30 | 36,9 → 34,10 → 33,11 → 32,11 → 31,12 → 30,12 |
| 31–36 | 29,13 → 28,13 → 27,16 → 28,16 → 29,15 → 30,15 |
| 37–41 | 31,14 → 32,14 → 33,13 → 34,13 → 36,12 |

**Late replacements** · G takes Ice Floe (Ice lead, control). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 40 | 34,13 | Snowball Launcher | 40 |

**Repair 13 first at 27,10.** Losing this tile can shorten one route by 28.5 cells.

[Route](#3v3-diagonals) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

### Survival strategy

**Plan around wave pay**\
Standard Survival starts with 272g on the wider map. The center flag sits at 30,32, far below the cave. Choose whether to spend at the flag or along the last climb.

**Start with the double spiral**\
It leaves both approaches open until the center flag. The maze then makes both lanes climb through the same turns. The late package is the cheapest of the Survival plans.

**No passive ticks**\
Kills and wave pay fund the next section. At the next wave start, a clean first wave pays 204g on Standard. A long maze can keep earlier waves on the field, so watch the route before building.

[Spiral](#survival-spiral) · [Double spiral](#survival-double-spiral) · [Box maze](#survival-box-maze) · [Diagonals](#survival-diagonals) · [All maps](#rimewall-maze-playbook)

#### Survival spiral

**Use the bottom edge**\
The outer tail runs along the last playable row. Walkers come around the left end, circle the center flag and retrace the coil before climbing toward the cave.

**79 towers** · Left 187.8 cells · Right 206.2 cells · Full wall 905g · PDF p. 47

**Open cells and turns**\
Protect the upper wall near 26,27. Build the late crystals at the return turn, where they also see flying enemies on the direct route.

| Build | Pair | Tiles | A–D | Wall | Late |
| --- | --- | --- | --- | --- | --- |
| [Solo](#survival-spiral-build) | [Crystal + Gem](#crystal-and-gem) | 79 | 85g | 905g | 4,167g |

##### Survival spiral build

**[Crystal + Gem](#crystal-and-gem)** · 79 positions · PDF p. 48

A touches C. G joins the Crystal line when you install it. Keep B beside E so Ruby and Sapphire share their effects. F touches E only at a corner and stays independent.

**Brilliance** hits four nearby enemies at full power and makes its target take 15% more damage for 3s.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 85g | 625g | 905g | 4,167g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Prism Cannon | 29,32 | 50 | 5.5 | 1s |
| B | Ruby | 31,32 | 15 | 5 | 1s |
| C | Shardcaster | 29,31 | 10 | 5.9 | 0.9s |
| D | Shardcaster | 31,31 | 10 | 5.9 | 0.9s |
| E | Sapphire | 31,33 | 20 | 5 | 1s |
| F | Topaz | 30,34 | 30 | 5 | 1s |
| G late | Gem Lattice | 30,31 | 340 | 5.5 | 0.8s |

**Early numbers** · 44 at 30,27 — Facet Fury (235g) · 43 at 29,27 — Facet Fury (235g) · 41 at 27,27 — Sapphire (20g)

**Wall** · Buy the 4g Stake at G (30,31). Fill numbers 1–72 with Bulwark Stake at 4g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 31,34 → 29,34 → 28,34 → 27,34 → 27,33 → 27,32 |
| 7–12 | 27,31 → 27,30 → 27,29 → 28,29 → 29,29 → 30,29 |
| 13–18 | 31,29 → 32,29 → 33,29 → 33,30 → 33,31 → 33,32 |
| 19–24 | 33,33 → 33,34 → 33,35 → 33,36 → 32,36 → 31,36 |
| 25–30 | 30,36 → 29,36 → 28,36 → 27,36 → 26,36 → 25,36 |
| 31–36 | 25,35 → 25,34 → 25,33 → 25,32 → 25,31 → 25,30 |
| 37–42 | 25,29 → 25,28 → 25,27 → 26,27 → 27,27 → 28,27 |
| 43–48 | 29,27 → 30,27 → 31,27 → 32,27 → 33,27 → 34,27 |
| 49–54 | 35,27 → 35,28 → 35,29 → 35,30 → 35,31 → 35,32 |
| 55–60 | 35,33 → 35,34 → 35,35 → 35,36 → 35,37 → 35,38 |
| 61–66 | 34,38 → 33,38 → 32,38 → 31,38 → 30,38 → 29,38 |
| 67–72 | 28,38 → 27,38 → 26,38 → 25,38 → 24,38 → 23,38 |

**Late replacements** · G takes Gem Lattice (Crystal lead, damage). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 45 | 31,27 | Lattice Annihilator | 650 |
| 42 | 28,27 | Lattice Annihilator | 650 |
| 46 | 32,27 | Lattice Annihilator | 650 |
| 12 | 30,29 | Lattice Annihilator | 650 |
| 13 | 31,29 | Gem Lattice | 340 |

**Repair 40 first at 26,27.** Losing this tile can shorten one route by 74.8 cells.

[Route](#survival-spiral) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

#### Survival double spiral

**Make the last climb count**\
Walkers reach the middle flag first. On the climb back, they must enter at 24,25 and leave along column 36. Put the heavier attacks across the central bend.

**96 towers** · Left 140.9 cells · Right 140.9 cells · Full wall 915g · PDF p. 49

**Open cells and turns**\
The left and right rails meet the cliff beside the cave. If either rail is open, walkers can take a short path to the crystal.

| Build | Pair | Tiles | A–D | Wall | Late |
| --- | --- | --- | --- | --- | --- |
| [Solo](#survival-double-spiral-build) | [Wind + Gravity](#gravity-and-wind) | 96 | 120g | 915g | 2,662g |

##### Survival double spiral build

**[Wind + Gravity](#gravity-and-wind)** · 96 positions · PDF p. 50

The center flag is farther south at 30,32. Walkers enter from the lower left. Buy Tempest at E on the right bend before the outer wall. It reaches column 36 while the maze is incomplete. The late row catches flyers.

**Cyclone** deals 60% to as many as six nearby enemies and stuns for 0.3s.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 120g | 555g | 915g | 2,662g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Gale | 29,19 | 50 | 4.5 | 1.1s |
| B | Gravity's Pull | 31,19 | 50 | 3.9 | 1s |
| C | Wind Needle | 29,21 | 10 | 5 | 0.95s |
| D | Gravity Well | 31,21 | 10 | 5.5 | 0.95s |
| E | Tempest | 33,23 | 285 | 5.5 | 0.9s |
| F | Psi Emitter | 33,20 | 150 | 5.5 | 1s |
| G late | Pressure Front | 30,19 | 340 | 5.5 | 1s |

**Early numbers** · None. Complete A–F first.

**Wall** · Buy the 4g Stake at G (30,19). Fill numbers 1–89 with Bulwark Stake at 4g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 24,15 → 25,15 → 26,15 → 27,15 → 28,15 → 29,15 |
| 7–12 | 30,15 → 31,15 → 32,15 → 33,15 → 34,15 → 35,15 |
| 13–18 | 35,16 → 25,17 → 26,17 → 27,17 → 28,17 → 29,17 |
| 19–24 | 30,17 → 31,17 → 32,17 → 33,17 → 35,17 → 25,18 |
| 25–30 | 33,18 → 35,18 → 25,19 → 27,19 → 28,19 → 33,19 |
| 31–36 | 35,19 → 25,20 → 27,20 → 35,20 → 25,21 → 27,21 |
| 37–42 | 32,21 → 33,21 → 35,21 → 25,22 → 27,22 → 35,22 |
| 43–48 | 25,23 → 27,23 → 28,23 → 29,23 → 30,23 → 31,23 |
| 49–54 | 32,23 → 30,21 → 34,23 → 35,23 → 25,24 → 25,25 |
| 55–60 | 26,25 → 27,25 → 28,25 → 29,25 → 30,25 → 31,25 |
| 61–66 | 32,25 → 33,25 → 34,25 → 35,25 → 36,25 → 23,14 |
| 67–72 | 23,15 → 23,16 → 23,17 → 23,18 → 23,19 → 23,20 |
| 73–78 | 23,21 → 23,22 → 23,23 → 23,24 → 23,25 → 37,14 |
| 79–84 | 37,15 → 37,16 → 37,17 → 37,18 → 37,19 → 37,20 |
| 85–89 | 37,21 → 37,22 → 37,23 → 37,24 → 37,25 |

**Late replacements** · G takes Pressure Front (Wind lead, damage). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 59 | 30,25 | Tempest | 285 |
| 57 | 28,25 | Tempest | 285 |
| 61 | 32,25 | Tempest | 285 |
| 58 | 29,25 | Tempest | 285 |
| 60 | 31,25 | Tempest | 285 |

**Repair 1 first at 24,15.** Losing this tile can shorten one route by 60.0 cells.

[Route](#survival-double-spiral) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

#### Survival box maze

**Cover each room from range**\
Both lanes enter the south door and turn west, then east. The long-range Tech and Beam towers can follow targets from the inner room into the open return stretch.

**69 towers** · Left 135.2 cells · Right 135.2 cells · Full wall 753g · PDF p. 51

**Open cells and turns**\
Keep 30,37 free for both directions. Upgrade the upper horizontal row first when flyers begin to get through.

| Build | Pair | Tiles | A–D | Wall | Late |
| --- | --- | --- | --- | --- | --- |
| [Solo](#survival-box-maze-build) | [Tech + Beam](#beam-and-tech) | 69 | 200g | 753g | 4,741g |

##### Survival box maze build

**[Tech + Beam](#beam-and-tech)** · 69 positions · PDF p. 52

C has 19 cells of reach and can open fire before the pack reaches the flag. E roots at the return turn while F pierces along a straight. Buy Multishot before expanding the upper line.

**Lock-On** adds a 1.5× hit and 50% splash to up to four targets within 1.2 cells.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 200g | 505g | 753g | 4,741g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Bolt Platform | 29,32 | 15 | 13.5 | 1.7s |
| B | Arclight | 31,33 | 40 | 9.4 | 0.055s |
| C | Ballista | 29,31 | 135 | 19 | 3.6s |
| D | Spotlamp | 31,31 | 10 | 9 | 0.1s |
| E | Bola Rig | 30,33 | 70 | 9.5 | 0.78s |
| F | Prism Lance | 33,32 | 100 | 9.8 | 0.028s |
| G late | Orbital Laser | 30,31 | 340 | 9 | 0.5s |

**Early numbers** · 48 at 30,27 — Multishot (135g)

**Wall** · Buy the 4g Stake at G (30,31). Fill numbers 1–62 with Bulwark Stake at 4g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 29,33 → 27,35 → 27,34 → 27,33 → 27,31 → 27,30 |
| 7–12 | 27,29 → 28,29 → 29,29 → 30,29 → 31,29 → 32,29 |
| 13–18 | 33,29 → 33,30 → 33,31 → 33,33 → 33,34 → 33,35 |
| 19–24 | 32,35 → 31,35 → 30,35 → 29,35 → 28,35 → 35,37 |
| 25–30 | 34,37 → 33,37 → 32,37 → 31,37 → 29,37 → 28,37 |
| 31–36 | 27,37 → 26,37 → 25,37 → 25,36 → 25,35 → 25,34 |
| 37–42 | 25,33 → 25,32 → 25,31 → 25,30 → 25,29 → 25,28 |
| 43–48 | 25,27 → 26,27 → 27,27 → 28,27 → 29,27 → 30,27 |
| 49–54 | 31,27 → 32,27 → 33,27 → 34,27 → 35,27 → 35,28 |
| 55–60 | 35,29 → 35,30 → 35,31 → 35,32 → 35,33 → 35,34 |
| 61–62 | 35,35 → 35,36 |

**Late replacements** · G takes Orbital Laser (Beam lead, damage). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 46 | 28,27 | Aurora Lance | 350 |
| 47 | 29,27 | Aurora Lance | 350 |
| 49 | 31,27 | Aurora Lance | 350 |
| 50 | 32,27 | Aurora Lance | 350 |
| 9 | 29,29 | Aurora Lance | 350 |
| 10 | 30,29 | Aurora Lance | 350 |
| 11 | 31,29 | Aurora Lance | 350 |
| 45 | 27,27 | Multishot | 135 |
| 51 | 33,27 | Multishot | 135 |
| 8 | 28,29 | Aurora Lance | 350 |
| 12 | 32,29 | Aurora Lance | 350 |
| 13 | 33,29 | Multishot | 135 |
| 7 | 27,29 | Multishot | 135 |

**Repair 38 first at 25,32.** Losing this tile can shorten one route by 36.5 cells.

[Route](#survival-box-maze) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

#### Survival diagonals

**Spend on the grove**\
A small footprint leaves room in the budget for a Worldtree and Rainfall. Most of the extra walking occurs around 30,32. The long approach remains exposed.

**26 towers** · Left 117.4 cells · Right 117.4 cells · Full wall 1,224g · PDF p. 53

**Open cells and turns**\
Keep the top opening of the inner diamond at 30,30 and the bottom tip of the outer diamond at 30,37 open. Check the diagonal Wood links before expanding.

| Build | Pair | Tiles | A–D | Wall | Late |
| --- | --- | --- | --- | --- | --- |
| [Solo](#survival-diagonals-build) | [Wood + Water](#water-and-wood) | 26 | 125g | 1,224g | 4,563g |

##### Survival diagonals build

**[Wood + Water](#water-and-wood)** · 26 positions · PDF p. 54

E links diagonally to A and C. The Worldtree can pulse through A while F stacks Rainfall hits. D sits two squares below B in its puddle. Add the upper rain towers for the long flight path.

**Irrigation** adds a 1.2× hit and slows its target by 30% for 2s.

| A–D | A–F and early | Full wall | Late build |
| --- | --- | --- | --- |
| 125g | 1,125g | 1,224g | 4,563g |

| Mark | Tower | Column, row | Gold | Range | Interval |
| --- | --- | --- | --- | --- | --- |
| A | Rootbinder | 29,31 | 25 | 4 | 1.6s |
| B | Whirlpool | 31,31 | 15 | 3 | 1.2s |
| C | Seedspitter | 29,33 | 55 | 6 | 0.8s |
| D | Mist | 31,33 | 30 | 4 | 0.5s |
| E | Worldtree | 28,32 | 500 | 8 | 2.5s |
| F | Rainfall | 32,32 | 500 | 9 | 0.3s |
| G late | Mangrove | 30,34 | 340 | 5 | 1.1s |

**Early numbers** · None. Complete A–F first.

**Wall** · Buy the 4g Stake at G (30,34). Fill numbers 1–19 with Thorn Tree at 5g each, skipping early numbers. Follow each row of coordinates from left to right.

| Numbers | Ordered coordinates |
| --- | --- |
| 1–6 | 29,36 → 28,35 → 27,34 → 26,33 → 25,32 → 26,31 |
| 7–12 | 27,30 → 28,29 → 29,28 → 30,27 → 31,28 → 32,29 |
| 13–18 | 33,30 → 34,31 → 35,32 → 34,33 → 33,34 → 32,35 |
| 19 | 31,36 |

**Late replacements** · G takes Mangrove (Wood lead, damage). Then replace the following cells.

| Number | Column, row | Tower | Gold |
| --- | --- | --- | --- |
| 10 | 30,27 | Rainfall | 500 |
| 9 | 29,28 | Mist | 30 |
| 11 | 31,28 | Rainfall | 500 |
| 8 | 28,29 | Rainfall | 500 |
| 12 | 32,29 | Rainfall | 500 |
| 7 | 27,30 | Rainfall | 500 |
| 13 | 33,30 | Rainfall | 500 |

**Repair 9 first at 29,28.** Losing this tile can shorten one route by 40.6 cells.

[Route](#survival-diagonals) · [Build steps](#how-to-build-a-plan) · [Synergy rules](#synergy-placement-and-timing) · [All maps](#rimewall-maze-playbook)

### 2v2 mixed layouts

Pick a center shape, then use the left row and right column. Each table shows the shorter lane in cells. Bold numbers mark the longest minimum route for that center. The 64 combinations include the four matching plans. Mixed configurations were checked for routing only.

**Center · [Spiral](#2v2-spiral)**

| Left / Right | Spiral | Double spiral | Box maze | Diagonals |
| --- | --- | --- | --- | --- |
| [Spiral](#2v2-spiral) | **94.2** | 77.1 | 78.8 | 90.1 |
| [Double spiral](#2v2-double-spiral) | 77.1 | 77.1 | 77.1 | 77.1 |
| [Box maze](#2v2-box-maze) | 78.8 | 77.1 | 78.8 | 78.8 |
| [Diagonals](#2v2-diagonals) | 90.1 | 77.1 | 78.8 | 90.1 |

**Center · [Double spiral](#2v2-double-spiral)**

| Left / Right | Spiral | Double spiral | Box maze | Diagonals |
| --- | --- | --- | --- | --- |
| [Spiral](#2v2-spiral) | **93.6** | 76.6 | 78.2 | 89.5 |
| [Double spiral](#2v2-double-spiral) | 76.6 | 76.6 | 76.6 | 76.6 |
| [Box maze](#2v2-box-maze) | 78.2 | 76.6 | 78.2 | 78.2 |
| [Diagonals](#2v2-diagonals) | 89.5 | 76.6 | 78.2 | 89.5 |

**Center · [Box maze](#2v2-box-maze)**

| Left / Right | Spiral | Double spiral | Box maze | Diagonals |
| --- | --- | --- | --- | --- |
| [Spiral](#2v2-spiral) | **110.2** | 106.0 | 105.1 | **110.2** |
| [Double spiral](#2v2-double-spiral) | 93.1 | 93.1 | 93.1 | 93.1 |
| [Box maze](#2v2-box-maze) | 94.8 | 94.8 | 94.8 | 94.8 |
| [Diagonals](#2v2-diagonals) | 106.1 | 106.0 | 105.1 | 106.1 |

**Center · [Diagonals](#2v2-diagonals)**

| Left / Right | Spiral | Double spiral | Box maze | Diagonals |
| --- | --- | --- | --- | --- |
| [Spiral](#2v2-spiral) | **127.0** | 113.3 | 111.6 | 126.3 |
| [Double spiral](#2v2-double-spiral) | 113.3 | 113.3 | 111.6 | 113.3 |
| [Box maze](#2v2-box-maze) | 111.6 | 111.6 | 111.6 | 111.6 |
| [Diagonals](#2v2-diagonals) | 126.3 | 113.3 | 111.6 | 126.3 |

**Spiral flanks with a diagonal center** · 84 towers · 127.0 cells on both routes.

Use the [left spiral](#2v2-spiral-left-build) and [right spiral](#2v2-spiral-right-build) for the flanks only. Copy the shared center from the [left diagonal](#2v2-diagonals-left-build) and [right diagonal](#2v2-diagonals-right-build) insets. Build the center with 4g Stakes or your licensed towers. Leave the openings unchanged. Both players must use the same center pattern. Ignore the original center numbers from the flanks.

### 3v3 mixed layouts

Pick a center shape, then use the left row and right column. Each table shows the shorter lane in cells. Bold numbers mark the longest minimum route for that center. The 64 combinations include the four matching plans. Mixed configurations were checked for routing only.

**Center · [Spiral](#3v3-spiral)**

| Left / Right | Spiral | Double spiral | Box maze | Diagonals |
| --- | --- | --- | --- | --- |
| [Spiral](#3v3-spiral) | 153.1 | 157.4 | 135.5 | 150.1 |
| [Double spiral](#3v3-double-spiral) | 153.1 | **176.0** | 135.5 | 150.1 |
| [Box maze](#3v3-box-maze) | 148.2 | 148.2 | 135.5 | 148.2 |
| [Diagonals](#3v3-diagonals) | 153.1 | 166.1 | 135.5 | 150.1 |

**Center · [Double spiral](#3v3-double-spiral)**

| Left / Right | Spiral | Double spiral | Box maze | Diagonals |
| --- | --- | --- | --- | --- |
| [Spiral](#3v3-spiral) | 125.4 | 123.1 | 99.6 | 116.7 |
| [Double spiral](#3v3-double-spiral) | 125.4 | **143.1** | 99.6 | 116.7 |
| [Box maze](#3v3-box-maze) | 107.6 | 107.6 | 99.6 | 107.6 |
| [Diagonals](#3v3-diagonals) | 124.7 | 124.7 | 99.6 | 116.7 |

**Center · [Box maze](#3v3-box-maze)**

| Left / Right | Spiral | Double spiral | Box maze | Diagonals |
| --- | --- | --- | --- | --- |
| [Spiral](#3v3-spiral) | 139.1 | 138.6 | 111.4 | 129.3 |
| [Double spiral](#3v3-double-spiral) | 138.6 | **155.7** | 111.4 | 129.3 |
| [Box maze](#3v3-box-maze) | 111.4 | 111.4 | 111.4 | 111.4 |
| [Diagonals](#3v3-diagonals) | 129.3 | 129.3 | 111.4 | 129.3 |

**Center · [Diagonals](#3v3-diagonals)**

| Left / Right | Spiral | Double spiral | Box maze | Diagonals |
| --- | --- | --- | --- | --- |
| [Spiral](#3v3-spiral) | 138.9 | 133.5 | 114.1 | 132.0 |
| [Double spiral](#3v3-double-spiral) | 133.5 | **158.5** | 114.1 | 132.0 |
| [Box maze](#3v3-box-maze) | 114.1 | 114.1 | 114.1 | 114.1 |
| [Diagonals](#3v3-diagonals) | 132.0 | 132.0 | 114.1 | 132.0 |

**Double spirals with a single center spiral** · 189 towers · 192.6 cells left · 176.0 cells right.

Use [left double spiral](#3v3-double-spiral-left-build), [center spiral](#3v3-spiral-center-build) and [right double spiral](#3v3-double-spiral-right-build). Keep each player’s original tower list. The shorter route gains 22.8 cells over the matched spiral for 68 more towers.

For a smaller build, use spiral flanks and a diagonal center. Both routes measure 138.9 cells with 102 towers.

### Air defense

Flying mobs cross walls and visit both required flags on their lane. Aim for the direct flight line. Wave 5 has ten Drake Whelps at 319 HP each, or 796 HP in Survival. Wave 17 has ten Elder Drakes at 2,799 HP each, or 6,985 in Survival.

Each row compares two runs with the same wave and seed. Scores count kills out of ten.

| Layout | Wave | Initial kills | Revised kills | Change |
| --- | --- | --- | --- | --- |
| [Solo spiral](#solo-spiral) | 5 | 7 | 10 | Skyfall Brazier at 12 before extending the spiral. |
| [Solo diagonals](#solo-diagonals) | 5 | 2 | 10 | Whiteout Spire at 9 and Seedspitter at 11. |
| [Solo double spiral](#solo-double-spiral) | 17 | 0 | 10 | Coil Dynamos on the upper edge at 3 and 5. |
| [2v2 spiral](#2v2-spiral) | 17 | 2 | 10 | Left builds Tempest at 25 and Right builds Absolute Zero at 25. |
| [Survival double spiral](#survival-double-spiral) | 17 | 1 | 10 | Tempests at 57–61 along the approach. |

Sandstorm grounds after 15 air hits. Rainfall needs 50 hits or 25 with active Mist from the same seat. Its landing lasts 4s with a 10s cooldown. The flyer can resume the direct route.

### Combat trials

Median seconds from release to the last kill at each build stage. Every plan cleared all three trials per wave. A result over 30s can overlap the next wave. Each trial used one batch of ten except the Sapper Swarm, which had 26.

The waves were Pathfinder (1), Drake Whelp (5), Sapper Swarm (7), Glacier Basilisk (14) and Elder Drake (17).

| Plan | W1 open | W5 early | W7 wall | W14 late | W17 late |
| --- | --- | --- | --- | --- | --- |
| [Solo spiral](#solo-spiral) | 37.8 | 31.0 | 37.4 | 29.8 | 26.6 |
| [Solo double spiral](#solo-double-spiral) | 38.9 | 28.4 | 39.6 | 30.0 | 24.6 |
| [Solo box maze](#solo-box-maze) | 34.8 | 29.0 | 32.8 | 32.9 | 24.8 |
| [Solo diagonals](#solo-diagonals) | 40.4 | 36.9 | 38.4 | 39.1 | 37.7 |
| [2v2 spiral](#2v2-spiral) | 27.1 | 24.9 | 36.9 | 44.3 | 35.2 |
| [2v2 double spiral](#2v2-double-spiral) | 18.6 | 28.6 | 24.7 | 19.1 | 25.9 |
| [2v2 box maze](#2v2-box-maze) | 24.3 | 26.6 | 32.3 | 30.8 | 22.5 |
| [2v2 diagonals](#2v2-diagonals) | 19.4 | 18.6 | 29.9 | 46.3 | 25.7 |
| [3v3 spiral](#3v3-spiral) | 24.1 | 21.8 | 32.1 | 35.5 | 24.9 |
| [3v3 double spiral](#3v3-double-spiral) | 19.1 | 25.4 | 36.1 | 24.7 | 25.8 |
| [3v3 box maze](#3v3-box-maze) | 24.7 | 23.2 | 38.6 | 39.5 | 31.0 |
| [3v3 diagonals](#3v3-diagonals) | 23.5 | 25.6 | 29.4 | 63.3 | 51.5 |
| [Survival spiral](#survival-spiral) | 54.8 | 38.1 | 50.4 | 34.4 | 31.6 |
| [Survival double spiral](#survival-double-spiral) | 61.7 | 40.3 | 66.0 | 60.2 | 38.4 |
| [Survival box maze](#survival-box-maze) | 48.6 | 39.6 | 53.0 | 33.8 | 33.1 |
| [Survival diagonals](#survival-diagonals) | 50.9 | 37.6 | 42.4 | 35.0 | 36.7 |

### Seven waves from an empty board

One scripted run per final plan used seed 1701. The first wave started at 30s. New waves followed every 30s. All 16 plans stopped 86 enemies apiece without late replacements. Each seat tried to buy its next affordable tile every 0.5s. Waits count blocked attempts that succeeded on retry.

| Layout | Tiles | Wall ready | Last kill | Waits | Leaks |
| --- | --- | --- | --- | --- | --- |
| [Solo spiral](#solo-spiral) | 45 | 106s | 247s | 0 | 0 |
| [Solo double spiral](#solo-double-spiral) | 48 | 84s | 246s | 0 | 0 |
| [Solo box maze](#solo-box-maze) | 64 | 162s | 242s | 0 | 0 |
| [Solo diagonals](#solo-diagonals) | 26 | 93s | 248s | 0 | 0 |
| [2v2 spiral](#2v2-spiral) | 68 | 67s | 247s | 0 | 0 |
| [2v2 double spiral](#2v2-double-spiral) | 82 | 105s | 235s | 0 | 0 |
| [2v2 box maze](#2v2-box-maze) | 90 | 135s | 244s | 5 | 0 |
| [2v2 diagonals](#2v2-diagonals) | 94 | 94s | 239s | 0 | 0 |
| [3v3 spiral](#3v3-spiral) | 121 | 85s | 241s | 0 | 0 |
| [3v3 double spiral](#3v3-double-spiral) | 192 | 157s | 243s | 4 | 0 |
| [3v3 box maze](#3v3-box-maze) | 154 | 135s | 248s | 0 | 0 |
| [3v3 diagonals](#3v3-diagonals) | 122 | 84s | 239s | 0 | 0 |
| [Survival spiral](#survival-spiral) | 79 | 147s | 267s | 6 | 0 |
| [Survival double spiral](#survival-double-spiral) | 96 | 145s | 275s | 0 | 0 |
| [Survival box maze](#survival-box-maze) | 69 | 126s | 261s | 0 | 0 |
| [Survival diagonals](#survival-diagonals) | 26 | 162s | 251s | 0 | 0 |

**Why Tempest moved to 33,23**\
Nine Duskstalkers escaped in wave 3 when E was in the middle of the Survival double spiral. Moving it right covered the temporary bypass. The [revised grid](#survival-double-spiral-build) held in three opening runs.

### Repair priorities

Each grid identifies the tile whose loss removes the most distance from either route in that seat’s section. Multiple tiles can tie. On the 3v3 double spiral, losing Left 1 at 1,2 opens the cliff side and removes 70 cells. Right 1 at 39,2 protects the opposite side. Rebuild when clear and confirm that the pack returns across the top row.

| Problem | Action |
| --- | --- |
| Placement refused | Wait until the walker clears the cell. Check that no unit is trapped and both flags remain reachable. Never fill a marked door. |
| A wall is missing on one screen | Compare boards before finishing a shared turn. Occupied cells can delay synchronization. The owner must sell or repair a tower. |
| A send attacks the wall | A siege attacker can hit nearby towers with both paths open. Protect the bend with a Stake, upgrade its defenses and check for a shortcut. |
| Running short of gold | Keep the lettered attacks and early air positions. Buy the next connected section with the repeat tower. Delay the synergy swap. |

### Synergy placement and timing

Place the Frostfire Brazier at G (20,17) in the [solo Ice and Fire spiral](#solo-spiral-build). Its 2.2-cell Rally gives 10% more direct damage to A–D and the Skyfall Brazier at 12. E is one column over and two rows down. That is 2.24 cells center to center. It can trigger Shatter but misses Rally by 0.04 cells.

Either element can prime. Ice hits at 0.0s for a 3s mark. Fire at 0.8s spends it on Shatter. The same pair can react again at 1.8s if a fresh mark is available. Self-triggers use half power with 2.5s cooldowns per tower and target.

**Control · 300g**\
Hoarfrost Pine makes the target take 15% more direct damage from the pair for 2.5s. Place it where several attacks can follow.

**Damage · 340g**\
Frostfire Brazier deals 35% more to slowed, frozen, stunned or rooted targets. Rally applies once to eligible nearby towers you own. Water Polo costs 320g. Allow 3.6s to build G.

[Unlocks](#builder-directory) · [Reaction rules](#how-a-pairing-fires) · [All pairings](#pairing-index)

### Test notes

**Placement**\
The test build supplied terrain, protected cells, the tower catalog, placement checks and A* pathfinding. Staged orders passed 1,480 placement checks, including replacements. Each plan also passed with each nonempty subset of seats.

**Distance**\
Distances start at the river exit and include the side flag, shared flag and crystal. Each straight step counts as 1 cell and each diagonal as √2. Gains use unrounded distances. Removing each tower separately identified repair priorities.

**Combat**\
The local simulation ran movement, targeting, attack, projectile and effect routines at 30 steps per second. Isolated trials began with completed rank-zero towers, default targeting, no attunement and no overtime. Seeds were 1701, 3929 and 8123.

**Opening budget**\
Each normal seat used only 44g to start and 35g every 10s. Standard Survival used 272g plus kills and wave pay. Completed towers kept earned ranks. Occupied tiles delayed the next purchase. Wall times round up to whole seconds.

**Limits**\
Each wave used one two-lane batch. The trials exclude rival sends, network delay, AI purchases and extra offline team batches. Waves can overlap. Actual players may build more slowly.

**Resale**\
Selling within 8s refunds the full price. Late totals assume 75% resale rounded to whole gold.

[All maps](#rimewall-maze-playbook) · [All guides](#rimewall-guides)

---

## Earth, Wood and Metal field guide

[All guides](#rimewall-guides) · [Maze playbook](#rimewall-maze-playbook) · [Compendium](#rimewall-compendium)

**19 December 2026** · [Test build a27f08e](https://github.com/gjl15/rimewall/blob/a27f08e57768dd2d82986593aa81394cfa3f5109/test/index.html#L2455-L3440) · [Test cases](https://github.com/gjl15/rimewall/blob/a27f08e57768dd2d82986593aa81394cfa3f5109/test/trio.test.cjs) · [Change log](https://github.com/gjl15/rimewall/blob/a27f08e57768dd2d82986593aa81394cfa3f5109/test/changelog.md)

These seven formations use the west lane of the standard board. Start at A1 just below the river beside the outer wall. Count right to M and down to row 13. The gold line traces the route. Red dots show enemies and a crosshair marks a sample target.

All seven base layouts kept both routes open in the game pathfinder. The prices cover the complete formations. Examples use base damage before armor or buffs. Target choice and firing times can change the outcome.

[Earth](#field-guide-to-earth) · [Wood](#field-guide-to-wood) · [Metal](#field-guide-to-metal) · [Pairings](#pair-two-builders-at-a-turn)

| Formation | Builder | Tower count | Gold | PDF page |
| --- | --- | --- | --- | --- |
| [Cross Fissures at one gap](#cross-fissures-at-one-gap) | Earth | 15 | 305 | 3 |
| [Keep fliers on the ground](#keep-fliers-on-the-ground) | Earth | 5 | 510 | 4 |
| [Meet at the midpoint](#meet-at-the-midpoint) | Earth | 7 | 2,030 | 5 |
| [Grow a diagonal grove](#grow-a-diagonal-grove) | Wood | 9 | 1,135 | 7 |
| [Hold the pack at the turn](#hold-the-pack-at-the-turn) | Wood | 17 | 1,670 | 8 |
| [Make every step count](#make-every-step-count) | Metal | 27 | 230 | 10 |
| [Unlock all six alloys](#unlock-all-six-alloys) | Metal | 6 | 590 | 11 |

### Field guide to Earth

Force ground mobs into a narrow lane. Sandstorm brings fliers down so the other five Earth towers can hit them.

| Tower | Gold | Hit | Interval | Range | Targets |
| --- | --- | --- | --- | --- | --- |
| T1 Seismic Wave | 10 | 10 | 1.15 s | 7 | Ground |
| T2 Fissure | 35 | 32 | 1.8 s | 7 | Ground |
| T3 Quicksand | 65 | 27 | 2 s | 6 | Ground |
| T4 Sandstorm | 125 | 6 | 0.3 s | 9 | Ground + air |
| T5 Seismic Eruption | 275 | 270 | 3 s | 6 | Ground |
| T6 Quake | 500 | 350 | 5 s | 50 | Ground |

- **Seismic Wave** · The target cell takes 150% damage. A shove into a tower or wall stuns the mob.
- **Fissure** · A crack stretches up to 10 cells in the shot’s direction and lasts 6 seconds.
- **Quicksand** · A pool with a 2-cell radius lasts 6 seconds. It traps mobs and delays takeoff.
- **Sandstorm** · Slows ground mobs by 30%. The 15th qualifying hit grounds a flier for 3 path cells.
- **Seismic Eruption** · Launches mobs for 1 second. Nearby cracks add vents, then two weaker pulses follow.
- **Quake** · Expanding rings stop at the river. Collisions add damage and can stun ground mobs.

Gold is the full build price. Upgrading costs the difference. Damage is the base value used by each skill. Range is in cells, and the interval is the time between attacks.

**Where Seismic Wave hits**

| Distance | Cells | Base damage |
| --- | --- | --- |
| Center | 1 | 150% |
| One step | 4 | 100% |
| Two steps | 8 | 50% |

The pulse centers on the target. The four cells touching it take full damage. The eight cells in the outer ring take half damage.

Ground mobs slow by 30% for 1.5 seconds. A wall collision stuns a normal mob for 1 second. A landed flier takes triple damage and slows by 45% for 3 seconds.

**Landed flier at the center** · 10 × 1.5 × 3 = 45 damage.

#### Cross Fissures at one gap

Leave E8 open in the tower wall. Three Fissures can trigger an Earthquake there. A fourth can turn it into a Major Quake.

**West lane · 305 gold** · Field guide p. 3

1. **Build the wall** · Fill row 8 except E8. Put Quicksand at F8 to slow targets in the gap.
2. **Cover three angles** · Place Fissures at C8, E10 and C6. They can hit E8 from the side, below and diagonally.
3. **Add the fourth** · G6 supplies the other diagonal. Give all four the same targeting priority.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Seismic Wave | 10 | A8, B8, D8, G8, H8, I8, J8, K8, L8, M8 |
| 2 | Fissure | 4 | C8, E10, C6, G6 |
| 3 | Quicksand | 1 | F8 |

**What counts as a crossing**

Every pair of cracks must cross in one cell at least 45° from parallel. Opposite shots share an axis. Each shot locks onto the mob’s position at launch, so the crossing can shift.

| Event | Burst | Radius | Stun | Slow |
| --- | --- | --- | --- | --- |
| Earthquake | 1.5× | 3 cells | 0.75 s | 40% for 2 s |
| Major Quake | 2× | 4 cells | 1 s | 50% for 3 s |

Use the strongest contributing Fissure for the burst. With base 32, that gives 48 or 64 damage before armor. One aftershock follows an Earthquake and two follow a Major Quake. Each deals 25% of the burst along the cracks.

A crossing waits 0.28 seconds to fire. If a Seismic Wave covers it during that window, the burst gains 25% damage, 1 cell of radius and 0.5 seconds of slow. The cell then locks for 4 seconds.

[Full Earth chapter](#earth-towers) · [Field guide contents](#earth-wood-and-metal-field-guide)

#### Keep fliers on the ground

Cover the approach with Sandstorm. A pool beneath the landing point gives Seismic Wave and Seismic Eruption more time to hit a flier.

**West lane · 510 gold** · Field guide p. 4

1. **Start with Sandstorm** · E4 covers this stretch with a 9-cell radius. Its 15th qualifying hit forces a flier to walk 3 cells.
2. **Overlap the landing** · C6 can place Quicksand on B6. A7 can shove the landed target toward a tower.
3. **Add the eruption** · Place Fissure at F9 and Eruption at C8. The dashed line shows a possible crack through B6.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Seismic Wave | 1 | A7 |
| 2 | Fissure | 1 | F9 |
| 3 | Quicksand | 1 | C6 |
| 4 | Sandstorm | 1 | E4 |
| 5 | Seismic Eruption | 1 | C8 |

**How long does Quicksand hold a flier?**

The pool stays at the impact point for 6 seconds. A flier can take off only after it leaves the pool, finishes its required walk and clears the exit delay.

| Time sinking | Ground effect | Exit delay |
| --- | --- | --- |
| Under 1 s | 15% slow | 0.5 s |
| 1 to under 2 s | 30% slow | 1 s |
| 2 to under 3 s | 50% slow | 2 s |
| 3 s or longer | 50% slow and a 1.25 s trap | 3 s |

A nearby Fissure earthquake or Seismic Eruption liquefies the pool. Mobs sink twice as fast and grounded fliers face 2 extra seconds of takeoff delay.

Seismic Eruption adds up to three vents along nearby cracks. Each vent hits for 40% of the main blast. The blast and vents repeat at 1 and 2 seconds for 20% of their own damage.

[Full Earth chapter](#earth-towers) · [Field guide contents](#earth-wood-and-metal-field-guide)

#### Meet at the midpoint

Quake towers send rings across their own bank at 5 cells per second. Two opposing rings can burst at the gap. Extra rings can join that burst.

**West lane · 2,030 gold** · Field guide p. 5

1. **Set the opposing pair** · A6 and I6 sit 4 cells from E6. If they fire together, both rings reach E6 after 0.8 seconds.
2. **Add matching distances** · E10 and E2 send two more rings. Arrivals within 0.16 seconds of the collision can join it.
3. **Watch the bank** · Each ring stops at the near riverbank. Its other arcs keep spreading over land.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Seismic Wave | 3 | B6, C6, D6 |
| 6 | Quake | 4 | A6, I6, E10, E2 |

**Seismic Convergence**

Three or four fronts at a head-on collision trigger Seismic Convergence. The totals below assume a mob at E6 takes every 350-damage hit at full power before armor.

| Fronts | Bonus | Radius | Stun | Total hit |
| --- | --- | --- | --- | --- |
| 2 | +25% | 1 cell | 1.25 s | 875 |
| 3 | +50% | 2 cells | 1.75 s | 1,575 |
| 4 | +75% | 3 cells | 2 s | 2,450 |

**Glancing hits and head-on hits**

Two fronts hitting a mob under 45° apart add 15% damage. From 45° to under 90° they add 20% and slow it. At 90° or more they add 25% and stun it for 0.75 to 1.25 seconds. Arcs meeting at 150° or more cancel beyond the impact.

At 5 cells a ring drops to 75% power, then to 50% at 10 cells. Bosses take collision damage but resist the stun. Airborne mobs are safe.

[Full Earth chapter](#earth-towers) · [Field guide contents](#earth-wood-and-metal-field-guide)

### Field guide to Wood

Put thorns beside the walking route and keep an unbroken line back to Worldtree. Seedspitter is the first Wood tower that can hit air.

| Tower | Gold | Hit | Interval | Range | Targets |
| --- | --- | --- | --- | --- | --- |
| T1 Thorn Tree | 5 | 10 | 0.95 s | 3 | Ground |
| T2 Rootbinder | 25 | 55 | 1.6 s | 4 | Ground |
| T3 Seedspitter | 55 | 52 | 0.8 s | 6 | Ground + air |
| T4 Vineweaver | 90 | 90 | 1.4 s | 6 | Ground + air |
| T5 Blossom | 160 | 100 | 1.6 s | 5 | Ground + air |
| T6 Canopy | 270 | 160 | 2 s | 6 | Ground + air |
| T7 Worldtree | 500 | 260 | 2.5 s | 8 | Ground + air |

- **Thorn Tree** · Thorns burst around the tree. A second thorn pierces 2 cells beyond the blast.
- **Rootbinder** · Roots hold for up to 3 seconds, then rupture. Kills within 4 cells feed the grove.
- **Seedspitter** · Up to 3 seeds per mob spread on death or at maturity. Each can infect 2 more mobs.
- **Vineweaver** · Links up to 4 mobs for 5 seconds. Each takes 10% of direct damage to another.
- **Blossom** · Marks mobs for 3 seconds. Direct Wood hits deal 10% more to marked targets.
- **Canopy** · Fires 24 leaves over 2 seconds. Each can pierce a second mob and critically hit.
- **Worldtree** · Activates shared growth. Attacks send 16 leaves and pulse through linked root zones.

A 30-gold opening pairs Thorn Tree with Rootbinder. Add Seedspitter for 55 gold to cover air, then keep a connected spot open for Worldtree.

**Thorn Tree damage by distance**

| Distance | 1 cell | 2 cells | 3 cells | 4 cells | 5 cells |
| --- | --- | --- | --- | --- | --- |
| Hit | 100% | 75% | 50% | 50% pierce | 25% pierce |

A target within the 3-cell diamond triggers the burst. Only mobs in the outward shot’s line take damage in cells 4 and 5. Count horizontal and vertical steps for the diamond.

Rootbinder deals its base damage over 3 seconds, then 50% more on rupture. Direct hits totaling 10% of the mob’s max HP break the root early. Root immunity lasts 3 seconds.

#### Grow a diagonal grove

Wood towers connect when they touch at a corner or an edge. A chain can carry the Worldtree bonus beyond its attack range.

**West lane · 1,135 gold** · Field guide p. 7

1. **Join the corners** · Build from A4 through H11. Set Canopy at I11 so it covers the turn. H11 is the Worldtree.
2. **Cover the route** · C6 and F9 collect kills in the green diamonds. A kill in both zones still earns 5 nutrients.
3. **Protect the link** · Selling the Thorn Tree outlined at D7 disconnects A4 through C6. Rebuild it to regain the bonus.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Thorn Tree | 2 | B5, D7 |
| 2 | Rootbinder | 2 | C6, F9 |
| 3 | Seedspitter | 1 | A4 |
| 4 | Vineweaver | 1 | E8 |
| 5 | Blossom | 1 | G10 |
| 6 | Canopy | 1 | I11 |
| 7 | Worldtree | 1 | H11 |

**One damage rank for the whole grove**

The first completed Worldtree starts collection. Each rank adds 5% of base damage to every linked Wood tower at once. A new connection inherits the current rank.

| Rank | Nutrients | Damage |
| --- | --- | --- |
| 1 | 100 | +5% |
| 2 | 300 | +10% |
| 5 | 1,500 | +25% |
| 10 | 5,500 | +50% |
| 20 | 21,000 | +100% |

| Nutrient source | Gain |
| --- | --- |
| Kill inside root territory | +5 |
| Each second rooted | +1 |
| Seed germinates | +2 |
| Infected mob dies | +3 |
| Each mob in a new vine group | +1 |
| Each Worldtree per second | +1 |

Rank r starts at 50 × r × (r + 1) total nutrients.

At rank 5 a Thorn Tree’s base damage rises from 10 to 12.5. Check Inspect for the tower’s connection and progress. Selling the last Worldtree pauses the bonus but saves the rank.

[Full Wood chapter](#wood-towers) · [Field guide contents](#earth-wood-and-metal-field-guide)

#### Hold the pack at the turn

Two staggered walls send mobs past the same towers twice. Put a Rootbinder at each turn and let Canopy fire down the lane between them.

**West lane · 1,670 gold** · Field guide p. 8

1. **Leave two openings** · End the upper wall at G6. Start the lower wall at D8. Mobs turn at H6, then return toward C8.
2. **Link the pack** · E6 ties nearby mobs to the slowest pace. Rooting one can stop the group for half a second.
3. **Activate each wall** · D6 and E8 each hold a Worldtree. Both walls share one rank. The second tree adds production.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Thorn Tree | 9 | A6, F8, G8, H8, I8, J8, K8, L8, M8 |
| 2 | Rootbinder | 2 | G6, D8 |
| 3 | Seedspitter | 1 | B6 |
| 4 | Vineweaver | 1 | E6 |
| 5 | Blossom | 1 | C6 |
| 6 | Canopy | 1 | F6 |
| 7 | Worldtree | 2 | D6, E8 |

**Flourish lasts 5 seconds every 20 seconds**

Flourish costs no nutrients. It speeds up the 6-second seed cycle and boosts the rest of the grove. Secondary seeds spread at half strength for up to two generations.

| Tower | Flourish effect |
| --- | --- |
| Thorn Tree | Repeats its burst 0.2 seconds later. |
| Rootbinder | New roots deal 50% more constriction and rupture damage. |
| Seedspitter | Active seeds advance 2 seconds when Flourish starts. |
| Vineweaver | Links up to 6 mobs instead of 4. |
| Blossom | Pollen coverage expands from 5 cells to 7. |
| Canopy | Fires 36 leaves per attack, up from 24. |
| Worldtree | Sends a second root pulse after 0.5 seconds. |

Keep Canopy near Blossom for 15% faster attacks outside Flourish. A leaf deals 8% of base damage and has a 10% chance to hit for double. Worldtree pulses hit rooted mobs twice as hard.

[Full Wood chapter](#wood-towers) · [Field guide contents](#earth-wood-and-metal-field-guide)

### Field guide to Metal

Embed fragments near the entrance, extract them while the pack is still moving, then spend the recovered metal on alloy shots or Metalstorm.

| Tower | Gold | Hit | Interval | Range | Targets |
| --- | --- | --- | --- | --- | --- |
| T1 Iron Needle | 5 | 9 | 0.8 s | 5 | Ground + air |
| T2 Silver Mirror | 20 | 22 | 0.9 s | 6 | Ground + air |
| T3 Gold Gilder | 45 | 42 | 1 s | 5 | Ground + air |
| T4 Lodestone | 85 | 80 | 1 s | 6 | Ground + air |
| T5 Platinum Crucible | 165 | 143 | 1.1 s | 6 | Ground + air |
| T6 Forge | 270 | 230 | 1.15 s | 7 | Ground + air |
| T7 Metalstorm | 500 | 95 | 1.25 s | 8 | Ground + air |

- **Iron Needle** · Pierces 6 armor and hits up to 3 mobs in line. Iron builds fatigue.
- **Silver Mirror** · Shots bounce off tower faces up to 3 times and can hit up to 5 distinct mobs.
- **Gold Gilder** · Each hit adds a gilding stack. More gold drops when a gilded mob dies.
- **Lodestone** · Extracts fragments from nearby mobs, opens wounds and fires recovered metal back.
- **Platinum Crucible** · Applies a catalyst for 4 seconds. Extraction and its bleed become 50% stronger.
- **Forge** · Consumes two matching fragments per alloy shot. Pick an unlocked recipe in Inspect.
- **Metalstorm** · Hits every mob in range. Each mob that receives a stored fragment takes double damage.

Iron Needle, Silver Mirror and Lodestone cost 110 gold together. Add a Forge touching both material towers for a 380-gold Barbed Ricochet build.

**What each material adds**

| Material | Effect |
| --- | --- |
| Iron / Fe | Each fatigue stack gives direct Metal hits +3% damage and reduces armor against Metal by 5%. The cap is 10 stacks. |
| Silver / Ag | For 3 seconds, direct Metal hits have a 20% chance to deal double damage. |
| Gold / Au | Each stack adds 3% to incoming direct damage and kill bounty. Five stacks give +15% to both. |
| Platinum / Pt | A direct Metal hit can echo 25% damage once every 1.5 seconds on a catalyzed target. The catalyst also boosts extraction. |

#### Make every step count

A wound deals damage for each cell the mob walks. Put Lodestone at the first bend so the pack still has a long way to travel after extraction.

**West lane · 230 gold** · Field guide p. 10

1. **Make three passes** · Fill A5 to H5, D7 to M7 and A9 to H9 as shown. Iron Needle at B6 can fire along the middle lane.
2. **Bank a shot** · Silver Mirror at F5 can hit G6, bounce off the row 7 wall and hit H6. The blue line shows that angle.
3. **Extract early** · Lodestone at H5 pulls up to 6 fragments per mob. It can fire one back for 140% base damage.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Iron Needle | 25 | A5, B5, C5, D5, E5, G5, B6, D7, E7, F7, G7, H7, I7, J7, K7, L7, M7, A9, B9, C9, D9, E9, F9, G9, H9 |
| 2 | Silver Mirror | 1 | F5 |
| 4 | Lodestone | 1 | H5 |

**From A to B, the mob walks 14 cells**

The route goes 6 cells left, 2 down and 6 right. A base Lodestone wound deals 2 damage per stack per cell. At 2 cells per second, the mob covers this stretch in 7 seconds.

**5 bleed stacks × 2 damage per cell × 14 cells = 140 damage.**

**When the pack stops**

A wound lasts 10 seconds and can reach 12 stacks per player. A root or stun pauses bleed damage while the timer keeps running. If mobs stop for 4 seconds on this route, they can walk only 12 cells before the wound expires. Five stacks would deal 120 damage.

Silver keeps 80% damage after each bounce and each additional target. In the shot shown, G6 takes 22 damage. After one bounce the hit on H6 deals 22 × 0.8 × 0.8 = 14.08 before modifiers.

[Full Metal chapter](#metal-towers) · [Field guide contents](#earth-wood-and-metal-field-guide)

#### Unlock all six alloys

Two neighboring materials unlock one recipe. Put all four around a single Forge to choose among six. The Forge uses one recipe at a time.

**West lane · 590 gold** · Field guide p. 11

1. **Place the Forge at E6** · Add Iron at D6, Silver at E5, Gold at F6 and Platinum at E7. Corner neighbors also count.
2. **Recover ammunition** · Lodestone at F8 reaches B6. It only needs to cover the mobs carrying fragments to supply your Forge.
3. **Pick the recipe** · Open Inspect on the Forge. Each alloy shot spends one recovered fragment of each listed metal.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Iron Needle | 1 | D6 |
| 2 | Silver Mirror | 1 | E5 |
| 3 | Gold Gilder | 1 | F6 |
| 4 | Lodestone | 1 | F8 |
| 5 | Platinum Crucible | 1 | E7 |
| 6 | Forge | 1 | E6 |

**Choose the effect your lane needs**

| Pair | Alloy | Effect |
| --- | --- | --- |
| Fe + Ag | Barbed Ricochet | Bounces through the pack and applies 2 bleed stacks to each mob hit. |
| Fe + Au | Gilded Shrapnel | Gilds nearby mobs and deals 60% of base damage to them within 2 cells. |
| Fe + Pt | Catalytic Extraction | Applies 3 bleed stacks and a 5-second catalyst. |
| Ag + Au | Electrum | Bounces, spreading gilding and Silver’s double-damage chance. |
| Ag + Pt | Catalytic Reflection | The first eligible hit echoes 60% damage once per second. |
| Au + Pt | Noble Catalyst | Sets gilding to 5 stacks and applies a 6-second catalyst. |

If a matching fragment is missing, the Forge fires at 40% power. Each Lodestone adds 32 storage slots, up to 160. Metalstorm and Lodestone also spend this stock, so check the recovered counts in Inspect.

[Full Metal chapter](#metal-towers) · [Field guide contents](#earth-wood-and-metal-field-guide)

### Pair two builders at a turn

Mark a mob with one element, then hit it with the other within 3 seconds. Either order works. The reaction spends the mark and has a 1-second cooldown per pair on that mob.

#### Fertile Soil

**Earth + Wood** · Seismic Wave + Thorn Tree · 15 gold

Put Thorn Tree beside a tight turn and Seismic Wave across from a wall. A shove into the wall can keep the pack near the strongest thorns.

The target takes 80% of the triggering hit as bonus damage and a 0.6-second stun.

[See the four synergy towers in the compendium](#earth-and-wood)

#### Ore Deposit

**Earth + Metal** · Fissure + Silver Mirror · 55 gold

Aim Fissure along the line approaching a bend. Place Silver Mirror where a tower face can reflect its shot into the same group.

The target slows by 25% for 2 seconds. Up to four other mobs within 2 cells take 60% of the triggering hit each.

[See the four synergy towers in the compendium](#earth-and-metal)

#### Ironwood

**Wood + Metal** · Seedspitter + Iron Needle · 60 gold

Open with Seedspitter and Iron Needle for early air coverage. If you add Rootbinder, leave a stretch after the roots for Lodestone wounds to bleed.

The target takes 120% of the triggering hit as bonus damage, loses 20% armor for 3 seconds and takes a 0.5-second stun.

[See the four synergy towers in the compendium](#metal-and-wood)

[Field guide contents](#earth-wood-and-metal-field-guide) · [All guides](#rimewall-guides)

---

## Rimewall compendium

[All guides](#rimewall-guides) · [Maze playbook](#rimewall-maze-playbook) · [Earth, Wood and Metal](#earth-wood-and-metal-field-guide)

**19 December 2026** · [Test build db1be3122461](https://github.com/gjl15/rimewall/blob/db1be312246189af8944360c3a629a39e8d12df3/test/index.html)

Use the builder directory for tower stats, targeting and formations. Follow a partner link to see one reaction and four synergy towers. Wave and send versions of a creature can have different stats, so they have separate profiles.

Values use rank 0 on the normal board with one defender, no overtime and no buffs unless specified. Survival values use Standard difficulty on the 61-column board. The combat routines take precedence over older tooltips. Placement plans are suggestions. The double picks are proposals.

| Section | Go to |
| --- | --- |
| Combat | [Armor](#damage-by-armor-class) · [DPS](#direct-damage-per-second) · [Ranks](#tower-ranks-and-hit-costs) · [Element power](#element-power-and-attunement) |
| Effects | [Movement](#movement-and-control) · [Sustain](#damage-and-sustain) · [Control timers](#control-cooldowns) · [Ability timers](#damage-and-ability-timers) |
| Construction | [20 builders](#builder-directory) · [Imbuings](#tech-and-ninja-imbuings) · [Bulwark Stake](#bulwark-stake) · [Tower chapters](#builder-chapters) |
| Combinations | [Reaction rules](#how-a-pairing-fires) · [190 pairings](#pairing-index) · [20 double picks](#preliminary-double-picks) |
| Economy | [Payback](#income-and-payback) · [Roster Wars](#roster-wars) · [Ranks](#roster-rank-effects) · [Send upgrades](#global-send-upgrades) · [Wave rewards](#neutral-waves-and-rewards) |
| Units | [25 neutral waves](#neutral-wave-index) · [46 sends](#purchased-sends) |

### Builder directory

Fifteen builders are available by default. Five have achievement unlocks in the test build. A developer unlock or lobby rules can change what appears in a particular session.

| Builder | Builder title | Towers | Unlock condition | PDF page |
| --- | --- | --- | --- | --- |
| [Beam](#beam-towers) | Lightwright | 6 | Available | 015 |
| [Chaos](#chaos-towers) | Chaos Weaver | 3 | Available | 019 |
| [Crystal](#crystal-towers) | Crystal Molder | 6 | +300 send income in one match | 023 |
| [Dark](#dark-towers) | Reaper | 2 | Available | 027 |
| [Earth](#earth-towers) | Gaia's Servant | 6 | Win a match | 031 |
| [Electricity](#electricity-towers) | Spark | 6 | Reach wave 15 | 038 |
| [Fire](#fire-towers) | Fire Minion | 6 | Available | 042 |
| [Gem](#gem-towers) | Gemcutter | 3 | Available | 046 |
| [Gravity](#gravity-towers) | Gravity Lord | 6 | Defeat the Frost Tyrant | 050 |
| [Ice](#ice-towers) | Ice Former | 6 | Available | 054 |
| [Light](#light-towers) | Beacon Keeper | 2 | Available | 058 |
| [Metal](#metal-towers) | Smith | 7 | Available | 062 |
| [Ninja](#ninja-towers) | Shadow | 7 | Available | 068 |
| [Poison](#poison-towers) | Alchemist | 6 | 500 lifetime kills | 072 |
| [Sports](#sports-towers) | Head Coach | 6 | Available | 076 |
| [Stone](#stone-towers) | Stone Summoner | 6 | Available | 080 |
| [Tech](#tech-towers) | Scientist | 8 | Available | 084 |
| [Water](#water-towers) | Water Weaver | 8 | Available | 088 |
| [Wind](#wind-towers) | Wind Weaver | 6 | Available | 092 |
| [Wood](#wood-towers) | Grovekeeper | 7 | Available | 096 |

**Placement, leveling and refunds**\
Level all buys one early rank per eligible tower per pass, cheapest first. Power max buys as many attunements as the purse allows. A tower refunds its investment during construction or within 8s of placement. After that, selling returns 75% rounded to the nearest gold.

### Combat and construction

#### Damage by armor class

Multiply the listed hit by the class value, any tower bonus and the remaining armor factor. Siege attackers use 1× across all builders. Chaos and Crystal bypass numeric armor and class reduction. An ordinary 1× hit still encounters numeric armor.

| Builder | Type | Unarmored | Light | Medium | Heavy | Fortified |
| --- | --- | --- | --- | --- | --- | --- |
| [Beam](#beam-towers) | Lumen | 1.5× | 1× | 1× | 1× | 0.6× |
| [Chaos](#chaos-towers) | Chaos | 1× | 1× | 1× | 1× | 1× |
| [Crystal](#crystal-towers) | Chaos | 1× | 1× | 1× | 1× | 1× |
| [Dark](#dark-towers) | Dusk | 1× | 1× | 1× | 1× | 1× |
| [Earth](#earth-towers) | Siege | 1× | 0.6× | 1× | 1× | 1.5× |
| [Electricity](#electricity-towers) | Storm | 0.6× | 1.5× | 1× | 1× | 1× |
| [Fire](#fire-towers) | Blast | 1.5× | 1× | 1× | 1× | 0.6× |
| [Gem](#gem-towers) | Facet | 1× | 1× | 1× | 1× | 1× |
| [Gravity](#gravity-towers) | Warp | 0.6× | 1× | 1× | 1.5× | 1× |
| [Ice](#ice-towers) | Frost | 1× | 1× | 0.6× | 1.5× | 1× |
| [Light](#light-towers) | Dawn | 1× | 1× | 1× | 1× | 1× |
| [Metal](#metal-towers) | Alloy | 1× | 1× | 1× | 1× | 1× |
| [Ninja](#ninja-towers) | Blade | 1.5× | 1× | 1× | 0.6× | 1× |
| [Poison](#poison-towers) | Venom | 1× | 1× | 1.5× | 1× | 0.6× |
| [Sports](#sports-towers) | Sport | 1× | 1× | 1.5× | 1× | 0.6× |
| [Stone](#stone-towers) | Crush | 1× | 0.6× | 1× | 1× | 1.5× |
| [Tech](#tech-towers) | Pierce | 1× | 1× | 1.5× | 0.6× | 1× |
| [Water](#water-towers) | Water | 1× | 1× | 1× | 1× | 1× |
| [Wind](#wind-towers) | Gust | 1× | 1.5× | 1× | 0.6× | 1× |
| [Wood](#wood-towers) | Growth | 1× | 1× | 1× | 1× | 1× |

**Snowball Launcher against fortified armor 10**\
38 base × 1.00 Ice × 1.60 tower bonus ÷ (1 + 0.06 × 10 armor) = 38 damage before shields and critical hits.

#### Direct damage per second

The highest base DPS tower in each builder’s roster is tracked across ranks. DPS is listed damage divided by the attack interval for one target with perfect uptime. It excludes splash, conditions and control. Thunderspike strips shields and chips HP to a floor, so its listed hit is not a fixed damage event.

| Builder | Tower | Base DPS | Rank 3 | Rank 50 |
| --- | --- | --- | --- | --- |
| [Crystal](#crystal-towers) | Lattice Annihilator | 911.4 | 1,309.3 | 2,256 |
| [Beam](#beam-towers) | Aurora Lance | 611.1 | 798.7 | 1,376.3 |
| [Poison](#poison-towers) | Miasma Vent | 605.6 | 999.8 | 1,722.7 |
| [Ice](#ice-towers) | Absolute Zero | 565 | 954.9 | 1,645.3 |
| [Electricity](#electricity-towers) | Capacitor Bank | 564 | 843.2 | 1,452.9 |
| [Sports](#sports-towers) | Slam Dunker | 560 | 946.4 | 1,630.7 |
| [Fire](#fire-towers) | Pyroclast Rod | 525.7 | 755.2 | 1,301.2 |
| [Wind](#wind-towers) | Tornado | 489.2 | 864.8 | 1,490.2 |
| [Stone](#stone-towers) | Titan Maul | 463.2 | 773.7 | 1,333.2 |
| [Gravity](#gravity-towers) | Event Horizon | 418.1 | 804.5 | 1,386.2 |
| [Metal](#metal-towers) | Forge | 200 | 349.7 | 602.6 |
| [Water](#water-towers) | Torrent | 200 | 338 | 582.4 |
| [Tech](#tech-towers) | Siege Tank | 175 | 391.3 | 674.2 |
| [Wood](#wood-towers) | Worldtree | 104 | 236.6 | 407.7 |
| [Earth](#earth-towers) | Seismic Eruption | 90 | 222.3 | 383 |
| [Ninja](#ninja-towers) | Spear Master | 88.2 | 511 | 880.6 |
| [Chaos](#chaos-towers) | Rupture Core | 70 | 131.9 | 227.4 |
| [Light](#light-towers) | Sun Lance | 46.4 | 82.9 | 142.9 |
| [Dark](#dark-towers) | Grave Bell | 46.4 | 82.9 | 142.9 |
| [Gem](#gem-towers) | Topaz | 16 | 27 | 46.6 |

Against a neutral class, 100 damage lands for 100, 76.9, 62.5, 45.5 or 29.4 at 0, 5, 10, 20 or 40 effective armor respectively. Penetration cannot reduce armor below zero.

#### Tower ranks and hit costs

A landed attack or volley normally earns one hit even if it strikes several enemies. Hits automatically finish ranks. Spending to finish early is optional.

| Rank | Damage | Ninja | Range | Atk/s | Effect | Single | Area |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 100% | 100% | +0 | +0 | 100% | — | — |
| 1 | 110% | 203.5% | +0.5 | +0.1 | 102.5% | 100 | 100 |
| 2 | 120% | 324% | +1 | +0.2 | 105% | 400 | 150 |
| 3 | 130% | 461.5% | +1.5 | +0.3 | 107.5% | 900 | 225 |
| 4 | 132% | 468.6% | +1.5 | +0.3 | 110% | 40 | 60 |
| 5 | 134% | 475.7% | +1.5 | +0.3 | 112.5% | 50 | 75 |
| 10 | 144% | 511.2% | +1.5 | +0.3 | 125% | 100 | 150 |
| 20 | 164% | 582.2% | +1.5 | +0.3 | 150% | 200 | 300 |
| 30 | 184% | 653.2% | +1.5 | +0.3 | 175% | 300 | 450 |
| 40 | 204% | 724.2% | +1.5 | +0.3 | 200% | 400 | 600 |
| 50 | 224% | 795.2% | +1.5 | +0.3 | 225% | 500 | 750 |

Single and Area give the hits to earn that rank alone. Area covers Wind, the game's splash types, chain, Mace, Shadow and piercing beams. Each roster identifies its hit schedule.

**Ranks 1 to 3**\
Each adds 10% of base damage, 0.5 cell of range, 0.1 attacks/s and 35% of base tower HP. Ninja also multiplies damage by 1 + 0.85 × early rank. Rank 3 reaches 4.615× on Ninja.

**Ranks 4 to 50**\
Add 2% of base damage per rank. The code applies 47 such increments, so rank 50 reaches 224%. An older inspection tooltip still quotes smaller bonuses.

**Pay to finish**\
The roster lists gold for ranks 1, 2 and 3. Later ranks cost 1 lumber through 10, 2 through 20, 3 through 30, 4 through 40 and 5 through 50. A partly filled hit bar still has a fixed price.

#### Element power and attunement

Three multipliers answer different questions. Tower rank changes the hit. Effect power scales eligible abilities. Attunement raises the damage of every tower of that builder.

**Effect power / +2.5 percentage points per total rank**\
100% at placement, 107.5% at rank 3, 125% at rank 10, 162.5% at 25 and 225% at 50. An eligible 50-damage effect becomes 81.25 at rank 25. Fixed timers keep their own rules.

**Attunement / each purchase multiplies current damage by 1.08**

| Owned | Next cost | Spent | Power | 100 hit · R0 | 100 hit · R50 |
| --- | --- | --- | --- | --- | --- |
| 0 | 800g | 0g | 100% | 100 | 224 |
| 1 | 1,040g | 800g | 108% | 108 | 241.92 |
| 2 | 1,353g | 1,840g | 116.64% | 116.64 | 261.27 |
| 3 | 1,758g | 3,193g | 125.97% | 125.97 | 282.18 |
| 4 | 2,285g | 4,951g | 136.05% | 136.05 | 304.75 |
| 5 | 2,971g | 7,236g | 146.93% | 146.93 | 329.13 |
| 6 | 3,862g | 10,207g | 158.69% | 158.69 | 355.46 |
| 8 | 6,526g | 19,089g | 185.09% | 185.09 | 414.61 |
| 10 | 11,029g | 34,099g | 215.89% | 215.89 | 483.6 |
| 15 | 40,949g | 133,836g | 317.22% | 317.22 | 710.57 |

**When to buy**\
A 100-damage tower at rank 3 with two attunements hits for 100 × 1.30 × 1.08² = 151.63 before armor. Attunements cover existing towers and future builds of that race. Cost increases 30% per purchase, rounded up.

**Chance to trigger**\
For eligible effects, multiply the base chance by the lesser of 1 and (0.55 + 0.09 × zero-based tier), then by (1 + 0.012 × total rank). A 15% stasis roll starts at 8.25% on the first tower and 15% on the sixth. Rank 50 multiplies the roll by 1.6.

#### Movement and control

Duration measures how long a status lasts. A cooldown or immunity measures how soon it can apply again. Repeated attacks can land while their control is unavailable.

**Frost and freeze**\
Frost starts at 40% slow, adds 5 points per stack and caps at 85%. The slow fades after 1.6s. The 12th stack starts a 1.2s freeze and a simultaneous 3.5s frost lockout. Bosses take an 80% slow instead.

**Stun and stasis**\
Shared hold rules block another hold until 0.5s after release. Standard stuns exclude bosses. Electricity stasis lasts 0.3s and lets regeneration continue. Individual tower rules can set separate timers.

**Roots**\
A root prevents walking. Rootbinder deals damage until its root breaks at the timer or damage threshold, then deals break damage. Metal bleed earns nothing while the target stands still.

**Push and launch**\
A Gravity displacement puts the target on a 3s timer. Its backward shove is once per creep, with a 3.5s tower timer. Knockdown and lift use 0.9s and 1.3s times the tier factor. Bosses resist.

**Grounding**\
Rainfall grounds a flyer for 4s at 50 hits, or 25 under Mist. Its 10s protection begins on landing. Sandstorm also brings flyers down. Earth can strike them while grounded, and Quicksand can prolong the landing.

**Gusts and walls**\
Wind slows for 1.2s. Gale can push once per 3s per creep. Seismic Wave shoves once per 1.5s per creep, with 1s stun if blocked. A quake crossing uses a separate cell timer.

**Slow and resistance**\
A 20% slow reduces ordinary walking speed to 80%. Slows can still apply when a different hold is blocked. Roster slow resistance reduces the slow strength. A longer route often matters more than a second slow.

#### Damage and sustain

Base values assume no effect-power increase. Effects may have a duration without a separate cooldown.

**Burn and eruption**\
The second and third Fire hits add a 15%-of-hit burn per second for 3s. The third also erupts, then resets the counter. The ordinary damage-over-time list keeps the latest 30 entries.

**Venom**\
Poison pools up to 3% of max HP per hit, capped at that hit before power scaling. Each hit refreshes the 4s timer. The boss share is 35% of normal. Numeric armor is bypassed, class resistance remains.

**Bleed and fatigue**\
Lodestone opens a bleed per extracted fragment, up to 12 stacks for 10s. A stack pays 2.5% of Lodestone damage per cell walked. Each iron stack adds 3% Metal damage and removes 5% armor against Metal, up to 10.

**Expose and shred**\
Exposure increases incoming damage. Standard reaction exposure caps at +40% and reaction armor shred at 75%. Flat penetration then removes armor points. Brief effects do not change the printed armor class.

**Shield and healing**\
A shieldbearer spawns with 38% of HP as shield. Crystal deals double to shields. Frost, freeze or stun suppresses native regeneration. A Warden regenerates 1% per second and restores 0.8% to allies within 3 cells.

**Mist and marks**\
Mist lasts 3s and adds 10 percentage points of critical chance, or 20 for Water. An elemental mark also lasts 3s. A different element can spend it to trigger a reaction, once per pair per target per second.

**Health thresholds**\
Light gains 40% above half health and Dark gains 40% below half. At exactly half, neither threshold applies. Put Light at entry and Dark near the last turn to exploit both windows.

#### Tech and Ninja imbuings

Fit one imbuing to a Tech or Ninja tower. The price is 40% of its bolt base or tower cost, rounded to the nearest gold with a 10g minimum. A new choice replaces the previous one.

**Ice**\
Slow each target by 30% for 1.5s. Repeated contact refreshes the effect.

**Fire**\
Add burn totaling 20% of the hit over 3s. Fast attacks can apply overlapping burns.

**Toxic**\
Apply a 60% slow for 1.5s plus a 10% venom effect over 4s. The venom cannot finish a target.

**Piercing**\
Gain 10% range and attack speed. Add a 10% armor- and class-bypassing component that cannot finish the target.

**Storm**\
Arc 35% of the hit to one additional creep within 2.2 cells.

**Quake**\
Each hit rolls a 12% chance to stun for 0.35s. Bosses resist.

**Warp**\
Each hit has a 25% chance to shove 0.9 cell toward the previous checkpoint. Bosses resist.

**Crush**\
Roll an 18% chance to deal 1.9× damage.

**Chaos**\
A 35% component bypasses numeric armor and the class matrix. The bonus cannot deal the killing blow.

**Lumen**\
Add 0.9 cell to the tower's reach. A short-range Ninja can now touch a second lane.

These are on-hit rolls or continuous stat bonuses. No separate reload is listed for the imbuing. Target immunities and control timers still apply.

#### Bulwark Stake

Every builder can place this 4g barrier. It has 14× normal tower HP at its tier and absorbs attacks without firing. It uses expertise in place of attack ranks.

**One lumber per installation**

Stack different cores and choose one aura. The first installation starts rank 1. Raw damage absorbed equal to 50% and 150% of base HP unlocks ranks 2 and 3. All installed upgrades advance together.

| Upgrade | Type | Rank 1 | Rank 2 | Rank 3 |
| --- | --- | --- | --- | --- |
| Health | Core | 1.4× | 1.6× | 1.8× |
| Damage reduction | Core | 10% | 20% | 30% |
| Regen / s · combat | Core | 0.1% | 0.2% | 0.3% |
| Regen / s · idle | Same core | 2% | 4% | 6% |
| Thorns · raw swing | Core | 25% | 35% | 45% |
| Chill · slow | Aura | 15% | 25% | 35% |
| Banner · ally damage | Aura | +8% | +12% | +16% |
| Sunder · armor cut | Aura | 15% | 25% | 35% |
| Banner stun · base / cap | On strike | 10 / 25% | 15 / 35% | 20 / 45% |

**In combat**\
Idle regeneration resumes 3s after a hit. Auras reach 2.2 cells. Thorns keys off the swing before armor. A strike on a chilled wall leaves 1.25s of slow, while Sunder can linger for 5s.

**Banner stun**\
Each miss adds 2 percentage points up to the cap. A success stuns for 0.5s and resets the roll, with a 3s cooldown per attacker. Keep damage towers within range of the banner.

#### Control cooldowns

Timers start at the trigger unless indicated. Times use simulation seconds.

| Source | Effect | Timing | Condition |
| --- | --- | --- | --- |
| [Frost](#ice-towers) | 1.6s slow | Refresh on hit | Stacks remain after slow fades. |
| [Freeze](#ice-towers) | 1.2s | 3.5s from trigger | 12 stacks. About 2.3s of immunity remains after thaw. |
| [Stun / stasis](#electricity-towers) | Varies | 0.5s after release | Shared hold gate. Electricity stasis lasts 0.3s. |
| [Bola Rig](#tech-towers) | 1.25s root | 0.75s after root | Every third shot, up to 3 ground targets. |
| [Rootbinder](#wood-towers) | Up to 3s | 3s after release | 10% max HP in direct hits breaks the root early. |
| [Vineweaver](#wood-towers) | 5s link | 6s with pollen | Rooting a linked target stuns the group for 0.5s. |
| [Gravity impulse](#gravity-towers) | Slow for 1.4s | 3s target / 3.5s tower | One backward shove per life. Failed displacement slows. |
| [Gale](#wind-towers) | 1-cell shove | 3s per target | 15% push chance on eligible ground targets. |
| [Wind vs air](#wind-towers) | 0.35s stun | Shared hold gate | 12% on direct gusts, 25% with Tempest. |
| [Tornado](#wind-towers) | 2s charge | 1.2s base attack | Up to 2s on open ground after tunnel exit. |
| [Water push](#water-towers) | 1 or 2.5 cells | 3s per target | Tidal rolls 15%, Tsunami 40%. Sports kicks use this timer. |
| [Geyser](#water-towers) | 1s lift | Shared hold gate | Roll depends on armor. Bosses resist. |
| [Rainfall](#water-towers) | 4s grounded | 10s from trigger | 50 air hits or 25 with Mist. Ground time overlaps the timer. |
| [Sandstorm](#earth-towers) | 3 cells walked | 3–7s from trigger | 15 air hits. Sinking can prolong the landing. |
| [Seismic Wave](#earth-towers) | 0.4s stun | 1.5s per target | 1s on collision. Landed fliers take 1s or 2s on collision. |
| [Quicksand](#earth-towers) | 1.25s trap | 6s per target | Trap after 3s of sinking. Liquid sand sinks twice as fast. |

#### Damage and ability timers

Timers start at the trigger unless indicated. Times use simulation seconds.

| Source | Effect | Timing | Condition |
| --- | --- | --- | --- |
| [Fissure](#earth-towers) | 6s crack | 4s per quake cell | A qualifying crossing arms for 0.28s. Wave or Quake can trigger it early. |
| [Aftershocks](#earth-towers) | 25% damage | 3s, or 4s and 5s | Normal and major quakes respectively. A boosted quake adds 0.5s to the delay. |
| [Eruption](#earth-towers) | 1s launch | 3s base attack | Two 20% echoes at +1s and +2s. |
| [Quake](#earth-towers) | 5 cells/s | 5s base attack | Stops at the river. Convergence can stun for up to 2s. |
| [Fire](#fire-towers) | 3s burn | Hits 2 and 3 | The eruption resets the three-hit sequence. |
| [Poison](#poison-towers) | 4s pool | Refresh on hit | Also slows for 1.2s. Repeated hits grow one pool. |
| [Compression](#stone-towers) | 12 lost per s | 2.5s idle delay | Collapse spends 70 of 100 on a qualifying strike. |
| [Capacitor Bank](#electricity-towers) | 2.5× next hit | 2s idle | The first shot spends the stored bonus. |
| [Mist](#water-towers) | 3s | 0.5s base attack | +10 critical points, or +20 for Water. |
| [Seeds](#wood-towers) | 6s to spread | 8s sprout | Death can spread early. Three seeds per mob. |
| [Flourish](#wood-towers) | 5s | Every 20s | Grove-wide. Pollen, roots, seeds and leaf volleys improve. |
| [Bleed](#metal-towers) | 10s | Refresh on pull | Movement pays damage. Max 12 active stacks. |
| [Platinum](#metal-towers) | 4s catalyst | 1.5s per target | A Metal hit echoes 25%. Catalytic Reflection has its own 1s echo timer. |
| [Reaction](#how-a-pairing-fires) | 3s mark | 1s per target / pair | Self-trigger has a 2.5s limit on tower and target. |
| [Extra control](#how-a-pairing-fires) | Rule-specific | 1.5s per tower | Requires an eligible primary hit on a synergy tower. |
| [Siege swing](#global-send-upgrades) | 0.4s wind-up | 0.5s per swing | Mist and Bulwark Chill can lengthen the interval. |

### Builder chapters

Range is in cells. Intervals and construction times are in seconds. HP measures tower health. Single and Area refer to the hit schedules for rank progress. The direct DPS columns use the same tower at ranks 0, 3 and 50. Beam attacks use nominal ticks.

Each formation covers the upper west lane of the normal 41-column board. Columns run from A to M starting at the left cliff. Row 1 begins under the river. Tier numbers match the roster. The layouts kept both gates and checkpoints connected in the original route checks. Flyers can cross these walls.

[Beam](#beam-towers) · [Chaos](#chaos-towers) · [Crystal](#crystal-towers) · [Dark](#dark-towers) · [Earth](#earth-towers) · [Electricity](#electricity-towers) · [Fire](#fire-towers) · [Gem](#gem-towers) · [Gravity](#gravity-towers) · [Ice](#ice-towers) · [Light](#light-towers) · [Metal](#metal-towers) · [Ninja](#ninja-towers) · [Poison](#poison-towers) · [Sports](#sports-towers) · [Stone](#stone-towers) · [Tech](#tech-towers) · [Water](#water-towers) · [Wind](#wind-towers) · [Wood](#wood-towers)

#### Beam towers

**Lightwright** · Compendium pp. 15–18

Hold a long sightline. The first two beams stay on one target. Later lances also damage enemies along the ray and just beyond the target.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#beam-twice) · [Sightlines down the lane](#sightlines-down-the-lane)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Spotlamp | 10 | 1 | 0.1 | 9 | 48 | Air and ground |
| 2 | Arclight | 40 | 2.6 | 0.055 | 9.4 | 60 | Air and ground |
| 3 | Prism Lance | 100 | 3 | 0.028 | 9.8 | 72 | Air and ground |
| 4 | Focal Array | 200 | 5 | 0.018 | 10.2 | 84 | Air and ground |
| 5 | Starcutter | 285 | 8 | 0.018 | 10.6 | 96 | Air and ground |
| 6 | Aurora Lance | 350 | 11 | 0.018 | 11 | 108 | Air and ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Spotlamp | Single | 5 / 8 / 12 | 10 | 13.4 | 23.1 |
| Arclight | Single | 16 / 32 / 48 | 47.3 | 62.5 | 107.6 |
| Prism Lance | Area | 40 / 80 / 120 | 107.1 | 140.5 | 242 |
| Focal Array | Area | 80 / 160 / 240 | 277.8 | 363.1 | 625.6 |
| Starcutter | Area | 114 / 228 / 342 | 444.4 | 580.9 | 1,000.9 |
| Aurora Lance | Area | 140 / 280 / 420 | 611.1 | 798.7 | 1,376.3 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Spotlamp | 1.2s | A thin ray that never lets up. One damage a tick. |
| Arclight | 1.6s | Brighter, faster, still barely a scratch each tick. |
| Prism Lance | 2s | A lance that burns straight through whatever stands in the way. |
| Focal Array | 2.4s | Mirrors stack the ray into a steady burn along its whole length. |
| Starcutter | 2.8s | Cuts a line across the lane and keeps cutting. |
| Aurora Lance | 3.2s | Eleven a tick, forever, through everything on the way, from most of the way across the map. |

**Mechanics**

**Continuous damage**\
Damage is applied proportionally each frame. The interval printed for a beam is its nominal tick for damage, hit effects and rank progress.

**Piercing**\
From Prism Lance onward, the ray deals full damage to the target and 45% to other creeps within 0.55 cell of the ray. The damaging line extends 2 cells beyond the mark.

**Sustained damage**\
Aurora Lance lists 11 damage per 0.018s. A full second on the same target gives about 611.1 base damage, plus 275 to each additional creep on the line. The attack keeps dealing proportional damage between ticks.

**Placement tips**

- Line Beam towers up with long straight stretches of path, so the ray runs along the lane.
- Aurora Lance can reach 11 cells, enough to cover multiple passes from a protected position.
- Beam is weak against fortified (purple) creeps.

##### Sightlines down the lane

**West lane** · 18 towers · 1,165g · PDF p. 18

Build the first Spotlamps along row 5. Add Prism Lance at G5 to cover the approach to H5. Put Aurora Lance at G7 to rake the return leg.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Spotlamp | 11 | A5, B5, D5, F5, F7, H7, I7, J7, K7, L7, M7 |
| 2 | Arclight | 3 | C5, E5, E7 |
| 3 | Prism Lance | 1 | G5 |
| 4 | Focal Array | 1 | D7 |
| 5 | Starcutter | 1 | C8 |
| 6 | Aurora Lance | 1 | G7 |

Watch the angle as the lead turns west. A beam crossing row 6 at a shallow angle catches followers for 45% each. A perpendicular ray often clips just one.

Keep a long line clear. If the leading creep turns too soon, shift a beam toward the end of the straight.

**Playbook builds** · [3v3 double spiral center](#3v3-double-spiral-center-build) · [Survival box maze](#survival-box-maze-build)

**Partners** · [Chaos](#beam-and-chaos) · [Crystal](#beam-and-crystal) · [Dark](#beam-and-dark) · [Earth](#beam-and-earth) · [Electricity](#beam-and-electricity) · [Fire](#beam-and-fire) · [Gem](#beam-and-gem) · [Gravity](#beam-and-gravity) · [Ice](#beam-and-ice) · [Light](#beam-and-light) · [Metal](#beam-and-metal) · [Ninja](#beam-and-ninja) · [Poison](#beam-and-poison) · [Sports](#beam-and-sports) · [Stone](#beam-and-stone) · [Tech](#beam-and-tech) · [Water](#beam-and-water) · [Wind](#beam-and-wind) · [Wood](#beam-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

#### Chaos towers

**Chaos Weaver** · Compendium pp. 19–22

All three attacks bypass armor. Use shards for small groups, a sustained lens for one target, and a pulse where several enemies pass close together.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#chaos-twice) · [Pulse at the bend](#pulse-at-the-bend)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Rift Shard | 10 | 9 | 1 | 5 | 48 | Air and ground |
| 2 | Fracture Lens | 100 | 5 | 0.08 | 5 | 60 | Air and ground |
| 3 | Rupture Core | 250 | 105 | 1.5 | 3 | 72 | Air and ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Rift Shard | Area | 5 / 8 / 12 | 9 | 15.2 | 26.2 |
| Fracture Lens | Single | 40 / 80 / 120 | 62.5 | 83.2 | 143.4 |
| Rupture Core | Single | 100 / 200 / 300 | 70 | 131.9 | 227.4 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Rift Shard | 1.2s | Fractures on impact, splashing nearby mobs. Splash 1.2 cells at 40% |
| Fracture Lens | 1.6s | Channels a sustained ray into one enemy. |
| Rupture Core | 2s | Pulses through every mob within three cells. |

**Mechanics**

**Chaos damage**\
Chaos ignores the armor chart (×1 against every color) and the creep's armor value.

**The line**\
Rift Shard splashes, Fracture Lens channels a ray into one creep, and Rupture Core pulses through every creep within 3 cells.

**One target or a group**\
Rupture Core deals 105 damage per creep on its 1.5s pulse. Four valid targets take 420 total, or 280 DPS. Fracture Lens channels at 62.5 DPS when it can stay locked.

**Placement tips**

- Set a Rift Shard where clustered walkers reach a corner. It deals full damage against every armor class.
- Fracture Lens holds its ray on one creep · good against a single tough runner.
- Rupture Core has short reach, put it where the path doubles back.

##### Pulse at the bend

**West lane** · 17 towers · 920g · PDF p. 22

Start with Rift Shards along row 5. Place Rupture Core at G5 so the approach and the turn share a pulse. Fit Fracture Lens at B5 and E5 to track single survivors.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Rift Shard | 12 | A5, C5, D5, F5, F7, G7, H7, I7, J7, K7, L7, M7 |
| 2 | Fracture Lens | 3 | B5, E5, D7 |
| 3 | Rupture Core | 2 | G5, E7 |

The core hits every creep in range. The lens concentrates its channel. Against fortified targets, both bypass the usual class and armor reductions.

If only one target is inside the pulse, invest in the lens before adding a second core.

**Playbook builds** · [3v3 double spiral center](#3v3-double-spiral-center-build)

**Partners** · [Beam](#beam-and-chaos) · [Crystal](#chaos-and-crystal) · [Dark](#chaos-and-dark) · [Earth](#chaos-and-earth) · [Electricity](#chaos-and-electricity) · [Fire](#chaos-and-fire) · [Gem](#chaos-and-gem) · [Gravity](#chaos-and-gravity) · [Ice](#chaos-and-ice) · [Light](#chaos-and-light) · [Metal](#chaos-and-metal) · [Ninja](#chaos-and-ninja) · [Poison](#chaos-and-poison) · [Sports](#chaos-and-sports) · [Stone](#chaos-and-stone) · [Tech](#chaos-and-tech) · [Water](#chaos-and-water) · [Wind](#chaos-and-wind) · [Wood](#chaos-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

#### Crystal towers

**Crystal Molder** · Compendium pp. 23–26

Crystals ignore armor, hit shields twice as hard and share a selected bonus in groups of up to four. Leave a gap between groups that need different bonuses.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#crystal-twice) · [Two independent formations](#two-independent-formations)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Shardcaster | 10 | 10 | 0.9 | 5.9 | 48 | Air and ground |
| 2 | Prism Cannon | 50 | 53 | 1 | 5.5 | 60 | Air and ground |
| 3 | Facet Fury | 235 | 89 | 0.25 | 5.5 | 72 | Air and ground |
| 4 | Refraction Snare | 275 | 351 | 0.9 | 6.25 | 84 | Air and ground |
| 5 | Geode Breaker | 400 | 596 | 1.2 | 7 | 96 | Air and ground |
| 6 | Lattice Annihilator | 650 | 319 | 0.35 | 5.5 | 108 | Air and ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Shardcaster | Single | 5 / 8 / 12 | 11.1 | 18.3 | 31.6 |
| Prism Cannon | Area | 20 / 40 / 60 | 53 | 89.6 | 154.3 |
| Facet Fury | Single | 94 / 188 / 282 | 356 | 497.5 | 857.2 |
| Refraction Snare | Single | 110 / 220 / 330 | 390 | 643.9 | 1,109.5 |
| Geode Breaker | Area | 160 / 320 / 480 | 496.7 | 878.1 | 1,513 |
| Lattice Annihilator | Single | 260 / 520 / 780 | 911.4 | 1,309.3 | 2,256 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Shardcaster | 1.2s | Chaos bolts that ignore armor and splinter into one creep beside the target. |
| Prism Cannon | 1.6s | Sprays sharp crystal shards. Splash 1.2 cells at 40% |
| Facet Fury | 2s | Every hit on the SAME creep ramps +8%, to +40%. Switching targets resets it. |
| Refraction Snare | 2.4s | Heavy shards that chill and splash. |
| Geode Breaker | 2.8s | Huge crystalline explosions. Splash 1.8 cells at 50% |
| Lattice Annihilator | 3.2s | Every fifth shot detonates for double across a small radius. |

**Mechanics**

**Chaos damage**\
Direct Crystal attacks ignore armor value and deal full damage to every armor class.

**Formations**\
Up to four crystals connect along edges or corners. Inspect a member to select +15% damage, +15% attack speed or +1 range for the group. Switching is free.

**Shields**\
Crystal deals 2× damage to shields.

**The line**\
Shardcaster splinters into a creep beside its target for 35%. Facet Fury ramps +8% a hit on the same creep, up to five stacks. Lattice Annihilator detonates every fifth shot for double over a small area.

**Placement tips**

- Build crystals in touching groups of four and choose a bonus at once.
- Shardcasters are a cheap start, save for Facet Fury against single tough creeps.
- Crystal is never weak to anything, so it is a safe second element for any wall.

##### Two independent formations

**West lane** · 8 towers · 1,640g · PDF p. 26

Start the A4–B5 square with a pair. Complete four touching crystals. Leave column C empty, then build the second group on D7–E8.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Shardcaster | 3 | A5, A4, D8 |
| 2 | Prism Cannon | 1 | B5 |
| 3 | Facet Fury | 1 | B4 |
| 4 | Refraction Snare | 1 | D7 |
| 5 | Geode Breaker | 1 | E7 |
| 6 | Lattice Annihilator | 1 | E8 |

Set the first group to range for an earlier first shot and the second to damage for the exit. Each group can change its own bonus for free.

Diagonal contact counts. Leave a full cell between groups to keep their bonuses independent.

**Playbook builds** · [Survival spiral](#survival-spiral-build)

**Partners** · [Beam](#beam-and-crystal) · [Chaos](#chaos-and-crystal) · [Dark](#crystal-and-dark) · [Earth](#crystal-and-earth) · [Electricity](#crystal-and-electricity) · [Fire](#crystal-and-fire) · [Gem](#crystal-and-gem) · [Gravity](#crystal-and-gravity) · [Ice](#crystal-and-ice) · [Light](#crystal-and-light) · [Metal](#crystal-and-metal) · [Ninja](#crystal-and-ninja) · [Poison](#crystal-and-poison) · [Sports](#crystal-and-sports) · [Stone](#crystal-and-stone) · [Tech](#crystal-and-tech) · [Water](#crystal-and-water) · [Wind](#crystal-and-wind) · [Wood](#crystal-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

#### Dark towers

**Reaper** · Compendium pp. 27–30

Dark deals 40% more damage below half HP. Put it near a late turn where another builder has already weakened the pack.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#dark-twice) · [Finish on the lower straight](#finish-on-the-lower-straight)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Dusk Thorn | 10 | 9 | 0.9 | 5 | 48 | Air and ground |
| 2 | Grave Bell | 100 | 58 | 1.25 | 4 | 60 | Air and ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Dusk Thorn | Single | 5 / 8 / 12 | 10 | 16.5 | 28.4 |
| Grave Bell | Area | 40 / 80 / 120 | 46.4 | 82.9 | 142.9 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Dusk Thorn | 1.2s | Picks off wounded mobs. |
| Grave Bell | 1.6s | Splashes weakened packs. Splash 1.8 cells at 50% |

**Mechanics**

**Finishers**\
Every Dark hit on a creep under half health deals ×1.4.

**Ordering the pair**\
A Light tower can push a fresh target through the halfway point and let Dark earn its bonus on the next hit. At high damage, watch for overkill before investing in another finisher.

**A 100-damage hit**\
At 75% HP, Light deals 140 and Dark deals 100. At 25% HP, Dark deals 140 and Light deals 100. At exactly 50%, both hit for 100 before armor or other modifiers.

**Placement tips**

- Put Dark at the end of your maze, after the rest of your wall has done its work.
- Pair Light at the entrance with Dark at the exit.
- Dark deals full damage to every armor class.

##### Finish on the lower straight

**West lane** · 7 towers · 430g · PDF p. 30

Use inexpensive Dusk Thorns along B10–B13 and place Grave Bells on the flanks. Put your second builder's opening damage farther up the route.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Dusk Thorn | 3 | A10, C10, A12 |
| 2 | Grave Bell | 4 | A11, C11, C12, A13 |

A target crossing into this stretch below half HP gives Dark a 40% bonus. Grave Bell can finish several injured targets together.

Check the health bars at B10. If they are still full, add earlier damage before expanding this bank.

**Playbook builds** · [2v2 box maze right](#2v2-box-maze-right-build)

**Partners** · [Beam](#beam-and-dark) · [Chaos](#chaos-and-dark) · [Crystal](#crystal-and-dark) · [Earth](#dark-and-earth) · [Electricity](#dark-and-electricity) · [Fire](#dark-and-fire) · [Gem](#dark-and-gem) · [Gravity](#dark-and-gravity) · [Ice](#dark-and-ice) · [Light](#dark-and-light) · [Metal](#dark-and-metal) · [Ninja](#dark-and-ninja) · [Poison](#dark-and-poison) · [Sports](#dark-and-sports) · [Stone](#dark-and-stone) · [Tech](#dark-and-tech) · [Water](#dark-and-water) · [Wind](#dark-and-wind) · [Wood](#dark-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

#### Earth towers

**Gaia's Servant** · Compendium pp. 31–37

Cross three Fissures to trigger a quake. Add Sandstorm to bring flyers down and use Quicksand to keep them exposed to ground attacks.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#earth-twice) · [Three fissures at one gate](#three-fissures-at-one-gate) · [A landing zone for fliers](#a-landing-zone-for-fliers) · [Four fronts over E6](#four-fronts-over-e6)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Seismic Wave | 10 | 10 | 1.15 | 7 | 48 | Ground |
| 2 | Fissure | 35 | 32 | 1.8 | 7 | 60 | Ground |
| 3 | Quicksand | 65 | 27 | 2 | 6 | 72 | Ground |
| 4 | Sandstorm | 125 | 6 | 0.3 | 9 | 84 | Air and ground |
| 5 | Seismic Eruption | 275 | 270 | 3 | 6 | 96 | Ground |
| 6 | Quake | 500 | 350 | 5 | 50 | 108 | Ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Seismic Wave | Single | 5 / 8 / 12 | 8.7 | 15.2 | 26.2 |
| Fissure | Single | 14 / 28 / 42 | 17.8 | 35.6 | 61.3 |
| Quicksand | Single | 26 / 52 / 78 | 13.5 | 28.1 | 48.4 |
| Sandstorm | Single | 50 / 100 / 150 | 20 | 28.3 | 48.8 |
| Seismic Eruption | Single | 110 / 220 / 330 | 90 | 222.3 | 383 |
| Quake | Single | 200 / 400 / 600 | 70 | 227.5 | 392 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Seismic Wave | 1.2s | 13-cell ground pulse · 30% slow, radial shove and wall stun. Landed fliers take triple damage. |
| Fissure | 1.6s | Aim directly at a ground mob. Cross cracks from 3 towers in one cell for an earthquake or 4 for a major quake. Each pair must be at least 45° from parallel. |
| Quicksand | 2s | Slow and trap ground mobs. Delays takeoff. Quakes liquefy these pools. |
| Sandstorm | 2.4s | Erodes air and ground. 15 hits ground a flier for 3 path cells. |
| Seismic Eruption | 2.8s | Launches mobs, opens vents along fissures and sends two delayed shocks. |
| Quake | 3.2s | Waves stop at the river. Crossings amplify damage. Head-on arcs cancel and stun. Converge 3 or 4 waves for a larger burst. |

**Mechanics**

**Seismic Wave**\
A 13-cell diamond hits for 150% at the center, 100% one step out and 50% two steps out. Ground targets slow 30% for 1.5s. A shove moves them 1 cell, or 0.5 at the edge. The 0.4s stun becomes 1s on collision. Each target has a 1.5s shove timer. Grounded fliers take triple damage, a 45% slow for 3s, double shove and a 1s stun, or 2s on collision.

**Fissures and earthquakes**\
Cracks grow toward and through the target at 8 cells/s for up to 10 cells. They stop at the river or boundary, persist for 6s and hit each ground creep within half a cell once. Three different towers must cross the same cell on axes at least 45° apart. After 0.28s the cell quakes for 1.5× the strongest crack in a 3-cell radius, stunning for 0.75s and slowing 40% for 2s. A fourth axis raises this to 2× damage, radius 4, a 1s stun and a 50% slow for 3s. The cell then locks for 4s. Aftershocks deal 25% along the cracks at +3s, or +4s and +5s for a major quake.

**Setting quakes off early**\
A Seismic Wave within 2 cells of an armed crossing triggers it immediately with 25% more damage, one extra cell of radius and 0.5s more slow. A passing Quake front can also detonate it.

**Quicksand**\
A pool reaches 2 cells and lasts 6s. The slow starts at 15%, reaches 30% after 1s and 50% after 2s. After 3s it traps a creep for 1.25s, once per 6s. A quake makes nearby pools liquid and doubles sinking speed. A sinking flier can stay grounded up to 3s longer, plus 2s in liquid sand.

**Sandstorm**\
Sandstorm hits ground and air across a 9-cell radius every 0.3s and slows walkers by 30%. The 15th air hit forces the flier to walk 3 cells. The 3–7s cooldown starts on the 15th hit.

**Seismic Eruption**\
The target and neighbors within 2 cells take full damage and a 1s launch. Up to three vents on cracks within 2 cells erupt at 40% power in a 1-cell radius. Quicksand within 4 cells liquefies with a 25% burst. Echoes at +1s and +2s deal 20% damage and slow by 20%.

**Quake fronts**\
A front moves at 5 cells/s and stops at the river. Damage drops from full to 75% beyond 5 cells and to 50% beyond 10. Two fronts that hit within 0.16s add 15% of their combined damage below 45°, 20% from 45° to under 90°, or 25% at 90° and above. The middle band slows 30% for 1.5s. At 90°, 135° and 150° the stun rises to 0.75s, 1s and 1.25s. Opposing arcs can cancel and burst where they meet. Three or four fronts can trigger Seismic Convergence and a stun of up to 2s.

**Who it moves**\
Bosses and fliers are never shoved or stunned by Earth. Every Earth hit marks the creep for reactions, the cracks and Quake fronts included.

**Placement tips**

- Open with Seismic Waves at the corners of your maze · a creep shoved into a wall is stunned.
- For your first earthquake, build three Fissures around one bend, facing it from three different sides so their lines cross at wide angles. You will see EARTHQUAKE when it works. Parallel Fissures never quake.
- Put Quicksand where creeps already slow down, and a Seismic Eruption beside your cracks so its vents fire along them.

##### Three fissures at one gate

**West lane** · 15 towers · 305g · PDF p. 35

Fill row 8 except E8. Place Fissures at C8, E10 and C6 so their lines through E8 differ by 45° or more. G6 adds a fourth axis.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Seismic Wave | 10 | A8, B8, D8, G8, H8, I8, J8, K8, L8, M8 |
| 2 | Fissure | 4 | C8, E10, C6, G6 |
| 3 | Quicksand | 1 | F8 |

A Quicksand at F8 helps hold the group. Three live cracks give a 1.5× quake. Four give 2× and a second aftershock. E8 then rests for 4s.

Cracks follow their targets. Keep all three lines active within 6s and check the crossing cell.

##### A landing zone for fliers

**West lane** · 5 towers · 510g · PDF p. 36

Overlap Sandstorm at E4 with Quicksand at C6. A7 places Seismic Wave beside the B6 approach. Add Eruption at C8 and a Fissure at F9.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Seismic Wave | 1 | A7 |
| 2 | Fissure | 1 | F9 |
| 3 | Quicksand | 1 | C6 |
| 4 | Sandstorm | 1 | E4 |
| 5 | Seismic Eruption | 1 | C8 |

Sandstorm creates the landing. Quicksand extends it. Seismic Wave can then strike an exposed flier for triple damage before it takes off.

A flier can cross the maze. Cover its flight line with the storm rather than relying on the ground turn.

##### Four fronts over E6

**West lane** · 7 towers · 2,030g · PDF p. 37

Place Quakes at A6 and I6, four cells on either side of E6. E2 and E10 form a second axis. Build the three Seismic Waves as the west wall.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Seismic Wave | 3 | B6, C6, D6 |
| 6 | Quake | 4 | A6, I6, E10, E2 |

At 5 cells/s, simultaneous fronts arrive at E6 after 0.8s. Opposing arcs can cancel and stun. A third or fourth front can trigger convergence.

The equal distance aligns travel time only. Confirm the towers fired together and the target was in the overlap.

**Playbook builds** · [Solo box maze](#solo-box-maze-build) · [3v3 double spiral left](#3v3-double-spiral-left-build) · [3v3 box maze center](#3v3-box-maze-center-build)

**Partners** · [Beam](#beam-and-earth) · [Chaos](#chaos-and-earth) · [Crystal](#crystal-and-earth) · [Dark](#dark-and-earth) · [Electricity](#earth-and-electricity) · [Fire](#earth-and-fire) · [Gem](#earth-and-gem) · [Gravity](#earth-and-gravity) · [Ice](#earth-and-ice) · [Light](#earth-and-light) · [Metal](#earth-and-metal) · [Ninja](#earth-and-ninja) · [Poison](#earth-and-poison) · [Sports](#earth-and-sports) · [Stone](#earth-and-stone) · [Tech](#earth-and-tech) · [Water](#earth-and-water) · [Wind](#earth-and-wind) · [Wood](#earth-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

#### Electricity towers

**Spark** · Compendium pp. 38–41

Chain bolts through a pack, interrupt movement with short bursts of stasis and reserve Coil Dynamo for groups of flyers.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#electricity-twice) · [Relay through the pack](#relay-through-the-pack)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Static Post | 10 | 6 | 0.6 | 4.7 | 48 | Air and ground |
| 2 | Stormcrown | 40 | 38 | 0.8 | 4.5 | 60 | Air and ground |
| 3 | Arc Weaver | 100 | 170 | 1.8 | 4.6 | 72 | Air and ground |
| 4 | Thunderspike | 200 | 430 | 1.9 | 5.1 | 84 | Air and ground |
| 5 | Coil Dynamo | 285 | 178 | 0.4 | 5.5 | 96 | Air and ground |
| 6 | Capacitor Bank | 350 | 282 | 0.5 | 5.1 | 108 | Air and ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Static Post | Area | 5 / 8 / 12 | 10 | 15.3 | 26.4 |
| Stormcrown | Single | 16 / 32 / 48 | 47.5 | 76.6 | 131.9 |
| Arc Weaver | Area | 40 / 80 / 120 | 94.4 | 189.1 | 325.8 |
| Thunderspike | Single | 80 / 160 / 240 | 226.3 | 461.9 | 795.9 |
| Coil Dynamo | Area | 114 / 228 / 342 | 445 | 647.9 | 1,116.4 |
| Capacitor Bank | Single | 140 / 280 / 420 | 564 | 843.2 | 1,452.9 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Static Post | 1.2s | Fast shocks that arc to a couple of nearby creeps, worth keeping all game. |
| Stormcrown | 1.6s | Every fourth bolt lands at double. |
| Arc Weaver | 2s | Casts chain lightning through the wave. |
| Thunderspike | 2.4s | Pulse chips every nearby creep toward 75% max HP, strips shields, may stun. |
| Coil Dynamo | 2.8s | Relentless sparks, +60% vs air, the dedicated anti-air tower. Splash 1.4 cells at 50% · air ×1.6 |
| Capacitor Bank | 3.2s | Banks a charge while idle · the first hit after 2s without firing lands at 2.5x. |

**Mechanics**

**Chains**\
Static Post and Arc Weaver arc to 3 more creeps within 2.6 cells, each hop at 70% of the last.

**Stasis**\
8–15% of Electricity hits (tier 0 to tier 5) stop the creep in place for 0.3s. A creep just released cannot be held again for 0.5s.

**The rest of the line**\
Stormcrown doubles every fourth bolt. Thunderspike strips shields and removes up to 25% max HP without pushing the target below 75% HP. Its listed hit value is nominal. Coil Dynamo deals +60% to fliers and retains full splash against air. Capacitor Bank hits for 2.5× damage after 2s idle.

**Placement tips**

- Static Posts are worth keeping all game, their chains clean up groups.
- Against air, Coil Dynamo is the tower to save for.
- Electricity is weak against unarmored (orange) creeps.

##### Relay through the pack

**West lane** · 18 towers · 1,165g · PDF p. 41

Line the entrance with Static Posts. Place Arc Weaver at D7 and Capacitor Bank at F7 to catch the westbound pack. Keep Coil Dynamo at E9 for air.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Static Post | 11 | A5, C5, D5, G5, E7, H7, I7, J7, K7, L7, M7 |
| 2 | Stormcrown | 3 | B5, F5, G7 |
| 3 | Arc Weaver | 1 | D7 |
| 4 | Thunderspike | 1 | E5 |
| 5 | Coil Dynamo | 1 | E9 |
| 6 | Capacitor Bank | 1 | F7 |

Hops look for another target within 2.6 cells. At 70% per hop a 100-point bolt can add 70, 49 and 34.3 damage before defenses.

If runners outrange the next hop, put a slow upstream or save for a charged single hit.

**Playbook builds** · [Solo double spiral](#solo-double-spiral-build) · [3v3 spiral right](#3v3-spiral-right-build) · [3v3 double spiral right](#3v3-double-spiral-right-build) · [3v3 diagonals center](#3v3-diagonals-center-build)

**Partners** · [Beam](#beam-and-electricity) · [Chaos](#chaos-and-electricity) · [Crystal](#crystal-and-electricity) · [Dark](#dark-and-electricity) · [Earth](#earth-and-electricity) · [Fire](#electricity-and-fire) · [Gem](#electricity-and-gem) · [Gravity](#electricity-and-gravity) · [Ice](#electricity-and-ice) · [Light](#electricity-and-light) · [Metal](#electricity-and-metal) · [Ninja](#electricity-and-ninja) · [Poison](#electricity-and-poison) · [Sports](#electricity-and-sports) · [Stone](#electricity-and-stone) · [Tech](#electricity-and-tech) · [Water](#electricity-and-water) · [Wind](#electricity-and-wind) · [Wood](#electricity-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

#### Fire towers

**Fire Minion** · Compendium pp. 42–45

Concentrate fire on the same group. The second hit ignites a creep and the third spreads damage and burn to the pack.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#fire-twice) · [Three hits before the exit](#three-hits-before-the-exit)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Kindler | 10 | 6 | 0.6 | 5.5 | 48 | Air and ground |
| 2 | Emberwhirl | 45 | 37 | 0.9 | 5.5 | 60 | Air and ground |
| 3 | Skyfall Brazier | 95 | 111 | 1.2 | 7 | 72 | Air and ground |
| 4 | Slagworks | 200 | 260 | 1.15 | 5.5 | 84 | Air and ground |
| 5 | Ashmaker | 280 | 105 | 0.22 | 5.5 | 96 | Air and ground |
| 6 | Pyroclast Rod | 350 | 184 | 0.35 | 5.5 | 108 | Air and ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Kindler | Area | 5 / 8 / 12 | 10 | 15.3 | 26.4 |
| Emberwhirl | Area | 18 / 36 / 54 | 41.1 | 67.9 | 117 |
| Skyfall Brazier | Area | 38 / 76 / 114 | 92.5 | 163.5 | 281.8 |
| Slagworks | Area | 80 / 160 / 240 | 226.1 | 395.3 | 681.2 |
| Ashmaker | Single | 112 / 224 / 336 | 477.3 | 661.4 | 1,139.7 |
| Pyroclast Rod | Area | 140 / 280 / 420 | 525.7 | 755.2 | 1,301.2 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Kindler | 1.2s | Fast fireballs with light splash. Splash 1.2 cells at 40% |
| Emberwhirl | 1.6s | Rapid flames splash across nearby creeps. Splash 1.8 cells at 50% |
| Skyfall Brazier | 2s | Calls down meteors with a large blast. Splash 2.5 cells at 60% |
| Slagworks | 2.4s | Furnace blasts melt tight groups. Splash 1.8 cells at 50% |
| Ashmaker | 2.8s | A machine-gun stream of fire. No splash. |
| Pyroclast Rod | 3.2s | Very fast staff fire with light splash. Splash 1.2 cells at 40% |

**Mechanics**

**Splash**\
Small splash hits everything within 1.2 cells for 40%, full splash within 1.8 cells for 50%, a meteor within 2.5 cells for 60%. Fliers caught in a ground blast take 45% of it.

**Ignite**\
Fire counts hits on each creep. The second hit ignites it for 15% of the hit per second over 3s.

**Eruption**\
The third hit ignites the target again and erupts. Neighbors within 1.9 cells take 50% of the hit plus a burn. The counter resets immediately.

**Placement tips**

- Kindlers are cheap early splash. Put them at the corners of your maze, where creeps bunch up.
- Skyfall Brazier reaches 7 cells and blasts a wide area · good behind the front line.
- Ashmaker has no splash but fires very fast, so it ignites and erupts constantly on one target.

##### Three hits before the exit

**West lane** · 17 towers · 1,125g · PDF p. 45

Start with Kindlers. Put Skyfall Brazier at E5 for the entrance, Pyroclast Rod at G5 on the bend and Ashmaker at F7 on the return.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Kindler | 11 | A5, B5, D5, F5, D7, H7, I7, J7, K7, L7, M7 |
| 2 | Emberwhirl | 2 | C5, G7 |
| 3 | Skyfall Brazier | 1 | E5 |
| 4 | Slagworks | 1 | E7 |
| 5 | Ashmaker | 1 | F7 |
| 6 | Pyroclast Rod | 1 | G5 |

The same creep needs the second hit to ignite and the third to erupt. Both banks can contribute while the pack moves through H6.

Keep the fast shots on the group. A lone target can take a burn but gives the eruption no neighbors.

**Playbook builds** · [Solo spiral](#solo-spiral-build) · [2v2 spiral left](#2v2-spiral-left-build) · [2v2 box maze left](#2v2-box-maze-left-build) · [3v3 spiral right](#3v3-spiral-right-build)

**Partners** · [Beam](#beam-and-fire) · [Chaos](#chaos-and-fire) · [Crystal](#crystal-and-fire) · [Dark](#dark-and-fire) · [Earth](#earth-and-fire) · [Electricity](#electricity-and-fire) · [Gem](#fire-and-gem) · [Gravity](#fire-and-gravity) · [Ice](#fire-and-ice) · [Light](#fire-and-light) · [Metal](#fire-and-metal) · [Ninja](#fire-and-ninja) · [Poison](#fire-and-poison) · [Sports](#fire-and-sports) · [Stone](#fire-and-stone) · [Tech](#fire-and-tech) · [Water](#fire-and-water) · [Wind](#fire-and-wind) · [Wood](#fire-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

#### Gem towers

**Gemcutter** · Compendium pp. 46–49

Touch unlike gems edge to edge. A gem receives the powers of its direct neighbors, so the middle of a three-color line can combine all three effects.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#gem-twice) · [A chain of shared facets](#a-chain-of-shared-facets)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Ruby | 15 | 12 | 1 | 5 | 48 | Air and ground |
| 2 | Sapphire | 20 | 10 | 1 | 5 | 60 | Air and ground |
| 3 | Topaz | 30 | 16 | 1 | 5 | 72 | Air and ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Ruby | Single | 6 / 12 / 18 | 12 | 20.3 | 34.9 |
| Sapphire | Single | 8 / 16 / 24 | 10 | 16.9 | 29.1 |
| Topaz | Single | 12 / 24 / 36 | 16 | 27 | 46.6 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Ruby | 1.2s | Splash. Shares this effect with adjacent gems. |
| Sapphire | 1.6s | Slows targets by 20% for 1s. Shares with adjacent gems. |
| Topaz | 2s | 25% chance to double the primary hit. Shares with adjacent gems. |

**Mechanics**

**Sharing**\
A gem attacks with its own effect plus the effect of every different gem touching it by an edge (not a corner).

**The three gems**\
Ruby splashes 50% within 1.25 cells. Sapphire slows by 20% for 1s. Topaz has a 25% chance of doubling the hit.

**Expected hit**\
A Topaz neighbor makes a 100-point hit land for 100 or 200 with 25% critical chance. The average over many hits is 125 before armor. Another Topaz does not add a second copy of the effect.

**Placement tips**

- Put a Ruby and a Sapphire side by side so both towers splash and slow.
- Build gems in plus or T shapes so each touches one of each other kind.
- Gems deal full damage to every armor class.

##### A chain of shared facets

**West lane** · 12 towers · 260g · PDF p. 49

On row 5, B5 Sapphire touches A5 Ruby and C5 Topaz. Mirror the three colors on row 7. Let the path turn around the outer tip.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Ruby | 4 | A5, D5, C7, E7 |
| 2 | Sapphire | 4 | B5, D3, B7, F7 |
| 3 | Topaz | 4 | C5, D4, D7, G7 |

The middle gem has all three effects. A corner contact gives none, and a gem two cells away cannot relay its neighbor's power.

Inspect C7 and F7. Each should have both other colors on its immediate edges.

**Playbook builds** · [Survival spiral](#survival-spiral-build)

**Partners** · [Beam](#beam-and-gem) · [Chaos](#chaos-and-gem) · [Crystal](#crystal-and-gem) · [Dark](#dark-and-gem) · [Earth](#earth-and-gem) · [Electricity](#electricity-and-gem) · [Fire](#fire-and-gem) · [Gravity](#gem-and-gravity) · [Ice](#gem-and-ice) · [Light](#gem-and-light) · [Metal](#gem-and-metal) · [Ninja](#gem-and-ninja) · [Poison](#gem-and-poison) · [Sports](#gem-and-sports) · [Stone](#gem-and-stone) · [Tech](#gem-and-tech) · [Water](#gem-and-water) · [Wind](#gem-and-wind) · [Wood](#gem-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

#### Gravity towers

**Gravity Lord** · Compendium pp. 50–53

Gravity ignores 8 armor. Use pulses where targets bunch up and save a backward shove for the stretch you want the lead creep to walk twice.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#gravity-twice) · [Return the lead to the pack](#return-the-lead-to-the-pack)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Gravity Well | 10 | 9 | 0.95 | 5.5 | 48 | Air and ground |
| 2 | Gravity's Pull | 50 | 50 | 1 | 3.9 | 60 | Air and ground |
| 3 | Psi Emitter | 150 | 169 | 1 | 5.5 | 72 | Air and ground |
| 4 | Collapsar | 280 | 117 | 0.35 | 5 | 84 | Air and ground |
| 5 | Singularity Mortar | 280 | 440 | 1.4 | 6.25 | 96 | Air and ground |
| 6 | Event Horizon | 350 | 669 | 1.6 | 4.5 | 108 | Air and ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Gravity Well | Single | 5 / 8 / 12 | 9.5 | 15.8 | 27.3 |
| Gravity's Pull | Single | 20 / 40 / 60 | 50 | 84.5 | 145.6 |
| Psi Emitter | Single | 60 / 120 / 180 | 169 | 285.6 | 492.1 |
| Collapsar | Single | 112 / 224 / 336 | 334.3 | 480.2 | 827.4 |
| Singularity Mortar | Single | 112 / 224 / 336 | 314.3 | 580.2 | 999.7 |
| Event Horizon | Single | 140 / 280 / 420 | 418.1 | 804.5 | 1,386.2 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Gravity Well | 1.2s | A single warped slug that drags its target to a crawl. |
| Gravity's Pull | 1.6s | An area pull that slams the lead creep to the ground. |
| Psi Emitter | 2s | Where the AREA pulse begins, the lead creep takes it all, a few behind take less. |
| Collapsar | 2.4s | Very fast pulses that mostly shove the lead creep back down the lane. |
| Singularity Mortar | 2.8s | Heavy pulses that mostly hurl the lead creep into the air. |
| Event Horizon | 3.2s | Every warp effect at once, slow, slam, lift, shove, and the rare fling forward. |

**Mechanics**

**Impulses**\
A rank 0 attack rolls a 38.5% to 70% impulse chance, rising with tier. Each impulse can slow, slam, lift or move the lead creep according to the weapon. A backward shove moves it 2 to 5 cells once per life. A blocked impulse slows instead.

**Area pulses**\
From Gravity's Pull onward, a pulse hits the lead creep for full damage and up to seven other targets for 40% each.

**Armor**\
Every Gravity hit ignores 8 armor.

**Timer and strength**\
Only the pulse lead receives an impulse roll. The slow lasts 1.4s and uses 30% × tier factor. Knockdown lasts 0.9s × that factor, lift 1.3s × that factor. Displacement has a 3s target timer and a 3.5s tower timer.

**After an impulse roll succeeds**\
Gravity Well always slows. Gravity's Pull rolls 65% down, 35% slow. Psi Emitter rolls 55% slow, 30% down, 15% back. Collapsar and Singularity Mortar roll 55% back or up respectively, 25% slow and 20% down. Event Horizon rolls 30% slow, 20% each down, up or back and 10% forward.

**Placement tips**

- Put Gravity near the exit to make a backward shove send the target past more towers.
- Collapsar mostly shoves back, Singularity Mortar mostly lifts.
- Gravity is weak against unarmored (orange) creeps.

##### Return the lead to the pack

**West lane** · 18 towers · 1,280g · PDF p. 53

Use Gravity Wells for row 5. Place Collapsar at D7 beside the exit, Event Horizon at F7 and Singularity Mortar at G5.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Gravity Well | 12 | A5, B5, D5, F5, E7, G7, H7, I7, J7, K7, L7, M7 |
| 2 | Gravity's Pull | 2 | C5, B10 |
| 3 | Psi Emitter | 1 | E5 |
| 4 | Collapsar | 1 | D7 |
| 5 | Singularity Mortar | 1 | G5 |
| 6 | Event Horizon | 1 | F7 |

A successful backward shove sends the front toward the waiting group. Pulses reach more secondary targets when both streams of movement meet.

A creep gets one backward shove. After it is spent, value the next tower for its pulse or lift.

**Playbook builds** · [3v3 box maze right](#3v3-box-maze-right-build) · [Survival double spiral](#survival-double-spiral-build)

**Partners** · [Beam](#beam-and-gravity) · [Chaos](#chaos-and-gravity) · [Crystal](#crystal-and-gravity) · [Dark](#dark-and-gravity) · [Earth](#earth-and-gravity) · [Electricity](#electricity-and-gravity) · [Fire](#fire-and-gravity) · [Gem](#gem-and-gravity) · [Ice](#gravity-and-ice) · [Light](#gravity-and-light) · [Metal](#gravity-and-metal) · [Ninja](#gravity-and-ninja) · [Poison](#gravity-and-poison) · [Sports](#gravity-and-sports) · [Stone](#gravity-and-stone) · [Tech](#gravity-and-tech) · [Water](#gravity-and-water) · [Wind](#gravity-and-wind) · [Wood](#gravity-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

#### Ice towers

**Ice Former** · Compendium pp. 54–57

Repeated hits build frost into a freeze. Spread stacks early and put high damage where the pack first stops moving.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#ice-twice) · [Freeze on the return leg](#freeze-on-the-return-leg)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Frostflick | 10 | 10 | 1 | 5.5 | 48 | Air and ground |
| 2 | Snowball Launcher | 40 | 38 | 1 | 5.9 | 60 | Air and ground |
| 3 | Whiteout Spire | 100 | 133 | 1.2 | 5.5 | 72 | Air and ground |
| 4 | Meltjet | 200 | 330 | 1.4 | 5.9 | 84 | Air and ground |
| 5 | Shatterfrost | 270 | 494 | 1.6 | 5.5 | 96 | Air and ground |
| 6 | Absolute Zero | 350 | 565 | 1 | 6.1 | 108 | Air and ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Frostflick | Single | 5 / 8 / 12 | 10 | 16.9 | 29.1 |
| Snowball Launcher | Area | 16 / 32 / 48 | 38 | 64.2 | 110.7 |
| Whiteout Spire | Single | 40 / 80 / 120 | 110.8 | 196 | 337.6 |
| Meltjet | Single | 80 / 160 / 240 | 235.7 | 435.1 | 749.8 |
| Shatterfrost | Area | 108 / 216 / 324 | 308.8 | 594 | 1,023.6 |
| Absolute Zero | Single | 140 / 280 / 420 | 565 | 954.9 | 1,645.3 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Frostflick | 1.2s | Frost bolts that slow the first target. |
| Snowball Launcher | 1.6s | Lobbed snowballs burst on impact, splash damage that frosts everything caught in the blast, and cracks fortified plate. Splash 1.5 cells at 45% · fortified ×1.6 |
| Whiteout Spire | 2s | Freezing bursts on clustered creeps. |
| Meltjet | 2.4s | Supercooled jets drive frost in three times as fast, the quickest way to freeze something solid. |
| Shatterfrost | 2.8s | Spread frost stacks and suppress HP regeneration on nearby targets. Each creep still needs 12 stacks to freeze. Splash 1.8 cells at 50% |
| Absolute Zero | 3.2s | +50% against anything already slowed or frozen, and Ice slows everything. |

**Mechanics**

**Frost stacks**\
A hit adds one frost stack. Slow starts at 40% and rises by 5 percentage points per stack to 85%. Movement returns to normal 1.6s after the last hit, even if the stored stack count remains.

**Freezing solid**\
At 12 stacks, the creep freezes for 1.2s and clears its stacks. Its immunity starts on the same hit and lasts 3.5s, leaving 2.3s after a normal thaw. Bosses take an 80% slow for 1.2s instead.

**Frostbite**\
About 14% of hits also frostbite for an extra 75% of the hit, shown with a snowflake. Higher-ranked towers frostbite a little more often.

**Faster freezes**\
Meltjet adds 3 stacks a hit, so it freezes a creep in 4 hits instead of 12. Snowball Launcher and Shatterfrost spread frost to everything their blast catches. Absolute Zero deals +50% to anything already slowed or frozen.

**Frostbite at rank 50**\
The chance is 14% × effect power, capped at 22.4%. A successful bite adds 75% of the hit × effect power. At rank 50 a 100-point hit can add 168.75 damage.

**Placement tips**

- Start with a few Frostflicks along a long straight, so creeps collect stacks before they reach the rest of your wall.
- A Snowball Launcher early spreads frost over whole groups and hits fortified plate ×1.6.
- Put your heaviest damage just past the Ice, where the slow is deepest.

##### Freeze on the return leg

**West lane** · 17 towers · 1,110g · PDF p. 57

Stack Frostflicks on row 5. Put Meltjet at E5 to add three stacks per hit. Shatterfrost at D7 spreads frost, while Absolute Zero at F7 punishes chilled targets.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Frostflick | 11 | A5, B5, D5, G5, G7, H7, I7, J7, K7, L7, M7 |
| 2 | Snowball Launcher | 2 | C5, E7 |
| 3 | Whiteout Spire | 1 | F5 |
| 4 | Meltjet | 1 | E5 |
| 5 | Shatterfrost | 1 | D7 |
| 6 | Absolute Zero | 1 | F7 |

Four uninterrupted Meltjet hits are enough for a normal freeze. The return route keeps the target in range even as the first hold expires.

Frost stacks resume 3.5s after the freeze began. Spend on damage if a second freeze cannot happen before the exit.

**Playbook builds** · [Solo spiral](#solo-spiral-build) · [Solo diagonals](#solo-diagonals-build) · [2v2 spiral right](#2v2-spiral-right-build) · [3v3 spiral center](#3v3-spiral-center-build) · [3v3 box maze left](#3v3-box-maze-left-build) · [3v3 diagonals right](#3v3-diagonals-right-build)

**Partners** · [Beam](#beam-and-ice) · [Chaos](#chaos-and-ice) · [Crystal](#crystal-and-ice) · [Dark](#dark-and-ice) · [Earth](#earth-and-ice) · [Electricity](#electricity-and-ice) · [Fire](#fire-and-ice) · [Gem](#gem-and-ice) · [Gravity](#gravity-and-ice) · [Light](#ice-and-light) · [Metal](#ice-and-metal) · [Ninja](#ice-and-ninja) · [Poison](#ice-and-poison) · [Sports](#ice-and-sports) · [Stone](#ice-and-stone) · [Tech](#ice-and-tech) · [Water](#ice-and-water) · [Wind](#ice-and-wind) · [Wood](#ice-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

#### Light towers

**Beacon Keeper** · Compendium pp. 58–61

Light gains 40% damage above half HP. Face Sun Lance up the entry straight to hit fresh enemies as soon as they arrive.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#light-twice) · [Take the first shot](#take-the-first-shot)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Dawn Spark | 10 | 9 | 0.9 | 5 | 48 | Air and ground |
| 2 | Sun Lance | 100 | 58 | 1.25 | 5 | 60 | Air and ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Dawn Spark | Single | 5 / 8 / 12 | 10 | 16.5 | 28.4 |
| Sun Lance | Single | 40 / 80 / 120 | 46.4 | 82.9 | 142.9 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Dawn Spark | 1.2s | Opening shots hit healthy enemies harder. |
| Sun Lance | 1.6s | Pierces a column of fresh arrivals. |

**Mechanics**

**Opening volleys**\
Every Light hit on a creep over half health deals ×1.4. Sun Lance pierces a column of creeps.

**Ordering the pair**\
A Light tower can push a fresh target through the halfway point and let Dark earn its bonus on the next hit. At high damage, watch for overkill before investing in another finisher.

**A 100-damage hit**\
At 75% HP, Light deals 140 and Dark deals 100. At 25% HP, Dark deals 140 and Light deals 100. At exactly 50%, both hit for 100 before armor or other modifiers.

**Placement tips**

- Put Light at the start of your maze, where creeps arrive at full health.
- Sun Lance pierces a column · aim it down a straight where creeps arrive in a line.
- Light deals full damage to every armor class.

##### Take the first shot

**West lane** · 7 towers · 340g · PDF p. 61

Place Dawn Sparks on both sides of B2. Build Sun Lances at A4 and C4. The last lance at B6 fires back along the entrance before the path turns.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Dawn Spark | 4 | A2, C2, A3, C3 |
| 2 | Sun Lance | 3 | A4, C4, B6 |

The opening attacks get 40% more while targets remain above half health. Straight entry shots let the lances reach the next arrival as well.

If many targets cross half health early, invest in a finisher farther down the lane.

**Playbook builds** · [2v2 box maze right](#2v2-box-maze-right-build)

**Partners** · [Beam](#beam-and-light) · [Chaos](#chaos-and-light) · [Crystal](#crystal-and-light) · [Dark](#dark-and-light) · [Earth](#earth-and-light) · [Electricity](#electricity-and-light) · [Fire](#fire-and-light) · [Gem](#gem-and-light) · [Gravity](#gravity-and-light) · [Ice](#ice-and-light) · [Metal](#light-and-metal) · [Ninja](#light-and-ninja) · [Poison](#light-and-poison) · [Sports](#light-and-sports) · [Stone](#light-and-stone) · [Tech](#light-and-tech) · [Water](#light-and-water) · [Wind](#light-and-wind) · [Wood](#light-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

#### Metal towers

**Smith** · Compendium pp. 62–67

Plant fragments, extract them with Lodestone and let bleed pay for each cell walked. A Forge spends the recovered stock on alloy shots.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#metal-twice) · [Four metals around a Forge](#four-metals-around-a-forge) · [Make every cell bleed](#make-every-cell-bleed)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Iron Needle | 5 | 9 | 0.8 | 5 | 48 | Air and ground |
| 2 | Silver Mirror | 20 | 22 | 0.9 | 6 | 60 | Air and ground |
| 3 | Gold Gilder | 45 | 42 | 1 | 5 | 72 | Air and ground |
| 4 | Lodestone | 85 | 80 | 1 | 6 | 84 | Air and ground |
| 5 | Platinum Crucible | 165 | 143 | 1.1 | 6 | 96 | Air and ground |
| 6 | Forge | 270 | 230 | 1.15 | 7 | 108 | Air and ground |
| 7 | Metalstorm | 500 | 95 | 1.25 | 8 | 120 | Air and ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Iron Needle | Single | 5 / 5 / 6 | 11.2 | 18.1 | 31.2 |
| Silver Mirror | Single | 8 / 16 / 24 | 24.4 | 40.4 | 69.5 |
| Gold Gilder | Single | 18 / 36 / 54 | 42 | 71 | 122.3 |
| Lodestone | Single | 34 / 68 / 102 | 80 | 135.2 | 233 |
| Platinum Crucible | Single | 66 / 132 / 198 | 130 | 224.8 | 387.3 |
| Forge | Single | 108 / 216 / 324 | 200 | 349.7 | 602.6 |
| Metalstorm | Single | 200 / 400 / 600 | 76 | 135.8 | 234.1 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Iron Needle | 1.2s | Pierces armor and up to three mobs. Iron fragments build fatigue. 6 penetration |
| Silver Mirror | 1.6s | Silver shots reflect from tower faces and expose targets to critical hits. |
| Gold Gilder | 2s | Gilding raises vulnerability and kill bounty up to 15%. |
| Lodestone | 2.4s | Pulls fragments to inflict movement bleed. Fires recovered metal back. |
| Platinum Crucible | 2.8s | Platinum boosts extraction and echoes secondary hits. |
| Forge | 3.2s | Place beside two material towers. Pick an alloy in Inspect. Needs recovered stock from Lodestone. |
| Metalstorm | 3.6s | Sweeps air and ground with recovered metals, redistributing their effects. |

**Mechanics**

**Fragments**\
Iron Needle, Silver Mirror, Gold Gilder and Platinum Crucible each leave their metal on hit. A creep holds 24 fragments. Each iron hit adds 3% Metal damage and removes 5% armor against Metal, up to 10 stacks. Silver gives Metal hits a 20% chance to double for 3s. Gold adds 3% incoming damage and kill bounty per stack, up to five. Platinum makes a target catalytic for 4s. Metal hits then echo for 25%, once per 1.5s on that target, and Lodestone pulls deal 1.5× damage.

**Lodestone extraction**\
A pull extracts up to six fragments from each creep in range. Each fragment deals 35% damage, and the primary target takes an extra 65%. The next push fires one stored fragment for 140% damage and embeds it again. A fragment can be recycled three times.

**Bleed**\
Each extracted fragment opens a stack, up to 12. Bleed lasts 10s from the last pull. Each stack costs 2.5% of Lodestone damage per cell walked. With 80 damage, six stacks over 12 cells remove 144 HP. A stationary creep pays nothing. A slow can reduce the distance it walks before bleed expires.

**Stored metal**\
Pulled fragments go into your store, which all your Metal towers share. It holds 32 pieces per Lodestone you own, at most 160. Sell your last Lodestone and the store empties. Inspect any Lodestone, Forge or Metalstorm to see it.

**Silver Mirror ricochets**\
Silver shots reflect off the faces of towers (yours or anyone's) up to 3 times and hit up to 5 different creeps, 20% weaker after each. In an open lane a shot still hits its first target. Build silver where the path runs between towers.

**Platinum Crucible and Metalstorm**\
Platinum Crucible lodges platinum, making its target catalytic (see above). Metalstorm hits every creep in range, air and ground, and each one that it can arm from your store takes a stored fragment, re-lodging that metal, for 2× damage.

**Forge recipes**\
A Forge touching both source towers, including diagonally, can select their recipe for free in Inspect. Every shot consumes one recovered piece of each metal. Missing either ingredient makes the shot deal 40%.

| Recipe | Alloy | Shot |
| --- | --- | --- |
| Iron + Silver | Barbed Ricochet | The shot bounces between creeps off your towers, everything it touches bleeds (2 stacks) and takes iron, so it builds fatigue. |
| Iron + Gold | Gilded Shrapnel | The shot fires a heavy shot (140%) that bursts over everything within 2 cells for 60%, gilding all of them. |
| Iron + Platinum | Catalytic Extraction | The shot fires a heavy shot (140%) that opens a deep bleed (3 stacks) and makes the creep catalytic for 5s, so Lodestone pulls deal 1.5×. |
| Silver + Gold | Electrum | The shot bounces between creeps, every creep it touches is exposed to crits (silver) and gilded. |
| Silver + Platinum | Catalytic Reflection | The shot bounces between creeps, and once a second a bounce echoes for an extra 60%. |
| Gold + Platinum | Noble Catalyst | The shot fires a heavy shot (140%) that gilds its target fully at once (+15%) and makes it catalytic for 6s. |

**Placement tips**

- Start with Iron Needles · cheap, they pierce 3 creeps in a line, and every iron hit builds fatigue.
- Add a Lodestone where creeps have a long walk ahead of them · bleed pays per cell.
- For your first alloy, build the Forge touching two different material towers, for example an Iron Needle on one side and a Gold Gilder on the other (Gilded Shrapnel). The Forge needs a Lodestone too, or it has nothing to spend.

##### Four metals around a Forge

**West lane** · 6 towers · 590g · PDF p. 66

Place a Forge at E6 and surround it with Iron D6, Silver E5, Gold F6 and Platinum E7. Put a Lodestone at F8 to extract fragments nearby.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Iron Needle | 1 | D6 |
| 2 | Silver Mirror | 1 | E5 |
| 3 | Gold Gilder | 1 | F6 |
| 4 | Lodestone | 1 | F8 |
| 5 | Platinum Crucible | 1 | E7 |
| 6 | Forge | 1 | E6 |

All six recipes are now available. Select one in Inspect. Each full shot needs a stored piece of both chosen metals. A shortage drops the shot to 40%.

Check the stock of the rarer ingredient. Change the recipe while the Lodestone refills it.

##### Make every cell bleed

**West lane** · 27 towers · 230g · PDF p. 67

Feed a Lodestone at H5 with Iron Needles and a Silver Mirror at F5. Leave the I5 gap open. The two long walls force a return past C7.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Iron Needle | 25 | A5, B5, C5, D5, E5, G5, B6, D7, E7, F7, G7, H7, I7, J7, K7, L7, M7, A9, B9, C9, D9, E9, F9, G9, H9 |
| 2 | Silver Mirror | 1 | F5 |
| 4 | Lodestone | 1 | H5 |

From I6 to I8 the route takes 14 steps. Five stacks from an 80-damage Lodestone pay 10 per cell, or 140 if all steps occur inside the 10s bleed.

Freeze and roots halt the walk. Spend that control before extraction or after the bleed has paid.

**Playbook builds** · [Solo box maze](#solo-box-maze-build) · [2v2 double spiral left](#2v2-double-spiral-left-build) · [2v2 diagonals left](#2v2-diagonals-left-build) · [3v3 spiral left](#3v3-spiral-left-build) · [3v3 diagonals center](#3v3-diagonals-center-build)

**Partners** · [Beam](#beam-and-metal) · [Chaos](#chaos-and-metal) · [Crystal](#crystal-and-metal) · [Dark](#dark-and-metal) · [Earth](#earth-and-metal) · [Electricity](#electricity-and-metal) · [Fire](#fire-and-metal) · [Gem](#gem-and-metal) · [Gravity](#gravity-and-metal) · [Ice](#ice-and-metal) · [Light](#light-and-metal) · [Ninja](#metal-and-ninja) · [Poison](#metal-and-poison) · [Sports](#metal-and-sports) · [Stone](#metal-and-stone) · [Tech](#metal-and-tech) · [Water](#metal-and-water) · [Wind](#metal-and-wind) · [Wood](#metal-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

#### Ninja towers

**Shadow** · Compendium pp. 68–71

Place melee masters against the lane. Mix short strikes, radial and cross-shaped attacks with longer throws. Each master can carry one imbuing.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#ninja-twice) · [A blade on each edge](#a-blade-on-each-edge)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Fist Master | 5 | 12 | 0.3 | 1.5 | 48 | Air and ground |
| 2 | Dagger Master | 10 | 20 | 0.25 | 2 | 60 | Air and ground |
| 3 | Sword Master | 10 | 34 | 0.4 | 2.5 | 72 | Air and ground |
| 4 | Mace Master | 10 | 70 | 1.1 | 2.7 | 84 | Air and ground |
| 5 | Spear Master | 10 | 75 | 0.85 | 3.4 | 96 | Air and ground |
| 6 | Shadow Master | 10 | 32 | 0.48 | 1.8 | 108 | Air and ground |
| 7 | Shuriken Master | 10 | 38 | 0.55 | 4.4 | 120 | Air and ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Fist Master | Single | 60 / 120 / 180 | 40 | 201.2 | 346.7 |
| Dagger Master | Single | 60 / 120 / 180 | 80 | 396.9 | 683.9 |
| Sword Master | Single | 60 / 120 / 180 | 85 | 439.3 | 757 |
| Mace Master | Area | 60 / 120 / 180 | 63.6 | 390.6 | 673 |
| Spear Master | Single | 60 / 120 / 180 | 88.2 | 511 | 880.6 |
| Shadow Master | Area | 84 / 168 / 252 | 66.7 | 352 | 606.5 |
| Shuriken Master | Single | 72 / 144 / 216 | 69.1 | 371.5 | 640.1 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Fist Master | 1.2s | The base Ninja discipline. Every hit has a 50% chance to strike twice, the second hit also triggers its imbuement. imbue 10g |
| Dagger Master | 1.6s | Fast and precise. More reach than Fist or Shadow, and ignores 8 armor on every stab. 8 penetration · imbue 10g |
| Sword Master | 1.6s | A measured blade with a 30% chance to crit for 2.5× damage. 30% crit ×2.5 · imbue 10g |
| Mace Master | 1.6s | Fires a radial shockwave. It hits everything in reach, deals more damage near the outer edge, and reduces armor by 3 for 4 seconds. imbue 10g |
| Spear Master | 1.6s | The spear deals full damage to its mark, then 45% through every creep lined up behind it for two more cells. imbue 10g |
| Shadow Master | 1.6s | No single-target strike. It pulses only north, south, east, and west, its damage pool is distributed across the creeps caught in that cross. imbue 10g |
| Shuriken Master | 1.6s | The longest Ninja reach. Hits ground or air, only an air-first hit bounces to a second flier for 70% damage. imbue 10g |

**Mechanics**

**Masters**\
Fist Master is the base. Inspect it to change it into any other master for the price difference, or build one outright. Each has its own reach and attack, listed below.

**Reach**\
Most masters reach 1.5 to 3.4 cells, Shuriken Master reaches 4.4, and a hit on a flier bounces on to a second flier.

**Imbuing choices**\
Use one of the ten imbuings in the equipment section. A hit can add control or damage, while Lumen and Piercing change the tower's own reach. Open the imbuing table for costs and effect timings.

[Compare all ten imbuings](#tech-and-ninja-imbuings)

**Placement tips**

- Build Ninja right against the path, at corners where creeps pass on two sides.
- Fit an imbuing to every master · it is a large part of the damage.
- Ninja is weak against heavy (red) armor.

##### A blade on each edge

**West lane** · 18 towers · 120g · PDF p. 71

Start with Fists on the upper wall. Put a Mace at F5, Shadow at E7 and Spear at G7. Shuriken at C8 covers the lower turn.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Fist Master | 12 | A5, C5, E5, G5, D7, F7, H7, I7, J7, K7, L7, M7 |
| 2 | Dagger Master | 1 | B5 |
| 3 | Sword Master | 1 | D5 |
| 4 | Mace Master | 1 | F5 |
| 5 | Spear Master | 1 | G7 |
| 6 | Shadow Master | 1 | E7 |
| 7 | Shuriken Master | 1 | C8 |

On row 6 the creep travels between two attack banks. The short-range masters stay in contact. The spear can catch the line as it turns west.

A one-cell setback can remove the Fist's whole window. Buy Lumen for reach or move the weapon to the edge.

**Playbook builds** · [3v3 box maze left](#3v3-box-maze-left-build)

**Partners** · [Beam](#beam-and-ninja) · [Chaos](#chaos-and-ninja) · [Crystal](#crystal-and-ninja) · [Dark](#dark-and-ninja) · [Earth](#earth-and-ninja) · [Electricity](#electricity-and-ninja) · [Fire](#fire-and-ninja) · [Gem](#gem-and-ninja) · [Gravity](#gravity-and-ninja) · [Ice](#ice-and-ninja) · [Light](#light-and-ninja) · [Metal](#metal-and-ninja) · [Poison](#ninja-and-poison) · [Sports](#ninja-and-sports) · [Stone](#ninja-and-stone) · [Tech](#ninja-and-tech) · [Water](#ninja-and-water) · [Wind](#ninja-and-wind) · [Wood](#ninja-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

#### Poison towers

**Alchemist** · Compendium pp. 72–75

Repeated hits feed a four-second venom pool. It ignores numeric armor but still respects class resistance. A long route gives each dose time to work.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#poison-twice) · [Refresh before the pool expires](#refresh-before-the-pool-expires)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Venom Barb | 10 | 10 | 1.25 | 6.8 | 48 | Air and ground |
| 2 | Blightspire | 50 | 53 | 1 | 6.8 | 60 | Air and ground |
| 3 | Mirelobber | 150 | 195 | 1.2 | 7.6 | 72 | Ground |
| 4 | Toxin Creeper | 190 | 277 | 1.3 | 5.5 | 84 | Air and ground |
| 5 | Carrion Totem | 230 | 346 | 1.15 | 6 | 96 | Air and ground |
| 6 | Miasma Vent | 390 | 545 | 0.9 | 6.8 | 108 | Air and ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Venom Barb | Single | 5 / 8 / 12 | 8 | 14.3 | 24.6 |
| Blightspire | Area | 20 / 40 / 60 | 53 | 89.6 | 154.3 |
| Mirelobber | Area | 60 / 120 / 180 | 162.5 | 287.3 | 495 |
| Toxin Creeper | Single | 76 / 152 / 228 | 213.1 | 385 | 663.4 |
| Carrion Totem | Single | 92 / 184 / 276 | 300.9 | 526.1 | 906.5 |
| Miasma Vent | Area | 156 / 312 / 468 | 605.6 | 999.8 | 1,722.7 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Venom Barb | 1.2s | Poison spikes slow and sicken. |
| Blightspire | 1.6s | Bursts of venom over a long reach, splashing whatever stands close. Splash 1.2 cells at 40% |
| Mirelobber | 2s | Flings sticky sludge that bursts over everything downrange. Ground only. Splash 1.8 cells at 50% |
| Toxin Creeper | 2.4s | Halves a creep's current HP and poisons it. Bosses resist. |
| Carrion Totem | 2.8s | Grave rot in heavy doses. |
| Miasma Vent | 3.2s | Chokes a wide stretch of lane with lethal gas. Splash 2.5 cells at 60% |

**Mechanics**

**Venom**\
Each Poison hit adds venom worth 3% of the creep's maximum health (never more than the hit itself) to one pool on the creep, burned over 4s. Every hit refreshes the timer, and every Poison tower feeds the same pool. Bosses take 35% of it.

**Armor**\
Venom ignores the creep's armor value, but Poison's color weakness (fortified) still applies to it.

**Slow**\
Poison hits also slow the target, by about 20% at the top of the line and less on the cheap towers.

**Toxin Creeper**\
Halves the creep's current health on every hit (at most 5× its own hit), and poisons it too. Bosses resist.

**Placement tips**

- Spread Poison along a long stretch · the venom keeps burning while creeps walk.
- Blightspire and Mirelobber splash venom over groups.
- Poison is weak against fortified (purple) creeps.

##### Refresh before the pool expires

**West lane** · 18 towers · 1,140g · PDF p. 75

Start with Venom Barbs. Toxin Creeper at F5 hits a healthy group. Mirelobber at D7 and Miasma Vent at F7 cover the return.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Venom Barb | 13 | A5, B5, D5, E5, G5, E7, G7, H7, I7, J7, K7, L7, M7 |
| 2 | Blightspire | 1 | C5 |
| 3 | Mirelobber | 1 | D7 |
| 4 | Toxin Creeper | 1 | F5 |
| 5 | Carrion Totem | 1 | B9 |
| 6 | Miasma Vent | 1 | F7 |

Repeated hits feed the same venom pool and restart its 4s clock. The second bank catches runners before they walk beyond the first bank.

Fortified class still resists venom. Pair with a plate breaker if the pool grows too slowly.

**Playbook builds** · [2v2 spiral right](#2v2-spiral-right-build) · [3v3 spiral left](#3v3-spiral-left-build) · [3v3 diagonals left](#3v3-diagonals-left-build)

**Partners** · [Beam](#beam-and-poison) · [Chaos](#chaos-and-poison) · [Crystal](#crystal-and-poison) · [Dark](#dark-and-poison) · [Earth](#earth-and-poison) · [Electricity](#electricity-and-poison) · [Fire](#fire-and-poison) · [Gem](#gem-and-poison) · [Gravity](#gravity-and-poison) · [Ice](#ice-and-poison) · [Light](#light-and-poison) · [Metal](#metal-and-poison) · [Ninja](#ninja-and-poison) · [Sports](#poison-and-sports) · [Stone](#poison-and-stone) · [Tech](#poison-and-tech) · [Water](#poison-and-water) · [Wind](#poison-and-wind) · [Wood](#poison-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

#### Sports towers

**Head Coach** · Compendium pp. 76–79

Keep attackers in range to sustain a hot streak. Bowling Alley rewards a straight lane, while Slam Dunker rewards dense packs.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#sports-twice) · [Keep the streak alive](#keep-the-streak-alive)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Tennis Ace | 10 | 11 | 1 | 5.5 | 48 | Air and ground |
| 2 | Fastball Pitcher | 50 | 15.1 | 0.25 | 6 | 60 | Air and ground |
| 3 | Striker | 120 | 163 | 1.1 | 5 | 72 | Air and ground |
| 4 | Bowling Alley | 200 | 343 | 1.4 | 5.5 | 84 | Ground |
| 5 | Golf Pro | 260 | 598 | 1.5 | 9 | 96 | Air and ground |
| 6 | Slam Dunker | 380 | 560 | 1 | 6 | 108 | Air and ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Tennis Ace | Area | 5 / 8 / 12 | 11 | 18.6 | 32 |
| Fastball Pitcher | Single | 20 / 40 / 60 | 60.4 | 84.4 | 145.4 |
| Striker | Single | 48 / 96 / 144 | 148.2 | 256.2 | 441.5 |
| Bowling Alley | Single | 80 / 160 / 240 | 245 | 452.3 | 779.3 |
| Golf Pro | Single | 104 / 208 / 312 | 398.7 | 751.5 | 1,294.9 |
| Slam Dunker | Area | 152 / 304 / 456 | 560 | 946.4 | 1,630.7 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Tennis Ace | 1.2s | A hard serve that bursts on the bounce · everything within 1.2 cells takes 40%. Splash 1.2 cells at 40% |
| Fastball Pitcher | 1.6s | Fastballs like bullets · four pitches a second into one target. |
| Striker | 2s | A booming kick with a 30% chance to clear a ground creep a cell back down the lane. |
| Bowling Alley | 2.4s | Rolls through its mark and on down the lane. Knock down three or more for a STRIKE · every one of them is stunned 0.5s. Ground only. |
| Golf Pro | 2.8s | Long drives from deep range, with a 25% chance of a hole-in-one for 2.5× damage. 25% crit ×2.5 |
| Slam Dunker | 3.2s | Shoots a flaming basketball in a high arc and slams it home · everything within 2.5 cells takes 60%. Splash 2.5 cells at 60% |

**Mechanics**

**Hot streak**\
Each hit that follows the tower's last hit within one attack plus 0.6s adds 4% damage, up to 10 in a row (+40%). A pause resets it.

**The line**\
Striker has a 30% chance to kick a ground creep a cell back. Bowling Alley rolls through a line, knock down 3 or more at once for a STRIKE, stunning them all 0.5s. Golf Pro has a 25% chance of a 2.5× hole-in-one. Slam Dunker slams a blast over 2.5 cells.

**Kicks and strikes**\
A successful Striker kick uses the same 3s per-target push timer as Water. Bowling Alley must hit at least three and only holds eligible ground targets. A successful hold adds the normal 0.5s protection after release.

**Placement tips**

- Cover two lane segments so the next target arrives within the streak window.
- Golf Pro reaches 9 cells, build it deep.
- Sports is weak against fortified (purple) creeps.

##### Keep the streak alive

**West lane** · 17 towers · 1,130g · PDF p. 79

Build Tennis Aces across the top. Put Fastball Pitcher at B5, Bowling Alley at E7 and Slam Dunker at F7. G5 Striker can send targets back.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Tennis Ace | 12 | A5, C5, D5, G5, D7, G7, H7, I7, J7, K7, L7, M7 |
| 2 | Fastball Pitcher | 1 | B5 |
| 3 | Striker | 1 | F5 |
| 4 | Bowling Alley | 1 | E7 |
| 5 | Golf Pro | 1 | E5 |
| 6 | Slam Dunker | 1 | F7 |

An unbroken string adds 4% per step to +40%. A bowling shot through three targets also earns a 0.5s stun. The return leg provides a second angle.

If the tower pauses longer than its firing interval plus 0.6s, its streak has to start again.

**Playbook builds** · [2v2 double spiral right](#2v2-double-spiral-right-build)

**Partners** · [Beam](#beam-and-sports) · [Chaos](#chaos-and-sports) · [Crystal](#crystal-and-sports) · [Dark](#dark-and-sports) · [Earth](#earth-and-sports) · [Electricity](#electricity-and-sports) · [Fire](#fire-and-sports) · [Gem](#gem-and-sports) · [Gravity](#gravity-and-sports) · [Ice](#ice-and-sports) · [Light](#light-and-sports) · [Metal](#metal-and-sports) · [Ninja](#ninja-and-sports) · [Poison](#poison-and-sports) · [Stone](#sports-and-stone) · [Tech](#sports-and-tech) · [Water](#sports-and-water) · [Wind](#sports-and-wind) · [Wood](#sports-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

#### Stone towers

**Stone Summoner** · Compendium pp. 80–83

Repeated hits compress a target. At full compression, a critical strike or a heavy tower can trigger Structural Collapse and damage its neighbors.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#stone-twice) · [The Monolith pincer](#the-monolith-pincer)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Pebble | 10 | 18 | 0.95 | 5.1 | 48 | Air and ground |
| 2 | Boulder Maw | 40 | 70 | 0.95 | 5.3 | 60 | Air and ground |
| 3 | Monolith | 100 | 210 | 1.2 | 5.4 | 72 | Air and ground |
| 4 | Runestone Seer | 200 | 380 | 1.1 | 5.3 | 84 | Air and ground |
| 5 | Titan Maul | 285 | 440 | 0.95 | 5.6 | 96 | Air and ground |
| 6 | Petrifier | 350 | 520 | 1.9 | 5.6 | 108 | Air and ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Pebble | Single | 5 / 8 / 12 | 18.9 | 31.7 | 54.5 |
| Boulder Maw | Single | 16 / 32 / 48 | 73.7 | 123.1 | 212.1 |
| Monolith | Area | 40 / 80 / 120 | 175 | 309.4 | 533.1 |
| Runestone Seer | Single | 80 / 160 / 240 | 345.5 | 597.3 | 1,029.2 |
| Titan Maul | Single | 114 / 228 / 342 | 463.2 | 773.7 | 1,333.2 |
| Petrifier | Single | 140 / 280 / 420 | 273.7 | 558.6 | 962.5 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Pebble | 1.2s | Cheap stones that can hit double, land hard on lightly-armored runners, and start the crush · every hit compresses. light ×1.55 |
| Boulder Maw | 1.6s | Heavy rocks for narrow turns. |
| Monolith | 2s | Crushing stone waves break over the creeps in front of it. Two Monoliths facing each other across a one-cell lane crush 40% harder. Splash 1.8 cells at 50% |
| Runestone Seer | 2.4s | Faerie fire strips armor for every tower. |
| Titan Maul | 2.8s | A stone fist from above, with real range. Lands a Structural Collapse on a fully compressed creep. |
| Petrifier | 3.2s | At or below 35% health, a non-boss drops to at most 11 HP before the attack lands. The usual Stone crit rules apply. |

**Mechanics**

**Critical hits**\
Every Stone tower crits for 2× on 14–25% of hits (more at higher tiers and ranks). In Inspect you can retrain a tower's style for 30% of its price, rounded up with a 10g minimum · Frequent (45% for 1.8×), Heavy (18% for 3.5×) or Steady (every 4th hit for 2.5×).

**Compression**\
Each Stone hit fills a 0 to 100 meter on the creep, drawn as a grey arc around it · Pebble +14, Boulder Maw +16, Monolith +12, Runestone Seer +10, Titan Maul +24, Petrifier +8. A crit packs 2× as much, and heavy, fortified and boss creeps pack 1.25× faster. From 30 on the meter, Stone hits on that creep deal +10%, from 60, +20%. A creep no Stone has hit for 2.5s loosens by 12 a second.

**Structural Collapse**\
At 100, the next crit, or the next hit from a Boulder Maw, Monolith or Titan Maul, is a STRUCTURAL COLLAPSE · +50% on that hit, 30% of it to everything within 1 cell, and 70 of the meter is spent. The meter's arc turns white when it is ready.

**The Monolith pincer**\
Two Monoliths of yours exactly two cells apart in a straight line, with open floor between them (a one-cell lane, one open tile), each hit +40% harder. A Monolith's wave also packs everything it breaks over, at half the rate.

**Finishing**\
Runestone Seer removes 5 armor per hit. Petrifier caps a non-boss at 11 HP before its hit when the target is at or below 35% HP.

**Placement tips**

- Pebbles fill the meter cheaply. Put a few at the start of a stretch and your heavy towers after them.
- Build Monoliths in pairs across a one-cell lane for the pincer.
- Stone reaches only about 5.1 cells · build it right against the path, at corners.

##### The Monolith pincer

**West lane** · 18 towers · 1,225g · PDF p. 83

Place Monoliths at E5 and E7. Leave E6 open. Pebbles prepare the group on approach, then the Titan Maul at G7 can spend full compression.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Pebble | 11 | A5, B5, D5, G5, F7, H7, I7, J7, K7, L7, M7 |
| 2 | Boulder Maw | 2 | C5, D7 |
| 3 | Monolith | 2 | E5, E7 |
| 4 | Runestone Seer | 1 | F5 |
| 5 | Titan Maul | 1 | G7 |
| 6 | Petrifier | 1 | C9 |

The exact two-cell spacing gives both Monoliths +40% damage. Heavy and fortified enemies build compression 25% faster. A collapse spends 70 points.

A tower on E6 breaks the pincer and changes the route. Keep that tile clear.

**Playbook builds** · [2v2 box maze left](#2v2-box-maze-left-build) · [3v3 box maze right](#3v3-box-maze-right-build)

**Partners** · [Beam](#beam-and-stone) · [Chaos](#chaos-and-stone) · [Crystal](#crystal-and-stone) · [Dark](#dark-and-stone) · [Earth](#earth-and-stone) · [Electricity](#electricity-and-stone) · [Fire](#fire-and-stone) · [Gem](#gem-and-stone) · [Gravity](#gravity-and-stone) · [Ice](#ice-and-stone) · [Light](#light-and-stone) · [Metal](#metal-and-stone) · [Ninja](#ninja-and-stone) · [Poison](#poison-and-stone) · [Sports](#sports-and-stone) · [Tech](#stone-and-tech) · [Water](#stone-and-water) · [Wind](#stone-and-wind) · [Wood](#stone-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

#### Tech towers

**Scientist** · Compendium pp. 84–87

Fit a Bolt Platform with a different weapon or build that weapon directly. A Target Painter can coordinate distant weapons on one priority target.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#tech-twice) · [A painter behind the turn](#a-painter-behind-the-turn)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Bolt Platform | 15 | 14 | 1.7 | 13.5 | 48 | Air and ground |
| 2 | Ballista | 135 | 300 | 3.6 | 19 | 60 | Air and ground |
| 3 | Multishot | 135 | 96 | 1.1 | 14 | 72 | Air and ground |
| 4 | Bola Rig | 70 | 30 | 0.78 | 9.5 | 84 | Air and ground |
| 5 | Siege Tank | 135 | 420 | 2.4 | 5.2 | 96 | Ground |
| 6 | Ion Array | 155 | 300 | 3 | 15 | 108 | Air and ground |
| 7 | Doomsday Silo | 175 | 860 | 7 | 17 | 120 | Air and ground |
| 8 | Target Painter | 95 | 0 | 0.35 | 13.5 | 132 | Air and ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Bolt Platform | Single | 6 / 12 / 18 | 8.2 | 16.2 | 27.9 |
| Ballista | Area | 48 / 96 / 144 | 83.3 | 225.3 | 388.3 |
| Multishot | Single | 48 / 96 / 144 | 87.3 | 150.9 | 260 |
| Bola Rig | Area | 22 / 44 / 66 | 38.5 | 61.7 | 106.3 |
| Siege Tank | Area | 48 / 96 / 144 | 175 | 391.3 | 674.2 |
| Ion Array | Single | 56 / 112 / 168 | 100 | 247 | 425.6 |
| Doomsday Silo | Area | 64 / 128 / 192 | 122.9 | 495.1 | 853.1 |
| Target Painter | Single | 32 / 64 / 96 | 0 | 0 | 0 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Bolt Platform | 1.2s | The one Tech chassis. Long-range bolts ignore 4 armor, deal +40% to the lead creep, and track fliers for +50%. Fit the weapon the wave calls for. 4 penetration · air ×1.5 · imbue 10g |
| Ballista | 1.6s | Enormous reach and a heavy bolt, reloaded slowly. Splinters into anything within a cell of the mark, and punches plate that Pierce cannot. Splash 1.2 cells at 40% · 6 penetration · fortified ×1.8 · heavy ×1.4 · imbue 48g |
| Multishot | 1.6s | Fires up to three full-power bolts per volley. With three targets available, total base damage reaches 288. 4 penetration · air ×1.4 · imbue 48g |
| Bola Rig | 1.6s | Every third shot roots up to three ground creeps for 1.25s. The root gives 0.75s protection after release. Bosses are slowed. Splash 1 cells at 25% · 2 penetration · imbue 22g |
| Siege Tank | 1.6s | Short-range anti-armor cannon with a wide ground blast. It cannot target air. Splash 1.8 cells at 50% · fortified ×2.1 · heavy ×1.6 · imbue 48g |
| Ion Array | 1.6s | Add 500 damage if the target still has more than 500 HP when hit. imbue 56g |
| Doomsday Silo | 1.6s | Slow reload, city-block splash. The widest blast in the arsenal. Splash 2.5 cells at 60% · imbue 64g |
| Target Painter | 1.6s | Maintains a continuous designation. Its 0.35s stat is nominal. Choose +6 penetration or +3% damage per different Tech weapon, capped at +15%. imbue 32g |

**Mechanics**

**One chassis, many weapons**\
The Bolt Platform is the Tech tower everything else is fitted onto. Inspect it to fit a weapon for the price difference, and swap later if the waves change (a swap costs the difference, never less than a quarter of the new weapon). You can also build any weapon outright from the menu.

**The platform**\
Its bolts ignore 4 armor, deal +40% to whichever creep is furthest along the route, and +50% to fliers.

**Target Painter**\
Tracks one enemy until it dies or leaves range. In Inspect choose Armor Analysis (+6 armor penetration for your Tech towers on that target) or Coordinated Fire (+3% Tech damage per different weapon, up to 15%). Other Tech towers can be set to shoot the marked creep first.

**Imbuing choices**\
Use one of the ten imbuings in the equipment section. A hit can add control or damage, while Lumen and Piercing change the tower's own reach. Open the imbuing table for costs and effect timings.

**Relay and reload**\
The painter relays up to 6 cells. Bola Rig targets up to three ground creeps every third shot. After the 1.25s root, the target resists another Bola for 0.75s. Ion Array's 500-point bonus requires more than 500 HP at impact.

[Compare all ten imbuings](#tech-and-ninja-imbuings)

**Placement tips**

- Bolt Platforms reach 13.5 cells. Build them deep in your maze, where one covers several stretches of path.
- Heavy and fortified waves · fit a Ballista (×1.8 against fortified) or a Siege Tank (×2.1, but it cannot hit air).
- Crowds and fliers · Multishot. Big fresh creeps · Ion Array.

##### A painter behind the turn

**West lane** · 19 towers · 1,080g · PDF p. 87

Place a Target Painter at D7. Use nearby guns to prioritize its marked target. The Siege Tank at G5 covers the short bend and the Ballista at F10 can reach across it.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Bolt Platform | 12 | A5, B5, D5, F5, E7, G7, H7, I7, J7, K7, L7, M7 |
| 2 | Ballista | 1 | F10 |
| 3 | Multishot | 1 | C5 |
| 4 | Bola Rig | 1 | E5 |
| 5 | Siege Tank | 1 | G5 |
| 6 | Ion Array | 1 | F7 |
| 7 | Doomsday Silo | 1 | H9 |
| 8 | Target Painter | 1 | D7 |

Use Armor Analysis when armor blunts the volley. Switch to Coordinated Fire for +3% per distinct weapon, up to +15%.

The painter deals no direct damage. Keep armed Tech towers in relay range before buying it.

**Playbook builds** · [Survival box maze](#survival-box-maze-build)

**Partners** · [Beam](#beam-and-tech) · [Chaos](#chaos-and-tech) · [Crystal](#crystal-and-tech) · [Dark](#dark-and-tech) · [Earth](#earth-and-tech) · [Electricity](#electricity-and-tech) · [Fire](#fire-and-tech) · [Gem](#gem-and-tech) · [Gravity](#gravity-and-tech) · [Ice](#ice-and-tech) · [Light](#light-and-tech) · [Metal](#metal-and-tech) · [Ninja](#ninja-and-tech) · [Poison](#poison-and-tech) · [Sports](#sports-and-tech) · [Stone](#stone-and-tech) · [Water](#tech-and-water) · [Wind](#tech-and-wind) · [Wood](#tech-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

#### Water towers

**Water Weaver** · Compendium pp. 88–91

Extend range with puddles and increase critical hits with Mist. Rainfall hits every enemy in its radius and can force flyers to walk.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#water-twice) · [A puddle between two banks](#a-puddle-between-two-banks)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Ripple | 5 | 8 | 1 | 3 | 48 | Partial air |
| 2 | Whirlpool | 15 | 14.5 | 1.2 | 3 | 60 | Partial air |
| 3 | Mist | 30 | 14 | 0.5 | 4 | 72 | Air and ground |
| 4 | Tidal | 60 | 70 | 1.4 | 4 | 84 | Partial air |
| 5 | Geyser | 120 | 120 | 2 | 4 | 96 | Partial air |
| 6 | Torrent | 250 | 200 | 1 | 5 | 108 | Partial air |
| 7 | Tsunami | 350 | 300 | 2.2 | 7 | 120 | Partial air |
| 8 | Rainfall | 500 | 24 | 0.3 | 9 | 132 | Air and ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Ripple | Single | 5 / 5 / 6 | 8 | 13.5 | 23.3 |
| Whirlpool | Single | 6 / 12 / 18 | 12.1 | 21.4 | 36.8 |
| Mist | Single | 12 / 24 / 36 | 28 | 41.9 | 72.1 |
| Tidal | Single | 24 / 48 / 72 | 50 | 92.3 | 159 |
| Geyser | Single | 48 / 96 / 144 | 60 | 124.8 | 215 |
| Torrent | Single | 100 / 200 / 300 | 200 | 338 | 582.4 |
| Tsunami | Single | 140 / 280 / 420 | 136.4 | 294.3 | 507.1 |
| Rainfall | Single | 200 / 400 / 600 | 80 | 113.4 | 195.3 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Ripple | 1.2s | Small water jet pierces up to two enemies. Air at three-quarter range, full range with Mist. |
| Whirlpool | 1.6s | Floods 12 cells · two orthogonal and one diagonal in each direction. Ground enemies slow 25%, Water towers in puddles gain +1 range and 10% attack rate. |
| Mist | 2s | Marks for 3s. Add 10 percentage points of crit chance, or 20 for Water. Water can hit marked air at full range. |
| Tidal | 2.4s | Straight wave slows ground enemies 20% for 2s, 15% chance to push back one cell. |
| Geyser | 2.8s | Line of eruptions creates puddles for 3s. Ground enemies can be lifted for 1s and splash on landing, puddles create orthogonal waves. |
| Torrent | 3.2s | High-pressure burst pierces five enemies, retaining 85% damage per pierce, 25% chance of 2.5x critical damage. 25% crit ×2.5 |
| Tsunami | 3.6s | Broad powerful wave, 40% chance to push ground enemies back 2.5 cells, leaves puddles for 3s. |
| Rainfall | 4s | Hits every ground and air enemy in range, successive Rainfall hits share +0.5% damage per stack, capped at +50%. Air grounds at 50 hits (25 with Mist) for 4s, 10s cooldown. 20% crit ×2 |

**Mechanics**

**Puddles**\
Whirlpool floods 12 cells around it. Ground creeps in a puddle are slowed 25%, and Water towers standing in one gain +1 range and 10% attack speed. Geyser and Tsunami leave puddles for 3s.

**Fliers**\
Ground-focused Water attacks reach flying units at 75% range. Mist restores full range.

**Mist**\
For 3s, your towers gain 10 percentage points of critical chance against misted targets, or 20 for Water. Marked flyers need half the normal Rainfall hits to land.

**Waves and pushes**\
Tidal slows ground creeps 20% for 2s and may push one back a cell. Tsunami may push back 2.5 cells. Geyser can lift ground creeps for 1s (lighter armor lifts more often). One creep can be pushed once every 3s.

**Rainfall**\
Hits every creep in range, air and ground, every 0.3s. Each Rainfall hit makes the next 0.5% stronger, up to +50%. A flier hit 50 times (25 under Mist) is grounded for 4s, with a 10s Rainfall cooldown starting on landing.

**Geyser launch odds**\
Unarmored 80%, light 65%, medium 45%, heavy 25%, fortified or siege 10%. A landing hits within 1 cell for 50%. Landing in a puddle adds a 40% wave extending 3 cells along each axis.

**Placement tips**

- Put Ripples inside a Whirlpool puddle to extend their reach.
- A Mist raises crits for your whole wall, whatever element it is.
- Water deals full damage to every armor class.

##### A puddle between two banks

**West lane** · 18 towers · 1,380g · PDF p. 91

Place Whirlpool at E5, Tidal at D5 and Torrent at F5. Mist at C5 and Geyser at E7 lie two cells away on the axes. Add Rainfall at F9.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Ripple | 11 | A5, B5, G5, D7, G7, H7, I7, J7, K7, L7, M7 |
| 2 | Whirlpool | 1 | E5 |
| 3 | Mist | 1 | C5 |
| 4 | Tidal | 1 | D5 |
| 5 | Geyser | 1 | E7 |
| 6 | Torrent | 1 | F5 |
| 7 | Tsunami | 1 | F7 |
| 8 | Rainfall | 1 | F9 |

The puddle reaches two steps along each axis and one diagonally. Water towers inside gain +1 range and +10% attack speed. Mist halves the Rainfall hits needed to ground a flier.

A target under Mist can be hit at full Water range. Its normal partial-air reach is three quarters.

**Playbook builds** · [Solo double spiral](#solo-double-spiral-build) · [2v2 double spiral right](#2v2-double-spiral-right-build) · [2v2 diagonals right](#2v2-diagonals-right-build) · [3v3 double spiral left](#3v3-double-spiral-left-build) · [3v3 diagonals right](#3v3-diagonals-right-build) · [Survival diagonals](#survival-diagonals-build)

**Partners** · [Beam](#beam-and-water) · [Chaos](#chaos-and-water) · [Crystal](#crystal-and-water) · [Dark](#dark-and-water) · [Earth](#earth-and-water) · [Electricity](#electricity-and-water) · [Fire](#fire-and-water) · [Gem](#gem-and-water) · [Gravity](#gravity-and-water) · [Ice](#ice-and-water) · [Light](#light-and-water) · [Metal](#metal-and-water) · [Ninja](#ninja-and-water) · [Poison](#poison-and-water) · [Sports](#sports-and-water) · [Stone](#stone-and-water) · [Tech](#tech-and-water) · [Wind](#water-and-wind) · [Wood](#water-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

#### Wind towers

**Wind Weaver** · Compendium pp. 92–95

Gusts fan out in the open. Beside an enclosed path they follow the route back toward incoming targets, hitting harder and slowing them more.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#wind-twice) · [A tunnel on row six](#a-tunnel-on-row-six)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Wind Needle | 10 | 10 | 0.95 | 5 | 48 | Air and ground |
| 2 | Gale | 50 | 60 | 1.1 | 4.5 | 60 | Air and ground |
| 3 | Razorwind | 100 | 153 | 1.15 | 5 | 72 | Air and ground |
| 4 | Vortex | 100 | 175 | 1.2 | 3.2 | 84 | Air and ground |
| 5 | Tempest | 285 | 400 | 0.9 | 5.5 | 96 | Air and ground |
| 6 | Tornado | 350 | 587 | 1.2 | 6 | 108 | Air and ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Wind Needle | Area | 5 / 8 / 12 | 10.5 | 17.6 | 30.3 |
| Gale | Area | 20 / 40 / 60 | 54.5 | 94.3 | 162.5 |
| Razorwind | Area | 40 / 80 / 120 | 133 | 232.6 | 400.8 |
| Vortex | Area | 40 / 80 / 120 | 145.8 | 257.8 | 444.3 |
| Tempest | Area | 114 / 228 / 342 | 444.4 | 733.8 | 1,264.4 |
| Tornado | Area | 140 / 280 / 420 | 489.2 | 864.8 | 1,490.2 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Wind Needle | 1.2s | Piercing gusts fan out behind the target. In a maze, they follow five path cells toward incoming enemies with +20% damage and +25% slow strength. air ×1.25 |
| Gale | 1.6s | Directional wind with a 15% chance to shove the primary ground target back along the lane. air ×1.25 |
| Razorwind | 1.6s | A piercing gust with a 15% chance to deal 1.75× damage. 15% crit ×1.75 · air ×1.25 |
| Vortex | 1.6s | Deals full damage close to the tower and half at its edge. Slow rises from 10% to 25% with distance. air ×1.25 |
| Tempest | 1.6s | Directional wind with +80% air damage, a stronger air slow, and more frequent air stuns. air ×1.8 |
| Tornado | 1.6s | A storm with a 3-cell radius contracts for 2 seconds. Its funnel accelerates inside a Wind Tunnel and lasts up to 2 seconds on open ground after exiting. Each hit has a 30% chance to launch ground enemies for 0.75s or ground fliers for 2s. |

**Mechanics**

**Gusts and slows**\
A gust slows its target 20% (others it passes 10%) for 1.2s, fliers are slowed 1.5× harder. Gusts fan out behind the target in the open.

**Wind tunnels**\
When a Wind tower touches the path by an edge where the path runs between walls (a corridor), its gust follows 5 path cells back toward incoming creeps, with +20% damage and a 25% stronger slow.

**Fliers**\
Direct gusts can stun flyers for 0.35s. The chance is 12% normally or 25% on Tempest. Tempest also multiplies damage against air by 1.8 and doubles the air slow instead of multiplying it by 1.5.

**Weapons**\
Wind Needle is the base. Change it into another Wind tower in Inspect for the price difference, or build one outright. Gale shoves its ground target back (15%, once every 3s per creep).

**Tornado**\
A 3-cell radius contracts over 2s. The funnel accelerates along a tunnel and lasts up to 2s in the open. It hits each target once and rolls 30% to launch a non-boss for 0.75s or ground a flier for 2s.

**Placement tips**

- Build Wind against narrow corridors of your maze to get tunnels.
- Against air waves, Wind is the first element to reach for.
- Wind is weak against heavy (red) armor.

##### A tunnel on row six

**West lane** · 18 towers · 1,055g · PDF p. 95

Close rows 5 and 7 around D6–G6. Wind Needles and Gale touch the corridor. Tornado at C8 charges near the exit.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Wind Needle | 12 | A5, C5, D5, F5, D7, G7, H7, I7, J7, K7, L7, M7 |
| 2 | Gale | 2 | B5, E7 |
| 3 | Razorwind | 1 | E5 |
| 4 | Vortex | 1 | G5 |
| 5 | Tempest | 1 | F7 |
| 6 | Tornado | 1 | C8 |

Gusts from a tower beside the corridor follow five path cells back toward arrivals. The tunnel gives 20% extra damage and a 25% stronger slow.

Check that a wall borders each side of the path. The tornado charges for 2s and can continue outside the tunnel for up to 2s.

**Playbook builds** · [2v2 spiral left](#2v2-spiral-left-build) · [2v2 double spiral left](#2v2-double-spiral-left-build) · [2v2 diagonals right](#2v2-diagonals-right-build) · [3v3 spiral center](#3v3-spiral-center-build) · [3v3 double spiral right](#3v3-double-spiral-right-build) · [Survival double spiral](#survival-double-spiral-build)

**Partners** · [Beam](#beam-and-wind) · [Chaos](#chaos-and-wind) · [Crystal](#crystal-and-wind) · [Dark](#dark-and-wind) · [Earth](#earth-and-wind) · [Electricity](#electricity-and-wind) · [Fire](#fire-and-wind) · [Gem](#gem-and-wind) · [Gravity](#gravity-and-wind) · [Ice](#ice-and-wind) · [Light](#light-and-wind) · [Metal](#metal-and-wind) · [Ninja](#ninja-and-wind) · [Poison](#poison-and-wind) · [Sports](#sports-and-wind) · [Stone](#stone-and-wind) · [Tech](#tech-and-wind) · [Water](#water-and-wind) · [Wood](#wind-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

#### Wood towers

**Grovekeeper** · Compendium pp. 96–101

Connect Wood towers to a Worldtree along edges or diagonals. Nutrients increase grove damage, and Flourish improves several attacks together.

[All builders](#builder-directory) · [Ranks](#tower-ranks-and-hit-costs) · [Pairings](#pairing-index) · [Double pick](#wood-twice) · [A diagonal grove](#a-diagonal-grove) · [Two groves on the switchback](#two-groves-on-the-switchback)

| Tier | Tower | Gold | Hit | Interval | Range | HP | Targets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Thorn Tree | 5 | 10 | 0.95 | 3 | 48 | Ground |
| 2 | Rootbinder | 25 | 55 | 1.6 | 4 | 60 | Ground |
| 3 | Seedspitter | 55 | 52 | 0.8 | 6 | 72 | Air and ground |
| 4 | Vineweaver | 90 | 90 | 1.4 | 6 | 84 | Air and ground |
| 5 | Blossom | 160 | 100 | 1.6 | 5 | 96 | Air and ground |
| 6 | Canopy | 270 | 160 | 2 | 6 | 108 | Air and ground |
| 7 | Worldtree | 500 | 260 | 2.5 | 8 | 120 | Air and ground |

| Tower | Rank hits | Gold for ranks 1 / 2 / 3 | DPS 0 | DPS 3 | DPS 50 |
| --- | --- | --- | --- | --- | --- |
| Thorn Tree | Single | 5 / 5 / 6 | 10.5 | 17.6 | 30.3 |
| Rootbinder | Single | 10 / 20 / 30 | 34.4 | 66.1 | 114 |
| Seedspitter | Single | 22 / 44 / 66 | 65 | 104.8 | 180.5 |
| Vineweaver | Single | 36 / 72 / 108 | 64.3 | 118.7 | 204.5 |
| Blossom | Single | 64 / 128 / 192 | 62.5 | 120.3 | 207.2 |
| Canopy | Single | 108 / 216 / 324 | 80 | 166.4 | 286.7 |
| Worldtree | Single | 200 / 400 / 600 | 104 | 236.6 | 407.7 |

| Tower | Build | Attack and effects |
| --- | --- | --- |
| Thorn Tree | 1.2s | A 3-cell burst hits for 100%, 75% and 50% by distance. The outward thorn continues for two more cells at 50% then 25%. |
| Rootbinder | 1.6s | Deal the listed damage over 3s and half again on release. An ineligible target takes a 40% hit instead. |
| Seedspitter | 2s | Seeds infect ground and air for 6s and spread at maturity or death. |
| Vineweaver | 2.4s | Links 4 mobs for 5s. Shares speed and 10% of each direct hit. |
| Blossom | 2.8s | Pollen boosts nearby towers and marks mobs for +10% Wood damage. Scatters leaves. |
| Canopy | 3.2s | 24 piercing leaves over 2s. Each can critically strike air or ground. |
| Worldtree | 3.6s | Connect Wood along edges or diagonals. Shared growth, root pulses and Flourish every 20s. |

**Mechanics**

**The grove**\
Wood towers of yours link when they touch by an edge or a corner. A grove is every Wood tower linked, directly or through others, to a Worldtree. Without a Worldtree there is no grove and no growth, however many Wood towers touch. Inspect a Wood tower to see whether it is connected.

**Nutrients**\
Each Worldtree yields 1 nutrient/s or 1.2 with pollen. A kill within 4 cells of a connected Rootbinder adds 5. Roots earn 1 per second held. A seed adds 2 when it sprouts after 2s, 3 when its host dies and 1 at the end of its final spread. Linking a creep by vine adds 1. A pollinated kill adds 1.

**Growth ranks**\
The total for growth rank r is 50 × r × (r + 1). The first five milestones are 100, 300, 600, 1,000 and 1,500. Every connected Wood tower gains 5% damage per rank.

**Flourish**\
Every 20s the grove enters Flourish for 5s. Thorn Trees burst twice, 0.2s apart, Rootbinder roots hit 1.5× harder and Vineweaver links six targets instead of four. Blossom gains 2 range and reaches 7 cells with pollen. Canopy fires 36 leaves instead of 24. Worldtree repeats its pulse at +0.5s and each seed advances 2s toward sprouting.

**Roots**\
Rootbinder holds a walker for up to 3s and damages it throughout. The root breaks at 10% max HP in direct damage or when its timer ends, then deals 50% extra. A released target resists rooting for 3s. Bosses resist roots. Worldtree pulses through connected Rootbinders, dealing 75% within 4 cells or 150% to rooted targets.

**Seedspitter seeds**\
Seedspitter deals 35% up front. Up to three seeds can drain a target for 10%, 15% and 25% of the hit per second in successive 2s stages. At 6s or death a seed spreads at half power to two targets within 3 cells. A mature seed sprouts for 8s.

**Vineweaver vines**\
Ties up to 4 creeps within 4 cells together for 5s, or 6s with pollen. They share 10% of every direct hit any of them takes, and rooting one stuns them for 0.5s.

**Blossom pollen**\
Blossom marks enemies with pollen for 3s, increasing Wood damage by 10%. Within 5 cells it gives other builders +5% attack speed, and Thorn Tree and Canopy +15%. Nearby seeds grow 25% faster, root breaks deal 20% more and vines last 1s longer.

**Leaf attacks**\
Blossom, Canopy and Worldtree send 8, 24 and 16 leaves over 2s in volleys of four. Each deals 8% damage, can pierce another enemy and has a 10% chance to double.

**Placement tips**

- Plan the grove around where your Worldtree will go · build cheap Thorn Trees and Rootbinders touching each other in a chain from that spot.
- Until the Worldtree is up, Wood towers fight alone. Save for it early, 500g.
- Rootbinders near the path are your best nutrient source · every kill within 4 cells feeds the grove.

##### A diagonal grove

**West lane** · 9 towers · 1,135g · PDF p. 100

Build from A4 through G10, touching at each corner. H11 Worldtree activates the chain. Add Canopy at I11 to share the grove's growth.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Thorn Tree | 2 | B5, D7 |
| 2 | Rootbinder | 2 | C6, F9 |
| 3 | Seedspitter | 1 | A4 |
| 4 | Vineweaver | 1 | E8 |
| 5 | Blossom | 1 | G10 |
| 6 | Canopy | 1 | I11 |
| 7 | Worldtree | 1 | H11 |

The diagonal leaves a walkable edge while every Wood tower links to the capstone. A Rootbinder at C6 covers the approach and another at F9 catches the next stretch.

Selling one middle link can split the grove. Reconnect the gap or put a Worldtree in each component.

##### Two groves on the switchback

**West lane** · 17 towers · 1,670g · PDF p. 101

Start with D6 Worldtree in the top row and E8 Worldtree in the lower row. The open path on row 7 separates the banks.

| Tier | Tower | Count | Cells |
| --- | --- | --- | --- |
| 1 | Thorn Tree | 9 | A6, F8, G8, H8, I8, J8, K8, L8, M8 |
| 2 | Rootbinder | 2 | G6, D8 |
| 3 | Seedspitter | 1 | B6 |
| 4 | Vineweaver | 1 | E6 |
| 5 | Blossom | 1 | C6 |
| 6 | Canopy | 1 | F6 |
| 7 | Worldtree | 2 | D6, E8 |

The upper and lower roots cover the same traffic. Each grove has its own capstone and can keep growing if the other bank loses a link.

Overlapping attack ranges do not join separate groves. Towers need edge or corner contact.

**Playbook builds** · [Solo diagonals](#solo-diagonals-build) · [2v2 diagonals left](#2v2-diagonals-left-build) · [3v3 box maze center](#3v3-box-maze-center-build) · [3v3 diagonals left](#3v3-diagonals-left-build) · [Survival diagonals](#survival-diagonals-build)

**Partners** · [Beam](#beam-and-wood) · [Chaos](#chaos-and-wood) · [Crystal](#crystal-and-wood) · [Dark](#dark-and-wood) · [Earth](#earth-and-wood) · [Electricity](#electricity-and-wood) · [Fire](#fire-and-wood) · [Gem](#gem-and-wood) · [Gravity](#gravity-and-wood) · [Ice](#ice-and-wood) · [Light](#light-and-wood) · [Metal](#metal-and-wood) · [Ninja](#ninja-and-wood) · [Poison](#poison-and-wood) · [Sports](#sports-and-wood) · [Stone](#stone-and-wood) · [Tech](#tech-and-wood) · [Water](#water-and-wood) · [Wind](#wind-and-wood)

[All builders](#builder-directory) · [Compendium contents](#rimewall-compendium)

### Pairing index

Either builder can be selected first. Choose a builder below and then a partner. Every pair has one entry with the reaction, both possible leads and four tower options. The first name in the index follows alphabetical order.

[How a pairing fires](#how-a-pairing-fires) · [Double picks](#preliminary-double-picks)

#### How a pairing fires

Every two different builders have a reaction. The four tower choices in each entry offer a control and a damage role for each possible lead.

**The timing test / Ice + Fire**\
Ice hits at 0.0s and leaves a mark. Fire lands at 0.8s, spends that mark and triggers Shatter. The same creep cannot trigger Shatter again before 1.8s. A fresh eligible mark is still required.

**Mark and trigger**\
Either element can start. A mark lasts 3s. A qualifying hit by the other element spends it. The 1s cooldown is per reaction and creep. Both Entropy pairs use the same reaction timer.

**Self-trigger**\
Standard synergy towers mark with both elements. Their own reaction scales effect power to 50%, with 2.5s limits per tower and per target. Independent partner marks can still trigger at normal strength.

**Control setup**\
A control tower sets up the target for +15% damage from your two builders for 2.5s. A pair-specific extra control effect uses the first eligible primary hit and a 1.5s tower cooldown.

**Damage follow-up**\
A damage tower gets +35% against slowed, stunned, frozen, rooted or stasis-affected targets. Its rally adds 10% for nearby towers of the two builders within 2.2 cells. The dedicated Water Polo attack has its own pass rules.

**Four choices**\
Each lead has a main tower and a specialist for the other role. The ring marks the partner. A diamond means control and a star means damage. A synergy tower takes 3.6s to build.

**Positioning**\
Overlap both attack ranges on the same turn. Put a control tower at the first contact and a damage tower where its rally reaches several firing positions. If the 3s mark expires, shorten the gap.

**[Beam](#beam-towers)** · [Chaos](#beam-and-chaos) · [Crystal](#beam-and-crystal) · [Dark](#beam-and-dark) · [Earth](#beam-and-earth) · [Electricity](#beam-and-electricity) · [Fire](#beam-and-fire) · [Gem](#beam-and-gem) · [Gravity](#beam-and-gravity) · [Ice](#beam-and-ice) · [Light](#beam-and-light) · [Metal](#beam-and-metal) · [Ninja](#beam-and-ninja) · [Poison](#beam-and-poison) · [Sports](#beam-and-sports) · [Stone](#beam-and-stone) · [Tech](#beam-and-tech) · [Water](#beam-and-water) · [Wind](#beam-and-wind) · [Wood](#beam-and-wood)

**[Chaos](#chaos-towers)** · [Beam](#beam-and-chaos) · [Crystal](#chaos-and-crystal) · [Dark](#chaos-and-dark) · [Earth](#chaos-and-earth) · [Electricity](#chaos-and-electricity) · [Fire](#chaos-and-fire) · [Gem](#chaos-and-gem) · [Gravity](#chaos-and-gravity) · [Ice](#chaos-and-ice) · [Light](#chaos-and-light) · [Metal](#chaos-and-metal) · [Ninja](#chaos-and-ninja) · [Poison](#chaos-and-poison) · [Sports](#chaos-and-sports) · [Stone](#chaos-and-stone) · [Tech](#chaos-and-tech) · [Water](#chaos-and-water) · [Wind](#chaos-and-wind) · [Wood](#chaos-and-wood)

**[Crystal](#crystal-towers)** · [Beam](#beam-and-crystal) · [Chaos](#chaos-and-crystal) · [Dark](#crystal-and-dark) · [Earth](#crystal-and-earth) · [Electricity](#crystal-and-electricity) · [Fire](#crystal-and-fire) · [Gem](#crystal-and-gem) · [Gravity](#crystal-and-gravity) · [Ice](#crystal-and-ice) · [Light](#crystal-and-light) · [Metal](#crystal-and-metal) · [Ninja](#crystal-and-ninja) · [Poison](#crystal-and-poison) · [Sports](#crystal-and-sports) · [Stone](#crystal-and-stone) · [Tech](#crystal-and-tech) · [Water](#crystal-and-water) · [Wind](#crystal-and-wind) · [Wood](#crystal-and-wood)

**[Dark](#dark-towers)** · [Beam](#beam-and-dark) · [Chaos](#chaos-and-dark) · [Crystal](#crystal-and-dark) · [Earth](#dark-and-earth) · [Electricity](#dark-and-electricity) · [Fire](#dark-and-fire) · [Gem](#dark-and-gem) · [Gravity](#dark-and-gravity) · [Ice](#dark-and-ice) · [Light](#dark-and-light) · [Metal](#dark-and-metal) · [Ninja](#dark-and-ninja) · [Poison](#dark-and-poison) · [Sports](#dark-and-sports) · [Stone](#dark-and-stone) · [Tech](#dark-and-tech) · [Water](#dark-and-water) · [Wind](#dark-and-wind) · [Wood](#dark-and-wood)

**[Earth](#earth-towers)** · [Beam](#beam-and-earth) · [Chaos](#chaos-and-earth) · [Crystal](#crystal-and-earth) · [Dark](#dark-and-earth) · [Electricity](#earth-and-electricity) · [Fire](#earth-and-fire) · [Gem](#earth-and-gem) · [Gravity](#earth-and-gravity) · [Ice](#earth-and-ice) · [Light](#earth-and-light) · [Metal](#earth-and-metal) · [Ninja](#earth-and-ninja) · [Poison](#earth-and-poison) · [Sports](#earth-and-sports) · [Stone](#earth-and-stone) · [Tech](#earth-and-tech) · [Water](#earth-and-water) · [Wind](#earth-and-wind) · [Wood](#earth-and-wood)

**[Electricity](#electricity-towers)** · [Beam](#beam-and-electricity) · [Chaos](#chaos-and-electricity) · [Crystal](#crystal-and-electricity) · [Dark](#dark-and-electricity) · [Earth](#earth-and-electricity) · [Fire](#electricity-and-fire) · [Gem](#electricity-and-gem) · [Gravity](#electricity-and-gravity) · [Ice](#electricity-and-ice) · [Light](#electricity-and-light) · [Metal](#electricity-and-metal) · [Ninja](#electricity-and-ninja) · [Poison](#electricity-and-poison) · [Sports](#electricity-and-sports) · [Stone](#electricity-and-stone) · [Tech](#electricity-and-tech) · [Water](#electricity-and-water) · [Wind](#electricity-and-wind) · [Wood](#electricity-and-wood)

**[Fire](#fire-towers)** · [Beam](#beam-and-fire) · [Chaos](#chaos-and-fire) · [Crystal](#crystal-and-fire) · [Dark](#dark-and-fire) · [Earth](#earth-and-fire) · [Electricity](#electricity-and-fire) · [Gem](#fire-and-gem) · [Gravity](#fire-and-gravity) · [Ice](#fire-and-ice) · [Light](#fire-and-light) · [Metal](#fire-and-metal) · [Ninja](#fire-and-ninja) · [Poison](#fire-and-poison) · [Sports](#fire-and-sports) · [Stone](#fire-and-stone) · [Tech](#fire-and-tech) · [Water](#fire-and-water) · [Wind](#fire-and-wind) · [Wood](#fire-and-wood)

**[Gem](#gem-towers)** · [Beam](#beam-and-gem) · [Chaos](#chaos-and-gem) · [Crystal](#crystal-and-gem) · [Dark](#dark-and-gem) · [Earth](#earth-and-gem) · [Electricity](#electricity-and-gem) · [Fire](#fire-and-gem) · [Gravity](#gem-and-gravity) · [Ice](#gem-and-ice) · [Light](#gem-and-light) · [Metal](#gem-and-metal) · [Ninja](#gem-and-ninja) · [Poison](#gem-and-poison) · [Sports](#gem-and-sports) · [Stone](#gem-and-stone) · [Tech](#gem-and-tech) · [Water](#gem-and-water) · [Wind](#gem-and-wind) · [Wood](#gem-and-wood)

**[Gravity](#gravity-towers)** · [Beam](#beam-and-gravity) · [Chaos](#chaos-and-gravity) · [Crystal](#crystal-and-gravity) · [Dark](#dark-and-gravity) · [Earth](#earth-and-gravity) · [Electricity](#electricity-and-gravity) · [Fire](#fire-and-gravity) · [Gem](#gem-and-gravity) · [Ice](#gravity-and-ice) · [Light](#gravity-and-light) · [Metal](#gravity-and-metal) · [Ninja](#gravity-and-ninja) · [Poison](#gravity-and-poison) · [Sports](#gravity-and-sports) · [Stone](#gravity-and-stone) · [Tech](#gravity-and-tech) · [Water](#gravity-and-water) · [Wind](#gravity-and-wind) · [Wood](#gravity-and-wood)

**[Ice](#ice-towers)** · [Beam](#beam-and-ice) · [Chaos](#chaos-and-ice) · [Crystal](#crystal-and-ice) · [Dark](#dark-and-ice) · [Earth](#earth-and-ice) · [Electricity](#electricity-and-ice) · [Fire](#fire-and-ice) · [Gem](#gem-and-ice) · [Gravity](#gravity-and-ice) · [Light](#ice-and-light) · [Metal](#ice-and-metal) · [Ninja](#ice-and-ninja) · [Poison](#ice-and-poison) · [Sports](#ice-and-sports) · [Stone](#ice-and-stone) · [Tech](#ice-and-tech) · [Water](#ice-and-water) · [Wind](#ice-and-wind) · [Wood](#ice-and-wood)

**[Light](#light-towers)** · [Beam](#beam-and-light) · [Chaos](#chaos-and-light) · [Crystal](#crystal-and-light) · [Dark](#dark-and-light) · [Earth](#earth-and-light) · [Electricity](#electricity-and-light) · [Fire](#fire-and-light) · [Gem](#gem-and-light) · [Gravity](#gravity-and-light) · [Ice](#ice-and-light) · [Metal](#light-and-metal) · [Ninja](#light-and-ninja) · [Poison](#light-and-poison) · [Sports](#light-and-sports) · [Stone](#light-and-stone) · [Tech](#light-and-tech) · [Water](#light-and-water) · [Wind](#light-and-wind) · [Wood](#light-and-wood)

**[Metal](#metal-towers)** · [Beam](#beam-and-metal) · [Chaos](#chaos-and-metal) · [Crystal](#crystal-and-metal) · [Dark](#dark-and-metal) · [Earth](#earth-and-metal) · [Electricity](#electricity-and-metal) · [Fire](#fire-and-metal) · [Gem](#gem-and-metal) · [Gravity](#gravity-and-metal) · [Ice](#ice-and-metal) · [Light](#light-and-metal) · [Ninja](#metal-and-ninja) · [Poison](#metal-and-poison) · [Sports](#metal-and-sports) · [Stone](#metal-and-stone) · [Tech](#metal-and-tech) · [Water](#metal-and-water) · [Wind](#metal-and-wind) · [Wood](#metal-and-wood)

**[Ninja](#ninja-towers)** · [Beam](#beam-and-ninja) · [Chaos](#chaos-and-ninja) · [Crystal](#crystal-and-ninja) · [Dark](#dark-and-ninja) · [Earth](#earth-and-ninja) · [Electricity](#electricity-and-ninja) · [Fire](#fire-and-ninja) · [Gem](#gem-and-ninja) · [Gravity](#gravity-and-ninja) · [Ice](#ice-and-ninja) · [Light](#light-and-ninja) · [Metal](#metal-and-ninja) · [Poison](#ninja-and-poison) · [Sports](#ninja-and-sports) · [Stone](#ninja-and-stone) · [Tech](#ninja-and-tech) · [Water](#ninja-and-water) · [Wind](#ninja-and-wind) · [Wood](#ninja-and-wood)

**[Poison](#poison-towers)** · [Beam](#beam-and-poison) · [Chaos](#chaos-and-poison) · [Crystal](#crystal-and-poison) · [Dark](#dark-and-poison) · [Earth](#earth-and-poison) · [Electricity](#electricity-and-poison) · [Fire](#fire-and-poison) · [Gem](#gem-and-poison) · [Gravity](#gravity-and-poison) · [Ice](#ice-and-poison) · [Light](#light-and-poison) · [Metal](#metal-and-poison) · [Ninja](#ninja-and-poison) · [Sports](#poison-and-sports) · [Stone](#poison-and-stone) · [Tech](#poison-and-tech) · [Water](#poison-and-water) · [Wind](#poison-and-wind) · [Wood](#poison-and-wood)

**[Sports](#sports-towers)** · [Beam](#beam-and-sports) · [Chaos](#chaos-and-sports) · [Crystal](#crystal-and-sports) · [Dark](#dark-and-sports) · [Earth](#earth-and-sports) · [Electricity](#electricity-and-sports) · [Fire](#fire-and-sports) · [Gem](#gem-and-sports) · [Gravity](#gravity-and-sports) · [Ice](#ice-and-sports) · [Light](#light-and-sports) · [Metal](#metal-and-sports) · [Ninja](#ninja-and-sports) · [Poison](#poison-and-sports) · [Stone](#sports-and-stone) · [Tech](#sports-and-tech) · [Water](#sports-and-water) · [Wind](#sports-and-wind) · [Wood](#sports-and-wood)

**[Stone](#stone-towers)** · [Beam](#beam-and-stone) · [Chaos](#chaos-and-stone) · [Crystal](#crystal-and-stone) · [Dark](#dark-and-stone) · [Earth](#earth-and-stone) · [Electricity](#electricity-and-stone) · [Fire](#fire-and-stone) · [Gem](#gem-and-stone) · [Gravity](#gravity-and-stone) · [Ice](#ice-and-stone) · [Light](#light-and-stone) · [Metal](#metal-and-stone) · [Ninja](#ninja-and-stone) · [Poison](#poison-and-stone) · [Sports](#sports-and-stone) · [Tech](#stone-and-tech) · [Water](#stone-and-water) · [Wind](#stone-and-wind) · [Wood](#stone-and-wood)

**[Tech](#tech-towers)** · [Beam](#beam-and-tech) · [Chaos](#chaos-and-tech) · [Crystal](#crystal-and-tech) · [Dark](#dark-and-tech) · [Earth](#earth-and-tech) · [Electricity](#electricity-and-tech) · [Fire](#fire-and-tech) · [Gem](#gem-and-tech) · [Gravity](#gravity-and-tech) · [Ice](#ice-and-tech) · [Light](#light-and-tech) · [Metal](#metal-and-tech) · [Ninja](#ninja-and-tech) · [Poison](#poison-and-tech) · [Sports](#sports-and-tech) · [Stone](#stone-and-tech) · [Water](#tech-and-water) · [Wind](#tech-and-wind) · [Wood](#tech-and-wood)

**[Water](#water-towers)** · [Beam](#beam-and-water) · [Chaos](#chaos-and-water) · [Crystal](#crystal-and-water) · [Dark](#dark-and-water) · [Earth](#earth-and-water) · [Electricity](#electricity-and-water) · [Fire](#fire-and-water) · [Gem](#gem-and-water) · [Gravity](#gravity-and-water) · [Ice](#ice-and-water) · [Light](#light-and-water) · [Metal](#metal-and-water) · [Ninja](#ninja-and-water) · [Poison](#poison-and-water) · [Sports](#sports-and-water) · [Stone](#stone-and-water) · [Tech](#tech-and-water) · [Wind](#water-and-wind) · [Wood](#water-and-wood)

**[Wind](#wind-towers)** · [Beam](#beam-and-wind) · [Chaos](#chaos-and-wind) · [Crystal](#crystal-and-wind) · [Dark](#dark-and-wind) · [Earth](#earth-and-wind) · [Electricity](#electricity-and-wind) · [Fire](#fire-and-wind) · [Gem](#gem-and-wind) · [Gravity](#gravity-and-wind) · [Ice](#ice-and-wind) · [Light](#light-and-wind) · [Metal](#metal-and-wind) · [Ninja](#ninja-and-wind) · [Poison](#poison-and-wind) · [Sports](#sports-and-wind) · [Stone](#stone-and-wind) · [Tech](#tech-and-wind) · [Water](#water-and-wind) · [Wood](#wind-and-wood)

**[Wood](#wood-towers)** · [Beam](#beam-and-wood) · [Chaos](#chaos-and-wood) · [Crystal](#crystal-and-wood) · [Dark](#dark-and-wood) · [Earth](#earth-and-wood) · [Electricity](#electricity-and-wood) · [Fire](#fire-and-wood) · [Gem](#gem-and-wood) · [Gravity](#gravity-and-wood) · [Ice](#ice-and-wood) · [Light](#light-and-wood) · [Metal](#metal-and-wood) · [Ninja](#ninja-and-wood) · [Poison](#poison-and-wood) · [Sports](#sports-and-wood) · [Stone](#stone-and-wood) · [Tech](#tech-and-wood) · [Water](#water-and-wood) · [Wind](#wind-and-wood)

### Preliminary double picks

**Design proposals only.** These describe choosing the same builder twice. Damage, cooldowns, prices and unlock rules are open.

#### Beam twice

**Convergence** · When two beams stay on the same enemy, focus their intersection into a damaging point that pierces the line behind it.

Cross two sightlines on a straight. Break focus when either beam retargets.

#### Chaos twice

**Reality Fracture** · A target struck by a shard, a channel and a pulse opens a small rift. The rift repeats part of the last pulse.

Overlap all three attacks. Rift damage cannot open another rift.

#### Crystal twice

**Crystal Ascension** · A full four-crystal formation charges a prismatic burst. Its selected bonus determines whether it hits harder, faster or farther.

Keep a complete square. Rebuilding the formation clears stored charge.

#### Dark twice

**Soul Harvest** · A kill below half health stores a soul. The next Grave Bell spends its souls to strengthen its finishing blast.

Stack finishers near the exit. Cap the reserve so a swarm cannot erase a boss.

#### Earth twice

**Tectonic Shift** · When cracks trigger an earthquake, let the aftershock run through other connected fissures and strike grounded targets.

Cross at E8. Spend each crack once and preserve the cell cooldown.

#### Electricity twice

**Overcharge** · When a chain uses its last hop, return a charge to the firing tower. At full charge the next bolt discharges into the pack.

Build for full chains. A discharge cannot charge itself.

#### Fire twice

**Inferno** · Let a third-hit eruption leave burning ground. A second eruption in the same patch spreads ignition to the next cluster.

Place two rapid attackers on one bend. Limit spread to one jump per patch.

#### Gem twice

**Perfect Cut** · A gem touching both other colors charges a combined attack that splashes, slows and can critically hit.

Put the trigger gem between two different neighbors. Only direct edge contacts count.

#### Gravity twice

**Black Hole** · Let repeated impulses form a short-lived singularity. It pulls eligible targets inward, then collapses for area damage.

Center the pull between turns. Keep boss resistance and displacement immunity.

#### Ice twice

**Permafrost** · Let a thawed target leave a patch of ice. The next pack slows on it and starts building frost as it crosses.

Freeze at the entrance. Keep the 3.5s immunity starting at the freeze trigger.

#### Light twice

**Divine Judgment** · A first hit against a fresh enemy leaves a seal. A second Light tower consumes it for a piercing flash.

Use two entrance angles. Allow one opening seal per target.

#### Metal twice

**Master Alloy** · Feed recovered fragments into a common reserve. A full recipe can infuse the next ricochet with its two metal effects.

Build a Forge hub. Spend both ingredients once and prevent hit-to-hit duplication.

#### Ninja twice

**Shadow Legion** · After several different masters hit one target, a shadow repeats the last weapon strike at reduced strength.

Overlap three disciplines at a bend. Echoes cannot copy echoes or earn rank hits.

#### Poison twice

**Pandemic** · On a poisoned kill, release part of the remaining venom as a cloud. Nearby survivors carry it into the next group.

Stagger the exit damage. Limit each original pool to one transfer.

#### Sports twice

**Championship** · At maximum hot streak, a clean multi-target play shares momentum with neighboring Sports towers.

Place a bowler behind a fast pitcher. An assisted streak cannot pass the bonus again.

#### Stone twice

**Crushing Dominion** · On Structural Collapse, transfer a portion of spent compression to adjacent packed enemies.

Face Monoliths across a lane. A transfer can prime another collapse but cannot trigger it.

#### Tech twice

**Advanced Warfare** · A Target Painter that holds a lock calls a coordinated volley from nearby weapons. Each weapon contributes its own shot.

Place varied weapons within relay range. The volley spends the lock before reacquisition.

#### Water twice

**Ocean Dominion** · Send part of a wave through connected puddles. A downstream puddle releases a smaller splash and applies Mist.

Bridge two turns with Whirlpool. Permit one relay per puddle per wave.

#### Wind twice

**Hurricane** · Let a gust gain momentum for each corridor cell traveled. At full momentum it sweeps the remaining tunnel.

Build a long enclosed lane. Lose momentum where the tunnel opens.

#### Wood twice

**Ancient Forest** · Let two thriving groves share surplus nutrients. A growth milestone launches a coordinated leaf barrage.

Extend diagonal links to two Worldtrees. Give the grove one shared barrage timer.

[All pairs](#pairing-index) · [Compendium contents](#rimewall-compendium)

### Economy and progression

#### Income and payback

An ordinary send places a group in each lane. The income increase is credited once per purchase. Each eligible kill pays the defender separately.

| Mode | First purse | Income clock | Neutral waves | Gold source |
| --- | --- | --- | --- | --- |
| Waves vs rival | 44g | 10s | 30s | 35g + income |
| Classic Wars | 44g | 15s | None | 35g + income |
| Roster Wars | 44g | 10s | 30s | Base + ranks + sends |
| Survival · Standard | 272g | 10s lumber | 30s | Kills + wave pay |

**Return per tick**\
Divide income gained by purchase price in the same currency. A Miner costs 20g and adds 5g, so it returns 25% per tick and repays in four ticks. Its ten-tick net gain is 30g, a 150% net return on cost.

**Time to recover**\
Round price ÷ gain up to a whole payout. These times assume purchase just after a payout. Four ticks take up to 40s in Waves or Roster Wars and 60s in Classic. A purchase just before a payout can recover almost one cycle sooner.

**Lumber economy**\
Fractional lumber carries forward. A 2L Wallbreaker adds 0.60L per tick. After four ticks it has paid 2L and banked 0.40L. A lumber purchase costs at least 500g or two gold payouts, rounded up to two significant digits.

**Shrine or builder**\
Start with 2 lumber. Each Shrine level through 5 costs 1L. In a normal two-builder match the second license costs 2L. A forced two-element lobby grants it free. Check the lobby rule before spending.

**Scope of ROI**\
Unit cards use ordinary sends and exclude enemy bounties, leak value, upgrade costs and the cost of unlocking a Shrine. A roster recruit uses the separate rules under roster rules. Survival pays no passive gold.

#### Roster Wars

A recruited unit automatically deploys once down each lane every 10s. The recruit costs its listed price and adds 0.125 lumber per tick while its slot stays occupied.

| Slot | Unlock gold | Unlock lumber | Total L / tick if full |
| --- | --- | --- | --- |
| 1 | 0 | 0 | 0.125 |
| 2 | 1,000,000 | 10 | 0.25 |
| 3 | 2,500,000 | 20 | 0.375 |
| 4 | 6,250,000 | 40 | 0.5 |
| 5 | 15,625,000 | 80 | 0.625 |

Recruiting pays no ordinary send income. Each purchased roster rank adds gold per tick equal to 11% of its lumber cost valued at purchase, rounded to the nearest gold. A 1L rank at 500g per lumber therefore adds 55g each tick. Selling a recruit refunds half its spend and releases the slot.

**Roster upgrades / price for rank r = round up base × 1.25^(r - 1)**

| Attribute | Base L | Rank 1 effect |
| --- | --- | --- |
| Health | 1 | +15% base HP |
| Armor | 1 | +2 armor |
| Movement speed | 1 | +9% speed |
| Slow resistance | 1 | 22.5% weaker movement slows |
| Shield | 2 | +15% of max HP as shield |
| Health regeneration | 2 | +0.96% max HP per second |
| Shield regeneration | 2 | 15% shield per second after 4s without damage |
| Healing aura | 3 | 0.75% allied max HP per second within 3 tiles |
| Shield aura | 3 | 10% of each ally’s max HP as shield within 3 tiles, once per mob |
| Split on death | 4 | 1 child shares the parent’s max HP |

Health and armor add 15% and 2 points per rank. Shield regeneration requires Shield. Split adds children through rank 4, then raises shared health by 25 points of parent HP per rank. Ranks are uncapped. The recurring roster deployment creates one body per slot on each lane. Ordinary Hornet Flight sends five per lane.

#### Roster rank effects

The percentage shown is the total bonus at that rank. Auras reach 3 cells. A mob can receive one aura shield. Each source must be on the same half.

| Upgrade | At rank r | R1 | R5 | R10 |
| --- | --- | --- | --- | --- |
| Health | +15% × r | 15% | 75% | 150% |
| Armor | +2 × r | 2 | 10 | 20 |
| Speed | 90% × (1 − 0.9^r) | 9% | 36.86% | 58.62% |
| Slow resistance | 90% × (1 − 0.75^r) | 22.5% | 68.64% | 84.93% |
| Shield | 15% + 5% × (r − 1) | 15% | 35% | 60% |
| HP regen / s | 8% × (1 − 0.88^r) | 0.96% | 3.78% | 5.77% |
| Shield regen / s | 15% + 2% × (r − 1) | 15% | 23% | 33% |
| Healing aura / s | 5% × (1 − 0.85^r) | 0.75% | 2.78% | 4.02% |
| Shield aura | 10% + 3% × (r − 1) | 10% | 22% | 37% |
| Split · children | Up to four | 1 | 4 | 4 |

**Regeneration**\
Personal shield regeneration begins after 4s without damage and caps at 100% per second. A shield aura grants health-based shielding once to each eligible ally. Native HP regeneration and roster regeneration can combine.

**Payback example**\
A 2L-base rank at rank 5 costs ceil(2 × 1.25^4) = 5L. With lumber priced at 500g, the locked gain is 275g per tick. Ten ticks return 2,750g on a 2,500g equivalent investment.

**Recruit vs send**\
The same unit can fill two economic roles. A 20g Miner send adds 5g each tick. A Miner in a roster slot produces 0.125L per tick, deploys every cycle and adds gold income only through upgrades.

#### Global send upgrades

The price for rank r is its base lumber cost × 1.18 raised to (r - 1), rounded up. The effect applies to future attackers, including deployed roster units.

| Upgrade | Base L | Rank 1 | Rank 5 | Rank 10 |
| --- | --- | --- | --- | --- |
| Vigor | 1 | +25% HP | +125% HP | +250% HP |
| Plating | 1 | +2 armour | +10 armour | +20 armour |
| Haste | 2 | +7% speed | +28% speed | +43% speed |
| Warding | 2 | shield worth 8% of HP | shield worth 40% of HP | shield worth 80% of HP |
| Resolve | 3 | 12% weaker slows | 45% weaker slows | 64% weaker slows |

**Persistent bonuses**\
Vigor adds 25% HP per rank. Plating adds 2 armor per rank. Warding adds a shield worth 8% of HP per rank. Haste approaches 60% speed and Resolve approaches 80% slow resistance. The rank table shows rounded values.

**Order of operations**\
A normal send's base HP is multiplied by 1.35 and the board factor. Use the profile's field HP before global upgrades. The armor column already includes the +2 spawn bonus. A send with a juggernaut label keeps its tuned base stats.

**Support timing**\
Auras affect other allies within 3 cells on the same half. The strongest active haste, armor, shield and healing values are selected separately. Armor and haste linger for 0.3s. A shield aura can apply once per mob.

**Siege timing**\
An attacker winds up for 0.4s, then swings every 0.5s for 12 × break power before defenses. Mist cuts swing damage by 15% and rate by 20%. Bulwark Chill can slow swings further.

#### Neutral waves and rewards

Neutral waves cost the defender nothing to summon. Their returns are kill bounties and mode-specific wave payouts. Purchase ROI does not apply.

**Arrival**\
Wave 1 begins after 30s of build time. New waves follow at 30s intervals. Each normal batch rounds the listed count × 1.3 to a whole number and alternates west and east, starting west. Pairs arrive 0.45s apart or 0.26s for swarms.

**Normal board**\
Neutral HP is base × 2 × 1.04 for each wave after 13 × the board factor of 1.45028. Ordinary armor gains 2. Juggernauts also receive 2.4× HP, +4 armor, fortified class and 60% speed. Bosses skip the ×2, ramp and +2 armor.

**Survival pay**\
The next wave start pays (80 + 10 × wave) × difficulty pay × board adjustment. A clean defense earns 25% extra. On the 61-column board the adjustment is (61/41)^1.5 and neutral HP gains an additional 10%.

| Difficulty | HP factor | Added armor | Wave pay |
| --- | --- | --- | --- |
| Relaxed | 0.90× | 0 | 110% |
| Standard | 1.25× | +1 | 100% |
| Hard | 1.60× | +3 | 90% |
| Brutal | 2.10× | +5 | 80% |

**After wave 25**\
The roster repeats in order. Ordinary waves scale to at least the late-wave batch strength, then gain 8% compounded for each wave past 25. Bounty before spawn adjustments gains 3g per loop, or 50g for the returning boss.

**Overtime**\
Timed solo rival matches enter overtime in their final three minutes. Spawn HP increases linearly by an additional 25% per minute, and leaks cost double. The listed baseline excludes overtime.

### Neutral wave index

The normal board determines HP, count and bounty. Clear gold assumes every enemy in a batch dies. The last column is perfect wave pay on Standard Survival. Neutral waves have no purchase price or purchase ROI.

| Wave | Enemy | HP | Count | Kill | Full clear | Survival perfect |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | [Pathfinder](#wave-01-pathfinder) | 55 | 10 | 2g | 20g | 204g |
| 2 | [Sapper](#wave-02-sapper) | 174 | 10 | 2g | 20g | 227g |
| 3 | [Duskstalker](#wave-03-duskstalker) | 328 | 10 | 2g | 20g | 250g |
| 4 | [Marauder](#wave-04-marauder) | 464 | 10 | 2g | 20g | 272g |
| 5 | [Drake Whelp](#wave-05-drake-whelp) | 319 | 10 | 4g | 40g | 295g |
| 6 | [Prowler](#wave-06-prowler) | 769 | 10 | 4g | 40g | 318g |
| 7 | [Sapper Swarm](#wave-07-sapper-swarm) | 264 | 26 | 2g | 52g | 340g |
| 8 | [Tideskimmer](#wave-08-tideskimmer) | 943 | 10 | 4g | 40g | 363g |
| 9 | [Rimeborn Brute](#wave-09-rimeborn-brute) | 1,088 | 10 | 4g | 40g | 386g |
| 10 | [Fang Outrider](#wave-10-fang-outrider) | 1,160 | 10 | 4g | 40g | 408g |
| 11 | [Mossback Regenerator](#wave-11-mossback-regenerator) | 1,247 | 9 | 5g | 45g | 431g |
| 12 | [Skimmer Craft](#wave-12-skimmer-craft) | 1,305 | 10 | 4g | 40g | 454g |
| 13 | [Scrap Walker](#wave-13-scrap-walker) | 1,813 | 10 | 4g | 40g | 476g |
| 14 | [Glacier Basilisk](#wave-14-glacier-basilisk) | 2,359 | 10 | 4g | 40g | 499g |
| 15 | [Imp Familiar](#wave-15-imp-familiar) | 2,824 | 10 | 4g | 40g | 522g |
| 16 | [Aegis Runner](#wave-16-aegis-runner) | 2,349 | 10 | 6g | 60g | 544g |
| 17 | [Elder Drake](#wave-17-elder-drake) | 2,799 | 10 | 6g | 60g | 567g |
| 18 | [Shardhide Golem](#wave-18-shardhide-golem) | 4,852 | 10 | 6g | 60g | 590g |
| 19 | [Undying Shade](#wave-19-undying-shade) | 4,771 | 10 | 7g | 70g | 612g |
| 20 | [Siege Hauler](#wave-20-siege-hauler) | 5,821 | 10 | 7g | 70g | 635g |
| 21 | [Grove Warden](#wave-21-grove-warden) | 5,557 | 8 | 10g | 80g | 658g |
| 22 | [Risen Husk](#wave-22-risen-husk) | 8,773 | 10 | 7g | 70g | 681g |
| 23 | [Idol Bearer](#wave-23-idol-bearer) | 10,734 | 10 | 10g | 100g | 703g |
| 24 | [Bulwark Juggernaut](#wave-24-bulwark-juggernaut) | 23,577 | 7 | 35g | 245g | 726g |
| 25 | [The Frost Tyrant](#wave-25-the-frost-tyrant) | 65,262 | 1 | 150g | 150g | 749g |

#### Wave 01 Pathfinder

**Ground · Standard** · PDF p. 305

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 19 | 55 | 0 → 2 | Unarmored | 1.6 | 1 | 10 per batch |

**Weak to Fire + Beam + Ninja.** Follows the open route. At full speed it takes 6.2s to cover ten straight cells. Use the listed class weakness at the first turn.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 2 | 20g | 550 | 10 |

**Standard Survival** · 138 HP · 3 armor · 163g wave pay · 204g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 02 Sapper

**Ground · Standard** · PDF p. 305

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 60 | 174 | 0 → 2 | Light | 1.8 | 1 | 10 per batch |

**Weak to Wind + Electricity.** The wave version is a normal ground creep. The purchased Sapper is a lumber-funded tower attacker.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 2 | 20g | 1,740 | 10 |

**Standard Survival** · 434 HP · 3 armor · 181g wave pay · 227g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 03 Duskstalker

**Ground · Standard** · PDF p. 306

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 113 | 328 | 2 → 4 | Light | 2 | 1 | 10 per batch |

**Weak to Wind + Electricity.** Follows the open route. At full speed it takes 5s to cover ten straight cells. Use the listed class weakness at the first turn.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 2 | 20g | 3,280 | 10 |

**Standard Survival** · 818 HP · 5 armor · 200g wave pay · 250g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 04 Marauder

**Ground · Standard** · PDF p. 306

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 160 | 464 | 3 → 5 | Medium | 1.9 | 1 | 10 per batch |

**Weak to Tech + Poison + Sports.** Follows the open route. At full speed it takes 5.3s to cover ten straight cells. Use the listed class weakness at the first turn.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 2 | 20g | 4,640 | 10 |

**Standard Survival** · 1,158 HP · 6 armor · 218g wave pay · 272g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 05 Drake Whelp

**Air · Flyer** · PDF p. 307

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 110 | 319 | 0 → 2 | Light | 2.2 | 1 | 10 per batch |

**Weak to Wind + Electricity.** Flies across the maze. Cover its direct flight line with air-capable attacks or ground it with Sandstorm or Rainfall.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 4 | 40g | 3,190 | 10 |

**Standard Survival** · 796 HP · 3 armor · 236g wave pay · 295g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 06 Prowler

**Ground · Runner** · PDF p. 307

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 265 | 769 | 3 → 5 | Light | 2.2 | 1 | 10 per batch |

**Weak to Wind + Electricity.** At full speed this runner covers ten open cells in 4.5s. Place a slow before the first long firing lane.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 4 | 40g | 7,690 | 10 |

**Standard Survival** · 1,918 HP · 6 armor · 254g wave pay · 318g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 07 Sapper Swarm

**Ground · Swarm** · PDF p. 308

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 91 | 264 | 1 → 3 | Unarmored | 2.1 | 1 | 26 per batch |

**Weak to Fire + Beam + Ninja.** Paired arrivals are 0.26s apart. Splash attacks and chains can hit several bodies in the same firing window.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 13 / 13 | 2 | 52g | 6,864 | 26 |

**Standard Survival** · 659 HP · 4 armor · 272g wave pay · 340g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 08 Tideskimmer

**Ground · Runner** · PDF p. 308

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 325 | 943 | 4 → 6 | Medium | 2.2 | 1 | 10 per batch |

**Weak to Tech + Poison + Sports.** At full speed this runner covers ten open cells in 4.5s. Place a slow before the first long firing lane.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 4 | 40g | 9,430 | 10 |

**Standard Survival** · 2,352 HP · 7 armor · 290g wave pay · 363g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 09 Rimeborn Brute

**Ground · Standard** · PDF p. 309

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 375 | 1,088 | 5 → 7 | Medium | 2.3 | 1 | 10 per batch |

**Weak to Tech + Poison + Sports.** Follows the open route. At full speed it takes 4.3s to cover ten straight cells. Use the listed class weakness at the first turn.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 4 | 40g | 10,880 | 10 |

**Standard Survival** · 2,714 HP · 8 armor · 309g wave pay · 386g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 10 Fang Outrider

**Ground · Runner** · PDF p. 309

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 400 | 1,160 | 7 → 9 | Medium | 2.5 | 1 | 10 per batch |

**Weak to Tech + Poison + Sports.** At full speed this runner covers ten open cells in 4s. Place a slow before the first long firing lane.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 4 | 40g | 11,600 | 10 |

**Standard Survival** · 2,895 HP · 10 armor · 327g wave pay · 408g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 11 Mossback Regenerator

**Ground · Regenerator** · PDF p. 310

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 430 | 1,247 | 6 → 8 | Medium | 2.1 | 1 | 9 per batch |

**Weak to Tech + Poison + Sports.** Recovers 2% of max HP per second (24.9 HP/s). Frost, freeze or stun interrupts regeneration.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 4 | 5 | 45g | 11,223 | 9 |

**Standard Survival** · 3,112 HP · 9 armor · 345g wave pay · 431g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 12 Skimmer Craft

**Ground · Armored** · PDF p. 310

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 450 | 1,305 | 7 → 9 | Fortified | 2.45 | 1 | 10 per batch |

**Weak to Earth + Stone.** Class and numeric armor both reduce unfavorable hits. Penetration, armor shred or a Chaos attack can improve coverage.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 4 | 40g | 13,050 | 10 |

**Standard Survival** · 3,257 HP · 10 armor · 363g wave pay · 454g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 13 Scrap Walker

**Ground · Armored** · PDF p. 311

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 625 | 1,813 | 8 → 10 | Fortified | 2.3 | 1 | 10 per batch |

**Weak to Earth + Stone.** Class and numeric armor both reduce unfavorable hits. Penetration, armor shred or a Chaos attack can improve coverage.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 4 | 40g | 18,130 | 10 |

**Standard Survival** · 4,524 HP · 11 armor · 381g wave pay · 476g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 14 Glacier Basilisk

**Ground · Runner** · PDF p. 311

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 782 | 2,359 | 10 → 12 | Medium | 2.9 | 1 | 10 per batch |

**Weak to Tech + Poison + Sports.** At full speed this runner covers ten open cells in 3.4s. Place a slow before the first long firing lane.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 4 | 40g | 23,590 | 10 |

**Standard Survival** · 5,886 HP · 13 armor · 399g wave pay · 499g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 15 Imp Familiar

**Ground · Standard** · PDF p. 312

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 900 | 2,824 | 10 → 12 | Light | 2.5 | 1 | 10 per batch |

**Weak to Wind + Electricity.** Follows the open route. At full speed it takes 4s to cover ten straight cells. Use the listed class weakness at the first turn.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 4 | 40g | 28,240 | 10 |

**Standard Survival** · 7,045 HP · 13 armor · 417g wave pay · 522g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 16 Aegis Runner

**Ground · Shieldbearer** · PDF p. 312

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 720 | 2,349 | 6 → 8 | Light | 2.5 | 1 | 10 per batch |

**Weak to Wind + Electricity.** Starts with a 893 HP shield. Native shields refill after 4s without damage. Crystal deals double to shields.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 6 | 60g | 23,490 | 10 |

**Standard Survival** · 5,862 HP · 9 armor · 436g wave pay · 544g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 17 Elder Drake

**Air · Flyer** · PDF p. 313

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 825 | 2,799 | 12 → 14 | Light | 2.9 | 1 | 10 per batch |

**Weak to Wind + Electricity.** Flies across the maze. Cover its direct flight line with air-capable attacks or ground it with Sandstorm or Rainfall.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 6 | 60g | 27,990 | 10 |

**Standard Survival** · 6,985 HP · 15 armor · 454g wave pay · 567g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 18 Shardhide Golem

**Ground · Armored** · PDF p. 313

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 1,375 | 4,852 | 12 → 14 | Heavy | 2.7 | 1 | 10 per batch |

**Weak to Ice + Gravity.** Class and numeric armor both reduce unfavorable hits. Penetration, armor shred or a Chaos attack can improve coverage.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 6 | 60g | 48,520 | 10 |

**Standard Survival** · 12,108 HP · 15 armor · 472g wave pay · 590g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 19 Undying Shade

**Ground · Standard** · PDF p. 314

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 1,300 | 4,771 | 14 → 16 | Unarmored | 2.9 | 1 | 10 per batch |

**Weak to Fire + Beam + Ninja.** Follows the open route. At full speed it takes 3.4s to cover ten straight cells. Use the listed class weakness at the first turn.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 7 | 70g | 47,710 | 10 |

**Standard Survival** · 11,905 HP · 17 armor · 490g wave pay · 612g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 20 Siege Hauler

**Ground · Armored** · PDF p. 314

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 1,525 | 5,821 | 10 → 12 | Fortified | 2.8 | 1 | 10 per batch |

**Weak to Earth + Stone.** Class and numeric armor both reduce unfavorable hits. Penetration, armor shred or a Chaos attack can improve coverage.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 7 | 70g | 58,210 | 10 |

**Standard Survival** · 14,525 HP · 13 armor · 508g wave pay · 635g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 21 Grove Warden

**Ground · Warden** · PDF p. 315

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 1,400 | 5,557 | 12 → 14 | Heavy | 2.4 | 1 | 8 per batch |

**Weak to Ice + Gravity.** Recovers 1% of max HP per second. Heals other creeps within 3 cells for 0.8% of their max HP each second.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 4 / 4 | 10 | 80g | 44,456 | 8 |

**Standard Survival** · 13,867 HP · 15 armor · 526g wave pay · 658g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 22 Risen Husk

**Ground · Standard** · PDF p. 315

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 2,125 | 8,773 | 10 → 12 | Medium | 2.8 | 1 | 10 per batch |

**Weak to Tech + Poison + Sports.** Follows the open route. At full speed it takes 3.6s to cover ten straight cells. Use the listed class weakness at the first turn.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 7 | 70g | 87,730 | 10 |

**Standard Survival** · 21,891 HP · 13 armor · 544g wave pay · 681g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 23 Idol Bearer

**Ground · Armored** · PDF p. 316

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 2,500 | 10,734 | 15 → 17 | Heavy | 3 | 1 | 10 per batch |

**Weak to Ice + Gravity.** Class and numeric armor both reduce unfavorable hits. Penetration, armor shred or a Chaos attack can improve coverage.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 5 / 5 | 10 | 100g | 107,340 | 10 |

**Standard Survival** · 26,784 HP · 18 armor · 563g wave pay · 703g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 24 Bulwark Juggernaut

**Ground · Juggernaut** · PDF p. 316

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 2,200 | 23,577 | 14 → 20 | Fortified | 1.56 | 1 | 7 per batch |

**Weak to Earth + Stone.** Receives 2.4× HP, +4 extra armor, fortified class and 60% speed. Its bounty also gains a 2.2× multiplier.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 4 / 3 | 35 | 245g | 165,039 | 7 |

**Standard Survival** · 58,831 HP · 21 armor · 581g wave pay · 726g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Wave 25 The Frost Tyrant

**Ground · Boss** · PDF p. 317

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 45,000 | 65,262 | 20 → 20 | Heavy | 2.6 | 10 | 1 per batch |

**Weak to Ice + Gravity.** Skips normal armor and HP ramp bonuses. Boss resistance prevents normal freeze. A leak costs 10 lives at baseline.

| West / east | Gold per kill | Clear | Batch HP | Lives at risk |
| --- | --- | --- | --- | --- |
| 1 / 0 | 150 | 150g | 65,262 | 10 |

**Standard Survival** · 162,849 HP · 21 armor · 599g wave pay · 749g perfect.

[Wave index](#neutral-wave-index) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### After the Frost Tyrant

Wave 26 returns to Pathfinder. Its HP scales with the strongest ordinary wave load. Plan for the 8% growth term. The next boss appears on wave 50 with a separate ramp adjustment.

| Wave | Returning unit | Class | Travel |
| --- | --- | --- | --- |
| 26 | Pathfinder | Unarmored | Ground |
| 27 | Sapper | Light | Ground |
| 28 | Duskstalker | Light | Ground |
| 29 | Marauder | Medium | Ground |
| 30 | Drake Whelp | Light | Air |

### Purchased sends

Ordinary sends are sorted by Shrine level and return per cycle. Income is credited once per purchase across both lanes. Gold is marked g and lumber L. ROI is gain per payout divided by price in the same currency, before bounties, upgrades or Shrine costs. Payback times assume a purchase immediately after a payout.

| Shrine | Send | Price | Gain per cycle | ROI | Ticks |
| --- | --- | --- | --- | --- | --- |
| 1 | [Miner](#send-01-miner) | 20g | +5g | 25.00% | 4 |
| 1 | [Prowler](#send-02-prowler) | 48g | +10g | 20.83% | 5 |
| 1 | [Fang Outrider](#send-03-fang-outrider) | 126g | +26g | 20.63% | 5 |
| 1 | [Pathfinder](#send-04-pathfinder) | 5g | +1g | 20.00% | 5 |
| 1 | [Drake Whelp](#send-05-drake-whelp) | 40g | +8g | 20.00% | 5 |
| 1 | [Hoverbarge](#send-06-hoverbarge) | 140g | +28g | 20.00% | 5 |
| 2 | [Sapper](#send-07-sapper) | 1L | +0.2L | 20.00% | 5 |
| 2 | [War Drum](#send-08-war-drum) | 2L | +0.35L | 17.50% | 6 |
| 2 | [Ram Hulk](#send-09-ram-hulk) | 1,450g | +165g | 11.38% | 9 |
| 2 | [Undying Shade](#send-10-undying-shade) | 1,590g | +180g | 11.32% | 9 |
| 2 | [Mossback](#send-11-mossback) | 620g | +70g | 11.29% | 9 |
| 2 | [Elder Drake](#send-12-elder-drake) | 800g | +90g | 11.25% | 9 |
| 2 | [Glacier Basilisk](#send-13-glacier-basilisk) | 500g | +56g | 11.20% | 9 |
| 2 | [Iron Pilgrim](#send-14-iron-pilgrim) | 1,700g | +190g | 11.18% | 9 |
| 2 | [Bonecaller](#send-15-bonecaller) | 700g | +78g | 11.14% | 9 |
| 2 | [Aegis Runner](#send-16-aegis-runner) | 900g | +100g | 11.11% | 9 |
| 2 | [Gorilla Bruiser](#send-17-gorilla-bruiser) | 1,100g | +122g | 11.09% | 10 |
| 3 | [Mending Totem](#send-18-mending-totem) | 3L | +0.55L | 18.33% | 6 |
| 3 | [Breacher](#send-19-breacher) | 2L | +0.35L | 17.50% | 6 |
| 3 | [Bulwark](#send-20-bulwark) | 4,600g | +520g | 11.30% | 9 |
| 3 | [Idol Bearer](#send-21-idol-bearer) | 3,995g | +450g | 11.26% | 9 |
| 3 | [Dread Knight](#send-22-dread-knight) | 5,330g | +600g | 11.26% | 9 |
| 3 | [Ancient Drake](#send-23-ancient-drake) | 3,200g | +360g | 11.25% | 9 |
| 3 | [Ward Bearer](#send-24-ward-bearer) | 4,200g | +470g | 11.19% | 9 |
| 3 | [Gorilla Warhammer](#send-25-gorilla-warhammer) | 3,800g | +425g | 11.18% | 9 |
| 3 | [Dusk Runner](#send-26-dusk-runner) | 2,600g | +290g | 11.15% | 9 |
| 3 | [Grove Tender](#send-27-grove-tender) | 3,600g | +400g | 11.11% | 9 |
| 3 | [Siege Hulk](#send-28-siege-hulk) | 4,500g | +500g | 11.11% | 9 |
| 4 | [Wallbreaker](#send-29-wallbreaker) | 2L | +0.6L | 30.00% | 4 |
| 4 | [Aegis Banner](#send-30-aegis-banner) | 4L | +0.8L | 20.00% | 5 |
| 4 | [Iron Standard](#send-31-iron-standard) | 4L | +0.8L | 20.00% | 5 |
| 4 | [Hornet Flight](#send-32-hornet-flight) | 4,200g | +470g | 11.19% | 9 |
| 4 | [Mire Brute](#send-33-mire-brute) | 7,600g | +850g | 11.18% | 9 |
| 4 | [Thorn Sprinter](#send-34-thorn-sprinter) | 6,800g | +760g | 11.18% | 9 |
| 4 | [Sky Barge](#send-35-sky-barge) | 5,400g | +600g | 11.11% | 9 |
| 4 | [Wraith Lord](#send-36-wraith-lord) | 7,000g | +760g | 10.86% | 10 |
| 4 | [Bastion](#send-37-bastion) | 9,200g | +990g | 10.76% | 10 |
| 4 | [Storm Drake](#send-38-storm-drake) | 9,500g | +1,020g | 10.74% | 10 |
| 4 | [Colossus](#send-39-colossus) | 8,800g | +940g | 10.68% | 10 |
| 5 | [Siege Ruiner](#send-40-siege-ruiner) | 4L | +1.6L | 40.00% | 3 |
| 5 | [Siege Drake](#send-41-siege-drake) | 4L | +1.2L | 30.00% | 4 |
| 5 | [Battle Hymn](#send-42-battle-hymn) | 6L | +1.4L | 23.33% | 5 |
| 5 | [Storm Herald](#send-43-storm-herald) | 13,000g | +1,400g | 10.77% | 10 |
| 5 | [Aegis Prime](#send-44-aegis-prime) | 11,000g | +1,180g | 10.73% | 10 |
| 5 | [Adamant Hulk](#send-45-adamant-hulk) | 14,500g | +1,550g | 10.69% | 10 |
| 5 | [World Titan](#send-46-world-titan) | 15,000g | +1,600g | 10.67% | 10 |

#### Send 01 Miner

**Ground · Standard** · Shrine 1 · PDF p. 320

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 100 | 196 | 0 → 2 | Unarmored | 1.9 | 1 | 2 per buy |

**Weak to Fire + Beam + Ninja.** A direct ground send. Each lane receives one body. Compare its return against other units at this Shrine level.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 20g | +5g | 25.00% | 4 ticks | 40s | 60s |

**Bounty per body** · 3g in Waves and 5g in Classic. **Net after ten ticks** · 30g (150% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 02 Prowler

**Ground · Standard** · Shrine 1 · PDF p. 320

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 265 | 519 | 3 → 5 | Light | 2.2 | 1 | 2 per buy |

**Weak to Wind + Electricity.** A direct ground send. Each lane receives one body. Compare its return against other units at this Shrine level.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 48g | +10g | 20.83% | 5 ticks | 50s | 75s |

**Bounty per body** · 5g in Waves and 10g in Classic. **Net after ten ticks** · 52g (108.33% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 03 Fang Outrider

**Ground · Standard** · Shrine 1 · PDF p. 321

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 400 | 783 | 7 → 9 | Medium | 2.5 | 1 | 2 per buy |

**Weak to Tech + Poison + Sports.** A direct ground send. Each lane receives one body. Compare its return against other units at this Shrine level.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 126g | +26g | 20.63% | 5 ticks | 50s | 75s |

**Bounty per body** · 13g in Waves and 26g in Classic. **Net after ten ticks** · 134g (106.35% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 04 Pathfinder

**Ground · Standard** · Shrine 1 · PDF p. 321

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 19 | 37 | 0 → 2 | Unarmored | 1.6 | 1 | 2 per buy |

**Weak to Fire + Beam + Ninja.** A direct ground send. Each lane receives one body. Compare its return against other units at this Shrine level.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 5g | +1g | 20.00% | 5 ticks | 50s | 75s |

**Bounty per body** · 1g in Waves and 1g in Classic. **Net after ten ticks** · 5g (100% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 05 Drake Whelp

**Air · Flyer** · Shrine 1 · PDF p. 322

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 110 | 215 | 0 → 2 | Light | 2.2 | 1 | 2 per buy |

**Weak to Wind + Electricity.** Flies across the maze. Cover its direct flight line with air-capable attacks or ground it with Sandstorm or Rainfall.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 40g | +8g | 20.00% | 5 ticks | 50s | 75s |

**Bounty per body** · 4g in Waves and 8g in Classic. **Net after ten ticks** · 40g (100% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 06 Hoverbarge

**Ground · Standard** · Shrine 1 · PDF p. 322

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 340 | 666 | 9 → 11 | Fortified | 2 | 1 | 2 per buy |

**Weak to Earth + Stone.** A direct ground send. Each lane receives one body. Compare its return against other units at this Shrine level.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 140g | +28g | 20.00% | 5 ticks | 50s | 75s |

**Bounty per body** · 14g in Waves and 28g in Classic. **Net after ten ticks** · 140g (100% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 07 Sapper

**Ground · Siege attacker** · Shrine 2 · PDF p. 323

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 1,400 | 2,741 | 8 → 10 | Siege | 2.5 | 1 | 2 per buy |

**Neutral class multiplier.** Attacks adjacent structures. Break power 1×. Each swing deals 12 every 0.5s after a 0.4s wind-up.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 1L | +0.2L | 20.00% | 5 ticks | 50s | 75s |

**Bounty per body** · 20g in Waves and 0g in Classic. **Net after ten ticks** · 1L (100% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 08 War Drum

**Ground · Support aura** · Shrine 2 · PDF p. 323

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 1,100 | 2,154 | 8 → 10 | Medium | 2.4 | 1 | 2 per buy |

**Weak to Tech + Poison + Sports.** +30% movement speed within 3 cells. Strongest aura of each type wins.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 2L | +0.35L | 17.50% | 6 ticks | 60s | 90s |

**Bounty per body** · 1g in Waves and 1g in Classic. **Net after ten ticks** · 1.5L (75% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 09 Ram Hulk

**Ground · Standard** · Shrine 2 · PDF p. 324

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 1,500 | 2,937 | 13 → 15 | Fortified | 2.2 | 1 | 2 per buy |

**Weak to Earth + Stone.** A direct ground send. Each lane receives one body. Compare its return against other units at this Shrine level.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 1,450g | +165g | 11.38% | 9 ticks | 90s | 135s |

**Bounty per body** · 83g in Waves and 165g in Classic. **Net after ten ticks** · 200g (13.79% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 10 Undying Shade

**Ground · Standard** · Shrine 2 · PDF p. 324

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 1,300 | 2,545 | 14 → 16 | Unarmored | 2.9 | 1 | 2 per buy |

**Weak to Fire + Beam + Ninja.** A direct ground send. Each lane receives one body. Compare its return against other units at this Shrine level.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 1,590g | +180g | 11.32% | 9 ticks | 90s | 135s |

**Bounty per body** · 90g in Waves and 180g in Classic. **Net after ten ticks** · 210g (13.21% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 11 Mossback

**Ground · Regenerator** · Shrine 2 · PDF p. 325

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 430 | 842 | 6 → 8 | Medium | 2.1 | 1 | 2 per buy |

**Weak to Tech + Poison + Sports.** Recovers 2% of max HP per second (16.8 HP/s). Frost, freeze or stun interrupts regeneration.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 620g | +70g | 11.29% | 9 ticks | 90s | 135s |

**Bounty per body** · 35g in Waves and 70g in Classic. **Net after ten ticks** · 80g (12.9% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 12 Elder Drake

**Air · Flyer** · Shrine 2 · PDF p. 325

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 825 | 1,615 | 12 → 14 | Light | 2.9 | 1 | 2 per buy |

**Weak to Wind + Electricity.** Flies across the maze. Cover its direct flight line with air-capable attacks or ground it with Sandstorm or Rainfall.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 800g | +90g | 11.25% | 9 ticks | 90s | 135s |

**Bounty per body** · 45g in Waves and 90g in Classic. **Net after ten ticks** · 100g (12.5% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 13 Glacier Basilisk

**Ground · Standard** · Shrine 2 · PDF p. 326

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 782 | 1,531 | 10 → 12 | Medium | 2.9 | 1 | 2 per buy |

**Weak to Tech + Poison + Sports.** A direct ground send. Each lane receives one body. Compare its return against other units at this Shrine level.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 500g | +56g | 11.20% | 9 ticks | 90s | 135s |

**Bounty per body** · 28g in Waves and 56g in Classic. **Net after ten ticks** · 60g (12% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 14 Iron Pilgrim

**Ground · Standard** · Shrine 2 · PDF p. 326

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 1,450 | 2,839 | 12 → 14 | Heavy | 2.2 | 1 | 2 per buy |

**Weak to Ice + Gravity.** A direct ground send. Each lane receives one body. Compare its return against other units at this Shrine level.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 1,700g | +190g | 11.18% | 9 ticks | 90s | 135s |

**Bounty per body** · 95g in Waves and 190g in Classic. **Net after ten ticks** · 200g (11.76% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 15 Bonecaller

**Ground · Death heal** · Shrine 2 · PDF p. 327

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 620 | 1,214 | 8 → 10 | Medium | 2.3 | 1 | 2 per buy |

**Weak to Tech + Poison + Sports.** On death, restores 18% of maximum HP to allies within 3.2 cells. Separate it from the main group before killing it.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 700g | +78g | 11.14% | 9 ticks | 90s | 135s |

**Bounty per body** · 39g in Waves and 78g in Classic. **Net after ten ticks** · 80g (11.43% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 16 Aegis Runner

**Ground · Shieldbearer** · Shrine 2 · PDF p. 327

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 720 | 1,410 | 6 → 8 | Light | 2.5 | 1 | 2 per buy |

**Weak to Wind + Electricity.** Starts with a 536 HP shield. Native shields refill after 4s without damage. Crystal deals double to shields.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 900g | +100g | 11.11% | 9 ticks | 90s | 135s |

**Bounty per body** · 50g in Waves and 100g in Classic. **Net after ten ticks** · 100g (11.11% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 17 Gorilla Bruiser

**Ground · Standard** · Shrine 2 · PDF p. 328

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 1,050 | 2,056 | 10 → 12 | Medium | 2.4 | 1 | 2 per buy |

**Weak to Tech + Poison + Sports.** A direct ground send. Each lane receives one body. Compare its return against other units at this Shrine level.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 1,100g | +122g | 11.09% | 10 ticks | 100s | 150s |

**Bounty per body** · 61g in Waves and 122g in Classic. **Net after ten ticks** · 120g (10.91% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 18 Mending Totem

**Ground · Support aura** · Shrine 3 · PDF p. 328

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 1,900 | 3,720 | 10 → 12 | Light | 2.2 | 1 | 2 per buy |

**Weak to Wind + Electricity.** Restores 2.5% of allied max HP per second within 3 cells. Strongest aura of each type wins.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 3L | +0.55L | 18.33% | 6 ticks | 60s | 90s |

**Bounty per body** · 1g in Waves and 1g in Classic. **Net after ten ticks** · 2.5L (83.33% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 19 Breacher

**Ground · Siege attacker** · Shrine 3 · PDF p. 329

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 2,800 | 5,482 | 13 → 15 | Siege | 2.3 | 1 | 2 per buy |

**Neutral class multiplier.** Attacks adjacent structures. Break power 2×. Each swing deals 24 every 0.5s after a 0.4s wind-up.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 2L | +0.35L | 17.50% | 6 ticks | 60s | 90s |

**Bounty per body** · 20g in Waves and 0g in Classic. **Net after ten ticks** · 1.5L (75% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 20 Bulwark

**Ground · Juggernaut** · Shrine 3 · PDF p. 329

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 2,200 | 4,307 | 14 → 16 | Heavy | 2.6 | 1 | 2 per buy |

**Weak to Ice + Gravity.** Uses tuned send health and speed. The neutral juggernaut's additional 2.4× HP and speed reduction do not apply.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 4,600g | +520g | 11.30% | 9 ticks | 90s | 135s |

**Bounty per body** · 260g in Waves and 520g in Classic. **Net after ten ticks** · 600g (13.04% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 21 Idol Bearer

**Ground · Standard** · Shrine 3 · PDF p. 330

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 2,500 | 4,895 | 15 → 17 | Heavy | 3 | 1 | 2 per buy |

**Weak to Ice + Gravity.** A direct ground send. Each lane receives one body. Compare its return against other units at this Shrine level.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 3,995g | +450g | 11.26% | 9 ticks | 90s | 135s |

**Bounty per body** · 225g in Waves and 450g in Classic. **Net after ten ticks** · 505g (12.64% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 22 Dread Knight

**Ground · Standard** · Shrine 3 · PDF p. 330

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 2,875 | 5,629 | 15 → 17 | Heavy | 3.1 | 1 | 2 per buy |

**Weak to Ice + Gravity.** A direct ground send. Each lane receives one body. Compare its return against other units at this Shrine level.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 5,330g | +600g | 11.26% | 9 ticks | 90s | 135s |

**Bounty per body** · 300g in Waves and 600g in Classic. **Net after ten ticks** · 670g (12.57% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 23 Ancient Drake

**Air · Flyer** · Shrine 3 · PDF p. 331

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 3,000 | 5,874 | 20 → 22 | Heavy | 3.1 | 1 | 2 per buy |

**Weak to Ice + Gravity.** Flies across the maze. Cover its direct flight line with air-capable attacks or ground it with Sandstorm or Rainfall.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 3,200g | +360g | 11.25% | 9 ticks | 90s | 135s |

**Bounty per body** · 180g in Waves and 360g in Classic. **Net after ten ticks** · 400g (12.5% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 24 Ward Bearer

**Ground · Death shield** · Shrine 3 · PDF p. 331

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 2,600 | 5,090 | 14 → 16 | Heavy | 2.8 | 1 | 2 per buy |

**Weak to Ice + Gravity.** On death, adds a shield worth 25% of each ally's max HP within 3.2 cells. Kill nearby threats first.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 4,200g | +470g | 11.19% | 9 ticks | 90s | 135s |

**Bounty per body** · 235g in Waves and 470g in Classic. **Net after ten ticks** · 500g (11.9% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 25 Gorilla Warhammer

**Ground · Standard** · Shrine 3 · PDF p. 332

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 3,000 | 5,874 | 15 → 17 | Heavy | 2.5 | 1 | 2 per buy |

**Weak to Ice + Gravity.** A direct ground send. Each lane receives one body. Compare its return against other units at this Shrine level.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 3,800g | +425g | 11.18% | 9 ticks | 90s | 135s |

**Bounty per body** · 213g in Waves and 425g in Classic. **Net after ten ticks** · 450g (11.84% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 26 Dusk Runner

**Ground · Standard** · Shrine 3 · PDF p. 332

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 1,900 | 3,720 | 9 → 11 | Light | 3.4 | 1 | 2 per buy |

**Weak to Wind + Electricity.** A direct ground send. Each lane receives one body. Compare its return against other units at this Shrine level.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 2,600g | +290g | 11.15% | 9 ticks | 90s | 135s |

**Bounty per body** · 145g in Waves and 290g in Classic. **Net after ten ticks** · 300g (11.54% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 27 Grove Tender

**Ground · Warden** · Shrine 3 · PDF p. 333

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 2,300 | 4,503 | 12 → 14 | Medium | 2.4 | 1 | 2 per buy |

**Weak to Tech + Poison + Sports.** Recovers 1% of max HP per second. Heals other creeps within 3 cells for 0.8% of their max HP each second.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 3,600g | +400g | 11.11% | 9 ticks | 90s | 135s |

**Bounty per body** · 200g in Waves and 400g in Classic. **Net after ten ticks** · 400g (11.11% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 28 Siege Hulk

**Ground · Standard** · Shrine 3 · PDF p. 333

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 3,400 | 6,657 | 18 → 20 | Fortified | 2.4 | 1 | 2 per buy |

**Weak to Earth + Stone.** A direct ground send. Each lane receives one body. Compare its return against other units at this Shrine level.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 4,500g | +500g | 11.11% | 9 ticks | 90s | 135s |

**Bounty per body** · 250g in Waves and 500g in Classic. **Net after ten ticks** · 500g (11.11% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 29 Wallbreaker

**Ground · Siege attacker** · Shrine 4 · PDF p. 334

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 5,200 | 10,181 | 18 → 20 | Siege | 2.2 | 1 | 2 per buy |

**Neutral class multiplier.** Attacks adjacent structures. Break power 3×. Each swing deals 36 every 0.5s after a 0.4s wind-up.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 2L | +0.6L | 30.00% | 4 ticks | 40s | 60s |

**Bounty per body** · 20g in Waves and 0g in Classic. **Net after ten ticks** · 4L (200% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 30 Aegis Banner

**Ground · Support aura** · Shrine 4 · PDF p. 334

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 3,000 | 5,874 | 12 → 14 | Fortified | 2.2 | 1 | 2 per buy |

**Weak to Earth + Stone.** Grants a one-time shield worth 30% of the ally's HP within 3 cells. Strongest aura of each type wins.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 4L | +0.8L | 20.00% | 5 ticks | 50s | 75s |

**Bounty per body** · 1g in Waves and 1g in Classic. **Net after ten ticks** · 4L (100% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 31 Iron Standard

**Ground · Support aura** · Shrine 4 · PDF p. 335

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 3,200 | 6,265 | 16 → 18 | Heavy | 2.1 | 1 | 2 per buy |

**Weak to Ice + Gravity.** +10 armor within 3 cells. Strongest aura of each type wins.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 4L | +0.8L | 20.00% | 5 ticks | 50s | 75s |

**Bounty per body** · 1g in Waves and 1g in Classic. **Net after ten ticks** · 4L (100% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 32 Hornet Flight

**Air · Swarm** · Shrine 4 · PDF p. 335

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 520 | 1,018 | 8 → 10 | Light | 3.2 | 1 | 10 per buy |

**Weak to Wind + Electricity.** One purchase releases five flyers per lane. The income is credited once, while all ten bodies can pay a bounty.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 4,200g | +470g | 11.19% | 9 ticks | 90s | 135s |

**Bounty per body** · 235g in Waves and 470g in Classic. **Net after ten ticks** · 500g (11.9% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 33 Mire Brute

**Ground · Standard** · Shrine 4 · PDF p. 336

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 5,200 | 10,181 | 16 → 18 | Medium | 2.5 | 1 | 2 per buy |

**Weak to Tech + Poison + Sports.** A direct ground send. Each lane receives one body. Compare its return against other units at this Shrine level.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 7,600g | +850g | 11.18% | 9 ticks | 90s | 135s |

**Bounty per body** · 425g in Waves and 850g in Classic. **Net after ten ticks** · 900g (11.84% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 34 Thorn Sprinter

**Ground · Standard** · Shrine 4 · PDF p. 336

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 4,400 | 8,615 | 11 → 13 | Light | 3.5 | 1 | 2 per buy |

**Weak to Wind + Electricity.** A direct ground send. Each lane receives one body. Compare its return against other units at this Shrine level.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 6,800g | +760g | 11.18% | 9 ticks | 90s | 135s |

**Bounty per body** · 380g in Waves and 760g in Classic. **Net after ten ticks** · 800g (11.76% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 35 Sky Barge

**Air · Flyer** · Shrine 4 · PDF p. 337

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 4,100 | 8,027 | 18 → 20 | Fortified | 2.3 | 1 | 2 per buy |

**Weak to Earth + Stone.** Flies across the maze. Cover its direct flight line with air-capable attacks or ground it with Sandstorm or Rainfall.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 5,400g | +600g | 11.11% | 9 ticks | 90s | 135s |

**Bounty per body** · 300g in Waves and 600g in Classic. **Net after ten ticks** · 600g (11.11% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 36 Wraith Lord

**Ground · Regenerator** · Shrine 4 · PDF p. 337

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 4,600 | 9,006 | 18 → 20 | Unarmored | 3 | 1 | 2 per buy |

**Weak to Fire + Beam + Ninja.** Recovers 2% of max HP per second (180.1 HP/s). Frost, freeze or stun interrupts regeneration.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 7,000g | +760g | 10.86% | 10 ticks | 100s | 150s |

**Bounty per body** · 380g in Waves and 760g in Classic. **Net after ten ticks** · 600g (8.57% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 37 Bastion

**Ground · Standard** · Shrine 4 · PDF p. 338

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 7,600 | 14,880 | 22 → 24 | Fortified | 2.4 | 1 | 2 per buy |

**Weak to Earth + Stone.** A direct ground send. Each lane receives one body. Compare its return against other units at this Shrine level.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 9,200g | +990g | 10.76% | 10 ticks | 100s | 150s |

**Bounty per body** · 495g in Waves and 990g in Classic. **Net after ten ticks** · 700g (7.61% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 38 Storm Drake

**Air · Flyer** · Shrine 4 · PDF p. 338

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 5,800 | 11,356 | 20 → 22 | Heavy | 3.2 | 1 | 2 per buy |

**Weak to Ice + Gravity.** Flies across the maze. Cover its direct flight line with air-capable attacks or ground it with Sandstorm or Rainfall.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 9,500g | +1,020g | 10.74% | 10 ticks | 100s | 150s |

**Bounty per body** · 510g in Waves and 1,020g in Classic. **Net after ten ticks** · 700g (7.37% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 39 Colossus

**Ground · Juggernaut** · Shrine 4 · PDF p. 339

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 6,600 | 12,922 | 20 → 22 | Heavy | 2.6 | 1 | 2 per buy |

**Weak to Ice + Gravity.** Uses tuned send health and speed. The neutral juggernaut's additional 2.4× HP and speed reduction do not apply.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 8,800g | +940g | 10.68% | 10 ticks | 100s | 150s |

**Bounty per body** · 470g in Waves and 940g in Classic. **Net after ten ticks** · 600g (6.82% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 40 Siege Ruiner

**Ground · Siege attacker** · Shrine 5 · PDF p. 339

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 13,500 | 26,431 | 24 → 26 | Siege | 2 | 1 | 2 per buy |

**Neutral class multiplier.** Attacks adjacent structures. Break power 8×. Each swing deals 96 every 0.5s after a 0.4s wind-up.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 4L | +1.6L | 40.00% | 3 ticks | 30s | 45s |

**Bounty per body** · 20g in Waves and 0g in Classic. **Net after ten ticks** · 12L (300% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 41 Siege Drake

**Air · Siege attacker** · Shrine 5 · PDF p. 340

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 7,000 | 13,705 | 20 → 22 | Siege | 2.6 | 1 | 2 per buy |

**Neutral class multiplier.** Flies over walls and burns structures. Break power 5×. Each swing deals 60 every 0.5s after a 0.4s wind-up.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 4L | +1.2L | 30.00% | 4 ticks | 40s | 60s |

**Bounty per body** · 20g in Waves and 0g in Classic. **Net after ten ticks** · 8L (200% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 42 Battle Hymn

**Ground · Support aura** · Shrine 5 · PDF p. 340

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 6,500 | 12,726 | 14 → 16 | Unarmored | 2.2 | 1 | 2 per buy |

**Weak to Fire + Beam + Ninja.** +15% speed, +5 armor and 1.2% healing per second within 3 cells. Strongest aura of each type wins.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 6L | +1.4L | 23.33% | 5 ticks | 50s | 75s |

**Bounty per body** · 1g in Waves and 1g in Classic. **Net after ten ticks** · 8L (133.33% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 43 Storm Herald

**Air · Flyer** · Shrine 5 · PDF p. 341

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 8,200 | 16,055 | 22 → 24 | Medium | 3 | 1 | 2 per buy |

**Weak to Tech + Poison + Sports.** Flies across the maze. Cover its direct flight line with air-capable attacks or ground it with Sandstorm or Rainfall.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 13,000g | +1,400g | 10.77% | 10 ticks | 100s | 150s |

**Bounty per body** · 700g in Waves and 1,400g in Classic. **Net after ten ticks** · 1,000g (7.69% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 44 Aegis Prime

**Ground · Shieldbearer** · Shrine 5 · PDF p. 341

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 7,400 | 14,488 | 16 → 18 | Light | 2.7 | 1 | 2 per buy |

**Weak to Wind + Electricity.** Starts with a 5,505 HP shield. Native shields refill after 4s without damage. Crystal deals double to shields.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 11,000g | +1,180g | 10.73% | 10 ticks | 100s | 150s |

**Bounty per body** · 590g in Waves and 1,180g in Classic. **Net after ten ticks** · 800g (7.27% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 45 Adamant Hulk

**Ground · Standard** · Shrine 5 · PDF p. 342

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 11,000 | 21,537 | 24 → 26 | Heavy | 2.3 | 1 | 2 per buy |

**Weak to Ice + Gravity.** A direct ground send. Each lane receives one body. Compare its return against other units at this Shrine level.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 14,500g | +1,550g | 10.69% | 10 ticks | 100s | 150s |

**Bounty per body** · 775g in Waves and 1,550g in Classic. **Net after ten ticks** · 1,000g (6.9% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

#### Send 46 World Titan

**Ground · Juggernaut** · Shrine 5 · PDF p. 342

| Base HP | Field HP | Armor base → field | Class | Cells/s | Lives lost | Bodies |
| --- | --- | --- | --- | --- | --- | --- |
| 12,000 | 23,494 | 24 → 26 | Fortified | 2.7 | 1 | 2 per buy |

**Weak to Earth + Stone.** Uses tuned send health and speed. The neutral juggernaut's additional 2.4× HP and speed reduction do not apply.

| Cost | Income | ROI each tick | Payback | Waves or Roster Wars | Classic |
| --- | --- | --- | --- | --- | --- |
| 15,000g | +1,600g | 10.67% | 10 ticks | 100s | 150s |

**Bounty per body** · 800g in Waves and 1,600g in Classic. **Net after ten ticks** · 1,000g (6.67% of cost).

[Send index](#purchased-sends) · [Economy](#income-and-payback) · [Compendium](#rimewall-compendium)

[Compendium contents](#rimewall-compendium) · [All guides](#rimewall-guides)

---

## Beam pairings in alphabetical order

[All pairings](#pairing-index) · [Timers and roles](#how-a-pairing-fires) · [Beam towers](#beam-towers) · [All guides](#rimewall-guides)

This group contains entries whose first name is Beam. For partners earlier in the alphabet, use the [full index](#pairing-index). Either builder can trigger a reaction. Marks last 3s and the reaction cooldown is 1s on each target.

[Chaos](#beam-and-chaos) · [Crystal](#beam-and-crystal) · [Dark](#beam-and-dark) · [Earth](#beam-and-earth) · [Electricity](#beam-and-electricity) · [Fire](#beam-and-fire) · [Gem](#beam-and-gem) · [Gravity](#beam-and-gravity) · [Ice](#beam-and-ice) · [Light](#beam-and-light) · [Metal](#beam-and-metal) · [Ninja](#beam-and-ninja) · [Poison](#beam-and-poison) · [Sports](#beam-and-sports) · [Stone](#beam-and-stone) · [Tech](#beam-and-tech) · [Water](#beam-and-water) · [Wind](#beam-and-wind) · [Wood](#beam-and-wood)

### Beam and Chaos

**Fractal Beam** · Compendium p. 104

3 creeps within 3 tiles take 1.2× the hit, through armor.

Chain 120% 3 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Scrambler Ray | Beam | Control | Main | 300 | 74 | 0.5s | 9 | 148 |
| Static Ray | Beam | Damage | Specialist | 340 | 96 | 0.5s | 9 | 192 |
| Scramble Field | Chaos | Control | Specialist | 300 | 126 | 0.9s | 6 | 140 |
| Disintegrator | Chaos | Damage | Main | 340 | 204 | 0.9s | 6 | 226.7 |

- **Scrambler Ray** · Pierces 3 cells behind at 50%. Slow 25% for 1s. Expose the mark to +10% damage for 1.5s. Chaos adds 20% extra through armor. Setup gives both builders +15% for 2.5s.
- **Static Ray** · Pierces 3 cells behind at 50%. Each repeated hit on the same target adds 10%, up to +60%. Chaos adds 20% extra through armor. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Scramble Field** · 1.3 cell splash at 50%. Slow 15% for 1.5s. Roll 30% for a 0.4s stun and 20% for a half-cell shove. Beam adds +1 range. Setup gives both builders +15% for 2.5s.
- **Disintegrator** · 1.3 cell splash at 50%. Add 40% of each hit through armor. Beam adds +1 range. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Beam](#beam-towers) · [Chaos](#chaos-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Beam and Crystal

**Prism** · Compendium p. 105

3 rays hit creeps within 3 tiles for 1.5× the hit each.

Either builder can prime. Bonus damage uses the triggering hit and applicable effect power.

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Prismatic Lattice | Beam | Control | Specialist | 300 | 66 | 0.5s | 9 | 132 |
| Prism Laser | Beam | Damage | Main | 340 | 107 | 0.5s | 9 | 214 |
| Refraction Web | Crystal | Control | Main | 300 | 125 | 0.8s | 6.5 | 156.2 |
| Spectrum Shard | Crystal | Damage | Specialist | 340 | 163 | 0.8s | 6.5 | 203.8 |

- **Prismatic Lattice** · Pierces 3 cells behind at 50%. Slow 25% for 1s. Expose the mark to +10% damage for 1.5s. Crystal adds +10% incoming damage for 2s. Crystal-marked targets are slowed 40% for 1.5s.
- **Prism Laser** · Pierces 3 cells behind at 50%. Each repeated hit on the same target adds 10%, up to +60%. Crystal adds +10% incoming damage for 2s. +25% direct damage against Crystal-marked enemies.
- **Refraction Web** · 2 arcs, 2 cells, 50%. Slow 30% for 2s and expose the mark to +15% damage for 2.5s. Beam adds +1 range. Beam-marked targets become exposed to 18% extra incoming damage for 2.5s.
- **Spectrum Shard** · 2 arcs, 2 cells, 50%. Add 25% through armor. Double every fourth shot. Beam adds +1 range. +25% direct damage against Beam-marked enemies.

[Beam](#beam-towers) · [Crystal](#crystal-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Beam and Dark

**Shadowcast** · Compendium p. 106

3 creeps within 3 tiles take the full hit, and it is slowed 25% for 2 s.

Chain 100% 3 cells / slow 25% 2s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Shadow Lamp | Beam | Control | Main | 300 | 74 | 0.5s | 9 | 148 |
| Umbral Ray | Beam | Damage | Specialist | 340 | 96 | 0.5s | 9 | 192 |
| Dimming Ray | Dark | Control | Specialist | 300 | 180 | 1s | 6.5 | 180 |
| Night Ray | Dark | Damage | Main | 340 | 290 | 1s | 6.5 | 290 |

- **Shadow Lamp** · Pierces 3 cells behind at 50%. Slow 25% for 1s. Expose the mark to +10% damage for 1.5s. Dark adds +25% under half HP. Setup gives both builders +15% for 2.5s.
- **Umbral Ray** · Pierces 3 cells behind at 50%. Each repeated hit on the same target adds 10%, up to +60%. Dark adds +25% under half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Dimming Ray** · Single target. Slow 15% for 1.5s. Below half HP, slow 40% for 2s and roll 25% to push 1 cell. Beam adds +1 range. Setup gives both builders +15% for 2.5s.
- **Night Ray** · Single target. Deal +60% below half HP. Execute non-bosses below 10% HP. Beam adds +1 range. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Beam](#beam-towers) · [Dark](#dark-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Beam and Earth

**Glassing** · Compendium p. 107

The target takes 20% more damage for 3 s and is slowed 25%.

Slow 25% 2s / expose 20% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Borehole Array | Beam | Control | Specialist | 300 | 66 | 0.5s | 9 | 132 |
| Core Drill Laser | Beam | Damage | Main | 340 | 107 | 0.5s | 9 | 214 |
| Root Lantern | Earth | Control | Main | 300 | 187 | 1.2s | 5.2 | 155.8 |
| Excavator Ram | Earth | Damage | Specialist | 340 | 244 | 1.2s | 5.2 | 203.3 |

- **Borehole Array** · Pierces 3 cells behind at 50%. Slow 25% for 1s. Expose the mark to +10% damage for 1.5s. Earth adds 12% chance of a 0.3s stun. Earth-marked ground targets and up to 2 nearby ground enemies lose 18% armor for 2.5s.
- **Core Drill Laser** · Pierces 3 cells behind at 50%. Each repeated hit on the same target adds 10%, up to +60%. Earth adds 12% chance of a 0.3s stun. +30% direct damage against Earth-marked enemies with active armor reduction, +15% against other Earth-marked enemies.
- **Root Lantern** · 1.5 cell splash at 60%. Slow 20% for 1.5s. Every third hit roots the mark for 0.9s. Beam adds +1 range. Beam-marked ground targets start a fault line extending 3 cells behind the target along the shot direction, slowing the target and up to 4 ground enemies on the line by 40% for 2s.
- **Excavator Ram** · 1.5 cell splash at 60%. Shred 25% armor for 3s. Roll 15% for a 0.3s stun. Beam adds +1 range. +30% direct damage against Beam-marked enemies with at least 5 armor, +15% against other Beam-marked enemies.

[Beam](#beam-towers) · [Earth](#earth-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Beam and Electricity

**Plasma** · Compendium p. 108

2× the hit as bonus damage, and it burns for 25% of the hit a second for 2 s.

Burst ×2 / burn 25%/s 2s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ion Tether | Beam | Control | Specialist | 300 | 66 | 0.5s | 9 | 132 |
| Arc Laser | Beam | Damage | Main | 340 | 107 | 0.5s | 9 | 214 |
| Tesla Lamp | Electricity | Control | Main | 300 | 109 | 0.7s | 5.8 | 155.7 |
| Plasma Lamp | Electricity | Damage | Specialist | 340 | 143 | 0.7s | 5.8 | 204.3 |

- **Ion Tether** · Pierces 3 cells behind at 50%. Slow 25% for 1s. Expose the mark to +10% damage for 1.5s. Electricity adds 30% arc to one extra target within 2.2 cells. Setup gives both builders +15% for 2.5s.
- **Arc Laser** · Pierces 3 cells behind at 50%. Each repeated hit on the same target adds 10%, up to +60%. Electricity adds 30% arc to one extra target within 2.2 cells. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Tesla Lamp** · 3 arcs, 2.5 cells, 60%. Slow 20% for 1.5s. Roll 35% to stun the primary for 0.35s. Beam adds +1 range. Setup gives both builders +15% for 2.5s.
- **Plasma Lamp** · 3 arcs, 2.5 cells, 100%. Every fourth shot doubles. Arcs keep full damage. Beam adds +1 range. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Beam](#beam-towers) · [Electricity](#electricity-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Beam and Fire

**Solar Flare** · Compendium p. 109

Up to 5 creeps within 2 tiles take the full hit and are slowed 25% for 1.5 s.

Splash 100% 2 cells / slow 25% 1.5s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Heat Haze Lens | Beam | Control | Main | 300 | 74 | 0.5s | 9 | 148 |
| Scorch Lens | Beam | Damage | Specialist | 340 | 96 | 0.5s | 9 | 192 |
| Heat Mirage Lens | Fire | Control | Specialist | 300 | 126 | 0.9s | 6.5 | 140 |
| Solar Burner | Fire | Damage | Main | 340 | 204 | 0.9s | 6.5 | 226.7 |

- **Heat Haze Lens** · Pierces 3 cells behind at 50%. Slow 25% for 1s. Expose the mark to +10% damage for 1.5s. Fire adds 12% burn per second for 3s. Setup gives both builders +15% for 2.5s.
- **Scorch Lens** · Pierces 3 cells behind at 50%. Each repeated hit on the same target adds 10%, up to +60%. Fire adds 12% burn per second for 3s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Heat Mirage Lens** · 1.6 cell splash at 50%. Slow 25% for 1.5s. Roll 20% for a 0.25s ground stun. Beam adds +1 range. Setup gives both builders +15% for 2.5s.
- **Solar Burner** · 1.6 cell splash at 50%. Burn for 35% of hit damage each second for 3s. Beam adds +1 range. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Beam](#beam-towers) · [Fire](#fire-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Beam and Gem

**Refraction** · Compendium p. 110

3 rays hit creeps within 3 tiles for 1.3× the hit.

Chain 130% 3 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Facet Tractor | Beam | Control | Specialist | 300 | 66 | 0.5s | 9 | 132 |
| Gem Laser | Beam | Damage | Main | 340 | 107 | 0.5s | 9 | 214 |
| Spotlight Sapphire | Gem | Control | Main | 300 | 200 | 1s | 6.5 | 200 |
| Sapphire Lance | Gem | Damage | Specialist | 340 | 261 | 1s | 6.5 | 261 |

- **Facet Tractor** · Pierces 3 cells behind at 50%. Slow 25% for 1s. Expose the mark to +10% damage for 1.5s. Gem adds 2g per kill. Setup gives both builders +15% for 2.5s.
- **Gem Laser** · Pierces 3 cells behind at 50%. Each repeated hit on the same target adds 10%, up to +60%. Gem adds 2g per kill. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Spotlight Sapphire** · Single target. Slow 25% for 1.5s. Roll 25% for a 0.3s stun. Beam adds +1 range. Setup gives both builders +15% for 2.5s.
- **Sapphire Lance** · Single target. Roll 30% to double damage. Beam adds +1 range. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Beam](#beam-towers) · [Gem](#gem-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Beam and Gravity

**Lensing** · Compendium p. 111

3 rays hit creeps within 3 tiles for 1.3× the hit each.

Chain 130% 3 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lens Lock | Beam | Control | Specialist | 300 | 66 | 0.5s | 9 | 132 |
| Lensing Ray | Beam | Damage | Main | 340 | 107 | 0.5s | 9 | 214 |
| Event Lens | Gravity | Control | Main | 300 | 187 | 1.3s | 5 | 143.8 |
| Photon Collapse | Gravity | Damage | Specialist | 340 | 244 | 1.3s | 5 | 187.7 |

- **Lens Lock** · Pierces 3 cells behind at 50%. Slow 25% for 1s. Expose the mark to +10% damage for 1.5s. Gravity adds 15% chance of a 0.6-cell push. Gravity-marked ground targets are held for 0.55s.
- **Lensing Ray** · Pierces 3 cells behind at 50%. Each repeated hit on the same target adds 10%, up to +60%. Gravity adds 15% chance of a 0.6-cell push. +28% direct damage against Gravity-marked controlled targets, +14% against other Gravity-marked targets.
- **Event Lens** · Pulse to 5 others at 60%. Slam the mark for 0.5s. Roll 35% to push it back 0.8 cell. Beam adds +1 range. Beam-marked targets receive 16% exposure for 2.5s.
- **Photon Collapse** · Pulse to 5 others at 60%. Add 4% of current HP, capped at 3× base damage. Beam adds +1 range. +22% direct damage to Beam-marked targets, before the separate current-HP term.

[Beam](#beam-towers) · [Gravity](#gravity-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Beam and Ice

**Frost Lens** · Compendium p. 112

Two rays hit creeps within 3 tiles for 1.2× the hit, and it is slowed 25%.

Chain 120% 3 cells / slow 25% 2s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Freeze Ray | Beam | Control | Specialist | 300 | 66 | 0.5s | 9 | 132 |
| Cryo Laser | Beam | Damage | Main | 340 | 107 | 0.5s | 9 | 214 |
| Frostlight Pylon | Ice | Control | Main | 300 | 156 | 1s | 6.5 | 156 |
| Cryo Lance | Ice | Damage | Specialist | 340 | 204 | 1s | 6.5 | 204 |

- **Freeze Ray** · Pierces 3 cells behind at 50%. Slow 25% for 1s. Expose the mark to +10% damage for 1.5s. Ice adds 15% slow for 1.5s. Setup gives both builders +15% for 2.5s.
- **Cryo Laser** · Pierces 3 cells behind at 50%. Each repeated hit on the same target adds 10%, up to +60%. Ice adds 15% slow for 1.5s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Frostlight Pylon** · 1.4 cell splash at 50%. Slow 40% for 2s. Every fourth hit freezes for 0.8s. Beam adds +1 range. Setup gives both builders +15% for 2.5s.
- **Cryo Lance** · 1.4 cell splash at 50%. Slow 20% for 1.5s. Deal +80% to controlled targets. Beam adds +1 range. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Beam](#beam-towers) · [Ice](#ice-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Beam and Light

**Solar Lance** · Compendium p. 113

3 creeps within 3.5 tiles take 1.3× the hit, through armor.

Chain 130% 3.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Blinding Spotlight | Beam | Control | Specialist | 300 | 66 | 0.5s | 9 | 132 |
| Sunbeam Lance | Beam | Damage | Main | 340 | 107 | 0.5s | 9 | 214 |
| Lighthouse | Light | Control | Main | 300 | 164 | 1s | 7 | 164 |
| Searchlight Lance | Light | Damage | Specialist | 340 | 214 | 1s | 7 | 214 |

- **Blinding Spotlight** · Pierces 3 cells behind at 50%. Slow 25% for 1s. Expose the mark to +10% damage for 1.5s. Light adds +25% above half HP. Setup gives both builders +15% for 2.5s.
- **Sunbeam Lance** · Pierces 3 cells behind at 50%. Each repeated hit on the same target adds 10%, up to +60%. Light adds +25% above half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Lighthouse** · Pierces 2 cells behind at 50%. Slow 15% for 1.5s. Above half HP, roll 50% to stun for 0.35s. Beam adds +1 range. Setup gives both builders +15% for 2.5s.
- **Searchlight Lance** · Pierces 2 cells behind at 50%. Deal +60% above half HP. Beam adds +1 range. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Beam](#beam-towers) · [Light](#light-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Beam and Metal

**Beam Redirection** · Compendium p. 114

It jumps to 2 creeps within 3.5 tiles for the full hit.

Chain 100% 3.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cutting Laser Ward | Beam | Control | Specialist | 300 | 66 | 0.5s | 9 | 132 |
| Cutting Laser | Beam | Damage | Main | 340 | 107 | 0.5s | 9 | 214 |
| Mirror Array | Metal | Control | Main | 300 | 160 | 1s | 6 | 160 |
| Mirror Array Assault | Metal | Damage | Specialist | 340 | 209 | 1s | 6 | 209 |

- **Cutting Laser Ward** · Pierces 3 cells behind at 50%. Slow 25% for 1s. Expose the mark to +10% damage for 1.5s. Metal adds +12% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Cutting Laser** · Pierces 3 cells behind at 50%. Each repeated hit on the same target adds 10%, up to +60%. Metal adds +12% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Mirror Array** · 2 bounces, 2.5 cells, 70% per hop. Slow 20% for 1.5s and shred 20% armor for 3s. Beam adds +1 range. Setup gives both builders +15% for 2.5s.
- **Mirror Array Assault** · 2 bounces, 2.5 cells, 70% per hop. Ignore 6 armor. Roll 25% for a 2.2× critical hit. Beam adds +1 range. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Beam](#beam-towers) · [Metal](#metal-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Beam and Ninja

**Sunder** · Compendium p. 115

2× the hit as bonus damage.

Burst ×2

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Laser Tripwire | Beam | Control | Main | 300 | 74 | 0.5s | 9 | 148 |
| Laser Kunai | Beam | Damage | Specialist | 340 | 96 | 0.5s | 9 | 192 |
| Tripwire Grid | Ninja | Control | Specialist | 300 | 86 | 0.6s | 3.4 | 143.3 |
| Photon Blade | Ninja | Damage | Main | 340 | 138 | 0.6s | 3.4 | 230 |

- **Laser Tripwire** · Pierces 3 cells behind at 50%. Slow 25% for 1s. Expose the mark to +10% damage for 1.5s. Ninja adds +50% every third repeated hit. Setup gives both builders +15% for 2.5s.
- **Laser Kunai** · Pierces 3 cells behind at 50%. Each repeated hit on the same target adds 10%, up to +60%. Ninja adds +50% every third repeated hit. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Tripwire Grid** · Pulse to 3 others at 70%. Slow 35% for 2s. Roll 25% to stun the mark for 0.3s. Beam adds +1 range. Setup gives both builders +15% for 2.5s.
- **Photon Blade** · Pulse to 3 others at 70%. Roll 35% for a 2.5× critical hit. Execute non-bosses below 12% HP. Beam adds +1 range. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Beam](#beam-towers) · [Ninja](#ninja-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Beam and Poison

**Radiation** · Compendium p. 116

Up to 4 creeps within 2 tiles burn for 35% of the hit a second for 3 s.

Burn 35%/s 3s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Sickness Beam | Beam | Control | Specialist | 300 | 66 | 0.5s | 9 | 132 |
| Radiation Ray | Beam | Damage | Main | 340 | 107 | 0.5s | 9 | 214 |
| Sickly Glow | Poison | Control | Main | 300 | 140 | 1s | 8 | 140 |
| Fallout Ray | Poison | Damage | Specialist | 340 | 183 | 1s | 8 | 183 |

- **Sickness Beam** · Pierces 3 cells behind at 50%. Slow 25% for 1s. Expose the mark to +10% damage for 1.5s. Poison adds 12% venom DPS for 4s. Setup gives both builders +15% for 2.5s.
- **Radiation Ray** · Pierces 3 cells behind at 50%. Each repeated hit on the same target adds 10%, up to +60%. Poison adds 12% venom DPS for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Sickly Glow** · 1.4 cell splash at 45%. Slow 35% for 2.5s. Add 15% of the hit to venom DPS for 4s. Beam adds +1 range. Setup gives both builders +15% for 2.5s.
- **Fallout Ray** · 1.4 cell splash at 45%. Add 45% of the hit to venom DPS. Refresh for 4s. Beam adds +1 range. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Beam](#beam-towers) · [Poison](#poison-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Beam and Sports

**Stadium Lights** · Compendium p. 117

Up to 3 creeps within 3.5 tiles take 1.1× the hit, through armor.

Splash 110% 3.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Laser Line Judge | Beam | Control | Specialist | 300 | 66 | 0.5s | 9 | 132 |
| Laser Pitch | Beam | Damage | Main | 340 | 107 | 0.5s | 9 | 214 |
| Laser Tag Arena | Sports | Control | Main | 300 | 144 | 0.9s | 6.5 | 160 |
| Laser Tag Blast | Sports | Damage | Specialist | 340 | 188 | 0.9s | 6.5 | 208.9 |

- **Laser Line Judge** · Pierces 3 cells behind at 50%. Slow 25% for 1s. Expose the mark to +10% damage for 1.5s. Sports adds +3% per streak hit, up to 30%. Setup gives both builders +15% for 2.5s.
- **Laser Pitch** · Pierces 3 cells behind at 50%. Each repeated hit on the same target adds 10%, up to +60%. Sports adds +3% per streak hit, up to 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Laser Tag Arena** · 2 bounces, 2.5 cells, 70% per hop. Roll 30% for a one-cell kick. A three-hit strike stuns for 0.4s. Beam adds +1 range. Setup gives both builders +15% for 2.5s.
- **Laser Tag Blast** · 2 bounces, 2.5 cells, 70% per hop. Consecutive hits add 6%, capped at +60%. Grace is 0.6s beyond the interval. Beam adds +1 range. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Beam](#beam-towers) · [Sports](#sports-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Beam and Stone

**Petrify** · Compendium p. 118

Held 0.6 s, and 20% of its armor cracks for 3 s.

Stun 0.6s / shred 20% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Petrifying Gaze | Beam | Control | Main | 300 | 74 | 0.5s | 9 | 148 |
| Granite Photon Drill | Beam | Damage | Specialist | 340 | 96 | 0.5s | 9 | 192 |
| Borestone Ward | Stone | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Sunstone Crusher | Stone | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |

- **Petrifying Gaze** · Pierces 3 cells behind at 50%. Slow 25% for 1s. Expose the mark to +10% damage for 1.5s. Stone adds 6% armor shred per hit for 4s, capped at 30%. Stone-marked ground targets and up to 3 nearby ground enemies lose 17% armor for 2.5s.
- **Granite Photon Drill** · Pierces 3 cells behind at 50%. Each repeated hit on the same target adds 10%, up to +60%. Stone adds 6% armor shred per hit for 4s, capped at 30%. +30% direct damage against Stone-marked enemies with active armor reduction, +15% against other Stone-marked enemies.
- **Borestone Ward** · Single target. Slow 20% for 1.5s. Shred 15% armor for 3s. Roll 25% to stun for 0.6s. Beam adds +1 range. Beam-marked ground targets lose 20% armor and are slowed 30% for 2.5s.
- **Sunstone Crusher** · Single target. Roll 30% for a 2.3× critical hit. Beam adds +1 range. +30% direct damage against Beam-marked enemies with at least 5 armor, +15% against other Beam-marked enemies.

[Beam](#beam-towers) · [Stone](#stone-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Beam and Tech

**Lock-On** · Compendium p. 119

1.5× the hit as bonus damage, and 50% to up to 4 creeps within 1.2 tiles.

Either builder can prime. Bonus damage uses the triggering hit and applicable effect power.

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Targeting Array | Beam | Control | Specialist | 300 | 66 | 0.5s | 9 | 132 |
| Orbital Laser | Beam | Damage | Main | 340 | 107 | 0.5s | 9 | 214 |
| Laser Fence | Tech | Control | Main | 300 | 236 | 1.6s | 10 | 147.5 |
| Photon Railgun | Tech | Damage | Specialist | 340 | 308 | 1.6s | 10 | 192.5 |

- **Targeting Array** · Pierces 3 cells behind at 50%. Slow 25% for 1s. Expose the mark to +10% damage for 1.5s. Tech adds 4 armor penetration. Tech-marked targets receive 18% exposure for 2s.
- **Orbital Laser** · Pierces 3 cells behind at 50%. Each repeated hit on the same target adds 10%, up to +60%. Tech adds 4 armor penetration. +28% direct damage to exposed Tech-marked enemies, +14% otherwise if marked.
- **Laser Fence** · Pierces 2 cells behind at 60%. Every third shot roots up to three ground creeps within 1 cell for 1s. Beam adds +1 range. Beam-marked ground targets and up to three nearby ground enemies lose 15% armor for 2.5s.
- **Photon Railgun** · Pierces 2 cells behind at 60%. Ignore 8 armor. Hit the furthest advanced creep for +40%. Beam adds +1 range. +30% direct damage against Beam-marked targets with at least 5 armor, +15% otherwise if marked.

[Beam](#beam-towers) · [Tech](#tech-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Beam and Water

**Rainbow** · Compendium p. 120

3 colored rays hit creeps within 3 tiles for the full hit, and it takes 10% more damage for 3 s.

Chain 100% 3 cells / expose 10% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Fog Lamp | Beam | Control | Specialist | 300 | 66 | 0.5s | 9 | 132 |
| Refraction Jet | Beam | Damage | Main | 340 | 107 | 0.5s | 9 | 214 |
| Rainbow Mist | Water | Control | Main | 300 | 160 | 1s | 6 | 160 |
| Steam Lance | Water | Damage | Specialist | 340 | 209 | 1s | 6 | 209 |

- **Fog Lamp** · Pierces 3 cells behind at 50%. Slow 25% for 1s. Expose the mark to +10% damage for 1.5s. Water adds 3s puddle on the ground target. Setup gives both builders +15% for 2.5s.
- **Refraction Jet** · Pierces 3 cells behind at 50%. Each repeated hit on the same target adds 10%, up to +60%. Water adds 3s puddle on the ground target. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Rainbow Mist** · 2 bounces, 2.5 cells, 70% per hop. Slow 30% for 2s. Roll 20% for a one-cell push. Beam adds +1 range. Setup gives both builders +15% for 2.5s.
- **Steam Lance** · 2 bounces, 2.5 cells, 70% per hop. Roll 25% for a 2.5× critical hit. Beam adds +1 range. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Beam](#beam-towers) · [Water](#water-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Beam and Wind

**Mirage** · Compendium p. 121

Up to 4 creeps within 1.5 tiles take 40% of the hit, and it stumbles 0.8 tiles back.

Splash 40% 1.5 cells / push 0.8 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Heat Shimmer Ray | Beam | Control | Specialist | 300 | 66 | 0.5s | 9 | 132 |
| Sunwind Ray | Beam | Damage | Main | 340 | 107 | 0.5s | 9 | 214 |
| Mirage Wind | Wind | Control | Main | 300 | 164 | 1s | 6.5 | 164 |
| Sun Cyclone | Wind | Damage | Specialist | 340 | 214 | 1s | 6.5 | 214 |

- **Heat Shimmer Ray** · Pierces 3 cells behind at 50%. Slow 25% for 1s. Expose the mark to +10% damage for 1.5s. Wind adds 10% slow for 1.5s and +25% vs air. Setup gives both builders +15% for 2.5s.
- **Sunwind Ray** · Pierces 3 cells behind at 50%. Each repeated hit on the same target adds 10%, up to +60%. Wind adds 10% slow for 1.5s and +25% vs air. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Mirage Wind** · Pierces 2 cells behind at 60%. Slow 25% for 2s. Roll 25% to shove the mark back one cell. Beam adds +1 range. Setup gives both builders +15% for 2.5s.
- **Sun Cyclone** · Pierces 2 cells behind at 60%. Deal +80% damage to fliers. Beam adds +1 range. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Beam](#beam-towers) · [Wind](#wind-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Beam and Wood

**Sunshaft** · Compendium p. 122

Up to 3 creeps within 2 tiles take 80% of the hit.

Splash 80% 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Leaf Lens Ward | Beam | Control | Specialist | 300 | 66 | 0.5s | 9 | 132 |
| Leaf Lens | Beam | Damage | Main | 340 | 107 | 0.5s | 9 | 214 |
| Sunshaft Grove | Wood | Control | Main | 300 | 172 | 1.1s | 6 | 156.4 |
| Sunshaft Grove Assault | Wood | Damage | Specialist | 340 | 224 | 1.1s | 6 | 203.6 |

- **Leaf Lens Ward** · Pierces 3 cells behind at 50%. Slow 25% for 1s. Expose the mark to +10% damage for 1.5s. Wood adds 10% damage each second for 4s. Setup gives both builders +15% for 2.5s.
- **Leaf Lens** · Pierces 3 cells behind at 50%. Each repeated hit on the same target adds 10%, up to +60%. Wood adds 10% damage each second for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Sunshaft Grove** · 1.5 cell splash at 55%. Slow 20% for 1.5s. Every third hit roots the mark for 1.2s. Beam adds +1 range. Setup gives both builders +15% for 2.5s.
- **Sunshaft Grove Assault** · 1.5 cell splash at 55%. Plant a seed that deals 30% of hit damage per second for 4s. Beam adds +1 range. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Beam](#beam-towers) · [Wood](#wood-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

---

## Chaos pairings in alphabetical order

[All pairings](#pairing-index) · [Timers and roles](#how-a-pairing-fires) · [Chaos towers](#chaos-towers) · [All guides](#rimewall-guides)

This group contains entries whose first name is Chaos. For partners earlier in the alphabet, use the [full index](#pairing-index). Either builder can trigger a reaction. Marks last 3s and the reaction cooldown is 1s on each target.

[Crystal](#chaos-and-crystal) · [Dark](#chaos-and-dark) · [Earth](#chaos-and-earth) · [Electricity](#chaos-and-electricity) · [Fire](#chaos-and-fire) · [Gem](#chaos-and-gem) · [Gravity](#chaos-and-gravity) · [Ice](#chaos-and-ice) · [Light](#chaos-and-light) · [Metal](#chaos-and-metal) · [Ninja](#chaos-and-ninja) · [Poison](#chaos-and-poison) · [Sports](#chaos-and-sports) · [Stone](#chaos-and-stone) · [Tech](#chaos-and-tech) · [Water](#chaos-and-water) · [Wind](#chaos-and-wind) · [Wood](#chaos-and-wood)

### Chaos and Crystal

**Paradox** · Compendium p. 123

1.5× the hit through armor, and it takes 20% more damage for 3 s.

Burst ×1.5 / expose 20% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Warped Prism | Chaos | Control | Specialist | 300 | 126 | 0.9s | 5 | 140 |
| Void Crystal | Chaos | Damage | Main | 340 | 204 | 0.9s | 5 | 226.7 |
| Broken Mirror | Crystal | Control | Main | 300 | 125 | 0.8s | 5.5 | 156.2 |
| Shattered Glass Storm | Crystal | Damage | Specialist | 340 | 163 | 0.8s | 5.5 | 203.8 |

- **Warped Prism** · 1.3 cell splash at 50%. Slow 15% for 1.5s. Roll 30% for a 0.4s stun and 20% for a half-cell shove. Crystal adds +10% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Void Crystal** · 1.3 cell splash at 50%. Add 40% of each hit through armor. Crystal adds +10% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Broken Mirror** · 2 arcs, 2 cells, 50%. Slow 30% for 2s and expose the mark to +15% damage for 2.5s. Chaos adds 20% extra through armor. Setup gives both builders +15% for 2.5s.
- **Shattered Glass Storm** · 2 arcs, 2 cells, 50%. Add 25% through armor. Double every fourth shot. Chaos adds 20% extra through armor. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Chaos](#chaos-towers) · [Crystal](#crystal-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Chaos and Dark

**Void** · Compendium p. 124

1.6× the hit through armor, and it takes 20% more damage for 3 s.

Burst ×1.6 / expose 20% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Void Snare | Chaos | Control | Specialist | 300 | 126 | 0.9s | 5 | 140 |
| Void Reaper | Chaos | Damage | Main | 340 | 204 | 0.9s | 5 | 226.7 |
| Nightmare | Dark | Control | Main | 300 | 200 | 1s | 5.5 | 200 |
| Nightmare Rift | Dark | Damage | Specialist | 340 | 261 | 1s | 5.5 | 261 |

- **Void Snare** · 1.3 cell splash at 50%. Slow 15% for 1.5s. Roll 30% for a 0.4s stun and 20% for a half-cell shove. Dark adds +25% under half HP. Setup gives both builders +15% for 2.5s.
- **Void Reaper** · 1.3 cell splash at 50%. Add 40% of each hit through armor. Dark adds +25% under half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Nightmare** · Single target. Slow 15% for 1.5s. Below half HP, slow 40% for 2s and roll 25% to push 1 cell. Chaos adds 20% extra through armor. Setup gives both builders +15% for 2.5s.
- **Nightmare Rift** · Single target. Deal +60% below half HP. Execute non-bosses below 10% HP. Chaos adds 20% extra through armor. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Chaos](#chaos-towers) · [Dark](#dark-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Chaos and Earth

**Fault Line** · Compendium p. 125

Up to 6 ground creeps within 2 tiles take 90% of the hit and stumble 0.3 s.

Splash 90% 2 cells / stun 0.3s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Fault Rift | Chaos | Control | Specialist | 300 | 126 | 0.9s | 5 | 140 |
| Rift Quake | Chaos | Damage | Main | 340 | 204 | 0.9s | 5 | 226.7 |
| Fault Line | Earth | Control | Main | 300 | 206 | 1.2s | 4.2 | 171.7 |
| Riftbreaker | Earth | Damage | Specialist | 340 | 269 | 1.2s | 4.2 | 224.2 |

- **Fault Rift** · 1.3 cell splash at 50%. Slow 15% for 1.5s. Roll 30% for a 0.4s stun and 20% for a half-cell shove. Earth adds 12% chance of a 0.3s stun. Earth-marked ground targets are held for 0.5s, bosses or hard-control-immune targets receive a 45% slow for 1s instead.
- **Rift Quake** · 1.3 cell splash at 50%. Add 40% of each hit through armor. Earth adds 12% chance of a 0.3s stun. +26% direct damage against Earth-marked enemies under crowd control, +13% against other Earth-marked enemies.
- **Fault Line** · 1.5 cell splash at 60%. Slow 20% for 1.5s. Every third hit roots the mark for 0.9s. Chaos adds 20% extra through armor. Chaos-marked ground targets start a fault line extending 3 cells behind the target along the shot direction, slowing the target and up to 4 ground enemies on the line by 40% for 2s.
- **Riftbreaker** · 1.5 cell splash at 60%. Shred 25% armor for 3s. Roll 15% for a 0.3s stun. Chaos adds 20% extra through armor. +30% direct damage against Chaos-marked enemies with active armor reduction, +15% against other Chaos-marked enemies.

[Chaos](#chaos-towers) · [Earth](#earth-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Chaos and Electricity

**Entropy** · Compendium p. 126

The attack leaps to 4 creeps within 3 tiles for the full hit, through armor.

Chain 100% 3 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Flux Cage | Chaos | Control | Specialist | 300 | 126 | 0.9s | 5 | 140 |
| Chaos Lightning | Chaos | Damage | Main | 340 | 204 | 0.9s | 5 | 226.7 |
| Overload Field | Electricity | Control | Main | 300 | 109 | 0.7s | 4.8 | 155.7 |
| Unstable Arc | Electricity | Damage | Specialist | 340 | 143 | 0.7s | 4.8 | 204.3 |

- **Flux Cage** · 1.3 cell splash at 50%. Slow 15% for 1.5s. Roll 30% for a 0.4s stun and 20% for a half-cell shove. Electricity adds 30% arc to one extra target within 2.2 cells. Electrically marked ground and air enemies enter stasis for 0.5s, excluding bosses and hold-immune enemies.
- **Chaos Lightning** · 1.3 cell splash at 50%. Add 40% of each hit through armor. Electricity adds 30% arc to one extra target within 2.2 cells. +28% direct damage against electrically marked shielded enemies, +14% otherwise if marked.
- **Overload Field** · 3 arcs, 2.5 cells, 60%. Slow 20% for 1.5s. Roll 35% to stun the primary for 0.35s. Chaos adds 20% extra through armor. Chaos-marked targets and up to two nearby ground or air enemies are held for 0.35s, subject to immunity.
- **Unstable Arc** · 3 arcs, 2.5 cells, 100%. Every fourth shot doubles. Arcs keep full damage. Chaos adds 20% extra through armor. +30% direct damage to shielded Chaos-marked enemies, +15% otherwise if marked.

[Chaos](#chaos-towers) · [Electricity](#electricity-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Chaos and Fire

**Hellfire** · Compendium p. 127

The target burns for 50% of the hit a second for 3 s, and 20% of its armor melts.

Burn 50%/s 3s / shred 20% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cinder Rift | Chaos | Control | Main | 300 | 140 | 0.9s | 5 | 155.6 |
| Rift Blaze | Chaos | Damage | Specialist | 340 | 183 | 0.9s | 5 | 203.3 |
| Bewildering Bonfire | Fire | Control | Specialist | 300 | 126 | 0.9s | 5.5 | 140 |
| Entropy Furnace | Fire | Damage | Main | 340 | 204 | 0.9s | 5.5 | 226.7 |

- **Cinder Rift** · 1.3 cell splash at 50%. Slow 15% for 1.5s. Roll 30% for a 0.4s stun and 20% for a half-cell shove. Fire adds 12% burn per second for 3s. Burning ground targets and up to two nearby ground enemies are held for 0.35s, subject to immunity.
- **Rift Blaze** · 1.3 cell splash at 50%. Add 40% of each hit through armor. Fire adds 12% burn per second for 3s. +28% direct damage to burning targets below half health, +14% otherwise if burning.
- **Bewildering Bonfire** · 1.6 cell splash at 50%. Slow 25% for 1.5s. Roll 20% for a 0.25s ground stun. Chaos adds 20% extra through armor. Chaos-marked ground targets and up to four nearby ground enemies receive 12% exposure for 2s.
- **Entropy Furnace** · 1.6 cell splash at 50%. Burn for 35% of hit damage each second for 3s. Chaos adds 20% extra through armor. +28% direct damage against Chaos-marked targets below half health, +14% otherwise if marked.

[Chaos](#chaos-towers) · [Fire](#fire-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Chaos and Gem

**Flawed Facet** · Compendium p. 128

Up to 4 creeps within 1.5 tiles take 80% of the hit through armor.

Splash 80% 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hex Opal | Chaos | Control | Specialist | 300 | 126 | 0.9s | 5 | 140 |
| Shattered Opal | Chaos | Damage | Main | 340 | 204 | 0.9s | 5 | 226.7 |
| Cursed Gem | Gem | Control | Main | 300 | 200 | 1s | 5.5 | 200 |
| Cursed Shard | Gem | Damage | Specialist | 340 | 261 | 1s | 5.5 | 261 |

- **Hex Opal** · 1.3 cell splash at 50%. Slow 15% for 1.5s. Roll 30% for a 0.4s stun and 20% for a half-cell shove. Gem adds 2g per kill. Setup gives both builders +15% for 2.5s.
- **Shattered Opal** · 1.3 cell splash at 50%. Add 40% of each hit through armor. Gem adds 2g per kill. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Cursed Gem** · Single target. Slow 25% for 1.5s. Roll 25% for a 0.3s stun. Chaos adds 20% extra through armor. Setup gives both builders +15% for 2.5s.
- **Cursed Shard** · Single target. Roll 30% to double damage. Chaos adds 20% extra through armor. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Chaos](#chaos-towers) · [Gem](#gem-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Chaos and Gravity

**Singularity** · Compendium p. 129

Up to 5 ground creeps within 1.5 tiles take 1.2× the hit through armor and are held 0.4 s.

Splash 120% 1.5 cells / stun 0.4s 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Event Horizon Trap | Chaos | Control | Specialist | 300 | 126 | 0.9s | 5 | 140 |
| Singularity Shard | Chaos | Damage | Main | 340 | 204 | 0.9s | 5 | 226.7 |
| Void Anchor | Gravity | Control | Main | 300 | 206 | 1.3s | 4 | 158.5 |
| Entropy Collapse | Gravity | Damage | Specialist | 340 | 269 | 1.3s | 4 | 206.9 |

- **Event Horizon Trap** · 1.3 cell splash at 50%. Slow 15% for 1.5s. Roll 30% for a 0.4s stun and 20% for a half-cell shove. Gravity adds 15% chance of a 0.6-cell push. Gravity-marked ground enemies are held for 0.6s.
- **Singularity Shard** · 1.3 cell splash at 50%. Add 40% of each hit through armor. Gravity adds 15% chance of a 0.6-cell push. +25% direct damage against Gravity-marked enemies.
- **Void Anchor** · Pulse to 5 others at 60%. Slam the mark for 0.5s. Roll 35% to push it back 0.8 cell. Chaos adds 20% extra through armor. Chaos-marked ground targets emit a compression pulse slowing the target and up to four nearby ground enemies by 40% for 2s.
- **Entropy Collapse** · Pulse to 5 others at 60%. Add 4% of current HP, capped at 3× base damage. Chaos adds 20% extra through armor. +20% direct damage against Chaos-marked enemies, before the separate current-HP term.

[Chaos](#chaos-towers) · [Gravity](#gravity-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Chaos and Ice

**Rift Frost** · Compendium p. 130

The hit again through armor, and it freezes solid 0.6 s.

Burst ×1 / freeze 0.6s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Glitch Frost | Chaos | Control | Specialist | 300 | 126 | 0.9s | 5 | 140 |
| Rime Rift | Chaos | Damage | Main | 340 | 204 | 0.9s | 5 | 226.7 |
| Fractured Frost | Ice | Control | Main | 300 | 156 | 1s | 5.5 | 156 |
| Fractured Glacier | Ice | Damage | Specialist | 340 | 204 | 1s | 5.5 | 204 |

- **Glitch Frost** · 1.3 cell splash at 50%. Slow 15% for 1.5s. Roll 30% for a 0.4s stun and 20% for a half-cell shove. Ice adds 15% slow for 1.5s. Chilled ground enemies enter stasis for 0.5s, excluding bosses and hold-immune enemies.
- **Rime Rift** · 1.3 cell splash at 50%. Add 40% of each hit through armor. Ice adds 15% slow for 1.5s. +28% direct damage against frozen enemies, +14% against chilled enemies.
- **Fractured Frost** · 1.4 cell splash at 50%. Slow 40% for 2s. Every fourth hit freezes for 0.8s. Chaos adds 20% extra through armor. Chaos-marked ground enemies freeze for 0.7s, or receive the immunity fallback slow.
- **Fractured Glacier** · 1.4 cell splash at 50%. Slow 20% for 1.5s. Deal +80% to controlled targets. Chaos adds 20% extra through armor. +30% direct damage against frozen Chaos-marked targets, +15% otherwise if marked.

[Chaos](#chaos-towers) · [Ice](#ice-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Chaos and Light

**Eclipse** · Compendium p. 131

1.2× the hit through armor, and up to 4 ground creeps nearby are stunned 0.5 s.

Burst ×1.2 / stun 0.5s 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Corrupted Glare | Chaos | Control | Specialist | 300 | 126 | 0.9s | 5 | 140 |
| Corrupted Sun | Chaos | Damage | Main | 340 | 204 | 0.9s | 5 | 226.7 |
| Eclipse Lamp | Light | Control | Main | 300 | 164 | 1s | 6 | 164 |
| Eclipse Strike | Light | Damage | Specialist | 340 | 214 | 1s | 6 | 214 |

- **Corrupted Glare** · 1.3 cell splash at 50%. Slow 15% for 1.5s. Roll 30% for a 0.4s stun and 20% for a half-cell shove. Light adds +25% above half HP. Setup gives both builders +15% for 2.5s.
- **Corrupted Sun** · 1.3 cell splash at 50%. Add 40% of each hit through armor. Light adds +25% above half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Eclipse Lamp** · Pierces 2 cells behind at 50%. Slow 15% for 1.5s. Above half HP, roll 50% to stun for 0.35s. Chaos adds 20% extra through armor. Setup gives both builders +15% for 2.5s.
- **Eclipse Strike** · Pierces 2 cells behind at 50%. Deal +60% above half HP. Chaos adds 20% extra through armor. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Chaos](#chaos-towers) · [Light](#light-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Chaos and Metal

**Warped Metal** · Compendium p. 132

Up to 3 creeps within 2.5 tiles take 60% of the hit, through armor.

Splash 60% 2.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Rift Shrapnel Ward | Chaos | Control | Specialist | 300 | 126 | 0.9s | 5 | 140 |
| Rift Shrapnel | Chaos | Damage | Main | 340 | 204 | 0.9s | 5 | 226.7 |
| Warped Alloy | Metal | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Warped Alloy Assault | Metal | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |

- **Rift Shrapnel Ward** · 1.3 cell splash at 50%. Slow 15% for 1.5s. Roll 30% for a 0.4s stun and 20% for a half-cell shove. Metal adds +12% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Rift Shrapnel** · 1.3 cell splash at 50%. Add 40% of each hit through armor. Metal adds +12% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Warped Alloy** · 2 bounces, 2.5 cells, 70% per hop. Slow 20% for 1.5s and shred 20% armor for 3s. Chaos adds 20% extra through armor. Setup gives both builders +15% for 2.5s.
- **Warped Alloy Assault** · 2 bounces, 2.5 cells, 70% per hop. Ignore 6 armor. Roll 25% for a 2.2× critical hit. Chaos adds 20% extra through armor. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Chaos](#chaos-towers) · [Metal](#metal-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Chaos and Ninja

**Rift Strike** · Compendium p. 133

2.2× the hit as bonus damage, ignoring armor.

Burst ×2.2

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Shadow Clone Rift | Chaos | Control | Main | 300 | 140 | 0.9s | 5 | 155.6 |
| Phantom Strike | Chaos | Damage | Specialist | 340 | 183 | 0.9s | 5 | 203.3 |
| Smoke Bomb Rift | Ninja | Control | Specialist | 300 | 97 | 0.6s | 2.4 | 161.7 |
| Chaos Blade | Ninja | Damage | Main | 340 | 157 | 0.6s | 2.4 | 261.7 |

- **Shadow Clone Rift** · 1.3 cell splash at 50%. Slow 15% for 1.5s. Roll 30% for a 0.4s stun and 20% for a half-cell shove. Ninja adds +50% every third repeated hit. Setup gives both builders +15% for 2.5s.
- **Phantom Strike** · 1.3 cell splash at 50%. Add 40% of each hit through armor. Ninja adds +50% every third repeated hit. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Smoke Bomb Rift** · Pulse to 3 others at 70%. Slow 35% for 2s. Roll 25% to stun the mark for 0.3s. Chaos adds 20% extra through armor. Setup gives both builders +15% for 2.5s.
- **Chaos Blade** · Pulse to 3 others at 70%. Roll 35% for a 2.5× critical hit. Execute non-bosses below 12% HP. Chaos adds 20% extra through armor. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Chaos](#chaos-towers) · [Ninja](#ninja-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Chaos and Poison

**Corruption** · Compendium p. 134

Up to 4 creeps within 1.5 tiles take 60% of the hit as venom, and its armor loses 20%.

Venom 60%/s 4s 1.5 cells / shred 20% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Rot Field | Chaos | Control | Specialist | 300 | 126 | 0.9s | 5 | 140 |
| Entropy Spore | Chaos | Damage | Main | 340 | 204 | 0.9s | 5 | 226.7 |
| Mutagen Vat | Poison | Control | Main | 300 | 156 | 1s | 7 | 156 |
| Mutation Burst | Poison | Damage | Specialist | 340 | 204 | 1s | 7 | 204 |

- **Rot Field** · 1.3 cell splash at 50%. Slow 15% for 1.5s. Roll 30% for a 0.4s stun and 20% for a half-cell shove. Poison adds 12% venom DPS for 4s. Setup gives both builders +15% for 2.5s.
- **Entropy Spore** · 1.3 cell splash at 50%. Add 40% of each hit through armor. Poison adds 12% venom DPS for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Mutagen Vat** · 1.4 cell splash at 45%. Slow 35% for 2.5s. Add 15% of the hit to venom DPS for 4s. Chaos adds 20% extra through armor. Setup gives both builders +15% for 2.5s.
- **Mutation Burst** · 1.4 cell splash at 45%. Add 45% of the hit to venom DPS. Refresh for 4s. Chaos adds 20% extra through armor. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Chaos](#chaos-towers) · [Poison](#poison-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Chaos and Sports

**Wild Pitch** · Compendium p. 135

Up to 4 creeps within 3 tiles take 70% of the hit, through armor.

Splash 70% 3 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Screwball Trap | Chaos | Control | Specialist | 300 | 126 | 0.9s | 5 | 140 |
| Knuckleball | Chaos | Damage | Main | 340 | 204 | 0.9s | 5 | 226.7 |
| Wild Pitch Mound | Sports | Control | Main | 300 | 144 | 0.9s | 5.5 | 160 |
| Wild Pitch Smash | Sports | Damage | Specialist | 340 | 188 | 0.9s | 5.5 | 208.9 |

- **Screwball Trap** · 1.3 cell splash at 50%. Slow 15% for 1.5s. Roll 30% for a 0.4s stun and 20% for a half-cell shove. Sports adds +3% per streak hit, up to 30%. Setup gives both builders +15% for 2.5s.
- **Knuckleball** · 1.3 cell splash at 50%. Add 40% of each hit through armor. Sports adds +3% per streak hit, up to 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Wild Pitch Mound** · 2 bounces, 2.5 cells, 70% per hop. Roll 30% for a one-cell kick. A three-hit strike stuns for 0.4s. Chaos adds 20% extra through armor. Setup gives both builders +15% for 2.5s.
- **Wild Pitch Smash** · 2 bounces, 2.5 cells, 70% per hop. Consecutive hits add 6%, capped at +60%. Grace is 0.6s beyond the interval. Chaos adds 20% extra through armor. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Chaos](#chaos-towers) · [Sports](#sports-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Chaos and Stone

**Shatterpoint** · Compendium p. 136

1.8× the hit through armor, and 30% of its armor cracks for 3 s.

Burst ×1.8 / shred 30% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Fracture Rift | Chaos | Control | Specialist | 300 | 126 | 0.9s | 5 | 140 |
| Shattered Rune | Chaos | Damage | Main | 340 | 204 | 0.9s | 5 | 226.7 |
| Cursed Statue | Stone | Control | Main | 300 | 220 | 1s | 4.5 | 220 |
| Entropy Maul | Stone | Damage | Specialist | 340 | 287 | 1s | 4.5 | 287 |

- **Fracture Rift** · 1.3 cell splash at 50%. Slow 15% for 1.5s. Roll 30% for a 0.4s stun and 20% for a half-cell shove. Stone adds 6% armor shred per hit for 4s, capped at 30%. Stone-marked ground targets and up to 3 nearby ground enemies receive 12% exposure for 2.5s.
- **Shattered Rune** · 1.3 cell splash at 50%. Add 40% of each hit through armor. Stone adds 6% armor shred per hit for 4s, capped at 30%. +26% direct damage against Stone-marked enemies with active armor reduction, +13% against other Stone-marked enemies.
- **Cursed Statue** · Single target. Slow 20% for 1.5s. Shred 15% armor for 3s. Roll 25% to stun for 0.6s. Chaos adds 20% extra through armor. Chaos-marked ground targets are held for 0.55s, bosses or hard-control-immune targets receive a 45% slow for 1.1s instead.
- **Entropy Maul** · Single target. Roll 30% for a 2.3× critical hit. Chaos adds 20% extra through armor. +30% direct damage against Chaos-marked enemies with at least 5 armor, +15% against other Chaos-marked enemies.

[Chaos](#chaos-towers) · [Stone](#stone-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Chaos and Tech

**Glitch** · Compendium p. 137

The target locks up for 0.6 s and takes 20% more damage for 3 s.

Stun 0.6s / expose 20% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Glitch Field | Chaos | Control | Specialist | 300 | 126 | 0.9s | 5 | 140 |
| Null Reactor | Chaos | Damage | Main | 340 | 204 | 0.9s | 5 | 226.7 |
| Glitch Trap | Tech | Control | Main | 300 | 236 | 1.6s | 9 | 147.5 |
| Antimatter Rail | Tech | Damage | Specialist | 340 | 308 | 1.6s | 9 | 192.5 |

- **Glitch Field** · 1.3 cell splash at 50%. Slow 15% for 1.5s. Roll 30% for a 0.4s stun and 20% for a half-cell shove. Tech adds 4 armor penetration. Tech-marked ground targets enter stasis for 0.5s, excluding bosses and hold-immune enemies.
- **Null Reactor** · 1.3 cell splash at 50%. Add 40% of each hit through armor. Tech adds 4 armor penetration. +25% direct damage to Tech-marked targets with at least 5 armor, +12.5% otherwise if marked.
- **Glitch Trap** · Pierces 2 cells behind at 60%. Every third shot roots up to three ground creeps within 1 cell for 1s. Chaos adds 20% extra through armor. Chaos-marked targets and up to three nearby enemies including air receive 12% exposure for 2s.
- **Antimatter Rail** · Pierces 2 cells behind at 60%. Ignore 8 armor. Hit the furthest advanced creep for +40%. Chaos adds 20% extra through armor. +30% direct damage to shielded Chaos-marked targets, +15% otherwise if marked.

[Chaos](#chaos-towers) · [Tech](#tech-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Chaos and Water

**Acid Rain** · Compendium p. 138

Up to 5 creeps within 2 tiles take 50% of the hit as venom, and its armor loses 25%.

Venom 50%/s 4s 2 cells / shred 25% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Abyssal Snare | Chaos | Control | Specialist | 300 | 126 | 0.9s | 5 | 140 |
| Black Tide | Chaos | Damage | Main | 340 | 204 | 0.9s | 5 | 226.7 |
| Whirlpool Rift | Water | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Abyssal Torrent | Water | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |

- **Abyssal Snare** · 1.3 cell splash at 50%. Slow 15% for 1.5s. Roll 30% for a 0.4s stun and 20% for a half-cell shove. Water adds 3s puddle on the ground target. Wet ground targets are pushed back 0.7 cells, excluding bosses.
- **Black Tide** · 1.3 cell splash at 50%. Add 40% of each hit through armor. Water adds 3s puddle on the ground target. +28% direct damage against wet enemies.
- **Whirlpool Rift** · 2 bounces, 2.5 cells, 70% per hop. Slow 30% for 2s. Roll 20% for a one-cell push. Chaos adds 20% extra through armor. Chaos-marked ground targets leave puddles for 3s.
- **Abyssal Torrent** · 2 bounces, 2.5 cells, 70% per hop. Roll 25% for a 2.5× critical hit. Chaos adds 20% extra through armor. +30% direct damage against wet Chaos-marked enemies, +15% otherwise if marked.

[Chaos](#chaos-towers) · [Water](#water-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Chaos and Wind

**Warp Gale** · Compendium p. 139

The target is thrown 1.5 tiles back, and up to 3 creeps nearby take 60% of the hit through armor.

Splash 60% 1.5 cells / push 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dizzy Vortex | Chaos | Control | Specialist | 300 | 126 | 0.9s | 5 | 140 |
| Warp Gust | Chaos | Damage | Main | 340 | 204 | 0.9s | 5 | 226.7 |
| Chaos Cyclone | Wind | Control | Main | 300 | 164 | 1s | 5.5 | 164 |
| Rift Tornado | Wind | Damage | Specialist | 340 | 214 | 1s | 5.5 | 214 |

- **Dizzy Vortex** · 1.3 cell splash at 50%. Slow 15% for 1.5s. Roll 30% for a 0.4s stun and 20% for a half-cell shove. Wind adds 10% slow for 1.5s and +25% vs air. Setup gives both builders +15% for 2.5s.
- **Warp Gust** · 1.3 cell splash at 50%. Add 40% of each hit through armor. Wind adds 10% slow for 1.5s and +25% vs air. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Chaos Cyclone** · Pierces 2 cells behind at 60%. Slow 25% for 2s. Roll 25% to shove the mark back one cell. Chaos adds 20% extra through armor. Setup gives both builders +15% for 2.5s.
- **Rift Tornado** · Pierces 2 cells behind at 60%. Deal +80% damage to fliers. Chaos adds 20% extra through armor. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Chaos](#chaos-towers) · [Wind](#wind-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Chaos and Wood

**Overgrowth** · Compendium p. 140

Up to 4 creeps within 2 tiles take 50% of the hit through armor, and it is slowed 25% for 2 s.

Splash 50% 2 cells / slow 25% 2s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Wildgrowth Rift Ward | Chaos | Control | Specialist | 300 | 126 | 0.9s | 5 | 140 |
| Wildgrowth Rift | Chaos | Damage | Main | 340 | 204 | 0.9s | 5 | 226.7 |
| Twisted Grove | Wood | Control | Main | 300 | 172 | 1.1s | 5 | 156.4 |
| Twisted Grove Assault | Wood | Damage | Specialist | 340 | 224 | 1.1s | 5 | 203.6 |

- **Wildgrowth Rift Ward** · 1.3 cell splash at 50%. Slow 15% for 1.5s. Roll 30% for a 0.4s stun and 20% for a half-cell shove. Wood adds 10% damage each second for 4s. Setup gives both builders +15% for 2.5s.
- **Wildgrowth Rift** · 1.3 cell splash at 50%. Add 40% of each hit through armor. Wood adds 10% damage each second for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Twisted Grove** · 1.5 cell splash at 55%. Slow 20% for 1.5s. Every third hit roots the mark for 1.2s. Chaos adds 20% extra through armor. Setup gives both builders +15% for 2.5s.
- **Twisted Grove Assault** · 1.5 cell splash at 55%. Plant a seed that deals 30% of hit damage per second for 4s. Chaos adds 20% extra through armor. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Chaos](#chaos-towers) · [Wood](#wood-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

---

## Crystal pairings in alphabetical order

[All pairings](#pairing-index) · [Timers and roles](#how-a-pairing-fires) · [Crystal towers](#crystal-towers) · [All guides](#rimewall-guides)

This group contains entries whose first name is Crystal. For partners earlier in the alphabet, use the [full index](#pairing-index). Either builder can trigger a reaction. Marks last 3s and the reaction cooldown is 1s on each target.

[Dark](#crystal-and-dark) · [Earth](#crystal-and-earth) · [Electricity](#crystal-and-electricity) · [Fire](#crystal-and-fire) · [Gem](#crystal-and-gem) · [Gravity](#crystal-and-gravity) · [Ice](#crystal-and-ice) · [Light](#crystal-and-light) · [Metal](#crystal-and-metal) · [Ninja](#crystal-and-ninja) · [Poison](#crystal-and-poison) · [Sports](#crystal-and-sports) · [Stone](#crystal-and-stone) · [Tech](#crystal-and-tech) · [Water](#crystal-and-water) · [Wind](#crystal-and-wind) · [Wood](#crystal-and-wood)

### Crystal and Dark

**Obsidian** · Compendium p. 141

1.5× the hit as bonus damage, and 2 creeps within 2 tiles take 60%.

Burst ×1.5 / chain 60% 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Obsidian Mirror | Crystal | Control | Main | 300 | 125 | 0.8s | 5.5 | 156.2 |
| Obsidian Spear | Crystal | Damage | Specialist | 340 | 163 | 0.8s | 5.5 | 203.8 |
| Shadow Lattice | Dark | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Shadow Shard | Dark | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |

- **Obsidian Mirror** · 2 arcs, 2 cells, 50%. Slow 30% for 2s and expose the mark to +15% damage for 2.5s. Dark adds +25% under half HP. Setup gives both builders +15% for 2.5s.
- **Obsidian Spear** · 2 arcs, 2 cells, 50%. Add 25% through armor. Double every fourth shot. Dark adds +25% under half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Shadow Lattice** · Single target. Slow 15% for 1.5s. Below half HP, slow 40% for 2s and roll 25% to push 1 cell. Crystal adds +10% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Shadow Shard** · Single target. Deal +60% below half HP. Execute non-bosses below 10% HP. Crystal adds +10% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Crystal](#crystal-towers) · [Dark](#dark-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Crystal and Earth

**Geode** · Compendium p. 142

1.6× the hit as bonus damage, and shards hit 3 creeps within 2 tiles for 60%.

Burst ×1.6 / chain 60% 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Geode Lattice | Crystal | Control | Specialist | 300 | 112 | 0.8s | 5.5 | 140 |
| Quartz Quake | Crystal | Damage | Main | 340 | 181 | 0.8s | 5.5 | 226.2 |
| Geode Trap | Earth | Control | Main | 300 | 206 | 1.2s | 4.2 | 171.7 |
| Geode Splitter | Earth | Damage | Specialist | 340 | 269 | 1.2s | 4.2 | 224.2 |

- **Geode Lattice** · 2 arcs, 2 cells, 50%. Slow 30% for 2s and expose the mark to +15% damage for 2.5s. Earth adds 12% chance of a 0.3s stun. Earth-marked ground targets and up to 3 nearby ground enemies receive 14% exposure for 2.5s.
- **Quartz Quake** · 2 arcs, 2 cells, 50%. Add 25% through armor. Double every fourth shot. Earth adds 12% chance of a 0.3s stun. +30% direct damage against Earth-marked enemies with at least 5 armor, +15% against other Earth-marked enemies.
- **Geode Trap** · 1.5 cell splash at 60%. Slow 20% for 1.5s. Every third hit roots the mark for 0.9s. Crystal adds +10% incoming damage for 2s. Crystal-marked ground targets and up to 3 nearby ground enemies lose 16% armor for 2.5s.
- **Geode Splitter** · 1.5 cell splash at 60%. Shred 25% armor for 3s. Roll 15% for a 0.3s stun. Crystal adds +10% incoming damage for 2s. +28% direct damage against Crystal-marked enemies with active exposure, +14% against other Crystal-marked enemies.

[Crystal](#crystal-towers) · [Earth](#earth-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Crystal and Electricity

**Amplify** · Compendium p. 143

The full hit as bonus damage, and it takes 25% more damage from everything for 3 s.

Burst ×1 / expose 25% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Charge Lattice | Crystal | Control | Specialist | 300 | 112 | 0.8s | 5.5 | 140 |
| Lightning Prism | Crystal | Damage | Main | 340 | 181 | 0.8s | 5.5 | 226.2 |
| Quartz Oscillator | Electricity | Control | Main | 300 | 109 | 0.7s | 4.8 | 155.7 |
| Piezo Arc | Electricity | Damage | Specialist | 340 | 143 | 0.7s | 4.8 | 204.3 |

- **Charge Lattice** · 2 arcs, 2 cells, 50%. Slow 30% for 2s and expose the mark to +15% damage for 2.5s. Electricity adds 30% arc to one extra target within 2.2 cells. Electrically marked targets receive 18% exposure for 2.5s.
- **Lightning Prism** · 2 arcs, 2 cells, 50%. Add 25% through armor. Double every fourth shot. Electricity adds 30% arc to one extra target within 2.2 cells. +30% direct damage against electrically marked shielded targets, +15% otherwise if marked.
- **Quartz Oscillator** · 3 arcs, 2.5 cells, 60%. Slow 20% for 1.5s. Roll 35% to stun the primary for 0.35s. Crystal adds +10% incoming damage for 2s. Crystal-marked targets trigger a short stun on the target and up to two nearby enemies including air, each must pass hold immunity.
- **Piezo Arc** · 3 arcs, 2.5 cells, 100%. Every fourth shot doubles. Arcs keep full damage. Crystal adds +10% incoming damage for 2s. +28% direct damage to exposed Crystal-marked enemies, +14% otherwise if marked.

[Crystal](#crystal-towers) · [Electricity](#electricity-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Crystal and Fire

**Supernova** · Compendium p. 144

Up to 5 creeps within 2 tiles take 1.2× the hit, ignoring armor.

Splash 120% 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Heat Mirage Prism | Crystal | Control | Main | 300 | 125 | 0.8s | 5.5 | 156.2 |
| Solar Prism | Crystal | Damage | Specialist | 340 | 163 | 0.8s | 5.5 | 203.8 |
| Slag Glass Snare | Fire | Control | Specialist | 300 | 126 | 0.9s | 5.5 | 140 |
| Ruby Flare | Fire | Damage | Main | 340 | 204 | 0.9s | 5.5 | 226.7 |

- **Heat Mirage Prism** · 2 arcs, 2 cells, 50%. Slow 30% for 2s and expose the mark to +15% damage for 2.5s. Fire adds 12% burn per second for 3s. Burning ground targets and up to three nearby ground enemies receive 14% exposure for 2s.
- **Solar Prism** · 2 arcs, 2 cells, 50%. Add 25% through armor. Double every fourth shot. Fire adds 12% burn per second for 3s. +28% direct damage against burning enemies with at least 5 armor, +14% otherwise if burning.
- **Slag Glass Snare** · 1.6 cell splash at 50%. Slow 25% for 1.5s. Roll 20% for a 0.25s ground stun. Crystal adds +10% incoming damage for 2s. Crystal-marked targets lose 18% armor for 3s.
- **Ruby Flare** · 1.6 cell splash at 50%. Burn for 35% of hit damage each second for 3s. Crystal adds +10% incoming damage for 2s. +30% direct damage to exposed Crystal-marked targets, +15% otherwise if marked.

[Crystal](#crystal-towers) · [Fire](#fire-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Crystal and Gem

**Brilliance** · Compendium p. 145

4 creeps within 3 tiles take the full hit, and it takes 15% more damage for 3 s.

Chain 100% 3 cells / expose 15% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Resonance Cage | Crystal | Control | Specialist | 300 | 112 | 0.8s | 5.5 | 140 |
| Gem Lattice | Crystal | Damage | Main | 340 | 181 | 0.8s | 5.5 | 226.2 |
| Faceted Snare | Gem | Control | Main | 300 | 200 | 1s | 5.5 | 200 |
| Resonant Facet | Gem | Damage | Specialist | 340 | 261 | 1s | 5.5 | 261 |

- **Resonance Cage** · 2 arcs, 2 cells, 50%. Slow 30% for 2s and expose the mark to +15% damage for 2.5s. Gem adds 2g per kill. Gem-marked enemies receive 15% exposure for 2.5s.
- **Gem Lattice** · 2 arcs, 2 cells, 50%. Add 25% through armor. Double every fourth shot. Gem adds 2g per kill. +25% direct damage against Gem-marked shielded enemies, +12.5% against other Gem-marked enemies.
- **Faceted Snare** · Single target. Slow 25% for 1.5s. Roll 25% for a 0.3s stun. Crystal adds +10% incoming damage for 2s. Crystal-marked ground enemies are held for 0.55s.
- **Resonant Facet** · Single target. Roll 30% to double damage. Crystal adds +10% incoming damage for 2s. +25% direct damage against exposed enemies.

[Crystal](#crystal-towers) · [Gem](#gem-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Crystal and Gravity

**Collapse** · Compendium p. 146

2× the hit as bonus damage, and 70% to up to 4 creeps within 1.5 tiles.

Burst ×2 / splash 70% 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dense Crystal Well | Crystal | Control | Specialist | 300 | 112 | 0.8s | 5.5 | 140 |
| Neutron Shard | Crystal | Damage | Main | 340 | 181 | 0.8s | 5.5 | 226.2 |
| Crystal Singularity | Gravity | Control | Main | 300 | 206 | 1.3s | 4 | 158.5 |
| Shard Collapse | Gravity | Damage | Specialist | 340 | 269 | 1.3s | 4 | 206.9 |

- **Dense Crystal Well** · 2 arcs, 2 cells, 50%. Slow 30% for 2s and expose the mark to +15% damage for 2.5s. Gravity adds 15% chance of a 0.6-cell push. Setup gives both builders +15% for 2.5s.
- **Neutron Shard** · 2 arcs, 2 cells, 50%. Add 25% through armor. Double every fourth shot. Gravity adds 15% chance of a 0.6-cell push. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Crystal Singularity** · Pulse to 5 others at 60%. Slam the mark for 0.5s. Roll 35% to push it back 0.8 cell. Crystal adds +10% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Shard Collapse** · Pulse to 5 others at 60%. Add 4% of current HP, capped at 3× base damage. Crystal adds +10% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Crystal](#crystal-towers) · [Gravity](#gravity-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Crystal and Ice

**Diamond Dust** · Compendium p. 147

Up to 5 creeps within 2 tiles take 70% of the hit through armor and are slowed 25%.

Splash 70% 2 cells / slow 25% 2s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Frost Lattice | Crystal | Control | Specialist | 300 | 112 | 0.8s | 5.5 | 140 |
| Frost Geode | Crystal | Damage | Main | 340 | 181 | 0.8s | 5.5 | 226.2 |
| Rime Prism | Ice | Control | Main | 300 | 156 | 1s | 5.5 | 156 |
| Diamond Frost | Ice | Damage | Specialist | 340 | 204 | 1s | 5.5 | 204 |

- **Frost Lattice** · 2 arcs, 2 cells, 50%. Slow 30% for 2s and expose the mark to +15% damage for 2.5s. Ice adds 15% slow for 1.5s. Chilled ground targets and up to three nearby ground enemies receive 13% exposure for 2.5s.
- **Frost Geode** · 2 arcs, 2 cells, 50%. Add 25% through armor. Double every fourth shot. Ice adds 15% slow for 1.5s. +28% direct damage to frozen targets, +14% against chilled targets.
- **Rime Prism** · 1.4 cell splash at 50%. Slow 40% for 2s. Every fourth hit freezes for 0.8s. Crystal adds +10% incoming damage for 2s. Crystal-marked ground enemies freeze for 0.65s, or receive the immunity fallback slow.
- **Diamond Frost** · 1.4 cell splash at 50%. Slow 20% for 1.5s. Deal +80% to controlled targets. Crystal adds +10% incoming damage for 2s. +30% direct damage to frozen Crystal-marked targets, +15% otherwise if marked.

[Crystal](#crystal-towers) · [Ice](#ice-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Crystal and Light

**Halo** · Compendium p. 148

The target takes 25% more damage for 3 s, and 3 creeps within 2 tiles take 70% of the hit.

Chain 70% 2 cells / expose 25% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Kaleidoscope | Crystal | Control | Main | 300 | 125 | 0.8s | 5.5 | 156.2 |
| Prism Flash | Crystal | Damage | Specialist | 340 | 163 | 0.8s | 5.5 | 203.8 |
| Halo Prism | Light | Control | Specialist | 300 | 148 | 1s | 6 | 148 |
| Sunstone Prism | Light | Damage | Main | 340 | 238 | 1s | 6 | 238 |

- **Kaleidoscope** · 2 arcs, 2 cells, 50%. Slow 30% for 2s and expose the mark to +15% damage for 2.5s. Light adds +25% above half HP. Setup gives both builders +15% for 2.5s.
- **Prism Flash** · 2 arcs, 2 cells, 50%. Add 25% through armor. Double every fourth shot. Light adds +25% above half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Halo Prism** · Pierces 2 cells behind at 50%. Slow 15% for 1.5s. Above half HP, roll 50% to stun for 0.35s. Crystal adds +10% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Sunstone Prism** · Pierces 2 cells behind at 50%. Deal +60% above half HP. Crystal adds +10% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Crystal](#crystal-towers) · [Light](#light-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Crystal and Metal

**Alloy Lattice** · Compendium p. 149

3 creeps within 2.5 tiles take 60% of the hit, and 20% of its armor cracks for 3 s.

Chain 60% 2.5 cells / shred 20% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Chrome Geode | Crystal | Control | Main | 300 | 125 | 0.8s | 5.5 | 156.2 |
| Chrome Geode Assault | Crystal | Damage | Specialist | 340 | 163 | 0.8s | 5.5 | 203.8 |
| Alloy Prism Ward | Metal | Control | Specialist | 300 | 144 | 1s | 5 | 144 |
| Alloy Prism | Metal | Damage | Main | 340 | 232 | 1s | 5 | 232 |

- **Chrome Geode** · 2 arcs, 2 cells, 50%. Slow 30% for 2s and expose the mark to +15% damage for 2.5s. Metal adds +12% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Chrome Geode Assault** · 2 arcs, 2 cells, 50%. Add 25% through armor. Double every fourth shot. Metal adds +12% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Alloy Prism Ward** · 2 bounces, 2.5 cells, 70% per hop. Slow 20% for 1.5s and shred 20% armor for 3s. Crystal adds +10% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Alloy Prism** · 2 bounces, 2.5 cells, 70% per hop. Ignore 6 armor. Roll 25% for a 2.2× critical hit. Crystal adds +10% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Crystal](#crystal-towers) · [Metal](#metal-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Crystal and Ninja

**Resonance** · Compendium p. 150

The target takes 20% more damage from everything for 3 s (up to 40% from a high-rank tower).

Either builder can prime. Bonus damage uses the triggering hit and applicable effect power.

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mirror Dojo | Crystal | Control | Main | 300 | 125 | 0.8s | 5.5 | 156.2 |
| Mirror Blade | Crystal | Damage | Specialist | 340 | 163 | 0.8s | 5.5 | 203.8 |
| Glass Caltrops | Ninja | Control | Specialist | 300 | 97 | 0.6s | 2.4 | 161.7 |
| Glass Blade | Ninja | Damage | Main | 340 | 157 | 0.6s | 2.4 | 261.7 |

- **Mirror Dojo** · 2 arcs, 2 cells, 50%. Slow 30% for 2s and expose the mark to +15% damage for 2.5s. Ninja adds +50% every third repeated hit. Setup gives both builders +15% for 2.5s.
- **Mirror Blade** · 2 arcs, 2 cells, 50%. Add 25% through armor. Double every fourth shot. Ninja adds +50% every third repeated hit. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Glass Caltrops** · Pulse to 3 others at 70%. Slow 35% for 2s. Roll 25% to stun the mark for 0.3s. Crystal adds +10% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Glass Blade** · Pulse to 3 others at 70%. Roll 35% for a 2.5× critical hit. Execute non-bosses below 12% HP. Crystal adds +10% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Crystal](#crystal-towers) · [Ninja](#ninja-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Crystal and Poison

**Toxic Bloom** · Compendium p. 151

Up to 5 creeps within 2 tiles take 40% of the hit as venom and are marked by Poison.

Venom 40%/s 4s 2 cells / mark Poison 3s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Venom Glass Trap | Crystal | Control | Specialist | 300 | 112 | 0.8s | 5.5 | 140 |
| Venom Prism | Crystal | Damage | Main | 340 | 181 | 0.8s | 5.5 | 226.2 |
| Toxic Geode | Poison | Control | Main | 300 | 156 | 1s | 7 | 156 |
| Acid Geode | Poison | Damage | Specialist | 340 | 204 | 1s | 7 | 204 |

- **Venom Glass Trap** · 2 arcs, 2 cells, 50%. Slow 30% for 2s and expose the mark to +15% damage for 2.5s. Poison adds 12% venom DPS for 4s. Setup gives both builders +15% for 2.5s.
- **Venom Prism** · 2 arcs, 2 cells, 50%. Add 25% through armor. Double every fourth shot. Poison adds 12% venom DPS for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Toxic Geode** · 1.4 cell splash at 45%. Slow 35% for 2.5s. Add 15% of the hit to venom DPS for 4s. Crystal adds +10% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Acid Geode** · 1.4 cell splash at 45%. Add 45% of the hit to venom DPS. Refresh for 4s. Crystal adds +10% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Crystal](#crystal-towers) · [Poison](#poison-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Crystal and Sports

**Trophy** · Compendium p. 152

1.5× the hit as bonus damage, and 3 creeps within 2 tiles take 50%.

Burst ×1.5 / chain 50% 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Trophy Shelf Snare | Crystal | Control | Specialist | 300 | 112 | 0.8s | 5.5 | 140 |
| Trophy Cannon | Crystal | Damage | Main | 340 | 181 | 0.8s | 5.5 | 226.2 |
| Glass Court | Sports | Control | Main | 300 | 144 | 0.9s | 5.5 | 160 |
| Glass Court Smash | Sports | Damage | Specialist | 340 | 188 | 0.9s | 5.5 | 208.9 |

- **Trophy Shelf Snare** · 2 arcs, 2 cells, 50%. Slow 30% for 2s and expose the mark to +15% damage for 2.5s. Sports adds +3% per streak hit, up to 30%. Setup gives both builders +15% for 2.5s.
- **Trophy Cannon** · 2 arcs, 2 cells, 50%. Add 25% through armor. Double every fourth shot. Sports adds +3% per streak hit, up to 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Glass Court** · 2 bounces, 2.5 cells, 70% per hop. Roll 30% for a one-cell kick. A three-hit strike stuns for 0.4s. Crystal adds +10% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Glass Court Smash** · 2 bounces, 2.5 cells, 70% per hop. Consecutive hits add 6%, capped at +60%. Grace is 0.6s beyond the interval. Crystal adds +10% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Crystal](#crystal-towers) · [Sports](#sports-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Crystal and Stone

**Crystallize** · Compendium p. 153

The full hit as bonus damage, and it takes 20% more damage for 3 s.

Burst ×1 / expose 20% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Petrified Lattice | Crystal | Control | Main | 300 | 125 | 0.8s | 5.5 | 156.2 |
| Bedrock Prism | Crystal | Damage | Specialist | 340 | 163 | 0.8s | 5.5 | 203.8 |
| Crystal Fault | Stone | Control | Specialist | 300 | 198 | 1s | 4.5 | 198 |
| Diamond Hammer | Stone | Damage | Main | 340 | 319 | 1s | 4.5 | 319 |

- **Petrified Lattice** · 2 arcs, 2 cells, 50%. Slow 30% for 2s and expose the mark to +15% damage for 2.5s. Stone adds 6% armor shred per hit for 4s, capped at 30%. Stone-marked ground targets and up to 3 nearby ground enemies receive 15% exposure for 2.5s.
- **Bedrock Prism** · 2 arcs, 2 cells, 50%. Add 25% through armor. Double every fourth shot. Stone adds 6% armor shred per hit for 4s, capped at 30%. +30% direct damage against Stone-marked enemies with at least 5 armor, +15% against other Stone-marked enemies.
- **Crystal Fault** · Single target. Slow 20% for 1.5s. Shred 15% armor for 3s. Roll 25% to stun for 0.6s. Crystal adds +10% incoming damage for 2s. Crystal-marked ground targets lose 20% armor and are slowed 35% for 2.5s.
- **Diamond Hammer** · Single target. Roll 30% for a 2.3× critical hit. Crystal adds +10% incoming damage for 2s. +30% direct damage against Crystal-marked enemies with active exposure, +15% against other Crystal-marked enemies.

[Crystal](#crystal-towers) · [Stone](#stone-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Crystal and Tech

**Overclock** · Compendium p. 154

1.6× the hit as bonus damage, and arcs to 2 creeps within 2.5 tiles for 70%.

Burst ×1.6 / chain 70% 2.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Refractor Grid | Crystal | Control | Main | 300 | 125 | 0.8s | 5.5 | 156.2 |
| Laser Prism Array | Crystal | Damage | Specialist | 340 | 163 | 0.8s | 5.5 | 203.8 |
| Refraction Net | Tech | Control | Specialist | 300 | 213 | 1.6s | 9 | 133.1 |
| Prism Rail | Tech | Damage | Main | 340 | 342 | 1.6s | 9 | 213.8 |

- **Refractor Grid** · 2 arcs, 2 cells, 50%. Slow 30% for 2s and expose the mark to +15% damage for 2.5s. Tech adds 4 armor penetration. Setup gives both builders +15% for 2.5s.
- **Laser Prism Array** · 2 arcs, 2 cells, 50%. Add 25% through armor. Double every fourth shot. Tech adds 4 armor penetration. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Refraction Net** · Pierces 2 cells behind at 60%. Every third shot roots up to three ground creeps within 1 cell for 1s. Crystal adds +10% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Prism Rail** · Pierces 2 cells behind at 60%. Ignore 8 armor. Hit the furthest advanced creep for +40%. Crystal adds +10% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Crystal](#crystal-towers) · [Tech](#tech-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Crystal and Water

**Aquamarine** · Compendium p. 155

Up to 4 creeps within 2 tiles take 90% of the hit, through armor.

Splash 90% 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hydro Lattice | Crystal | Control | Specialist | 300 | 112 | 0.8s | 5.5 | 140 |
| Hydro Prism | Crystal | Damage | Main | 340 | 181 | 0.8s | 5.5 | 226.2 |
| Crystal Spring | Water | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Prism Torrent | Water | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |

- **Hydro Lattice** · 2 arcs, 2 cells, 50%. Slow 30% for 2s and expose the mark to +15% damage for 2.5s. Water adds 3s puddle on the ground target. Wet targets receive 16% exposure for 2.5s.
- **Hydro Prism** · 2 arcs, 2 cells, 50%. Add 25% through armor. Double every fourth shot. Water adds 3s puddle on the ground target. +30% direct damage against wet enemies with at least 5 armor.
- **Crystal Spring** · 2 bounces, 2.5 cells, 70% per hop. Slow 30% for 2s. Roll 20% for a one-cell push. Crystal adds +10% incoming damage for 2s. Crystal-marked targets receive the normal owner-specific Water Mist effect.
- **Prism Torrent** · 2 bounces, 2.5 cells, 70% per hop. Roll 25% for a 2.5× critical hit. Crystal adds +10% incoming damage for 2s. +28% direct damage against wet Crystal-marked targets, +14% otherwise if marked.

[Crystal](#crystal-towers) · [Water](#water-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Crystal and Wind

**Shard Storm** · Compendium p. 156

Up to 5 creeps within 2 tiles take 80% of the hit through armor.

Splash 80% 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Glitter Squall | Crystal | Control | Specialist | 300 | 112 | 0.8s | 5.5 | 140 |
| Shard Storm | Crystal | Damage | Main | 340 | 181 | 0.8s | 5.5 | 226.2 |
| Chime Spire | Wind | Control | Main | 300 | 164 | 1s | 5.5 | 164 |
| Shard Gale | Wind | Damage | Specialist | 340 | 214 | 1s | 5.5 | 214 |

- **Glitter Squall** · 2 arcs, 2 cells, 50%. Slow 30% for 2s and expose the mark to +15% damage for 2.5s. Wind adds 10% slow for 1.5s and +25% vs air. Setup gives both builders +15% for 2.5s.
- **Shard Storm** · 2 arcs, 2 cells, 50%. Add 25% through armor. Double every fourth shot. Wind adds 10% slow for 1.5s and +25% vs air. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Chime Spire** · Pierces 2 cells behind at 60%. Slow 25% for 2s. Roll 25% to shove the mark back one cell. Crystal adds +10% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Shard Gale** · Pierces 2 cells behind at 60%. Deal +80% damage to fliers. Crystal adds +10% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Crystal](#crystal-towers) · [Wind](#wind-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Crystal and Wood

**Amber** · Compendium p. 157

0.5× the hit as bonus damage, and it is caught in amber for 0.8 s (a boss is slowed 50% for 1.6 s instead).

Burst ×0.5 / freeze 0.8s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Petal Prism Ward | Crystal | Control | Specialist | 300 | 112 | 0.8s | 5.5 | 140 |
| Petal Prism | Crystal | Damage | Main | 340 | 181 | 0.8s | 5.5 | 226.2 |
| Amber Grove | Wood | Control | Main | 300 | 172 | 1.1s | 5 | 156.4 |
| Amber Grove Assault | Wood | Damage | Specialist | 340 | 224 | 1.1s | 5 | 203.6 |

- **Petal Prism Ward** · 2 arcs, 2 cells, 50%. Slow 30% for 2s and expose the mark to +15% damage for 2.5s. Wood adds 10% damage each second for 4s. Setup gives both builders +15% for 2.5s.
- **Petal Prism** · 2 arcs, 2 cells, 50%. Add 25% through armor. Double every fourth shot. Wood adds 10% damage each second for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Amber Grove** · 1.5 cell splash at 55%. Slow 20% for 1.5s. Every third hit roots the mark for 1.2s. Crystal adds +10% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Amber Grove Assault** · 1.5 cell splash at 55%. Plant a seed that deals 30% of hit damage per second for 4s. Crystal adds +10% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Crystal](#crystal-towers) · [Wood](#wood-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

---

## Dark pairings in alphabetical order

[All pairings](#pairing-index) · [Timers and roles](#how-a-pairing-fires) · [Dark towers](#dark-towers) · [All guides](#rimewall-guides)

This group contains entries whose first name is Dark. For partners earlier in the alphabet, use the [full index](#pairing-index). Either builder can trigger a reaction. Marks last 3s and the reaction cooldown is 1s on each target.

[Earth](#dark-and-earth) · [Electricity](#dark-and-electricity) · [Fire](#dark-and-fire) · [Gem](#dark-and-gem) · [Gravity](#dark-and-gravity) · [Ice](#dark-and-ice) · [Light](#dark-and-light) · [Metal](#dark-and-metal) · [Ninja](#dark-and-ninja) · [Poison](#dark-and-poison) · [Sports](#dark-and-sports) · [Stone](#dark-and-stone) · [Tech](#dark-and-tech) · [Water](#dark-and-water) · [Wind](#dark-and-wind) · [Wood](#dark-and-wood)

### Dark and Earth

**Burial** · Compendium p. 158

Held 0.5 s, and up to 4 creeps nearby take 70% of the hit.

Splash 70% 1.5 cells / stun 0.5s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Grave Fault | Dark | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Barrow Reaper | Dark | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |
| Grasping Grave | Earth | Control | Main | 300 | 206 | 1.2s | 4.2 | 171.7 |
| Gravebreaker | Earth | Damage | Specialist | 340 | 269 | 1.2s | 4.2 | 224.2 |

- **Grave Fault** · Single target. Slow 15% for 1.5s. Below half HP, slow 40% for 2s and roll 25% to push 1 cell. Earth adds 12% chance of a 0.3s stun. Earth-marked ground targets lose 16% armor and are slowed 35% for 2.5s.
- **Barrow Reaper** · Single target. Deal +60% below half HP. Execute non-bosses below 10% HP. Earth adds 12% chance of a 0.3s stun. +30% direct damage against Earth-marked enemies below 50% HP, +15% against other Earth-marked enemies.
- **Grasping Grave** · 1.5 cell splash at 60%. Slow 20% for 1.5s. Every third hit roots the mark for 0.9s. Dark adds +25% under half HP. Dark-marked ground targets release a burst slowing the target and up to 4 nearby ground enemies by 45% for 2.5s.
- **Gravebreaker** · 1.5 cell splash at 60%. Shred 25% armor for 3s. Roll 15% for a 0.3s stun. Dark adds +25% under half HP. +30% direct damage against Dark-marked enemies below 50% HP, +15% against other Dark-marked enemies.

[Dark](#dark-towers) · [Earth](#earth-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Dark and Electricity

**Black Bolt** · Compendium p. 159

3 creeps within 3 tiles take 1.1× the hit, and it takes 10% more damage for 3 s.

Chain 110% 3 cells / expose 10% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Night Static | Dark | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Black Lightning | Dark | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |
| Blackout | Electricity | Control | Main | 300 | 109 | 0.7s | 4.8 | 155.7 |
| Black Bolt | Electricity | Damage | Specialist | 340 | 143 | 0.7s | 4.8 | 204.3 |

- **Night Static** · Single target. Slow 15% for 1.5s. Below half HP, slow 40% for 2s and roll 25% to push 1 cell. Electricity adds 30% arc to one extra target within 2.2 cells. Setup gives both builders +15% for 2.5s.
- **Black Lightning** · Single target. Deal +60% below half HP. Execute non-bosses below 10% HP. Electricity adds 30% arc to one extra target within 2.2 cells. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Blackout** · 3 arcs, 2.5 cells, 60%. Slow 20% for 1.5s. Roll 35% to stun the primary for 0.35s. Dark adds +25% under half HP. Setup gives both builders +15% for 2.5s.
- **Black Bolt** · 3 arcs, 2.5 cells, 100%. Every fourth shot doubles. Arcs keep full damage. Dark adds +25% under half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Dark](#dark-towers) · [Electricity](#electricity-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Dark and Fire

**Soulfire** · Compendium p. 160

60% of the hit a second for 3 s, through armor.

Burn 60%/s 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ashen Dread | Dark | Control | Main | 300 | 200 | 1s | 5.5 | 200 |
| Ember Wraith | Dark | Damage | Specialist | 340 | 261 | 1s | 5.5 | 261 |
| Brimstone Fog | Fire | Control | Specialist | 300 | 126 | 0.9s | 5.5 | 140 |
| Hellfire Brand | Fire | Damage | Main | 340 | 204 | 0.9s | 5.5 | 226.7 |

- **Ashen Dread** · Single target. Slow 15% for 1.5s. Below half HP, slow 40% for 2s and roll 25% to push 1 cell. Fire adds 12% burn per second for 3s. Setup gives both builders +15% for 2.5s.
- **Ember Wraith** · Single target. Deal +60% below half HP. Execute non-bosses below 10% HP. Fire adds 12% burn per second for 3s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Brimstone Fog** · 1.6 cell splash at 50%. Slow 25% for 1.5s. Roll 20% for a 0.25s ground stun. Dark adds +25% under half HP. Setup gives both builders +15% for 2.5s.
- **Hellfire Brand** · 1.6 cell splash at 50%. Burn for 35% of hit damage each second for 3s. Dark adds +25% under half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Dark](#dark-towers) · [Fire](#fire-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Dark and Gem

**Bloodstone** · Compendium p. 161

1.5× the hit as bonus damage, and it bleeds for 30% of the hit a second for 3 s.

Burst ×1.5 / burn 30%/s 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Black Diamond Hold | Dark | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Black Diamond | Dark | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |
| Onyx Ward | Gem | Control | Main | 300 | 200 | 1s | 5.5 | 200 |
| Onyx Edge | Gem | Damage | Specialist | 340 | 261 | 1s | 5.5 | 261 |

- **Black Diamond Hold** · Single target. Slow 15% for 1.5s. Below half HP, slow 40% for 2s and roll 25% to push 1 cell. Gem adds 2g per kill. Setup gives both builders +15% for 2.5s.
- **Black Diamond** · Single target. Deal +60% below half HP. Execute non-bosses below 10% HP. Gem adds 2g per kill. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Onyx Ward** · Single target. Slow 25% for 1.5s. Roll 25% for a 0.3s stun. Dark adds +25% under half HP. Setup gives both builders +15% for 2.5s.
- **Onyx Edge** · Single target. Roll 30% to double damage. Dark adds +25% under half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Dark](#dark-towers) · [Gem](#gem-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Dark and Gravity

**Grave Pull** · Compendium p. 162

Up to 5 ground creeps within 1.5 tiles are held 0.6 s, and it takes 15% more damage.

Stun 0.6s 1.5 cells / expose 15% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Horizon Hold | Dark | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Event Reaper | Dark | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |
| Abyss | Gravity | Control | Main | 300 | 206 | 1.3s | 4 | 158.5 |
| Void Collapse | Gravity | Damage | Specialist | 340 | 269 | 1.3s | 4 | 206.9 |

- **Horizon Hold** · Single target. Slow 15% for 1.5s. Below half HP, slow 40% for 2s and roll 25% to push 1 cell. Gravity adds 15% chance of a 0.6-cell push. Setup gives both builders +15% for 2.5s.
- **Event Reaper** · Single target. Deal +60% below half HP. Execute non-bosses below 10% HP. Gravity adds 15% chance of a 0.6-cell push. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Abyss** · Pulse to 5 others at 60%. Slam the mark for 0.5s. Roll 35% to push it back 0.8 cell. Dark adds +25% under half HP. Setup gives both builders +15% for 2.5s.
- **Void Collapse** · Pulse to 5 others at 60%. Add 4% of current HP, capped at 3× base damage. Dark adds +25% under half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Dark](#dark-towers) · [Gravity](#gravity-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Dark and Ice

**Death Chill** · Compendium p. 163

Frozen 0.5 s, and it takes 25% more damage for 3 s.

Expose 25% 3s / freeze 0.5s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Frost Shroud | Dark | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Frost Reaper | Dark | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |
| Winter Night | Ice | Control | Main | 300 | 156 | 1s | 5.5 | 156 |
| Black Ice Reaper | Ice | Damage | Specialist | 340 | 204 | 1s | 5.5 | 204 |

- **Frost Shroud** · Single target. Slow 15% for 1.5s. Below half HP, slow 40% for 2s and roll 25% to push 1 cell. Ice adds 15% slow for 1.5s. Setup gives both builders +15% for 2.5s.
- **Frost Reaper** · Single target. Deal +60% below half HP. Execute non-bosses below 10% HP. Ice adds 15% slow for 1.5s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Winter Night** · 1.4 cell splash at 50%. Slow 40% for 2s. Every fourth hit freezes for 0.8s. Dark adds +25% under half HP. Setup gives both builders +15% for 2.5s.
- **Black Ice Reaper** · 1.4 cell splash at 50%. Slow 20% for 1.5s. Deal +80% to controlled targets. Dark adds +25% under half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Dark](#dark-towers) · [Ice](#ice-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Dark and Light

**Twilight** · Compendium p. 164

2× the hit through armor, and it takes 20% more damage for 3 s.

Burst ×2 / expose 20% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dusk Veil | Dark | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Eclipse Blade | Dark | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |
| Twilight Lantern | Light | Control | Main | 300 | 164 | 1s | 6 | 164 |
| Dawn of Eclipse | Light | Damage | Specialist | 340 | 214 | 1s | 6 | 214 |

- **Dusk Veil** · Single target. Slow 15% for 1.5s. Below half HP, slow 40% for 2s and roll 25% to push 1 cell. Light adds +25% above half HP. Slows wounded targets (below 50% HP) by 45% for 2s.
- **Eclipse Blade** · Single target. Deal +60% below half HP. Execute non-bosses below 10% HP. Light adds +25% above half HP. +25% direct damage against Light-marked enemies below 50% HP.
- **Twilight Lantern** · Pierces 2 cells behind at 50%. Slow 15% for 1.5s. Above half HP, roll 50% to stun for 0.35s. Dark adds +25% under half HP. Exposes healthy enemies (above 50% HP) to 12% additional damage for 2.5s, strongest exposure wins.
- **Dawn of Eclipse** · Pierces 2 cells behind at 50%. Deal +60% above half HP. Dark adds +25% under half HP. +25% direct damage against Dark-marked enemies above 50% HP.

[Dark](#dark-towers) · [Light](#light-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Dark and Metal

**Entropy** · Compendium p. 165

The target takes 25% more damage, and 15% of its armor rots away, for 4 s.

Shred 15% 4s / expose 25% 4s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Black Iron Scythe Ward | Dark | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Black Iron Scythe | Dark | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |
| Grave Iron | Metal | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Grave Iron Assault | Metal | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |

- **Black Iron Scythe Ward** · Single target. Slow 15% for 1.5s. Below half HP, slow 40% for 2s and roll 25% to push 1 cell. Metal adds +12% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Black Iron Scythe** · Single target. Deal +60% below half HP. Execute non-bosses below 10% HP. Metal adds +12% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Grave Iron** · 2 bounces, 2.5 cells, 70% per hop. Slow 20% for 1.5s and shred 20% armor for 3s. Dark adds +25% under half HP. Setup gives both builders +15% for 2.5s.
- **Grave Iron Assault** · 2 bounces, 2.5 cells, 70% per hop. Ignore 6 armor. Roll 25% for a 2.2× critical hit. Dark adds +25% under half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Dark](#dark-towers) · [Metal](#metal-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Dark and Ninja

**Assassinate** · Compendium p. 166

2.5× the hit as bonus damage.

Burst ×2.5

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Night Terror | Dark | Control | Main | 300 | 200 | 1s | 5.5 | 200 |
| Night Assassin | Dark | Damage | Specialist | 340 | 261 | 1s | 5.5 | 261 |
| Shadow Bind | Ninja | Control | Specialist | 300 | 97 | 0.6s | 2.4 | 161.7 |
| Assassin's Shade | Ninja | Damage | Main | 340 | 157 | 0.6s | 2.4 | 261.7 |

- **Night Terror** · Single target. Slow 15% for 1.5s. Below half HP, slow 40% for 2s and roll 25% to push 1 cell. Ninja adds +50% every third repeated hit. Setup gives both builders +15% for 2.5s.
- **Night Assassin** · Single target. Deal +60% below half HP. Execute non-bosses below 10% HP. Ninja adds +50% every third repeated hit. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Shadow Bind** · Pulse to 3 others at 70%. Slow 35% for 2s. Roll 25% to stun the mark for 0.3s. Dark adds +25% under half HP. Setup gives both builders +15% for 2.5s.
- **Assassin's Shade** · Pulse to 3 others at 70%. Roll 35% for a 2.5× critical hit. Execute non-bosses below 12% HP. Dark adds +25% under half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Dark](#dark-towers) · [Ninja](#ninja-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Dark and Poison

**Plague** · Compendium p. 167

Up to 6 creeps within 2 tiles take 60% of the hit as venom and carry the Poison mark.

Venom 60%/s 4s 2 cells / mark Poison 3s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Grave Miasma | Dark | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Plague Reaper | Dark | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |
| Nightshade | Poison | Control | Main | 300 | 156 | 1s | 7 | 156 |
| Necrotic Fang | Poison | Damage | Specialist | 340 | 204 | 1s | 7 | 204 |

- **Grave Miasma** · Single target. Slow 15% for 1.5s. Below half HP, slow 40% for 2s and roll 25% to push 1 cell. Poison adds 12% venom DPS for 4s. Poisoned ground targets release dread slowing the target and up to four nearby ground enemies by 35% for 2s.
- **Plague Reaper** · Single target. Deal +60% below half HP. Execute non-bosses below 10% HP. Poison adds 12% venom DPS for 4s. +30% direct damage against poisoned targets below 50% health, +15% against healthier poisoned enemies.
- **Nightshade** · 1.4 cell splash at 45%. Slow 35% for 2.5s. Add 15% of the hit to venom DPS for 4s. Dark adds +25% under half HP. Dark-marked targets below 50% HP receive a 50% slow for 2.5s.
- **Necrotic Fang** · 1.4 cell splash at 45%. Add 45% of the hit to venom DPS. Refresh for 4s. Dark adds +25% under half HP. +30% direct damage against Dark-marked enemies below 50% health.

[Dark](#dark-towers) · [Poison](#poison-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Dark and Sports

**Red Card** · Compendium p. 168

The target is stunned 0.8 s and 20% of its armor cracks for 3 s.

Stun 0.8s / shred 20% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Overtime Lock | Dark | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Sudden Death | Dark | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |
| Night Game | Sports | Control | Main | 300 | 144 | 0.9s | 5.5 | 160 |
| Night Game Slam | Sports | Damage | Specialist | 340 | 188 | 0.9s | 5.5 | 208.9 |

- **Overtime Lock** · Single target. Slow 15% for 1.5s. Below half HP, slow 40% for 2s and roll 25% to push 1 cell. Sports adds +3% per streak hit, up to 30%. Setup gives both builders +15% for 2.5s.
- **Sudden Death** · Single target. Deal +60% below half HP. Execute non-bosses below 10% HP. Sports adds +3% per streak hit, up to 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Night Game** · 2 bounces, 2.5 cells, 70% per hop. Roll 30% for a one-cell kick. A three-hit strike stuns for 0.4s. Dark adds +25% under half HP. Setup gives both builders +15% for 2.5s.
- **Night Game Slam** · 2 bounces, 2.5 cells, 70% per hop. Consecutive hits add 6%, capped at +60%. Grace is 0.6s beyond the interval. Dark adds +25% under half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Dark](#dark-towers) · [Sports](#sports-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Dark and Stone

**Tombstone** · Compendium p. 169

1.6× the hit as bonus damage, and it is stunned 0.5 s.

Burst ×1.6 / stun 0.5s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Grave Grip | Dark | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Tombstone | Dark | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |
| Gargoyle | Stone | Control | Main | 300 | 220 | 1s | 4.5 | 220 |
| Gargoyle Talon | Stone | Damage | Specialist | 340 | 287 | 1s | 4.5 | 287 |

- **Grave Grip** · Single target. Slow 15% for 1.5s. Below half HP, slow 40% for 2s and roll 25% to push 1 cell. Stone adds 6% armor shred per hit for 4s, capped at 30%. Setup gives both builders +15% for 2.5s.
- **Tombstone** · Single target. Deal +60% below half HP. Execute non-bosses below 10% HP. Stone adds 6% armor shred per hit for 4s, capped at 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Gargoyle** · Single target. Slow 20% for 1.5s. Shred 15% armor for 3s. Roll 25% to stun for 0.6s. Dark adds +25% under half HP. Setup gives both builders +15% for 2.5s.
- **Gargoyle Talon** · Single target. Roll 30% for a 2.3× critical hit. Dark adds +25% under half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Dark](#dark-towers) · [Stone](#stone-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Dark and Tech

**Blackout** · Compendium p. 170

Up to 4 ground creeps within 1.5 tiles are stunned 0.7 s.

Stun 0.7s 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Signal Jammer | Dark | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Night Sniper | Dark | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |
| Blackout Jammer | Tech | Control | Main | 300 | 236 | 1.6s | 9 | 147.5 |
| Night-Vision Sniper | Tech | Damage | Specialist | 340 | 308 | 1.6s | 9 | 192.5 |

- **Signal Jammer** · Single target. Slow 15% for 1.5s. Below half HP, slow 40% for 2s and roll 25% to push 1 cell. Tech adds 4 armor penetration. Setup gives both builders +15% for 2.5s.
- **Night Sniper** · Single target. Deal +60% below half HP. Execute non-bosses below 10% HP. Tech adds 4 armor penetration. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Blackout Jammer** · Pierces 2 cells behind at 60%. Every third shot roots up to three ground creeps within 1 cell for 1s. Dark adds +25% under half HP. Setup gives both builders +15% for 2.5s.
- **Night-Vision Sniper** · Pierces 2 cells behind at 60%. Ignore 8 armor. Hit the furthest advanced creep for +40%. Dark adds +25% under half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Dark](#dark-towers) · [Tech](#tech-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Dark and Water

**Black Tide** · Compendium p. 171

Up to 5 creeps within 2 tiles are slowed 35%, and it takes 30% of the hit as venom.

Venom 30%/s 4s / slow 35% 2s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Drowning Grip | Dark | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Kraken | Dark | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |
| Drowned Depths | Water | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Abyssal Jet | Water | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |

- **Drowning Grip** · Single target. Slow 15% for 1.5s. Below half HP, slow 40% for 2s and roll 25% to push 1 cell. Water adds 3s puddle on the ground target. Setup gives both builders +15% for 2.5s.
- **Kraken** · Single target. Deal +60% below half HP. Execute non-bosses below 10% HP. Water adds 3s puddle on the ground target. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Drowned Depths** · 2 bounces, 2.5 cells, 70% per hop. Slow 30% for 2s. Roll 20% for a one-cell push. Dark adds +25% under half HP. Setup gives both builders +15% for 2.5s.
- **Abyssal Jet** · 2 bounces, 2.5 cells, 70% per hop. Roll 25% for a 2.5× critical hit. Dark adds +25% under half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Dark](#dark-towers) · [Water](#water-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Dark and Wind

**Howling Dark** · Compendium p. 172

Up to 6 creeps within 2 tiles are frightened, slowed 40% for 2 s.

Slow 40% 2s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Wailing Shroud | Dark | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Banshee | Dark | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |
| Howling Night | Wind | Control | Main | 300 | 164 | 1s | 5.5 | 164 |
| Night Gale | Wind | Damage | Specialist | 340 | 214 | 1s | 5.5 | 214 |

- **Wailing Shroud** · Single target. Slow 15% for 1.5s. Below half HP, slow 40% for 2s and roll 25% to push 1 cell. Wind adds 10% slow for 1.5s and +25% vs air. Setup gives both builders +15% for 2.5s.
- **Banshee** · Single target. Deal +60% below half HP. Execute non-bosses below 10% HP. Wind adds 10% slow for 1.5s and +25% vs air. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Howling Night** · Pierces 2 cells behind at 60%. Slow 25% for 2s. Roll 25% to shove the mark back one cell. Dark adds +25% under half HP. Setup gives both builders +15% for 2.5s.
- **Night Gale** · Pierces 2 cells behind at 60%. Deal +80% damage to fliers. Dark adds +25% under half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Dark](#dark-towers) · [Wind](#wind-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Dark and Wood

**Decomposition** · Compendium p. 173

50% of the hit as stacking venom, and 25% of its armor decays for 4 s.

Venom 50%/s 4s / shred 25% 4s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Withering Hex Ward | Dark | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Withering Hex | Dark | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |
| Hollow Elm | Wood | Control | Main | 300 | 172 | 1.1s | 5 | 156.4 |
| Hollow Elm Assault | Wood | Damage | Specialist | 340 | 224 | 1.1s | 5 | 203.6 |

- **Withering Hex Ward** · Single target. Slow 15% for 1.5s. Below half HP, slow 40% for 2s and roll 25% to push 1 cell. Wood adds 10% damage each second for 4s. Setup gives both builders +15% for 2.5s.
- **Withering Hex** · Single target. Deal +60% below half HP. Execute non-bosses below 10% HP. Wood adds 10% damage each second for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Hollow Elm** · 1.5 cell splash at 55%. Slow 20% for 1.5s. Every third hit roots the mark for 1.2s. Dark adds +25% under half HP. Setup gives both builders +15% for 2.5s.
- **Hollow Elm Assault** · 1.5 cell splash at 55%. Plant a seed that deals 30% of hit damage per second for 4s. Dark adds +25% under half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Dark](#dark-towers) · [Wood](#wood-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

---

## Earth pairings in alphabetical order

[All pairings](#pairing-index) · [Timers and roles](#how-a-pairing-fires) · [Earth towers](#earth-towers) · [All guides](#rimewall-guides)

This group contains entries whose first name is Earth. For partners earlier in the alphabet, use the [full index](#pairing-index). Either builder can trigger a reaction. Marks last 3s and the reaction cooldown is 1s on each target.

[Electricity](#earth-and-electricity) · [Fire](#earth-and-fire) · [Gem](#earth-and-gem) · [Gravity](#earth-and-gravity) · [Ice](#earth-and-ice) · [Light](#earth-and-light) · [Metal](#earth-and-metal) · [Ninja](#earth-and-ninja) · [Poison](#earth-and-poison) · [Sports](#earth-and-sports) · [Stone](#earth-and-stone) · [Tech](#earth-and-tech) · [Water](#earth-and-water) · [Wind](#earth-and-wind) · [Wood](#earth-and-wood)

### Earth and Electricity

**Earthing** · Compendium p. 174

The target is stunned 0.5 s, and up to 4 creeps within 1.5 tiles take 70% of the hit.

Splash 70% 1.5 cells / stun 0.5s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Grounding Rod | Earth | Control | Main | 300 | 206 | 1.2s | 4.2 | 171.7 |
| Grounded Hammer | Earth | Damage | Specialist | 340 | 269 | 1.2s | 4.2 | 224.2 |
| Grounding Grid | Electricity | Control | Specialist | 300 | 98 | 0.7s | 4.8 | 140 |
| Seismic Coil | Electricity | Damage | Main | 340 | 158 | 0.7s | 4.8 | 225.7 |

- **Grounding Rod** · 1.5 cell splash at 60%. Slow 20% for 1.5s. Every third hit roots the mark for 0.9s. Electricity adds 30% arc to one extra target within 2.2 cells. Electrically marked ground targets are held for 0.5s, bosses or hard-control-immune targets receive a 45% slow for 1s instead.
- **Grounded Hammer** · 1.5 cell splash at 60%. Shred 25% armor for 3s. Roll 15% for a 0.3s stun. Electricity adds 30% arc to one extra target within 2.2 cells. +28% direct damage against electrically marked enemies with an active shield, +14% against other electrically marked enemies.
- **Grounding Grid** · 3 arcs, 2.5 cells, 60%. Slow 20% for 1.5s. Roll 35% to stun the primary for 0.35s. Earth adds 12% chance of a 0.3s stun. Earth-marked ground or air targets release a burst slowing the target and up to 3 nearby ground or air enemies by 35% for 1.75s.
- **Seismic Coil** · 3 arcs, 2.5 cells, 100%. Every fourth shot doubles. Arcs keep full damage. Earth adds 12% chance of a 0.3s stun. +28% direct damage against Earth-marked enemies under crowd control, +14% against other Earth-marked enemies.

[Earth](#earth-towers) · [Electricity](#electricity-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Earth and Fire

**Magma** · Compendium p. 175

Up to 5 creeps within 1.5 tiles burn for 40% of the hit a second for 3 s and are slowed 20%.

Burn 40%/s 3s 1.5 cells / slow 20% 3s 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Magma Bog | Earth | Control | Main | 300 | 206 | 1.2s | 4.2 | 171.7 |
| Magma Ram | Earth | Damage | Specialist | 340 | 269 | 1.2s | 4.2 | 224.2 |
| Caldera Trap | Fire | Control | Specialist | 300 | 126 | 0.9s | 5.5 | 140 |
| Volcano | Fire | Damage | Main | 340 | 204 | 0.9s | 5.5 | 226.7 |

- **Magma Bog** · 1.5 cell splash at 60%. Slow 20% for 1.5s. Every third hit roots the mark for 0.9s. Fire adds 12% burn per second for 3s. Burning or Fire-marked ground targets trigger a lava-themed burst slowing the target and up to four nearby ground enemies by 40% for 2s.
- **Magma Ram** · 1.5 cell splash at 60%. Shred 25% armor for 3s. Roll 15% for a 0.3s stun. Fire adds 12% burn per second for 3s. +25% direct damage against burning or Fire-marked targets.
- **Caldera Trap** · 1.6 cell splash at 50%. Slow 25% for 1.5s. Roll 20% for a 0.25s ground stun. Earth adds 12% chance of a 0.3s stun. Earth-marked enemies lose 18% armor for 3s.
- **Volcano** · 1.6 cell splash at 50%. Burn for 35% of hit damage each second for 3s. Earth adds 12% chance of a 0.3s stun. +30% direct damage against Earth-marked enemies with at least 5 armor, +15% against other Earth-marked enemies.

[Earth](#earth-towers) · [Fire](#fire-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Earth and Gem

**Motherlode** · Compendium p. 176

1.2× the hit as bonus damage, and up to 4 creeps nearby take 60%.

Burst ×1.2 / splash 60% 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Crystal Cavern | Earth | Control | Main | 300 | 206 | 1.2s | 4.2 | 171.7 |
| Mineral Crusher | Earth | Damage | Specialist | 340 | 269 | 1.2s | 4.2 | 224.2 |
| Mineral Stasis | Gem | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Gemstone Avalanche | Gem | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |

- **Crystal Cavern** · 1.5 cell splash at 60%. Slow 20% for 1.5s. Every third hit roots the mark for 0.9s. Gem adds 2g per kill. Gem-marked ground targets and up to 3 nearby ground enemies lose 17% armor for 2.5s.
- **Mineral Crusher** · 1.5 cell splash at 60%. Shred 25% armor for 3s. Roll 15% for a 0.3s stun. Gem adds 2g per kill. +30% direct damage against Gem-marked enemies with at least 5 armor, +15% against other Gem-marked enemies.
- **Mineral Stasis** · Single target. Slow 25% for 1.5s. Roll 25% for a 0.3s stun. Earth adds 12% chance of a 0.3s stun. Earth-marked ground targets enter stasis for 0.5s, excluding bosses and hold-immune enemies.
- **Gemstone Avalanche** · Single target. Roll 30% to double damage. Earth adds 12% chance of a 0.3s stun. +28% direct damage against Earth-marked enemies with active armor reduction, +14% against other Earth-marked enemies.

[Earth](#earth-towers) · [Gem](#gem-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Earth and Gravity

**Quake** · Compendium p. 177

Every ground creep within 2 tiles (up to 8) takes the full hit and is stunned 0.3 s.

Either builder can prime. Bonus damage uses the triggering hit and applicable effect power.

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Crust Clamp | Earth | Control | Specialist | 300 | 185 | 1.2s | 4.2 | 154.2 |
| Tectonic Fist | Earth | Damage | Main | 340 | 299 | 1.2s | 4.2 | 249.2 |
| Sinkhole | Gravity | Control | Main | 300 | 206 | 1.3s | 4 | 158.5 |
| Mantle Collapse | Gravity | Damage | Specialist | 340 | 269 | 1.3s | 4 | 206.9 |

- **Crust Clamp** · 1.5 cell splash at 60%. Slow 20% for 1.5s. Every third hit roots the mark for 0.9s. Gravity adds 15% chance of a 0.6-cell push. Gravity-marked ground targets lose 18% armor and are slowed 40% for 2.5s.
- **Tectonic Fist** · 1.5 cell splash at 60%. Shred 25% armor for 3s. Roll 15% for a 0.3s stun. Gravity adds 15% chance of a 0.6-cell push. +30% direct damage against Gravity-marked enemies under crowd control, +15% against other Gravity-marked enemies.
- **Sinkhole** · Pulse to 5 others at 60%. Slam the mark for 0.5s. Roll 35% to push it back 0.8 cell. Earth adds 12% chance of a 0.3s stun. Earth-marked ground targets are pushed back 0.7 cells, excluding bosses.
- **Mantle Collapse** · Pulse to 5 others at 60%. Add 4% of current HP, capped at 3× base damage. Earth adds 12% chance of a 0.3s stun. +22% direct damage against Earth-marked enemies with at least 5 armor, +11% against other Earth-marked enemies. Separate current-HP term is not directly multiplied.

[Earth](#earth-towers) · [Gravity](#gravity-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Earth and Ice

**Permafrost** · Compendium p. 178

Up to 6 creeps within 1.5 tiles are slowed 45% for 2 s.

Slow 45% 2s 1.5 cells / stun 0.2s 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Frozen Mudflat | Earth | Control | Specialist | 300 | 185 | 1.2s | 4.2 | 154.2 |
| Permafrost Breaker | Earth | Damage | Main | 340 | 299 | 1.2s | 4.2 | 249.2 |
| Frostbound Fault | Ice | Control | Main | 300 | 156 | 1s | 5.5 | 156 |
| Frostbreaker Ram | Ice | Damage | Specialist | 340 | 204 | 1s | 5.5 | 204 |

- **Frozen Mudflat** · 1.5 cell splash at 60%. Slow 20% for 1.5s. Every third hit roots the mark for 0.9s. Ice adds 15% slow for 1.5s. Ice-chilled ground targets lose 16% armor and are slowed 35% for 2.5s.
- **Permafrost Breaker** · 1.5 cell splash at 60%. Shred 25% armor for 3s. Roll 15% for a 0.3s stun. Ice adds 15% slow for 1.5s. +30% direct damage against Ice-chilled enemies that are frozen, +15% against other Ice-chilled enemies.
- **Frostbound Fault** · 1.4 cell splash at 50%. Slow 40% for 2s. Every fourth hit freezes for 0.8s. Earth adds 12% chance of a 0.3s stun. Earth-marked ground targets freeze for 0.65s, bosses and immune targets receive a 50% slow instead.
- **Frostbreaker Ram** · 1.4 cell splash at 50%. Slow 20% for 1.5s. Deal +80% to controlled targets. Earth adds 12% chance of a 0.3s stun. +28% direct damage against Earth-marked enemies with active armor reduction, +14% against other Earth-marked enemies.

[Earth](#earth-towers) · [Ice](#ice-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Earth and Light

**Sunbake** · Compendium p. 179

30% of its armor cracks for 3 s, and it is slowed 20%.

Slow 20% 2s / shred 30% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Sunbaked Clay | Earth | Control | Main | 300 | 206 | 1.2s | 4.2 | 171.7 |
| Sanctum Breaker | Earth | Damage | Specialist | 340 | 269 | 1.2s | 4.2 | 224.2 |
| Sanctuary Seal | Light | Control | Specialist | 300 | 148 | 1s | 6 | 148 |
| Dawnbreaker Hammer | Light | Damage | Main | 340 | 238 | 1s | 6 | 238 |

- **Sunbaked Clay** · 1.5 cell splash at 60%. Slow 20% for 1.5s. Every third hit roots the mark for 0.9s. Light adds +25% above half HP. Light-marked ground targets and up to 4 nearby ground enemies receive 14% exposure for 2.5s.
- **Sanctum Breaker** · 1.5 cell splash at 60%. Shred 25% armor for 3s. Roll 15% for a 0.3s stun. Light adds +25% above half HP. +28% direct damage against Light-marked enemies above 50% HP, +14% against other Light-marked enemies.
- **Sanctuary Seal** · Pierces 2 cells behind at 50%. Slow 15% for 1.5s. Above half HP, roll 50% to stun for 0.35s. Earth adds 12% chance of a 0.3s stun. Earth-marked ground targets are held for 0.45s, bosses or hard-control-immune targets receive a 40% slow for 0.9s instead.
- **Dawnbreaker Hammer** · Pierces 2 cells behind at 50%. Deal +60% above half HP. Earth adds 12% chance of a 0.3s stun. +30% direct damage against Earth-marked enemies above 50% HP, +15% against other Earth-marked enemies.

[Earth](#earth-towers) · [Light](#light-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Earth and Metal

**Ore Deposit** · Compendium p. 180

Up to 4 creeps within 2 tiles take 60% of the hit, and it is slowed 25% for 2 s.

Splash 60% 2 cells / slow 25% 2s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Iron Vein | Earth | Control | Main | 300 | 206 | 1.2s | 4.2 | 171.7 |
| Iron Vein Assault | Earth | Damage | Specialist | 340 | 269 | 1.2s | 4.2 | 224.2 |
| Ore Crusher Ward | Metal | Control | Specialist | 300 | 144 | 1s | 5 | 144 |
| Ore Crusher | Metal | Damage | Main | 340 | 232 | 1s | 5 | 232 |

- **Iron Vein** · 1.5 cell splash at 60%. Slow 20% for 1.5s. Every third hit roots the mark for 0.9s. Metal adds +12% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Iron Vein Assault** · 1.5 cell splash at 60%. Shred 25% armor for 3s. Roll 15% for a 0.3s stun. Metal adds +12% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Ore Crusher Ward** · 2 bounces, 2.5 cells, 70% per hop. Slow 20% for 1.5s and shred 20% armor for 3s. Earth adds 12% chance of a 0.3s stun. Setup gives both builders +15% for 2.5s.
- **Ore Crusher** · 2 bounces, 2.5 cells, 70% per hop. Ignore 6 armor. Roll 25% for a 2.2× critical hit. Earth adds 12% chance of a 0.3s stun. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Earth](#earth-towers) · [Metal](#metal-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Earth and Ninja

**Rootcut** · Compendium p. 181

Held 0.6 s and 1.3× the hit as bonus damage.

Burst ×1.3 / stun 0.6s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bamboo Snare | Earth | Control | Main | 300 | 206 | 1.2s | 4.2 | 171.7 |
| Buried Blade | Earth | Damage | Specialist | 340 | 269 | 1.2s | 4.2 | 224.2 |
| Burrow Snare | Ninja | Control | Specialist | 300 | 97 | 0.6s | 2.4 | 161.7 |
| Stonefist Monk | Ninja | Damage | Main | 340 | 157 | 0.6s | 2.4 | 261.7 |

- **Bamboo Snare** · 1.5 cell splash at 60%. Slow 20% for 1.5s. Every third hit roots the mark for 0.9s. Ninja adds +50% every third repeated hit. Ninja-marked ground targets are held for 0.55s, bosses or hard-control-immune targets receive a 45% slow for 1.1s instead.
- **Buried Blade** · 1.5 cell splash at 60%. Shred 25% armor for 3s. Roll 15% for a 0.3s stun. Ninja adds +50% every third repeated hit. +30% direct damage against Ninja-marked enemies below 50% HP, +15% against other Ninja-marked enemies.
- **Burrow Snare** · Pulse to 3 others at 70%. Slow 35% for 2s. Roll 25% to stun the mark for 0.3s. Earth adds 12% chance of a 0.3s stun. Earth-marked ground targets lose 15% armor and are slowed 35% for 2s.
- **Stonefist Monk** · Pulse to 3 others at 70%. Roll 35% for a 2.5× critical hit. Execute non-bosses below 12% HP. Earth adds 12% chance of a 0.3s stun. +28% direct damage against Earth-marked enemies under crowd control, +14% against other Earth-marked enemies.

[Earth](#earth-towers) · [Ninja](#ninja-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Earth and Poison

**Rot** · Compendium p. 182

Up to 5 creeps within 1.5 tiles take 50% of the hit as venom, and its armor weakens 15%.

Venom 50%/s 4s 1.5 cells / shred 15% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tar Pit | Earth | Control | Main | 300 | 206 | 1.2s | 4.2 | 171.7 |
| Blight Quake | Earth | Damage | Specialist | 340 | 269 | 1.2s | 4.2 | 224.2 |
| Toxic Sinkhole | Poison | Control | Specialist | 300 | 140 | 1s | 7 | 140 |
| Rot Garden | Poison | Damage | Main | 340 | 226 | 1s | 7 | 226 |

- **Tar Pit** · 1.5 cell splash at 60%. Slow 20% for 1.5s. Every third hit roots the mark for 0.9s. Poison adds 12% venom DPS for 4s. Poisoned ground targets release a burst slowing the target and up to 4 nearby ground enemies by 45% for 2.5s.
- **Blight Quake** · 1.5 cell splash at 60%. Shred 25% armor for 3s. Roll 15% for a 0.3s stun. Poison adds 12% venom DPS for 4s. +28% direct damage against poisoned enemies under crowd control, +14% against other poisoned enemies.
- **Toxic Sinkhole** · 1.4 cell splash at 45%. Slow 35% for 2.5s. Add 15% of the hit to venom DPS for 4s. Earth adds 12% chance of a 0.3s stun. Earth-marked ground targets lose 14% armor and are slowed 30% for 2.5s.
- **Rot Garden** · 1.4 cell splash at 45%. Add 45% of the hit to venom DPS. Refresh for 4s. Earth adds 12% chance of a 0.3s stun. +30% direct damage against Earth-marked enemies below 50% HP, +15% against other Earth-marked enemies. Existing venom pool is not multiplied.

[Earth](#earth-towers) · [Poison](#poison-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Earth and Sports

**Ground Ball** · Compendium p. 183

Up to 4 creeps within 2 tiles take 60% of the hit, and all of them are slowed 30%.

Splash 60% 2 cells / slow 30% 2s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Sand Trap | Earth | Control | Main | 300 | 206 | 1.2s | 4.2 | 171.7 |
| Arena Crusher | Earth | Damage | Specialist | 340 | 269 | 1.2s | 4.2 | 224.2 |
| Tremor Goalie | Sports | Control | Specialist | 300 | 130 | 0.9s | 5.5 | 144.4 |
| Rock Bowler | Sports | Damage | Main | 340 | 209 | 0.9s | 5.5 | 232.2 |

- **Sand Trap** · 1.5 cell splash at 60%. Slow 20% for 1.5s. Every third hit roots the mark for 0.9s. Sports adds +3% per streak hit, up to 30%. Sports-marked ground targets are held for 0.55s, bosses or hard-control-immune targets receive a 40% slow for 1.1s instead.
- **Arena Crusher** · 1.5 cell splash at 60%. Shred 25% armor for 3s. Roll 15% for a 0.3s stun. Sports adds +3% per streak hit, up to 30%. +28% direct damage against Sports-marked enemies under crowd control, +14% against other Sports-marked enemies.
- **Tremor Goalie** · 2 bounces, 2.5 cells, 70% per hop. Roll 30% for a one-cell kick. A three-hit strike stuns for 0.4s. Earth adds 12% chance of a 0.3s stun. Earth-marked ground targets are pushed back 0.7 cells, excluding bosses.
- **Rock Bowler** · 2 bounces, 2.5 cells, 70% per hop. Consecutive hits add 6%, capped at +60%. Grace is 0.6s beyond the interval. Earth adds 12% chance of a 0.3s stun. +28% direct damage against Earth-marked enemies with active armor reduction, +14% against other Earth-marked enemies.

[Earth](#earth-towers) · [Sports](#sports-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Earth and Stone

**Avalanche** · Compendium p. 184

Up to 6 ground creeps within 2 tiles take the full hit and are stunned 0.3 s.

Splash 100% 2 cells / stun 0.3s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Landslide | Earth | Control | Main | 300 | 206 | 1.2s | 4.2 | 171.7 |
| Faultbreaker | Earth | Damage | Specialist | 340 | 269 | 1.2s | 4.2 | 224.2 |
| Tectonic Ward | Stone | Control | Specialist | 300 | 198 | 1s | 4.5 | 198 |
| Bedrock Crusher | Stone | Damage | Main | 340 | 319 | 1s | 4.5 | 319 |

- **Landslide** · 1.5 cell splash at 60%. Slow 20% for 1.5s. Every third hit roots the mark for 0.9s. Stone adds 6% armor shred per hit for 4s, capped at 30%. Stone-marked ground targets start a fault line extending 3 cells behind the target along the shot direction, slowing the target and up to 4 ground enemies on the line by 45% for 2s.
- **Faultbreaker** · 1.5 cell splash at 60%. Shred 25% armor for 3s. Roll 15% for a 0.3s stun. Stone adds 6% armor shred per hit for 4s, capped at 30%. +30% direct damage against Stone-marked enemies with active armor reduction, +15% against other Stone-marked enemies.
- **Tectonic Ward** · Single target. Slow 20% for 1.5s. Shred 15% armor for 3s. Roll 25% to stun for 0.6s. Earth adds 12% chance of a 0.3s stun. Earth-marked ground targets lose 20% armor and are slowed 30% for 2.5s.
- **Bedrock Crusher** · Single target. Roll 30% for a 2.3× critical hit. Earth adds 12% chance of a 0.3s stun. +30% direct damage against Earth-marked enemies with at least 5 armor, +15% against other Earth-marked enemies.

[Earth](#earth-towers) · [Stone](#stone-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Earth and Tech

**Demolition** · Compendium p. 185

1.8× the hit as bonus damage, and 25% of its armor breaks for 3 s.

Burst ×1.8 / shred 25% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tremor Mine | Earth | Control | Main | 300 | 206 | 1.2s | 4.2 | 171.7 |
| Seismic Piledriver | Earth | Damage | Specialist | 340 | 269 | 1.2s | 4.2 | 224.2 |
| Seismic Sensor | Tech | Control | Specialist | 300 | 213 | 1.6s | 9 | 133.1 |
| Drill Rig | Tech | Damage | Main | 340 | 342 | 1.6s | 9 | 213.8 |

- **Tremor Mine** · 1.5 cell splash at 60%. Slow 20% for 1.5s. Every third hit roots the mark for 0.9s. Tech adds 4 armor penetration. Tech-marked ground targets start a fault line extending 2.5 cells behind the target along the shot direction, slowing the target and up to 4 ground enemies on the line by 40% for 2s.
- **Seismic Piledriver** · 1.5 cell splash at 60%. Shred 25% armor for 3s. Roll 15% for a 0.3s stun. Tech adds 4 armor penetration. +30% direct damage against Tech-marked enemies with at least 5 armor, +15% against other Tech-marked enemies.
- **Seismic Sensor** · Pierces 2 cells behind at 60%. Every third shot roots up to three ground creeps within 1 cell for 1s. Earth adds 12% chance of a 0.3s stun. Earth-marked ground targets and up to 3 nearby ground enemies lose 17% armor for 2.5s.
- **Drill Rig** · Pierces 2 cells behind at 60%. Ignore 8 armor. Hit the furthest advanced creep for +40%. Earth adds 12% chance of a 0.3s stun. +28% direct damage against Earth-marked enemies with active armor reduction, +14% against other Earth-marked enemies.

[Earth](#earth-towers) · [Tech](#tech-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Earth and Water

**Mudslide** · Compendium p. 186

0.8× the hit as bonus damage, and up to 6 creeps within 2 tiles are slowed 45% for 2.5 s.

Burst ×0.8 / slow 45% 2.5s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Clay Snare | Earth | Control | Specialist | 300 | 185 | 1.2s | 4.2 | 154.2 |
| Riverbed Ram | Earth | Damage | Main | 340 | 299 | 1.2s | 4.2 | 249.2 |
| Mudslide | Water | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Silt Cannon | Water | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |

- **Clay Snare** · 1.5 cell splash at 60%. Slow 20% for 1.5s. Every third hit roots the mark for 0.9s. Water adds 3s puddle on the ground target. Roots wet ground enemies in place for 0.7s using normal hold immunity.
- **Riverbed Ram** · 1.5 cell splash at 60%. Shred 25% armor for 3s. Roll 15% for a 0.3s stun. Water adds 3s puddle on the ground target. +22% direct damage against wet targets.
- **Mudslide** · 2 bounces, 2.5 cells, 70% per hop. Slow 30% for 2s. Roll 20% for a one-cell push. Earth adds 12% chance of a 0.3s stun. Earth-marked ground targets leave a 3s mud puddle.
- **Silt Cannon** · 2 bounces, 2.5 cells, 70% per hop. Roll 25% for a 2.5× critical hit. Earth adds 12% chance of a 0.3s stun. +25% direct damage against wet enemies with at least 5 armor.

[Earth](#earth-towers) · [Water](#water-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Earth and Wind

**Sandstorm** · Compendium p. 187

Up to 8 creeps within 2.5 tiles are slowed 30% for 3 s and take 30% of the hit.

Splash 30% 2.5 cells / slow 30% 3s 2.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Sandblast Fault | Earth | Control | Specialist | 300 | 185 | 1.2s | 4.2 | 154.2 |
| Sandblaster | Earth | Damage | Main | 340 | 299 | 1.2s | 4.2 | 249.2 |
| Dust Devil | Wind | Control | Main | 300 | 164 | 1s | 5.5 | 164 |
| Dune Razor | Wind | Damage | Specialist | 340 | 214 | 1s | 5.5 | 214 |

- **Sandblast Fault** · 1.5 cell splash at 60%. Slow 20% for 1.5s. Every third hit roots the mark for 0.9s. Wind adds 10% slow for 1.5s and +25% vs air. Wind-affected ground targets start a fault line extending 2.5 cells behind the target along the shot direction, slowing the target and up to 4 ground enemies on the line by 45% for 2s.
- **Sandblaster** · 1.5 cell splash at 60%. Shred 25% armor for 3s. Roll 15% for a 0.3s stun. Wind adds 10% slow for 1.5s and +25% vs air. +28% direct damage against Wind-affected enemies under crowd control, +14% against other Wind-affected enemies.
- **Dust Devil** · Pierces 2 cells behind at 60%. Slow 25% for 2s. Roll 25% to shove the mark back one cell. Earth adds 12% chance of a 0.3s stun. Earth-marked ground targets release a burst slowing the target and up to 4 nearby ground enemies by 40% for 2s.
- **Dune Razor** · Pierces 2 cells behind at 60%. Deal +80% damage to fliers. Earth adds 12% chance of a 0.3s stun. +28% direct damage against Earth-marked enemies that are flying, +14% against other Earth-marked enemies.

[Earth](#earth-towers) · [Wind](#wind-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Earth and Wood

**Fertile Soil** · Compendium p. 188

0.8× the hit as bonus damage, and it is held fast 0.6 s.

Burst ×0.8 / stun 0.6s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Loam Mound | Earth | Control | Main | 300 | 206 | 1.2s | 4.2 | 171.7 |
| Loam Mound Assault | Earth | Damage | Specialist | 340 | 269 | 1.2s | 4.2 | 224.2 |
| Deep Root Ward | Wood | Control | Specialist | 300 | 154 | 1.1s | 5 | 140 |
| Deep Root | Wood | Damage | Main | 340 | 249 | 1.1s | 5 | 226.4 |

- **Loam Mound** · 1.5 cell splash at 60%. Slow 20% for 1.5s. Every third hit roots the mark for 0.9s. Wood adds 10% damage each second for 4s. Setup gives both builders +15% for 2.5s.
- **Loam Mound Assault** · 1.5 cell splash at 60%. Shred 25% armor for 3s. Roll 15% for a 0.3s stun. Wood adds 10% damage each second for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Deep Root Ward** · 1.5 cell splash at 55%. Slow 20% for 1.5s. Every third hit roots the mark for 1.2s. Earth adds 12% chance of a 0.3s stun. Setup gives both builders +15% for 2.5s.
- **Deep Root** · 1.5 cell splash at 55%. Plant a seed that deals 30% of hit damage per second for 4s. Earth adds 12% chance of a 0.3s stun. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Earth](#earth-towers) · [Wood](#wood-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

---

## Electricity pairings in alphabetical order

[All pairings](#pairing-index) · [Timers and roles](#how-a-pairing-fires) · [Electricity towers](#electricity-towers) · [All guides](#rimewall-guides)

This group contains entries whose first name is Electricity. For partners earlier in the alphabet, use the [full index](#pairing-index). Either builder can trigger a reaction. Marks last 3s and the reaction cooldown is 1s on each target.

[Fire](#electricity-and-fire) · [Gem](#electricity-and-gem) · [Gravity](#electricity-and-gravity) · [Ice](#electricity-and-ice) · [Light](#electricity-and-light) · [Metal](#electricity-and-metal) · [Ninja](#electricity-and-ninja) · [Poison](#electricity-and-poison) · [Sports](#electricity-and-sports) · [Stone](#electricity-and-stone) · [Tech](#electricity-and-tech) · [Water](#electricity-and-water) · [Wind](#electricity-and-wind) · [Wood](#electricity-and-wood)

### Electricity and Fire

**Overload** · Compendium p. 189

Up to 4 creeps within 1.5 tiles take 1.2× the hit, and it is stunned 0.3 s.

Splash 120% 1.5 cells / stun 0.3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Plasma Net | Electricity | Control | Main | 300 | 109 | 0.7s | 4.8 | 155.7 |
| Plasma Conductor | Electricity | Damage | Specialist | 340 | 143 | 0.7s | 4.8 | 204.3 |
| Ionized Smoke | Fire | Control | Specialist | 300 | 126 | 0.9s | 5.5 | 140 |
| Plasma Torch | Fire | Damage | Main | 340 | 204 | 0.9s | 5.5 | 226.7 |

- **Plasma Net** · 3 arcs, 2.5 cells, 60%. Slow 20% for 1.5s. Roll 35% to stun the primary for 0.35s. Fire adds 12% burn per second for 3s. Burning enemies, including air, are held for 0.45s, subject to immunity.
- **Plasma Conductor** · 3 arcs, 2.5 cells, 100%. Every fourth shot doubles. Arcs keep full damage. Fire adds 12% burn per second for 3s. +25% direct damage on each arc against burning or Fire-marked targets.
- **Ionized Smoke** · 1.6 cell splash at 50%. Slow 25% for 1.5s. Roll 20% for a 0.25s ground stun. Electricity adds 30% arc to one extra target within 2.2 cells. Electrically marked targets emit ionized smoke slowing the target and up to three neighbors, including air, by 35% for 2s.
- **Plasma Torch** · 1.6 cell splash at 50%. Burn for 35% of hit damage each second for 3s. Electricity adds 30% arc to one extra target within 2.2 cells. +30% direct damage against electrically marked shielded enemies, +15% against other electrically marked enemies.

[Electricity](#electricity-towers) · [Fire](#fire-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Electricity and Gem

**Quartz Charge** · Compendium p. 190

3 creeps within 2.5 tiles take the full hit, and it is stunned 0.3 s.

Chain 100% 2.5 cells / stun 0.3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Facet Relay | Electricity | Control | Specialist | 300 | 98 | 0.7s | 4.8 | 140 |
| Topaz Tesla | Electricity | Damage | Main | 340 | 158 | 0.7s | 4.8 | 225.7 |
| Piezo Crystal | Gem | Control | Main | 300 | 200 | 1s | 5.5 | 200 |
| Charged Topaz | Gem | Damage | Specialist | 340 | 261 | 1s | 5.5 | 261 |

- **Facet Relay** · 3 arcs, 2.5 cells, 60%. Slow 20% for 1.5s. Roll 35% to stun the primary for 0.35s. Gem adds 2g per kill. Gem-marked targets and up to two nearby enemies including air are stunned for 0.35s, subject to immunity.
- **Topaz Tesla** · 3 arcs, 2.5 cells, 100%. Every fourth shot doubles. Arcs keep full damage. Gem adds 2g per kill. +28% direct damage against shielded Gem-marked targets, +14% otherwise if marked.
- **Piezo Crystal** · Single target. Slow 25% for 1.5s. Roll 25% for a 0.3s stun. Electricity adds 30% arc to one extra target within 2.2 cells. Electrically marked ground and air enemies enter stasis for 0.45s, excluding bosses and hold-immune enemies.
- **Charged Topaz** · Single target. Roll 30% to double damage. Electricity adds 30% arc to one extra target within 2.2 cells. +30% direct damage against electrically marked shielded enemies, +15% otherwise if marked.

[Electricity](#electricity-towers) · [Gem](#gem-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Electricity and Gravity

**Railgun** · Compendium p. 191

2.5× the hit as bonus damage.

Burst ×2.5

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Magnetic Cage | Electricity | Control | Specialist | 300 | 98 | 0.7s | 4.8 | 140 |
| Railstorm | Electricity | Damage | Main | 340 | 158 | 0.7s | 4.8 | 225.7 |
| Magnetar | Gravity | Control | Main | 300 | 206 | 1.3s | 4 | 158.5 |
| Magnetic Crusher | Gravity | Damage | Specialist | 340 | 269 | 1.3s | 4 | 206.9 |

- **Magnetic Cage** · 3 arcs, 2.5 cells, 60%. Slow 20% for 1.5s. Roll 35% to stun the primary for 0.35s. Gravity adds 15% chance of a 0.6-cell push. Gravity-marked ground targets are held for 0.5s.
- **Railstorm** · 3 arcs, 2.5 cells, 100%. Every fourth shot doubles. Arcs keep full damage. Gravity adds 15% chance of a 0.6-cell push. +25% direct damage on each arc against Gravity-marked targets.
- **Magnetar** · Pulse to 5 others at 60%. Slam the mark for 0.5s. Roll 35% to push it back 0.8 cell. Electricity adds 30% arc to one extra target within 2.2 cells. Electrically marked ground targets are pushed back 0.75 cells, excluding bosses.
- **Magnetic Crusher** · Pulse to 5 others at 60%. Add 4% of current HP, capped at 3× base damage. Electricity adds 30% arc to one extra target within 2.2 cells. +20% direct damage against electrically marked targets, before the separate current-HP term.

[Electricity](#electricity-towers) · [Gravity](#gravity-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Electricity and Ice

**Superconduct** · Compendium p. 192

Strips half its armor for 4 s (up to 75% from a high-rank tower).

Either builder can prime. Bonus damage uses the triggering hit and applicable effect power.

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cryogenic Grid | Electricity | Control | Specialist | 300 | 98 | 0.7s | 4.8 | 140 |
| Hailstorm Conductor | Electricity | Damage | Main | 340 | 158 | 0.7s | 4.8 | 225.7 |
| Freezing Coil | Ice | Control | Main | 300 | 156 | 1s | 5.5 | 156 |
| Cryo Discharge | Ice | Damage | Specialist | 340 | 204 | 1s | 5.5 | 204 |

- **Cryogenic Grid** · 3 arcs, 2.5 cells, 60%. Slow 20% for 1.5s. Roll 35% to stun the primary for 0.35s. Ice adds 15% slow for 1.5s. Chilled targets lose 20% armor for 3s.
- **Hailstorm Conductor** · 3 arcs, 2.5 cells, 100%. Every fourth shot doubles. Arcs keep full damage. Ice adds 15% slow for 1.5s. +25% direct damage on each arc against frozen targets, +12.5% against chilled targets.
- **Freezing Coil** · 1.4 cell splash at 50%. Slow 40% for 2s. Every fourth hit freezes for 0.8s. Electricity adds 30% arc to one extra target within 2.2 cells. Electrically marked ground targets freeze for 0.6s, bosses and immune enemies receive a 50% slow instead.
- **Cryo Discharge** · 1.4 cell splash at 50%. Slow 20% for 1.5s. Deal +80% to controlled targets. Electricity adds 30% arc to one extra target within 2.2 cells. +30% direct damage against electrically marked frozen targets, +15% against electrically marked chilled targets.

[Electricity](#electricity-towers) · [Ice](#ice-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Electricity and Light

**Radiant Arc** · Compendium p. 193

The attack arcs to 4 creeps within 3 tiles for the full hit.

Chain 100% 3 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Strobe | Electricity | Control | Main | 300 | 109 | 0.7s | 4.8 | 155.7 |
| Radiant Coil | Electricity | Damage | Specialist | 340 | 143 | 0.7s | 4.8 | 204.3 |
| Halo Grid | Light | Control | Specialist | 300 | 148 | 1s | 6 | 148 |
| Sunbolt | Light | Damage | Main | 340 | 238 | 1s | 6 | 238 |

- **Strobe** · 3 arcs, 2.5 cells, 60%. Slow 20% for 1.5s. Roll 35% to stun the primary for 0.35s. Light adds +25% above half HP. Light-marked enemies above 50% HP, including air, are held for 0.45s.
- **Radiant Coil** · 3 arcs, 2.5 cells, 100%. Every fourth shot doubles. Arcs keep full damage. Light adds +25% above half HP. +28% direct damage on each arc against Light-marked enemies above 50% health.
- **Halo Grid** · Pierces 2 cells behind at 50%. Slow 15% for 1.5s. Above half HP, roll 50% to stun for 0.35s. Electricity adds 30% arc to one extra target within 2.2 cells. Electrically marked targets receive 15% exposure for 2.5s.
- **Sunbolt** · Pierces 2 cells behind at 50%. Deal +60% above half HP. Electricity adds 30% arc to one extra target within 2.2 cells. +30% direct damage against electrically marked enemies above 50% health, +15% against other electrically marked enemies.

[Electricity](#electricity-towers) · [Light](#light-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Electricity and Metal

**Conductive Relay** · Compendium p. 194

The attack arcs to 3 creeps within 3 tiles for 80% of the hit each.

Chain 80% 3 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Arc Welder | Electricity | Control | Main | 300 | 109 | 0.7s | 4.8 | 155.7 |
| Arc Welder Assault | Electricity | Damage | Specialist | 340 | 143 | 0.7s | 4.8 | 204.3 |
| Copper Coil Ward | Metal | Control | Specialist | 300 | 144 | 1s | 5 | 144 |
| Copper Coil | Metal | Damage | Main | 340 | 232 | 1s | 5 | 232 |

- **Arc Welder** · 3 arcs, 2.5 cells, 60%. Slow 20% for 1.5s. Roll 35% to stun the primary for 0.35s. Metal adds +12% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Arc Welder Assault** · 3 arcs, 2.5 cells, 100%. Every fourth shot doubles. Arcs keep full damage. Metal adds +12% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Copper Coil Ward** · 2 bounces, 2.5 cells, 70% per hop. Slow 20% for 1.5s and shred 20% armor for 3s. Electricity adds 30% arc to one extra target within 2.2 cells. Setup gives both builders +15% for 2.5s.
- **Copper Coil** · 2 bounces, 2.5 cells, 70% per hop. Ignore 6 armor. Roll 25% for a 2.2× critical hit. Electricity adds 30% arc to one extra target within 2.2 cells. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Electricity](#electricity-towers) · [Metal](#metal-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Electricity and Ninja

**Thundercut** · Compendium p. 195

The cut arcs to 3 more creeps within 3 tiles for the full hit.

Chain 100% 3 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Shock Dojo | Electricity | Control | Main | 300 | 109 | 0.7s | 4.8 | 155.7 |
| Lightning Shuriken | Electricity | Damage | Specialist | 340 | 143 | 0.7s | 4.8 | 204.3 |
| Shock Wire | Ninja | Control | Specialist | 300 | 97 | 0.6s | 2.4 | 161.7 |
| Thunder Blade | Ninja | Damage | Main | 340 | 157 | 0.6s | 2.4 | 261.7 |

- **Shock Dojo** · 3 arcs, 2.5 cells, 60%. Slow 20% for 1.5s. Roll 35% to stun the primary for 0.35s. Ninja adds +50% every third repeated hit. Setup gives both builders +15% for 2.5s.
- **Lightning Shuriken** · 3 arcs, 2.5 cells, 100%. Every fourth shot doubles. Arcs keep full damage. Ninja adds +50% every third repeated hit. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Shock Wire** · Pulse to 3 others at 70%. Slow 35% for 2s. Roll 25% to stun the mark for 0.3s. Electricity adds 30% arc to one extra target within 2.2 cells. Setup gives both builders +15% for 2.5s.
- **Thunder Blade** · Pulse to 3 others at 70%. Roll 35% for a 2.5× critical hit. Execute non-bosses below 12% HP. Electricity adds 30% arc to one extra target within 2.2 cells. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Electricity](#electricity-towers) · [Ninja](#ninja-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Electricity and Poison

**Toxic Shock** · Compendium p. 196

Doubles the venom on it (by at most 1.5× the hit) and adds 40% of the hit as more venom.

Refreshes the venom timer to 4s.

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Galvanic Bog | Electricity | Control | Specialist | 300 | 98 | 0.7s | 4.8 | 140 |
| Toxic Coil | Electricity | Damage | Main | 340 | 158 | 0.7s | 4.8 | 225.7 |
| Galvanic Sludge | Poison | Control | Main | 300 | 156 | 1s | 7 | 156 |
| Battery Acid Spray | Poison | Damage | Specialist | 340 | 204 | 1s | 7 | 204 |

- **Galvanic Bog** · 3 arcs, 2.5 cells, 60%. Slow 20% for 1.5s. Roll 35% to stun the primary for 0.35s. Poison adds 12% venom DPS for 4s. Setup gives both builders +15% for 2.5s.
- **Toxic Coil** · 3 arcs, 2.5 cells, 100%. Every fourth shot doubles. Arcs keep full damage. Poison adds 12% venom DPS for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Galvanic Sludge** · 1.4 cell splash at 45%. Slow 35% for 2.5s. Add 15% of the hit to venom DPS for 4s. Electricity adds 30% arc to one extra target within 2.2 cells. Setup gives both builders +15% for 2.5s.
- **Battery Acid Spray** · 1.4 cell splash at 45%. Add 45% of the hit to venom DPS. Refresh for 4s. Electricity adds 30% arc to one extra target within 2.2 cells. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Electricity](#electricity-towers) · [Poison](#poison-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Electricity and Sports

**Buzzer Beater** · Compendium p. 197

3 creeps within 2.5 tiles take the full hit, and the mark is stunned 0.4 s.

Chain 100% 2.5 cells / stun 0.4s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Electric Fence Serve | Electricity | Control | Specialist | 300 | 98 | 0.7s | 4.8 | 140 |
| Power Serve | Electricity | Damage | Main | 340 | 158 | 0.7s | 4.8 | 225.7 |
| Buzzer | Sports | Control | Main | 300 | 144 | 0.9s | 5.5 | 160 |
| Buzzer Beater | Sports | Damage | Specialist | 340 | 188 | 0.9s | 5.5 | 208.9 |

- **Electric Fence Serve** · 3 arcs, 2.5 cells, 60%. Slow 20% for 1.5s. Roll 35% to stun the primary for 0.35s. Sports adds +3% per streak hit, up to 30%. Setup gives both builders +15% for 2.5s.
- **Power Serve** · 3 arcs, 2.5 cells, 100%. Every fourth shot doubles. Arcs keep full damage. Sports adds +3% per streak hit, up to 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Buzzer** · 2 bounces, 2.5 cells, 70% per hop. Roll 30% for a one-cell kick. A three-hit strike stuns for 0.4s. Electricity adds 30% arc to one extra target within 2.2 cells. Setup gives both builders +15% for 2.5s.
- **Buzzer Beater** · 2 bounces, 2.5 cells, 70% per hop. Consecutive hits add 6%, capped at +60%. Grace is 0.6s beyond the interval. Electricity adds 30% arc to one extra target within 2.2 cells. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Electricity](#electricity-towers) · [Sports](#sports-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Electricity and Stone

**Piezo** · Compendium p. 198

1.5× the hit as bonus damage, and arcs to 2 creeps within 2 tiles for 60%.

Burst ×1.5 / chain 60% 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lodestone Coil | Electricity | Control | Main | 300 | 109 | 0.7s | 4.8 | 155.7 |
| Thunderstone Arc | Electricity | Damage | Specialist | 340 | 143 | 0.7s | 4.8 | 204.3 |
| Thunderstone Ward | Stone | Control | Specialist | 300 | 198 | 1s | 4.5 | 198 |
| Thunderstone | Stone | Damage | Main | 340 | 319 | 1s | 4.5 | 319 |

- **Lodestone Coil** · 3 arcs, 2.5 cells, 60%. Slow 20% for 1.5s. Roll 35% to stun the primary for 0.35s. Stone adds 6% armor shred per hit for 4s, capped at 30%. Stone-marked targets and up to 2 nearby ground or air enemies are held for 0.35s, subject to immunity.
- **Thunderstone Arc** · 3 arcs, 2.5 cells, 100%. Every fourth shot doubles. Arcs keep full damage. Stone adds 6% armor shred per hit for 4s, capped at 30%. +28% direct damage against Stone-marked enemies with at least 5 armor, +14% against other Stone-marked enemies.
- **Thunderstone Ward** · Single target. Slow 20% for 1.5s. Shred 15% armor for 3s. Roll 25% to stun for 0.6s. Electricity adds 30% arc to one extra target within 2.2 cells. Electrically marked ground targets lose 18% armor and are slowed 35% for 2.5s.
- **Thunderstone** · Single target. Roll 30% for a 2.3× critical hit. Electricity adds 30% arc to one extra target within 2.2 cells. +30% direct damage against electrically marked enemies with an active shield, +15% against other electrically marked enemies.

[Electricity](#electricity-towers) · [Stone](#stone-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Electricity and Tech

**Emp** · Compendium p. 199

35% of its armor fails for 3 s, and up to 5 creeps within 1.5 tiles are stunned 0.3 s.

Stun 0.3s 1.5 cells / shred 35% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Taser Grid | Electricity | Control | Main | 300 | 109 | 0.7s | 4.8 | 155.7 |
| EMP Arc | Electricity | Damage | Specialist | 340 | 143 | 0.7s | 4.8 | 204.3 |
| Magnetic Tripwire | Tech | Control | Specialist | 300 | 213 | 1.6s | 9 | 133.1 |
| Railgun | Tech | Damage | Main | 340 | 342 | 1.6s | 9 | 213.8 |

- **Taser Grid** · 3 arcs, 2.5 cells, 60%. Slow 20% for 1.5s. Roll 35% to stun the primary for 0.35s. Tech adds 4 armor penetration. Shielded targets become exposed to 12% extra incoming damage for 2s.
- **EMP Arc** · 3 arcs, 2.5 cells, 100%. Every fourth shot doubles. Arcs keep full damage. Tech adds 4 armor penetration. +30% direct damage to targets that have an active shield.
- **Magnetic Tripwire** · Pierces 2 cells behind at 60%. Every third shot roots up to three ground creeps within 1 cell for 1s. Electricity adds 30% arc to one extra target within 2.2 cells. Electrically marked ground targets are held for 0.55s.
- **Railgun** · Pierces 2 cells behind at 60%. Ignore 8 armor. Hit the furthest advanced creep for +40%. Electricity adds 30% arc to one extra target within 2.2 cells. +30% direct damage to electrically marked targets with at least 5 armor, +15% against other electrically marked targets.

[Electricity](#electricity-towers) · [Tech](#tech-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Electricity and Water

**Electrocute** · Compendium p. 200

The charge runs to 4 creeps within 3 tiles for 1.1× the hit, and it is stunned 0.3 s.

Chain 110% 3 cells / stun 0.3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Static Lagoon | Electricity | Control | Specialist | 300 | 98 | 0.7s | 4.8 | 140 |
| Electric Eel | Electricity | Damage | Main | 340 | 158 | 0.7s | 4.8 | 225.7 |
| Shock Tide | Water | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Conductive Torrent | Water | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |

- **Static Lagoon** · 3 arcs, 2.5 cells, 60%. Slow 20% for 1.5s. Roll 35% to stun the primary for 0.35s. Water adds 3s puddle on the ground target. Stuns a wet ground target for 0.55s, subject to hold immunity.
- **Electric Eel** · 3 arcs, 2.5 cells, 100%. Every fourth shot doubles. Arcs keep full damage. Water adds 3s puddle on the ground target. +25% direct damage to wet targets on each arc.
- **Shock Tide** · 2 bounces, 2.5 cells, 70% per hop. Slow 30% for 2s. Roll 20% for a one-cell push. Electricity adds 30% arc to one extra target within 2.2 cells. Electrified targets leave a 2.5s puddle at their feet, slowing ground creeps and supporting Water towers.
- **Conductive Torrent** · 2 bounces, 2.5 cells, 70% per hop. Roll 25% for a 2.5× critical hit. Electricity adds 30% arc to one extra target within 2.2 cells. +25% direct damage against soaked, misted or puddle-standing enemies.

[Electricity](#electricity-towers) · [Water](#water-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Electricity and Wind

**Storm** · Compendium p. 201

The bolt arcs to 3 more creeps within 3 tiles for 80% of the hit each.

Either builder can prime. Bonus damage uses the triggering hit and applicable effect power.

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Static Cyclone | Electricity | Control | Specialist | 300 | 98 | 0.7s | 4.8 | 140 |
| Storm Front | Electricity | Damage | Main | 340 | 158 | 0.7s | 4.8 | 225.7 |
| Thunderhead | Wind | Control | Main | 300 | 164 | 1s | 5.5 | 164 |
| Lightning Funnel | Wind | Damage | Specialist | 340 | 214 | 1s | 5.5 | 214 |

- **Static Cyclone** · 3 arcs, 2.5 cells, 60%. Slow 20% for 1.5s. Roll 35% to stun the primary for 0.35s. Wind adds 10% slow for 1.5s and +25% vs air. Wind-affected enemies release a static burst slowing the target and up to three nearby enemies, including air, by 30% for 1.5s.
- **Storm Front** · 3 arcs, 2.5 cells, 100%. Every fourth shot doubles. Arcs keep full damage. Wind adds 10% slow for 1.5s and +25% vs air. +25% direct damage on each arc against Wind-affected enemies.
- **Thunderhead** · Pierces 2 cells behind at 60%. Slow 25% for 2s. Roll 25% to shove the mark back one cell. Electricity adds 30% arc to one extra target within 2.2 cells. Electrically marked enemies, including air, can be stunned for 0.45s, subject to hold immunity.
- **Lightning Funnel** · Pierces 2 cells behind at 60%. Deal +80% damage to fliers. Electricity adds 30% arc to one extra target within 2.2 cells. +30% direct damage against electrically marked air enemies, +15% against electrically marked ground enemies.

[Electricity](#electricity-towers) · [Wind](#wind-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Electricity and Wood

**Conductive Roots** · Compendium p. 202

4 creeps within 2.5 tiles take 70% of the hit, and it and up to 4 there are slowed 20% for 1.5 s.

Chain 70% 2.5 cells / slow 20% 1.5s 2.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Static Thicket Ward | Electricity | Control | Specialist | 300 | 98 | 0.7s | 4.8 | 140 |
| Static Thicket | Electricity | Damage | Main | 340 | 158 | 0.7s | 4.8 | 225.7 |
| Lightning Oak | Wood | Control | Main | 300 | 172 | 1.1s | 5 | 156.4 |
| Lightning Oak Assault | Wood | Damage | Specialist | 340 | 224 | 1.1s | 5 | 203.6 |

- **Static Thicket Ward** · 3 arcs, 2.5 cells, 60%. Slow 20% for 1.5s. Roll 35% to stun the primary for 0.35s. Wood adds 10% damage each second for 4s. Setup gives both builders +15% for 2.5s.
- **Static Thicket** · 3 arcs, 2.5 cells, 100%. Every fourth shot doubles. Arcs keep full damage. Wood adds 10% damage each second for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Lightning Oak** · 1.5 cell splash at 55%. Slow 20% for 1.5s. Every third hit roots the mark for 1.2s. Electricity adds 30% arc to one extra target within 2.2 cells. Setup gives both builders +15% for 2.5s.
- **Lightning Oak Assault** · 1.5 cell splash at 55%. Plant a seed that deals 30% of hit damage per second for 4s. Electricity adds 30% arc to one extra target within 2.2 cells. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Electricity](#electricity-towers) · [Wood](#wood-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

---

## Fire pairings in alphabetical order

[All pairings](#pairing-index) · [Timers and roles](#how-a-pairing-fires) · [Fire towers](#fire-towers) · [All guides](#rimewall-guides)

This group contains entries whose first name is Fire. For partners earlier in the alphabet, use the [full index](#pairing-index). Either builder can trigger a reaction. Marks last 3s and the reaction cooldown is 1s on each target.

[Gem](#fire-and-gem) · [Gravity](#fire-and-gravity) · [Ice](#fire-and-ice) · [Light](#fire-and-light) · [Metal](#fire-and-metal) · [Ninja](#fire-and-ninja) · [Poison](#fire-and-poison) · [Sports](#fire-and-sports) · [Stone](#fire-and-stone) · [Tech](#fire-and-tech) · [Water](#fire-and-water) · [Wind](#fire-and-wind) · [Wood](#fire-and-wood)

### Fire and Gem

**Ruby Flare** · Compendium p. 203

The target burns for 40% of the hit a second, and up to 3 creeps nearby take 70%.

Splash 70% 1.5 cells / burn 40%/s 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ruby Ward | Fire | Control | Specialist | 300 | 126 | 0.9s | 5.5 | 140 |
| Ruby Furnace | Fire | Damage | Main | 340 | 204 | 0.9s | 5.5 | 226.7 |
| Smoldering Facet | Gem | Control | Main | 300 | 200 | 1s | 5.5 | 200 |
| Ruby Detonation | Gem | Damage | Specialist | 340 | 261 | 1s | 5.5 | 261 |

- **Ruby Ward** · 1.6 cell splash at 50%. Slow 25% for 1.5s. Roll 20% for a 0.25s ground stun. Gem adds 2g per kill. Gem-marked ground targets trigger a burst slowing the target and up to three nearby ground enemies by 35% for 2s.
- **Ruby Furnace** · 1.6 cell splash at 50%. Burn for 35% of hit damage each second for 3s. Gem adds 2g per kill. +28% direct damage to exposed Gem-marked enemies, +14% otherwise if marked.
- **Smoldering Facet** · Single target. Slow 25% for 1.5s. Roll 25% for a 0.3s stun. Fire adds 12% burn per second for 3s. Burning ground targets and up to three nearby ground enemies lose 15% armor for 2.5s.
- **Ruby Detonation** · Single target. Roll 30% to double damage. Fire adds 12% burn per second for 3s. +30% direct damage against burning enemies with at least 5 armor, +15% otherwise if burning.

[Fire](#fire-towers) · [Gem](#gem-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Fire and Gravity

**Meteor** · Compendium p. 204

2× the hit as bonus damage, and 60% to up to 4 creeps within 1.5 tiles.

Burst ×2 / splash 60% 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Magma Pull Well | Fire | Control | Specialist | 300 | 126 | 0.9s | 5.5 | 140 |
| Meteor Forge | Fire | Damage | Main | 340 | 204 | 0.9s | 5.5 | 226.7 |
| Star Core | Gravity | Control | Main | 300 | 206 | 1.3s | 4 | 158.5 |
| Falling Star | Gravity | Damage | Specialist | 340 | 269 | 1.3s | 4 | 206.9 |

- **Magma Pull Well** · 1.6 cell splash at 50%. Slow 25% for 1.5s. Roll 20% for a 0.25s ground stun. Gravity adds 15% chance of a 0.6-cell push. Setup gives both builders +15% for 2.5s.
- **Meteor Forge** · 1.6 cell splash at 50%. Burn for 35% of hit damage each second for 3s. Gravity adds 15% chance of a 0.6-cell push. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Star Core** · Pulse to 5 others at 60%. Slam the mark for 0.5s. Roll 35% to push it back 0.8 cell. Fire adds 12% burn per second for 3s. Setup gives both builders +15% for 2.5s.
- **Falling Star** · Pulse to 5 others at 60%. Add 4% of current HP, capped at 3× base damage. Fire adds 12% burn per second for 3s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Fire](#fire-towers) · [Gravity](#gravity-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Fire and Ice

**Shatter** · Compendium p. 205

Deal 2.5× the triggering hit as bonus damage and consume frost. Steam slows up to five nearby creeps by 35% for 2s.

Steam reaches 1.5 cells. The hit clears frost stacks.

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Thermal Curtain | Fire | Control | Specialist | 300 | 126 | 0.9s | 5.5 | 140 |
| Frostfire Brazier | Fire | Damage | Main | 340 | 204 | 0.9s | 5.5 | 226.7 |
| Steam Vent | Ice | Control | Main | 300 | 156 | 1s | 5.5 | 156 |
| Thermal Lance | Ice | Damage | Specialist | 340 | 204 | 1s | 5.5 | 204 |

- **Thermal Curtain** · 1.6 cell splash at 50%. Slow 25% for 1.5s. Roll 20% for a 0.25s ground stun. Ice adds 15% slow for 1.5s. Chilled targets become exposed to 15% extra incoming damage for 2s.
- **Frostfire Brazier** · 1.6 cell splash at 50%. Burn for 35% of hit damage each second for 3s. Ice adds 15% slow for 1.5s. +30% direct damage against frozen targets, +15% against chilled targets.
- **Steam Vent** · 1.4 cell splash at 50%. Slow 40% for 2s. Every fourth hit freezes for 0.8s. Fire adds 12% burn per second for 3s. Burning ground targets release steam slowing the target and up to four neighbors by 35% for 2s.
- **Thermal Lance** · 1.4 cell splash at 50%. Slow 20% for 1.5s. Deal +80% to controlled targets. Fire adds 12% burn per second for 3s. +30% direct damage against burning frozen enemies, +15% against burning chilled enemies.

[Fire](#fire-towers) · [Ice](#ice-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Fire and Light

**Sunfire** · Compendium p. 206

Up to 4 creeps within 1.5 tiles burn for 50% of the hit a second.

Burn 50%/s 3s 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dazzle Flare | Fire | Control | Specialist | 300 | 126 | 0.9s | 5.5 | 140 |
| Sunfire Crown | Fire | Damage | Main | 340 | 204 | 0.9s | 5.5 | 226.7 |
| Blinding Flare | Light | Control | Main | 300 | 164 | 1s | 6 | 164 |
| Solar Flare | Light | Damage | Specialist | 340 | 214 | 1s | 6 | 214 |

- **Dazzle Flare** · 1.6 cell splash at 50%. Slow 25% for 1.5s. Roll 20% for a 0.25s ground stun. Light adds +25% above half HP. Setup gives both builders +15% for 2.5s.
- **Sunfire Crown** · 1.6 cell splash at 50%. Burn for 35% of hit damage each second for 3s. Light adds +25% above half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Blinding Flare** · Pierces 2 cells behind at 50%. Slow 15% for 1.5s. Above half HP, roll 50% to stun for 0.35s. Fire adds 12% burn per second for 3s. Setup gives both builders +15% for 2.5s.
- **Solar Flare** · Pierces 2 cells behind at 50%. Deal +60% above half HP. Fire adds 12% burn per second for 3s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Fire](#fire-towers) · [Light](#light-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Fire and Metal

**Superheated Shrapnel** · Compendium p. 207

The target and up to 3 creeps within 1.5 tiles burn for 40% of the hit a second for 3 s.

Burn 40%/s 3s 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Molten Pour Ward | Fire | Control | Specialist | 300 | 126 | 0.9s | 5.5 | 140 |
| Molten Pour | Fire | Damage | Main | 340 | 204 | 0.9s | 5.5 | 226.7 |
| Blast Furnace | Metal | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Blast Furnace Assault | Metal | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |

- **Molten Pour Ward** · 1.6 cell splash at 50%. Slow 25% for 1.5s. Roll 20% for a 0.25s ground stun. Metal adds +12% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Molten Pour** · 1.6 cell splash at 50%. Burn for 35% of hit damage each second for 3s. Metal adds +12% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Blast Furnace** · 2 bounces, 2.5 cells, 70% per hop. Slow 20% for 1.5s and shred 20% armor for 3s. Fire adds 12% burn per second for 3s. Setup gives both builders +15% for 2.5s.
- **Blast Furnace Assault** · 2 bounces, 2.5 cells, 70% per hop. Ignore 6 armor. Roll 25% for a 2.2× critical hit. Fire adds 12% burn per second for 3s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Fire](#fire-towers) · [Metal](#metal-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Fire and Ninja

**Blazing Cut** · Compendium p. 208

1.8× the hit as bonus damage, and it burns for 30% of the hit a second for 3 s.

Burst ×1.8 / burn 30%/s 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Smoke Bomb Den | Fire | Control | Main | 300 | 140 | 0.9s | 5.5 | 155.6 |
| Crimson Shuriken | Fire | Damage | Specialist | 340 | 183 | 0.9s | 5.5 | 203.3 |
| Ember Ambush | Ninja | Control | Specialist | 300 | 97 | 0.6s | 2.4 | 161.7 |
| Flame Katana | Ninja | Damage | Main | 340 | 157 | 0.6s | 2.4 | 261.7 |

- **Smoke Bomb Den** · 1.6 cell splash at 50%. Slow 25% for 1.5s. Roll 20% for a 0.25s ground stun. Ninja adds +50% every third repeated hit. Ninja-marked targets receive 15% exposure for 2s.
- **Crimson Shuriken** · 1.6 cell splash at 50%. Burn for 35% of hit damage each second for 3s. Ninja adds +50% every third repeated hit. +30% direct damage against Ninja-marked enemies below 50% health.
- **Ember Ambush** · Pulse to 3 others at 70%. Slow 35% for 2s. Roll 25% to stun the mark for 0.3s. Fire adds 12% burn per second for 3s. Burning ground targets are held for 0.5s.
- **Flame Katana** · Pulse to 3 others at 70%. Roll 35% for a 2.5× critical hit. Execute non-bosses below 12% HP. Fire adds 12% burn per second for 3s. +30% direct damage against burning enemies below 50% HP, +15% against healthier burning enemies.

[Fire](#fire-towers) · [Ninja](#ninja-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Fire and Poison

**Ignite** · Compendium p. 209

The whole venom pool burns at once for 1.5×, and 40% splashes onto up to 5 creeps nearby.

Venom pool = stored venom DPS × 4. Splash reaches 1.6 cells.

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Fume Furnace | Fire | Control | Specialist | 300 | 126 | 0.9s | 5.5 | 140 |
| Toxic Inferno | Fire | Damage | Main | 340 | 204 | 0.9s | 5.5 | 226.7 |
| Choking Smoke | Poison | Control | Main | 300 | 156 | 1s | 7 | 156 |
| Combustion Spitter | Poison | Damage | Specialist | 340 | 204 | 1s | 7 | 204 |

- **Fume Furnace** · 1.6 cell splash at 50%. Slow 25% for 1.5s. Roll 20% for a 0.25s ground stun. Poison adds 12% venom DPS for 4s. Poisoned enemies become exposed to 12% extra incoming damage for 2s.
- **Toxic Inferno** · 1.6 cell splash at 50%. Burn for 35% of hit damage each second for 3s. Poison adds 12% venom DPS for 4s. +25% direct damage against poisoned enemies, no multiplication of existing venom pools.
- **Choking Smoke** · 1.4 cell splash at 45%. Slow 35% for 2.5s. Add 15% of the hit to venom DPS for 4s. Fire adds 12% burn per second for 3s. Burning or Fire-marked ground targets release choking smoke slowing the target and up to four nearby ground enemies by 35% for 2s.
- **Combustion Spitter** · 1.4 cell splash at 45%. Add 45% of the hit to venom DPS. Refresh for 4s. Fire adds 12% burn per second for 3s. +25% direct damage against burning or Fire-marked targets, no multiplication of existing venom pools.

[Fire](#fire-towers) · [Poison](#poison-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Fire and Sports

**Heater** · Compendium p. 210

0.8× the hit as bonus damage, and it and 2 creeps beside it burn for 50% of the hit a second.

Burst ×0.8 / burn 50%/s 3s 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hot Potato Toss | Fire | Control | Specialist | 300 | 126 | 0.9s | 5.5 | 140 |
| Fireball Pitcher | Fire | Damage | Main | 340 | 204 | 0.9s | 5.5 | 226.7 |
| Fire Drill | Sports | Control | Main | 300 | 144 | 0.9s | 5.5 | 160 |
| Flaming Fastball | Sports | Damage | Specialist | 340 | 188 | 0.9s | 5.5 | 208.9 |

- **Hot Potato Toss** · 1.6 cell splash at 50%. Slow 25% for 1.5s. Roll 20% for a 0.25s ground stun. Sports adds +3% per streak hit, up to 30%. Setup gives both builders +15% for 2.5s.
- **Fireball Pitcher** · 1.6 cell splash at 50%. Burn for 35% of hit damage each second for 3s. Sports adds +3% per streak hit, up to 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Fire Drill** · 2 bounces, 2.5 cells, 70% per hop. Roll 30% for a one-cell kick. A three-hit strike stuns for 0.4s. Fire adds 12% burn per second for 3s. Setup gives both builders +15% for 2.5s.
- **Flaming Fastball** · 2 bounces, 2.5 cells, 70% per hop. Consecutive hits add 6%, capped at +60%. Grace is 0.6s beyond the interval. Fire adds 12% burn per second for 3s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Fire](#fire-towers) · [Sports](#sports-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Fire and Stone

**Slag** · Compendium p. 211

1.2× the hit as bonus damage, and 30% of its armor melts away for 4 s.

Burst ×1.2 / shred 30% 4s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Basalt Vent | Fire | Control | Specialist | 300 | 126 | 0.9s | 5.5 | 140 |
| Magma Hammer | Fire | Damage | Main | 340 | 204 | 0.9s | 5.5 | 226.7 |
| Lava Crust | Stone | Control | Main | 300 | 220 | 1s | 4.5 | 220 |
| Obsidian Maul | Stone | Damage | Specialist | 340 | 287 | 1s | 4.5 | 287 |

- **Basalt Vent** · 1.6 cell splash at 50%. Slow 25% for 1.5s. Roll 20% for a 0.25s ground stun. Stone adds 6% armor shred per hit for 4s, capped at 30%. Stone-marked ground targets release molten debris slowing the target and up to three neighbors by 40% for 2s.
- **Magma Hammer** · 1.6 cell splash at 50%. Burn for 35% of hit damage each second for 3s. Stone adds 6% armor shred per hit for 4s, capped at 30%. +28% direct damage against Stone-marked enemies with at least 5 armor, +14% against other Stone-marked enemies.
- **Lava Crust** · Single target. Slow 20% for 1.5s. Shred 15% armor for 3s. Roll 25% to stun for 0.6s. Fire adds 12% burn per second for 3s. Burning enemies lose 20% armor for 3s.
- **Obsidian Maul** · Single target. Roll 30% for a 2.3× critical hit. Fire adds 12% burn per second for 3s. +30% direct damage against burning enemies with at least 5 armor, +15% against other burning enemies.

[Fire](#fire-towers) · [Stone](#stone-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Fire and Tech

**Thermite** · Compendium p. 212

The target burns for 60% of the hit a second for 3 s, through armor.

Burn 60%/s 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Smoke Screen Rig | Fire | Control | Specialist | 300 | 126 | 0.9s | 5.5 | 140 |
| Napalm Battery | Fire | Damage | Main | 340 | 204 | 0.9s | 5.5 | 226.7 |
| Thermite Snare | Tech | Control | Main | 300 | 236 | 1.6s | 9 | 147.5 |
| Thermite Rail | Tech | Damage | Specialist | 340 | 308 | 1.6s | 9 | 192.5 |

- **Smoke Screen Rig** · 1.6 cell splash at 50%. Slow 25% for 1.5s. Roll 20% for a 0.25s ground stun. Tech adds 4 armor penetration. Tech-marked ground targets trigger a smoke burst slowing the target and up to four nearby ground enemies by 35% for 2s.
- **Napalm Battery** · 1.6 cell splash at 50%. Burn for 35% of hit damage each second for 3s. Tech adds 4 armor penetration. +28% direct damage to shielded Tech-marked targets, +14% otherwise if marked.
- **Thermite Snare** · Pierces 2 cells behind at 60%. Every third shot roots up to three ground creeps within 1 cell for 1s. Fire adds 12% burn per second for 3s. Burning targets lose 20% armor for 3s.
- **Thermite Rail** · Pierces 2 cells behind at 60%. Ignore 8 armor. Hit the furthest advanced creep for +40%. Fire adds 12% burn per second for 3s. +30% direct damage to burning targets with at least 5 armor, +15% otherwise if burning.

[Fire](#fire-towers) · [Tech](#tech-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Fire and Water

**Scald** · Compendium p. 213

1.5× the hit as bonus damage, and steam slows up to 5 creeps within 1.5 tiles 25% for 2 s.

Burst ×1.5 / slow 25% 2s 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Steam Curtain | Fire | Control | Specialist | 300 | 126 | 0.9s | 5.5 | 140 |
| Boiling Kettle | Fire | Damage | Main | 340 | 204 | 0.9s | 5.5 | 226.7 |
| Steam Geyser | Water | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Scalding Jet | Water | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |

- **Steam Curtain** · 1.6 cell splash at 50%. Slow 25% for 1.5s. Roll 20% for a 0.25s ground stun. Water adds 3s puddle on the ground target. Wet ground targets release steam, slowing the target and up to four nearby ground enemies by 30% for 2s.
- **Boiling Kettle** · 1.6 cell splash at 50%. Burn for 35% of hit damage each second for 3s. Water adds 3s puddle on the ground target. +25% direct damage against wet enemies.
- **Steam Geyser** · 2 bounces, 2.5 cells, 70% per hop. Slow 30% for 2s. Roll 20% for a one-cell push. Fire adds 12% burn per second for 3s. Burning or Fire-marked enemies receive the normal owner-specific Water Mist effect.
- **Scalding Jet** · 2 bounces, 2.5 cells, 70% per hop. Roll 25% for a 2.5× critical hit. Fire adds 12% burn per second for 3s. +25% direct damage against burning or Fire-marked enemies.

[Fire](#fire-towers) · [Water](#water-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Fire and Wind

**Firestorm** · Compendium p. 214

Up to six enemies within 2 cells burn for 30% of the hit per second for 3s and receive a Fire mark.

Burn applies each second for 3s. Each Fire mark lasts 3s.

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ember Screen | Fire | Control | Specialist | 300 | 126 | 0.9s | 5.5 | 140 |
| Fire Tornado | Fire | Damage | Main | 340 | 204 | 0.9s | 5.5 | 226.7 |
| Wildfire Gust | Wind | Control | Main | 300 | 164 | 1s | 5.5 | 164 |
| Inferno Jet | Wind | Damage | Specialist | 340 | 214 | 1s | 5.5 | 214 |

- **Ember Screen** · 1.6 cell splash at 50%. Slow 25% for 1.5s. Roll 20% for a 0.25s ground stun. Wind adds 10% slow for 1.5s and +25% vs air. Wind-marked or wind-slowed targets receive a 35% smoke slow for 2.5s.
- **Fire Tornado** · 1.6 cell splash at 50%. Burn for 35% of hit damage each second for 3s. Wind adds 10% slow for 1.5s and +25% vs air. +25% direct damage against wind-marked or wind-slowed enemies.
- **Wildfire Gust** · Pierces 2 cells behind at 60%. Slow 25% for 2s. Roll 25% to shove the mark back one cell. Fire adds 12% burn per second for 3s. Burning targets are slowed 40% for 2s.
- **Inferno Jet** · Pierces 2 cells behind at 60%. Deal +80% damage to fliers. Fire adds 12% burn per second for 3s. +30% direct damage to burning targets inside its wind tunnel, +15% outside the tunnel.

[Fire](#fire-towers) · [Wind](#wind-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Fire and Wood

**Wildfire** · Compendium p. 215

The target and up to 4 creeps within 2 tiles burn for 50% of the hit a second for 4 s.

Burn 50%/s 4s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Wildfire Torch Ward | Fire | Control | Specialist | 300 | 126 | 0.9s | 5.5 | 140 |
| Wildfire Torch | Fire | Damage | Main | 340 | 204 | 0.9s | 5.5 | 226.7 |
| Ember Grove | Wood | Control | Main | 300 | 172 | 1.1s | 5 | 156.4 |
| Ember Grove Assault | Wood | Damage | Specialist | 340 | 224 | 1.1s | 5 | 203.6 |

- **Wildfire Torch Ward** · 1.6 cell splash at 50%. Slow 25% for 1.5s. Roll 20% for a 0.25s ground stun. Wood adds 10% damage each second for 4s. Setup gives both builders +15% for 2.5s.
- **Wildfire Torch** · 1.6 cell splash at 50%. Burn for 35% of hit damage each second for 3s. Wood adds 10% damage each second for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Ember Grove** · 1.5 cell splash at 55%. Slow 20% for 1.5s. Every third hit roots the mark for 1.2s. Fire adds 12% burn per second for 3s. Setup gives both builders +15% for 2.5s.
- **Ember Grove Assault** · 1.5 cell splash at 55%. Plant a seed that deals 30% of hit damage per second for 4s. Fire adds 12% burn per second for 3s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Fire](#fire-towers) · [Wood](#wood-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

---

## Gem pairings in alphabetical order

[All pairings](#pairing-index) · [Timers and roles](#how-a-pairing-fires) · [Gem towers](#gem-towers) · [All guides](#rimewall-guides)

This group contains entries whose first name is Gem. For partners earlier in the alphabet, use the [full index](#pairing-index). Either builder can trigger a reaction. Marks last 3s and the reaction cooldown is 1s on each target.

[Gravity](#gem-and-gravity) · [Ice](#gem-and-ice) · [Light](#gem-and-light) · [Metal](#gem-and-metal) · [Ninja](#gem-and-ninja) · [Poison](#gem-and-poison) · [Sports](#gem-and-sports) · [Stone](#gem-and-stone) · [Tech](#gem-and-tech) · [Water](#gem-and-water) · [Wind](#gem-and-wind) · [Wood](#gem-and-wood)

### Gem and Gravity

**Gem Press** · Compendium p. 216

1.8× the hit as bonus damage, and 20% of its armor gives way for 3 s.

Burst ×1.8 / shred 20% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Diamond Stasis | Gem | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Neutron Gem | Gem | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |
| Dense Diamond | Gravity | Control | Main | 300 | 206 | 1.3s | 4 | 158.5 |
| Facet Collapse | Gravity | Damage | Specialist | 340 | 269 | 1.3s | 4 | 206.9 |

- **Diamond Stasis** · Single target. Slow 25% for 1.5s. Roll 25% for a 0.3s stun. Gravity adds 15% chance of a 0.6-cell push. Gravity-marked ground enemies enter stasis for 0.55s, excluding bosses and hold-immune enemies.
- **Neutron Gem** · Single target. Roll 30% to double damage. Gravity adds 15% chance of a 0.6-cell push. +30% direct damage against controlled Gravity-marked enemies, +15% otherwise if marked.
- **Dense Diamond** · Pulse to 5 others at 60%. Slam the mark for 0.5s. Roll 35% to push it back 0.8 cell. Gem adds 2g per kill. Gem-marked ground targets release a compression pulse slowing the target and up to four nearby ground enemies by 45% for 2s.
- **Facet Collapse** · Pulse to 5 others at 60%. Add 4% of current HP, capped at 3× base damage. Gem adds 2g per kill. +22% direct damage to Gem-marked armored targets, +11% otherwise if marked, before separate current-HP damage.

[Gem](#gem-towers) · [Gravity](#gravity-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gem and Ice

**Ice Diamond** · Compendium p. 217

The target is slowed 40% for 2 s, and shards hit 3 creeps within 2 tiles for 60%.

Chain 60% 2 cells / slow 40% 2s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Diamond Frost Trap | Gem | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Diamond Dust | Gem | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |
| Frozen Sapphire | Ice | Control | Main | 300 | 156 | 1s | 5.5 | 156 |
| Sapphire Shard Cannon | Ice | Damage | Specialist | 340 | 204 | 1s | 5.5 | 204 |

- **Diamond Frost Trap** · Single target. Slow 25% for 1.5s. Roll 25% for a 0.3s stun. Ice adds 15% slow for 1.5s. Setup gives both builders +15% for 2.5s.
- **Diamond Dust** · Single target. Roll 30% to double damage. Ice adds 15% slow for 1.5s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Frozen Sapphire** · 1.4 cell splash at 50%. Slow 40% for 2s. Every fourth hit freezes for 0.8s. Gem adds 2g per kill. Setup gives both builders +15% for 2.5s.
- **Sapphire Shard Cannon** · 1.4 cell splash at 50%. Slow 20% for 1.5s. Deal +80% to controlled targets. Gem adds 2g per kill. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Gem](#gem-towers) · [Ice](#ice-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gem and Light

**Prismatic** · Compendium p. 218

3 rays hit creeps within 3 tiles for the full hit, and it is dazzled 0.3 s.

Chain 100% 3 cells / stun 0.3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Prism Crown | Gem | Control | Main | 300 | 200 | 1s | 5.5 | 200 |
| Crown Jewel Beam | Gem | Damage | Specialist | 340 | 261 | 1s | 5.5 | 261 |
| Radiant Snare | Light | Control | Specialist | 300 | 148 | 1s | 6 | 148 |
| Radiant Cut | Light | Damage | Main | 340 | 238 | 1s | 6 | 238 |

- **Prism Crown** · Single target. Slow 25% for 1.5s. Roll 25% for a 0.3s stun. Light adds +25% above half HP. Setup gives both builders +15% for 2.5s.
- **Crown Jewel Beam** · Single target. Roll 30% to double damage. Light adds +25% above half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Radiant Snare** · Pierces 2 cells behind at 50%. Slow 15% for 1.5s. Above half HP, roll 50% to stun for 0.35s. Gem adds 2g per kill. Setup gives both builders +15% for 2.5s.
- **Radiant Cut** · Pierces 2 cells behind at 50%. Deal +60% above half HP. Gem adds 2g per kill. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Gem](#gem-towers) · [Light](#light-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gem and Metal

**Composite Shot** · Compendium p. 219

1.5× the hit as bonus damage, and 2 creeps within 2 tiles take 50%.

Burst ×1.5 / chain 50% 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Platinum Setting | Gem | Control | Main | 300 | 200 | 1s | 5.5 | 200 |
| Platinum Setting Assault | Gem | Damage | Specialist | 340 | 261 | 1s | 5.5 | 261 |
| Jeweller's Lathe Ward | Metal | Control | Specialist | 300 | 144 | 1s | 5 | 144 |
| Jeweller's Lathe | Metal | Damage | Main | 340 | 232 | 1s | 5 | 232 |

- **Platinum Setting** · Single target. Slow 25% for 1.5s. Roll 25% for a 0.3s stun. Metal adds +12% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Platinum Setting Assault** · Single target. Roll 30% to double damage. Metal adds +12% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Jeweller's Lathe Ward** · 2 bounces, 2.5 cells, 70% per hop. Slow 20% for 1.5s and shred 20% armor for 3s. Gem adds 2g per kill. Setup gives both builders +15% for 2.5s.
- **Jeweller's Lathe** · 2 bounces, 2.5 cells, 70% per hop. Ignore 6 armor. Roll 25% for a 2.2× critical hit. Gem adds 2g per kill. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Gem](#gem-towers) · [Metal](#metal-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gem and Ninja

**Facet Edge** · Compendium p. 220

2× the hit as bonus damage, and it is slowed 25% for 1.5 s.

Burst ×2 / slow 25% 1.5s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Jade Dojo | Gem | Control | Main | 300 | 200 | 1s | 5.5 | 200 |
| Jade Blade | Gem | Damage | Specialist | 340 | 261 | 1s | 5.5 | 261 |
| Jade Shackle | Ninja | Control | Specialist | 300 | 97 | 0.6s | 2.4 | 161.7 |
| Diamond Edge | Ninja | Damage | Main | 340 | 157 | 0.6s | 2.4 | 261.7 |

- **Jade Dojo** · Single target. Slow 25% for 1.5s. Roll 25% for a 0.3s stun. Ninja adds +50% every third repeated hit. Setup gives both builders +15% for 2.5s.
- **Jade Blade** · Single target. Roll 30% to double damage. Ninja adds +50% every third repeated hit. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Jade Shackle** · Pulse to 3 others at 70%. Slow 35% for 2s. Roll 25% to stun the mark for 0.3s. Gem adds 2g per kill. Setup gives both builders +15% for 2.5s.
- **Diamond Edge** · Pulse to 3 others at 70%. Roll 35% for a 2.5× critical hit. Execute non-bosses below 12% HP. Gem adds 2g per kill. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Gem](#gem-towers) · [Ninja](#ninja-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gem and Poison

**Tainted Jewel** · Compendium p. 221

50% of the hit as venom, and it takes 15% more damage for 3 s.

Venom 50%/s 4s / expose 15% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Jade Snare | Gem | Control | Main | 300 | 200 | 1s | 5.5 | 200 |
| Emerald Venom | Gem | Damage | Specialist | 340 | 261 | 1s | 5.5 | 261 |
| Emerald Mire | Poison | Control | Specialist | 300 | 140 | 1s | 7 | 140 |
| Poisoned Emerald | Poison | Damage | Main | 340 | 226 | 1s | 7 | 226 |

- **Jade Snare** · Single target. Slow 25% for 1.5s. Roll 25% for a 0.3s stun. Poison adds 12% venom DPS for 4s. Poisoned ground targets enter stasis for 0.45s, excluding bosses and hold-immune enemies.
- **Emerald Venom** · Single target. Roll 30% to double damage. Poison adds 12% venom DPS for 4s. +30% direct damage against poisoned targets below half health, +15% otherwise if poisoned.
- **Emerald Mire** · 1.4 cell splash at 45%. Slow 35% for 2.5s. Add 15% of the hit to venom DPS for 4s. Gem adds 2g per kill. Gem-marked ground targets and up to three nearby ground enemies receive 12% exposure for 2.5s.
- **Poisoned Emerald** · 1.4 cell splash at 45%. Add 45% of the hit to venom DPS. Refresh for 4s. Gem adds 2g per kill. +28% direct damage to controlled Gem-marked enemies, +14% otherwise if marked, existing venom is unchanged.

[Gem](#gem-towers) · [Poison](#poison-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gem and Sports

**Gold Medal** · Compendium p. 222

2× the hit as bonus damage, and it takes 20% more damage for 3 s.

Burst ×2 / expose 20% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Diamond Field | Gem | Control | Main | 300 | 200 | 1s | 5.5 | 200 |
| Ring Toss Cannon | Gem | Damage | Specialist | 340 | 261 | 1s | 5.5 | 261 |
| Championship Hold | Sports | Control | Specialist | 300 | 130 | 0.9s | 5.5 | 144.4 |
| Championship Ring | Sports | Damage | Main | 340 | 209 | 0.9s | 5.5 | 232.2 |

- **Diamond Field** · Single target. Slow 25% for 1.5s. Roll 25% for a 0.3s stun. Sports adds +3% per streak hit, up to 30%. Setup gives both builders +15% for 2.5s.
- **Ring Toss Cannon** · Single target. Roll 30% to double damage. Sports adds +3% per streak hit, up to 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Championship Hold** · 2 bounces, 2.5 cells, 70% per hop. Roll 30% for a one-cell kick. A three-hit strike stuns for 0.4s. Gem adds 2g per kill. Setup gives both builders +15% for 2.5s.
- **Championship Ring** · 2 bounces, 2.5 cells, 70% per hop. Consecutive hits add 6%, capped at +60%. Grace is 0.6s beyond the interval. Gem adds 2g per kill. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Gem](#gem-towers) · [Sports](#sports-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gem and Stone

**Cut Stone** · Compendium p. 223

1.8× the hit as bonus damage, and 25% of its armor chips away for 3 s.

Burst ×1.8 / shred 25% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Amethyst Ward | Gem | Control | Main | 300 | 200 | 1s | 5.5 | 200 |
| Diamond Maul | Gem | Damage | Specialist | 340 | 261 | 1s | 5.5 | 261 |
| Mineral Ward | Stone | Control | Specialist | 300 | 198 | 1s | 4.5 | 198 |
| Gemstone Crusher | Stone | Damage | Main | 340 | 319 | 1s | 4.5 | 319 |

- **Amethyst Ward** · Single target. Slow 25% for 1.5s. Roll 25% for a 0.3s stun. Stone adds 6% armor shred per hit for 4s, capped at 30%. Stone-marked ground targets enter stasis for 0.5s, excluding bosses and hold-immune enemies.
- **Diamond Maul** · Single target. Roll 30% to double damage. Stone adds 6% armor shred per hit for 4s, capped at 30%. +30% direct damage against Stone-marked enemies with at least 5 armor, +15% against other Stone-marked enemies.
- **Mineral Ward** · Single target. Slow 20% for 1.5s. Shred 15% armor for 3s. Roll 25% to stun for 0.6s. Gem adds 2g per kill. Gem-marked ground targets and up to 3 nearby ground enemies lose 17% armor for 2.5s.
- **Gemstone Crusher** · Single target. Roll 30% for a 2.3× critical hit. Gem adds 2g per kill. +30% direct damage against Gem-marked enemies with active exposure, +15% against other Gem-marked enemies.

[Gem](#gem-towers) · [Stone](#stone-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gem and Tech

**Laser Cut** · Compendium p. 224

1.5× the hit through armor, and it takes 10% more damage for 3 s.

Burst ×1.5 / expose 10% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Stasis Sapphire | Gem | Control | Main | 300 | 200 | 1s | 5.5 | 200 |
| Sapphire Railgun | Gem | Damage | Specialist | 340 | 261 | 1s | 5.5 | 261 |
| Diamond Cutter Clamp | Tech | Control | Specialist | 300 | 213 | 1.6s | 9 | 133.1 |
| Diamond Drill | Tech | Damage | Main | 340 | 342 | 1.6s | 9 | 213.8 |

- **Stasis Sapphire** · Single target. Slow 25% for 1.5s. Roll 25% for a 0.3s stun. Tech adds 4 armor penetration. Setup gives both builders +15% for 2.5s.
- **Sapphire Railgun** · Single target. Roll 30% to double damage. Tech adds 4 armor penetration. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Diamond Cutter Clamp** · Pierces 2 cells behind at 60%. Every third shot roots up to three ground creeps within 1 cell for 1s. Gem adds 2g per kill. Setup gives both builders +15% for 2.5s.
- **Diamond Drill** · Pierces 2 cells behind at 60%. Ignore 8 armor. Hit the furthest advanced creep for +40%. Gem adds 2g per kill. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Gem](#gem-towers) · [Tech](#tech-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gem and Water

**Pearl** · Compendium p. 225

The full hit as bonus damage, and up to 4 creeps nearby are slowed 35%.

Burst ×1 / slow 35% 2s 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tide Pearl | Gem | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Aquamarine | Gem | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |
| Pearl Lagoon | Water | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Pearl Cannon | Water | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |

- **Tide Pearl** · Single target. Slow 25% for 1.5s. Roll 25% for a 0.3s stun. Water adds 3s puddle on the ground target. Setup gives both builders +15% for 2.5s.
- **Aquamarine** · Single target. Roll 30% to double damage. Water adds 3s puddle on the ground target. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Pearl Lagoon** · 2 bounces, 2.5 cells, 70% per hop. Slow 30% for 2s. Roll 20% for a one-cell push. Gem adds 2g per kill. Setup gives both builders +15% for 2.5s.
- **Pearl Cannon** · 2 bounces, 2.5 cells, 70% per hop. Roll 25% for a 2.5× critical hit. Gem adds 2g per kill. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Gem](#gem-towers) · [Water](#water-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gem and Wind

**Glitterstorm** · Compendium p. 226

4 creeps within 3 tiles take 70% of the hit, and up to 5 are slowed 20%.

Chain 70% 3 cells / slow 20% 1.5s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Crystal Sling Snare | Gem | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Gem Sling | Gem | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |
| Wind Chimes | Wind | Control | Main | 300 | 164 | 1s | 5.5 | 164 |
| Gem Hailstorm | Wind | Damage | Specialist | 340 | 214 | 1s | 5.5 | 214 |

- **Crystal Sling Snare** · Single target. Slow 25% for 1.5s. Roll 25% for a 0.3s stun. Wind adds 10% slow for 1.5s and +25% vs air. Setup gives both builders +15% for 2.5s.
- **Gem Sling** · Single target. Roll 30% to double damage. Wind adds 10% slow for 1.5s and +25% vs air. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Wind Chimes** · Pierces 2 cells behind at 60%. Slow 25% for 2s. Roll 25% to shove the mark back one cell. Gem adds 2g per kill. Setup gives both builders +15% for 2.5s.
- **Gem Hailstorm** · Pierces 2 cells behind at 60%. Deal +80% damage to fliers. Gem adds 2g per kill. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Gem](#gem-towers) · [Wind](#wind-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gem and Wood

**Jade Root** · Compendium p. 227

1.4× the hit as bonus damage, and it takes 15% more damage for 3 s.

Burst ×1.4 / expose 15% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Emerald Seedling Ward | Gem | Control | Specialist | 300 | 180 | 1s | 5.5 | 180 |
| Emerald Seedling | Gem | Damage | Main | 340 | 290 | 1s | 5.5 | 290 |
| Jade Orchard | Wood | Control | Main | 300 | 172 | 1.1s | 5 | 156.4 |
| Jade Orchard Assault | Wood | Damage | Specialist | 340 | 224 | 1.1s | 5 | 203.6 |

- **Emerald Seedling Ward** · Single target. Slow 25% for 1.5s. Roll 25% for a 0.3s stun. Wood adds 10% damage each second for 4s. Setup gives both builders +15% for 2.5s.
- **Emerald Seedling** · Single target. Roll 30% to double damage. Wood adds 10% damage each second for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Jade Orchard** · 1.5 cell splash at 55%. Slow 20% for 1.5s. Every third hit roots the mark for 1.2s. Gem adds 2g per kill. Setup gives both builders +15% for 2.5s.
- **Jade Orchard Assault** · 1.5 cell splash at 55%. Plant a seed that deals 30% of hit damage per second for 4s. Gem adds 2g per kill. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Gem](#gem-towers) · [Wood](#wood-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

---

## Gravity pairings in alphabetical order

[All pairings](#pairing-index) · [Timers and roles](#how-a-pairing-fires) · [Gravity towers](#gravity-towers) · [All guides](#rimewall-guides)

This group contains entries whose first name is Gravity. For partners earlier in the alphabet, use the [full index](#pairing-index). Either builder can trigger a reaction. Marks last 3s and the reaction cooldown is 1s on each target.

[Ice](#gravity-and-ice) · [Light](#gravity-and-light) · [Metal](#gravity-and-metal) · [Ninja](#gravity-and-ninja) · [Poison](#gravity-and-poison) · [Sports](#gravity-and-sports) · [Stone](#gravity-and-stone) · [Tech](#gravity-and-tech) · [Water](#gravity-and-water) · [Wind](#gravity-and-wind) · [Wood](#gravity-and-wood)

### Gravity and Ice

**Flash Freeze** · Compendium p. 228

The full hit as bonus damage, and it freezes solid for 0.8 s (bosses are slowed instead).

Burst ×1 / freeze 0.8s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Glacial Well | Gravity | Control | Main | 300 | 206 | 1.3s | 4 | 158.5 |
| Permafrost Collapse | Gravity | Damage | Specialist | 340 | 269 | 1.3s | 4 | 206.9 |
| Zero Point Cage | Ice | Control | Specialist | 300 | 140 | 1s | 5.5 | 140 |
| Black Ice Lance | Ice | Damage | Main | 340 | 226 | 1s | 5.5 | 226 |

- **Glacial Well** · Pulse to 5 others at 60%. Slam the mark for 0.5s. Roll 35% to push it back 0.8 cell. Ice adds 15% slow for 1.5s. Chilled ground targets release a pulse with a 45% slow for 2s on the target and up to four nearby ground enemies.
- **Permafrost Collapse** · Pulse to 5 others at 60%. Add 4% of current HP, capped at 3× base damage. Ice adds 15% slow for 1.5s. +24% direct damage against frozen targets, +12% against chilled targets, separate current-HP term unchanged.
- **Zero Point Cage** · 1.4 cell splash at 50%. Slow 40% for 2s. Every fourth hit freezes for 0.8s. Gravity adds 15% chance of a 0.6-cell push. Gravity-marked ground targets freeze for 0.7s, immune targets and bosses receive a 50% slow instead.
- **Black Ice Lance** · 1.4 cell splash at 50%. Slow 20% for 1.5s. Deal +80% to controlled targets. Gravity adds 15% chance of a 0.6-cell push. +30% direct damage to Gravity-marked controlled enemies, +15% if Gravity-marked but uncontrolled.

[Gravity](#gravity-towers) · [Ice](#ice-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gravity and Light

**Starfall** · Compendium p. 229

Up to 5 ground creeps within 2 tiles take the full hit and are stunned 0.3 s.

Splash 100% 2 cells / stun 0.3s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lens of Dawn | Gravity | Control | Main | 300 | 206 | 1.3s | 4 | 158.5 |
| Focused Sunfall | Gravity | Damage | Specialist | 340 | 269 | 1.3s | 4 | 206.9 |
| Dawn Anchor | Light | Control | Specialist | 300 | 148 | 1s | 6 | 148 |
| Supernova | Light | Damage | Main | 340 | 238 | 1s | 6 | 238 |

- **Lens of Dawn** · Pulse to 5 others at 60%. Slam the mark for 0.5s. Roll 35% to push it back 0.8 cell. Light adds +25% above half HP. Setup gives both builders +15% for 2.5s.
- **Focused Sunfall** · Pulse to 5 others at 60%. Add 4% of current HP, capped at 3× base damage. Light adds +25% above half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Dawn Anchor** · Pierces 2 cells behind at 50%. Slow 15% for 1.5s. Above half HP, roll 50% to stun for 0.35s. Gravity adds 15% chance of a 0.6-cell push. Setup gives both builders +15% for 2.5s.
- **Supernova** · Pierces 2 cells behind at 50%. Deal +60% above half HP. Gravity adds 15% chance of a 0.6-cell push. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Gravity](#gravity-towers) · [Light](#light-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gravity and Metal

**Magnetic Pull** · Compendium p. 230

Up to 3 creeps within 1.5 tiles take 50% of the hit, and up to 4 ground creeps there (the mark included) are pinned 0.4 s.

Splash 50% 1.5 cells / stun 0.4s 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ferrous Well | Gravity | Control | Main | 300 | 206 | 1.3s | 4 | 158.5 |
| Ferrous Well Assault | Gravity | Damage | Specialist | 340 | 269 | 1.3s | 4 | 206.9 |
| Magnet Core Ward | Metal | Control | Specialist | 300 | 144 | 1s | 5 | 144 |
| Magnet Core | Metal | Damage | Main | 340 | 232 | 1s | 5 | 232 |

- **Ferrous Well** · Pulse to 5 others at 60%. Slam the mark for 0.5s. Roll 35% to push it back 0.8 cell. Metal adds +12% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Ferrous Well Assault** · Pulse to 5 others at 60%. Add 4% of current HP, capped at 3× base damage. Metal adds +12% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Magnet Core Ward** · 2 bounces, 2.5 cells, 70% per hop. Slow 20% for 1.5s and shred 20% armor for 3s. Gravity adds 15% chance of a 0.6-cell push. Setup gives both builders +15% for 2.5s.
- **Magnet Core** · 2 bounces, 2.5 cells, 70% per hop. Ignore 6 armor. Roll 25% for a 2.2× critical hit. Gravity adds 15% chance of a 0.6-cell push. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Gravity](#gravity-towers) · [Metal](#metal-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gravity and Ninja

**Execute** · Compendium p. 231

2× the hit as bonus damage, and a non-boss creep under 12% health is cut down outright.

Either builder can prime. Bonus damage uses the triggering hit and applicable effect power.

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Weighted Chains | Gravity | Control | Main | 300 | 206 | 1.3s | 4 | 158.5 |
| Gravity Kick | Gravity | Damage | Specialist | 340 | 269 | 1.3s | 4 | 206.9 |
| Weighted Bola | Ninja | Control | Specialist | 300 | 97 | 0.6s | 2.4 | 161.7 |
| Falling Star Kick | Ninja | Damage | Main | 340 | 157 | 0.6s | 2.4 | 261.7 |

- **Weighted Chains** · Pulse to 5 others at 60%. Slam the mark for 0.5s. Roll 35% to push it back 0.8 cell. Ninja adds +50% every third repeated hit. Setup gives both builders +15% for 2.5s.
- **Gravity Kick** · Pulse to 5 others at 60%. Add 4% of current HP, capped at 3× base damage. Ninja adds +50% every third repeated hit. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Weighted Bola** · Pulse to 3 others at 70%. Slow 35% for 2s. Roll 25% to stun the mark for 0.3s. Gravity adds 15% chance of a 0.6-cell push. Setup gives both builders +15% for 2.5s.
- **Falling Star Kick** · Pulse to 3 others at 70%. Roll 35% for a 2.5× critical hit. Execute non-bosses below 12% HP. Gravity adds 15% chance of a 0.6-cell push. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Gravity](#gravity-towers) · [Ninja](#ninja-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gravity and Poison

**Toxic Well** · Compendium p. 232

Adds 80% of the hit as venom, and creeps within 1.5 tiles are stunned 0.25 s.

Venom 80%/s 4s / stun 0.25s 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Plague Vortex | Gravity | Control | Main | 300 | 206 | 1.3s | 4 | 158.5 |
| Venom Collapse | Gravity | Damage | Specialist | 340 | 269 | 1.3s | 4 | 206.9 |
| Toxic Anchor | Poison | Control | Specialist | 300 | 140 | 1s | 7 | 140 |
| Crushing Miasma | Poison | Damage | Main | 340 | 226 | 1s | 7 | 226 |

- **Plague Vortex** · Pulse to 5 others at 60%. Slam the mark for 0.5s. Roll 35% to push it back 0.8 cell. Poison adds 12% venom DPS for 4s. Poisoned ground targets emit a compression cloud slowing the target and up to four neighbors by 40% for 2.5s.
- **Venom Collapse** · Pulse to 5 others at 60%. Add 4% of current HP, capped at 3× base damage. Poison adds 12% venom DPS for 4s. +22% direct damage against poisoned enemies, no multiplication of existing venom.
- **Toxic Anchor** · 1.4 cell splash at 45%. Slow 35% for 2.5s. Add 15% of the hit to venom DPS for 4s. Gravity adds 15% chance of a 0.6-cell push. Pushes Gravity-marked ground enemies back 0.6 cells, excluding bosses.
- **Crushing Miasma** · 1.4 cell splash at 45%. Add 45% of the hit to venom DPS. Refresh for 4s. Gravity adds 15% chance of a 0.6-cell push. +28% direct damage against Gravity-marked controlled enemies, +14% against other Gravity-marked enemies.

[Gravity](#gravity-towers) · [Poison](#poison-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gravity and Sports

**Slam Dunk** · Compendium p. 233

2× the hit as bonus damage, and up to 4 ground creeps within 1.5 tiles are stunned 0.5 s.

Burst ×2 / stun 0.5s 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Zero-G Court | Gravity | Control | Main | 300 | 206 | 1.3s | 4 | 158.5 |
| Orbital Fastball | Gravity | Damage | Specialist | 340 | 269 | 1.3s | 4 | 206.9 |
| Graviton Goalie | Sports | Control | Specialist | 300 | 130 | 0.9s | 5.5 | 144.4 |
| Moonshot | Sports | Damage | Main | 340 | 209 | 0.9s | 5.5 | 232.2 |

- **Zero-G Court** · Pulse to 5 others at 60%. Slam the mark for 0.5s. Roll 35% to push it back 0.8 cell. Sports adds +3% per streak hit, up to 30%. Sports-marked ground enemies are pushed back 0.8 cells, excluding bosses.
- **Orbital Fastball** · Pulse to 5 others at 60%. Add 4% of current HP, capped at 3× base damage. Sports adds +3% per streak hit, up to 30%. +20% direct damage against Sports-marked enemies, before the separate current-HP term.
- **Graviton Goalie** · 2 bounces, 2.5 cells, 70% per hop. Roll 30% for a one-cell kick. A three-hit strike stuns for 0.4s. Gravity adds 15% chance of a 0.6-cell push. Gravity-marked ground enemies are held for 0.55s.
- **Moonshot** · 2 bounces, 2.5 cells, 70% per hop. Consecutive hits add 6%, capped at +60%. Grace is 0.6s beyond the interval. Gravity adds 15% chance of a 0.6-cell push. +25% direct damage against Gravity-marked enemies.

[Gravity](#gravity-towers) · [Sports](#sports-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gravity and Stone

**Crush** · Compendium p. 234

1.5× the hit as bonus damage, and pins it for 0.4 s.

The 0.4s hold is subject to the shared 0.5s recovery gate.

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Gravestone Anchor | Gravity | Control | Main | 300 | 206 | 1.3s | 4 | 158.5 |
| Meteor Collapse | Gravity | Damage | Specialist | 340 | 269 | 1.3s | 4 | 206.9 |
| Bedrock Anchor | Stone | Control | Specialist | 300 | 198 | 1s | 4.5 | 198 |
| Asteroid Slinger | Stone | Damage | Main | 340 | 319 | 1s | 4.5 | 319 |

- **Gravestone Anchor** · Pulse to 5 others at 60%. Slam the mark for 0.5s. Roll 35% to push it back 0.8 cell. Stone adds 6% armor shred per hit for 4s, capped at 30%. Holds a Stone-marked ground target for 0.65s, subject to hold immunity.
- **Meteor Collapse** · Pulse to 5 others at 60%. Add 4% of current HP, capped at 3× base damage. Stone adds 6% armor shred per hit for 4s, capped at 30%. +20% direct damage against controlled enemies, does not increase the separate current-HP bonus.
- **Bedrock Anchor** · Single target. Slow 20% for 1.5s. Shred 15% armor for 3s. Roll 25% to stun for 0.6s. Gravity adds 15% chance of a 0.6-cell push. Gravity-marked targets lose 15% armor for 3s, strongest shred wins.
- **Asteroid Slinger** · Single target. Roll 30% for a 2.3× critical hit. Gravity adds 15% chance of a 0.6-cell push. +25% direct damage against controlled enemies.

[Gravity](#gravity-towers) · [Stone](#stone-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gravity and Tech

**Tractor** · Compendium p. 235

Held for 0.8 s, and it takes 10% more damage for 3 s.

Stun 0.8s / expose 10% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tractor Beam | Gravity | Control | Main | 300 | 206 | 1.3s | 4 | 158.5 |
| Mass Driver Core | Gravity | Damage | Specialist | 340 | 269 | 1.3s | 4 | 206.9 |
| Inertial Clamp | Tech | Control | Specialist | 300 | 213 | 1.6s | 9 | 133.1 |
| Mass Driver | Tech | Damage | Main | 340 | 342 | 1.6s | 9 | 213.8 |

- **Tractor Beam** · Pulse to 5 others at 60%. Slam the mark for 0.5s. Roll 35% to push it back 0.8 cell. Tech adds 4 armor penetration. Tech-marked ground targets are pushed back 0.7 cells, excluding bosses.
- **Mass Driver Core** · Pulse to 5 others at 60%. Add 4% of current HP, capped at 3× base damage. Tech adds 4 armor penetration. +22% direct damage to Tech-marked enemies with at least 5 armor, +11% otherwise if marked, before separate current-HP damage.
- **Inertial Clamp** · Pierces 2 cells behind at 60%. Every third shot roots up to three ground creeps within 1 cell for 1s. Gravity adds 15% chance of a 0.6-cell push. Gravity-marked ground enemies are held for 0.6s.
- **Mass Driver** · Pierces 2 cells behind at 60%. Ignore 8 armor. Hit the furthest advanced creep for +40%. Gravity adds 15% chance of a 0.6-cell push. +30% direct damage to controlled Gravity-marked targets, +15% otherwise if marked.

[Gravity](#gravity-towers) · [Tech](#tech-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gravity and Water

**Maelstrom** · Compendium p. 236

Up to 5 ground creeps within 1.5 tiles take 60% of the hit and are held 0.6 s.

Splash 60% 1.5 cells / stun 0.6s 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Maelstrom | Gravity | Control | Main | 300 | 206 | 1.3s | 4 | 158.5 |
| Crushing Depths | Gravity | Damage | Specialist | 340 | 269 | 1.3s | 4 | 206.9 |
| Undertow Pull | Water | Control | Specialist | 300 | 144 | 1s | 5 | 144 |
| Tidal Force | Water | Damage | Main | 340 | 232 | 1s | 5 | 232 |

- **Maelstrom** · Pulse to 5 others at 60%. Slam the mark for 0.5s. Roll 35% to push it back 0.8 cell. Water adds 3s puddle on the ground target. Setup gives both builders +15% for 2.5s.
- **Crushing Depths** · Pulse to 5 others at 60%. Add 4% of current HP, capped at 3× base damage. Water adds 3s puddle on the ground target. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Undertow Pull** · 2 bounces, 2.5 cells, 70% per hop. Slow 30% for 2s. Roll 20% for a one-cell push. Gravity adds 15% chance of a 0.6-cell push. Setup gives both builders +15% for 2.5s.
- **Tidal Force** · 2 bounces, 2.5 cells, 70% per hop. Roll 25% for a 2.5× critical hit. Gravity adds 15% chance of a 0.6-cell push. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Gravity](#gravity-towers) · [Water](#water-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gravity and Wind

**Cyclone** · Compendium p. 237

Up to 6 creeps within 2 tiles take 60% of the hit and are stunned 0.3 s.

Splash 60% 2 cells / stun 0.3s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cyclone Core | Gravity | Control | Main | 300 | 206 | 1.3s | 4 | 158.5 |
| Pressure Collapse | Gravity | Damage | Specialist | 340 | 269 | 1.3s | 4 | 206.9 |
| Pressure Lock | Wind | Control | Specialist | 300 | 148 | 1s | 5.5 | 148 |
| Pressure Front | Wind | Damage | Main | 340 | 238 | 1s | 5.5 | 238 |

- **Cyclone Core** · Pulse to 5 others at 60%. Slam the mark for 0.5s. Roll 35% to push it back 0.8 cell. Wind adds 10% slow for 1.5s and +25% vs air. Wind-affected targets, including air, are held for 0.6s, subject to immunity.
- **Pressure Collapse** · Pulse to 5 others at 60%. Add 4% of current HP, capped at 3× base damage. Wind adds 10% slow for 1.5s and +25% vs air. +22% direct damage against Wind-affected enemies before the separate current-HP term.
- **Pressure Lock** · Pierces 2 cells behind at 60%. Slow 25% for 2s. Roll 25% to shove the mark back one cell. Gravity adds 15% chance of a 0.6-cell push. Gravity-marked targets emit a pressure burst slowing the target and up to three neighbors, including air, by 35% for 2s.
- **Pressure Front** · Pierces 2 cells behind at 60%. Deal +80% damage to fliers. Gravity adds 15% chance of a 0.6-cell push. +30% direct damage against Gravity-marked air units, +15% against marked ground units.

[Gravity](#gravity-towers) · [Wind](#wind-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Gravity and Wood

**Dense Forest** · Compendium p. 238

The target and up to 4 creeps within 2 tiles are slowed 45% for 2 s.

Slow 45% 2s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Heavy Bough | Gravity | Control | Main | 300 | 206 | 1.3s | 4 | 158.5 |
| Heavy Bough Assault | Gravity | Damage | Specialist | 340 | 269 | 1.3s | 4 | 206.9 |
| Strangler Fig Ward | Wood | Control | Specialist | 300 | 154 | 1.1s | 5 | 140 |
| Strangler Fig | Wood | Damage | Main | 340 | 249 | 1.1s | 5 | 226.4 |

- **Heavy Bough** · Pulse to 5 others at 60%. Slam the mark for 0.5s. Roll 35% to push it back 0.8 cell. Wood adds 10% damage each second for 4s. Setup gives both builders +15% for 2.5s.
- **Heavy Bough Assault** · Pulse to 5 others at 60%. Add 4% of current HP, capped at 3× base damage. Wood adds 10% damage each second for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Strangler Fig Ward** · 1.5 cell splash at 55%. Slow 20% for 1.5s. Every third hit roots the mark for 1.2s. Gravity adds 15% chance of a 0.6-cell push. Setup gives both builders +15% for 2.5s.
- **Strangler Fig** · 1.5 cell splash at 55%. Plant a seed that deals 30% of hit damage per second for 4s. Gravity adds 15% chance of a 0.6-cell push. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Gravity](#gravity-towers) · [Wood](#wood-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

---

## Ice pairings in alphabetical order

[All pairings](#pairing-index) · [Timers and roles](#how-a-pairing-fires) · [Ice towers](#ice-towers) · [All guides](#rimewall-guides)

This group contains entries whose first name is Ice. For partners earlier in the alphabet, use the [full index](#pairing-index). Either builder can trigger a reaction. Marks last 3s and the reaction cooldown is 1s on each target.

[Light](#ice-and-light) · [Metal](#ice-and-metal) · [Ninja](#ice-and-ninja) · [Poison](#ice-and-poison) · [Sports](#ice-and-sports) · [Stone](#ice-and-stone) · [Tech](#ice-and-tech) · [Water](#ice-and-water) · [Wind](#ice-and-wind) · [Wood](#ice-and-wood)

### Ice and Light

**Snowblind** · Compendium p. 239

Up to 4 ground creeps within 1.5 tiles are blinded, stunned 0.6 s.

Stun 0.6s 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Snowglare Beacon | Ice | Control | Main | 300 | 156 | 1s | 5.5 | 156 |
| Glint Spear | Ice | Damage | Specialist | 340 | 204 | 1s | 5.5 | 204 |
| Sundog Snare | Light | Control | Specialist | 300 | 148 | 1s | 6 | 148 |
| Parhelion Lance | Light | Damage | Main | 340 | 238 | 1s | 6 | 238 |

- **Snowglare Beacon** · 1.4 cell splash at 50%. Slow 40% for 2s. Every fourth hit freezes for 0.8s. Light adds +25% above half HP. Setup gives both builders +15% for 2.5s.
- **Glint Spear** · 1.4 cell splash at 50%. Slow 20% for 1.5s. Deal +80% to controlled targets. Light adds +25% above half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Sundog Snare** · Pierces 2 cells behind at 50%. Slow 15% for 1.5s. Above half HP, roll 50% to stun for 0.35s. Ice adds 15% slow for 1.5s. Setup gives both builders +15% for 2.5s.
- **Parhelion Lance** · Pierces 2 cells behind at 50%. Deal +60% above half HP. Ice adds 15% slow for 1.5s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Ice](#ice-towers) · [Light](#light-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Ice and Metal

**Embrittlement** · Compendium p. 240

The full hit lands again as bonus damage, and 30% of its armor cracks for 3 s.

Burst ×1 / shred 30% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Rimeplate Spire | Ice | Control | Main | 300 | 156 | 1s | 5.5 | 156 |
| Rimeplate Spire Assault | Ice | Damage | Specialist | 340 | 204 | 1s | 5.5 | 204 |
| Quench Tank Ward | Metal | Control | Specialist | 300 | 144 | 1s | 5 | 144 |
| Quench Tank | Metal | Damage | Main | 340 | 232 | 1s | 5 | 232 |

- **Rimeplate Spire** · 1.4 cell splash at 50%. Slow 40% for 2s. Every fourth hit freezes for 0.8s. Metal adds +12% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Rimeplate Spire Assault** · 1.4 cell splash at 50%. Slow 20% for 1.5s. Deal +80% to controlled targets. Metal adds +12% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Quench Tank Ward** · 2 bounces, 2.5 cells, 70% per hop. Slow 20% for 1.5s and shred 20% armor for 3s. Ice adds 15% slow for 1.5s. Setup gives both builders +15% for 2.5s.
- **Quench Tank** · 2 bounces, 2.5 cells, 70% per hop. Ignore 6 armor. Roll 25% for a 2.2× critical hit. Ice adds 15% slow for 1.5s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Ice](#ice-towers) · [Metal](#metal-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Ice and Ninja

**Cold Steel** · Compendium p. 241

1.6× the hit as bonus damage, and it freezes solid for 0.5 s.

Burst ×1.6 / freeze 0.5s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Snowblind Dojo | Ice | Control | Main | 300 | 156 | 1s | 5.5 | 156 |
| Icicle Assassin | Ice | Damage | Specialist | 340 | 204 | 1s | 5.5 | 204 |
| Frost Caltrops | Ninja | Control | Specialist | 300 | 97 | 0.6s | 2.4 | 161.7 |
| Icicle Blade | Ninja | Damage | Main | 340 | 157 | 0.6s | 2.4 | 261.7 |

- **Snowblind Dojo** · 1.4 cell splash at 50%. Slow 40% for 2s. Every fourth hit freezes for 0.8s. Ninja adds +50% every third repeated hit. Setup gives both builders +15% for 2.5s.
- **Icicle Assassin** · 1.4 cell splash at 50%. Slow 20% for 1.5s. Deal +80% to controlled targets. Ninja adds +50% every third repeated hit. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Frost Caltrops** · Pulse to 3 others at 70%. Slow 35% for 2s. Roll 25% to stun the mark for 0.3s. Ice adds 15% slow for 1.5s. Setup gives both builders +15% for 2.5s.
- **Icicle Blade** · Pulse to 3 others at 70%. Roll 35% for a 2.5× critical hit. Execute non-bosses below 12% HP. Ice adds 15% slow for 1.5s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Ice](#ice-towers) · [Ninja](#ninja-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Ice and Poison

**Cryotoxin** · Compendium p. 242

Adds 60% of the hit as venom and slows it 30% for 3 s.

Venom 60%/s 4s / slow 30% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cold Venom Well | Ice | Control | Main | 300 | 156 | 1s | 5.5 | 156 |
| Cryotoxic Shard | Ice | Damage | Specialist | 340 | 204 | 1s | 5.5 | 204 |
| Cryotoxic Mire | Poison | Control | Specialist | 300 | 140 | 1s | 7 | 140 |
| Frostbite Spitter | Poison | Damage | Main | 340 | 226 | 1s | 7 | 226 |

- **Cold Venom Well** · 1.4 cell splash at 50%. Slow 40% for 2s. Every fourth hit freezes for 0.8s. Poison adds 12% venom DPS for 4s. Poisoned enemies receive a 50% slow for 2.5s, including during freeze immunity.
- **Cryotoxic Shard** · 1.4 cell splash at 50%. Slow 20% for 1.5s. Deal +80% to controlled targets. Poison adds 12% venom DPS for 4s. +30% direct damage against poisoned frozen enemies, +15% against poisoned chilled enemies.
- **Cryotoxic Mire** · 1.4 cell splash at 45%. Slow 35% for 2.5s. Add 15% of the hit to venom DPS for 4s. Ice adds 15% slow for 1.5s. Chilled ground targets release a toxic frost cloud slowing the target and up to four neighbors by 35% for 2.5s.
- **Frostbite Spitter** · 1.4 cell splash at 45%. Add 45% of the hit to venom DPS. Refresh for 4s. Ice adds 15% slow for 1.5s. +25% direct damage against frozen enemies, +12.5% against chilled enemies, no multiplication of existing venom.

[Ice](#ice-towers) · [Poison](#poison-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Ice and Sports

**Slapshot** · Compendium p. 243

The attack slides into 3 creeps within 3 tiles for 80% of the hit, and up to 4 are slowed 25%.

Chain 80% 3 cells / slow 25% 2s 3 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hockey Rink | Ice | Control | Main | 300 | 156 | 1s | 5.5 | 156 |
| Slapshot Blaster | Ice | Damage | Specialist | 340 | 204 | 1s | 5.5 | 204 |
| Penalty Box | Sports | Control | Specialist | 300 | 130 | 0.9s | 5.5 | 144.4 |
| Slapshot Cannon | Sports | Damage | Main | 340 | 209 | 0.9s | 5.5 | 232.2 |

- **Hockey Rink** · 1.4 cell splash at 50%. Slow 40% for 2s. Every fourth hit freezes for 0.8s. Sports adds +3% per streak hit, up to 30%. Setup gives both builders +15% for 2.5s.
- **Slapshot Blaster** · 1.4 cell splash at 50%. Slow 20% for 1.5s. Deal +80% to controlled targets. Sports adds +3% per streak hit, up to 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Penalty Box** · 2 bounces, 2.5 cells, 70% per hop. Roll 30% for a one-cell kick. A three-hit strike stuns for 0.4s. Ice adds 15% slow for 1.5s. Setup gives both builders +15% for 2.5s.
- **Slapshot Cannon** · 2 bounces, 2.5 cells, 70% per hop. Consecutive hits add 6%, capped at +60%. Grace is 0.6s beyond the interval. Ice adds 15% slow for 1.5s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Ice](#ice-towers) · [Sports](#sports-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Ice and Stone

**Glacier** · Compendium p. 244

2× the hit as bonus damage, and it is stunned 0.4 s.

Burst ×2 / stun 0.4s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hailstone Keep | Ice | Control | Main | 300 | 156 | 1s | 5.5 | 156 |
| Glacial Splinter | Ice | Damage | Specialist | 340 | 204 | 1s | 5.5 | 204 |
| Frostfault Ward | Stone | Control | Specialist | 300 | 198 | 1s | 4.5 | 198 |
| Avalanche Maul | Stone | Damage | Main | 340 | 319 | 1s | 4.5 | 319 |

- **Hailstone Keep** · 1.4 cell splash at 50%. Slow 40% for 2s. Every fourth hit freezes for 0.8s. Stone adds 6% armor shred per hit for 4s, capped at 30%. Stone-marked ground targets freeze for 0.65s, or receive a 50% slow if immune or a boss.
- **Glacial Splinter** · 1.4 cell splash at 50%. Slow 20% for 1.5s. Deal +80% to controlled targets. Stone adds 6% armor shred per hit for 4s, capped at 30%. +28% direct damage against Stone-marked enemies with at least 5 armor, +14% against other Stone-marked enemies.
- **Frostfault Ward** · Single target. Slow 20% for 1.5s. Shred 15% armor for 3s. Roll 25% to stun for 0.6s. Ice adds 15% slow for 1.5s. Chilled enemies lose 18% armor for 3s.
- **Avalanche Maul** · Single target. Roll 30% for a 2.3× critical hit. Ice adds 15% slow for 1.5s. +30% direct damage against frozen targets, +15% against chilled targets.

[Ice](#ice-towers) · [Stone](#stone-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Ice and Tech

**Cryo Round** · Compendium p. 245

30% of its armor shatters for 4 s, and it is slowed 30% for 2 s.

Slow 30% 2s / shred 30% 4s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cryo Turret | Ice | Control | Main | 300 | 156 | 1s | 5.5 | 156 |
| Cryo Rail | Ice | Damage | Specialist | 340 | 204 | 1s | 5.5 | 204 |
| Cryo Mine | Tech | Control | Specialist | 300 | 213 | 1.6s | 9 | 133.1 |
| Icebreaker Rail | Tech | Damage | Main | 340 | 342 | 1.6s | 9 | 213.8 |

- **Cryo Turret** · 1.4 cell splash at 50%. Slow 40% for 2s. Every fourth hit freezes for 0.8s. Tech adds 4 armor penetration. Tech-marked ground enemies freeze for 0.65s, immune enemies and bosses receive a 50% slow instead.
- **Cryo Rail** · 1.4 cell splash at 50%. Slow 20% for 1.5s. Deal +80% to controlled targets. Tech adds 4 armor penetration. +28% direct damage to Tech-marked targets with at least 5 armor, +14% otherwise if marked.
- **Cryo Mine** · Pierces 2 cells behind at 60%. Every third shot roots up to three ground creeps within 1 cell for 1s. Ice adds 15% slow for 1.5s. Chilled targets and up to two nearby ground enemies lose 16% armor for 2.5s, ground trigger only.
- **Icebreaker Rail** · Pierces 2 cells behind at 60%. Ignore 8 armor. Hit the furthest advanced creep for +40%. Ice adds 15% slow for 1.5s. +30% direct damage against frozen enemies, +15% against chilled enemies.

[Ice](#ice-towers) · [Tech](#tech-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Ice and Water

**Ice Sheet** · Compendium p. 246

The target is frozen solid 0.8 s, and up to 3 creeps within 1.5 tiles are slowed 30% for 2 s.

Slow 30% 2s 1.5 cells / freeze 0.8s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ice Floe | Ice | Control | Main | 300 | 156 | 1s | 5.5 | 156 |
| Glacier Lance | Ice | Damage | Specialist | 340 | 204 | 1s | 5.5 | 204 |
| Glacial Spring | Water | Control | Specialist | 300 | 144 | 1s | 5 | 144 |
| Hail Torrent | Water | Damage | Main | 340 | 232 | 1s | 5 | 232 |

- **Ice Floe** · 1.4 cell splash at 50%. Slow 40% for 2s. Every fourth hit freezes for 0.8s. Water adds 3s puddle on the ground target. Flash-freezes wet ground targets for 0.65s, immune targets and bosses receive a 50% slow for 1.3s instead.
- **Glacier Lance** · 1.4 cell splash at 50%. Slow 20% for 1.5s. Deal +80% to controlled targets. Water adds 3s puddle on the ground target. +30% direct damage against wet frozen targets, +15% against wet chilled targets.
- **Glacial Spring** · 2 bounces, 2.5 cells, 70% per hop. Slow 30% for 2s. Roll 20% for a one-cell push. Ice adds 15% slow for 1.5s. Chilled ground targets leave a puddle lasting 3s.
- **Hail Torrent** · 2 bounces, 2.5 cells, 70% per hop. Roll 25% for a 2.5× critical hit. Ice adds 15% slow for 1.5s. +25% direct damage against frozen targets, +12.5% against merely chilled targets.

[Ice](#ice-towers) · [Water](#water-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Ice and Wind

**Blizzard** · Compendium p. 247

Up to 8 creeps within 2 tiles are slowed 40% for 2.5 s and take 30% of the hit.

Splash 30% 2 cells / slow 40% 2.5s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Blizzard Spire | Ice | Control | Main | 300 | 156 | 1s | 5.5 | 156 |
| Glacial Barrage | Ice | Damage | Specialist | 340 | 204 | 1s | 5.5 | 204 |
| Whiteout Funnel | Wind | Control | Specialist | 300 | 148 | 1s | 5.5 | 148 |
| Sleet Razor | Wind | Damage | Main | 340 | 238 | 1s | 5.5 | 238 |

- **Blizzard Spire** · 1.4 cell splash at 50%. Slow 40% for 2s. Every fourth hit freezes for 0.8s. Wind adds 10% slow for 1.5s and +25% vs air. Wind-marked or wind-slowed targets receive a 50% chill for 2s, even during freeze immunity.
- **Glacial Barrage** · 1.4 cell splash at 50%. Slow 20% for 1.5s. Deal +80% to controlled targets. Wind adds 10% slow for 1.5s and +25% vs air. +30% direct damage against frozen targets, +15% against merely chilled targets.
- **Whiteout Funnel** · Pierces 2 cells behind at 60%. Slow 25% for 2s. Roll 25% to shove the mark back one cell. Ice adds 15% slow for 1.5s. Briefly holds a chilled ground target for 0.45s, subject to hold immunity.
- **Sleet Razor** · Pierces 2 cells behind at 60%. Deal +80% damage to fliers. Ice adds 15% slow for 1.5s. +20% direct damage against chilled or frozen enemies, including air.

[Ice](#ice-towers) · [Wind](#wind-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Ice and Wood

**Frostwood** · Compendium p. 248

The target and up to 2 creeps within 1.5 tiles are slowed 40% for 2.5 s.

Slow 40% 2.5s 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hoarfrost Pine | Ice | Control | Main | 300 | 156 | 1s | 5.5 | 156 |
| Hoarfrost Pine Assault | Ice | Damage | Specialist | 340 | 204 | 1s | 5.5 | 204 |
| Frostwood Bower Ward | Wood | Control | Specialist | 300 | 154 | 1.1s | 5 | 140 |
| Frostwood Bower | Wood | Damage | Main | 340 | 249 | 1.1s | 5 | 226.4 |

- **Hoarfrost Pine** · 1.4 cell splash at 50%. Slow 40% for 2s. Every fourth hit freezes for 0.8s. Wood adds 10% damage each second for 4s. Setup gives both builders +15% for 2.5s.
- **Hoarfrost Pine Assault** · 1.4 cell splash at 50%. Slow 20% for 1.5s. Deal +80% to controlled targets. Wood adds 10% damage each second for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Frostwood Bower Ward** · 1.5 cell splash at 55%. Slow 20% for 1.5s. Every third hit roots the mark for 1.2s. Ice adds 15% slow for 1.5s. Setup gives both builders +15% for 2.5s.
- **Frostwood Bower** · 1.5 cell splash at 55%. Plant a seed that deals 30% of hit damage per second for 4s. Ice adds 15% slow for 1.5s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Ice](#ice-towers) · [Wood](#wood-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

---

## Light pairings in alphabetical order

[All pairings](#pairing-index) · [Timers and roles](#how-a-pairing-fires) · [Light towers](#light-towers) · [All guides](#rimewall-guides)

This group contains entries whose first name is Light. For partners earlier in the alphabet, use the [full index](#pairing-index). Either builder can trigger a reaction. Marks last 3s and the reaction cooldown is 1s on each target.

[Metal](#light-and-metal) · [Ninja](#light-and-ninja) · [Poison](#light-and-poison) · [Sports](#light-and-sports) · [Stone](#light-and-stone) · [Tech](#light-and-tech) · [Water](#light-and-water) · [Wind](#light-and-wind) · [Wood](#light-and-wood)

### Light and Metal

**Reflection** · Compendium p. 249

The full hit as bonus damage, and up to 3 creeps within 2 tiles take 40%.

Burst ×1 / splash 40% 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Polished Halo | Light | Control | Main | 300 | 164 | 1s | 6 | 164 |
| Polished Halo Assault | Light | Damage | Specialist | 340 | 214 | 1s | 6 | 214 |
| Gilded Mirror Ward | Metal | Control | Specialist | 300 | 144 | 1s | 5 | 144 |
| Gilded Mirror | Metal | Damage | Main | 340 | 232 | 1s | 5 | 232 |

- **Polished Halo** · Pierces 2 cells behind at 50%. Slow 15% for 1.5s. Above half HP, roll 50% to stun for 0.35s. Metal adds +12% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Polished Halo Assault** · Pierces 2 cells behind at 50%. Deal +60% above half HP. Metal adds +12% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Gilded Mirror Ward** · 2 bounces, 2.5 cells, 70% per hop. Slow 20% for 1.5s and shred 20% armor for 3s. Light adds +25% above half HP. Setup gives both builders +15% for 2.5s.
- **Gilded Mirror** · 2 bounces, 2.5 cells, 70% per hop. Ignore 6 armor. Roll 25% for a 2.2× critical hit. Light adds +25% above half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Light](#light-towers) · [Metal](#metal-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Light and Ninja

**Dawn Strike** · Compendium p. 250

2× the hit as bonus damage, and it is dazzled 0.3 s.

Burst ×2 / stun 0.3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dazzling Dojo | Light | Control | Main | 300 | 164 | 1s | 6 | 164 |
| Radiant Blade | Light | Damage | Specialist | 340 | 214 | 1s | 6 | 214 |
| Flash Powder | Ninja | Control | Specialist | 300 | 97 | 0.6s | 2.4 | 161.7 |
| Dawn Blade | Ninja | Damage | Main | 340 | 157 | 0.6s | 2.4 | 261.7 |

- **Dazzling Dojo** · Pierces 2 cells behind at 50%. Slow 15% for 1.5s. Above half HP, roll 50% to stun for 0.35s. Ninja adds +50% every third repeated hit. Setup gives both builders +15% for 2.5s.
- **Radiant Blade** · Pierces 2 cells behind at 50%. Deal +60% above half HP. Ninja adds +50% every third repeated hit. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Flash Powder** · Pulse to 3 others at 70%. Slow 35% for 2s. Roll 25% to stun the mark for 0.3s. Light adds +25% above half HP. Setup gives both builders +15% for 2.5s.
- **Dawn Blade** · Pulse to 3 others at 70%. Roll 35% for a 2.5× critical hit. Execute non-bosses below 12% HP. Light adds +25% above half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Light](#light-towers) · [Ninja](#ninja-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Light and Poison

**Purify** · Compendium p. 251

1.5× the hit as bonus damage, through armor.

Burst ×1.5

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cleansing Lamp | Light | Control | Specialist | 300 | 148 | 1s | 6 | 148 |
| Purifier | Light | Damage | Main | 340 | 238 | 1s | 6 | 238 |
| Fever Lamp | Poison | Control | Main | 300 | 156 | 1s | 7 | 156 |
| Fever Glare | Poison | Damage | Specialist | 340 | 204 | 1s | 7 | 204 |

- **Cleansing Lamp** · Pierces 2 cells behind at 50%. Slow 15% for 1.5s. Above half HP, roll 50% to stun for 0.35s. Poison adds 12% venom DPS for 4s. Setup gives both builders +15% for 2.5s.
- **Purifier** · Pierces 2 cells behind at 50%. Deal +60% above half HP. Poison adds 12% venom DPS for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Fever Lamp** · 1.4 cell splash at 45%. Slow 35% for 2.5s. Add 15% of the hit to venom DPS for 4s. Light adds +25% above half HP. Setup gives both builders +15% for 2.5s.
- **Fever Glare** · 1.4 cell splash at 45%. Add 45% of the hit to venom DPS. Refresh for 4s. Light adds +25% above half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Light](#light-towers) · [Poison](#poison-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Light and Sports

**Spotlight** · Compendium p. 252

The full hit as bonus damage, and it takes 30% more damage for 3 s.

Burst ×1 / expose 30% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Spotlight Freeze | Light | Control | Specialist | 300 | 148 | 1s | 6 | 148 |
| Golden Goal | Light | Damage | Main | 340 | 238 | 1s | 6 | 238 |
| Floodlit Field | Sports | Control | Main | 300 | 144 | 0.9s | 5.5 | 160 |
| Floodlit Smash | Sports | Damage | Specialist | 340 | 188 | 0.9s | 5.5 | 208.9 |

- **Spotlight Freeze** · Pierces 2 cells behind at 50%. Slow 15% for 1.5s. Above half HP, roll 50% to stun for 0.35s. Sports adds +3% per streak hit, up to 30%. Setup gives both builders +15% for 2.5s.
- **Golden Goal** · Pierces 2 cells behind at 50%. Deal +60% above half HP. Sports adds +3% per streak hit, up to 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Floodlit Field** · 2 bounces, 2.5 cells, 70% per hop. Roll 30% for a one-cell kick. A three-hit strike stuns for 0.4s. Light adds +25% above half HP. Setup gives both builders +15% for 2.5s.
- **Floodlit Smash** · 2 bounces, 2.5 cells, 70% per hop. Consecutive hits add 6%, capped at +60%. Grace is 0.6s beyond the interval. Light adds +25% above half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Light](#light-towers) · [Sports](#sports-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Light and Stone

**Sunstone** · Compendium p. 253

1.8× the hit as bonus damage, and 20% of its armor cracks for 3 s.

Burst ×1.8 / shred 20% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Sunlit Obelisk | Light | Control | Main | 300 | 164 | 1s | 6 | 164 |
| Sun Obelisk Strike | Light | Damage | Specialist | 340 | 214 | 1s | 6 | 214 |
| Sundial Lock | Stone | Control | Specialist | 300 | 198 | 1s | 4.5 | 198 |
| Solar Monolith | Stone | Damage | Main | 340 | 319 | 1s | 4.5 | 319 |

- **Sunlit Obelisk** · Pierces 2 cells behind at 50%. Slow 15% for 1.5s. Above half HP, roll 50% to stun for 0.35s. Stone adds 6% armor shred per hit for 4s, capped at 30%. Setup gives both builders +15% for 2.5s.
- **Sun Obelisk Strike** · Pierces 2 cells behind at 50%. Deal +60% above half HP. Stone adds 6% armor shred per hit for 4s, capped at 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Sundial Lock** · Single target. Slow 20% for 1.5s. Shred 15% armor for 3s. Roll 25% to stun for 0.6s. Light adds +25% above half HP. Setup gives both builders +15% for 2.5s.
- **Solar Monolith** · Single target. Roll 30% for a 2.3× critical hit. Light adds +25% above half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Light](#light-towers) · [Stone](#stone-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Light and Tech

**Flashbang** · Compendium p. 254

Up to 5 ground creeps within 1.5 tiles are stunned 0.5 s.

Stun 0.5s 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Blinding Floodlight | Light | Control | Specialist | 300 | 148 | 1s | 6 | 148 |
| Solar Cannon | Light | Damage | Main | 340 | 238 | 1s | 6 | 238 |
| Flashbang Mortar | Tech | Control | Main | 300 | 236 | 1.6s | 9 | 147.5 |
| Arc Lamp Barrage | Tech | Damage | Specialist | 340 | 308 | 1.6s | 9 | 192.5 |

- **Blinding Floodlight** · Pierces 2 cells behind at 50%. Slow 15% for 1.5s. Above half HP, roll 50% to stun for 0.35s. Tech adds 4 armor penetration. Setup gives both builders +15% for 2.5s.
- **Solar Cannon** · Pierces 2 cells behind at 50%. Deal +60% above half HP. Tech adds 4 armor penetration. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Flashbang Mortar** · Pierces 2 cells behind at 60%. Every third shot roots up to three ground creeps within 1 cell for 1s. Light adds +25% above half HP. Setup gives both builders +15% for 2.5s.
- **Arc Lamp Barrage** · Pierces 2 cells behind at 60%. Ignore 8 armor. Hit the furthest advanced creep for +40%. Light adds +25% above half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Light](#light-towers) · [Tech](#tech-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Light and Water

**Sunshower** · Compendium p. 255

The full hit as bonus damage, and up to 5 creeps within 2 tiles are slowed 25%.

Burst ×1 / slow 25% 2s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Glare Pool | Light | Control | Specialist | 300 | 148 | 1s | 6 | 148 |
| Sunlit Wave | Light | Damage | Main | 340 | 238 | 1s | 6 | 238 |
| Rainbow Falls | Water | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Prism Geyser | Water | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |

- **Glare Pool** · Pierces 2 cells behind at 50%. Slow 15% for 1.5s. Above half HP, roll 50% to stun for 0.35s. Water adds 3s puddle on the ground target. Setup gives both builders +15% for 2.5s.
- **Sunlit Wave** · Pierces 2 cells behind at 50%. Deal +60% above half HP. Water adds 3s puddle on the ground target. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Rainbow Falls** · 2 bounces, 2.5 cells, 70% per hop. Slow 30% for 2s. Roll 20% for a one-cell push. Light adds +25% above half HP. Setup gives both builders +15% for 2.5s.
- **Prism Geyser** · 2 bounces, 2.5 cells, 70% per hop. Roll 25% for a 2.5× critical hit. Light adds +25% above half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Light](#light-towers) · [Water](#water-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Light and Wind

**Solar Wind** · Compendium p. 256

Thrown 1 tile back, and up to 3 creeps nearby take 70% of the hit.

Splash 70% 1.5 cells / push 1 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Aurora Veil | Light | Control | Specialist | 300 | 148 | 1s | 6 | 148 |
| Dawn Gust | Light | Damage | Main | 340 | 238 | 1s | 6 | 238 |
| Solar Sail | Wind | Control | Main | 300 | 164 | 1s | 5.5 | 164 |
| Solar Gust | Wind | Damage | Specialist | 340 | 214 | 1s | 5.5 | 214 |

- **Aurora Veil** · Pierces 2 cells behind at 50%. Slow 15% for 1.5s. Above half HP, roll 50% to stun for 0.35s. Wind adds 10% slow for 1.5s and +25% vs air. Setup gives both builders +15% for 2.5s.
- **Dawn Gust** · Pierces 2 cells behind at 50%. Deal +60% above half HP. Wind adds 10% slow for 1.5s and +25% vs air. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Solar Sail** · Pierces 2 cells behind at 60%. Slow 25% for 2s. Roll 25% to shove the mark back one cell. Light adds +25% above half HP. Setup gives both builders +15% for 2.5s.
- **Solar Gust** · Pierces 2 cells behind at 60%. Deal +80% damage to fliers. Light adds +25% above half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Light](#light-towers) · [Wind](#wind-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Light and Wood

**Photosynthesis** · Compendium p. 257

1.3× the hit as bonus damage, and it takes 20% more damage for 3 s.

Burst ×1.3 / expose 20% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dawn Canopy Ward | Light | Control | Specialist | 300 | 148 | 1s | 6 | 148 |
| Dawn Canopy | Light | Damage | Main | 340 | 238 | 1s | 6 | 238 |
| Sunlit Glade | Wood | Control | Main | 300 | 172 | 1.1s | 5 | 156.4 |
| Sunlit Glade Assault | Wood | Damage | Specialist | 340 | 224 | 1.1s | 5 | 203.6 |

- **Dawn Canopy Ward** · Pierces 2 cells behind at 50%. Slow 15% for 1.5s. Above half HP, roll 50% to stun for 0.35s. Wood adds 10% damage each second for 4s. Setup gives both builders +15% for 2.5s.
- **Dawn Canopy** · Pierces 2 cells behind at 50%. Deal +60% above half HP. Wood adds 10% damage each second for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Sunlit Glade** · 1.5 cell splash at 55%. Slow 20% for 1.5s. Every third hit roots the mark for 1.2s. Light adds +25% above half HP. Setup gives both builders +15% for 2.5s.
- **Sunlit Glade Assault** · 1.5 cell splash at 55%. Plant a seed that deals 30% of hit damage per second for 4s. Light adds +25% above half HP. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Light](#light-towers) · [Wood](#wood-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

---

## Metal pairings in alphabetical order

[All pairings](#pairing-index) · [Timers and roles](#how-a-pairing-fires) · [Metal towers](#metal-towers) · [All guides](#rimewall-guides)

This group contains entries whose first name is Metal. For partners earlier in the alphabet, use the [full index](#pairing-index). Either builder can trigger a reaction. Marks last 3s and the reaction cooldown is 1s on each target.

[Ninja](#metal-and-ninja) · [Poison](#metal-and-poison) · [Sports](#metal-and-sports) · [Stone](#metal-and-stone) · [Tech](#metal-and-tech) · [Water](#metal-and-water) · [Wind](#metal-and-wind) · [Wood](#metal-and-wood)

### Metal and Ninja

**Critical Laceration** · Compendium p. 258

2× the hit as bonus damage, and it is slowed 30% for 2 s.

Burst ×2 / slow 30% 2s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Razor Wire | Metal | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Razor Wire Assault | Metal | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |
| Steel Kunai Ward | Ninja | Control | Specialist | 300 | 97 | 0.6s | 2.4 | 161.7 |
| Steel Kunai | Ninja | Damage | Main | 340 | 157 | 0.6s | 2.4 | 261.7 |

- **Razor Wire** · 2 bounces, 2.5 cells, 70% per hop. Slow 20% for 1.5s and shred 20% armor for 3s. Ninja adds +50% every third repeated hit. Setup gives both builders +15% for 2.5s.
- **Razor Wire Assault** · 2 bounces, 2.5 cells, 70% per hop. Ignore 6 armor. Roll 25% for a 2.2× critical hit. Ninja adds +50% every third repeated hit. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Steel Kunai Ward** · Pulse to 3 others at 70%. Slow 35% for 2s. Roll 25% to stun the mark for 0.3s. Metal adds +12% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Steel Kunai** · Pulse to 3 others at 70%. Roll 35% for a 2.5× critical hit. Execute non-bosses below 12% HP. Metal adds +12% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Metal](#metal-towers) · [Ninja](#ninja-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Metal and Poison

**Contaminated Fragments** · Compendium p. 259

The target and up to 2 creeps within 1.5 tiles take 50% of the hit as stacking venom.

Venom 50%/s 4s 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Rust Needle Ward | Metal | Control | Specialist | 300 | 144 | 1s | 5 | 144 |
| Rust Needle | Metal | Damage | Main | 340 | 232 | 1s | 5 | 232 |
| Acid Etcher | Poison | Control | Main | 300 | 156 | 1s | 7 | 156 |
| Acid Etcher Assault | Poison | Damage | Specialist | 340 | 204 | 1s | 7 | 204 |

- **Rust Needle Ward** · 2 bounces, 2.5 cells, 70% per hop. Slow 20% for 1.5s and shred 20% armor for 3s. Poison adds 12% venom DPS for 4s. Setup gives both builders +15% for 2.5s.
- **Rust Needle** · 2 bounces, 2.5 cells, 70% per hop. Ignore 6 armor. Roll 25% for a 2.2× critical hit. Poison adds 12% venom DPS for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Acid Etcher** · 1.4 cell splash at 45%. Slow 35% for 2.5s. Add 15% of the hit to venom DPS for 4s. Metal adds +12% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Acid Etcher Assault** · 1.4 cell splash at 45%. Add 45% of the hit to venom DPS. Refresh for 4s. Metal adds +12% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Metal](#metal-towers) · [Poison](#poison-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Metal and Sports

**Kinetic Transfer** · Compendium p. 260

1.4× the hit as bonus damage, and it is stunned 0.4 s.

Burst ×1.4 / stun 0.4s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Iron Discus Ward | Metal | Control | Specialist | 300 | 144 | 1s | 5 | 144 |
| Iron Discus | Metal | Damage | Main | 340 | 232 | 1s | 5 | 232 |
| Hammer Throw | Sports | Control | Main | 300 | 144 | 0.9s | 5.5 | 160 |
| Hammer Throw Assault | Sports | Damage | Specialist | 340 | 188 | 0.9s | 5.5 | 208.9 |

- **Iron Discus Ward** · 2 bounces, 2.5 cells, 70% per hop. Slow 20% for 1.5s and shred 20% armor for 3s. Sports adds +3% per streak hit, up to 30%. Setup gives both builders +15% for 2.5s.
- **Iron Discus** · 2 bounces, 2.5 cells, 70% per hop. Ignore 6 armor. Roll 25% for a 2.2× critical hit. Sports adds +3% per streak hit, up to 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Hammer Throw** · 2 bounces, 2.5 cells, 70% per hop. Roll 30% for a one-cell kick. A three-hit strike stuns for 0.4s. Metal adds +12% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Hammer Throw Assault** · 2 bounces, 2.5 cells, 70% per hop. Consecutive hits add 6%, capped at +60%. Grace is 0.6s beyond the interval. Metal adds +12% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Metal](#metal-towers) · [Sports](#sports-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Metal and Stone

**Deeper Fragments** · Compendium p. 261

1.6× the hit as bonus damage, and 25% of its armor cracks for 4 s.

Burst ×1.6 / shred 25% 4s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Anvil Mount | Metal | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Anvil Mount Assault | Metal | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |
| Ironbound Menhir Ward | Stone | Control | Specialist | 300 | 198 | 1s | 4.5 | 198 |
| Ironbound Menhir | Stone | Damage | Main | 340 | 319 | 1s | 4.5 | 319 |

- **Anvil Mount** · 2 bounces, 2.5 cells, 70% per hop. Slow 20% for 1.5s and shred 20% armor for 3s. Stone adds 6% armor shred per hit for 4s, capped at 30%. Setup gives both builders +15% for 2.5s.
- **Anvil Mount Assault** · 2 bounces, 2.5 cells, 70% per hop. Ignore 6 armor. Roll 25% for a 2.2× critical hit. Stone adds 6% armor shred per hit for 4s, capped at 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Ironbound Menhir Ward** · Single target. Slow 20% for 1.5s. Shred 15% armor for 3s. Roll 25% to stun for 0.6s. Metal adds +12% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Ironbound Menhir** · Single target. Roll 30% for a 2.3× critical hit. Metal adds +12% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Metal](#metal-towers) · [Stone](#stone-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Metal and Tech

**Fabrication** · Compendium p. 262

1.2× the hit as bonus damage, and it takes 15% more damage for 3 s.

Burst ×1.2 / expose 15% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Rivet Cannon Ward | Metal | Control | Specialist | 300 | 144 | 1s | 5 | 144 |
| Rivet Cannon | Metal | Damage | Main | 340 | 232 | 1s | 5 | 232 |
| Smeltery Rig | Tech | Control | Main | 300 | 236 | 1.6s | 9 | 147.5 |
| Smeltery Rig Assault | Tech | Damage | Specialist | 340 | 308 | 1.6s | 9 | 192.5 |

- **Rivet Cannon Ward** · 2 bounces, 2.5 cells, 70% per hop. Slow 20% for 1.5s and shred 20% armor for 3s. Tech adds 4 armor penetration. Setup gives both builders +15% for 2.5s.
- **Rivet Cannon** · 2 bounces, 2.5 cells, 70% per hop. Ignore 6 armor. Roll 25% for a 2.2× critical hit. Tech adds 4 armor penetration. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Smeltery Rig** · Pierces 2 cells behind at 60%. Every third shot roots up to three ground creeps within 1 cell for 1s. Metal adds +12% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Smeltery Rig Assault** · Pierces 2 cells behind at 60%. Ignore 8 armor. Hit the furthest advanced creep for +40%. Metal adds +12% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Metal](#metal-towers) · [Tech](#tech-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Metal and Water

**Oxidation** · Compendium p. 263

35% of its armor corrodes for 4 s, and it is slowed 20% for 2 s.

Slow 20% 2s / shred 35% 4s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Rust Tide Ward | Metal | Control | Specialist | 300 | 144 | 1s | 5 | 144 |
| Rust Tide | Metal | Damage | Main | 340 | 232 | 1s | 5 | 232 |
| Pressure Pipe | Water | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Pressure Pipe Assault | Water | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |

- **Rust Tide Ward** · 2 bounces, 2.5 cells, 70% per hop. Slow 20% for 1.5s and shred 20% armor for 3s. Water adds 3s puddle on the ground target. Setup gives both builders +15% for 2.5s.
- **Rust Tide** · 2 bounces, 2.5 cells, 70% per hop. Ignore 6 armor. Roll 25% for a 2.2× critical hit. Water adds 3s puddle on the ground target. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Pressure Pipe** · 2 bounces, 2.5 cells, 70% per hop. Slow 30% for 2s. Roll 20% for a one-cell push. Metal adds +12% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Pressure Pipe Assault** · 2 bounces, 2.5 cells, 70% per hop. Roll 25% for a 2.5× critical hit. Metal adds +12% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Metal](#metal-towers) · [Water](#water-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Metal and Wind

**Shrapnel Tunnel** · Compendium p. 264

Up to 5 creeps within 2.5 tiles take 55% of the hit, and the mark is blown 0.6 tiles back.

Splash 55% 2.5 cells / push 0.6 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Shrapnel Fan Ward | Metal | Control | Specialist | 300 | 144 | 1s | 5 | 144 |
| Shrapnel Fan | Metal | Damage | Main | 340 | 232 | 1s | 5 | 232 |
| Brass Gale | Wind | Control | Main | 300 | 164 | 1s | 5.5 | 164 |
| Brass Gale Assault | Wind | Damage | Specialist | 340 | 214 | 1s | 5.5 | 214 |

- **Shrapnel Fan Ward** · 2 bounces, 2.5 cells, 70% per hop. Slow 20% for 1.5s and shred 20% armor for 3s. Wind adds 10% slow for 1.5s and +25% vs air. Setup gives both builders +15% for 2.5s.
- **Shrapnel Fan** · 2 bounces, 2.5 cells, 70% per hop. Ignore 6 armor. Roll 25% for a 2.2× critical hit. Wind adds 10% slow for 1.5s and +25% vs air. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Brass Gale** · Pierces 2 cells behind at 60%. Slow 25% for 2s. Roll 25% to shove the mark back one cell. Metal adds +12% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Brass Gale Assault** · Pierces 2 cells behind at 60%. Deal +80% damage to fliers. Metal adds +12% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Metal](#metal-towers) · [Wind](#wind-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Metal and Wood

**Ironwood** · Compendium p. 265

1.2× the hit as bonus damage, it is stunned 0.5 s, and 20% of its armor cracks for 3 s.

Burst ×1.2 / stun 0.5s / shred 20% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ironbark Lathe Ward | Metal | Control | Specialist | 300 | 144 | 1s | 5 | 144 |
| Ironbark Lathe | Metal | Damage | Main | 340 | 232 | 1s | 5 | 232 |
| Ironwood Grove | Wood | Control | Main | 300 | 172 | 1.1s | 5 | 156.4 |
| Ironwood Grove Assault | Wood | Damage | Specialist | 340 | 224 | 1.1s | 5 | 203.6 |

- **Ironbark Lathe Ward** · 2 bounces, 2.5 cells, 70% per hop. Slow 20% for 1.5s and shred 20% armor for 3s. Wood adds 10% damage each second for 4s. Setup gives both builders +15% for 2.5s.
- **Ironbark Lathe** · 2 bounces, 2.5 cells, 70% per hop. Ignore 6 armor. Roll 25% for a 2.2× critical hit. Wood adds 10% damage each second for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Ironwood Grove** · 1.5 cell splash at 55%. Slow 20% for 1.5s. Every third hit roots the mark for 1.2s. Metal adds +12% incoming damage for 2s. Setup gives both builders +15% for 2.5s.
- **Ironwood Grove Assault** · 1.5 cell splash at 55%. Plant a seed that deals 30% of hit damage per second for 4s. Metal adds +12% incoming damage for 2s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Metal](#metal-towers) · [Wood](#wood-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

---

## Ninja pairings in alphabetical order

[All pairings](#pairing-index) · [Timers and roles](#how-a-pairing-fires) · [Ninja towers](#ninja-towers) · [All guides](#rimewall-guides)

This group contains entries whose first name is Ninja. For partners earlier in the alphabet, use the [full index](#pairing-index). Either builder can trigger a reaction. Marks last 3s and the reaction cooldown is 1s on each target.

[Poison](#ninja-and-poison) · [Sports](#ninja-and-sports) · [Stone](#ninja-and-stone) · [Tech](#ninja-and-tech) · [Water](#ninja-and-water) · [Wind](#ninja-and-wind) · [Wood](#ninja-and-wood)

### Ninja and Poison

**Venom Blade** · Compendium p. 266

1.5× the hit as bonus damage, and 60% of the hit as venom.

Burst ×1.5 / venom 60%/s 4s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Viper Snare | Ninja | Control | Specialist | 300 | 97 | 0.6s | 2.4 | 161.7 |
| Venom Fang | Ninja | Damage | Main | 340 | 157 | 0.6s | 2.4 | 261.7 |
| Blowgun Nest | Poison | Control | Main | 300 | 156 | 1s | 7 | 156 |
| Venom Needle | Poison | Damage | Specialist | 340 | 204 | 1s | 7 | 204 |

- **Viper Snare** · Pulse to 3 others at 70%. Slow 35% for 2s. Roll 25% to stun the mark for 0.3s. Poison adds 12% venom DPS for 4s. Poisoned ground targets are immobilized for 0.45s.
- **Venom Fang** · Pulse to 3 others at 70%. Roll 35% for a 2.5× critical hit. Execute non-bosses below 12% HP. Poison adds 12% venom DPS for 4s. +25% direct damage against poisoned enemies.
- **Blowgun Nest** · 1.4 cell splash at 45%. Slow 35% for 2.5s. Add 15% of the hit to venom DPS for 4s. Ninja adds +50% every third repeated hit. Ninja-marked enemies receive a 45% slow for 2s.
- **Venom Needle** · 1.4 cell splash at 45%. Add 45% of the hit to venom DPS. Refresh for 4s. Ninja adds +50% every third repeated hit. +25% direct damage against Ninja-marked enemies below half health.

[Ninja](#ninja-towers) · [Poison](#poison-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Ninja and Sports

**Trick Shot** · Compendium p. 267

2.2× the hit as bonus damage, and it is dazed 0.2 s.

Burst ×2.2 / stun 0.2s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Leg Sweep | Ninja | Control | Specialist | 300 | 97 | 0.6s | 2.4 | 161.7 |
| Karate Kick | Ninja | Damage | Main | 340 | 157 | 0.6s | 2.4 | 261.7 |
| Dodgeball Dojo | Sports | Control | Main | 300 | 144 | 0.9s | 5.5 | 160 |
| Dodgeball Barrage | Sports | Damage | Specialist | 340 | 188 | 0.9s | 5.5 | 208.9 |

- **Leg Sweep** · Pulse to 3 others at 70%. Slow 35% for 2s. Roll 25% to stun the mark for 0.3s. Sports adds +3% per streak hit, up to 30%. Setup gives both builders +15% for 2.5s.
- **Karate Kick** · Pulse to 3 others at 70%. Roll 35% for a 2.5× critical hit. Execute non-bosses below 12% HP. Sports adds +3% per streak hit, up to 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Dodgeball Dojo** · 2 bounces, 2.5 cells, 70% per hop. Roll 30% for a one-cell kick. A three-hit strike stuns for 0.4s. Ninja adds +50% every third repeated hit. Setup gives both builders +15% for 2.5s.
- **Dodgeball Barrage** · 2 bounces, 2.5 cells, 70% per hop. Consecutive hits add 6%, capped at +60%. Grace is 0.6s beyond the interval. Ninja adds +50% every third repeated hit. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Ninja](#ninja-towers) · [Sports](#sports-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Ninja and Stone

**Bonebreak** · Compendium p. 268

2.2× the hit as bonus damage.

Burst ×2.2

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Obsidian Snare | Ninja | Control | Specialist | 300 | 97 | 0.6s | 2.4 | 161.7 |
| Rock Fist | Ninja | Damage | Main | 340 | 157 | 0.6s | 2.4 | 261.7 |
| Stone Garden | Stone | Control | Main | 300 | 220 | 1s | 4.5 | 220 |
| Obsidian Cleaver | Stone | Damage | Specialist | 340 | 287 | 1s | 4.5 | 287 |

- **Obsidian Snare** · Pulse to 3 others at 70%. Slow 35% for 2s. Roll 25% to stun the mark for 0.3s. Stone adds 6% armor shred per hit for 4s, capped at 30%. Stone-marked ground targets lose 17% armor and are slowed 30% for 2.25s.
- **Rock Fist** · Pulse to 3 others at 70%. Roll 35% for a 2.5× critical hit. Execute non-bosses below 12% HP. Stone adds 6% armor shred per hit for 4s, capped at 30%. +28% direct damage against Stone-marked enemies with active armor reduction, +14% against other Stone-marked enemies.
- **Stone Garden** · Single target. Slow 20% for 1.5s. Shred 15% armor for 3s. Roll 25% to stun for 0.6s. Ninja adds +50% every third repeated hit. Ninja-marked ground targets are held for 0.55s, bosses or hard-control-immune targets receive a 40% slow for 1.1s instead.
- **Obsidian Cleaver** · Single target. Roll 30% for a 2.3× critical hit. Ninja adds +50% every third repeated hit. +30% direct damage against Ninja-marked enemies below 50% HP, +15% against other Ninja-marked enemies.

[Ninja](#ninja-towers) · [Stone](#stone-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Ninja and Tech

**Marked** · Compendium p. 269

The target takes 25% more damage from everything for 3 s.

Expose 25% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Taser Shuriken | Ninja | Control | Specialist | 300 | 97 | 0.6s | 2.4 | 161.7 |
| Cyber Katana | Ninja | Damage | Main | 340 | 157 | 0.6s | 2.4 | 261.7 |
| Grapple Launcher | Tech | Control | Main | 300 | 236 | 1.6s | 9 | 147.5 |
| Precision Drone | Tech | Damage | Specialist | 340 | 308 | 1.6s | 9 | 192.5 |

- **Taser Shuriken** · Pulse to 3 others at 70%. Slow 35% for 2s. Roll 25% to stun the mark for 0.3s. Tech adds 4 armor penetration. Tech-marked ground enemies are held for 0.5s, subject to immunity.
- **Cyber Katana** · Pulse to 3 others at 70%. Roll 35% for a 2.5× critical hit. Execute non-bosses below 12% HP. Tech adds 4 armor penetration. +30% direct damage to Tech-marked targets below half health, +15% otherwise if marked.
- **Grapple Launcher** · Pierces 2 cells behind at 60%. Every third shot roots up to three ground creeps within 1 cell for 1s. Ninja adds +50% every third repeated hit. Ninja-marked enemies receive 16% exposure for 2.5s.
- **Precision Drone** · Pierces 2 cells behind at 60%. Ignore 8 armor. Hit the furthest advanced creep for +40%. Ninja adds +50% every third repeated hit. +30% direct damage against Ninja-marked enemies below half health.

[Ninja](#ninja-towers) · [Tech](#tech-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Ninja and Water

**Tidecut** · Compendium p. 270

1.8× the hit as bonus damage, and it is slowed 30% for 1.5 s.

Burst ×1.8 / slow 30% 1.5s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Undertow Net | Ninja | Control | Specialist | 300 | 97 | 0.6s | 2.4 | 161.7 |
| Rain Blade | Ninja | Damage | Main | 340 | 157 | 0.6s | 2.4 | 261.7 |
| Riptide Dojo | Water | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Tsunami Strike | Water | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |

- **Undertow Net** · Pulse to 3 others at 70%. Slow 35% for 2s. Roll 25% to stun the mark for 0.3s. Water adds 3s puddle on the ground target. Setup gives both builders +15% for 2.5s.
- **Rain Blade** · Pulse to 3 others at 70%. Roll 35% for a 2.5× critical hit. Execute non-bosses below 12% HP. Water adds 3s puddle on the ground target. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Riptide Dojo** · 2 bounces, 2.5 cells, 70% per hop. Slow 30% for 2s. Roll 20% for a one-cell push. Ninja adds +50% every third repeated hit. Setup gives both builders +15% for 2.5s.
- **Tsunami Strike** · 2 bounces, 2.5 cells, 70% per hop. Roll 25% for a 2.5× critical hit. Ninja adds +50% every third repeated hit. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Ninja](#ninja-towers) · [Water](#water-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Ninja and Wind

**Wind Slash** · Compendium p. 271

Up to 3 creeps within 2 tiles take 1.2× the hit.

Splash 120% 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Silent Gust | Ninja | Control | Specialist | 300 | 97 | 0.6s | 2.4 | 161.7 |
| Gale Blade | Ninja | Damage | Main | 340 | 157 | 0.6s | 2.4 | 261.7 |
| Wind Walker Shrine | Wind | Control | Main | 300 | 164 | 1s | 5.5 | 164 |
| Gale Shuriken | Wind | Damage | Specialist | 340 | 214 | 1s | 5.5 | 214 |

- **Silent Gust** · Pulse to 3 others at 70%. Slow 35% for 2s. Roll 25% to stun the mark for 0.3s. Wind adds 10% slow for 1.5s and +25% vs air. Wind-affected ground targets trigger a gust slowing the target and up to three neighbors by 40% for 1.5s.
- **Gale Blade** · Pulse to 3 others at 70%. Roll 35% for a 2.5× critical hit. Execute non-bosses below 12% HP. Wind adds 10% slow for 1.5s and +25% vs air. +25% direct damage against Wind-affected enemies.
- **Wind Walker Shrine** · Pierces 2 cells behind at 60%. Slow 25% for 2s. Roll 25% to shove the mark back one cell. Ninja adds +50% every third repeated hit. Pushes Ninja-marked ground enemies back 0.65 cells, excluding bosses.
- **Gale Shuriken** · Pierces 2 cells behind at 60%. Deal +80% damage to fliers. Ninja adds +50% every third repeated hit. +30% direct damage against Ninja-marked air units, +15% against marked ground units.

[Ninja](#ninja-towers) · [Wind](#wind-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Ninja and Wood

**Bamboo Strike** · Compendium p. 272

1.8× the hit as bonus damage, and it is dazed 0.3 s.

Burst ×1.8 / stun 0.3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Thorn Dart Ward | Ninja | Control | Specialist | 300 | 97 | 0.6s | 2.4 | 161.7 |
| Thorn Dart | Ninja | Damage | Main | 340 | 157 | 0.6s | 2.4 | 261.7 |
| Bamboo Grove | Wood | Control | Main | 300 | 172 | 1.1s | 5 | 156.4 |
| Bamboo Grove Assault | Wood | Damage | Specialist | 340 | 224 | 1.1s | 5 | 203.6 |

- **Thorn Dart Ward** · Pulse to 3 others at 70%. Slow 35% for 2s. Roll 25% to stun the mark for 0.3s. Wood adds 10% damage each second for 4s. Setup gives both builders +15% for 2.5s.
- **Thorn Dart** · Pulse to 3 others at 70%. Roll 35% for a 2.5× critical hit. Execute non-bosses below 12% HP. Wood adds 10% damage each second for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Bamboo Grove** · 1.5 cell splash at 55%. Slow 20% for 1.5s. Every third hit roots the mark for 1.2s. Ninja adds +50% every third repeated hit. Setup gives both builders +15% for 2.5s.
- **Bamboo Grove Assault** · 1.5 cell splash at 55%. Plant a seed that deals 30% of hit damage per second for 4s. Ninja adds +50% every third repeated hit. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Ninja](#ninja-towers) · [Wood](#wood-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

---

## Poison pairings in alphabetical order

[All pairings](#pairing-index) · [Timers and roles](#how-a-pairing-fires) · [Poison towers](#poison-towers) · [All guides](#rimewall-guides)

This group contains entries whose first name is Poison. For partners earlier in the alphabet, use the [full index](#pairing-index). Either builder can trigger a reaction. Marks last 3s and the reaction cooldown is 1s on each target.

[Sports](#poison-and-sports) · [Stone](#poison-and-stone) · [Tech](#poison-and-tech) · [Water](#poison-and-water) · [Wind](#poison-and-wind) · [Wood](#poison-and-wood)

### Poison and Sports

**Dirty Play** · Compendium p. 273

60% of the hit as stacking venom, and it takes 20% more damage for 3 s.

Venom 60%/s 4s / expose 20% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Muddy Pitch | Poison | Control | Specialist | 300 | 140 | 1s | 7 | 140 |
| Spitball Pitcher | Poison | Damage | Main | 340 | 226 | 1s | 7 | 226 |
| Dirty Tackle | Sports | Control | Main | 300 | 144 | 0.9s | 5.5 | 160 |
| Dirty Slide Tackle | Sports | Damage | Specialist | 340 | 188 | 0.9s | 5.5 | 208.9 |

- **Muddy Pitch** · 1.4 cell splash at 45%. Slow 35% for 2.5s. Add 15% of the hit to venom DPS for 4s. Sports adds +3% per streak hit, up to 30%. Setup gives both builders +15% for 2.5s.
- **Spitball Pitcher** · 1.4 cell splash at 45%. Add 45% of the hit to venom DPS. Refresh for 4s. Sports adds +3% per streak hit, up to 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Dirty Tackle** · 2 bounces, 2.5 cells, 70% per hop. Roll 30% for a one-cell kick. A three-hit strike stuns for 0.4s. Poison adds 12% venom DPS for 4s. Setup gives both builders +15% for 2.5s.
- **Dirty Slide Tackle** · 2 bounces, 2.5 cells, 70% per hop. Consecutive hits add 6%, capped at +60%. Grace is 0.6s beyond the interval. Poison adds 12% venom DPS for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Poison](#poison-towers) · [Sports](#sports-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Poison and Stone

**Corrode** · Compendium p. 274

40% of it is gone for 4 s.

Shred 40% 4s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Sulfur Pit | Poison | Control | Main | 300 | 156 | 1s | 7 | 156 |
| Corrosive Monolith | Poison | Damage | Specialist | 340 | 204 | 1s | 7 | 204 |
| Corroded Ward | Stone | Control | Specialist | 300 | 198 | 1s | 4.5 | 198 |
| Acid Boulder | Stone | Damage | Main | 340 | 319 | 1s | 4.5 | 319 |

- **Sulfur Pit** · 1.4 cell splash at 45%. Slow 35% for 2.5s. Add 15% of the hit to venom DPS for 4s. Stone adds 6% armor shred per hit for 4s, capped at 30%. Stone-marked ground targets release a burst slowing the target and up to 4 nearby ground enemies by 40% for 2.5s.
- **Corrosive Monolith** · 1.4 cell splash at 45%. Add 45% of the hit to venom DPS. Refresh for 4s. Stone adds 6% armor shred per hit for 4s, capped at 30%. +28% direct damage against Stone-marked enemies with active armor reduction, +14% against other Stone-marked enemies. Existing venom pool is not multiplied.
- **Corroded Ward** · Single target. Slow 20% for 1.5s. Shred 15% armor for 3s. Roll 25% to stun for 0.6s. Poison adds 12% venom DPS for 4s. Poisoned ground targets lose 20% armor and are slowed 30% for 2.5s.
- **Acid Boulder** · Single target. Roll 30% for a 2.3× critical hit. Poison adds 12% venom DPS for 4s. +30% direct damage against poisoned enemies below 50% HP, +15% against other poisoned enemies.

[Poison](#poison-towers) · [Stone](#stone-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Poison and Tech

**Neurotoxin** · Compendium p. 275

Adds 50% of the hit as venom, and it takes 15% more damage from everything for 3 s.

Venom 50%/s 4s / expose 15% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Gas Canister | Poison | Control | Main | 300 | 156 | 1s | 7 | 156 |
| Nerve Gas Cannon | Poison | Damage | Specialist | 340 | 204 | 1s | 7 | 204 |
| Tranquilizer Turret | Tech | Control | Specialist | 300 | 213 | 1.6s | 9 | 133.1 |
| Venom Dart Launcher | Tech | Damage | Main | 340 | 342 | 1.6s | 9 | 213.8 |

- **Gas Canister** · 1.4 cell splash at 45%. Slow 35% for 2.5s. Add 15% of the hit to venom DPS for 4s. Tech adds 4 armor penetration. Setup gives both builders +15% for 2.5s.
- **Nerve Gas Cannon** · 1.4 cell splash at 45%. Add 45% of the hit to venom DPS. Refresh for 4s. Tech adds 4 armor penetration. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Tranquilizer Turret** · Pierces 2 cells behind at 60%. Every third shot roots up to three ground creeps within 1 cell for 1s. Poison adds 12% venom DPS for 4s. Setup gives both builders +15% for 2.5s.
- **Venom Dart Launcher** · Pierces 2 cells behind at 60%. Ignore 8 armor. Hit the furthest advanced creep for +40%. Poison adds 12% venom DPS for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Poison](#poison-towers) · [Tech](#tech-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Poison and Water

**Blackwater** · Compendium p. 276

Up to 5 creeps within 2 tiles take 50% of the hit as venom and carry the Poison mark.

Venom 50%/s 4s 2 cells / mark Poison 3s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Sewage Marsh | Poison | Control | Specialist | 300 | 140 | 1s | 7 | 140 |
| Acid Rain | Poison | Damage | Main | 340 | 226 | 1s | 7 | 226 |
| Swamp | Water | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Caustic Torrent | Water | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |

- **Sewage Marsh** · 1.4 cell splash at 45%. Slow 35% for 2.5s. Add 15% of the hit to venom DPS for 4s. Water adds 3s puddle on the ground target. Wet ground targets release a toxic mire slowing the target and up to three nearby ground enemies by 40% for 2.5s.
- **Acid Rain** · 1.4 cell splash at 45%. Add 45% of the hit to venom DPS. Refresh for 4s. Water adds 3s puddle on the ground target. +30% direct damage against wet poisoned targets, +15% against wet targets not yet poisoned.
- **Swamp** · 2 bounces, 2.5 cells, 70% per hop. Slow 30% for 2s. Roll 20% for a one-cell push. Poison adds 12% venom DPS for 4s. Poisoned ground targets leave a contaminated-themed puddle for 3.5s, normal puddle slow and Water support apply.
- **Caustic Torrent** · 2 bounces, 2.5 cells, 70% per hop. Roll 25% for a 2.5× critical hit. Poison adds 12% venom DPS for 4s. +25% direct damage against poisoned enemies.

[Poison](#poison-towers) · [Water](#water-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Poison and Wind

**Miasma** · Compendium p. 277

Shares venom with up to five nearby creeps within 2.5 cells. Each gains a Poison mark that can set up Ignite.

Each affected neighbor receives 24% of the stored venom rate at rank 0, for 4s.

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Miasma Screen | Poison | Control | Specialist | 300 | 140 | 1s | 7 | 140 |
| Toxic Gust | Poison | Damage | Main | 340 | 226 | 1s | 7 | 226 |
| Spore Cloud | Wind | Control | Main | 300 | 164 | 1s | 5.5 | 164 |
| Venom Jet | Wind | Damage | Specialist | 340 | 214 | 1s | 5.5 | 214 |

- **Miasma Screen** · 1.4 cell splash at 45%. Slow 35% for 2.5s. Add 15% of the hit to venom DPS for 4s. Wind adds 10% slow for 1.5s and +25% vs air. Wind-affected enemies receive 12% exposure for 2s.
- **Toxic Gust** · 1.4 cell splash at 45%. Add 45% of the hit to venom DPS. Refresh for 4s. Wind adds 10% slow for 1.5s and +25% vs air. +25% direct damage against Wind-affected targets, existing venom is unchanged.
- **Spore Cloud** · Pierces 2 cells behind at 60%. Slow 25% for 2s. Roll 25% to shove the mark back one cell. Poison adds 12% venom DPS for 4s. Poisoned targets release a spore gust slowing the target and up to four neighbors, including air, by 40% for 2s.
- **Venom Jet** · Pierces 2 cells behind at 60%. Deal +80% damage to fliers. Poison adds 12% venom DPS for 4s. +30% direct damage against poisoned air units, +15% against poisoned ground units.

[Poison](#poison-towers) · [Wind](#wind-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Poison and Wood

**Toxic Flora** · Compendium p. 278

The target and up to 2 creeps within 1.5 tiles take 70% of the hit as stacking venom.

Venom 70%/s 4s 1.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Rotwood Bog Ward | Poison | Control | Specialist | 300 | 140 | 1s | 7 | 140 |
| Rotwood Bog | Poison | Damage | Main | 340 | 226 | 1s | 7 | 226 |
| Toxic Briar | Wood | Control | Main | 300 | 172 | 1.1s | 5 | 156.4 |
| Toxic Briar Assault | Wood | Damage | Specialist | 340 | 224 | 1.1s | 5 | 203.6 |

- **Rotwood Bog Ward** · 1.4 cell splash at 45%. Slow 35% for 2.5s. Add 15% of the hit to venom DPS for 4s. Wood adds 10% damage each second for 4s. Setup gives both builders +15% for 2.5s.
- **Rotwood Bog** · 1.4 cell splash at 45%. Add 45% of the hit to venom DPS. Refresh for 4s. Wood adds 10% damage each second for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Toxic Briar** · 1.5 cell splash at 55%. Slow 20% for 1.5s. Every third hit roots the mark for 1.2s. Poison adds 12% venom DPS for 4s. Setup gives both builders +15% for 2.5s.
- **Toxic Briar Assault** · 1.5 cell splash at 55%. Plant a seed that deals 30% of hit damage per second for 4s. Poison adds 12% venom DPS for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Poison](#poison-towers) · [Wood](#wood-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

---

## Sports pairings in alphabetical order

[All pairings](#pairing-index) · [Timers and roles](#how-a-pairing-fires) · [Sports towers](#sports-towers) · [All guides](#rimewall-guides)

This group contains entries whose first name is Sports. For partners earlier in the alphabet, use the [full index](#pairing-index). Either builder can trigger a reaction. Marks last 3s and the reaction cooldown is 1s on each target.

[Stone](#sports-and-stone) · [Tech](#sports-and-tech) · [Water](#sports-and-water) · [Wind](#sports-and-wind) · [Wood](#sports-and-wood)

### Sports and Stone

**Hardball** · Compendium p. 279

1.8× the hit as bonus damage, and 25% of its armor cracks for 3 s.

Burst ×1.8 / shred 25% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Curling Sheet | Sports | Control | Main | 300 | 144 | 0.9s | 5.5 | 160 |
| Shot Put Slam | Sports | Damage | Specialist | 340 | 188 | 0.9s | 5.5 | 208.9 |
| Curling Stone Block | Stone | Control | Specialist | 300 | 198 | 1s | 4.5 | 198 |
| Shot Put | Stone | Damage | Main | 340 | 319 | 1s | 4.5 | 319 |

- **Curling Sheet** · 2 bounces, 2.5 cells, 70% per hop. Roll 30% for a one-cell kick. A three-hit strike stuns for 0.4s. Stone adds 6% armor shred per hit for 4s, capped at 30%. Setup gives both builders +15% for 2.5s.
- **Shot Put Slam** · 2 bounces, 2.5 cells, 70% per hop. Consecutive hits add 6%, capped at +60%. Grace is 0.6s beyond the interval. Stone adds 6% armor shred per hit for 4s, capped at 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Curling Stone Block** · Single target. Slow 20% for 1.5s. Shred 15% armor for 3s. Roll 25% to stun for 0.6s. Sports adds +3% per streak hit, up to 30%. Setup gives both builders +15% for 2.5s.
- **Shot Put** · Single target. Roll 30% for a 2.3× critical hit. Sports adds +3% per streak hit, up to 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Sports](#sports-towers) · [Stone](#stone-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Sports and Tech

**Instant Replay** · Compendium p. 280

The full hit lands a second time, and it takes 15% more damage for 3 s.

Burst ×1 / expose 15% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tennis Ball Machine | Sports | Control | Main | 300 | 144 | 0.9s | 5.5 | 160 |
| Serve Machine Barrage | Sports | Damage | Specialist | 340 | 188 | 0.9s | 5.5 | 208.9 |
| Pitching Net | Tech | Control | Specialist | 300 | 213 | 1.6s | 9 | 133.1 |
| Pitching Cannon | Tech | Damage | Main | 340 | 342 | 1.6s | 9 | 213.8 |

- **Tennis Ball Machine** · 2 bounces, 2.5 cells, 70% per hop. Roll 30% for a one-cell kick. A three-hit strike stuns for 0.4s. Tech adds 4 armor penetration. Setup gives both builders +15% for 2.5s.
- **Serve Machine Barrage** · 2 bounces, 2.5 cells, 70% per hop. Consecutive hits add 6%, capped at +60%. Grace is 0.6s beyond the interval. Tech adds 4 armor penetration. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Pitching Net** · Pierces 2 cells behind at 60%. Every third shot roots up to three ground creeps within 1 cell for 1s. Sports adds +3% per streak hit, up to 30%. Setup gives both builders +15% for 2.5s.
- **Pitching Cannon** · Pierces 2 cells behind at 60%. Ignore 8 armor. Hit the furthest advanced creep for +40%. Sports adds +3% per streak hit, up to 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Sports](#sports-towers) · [Tech](#tech-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Sports and Water

**Splash Zone** · Compendium p. 281

Up to 5 creeps within 2 tiles take 50% of the hit, and all of them are slowed 30%.

Splash 50% 2 cells / slow 30% 2s 2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Aquatic Goalkeeper | Sports | Control | Specialist | 300 | 130 | 0.9s | 5.5 | 144.4 |
| Water Polo | Sports | Damage | Main | 320 | 210 | 1.1s | 5.5 | 190.9 |
| Wave Pool | Water | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Riptide Striker | Water | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |

- **Aquatic Goalkeeper** · 2 bounces, 2.5 cells, 70% per hop. Roll 30% for a one-cell kick. A three-hit strike stuns for 0.4s. Water adds 3s puddle on the ground target. Pushes wet ground enemies back 0.75 cells, excluding bosses.
- **Water Polo** · The ball hits its mark, then bounces to up to 3 more creeps within 2.5 cells for 75% each. Every creep it touches is soaked (slowed 25% for 1.5s) and marked with Water too, and one standing in a puddle takes +50%. Each pass deals +15% direct damage to a target already wet before the hit, in addition to the original puddle bonus.
- **Wave Pool** · 2 bounces, 2.5 cells, 70% per hop. Slow 30% for 2s. Roll 20% for a one-cell push. Sports adds +3% per streak hit, up to 30%. Sports-marked ground targets leave puddles for 3s.
- **Riptide Striker** · 2 bounces, 2.5 cells, 70% per hop. Roll 25% for a 2.5× critical hit. Sports adds +3% per streak hit, up to 30%. +25% direct damage against wet Sports-marked targets, +12.5% against other Sports-marked targets.

[Sports](#sports-towers) · [Water](#water-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Sports and Wind

**Curveball** · Compendium p. 282

The attack curves into 3 more creeps within 2.5 tiles for 70%, and the mark is blown 0.8 tiles back.

Chain 70% 2.5 cells / push 0.8 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Windup Pitch | Sports | Control | Specialist | 300 | 130 | 0.9s | 5.5 | 144.4 |
| Curveball Ace | Sports | Damage | Main | 340 | 209 | 0.9s | 5.5 | 232.2 |
| Kite Field | Wind | Control | Main | 300 | 164 | 1s | 5.5 | 164 |
| Hurricane Kick | Wind | Damage | Specialist | 340 | 214 | 1s | 5.5 | 214 |

- **Windup Pitch** · 2 bounces, 2.5 cells, 70% per hop. Roll 30% for a one-cell kick. A three-hit strike stuns for 0.4s. Wind adds 10% slow for 1.5s and +25% vs air. Setup gives both builders +15% for 2.5s.
- **Curveball Ace** · 2 bounces, 2.5 cells, 70% per hop. Consecutive hits add 6%, capped at +60%. Grace is 0.6s beyond the interval. Wind adds 10% slow for 1.5s and +25% vs air. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Kite Field** · Pierces 2 cells behind at 60%. Slow 25% for 2s. Roll 25% to shove the mark back one cell. Sports adds +3% per streak hit, up to 30%. Setup gives both builders +15% for 2.5s.
- **Hurricane Kick** · Pierces 2 cells behind at 60%. Deal +80% damage to fliers. Sports adds +3% per streak hit, up to 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Sports](#sports-towers) · [Wind](#wind-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Sports and Wood

**Batting Practice** · Compendium p. 283

1.5× the hit as bonus damage, and the mark is knocked 1 tile back.

Burst ×1.5 / push 1 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Fairway Grove Ward | Sports | Control | Specialist | 300 | 130 | 0.9s | 5.5 | 144.4 |
| Fairway Grove | Sports | Damage | Main | 340 | 209 | 0.9s | 5.5 | 232.2 |
| Batting Cage | Wood | Control | Main | 300 | 172 | 1.1s | 5 | 156.4 |
| Batting Cage Assault | Wood | Damage | Specialist | 340 | 224 | 1.1s | 5 | 203.6 |

- **Fairway Grove Ward** · 2 bounces, 2.5 cells, 70% per hop. Roll 30% for a one-cell kick. A three-hit strike stuns for 0.4s. Wood adds 10% damage each second for 4s. Setup gives both builders +15% for 2.5s.
- **Fairway Grove** · 2 bounces, 2.5 cells, 70% per hop. Consecutive hits add 6%, capped at +60%. Grace is 0.6s beyond the interval. Wood adds 10% damage each second for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Batting Cage** · 1.5 cell splash at 55%. Slow 20% for 1.5s. Every third hit roots the mark for 1.2s. Sports adds +3% per streak hit, up to 30%. Setup gives both builders +15% for 2.5s.
- **Batting Cage Assault** · 1.5 cell splash at 55%. Plant a seed that deals 30% of hit damage per second for 4s. Sports adds +3% per streak hit, up to 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Sports](#sports-towers) · [Wood](#wood-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

---

## Stone pairings in alphabetical order

[All pairings](#pairing-index) · [Timers and roles](#how-a-pairing-fires) · [Stone towers](#stone-towers) · [All guides](#rimewall-guides)

This group contains entries whose first name is Stone. For partners earlier in the alphabet, use the [full index](#pairing-index). Either builder can trigger a reaction. Marks last 3s and the reaction cooldown is 1s on each target.

[Tech](#stone-and-tech) · [Water](#stone-and-water) · [Wind](#stone-and-wind) · [Wood](#stone-and-wood)

### Stone and Tech

**Weak Point** · Compendium p. 284

2× the hit as bonus damage.

Either builder can prime. Bonus damage uses the triggering hit and applicable effect power.

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hydraulic Press Trap | Stone | Control | Specialist | 300 | 198 | 1s | 4.5 | 198 |
| Wrecking Ball | Stone | Damage | Main | 340 | 319 | 1s | 4.5 | 319 |
| Pneumatic Clamp | Tech | Control | Main | 300 | 236 | 1.6s | 9 | 147.5 |
| Rivet Gun Battery | Tech | Damage | Specialist | 340 | 308 | 1.6s | 9 | 192.5 |

- **Hydraulic Press Trap** · Single target. Slow 20% for 1.5s. Shred 15% armor for 3s. Roll 25% to stun for 0.6s. Tech adds 4 armor penetration. Setup gives both builders +15% for 2.5s.
- **Wrecking Ball** · Single target. Roll 30% for a 2.3× critical hit. Tech adds 4 armor penetration. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Pneumatic Clamp** · Pierces 2 cells behind at 60%. Every third shot roots up to three ground creeps within 1 cell for 1s. Stone adds 6% armor shred per hit for 4s, capped at 30%. Setup gives both builders +15% for 2.5s.
- **Rivet Gun Battery** · Pierces 2 cells behind at 60%. Ignore 8 armor. Hit the furthest advanced creep for +40%. Stone adds 6% armor shred per hit for 4s, capped at 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Stone](#stone-towers) · [Tech](#tech-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Stone and Water

**Erosion** · Compendium p. 285

The full hit as bonus damage, and 30% of its armor washes off for 4 s.

Burst ×1 / shred 30% 4s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hydraulic Fault | Stone | Control | Specialist | 300 | 198 | 1s | 4.5 | 198 |
| Riverstone Sling | Stone | Damage | Main | 340 | 319 | 1s | 4.5 | 319 |
| Rapids | Water | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Waterjet Chisel | Water | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |

- **Hydraulic Fault** · Single target. Slow 20% for 1.5s. Shred 15% armor for 3s. Roll 25% to stun for 0.6s. Water adds 3s puddle on the ground target. Wet ground targets lose 20% armor and are slowed 35% for 2.5s.
- **Riverstone Sling** · Single target. Roll 30% for a 2.3× critical hit. Water adds 3s puddle on the ground target. +30% direct damage against wet enemies with at least 5 armor, +15% against other wet enemies.
- **Rapids** · 2 bounces, 2.5 cells, 70% per hop. Slow 30% for 2s. Roll 20% for a one-cell push. Stone adds 6% armor shred per hit for 4s, capped at 30%. Stone-marked ground targets leave a normal Water puddle for 3.5s.
- **Waterjet Chisel** · 2 bounces, 2.5 cells, 70% per hop. Roll 25% for a 2.5× critical hit. Stone adds 6% armor shred per hit for 4s, capped at 30%. +30% direct damage against Stone-marked enemies that are wet, +15% against other Stone-marked enemies.

[Stone](#stone-towers) · [Water](#water-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Stone and Wind

**Shrapnel** · Compendium p. 286

3 more creeps within 2.5 tiles take the full hit.

Chain 100% 2.5 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Erosion Ward | Stone | Control | Specialist | 300 | 198 | 1s | 4.5 | 198 |
| Gravel Cyclone | Stone | Damage | Main | 340 | 319 | 1s | 4.5 | 319 |
| Sandstorm | Wind | Control | Main | 300 | 164 | 1s | 5.5 | 164 |
| Grit Razor | Wind | Damage | Specialist | 340 | 214 | 1s | 5.5 | 214 |

- **Erosion Ward** · Single target. Slow 20% for 1.5s. Shred 15% armor for 3s. Roll 25% to stun for 0.6s. Wind adds 10% slow for 1.5s and +25% vs air. Wind-affected ground targets lose 18% armor and are slowed 35% for 2.5s.
- **Gravel Cyclone** · Single target. Roll 30% for a 2.3× critical hit. Wind adds 10% slow for 1.5s and +25% vs air. +30% direct damage against Wind-affected enemies with active armor reduction, +15% against other Wind-affected enemies.
- **Sandstorm** · Pierces 2 cells behind at 60%. Slow 25% for 2s. Roll 25% to shove the mark back one cell. Stone adds 6% armor shred per hit for 4s, capped at 30%. Stone-marked ground targets start a fault line extending 3 cells behind the target along the shot direction, slowing the target and up to 4 ground enemies on the line by 40% for 2s.
- **Grit Razor** · Pierces 2 cells behind at 60%. Deal +80% damage to fliers. Stone adds 6% armor shred per hit for 4s, capped at 30%. +30% direct damage against Stone-marked enemies that are flying, +15% against other Stone-marked enemies.

[Stone](#stone-towers) · [Wind](#wind-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Stone and Wood

**Petrified Wood** · Compendium p. 287

1.8× the hit as bonus damage, and it is slowed 30% for 2 s.

Burst ×1.8 / slow 30% 2s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Petrified Oak Ward | Stone | Control | Specialist | 300 | 198 | 1s | 4.5 | 198 |
| Petrified Oak | Stone | Damage | Main | 340 | 319 | 1s | 4.5 | 319 |
| Mossy Cairn | Wood | Control | Main | 300 | 172 | 1.1s | 5 | 156.4 |
| Mossy Cairn Assault | Wood | Damage | Specialist | 340 | 224 | 1.1s | 5 | 203.6 |

- **Petrified Oak Ward** · Single target. Slow 20% for 1.5s. Shred 15% armor for 3s. Roll 25% to stun for 0.6s. Wood adds 10% damage each second for 4s. Setup gives both builders +15% for 2.5s.
- **Petrified Oak** · Single target. Roll 30% for a 2.3× critical hit. Wood adds 10% damage each second for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Mossy Cairn** · 1.5 cell splash at 55%. Slow 20% for 1.5s. Every third hit roots the mark for 1.2s. Stone adds 6% armor shred per hit for 4s, capped at 30%. Setup gives both builders +15% for 2.5s.
- **Mossy Cairn Assault** · 1.5 cell splash at 55%. Plant a seed that deals 30% of hit damage per second for 4s. Stone adds 6% armor shred per hit for 4s, capped at 30%. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Stone](#stone-towers) · [Wood](#wood-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

---

## Tech pairings in alphabetical order

[All pairings](#pairing-index) · [Timers and roles](#how-a-pairing-fires) · [Tech towers](#tech-towers) · [All guides](#rimewall-guides)

This group contains entries whose first name is Tech. For partners earlier in the alphabet, use the [full index](#pairing-index). Either builder can trigger a reaction. Marks last 3s and the reaction cooldown is 1s on each target.

[Water](#tech-and-water) · [Wind](#tech-and-wind) · [Wood](#tech-and-wood)

### Tech and Water

**Short Circuit** · Compendium p. 288

The target is stunned 0.5 s and takes 15% more damage from everything for 3 s.

Stun 0.5s / expose 15% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hydraulic Clamp | Tech | Control | Specialist | 300 | 213 | 1.6s | 9 | 133.1 |
| Torpedo Bay | Tech | Damage | Main | 340 | 342 | 1.6s | 9 | 213.8 |
| Water Cannon | Water | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Hydraulic Cutter | Water | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |

- **Hydraulic Clamp** · Pierces 2 cells behind at 60%. Every third shot roots up to three ground creeps within 1 cell for 1s. Water adds 3s puddle on the ground target. Wet ground enemies are held for 0.6s, subject to immunity.
- **Torpedo Bay** · Pierces 2 cells behind at 60%. Ignore 8 armor. Hit the furthest advanced creep for +40%. Water adds 3s puddle on the ground target. +30% direct damage to wet targets with at least 5 armor.
- **Water Cannon** · 2 bounces, 2.5 cells, 70% per hop. Slow 30% for 2s. Roll 20% for a one-cell push. Tech adds 4 armor penetration. Tech-marked ground targets leave a puddle for 3.5s.
- **Hydraulic Cutter** · 2 bounces, 2.5 cells, 70% per hop. Roll 25% for a 2.5× critical hit. Tech adds 4 armor penetration. +28% direct damage to Tech-marked targets with at least 5 armor, +14% otherwise if marked.

[Tech](#tech-towers) · [Water](#water-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Tech and Wind

**Slipstream** · Compendium p. 289

The full hit as bonus damage, and it is blown 1.2 tiles back along its route.

Burst ×1 / push 1.2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Airbrake Grid | Tech | Control | Specialist | 300 | 213 | 1.6s | 9 | 133.1 |
| Jet Cannon | Tech | Damage | Main | 340 | 342 | 1.6s | 9 | 213.8 |
| Turbine Fan | Wind | Control | Main | 300 | 164 | 1s | 5.5 | 164 |
| Jetstream Rail | Wind | Damage | Specialist | 340 | 214 | 1s | 5.5 | 214 |

- **Airbrake Grid** · Pierces 2 cells behind at 60%. Every third shot roots up to three ground creeps within 1 cell for 1s. Wind adds 10% slow for 1.5s and +25% vs air. Wind-affected targets trigger an airbrake burst slowing the target and up to three nearby enemies including air by 35% for 2s.
- **Jet Cannon** · Pierces 2 cells behind at 60%. Ignore 8 armor. Hit the furthest advanced creep for +40%. Wind adds 10% slow for 1.5s and +25% vs air. +25% direct damage against Wind-affected enemies.
- **Turbine Fan** · Pierces 2 cells behind at 60%. Slow 25% for 2s. Roll 25% to shove the mark back one cell. Tech adds 4 armor penetration. Tech-marked ground and air enemies are held for 0.45s, subject to immunity.
- **Jetstream Rail** · Pierces 2 cells behind at 60%. Deal +80% damage to fliers. Tech adds 4 armor penetration. +30% direct damage to Tech-marked air units, +15% to marked ground units.

[Tech](#tech-towers) · [Wind](#wind-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Tech and Wood

**Sawmill** · Compendium p. 290

1.3× the hit as bonus damage, and 20% of its armor is stripped for 3 s.

Burst ×1.3 / shred 20% 3s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Chainsaw Rig Ward | Tech | Control | Specialist | 300 | 213 | 1.6s | 9 | 133.1 |
| Chainsaw Rig | Tech | Damage | Main | 340 | 342 | 1.6s | 9 | 213.8 |
| Lumber Mill | Wood | Control | Main | 300 | 172 | 1.1s | 5 | 156.4 |
| Lumber Mill Assault | Wood | Damage | Specialist | 340 | 224 | 1.1s | 5 | 203.6 |

- **Chainsaw Rig Ward** · Pierces 2 cells behind at 60%. Every third shot roots up to three ground creeps within 1 cell for 1s. Wood adds 10% damage each second for 4s. Setup gives both builders +15% for 2.5s.
- **Chainsaw Rig** · Pierces 2 cells behind at 60%. Ignore 8 armor. Hit the furthest advanced creep for +40%. Wood adds 10% damage each second for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Lumber Mill** · 1.5 cell splash at 55%. Slow 20% for 1.5s. Every third hit roots the mark for 1.2s. Tech adds 4 armor penetration. Setup gives both builders +15% for 2.5s.
- **Lumber Mill Assault** · 1.5 cell splash at 55%. Plant a seed that deals 30% of hit damage per second for 4s. Tech adds 4 armor penetration. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Tech](#tech-towers) · [Wood](#wood-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

---

## Water pairings in alphabetical order

[All pairings](#pairing-index) · [Timers and roles](#how-a-pairing-fires) · [Water towers](#water-towers) · [All guides](#rimewall-guides)

This group contains entries whose first name is Water. For partners earlier in the alphabet, use the [full index](#pairing-index). Either builder can trigger a reaction. Marks last 3s and the reaction cooldown is 1s on each target.

[Wind](#water-and-wind) · [Wood](#water-and-wood)

### Water and Wind

**Typhoon** · Compendium p. 291

Up to 4 creeps within 2 tiles take 80% of the hit, and it is thrown 1.2 tiles back down the lane.

Splash 80% 2 cells / push 1.2 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Monsoon | Water | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Storm Surge | Water | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |
| Cyclone Breakwater | Wind | Control | Specialist | 300 | 148 | 1s | 5.5 | 148 |
| Squall | Wind | Damage | Main | 340 | 238 | 1s | 5.5 | 238 |

- **Monsoon** · 2 bounces, 2.5 cells, 70% per hop. Slow 30% for 2s. Roll 20% for a one-cell push. Wind adds 10% slow for 1.5s and +25% vs air. Wind-affected ground targets create a 1.5-cell rain burst, slowing up to four nearby ground enemies plus the target by 35% for 2s.
- **Storm Surge** · 2 bounces, 2.5 cells, 70% per hop. Roll 25% for a 2.5× critical hit. Wind adds 10% slow for 1.5s and +25% vs air. +25% direct damage to wet and Wind-affected enemies.
- **Cyclone Breakwater** · Pierces 2 cells behind at 60%. Slow 25% for 2s. Roll 25% to shove the mark back one cell. Water adds 3s puddle on the ground target. Pushes wet ground enemies back 0.65 cells, excluding bosses.
- **Squall** · Pierces 2 cells behind at 60%. Deal +80% damage to fliers. Water adds 3s puddle on the ground target. +30% direct damage against wet flying enemies, +15% against wet ground enemies.

[Water](#water-towers) · [Wind](#wind-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

### Water and Wood

**Irrigation** · Compendium p. 292

1.2× the hit as bonus damage, and it is slowed 30% for 2 s.

Burst ×1.2 / slow 30% 2s

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Irrigation Sluice | Water | Control | Main | 300 | 160 | 1s | 5 | 160 |
| Irrigation Sluice Assault | Water | Damage | Specialist | 340 | 209 | 1s | 5 | 209 |
| Mangrove Ward | Wood | Control | Specialist | 300 | 154 | 1.1s | 5 | 140 |
| Mangrove | Wood | Damage | Main | 340 | 249 | 1.1s | 5 | 226.4 |

- **Irrigation Sluice** · 2 bounces, 2.5 cells, 70% per hop. Slow 30% for 2s. Roll 20% for a one-cell push. Wood adds 10% damage each second for 4s. Setup gives both builders +15% for 2.5s.
- **Irrigation Sluice Assault** · 2 bounces, 2.5 cells, 70% per hop. Roll 25% for a 2.5× critical hit. Wood adds 10% damage each second for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Mangrove Ward** · 1.5 cell splash at 55%. Slow 20% for 1.5s. Every third hit roots the mark for 1.2s. Water adds 3s puddle on the ground target. Setup gives both builders +15% for 2.5s.
- **Mangrove** · 1.5 cell splash at 55%. Plant a seed that deals 30% of hit damage per second for 4s. Water adds 3s puddle on the ground target. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Water](#water-towers) · [Wood](#wood-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)

---

## Wind pairings in alphabetical order

[All pairings](#pairing-index) · [Timers and roles](#how-a-pairing-fires) · [Wind towers](#wind-towers) · [All guides](#rimewall-guides)

This group contains entries whose first name is Wind. For partners earlier in the alphabet, use the [full index](#pairing-index). Either builder can trigger a reaction. Marks last 3s and the reaction cooldown is 1s on each target.

[Wood](#wind-and-wood)

### Wind and Wood

**Seed Dispersal** · Compendium p. 293

The target and up to 5 creeps within 3 tiles take 30% of the hit a second for 4 s.

Burn 30%/s 4s 3 cells

| Tower | Lead | Role | Type | Gold | Hit | Interval | Range | DPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Seed Gale | Wind | Control | Main | 300 | 164 | 1s | 5.5 | 164 |
| Seed Gale Assault | Wind | Damage | Specialist | 340 | 214 | 1s | 5.5 | 214 |
| Whistling Willow Ward | Wood | Control | Specialist | 300 | 154 | 1.1s | 5 | 140 |
| Whistling Willow | Wood | Damage | Main | 340 | 249 | 1.1s | 5 | 226.4 |

- **Seed Gale** · Pierces 2 cells behind at 60%. Slow 25% for 2s. Roll 25% to shove the mark back one cell. Wood adds 10% damage each second for 4s. Setup gives both builders +15% for 2.5s.
- **Seed Gale Assault** · Pierces 2 cells behind at 60%. Deal +80% damage to fliers. Wood adds 10% damage each second for 4s. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.
- **Whistling Willow Ward** · 1.5 cell splash at 55%. Slow 20% for 1.5s. Every third hit roots the mark for 1.2s. Wind adds 10% slow for 1.5s and +25% vs air. Setup gives both builders +15% for 2.5s.
- **Whistling Willow** · 1.5 cell splash at 55%. Plant a seed that deals 30% of hit damage per second for 4s. Wind adds 10% slow for 1.5s and +25% vs air. Gain +35% against controlled targets. Rally boosts nearby allies by 10%.

[Wind](#wind-towers) · [Wood](#wood-towers) · [Pair index](#pairing-index) · [Timers and roles](#how-a-pairing-fires)
