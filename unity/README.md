# Rimewall in Unity: handoff

For Abdy, from Gene, set up by Gene's Claude session (2026-12-14).

**The goal:** a native Unity version of Rimewall. Abdy runs his build agent (Astra) to write it, and Gene's Claude session orchestrates. Claude writes the tasks, reviews every pull request against the reference game, merges what passes and lines up what comes next. The web game keeps shipping meanwhile. The Unity build only replaces it if it earns that at the gates below.

## What is in this folder

| Path | What | Who edits it |
|---|---|---|
| `unity/README.md` | This page: roles, how to start, the gates | Gene / Claude |
| `unity/AGENT-BRIEF.md` | **The brief to give Astra.** Paste it in, or point Astra at it | Claude |
| `unity/PROTOCOL.md` | How the agent, the reviewer and the humans hand work back and forth | Claude |
| `unity/TASKS.md` | Every task with its inputs, deliverable and acceptance test | Claude |
| `unity/spec/` | **Generated** from the web game: every number and the expected outputs | `tools/port/export.js` only |
| `unity/Core/`, `unity/Core.Tests/` | Pure C# game rules, no Unity references, and their tests | Astra |
| `unity/Rimewall/` | The Unity project: rendering, input, UI, audio | Astra |

## Roles

- **Gene:** product owner. Decides at the gates and settles disagreements.
- **Abdy:** runs Astra on his machine, which has Unity installed. Playtests builds on a real phone. Merges if Claude is unavailable.
- **Astra:** the build agent. It takes the next task from the queue, builds it on its own branch, proves it with tests and opens a pull request.
- **Claude (Gene's cloud session):**
  - writes and refines tasks;
  - re-exports the spec whenever the web game changes;
  - reviews each PR against the spec and the JavaScript reference;
  - requests changes or merges;
  - ticks the queue;
  - escalates anything that needs a human.

## How Abdy starts (once)

1. Install **Unity 6 LTS** (6000.0.x) with the iOS build support module, plus the .NET 8 SDK and `git-lfs`. Run `git lfs install` once.
2. `git pull` this repo.
3. Give Astra `unity/AGENT-BRIEF.md` as its standing instructions, then tell it: *"Take the next task from the Unity port queue."* The queue is the GitHub issue titled **Unity port: task queue**.
4. That's it. Astra works task by task. Each PR gets a review comment from Claude: either *approved and merged* or a numbered list of changes. Astra keeps going without waiting on Abdy unless a task says **GATE** or a review says **NEEDS ABDY** (usually "play this on your phone and tell me X").

## Why this architecture (short version)

- **Pure C# core.** The rules (paths, damage, armour, economy, waves, reactions, synergy) live in `unity/Core`, with **no `UnityEngine` reference**.
  - That makes them testable with plain `dotnet test`. A GitHub Action runs those tests on every PR, so Claude can verify Astra's work without having Unity.
  - It keeps the simulation deterministic: same seed, same match. That is what lockstep multiplayer and replays will need later.
- **Unity is the shell.** `unity/Rimewall` only draws Core's state and turns taps into commands. Swapping 2D for 3D, or one camera for another, never touches the rules.
- **The web game is the spec.** `unity/spec/data` is exported from `test/index.html`, so the port starts from the exact numbers the game plays with, and nobody re-types 612 synergy towers. `unity/spec/golden` holds inputs and the outputs the web game produced; Core's tests must match them.

## Gates (Gene decides; work stops until he does)

- **Gate A, after the vertical slice (tasks U3.x).** One board and two elements are playable on an iPhone in Unity. Gene and Abdy play it next to the web build. Then decide:
  - continue into full content;
  - change the visual direction;
  - or stop, keeping Core for a future project.
- **Gate B, before multiplayer (U6).** Pick the transport. The web build's public MQTT broker is not acceptable for a store app.
- **Gate C, before store submission (U7).** Decide pricing, the content scope for 1.0, and the privacy policy.

## What this is not

- **Not a quick conversion.** It is a rewrite of a game of about 22,000 lines. The first useful milestone is Gate A, measured in weeks, not days. Full parity is a much longer road.
- **Not a reason to stop shipping the web or Capacitor iOS build.** Balance work continues there, and the spec follows it. Run `node tools/port/export.js` and commit the diff.
