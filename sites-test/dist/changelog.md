## 2026-12-21 — Quake Sync 67

- Completed Quakes on the same riverbank fire together when they have a ground target in range. New towers join the next volley. Each side has its own cooldown.
- Put two Quakes directly opposite each other across a lane to center their collision on the path. Equally spaced third and fourth waves can join the burst.
- Each wave keeps its damage. Divide the volley’s total damage by the sum of the firing towers’ individual DPS to get the shared interval. Inspect shows that interval. Wave speed, river limits, stuns and collision bonuses are unchanged.

## 2026-12-18 — Roster Wars missions 66

- Choose Missions before starting to edit the six opening goals, add more, or change a deadline. In multiplayer the host sets the goals. Changing them resets Ready.
- Check Roster → Missions for your own progress and the post-match summary for results. A finished tower or income milestone counts immediately. Reserve goals check your balance when your side clears the named wave, after its payout.
- Each completed mission earns one star on the match recap. The normal wave rewards and economy are unchanged.

## 2026-12-18 — Sandstorm dust 65

- Sandstorm keeps the floating grains and light dust haze inside its radius. The curved wind lines are gone.

## 2026-12-18 — Quake ripples 64

- Cross Quake waves to amplify damage. Head-on arcs break and stun nearby mobs. Bring three or four waves together for Seismic Convergence. Waves still stop at the river.

## 2026-12-18 — Quake at the river 63

- Quake waves stop at the near riverbank and keep spreading over land. Mobs in the river are safe from Quake.

## 2026-12-18 — Sandstorm 62

- Sandstorms share one field of windblown sand. Combat effects are more translucent, overlapping Seismic Waves share cells and damage numbers stay clear.

## 2026-12-18 — Seismic Wave 61

- Seismic Wave traces 13 cells outward with translucent outlines. Overlapping pulses at the same center share one animation. Combat timing is unchanged.

## 2026-12-18 — Fissure aim 60

- Fissures aim at the mob’s position when fired. Cross cracks from three towers in one cell for an earthquake or four for a major quake. Each pair must cross at least 45° from parallel.

## 2026-12-18 — Wood projectiles 59

- Seven Wood towers now have distinct attack silhouettes, colors and movement. Reduced motion and particle settings still apply. Combat rules are unchanged.

## 2026-12-18 — Earth, Wood and Metal 58

- Earth now has Seismic Wave, Fissure, Quicksand, Sandstorm, Seismic Eruption and Quake. Cross three or four axes for earthquakes. Land fliers first. Sandstorm and Rainfall have a base radius of 9.
- Wood connects across edges and corners. Worldtree activates growth, adds 5% damage per nutrient rank and triggers Flourish. Inspect a tower to see its connection.
- Metal uses Iron, Silver, Gold and Platinum. Pair material towers beside a Forge and inspect it to choose an alloy. Add Lodestone to recover ammunition. Roots stop movement bleed.
- Initial playtest tuning. Use the same version on both devices and create a new room.

## 2026-12-04 — Water rework

- Ground-specialist Water towers hit air at 50% range; Mist restores full range for 3s. Mist grants the marking player's towers +10 percentage points crit chance, or +20 for Water.
- Whirlpool floods 12 surrounding cells; Water towers standing in puddles gain +1 range and +10% attack rate. Geyser and Tsunami leave 3-second puddle trails.
- Geyser now attacks a straight line with sequential eruption visuals. Tidal pushes 1 cell at 15%; Tsunami costs 350g, deals 150 damage, has 7 range and 2.2s interval, and pushes 2.5 cells at 40%. Pushes share a 3s per-creep cooldown.
- Rainfall: 12 damage, 0.3s interval, shared +0.5% damage per previous hit (cap +50%); 50 hits ground a flier for 4s (25 with Mist), 10s between grounding procs. No new cross-element reactions.

## December 1, 2026 — Tower Build menu

- Each tower in Build shows its emblem and full name. Tap to select it, or hold for its cost, combat stats and abilities. The stats stay open until dismissed. Keyboard players can focus a tower and press F2.

