# SERVE=packed-folder bash tools/draft.sh OUT.mp4 SCALE PASSES AUDIO.wav   the vertical film in four parallel parts, joined, with sound
D=$(mktemp -d); i=0; export COMP=SubV C=1 PASSES=$3
for r in "0 12" "12 26" "26 41" "41 55.4"; do set -- "$1" "$2" "$3" "$4" $r; (node tools/render.mjs $D/r$i.mp4 $2 60 blur $5 $6 | tail -1 && python3 -I tools/finish.py $D/r$i.mp4 $D/f$i.mp4) & echo "file '$D/f$i.mp4'" >> $D/l.txt; i=$((i+1)); set -- "$1" "$2" "$3" "$4"; done; wait
ffmpeg -nostdin -v error -y -f concat -safe 0 -i $D/l.txt -i "$4" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart "$1"; rm -rf $D; ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$1"
