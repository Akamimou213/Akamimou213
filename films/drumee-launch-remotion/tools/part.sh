#!/bin/bash
# Renders one 15 s quarter again (0 to 3) and rebuilds the film. Usage: tools/part.sh <name> <quarter>
cd "$(dirname "$0")/.."; n=$1; i=$2; B=out/bundle-p$i; rm -rf $B; npx remotion bundle src/index.ts --out-dir=$B --log=error; pids=(); : > out/$n-q$i.txt
for j in 0 1 2 3; do a=$((i * 3600 + j * 900)); (npx remotion render $B FilmBlur out/$n-q$i$j-raw.mp4 --frames=$a-$((a + 899)) --concurrency=2 --muted --jpeg-quality=92 --crf=12 --x264-preset=ultrafast --color-space=bt709 --log=error && ffmpeg -nostdin -y -loglevel error -i out/$n-q$i$j-raw.mp4 -vf "tmix=frames=4:weights='1 1 1 1',select='eq(mod(n\,4)\,3)',setpts=N/60/TB" -r 60 -c:v libx264 -preset medium -crf 15 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 out/$n-q$i$j.mp4 && rm out/$n-q$i$j-raw.mp4) & echo "file '$n-q$i$j.mp4'" >> out/$n-q$i.txt; done; wait
ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i out/$n-q$i.txt -c copy out/$n-p$i.mp4
ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i out/$n.txt -i public/audio/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart out/$n.mp4 && echo "done $n"
