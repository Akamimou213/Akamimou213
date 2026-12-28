#!/usr/bin/env bash
# v3/render.sh PAGE FRAMES OUT.mp4 [SS] : twelve short parts on four workers, then joined. Run from films/drumee-launch
set -euo pipefail; export NODE_PATH="$(npm root -g)" FPS=60 PAGE=$1 SS=${4:-1.333333}; N=$2; D=out/parts; mkdir -p $D; rm -f $D/*; for k in $(seq 0 11); do echo "$((N*k/12)) $((N*(k+1)/12)) $D/$(printf %02d $k).mp4"; done | xargs -P 4 -L 1 sh -c 'node r3.cjs video 1920x1080 $0 $1 $2 2>$2.log'
for k in $(seq 0 11); do echo "file '$(printf %02d $k).mp4'"; done > $D/l.txt
ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i $D/l.txt -c copy "$3"
