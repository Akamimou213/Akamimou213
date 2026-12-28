# bash tools/look.sh OUT.png FROM TO FPS SCALE COLS   one contact sheet of the vertical film
D=$(mktemp -d); COMP=SubV node tools/render.mjs $D/a.mp4 $5 $4 no $2 $3 | tail -1
ffmpeg -nostdin -v error -y -i $D/a.mp4 -vf "drawtext=text='%{eif\:n/$4+$2\:d}.%{eif\:mod((n/$4+$2)*100\,100)\:d\:2}':x=6:y=h-24:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.6,tile=$6x$(python3 -c "import math;print(math.ceil(($3-$2)*$4/$6))"):padding=6:color=white" -frames:v 1 $1; rm -rf $D
