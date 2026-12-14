# Rimewall

Browser tower-defense lane-pusher, dependency-free. The entire game is one file:
`index.html` (~540KB — markup, CSS and JS inline). Deployed as a static file; no
build step, no package manager, no tests to run.

## Working with more than one session

Two sessions edit this repo: a Claude Code session on the laptop, and cloud
sessions from the web/iOS app. Both write the same single 540KB file.

**Pull before you touch `index.html`.**

```
git pull
```

If you have uncommitted edits: `git stash && git pull && git stash pop`, which
surfaces a real conflict instead of a silent loss.

This is not a formality. On 2026-08-29 commit `d851689` was authored from a
checkout that predated three commits already on `main`. It wrote the whole file
back, deleting 160 lines — 24 of them another session's work. Git recorded it as
an ordinary commit: no conflict, no warning, nothing to review. It was only
caught by chance a day later, and took a full re-apply (`8808332`) to recover.

Because the codebase is one enormous file, a whole-file write is the normal way
to edit it and also the way to erase someone else's work. Git cannot protect you
here; pulling first is the only thing that does.

A `SessionStart` hook in `.claude/settings.json` fetches and warns when this
checkout is behind `origin/main`. It never pulls for you — read-only by design.

Prefer small, committed, pushed increments over a long-held working tree. An
uncommitted change is one container reclaim away from gone.

## Verifying a change

There is no test suite. What works:

- **Syntax**: extract the inline `<script>` and run `node --check`.
- **Behaviour**: serve the directory (`python3 -m http.server`) and drive it with
  Playwright/Chromium at a phone viewport (390×844). Click `#start-button` to
  reach the arena. The onboarding Coach (`.coach-card`, z190) covers the command
  bar on a first match — remove it in tests before clicking the bars.
- Google Fonts, jsdelivr and `broker.emqx.io` are blocked from cloud sandboxes,
  so cross-device multiplayer cannot be verified there. Only a real device can.

## Contracts

Some invariants are enforced in code rather than left to review. When you change
the arena HUD, keep `enforceHudContract()` passing — it re-fits the top bar on
every `renderHud()` and reports violations to the console. The requirements are
documented in the stylesheet under "TOP BAR CONTRACT".

Retired 2026-09-03: this file used to record "the bar stacks onto multiple rows
on a phone" as a known open issue. It was never happening. `hudContractReport()`
compared child `top` values, and under `align-items:center` a 54px brand sits
21px above a 13px label on the *same* row — so it reported a three-row stack on
every phone render. Measured at 390px the bar is 68px tall for a 54px tallest
child, all three children share vertical centre 34, and `scrollWidth ===
clientWidth`. The check now compares vertical centres and reports clean.

If a contract fires on every render, suspect the contract.

## Art

`ART-DIRECTION.md` holds the current direction for the visual work, what the
measurements say, and what the r/VibeCodeDevs racer post is and is not worth
copying. `node tools/harness/readability.js` is the check behind it: it renders
every sprite at the board's own cell and reports hue spread, confusable pairs
and how much more ink a top rung covers than a first one. Judge art at board
scale — a contact sheet at 46px flatters silhouettes that vanish at 21px.

## House rules

- No Warcraft III assets, extracted or redistributed. Original code and art only.
- Keep it dependency-free and buildless — that is a feature, not an accident.

## Unity port (`unity/`)

Since 2026-12-14 Abdy's build agent (Astra) ports the game to Unity, and Gene's Claude
session orchestrates: it writes tasks, reviews PRs and merges them. Start with
`unity/README.md`, then `unity/PROTOCOL.md`.

- `unity/spec/` is generated from `test/index.html` by `node tools/port/export.js`. Never
  edit it by hand.
- **If you change balance or rules in `test/index.html`, re-run the exporter and commit the
  `unity/spec` diff in the same push.** CI (`unity-port`) fails the port's PRs when the spec
  is stale.
- The web game stays dependency-free and buildless. The .NET and Unity tooling lives only
  under `unity/` and in that one workflow.
