# Sculpted tower sprites

The 36 towers of the six App Store elements, plus the shared Bulwark, modelled in Blender from code. No outside assets.

- `kit.py`: shapes, materials, light and camera (light from the top left, like everything on the board)
- `towers.py`: one function per tower, named by the game's sprite id (`race-tier-name`)
- `run.sh PYTHON OUT PX SPP [ids...]`: renders on every core, about 80 s for all of them at `256 40`
- `atlas.py OUT ../../../test/towers-gen.webp`: crops, sets the foot line, outlines and packs 128 px cells, then prints the id list for `GEN_TOWER_IDS`

Needs a Python with `bpy` (made with 5.2.6): `pip install bpy==5.2.6 pillow numpy --extra-index-url https://download.blender.org/pypi/`.

Judge at the board's 21 px cell, not on the sheet. Each element keeps one colour (ice blue, fire orange, earth brown,
poison lime, electricity indigo with yellow, beam mint), and a line's last tower covers at least 2.3x the ink of its first.
To add an element, write its functions, pack, and paste the ids; anything not on the sheet falls back to `towers.webp`.
