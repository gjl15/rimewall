## 2026-12-04 — Water rework

- Ground-specialist Water towers hit air at 50% range; Mist restores full range for 3s. Mist grants the marking player's towers +10 percentage points crit chance, or +20 for Water.
- Whirlpool floods 12 surrounding cells; Water towers standing in puddles gain +1 range and +10% attack rate. Geyser and Tsunami leave 3-second puddle trails.
- Geyser now attacks a straight line with sequential eruption visuals. Tidal pushes 1 cell at 15%; Tsunami costs 350g, deals 150 damage, has 7 range and 2.2s interval, and pushes 2.5 cells at 40%. Pushes share a 3s per-creep cooldown.
- Rainfall: 12 damage, 0.3s interval, shared +0.5% damage per previous hit (cap +50%); 50 hits ground a flier for 4s (25 with Mist), 10s between grounding procs. No new cross-element reactions.

# Rimewall test build — changelog

Newest changes appear first. Dates use America/Los_Angeles time.

## December 25, 2026 — Ice against ember (Claude)

- **Orange now means "press this next"**: Play, Start match, Resume and Rematch. Blue is left for Ice and for whatever is selected.
- **Each element's guide wears its own colour.** They were all blue.
- **The ground is cold blue stone on your side**, with frost against the rock, and warm plum with cooling ember seams on the rival's. Creatures and towers stand out from it about as well as before.
- Element colours are deeper, to match the towers. Electricity is lemon, so it no longer looks like gold.
- The App Store pictures show a real maze: 327 towers, one connected wall, about 260 steps to walk instead of 62.

## December 25, 2026 — See what you are hitting (Claude)

- **Bursts and shots are drawn behind the creatures**, so a hit lights a creature's outline instead of covering it. In four test fights the light used to cover about 70% of each creature; now it is about a third.
- Smoke from reactions is thin, takes the reaction's colour and drifts outward. It used to stack into a pale cloud on top of the wave.
- Many hits on one spot no longer add up to solid white, and the hit flash fires at most three times a second.
- A chain of the same reaction prints its name once. Damage numbers show the newest two per spot. Damage itself is unchanged.

## December 25, 2026 — Creatures that walk (Claude)

- **Every creature moves its own way.** Legs step in turn, dragons and hornets beat their wings, robes glide with a trailing hem, wheels roll. They were still pictures that hopped.
- **They face where they are going**, and turn when the path turns.
- **One health bar, over the head.** There were two, and one lay across the face. A creature at full health shows no bar, except bosses and shielded ones.
- Knock-ups now lift the creature and slams flatten it. With the painted art, neither had been moving it.
- Crowds of more than 150 go back to one piece per creature, to keep the frame rate up. Reduced motion still holds everything still.

## December 25, 2026 — Sculpted towers and the tower strip (Claude)

- **New tower art** for Ice, Fire, Earth, Poison, Electricity and Beam, and the Bulwark for every element. All 37 are modelled in 3D. Fire used to vanish into the ground and Earth was line icons. A line's last tower now covers 2.3x to 3.5x the area of its first. Turning off *New art* in Settings still switches back to the classic look.
- **The tower strip.** On a phone held upright, your towers sit above the bottom bar during a match. Tap one, tap the board. It was three taps and a menu over your maze.
- **Drag a wall.** Drag a tower up onto the board, rest for a moment, then keep going to lay a line. Lift without resting to place one. Hold a tower for its stats.
- With two elements, the first key on the strip switches between them.
- A tower's own card shows its picture.

## December 23, 2026 — Relaxed is where a first match is won (Claude)

- **Relaxed** used to end in a loss after a good game. In simulated matches a sensible player (60 maxed towers, one maze) kept nearly every life for 12 minutes, then lost them to waves 23–28 in overtime, while the rival coasted behind 200 cheap towers. Now, on Relaxed only: waves on your side have 65% health, there is no overtime, the rival earns half (it was 85%) and stops at 70 towers, and **if your wall still stands when the clock runs out, you win**. Standard, Hard and Brutal are unchanged.
- **The first match waits for you.** While the tutorial asks for your first tower, the clock stands still. Creeps used to walk in while a new player was still reading.
- App build: a new player starts on Relaxed and moves to Standard after the first win. Settings has *Replay tutorial* and *Erase my progress*. A notice says when three wins open the advanced tools.
- Home screen art: the Siege Drake behind the name. New icon.
- Names: Tesla Lamp is now **Coil Lamp**, Topaz Tesla is **Topaz Coil**.

## December 21, 2026 — Earth Quakes fire together

- Allied Quakes on each riverbank share a cooldown. A newly built or upgraded Quake joins the next volley. Only towers with a ground target in range fire and earn an attack credit.
- Put two Quakes opposite each other across a lane to place their head-on stun at the midpoint. A third or fourth tower the same distance from that point can join the burst.
- The shared interval is total volley damage divided by the sum of the firing towers’ individual damage per second. Inspect shows the shared rate. Wave speed, damage per wave, crossing bonuses, stun times and river boundaries are unchanged.

## December 20, 2026 — Fixes from Abdy's compendium review (Claude)

Abdy's compendium had these right and the game had them wrong. Each was checked against the code first.

- **Rupture Core and Tornado now earn rank hits.** Neither one credited a hit, so both ranked only when you paid. Now each earns one rank hit per attack, the same as Thunder and Gravity pulses, splash shots and the Earth, Wood and Metal towers. For Rupture Core that is each pulse that reaches a creep. For Tornado it is each funnel, on the first creep it hits. Over 10s against stationary creeps, Rupture Core went from 0 to 7 hits and Tornado from 0 to 2. Tornado's cycle is about 5.2s.
- **Tornado's damage per second was shown about 4× too high.** The cards divided 587 by the 1.2s cooldown and showed 489. The cooldown only starts when the funnel ends. A full cycle is the 2s charge, then 2s across open ground (longer through a Wind Tunnel), then the cooldown, and each creep is hit at most once per funnel. The cards now show **113** at rank 0, with a note on how the cycle runs. That figure comes from `TORNADO_CHARGE_SECONDS`, `TORNADO_OPEN_SECONDS` and the cooldown. Measured over 60s against one creep: 117.
- **Blossom, Canopy, Worldtree and the Forge show what they really deal.** The three Wood towers never deal their listed hit. They throw 8, 24 or 16 leaves, each worth 8% of the hit, and 10% of the leaves crit for double. Their damage per second is now **44 / 169 / 146** (it was 62.5 / 80 / 104). Measured: 47 / 170 / 148. Worldtree's root pulses are extra and need linked Rootbinders. A Forge alloy shot is 1.4× the hit, so the card shows **280**, with a note that it fires at 0.4× (80 dps) when its store is short. The leaf and Forge multipliers live in one place now (`trio.tuning`), and the guide's `GUIDE_TRIO` reads them from there. These figures appear on the guide's tower cards, the build card, the tower info sheet and the inspector (`attackShape`, `dpsNote`). The rival-tower readouts now use the same figure.
- **Gravity:** a pulse hits the lead creep plus up to 7 more, 8 creeps in all. It used to say "up to 8 more".
- **Ice:** freeze immunity lasts 3.5s from the moment the creep freezes, which is 2.3s after it thaws. It used to say 3.5s "after thaw".
- **Water, Rainfall:** the 10s before a flier can be grounded again starts when it lands, so it is 6s after it takes off. It used to say the 10s came after the 4s on the ground.
- **Water against air:** ground-specialist Water towers reach fliers at **75%** of their range, which is what the code has always done. The tower info sheet, the attack-profile line, the build-card flag, the next-tier line and the tray stat line all said 50%. They now read `WATER.airReach`. *Correction to the December 4 entry, which said 50% range: it was always 75%.*
- **Rally:** the range is 2.2 cells, not 2. Synergy cards, Learn and the old What's New line now read `SYN.rallyR`.
- **Petrifier:** it does not force a crit. A creep under 35% health drops to 11 HP (`TRAIT.petrifyHp`) before the shot's own damage lands, so the hit finishes it. That hit can crit only on the normal Stone roll. The tower description, the special text and the Stone guide all say this now.
- Unity spec re-exported. `TRAIT.petrifyHp` and `WATER.airReach` are new, and the Petrifier, Rainfall and 341 synergy descriptions changed. No balance numbers changed.

## December 19, 2026 — Light and Dark become Twilight (Claude)

- Gene decided to merge Light and Dark. They were the two weakest of the 20 elements and the only ones with two towers each (everything else has 6–8). On the line-in-rotation Survival test (every element buys its whole line round and round on one maze, towers split over both lanes, 40 waves) they lost 139 and 143 lives by wave 20 at 1,500g, against a middle of about 63.
- **Twilight ◐** (apricot `#ffb56f`, the open hue between Fire and Earth on the normalised element palette; builder: Lamplighter). Every tower is a **Dawn** tower (gold shots, ×1.4 against a creep above half health) or a **Dusk** tower (violet shots, ×1.4 against a creep at or below half health). Splash, spears and meteors check each creep they reach, so a Dusk splash hits the wounded half of a pack harder.
- Six towers:

  | Tower | Half | Cost | Damage | Every | Range | Does |
  |---|---|---|---|---|---|---|
  | Dawn Spark | Dawn | 10g | 10 | 0.8s | 5.5 | single shot |
  | Dusk Thorn | Dusk | 40g | 44 | 0.9s | 5.5 | single shot |
  | Sun Lance | Dawn | 100g | 140 | 1.15s | 6 | thrown spear (`spearthrow`), 45% through the line behind |
  | Grave Bell | Dusk | 200g | 380 | 1.2s | 5 | splash, 50% within 1.8 cells |
  | Daystar Lantern | Dawn | 285g | 680 | 1.6s | 6.5 | meteor, 60% within 2.5 cells |
  | Equinox | both | 350g | 480 | 1.05s | 6.8 | new special `equinox` |

- **Equinox** is the capstone and uses both halves: each shot is a Dawn shot at a healthy mark and a Dusk shot at a wounded one (its projectile is gold or violet to match), so it always gets the ×1.4. Every hit leaves **Gloam** for 4s (a GLOAM label shows the first time): every Twilight tower deals +20% to that creep. The rule lives in `TWILIGHT`, `twilightPhase`, `twilightMult` and `twilightGloam`, using `simTime` and `applyDamage`; no new randomness.
- Balance, same test (lives lost by wave 20 / over 40 waves):

  | | 1,500g | 6,000g |
  |---|---|---|
  | Light (before) | 139 / 359 | 71 / 283 |
  | Dark (before) | 143 / 363 | 75 / 287 |
  | **Twilight** | **62 / 282** | **8 / 193** |
  | Fire | 64 / 284 | 8 / 192 |
  | Stone | 68 / 285 | 8 / 182 |

- Light keeps its id, so its race index, its 18 reactions and its synergy tier codes are unchanged; Twilight reacts with every other element in play and leads and partners synergy towers as Light did (its Light-led synergy towers fire as Dawn). Sun Lance moved from rung 1 to rung 2.
- **Dark is retired, not deleted.** It keeps its place in `races` (a race's index is on the multiplayer wire and inside every synergy tier code), marked `retired:true, mergedInto:'light', tierMap:[1, 3]`. `elementInPlay()` is false for it, so it is out of the race picker, the lobby, the chart, the guides, Learn, reactions, synergy, random picks, allies, the rival and the element of the day (`PLAY_RACES`). Its 19 reactions, its synergy kit and its 12 pair signatures are gone.
- Migration: a lobby message or roster seat that names Dark (`mpLiveRaces`), a snapshot or teammate row with Dark's index (`liveTowerAt`) and a match log game played as Dark (`liveMatch`, its rungs moved to Dusk Thorn and Grave Bell) all read as Twilight. A Light game logged before today has its Sun Lance moved to rung 2. The profile never stored an element, so it needs nothing.
- Counts: 19 elements in play (20 entries in `races`), **171 reactions** (was 190), **684 synergy towers** (was 760), 308 pair signatures (was 320). Tests, `tools/harness/allreact.js` (which also now opens a guide to count reactions, since they moved out of the chart), the Unity spec, its README and `unity/TASKS.md` follow.
- Element guide, Learn row, chart, build cards ("Dawn · +40% over ½ health"), What's New and shot sounds (Dusk towers use Dark's old voice) updated. Two new emblems: Daystar Lantern and Equinox.

## December 19, 2026 — Element guide (Claude)

- Gene tried Metal and "had no idea what was going on". Every element now has a guide, opened by tapping its row or its button in the Elements chart. It shows in the same window, with a Back button to the chart.
- Each guide has five parts. **Overview**: what the element is for, its real armour multipliers and which towers can't hit fliers. **How it works**: the element's rules step by step, with numbers. **Getting started**: three or four tips. **Towers**: every tower in the line, plus the Bulwark Stake, with cost, the cost of upgrading into it, damage, attack interval, damage per second, range, targets and what its special does. **Reactions and synergy**: all of its reactions, the four synergy towers each pair unlocks, and rules that involve other elements, such as Rainfall and Sandstorm grounding fliers.
- Metal, Wood, Earth and Stone are covered in depth:
  - **Metal**: fragments, Lodestone pulls, bleed per cell walked (and why roots and stuns stop it), the shared store, the six Forge alloys and which two towers unlock each, platinum echoes, gilding and fatigue.
  - **Wood**: grove links, nutrient sources, the 50 × r × (r + 1) rank thresholds and Flourish.
  - **Earth**: Seismic Wave bands, the 45° Fissure rule for quakes and major quakes, Quicksand stages, Sandstorm grounding, vents and Quake fronts.
  - **Stone**: compression, Structural Collapse and the Monolith pincer.
- Numbers come from the live tables, so the guides follow balance changes. Earth, Wood and Metal keep their tuning inside Abdy's module, so the guide repeats those numbers in one table (`GUIDE_TRIO`), which needs updating when that module changes.
- In a match: "How <Element> works" is in the tower inspector, on the build menu's hold card and at the top of Learn. A solo match pauses while the guide is open and resumes when it closes.
- Inspecting a Metal, Wood or Earth tower now says what its numbers mean:
  - Metal shows the shared metal store by name.
  - The Forge shows which alloy it is firing, whether it has the metal for it, every unlocked alloy with the stock of each ingredient, and, for each locked alloy, which tower it still needs touching the Forge.
  - Wood shows whether the tower is connected to the grove, its growth rank and the nutrients needed for the next rank.
  - Earth Fissures count your cracks and Fissures against the three needed for a quake.
- Elements the store build leaves out stay hidden: guides, reactions and tips only name elements in play.
- Checked at 390×844: no text under 11px, every button at least 44px tall, and no sideways scrolling. Every element's guide lists every tower in its line, and the HUD contract stays clean.

## December 19, 2026 — Stone balance pass (Claude)

