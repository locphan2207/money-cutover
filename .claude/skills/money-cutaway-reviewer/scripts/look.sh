#!/usr/bin/env bash
# look.sh shorts/<name> [video.mp4]   Checks a finished video and makes sheets of frames: two for each line, read from the video itself.
set -euo pipefail
cd "$(dirname "$0")/../../../.."; EP=${1%/}; N=$(basename "$EP"); B=build/$N; V=${2:-$B/$N.mp4}; O=$B/review
[ -f "$V" ] && [ -f "$B/timing.json" ] || { echo "No finished video for $N. Make it first: bash .claude/skills/money-cutaway-creator/scripts/make.sh $EP final"; exit 1; }
[ "$V" -nt "$EP/script.json" ] && [ "$V" -nt "$EP/scene.js" ] || echo "WARNING: the script or drawing is newer than this video"
mkdir -p "$O"; rm -f "$O"/f*.jpg "$O"/sheet*.jpg
F=$(fc-match -f '%{file}' sans 2>/dev/null || true)
python3 - "$EP" "$B" > "$O/times.txt" <<'P'
import json,sys
T=json.load(open(sys.argv[2]+'/timing.json'));S=json.load(open(sys.argv[1]+'/script.json'));n=0
if [l['cap'] for l in T['lines']]!=[l['cap'] for l in S]: print('WARNING: the words in this video are not the words in script.json',file=sys.stderr)
for l in T['lines']:
    for f in (.4,.92): print(f"{n:03d} {l['s']+(l['e']-l['s'])*f:.2f}");n+=1
    print(f"{int(l['s']//60)}:{l['s']%60:04.1f}  {l['cap']}",file=sys.stderr)
P
export V O F
xargs -P4 -L1 sh -c 'D="scale=360:-2"; [ -n "$F" ] && D="$D,drawtext=fontfile=$F:text=$1s:x=8:y=8:fontsize=24:fontcolor=white:box=1:boxcolor=black"; ffmpeg -v error -ss "$1" -i "$V" -frames:v 1 -vf "$D" -y "$O/f$0.jpg"' < "$O/times.txt"
ffmpeg -v error -framerate 1 -i "$O/f%03d.jpg" -vf tile=6x2:padding=6 -y "$O/sheet%d.jpg"
echo; ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate:format=duration,size -of default=nw=1 "$V"
ffmpeg -hide_banner -i "$V" -vn -af volumedetect -f null - 2>&1 | grep -oE "(mean|max)_volume.*"
echo "Want: 1080x1920, sound present, under 7500000 bytes, mean volume about -17 dB, max below 0"
echo "Look at each of these:"; ls "$O"/sheet*.jpg