## November 27, 2026 — Roster Wars with Classic sends

- Sends places one-time Classic orders across both lanes. The quantity control cycles through 1×, up to 10×, and the maximum affordable with both currencies. Large orders deploy in batches.
- Roster deploys a recruit from each occupied slot every 10 seconds. Each human and computer starts with one slot. Each of the two additional slots costs 1,000,000 gold and 500,000 lumber.
- Every roster upgrade can continue beyond rank 10. Upgrades cost lumber and earn lumber each tick, including the bonus for Shrine levels. Selling returns half the gold and half the lumber invested in that recruit. Slot unlocks are permanent for the match.
- Build includes a one-click rank purchase for all eligible owned towers, including equipped Bulwarks. The phone’s Select button cycles through box, lasso and off.

# Roster Wars economy and faction waves — 2026-11-14

- Miner recruitment contributes 2 gold per 10-second tick; five contribute 10. Other recruitment income preserves the send table’s gold-per-second rate (25s to 10s). Existing base income remains separate.
- Every independent upgrade has ten ranks. Rank costs are 82% of the previous whole-gold price, rounded to whole gold. Health starts at 246g.
- Income per purchased rank is its original flat bonus plus Shrine level minus one. Shrine increases apply retroactively. Recruitment income does not receive this bonus.
- Selling refunds 50% of actual recruitment/upgrade gold spent, removes that slot’s eco, and preserves completed-wave eco.
- Neutral waves use the existing 30-second wave timer and 30-second initial delay. Per defender: 5 + round ground guards and exactly one flying dragon. Both armies wear gold with canonical red or blue accents.
- Combat HP, armor, speed, shield capacity and regeneration scale to 0.69 of the corresponding mirrored wave. Armor class, role and existing kill bounties remain. Air/ground type follows the new army composition.
- A team’s wave completes after all its neutral minions resolve, including queued spawns. Each player on that side receives +10 recurring eco and a one-time grade bonus. Sent roster units do not delay wave clear.
- Grade thresholds match Waves vs rival: S 0 leaks, A 1–2, B 3–5, C 6+. Cash pays 100/75/50/25% of (10 + 2 × wave), rounded down. Multiplayer host pays once; guests render authoritative rewards.
- Classic builders, automatic hit ranks and elemental synergies use their existing shared combat systems. Split children still divide HP and inherit personal stats without auras or recursive splits.
- Shorter edge notices replace large central grade notifications; toast stacks are bounded to two.

Validation: 249 behavioral checks passed, including Shrine upgrades, five-Miner income, all 100 rank purchases, wave counts/stats/rewards, existing Classic rules, splits, and simulated multiplayer with north/south hosts. Browser playtest verified recruitment prices, Shrine income labels and red/blue wave art. Physical-device multiplayer remains unverified.

---

# Roster Wars · November 14, 2026

- Five reusable slots deploy every 10 seconds. Upgrades add flat income and each has ten ranks. Selling refunds half the gold invested and clears the slot’s ongoing income.
- Split count follows rank. Children share the parent’s maximum HP, retain its personal combat stats and spawn without auras. Only one life can be lost to a group of siblings.
- Human players start with 2 lumber. Convert All buys whole lumber at 500 gold each.

## November 10, 2026 — LUMBER 43

- Each human player starts with 2 lumber and can license a second builder immediately.
- Convert All sits beside the single lumber purchase. It buys whole lumber at 500g each and keeps the remaining gold.

## Wind FX 42

Needle and Gale retain their bolt motion with mint and aqua tints. Razorwind uses twin crescents, Vortex an expanding spiral, and Tempest crossing gold ribbons. A wind tunnel sends a colored stream along the exact maze cells it hits, including corners.

## November 8, 2026 — SYNERGIES 41

All 28 pairs of Fire, Ice, Poison, Electricity, Wind, Earth, Stone, and Gravity can react when towers belonging to the same player combine attacks, statuses, or terrain effects. The battlefield names the reaction when it triggers. These are initial playtest values.

