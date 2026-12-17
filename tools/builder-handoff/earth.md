# Earth | Seismic control

[Playtest and integration checklist](README.md)

Replace the six existing Earth choices in the web test build. A player shapes how the wave moves, lands fliers with Sandstorm and sets up fault intersections. **Seismic effects can hit natural ground units and temporarily grounded fliers only.** Check again at impact, including delayed pulses. Sandstorm is the anti-air attack. Grounding from Rainfall, Wind or another valid source also enables seismic hits.

| Slot | Tower | What the player gets |
| --- | --- | --- |
| 1 | Seismic Wave | A pulse under a target, with the strongest hit at the center and a stun on collision |
| 2 | Fissure | Directed cracks that form earthquake junctions |
| 3 | Quicksand | Progressive sinking, entrapment and delayed takeoff |
| 4 | Sandstorm | A 9-cell radius of erosion that brings fliers onto the ground path |
| 5 | Seismic Eruption | A targeted eruption, pressure vents along connected cracks and local aftershocks |
| 6 | Quake | Expanding fronts that trigger junctions and collide for guaranteed control |

Use this order for the first test. Preserve Earth as a separate element from Stone, Wood and Metal. Keep Seismic Wave at range 7 with a 30% slow for 1.5 s on ordinary ground mobs. Keep Sandstorm and Water's Rainfall at base radius 9, the three/four-axis requirement, aftershocks and the grounding interactions. The remaining numbers below are initial tuning.

## Seismic Wave

Center the pulse on the target cell. Cover the center, four orthogonal neighbors, four diagonals and four cells two steps straight out. This gives 13 cells with Manhattan distance at most 2. Resolve each mob once, then push radially from the center. For a mob exactly at the origin, use the incoming direction as a fallback. Stop at the last legal position if a tower or wall blocks the push. Apply the collision stun there.

| Distance from center | Base damage | Push |
| --- | ---: | ---: |
| Target cell | 150% | 1 cell |
| One orthogonal step | 100% | 1 cell |
| Diagonal or two straight steps | 50% | 0.5 cell |

| Target at impact | Damage factor | Push factor | Slow | Knockdown | Collision stun |
| --- | ---: | ---: | --- | ---: | ---: |
| Ground | 1× | 1× | 30% for 1.5 s | 0.4 s | 1 s |
| Grounded flier | 3× | 2× | 45% for 3 s | 1 s | 2 s |
| Flying | Immune | None | None | None | None |

The grounded multiplier applies to this tower. Avoid multiplying every Earth attack by three. Show a distinct center pulse and a short impact cue at the wall.

## Fissure and earthquakes

Aim within 7 cells. A crack advances up to 10 cells in one of eight compass directions at 8 cells/s. It stays active for 6 s and is one cell wide. At a common crossing, count only live cracks that have reached that point. Use one crack per source tower and one per undirected axis, with at least 45° between axes. East and west share one axis. Two lines cannot trigger an earthquake, even with another effect present.

Resolve simultaneous arrivals together. Three qualifying axes trigger an earthquake. Four produce one major event. Use a 4 s cooldown per junction. To allow a fourth near-simultaneous arrival, a short arming window is a tuning option. An eligible junction can be triggered by a passing Quake. Seismic Wave can amplify a valid junction by +25% damage, +0.5 s duration and +1 cell radius. Neither attack supplies a missing axis.

| Event | Radius | Duration | Damage factor | Slow | Knockdown | Aftershocks |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Earthquake | 3 | 2 s | 1.5× | 40% | 0.75 s | 1 pulse, radius 1, 20% slow for 1 s |
| Major Earthquake | 4 | 3 s | 2× | 50% | 1 s | 2 pulses, radius 2, 30% slow for 1.5 s |

Use a consistent base hit and attribution for a multi-tower event. Suggested baseline is the triggering Fissure's attack, with stable source order for ties. Aftershocks travel along the contributing cracks, even beyond the original circle. Snapshot those lines on trigger. Start 1 s after the quake ends and space pulses 1 s apart. Each deals 25% of the parent event's damage. A mob where several branches overlap takes one hit per pulse. Aftershocks cannot create quakes or further aftershocks.

## Sandstorm and Quicksand

