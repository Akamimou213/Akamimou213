#!/usr/bin/env bash
# render.sh WxH NAME : the whole film at 60 fps in four browsers, then the mastered sound. SS=1.5 draws the 3D larger and scales it down for clean edges
set -euo pipefail; cd "$(dirname "$0")"; export NODE_PATH="$(npm root -g)" FPS=60 SS="${SS:-1.5}"; S=$1; K=$2; N=2400; rm -f out/$K-?.mp4; P=()
for k in 0 1 2 3; do node r3.cjs video $S $((N*k/4)) $((N*(k+1)/4)) out/$K-$k.mp4 2>out/$K-$k.log & P+=($!); done; for p in "${P[@]}"; do wait $p; done
for k in 0 1 2 3; do echo "file '$K-$k.mp4'"; done > out/$K.txt
ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i out/$K.txt -i out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -t 40 -movflags +faststart out/$K.mp4; ls -la out/$K.mp4
