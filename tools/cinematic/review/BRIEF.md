# Review brief: "The Siege Drake" (v1)

Gene wants a second pair of eyes on the film's **storytelling** and **visual effects**, then
concrete improvements. This is a side task, separate from the Unity port.

## What to look at

- **Storyboard:** `siege-drake-v1-storyboard.jpg` here — one still every 2 s, read left to right,
  top to bottom (0 s, 2 s, 4 s … 54 s).
- **Live film:** https://gjl15.github.io/rimewall/test/drakes.html (real-time WebGL2; a desktop GPU
  helps). `?capture=1&w=1280&h=720&k=2` + `window.renderAt(t)` renders any instant.
- **Source:** `tools/cinematic/drakes/` — `build.py` assembles `test/drakes.html` from the parts
  (`drakes.cast.js` story/characters, `drakes.render.js` effects + cameras, `drakes.frame.js`
  renderer, `drakes.dragon.js` dragon model + shader). Eye close-ups: `tools/cinematic/eye.py`
  (Blender Cycles). Score/effects: `tools/cinematic/score_siege_drake.py`.

## The story as built (timestamps)

| s | beat |
|---|---|
| 0–4.5 | Eye close-up (Blender): the Siege Drake wakes, pupil narrows |
| 4.5–12 | The pack crosses a fire base: mother drake in front (whelps in her pouch), 4 Elder Drakes, the Siege Drake |
| 12–15.5 | Ice towers rise ("THEN THE BUILDER ADDED ICE") |
| 15.5–19 | Eye: notices the ice, narrows |
| 19–30 | Frost, then fire = SHATTER: Elders die one by one, crash and burn; the mother dies and splits into 4 whelps (Roster "Split on death") |
| 30–34.5 | Eye: grief (wide, a tear), then rage (brow down, molten seams flare) |
| 34.5–44 | Roar; torches the middle flag; burns the weak ice tower down (HP bar, explosion) — the Siege Drake is the game's new flying attacker |
| 44–49 | Leads the surviving whelps through the gate cave |
| 49–55 | "LEAK — a split family costs one life", title |

## Known weaknesses (ours — please go further)

- The emotional link is asserted, not shown: nothing establishes that the Siege Drake cares about
  the mother/whelps before she dies, so grief lands as a cut, not a feeling.
- The SHATTER deaths read alike; the mother's split is buried in steam (28–30 s stills).
- The flag beat (≈36–38 s) is hard to read: the flag is small and the fire blooms over it.
- Some wide shots are busy (dozens of braziers), with no clear focal point.
- The ending is functional, not cathartic.

## What we'd like back

1. A written review: what works, what doesn't, by timestamp — storytelling (structure, clarity,
   emotion, pacing, the cut between eye shots and the world) and VFX (fire, steam, shatter,
   breath, crashes, the split, lighting and grade).
2. A PR on a branch `astra/film-review` with the changes you'd make, inside the film's sources:
   story beats and timing (`drakes.cast.js`), cameras and effects (`drakes.render.js`),
   shading (`drakes.dragon.js`, `drakes.frame.js`). Run `python3 build.py` so `test/drakes.html`
   matches. Keep it dependency-free (raw WebGL2, no libraries), and keep labels in the game's own
   words. Gene's session reviews it, renders it and cuts the video.