- Stone measured 15th of 20 elements on a small budget and 16th on a large one (same Survival maze, every element buying its whole line, towers split over both lanes). It hit fine up close; it lost on reach, a slow cheap start and a weak 350g Petrifier.
- Every Stone tower reaches farther: Pebble 5.1, Boulder Maw 5.3, Monolith 5.4, Runestone Seer 5.3, Titan Maul and Petrifier 5.6.
- Pebble 18 damage every 0.95s (was 14 / 1.07s). Boulder Maw 70 every 0.95s (was 52 / 1.1s). Monolith 210 (was 170). Runestone Seer 380 (was 350). Titan Maul 440 (was 420). Petrifier 520 every 1.9s (was 450 / 3s).
- Same test after: mid-table at both budgets, next to Fire, Sports, Water and Wind. Crush, compression and crits are unchanged.

## December 19, 2026 — Shoved creeps no longer cross cliffs (Claude)

- Gene saw creeps get over the cliffs and attack towers inside his maze. Every shove that sends a creep back or forward (Gravity, warp bolts, synergy towers such as Buzzer, reactions that push) slid it in a straight line toward a checkpoint flag, straight over cliffs and through towers. A creep sealed inside a maze has no route out, so it was hard-blocked and broke towers.
- A shove now walks the creep's real route, so it can only land on ground it could have walked to. Tested across a dense maze: the old shove landed creeps on a cliff, a tower or a sealed pocket 449 times in 672, the new one 0 times. Fixed in the live game too.

## December 19, 2026 — Earth, Wood and Metal from Abdy's Bulwark 65 (Claude)

Earth, Wood and Metal now play as Abdy designed and built them in his own fork ("Bulwark 65", branch
`test/sites-shared-arena-20`, Bulwark 58–65), ported from his code rather than re-derived. This **replaces
the earlier PDF-based version** of December 18 (below): its fragments, wounds, growth ranks, cracks,
sand and Sandstorm grounding are gone, so nothing fires twice. Stone is unchanged. Credit for the design,
the numbers and the art is Abdy's; the port fits his `trio` module to this engine.

- **Lineups, in his slot order** (slot i is tier i, so every tower is buildable from the menu and tiering
  up walks his order for the price difference):
  - Earth 6: Seismic Wave, Fissure, Quicksand, Sandstorm, Seismic Eruption, Quake.
  - Wood 7: Thorn Tree, Rootbinder, Seedspitter, Vineweaver, Blossom, Canopy, Worldtree.
  - Metal 7: Iron Needle, Silver Mirror, Gold Gilder, Lodestone, Platinum Crucible, Forge, Metalstorm.
- **Earth.** Seismic Wave hits a 13-cell diamond at 150/100/50%, shoves and stuns at walls, and deals 3× to
  a landed flier. Fissures crack along the shot; three separate axes crossing in one cell (each pair at
  least 45° apart) make an EARTHQUAKE, four a MAJOR QUAKE, with aftershocks along the cracks. Quicksand
  slows 15/30/50%, traps at 3s, liquefies in a quake and holds landed fliers down. Sandstorm erodes air and
  ground in 9 cells and lands a flier on its 15th hit for 3 path cells. Seismic Eruption vents along
  cracks and echoes twice. Quake sends fronts to the river: crossings add damage and control, and three or
  four fronts meeting make a SEISMIC CONVERGENCE. The paid Fault Line / Tremor overlay is off for Earth.
- **Wood.** Wood towers joined by an edge or a corner to a Worldtree share one growth rank (+5% damage a
  rank; rank r starts at 50 × r × (r + 1) nutrients) from root territory kills, roots, seeds, vines and
  Worldtree production. Rootbinder holds 3s and ruptures (or breaks on 10% outside damage), Seedspitter
  seeds spread once, Vineweaver ties four mobs to the slowest pace and shares 10% of each direct hit,
  Blossom pollinates, Canopy throws 24 leaves, and Flourish comes every 20s. Inspect shows the grove.
- **Metal.** Hits lodge Fe, Ag, Au and Pt. A Lodestone pulls them out into a per-player store and leaves a
  bleed paid per cell the mob actually walks (none while it stands still), then fires the metal back. A
  Forge beside two material towers picks one of six alloys in Inspect (Barbed Ricochet, Gilded Shrapnel,
  Catalytic Extraction, Electrum, Catalytic Reflection, Noble Catalyst) and spends one of each per shot.
  Gilding adds up to +15% damage taken and +15% bounty, paid once.
