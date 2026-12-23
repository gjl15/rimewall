# Film v9: the Siege Drake film, path-traced

The film page (`tools/cinematic/drakes`, built to `test/drakes.html`) stays the single source for staging, cameras and
animation. This folder re-renders it in Blender Cycles (bpy 4.2, CPU).

1. `export.js` reads the page's geometry back from WebGL, two samples per frame for motion blur.
2. `hide.py` + `bake.py` turn the dragons' skins (scales, belly plates, veins, molten cracks, frost) into 4K maps once.
3. `film.py` builds the scene and path-traces each frame. `men.py` models the marauders, `nodes.py` is the shader layer.
4. `comp.js` adds fire, smoke, snow, bloom, sun rays, the grade and the game's own labels.
5. `run.sh` does all of it and resumes where it stopped. `../render/cut.sh` makes the final cut (TAIL = the gameplay ending).

About 32 s a frame on four CPU cores. All models and textures are made by the code in this repository.

## The hard set (3D Builds)

The gate, the 189 braziers and the 8 ice towers are CAD models made in Claude 3D Builds. `cad/*.txt` is their source
and `cad/meshes.tar.xz` holds the exported STL files (millimetres, z up, 1000 mm to a film unit); `run.sh` unpacks them
into `$WORK/data/cad`. `cadset.py` takes the page's own towers and gate out of the scene and puts these in. Each ice
tower is a stack of pieces cut at the page's own joints, so the burning one breaks where the page animates it.
Without the meshes, `film.py` falls back to the page's shapes; run `comp.js` with `CADSET=0` in that case, because it
lowers the flames into the new bowls and moves the cliff clear of the gate's foot.

## Looks

A look films some of the page's frames again with another camera and light, and changes nothing in the film itself.
`look_ember.js` is 39-43 s (frames 1170-1289) at night, close on the Siege Drake as he burns the ice tower:

    LOOK=$PWD/look_ember.js node export.js frames ../../../test/drakes.html DATA 1170 1290
    python film.py DATA OUT 1170-1289 --night
    LOOK=$PWD/look_ember.js node comp.js ../../../test/drakes.html OUT FRAMES 1170-1289

DATA also needs `static.bin`, `bake` and `cad` from the film's own data folder.

`look_night.js` is the 30-second ad: eight shots between 0.4 and 42.1 s, each with its own camera, its own lights (`key`) and one
subject (`hide`). Frames 12-71, 138-188, 195-239, 270-329, 588-632, 762-845, 1008-1070 and 1173-1262. Run `settle.py` on its export
first, copy the settled frames over, and give `comp.js` the `jaw.json` it writes (JAW). `../render/cut_ad30.sh` cuts it together.
