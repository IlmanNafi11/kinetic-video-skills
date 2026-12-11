#!/usr/bin/env bash
# Usage: scripts/render_strip.sh <project-folder> <start-frame> [count]
# Renders consecutive frames into one horizontal strip: the slow-motion
# review. Motion flaws hide at full speed; step through the strip frame
# by frame around slams, draws and cuts (see references/motion-craft.md).
set -eu
proj="${1:?usage: render_strip.sh <project-folder> <start-frame> [count]}"
start="${2:?usage: render_strip.sh <project-folder> <start-frame> [count]}"
count="${3:-12}"
cd "$proj"
mkdir -p out/strips
rm -f out/strips/tmp-*.png
for i in $(seq 0 $((count - 1))); do
  f=$((start + i))
  npx remotion still src/index.ts KineticExample "out/strips/tmp-$f.png" --frame="$f" >/dev/null
done
ffmpeg -v error -pattern_type glob -i "out/strips/tmp-*.png" \
  -vf "scale=180:320,tile=${count}x1:padding=2:margin=2" -frames:v 1 \
  "out/strips/strip-$start.png" -y
rm -f out/strips/tmp-*.png
echo "Strip: $proj/out/strips/strip-$start.png"
