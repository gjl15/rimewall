# Rimewall | Earth, Wood and Metal playtest

Gene, please implement these three changes in the web game and post the build link and revision when each is playable. The goal is to try them individually, then in pairs on two phones, before you decide what goes live at the root.

| Work item | First thing to try | Where to find the rules |
| --- | --- | --- |
| Rework Earth • 6 towers | Use Sandstorm to land a flier in Quicksand, then hit it with Seismic Wave. Cross three and four separate fissures. | [Earth](earth.md) |
| Add Wood • 7 towers | Connect a diagonal maze to a Worldtree, then sell the bridge and reconnect it. | [Wood](wood.md) |
| Add Metal • 7 towers | Extract fragments, stop and restart the bleeding target, then fire all six alloys. | [Metal](metal.md) |

The three briefs describe the intended mechanics. Values marked as playtest settings are starting points. Choose missing costs, damage and cooldowns against the current economy, and record the values used. This branch contains reference calculations and tests. It leaves both game entry points unchanged.

## Integration map

The [reviewed web source](https://github.com/gjl15/rimewall/blob/cbef2b15ab40d5f3ebce98b2c77f376729403ee8/test/index.html) was on `main` at `cbef2b15`. Pull current `main` before editing. Follow [Gene's web test workflow](https://github.com/gjl15/rimewall/issues/8#issuecomment-6537924366) for each feature. Work in `test/index.html` and use [the hosted test build](https://gjl15.github.io/rimewall/test/) for phone checks. Keep root promotion separate. These briefs describe new work, so there is no older game file to copy or swap in.

- **Registration.** Keep the `earth` identifier and its place in `races`. Append `wood` and `metal` so existing numeric race indices and partner tiers remain stable. Register their `TOWERS`, `ATTACK_LABELS`, visuals, cards and Inspect information. Check first and second picks, tier changes, ranks, refunds and sales. Keep the existing store rules. Initial suggestion for the two new elements is neutral armor-class multipliers while testing their innate effects.
- **Interactions.** Keep existing reactions and specialist towers working. `buildSynergy()` enumerates `SYN_KIT` pairs. Adding a kit generates many combinations. Keep new pair content separate from these base builder tests. Check the chart and any missing-pair fallbacks. Stone retains its own critical-hit profiles.
- **Ownership.** The teammate mirror can use `owner === 'player'` for several seats. Use a seat-aware key (see `waterSeat`) for nutrients, fragments, settings and kill credit. Preserve per-phone simulation. Mirror non-derived choices such as Forge recipe in `mpSnapOf` and `mpSyncTeammateTowers`, keeping the previous row indices intact. Test a sale and rebuild on the same tile between snapshots.
- **Combat.** Use simulation time, seeded `rng()` and stable ordering. Restrict hits to living mobs on the defending half. Use `applyDamage` and the existing death and reward path. Attribute secondary hits to the right tower, avoid duplicate attack credit and stop processing dead targets. Discard stale state on restart. Changes to terrain effects must preserve the legal route, checkpoint order and build-overlap checks.
- **Performance.** Limit persistent effects and use nearby targets for local attacks. Compare a crowded maze with the same seed and spend on the previous build. Record leaks, bounty, attack counts, active effects and phone frame time. Check Wood roots and Earth displacement against Metal bleed.

## Checks to return with each implementation

- [ ] Run the builder's scenarios on the actual game. Cover a mixed ground/air wave, a boss, a long wave, selling, restarting and the previous builders. Record tuning and unresolved cases.
- [ ] Check the inline script with `node --check`, the web behavior suite and `git diff --check`. Try the build menu and inspector at 390 × 844. Confirm `enforceHudContract()` stays clean.
- [ ] Run `node tools/harness/teamboard.js test/index.html` and check for `RESULT PASS`. Verify new choices and ownership on two devices as well.
- [ ] Update `RELEASE_NOTES` and `test/changelog.md`. After web rules or balance change, run `node tools/port/export.js`, commit the resulting `unity/spec` diff with the web change, and run `node tools/port/export.js --check`.
- [ ] Reply on the matching issue with the PR, playable URL, commit, changed functions and results. Flag any phone checks still pending.

## Executable examples

From a checkout of this handoff branch, run

```sh
node --test tools/builder-handoff/rules.test.cjs
```

[Reference functions](rules.cjs) and [test cases](rules.test.cjs) exercise the calculations in isolation, with no dependencies. They give expected results to compare with the implementation. They do not run a match, import the browser game or change a deployment.
