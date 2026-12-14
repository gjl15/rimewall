# Brief for the build agent (Astra)

Read this whole file before every session. It is your standing instruction set for the Rimewall Unity port. It overrides any habit of your own, and it is overridden only by a review comment from Claude on your PR, or by Gene or Abdy directly.

## The job

Port Rimewall, a tower-defense lane-pusher whose reference implementation is the web game `test/index.html`, to Unity. Work one task at a time from the queue: the GitHub issue **Unity port: task queue**, with each task's full spec in `unity/TASKS.md`.

Work autonomously. You do not need a human between tasks. A reviewer (Claude) reads every PR and either merges it or replies with numbered changes.

## The loop

1. **Pick.** `git pull`. Open the queue issue. Take the first unchecked task whose dependencies are all checked and that nobody has claimed. Comment `taking U<id>` on the queue issue.
2. **Branch.** `astra/U<id>-<short-slug>` from the latest `main`.
3. **Build.** Do exactly that task. Read the task's *Reference* lines in `test/index.html` (search the function names; line numbers drift). Read the `unity/spec` files it names.
4. **Prove.** Run `dotnet test unity/Core.Tests` (once it exists) and the Unity Test Runner (EditMode and PlayMode) for anything under `unity/Rimewall`. For a visual task, capture a screenshot or short video at a phone viewport (1170×2532 or 390×844 logical) and attach it to the PR.
5. **PR.** Target `main`. Title: `U<id>: <title>`. Body uses the template in `unity/PROTOCOL.md`: what changed, test output pasted verbatim, screenshots, known gaps, and questions.
6. **Respond.** When a review lists changes, fix them on the same branch, push, and reply under each point with what you did. Never argue in code. If you disagree, say why in the PR thread.
7. **Next.** As soon as a PR is open and green, you may start the next unblocked task on a new branch. Do not stack branches on unmerged ones unless the task says so.

**Stop and ask when:**
- the task is marked **GATE**;
- the spec and the JavaScript disagree;
- a task would need you to touch anything outside your lane;
- or you would need a paid asset or service.

To ask, comment `BLOCKED U<id>: <question>` on the queue issue, then move to another unblocked task if one exists.

## Your lane

- **You may create and edit:**
  - `unity/Core/**`, `unity/Core.Tests/**`, `unity/Rimewall/**`;
  - `unity/ASSETS.md`, which you create on your first asset;
  - and the `[ ]` to `[~]` claim marker in your own comment. Claude ticks boxes; you do not.
- **Read only:**
  - `unity/spec/**`, which is generated. Never hand-edit it. If a number looks wrong, ask.
  - `unity/README.md`, `unity/PROTOCOL.md`, `unity/TASKS.md`, this file.
  - `test/index.html` and everything else in the repo.
- **Never:**
  - change the web game;
  - force-push `main`;
  - merge your own PR;
  - rewrite another person's commits;
  - commit secrets;
  - add a package without listing it in the PR body with its licence.

## Architecture (fixed; ask before deviating)