Wind + Ice shatters a mob once per freeze, dealing area damage and leaving the target 35% slowed for 1.2 seconds after thawing. Fire + Wind ignites the five-cell maze tunnel for 1.5 seconds and burns mobs while they are inside. Gravity's freeze respects the existing immunity timer.

Refresh both players to SYNERGIES 41 and create a new room for multiplayer testing.

## Wind Icons 40

Each Wind tower now has its own icon in the build, upgrade, and inspect menus and on the battlefield. Needle uses a piercing arrow, Gale a backward gust, Razorwind cutting blades, Vortex a spiral, and Tempest an upward gust.

## Wind 39

Wind is available as a builder. Wind Needle upgrades into Gale, Razorwind, Vortex, or Tempest. Directional gusts spread behind their target in open ground and follow five maze cells toward incoming enemies in a confined corridor, gaining 20% damage and 25% slow strength. Vortex deals more damage nearby and slows more at its edge.

# Rimewall test build — changelog

## November 3, 2026 — ICE SLOW 38

- Ice hits refresh the normal 40% slow for 1.6 seconds during freeze immunity after a mob thaws. Frost stacks cannot accumulate during immunity.
- Freeze duration remains 1.2 seconds, with immunity ending 3.5 seconds after freeze starts. Active freezes and the boss’s 80% deep chill cannot be extended by these hits.
- All players should refresh to ICE SLOW 38 and create a new multiplayer room.

## November 3, 2026 — GUEST CONTROLS 37

- Guest build/upgrade results and acknowledgments now travel together over reliable delivery. Missing tower updates trigger a full-board repair before accepting later acknowledgments; retries do not charge twice.
- Select All works while the selected tower is under construction. When a selected tower dies during an upgrade request, surviving owned towers still upgrade and remain selected. Other players' towers remain protected.
- More than 400 live creeps no longer causes the guest to discard the entire shared update, including tower changes and purchases.
- Multiplayer script updates use a versioned URL and network-first caching. Rooms require the same current release on every client. Refresh to GUEST CONTROLS 37 and create a new room.

## November 2, 2026 — ATTACKER FOCUS 36

Towers prioritize living tower-breaking attackers in range that match their air/ground restrictions. Existing target priority, Entangle rules and Tech marking apply within that attacker group; normal creep targeting resumes when no eligible attacker remains. Multishot fills its distinct target slots with attackers first; bounded Gravity pulses prioritize attackers for the lead hit and victim slots. Area shapes and secondary-hit coverage are retained. Already-fired projectiles retain their target.

Combat towers cannot upgrade into Bulwark Stakes, including batch and host-validated guest upgrade actions. Direct Bulwark placement and existing Bulwark upgrades are retained. No tower IDs, stats, prices or snapshot format change.

## November 1, 2026 — UNLIMITED IMBUEMENTS 35

Fire and Toxic imbuement DOT applications have no stack-count ceiling, for both Ninja and Tech. They no longer compete for the shared 30-effect budget. Fire retains 20% over 3 seconds and can kill; Toxic retains 10% over 4 seconds, its non-lethal floor and refreshing 60% slow. Each landed combo strike still applies its effect and earns hit credit; DOT ticks do not grant hit credit.

Expired stacks are compacted in one linear pass. Native Fire ignites retain their existing 30-effect limit in a separate budget and cannot evict imbuement stacks. The Poison race venom pool is unchanged. Host-authoritative snapshots continue to send health and a DOT presence indicator, rather than the stack array.


## October 31, 2026 — BATCH FIX 34

- Select All runs locally on both host and guest; subsequent group purchases still use host-validated tower ownership and resource accounting. Previously a guest kept one selected tower because the selection command ran only on the host.
- A sold/destroyed inspected selection dismisses the inspector instead of becoming a build preview. Guests dismiss immediately when the authoritative removal arrives. Remote actor processing cannot replace or dismiss the host inspector.
- Two-client regressions reproduce both original failures and verify selection size, all three purchased ranks, one charge per owned tower, excluded teammate towers and preserved host inspection after a guest sale.
- Phone browser QA confirms selecting three Frostflicks, one upgrade for the displayed 15 gold, retained batch-sale confirmation and a clear Map after the sale. Physical-device multiplayer playtesting remains separate.


