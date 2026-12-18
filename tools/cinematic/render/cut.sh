#!/bin/bash
# Final cut of the Siege Drake film: WebGL frames + the three Blender eye shots + the score.
#   FRAMES=frames EYES=eyes WAV=drakes.wav OUT=siege-drake.mp4 ./cut.sh
# FRAMES: 30 fps JPEGs from `render.js frames` (00000.jpg ..., with the eye slots left out)
# EYES:   eye.py output: open_NNNN.jpg, notice_NNNN.jpg, grief_NNNN.jpg (set EYE_STEPS="2 3 3" to the STEP each was rendered with)
# With TAIL set, the film stops after the mother's fall and the TAIL clip (with its own sound) ends it; the grief eye is not used.
# The slots must match EYE_SHOTS in drakes/drakes.body.js: [2.6,4.4] open, [15.5,18] notice, [30,33] grief.
set -e
FRAMES=${FRAMES:-frames}; EYES=${EYES:-eyes}; WAV=${WAV:-drakes.wav}; OUT=${OUT:-siege-drake.mp4}
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
for s in open notice grief; do mkdir -p $T/$s; i=0; for f in $(ls $EYES/${s}_*.jpg | sort); do cp $f $T/$s/$(printf %05d $i).jpg; i=$((i+1)); done; done
# eye: name, eye.py STEP it was rendered with, seconds -> exactly round(sec*30) frames at 30 fps (STEP 1 = no interpolation)
eye() { fps=$(python3 -c "print(30/$2)"); ffmpeg -loglevel error -y -framerate $fps -i $T/$1/%05d.jpg \
  -vf "scale=1280:720:flags=lanczos,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:vsbmc=1,tpad=stop_mode=clone:stop=30,setpts=N/30/TB,format=yuv420p" \
  -r 30 -frames:v $(python3 -c "print(round($3*30))") -c:v libx264 -crf 16 -preset fast $4; }
read SO SN SG <<< "${EYE_STEPS:-1 1 1}"   # the STEP each eye shot was rendered with
eye open $SO 1.8 $T/e1.mp4; eye notice $SN 2.5 $T/e2.mp4; eye grief $SG 3.0 $T/e3.mp4
seg() { ffmpeg -loglevel error -y -framerate 30 -start_number $1 -i $FRAMES/%05d.jpg -frames:v $(( $2 - $1 + 1 )) -vf format=yuv420p -c:v libx264 -crf 16 -preset fast $3 2>/dev/null; }
if [ -z "$TAIL" ]; then
seg 0 77 $T/s0.mp4; seg 132 464 $T/s1.mp4; seg 540 899 $T/s2.mp4; seg 990 1649 $T/s3.mp4
printf "file 's0.mp4'\nfile 'e1.mp4'\nfile 's1.mp4'\nfile 'e2.mp4'\nfile 's2.mp4'\nfile 'e3.mp4'\nfile 's3.mp4'\n" > $T/list.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/list.txt -i "$WAV" -c:v libx264 -preset slow -crf 22 -vf "fade=in:st=0:d=0.4,hqdn3d=1:1:2:2" \
  -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest "$OUT"
else
# v7: the film runs to frame LAST (1586 = 52.9 s, the LEAK beat; 860 would stop at the mother's fall) and the real phone gameplay takes over:
# TAIL is a finished clip with its own sound (the ad's gameplay and end card), cut in from TAIL_FROM seconds.
LAST=${LAST:-860}; TAIL_FROM=${TAIL_FROM:-0}; FL=$(python3 -c "print(($LAST + 1) / 30)")
seg 0 77 $T/s0.mp4; seg 132 464 $T/s1.mp4
if [ $LAST -le 899 ]; then seg 540 $LAST $T/s2.mp4; printf "file 's0.mp4'\nfile 'e1.mp4'\nfile 's1.mp4'\nfile 'e2.mp4'\nfile 's2.mp4'\n" > $T/list.txt
else seg 540 899 $T/s2.mp4; seg 990 $LAST $T/s3.mp4; printf "file 's0.mp4'\nfile 'e1.mp4'\nfile 's1.mp4'\nfile 'e2.mp4'\nfile 's2.mp4'\nfile 'e3.mp4'\nfile 's3.mp4'\n" > $T/list.txt; fi
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/list.txt -c:v libx264 -crf 16 -preset fast -vf "fade=in:st=0:d=0.4,hqdn3d=1:1:2:2,format=yuv420p" $T/film.mp4
ffmpeg -loglevel error -y -ss $TAIL_FROM -i "$TAIL" -c:v libx264 -crf 16 -preset fast -vf "format=yuv420p,setsar=1" -c:a pcm_s16le -ar 48000 -ac 2 $T/tail.mkv
TD=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $T/tail.mkv)
ffmpeg -loglevel error -y -i $T/film.mp4 -i $T/tail.mkv -i "$WAV" -filter_complex \
  "[0:v]setsar=1[f];[1:v]setsar=1[g];[f][g]concat=n=2:v=1:a=0[v];
   [2:a]atrim=0:$FL,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo,afade=out:st=$(python3 -c "print($FL - 0.6)"):d=0.6[a1];
   [1:a]asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo,afade=in:st=0:d=0.3[a2];[a1][a2]concat=n=2:v=0:a=1[a]" \
  -map "[v]" -map "[a]" -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$OUT"
fi
echo "$OUT $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT") s"
