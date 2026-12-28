#!/bin/bash
# Full quality with real motion blur: four samples of an open shutter per frame, averaged. Usage: tools/final.sh <name>
cd "$(dirname "$0")/.."; n=${1:-film}; B=out/bundle-f; rm -rf $B; npx remotion bundle src/index.ts --out-dir=$B --log=error; : > out/$n.txt
for i in 0 1 2 3; do a=$((i * 3600)); (npx remotion render $B FilmBlur out/$n-raw$i.mp4 --frames=$a-$((a + 3599)) --concurrency=2 --muted --jpeg-quality=92 --crf=12 --x264-preset=ultrafast --color-space=bt709 --log=error > out/$n-$i.log 2>&1 &&
  ffmpeg -nostdin -y -loglevel error -i out/$n-raw$i.mp4 -vf "tmix=frames=4:weights='1 1 1 1',select='eq(mod(n\,4)\,3)',setpts=N/60/TB" -r 60 -c:v libx264 -preset medium -crf 15 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 out/$n-p$i.mp4 && rm out/$n-raw$i.mp4) & echo "file '$n-p$i.mp4'" >> out/$n.txt; done; wait
ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i out/$n.txt -i public/audio/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart out/$n.mp4 && echo "done $n"