## October 31, 2026 — MENU CLOSE 33

Closing tower details now clears inspection, returns the phone tray to Map, and keeps the inspector dismissed instead of replacing it with a build preview. Background detail refreshes cannot reopen it; explicitly selecting another tower restores inspection. Desktop follows the same dismissal behavior.

Validation: 173/173 behavior checks pass, including phone/desktop close, repeated refreshes, and explicit reselection. Browser QA at 390px confirms the Close button removes the inspector and selects Map while detail refreshes continue at 10 Hz.


## October 30, 2026 — STABLE UPGRADES 32

- Patch inspector text and attributes in place during hits, ranks and resource updates. Keep button nodes, rack heights and scroll positions; reuse observers for unchanged rack rows.
- Use replaceable onclick handlers for native tower actions, and the single shared delegate for imbuements, preventing accumulated or duplicate purchase handlers.
- Browser reproduction at 390px: previous build replaced the upgrade control on 121/121 hit refreshes and lost an 800ms held tap. The corrected control survived 146 refreshes; the held tap dispatched exactly one rank purchase. A separate imbuement tap dispatched exactly one purchase.
- Compact layout and combat values are retained. Physical-device Safari acceptance remains pending.


## October 30, 2026 — UI PERFORMANCE 31

- Batch upgrade-rack geometry reads and height/button writes once per animation frame. Scroll bursts share one pass across all racks; row-height-only observer notifications do not schedule another pass. Hidden/disconnected racks are skipped.
- Skip the hidden phone tactical minimap canvas, and avoid redundant hidden action-ring class mutations each frame.
- Compact spacing, full descriptions, side inspector placement and combat values are retained.


## October 28, 2026 — ATTACKER HP 30

- Reduce all four tower-breaking attackers' health by 20%: Sapper 1,400 → 1,120; Breacher 2,800 → 2,240; Wallbreaker 5,200 → 4,160; Siege Ruiner 13,500 → 10,800.
- Human and computer sends use the same values. Attacker health remains fixed, without Send Training, time, board-size or mode multipliers.
- Armor, attack damage, strike cadence, speed, Shrine requirements, lumber prices and recurring lumber income are unchanged.

## October 28, 2026 — COMPACT 29

- Apply the reviewed compact spacing across Build, Support, tower inspectors, shared upgrade racks, selected-enemy details and Settings. Text sizes, descriptions and values are retained.
- Build/Support trays fit their contents within the height limit and clear the HUD. On short screens the whole tray scrolls, retaining every tower choice and action. Enemy details use a short content-height tray rather than a fixed 270px region.
- Upgrade cards do not stretch to match longer neighbors. Rows resize for the cards currently in view and expand when a longer description scrolls into view, resizes or changes.
- Sends, Flying and Attackers share a 166px phone tray, clamped on short screens. A compact header grid and price/income spacing preserve card information.
- Main tower actions, support actions and rack arrows remain at least 44px tall. Tower side placement and horizontal scrolling retain their existing behavior.

## October 28, 2026 — COMBO 28

- Fist Master rolls 50% for exactly two hits, 25% for exactly three hits and 25% for one hit. A single roll chooses the combo; extra strikes do not roll another combo.
- Every landed strike deals its full 20 base damage, triggers its imbuement and earns hit/rank credit. Combos stop when the target dies; the ×2/×3 marker shows the strikes that landed.
- Weapon cards and all tower inspectors describe the new chances. Initiate retains its 50% double-hit chance.

## October 28, 2026 — ICONS 27

- Initiate uses a hooded ninja-mask icon, distinct from Fist Master's clenched fist.
- Matching icons appear on the battlefield, build menus, Fist fitting card and tower inspectors, including rival inspectors.

## October 28, 2026 — COMPACT 26