- **Water's Rainfall reaches 9 cells** (was 7), with Sandstorm. Its damage, stacks and grounding are unchanged.
- Metal and Wood take full damage against every armour class for now (Abdy's testing setting).
- Abdy's tower emblems, the seismic outlines, Quake fronts clipped at the bank, the shared Sandstorm dust
  and the seven distinct Wood attacks are his art. Race colours and symbols are this build's.
- Engine fit: seats are this build's per-player keys, randomness is the seeded match rng, an attack earns
  one rank hit, the primary target of a Wood or Metal attack (and Earth's own hits) carries the element
  mark so all 190 reactions still fire, and a Forge's chosen alloy travels to a teammate's copy.
- Checks: `node test/trio.test.cjs` (Abdy's scenarios and his reference rules, run in the real page),
  every reaction both ways, the two-phone team board, a 5-minute simulated stretch with all 20 towers.

## December 18, 2026 — Abdy's builder designs, part 3: Metal and Wood (Claude)

Two new builders from Abdy's sheets, appended after Sports so no existing race, synergy or multiplayer code
moves. Both are unlocked in this test build. Metal is rose-gold and rends heavy armour (weak into
unarmored); Wood is green and thorns light armour (weak into fortified).

**Metal — fragments and bleeding.** Every Metal hit embeds a fragment in its target (up to 10; each new one
keeps them all for another 8s), shown as slivers round the creep.

- **Iron Needle** (10g): a cheap spike that embeds a fragment every hit.
- **Silver Mirror** (40g): each shot glances off its mark into up to 2 more creeps within 2.2 cells, for 70%
  and then 49%, never the same creep twice. Every creep it touches takes a fragment.
- **Gold Gilder** (100g): gilds its mark for 4s. A gilded creep takes 12% more from every tower (it does not
  stack) and pays 25% more bounty if it dies gilded.
- **Lodestone** (200g): a pulse over its reach, ground and air. It strikes the creep furthest along, then rips
  every fragment out of every creep in reach: 12% of its damage per fragment, and the hole becomes a **wound**
  that bleeds 3% of its damage per fragment for every cell the creep *walks*, for 6 cells. A creep that is
  rooted, stunned or frozen does not bleed. A stronger wound replaces a weaker one; they never stack.
- **Metalstorm** (350g): its mark and every creep within 1.8 cells (60%), each left with a fragment.
- **Forge** (170g sidegrade): a weak shot of its own, but every Metal tower of yours within 2 cells embeds 2
  fragments a hit and deals 15% more.

**Wood — roots, seeds and a growing forest.**

- **Thorn Tree** (10g): a ring of thorns around itself, ground and air: full damage within 1 cell, 70%
  within 2, 50% at the edge.
- **Rootbinder** (40g): roots a ground creep for 1.5s and squeezes it for 60% of the hit a second while it is
  held; when it breaks free it ruptures for 50%. Then 3s before it can be rooted again. Bosses are slowed 40%
  instead. It picks creeps it can actually root.
- **Seedspitter** (100g): plants a seed (3 at most in one creep) that grows: 10% of the hit a second, then
  15%, then 25%. At 6s, or if its host dies, it scatters a seed into each of the 2 nearest creeps. Those deal
  half and never spread again, so a pack cannot chain forever.
- **Vineweaver** (200g): ties its mark to up to 3 creeps within 2 cells for 5s. They all walk at the slowest
  one's pace, and 10% of any direct hit on one lands on each of the others. Shared damage is never shared
  again, and damage over time never is. The vines are drawn between them.
- **Worldtree** (350g): crushes its mark and every ground creep within 1.5 cells (60%). It is the **Heart of
  the Forest**: while you own one, every creep your Wood towers kill feeds 1 nutrient (3 if it died rooted or
  seeded). Growth rank r needs 25×r×(r+1) nutrients (50 for rank 1, 10,500 for rank 20) and is +5% on every
  Wood tower you own, to +100%. Sell every Worldtree and the rank waits, dormant, until you build another; it
  resets each match. "GROWTH n" floats over your Worldtrees on a rank-up and the tower panel shows the count.
- **Canopy** (170g sidegrade): throws a leaf at up to 6 different creeps in reach, fliers included, each with
  a 10% chance to crit for 2×. Wood's answer to air.

**Reactions.** 37 new ones, so every pair of the 20 elements still reacts: Metal with each of the others
(Embrittlement, Superheated Shrapnel, Oxidation, Conductive Relay, Shrapnel Tunnel, Magnetic Pull, Reflection,
Entropy, Critical Laceration, Fabrication, Composite Shot, Kinetic Transfer, Beam Redirection and more), Wood
with each (Wildfire, Frostwood, Irrigation, Seed Dispersal, Conductive Roots, Fertile Soil, Petrified Wood,
Toxic Flora, Dense Forest, Photosynthesis, Decomposition, Amber and more), and **Ironwood** for the two of them.
190 reactions in all; the Elements chart lists them.

**Synergy.** Both lead and lend like every other element: 760 synergy towers now, each pair with its own name
(Blast Furnace, Magnet Core, Ironwood Grove, Mangrove, Lightning Oak…). Metal lends gilding (+12% taken for
2s); Wood lends a seed.

- Not taken: the full alloy system (fragments of different metals with their own effects), Blossom, and the
  rule that nutrients only flow to Wood towers connected to a Worldtree (here every Wood tower you own grows).
  The Lodestone's pulse also strikes its lead creep for full damage, so it is never a 200g tower that does
  nothing on a board without fragments. Balance is first numbers, untested in a full match.

## December 18, 2026 — Abdy's builder designs, part 2: seismic Earth (Claude)

From Abdy's Earth redesign sheet ("the most unique mechanics in the game"). Same costs, damage and reach
as before; the towers now do geology, and the plant names that overlapped Wood are gone.

- **Seismic Wave** (was Verdant Spring): its pulse slows what it hits 20% for 1s.
- **Fissure** (was Rootwarden): every hit cracks the ground for 6s along the line of the shot.
- **EARTHQUAKE.** Where a crack crosses a live crack from a *different* Earth tower at 35° or more, the
  junction quakes: 1.5× the bigger tower's hit to every ground creep within 1.6 cells, a 0.6s hold, and an
  aftershock at half strength 0.7s later. Both cracks are spent and aftershocks never crack, so nothing
  chains. Towers on opposite sides of a lane shooting the same creep make crossing cracks on their own.
- **Quicksand** (was Worldheart Coffer): leaves sinking sand for 4s; ground creeps in it slow 15%,
  deepening to 45%. A quake inside sand **LIQUEFIES**: a 1.2s hold instead of 0.6s.
- **Seismic Eruption** (was Earth's Soul): every hit erupts along open cracks within 2.2 cells for half
  damage to anything on them.
- **Quake** (was Worldheart): splits the ground both ways at every impact, so any other Earth crack through
  it quakes.
- **Sandstorm** (was Bramble Speck): fliers first, drags one down to walk 3 cells of the path, where the
  seismic towers can reach it; on the ground it slows everything around its mark 35% for 2s.
- The **Fault** style now also makes any Earth tower crack the ground. Bosses are never held, as before.
- Not taken: pushing creeps into towers to stun them (in a maze that is every push) and the "guaranteed"
  knock-up from colliding waves. The sprites are still the old ones (renamed towers keep their art);
  seismic art is a follow-up.

## December 18, 2026 — Abdy's builder designs, part 1: Stone (Claude)

Gene: "take the best of Abdy's new elements, and plug them blending into the proper flow of the game
and other elements / creeps". From Abdy's Stone design workshop:

- **Compression.** Every Stone hit packs the creep: a 0–100 meter shown as a grey band closing around it
  from below. From 30 the whole Stone wall hits it 10% harder, from 60 20%. Heavy and fortified creeps and
  bosses pack 25% faster; a creep left alone for 2.5 s loosens at 12 a second.
- **Structural Collapse.** At 100 (the band turns white) the next crit, Boulder Maw, Monolith or Titan Maul
  hit collapses it: +50% on that hit, 30% of it to every creep within a cell, and 70 of the meter spent.
  Pebbles build the meter fastest per gold; the heavy rungs cash it.
- **Monolith pincer** (Abdy's sketch, X | X across a one-cell lane): two Monoliths two cells apart in a
  straight line with open floor between them each hit 40% harder. A Monolith wave also packs everything
  it breaks over, at half rate.
- **Names.** Cairn is now **Pebble** (Abdy's call) and Quakebreaker is **Titan Maul**, so the name no longer
  collides with Earth's quakes.
- Not taken: Megalith and the Rune of Fortification (towers have no health in Rimewall, so durability has
  nothing to act on), and the full nine-tower roster.

## December 12, 2026 — Fixes from the app-readiness audit (Claude)

Gene: "Fix the top issues from the Fable audit". The audit (a separate review run on the build before
the Learn fix) scored First-run 3, UI 4, Feel 5, Balance 3, Scope 3, Performance 5. Fixed here, the ones
that are bugs or plain UX; the design calls it raised (economy, scope, tower balance) are listed at the end
for Gene and Abdy.

- **First match.** `soloRules` defaulted on and `applySoloRules()` replaced the chosen mode and rival with
  Classic + Brutal, and the Coach returned early in modes without waves. Solo rules are now opt-in and
  remembered (`profile.soloRules`); the lobby subtitle says "Solo rules: sends only · Brutal rival" when
  they are on; the Coach runs in every solo mode (Classic skips the wave step) and names the real SENDS
  button; its card sits under the top bar instead of over the build panel. This reverses the earlier
  "Solo rules on by default" decision.
- **Game menu.** ☰ opened Settings (no Leave or Restart) and Restart/Back measured 0×0 on a phone. It now
  opens `#game-menu`: Resume, How to play, Elements chart, Settings, Restart, Leave (48px buttons); a solo
  match pauses while it is open. A paused match shows a PAUSED pill with a resume button.
- **Store build.** The block at the end of the script forced every element unlocked and the dev class on
  whatever `SITE_DEV_BUILD` said. With the flag off the page is now `body.store`: elements follow the
  unlock ladder, and the test pill, dev buttons, diagnostics, map builder, build hub and the five-tap dev
  reveal are gone. The test site keeps the flag on and is unchanged.
- **Leaked markup.** The Buy-lumber button set `textContent` to a string holding the lumber SVG (raw
  `<svg…` on screen), and two send `title` attributes contained the SVG, whose quotes ended the attribute
  and leaked `per cycle">` into the send list. `attrText()` turns icons into words for attributes. A DOM
  scan of every panel and sheet finds no leaked markup.
- **Readability.** An 11px floor for everything read in the Build, Sends and Upgrades panels, the nav
  labels and the log (the board's own map labels scale with the camera and are left); top-bar buttons
  44×44. HUD contract still clean. Upgrades labels in words: "Ice power 2 · +8% damage", "Power max",
  "Level all · 3 towers", "Buy max · 4 lumber", "Shrine 2 · to level 3 · 1 lumber", "2nd element";
  "Lifeforce" → "Lives"; the license toast no longer points at a "TOOLS" that does not exist.
- **One menu on a phone.** Tapping your Shrine opened the old command sheet under the finger, and the same
  gesture could buy a send. It now opens the bottom bar's Sends panel.
- **Toasts** queue one at a time (2.8s each, repeats dropped, newest 3 kept), under the top bar in a match.
- **Summary.** "Change element" → "⌂ Home"; the lives-kept bonus only counts for a victory (a wave-0,
  zero-kill defeat scored 3,900; now 0).
- **Performance.** Sends ignored the 280-creep cap waves respect (2,340 live creeps seen). Past
  `SEND_LIVE_CAP` = 360 live on a half, sends queue (`sendQueue`, drained each tick in purchase order), so
  nothing bought is lost. `GFX` times itself and switches off for the session, with a toast, above a 6ms
  average (3ms measured in a normal match under software GL; it trips under heavy load there). The HUD
  measured 1ms per render in a normal match, so it was left alone.
- Checked: first match honours the chosen mode and rival with the Coach on; Classic gets a 4-step Coach;
  the menu pauses, resumes and leaves; the pill resumes; five toasts show one; the store build unlocks 13
  of 18, has no dev class, pill or dev buttons; live creeps hold at 360 with the rest queued; regression
  suite as listed in the commit.

**Left for Gene and Abdy to decide (from the audit):**
- *Economy*: sends return 20–25% a cycle, incomes reach 21k–146k by minute 10, Relaxed/Standard rivals
  fall to Miner spam in 2.5–5 minutes while Brutal never lost; suggested an income curve or cap and a
  match clock or sudden death so a match lasts 10–15 minutes.
- *Scope for 1.0*: 864 lobby combinations, 18 elements, 153 reactions, 306 synergy towers; suggested
  launching with fewer modes and about six complete elements (Dark, Light, Chaos and Gem have 2–3 towers
  each and are unlocked by default).
- *Tower balance*: spamming the 10g tower outlasted upgrading for most elements; Water dies to wave-5
  fliers; some capstones are weaker than the rung below; Ice/Fire synergy towers reached about twice the
  wave of either element's capstone.

## December 12, 2026 — Learn, the Elements chart and the lumber icon (Claude)

Gene: "Does the chart and changelog reflect all of these things and all properties of the elements and
synergy and towers and creeps etc also fix the learn section now".

- **Broken lumber icon.** An earlier replace turned the lumber emoji into `' + LUMBER_ICON + '`, which is
  string concatenation in a quoted string but literal text inside a template literal: the command sheet
  header read `" + LUMBER_ICON + " ×2`, and the Buy-lumber and Shrine buttons, the Sends panel, the build
  rail and a ward message showed the same. Found all ten with a small lexer (only LUMBER_ICON was
  affected; root and arena builds were clean) and replaced each with `${LUMBER_ICON}`.
- **Learn** (`learnContent`) had fallen behind: one 11,493 px scroll, no element traits, reactions,
  synergy towers or creep types, a Chaos tip describing Crystal, a fixed "500g" lumber price, raw special
  ids, 9-10 px type, and it jumped back to the top whenever gold changed (the sheet rebuilds on every
  gold step). Now eleven folding sections (Basics open): Basics, Elements (trait, description, strong and
  weak), Every tower (per element, with `buildCardAbility` instead of the id), Reactions (all 153 per
  element), Synergy towers (rules, each partner's touch, and all 306 per lead element with their touch),
  Creep types (`LEARN_ROLES`), Armour by wave, Every wave, Every send (attackers flagged), Imbuings, Rules
  of thumb (Crystal & Chaos, Dark & Light, Water puddles, Sports streak, attackers, the effect switches;
  live lumber price). Open sections and scroll survive a rebuild. 1,333 px folded; 870 entries open; 11 px
  minimum; nothing overflows at 390 px. The command sheet's economy row wraps instead of running 271 px
  off the screen.
- **Elements chart**: each reaction card lists the pair's control (◆) and damage (★) synergy towers
  (`chartSynergyLine`); the legend now says Crystal & Chaos hit every armour fully and Water, Gem, Dark
  and Light hit every armour ×1.
- **What's new** gains two entries: this one, and the app-readiness changes players can notice (solo
  pause when backgrounded, saves carried to the new storage names, native haptics).

## December 12, 2026 — The iOS app project (Claude)

Gene: "Can we make it an iOS app?" Yes: `ios-app/` wraps the single-file game in Capacitor 9 (a native
WKWebView shell, Swift Package Manager, no CocoaPods). Setup and the remaining store checklist are in
`ios-app/README.md`.

- `build-www.js` builds the bundle from `test/` (or the root with `SRC=..`): copies the game and its
  sprite sheets and icons, vendors mqtt 5.17.0 and supabase-js 2.120.0, downloads the Google Fonts into
  `www/fonts`, and turns `SITE_DEV_BUILD` off for the store build.
- `ios/` is the generated Xcode project: portrait only, export-compliance flag set, a 1024 icon (upscaled
  from icon-512; needs a real master) and a dark splash. `../codemagic.yaml` builds it on a rented Mac and
  uploads to TestFlight when a tag `ios-v*` is pushed.
- In the game, harmless on the web: `IN_APP` loads the online-play libraries from the bundle first (CDN
  copies are now version-pinned); `haptic()` uses the native Haptics plugin (the 7 `navigator.vibrate`
  calls did nothing on any iPhone); a solo match pauses itself when the app is backgrounded; uncaught
  errors and rejected promises are recorded in the telemetry log.
- Checked in Chromium posing as the app: no network request at all, bundled fonts and libraries load,
  haptics reach the plugin, the match pauses on backgrounding, a crash is recorded. Not yet compiled or
  run on an iPhone: that needs a Mac or the first Codemagic build.

## December 12, 2026 — A WebGL glow and smoke layer (Claude)

Gene, after a 3D demolition demo: "why can't we do that in terms of the graphics?" Photoreal 3D is a
different engine and would not read at a 21 px board cell, but the things that give that demo weight
carry over. `GFX` is a hand-written WebGL 1 layer (no library) on a third canvas over `fx-canvas`:

- **Bloom.** Each frame the effects canvas is drawn into a quarter-size copy, thresholded (bright and
  saturated pixels weigh most), blurred in two GPU passes and laid back over the board premultiplied, so
  shots, impacts, reactions and creep rings glow like light.
- **Smoke and debris.** Soft value-noise puffs and hard rubble chunks with gravity and a bounce: dust on
  big blasts (`impact` with `big`), tinted puffs on reactions, rubble on boss-sized deaths, and on a tower
  being broken 24 puffs and 18 chunks in its element's colour. Hooked in `pushFx` (every effect source in
  one place) and the tower-destroyed path. Capped at 700 particles.
- **Shake.** A short decaying shake for heavy blasts and a broken tower on your own half.
- **Switches.** Settings → "Glow & smoke (WebGL)" (`profile.gfxOff`); off automatically without WebGL,
  with particles off, or on context loss; Reduce motion keeps the glow and drops the shake.
- Measured: 1.8 ms a frame for the whole layer under SwiftShader (software GL in the sandbox, so an upper
  bound; a phone GPU does this work in a fraction of that). modesmoke, hudc, allreact unchanged.

## December 12, 2026 — No two synergy towers alike (Claude)

The review found 16 pairs of synergy towers that were the same machine with different names: Ice and
Water lent their partners the identical 15% slow, so every element's Ice tower and Water tower matched,
and Stone, Ninja and Gem all lent a crit-like chance while Crystal and Chaos both lent armour-through
damage. Each element now lends a touch that behaves differently (`SYN_KIT[el].minor`):

- **Water** leaves a puddle under its mark for 3s (Water's own puddles: ground creeps wade 25% slower,
  a Water tower standing in one reaches further).
- **Stone** cracks 6% more of the creep's armour with every hit, up to 30%, for 4s.
- **Ninja** marks for death: every 3rd hit on the same creep deals +50%.
- **Gem** pays 2 extra gold for every kill (yours, on your own board).
- **Crystal** refracts: its mark takes 10% more from every tower for 2s.
- Ice, Fire, Earth, Tech, Poison, Electricity, Gravity, Beam, Wind, Chaos, Dark, Light and Sports keep
  theirs, which were already distinct.

Checked: no two partner touches are equal and no two of the 306 towers share lead, role, touch and
numbers; puddles, cracks and bounty measured live; all 306 still pass (damage, control, both marks, no
errors). The catalog lists each element's touch.

## December 12, 2026 — IP scrub for the store build (Claude)

From the independent review: the build still shipped a third-party asset and the old working title.

- **Removed the embedded reference route map** (a 256×256 PNG, 170 KB of base64) from `test/index.html`,
  root `index.html` and `arena/index.html`. It looked like a minimap of the map this project began as,
  which the house rule forbids. It was only drawn in debug mode and the drawpad; both now show no
  backdrop. It remains in git history; removing it from history would take a force-push.
- **Renamed the `wmw-*` storage keys and room channels** to `rimewall-*` (profile, telemetry, map sketch,
  collaboration tasks, multiplayer config, BroadcastChannel, MQTT topic, Supabase channel, download file
  names). Old saves are copied to the new keys the first time the new build runs (checked: a profile with
  42 wins survives a reload). Test builds before and after this change cannot join each other's rooms.

## December 12, 2026 — Towers no longer self-destruct in a busy maze (Claude)

Gene: "In the last game, it seems like when building too many towers or mazing into my teammates base
the towers start to self destruct".

They were not self-destructing: hard-blocked creeps were breaking them (`updateCreep`, "destroyed by a
hard-blocked …"). A creep is hard-blocked when it has no path to its next flag, and three things put
creeps there without the lane ever being sealed:

- **Crowd jostling pushed creeps into tower cells.** `spreadCreep` refused terrain but not towers, so a
  wave packed into a dense maze shoved walkers into towers; boxed in by the corner rule, they attacked.
  This is why it scaled with the number of towers. Now a walker is never shoved into a tower's cell.
- **A tower could go down on the cell a creep was stepping into.** The build check compared
  `floor(x), floor(y)`; a creep halfway across an edge counted only for its centre's cell.
  `creepOverlapsCell` now refuses any ground creep within 0.8 of the cell centre (the player's build, the
  quick and precision paths, and a teammate's synced tower).
- **A tower could close a pocket around creeps already in the maze.** The seal check only asked about the
  route from the spawns. `towerTrapsCreep` refuses a tower that leaves a creep able to reach its next flag
  without it and unable with it (player builds, AI allies, synced teammate towers, which wait for the next
  sync). Toast: "That would trap a …".
- **Fallback:** a creep with no path first tries `creepUnstick`, a step to the nearest open neighbouring
  cell (up to two out if it is inside a tower's cell) that still leads to its flag. Only a creep truly
  sealed into a pocket attacks, which keeps the designed behaviour for a sealed lane (`sealtest`: the wall
  is still broken open) and for attacker sends.
- **Teammate towers' hit points:** a synced tower whose tier changed was set to `4 + tier` HP, a sliver of
  `towerMaxHp`; it now keeps its real maximum and its damage ratio.
- Measured: building a maze in order with creeps on it destroyed 3 towers in 4 minutes (skirmish) before;
  0 after in skirmish, survival and classic, 0 in a 6-minute double-density stress run, and 0 on either
  board in a two-client team match with the host mazing across the guest's zone. `sealtest`,
  `blockbuild`, `wallvsends`, `teamboard`, `modesmoke`, `hudc`, `watertest` all as before.

## December 12, 2026 — Synergy towers: two for every pair of elements (Claude)

Gene: "create 2 towers for every builder/race/element combo ... one tower resembles water more, and one
tower that represents electricity more ... group these towers together as synergy towers ... think
critically about each builder ... whether it is more control-focused like slows, stuns, knockup/down
and more damage-focused." Same-element supers (water + water) are set aside, as asked.

- **306 towers**, built from data (`SYN_KIT`, `buildSynergy`) and named by hand (`SYN_NAMES`); the full
  list, with what each does, is `test/synergy-towers.md`.
- **Roles from each element's identity.** `SYN_CONTROL_SCORE` ranks the 18 from Gravity (0.95) to Ninja
  (0.05). In every pair the higher scorer leads the CONTROL tower and the other leads the DAMAGE tower, so
  each pair offers one of each, and every element has both a control and a damage voice
  (`SYN_KIT[el].control` / `.damage`): Ice slows and freezes / punishes the slowed, Fire smokes and blinds /
  burns, Earth roots / shreds, Tech roots three / pierces armour and snipes, Crystal exposes / true damage,
  Poison slows with venom / heavy venom, Stone petrifies / crits, Electricity arcs and stuns / full arcs
  and overcharge, Gravity slams and shoves / crushes by current HP, Beam slows a line / ramps, Ninja
  hamstrings / crits and executes, Wind slows and blows back / anti-air, Water soaks and washes back /
  bounces and crits, Chaos confuses / true damage, Gem slows and stuns / doubles, Dark dreads the wounded
  / finishes them, Light dazzles the fresh / opens on them, Sports kicks and strikes / hot streak.
- **Lead shapes**: splash (Ice, Fire, Earth, Poison, Chaos), chain (Crystal, Electricity), pierce line
  (Tech, Beam, Wind, Light), bounce (Water, Sports, as real hops), pulse around the tower (Gravity,
  Ninja), single (Stone, Gem, Dark). Damage is budgeted per shape and range: control ~200 dps at 300g,
  damage ~330 at 340g on one target.
- **The synergy part**: every hit marks both elements (`elementHit` for the lead, a mark for the
  partner), CONTROL towers apply SETUP (+15% from your towers of either element, 2.5s), DAMAGE towers
  FOLLOW THROUGH (+35% on a controlled creep) and RALLY (+10% to your towers of either element within 2
  cells, cached per board change), and each borrows its partner's `minor` signature.
- **Self-reactions are rate-limited**: a tower setting off its own pair reaction from its own partner
  mark can do so once every 2.5s (`SYN.selfRxCd`). Without it an area tower reacted on every creep it
  touched every shot and measured ~5× its budget (Sinkhole dealt 20,884 in a 4s test; now 5,486).
- **Plumbing**: tier codes `100 + partner index` (`towerDefRaw`/`towerDef`), so no TOWERS index moved;
  listed by `buildableListFor` only while the partner is held, before the Bulwark Stake; never reached by a
  tier-up or the AI; built like a top rung for HP. Own fire path (`updateSynergyTower`) and resolver
  (`resolveSynergyShot`, `synergyStrike`).
- **Art**: the lead's own rung art (control and damage use different rungs) under a crest: a broken
  ring and an orbiting bead in the partner's colour, a blue diamond for control or an amber star for
  damage. Shots fly in the lead's look with the partner's accent and land with the partner's impact.
  Cards carry a SYNERGY tag and "◆ control · …" / "★ damage · …"; with one element a dashed card says a
  second unlocks one.
- **Water Polo** moved off the Sports ladder to be the Sports + Water damage tower; Wave Pool is its
  control partner.
- Checked: all 306 placed live against a pack: every one deals damage, every control tower controls,
  every one leaves both marks, no errors; gating (Water alone lists none; Water + Electricity lists Shock
  Tide and Electric Eel); allreact 153, watertest, modesmoke, hudc, econtest, teamboard, Sports tower
  numbers unchanged; render 4.7 ms a frame.

## December 9, 2026 — Water Polo, the first combo tower (Claude)

Gene: "Holy shit sports and water can unlock water polo".

- `Water Polo` is the last entry in `TOWERS.sports` with `combo:true, needs:'water'`: 320g, 210 dmg, 1.1s,
  range 5.5, special `waterpolo`. Buildable only while you hold Water too (`comboLocked`, applied to the
  build lists, `buildAt` and the hotkeys); it never comes from a tier-up and the AI's tier ceiling stops
  below it. Without Water a dashed, locked card at the end of the Sports line says what it needs.
- The ball passes to the nearest untouched creep within 2.5 cells, up to 3 times at 75% each, as real
  bounce projectiles you can watch skip. Every creep touched is soaked (25% slow, 1.5s) and marked with
  Water, so a Water Polo tower primes Splash Zone on its own and every Water reaction for the next
  element. +50% on a creep standing in a Water puddle.
- Art: a pool court with lane ropes, a floating goal and a yellow-and-navy ball riding the swell; the shot
  is a lob, then skips with splash rings. Its own sound.
- Checked: hidden and unbuildable with Sports alone, listed with Sports + Water, Slam Dunker does not
  tier into it; live, 21 passes in 8s, 6 creeps soaked, SPLASH ZONE fired from the tower alone.
  allreact, modesmoke, watertest, hudc, buildmenu all clean.

## December 9, 2026 — Sports builder and element sounds (Claude)

Gene: "Can we also add sound effects related to the elements? Can we also do a sports race that has
basketballs with Michael Jordan shooting meteors baseballs throwing bullets bowling balls rolling down the
lanes tennis rackets hitting splash etc". The basketball tower is an original "Slam Dunker": no real
athlete's name or likeness in a commercial game.

- **Sports** (`sports`, appended last so MP race indexes hold), six rungs, each built on a mechanic the
  game already trusts: Tennis Ace 10g (small splash), Fastball Pitcher 50g (machine gun), Striker 120g
  (`sportskick`: 30% to push a ground creep one cell back, Water's push and its 3s cooldown), Bowling
  Alley 200g (the spear throw along the ground, ground only; 3+ struck is a STRIKE, all stunned 0.5s),
  Golf Pro 260g (`golfcrit`: range 9, 25% crit 2.5×), Slam Dunker 380g (meteor, 2.5-cell 60% splash).
  Strong against medium armour, weak against fortified.
- **Hot streak**: hits no more than the tower's cooldown + 0.6s apart stack +4% damage to +40%
  (`SPORTS`), with an ON FIRE label at the top.
- **Art**: every tower is a small court in its sport's surface and markings with its kit (racket, bat,
  goal, pins, flag, backboard), and fires its own ball (`drawSportsBall`, `drawSportsStructure`,
  `drawSportsShot`): a hopping tennis ball, a streaking fastball, a bending kick, a ball rolling a groove,
  a high drive with a dotted trail, a flaming basketball arc. New impacts: flying pins and a slam ring.
- **17 reactions**, Sports with every element (153 in all, `allreact.js` PASS in both orders).
- **Element sounds**: `SFX.shot` gives each of the 18 elements its own short synthesised voice when one of
  your towers fires (one per ball for Sports), throttled per voice and to about 12 a second overall; rays
  hum every 0.48s. Reactions chime; a strike clatters; a dunk thuds. Detected in the sim loop (a cooldown
  jump larger than a retry, or a new projectile), so every attack type is covered and an idle tower is
  silent: checked for all 18. New Settings toggle "Tower sounds".
- Checked: live test of all six towers (damage, STRIKE, CLEARED, crits, ON FIRE), build cards, watertest,
  modesmoke, hudc, teamboard, econtest; render 4.9 ms a frame.

## December 9, 2026 — What each tower does, on its build card (Claude)

Gene: "the effects of the tower, what it does that's special, should also show on that mini menu in
addition to the damage. Like splash, slow".

- A fourth line on every build card, in the element's colour: a few words for its special
  (`BUILD_ABILITY`, `buildCardAbility`): "splash", "frost slow → freeze", "chains to nearby", "pierces a
  line", "roots 1.6s · bosses first", "+40% under ½ health" and so on, for all 62 specials. Checked at
  320/360/390 px across all 17 elements: 110 cards, nothing clips, two lines at most.

## December 9, 2026 — Abdy's latest: Tornado, Chaos / Gem / Dark / Light, Survival rosters; 136 reactions (Claude)

Gene: "can u add in abdys latest changes quickly for a test run" and "make sure to add interactions for new
races as well that are creative and make sense".

- From Abdy's sites-test (17a41d7..e85f5f8, 2026-12-08): Wind's **Tornado** (`updateTornado`, charge 2 s,
  funnel down the nearest reachable lane or 2 s on open ground, 30% launch / grounds fliers 2 s); new
  builders **Chaos**, **Gem** (edge-touching gems share Ruby splash, Sapphire slow, Topaz double hit),
  **Dark** (+40% under half health) and **Light** (+40% over half); Abdy's icons for their towers;
  **Survival rosters** (recruits and sends come at your own half); the non-finite-damage guard and Wind
  crit fallback (his Mist + Wind NaN fix). Rainfall's grounding is now `groundFlyingMob`, shared with
  Tornado. Abdy retires Crystal on his branch; here Crystal stays (it is in the reactions).
- Already here in our own form, so not re-ported: direct Wind/Ninja/Tech placement, the Upgrades tab,
  one Select button, the 1/5/10/Max send quantity (our send multiplier). The Tornado funnel is not
  drawn on other phones in a room yet (our snapshot rows differ); its damage is.
- **58 new reactions** so every pair of the 17 elements reacts (136): Chaos goes through armour and
  warps space (Rift Frost, Hellfire, Singularity, Glitch, Paradox ...), Gem refracts and splits (Ice
  Diamond, Ruby Flare, Refraction, Brilliance, Pearl ...), Dark finishes and frightens (Death Chill,
  Soulfire, Plague, Assassinate, Black Tide ...), Light blinds and sears (Snowblind, Sunfire, Flashbang,
  Solar Lance, Halo ...), and among themselves Flawed Facet, Void, Eclipse, Bloodstone, Prismatic and
  Twilight. The Chaos pulse and the Tornado now mark like any other hit.
- Checked: allreact PASS at 17 elements / 136 pairs, a live Dark + Light pair fires TWILIGHT, every new
  tower deals damage in play, Tornado charges and flies, gem sharing works, Dark/Light +40% exact,
  Survival roster and sends land on your own half. Water cases, teamboard, rules, mode smoke, econtest
  and HUD contract pass.

## December 4, 2026 — Random rotating builders; 1 or 2 elements (Claude)

Gene: "Let's make [random tower mode]. Have it force everyone start with a random builder which changes
after 3 income cycles" and "a game mode 1 or 2 elements no lumber for that. Notes from me and Abdy".

- Abdy's Water rework (his f9aa79e, pushed here as f06ab7b) is checked: `tools/harness/watertest.js` now
  runs his eight new cases (half air range / full with Mist, 12-cell Whirlpool and puddle buff, Mist
  crit +20 Water / +10 others, Geyser and Tsunami trails, Rainfall stacks and grounding, push
  distances, trail reset). All pass.
- BUILDERS select (`builders-select`): `pick` or `rotate`. Rotate gives every player a random builder at
  the start (`applyBuildersRuleAtStart`) and a new one every 3 income payouts (`builderRotationTick`),
  computers too where this phone runs them (solo, or the host); a toast warns one cycle ahead.
- ELEMENTS select (`elements-select`): `std` (second element 2 lumber), `one` (no licence), `two`
  (licence free). In Random rotation the licence is off and `two` means two random builders.
- Both ride the room's lobby, roster and start packets (`rulesWire` / `applyRulesWire`) next to mode and
  lives, and show in the setup summary. Long setup selects no longer run off the card.
- Checked: 95 s of rotation went through four builders for you and the rival, towers of each stayed;
  3v3 computers rotate; one-element refuses a licence; two-elements licenses for 0 lumber; the wire
  round-trips. teamboard, allreact, Water cases, mode smoke, econtest and HUD contract pass.

## December 4, 2026 — Gold and basic stats on every build card (Claude)

Gene: "next to name of icon or tower is gold and basic stats listed?"

- Each build card: art, name, then gold (with a NO AIR / AIR ONLY tag), then "dps · range"
  (`buildCardStats`; Target Painter says "marks", a Bulwark "blocks hits"). Ranges of 10 or more are
  whole numbers. Checked at 320, 360, 390 and 430 px: no name or stats line clips (at 320 px the
  stats line may wrap). The hold still opens the full card.

## December 4, 2026 — Every tower its own shot, trail and impact (Claude)

Gene: "I think all towers should really operate like that" (each tower its own mark and attack, as
Abdy did for Wind).

- Measured first with `tools/harness/towershot.js`: inside an element every tower flew the same
  projectile and landed the same tinted ring.
- `TOWER_LOOK` gives each of 61 towers a shot, trail and hit (and `z`, compressed so a top rung's
  shot stays about a cell long); `drawLookShot`, `drawLookImpact`, `drawLookBeam`, `drawLookPulse`.
  Impacts carry `look:stats.name`. Beam towers get a ray each; Gravity's pulse towers a pulse each.
  Towers that already had their own attack (Ninja, Wind, Water, meteors, rockets, the machine gun,
  the bola) keep it and gain an impact; Target Painter keeps its laser. No two towers in an element
  share a look (checked in page). Stone and Earth rocks are outlined and shaded.
- Render cost on a 120-tower, 60-creep board: 5.94 -> 6.22 ms a frame (5 runs each). Reduced motion
  runs clean.

## December 4, 2026 — Abdy's Wind art; Select on the phone bar (Claude)

Gene: "Add them" (Abdy's Wind icons and attack effects, and box-select / lasso).

- **Wind**, from Abdy's sites-test ("Wind Icons 40", "Wind FX 42"): `WIND_ICON_ART` vector marks for
  each tower, drawn on the cell (`drawWindTowerStructure`) and so in the build menu too;
  `drawWindAttack` for Razorwind's crescents, Vortex's spiral and Tempest's ribbons; a per-tower tint
  (`WIND_ATTACK_TINT`); and a `windstream` effect along the exact tunnel cells.
- **SELECT** on the phone bottom bar: cycles box, lasso, off (`cycleSelectMode`), clears the trays so
  the drag lands on the board, and resets itself after a catch. The map's own buttons are hidden in
  a match on a phone, so the bar is where it fits; six buttons fit at 360 px in Roster Wars.
- `tools/harness/towershot.js` films each tower of an element firing, for the per-tower attack pass.

## December 4, 2026 — Water reacts with every element (Claude)

Gene: "add water interactions too".

- Twelve Water reactions, built from the shared parts like the other 52: ICE SHEET (freeze 0.8 s,
  slow around), SCALD (1.5x burst, steam slow), TYPHOON (splash, thrown back 1.2 tiles), BLACKWATER
  (venom and Poison mark spread), ELECTROCUTE (chain to 4, stun), MAELSTROM (splash and hold),
  MUDSLIDE (45% slow over 2 tiles), EROSION (burst, 30% armour off), SHORT CIRCUIT (stun, +15% damage
  taken), RAINBOW (3 rays, +10% taken), TIDECUT (1.8x cut, slow), AQUAMARINE (splash through armour).
  78 reactions; the Elements chart picker has Water.
- Water hits now mark and react (`waterDamage` runs `elementHit`).
- Fix: Wind's Vortex never marked a creep (its ring skipped `elementHit`), so a Vortex took part in
  no reaction at all, Firestorm and Storm included. It marks now.
- `tools/harness/allreact.js` checks 13 elements and 78 pairs: all fire in both orders and none
  without the other mark. Live mixed mazes fire every Water reaction from real towers.

## December 4, 2026 — Abdy's Water builder; the build menu as a picker (Claude)

Gene: "can you add Abdy's water element / And I like some of his ux ui fixes too".

- **Water** (Abdy, `test/sites-shared-arena-20` d198d91), ported from his `sites-test` copy: the race,
  seven towers (Ripple 5g to Rainfall 500g), Whirlpool puddles, Mist (attackers 20% miss, -15% damage,
  -20% speed; +15 points of Water crit for the owner), Tidal slow, Geyser knock-up and landing waves,
  Torrent pierce, Rainfall area, and their drawing. Adapted names: `creditAttack` for his
  `withHitCredit`, a seat key for `elementSeat`, no `mpTowerSeatKey` on effects. The puddle check only
  runs while a Whirlpool stands (`waterRefreshCount`). No element reactions, as he shipped it; the
  Elements chart stays at twelve. Water deals full damage to every armour class.
  `tools/harness/watertest.js` runs his five regression cases here: all match his expected values.
- **Build menu** (Abdy's 0fbda53 idea, rebuilt here): each tower is its board art (drawn through
  `drawTowerStructure` into a cached canvas), its name and its price, two to a row on a phone. Tap
  arms it; hold 450 ms, F2 or right-click opens a stats card that stays until closed (×, Escape, or a
  tap elsewhere). `tools/harness/buildmenu.js` drives it.

## December 2, 2026 — Wind builds any tower (Claude)

Gene: "yes to all" (Wind's build list like Tech and Ninja).

- `BUILD_ALL_WEAPONS` now includes Wind: Gale, Razorwind, Vortex and Tempest are placed straight
  from the build list. Their prices were already all-in (Needle plus upgrade), so nothing else
  moved: Tempest is 285g either way, and the panel still swaps a placed Wind tower.

## November 28, 2026 — Tech and Ninja build any weapon; Wind and Ninja buffs (Claude)

Gene: "yes buff wind and ninja towers. make the ninja builder and tech builder similar to the others
where you have the ability to build or see all of the towers rather than only one and upgrading it."

- **Build list**: Tech and Ninja list every weapon (`BUILD_ALL_WEAPONS`). A weapon goes straight onto
  a cell at its all-in price, chassis included, so placing a Ballista costs what platform + fit did
  (135g) and a blade costs 10g. Fitting a chassis now charges the difference, so both paths match.
  The rack on a placed tower still swaps weapons and keeps levels, ranks and imbuing. A directly
  placed weapon builds in 1.6 s, and a Target Painter starts on `first`. Tech level and imbuing
  prices are pinned to their old values (`levelCost`, `boltBase`). Wind keeps its rack.
- **Ninja**: every tower stops at three levels, so a blade's cell topped out near 70g and 110-144
  dps while the field's top towers put 500-1,200 dps on a cell. Ninja levels now cost 60/120/180
  (Shadow 84, Shuriken 72) and multiply damage by a further 1 + 0.85 a level (`raceLevelMult`), so a
  levelled blade is about 3.5x harder: Spear 511 dps on a 380g cell. Fist Master 8 to 12 damage.
  Wall test, 120 levelled blades: Spear held nothing past wave 30 before and holds to 35 now;
  Mace holds to 40, level with Fire.
- **Wind**: Tempest 250 to 400, Vortex 105 to 145, Razorwind 80 to 110, Gale 36 to 50, Needle 8 to
  10. Tempest goes from 0.47 to 0.76 dps per gold, level with Stone and Beam. Wall test: wave 45
  leaks 30% (was 70%).

## November 28, 2026 — Menus: the bottom bar, the send tabs, an audit pass (Claude)

Gene: "the send multiple feature is gone and there's space there. And I think the tabs for roster,
flying, auras, attack, upgrade are too small"; "have the roster where the tower is instead ... and
also get rid of enemy as well".

- **Bottom bar**: MAP · BUILD · SENDS · UPGRADES (· ROSTER in Roster Wars). TOWER and ENEMY left the
  bar (their panels still open on a tap and close on bare board). UPGRADES and ROSTER are views of the
  dock (`mobile-panel-econ` / `mobile-panel-roster`, which also carry `mobile-panel-sends`).
- **Sends tray**: only the send list; four 45 px tabs at 11 px and the send multiplier as a fifth
  button (it had moved to the econ strip, and in Roster Wars was hidden, leaving the gap). The econ
  strip lives on UPGRADES, regrouped: element rows, lumber +1 / ALL, Shrine / second element.
- **Audit** (`tools/harness/uxaudit.js`, eight screens at 390×844): the wave card sat mid-board at
  every wave for 5.5 s; it rides the board's top edge for 3.2 s. Tower cards listed all 11 reactions
  in 8 px in the retired then-wording; they now say "reacts with 11 elements (◈ Elements chart)".
  Build-tray and creep-card text raised to 10 px; top-bar buttons 30 → 38 px with the top-bar
  contract clean at 360/390/430; menu and result buttons 44 px. teamboard, rosterroom, allreact PASS.

## November 28, 2026 — Send upgrades, aura creeps, lumber priced by income, Roster Wars overhaul (Claude)

Gene: "it's almost impossible to end the game because the creeps are so weak and the effects are so
strong"; "the gold is too much, like when it gets to 1 million ... increase how much gold is one
lumber"; and for Roster Wars: regular sends allowed, ranks in lumber and past 10, one slot to start,
both lanes.

- **Lumber** costs `max(500, 2 × your payout)` (`lumberPrice`, two significant figures): 500 at the
  start, 11,000 at a 5,000 income, ~600,000 for a computer at minute 14. `payWithLumber` buys missing
  lumber for you. Every lumber price is therefore a number of payouts.
- **Send upgrades** (`SEND_UPGRADES`; dock tab ⬆ UPGRADE): Vigor +25% HP, Plating +2 armour, Haste
  (to +60%), Warding (shield 8% of HP a rank), Resolve (slow resistance to 80%); lumber
  `base × 1.18^rank`, no cap; applied at spawn to sends and Roster units (`applySendUps`), carried in
  `t:send` / `t:squad` as `u`. Computers buy the cheapest rank every 15 s from wave 12 (8 s after 20
  min). Measured (`airanks.js`): Vigor 18 / Plating 14 at minute 14, Vigor 23 / Plating 22 / Haste 11
  at 20. Against a 120-tower maxed, attuned Fire + Ice wall (`wallvsends.js`), 16 World Titans leak
  0 plain, 0 at minute-14 ranks, 14 at minute-20 ranks with auras, 16 at minute 25.
- **Aura creeps** (dock tab AURAS): five lumber sends with lumber income; `applyRosterAuras` now runs
  in every mode and carries haste and armour as short buffs; computers send one where they used to
  send an attacker (at most one per 30 s). A brutal computer sent 52 over 25 minutes.
- **Roster Wars**: sends allowed (ROSTER is a dock tab and a sheet tab); squads spawn down both lanes;
  ranks cost lumber `base × 1.25^(rank-1)`, uncapped, effects that would break level off (speed, slow
  resistance, regen, shield regen, heal aura) and Split caps at four children with more HP; each rank
  adds gold income worth 11% of what it cost at the lumber price paid; selling refunds half the gold
  and half the lumber; one slot to start, `ROSTER_SLOT_COSTS` 1M+10L, 2.5M+20L, 6.25M+40L, 15.6M+80L.
  Gene suggested 500,000 lumber for slot 2; at two payouts a lumber that is unreachable, so it is 10.
  Roster income is added to send income instead of replacing it.

Checks: `econtest.js` (lumber price, upgrades on spawned sends, auras reaching a pack, Roster unlock,
ranks past 10, refund, both lanes, sends in Roster, computers buying both) clean; teamboard,
rosterroom PASS; four-mode smoke, allreact, sealtest clean. `rostertest.js` is retired (econtest
covers it under the new rules).

## November 28, 2026 — Every phone sees every opponent (Claude)

Gene: "only one of us can see both of the enemies. The other one will just see one enemy and a blank
map for the rest."

Measured with `tools/harness/mpview.js` (two clients, 2 people vs 2 computers): the host draws all
14 computer towers because it simulates them; the guest held both computers' boards in
`mp.seatSnaps` but its top half showed ONE watched seat, and `mpDefaultViewSeat` opened it on the
team-mate, whose towers are already built on the guest's own half by the shared-board mirror. So
the guest saw a blank enemy side. The top half's default is now `'foes'`: `mpEnemySnap` merges
every opponent seat's snapshot (each human's board in their lane, the computers' whole-side board
once, since every computer seat carries the same one). The WATCHING row gains an All chip; a single
seat can still be picked. `laneColor` and `mpSeatName` understand the new key.

Also: a guest's snapshot carried its locally simulated computer team-mate, which the host already
draws from its own simulation, so the host drew that computer twice (13 + 9 towers where 13 + 5 were
real). Computer towers ride a snapshot only from the phone that runs the computers. After: 2v2 vs
computers, both phones 15 opponent towers; 1 vs person + computer, host 15 + 5, guest 5; teamboard
and rosterroom PASS.

## November 28, 2026 — The tower tap; folding Shrine groups (Claude)

Gene: "when you click a tower, there's an extra screen that lingers and it really slows down the
gameplay", and "make [the Shrine sections] collapsible".

- **Tower tap.** The phone inspector was a fixed `min(62dvh,560px)` tray (measured 523 px of an
  844 px screen, mostly empty) over the board, and it covered the cells you tap to dismiss it:
  measured, a tap meant to close it landed on Finish Rank and bought a rank. It sizes to content
  now (max 40dvh; measured 300 px), a tap on bare board closes the tray (and only closes it), and
  selling the tower closes it.
- **Shrine groups.** The headers already folded but every group started open and nothing was
  kept. `sendTierOpen` opens only the current Shrine tier by default; taps are stored per Shrine
  level in `profile.sendTiers`; a tier opens itself when the Shrine reaches it unless you chose
  otherwise; the phone send sheet uses `sendTierMarkup` too, with a count on folded headers.

## November 28, 2026 — Attune and level per element; the stale tower panel (Claude)

Gene: "we have to fix the menu where you can max all towers of beam or max all towers of the other
element, not just the first one you have", and "when you do the max attune or the upgrade all, it
doesn't reflect when you click the towers".

- **Stale panel.** `renderTowerDetails` rebuilds only when its signature changes (so buttons are
  not rebuilt under a finger), and the signature had no attune level or live stats. Attune MAX
  changed the damage and the panel kept the old number (measured: 105 before and after; now 105 →
  1,141). Attune level, rounded damage, range, cooldown and total rank are in the signature now;
  damage is printed rounded.
- **Per element.** The econ strip has a row per held element: Attune (+8%), MAX attune, and Level
  ALL (`levelAllOf`: every tower of that element, cheapest first, as far as the gold goes; gold
  levels only, so it never spends the Shrine's lumber). The dock key carries `towersVersion` so
  the counts follow new towers.

## November 25, 2026 — Every pair reacts, in either order (Claude)

Gene: "What do we think about the order matters aspect, does it make it too complicated? Does every
element have an interaction with one another? If not I think it should."

**Order is gone.** A player cannot choose which tower fires first, so first-then-second was a rule to
memorise that nobody could act on. `elementHit` now looks up `REACTION_BY_PAIR` for every other
element that has marked the creep: either order reacts, the triggering hit sets the size, and the
other element's mark is spent. Where both orders had reactions they merged: Ice + Fire is SHATTER
(which now brings Steam's slowing cloud), Earth + Gravity is QUAKE, Stone + Gravity is CRUSH.

**All 66 pairs react** (14 before). The 14 hand-built ones keep their code; 52 new ones are built
from shared parts in an `fx` spec run by `runReactionParts` (burst, splash, chain, slow, stun, burn,
venom, mark, armour shred, expose, freeze, push), sized like the originals (bonus bursts 1–2.5× the
hit, area hits 0.3–1.2×, holds 0.2–0.8 s). They draw in six tinted styles (`tburst`, `tring`,
`tcloud`, `tarcs`, `tshards`, `tslash`) coloured with the reaction and both elements' colours.

**Toxic Shock capped.** The tier list measured Electricity + Poison holding to wave 70 against 65
for the next pair: an uncapped doubling of venom every second compounds. It still doubles, by at
most 1.5× the hit per shock (six shocks in a row: about 1,100 venom from a 100-damage tower).

**The chart** got an element picker: choose one and see its eleven reactions, partners that are
also yours tagged YOURS.

Checked: allreact.js rewritten for this (66 reactions, every pair exactly once, each fires in both
orders and never without the other's mark, chart picker shows 11) PASS; spot-check clips of six new
reactions; crowd 95 ms per simulated second; sealtest unchanged; teamboard, rosterroom PASS;
four-mode smoke clean. The tier list's pair section predates this and needs re-measuring.

## November 25, 2026 — Reaction effects pass, from a GIF audit (Claude)

Gene: "make animated gifs of each interaction against creeps gameplay and audit the effects".
`tools/harness/reactgif.js` records every reaction in live play (the primer's and trigger's top
towers beside the west band, a slowed pack walked past them, the board and fx canvases read back
every other 1/30 s step) and logs the frame each reaction fires on.

What the audit found: every reaction was its name plus the same tinted impact ring, and seven of the
fifteen were tinted near-white, so they could not be told apart without the text; the name sat on
the health bars; Ice+Fire printed SHATTER and STEAM on top of each other; area reactions (Steam,
Quake, Lock-On's splash) showed no area; Prism borrowed the yellow lightning bolt; Resonance,
Superconduct and Toxic Shock left nothing on the creep; and nothing showed what had primed a creep.

Fixed: a `kind:'rx'` effect drawn by `drawReactionFx` with one signature per reaction (no
Math.random, so phones agree and nothing strobes); reaction names above the bars with an outline,
stacking when two land within 0.6 s; element-mark pips under each creep; a violet halo while
exposed (Resonance) and a broken cyan ring while armour is stripped (Superconduct). allreact,
teamboard PASS; crowd 90 ms per simulated second, 6.2 ms a frame; four-mode smoke clean.

## November 25, 2026 — Roster Wars: waves, and income that grows (Claude)

Gene: "I'm not seeing roster income upgrading. There also no waves in the roster mode."

**Income.** It was upgrading, by too little to notice: Abdy's ranks paid a flat +3 to +8 gold a
payout, so a 300g Health rank took 16:40 to pay back where a send of that price pays back in about
90 s. Each rank now adds `round(rank cost × 0.11)` income (`ROSTER_INCOME_RATE`, a send's own
ratio), and Roster pays through the Waves formula, `(BASE_INCOME + incomePayout(income)) × mult`,
so the base is 35 and the same diminishing-returns curve applies. The cards quote what the next rank
adds after that curve (`rosterRankGain`) and its payback. Measured through the panel: +35 → +68 →
+112 → +162 after Health, Armor and Speed rank 1 (before: +23 → +26 → +31 → +35).

**Waves.** `hasNeutralWaves()` is false only in Classic Wars now; Roster runs the Waves ladder
(wave 12 at minute 6, as in Waves vs rival) beside the squad. The onboarding coach stays off in
Roster, since its steps teach sends.

Checked: rostertest (the 3-minute AI stretch now gives the undefended test player spare lives, since
waves would end the match), rosterroom and teamboard PASS, four-mode smoke clean; over 10 minutes the
computer recruits, upgrades and reaches 253 income by minute 6.

## November 25, 2026 — Every element reacts; the Elements chart in the game (Claude)

Gene: "Add the elements chart into the game, and I think all elements should react".

**Eight new reactions** (first element marks, second triggers; 1 s per-pair cooldown, effects scale
with the trigger's rank as before). Every element now starts at least one reaction and finishes one:

| first → second | reaction | effect |
|---|---|---|
| Fire → Ice | STEAM | up to 6 creeps within 1.5 tiles take 60% of the hit, slowed 35% for 2 s |
| Electricity → Poison | TOXIC SHOCK | venom doubled, plus 40% of the hit as venom |
| Gravity → Earth | QUAKE | ground creeps within 2 tiles (up to 8) take the full hit, stunned 0.3 s |
| Tech → Stone | WEAK POINT | 2× the hit as bonus damage |
| Beam → Tech | LOCK-ON | 1.5× bonus, 50% to up to 4 creeps within 1.2 tiles |
| Crystal → Beam | PRISM | 3 rays to creeps within 3 tiles for 1.5× the hit |
| Ninja → Crystal | RESONANCE | takes +20% damage from everything for 3 s (up to +40% with rank) |
| Gravity → Ninja | EXECUTE | 2× bonus; a non-boss under 12% health dies |

RESONANCE adds an `exposedUntil/exposedPct` multiplier at the top of `applyDamage`. `REACTIONS`
entries carry a `desc` line now.

**The chart.** `#elements-modal`, built from `ARMOR_RULES`, `ARMOR_COLORS`, `races` and `REACTIONS`
when it opens, so it cannot drift from the rules. Opens from ◈ Chart beside the element picker and
from the game menu (☰ → Elements chart). Your element's row is highlighted, and reactions involving
your elements are listed first and tagged YOURS. Fits 390 px without sideways scroll.

Checked: `tools/harness/allreact.js` (each of the 15 fires with its primer and not without, every
element starts and finishes one, steam slows, quake stuns, resonance makes 100 damage 120, execute
kills a low-health creep, chart opens from home and in a match) PASS; sealtest unchanged; crowd 100 ms
per simulated second; four-mode smoke clean; teamboard and rosterroom PASS.

## November 25, 2026 — Computers don't send attackers (Claude)

Gene: "make it so the computers don't send attackers". `aiSendPressure` drew from a pool that
included siege attackers and spent one turn in six on one; the pool now excludes them and that turn
buys income or flying. `updateRosterComputer` no longer recruits them, and `aiBuySend` refuses an
attacker outright so no later path can bring one back. Measured over 15 minutes, 2v2 against brutal
computers: Classic went from 25 attacker sends to 0 (1,088 → 1,120 sends in all), Waves from 35 to 0
(859 → 868), Roster Wars from 15 recruited attackers to 0. Teamboard and rosterroom PASS.

## November 25, 2026 — Build in the cave (Claude)

Gene, on a screenshot with the crystal's wall highlighted: "adjust the map so you can build up until
this highlight area". The 7 × 5 cave in each massif was `T.GATE` (walkable, never buildable); it is
`T.FLOOR` now, so 32 of its 35 cells take towers. The three `T.HARBOR` cells under the crystal stay
the exit. The cave-mouth waypoint (`S_GATE_R`/`N_GATE_R`) left the routes: every route node is a
protected cell, and it would have been one unbuildable square in the middle of the new floor.
Routes are river → turn → middle flag → exit. `drawCaves` keeps a soft shadow toward the crystal
instead of the dark fill, so the floor reads as build ground.

Checked: 28 towers in the cave leaving a one-cell lane, and a send still walks up it and exits under
the crystal; sealtest unchanged; crowd 114 ms per simulated second with 273 towers; four-mode smoke
test clean; teamboard and rosterroom PASS.

## November 25, 2026 — Roster Wars: squads now arrive in rooms (Claude)

Gene: "Creeps aren't spawning in roster mode." In a room no deployment arrived anywhere. They were
sent as `t:'roster'`, which is already the lobby's seat-list message; its handler sits earlier in
`mpOnMessage`, returns once the match has started, and so swallowed every squad. Deployments are now
`t:'squad'`. Solo was unaffected. `tools/harness/rosterroom.js` drives a real two-client room (local
channel): 1v1, each phone receives the other's squad every 10 s (PASS); 2v1 against a computer, the
host's computer receives both players' squads and the computer's squads reach both players.

## November 25, 2026 — Roster Wars, from Abdy's branch (Claude)

Gene: "add in the roster modes from Abdy's latest branch". Ported from `test/sites-shared-arena-20`
(`edd9de0`, Abdy). The rules, numbers, upgrade list, AI and panel are his; what changed is how it
reaches the other phone.

**The mode.** `matchMode === 'roster'`: no neutral waves, no sends (`buySend` refuses). Five slots;
a recruit costs its send price once and from then on deploys at the rival every `ROSTER_PERIOD`
(10 s) on alternating lanes. Ten upgrades × ten ranks; rank *n* costs `price × 1.5^(n−1)` and adds
flat gold income. Selling refunds half of `goldSpent`. Each recruit yields 0.125 lumber a payout.
Gold per payout is `round(35 × 10/15) = 23` plus the upgrades' income. Split children share the
parent's max HP and inherit its personal stats; a split family can cost one life. Human players start
with `START_LUMBER = 2` in every mode (Abdy's change).

**Multiplayer.** Abdy's branch ran one shared arena on the host. Main runs a simulation per phone,
so a roster deployment travels like a send: a `{t:'roster', units:[{s, r}], lane, target,
sourceSeat}` message to the seat your sends go to. The receiver validates it (at most 5 units, known
send ids, ranks clamped 0–10) and spawns locally. A computer's roster is spawned by whichever phone
runs that computer, cycling its targets like `aiDeliverSend`.

**UI.** The Roster panel replaces the send list in the tactical dock, the rail, the command sheet and
quick-send; the mobile tab reads ROSTER. Touch targets were raised to 44 px, and slot names truncate
instead of breaking mid-word. The ×5/×25 send multiplier is hidden in Roster.

Checked: `tools/harness/rostertest.js` (recruit, upgrade cost, Shield-regen prerequisite, half
refund, payout, deployment, lane alternation, shields, shield aura, slow resistance, split, one life
per family, AI recruiting, the panel at 390 px with no target under 44 px). A four-mode smoke test
showed no errors and the right pay in each mode, crowd 104 ms per simulated second (unchanged),
sealtest and elemtest unchanged, teamboard PASS. Cross-phone delivery cannot be exercised from the
cloud sandbox (the broker is blocked); it needs two real phones.

## November 14, 2026 — A more elemental game (Claude)

Gene: "Build 1, 2 and 3" (effects that grow with rank, reactions, readable armour).

**3 · Readable armour.** `ARMOR_RULES` replaces the 60-number `ATTACK_PROFILE` table (which
is now derived from it): each element is strong (x1.5) against one class and weak (x0.6)
against one, full damage otherwise; crystal is still chaos; siege attackers still take full
damage; per-rung `vs` multipliers are unchanged.

| element | strong vs | weak vs |
|---|---|---|
| Fire | unarmored | fortified |
| Ice | heavy | medium |
| Wind | light | heavy |
| Poison | medium | fortified |
| Gravity | heavy | unarmored |
| Electricity | light | unarmored |
| Earth | fortified | light |
| Stone | fortified | light |
| Tech | medium | heavy |
| Beam | unarmored | fortified |
| Ninja | unarmored | heavy |

Weaknesses sit where each element was already weakest in the old table, except Ice (the blue
frost-born resist it) and Electricity (the amber spirits). A first draft had Ice and Fire
both weak to medium, the commonest class, and an Ice+Fire wall measured worse; it was moved.
The creep card shows "weak to ... · resists ..." in the elements' colours under the armour
class in its art colour (`armorAdviceHTML`); tower cards read "strong vs X · weak vs Y ·
reacts: ...".

**2 · Reactions.** Every hit marks the creep with its element for 3 s (`elementHit`, called
from `applyHitEffects` and wind shots). A marked creep hit by the right second element
reacts (`REACTIONS`, `runReaction`), at most once a second each, spending the primer:
Shatter (ice -> fire, 2.5x true damage), Ignite (poison -> fire, venom pool x1.5 at once plus
splash), Firestorm (wind -> fire, burn spreads to 6 within 2), Storm (wind -> electricity,
arcs to 3 within 3 at 0.8x), Superconduct (ice -> electricity, 50% armour shred 4 s), Crush
(earth/stone -> gravity, 1.5x true damage and a slam), Miasma (poison -> wind, venom carried
to 5 within 2.5). Together they cover all eight Random-pair elements.

**1 · Effects grow with rank.** `effectPower` (1 + 2.5% per rank, x2.25 at rank 50) scales
venom, fire burn, frostbite and every reaction; `tierPot` gains 1.2% per rank, so stun,
stasis, crit, gravity shove and poison slow chances rise with it.

Measured (`tools/harness/ceiling.js`, 50 rung-3 towers, waves 6/10/14/18/22, share of each
wave leaked, summed; old -> new): ice 1.2 -> 1.5, fire 0.6 -> 0.5, earth 1.2 -> 1.3, wind
2.1 -> 2.2, poison 4.2 -> 4.2, stone 0.9 -> 1.2, electricity 2.8 -> 2.9, beam 0.4 -> 0.4,
ninja 2.9 -> 3.0, tech/gravity 0 -> 0, crystal 0.2 -> 0.2. Pairs (`ceilpair.js`): earth+gravity
0.3 -> 0, wind+electricity 2.4 -> 2.3, poison+fire 0 -> 0, ice+fire 0 -> 0.5, wind+fire 0.5
-> 0.5. `elemtest.js`: all seven reactions fire, none without a primer, the 1 s cooldown
holds. Draw 0.9 ms/frame at minute 6, crowd 112 ms per simulated second, arena audit clean,
teamboard.js PASS, no page errors. (The harness used to keep the game's own wave clock
running underneath; it now stops it, and clears pending spawns between waves.)

## November 14, 2026 — No more late-game freeze (Claude)

Gene: "the game gets super laggy ... basically freezes after 10 minutes".

- Found with `tools/harness/crowd.js` (259 towers, the 270-creep cap, maze sealed as late
  games often are): **12,792 ms of work per simulated second** — the game falls 12x behind
  real time and locks up. 95% was `nearestBlockingTower`: every creep without a route
  ran one full A* per tower, nearest first, until removing one opened a path, every tick.
- `nearestBlockingTower` -> `blockerOnCheapestCrossing`: one weighted search where towers
  are passable at 1000 (stakes 900, so they stay preferred); the first tower on the
  cheapest path is the blocker. Cached per creep per maze version and cell; the old trial
  method remains as a fallback. `ensurePath` remembers a failed search until the maze
  changes or the creep moves; the walk to the blocker is found once, not every tick.
  Crowd: 12,792 -> 103 ms per simulated second. `tools/harness/sealtest.js` (a full
  wall across the band): same first target on the wall, 2 towers broken, 6 lives, same
  timing as before.
- `findPath`: binary heap with lazy deletion and stamped typed arrays (was an array scan
  plus `includes`). 400 random queries in a 256-tower maze: identical path costs, 2.2x
  faster.
- `drawDebug` route lines cached per `towersVersion` (were 4 full path searches a frame:
  25% of drawing at minute 10).
- `towerLiveStats` cached per tower (tier, level, rank, bolt, attunement, maze version)
  and copied out; `towerStatsRO` for read-only per-tick use; `towerDefRaw` for the
  per-tick "is it a stake" checks; `settleTowerRanks` no longer runs for every tower
  every tick (hits and purchases settle it).
- `buildCreepGrid` / `creepsNear`: creeps bucketed by cell twice a tick; `pickTarget`,
  the ground/air count and `spreadCreep` query only nearby cells, in creep-list order so
  ties break as before.
- `hudTick` / `shakeBoard` skip the forced-layout restart while a pulse is playing.
- 16-minute match (`longmatch.js`): simulation 55-70 -> 35-44 ms per simulated second,
  drawing 8.5-9.5 -> 5-6 ms a frame. Arena audit clean, motion hooks 8/8, reduce-motion
  intact, teamboard.js PASS, no page errors.

## November 14, 2026 — The cave (Claude)

From Gene's marked-up screenshot: creeps should move up into a cut-out in the hill, with
the crystal where they enter, and trees should line the hill.

- `buildBaseTerrain`: the board's top and bottom two rows are solid rock (no door).
  Each massif has a cave `CAVE_HALF` 3 (7 wide) x `CAVE_D` 5 deep cut into the face
  toward its own band: GATE cells (walkable, never buildable), HARBOR across the door
  columns of the far wall.
- `deriveBoard`: `S_GATE_R`/`S_DOOR_R` are the cave's mouth and far wall (north
  mirrored); `S_MID_R`/`N_MID_R` pinned to their old rows (ROWS-9, 8); `BAND_R1` is
  ROWS-3; the shrine face moves above the cave. Routes are otherwise unchanged:
  lane, turn, flag, then up into the cave.
- Art: `drawCaves` darkens the cave floor with wall shadows; the crystal prop stands
  at each cave's far wall with a glow; `drawTerrainProps` rings every massif edge
  with pines and frozen trees (interior props keep their distance). The ship glyphs
  are gone.
- Checks: ground and air creeps walk lane -> flag -> cave and leak at the far wall;
  route length 62 on all four routes (unchanged); cave cells refuse towers; rival
  builds 45 towers by minute 6 (55 before; it no longer builds in the removed door
  strip); draw 2.8 ms per frame; arena audit clean; teamboard.js PASS; no errors.

## November 14, 2026 — Everything moves; Gorilla Bruiser (Claude)

- `drawCreep`: walkers hop each stride (up to 0.24 x size), waddle +/-0.07 rad and
  squash on landing; fliers wing-beat (9 Hz squash) and bank with their heading; a hit
  knocks a creep back along its path for 0.14 s. Drawing only.
- `drawTower` notes a shot when the cooldown jumps back up (`recoilAt`);
  `drawTowerStructure` breathes (+/-1.8%, de-phased per tower) and recoils (squash
  into the base over 0.16 s), scaled about the base. All off under reduced motion.
- New send `gorillabruiser` (Gorilla Bruiser, medium, Shrine 2, 1100g, +122 income,
  1050 HP, armour 10) with generated art; atlas now 53 frames.
- Checks: 8 consecutive fight frames show hops and 4-9 towers recoiling; draw 3.2 ms
  per frame at minute 6; arena audit clean; reduce-motion intact; teamboard.js PASS.

## November 14, 2026 — Late waves you can beat, and money you can spend (Claude)

Gene: waves 30-35 became impossible (exponential HP against a low ceiling); late gold
needed millions of taps; Waves vs rival income should be every 10 s and paid like Classic.

- Measured first, `tools/harness/ceiling.js`: the whole maze (259 cells) filled with
  maxed top-rung Fire held every wave to 35 and lost all of 38+. Per-creep HP: wave 20
  5.8k, 28 102k, 35 478k, 40 1.3M. Cause: `waveDefFor` multiplied a looped wave by
  `WAVE_LOOP_MULT` (last/first ladder load, about 170x).
- `waveDefFor`: a looped wave carries the top-of-ladder load (`WAVE_LADDER_TOP_LOAD`),
  then `waveHpMult` (4%/wave as before) and `WAVE_LATE_GROWTH` 1.08 per wave past the
  ladder. Boss rides the same curve. Wave 30 27k, 35 48k, 40 87k, 45 156k a creep.
- Ranks: levels 1-3 keep their hit price; after them `rankNeed` is 10*(r+1) hits (15
  for splash), was 100*(r+1)^2 (250,000 for the last). `RANK_DMG` .001 -> .02, the
  extra 1%/5 ranks dropped. Full rank: 2.24x base damage, was 1.44x.
- Attunement (`buyAttune`, `attuneMult` in `towerLiveStats`): +8% damage per level to
  every tower of an element, cost 800 x 1.3^level, uncapped. Strip buttons for the
  current build element and MAX. Rivals and computer allies buy it at wave 16+ (600 s
  in Classic) when they hold 3x the price.
- Tuning result (80 maxed top-rung towers): holds wave 40 alone; wave 45 leaks 90% of
  the wave at attune 0 and 10% at attune 13 (~80k gold); 1.5M gold is ~24 levels.
- Waves vs rival: `INCOME_PERIOD` 25 -> 10; level pay removed, so a tick pays exactly
  BASE_INCOME + income as Classic does. Send kills still pay half (unchanged).
- Bulk spending: `sendMult` x1/x5/x25/MAX(50) per tap (`buySend` wraps
  `buySendOne`), `buyLumberAll`.
- Checks: 10 s ticks of exactly the HUD amount; send bounty 5 of 10 income; x25 sent
  25; draw 2.9 ms/frame at minute 6; arena audit clean, no targets under 44 px;
  teamboard.js PASS; no page errors.

## November 14, 2026 — Random pair (Claude)

- Lobby chip "Pair" (`data-lb-race="randompair"`): two different elements from
  `RANDOM_PAIR_POOL` (fire, ice, wind, poison, gravity, electricity, earth, stone),
  both held from the start. Stored as `profile.randomPair` beside `randomRace`.
- In a room it travels as 'random', so the host resolves the first element as before
  and this phone adds the partner after `resetMatchState`; no protocol change.
- Checked: 30 starts, 22 distinct pairs, never a repeat or an element outside the
  pool; choosing Random again clears Pair; no page errors.

## November 14, 2026 — A board with weather in it (Claude)

- `rwTerrainDetail`, painted onto the static board after `rwTerrainSurface`: tileable
  value noise (`terrainNoise`, generated in the page, no asset) as grain on floor,
  rock and water, each at its own scale; floor tiles bevelled with per-tile tone, a
  few cracked or pebbled; rock strata, frost caps on sky-facing edges and frosted
  boulders; a shadow cast by rock onto the ground below and right of it; foam
  wavelets along both river banks.
- `drawTerrainProps`: `props.webp` (4 frames, 13 KB: pines, ice crystals, boulders,
  frozen tree), generated in the creeps' style, placed by a hash of the cell on rock
  cells surrounded by rock, at least 3 cells apart, never over a lane or build tile.
  The board is repainted when the sheet loads and when "New creep art" is toggled;
  classic art hides the props. Sources in `tools/art/props/`.
- `drawRiverFx`: two layers of ridged caustics drift across the water in opposite
  directions, clipped to the river (cached `Path2D`). Off with particles, frozen under
  reduced motion.
- Measured: draw 3.4 ms per frame at minute 6 (budget 8); stress scene 2.7 ms (was
  2.35); one-off board repaint about 6 ms. Arena audit clean, teamboard.js PASS, no
  page errors.

## November 14, 2026 — Hits that glow (Claude)

- `fxGlow` / `fxGlowSprite`: one radial glow per colour, painted once into a 64 px
  canvas and stamped with additive blending. Used on every projectile (meteor and
  rocket at their body), impacts (plus a white core on big hits), deaths and the
  chain-lightning strike node. Off with "Turn off particles".
- Hit flash: the generated sprite itself flares (`lighter`, 0.1 s) where a white dot
  was painted over the creep; the dot stays for creeps without generated art.
- Death dissolve: the death effect carries the creep's frame, size and air flag; the
  frame lingers, lifts 7 px, widens 18 % and burns out over 0.35 s, drawn at board
  scale outside the FX enlargement. Reduced motion keeps the fade without the lift.
- A first, stronger tuning washed stacked hits out to white over the creeps; the
  shipped values keep the creeps readable under a pile of impacts.
- Measured: draw 3.6 ms per frame at minute 6 (was 2.8; budget 8). Stress, 46 creeps
  all flashing and 123 effects: 2.35 ms per frame (was 1.95). Arena audit clean,
  motion hooks 8 of 8 and reduce-motion unchanged, teamboard.js PASS, no page errors.

## November 14, 2026 — Every creep redrawn (Claude)

- All 53 roster creeps now have generated art (Canva image generation, one prompt
  template, palette by armour class: unarmored amber, light green, medium blue, heavy
  crimson, fortified violet, siege attackers hazard yellow; the Frost Tyrant icy white
  with gold). 52 frames: Mossback shares the Mossback Regenerator's
  (`GEN_CREEP_ALIAS`).
- `creeps-gen.webp` is now an 8-column grid, 768×672, 181 KB. `GEN_CREEP_NAMES` and
  `GEN_CREEP_FOOT` list the frames in name order; `drawCreep` reads the cell from the
  grid. The settings toggle reads "New creep art (all 53 creeps)".
- Keying fix: background showing through a gap (between an arm and a body, inside a
  coiled tail) is enclosed, so the border flood fill missed it and it showed as white
  blotches. Near-white areas of 40 px or more are now keyed too; small highlights stay.
- The frames, prompts and scripts that rebuild the atlas are in `tools/art/creeps/`.
- Measured at the 21 px board cell (`tools/art/creeps/measure.js`, same reduction as
  `tools/harness/readability.js`): grey creeps 44 of 53 with the classic art, now 4 of
  52 frames (Fang Outrider, Marauder, Frost Tyrant, Wallbreaker); mean saturation 0.43;
  largest hue bucket 13 (target ≤ 15); confusable pairs 2 (Breacher~Siege Ruiner,
  Miner~Undying Shade), against 283 across the classic roster.
- Checks: roster coverage 53 of 53, every creep on a full send board drawn as a sprite;
  draw 2.8 ms per frame at minute 6 (budget 8); arena audit: no errors, HUD contract
  clean; teamboard.js PASS.

## November 14, 2026 — Creeps stand on the ground; no more circles (Claude)

- The magenta (send) or role-coloured circle drawn over every creep's body is gone
  when the creep has art; the colour is a thin ring around its feet, under the body.
  The vector fallback keeps the old circle. Health bars ride above the head
  (`drawCreepReadPass`).
- Feet on the ground: every sprite is anchored so its feet sit on its shadow
  (generated frames by their measured foot line, the classic sheet at 97 % of the
  frame); the shadow used to sit at the knees, which read as floating. On the river
  a creep wades: a ripple instead of a shadow and a waterline over the feet
  (`drawCreep`).
- Eight sends drew as plain vector circles because they had no frame under their
  own name: Pathfinder, Sapper, Glacier Basilisk, Aegis Runner, Undying Shade, Elder
  Drake and Idol Bearer now use their wave art, and the Breacher uses the
  Wallbreaker's (`spriteIdForCreep`, `SPRITE_CREEP_ALIAS`). Every send and wave in
  the roster now has art.
- Checks: no page errors; arena audit unchanged; teamboard.js PASS; draw time
  unchanged.

## November 14, 2026 — New creep art, preview (Claude)

- Six creeps redrawn with an image generator (Canva) in one painted style, colour
  tied to armour class: Miner amber (unarmored), Prowler green (light), Fang
  Outrider blue (medium), Iron Pilgrim crimson (heavy), Hoverbarge violet
  (fortified), Drake Whelp green (light, flying). Backgrounds keyed out, packed into
  `creeps-gen.webp` (576×96, 20 KB) beside the page. Matched by name, waves and
  sends alike (`GEN_CREEPS`, `genCreepFrame`, one branch in `drawCreep`); the other
  47 creeps keep their art. Settings → "New creep art (preview, 6 creeps)" switches
  back (`profile.classicArt`).
- Measured at the 21 px cell on these six, today → generated: mean saturation
  0.22 → 0.40, effectively grey 4 → 1 of 6, hue families 2 → 4, confusable pairs
  0 → 0. On the board, 18 of 18 spawned creeps drew the new art; no page errors;
  arena audit unchanged; teamboard.js PASS.

## November 9, 2026 — Depth on the board (Claude, redesign phase 6)

- Mass with tier (ART-DIRECTION item 1): a tower's body scales 1.0 → 1.6 across its
  six rungs and the top rungs overhang the cell a little, so an upgrade is visible
  at the board's own cell. One key light, top-left, for everything on the board: a
  rim on the lit side and a shade on the far side of every tower, a contact shadow
  that falls down-right and grows with the mass (`drawTowerStructure`).
- Raised cliffs: a lit top/left edge and a shaded bottom/right edge on every cliff
  cell, painted once onto the static board (`drawTerrain`), so it costs nothing a
  frame.
- Parallax: two soft lights and a faint grid behind the board move at a quarter of
  the pan (`--par-x/--par-y` set where the board transform is), on the compositor.
- Creeps bank into their direction of travel and squash with their stride; fliers
  hover (`moveAlong` records direction; `drawCreep`). Reduced motion holds the pose.
- Measured (tools/harness/readability.js at the 21 px cell, speed.js at 390×844):
  top rung ink over first rung, before → after: Ice 1.0 → 1.4, Fire 1.3 → 1.9,
  Earth 1.3 → 1.8, Tech 1.0 → 1.5, Crystal 1.3 → 1.7, Poison 1.1 → 1.5, Stone
  1.2 → 1.6, Electricity 1.0 → 1.4, Gravity 1.3 → 1.8, Beam 1.3 → 1.6, Ninja
  0.9 → 1.3, Wind 1.9 → 1.7 (its lower rungs were already tall); confusable creep
  pairs 284 → 283 of 1378, grey creeps 44 of 53 unchanged (the hue system is the
  next art task, not this one); draw 3.4 ms per frame at minute 6 (budget 8).
  Arena audit and teamboard.js unchanged.

## November 9, 2026 — Motion with a purpose (Claude, redesign phase 5)

- Entrances: screens fade in (220 ms), the lobby card, Settings and confirm cards
  pop in (200 ms), phone trays slide up (220 ms), fold-outs and the wisp panel
  unfold (200 ms). Taps land: every button, chip, tile and card eases its colours
  (150 ms) and presses to 97 % while held.
- Feedback on the board (`feedbackPulse`): a placement pulse in the element's
  colour, a gold bloom on a tier upgrade, a green bloom on a finished rank, a red
  pulse on a sale, a send-launch pulse at the far gate in the send type's colour.
  HUD numbers tick when they change (`hudTick`: gold on income and sales, income
  and gold on a send, lives on a leak); the board shakes for 250 ms on a leak
  (`shakeBoard`). The wave banner fade is 300 ms.
- Reduce motion: one rule for the OS setting and one for the in-game toggle now
  cover every animation and transition in the file (0.001 s, one iteration), and
  the feedback helpers step aside under either.
- Measured at 390×844 (motionaudit.js, speed.js): longest enter or feedback
  animation 220 ms and longest transition 300 ms on every screen (timed notices and
  ambient loops excepted and listed in the audit); all eight hooks fire; with
  reduce-motion on, longest animation and transition 0.001 s and no tick or shake;
  draw 3.6 ms per frame at minute 6 (budget 8; was 3.5 before the pass). Home,
  lobby, arena audits and teamboard.js unchanged.

## November 9, 2026 — One icon language (Claude, redesign phase 4)

- An original inline SVG icon set (`ICONS`, `icon(name)`, 46 glyphs on a 24 px grid,
  2 px round stroke, drawn in the control's own colour) replaces every emoji and
  dingbat in interactive controls: home gear, Settings (title, close, tutorial, map,
  tool cards), the HUD (wave skull, hourglass, lives, gold, income, lumber, rival,
  team; pause/play, restart, undo, targeting, settings, menu), the map toggles, the
  five-tab bar, the wisp and its tools, the lobby (leave, share, Random dice), the
  economy strip, the locked builder tab, tower actions (rank, tier, target, sell,
  select all, close, fit a weapon, warnings) in the tray, the ring and the rails,
  the send-type glyphs, the profile strip and the Daily Gauntlet card. The lumber
  glyph is `LUMBER_ICON` everywhere a price or label is rendered as HTML. Element
  symbols (❄ ✹ ◒ …) stay: they are the elements' marks, in their colours.
- Lobby seat-size buttons carry labels ("2 seats").
- Contrast: unlocked count, builder-tab captions, tower and send stat lines and the
  zoom hint move from 3.4–4.1:1 to ≥ 4.5:1 on their surfaces.
- Measured at 390×844 across home, settings, lobby and the five arena trays
  (emoji-audit.js, contrast-audit.js), before → after: controls carrying an emoji
  80 → 0; icon-only controls without a label 6 → 0; text below the contrast floor
  4 token/size pairs → 0 (board-overlay map markers excluded, they sit on art, not
  a surface). Home, lobby and arena audits unchanged; teamboard.js PASS.

## November 9, 2026 — Arena panels on the phone (Claude, redesign phase 3)

- One surface per thing: a tap on your tower opens the TOWER tray, a tap on a creep,
  rival tower or watched-board piece opens the ENEMY tray, and the floating chip
  stays closed (`phoneInspect`; the five tap sites and the rack shortcut). The TOWER
  tray hides the description, next-tier and rank paragraphs behind a ⓘ Details
  toggle; actions, stats and racks stay.
- Sends: the cards are a 3-column grid scrolled down, not sideways, 103 px tall
  (were 341 px, one row of 27 cards scrolled sideways); Shrine dividers span the
  row. An economy strip sits above the send tabs: lumber (+1 · 500 g), Shrine
  (→ next level · 1🪵) and the second-element licence with its picker
  (`renderEconStrip`, delegating to `buyLumber`, `upgradeShrine`,
  `licenseSecondElement`). The BUILD tray no longer carries the licence, lumber
  and shrine rows; the dock's Shrine tab is gone (the strip has it). The locked
  BUILDER 2 tab opens the strip. The SUPPORT · RESERVED tab is removed.
- Tower cards show name, numbers and price; the armour line and imbue line
  appear on the chosen card only.
- Fix (same day): the BUILD tray's tower rows collapsed to 48 px and their text
  spilled over the next row once they stopped being flex-centred; the list's grid
  rows are `max-content` again (rows 105/63 px, none overflowing).
- Top-bar contract: the phone HUD is a two-row grid by design, so R1 now holds per
  row (`hudContractReport`); it reported R1 on every phone render before.
- Measured at 390×844 (arenaaudit.js), before → after: BUILD controls 14 → 10,
  under 44 px 4 → 0; send cards per row 27 → 3, card height 341 → 103 px,
  horizontal scroll yes → no; tower tap: chip open + tray closed → tray open, chip
  closed, one action set, prose hidden; creep tap: chip → ENEMY tray; HUD contract
  R1 → clean; no page errors; teamboard.js PASS.

## November 9, 2026 — Lobby: tap a seat (Claude, redesign phase 2)

- The board guide is the seat control. Tap a tile to change who sits there (host or
  offline: computer → open → closed, open seats only in a room); a guest taps an open
  seat to sit in it; a connected player is never moved by a tap. The 1/2/3 size
  pickers sit in each band's header. Element, lane, position and ready state are on
  the tile, so the per-seat `<select>` rows are gone. Header: Leave, title with the
  setup line, Share (copies or shares the invite link). Room code and connected
  count in a row. All 13 element chips in one 7-column grid above the fold. Ready
  and Start sit in a sticky foot; a guest sees a status line instead of a dead
  button. New: `lobbyCycleSeat`, `lobbySeatCycle`; rewritten `lobbyBoardGuide` and
  the `renderLobby` template; `lb-leave`, `lb-share`, `data-lb-cycle` handlers.
- Fixed: leaving a lobby never cleared `lobbyPhase`, so a room created afterwards
  rendered into a hidden overlay (`leaveMatch` now calls `closeLobby`).
- Phase-1 follow-up: Map builder and Build hub moved from the home screen into
  Settings (home controls above the fold 9 → 7).
- Measured at 390×844 (lobbyaudit.js), before → after: visible controls solo 13 → 10,
  2v2 12 → 11, host 14 → 12, guest 8 → 3; tap targets under 44 px 13 → 0; element
  chips above the fold 10 → 13 of 13; taps to change a seat 2 → 1; Ready in the
  bottom quarter of the screen no → yes on every view; two-client room: both ready,
  host Start enabled, match starts on both; teamboard.js PASS; no page errors.

## November 9, 2026 — Home screen: play first (Claude, redesign phase 1)

- The setup is a "Next match" card: element and a one-line summary of mode, team,
  rival and lives, with one Change control that folds the four selects out. Play is
  a 56 px button under it; "With a friend" folds out the multiplayer panel and
  "Daily gauntlet" the gauntlet card. The element is picked in one place, a row of
  72×84 chips; the duplicate element toggle is gone. Settings sits by the wordmark;
  the version pill moves to the foot. The changelog card starts collapsed.
- Measured at 390×844 (homeaudit.js), before → after: controls above the fold
  9 → 7; element pickers 2 → 1; tap targets under 44 px 5 → 0; taps to play the
  last setup 1 → 1; taps to change element and play 2 → 2; no horizontal overflow;
  no page errors. teamboard.js PASS.
- Changed: the race-screen markup, `renderWhatsNew` (collapsed by default),
  `renderRaceDetail`'s close (no longer hides the element row), `renderRaceCards`
  (unlocked count), new `renderSetupSummary` and the fold-out handlers. The
  `#race-card` toggle no longer exists; `commitRace` still updates
  `#race-card-symbol`, `#selected-name` and `#selected-desc`.

## November 5, 2026 — Wind element, ported from Abdy's branch (Claude)

- Abdy's Wind builder (`test/sites-shared-arena-20` at `b484ca7`, 2026-11-03) ported
  function by function: `races` and `TOWERS.wind` (Wind Needle chassis 10 g; Gale,
  Razorwind, Vortex, Tempest as fittings), `weaponCost` (chassis pays the difference),
  `ATTACK_PROFILE.wind` (Pierce), `rankNeed` (wind counts as splash), `DEFAULT_RACES`,
  `moveAlong` (wind slows), the `WIND` table and `windRoute` / `windTunnel` /
  `windOpenCells` / `applyWindSlow` / `windPush` / `resolveWindShot`, the dispatch at
  the top of `resolveProjectileHit`, Shatter counting wind slows, Vortex riding the
  mace-pulse path in `fireNinjaPulse` / `updateTower` / `updateProjectile`,
  `aiWeaponTier`, `drawCreep`, `towerAction`, `weaponPanelHtml`, `effectiveDps`.
  Not ported: anything from SHARED ARENA; multiplayer code untouched.
- Checks: `node --check`; the 88-test suite plus Abdy's three Wind regressions 91/91 on
  this file; `tools/harness/teamboard.js` PASS; phone-size solo smoke (Wind chip in the
  lobby, rack prices 40/90/90/275, all four fittings, creeps slowed, no page errors).
- Known, pre-existing: `hudContractReport()` reports R1 (two centred rows) on this
  lineage's phone HUD, with or without Wind; same on the previous build.

## October 31, 2026 — Teammate towers survive a seat-list mismatch (Claude)

- `mpSnapOf` tower rows carry a 16th field: 1 = the sender's own tower, 2 = anything
  else on its half (computer ally, copy of a teammate's). `mpSyncTeammateTowers` trusts
  that mark and falls back to the lane-colour comparison only for rows from an older
  build. Reproduced: with the guest alone disagreeing on lane colours the old build
  mirrored zero teammate towers both ways; the new build mirrors all of them.
- `mpDiagnostics` adds a "teammate sync" line: per seat, rows received, rows that are
  theirs, placed / kept / blocked, bad rows, and the sim second of the last snapshot.
- `tools/harness/teamboard.js` on `main` is the two-client check; it must print
  RESULT PASS on any multiplayer change.

## October 25, 2026 — Computers build up, send harder; Random element (Claude)

- Computer breadth target ends at 24 towers (was 64 in Classic); after that the build
  tick buys tier upgrades. `AI_UPGRADE_PERIOD` 5.5 → 3, four upgrades a tick, and a
  tier upgrade needs 70% of the purse in hand instead of 50%. Measured before: in a
  2v2 at nine minutes the rival had 50 of 107 towers at tier 0 and the friendly
  computer 45 of 45.
- From Abdy's review of PR #9 (2e0e249), ported here: `mpLobbyRaceId()` carries a remembered
  Random into seat, hello, config and sit messages until the match starts; the AI's
  timed-out/finishing fallback searches the whole eligible family at single-pack cost
  and shrinks the burst to what it can afford.
- `aiSendPressure`: attackers one body a lane, one pressure turn in six, at least 45 s
  between attacker purchases per computer (a Brutal rival sent five attackers in six
  minutes; now one in eight).
- `desiredAiShrine`: Classic `simTime/120`, waves `wave/4` (was /210 and /7). Send
  gate 10 s / wave 1 (was 20 s / wave 2). Cadence 7/5 s Classic, 12/8 s waves (was
  12/8 and 20/12). Opening economy share .45 (was .35), steady pressure share .50
  (was .40). Economy buys three tickets a cycle (was twelve in pressure mode). A
  pressure fund saving for a body for more than 40 s sends the strongest affordable
  body instead. RIVAL defaults to Brutal.
- Lobby: `lobbyPickRace('random')`; `randomRace` remembered in the profile; the host
  resolves every human `random` seat in `mpHostStart` before the roster is locked;
  guests adopt their seat's element from the `go` packet (`commitRace(race, true)`).
- Tests: ChatGPT's suite 86/86 with two fixtures moved to the new Shrine schedule
  (`desiredAiShrine` sample points; the large-purse test at 400 s instead of 650 s)
  and the wave-gate test's "before" check at wave 0.

## October 20, 2026 — Teammates build on one board (Claude)

- `mpSyncTeammateTowers`: a friendly human seat's snapshot becomes ally towers on
  this board (`owner:'player'`, `allySeat`, `remoteSeat`), kept in step as they
  build, upgrade and sell; copies are never published back out; a copy that fell
  here stays down until the teammate sells or rebuilds that cell.
- Developer mode: "Copy multiplayer diagnostics" (room, transport, roster, peers,
  snapshots received, towers on this board).

## October 19, 2026 — Running-match team ownership

- Locked player team/seat identities from the ready roster at match start.
  Late seat requests and lobby edits cannot switch teams during play.
- Sends identify their source seat and target seat. Same-team attacks, unknown
  sources, mismatched ownership, and messages for another match are rejected.
- Computer attacks relayed by a human host retain the computer identity, so
  the receiving teammate no longer sees the host's name as the attacker.
- Computer leaks update seat leak counts before shared life synchronization;
  synchronization no longer restores the computer life pool after a leak.
- Bot leak counts publish directly and monotonically without double-counting.
- Teammates receive the same match result; opponents receive the inverse.
  Final life counts accompany the result and received results are not echoed.
- Runtime regression checks use the actual match-start function, purchase
  action, sends, leaks, and win/loss handling in two separate client VMs.

## October 19, 2026 — Stable Ready checks and reliable lobby messages

- Heartbeat, roster, and Ready messages patch readiness text in place instead
  of rebuilding buttons during a tap.
- Guest Ready/Unready choices show syncing until the host acknowledges them.
  Unacknowledged requests retry once per second.
- Per-request sequence numbers prevent duplicate or out-of-order requests from
  reversing a later choice. Host state versions reject stale lobby snapshots.
- State heartbeats carry the roster, allowing a lost roster update to recover.
  A real roster/race change cancels pending consent and requires fresh Ready.
- The host's team-up control is disabled when humans already face computers
  together, preserving checked Ready states.
- Connection grace is 30 seconds. Missing players and unchecked players still
  block the host from starting.
- Start packets repeat for up to 30 seconds until acknowledged. Repeated start
  packets acknowledge again without starting a second match.

## October 19, 2026 — Correct teammate labels and lobby position guide

- Fixed the income panel's old two-player assumption: the other connected
  player was always displayed under THEIRS, even when seated as a teammate.
- Multiplayer team lists now come from the same roster as matchmaking and
  send targeting, including both computers in a two-human vs two-computer game.
- Added a host button, Play together vs computers, to repair an existing lobby
  and require fresh Ready checks from everyone.
- Added a lobby board guide showing names, colors, and west/centre/east positions.
- Team list accents match lobby seat colors instead of builder colors.
- The panel explicitly labels the top watched board TEAMMATE or OPPONENT.
- Watched route colors follow the watched player's team. Income is read per seat.
- Added a two-client regression that joins, checks Ready, starts a 2v2,
  and verifies teams, target seats, lobby colors, and rendered team labels.

## October 19, 2026 — Lobby teams, slots, and colors

- New rooms use the selected team size instead of reusing a previous roster.
- The host claims the first friendly slot before guests arrive. A second player
  joining a fresh 2v2 sits beside the host against two computers.
- Guests wait for their assigned roster before opening the lobby, regardless
  of config and ready packet arrival order.
- Connected human slots cannot be silently closed or converted to computers.
- Seat colors stay consistent across the lobby, local board, and Watch controls.
- Watched towers, creeps, beams, and effects preserve west/east columns.
- Closed slots retain their original network identities for sends, snapshots,
  and shared team life accounting.

## October 19, 2026 — Adaptive computer attacks

- All computers on both teams send independently from their own purses,
  including teammates in Classic Wars while the wave counter stays at zero.
- Computers track actual send kills and leaks. Four recent failures of a unit
  stop further economy purchases of that unit.
- Failed attacks shift gold toward pressure. Stopped current-tier sends can
  bring the next Shrine upgrade forward from its usual schedule.
- Counter selection considers visible defending towers, armor matchups,
  penetration, air coverage, splash, and previous successful leaks.
- Stalled attacks save for two purchases and release them together down both
  lanes. Low opposing lives trigger three-purchase finishing bursts.
- Planning considers six income cycles so computers can field an attainable
  counter rather than wait indefinitely for an expensive Shrine-5 unit.
- Computers keep preparing pressure bursts even when every available unit has
  previously been stopped. Useful attacker damage to towers counts as progress.
- After the initial six-tower opening, defense/economy/pressure budget shares
  are 30/30/40 normally, 25/15/60 when stalled, and 20/5/75 when finishing.
  Entering an aggressive mode redirects 75% of banked economy money to attacks.
- Computers pay normal gold and lumber prices. Swarms spawn all their bodies;
  attacker purchases charge lumber and earn fractional lumber income.
- Multiplayer AI sends report kills and leaks to their sender. Duplicate
  results and reports from an unexpected peer are ignored.
- Computers repair destroyed spiral cells and continue upgrading completed
  mazes. Upgrades stay within the purchasing computer's own towers.
- Tech computers fit a weapon mix with one Target Painter per seven placements.
  Ninja computers can use all seven weapons. Chassis and fittings are paid for.
- Send prices, income, unit stats, time-independent HP, and difficulty income
  multipliers were preserved.

Validation: 69 behavioral checks passed for the gameplay release. A controlled
combat test uses actual movement, targeting, projectiles, damage, and leaks:
six Tech Bolt Platforms stop four Miners, then the computer upgrades its Shrine
and sends a paid Ram Hulk burst that causes life loss against the same defense.
A separate 20-minute economy/construction simulation verifies all five
computers reach Shrine 5 and send Shrine-5 units without overspending.
These checks do not establish overall balance or device performance. Live
multiplayer and mobile gameplay still need playtesting.

## October 19, 2026 — Hit-earned ranks and send ordering

- Landed attacks earn tower ranks from rank 0 through rank 50 without requiring
  a purchased unlock. One volley or pulse counts once; kills and periodic
  damage do not add extra hit credits.
- Optional **Finish Rank** completes remaining progress immediately. Ranks 1–3
  use gold; later ranks use lumber. Resources never auto-spend, and actual hits
  are recorded separately from purchased progress.
- Each of ranks 1–3 adds 10% base damage, 0.5 range, and 0.1 attacks per second.
  Later ranks add 0.1% base damage each and another 1% every five later ranks.
- Incremental thresholds start at 100 hits. Splash follows 100 × 1.5^n;
  other towers follow 100 × (n + 1)^2, where n is the current total rank.
- Paid finishing costs the existing gold price for ranks 1–3. Each rank 4–10
  costs 1 lumber; 11–20 costs 2; 21–30 costs 3; 31–40 costs 4; 41–50 costs 5.
- Tier upgrades and weapon changes preserve earned ranks and partial hits.
  Bulwark retains its own expertise progression.
- Sends, Attackers, and Flying sort by Shrine tier, then highest income ROI.
  ROI is income per cycle divided by price; attackers use lumber for both.
- Cards show ROI percentages and payback cycles. Shrine headings independently
  collapse and expand within each main send tab. Keyboard shortcuts follow the
  displayed unlocked send order.

## October 18, 2026 — Spiral mazes and combined builder test

- Computer mazes follow the uploaded square-spiral reference, mirrored between
  teams and separated by each seat's build zone. Inner corridors stay open;
  placement checks both entire ground routes before charging gold.
- Ninja has seven weapons with distinct silhouettes and attacks: Fist double
  hits, Dagger penetration, Sword criticals, outward Mace pulses, aligned Spear
  piercing, distributed orthogonal Shadow pulses, and Shuriken.
- Shuriken targets ground or air; only an air-first hit bounces to another flier.
- Tech builds one Bolt Platform chassis and fits weapons from its rack. Bola
  Rig roots ground targets; Target Painter holds a mark until death or leaving
  range. Multishot retains three distinct full-power shots.
- Bulwark has core upgrades and one exclusive aura, advanced by its separate
  expertise ranks. Bulwarks cannot be imbued.
- Crystal formations link two to four adjacent same-owner towers. Choose one
  bonus: +15% damage, +15% attack speed, or +1 range. Switching is free. Chaos
  ignores armor value and class multipliers; Crystal does not reduce armor.
- Earth alone offers paid Fault Line or Tremor, both ground-only. Stone offers
  Frequent, Heavy, or Steady critical profiles.
- Every human, including the host, must check Ready before a lobby can start.
  Changed seats, builders, or settings invalidate readiness.
- All builders are unlocked for testing.

## Earlier releases

The home-screen changelog retains the September 3–7 release notes covering
team lobbies, records and leaderboards, fortified sends, AI teammates,
learning rivals, Frost, imbuements, undo, Survival, Poison, and Gravity.
Those entries describe their releases at the time; later changes above take
precedence.

## Still on deck

- Playtest the stronger adaptive sending pressure.
- Reassess Crystal balance, then test Earth and Stone against varied sends.
- Improve spiral efficiency further.
- Verify mobile layout, live multiplayer, performance, and overall balance.

## Changelog availability

The home-screen **Changelog** summarizes these changes and opens automatically
once for this release. Its full-notes link opens this file. This update adds
release notes and refreshes the offline cache; it changes no gameplay values.
