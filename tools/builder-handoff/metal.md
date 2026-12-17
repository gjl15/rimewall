# Metal | Extract, bleed and reuse

[Playtest and integration checklist](README.md)

Repeated hits lodge typed fragments. Lodestone pulls them out, causes bleeding and fires the recovered ammunition back. A Forge spends recovered materials to make hybrid shots. The player can use maze corners to redirect Silver shots and longer routes to increase bleed damage. Keep Metal's identity centered on materials and movement. Stone keeps its crushing critical hits and Earth controls terrain.

## Seven towers

| Slot | Tower | Behavior for the first playtest |
| --- | --- | --- |
| 1 | Iron Needle | Penetrating spikes embed iron (Fe) and build fatigue against Metal hits. |
| 2 | Silver Mirror | Silver (Ag) shots ricochet off eligible tower faces and set up critical hits. |
| 3 | Gold Gilder | Deposit gold (Au) and build gilding for vulnerability and a capped bounty increase. |
| 4 | Lodestone | Alternate attraction and repulsion. Extract fragments for damage and bleed, store them and fire them back. |
| 5 | Platinum Crucible | Use platinum (Pt) to strengthen secondary effects. Allow a cooldown-limited echo. |
| 6 | Forge | Select one unlocked alloy per Forge. Recovered fragments fuel each shot. |
| 7 | Metalstorm | Sweep a wide area with recycled fragments and redistribute their material effects. |

Treat slot order, material rates, damage, caps, adjacency and recipe tuning as playtest settings. Start with the four materials above. Every material needs a source of recoverable fragments so all six recipes can actually fire.

## Fragment lifecycle and damage

1. **Embed.** Track owner seat, material, fragment identity or count, and recycle count. Keep a per-mob cap. Repeated hits add fatigue. As a balance trial, at 10 stacks test at most 50% relative armor reduction against Metal and +30% Metal damage. Apply these modifiers only to the eligible hit. Leave the target's base armor intact.
2. **Extract.** Lodestone removes eligible fragments from the mob once, deals extraction damage, opens a bleed and reserves bounded storage for recovered material. Use a deterministic order for competing magnets. A full store or a dying host cannot duplicate ammunition.
3. **Bleed.** Damage equals **active stacks × damage per stack per cell × actual distance traveled**. Accumulate legal movement segments, including fractions around corners. At 5 stacks and 2 HP per stack per cell, 12 cells cost 120 HP. At 1.5 cells/s that is 15 HP/s. A stationary mob loses zero HP to bleed. Apply a finite lifetime or travel limit.
4. **Repel or forge.** Deduct ammunition once for each shot. Re-embedded fragments keep their recycle history. Limit re-extraction or decay the damage. Metalstorm uses the same accounting. For a first implementation, keep a single seat-owned ledger with a bounded contribution from each Lodestone and display available stock by material. Avoid consuming the last required pair in the same simulation step as a Forge fires.
5. **Resolve.** Clamp gilding and pay its bonus once through the existing death and bounty path. Preserve the distinction between sent and wave mobs. Rate-limit catalytic echoes. Echoes cannot create more echoes, multiply bounties, or mint fragments without a source.

**Distance policy for the first test.** Count voluntary travel. Keep real knockback and pulls as a separate balance switch. Always exclude landing snaps, teleportation, path corrections, cosmetic separation and network corrections. A root or stun stops movement bleed while the mob is motionless. When a movement tick crosses several path segments, use the sum of those segments and stop immediately on death, before a leak can register.

**Ricochet geometry.** Use eligible tower faces, a finite bounce cap and damage falloff. Reflect the incoming direction across the face normal, break simultaneous corner ties consistently, and track visited targets for a shot. Clear a face before it can be struck again. A shot in an open lane still hits its first target. Cap work in a tight corridor.

## Forge recipes

For the first test, two distinct adjacent material towers of the same player unlock a recipe. Use one active selection per Forge. Let different Forges choose independently. For the test examples, one recovered fragment of each type pays for one hybrid shot. Selection and unlocking are free. With either ingredient missing, wait without spending the other. Recheck on sale, replacement, upgrade or disconnection. Show the selected recipe, both stock counts and any missing requirement in Inspect.

| Ingredients | Recipe | What to verify |
| --- | --- | --- |
| Fe + Ag | Barbed Ricochet | Bouncing hits embed fragments and open movement wounds. |
| Fe + Au | Gilded Shrapnel | A fragment burst spreads gilding and bounty marks. |
| Fe + Pt | Catalytic Extraction | Extraction damage and the resulting bleed increase. |
| Ag + Au | Electrum | Reflections spread gilding and critical vulnerability. |
| Ag + Pt | Catalytic Reflection | A ricochet can echo an eligible secondary effect once, subject to cooldown. |
| Au + Pt | Noble Catalyst | Gilding builds faster and status amplification increases. |

## Integration and acceptance

Measure motion in `updateCreep` where actual movement occurs. Avoid a time-only damage-over-time entry. Apply fatigue in the damage calculation and gilding in the confirmed kill branch of `applyDamage`. Choose caps for storage, re-embedding, bleed, echo cooldown, bounce count, bounty and simultaneous Metalstorm effects. Record these alongside the test results.

- [ ] Follow a fragment through embedding, extraction, storage, firing and retirement. Two simultaneous Lodestones cannot take the same fragment. Selling or restarting cannot duplicate stock.
- [ ] Compare the same 12-cell route at two speeds while stacks remain active. Pause on roots, turn corners, teleport, push and recover a stuck mob. Repeat with low HP next to the exit and check exactly one kill and no leak.
- [ ] Test a straight lane, one corner and a narrow corridor. Replay a seeded shot and confirm the same face order, unique targets, falloff and bounded bounces.
- [ ] Exercise each recipe with the ingredients swapped, with one missing, and after selling a source. Test two Forges competing for one pair, then Metalstorm with an empty and a full store.
- [ ] Test simultaneous lethal hits, shared vine damage, an echo and a gilded mob. Confirm one capped bounty, no recursion and separate stock for each player on both phones.