- Sends, Flying and Attackers use the same 175px phone tray height, matching the previous Attackers tray in the phone preview. Short screens clamp the height to the available space.
- Send cards and Shrine dividers are another 10% narrower: 140.4px cards on phones, 133.2px on desktop, and 46.8px dividers. Smaller gaps, a price/income grid and clear g/🪵 income labels retain every value.
- The phone tower inspector is now fixed below the header at one side, never the bottom. It stays right while viewing the map's left side and left while viewing the right. A small center buffer prevents flickering. When the whole map fits, it sits opposite the selected tower.
- Inspector padding and gaps are reduced; action buttons remain 44px tall, and descriptions, ranks, stats, weapons and imbuements remain available.

## October 28, 2026 — SHRINE 25

- Sends, Flying and Attackers now sort by Shrine level first, then ascending cost. The same order is used by mixed menus, the Shrine upgrade preview and numeric shortcuts. Display order changes do not rearrange stable send IDs.
- Mixed gold/lumber prices use the existing 500-gold buy-lumber value for comparison, including current Send Training prices. Actual gold and lumber charges still appear separately.
- Mobile send cards narrow from 184 to 156 pixels; desktop cards narrow from 172 to 148. Shrine dividers are 52 pixels wide. Full names and income labels wrap, and ROI, payback, prices, income, HP, armor, class, speed and swarm counts are retained.
- At the left boundary of a zoomed battlefield, the phone tower inspector becomes a right-aligned panel, leaving the left edge accessible. Moving away from that boundary restores the usual tray. Wider touch layouts move their floating inspector right as well.

## October 28, 2026 — MOBILE 24

- The mobile bottom bar is Map, Build, Sends, Box Select and Lasso. The two selection tools replace Tower and Enemy and stay highlighted while armed; tap again to cancel or switch tools directly.
- Drag a box or loop around your towers to open their batch upgrade controls. Teammate towers are excluded, and cancelled gestures do not apply a selection or place a tower.
- A tap on the battlefield closes open phone panels first, without placing a tower or opening another panel underneath. Direct taps still inspect towers and enemies once the panels are closed.
- The small rival map strip at the top is hidden on mobile. The full battlefield and desktop overview remain available.

## October 26, 2026 — SCROLL 23

- Weapon choices use one horizontal row, with full descriptions and prices on each card.
- Swipe left/right or use the arrow buttons to browse weapons, imbuements and Bulwark upgrades. Keyboard arrows, Home and End work within a focused row.
- Imbuement cards have more room for their descriptions. Scroll position survives tower detail refreshes and purchases; navigation buttons stop at each end.
- Ninja damage, rank rules, upgrade prices and the shared 30-effect DOT cap are unchanged.

## October 26, 2026 — NINJA 21 approved test build

- Initiate is the 5-gold, 8-damage starting Ninja; Fist Master is a separate 5-gold fitting dealing 20 damage.
- Fist has a 50% second strike. Each landed strike triggers its imbuement and counts toward automatic ranks.
- Dagger deals 30 damage with 8 armor penetration; Sword deals 40 with its 30% chance of a 2.5x critical hit.
- Shadow deals 40 independently to every enemy caught in its cross; Shuriken deals 50 with one air-to-air bounce at 70%.
- Attacker lumber costs are Sapper 10, Breacher 20, Wallbreaker 30 and Siege Ruiner 50.
- Crystal formations respect individual ownership. Computers use the approved upgrade/send tuning and Random element choice from Gene's contribution.
- Fire and Toxic still share the existing 30-effect cap. The uncapped comparison is documented in the audit only.
- Refresh both players to the NINJA 21 badge and create a fresh room for multiplayer testing.

Newest changes appear first. Dates use America/Los_Angeles time.

## October 23, 2026 — Shared team battlefield (SHARED ARENA 20)

- Replaced independent human combat worlds in new rooms with one host-run
  battlefield. Every human and computer tower occupies that same world and
  attacks the same creeps. Waves spawn once for each team on the shared clock;
  the existing team-size wave load is retained. Each send purchase creates its
  two lane bodies once on the opposing half.
- Removed the Boards selector. Both teams' construction, sends and combat are
  rendered together at native proportions. The opening view fits the whole
  battlefield, and north/south positions stay canonical on every client.
