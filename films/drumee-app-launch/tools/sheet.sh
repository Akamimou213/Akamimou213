#!/bin/bash
# tools/sheet.sh DIR COLS OUT WIDTH : contact sheet with the time under each frame
D=$1; C=$2; O=$3; W=${4:-640}; T=$(mktemp -d); for f in $D/*.png; do b=$(basename $f .png); ffmpeg -nostdin -v error -y -i $f -vf "scale=$W:-2,drawtext=text='$b':x=8:y=8:fontsize=20:fontcolor=white:box=1:boxcolor=black@0.55" $T/$b.png; done
N=$(ls $T/*.png | wc -l); R=$(( (N+C-1)/C )); ffmpeg -nostdin -v error -y -pattern_type glob -i "$T/*.png" -vf "tile=${C}x${R}:padding=4:color=gray" -frames:v 1 $O; rm -rf $T
