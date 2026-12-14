# Orchestration protocol

How work moves between Astra (builder), Claude (orchestrator and reviewer), Abdy (operator and playtester) and Gene (owner). GitHub is the only channel, so everything is visible and nothing depends on one person's chat history.

## Channels

| Where | Used for |
|---|---|
| Issue **Unity port: task queue** | The queue (checkboxes), claims (`taking U1.3`), blockers (`BLOCKED U1.3: …`), Claude's answers, gate calls |
| Pull requests `astra/U<id>-…` → `main` | One task each. All code discussion happens here. |
| `unity/TASKS.md` | The full spec of every task. Claude edits it, and refines upcoming tasks as earlier ones land. |
| `unity/spec/` | Ground truth exported from the web game |

## The cycle

```
Astra: claim → branch → build → test → PR ──────────────┐
                                                         ▼
Claude: CI green? spec current? diff vs task + JS reference + quality bar
   ├─ changes needed → review "CHANGES U<id>" with numbered points → Astra fixes on same branch
   ├─ needs a human  → "NEEDS ABDY: …" / "NEEDS GENE: …" on the PR and the queue issue
   └─ passes         → squash-merge, tick the box, refine the next tasks, "APPROVED U<id>"
```

**Claude's review checks, in order:**
1. CI (`unity-port` workflow) is green on the head commit.
2. `node tools/port/export.js --check` passes: the spec matches the current web game.
3. The PR does the task and only the task; its acceptance tests exist and assert the right thing. A test that cannot fail is a finding.
4. Core stays pure:
   - no `UnityEngine`, `float`, `System.Random`, `Math.Round(` or `DateTime`;
   - no gameplay-affecting `Dictionary` iteration.
5. Behaviour matches the JavaScript function the task cites, including the reasons in its comments.
6. Visual tasks: the screenshots are readable at phone scale and follow `ART-DIRECTION.md`.
7. Licence log is updated for any new asset or package.

**What Claude can and cannot verify:** Claude can run Node, Playwright and the web game, but has no Unity editor and no .NET SDK in its sandbox. Core is therefore verified through CI's `dotnet test`. Anything that needs the Unity editor or a phone is verified by Astra's screenshots and, at gates, by Abdy on a device. Reviews say which kind of evidence they relied on.

**Merge policy:**
- **Squash-merge** only, once CI is green and the review says APPROVED.
- **Claude merges** PRs that touch only `unity/**`.
- **Anything else needs Gene:** a PR touching any other path, including `.github/`, waits for him.
- **If Claude is unavailable for 48 hours,** Abdy may merge a green PR that touches only `unity/**`, and Claude reviews it after the fact.

## When the web game changes

Gene, Abdy, or a Claude session working on the web game may change balance or rules in `test/index.html`. Whoever does it runs `node tools/port/export.js` and commits the `unity/spec` diff in the same push. If they forget, Claude's next review catches it with `--check`, re-exports, and opens a `spec:` follow-up task when a golden change breaks Core.

## PR template (Astra pastes this into the PR body)

```markdown
## U<id>: <title>

**Task:** link to the queue issue line / TASKS.md section

### What changed
- …

### How it was verified
<paste `dotnet test` summary verbatim>
<Unity Test Runner result, if applicable>

### Screenshots / video
<phone-viewport capture for anything visual>

### Known gaps / follow-ups
- …

### Questions for the reviewer
- …
```

## Escalation words (exact strings, so they can be searched)

| String | Meaning |
|---|---|
| `BLOCKED U<id>:` | Astra cannot proceed without an answer |
| `CHANGES U<id>` | Claude's review asks for fixes |
| `APPROVED U<id>` | Claude merged it |
| `NEEDS ABDY:` | Abdy has to do something: play it on a phone, install something, run Unity |
| `NEEDS GENE:` | A product decision; work on that thread stops until Gene answers |
| `GATE <A/B/C>` | A milestone review; the queue pauses past it until Gene says go |
