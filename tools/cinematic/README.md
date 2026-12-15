# Cinematic tooling

Offline tools behind the films linked from Home in the test build (`test/cinematic.html`,
`test/whelp.html`, `test/drakes.html`). None of this ships with the game; the game stays
dependency-free and buildless.

- `eye.py` — the Siege Drake's eye close-ups, path-traced in Blender Cycles. Procedural
  only (no image assets) apart from an optional reflection plate (`PLATE=frame.jpg`), a
  frame of the base that the cornea reflects. Runs headless with Blender as a Python
  module (`pip install bpy`) or inside Blender:
  `python3 eye.py OUTDIR START END open|notice|grief [W H SAMPLES]`, `STEP=2` renders
  every other frame. CPU at 800×450, 20 samples: ~25 s a frame; a GPU is far faster.
- `score_whelp_run.py`, `score_siege_drake.py` — the soundtracks, synthesized with numpy
  from each film's own event list (`events.json` / `story.json`, dumped from the page's
  `window.EV` / `window.STORY`), so every hit, roar and crash lands on its frame.

Pages render on demand for recording with `?capture=1&w=1280&h=720` (and `&k=2` sub-frames
on `drakes.html` for motion blur and antialiasing) through `window.renderAt(t)`.

## Materials (Nano Banana) and recorded sound

- `nano_banana_maps.py` — Gene's three-prompt pipeline through the Gemini API
  (`gemini-nano-banana-3`): albedo, then a rainbow metric-depth map and a camera-space
  normal map, each made from the albedo attached fresh. Reads the key from
  `GEMINI_API_KEY`; never commit one.
- `decode_maps.py` — depth rainbow → 16-bit heightmap (exact projection onto the prompt's
  colour stops; round-trip error ~1.4 mm) and the prompt's normal convention → a standard
  OpenGL normal map. `selftest` checks the decoder.
- `test/tex/` holds the 1024 web versions the film loads (scales with height for parallax
  occlusion, stone, cliff, ground). `eye.py` takes `TEX=…/scales` for the Blender shots.
- The Siege Drake's effects are CC0 recordings from Freesound, listed in `SOUND_CREDITS.md`.
