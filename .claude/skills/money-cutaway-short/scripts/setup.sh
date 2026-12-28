#!/usr/bin/env bash
# One-time setup. Safe to rerun: skips what is already there.
set -euo pipefail
cd "$(dirname "$0")/../../../.."; mkdir -p .cache
python3 -c "import kokoro_onnx,soundfile,scipy" 2>/dev/null || pip install -q kokoro-onnx==0.6.1 soundfile==0.14.0 scipy==1.18.1
command -v ffmpeg >/dev/null || { echo "ffmpeg is missing: install it first"; exit 1; }
node -e "require('playwright')" 2>/dev/null || { echo "Playwright with Chromium is missing: npm i playwright && npx playwright install chromium"; exit 1; }
U=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
get(){ echo "$2  .cache/$1" | sha256sum -c --status 2>/dev/null || { curl -fsSL -o ".cache/$1" "$U/$1"; echo "$2  .cache/$1" | sha256sum -c --quiet; }; }
get kokoro-v1.0.onnx 7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5 &
get voices-v1.0.bin bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d & 
for j in $(jobs -p); do wait "$j"; done
echo "Ready."
