#!/bin/bash
# The 30-second night ad: look_night.js frames, the grief eye plate, the ad's own soundtrack, then the real gameplay ending with its own sound.
#   FRAMES=dir EYES=dir WAV=ad30.wav TAIL=rimewall-ad.mp4 TAIL_FROM=33.6 OUT=ad30.mp4 ./cut_ad30.sh        (the cut list must match CUT in ../score_ad30.py)
set -e; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; mkdir $T/f; i=0
add() { for k in $(seq $1 $2); do ln -s "$(realpath $FRAMES/$(printf %05d $k).jpg)" $T/f/$(printf %05d $i).jpg; i=$((i+1)); done; }
add 12 71; add 138 188; add 195 239; add 270 329; add 588 632; add 762 845
for k in $(seq ${EYE_FROM:-15} $(( ${EYE_FROM:-15} + 44 ))); do ffmpeg -nostdin -loglevel error -y -i $EYES/grief_$(printf %04d $k).jpg -vf scale=1280:720:flags=lanczos,format=yuvj420p -q:v 1 $T/f/$(printf %05d $i).jpg; i=$((i+1)); done   # to size first: a change of size in mid-stream restarts the filters
add 1008 1070; add 1173 1262; echo "$i film frames"
ffmpeg -loglevel error -y -ss ${TAIL_FROM:-33.6} -i "$TAIL" -c:v libx264 -crf 14 -preset fast -vf "format=yuv420p,setsar=1" -c:a pcm_s16le -ar 48000 -ac 2 $T/tail.mkv
ffmpeg -loglevel error -y -framerate 30 -i $T/f/%05d.jpg -i "$WAV" -i $T/tail.mkv -filter_complex \
  "[0:v]setsar=1,fps=30,fade=in:st=0:d=0.25,hqdn3d=1:1:2:2,format=yuv420p[f];[2:v]fps=30,setsar=1[g];[f][g]concat=n=2:v=1:a=0[v];
   [1:a]aformat=sample_rates=48000:channel_layouts=stereo[a1];[2:a]aformat=sample_rates=48000:channel_layouts=stereo,afade=in:st=0:d=0.15[a2];[a1][a2]concat=n=2:v=0:a=1[a]" \
  -map "[v]" -map "[a]" -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -c:a aac -b:a 256k -movflags +faststart "$OUT"
echo "$OUT $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT") s"
