# Wood | A living maze

[Playtest and integration checklist](README.md)

Wood's towers work individually from the first placement. The first completed **Worldtree** activates one nutrient pool per player. All connected Wood towers gain the same damage bonus at the same moment. A player can extend the network diagonally along a maze or break a link by selling a tower. Keep ordinary legal building and mob path rules.

## Seven towers

| Slot | Tower | Behavior for the first playtest |
| --- | --- | --- |
| 1 | Thorn Tree | Regrow thorns, detonate a close ring, then send one piercing thorn two cells beyond the blast. |
| 2 | Rootbinder | Constrict a ground target, then rupture. The full 4-cell territory collects nutrients after activation. |
| 3 | Seedspitter | Infect ground or air, mature in stages and disperse to nearby hosts. |
| 4 | Vineweaver | Link up to four mobs for 5 s. The slowest sets movement speed and direct hits share damage. |
| 5 | Blossom | Release pollen and a light, wide leaf attack. Buff nearby towers and mark enemies. |
| 6 | Canopy | Fire the main wide-radius leaf barrage against ground and air. |
| 7 | Worldtree | Activate growth, pulse through connected root zones, send wide leaf attacks and trigger Flourish. |

Keep the Thorn Tree and Rootbinder footprints, root break conditions, diagonal links and capstone activation. The rates and damage values below are playtest settings. Set the lighter Blossom and Worldtree leaf counts separately from Canopy.

## Placement and shared growth

Use eight-way adjacency between completed Wood towers of the same player. Find components reachable from any of that player's Worldtrees. Roots can pass beneath paths and towers without claiming a square. The root and thorn **areas** use Manhattan distance. The network **links** allow diagonal contact. Leaf attacks use a broad circular field.

Try this pattern on open buildable cells. Coordinates are (row, column) relative to a local origin.

| Cell | Tower | Expected state |
| --- | --- | --- |
| (2, 2) | Worldtree | Starts growth |
| (3, 3) | Thorn Tree | Diagonal bridge |
| (4, 4) | Rootbinder | Collects even with no active trap |
| (5, 5) | Seedspitter | Inherits the same damage rank |
| (4, 6) | Rootbinder | Reaches the network via Seedspitter. Both territories cover (4, 5). |

With no other links, sell (3, 3) to disconnect the last three. Rebuild to restore the current rank immediately. A kill at (4, 5) while connected yields **5** territory nutrients once. Additional Worldtrees extend coverage and add their own production and pulses. A single shared rank applies even across separate connected groves. Selling the last Worldtree suspends collection and growth bonuses while retaining progress for that match.

| Event in an active network | Nutrients |
| --- | ---: |
| Kill inside at least one connected root territory | +5 per mob |
| Immobilized by roots | +1 per second |
| Germination | +2 |
| Infected host dies | +3 additional per host |
| Successful vine attachment | +1 |
| Worldtree production | +1 per second per Worldtree |

Rank **r** begins at cumulative nutrients **50 × r × (r + 1)**. Connected Wood deals **1 + 0.05 × r** times its ordinary damage. At 99 / 100 / 1,500 / 5,500 / 21,000 nutrients the bonus is 0 / 5 / 25 / 50 / 100%. Never spend nutrients on a pulse or multiply the rank by the tree count. Show rank, next threshold and whether a selected tower is connected. Leave optional speed/range milestones for a later balance pass.

## Tower behavior

**Thorn Tree.** Trigger only if a mob is within 3 cells. Attack speed controls regrowth. There is no ordinary projectile before the blast. Deal 100%, 75% and 50% of base damage at distances 1, 2 and 3. Continue outward in the selected target's direction for two more cells at 50% and 25%. A mob at distance 5 alone cannot trigger a shot. Check that the secondary thorn cannot double-hit a mob in the blast.

**Rootbinder.** Within 4 cells, immobilize for up to 3 s while dealing the full attack over that duration. Break at 3 s or when external damage reaches 10% of the target's maximum HP. Exclude its own constriction from that threshold. On either break, add one 50% rupture hit and give the mob 3 s root immunity. At 100 base damage a 1.5 s break deals 50 + 50, and a full hold deals 100 + 50. Never award a second kill on a dead host.

**Seedspitter.** Attach up to three seeds per host. During seconds 0–2, 2–4 and 4–6, deal 10%, 15% and 25% of base damage per second per primary seed. At 6 s or host death, disperse up to two weaker children per seed exactly once. Cap generations and active seeds. Try a bounded, nonblocking sapling lasting about 8 s from a mature seed. Record the chosen caps. Root-assisted germination, seed-carrying leaves and dormant seeds can follow once the baseline is stable.

**Vineweaver.** Use the slowest member's movement speed before vine effects. Copy 10% of direct damage to each other linked mob. A 100-damage hit on one of four yields three hits of 10. Tag shared hits so they cannot share again. Cap any group stop caused by a rooted member. Clean up death, separation and expiry.

**Blossom.** Periodic pollen clouds grant +15% thorn regrowth, +20% rupture damage, +25% seed maturation speed, +20% vine duration, +15% Canopy leaf frequency and +20% Worldtree nutrient production. Nearby other builders get +5% attack speed. Pollinated mobs take +10% Wood damage, yield extra nutrients and release pollen on death. Apply each buff once across overlapping clouds.

**Canopy.** Start with 24 leaves over 2 s in a radius of 6 cells. Each hit deals 8% of base, has its own 10% chance to crit at 2× and can hit up to two mobs per leaf. Concentrate more leaves in rings 1–2, fewer in 3–4 and the fewest in 5–6. Limit persistent fallen leaves if testing them. The 9-cell change to Rainfall belongs to Water.

**Worldtree.** Awakening Roots periodically damages mobs in connected territories, with extra damage against rooted mobs. Show visible growth as rank rises. **Flourish** runs for 5 s every 20 s without spending nutrients. Give Thorn Tree a second explosion, strengthen constriction and rupture, advance active seeds one stage, raise the vine limit to six, widen and strengthen pollen, raise Canopy to 36 leaves and add a Worldtree root pulse. Use one shared surge window per player.

## Integration and acceptance

Refresh links on completion, change of tier, sale, destruction and remote changes. Keep the rank separate from paid tower ranks. Check both `towerLiveStats` and the cached `towerStatsRO` path so Inspect and combat see the same buff. Count root-zone kills once in the definitive death path. Test `applyBolaRoot` and existing immunities alongside Rootbinder.

- [ ] Build the diagonal example. Confirm the path remains walkable, territories collect once and there is no production before Worldtree. Test disconnect, rejoin, second tree, sale of all trees, reactivation and restart.
- [ ] Test thorn distances 1 through 5, a lone distant target, early and timed root breaks, and a death exactly when a seed matures. Seed children and saplings stay bounded.
- [ ] Link four mobs. Check one transfer per recipient and no feedback. Overlap two Blossoms. Trigger Flourish, verify 36 leaves, then return to 24 with rank unchanged.
- [ ] Play Wood with Metal. During an immobilization, ordinary damage continues and movement bleed stops. On two phones, the other player's trees cannot grant, spend or inherit your growth.