- Human resources, upgrades, sales, undo, licenses, training and glyphs retain
  separate ownership. The host validates ordered player intents, acknowledges
  them, and rejects duplicate or foreign tower selections. Dropped commands
  retry without duplicate charges; full snapshots repair missed tower deltas.
- The host advances combat, pays income and awards bounty to the owning
  player. Guests display its state and interpolate moving creeps. Personal
  builder controls are restored after another player's action. Earth effect
  choices and the existing tower/rank/glyph fields are included in state.
- All computers send into the shared world, including sends that previously
  addressed a guest's independent defense. Their attack-outcome learning is
  retained. Team leaks and final results come from the one simulation.
- Moved individual team incomes from the right-side map overlay into compact
  header rows. The phone Sends tray now fits its contents, around 176px in
  portrait QA, instead of reserving 48% of the display. Tighter card spacing
  keeps prices, both income currencies, ROI, payback, HP, armor and speed.
- Shared state uses packed field tables, tower deltas and periodic reliable
  full refreshes. Routine moving-state packets use QoS 0; action messages and
  full recovery snapshots use QoS 1. Existing legacy protocol tests are kept.
- Corrected short landscape viewport fitting so the bottom of the shared map
  clears the mobile navigation. Long mixed-currency send cards retain room for
  their final income line in the shorter desktop dock.
- Verified 139 automated checks and two browser clients using the actual
  online MQTT relay, including Ready/start, allied construction, personal
  income and sends visible on the opposing half. Physical-device play remains
  the final confirmation. Refresh all devices and start a fresh room. The host
  must remain connected; host migration is not implemented.

## October 22, 2026 — Full-width multiplayer boards (FULL BOARDS 18)

- Replaced the compositor that squeezed complete human maps into colored
  columns. Each team now has one visible full-width board with native square
  cells. The north team stays north and the south team stays south.
- Added a compact Boards selector to view another human's independent defense.
  Teammate boards are read only; My towers and the home camera restore the
  local board and its build coordinates. Player colors retain lobby identity.
- Computers on the same team share their existing simulated board. Their
  towers draw together, with shared creeps deduplicated by identity. Terrain
  draws once, and the extra phone overview strip is hidden in live multiplayer.
- Removed the large zoom-scaled slot labels and the seat-width camera scaling.
  Board controls rebuild correctly after returning through a lobby.
- Shrine, glyph, balance and multiplayer ownership changes from SHRINES 17
  remain included. This changes presentation, not the independent human
  simulations or shared team life pools.
- Automated checks cover full-width rendering, local-only input, shared bot
  rendering, team ownership, ready/start and snapshot behavior. Mobile browser
  checks cover both team orientations, teammate viewing and 2v2/3v3 layouts.
  A real match on two physical devices remains to be confirmed. Refresh both
  devices to FULL BOARDS 18 and create a fresh room.

## October 22, 2026 — Shrines, glyphs and balance proposal (SHRINES 17)

- Implemented the agreed balance proposal: uncapped automatic ranks, standard
  requirements starting at 5 and splash at 100, one point per enemy damaged
  within an attack, no one-second credit throttle. DOT is excluded; beams use
  their attack cadence. Secondary effects share their attack's victim set.
- Ranks after 3 use fixed rank-3 baselines: +2% damage and +1% attack rate per
  rank, plus +5% damage at total ranks 5, 10, 15 and onward. Early rewards stay
  +10% base damage, +0.5 range and +0.1 attacks/sec each.
- Attackers use listed HP/armor and attack every 1 second. Ordinary tower HP
  doubles; Bulwark base HP does not. Existing normal-creep blocking stays 0.5s.
- Bulwark expertise is uncapped. Raw incoming strikes plus actual Thorns damage
  advance ranks, with no overkill credit. Above 3: +1% health per rank plus 5%
  every fifth total rank; armor, regen, Thorns and auras retain rank-3 caps.
  Optional expertise finishing uses ceil(next rank / 10) lumber, minimum 1.
