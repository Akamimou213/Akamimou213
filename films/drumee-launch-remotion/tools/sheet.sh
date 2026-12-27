#!/bin/bash
# contact sheet of check frames, each with its time. Usage: tools/sheet.sh <dir> <columns> <out.png> [width]
W=${4:-480}; n=$(ls "$1"/*.jpeg | wc -l); R=$(( (n + $2 - 1) / $2 )); i=0; rm -rf "$1/l"; mkdir "$1/l"
for f in "$1"/*.jpeg; do b=$(basename "$f" .jpeg); ffmpeg -nostdin -y -loglevel error -i "$f" -vf "scale=$W:-2,drawtext=text='$b':x=6:y=6:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.7" "$1/l/$(printf %03d $i).png"; i=$((i+1)); done
ffmpeg -nostdin -y -loglevel error -i "$1/l/%03d.png" -vf "tile=$2x$R:padding=4" -frames:v 1 "$3"