**Sandstorm** deals sustained erosion damage in a 9-cell radius. Start with a hit every 0.3 s, 30% slow on ground and landed targets, and 15 hits to bring down a flier. Have it walk **3 actual path cells**. Count traveled segments, including fractional steps. Immobilization pauses progress. Use a seeded 3–7 s interval between grounding opportunities per mob. Show hit progress and the remaining grounded distance.

**Rainfall** also gets base radius 9 (currently 7). Preserve its damage, stacks, Mist threshold, grounded duration and cooldown. The current web test source uses a 4 s timer after 50 hits or 25 with Mist. Keep Sandstorm's distance counter independent of timed effects.

**Quicksand** lasts 6 s in a 2-cell radius. Treat overlapping patches as one continuous exposure. Earthquakes liquefy affected soil and accelerate sinking. Seismic Eruption in a patch produces a damaging mud burst and deepens sinking.

| Continuous exposure | Ground effect | Extra time grounded |
| --- | --- | ---: |
| Entry | Slow 15% | 0.5 s |
| 1 s | Slow 30% | 1 s |
| 2 s | Slow 50% | 2 s |
| 3 s | Trap for 1.25 s, with a 6 s cooldown | 3 s |

Quicksand cannot land a flying unit. A previously grounded flier stays down inside the patch. On exit, use only the highest stage reached, plus 2 s once if liquefied. For the first test, let this grace period run from exit and require **all** existing grounding conditions to clear before takeoff. A flier whose original timer expires in the sand exits a fully liquefied trap with 5 s left, even if two patches overlap. A remaining path requirement still applies. Avoid a fresh bonus every frame.

## Seismic Eruption and Quake

**Seismic Eruption** replaces the Volcano concept. Use rock and pressure effects. Aim within 6 cells every 3 s, hit radius 2 and launch for 1 s. Follow connected Fissures to open up to three secondary vents, each radius 1 at 40% of the main hit. At +1 s and +2 s, echo 20% of each site's own hit at its original radius and slow by 20% for 1 s. Deduplicate overlapping sites per pulse. An isolated tower still erupts and has both aftershocks. An earthquake can strengthen vent activity. Tune any Quake-triggered smaller eruption with a cooldown that prevents feedback.

**Quake** emits an expanding front in all directions every 5 s. Move at 5 cells/s to the board edge, respecting the defending half. Hit each eligible mob once per front. Start at 100% damage, then 75% from 5 cells and 50% from 10. When different fronts meet at a mob, use the incoming directions at the intersection. Opposed fronts launch for 1.25 s, perpendicular fronts stun for 1.5 s, oblique fronts knock down for 1 s. Parallel fronts traveling together add no control. Guarantee the control for eligible collisions, with a 2 s lockout per mob. Keep existing boss protections and record the angle tolerances used.

## Integration and acceptance

Review `earthImpact`, `earthStyle`, `batchAction`, the old splash/stun traits and the inspection text. For the first test, disable the old paid Fault Line/Tremor overlay on this lineup to avoid double hits. Keep Stone's options intact. Give the new towers distinct internal names, since `quake` and `sandstorm` already name reactions and Quake is also a bolt. Coordinate `groundFlyingMob`, `waterRestoreFlight` and `updateCreep` so an expired timer cannot lift a mob still held by terrain. Keep valid landing, path invalidation and checkpoint behavior.

- [ ] With base damage 100 before mitigation, check 150, 100 and 50 across the bands, 450 at the center for a landed flier, and zero for a flier that regains flight before impact. Check pushes into a wall, tower and open lane.
- [ ] Cross axes 0°, 45°, 90°, 135° at one cell. Compare three vs four sources, a duplicate source, expired lines, opposite directions and a junction still cooling down. Count the aftershock hits on a mob touching two branches.
- [ ] Test both radius boundaries at 9 and just over 9 without buffs. Land with Sandstorm and separately with Rainfall. Enter two overlapping patches, stop, move and exit. Confirm one release, a valid path and no permanent grounding.
- [ ] Test eruption with zero and four potential vents. See at most three vents and two non-recursive pulses. Cross two Quake fronts head-on, at right angles and in the same direction. Check the cooldown and boss handling.