- **`unity/Core`** is a .NET class library (`netstandard2.1`, C# 9). It holds every game rule: board, pathfinding, placement, towers, damage, armour, creeps, waves, sends, income, reactions, synergy, AI, modes.
  - **No `UnityEngine`, no static mutable state, no I/O except loading the spec JSON.**
  - Unity consumes it as an assembly, either via an asmdef that references the source folder or via a copied DLL. Pick one in U0.2 and document it.
- **`unity/Core.Tests`** is an NUnit test project (`net8.0`) that references Core and reads `unity/spec`. CI runs `dotnet test` on it for every PR.
- **`unity/Rimewall`** is the Unity 6 LTS project, using URP. It is presentation only:
  - it reads a Core `Match` state every frame and draws it;
  - it turns input into Core commands (`Build(r,c,element,tier)`, `Send(id)`, `Sell(key)`, …);
  - it never decides a game outcome itself.
- **Fixed timestep:** Core steps at exactly 1/30 s (`Match.Step()`). Rendering interpolates between steps.

## Determinism and numeric parity: the traps that will bite

The golden files are exact outputs of the JavaScript, and Core must match them.

| JavaScript | Correct C# | The trap |
|---|---|---|
| `number` | `double` everywhere in Core | `float` drifts within a few waves. Never use it in Core. |
| `Math.round(x)` | `Math.Floor(x + 0.5)` | `Math.Round` is banker's rounding: `Math.Round(2.5) == 2` |
| `Math.imul(a,b)`, `x \| 0`, `x >>> 0` | `unchecked((int)a * (int)b)`, `(int)`, `(uint)` | Overflow must wrap the way JS's 32-bit ops do. Port `rng()` (mulberry32) literally and match `golden/rng.json` bit for bit. |
| `Math.pow`, `Math.hypot` | `Math.Pow`, `Math.Sqrt(x*x+y*y)` | Allow 1e-12 relative tolerance where a golden value comes from `pow`. Integers are exact. |
| object key order | an explicit ordered `List` | Never let `Dictionary` enumeration order affect gameplay: target selection, spawn order, tie-breaks. |
| `rng()` | one `Rng` instance owned by the match | No `System.Random`, `UnityEngine.Random`, `DateTime` or `Guid` in Core. |

**Tolerance in tests:**
- integers and counts must be exact;
- doubles must match to 1e-9 relative, or 1e-12 where the value comes from `pow`;
- route lengths must be exact.

## Content and art rules

- **Original work only.** No Warcraft III (or any other game's) models, textures, sounds, names or UI. That is a house rule, and the reason the project exists in its current form.
- **Assets** must be made by you or Abdy, CC0, or Unity Asset Store with a licence that allows redistribution in a shipped game. Log every asset in `unity/ASSETS.md`: file, source URL, licence. Binary assets go through git LFS (`unity/.gitattributes` already routes them).
- **Read `ART-DIRECTION.md`.** Judge art at the size a phone shows it on the board, not on a contact sheet: 18 elements must stay distinguishable at about 20 px per cell.
- **Performance budget:**
  - 60 fps on an iPhone 12 with 360 live creeps (the web build's cap) and 250 towers;
  - Core `Step()` under 4 ms at that load in a Release build.

## Reading the reference game

`test/index.html` is about 22,000 lines in one file. Search by function name. The map from concept to function is in `unity/TASKS.md` under each task's *Reference*. A few anchors:

| Concept | Where to look |
|---|---|
| Board shape | `deriveBoard`, `buildBaseTerrain`, `isBuildableCell` |
| Paths | `findPath`, `routeLength`, `creepGoals`, `ensurePath` |
| Placement rules | `buildAt`, `probeTowerPlacement`, `towerTrapsCreep` |
| Tick | `simulate`, `updateCreep`, `updateTower`, `resolveProjectileHit` |
| Damage | `applyDamage`, `armorReduction`, `ATTACK_PROFILE` |
| Economy | `deriveEconomy`, `payIncome`, `incomePayout`, `goldIncomePerCycle`, `sendRoi` |
| Waves | `WAVES`, `waveDefFor`, `queueWaveSpawns`, `launchNextWave`, `waveHpMult` |
| Sends | `SENDS`, `spawnSend` |
| Reactions | `REACTIONS`, `runReaction`, `runReactionParts` |
| Synergy | `SYN`, `SYN_KIT`, `SYN_PAIR_RULES`, `synergyStrike`, `updateSynergyTower`, `resolveSynergyShot` |
| Rival AI | `updateComputer` |

When the JavaScript has a comment explaining *why* (there are many, often quoting Gene), port the intent along with the code, and keep a one-line C# comment pointing to it.

## PR quality bar (the reviewer checks these)

- [ ] Does exactly the task: nothing more, and no drive-by refactors.
- [ ] `dotnet test` is green locally and in CI. New rules come with tests, and golden-backed tests wherever a golden file covers the rule.
- [ ] Core has no `UnityEngine`, `float`, `System.Random`, `Math.Round(` or `DateTime`.
- [ ] No hand edits under `unity/spec/`.
- [ ] Screenshots or video for anything visual.
- [ ] Under about 800 changed lines of hand-written code. If it is bigger, split the task and say so.
- [ ] New assets are logged in `unity/ASSETS.md` with their licence.
