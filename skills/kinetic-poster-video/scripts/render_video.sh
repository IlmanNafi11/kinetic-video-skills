#!/usr/bin/env bash
# Usage: scripts/render_video.sh <project-folder> [final]
# Draft: 720x1280 as composed. Final: pass "final" for a 1080x1920 upscale.
set -eu
proj="${1:?usage: render_video.sh <project-folder> [final]}"
cd "$proj"
if [ "${2:-}" = "final" ]; then
  npx remotion render src/index.ts KineticExample out/video-1080.mp4 --scale=1.5 --crf=16
else
  npx remotion render src/index.ts KineticExample out/video.mp4 --crf=18
fi
echo "Done: $proj/out/"
