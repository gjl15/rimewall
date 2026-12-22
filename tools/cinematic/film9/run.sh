#!/bin/bash
# Film v9: render everything that is still missing, then stop. Safe to start again after an interruption.
#   WORK=<scratch dir> PY=<python with bpy 4.2> ./run.sh        (NODE_PATH must reach playwright)
# WORK/data geometry, WORK/out path-traced frames (.npy), WORK/c finished frames (.jpg). Eye slots are left out.
set -e; cd "$(dirname "$0")"; P=../../../test/drakes.html; mkdir -p $WORK/data $WORK/out $WORK/c
L=${FRAMES:-0-77,132-464,540-899,990-1586}
[ -f $WORK/data/static.bin ] || node export.js static $P $WORK/data
[ -e $WORK/data/cad ] || { mkdir -p $WORK/data/cad; tar -C $WORK/data/cad -xJf cad/meshes.tar.xz; }   # the gate and towers from 3D Builds
[ -f $WORK/data/bake/alb_whelp.png ] || $PY bake.py $WORK/data
( for r in ${L//,/ }; do a=${r%-*}; b=${r#*-}; nice -n 5 node export.js frames $P $WORK/data $a $((b+1)); done ) > $WORK/export.log 2>&1 &
nice -n 8 node comp.js $P $WORK/out $WORK/c $L > $WORK/comp.log 2>&1 &
$PY film.py $WORK/data $WORK/out $L 2>&1 | grep --line-buffered -E "^frame|Error|line " >> $WORK/film.log
wait; echo ALLDONE >> $WORK/film.log
