#!/bin/bash
# Final cut of the Siege Drake film: WebGL frames + the three Blender eye shots + the score.
#   FRAMES=frames EYES=eyes WAV=drakes.wav OUT=siege-drake.mp4 ./cut.sh
# FRAMES: 30 fps JPEGs from `render.js frames` (00000.jpg ..., with the eye slots left out)
# EYES:   eye.py output: open_NNNN.jpg, notice_NNNN.jpg, grief_NNNN.jpg (set EYE_STEPS="2 3 3" to the STEP each was rendered with)
# The slots must match EYE_SHOTS in drakes/drakes.body.js: [2.6,4.4] open, [15.5,18] notice, [30,34.5] grief.
set -e
FRAMES=${FRAMES:-frames}; EYES=${EYES:-eyes}; WAV=${WAV:-drakes.wav}; OUT=${OUT:-siege-drake.mp4}
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
for s in open notice grief; do mkdir -p $T/$s; i=0; for f in $(ls $EYES/${s}_*.jpg | sort); do cp $f $T/$s/$(printf %05d $i).jpg; i=$((i+1)); done; done
# eye: name, eye.py STEP it was rendered with, seconds -> exactly round(sec*30) frames at 30 fps (STEP 1 = no interpolation)
eye() { fps=$(python3 -c "print(30/$2)"); ffmpeg -loglevel error -y -framerate $fps -i $T/$1/%05d.jpg \
  -vf "scale=1280:720:flags=lanczos,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:vsbmc=1,tpad=stop_mode=clone:stop=30,setpts=N/30/TB,format=yuv420p" \
  -r 30 -frames:v $(python3 -c "print(round($3*30))") -c:v libx264 -crf 16 -preset fast $4; }
read SO SN SG <<< "${EYE_STEPS:-2 3 3}"   # the STEP each eye shot was rendered with
eye open $SO 1.8 $T/e1.mp4; eye notice $SN 2.5 $T/e2.mp4; eye grief $SG 4.5 $T/e3.mp4
seg() { ffmpeg -loglevel error -y -framerate 30 -start_number $1 -i $FRAMES/%05d.jpg -frames:v $(( $2 - $1 + 1 )) -vf format=yuv420p -c:v libx264 -crf 16 -preset fast $3 2>/dev/null; }
seg 0 77 $T/s0.mp4; seg 132 464 $T/s1.mp4; seg 540 899 $T/s2.mp4; seg 1035 1649 $T/s3.mp4
printf "file 's0.mp4'\nfile 'e1.mp4'\nfile 's1.mp4'\nfile 'e2.mp4'\nfile 's2.mp4'\nfile 'e3.mp4'\nfile 's3.mp4'\n" > $T/list.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/list.txt -i "$WAV" -c:v libx264 -preset slow -crf 22 -vf "fade=in:st=0:d=0.4,hqdn3d=1:1:2:2" \
  -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest "$OUT"
echo "$OUT $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT") s"