- Send Training costs 100, 200, 300... lumber. Each level gives future regular
  sends +5% HP, +1% speed, +1 armor every two levels, +10% gold cost, and +1%
  gold income. All percentages add against base values. Attackers and automatic
  waves are excluded. Direct income from buying training remains undecided.
- Appended five sends each at Shrines 6, 7 and 8. Tier 6 is gold only. Tier 7
  costs gold plus 1/5/10/15/20 lumber and awards 0.01/0.05/0.1/0.25/0.5 recurring
  lumber alongside gold income. Tier 8 costs lumber only and grows lumber
  income. Each Shrine unlock still costs 1 lumber. New prices/stats are test
  tuning, listed completely in BALANCE_UPDATE.md.
- Support sells Aegis glyphs for 1,000 gold + 2 lumber. Each cast protects ALL
  towers owned by that player, including new builds during the same window,
  for one random 1–5 seconds. No stacking, 20s player cooldown, 5-charge limit.
  Shielded swings give no damage or expertise. No real-money system is active.
- Collapsible Shrine groups now cover desktop, phone rail and command sheet.
  Hidden send controls remain callable by shortcuts. Both income currencies
  and mixed prices remain visible, with fractional lumber accumulation.
- Multiplayer snapshots include ranks, Bulwark core/aura state, actual tower
  maximum HP, glyph duration and real creep armor/speed. Trained send messages
  carry the sender's training level, preventing defender upgrades from changing
  incoming units. Version 16's seat ownership fixes are retained.
- Refresh BOTH devices to SHRINES 17 and start a fresh room. Controlled tests
  pass; two physical devices and long-game balance still need play testing.

## October 22, 2026 — Multiplayer maze ownership (MAZE SYNC 16)

- Fixed a 3v3 ownership bug: the guest ran a second friendly computer, human
  board snapshots included friendly computer towers, and the friendly computer
  never received its own published board. This produced duplicate mazes and an
  empty slot on the other screen.
- The host now runs every computer and publishes a separate snapshot for each
  AI seat on both teams. Host and guest draw those same seat snapshots.
- Human slots include only that human's towers, creeps, and projectiles.
  Computer shots and impacts are tagged with their own seat and reflected into
  the wire coordinate system once, alongside their maze.
- Crystal formation links and bonuses are included in each board snapshot.
  Remote tower keys cannot read a matching key from the local Crystal cache.
- Snapshot data no longer repeats the whole opposing team in each AI seat.
  Canvas slot transforms are restored even if drawing fails.
- Added 3v3 regressions for all four AI seats, human/AI ownership separation,
  actual computer shots, north-team orientation, and draw-state restoration.
- Controlled side-by-side browser checks cover 2v2 and 3v3; real-device relay
  confirmation is still required. Refresh both devices to MAZE SYNC 16 and
  start a fresh room before testing.

## October 19, 2026 — Fixed lobby map positions (FIXED MAP 15)

- Both devices now show the same canonical map: northwest Red, north centre
  Blue, northeast Teal; southwest Purple, south centre Yellow, southeast Orange.
  In 2v2 the middle slots are unused. Teams keep their lobby half.
- Human players still defend independent boards and share lives with their
  team. Each complete human board is displayed inside its own coloured slot;
  the host's shared computer board keeps its original west/centre/east lanes.
- Removed the automatic teammate mirror in the upper half, which could draw
  over the host's live computer towers and creeps. Each active slot now has
  a distinct coloured area, name and position on the map.
- Map slot controls focus an existing position rather than relocating a board.
  The phone's small map strip shows the fixed map overview.
- Pointer coordinates, drag builds, and box/lasso selection map back into the
  local defense board. Other slots cannot build or sell local towers.
- Board snapshots retain seat ownership and match identity; combat effects
  are stored per seat. Closed or departed slots do not relocate the remaining
  map areas during the match.
- Computer snapshots also carry their actual builder and income. The guest
  no longer substitutes an unplayed local computer's placeholder stats.
- Tests cover identical layouts on both clients, all six colours, coordinate
  round trips, local-only build input, and opponent-only sends after focusing
  every slot. Real-device confirmation remains outstanding.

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
