#!/usr/bin/env bash
# make.sh shorts/<name> [check|final]   check = voice + contact sheet, final = the finished video
set -euo pipefail
cd "$(dirname "$0")/../../../.."; H=.claude/skills/money-cutaway-creator/scripts; EP=${1%/}; M=${2:-check}
[ -f "$EP/script.json" ] || { echo "No $EP/script.json"; exit 1; }
python3 $H/voice.py "$EP"
if [ "$M" = final ]; then python3 $H/sound.py "$EP"; node $H/render.js "$EP" video; else node $H/render.js "$EP" stills; fi
