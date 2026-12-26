#!/usr/bin/env bash
# render.sh KEY WxH : full film at 60 fps, four browsers, then the mastered audio
set -euo pipefail; cd "$(dirname "$0")"; export NODE_PATH="$(npm root -g)" FPS=60 SS="${SS:-1.25}"; K=$1; S=$2; N=1656; rm -f out/$K-?.mp4; P=()
for k in 0 1 2 3; do node r3.cjs video $S $((N*k/4)) $((N*(k+1)/4)) out/$K-$k.mp4 2>/dev/null & P+=($!); done; for p in "${P[@]}"; do wait $p; done
for k in 0 1 2 3; do echo "file '$K-$k.mp4'"; done > out/$K.txt
ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i out/$K.txt -i out/audio.wav -map 0:v -map 1:a -c:v copy -af aresample=192000,alimiter=limit=0.72:attack=2:release=60:level=disabled,aresample=48000 -c:a aac -b:a 256k -t 27.6 -movflags +faststart out/drumee-mobile-launch-$K.mp4; ls -la out/drumee-mobile-launch-$K.mp4
