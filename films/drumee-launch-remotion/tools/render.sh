#!/bin/bash
# Renders the film in parallel parts (one browser each), joins them and adds the sound. Usage: tools/render.sh <name> [scale]
cd "$(dirname "$0")/.."; n=${1:-film}; sc=${2:-1}; B=out/bundle; rm -rf $B; npx remotion bundle src/index.ts --out-dir=$B --log=error; P=4; L=$((3600 / P)); : > out/$n.txt
for i in $(seq 0 $((P - 1))); do a=$((i * L)); npx remotion render $B Film out/$n-$i.mp4 --frames=$a-$((a + L - 1)) --concurrency=2 --muted --jpeg-quality=92 --crf=16 --color-space=bt709 --scale=$sc --log=error > out/$n-$i.log 2>&1 & echo "file '$n-$i.mp4'" >> out/$n.txt; done; wait
ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i out/$n.txt -i public/audio/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart out/$n.mp4 && echo "done $n"
